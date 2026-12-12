import { copyFile, mkdir, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, isAbsolute, join, resolve } from "node:path";
import puppeteer, { type Browser, type Page } from "puppeteer-core";
// The package root installs postmortem signal exits; this driver owns cleanup.
import { VERSION } from "@oh-my-pi/pi-utils/dirs";
import { slashCommandTranslations } from "../src/translations/slash-commands";
import { buildSlashCommandReport, hasSlashCommandDrift } from "./slash-report";

// Explicit official compiled executable; npm/source imports are not the runtime.
const input = Bun.argv[2];
const browserExecutable = process.env.OMP_SMOKE_BROWSER;
const githubRef = process.env.OMP_SMOKE_GITHUB_REF;
if (githubRef && !/^[0-9a-f]{40}$/.test(githubRef)) throw new Error("OMP_SMOKE_GITHUB_REF must be an exact 40-character lowercase commit SHA");
if (!input || !browserExecutable) throw new Error("Usage: OMP_SMOKE_BROWSER=<Chrome executable> bun scripts/smoke-cli.ts <official omp absolute path>");
if (!isAbsolute(input) || !isAbsolute(browserExecutable)) throw new Error("Official OMP and browser executables must be absolute paths");
if (process.platform !== "darwin" && process.platform !== "linux") throw new Error("Main release gate supports macOS/Linux only; Windows remains a separate draft.");
let interruption: Error | undefined;
let signalExitCode = 0;
const onSigint = () => { interruption ??= new Error("Smoke interrupted by SIGINT"); signalExitCode ||= 130; };
const onSigterm = () => { interruption ??= new Error("Smoke interrupted by SIGTERM"); signalExitCode ||= 143; };
const onSighup = () => { interruption ??= new Error("Smoke interrupted by SIGHUP"); signalExitCode ||= 129; };
process.on("SIGINT", onSigint);
process.on("SIGTERM", onSigterm);
process.on("SIGHUP", onSighup);
const checkpoint = () => { if (interruption) throw interruption; };
const root = await mkdtemp(join(tmpdir(), "omp-native-posix-"));
// Keep evidence outside the disposable tree: a failed recursive removal must
// never remove the only ownership/cleanup ledger.
const resourceLedger = root + ".resources.json";
const openerAudit = resourceLedger + ".openers.jsonl";
const home = join(root, "home 空格");
const cwd = join(root, "project 空格");
const temporary = join(root, "temp 空格");
const official = join(root, "official bin 空格", "omp");
const openerDir = join(root, "opener");
const wrapper = join(home, ".local/share/omp-settings-zh/bin/omp");
const repo = resolve(import.meta.dir, "..");
interface PageResource { targetId: string; url: string; closed: boolean }
interface OpenerResource { pid: number; parent: number; cmd: string[]; exitCode?: number; closed: boolean }
const owned = {
  run: root, resourceLedger, rootRemoved: false, cleanupErrors: 0, cleanupFailures: [] as string[], browserPid: 0, browserExecutable, browserProfile: join(root, "browser-profile"), browserLaunchAttempted: false, browserClosed: false,
  baselinePages: [] as string[], baselineVerified: false, pagesCreated: 0, pagesClosed: 0, pages: [] as PageResource[],
  services: [] as { pid: number; nativePid?: number; guardPid?: number; port: number; closed: boolean; preload?: string }[],
  commands: [] as { pid: number; groupClosed: boolean }[],
  openers: [] as OpenerResource[],
  bridge: undefined as { pid: number; port: number; closed: boolean } | undefined,
  temporaryPaths: [root, home, cwd, temporary, dirname(official), openerDir],
};
const pageResources = new WeakMap<Page, PageResource>();
const ledger = () => writeFile(resourceLedger, JSON.stringify(owned));
async function readOpeners() {
  const text = await readFile(openerAudit, "utf8");
  for (const line of text.trim().split("\n").filter(Boolean)) {
    const event = JSON.parse(line) as { phase: string; pid: number; parent?: number; cmd?: string[]; code?: number };
    if (event.phase === "spawn" && !owned.openers.some(item => item.pid === event.pid)) {
      if (!event.parent || !event.cmd) throw new Error("Incomplete owned opener identity");
      owned.openers.push({ pid: event.pid, parent: event.parent, cmd: event.cmd, closed: false });
    } else if (event.phase === "exit") {
      const resource = owned.openers.find(item => item.pid === event.pid);
      if (!resource) throw new Error("Owned opener exit has no spawn identity");
      if (typeof event.code !== "number") throw new Error("Owned opener exit code is missing");
      resource.exitCode = event.code;
      resource.closed = processGone(event.pid);
    }
  }
  await ledger();
}
async function recordPage(target: Page) {
  const client = await target.createCDPSession();
  try {
    const { targetInfo } = await client.send("Target.getTargetInfo");
    const resource = { targetId: targetInfo.targetId, url: target.url(), closed: false };
    pageResources.set(target, resource); owned.pages.push(resource); owned.pagesCreated++;
    await ledger();
  } finally { await client.detach(); }
}
async function pageTargetIds() {
  if (!browser) throw new Error("Owned browser is unavailable for target observation");
  const client = await browser.target().createCDPSession();
  try {
    const { targetInfos } = await client.send("Target.getTargets");
    return targetInfos.filter(target => target.type === "page").map(target => target.targetId).sort();
  } finally { await client.detach(); }
}
async function assertPageBaseline() {
  if (!owned.baselineVerified || !Bun.deepEquals(await pageTargetIds(), owned.baselinePages)) throw new Error("Owned page target identities did not return to the verified baseline");
}
async function closePage(target: Page) {
  const resource = pageResources.get(target);
  if (!resource) throw new Error("Cannot close a page without a recorded target identity");
  if (!target.isClosed()) await target.close();
  await until(async () => target.isClosed() && !(await pageTargetIds()).includes(resource.targetId) ? true : undefined, "owned page target destroyed: " + resource.targetId, true);
  if (!resource.closed) { resource.closed = true; owned.pagesClosed++; }
  await ledger();
}
function processGone(pid: number) {
  if (!Number.isSafeInteger(pid) || pid <= 0) throw new Error("Missing owned process identity");
  try { process.kill(pid, 0); return false; }
  catch (error) { if ((error as NodeJS.ErrnoException).code === "ESRCH") return true; throw error; }
}
let browser: Browser | undefined;
let page: Page | undefined;
let service: Bun.Subprocess<"ignore", "pipe", "pipe"> | undefined;
let serviceExited = false;
let serviceCompletion: Promise<number> | undefined;
let expectedUrl = "";
let opened = false;
let installed = false;
let bridge: Bun.Server<undefined> | undefined;
const env: Record<string, string | undefined> = { ...process.env, HOME: home, ZDOTDIR: home, SHELL: "/bin/bash", PI_CODING_AGENT_DIR: join(home, ".omp/agent"), XDG_CONFIG_HOME: "", XDG_DATA_HOME: "", XDG_STATE_HOME: "", XDG_CACHE_HOME: "", OMP_PROFILE: "", PI_PROFILE: "", BUN_OPTIONS: "", TMPDIR: temporary };
// This smoke owns a browser opener bridge, not a Tern pane. The separate Tern
// acceptance gate must track actual pane/block identities before opening there.
delete env.TERN_PANE_SOCKET;
delete env.TERN_PANE;
for (const key of Object.keys(env)) if (/API_KEY|TOKEN|SECRET|CREDENTIAL/i.test(key)) delete env[key];
// Exercise native HTTPS warm-up without inheriting a real proxy.
for (const key of ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "http_proxy", "https_proxy", "all_proxy"]) delete env[key];
for (const key of Object.keys(env)) if (key === "PI_PROXY" || key.startsWith("PI_PROXY_")) delete env[key];
async function command(binary: string, args: string[], ignoreInterrupt = false, timeoutMs = 45_000) {
  if (!ignoreInterrupt) checkpoint();
  const child = Bun.spawn([binary, ...args], { cwd, env, detached: true, stdin: "ignore", stdout: "pipe", stderr: "pipe" });
  const resource = { pid: child.pid, groupClosed: false };
  owned.commands.push(resource);
  // Darwin reports EPERM for a group whose remaining members are unreaped
  // zombies (an orphaned child awaiting launchd); the probe below decides closure.
  const signalGroup = (signal: NodeJS.Signals) => {
    try { process.kill(-child.pid, signal); }
    catch (error) { const code = (error as NodeJS.ErrnoException).code; if (code !== "ESRCH" && code !== "EPERM") throw error; }
  };
  let escalation: NodeJS.Timeout | undefined;
  const deadline = setTimeout(() => {
    signalGroup("SIGTERM");
    escalation = setTimeout(() => signalGroup("SIGKILL"), 1000);
  }, timeoutMs);
  let code: number, out: string, error: string;
  try {
    await ledger();
    [code, out, error] = await Promise.all([child.exited, new Response(child.stdout).text(), new Response(child.stderr).text()]);
  } finally {
    clearTimeout(deadline);
    clearTimeout(escalation);
    // Every command owns a detached process group. Killing only its root can
    // leave the compiled plugin installer's child alive after a timeout.
    signalGroup("SIGKILL");
    await child.exited;
    const end = Date.now() + 3000;
    do {
      try { process.kill(-child.pid, 0); }
      catch (error) {
        const code = (error as NodeJS.ErrnoException).code;
        // EPERM: zombie-only group not yet reaped; keep waiting, never count it as closed.
        if (code !== "ESRCH" && code !== "EPERM") throw error;
        if (code === "ESRCH") { resource.groupClosed = true; break; }
      }
      await Bun.sleep(25);
    } while (Date.now() < end);
    await ledger();
    if (!resource.groupClosed) throw new Error("Owned command process group survived cleanup: " + child.pid);
  }
  if (!ignoreInterrupt) checkpoint();
  if (code !== 0) throw new Error(`${binary} ${args.join(" ")} exited ${code}: ${out}\n${error}`);
  return out;
}
async function until<T>(check: () => Promise<T | undefined>, description: string, ignoreInterrupt = false) {
  const deadline = Date.now() + 45_000;
  while (Date.now() < deadline) {
    if (!ignoreInterrupt) checkpoint();
    const result = await check();
    if (result !== undefined) return result;
    await Bun.sleep(100);
  }
  throw new Error("Timed out: " + description);
}
async function closeStage() {
  const errors: unknown[] = [];
  try { if (page) { await closePage(page); page = undefined; } } catch (error) { errors.push(error); }
  try {
    if (service) {
      const stopping = service;
      const exited = serviceCompletion;
      if (!exited) throw new Error("Owned Stats exit observation is missing");
      if (!serviceExited) stopping.kill("SIGINT");
      const escalation = setTimeout(() => { if (!serviceExited) stopping.kill("SIGKILL"); }, 5000);
      try { await until(async () => serviceExited ? true : undefined, "owned Stats launcher exited", true); }
      finally { clearTimeout(escalation); }
      const code = await exited;
      service = undefined;
      if (code !== 130) throw new Error("Stats SIGINT exit " + code);
    }
  } catch (error) { errors.push(error); }
  try {
    if (expectedUrl) await until(async () => { try { await fetch(expectedUrl, { signal: AbortSignal.timeout(1000) }); } catch { return true; } }, "owned Stats port closed", true);
    const resource = owned.services.at(-1);
    if (resource) {
      if (!resource.nativePid || !resource.guardPid) throw new Error("Compiled Stats/guard process ownership was not captured; preserve the run ledger");
      await until(async () => {
        if (!processGone(resource.pid) || !processGone(resource.nativePid!) || !processGone(resource.guardPid!)) return;
        try { process.kill(-resource.guardPid!, 0); }
        catch (error) {
          const code = (error as NodeJS.ErrnoException).code;
          if (code === "ESRCH") return true;
          // EPERM: the guard's orphaned `sleep` is a zombie awaiting launchd; retry until the deadline.
          if (code !== "EPERM") throw error;
        }
      }, "owned Stats processes and detached guard group exited", true);
      if (!resource.preload) throw new Error("Private preload ownership was not captured; preserve the run ledger");
      try { await stat(resource.preload); throw new Error("Owned private preload directory survived Stats exit"); }
      catch (error) { if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error; }
      resource.closed = true;
    }
    await ledger();
  } catch (error) { errors.push(error); }
  try { if (owned.baselineVerified && browser?.connected) await assertPageBaseline(); } catch (error) { errors.push(error); }
  if (errors.length) {
    owned.cleanupFailures.push(...errors.map(String)); owned.cleanupErrors = owned.cleanupFailures.length;
    await ledger();
    throw new AggregateError(errors, "Stage resource cleanup failed");
  }
}
try {
  checkpoint();
  await Promise.all([mkdir(home), mkdir(cwd), mkdir(temporary), mkdir(dirname(official)), mkdir(openerDir)]);
  await copyFile(resolve(input), official);
  env.PATH = dirname(official) + ":" + (process.env.PATH ?? "");
  await ledger(); // Ownership exists before any command capable of opening a page.
  await writeFile(openerAudit, "");
  // Puppeteer's default SIGINT handler calls process.exit(130), bypassing our cleanup.
  owned.browserLaunchAttempted = true; await ledger();
  // Chromium on macOS ignores TMPDIR for its own temp directories; keep them in the run tree.
  browser = await puppeteer.launch({ executablePath: browserExecutable, headless: true, userDataDir: owned.browserProfile, env: { ...env, MAC_CHROMIUM_TMPDIR: temporary }, handleSIGINT: false, handleSIGTERM: false, handleSIGHUP: false, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  owned.browserPid = browser.process()?.pid ?? 0;
  await ledger();
  if (!owned.browserPid) throw new Error("Owned browser process identity is missing");
  const initialPages = await browser.pages();
  // This browser/profile belongs exclusively to this run, including its initial blank page.
  for (const initial of initialPages) { await recordPage(initial); await closePage(initial); }
  owned.baselinePages = await pageTargetIds();
  if (owned.baselinePages.length) throw new Error("Browser preflight did not establish an empty page-target baseline");
  owned.baselineVerified = true;
  await ledger();
  // Prove both cleanup paths before installing the plugin or starting Stats.
  for (const failAssertion of [false, true]) {
    page = await browser.newPage();
    await recordPage(page);
    try {
      if (failAssertion) throw new Error("intentional preflight assertion");
    } catch (error) {
      if (!failAssertion || !(error instanceof Error) || error.message !== "intentional preflight assertion") throw error;
    } finally {
      await closeStage();
    }
    await assertPageBaseline();
    console.log(failAssertion ? "Assertion-failure preflight cleanup passed" : "Success preflight cleanup passed");
  }
  bridge = Bun.serve({ hostname: "127.0.0.1", port: 0, async fetch(request) {
    const url = await request.text();
    if (request.method !== "POST" || url.replace(/\/$/, "") !== expectedUrl || !page) return new Response("unowned URL", { status: 400 });
    try {
      const compiled = JSON.parse(await readFile(hostMarker, "utf8"));
      const privateFile = compiled.options.match(/(?:^|\s)--preload=(\/\S+\/preload\.cjs)(?:\s|$)/)?.[1];
      const resource = owned.services.at(-1);
      if (!resource || !privateFile || !compiled.argv.includes("stats")) throw new Error("Compiled Stats startup ownership is missing");
      resource.nativePid = compiled.pid; resource.preload = dirname(privateFile);
      await readOpeners();
      const openers = owned.openers.filter(item => item.parent === compiled.pid);
      if (openers.length !== 1 || openers[0]!.cmd[1]?.replace(/\/$/, "") !== expectedUrl) throw new Error("Official opener identity or original URL was not captured");
      if (!owned.temporaryPaths.includes(resource.preload)) owned.temporaryPaths.push(resource.preload);
      await ledger(); // Record private ownership before forwarding the official automatic URL.
      const pageErrors: string[] = [];
      const onPageError = (error: unknown) => pageErrors.push("pageerror: " + (error instanceof Error ? error.message : String(error)));
      const onConsole = (message: { type(): string; text(): string }) => { if (message.type() === "error") pageErrors.push("console: " + message.text()); };
      page.on("pageerror", onPageError);
      page.on("console", onConsole);
      try {
        await page.goto(url, { waitUntil: "domcontentloaded" });
        await page.waitForSelector("#omp-stats-language");
      } catch (error) {
        // The opener exits 1 without output; keep the actual reason and page state in the run output.
        const state = await page.evaluate(() => ({ url: location.href, scripts: [...document.scripts].map(script => script.src), body: document.body?.innerText.slice(0, 200) })).catch(() => undefined);
        throw new Error(String(error) + " " + JSON.stringify({ state, pageErrors }));
      } finally {
        page.off("pageerror", onPageError);
        page.off("console", onConsole);
      }
      pageResources.get(page)!.url = url; await ledger(); opened = true;
      return new Response("page-observed");
    } catch (error) {
      console.error("Opener bridge failed:", String(error));
      return new Response(String(error), { status: 500 });
    }
  } });
  owned.bridge = { pid: process.pid, port: bridge.port!, closed: false }; await ledger();
  const opener = "#!" + process.execPath + "\nconst r=await fetch(" + JSON.stringify("http://127.0.0.1:" + bridge.port) + ",{method:'POST',body:Bun.argv[2],signal:AbortSignal.timeout(60000)});if(!r.ok||await r.text()!=='page-observed')process.exit(1);\n";
  await writeFile(join(openerDir, process.platform === "darwin" ? "open" : "xdg-open"), opener, { mode: 0o700 });
  env.PATH = openerDir + ":" + env.PATH;
  const hostMarker = join(root, "compiled-bun.json");
  const userPreload = join(root, "user-preload.cjs");
  const fetchAudit = join(root, "compiled-fetch.jsonl");
  const connectionAudit = join(root, "compiled-denied-connections.jsonl");
  await writeFile(userPreload, `const fs=require('node:fs');if(fs.realpathSync(process.execPath)===fs.realpathSync(${JSON.stringify(official)})){
fs.writeFileSync(${JSON.stringify(hostMarker)},JSON.stringify({pid:process.pid,bun:Bun.version,argv:Bun.argv,options:process.env.BUN_OPTIONS}));
const nativeSpawn=Bun.spawn;
Bun.spawn=function(...args){
  const child=Reflect.apply(nativeSpawn,Bun,args);
  const cmd=Array.isArray(args[0])?args[0]:args[0]?.cmd;
  if(cmd?.[0]==='open'||cmd?.[0]==='xdg-open'){
    fs.appendFileSync(${JSON.stringify(openerAudit)},JSON.stringify({phase:'spawn',pid:child.pid,parent:process.pid,cmd})+'\\n');
    child.exited.then(code=>fs.appendFileSync(${JSON.stringify(openerAudit)},JSON.stringify({phase:'exit',pid:child.pid,code})+'\\n'));
  }
  return child;
};
const record=(transport,url,method)=>fs.appendFileSync(${JSON.stringify(fetchAudit)},JSON.stringify({pid:process.pid,transport,url,method})+'\\n');
globalThis.fetch=async(input,init)=>{const url=String(typeof input==='string'||input instanceof URL?input:input.url);const method=init?.method||(typeof input==='object'&&input.method)||'GET';record('fetch',url,method);throw new Error('Test subprocess fetch dispatch disabled');};
for(const protocol of ['http','https']){
  const client=require('node:'+protocol);
  const originalRequest=client.request;
  const agent=new client.Agent({keepAlive:false});
  agent.createConnection=(_options,callback)=>{
    fs.appendFileSync(${JSON.stringify(connectionAudit)},JSON.stringify({pid:process.pid,protocol})+'\\n');
    queueMicrotask(()=>callback(new Error('Test subprocess native HTTP connection disabled')));
    return undefined;
  };
  for(const name of ['request','get'])client[name]=function(input,options,done){
    const extra=options&&typeof options==='object'?options:{};
    const opts=input&&typeof input==='object'&&!(input instanceof URL)?{...input,...extra}:extra;
    const url=typeof input==='string'||input instanceof URL?String(input):protocol+'://'+(opts.hostname??opts.host??'unknown')+(opts.port?':'+opts.port:'')+(opts.path??'/');
    record(protocol+'.'+name,url,opts.method??'GET');
    const callback=typeof options==='function'?options:done;
    const request=typeof input==='string'||input instanceof URL
      ?originalRequest.call(client,input,{...opts,agent},callback)
      :originalRequest.call(client,{...opts,agent},callback);
    if(name==='get')request.end();
    return request;
  };
}
for(const protocol of ['net','tls']){
  const client=require('node:'+protocol);
  for(const name of protocol==='net'?['connect','createConnection']:['connect'])client[name]=function(options,host){
    const opts=options&&typeof options==='object'?options:{port:options,host};
    record(protocol+'.'+name,protocol+'://'+(opts.hostname??opts.host??'unknown')+':'+(opts.port??''),'CONNECT');
    throw new Error('Test subprocess socket dispatch disabled');
  };
}
require('node:module').syncBuiltinESMExports?.();
}`);
  env.BUN_OPTIONS = "--smol --preload=" + userPreload;
  owned.temporaryPaths.push(userPreload, hostMarker, fetchAudit, connectionAudit); await ledger();
  if ((await command(official, ["--version"])).trim() !== "omp/" + VERSION) throw new Error("Actual host differs from locked development dependency");
  if (githubRef) {
    // Only package installation may access its public source/dependencies.
    // Runtime probes below retain the compiled no-dispatch guard.
    const options = env.BUN_OPTIONS;
    env.BUN_OPTIONS = "";
    try { await command(official, ["plugin", "install", "github:rockythink/omp-settings-zh#" + githubRef], false, 120_000); }
    finally { env.BUN_OPTIONS = options; }
    console.log("Clean GitHub installation:", githubRef);
  } else {
    await command(official, ["plugin", "link", repo]);
  }
  const marker = join(root, "compiled-metadata.json");
  const probe = join(root, "probe.ts");
  await writeFile(probe, `
    import { orderedSettings } from '@oh-my-pi/pi-coding-agent/config/all-settings';
    import { BUILTIN_SLASH_COMMAND_DEFS } from '@oh-my-pi/pi-coding-agent/slash-commands/builtin-registry';
    import { loadThemeSync } from '@oh-my-pi/pi-tui/theme/loader';
    import { setCurrentTheme } from '@oh-my-pi/pi-tui/theme/runtime';
    import { VERSION, getPluginsNodeModules } from '@oh-my-pi/pi-utils';

    export default function(pi) {
      pi.on('session_start', (_event, context) => {
        setTimeout(async () => {
          const settings = orderedSettings();
          const label = settings.find(x => x.id === 'autoResume').definition.ui.label;
          const option = settings.find(x => x.id === 'tui.vimModeDisplay').definition.ui.options.find(x => x.value === 'text');
          setCurrentTheme(loadThemeSync('dark', { symbolPreset: 'ascii' }));
          const commands = BUILTIN_SLASH_COMMAND_DEFS.map(({ name, aliases, description }) => ({ name, aliases, description }));
          await Bun.write(${JSON.stringify(marker)}, JSON.stringify({
            settings: { version: VERSION, label, option, model: { provider: context.model?.provider, id: context.model?.id }, plugins: getPluginsNodeModules() },
            commands,
          }));
          process.exit(label === '自动恢复' && option.description === '完整模式名称：NORMAL、INSERT、VISUAL、V-LINE、REPLACE' ? 0 : 1);
        }, 0);
      });
    }
  `);
  env.ANTHROPIC_API_KEY = "omp-native-smoke-not-a-credential";
  // OMP 19.2 rejects --no-tools with -e (a --no-tools session loads no extensions); keep one read-only tool.
  await command(official, ["--mode", "rpc", "--provider", "anthropic", "--model", "claude-opus-5-5", "--no-ui", "--tools", "read", "--no-skills", "--no-rules", "--no-session", "--no-title", "-e", probe]);
  delete env.ANTHROPIC_API_KEY;
  installed = await Bun.file(wrapper).exists();
  if (!installed) throw new Error("Default extension load did not install launcher");
  const compiled = JSON.parse(await readFile(marker, "utf8"));
  console.log("Compiled Settings:", JSON.stringify(compiled.settings));
  const commandReport = buildSlashCommandReport(compiled.commands, slashCommandTranslations);
  if (hasSlashCommandDrift(commandReport)) throw new Error("Compiled command registry drift: " + JSON.stringify(commandReport));
  console.log(`Compiled Commands: ${commandReport.completeCommands}/${commandReport.totalCommands} definitions, ${commandReport.totalIdentifiers} names/aliases, zero static drift`);
  console.log(await command(wrapper, ["plugin", "doctor"]));
  const raw = JSON.parse(await command(official, ["stats", "--json"]));
  const translated = JSON.parse(await command(wrapper, ["stats", "--json"]));
  if (!Bun.deepEquals(raw, translated)) throw new Error("Launcher changed Stats JSON");
  // Exercise original values that also appear as translated UI labels.
  const fixtureDir = join(env.PI_CODING_AGENT_DIR!, "sessions", "--stats-smoke--");
  await mkdir(fixtureDir, { recursive: true });
  const timestamp = Date.now();
  const iso = new Date(timestamp).toISOString();
  await writeFile(join(fixtureDir, `${iso.replace(/:/g, "-")}_${crypto.randomUUID()}.jsonl`), [
    { type: "session", version: 3, id: crypto.randomUUID(), timestamp: iso, cwd },
    { type: "message", id: "smoke-aiu", parentId: null, timestamp: iso, message: {
      role: "assistant", provider: "github-copilot", model: "AI credits", api: "openai-completions",
      content: [{ type: "text", text: "AI credits" }, { type: "toolCall", id: "smoke-tool", name: "Tools", arguments: {} }],
      timestamp, stopReason: "toolUse",
      usage: { input: 9, output: 1, cacheRead: 0, cacheWrite: 0, totalTokens: 10, aiu: { nano: 1_250_000_000 } },
    } },
    { type: "message", id: "smoke-result", parentId: "smoke-aiu", timestamp: iso, message: {
      role: "toolResult", toolCallId: "smoke-tool", toolName: "Tools", content: [{ type: "text", text: "Result" }],
      isError: false, timestamp,
    } },
    { type: "message", id: "smoke-error", parentId: "smoke-result", timestamp: iso, message: {
      role: "assistant", provider: "github-copilot", model: "Requests", api: "openai-completions",
      content: [], timestamp, stopReason: "error", errorMessage: "Requests",
      usage: { input: 1, output: 0, cacheRead: 0, cacheWrite: 0, totalTokens: 1 },
    } },
  ].map(entry => JSON.stringify(entry)).join("\n") + "\n");
  for (const failure of [true, false]) {
    checkpoint();
    const reserve = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: () => new Response() });
    const port = reserve.port!; reserve.stop(true);
    expectedUrl = `http://127.0.0.1:${port}`; opened = false;
    page = await browser.newPage(); await recordPage(page);
    service = Bun.spawn([wrapper, "stats", "--port", String(port), "--host", "127.0.0.1"], { cwd, env, stdin: "ignore", stdout: "pipe", stderr: "pipe" });
    serviceExited = false;
    serviceCompletion = service.exited.then(code => { serviceExited = true; return code; });
    owned.services.push({ pid: service.pid, port, closed: false }); await ledger();
    const stdout = new Response(service.stdout).text(); const stderr = new Response(service.stderr).text();
    let intentional = false;
    try {
      await until(async () => { if (serviceExited) throw new Error(await stderr); return opened ? true : undefined; }, "official automatic URL observed in owned page");
      const listeners = (await command("lsof", ["-nP", "-iTCP:" + port, "-sTCP:LISTEN", "-Fp"])).split("\n").filter(line => line.startsWith("p"));
      if (listeners.length !== 1) throw new Error("Expected exactly one official Stats listener");
      const nativePid = listeners[0]!.slice(1);
      const allListeners = (await command("lsof", ["-nP", "-a", "-p", nativePid, "-iTCP", "-sTCP:LISTEN", "-Fn"])).split("\n").filter(line => line.startsWith("n"));
      if (allListeners.length !== 1 || !allListeners[0]!.endsWith(":" + port)) throw new Error("Official Stats process has unexpected listener");
      const resource = owned.services.at(-1)!;
      if (resource.nativePid !== Number(nativePid)) throw new Error("Stats listener does not match compiled startup ownership");
      const childPids = (await command("pgrep", ["-P", String(service!.pid)])).trim().split(/\s+/);
      let privateDirectory: string | undefined;
      for (const childPid of childPids) {
        const processArgs = await command("ps", ["-ww", "-p", childPid, "-o", "args="]);
        const guard = processArgs.trim().match(/omp-stats-guard (\d+) (\d+) (\S+)$/);
        if (!guard) continue;
        if (resource.guardPid || Number(guard[1]) !== service!.pid || Number(guard[2]) !== Number(nativePid)) throw new Error("Stats guard process identity does not match its launcher/native owner");
        resource.guardPid = Number(childPid); privateDirectory = guard[3];
        await ledger();
      }
      if (!privateDirectory) throw new Error("Cannot identify owned private preload directory and guard process");
      if (resource.preload !== privateDirectory) throw new Error("Guard private directory does not match compiled startup ownership");
      if (((await stat(privateDirectory)).mode & 0o777) !== 0o700 || ((await stat(join(privateDirectory, "preload.cjs"))).mode & 0o777) !== 0o600) throw new Error("Private preload permissions changed");
      const compiled = JSON.parse(await readFile(hostMarker, "utf8"));
      if (compiled.pid !== Number(nativePid) || !compiled.options.startsWith(env.BUN_OPTIONS)) throw new Error("Actual compiled Bun did not retain and execute user preload/flags");
      console.log("Official process", nativePid, "single listener", allListeners[0], "compiled Bun", compiled.bun, "merged user preload", compiled.options);
      await until(async () => {
        await readOpeners();
        const openers = owned.openers.filter(item => item.parent === Number(nativePid));
        return openers.length === 1 && openers[0]!.exitCode === 0 && openers[0]!.closed ? true : undefined;
      }, "official automatic opener exited successfully");
      if (failure) { intentional = true; throw new Error("intentional cleanup assertion"); }
      if (await page.$eval("html", node => node.lang) !== "zh-CN") throw new Error("Cold Stats not Chinese");
      const creditLabel = (label: string) => page!.waitForFunction(expected => Array.from(document.querySelectorAll(".stat"))
        .some(stat => stat.querySelector(".stat-label")?.textContent === expected && stat.querySelector(".stat-value")?.textContent === "1.25"), {}, label);
      await creditLabel("AI 积分");
      await page.setViewport({ width: 1280, height: 900 });
      await page.screenshot({ path: resourceLedger + ".stats-zh.png", fullPage: true });
      console.log("Compiled Stats Chinese screenshot:", resourceLedger + ".stats-zh.png");
      await page.click("#omp-stats-language button:nth-child(2)");
      await page.waitForFunction(() => document.documentElement.lang === "en");
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => document.documentElement.lang === "en" && !!document.querySelector("#omp-stats-language"));
      await creditLabel("AI credits");
      await page.screenshot({ path: resourceLedger + ".stats-en.png", fullPage: true });
      console.log("Compiled Stats English screenshot:", resourceLedger + ".stats-en.png");
      await page.click("#omp-stats-language button:nth-child(1)");
      await page.waitForFunction(() => document.documentElement.lang === "zh-CN");
      await creditLabel("AI 积分");
      await page.click('button[aria-label="跟随系统主题（点击切换）"]');
      await page.waitForSelector('button[aria-label="浅色主题（点击切换）"]');
      await page.click("#omp-stats-language button:nth-child(2)");
      await page.waitForSelector('button[aria-label="Light theme (click to switch)"]');
      await page.click("#omp-stats-language button:nth-child(1)");
      await page.waitForSelector('button[aria-label="浅色主题（点击切换）"]');
      const providerTitle = "服务端上报的 GitHub Copilot AI 积分，所有请求均未上报时显示破折号";
      await page.goto(expectedUrl + "/#/providers", { waitUntil: "domcontentloaded" });
      await page.waitForFunction(title => Array.from(document.querySelectorAll("th[title]"))
        .some(th => th.getAttribute("title") === title && th.textContent?.trim() === "AI 积分"), {}, providerTitle);
      for (const [route, detail] of [["models", ".models-detail"], ["requests", ".drawer"]] as const) {
        await page.goto(expectedUrl + "/#/" + route, { waitUntil: "domcontentloaded" });
        const request = await page.waitForFunction(() => Array.from(document.querySelectorAll(".shell-content > :not([hidden]) tbody .cell-primary"))
          .find(cell => cell.textContent === "AI credits")?.closest("tr[data-clickable='true']"));
        try {
          const row = request.asElement();
          if (!row) throw new Error("Literal model ID is missing from the " + route + " table");
          await row.press("Enter");
        } finally { await request.dispose(); }
        await page.waitForFunction(scope => Array.from(document.querySelectorAll(scope + " .kv-item"))
          .some(item => item.querySelector(".kv-key")?.textContent === "AI 积分" && item.querySelector(".kv-value")?.textContent === "1.25"), {}, detail)
          .catch(error => { throw new Error("Missing localized AI credits in " + route + " details", { cause: error }); });
        if (route === "requests") {
          await page.keyboard.press("Escape");
          await page.waitForSelector(".drawer", { hidden: true });
        }
      }
      for (const route of ["requests", "errors"]) {
        await page.goto(expectedUrl + "/#/" + route, { waitUntil: "domcontentloaded" });
        await page.waitForFunction(() => Array.from(document.querySelectorAll('.shell-content > :not([hidden]) th[title="API 等价费用估算"]'))
          .some(cell => cell.textContent?.trim() === "费用"));
      }
      await page.waitForFunction(() => Array.from(document.querySelectorAll('.shell-content > :not([hidden]) .errors-message'))
        .some(cell => cell.textContent === "Requests" && cell.getAttribute("title") === "Requests"));
      await page.goto(expectedUrl + "/#/tools", { waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => {
        const tool = document.querySelector('.shell-content > :not([hidden]) .tools-name[title="Tools"]');
        const header = tool?.closest("table")?.querySelector('th[title="送回上下文的工具结果文本字符数"]');
        return tool?.textContent === "Tools" && header?.textContent?.trim() === "结果";
      });
      console.log("Compiled Stats: theme accessibility attributes restore, Requests/Errors/Tools table copy translates and matching error/tool data stays literal");
      console.log("Compiled Stats: AI credits shown as 1.25 in Overview, model details and request drawer, provider title translated, literal model ID preserved");
      const originalApi = await fetch(expectedUrl + "/api/stats/recent");
      if (!originalApi.ok || !originalApi.headers.get("content-type")?.includes("json")) throw new Error("Official API unavailable");
      const recent = await originalApi.json() as { model: string; usage: { aiu?: { nano: number } } }[];
      if (recent.find(row => row.model === "AI credits")?.usage.aiu?.nano !== 1_250_000_000) throw new Error("Official AI credit amount or model ID changed in the API");
      // Finish wide-screen interactions before crossing responsive breakpoints.
      // Keep the narrow viewport through teardown; no immediate post-expansion hit testing.
      await page.goto(expectedUrl + "/#/", { waitUntil: "domcontentloaded" });
      await creditLabel("AI 积分");
      await page.setViewport({ width: 390, height: 900 });
      await page.waitForFunction(() => (document.querySelector(".sidebar")?.getBoundingClientRect().right ?? 1) <= 0);
      await page.screenshot({ path: resourceLedger + ".stats-zh-narrow.png", fullPage: true });
      await page.click("#omp-stats-language button:nth-child(2)");
      await page.waitForFunction(() => document.documentElement.lang === "en");
      await creditLabel("AI credits");
      await page.screenshot({ path: resourceLedger + ".stats-en-narrow.png", fullPage: true });
      console.log("Compiled Stats narrow bilingual screenshots:", resourceLedger + ".stats-zh-narrow.png", resourceLedger + ".stats-en-narrow.png");
      console.log("Compiled Stats: automatic opener URL, Chinese/English, refresh, same-origin API and original host/port", expectedUrl);
    } catch (error) { if (!intentional || !(error instanceof Error) || error.message !== "intentional cleanup assertion") throw error; }
    finally { await closeStage(); await Promise.all([stdout, stderr]); }
    await assertPageBaseline();
    console.log(failure ? "Assertion-failure cleanup passed" : "Success cleanup passed", JSON.stringify(owned));
  }
  await command(wrapper, ["plugin", "uninstall", "omp-settings-zh", "--dry-run"]);
  if (!(await Bun.file(wrapper).exists())) throw new Error("Dry-run removed launcher");
  await command(wrapper, ["plugin", "uninstall", "omp-settings-zh"]);
  if (await Bun.file(wrapper).exists()) throw new Error("Standard uninstall left launcher");
  installed = false;
  if ((await command(official, ["--version"])).trim() !== "omp/" + VERSION) throw new Error("Official executable changed");
  const attempts = (await readFile(fetchAudit, "utf8").catch((error: NodeJS.ErrnoException) => { if (error.code === "ENOENT") return ""; throw error; })).trim().split("\n").filter(Boolean).map(line => JSON.parse(line) as { pid: number; transport: string; url: string; method: string });
  const denials = (await readFile(connectionAudit, "utf8")).trim().split("\n").filter(Boolean).map(line => JSON.parse(line) as { pid: number; protocol: string });
  console.log("Compiled dispatch audit:", JSON.stringify(attempts));
  let catalogues = 0, probes = 0, warmups = 0, versionLookups = 0, nativeRequests = 0, nativeWarmup = false;
  for (const attempt of attempts) {
    const url = new URL(attempt.url);
    if (/^https?\.(?:request|get)$/.test(attempt.transport)) nativeRequests++;
    // Anthropic's 19.4.3 first-party preconnect uses a credential-free HEAD on /api/hello.
    if (attempt.method === "HEAD" && url.href === "https://api.anthropic.com/api/hello") {
      warmups++;
      nativeWarmup ||= attempt.transport === "https.request" && denials.some(item => item.pid === attempt.pid && item.protocol === "https");
    } else if (attempt.method === "GET" && url.hostname === "127.0.0.1" && url.pathname === "/api/stats/models" && owned.services.some(item => item.port === Number(url.port))) {
      probes++;
    } else if (attempt.method === "GET" && /\/(?:models(?:\.json\.zstd)?|tags|props)$/.test(url.pathname)) {
      catalogues++;
    } else if (attempt.method === "GET" && url.href === "https://registry.npmjs.org/@openai/codex/latest") {
      // 18.22.2 pi-catalog codex-version: credential-free dist-tag lookup when no fresh record exists.
      versionLookups++;
    } else throw new Error("Unexpected request attempt (blocked): " + JSON.stringify(attempt));
  }
  if (!nativeWarmup || denials.length !== nativeRequests) throw new Error("Compiled native HTTPS warm-up did not reach the asynchronous no-socket rejection");
  console.log("Compiled network audit:", catalogues, "catalogue GET,", versionLookups, "Codex version GET,", probes, "Stats identity GET and", warmups, "credential-free warm-up HEAD attempts blocked before dispatch; no inference attempts");
  checkpoint();
  console.log("Native macOS/Linux smoke passed; test-only opener forwarding is not the system-default opener contract.");
} catch (error) {
  if (!interruption || error !== interruption) throw error;
  process.exitCode = signalExitCode;
  console.error(interruption.message);
} finally {
  const errors: unknown[] = [];
  try { await closeStage(); } catch (error) { errors.push(error); }
  try {
    await readOpeners();
    for (const opener of owned.openers) {
      if (!processGone(opener.pid)) process.kill(opener.pid, "SIGTERM");
    }
    await until(async () => {
      await readOpeners();
      return owned.openers.every(item => item.exitCode !== undefined && item.closed) ? true : undefined;
    }, "owned automatic opener exits observed", true);
  } catch (error) { errors.push(error); }
  try {
    if (bridge && owned.bridge) {
      await bridge.stop(true);
      const url = "http://127.0.0.1:" + owned.bridge.port;
      await until(async () => { try { await fetch(url, { signal: AbortSignal.timeout(1000) }); } catch { return true; } }, "owned opener bridge port closed", true);
      owned.bridge.closed = true; await ledger();
    }
  } catch (error) { errors.push(error); }
  try {
    if (browser) {
      await browser.close();
      await until(async () => processGone(owned.browserPid) ? true : undefined, "owned browser process exited", true);
      owned.browserClosed = true;
      // Observed browser process death destroys its remaining owned page targets.
      for (const resource of owned.pages) if (!resource.closed) { resource.closed = true; owned.pagesClosed++; }
      await ledger();
    }
    if (owned.browserLaunchAttempted && (!owned.browserClosed || !owned.baselineVerified)) throw new Error("Browser launch/baseline ownership was not fully established; preserve the run ledger");
  } catch (error) { errors.push(error); }
  try { if (installed || await Bun.file(wrapper).exists()) await command(process.execPath, [join(repo, "src/cli/install.ts"), "uninstall"], true); } catch (error) { errors.push(error); }
  if (owned.commands.some(resource => !resource.groupClosed) || owned.services.some(resource => !resource.closed) || owned.openers.some(resource => !resource.closed) || owned.pages.some(resource => !resource.closed) || (owned.bridge && !owned.bridge.closed)) errors.push(new Error("Owned resources have unobserved cleanup; preserve the run ledger"));
  if (!errors.length && !owned.cleanupFailures.length) {
    try { await rm(root, { recursive: true, force: true }); owned.rootRemoved = true; } catch (error) { errors.push(error); }
  }
  owned.cleanupFailures.push(...errors.map(String)); owned.cleanupErrors = owned.cleanupFailures.length;
  await ledger();
  console.log("Resource cleanup:", JSON.stringify(owned));
  process.off("SIGINT", onSigint);
  process.off("SIGTERM", onSigterm);
  process.off("SIGHUP", onSighup);
  if (owned.cleanupErrors) throw new AggregateError([...owned.cleanupFailures], "Owned resource cleanup failed; see ledger/output for " + resourceLedger);
}
