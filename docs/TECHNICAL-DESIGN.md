# omp-settings-zh 技术设计

- 实现候选为 19.5.1，发布状态以 GitHub tag 和 Release 为准。
- 目标为官方 OMP 19.5.1，外部 Bun 最低 1.4.4。Tern 可选路径未验证。
- 核心约束：不分叉、不重写设置面板、不修改设置语义

## 1. 运行边界

插件继续使用官方 `/settings`。仅覆盖设置项 UI 的 `label`、`description`、`warning` 和静态选项显示文案；不修改路径、类型、默认值、枚举值、条件、凭据标记或保存逻辑。

当前仍保留官方页签、分组标题和操作提示。18.4.4 的真实 TUI 探针曾验证磁盘 UI 模块副本与编译宿主不共享；不得把源码模式中修改副本成功当作编译版兼容，也不扩大已确认的设置项汉化范围。

热插拔范围为汉化效果：运行中挂载中文或恢复原文。原生 Plugin 安装、禁用、卸载及 `/reload-plugins` 不负责卸载当前 Extension；插件不劫持这些命令。

## 2. 宿主适配

`src/host-adapter.ts` 是 Settings 元数据的唯一导入边界。`getHostMetadata()` 异步、动态加载：

- `@oh-my-pi/pi-utils` 的原始 `VERSION`（coding-agent 包根重导出的同一常量）；
- `@oh-my-pi/pi-coding-agent/config/all-settings` 的 `orderedSettings()`。

18.4.6 npm 源码包的完整 SDK 根导入曾因 `createRatchetPrelude` 导出失效而失败。插件无需该 SDK，使用原始版本导出与设置子模块作为真实依赖边界；不修改依赖源码、不捕获后伪造版本，也不把失败检查当作通过。

每个设置由领域模块调用 `config/registry.register()` 注册。适配器按 `setting.id` 建立索引，保存原始 `setting.definition` 引用，不复制 UI、不读取当前配置值。重复 ID 视为宿主错误。
宿主接口同时记录 `process.platform`，使翻译应用与漂移报告使用相同的平台身份。

原生 `config/settings-ui.createSettingsHost()` 每次打开面板从注册表读取 UI；TUI 的 `getAllSettingDefs(entries)` 按 entries 身份缓存派生定义。插件不维护或修改这些缓存，只要求切换后重新打开面板。

## 3. 翻译数据

`LocalePack` 包含 `locale`、`sourceOmpVersion` 和按完整 setting path 索引的 `settings`。静态选项按原始 `value` 匹配。

每条设置保存官方英文元数据的 SHA-256 `sourceHash`。开发检查将页签 ID、分组标识、名称、说明、警告和静态选项一并纳入原文哈希；这里只检测分组移动，不翻译分组。

有平台限定选项的设置可提供 `byPlatform` 完整数据变体，每个变体独立绑定原文哈希和选项译文。`translations/resolve.ts` 按宿主平台返回匹配变体，未指定平台使用基础记录，不复制整个词典。应用和报告复用同一选择逻辑；不能忽略平台外选项或放宽真正的删除/原文变更检查。当前单词补全基础记录面向非 macOS，Darwin 变体包含官方 Apple 词典选项。

动态说明使用纯数据模板：中文 `description` 和官方英文 `descriptionSource` 共享具名占位符（例如 `{escape}`）。应用时保存原始 getter，读取其当前返回值并按英文模板捕获实际键位图标，再插入中文模板。不导入另一份 TUI 键位格式器，不复制宿主按键逻辑。

英文模板无法匹配时保留当前官方说明，避免猜测键位。模板不包含执行代码；普通静态说明没有渲染时查表。

## 4. 应用与撤销

`applyTranslations()`：

1. 检查宿主主版本、注册表、UI 和静态选项结构。
2. 构建完整 Mutation Plan，只定位设置项显示字段。
3. 合并共享对象上的重复写入；译文冲突则停止。
4. 检查属性可写性；动态 getter 必须可配置，冻结对象失败关闭。
5. 保存字段原值和原始属性描述符。
6. 应用并验证每项写入；中途失败则逆序回滚，并报告恢复错误。
7. 成功返回 `restore()`，用于显式撤销和会话关闭清理。

撤销恢复原始 getter 或数据属性，并删除原来不存在的属性。重复撤销不重复写入；另一扩展后续改成不同文案时，不覆盖其编辑。恢复被宿主拒绝时必须明确提示错误，不宣称已经恢复。

静态选项数组可能引用命令补全也读取的思考元数据。仅复制有显示变化的选项（保留原型/属性描述符）并挂载到该设置的 `ui.options`，不改共享原选项。选项字段先逆序恢复；显示数组成员/描述符仍由插件拥有时才恢复原数组，后续外部编辑、属性新增、成员替换或追加均保留。预检仍覆盖数组属性及显示字段可写性，失败关闭。

18.13.1新增`tools.restrictedFolders`和`async.printWake`，睡眠说明改为仅执行轮次保持唤醒；官方Settings新增`restrictedFoldersNotProject`条件，项目级受限列表不得提升全局。翻译仍只覆盖元数据并沿用原生条件/保存，不复制审批、后台唤醒或睡眠实现；8动态getter和选项隔离不变。

18.13.3新增五项UI，复核autoResume在模型恢复失败且禁止回退时不加载旧历史的说明；其余420项/8动态getter不重译。worktreeScope默认repo，rateLimitWalksChain默认false，modeControl关闭后仍可读模式；默认值、values与原生保存不修改。新增无UI的gc.autoCompress不补造面板内容。上游五包最低Bun同步至1.4.4，必须分别验证外部启动器Bun与compiled内嵌Bun。

18.14.0新增prewalk.from/prewalk.into/out.enabled/task.file/extensionRenderers.assistantText五项UI；复核autoGraph的auto选项、mouse扩展自有链接动态说明、gitGuard主checkout与linked worktree边界。574定义/431UI，37域7文件变化，8动态getter仅mouse原文变化；官方autoGraph和openaiLiveSteering默认值变化不由插件复制。registry/all-settings和原生面板合同保持，Settings显示选项仍与effort共享原文隔离。

18.15.0完整注册图579定义/435UI：新增task.perCallModel（enum off/eval/on，默认off）与task.perCallModelAllow（array，默认[]）；复核async.widgets、task.maxEffort及导入service-tier后的tier.openai ultrafast/relay说明，其余430项不重译。37直接域递归59文件，all-settings/registry未变不能替代导入审查；8动态getter、六类控件、JSON编辑、凭据与原生保存边界保持。无UI的judgment.attemptTimeoutMs不补译。项目来源允许列表隐藏，避免提升为全局授权；插件不复制grantAuthority或模型审批。

18.16.0为582定义/438UI，新增btw.inject、composer.predictionAlternatives、hindsight.globalScope，原435项元数据/选项不变；动态getter8→9，新增Tab模板沿用原getter，不自行计算键位。新增composerPredictionsEnabled显示条件仍由原生面板判断；预测候选默认关闭，与单选同一模型请求但可能使用额外输出Token，Hindsight跨项目无标签记忆默认关闭且不覆盖项目隔离约束。注册图92条非纯类型依赖边/48来源独立复核，不改凭据/配置/保存或共享effort显示副本隔离。

18.17.0为602定义/450UI，新增12项、原文变化7项，9动态getter不变；完整非类型相对导入图112边/63来源（含只读提示资源），不只比较all-settings入口。新增Motion/帧率/加载间隔、彩色Markdown、Shell可视化、自动更新、chillax、标准Responses WebSockets、ovnfs、子代理线程、扩展记录块呈现与Spotlight实验；原textVerbosity默认medium→low、edit.mode新增none等语义由官方执行。仅更新显示元数据/哈希，不启用新能力、不改默认值、凭据、protocolDefault、项目授权或保存。设置显示副本与effort原文继续隔离。

18.18.6为604定义/450UI，4项原文变化（lsp.enabled、mnemopi.dbPath、task.eager、tui.mouse），其余446项不重译，9动态getter不变；`gc.strip`/`gc.stripAfterDays`无UI不补译。63文件/112边注册图6份变化已审阅，registry/all-settings合同不变；tui.mouse模板保持{shift}捕获，滚轮不再属Shift语义。

18.18.8为607定义/453UI：官方把`codexResets.autoRedeem`、`claudeResets.autoRedeem`拆为按窗口的同意项（Codex 5h/每周，Claude 5h/每周/Fable），旧值迁移到5h与每周、Fable保持unset，均由官方执行；不确定窗口（仅短429等待）取两窗口中较严格者，无询问界面时unset不再自动消耗。插件新译5项、删除2项旧译文，其余448项不重译，9动态getter不变；registry/all-settings合同不变。

18.19.0为456UI：新增`task.autoParallel`（off/suggest/on，经judge角色解析的原生judge判断顶层提示词能否并行拆分）、`task.steps`（spawn改用有序steps，超过4步时合并到至多4条提示）、`browser.webkit`与`browser.webkitPath`（omp自有WebKit引擎及其ABHost路径）；官方删除`task.file`；`ask.timeout`改为超时提交表单当前值，5项浏览器说明随WebKit引擎调整。新增无UI的`launch.persist`与`systemPromptTemplates`不补译。其余446项不重译；registry/all-settings合同只有注释变化。

