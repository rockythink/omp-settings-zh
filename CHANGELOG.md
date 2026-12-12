# Changelog

从 18.4.6 起，宿主适配以目标 OMP 稳定版编号为基线；独立插件增量使用新的补丁号并注明实际宿主，不复用已发布编号，不修改历史标签。

## [19.5.1] - 2026-12-12（未发布候选）

- 对齐官方 OMP、coding-agent、utils、Stats 和 TUI 19.5.1，固定官方提交 `1260b67459232c47a4bfacc979d95c929f6e3525`。
- Settings 保持 526 项 UI，复核最大并发请求数与浏览器两项说明；保留认证规则上限只能降低不能提高、URL 读取的无头浏览器回退语义。新增无 UI 的 Mnemopi 余弦阈值不补造面板。
- Commands 的 94 个定义、104 个标识、10 个别名、27 个动态回调及补全接口不变，不重译。官方计划模型恢复与 Esc 行为修复继续由宿主处理。
- Stats 仅更新统计卡片微图 CSS，内嵌客户端与官方制品逐字节匹配；既有文案、JS、DOM、API/SSE 和权限保持。编译冒烟增加中英文宽/窄屏截图，复用原主标签。
- 桌面仍锁定且无显示器，完整三面、默认系统开页、当前制品首次自然摄取及精确 SHA 冷安装待验，不发布。19.5.0 候选由本候选取代；Tern 可选未验证，Windows 草稿独立维护。

## [19.5.0] - 2026-12-11（未发布候选）

- 对齐官方 OMP、coding-agent、utils、Stats 和 TUI 19.5.0，固定官方提交 `a5f826f1852f60006122faf97da8a784dee50396`。
- Settings 更新到 526 项 UI：新增保存拒绝请求、允许模型选择搜索提供商，删除外部思考重定位，复核编辑模式说明中的 sloppy。只翻译显示元数据，不启用日志或搜索选择，不复制官方默认值变化。
- Commands 保持 94 个定义、104 个标识、10 个别名和 27 个动态回调，复核 `/handoff --local` 说明。保留官方新增的草稿内同步补全与动作，参数、插入、执行及周围草稿交回原 provider。
- Stats 客户端源码、构建及官方二进制内嵌客户端不变；服务端更新编辑历史解析和 Spotlight 归因，保留原计算、API、权限及显示边界。
- 当前桌面锁定、显示器计数为 0；完整三面、系统默认开页、当前制品首次自然摄取和精确 SHA 冷安装仍待验，不发布。19.4.11 候选由本候选取代；Tern 可选未验证，Windows 草稿独立维护。


## [19.4.11] - 2026-12-10（未发布候选）

- 对齐官方 OMP、coding-agent、utils、Stats 和 TUI 19.4.11，固定官方提交 `466650e50829dfbc461ec28540dc2394d9cabe0f`。
- Settings 更新到 525 项 UI：新增 7、删除 4、复核 5。新增步骤摘要、预测超时、空闲压缩顺序、Spotlight 预算、最大空闲代理数、Relay 浏览器和 CPU 采样；保留原生条件、默认值、请求风险和保存。
- Commands 新增 `/perf`，共 94 个定义、104 个标识、10 个别名；27 个动态回调保持。新增 `/compact` Spotlight 条件候选与提示透传回归，参数和插入仍由官方处理。
- Stats 客户端源码、构建及官方二进制内嵌客户端保持一致；仅服务端遍历、JSONL 解析及注释变化，不重译既有页面。
- 当前桌面锁定、显示器计数为 0；完整三面、系统默认开页、当前制品自然冷摄取和精确 SHA 冷安装待验，不发布。19.4.9 候选由本候选取代；Tern 可选未验证，Windows 草稿独立维护。


## [19.4.9] - 2026-12-09（未发布候选）

- 对齐官方 OMP、coding-agent、utils、Stats 和 TUI 19.4.9，固定官方提交 `67e3ac158b31c811b126d7e0e201ce62c60001b7`。
- Settings 从 518 增至 522 项 UI：新增 5 项、删除 1 项、复核 2 项待办提醒，其余保留项不重译。新增官方枚举菜单模糊筛选由原面板负责，不复制筛选、预览或保存逻辑。
- Commands 保持 93 个命令，新增 `/cd` 别名，共 103 个标识、10 个别名；更新 `/loop`、`/branch` 说明。27 个动态回调和补全接口保持，原生 frecency 排序、debug 工具及 secrets 参数原文不变。
- Stats 的 123 份源码及客户端构建无变化，本机官方二进制内嵌客户端匹配。沿用固定译文、严格模板、DOM 与数据边界，不重新改译。
- 冻结安装与 `bun run check` 通过（73 测试、Settings 522/522、Commands 93/93，漂移 0）。官方编译版定向冒烟验证共享元数据、原命令注册表和 Stats 单监听器、语言切换、数据边界、已有 preload 及卸载；正常和人为失败回收通过，5 页创建/关闭、账本进程和端口均闭合。该测试专属 opener 不代证默认浏览器门禁。
- 桌面已解锁，但默认 Chrome 页面身份和安全回收前提尚未建立；完整三面、默认开页、当前制品自然冷摄取和精确 SHA 冷安装待验，不发布。Tern 可选路径未验证，Windows 草稿独立维护。


## [19.4.3] - 2026-12-04（未发布候选）

- 对齐官方 OMP、coding-agent、utils、Stats 和 TUI 19.4.3，固定官方提交 `95ebe3e61da61c2d6e1bfaee8e95f604db5312f0`。
- Settings 从 504 增至 518 项 UI，新增 15 项、删除 1 项、复核 2 项说明。三条输入确认设置保留官方动态键位。
- Commands 增至 93 个命令、102 个标识和 27 个动态回调。补译 `/sampling`、`/secrets`，更新 `/switch` 的 `:speed` 说明，翻译 `/fast`、`/ultrafast` 状态。模型参数继续通过原生菜单选择和插入。
- Stats 客户端构建与上一基线逐字节一致，沿用译文。完整三面、系统默认开页、当前制品冷摄取和精确 SHA 冷安装待验。Tern 可选路径未验证。

## [19.4.1] - 2026-12-02（历史未发布候选）

- 对齐官方 OMP、coding-agent、utils、Stats 和 TUI 19.4.1，固定官方提交 `4d358eb90b1805528527240c7819dfe32edd3263`。
- Settings 覆盖从 502 增至 504 项 UI。新增工具调用拦截和 SSH 连接复用，更新状态栏分隔符、终端标题运行状态、动态效果和启动动画的说明。
- Commands 保留 91 个定义和 9 个别名的原有译文。复核 26 个动态回调和官方自定义键位，编译版冒烟增加实际注册表原文和别名检查。
- Stats 客户端无变化，沿用现有译文。SQLite 初始化由官方改为共享已成功初始化的句柄，初始化失败时关闭新句柄。
- 完整三面、系统默认开页、当前制品冷摄取及精确 SHA 冷安装待验。Tern 可选路径未验证，Windows 草稿独立维护。

## [19.4.0] - 2026-11-30（未发布候选）

- 对齐官方 OMP、coding-agent、utils、Stats 和 TUI 19.4.0，固定官方提交 `b28a3d938dfc2dc51a94c4e068e7f5041f77379a`。
- Settings 由 499 增至 502 项 UI。新增提供商图标、代码块边框和 Act，复核后台进程回收、浏览器页签冻结及三项代码托管缓存说明。
- Commands 新增 `/schedule` 顶层说明及已安排提示词数量。参数补全和提示词正文保留原文。共 91 个命令、9 个别名和 26 个动态回调。
- Stats 复核主题控件、Requests/Errors 共用请求表和 Tools 共用列，沿用既有译文与数据边界。
- 完整三面、系统默认开页、当前制品冷摄取及精确 SHA 冷安装待验。Tern 可选路径未验证，Windows 草稿独立维护。

## [19.3.0] - 2026-11-29（未发布候选）

- 对齐官方 OMP、coding-agent、utils、Stats 和 TUI 19.3.0，固定官方提交 `828ffec8b1250c7da95df78d6ce27857ae9a8df7`。本机二进制与官方 darwin-arm64 校验和一致，`omp update` 确认已是最新版。
- Settings 由 487 增至 499 项 UI。新增 18 项，删除 6 项，复核 21 项原文或选项变化。新增全屏终端动态键位说明、工具活动三档显示、Devin 服务层级、云端朗读与 Codex 重置额度选项。其余 460 项原文与译文保持。
- Commands 为 90 个命令、99 个名称及别名。新增 `/ultrafast`，更新 `/fast`、`/computer`、`/reload-plugins`、`/skills`，移除官方已撤销的两项动态说明。透传官方统一提及菜单的预热、同步候选、异步增量和接受动作。
- Stats 补译 AI 积分标签及提供商表头提示。复用现有 UI 选择器，积分数值、空值、同名数据及权限仍按官方行为处理。官方冷摄取修复属于目标标签，完整冷启动验收仍待执行。
- 冻结安装和 `bun run check` 通过（73 个测试，Settings 499/499、Commands 90/90，漂移为零）。真实官方编译版以隔离本地 link 和测试专用 opener 复验积分四处展示、数值及原 API、单监听器、BUN_OPTIONS 合并和卸载，正常与人为失败资源回收通过。稳定性回归独立于系统默认 opener 和冷摄取门禁。
- 锁屏期间只执行用于当前适配的定向回归。真实完整交互、系统默认开页及精确 SHA 冷安装待验，19.3.0 取代 19.2.1 候选。Tern 可选路径未验证，Windows 草稿独立维护。

## [19.2.1] - 2026-11-26（未发布候选）

- 对齐官方OMP/coding-agent/utils/Stats/TUI19.2.1，固定tag commit `b55cd1bb664d8ab46ddc77f2a34eb47555dbf1ac`。本机官方二进制SHA-256 `43943119837612b2da72250ab7efe22ff8ca239eabebd4f702f34e3a144fdd3d`匹配官方darwin-arm64 Release digest；经受管启动器 `omp update` 确认Already up to date，未改变安装来源。
- Settings648定义/487UI：新增 `bash.reapBackground`（回收后台进程），准确保留停止时提醒、会话结束终止未登记服务的 `&` 进程及RPC关闭条件；其余486项/9动态getter不重译。官方窗口新增原生搜索输入子节点，注册表/设置host/defs不变，硬编码提示保持英文。
- Commands89定义/98标识/9别名/27动态回调：注册表、动态说明、补全provider及可选能力不变；命令侧主要把errorMessage移至pi-utils，`/wt`创建增加session归属，均属执行侧。
- Stats121源码仅Frustration客户端/服务端共用errorMessage，文案、DOM、query修复及开页流程不变；946键/156通用模板＋9属性模板和browser/mutations/preload不改。npm与固定官方Git树比较除已知生成的Browser Relay包外一致，不以npm包替代实际官方运行时。
- 定向回归通过：冻结安装无变化，`bun run check` 72测试/2760断言；Settings487/487、Schema0，Commands89/89、98标识、漂移0。真实官方19.2.1 compiled smoke通过共享设置、中英切换/刷新/API、单监听器及flags/用户preload合并；正常/人为失败回收、5页创建/5页关闭、cleanupErrors0，全部账本PID退出与端口关闭。测试专属opener不代证默认系统opener。
- 桌面仍锁定，完整三面交互、当前制品冷摄取、默认opener与精确SHA冷安装最终门禁未完成，保持未发布；19.2.0候选由本候选取代。Tern可选未验证，Windows不纳入。

## [19.2.0] - 2026-11-25（未发布候选）

- 对齐官方OMP 19.2.0（coding-agent/utils/Stats/TUI最新稳定版均19.2.0；官方TUI重写，pi-tui源码475→162份，设置面板/补全/键位迁入coding-agent），固定官方tag commit `5c5ecb16fa4903c09a57a84983e482d9c9c2232e`（完整树12831项未截断）；按Git blob比较，npm的coding-agent 2787/2788份源码与官方树一致（唯一例外仍为发布时生成的Browser Relay扩展包`extension.generated.json`），utils151、Stats121、TUI162份全同。#17758为v19.2.0祖先（ahead 6370、behind 0）。
- 宿主：11-25经受管启动器`omp update`共7次（继承代理4次、不继承代理3次）均在从官方构建服务下载223.6MB二进制时ECONNRESET，`update.auto`同样失败；同网络下GitHub Release资产直连约7MB/s。未改用其他安装方式，compiled smoke改用与CI相同的方式：官方GitHub资产`omp-darwin-arm64`下载到临时目录，SHA-256 `56cf390ea50791ba089878318d0107a959c6f05c3fb9ad7d422023282be3926f`与SHA256SUMS及Release digest一致，`--version`为19.2.0，内嵌Bun1.4.5。11-26构建服务恢复，`omp update`经补丁把本机官方19.1.1升到19.2.0，SHA-256与上述资产相同；本机插件经`omp plugin upgrade`升到19.2.0（`60a93aa`），doctor 5/0/0。
- Settings：647定义/486UI，9动态getter不变。新增`tui.vimShowCommand`（Vim 显示命令）、`tui.vimYankToClipboard`（Vim 复制同步到剪贴板）、`tui.vimStartMode`（Vim 起始模式：插入/普通）；`prewalk.auto`新增`escalate`（升级），`prewalk.from`、`prewalk.autoTarget`、`prewalk.auto`的suggest、`tui.tight`、`tui.vimModeDisplay`的none、`paste.largeMenuThreshold`按新原文改译。另9项getter说明只因官方键位改按主题符号渲染（Esc→⎋、Tab→⇥、Shift→⇧）而哈希变化，`descriptionSource`占位不变、不重译；`composer.recallClearedDrafts`的Ctrl在macOS为`⌃C`、Linux为`Ctrl+C`，以`byPlatform`分别绑定哈希。其余468项不重译。新全屏设置窗口每次打开仍从注册表读取元数据；页签与页首说明为硬编码英文。
- Commands：89定义/98标识/9别名/27动态回调；仅`/branch`（别名`/rewind`）说明变化并改译。补全provider与`AutocompleteItem`迁入coding-agent`autocomplete/autocomplete.ts`，接口与可选能力不变，`addAutocompleteProvider`仍按注册顺序包装。`effort`/`switch`/`loop`键位getter源码不变但默认主题渲染为`⇧⇥`/`⌥P`/`⎋`；`commands:check`先固定官方ASCII符号预设，使`effort`继续逐字比对，不放宽为键位占位。
- Stats：客户端逐字节不变，仅服务端`parser.ts`一处注释；`stats-cli`只迁移导入，`utils/open.ts`与`getPluginsNodeModules`不变；译文与browser/mutations/preload不改。
- 测试与冒烟脚本随官方模块迁移改导入（`CombinedAutocompleteProvider`、`settings-defs`、键位与主题运行时），切换主题改用`setCurrentTheme`。冻结安装与完整check：72测试/2760断言，Settings486/486、Schema0，Commands89/89与98标识、漂移0，2123项显示变更/3次恢复/源码网络0。
- 驱动：官方19.2.0令`--no-tools`会话不加载扩展，并拒绝与`-e`同用；`scripts/smoke-cli.ts`的RPC探针改为`--tools read`。首轮本地smoke与`4a1fdf5`的CI（macOS/Linux的`bun run check`均通过）都因此在编译版步骤失败关闭（本地cleanupErrors0、运行树删除），属驱动与新官方参数校验冲突，非产品回归。修正后官方19.2.0 compiled smoke通过：成功/人为失败预检、5页建/关、两服务各单监听器、内嵌Bun1.4.5合并`--smol`与用户preload、compiled共享设置“自动恢复”/“文本”、doctor3/1/0、16目录GET/2身份GET/1无凭据HEAD在dispatch前拦截，推理0，cleanupErrors0、rootRemoved。
- 仍锁屏：真实TUI三面交互、完整Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期与精确SHA冷GitHub安装未运行，不发布。Tern可选未验证，Windows不纳入。

## [19.1.1] - 2026-11-23（未发布候选）

- 对齐官方OMP 19.1.1（coding-agent/utils/Stats/TUI最新稳定版均19.1.1），固定官方tag commit `31ffee513f27a01bba7d4dfbe12bae239cdc646a`（完整树12090项未截断）；按Git blob比较，npm的coding-agent 2096/2097份源码与官方树一致（唯一例外仍为发布时生成的Browser Relay扩展包`extension.generated.json`），utils151、Stats121、TUI475份全同。官方`update.auto`把19.1.0→19.1.1装到原官方位置`~/.local/bin/omp`，经受管启动器`omp update`报告已最新，SHA-256 `d5a3324acd98375a01698a1b0c018be48caed2956c8aa9044ad137fe43bc0400`与官方darwin-arm64资产相同，受管启动器逐字节不变。#17758为v19.1.1祖先（ahead 5844、behind 0）。
- Settings：644定义/483UI，9动态getter不变。新增`todo.backend`（待办后端；可选项由宿主`runtimeOptions`注入，“Native”及其说明为宿主硬编码，保持英文）；官方把`computer.backgroundFallback`（takeover/refuse）改为`computer.takeover`（fallback/foreground/always/refuse，旧`refuse`值由官方迁移），插件删除旧译文并按新原文翻译“计算机接管”及“回退接管/前台窗口/始终接管/拒绝”四个选项。其余481项原文哈希不变。
- Commands无补全变化：89定义/98标识/9别名/27动态回调，漂移0。`builtin-registry.ts`与`pi-tui/autocomplete.ts`逐字节不变；`/wt`工作树Hook警告与`/computer`状态行仅执行侧变化；extensibility新增`registerTodoBackend`、startup-deferral缓存v2→v3，均不涉及补全provider接口。
- Stats：客户端仅Spotlight Hero/Savings/Steps说明文案变化（回取基线按“plain是否限制了该结果”分侧计价，并计入精简处理未删减结果的回取）。替换3个静态键与2个既有模板；Savings的Token页脚新含官方`minHoldouts`数值，由静态键改为严格模板，旧键删除（946键、156通用模板＋9属性模板）。测试补充新模板保留数值、拒绝数据后缀的用例。
- 冻结安装与完整check：72测试/2760断言，Settings483/483、Schema0，Commands89/89与98标识、漂移0，2110项显示变更/3次恢复/源码网络0。真实官方19.1.1 compiled smoke首轮通过（无头受管Chrome、测试专属opener）：成功/人为失败预检、5页建/关、两服务单监听器、合并`--smol`与用户preload、doctor3/1/0、私有preload目录删除，cleanupErrors0。
- 仍锁屏：真实TUI三面交互、完整Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期与精确SHA冷GitHub安装未重验，不发布。Tern可选未验证，Windows不纳入。

## [19.1.0] - 2026-11-21（未发布候选）

