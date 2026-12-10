# Third-Party Notices

## 当前状态

`src/translations/zh-CN.ts` 依据官方 OMP 19.4.11 的 696 个设置定义和 525 项 UI 元数据独立翻译。相对 19.4.9 新增 7 项、删除 4 项、复核 5 项说明或选项，其余 513 个保留项不重译。原设置值、凭据标记、项目授权和保存由官方宿主负责。

`src/translations/slash-commands.ts` 依据官方 OMP 19.4.11 的 94 条说明、104 个标识和 10 个别名维护。新增 `/perf`；27 个动态回调无变化，`/compact` 的参数与 Spotlight 可用性由原生 provider 决定。参数、候选数据、排序与接受结果不翻译。

`src/stats/translations.ts` 审阅基线为官方 `@oh-my-pi/omp-stats@19.4.11`。当前有 948 个固定键、156 个通用严格模板及 9 个作用域属性模板。npm 源码用于审阅，实际运行使用官方编译 Stats；相对 19.4.9 有 4 处服务端或注释变化，客户端源码及构建不变。

固定官方 Git 树提交 `466650e50829dfbc461ec28540dc2394d9cabe0f`（v19.4.11，完整树 13786 项、未截断）与 npm 源码按 Git blob 核验。coding-agent 2968/2970 份一致，另两份为发行时生成的 `export/html/viewer.generated.json` 与 `tools/browser/relay/extension.generated.json`。utils 162、Stats 123、TUI 172 份全部一致。冷摄取修复 [#17758](https://github.com/can1357/oh-my-pi/pull/17758) 为目标标签祖先。官方 darwin-arm64 资产 SHA-256 为 `b2cb2aed409ab30401184704272f90d4d924cc0b0f8f51867a182d90df60c5a5`，与 Release digest 和 SHA256SUMS 一致；其 base64 gzip tar 中的 Stats `index.js` 与 npm 制品逐字节一致，SHA-256 为 `0c81ef512128665a5aff939e08e791cc0532c560ec040eaad24c260a249e4525`。当前制品首次摄取仍待独立运行验证。

## Oh My Pi

本项目面向并依赖 Oh My Pi，但不计划重新分发其二进制或功能源码。

- Project: Oh My Pi
- Repository: https://github.com/can1357/oh-my-pi
- License: MIT
- Baseline reviewed: v19.4.11 (466650e50829dfbc461ec28540dc2394d9cabe0f)
- Copyright notices in the reviewed upstream license:
  - Copyright (c) 2025 Mario Zechner
  - Copyright (c) 2025-2026 Can Bölük
  - Copyright (c) 2026 Stencil Labs, Inc.

OMP 名称和项目归其原作者及贡献者所有。`omp-settings-zh` 不是 OMP 官方项目。