18.20.0为615定义/458UI：新增`encourageEdits`（默认true，在系统提示词中要求edit并禁止sed/perl/python编辑）与`find.verifyModel`（片段验证优先选择模型，回退judge，文件名/概要排序仍用judge）；复核工具循环豁免说明中的write分发xd://设备名称。其余455项不重译，新增无UI的`find.hitThreshold`不补译；64文件/114边的非纯类型相对注册导入图中仅tools/settings、session/settings与spotlight/types变化。9个动态getter不变；原生设置分组新增Find，仍保留官方英文。

18.20.2为622定义/462UI：新增`auth.unpausedProviders`（数组，默认[]；重新启用官方暂停的提供商，Google Antigravity唯一选项，新`unpausedProvidersNotProject`条件使项目设置不可配置）、`todo.midRunNudges`（off/capped/backoff，默认capped；capped每12次变更提醒、最多两次，backoff按12×2ⁿ放宽至192）、`commit.enabled`（默认true；commit eval prelude与`/commit`）与`bash.allowedEnvVars`（数组；bash.patterns允许规则可接受的前缀环境变量，原文含执行变量风险警示）。其余458项原文哈希不变；registry新增数组`merge`策略与`pathScoped.itemType`，all-settings新增无UI的辅助模型策略域，均由官方执行。9个动态getter不变。

18.20.3为625定义/465UI：新增`mnemopi.recallRelevance`（auto/on/off，默认off；注入自动召回记忆前由judge角色判断与任务的相关性，auto仅在原生judge后端时过滤）、`mnemopi.embeddingQueryPrefix`（字符串；仅加在召回查询前，供指令微调嵌入模型使用）与`mnemopi.embeddingInputType`（布尔，默认false，带`MNEMOPI_EMBEDDING_INPUT_TYPE`环境回退；随嵌入请求发送query/passage类型）。三项均受`mnemopiActive`条件控制；其余462项原文哈希不变，9个动态getter不变。

18.22.0为629定义/468UI：新增`tui.renderEmbeds`（布尔，默认true；引导Agent以`<img>`/`<iframe>`内嵌图片与网页并加载远程地址）、`disassembler.backend`（auto/ghidra/ida/none，默认auto）、`disassembler.maxOpen`/`idleCloseSec`（取代删除的`ida.maxOpen`/`idleCloseSec`，并按dsm句柄引用淘汰）、`ghidra.installDir`/`python`；删除`ida.enabled`（工具开关改由反汇编器后端决定），`ida.python`/`installDir`保持。本地TTS由Kokoro改为Phonon：`tts.localVoice`/`speech.voice`选项换为12个Phonon音色，`tts.localSpeed`/`speech.speed`换为0.8–1.3六档，`speechgen.enabled`原文同步；官方迁移旧Kokoro音色值，插件只译显示。`worktree.onExit`新增`force`。新增无UI的`task.agentPrewalkAuto`不补译。其余456项原文哈希不变，9个动态getter不变；TUI设置分组新增`Disassembler`、`Ghidra`，分组标题保持官方原文。

18.22.2为632定义/471UI：新增`providers.webKeyless`（布尔，默认true；关闭后web_search与URL读取只用已配置凭据的服务）、`live.endpoint`（字符串；兼容OpenAI Realtime WebRTC的基础URL，官方`validate`只接受http(s)）、`live.apiKey`（字符串，`credential: true`，仅发往该端点）；`live.voice`由enum改为string，9个Codex音色仍作为`ui.options`建议项（选项value/label不变），说明改为允许自定义端点音色。`task.structured`、`browser.relay`/`cmux`/`tern`原文变化改译（子代理默认跳过relay/tern，除非显式`app`；cmux不用于子代理）。其余463项原文哈希不变，9个动态getter不变。

19.0.0为638定义/477UI，9个动态getter不变：新增`providers.cacheWarmingStrategy`（auto/keepalive/compact；刷新不再划算后用压缩衔接长工具调用或任其过期）、`providers.cacheWarmingCompactPercent`（40–80%）与`providers.cacheWarmingCompactTokens`（50K–300K，与百分比取较低者）、`task.crossInstance`（同文件夹其他omp实例读取Agent输出并发送可唤醒消息）、`mcp.evalNamespaces`（MCP服务器作为eval全局对象）、`mcp.builtinTransforms`（跳过被omp自带工具取代的MCP服务器，如Codex node_repl）；`providers.cacheWarming`（Anthropic max_tokens 0预热，其余1 token重放）、`tools.intentTracing`（未设置时仅交互式TUI开启）、`isolation.backend`的auto选项与`ovnfs.path`（`/wt`也用ovnfs检出）、`task.enableLsp`（只控制子代理编辑的LSP格式化/诊断，lsp工具始终可用）原文变化改译。其余466项原文哈希不变。兼容预检主版本由18改为19。

19.1.0为643定义/482UI，9个动态getter不变：官方把`tools.xdev`/`xdevDocs`/`xdevInlineDevices`/`xdevNotices`（`xd://`设备，经read/write操作）改为`tools.commands`/`commandDocs`/`commandInline`/`commandNotices`（以bash命令挂载并提供schema生成的`--help`，无bash的会话保留顶层工具）；新增`pty.notify`（交互式控制台等待时通知）、`edit.magic.model`（magic编辑模式的写入模型，默认smol角色）、`binja.installDir`/`binja.python`（新Binary Ninja后端，TUI分组新增“Binary Ninja”保持英文）、`mcp.shared`（经守护进程共享MCP服务器进程与工具目录）、`mcp.idleStopMinutes`；删除`tui.completeScrollback`；`disassembler.backend`新增`binja`选项（自动模式从不选择）。12项原文变化改译，其中`retry.waitForUsageReset`为动态getter，`descriptionSource`换为新英文模板并保持`{escape}`捕获；其余460项原文哈希不变。registry/settings-ui逐字节不变，all-settings仅新增binja域。

19.1.1为644定义/483UI，9个动态getter不变：新增`todo.backend`（`options: "runtime"`；可选后端由宿主`selector-controller`经新`runtimeOptions`注入设置面板，其中“Native / Keep the todo list in the session only”为宿主硬编码、扩展后端的标签说明来自扩展，均保持原文，插件只翻译注册表中的名称与说明）；官方把`computer.backgroundFallback`（takeover/refuse）改为`computer.takeover`（fallback/foreground/always/refuse，默认fallback），旧`refuse`值由官方`config/settings.ts`迁移，插件删除旧译文并按新原文独立翻译四个选项。其余481项原文哈希不变；registry/all-settings/settings-ui逐字节不变，pi-tui `settings-selector`仅新增`runtimeOptions`与显示净化，`settings-defs`不变。

19.2.0官方重写TUI（pi-tui由475份源码精简为162份，设置面板、补全与键位迁入coding-agent的`ui/`、`autocomplete/`、`config/keybindings`），为647定义/486UI，9个动态getter不变。插件依赖面逐项核对：`orderedSettings()`的`setting.ui`仍为宿主共享引用；新全屏`SettingsWindow`每次打开经`createSettingsHost()`从注册表重建`entries`，`getSettingsForTab`/`getAllSettingDefs`改由`config/settings-defs.ts`提供（原`pi-tui/overlays/settings-defs`），读取的仍是被插件替换的label/description/options，因此不需改写应用逻辑；页签标签与新页首说明（`ui/overlays/settings/pages.ts`，如“Appearance / Theme, composer…”）属硬编码面板文案，保持官方英文。新增`tui.vimShowCommand`、`tui.vimYankToClipboard`、`tui.vimStartMode`，`prewalk.auto`新增`escalate`，6项原文变化改译。官方键位改由`ui/keys/hints.formatKeyHint`按当前主题符号预设渲染（默认unicode：Esc→⎋、Tab→⇥、Shift→⇧），9项getter说明哈希随之变化，既有`descriptionSource`占位模板不变；Ctrl在macOS渲染为`⌃C`、其他平台为`Ctrl+C`，`composer.recallClearedDrafts`用`byPlatform`分别绑定哈希。其余468项原文哈希不变。

19.2.1为648定义/487UI，9个动态getter不变：新增 `bash.reapBackground`（boolean、默认true，RPC模式由官方强制关闭），仅补名称与说明，不复制进程追踪或回收实现。其余486项原文不变。设置窗口新增 `omp.prefs.search` 输入子节点及原生edit事件处理；注册表、settings-ui、settings-defs与选项隔离合同不变，硬编码 `Search settings` 保留英文。

19.3.0 为 659 个定义、499 项 UI、10 个动态说明 getter。`tui.screen` 新增 `{shift}` 模板，`tui.mouse` 补充行内滚动限制。宿主重组注册表的 effect 绑定并新增 `prepaint` 字段，设置面板消费的共享 `ui` 和显示副本合同保持。原生搜索编辑迁用 `segmentGraphemes`。官方负责工具活动显示、全屏选择、渲染及设置保存。

19.4.0 为 662 个定义、502 项 UI、10 个动态说明 getter。`composer.providerIcon` 与 `tui.codeFrame` 默认关闭，`act.enabled` 默认 `auto`。更新 `bash.reapBackground`、`browser.freezeOnTurnEnd` 和 `github.cache.*` 三项缓存说明。注册表、设置宿主与定义消费入口保持，原生搜索编辑与提供商限额控件的运行行为由官方负责。