- 对齐官方OMP 19.1.0（coding-agent/utils/Stats/TUI最新稳定版均19.1.0），固定官方tag commit `a7135b8f31826c878734388b648f52bed8da436e`；按Git blob比较，npm的coding-agent 2092/2093份源码与官方树一致（唯一例外为发布时生成、不在Git树中的Browser Relay扩展包`extension.generated.json`），utils151、Stats121、TUI475份全同。官方`update.auto`把19.0.1→19.1.0装到原官方位置`~/.local/bin/omp`、受管启动器未变；`omp update`报告已最新，SHA-256 `dca56436…`匹配darwin-arm64资产，内嵌及最低外部Bun1.4.4。peer范围保持`>=19.0.0 <20`。
- Settings：643定义/482UI，9动态getter不变。官方把`tools.xdev*`（`xd://`设备）改为`tools.commands`/`commandDocs`/`commandInline`/`commandNotices`（以bash命令挂载、按需`--help`），新增`pty.notify`、`edit.magic.model`、`binja.installDir`/`python`、`mcp.shared`、`mcp.idleStopMinutes`，共10项新译文；删除`tui.completeScrollback`与4项`tools.xdev*`旧译文；`disassembler.backend`补译`binja`选项；`model.toolCallLoopGuard.exemptTools`、`retry.maxDelayMs`、`retry.waitForUsageReset`（动态`{escape}`模板随新原文更新）、`edit.mode`、`find.enabled`、`generate_image.enabled`、`dev.autoqa`、`browser.relay`、`browser.relayUrl`、`disassembler.backend`、`disassembler.maxOpen`、`mcp.evalNamespaces`按新原文改译。其余460项不重译。
- Commands无补全变化：89定义/98标识/9别名/27动态回调，漂移0。`builtin-registry.ts`与`pi-tui/autocomplete.ts`逐字节不变；`/tools`、`/jobs`、`/compact`与MCP辅助仅执行侧变化，extensibility与editor变化不涉及补全provider接口。
- Stats无译文变化：95客户端逐字节不变，仅服务端db（已完成回填的库不取写锁、新增只读`readDailyActivity`）、rollup（版本不匹配时回退原始行）、spotlight-ingest（移除`xd://ast_edit`编辑归因）变化；`stats-cli`不变，`utils/open.ts`仅日志URL脱敏。
- 驱动：`scripts/smoke-cli.ts`把Darwin对僵尸成员进程组返回的EPERM视为“尚未闭合”继续等待（只有ESRCH记为闭合，超时仍失败）。首轮smoke产品阶段通过，但guard的孤儿`sleep`在回收窗口触发EPERM而失败关闭；产品代码不变。
- 冻结安装与完整check：72测试/2755断言，Settings482/482、Schema0，Commands89/89与98标识、漂移0，2104项显示变更/3次恢复/源码网络0。真实官方19.1.0 compiled smoke第二轮（无头受管Chrome、测试专属opener）：成功/人为失败预检、5页建/关、两服务单监听器、合并`--smol`与用户preload、doctor3/1/0、私有preload目录删除，cleanupErrors0；16目录GET/1 Codex版本GET/2身份GET/1无凭据HEAD在发出前拦截，推理0。
- 仍锁屏：真实TUI三面交互、完整Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期与精确SHA冷GitHub安装未重验，不发布。Tern可选未验证，Windows不纳入。

## [19.0.1] - 2026-11-20（未发布候选）

- 对齐官方OMP 19.0.1（coding-agent/utils/Stats/TUI最新稳定版均19.0.1），固定官方tag commit `f40f335845f0b136453d12fec8d6057011082766`；npm全部2047份coding-agent、133份utils、121份Stats、473份TUI源码与官方tag逐字节一致，4个导出模板源按package.files排除。官方`update.auto`把19.0.0→19.0.1装到原官方位置`~/.local/bin/omp`、受管启动器未变；`omp update`报告已最新，SHA-256 `2fe420bb…`匹配darwin-arm64资产，内嵌及最低外部Bun1.4.4。peer范围保持`>=19.0.0 <20`。
- Settings无变化：638定义/477UI，原文哈希与Schema漂移0，不重译；coding-agent的`config/`变化只涉及模型配置（`snapcompactShape`、代理发现）。
- Commands无补全变化：89定义/98标识/9别名/27动态回调，漂移0。`builtin-collaboration.ts`仅执行侧新增`/copy local`与用法提示，`builtin-registry.ts`、`pi-tui/autocomplete.ts`不变；extensibility types仅注释与`snapcompactShape`字段。
- Stats：时间范围新增`2d`/`3d`（位于24h与7d之间），侧栏快捷键提示变为`1–8`。补“2天”“3天”“最近2天”“最近3天”键，范围模板按官方新顺序展开，使按钮提示序号（如“最近7天（5）”）与官方`(N)`一致；不改则2d起的按钮提示回退英文。新增测试从官方`TIME_RANGES`/`rangeMeta`推导全部按钮标签与序号提示的译文。
- 冻结安装与完整check：72测试/2755断言，Settings477/477、Schema0，Commands89/89与98标识、漂移0，2094项显示变更/3次恢复/源码网络0。真实官方19.0.1 compiled smoke（无头受管Chrome、测试专属opener）：成功/人为失败预检、5页建/关、两服务单监听器、合并`--smol`与用户preload、doctor3/1/0、私有preload目录删除，cleanupErrors0；16目录GET/1 Codex版本GET/2身份GET/1无凭据HEAD在发出前拦截，推理0。官方19.0.1客户端包＋插件脚本受管headless驱动（人为失败与正常两轮）：8个范围按钮及提示中文、按`4`选中3天、English恢复原文、中文恢复，侧栏“1–8 时间范围”；每轮1页建/关、浏览器退出、临时端口关闭、Profile删除。
- 仍锁屏：真实TUI三面交互、完整Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期与精确SHA冷GitHub安装未重验，不发布。Tern可选未验证，Windows不纳入。

## [19.0.0] - 2026-11-19（未发布候选）

- 对齐官方OMP主版本19.0.0（coding-agent/utils/Stats/TUI最新稳定版均19.0.0），固定官方tag commit `57771ae562b9345e0579bceb2d68d585e3e6927e`；npm全部2046份coding-agent、133份utils、121份Stats、473份TUI源码与官方tag逐字节一致，4个导出模板源按package.files排除。官方`update.auto`把18.22.2→19.0.0装到原官方位置`~/.local/bin/omp`、受管启动器未变；`omp update`报告已最新，SHA-256 `a5ee90b2…`匹配darwin-arm64资产，内嵌及最低外部Bun1.4.4。
- 兼容预检主版本由18改为19，peer范围`>=19.0.0 <20`；18.x与20+宿主失败关闭并保留官方英文。官方主版本的SDK破坏性变化（cacheWarming模式、artifact→local、handoff改compact模式、统一daemon、提示压缩命名）不涉及插件使用的设置注册表、`addAutocompleteProvider`、`getPluginsNodeModules`或Stats CLI入口。
- Settings638定义/477UI，9动态getter不变：新增`providers.cacheWarmingStrategy`（缓存保温策略）、`providers.cacheWarmingCompactPercent`/`CompactTokens`（缓存衔接压缩百分比/token数）、`task.crossInstance`（跨实例 Agent 消息）、`mcp.evalNamespaces`（MCP eval 命名空间）、`mcp.builtinTransforms`（MCP 内置转换）六项译文；`providers.cacheWarming`、`tools.intentTracing`、`isolation.backend`（auto选项）、`ovnfs.path`、`task.enableLsp`（改为子代理编辑的LSP检查）原文变化改译。其余466项原文哈希不变、不重译。
- Commands89定义/98标识/9别名/27动态回调：仅`/handoff`说明变为“在后台以交接摘要压缩上下文（等同于 /compact handoff）”；`builtin-registry.ts`动态回调、extensibility补全接口与`pi-tui/autocomplete.ts`（仅注释）不变。
- Stats：概览Token构成的“By agent”改为“By source”并新增“Decision models”卡；删除失效的“By agent”键，补卡片标题/说明（899键）。19.0.0把行标签移入`.row > .truncate`，原`.row`规则会使智能体标签回退英文；`browser.ts`新增`shareAgentLabel`，仅在Token构成卡对Main agent/Subagents/Advisor三个固定标签翻译，旁路用途类别（存储purpose，含与词典同名的Judge/Thinking）保持原文。官方新增Stats DNS重绑定Host防护（403），preload对非ok响应原样透传。
- 冻结安装与完整check：71测试/2731断言，Settings477/477、Schema0，Commands89/89与98标识、漂移0，2094项显示变更/3次恢复/源码网络0。真实官方19.0.0 compiled smoke（无头受管Chrome、测试专属opener）：成功/人为失败预检、5页建/关、两服务单监听器、合并`--smol`与用户preload、doctor3/1/0、私有preload目录删除，cleanupErrors0；16目录GET/1 Codex版本GET/2身份GET/1无凭据HEAD在发出前拦截，推理0。概览新DOM受管headless驱动（独占临时Profile、人为失败与正常两轮）验证中英往返与React节点复用。
- **未发布**：Mac仍锁屏（`screenLocked:true`），compiled TUI交互、完整网页/冷摄取/API/SSE边界、默认opener、Profile/生命周期及精确SHA冷GitHub安装未重验。解锁后固定最终宿主/SHA完整重验，全部通过才建tag/Release。Tern可选未验证，Windows不纳入。

## [18.22.2] - 2026-11-18（历史未发布候选，由19.0.0取代）

- 对齐官方OMP、coding-agent/utils及锁文件18.22.2（npm最新稳定版，中间18.22.1未单独适配），固定官方tag commit `e1ae2cc998efd1ca151b46ebefc0e0dab6c23c63`；npm全部2010份coding-agent、131份utils、120份Stats、472份TUI源码与官方tag逐字节一致，4个导出模板源按package.files排除。官方`update.auto`已把18.22.0→18.22.2装到原官方位置`~/.local/bin/omp`、受管启动器未变；`omp update`报告已最新，SHA-256 `d02253f9…`匹配darwin-arm64资产，内嵌及最低外部Bun1.4.4。
- Settings632定义/471UI：新增`providers.webKeyless`（免密钥网页服务）、`live.endpoint`（实时语音端点）、`live.apiKey`（实时语音端点API密钥）三项译文；`live.voice`改为可自定义字符串（音色降为建议项）、`task.structured`、`browser.relay`/`cmux`/`tern`原文变化改译。其余463项原文哈希不变、不重译；音色名、服务名、环境变量与`app`取值保持原文。
- Commands89定义/98标识/9别名/27动态回调：命令列表、静态原文、别名、动态说明回调、`pi-tui/autocomplete.ts`与扩展补全类型均不变；仅更新审阅基线注释。
- Stats：Gain页新增“Snapcompact compaction”来源，来源列两个固定标签经仅作用于该列的`statsGainSources`翻译；页头说明6条范围模板与空态提示随原文替换。其余客户端源码不变。
- `scripts/smoke-cli.ts`：网络审计按精确URL单列官方18.22.2新增的`@openai/codex`最新版本查询（无凭据、在发出前拦截），产品代码不受影响。
- 冻结安装与完整check：71测试/2729断言，Settings471/471、Schema0，Commands89/89与98标识、漂移0，2069项显示变更/3次恢复/源码网络0。真实官方18.22.2 compiled smoke（无头受管Chrome、测试专属opener）：成功/人为失败预检、5页建/关、两服务单监听器、合并`--smol`与用户preload、doctor3/1/0、2个opener退出0、私有preload目录删除，cleanupErrors0；16目录GET/1 Codex版本GET/2身份GET/1无凭据HEAD在发出前拦截，推理0。
- **未发布**：Mac仍锁屏（`screenLocked:true`），compiled TUI交互、完整网页/冷摄取/API/SSE边界、默认opener、Profile/生命周期及精确SHA冷GitHub安装未重验。解锁后固定最终宿主/SHA完整重验，全部通过才建tag/Release。Tern可选未验证，Windows不纳入。

## [18.22.0] - 2026-11-17（历史未发布候选，由18.22.2取代）

- 对齐官方OMP、coding-agent/utils及锁文件18.22.0（npm最新稳定版，中间18.21.0未单独适配），固定官方tag commit `3e8cff3b7ce19a805c11a26a6dd1703066435851`；npm全部2000份coding-agent、130份utils、120份Stats、470份TUI源码与官方tag逐字节一致，4个导出模板源按package.files排除。官方`update.auto`已把18.20.3→18.22.0装到原官方位置`~/.local/bin/omp`、受管启动器未变；`omp update`报告已最新，SHA-256 `d185113d…`匹配darwin-arm64资产，内嵌及最低外部Bun1.4.4。
- Settings629定义/468UI：新增`tui.renderEmbeds`（渲染内嵌图片与网页）、`disassembler.backend`（反汇编器：自动/Ghidra/IDA Pro/无）、`disassembler.maxOpen`（最大打开数据库数）、`disassembler.idleCloseSec`（空闲关闭超时）、`ghidra.installDir`（Ghidra安装目录）、`ghidra.python`六项译文；随官方删除`ida.enabled`/`maxOpen`/`idleCloseSec`译文。本地TTS由Kokoro换为Phonon：`tts.localVoice`/`speech.voice`改为12个Phonon音色、`tts.localSpeed`/`speech.speed`改为0.8–1.3六档，`speechgen.enabled`同步；`worktree.onExit`新增“强制移除”。其余456项原文哈希不变、不重译；音色人名、Ghidra/PyGhidra/idalib/dsm等保持原文。
- Commands89定义/98标识/9别名/27动态回调：命令列表、静态原文、别名、动态说明回调、`pi-tui/autocomplete.ts`与扩展补全类型均不变；`/move`改走官方`rescopeSessionToCwd`为执行侧变化。仅更新审阅基线注释。
- Stats：`@oh-my-pi/omp-stats@18.22.0`相对18.20.3仅版本与依赖号变化，120份源码逐字节相同；译文、browser/mutations/preload不改。utils仅新增`getGhidraDir`与marked URL边界修复，`getPluginsNodeModules`不变。
- 冻结安装与完整check：71测试/2729断言，Settings468/468、Schema0，Commands89/89与98标识、漂移0，2063项显示变更/3次恢复/源码网络0。真实官方18.22.0 compiled smoke（无头受管Chrome、测试专属opener）：成功/人为失败预检、5页建/关、两服务单监听器、合并`--smol`与用户preload、doctor3/1/0、2个opener退出0、19命令组与bridge回收、私有preload目录删除，cleanupErrors0；16目录GET/2身份GET/1无凭据HEAD在发出前拦截，推理0。
- **未发布**：Mac仍锁屏（`screenLocked:true`），无法建立真实系统默认opener页面身份与正常/失败回收证据；compiled TUI交互、完整网页/冷摄取/API/SSE边界、Profile/生命周期及精确SHA冷GitHub安装未重验。解锁后固定最终宿主/SHA完整重验，全部通过才建tag/Release。Tern可选未验证，Windows不纳入。

## [18.20.3] - 2026-11-16（历史未发布候选，由18.22.0取代）

- 对齐官方OMP、coding-agent/utils及锁文件18.20.3，固定官方tag commit `90935366da0c368a437da4343ae748b03a2ffe97`；npm全部1977份coding-agent、130份utils、120份Stats、463份TUI源码与官方tag逐字节一致，4个导出模板源按package.files排除。官方`update.auto`已把18.20.2→18.20.3装到原官方位置`~/.local/bin/omp`、受管启动器未变；`omp update`报告已最新，SHA-256 `979884ef…`匹配darwin-arm64资产，内嵌及最低外部Bun1.4.4。
- Settings625定义/465UI：新增`mnemopi.recallRelevance`（Mnemopi召回相关性：自动/开启/关闭）、`mnemopi.embeddingQueryPrefix`（Mnemopi嵌入查询前缀）、`mnemopi.embeddingInputType`（Mnemopi嵌入输入类型）三项译文，其余462项原文哈希不变、不重译；judge、input_type、query/passage、模型名保持原文。
- Commands89定义/98标识/9别名/27动态回调：官方删除`/seance`，移除其译文；`/copy`改读viewSession、`/marketplace`等待选择器均为执行侧变化，动态说明回调、`pi-tui/autocomplete.ts`与扩展类型不变。
- Stats：`@oh-my-pi/omp-stats@18.20.3`相对18.20.2仅版本与依赖号变化，120份源码逐字节相同；译文、browser/mutations/preload不改。utils仅turndown变化，`getPluginsNodeModules`不变。
- 冻结安装与完整check：71测试/2729断言，Settings465/465、Schema0，Commands89/89与98标识、漂移0，2048项显示变更/3次恢复/源码网络0。真实官方18.20.3 compiled smoke（无头受管Chrome、测试专属opener）：成功/人为失败预检、5页建/关、两服务单监听器、合并`--smol`与用户preload、doctor3/1/0、2个opener退出0、19命令组与bridge回收、私有preload目录删除，cleanupErrors0；16目录GET/2身份GET/1无凭据HEAD在发出前拦截，推理0。
- **未发布**：Mac仍锁屏（`screenLocked:true`、secureInput loginwindow），无法建立真实系统默认opener页面身份与正常/失败回收证据；compiled TUI交互、完整网页/冷摄取/API/SSE边界、Profile/生命周期及精确SHA冷GitHub安装未重验。解锁后固定最终宿主/SHA完整重验，全部通过才建tag/Release。Tern可选未验证，Windows不纳入。

## [18.20.2] - 2026-11-15（历史未发布候选，由18.20.3取代）

- 对齐官方OMP、coding-agent/utils/Stats及锁文件18.20.2，固定官方tag commit `7c49c11aa5bbaf3f418406583096168ad5b8c6dc`；npm全部1980份coding-agent、130份utils、120份Stats、463份TUI源码Git blob匹配，4个HTML源按package.files排除。官方`update.auto`已把18.20.0→18.20.2装到原官方位置、受管启动器未变；`omp update`报告已最新，SHA-256 `e2de0974…`匹配darwin-arm64资产，内嵌及最低外部Bun1.4.4。
- Settings622定义/462UI：新增`auth.unpausedProviders`（解除暂停的提供商，含Google Antigravity选项）、`todo.midRunNudges`（运行中待办提醒：关闭/有上限/退避）、`commit.enabled`（选择性提交）、`bash.allowedEnvVars`（Bash允许的环境变量）四项译文，其余458项原文哈希不变、不重译；无UI新增项不补译。新`unpausedProvidersNotProject`条件、数组合并策略与原生保存均由官方执行，9动态getter与共享effort原文隔离保持。
- Commands90定义/99标识/9别名/27动态回调：新增`/commit`（仅提交此智能体及其子智能体所做的更改）译文；动态说明回调源码未变。官方`/switch`模型补全每次按键调用`retryUnavailableDiscovery`，`ModelMentionCompletion`新增可选`pending`，插件绑定透传原能力；回归测试夹具补上该宿主方法。
- Stats120源码：Costs/Gain按本地日历日分桶，`Per UTC day…`三条说明改为`Per day…`，相应译文更新为“按日汇总…”；新增官方Spotlight worker，构建移出服务线程。stats-cli/openPath、query/query-store/live不变；898键、151通用模板＋9属性模板与browser/mutations/preload保持。
- 冻结安装与完整check：71测试/2739断言，Settings462/462、Schema0，Commands90/90与99标识、漂移0，2035项显示变更/3次恢复/源码网络0。真实官方18.20.2 compiled smoke（本地link、无头受管Chrome、测试专属opener）：成功/人为失败预检、5页建/关、两服务单监听器、合并`--smol`与用户preload、doctor3/1/0、卸载回收，cleanupErrors0。原版与包装compiled `/api/stats/spotlight`（24h/7d/all）均200且内容相同，单监听器、包装HTML注入，worker未加载BUN_OPTIONS preload，外连尝试0。
- **未发布**：Mac仍锁屏，无法建立真实系统默认opener页面身份与正常/失败回收证据；compiled TUI交互、完整网页/冷摄取/API/SSE边界、Profile/生命周期及精确SHA冷GitHub安装未重验。解锁后固定最终宿主/SHA完整重验，全部通过才建tag/Release。Tern可选未验证，Windows不纳入。

