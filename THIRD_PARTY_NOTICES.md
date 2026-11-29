# Third-Party Notices

## 当前状态

`src/translations/zh-CN.ts` 依据官方 OMP 19.3.0 的 659 个设置定义和 499 项 UI 元数据独立翻译。新增 18 项，删除 6 项，复核 21 项原文与选项变化。原设置值、凭据标记、项目授权和保存由官方宿主负责。

`src/translations/slash-commands.ts` 依据官方 OMP 19.3.0 的 90 条说明、99 个标识和 9 个别名维护。当前有 25 个动态回调。补全的排序、候选数据、参数和接受结果由原生 provider 决定。

`src/stats/translations.ts` 审阅基线为官方 `@oh-my-pi/omp-stats@19.3.0`。当前有 948 个固定键、156 个通用严格模板及 9 个作用域属性模板。新增 AI 积分及其表头说明译文。npm 源码用于审阅，用户实际运行官方编译 Stats。

固定官方 Git 树提交 `828ffec8b1250c7da95df78d6ce27857ae9a8df7`（v19.3.0，完整树 13044 项）与 npm 源码按 Git blob 核验。coding-agent 2773/2774 份一致，差异为发布时生成的 `tools/browser/relay/extension.generated.json`。utils 153、Stats 121、TUI 171 份全部一致。冷摄取修复 [#17758](https://github.com/can1357/oh-my-pi/pull/17758) 为目标标签祖先，当前编译制品仍需完成独立冷启动验证。

## Oh My Pi

本项目面向并依赖 Oh My Pi，但不计划重新分发其二进制或功能源码。

- Project: Oh My Pi
- Repository: https://github.com/can1357/oh-my-pi
- License: MIT
- Baseline reviewed: v19.3.0 (828ffec8b1250c7da95df78d6ce27857ae9a8df7)
- Copyright notices in the reviewed upstream license:
  - Copyright (c) 2025 Mario Zechner
  - Copyright (c) 2025-2026 Can Bölük
  - Copyright (c) 2026 Stencil Labs, Inc.

OMP 名称和项目归其原作者及贡献者所有。`omp-settings-zh` 不是 OMP 官方项目。