19.4.1 为 666 个定义、504 项 UI、10 个动态说明 getter。新增 `toolInterceptor.enabled`（默认关闭）和 `ssh.multiplexing`（默认打开），`toolInterceptor.rules` 与 `hindsight.mentalModelMaxTokens` 无 UI。复核 `statusLine.separator`、`tui.titleState`、`tui.motion`、`startup.showSplash`，原生面板继续消费同一注册表。载入配置时官方新增 `validateRaw`，由宿主处理规则及配置验证。

19.4.3 为 686 个定义、518 项 UI、13 个动态说明 getter。新增 15 项 UI，删除 `images.autoResize`，复核 Gemini 循环提醒和改为枚举的 `secrets.enabled`。官方丢弃旧的图像调整设置，保留原图需显式启用 `images.noAutoResize`。新输入确认说明由宿主实时格式化 Ctrl+D、Ctrl+C 和 Esc，按 macOS/Linux 的有效键位保留哈希与占位。三个 LSP 控制新增原生项目来源条件，插件仍只覆写显示元数据。

19.4.9 为 692 个定义、522 项 UI、13 个动态说明 getter。43 个领域入口的非纯类型相对注册图为 107 文件、175 边；新增 5 项 UI，删除 `encourageEdits`，复核两项待办提醒，其余 515 个保留项不重译。注册表、设置宿主和派生定义入口保持；官方枚举菜单新增按 label/value/detail 模糊筛选、匹配项预览和 Esc 取消，保存仍使用原 value。四个既有平台变体继续隔离。`auth.unpausedProviders` 的选项由官方暂停原因按启动日期生成，未来新增风险选项须重新审查，不预译或豁免哈希。

19.4.11 为 696 个定义、525 项 UI、14 个说明 getter。新增 7 项 UI，删除 `async.enabled`、`bash.autoBackground.enabled`、`eval.autoBackground.enabled`、`bash.reapBackground`；复核压缩顺序及 Shake 说明、空闲压缩、打印模式唤醒、批量任务与空闲 TTL 五项。预测超时 getter 返回固定说明，无键位占位。注册表与派生定义不变，原设置宿主新增 `tokenUsageShown` 条件；面板搜索改用 `Bun.stripANSI`。保存、条件、步骤摘要请求、CPU 采样、压缩与后台任务生命周期均由官方处理。

19.5.0 为 697 个定义、526 项 UI、14 个说明 getter。新增 `providers.anthropic.dumpRefusals`、`providers.webSearchProviderChoice`，删除 `relocateForeignReasoning`，仅复核 `edit.mode` 的 sloppy 说明；其余 523 项保留 UI 不重译。44 个领域入口的递归非类型注册图为 111 文件、181 边，新增 plan TOC 和压缩标签依赖；注册表、设置宿主、派生定义及原生窗口保持。官方将编辑默认模式改为 sloppy、缓存保持与空闲压缩默认开启，插件不复制默认值或执行这些功能。四个平台变体和 Settings 选项与 `/effort` 原文隔离保持。

19.5.1 为 698 个定义、526 项 UI、14 个说明 getter。新增无 UI 的 `mnemopi.denseMinCosine` 不补译；仅复核 `providers.maxInFlightRequests` 与 `browser.enabled` 两项说明，其余 524 项不重译。递归非类型注册图仍为 111 文件、181 边。注册表、设置宿主和派生定义保持；原并发上限编辑器新增认证规则上限的提示及验证，均为宿主硬编码，保留英文，不复制认证/队列/保存行为。四个平台变体及 `/effort` 原文隔离不变。

## 5. Extension 生命周期与语言命令

`src/index.ts` 在 `session_start` 的主会话中默认应用中文。宿主模块加载错误在动态调用边界内捕获，转换成兼容性提示，不让入口导入错误阻止会话启动。

`/settings-language` 打开语言选择器；`/settings-language zh` 应用中文，`/settings-language en` 调用撤销。语言转换串行执行，防止重叠请求保存错误的原文快照。当前模式仅保留在该进程中，不写配置；再次启动默认中文。

子会话共享设置注册表，因此不能应用、撤销或改变主会话语言。主会话 `session_shutdown` 先设置终态 `shuttingDown`，再通过既有语言串行链等待英文恢复；排队/新到的中文请求以及等待宿主导入的启动续体不得在关闭后挂载。重复关闭仍可恢复失败重试；子会话关闭不改变终态。插件不注册同名 `settings` 命令。

18.12.6官方可延迟加载已缓存为startup-safe的扩展，晚到扩展会重放session_start；正常提交输入先等待延迟扩展完成。插件不伪造provider/快捷键注册强迫eager加载，也不添加定时等待；冷/暖首帧补全和即时/settings需真实compiled另验。已确定性复现“元数据导入等待→主关闭→导入完成”后遗留中文，修复后描述符恢复，永久回归覆盖关闭终态与迟到请求。

## 内置命令补全显示适配

`src/slash-autocomplete.ts` 使用公共 `context.ui.addAutocompleteProvider(factory)`，主会话仅注册一次，宿主重建补全时重新包装原 provider。中文开关跟随设置应用状态；不导入或修改宿主命令注册表，不注册内置同名命令。

`src/translations/slash-commands.ts`保存OMP18.17.0的89条官方说明/98名称别名；新增unpin，既有88条静态说明、9别名及27动态回调保持。`localizeSlashAutocomplete`按原能力存在性bind新增`trySyncModelMentionCompletion`，避免遮蔽官方模型候选同步刷新/无匹配清除，不翻译模型与effort。原provider、裸/折叠skill、async/partial/AbortSignal、descriptionMatch、viewSession/有效tier/实际键位保持。静态例外仍仅switch/loop；新能力由真实官方provider的源码消费者场景定向验证，不等同compiled UI通过。

显示副本通过 WeakMap 对应原 item，接受补全时交回原 provider，保留对象身份、this、光标与插入行为。其它可选能力按原 provider 的存在性和绑定透传。参数／文件补全、第三方覆盖、技能说明和未知原文不修改；`skill:` 只翻译数量。切回英文直接返回原结果，无共享对象撤销问题。
开发门禁 `scripts/check-slash-commands.ts` 从锁定官方依赖读取 `BUILTIN_SLASH_COMMAND_DEFS`，通过 `scripts/slash-report.ts` 检测新增/删除、空译文、原文/别名漂移和标识冲突；仅 switch／loop 键位例外复用 `staticText`，其它静态原文精确匹配，不因显示层支持 effort 的动态键位而放宽门禁。只在开发脚本导入注册表，不改变插件运行时的宿主边界。动态状态生成逻辑与接口须独立源码审查和真实交互验证。

18.15.0的30个命令文件27份字节不变，仅builtin-modes/builtin-session/helpers/stats-dashboard变化：`/fast ultra`参数说明扩展Codex及relay，必须保持英文；`/jobs full`调用requestJobCaptions，可能发起模型工作，不用于零请求验收；会话`/stats`、`/trace`优先openTernPage beside并断开客户端，失败回退openPath。注册表、动态回调、provider接口、裸/与折叠skill同步路径及原生补全保持。显示层不介入执行、模型选择或页面生命周期。

18.19.0的30个命令文件中4份变化：`/browser`改调`applyBrowserModeChange`、`/session delete`先新建会话再删除文件、`/mcp`移除Smithery子命令及其帮助、补全注释更新；BUILTIN注册表、27动态回调、`pi-tui/autocomplete.ts`与扩展类型均不变，runner仅移除插件未用的`sessionApprovalKeys`。

18.20.0的30个命令文件逐字节不变，89定义/98标识/9别名/27动态回调与扩展类型合同保持。官方`pi-tui/autocomplete.ts`将技能名中段精确命中降到前缀同级900，避免`/job`压过内置`jobs`；插件不复制排序逻辑。真实官方provider源码消费者回归验证裸/、/job、skill折叠、同步/异步、zh/en/zh与原生插入结果一致；compiled TUI未重验。

18.20.2新增`builtin-commit.ts`的`/commit`（90定义/99标识），其handle生成提交提示词，验收不执行。动态说明回调源码不变；`/switch`模型补全每次按键`void rankModels.retryDiscovery?.()`，调用宿主`modelRegistry.retryUnavailableDiscovery()`，`ModelMentionCompletion`的matched新增可选`pending`。插件按原能力bind透传`trySyncModelMentionCompletion`，返回对象（含pending）不复制；回归夹具补上宿主新方法。新增`session_clear`扩展事件不重放session_start，语言状态与provider包装不受影响。

18.20.3删除`seance.ts`与`/seance`（89定义/98标识），插件同步移除该说明。`/copy`改读viewSession、`/marketplace`等待异步选择器均为执行侧变化；动态说明回调、`pi-tui/autocomplete.ts`与扩展类型不变。

18.22.0命令文件仅`builtin-lifecycle.ts`（`/move`无头重定向改调官方`rescopeSessionToCwd`）与`types.ts`注释变化，均属执行侧；89定义/98标识、静态原文、别名、动态说明回调、`pi-tui/autocomplete.ts`与扩展补全类型不变。扩展lifecycle改以`agent_pause`映射非终态`agent_end`，插件不订阅该事件。