## [18.20.0] - 2026-11-14（历史未发布候选，由18.20.2取代）

- 对齐官方OMP、coding-agent/utils/Stats及锁文件18.20.0，固定官方commit `c308970263ae13744ea15ab67302e3dac840e266`；npm全部1962份coding-agent、130份utils、119份Stats、463份TUI源码Git blob匹配，4个HTML源按package.files排除。实际`omp update`前后均18.20.0且报告已最新，本机SHA-256匹配官方darwin-arm64资产；内嵌入口与最低外部Bun1.4.4。
- Settings615定义/458UI：新增`encourageEdits`（要求使用edit编辑）与`find.verifyModel`（Find验证模型）两项译文，复核工具循环豁免的write分发xd://设备名语义，其余455项不重译。无UI的`find.hitThreshold`不补译；保留原默认值、选择器、项目权限、保存、9动态getter与共享effort原文隔离。
- Commands89定义/98标识/9别名/27动态回调，30个命令文件相对18.19.0逐字节不变。官方provider修正技能名中段命中的排序优先级，源码消费者定向回归验证`/job`优先`jobs`、裸/与skill折叠、同步/异步、zh/en/zh及原生插入保持；插件不复制匹配逻辑、不新增译文。
- Stats119源码中4份服务端文件改进多窗口read的Spotlight存储、需求归因与排名质量；95客户端、stats-cli/openPath不变。保留898键、151通用模板＋9属性模板及6个限定原因标签，browser/mutations/preload不改。官方#17758为当前tag祖先，query修复源码保持；旧版冷摄取通过不能代证当前制品。
- 冻结安装与完整check：71测试/2729断言通过，Settings458/458、Schema0，Commands89/89与98标识、漂移0，2017项显示变更/3次恢复/源码网络0。真实compiled原版与包装`stats --json/--summary`的stdout/stderr/退出状态一致，--smol和用户preload实际执行，网络尝试0。
- **未发布**：本轮Mac锁屏，原生窗口/AX不可用，无法可靠建立系统默认opener页面身份及正常/失败回收证据；未启动浏览器、opener或Stats监听服务，不重复完整最终矩阵。解锁后固定最终宿主/SHA，完整重验三面compiled、冷摄取、API/SSE/权限/费用边界、Profile/生命周期/资源、最终macOS/Linux CI及精确SHA冷GitHub安装，全部通过才建tag/Release。Tern可选未验证、Windows不纳入；提交/安装/资源结算以交付现场为准。

## [18.19.0] - 2026-11-12

- 对齐官方OMP、coding-agent/utils/Stats及锁文件18.19.0（官方tag commit `04cd1a7549a02d62ad1d24826198d52507595683`）；本机官方`update.auto`已把18.18.9→18.19.0装到官方原位置、受管启动器未变，`omp update`报告已最新，SHA-256匹配darwin-arm64资产，内嵌及最低外部Bun1.4.4。npm全部1955份coding-agent、130份utils、119份Stats、463份TUI源码与官方tag一致，4个HTML源按package.files排除。
- Settings456UI：新增`task.autoParallel`（自动并行）、`task.steps`（顺序任务步骤）、`browser.webkit`（WebKit浏览器）、`browser.webkitPath`（浏览器WebKit路径）四项译文；官方删除`task.file`，移除其译文；复核`ask.timeout`（超时提交表单当前值）与`browser.enabled/cdpUrl/headless/tern/freezeOnTurnEnd`原文变化；其余446项不重译。无UI的`launch.persist`、`systemPromptTemplates`不补译。
- Commands89定义/98标识/9别名/27动态回调：注册表、动态说明与补全接口相对18.18.8无变化；`/browser`模式应用、`/session delete`新建会话及`/mcp`移除Smithery子命令均为执行侧变化，不涉及补全显示。
- Stats：客户端仅Spotlight额外开销卡变化。新增“失败原因”列表头与说明、`N 条结果`悬停模板及Stencil未登录提示译文；6个已知原因标签（未登录/网络/超时/速率受限/无效响应/未记录）只在该列标签节点生效，`HTTP <状态码>`、未知原因代码、百分比、`/login`与`STENCIL_API_KEY`保持原样。共898键、151通用模板＋9属性模板。
- 测试驱动：`scripts/smoke-cli.ts`的独占Chrome设置`MAC_CHROMIUM_TMPDIR`，避免macOS版Chromium在用户临时目录留下`com.google.Chrome.*`。
- 三面真实编译版验收：Settings中文搜索新增项、枚举面板Esc不写配置、布尔原生保存false→true→false、en/zh往返与`/effort`参数英文隔离；Commands逐一98名称/别名（97中文、`force:`按官方进入参数阶段）、plan/loop/effort实时状态、`skill:`数量与技能/文件原文、Tab/Enter原provider执行、en/zh往返；Stats compiled smoke、12页zh/en/zh对照原版、失败原因列与提示双语、37份API与17组HTTP边界、SSE心跳、无刷新更新、冷摄取、同origin重启、真实系统默认opener正常/失败回收、命名Profile/XDG物理迁移与卸载均通过，证据见CONTEXT。冻结安装与完整check：71测试/2729断言，Settings456/456、Commands89/89与98标识、漂移0。Tern路径未验证，Windows不纳入。

## [18.18.8] - 2026-11-11

- **修复：官方后台自动更新覆盖Stats启动器。** 官方`update.auto` worker继承发起进程的PATH，并替换PATH中第一个`omp`；本机实际被装到`~/.local/share/omp-settings-zh/bin/omp`，官方原位置停在18.18.6，启动器失效且下次扩展加载因“拒绝覆盖”失败（Settings/Commands汉化也一并丢失）。启动器在exec官方二进制前按文件身份（`-ef`）从PATH移除自身目录，扩展在首个await前同步移除同一目录；若启动器已被原生可执行文件替换，下次加载先unlink再写回启动器并提示一次，卸载同样处理，原始OMP不改动。真实官方worker对照组复现覆盖，修复组把18.18.8安装到官方原位置、启动器不变；首次修复组因PATH中`//`写法未匹配而失败，已改为文件身份匹配并补回归。
- 对齐官方OMP、coding-agent/utils/Stats及锁文件18.18.8（官方tag commit `679691a78141de0dd6ba1b7a5d5c1b1d7d967a63`）；SHA-256匹配darwin-arm64资产，内嵌及最低外部Bun1.4.4。npm全部1940份coding-agent、130份utils、119份Stats、463份TUI源码与官方Git blob一致，4个HTML源按package.files排除。
- Settings607定义/453UI：官方把`codexResets.autoRedeem`、`claudeResets.autoRedeem`拆为按窗口的同意项；新译Codex 5h/每周与Claude 5h/每周/Fable五项、删除两项旧译文，其余448项不重译，9动态getter保持。旧值迁移、默认unset及消耗规则由官方执行。
- Commands89定义/98标识/9别名/27动态回调：注册表、动态说明与补全接口相对18.18.6无变化；新增的`session_before_shutdown`等扩展接口不影响插件。
- Stats：119源码/95客户端及`stats-cli`、`openPath`相对18.18.6逐字节不变，893键/159模板保持。
- 三面真实编译版验收：Settings中文搜索/枚举取消/布尔原生保存/en-zh往返与`/effort`参数隔离；Commands逐一98名称/别名、实时状态、技能/文件/第三方边界与Tab/Enter原provider执行；Stats compiled smoke、12页zh/en/zh对照原版、37份完整API与17组HTTP边界、SSE心跳、无刷新更新、生命周期信号及真实系统默认opener正常/失败回收均通过，证据与驱动失败单列见CONTEXT。冻结安装与完整check：71测试/2727断言，Settings453/453、Commands89/89与98标识、漂移0。Tern路径未验证，Windows不纳入。

## [18.18.6] - 2026-11-10

- 对齐官方OMP、coding-agent/utils/Stats及锁文件18.18.6（官方tag commit `9058ab9d229663e229e2867824ba6df6f21e9e59`）；受管`omp update`报告已最新，SHA-256匹配darwin-arm64资产，内嵌及最低外部Bun1.4.4。npm全部1937份coding-agent、130份utils、119份Stats、463份TUI源码与官方Git blob一致，4个HTML源按package.files排除。
- Settings604定义/450UI：复核`lsp.enabled`、`mnemopi.dbPath`、`task.eager`、`tui.mouse`4项原文，其余446项不重译，9动态getter保持；新增的`gc.strip`、`gc.stripAfterDays`无UI，不补译。注册导入图63文件/112边中6份变化已逐份审阅；`spotlight.experiment.holdout`默认值变化由官方执行。
- Commands89定义/98标识/9别名/27动态回调：仅`/restart`英文说明变化，动态回调与公共provider接口不变。
- Stats119源码/95客户端：客户端逐字节不变，893键/159模板保持；服务端`reused`复用分支、trace ETag v5与解析游标调整由官方执行，插件不复制。
- 首次对新版做三面完整编译版验收：真实TUI的Settings与Commands、12页Stats、冷摄取、API/权限/SSE、生命周期、系统默认opener及Profile/XDG矩阵全部通过，证据见CONTEXT。Tern路径未验证，Windows不纳入。

## [18.17.0] - 2026-11-06（未发布候选）

- 通过原受管`omp update --force`升级官方18.16.0→18.17.0；首次补丁下载截止143保留，重试由官方完成patch/校验，SHA-256匹配darwin-arm64资产。内嵌及最低外部Bun1.4.4，开发依赖/锁文件/宿主范围与来源同步。
- Settings602定义/450UI：12新增、7原文变化，未变431项不重译，9动态getter保持。覆盖Motion/帧率/加载间隔、彩色Markdown、Shell可视化、自动更新、chillax、Responses WebSockets、ovnfs、子代理线程、扩展记录块呈现和Spotlight；不启用功能、不改官方默认值、凭据、项目授权或保存。
- Commands89定义/98标识：新增unpin，9别名/27动态回调及既有静态文案保持；透明保留新版`trySyncModelMentionCompletion`。真实官方provider源码场景验证zh/en/zh候选、冒号ID插入、no-match清除与参数优先级，不冒称compiled交互。
- Stats119源码/95客户端：新增Spotlight页面、诊断与两只读API；独立新增280字典键、45通用模板及9作用域属性模板，合计893键/159模板。补充DOM白名单和工具/步骤/target/session数据排除；修正属性模板具体优先和React折叠标签分片，保留English恢复及节点复用。preload/mutations不变，原计算/API/权限/费用确认不复制。
- 官方#17758查询修复源码保留且稳定tag包含合并提交；server live全量同步节流变化由官方负责。18.16.0实际冷启动通过不代证18.17.0，当前完整网页/冷摄取/API/SSE未重验。
- 冻结安装与完整check通过：69测试/2713断言，Settings450/450/Schema0，Commands89/89及98标识/漂移0；1973显示变更/3次恢复/源码网络0。纯DOM定向12项检查覆盖同名数据、zh/en/zh、属性/React分片恢复与外部节点复用；真实compiled隔离JSON/summary两对输出/状态相同。中途重复键、模板优先级及探针准备失败留证，不抹去。
- **未发布**：旧驱动自有僵尸仍待原工具宿主安全定向reap；不杀父宿主/用户会话，不重复不能改变结论的最终矩阵。前提解除后固定最终宿主/SHA，完整重验三面compiled、系统默认opener、Profile/生命周期/API/SSE/权限/资源、macOS/Linux CI与精确SHA冷GitHub安装，再实际建tag/Release。Tern可选未验证、Windows不纳入；最终提交/本机同源升级与资源结算见CONTEXT及本轮交付。

## [18.16.0] - 2026-11-03（未发布候选）

### 2026-11-05 前提复查

- 实际官方及三项npm稳定版保持18.16.0，受管`omp update`无更新、二进制checksum匹配，GitHub来源插件doctor5/0/0、17份src无漂移。开发与实际hoisted安装依赖完整源码均匹配固定官方tag；三面没有新来源变化，不重译、不空升版本。
- 冻结安装无变化，完整check67测试/2687断言通过，Settings438/438、Commands88/88及97标识、漂移0；隔离真实compiled JSON/summary与启动器两对输出/状态等价，四PID/组及root回收，页面/Web服务0。
- 起点提交e3e187c的CI Linux成功，但macOS未取得hosted runner而取消，注释提示arm64容量不足；属于CI环境未验，不冒称全绿或产品测试失败。原驱动僵尸仍待工具宿主安全定向reap，不重复最终浏览器/冷安装矩阵、不发布。官方冷摄取修复已解除，Tern可选未验；完整证据与恢复条件见CONTEXT，结束CI以最终提交现场结果为准。

### 2026-11-04 前提复查

- 官方、开发依赖及本机GitHub插件均保持18.16.0，受管`omp update`无更新；三面完整来源与固定官方tag匹配，17份插件源码无安装漂移，doctor5/0/0。冻结安装及完整check再次通过（67测试/2687断言、Settings438/438、Commands88/88及97标识、漂移0），真实compiled JSON/summary两对输出与状态等价，四PID/组/root回收，页面与Web服务0。
- 原官方冷摄取修复仍在稳定制品；未发布候选相对v18.12.6仍有实际变化。上轮驱动自有僵尸launcher现场仍在，原native/private/端口已回收；不杀工具宿主、不把该驱动阻塞写成插件失败。本轮不重复最终浏览器矩阵或冷GitHub安装，不建tag/Release；恢复条件及本轮独立资源证据见CONTEXT。运行代码、译文和候选版本不变。

### 2026-11-03 适配记录

