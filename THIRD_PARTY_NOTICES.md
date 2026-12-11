# Third-Party Notices

## 当前状态

`src/translations/zh-CN.ts` 依据官方 OMP 19.5.0 的 697 个设置定义和 526 项 UI 元数据独立翻译。相对 19.4.11 新增 2 项、删除 1 项、复核 1 项说明，其余 523 个保留项不重译。原设置值、凭据标记、项目授权和保存由官方宿主负责。

`src/translations/slash-commands.ts` 依据官方 OMP 19.5.0 的 94 条说明、104 个标识和 10 个别名维护。仅 `/handoff` 静态说明变化；27 个动态回调保持。官方新增草稿内同步命令动作，包装器保留原能力、条目和回调；参数、候选数据、排序与接受结果不翻译。

`src/stats/translations.ts` 审阅基线为官方 `@oh-my-pi/omp-stats@19.5.0`。当前有 948 个固定键、156 个通用严格模板及 9 个作用域属性模板。npm 源码用于审阅，实际运行使用官方编译 Stats；相对 19.4.11 新增编辑历史解析源码并更新 Spotlight 归因，客户端源码及构建不变。

固定官方 Git 树提交 `a5f826f1852f60006122faf97da8a784dee50396`（v19.5.0，完整树 13884 项、未截断）与 npm 源码按 Git blob 核验。coding-agent 2998/3000 份一致，另两份为发行时生成的 `export/html/viewer.generated.json` 与 `tools/browser/relay/extension.generated.json`。utils 163、Stats 124、TUI 173 份全部一致。冷摄取修复 [#17758](https://github.com/can1357/oh-my-pi/pull/17758) 为目标标签祖先。官方 darwin-arm64 资产 SHA-256 为 `e2db3221f66bdd5651dde165d12a9a3d966e20bf90e3dd090ed66c1ae4684023`，与 Release digest 和 SHA256SUMS 一致；其 base64 gzip tar 中的 Stats `index.js` 与 npm 制品逐字节一致，SHA-256 为 `0c81ef512128665a5aff939e08e791cc0532c560ec040eaad24c260a249e4525`。当前制品首次摄取仍待独立运行验证。

## Oh My Pi

本项目面向并依赖 Oh My Pi，但不计划重新分发其二进制或功能源码。

- Project: Oh My Pi
- Repository: https://github.com/can1357/oh-my-pi
- License: MIT
- Baseline reviewed: v19.5.0 (a5f826f1852f60006122faf97da8a784dee50396)
- Copyright notices in the reviewed upstream license:
  - Copyright (c) 2025 Mario Zechner
  - Copyright (c) 2025-2026 Can Bölük
  - Copyright (c) 2026 Stencil Labs, Inc.

OMP 名称和项目归其原作者及贡献者所有。`omp-settings-zh` 不是 OMP 官方项目。