18.22.2命令目录仅`helpers/active-oauth-account.ts`变化（用量限额对API-key账户按凭据行id归属），属执行侧；89定义/98标识、静态原文、别名、动态说明回调、`pi-tui/autocomplete.ts`与extensibility目录不变。`^`模型提及新增末尾标点剥离，不属斜杠补全。

19.0.0命令目录仅`builtin-completions.ts`（导入路径移动）与`builtin-lifecycle.ts`（`/handoff`改为`/compact handoff`后台压缩，`session.handoff`改由`compact(focus,{mode:"handoff"})`）变化；`/handoff`静态说明随之改译。`builtin-registry.ts`（27动态回调）逐字节不变，extensibility的runner/types、interactive-mode与`pi-tui/autocomplete.ts`的变化均不涉及补全provider接口（types仅新增表单`onAbandon`、`CompactOptions.signal`与缓存保温类型导出；autocomplete仅注释）。

19.0.1命令目录仅`builtin-collaboration.ts`变化（`/copy local`先创建并复制会话`local://`目录，用法提示同步），属执行侧；`builtin-registry.ts`、`pi-tui/autocomplete.ts`不变，extensibility types仅plan review注释与模型`snapcompactShape`字段。

19.1.0命令目录仅`builtin-lifecycle.ts`（压缩取消改用`isInterruptReason`）、`builtin-session.ts`（`/jobs`简要行用`jobDisplayLabel`、`/tools`列出工具命令名而非`xd://`）与`helpers/mcp.ts`（live连接、重新授权提示）变化，均属执行侧；`builtin-registry.ts`与`pi-tui/autocomplete.ts`逐字节不变。extensibility types新增`parentToolCallId`与provider接管字段，`pi-tui/components/editor.ts`新增`coveringRows()`渲染计数与Vim反向查找边界修复，不涉及`addAutocompleteProvider`或补全项结构。

19.1.1命令目录仅`builtin-lifecycle.ts`（`/wt`创建后执行工作树`post-checkout` Hook并输出警告）与`builtin-modes.ts`（`/computer`状态行字段改为`takeover=`）变化，均属执行侧；`builtin-registry.ts`、`pi-tui/autocomplete.ts`逐字节不变。extensibility types新增`registerTodoBackend`/`TodoBackendDefinition`，wrapper把仅含会话工具命令的bash行交回原生工具，startup-deferral缓存前缀v2→v3（扩展首次重新判定是否可延迟、选中的待办后端所属扩展保持eager）；插件不注册待办后端，补全provider接口与项结构不变。

19.2.0命令目录中只有`builtin-session.ts`的`/branch`说明（“…in a new session, keeping this one unchanged”）属补全原文变化，已改译；其余为导入路径迁移（`AutocompleteItem`、`jobDisplayLabel`、`SlashCommandIconName`等由pi-tui迁入coding-agent）与`/collab`浏览器链接等执行侧变化。`builtin-registry.ts`只改导入与`runtime.ctx.composer`。补全provider与项结构迁到coding-agent`autocomplete/autocomplete.ts`，`AutocompleteProvider`的`getSuggestions(signal,onPartial)`、`applyCompletion`、`trySyncSlashCompletion`等可选能力及`AutocompleteItem`字段不变；`addAutocompleteProvider(factory)`仍由`interactive-mode`按注册顺序包装，新composer（`ui/composer/autocomplete.ts`）通过同名方法消费，同步结果亦可直接返回。折叠`skill:`行仍为“N skill(s)”。`effort`/`switch`/`loop`的键位getter源码不变，但默认主题由ASCII拼写改为符号（`⇧⇥`/`⌥P`/`⎋`）；显示层`staticText`按键位占位捕获，静态门禁固定ASCII预设后`effort`逐字匹配。

19.2.1的注册表、动态回调、`builtin-completions.ts`、`autocomplete/autocomplete.ts`及扩展provider接口逐字节不变；命令侧主要把 `errorMessage` 移至pi-utils，`/wt`创建时新增session归属，均不涉及补全说明或原生插入。interactive-mode的显示设置同步与图像能力变化不改变 `addAutocompleteProvider` 包装链。有效服务层级仍由官方 `effectiveServiceTier(model)` 读取。

19.3.0 为 90 个定义、99 个标识、9 个别名和 25 个动态说明。`/fast` 与 `/computer` 的状态由官方移至 `/session info`，顶层补全采用静态说明。`/switch` 仍按原 provider 的有效服务层级排序，官方服务层级扩展到 Devin。公开工厂类型和裸 `/`、折叠 `/skill:` 的同步接口保持。实际传入工厂的 `PromptActionAutocompleteProvider` 增加四个 Composer 可选能力，包装器在存在时保留 `warmMentions`、`trySyncMentionCompletion`、`getMentionSuggestions`、`applyMentionCompletion` 的宿主绑定及原结果。统一提及流的候选、部分结果、取消、范围锁定与 effort 插入沿用原生实现。

19.4.0 为 91 个定义、100 个标识、9 个别名和 26 个动态说明。新增 `/schedule`，由宿主读取待发送提示词数量。有待发送提示词时译出 `Scheduled: N`，队列为空时显示静态说明，正文和参数保持原文。官方共用 `/model` 和 `/switch` 的状态回调，继续从 `viewSession` 读取模型，`/switch` 候选依旧按有效服务层级处理。子命令与提及源调整由原生补全处理，插件继续透传同步、异步、部分结果、取消和可选能力。

19.4.1 保持 91 个定义、100 个标识、9 个别名及 26 个动态回调。统一提及引擎的异步阶段复用同一输入和锁的同步结果，复用期间保留部分回调、取消和原生接受能力。主题键位格式化读取有效的 glyph 覆盖。非空 glyph 由现有占位捕获，空白键位提示沿用官方原文。源码与编译版静态检查均固定官方 ASCII 主题，保留原漂移判定。

19.4.3 为 93 个定义、102 个标识、9 个别名、27 个动态回调。新增 `/sampling`、`/secrets`，`/switch` 的说明新增 `:speed`。官方新增 `/fast`、`/ultrafast` 开关状态，`/slow` 回到静态说明。`/model`、`/models` 和 `/switch` 的模型参数进入统一提及菜单，`@role` 继续由原生参数补全。参数菜单沿用官方候选顺序、effort 和速度，裸 `/switch` 打开的原生选择器从会话读取有效服务层级。插件透传同步、异步、部分结果及接受操作。`@s:` 的缓存失效由宿主直接调用原 provider，包装器不读取密钥信息。

19.4.9 保持 93 个定义，新增 `/move` 的 `/cd` 别名，共 103 个标识、10 个别名。`/loop` 新增一次性引导和替换提示词说明，`/branch` 改为原路径保留为分支，随原文更新译文。27 个动态回调、注册物化、同步裸 `/`、折叠技能、异步部分结果、取消和统一提及接口保持。官方模型排名改为 frecency，插件继续交给原 provider，不复制排序；debug 工具和 secrets 数字参数提示保留英文。

19.4.11 新增 `/perf`，共 94 个定义、104 个标识、10 个别名，27 个动态回调保持。`/compact` 新增 spotlight/shake/smolscan 参数，其候选与提示按官方 Spotlight 可用性动态变化；`/resume` 新增 `@agy` 提示。同步裸 `/`、折叠技能、异步部分结果、取消及可选提及接口保持，插件不翻译参数或复制筛选。统一提及的跨项目 peer 搜索交回原 provider。

19.5.0 保持 94 个定义、104 个标识、10 个别名和 27 个动态回调，仅 `/handoff` 静态说明新增本地 brief 并改译。官方新增 23 个草稿内命令动作及有限参数选择；包装器在原 provider 存在时透传 `trySyncMidPromptSlashCompletion`，保留 `inlineAction` 接受模式、原回调、原条目身份及周围草稿。参数、模型和技能候选不翻译，执行仍由原 Composer/provider 决定。effort 的显示层动态键位捕获不变，不扩大静态门禁的 switch/loop 例外。

19.5.1 的 94 个命令、104 个标识、10 个别名、27 个动态回调保持；100 份补全相关源码、15 份主题文件和 8 个服务层级函数逐字节相同。11 项可选能力及同步、异步、partial、取消、草稿内接受路径保持。计划批准后的模型恢复和 Esc 修复由宿主执行，插件不复制。

## Stats Web 显示适配

