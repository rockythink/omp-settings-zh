# Third-Party Notices

## 当前状态

`src/translations/zh-CN.ts` 依据官方 OMP 19.4.0 的 662 个设置定义和 502 项 UI 元数据独立翻译。相对 19.3.0 新增 3 项，复核 5 项原文变化。原设置值、凭据标记、项目授权和保存由官方宿主负责。

`src/translations/slash-commands.ts` 依据官方 OMP 19.4.0 的 91 条说明、100 个标识和 9 个别名维护。当前有 26 个动态回调。补全的排序、候选数据、参数和接受结果由原生 provider 决定。

`src/stats/translations.ts` 审阅基线为官方 `@oh-my-pi/omp-stats@19.4.0`。当前有 948 个固定键、156 个通用严格模板及 9 个作用域属性模板。npm 源码用于审阅，用户实际运行官方编译 Stats。

固定官方 Git 树提交 `b28a3d938dfc2dc51a94c4e068e7f5041f77379a`（v19.4.0，完整树 13225 项）与 npm 源码按 Git blob 核验。coding-agent 2833/2834 份一致，差异为发布时生成的 `tools/browser/relay/extension.generated.json`。utils 159、Stats 123、TUI 170 份全部一致。冷摄取修复 [#17758](https://github.com/can1357/oh-my-pi/pull/17758) 为目标标签祖先。官方 darwin-arm64 资产解出的 Stats 客户端与 npm 制品的 `index.js` 逐字节一致，仍需独立验证首次摄取。

## Oh My Pi

本项目面向并依赖 Oh My Pi，但不计划重新分发其二进制或功能源码。

- Project: Oh My Pi
- Repository: https://github.com/can1357/oh-my-pi
- License: MIT
- Baseline reviewed: v19.4.0 (b28a3d938dfc2dc51a94c4e068e7f5041f77379a)
- Copyright notices in the reviewed upstream license:
  - Copyright (c) 2025 Mario Zechner
  - Copyright (c) 2025-2026 Can Bölük
  - Copyright (c) 2026 Stencil Labs, Inc.

OMP 名称和项目归其原作者及贡献者所有。`omp-settings-zh` 不是 OMP 官方项目。

