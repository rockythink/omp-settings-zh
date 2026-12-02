# Third-Party Notices

## 当前状态

`src/translations/zh-CN.ts` 依据官方 OMP 19.4.1 的 666 个设置定义和 504 项 UI 元数据独立翻译。相对 19.4.0 新增 2 项，复核 4 项原文变化。原设置值、凭据标记、项目授权和保存由官方宿主负责。

`src/translations/slash-commands.ts` 依据官方 OMP 19.4.1 的 91 条说明、100 个标识和 9 个别名维护。当前有 26 个动态回调。补全的排序、候选数据、参数和接受结果由原生 provider 决定。

`src/stats/translations.ts` 审阅基线为官方 `@oh-my-pi/omp-stats@19.4.1`。当前有 948 个固定键、156 个通用严格模板及 9 个作用域属性模板。npm 源码用于审阅，实际运行使用官方编译 Stats。

固定官方 Git 树提交 `4d358eb90b1805528527240c7819dfe32edd3263`（v19.4.1，完整树 13247 项）与 npm 源码按 Git blob 核验。coding-agent 2842/2844 份一致，另两份为发行时生成的 `export/html/viewer.generated.json` 与 `tools/browser/relay/extension.generated.json`。utils 160、Stats 123、TUI 170 份全部一致。冷摄取修复 [#17758](https://github.com/can1357/oh-my-pi/pull/17758) 为目标标签祖先。官方 darwin-arm64 资产内嵌的 Stats `index.js` 与 npm 制品逐字节一致，SHA-256 为 `0c81ef512128665a5aff939e08e791cc0532c560ec040eaad24c260a249e4525`，首次摄取仍待独立运行验证。

## Oh My Pi

本项目面向并依赖 Oh My Pi，但不计划重新分发其二进制或功能源码。

- Project: Oh My Pi
- Repository: https://github.com/can1357/oh-my-pi
- License: MIT
- Baseline reviewed: v19.4.1 (4d358eb90b1805528527240c7819dfe32edd3263)
- Copyright notices in the reviewed upstream license:
  - Copyright (c) 2025 Mario Zechner
  - Copyright (c) 2025-2026 Can Bölük
  - Copyright (c) 2026 Stencil Labs, Inc.

OMP 名称和项目归其原作者及贡献者所有。`omp-settings-zh` 不是 OMP 官方项目。