- `src/index.ts` 异步 ExtensionFactory 默认等待 `installLauncher()`：官方 GitHub/npm 安装验证会 await factory，每次扩展加载也幂等维护。无 Stats 启用命令；本地 link 在首次扩展加载时自动接入。
- `src/cli/install.ts` 在独立目录生成启动器、私有安装状态与可撤销的 zsh/Bash PATH 块。记录实际写出的 wrapper，以允许未来代码升级但拒绝覆盖用户改动；稳定的逻辑包路径不绑定 Git 缓存。无 SHELL 时读取账户登录 shell；macOS 的 Bun 在 USER／LOGNAME 缺失时会报告 unknown 名称，此时用 id 按真实 UID 解析后查询 dscl，Linux 按 UID 查询 getent，不猜测 shell。非 Stats、JSON、摘要和帮助直接 exec 原 OMP；只有本插件的原生 uninstall 经 main 预检所有权、执行原命令并清理自己的 PATH，dry-run 不清理。
- 安装阶段动态导入官方 `pi-utils.getPluginsNodeModules()`，与官方插件管理器使用同一活动 Profile／XDG 目录解析，恢复稳定 package link；只有该路径 realpath 与当前模块一致才使用，不复制目录业务逻辑。卸载阶段不加载此依赖。
- 官方 `update` 与后台 `update.auto` worker 都按 PATH 中第一个 `omp` 选择替换目标，后者继承发起进程的 PATH。启动器在 exec 官方二进制前，按“该目录下的 `omp` 与启动器为同一文件”（`-ef`）从 PATH 移除自身目录，覆盖 `//`、尾斜杠与符号链接写法；显式 `update` 另将已记录官方目录置前。扩展工厂在首个 await 前同步移除同一目录（规范化路径或 dev/ino 相同），覆盖 Orca 等以绝对路径直接启动官方二进制的会话。插件扩展满足官方延后绑定条件，延迟加载与 `runAutoUpdate` 并发，故进程内移除只是尽力而为，不伪造快捷键强制 eager。若启动器仍被替换为原生可执行文件（ELF/Mach-O 魔数、≥64KiB、当前用户、有安装状态），下次安装/加载先 unlink 再写回启动器（不改写可能正在运行的 inode），卸载同样移除；原始 OMP 不改动，主会话提示一次。会话子进程中的 `omp` 因此解析为官方二进制（rc 重新加入 PATH 块的 shell 除外）。不得将受管 wrapper 作为官方更新目标。
- `main.ts` / `run.ts` 运行实际官方 `omp stats`，不导入固定 Stats 包。Web 预先构建 browser.ts 并生成私有 CJS，以合并的 `BUN_OPTIONS --preload` 加载；原 argv、cwd、Profile、stdio、port/host、官方打开策略和独立 judge 保持。没有额外代理、打开器替换或第二个 URL；信号与守护清理子进程和临时文件。18.15.0官方CLI优先Tern over，失败才用原系统opener；现有3秒强制终止与Tern5秒关闭时限的交错仅是源码推断，未动态复现，不据此修改run.ts。
- `src/stats/preload.ts` 生成自包含启动 Hook，包装 `Bun.serve(options.fetch)`，先执行原 handler；只有成功 HTML 且有官方 Stats 身份标记才注入 `/__omp-settings-zh.js`，同一监听器提供脚本。非 Stats 服务、API/SSE、拒绝/错误、方法、Host/Origin 与 CORS 行为保持。身份头不是授权；修改后的 HTML/脚本 no-store，不保留失效长度或 ETag。Bun 不可靠解析预加载的引号/空格路径，使用安全字符的私有临时路径；不改用户其它预加载参数。
- `browser.ts` 使用官方 DOM 类白名单与数据区域排除规则，译文来自 translations.ts；只修改文本节点和显示属性。WeakMap 记录原文，MutationObserver 跟随异步渲染/节点复用，切回 English 恢复。自有写入在 observer 断开期间完成；`mutations.ts` 在处理外部整批写入前失效对应来源，即使真实数据与上次中文显示相同也不恢复旧英文。表头变化重扫整表，stat 标签／chart 模式变化重扫其邻接区域；追踪 Minimap 仅翻译固定 aria-label，canvas 像素不改。
- localStorage key 为 `omp-settings-zh.stats.language`，首次默认中文；同 origin 跨刷新、路由和服务重启保留，地址改变则使用新 origin 的偏好。未知文案、API 原文、数据标识、错误与 canvas 保留。
- `/settings-language` 与网页语言独立；会话 `/stats` 保留官方行为。同数据目录下 `/stats` 与 `omp stats` 均扫描多个项目和会话，区别在独立 CLI 与会话绑定的 judge / 费用上下文，不是统计范围。
- 18.8.0 独立源码审查：query-store 及 useSyncExternalStore 替换全局重绘，最后等待者离开时取消请求，ETag 304 复用对象；追踪 canvas 新增空的 aria-hidden hover／selection overlay，既有 UI 类名、文字与数据身份不变。服务新增 serviceTier／premiumRequests 聚合及 trace 指纹缓存，原官方 API／SSE 原样复用，不在插件复制计算。
- 18.8.7 独立审查：相对 18.8.4 的 Stats 90 个源码、72 个客户端文件逐字不变，609 个键与 105 个严格模板保留。官方共享目录新增两个 CoralBricks 模型，共同 bundled cost 不变，但 Cursor／Copilot Haiku 5.5 价格兼容规则有变化；不复制计算。真实编译 CLI 的全页、API／SSE、数据边界、单监听器及生命周期须另验，源码相同不代表发布通过。
- 18.8.8 独立审查：相对 18.8.7 Stats 源码与客户端逐字不变；npm 与 GitHub 标签相互一致。官方共享目录新增 connectionBoundNativeHistory 兼容字段，formatDuration 边界取整与 Devin/Cursor 默认模型解析变化由官方运行时计算；显示层不复制。真实编译 CLI 的全页、API／SSE、数据边界、单监听器及生命周期须另验，源码相同不代表发布通过。
- 18.9.1 独立审查：既有 72 个客户端文件逐字未变，新增 favicon；frustration 的问题改从官方 prompts/judge/frustration.json 读取，原问题与开销常量不变。609 键/105 严格模板、UI 白名单、数据排除及异步节点复用处理保持。真实编译 Bun 1.4.3 的原与包装服务逐项比较：静态 POST/跨 Host/Origin 允许，OPTIONS 200 无 CORS 授权；judge 方法与操作头拒绝、原 API/SSE 不变，身份头不作为授权。
- 18.10.2 独立审查：全部92个Stats源码/73个客户端文件相对18.9.1逐字未变，609键/105模板保持。
- 18.10.3 独立审查：全部92源码/73客户端相对18.10.2逐字未变；stats-cli/openPath/utils及Bun调用合同也未变。真实编译Bun1.4.3单原监听器提供同源脚本，语言/11页/抽屉/追踪/图表/异步数据/窄屏/键盘与同origin重启另验；同名UI键的数据保持原文，不复制计算或放宽静态权限。
- 18.11.0 独立审查：全部 73 个客户端文件逐字未变，92 个 Stats 源码中 6 个服务端文件变化：recurring tariff 与 dated rate card 定价、Frustration 有效费率、初始扫描及 watcher 排除 `.omp-gc-compress-*`、Codex positional quota slot 按 family/windowLabel 分组，以及共享类型注释。原计算由官方编译版执行，不复制业务；609 键/105 模板保持。实际 API 验证 7d 跨账户合并、5h/Spark 隔离、无 windowLabel 保留 raw ID，常规会话 SSE 更新且压缩暂存不计入。
- 18.11.1 独立审查：179 个 Stats 包文件仅 package.json 不同，92 源码/73 客户端逐字不变。实际编译版发现负百分比 saved 文案未匹配，严格模板允许负号且保持符号/数值不变，609 键/105 模板数量不变；未知及数据区边界不放宽。实际 11 页、请求/Span、费用估算取消、6→7 异步渲染和同 origin 重启另验。
- 18.11.3独立审查：相对18.11.1的179包文件仅package.json变化，92源码/73客户端、stats-cli与openPath逐字不变。609键/105模板及浏览器白名单/数据排除/React整批来源失效保持，不重复改译。目标编译版另验11路由、抽屉/追踪/图表/窄屏/键盘、双项目异步4→5、原/包装HTTP/SSE与进程生命周期；原静态跨Host/Origin允许不冒称拦截。
- 18.12.1独立审查：179包文件中仅package.json、CHANGELOG、db.ts、trace.ts变化；73客户端、stats-cli与openPath不变。db与trace共享pricingPeerFor的价格peer规则，不能用客户端未变推断服务计算未变。插件不复制或修正官方费用计算；原/包装API逐值比较及价格边界观察独立记录。
- 18.12.2独立审查：Stats92源码/73客户端、stats-cli/openPath/服务handler均与18.12.1逐字不变，npm179文件仅package.json变化。官方catalog新增171/删除6行、1232既有行变化，376行cost对象变化含浮点表示差异；默认judge更新为固定版本。实际compiled的11API/4完整trace/16请求详情逐值等价与自然SSE16→17另验，插件不复制定价。网页跨Eval回调工具失败改用测试驱动纯URL队列，不改产品opener。
- 18.12.3独立审查：179个Stats包文件仅package.json版本与官方依赖变化，92源码/73客户端、stats-cli/openPath及handler均与18.12.2逐字不变。utils的路径归一化新增可选throughMissing，默认行为不变，Stats未调用；609键/105模板和browser/mutations保持。固定官方tag的7个关键运行入口与npm逐字一致；实际compiled验证仍不可省略。
- 18.12.5独立审查：Stats179包文件仅package.json变化，92源码/73客户端保持；Stats CLI、openPath、handler/API/SSE合同不变。utils抽取test-runtime与测试日志目录，不改变普通Profile/XDG/Bun启动。实际compiled十一页、双项目16→17自然SSE/React、真实heartbeat、31/34份完整API对照、12项HTTP边界、真实PTY与SIGKILL/父消失清理独立实测；测试opener转交不是默认opener验收。
- 18.12.6独立审查：179包文件仅package.json变化，92源码/73客户端保持，23份固定commit/npm运行边界来源逐字相同。catalog5900→5901模型、3增2删、保留模型价格不变；Codex持久缓存轴由官方处理，不复制计算。真实compiled十一页双语、请求/工具追踪、图表/390px/键盘、同origin重启、自然17→18更新与heartbeat、37份完整API/12项HTTP对照、PTY及崩溃清理另验；解锁后的独立run已补验真实默认/usr/bin/open的原始URL/次数、单监听器、语言刷新及正常/故意断言失败回收。
- 18.13.1独立审查：179包文件仅package.json变化，92源码/73客户端保持，118份固定commit/npm来源逐字相同。23运行边界中5份变化不改变既有Stats/openPath调用；catalog5948模型的价格仍由官方计算。真实Bun1.4.4的单原监听器与已有flags/preload合并、十一页双语/抽屉/工具Span/图表/390px/键盘、同origin重启及自然16→17更新、34/36份完整API对照实测；默认opener锁屏门禁单独阻塞，不拿受管URL转交替代。
- 18.13.3独立审查：179包文件仅package.json/CHANGELOG变化，92源码/73客户端逐字节不变；92份Stats源码及26运行边界与官方固定commit一致。最低外部Bun升至1.4.4，utils postmortem新增可延长cleanup与SIGTERM恢复提示、TUI退出DA1 drain独立验收，不用旧退出时限或尾字节假设。真实compiled十一页双语/请求与工具Span/三图表/390px与键盘、English刷新和同origin重启、自然16→17更新、36份完整API与原版逐值一致及15秒SSE心跳实测；真实默认opener仍因实时控制确认未获回应单独阻塞。catalog5948→5947、保留模型cost对象无变化，计算归官方。
- 18.13.3首次摄取未过项：原版/包装真实compiled的CDP均记录SSE版本1→2先于首次overview旧结果0完成；18秒后UI0/API16。官方query.ts的run在同键in-flight时返回，版本effect不因旧响应结束重跑，可能错过本次失效；这是官方客户端的查询/实时交错，不由插件重写、轮询或强制刷新规避。源码相同与已有数据/自然后续更新通过均不能证明冷启动门禁通过。
- 18.14.0独立审查：94源码/74客户端，12既有源码变化与2新增，其中客户端5改1增；新增Search spans/Filter/追踪空态三键，612键/105严格模板，仅新增搜索aria-label与追踪空态的对应DOM入口。server/port-conflict变更启动与端口争用处理，探针500→3000ms；未确认/无响应/无法停止的holder不擅杀，fallback临时端口，缓存requested/bound两键复用原listener。原handler/API/SSE及live摄取不变；trace离线snapshot共享组装及ETag版本3→4、parser/db变化仍归官方。query/query-store及客户端/服务live源码与18.13.3逐字相同，首次摄取失效丢失机制未修复，不重跑旧失败求确认、也不在插件强刷/轮询规避。完整网页/API/SSE/生命周期与单监听器仍各自实测，不借源码相同代证。
- 18.14.1独立审查：94份Stats源码（含74客户端）与18.14.0逐字节一致；stats-cli/openPath/commands stats保持，612键/105模板及DOM/数据边界不改。utils仅新增非获取式锁探测，plugin manager的变更不改变getPluginsNodeModules稳定目录及标准卸载边界。固定官方Git树的blob身份与npm全部1830份coding-agent、127份utils、94份Stats、440份TUI源码匹配，4个HTML源由package.files排除。query/query-store/live机制未修，原官方冷摄取门禁仍阻塞；真实编译版单监听器、原/包装API/HTTP/SSE、多页双语、抽屉/追踪/图表及资源回收另验。
- 18.15.0独立审查：97源码/77客户端，既有10改、新增CloseButton/keys/react-css类型；页面路由、10个route及追踪实现字节不变。新增关闭tooltip，613键/105模板；Card/Drawer/Stat/TranscriptList仅去CSS类型断言，不新增白名单或数据排除。browser/mutations/preload保持。
- 官方新增GET/POST `/api/close`：closable布尔、非GET/POST405、缺/错操作头403、无handler404、调用handler后202；身份头不能替代`X-Omp-Stats-Action:1`。parser排除synthetic且未执行的工具错误，db回填v2→v3，计算仍归官方。query/query-store/live逐字节未修，冷摄取门禁保持。
- Tern只认`TERN_PANE_SOCKET`+数字`TERN_PANE`，不读`PI_BROWSER_TERN`或`browser.tern`；测试opener bridge不能拦截Tern。CLI over管理关闭，会话beside成功后断开且页面归用户；两者不得混用回收规则。源码推断的注册窗口、迟到block及3秒wrapper/5秒close差异不是复现，不添加产品shim。真实compiled页面、API、信号130与block回收另验。
- 18.16.0：97源码/77客户端仅query.ts与SpanDrawer.tsx变化，服务端、DOM、导航与文案保持，613键/105模板不改。query成功结算时重检最新live版本并沿用原节流；官方#17758已进入固定tag和checksum匹配编译制品，原/包装分别确认HOME/.omp/stats.db不存在后真实GET0/SSE2交错→自动GET16、UI/API16，未强刷/切页/轮询；这是实际嵌入客户端证明，不仅是源码导入。
- 18.17.0：119源码/95客户端，18既有文件修改、22新增、0删除；新增Spotlight导航、实验/回取诊断及两只读API。893键、150通用严格模板＋9作用域属性模板；browser仅放行审阅UI，排除工具/步骤/target/session/正文，混合属性原数据捕获不再进词典。属性模板具体结构先于通用后缀匹配；折叠工具标签只接受官方数值/固定more/单复数tool三文本结构，保留React节点与English恢复。query/query-store/client live与18.16.0相同、server live全量同步节流变为15秒且结束flush，计算/节流不在插件复制。stats-cli/openPath字节不变，preload/mutations无变化；源码与纯DOM场景不代证新版compiled/Web/API/SSE门禁。
- 18.18.6：119源码/95客户端，客户端逐字节不变；server新增`reused`句柄（他进程dashboard时CLI只打开页面并直接返回，插件wrapper无需特例，私有目录照常清理），trace ETag v5改定长摘要，parser游标移除dev字段。893键/159模板及browser/mutations/preload不改。
- 18.18.8：Stats包119源码与`stats-cli`、`openPath`均相对18.18.6逐字节不变；utils仅删除未被插件使用的`getConfigAgentDirName`。893键/159模板及browser/mutations/preload不改。
- 18.19.0：119源码，客户端仅`spotlight/Overhead.tsx`变化：额外开销表新增“Failure causes”列（表头title、按原因代码生成的标签与`N results`悬停）和Stencil未登录提示句；服务端新增`sp_failure_causes`列与按原因聚合，计算归官方。插件新增5键与`^N results$`通用模板，并在`browser.ts`新增`columnHeader`与`failureCauseLabel`：只有该列`.spot-nowrap`的首个文本节点经独立的`statsFailureCauses`映射（6个已知代码标签），`HTTP <状态码>`、未知代码、百分比与`code`内容保持原样，标签title仅在该列放行。mutations/preload不改。
- 18.20.0：119源码中仅db、spotlight-aggregator、spotlight-ingest、spotlight-measures变化：存储多窗口read事实，按窗口计算隐藏行、后续读取/编辑需求与排名质量。95客户端、query/query-store/live、stats-cli/openPath均逐字节不变；898键、151通用模板＋9属性模板及6个限定原因标签、browser/mutations/preload保持。原计算由官方执行，不因客户端不变继承旧版真实Web/API/SSE与冷摄取通过记录。
- 18.20.2：120源码，新增`spotlight-worker.ts`：Spotlight构建在官方Worker中只读打开数据库、单事务快照，服务端串行排队并在最后一个dashboard停止时中止；compiled以宿主入口加`__omp_worker_stats_spotlight` argv启动worker。实测compiled Bun1.4.4的worker不加载BUN_OPTIONS preload（仅主进程留下标记），原版/包装`/api/stats/spotlight`24h/7d/all均200且内容相同。客户端Costs/Gain/Providers与range/series改按本地日历日分桶，3条“Per UTC day…”说明改为“Per day…”并更新译文；stats-cli/openPath、query/query-store/live不变，browser/mutations/preload不改。
- 18.20.3：`@oh-my-pi/omp-stats`仅版本与依赖号变化，120源码逐字节不变；browser/mutations/preload不改。
- 18.22.0：`@oh-my-pi/omp-stats`仅版本与依赖号变化，120源码逐字节不变；browser/mutations/preload不改。utils仅新增`getGhidraDir`与marked URL边界修复，`getPluginsNodeModules`不变。
- 18.22.2：120源码，客户端仅`GainRoute.tsx`变化：`GainSource`新增`compaction`（服务端读`snapcompact_compactions`表，计算归官方），来源列`SOURCE_LABEL`改为“Snapcompact imaged tool results”/“Snapcompact compaction (context freed)”，页头说明与空态提示改写。插件替换范围模板与空态键，并在`browser.ts`新增`gainSourceLabel`：仅表头为“Source”的`.cell-primary`单文本节点经独立的`statsGainSources`映射（2个固定标签），其他列同文本仍为数据原文；mutations/preload不改。
- 19.0.0：客户端仅OverviewRoute/view-models/colors/types变化：Token构成卡的“By agent”改为“By source”（智能体类型＋语言模型旁路用途类别），新增“Decision models”卡（决策模型按用途），标签改放在`.row > .truncate`。插件删除失效的“By agent”键，补“Decision models”及说明；`browser.ts`新增`shareAgentLabel`：仅Token构成卡中`.row > .truncate`且原文为三个固定智能体标签时翻译，旁路类别（服务端由存储purpose派生，含与词典同名的Judge/Thinking）保持原文；“N req”行在两卡均按既有模板翻译。服务端新增DNS重绑定Host防护（公开点分名需为绑定名或`OMP_STATS_ALLOWED_HOSTS`，否则403纯文本），preload先执行原handler、非ok响应原样返回。
- 19.0.1：客户端仅Shell/TimeChart/range/types变化：`TIME_RANGES`在24h与7d之间新增2d/3d（按小时分桶），按钮提示`${windowLabel} (${i+1})`序号随之后移，侧栏快捷键提示改为`1–8`，跨日刻度按日显示。插件补“2d/3d”“the last 2 days/3 days”键，范围展开表按官方顺序扩为8项（含序号提示与各页范围说明模板）；browser/mutations/preload不改。测试从官方`TIME_RANGES`/`rangeMeta`推导，官方再增删范围时失败。
- 19.1.0：121源码中仅服务端`db.ts`（已完成回填的库打开时不取写锁；新增只读连接的`readDailyActivity`供会话`/usage`使用）、`rollup.ts`（rollup版本不匹配时回退原始行聚合）与`spotlight-ingest.ts`（移除`write xd://ast_edit`的编辑归因）变化；95客户端、`stats-cli.ts`逐字节不变，`utils/open.ts`仅把日志中的URL脱敏、错误改记code，打开命令选择不变。947键/155通用模板＋9属性模板及browser/mutations/preload不改。
- 19.1.1：121源码中客户端仅`spotlight/Hero.tsx`（“Fetched back beyond baseline”的title）、`Savings.tsx`（“Back anyway”的title与USD/Token两种页脚、按工具行的基线悬停行）、`Steps.tsx`（页脚保留比例公式）文案变化；服务端`db`/`shared-types`/`spotlight-aggregator`/`spotlight-measures`按“plain是否限制了该结果”分侧计算回取基线（`minHoldouts`=30，不足时整个工具用合并比率），计算归官方。插件替换3个静态键、2个既有模板，Token页脚因含`formatInteger(adjusted.minHoldouts)`由静态键改为严格模板：946键/156通用模板＋9属性模板。文本节点仍先查字典再查模板，`.spot-tool-net-row`多行title逐行匹配，元素白名单与browser/mutations/preload不改；`stats-cli`与`utils/open.ts`不变。
- 19.2.0：121源码中只有服务端`parser.ts`一处注释变化（pi-tui→coding agent），客户端逐字节不变；`stats-cli.ts`仅把`formatKeyHint`/`truncateToWidth`/`initTheme`导入迁到coding-agent，启动、端口与开页流程不变，`utils/open.ts`不变，`getPluginsNodeModules`不变。946键/156通用模板＋9属性模板及browser/mutations/preload不改。
- 19.2.1：121源码中仅 `client/routes/FrustrationRoute.tsx` 与 `frustration.ts` 共用pi-utils的 `errorMessage`，实现仍为Error.message或String(value)，输出行为不变。文案、DOM、query/query-store/live、stats-cli与openPath不变；946键/156通用模板＋9属性模板及browser/mutations/preload不改。utils新增词法路径包含辅助函数并修复 `..name` 子目录判断，`getPluginsNodeModules`稳定包路径不变。
- 19.3.0 为 121 个 Stats 源文件，95 个客户端源文件。新增 Copilot AI 积分，官方存储 nano-AIU，客户端在概览、模型详情、提供商表和请求抽屉格式化。`.stat-label`、`.kv-key`、`th` 与 `th[title]` 已覆盖固定文案，补两条静态译文后为 948 键、156 个通用模板与 9 个作用域属性模板。数值与空值标记沿用官方，模型、正文及 API 等数据区域继续按原边界排除。`query.ts`、`query-store.ts`、`stats-cli.ts` 和 `openPath` 不变。服务端实时摄取新增持续写入时 5 秒最大等待，完整同步按结束时间安排下次扫描。当前官方编译制品的首次摄取仍需单独验证。