- 对齐真实官方OMP、coding-agent/utils/Stats及锁文件18.16.0；官方darwin-arm64资产checksum匹配，内嵌及最低外部Bun1.4.4，固定来源commit `650f3a108229ee11bf68ba3377f4e8c3391cd424`。
- Settings579→582定义、435→438 UI：新增`btw.inject`、`composer.predictionAlternatives`、`hindsight.globalScope`，其余435项原文/选项保持；9个动态getter，预测候选Tab提示保留同次请求与额外输出Token费用，不改实际配置/保存/授权。
- Commands88定义/97标识/9别名/27动态回调保持，30命令文件逐字节不变；公共provider、viewSession/有效层级、动态键位、同步/异步/partial/取消及Tab/Enter边界不改，不重译未变文案。
- Stats97源码/77客户端仅官方query和SpanDrawer变化，613键/105模板、DOM白名单/数据排除保持。冷摄取PR[#17758](https://github.com/can1357/oh-my-pi/pull/17758)已合并并进入官方稳定制品；原/包装真实compiled各无数据库冷启动，实际旧GET0/SSE2交错后自动GET16、UI/API16，无插件轮询/强刷。
- 真实compiled TUI180帧、Profile/XDG294断言、CLI生命周期及十一页33路由/33完整API/13组权限边界/真实SSE分项通过；完整check67测试/2687断言，438/438、88/88及97标识、两类漂移0，三次恢复/源码网络0。细项限制与失败见CONTEXT，不冒称完整门禁通过。
- 加固compiled smoke自动opener所有权：官方Bun.spawn原样委托、开页前记录PID/parent/原URL，真实`.exited`及PID消失验证，树外sidecar保留；更新后正常/人为失败的真实smoke5页创建/关闭、两服务与private及两opener退出0且回收。
- **未发布**：长浏览器临时驱动失败后，已回收native/端口/private/独占浏览器，但工具宿主尚未reap自有僵尸launcher；该清理失败不由后续独立成功抹去。当前不重复最终系统opener/精确SHA冷安装矩阵，不建tag/Release。原官方冷摄取阻塞已解除；Tern可选未验证，不作为非Tern范围阻塞，历史unknown保持独立审计。

## [18.15.0] - 2026-11-01（未发布候选）

### 2026-11-02 发布阻塞处理

- 将官方冷摄取问题报告为上游 [#17754](https://github.com/can1357/oh-my-pi/issues/17754)，由上游独立复现并创建修复 [#17758](https://github.com/can1357/oh-my-pi/pull/17758)。局部源码修复/合成回归不作为官方编译版通过证据，不在插件添加轮询、强刷或查询实现。
- 真实系统默认 opener 补验通过：新登录 shell 的原 `/usr/bin/open` 对原 URL 调用一次且退出0；原生数字 tab ID、单官方监听器、默认中文/English/刷新/切回、API一致及正常/故意失败回收留证。首次 relay 断线和浏览器恢复、驱动错误保留，不冒称全轮无失败。
- 加固现有 compiled smoke：绝对二进制路径、target 身份与实际销毁、开始验收前的正常/断言失败清理预检、native/guard组与bridge端口观察；树外账本保留失败。信号退出观察使用 `exited`，避免 Bun 的 `exitCode:null` 导致误超时。新增 `OMP_SMOKE_GITHUB_REF` 精确提交冷安装模式。
- 后续经维护者确认：正式验收限定 macOS/Linux 普通终端＋系统浏览器；Tern 为可选宿主，未安装/未获邀不再阻止该范围发布，保留官方行为但明确未验证、不宣称支持。此前要求取得 Tern 环境的门禁由本确认替代；冷摄取及原有三面真实验收、安全和回收门禁不豁免。
- 修正原 Orca 自动化任务的提示词与仓库规范，保持原工作区、OMP provider、启用状态和每日23:00 Asia/Shanghai调度；已有未发布候选即使当天上游无更新仍须继续验收。任务completed不等于发布，按插件回归/官方缺陷/环境未验/驱动失败/历史unknown分别报告，不重复无法改变结论的最终矩阵。
- 同日按新范围复查：`omp update`无更新，官方二进制校验匹配18.15.0资产，GitHub来源插件及三项依赖均18.15.0、doctor5/0/0，无安装漂移。四包全部源码与官方固定Git树及本机依赖匹配，插件17份src与工作区一致；Settings/Commands/Stats没有新增适配变化。
- 冻结安装与完整check再次通过：67测试/2687断言、Settings435/435、Commands88/88和97标识，两类漂移0；隔离真实compiled JSON/summary与受管启动器两对stdout/stderr/状态一致，四CLI进程/组及临时root回收，未创建网页或Stats服务。修复PR #17758仍open/unmerged、最新官方稳定制品仍18.15.0；候选相对v18.12.6确有未发布改动，但冷摄取前提未解除，不重复最终矩阵、不空升版本、不建tag/Release。完整恢复条件见CONTEXT本轮记录。

### Settings

- 通过既有受管`omp update`将官方宿主18.14.1→18.15.0；SHA-256与官方darwin-arm64资产一致，内嵌及外部Bun1.4.4。开发依赖、锁文件、宿主范围和翻译来源对齐。
- 579定义/435项UI，新增`task.perCallModel`（off/eval/on，默认off）与`task.perCallModelAllow`（默认空数组）；复核`async.widgets`、`task.maxEffort`和`tier.openai`的ultrafast relay说明。其余430项不重译，8动态getter不变；无UI的`judgment.attemptTimeoutMs`不补译。
- 译文保留精确selector、已授权模型、项目只能缩窄授权及effort上限；不修改默认值、原选项、凭据或保存逻辑，不把允许列表写成授权入口。

### Commands

- 88定义/97标识/9别名/27动态回调保持，静态漂移0。30命令文件3改：`/fast ultra`英文参数扩展relay，`/jobs full`可能请求caption模型，`/stats`、`/trace`优先Tern。显示层不复制执行、不执行`/jobs full`求验收。
- viewSession、有效层级、真实键位、descriptionMatch、partial/取消/可选能力及原生Tab/Enter边界保持；静态例外仍仅switch/loop。

### Stats

- 94→97源码/74→77客户端；新增关闭tooltip，613键/105模板，browser/mutations/preload不改。官方新增`/api/close`、Tern over/beside及parser/db v3工具错误修正，插件不复制API、查询、计算或关闭生命周期。
- query/query-store/live仍与18.14.1逐字节相同，18.13.3已知首次摄取失效丢失机制未修；不重跑旧失败求确认，不加轮询或强刷。
- **新Tern未验**：源码推断清理注册窗口、迟到block及现有3秒wrapper/5秒Tern关闭时限差异，但均非动态复现，不据此添加产品shim。系统fallback通过不能证明Tern入口或block回收。

### 已有验证与发布边界

- 首次完整check通过：67pass/0fail、2687断言，435/435、88/88命令/97标识、两类漂移0；1917显示元数据变更、3次恢复、源码网络0。该结果不代替最终精确提交CI。
- 实际compiled smoke首次因期待旧SIGINT0失败，实际130；驱动改用新合同130并保留cleanupErrors后重跑通过：3页建/3关、两单监听器/private、17命令组/root回收。
- Profile正式轮134断言/4组合，稳定逻辑cache-v1→v2不relink后新compiled仍发现插件；缺SHELL按UID501 id/dscl解析，无Bun12对stdout/stderr/status相同。依赖桥4次负import exit1后4次卸载0、dry-run保持；两轮68命令组/102已知PID全gone、脚手架deleted。首轮未禁自动安装导致负控超时的失败保留。
- 网页十一页zh/en/zh共33路由、33对完整API与11组HTTP边界已对照；预摄取16→17及工具夹具到19不是cold ingest。四阶段各复用1个target，前3个驱动错误先清理再重跑，已知4页/7服务/native/private/root回收；最后4次启动（含3次同origin重启）均为测试opener转交，不是系统默认，不写完整Stats通过。
- 真实TUI完成169个PTY文字重建帧（非截图），两进程143/0；Settings原生保存恢复、中英/effort隔离、9别名、2 skill、第三方/文件、Tab/Enter、plan/loop及子会话focus留证。effectiveServiceTier实际undefined，POST0/agent_start0/dispatch0。PTY/native PID在Popen后首次交互前写入，不宣称pre-exec身份全门禁通过。
- 当前原生Chrome可见，但relay targets仍仅URL、无稳定ID，默认opener未启动。Windows PR #1仍CLOSED、draft、未合并，42项用户未跟踪内容保持。
- 最终精确提交macOS/Linux CI、干净GitHub安装、本机原来源升级及Tern/default opener分别现场核对，不预先宣称通过、不建tag/Release。

## [18.14.1] - 2026-10-31（未发布候选）

### Settings

- 通过既有受管`omp update`将官方宿主18.14.0→18.14.1；SHA-256与官方darwin-arm64资产一致，内嵌及外部Bun1.4.4。开发依赖、锁文件、宿主范围和翻译来源对齐。
- 576定义/433项UI，新增`providers.openai-codex.daybreak`和导入模块中的`title.refreshAfterPrompts`；其余431项不重译。前者保留OpenAI可能使用会话改进模型、专用模型例外，后者明确judge调用；默认true/0及0/1/3/5/10原选项、保存逻辑不变。
- 首轮局部注册域审阅漏掉title-settings导入注册，完整check以66pass/1fail检出；补齐后67pass/0fail、2687断言，433/433与Schema漂移0。不放宽覆盖门禁或改写旧译文掩盖。

### Commands

- 88定义/97标识/9别名/27动态回调保持，静态漂移0，不重译；公共补全接口、裸/与折叠skill同步路径、partial/取消/可选能力、viewSession/有效服务层级/effort真实键位及descriptionMatch继续分别验证。
- 独立审阅compact follow-up排队、会话位置保护与viewOnly焦点清理；执行逻辑仍归宿主，显示层不接管、不扩大switch/loop之外的静态原文例外。

### Stats

- 94源码/74客户端与18.14.0逐字节不变，612键/105模板、DOM白名单、数据排除和React节点复用处理保持。官方固定Git树blob身份与npm全部1830份coding-agent、127份utils、94份Stats、440份TUI源码匹配，4个HTML源按package.files排除。
- 实际官方编译版单监听器、已有flags/用户preload与含空格路径、十一页双语、请求抽屉/正文/错误、追踪、三种图表、390px/键盘、English刷新/路由/同origin重启分别留证；12对完整API、14份HTTP边界响应与原/包装15002ms真实SSE心跳对照通过。预摄取的双项目16请求不冒称冷摄取通过。
- **不发布**：已知官方首次摄取竞态相关源码未修；当前桌面解锁但原生Chrome窗口不可检查，旧relay对稳定target枚举返回Not allowed，未改权限或启动默认opener。历史未知资源保持单列，不以受管URL转交、刷新或轮询绕过门禁。

### 安装与资源

- 四种Profile/XDG的173项断言通过：物理cache-v1→v2且删除旧址、仅更新稳定manager链接后新compiled仍发现插件，无relink补救；缺SHELL/USER/LOGNAME按真实UID读取账户shell，无Bun透传12对一致，依赖导入负对照失败后4次标准卸载仍成功，shell内容/0640保持。
- 真实绝对路径compiled smoke通过，3页创建/关闭、两个原单监听器服务、私有目录及17命令组回收；隔离link doctor3/1/0的manifest警告保留。16目录GET、2身份GET、1无凭据HEAD均分发前拒绝，无推理尝试。
- 网页驱动首次错误将网络护栏施于opener自身，bridge请求被拒；已知页/服务端口回收，但native/private身份记录缺失单列。修正仅对真实official execPath安装护栏后，后续自动URL交付、逐target/端口/private清理各有证据；不把新轮通过追认为首轮闭环。
- 真实TUI三轮85文字帧/90张PTY重建PNG：两新增设置、中文搜索、原生布尔/枚举保存恢复、en/zh与effort参数隔离，原Tab/Enter及descriptionMatch保护、两技能/第三方/quoted文件边界、plan/loop和SDK idle子会话Hub焦点均留证。force:在no-tools下无异步popup，有效tier为undefined，不冒称所有别名popup或真实tier排序。53GET/9HEAD均拒绝，POST0/agent_start0；native退出143/0/0，PID/PGID/PTY/root及两child回收，九项驱动失败另存。
- 最终精确提交macOS/Linux CI、干净GitHub安装及本机原来源升级须分别现场核对，不预先宣称通过。Windows PR #1仍CLOSED、draft、未合并，42项用户未跟踪内容保持，不纳入正式支持。

## [18.14.0] - 2026-10-30（未发布候选）

### Settings

- 对齐官方OMP18.14.0、开发依赖/锁文件/宿主范围及来源；受管`omp update`从18.13.3升级，SHA-256与官方darwin-arm64资产一致，内嵌与外部Bun均1.4.4。
- 426→431项UI，新增prewalk.from/prewalk.into/out.enabled/task.file/extensionRenderers.assistantText；复核autoGraph的auto选项、mouse扩展链接动态说明、gitGuard主checkout拒绝与linked worktree保存边界。其余423项不重译，官方默认值变化不由翻译层修改。

### Commands

- 88定义/97标识/9别名/27动态回调不变，静态说明与动态函数体逐字一致，不重复改译。30命令文件仅builtin-modes变化，独立审阅prewalk restart的[from] [into]、剩余参数提示与原插入边界。
- 裸/、折叠skill同步、sync/async/partial/取消/可选能力、viewSession、有效层级、effort动态键位及descriptionMatch保持；静态例外仍仅switch/loop。回归比较真实provider的参数/提示/插入行为，不钉上游措辞或词典副本。

### Stats

- 独立审阅94源码/74客户端；12既有源码变化、2新增，客户端5改1增。新增Search spans、Filter及追踪空态三条文案，612键/105严格模板；仅增加对应搜索aria-label和追踪空态DOM入口，保留数据/正文/错误/数值。
- 固定官方commit与npm的1826份coding-agent、127份utils、94份Stats、440份TUI源码逐字一致；官方另4个HTML源由package.files排除，不补造来源。实际运行时仍为官方compiled，不复制计算、查询或SSE逻辑。
- **不发布**：当前锁屏/displayCount0阻止默认opener安全归属/回收验收；18.13.3已实测的冷摄取失效丢失机制，其query/query-store/live相关源码在18.14.0未修复，不重跑旧失败求确认，也不在插件强刷/轮询规避。

### 验证与发布边界

- frozen/check通过：67pass/0fail、2687断言，431/431设置、88/88命令/97标识、Schema/命令漂移0；1896显示变更、3恢复、源码冒烟网络0。
- 真实绝对路径compiled smoke通过：3页建/3关、两单监听器服务/私有目录回收、flags/preload合并、空格路径0700/0600、默认link接入、doctor3/1/0的manifest警告、dry-run与标准卸载；16目录GET/2身份GET/1无凭据HEAD均dispatch前拒绝，推理尝试0。
- 冒烟驱动SIGINT/SIGTERM/SIGHUP实际分别130/143/129；每轮2页建/2关、服务/端口/private及独占浏览器/root回收。真实TUI、完整网页、Profile/XDG、最终CI和干净GitHub安装各自独立记录，不能由静态或历史验证推断。
- 正常/断言失败清理预检均确认实际target关闭。具名close只释放句柄的工具差异已报告；按独占Profile关闭真实target并回收自有进程，不将重开同target计作新增页，不碰用户页面。Windows PR #1仍CLOSED草稿、未合并，不纳入主线支持。
- 真实compiled补验：Settings中文搜索、布尔/枚举恢复、en/zh与effort参数隔离；Commands九别名、技能/第三方/文件、原Tab/Enter、descriptionMatch保护和plan/loop/model/switch/effort均有帧。force:由原生Enter同步fallback补全，实际工具执行由测试输入护栏阻止；SDK零请求idle子会话通过原生Hub聚焦后状态随子会话，主会话保持。
- TUI共5轮/85文字帧/20张实际PTY重建PNG，首轮驱动错误后-9、其余四轮0，全部PID/PTY/root回收且SDK子会话dispose。实际dispatch0；前四轮无POST/agent_start计数，末轮agent_start0但16次/v1/messages POST尝试全在连接创建前拒绝，不擅称warmup或全程零尝试。
- 严格Profile/XDG四组合80/80、68命令组回收；物理缓存移动且删除旧址后稳定逻辑链接/新compiled发现通过，无relink补救。无SHELL/账户环境按UID取shell、无Bun透传，以及pi-utils导入负对照exit1后标准卸载0均通过；驱动失败与仅relink证据单列。
- Stats真实11页双语、37对API、24份HTTP响应、原/包装15秒心跳、双项目16→17与trace2→4、390px/键盘/同origin重启已验。9已知target、35PID、6端口和12目录回收；另一次成功开页未取target ID，仅release，独立身份闭环未过，新增为第三项不发布门禁，不宣称全轮零残留。
- 实现SHA1555466的macOS/Linux CI与同SHA干净GitHub安装通过；本机原GitHub来源upgrade18.14.0、三项官方依赖同版、doctor5/0/0。证据文档最终SHA仍分别核CI/干净安装，不借实现提交代证。冷安装首轮180秒截止143已回收，失败记录保留。

## [18.13.3] - 2026-10-28（未发布候选）

### Settings

- 目标官方OMP18.13.3/内嵌Bun1.4.4；开发依赖、锁文件、宿主范围和翻译来源对齐。通过原受管`omp update`升级，SHA-256与官方资产一致；发现外部Homebrew Bun1.4.0低于上游新门槛，按原来源升级1.4.4，同步engines和macOS/Linux CI。
- 421→426项UI：新增Advisor折叠行数、恢复工作树范围、速率限制遍历回退链、xd://挂载通知、扩展模式控制；复核autoResume在模型恢复失败且禁止回退时不载入旧历史。其余420项/8动态getter不重译，无UI的gc.autoCompress不补造译文。
- 真实compiled中文搜索、新设置说明、回退链false→true→false原生编辑、en/zh恢复、共享effort英文参数隔离分别实测；保留原type/default/value/group/凭据/保存。

### Commands

- 88定义保持，96→97标识、8→9别名：更新context/hub说明，纳入官方subagents别名；其余86条静态说明及27动态回调不变。完整30命令文件仅session/lifecycle变化，官方resume continuation不复制。
- 增加真实provider对新描述命中/别名、同步异步排序、descriptionMatch与原插入的消费者回归；不放宽switch/loop之外的静态门禁，不修改补全provider实现。
- 真实compiled九别名/两技能/Tab展开、Tab/Enter原生命令、纯描述Enter保护、光标移动关闭旧补全、quoted文件、plan/loop/effort、Unicode/ASCII恢复留证；真实SDK子会话聚焦后model/switch/effort跟随Sonnet，Main Opus/high不变。原生picker实际调用Main priority/Child none有效层级；合成perf仅激活显示分支，不冒称测速/参数排序。

### Stats

- 相对18.13.1，179包文件仅package.json/CHANGELOG变化，92源码/73客户端逐字节不变；609键/105模板和DOM/数据边界保持，不重复改译。固定官方commit的92Stats源码及26运行边界逐字节匹配；运行时始终为官方compiled。
- 十一路由双语、请求/工具Span正文和错误、三图表、390px/键盘、English刷新与同origin重启、双项目自然16→17/SSE、36份完整API与原版等价、15秒心跳和原HTTP权限边界分别实测。
- **完整Stats门禁未过**：原版及包装18.13.3 compiled均复现首次摄取竞态，SSE版本2先于旧GET0完成、18秒后UI0/API16。对应官方查询in-flight去重/版本effect交错；不复制查询逻辑、加轮询或强制刷新掩盖。默认系统opener的实时控制确认也未获回应，未启动该阶段，测试URL转交不替代。

### 验证与发布边界

- frozen/check：67pass/0fail、2656断言，426/426设置、88/88命令/97标识、两类漂移0；1885显示变更、3次恢复、源码冒烟网络0。
- 真实绝对路径compiled smoke通过：3页建/3关、两单监听器、flags/preload合并、空格路径0700/0600、正常/断言失败回收、dry-run/标准卸载。四种Profile/XDG与物理缓存换址、新进程发现、缺SHELL账户解析、无Bun透传和无pi-utils动态导入卸载另验。
- 真实TUI四轮均退出0、78帧，后三轮为本次适配源码；两SDK子会话均dispose。三类冒烟中断130/143/129；原/包装真实PTY Ctrl+C0、异常1、SIGKILL137及父消失回收；即时/延迟350ms DA1 drain均0。驱动失败和unknown孤儿wait/PID记录缺口保留，不冒称全历史无失败。
- 父网页/预检13个已知target建/关、20个Stats服务顺序复用一端口、12个private及临时root均回收；另一次未取得target的开页前失败单列，不补造全历史总数。CLI冒烟/生命周期/命名Profile切片各有独立账本，不用一个root删除代证所有PID。原生CDP提供冷竞态证据，工具初始化脚本跨导航缺失不当网络证据。
- 不发布、不继承历史例外；最终提交macOS/Linux CI、干净GitHub安装和本机同源upgrade按精确现场证据另核。Windows PR #1仍CLOSED、未合并草稿，不纳入主线支持；不修改或发布官方二进制。

## [18.13.1] - 2026-10-27（未发布候选）

### Settings

- 目标实际官方宿主18.13.1、内嵌Bun1.4.4；开发依赖、宿主范围、来源及锁文件对齐。受管`omp update`使用官方patch升级，二进制SHA-256与官方资产一致，启动器与原安装位置保留。
- 419→421项UI：新增`tools.restrictedFolders`与`async.printWake`；复核`power.sleepPrevention`总说明与idle选项，明确只在执行轮次保持唤醒，空闲和等待后台任务不保持。非UI新增不补译，其余418项既有UI及8动态getter不变。
- 完整37域及导入选项/共享边界复核，90份固定commit/npm来源逐字相同；保留官方项目受限列表不得提升全局的条件、原生保存及共享选项隔离，不复制审批、睡眠或后台唤醒逻辑。
- 真实新compiled原生/settings、中文搜索、新设置与sleep说明、printWake false→true→false原生保存恢复及同进程en/zh通过；思考设置选项中文与真实/effort参数英文隔离。

### Commands

- 87→88定义、95→96标识，新增`/local`顶层说明；原87条英文、8别名、27动态回调不变。七个官方命令实现文件变化另审，43份固定commit/npm来源内容匹配，不放宽静态门禁。
- local文件名/参数/编码URL/会话目录焦点仍归官方provider；新增真实隔离文件消费边界回归，包含与UI键同名的文件、中文/空格/%/#/?和目录切换，不调用外部编辑器。
- 裸/与折叠skill:同步路径、同步/异步/partial/取消/可选能力、viewSession、有效服务层级、effort动态键位及descriptionMatch保持；动态交互仍独立验收。
- 真实compiled裸/、八别名、原Tab/Enter执行Settings、local原文件名/编码URL插入、两技能数量/Tab展开、第三方/quoted文件、descriptionMatch护栏与动态plan/loop/effort/键位恢复实测。两次真实idle子会话经Agent Hub聚焦后model/switch/effort跟随viewSession，Main保持；有效tier回调以合成本地perf激活惰性分支，不声称真实测速或参数排序差异。
- 三轮TUI退出0，176帧；88项断言82通过、6个驱动预期失败另留正确分支证据。force:现场有中文候选，Sonnet4.6不支持xhigh，均以本轮真实宿主为准，不改产品迎合旧假设。agent_start0/POST0、两SDK子会话dispose、三PID/PTY及runtime root回收。

### Stats

- 179包文件仅package.json版本/官方依赖变化，92源码/73客户端不变；609键/105严格模板不重译、不扩张白名单。118份固定commit/npm来源逐字相同，运行时仍是真实官方编译CLI。
- 实测Bun1.4.4合并--smol/用户preload、单官方监听器、十一页zh/en/zh、请求正文/原错误和工具Span、三图表、390px菜单/键盘、English刷新/路由及同origin重启。
- 隔离双项目4→5会话、16→17请求自然SSE/React更新；初始34份、增量36份完整API与原版逐值一致，数据与译文键同名仍保留原文，不触发费用评估。

### 验证与发布门禁

- 最终`bun install --frozen-lockfile`及`bun run check`通过：66pass/0fail、2611断言，421/421设置、88/88命令/96标识，Schema/命令漂移0，1863显示变更、3次恢复、源码冒烟网络0。移除新增local测试的冗余非空断言，35项消费者边界断言另验通过。
- 初次直接绝对路径update继承wrapper优先PATH，下载整包至wrapper旁；在swap前停止，wrapper未改，两个自有具名.new按退出PID回收。正确受管update路由后用官方49.4MB patch完成升级，不将驱动错误记为产品修复。
- 先实测受管页面正常/故意断言失败清理回到baseline；父网页及预检7个已知target创建/7关闭/0已知残留，首次显式Chrome启动target数量unknown保留。模态/菜单遮挡、Node上下文location及hash-only导航错误均如实保留并纠正，不作为产品缺陷或全轮无失败。六个网页服务退出0、原端口与四个私有preload目录回收，脚手架清除，身份GET在dispatch前拒绝、POST0。
- 真实绝对路径compiled smoke退出0，3页建/3关；三类驱动中断分别130/143/129且每轮2页回收。四种Profile/XDG、物理缓存换址后的新compiled发现、缺SHELL按UID取得/bin/zsh、无Bun透传及不依赖pi-utils动态导入的标准卸载均通过；隔离link doctor3/1/0的manifest警告保留。
- CLI生命周期36项HTTP原/包装对照及真实15秒SSE heartbeat相同；原/包装PTY先证ISIG/VINTR/前台PGID后Ctrl+C退出0，故意异常、SIGKILL和父消失均按所有权回收。含fixture失败的CLI切片17页建/17关，155PID/34端口/19private无残留，专属浏览器/Profile及脚手架删除；不把父shell的137当孤儿子进程wait状态。
- 冷GitHub派生驱动的45秒截止暴露命令子进程泄漏：根退出后安装子进程仍存活，按独占root argv认领并终止，确认消失。修复正式smoke驱动为独占POSIX命令进程组、整组截止与finally回收/消失确认；独立正常/超时后代回归通过。修复后compiled smoke及三类中断重跑0/130/143/129，9页全关、38命令组/5服务/private全回收，完整check再通过。
- 本机官方同源plugin upgrade至18.13.1，三项磁盘依赖同版、doctor5/0/0，保留另一插件及原GitHub来源；不以本机升级或中间提交CI代替最终CI和冷安装。
- **不发布**：本轮默认opener因桌面锁屏、无可用显示器未验；测试专属opener转交不替代，不继承历史例外。真实TUI、CLI各切片、精确最终macOS/Linux CI、干净GitHub安装及完整资源账本独立按本轮输出记录，任一未过不得tag/Release。Windows PR #1仍为关闭、未合并的独立草稿。

## [18.12.6] - 2026-10-22

### Settings

- 通过官方`omp update`将真实宿主18.12.5升级至18.12.6（内嵌Bun1.4.3）；开发依赖、宿主范围与译文来源对齐。
- 419项UI路径/原文/选项及8个动态getter不变；37域与导入来源完整复核，不重复改译。
- 适配上游扩展延迟启动：实际复现主关闭后迟到元数据导入仍挂载中文，修复为关闭终态、既有语言串行链恢复和迟到请求拒绝；子会话隔离保持。独立复现先失败后通过，永久行为回归覆盖关闭交错和迟到语言请求。
- 真实compiled六轮452帧：中文搜索、auto→long→auto原生保存恢复、同进程en/zh、Unicode/ASCII与effort英文参数隔离；各轮退出0。驱动的旧思考循环预期错误保留，目标宿主实际支持high→xhigh→max，并由原生命令恢复high。

### Commands

- 87定义/95标识/8别名/27动态回调保持，静态门禁漂移0；六个官方命令实现文件的失败标记、MCP reauth和账户处理另审，不复制业务或放宽原文。
- viewSession、switch有效服务层级、effort键位、同步/异步/partial/取消/可选能力、descriptionMatch及原provider插入执行保持；实际编译版证据独立记录。
- 真实裸/、原Tab/Enter执行Settings、plan/loop、quoted文件、descriptionMatch、两技能与真实idle子会话焦点另验；原生model/switch picker有效层委托已观察，不冒称switch参数ranker读取了未调用的tier callback。补充标准12工具的冷/暖启动及无插件官方对照：精确force:均无原生候选，canonical force说明正常；不伪造八条可见描述，也未提交执行force。

### Stats

- 179包文件仅package.json变化，92源码/73客户端不变；609键/105严格模板不重译，仍运行实际官方编译CLI。
- 十一路由双语、请求/工具追踪、三图表、390px/键盘、English刷新/路由/同origin重启、自然SSE/React17→18与heartbeat实测；37份完整API和12项HTTP边界对照相同。原允许的跨Host/Origin行为保持，不触发费用评估。
- 真实PTY Ctrl+C退出0、native/launcher SIGKILL及父消失回收另验；三类冒烟中断130/143/129均逐资源回收，不用未知退出码伪造成功。

### 验证与发布门禁

- frozen/check：65pass/0fail、2566断言，419/419设置、87/87命令/95标识，Schema/命令漂移0，1859显示变更与3次恢复。
- 真实绝对路径compiled smoke：3页建/3关、两单监听器、flags/用户preload合并、空格路径权限、正常/故意断言失败回收与卸载通过；四种Profile/XDG及物理缓存换址后新compiled发现另验。
- 保留浏览器启动target不可得、隐藏h1、工具API签名和菜单动画等驱动失败；安全回收后正式断言独立留证，不当作产品修复或全历史零残留。
- 本机upgrade/--force后插件18.12.6但磁盘宿主依赖仍18.12.5；仅官方卸载该插件再按相同GitHub来源重装，三项依赖刷新至18.12.6、doctor5/0/0，另一插件未变。a2eeffd的macOS/Linux CI及后续干净GitHub安装/默认Stats启动切换卸载已通过，最终补充证据提交另按精确SHA核验。
- 补齐真实系统默认opener：未替换open，实际官方进程对原始独占URL各调用/usr/bin/open一次、opener退出0；故意断言失败与正常分支均定向关闭新target，再退出服务并核实端口/private目录消失。正常分支中文默认、English刷新及切回中文/API不变通过，不继承18.12.1例外。
- 默认opener补验阶段6页创建/6页关闭/0自有残留，3个Stats端口及private目录回收、隔离root删除；保留并修正URL基线误判用户导航和waitFor签名两项驱动失败，不触碰用户页或历史未知页。后续精确最终CI、干净GitHub安装及实际tag/Release仍分别核对；Windows草稿不纳入主线。

## [18.12.5] - 2026-10-21（未发布候选）

### Settings

- 通过官方`omp update`将真实宿主18.12.3升级至18.12.5（内嵌Bun1.4.3），开发依赖、宿主范围与翻译来源对齐。
- 419项不增不减，复核两项：长期缓存的Anthropic/Bedrock 1h、OpenAI GPT-5.6+ Responses 12h、较贵写入及仅运行中保温；服务器压缩增加Bedrock支持。原value/default/group/保存恢复保持。
- 首轮check检出导入选项来源漏审；扩展到完整注册域及依赖选项后修正哈希，不放宽门禁。真实compiled中文搜索、long→auto、同进程中英恢复及effort参数原文隔离另验。

### Commands

- 87定义、95标识、8别名、27动态回调与原文模板保持；官方/move仅更新目录参数先补分隔符行为，汉化继续透传原provider。
- 真实compiled裸/、8别名、第三方/quoted文件、/move .、Tab/Enter原生Settings、description-only Enter、plan/loop、模型ID/原生切换及Shift+Tab effort状态留证。viewSession、switch有效服务层级及原插入执行不改。
- 独立compiled两轮150帧、退出0：两技能数量/Tab展开、真实idle子会话Agent Hub焦点、viewSession模型/effort隔离、ASCII/Unicode动态键位与真实按键通过，agent_start0/POST0；首轮overlay驱动错误不计正式ASCII证据。

### Stats

- 179包文件仅package.json版本与官方依赖变化；92源码/73客户端保持，609键/105模板不重译、不扩大白名单，仍运行真实官方编译版。
- 实际十一页双语、抽屉/追踪/工具Span、三图表、390px/键盘、同origin语言重启、双项目自然SSE/React16→17及实际heartbeat实测；31/34份完整API与12项HTTP合同对照相同。
- 真实PTY Ctrl+C、native/launcher SIGKILL及父消失回收另验；跨Host/Origin原允许行为不冒称阻止，身份标记不是授权，未执行费用评估。

### 验证与发布门禁

- `bun install --frozen-lockfile`与`bun run check`通过：65pass/0fail、2566断言，419/419设置、87/87命令/95标识，漂移0，1859显示变更及3次恢复。
- 真实绝对路径compiled smoke正常/断言失败清理、单监听器、BUN_OPTIONS合并、空格路径权限、卸载通过；Profile/XDG四组合与物理缓存换址后8次新compiled发现、无SHELL账户解析及独立卸载另验。
- 保留驱动夹具/断言/接口错误；误用`/plan on`导致1次Agent/1次POST尝试，由无Socket护栏dispatch前拒绝；不得将整轮描述为零尝试。
- 冒烟驱动SIGINT/SIGTERM/SIGHUP分别130/143/129，每轮2页全关、官方服务/bridge端口与具名preload/独占浏览器/Profile/root回收；最终输出保留逐轮所有权，不借历史计数。
- **不发布**：默认opener实时控制确认两次超时、inactive，阶段未启动；测试opener转交不替代默认系统合同，18.12.1例外不延续。最终CI、冷GitHub安装与资源回收分别按现场证据核对，Windows草稿不纳入主线。

## [18.12.3] - 2026-10-20（未发布候选）

### Settings

- 通过官方`omp update`将真实宿主18.12.2升级至18.12.3，内嵌Bun1.4.3，开发依赖、宿主范围和翻译来源对齐。
- 418→419项：新增实时任务组件async.widgets，保留widget/smol首次生成规格与后续更新无模型调用的区别；复核tools.approvalMode的always-ask-cached选项、读取也询问及文件/文件夹/当前/所有会话授权范围。其余译文不重写，默认值、value、group及保存/恢复不变。
- 41个去重设置域/注册入口对照固定官方tag；真实compiled中文搜索、布尔编辑恢复、新审批选项、同进程语言往返与effort参数英文隔离实测。

### Commands

- 86→87定义、94→95标识，新增forget-approvals；既有静态原文和8别名不变，不执行清除授权。
- model/switch/effort动态状态及effort参数候选/提示/执行改读viewSession；保留官方新增descriptionMatch与Enter保护，显示包装无需改写原provider。
- 真实compiled裸/、技能数量/Tab展开、8别名、第三方/参数/文件边界、原生Settings插入执行、plan/loop与effort键位实测；纯描述命中Enter不误执行，Tab仍接受。
- 另以官方SDK零请求真实子会话，经原生Agent Hub聚焦后确认Sonnet/low→xhigh与主Opus/high隔离，English往返、Unicode/ASCII实际键位提示恢复；正式两轮59项、65文字帧、退出0、agent_start0/POST尝试0。

### Stats

- 92源码/73客户端相对18.12.2逐字不变；npm179文件仅package.json版本及官方依赖变化，保留609键/105严格模板及UI/数据边界，不固定npm运行时。
- 实际11路由、请求/trace/工具Span、3指标图表、390px/键盘/空态、English刷新/路由/同origin重启；双项目16→17请求自然SSE/React更新，CLI JSON及35/76份完整API响应原/包装逐值等价。
- 四种Profile/XDG、物理缓存换址后的新compiled发现、缺SHELL账户解析、透传/dry-run/标准卸载，以及36项HTTP边界、原/包装PTY Ctrl+C、异常/SIGKILL/父消失/private清理另验；原跨Host/Origin允许行为不冒称已拦截。
- 工具汇总`1 failed`徽章保留英文；未知文案/canvas和数据原文均不强行替换，不执行付费judge。

### 验证与发布门禁

- frozen/check：65pass/0fail、2566断言，419/419设置、87/87命令/95标识，Schema与命令漂移0，1859显示变更与3次恢复。首轮旧viewSession fixture导致3fail，修正合同和焦点回归后通过，不绕过预检。
- 真实绝对路径compiled smoke通过；3页建/3关、两服务单监听器、flags/用户preload合并、空格路径权限、正常/断言失败清理及卸载均实测。
- 保留终端驱动断言/超时及错误input返回形状的失败证据；其中1次Agent/2次POST尝试由无Socket护栏阻断，修正后正式轮零尝试，不把全历史写成零尝试。
- **不发布**：默认系统opener因锁屏未验；首个Stats登录shell驱动重排PATH，潜在默认浏览器页归属/存在/关闭unknown。已知自有资源回收不能替代全轮零残留，18.12.1例外不延续；最终CI及冷GitHub安装也须另核。Windows草稿继续独立，不宣称正式支持。

## [18.12.2] - 2026-10-19（未发布候选）

### Settings

- 通过受支持 `omp update` 将真实官方宿主18.12.1升级至18.12.2，开发依赖/宿主范围/翻译来源对齐，内嵌Bun1.4.3。
- UI416→418：新增完整回滚历史与计算机后台回退，独立从官方英文生成；保留布尔默认false、takeover/refuse原值及默认takeover。复核空闲压缩延迟的一小时提示词缓存例外，不改变数值/保存语义，其余译文不重写。
- 新compiled实际中文搜索、布尔/枚举编辑恢复、同进程en/zh与effort参数原文隔离；91文字帧留证。首次局部源码审查漏项被完整check检出，修正后418/418、Schema漂移0；失败记录保留。

### Commands

- 86定义/94标识/8别名/27动态回调及公共provider合同相对18.12.1不变，静态漂移0；仅原生/computer status配置正文新增backgroundFallback，不属于补全翻译，不宣称整个命令目录逐字相同。
- 实际裸/、2技能数量/Tab展开、8别名、第三方与quoted文件边界、原生Settings Tab/Enter、plan/loop、模型picker与effort状态、Unicode/ASCII恢复另验。partial/取消/可选能力由既有行为回归补充。
- 编译TUI有guard见证，agent_start0、POST尝试0；驱动搜索误选和picker未关闭断言留证并恢复。最终Agent未在Ctrl+C等待内退出，用具名SIGTERM回收143，不冒称正常退出0。

### Stats

- 92源码/73客户端逐字不变，npm179文件仅package.json变化；保留609键/105模板、UI白名单、数据排除与React节点来源处理。
- catalog模型行新增171/删除6，376既有cost对象变化含浮点表示差异；默认judge固定到新版本，不复制官方定价/评估逻辑。目标原/包装11API、4完整trace、16请求详情逐值相等，双项目自然SSE/React16→17。
- 11路由zh/en/zh、请求/工具Span抽屉、三图表模式、390px/键盘、English刷新与同origin重启实测；估价只打开取消，无judge可用，不点继续。新终端经受管启动器仍为原URL/单官方监听器。
- 生命周期另验56HTTP合同、38API完整响应、SSE heartbeat、ISIG/VINTR前台Ctrl+C退出0、子异常143、launcher SIGKILL/父消失及驱动三类信号；原静态跨Host/Origin行为不放宽、不冒称已阻断。

### 验证与发布门禁

- 冻结安装与check通过：65pass/0fail、2551断言、418/418设置、86/86命令/94标识、漂移0、1855显示变更与3次可逆恢复。
- Profile/XDG四组合、物理缓存换址后的8个新compiled发现、缺SHELL按真实UID登录shell、无Bun透传、dry-run与无pi-utils动态导入的标准卸载通过；link doctor3/1/0警告不隐藏。
- compiled smoke正常/人为断言失败3页建/3关；网页阶段3页建/3关、6服务/端口与私有目录回收，生命周期另17页建/17关、15服务/13preload目录回收。驱动导入/路径、nullable退出码及跨Eval回调错误均留证，不冒称所有历史执行成功。
- **不发布**：真实默认浏览器打开/失败回收因screenLocked无法建立原生页面身份基线，18.12.1单次豁免不延续；最终提交CI、干净GitHub安装与所有资源回收均须实际核对，任一未过不创建tag/Release。Windows关闭且未合并草稿继续独立保护。

## [18.12.1] - 2026-10-19

### Settings

- 真实官方宿主经 `omp update --force` 从18.11.3升级至18.12.1；coding-agent/pi-utils开发依赖和兼容范围对齐，内嵌Bun1.4.3。
- UI415→416：仅新增 `advisor.continueSeverity`，独立从官方英文翻译；nit/concern/blocker原值、默认concern、Advisor条件和保存语义不变。两个新增无UI配置不补造译文。
- 真实编译版验证Advisor条件显示、concern→nit→concern、autoResume保存恢复、同进程中英切换和effort参数原文隔离。

### Commands

- 86定义、94名称/别名、27动态回调及公共provider接口相对18.11.3逐字未变；仅更新独立审阅基线，不重复改译。
- 真实新compiled验证裸/、8 aliases、2项技能中英数量/Tab展开、第三方和文件边界、Tab/Enter原生Settings、plan/loop、原生model picker和switch ID、符号/effort键位恢复；partial/取消由既有行为回归补充。
- 正式轮agent_start0、POST尝试0、退出0。之前错误 `/model <id>` 进入prompt的失败轮单列，7次POST尝试全部阻断；不把正式轮结论扩展为整轮零尝试。

### Stats

- 73客户端文件不变；官方db/trace新增价格peer解析，保留官方计算，609键/105严格模板及UI/数据排除不扩张。
- 真实11路由中英、32请求/双项目、原/包装JSON/API/trace相等、抽屉/工具Span、三图表、390px/键盘、同origin重启及自然SSE/React4→5通过；不执行收费评估。
- 发现官方缺价边界：Costs/会话列表未定价0，四份详细trace合计8，费用显示$0.11/N/A不一致；原版与包装同样，不由汉化层修补或冒称通过。
- 25项HTTP合同、16项API响应、SSE heartbeat、单监听器、Bun用户flags/preload、私有路径权限与Ctrl+C/异常/父消失/SIGKILL回收另验；原静态跨Host/Origin允许不冒称已阻止。

### 验证与发布状态

- frozen/check：65pass/0fail、2551断言；416/416设置、86/86命令/94标识、漂移0，本机macOS1846显示变更与3次恢复（Linux CI1845）。命名Profile/XDG四组合、物理缓存换址后新进程、无SHELL登录shell、透传/dry-run/无动态导入卸载通过。
- 测试网络拒绝覆盖原生Node HTTPS暖连与代理fetch分支；标准Agent异步拒绝返回真实ClientRequest、不建Socket，35秒compiled RPC与正式TUI不再触发同步throw导致的abort TDZ。目录GET、Stats身份GET及无凭据HEAD分开审计，未向模型发送请求。
- 冒烟驱动不再经pi-utils包根引入抢先postmortem退出，也禁用Puppeteer自带信号退出；统一处理SIGINT/SIGTERM/SIGHUP，实测130/143/129及每轮2/2/0页面、服务/端口/root回收。两次失败驱动均保留账本并完成精确归属回收；最终完整smoke3/3/0通过。
- 将真实compiled marker的native PID/私有preload登记前移到自动URL转交之前；未取得private归属则报错保留账本。正式三类信号轮对照实际lsof PID、0700/0600及逐目录消失，避免中断早于晚期ps审计造成漏记；更早三次信号轮的未命名private路径不补造、不计作完整目录证据。
- 历史默认opener原版成功、包装失败分支未启动，以及初始空白页target等资源账本缺口均保留。新轮完成原生TUI、headless全页/数据/动态回归和逐资源回收，不回填历史身份。2026-10-19维护者明确授权：仅本次18.12.1豁免真实系统默认浏览器打开/失败回收验收，并在Release标注未验证；保持不控制桌面，其余版本/静态/编译版/资源/最终CI/冷安装门禁不豁免，后续版本不自动继承此例外。

### 主线与发布流程

- 本地与远端收敛为唯一 `main` 工作分支；已合并维护分支删除，不再按宿主版本创建分支。
- Windows PR #1关闭且未合并，草稿提交由非发布归档tag `archive/windows-support-20261018`保留；两处原工作树改动私有保全并校验，不混入主线或宣称新版Windows支持。
- 明确每次正式Release递增版本且package/tag/Release一致；有变化且门禁通过后须实际创建tag和GitHub Release，main push与本机升级不算发布。未发布候选不反复空升版本，无变化不空发版。


## [18.11.3] - 2026-10-18（未发布候选）

### Settings

- 目标官方宿主18.11.3，经受支持 `omp update` 从18.11.1升级；coding-agent/pi-utils开发依赖对齐，内嵌Bun1.4.3。
- UI412→415：新增 `prewalk.auto`、`prewalk.autoTarget`、`lsp.requestTimeout`；复核 `lsp.shared` 的逐连接服务器复用语义和 `task.isolation.enabled` 的显式 `isolated: true` 条件，无删除。原默认值、类型、value、group、凭据标记、getter与保存/恢复不变。
- 编译版观察新增/变化项的中文搜索、autoResume false→true→false、同进程en/zh及Settings中文选项与effort英文参数隔离；首轮终端驱动退出等待超时不计整条命令通过。

### Commands

- 85→86定义、93→94名称/别名：新增seance“向已保存的会话咨询，不恢复该会话”。会话/路径/模型参数与提示原样保留，验收不执行咨询。
- 原27个动态回调、switch有效层级、effort selector、同步/异步/partial/AbortSignal与可选provider接口未变。pi-tui仅为文件fuzzy walk添加1500ms预算，原provider继续负责匹配、排序、插入和执行。
- 目标编译版观察裸列表、别名前缀、seance中英/原参数提示、plan/loop/model状态与Tab/Enter原生Settings执行。未实际触发的partial/取消等路径由既有行为回归补充，不冒称UI覆盖。
- 补充活会话验证2项技能数量中英恢复、官方Tab显式展开与技能英文说明、第三方说明、双引号文件Tab插入、Unicode/ASCII往返及Shift+Tab high→xhigh→high。该轮agent_start0，20个目录/更新GET在dispatch前阻断；TUI退出130、PID回收，不冒称零退出。Setup识别与技能显式触发的失败驱动轮次不计通过。

### Stats

- 18.11.1→18.11.3的179包文件仅package.json变化，92源码/73客户端逐字不变。609键/105严格模板、UI白名单/数据排除/节点来源失效保持，不重复改译、不固定npm运行时。
- 实际11可见路由、请求与工具Span抽屉、三种图表模式、390px/键盘、双项目4→5异步更新（1005ms）、语言往返API保持通过；同名UI键的数据、路径、正文、错误与canvas安全保留。
- 独占浏览器复用1主标签，两次同origin服务退出0、端口关闭，English跨重启/刷新保留。一次共享浏览器重启opener超时已回收，不计通过。
- 原/包装15项HTTP/SSE边界一致，原静态跨Host/Origin200不变；真实PTY Ctrl+C退出0、官方子异常、wrapper SIGKILL、父消失、非法/占用端口与私有preload回收通过；孤儿退出码unknown。

### Verification and release boundary

- frozen/check：65 pass、0 fail、2551断言；415/415设置、86/86命令/94标识、漂移0；1837显示变更、三轮可逆恢复，源码冒烟零网络。
- 真正官方绝对路径smoke通过；默认/命名Profile与XDG四组合稳定逻辑路径、物理缓存换址后新进程、缺SHELL/USER/LOGNAME按UID解析登录shell、透传/dry-run/标准卸载通过。link doctor的3/1/0警告保留。
- 实际Bun预加载保留用户flags/preload，空格路径0700/0600与单监听器通过。smoke成功/人为失败分支3显式页建/3关、两服务端口关闭；生命周期另11页/10服务/5私有目录回收。
- 默认opener后续解阻：按原生窗口ID取得页签基线，原版成功/包装人为失败两轮各一次真实 `/usr/bin/open`，精确URL/新AX ref认领、定向关闭后再停服务，既有13页保持，退出0且端口关闭。初始radio枚举驱动失败的单页已按精确origin认领关闭，不计通过。
- 本轮仍不发布：早期重启驱动未持久化独占浏览器初始空白页target/数量；显式主标签1/1及整个浏览器进程已回收，但已删除的Profile不能补造计数，完整资源账本未过门禁。552c933的macOS/Linux CI39103069787与GitHub冷安装/doctor4/0/0通过不替代该缺口；最终文档提交另核其精确CI。
- 原脏工作区与Windows PR #1草稿隔离，不发布Windows支持。已有Agent/Stats不会热注入；升级后需重启OMP，并从新终端启动自己的Stats服务，不停止他人服务。

## [18.11.1] - 2026-10-16

### Baseline

- 实际官方宿主经受支持 `omp update` 从 18.10.4→18.11.0→18.11.1，内嵌 Bun 1.4.3；coding-agent/pi-utils 开发依赖及 Stats 独立审阅基线均为 18.11.1。18.11.0 中间提交 CI 成功但未打 tag/Release；新宿主重跑完整门禁。保护旧脏工作区和 Windows 草稿，不覆盖历史标签。

### Settings

- 412/412 完整、Schema 漂移 0。删除两项 Codex Code Mode；独立复核 `contextPromotion.enabled`、`retry.modelFallback`、`task.structured` 三项说明及哈希。`gc.compress` / `gc.compressAfterDays` 无 UI，不补造设置面板。
- 保留静态选项、8 个动态 getter 与原设置语义。真实编译版验证中文搜索、autoResume false→true→false 保存/恢复、同进程 en/zh、中文思考选项与 `/effort` 英文参数隔离。

### Commands

- 85 定义/93 名称别名/27 动态回调，顶层英文、别名与公共 provider 接口相对 18.10.3 不变；静态门禁漂移 0，编译英文 provider 的 85 个 canonical 与源码一致。partial 在正式 TUI 未触发，以既有行为回归补充，不冒称实测。
- 上游统一双引号 `@` 文件 token、修正 composer 点击偏移和 image-reference 资源所有权；不影响显示包装器。`/session pin`、`/jobs`、`/plugins` 参数与输出保持英文，`/new` 使用原生新会话。无需功能适配，不复制执行逻辑。
- 18.11.1 新会话观察同步/异步裸列表、两项技能折叠/展开、全部 8 个 alias prefix、第三方/effort/普通及双引号文件原文、Tab/Enter 原生 Settings 执行；双引号 Tab 插入 `@"quoted note.txt"`。plan/loop、effort high→xhigh→off→high、Unicode/ASCII 与 en/zh 恢复，switch 四种层级的隔离合成样本选择均通过；样本不代表真实性能。

### Stats

- 73 个客户端文件未变；18.11.0 的 6 个服务端文件涉及周期/日期费率、有效费率、压缩暂存扫描/watch 排除、Codex 窗口分组与注释；18.11.1 全部 179 包文件仅 package.json 不同。保留 609 键/105 模板，严格 saved 模板允许负号，保持数字/百分号并拒绝周围数据；实际官方页面观察负数已显示中文，补数值边界回归。
- 实际 11 页中文/English 往返、刷新/路由/同 origin 英文重启、请求/工具 Span 抽屉、图表模式、390px/键盘、双项目三会话及 6→7 异步请求更新通过。模型/提供商同名数据、路径、正文和错误保持原文；费用确认仅观察并取消，未点“继续”。
- 编译 API 验证 7d 跨账户合并、5h/Spark 隔离及无标签 raw ID；压缩暂存初始/watch 均不计入，普通会话创建/追加 0→1→2，SSE version 2→3→4。Stats 启动时 sessions 根目录不存在会退回周期扫描，这是上游行为；正式 watcher 验收预建隔离根目录并保留先前超时诊断。

### Verification and release boundaries

- 最终 `bun install --frozen-lockfile` / `bun run check`：65 pass/0 fail、2541 断言；412/412 设置、85/85 命令/93 标识、漂移 0，1816 项显示变更与 3 轮可逆恢复，源码冒烟零网络。
- 真正官方绝对路径 CLI 冒烟、默认/命名 Profile 与 XDG 稳定逻辑路径、物理换址后新进程、无 SHELL 登录 shell、JSON/summary/非 Stats、dry-run/标准卸载通过。local link doctor 的 package_manifest 警告不隐藏。
- 实际 Bun preload 保留用户 flags/preload、空格路径与 0700/0600，只有原官方一个 Stats 监听器。原/包装 26 项 HTTP 对照仅自有脚本 GET 有预期差异；原跨 Host/Origin 允许，方法/操作头/CORS/拒绝/真实 500 不变。
- 真实 PTY Ctrl+C 原/包装均退出 0；官方子异常、launcher SIGKILL、父消失、非法/占用端口及私有目录回收通过，孤儿 wrapper 未采集精确退出码。测试专属 opener 真实交付 URL；默认 `/usr/bin/open` 另实测单次开页和原 14 页保护，成功/人为断言失败均回收。
- 正式 18.11.1 TUI agent_start=0、21 次目录 fetch 在 dispatch 前拒绝；早期驱动有误提交及 input guard 合同错误，累计 4 次 agent_start，含被阻断的推理 POST 尝试，不计正式零 turn 证据。一次 login shell path_helper 使测试 opener 失效，意外单页按精确 63824 origin/新原生身份认领关闭，恢复原 14 页；之后在同一 shell 子命令断言 opener 后重验。所有失败轮均回收，不使用真实凭据或运行付费评估。
- 发布仍以精确最终提交 macOS/Linux CI、干净 GitHub 安装/doctor/原 Stats/卸载和本轮资源零残留全部通过为前提；Windows PR #1 独立未合并，不宣称支持。已有 Agent/Stats 不热注入，升级后须重启 OMP、新终端及相应 Stats 服务。


## [18.10.3] - 2026-10-13

### Baseline

- 真实官方宿主按受支持 update 从18.10.2升级至18.10.3，内嵌Bun1.4.3；coding-agent/pi-utils/Stats稳定版均18.10.3。开发依赖与宿主一致，原脏工作区及独立Windows草稿不混入。

### Settings

- UI414/414，无新增/删除；复核snapcompact.toolResults包含最新工具结果、read结果精确编辑限制，以及task.softRequestBudget按Agent名称预算覆盖两项说明/哈希。task.agentSoftRequestBudget为配置专用，不计UI；未变化译文保留，选项value、group、凭据标记、动态getter、保存和可逆恢复不改。
- 真正官方编译版验证两项中文搜索、预算200→150→200原生保存/恢复、中文思考选项与/effort英文参数隔离、同进程en/zh往返。

### Commands

- 85定义/93名称别名/27动态回调及公共provider接口相对18.10.2逐字未变，静态漂移0；无需重复改译。
- 上游未验证模型effort选择与隐式思考行为有变化；新版真实ModelControls专项回归3pass/77断言，保留原selectors/current/参数插入及有效服务层级，不放宽静态门禁。已有Commands回归20pass/1998断言。
- 真实编译版验证裸/、2项skill折叠与第三方描述、models/q别名、plan/loop动态状态、effort快捷键high→xhigh、Unicode/ASCII与en/zh恢复、原始文件名和Tab/Enter原生Settings执行。最终干净会话agent_start0，全部fetch在dispatch前拒绝；早期/plan on驱动误把尾词当正文，不计该零turn证据。

### Stats

- 全92源码/73客户端相对18.10.2逐字未变，609键/105严格模板、白名单/数据排除保留；实际运行时是官方编译CLI，不复制npm业务/二进制或安装资源。
- 实际11导航、中英/刷新/路由/同origin重启、请求及工具Span抽屉、三图表模式、390px/键盘、双项目三会话与6→7异步更新通过；Requests/Costs/Overview同名数据、正文与原始错误保留。费用确认只观察并取消，未点击继续。

### Verification and release boundaries

- frozen install/check：63pass/0fail、2379断言，Schema及Commands静态漂移0，1819项显示变更/3轮恢复/0源码网络请求。
- 真实官方绝对路径smoke验证Bun1.4.3保留--smol/用户preload、空格路径、0700/0600、一个原监听器和正常/人为失败回收；3页创建/3页关闭，服务/私有目录全部回收。
- 默认/usr/bin/open实际两轮各开一个精确URL新target，正常与人为失败均定向关闭；阶段既有7页身份/URL保持，2页创建/2页关闭/0残留。早期relay默认创建误导航既有页已按同target恢复原URL，不计正式门禁。
- 默认及命名Profile/实际XDG稳定逻辑包路径、新进程物理换址加载、GUI缺SHELL/USER/LOGNAME、JSON/summary/非Stats、dry-run与无pi-utils标准卸载通过；source-linked doctor3ok/1warning/0error不隐藏，不能替代冷GitHub安装。
- 原始/包装22项方法/Host/Origin/操作头/CORS/API合同相同，含非默认Profile损坏gzip真实500及原错误正文；原跨Host/Origin允许不冒称阻止。SSE version2→3、25文件25记录，真实PTY Ctrl+C原版/包装退出0、官方子进程异常、launcher SIGKILL(3790ms)、父消失(1009ms)、非法/占用端口与参数恢复通过。生命周期专项含失败轮45页创建/45关闭、5浏览器关闭、77登记PID/24私有preload/5run根目录零残留，35次fetch尝试在dispatch前阻断，无模型或付费调用。
- 发布以精确最终提交macOS/Linux编译CI、干净GitHub安装/doctor/原Stats/卸载与资源零残留全部通过为前提；Windows仍为独立未合并草稿。已有用户Agent/Stats不热注入，升级后须重启OMP/新终端，Stats由用户自行重启。

## [18.10.2] - 2026-10-13

### Baseline

- 官方宿主经受支持 omp update 从真实 18.9.1 升至 18.10.2（内嵌 Bun 1.4.3）；coding-agent/pi-utils 锁定 18.10.2，宿主范围 `>=18.10.2 <19`。分别查询三个官方稳定包与官方标签，Stats npm 仅作审查线索，不作为运行时。维护开始远端 main/Release/本机 GitHub 插件为 18.9.1；保护旧本地主线及 Windows 草稿，在隔离主线 worktree 适配

### Settings

- 414/414，新增默认关闭的 task.structured；复核 task.softRequestBudget 由 yield 改为 hand back 的说明及哈希。原路径、类型、默认值、value/group/凭据标记、8 个可配置动态 getter、保存及可逆恢复不变；未变化译文不重译
- 真实官方编译版完成新增项中文搜索、布尔原生保存与恢复、中文思考选项、同进程 en/zh；同进程 /effort 参数仍为官方英文，Settings 显示副本未泄漏

### Commands

- 85 定义/93 名称别名/27 动态回调，相对 18.9.1 完整注册表、原文、别名与公共同步/异步/partial/AbortSignal/可选能力接口逐字未变；静态合同不因显示层动态键位支持而放宽
- 新增真实官方 Unicode/Nerd/ASCII 键位 getter 的双补全路径及原 provider 插入行为回归；未知/第三方/参数描述保持原文。实际裸 /、两项技能折叠与 Tab 展开、models/q 别名、plan/loop/model/effort 动态状态、Tab/Enter 原生 Settings 执行与 en/zh 往返通过
- 隔离的官方性能样本在真实编译 /switch 中验证 default/priority/ultrafast/flex 行随 /fast、/slow 实时变化，模型 ID 与 tier 原文保持；样本仅用于状态选择，不代表真实模型性能。两轮禁止出站网络的 TUI 会话 agentStarts/providerRequests 均为 0，未提交模型提示词

### Stats

- 92 个源码/73 个客户端文件相对 18.9.1 全部逐字未变；stats-cli、openPath、独立 judge 与 build 路径保持。609 英文键/105 严格模板、DOM 白名单/数据排除不重复修改；共享模型目录和价格变化由官方计算，不复制 Stats 或官方资源
- 真实编译 CLI 的 11 个中文导航、中文/English、刷新/路由/同 origin 英文重启、请求与工具 Span 抽屉原始数据、三图表模式、390px 与 G+字母键盘通过；双项目三会话合成数据及原 SSE 版本进展、6→7 请求可见异步更新通过，同名 Overview/Requests 数据与错误/正文保持英文
- 原/包装 12 组方法/Host/Origin/操作头/CORS/API 合同逐项相同：静态 POST 与跨 Host/Origin 原本允许，OPTIONS 200 但无 CORS 授权，judge GET405/缺操作头 POST403；身份头不是授权。费用确认只观察并取消，从未点击继续，未运行付费评估

### Verification and release boundaries

- frozen install/check：63 pass/0 fail、2379 次断言，Settings 414/414、Schema 漂移 0、Commands 85/85 与 93 标识/漂移 0，三轮显示冒烟 1819 项变更/0 源码网络请求
- 实际官方绝对二进制 smoke-cli 增强资源清单：真实 CDP targetId/URL、browser PID/Profile、launcher/native PID/port、opener bridge 与私有 preload 路径；真实 Bun1.4.3 保留 --smol/用户 preload 并实测 0700/0600。正常与人为断言失败均先关页、停服务验证端口、检查私有目录消失，专属浏览器关闭与临时目录回收
- 系统默认 /usr/bin/open 的成功与人为失败均实际打开一个精确 URL/新 target，随后定向关闭且保留全部既有页面；测试专属 opener 真正转交受管页面，不作为系统默认合同替代
- 命名 Profile/XDG、fresh 进程、自有物理 source/cache 换址模拟、缺 SHELL/USER/LOGNAME 的真实账户 /bin/zsh 解析、JSON/summary/非 Stats 透传、dry-run 与 pi-utils 不可用时标准卸载通过；换址模拟不冒充最终 GitHub 安装
- 18.10.2 真实编译生命周期十项通过：原版/包装 PTY 实际 Ctrl+C（未改 termios）、官方子进程异常、launcher SIGKILL、父进程消失、等号/短参数、无效/占用端口及释放后恢复；私有目录/端口/PID 均回收。SIGKILL 独立 guard 3.816 秒清理。目录发现与推理分开审计：正常 RPC session_start、Bun 1.4.3、13 次目录 GET（8 外部/5 本机）全部在 dispatch 前阻断，推理/费用请求 0；最终 smoke-cli 也对真实官方子进程全 fetch 阻断并检查仅目录 GET，macOS 实测 15 次。不能称零请求尝试。早期脚手架曾允许本机目录 GET，不能证明其未访问既有本机服务；修正后正式审计全部阻断，失败记录不隐藏。
- 发布以最终提交 macOS/Linux CI、干净 GitHub 安装/doctor/Stats/卸载与本轮资源零残留全部通过为前提。Windows PR #1 独立未合并草稿，不属支持范围；旧 Agent/Stats 服务不热注入，需要重启


## [18.9.1] - 2026-10-11

### Baseline

- 官方宿主按受支持 update 从真实 18.8.8 升至 18.9.1（内嵌 Bun 1.4.3）；coding-agent/pi-utils 开发依赖锁定 18.9.1，宿主范围 `>=18.9.1 <19`。维护开始远端 main 和最新 Release 已为 18.8.8；保护本地独立 Windows 草稿，在干净主线 worktree 适配

### Settings

- 413/413，新增 composer.predictions、retry.fallbackOn 与已有 contextFiles.extra 的 JSON UI；复核 tui.autoGraph、ask.timeout、codexResets.autoRedeem、claudeResets.autoRedeem 四项英文变化及哈希。旧译文、配置语义、类型/默认值/value/group/凭据标记、保存及可逆恢复保持
- 预测开启后追加计费请求，译文明确提示；实际验收保持默认关闭。官方编译版完成中文搜索、布尔与 JSON 原生保存/恢复、枚举选项、同进程 en/zh；共享原文隔离，/effort 参数仍为英文

### Commands

- 85 定义/93 名称别名/27 动态回调，无新增/删除/别名变化，仅 /fork 静态说明改为会话分叉或终端复用器窗格/窗口，独立补译；pane/window/tab 可选参数及 usage 保持官方英文
- 动态回调与公共同步/异步/partial/AbortSignal/可选能力接口未变，显示层不放宽静态原文门禁。真实裸 /、2 项技能折叠/Tab 展开、第三方/文件原文、model 与 q 别名、plan/loop/model/fast/effort 状态、Tab/Enter 原生 Settings 执行与 en/zh 往返通过；禁止出站网络的新会话 agentStarts/providerRequests 均为 0

### Stats

- 官方 npm 源码独立线索为 18.9.1，实际运行仍为已安装的官方编译 CLI。既有 72 个客户端文件逐字未变，仅新增 favicon；评判问题迁移到官方 JSON，问题内容不变。609 英文键/105 严格模板、白名单/数据排除与原计算/API/SSE/认证/费用确认不变，不重复改译
- 11 页中英、刷新/路由/同 origin 重启、请求/Span 抽屉原始数据、三图表模式、390px 与键盘、合成双项目、真实 SSE 3→4 请求（430→450 Token、$0.43→$0.44）通过。JSON/summary 与原 CLI 相同，不按 cwd 缩小范围；会话 /stats 保持官方入口及相同数据目录统计范围
- 原/包装服务 8 种 API/静态合同逐项相同：跨 Host/Origin 及静态 POST 原本允许，OPTIONS 200 但无 CORS 授权，judge GET 405/无操作头 POST 403；身份头不是授权，不冒称额外拦截
- 实际编译 Bun preload 保留 --smol/用户 preload，私有目录/文件 0700/0600；插件路径与 TMPDIR 含空格仍加载。单官方监听器、原 URL、真实 PTY VINTR Ctrl+C 退出 0、父进程消失/SIGKILL/非法及占用端口均回收

### Verification and release boundaries

- frozen install/check：62 pass/0 fail、2333 次断言，Settings/Schema 0 漂移、Commands 85/85 与 93 标识/0 漂移，三轮显示冒烟 1817 项变更/0 网络请求；真实官方绝对二进制 scripts/smoke-cli.ts 通过正常与断言失败清理
- 默认 /usr/bin/open 正常及人为失败分支各一次真实 URL/新 target 并定向关闭，保留全部既有页面；测试子进程专属 opener 实际转交受管页面，不作为默认合同替代。命名 Profile/XDG、物理安装目录迁移、新进程、缺 SHELL 的账户登录 shell、dry-run 与无动态目录导入标准卸载通过
- 一次早期 TUI 驱动误按 Ctrl+L，live call 在缺少 OAuth 凭据时失败；不计通过。随后新启动禁止出站网络的会话完成零模型请求验收。未点击任何付费评估继续按钮，未使用或上传真实会话/凭据
- 发布仍以最终提交 macOS/Linux CI、干净 GitHub 安装/doctor/Stats/卸载和本轮资源清单零残留为门禁，不凭文档宣称已发布；Windows PR #1 独立未合并草稿，不属支持范围

## [18.8.8] - 2026-10-10

### Baseline

- 维护期间官方发布 18.8.8；受支持 update 将真实宿主 18.8.7 升至 18.8.8（内嵌 Bun 1.4.3）。开发依赖 coding-agent／pi-utils 锁定 18.8.8，宿主范围 `>=18.8.8 <19`；18.8.7 候选未发布、编号未占用，直接推进到 18.8.8

### Settings

- 410/410；唯一漂移 tui.vimModeDisplay 的 Text 选项新增 REPLACE，补译说明并更新哈希。其余设置、语义、默认值、value、group、动态 getter 及保存／恢复不变
- 真实编译版完成中文搜索、原生 Vim 布尔与指示器编辑/恢复、同进程中英往返；该验证在禁止出站网络的沙箱内完成，无任何模型请求

### Commands

- 85 定义／93 名称别名／27 动态回调不变；顶层原文、别名与 provider 合同漂移为 0。官方新增 `/jobs kill <id>|all` 与 `/dump anon` 参数及执行能力，参数提示/usage/执行保持官方英文，不新增中文别名，验收只观察补全不执行副作用
- 编译版验证裸 /、skill 折叠与数量、plan／loop／effort 实时状态、中英往返、Tab／Enter 原生执行、`@` 文件补全边界与新参数补全，全部在禁止出站网络下完成

### Stats

- 18.8.7→18.8.8 的 90 个源码／72 个客户端文件逐字不变，609 键／105 严格模板保留；不重复改译。CLI、openPath、SSE 及授权边界不变
- 编译版完成 11 页真实导航、图表三模式、请求抽屉中英与原始 JSON、追踪时间线、窄屏导航、同 origin 重启语言保留、SSE version 2→3 增量、原始与包装服务逐项等价（含身份头/405/403/无 ACAO 的官方实际行为）、单监听器、真正终端 Ctrl+C、父进程消失、wrapper SIGKILL 与私有 preload 回收、非法/占用端口保留官方失败、JSON/summary 等价、默认 opener 一次 URL 且定向回收

### Verification boundary

- 不含 Windows 草稿：18.8.8 精确 check 58 pass／0 fail，410/410、Schema 漂移 0、Commands 85/85／93 标识／0 漂移，冒烟 1804 项变更／3 次切换／0 网络请求
- 新增受管 macOS/Linux 原生发布冒烟（puppeteer-core + 官方 SHA-256 校验资产）覆盖默认安装、doctor、编译版 Settings 探针、自动 URL 受管页面、中英/刷新、单监听器、API 原文、SIGINT 零退出、dry-run 与卸载，成功与人为失败双路径清理已实测；最终提交仍须等待 macOS/Linux CI 与干净 GitHub 冷安装
- 终端驱动两轮人为失误在 Vim 模式下提交测试文字，合成占位密钥 401，未用真实凭据，该两轮不计通过；后续验收全部先核对输入并禁止出站网络

## [18.8.7] - 未发布候选

### Settings

- 官方 OMP 18.8.7，开发依赖 coding-agent／pi-utils 18.8.7，宿主范围 `>=18.8.7 <19`；Settings 410/410，新增 6 项并更新 title.icons、tools.xdev 两项说明及哈希。保留语义、默认值、value、group、动态 getter、保存与恢复
- 配置专用模型压缩阈值无设置 UI；共享 effort／语速选项仅翻译 Settings 显示副本，实际 /effort 参数保持英文

### Commands

- 85 定义／93 名称别名／27 动态回调未变；新增、删除、静态英文、别名及 provider 合同变化为 0。仅更新来源，不重复改译
- 实际裸 /、折叠 skill:／技能数量、plan／loop／effort 实时状态、中英往返与原 Tab／Enter Settings 执行已有编译版证据；静态门禁不替代动态核验

### Stats

- 官方 Stats 90 源码／72 客户端文件逐字未变，保留 609 键／105 严格模板；新共享模型目录与价格规则由官方计算
- 实际 11 页、中英往返／刷新／同 origin 重启、请求抽屉／追踪／图表／窄屏／键盘、双项目、原 API 权限、单官方监听器与 SSE version 2→3／请求 5→6 通过；模型／提供商／工具／路径／正文／错误与 API 数据保留原文

### Verification boundary

- 不含 Windows 草稿的主线 frozen install／check：58 pass／0 fail，Schema 与 Commands 静态漂移 0，410/410、85/85／93 标识；原样 CLI 冒烟由真实官方绝对二进制执行
- 默认及命名 Profile／实际启用 XDG 的稳定逻辑路径、物理包迁移后新进程、无 SHELL 账户 shell、直通／dry-run／卸载通过；source-linked doctor 3 ok／1 warning／0 errors，不冒称 GitHub 冷安装
- 原 BUN_OPTIONS 与用户 preload、空格路径／TMPDIR、官方 Bun 1.4.2、SIGINT、父进程消失、wrapper SIGKILL、非法／占用端口及私有 preload 回收有实际证据
- 早期 TUI 驱动误将计划参数提交为提示，合成占位密钥返回 401；未使用真实凭据、未成功推理，该轮不计验收。后续出站网络拒绝，不把失败轮伪称零模型请求
- 默认 opener 门禁阻塞：无法取得既有浏览器页签身份，未启动无法安全回收的默认自动页面，不发布。适配提交 df1dcea 的 macOS/Linux CI [37954104302](https://github.com/rockythink/omp-settings-zh/actions/runs/37954104302) 成功；隔离 GitHub 冷安装／自动启动器／doctor 4 ok 0 warning 0 error／Stats 中英及刷新／原 JSON／单监听器／退出／dry-run 与卸载均通过（测试专属 opener，不替代默认合同）。本机同 GitHub 来源更新为 18.8.7，doctor 5 ok 0 warning 0 error；Windows PR #1 独立未合并草稿。

## [18.8.4] - 2026-10-08

### Baseline

- 受支持 `omp update` 将真实官方宿主 18.8.0 → 18.8.3 → 18.8.4；未改官方资源或二进制，实际内嵌 Bun 1.4.2。开发依赖 coding-agent／pi-utils 锁定 18.8.4，宿主范围 `>=18.8.4 <19`；npm omp-stats 18.8.4 仅为独立源码线索
- 开始发现 GitHub 安装的插件锁版本 18.6.4 与实际 18.8.0 漂移，按相同 GitHub 来源 force install 修复；不更换来源或其它插件

### Settings

- 404/404，新增 0、原文变化 1：只更新 title.icons 说明和哈希；官方配置新增 task.agentAccountPools 不属于设置 UI。类型、默认值、value、group、凭据标记、7 个动态 getter、保存与可逆恢复不变
- 新官方编译进程实际完成中文搜索、原生图标选项编辑/恢复、同进程 en/zh 往返；`/effort ` 保持原参数英语，不泄漏设置译文

### Commands

- 85/85 定义、93 个标识（8 个别名），新增/删除/英文/别名/冲突/缺译均 0；27 个动态回调及同步/异步/partial/AbortSignal/可选能力接口未变，不重复改译
- 新编译版实际验证裸 `/`、折叠/展开 2 个技能、别名、计划/模型/循环状态、原生 Tab/Enter 接受执行、参数/文件/第三方描述边界及 en/zh 恢复；隔离真实 F8 将 effort high → xhigh，模型 ID/级别/文件名保持原文
- 18.8.4 官方模型解析增加近期使用/modelProviderOrder 偏好；显式 provider/id 真实切换保持。不复制业务逻辑，不冒称多提供商认证歧义已实测

### Stats

- 18.8.0→18.8.4 的 90 个源码／72 个客户端文件无直接变化；保留 609 个英文键和 105 个严格模板，显示白名单及数据排除不放宽
- 真实官方编译版分别验证 11 个导航页、请求抽屉/追踪、图表模式、390px 窄屏与键盘、同 origin 刷新/路由/服务重启偏好、异步 SSE 更新；合成多项目数据与译文键同名的模型/项目/工具/正文/错误保持原文，语言切换 API 数据不变
- 合并既有 --smol／用户 preload，真实 Bun.serve 单监听器/原 URL；TMPDIR 与安装代码路径含空格仍加载，私有目录 0700、文件 0600。原 handler/API/SSE/方法/Host/Origin/CORS/费用确认保持；身份头不当授权，原跨 Host/Origin 允许行为不冒称拦截
- 原官方 `/usr/bin/open` 真实调用 1 次、原 URL 新页 1 个、退出 0；语言按钮与切换可用，按 target 定向关闭。测试专属 opener 的真实转交与默认 opener 合同分开记录
- 隔离默认安装、首次 link 加载、命名 Profile/XDG 稳定逻辑路径与物理迁移、新登录 shell 无 SHELL、doctor、JSON/summary、非 Stats、dry-run 和标准卸载均实测；卸载不依赖动态目录模块。真实 PTY Ctrl+C、wrapper SIGKILL、父进程消失及非法 port 异常均确认服务/私有目录回收

### Verification and release boundaries

- 干净主线候选 frozen install 与 `bun run check`：58 通过、0 失败；Settings UI/Schema 漂移 0，Commands 全量静态门禁 0 漂移，1774 次修改、3 轮 zh/en/恢复。现有本地 smoke-cli 原样临时副本明确传目标官方绝对二进制，退出 0；不将独立 Windows 草稿混入发布
- 正常及人为断言失败清理预检先实测；每阶段记录 page/target、独占浏览器、PID/port/临时路径并先关页后停服。新 shell 的 path_helper 曾绕过专属 opener；立即停自有服务，按精确 origin、新 target/创建时间及保护基线回收该页，后续只限子进程修正 PATH。该失败不算默认 opener 门禁成功
- 早期测试驱动将控制字符当粘贴而误提交提示，占位密钥返回 401；未使用真实凭据、未成功推理。停止该轮，不计通过证据；最终 18.8.4 原生交互改用真按键、严格核验提交缓冲及网络隔离
- 最终提交 macOS/Linux CI、干净 GitHub 安装与所有本轮资源回收是发布前置条件；Windows PR #1 仍独立草稿，旧 18.6.1 证据不代表目标版本支持。升级后须重启 OMP；既有 Agent/Stats 不热注入

## [18.8.0] - 2026-10-08

### Baseline

- 官方 OMP 18.6.3 → 18.8.0；`omp update` 下载超时后，使用官方安装脚本和 SHA-256 校验的原发布资产完成升级，未修改官方二进制内容
- 开发依赖 coding-agent／pi-utils 锁定 18.8.0，支持范围 `>=18.8.0 <19`；官方 omp-stats 18.8.0 独立审阅，运行时仍为实际官方编译版 CLI

### Settings

- 覆盖 404/404，新增 SVG 渲染、文本图表、标题图标与标题生成器 4 项；复核 Advisor 冷却、Codex 提前兑换／到期回收、Claude 额度保留／到期回收、Tern 5 项变化
- 默认值、类型、选项 value、group、凭据标记、保存和可逆恢复不变；新增/英文变化已更新原文哈希，Schema 漂移 0
- 新官方编译进程实际完成中文搜索、原生布尔与枚举编辑、同进程 en/zh 切换和恢复

### Commands

- 85/85 定义、93 个命令名／别名，新增／删除／顺序／别名变化 0；更新 prewalk 的启用／重启／取消一次性模型交接说明
- 27 个动态回调与公共 provider 签名未变；新增裸 `/`／折叠 `/skill:` 同步补全回归，switch 的 effectiveServiceTier 参数保持原 provider 语义
- 新编译版实际验证顶层／别名、模型切换、plan／loop 实时状态、Unicode／ASCII 快捷键、技能数量、第三方说明、参数／文件原文、en/zh 往返与 Tab/Enter 原生执行；不发送模型请求

### Stats

- 官方源码 89→90（客户端 71→72），32 个修改、新增 query-store；复核订阅／取消／304 对象复用、追踪 overlay 与 serviceTier／premiumRequests，609 个英文键和 105 个严格模板未变，不重复改译
- 修复命名 Profile 的启动器入口绑定物理 Bun 缓存：安装阶段复用官方 getPluginsNodeModules，恢复活动 Profile／XDG 下同 realpath 的稳定逻辑包链接；默认和命名 Profile 均经真实新编译进程验证
- 真实官方 CLI＋浏览器验证 11 页、默认中文／English、刷新／路由／同 origin 重启、请求抽屉／追踪、图表、动态 DOM、窄屏及键盘；同名模型／提供商／工具／项目数据、正文、错误、数值和 API 保留
- 多项目 API 与原运行时逐字对照、实时 SSE、304／错误／原权限边界、flags／用户 preload／空格路径、单监听器、异常退出／父进程消失／SIGKILL 清理和 dry-run／标准卸载通过；原跨 Host／Origin 的静态允许行为保持，不冒称额外授权
- 原生 `/stats` 仍为官方入口，同 Agent 目录 API 与独立 CLI 完全一致；两种上下文的真实只读费用估算一致（1 条去重消息、39 字符、568 输入 Token、$0.001824）。费用确认中英文只查看后取消，未点击继续、未进行付费评估或真实账户鉴权

### Verification boundary

- 干净发布候选冻结安装与完整 check：58 pass／0 fail／2181 assertions，Settings 404/404／Schema 0，Commands 85/85／93 标识／漂移 0；三轮可逆冒烟 1774 项、零网络请求
- 首次 PTY 0x03 退出超时未记录终端信号条件，保留该失败，不冒称代码修复；后续直接／启动器及默认／显式 ISIG 四个真实终端场景均记录 VINTR=3、正确前台进程组并正常零退出和清理
- 本机原生 TUI 使用真实 PTY 交互证据；桌面处于锁定状态，未伪称窗口截图。未实测原生 Windows、Tern 专有界面或真实订阅账户窗口；本任务不包含已有独立 Windows 改动
- 只有最终提交 macOS/Linux CI、干净 GitHub 安装／doctor／默认启动器／真实 Stats／标准卸载全部通过才打 tag 和发布；已有进程须重启后加载新代码

## [18.6.7] - 2026-10-06

### Baseline

- 官方 `omp update` 从 18.6.1 升级至 18.6.3，校验发布资产 SHA-256；开发依赖锁定 coding-agent／pi-utils 18.6.3，支持范围 `>=18.6.3 <19`
- Settings 全量 400 项：新增保持思考块展开与 Muse Code 响应存储，更新生成速率、紧凑思考级别、显示器与截图尺寸 5 项说明和原文哈希；保持宿主默认值、条件和 Meta 端提示词／输出存储风险
- Commands 85 条定义／93 个标识、27 个动态回调及补全接口无漂移；Stats 89 个源码文件无漂移，复核后保留未变译文

### Fixed

- Stats Window utilization 图表 tooltip 的普通 series 标签保持原始账户名称，防止 Requests／Other (3) 等译文同名数据误译；仅明确的 Exhausted 注记与 total 固定标签翻译

### Verification boundary

- 独立发布候选 frozen install 与完整 check：56 测试、2100 断言通过；Settings 400/400、Schema 漂移 0；Commands 85/85、93 个标识和原文／别名漂移 0；1751 项显示元数据变更、三轮语言恢复、零设置网络请求
- 新启动官方 macOS OMP 18.6.3：Settings 中文搜索、原生 bool／枚举编辑与恢复、原版语言恢复、新 Muse Code 隐私说明通过；Commands 顶层列表、Tab／Enter 原生执行、models／quit 别名、effort 的 off 字面量和 plan／loop 实时状态、Unicode／ASCII 显示通过，未发送模型请求
- 真实官方 Stats：11 页中英文往返、六个时间范围快捷键、费用拆分、请求／工具抽屉与会话追踪、错误筛选原始数据、390px 语言控件、同址刷新／重启偏好保留通过；官方费用估算与双语确认只查看并取消，未执行评估
- Window utilization 账户名 Requests／Other (3)／请求 在真实官方页面的同构 DOM 边界探针中保持正文与 title，复用节点和语言往返不误译，Exhausted／Total 固定标签仍翻译；实际订阅账户窗口未接入，不以探针冒充实账户验证
- 与未注入官方服务的六类 JSON 逐字节相等；HTML 除单个同源 script 外保持，HEAD／SSE 与原方法／action header 拒绝行为保持；官方身份标记不是授权，未添加跨 Origin／Host 拦截
- 发布候选保持 argv／cwd／已有 BUN_OPTIONS；官方进程单 listener、预加载目录 0700／文件 0600；SIGINT、启动器 SIGKILL、父进程退出和真实非法端口启动失败均退出并清理自有预加载
- 干净含空格／中文 HOME 从 GitHub main 安装 18.6.7，doctor 四项全绿；编译宿主默认加载 400 项中文元数据，稳定包路径、新 shell 的 Stats 中英文／刷新、原 JSON／summary、dry-run 保留与标准卸载通过，恢复官方 OMP 入口且二进制 SHA-256 不变
- 最终发布提交仍须独立通过 macOS／Linux CI 才打标签。工作区已有 Windows 待发布改动不纳入本次提交，未验证原生 Windows；Tern 专有展开思考块条件已核对，未进行 Tern 实界面验证。原生页签／分组／硬编码操作提示、第三方命令／参数／文件说明、未知 Stats 文案与 canvas 保持官方原文


## [18.6.6] - 2026-10-06

### Fixed

- Commands `/effort` 实时状态保留 `off`、`auto`、`minimal` 等官方选择器字面量；仅标签汉化，不把 `off` 误作普通开关状态“关闭”，参数说明、值、排序与执行保持原 provider
- Stats Errors 页选中错误特征后，筛选按钮的可见正文与 `title` tooltip 均保持原始错误数据；译文键同名的错误特征不再被 UI 词典翻译

### Baseline

- `omp update` 前后均为官方 OMP 18.6.1；coding-agent、pi-utils 与独立检查的 omp-stats 最新稳定版均为 18.6.1
- Settings 398 项注册表、原文哈希、选项和动态 getter 无漂移；Commands 85 条定义、93 个命令名/别名、27 个动态回调及公共补全接口无上游漂移；Stats 18.6.1 client/server 与 npm 源码逐文件对应，较 18.6.0 仅包版本变化
- Settings、Commands 与 Stats 译文变化均为 0，不重复改译

### Verified

- 冻结安装和完整门禁：57 测试／2317 断言通过；Settings 398/398、Schema 漂移 0，Commands 85/85、93 个命令名/别名及新增/删除/原文漂移 0；1747 项显示元数据变更、三轮中英文恢复、零设置网络请求
- 新启动官方 18.6.1 编译版：顶层中文补全、`effort` 的 `off` 原值及英文往返、Tab/Enter 执行原生 `/settings`、中文搜索和隔离枚举编辑通过；未发送模型请求
- 实际官方 Stats：两项目两请求覆盖十一导航页、请求抽屉、追踪时间线/canvas、键盘路由、390px 窄屏、中文/English、刷新与同 origin 重启；错误特征 `Requests` 的正文与 tooltip 在双语下均保持原文，API 响应不变
- 新 shell PATH 入口运行实际官方 CLI，原 host/port 仅一个监听器；已有用户 preload 与插件 preload 同时生效，TMPDIR 含空格时使用安全私有路径；JSON/summary/非 Stats 直通，Ctrl+C 返回 0 并清理临时目录
- 原静态跨 Origin/Host 允许与无 CORS 保持，judge GET 为 405、无操作头 POST 为 403；没有发送付费评估请求或点击费用确认
- 干净 HOME 从 GitHub main 安装 18.6.6，plugin doctor 全绿；新 shell 启动器、Stats 中英文切换、dry-run 不删除、标准卸载移除插件与自有 PATH 启动器并恢复官方 OMP 入口通过

## [18.6.5] - 2026-10-05

### Fixed

- Settings 静态选项只挂载描述符保留的显示副本，隔离官方思考元数据；原生选项保持中文，`/effort ` 参数说明始终保留官方英文，不改变选项 value、顺序、保存和补全执行
- 撤销先恢复自有选项字段，再在没有后续外部修改时恢复原数组；保留外部新增属性、替换/追加成员和文案编辑
- 官方 update 透传前将已记录官方二进制目录放在 PATH 最前，避免上游按 PATH 选择更新目标时覆盖受管启动器；不修改官方下载和校验逻辑

### Baseline

- 实际官方 OMP 从 18.6.0 更新到 18.6.1；coding-agent、pi-utils 与独立检查的 Stats 最新稳定版均为 18.6.1。开发依赖和锁文件对齐，兼容下限为 18.6.1；插件编号不代表同号宿主
- Settings 注册表、原文哈希、选项和动态 getter 无漂移；Commands 85 条定义、93 个命令名/别名与动态说明模板无变化，上游仅调整 switch 参数候选筛选/排序，原 provider 透传
- 官方 Stats client/server 源码相对 18.6.0 无差异（仅包版本变化）；复核后保留既有译文、DOM 白名单和数据排除，不新增固定 npm 运行时
- 设置/命令/Stats 译文变化均为 0，不重复改译

### Verified

- 冻结安装和完整门禁：57 测试／2310 断言通过；Settings 398/398、Schema 漂移 0，Commands 85/85、93 个命令名/别名及新增/删除/原文漂移 0；1747 项显示元数据变更、三轮中英文恢复、零设置网络请求
- 新启动官方 18.6.1 编译版：中文搜索、原生枚举编辑与恢复、中文选项和英文参数隔离，同进程语言往返，八个别名、第三方/技能/文件说明边界、Tab/Enter 接受补全并执行原生设置；plan/loop 状态往返、effort 实时变更、Unicode/ASCII 键位与 Shift+Tab 切换通过，未发送模型请求
- 实际官方 Stats：十一导航页中英文及刷新/同 origin 重启，异步 Request/Span 抽屉、追踪/图表模式、390px 和键盘通过；两项目四请求、费用 0.068，裸官方与包装 API 相同，模型/提供商/工具/路径/正文/错误和数值保持原文
- 新 shell 默认 PATH 入口运行实际官方 CLI；仅原端口一个监听器，BUN_OPTIONS 中已有 --smol/用户 preload 均保留且在编译版生效；TMPDIR 含空格时使用安全私有预加载目录，目录/文件权限 700/600
- SIGINT 返回 0、启动器 SIGKILL、父进程消失均清理自有监听器/预加载目录；JSON/summary/非 Stats 直通、显式 host/port 和官方错误保持
- API/SSE、原方法/操作头拒绝、静态跨 Origin/Host 允许行为和无 CORS 保持；没有运行付费评估。真实账户订阅数据、非空 Gain/子代理链和费用确认成功路径未实测，不宣称全量汉化


## [18.6.4] - 2026-10-04

### Fixed

- Stats 外部写入与上次中文显示相同的真实数据时，整批文本／属性来源先失效，避免切回 English 时把真实“请求”误恢复为 Requests
- Stats 表头复用后重新判定现有单元格的 UI／数据身份；保留模型、提供商、工具、项目名、路径、正文、错误、数值与 API 原文
- 补齐追踪 Minimap 固定无障碍标签、类型徽标、错误标记，以及 React 拆分的分页／范围／耗时固定片段；未知文案与 canvas 像素继续保留英文
- Commands 静态门禁仅允许 switch／loop 的已知键位变化，周围原文仍须匹配，其余命令严格比对；运行时 effort 继续保留宿主真实键位
- 修复无 SHELL／USER／LOGNAME 环境中 Bun 报告 unknown 账户名时的默认安装失败：macOS 按真实 UID 读取账户名及登录 shell，不查询系统 unknown 账户，也不猜测 shell

### Baseline

- 官方 OMP 更新前后均为 18.6.0；coding-agent、pi-utils 与独立检查的 Stats 最新稳定版均为 18.6.0，开发依赖与锁文件不需版本升级
- Settings 398/398、Schema 漂移 0，设置译文变化 0；Commands 85/85、93 个命令名／别名及静态原文漂移 0，未重复改译既有说明
- 实际官方编译版已取证中英文往返、loop／plan 状态往返、八个别名、第三方／技能／参数／文件边界及 Tab／Enter 执行原生设置；没有发送模型请求

### Verified

- 完整本地门禁：52 测试／2234 断言通过，设置及命令覆盖完整、漂移 0；1595 项显示元数据、三轮中英文恢复、零设置网络请求
- Stats 同值中文外部写入／重复属性写入及显示身份变化的浏览器 DOM 回归通过；这是 DOM 合同证据，不代表所有官方 React 状态分支均已实测
- 实际官方 Stats 编译版：十一导航页中英文往返、刷新／同 origin 重启、Request／Span 抽屉、追踪三种模式与图表模式、390px 窄屏和键盘操作通过；两项目 140 请求，recent／overview／errors／models／providers／tools API 响应切换前后逐字不变，仅官方一个监听器
- 原 API／SSE、拒绝／错误、静态跨 Origin／Host 允许行为与无 CORS 保留；现有 BUN_OPTIONS 预加载、空格临时／安装路径及退出清理通过。未触发付费评估；未配置 judge 模型时费用估算原始错误保留，不宣称已覆盖成功估价后的确认

## [18.6.3] - 2026-10-04

### Added

- 汉化 OMP 18.6.0 的 85 个内置斜杠命令及别名的顶层补全说明、实时状态与技能数量，跟随 `/settings-language zh|en`
- 通过官方公共补全包装接口适配同步、异步和 partial 结果；命令名、参数提示、值、排序与原 provider 的补全插入行为保持不变，第三方说明和参数／文件补全保持原样
- 保留 `switch` / `loop` / `effort` 的宿主动态快捷键；未匹配原文安全回退
- 新增 `bun run commands:check` 并纳入完整门禁，检测全量内置命令新增/删除、译文缺失、原文/别名漂移与标识冲突；复用显示层的动态键位原文匹配规则
- 现有 Orca 任务扩展为 Settings + Commands + Stats 三部分独立审查、真实交互门禁与报告；保留每日 23:00 Asia/Shanghai、原工作区及既有授权，未立即运行任务

### Verified

- 官方 OMP 18.6.0 编译版：中文 `/` 列表、中英文往返、模型 ID 保留、动态键位模板修复后的 `/switch`、`/loop` 与 `/effort`、Tab 插入和原生 `/settings` 打开通过；未发送模型请求
- 真实宿主源码补全：85 个内置命令说明全部汉化，命令值和排序不变；回归覆盖动态状态、语言恢复、别名、参数与第三方边界和快捷键变化
- 隔离发布快照完整门禁：46 测试 / 1633 断言通过，398/398 设置覆盖，Schema 漂移 0，85/85 内置命令（93 个命令名/别名）覆盖、原文/别名/新增/删除漂移 0；三轮设置中英文恢复通过
- 门禁增量实测：真实宿主源码 85 项顶层补全说明汉化，值/排序、逐项接受补全与英文恢复不变；Orca 保存后的名称/提示词与目标一致，其余配置（含调度）未变

## [18.6.2] - 2026-10-04

### Changed

- Stats 随插件默认安装可撤销 PATH 启动器，无独立启用命令；直接 `omp stats` 运行实际官方 CLI，打开中文 / English 网页，不覆盖原二进制
- 非 Stats、JSON、摘要及帮助透传官方；保留 argv、cwd、Profile、监听参数与 CLI 独立评估上下文
- 移除 `/stats-zh`、旧工作进程、代理与固定 Stats 运行时依赖；Bun 预加载在原服务 HTML 注入同源 JS，保留原 URL 与浏览器打开，仅一个 Stats 监听器
- 原生插件卸载自动撤销自有启动器/PATH，dry-run 保持；安装幂等与所有权保护，并同步数据范围和默认安装维护门禁
- GUI 启动缺失 SHELL 时从真实账户读取登录 shell，避免默认接入失败

### Verified

- 官方 OMP 18.6.0 的正常包安装自动生成启动器，真实默认 `omp stats` 打开中文页，无独立启用步骤
- 两项目合成数据 2 请求 / 8 tokens / $0.03；单服务 Overview API 与原编译版逐字段相同，JSON/summary 的 stdout/stderr/退出码一致，SSE 未结束时即可读取事件
- 新 shell 默认 3847 只有原 Stats 一个监听器；中文/English、刷新/费用路由、同 origin 重启、390px 窄屏与同名数据保护通过；原浏览器只打开原 URL，Ctrl+C 退出 0，标准卸载清理且 dry-run 保持
- 真实编译版验证已有 BUN_OPTIONS flags/preload 共存、空格路径、TERM/HUP/KILL/父进程清理；原静态跨 Origin/Host 200 与无 CORS 保留，未运行付费评估
- 完整检查：34 测试 / 289 断言通过，398/398 设置覆盖，Schema 漂移 0，1595 显示元数据变更 / 三轮可逆切换 / 零网络；同步现有 Orca 每日巡检的单服务门禁，不改计划或既有发布授权

## [18.6.1] - 2026-10-04

### Added

- `/stats-zh` 本地官方 Stats 网页入口与网页内中文 / English 切换按钮；同一服务地址的刷新与路由切换保留语言
- 固定官方 Stats 18.6.0 依赖，回环显示代理透传 API 与 SSE；拒绝跨域、DNS 重绑定与缺少官方操作头的修改请求
- `/stats-zh stop`、主会话关闭与父进程断开的服务清理；数据、原始错误、未知文案和 canvas 文字保持原文

### Changed

- 以插件增量版发布 Stats 入口，宿主与官方 Stats 依赖仍为 18.6.0；不覆盖已发布的 v18.6.0
- 同步设置离线与 Stats 本地服务的产品、安全、翻译和发布边界

### Verified

- 完整检查：23 项测试通过，398/398 设置覆盖，Schema 漂移 0
- 官方编译版与浏览器实测 11 个页面、语言切换/刷新、请求抽屉/追踪、图表模式与窄屏；API 与请求正文切换前后逐字不变
- 验证用户级本地安装、纯生产依赖新安装、含中文空格路径、服务复用/关闭、父进程退出与工作进程信号终止后的清理；未运行付费评估

## [18.6.0] - 2026-10-04

### Changed

- 适配 OMP 18.6.0，同步开发依赖、翻译来源、兼容提示与发布版本
- 复核 398 项设置：原文哈希、设置路径和静态选项无漂移，保留既有译文与 Agent 语义，不重复改译产品名、工具名和技术缩写
- 通过完整自动检查与官方编译版验证：中文搜索、原生设置编辑及同进程中英文切换，兼容层行为保持不变

## [18.5.1] - 2026-10-03

### Added

- 新增 `archive.enabled` 译文：保留 Archive、archive 与 eval，明确提示词历史、最近项目、过往会话和会话回顾的只读浏览语义

### Changed

- 适配 OMP 18.5.1，开发依赖、翻译来源、兼容提示与发布版本同步对齐，翻译覆盖更新为 398/398
- 复核其余 397 项，英文原文哈希和选项值无漂移，不重复改译或改变兼容层行为

## [18.5.0] - 2026-10-03

### Added

- 新增 `advisor.reviewMode`、`advisor.reviewInterval`、`tools.artifactMaxBytes` 和 `task.completionProbe` 设置译文

### Changed

- 适配 OMP 18.5.0，翻译覆盖更新为 397/397
- 同步 Advisor 积压、免打扰步骤、建议上限与目标续接模式的上游语义变化
- 全量复核既有译文，修正输入区、服务层级、Gist 回退、读取摘要、xd://、回应表情、脱敏和缓存保温等语义误译
- 文档改用当前 OMP 支持的 `omp plugin upgrade omp-settings-zh` 更新命令

## [18.4.6] - 2026-10-01

### Added

- `display.subagentLivePreview` 子 Agent 实时预览设置译文
- `ratchet.enabled` Ratchet 功能说明译文

### Changed

- `terminal.showProgress` 说明同步上下文维护期间进度与 Tern 始终开启的行为
- 翻译覆盖更新为 393/393，翻译来源与宿主开发依赖升级至 OMP 18.4.6
- `VERSION` 从原始官方 `pi-utils` 导出读取，不再加载仅为版本号所需的整个 coding-agent SDK；不修改上游源码或吞掉导入异常
- 运行时依赖声明为 `>=18.4.6 <19`；新增版本对齐发布约定，无设置变更仍须通过兼容验证

## [0.2.0] - 2026-10-01

### Added

- `/settings-language` 选择器及 `zh` / `en` 快捷参数，运行中应用或撤销汉化
- 原文快照和属性描述符恢复，主会话关闭清理，子会话不干扰主会话语言
- 保留宿主动态快捷键图标的说明模板与 getter 恢复
- 按宿主平台选择完整翻译数据变体，保留 Apple 词典补全仅在 macOS 可选的上游行为

### Changed

- 宿主基线升级为 OMP 18.4.4，依赖锁定该版本，声明范围改为 `>=18.4.4 <19`
- 设置项翻译覆盖更新为 391/391，新增或复核 90 项，移除 20 项已删除设置译文
- 适配层改为动态加载真实共享设置注册表；模块或导出失效时保留兼容提示，不阻止会话启动
- 语言转换串行执行；真实原生面板与三轮挂载/撤销纳入行为检查

### Removed

- 旧 `SETTINGS_SCHEMA` 和全局派生定义缓存适配路径
- 页签和分组标题汉化：18.4.4 编译版未暴露其共享模块，当前版本保留官方原文与排序

## [0.1.0] - Unreleased

### Added

- OMP Extension 入口，通过 `package.json#omp.extensions` 加载
- OMP 18.0.4 `/settings` 页签、分组、设置、警告和静态选项的简体中文显示元数据
- 基于官方英文原文独立生成的克制译文，保留产品名、工具名、协议和技术缩写
- 宿主结构与主版本兼容预检
- 原子 Mutation Plan、写入后验证、完整回滚和共享元数据冲突检测
- 英文回退、重复应用幂等性和一次性兼容警告
- 翻译覆盖率、选项值漂移和英文原文哈希检查
- OMP 18.0.4 契约测试、初始化冒烟检查和真实 TUI 验证流程
