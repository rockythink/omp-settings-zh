# Project Context

## 19.5.1 定向维护（2026-12-12，未发布）

起点本地与远端 `main` 同为 `e6cb16833c6a168bb7f5000a1fec5ca93e85a66d`，相对正式 [v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0) 已有 23 个候选提交。[CI 48811311998](https://github.com/rockythink/omp-settings-zh/actions/runs/48811311998) 的 macOS/Linux 均成功。Windows [PR #1](https://github.com/rockythink/omp-settings-zh/pull/1) 仍关闭、草稿、未合并；42 项既有未跟踪内容不动、不提交。

本机首次读取为官方 19.5.0，显式 `omp update` 前已自动升为 19.5.1，更新命令前后均为 19.5.1 并报告已是最新版。官方 Mach-O SHA-256 `1aed978fbff8fe8e735f0be59574be14ed9731037dfce09c16c9470ca974401f` 匹配 Release digest 和 SHA256SUMS，登录 zsh 的受管启动器哈希保持。插件起点为 `github:rockythink/omp-settings-zh` 的 19.5.0，doctor 5/0/0；候选 push 后按原来源升级，不修改其他插件。

coding-agent、utils、Stats 与 TUI 最新稳定版均为 19.5.1，固定官方提交 `1260b67459232c47a4bfacc979d95c929f6e3525`。Settings 为 698 定义、526 UI、14 个说明 getter；无 UI 新增或删除，仅复核并发上限与浏览器两项说明，其余 524 项不重译。认证规则的并发上限只能降低不能提高；原编辑器的硬编码提示和验证由官方处理。新增无 UI 的 Mnemopi 余弦阈值不补造面板，四个平台变体及共享选项隔离保持。

Commands 为 94 定义、104 标识、10 别名、27 动态回调；100 份相关源码、15 份主题文件和 8 个服务层级函数逐字节保持。静态原文和同步/异步、partial、取消、11 项可选能力及草稿内接受路径不变。Stats 的 124 份源码仅微图 CSS 变化；97 份客户端源码中其余 96 份及客户端 JS 保持，官方二进制内嵌 4 个客户端文件与对应 npm 制品逐字节匹配。文案、DOM、服务端和打开策略不变。#17754 已关闭，#17758 已合并且为目标标签祖先（behind 0），当前制品首次自然摄取仍待独立验收。

本轮 `computer.capabilities()` 为 `screenLocked:true`、`displayAsleep:true`、`displayCount:0`，默认开页身份与安全回收前提仍不满足，该阶段不启动。仅必要适配、安装漂移修复及受管定向回归；前提解除后固定最终宿主和提交，完整重验真实三面、Stats 冷摄取及 API/SSE/权限/费用边界、默认 opener、命名 Profile/生命周期、最终 CI 和精确 SHA 冷 GitHub 安装，通过后才 tag/Release。Tern 可选未验，Windows 草稿及历史 unknown 独立保留。最终检查、资源闭环与精确提交 CI 以本轮执行结果为准，不由此段预先认定通过。

首次 `bun install` 在解析阶段超过驱动 120 秒时限，显式 npm registry 与缓存优先重试成功；冻结安装无变化。首次 `bun run check` 被驱动 60 秒时限终止，使用充足时限原样运行后 75 项通过、3493 断言、Settings 526/526、Schema 0、Commands 94/94/104 标识及漂移 0；源码冒烟 2293 项显示变更、3 次切换恢复、网络 0。首次 compiled smoke 的正常/人为失败回收通过，5 页建/关、28 个唯一 PID 均 ESRCH、两个 Stats 端口和转交端口无监听、私有 preload/Profile/run 树 ENOENT。截图审查发现英文窄屏抓到官方侧栏 CSS 过渡中间帧，归类驱动取证问题；改为等待侧栏移出视口后截图，不修改产品 CSS 或伪造 DOM。最终复验结果以修正后执行证据为准。

候选 `8ca7aacf02c9c5f144c95ca8812fab8f9624445a` 已推送并按原 GitHub 来源升级本机到 19.5.1，doctor 5/0/0。CI 48990850851 的 Linux 成功，macOS 在新增宽窄屏切换的中文截图之后等待超时，同一 SHA 重跑失败作业再次复现；两次 macOS 账本均 5 页建/关、cleanupErrors 0、rootRemoved true。未证明插件回归；驱动此前在一轮中反复跨响应式断点，并紧接扩宽点击语言按钮。调整为先完成宽屏交互，再在同一主标签只缩窄一次，窄屏中英文实测后直接回收，不扩宽后立即点击，不移除任何原行为断言。最终提交 CI 仍须重新核验，旧失败记录保留。

调整后的本机驱动在窄屏再次复现点击无效：实际截图显示之前打开的请求抽屉仍覆盖语言控件，官方 Drawer 是挂载到 body 的 portal，路由切换不会关闭它。改为在请求详情断言后通过原生 Escape 关闭并等待 `.drawer` 消失，再继续导航和窄屏；不脚本隐藏或删除元素。并发运行本地完整检查与 compiled smoke 时，两项既有子进程测试超过 5 秒默认时限；不修改测试超时或产品逻辑，最终检查与 compiled smoke 改为串行验证。

## 19.5.0 定向维护（2026-12-11，未发布）

起点本地与远端 `main` 同为 `a1e72759e1a78331885159beef4e525f4458cd27`，相对正式 [v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0) 已有 22 个候选提交。[CI 48577574297](https://github.com/rockythink/omp-settings-zh/actions/runs/48577574297) 的 Linux 成功，macOS 没有取得 hosted runner、无执行步骤而取消；这是 CI 环境失败，不是插件回归。Windows [PR #1](https://github.com/rockythink/omp-settings-zh/pull/1) 仍关闭、草稿、未合并，42 项既有未跟踪内容不动、不提交。

本机首次读取为官方 19.4.11，显式 `omp update` 前已为 19.5.0，命令报告已是最新版，前后均 19.5.0。官方 Mach-O SHA-256 `e2db3221f66bdd5651dde165d12a9a3d966e20bf90e3dd090ed66c1ae4684023` 匹配 Release digest 和 SHA256SUMS，受管启动器哈希保持。插件起点为 `github:rockythink/omp-settings-zh` 的 19.4.11（`a1e7275`），doctor 5/0/0；候选 push 后按原来源升级，不修改其他插件。

coding-agent、utils、Stats 与 TUI 最新稳定版均为 19.5.0，固定官方提交 `a5f826f1852f60006122faf97da8a784dee50396`。Settings 为 697 定义、526 UI、14 说明 getter，增 2、删 1、复核 1，其余 523 项不重译；原生设置窗口及共享 UI 合同保持。Commands 为 94 定义、104 标识、10 别名、27 动态回调；复核 `/handoff --local`，透传新增 `trySyncMidPromptSlashCompletion` 和 23 个官方行内动作，保留原条目、回调、参数与周围草稿。Stats 为 124 份源码，新增编辑历史解析并更新 Spotlight 归因；97 份客户端及 4 个构建文件保持，当前官方二进制内嵌客户端逐字节匹配。#17754 已关闭，#17758 已合并且为目标标签祖先（behind 0），当前制品首次自然摄取仍待独立验收。

本轮 `computer.capabilities()` 为 `screenLocked:true`、`displayAsleep:true`、`displayCount:0`，默认开页身份与安全回收前提不满足，该阶段不启动。仅必要适配、安装漂移修复及受管定向回归；前提解除后固定最终宿主及提交，完整重验真实三面（含草稿内 Enter/Tab 接受及执行）、Stats 冷摄取及 API/SSE/权限/费用边界、默认 opener、命名 Profile/生命周期和精确 SHA 冷 GitHub 安装，全部通过后才 tag/Release。Tern 可选未验，Windows 草稿与历史 unknown 独立保留。最终检查、资源闭环与精确提交 CI 以本轮执行结果为准，不由此段预先认定通过。


## 19.4.11 定向维护（2026-12-10，未发布）

起点本地与远端 `main` 同为 `c7b877f5308bce4b1e7669803b8a07d7ffd8ddbf`，[CI 48333536020](https://github.com/rockythink/omp-settings-zh/actions/runs/48333536020) 的 macOS/Linux 均成功。相对正式 [v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0) 已有 21 个候选提交。Windows [PR #1](https://github.com/rockythink/omp-settings-zh/pull/1) 仍关闭、草稿、未合并；42 项既有未跟踪内容不动、不提交。

本机首次读取为官方 19.4.9，官方自动更新随后升到 19.4.11；显式 `omp update` 前后均为 19.4.11，报告已是最新版。原二进制 SHA-256 `b2cb2aed409ab30401184704272f90d4d924cc0b0f8f51867a182d90df60c5a5` 匹配官方 Release digest 和 SHA256SUMS，登录 zsh 的受管启动器哈希保持。本机插件起点为 GitHub main 来源的 19.4.9，doctor 5/0/0；候选 push 后按原来源升级，不修改其他插件。

coding-agent、utils、Stats 与 TUI 最新稳定版均为 19.4.11，固定官方提交 `466650e50829dfbc461ec28540dc2394d9cabe0f`。Settings 为 696 定义、525 UI、14 说明 getter，增 7、删 4、复核 5，其余 513 项不重译。Commands 为 94 定义、104 标识、10 别名、27 动态回调，新增 `/perf`；`/compact` Spotlight 条件候选、参数与插入保留官方行为。Stats 123 源码仅 4 处服务端或注释变化，97 客户端源码及构建保持；当前二进制 base64 gzip tar 内嵌客户端逐字节匹配。#17754 已关闭，#17758 已合并且为目标标签祖先（behind 0），当前制品首次自然摄取仍待独立验收。

当前 `computer.capabilities()` 为 `screenLocked:true`、`displayAsleep:true`、`displayCount:0`，安全默认开页前提不满足，该阶段不启动。本轮仅必要适配、安装漂移修复及受管定向回归；前提解除后固定最终宿主及提交，完整重验真实三面、Stats 冷摄取及 API/SSE/权限/费用边界、默认 opener、命名 Profile/生命周期和精确 SHA 冷 GitHub 安装，全部通过后才 tag/Release。Tern 可选未验，Windows 草稿及历史 unknown 独立保留。

本轮真实官方绝对路径的定向 compiled smoke 通过：共享 Settings 中文元数据和选项、编译版 94/94 命令及 104 标识静态原文、Stats 单监听器、Bun 1.4.5 合并 `--smol` 与用户 preload、主题属性、积分及同名模型/工具/错误数据、中英文和刷新、原 API/JSON、dry-run 与标准卸载。16 目录 GET、1 Codex 版本 GET、2 身份 GET 和 1 无凭据 HEAD 均在 dispatch 前阻断，推理尝试为 0。隔离本地 link 的 doctor 为 3/1/0（无 package manifest 警告）。测试专用 opener 原样转交 URL，不代证系统默认 opener 或完整三面交互。

run `omp-native-posix-n26TXl` 先实测正常和人为断言失败回收。页面 5 建/5 关，28 个唯一账本 PID 全部 ESRCH，Stats 端口 54093/54102 与转交端口 54073 均无监听，两个私有 preload、浏览器 Profile 和运行树均 ENOENT，cleanupErrors 0。每个 Stats 阶段复用单个主标签，阶段结束即关闭；未操作用户既有页面、服务或历史 unknown。

初轮 `bun run check` 73 通过、1 失败：既有测试固定了上游已改写的 `/debug request` 参数说明。归类测试驱动的旧原文断言，不是插件回归；删除该重复断言，保留整结果与原生 provider 等价检查，不将新参数说明重新固定到译文合同。最终检查结果以本轮执行记录为准。


## 19.4.9 定向维护（2026-12-09，未发布）

起点本地与远端 `main` 同为 `291d6cdad2c353155a5b7a953bd17fad42e48603`，[CI 47364308497](https://github.com/rockythink/omp-settings-zh/actions/runs/47364308497) 的 macOS/Linux 均成功。相对正式 [v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0) 已有 20 个候选提交。Windows [PR #1](https://github.com/rockythink/omp-settings-zh/pull/1) 仍关闭、草稿、未合并；42 项既有未跟踪内容不动、不提交。

本机官方起点与 `omp update` 后均为 19.4.9，报告已是最新版；受管启动器哈希保持，原二进制 SHA-256 `ed141c10212420d54b5648db8aa6464c6e45784be8e773cace2f6db6299a2682` 同时匹配官方 Release digest 和 SHA256SUMS。插件起点为 GitHub main 来源的 19.4.3，doctor 5/0/0；本机安装需在候选 push 后按原来源升级，不改其他插件。

coding-agent、utils、Stats 与 TUI 最新稳定版均为 19.4.9，固定官方提交 `67e3ac158b31c811b126d7e0e201ce62c60001b7`。Settings 为 692 定义、522 UI、13 动态 getter，增 5、删 1、复核 2，其余 515 个保留项不重译。Commands 为 93 定义、103 标识、10 别名、27 动态回调，增 `/cd`、复核 loop/branch；动态回调及统一补全接口保持。Stats 123 源码及构建不变，当前二进制内嵌客户端已逐字节核对。#17754 已关闭，#17758 已合并且为目标标签祖先，首次自然摄取仍待独立验收。

当前 `screenLocked:false`、两个显示器，旧锁屏条件已解除。默认 HTTP(S) 处理器为 Chrome，但原生查询无窗口，打开应用返回 `window:null`，备用 Relay 无端点或原生宿主；未改浏览器、权限或注册 Relay。默认开页的页面身份及安全回收前提尚未建立，该阶段不启动。恢复后固定最终宿主及提交，完成真实三面、Stats 冷摄取和完整 API/SSE/权限/费用边界、默认 opener、命名 Profile/生命周期和精确 SHA 冷 GitHub 安装，全部通过后才 tag/Release。Tern 可选未验，Windows 草稿及历史 unknown 独立保留。

冻结安装无变化，`bun run check` 通过：73 测试、3007 断言，Settings 522/522、Schema 漂移 0，Commands 93/93、103 标识和原文/别名漂移 0。源码冒烟 2259 项显示变更、3 次语言往返与恢复、0 网络请求。

真实官方绝对路径的定向 compiled smoke 通过：共享 Settings 中文标签及选项、编译版完整命令原文/别名、单监听器、Bun 1.4.5 合并 `--smol` 与用户 preload、原 URL、主题属性、积分及同名模型/工具/错误数据、中英文和刷新、JSON/API、dry-run 与标准卸载。隔离本地 link 的 doctor 为 3/1/0（无 package manifest 警告）；16 目录 GET、1 Codex 版本 GET、2 身份 GET 和 1 无凭据 HEAD 均在 dispatch 前阻断，推理尝试 0。测试专属 opener 只原样转交 URL，不代证默认 opener 或完整三面交互。

独立 run `omp-native-posix-NTKPBk` 先实测正常与人为断言失败回收。页面 5 建/5 关，28 个唯一账本 PID 全部 ESRCH，Stats 端口 60586/60594 与转交端口 60564 均无监听，两个私有 preload、浏览器 Profile 和运行树均 ENOENT，cleanupErrors 0。每个 Stats 阶段复用单个主标签，阶段结束即关闭；未操作用户既有页面和服务，历史 unknown 不据此销账。


## 19.4.3 定向维护（2026-12-04，未发布）

起点本地和远端 `main` 为 `c26faac5e4e37b6652c6e8475fce682800fe7ad8`，[CI 46911870548](https://github.com/rockythink/omp-settings-zh/actions/runs/46911870548) 的 macOS/Linux 均成功。相对正式 [v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0) 已有 18 个候选提交。Windows [PR #1](https://github.com/rockythink/omp-settings-zh/pull/1) 关闭、草稿、未合并。

官方后台更新从 19.4.1 升到 19.4.3，显式 `omp update` 重试报告已是最新版。官方二进制 SHA-256 `a2ed6dedfee33a6d35e56218eeca05f23c226658d6f6da0356ee13a56eaae7be` 与官方 Release digest 和 SHA256SUMS 一致。登录 zsh 的受管启动器哈希保持。插件起点为 `github:rockythink/omp-settings-zh` 的 19.4.1，doctor 5/0/0。

coding-agent、utils、Stats 和 TUI 目标均为 19.4.3。Settings 686 定义、518 项 UI、13 个动态 getter，增 15、删 1、复核 2。Commands 93 定义、102 个标识、9 个别名和 27 个动态回调。Stats 客户端构建逐字节保持，当前官方二进制内嵌客户端与 npm 制品相同。冷摄取 #17754 已关闭，#17758 的合并提交为目标标签祖先，首次自然摄取仍待验。

桌面锁定，显示器计数 0。恢复条件为可观测、可安全回收默认系统浏览器页面的普通桌面。固定目标宿主与最终 SHA 后验收真实三面、Stats 冷摄取与 API/SSE/权限/费用边界、默认开页、命名 Profile/生命周期及精确 SHA 冷安装。Tern 可选路径未验证，历史资源归属未知记录保留。

## 19.4.1 定向维护（2026-12-02，未发布）

起点本地与远端 `main` 同为 `51b9806cdbc9a058138791105c2025108455e8ba`，[CI 46447017821](https://github.com/rockythink/omp-settings-zh/actions/runs/46447017821) 的 macOS/Linux 均成功。相对上一正式 [v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0) 已有 17 个候选提交。Windows [PR #1](https://github.com/rockythink/omp-settings-zh/pull/1) 关闭、草稿、未合并。

本机首次读取 OMP 为 19.4.0，显式 `omp update` 前后为 19.4.1，报告已是最新版。原二进制 SHA-256 `c8539978d3e7d82889252b170f1605b2ad1003315690a8c3568d1337958a1413` 匹配官方 Release digest 和 SHA256SUMS。普通登录 zsh 使用原受管启动器，其哈希保持。插件起点为 `github:rockythink/omp-settings-zh` 19.4.0（`51b9806`），doctor 5/0/0。

coding-agent、utils、Stats 和 TUI 均为 19.4.1，固定官方提交 `4d358eb90b1805528527240c7819dfe32edd3263`。冷摄取 #17754 已关闭，#17758 的合并提交为目标标签祖先。已从官方二进制 gzip tar 解出 Stats 客户端，`index.js` 与 npm 制品逐字节一致。修复在目标制品中，首次自然摄取仍单独待验。

Settings 为 666 个定义、504 项 UI、10 个动态 getter，增 2、删 0、复核 4 项。Commands 为 91 个定义、100 个标识、9 个别名、26 个动态回调，静态合同保持。已审查统一提及复用同步候选及主题键位变化；空白键位说明回退英文。Stats 保持 948 个固定键、156 个通用模板、9 个作用域属性模板，官方服务端仅改变 SQLite 初始化句柄管理。

冻结安装通过。`bun run check` 复跑 73 项通过、0 失败，2807 个断言。Settings 504/504、Schema 漂移 0，Commands 91/91、100 个标识、静态漂移 0。源码冒烟为 2193 项显示变更、3 次中英文切换与恢复、0 次网络请求。首次全量运行的 macOS 平台夹具超时，隔离用例与原样全量复跑均通过。

绝对路径官方编译版定向冒烟通过。隔离本地 link 读到共享 Settings 中文标签和静态选项，编译版 Commands 的 91 个定义、100 个标识和静态原文与译文合同一致。实测 Stats 单监听器、Bun 1.4.5 合并 `--smol` 和用户 preload、原 URL、语言切换与刷新、请求/错误/工具表、积分及同名数据、JSON/API 和卸载。测试专用 opener 原样转交 URL，推理请求尝试为 0。

资源 run `omp-native-posix-EdYNnb` 的正常和人为断言失败回收均通过。5 个页面建/关，29 个账本 PID 全部退出，Stats 端口 58535/58546 与 opener 转发端口 58460 均无监听。私有 preload、浏览器 Profile 和运行树已回收。

现场 ioreg 报告 `CGSSessionScreenIsLocked=true`。恢复条件为可观测并安全回收系统默认浏览器的普通桌面，随后固定目标宿主和提交，验证真实 Settings/Commands、Stats 全页与自然冷摄取、API/SSE/权限/费用边界、默认开页、命名 Profile/生命周期和精确 SHA 冷 GitHub 安装。Tern 可选路径未验证，历史资源归属未知记录保留。

## 19.4.0 定向维护（2026-11-30，未发布）

起点本地 `main` 与远端 `main` 同为 `b465f0adf41eb692dd6a8440b3f0d8a84e93f085`，[CI 46277509751](https://github.com/rockythink/omp-settings-zh/actions/runs/46277509751) 的 macOS/Linux 均成功。最后正式 [v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0) 之后起点已有 16 个候选提交。Windows [PR #1](https://github.com/rockythink/omp-settings-zh/pull/1) 仍关闭、草稿、未合并。

本机官方 OMP 起点为 19.3.0，官方后台更新先于显式 `omp update` 将原二进制升级到 19.4.0，随后显式命令报告已是最新版。SHA-256 `67b2cce774bd353c4d402a6ea1710ca3050603feeec60c2ac54ad453514bea62` 同时匹配官方 darwin-arm64 Release digest 和 SHA256SUMS。普通登录 zsh 解析到原受管启动器，升级前后启动器哈希一致。本机插件起点为 `github:rockythink/omp-settings-zh` 的 19.3.0（`b465f0a`），doctor 5/0/0。

官方 coding-agent、utils、Stats、TUI 均为 19.4.0，固定来源 `b28a3d938dfc2dc51a94c4e068e7f5041f77379a`。冷摄取 #17754 已关闭，#17758 合并提交 `febb26794905ce8990e5cba714f4392695b7172d` 为该标签祖先。从官方二进制内嵌归档解出的 Stats `index.js` SHA-256 为 `0c81ef512128665a5aff939e08e791cc0532c560ec040eaad24c260a249e4525`，与已核验来源的 npm 制品逐字节一致。官方查询重查最新 live 版本的修复保留。目标制品的自然冷摄取仍需独立对照。

Settings 为 662 个定义、502 项 UI、10 个动态 getter。新增提供商图标、代码块边框、Act，复核五条说明，无删除。Commands 为 91 个定义、100 个标识、9 个别名和 26 个动态回调。`/schedule` 的空队列和计数状态由官方回调提供，范围只及顶层显示。有效服务层级、原生 effort 键位和统一提及的可选能力仍来自宿主。Stats 共享主题、Requests/Errors 表及 Tools 列沿用 948 个固定键、156 个通用模板和 9 个作用域属性模板。

实际官方编译版定向冒烟覆盖共享 Settings 元数据、同源 JS 和单监听器、主题属性英文恢复、Requests/Errors/Tools 表头及同名数据、积分和原 API、刷新、干净本地 link、dry-run 与卸载。Bun 1.4.5 保留 `--smol` 和用户 preload，所有推理尝试为零。专属 headless Chrome 以同一主标签遍历各路由，测试专用 opener 原样转交 URL。

资源 run `omp-native-posix-n4Hu0P` 正常和人为断言失败回收均通过。页面 5 建/5 关，账本 29 个 PID 均退出，Stats 端口 59312/59319 与 opener 转发端口 59305 无监听。私有 preload、Profile 和运行树已回收。用户浏览器页面未操作，历史归属未知记录保留。

桌面锁定，显示器计数 0。恢复条件为可观察、可安全回收的普通桌面，随后在固定目标宿主和最终提交上完成 TUI 搜索、原生编辑、Tab/Enter 和语言往返，Stats 全页、首次摄取、API/SSE/费用边界、真实默认 opener、命名 Profile/生命周期与精确 SHA 冷安装。Tern 可选路径未验证，Windows 草稿独立维护。

## 19.3.0 定向维护（2026-11-29，未发布）

起点本地 main 与远端 main 同为 `4e364dfbefc8ccf56a88ff4413cb8d87b8b31ead`，[CI 45846755292](https://github.com/rockythink/omp-settings-zh/actions/runs/45846755292) 两平台成功。最后正式 [v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0) 之后已有 15 个候选提交。Windows PR #1 为 closed/draft/unmerged，工作区 42 项未跟踪内容保持用户所有。

本机起点与 `omp update` 后均为官方 19.3.0，SHA-256 `4272ebfb50198999c5dce3789f431d680d7be53ca782abe3d08da8e186366d83` 同时匹配 darwin-arm64 Release digest 和 SHA256SUMS。受管启动器哈希保持。普通登录 zsh 解析到受管启动器。插件起点为 `github:rockythink/omp-settings-zh` 的 19.2.1（`4e364df`），doctor 5/0/0。

官方 coding-agent/utils/Stats/TUI 稳定版均为 19.3.0，tag 固定到 `828ffec8b1250c7da95df78d6ce27857ae9a8df7`，源码比对见 THIRD_PARTY_NOTICES。冷摄取 #17754 已关闭，#17758 合并提交 `febb26794905ce8990e5cba714f4392695b7172d` 为目标标签祖先，behind 0。官方本机资产内嵌 Stats `index.js` 的 SHA-256 为 `b24ded56af0d3efa793dc6575c7aba38e836d2eeb3684b9ec47c46926f372615`，与对应 npm 构建逐字节相同，包含旧请求结算时重新检查最新 live 版本的分支。目标编译版首次摄取的自然交错仍待独立验证。

Settings 为 659 个定义、499 项 UI、10 个动态 getter。增 18、删 6、复核 21 项，剩余 460 项不重译。设置宿主、面板消费路径及 `/effort` 参数原文隔离通过源码契约，实际官方编译版 RPC 探针读到中文设置和共享选项显示。Commands 为 90 个定义、99 个标识、9 个别名、25 个动态回调。新增 `/ultrafast`，四条说明更新，移除已消失的 Fast/Computer 动态处理。原生统一提及的四个可选能力按宿主方法透传，以官方 provider/engine 验证同步、增量、取消、effort 接受及原始数据。真实 TUI 搜索、原生编辑、Tab/Enter 与语言往返仍待验。

Stats 两条新增文案共 948 键，156 通用模板与 9 作用域属性模板。真实编译版冒烟在同一受管主标签验证概览、模型详情、提供商表头、请求抽屉的定向变化，显示 `1.25`，API 数值 `1250000000` 与同名模型 ID 保持。内嵌 Bun 1.4.5 保留 `--smol` 与用户 preload，原 URL 和各自唯一监听器，语言往返、刷新、JSON、原 API、dry-run 与卸载通过。16 目录 GET、2 Stats 身份 GET、1 无凭据 HEAD 在 dispatch 前拦截，推理请求尝试为 0。`bun install --frozen-lockfile` 和 `bun run check` 通过，73 测试、2748 断言、2176 项显示变更、3 次恢复、源码网络 0。Settings 499/499、Schema 漂移 0，Commands 90/90、静态命令/原文/别名漂移 0。

资源 run `omp-maint-20261129.sxtk23`。两次驱动超时分别为点击隐藏页面中的请求选择器和仍从隐藏容器选取目标，修正后以可见路由内表格行按 Enter 通过。三轮专属浏览器共 15 页建/15 页关，成功与人为失败回收通过，全部账本 PID 退出，6 个 Stats 端口与 3 个 opener bridge 端口关闭，私有 preload、浏览器 Profile 与运行目录均已回收。专属测试 opener 原样转交官方 URL。原生用户页面没有访问或操作，历史归属未知的记录保留。

桌面仍锁定，显示器计数 0。恢复条件为可观察、可安全回收的普通桌面，随后针对最终宿主与提交完成三面交互、真实系统默认开页、当前冷摄取、完整 API/SSE 与费用边界、命名 Profile/生命周期和精确 SHA 冷安装。Tern 可选路径未验证，Windows 草稿独立维护。候选未发布。

## 19.2.1 定向维护（2026-11-26，未发布）

起点本地main、远端main均 `4e784b53d0cab4b457474af46a0ab03bd8b28583`；[CI 45652431568](https://github.com/rockythink/omp-settings-zh/actions/runs/45652431568) macOS/Linux成功。最后正式Release仍[v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0)，存在待发布候选。Windows PR #1现场CLOSED、isDraft:true、mergedAt:null；41个 `.bun-build` 与本地 `AGENTS.md` 未跟踪，不动、不提交。

本机官方已为19.2.1，SHA-256 `43943119837612b2da72250ab7efe22ff8ca239eabebd4f702f34e3a144fdd3d`匹配官方darwin-arm64 Release digest；受管启动器仍为shell脚本。初始HTTP代理TLS失败、直连超时；只为本任务在临时目录建立HTTP CONNECT→现有SOCKS出口桥，不改全局网络或安装方式，随后经受管启动器 `omp update` 报Already up to date，前后19.2.1。插件起点为 `github:rockythink/omp-settings-zh`、19.2.0，doctor5/0/0；pi-xcode-mcp0.1.0不动。

官方coding-agent/utils/Stats/TUI最新稳定版均19.2.1；tag commit `b55cd1bb664d8ab46ddc77f2a34eb47555dbf1ac`完整树13006项未截断。npm源码Git blob：coding-agent2794/2795一致（唯一例外为生成的Browser Relay扩展包），utils152/Stats121/TUI163全同。#17754 CLOSED/COMPLETED，#17758 MERGED（`febb26794905ce8990e5cba714f4392695b7172d`），为tag祖先（ahead6487、behind0）。query修复源码未变；当前制品冷摄取仍待真实Web独立验收。

Settings：648定义/487UI/9动态getter。新增 `bash.reapBackground`，独立译为“回收后台进程”；其余486项原文不变。官方设置窗口新增原生搜索输入子节点及edit处理，注册表/设置host/defs合同不变，硬编码搜索提示保持英文。Commands：89定义/98标识/9别名/27动态回调，注册表、动态说明、builtin-completions、provider与可选能力逐字节不变；命令侧主要共用errorMessage，`/wt`新增session归属，仅执行侧。Stats：121源码仅Frustration客户端/服务端共用errorMessage；文案、DOM、stats-cli/openPath、query/query-store/live不变，946键/156通用模板＋9属性模板与browser/mutations/preload不改。

定向回归：冻结安装无变化；完整 `bun run check` 72pass/0fail、2760断言，Settings487/487、Schema0，Commands89/89、98标识、漂移0，2125显示变更/3次恢复/源码网络0。真实本机官方绝对路径 `scripts/smoke-cli.ts` 通过：compiled共享设置中文、内嵌Bun1.4.5合并 `--smol` 与用户preload、原URL默认中文/English/刷新/同源API、dry-run与卸载；16目录GET/0 Codex版本GET/2身份GET/1无凭据HEAD在dispatch前拦截，推理0。该驱动是隔离本地link和测试opener转交，不等于完整三面、真实默认opener或精确SHA冷安装通过。

smoke run `omp-native-posix-rxElOv` 的树外账本记录正常/人为失败预检、页面5建/5关、cleanupErrors0、rootRemoved，两个服务各单监听器；独立核对全部账本PID均ESRCH，端口57046/57095及opener bridge56990关闭，run树不存在。专属浏览器/Profile已回收、用户页面未操作；历史unknown不据此销账。

本轮run `omp-maint-20261126-dsq2Jf`先登记进程/监听基线及资源账本，用户浏览器未操作。起始 `computer.capabilities()` 为screenLocked:true、displayCount0、secureInputApp loginwindow；前提未解除，仅做必要适配和定向回归，不重复最终矩阵。恢复条件：解锁后固定最终宿主/SHA，完整重验真实Settings/Commands、Stats全页/冷摄取/API/SSE/权限/费用边界、默认opener、命名Profile/生命周期与精确SHA冷GitHub安装，全部通过后才tag/Release。Tern可选未验证，Windows排除，历史unknown独立保留。

## 19.2.0 适配（2026-11-25，未发布）

起点本地main、origin/main均`8f078470252a03c7d3cc63e154158a7fd89a439c`（19.1.1未发布候选，CI macOS/Linux成功）；最后正式Release仍[v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0)，相对该tag已有待发布候选。官方v19.2.0于11-25 08:32Z发布（tag commit `5c5ecb16fa4903c09a57a84983e482d9c9c2232e`），coding-agent/utils/Stats/TUI最新稳定版均19.2.0，构成新适配并取代19.1.1候选。Windows PR #1现场CLOSED、isDraft:true；42项未跟踪（41个`.bun-build`与本地`AGENTS.md`）不动、不提交。

**宿主与来源**：11-25经受管启动器`omp update`共7次（继承代理4次、不继承代理3次）都报告发现19.2.0后，从官方构建服务（`build.stencil.so`）下载223.6MB二进制中途ECONNRESET（每次约3–11分钟）；auto-update.log同为ECONNRESET。同网络下GitHub资产直连约7MB/s，Bun直连fetch 20秒166MB，构建服务首页15秒仅150KB：属外部服务/网络环境，不是插件回归。经询问不改安装方式（不运行`omp.sh/install --binary`）。11-26 00:16再经受管启动器（不继承代理）`omp update`，构建服务已恢复（首页0.6秒），走补丁“Patched and verified”，“Updated to 19.2.0 at …/.local/bin/omp”：19.1.1（`d5a3324a…`）→19.2.0，SHA-256 `56cf390ea50791ba089878318d0107a959c6f05c3fb9ad7d422023282be3926f`与官方darwin-arm64资产、SHA256SUMS及compiled smoke所测副本相同；受管启动器逐字节不变。本机插件`github:rockythink/omp-settings-zh`经`omp plugin upgrade omp-settings-zh`从19.1.1升到19.2.0（锁文件`#60a93aa`），doctor 5/0/0，pi-xcode-mcp0.1.0不动；已运行的OMP会话须重启才加载。官方完整Git树12831项（未截断）与npm按blob比较：coding-agent 2787/2788一致（唯一例外仍为生成的`extension.generated.json`），utils151/Stats121/TUI162全同。#17754 CLOSED，#17758 MERGED（`febb2679…`），v19.2.0在其后6370提交、behind_by0。

**主要上游变化**：官方重写TUI，pi-tui由475份精简为162份；设置面板（`ui/overlays/settings/settings.tsx`全屏窗口）、补全provider（`autocomplete/autocomplete.ts`）、键位（`config/keybindings`、`ui/keys`）迁入coding-agent。插件产品源码对19.2.0类型检查直接通过；`orderedSettings()`共享`ui`引用、`createSettingsHost()`每次打开重建entries、`addAutocompleteProvider`按注册顺序包装（`interactive-mode.ts`）、`AutocompleteProvider`/`AutocompleteItem`字段均不变。仅测试与`scripts/smoke-extension.ts`需改导入：`CombinedAutocompleteProvider`→`pi-coding-agent/autocomplete/autocomplete`，`settings-defs`→`pi-coding-agent/config/settings-defs`，`formatKeyHint`→`pi-coding-agent/ui/keys/hints`，主题切换改用`pi-tui/theme/runtime`的`currentTheme`/`setCurrentTheme`与`loadThemeSync(…,{symbolPreset})`。

**Settings**：647定义/486UI/9动态getter。新增`tui.vimShowCommand`、`tui.vimYankToClipboard`、`tui.vimStartMode`；`prewalk.auto`新增`escalate`（升级）；`prewalk.from`/`autoTarget`、`prewalk.auto`的suggest、`tui.tight`、`tui.vimModeDisplay`的none、`paste.largeMenuThreshold`共6项按新原文改译。9项getter说明（codexResetFireworks、mouse、vimMode、recallClearedDrafts、doubleEscapeAction、spelling.autocomplete、predictions、predictionAlternatives、retry.waitForUsageReset）只因官方`formatKeyHint`改按主题符号渲染（默认unicode：⎋/⇥/→/⇧/↑↓）而哈希变化，仅更新哈希；Ctrl在macOS为`⌃C`、Linux为`Ctrl+C`（`setKeyHintPlatform`实测），`composer.recallClearedDrafts`新增`byPlatform.darwin`，`spelling.autocomplete`的linux基础哈希按无apple选项重算。coverage首轮3未译/15部分，修正后486/486、Schema0。新面板页签与页首说明（`pages.ts`）为硬编码，保持英文。

**Commands**：89定义/98标识/9别名/27动态回调；commands:check首轮报`branch`（原文改为“…in a new session, keeping this one unchanged”）与`effort`。`effort`的getter源码未变，是默认主题把`Shift+Tab`渲染为`⇧⇥`；ASCII预设下macOS逐字复现`Esc`/`Option+P`/`Shift+Tab`（Linux switch为`Alt+P`），故`scripts/check-slash-commands.ts`先`setCurrentTheme(loadThemeSync("dark",{symbolPreset:"ascii"}))`再比对，`effort`仍要求逐字一致，未放宽键位例外。改译`branch`后漂移0。动态说明生成逻辑除导入迁移外不变；折叠`skill:`行仍“N skill(s)”。compiled顶层列表、别名、动态状态与Tab/Enter交互未验证。

**Stats**：omp-stats仅`parser.ts`一处注释与版本变化，客户端逐字节不变；`stats-cli.ts`只迁移导入，`utils/open.ts`、`getPluginsNodeModules`不变。译文/browser/mutations/preload不改。真实网页未验证。

**回归**：`bun install`更新锁文件；冻结安装无变化，完整`bun run check`72测试/2760断言通过，Settings486/486、Schema0，Commands89/89、98标识、漂移0，2123显示变更/3次恢复/源码网络0。经询问不替换本机安装；compiled smoke按CI方式把官方GitHub资产下载到会话scratchpad（SHA-256 `56cf390e…`与SHA256SUMS/Release digest一致，19.2.0，内嵌Bun1.4.5）。首轮`omp-native-posix-A02yus`在RPC探针失败关闭：官方19.2.0的`--no-tools`会关闭扩展发现并拒绝与`-e`同用（3页建/关、cleanupErrors0、run树删除）；提交`4a1fdf5`的[CI 45651102247](https://github.com/rockythink/omp-settings-zh/actions/runs/45651102247)两平台`bun run check`通过、编译版步骤同因失败。归类驱动与新官方参数冲突，探针改`--tools read`。第二轮`omp-native-posix-lHD3xa`通过：成功/人为失败预检、5页建/5关、两服务（57618/57627）各单监听器、合并`--smol`与用户preload、compiled共享设置“自动恢复”/“文本”、doctor3/1/0、16目录GET/0 Codex版本GET/2身份GET/1无凭据HEAD在dispatch前拦截，推理0，cleanupErrors0、rootRemoved。本轮有两处一行文本替换误用`sed`（测试导入路径、`sourceOmpVersion`），结果已由diff/grep核对。

**环境未验与恢复条件**：11-25起止与11-26复查`computer.capabilities()`均为screenLocked:true、displayCount0、secureInputApp loginwindow；本机宿主与插件已同为19.2.0，剩余前提只有锁屏。恢复条件：解锁后固定最终SHA完整重验全部门禁（TUI三面交互、12页Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期、精确SHA冷GitHub安装）才tag/Release。Tern可选未验证，Windows排除，历史unknown独立审计。

**本轮资源**：run `omp-maint-20261125-c3d45e0a`，基线（监听列表30行、Chrome 41个PID、omp PID）与smoke前后监听/Chrome快照在会话scratchpad。唯一开页/服务阶段为两轮smoke，树外账本`<TMPDIR>/omp-native-posix-{A02yus,lHD3xa}.resources.json`：第二轮账本24个PID全部退出、端口57611/57618/57627关闭、两个run树ENOENT，监听列表与Chrome进程集合与smoke前一致。`omp update`子进程均已退出；官方资产临时副本、npm包与旧版对照依赖位于scratchpad。PID 53392为承载本任务的Orca omp会话，非本轮资源、未操作。

## 19.1.1 适配（2026-11-23，未发布）

起点本地main、origin/main均`2da99c5a0b9d4a16a8204f13e32534683e981b5b`（19.1.0未发布候选，[CI 44918088927](https://github.com/rockythink/omp-settings-zh/actions/runs/44918088927) macOS/Linux成功）；最后正式Release仍[v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0)，相对该tag已有待发布候选。官方v19.1.1于11-23 05:37Z发布，coding-agent/utils/Stats/TUI最新稳定版均19.1.1，构成新适配并取代19.1.0候选。Windows PR #1现场CLOSED、isDraft:true、mergedAt:null；42项未跟踪（41个`.bun-build`与本地`AGENTS.md`）不动、不提交。更早Orca任务的omp会话（如PID 5474）仍在运行，非本轮资源、未操作。

**宿主与来源**：用户`update.auto`已把官方19.1.0→19.1.1装到原官方位置`~/.local/bin/omp`（auto-update.log“Updated to 19.1.1 at …/.local/bin/omp”）；经受管启动器`omp update`报告Already up to date，前后均19.1.1，SHA-256 `d5a3324acd98375a01698a1b0c018be48caed2956c8aa9044ad137fe43bc0400`与官方darwin-arm64资产digest相同，受管启动器仍为原shell脚本且逐字节不变。官方tag commit `31ffee513f27a01bba7d4dfbe12bae239cdc646a`完整Git树（12090项、未截断）与npm源码按blob比较：coding-agent 2096/2097一致（唯一例外仍为生成的`tools/browser/relay/extension.generated.json`），utils151/Stats121/TUI475全同。#17754 CLOSED，#17758 MERGED（`febb2679…`），v19.1.1在其后5844提交、behind_by0。本机插件起点`github:rockythink/omp-settings-zh`为19.1.0（19.x预检接受19.1.1，但新设置回退英文），doctor 5/0/0，pi-xcode-mcp0.1.0不动。

**Settings**：644定义/483UI/9动态getter。新增`todo.backend`（待办后端；`options:"runtime"`，可选项由宿主`selector-controller`经pi-tui新增的`runtimeOptions`注入，“Native / Keep the todo list in the session only”为宿主硬编码，扩展后端标签来自扩展，均保持原文）；官方把`computer.backgroundFallback`（takeover/refuse）改为`computer.takeover`（fallback/foreground/always/refuse，默认fallback；旧`refuse`由官方`config/settings.ts`迁移），删除旧译文并按新原文独立翻译。coverage首轮报2未翻译/1 stale，补译后483/483、Schema0；其余481项不重译。registry/all-settings/settings-ui逐字节不变。compiled TUI中文搜索/原生编辑/en-zh与effort参数隔离未重验。

**Commands**：89定义/98标识/9别名/27动态回调，commands:check漂移0。`builtin-registry.ts`、`pi-tui/autocomplete.ts`逐字节不变；命令目录仅`builtin-lifecycle.ts`（`/wt`工作树Hook警告）与`builtin-modes.ts`（`/computer`状态行`takeover=`）执行侧变化；extensibility新增`registerTodoBackend`、wrapper把会话工具命令bash行交回原生工具、startup-deferral缓存v2→v3，均不涉及补全provider。compiled顶层列表、别名、动态状态与Tab/Enter交互未重验。

**Stats**：客户端仅`spotlight/Hero.tsx`、`Savings.tsx`、`Steps.tsx`说明文案变化；服务端db/shared-types/spotlight-aggregator/spotlight-measures按“plain是否限制了该结果”分侧计算回取基线（`MIN_HOLDOUTS`=30）。替换Hero title、“Back anyway” title、USD页脚3个静态键与Steps页脚、按工具行基线悬停2个模板；Token页脚新含`formatInteger(adjusted.minHoldouts)`，由静态键改为严格模板；旧键删除。946键/156通用模板＋9属性模板；browser白名单/mutations/preload不改（文本节点先字典后模板，`.spot-tool-net-row`多行title逐行匹配）。`stats-cli`、`utils/open.ts`不变。真实Spotlight网页未重验。

**回归**：`bun install`更新锁文件；冻结安装无变化，完整`bun run check`72测试/2760断言通过，Settings483/483、Schema0，Commands89/89、98标识、漂移0，2110显示变更/3次恢复/源码网络0。真实官方19.1.1绝对路径`scripts/smoke-cli.ts`（本地link，无头独占Chrome，测试专属opener转交URL）首轮`omp-native-posix-KXzNOC`通过：成功/人为断言失败预检、5页建/5关、两服务（54359/54368）各单监听器、compiled Bun1.4.4合并`--smol`与用户preload、doctor3/1/0、16目录GET/1 Codex版本GET/2身份GET/1无凭据HEAD在dispatch前拦截，推理0，cleanupErrors0、rootRemoved。

**环境未验与恢复条件**：起始ioreg`CGSSessionScreenIsLocked:true`；前提未变，不重复完整最终矩阵（TUI三面交互、12页Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期、精确SHA冷GitHub安装）。不是插件回归或官方缺陷。解锁后固定19.1.1（或届时最新）宿主与最终SHA完整重验，通过全部门禁才tag/Release。Tern可选未验证，Windows排除，历史unknown独立审计。

**本轮资源**：run `omp-maint-20261123-03db7434`，基线（监听列表、Chrome/omp PID）与账本在会话scratchpad。smoke树外账本`<TMPDIR>/omp-native-posix-KXzNOC.resources.json`：账本29个PID全部ESRCH，端口54352/54359/54368关闭，两个私有preload目录与run树ENOENT，监听列表与开跑前一致。Chrome进程集合差异仅PID 24985（用户Chrome 15778的渲染进程，新增）与20689（用户进程，消失），非本轮资源、未操作；未操作用户真实浏览器页面、既有服务或其他会话。上游比较用的npm包与官方树清单位于会话scratchpad，不在仓库。

## 19.1.0 适配（2026-11-21，未发布）

起点本地main、origin/main均`7e1c5f6bf369fe7493133ec5bdf15cde14f53d09`（19.0.1未发布候选，[CI 44760339752](https://github.com/rockythink/omp-settings-zh/actions/runs/44760339752) macOS/Linux成功）；最后正式Release仍[v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0)，相对该tag已有待发布候选。官方v19.1.0于11-21 14:32Z发布，coding-agent/utils/Stats/TUI最新稳定版均19.1.0，构成新适配并取代19.0.1候选。Windows PR #1现场CLOSED、isDraft:true；42项未跟踪`.bun-build`与本地`AGENTS.md`不动、不提交。

**宿主与来源**：本轮开始时用户`update.auto`的官方worker正把19.0.1→19.1.0（41.6MB补丁）装到原官方位置`~/.local/bin/omp`（auto-update.log“Updated to 19.1.0 at …/.local/bin/omp”；首个`omp --version`仍为19.0.1，随即为19.1.0）；经受管启动器`omp update`报告Already up to date，SHA-256 `dca5643669ed5e553f707bd065499babd0fe3030696bbb24c9da09c798af5abb`与官方darwin-arm64资产digest相同，受管启动器仍为原shell脚本。官方tag commit `a7135b8f31826c878734388b648f52bed8da436e`完整Git树（12070项、未截断）与npm源码按blob比较：coding-agent 2092/2093一致，唯一例外为发布时生成、不在树中的`tools/browser/relay/extension.generated.json`（Browser Relay扩展打包产物，与三面无关）；utils151/Stats121/TUI475全同。#17754 CLOSED，#17758 MERGED（`febb2679…`），v19.1.0在其后5269提交、behind_by0。本机插件起点`github:rockythink/omp-settings-zh`为19.0.1（19.x预检接受19.1.0，但新设置与改写原文回退英文），pi-xcode-mcp0.1.0不动。官方`update-cli`新增验证成功后经PATH启动器执行`browser-relay sync`，受管启动器对非Stats命令直接exec官方，不需适配。

**Settings**：643定义/482UI/9动态getter。官方把`tools.xdev`/`xdevDocs`/`xdevInlineDevices`/`xdevNotices`改为`tools.commands`（工具命令）/`commandDocs`（工具命令提示词文档：所有命令/仅内置命令/仅目录）/`commandInline`/`commandNotices`；新增`pty.notify`（控制台通知）、`edit.magic.model`（Magic 编辑模型）、`binja.installDir`/`binja.python`（Binary Ninja）、`mcp.shared`（共享 MCP 服务器）、`mcp.idleStopMinutes`（MCP 空闲停止），共10项；删除`tui.completeScrollback`与4项`tools.xdev*`；`disassembler.backend`补译`binja`选项。12项原文变化改译：`model.toolCallLoopGuard.exemptTools`、`retry.maxDelayMs`、`retry.waitForUsageReset`（动态getter，新`descriptionSource`实测捕获`Esc`）、`edit.mode`（新magic模式）、`find.enabled`（首个可用judge为原生）、`generate_image.enabled`、`dev.autoqa`、`browser.relay`（原生主机/`PI_BROWSER_RELAY=only`）、`browser.relayUrl`、`disassembler.backend`、`disassembler.maxOpen`、`mcp.evalNamespaces`。其余460项原文哈希不变、不重译；TUI分组新增“Binary Ninja”保持英文。compiled TUI中文搜索/原生编辑/en-zh与effort参数隔离未重验。

**Commands**：89定义/98标识/9别名/27动态回调，commands:check漂移0。`builtin-registry.ts`、`pi-tui/autocomplete.ts`逐字节不变；命令目录仅`builtin-lifecycle.ts`、`builtin-session.ts`（`/jobs`标签、`/tools`列出工具命令）与`helpers/mcp.ts`执行侧变化；extensibility types新增`parentToolCallId`与provider接管字段，editor新增`coveringRows()`，均不涉及补全provider。compiled顶层列表、别名、动态状态与Tab/Enter交互未重验。

**Stats**：95客户端逐字节不变，仅服务端db/rollup/spotlight-ingest变化（只读`readDailyActivity`、rollup版本回退、移除`xd://ast_edit`归因）；`stats-cli`不变，`utils/open.ts`仅日志URL脱敏。947键/155+9模板及browser/mutations/preload不改。

**回归**：`bun install`更新锁文件；冻结安装无变化，完整`bun run check`72测试/2755断言通过，Settings482/482、Schema0，Commands89/89、98标识、漂移0，2104显示变更/3次恢复/源码网络0。真实官方19.1.0绝对路径`scripts/smoke-cli.ts`（本地link，无头独占Chrome，测试专属opener转交URL）首轮`omp-native-posix-zFcajI`产品阶段全过（两服务单监听器、合并preload、中/英/刷新/API），但成功阶段关闭时guard组探测EPERM，cleanupErrors1、运行树保留：guard被TERM后孤儿`sleep 1`留在其进程组，Darwin对只剩僵尸成员的组返回EPERM。归类驱动竞态（非产品回归）；驱动改为EPERM继续等待、只有ESRCH算闭合。第二轮`omp-native-posix-Tvwf9u`通过：成功/人为断言失败预检、5页建/5关、两服务（62379/62387）各单监听器、compiled Bun1.4.4合并`--smol`与用户preload、doctor3/1/0、2个opener退出0、19命令组闭合、bridge关闭、16目录GET/1 Codex版本GET/2身份GET/1无凭据HEAD在dispatch前拦截，推理0，cleanupErrors0、rootRemoved。

**环境未验与恢复条件**：起始ioreg`CGSSessionScreenIsLocked:true`；前提未变，不重复完整最终矩阵（TUI三面交互、12页Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期、精确SHA冷GitHub安装）。不是插件回归或官方缺陷。解锁后固定19.1.0（或届时最新）宿主与最终SHA完整重验，通过全部门禁才tag/Release。Tern可选未验证，Windows排除，历史unknown独立审计。

**本轮资源**：run `omp-maint-20261121-b8adc4a8`，基线（监听列表、Chrome/omp PID）与账本在会话scratchpad。首轮smoke浏览器/服务/guard/opener PID核对均ESRCH、端口无监听后，由本轮删除其保留的运行树（树外账本`<TMPDIR>/omp-native-posix-zFcajI.resources.json`保留失败记录）；第二轮树外账本`<TMPDIR>/omp-native-posix-Tvwf9u.resources.json`，全部PID ESRCH、私有preload目录ENOENT、监听列表与开跑前一致。Chrome进程集合差异仅PID 5676（用户Chrome 15778的扩展渲染进程），非本轮资源、未操作；未操作用户真实浏览器页面、既有服务或其他会话。

## 19.0.1 定向适配（2026-11-20，未发布）

起点本地main、origin/main均`d2e2db9e66e264b53a0f8e53e71b353d75471be1`（19.0.0未发布候选，[CI 44554472261](https://github.com/rockythink/omp-settings-zh/actions/runs/44554472261) macOS/Linux成功）；最后正式Release仍[v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0)，相对该tag已有待发布候选。官方v19.0.1于11-19 22:54发布，coding-agent/utils/Stats/TUI最新稳定版均19.0.1，构成新适配并取代19.0.0候选。Windows PR #1现场CLOSED、isDraft:true、mergedAt:null；42项未跟踪`.bun-build`与本地`AGENTS.md`不动、不提交。更早Orca任务的omp会话（PID 2723/5474/44544/48550/67285/74300及其worker）仍在运行，非本轮资源、未操作。

**宿主与来源**：用户`update.auto`已把官方19.0.0→19.0.1装到原官方位置`~/.local/bin/omp`（auto-update.log“Updated to 19.0.1 at …/.local/bin/omp”），受管启动器仍为原shell脚本；经启动器`omp update`报告Already up to date，前后均19.0.1，SHA-256 `2fe420bbd00f81899816e51cbeeb9593afa59d9368d62c9d3e78535d540e32f6`与官方darwin-arm64资产digest相同。官方tag commit `f40f335845f0b136453d12fec8d6057011082766`稀疏检出与npm源码比较：coding-agent 2047份一致（仅4个导出模板源按package.files排除）、utils133/Stats121/TUI473份全同。#17754 CLOSED，#17758 MERGED（`febb2679…`），v19.0.1在其后4774提交、behind_by0。本机插件起点`github:rockythink/omp-settings-zh`为19.0.0（19.x预检接受19.0.1），doctor 5/0/0，pi-xcode-mcp0.1.0不动。

**Settings**：coding-agent的`config/`变化仅模型配置（`snapcompactShape`、代理发现）；coverage 477/477、Schema漂移0，不重译。compiled TUI中文搜索/原生编辑/en-zh与effort参数隔离未重验。

**Commands**：89定义/98标识/9别名/27动态回调，commands:check漂移0。命令目录仅`builtin-collaboration.ts`新增执行侧`/copy local`与用法提示；`builtin-registry.ts`与`pi-tui/autocomplete.ts`不变，extensibility types仅plan review注释与`snapcompactShape`字段。compiled顶层列表、别名、动态状态与Tab/Enter交互未重验。

**Stats**：客户端仅Shell/TimeChart/range/types变化（服务端aggregator同步TimeRange）：`TIME_RANGES`新增2d/3d（位于24h与7d之间），按钮提示`${windowLabel} (${i+1})`序号后移、侧栏“1–8 range”、跨日刻度按日。不改插件会使2d/3d标签及第3–8个按钮提示回退英文（旧展开表的序号对应旧顺序）。补2d/3d与两条窗口说明键，范围展开表按官方顺序扩为8项；字典899→947键（含展开项），通用模板151→155，属性模板9。新增测试从官方`TIME_RANGES`/`rangeMeta`推导全部标签与序号提示译文（对旧译文实测第3–8项失败）。

**回归**：`bun install`更新锁文件；冻结安装无变化，完整`bun run check`（72测试/2755断言）通过，Settings477/477、Schema0，Commands89/89、98标识、漂移0，2094显示变更/3次恢复/源码网络0。真实官方19.0.1绝对路径`scripts/smoke-cli.ts`（本地link，无头独占Chrome，测试专属opener转交URL）首轮通过：成功/人为断言失败预检、5页建/5关、两服务（56567/56574）各单监听器、compiled Bun1.4.4合并`--smol`与用户preload、doctor3/1/0、16目录GET/1 Codex版本GET/2身份GET/1无凭据HEAD在dispatch前拦截，推理0，cleanupErrors0；浏览器/服务PID均ESRCH、端口关闭、run树与私有preload目录删除、监听列表与开跑前基线一致。范围throwaway驱动（scratchpad，Bun临时同源服务提供官方19.0.1 `dist/client`＋插件browser脚本，独占headless Chrome临时Profile）：8个按钮“1小时…全部”及提示“最近1小时（1）…全部时间（8）”、按`4`选中3天（hash`range=3d`）、English逐项恢复官方原文、中文恢复、侧栏“1–8 时间范围”。

**环境未验与恢复条件**：起始ioreg`CGSSessionScreenIsLocked:true`；前提未变，不重复完整最终矩阵（TUI三面交互、12页Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期、精确SHA冷GitHub安装）。不是插件回归或官方缺陷。解锁后固定19.0.1（或届时最新）宿主与最终SHA完整重验，通过全部门禁才tag/Release。Tern可选未验证，Windows排除，历史unknown独立审计。

**本轮资源**：run `omp-maint-20261120-4aecd2ca`，基线（监听列表、Chrome/omp PID）与账本在会话scratchpad。smoke run树`omp-native-posix-yDNEjE`、树外账本`<TMPDIR>/omp-native-posix-yDNEjE.resources.json`：5页建/关、独占Chrome退出、2服务闭合。范围驱动2次运行（人为断言失败1次、正常1次），各1页建/关、浏览器ESRCH、临时端口（56714/56758）关闭、Profile删除；Chrome进程集合与开跑前一致。未操作用户真实浏览器页面、既有服务或其他会话。

## 19.0.0 主版本适配（2026-11-19，未发布）

起点本地main、origin/main均`b4315ab081a251f962e2be17875ae7eb2806e073`（18.22.2未发布候选，[CI 44332758590](https://github.com/rockythink/omp-settings-zh/actions/runs/44332758590) macOS/Linux成功）；最后正式Release仍[v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0)，相对该tag已有待发布候选。官方当日发布主版本v19.0.0，coding-agent/utils/Stats/TUI最新稳定版均19.0.0，构成新适配并取代18.22.2候选。Windows PR #1现场CLOSED、isDraft:true；42项未跟踪`.bun-build`与本地`AGENTS.md`不动、不提交。另有3个更早Orca任务的omp会话（PID 5474/48550/74300，启动于11-13及之前）仍在运行，非本轮资源、未操作。

**宿主与来源**：开始时本机官方为18.22.2，用户`update.auto`的官方worker（PID 2733）正在打补丁；经受管启动器`omp update`先报告“Another omp update is already running”，worker随后“Updated to 19.0.0 at …/.local/bin/omp”，再次`omp update`报告Already up to date。SHA-256 `a5ee90b2ffcc0c1f031dbd4bedd4ff8e0c884ec8e69b700f4c5d76a1eae89daf`与官方darwin-arm64资产digest及SHA256SUMS相同，受管启动器仍为原shell脚本。官方tag commit `57771ae562b9345e0579bceb2d68d585e3e6927e`稀疏检出与npm源码逐字节比较：coding-agent 2046份一致（仅4个导出模板源按package.files排除）、utils133/Stats121/TUI473份全同。#17758合并提交`febb2679…`为v19.0.0祖先（ahead 4640、behind 0）。

**主版本兼容判定**：19.0.0的破坏性变化集中在SDK（cacheWarming取"off"/"streaming"/"idle"、artifact://→local://N.log、`session.handoff`→`compact(focus,{mode:"handoff"})`、统一per-user daemon与`omp ps`输出、`deferHintCompression`改名）。插件依赖面逐项核对：`config/registry`/`all-settings`/`settings-ui`仅`mcp-schema.json`变化、设置结构合同不变；`builtin-registry.ts`逐字节不变；extensibility的`addAutocompleteProvider`与补全类型不变（types仅新增`onAbandon`、`CompactOptions.signal`及缓存保温类型）；`pi-tui/autocomplete.ts`仅注释；utils`getPluginsNodeModules`与`VERSION`不变（dirs仅daemon目录函数重组）；Stats CLI/openPath不变。判定可安全适配：兼容预检主版本18→19，peer`>=19.0.0 <20`。本机已装插件仍为18.22.2，在19.0.0宿主上按设计失败关闭（官方英文），属安装漂移，需插件升级后重启OMP。

**Settings**：638定义/477UI/9动态getter。新增`providers.cacheWarmingStrategy`（缓存保温策略：自动/保持存活/压缩）、`providers.cacheWarmingCompactPercent`（缓存衔接压缩百分比40–80%）、`providers.cacheWarmingCompactTokens`（缓存衔接压缩 token 数50K–300K）、`task.crossInstance`（跨实例 Agent 消息）、`mcp.evalNamespaces`（MCP eval 命名空间）、`mcp.builtinTransforms`（MCP 内置转换）六项；`providers.cacheWarming`（Anthropic max_tokens 0预热/否则1 token重放）、`tools.intentTracing`（未设置时仅交互式TUI开启）、`isolation.backend`的auto选项与`ovnfs.path`（`/wt`也移入ovnfs检出）、`task.enableLsp`（子代理编辑的LSP检查，lsp工具始终可用）五项按新原文改译。其余466项原文哈希不变、不重译。compiled TUI中文搜索/原生编辑/en-zh与effort参数隔离未重验。

**Commands**：89定义/98标识/9别名/27动态回调；commands:check首轮仅`handoff`原文漂移（新原文“Compact in the background with a handoff summary (alias for /compact handoff)”），改译后漂移0。命令目录仅`builtin-completions.ts`导入移动与`builtin-lifecycle.ts`（`/handoff`并入`/compact`后台压缩）变化；runner/types/interactive-mode/rpc/agent-session的diff无补全相关行。compiled顶层列表、别名、动态状态与Tab/Enter交互未重验。

**Stats**：121源码，客户端仅OverviewRoute/view-models/colors/types变化：Token构成卡“By agent”→“By source”（智能体类型＋语言模型旁路用途类别），新增“Decision models”卡；行标签移入`.row > .truncate`。不改插件会使三个智能体标签回退英文（原规则只匹配`.row`直接文本）。新增`shareAgentLabel`仅对Token构成卡中原文为Main agent/Subagents/Advisor的`.truncate`翻译，旁路类别（服务端`side-channels.ts`由存储purpose派生并首字母大写）即使与词典同名（Judge/Thinking）也保持原文；“Decision models”卡的“N req”按既有模板翻译、类别不译；删除失效“By agent”键，字典898→899。服务端新增DNS重绑定Host防护（403纯文本，可经`OMP_STATS_ALLOWED_HOSTS`放行），preload对非ok响应原样透传，单元测试中的跨Host夹具仅代表包装层不额外拦截。当前制品冷摄取实际Web未重验。

**回归**：`bun install`更新锁文件；冻结安装无变化，完整`bun run check`71pass/0fail、2731断言，Settings477/477、Schema0，Commands89/89、98标识、漂移0，2094显示变更/3次恢复/源码网络0。真实官方19.0.0绝对路径`scripts/smoke-cli.ts`（本地link，无头独占Chrome，测试专属opener转交URL）首轮通过：成功/人为断言失败预检、5页建/5关、两服务（54900/54908）各单监听器、compiled Bun1.4.4合并`--smol`与用户preload、doctor3/1/0、16目录GET/1 Codex版本GET/2身份GET/1无凭据HEAD在dispatch前拦截，推理0，cleanupErrors0；浏览器/服务PID均ESRCH、端口关闭、run树与私有preload目录删除、监听列表与开跑前基线一致。概览新DOM throwaway驱动（scratchpad，Bun临时同源服务＋独占headless Chrome临时Profile，按React方式拆分`{n} req`文本节点）：zh下智能体三标签中文、Thinking/Judge/Title/Find保持原文、卡片标题/说明/分区标签中文、“N 次请求”；English恢复；改写复用节点后重译；share-bar title保持原文。

**环境未验与恢复条件**：起止ioreg均`CGSSessionScreenIsLocked:true`；前提未变，不重复完整最终矩阵（TUI三面交互、12页Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期、精确SHA冷GitHub安装）。不是插件回归或官方缺陷。解锁后固定19.0.0（或届时最新）宿主与最终SHA完整重验，通过全部门禁才tag/Release。Tern可选未验证，Windows排除，历史unknown独立审计。

**本轮资源**：run `omp-maint-20261119-d919e99f`，基线（监听列表、omp/headless PID）与账本在会话scratchpad。smoke run树`omp-native-posix-LhcFb8`、树外账本`<TMPDIR>/omp-native-posix-LhcFb8.resources.json`：5页建/关、独占Chrome退出、2服务闭合。概览驱动4次运行（2次错误入口路径未启动任何资源；1次因夹具响应缺UTF-8 charset未挂载语言控件而超时、1次人为断言失败，均在finally关页/关浏览器/停服务/删Profile；末次正常通过），每次1页建/关、浏览器ESRCH、临时端口关闭、Profile删除。未操作用户真实浏览器页面、既有服务（含既有omp监听55690/63100）或其他会话。

## 18.22.2 定向适配（2026-11-18，未发布，由19.0.0取代）

起点本地main、origin/main均`0e2ed4246e4c4fd3dcae0082f6fa32f431f7ab5c`（18.22.0未发布候选）；其[CI 44111103565](https://github.com/rockythink/omp-settings-zh/actions/runs/44111103565) Linux成功、macOS cancelled（steps空、runner_name空，注释“not acquired by Runner … after multiple attempts”与macOS arm64容量提示），属CI环境未验，不是测试失败。最后正式Release仍[v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0)，相对该tag已有待发布候选。官方coding-agent/utils/Stats/TUI最新稳定版均18.22.2（中间18.22.1），构成新适配并取代18.22.0候选。Windows PR #1现场CLOSED、isDraft:true；42项未跟踪`.bun-build`与本地`AGENTS.md`不动、不提交。

**宿主与来源**：用户`update.auto`已把官方18.22.0→18.22.2装到原官方位置`~/.local/bin/omp`（auto-update.log“Updated to 18.22.2 at …/.local/bin/omp”），受管启动器仍为原shell脚本；`omp update`报告Already up to date，前后均18.22.2，SHA-256 `d02253f9f5e13bafa2af6a6a773cf7531019d37379b073a204b1be128b961458`与官方darwin-arm64资产digest相同。官方tag commit `e1ae2cc998efd1ca151b46ebefc0e0dab6c23c63`稀疏检出与npm源码逐字节比较：coding-agent 2010份一致（仅4个导出模板源按package.files排除）、utils131/Stats120/TUI472份全同。utils仅新增`bounded-json`，`getPluginsNodeModules`不变。本机插件起点`github:rockythink/omp-settings-zh`仍为18.20.3（上一轮未同步main），doctor 5/0/0，pi-xcode-mcp0.1.0不动。

**Settings**：632定义/471UI。新增`providers.webKeyless`（免密钥网页服务）、`live.endpoint`（实时语音端点，http(s)校验由官方执行）、`live.apiKey`（凭据标记保持）三项译文；`live.voice`由enum改为string且9个Codex音色降为建议项，说明改为可接受自定义端点音色，按新原文改译、音色名保持原文；`task.structured`（带Schema才有yield）、`browser.relay`/`browser.tern`（子代理除非显式`app`否则跳过）、`browser.cmux`（不用于子代理）原文变化改译。其余463项原文哈希不变、不重译。compiled TUI中文搜索/原生编辑/en-zh与effort参数隔离未重验。

**Commands**：89定义/98标识/9别名/27动态回调，commands:check漂移0。slash-commands目录仅`helpers/active-oauth-account.ts`（用量限额按API-key凭据行归属）变化，属执行侧；extensibility目录、`pi-tui/autocomplete.ts`不变。interactive-mode仅goal模式工具名单与重启命令变化；`^`模型提及新增末尾标点剥离（`resolveModelMentionToken`），不属斜杠补全且插件不译模型ID。compiled顶层列表、别名、动态状态与Tab/Enter交互未重验。

**Stats**：120源码，客户端仅`GainRoute.tsx`变化：新增来源`compaction`，来源列标签改为“Snapcompact imaged tool results”/“Snapcompact compaction (context freed)”，页头说明与空态提示改写；服务端gain-aggregator新读`snapcompact_compactions`表，计算归官方。插件替换6条范围说明模板与1条空态提示（898键/151通用模板＋9属性模板总数不变），新增仅作用于Gain“Source”列`.cell-primary`单文本节点的`statsGainSources`（2个固定标签），同文本出现在其他列仍为数据原文。throwaway无头Chrome（独占临时Profile）DOM驱动：zh译文、English恢复、其他列同文本不译、React替换节点后重译均通过；页面1建/1关、浏览器ESRCH、Profile删除。#17754 CLOSED/COMPLETED，#17758 MERGED（`febb2679…`），v18.22.2在其后4410提交、behind_by0；当前制品冷摄取实际Web未重验。

**回归**：`bun install`更新锁文件后完整`bun run check`71pass/0fail、2729断言，Settings471/471、Schema0，Commands89/89、98标识、漂移0，2069显示变更/3次恢复/源码网络0。真实官方18.22.2绝对路径`scripts/smoke-cli.ts`（本地link，无头独占Chrome，测试专属opener转交URL）首轮产品阶段与清理全部通过（5页建/关、两服务单监听器、cleanupErrors0、run树删除），但网络审计因新GET `https://registry.npmjs.org/@openai/codex/latest`失败关闭：来源为18.22.2新增`pi-catalog/wire/codex-version.ts`，无记录或超6小时时后台取`@openai/codex`最新dist-tag作Codex客户端版本，无凭据、非推理、在建连前被护栏拒绝。归类为官方新行为导致的驱动审计白名单过期（非插件回归），smoke按精确URL单列“Codex version GET”计数。第二轮通过：成功/人为断言失败预检、5页建/5关、两服务（54817/54823）各单监听器、compiled Bun1.4.4合并`--smol`与用户preload、doctor3/1/0、16目录GET/1 Codex版本GET/2身份GET/1无凭据HEAD在dispatch前拦截，推理0；浏览器/2服务/2opener PID均ESRCH，run树与私有preload目录删除，监听列表与开跑前基线一致。

**环境未验与恢复条件**：起始`computer.capabilities()`为screenLocked:true、secureInputApp loginwindow；前提未变，不重复完整最终矩阵（TUI三面交互、12页Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期、精确SHA冷GitHub安装）。不是插件回归或官方缺陷。解锁后固定18.22.2（或届时最新）宿主与最终SHA完整重验，通过全部门禁才tag/Release。Tern可选未验证，Windows排除，历史unknown独立审计。

**本轮资源**：开页阶段为Gain DOM驱动两次有效运行（各1页建/关，独占chrome-headless-shell，Profile在scratchpad并删除）及smoke两轮（run树`omp-native-posix-S8ODEA`、`omp-native-posix-29rBJy`，树外账本`<TMPDIR>/<run>.resources.json`；各5页建/关、独占Chrome退出、2服务/2opener闭合）。首轮smoke后pgrep基线差异的Chrome PID 50419为用户Chrome（父15778）渲染进程，非本轮资源、未操作。驱动失败：Gain驱动首次在about:blank读localStorage抛SecurityError、第二次夹具缺`header.topbar`致语言控件未挂载，两次均在finally关闭浏览器并删除Profile；未操作用户真实浏览器页面或既有服务。

## 18.22.0 定向适配（2026-11-17，未发布，由18.22.2取代）

起点本地main、origin/main均`91c2c7c6c8e190bb03b86eeabee969895d921b38`（18.20.3未发布候选，CI 43893352631 macOS/Linux成功）；最后正式Release仍[v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0)，相对该tag已有待发布候选。官方coding-agent/utils/Stats最新稳定版均18.22.0（中间18.21.0），构成新适配并取代18.20.3候选。Windows PR #1现场CLOSED、isDraft:true；42项未跟踪`.bun-build`与本地`AGENTS.md`不动、不提交。

**宿主与来源**：用户`update.auto`在本轮开始时把官方18.20.3→18.22.0装到原官方位置`~/.local/bin/omp`（auto-update.log“Updated to 18.22.0 at …/.local/bin/omp”；首个`omp --version`仍读到18.20.3，随即为18.22.0），受管启动器`~/.local/share/omp-settings-zh/bin/omp`仍为原shell脚本；经启动器`omp update`报告Already up to date，前后均18.22.0，SHA-256 `d185113d63eba23925e5d70ab661a424b827c06c98f8e766c3bf4ad62ddaff9a`与官方darwin-arm64资产digest相同。官方tag commit `3e8cff3b7ce19a805c11a26a6dd1703066435851`稀疏检出与npm源码逐字节比较：coding-agent 2000份一致（仅4个导出模板源按package.files排除）、utils130/Stats120/TUI470份全同。utils仅新增`getGhidraDir`与marked URL边界修复，`getPluginsNodeModules`不变。本机插件来源`github:rockythink/omp-settings-zh`（跟随main，现为18.20.3），doctor 5/0/0，pi-xcode-mcp0.1.0不动。

**Settings**：629定义/468UI。新增`tui.renderEmbeds`、`disassembler.backend`/`maxOpen`/`idleCloseSec`、`ghidra.installDir`/`python`六项译文；删除官方移除的`ida.enabled`/`maxOpen`/`idleCloseSec`；Kokoro→Phonon使`tts.localVoice`/`speech.voice`（12音色）、`tts.localSpeed`/`speech.speed`（0.8–1.3六档）与`speechgen.enabled`原文变化，`worktree.onExit`新增`force`，六项改译。其余456项原文哈希不变、不重译；无UI的`task.agentPrewalkAuto`不补译。compiled TUI中文搜索/原生编辑/en-zh与effort参数隔离未重验。

**Commands**：89定义/98标识/9别名/27动态回调，相对18.20.3无增删、原文与别名漂移0。命令文件仅`builtin-lifecycle.ts`（`/move`改调`rescopeSessionToCwd`）与`types.ts`注释变化；动态说明回调、`pi-tui/autocomplete.ts`、扩展补全类型不变。扩展lifecycle把非终态stop改为`agent_pause`映射，插件不订阅。compiled顶层列表、别名、动态状态与Tab/Enter交互未重验。

**Stats**：omp-stats 18.22.0相对18.20.3仅package.json版本/依赖号变化，120源码逐字节相同；译文、browser/mutations/preload不改。#17758合并提交`febb2679…`为v18.22.0祖先（behind_by0）；当前制品冷摄取实际Web未重验。

**回归**：`bun install`更新锁文件后完整`bun run check`71pass/0fail、2729断言，Settings468/468、Schema0，Commands89/89、98标识、漂移0，2063显示变更/3次恢复/源码网络0。真实官方18.22.0绝对路径`scripts/smoke-cli.ts`（本地link，无头独占Chrome，测试专属opener转交URL）：成功/人为断言失败预检、5页建/5关、两服务（62552/62558）各单监听器、compiled Bun1.4.4合并`--smol`与用户preload、doctor3/1/0、2个opener退出0、19命令组与bridge关闭、root与私有preload目录删除，cleanupErrors0；事后核对浏览器/服务/guard/bridge PID均ESRCH、端口无监听、监听列表与开跑前基线一致。16目录GET/2身份GET/1无凭据HEAD在dispatch前拦截，推理0。

**环境未验与恢复条件**：起止ioreg均`CGSSessionScreenIsLocked:true`；前提未变，不重复完整最终矩阵（TUI三面交互、12页Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期、精确SHA冷GitHub安装）。不是插件回归或官方缺陷。解锁后固定18.22.0（或届时最新）宿主与最终SHA完整重验，通过全部门禁才tag/Release。Tern可选未验证，Windows排除，历史unknown独立审计。

**本轮资源**：唯一开页/服务阶段为smoke，run树`omp-native-posix-efQHuG`、树外账本`<TMPDIR>/omp-native-posix-efQHuG.resources.json`；页面5/5、独占Chrome退出、2服务/2opener/bridge/19命令组闭合；未操作用户真实浏览器页面或既有服务。上游比较用的npm包与官方源码稀疏检出位于会话scratchpad，不在仓库。

## 18.20.3 定向适配（2026-11-16，未发布，由18.22.0取代）

起点本地main、origin/main均`568c964254436509238160be018ff64c85844176`（18.20.2未发布候选；`daeaafe`的CI 43729248898与`568c964`的CI 43729428636均macOS/Linux成功）；最后正式Release仍[v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0)，相对该tag已有待发布候选。官方coding-agent/utils/Stats/TUI最新稳定版均18.20.3，构成新适配并取代18.20.2候选。Windows PR #1现场CLOSED、isDraft:true；42项未跟踪`.bun-build`与本地`AGENTS.md`不动、不提交。

**宿主与来源**：用户`update.auto`已把官方18.20.2→18.20.3装到原官方位置`~/.local/bin/omp`（auto-update.log“Updated to 18.20.3 at …/.local/bin/omp”），受管启动器仍为原shell脚本；`omp update`报告Already up to date，前后均18.20.3，SHA-256 `979884efdb84d48ab0401279d3669e71c003922e3e0b50689b8901a4b356e85a`与官方darwin-arm64资产digest相同。官方tag commit `90935366da0c368a437da4343ae748b03a2ffe97`稀疏检出与npm源码逐字节比较：coding-agent 1977份一致（仅4个导出模板源按package.files排除）、utils130/Stats120/TUI463份全同。utils相对18.20.2仅turndown变化，`getPluginsNodeModules`不变。本机插件来源`github:rockythink/omp-settings-zh`（跟随main，现为18.20.2），doctor 5/0/0，pi-xcode-mcp0.1.0不动。

**Settings**：625定义/465UI。新增`mnemopi.recallRelevance`（auto/on/off三选项）、`mnemopi.embeddingQueryPrefix`、`mnemopi.embeddingInputType`三项译文，其余462项原文哈希不变、不重译；三项受`mnemopiActive`条件控制。compiled TUI中文搜索/原生编辑/en-zh与effort参数隔离未重验。

**Commands**：89定义/98标识/9别名/27动态回调。官方删除`seance.ts`/`/seance`，commands:check首轮报staleCommands`seance`，移除其译文后通过。builtin-collaboration（`/copy`改读viewSession）、builtin-marketplace（await选择器、errorMessage）为执行侧变化；动态说明回调、`pi-tui/autocomplete.ts`、扩展types不变，wrapper仅审批对abort响应。compiled顶层列表、别名、动态状态与Tab/Enter交互未重验。

**Stats**：omp-stats 18.20.3相对18.20.2仅package.json版本/依赖号变化，120源码逐字节相同；译文、browser/mutations/preload不改。#17754 CLOSED/COMPLETED，#17758 MERGED（`febb2679…`），v18.20.3在其后3695提交、behind_by0；当前制品冷摄取实际Web未重验。

**回归**：完整`bun run check`71pass/0fail、2729断言，Settings465/465、Schema0，Commands89/89、98标识、漂移0，2048显示变更/3次恢复/源码网络0；冻结安装无变化。真实官方18.20.3绝对路径`scripts/smoke-cli.ts`（本地link，无头独占Chrome，测试专属opener转交URL）：成功/人为断言失败预检、5页建/5关、两服务（51508/51514）各单监听器、compiled Bun1.4.4合并`--smol`与用户preload、doctor3/1/0、2个opener退出0、19命令组与bridge关闭、root与私有preload目录删除，cleanupErrors0；事后核对浏览器/服务PID ESRCH、端口无监听。16目录GET/2身份GET/1无凭据HEAD在dispatch前拦截，推理0。

**环境未验与恢复条件**：起始`computer.capabilities()`与ioreg均screenLocked:true、secureInputApp loginwindow；前提未变，不重复完整最终矩阵（TUI三面交互、12页Web/冷摄取/API/SSE/权限/费用边界、默认opener、Profile/生命周期、精确SHA冷GitHub安装）。不是插件回归或官方缺陷。解锁后固定18.20.3（或届时最新）宿主与最终SHA完整重验，通过全部门禁才tag/Release。Tern可选未验证，Windows排除，历史unknown独立审计。

**本轮资源**：唯一开页/服务阶段为smoke，run树`omp-native-posix-emgzv5`、树外账本`<TMPDIR>/omp-native-posix-emgzv5.resources.json`；页面5/5、独占Chrome退出、2服务/2opener/bridge/19命令组闭合；未操作用户真实浏览器页面或既有服务。上游比较用的npm包与官方源码稀疏检出位于会话scratchpad，不在仓库。

## 18.20.2 定向适配（2026-11-15，未发布）

起点本地main、origin/main均`770a1f9fbadaa4e6565363c5b914a38c6b3a8806`（18.20.0未发布候选，CI 43608717733成功）；最后正式Release仍[v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0)，相对该tag已有待发布候选。官方coding-agent/utils/Stats/TUI最新稳定版均18.20.2，构成新适配并取代18.20.0候选。Windows PR #1现场CLOSED、isDraft:true、mergedAt:null；42项未跟踪`.bun-build`与本地`AGENTS.md`不动、不提交。

**宿主与来源**：用户`update.auto`已把官方18.20.0→18.20.2装到原官方位置`~/.local/bin/omp`（auto-update.log原文“Updated to 18.20.2 at …/.local/bin/omp”），受管启动器仍为原shell脚本；经启动器的`omp update`报告Already up to date，前后均18.20.2，SHA-256 `e2de0974ce581bfcf2044ea795c712fa240fdf8304f7bdb4b3d81b154d2b57fc`与官方darwin-arm64资产digest相同。官方tag commit `7c49c11aa5bbaf3f418406583096168ad5b8c6dc`的完整Git树不截断，npm全部1980份coding-agent、130份utils、120份Stats、463份TUI源码Git blob一致，4个HTML源按package.files排除；安装后开发依赖与npm包src逐字节相同。utils的`getPluginsNodeModules`未变（dirs.ts仅新增Antigravity CLI目录），`update-cli`仅把`managedInstallName`移入新模块，更新目标选择不变。

**Settings**：622定义/462UI/9动态getter。新增`auth.unpausedProviders`、`todo.midRunNudges`、`commit.enabled`、`bash.allowedEnvVars`四项译文（含Antigravity选项与off/capped/backoff三选项），其余458项原文哈希不变、不重译；新增无UI项不补译。settings-ui仅新增`unpausedProvidersNotProject`条件，registry新增数组merge策略/pathScoped.itemType，均由官方执行。compiled TUI中文搜索/原生编辑/en-zh与effort参数隔离未重验。

**Commands**：90定义/99标识/9别名/27动态回调，新增`/commit`译文（其handle生成提交提示词，不在验收中执行）。动态说明回调源码不变；`/switch`补全每次按键调用`modelRegistry.retryUnavailableDiscovery()`，`ModelMentionCompletion`新增可选`pending`，插件bind透传原能力。首轮完整check 70/1：switch回归夹具缺该宿主方法而抛TypeError（夹具过期，非产品回归），补上方法后通过。compiled顶层列表、别名、动态状态与Tab/Enter交互未重验。

**Stats与官方修复**：120源码；新增官方Spotlight worker，构建移出服务线程并串行排队；客户端Costs/Gain/Providers与range/series改按本地日历日，3条“Per UTC day…”说明改“Per day…”，译文同步替换（旧键删除）。stats-cli/openPath、query/query-store/live不变。#17754 CLOSED/COMPLETED，#17758 MERGED（merge `febb2679…`），tag在其后3576提交、behind_by0；当前制品冷摄取实际Web未重验。

**回归**：冻结安装无变化；完整`bun run check`71pass/0fail、2739断言，Settings462/462、Schema0，Commands90/90、99标识、漂移0，2035显示变更/3次恢复/源码网络0。真实官方18.20.2绝对路径`scripts/smoke-cli.ts`（本地link，无头独占Chrome，测试专属opener转交URL）：成功/人为断言失败预检、5页建/5关、两服务各单监听器、compiled Bun1.4.4合并`--smol`与用户preload、doctor3/1/0、2个opener退出0、19命令组与bridge关闭、root与私有preload目录删除，cleanupErrors0；16目录GET/2身份GET/1无凭据HEAD在dispatch前拦截，推理0。另用独立驱动（只记录URL的测试opener，未开页、不作opener证据；外连护栏preload）对照原版与源码包装入口：`/api/stats/spotlight` 24h/7d/all均200且内容相同（空数据1380字节），各单监听器，包装HTML注入，worker进程未加载BUN_OPTIONS preload（3条标记均主线程），外连尝试0，两服务SIGINT退出130、端口与进程组关闭。

**环境未验与恢复条件**：起止两次`computer.capabilities()`均screenLocked:true、secureInputApp loginwindow；不能安全建立真实系统默认opener页面归属与正常/失败回收基线，前提未变，不重复完整最终矩阵（TUI三面交互、12页Web/冷摄取/API/SSE/权限/费用边界、Profile/生命周期、精确SHA冷GitHub安装）。不是插件回归或官方缺陷。解锁后固定18.20.2宿主与最终SHA完整重验，通过全部门禁才tag/Release。Tern可选未验证，Windows排除，历史unknown独立审计。

**本轮资源**：run `omp-maintenance-20261115-bf87e044`树外账本`/tmp/<run>.resources.json`。smoke两次（第二次验证驱动诊断改动）各5页建/关、独占Chrome退出、2服务/2opener/bridge/19命令组闭合；Spotlight驱动2服务闭合；未操作用户真实浏览器页面或既有服务。驱动失败：首次Spotlight驱动因运行目录未建ENOENT（未启动任何进程）；Spotlight子账本误放在运行树内随树删除，结果已转录到主账本；维护中误执行一次`git stash -- package.json bun.lock`，立即`stash pop`恢复且stash列表为空，无内容丢失。

**CI**：适配提交`e9eeca6`的[CI 43728773527](https://github.com/rockythink/omp-settings-zh/actions/runs/43728773527)两次尝试均Linux成功、macOS失败：compiled smoke第一个Stats阶段官方自动opener把原URL交给bridge后退出1，独占headless页停在about:blank，guard未登记，驱动按设计失败关闭（cleanupErrors4；runner为一次性VM）。旧驱动不输出bridge失败原因，原因未取得；不是已证实的产品回归，也不算通过。随后只给`scripts/smoke-cli.ts`加入bridge失败原因与页面错误输出（产品代码不变），`daeaafe`的[CI 43729248898](https://github.com/rockythink/omp-settings-zh/actions/runs/43729248898) macOS/Linux均成功、macOS smoke通过。按2/3失败记为macOS runner上间歇性驱动/环境失败，后续出现时以新诊断定位；最终发布前须在最终SHA重新取得CI成功。

## 18.20.0 定向适配（2026-11-14，未发布，由18.20.2取代）

起点本地main、origin/main与远端main均`9c0d0eb6cea213687e910449f99b222f55a636be`，对应正式[v18.19.0](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.19.0)；其精确提交[CI 43250200358](https://github.com/rockythink/omp-settings-zh/actions/runs/43250200358)的macOS/Linux成功，相对该tag原无待发布候选。官方及coding-agent/utils/Stats最新稳定版均18.20.0，形成新适配候选。Windows PR #1现场CLOSED、isDraft:true、mergedAt:null；既有42项未跟踪内容不动、不提交。

**宿主与来源**：本机官方已是18.20.0，实际`omp update`报告Already up to date，前后版本不变；SHA-256 `2b1309b06a743ae939708f939b63f75c7a436ed08c7953309f0e387e0c793ead`与官方darwin-arm64资产相同。受管启动器仍为原shell脚本；本机插件起点为GitHub来源18.19.0、doctor5/0/0，pi-xcode-mcp0.1.0不动。固定官方tag commit `c308970263ae13744ea15ab67302e3dac840e266`，完整Git tree不截断，npm全部1962份coding-agent、130份utils、119份Stats、463份TUI源码Git blob一致，4个HTML源按package.files排除。开发依赖、宿主范围、版本及来源同步至18.20.0；最终本机同源升级与CI以交付现场为准。

**Settings**：615定义/458UI；新增`encourageEdits`与`find.verifyModel`两项译文，复核`model.toolCallLoopGuard.exemptTools`的write分发xd://设备名说明，其余455项不重译。新增无UI的`find.hitThreshold`不补译；完整非纯类型相对注册图64文件/114边中仅tools/settings、session/settings、spotlight/types变化。9动态getter、选项value/默认值、凭据/项目权限、原生保存与共享effort原文隔离保持；官方新增Find分组保持英文。当前compiled TUI中文搜索/原生编辑/en-zh与effort参数隔离未重验，不能继承18.19.0交互通过。

**Commands**：89定义/98标识/9别名/27动态回调，30个命令文件逐字节不变，扩展类型与动态说明合同保持；interactive-mode仅删除Todo自动结算，runner变化为context投影记录，不改补全接口。官方TUI autocomplete将技能名中段精确命中从1000降为900，避免`/job`中段技能压过内置`jobs`；插件不复制排序。throwaway官方provider源码消费者实测zh/en/zh下裸/、/job、/skill:、/skill:alpha，同步/异步候选与原provider顺序相同，/job首项jobs，展开技能描述原样，applyCompletion逐候选结果相同；完整check补充动态状态/有效tier/真实键位/partial/取消/可选能力。compiled顶层列表、别名、动态状态与Tab/Enter交互未重验。

**Stats与官方修复**：119源码中仅db、spotlight-aggregator、spotlight-ingest、spotlight-measures变化：多窗口read的存储、隐藏行/后续读取编辑归因、按窗口排名质量；95客户端逐字节不变，stats-cli/openPath与query/query-store/live保持。898键、151通用模板＋9属性模板、6个限定原因标签与browser/mutations/preload不改。#17754现场CLOSED，#17758现场MERGED，tag在merge之后3024提交、behind_by0；修复源码保持。当前制品冷摄取实际Web未重验，不能写成失败或以旧warm-state代证。

**回归**：冻结安装及完整check通过，71pass/0fail、2729断言，Settings458/458、Schema0，Commands89/89/98标识、漂移0，2017显示变更/3次恢复/源码网络0。隔离HOME、PI_CODING_AGENT_DIR、命名Profile/XDG/TMPDIR及cwd，真实官方绝对路径与源码包装入口的stats --json/--summary四进程stdout/stderr/退出状态逐字节一致；另一次--version为18.20.0，真实入口preload记录Bun1.4.4、已有--smol与用户preload执行，网络尝试0。这不代证Web注入、单监听器、API/SSE或Profile物理迁移门禁。

**环境未验与恢复条件**：本轮`computer.capabilities()`实测screenLocked:true、secureInput为loginwindow，原生AX窗口不可用，不能安全建立默认系统opener页面归属及正常/失败清理基线。该环境前提未解除，未启动真实浏览器、opener、Stats监听服务或完整TUI/Web/冷安装矩阵；不是插件回归或官方缺陷，也不把未测试记成功能失败。解锁后先实测受管页面正常/人为失败回收，再固定目标宿主与最终SHA，完整重验适用三面、默认opener、冷摄取、API/SSE/权限/费用边界、Profile/生命周期及最终macOS/Linux CI与精确SHA冷GitHub安装，通过全部门禁才实际tag/Release。Tern可选未验证，Windows排除，历史unknown独立审计。

**本轮资源**：run `omp-maintenance-20261114-05f3eb18`先建树外账本。页面创建/关闭/已知本轮残留0/0/0，独占浏览器/opener/Stats监听服务0，未分配Web端口；不触碰用户既有页或服务。五个定向compiled/包装命令均登记PID/独占进程组并确认ESRCH；临时来源、脚手架与运行树在交付前回收，证据账本单独保留。正常/失败网页清理预检本轮未启动，不追认为通过。最终资源结算、提交与本机同源升级结果见交付现场；源码候选编号和main推送不等于发布。

## 18.19.0 适配（2026-11-12）

起点本地/远端main均`6afe46a68eb67a6698a8a28ccaebeaa099dd6f3c`=已发布[v18.18.8](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.18.8)，CI 43053043836成功；相对该tag无待发布候选。官方18.18.9与18.19.0相继发布，coding-agent/utils/Stats/TUI最新稳定版均18.19.0，构成新适配。Windows PR #1现场CLOSED、isDraft:true、mergedAt:null；工作区既有未跟踪`.bun-build`临时件与`AGENTS.md`不动、不提交。

**宿主与安装**：用户`update.auto`的官方worker于23:00把18.18.9→18.19.0装到官方原位置`~/.local/bin/omp`（`auto-update.log`原文“Updated to 18.19.0 at …/.local/bin/omp”）；受管启动器仍为11-11写入的shell脚本且与state记录逐字节一致，18.18.8修复在真实后台更新中生效。受管`omp update`报告Already up to date，`omp --version`前后均18.19.0，SHA-256 `d469628a…`匹配官方darwin-arm64资产。本机插件为GitHub来源18.18.8（另有pi-xcode-mcp0.1.0不动）。

**来源**：官方tag commit `04cd1a7549a02d62ad1d24826198d52507595683`的源码与npm全部1955份coding-agent、130份utils、119份Stats、463份TUI源码逐字节一致，4个HTML源按package.files排除。

**Settings**：453→456UI。新增`task.autoParallel`、`task.steps`、`browser.webkit`、`browser.webkitPath`，删除`task.file`，6项原文变化（`ask.timeout`、`browser.enabled/cdpUrl/headless/tern/freezeOnTurnEnd`），其余446项不重译；无UI的`launch.persist`、`systemPromptTemplates`不补译，registry仅注释变化。真实compiled（隔离HOME/Profile，官方18.19.0，本仓库link，无凭据并启用网络护栏）：中文搜索“自动并行”命中Tasks新项且说明为新译；枚举面板显示关闭/建议/开启三项中文选项与说明，Esc后config.yml不变；“顺序任务步骤”原生保存false→true→false写入隔离config.yml；“WebKit”搜索4项、“Ask 超时”新说明正确；同进程`/settings-language en`后显示官方“Auto Parallel”原文，`zh`后中文搜索恢复；`/effort `参数说明保持官方英文（含`(current)`）。

**Commands**：89定义/98标识/9别名/27动态回调，静态门禁漂移0；30命令文件4份变化（`/browser`应用模式、`/session delete`新建会话、`/mcp`移除Smithery子命令、注释），27动态回调源码、`pi-tui/autocomplete.ts`与扩展类型不变。真实compiled（`--model anthropic/claude-opus-5-5`无凭据）逐一输入98名称/别名：97行中文，`force:`按官方进入参数阶段（`/force`为“强制工具：12 个启用的工具”）。model/models/switch显示“模型：anthropic/claude-opus-5-5”原ID；⇧⇥使effort high→xhigh→max且中文；plan开启“计划：开启（PLAN.md）”/“计划审核：可用”，再次/plan为官方暂停（English“Plan: off”↔“计划：关闭”）；loop开启后“循环：已暂停”、再次关闭；`skill:`“2 项技能”，展开后技能说明英文原样；`@Requ`与`@docs 空格/`文件名原样；`/setti`+Tab补全`/settings`后Enter打开原生面板；en/zh往返九项逐一对照恢复。

**Stats**：客户端仅`spotlight/Overhead.tsx`变化（失败原因列、原因标签、`N results`悬停、Stencil未登录提示），服务端新增失败原因列与聚合；query/query-store/live/api与18.18.8逐字节相同。插件新增5键、1通用模板、6个限定列的原因标签（898键/151+9模板）及`browser.ts`列识别。网页驱动（隔离HOME合成2项目4会话17请求，Spotlight实验含no_credential×2、timeout×2、http_502、transport失败；测试专属opener把真实URL交给独占headless标签）：原版与包装各1监听器，包装BUN_OPTIONS合并用户guard与私有preload（位于隔离TMPDIR）；默认中文；12页zh/en/zh稳定且English与原版归一化逐页相同；失败原因列中文表头/说明、“未登录/超时/网络”标签与“N 条结果”悬停，`HTTP 502`、百分比原样，提示句中文且`/login`、`STENCIL_API_KEY`原样，English与原版逐字相同；请求抽屉标签中文、模型与错误原文保留，工具名`Requests`保留；`g m`跳转、语言控件方向键、390px两按钮可见；追加请求约1秒后同文档无刷新18→19行；English经刷新、路由与同origin重启保持；37份API仅`/api/status`同步计数不同；17组HTTP边界状态一致（跨Host/Origin原样、OPTIONS无CORS、judge 405/403、close 405/403/404、sync 405、身份头非授权），仅SPA回退HTML因注入脚本长度不同；SSE心跳15002/15005与15002/15002ms；三服务SIGINT退出130、端口关闭、进程组消失、私有目录消失。`stats --json/--summary/--help/-j`、`--version`、`--port 99999`原版/包装stdout/stderr/退出码逐字节相同，日志opener未被调用。

**冷摄取**：原版与包装各用无`stats.db`的新home，首个`/api/stats/recent`延迟3.5秒：首帧0行，约3.5秒后官方自动再次请求，UI与API均19行，同文档无刷新/轮询。

**默认opener与Profile**：隔离HOME中新zsh登录交互shell在path_helper后解析受管omp与`/usr/bin/open`；用户真实Chrome正常与故意断言失败两次各恰新增1个`http://127.0.0.1:<port>/#/overview?range=24h`标签，页面HTML含注入脚本，单监听器；按原生window/tab ID关闭后标签集合回到基线，服务SIGINT结束、端口关闭、进程组消失。命名Profile`qa-maint`（含/不含XDG）：compiled`getPluginsNodeModules()`为`~/.omp/profiles/qa-maint/plugins/node_modules`，state.main为逻辑路径；物理目录v1→v2且不relink后新进程仍加载、state不变、summary输出相同；zsh登录shell解析启动器；dry-run保留、正式卸载撤销启动器与PATH块。缺SHELL/USER/LOGNAME时按账户shell（dscl为zsh）写入`.zprofile`/`.zshrc`。

**compiled smoke**：首轮（本地link）通过，5页建/关、两服务单监听器、合并`--smol`与用户preload、2个opener退出0、19命令组回收、cleanupErrors0；但发现独占Chrome在用户临时目录留下Chrome目录（macOS版Chromium不读TMPDIR）。试验证明设置`MAC_CHROMIUM_TMPDIR`后Chrome临时目录落入运行树，已写入smoke驱动；修正后第二轮同样通过且无可归属本轮的用户临时目录残留。

**驱动失败与更正（均非产品回归）**：首个TUI会话停在setup交接帧，SIGTERM退出143后重启；pyte差量残帧需SIGWINCH重绘后判读。`/transcript`纯描述命中Enter未执行`/dump`，官方随后把它当作提示提交，因无凭据在发请求前报“No API key found”；全程网络审计79 GET/19 HEAD均在建连前拦截，推理POST 0。网页首轮无刷新更新探针读错统计位、私有目录检查看错目录（实际在隔离TMPDIR），改用请求行与API计数、核对TMPDIR后通过。**归属更正**：清理Chrome残留时删除了2个仅含`.keep-directory`的空`TemporaryDirectory.*`，事后测得该类目录由无关后台进程每分钟创建（累计约4.1万），并非本轮资源；Chrome命名目录的归属正确（其一经试验profile的SingletonSocket链接证实）。

**资源**：run `omp-maintenance-20261112-75948335`账本在树外。TUI 4个PTY会话进程组0存活；网页驱动4次运行各4页建/关、独占headless Chrome退出、cleanupErrors0，6个Stats服务与2个默认opener服务全部SIGINT退出、端口关闭；真实Chrome自有标签2/2按ID关闭，用户原有标签与既有服务（含用户自己的`omp stats` 3847）未操作。冻结安装与完整`bun run check`：71pass/0fail、2729断言，Settings456/456、Schema0，Commands89/89、98标识、漂移0，2013显示变更/3次恢复/源码网络0。

**发布判定**：最终提交的macOS/Linux CI、精确SHA干净GitHub安装与tag/Release实际结果以GitHub Release为准；任一失败不发布。Tern路径未验证，Windows不纳入，历史unknown继续审计。

## 18.18.8 适配与启动器修复（2026-11-11）

起点本地/远端main均`004f42c9b9c118005bae33791d2ec62bbded48ee`=已发布[v18.18.6](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.18.6)，CI 42848381626成功；相对该tag无待发布候选，上游coding-agent/utils/Stats最新稳定版均18.18.8，构成新适配。Windows PR #1现场CLOSED、isDraft:true、mergedAt:null；既有未跟踪内容不动。本轮由Orca每日任务宿主PID 46097运行，无并行维护者。

**安装漂移与插件缺陷**：用户配置`update.auto: true`；本宿主23:00:33启动后，官方worker在23:00:49把18.18.8（sha256 `8de03d5f…`，与官方darwin-arm64资产一致）装到PATH首位的`~/.local/share/omp-settings-zh/bin/omp`（`~/.omp/update/auto-update.log`原文“Updated to 18.18.8 at …/omp-settings-zh/bin/omp”），官方原位置仍18.18.6。插件启动器只在显式`update`时调整PATH，worker继承发起进程PATH，故被覆盖；18.18.6插件下次加载会因“拒绝覆盖”使扩展失败。分类为插件回归（18.17.0官方新增update.auto后暴露），非官方缺陷。修复：启动器exec前按`-ef`移除自身目录，扩展在首个await前同步移除（规范化路径/dev+ino），被原生可执行文件替换时unlink后写回并提示一次。插件扩展满足官方延后绑定条件，`loadDeferredExtensions`与`runAutoUpdate`并发，进程内移除为尽力而为，启动器层确定。真实compiled官方worker：对照组（启动器目录在PATH首位、直接运行官方）复现覆盖；修复组首次因实验PATH含`//`仍被覆盖（暴露字符串比较缺陷），改文件身份匹配后，补丁更新到隔离官方位置18.18.8、启动器sha不变；对照组被替换的真实二进制经新代码恢复为启动器（新inode、内容等于state记录、官方副本不变）。本机经官方`omp update`（官方目录优先）更新原位置到18.18.8，cmp确认被替换文件与之逐字节相同后移除，用已安装18.18.6插件自身install入口恢复启动器；`omp`重新解析为启动器、state一致。已安装18.18.6插件仍有缺陷，须升级到本版本。

**来源**：官方tag commit `679691a78141de0dd6ba1b7a5d5c1b1d7d967a63`的Git blob与npm全部1940份coding-agent、130份utils、119份Stats、463份TUI源码匹配，4个HTML源按package.files排除。coding-agent 49文件变化、utils仅`dirs.ts`删除未用的`getConfigAgentDirName`、Stats包0变化、TUI 12文件（新增`app.ask.note`键位等）。

**Settings**：604→607定义、450→453UI；官方删除`codexResets.autoRedeem`、`claudeResets.autoRedeem`，新增Codex 5h/每周与Claude 5h/每周/Fable五项按窗口同意设置（旧值由官方迁移，Fable保持unset；无询问界面时unset不再自动消耗）。新译5项、删2项，其余448项不重译，9动态getter不变。真实compiled（隔离HOME/Profile/XDG，官方18.18.8，本仓库link）：中文搜索“自动兑换”命中5项新设置；枚举面板显示新说明与三个中文选项，Esc不写配置；布尔“鼠标点击聚焦”原生保存false→true→false写入隔离config.yml，中文说明保留实际`⇧`；同进程en/zh往返面板与搜索恢复；同一已挂载中文的进程中`/effort `参数说明保持官方英文。

**Commands**：89定义/98标识/9别名/27动态回调，静态门禁漂移0；30命令文件、`pi-tui/autocomplete.ts`不变，扩展接口仅新增可取消`session_before_shutdown`与表单notes。真实compiled逐一输入98名称/别名：97个补全行为中文，`force:`别名进入官方参数阶段不显示自身行（规范命令`/force`为“强制工具：12 个启用的工具”）。顶层`/`、`skill:`“2 项技能”及展开后第三方技能英文原文、`@`文件名/路径原样；plan开启显示“计划：开启（PLAN.md）”与“计划审核：可用”、loop“开启（等待下一条提示）”、⇧⇥ effort high→xhigh→high均中文且值原样；`/setti`+Tab补全`/settings `后Enter由原provider打开原生面板；en/zh往返列表恢复。纯描述命中`/transcript`时Enter未执行`/dump`（descriptionMatch保护）。

**Stats**：官方Stats包、`stats-cli`、`openPath`逐字节不变，893键/159模板不改。compiled smoke（本地link）：成功/人为断言失败预检、5页建/关、两服务单监听器、合并`--smol`与用户preload、私有目录0700/0600、doctor、dry-run/卸载，19命令组与2个测试opener（退出0）回收，cleanupErrors0，推理尝试0。独立网页驱动（隔离HOME合成2项目4会话16请求，测试专属opener把真实URL交给受管headless标签）：原版/包装各一监听器，每次启动恰1次opener；37份完整API（16请求详情、4 trace）仅`/api/status`本进程同步计数不同（原版首次摄取32、包装复用库0）；17组HTTP边界全等（跨Host/Origin原样、OPTIONS无CORS授权、judge/cancel/close/sync方法与操作头、身份头非授权）；SSE心跳原版15002ms/包装15001ms。12页zh/en/zh稳定且English与原版归一化逐页相同；`Requests`工具、错误原文、模型ID保持原文；English经刷新、路由、同origin重启保持；`g m`跳转、390px中文与两按钮、请求抽屉中文标签且数据原样；追加请求约1秒后同文档无刷新UI更新且仍中文；三服务SIGINT退出130、端口关闭，官方进程外部fetch0。`stats --json/--summary/--help`、`--version`、`--port 99999`、未知参数原版/包装stdout/stderr/退出码逐字节相同。真实PTY Ctrl+C（ISIG on、VINTR 0x03、前台组为子进程）、SIGTERM、SIGHUP下包装以对应信号退出，启动器SIGKILL后guard 1.1秒内关端口，私有目录全部消失。

**默认opener**：隔离HOME中新zsh登录交互shell在path_helper后解析受管`omp`与`/usr/bin/open`；用户真实Chrome每次恰新增1个`http://127.0.0.1:<port>/#/overview?range=24h`标签，按原生window/tab ID关闭；正常与故意断言失败分支都回到标签基线，服务SIGINT退出、端口关闭、进程组消失。只读基线确认信号实验未打开任何127.0.0.1页。

**驱动失败保留（均非产品回归）**：首个TUI会话停在setup交接帧，SIGTERM超时后对本轮PID/进程组SIGKILL；回收阶段未持续读PTY导致后续两次也升级SIGKILL，改为等待期间读PTY后为143。pyte差量渲染残帧、输入残留（如`/g/loop`）造成误判英文/缺行，验证清空后重测为中文；这种非标准中间文本输入下官方候选无nativeDetail，插件按设计回退原文。加入技能后官方后台技能描述压缩16次POST，以及误把`/transcript`作为提示提交后的23次重试POST，均由护栏在建连前拒绝（占位非凭据key，无socket、无费用），但违背本轮“不发送模型请求”约束，单列。网页驱动：preload误拦截opener回环fetch、语言/请求行不可点、同端口重启opener计数复用、仅API未观察UI更新等首轮失败，均先关页再停服务且端口/进程组核实关闭，修正后整轮重跑通过。

**资源**：run `omp-maintenance-20261111-d6f3ab2f`账本在树外。smoke 5/5页、网页驱动每轮1页均关闭，各独占headless Chrome退出；TUI 6会话进程组0存活；所有Stats服务端口关闭；真实Chrome自有标签2/2按ID关闭，用户原有标签未操作。冻结安装与完整`bun run check`：71pass/0fail、2727断言，Settings453/453、Schema0，Commands89/89、98标识、漂移0，2000显示变更/3次恢复/源码网络0。

**首个最终提交CI失败**：`65119c4` CI 43052519294 macOS成功、Linux失败1项——自愈测试断言“恢复后inode号不同”，Linux在unlink后立即复用同一inode号，断言不能证明“未就地改写”。产品代码无误（macOS与真实compiled恢复均通过），属测试缺陷；改为恢复前持有被替换文件的打开句柄、恢复后句柄仍读到原ELF字节，一次性对照证实就地写入会让句柄读到新内容而unlink后不会。

**发布判定**：最终提交的macOS/Linux CI、精确SHA干净GitHub安装、命名Profile/XDG及tag/Release实际结果以GitHub Release为准；任一失败不发布。Tern路径未验证，Windows不纳入，历史unknown继续审计。

## 18.18.6 完整验收（2026-11-10）

起点本地/远端main均`d1bc27818f73d8a75362d750524ac618219bfa2f`，该精确提交CI [42243778372](https://github.com/rockythink/omp-settings-zh/actions/runs/42243778372)成功；正式Release仍v18.12.6，候选相对其有实际未发布适配。Windows PR #1现场CLOSED、isDraft:true、mergedAt:null；42项既有未跟踪内容不动。

**旧阻塞解除**：`ps`现场查询PID 52913、52914与原工具宿主22829均不存在，2026-11-03的驱动僵尸已随原宿主退出闭环；不是由本轮kill或全局waitpid完成，原失败记录保留。冷摄取#17754 closed，#17758 merged，稳定tag在合并提交之后1820提交、behind_by0。

受管`omp update`报告已最新，前后均`omp/18.18.6`（本机已先于本轮被官方自动更新到该版本）；SHA-256 `ed2e63eb43888eb76cb1409b245b1db4557c94dfad52dc545c9aaca01ebce82d`匹配官方darwin-arm64资产。coding-agent/utils/Stats最新稳定版均18.18.6，精确同版依赖、最低Bun1.4.4。固定官方commit `9058ab9d229663e229e2867824ba6df6f21e9e59`的Git blob与npm全部1937份coding-agent、130份utils、119份Stats、463份TUI源码匹配，4个HTML源按package.files排除。

**Settings**：602→604定义、450UI不变；`gc.strip`/`gc.stripAfterDays`无UI不补译。4项原文变化：`lsp.enabled`（集成范围与`--no-lsp`）、`mnemopi.dbPath`（`~`语义）、`task.eager`（只影响主Agent）、`tui.mouse`（滚轮不再靠Shift滚动，须用键盘回滚或关闭）；其余446项不重译，9动态getter。完整注册导入图63文件/112边，6份变化逐份审阅；`spotlight.experiment.holdout`默认0.15→0.05无显示文案变化，由官方执行。真实compiled：中文搜索命中新版`鼠标点击聚焦`并显示新译文与实际⇧键位；布尔原生保存false→true→false写入隔离config.yml；枚举面板Esc取消不写配置；同进程en/zh往返面板与搜索恢复；`/effort `参数保持官方英文。`composer.shape`等宿主动态选项按设计保留英文。

**Commands**：89定义/98标识/9别名/27动态回调；30命令文件仅`builtin-lifecycle`的`/restart`说明与`helpers/logout`参数重构变化，`pi-tui/autocomplete.ts`逐字节不变。真实compiled逐一输入全部98名称/别名，均显示中文、无缺失；plan/plan-review、loop、model、switch、effort、skill:数量、第三方与技能说明英文边界、`@`文件和`/switch `参数不译；Tab补全后Enter由原provider打开原生面板；`/transcript`纯描述命中Enter未误执行；en/zh往返恢复。自定义F6/F7/F8键位实测；SDK创建零请求idle子会话后经Hub聚焦，model/switch/effort跟随Sonnet/low并由F8改medium，F7退出后主会话恢复Opus/high。`annotate`为官方捆绑/外部说明，非BUILTIN注册表，按原文保留。

**Stats**：119源码/95客户端，客户端逐字节不变，仅server/parser/trace/shared-types变化，893键/159模板、browser/mutations/preload不改。实际compiled真实Chrome：cold ingestion原版与包装均确认无stats.db启动，保留真实首响应仅延迟交付3.5秒，GET0→SSE版本1,2→自动GET16，UI/API16，无刷新/轮询；12导航zh/en/zh全部往返一致，English与原版页面归一化后逐页相同；41份完整API（含16请求详情与会话trace/Spotlight）与原版逐值一致；23组HTTP边界全等（含跨Host/Origin原样、judge 405/403、close 405/403/404、身份头非授权）；原/包装SSE心跳15002/15003ms；双项目16→17自然更新与UI刷新；请求抽屉、追踪三模式与span详情、图表、390px菜单、Tab与g键跳转、English刷新/路由/同origin重启保留均实测。同名数据（Requests/Filter工具、`Requests failed: Overview timeout`错误、路径）保持原文。Frustration预估对话取消，judge POST 0。`Most used: <工具>`、`Most tokens: <服务商>`、`52.9% of requests · <服务商>`、筛选`All`等混合数据提示按既有安全回退保留英文；No judge model错误为服务端原文。

**生命周期**：真实PTY Ctrl+C（ISIG on、VINTR 0x03、前台组为子进程）原版130、包装信号退出，端口闭合；INT/TERM/HUP 130/143/129，native SIGKILL 137，launcher SIGKILL 137且guard在3.9秒内清理；父进程消失后native/端口回收，所有私有目录与guard消失。新增`reused`路径：原版/包装owner与second四种组合均0.6秒exit 0、原URL opener一次、owner不受影响、无private残留。`stats --json/--summary/--help`、`--version`、`--port 99999`、未知参数原版/包装stdout/stderr/退出码逐字节相同。单监听器lsof确认。

**默认opener与安装**：新zsh登录交互shell解析受管omp与`/usr/bin/open`，真实Chrome各恰好新增1个`http://127.0.0.1:<port>/#/overview?range=24h`标签，按原生window/tab ID关闭，正常与故意断言失败分支都回到基线。compiled smoke（本地link）5页建/关、两单监听器服务、私有目录0700/0600及合并flags/preload、doctor、dry-run/卸载通过，cleanupErrors0。Profile/XDG 4组合及缺SHELL/USER/LOGNAME：compiled `getPluginsNodeModules`稳定路径、cache-v1物理移动到v2且不relink后插件仍加载、state.main保持逻辑路径、dry-run保留、标准卸载撤销launcher与PATH块；macOS上XDG不改变路径。

**驱动失败保留**：首次TUI PATH未含官方目录，插件按合同失败关闭；probe曾拦截含`/settings`的input；前三次TUI各16次后台技能描述压缩POST在建连前被拒（agent_start0、无实际发送），预置官方格式缓存后POST 0。web首轮护栏误伤测试opener，且启动失败路径未进finally，遗留2个本轮原版Stats进程，已按账本PID+端口+argv定向回收并确认端口关闭；驱动已修正。第二轮背景标签IntersectionObserver超时4阶段；`reuse-path`初判超时系护栏拦截本机身份探测，放行后四组合通过。均非产品回归。

**资源**：run `omp-maintenance-20261110-b3226a7e`账本在仓库外。web修正后5轮浏览器页面15/15关闭、服务20/20停止且端口确认关闭，独占headless浏览器退出，cleanupErrors0；真实Chrome自有标签2/2按ID关闭，用户原有页面未操作。`bun install --frozen-lockfile`与完整`bun run check`通过：69pass/0fail、2713断言，Settings450/450、Schema0，Commands89/89、98标识、漂移0，1973显示变更/3次恢复/源码网络0。

**发布判定**：本提交的macOS/Linux CI、精确SHA干净GitHub安装及tag/Release实际结果以GitHub Release为准；任一失败不发布。Tern路径未验证、不宣称支持，Windows不纳入，历史unknown继续审计。

## 18.17.0 定向维护（2026-11-06，未发布）

起点本地main、origin/main与远端main均`e25b12f73fd6cba4a6e4898357023fb61f853a1b`；[该精确提交CI](https://github.com/rockythink/omp-settings-zh/actions/runs/42051407828)的macOS/Linux均成功，上一轮macOS runner容量阻塞已解除，不沿用旧失败结论。正式tag/Release仍[v18.12.6](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.12.6)，候选相对其有实际未发布适配；Windows PR #1现场CLOSED、isDraft:true、mergedAt:null。42份既有未跟踪内容不动，不纳入提交。

官方coding-agent/utils/Stats最新稳定版独立查询均18.17.0，精确同版依赖、最低Bun1.4.4。受管`omp update`首次patch下载180秒截止143，真实版本仍18.16.0；随后官方支持的`omp update --force`完成patch/校验与安装，真实版本18.17.0，SHA-256 `51f2836f267a8ba6c12cfb50f80e75f0301ccfb1bd53535fc6f9df03199da364`匹配官方darwin-arm64资产。真实compiled在隔离环境运行`--version`时实际执行已有`--smol --preload`探针，内嵌Bun1.4.4；这只证明入口预加载，不代证Stats Web包装/合并合同。

固定官方commit `75e7801e247d4e3263439d4cc08ccad60dc64bdd`的完整Git树与npm全部1928份coding-agent、130份utils、119份Stats、457份TUI源码Git blob匹配；四个HTML源按package.files排除。更新后的实际开发依赖全量源码再与上述来源逐字节相同。隔离依赖解析首次180秒截止，指定官方registry重试成功；不修改官方安装资源或使用自编译宿主。

**Settings**：582→602定义、438→450 UI，12新增/7原文变化，原431项不重译，9动态getter保持；完整非类型相对注册导入图112边/63来源（含提示资源）独立检查。覆盖Motion/加载间隔/帧率/彩色Markdown/Shell可视化、自动更新、chillax、Responses WebSockets、ovnfs、子代理线程、扩展记录块呈现、Spotlight实验；textVerbosity默认medium→low、edit.mode新增none及隔离auto说明由官方执行，插件仅更新元数据/哈希，不启用功能、不改配置、凭据、protocolDefault、项目授权或保存。完整契约/恢复/effort参数原文隔离回归通过；新版compiled面板未重验。

**Commands**：88→89定义、97→98标识，新增unpin；9别名/27动态回调、既有静态原文保持。独立审查同步裸/与skill折叠、async/partial/AbortSignal、viewSession/有效tier/实际键位和descriptionMatch；透明保留新可选`trySyncModelMentionCompletion`，不翻译模型/effort或改排序插入。完整门禁89/89、漂移0。throwaway真实官方provider源码场景完成zh/en/zh候选→冒号ID规范插入→no-match清除→slash参数优先；首轮未初始化主题失败保留，使用官方initThemeSync后通过，不冒称compiled UI验收。

**Stats**：97→119源码、77→95客户端；18既有文件修改、22新增、0删除，新增Spotlight导航/诊断及两只读API。词典613→893键、通用严格模板105→150，另9个Spotlight作用域属性模板，共159；更新browser白名单与工具/步骤/target/session/正文数据排除，preload/mutations不改。混合属性捕获值不再进词典，具体属性模板先于通用后缀；折叠工具标签只识别官方三文本分片，单节点同名API数据不译。纯DOM驱动12项检查通过同名数据、zh/en/zh、属性/分片恢复及外部节点复用；非真实浏览器/compiled验收。中途重复字典键typecheck失败、属性模板优先级测试失败及最初折叠标签场景失败均保留，修正后完整check通过。

冻结安装通过；最终源码完整`bun run check`为69pass/0fail、2713断言，Settings450/450/Schema0，Commands89/89/98标识/漂移0，1973显示变更/3次恢复/源码网络0。隔离HOME、PI_CODING_AGENT_DIR、XDG、TMPDIR及cwd，真实官方绝对路径和受管启动器的`stats --json/--summary`四进程均退出0，两对stdout/stderr逐字节相同；未启动Web，不代替API/SSE/网页或TUI验收。

上游#17754仍closed/completed、#17758仍merged；稳定tag在修复merge之后686提交、behind_by0，query/query-store/client live与18.16.0逐字节相同。server live全量同步期间最小版本间距改为15秒并在结束flush，算法仍由官方负责；18.16.0已实际验证冷摄取修复不写成18.17.0通过。stats-cli/openPath字节不变，真实新版系统opener/单监听器/权限/API/SSE/费用确认与冷安装门禁尚未重验。

**当前精确阻塞仍为驱动资源清理失败**：按原run账本与启动时间核对，launcher52913仍为原工具宿主22829的僵尸；native52914不存在，原50524端口lsof无监听，原root及六个已登记private目录均ENOENT。当前接口没有安全的宿主定向reap入口，不重复kill僵尸、不终止父宿主/用户会话。它不是活动Stats服务、插件回归或历史unknown。新版三面compiled交互与最终矩阵因该前提未变未启动，归类环境/驱动未验，不记成功能失败；Tern可选未验、Windows排除，历史unknown继续审计。

本轮run `omp-maintenance-20261106-000b38b1`先建树外账本，未创建真实浏览器页面、浏览器进程、自动opener或官方Stats监听服务；页面创建/关闭/已知本轮残留0/0/0，不触碰既有用户页和服务。正常/人为断言失败的浏览器清理预检未启动，不追认为通过。自动测试的Bun fixture服务仅用于回归、不代证官方权限/compiled，通过测试finally等待退出；本轮驱动按独占命令组结算，最终PID/组/临时树回收由树外账本及交付现场核定。命令输出文件并发重名、错误gh绝对路径导致内核重启、注册图探针误将提示Markdown送入TS parser等驱动失败保留；后续改PID唯一输出、恢复磁盘账本和按资源类型读取，未伪造首轮成功。

**未发布**：先由拥有旧子进程的工具宿主安全定向reap并观察PID闭环；然后固定18.17.0真实宿主与最终提交，建立完整新资源基线，重验三面compiled、全部12导航及新Spotlight、冷摄取、系统默认opener、Profile/生命周期/API/SSE/权限/费用边界、macOS/Linux最终CI及精确SHA冷GitHub安装，通过全部适用门禁后实际建tag/Release。本轮仅提交推送定向适配候选；最终提交CI与本机原GitHub来源升级以结束现场结果为准，不借起点代证。

## 18.16.0 前提复查（2026-11-05，未发布）

起点本地main、origin/main与远端main均`e3e187c300ca2eac2b5a702eaea9121348c48a2f`；正式tag/Release仍[v18.12.6](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.12.6)，相对该tag有20份文件变化，18.16.0仍为待发布候选。Windows PR #1现场CLOSED、isDraft:true、mergedAt:null；42项既有未跟踪内容保护，不纳入提交。

**起点CI不是全绿**：[41854474963](https://github.com/rockythink/omp-settings-zh/actions/runs/41854474963)的Linux成功，macOS cancelled、steps为空、runner_name为空；check注释明确“The job was not acquired by Runner of type hosted even after multiple attempts”，并提示macOS arm64容量不足。分类为CI环境未验，不是已运行测试失败；不改小平台范围、不借更早提交CI代证，最终提交仍须macOS/Linux全部成功。

受管`omp update`实际报告Already up to date，前后均`omp/18.16.0`；真实官方二进制SHA256 `d4a10d97488d6054d2b18198bd24f461079952c7e0fb75ba66336ca0df0cb99e`匹配官方darwin-arm64资产，外部Bun1.4.4。coding-agent、utils、Stats独立查询最新稳定版均18.16.0，coding-agent精确依赖同版utils/Stats。本机仍GitHub来源插件18.16.0，doctor5/0/0，17份src与工作区逐字节相同，pi-xcode-mcp0.1.0来源不动。结束同源升级与最终提交CI按现场工具结果另核，不由起点代证。

重新获取固定官方tag commit `650f3a108229ee11bf68ba3377f4e8c3391cd424`完整Git树：开发目录和本机实际hoisted依赖各1839份coding-agent、130份utils、97份Stats、441份TUI源码Git blob全部匹配；仅官方4个HTML源按npm打包范围缺失。首次安装依赖探针误用不存在的嵌套node_modules，0文件结果不计验收；改为真实manager目录后强制非空并校验精确缺失集合。Settings注册图、Commands完整注册/动态说明/provider与Stats客户端/DOM来源无新变化，不改译文、运行代码、候选版本或锁文件；Stats保留613键/105模板。

`bun install --frozen-lockfile`无变化，完整`bun run check`为67pass/0fail、2687断言；Settings438/438、Schema漂移0，Commands88/88、97标识、命令/别名/原文漂移0，1923显示变更/3次恢复/源码网络0。隔离HOME、PI_CODING_AGENT_DIR、XDG、TMPDIR及cwd，真实官方绝对路径与受管启动器的`stats --json`/`--summary`四进程均退出0，两对stdout/stderr逐字节相同；不启动Web、不代替compiled TUI或网页验收。

上游#17754仍closed/completed，#17758仍merged；Git比较确认稳定tag在修复merge之后26提交、behind_by:0。checksum与已实际验证冷摄取修复的18.16.0制品一致；旧官方缺陷已解除，不重跑旧失败或将其恢复为阻塞，不用源码核对代替下一轮完整验收。

**当前资源阻塞未变**：按原run账本与启动时间核对，已登记launcher仍是原工具宿主的僵尸子进程；原native无进程，原端口lsof无监听，private/root均不存在。没有安全宿主定向reap接口，不重复向僵尸发信号、不终止宿主或用户会话。分类为驱动资源清理失败，不是活动Stats服务、插件回归或历史unknown；三面compiled交互、默认系统opener、完整网页/API/SSE与最终精确SHA冷安装因前提未变未重验，不记成功能失败。历史未枚举target保持审计，Tern可选未验、Windows仍排除。

本轮run `omp-maintenance-20261105-79d5732b`：页面创建/关闭/残留0/0/0，浏览器/opener/Stats监听服务0；四个compiled CLI及来源查询/本地检查的全部已登记PID和独占进程组均ESRCH，root删除，cleanupErrors0，树外账本保留。没有操作用户页面或已有服务。浏览器正常/人为失败预检未启动，不追认为本轮通过；本轮零新增残留不抹去旧僵尸和历史unknown。

**未发布**：先由拥有该子进程的工具宿主安全定向reap并观察PID闭环；随后固定真实宿主与最终提交，建立完整新资源基线，重验三面、正常/失败清理、系统默认opener、权限/API/SSE及精确SHA冷GitHub安装，并要求最终macOS/Linux CI全绿。全部适用门禁通过后实际创建tag/Release；当前仅提交维护证据。

## 18.16.0 前提复查（2026-11-04，未发布）

起点本地main、origin/main与远端main均`355a5652e768ed5243b03bcf3a3de2ddad3938ce`，精确提交CI [41665096700](https://github.com/rockythink/omp-settings-zh/actions/runs/41665096700) macOS/Linux成功；正式tag/Release仍[v18.12.6](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.12.6)。相对该tag有20份文件变化，18.16.0为实际待发布候选，不因当天无上游更新结束候选判定。Windows PR #1现场仍closed/draft/merged_at:null，42项既有未跟踪内容不动。

受管`omp update`实际报告Already up to date，前后均`omp/18.16.0`；真实官方二进制SHA256 `d4a10d97488d6054d2b18198bd24f461079952c7e0fb75ba66336ca0df0cb99e`匹配官方darwin-arm64资产，外部Bun1.4.4。coding-agent、utils、Stats最新稳定版均18.16.0，coding-agent精确依赖同版utils/Stats。本机GitHub来源插件18.16.0，锁定355a565，doctor5/0/0；17份插件src与工作区逐字节相同，pi-xcode-mcp0.1.0及其来源未改。结束同源升级及最终提交CI按工具输出另核，不由起点记录代证。

重新从官方固定tag commit `650f3a108229ee11bf68ba3377f4e8c3391cd424`的完整Git树核验开发目录与本机插件依赖：各1839份coding-agent、130份utils、97份Stats、441份TUI源码Git blob全部匹配；4个HTML源按npm既有打包范围缺失，不补造核验。Settings注册图、Commands完整注册/动态说明/公共provider与Stats客户端/DOM边界均无新来源变化，不重译、不空升候选版本。Stats保留613键/105严格模板。

`bun install --frozen-lockfile`无变化；完整`bun run check`为67pass/0fail、2687断言，Settings438/438、Schema漂移0，Commands88/88、97标识、命令/别名/原文漂移0；1923显示变更/3次恢复/源码网络0。另在隔离HOME、PI_CODING_AGENT_DIR、XDG与TMPDIR中分别运行真实官方绝对路径及受管启动器的`stats --json`/`--summary`，四进程均退出0，两对stdout/stderr逐字节相同。此切片不启动Web、不替代compiled TUI或网页验收。

上游Issue #17754现场closed/completed，PR #17758已合并，固定稳定tag包含merge commit；checksum与上轮实际通过的官方18.16.0制品一致，query成功结算后重检live版本的修复仍在。不重跑已通过的冷摄取切片，不把旧官方缺陷重新列为当前阻塞，也不用源码检查代替下一轮完整验收。

**当前阻塞仍为上轮驱动资源回收**：依据原run账本与进程启动时间核对，已登记launcher仍为同一工具宿主的僵尸子进程；不是历史unknown或当前活动Stats服务。原native已消失、私有目录及原root为ENOENT，原端口lsof无监听。当前接口没有安全的宿主定向reap能力；未向僵尸反复发信号，未终止宿主或用户会话。保留原失败，不将其归为插件回归。本轮未发现插件回归或安装漂移；三面compiled交互、默认系统opener、完整网页/API/SSE、最终精确SHA冷安装因前提未变未重验，不能记成功能失败。Tern可选未验证、Windows草稿仍不纳入。

本轮资源run `omp-maintenance-20261104-278c365a`：页面创建0/关闭0/本轮残留0，浏览器/opener/Stats监听服务0；四个CLI PID及独占进程组均ESRCH，临时root删除，cleanupErrors0，树外账本保留。不操作既有用户页面或服务；本轮零新增残留不抹去上轮僵尸记录。正常/人为断言失败浏览器清理预检未启动，不能追认为本轮通过。

**未发布**：等待拥有该子进程的工具宿主定向reap并实际确认PID闭环；随后固定真实官方宿主和最终提交，完整重验macOS/Linux普通终端＋系统浏览器范围的三面、资源正常/失败路径、权限/API/SSE、最终CI及精确SHA冷GitHub安装。全部适用门禁通过才创建tag/Release。本轮仅更新维护证据，不改运行代码、译文、package版本或锁文件。

## 18.16.0 维护候选（2026-11-03，未发布）

起点本地/远端main均`20674fee801b6f00077cd2584be288f105bd01ca`，该精确提交CI [41468045453](https://github.com/rockythink/omp-settings-zh/actions/runs/41468045453) macOS/Linux成功；正式Release仍v18.12.6，候选相对该tag有实际待发布变化。Windows PR #1仍closed/draft/merged_at:null；42项既有未跟踪内容保护，不纳入提交。

实际受管`omp update`将官方18.15.0→18.16.0，SHA256 `d4a10d97488d6054d2b18198bd24f461079952c7e0fb75ba66336ca0df0cb99e`匹配官方darwin-arm64资产；内嵌/外部Bun1.4.4。coding-agent/utils/Stats最新稳定版均18.16.0，coding-agent精确依赖同版utils/Stats。固定官方tag commit `650f3a108229ee11bf68ba3377f4e8c3391cd424`：npm全部1839份coding-agent、130份utils、97份Stats、441份TUI源码Git blob匹配，4个HTML源按package.files排除。开发依赖/宿主范围/翻译来源对齐；本机原GitHub来源升级、结束版本及最终CI以本轮工具输出另核，不预先代证。

**Settings**：579→582定义、435→438 UI，新增btw.inject/composer.predictionAlternatives/hindsight.globalScope；已有435项显示元数据/选项不变，8→9动态getter。37域4文件变化，92条非纯类型导入边/48来源独立审阅；原生新增composerPredictionsEnabled条件，保存/凭据/effort显示副本隔离保持。预测候选明确同次请求、额外输出Token费用与实际Tab键位；全局Hindsight默认关闭，不为验证触发模型/注入/记忆写入。

**Commands**：30命令文件全部逐字节不变；88定义/97标识/9别名/27动态回调保持。另审25份接口/导入来源，8份相邻变化不改变公共provider、同步裸/与折叠skill、async/partial/AbortSignal/可选能力、viewSession/有效层级/effort键位或descriptionMatch；静态例外仍仅switch/loop。

**Stats及已解除的官方缺陷**：97源码/77客户端仅query.ts、SpanDrawer.tsx变化，服务端、导航/DOM/文案、Stats CLI/openPath不变，613键/105模板保留。上游Issue #17754已closed/completed，PR #17758于2026-11-02T17:03:40Z合并，稳定tag包含其merge commit。query成功结算重检缓存版本并沿用原节流；不是插件轮询。本轮原版/包装实际compiled分别确认HOME/.omp/stats.db不存在后启动；保留真实首响应内容，仅延迟网络交付3.5秒，两者均GET0→在途SSE版本2→自动GET16、UI/API16，无刷新/切页/预热，证明嵌入客户端含有效修复。

冻结安装与完整check：67pass/0fail、2687断言，Settings438/438、Schema0；Commands88/88、97标识、漂移0；1923显示变更/3恢复/源码网络0。真实TUI四进程180个PTY文字重建帧（非桌面截图），中文搜索/布尔及effort编辑恢复/en-zh/参数隔离、九别名/两技能/第三方/文件、原Tab/Enter和descriptionMatch、plan/loop等待态、SDK idle子会话Hub焦点及自定义F6/F7/F8实际留证。有效tier回调12次均真实undefined，隔离DB仅合成本地perf行激活惰性分支，不冒称tier差异/真实测速。预测生成需模型完成，未触发；Hindsight默认条件隐藏、loop运行中暂停未触发模型求验收。70GET/12HEAD拒绝、POST0/agent_start0/dispatch0，四PID/PGID/PTY/root关闭；第三次picker关闭误判后143退出单列，其余0。

Profile/XDG正式294断言/4组合、8次新compiled发现；cache-v1→v2删除旧址且不relink，稳定逻辑state.main保持。缺SHELL/USER/LOGNAME按真实UID解析账户shell；无Bun12对version/JSON/summary逐字节同，依赖桥移除且4次import真实exit1后四次标准卸载0、dry-run保持。macOS的XDG并未改变官方HOME内目录，不造假路径。含首轮PATH驱动错误共74命令组/112已知PID和两driver组均gone、两root删除，页面/Stats服务0。

真实CLI生命周期切片：原smoke正常/驱动INT/TERM/HUP为0/130/143/129；另9对CLI输出/状态等价、13个Web场景含短/等号参数、占用端口fallback、真实ISIG/VINTR03/前台PGID的Ctrl+C、native/launcher SIGKILL、异常42及父消失，39target建/关、21服务均闭合。测试opener真实交付URL，不代证默认系统opener；最初/private路径驱动失配保留。旧smoke仅记page-observed不含opener PID的缺口已补：Bun.spawn只记录并原样委托，开页前记PID/parent/原URL，真实exited和ESRCH结算，树外sidecar留证；更新后的真实normal smoke5页建/关、两服务/private及两个opener退出0并回收，cleanupErrors0。全局不更改打开策略或权限。

网页定向切片已观察十一页zh/en/zh共33路由，33份完整API（含16请求详情/4trace）与原版逐值一致；13组HTTP边界26响应一致，含原跨Host/Origin200无CORS、judge405/403及close false/405/403/404；真实SSE原/包装15004/15002ms。English刷新和g-o键盘导航通过，同名Requests/Overview数据与错误正文保持。窄屏CDP390px菜单/Tab及请求抽屉中文通过；语言按钮在模态背后导致抽屉关闭、立即读取异步菜单等驱动错误保留，不能当作产品失败或完整追踪/重启通过。

更新后smoke驱动的INT/TERM/HUP各在本轮opener实际退出0和native/guard/private已登记后中断，最终130/143/129，分别4页建/关、服务/private/bridge/root回收且cleanupErrors0。父首次信号supervisor的var状态未逐轮清空，后两次过早发信号并误读取首轮账本，结果不计为活动服务中断通过；修正隔离状态后的TERM/HUP有不同PID/URL/树外账本，原失败与真实退出码保留。

**本轮未发布阻塞：驱动资源清理失败。** 父run `omp-maintenance-20261103-4f2551f6`先用独占headless Profile证明正常/人为断言失败均销毁自有target并保留原baseline。第一次长tab.run中页面会话被关闭（原因未确证；后续persist阶段不再复现），临时stop把页面导航置于服务退出try之前，故漏等launcher；父按精确归属补发SIGINT，native/原端口/private及独占Chrome/Profile均回收，但launcher仍为工具宿主的僵尸子进程，当前无安全定向reap接口。不杀工具父宿主、不伪造ESRCH，不把这一驱动问题归为插件泄漏。原cleanupErrors和parent recovery账本保留，修正后各独立阶段清理成功不能抹去它。三个早期独占browser的额外初始空白target未逐一枚举，仅以已确认独占PID死亡证明整体销毁，不补造页数。历史unknown继续审计，不认领用户页。

**恢复条件**：工具宿主定向reap已登记子进程并有实际闭环；修正的测试资源账本完整覆盖每个target/子进程后，以固定官方18.16.0和最终提交完整重验适用三面、默认系统opener、偏好同origin重启/trace/动态更新、资源失败路径与macOS/Linux CI、精确SHA干净GitHub安装。尚未完成项为环境/驱动未验，不写成产品失败；本轮不重复无法改变结论的最终矩阵，不建tag/Release。Tern可选未验证，不构成本范围阻塞；不得注册候补、登录或造socket。

## 18.15.0 前提复查（2026-11-02，未发布）

本轮起点main/origin/main与远端main均`7f3709010505a9059056cea1154eefca607cc73f`，精确CI [41401459541](https://github.com/rockythink/omp-settings-zh/actions/runs/41401459541)的macOS/Linux均成功。正式Release仍[v18.12.6](https://github.com/rockythink/omp-settings-zh/releases/tag/v18.12.6)；相对该tag有20份文件变化，存在未发布候选，不按“今天无上游更新”结束候选判定。Windows PR #1现场仍closed/draft/merged_at:null，42项既有未跟踪内容不动。

受管`omp update`实际报告Already up to date，前后`omp/18.15.0`。真实官方二进制SHA-256为`d36dfabf0ee52d6f08efadb59c46f0349545c6f6975522417adae29646e73e34`，与官方18.15.0 darwin-arm64资产一致；外部Bun1.4.4。coding-agent/utils/Stats最新稳定版均18.15.0，coding-agent精确依赖同版utils/Stats。本机插件仍GitHub来源18.15.0、doctor5/0/0；另一个pi-xcode-mcp0.1.0及其来源未改，无需换源或重装。

独立从官方v18.15.0 Git树`3fedf8d53267e32a6d7521ce725fdcc4a36fdc67`核验全部1836份coding-agent、127份utils、97份Stats、440份TUI源码Git blob，开发目录和本机插件依赖均无不匹配；官方4个HTML源未包含在npm源码包，不能算已核验包内文件。本机插件17份src与工作区逐字节一致。Settings注册图、Commands全部注册/动态说明/公共provider及Stats全部客户端、DOM适配均没有新的来源变化，不重译、不空升候选编号。

`bun install --frozen-lockfile`无变化；`bun run check`为67pass/0fail、2687断言，Settings435/435、Schema漂移0，Commands88/88及97标识、命令/别名/原文漂移0，三轮应用恢复与源码网络0。另用隔离HOME、PI_CODING_AGENT_DIR及XDG/TMPDIR实际运行官方绝对路径和受管启动器的`stats --json`/`--summary`，四进程均退出0，两对stdout/stderr逐字节相同。此切片不启动Web、不代替compiled TUI或Stats网页验收。

冷摄取[#17754](https://github.com/can1357/oh-my-pi/issues/17754)仍open，修复[#17758](https://github.com/can1357/oh-my-pi/pull/17758)现场为open、merged:false、merged_at:null；最新官方Release仍18.15.0。已核验官方query.ts仍有同键in-flight提前返回且结算不重新检查版本的实现，不含PR修复。不重跑旧失败，不用插件轮询/强刷、源码候选或warm-state代证。当前分类为官方已知缺陷；本轮未发现插件回归或安装漂移，完整TUI/网页/最终冷安装属于外部前提未解除而未重验，不记为功能失败。Tern仍为范围外可选未验；历史unknown留审计，不作为已证实本轮泄漏。

本轮资源run `omp-maintenance-20261102-053be955`：未启动浏览器、自动opener或Stats监听服务，页面创建0/关闭0/已知残留0，服务0；四个CLI PID及独占进程组均ESRCH，隔离运行根目录ENOENT。树外资源账本保留，不含用户数据；首次来源核验Eval在解析阶段失败，未获得资源，修正后完整核验通过。没有操作用户页面、真实设置或既有服务。默认opener及清理预检本轮未重跑，不能将此前通过追认为本轮验证。

**未发布**：等待含#17758等效修复的官方稳定编译制品；到时重新固定真实宿主与最终提交，完整重验适用三面、安全/API/SSE、系统opener和本轮资源回收、macOS/Linux CI及精确SHA冷GitHub安装。全部通过才实际建tag/Release；本轮仅提交证据，不改运行代码、package/bun.lock或发布编号。

## 18.15.0 发布阻塞处理（2026-11-02，仍未发布）

后续范围确认：维护者确认Tern不是插件依赖，正式发布验收限定macOS/Linux普通终端与系统浏览器路径；Tern未安装/未获邀不再阻止该范围发布，保留官方行为并在Release标注未验证、不宣称支持。此前“必须取得真实Tern环境”的决定由本确认替代，不追认旧未验项通过。冷摄取#17754/#17758、三面真实交互、权限/API/SSE、资源回收、最终CI与冷安装门禁不变。

现有Orca任务`d37c4d51-ad01-4c0c-85ca-c2689cee3b08`已现场核验并仅更新prompt；仍启用、原existing工作区、OMP provider、每日23:00 Asia/Shanghai、新会话。最高优先范围段明确Tern可选、已有未发布候选必须继续验收而非因当天上游无变化退出、区分五类阻塞并按恢复条件推进。调度/工作区/provider等21项配置独立回读无漂移；未手动触发完整维护run，不把配置持久化当作发布证据。

起点本地/远端main均a7e98337b4e83551307383efc2ad71766f11a9e6，精确CI41321620258的macOS/Linux均成功；package、真实官方宿主、GitHub来源插件及三项官方依赖均18.15.0，doctor5/0/0。实际受管`omp update`报告Already up to date，官方二进制SHA256仍与18.15.0资产一致。Windows PR #1仍CLOSED、draft、未合并；42项用户未跟踪内容保持。

冷摄取已建立上游闭环入口：[Issue #17754](https://github.com/can1357/oh-my-pi/issues/17754)，上游独立复现并创建[PR #17758](https://github.com/can1357/oh-my-pi/pull/17758)。本轮对未修改main 686b5e2fb542848dc3ff1a9e36a42a8fefdd2278的合成源码调度实测0/1次请求，局部候选修复为16/2次请求，15项查询回归及Stats双类型检查通过；这些不是18.15.0 compiled冷摄取重新复现或修复验收。遵守上游贡献规范，只报障，不代人类提交实现PR；不把局部修复写入插件或官方安装。仍需官方含修复制品及新进程验收，不能只凭PR/源码通过解除门禁。

默认系统opener已独立补验：原生窗口接口失败后，用Chrome原生脚本取得稳定数字tab ID；正常及故意断言失败预检均关闭精确自有ID并保留用户基线。新zsh登录shell直接`omp stats`，不替换open、不修改默认浏览器，真实compiled对原URL调用/usr/bin/open恰好一次、退出0，lsof为该官方进程的原127.0.0.1端口单监听器。真实网页中文→English→刷新保留→中文、API不变及正常/故意失败的先关页后停服、端口/private/root回收均有原生AX/截图与账本；直接安装隔离launcher的该切片不冒充GitHub冷安装。

浏览器失败保留：首次relay开页报断线，Chrome进程更换且出现恢复提示；原因未确证，没有执行退出浏览器或关闭用户页。经维护者明确批准，通过History恢复原11标签，App Store Connect自行跳转登录，不重登。该次没有取得自有target ID，仍单列unknown，不补造数量；后续改走原生数字ID。临时驱动的作用域、按完整URL而非origin匹配、AX checkbox/press假设错误均先回收已认领资源后修正，不记成产品修复或抹去失败。

`scripts/smoke-cli.ts`固化绝对路径、CDP target身份/销毁、实际正常与人为失败预检、launcher/native/guard组及bridge端口回收；账本置于运行树外，清理失败不可被最终重试抹掉。Bun信号退出可能exitCode仍null，统一用exited结算状态判断/升级，不再轮询exitCode。首轮误用exitCode造成的超时账本保留，已知PID/端口回收后由父定向删除临时树；修正后的真实compiled smoke通过，5页创建/关闭、两服务/private和独占浏览器/root回收。支持OMP_SMOKE_GITHUB_REF指定精确40位SHA冷安装，避免再复制临时驱动。

Tern情况：本机无应用/命令及TERN_PANE_SOCKET/TERN_PANE；[官方页面](https://stencil.so/tern)标为CLOSED BETA，现有账户仍需登录下载。未注册waitlist、未改账户/权限，不用假socket替代真实pane/block。系统浏览器补验不代证Tern，但缺少Tern不再是明确非Tern发布范围的阻塞。外部冷摄取等前提未解除时只推进必要检查，不重复整套最终发布矩阵；满足后仍完整验收适用三面范围。

本轮插件运行代码/译文、package版本及锁定依赖未变；Settings435/435、Schema0，Commands88/88、97标识、漂移0，67测试/2687断言和源码3轮恢复通过。真实TUI/全页/命名Profile的历史证据不冒充本轮重验；最终精确提交CI和干净GitHub安装仍按实际输出核定。最新正式tag/Release仍v18.12.6，不空升候选、不创建发布；重启OMP与新终端的限制不变。

## 18.15.0 初轮适配记录（2026-11-01，未发布）

现场起点：本地/远端main均651e800606d554805975ad4c9f3dc0d2501dce22，package/真实宿主/GitHub来源插件均18.14.1，doctor5/0/0；精确提交CI41215037729的macOS/Linux成功。正式tag/Release仍v18.12.6。Windows PR #1现场CLOSED、isDraft:true、mergedAt:null；42项用户未跟踪内容不提交、不清理。

受管`omp update`实际将官方18.14.1→18.15.0，原二进制位置不变，SHA256为d36dfabf0ee52d6f08efadb59c46f0349545c6f6975522417adae29646e73e34，与官方darwin-arm64资产digest一致；实际compiled内嵌及外部Bun均1.4.4。coding-agent/utils/Stats最新稳定版均18.15.0，coding-agent精确依赖同版utils/Stats，最低Bun保持1.4.4。

官方固定commit为3fedf8d53267e32a6d7521ce725fdcc4a36fdc67。四包全部src Git blob与npm核验无mismatch：1836份coding-agent、127份utils、97份Stats、440份TUI；4个HTML源由package.files排除。npm只作审阅来源，运行时仍是真实官方compiled，不复制计算、查询或生命周期。

Settings576→579定义、433→435UI：新增task.perCallModel（off/eval/on，默认off）与task.perCallModelAllow（默认[]）；复核async.widgets、task.maxEffort及tier.openai ultrafast/relay说明，其余430项不重译，8动态getter不变。无UI的judgment.attemptTimeoutMs不补译。允许列表只约束配置已授权模型，项目设置不能授予或启用模型；默认值、原选项、凭据和保存逻辑不变。

Commands88定义/97标识/9别名/27动态回调保持，静态漂移0。30命令文件3改：fast ultra英文参数扩展relay、jobs full可能请求模型caption、会话stats/trace优先Tern。viewSession、有效层级、真实键位、descriptionMatch及公共provider边界保持；不执行jobs full求验收，静态例外仍仅switch/loop。

Stats94→97源码、74→77客户端；新增关闭tooltip，613键/105模板，browser/mutations/preload不改。官方新增/api/close、Tern over/beside及parser/db v3工具错误修正，插件不复制。query/query-store/live与18.14.1逐字节相同，18.13.3已知cold-ingest失效丢失机制未修；不重跑旧失败、不加轮询或强刷。

**Tern生命周期为INFERENCE，非动态复现**：源码显示清理注册窗口、迟到block及现有3秒wrapper/5秒Tern关闭时限差异，但不据此添加产品shim。CLI over与会话beside生命周期不同；系统fallback、测试opener转交、进程退出或private消失都不能证明Tern block关闭。Tern只认TERN_PANE_SOCKET与数字TERN_PANE，测试bridge不能拦截。

首次完整check通过：67pass/0fail、2687断言，435/435、88/88命令/97标识、两类漂移0；1917显示元数据变更、3次恢复、源码网络0。该结果不代替最终精确提交CI。实际compiled smoke首次期待旧SIGINT0失败、实际130；驱动改新合同130并保留cleanupErrors后重跑通过：3页建/3关、两单监听器/private、17命令组/root回收。

Profile正式轮134断言/4组合：稳定逻辑cache-v1→v2、不relink后新compiled仍发现插件；缺SHELL按UID501 id/dscl解析，无Bun时12对stdout/stderr/status相同。依赖桥4次负import真实exit1后4次卸载0、dry-run保持；两轮68命令组/102已知PID全gone、脚手架deleted。首轮未禁自动安装导致负控超时的失败保留，不冒称真实GUI启动。

网页十一页zh/en/zh共33路由记录：请求抽屉原始错误/输出、trace三mode及键盘、tool span的Overview工具名/原参数/Requests结果保持；overview三图表、390px菜单/Tab、English刷新/route/同origin服务重启保持。预摄取双项目16→17自然SSE/React、随后工具夹具到19，不是cold ingest。33对完整API（含16详情/4 trace）与原版逐值一致；11组HTTP边界原/包装22响应一致，含新close false/405/403/404及原跨Host/Origin200无CORS；原/包装真实heartbeat15004/15003ms。四阶段各复用1个target；前3个驱动错误（.page等待、错误nth selector、错误Close navigation label）均先关页停服务再重跑。已知4页全关、7服务/native/private/root回收。最后阶段复用1个target完成4次服务启动（含3次同origin重启），每次原URL一次测试opener转交，并非系统默认。

真实compiled TUI完成169个PTY文字重建帧（非desktop截图），两进程退出143/0。Settings enum/boolean原生保存恢复、中英切换与effort参数隔离、9别名、2 skill、第三方/文件、Tab/Enter、plan/loop及子会话focus均留证。effectiveServiceTier实际undefined，不造tier差异；POST0/agent_start0/dispatch0。账本精确PTY/native PID在Popen后、首次交互前写入，不能宣称pre-exec PTY身份全门禁通过。

**不发布**：官方冷摄取核心未修；当前原生Chrome可见，但relay targets仍仅URL、无稳定ID，默认opener未启动；新Tern生命周期未实测。三项独立阻塞，历史身份未知页及失败账本继续单列，不建tag/Release。最终精确提交macOS/Linux CI、干净GitHub安装、本机原来源升级及完整资源动态闭环由后续现场证据补记；不借起点651e800的CI代证。

## 18.14.1 历史维护候选（未发布）

现场起点：本地main、origin/main与远端main均1195921c0c5020f7296b36853c8d8c47d635130a，package/真实宿主/GitHub来源插件均18.14.0；该精确提交CI41081721445的macOS/Linux成功。正式tag/Release仍v18.12.6；Windows PR #1为CLOSED、isDraft:true、mergedAt:null，42项未跟踪用户内容不清理、不提交。

受管`omp update`实际将官方18.14.0→18.14.1，原二进制位置不变，SHA256为1cef852c6cb00a86b555efd703efe5192200d302601ff29048e152495362bff9，与官方darwin-arm64资产digest一致；实际compiled内嵌及外部Bun均1.4.4。coding-agent/utils/Stats最新稳定版均18.14.1，coding-agent精确依赖同版utils/Stats，最低Bun保持1.4.4。

官方固定tag为c29f7c56f5530d805bb2887ade964aa55970d8e1。完整递归Git树的blob身份与npm全部1830份coding-agent、127份utils、94份Stats、440份TUI源码匹配；4个HTML源由package.files排除。源码tar下载90秒截止保留为驱动失败，改用官方Git对象身份逐文件核验，不冒称下载成功或只比关键文件。

Settings574→576定义、431→433UI，新增providers.openai-codex.daybreak与utils/title-settings.ts导入注册的title.refreshAfterPrompts；其余431项原文/选项哈希不变，不重译。首轮只考虑37域漏掉title导入，完整check66pass/1fail后补齐；最终frozen/check67pass/0fail、2687断言，433/433、Schema0、1906显示变更/3恢复/源码网络0。Daybreak说明保留OpenAI训练用途和专用模型例外，标题说明保留judge调用；默认true/0、0/1/3/5/10原选项、8动态getter与共享effort隔离保持。

Commands88定义/97标识/9别名/27动态回调保持，静态漂移0。30命令文件仅builtin-lifecycle/types的compact follow-up队列变化，独立审阅会话位置保护、viewOnly子会话焦点清理及相关controller；注册表、动态说明模块、公共provider、裸/与折叠skill同步路径保持。显示层不复制压缩执行或放宽静态门禁；partial/取消/可选能力及viewSession/有效层级/effort由本轮行为回归补充，不冒称静态检查覆盖动态状态或源码测试替代真实compiled UI。

Stats94源码/74客户端逐字节不变，612键/105模板及browser/preload/mutations不改。实际compiled新zsh登录shell在path_helper之后断言自有opener与wrapper，复用阶段主target；十一页zh/en、请求抽屉原始正文/错误、追踪时间线、三种图表、390px/Tab、English刷新/路由/同origin重启均实测。双项目4会话/16请求为预摄取夹具，12对完整API与原版逐值相同，7组HTTP边界原/包装共14响应一致：原跨Host/Origin静态/只读API200、无CORS授权保持，judge405/403及身份头非授权保持；两者真实15002ms心跳留证，不发送有效judge。

资源预检：独占headless浏览器保留其初始baseline，正常及人为断言失败各一新target实际销毁后baseline不动，再关闭自有浏览器并证PID消失/Profile删除；此前两次依赖导入失败均未启动浏览器。网页首轮网络护栏错误作用于opener，bridge POST被拒；已知target/服务端口回收，但native/private身份未能记录，私有目录闭环缺证。后续护栏限定真实official execPath，自动开页前记录native/private，两个成功网页阶段按实际target、PID、端口与目录回收；该首轮缺口不借后续通过追认。

命名Profile/XDG正式轮173项断言：四组合先由真实compiled的getPluginsNodeModules()取得稳定路径；cache-v1物理移动到v2、删除旧址、只更新manager稳定symlink且不relink后，新compiled仍发现插件，state.main保持逻辑路径。缺SHELL/USER/LOGNAME按UID501取id/dscl账户shell；无Bun时version/JSON/summary共12对原/包装stdout/stderr/status相同，依赖桥移除且4次动态import真实exit1后4次标准卸载均0、dry-run保留、shell内容/0640保持。含首轮stdin过早EOF驱动失败共64命令组/94已知子PID均ESRCH，两个driver及额外账户查询也回收，runtime root/脚本ENOENT；不冒称真实GUI启动。

真实绝对路径scripts/smoke-cli.ts通过：默认link加载/launcher、doctor3/1/0的manifest警告、JSON等价、两次原URL单监听器、flags/用户preload合并、空格路径0700/0600、语言/刷新、dry-run/标准卸载；3页建/3关、两服务/private/17命令组和独占浏览器/root回收。16目录GET、2身份GET、1无凭据HEAD在dispatch前拒绝，无推理尝试；测试专属opener转交不代替默认opener。

**不发布**：官方query/query-store/live与18.14.0相同，18.13.3已知cold-ingest失效丢失机制未修，不重复旧失败求确认、不在插件加轮询或强刷。当前桌面解锁/displayCount2，但原生Chrome无可检查窗口；旧relay可列URL却不提供稳定ID，借用只读句柄的Target.getTargets被provider拒绝Not allowed，已释放、不导航或关闭用户页、不升级扩展/改权限。默认opener阶段未启动；首轮private记录缺口及历史身份未知页另列，不能称全轮或全历史零残留。

真实compiled TUI三次新启动，85文字帧/90张PTY屏幕重建PNG（非desktop截图）：新增两设置及完整风险/judge说明可见，标题保持0；回退链false→true→false、autoGraph auto→off→auto经原生控件保存恢复；同进程en/zh及Settings中文思考选项与effort英文参数隔离实测。裸/、八个普通别名、两skill数量/Tab展开与原说明、第三方/quoted文件、Tab/Enter执行Settings及纯描述/menu的Enter保护留证；force:在no-tools下无异步popup，不冒称九完整别名均有popup。plan/loop真实开关/暂停/恢复；两次公共SDK创建零请求idle子会话，经原生Hub聚焦后model/switch/effort随Sonnet子会话，low→high→low及真实Shift+Tab low→medium恢复，Alt+P原生picker正常，Main Opus/high保持。真实有效tier为undefined，不冒称tier差异排序/测速；partial/取消/可选能力仅由本轮行为回归补充。

TUI三native wait状态143/0/0，PID/PGID全部ESRCH、三PTY关闭、runtime ENOENT、监听器扫描空，两child dispose/unregister；53GET（48模型/本机发现、2catalog、3update）及9HEAD/9异步Agent拒绝，POST0/agent_start0/dispatch0。九项驱动失败保留，包括PATH/护栏/焦点/观察器、技能/文件/描述查询、Eval截止及未drain等待超时；正确路径另验，不补造首轮正常退出或抹除历史。

本轮最终提交CI、干净GitHub安装与本机原GitHub来源升级分别按最终精确现场输出核对；不借初始1195921的CI代证，不建tag/Release。TUI交互与退出/资源最终计数按本轮独立证据补记；重启OMP及新终端后才加载新宿主/插件，不把仍运行的旧Agent当新版。

## 18.14.0 当前维护候选（未发布）

现场起点：本地/远端main同为437028b4caf30b6641b18f3671a6cec70904069c，package/真实宿主/GitHub来源插件均18.13.3；精确提交CI40719950907的macOS/Linux成功，正式tag/Release仍v18.12.6。Windows PR #1为CLOSED、isDraft:true、mergedAt:null；42项既有未跟踪内容保持，不纳入主线。

通过现有受管`omp update`将真实官方二进制18.13.3→18.14.0；SHA256为608843959ab34295d52460dd09dd7d548b6c903c08a83c67954c2d4c36fd1f5a，与官方darwin-arm64资产digest一致。内嵌及外部Bun均1.4.4；coding-agent/utils/Stats最新稳定版均18.14.0，coding-agent精确依赖同版utils/Stats，最低Bun保持1.4.4。

官方固定tag为31147f9d1a76608549821c3759f8487b4d66c72d。npm的1826份coding-agent源码全部与该commit逐字节一致；官方另四个HTML源码由package.files明确排除，不补造npm同源文件。utils127份、Stats94份、TUI440份源码全部匹配。

Settings569→574定义、426→431UI，新增prewalk.from/prewalk.into/out.enabled/task.file/extensionRenderers.assistantText；复核tui.autoGraph新增auto选项、tui.mouse扩展自有链接动态说明、bash.gitGuard主checkout拒绝与linked worktree保存边界。其余423项不重译；37域7文件变化，8动态getter仅mouse说明变化。官方autoGraph默认always→auto及openaiLiveSteering默认true→false由宿主执行，翻译层不修改默认值/原value/group/保存；共享思考原文与显示副本保持。

Commands88定义/97标识/9别名/27动态回调不变；顶层静态说明及动态函数体逐字一致，不重译。完整30命令文件仅builtin-modes变化，独立审阅/prewalk restart的模型参数及hint，参数仍原文。裸/、折叠skill同步路径、同步/异步/partial/取消/可选能力、viewSession/effectiveServiceTier/effort真实键位与descriptionMatch保持；静态例外仍仅switch/loop。永久回归保留真实provider参数/插入边界比较，不钉死上游措辞或词典副本。

Stats92→94源码、73→74客户端；12既有源码变化、2新增，客户端5改1增。新增Search spans/Filter/追踪空态三条文案，609→612键、105模板保持；browser仅加入对应搜索aria-label和追踪空态DOM入口，mutations/preload不改。不固定npm运行时，不复制计算或查询逻辑。

冻结安装及完整check通过：67pass/0fail、2687断言，431/431设置、88/88命令/97标识、两类漂移0；1896显示元数据变更、3次恢复、源码冒烟网络0。真实绝对路径compiled smoke通过：内嵌Bun1.4.4，3页建/3关、两单监听器服务/私有目录回收，flags/preload合并、空格路径0700/0600、默认link接入、doctor3/1/0的manifest警告、dry-run/标准卸载如实留证；16目录GET/2身份GET/1无凭据HEAD均dispatch前拒绝，推理尝试0。

资源预检先于真实验收：正常和人为断言失败均确认实际CDP target销毁并回到基线，原页面不动。显式app.path的具名close只释放句柄、重开复用同target，已报告工具问题；按明确独占Profile认领后实际关闭该target、SIGTERM自有Chrome并证实PID消失/Profile删除。该尝试仅1个实际target，不将两次open计为2页；后续两个清理分支各1页实际关闭。共享受管浏览器不退出。

真实compiled TUI已留证中文搜索、布尔/枚举原生编辑恢复、同进程en/zh与Settings思考中文选项/effort英文参数隔离。裸/、九别名、两技能Tab展开、第三方/quoted文件、descriptionMatch Enter保护及plan/loop/model/switch/effort真实键位均走原provider；force:无异步popup但Enter原生同步fallback可补全，中英一致，输入护栏阻止实际工具执行。官方public root SDK创建零请求idle子会话，原生Hub聚焦后model/switch/effort跟随子会话，主high保持；有效服务层级回调单独观察，不冒称真实测速。

TUI合计5轮、85文字帧、20张实际PTY画面重建PNG（不是桌面截图）；首轮驱动错误后退出-9，其余四轮0，5个PID/PTY/临时root全部回收，SDK子会话已dispose。5轮fetch尝试130、HTTPS request96/Agent拒绝96，实际dispatch0。前四轮未计method/agent_start，不能追认POST0；末轮计数重放agent_start0但有16次/v1/messages POST尝试，全部在连接创建前拒绝，来源未取栈，不擅称warmup。没有实际模型网络发送或费用，不把零dispatch写成零尝试；驱动误拦命令、SDK wildcard导入、/set使用频次误选和force无popup初判均保留。

Profile/XDG四组合严格补验80/80、68命令组回收：物理cache-v1→v2、删除旧址、只更新manager稳定symlink而未relink后，新compiled仍发现插件。缺SHELL/USER/LOGNAME按真实UID读取账户shell；不可用已记录Bun时version/JSON/summary原/包装stdout/stderr/status逐字同。依赖桥正对照后移走，四次pi-utils动态导入明确exit1，再标准卸载全部0；100GET/8HEAD拒绝、POST0。首轮relink-only不冒称缓存升级，祖先依赖桥污染和/var路径驱动失败记录保留。

Stats实际compiled十一页zh/en/zh，37对完整API、24份HTTP边界响应逐值等价；原静态/只读API跨Host/Origin允许与无CORS授权保持，judge405/403及身份头非授权保持，不执行有效评估。原/包装真实15秒心跳、预摄取双项目自然16→17、trace rows2→4/子Agent泳道、三个新入口、同名数据/错误原文、390px/键盘、English刷新/路由/同origin重启已留证。native SIGKILL wrapper137、父manager137后wrapper/native/端口/private回收，孤儿wait仍unknown；不将预摄取与后续更新当作冷启动通过。

**新增本轮资源身份硬阻塞**：具名omp18140-stats-managed1已成功open并observe到about:blank，随后tab.run在任何driver语句前因截断footer语法失败；该次未启动服务或创建driver root。finally具名close返回Released、managed tabs为空，但未取得target ID/独占Profile。后续最终共享CDP remaining[]不能证明它的独立身份闭环，不补造target或把release当销毁。与9个已知target建/关分列，不能宣称全轮零残留；35已知PID、6端口、12目录（含5 private）另有逐项回收证据，不处理用户页面或身份未知历史页。

实现提交1555466de3b995e745b9012c8b5ec2feb5a3e387的CI41079820696已通过macOS/Linux；同SHA正常GitHub源干净安装、源码字节比对、默认启动器、新zsh登录shell直接omp stats、doctor4/0/0、原URL单监听器、语言/刷新与dry-run/标准卸载通过，3页建/关、两private/root回收。此前精确ref安装180秒截止143、1页回收/0服务/两命令组回收独立保留；不把超时伪装产品成功。本机按原GitHub来源upgrade18.13.3→18.14.0，磁盘coding-agent/utils/Stats均18.14.0，doctor5/0/0，pi-xcode-mcp0.1.0未变。后续证据文档提交仍须按最终精确SHA另核CI/干净安装，不用1555466代替。

**不发布**：默认opener锁屏门禁、官方cold-ingest未修复、本轮成功开页缺少target身份闭环三项均未过；不继承历史例外、不缩减验收、不建tag/Release。真实TUI/网页、Profile/XDG、生命周期、最终CI/冷安装分别报告，用户须重启OMP及开启新终端，不能把旧进程当作新宿主。

## 18.13.3 当前维护候选（未发布）

现场起点：本地/远端main同为72161230d530ec94550e8c2e67124ec615b79c6c，package/真实宿主/GitHub来源插件均18.13.1，doctor5/0/0；该精确提交CI40533171151的macOS/Linux成功。最新正式tag/Release仍v18.12.6。Windows PR #1现场CLOSED、isDraft:true、mergedAt:null；42项用户未跟踪内容不提交、不清理，草稿不纳入主线。

按原受管`omp update`将官方18.13.1→18.13.3，SHA256为b449d0d0d779a0b2e655f0ce41d5c414a253de71c67b3affc30a6528fc967314，与官方darwin-arm64资产一致，内嵌Bun1.4.4。coding-agent/utils/Stats最新稳定版均18.13.3且精确同版依赖。发现外部Bun仍为Homebrew1.4.0、低于上游五包新最低1.4.4，已按原Homebrew来源升级1.4.4；package engines及macOS/Linux CI同步，不以compiled内嵌版本代证外部启动器。

固定官方tag为413d278a87a69b453efabf8d1fedb9940385e8c6。npm/src与该commit完整字节比对：coding-agent1831份、utils127份、Stats92份、TUI537份全部相同；npm另有tool-views.generated.js生成文件，无Git对应，不补造同源证明。

Settings563→569定义、421→426 UI：新增display.advisorCollapsedLines、session.worktreeScope、retry.rateLimitWalksChain、tools.xdevNotices、extensionHandlers.modeControl；既有仅autoResume说明变化，明确模型恢复失败且禁止回退时新交互会话不载入已保存历史。37域中32份字节不变，8动态getter与所有导入选项/共享思考边界保持；其余420项不重译。无UI的gc.autoCompress不补造译文，原type/default/value/group/凭据/条件/保存不改。

Commands88定义保持、96→97标识、8→9别名：context/hub说明变化，新增subagents别名；其余86条说明与27动态回调不变。完整30命令文件仅session/lifecycle变化，resume continuation由官方实现。裸/、折叠skill同步、viewSession、switch有效层级、effort键位、同步/异步/partial/AbortSignal/可选能力和descriptionMatch保持；静态例外仍仅switch/loop。新增真实provider的新描述命中/别名消费者回归；官方editor移动光标关闭旧补全不由插件接管。

Stats179包文件仅package.json/CHANGELOG变化，92源码/73客户端逐字节不变，609键/105严格模板不重译。92Stats源码加26运行边界固定commit相同；postmortem可延长cleanup、SIGTERM恢复提示与TUI DA1 drain独立审阅/实测。catalog5948→5947，2增3删，保留模型解析后cost对象变化0，计算仍归官方。

冻结安装与完整check通过：67pass/0fail、2656断言，426/426设置、88/88命令/97标识，Schema/命令漂移0，1885显示变更、3次恢复、源码冒烟网络0。真实绝对路径compiled smoke退出0，3页建/3关、两单监听器服务、flags/用户preload合并、空格路径0700/0600、故意断言失败/正常回收、doctor3/1/0的link manifest警告及dry-run/标准卸载如实留证；16目录GET、2身份GET、1无凭据HEAD均dispatch前拒绝，推理POST0。

真实TUI四轮退出0，78文字帧，其中后三轮基于本轮适配源码。五个新设置及autoResume说明、中文搜索、回退链false→true→false原生保存、en/zh恢复和effort英文参数隔离实测；裸/、九别名、两技能数量/Tab展开/原描述、原Tab/Enter执行Settings与subagents、description-only Enter保留原查询、光标移动关闭旧补全、quoted文件原Tab、plan/loop与Shift+Tab均留证。两个真实SDK零请求子会话经原生Agent Hub Enter聚焦，Sonnet low→high→low及真实键位low→medium恢复，Main Opus/high保持；Main priority/Child none的effectiveServiceTier原生picker回调以合成本地perf激活惰性分支后实测，不声称真实测速或参数ranker排序差异。两个child均dispose/移除，四PID/PTY回收。GET79/HEAD14均分发前拒绝，agent_start0/POST0；保留Hub页签/技能断言、旧ASCII提示预期及光标残留“/spawn-proof s”被input护栏拒绝的驱动失败，后续正确路径另留证。

网页已实测十一可见路由双语、请求错误/输出正文、工具Span参数/结果、三图表、390px/键盘、English刷新与同origin重启、双项目4→5会话/16→17请求自然SSE/React更新、36份完整API与原版逐值相同、15002ms真实keep-alive。原静态/只读API跨Host/Origin200、无CORS授权、judge GET405/缺错操作头及身份头伪授权POST403保持，不发送有效judge。仅测试子进程opener转交真实URL，所有页面/服务/私有目录按账本逐阶段回收；驱动的Node相对fetch、隐藏路由、模态/菜单遮挡、首个pre误选及失效闭包错误均保留，不当作产品修复。一次开页前失败未获得target ID，与已知页数分列，不能补造总数。

**新增Stats硬阻塞：官方客户端冷摄取竞态。** 在未注入汉化的原始18.13.3 compiled及包装版都独立复现：首次overview请求取0，SSE版本1→2先于旧GET0完成；18秒后UI仍0、API已16。实际CDP原版/包装事件及结果保存在仓库外。对应官方query.ts的run在同键请求未完成时返回，版本effect不因旧结果完成再次运行；不在插件复制官方查询/轮询/强制刷新来掩盖。不把已有数据和后续自然更新通过当作首次摄取已修复，Stats完整验收未过。

Profile/XDG四组合8个新compiled发现实测：稳定逻辑包路径在cache-v1→v2且旧址删除后仍发现；缺SHELL/USER/LOGNAME时真实UID501→id→dscl取/bin/zsh，保留无关shell内容/0640；无Bun的version/JSON/summary与原版逐字同状态，移除依赖桥后pi-utils负对照实际失败而四次标准卸载仍成功。含三次驱动失败共98命令组/136已知PID全部消失、四root删除，150GET/12HEAD拒绝、POST0；未创建页面或Web服务。

生命周期：三类smoke信号初轮及补强轮均130/143/129，先记native/private/target再中断；原/包装真实PTY先证ISIG、VINTR03、foreground PGID后Ctrl+C均0。compiled异常1，native/launcher SIGKILL137、父消失orphan wait保持unknown；即时和延迟350ms的DA1 drain应答均真实退出0。19页建/19关、12Stats服务、7bridge、11private、128已知PID终局回收，独占Profile/root删除。初次DA1夹具200秒超时、supervisor未记录与初三轮信号网络计数缺口如实保留，不借后续通过冒称全历史完整。

父网页与预检共13个已登记target创建/13关闭，另一次开页前失败未取得target ID、仅记录尝试，不能计入已知总数；末次受管tab列表为空。网页/冷竞态诊断共20个真实Stats服务顺序复用51853端口，全部真实退出0、native PID消失，12个具名private目录全部ENOENT；诊断/中英/路由/重启均复用阶段主target，失败先回收后另建。78帧、原始CDP竞态与资源账本已保存仓库外，父临时源码包/HOME/夹具/opener/root全部删除。不退出共享工具浏览器，不操作用户页面或历史未知页；工具init_scripts/addInitScript跨导航未生效已报告，不把缺失审计当有效网络证明，最终竞态证据来自原生CDP Network。

**不发布**：桌面screenLocked:false、displayCount2，但control.acquire返回unanswered，已release；默认opener阶段未启动，不以受管URL转交代替，不继承历史例外。另有上述原官方cold-ingest竞态，禁止创建18.13.3 tag/Release。最终main/CI、GitHub冷安装和本机同源upgrade均须以各自精确现场输出核对，本文不预先宣称通过。仍在运行的旧Agent不视为新版进程，升级后须重启。


## 18.13.1 当前维护候选（未发布）

现场起点：本地/远端main同为b7298a164c3d110df3f297504ae061719af21ad0，package/真实宿主/GitHub来源插件均18.12.6；正式tag和Release已为v18.12.6，精确提交CI39822109557成功。Windows PR #1仍CLOSED、isDraft:true、mergedAt:null，保护42项既有未跟踪内容，不混入主线。

官方coding-agent、pi-utils、Stats最新稳定版均18.13.1，coding-agent精确依赖同版utils/Stats。经受管`omp update`将官方18.12.6→18.13.1，实际内嵌Bun1.4.4，SHA256为f9c66e8725cf132a6de31b2321908ae1c43c668de12c91deaf368d25c01947d8，与官方资产一致；固定tag为0838d2ab4407b74e870de07e1a6780a13c7d542c。初次绝对路径update继承了wrapper优先PATH，错误地下载整包到wrapper旁；超时/取消均发生在swap前，wrapper未改。两个具名.new文件按已退出PID回收，改由现有wrapper的update路由使用官方49.4MB patch完成，不把该驱动错误当成产品修复。

Settings559→563定义、419→421 UI：新增tools.restrictedFolders和async.printWake，新增非UI session.warnCost/maxCost不补译；既有仅power.sleepPrevention总说明和idle选项变化，明确执行轮次防睡眠、空闲和等待后台任务不保持唤醒。其余418项既有UI及8动态getter不变。37域、包内/外导入选项与共享边界完整审查，90份固定commit/npm来源逐字相同。官方新增restrictedFoldersNotProject条件保护项目受限路径不提升为全局；保留原路径/value/default/group/凭据/保存与显示选项隔离，不复制审批或睡眠逻辑。

Commands87→88定义、95→96标识，新增local；8别名、原87条英文及27动态回调不变。30命令文件中7份变化：completions/session/registry/control/lifecycle/modes/helpers draft；local异步文件补全、pause计数及原生草稿恢复归宿主管理。43份固定commit来源与npm内容匹配（读取器末尾空白规范化，不冒称原始下载字节hash一致）。裸/与折叠skill:同步、partial/取消/可选能力、viewSession、switch有效服务层级、effort键位与descriptionMatch保持；静态例外仍仅switch/loop。新增消费者边界回归使用真实隔离local文件及编码URL、会话目录切换，不执行编辑器。

Stats179包文件仅package.json版本/官方依赖变化，92源码/73客户端不变，609键/105严格模板保持；118份固定commit/npm来源逐字相同。23运行边界中5份变化涉及CLI布尔元数据/Windows标题保护、formatNumber可选小数参数、parseJsonlLenient游标、$whichAll；Stats/opener既有调用行为保持。catalog5901→5948模型，64增17删，209个既有cost对象变化含浮点表示差异，计算仍归官方。实际compiled十一页zh/en/zh、原请求/错误正文和工具Span、三图表、390px菜单/键盘、English刷新/路由/同origin重启、双项目4→5会话/16→17请求自然SSE/React实测；初始34份、增量36份完整API与原版逐值相同。

最终frozen/check通过：66pass/0fail、2611断言，421/421设置、88/88命令/96标识，Schema/命令漂移0，1863显示变更、3次恢复、源码冒烟网络0。删除新增local回归中的冗余非空断言后，消费者边界单测35断言通过，再完成上述完整检查。真实compiled各切片结果、精确最终CI及冷GitHub安装另以本轮实际输出记录，不能由此自动视为通过。

真实新compiled TUI三轮退出0，176文字帧：Settings中文搜索、新受限文件夹/printWake/sleep说明、printWake false→true→false原生保存恢复、同进程zh/en/zh、思考选项中文与真实/effort参数英文隔离均实测。Commands裸/、八别名、新local中文及local://Original%20filename%20%231.txt原生Tab插入、原Tab/Enter执行Settings、description-only Enter保留原查询、两真实skill数量/展开/原说明、第三方与quoted文件均留证；18.13.1的force:现场有中文“无启用的工具”候选，不沿用历史无候选假设。

TUI动态plan/loop开关与暂停、原生model/switch、Shift+Tab和ASCII/Unicode恢复实测。官方SDK两次真实零请求idle子会话通过Agent Hub Enter聚焦，model/switch/effort跟随Sonnet子会话，子low→high→low及真实Shift+Tab low→medium后恢复，Main Opus/high保持。合成本地perf数据仅激活惰性分支，实际记录model/裸switch对Main priority、Child undefined的effectiveServiceTier调用，不冒称真实测速或参数排序差异。88项断言中82通过、6个驱动预期失败保留并另验正确路径：force历史假设、键位观察面、skill namespace、空local夹具、Sonnet不支持xhigh等；非产品修复。agent_start0/POST0，77GET+16HEAD均dispatch前拒绝；两子会话dispose/移除、三PID退出0/消失、三PTY及整个runtime root回收。partial/取消/可选能力由本轮行为回归补充，不冒称UI触发。

真实绝对路径compiled smoke退出0：Bun1.4.4、3页建/3关，正常/人为断言失败回收、原URL单监听器、已有--smol/用户preload、空格路径0700/0600、中文/English刷新、JSON透传、doctor、dry-run和标准卸载通过；隔离link doctor3/1/0的未创建manifest警告如实保留。15目录GET、2身份GET、1无凭据HEAD均dispatch前拒绝，无推理尝试。驱动SIGINT/SIGTERM/SIGHUP分别130/143/129且每轮2页全关。

Profile/XDG四组合实测稳定逻辑包路径：cache-v1→v2并删除旧址后新compiled进程仍发现插件。缺SHELL/USER/LOGNAME按UID501取得/bin/zsh；保持无关shell内容和0640，卸载恢复。所选Bun移走后version/JSON/summary透传与原版输出/状态相同；移除复制包依赖桥且pi-utils负对照import真实失败后，标准卸载仍成功。

CLI生命周期36项HTTP对照保持原跨Host/Origin200、无CORS授权，judge GET405、缺/错误操作头及身份头伪授权POST403，不发送有效judge；原/包装SSE分别15007/15004ms收到真实keep-alive。原/包装PTY先证ISIG、VINTR03、前台PGID后Ctrl+C均退出0；故意compiled异常1、native/launcher SIGKILL137，父消失后wrapper/native/guard/private回收，孤儿wait状态不伪造。CLI切片含失败历史共17个具名页面创建/17关闭，155PID、34端口、19private最终无残留，专属浏览器/Profile/脚手架回收；保留Puppeteer入口错误及pty.py遮蔽标准库两次fixture失败。

干净GitHub安装首轮超出派生smoke驱动45秒截止，父退出143但嵌入式安装子进程仍存活；其argv含本轮独占已删除root，按此明确归属终止PID49988并确认ESRCH，不把rootRemoved:true误当完整回收。修复scripts/smoke-cli.ts：每条命令创建独占POSIX进程组，先记PID，截止对整组TERM/KILL，finally等待根进程并确认组消失后才记groupClosed；成功路径也清掉迟到后代。修复后独立真实shell后代的正常根退出与加速截止回归均确认后代消失；真实compiled smoke正常及SIGINT/SIGTERM/SIGHUP重跑分别0/130/143/129，新增9页建/9关、5个Stats服务/private回收，38个命令组全关闭。完整frozen/check再次66/0、2611断言通过。

本机按原GitHub来源执行官方plugin upgrade：插件18.12.6→18.13.1，磁盘coding-agent/utils/Stats均18.13.1，doctor5/0/0；来源清单与pi-xcode-mcp0.1.0保持，无需历史候选曾使用的卸载重装。最终SHA的CI与干净GitHub安装仍分别以现场输出核对，不用中间7c56191的CI40531502227替代后续提交。

资源门禁：本轮先建run账本，受管headless正常/人为断言失败清理均恢复空baseline。显式Chrome首次启动报无page target，锁PID随后ESRCH且专属Profile已删，target数量unknown保留。父网页切片及预检共7个已知target创建/7关闭/0已知残留，每阶段复用一个主target，失败才重新建立；驱动的模态遮挡、Node上下文location、窄屏菜单遮挡及hash-only导航误保留旧DOM均保留，未当产品缺陷，关闭/安全恢复后另留正确交互证据。网页六个真实服务退出0、49629端口及四个具名private目录消失，官方单监听器/Bun1.4.4合并--smol/用户preload生效；六次本机身份GET在dispatch前拒绝，POST0。父网页HOME/fixture/临时目录/opener/guard脚手架已删，保留仓库外证据，不退出共享工具浏览器或用户浏览器。

**不发布门禁**：当前桌面screenLocked:true、displayCount0，不能取得可靠原生默认浏览器页面归属及安全关闭条件，未启动默认opener阶段；不以测试子进程URL转交替代，不继承18.12.1例外。不得创建18.13.1 tag/Release；源码候选及本机宿主更新不等于三部分完整验收或发布。后续只能在本轮所有门禁及资源回收、最终提交macOS/Linux CI和精确SHA冷GitHub安装都通过后发布。

## 18.12.6 已发布基线与历史验收记录

现场起点：本地/远端main同为6834b4e53f0621f3ae10f1306ea0b0436422e2f9，package/官方宿主/GitHub安装插件均18.12.5，doctor5/0/0；正式Release仍v18.12.1，最终旧提交CI39628081451的macOS/Linux均成功。Windows PR #1仍CLOSED、isDraft:true、mergedAt:null，独立归档不混入主线；保护42项既有未跟踪内容，不reset/clean。

通过受支持`omp update`将实际官方二进制18.12.5→18.12.6，SHA256为cfbb5e38cd8f8a3be55e710700be587d287deaacdc58c9b0a661c5086bccfe58，实际内嵌Bun1.4.3。coding-agent、pi-utils、Stats最新稳定版均18.12.6且精确同版依赖，开发依赖/宿主范围/来源同步；官方tag45c35e40c46166dc726ccc52f5d27f40f2449f99。插件编号不代替实际宿主或Release证据。

Settings419→419，无新增/删除/原文变化，完整37域与导入选项/边界82来源逐字相同，8个动态getter/共享effort原文不变；90份目标固定commit/npm来源匹配，未变译文与420条平台原文哈希不重写。上游新增扩展延迟加载，实际复现主启动等待元数据时关闭，旧实现关闭后仍挂载中文；修复后主关闭进入终态、通过现有串行链恢复，迟到启动/语言选择不能重挂，子会话隔离保持。独立reproducer先失败后通过，原Auto Resume描述符恢复；生命周期回归纳入既有隔离子进程。

Commands87定义/95标识/8别名/27动态回调不变，完整30命令文件中6份实现变化（lifecycle/session/types及helpers mcp/parse/usage-accounts）另审；46份目标固定commit/npm来源匹配。新增失败标记及MCP OAuth reauth可能开页/改凭据，不用于无副作用验收；viewSession/effectiveServiceTier、effort真实键位、裸/与折叠skill同步路径、partial/取消/可选能力/descriptionMatch合同保持，静态门禁不放宽。

真实compiled TUI六轮均waitpid退出0，452文字帧；后五轮使用关闭竞态修复后的源码。Settings首次/与首次提交/settings中文，中文缓存搜索、auto→long→auto原生保存恢复、同进程en/zh、Unicode/ASCII与effort参数英文隔离实测。Commands裸/、原Tab接受/Enter执行Settings、第三方原文、plan/loop状态、quoted文件、descriptionMatch原查询保护、两技能中英数量/Tab展开及真实idle子会话Agent Hub焦点均留证；Main Opus/high与查看Sonnet/xhigh隔离。真实Shift+Tab为high→xhigh→max，再由原生命令恢复high，旧循环预期失败不抹除。原生model/裸switch picker实测委托查看会话的effectiveServiceTier（Main priority、子none）；仅合成局部performance数据激活惰性分支，不请求模型。switch参数ranker未调用tier callback，不冒称已验证参数层级排序差异。八别名均实际输入；--no-tools夹具下七条显示中文候选，精确force:无候选说明，不算八条可见译文。

上述79项TUI断言72通过、7个驱动预期错误及一次helper参数错误保留，后四轮断言全部通过；六次SDK子会话dispose、六个具名PID消失、PTY/root回收。agent_start0/POST0，131GET+23HEAD均dispatch前拒绝。后四轮在首个editor出现即输入/，捕获列表已中文；未伪造强制eager或普遍首帧时延保证。结构化证据、452帧与原始字节在本轮local artifacts，不提交会话或日志。

Stats179包文件仅package.json变化，92源码/73客户端保持；23份固定commit/npm运行边界来源相同。609键/105严格模板、DOM白名单/数据排除/异步节点复用不变；catalog5900→5901模型（3增2删、保留价格不变），计算仍归官方。真实compiled十一可见路由zh/en/zh、请求/工具Span追踪、三图表、English刷新/路由/同origin重启、390px菜单/键盘已实测；双项目由5会话17请求自然SSE/React至6会话18请求，实际15秒heartbeat，37份完整API与12项HTTP对照一致。原静态和只读API跨Host/Origin200保持，judge缺方法/操作头405/403，不把身份头当授权，不执行费用评估。最初4会话16请求，首次增量达到17后驱动方法调用错误已回收，正式后续17→18独立留证。

冻结安装及完整check通过：65pass/0fail、2566断言，419/419设置、87/87命令/95标识，Schema/命令漂移0，1859显示变更、3次恢复、源码冒烟网络0。真实绝对路径scripts/smoke-cli.ts通过：3页建/3关、2个官方单监听器服务、合并--smol/用户preload、空格路径与0700/0600、正常/故意失败回收、dry-run和标准卸载。13目录GET/2身份GET/1无凭据HEAD均dispatch前拒绝，推理尝试0。

Profile/XDG四组合实测8个新compiled进程退出0；官方稳定逻辑包路径经cache-v1→v2、删除旧址后仍发现插件。缺SHELL/USER/LOGNAME从UID501取得/bin/zsh，保持无关shell内容/0640；无Bun的版本/JSON/summary透传、dry-run与移走依赖桥后标准卸载通过。doctor3/1/0的Not created yet警告保留；81直接子进程/89已知PID均回收，76目录GET全部拒绝，POST0。此处只模拟GUI缺环境，不冒称真实GUI启动。

原/包装真实PTY的ISIG、VINTR03与foreground PGID实测，Ctrl+C退出0；native/launcher SIGKILL与父消失后端口/private回收，Bun返回null退出码不补造0。冒烟驱动SIGINT/SIGTERM/SIGHUP分别130/143/129，每轮2页建/2关、服务/bridge端口、具名preload及独占浏览器/Profile/root回收。

驱动失败保留：首次指定Chrome路径启动未取得page target，具名页未创建，专属Profile锁PID91158后已不存在；不伪造该次target/页数。后续受管headless正常/断言失败回收均恢复基线。网页初轮误取所有挂载路由中隐藏Overview的h1、tab.press签名/不存在的waitForFunction、窄屏菜单动画尚未完成时点击失败，均先关闭本轮页/服务后修正驱动；正式逐可见h1/原生菜单键盘与API断言另留证，不算产品修复或全轮无失败。每阶段复用主target，失败才新建；不关闭共享浏览器进程。

适配提交a2eeffd的CI39804824946已实际完成macOS/Linux两门禁，随后干净GitHub安装同提交，doctor4/0/0、默认PATH接入、新登录shell（path_helper之后先断言自有open与wrapper）、实际官方原URL单监听器、390px中文/English/刷新、dry-run与标准卸载均通过；此处仍只验证测试opener转交。本机官方plugin upgrade虽升插件至18.12.6且doctor5/0/0，磁盘coding-agent/utils/Stats仍18.12.5；--force重装未刷新。仅用官方卸载该插件再同源重装后，三项依赖均18.12.6，doctor5/0/0；pi-xcode-mcp0.1.0及来源清单未变。补充证据后的最终提交CI/冷安装仍须现场按精确SHA再核，不拿a2eeffd代替。

2026-10-22继续验收时，本地/远端main均239b19b3b292d5f261d67f8aef6405820aa1d77d，package、真实宿主、GitHub插件及三项磁盘依赖均18.12.6，doctor5/0/0；该精确提交CI39806582050的macOS/Linux均成功，冷GitHub安装亦有同SHA证据。相对已验适配提交a2eeffd仅CHANGELOG/CONTEXT两份文档变化。独立再次查询三个npm稳定版均18.12.6，coding-agent精确依赖同版utils/Stats。

真实默认opener补验run为omp-release-18126-qNVXeV：桌面已解锁且有两个显示器，取得过实时控制许可，原生Chrome窗口接口仍不可见，故使用已连接Chrome relay读取真实target身份并定向观察/关闭。先记录两个既有用户target；用户期间新增并导航第三个target，仅更新归属基线，不关闭或回退用户操作。正常及故意断言失败的空白页清理预检均通过。Chrome为系统http/https注册的默认应用，既有进程55997只读记录、不终止、不修改Profile。

隔离HOME/PI_CODING_AGENT_DIR/Profile/XDG与含空格TMPDIR，实际GitHub冷安装18.12.6自动接入启动器、doctor4/0/0；没有替换open或修改系统默认浏览器。仅在测试子进程的用户preload记录Bun.spawn原调用后原样委托，三次实际官方Stats分别在52857、53313、53592端口各调用/usr/bin/open一次、子进程均退出0，原始URL精确为各自http://127.0.0.1:端口。每次lsof均只有该真实官方进程的原host/port单监听器。故意断言失败分支与最终正常分支均先关闭新target、再SIGINT退出0并确认端口/private目录消失；最终正常分支中文默认、English刷新保留、切回中文和API相同通过。

补验驱动失败仍保留：按URL而非target ID比较基线，误将用户自己的X页导航判作回收失败；重新读取三个原target ID，均保留、所有自有页均已关闭。另一次误用tab.waitFor函数签名，finally先回收后改用原page.waitForFunction重跑。该补验阶段共6页创建/6页关闭/0自有残留（3个清理预检空白页、3个真实默认自动页），3个Stats端口及3个private目录消失，受管tab列表为空，标准卸载撤销启动器、dry-run不撤销，隔离root已删除；3个目录探测GET在dispatch前阻断，POST0。私有账本及截图保留在仓库外，不提交浏览器个人数据或日志。

18.12.6真实默认opener门禁现已通过，不继承18.12.1例外；此前锁屏状态属于初轮历史，不再代表当前桌面。历史18.12.3潜在52700原生页仍无可认领身份，未触碰、未借新轮证明历史零残留。旧轮Chrome首次启动target数量unknown仍照实保留，不将已知页计数冒充全历史总数。任何后续最终文档提交仍须按其精确SHA完成macOS/Linux CI及干净GitHub安装/Stats/卸载，再创建未使用的18.12.6 tag与Release；本文不代替远端发布证据。

## 18.12.5 历史未发布候选

现场起点：本地/远端main同为3707548d，package与GitHub安装插件18.12.3；插件锁指向GitHub同提交，doctor5/0/0，另一个插件不动。正式Release仍v18.12.1，Windows PR #1仍CLOSED、isDraft:true、mergedAt:null，独立归档不混入主线。通过受支持omp update将真实官方二进制18.12.3→18.12.5，SHA256为5e50df9879de9165d5c6df5e48bb5d038737270013cd849e189da7774fb7368b，实际内嵌Bun1.4.3；三个官方npm包最新稳定版均18.12.5且coding-agent精确依赖同版utils/Stats。官方tag为d5cd750e41fede277f9eb933455da92a0738915e；源码编号/main均不代表Release。

Settings419→419，新增/删除0，复核2项：providers.cacheRetention.long保留Anthropic/Bedrock 1h、OpenAI GPT-5.6+ Responses 12h、较贵写入与仅运行中保温；compaction.methodOrder.remote补充Bedrock支持。首次只比注册域漏掉导入的compaction-methods选项，完整check以67pass/1fail检出哈希漂移；扩审37域的非type import、本包23依赖及外部UI来源后修正，不放宽门禁。固定tag/npm共71文件逐字相同。默认值、value、group、getter、凭据、原生保存与共享effort原文不变，未变译文不重写。

Commands87定义/95标识/8别名/27动态回调保持。30命令文件仅builtin-completions.ts变更/move的目录分隔符补全，不翻译参数或接管匹配。viewSession、switch有效服务层级、effort键位、同步/异步/partial/AbortSignal/可选能力与descriptionMatch/原生Enter保护保持；固定tag/npm36关键文件相同。Stats179包文件仅package.json变化，92源码/73客户端保持，609键/105模板和数据边界不变；固定tag/npm14关键入口相同。utils测试运行时与日志目录变化独立审阅，不据此复制业务或替换官方编译Stats。

冻结安装及完整check通过：65pass/0fail、2566断言，419/419设置、87/87命令/95标识，Schema与命令漂移0，1859显示变更、3次恢复、源码冒烟网络0。删除新增的文案/转发型重复测试，不用重新钉死措辞代替行为验收。

真实新compiled TUI实测中文搜索、新缓存auto→long→auto原生保存恢复、缓存/压缩新说明、同进程en/zh及effort参数英文隔离；裸/、8别名、第三方原文、原Tab/Enter执行Settings、description-only Enter将/menu原查询交回输入护栏、quoted文件Tab、/move .先补./。原生plan开关、loop3轮→Escape暂停→关闭、Shift+Tab high→xhigh→high、/switch在Opus/Sonnet间切换及模型ID保留。父驱动保留168文字帧；最后进程退出0。技能与查看子会话焦点由独立compiled切片另验，不以这些帧替代。

独立compiled技能/焦点切片两轮退出0，150文字帧：两技能数量中英/原生Tab展开与第三方/skill英文边界通过；官方SDK真实零请求idle子会话经Agent Hub Enter聚焦，Sonnet low→xhigh不改Main Opus/high，model/switch/effort跟随viewSession，实际switch往返/model picker current留证。真实Settings ASCII↔Unicode与Shift+Tab恢复实测；两轮agent_start0/POST0，31GET/8HEAD由护栏拒绝。首轮overlay固定Unicode的驱动错误保留，正式新进程纠正；附带preload进程退出码unknown但具名PID均消失，子会话dispose及独立slice回收已确认。

驱动失败不抹除：首次漏掉setupVersion/官方PATH、预期大小写/文案错误及Escape关闭层级判断均先退出本轮进程再修正；/plan on被官方当作prompt，产生1次agent_start和1次POST尝试，已由真实compiled异步无Socket护栏在dispatch前拒绝，未发送模型请求。正式后续仅裸/plan切换，不能称全历史零尝试。正常exit后killpg被拒，waitpid明确返回该子进程退出0后不再发信号；不伪造未知孤儿退出码。

Stats实际十一页en/zh、各空态、请求抽屉/追踪/工具Span、三指标图表、390px与Tab焦点、English刷新/路由/同origin重启实测；双项目4会话16请求，在已存在的真实Profile目录新增JSONL后自然SSE/React至5会话17请求，另读取实际15秒keep-alive。初始31份、增量后34份完整API/请求/trace与原版逐值相等。12项HTTP对照保留原跨Host/Origin静态和只读API200、judge缺方法/操作头405/403；身份头不是授权。模型/项目名Overview、Requests、路径、正文、错误原文及canvas保留，不执行judge或费用确认。

网页首轮夹具误把namedProfile数据写到PI_CODING_AGENT_DIR，按官方dirs解析修正并冷启动后实际摄取；另两个浏览器驱动接口错误均先回收自有资源后重跑，不算产品修复。每次仅一个主target、路由与重启复用；失败才另建具名target。所有启动均先登记真实URL、compiled PID/BUN_OPTIONS/private路径并在实际页面观察后ack测试opener，不调用系统默认opener。原/包装真实PTY均证明ISIG、VINTR03与foreground PGID后Ctrl+C退出0；native/launcher SIGKILL与父进程消失后端口/private回收。即时SIGKILL断言曾早于守护宽限期，后续按明确所有权确认实际回收，保留该驱动失败。

真实绝对路径scripts/smoke-cli.ts通过：3页建/3关、两官方单监听器服务、合并--smol/用户preload、空格路径0700/0600、正常/故意失败回收、dry-run与标准卸载均实测；13目录GET、2身份GET、1无凭据HEAD均dispatch前阻断，推理尝试0。独立四种Profile/XDG切片通过8次新compiled发现、cache-v1→v2删除旧址、缺SHELL/USER/LOGNAME按UID501解析/bin/zsh、无Bun版本/JSON/summary透传与移走依赖桥后卸载；87直接子进程回收，76GET阻断、POST0，doctor3/1/0警告不隐藏。缺Bun的4次卸载dry-run退出126，不把它们计作成功。

三类冒烟驱动中断另验：SIGINT/SIGTERM/SIGHUP分别退出130/143/129，各自2页建/2关、一个官方Stats服务/bridge端口及具名private目录关闭、独占Chrome/Profile/root回收；私有路径在自动URL转交前已登记，不把仅退出码正确当作finally证据。

**不发布的硬阻塞**：当前桌面screenLocked:false、displayCount2，但两次control.acquire均在120秒超时、state仍inactive，已release；没有实时确认，不能安全操作默认浏览器新页，因此该阶段未启动。测试opener转交不替代默认opener，18.12.1单次例外不延续；18.12.3历史52700潜在原生页仍无可认领身份，不擅自关闭。精确最终CI、GitHub冷安装和本机来源升级在提交后按实际输出独立核对，不能由本文预先视为通过。本轮已知具名页/服务/私有目录与临时脚手架均须最终核对；不合并历史未知页宣称全历史零残留。

## 18.12.3 历史未发布候选

本轮通过受支持 `omp update` 将真实官方二进制从18.12.2升级至18.12.3，内嵌Bun1.4.3，SHA256为f2a657b3320fcafa23055053940a45b26a8d3254e1412a158838013d670d6ec5。coding-agent、pi-utils、Stats最新稳定版均为18.12.3，coding-agent精确依赖同版utils/Stats。开发依赖、宿主范围与翻译来源对齐；目标官方tag为53a0377db6845e0dae606146130766ec92d407fd。开始时本地/远端main同为71102b78，正式Release仍v18.12.1；不把候选或main当作发布。

Settings418→419：新增`async.widgets`，保留widget模型角色（默认smol）为每任务首次生成规格、后续更新无需模型调用的语义；复核`tools.approvalMode`新增always-ask-cached及总说明，文件读取也询问、文件/文件夹与当前/所有会话授权范围、exec仍需确认不弱化。默认值true/yolo、原value/group/getter/保存不变；无UI的shellCommandPrefix不补造译文。完整宿主源码1788→1806文件比较，41个去重设置注册/域文件逐字对照固定官方tag；变化仅tools/settings.ts与exec/settings.ts。

Commands86→87定义、94→95名称/别名、8别名无漂移，新增forget-approvals独立译文，不执行清除授权。27动态回调中model/switch/effort改读viewSession，effort候选/提示/执行也跟随查看会话；switch仍由宿主effectiveServiceTier(model)计算。公共provider同步/异步/partial/AbortSignal与可选能力保留，官方新增descriptionMatch和编辑器Enter保护，现有包装保留原字段与item身份，无需改写匹配/插入/执行或放宽静态门禁。11个关键目标GitHub源码与npm逐字一致。

Stats179包文件仅package.json版本及官方依赖变化；92源码/73客户端、stats-cli/openPath/handler逐字不变，609键/105严格模板与browser/mutations保持。utils新增可选throughMissing路径归一化，默认行为不变，Stats未调用；7个关键目标GitHub运行入口与npm逐字一致，不固定npm运行时或复制计算。

本轮frozen/check通过：65pass/0fail、2566断言、419/419设置、87/87命令/95标识、两项漂移0、1859显示变更与3次恢复。首轮62pass/3fail因旧fixture缺viewSession，修正为查看会话合同并增加主/查看会话不同及重新聚焦的候选/当前值回归；不改产品为旧fixture兜底。

真实新compiled主TUI正式轮42项/45文字帧、退出0：中文搜索、新布尔编辑恢复、审批新选项、同进程en/zh、effort参数英文隔离、裸/、8别名、2技能数量及Tab展开、第三方/quoted文件、原生Settings Tab/Enter、plan与loop开启/暂停/关闭、Shift+Tab high→xhigh与恢复、模型picker、纯描述命中Enter保留原查询与Tab显式接受均实测。另以官方SDK创建零请求的真实idle子会话，经原生Agent Hub Enter聚焦；17项/20文字帧、退出0，model/switch随Sonnet子会话而非Opus主会话，effort low→xhigh不改主会话high，English往返、参数原文、Unicode/ASCII设置和effort实际键位提示恢复。两正式轮agent_start0、POST尝试0；不把源码导入或原生Agent定义管理页当作焦点证明。

终端驱动失败如实保留：首轮大小写断言错误后无界SIGTERM等待导致外层超时，PID已证实消失、精确root/launcher回收，退出码unknown；之后的搜索误选、原文预期、技能namespace及不可见静态键位断言纠正均为驱动修正，不冒称产品修复。一轮误用input的action字段，/menu启动了1次Agent、2次POST尝试均由异步无Socket护栏在dispatch前拒绝；改为实际handled:true后正式轮零尝试，不称整个历史零推理尝试。

Stats安全网页轮复用一个主target：11路由zh/en/zh、双项目4会话16请求、请求/trace/工具Span、3指标图表、390px/键盘/空态、English刷新/路由/同origin重启；自然JSONL增量经官方SSE/React至5会话17请求（17280ms），初始35份/增量后76份完整API/请求/trace/entry及CLI JSON原/包装逐值相同，同名数据/路径/正文/错误保留。4次原URL真实转交/ack、4单监听器服务退出0、1页建/关、2private回收；不执行judge。工具汇总`1 failed`徽章仍英文，保留未知安全回退，不宣称全量汉化。

Profile/XDG四组合、物理cache-v1→v2删除旧址后的新compiled发现、缺SHELL/USER/LOGNAME按UID读取账户shell、无Bun透传、dry-run、移走依赖桥后的标准卸载均实测。最终生命周期另36项HTTP对照、原/包装PTY ISIG/VINTR Ctrl+C退出0、native/launcher SIGKILL及父消失清理通过；跨Host/Origin的原静态/只读API200保持，身份头不是授权。最终9页/8服务/6private回收；含驱动失败的该切片25页建/25关，92次HEAD/GET尝试均dispatch前拒绝，POST0。SSE实测流事件，不冒称该切片15秒heartbeat。

**不发布的硬阻塞**：本轮桌面仍screenLocked:true、displayCount0，真实系统默认opener无法建立页面身份基线。Stats网页首个驱动还因登录shell的path_helper重排PATH，潜在调用/usr/bin/open，精确origin为`http://127.0.0.1:52700`；该次默认opener退出/错误及潜在原生页target/存在/关闭均unknown。已知自有页、服务、private及独占Chrome/root均已回收，但不能认领未知原生页、不能称全轮零残留。安全重跑在同一shell、path_helper之后断言自有opener再启动，原URL真实转交不等于默认opener通过。18.12.1单次例外不延续；不得创建18.12.3 tag/Release。最终CI、GitHub冷安装与本机来源更新以实际输出另核，不由本文预先宣称通过。Windows PR #1现场仍CLOSED、isDraft:true、mergedAt:null，保护独立归档，不纳入macOS/Linux主线。

## 18.12.2 历史未发布候选

通过受支持 `omp update` 将真实官方二进制从18.12.1升级至18.12.2，内嵌Bun1.4.3，SHA256为abd9a5b0fef77f4204078e348e233faa0dd3d5d81719cf2b6a9b9478c10eee48。coding-agent、pi-utils、Stats最新稳定版均为18.12.2；开发依赖、翻译来源与宿主范围对齐。官方标签1d5aff90b057ce7dbfe32ea557a527c1b3144b72；最新正式插件Release仍为v18.12.1，不以源码编号或main替代发布。

Settings416→418：新增`tui.completeScrollback`（默认false）和`computer.backgroundFallback`（takeover/refuse，默认takeover）；复核`compaction.idleTimeoutSeconds`的1小时提示词缓存到期前压缩例外。均从官方英文独立翻译；未变化译文不重写。注册分布在modes/tools/session领域；首轮只查config目录漏项，完整check以64pass/1fail检出2项缺译和1项哈希变化，修正后65pass/0fail、2551断言、418/418、Schema漂移0、1855显示变更与3次恢复。该失败保留，不把目录局部比较当完整注册表审阅。

Commands86定义/94标识/8别名/27动态回调不变，静态漂移0；公共provider、同步/异步/partial/AbortSignal/可选能力、switch有效层级与effort selector无相关变化。30个命令文件仅builtin-modes.ts原生`/computer status`配置正文新增backgroundFallback，不翻译目标正文，不宣称整个目录逐字不变。

Stats92源码/73客户端逐字不变，npm179包文件仅package.json变化；609键/105严格模板与UI白名单/数据排除保持。catalog5732→5897行，新增171/删除6，1232既有行变化、376行cost对象变化（包含浮点表示差异，不等于376项实质调价）；coreweave/deepseek-ai/DeepSeek-V4.1-Flash输入0.2→0.15、缓存读取0.03→0.002。默认judge固定到typesafe/jev-1.14.0及openrouter/typesafe/jev-1.14；不由插件复制计算或执行评估。

新compiled TUI保留91文字帧：新增布尔false→true→false、fallback takeover→refuse→takeover，中文搜索、原生编辑、同进程en/zh与effort英文参数隔离；裸/、2技能数量及Tab展开、8别名、第三方、quoted文件Tab、原生Settings Tab/Enter、plan/loop、原生模型picker往返、Shift+Tab high→xhigh及符号恢复。agent_start0、POST尝试0；54次连接/请求尝试均dispatch前阻断。搜索误选后恢复与picker未关闭的断言失败留证；最终Agent Ctrl+C未在驱动等待内退出，按具名进程组SIGTERM回收，退出143，不冒称正常退出0或全轮无驱动失败。partial/取消等由既有行为回归补充，不冒称UI触发。

实际Stats复用主标签，11路由zh/en/zh、请求/工具Span抽屉、三图表模式、390px/键盘、English刷新及同origin重启；双项目4会话16请求自然SSE更新至5会话17请求（1456ms）。11路API、4份完整trace及16份请求详情与原版逐值相等，同名UI键的项目/路径/正文/错误保持原文；费用估价仅打开后取消，无judge可用，不点继续。持久Bun.serve回调跨Eval调用浏览器返回Run no longer active的两轮驱动失败均先关自有页再停服务，改为纯URL队列由当前调用转交；不把工具限制算产品修复。网页阶段3页建/3关、6服务退出0且端口/private目录关闭，32次外连尝试阻断、POST0，临时运行目录已回收。只关闭具名页，不终止共享工具浏览器。

Profile/XDG四组合、物理cache-v1→v2后8个新compiled发现、缺SHELL/USER/LOGNAME按UID解析/bin/zsh、不可用Bun的透传、dry-run/无pi-utils动态导入标准卸载均实测；96子进程退出、目录回收，link doctor3/1/0警告不隐藏。生命周期另验56HTTP合同、38完整API响应、真实SSE heartbeat、原/包装PTY ISIG/VINTR Ctrl+C退出0、异常子进程143、launcher SIGKILL/父消失和三种驱动信号；17页建/17关、15服务/13私有preload目录回收。nullable exitCode驱动超时及导入/路径断言失败留证，未知孤儿退出码不补造。

**未发布门禁**：本轮桌面工具仍报告screenLocked:true，不能建立真实系统默认浏览器页面身份基线，故未启动该阶段。18.12.1单次豁免不继承；仅测试子进程opener转交实际URL不等于默认opener通过。最终提交CI及干净GitHub安装以本轮实际输出为准，不由本文预先宣称通过；任何未验/残留均禁止tag/Release。PR #1现场为CLOSED、isDraft:true、mergedAt:null，Windows归档不纳入macOS/Linux主线。

## 18.12.1 历史发布基线

当前源码版本、开发依赖和真实官方宿主目标为18.12.1（内嵌Bun1.4.3）；实际发布以同版本tag和GitHub Release为准。官方 `omp update` 下载遇ECONNRESET后，用受支持的 `omp update --force` 从18.11.3升级成功；真实二进制SHA256为fa41b27d434380e99b713e4f9ced0f73eb1fc0c409fdf23a57c119971d24bac5。coding-agent/pi-utils/Stats审阅基线同为18.12.1，coding-agent同版依赖保持；官方v18.12.1对应291e055836c210f314af3f73f53244e8e9d09de8。npm Stats只是独立审阅线索，运行时仍是实际官方编译CLI。

维护最初远端main a364115/Release v18.11.1；18.11.3中间候选未发布。18.12.1运行时代码适配及资源驱动修正基线为808aa64，后续14ad3c9仅更新单main治理及发布文档；当前安装提交必须以插件锁文件和doctor现场核对，不以文档快照代替。用户批准单main收敛：原main fc689e7/package18.8.7的15个修改文件及53个未跟踪项先做仓库外私有备份，68个文件逐字节校验及历史bundle验证后，主工作区快进到远端main；旧18.10.4脏工作树以detached状态移入私有归档，原补丁保持。Windows PR #1已关闭、未合并，独立草稿d546017由非发布tag `archive/windows-support-20261018`保留，不宣称正式Windows支持。全部维护分支及Windows分支已从本地/远端移除，只保留main；用户未跟踪内容不提交。

Settings416/416：相对18.11.3仅新增advisor.continueSeverity，nit/concern/blocker原值与默认concern不变；无删除，其余译文不重复修改。新增sharpshooter.minPromptLength和statusLine.segmentOptions.pi.showProfile无UI，不补造译文。Commands86定义/94标识/27动态回调：整个命令目录、pi-tui补全和公共provider合同均未变化；switch有效层级与effort实时selector另审。Stats179包文件仅package.json、CHANGELOG、db.ts、trace.ts变化，73客户端不变；价格peer解析保留官方计算，609键/105模板不扩张。

frozen/check通过：65pass/0fail、2551断言，设置与命令漂移0，本机macOS1846显示变更（Linux CI1845）、3次可逆恢复，源码冒烟零网络。真实绝对路径编译smoke另验Settings共享元数据、link默认启动器、doctor3/1/0、JSON透传、原URL自动开页、网页语言与刷新、Bun flags/用户preload合并、空格路径0700/0600、单监听器及标准卸载；不以源码导入证明编译共享。

18.12.1 SDK使用原生HTTPS暖连，测试子进程同时拒绝fetch和Node HTTP/HTTPS/net/TLS，不继承真实凭据或代理。标准Agent异步callback拒绝返回真实ClientRequest且不创建Socket；目标compiled35秒RPC跨abort timeout存活退出0，原生HEAD与目录GET均阻断。代理暖连分支另验为fetch HEAD，在dispatch前拒绝；并非真实代理连通性证明。正式短smoke分开记录13个目录GET、2个Stats身份GET与1个无凭据HEAD，不把全部GET笼统称为目录发现。

中断门禁的最新正式轮已在转交自动URL之前，从真实compiled marker登记native PID和私有preload路径；随后对照lsof PID及目录0700/文件0600。SIGINT/SIGTERM/SIGHUP分别退出130/143/129，各2页建/2关、Stats/bridge端口关闭、已命名私有目录逐一消失、root删除；完整正常/断言失败smoke再验3页建/3关和两服务/私有目录回收。未捕获private归属时保留run账本并报错，不把端口空当目录回收证明。

驱动用pi-utils/dirs读取同一锁定VERSION，避免包根postmortem抢先exit，并关闭Puppeteer自带三类信号退出。前两次失败均留证：第一轮独占Chrome退出，第二轮遗留headless Chrome77900，已按专属Profile/精确CDP target关闭，再证实PID/端口/private目录无残留后删根。另一次lsof整段输出比较的驱动失败，source finally退出143、2页全关；改为只取p字段后正式轮通过。

更早三次信号轮仅登记页/端口/root，private路径未持久化，不能补造逐目录证明或合并冒称全部历史资源完整。最新正式轮补齐前后路径证据，不回写旧记录。该历史轮未通过；后续独立轮次须在获取资源前重新登记并验收，不回填旧记录。

新compiled干净TUI已验：Advisor启用/禁用条件、concern→nit→concern保存恢复、autoResume false→true→false、中文搜索及同进程en/zh；思考中文显示与effort英文参数隔离。Commands裸/、8个alias、2项skill中英数量与Tab展开、第三方描述、quoted文件Tab插入、原生Tab/Enter执行Settings、plan/loop开关、原生model picker Opus5.5→Sonnet5.5→Opus5.5、switch数据ID、Unicode/ASCII与Shift+Tab high→xhigh→high均保留帧。正式轮agent_start0、POST尝试0、退出0；4个HEAD/46个GET全部阻断。技能说明按官方SQLite/schema及SHA256键预置既有英文，未调用后台生成；partial/取消由已有行为回归补充，不冒称UI触发。

早期TUI失败不抹除：同步HTTP throw测试hook触发官方Cowork abort回调TDZ，并非已证明的Settings缺陷；异步拒绝修正后正式轮未发生。此前误用不支持的 `/model <id>` 被当成prompt，agent_start1、POST尝试7均dispatch前拒绝、退出130；handler throw不能阻止执行。正式轮改用原生picker及精确input白名单（实际拒绝0）。因此不能把整轮合并声称零模型请求尝试；未向模型发送请求或产生费用。

Stats真实11个可见路由中英各验，32请求/双项目4会话的原/包装JSON、10路API及4份trace逐值相等，catalog动态价格匹配；请求/工具Span抽屉、三种图表、390px/键盘、同名UI键数据/正文/错误保留、同origin语言重启保留及自然SSE/React4→5通过。估价只打开后取消，隔离环境未配置judge，没有可用报价；不点击继续、不执行评估。

官方价格口径边界（非汉化差异）：Costs与会话列表unpriced为0、费用$0.11，四份详细trace各unpriced2、费用N/A。边界为minimax-code/MiniMax-M2.1-lightning及刻意缺价的google-antigravity/Overview；db缺价返回unpriced:false，trace递增未定价。原版与包装结果完全相同，汉化层不修补官方计算，也不宣称该上游差异已经解决。

默认/命名Profile与默认/命名XDG四组合通过官方getPluginsNodeModules稳定逻辑路径及物理缓存v1→v2后8个新compiled进程发现；缺SHELL/USER/LOGNAME按真实UID读取/bin/zsh。不可用Bun时版本/JSON/summary透传、dry-run不撤销、移除本地pi-utils后标准卸载通过；保持无关shell内容与0640权限，link doctor3/1/0警告不隐藏。首次裸Bun依赖探针超时已回收，可能自动解析依赖，不能称该失败探针零外网；修正--no-install后四组合通过。

原/包装各25项HTTP合同、16项API完整响应和真实SSE heartbeat一致；原跨Host/Origin静态200不变，身份头不等于授权。真实PTY ISIG/VINTR前台Ctrl+C退出0，官方子异常、wrapper SIGKILL、父消失、非法/占用端口、空格路径及私有preload回收另验；孤儿退出码unknown。Stats网页五轮10页建/10关，生命周期含默认页15建/15关，均无剩余；精确target/PID/端口与失败驱动证据独立保存，不扩大为整个历史run总数。

默认opener未验证项：历史18.12.1原版 `/usr/bin/open` 曾按精确origin/新AX ref认领并恢复原页；包装失败轮因普通Chrome基线消失在启动前停止。后续实时桌面控制返回active:false，用户选择不控制桌面，未执行该轮默认opener。2026-10-19用户明确选择“豁免该项，实际发布”：**仅对18.12.1发布豁免真实系统默认浏览器的打开/失败回收验收，必须在Release标注未验证**；不再申请桌面控制，不以headless转交URL冒充默认opener通过。该例外不放宽其他门禁，也不自动用于后续版本。早期资源账本缺口及失败仍保留，不补造历史计数；新轮资源须独立完整回收。

单main新轮验收：真实编译版TUI完成50项通过检查、96文字帧，Settings与Commands分别复核；正式已见证BUN_OPTIONS preload的进程agent_start0、POST尝试0。首次NODE_OPTIONS未执行的无护栏轮和两项驱动断言纠正保留，不把它们改写为通过或声称全历史零外发。Stats新轮含正常/故意失败回收、11导航中英、双项目32请求、10API/4完整Trace、抽屉/图表/390px/键盘、同origin重启与SSE；8页创建/8关闭、7个Stats实例退出0，具名private/driver/Profile均回收，初始blank目标完整持久化。只有测试专属opener转交已验，不等于默认opener。官方费用口径差异仍原样记录，不由插件修补。

## 已确认的产品边界

- 使用官方二进制与原生 `/settings`，不复制设置面板。
- 当前 Settings 为 526 项 UI 元数据、697 定义、14 动态 getter；新增项只译显示，其余不重译。保留设置路径、类型、默认值、选项 value、group、条件、凭据、getter、保存与恢复。
- 当前 Commands 为 94 定义、104 名称/别名的顶层说明、实时状态与技能数量；10 别名、27 动态回调。显示层保持 viewSession、有效服务层级及 descriptionMatch，透传草稿内同步动作；不改命令、参数、排序、插入、执行，第三方/未知/路径/模型 ID 保留原文。
- 页签、分组标题与硬编码操作提示保留官方原文。这是本轮适配明确确认的范围，不宣称完整 TUI 汉化。
- `/settings-language` 提供语言选择器；`zh` 挂载中文，`en` 恢复原文，无需重启，只需重新打开设置面板或命令补全列表。
- 设置语言只保留在当前进程，下次启动默认中文；设置汉化不写配置、不读当前设置值或凭据、不联网。
- 插件安装验证/扩展加载默认安装 Stats PATH 启动器，无独立启用命令。直接 `omp stats` 运行真正官方 CLI，以 Bun 启动预加载包装其页面响应，在原监听器提供同源中文 / English 脚本；不固定 npm Stats、不另起代理、不替换浏览器打开动作。正常卸载自动撤销自有启动器/PATH，dry-run 保持。
- argv、cwd、Profile、stdio、数据源、原 `--port` / `--host` 与 CLI 独立评估上下文不变；只有官方 Stats 一个服务。现有 BUN_OPTIONS 保留，预加载文件仅用于该子进程，退出清理；同 origin 的语言偏好跨刷新/路由/重启保留。会话 `/stats` 不接管，同数据目录下两入口统计范围相同、评估上下文不同。启动 Hook 不改已运行的服务，OMP/Bun 升级须真实编译版回归。
- 启动器通过官方 `pi-utils.getPluginsNodeModules()` 恢复活动 Profile／XDG 下的稳定安装包逻辑路径；不绑定当前 Git/Bun 缓存物理目录。此目录解析不读取设置值或凭据；标准卸载代码不依赖该动态导入。
- 热插拔指汉化效果开关，不改变 OMP 原生 Plugin/Extension 的安装、禁用和重载生命周期。

## 宿主事实与适配边界

- 设置由 `config/registry.ts` 注册，`config/all-settings.ts` 的 `orderedSettings()` 提供按面板顺序排列的句柄。
- `setting.definition` 是宿主共享引用；适配层动态导入 `pi-utils` 的原始 `VERSION` 与 `coding-agent/config/all-settings`。
- 静态选项可与 `/effort` 参数元数据共享来源；仅为有译文变化的选项建立描述符保留的 Settings 显示副本，原数组和原选项留给其它宿主消费者。撤销恢复字段和原数组，保留另一扩展后续编辑。
- 原生 `config/settings-ui.ts` 每次打开面板从注册表生成 entries，TUI 再生成派生定义。
- 18.4.4 编译版页签/分组共享模块的导入曾实测得到独立副本；当前保留官方页签/分组及原始 group，不拓展面板范围。
- 部分说明是可配置的只读 getter，键位图标随符号预设变化；中文模板必须保留这种动态行为，撤销时恢复原始描述符。
- 单词补全的 Apple 词典选项仅出现在 macOS；`byPlatform` 分别绑定平台原文哈希与选项集合，应用和报告共用选择逻辑。
- `/reload-plugins` 不等价于卸载已加载 Extension。立即撤销汉化用 `/settings-language en`。

## 实现不变量

- 设置适配只修改设置项显示字段；不修改 setting path、类型、默认值、选项 value、group、条件、凭据标记或保存逻辑。命令补全适配只修改返回结果的显示字段，接受补全交回原 item。
- 兼容预检先于写入；中途错误逆序回滚，恢复错误必须可见。
- 撤销恢复原始值/属性描述符，不覆盖另一扩展后续改成不同文案的字段。
- 主会话负责语言状态；子会话不能撤销主会话共享的汉化。
- 活动译文仅根据目标版本官方英文独立生成和复核；保留清楚的产品名、协议和技术缩写。Archive 是 Agent 的只读历史浏览能力，保留 Archive、archive 与 eval，不译为归档操作。
- 新增设置、未收录选项或无法匹配的动态说明安全保留官方原文。

## 维护入口

`bun run check` 执行类型、单元/宿主契约、设置覆盖/漂移、`commands:check` 全量内置命令覆盖与原文/别名/删除/标识冲突门禁，以及三轮可逆应用冒烟。命令报告复用运行时原文匹配，允许已知动态键位变化；动态状态生成逻辑、接口和实际 UI 仍需独立核验。宿主适配变化必须另在实际官方编译版验证，不能仅依赖源码运行成功或旧开发依赖。

仓库不包含定时调度器；历史外部 Orca 任务每天 Asia/Shanghai 23:00 在原工作区执行三部分维护。本轮不修改调度，未核实其当前启用状态；run completed 不证明验收或发布。即使设置或 OMP 无变化，也独立核验 Commands 注册表/动态状态/接口与 Stats 最新稳定版线索和实际运行时；不恢复固定 npm Stats 替代运行时。
- 上游适配以目标版本为编号基线，独立功能或修复递增插件补丁号；已用编号不得复用，明确记录实际宿主。上游无设置变化也须核验接口、自动检查和真实编译版；变化先补译或复核，检查失败不发布。
- 本地和远端只保留main工作分支，不再创建maintenance或feature分支。临时隔离只用detached worktree并逐轮回收；归档tag不是Release。
- 每次正式Release必须递增到未使用的版本，package.json、v版本tag与GitHub Release一致。未发布候选可沿用其已更新编号；有变化且门禁通过后必须实际发布，不能以push/main或本机升级代替，无变化不空发布。

官方上游：https://github.com/can1357/oh-my-pi

文档优先级：`docs/PRD.md` 定义需求；`docs/TECHNICAL-DESIGN.md` 定义实现；`docs/TRANSLATION-GUIDE.md` 定义译文；`docs/OPEN-SOURCE-RELEASE.md` 定义发布门禁；`CONTRIBUTING.md` 定义贡献流程。上游真实行为变化时，先核验再同步文档。