- 19.4.0 为 123 个 Stats 源文件，97 个客户端源文件。主题共用组件沿用 `.btn` 与 `omp-stats-theme`，Requests/Errors 共用请求表和费用列，Tools 共用工具名、结果列及错误显示。现有白名单覆盖表头及按钮属性，`.tools-name`、错误正文等数据区继续排除。译文维持 948 键、156 通用模板与 9 个作用域属性模板。`query.ts`、`query-store.ts`、实时摄取、`stats-cli.ts` 和 `openPath` 保持。

- 19.4.1 的 123 个 Stats 源文件仅 `db.ts` 变化。`initDb()` 在创建目录后重新检查共享句柄，初始化成功才发布句柄，失败时关闭。97 个客户端源文件、内嵌客户端、查询/实时逻辑、Stats CLI 和 `openPath` 保持。白名单、数据区排除、节点复用及原 handler 的 API/SSE 边界沿用原实现。

- 19.4.3 的 123 个 Stats 源文件有 7 处变化，涉及清理 4 个客户端和 3 个服务端未用导出。内嵌客户端与 19.4.1 构建逐字节一致，已核对当前官方 darwin-arm64 制品。沿用 948 个固定键、156 个通用模板、9 个作用域属性模板和原 DOM 边界。当前制品的首次自然摄取仍独立验收。

- 19.4.9 的 123 个 Stats 源文件及客户端构建与 19.4.3 逐字节一致。当前官方 darwin-arm64 二进制内嵌客户端匹配 npm 构建，SHA-256 为 `0c81ef512128665a5aff939e08e791cc0532c560ec040eaad24c260a249e4525`。Stats CLI 和系统打开函数保持，译文、DOM 白名单、数据排除和节点复用逻辑不变。utils 目录缓存改按 XDG 类别分组，`getPluginsNodeModules()` 仍从活动 Profile 的插件 data 目录解析。

- 19.4.11 的 123 个 Stats 源文件有 4 处服务端或注释变化：会话遍历跳过符号链接、`local/` 与 `node_modules`，Gain 使用宽松 JSONL 解析。97 个客户端源文件、4 个客户端构建文件、Stats CLI 和系统 opener 不变。当前官方二进制的 base64 gzip tar 内嵌客户端 `index.js` 仍为 `0c81ef512128665a5aff939e08e791cc0532c560ec040eaad24c260a249e4525`。保留首次摄取结束时追赶 live 版本的修复，实际冷摄取仍须独立验收。

- 19.5.1 的 124 份 Stats 源码仅 `client/styles.css` 改变 `.stat-spark` 的底部对齐、padding 和高度；97 个客户端源码中其余 96 份不变，4 个构建文件仅 CSS 改变。官方二进制内嵌 4 个客户端文件与对应 npm 制品逐字节相同；JS SHA-256 仍为 `0c81ef512128665a5aff939e08e791cc0532c560ec040eaad24c260a249e4525`。文案、DOM、服务端、Stats CLI、系统 opener、API/SSE/权限和费用确认合同不变；现有译文、白名单和数据排除保持。首次自然冷摄取仍须实际验收，不以制品包含修复代证。
- 19.5.0 为 124 个 Stats 源文件，新增 `sloppy-history.ts` 并更新 `spotlight-ingest.ts`：解析编辑历史的旧侧行和路径，Spotlight 归因由官方处理。97 个客户端源码、4 个构建文件、Stats CLI、系统 opener 与 Tern 打开策略不变，`getPluginsNodeModules()` 的活动 Profile/XDG 稳定目录合同保持。官方 darwin-arm64 二进制内嵌客户端与 npm 构建逐字节一致，`index.js` SHA-256 仍为 `0c81ef512128665a5aff939e08e791cc0532c560ec040eaad24c260a249e4525`。沿用 948 键、156 通用模板、9 属性模板，原 handler/API/SSE、DOM 白名单、数据排除和节点复用逻辑不改；当前制品首次自然摄取仍独立验收。

## 6. 检查与真实验证

- 类型检查：`bun run typecheck`。
- 单元/行为测试：翻译、未收录项回退、结构拒绝、原子回滚、共享对象冲突、可逆恢复、动态 getter。
- 宿主契约：用真实 `createSettingsHost()` 和 `getAllSettingDefs()` 证明新面板随语言变化，且控件类型、分组、默认值、条件和选项值不变。
- 设置覆盖/漂移：`bun run coverage:check`、`bun run drift:check`；命令完整覆盖/漂移：`bun run commands:check`，三者均纳入 `bun run check`。
- 冒烟：`bun run smoke` 对真实宿主进行三轮应用/撤销，检查原始 UI 恢复和零网络请求。
- 发布前：实际运行官方编译版，检查插件加载、中文搜索、原生编辑、语言选择器和同进程原版恢复。源码契约不能替代这一步。
- Commands：实际官方编译版检查顶层补全及别名、动态状态/键位、中英文恢复、参数/文件/第三方边界与 Tab/Enter 插入和原命令执行；静态门禁不能代替动态模板和交互证明。
- Stats：真实编译版验证 BUN_OPTIONS 预加载、现有参数合并与安全临时路径；从新 shell 直接 `omp stats` 确认仅原服务一个监听器，测试语言/路由/刷新/同地址重启、原 API/SSE、原授权/静态请求行为、JSON/summary、port/host、退出及默认安装/卸载。不使用源码运行代替编译版，也不触发付费评估。
- 验收资源：先登记 run、页面身份基线、专属浏览器 Profile/PID、服务 PID/port、临时路径及清理入口。冒烟用 CDP Target.getTargetInfo 登记真实 target ID，记录原自动 URL、launcher/official PID、opener bridge 端口与私有 preload 路径；实测 0700/0600、已有 --smol/用户 preload 在实际 compiled Bun 中执行、退出后私有目录消失。复用一个主标签，默认 headless；官方自动开页也计入归属。测试专属 opener 必须真实交付 URL 并观察页面，默认 /usr/bin/open 另记录真实调用/URL/新增页数；不假设 BROWSER 或不存在的 --no-open。try/finally 逐阶段先关自有页面、再停止服务并验证端口、最后回收临时目录；正常及人为断言失败分支先实测，残留阻止发布。
- 驱动信号所有权：读取VERSION使用公开pi-utils/dirs子路径，不经包根引入postmortem的异步cleanup→native exit；Puppeteer默认SIGINT会process.exit(130)，launch必须关闭handleSIGINT/handleSIGTERM/handleSIGHUP，由本驱动统一捕获并进入finally。Chrome使用清除真实凭据/代理的隔离env。18.15.0官方合同为SIGINT130/SIGTERM143/SIGHUP129，正常关闭页面或API为0；旧驱动期待SIGINT0已按实测130修正，失败账本cleanupErrors保留。页面/服务/端口/私有目录及Tern block须分别闭合，不能只检查exit130就假定finally已执行。
- 冒烟普通命令也拥有独立POSIX进程组，必须先记根PID再等待；截止向整组TERM并升级KILL，finally等待根进程及确认整组消失后才记groupClosed。成功根退出也不允许留下后代。冷GitHub派生驱动曾在根退出143后留下嵌入式安装子进程；仅按独占run argv认领回收，不把rootRemoved:true当PID回收证明。修复以真实shell后代正常/超时回归及真实compiled正常/三类中断另验。
- 18.12.1编译网络隔离：显式选择真实Anthropic模型触发无凭据暖连；仅global fetch不足，Node HTTPS经标准Agent.createConnection异步callback拒绝，不创建Socket且返回真实ClientRequest，防止同步throw触发Cowork的abort TDZ。net/TLS仍fail-closed，实际compiled35秒与TUI验证；代理分支的fetch HEAD另验。目录GET、Stats本地身份GET、HEAD分别归类；任何推理POST尝试单列，不能以agent_start handler throw充当取消。
- 私有目录必须在自动URL转交之前登记：测试user preload在真实compiled入口写入PID/argv/BUN_OPTIONS，opener bridge先读取该marker并记录native PID及私有preload，再导航唯一自有页面。后续lsof/guard argv再次对照；清理逐路径确认ENOENT，缺少归属则保留run账本报错。实测中断回归先见0700/0600和匹配PID、再见目录消失；旧的仅页/端口/root信号记录不当作逐目录证明。
- 18.10.2历史编译生命周期十项通过：原版/包装PTY实际Ctrl+C（未改termios）、官方子进程异常、launcher SIGKILL、父进程消失、等号/短参数、无效/占用端口及恢复；私有目录/端口/PID回收，SIGKILL独立guard3.816秒清理。旧fetch审计及15个GET的归类不能作为18.12.1“只有目录GET”的证明；早期允许本机目录GET的脚手架也不能证明未访问既有本机服务，失败记录不隐藏。
- compiled smoke账本固定写到运行树旁的`<run>.resources.json`，不因树删除丢失证据；任何清理失败永久记录，不由最终重试覆盖。关闭页面后查询CDP target实际消失，关闭浏览器后观察自有PID退出；服务同时验证launcher/native/guard进程组、原端口与private目录，bridge单独验端口。Bun的信号退出可能仍显示exitCode:null，启动时登记exited promise，以其结算状态统一驱动等待与升级，不反复向已退出进程发信号。
- `OMP_SMOKE_GITHUB_REF=<40位SHA>`切换到干净GitHub安装；未提供则仍走本地link。只有公开插件/依赖安装阶段允许其正常网络，之后真实compiled探针恢复无dispatch护栏；普通命令45秒、冷安装120秒截止均回收独占进程组，不复制驱动或放宽模型请求边界。
- 18.16.0 smoke额外通过原样委托的Bun.spawn记录自动opener PID/parent/原URL，bridge在导航前接入账本，`.exited`与ESRCH共同证明短生命周期opener结束；sidecar置于树外。长browser tab.run临时驱动曾在页面会话关闭后漏等launcher，产生工具宿主尚未reap的自有僵尸子进程；native/端口/private关闭不等于所有PID关闭。失败保留，不杀工具父宿主或通过全局waitpid规避；新阶段的独立成功不抹去旧清理错误。
- 18.19.0 smoke的独占Chrome额外设置`MAC_CHROMIUM_TMPDIR`：macOS版Chromium不读`TMPDIR`，否则会在用户临时目录留下`com.google.Chrome.*`（含singleton socket）；设置后这些目录落在运行树内，随运行树回收。用户临时目录中每分钟出现的`TemporaryDirectory.*`来自无关后台进程，不属于驱动资源。
- 19.1.0 smoke首轮产品阶段全部通过，但成功阶段关闭时`process.kill(-guardPid, 0)`抛EPERM：guard（`/bin/sh`循环）被TERM后其`sleep 1`子进程成为孤儿并留在guard进程组，退出后等待launchd回收的短暂窗口里，Darwin对只剩僵尸成员的进程组返回EPERM而非ESRCH。驱动把非ESRCH一律当硬错误，首轮失败关闭（cleanupErrors1，运行树按设计保留）。修正后命令组与guard组探测把EPERM视为“尚未闭合”继续等待，只有ESRCH才记为闭合，超时仍失败；命令组的SIGKILL对EPERM不抛错，由后续探测判定。产品代码不变。


## 7. 发布边界

当前候选为 19.5.1，开发依赖与目标官方宿主对齐。当前桌面锁定，`screenLocked:true`、`displayCount:0`，默认开页身份和安全回收前提不满足，该阶段不启动。真实三面交互（含新增草稿内命令接受与执行）、Stats 冷摄取及完整 Web/API/SSE、默认开页、命名 Profile 与生命周期、精确 SHA 冷安装仍须在前提解除后固定最终宿主及提交验收。正式范围为 macOS/Linux 普通终端及系统浏览器，Tern 可选未验、Windows 草稿及历史 unknown 独立保留。

18.14.0历史轮的具名成功开页后tab.run解析失败但未留target ID，close仅release；后续共享CDP空列表不能补造独立销毁闭环，故与该轮9个已知target建/关分列。18.15.0新轮不能认领或抹除这项历史未知；本轮所有新页先登记实际target及独占Profile，按实际销毁/进程退出证据清理。已验项不能抵消未验项，也不把实现SHA的CI或冷安装代替最终证据文档SHA验收。

18.15.0官方Tern与系统fallback是不同入口，不能互相代证。Tern不在本次正式验收范围；以后明确纳入时，须取得真实pane socket/pane/block身份及关闭证据，不能靠进程/private消失宣称通过。系统浏览器仍须稳定tab/target ID及原开页合同。源码推断的Tern清理注册窗口、迟到block和3秒wrapper/5秒关闭差异未动态复现，不添加shim或改写官方时限。

每次适配先对齐开发依赖与实际宿主，独立审查Settings、Commands、Stats及全部适用真实合同，更新README、CHANGELOG、来源与安全说明。沿用现有Orca任务、每日23:00 Asia/Shanghai、原工作区及既有授权，不新增调度器；仅更新prompt明确Tern可选和候选发布判定。已有未发布适配/修复候选时，即使当天上游无更新仍继续验收；全部适用门禁通过后实际发版。只有无新变化且无待发布候选时才不空提交/空发布，三面任一适用验收未过仍不发布。

上游没有设置变更时复用现有实现和译文，仍检查导入边界、行为契约、原文哈希及实际编译版，再发布对齐版本与兼容说明。有变更则先补译或复核。旧版本与标签不重写；自动检查或实际验证失败不得发布。

本地与远端工作分支固定为main；不按宿主版本创建maintenance分支，临时隔离只用detached worktree并回收。每次正式Release版本必须高于上一Release且未使用，package.json、v版本tag、GitHub Release一致；未发布候选可继续验收，不空升编号。存在适配变化且门禁全部通过后必须实际创建tag与Release，main push和本机升级不能代替发布。


长期应推动上游提供正式设置 Locale API 和 Extension 卸载回调；接口可用后迁移并删除内部对象修改，不保留双轨实现。
