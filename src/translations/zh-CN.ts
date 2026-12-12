import type { LocalePack } from "./types";

export const zhCN = {
  "locale": "zh-CN",
  "sourceOmpVersion": "19.5.1",
  "settings": {
    "providers.anthropic.dumpRefusals": {
      "sourceHash": "9e0810db6a6027a7ef91e52bb859357a4482f0a4ea4ccc587c399674c04bad82",
      "label": "保存被拒绝的请求",
      "description": "当 Claude 拒绝请求时，将该请求及拒绝前已流式返回的回复保存到 ~/.omp/logs/http-400-requests/（保留 7 天，总计不超过 64 MB）；错误信息会指明文件"
    },
    "providers.webSearchProviderChoice": {
      "sourceHash": "11113542acf3601e5f1dba171e4e98b6d522fa221b55935aec6cc01cd0b6d4ab",
      "label": "由模型选择搜索引擎",
      "description": "允许模型为每次请求从你的网页搜索链中选择一个引擎。选定的引擎不会回退到链中的其他引擎。"
    },
    "display.stepSummaries": {
      "sourceHash": "d2aa9c2183e9b66ca010849f6ceef957b480a4b73a6c27b55e118561247ecbf9",
      "label": "步骤摘要",
      "description": "在每个调用工具的步骤用量行上方，用简明英文概括该步骤；折叠进读取组的读取步骤没有独立行，也不生成摘要。每条摘要都会向 tiny 角色的模型发送一次小请求；除非启用 models.offline，否则该模型可能来自其他提供商。请求包含该步骤的文本、工具调用及结果，但不包含你的请求或模型的思考"
    },
    "composer.predictionTimeoutMs": {
      "sourceHash": "b7aea98e22712cef6bff1c32d647e5c370ccb38aec8012d951485851f331b5c4",
      "label": "预测超时",
      "description": "等待预测的最长时间；超过时限仍未返回的预测不再显示。若较慢提供商的预测经常超时，可延长此时限",
      "options": {
        "5000": { "label": "5 秒" },
        "15000": { "label": "15 秒" },
        "30000": { "label": "30 秒" },
        "60000": { "label": "1 分钟" }
      }
    },
    "compaction.idleMethodOrder": {
      "sourceHash": "345ef6bd866acb62399bfee6f899a1f362537275c4d074ef1d1fbbb1b4f9a3f2",
      "label": "空闲压缩方法顺序",
      "description": "空闲压缩首选的回退顺序；不依赖热前缀的方法（spotlight、shake、smolscan、snapcompact）推迟到冷恢复时执行，依赖热前缀的方法（remote、handoff、soft）按空闲计时器执行",
      "options": {
        "remote": { "label": "服务器压缩", "description": "当前路由支持时，使用提供商原生的服务器压缩（OpenAI Responses compact、Anthropic compaction beta，包括 Bedrock 上的支持）" },
        "snapcompact": { "label": "Snapcompact", "description": "将历史记录存档为高密度位图图像，供当前视觉模型读回；无需 LLM 调用" },
        "handoff": { "label": "Handoff", "description": "生成 Handoff 文档，并以其作为压缩摘要继续" },
        "spotlight": { "label": "Spotlight", "description": "用 Spotlight 按后续查询对对话上下文排序，并逐步裁剪至预算范围内" },
        "shake": { "label": "Shake", "description": "无需 LLM 调用，逐步就地压缩并省略可恢复的大体量内容" },
        "smolscan": { "label": "Smolscan", "description": "让 @smol 模型扫描轮次索引，原样标记关键轮次，并生成有据可查的摘要" },
        "soft": { "label": "软压缩", "description": "不使用服务器压缩，通过压缩模型就地生成摘要" }
      }
    },
    "compaction.spotlightTargetTokens": {
      "sourceHash": "592cd77db5b393647f3984a716ff546e7199fcb484b8966bfb31d4db5175cd1b",
      "label": "Spotlight 目标 token",
      "description": "Spotlight 上下文压缩与逐步裁剪的目标 token 预算",
      "options": {
        "32000": { "label": "32K token" },
        "48000": { "label": "48K token" },
        "64000": { "label": "64K token" },
        "96000": { "label": "96K token" },
        "128000": { "label": "128K token" }
      }
    },
    "task.maxIdleAgents": {
      "sourceHash": "88f1fa4a0291b6e5305c35ca81b5ecd94dde264c6c977c027eaacdff12c45a9d",
      "label": "最大空闲代理数",
      "description": "同时保留在内存中的已完成子代理数量。超过此数量时，空闲最久的代理会立即停放到磁盘，即使尚未达到空闲 TTL；收到消息或恢复时会自动唤醒。设为 0 时不限制数量"
    },
    "browser.relayBrowser": {
      "sourceHash": "128bfe553ed3da59945905b681316620257daa953d5a085f3efea213222b875f",
      "label": "Browser Relay 浏览器",
      "description": "`omp browser-relay install` 注册扩展及 `omp browser-relay chill` 重启的浏览器。自动模式优先使用已安装的 Google Chrome，否则使用找到的第一个受支持浏览器；指定浏览器未安装时会报告，不会改用其他浏览器",
      "options": {
        "auto": { "label": "自动", "description": "优先使用已安装的 Google Chrome，否则使用找到的第一个浏览器" },
        "chrome": { "label": "Google Chrome" },
        "chrome-beta": { "label": "Google Chrome Beta" },
        "chrome-dev": { "label": "Google Chrome Dev" },
        "chrome-canary": { "label": "Google Chrome Canary" },
        "chromium": { "label": "Chromium" },
        "brave": { "label": "Brave" },
        "helium": { "label": "Helium" }
      }
    },
    "dev.perfSampling": {
      "sourceHash": "ee00cf2d5f3ef8a6205349218ac2f8e1df3662abd64adaf5677080784ce9dda7",
      "label": "后台 CPU 采样",
      "description": "Agent 运行期间，按随机间隔对每个线程进行 5–20 秒的 CPU 性能采样；守护进程将 CPU 热点与事件循环停顿汇总到 Agent 目录下的 perf/perf.db"
    },
    "usage.refreshInterval": {
      "sourceHash": "012561c0a27d8e35e9a475f5b3f1a8e17c9e4a16feb3181e77163aa9c2460ce6",
      "label": "用量刷新",
      "description": "OMP 轮询提供商用量端点的频率，用于状态栏配额和账户排序。关闭后不在后台轮询，用量来自响应头、/usage 和重置操作；身份验证代理按自己的计划轮询",
      "options": {
        "30s": { "label": "30 秒" },
        "1m": { "label": "1 分钟" },
        "5m": { "label": "5 分钟" },
        "off": { "label": "关闭", "description": "从不在后台轮询用量端点" }
      }
    },
    "input.continueShortcuts": {
      "sourceHash": "d462731b8ebb88cc669f34c9391138a224acccf8aaadbc12b1f19e298de52e6d",
      "label": "继续快捷输入",
      "description": "提交的内容与其中一项完全一致时，不发送消息，而是让 Agent 继续执行；若有轮次正在运行，则先中断该轮次。未选中的内容作为普通消息发送",
      "options": {
        ".": { "label": "." },
        "c": { "label": "c", "description": "/guided-goal 访谈提问期间，作为普通回复发送" }
      }
    },
    "task.pendingJobs": {
      "sourceHash": "3eaf4378eab2069059e3cb04a1b098530e6a9e74214ec00d6a0fac9b3240dd4c",
      "label": "子代理未完成作业",
      "description": "子代理完成时，如何处理它启动但仍在运行的后台作业",
      "options": {
        "handoff": {
          "label": "交接",
          "description": "立即返回结果；仍在运行的 bash 作业移交给父代理，父代理会收到这些作业的结果和列明作业名称的通知。Eval 单元、子代理和隔离运行的作业仍会让该子代理等待其结束"
        },
        "block": {
          "label": "阻止结束",
          "description": "只要有作业仍在运行，就拒绝每次结束轮次的尝试，并提醒子代理等待或取消自己的作业"
        }
      }
    },
    "exa.searchMode": {
      "sourceHash": "d41d53c6ca1d44bb97254fc63e3f565bc511997e08927891e2e918217a8c4bd7",
      "label": "Exa 搜索模式",
      "description": "使用 API 密钥时 Exa 的搜索方式",
      "options": {
        "lite": { "label": "轻量", "description": "低延迟搜索，以与查询相关的高亮内容作为摘要片段" },
        "full": { "label": "完整", "description": "使用 Auto 搜索，为每条结果生成摘要并综合生成答案；Exa 按每条摘要计费" }
      }
    },
    "toolInterceptor.enabled": {
      "sourceHash": "e34bcc7ce2a33d792cb38198abe14d9ff8a1abbb1b4ae543af919bbfc9c81951",
      "label": "工具调用拦截",
      "description": "在请求审批前拦截符合拦截规则的工具调用，规则可按模式匹配，也可由 judge 模型回答判断问题"
    },
    "ssh.multiplexing": {
      "sourceHash": "b7936f3c685d56c1cef69de054dd02a4e8f05013bb9e9e09c74aa0bddd9b407a",
      "label": "SSH 连接复用",
      "description": "`ssh://` 读取、写入和探测按主机共用一个 OpenSSH ControlMaster 连接。关闭后不传入 ControlMaster、ControlPath 或 ControlPersist 选项，直接采用 ssh_config 或 SSH 启动脚本的配置，每次调用各自建立连接"
    },
    "auth.unpausedProviders": {
      "sourceHash": "d8ad9c9ad9fda9974082b72c098c1c11af756b849f12b6db08f26d0815874605",
      "label": "解除暂停的提供商",
      "description": "重新启用已被官方暂停的提供商：登录、令牌刷新和已保存的凭据将恢复可用。每项暂停都会说明你需自行承担的账户风险。项目设置不能配置此项"
    },
    "todo.midRunNudges": {
      "sourceHash": "bbd90f48ec0230ea07729f840b7d651308f0478d2302b4488e05a2dfef8e32a2",
      "label": "运行中待办提醒",
      "description": "需要启用待办提醒。长轮次持续进行修改时，提醒其更新待办列表的频率",
      "options": {
        "off": {
          "label": "关闭",
          "description": "运行中从不提醒"
        },
        "capped": {
          "label": "有上限",
          "description": "每 12 次编辑或命令后提醒；在待办列表变化或你发送消息之前最多提醒两次"
        },
        "backoff": {
          "label": "退避",
          "description": "持续提醒，间隔逐次加倍：依次在 12、24、48、96 次编辑或命令后提醒，之后每 192 次提醒一次"
        }
      }
    },
    "commit.enabled": {
      "sourceHash": "05ec2e117cb5cd45e1f66c575581b50ec7a18263e614935c30bea63ae7491f6c",
      "label": "选择性提交",
      "description": "启用 commit eval prelude 与 /commit：只提交此 Agent 及其子代理写入的行"
    },
    "bash.allowedEnvVars": {
      "sourceHash": "3865996a4e6133a88f94208f989a4535634f612a4e0b226cf325aa960da0e71b",
      "label": "Bash 允许的环境变量",
      "description": "匹配 bash.patterns 允许规则时，可作为命令开头 KEY=VALUE 前缀的确切环境变量名（不支持通配符）。任何取值都会被接受，因此只应列出无害的构建／测试变量；改变执行行为的变量（PATH、LD_PRELOAD、BASH_ENV、*_RUNNER、*_WRAPPER）可导致执行任意命令。"
    },
    "find.verifyModel": {
      "sourceHash": "7cc464eb1e3f7878b67976c61118624befecd0f9df66c94c6e35af97ddfea874",
      "label": "Find 验证模型",
      "description": "find 验证文本片段时优先尝试的模型选择器（如 openrouter/liquid/d1-ultra），先于 judge 角色；文件名与概要排序仍使用 judge 角色。未设置时，文本验证也使用 judge 角色"
    },
    "tui.colorfulMarkdown": {
      "sourceHash": "439637afe8869b8e75951bce041143133a4b81129866c4953c7e178c6d2f9708",
      "label": "彩色 Markdown",
      "description": "使用主题的 ANSI 调色板为不同级别的标题、粗体和斜体文本、行内代码及表头着色；关闭后标题使用单一颜色，粗体和斜体不额外着色"
    },
    "tui.spinnerInterval": {
      "sourceHash": "2c62c7ab424c003d2339c00253033548199f694ba9e5dcf25d85fd6bfa772a16",
      "label": "加载动画间隔（毫秒）",
      "description": "所有加载动画（含终端标题）的帧间隔毫秒数；0 显示静态符号，未设置时遵循动态效果设置",
      "options": {
        "0": { "label": "静态", "description": "无动画" },
        "80": { "label": "80 毫秒", "description": "每秒 12.5 帧" },
        "250": { "label": "250 毫秒", "description": "每秒 4 帧" },
        "1000": { "label": "1 秒", "description": "每秒 1 帧" }
      }
    },
    "tui.maxFps": {
      "sourceHash": "d13f2fd28ff76bc373c90fdae629b21b116391afd732250792b579ed88c3ed9d",
      "label": "最大帧率",
      "description": "TUI 重绘频率的上限，包含流式文本；按键回显保持每秒 30 帧，使当前输入面板保持响应",
      "options": {
        "30": { "label": "30 fps", "description": "默认" },
        "15": { "label": "15 fps" },
        "4": { "label": "4 fps", "description": "适合多面板的低频刷新" },
        "1": { "label": "1 fps", "description": "最低" }
      }
    },
    "tui.motion": {
      "sourceHash": "114670a9140921483c1428954de758a9da66c0c700e46eff26c35a55278734f2",
      "label": "动态效果",
      "description": "统一控制加载动画、流光、装饰性闪烁与淡入淡出，以及设置和启动动画。不影响流式文本（参见最大帧率），单独设置的加载动画间隔优先",
      "options": {
        "full": { "label": "完整", "description": "各动画遵循自己的设置（默认）" },
        "reduced": { "label": "减少", "description": "加载动画间隔 250 毫秒，关闭流光、闪烁、淡入淡出及设置的开场和结束动画" },
        "none": { "label": "无", "description": "加载指示器和标题静态显示，关闭流光、闪烁、淡入淡出及设置的开场和结束动画" }
      }
    },
    "display.shellVisualization": {
      "sourceHash": "fe1f40ffa066586d5376250675d487f0a8b34505b7ebdd03a2ca7bf58f55a156",
      "label": "Shell 执行可视化",
      "description": "将 bash 命令显示为可交互的执行可视化，而非普通 Shell 命令文本"
    },
    "update.auto": {
      "sourceHash": "1e53034e217130beea620c1938cd41a2d37e8a00888f08e413c06497311d8e0b",
      "label": "自动更新",
      "description": "启动时在后台安装 OMP 更新；下次启动运行新版本"
    },
    "magicKeywords.chillax": {
      "sourceHash": "95310b43da854cea70552c12220bda378ff0ec7035990fc54db12329b1e8929f",
      "label": "Chillax 关键词",
      "description": "允许单独使用的 chillax 将思考降至模型最低努力级别，并附加其隐藏提示；支持逐消息努力级别的模型即使在轮次中也可生效"
    },
    "providers.openaiResponsesWebsockets": {
      "sourceHash": "dec0e0f3ec568daa9fa16b88a5ca5d4614c3aaeb00dd93f11047efa371e8a954",
      "label": "OpenAI Responses WebSockets",
      "description": "为模型目录中支持此能力的标准 Responses 模型启用 WebSockets；模型或请求将其设为 false 时仍会禁用"
    },
    "ovnfs.path": {
      "sourceHash": "726dbdbdaaa87c230644d9c1a45cf41fa130487a7758b38f9230aef0c5f16fa6",
      "label": "ovnfs 可执行文件",
      "description": "ovnfs 可执行文件路径；未设置时在 PATH 中查找 `ovnfs`。找到后，所有独立副本使用 ovnfs 检出（文件夹的写时复制视图，任意大小约一秒就绪）：系统提示会要求 Agent 使用检出而非 git worktree 或复制；`isolation.backend` 为 auto 时，隔离子代理（在允许时）在检出中运行而非原生克隆，`/wt` 也会把会话移入检出而非关联的工作树"
    },
    "task.workerThreads": {
      "sourceHash": "0a7c778920109fba9b1bbdbdf361023e40995774a64077f9a973aedf244a7ebc",
      "label": "子代理工作线程",
      "description": "子代理最多使用的工作线程数；最多 8 个并发子代理在主线程运行，第 9 个加入一个工作线程，此后每翻倍（18、36、72）再增加一个；线程中没有存活子代理一分钟后停止，0 表示所有子代理均在主线程运行",
      "options": {
        "0": { "label": "仅主线程" },
        "1": { "label": "最多 1 个工作线程" },
        "2": { "label": "最多 2 个工作线程" },
        "4": { "label": "最多 4 个工作线程", "description": "默认" },
        "8": { "label": "最多 8 个工作线程" }
      }
    },
    "extensionRenderers.transcriptPresenters": {
      "sourceHash": "7686b061705581ac688cde15289deeb9db4f1aef82adba55a18352b955026f1b",
      "label": "扩展记录块呈现",
      "description": "允许扩展将工具调用等记录块完整显示、压缩为一行或隐藏；会话、导出和模型上下文保持不变"
    },
    "spotlight.experiment.enabled": {
      "sourceHash": "c4e3f8a94ec283e177ea6457a9590e36a8cdabf1513276bbc5d368c577fd07ce",
      "label": "Spotlight 实验",
      "description": "使用 Stencil Spotlight 整理工具输出并对 find 结果排序，将每个整理后的结果记录到会话"
    },
    "tui.renderSvg": {
      "sourceHash": "920a4585d30ea2a8fd3ca2c22f7804d9e35c1ce7100917de1b36e2432084cd82",
      "label": "渲染 SVG 图示",
      "description": "引导 Agent 使用 SVG 绘制示意图和图表，在支持图形显示的终端中以内嵌图片呈现"
    },
    "tui.renderEmbeds": {
      "sourceHash": "de7b34145200b34750ee90ac1ea747d0e629d8ec1c909358b921c65aa8cd078e",
      "label": "渲染内嵌图片与网页",
      "description": "引导 Agent 用 <img> 展示图片、用 <iframe> 展示网页，并在支持图形显示的终端中加载它们（包括远程地址）后内嵌绘制"
    },
    "tui.autoGraph": {
      "sourceHash": "622829046e1f74700ab00e5524b58f6e32d8f0eb05b7ceee19ddfb7dfa240ae6",
      "label": "表格自动图表",
      "description": "在支持图形显示的终端中，使用主题配色在 Agent 回答的数值表格下方绘制图表",
      "options": {
        "auto": {
          "label": "自动",
          "description": "judge 角色解析为原生 TypeSafe jev 模型时使用“智能”，否则使用“始终”"
        },
        "smart": {
          "label": "智能",
          "description": "由 judge 模型细化每张图表的类型、列、行名称与分组、刻度、数值优劣方向和标题"
        },
        "always": {
          "label": "始终",
          "description": "使用内置推断，为每个可识别为数值表格的表格绘制图表"
        },
        "off": {
          "label": "关闭",
          "description": "仅显示表格，不绘制图表"
        }
      }
    },
    "title.icons": {
      "sourceHash": "02f941604096c7628fcd21e408f7655bd019d7411de67c23c330b9412a393e93",
      "label": "标题图标",
      "description": "新生成或通过 /rename 设置的会话标题开头显示的图标及其短代码",
      "options": {
        "nf+emoji": {
          "label": "Nerd Font + Emoji",
          "description": "Nerd Font 符号预设能显示时使用 Nerd Font 字形，否则使用 Emoji（默认）"
        },
        "emoji": {
          "label": "Emoji",
          "description": "始终使用 Emoji"
        },
        "boring": {
          "label": "纯文本",
          "description": "纯文本标题：不显示图标或短代码"
        }
      }
    },
    "title.generator": {
      "sourceHash": "be628afe417e60a47128a617cfa593a030841c2c63cdae03c4b56ab9729c33db",
      "label": "标题生成器",
      "description": "根据用户消息为未命名会话生成标题的方式",
      "options": {
        "fork": {
          "label": "Fork",
          "description": "使用会话模型，在回复的旁路轮次中读取其提示词缓存并添加卡片图标（默认）"
        },
        "tiny": {
          "label": "Tiny",
          "description": "仅使用 title 模型角色，生成不带卡片的纯文本标题"
        }
      }
    },
    "title.refreshAfterPrompts": {
      "sourceHash": "eeba1da0aafd573869a7a28739dd81d79b5147fdb2f11d31d4c262db505adec9",
      "label": "按提示次数刷新标题",
      "description": "每收到指定次数的操作者提示，就询问 judge 模型自动生成的会话标题是否仍符合对话；若不符合则重新生成",
      "options": {
        "0": { "label": "关闭", "description": "默认" },
        "1": { "label": "每次提示" },
        "3": { "label": "每 3 次提示" },
        "5": { "label": "每 5 次提示" },
        "10": { "label": "每 10 次提示" }
      }
    },
    "expandThinkingBlocks": {
      "sourceHash": "ff0f00499f3fe3b369f6751f4993be866998e6b06a90384bd0dfa908f577ded2",
      "label": "保持思考块展开",
      "description": "思考结束后保持思考块展开，不在轮次结束时折叠"
    },
    "providers.muse-code.storeResponses": {
      "sourceHash": "f755c8db46c1d1959dfd7406f56422b7145c6c65eb3df59fe5d009bcb07342a2",
      "label": "Muse Code 响应存储",
      "description": "将 Muse Code 结果存储在 Meta 服务器上，使连接中断的轮次可以恢复而非重新运行。启用存储的运行会将提示词和输出保留在 Meta 端"
    },
    "providers.openai-codex.daybreak": {
      "sourceHash": "cd3543d7640e740d3d806d6c617541fde42745b21a62fccbf907a8611cf8ee23",
      "label": "Codex Daybreak Blue",
      "description": "对符合资格的 ChatGPT 账户自动请求加入 Daybreak Blue 网络安全能力访问计划。OpenAI 可能使用 Daybreak Blue 会话的内容改进模型。不涵盖专用 Daybreak Blue 模型（gpt-daybreak-blue-*）；这些模型仍可能以 Daybreak 会话运行"
    },
    "archive.enabled": {
      "sourceHash": "49a6eda3b78dc5bb8c78a1e13eac1fe8c4d40dcd9e54650a271af74416883467",
      "label": "Archive",
      "description": "在 eval 中启用只读 archive 预置能力：浏览提示词历史、最近项目、过往会话和会话回顾"
    },
    "autoResume": {
      "sourceHash": "a3dfb4d0f134fab0edeb7d0f55afaa6b4261027f7fcd87e230662a63a04738ea",
      "label": "自动恢复",
      "description": "自动恢复当前目录中最近的会话。若无法恢复其模型且已禁用模型回退，交互式启动会警告，并开始不含已保存历史的新会话"
    },
    "session.worktreeScope": {
      "sourceHash": "8da1655bebff9c14c7b47e2d967e572e9f2954357b21d41555bef257b482822f",
      "label": "恢复工作树范围",
      "description": "选择恢复选择器的当前文件夹是否包含其他仓库工作树中的会话",
      "options": {
        "directory": {
          "label": "此目录",
          "description": "仅包含为此目录保存的会话"
        },
        "repo": {
          "label": "仓库工作树",
          "description": "同时包含同级工作树中的会话"
        }
      }
    },
    "power.sleepPrevention": {
      "sourceHash": "32eb53512a5e74ed241e4937f40802dbadf08dd7965032cca1e980eee3c1fab6",
      "label": "阻止睡眠",
      "description": "在 Agent 执行轮次期间阻止系统睡眠；空闲会话（包括等待后台任务的会话）不会阻止睡眠。各级别效果会累加，即包含所有更低级别的标志",
      "options": {
        "off": {
          "label": "关闭",
          "description": "不阻止任何睡眠"
        },
        "idle": {
          "label": "阻止空闲睡眠",
          "description": "在 Agent 执行轮次期间保持系统唤醒（macOS `caffeinate -i`）"
        },
        "display": {
          "label": "阻止显示器睡眠",
          "description": "同时阻止显示器因空闲而睡眠（macOS `caffeinate -i -d`）"
        },
        "system": {
          "label": "阻止系统睡眠",
          "description": "同时在使用交流电源时阻止所有系统睡眠，并声明用户处于活跃状态（macOS `caffeinate -i -d -s -u`）"
        }
      }
    },
    "advisor.enabled": {
      "sourceHash": "9a5b44778ea7e6735705a0795f47639f3f498461a65d0f811734d5a32124e1be",
      "label": "启用 Advisor",
      "description": "搭配一个分配给“advisor”角色的第二模型，被动审查每个轮次并注入备注"
    },
    "prewalk.enabled": {
      "sourceHash": "216aa6a231a0c76446686388a1c9695577c3f6a126834d97294ea8ce835360c0",
      "label": "启用 Prewalk",
      "description": "先使用当前模型启动，然后在规划提示的待办列表生成后，于首次编辑/写入时切换到快速/低成本模型（默认为“smol”角色）——由高能力模型制定计划、确认待办事项并开始实现，然后再交接。每个会话可通过 --prewalk / --no-prewalk 覆盖此设置"
    },
    "prewalk.from": {
      "sourceHash": "eaa3985c32e8f294b169a1fa1974e350801a118f09ee3bc77bee7319deff61c5",
      "label": "Prewalk 规划模型",
      "description": "用于规划的模型或角色（默认为 @default）：/prewalk restart 会返回到它；自动 Prewalk 的“升级”模式会在规划前把前期集中推理的任务移到该模型"
    },
    "prewalk.into": {
      "sourceHash": "ab46613debe8ee020ce16154b27faae4af5680624f3e0afe8bb5eb91b5dc5faf",
      "label": "Prewalk 目标",
      "description": "Prewalk 在首次编辑/写入时交接到的模型或角色（默认为 @smol）：适用于 /prewalk、/prewalk restart、“启用 Prewalk”和 --prewalk。自动 Prewalk 使用其独立目标"
    },
    "prewalk.auto": {
      "sourceHash": "e4f8c28e10835ac6e2d8b68c7309d7f24be680fd091eff36adc2da1701f9a9ca",
      "label": "自动 Prewalk",
      "description": "通过 judge 角色解析到的原生 judge，判断每个新的顶层用户任务是否将高难度推理集中在前期。需要原生 judge；没有时不进行分类。独立于“启用 Prewalk”",
      "options": {
        "off": {
          "label": "关闭",
          "description": "不为 Prewalk 对提示词进行分类"
        },
        "suggest": {
          "label": "建议",
          "description": "对每个任务进行分类并报告判断结果，以及“升级”模式是否会在另一个模型上规划，但不启用 Prewalk 交接"
        },
        "on": {
          "label": "开启",
          "description": "对明确将推理集中在前期的任务，启用从当前模型到自动目标的交接；下一个任务重新从规划模型开始"
        },
        "escalate": {
          "label": "升级",
          "description": "与“开启”相同，但先在 Prewalk 规划模型（prewalk.from）上规划：明确将推理集中在前期的任务会在准备阶段之前移到该模型，并从该模型交接；下一个任务回到本任务开始时的模型。若规划模型已是当前模型，则等同于“开启”，只是此时 '@initial' 没有可交还的目标"
        }
      }
    },
    "prewalk.escalateTimeoutMs": {
      "sourceHash": "1183ef074fe89fd073e4aede47a6c6c86a090de331e2e71bf90e60f4045f1c0b",
      "label": "升级模式 judge 超时",
      "description": "自动 Prewalk 的升级模式在准备阶段前等待 judge 的毫秒数（默认 1000）。超时后任务留在当前模型。若 judge 经常需要一秒以上才回答，可调高此值"
    },
    "prewalk.autoTarget": {
      "sourceHash": "ca3a2964b1c39fde36c38223f5c8dcbd8b0759bcc0608d25b8f0dcc3653a9c47",
      "label": "自动 Prewalk 目标",
      "description": "自动 Prewalk 在首次编辑/写入时交接到的模型或角色（默认为 @smol）。'@initial'（仅限“升级”模式）会交还到任务开始时的模型和思考级别"
    },
    "advisor.continueSeverity": {
      "sourceHash": "415c9cbc35cf87fd211146ff4450189001028336b3403a2b31fc430289c58032",
      "label": "Advisor 续行严重级别",
      "description": "Agent 给出最终回答并结束后，可唤醒其继续运行的 Advisor 备注最低严重级别。较低级别的备注以卡片保留在会话记录末尾，并随你的下一条消息传给 Agent",
      "options": {
        "nit": {
          "label": "细节建议",
          "description": "每条备注都会让 Agent 继续运行"
        },
        "concern": {
          "label": "疑虑",
          "description": "疑虑和阻断问题会让 Agent 继续运行；默认"
        },
        "blocker": {
          "label": "阻断问题",
          "description": "只有阻断问题会让 Agent 继续运行"
        }
      }
    },
    "advisor.reviewMode": {
      "sourceHash": "7eda663e2a7c50ef6748c64ab5f729f4f182f67c2a93bc48acc947e019531606",
      "label": "Advisor 审查模式",
      "description": "没有 WATCHDOG.yml 名单时使用的默认 Advisor 审查时机：turn 审查主 Agent 的每个轮次，agent-end 仅审查最终交付",
      "options": {
        "turn": {
          "label": "每轮",
          "description": "审查主 Agent 的每次更新（每轮工具调用）"
        },
        "agent-end": {
          "label": "Agent 结束时",
          "description": "仅在最终交付时审查（每次运行一次）"
        }
      }
    },
    "advisor.reviewInterval": {
      "sourceHash": "2abdec54b8ab1860dd6d61bdea9b0c9594f21437152669986b26ef4983d9bcbe",
      "label": "Advisor 审查间隔",
      "description": "没有 WATCHDOG.yml 名单时使用的默认 Advisor 审查间隔：每隔 N 次符合条件的主 Agent 更新审查一次。1 表示每次更新都审查；跳过的更新会随下一次计划审查一并发送",
      "options": {
        "1": {
          "label": "每次符合条件的更新",
          "description": "默认"
        },
        "2": { "label": "每 2 次" },
        "3": { "label": "每 3 次" },
        "5": { "label": "每 5 次" },
        "10": { "label": "每 10 次" }
      }
    },
    "advisor.syncBacklog": {
      "sourceHash": "e5b6185961e85f501c572e1eb444d59b972f082b5ab5395ca50b91b088d11ef4",
      "label": "Advisor 同步积压阈值",
      "description": "暂停主 Agent，直至 Advisor 积压低于阈值。数字阈值最多等待 30 秒；strict 会等待所有计划审查完成且不设时间上限。off 禁用追赶延迟；中止、失败或销毁会解除等待"
    },
    "advisor.immuneTurns": {
      "sourceHash": "bb10c90f598a8daf6f0b8770dc2a66dec157838aa70a43538ea5c1a5d76c6cd1",
      "label": "Advisor 免打扰步数",
      "description": "Advisor 的疑虑或阻断问题造成中断后，在接下来的这些主 Agent 轮次中，将后续疑虑作为不中断的旁注传递。阻断问题不受冷却期限制",
      "options": {
        "0": {
          "label": "0 步",
          "description": "无冷却期"
        },
        "1": { "label": "1 步" },
        "2": { "label": "2 步" },
        "3": {
          "label": "3 步",
          "description": "默认"
        },
        "4": { "label": "4 步" },
        "5": { "label": "5 步" }
      }
    },
    "git.enabled": {
      "sourceHash": "afd129831760ccaf6388c663de326f37d9a6001a1c19c1ebd99cc5aa47a5b5b0",
      "label": "启用 Git 集成",
      "description": "在 TUI 中显示 Git 分支、状态和 PR 信息，并监视仓库元数据"
    },
    "git.childRepoDiscovery": {
      "sourceHash": "05e5e326ad6c2db0cada72632191a728b4a442c0cd616c7c07cc4103c7c4a347",
      "label": "发现子目录仓库",
      "description": "在仓库之外运行时扫描直接子目录。若只发现一个检出目录，将其用于状态栏、Git/PR 查询及提示词上下文"
    },
    "providers.maxInFlightRequests": {
      "sourceHash": "780467c62bf674508a0cdf364c9f7442ec3be99ae2cd92408b56be8c2dd57490",
      "label": "最大并发请求数",
      "description": "每个提供商 ID（例如 \"openai\" 或 \"anthropic\"）允许的最大并发 LLM 请求数，由使用此配置根目录的本地 OMP 进程共享；未列出的提供商遵循其认证规则中的上限（若有），否则不受限制；此处配置只能降低该上限，不能提高"
    },
    "modelRoleStorage": {
      "sourceHash": "559e85e5e98b03b3e4cea23294f68541afc94696dc64bf6325e9eed7b147b38b",
      "label": "模型角色存储位置",
      "description": "模型选择器的角色分配所保存的位置",
      "options": {
        "global": {
          "label": "全局",
          "description": "将角色对应的模型保存在当前启用的 profile 配置中（当前行为）"
        },
        "project": {
          "label": "按项目",
          "description": "将项目角色模型保存在 .omp/config.yml 中；缺失的项目角色使用全局默认值"
        }
      }
    },
    "theme.dark": {
      "sourceHash": "428f830ed41ce70a0938576f8c48058dddc8b764262beac75c5054d14771e82a",
      "label": "深色主题",
      "description": "终端为深色背景时使用的主题"
    },
    "theme.light": {
      "sourceHash": "ff0a80bdd32cbae88d211a1c47cbfa1462ead3b0c72e408f2d506eaa404662d1",
      "label": "浅色主题",
      "description": "终端为浅色背景时使用的主题"
    },
    "symbolPreset": {
      "sourceHash": "6c56e0b5117629a70f88be080084aee62635f070a2a822ad5c7c5e20511ca116",
      "label": "符号预设",
      "description": "图标和符号使用的字形集（Unicode、Nerd Font 或 ASCII）",
      "options": {
        "unicode": {
          "label": "Unicode",
          "description": "标准符号（默认）"
        },
        "nerd": {
          "label": "Nerd Font",
          "description": "需要 Nerd Font，或支持 Glyph Protocol 的终端（图标随终端数据传输）"
        },
        "ascii": {
          "label": "ASCII",
          "description": "最大兼容性"
        }
      }
    },
    "colorBlindMode": {
      "sourceHash": "74a96816a9d65defbb8a541a78ba31c0b2d93c8b4603571dfe25f60a791dc418",
      "label": "色觉障碍模式",
      "description": "diff 新增内容使用蓝色而非绿色"
    },
    "composer.shape": {
      "sourceHash": "197428e1eb517d8a790eb25f0d4896fc7fbfc7337f2c2464a6b0e15a10d40046",
      "label": "输入区形态",
      "description": "输入编辑器和状态栏的视觉布局"
    },
    "statusLine.preset": {
      "sourceHash": "71345ec595ee2d489a73c8db38951177f4e732fbbfe7aedd74f549571698324e",
      "label": "状态栏预设",
      "description": "预先构建的状态栏配置",
      "options": {
        "default": {
          "label": "默认",
          "description": "模型、路径、Git、上下文、token、费用"
        },
        "minimal": {
          "label": "极简",
          "description": "仅路径和 Git"
        },
        "compact": {
          "label": "紧凑",
          "description": "模型、Git、费用、上下文"
        },
        "full": {
          "label": "完整",
          "description": "包括时间在内的所有区段"
        },
        "nerd": {
          "label": "Nerd",
          "description": "使用 Nerd Font 图标显示最多信息"
        },
        "ascii": {
          "label": "ASCII",
          "description": "不使用特殊字符"
        },
        "custom": {
          "label": "自定义",
          "description": "用户定义的区段"
        }
      }
    },
    "statusLine.separator": {
      "sourceHash": "dde384ae7ab30ba50c04e3ddcca9a421d60120e39942f5a133b5c395b91d3e66",
      "label": "状态栏分隔符",
      "description": "设置区段之间的分隔符样式。简洁布局（底栏、分隔线标签）将 Powerline 样式显示为圆点",
      "options": {
        "powerline": {
          "label": "Powerline",
          "description": "实心箭头（Nerd Font）"
        },
        "powerline-thin": {
          "label": "细尖括号",
          "description": "细箭头（Nerd Font）"
        },
        "slash": {
          "label": "斜杠",
          "description": "正斜杠"
        },
        "pipe": {
          "label": "竖线",
          "description": "垂直竖线"
        },
        "block": {
          "label": "方块",
          "description": "实心方块"
        },
        "none": {
          "label": "无",
          "description": "仅空格"
        },
        "ascii": {
          "label": "ASCII",
          "description": "大于号"
        }
      }
    },
    "statusLine.contextLine": {
      "sourceHash": "a6e9a4fea84d8ffac2518184d97a8c5b4e1043ac191b9f9828480a440a5ab008",
      "label": "上下文响应线",
      "description": "左右区段之间的线如何反映上下文用量（仅限方框输入区）",
      "options": {
        "off": {
          "label": "关闭",
          "description": "纯强调色线条，不反馈上下文用量"
        },
        "percentage": {
          "label": "百分比",
          "description": "已用部分显示为强调色，其余部分变暗"
        },
        "annotated": {
          "label": "带标记",
          "description": "除百分比外，还在推测式压缩和自动压缩的阈值处显示刻度"
        },
        "embedded": {
          "label": "嵌入",
          "description": "在带标记的线条中嵌入上下文百分比和窗口大小"
        }
      }
    },
    "statusLine.sessionAccent": {
      "sourceHash": "f0f47454012fe3118d76071b7d55d7975f6add2c71d48fd9f9bd32571b9d6531",
      "label": "会话强调色",
      "description": "编辑器边框和状态栏间隙使用会话名称的颜色"
    },
    "statusLine.transparent": {
      "sourceHash": "56886c53f5598e67cdfd6053022fd23835f486abcab70edf3d6047e27800a47a",
      "label": "透明状态栏",
      "description": "状态栏使用终端默认背景，而非主题的 `statusLineBg`。将移除 Powerline 末端封口，因为它们需要对比色填充才能与周围终端衔接"
    },
    "statusLine.compactThinkingLevel": {
      "sourceHash": "d6bcd3d11e4d2ce2eba1cc7b75e5bc9c4589d1fe5bb1a174cfcd37d977ba285e",
      "label": "紧凑显示思考级别",
      "description": "将思考级别显示为模型名称上的单个图标，而非单独的 ` · <level>` 后缀；在 Tern 输入框中，显示为模型标签上的图标而非独立标签（点击图标可循环切换级别）"
    },
    "tools.artifactSpillThreshold": {
      "sourceHash": "7157deeeac05a4e657beeac07058f166739ab692f27309e7738f1e657f40b20f",
      "label": "Artifact 转存阈值（KB）",
      "description": "工具输出超过此大小时会保存为 Artifact，尾部内容仍内联保留",
      "options": {
        "1": {
          "label": "1 KB",
          "description": "约 250 token"
        },
        "5": {
          "label": "5 KB",
          "description": "约 1.25K token"
        },
        "10": {
          "label": "10 KB",
          "description": "约 2.5K token"
        },
        "20": {
          "label": "20 KB",
          "description": "约 5K token"
        },
        "30": {
          "label": "30 KB",
          "description": "约 7.5K token"
        },
        "50": {
          "label": "50 KB",
          "description": "默认；约 12.5K token"
        },
        "75": {
          "label": "75 KB",
          "description": "约 19K token"
        },
        "100": {
          "label": "100 KB",
          "description": "约 25K token"
        },
        "200": {
          "label": "200 KB",
          "description": "约 50K token"
        },
        "500": {
          "label": "500 KB",
          "description": "约 125K token"
        },
        "1000": {
          "label": "1 MB",
          "description": "约 250K token"
        },
        "2.5": {
          "label": "2.5 KB",
          "description": "约 625 token"
        }
      }
    },
    "tools.artifactTailBytes": {
      "sourceHash": "47ac77c90567ca3b5ca6c4c46a9fa35864fd0c00c48659681a1806a161e319c6",
      "label": "Artifact 尾部大小（KB）",
      "description": "输出转存为 Artifact 时内联保留的尾部内容量",
      "options": {
        "1": {
          "label": "1 KB",
          "description": "约 250 token"
        },
        "5": {
          "label": "5 KB",
          "description": "约 1.25K token"
        },
        "10": {
          "label": "10 KB",
          "description": "约 2.5K token"
        },
        "20": {
          "label": "20 KB",
          "description": "默认；约 5K token"
        },
        "50": {
          "label": "50 KB",
          "description": "约 12.5K token"
        },
        "100": {
          "label": "100 KB",
          "description": "约 25K token"
        },
        "200": {
          "label": "200 KB",
          "description": "约 50K token"
        },
        "2.5": {
          "label": "2.5 KB",
          "description": "约 625 token"
        }
      }
    },
    "tools.artifactHeadBytes": {
      "sourceHash": "f4b40b1adba9611bd9b45f0016a885c8ef7df072e47759ba1c96291848429eea",
      "label": "Artifact 头部大小（KB）",
      "description": "输出转存为 Artifact 时，与尾部一同内联保留的头部内容量（省略中间部分）；设为 0 时禁用，即仅保留尾部",
      "options": {
        "0": {
          "label": "0 KB",
          "description": "已禁用；截断时仅保留尾部"
        },
        "1": {
          "label": "1 KB",
          "description": "约 250 token"
        },
        "5": {
          "label": "5 KB",
          "description": "约 1.25K token"
        },
        "10": {
          "label": "10 KB",
          "description": "约 2.5K token"
        },
        "20": {
          "label": "20 KB",
          "description": "默认；约 5K token"
        },
        "50": {
          "label": "50 KB",
          "description": "约 12.5K token"
        },
        "100": {
          "label": "100 KB",
          "description": "约 25K token"
        },
        "200": {
          "label": "200 KB",
          "description": "约 50K token"
        },
        "2.5": {
          "label": "2.5 KB",
          "description": "约 625 token"
        }
      }
    },
    "tools.outputMaxColumns": {
      "sourceHash": "950b3c5117198e5ef85ee747e44aea50d089bfafc03c3462b390fb85c1fd3bb2",
      "label": "输出列上限",
      "description": "流式工具输出（bash、python、js eval）和 `read` 的每行字节上限；宽于此限制的行将以省略号截断，直到下一个换行符为止的剩余字节会被丢弃；设为 0 时禁用",
      "options": {
        "0": {
          "label": "关闭",
          "description": "不设每行上限"
        },
        "256": {
          "label": "256",
          "description": "严格"
        },
        "512": {
          "label": "512"
        },
        "768": {
          "label": "768",
          "description": "默认"
        },
        "1024": {
          "label": "1024"
        },
        "2048": {
          "label": "2048"
        },
        "4096": {
          "label": "4096",
          "description": "宽松"
        }
      }
    },
    "tools.artifactTailLines": {
      "sourceHash": "e54709115aa81897690e998b3ae088f9ab953e0fe8104df4b751e31d07e5c284",
      "label": "Artifact 尾部行数",
      "description": "输出转存为 Artifact 时内联保留的尾部内容最大行数",
      "options": {
        "50": {
          "label": "50 行",
          "description": "约 250 token"
        },
        "100": {
          "label": "100 行",
          "description": "约 500 token"
        },
        "250": {
          "label": "250 行",
          "description": "约 1.25K token"
        },
        "500": {
          "label": "500 行",
          "description": "默认；约 2.5K token"
        },
        "1000": {
          "label": "1000 行",
          "description": "约 5K token"
        },
        "2000": {
          "label": "2000 行",
          "description": "约 10K token"
        },
        "5000": {
          "label": "5000 行",
          "description": "约 25K token"
        }
      }
    },
    "statusLine.showHookStatus": {
      "sourceHash": "bf2dc96e54c3a6a696b3679f27907eb4797dd0048663b20a447654b54b1e9ed0",
      "label": "显示 Hook 状态",
      "description": "在状态栏下方显示 Hook 状态消息"
    },
    "terminal.showImages": {
      "sourceHash": "a159e6cd98066aaa6624c660e328461a0b9a3ae60bea4d28ba3b9a9317a567e5",
      "label": "显示内联图像",
      "description": "在终端中内联渲染图像"
    },
    "images.noAutoResize": {
      "sourceHash": "0c2c30ae637ffe80b1a0f4e64e048f9a5000ec93fd7930b03718d54f12e566b3",
      "label": "保留图像原始尺寸",
      "description": "停用将大图缩小至最多 1568 像素的兼容处理。附件和 @file 引用的图像保留原始尺寸，提供商可能拒收。扩展通过 before_agent_start 传入的图像和自定义消息中的图像始终受尺寸限制。扩展上下文 Hook 添加的图像通常不调整尺寸，模型无法解码的 WebP 在启用此选项时会按原尺寸重新编码。"
    },
    "images.blockImages": {
      "sourceHash": "d2475902d7b71b443595aacdb241243f4a172adac38635c6b4822576ab734534",
      "label": "阻止发送图像",
      "description": "阻止将图像发送给 LLM 提供商"
    },
    "images.describeForTextModels": {
      "sourceHash": "ba8cd5be1b071b80de2725a5706bbe4d85bec4dbfcba44863e77f43988343ea4",
      "label": "为文本模型描述图像",
      "description": "当图像附加到不支持视觉的模型时，将其保存在 local:// 下，并改为注入视觉模型生成的描述，而不是丢弃图像"
    },
    "images.urls.enabled": {
      "sourceHash": "6668d0fc0f483856d4f1efa6c0a8d97257cb5bb95d754844eedddf8c1ef0e6c8",
      "label": "以 URL 提供图像",
      "description": "通过已配置的后端链发布传出图像，并向支持获取 URL 的提供商发送短 URL，而不是内联 base64。所有后端均失败或提供商获取失败时，会自动回退到内联方式"
    },
    "images.urls.backends": {
      "sourceHash": "4f98377197314281ba2d05d43a217234aed49f599d70c6e8f646acf946591844",
      "label": "图像 URL 后端",
      "description": "发布图像供提供商访问时按顺序尝试的目标",
      "options": {
        "imgur": {
          "label": "Imgur",
          "description": "上传需要 Imgur 访问令牌或客户端 ID"
        },
        "imageshack": {
          "label": "ImageShack",
          "description": "该 API 需要付费订阅"
        },
        "flickr": {
          "label": "Flickr",
          "description": "图像托管"
        },
        "chevereto": {
          "label": "Chevereto",
          "description": "自行托管"
        },
        "vgyme": {
          "label": "vgy.me",
          "description": "图像托管"
        },
        "dropbox": {
          "label": "Dropbox",
          "description": "云端文件存储"
        },
        "ftp": {
          "label": "FTP / FTPS / SFTP",
          "description": "文件传输"
        },
        "onedrive": {
          "label": "OneDrive",
          "description": "云端文件存储"
        },
        "google-drive": {
          "label": "Google Drive",
          "description": "云端文件存储"
        },
        "puush": {
          "label": "puush 兼容端点",
          "description": "公共服务已停止，需要替代端点"
        },
        "box": {
          "label": "Box",
          "description": "云端文件存储"
        },
        "amazon-s3": {
          "label": "Amazon S3",
          "description": "s3"
        },
        "google-cloud-storage": {
          "label": "Google Cloud Storage",
          "description": "对象存储"
        },
        "azure-storage": {
          "label": "Azure Blob Storage",
          "description": "对象存储"
        },
        "backblaze-b2": {
          "label": "Backblaze B2",
          "description": "配置原生 B2 应用密钥或兼容 S3 的访问密钥，两者任选其一"
        },
        "owncloud": {
          "label": "ownCloud / Nextcloud",
          "description": "webdav"
        },
        "mediafire": {
          "label": "MediaFire 兼容端点",
          "description": "公共 API 已弃用，需要替代端点"
        },
        "sendspace": {
          "label": "SendSpace 兼容端点",
          "description": "公共发现 API 已弃用，需要替代端点"
        },
        "localhostr": {
          "label": "Hostr 兼容端点",
          "description": "公共服务已离线，需要替代端点"
        },
        "lambda": {
          "label": "Lambda 兼容端点",
          "description": "公共服务已离线，需要替代端点"
        },
        "pomf": {
          "label": "Pomf",
          "description": "pomf"
        },
        "uguu": {
          "label": "Uguu",
          "description": "公共上传内容约三小时后过期"
        },
        "seafile": {
          "label": "Seafile",
          "description": "云端文件存储"
        },
        "s-ul": {
          "label": "s-ul",
          "description": "文件托管"
        },
        "lobfile": {
          "label": "LobFile 兼容端点",
          "description": "公共服务已离线，需要替代端点"
        },
        "transfer-sh": {
          "label": "transfer.sh 兼容端点",
          "description": "已停止的公共端点被阻止，需要自行托管的替代端点"
        },
        "plik": {
          "label": "Plik",
          "description": "自行托管"
        },
        "shared-folder": {
          "label": "共享文件夹",
          "description": "文件系统"
        },
        "catbox": {
          "label": "Catbox",
          "description": "匿名托管"
        },
        "litterbox": {
          "label": "Litterbox",
          "description": "上传内容是临时的"
        },
        "0x0": {
          "label": "0x0.st",
          "description": "公共上传内容会在由文件大小决定的保留期限后过期"
        },
        "tmpfiles": {
          "label": "tmpfiles.org",
          "description": "公共上传内容是临时的"
        },
        "discord": {
          "label": "Discord",
          "description": "消息服务"
        },
        "provider-files": {
          "label": "模型提供商文件",
          "description": "提供商文件引用仅在 API 内有效，并非公共图像 URL"
        },
        "direct": {
          "label": "直接公共 URL",
          "description": "由本地提供服务"
        },
        "cloudflared": {
          "label": "Cloudflare 快速隧道",
          "description": "隧道"
        },
        "ngrok": {
          "label": "ngrok",
          "description": "隧道"
        },
        "tailscale": {
          "label": "Tailscale Funnel",
          "description": "隧道"
        },
        "ssh": {
          "label": "SSH 反向隧道",
          "description": "隧道"
        },
        "command": {
          "label": "上传命令",
          "description": "外部命令"
        },
        "localhost-run": {
          "label": "localhost.run",
          "description": "隧道"
        },
        "pinggy": {
          "label": "Pinggy",
          "description": "隧道"
        },
        "devtunnel": {
          "label": "Microsoft dev tunnel",
          "description": "必须已在本地登录 devtunnel CLI"
        },
        "zrok": {
          "label": "zrok",
          "description": "必须已启用本地 zrok 环境"
        },
        "bore": {
          "label": "bore",
          "description": "隧道"
        },
        "named-cloudflared": {
          "label": "命名 Cloudflare 隧道",
          "description": "隧道"
        },
        "r2": {
          "label": "Cloudflare R2",
          "description": "s3"
        },
        "tigris": {
          "label": "Tigris",
          "description": "s3"
        },
        "minio": {
          "label": "MinIO",
          "description": "s3"
        },
        "garage": {
          "label": "Garage",
          "description": "s3"
        }
      }
    },
    "images.urls.command": {
      "sourceHash": "c7ca77425d8f96a78660ea7bd45450b48ee1796a92f8a10e22c4b57989a0bebb",
      "label": "图像上传命令",
      "description": "command 后端的 argv 模板；{file} 是图像路径，{mime}/{ext} 可选。使用 stdout 输出的最后一个 URL（例如 pasta -b -f {file}）"
    },
    "images.urls.publicBaseUrl": {
      "sourceHash": "9ed83574cfb822a5aca4979a47fc609eb5085ee1ea1427896037e63a71ece22e",
      "label": "图像 URL 公共基址",
      "description": "作为 blob 服务器前端且可从外部访问的基础 URL（ssh 必填，direct 可选）"
    },
    "images.urls.ttlHours": {
      "sourceHash": "de264b0448902332f853c57882d9ffbf7d980f9d7ccef8c0dc3427397af7893d",
      "label": "图像 URL 有效期（小时）",
      "description": "本地托管图像 URL 的服务时限，从会话最后一次发送这些 URL 时起算；恢复会话会对同一链接重新计时。设为 0 可在 broker 运行期间保持链接有效"
    },
    "images.urls.bindHost": {
      "sourceHash": "caa3b233220decbb1886d9481d0033df0ab6d3b3f3c3a63505ef97a1d3274685",
      "label": "图像 URL 绑定主机",
      "description": "blob 服务器绑定的主机；隧道使用 loopback，直接提供服务使用 0.0.0.0"
    },
    "images.urls.sshTarget": {
      "sourceHash": "983fabfdee46a12e255af6f101e1251d3cc72253e8e0c58c8aae9dcf8797e367",
      "label": "图像 URL SSH 目标",
      "description": "SSH 反向转发的 user@host 目标"
    },
    "images.urls.sshRemotePort": {
      "sourceHash": "af622250c1f709129de9bc3207da6079cf5fba26e5de4d651a4319f34e6c2a5b",
      "label": "图像 URL SSH 远程端口",
      "description": "Web 服务器所代理到的 SSH 反向转发远程监听端口"
    },
    "tui.resizeScrollback": {
      "sourceHash": "0947e9d0ce42cc9045a65a5ea575577598365d0c2326a5c9629c4cd5d9fcc97a",
      "label": "调整大小时的回滚历史",
      "description": "终端尺寸调整稳定后，如何刷新终端回滚历史中保留的对话记录行",
      "options": {
        "append": {
          "label": "追加",
          "description": "在保留的历史记录下方，以新宽度重新输出对话记录"
        },
        "rebuild": {
          "label": "重建",
          "description": "清除全部终端回滚历史，然后以当前宽度重新输出一份对话记录"
        },
        "preserve": {
          "label": "保留",
          "description": "仅重绘视口，并让历史记录继续按原宽度换行"
        }
      }
    },
    "pty.notify": {
      "sourceHash": "0086d0b6eafd1a8758073b13632d633b5cc66f18bd0b3a856657f8fad70cb86a",
      "label": "控制台通知",
      "description": "交互式控制台（bash `pty`）等待你操作时发出通知"
    },
    "terminal.showProgress": {
      "sourceHash": "b4f580d92d54db9a568da23af4f079ace787311d87580e3770512fca60269074",
      "label": "终端原生进度",
      "description": "Agent 或上下文维护运行期间，发送 OSC 9;4 不确定进度信号（在 Tern 中始终开启）"
    },
    "tui.textSizing": {
      "sourceHash": "cfe538cd9220b87286e586f3b1296a39a81525cee9ea21c58a4dccba9f18b803",
      "label": "大号标题（Kitty）",
      "description": "使用 Kitty 的 OSC 66 文本尺寸协议，以 2 倍大小渲染 Markdown H1 标题。仅在 Kitty 终端中生效，其他环境均会忽略。默认关闭"
    },
    "tui.renderMermaid": {
      "sourceHash": "e4514535e3a7a9dc994b0059ccd63a36c52f14789b6252cd0b28129064a90959",
      "label": "渲染 Mermaid 图表",
      "description": "将 Mermaid 围栏代码块渲染为 ASCII 图表"
    },
    "tui.codeFrame": {
      "sourceHash": "aafbc1550feb84e22373747c2f8a4c28713e3c0615f4d8ef4b3a214548f9e169",
      "label": "代码块边框",
      "description": "用两条细虚线围住代码块（包括缩进代码块），上边线标注语言，下边线无标注，取代原样显示的三反引号行。选中代码行仍复制原代码，选中整个代码块会复制边线。仅普通终端生效，原生视图忽略此项"
    },
    "tui.codexResetFireworks": {
      "sourceHash": "c022dc6ba59bc228dc8ebd4e2f74cfba9c30c473809f2cf97a3c667cfbb45038",
      "label": "Codex 重置烟花",
      "description": "当 Codex 每周用量发生非计划重置，或新存入已保存的重置机会时，在顶部三分之一区域显示烟花覆盖层庆祝，直至按下 {escape}",
      "descriptionSource": "Celebrate unscheduled Codex weekly usage resets and newly banked saved resets with a top-third fireworks overlay that remains until {escape}"
    },
    "tui.titleState": {
      "sourceHash": "ce2119f4ce82582eee83252165592d2e32259da2455792417668b0d9acb544a5",
      "label": "终端标题运行状态",
      "description": "在终端标题的分隔符中显示 Agent 运行状态。工作时显示动态旋转指示器（WSL 和 VS Code 中为静态的 `:`），轮到你操作时显示 `>`，Agent 等待你操作时显示 `!`"
    },
    "tui.titlePrefix": {
      "sourceHash": "a93ab0fba30190334e6408ffcca8a275ca6574dcf3f6c82655ea09f5389587aa",
      "label": "终端标题前缀",
      "description": "放在 omp 终端标题前的文本（例如给每个 Profile 配一个表情符号，显示为‘🔵 π > project’）。留空则不加前缀。扩展设置的标题按原样显示"
    },
    "tui.hyperlinks": {
      "sourceHash": "17abb4d9a27ec0a03cf1f312514bafaea2a6d968900a58a510c0efa0702bdea8",
      "label": "终端超链接",
      "description": "使用 OSC 8 超链接包装路径和 URL，以便通过终端原生方式点击打开（auto：检测支持情况；off：从不启用；always：无条件启用）"
    },
    "tui.tight": {
      "sourceHash": "5c5a4984976ee744eae97b071753add48cd81bf676047c46ead410d1740e7dde",
      "label": "紧凑布局",
      "description": "移除终端输出标准的单格水平缩进；消息气泡和工具框保留各自的内边距"
    },
    "display.shimmer": {
      "sourceHash": "afa8a45e78e5d1ec3f9ef7a37ed03b6fe029df9d9eddd4eb14726754a8381b13",
      "label": "流光动画",
      "description": "工作中或加载中消息的动画样式；动态效果为减少或无时关闭",
      "options": {
        "classic": {
          "label": "经典",
          "description": "柔和的余弦波扫过文本"
        },
        "kitt": {
          "label": "KITT Scanner",
          "description": "Knight Rider 1982 的红色灯光左右往返"
        },
        "disabled": {
          "label": "禁用",
          "description": "无动画，显示静态的弱化文本"
        }
      }
    },
    "display.smoothStreaming": {
      "sourceHash": "90833099c0042b83c466ca2213c63804c82d64b7053b3e0e212ab1955dea6ce8",
      "label": "平滑流式显示",
      "description": "在数据块到达时，平滑显示助手文本和流式工具输入（Tern 自行逐步显示助手文本）"
    },
    "display.toolActivity": {
      "sourceHash": "e123ae03c106b30133c3849c3b00e3b433d93b7d385cbd9e25fbd27b27290451",
      "label": "工具活动",
      "description": "模型发起的工具调用在对话记录中的显示方式（简洁模式下每次调用占一行，切换工具输出可打开完整卡片）",
      "options": {
        "detailed": { "label": "详细", "description": "完整工具卡片，包含参数和输出预览" },
        "concise": { "label": "简洁", "description": "每次调用一行，显示时间、状态、工具及意图，省略参数与输出" },
        "hidden": { "label": "隐藏", "description": "在对话记录中隐藏工具调用及其结果" }
      }
    },
    "display.showTokenUsage": {
      "sourceHash": "d872624deff2642774e1da779adaf9a000f9363663830f52a239f74c2925c858",
      "label": "显示 token 用量",
      "description": "在助手消息中显示每轮的 token 用量"
    },
    "display.cacheMissMarker": {
      "sourceHash": "7f30aab5c9c647abfea2a3786bad1dec56f5622f0e0d3fb31eeac61b6d08a9f7",
      "label": "缓存未命中标记",
      "description": "当某轮助手请求未命中提示词缓存时，在该轮之后显示分隔线"
    },
    "display.advisorCollapsedLines": {
      "sourceHash": "ab268e2ae43b49ab27a664de5b2c37d3c895360ecace033eb44af80a875a3b33",
      "label": "Advisor 折叠行数",
      "description": "折叠的 Advisor 卡片在标题下方最多显示的备注行数（0 保留完整预览；可用工具输出展开开关展开）",
      "options": {
        "0": {
          "label": "不限制",
          "description": "默认"
        },
        "1": {
          "label": "1 行"
        },
        "2": {
          "label": "2 行"
        },
        "3": {
          "label": "3 行"
        },
        "5": {
          "label": "5 行"
        }
      }
    },
    "display.collapseCompacted": {
      "sourceHash": "3d1a8035908cf0f4bd1fa97382c6c9d20e0cf5f54a472c975b8c379c163c98f3",
      "label": "折叠已压缩的历史记录",
      "description": "在实时对话记录中，将压缩前的历史记录折叠到摘要分隔线后；禁用后则完整内联显示对话记录，并在每个压缩点显示分隔线"
    },
    "showHardwareCursor": {
      "sourceHash": "3781f88d0b421103dab3efc168d0edae91abd2109a88ac1758430ea91c204c4d",
      "label": "显示硬件光标",
      "description": "显示终端光标以支持 IME"
    },
    "tui.imeSafeCursor": {
      "sourceHash": "02b697d04dc866e24c594814d7d204a74c4b409ec9179dbebcf97ea077dec1f9",
      "label": "兼容 IME 的输入区布局",
      "description": "将输入区的底部边框移至单独一行，防止 macOS IME 预编辑文本将其挤开。需要开启“显示硬件光标”"
    },
    "defaultThinkingLevel": {
      "sourceHash": "9111eae304b11e100774dadf9c50ee39d2815e005c4507f102a9d1c3ba4ceeb9",
      "label": "思考级别",
      "description": "支持思考的模型的推理深度",
      "options": {
        "auto": {
          "label": "自动",
          "description": "按提示词自动检测"
        },
        "minimal": {
          "label": "最小",
          "description": "极简推理（约 1k token）"
        },
        "low": {
          "label": "低",
          "description": "轻量推理（约 2k token）"
        },
        "medium": {
          "label": "中",
          "description": "中等推理（约 8k token）"
        },
        "high": {
          "label": "高",
          "description": "深度推理（约 16k token）"
        },
        "xhigh": {
          "label": "极高",
          "description": "扩展推理（约 32k token）"
        },
        "max": {
          "label": "最大",
          "description": "模型支持的最大推理深度"
        }
      }
    },
    "hideThinkingBlock": {
      "sourceHash": "539f8dc3674e9f7b820d51d10006a04f5c5b73de53541a0e43c1a5cc9ac49aee",
      "label": "隐藏思考块",
      "description": "隐藏助手响应中的思考块"
    },
    "proseOnlyThinking": {
      "sourceHash": "d4ad65fe4ec6418163030e85e4bf7fabc7363c26af8761961ec636db1ff855d3",
      "label": "思考仅保留正文",
      "description": "从思考摘要中省略代码块，并以省略号替代"
    },
    "omitThinking": {
      "sourceHash": "5ba9db1f9a3230f212d8080ac409ba01c6f49ec9b6b719ec06958eec0765fa07",
      "label": "省略思考摘要",
      "description": "指示上游提供商从响应中完全省略思考摘要（如支持）"
    },
    "externalThinking": {
      "sourceHash": "69d744e4c7b128467b73fb22e49a6ef851a6492881b32aedb73ab4e3e03f440e",
      "label": "外部思考",
      "description": "私有暂存区，不向用户显示。会禁用 GPT、Claude 和 Gemini 中受支持的推理功能",
      "warning": "风险自负：提供商已将此类请求标记为滥用行为，最严重可能触发账号级处置"
    },
    "model.loopGuard.enabled": {
      "sourceHash": "6bd732a70f60303d37acd24e924f7cfb8d6c0dc670b1d5fc3311984ee542a467",
      "label": "循环防护",
      "description": "为模型推理和正文启用自动流循环检测"
    },
    "model.loopGuard.checkAssistantContent": {
      "sourceHash": "f99cd7b8f957a1df6fafbb890f4b7a6e02301527c70b982d44274eb74ab8fd9b",
      "label": "循环防护扫描正文",
      "description": "除思考日志外，也对助手正文消息应用循环防护"
    },
    "model.loopGuard.toolCallReminder": {
      "sourceHash": "5257b0e22a680fb255abb8bdad24ee2ed3d67da9db5bac213248a8206cfe80da",
      "label": "循环防护工具调用提醒",
      "description": "当 Gemini 推理流连续输出大量规划标题却未调用工具时，截断当前推理，随后附上要求调用工具的提醒并继续（需要循环防护）"
    },
    "thinkingProgressUpdates": {
      "sourceHash": "3f49238a9f90800fcda22e144a777f6127d6eb7001bbab296501479efc79ed1f",
      "label": "以进度说明代替思考摘要",
      "description": "显示模型在工具调用之间写的简短进度说明，代替思考摘要（Claude Fable 5、Mythos 5.1+、Opus 5.5、Sonnet 5.5）"
    },
    "model.toolCallLoopGuard.enabled": {
      "sourceHash": "adccb1ad999cea8d03702593aaf8470575e3eb2dba7bb4b288868ffabc74bff6",
      "label": "工具调用循环防护",
      "description": "检测跨轮次重复出现的工具调用模式，并注入纠偏指引"
    },
    "model.toolCallLoopGuard.threshold": {
      "sourceHash": "ac3d7b6d614a77922cb7b8c2cf7d1bc989f822ead89afb0d8df2df1eecc274cb",
      "label": "工具调用循环阈值",
      "description": "同一工具调用模式连续重复达到此次数后注入纠偏指引"
    },
    "model.toolCallLoopGuard.exemptTools": {
      "sourceHash": "247474ee040bf7c3b2e89e0f83642ff8353739ca3fce8735cf049088812c6071",
      "label": "工具调用循环豁免工具",
      "description": "可连续重复而不触发跨轮次循环防护的工具名称，包括通过 bash 作为命令运行的工具（如 mcp__peers_wait）"
    },
    "inlineToolDescriptors": {
      "sourceHash": "87ae40514d48f7d5003ca8a5711e964cfbf2fc4e4e81f620a15a78dd9d4201b6",
      "label": "内联工具描述符",
      "description": "在系统提示词中呈现完整工具描述符，并移除提供商工具 schema 中顶层及嵌套的描述，使描述符文本只发送一次；自动模式会对 Gemini 模型启用此功能，对其他模型则禁用",
      "options": {
        "auto": {
          "label": "自动",
          "description": "对 Gemini 模型内联描述符；其他模型仍将描述符保留在工具 schema 中"
        },
        "on": {
          "label": "启用",
          "description": "始终在系统提示词中内联描述符"
        },
        "off": {
          "label": "关闭",
          "description": "仅将描述符保留在提供商工具 schema 中"
        }
      }
    },
    "includeModelInPrompt": {
      "sourceHash": "45937695fa06b31503a51a895827f4517fdb35a24f4363fbbae01b6f1398dc33",
      "label": "在提示词中包含模型",
      "description": "在系统提示词中呈现当前模型标识符，让智能体知道自身所用的模型"
    },
    "includeWorkspaceTree": {
      "sourceHash": "d031ddfafddfd06218a9027babd05031004d17101d94048a3843019fa0dfe127",
      "label": "包含工作区目录树",
      "description": "在系统提示词中呈现工作区目录树。警告：修改文件后，这可能导致跨会话的提示词缓存失效"
    },
    "workspace.additionalDirectories": {
      "sourceHash": "388baa951172642ecddd1294e85407ccf2e1d5ff687e0d89f783329a488fa37d",
      "label": "附加工作区目录",
      "description": "作为额外根目录添加到每个会话的其他工作区目录（多根工作区）；可通过 /add-dir 和 /remove-dir 实时管理；相对路径以 cwd 为基准解析，建议使用绝对路径；系统会告知 agent 这些根目录存在，且可对其执行 read、grep 和 glob"
    },
    "contextFiles.extra": {
      "sourceHash": "51ede8645a8fd95f0b1fe86536b126b48beab068c72d652c8179f13b6c2dd7ec",
      "label": "额外上下文文件",
      "description": "与 AGENTS.md 一同加载的额外指令文件名。使用文件名而非路径的 JSON 列表，例如 [\"AGENTS.local.md\"]；[] 禁用额外文件。启动新会话后加载"
    },
    "personality": {
      "sourceHash": "fafcc92b52f12d1f9436f019b50268e8bca4c3ddd45bfaa69503e36ef71a3930",
      "label": "个性",
      "description": "呈现在系统提示词个性块中的沟通风格",
      "options": {
        "default": {
          "label": "默认",
          "description": "简练、证据优先的工程师；回复信息密集、行动导向"
        },
        "friendly": {
          "label": "友好",
          "description": "温暖、鼓励他人的协作者，注重保持进展和士气"
        },
        "pragmatic": {
          "label": "务实",
          "description": "直接、高效的工程师，注重清晰与严谨"
        },
        "none": {
          "label": "无",
          "description": "完全省略个性块"
        }
      }
    },
    "temperature": {
      "sourceHash": "c7ee90beb7efad0eb74cb42537b81edc41402cc5ba8faa5cc18aebee38cd3e61",
      "label": "温度",
      "description": "采样温度（0 = 确定性，1 = 创意，-1 = 提供商默认值）",
      "options": {
        "0": {
          "label": "0",
          "description": "确定性"
        },
        "1": {
          "label": "1",
          "description": "最大多样性"
        },
        "-1": {
          "label": "默认",
          "description": "使用提供商默认值"
        },
        "0.2": {
          "label": "0.2",
          "description": "专注"
        },
        "0.5": {
          "label": "0.5",
          "description": "均衡"
        },
        "0.7": {
          "label": "0.7",
          "description": "创意"
        }
      }
    },
    "topP": {
      "sourceHash": "bfa5b2741b8c9bcedfd2990210a98e40a5ab10ccbe5334bf15a41758bf81e827",
      "label": "Top P",
      "description": "核采样截断阈值（0-1，-1 = 提供商默认值）",
      "options": {
        "1": {
          "label": "1",
          "description": "不进行核采样过滤"
        },
        "-1": {
          "label": "默认",
          "description": "使用提供商默认值"
        },
        "0.1": {
          "label": "0.1",
          "description": "非常专注"
        },
        "0.3": {
          "label": "0.3",
          "description": "专注"
        },
        "0.5": {
          "label": "0.5",
          "description": "均衡"
        },
        "0.9": {
          "label": "0.9",
          "description": "宽泛"
        }
      }
    },
    "topK": {
      "sourceHash": "a2490c8a0543cc00b7cbaf86ca9b7b085f76a9f8c4fd2fd16f713e635b04f3ed",
      "label": "Top K",
      "description": "从 top-K token 中采样（-1 = 提供商默认值）",
      "options": {
        "1": {
          "label": "1",
          "description": "贪心选择概率最高的 token"
        },
        "20": {
          "label": "20",
          "description": "专注"
        },
        "40": {
          "label": "40",
          "description": "均衡"
        },
        "100": {
          "label": "100",
          "description": "宽泛"
        },
        "-1": {
          "label": "默认",
          "description": "使用提供商默认值"
        }
      }
    },
    "minP": {
      "sourceHash": "c73113001663413a8b5f8c5f0eb005ff7bc840559ced23593731d253a7ecc725",
      "label": "Min P",
      "description": "最低概率阈值（0-1，-1 = 提供商默认值）",
      "options": {
        "-1": {
          "label": "默认",
          "description": "使用提供商默认值"
        },
        "0.01": {
          "label": "0.01",
          "description": "非常宽松"
        },
        "0.05": {
          "label": "0.05",
          "description": "均衡"
        },
        "0.1": {
          "label": "0.1",
          "description": "严格"
        }
      }
    },
    "presencePenalty": {
      "sourceHash": "5d425f9a9e07cba2c011fdb4fede5a9d7ff3f7838f5a710699ee8459dbc614e0",
      "label": "存在惩罚",
      "description": "对引入已出现 token 的惩罚（-1 = 提供商默认值）",
      "options": {
        "0": {
          "label": "0",
          "description": "无惩罚"
        },
        "1": {
          "label": "1",
          "description": "鼓励新颖性"
        },
        "2": {
          "label": "2",
          "description": "强力鼓励新颖性"
        },
        "-1": {
          "label": "默认",
          "description": "使用提供商默认值"
        },
        "0.5": {
          "label": "0.5",
          "description": "轻度鼓励新颖性"
        }
      }
    },
    "repetitionPenalty": {
      "sourceHash": "73d795947718b810c7f076ca96fa857a7be4ba8afd290362e7dc298686dfd67a",
      "label": "重复惩罚",
      "description": "对重复 token 的惩罚（-1 = 提供商默认值）",
      "options": {
        "1": {
          "label": "1",
          "description": "无惩罚"
        },
        "-1": {
          "label": "默认",
          "description": "使用提供商默认值"
        },
        "0.8": {
          "label": "0.8",
          "description": "允许重复"
        },
        "1.1": {
          "label": "1.1",
          "description": "轻度惩罚"
        },
        "1.2": {
          "label": "1.2",
          "description": "均衡"
        },
        "1.5": {
          "label": "1.5",
          "description": "强力惩罚"
        }
      }
    },
    "textVerbosity": {
      "sourceHash": "1606c12e28b2d49f6166843934ef5f1296e4f99192169fd06264affdb65f9ab4",
      "label": "文本详略程度",
      "description": "OpenAI Responses 和 Codex 的回复详略程度（low、medium 或 high）",
      "options": {
        "low": {
          "label": "低",
          "description": "倾向简洁回复（默认）"
        },
        "medium": {
          "label": "中",
          "description": "兼顾简洁与细节"
        },
        "high": {
          "label": "高",
          "description": "倾向详细回复"
        }
      }
    },
    "tier.openai": {
      "sourceHash": "0879d5736b87d113f9702ca9034b53df6b2adae6e5e580bb34cf8cfef400b4f8",
      "label": "服务层级 — OpenAI",
      "description": "OpenAI / OpenAI-Codex 请求以及通过 OpenRouter 路由的 OpenAI 系列模型所用的处理层级（`none` = 省略），以 `service_tier` 发送",
      "options": {
        "none": {
          "label": "无",
          "description": "省略 `service_tier`（标准处理）"
        },
        "auto": {
          "label": "自动",
          "description": "由提供商选择默认层级"
        },
        "default": {
          "label": "默认",
          "description": "标准优先级处理"
        },
        "flex": {
          "label": "Flex",
          "description": "可用时成本更低、延迟更高"
        },
        "scale": {
          "label": "Scale",
          "description": "可用时使用 Scale Tier 额度"
        },
        "priority": {
          "label": "Priority",
          "description": "速度更快、成本更高（高级请求）"
        },
        "ultrafast": {
          "label": "Ultrafast",
          "description": "延迟最低的服务；适用于拥有 OpenAI API 预览访问权限的请求，或声明支持此层级的 Codex 和 relay 模型"
        }
      }
    },
    "tier.anthropic": {
      "sourceHash": "f83145b4056743830b12cb65f657efef8f613c6bc4c4cf26a070e79ac2815c00",
      "label": "服务层级 — Anthropic",
      "description": "Claude 请求的处理层级；在受支持的 Anthropic 直连模型上，`priority` 会实现快速模式（`speed: \"fast\"`）；在 Bedrock/Vertex Claude 以及通过 OpenRouter 使用时会被忽略",
      "options": {
        "none": {
          "label": "无",
          "description": "标准处理"
        },
        "priority": {
          "label": "Priority",
          "description": "在受支持的 Claude 直连模型上使用快速模式（`speed: \"fast\"`）；在 Bedrock/Vertex 上会被忽略"
        }
      }
    },
    "tier.google": {
      "sourceHash": "1d13f1bd0b106adb506b6c16e598cb3b44e6e4d657d001af769ca9032b0d9eb3",
      "label": "服务层级 — Google",
      "description": "Gemini（Google AI Studio + Vertex）请求以及通过 OpenRouter 路由的 Google 系列模型所用的处理层级（`none` = 省略），以顶层 `serviceTier` 字段发送",
      "options": {
        "none": {
          "label": "无",
          "description": "标准处理"
        },
        "flex": {
          "label": "Flex",
          "description": "成本更低、延迟更高（Gemini API + Vertex）"
        },
        "priority": {
          "label": "Priority",
          "description": "速度更快、可靠性更高（Gemini API + Vertex）"
        }
      }
    },
    "tier.devin": {
      "sourceHash": "6ae41f2b62d704bd0c98e0101e3111b3290eae94f3388ea6f53be7a59935d00c",
      "label": "服务层级 — Devin",
      "description": "Devin 请求的处理层级。模型支持快速通道时，`priority` 会发送对应的模型 ID（`-fast`、`-priority` 或 `-lightning`），与在 Devin 模型上使用 `/fast` 相同",
      "options": {
        "none": { "label": "无", "description": "使用标准通道" },
        "priority": { "label": "Priority", "description": "模型提供快速通道（`-fast`、`-priority`、`-lightning`）时使用" }
      }
    },
    "tier.subagent": {
      "sourceHash": "79e696bc56bca837867ea7bb588cd2694b1b50c03b11564d8b87ff40061efad6",
      "label": "服务层级 — 子智能体",
      "description": "通过 `task` / `eval` 创建的子智能体所用的服务层级。继承 = 与主智能体当前各模型系列的实时层级一致（跟随 `/fast`）；选择具体值后，将其应用于子智能体模型所属的系列",
      "options": {
        "inherit": {
          "label": "继承",
          "description": "与主智能体当前各模型系列的实时层级一致"
        },
        "none": {
          "label": "无",
          "description": "标准处理"
        },
        "auto": {
          "label": "自动",
          "description": "由提供商选择默认层级（OpenAI 系列）"
        },
        "default": {
          "label": "默认",
          "description": "标准优先级处理（OpenAI 系列）"
        },
        "flex": {
          "label": "Flex",
          "description": "弹性容量层级（OpenAI/Google 系列）"
        },
        "scale": {
          "label": "Scale",
          "description": "Scale Tier 额度（OpenAI 系列）"
        },
        "priority": {
          "label": "Priority",
          "description": "对所创建模型所属的系列使用 Priority，前提是该系列支持此服务层级"
        },
        "ultrafast": {
          "label": "Ultrafast",
          "description": "Ultrafast 服务（OpenAI 系列，可用时）"
        }
      }
    },
    "tier.advisor": {
      "sourceHash": "cf18d10f3a9525bcb09f1b35bc178c8c2b8b2b149c58212c59f7160cd6693410",
      "label": "服务层级 — Advisor",
      "description": "Advisor 模型所用的服务层级。无 = 标准处理；继承 = 与主智能体当前各模型系列的实时层级一致；选择具体值后，将其应用于 Advisor 模型所属的系列",
      "options": {
        "inherit": {
          "label": "继承",
          "description": "与主智能体当前各模型系列的实时层级一致"
        },
        "none": {
          "label": "无",
          "description": "标准处理"
        },
        "auto": {
          "label": "自动",
          "description": "由提供商选择默认层级（OpenAI 系列）"
        },
        "default": {
          "label": "默认",
          "description": "标准优先级处理（OpenAI 系列）"
        },
        "flex": {
          "label": "Flex",
          "description": "弹性容量层级（OpenAI/Google 系列）"
        },
        "scale": {
          "label": "Scale",
          "description": "Scale Tier 额度（OpenAI 系列）"
        },
        "priority": {
          "label": "Priority",
          "description": "对所创建模型所属的系列使用 Priority，前提是该系列支持此服务层级"
        },
        "ultrafast": {
          "label": "Ultrafast",
          "description": "Ultrafast 服务（OpenAI 系列，可用时）"
        }
      }
    },
    "retry.maxRetries": {
      "sourceHash": "9d6ab143f3c8ddda872a0883a0dc0f5ac568d44bbb60bf5559f8934a0de183da",
      "label": "重试次数",
      "description": "发生 API 错误时的最大重试次数",
      "options": {
        "1": {
          "label": "重试 1 次"
        },
        "2": {
          "label": "重试 2 次"
        },
        "3": {
          "label": "重试 3 次"
        },
        "5": {
          "label": "重试 5 次"
        },
        "10": {
          "label": "重试 10 次"
        }
      }
    },
    "retry.maxDelayMs": {
      "sourceHash": "83515ff59ecc1aa442c8684f00dab28757496b0395faee788c2a3cd62e997396",
      "label": "最大重试延迟",
      "description": "两次重试之间的最长等待时间，单位为 ms。当重试需要等待更久，且凭据或模型回退均未成功时，请求会快速失败，而不是休眠等待（例如 Anthropic 长达 3 小时的速率限制窗口）。设为 0 可取消上限"
    },
    "retry.modelFallback": {
      "sourceHash": "ee7e6e73c25e498f297b9fcd6da6310692057847f6cdb77b4a466904c1712be5",
      "label": "重试模型回退",
      "description": "提供商出错后，允许在重试恢复时切换到 retry.fallbackChains 中的模型；此设置与“自动升级上下文”相互独立"
    },
    "retry.fallbackOn": {
      "sourceHash": "21672a381f63c7cdcbc2e26b11894af699f21bf1a0a56e61b626814acc2415bc",
      "label": "模型回退触发条件",
      "description": "哪些请求失败时允许切换到已配置的回退模型",
      "options": {
        "any": {
          "label": "任何错误",
          "description": "任何提供商错误都允许切换模型"
        },
        "usage-limit": {
          "label": "仅用量限制",
          "description": "仅遇到用量限制时切换；其他错误在同一模型上重试，之后报告错误"
        },
        "except-usage-limit": {
          "label": "用量限制以外的错误",
          "description": "遇到用量限制时等待其解除或报告错误；其他错误则切换模型"
        }
      }
    },
    "retry.rateLimitWalksChain": {
      "sourceHash": "8f81dc2f520c3e1e6b928badb527b59fabcc9f36189b1f73a2a08c75686f8331",
      "label": "速率限制遍历回退链",
      "description": "遇到速率限制时，不为思考由失败模型签名的轮次暂缓 retry.fallbackChains 遍历。关闭（默认）时，此类轮次会继续重试该速率受限的模型，直到用尽 retry.maxRetries 后才到达回退链"
    },
    "retry.usageAwareFallback": {
      "sourceHash": "cfba9ba97c575815def45107822d74c1c411ddee22834a1a19c5b479351d04f0",
      "label": "用量感知回退",
      "description": "使用可靠的编码套餐配额报告，在达到硬性用量上限前优先选择同一提供商的账户，之后再选择已配置的回退模型；普通的已配置 API key 不在此范围内"
    },
    "retry.usageReservePct": {
      "sourceHash": "53493ed53bf1eee03ad0f44c57e60a012b57a0704321156ae6b6144e7f31a8d3",
      "label": "预留余量",
      "description": "当编码套餐模型的剩余比例低于此值时，将其视为接近限额；用量未知或未映射时继续使用主模型",
      "options": {
        "5": {
          "label": "5%",
          "description": "仅在接近耗尽时采取行动"
        },
        "10": {
          "label": "10%",
          "description": "均衡的安全余量"
        },
        "15": {
          "label": "15%",
          "description": "保守"
        },
        "20": {
          "label": "20%",
          "description": "提前保护"
        },
        "25": {
          "label": "25%",
          "description": "非常保守"
        }
      }
    },
    "retry.usageReservePolicy": {
      "sourceHash": "2c1c77aa1c568f00523dc8bb037e682c76b418a0bd358c48abd01066007e1f58",
      "label": "预留策略",
      "description": "同一提供商的所有编码套餐账户均已进入预留余量范围时要采取的操作",
      "options": {
        "confirm": {
          "label": "交互式确认",
          "description": "交互式会话在确认前继续使用主模型；后台智能体自动回退"
        },
        "auto": {
          "label": "自动回退",
          "description": "始终选择下一个符合条件的已配置回退项"
        },
        "fail-closed": {
          "label": "停止请求，不使用预留配额或回退",
          "description": "不使用预留配额，也不选择回退项"
        }
      }
    },
    "retry.fallbackChains": {
      "sourceHash": "a48eb3ad91361ca48fa5713e6d3d2a4e0b1db8da4cba04cab9a633ba4122a00a",
      "label": "重试回退链",
      "description": "将模型角色、模型选择器（`provider/model-id`）或提供商通配符（`provider/*`）映射到有序回退选择器的 JSON 对象，例如 ` {\"default\":[\"openai/gpt-4o-mini\"],\"google/*\":[\"google-vertex/*\"]}`。只要对应模型/提供商处于活动状态，模型相关键就会生效，不受角色影响。`provider/*` 条目会保留失败模型的 id，仅替换提供商。带 id 前缀的通配符（`openrouter/google/*`）会为失败模型的裸 id 重新添加前缀（`google/gemini-x -> openrouter/google/gemini-x`），作为键使用时仅匹配该前缀下属于该提供商的 id。回退条目可带有显式思考强度后缀（`provider/model:low`、`:high`、`:max`、`:off`），不带后缀的条目继承失败轮次的思考强度，`provider/*` 条目始终继承"
    },
    "retry.fallbackRevertPolicy": {
      "sourceHash": "fd3ba2e96202fb1c31c06bc11270ed09ccca1608e53e09f49e7da24ff5072739",
      "label": "回退恢复策略",
      "description": "回退后何时恢复使用主要模型",
      "options": {
        "cooldown-expiry": {
          "label": "冷却期结束",
          "description": "主要模型的抑制窗口结束后恢复使用该模型"
        },
        "never": {
          "label": "永不",
          "description": "继续使用回退模型，直到手动更改"
        }
      }
    },
    "providers.anthropic.serverSideFallback": {
      "sourceHash": "0492267aa35076367d9c4228e3b10e2605c0a66a5f439b4c4237a7f1995baf9e",
      "label": "Anthropic 服务端回退 (Fable 5)",
      "description": "当 Claude Fable 5 / Mythos 5 请求被 Anthropic 的安全分类器拦截时，在服务端通过 Claude Opus 5 重试（Anthropic `server-side-fallback-2026-06-01` beta）。此功能需选择启用，保持关闭可保留所有请求在回退功能推出前的行为"
    },
    "steeringMode": {
      "sourceHash": "1dbd6d37fcad0666abb98b6393f8199fde7ea5d3377e8ec377484b2ab290e7bd",
      "label": "引导模式",
      "description": "agent 工作时如何处理排队的消息"
    },
    "followUpMode": {
      "sourceHash": "3b75e4cf3397227fde0b75fc09e633ab0551fb519e4af3e53b1eda85336b77b8",
      "label": "后续消息模式",
      "description": "一轮完成后如何依次处理后续消息"
    },
    "interruptMode": {
      "sourceHash": "9e622569e0d0630e3c66dedc08ad030d9b023808ac484da7da240e6ddf349a7c",
      "label": "中断模式",
      "description": "引导消息何时中断工具执行"
    },
    "loop.mode": {
      "sourceHash": "b07cc1b459f11902c561c2e3cf55caf8abc38dcc0fdc644cff50895e2415e288",
      "label": "循环模式",
      "description": "在重新提交提示词之前，/loop 各次迭代之间执行的操作",
      "options": {
        "prompt": {
          "label": "提示词",
          "description": "将提示词作为后续消息重新提交（当前行为）"
        },
        "compact": {
          "label": "压缩",
          "description": "压缩会话上下文，然后重新提交提示词"
        },
        "reset": {
          "label": "重置",
          "description": "启动新会话，然后重新提交提示词"
        }
      }
    },
    "doubleEscapeAction": {
      "sourceHash": "1dfb7b57c226783b67ed1c9cb85daf3d99fd78e5a2f0429dbcbff012dfe9aaf8",
      "label": "连按两次 Esc 操作",
      "description": "编辑器为空时按两次 {escape} 执行的操作：打开会话记录回退选择器、打开会话树，或不执行任何操作",
      "descriptionSource": "What pressing {escape} twice with an empty editor does: open the transcript rewind selector, open the session tree, or nothing"
    },
    "treeFilterMode": {
      "sourceHash": "336e6236bf92b823de458c000efb6bf5ff53b42bda4a88818954ecc7fa90a7c4",
      "label": "会话树筛选",
      "description": "打开会话树时的默认筛选模式"
    },
    "autocompleteMaxVisible": {
      "sourceHash": "955fde1d01067112cbdf5905f7ab30991108197b3de6b91b3e79701722e99063",
      "label": "自动补全项目数",
      "description": "自动补全下拉列表中最多显示的项目数（3–20）",
      "options": {
        "3": {
          "label": "3 项"
        },
        "5": {
          "label": "5 项"
        },
        "7": {
          "label": "7 项"
        },
        "10": {
          "label": "10 项"
        },
        "15": {
          "label": "15 项"
        },
        "20": {
          "label": "20 项"
        }
      }
    },
    "spelling.typoDetection": {
      "sourceHash": "41968458a03cdc4c2bf2e0781ad738b3bb7295bb6de67cd86d2132cb403a18c0",
      "label": "拼写错误检测（macOS）",
      "description": "使用当前启用的 macOS 词典标记提示词中拼写错误的单词"
    },
    "spelling.autocomplete": {
      "sourceHash": "84732f50f1fcce2fbe868ba67f4337af5a6c3e9fce21e6fedbab64767283e70b",
      "label": "单词自动补全",
      "description": "以内联提示显示预测的单词补全：按 {accept} 接受并附加空格，按 {right} 接受但不附加空格",
      "options": {
        "off": {
          "label": "关闭",
          "description": "不补全单词"
        },
        "auto": {
          "label": "自动",
          "description": "N-gram（无需下载）"
        },
        "ngram": {
          "label": "N-gram",
          "description": "从提示词历史中学习你的词汇"
        },
        "smollm": {
          "label": "SmolLM",
          "description": "结合 N-gram 的小型本地语言模型（首次使用时下载权重）"
        }
      },
      "descriptionSource": "Show predicted word completions as inline hints: {accept} accepts with a space, {right} without",
      "byPlatform": {
        "darwin": {
          "sourceHash": "18f382d8d1190cae65a291916e2f3bdc7c95784f9a583ffc13ebc198b49b7e4f",
          "label": "单词自动补全",
          "description": "以内联提示显示预测的单词补全：按 {accept} 接受并附加空格，按 {right} 接受但不附加空格",
          "options": {
            "off": {
              "label": "关闭",
              "description": "不补全单词"
            },
            "auto": {
              "label": "自动",
              "description": "N-gram（无需下载）"
            },
            "ngram": {
              "label": "N-gram",
              "description": "从提示词历史中学习你的词汇"
            },
            "smollm": {
              "label": "SmolLM",
              "description": "结合 N-gram 的小型本地语言模型（首次使用时下载权重）"
            },
            "apple": {
              "label": "Apple",
              "description": "使用 macOS 词典补全"
            }
          },
          "descriptionSource": "Show predicted word completions as inline hints: {accept} accepts with a space, {right} without"
        }
      }
    },
    "composer.providerIcon": {
      "sourceHash": "c691117088f52f6291839154ee9014799360080375d88fe217621cea6dd39a91",
      "label": "提供商图标",
      "description": "在原生输入栏的模型名前显示提供商图标。优先使用在 `/model` 中设置的图标（`models.yml` 的 `providerIcons`），未设置时使用 Tern 为该提供商提供的标志"
    },
    "composer.predictions": {
      "sourceHash": "4ffbf337022af48a99c32ccf9e79118817263d0d976ffc29a1ce62eef69a01bf",
      "label": "输入框消息预测",
      "description": "每轮对话完成后，请当前模型预测你的下一条消息，并在空输入框中以虚影文字显示；按 {tab} 或 {right} 可插入，但不会发送。额外用量：每轮对话完成后，都会基于完整对话再发送一次计费请求（计入 /stats）",
      "descriptionSource": "After a completed turn, ask the active model to predict your next message and show it as ghost text in the empty composer; {tab} or {right} inserts it without sending. Extra usage: every completed turn sends one more billed request over the whole conversation (counted in /stats)"
    },
    "composer.predictionAlternatives": {
      "sourceHash": "aa2c3f1104c98088abeb4613aece64a993cfddd59e73a5f28b733432f9a0561b",
      "label": "多个预测候选",
      "description": "最多请求四个不同的预测候选，而非一个，按可能性从高到低排列。虚影文字显示首个与你的草稿匹配的候选；插入一个后，再按 {tab} 可选择另一个。同一次请求会多返回一些输出 token",
      "descriptionSource": "Ask for up to four distinct predictions instead of one, most likely first. The ghost text shows the first one your draft matches; after inserting one, press {tab} again to pick another. The same single request returns a few more output tokens"
    },
    "spelling.autocorrect": {
      "sourceHash": "4a5b6e53dd344a0b69d7a078e42dd7023a91562c2f08d28110930e293d40ba38",
      "label": "自动更正（macOS）",
      "description": "单词输入完成后，应用 macOS 置信度较高的拼写更正"
    },
    "emojiAutocomplete": {
      "sourceHash": "fe869f506add710637b1bea037a9e66da774a535fcc78fdd45d365d97b08519d",
      "label": "Emoji 自动补全",
      "description": "根据 `:name:` 短代码建议 emoji，并展开 `:D` 或 `:-)` 等文本表情"
    },
    "paste.largeMenuThreshold": {
      "sourceHash": "e6f1bda82ade6a4cfd4a90d211ca79d319841dc3a26160c6dd0f709fdcf49563",
      "label": "大段粘贴菜单",
      "description": "当粘贴内容达到此行数时，提供菜单，可将其放入代码块、XML 标签或保存到文件。设为 0 会禁用此菜单（大段粘贴仍会折叠为粘贴标签）",
      "options": {
        "0": {
          "label": "关闭"
        },
        "100": {
          "label": "100 行"
        },
        "250": {
          "label": "250 行"
        },
        "500": {
          "label": "500 行"
        },
        "1000": {
          "label": "1000 行"
        }
      }
    },
    "startup.quiet": {
      "sourceHash": "0f74f904bc6ca53314b6f45fbb6279cd26083a0bbd7dacc3c4c4be37141b5b2d",
      "label": "静默启动",
      "description": "跳过欢迎屏幕和启动状态消息"
    },
    "startup.modelScopeNotice": {
      "sourceHash": "a377bf475d3affe9acf4ff28c0146aa28bfa0facd3a6ddba1d5604dfbf30f8a0",
      "label": "模型范围提示",
      "description": "若 `--models` 或 `enabledModels` 限定了模型范围，启动时列出 Ctrl+P 可轮换的模型。静默启动仍会隐藏此提示"
    },
    "startup.showSplash": {
      "sourceHash": "e70326a90439782fe3f934b3b08e30dccd126cccabf4b232351624aeb06047fb",
      "label": "显示启动动画",
      "description": "正常交互式启动时显示完整的设置动画，无需重新运行设置。静默启动，或动态效果设为“减少”或“无”时，仍会隐藏动画"
    },
    "startup.setupWizard": {
      "sourceHash": "97226b14ea64fdd2ce3c2f937d2162e40e015b39347f675fb4fc34706eea39c8",
      "label": "设置向导",
      "description": "每个设置版本仅显示一次新添加的引导步骤"
    },
    "startup.checkUpdate": {
      "sourceHash": "20e1bee637e83b57145c9599beaf5984ac8c7ba6afbb4fe8f84935e50bf585b5",
      "label": "检查更新",
      "description": "启动时检查 omp 更新"
    },
    "update.channel": {
      "sourceHash": "b8089a847c4655149744116e2744d1b3f582bea246d5b379f010efee9ebf02d7",
      "label": "更新通道",
      "description": "omp update 和启动更新检查所使用的更新通道",
      "options": {
        "stable": {
          "label": "稳定版"
        },
        "canary": {
          "label": "Canary"
        }
      }
    },
    "marketplace.autoUpdate": {
      "sourceHash": "f2d619eaecc2713ff1f3b70e322191862cece14d8ec774fd53eda06ad1de4861",
      "label": "Marketplace 自动更新",
      "description": "启动时检查插件更新",
      "options": {
        "off": {
          "label": "关闭",
          "description": "不检查插件更新"
        },
        "notify": {
          "label": "通知",
          "description": "启动时检查，并在有可用更新时通知"
        },
        "auto": {
          "label": "自动",
          "description": "启动时检查并自动安装更新"
        }
      }
    },
    "startup.changelogMode": {
      "sourceHash": "88b9b6abe641c14f09265e0cabc38d6045f530ae458d3365cd5802921dcb254d",
      "label": "启动时更新日志",
      "description": "选择更新说明最初显示摘要、完整详情还是保持隐藏",
      "options": {
        "summary": {
          "label": "摘要",
          "description": "显示发布和变更数量，并提示使用 /changelog"
        },
        "expanded": {
          "label": "展开",
          "description": "完整显示最近的发布说明"
        },
        "hidden": {
          "label": "隐藏",
          "description": "启动时不显示发布说明"
        }
      }
    },
    "magicKeywords.enabled": {
      "sourceHash": "9ed7e192c3166d5aa5e9f82be279b080d832167b536ee9dd525987c6adade592",
      "label": "魔法关键词",
      "description": "为单独使用的 `ultrathink`、`chillax`、`orchestrate`、`workflowz`、`jevify` 关键词启用隐藏提示"
    },
    "magicKeywords.ultrathink": {
      "sourceHash": "051af7cad7887495172556e13ba4c799c5076cb3788219af399bd1d485699a45",
      "label": "Ultrathink 关键词",
      "description": "允许单独使用的 ultrathink 请求最大程度的自动思考，并附加其隐藏提示"
    },
    "magicKeywords.orchestrate": {
      "sourceHash": "68c202d555f9c46af61efbae142258cf1d9021e3a6d94c5539e8c673d6412132",
      "label": "Orchestrate 关键词",
      "description": "允许单独出现的 orchestrate 附加其隐藏的多智能体编排说明"
    },
    "magicKeywords.workflow": {
      "sourceHash": "af2c75c349b2a979fa04ccb6d3567bc54a2afe58e2b56d53a11f8d9fab329578",
      "label": "Workflow 关键词",
      "description": "允许单独出现的 workflowz 附加其隐藏的 eval 工作流说明"
    },
    "completion.notify": {
      "sourceHash": "ddc2fdcad9b217fa5212ec9de179214118c54cb2109a53bbfcb9ee5cfb5a3650",
      "label": "完成通知",
      "description": "Agent 完成一轮或计划已就绪可供审批时发出通知"
    },
    "error.notify": {
      "sourceHash": "cb1fb099696ec586436217b93e7a988d4dcb5edacdc384bfa2b146381ea4c6c6",
      "label": "错误通知",
      "description": "当智能体因错误而停止时通知"
    },
    "ask.timeout": {
      "sourceHash": "fb87367040e8448530267967ea829cea67c3369a9ce7cd2bf1d9a4e13f5c8478",
      "label": "Ask 超时",
      "description": "达到此秒数后提交 ask 表单的当前值（即预选答案；0 表示禁用）。也用于限制 cfg:// 审批提示的等待时间；审批未获回答时拒绝写入，而不是自动提交",
      "options": {
        "0": {
          "label": "已禁用"
        },
        "15": {
          "label": "15 秒"
        },
        "30": {
          "label": "30 秒"
        },
        "60": {
          "label": "60 秒"
        },
        "120": {
          "label": "120 秒"
        }
      }
    },
    "ask.notify": {
      "sourceHash": "94705b07d84277f0eaa1cfcb0fc129121a18fb1f4c7c6bbfefdf9675e405f99b",
      "label": "Ask 通知",
      "description": "当 ask 工具正在等待输入时通知"
    },
    "recap.enabled": {
      "sourceHash": "410f35d7ed07912876381f1ba5b01181dcb0ca67a3bf60dda31430bd432657ff",
      "label": "空闲回顾",
      "description": "终端空闲后，生成简短的 LLM 当前进展回顾"
    },
    "recap.idleSeconds": {
      "sourceHash": "437446fada1b1da2f63a3786d5b06ae457e791a8a3e9e67bd98788f0041ae234",
      "label": "空闲回顾延迟",
      "description": "空闲后等待多少秒再显示回顾",
      "options": {
        "60": {
          "label": "1 分钟"
        },
        "120": {
          "label": "2 分钟"
        },
        "240": {
          "label": "4 分钟"
        },
        "300": {
          "label": "5 分钟"
        },
        "600": {
          "label": "10 分钟"
        }
      }
    },
    "collab.relayUrl": {
      "sourceHash": "507a42e5c9e5eac78f0c1c7c7646cc8b6800eb8fe15b74eeb26f29e494f9fc5e",
      "label": "中继 URL",
      "description": "供 /collab 使用的中继（wss://host[:port]）"
    },
    "collab.webUrl": {
      "sourceHash": "980521f1b36be66020340fd9556802c492b7358a4431e6603cc7d8477c307891",
      "label": "Web UI URL",
      "description": "供 /collab 链接使用的浏览器 UI；留空时根据 collab.relayUrl 推导；显式使用 http:// 时仅限 localhost"
    },
    "collab.displayName": {
      "sourceHash": "89bef2a68721bdbe666342761933437f53783af7950ebe5ebccef2fe1f2f67b5",
      "label": "显示名称",
      "description": "向其他协作参与者显示的名称（默认：OS 用户名）"
    },
    "share.serverUrl": {
      "sourceHash": "2d5f4e2bac845ccb18e1cb811a71374a43cdd2cd15255db755b64340f45042b3",
      "label": "分享服务器",
      "description": "供 /share 使用的分享查看器和上传服务基础地址（加密 blob 上传 + 查看器；链接格式为 <base>/<id>#<key>）"
    },
    "share.store": {
      "sourceHash": "2fc43994b5468ec8c470be7f757c38d330050c4914336d6395ef5ac98609ef4f",
      "label": "分享存储",
      "description": "/share 上传加密会话 blob 的位置",
      "options": {
        "blob": {
          "label": "加密 Blob",
          "description": "上传到分享服务器（无需 GitHub 账号；可避免 Gist API 速率限制）"
        },
        "gist": {
          "label": "GitHub Gist",
          "description": "推送到不公开列出的 Gist（需要已认证的 gh）；失败时回退到分享服务器"
        }
      }
    },
    "share.redactSecrets": {
      "sourceHash": "bf717b2155efc6c002c903822ef99b012b371981c7ad93ad75803e166ae7cb43",
      "label": "分享机密信息脱敏",
      "description": "上传前对 /share 快照运行机密信息混淆器（使用 secrets.* 配置）"
    },
    "stt.enabled": {
      "sourceHash": "b9b82ee7366a472506048171907ab19ff8464381707ebbdd0c2d3a9a673acc4d",
      "label": "语音转文本",
      "description": "启用通过麦克风进行语音转文本输入"
    },
    "stt.submitTrigger": {
      "sourceHash": "f2fb4135bcfb40707ba420acb23431bc4f94da1f0fb66a56e9f6a3fb61a71912",
      "label": "语音转文本提交触发方式",
      "description": "选择语音听写何时自动提交：从不、松开时（至少 2 个单词）、松开时且句子完整，或当我说 Submit 时",
      "options": {
        "never": {
          "label": "从不",
          "description": "绝不自动提交；插入听写内容并停留在编辑器中"
        },
        "release": {
          "label": "松开时",
          "description": "若话语包含至少 2 个单词，则在松开时提交，以避免意外发送"
        },
        "release-complete": {
          "label": "松开时且句子完整",
          "description": "若话语以句末标点（.、?、! 等）结尾，则在松开时提交"
        },
        "say-submit": {
          "label": "当我说 Submit 时",
          "description": "若话语末尾的单词包含“submit”，则提交（提交前移除该单词）"
        }
      }
    },
    "contextPromotion.enabled": {
      "sourceHash": "dae2705bbc87172199eb650e1553585a8f9dc210b20ebf1138e6748a0ff1e4df",
      "label": "自动升级上下文",
      "description": "上下文溢出时切换到模型的 contextPromotionTarget，而不是进行压缩。重试回退时的模型切换由“重试模型回退”控制"
    },
    "extendedContext": {
      "sourceHash": "871bf725950ada3db805571e5a2f509029a0946896dde3a2fd13bc02ca4fd53e",
      "label": "扩展上下文",
      "description": "在支持的模型上使用更大的上下文窗口，可能按更高价格计费；关闭后使用默认窗口或标准定价窗口"
    },
    "compaction.enabled": {
      "sourceHash": "4ac5ffc1935d44f855f3dafe2451e8b3fab68feda0bdb05960fe6194239e8b71",
      "label": "自动压缩",
      "description": "上下文过大时自动进行压缩"
    },
    "compaction.midTurnEnabled": {
      "sourceHash": "a04902e65ad02a62589daa613d4e1e2c0bf1bf9149e904aeabffda54d9bffc35",
      "label": "轮次中压缩",
      "description": "在轮次中安全的工具循环边界处、发起下一次提供商请求前检查阈值；子代理始终检查，因为其整个任务都在一个轮次内完成"
    },
    "compaction.methodOrder": {
      "sourceHash": "ac389e8c2f3d75fbbc5271672eac16cde63d7bcffe952a94dd00bb3297a6a58a",
      "label": "压缩方法顺序",
      "description": "自动维护上下文时首选的回退顺序；方法不可用或失败时会转到下一个选项",
      "options": {
        "remote": {
          "label": "服务器压缩",
          "description": "当前路由支持时，使用提供商原生的服务器压缩（OpenAI Responses compact、Anthropic compaction beta，包括 Bedrock 上的支持）"
        },
        "snapcompact": {
          "label": "Snapcompact",
          "description": "将历史记录存档为高密度位图图像，供当前视觉模型读回；无需 LLM 调用"
        },
        "handoff": {
          "label": "Handoff",
          "description": "生成 Handoff 文档，并以其作为压缩摘要继续"
        },
        "spotlight": {
          "label": "Spotlight",
          "description": "用 Spotlight 按后续查询对对话上下文排序，并逐步裁剪至预算范围内"
        },
        "smolscan": {
          "label": "Smolscan",
          "description": "让 @smol 模型扫描轮次索引，原样标记关键轮次，并生成有据可查的摘要"
        },
        "soft": {
          "label": "软压缩",
          "description": "不使用服务器压缩，通过压缩模型就地生成摘要"
        },
        "shake": {
          "label": "Shake",
          "description": "无需 LLM 调用，逐步就地压缩并省略可恢复的大体量内容"
        }
      }
    },
    "compaction.thresholdPercent": {
      "sourceHash": "ac34bbd1540a8d2e55026fc02ace0d3eb157b9fd6e00d81f93ff83e9b9a901fc",
      "label": "压缩阈值",
      "description": "上下文维护的百分比阈值；设为默认可使用旧版基于预留量的行为",
      "options": {
        "10": {
          "label": "10%",
          "description": "极早执行维护"
        },
        "20": {
          "label": "20%",
          "description": "很早执行维护"
        },
        "30": {
          "label": "30%",
          "description": "较早执行维护"
        },
        "40": {
          "label": "40%",
          "description": "适度提前执行维护"
        },
        "50": {
          "label": "50%",
          "description": "中点"
        },
        "60": {
          "label": "60%",
          "description": "上下文用量适中"
        },
        "70": {
          "label": "70%",
          "description": "均衡"
        },
        "75": {
          "label": "75%",
          "description": "略激进"
        },
        "80": {
          "label": "80%",
          "description": "常用阈值"
        },
        "85": {
          "label": "85%",
          "description": "激进的上下文用量"
        },
        "90": {
          "label": "90%",
          "description": "非常激进"
        },
        "95": {
          "label": "95%",
          "description": "接近上下文限制"
        },
        "default": {
          "label": "默认",
          "description": "上下文窗口减去预留量，最多 690K token"
        }
      }
    },
    "compaction.thresholdTokens": {
      "sourceHash": "bda8820a3ecfeebba826c104afb1d736c0ad747430e5ff6daab74305426e1dd2",
      "label": "压缩 token 限制",
      "description": "用于上下文维护的固定 token 限制；设置后会覆盖百分比阈值",
      "options": {
        "25000": {
          "label": "25K token",
          "description": "200K 窗口的八分之一"
        },
        "50000": {
          "label": "50K token",
          "description": "200K 窗口的四分之一"
        },
        "100000": {
          "label": "100K token",
          "description": "200K 窗口的一半"
        },
        "150000": {
          "label": "150K token",
          "description": "200K 窗口的四分之三"
        },
        "200000": {
          "label": "200K token",
          "description": "完整的标准上下文窗口"
        },
        "300000": {
          "label": "300K token",
          "description": "大型上下文窗口"
        },
        "500000": {
          "label": "500K token",
          "description": "超大型上下文窗口"
        },
        "default": {
          "label": "默认",
          "description": "使用基于百分比的阈值"
        }
      }
    },
    "compaction.handoffSaveToDisk": {
      "sourceHash": "9f1c8938aa9a600a5f6f77ff018bae333e5dea1c2b3d5ac82f4973fa479e6525",
      "label": "保存 Handoff 文档",
      "description": "为自动 Handoff 流程将生成的 Handoff 文档保存为 markdown 文件"
    },
    "compaction.handoffTimeoutSeconds": {
      "sourceHash": "09b3146e86898290319c490bdbd8fe50f54eba1fdd35551914f3876b1076e348",
      "label": "Handoff 超时",
      "description": "生成 Handoff 文档可用的秒数。超时后生成失败，自动压缩会尝试下一种方法。0 表示不限时",
      "options": {
        "0": { "label": "关闭", "description": "不限时" },
        "300": { "label": "5 分钟" },
        "600": { "label": "10 分钟" },
        "1800": { "label": "30 分钟" }
      }
    },
    "compaction.remoteStreamingV2Enabled": {
      "sourceHash": "fe385a6e54c98867b1e5c86ae621317034f0dbd670002b0fc8abddb8d37f19de",
      "label": "远程压缩 V2",
      "description": "对兼容的远程压缩模型使用 Responses 流式压缩"
    },
    "compaction.asyncEnabled": {
      "sourceHash": "762cbf1dbe2b43236a49a534cc1af1dfd3f4b7200721ba488a92cf51ae314014",
      "label": "异步压缩",
      "description": "当上下文接近压缩阈值时预先在后台生成摘要，并在越过阈值时拼接已就绪的结果"
    },
    "compaction.idleEnabled": {
      "sourceHash": "8639f670977281dbbf6c46848abf96ab3bf2ea7716a955f075079ad5fb31148b",
      "label": "空闲时压缩",
      "description": "空闲超过阈值时压缩上下文（依赖热前缀的方法按空闲计时器执行；不依赖热前缀的方法在冷恢复时执行）"
    },
    "compaction.idleThresholdTokens": {
      "sourceHash": "488090994647fb17425d5c4a14f8dc357d43e422761f75f9b2266fb16ff3c72d",
      "label": "空闲压缩阈值",
      "description": "触发空闲压缩的 token 数下限",
      "options": {
        "100000": {
          "label": "100K token"
        },
        "200000": {
          "label": "200K token"
        },
        "300000": {
          "label": "300K token"
        },
        "400000": {
          "label": "400K token"
        },
        "500000": {
          "label": "500K token"
        },
        "600000": {
          "label": "600K token"
        },
        "700000": {
          "label": "700K token"
        },
        "800000": {
          "label": "800K token"
        },
        "900000": {
          "label": "900K token"
        }
      }
    },
    "compaction.idleTimeoutSeconds": {
      "sourceHash": "217ce7e1ff22e70fb1544e875584d05ea031debe3cb47697732705aa32c36e69",
      "label": "空闲压缩延迟",
      "description": "空闲后等待多少秒再进行压缩；使用 1 小时提示词缓存时，改为在缓存即将过期前压缩",
      "options": {
        "60": {
          "label": "1 分钟"
        },
        "120": {
          "label": "2 分钟"
        },
        "300": {
          "label": "5 分钟"
        },
        "600": {
          "label": "10 分钟"
        },
        "1800": {
          "label": "30 分钟"
        },
        "3600": {
          "label": "1 小时"
        }
      }
    },
    "compaction.supersedeReads": {
      "sourceHash": "e02a63446bbb5324152d69e38184842ad6c8175659dd5bb083288805c89e93a6",
      "label": "替换过期读取结果",
      "description": "再次读取同一文件时，裁剪较早的读取结果（感知缓存，每轮运行）"
    },
    "compaction.dropUseless": {
      "sourceHash": "c5ae5e6d542ea484519f6659e9f2e81d26ca648022a09ed603ff769e7876714e",
      "label": "省略无用结果",
      "description": "已使用后，裁剪被标记为对上下文无用的工具结果（无匹配、等待超时；感知缓存）"
    },
    "snapcompact.systemPrompt": {
      "sourceHash": "aa5fb0b317229dea9533b4323f1ed3b47eb0b7e7eb2fccb23f6ab80d70d7ac6b",
      "label": "Snapcompact 系统提示词",
      "description": "实验性功能：将选定的系统提示词文本渲染为高密度 PNG 图像并附加到首条用户消息（仅限视觉模型）；可节省 token，但被图像化的文本将失去提示词缓存",
      "options": {
        "none": {
          "label": "无",
          "description": "将系统提示词保留为文本"
        },
        "agents-md": {
          "label": "AGENTS.md",
          "description": "仅在可节省 token 时，将已加载的上下文文件指令转为图像"
        },
        "all": {
          "label": "全部",
          "description": "仅在可节省 token 时，将完整系统提示词转为图像"
        }
      }
    },
    "snapcompact.toolResults": {
      "sourceHash": "d3f040ce4321e0fc8002e7f144b6181a1fc4db04b138dc17f0b52fe9640d2e4e",
      "label": "Snapcompact 工具结果",
      "description": "实验性功能：将较大的工具结果（包括最新一条）渲染为高密度 PNG 图像而非文本（仅限视觉模型）。可减少累积的搜索和命令输出所占用的 token；读取结果仍保留文本，除非已知该模型能根据图像精确编辑",
    },
    "tools.format": {
      "sourceHash": "e9fbb3f0e902e4d0e0568947251244fb69bd53f8ec90d24e0ea65e55d8ddae90",
      "label": "工具调用模式",
      "description": "控制向模型提供工具的方式。自动模式使用提供商原生工具调用，除非所选模型被标记为不支持，此时回退到由 OMP 实现的 GLM 工具调用格式。原生模式强制使用提供商原生工具；其他值强制使用对应的 OMP 工具调用格式",
      "options": {
        "auto": {
          "label": "自动",
          "description": "使用原生工具调用，除非已知模型不支持"
        },
        "native": {
          "label": "原生",
          "description": "使用提供商原生工具调用"
        },
        "glm": {
          "label": "GLM",
          "description": "使用 GLM 风格的带内工具调用"
        },
        "hermes": {
          "label": "Hermes",
          "description": "使用 Hermes 风格的带内工具调用"
        },
        "kimi": {
          "label": "Kimi",
          "description": "使用 Kimi 风格的带内工具调用"
        },
        "xml": {
          "label": "XML",
          "description": "使用通用 XML 带内工具调用"
        },
        "anthropic": {
          "label": "Anthropic",
          "description": "使用 Anthropic 风格的带内工具调用"
        },
        "deepseek": {
          "label": "DeepSeek",
          "description": "使用 DeepSeek 风格的带内工具调用"
        },
        "harmony": {
          "label": "Harmony",
          "description": "使用 Harmony 风格的带内工具调用"
        },
        "qwen3": {
          "label": "Qwen3",
          "description": "使用由 OMP 实现的 Qwen3 工具调用格式"
        },
        "gemini": {
          "label": "Gemini",
          "description": "使用由 OMP 实现的 Gemini 工具调用格式"
        },
        "gemma": {
          "label": "Gemma",
          "description": "使用由 OMP 实现的 Gemma 工具调用格式"
        },
        "minimax": {
          "label": "MiniMax",
          "description": "使用由 OMP 实现的 MiniMax 工具调用格式"
        }
      }
    },
    "snapcompact.shape": {
      "sourceHash": "080c83c41200084bc5f7a34dfdb199598473f9748ed06db46995877482f7037b",
      "label": "Snapcompact 帧布局",
      "description": "压缩存档与内联图像使用的网格布局。自动模式选择针对当前模型调优的布局。生成图像需要安装一种能覆盖待渲染文本的字体",
      "options": {
        "auto": {
          "label": "自动",
          "description": "选择针对当前模型调优的形状，无法匹配时回退到其提供商系列"
        },
        "8x8r-bw": {
          "label": "8x8 重复，黑色",
          "description": "方形字格，黑色墨迹，每行在浅色高亮带上重复一次"
        },
        "8x8r-sent": {
          "label": "8x8 重复，句子色调",
          "description": "重复网格，墨色在句子边界按六种色调循环"
        },
        "8x8u-bw": {
          "label": "8x8，黑色",
          "description": "方形字格，每行仅打印一次，黑色墨迹"
        },
        "8x8u-sent": {
          "label": "8x8，句子色调",
          "description": "方形字格，墨色按句变色"
        },
        "6x6u-bw": {
          "label": "6x6 高密度，黑色",
          "description": "密集的 6x6 字格，每帧可容纳更多字符，使用黑色墨迹"
        },
        "6x6u-sent": {
          "label": "6x6 高密度，句子色调",
          "description": "最密字格，墨色按句变色"
        },
        "5x8-bw": {
          "label": "5x8 旧版，黑色",
          "description": "2576px 帧上的原版 5x8 网格，使用黑色墨迹"
        },
        "5x8-sent": {
          "label": "5x8 旧版，句子色调",
          "description": "Snapcompact 的原始形状（形状表出现前的会话使用此形状渲染）"
        },
        "6x12-dim": {
          "label": "6x12，弱化停用词",
          "description": "6x12 字格，黑色墨迹，功能词以灰色弱化显示"
        },
        "8x13-bw": {
          "label": "8x13，黑色",
          "description": "8x13 字格，黑色墨迹"
        },
        "8on16-bw": {
          "label": "8x16，黑色",
          "description": "8x16 字格，增大行距，使用黑色墨迹"
        },
        "8on22-bw": {
          "label": "8x22，增大行距，黑色",
          "description": "8x22 字格，增大行距以免各行拥挤，OpenAI/Google 的默认值"
        },
        "11on16-bw": {
          "label": "11x16，增大字间距，黑色",
          "description": "11x16 字格，增加字符间距，Anthropic 的默认值"
        },
        "cjk16-bw": {
          "label": "CJK 16x22，黑色",
          "description": "16px 宽的字格，增大行距，每个宽字符占一格"
        },
        "doc-8on16-bw": {
          "label": "Doc 8on16，黑色",
          "description": "两栏自动按词换行的布局，使用 8x16 字格和黑色墨迹"
        },
        "doc-8on16-sent": {
          "label": "Doc 8on16，句子色调",
          "description": "两栏文档版式，墨色按句变色"
        },
        "doc-8on16-sent-dim": {
          "label": "Doc 8on16，句子色调 + 弱化停用词",
          "description": "两栏文档版式，墨色按句变色，功能词以灰色弱化显示"
        }
      }
    },
    "branchSummary.enabled": {
      "sourceHash": "7d4872335881da0529029e4463ee7e822e829fbeb14b45b4163c412641627c2e",
      "label": "分支摘要",
      "description": "离开分支时提示生成摘要"
    },
    "memory.backend": {
      "sourceHash": "ad3a03ccc4288854806fc03aedfde6090f15626d0cbda4e6b6037ecc7dbae794",
      "label": "记忆后端",
      "description": "关闭，或使用本地摘要流程、Mnemopi SQLite、Hindsight 远程记忆或 Sharpshooter",
      "options": {
        "off": {
          "label": "关闭",
          "description": "不运行任何记忆子系统"
        },
        "local": {
          "label": "本地",
          "description": "本地执行轨迹摘要流程（`memory_summary.md`）"
        },
        "hindsight": {
          "label": "Hindsight",
          "description": "Vectorize Hindsight 远程记忆服务"
        },
        "mnemopi": {
          "label": "Mnemopi",
          "description": "本地 SQLite 召回与存储后端，可选用嵌入向量"
        },
        "sharpshooter": {
          "label": "Sharpshooter",
          "description": "遇到任务阻力时触发的项目决策文件（架构、产品、风格），在后台整合"
        }
      }
    },
    "autolearn.enabled": {
      "sourceHash": "44c29b283026260e8d1cef589c74fa18d98d60f15406efc4d4787adda43fce94",
      "label": "自动学习（实验性）",
      "description": "智能体停止后，提示其将经验写入记忆，并创建或增强相互隔离的托管技能"
    },
    "autolearn.autoContinue": {
      "sourceHash": "80235bbc373ec9cfac66d9faa79579dd73cbfc531f8c7c843c9003a09608e129",
      "label": "停止时自动运行捕获",
      "description": "开启时，在停止时自动运行一轮私有捕获（会额外使用 token）；关闭时，仅保留常驻的自动学习指导"
    },
    "mnemopi.dbPath": {
      "sourceHash": "372f9b3fad7d4aa4d11c3a190e84bacebfcae831177cefd09df24859ff01d600",
      "label": "Mnemopi DB 路径",
      "description": "可选的 SQLite DB 路径，开头的 ~ 表示用户主目录；默认为智能体记忆目录"
    },
    "mnemopi.bank": {
      "sourceHash": "1512e129c6007ed86b1f07ed6fa676303a57f7b09ff6bb48257a9c3b119298c7",
      "label": "Mnemopi 记忆库",
      "description": "可选的共享记忆库基础名称；按项目模式会据此派生项目本地记忆库"
    },
    "mnemopi.scoping": {
      "sourceHash": "5d00cd40504424430a0ce6b5ae3eeb743ee8cc018e4016028a2b8298912e1f6a",
      "label": "Mnemopi 作用域",
      "description": "global = 单个共享记忆库；per-project = 每个 cwd 使用隔离的记忆库；per-project-tagged = 写入项目本地记忆库，同时可见全局召回结果",
      "options": {
        "global": {
          "label": "全局",
          "description": "所有项目共用一个 Mnemopi 记忆库"
        },
        "per-project": {
          "label": "按项目",
          "description": "每个 cwd 基名对应一个项目本地 Mnemopi 记忆库"
        },
        "per-project-tagged": {
          "label": "按项目（带标签）",
          "description": "写入项目本地记忆库，但合并项目和共享记忆库的召回结果"
        }
      }
    },
    "mnemopi.embeddingVariant": {
      "sourceHash": "4a260ee0ceae2308b6f68ed442fa856f0ee9ef281b28570ea2b5211ca5e271ec",
      "label": "嵌入变体",
      "description": "本地嵌入模型系列；en = 更强的英语模型；multilingual = 跨语言模型。更改后，下次启动时会重建现有记忆的嵌入",
      "options": {
        "en": {
          "label": "英语（bge-base-en-v1.5）",
          "description": "BAAI/bge-base-en-v1.5（768d），仅限英语"
        },
        "multilingual": {
          "label": "多语言（multilingual-e5-large）",
          "description": "intfloat/multilingual-e5-large（1024d），支持跨语言召回"
        }
      }
    },
    "mnemopi.autoRecall": {
      "sourceHash": "0df3434f3c1666a6095cf1a216b2b7854dc80e785881de2291be6344ff896278",
      "label": "Mnemopi 自动召回",
      "description": "在每次会话的第一轮中召回本地记忆"
    },
    "mnemopi.recallRelevance": {
      "sourceHash": "d178c8e0d6fe3912888155f0a9da4d14dbacaf679b3be39b8ab4b0b9cd9fb2ac",
      "label": "Mnemopi 召回相关性",
      "description": "在注入每条自动召回的记忆前，询问 judge 模型角色该记忆是否与当前任务相关",
      "options": {
        "auto": {
          "label": "自动",
          "description": "仅在有原生 judge 后端时过滤；否则注入全部召回记忆"
        },
        "on": {
          "label": "开启",
          "description": "使用 judge 角色解析到的任意模型过滤；设备端 judge 可能只来得及判断部分记忆"
        },
        "off": {
          "label": "关闭",
          "description": "从不过滤；注入全部召回记忆"
        }
      }
    },
    "mnemopi.autoRetain": {
      "sourceHash": "9a6a8a65929c72005582bffbb401cb1e3ab3b16db71a34f415e4753d88abe9bb",
      "label": "Mnemopi 自动保留",
      "description": "将已完成的对话轮次保留到本地 Mnemopi 记忆中"
    },
    "mnemopi.polyphonicRecall": {
      "sourceHash": "8ac38b0da889747adc40a8a366a63467e8ac068724ed1516bdf4b801f3b1b6ad",
      "label": "Mnemopi 多路召回",
      "description": "融合图谱、事实、向量和时间维度的召回，让关联记忆无需关键词匹配也能呈现"
    },
    "mnemopi.enhancedRecall": {
      "sourceHash": "7ac3d3e453675f88dc8344a713b187a96a686301ac46c3d96ae25e4a76564d70",
      "label": "Mnemopi 增强召回",
      "description": "缓存选项完全相同的重复或相似查询的召回结果；任何记忆写入都会清空缓存"
    },
    "mnemopi.proactiveLinking": {
      "sourceHash": "7032d04806166d2ad7926f40688a2ca0a66cd76c76250a6bb398310d09e85934",
      "label": "Mnemopi 主动链接",
      "description": "在存储新记忆时将其写入情景图，并与相关实体和记忆建立链接"
    },
    "mnemopi.noEmbeddings": {
      "sourceHash": "5f6fa8b2ea8015e6e2d6c5b8c7e538caab0f7d6c213ddc0b66146d32be5cf0fe",
      "label": "Mnemopi 禁用嵌入",
      "description": "强制使用确定性的仅 FTS 召回，而不是向量嵌入"
    },
    "mnemopi.embeddingModel": {
      "sourceHash": "27de29dec508c2b10d7f45c9800eff86a9f9444993080e64a7281175c0314194",
      "label": "Mnemopi 嵌入模型",
      "description": "高级：显式指定覆盖变体的嵌入模型 ID；留空则使用 mnemopi.embeddingVariant"
    },
    "mnemopi.embeddingApiUrl": {
      "sourceHash": "c057e9a742d208adf90545260b7ab2c5dce46cdb8359260e47262ab06ac936a8",
      "label": "Mnemopi 嵌入 API URL",
      "description": "传递给 Mnemopi 的可选 OpenAI 兼容嵌入端点"
    },
    "mnemopi.embeddingApiKey": {
      "sourceHash": "537b5f568cfcc08b610269aa61de82414f3df1f7383049b0b8455aab0e0b431c",
      "label": "Mnemopi 嵌入 API 密钥",
      "description": "传递给 Mnemopi 的可选嵌入 API 密钥"
    },
    "mnemopi.embeddingQueryPrefix": {
      "sourceHash": "85b0d67f0f234fe3ce19e71ba42005fb254684a787d3c818a8c32f183e760df7",
      "label": "Mnemopi 嵌入查询前缀",
      "description": "生成嵌入前添加到召回查询开头的文本，适用于指令微调嵌入模型（Qwen3-Embedding、E5）；已存储的记忆按原样嵌入"
    },
    "mnemopi.embeddingInputType": {
      "sourceHash": "e638de7d08c5a4bed40b57f7d28f0d37e36162d83ba08fb590def30f29a7c99e",
      "label": "Mnemopi 嵌入输入类型",
      "description": "随嵌入 API 请求发送 input_type（召回时为 query，存储记忆时为 passage）；NVIDIA NIM 非对称嵌入模型要求此参数"
    },
    "mnemopi.llmMode": {
      "sourceHash": "a7881b58ad11ab1c69d44f1a977ded32413d3d4e85cc1e4313987664d2380e52",
      "label": "Mnemopi LLM 模式",
      "description": "可停用 LLM、使用在线模型（依次尝试 /models 中的 MEMORY 角色、TINY、@smol），或使用远程 OpenAI 兼容端点",
      "options": {
        "none": {
          "label": "无",
          "description": "禁用由 LLM 支持的 Mnemopi 提取"
        },
        "smol": {
          "label": "在线（记忆角色）",
          "description": "使用在线模型，依次尝试 /models 中的 MEMORY 角色、TINY、@smol"
        },
        "remote": {
          "label": "远程",
          "description": "使用下方的 Mnemopi 远程 LLM 设置"
        }
      }
    },
    "mnemopi.llmBaseUrl": {
      "sourceHash": "18d588fa637b5b29905e28aeb754ec813fb4a559c54da827e26d06caf213d3c7",
      "label": "Mnemopi LLM 基础 URL",
      "description": "Mnemopi 远程模式使用的可选 OpenAI 兼容 LLM 端点"
    },
    "mnemopi.llmApiKey": {
      "sourceHash": "660594c0042ca6ec30a07cd832e80096199758c70a61b5c9b4b3ff4e378b219f",
      "label": "Mnemopi LLM API 密钥",
      "description": "Mnemopi 远程模式使用的可选 LLM API 密钥"
    },
    "mnemopi.llmModel": {
      "sourceHash": "0a280568c2650359f8e3ed0265a13e2a71c794703325e76d7d1faea0ee2200aa",
      "label": "Mnemopi LLM 模型",
      "description": "Mnemopi 远程模式使用的可选 LLM 模型名称"
    },
    "hindsight.apiUrl": {
      "sourceHash": "5816ddeabf77c367fbadbc99a5b4ff89e3331865f73561ee808bb7cb1071cd0e",
      "label": "Hindsight API URL",
      "description": "Hindsight 服务器 URL（Cloud 或自托管）"
    },
    "hindsight.apiToken": {
      "sourceHash": "a9b8694448f28acc44aca18cc30f40870981bb2b7e437a14b4af4220653438c5",
      "label": "Hindsight API Token",
      "description": "用于需要身份验证的 Hindsight 服务器的 Bearer token"
    },
    "hindsight.bankId": {
      "sourceHash": "43147be9beaec9ce4060f37daf2997b4bb41b067b6204a77c24fd2b7dd60ae48",
      "label": "Hindsight 记忆库 ID",
      "description": "记忆库标识符（默认：项目名称）"
    },
    "hindsight.scoping": {
      "sourceHash": "2690e006acd62eab1d13cba75693e24b59e677833e5e749c12f1e8ff36861b5f",
      "label": "Hindsight 作用域",
      "description": "global = 单个共享记忆库；per-project = 每个 cwd 使用隔离的记忆库；per-project-tagged = 使用项目标签的共享记忆库，召回时合并全局记忆和项目记忆",
      "options": {
        "global": {
          "label": "全局",
          "description": "一个共享记忆库——每个项目看到相同的记忆"
        },
        "per-project": {
          "label": "按项目",
          "description": "每个 cwd 基名对应一个隔离的记忆库——项目之间无法看到彼此的记忆"
        },
        "per-project-tagged": {
          "label": "按项目（带标签）",
          "description": "使用共享记忆库，保留的内容会标记为 project:<cwd>；召回时同时呈现项目记忆和无标签的全局记忆"
        }
      }
    },
    "hindsight.globalScope": {
      "sourceHash": "3c9f87dbcd8630a196def3bf5c030a696fe087209cb7ff7ff576214ce2748f04",
      "label": "Hindsight 全局作用域",
      "description": "允许 retain 和 learn 使用 scope: global，将记忆存储为不带项目标签的内容，让每个项目都能召回。需要使用 global 或 per-project-tagged 作用域"
    },
    "hindsight.autoRecall": {
      "sourceHash": "6b54f0c711423f19c901ffa695b923b612a2469e395139332243b2e72ce2d334",
      "label": "Hindsight 自动召回",
      "description": "在每个会话的首轮召回记忆"
    },
    "hindsight.autoRetain": {
      "sourceHash": "46c3626f1f3b163f111fcea3935477e3ad55cf6578d1bcb88f65a9f12584fe08",
      "label": "Hindsight 自动保留",
      "description": "每 N 轮以及会话边界时保留对话记录"
    },
    "hindsight.retainMode": {
      "sourceHash": "aeb4eb2520771fc63fcf924c4058dd2d2a09eedb70d530effe425c8d5db1bba9",
      "label": "Hindsight 保留模式",
      "description": "full-session = 每个会话更新插入一个文档，last-turn = 分块保留",
      "options": {
        "full-session": {
          "label": "完整会话",
          "description": "每个会话更新插入一个文档（推荐）"
        },
        "last-turn": {
          "label": "最后一轮",
          "description": "按轮次边界切分的分块保留"
        }
      }
    },
    "hindsight.mentalModelsEnabled": {
      "sourceHash": "f1f6fd04bbc4da8e0c18a28f22fae32e7bbadaa5320365e6d365a43cb04b4963",
      "label": "Hindsight 心智模型",
      "description": "启动时将精心整理的反思摘要（心智模型）读入开发者指令。加载记忆库中已有的模型，不会写入。若还需自动创建内置种子集，请与 hindsight.mentalModelAutoSeed 搭配使用"
    },
    "hindsight.mentalModelAutoSeed": {
      "sourceHash": "efc0e4731d5da6fdec92fd363f8f573feb86e55d777e9fe1b899f30bd0c193d6",
      "label": "Hindsight 心智模型自动播种",
      "description": "会话开始时，在记忆库中创建尚不存在的内置心智模型（project-conventions、project-decisions、user-preferences）"
    },
    "ttsr.enabled": {
      "sourceHash": "541808c1c2d9860be005b1f934332241102bfc8d4290394026323baa6c08be0a",
      "label": "TTSR",
      "description": "输出匹配规则模式时，在流式输出途中中断 agent（Time-Traveling Stream Rules）"
    },
    "ttsr.contextMode": {
      "sourceHash": "7ec08542ba7f6364b9d3cc270984701cb49e7b432a087aa8a55b1733f2151aef",
      "label": "TTSR 上下文模式",
      "description": "TTSR 触发时如何处理部分输出"
    },
    "ttsr.interruptMode": {
      "sourceHash": "291e616b89c17ab95a5e1eb6dbd568f82080e7271820726e471cd16d7d874cc4",
      "label": "TTSR 中断模式",
      "description": "何时在流式输出途中中断，何时在完成后注入警告",
      "options": {
        "always": {
          "label": "始终",
          "description": "在正文流和工具流中都中断"
        },
        "prose-only": {
          "label": "仅正文",
          "description": "仅在回复或思考匹配时中断"
        },
        "tool-only": {
          "label": "仅工具",
          "description": "仅在工具调用参数匹配时中断"
        },
        "never": {
          "label": "从不",
          "description": "绝不中断；完成后注入警告"
        }
      }
    },
    "ttsr.repeatMode": {
      "sourceHash": "d852ea694f60333eecf0decf22b3f2b45574ed0ecbce3a835a29e1a569684858",
      "label": "TTSR 重复模式",
      "description": "规则的重复方式：每个会话一次，或间隔一定数量的消息后重复"
    },
    "ttsr.repeatGap": {
      "sourceHash": "d6fc10d7f5f56abb34ea743bcd6d0897df953fe3a31c307ca93139e62745f5be",
      "label": "TTSR 重复间隔",
      "description": "规则再次触发前需间隔的消息数",
      "options": {
        "5": {
          "label": "5 条消息"
        },
        "10": {
          "label": "10 条消息"
        },
        "15": {
          "label": "15 条消息"
        },
        "20": {
          "label": "20 条消息"
        },
        "30": {
          "label": "30 条消息"
        }
      }
    },
    "ttsr.builtinRules": {
      "sourceHash": "4e96af65e610826bf10d5b4eaf3c3a388b6d96dfd6ef3f6e3d708d338e560e40",
      "label": "内置规则",
      "description": "加载 agent 随附的默认规则（可通过 ttsr.disabledRules 逐项覆盖）"
    },
    "ttsr.disabledRules": {
      "sourceHash": "5e7bfa671b845d9b22e305ac1722f4587d296e0c94919674b17a7d4fc0312369",
      "label": "禁用的规则",
      "description": "要完全忽略的规则名称（适用于随附的默认规则和你自己的规则）"
    },
    "edit.mode": {
      "sourceHash": "b6c4dc9482ed46a83ec53d5862cf5acc6bab82dbabcbe49b050de50d7a913374",
      "label": "编辑模式",
      "description": "选择编辑工具变体（sloppy、replace、patch、hashline 或 apply_patch）；magic 接收对修改的描述，再由快速模型写出实际改动；none 移除编辑工具，但保持 bash 启用"
    },
    "edit.magic.model": {
      "sourceHash": "6de8b927a695bd640de4b78031e5c452f501ac923daba6b438c2b6e4e8a357be",
      "label": "Magic 编辑模型",
      "description": "应用 magic 模式修改所用模型的选择器或角色别名（@slow）；留空时使用 smol 角色"
    },
    "edit.fuzzyMatch": {
      "sourceHash": "0dee6242ca065b3e60e27f1bff9ccf59a4e8fdb61ea4b3f9f3394124d118bd1a",
      "label": "模糊匹配",
      "description": "接受由空白差异导致的高置信度模糊匹配"
    },
    "edit.fuzzyThreshold": {
      "sourceHash": "03a26b54e3e01f5c7b77a15d202066e205098ea2fb8b01c832bf8a5fbc9c20b8",
      "label": "模糊匹配阈值",
      "description": "接受模糊匹配的相似度阈值（0-1）",
      "options": {
        "0.85": {
          "label": "0.85",
          "description": "宽松"
        },
        "0.90": {
          "label": "0.90",
          "description": "适中"
        },
        "0.95": {
          "label": "0.95",
          "description": "默认"
        },
        "0.98": {
          "label": "0.98",
          "description": "严格"
        }
      }
    },
    "edit.streamingAbort": {
      "sourceHash": "d52ea56320b25b748bb5dbcce4ecf91cccb866e20b1acc8ecee1a5d78eb4df09",
      "label": "预览失败时中止",
      "description": "补丁预览失败时中止流式编辑工具调用"
    },
    "edit.blockAutoGenerated": {
      "sourceHash": "76349d5a3618af7df9728d653e2300dfebd994ea89fc3de089e36c539afc857e",
      "label": "阻止编辑自动生成的文件",
      "description": "防止编辑疑似自动生成的文件（protoc、sqlc、swagger 等）"
    },
    "edit.enforceSeenLines": {
      "sourceHash": "5d82e3a4e7fd59e81cafcb000c76d0fb56c9812af68aa990838dc0985e29c6a9",
      "label": "强制已查看行防护",
      "description": "拒绝锚定在先前读取或搜索中从未完整显示的行上的编辑"
    },
    "edit.blackbox.enabled": {
      "sourceHash": "3e403d8658ae30cfd8f943be790653e9a16d93afd8ff7fe67fae8f3c56e80725",
      "label": "记录解析回归",
      "description": "编辑导致 AST 解析失败时，追加记录编辑前后的完整源代码"
    },
    "edit.autoRepair.enabled": {
      "sourceHash": "621fa98edfbf3f955e31b8f002900a418abf044e8c81d62bb8bd0d9825464cf8",
      "label": "自动修复解析回归",
      "description": "编辑破坏文件的 AST 解析时，请求 smol 模型修复受损区域（通过重新解析验证；失败则回退为警告）"
    },
    "readLineNumbers": {
      "sourceHash": "096db8072a2a6c6ffd0926fcfe1e20eef95b7f9fb2dd1e8786587609d27c4c51",
      "label": "行号",
      "description": "默认在读取工具的输出前添加行号"
    },
    "read.defaultLimit": {
      "sourceHash": "0df2d7a44e406a4f46dc390661cf0f7225d437c74d67389509c325b6580ac1b2",
      "label": "默认读取上限",
      "description": "agent 调用 read 时未指定上限所返回的默认行数",
      "options": {
        "200": {
          "label": "200 行"
        },
        "300": {
          "label": "300 行"
        },
        "500": {
          "label": "500 行"
        },
        "1000": {
          "label": "1000 行"
        },
        "5000": {
          "label": "5000 行"
        }
      }
    },
    "read.renderMarkdown": {
      "sourceHash": "e0a226390a4acfe7133f214394f5afcf2b5dfcd0ac8288c894b81332101daad6",
      "label": "Markdown 预览",
      "description": "将 Markdown 读取结果渲染为终端中格式化的 Markdown 预览，而非原始源文本"
    },
    "read.summarize.enabled": {
      "sourceHash": "4de7d4b6bd2573f30db6ec4cabb854b87a3cf4343506af155d9658d69210e1b0",
      "label": "读取摘要",
      "description": "调用 read 时未明确指定选择器，则返回代码结构摘要"
    },
    "read.summarize.prose": {
      "sourceHash": "4295060e163ad487650b54aec061c480cddfa87a685c447ab3c5c91517e3fbdc",
      "label": "文本摘要",
      "description": "读取 Markdown 和纯文本时返回结构摘要"
    },
    "read.summarize.minBodyLines": {
      "sourceHash": "58f6f70e234c3c9e2fffb2cb2b46437efb3257d2ea89a3afa4cba55603f33cf7",
      "label": "读取摘要代码体折叠阈值",
      "description": "读取摘要中，多行代码体或字面量达到多少行时才会被折叠"
    },
    "read.summarize.minCommentLines": {
      "sourceHash": "d9657d7b5dd2244951e3b7601b9fee350561926b8433ae5f14a78e277f6082eb",
      "label": "读取摘要注释行数",
      "description": "读取摘要折叠多行块注释前所需的最小长度"
    },
    "read.summarize.minTotalLines": {
      "sourceHash": "21293d63fabad824d849abea436d59f9f10e5e0c5359b8f065f480a72ed426a7",
      "label": "读取摘要最小文件行数",
      "description": "总行数少于此值的文件将按原文读取，而不生成结构摘要"
    },
    "read.summarize.unfoldUntil": {
      "sourceHash": "bac87ce6f53f8d9ae0a409b226ff89332f3a2993527db629c88456c905ed216f",
      "label": "读取摘要展开目标",
      "description": "按 BFS 展开可省略区段，直到摘要至少达到此可见行数。设为 0 时仅保留最外层省略"
    },
    "read.summarize.unfoldLimit": {
      "sourceHash": "f6aa06e344332fe0081fb0a09b5e81184bba57506badc5e04e8fe48ec478d8f9",
      "label": "读取摘要展开上限",
      "description": "按 BFS 展开时摘要大小的硬性上限。如果某次展开显示的行数会超过此值，则跳过该展开（该区段保持折叠），并继续展开其余区段"
    },
    "read.toolResultPreview": {
      "sourceHash": "818ce1d7d09673f627d8ac2af5d6e73160d332fcf10dfac3745d666784f58a41",
      "label": "内联读取预览",
      "description": "在对话记录中内联显示读取工具结果，而非摘要行"
    },
    "lsp.enabled": {
      "sourceHash": "1fe68995927bf7240990df61e826e24215df1f1d1e554e4fb5610f020cc89bb5",
      "label": "LSP",
      "description": "语言服务器集成：lsp 工具、写入/编辑后诊断及写入时格式化（--no-lsp 仅在本次运行中禁用）"
    },
    "lsp.projectConfig": {
      "sourceHash": "96ff586a0799c0dc85ae3cbbc78875f71e10a9e56fe40e5c5be1d379f6d31d1a",
      "label": "项目 LSP 配置",
      "description": "从项目加载语言服务器定义，包括工作目录下的 lsp.json/.lsp.*、.omp/、.claude/ 等项目配置目录下的 lsp.*，以及项目级插件。关闭后只使用用户级配置。项目设置无权设置此项"
    },
    "lsp.localBinaries": {
      "sourceHash": "1edb601063e0efac04d024248f3e57b4944b8cab8483b9362cde50b287d3bf73",
      "label": "项目本地 LSP 可执行文件",
      "description": "优先在项目目录（node_modules/.bin、.venv/bin、venv/bin、vendor/bundle/bin、bin 等）查找语言服务器可执行文件，再查 PATH。关闭后只查 PATH。项目设置无权设置此项"
    },
    "lsp.workspaceDiagnostics": {
      "sourceHash": "f89cf686731a417c6a566433bced96da92027ff3e1782218adfa2800033ccf92",
      "label": "工作区诊断",
      "description": "允许 file 为 \"*\" 的 lsp diagnostics 运行项目检查器（cargo check、npx tsc --noEmit、go build、pyright）。这些检查器会执行由项目控制的代码和配置。项目设置无权设置此项"
    },
    "lsp.lazy": {
      "sourceHash": "5e5740595487c2c62b0154cba12ccd13ef68858bf8069cd509f21fc72a9eb419",
      "label": "延迟启动 LSP",
      "description": "首次使用时（调用 lsp 工具或编辑匹配文件类型的文件）启动语言服务器，而非在会话启动时启动"
    },
    "lsp.shared": {
      "sourceHash": "0dd224c3bb142aa2ff60767668701ae683a39874bc649d6b41189cc4fc97599e",
      "label": "共享语言服务器",
      "description": "通过项目专属 daemon broker 启动语言服务器，每个连接使用独立服务器。只要项目中还有另一个 omp 实例运行，已释放的服务器就保持就绪，供下一个连接复用而无需冷启动（不可用时回退到私有服务器）"
    },
    "lsp.requestTimeout": {
      "sourceHash": "d5b85279f9793785f1f3e279c4d98c033ac065314f03a3365da6f34bbb5ddc67",
      "label": "请求超时",
      "description": "Agent 未设置超时时，等待语言服务器诊断、悬停信息等响应的秒数；编辑后延迟返回的诊断至少等待这么久。服务器冷启动较慢时可调高；lsp 工具的 timeout 参数仍可逐次调高或调低此值",
      "options": {
        "10": { "label": "10 秒", "description": "默认" },
        "20": { "label": "20 秒" },
        "30": { "label": "30 秒" },
        "60": { "label": "1 分钟" },
        "120": { "label": "2 分钟" },
        "300": { "label": "5 分钟" }
      }
    },
    "lsp.formatOnWrite": {
      "sourceHash": "37df220d69eae80d57e2a2c0f38e185e41db58745eac1fe47066be3402d24388",
      "label": "写入时格式化",
      "description": "写入后使用 LSP 自动格式化代码文件"
    },
    "lsp.diagnosticsOnWrite": {
      "sourceHash": "aa805d257b30073401ecce426d2853155f241a1d4b1205aa2cfdef99ea2edf20",
      "label": "写入时诊断",
      "description": "写入代码文件后返回 LSP 诊断"
    },
    "lsp.diagnosticsOnEdit": {
      "sourceHash": "47a375749cc8d0092ddae06daf69cf29b2cf3471c67fce158810bbd6b8816f52",
      "label": "编辑时诊断",
      "description": "编辑代码文件后返回 LSP 诊断"
    },
    "lsp.diagnosticsDeduplicate": {
      "sourceHash": "5867f78d2c7198fb59c1197a5fd9280179f594ffdcb73dfc0eaaabaa30d2371e",
      "label": "诊断去重",
      "description": "抑制文件中已显示的编辑后 LSP 诊断，仅显示新增或有变化的诊断"
    },
    "bash.enabled": {
      "sourceHash": "1f63445b202b78689e32c6f33af34e0db150e3e7ee83ed874adf0d2f7bf4c1fe",
      "label": "Bash",
      "description": "启用 Bash 工具以执行 Shell 命令"
    },
    "bash.patterns": {
      "sourceHash": "b3c7393b092c5e16454ad55d3bd507a40628576ff4dcaa88ef5e959d0da6ed6b",
      "label": "Bash 审批模式",
      "description": "按顺序应用的 Bash 命令审批规则。每项包含 match 和 approval 字段；仅支持“*”通配符"
    },
    "bashInterceptor.enabled": {
      "sourceHash": "9f06ea4cf1e208ea01a55f837a5baaba9463003605a5567efa1ab12dd0e709ff",
      "label": "Bash 拦截器",
      "description": "阻止已有专用工具可用的 Shell 命令"
    },
    "bash.direnv": {
      "sourceHash": "d64f55238973bbb24a69edf3870af530bae5ddcb4e36e01aed377eda4d2a5a7f",
      "label": "direnv 自动加载",
      "description": "通过内置 direnv 加载项目环境变量，遵循 direnv 的允许与拒绝规则"
    },
    "bash.direnvLoadTimeoutMs": {
      "sourceHash": "a534a74bbe0ca1b7f1fcfd51a7964eee1e300ea5883e74435e05ad6b657e6287",
      "label": "direnv 加载超时（ms）",
      "description": "内置求值器执行 `.envrc` 的最长等待时间（冷启动的 devenv Shell 可能较慢）。超时后会话继续运行，跳过它导出的环境变量"
    },
    "shellMinimizer.enabled": {
      "sourceHash": "7d1d42845464a834e003deaebb23307815ade47face9053f86ed01ebcafcfb30",
      "label": "Shell 输出精简",
      "description": "在将冗长的 Shell 输出（git、npm、cargo 等）返回给 agent 前进行压缩"
    },
    "shellMinimizer.sourceOutlineLevel": {
      "sourceHash": "6030471b3459c8f2d696960dd824b202c2236e0f1da58680060f42e051552887",
      "label": "Shell 输出精简源码提纲",
      "description": "对源文件执行 cat/read 时的源码提纲模式：default 或 aggressive"
    },
    "eval.py": {
      "sourceHash": "0740fbb1dc94dc8f443f3d69914e248de9580e4d2c1c64e6d3f28609c8b67d05",
      "label": "Python Eval 后端",
      "description": "允许 Eval 工具将 Python 单元发送到 IPython 内核"
    },
    "eval.js": {
      "sourceHash": "a17fdd6073eae8d7798a4bb1acae60498fc8ceba1cc2f6ca72696c9c5973b060",
      "label": "JavaScript Eval 后端",
      "description": "允许 Eval 工具将 JavaScript 单元发送到进程内运行时"
    },
    "python.kernelMode": {
      "sourceHash": "69392022c21bd03be4e91ab9e57071b19d0406a0a44e0f7087a1d984f722270b",
      "label": "Python 内核模式",
      "description": "在多次 Eval 调用之间保持 IPython 内核运行，或每次都启动新内核"
    },
    "python.interpreter": {
      "sourceHash": "a29d689afcc75e70919d2ac226090eb23562e9bae59e3048819c7a675242e41e",
      "label": "Python 解释器",
      "description": "可选：指定确切 Python 可执行文件的路径。设置后将跳过 Python 运行时的自动发现"
    },
    "tools.approval": {
      "sourceHash": "b86dd87ee8c3c134840f82e8b8f6625564d6a277cb2d55b52552e55cc810f1d2",
      "label": "工具审批策略",
      "description": "每项工具的审批策略。设为 'allow' 可自动批准，设为 'prompt' 可要求确认，设为 'deny' 可阻止。覆盖设置在每种审批模式下都会生效"
    },
    "tools.approvalMode": {
      "sourceHash": "d0e5f00f79f1df379aa266ff4e32e59089ee62343a9506d5adbf2f9b39bf9b1c",
      "label": "工具审批",
      "description": "工具调用的默认审批行为。'Always ask' 仅自动批准只读工具。'Ask and remember' 还会在读取文件前询问，并可记住文件或文件夹的授权。'Write' 自动批准读取和工作区写入工具。'Yolo' 自动批准所有层级；用户策略仍可要求确认或阻止",
      "options": {
        "always-ask": {
          "label": "始终询问",
          "description": "自动批准只读工具；写入和执行工具需要确认"
        },
        "always-ask-cached": {
          "label": "询问并记住",
          "description": "读写文件前询问，可在当前会话或所有会话中记住该文件或所在文件夹的授权；执行工具仍需确认"
        },
        "write": {
          "label": "写入",
          "description": "自动批准只读和写入工具；bash、eval、browser 和 task 等执行工具需要确认"
        },
        "yolo": {
          "label": "Yolo",
          "description": "自动批准读取、写入和执行工具。用户策略仍可要求确认或阻止调用"
        }
      }
    },
    "tools.approvalKeys": {
      "sourceHash": "489dd7dc6ba1d8f5da9160f0101e15820b16c3affc0fe07c384bf52f17e26562",
      "label": "审批按键",
      "description": "设置响应审批提示的按键。严格模式忽略 Enter，方向键留给编辑器，避免习惯性按 Enter 时意外批准、拒绝或发送未写完的草稿。可点击或按批准键（Ctrl+Enter）批准，按 Esc 拒绝。",
      "options": {
        "default": {
          "label": "默认",
          "description": "Enter 确认当前高亮选项。有草稿时，Enter 发送草稿并拒绝待审批的调用。"
        },
        "strict": {
          "label": "严格",
          "description": "仅点击、批准键（Ctrl+Enter）和 Esc 可响应审批。Enter 无效，方向键留给编辑器。"
        }
      }
    },
    "tools.restrictedFolders": {
      "sourceHash": "4e5da661430fefb65565bfd802d858f6faa39fc30026b8fedbac87792fb89cda",
      "label": "受限文件夹",
      "description": "这些文件夹中的每次读取、写入、编辑、搜索或命令执行都需要明确批准，不受审批模式或已记住的授权影响。限制涵盖文件夹及其全部内容；命令按执行时所在目录匹配。以 JSON 路径列表配置，例如 [\"~/secrets\"]"
    },
    "todo.enabled": {
      "sourceHash": "6b2de007e67a7c632d6aa2367881883edc4da6bcc871cc13a5ea80c694229d95",
      "label": "待办事项",
      "description": "启用 todo 工具以跟踪任务"
    },
    "todo.reminders": {
      "sourceHash": "57ad227e1fea810e6046f49162dff7ce39feaab18fc7a4a32b0dfa5cdd510ba9",
      "label": "待办提醒",
      "description": "在停止前和运行期间提醒 Agent 关注未完成的待办事项；关闭后也不再发送运行中提醒"
    },
    "todo.remindersMax": {
      "sourceHash": "2e3a4df81be20d09a0fd735caa96312f5591b92526f1d67173e3a028ab00163f",
      "label": "待办提醒上限",
      "description": "放弃提醒前最多发送的待办提醒次数",
      "options": {
        "1": {
          "label": "1 次提醒"
        },
        "2": {
          "label": "2 次提醒"
        },
        "3": {
          "label": "3 次提醒"
        },
        "5": {
          "label": "5 次提醒"
        }
      }
    },
    "todo.eager": {
      "sourceHash": "03c4398b9a52c9807f23260246c2ec95a99c62c6bdd9a609ad611473b78e6ca6",
      "label": "自动创建待办事项",
      "description": "收到首条消息后，推动自动创建待办列表的程度",
      "options": {
        "default": {
          "label": "默认",
          "description": "由模型决定；不自动创建待办列表"
        },
        "preferred": {
          "label": "优先",
          "description": "收到首条消息时建议创建待办列表（仅提醒，不强制）"
        },
        "always": {
          "label": "始终",
          "description": "收到首条消息时强制创建完整的待办列表"
        }
      }
    },
    "todo.backend": {
      "sourceHash": "3d1ce355f70b764c4f408d73f8e65c9977e25c47b559724abe0ab2b8659ec5b4",
      "label": "待办后端",
      "description": "待办列表要镜像同步到的扩展；选择 Native 时仅保存在会话中"
    },
    "glob.enabled": {
      "sourceHash": "b1f79976af435c4f475f215a9c8ff02fc092f6e6d823010d1e54ff311ff1ce34",
      "label": "Glob",
      "description": "启用 glob 工具，通过 glob 模式查找文件"
    },
    "grep.enabled": {
      "sourceHash": "7e8e77d0d79636e3a48657e6b8e527abbd94e29c4194edfda9d1dc9fc351f27b",
      "label": "Grep",
      "description": "启用 grep 工具，通过正则表达式搜索内容"
    },
    "grep.contextBefore": {
      "sourceHash": "d3c5de136bf22126039739b7c98820b7c85e6c9c5e64af3cfcdf7b8e6bb413be",
      "label": "Grep 匹配前上下文",
      "description": "每个 grep 匹配项之前的上下文行数",
      "options": {
        "0": {
          "label": "0 行"
        },
        "1": {
          "label": "1 行"
        },
        "2": {
          "label": "2 行"
        },
        "3": {
          "label": "3 行"
        },
        "5": {
          "label": "5 行"
        }
      }
    },
    "grep.contextAfter": {
      "sourceHash": "936dc53816a1a6714316dbac6f6f0bd5e5e1000849370e34061336795fabcbba",
      "label": "Grep 匹配后上下文",
      "description": "每个 grep 匹配项之后的上下文行数",
      "options": {
        "0": {
          "label": "0 行"
        },
        "1": {
          "label": "1 行"
        },
        "2": {
          "label": "2 行"
        },
        "3": {
          "label": "3 行"
        },
        "5": {
          "label": "5 行"
        },
        "10": {
          "label": "10 行"
        }
      }
    },
    "astGrep.enabled": {
      "sourceHash": "5f1759cb09069fcbfc34d3bdfaf0125fd80be671d5f8ed8910459b48cca2d493",
      "label": "AST Grep",
      "description": "启用 ast_grep 工具以进行结构化 AST 搜索"
    },
    "astEdit.enabled": {
      "sourceHash": "706e8da0ac8f0865aacce76790f6841d5504ce4306c6c16b345db5d15cc02f56",
      "label": "AST Edit",
      "description": "启用 ast_edit 工具以进行结构化 AST 重写"
    },
    "debug.enabled": {
      "sourceHash": "338b4f6d3cae7194678dc3d89f2399c5bed5132a6230a8725d4a35f180e49c7a",
      "label": "Debug",
      "description": "启用 debug 工具以进行基于 DAP 的调试"
    },
    "launch.enabled": {
      "sourceHash": "75cfda658a15a8badb661db7297d11f909074bfe2dcf1aba3793be01fde8c9b3",
      "label": "服务",
      "description": "为共享的长期运行项目进程启用具名 bash 服务和 `proc://` 监管"
    },
    "speechgen.enabled": {
      "sourceHash": "8aa156fc433ab04e5fac49696adf1119752b47bc030bc590b5279c2c93d6971f",
      "label": "语音生成",
      "description": "启用 TTS 工具，以通过设备端的 Phonon 或 xAI Grok Voice 合成语音文件"
    },
    "generate_image.enabled": {
      "sourceHash": "bca31aa6edc52b1dc0b38c45966254d059dca20a919a948d17adf0fabb43ef83",
      "label": "生成图像",
      "description": "启用 generate_image 工具（文本生成图像和编辑）。tools.commands 开启时，此工具会作为工具命令挂载"
    },
    "computer.enabled": {
      "sourceHash": "1700affcd921c7cf3f0ebb93ec01369b1ecebc8a2932ac54d4db784ae5af025e",
      "label": "计算机",
      "description": "启用可脚本化的宿主桌面 `eval` 预置接口（截图、输入、辅助功能）"
    },
    "computer.display": {
      "sourceHash": "f42b63e05ca3ced233cf1a9e544f364dfa655c64aa6425c7e05b37b6019e1448",
      "label": "计算机显示器",
      "description": "选择活动窗口所在显示器（active）、所有显示器（all），或原生显示器 ID"
    },
    "computer.maxWidth": {
      "sourceHash": "ff889e5dda1bc35ab41a3de01847aaf718c25eb387c8c520338863d9a133354b",
      "label": "计算机截图宽度",
      "description": "截图的最大宽度（像素）"
    },
    "computer.maxHeight": {
      "sourceHash": "3fda41698ce87415bfb563a37b35c631e53d20d0d14f96acb966dcf6d4b92c9f",
      "label": "计算机截图高度",
      "description": "截图的最大高度（像素）"
    },
    "computer.takeover": {
      "sourceHash": "ca70b0477fe22e6eaa201ca1df204f049d2596e7787b0364925e771c2f94731c",
      "label": "计算机接管",
      "description": "决定窗口输入何时改为接管（使用真实指针和键盘；你按 Escape 可停止），而不是在后台运行",
      "options": {
        "fallback": {
          "label": "回退接管",
          "description": "优先在后台运行；后台通道不可用的调用会短暂将目标切至前台，然后将焦点还给你的应用（macOS 下即使你一直在打字也会归还）。Agent 也可为某次调用请求接管"
        },
        "foreground": {
          "label": "前台窗口",
          "description": "由 omp 而非 Agent 决定：对已在你面前的窗口以及后台通道不可用的调用接管输入，其余情况保持后台运行"
        },
        "always": {
          "label": "始终接管",
          "description": "由 omp 而非 Agent 决定：每次窗口和元素输入调用都接管，为该次调用将目标切至前台，然后将焦点还给你的应用"
        },
        "refuse": {
          "label": "拒绝",
          "description": "从不接管：后台通道不可用的调用直接失败；Agent 自行发起的 takeover、raise、激活式打开、桌面输入和 macOS 菜单（上下文菜单、弹出按钮和菜单按钮；菜单打开期间会占用你的键盘）也会被拒绝"
        }
      }
    },
    "checkpoint.enabled": {
      "sourceHash": "c1ac2ea7e3b16f73d3847d4ca6e298385ce96356f8554060bb11e766649c187c",
      "label": "Checkpoint/Rewind",
      "description": "启用 checkpoint 和 rewind 工具以创建上下文检查点"
    },
    "fetch.enabled": {
      "sourceHash": "a3812338aa54069707c46ae02b581ab34003887fe47b68120bc2a77291bc1ff5",
      "label": "读取 URL",
      "description": "允许 read 工具获取并处理 URL"
    },
    "vault.enabled": {
      "sourceHash": "08664fd0c7edb12ff5687e67569ad5331c214cedbc2247ce5f0ae203e7c46069",
      "label": "Obsidian Vault",
      "description": "启用 vault:// 内部 URL，以通过 Obsidian CLI 读取和编辑 Obsidian Vault 内容。禁用时，将拒绝解析 vault://，且系统提示词中不会包含 vault:// 条目"
    },
    "github.enabled": {
      "sourceHash": "9ca876b4fd6f9c7dbd61a1e40bbb90374141c3ccaf97792df786db09858ccd82",
      "label": "GitHub CLI",
      "description": "启用 github 工具（按操作分派 repository、issue、pull request、diff、search、checkout、push 和 Actions watch 工作流）"
    },
    "gitlab.enabled": {
      "sourceHash": "bc50b302347ca9443a2045e5e20cd25d3c85a4bf61ce8227ffe1d2a709b460b1",
      "label": "GitLab CLI",
      "description": "启用 `gitlab` 工具，按操作处理项目、文件、议题、合并请求、讨论、搜索、检出、推送及 CI 流水线"
    },
    "github.cache.enabled": {
      "sourceHash": "cbb9d244887da4c01cac66baf019b7ba84453dacb42f56e580418c5146b1c5c7",
      "label": "GitHub 视图缓存",
      "description": "将代码托管平台的概览和差异缓存到 `~/.omp/cache/github-cache.db`"
    },
    "github.cache.softTtlSec": {
      "sourceHash": "c8b8bf058d3970135195ab0a04d6b7ad3d43f99739808778fe0b926775baa71b",
      "label": "GitHub 缓存软 TTL",
      "description": "缓存的代码托管平台概览经过所设秒数后重新校验。每次在线读取差异时都会检查修订版本"
    },
    "github.cache.hardTtlSec": {
      "sourceHash": "17608cfbf3ffc3af720a5609d31cf1c7167896a3532e2819c60fc327d7c214b5",
      "label": "GitHub 缓存硬 TTL",
      "description": "代码托管平台缓存记录与保留的差异快照的最长保留时间（秒，默认 7 天）"
    },
    "web_search.enabled": {
      "sourceHash": "ba066c16efd466461013095c851604a18d2ec84143dc7065952afb39f64c819c",
      "label": "网页搜索",
      "description": "启用 web_search 工具以获取实时网页结果"
    },
    "act.enabled": {
      "sourceHash": "ccc54c58e5e94881e2ee677143da4357e6b16887d8f54c1bf1e90d7055d17922",
      "label": "Act（由 Judge 选择点击目标）",
      "description": "启用浏览器中的 `tab.act` / `tab.expect` 和桌面应用中的 `win.act` / `win.expect`。Judge 角色的模型按意图选择元素或检查屏幕。自动模式在首个可用 Judge 为原生实现时启用",
      "options": {
        "auto": { "label": "自动", "description": "首个可用 Judge 为原生实现时启用" },
        "on": { "label": "开启", "description": "无论 Judge 角色解析到哪个模型，都启用" },
        "off": { "label": "关闭", "description": "禁用 Act 辅助方法" }
      }
    },
    "security.enabled": {
      "sourceHash": "6553d71ea29a9008e60ac53124f547167a972e0f60ebddfa5a2e3d6f1d95c7d2",
      "label": "安全性",
      "description": "启用 OMP 原生安全扫描的规划与执行，以及只读 security:// 资源命名空间"
    },
    "ask.enabled": {
      "sourceHash": "bb8b32ffcbbf6766a59673264e610c7f99e7a23c3369fd7be16ffa0e737235cf",
      "label": "Ask",
      "description": "启用 ask 工具以交互方式向用户提问"
    },
    "out.enabled": {
      "sourceHash": "afbaa943de4d1b1bb82af76e9e87d842642c48ab57fc5aaecc266cdbabe76774",
      "label": "Out",
      "description": "允许 Agent 在任务进行中通过写入 out:// 回复，像响应一样显示，但不结束其轮次。未设置时：交互式 TUI 中开启，print、RPC 和 ACP 中关闭"
    },
    "browser.enabled": {
      "sourceHash": "abb7957f8737c8f2010d4b7bae6937585bffaa579a14a9e2acff6dfde50ef46e",
      "label": "浏览器",
      "description": "启用浏览器 `eval` 预置接口及 URL 读取的无头浏览器回退"
    },
    "browser.cdpUrl": {
      "sourceHash": "75cf424c4f0f7abc69f4be83bbdff334e239eb51f608c441f69d65a10ef8b597",
      "label": "浏览器 CDP URL",
      "description": "默认的 HTTP CDP 发现端点（例如 http://127.0.0.1:9222），用于连接现有浏览器，而非启动浏览器。工具调用中显式指定的 `app` 优先"
    },
    "browser.relay": {
      "sourceHash": "84a32ee7a0ed35ce1438c5749dab73131d5d3367f6d56f8a5ab6eaa8f2422135",
      "label": "Browser Relay",
      "description": "通过 omp Browser Relay 操作自己的 Chrome 页签。只需安装一次扩展（`omp browser-relay install`）；Chrome 运行期间由扩展的原生主机提供中继服务。优先于浏览器 CDP URL；设置 `PI_BROWSER_RELAY=0` 或 `PI_BROWSER_RELAY=1` 可覆盖此设置，设置 `PI_BROWSER_RELAY=only` 则使其成为唯一的浏览器（从扩展侧边栏启动的会话）。子代理不使用此模式，除非某次打开传入 `app: \"relay\"`，或 Relay 是唯一的浏览器"
    },
    "browser.relayUrl": {
      "sourceHash": "ef05af4830e14e568bfb83ca329e1addac3ac9b0affa4aaca049290d0b7263e4",
      "label": "浏览器 Relay URL",
      "description": "覆盖本地浏览器 Relay 的自动发现，例如连接从另一台机器转发过来的 Relay"
    },
    "browser.headless": {
      "sourceHash": "4b735e1d1b2c2368ece07015505bc3a2a11f1f6645e7e8fa6a3202bea64d5c7c",
      "label": "无头浏览器",
      "description": "以无窗口方式运行浏览器（禁用则显示窗口）。在引擎附带查看器的平台（macOS）上，omp 的 WebKit 页签会立即获得或失去窗口；其他平台上的可见浏览器为 Chromium，由下一次打开操作以新模式启动"
    },
    "browser.cmux": {
      "sourceHash": "e7834022d4725754d69b372b908e8d6537ae7d39cd512cbd45b3f2a90c5c73dd",
      "label": "cmux 浏览器",
      "description": "当 cmux 套接字可用时，使用 cmux WKWebView surface 执行浏览器自动化（子代理不使用）。可设置 PI_BROWSER_CMUX=0 或 PI_BROWSER_CMUX=1 覆盖此设置"
    },
    "browser.screenshotDir": {
      "sourceHash": "849ec1d7056fb8bde68fdf6588baabc3023b45be9f188d41fff18bf115d24bd8",
      "label": "截图目录",
      "description": "保存截图的目录。未设置时，截图会保存到临时文件。支持 ~。示例：~/Downloads、~/Desktop、/sdcard/Download（Android）"
    },
    "tools.intentTracing": {
      "sourceHash": "54dbe56ae74349d81a61d91ee8498e654f2660ac1df9e5c4bd5c6b86aebb0118",
      "label": "意图追踪",
      "description": "要求 agent 在执行每个工具调用前说明其意图。未设置时：交互式 TUI 中开启，print、RPC、ACP 和 SDK 会话中关闭"
    },
    "tools.abortOnFabricatedResult": {
      "sourceHash": "1147a3e5a734d140cf86a651cb2306223b3d07d70c3c120e0a98fa6a4a37ffc1",
      "label": "遇到伪造工具结果时中止",
      "description": "使用带内工具调用时，如果模型在单轮生成中开始臆造工具结果，立即停止模型。禁用后，允许模型完成生成，然后丢弃伪造的后续内容"
    },
    "tools.maxTimeout": {
      "sourceHash": "4ae951013b8cae2104bd06404f0815d540f264609dd1a8df0e1f63e4e66fb787",
      "label": "工具最长超时时间",
      "description": "agent 可为任何工具设置的最长超时时间，单位为秒（0 = 不限制）",
      "options": {
        "0": {
          "label": "不限制"
        },
        "30": {
          "label": "30 秒"
        },
        "60": {
          "label": "60 秒"
        },
        "120": {
          "label": "120 秒"
        },
        "300": {
          "label": "5 分钟"
        },
        "600": {
          "label": "10 分钟"
        }
      }
    },
    "async.printWake": {
      "sourceHash": "05a2e7484159165c608f8da93e12788b222452346c9b22be66536a513a82f15f",
      "label": "任务结果唤醒打印模式",
      "description": "在打印模式（`-p`、`--mode json`）下，处理完最后一条提示词后继续等待受管任务结果，并唤醒会话处理结果。通过 & 留在后台运行的 Shell 子进程不会阻止最终回答。关闭时，处理完提示词即退出，耗时的 bash/eval 调用保持在前台"
    },
    "wait.idleTimeout": {
      "sourceHash": "11ff18e68918be6b3e31db4609af1d3eb7ebaa703eab0b0c0448cea0694452f7",
      "label": "wait 空闲超时",
      "description": "Agent 自己的后台任务与服务没有新进展时，`wait` 阻塞多久才返回仍在运行的快照。阶梯模式首次等待 5 秒，连续等待时用 4 分钟。指定时长后每次都等待该时长。设为“无”时，后台任务或服务结束、收到消息或引导、或被中断才结束等待。等待回复仍使用阶梯模式",
      "options": {
        "ladder": { "label": "阶梯等待", "description": "默认首次等待 5 秒，连续等待时用 4 分钟" },
        "1m": { "label": "1 分钟" },
        "5m": { "label": "5 分钟" },
        "15m": { "label": "15 分钟" },
        "30m": { "label": "30 分钟" },
        "1h": { "label": "1 小时" },
        "none": { "label": "无", "description": "阻塞到任务或服务结束，或收到消息" }
      }
    },
    "async.widgets": {
      "sourceHash": "44d9a52cfcf2aa8f3c48b981bc15c934a831bf472976f1e8525e9ac6a1edf20a",
      "label": "实时任务组件",
      "description": "在等待卡片、任务状态胶囊和任务面板中，为每个运行中的后台任务绘制实时组件（根据输出生成图表、进度条和状态网格），并用一行文字说明较长的 Shell 命令的作用。由 `widget` 模型角色（默认使用 `smol`）为每个任务编写一份规格和至多一条命令说明，后续更新无需再次调用模型"
    },
    "tools.commands": {
      "sourceHash": "fe041d402980637917c86bc873f250b4fd9e0e122ff7cc3ce9cd1260436a51a0",
      "label": "工具命令",
      "description": "将很少使用（可通过发现机制查找）的工具挂载为 bash 命令，并提供由 schema 生成的 `--help`，而不是在每次请求中发送其 schema。需要 bash 工具：没有 bash 的会话会将所有已启用工具保留在顶层。关闭后，将所有已启用工具直接暴露在顶层"
    },
    "tools.commandDocs": {
      "sourceHash": "c7db06c870f8e3668ce5986a57330b7d95152d71cdd3d102e7c1273668951882",
      "label": "工具命令提示词文档",
      "description": "选择哪些已挂载命令的 `--help` 文本内联到系统提示词中。“仅内置命令”会保持核心工具内联，而 MCP 和扩展工具则按需获取",
      "options": {
        "inline": {
          "label": "所有命令",
          "description": "内联每个已挂载命令的帮助"
        },
        "builtins": {
          "label": "仅内置命令",
          "description": "内联内置命令帮助；按需获取 MCP 和扩展帮助"
        },
        "catalog": {
          "label": "仅目录",
          "description": "列出所有命令；按需运行 `--help`"
        }
      }
    },
    "tools.commandInline": {
      "sourceHash": "5b5d25a3d0b731510bed4f09acac9fe26f5036bd5a9f08b85dd610b9dac7154e",
      "label": "工具命令内联帮助",
      "description": "当“工具命令提示词文档”设为“仅内置命令”时，同时内联名称匹配这些 glob 模式的动态命令（例如 mcp__context_mode_*）。“仅目录”会忽略此设置"
    },
    "tools.commandNotices": {
      "sourceHash": "6ab0b50d7c9c8929a906f5620c3c809c19cc3b4e2aac3a9e2270a2b8fb2649c3",
      "label": "工具命令挂载通知",
      "description": "MCP 或扩展工具作为命令挂载或卸载时显示通知；模型仍会在下一次提示词中获知该变化"
    },
    "mcp.enableProjectConfig": {
      "sourceHash": "29afcf86b9eacf7a9970e2d5dffaa82de8e08bbf810fa65e3cf04db6e300acfe",
      "label": "MCP 项目配置",
      "description": "从项目根目录加载 .mcp.json/mcp.json"
    },
    "mcp.renderMarkdownResults": {
      "sourceHash": "06ef74df28c67b5477d4523d291defcc7be0708c818b11ad4ba2db9eb2577f2b",
      "label": "MCP Markdown 结果",
      "description": "在对话记录中将非 JSON 的 MCP 文本结果渲染为 Markdown"
    },
    "mcp.notifications": {
      "sourceHash": "93c3f2ce6818235aa68adbd4565f0b100e3f326bdc6cdf33d26eeb9985723b6e",
      "label": "MCP 更新注入",
      "description": "将 MCP 资源更新注入 agent 对话"
    },
    "mcp.notificationDebounceMs": {
      "sourceHash": "e29995ca2c17ba56e659b548eab599cc2b8fc22663caf692fd87dd7543ba4b53",
      "label": "MCP 通知防抖",
      "description": "MCP 资源更新注入对话前的防抖窗口，单位为毫秒"
    },
    "mcp.evalNamespaces": {
      "sourceHash": "a84b4cceb4d4e01305d276cc5094ce75a509754d26904675daeca3e80578df17",
      "label": "MCP eval 命名空间",
      "description": "将每个 MCP 服务器公开为 eval 全局对象（github.create_issue(...)），而不是顶层工具或工具命令"
    },
    "mcp.builtinTransforms": {
      "sourceHash": "48fff1e8d97416a6189b47a993b199986ca748248d56af8bdb3d6fb2e9231730",
      "label": "MCP 内置转换",
      "description": "跳过已被 omp 自带工具取代的已识别 MCP 服务器（eval 可运行 JavaScript 时的 Codex node_repl）"
    },
    "mcp.shared": {
      "sourceHash": "3c4cddb18880b0b560e0447e12fc0fc0122a539434a297ec094d04035dff90e3",
      "label": "共享 MCP 服务器",
      "description": "通过守护进程运行 MCP 服务器，使所有 omp 实例对每个服务器共用一个进程和一份缓存的工具目录。持有会话状态的服务器仍按实例各保留一个进程（共享不可用时回退为私有服务器）"
    },
    "mcp.idleStopMinutes": {
      "sourceHash": "8d684bee937dfbac23ee24c4c3f4827f4cf027870fcacc29952e8a8cde606a19",
      "label": "MCP 空闲停止",
      "description": "共享 MCP 服务器闲置超过此分钟数后停止；下次请求时会重新启动"
    },
    "plan.enabled": {
      "sourceHash": "3ccd9f953d421df50fea843172f59f3785b4371ea11cb93c757642da94df63cc",
      "label": "计划模式",
      "description": "启用计划模式，以便在执行前进行只读探索和规划"
    },
    "plan.defaultOnStartup": {
      "sourceHash": "df706732ab4a9d9bd84663495ebdc6ea12a44ca13b84899925dc8453a32f2015",
      "label": "启动时进入计划模式",
      "description": "每个新会话开始时自动进入计划模式"
    },
    "goal.enabled": {
      "sourceHash": "cd2485a44d3d132e0bdd9b973d5e3b6c13e03906f325a639c5dccad4e77cd9cb",
      "label": "目标模式",
      "description": "启用每会话目标模式和隐藏的 goal 工具"
    },
    "goal.statusInFooter": {
      "sourceHash": "f79ee9825f6b0853c63d3384feeca79e75a60c80fa6a138ba114d037f3aaa68d",
      "label": "在状态栏显示目标状态",
      "description": "在状态栏的目标指示器旁显示 token 预算"
    },
    "goal.continuationModes": {
      "sourceHash": "f682c90f561a3724b25a7789afdf1a511a4bce73f977c9821d69365bed71c45b",
      "label": "目标续接模式",
      "description": "允许活跃目标在轮次之间自动继续的运行模式（\"interactive\"、\"rpc\"）"
    },
    "title.refreshOnReplan": {
      "sourceHash": "c4d0ddfc9508070a1c0e61aa121c283a51f4b54655631b3b778b67bb19d2181f",
      "label": "重新规划时刷新标题",
      "description": "在 todo init 重新规划后刷新生成的会话标题，除非标题由用户设置"
    },
    "task.isolation.apply": {
      "sourceHash": "29b0ef82b835bcb7152164aa0d30db8cb8a91bf456bf4c507491fb94d1e5a9a3",
      "label": "应用隔离更改",
      "description": "自动将成功完成的隔离任务更改应用到父检出目录；禁用后保留补丁或分支产物"
    },
    "task.isolation.merge": {
      "sourceHash": "5d6d1060c2a5cbc608e60748c3ea42ac6ed41943a711eb1e55db43792613ce33",
      "label": "隔离合并策略",
      "description": "隔离任务更改的整合方式（应用补丁或合并分支）",
      "options": {
        "patch": {
          "label": "补丁",
          "description": "合并差异并执行 git apply"
        },
        "branch": {
          "label": "分支",
          "description": "为每个任务提交，并使用 --no-ff 合并"
        }
      }
    },
    "task.isolation.commits": {
      "sourceHash": "cb32c805ae83830fb3a1e7161435ca2a405b14ed1bdf51ff8e0e7b848cbcc551",
      "label": "隔离提交样式",
      "description": "嵌套仓库更改的提交消息样式（通用或由 AI 生成）",
      "options": {
        "generic": {
          "label": "通用",
          "description": "固定提交消息"
        },
        "ai": {
          "label": "AI",
          "description": "由 AI 根据 diff 生成提交消息"
        }
      }
    },
    "worktree.base": {
      "sourceHash": "67235636a9eb78f6579823fd7379d25d76f743951cee9ce7c8df3c5dfa06ebf3",
      "label": "Worktree 基础目录",
      "description": "代理管理的 worktree 的基础目录——任务隔离副本、`github` PR 检出和 `omp worktree` 清理均位于此处。未设置时使用 ~/.omp/wt。必须是绝对路径或以 ~ 开头的相对路径；其他相对路径会被忽略。环境变量 OMP_WORKTREE_DIR 的优先级更高"
    },
    "task.eager": {
      "sourceHash": "aa3f2e90e4ccba792ae4e7124599a4dc5d540b122684ea7a7f2ba1c50ec533da",
      "label": "优先委派任务",
      "description": "推动主 Agent 委派工作的强度；子代理仍沿用模型自身的策略",
      "options": {
        "default": {
          "label": "默认",
          "description": "使用所选模型的策略；部分模型要求明确提出委派请求"
        },
        "preferred": {
          "label": "优先",
          "description": "在系统提示词中加入委派指引"
        },
        "always": {
          "label": "始终",
          "description": "提供提示词指引，并在首个轮次提醒委派"
        }
      }
    },
    "task.autoParallel": {
      "sourceHash": "0fb34b979b697036b529ae3d76380c2e4c24d7831563d715b7ad885cb28d4431",
      "label": "自动并行",
      "description": "通过 judge 角色解析到的原生 judge，判断每个新的顶层提示词中哪些部分可以并发执行。需要原生 judge 和 task 工具；缺少时不进行判断",
      "options": {
        "off": {
          "label": "关闭",
          "description": "从不拆分提示词"
        },
        "suggest": {
          "label": "建议",
          "description": "判断每条提示词并报告拆分结果，但不据此执行"
        },
        "on": {
          "label": "开启",
          "description": "当提示词可拆分为相互独立的子任务时，指示 Agent 并行委派这些子任务"
        }
      }
    },
    "task.batch": {
      "sourceHash": "693443730497c7da73ae55b0397dd3e4cf4533aefa6dd0c1c324da28b2e90564",
      "label": "批量任务调用",
      "description": "将 task 工具切换为批处理结构：一次调用携带 { context, tasks[] }——每个条目对应一个子代理，可为每个条目指定可选的 agent（默认为会话的 spawn-policy agent）和隔离设置，并且必须提供共享上下文以添加到每项任务之前。非阻塞代理返回任务 ID，阻塞代理直接返回结果。禁用后恢复扁平的单次 spawn schema"
    },
    "task.steps": {
      "sourceHash": "891403c96af8b009531bdbfbf41a00d815fd8502ce69cecce17f28251a6511d4",
      "label": "顺序任务步骤",
      "description": "spawn 改为接收有序的 `steps`，而不是单个 `task`：子代理先收到第一步，完成上一步后再收到下一步；超过 4 步时，靠前的消息各携带两步或更多。最后一步的结果即为该任务的结果"
    },
    "task.structured": {
      "sourceHash": "e2bb404a21215434b65ef7728976964ef84826ef71cb26271be41d694fdcb5d9",
      "label": "结构化任务结果",
      "description": "在 task 工具中提供 outputSchema/schemaMode，并遵循代理的输出 Schema；带 Schema 的子代理通过 yield 工具返回结果，并按该 Schema 校验。关闭后，task 子代理忽略 Schema，但定义中设置 structured: true 的代理除外。没有 Schema 的子代理不提供 yield 工具，直接返回最终消息。Eval 中的 agent()/workpool spawn 始终遵循 Schema"
    },
    "task.enableEffort": {
      "sourceHash": "d6d2b80e6c10272591a12b32e3300b7c3973c280ab811c1c8978d3977ba5681c",
      "label": "每任务 Effort",
      "description": "在任务 spawn 中提供可选的 effort 参数，让调用方可以覆盖每个子代理的思考级别"
    },
    "task.perCallModel": {
      "sourceHash": "605f39a73761a73d17fad7130199456e2a08c8ecc829a66fee123402fbb9b892",
      "label": "按调用选择模型",
      "description": "是否允许子代理调用通过一个精确的 provider/model-id[@upstream][:level] 选择器指定模型。@upstream 固定路由属于模型身份的一部分，仅聚合服务支持。只接受配置已路由到的模型；项目设置只能关闭、不能开启此能力，也绝不能批准模型",
      "options": {
        "off": {
          "label": "关闭",
          "description": "拒绝 task 条目及 eval agent()/workpool() 中的 `model`"
        },
        "eval": {
          "label": "仅 Eval",
          "description": "仅在 eval agent() 和 workpool() 中接受 `model`"
        },
        "on": {
          "label": "开启",
          "description": "在 task 条目及 eval agent()/workpool() 中接受 `model`"
        }
      }
    },
    "task.perCallModelAllow": {
      "sourceHash": "797fe0a63e0fd588edc72396db41d987786539eeddce0cb9a64bfc240c0d8148",
      "label": "按调用选择模型的允许列表",
      "description": "精确选择器列表：`provider/model-id`，仅在固定 OpenRouter/Vercel 路由时包含 `@upstream`（如 `openrouter/x@y`）。设置后，按调用指定的模型还必须在此列表中；为空时，允许配置已授权的所有模型。项目列表只能进一步缩小此列表的范围"
    },
    "task.maxConcurrency": {
      "sourceHash": "ce17d1cc5a19a4ca6fc5aa40ba6e5a029f71a3b6134872f9bec8944af8ba2085",
      "label": "最大并发任务数",
      "description": "可同时运行的子代理数量上限",
      "options": {
        "0": {
          "label": "无限制"
        },
        "1": {
          "label": "1 个任务"
        },
        "2": {
          "label": "2 个任务"
        },
        "4": {
          "label": "4 个任务"
        },
        "8": {
          "label": "8 个任务"
        },
        "16": {
          "label": "16 个任务"
        },
        "32": {
          "label": "32 个任务"
        },
        "64": {
          "label": "64 个任务"
        }
      }
    },
    "task.enableLsp": {
      "sourceHash": "b672e7fcd90548744b209f835b8593bbd3337ff665183ad0b72cd37219a39bcd",
      "label": "子代理编辑的 LSP 检查",
      "description": "对子代理的编辑运行 LSP 格式化和诊断。默认关闭以降低子代理开销；无论是否开启，子代理都可使用 lsp 工具。"
    },
    "task.crossInstance": {
      "sourceHash": "bd639d164f1393f1a29ac9bcaef37b453c21fbe08e13dc555b9d756c229d564f",
      "label": "跨实例 Agent 消息",
      "description": "允许本机上的其他 omp 实例读取 Agent 输出，并发送可唤醒 Agent 的消息"
    },
    "task.peerMessaging": {
      "sourceHash": "aa8d0ef5151c8947741570e13abb193915ccac4ceb8bb721a9f8b25e3ea6c24c",
      "label": "子代理消息",
      "description": "允许子代理向其他子代理及主 Agent 发送消息。关闭后，子代理无法查看其他 Agent 列表，只能通过最终结果汇报"
    },
    "task.maxRecursionDepth": {
      "sourceHash": "3607a96f079b4fbea9f358888f5eefe43c18faf68b766df3a9035e8174e6e3fe",
      "label": "最大任务递归深度",
      "description": "从当前会话起允许生成的子代理层数。0 完全禁用子代理，1 只允许当前会话生成子代理",
      "options": {
        "0": {
          "label": "禁用"
        },
        "1": {
          "label": "一层"
        },
        "2": {
          "label": "两层"
        },
        "3": {
          "label": "三层"
        },
        "-1": {
          "label": "无限制"
        }
      }
    },
    "task.maxRuntimeMs": {
      "sourceHash": "73bc196419f85ccb253cb09ead1c711119a80996505eb6cad39cef51d7a9baa8",
      "label": "子代理最长运行时间",
      "description": "每个子代理的硬性实际运行时间上限（ms）。设为 0 将禁用此限制。用于纵深防御提供商端流挂起问题，以应对其绕过推理层 watchdog 的情况；触发时会正常中止子代理，原因为“timed out”",
      "options": {
        "0": {
          "label": "无限制",
          "description": "默认"
        },
        "300000": {
          "label": "5 分钟"
        },
        "900000": {
          "label": "15 分钟"
        },
        "1800000": {
          "label": "30 分钟"
        },
        "3600000": {
          "label": "1 小时"
        }
      }
    },
    "task.agentIdleTtlMs": {
      "sourceHash": "6690050cd035cf538ea9a847e7fb670ed81061bd5c93c2429c35558249a30ac4",
      "label": "代理空闲 TTL",
      "description": "空闲子代理在停放到磁盘前保持驻留内存的时长（ms）。向已停放的代理发送消息或恢复代理时，会自动唤醒代理。设为 0 时关闭计时器，但最大空闲代理数仍然生效"
    },
    "task.softRequestBudget": {
      "sourceHash": "d3a5073c64d2c3f0b0c1ae7eb20eaf88f7d0d63cedd0e06b75b4cb17a3d9dbdd",
      "label": "子代理软请求预算",
      "description": "每个子代理的软请求预算（每次运行中的 assistant 请求数）。超出预算时会注入收尾引导通知（见 task.softRequestBudgetNotice）；达到预算的 1.5 倍时会强制停止运行，代理必须交回其部分发现。设为 0 将禁用此防护。内置的 scout/sonic 代理有更低的内置预算上限，因此低于该上限的值仍会应用于这些代理。task.agentSoftRequestBudget 中的条目会替换对应名称代理的这一预算",
      "options": {
        "0": {
          "label": "已禁用"
        },
        "90": {
          "label": "90 个请求"
        },
        "150": {
          "label": "150 个请求"
        },
        "200": {
          "label": "200 个请求",
          "description": "默认"
        }
      }
    },
    "task.softRequestBudgetNotice": {
      "sourceHash": "3adaf04182af3621d6c460cf0798d657ebef652c1d2e3d77adecc5038f0f9c77",
      "label": "软请求预算通知",
      "description": "子代理超出软请求预算时注入一次引导通知，要求其在达到 1.5 倍预算并被强制停止、交出结果前完成收尾"
    },
    "task.maxEffort": {
      "sourceHash": "d5a5e0eee8c273c49e53710f0f7138c114404fc9a3a24860db35a1b7ffcf95ce",
      "label": "每次 Spawn 的最大 Effort",
      "description": "task 工具每次 spawn 的 effort 提示或按调用指定的模型所允许的最大推理强度。显式 `:level` 会被限制为不高于此上限且模型支持的最高强度；省略 `:level` 时继承代理的思考级别，并受此上限约束；冷恢复时会重新应用上限。未设置、`:inherit` 和 `:off` 保持原有含义。按调用指定的模型必须支持不高于此上限的某个强度；默认值保留模型支持的完整范围",
      "options": {
        "minimal": {
          "label": "最小",
          "description": "极简推理（约 1k token）"
        },
        "low": {
          "label": "低",
          "description": "轻量推理（约 2k token）"
        },
        "medium": {
          "label": "中",
          "description": "中等推理（约 8k token）"
        },
        "high": {
          "label": "高",
          "description": "深度推理（约 16k token）"
        },
        "xhigh": {
          "label": "极高",
          "description": "扩展推理（约 32k token）"
        },
        "max": {
          "label": "最大",
          "description": "模型支持的最大推理深度"
        }
      }
    },
    "task.prewalk": {
      "sourceHash": "b43f65ff12cb93bed1674fc6b717e7a8cdac07d78ad989630c2fb2483514661d",
      "label": "通用任务 Prewalk",
      "description": "为内置的通用 `task` 子代理启用 Prewalk：它先使用解析后确定的模型进行规划并开始实现，然后在首次编辑/写入时移交给“smol”角色。无论此开关如何，每代理覆盖项（task.agentPrewalk，可在 /agents 中配置）和用户代理的 `prewalk` frontmatter 都会生效"
    },
    "tasks.todoClearDelay": {
      "sourceHash": "5e27d42c31774338c633192c82cbe1f3bbc3b13040ed984fdb03a4c179511be6",
      "label": "Todo 自动清除延迟",
      "description": "已完成或已放弃的 todo 从 todo 小组件中移除前的延迟",
      "options": {
        "0": {
          "label": "立即"
        },
        "60": {
          "label": "1 分钟",
          "description": "默认"
        },
        "300": {
          "label": "5 分钟"
        },
        "900": {
          "label": "15 分钟"
        },
        "1800": {
          "label": "30 分钟"
        },
        "3600": {
          "label": "1 小时"
        },
        "-1": {
          "label": "永不"
        }
      }
    },
    "task.showResolvedModelBadge": {
      "sourceHash": "6eb1ab3a971b693f3457fe6dccf17ce504a02bca1b50595e4e2c726ed4f29b37",
      "label": "显示实际模型标识",
      "description": "在任务组件的状态栏中显示每个子代理实际使用的模型 ID"
    },
    "skills.enableSkillCommands": {
      "sourceHash": "91e7a8c3ed5d25d9d3abd3ffe30abe60ea1143ac74be084920c31ca5e36ef5fb",
      "label": "Skill 命令",
      "description": "将 skill 注册为 /skill:name 命令"
    },
    "commands.enableClaudeProject": {
      "sourceHash": "2028517c23cd4af83388b1d356dc518c338d6eb9c9ed0408ebfada79222dd6ee",
      "label": "Claude 项目命令",
      "description": "从 .claude/commands/ 加载命令"
    },
    "commands.enableOpencodeProject": {
      "sourceHash": "8d969f229c2f64d8cbde0728ac4ce02493e8c772c97b0352ad2e774cfd89e8bd",
      "label": "OpenCode 项目命令",
      "description": "从 .opencode/commands/ 加载命令"
    },
    "secrets.enabled": {
      "sourceHash": "9158ddbd1966c79de124a1bcd8a2ac26b0af52625a8602dacd4f36ecc71b06a5",
      "label": "隐藏密钥",
      "description": "auto：混淆粘贴的密钥及通过 @s: 引用的密钥。on：还会扫描环境变量、secrets.yml 和内置凭据模式。off：关闭"
    },
    "providers.ollama-cloud.maxConcurrency": {
      "sourceHash": "fe431d922c64280cce75789cf40cb47b4592cc7839abf3088ba7c4203e1d63f3",
      "label": "Ollama Cloud 最大并发数",
      "description": "每个进程允许同时运行的 Ollama Cloud 子代理数量上限；设为 0 可禁用此提供商专属限制"
    },
    "providers.webSearchTimeoutSeconds": {
      "sourceHash": "71c8ac2e307eceb1741a498527d96c6313bed518f7cb610f0c2f3c38462dab6e",
      "label": "网页搜索超时",
      "description": "每个提供商的搜索传输硬超时时间，超时后 web_search 将转至下一个回退，单位为秒（最大 300）",
      "options": {
        "30": {
          "label": "30 秒"
        },
        "60": {
          "label": "1 分钟"
        },
        "120": {
          "label": "2 分钟"
        },
        "180": {
          "label": "3 分钟"
        },
        "300": {
          "label": "5 分钟"
        }
      }
    },
    "providers.fireworksTier": {
      "sourceHash": "05064ba6ba68d1f55088dfc2b96325bad814135d9809d958f53f0b400bf2af7c",
      "label": "Fireworks 层级",
      "description": "Fireworks 请求的服务路径；Priority 会发送 `service_tier: \"priority\"`，在流量高峰期以更高价格换取更高可靠性；Standard 不发送该字段；Fast（`-fast`）模型会忽略此设置，因为 Fast 使用独立的服务路径",
      "options": {
        "standard": {
          "label": "Standard",
          "description": "默认服务路径（不设置 service_tier）"
        },
        "priority": {
          "label": "Priority",
          "description": "优先服务路径：可靠性更高，按 token 计费的价格更高"
        }
      }
    },
    "live.sleepPrevention": {
      "sourceHash": "992d9ccb08c6227a4a966cef9573bc48cfd4f3e0321ee4af87b82c2cd5f13c78",
      "label": "实时通话防休眠",
      "description": "实时通话连接期间保持设备唤醒，包括聆听时和轮次之间，仍可手动锁屏",
      "options": {
        "off": {
          "label": "关闭",
          "description": "仅在 Agent 处理轮次时按 power.sleepPrevention 设置保持唤醒"
        },
        "idle": {
          "label": "防止系统空闲休眠",
          "description": "保持系统唤醒（macOS `caffeinate -i`）"
        },
        "display": {
          "label": "防止显示器空闲休眠",
          "description": "同时防止显示器因空闲而休眠（macOS `caffeinate -i -d`）"
        }
      }
    },
    "live.voice": {
      "sourceHash": "c32fac05d55da0425867b51c6254395a18bf27de09c27c5e5dcd42b781c623a5",
      "label": "实时语音音色",
      "description": "实时语音会话使用的音色；自定义实时端点可能接受其他音色名称（在配置文件中设置）",
      "options": {
        "arbor": {
          "label": "Arbor"
        },
        "aube": { "label": "Aube" },
        "breeze": {
          "label": "Breeze"
        },
        "bubbie": { "label": "Bubbie" },
        "cove": {
          "label": "Cove"
        },
        "ember": {
          "label": "Ember"
        },
        "haetsal": { "label": "Haetsal" },
        "hanul": { "label": "Hanul" },
        "himari": { "label": "Himari" },
        "juniper": {
          "label": "Juniper"
        },
        "leher": { "label": "Leher" },
        "maple": {
          "label": "Maple"
        },
        "marin": { "label": "Marin" },
        "miko": { "label": "Miko" },
        "neer": { "label": "Neer" },
        "porto": { "label": "Porto" },
        "rindo": { "label": "Rindo" },
        "rio": { "label": "Rio" },
        "rivage": { "label": "Rivage" },
        "selva": { "label": "Selva" },
        "sol": {
          "label": "Sol"
        },
        "sonna": { "label": "Sonna" },
        "spruce": {
          "label": "Spruce"
        },
        "tinta": { "label": "Tinta" },
        "vale": {
          "label": "Vale"
        },
        "viola": { "label": "Viola" }
      }
    },
    "live.endpoint": {
      "sourceHash": "254eaf0faae1dfc4333f642886292686062ed3b826016fff248e338cc6d483b9",
      "label": "实时语音端点",
      "description": "兼容 OpenAI Realtime WebRTC 的服务器基础 URL（例如 http://127.0.0.1:8080/v1），用于代替 Codex 进行实时语音；留空则使用 Codex"
    },
    "live.apiKey": {
      "sourceHash": "59cb416c3ea2f45f03e6ef12c629abe35a28d07e53d15a8e0fff4b3374ce6cc5",
      "label": "实时语音端点 API 密钥",
      "description": "仅发送给实时语音端点的 Bearer 密钥：可填写字面值、环境变量名或 !command"
    },
    "tts.localVoice": {
      "sourceHash": "f19701971e4bbd97865eacb626b7f26139505e557dc4b5a143e827afd674f670",
      "label": "本地 TTS 音色",
      "description": "本地 TTS 后端使用的 Phonon 音色（美式/英式、女声/男声）",
      "options": {
        "harper": {
          "label": "Harper（美式女声）"
        },
        "hadley": {
          "label": "Hadley（美式女声）"
        },
        "delia": {
          "label": "Delia（美式女声）"
        },
        "everly": {
          "label": "Everly（美式女声）"
        },
        "easton": {
          "label": "Easton（美式男声）"
        },
        "preston": {
          "label": "Preston（美式男声）"
        },
        "miles": {
          "label": "Miles（美式男声）"
        },
        "trevor": {
          "label": "Trevor（美式男声）"
        },
        "maeve": {
          "label": "Maeve（英式女声）"
        },
        "bryony": {
          "label": "Bryony（英式女声）"
        },
        "edwin": {
          "label": "Edwin（英式男声）"
        },
        "hugh": {
          "label": "Hugh（英式男声）"
        }
      }
    },
    "speech.enabled": {
      "sourceHash": "4f418a159bcd77ea507ed998fe9ee45c13d59905a5794c40a4e60538e5a582d0",
      "label": "语音朗读",
      "description": "在助手输出流式生成时通过扬声器朗读"
    },
    "speech.cloud": {
      "sourceHash": "3e78c9168e077168f21ccc2b57c0a4642f6db49973f68171acd6733cb7c4f230",
      "label": "云端语音朗读",
      "description": "使用 `modelRoles.speech` 及其回退项配置的云端语音模型（openai-speech/xai-tts）朗读，将每个朗读片段发送到对应端点。关闭时由本地 Phonon 朗读"
    },
    "speech.mode": {
      "sourceHash": "4a5fc9373a3d7ff5c92e55d31746c31589dc46ac88d23839163eb52f34158bae",
      "label": "语音朗读模式",
      "description": "朗读内容：all = 助手消息 + 思考；assistant = 仅消息；yield = 仅在轮次结束时朗读最终消息",
      "options": {
        "all": {
          "label": "全部（消息 + 思考）"
        },
        "assistant": {
          "label": "助手消息"
        },
        "yield": {
          "label": "仅最终消息"
        }
      }
    },
    "speech.enhanced": {
      "sourceHash": "49d31a20f3389169abbd67919c71c9f9e90cb8c9740018afb7b04b92943e0b41",
      "label": "增强型语音改写",
      "description": "合成前使用 tiny/smol 模型将助手输出改写为自然口语（描述代码，去除链接和 Markdown）；失败时回退到机械清理"
    },
    "speech.voice": {
      "sourceHash": "56288a41b526aa7e729c790d59a6969f310c9021b62a321788b723474e47d398",
      "label": "语音朗读音色",
      "description": "朗读助手输出时使用的 Phonon 音色",
      "options": {
        "harper": {
          "label": "Harper（美式女声）"
        },
        "hadley": {
          "label": "Hadley（美式女声）"
        },
        "delia": {
          "label": "Delia（美式女声）"
        },
        "everly": {
          "label": "Everly（美式女声）"
        },
        "easton": {
          "label": "Easton（美式男声）"
        },
        "preston": {
          "label": "Preston（美式男声）"
        },
        "miles": {
          "label": "Miles（美式男声）"
        },
        "trevor": {
          "label": "Trevor（美式男声）"
        },
        "maeve": {
          "label": "Maeve（英式女声）"
        },
        "bryony": {
          "label": "Bryony（英式女声）"
        },
        "edwin": {
          "label": "Edwin（英式男声）"
        },
        "hugh": {
          "label": "Hugh（英式男声）"
        }
      }
    },
    "providers.tinyModelDevice": {
      "sourceHash": "edcd3a6a11491078f10d16183da918649be9597b9354a4b8b80731538df2086b",
      "label": "微型模型设备",
      "description": "本地微型模型（标题与记忆）的推理后端：使用 ONNX 执行提供商，或选择 `mlx` 下载 MLX 权重并通过 mlx-lm 在 Apple silicon 上运行。默认仅使用 CPU 进行 ONNX 推理。环境变量 `PI_TINY_DEVICE` 会覆盖此设置",
      "options": {
        "default": {
          "label": "默认",
          "description": "仅使用 CPU 推理"
        },
        "gpu": {
          "label": "GPU",
          "description": "使用加速提供商（WebGPU/Metal、CUDA 或 DirectML）"
        },
        "cpu": {
          "label": "CPU",
          "description": "仅使用 CPU 推理"
        },
        "mlx": {
          "label": "MLX",
          "description": "通过 mlx-lm 使用 Apple silicon GPU（Python 子进程；macOS arm64）"
        },
        "metal": {
          "label": "Metal",
          "description": "MLX 的别名"
        },
        "webgpu": {
          "label": "WebGPU",
          "description": "WebGPU/Metal 后端"
        },
        "cuda": {
          "label": "CUDA",
          "description": "NVIDIA CUDA（Linux x64）"
        },
        "dml": {
          "label": "DirectML",
          "description": "DirectML 后端（Windows）"
        },
        "coreml": {
          "label": "CoreML",
          "description": "Apple CoreML（需主动启用；可能加载失败）"
        },
        "auto": {
          "label": "自动",
          "description": "让 ONNX Runtime 选择提供商"
        },
        "wasm": {
          "label": "WASM",
          "description": "WebAssembly 后端"
        },
        "webnn": {
          "label": "WebNN",
          "description": "WebNN 后端"
        },
        "webnn-gpu": {
          "label": "WebNN GPU",
          "description": "WebNN GPU 设备"
        },
        "webnn-cpu": {
          "label": "WebNN CPU",
          "description": "WebNN CPU 设备"
        },
        "webnn-npu": {
          "label": "WebNN NPU",
          "description": "WebNN NPU 设备"
        }
      }
    },
    "providers.tinyModelDtype": {
      "sourceHash": "b9f502c582012830474d5c7b38be3891178129c048dbc6cb0393e2efdee9166b",
      "label": "微型模型精度",
      "description": "本地微型模型的 ONNX 量化与精度。默认使用各模型自带的数据类型（q4）；较低精度更快，较高精度更忠实于原始模型。MLX 后端忽略此设置（其仓库已预先量化为 4 位）。环境变量 `PI_TINY_DTYPE` 会覆盖此设置",
      "options": {
        "default": {
          "label": "默认",
          "description": "各模型自带的数据类型（目前为 q4）"
        },
        "q4": {
          "label": "q4",
          "description": "4 位权重；体积最小、速度最快"
        },
        "q4f16": {
          "label": "q4f16",
          "description": "4 位权重与 fp16 激活值"
        },
        "q8": {
          "label": "q8",
          "description": "8 位量化"
        },
        "fp16": {
          "label": "fp16",
          "description": "16 位浮点数；保真度更高、体积更大"
        },
        "fp32": {
          "label": "fp32",
          "description": "全精度；体积最大、速度最慢"
        },
        "int8": {
          "label": "int8",
          "description": "有符号 8 位整数"
        },
        "uint8": {
          "label": "uint8",
          "description": "无符号 8 位整数"
        },
        "bnb4": {
          "label": "bnb4",
          "description": "bitsandbytes 4 位量化"
        },
        "q2": {
          "label": "q2",
          "description": "2 位权重"
        },
        "q2f16": {
          "label": "q2f16",
          "description": "2 位权重与 fp16 激活值"
        },
        "q1": {
          "label": "q1",
          "description": "1 位权重"
        },
        "q1f16": {
          "label": "q1f16",
          "description": "1 位权重与 fp16 激活值"
        },
        "auto": {
          "label": "自动",
          "description": "让 transformers.js 根据设备选择"
        }
      }
    },
    "providers.autoThinkingMaxEffort": {
      "sourceHash": "c3f703997d75f3b1166ffee7391d409abf61e6ebc64b117192393d8325848775",
      "label": "自动思考上限",
      "description": "`auto` 分类器可判定的最高思考强度。`xhigh` 使分类器止于最高档的下一档，因此只有显式使用 `ultrathink` 才会达到 `max`；`max` 允许分类器判定为极特殊的轮次在支持该档位的模型上按最高档计费",
      "options": {
        "xhigh": {
          "label": "xhigh",
          "description": "分类器止于 xhigh（默认）"
        },
        "max": {
          "label": "max",
          "description": "模型支持时，分类器可判定为 max"
        }
      }
    },
    "features.unexpectedStopDetection": {
      "sourceHash": "331f256121ca5d7693bf7c161549415ba8c1a2c3c3e312a5832f9236834a5805",
      "label": "意外停止",
      "description": "当助手在没有可见消息的情况下停止时自动恢复。Smart 还会使用小模型对仅文本停止进行分类",
      "options": {
        "none": {
          "label": "无",
          "description": "已禁用"
        },
        "mechanical": {
          "label": "Mechanical",
          "description": "重试未显示任何助手消息的停止；工具调用除外（默认）"
        },
        "smart": {
          "label": "Smart",
          "description": "Mechanical + 使用小模型对仅文本停止进行分类"
        }
      }
    },
    "providers.kimiApiFormat": {
      "sourceHash": "568f40510429d29583084830145e7db533acb10fd6e608413155bcb0d5f804ca",
      "label": "Kimi API 格式",
      "description": "Kimi Code 提供商的 API 格式（自动跟随实时模型元数据）",
      "options": {
        "auto": {
          "label": "自动",
          "description": "使用模型服务器声明的协议"
        },
        "openai": {
          "label": "OpenAI",
          "description": "api.kimi.com"
        },
        "anthropic": {
          "label": "Anthropic",
          "description": "api.moonshot.ai"
        }
      }
    },
    "providers.openaiWebsockets": {
      "sourceHash": "bb0c9ae976df3bf703f73027886503b0fe0ea7b80d042f21dda07180129780e8",
      "label": "OpenAI Codex WebSockets",
      "description": "仅适用于 OpenAI Codex 模型的 WebSocket 策略",
      "options": {
        "auto": {
          "label": "自动",
          "description": "使用 Codex 模型的默认设置"
        },
        "off": {
          "label": "关闭",
          "description": "为 OpenAI Codex 模型禁用 WebSockets"
        },
        "on": {
          "label": "开启",
          "description": "为 OpenAI Codex 模型强制使用 WebSockets"
        }
      }
    },
    "providers.cacheRetention": {
      "sourceHash": "c86b4a3e6ea2688f2f69e506707bfe5940e57f098d7bbcbb8c630f008ae3149c",
      "label": "提示词缓存保留时间",
      "description": "向支持此功能的提供商（Anthropic、Bedrock、OpenRouter、OpenAI）传递提示词缓存保留时间",
      "options": {
        "auto": {
          "label": "自动",
          "description": "采用提供商默认值：Anthropic OAuth 订阅者会话默认为 1 小时，API 密钥默认为 5 分钟；`PI_CACHE_RETENTION` 仍然生效"
        },
        "short": {
          "label": "短期（5 分钟）",
          "description": "缓存写入费用最低；配合缓存保温，可在空闲时让短期条目保持有效"
        },
        "long": {
          "label": "长期（1 小时及以上）",
          "description": "支持时使用更长的 TTL（Anthropic/Bedrock 为 1 小时，OpenAI GPT-5.6+ Responses 为 12 小时）；写入费用更高，仅在运行期间保温"
        },
        "none": {
          "label": "关闭",
          "description": "禁用提示词缓存和缓存亲和路由"
        }
      }
    },
    "providers.streamFirstEventTimeoutSeconds": {
      "sourceHash": "509b227b3ec20edec257f4b764bafca44c08867634e0ae00fec95ad5fe8addce",
      "label": "模型流首事件超时",
      "description": "等待模型流首个事件的秒数；-1 使用提供商或环境变量的默认值，0 禁用超时监控",
      "options": {
        "0": {
          "label": "关闭",
          "description": "禁用首事件超时"
        },
        "300": {
          "label": "5 分钟"
        },
        "600": {
          "label": "10 分钟"
        },
        "1800": {
          "label": "30 分钟"
        },
        "-1": {
          "label": "自动",
          "description": "使用提供商默认值和 PI_* 超时环境变量"
        }
      }
    },
    "providers.streamIdleTimeoutSeconds": {
      "sourceHash": "9e3364b6bef8f95818a8fbda1c5aefa0113139756d88ce925f706b07c8dd2285",
      "label": "模型流空闲超时",
      "description": "模型流在事件之间可保持无输出的秒数；-1 使用提供商或环境变量的默认值，0 禁用超时监控",
      "options": {
        "0": {
          "label": "关闭",
          "description": "禁用空闲超时"
        },
        "300": {
          "label": "5 分钟"
        },
        "600": {
          "label": "10 分钟"
        },
        "1800": {
          "label": "30 分钟"
        },
        "-1": {
          "label": "自动",
          "description": "使用提供商默认值和 PI_* 超时环境变量"
        }
      }
    },
    "providers.openrouterVariant": {
      "sourceHash": "ae66cd328d57b656c6687c81c8fff21e12f1a55122b76242ab4e53a1bd099665",
      "label": "OpenRouter 路由",
      "description": "附加到 OpenRouter 模型 ID 的默认路由变体后缀（选择器已指定变体时，以选择器为准）",
      "options": {
        "default": {
          "label": "默认",
          "description": "不添加后缀；使用 OpenRouter 的默认路由"
        },
        "nitro": {
          "label": ":nitro",
          "description": "优先考虑吞吐量和最低延迟"
        },
        "floor": {
          "label": ":floor",
          "description": "优先选择价格最低的可用提供商"
        },
        "online": {
          "label": ":online",
          "description": "启用 OpenRouter 的网页搜索插件"
        },
        "exacto": {
          "label": ":exacto",
          "description": "精选的高质量提供商（仅为部分模型定义）"
        }
      }
    },
    "providers.fetch": {
      "sourceHash": "ba93d86e172e3d9f8bd8114e32b243331e766841e247fc59bec342aae0ac016b",
      "label": "网页读取提供商",
      "description": "`fetch`/`read` URL 工具的网页读取后端优先级",
      "options": {
        "auto": {
          "label": "自动",
          "description": "优先级：local > parallel > firecrawl > jina"
        },
        "local": {
          "label": "本地",
          "description": "进程内网页读取引擎（始终可用）"
        },
        "parallel": {
          "label": "Parallel",
          "description": "需要 `PARALLEL_API_KEY`"
        },
        "firecrawl": {
          "label": "Firecrawl",
          "description": "需要 `FIRECRAWL_API_KEY`"
        },
        "jina": {
          "label": "Jina",
          "description": "使用 r.jina.ai 网页读取服务（`JINA_API_KEY` 可选）"
        }
      }
    },
    "providers.webKeyless": {
      "sourceHash": "286dfef2dc79e53f47803b3fb124e2f4054e4e2d8a7453abaf882431a2fbd304",
      "label": "免密钥网页服务",
      "description": "允许网页搜索与 URL 读取使用无需你凭据的第三方服务：免密钥的 Parallel、Exa、Firecrawl、Keenable 与 Perplexity，Jina 读取器，以及抓取式搜索引擎（Startpage、DuckDuckGo、Ecosia、Google、Mojeek、Hacker News）。关闭后只运行你已配置的服务"
    },
    "providers.openaiExternalWebAccess": {
      "sourceHash": "41596ee8aeb4fa67bd6c7f07987535a7a277beb1ad88f5ec37d768894b06967c",
      "label": "OpenAI 实时网页搜索",
      "description": "允许 OpenAI API 的网页搜索获取实时页面。关闭后只搜索 OpenAI 的缓存索引，医疗模型只搜索其临床索引。"
    },
    "providers.anthropic.cacheKeepalive": {
      "sourceHash": "e0f977a07d65aa7a5fa3402ffb88dc6f1dbb3d9bc12c9d2c403c8d95d4160e82",
      "label": "Anthropic 缓存保活",
      "description": "你操作期间每 30 秒续期一次，保持 Claude 订阅会话的 1 小时提示词缓存可用（账号支持 Anthropic `cache-keepalive-2026-09-03` Beta 时生效）。启用续期后，缓存约在最后一次续期的 5 分钟后过期，默认过期时间则是最后一次请求的 1 小时后。"
    },
    "codexResets.autoRedeem5h": {
      "sourceHash": "7b0952ce3dbd2f0f95f986ec654034843cb09071fb3ae3b3f8caf0a422a1c221",
      "label": "Codex 自动兑换已保存的重置额度（5h）",
      "description": "账号仅因 5 小时窗口被阻塞，或即将过期额度的用量最满聊天窗口为 5h 时，消耗已保存的 Codex 重置额度。unset 在消耗前询问，未经询问绝不消耗；yes 不经询问直接消耗；no 绝不消耗",
      "options": {
        "unset": {
          "label": "未设置",
          "description": "消耗前询问；未经询问绝不消耗"
        },
        "yes": {
          "label": "是",
          "description": "不经询问直接消耗符合条件的已保存重置额度"
        },
        "no": {
          "label": "否",
          "description": "绝不为此窗口消耗已保存的重置额度"
        }
      }
    },
    "codexResets.autoRedeemWeekly": {
      "sourceHash": "9a795d3b2c9c5366ad6d11ab13af1456ac6deb003913286581b32b25f284eb13",
      "label": "Codex 自动兑换已保存的重置额度（每周）",
      "description": "账号因每周窗口被阻塞，或即将过期额度的用量最满聊天窗口为每周窗口时，消耗已保存的 Codex 重置额度。仅凭短暂 429 等待时间得知的阻塞，须两个 Codex 窗口设置均允许。unset 在消耗前询问，未经询问绝不消耗；yes 不经询问直接消耗；no 绝不消耗",
      "options": {
        "unset": {
          "label": "未设置",
          "description": "消耗前询问；未经询问绝不消耗"
        },
        "yes": {
          "label": "是",
          "description": "不经询问直接消耗符合条件的已保存重置额度"
        },
        "no": {
          "label": "否",
          "description": "绝不为此窗口消耗已保存的重置额度"
        }
      }
    },
    "codexResets.minBlockedMinutes": {
      "sourceHash": "d5a3f20cee6e2e9839af292ca27c89c7be19e804347e8ff9a373c61a4eb0edf5",
      "label": "Codex 自动兑换最短阻塞时间",
      "description": "仅当自然解除阻塞时间——已耗尽的 5h/每周窗口中最晚的重置时间——距离现在至少还有这么多分钟时，才自动兑换（不要为缩短短暂等待而消耗稀缺额度）。调高此值（如 360）可忽略仅由 5h 窗口造成的阻塞"
    },
    "codexResets.keepCredits": {
      "sourceHash": "aaed54eb514fe019b2d3c438cd4a9bfc025d1fe2a8d6bdcebdbd98730a4b7ffd",
      "label": "Codex 自动兑换保留额度",
      "description": "绝不自动消耗到低于此数量的已保存重置额度（0 = 最后一个额度也可以自动消耗）。即将过期的额度不受此限制——保留一个会过期的额度并无保留作用"
    },
    "codexResets.salvageHorizonHours": {
      "sourceHash": "efd62d6b11839a167ec6bbb8f47081a81b9e80b68c8dfc586ca7884d47103cc3",
      "label": "Codex 重置额度挽回时限",
      "description": "启用自动兑换后，当已保存的 Codex 重置额度将在所设小时数内过期，且任一聊天窗口有值得恢复的用量时，消耗该额度。0 禁用提前挽回；5 分钟内到期的额度仍会尝试使用，不受用量限制"
    },
    "codexResets.expirySalvage": {
      "sourceHash": "1aae74f9a7db163379468d229ef4d4e50d274c3e64f0d3ed933c731836aee591",
      "label": "挽回即将过期的 Codex 重置额度",
      "description": "即使聊天用量窗口都未耗尽，也消耗即将过期的已保存 Codex 重置额度（完整重置会放弃每周窗口的剩余额度并重新开始计时）。关闭后，自动兑换只恢复额度已耗尽、无法使用的账户，到期额度会失效，最后 5 分钟也不会尝试挽回"
    },
    "provider.appendOnlyContext": {
      "sourceHash": "c98ee8534acca533b8567ff2722eb49f8305266bf8dbdfdb5bcfcac9ac1da978",
      "label": "仅追加上下文",
      "description": "缓存系统提示词和工具规范，并维护仅追加的消息日志，使提供商前缀缓存（DeepSeek、Xiaomi/SGLang、Anthropic）达到最高命中率；自动为已知的前缀缓存提供商启用",
      "options": {
        "auto": {
          "label": "自动",
          "description": "为已知的前缀缓存提供商启用（推荐）"
        },
        "on": {
          "label": "开启",
          "description": "始终启用仅追加上下文"
        },
        "off": {
          "label": "关闭",
          "description": "禁用仅追加上下文"
        }
      }
    },
    "exa.enabled": {
      "sourceHash": "5a66dfa0a96cf97339fd5cfd18e9eb1407acb26cac80740917120ddc7481d936",
      "label": "Exa",
      "description": "启用 Exa 网页搜索提供商"
    },
    "exa.searchDelayMs": {
      "sourceHash": "03b8b528a370b1d198a16cdcade9669031441eaf69f113f043dbe03704796db8",
      "label": "Exa 搜索延迟",
      "description": "Exa 网页搜索请求之间的最短延迟（毫秒）；设为 0 可禁用限速"
    },
    "searxng.endpoint": {
      "sourceHash": "fde08e7f87eb56f04a268c87b7e20e8fe6e223f9623dda54602f575cd85e556c",
      "label": "SearXNG 端点",
      "description": "用于网页搜索的自托管 SearXNG 实例的基础 URL"
    },
    "extensionHandlers.toolCallTimeoutMs": {
      "sourceHash": "551d60ebd73f65ea6878dd7f2a3f7292931a7f3ea46fea182406d2cfaf6421cb",
      "label": "工具调用处理程序超时（ms）",
      "description": "扩展 tool_call 处理程序在主动工作期间的超时时间，须为有限正数；无效值使用 30000ms，等待 OMP 所有的对话框的时间不计入其中"
    },
    "extensionHandlers.modeControl": {
      "sourceHash": "e229c6143906617714997af05599dd04b50c7243eb50892ab66ad39472af3f77",
      "label": "扩展模式控制",
      "description": "允许扩展通过 ctx.sessionModes.set() 进入和退出 plan、vibe、goal 和 loop 模式；读取模式状态仍然可用"
    },
    "extensionRenderers.assistantText": {
      "sourceHash": "f96bed6b9133fe121a1bb775dfe1f12e1121590479f8b7f9020e2a893fc337fe",
      "label": "扩展回复渲染器",
      "description": "允许扩展改变助手回复的绘制方式、原位重绘回复，并接收其自身链接上的点击；会话、导出和模型上下文仍保留原始回复"
    },
    "dev.autoqa": {
      "sourceHash": "b7856e2838dce38ad71ac3d0fc65b20a31def0d6d17c7fd11fa3ec73dda5f639",
      "label": "自动 QA",
      "description": "自动报告工具问题（`report_issue`）。默认开启；首次报告时会征求同意，拒绝后将禁用报告，直至明确重新启用"
    },
    "dev.autoqaPush.endpoint": {
      "sourceHash": "0052808da5e30bce03ee74bfce70aeb4d07528a7ad6c1d8e7cb30f0e1301d2c4",
      "label": "自动 QA 推送端点",
      "description": "接收自动 QA JSON 报告的完整 URL（默认 https://qa.omp.sh/v1/grievances）"
    },
    "composer.tokenRate": {
      "sourceHash": "6f7ca805d3fcd878c1d7098b3c63be4aa5973289e7b18f8fdbf4a9c8c0eee093",
      "label": "生成速率",
      "description": "显示实时生成速率（tok/s）：位于工作状态行的会话标题旁，或原生输入框栏的思考级别后，后者会在轮次之间保留最后一次读数。根据流式增量估算，并在每条消息完成时按提供商计费的输出 token 数校正"
    },
    "tui.reactions": {
      "sourceHash": "049f992873a3508b160cc0f291f7b5ac0e9879ef704f83cfc486d8aa8f569ec8",
      "label": "智能体回应表情",
      "description": "邀请智能体在你的消息气泡上添加表情徽标，以回应这条消息"
    },
    "tui.screen": {
      "sourceHash": "db3a7b51718a2f0e209158dad049795c359cb3df40a0158c80f96ac6b935e15c",
      "label": "终端显示模式",
      "description": "普通终端中绘制会话的位置（Tern 自行绘制）：行内模式把对话记录留在终端回滚缓冲区，全屏模式使用备用屏幕，输入框固定在底部，在 omp 内用 PgUp/PgDn、Ctrl+Home/Ctrl+End 或鼠标滚轮浏览对话。退出时将对话写回终端，关闭“全屏退出时写回对话”可跳过。拖动选择文本，双击选词，三击选行。{shift}+拖动（iTerm2 中用 Option+拖动）绕过 omp 的选择处理",
      "descriptionSource": "Where the session draws in a plain terminal (Tern draws its own): inline keeps the transcript in terminal scrollback; fullscreen uses the alternate screen with the composer pinned to the bottom and the transcript scrolled in omp (PgUp/PgDn, Ctrl+Home/Ctrl+End, mouse wheel), written to the terminal on exit unless Fullscreen Exit Transcript is off. Drag to select text; double-click selects a word, triple-click a line. {shift}+drag (Option+drag in iTerm2) bypasses omp selection",
      "options": {
        "inline": { "label": "行内", "description": "在 Shell 提示符下方绘制，已完成的输出进入终端回滚缓冲区" },
        "fullscreen": { "label": "全屏", "description": "使用备用屏幕，输入框固定在底部，在 omp 内滚动对话记录" }
      }
    },
    "tui.copyOnSelect": {
      "sourceHash": "e2cd3537a5a62aa544668e602999c0703fa007ca0e6c63a34365a6a3988f8d09",
      "label": "全屏选中即复制",
      "description": "在全屏模式下选中文本后，松开鼠标即复制（默认开启）"
    },
    "tui.wheelLines": {
      "sourceHash": "d3e0e1bf1e88ade4045456435827c99038a318ae0109b6bc120fd8cbc58ca1d9",
      "label": "全屏滚轮行数",
      "description": "全屏模式下每次滚轮事件滚动的行数。0 表示随手势速度调整"
    },
    "tui.fullscreenMouse": {
      "sourceHash": "8962a2ce191a2fba7dcad32ae5b0d99c1555cbcec2e5fbbff8a44fb9d51aa1ff",
      "label": "全屏鼠标操作",
      "description": "用鼠标选择对话文本、操作滚动条和滚轮。关闭后由终端处理文本选择，改用键盘滚动"
    },
    "tui.exitTranscript": {
      "sourceHash": "bc40c0a57d064e059a5c431262429731541505f29011174d5eec1e014f44653f",
      "label": "全屏退出时写回对话",
      "description": "退出时把对话记录写入普通屏幕。关闭后直接恢复原屏幕，省略追加内容"
    },
    "tui.scrollbar": {
      "sourceHash": "f694fc490ec1e500f7c88cca93df8ce919e18da417826c83cc56b5767bfa729f",
      "label": "全屏滚动条",
      "description": "全屏模式下，内容超出可视区域时显示滚动条（默认开启）"
    },
    "tui.showLinkUrl": {
      "sourceHash": "5972bbde589ac604c0f4e0d4af4959bdf569bf69b1218281af3953262dc5fe46",
      "label": "显示链接 URL",
      "description": "在有链接文字的 Markdown 链接后用括号显示目标 URL。关闭后，仅在终端支持点击链接文字时隐藏 URL"
    },
    "tui.titleSpinner": {
      "sourceHash": "f55f47a85e46f39b5907600126c0751711352391eb386d9e032373c5cb08e735",
      "label": "终端标题旋转指示器",
      "description": "终端标题中工作状态指示器的字形：居中盲文轮转、经典盲文轮转、月相盈亏、单点循环或兼容 ASCII 的线条",
      "options": {
        "centered": { "label": "居中", "description": "三点字形 ⠙⠸⢰⣠ 绕整个字格循环，与标题对齐居中（默认）" },
        "braille": {
          "label": "盲文",
          "description": "经典的 ⠋⠙⠹ 轮转，在标题旁偏上显示"
        },
        "pulse": {
          "label": "脉动",
          "description": "月相从 ○◑● 逐渐填满，再逐渐变空"
        },
        "dots": {
          "label": "圆点",
          "description": "单个盲文圆点循环切换"
        },
        "line": {
          "label": "线条",
          "description": "使用 ASCII 字符 `- \\ | /`，适用于不含盲文字形的字体"
        }
      }
    },
    "tui.mouse": {
      "sourceHash": "a68899903591913b965c855d9cf236a36810dfd952378254e965e2f1468575f8",
      "label": "鼠标点击聚焦",
      "description": "在主会话中捕获鼠标点击，使实时子 Agent 卡片和 HUD 行可通过点击聚焦，并在悬停时高亮目标。扩展所属链接上的点击会传给对应扩展，也可用链接提示键选择链接。开启后，原生文本选择改为 {shift}+拖动。行内模式下，终端会把滚轮事件上报给 omp，原生滚轮滚动停止，请用终端的键盘回滚按键，或关闭此项",
      "descriptionSource": "Capture mouse clicks in the main session so live subagent cards and HUD rows focus on click, with a hover highlight on the target, and clicks on extension-owned links reach their extension (the link-hint key picks them without the mouse). Native text selection becomes {shift}+drag while on, and in inline mode mouse capture stops native wheel scrolling — the terminal reports wheel ticks to omp instead — so scroll with the terminal's keyboard scrollback keys, or turn this off"
    },
    "display.pinnedAgents": {
      "sourceHash": "01fb7f1651c02d82ca1765bf78b136248dd7cb94fe686af3beb2451d8bf3c16c",
      "label": "固定智能体列表",
      "description": "在编辑器上方固定显示运行中的智能体跳转列表（`off` 隐藏；`collapsed` 显示少量行及展开控件；`full` 显示全部）",
      "options": {
        "off": {
          "label": "关闭",
          "description": "隐藏固定跳转列表"
        },
        "collapsed": {
          "label": "折叠",
          "description": "显示少量行及展开控件"
        },
        "full": {
          "label": "完整",
          "description": "始终列出所有运行中的智能体"
        }
      }
    },
    "display.showTurnTime": {
      "sourceHash": "2054d1659068a18833574ff26edd6727a0f6996ad12a3f44b34f0e60f6d53756",
      "label": "显示轮次耗时",
      "description": "在助手消息的用量行中显示从提示词提交到交还控制权的总耗时（包括工具调用）"
    },
    "skillful": {
      "sourceHash": "ec1baf2583370639bf534118f525772373881dfc98f9b19a54ea336c632add50",
      "label": "在提示词中列出技能",
      "description": "在系统提示词中列出可用技能；关闭可节省上下文，并可通过 `/skillful` 在每个会话中切换"
    },
    "retry.waitForUsageReset": {
      "sourceHash": "c6bf4010201b9d9c307f3cee044359d6f3749d4d3f3ac29e2aa2db4f3f7547e6",
      "label": "等待用量重置",
      "description": "在 retry.maxDelayMs 以内的用量限额等待本来就允许。开启后，当提供商报告重置时间（例如 5 小时或每周配额窗口）时，也会超过该上限继续等待。可按 {escape} 中止等待，但等待也会阻塞子 Agent，因此无人值守运行时请保持关闭",
      "descriptionSource": "Usage-limit waits within retry.maxDelayMs are already allowed. Enable this to also wait past that cap when the provider reports a reset time, such as a 5-hour or weekly quota window. Waits are abortable ({escape}) but also hold subagents, so leave off for unattended runs."
    },
    "advisor.maxNotesPerUpdate": {
      "sourceHash": "1acd05877cd50725142ce37bb4cb20d05aa80cc68608d884aabea28b254cea98",
      "label": "Advisor 每次更新建议上限",
      "description": "每次 Advisor 提示词更新最多接受的非阻塞性建议条数（1–32；界面提供 1–5 的快捷选项），阻塞性问题不受此限制",
      "options": {
        "1": {
          "label": "1 条建议",
          "description": "严格防止建议刷屏"
        },
        "2": { "label": "2 条建议" },
        "3": { "label": "3 条建议" },
        "4": {
          "label": "4 条建议",
          "description": "适用于前沿推理模型；默认"
        },
        "5": { "label": "5 条建议" }
      }
    },
    "advisor.evictStaleResults": {
      "sourceHash": "195ccd837d8a7ab853c49e5534d9b077ffef0deb23a767e30787d81fd43aaf21",
      "label": "Advisor 清除旧结果",
      "description": "每次审查前，将 Advisor 较早审查中的 `read` / `grep` / `glob` 输出替换为简短占位内容，保留最新一次审查"
    },
    "btw.inject": {
      "sourceHash": "1bea9a566bd1bcccd9816043ad68ab3def5d88b3eeb0e18516e23b77184b8936",
      "label": "/btw 引导提示词注入",
      "description": "向 /btw 请求引导提示词时，它会在 <inject> 标签中起草，并在回答中高亮显示；按 Alt+I（app.btw.inject）可将其发送到主会话"
    },
    "tui.vimMode": {
      "sourceHash": "2755d9814c578d024ad2d3ed24c7a0ad3038244ad831da526edee30e2b433b95",
      "label": "Vim 编辑模式",
      "description": "以模式切换方式编辑提示词。{escape} 退出插入模式；普通模式支持 hjkl、0、$、^、w、b、e、gg、G、计数、x/D/C、dd/yy、p 和 u；操作符可配合移动或文本对象（diw、ca(、dap）；v/V 开始可视选择，y 复制，d 删除",
      "descriptionSource": "Modal prompt editing. {escape} leaves Insert mode; Normal mode has hjkl, 0, $, ^, w, b, e, gg, G, counts, x/D/C, dd/yy, p and u; operators take motions or text objects (diw, ca(, dap); v/V start a Visual selection that y copies and d deletes"
    },
    "tui.vimModeDisplay": {
      "sourceHash": "dccc950d2bb997cb02277d145feeec8c3766aa64d593a500658b1efd92026b76",
      "label": "Vim 模式指示器",
      "description": "当前 Vim 模式在状态栏中的显示方式",
      "options": {
        "text": {
          "label": "文本",
          "description": "完整模式名称：NORMAL、INSERT、VISUAL、V-LINE、REPLACE"
        },
        "icon": {
          "label": "图标",
          "description": "每个模式使用一个紧凑字形"
        },
        "none": {
          "label": "隐藏",
          "description": "不显示模式；正在输入的命令仍会通过“Vim 显示命令”显示"
        }
      }
    },
    "tui.vimShowCommand": {
      "sourceHash": "98bcf6cdae3975a7115f2ebb6ee42ed0e0a83697020b2b86ea863f324bb58708",
      "label": "Vim 显示命令",
      "description": "像 Vim 的 showcmd 一样，在状态栏中显示正在输入的命令：在输入最后一个 d 之前显示 15d。即使模式指示器已隐藏也会显示"
    },
    "tui.vimYankToClipboard": {
      "sourceHash": "2159824e0056b56d0cd13d5294a0905a5882143d1022666a1c96d887f40312af",
      "label": "Vim 复制同步到剪贴板",
      "description": "每次 Vim 复制（yank）也会复制到系统剪贴板，与 Vim 设置 clipboard=unnamed 时相同。关闭时：只有 \"+y 和 \"*y 会复制到剪贴板"
    },
    "tui.vimStartMode": {
      "sourceHash": "08588f66f8da70cab6274c8eba4518acabfe4da1064fd380b1e00aa08c17c7e0",
      "label": "Vim 起始模式",
      "description": "每条新提示词开始时所处的模式：启动时、每次发送消息后，以及对话框文本框中",
      "options": {
        "insert": {
          "label": "插入",
          "description": "可直接输入；按 Escape 进入普通模式"
        },
        "normal": {
          "label": "普通",
          "description": "从 Vim 命令开始；按 i、a、o 等键开始输入"
        }
      }
    },
    "loop.conditionTimeoutMs": {
      "sourceHash": "0f388024842816ed0a08e04b3e9d723c3494745bb165cc2fe730ce50045daf7f",
      "label": "循环条件超时 (ms)",
      "description": "等待 `/loop --while` / `--until` 条件命令的最长时间，超时后将其视为故障并停止循环。设为 0 可无限等待",
      "options": {
        "0": {
          "label": "不限"
        },
        "10000": {
          "label": "10 秒"
        },
        "30000": {
          "label": "30 秒"
        },
        "120000": {
          "label": "2 分钟"
        }
      }
    },
    "composer.recallClearedDrafts": {
      "sourceHash": "b97ce4e8be047d3067299a8f5bec2502020cd78e1c9314dd19814876c2ba4676",
      "label": "找回已清空草稿",
      "description": "将用 {clear} 清除的草稿保留在本地 {history} 历史中，直至退出；关闭后仅影响后续清除的草稿",
      "descriptionSource": "Keep drafts cleared with {clear} in local {history} history until exit; disabling affects future clears",
      "byPlatform": {
        "darwin": {
          "sourceHash": "6a46e7a2402b8d14feb3fea3f825e5ebce6c6634448f0a0c320817cdcd393f68",
          "label": "找回已清空草稿",
          "description": "将用 {clear} 清除的草稿保留在本地 {history} 历史中，直至退出；关闭后仅影响后续清除的草稿",
          "descriptionSource": "Keep drafts cleared with {clear} in local {history} history until exit; disabling affects future clears"
        }
      }
    },
    "input.bareExitOnEmptySession": {
      "sourceHash": "5143902fd8155a85a4ed148162454b47424ba5dea9c1dc56c962e5e1e245d60f",
      "label": "空会话直接退出",
      "description": "在首条消息之前提交仅含 `exit`、`quit` 或 `q` 的输入（不区分大小写），直接退出而不是向模型发送提示词"
    },
    "input.confirmExit": {
      "sourceHash": "f3638f0fa8904672fc62652245c228297bca67c889ba9b83eab821b2a64d570e",
      "label": "退出确认",
      "description": "在编辑器为空时按 {quit}，可立即退出、要求短时间内再按一次，或弹出确认提示",
      "descriptionSource": "What {quit} on an empty editor does before quitting: nothing (quit at once), require a second press within a moment, or ask for confirmation",
      "byPlatform": {
        "darwin": {
          "sourceHash": "2a66b878eacc6f0b948e14fee3bc5ea6776c713a152e20b1c294b45da50ff68e",
          "label": "退出确认",
          "description": "在编辑器为空时按 {quit}，可立即退出、要求短时间内再按一次，或弹出确认提示",
          "descriptionSource": "What {quit} on an empty editor does before quitting: nothing (quit at once), require a second press within a moment, or ask for confirmation"
        }
      }
    },
    "input.confirmClear": {
      "sourceHash": "6df514d815df3f5c4435d53c4823f9c7e97397e5ae63cc7afe3623d21417db96",
      "label": "清空输入确认",
      "description": "在提示词非空时按 {clear}，可立即清空、要求短时间内再按一次，或弹出确认提示",
      "descriptionSource": "What {clear} on a non-empty prompt does before clearing it: nothing (clear at once), require a second press within a moment, or ask for confirmation",
      "byPlatform": {
        "darwin": {
          "sourceHash": "183cc6e3b722ebd7a36fe95c5304177e55ec07d582387e635d40d82f8f5e31fa",
          "label": "清空输入确认",
          "description": "在提示词非空时按 {clear}，可立即清空、要求短时间内再按一次，或弹出确认提示",
          "descriptionSource": "What {clear} on a non-empty prompt does before clearing it: nothing (clear at once), require a second press within a moment, or ask for confirmation"
        }
      }
    },
    "input.confirmInterrupt": {
      "sourceHash": "81c82226af1c81999cc86069ace66e1f9c29a03001472df994d139ddf781c018",
      "label": "停止轮次确认",
      "description": "主 Agent 正在处理轮次时，按 {escape} 会先询问是否停止。停止控件仍会立即停止该轮次",
      "descriptionSource": "{escape} on a running main-agent turn asks before stopping it; the stop control still stops at once"
    },
    "input.bareSlashCommands": {
      "sourceHash": "22ff29c8955034cd6668a5cd1ec342c44a01b7aa5207916dfa0e9a05e5e187ef",
      "label": "省略斜杠执行命令",
      "description": "提交仅含命令名称、不带开头 `/` 的输入（例如 `model`、`compact`），即可执行对应斜杠命令；会话已有消息时，需按两次 Enter 确认"
    },
    "magicKeywords.jevify": {
      "sourceHash": "13d2e210aba3b4ad7c58860a5092298775bfeb1090b0c63cf7df540e70db332a",
      "label": "Jevify 关键词",
      "description": "允许单独使用的 `jevify` 追加其隐藏的批量判定分类提示"
    },
    "skills.registryUrl": {
      "sourceHash": "200d719bfb211f0a94c1b7ab1091c503171445d23ea07ea7d1dd872ea03c0fe5",
      "label": "技能注册服务",
      "description": "`omp skill` 用于安装、搜索和发布技能的 Skillshare 注册服务（`https://host[:port]`）"
    },
    "collab.autoStart": {
      "sourceHash": "31c607b239cb23c1135ac9d295cb748b09d91961d17b32c446cfdde10480733a",
      "label": "自动启动",
      "description": "每个交互式会话启动时，通过 `collab.relayUrl` 托管并发布到本地注册表（`omp collab list`）；切换会话时更换房间",
      "options": {
        "off": {
          "label": "关闭",
          "description": "仅在运行 `/collab` 时共享"
        },
        "view": {
          "label": "查看",
          "description": "自动托管；注册表提供仅供查看的链接（`omp collab link --view`）"
        },
        "control": {
          "label": "控制",
          "description": "自动托管；注册表提供可向会话发送提示词的控制链接"
        }
      }
    },
    "stream.serverUrl": {
      "sourceHash": "e10882886e0fe7cf46f0fadb98eeff1582720fb830505b2794c0922e50a80583",
      "label": "直播服务器",
      "description": "`omp stream` 使用的直播服务器（`https://host[:port]`）；观众可在 `<base>/<your Stencil username>` 观看，其中后者为你的 Stencil 用户名"
    },
    "stream.redactPatterns": {
      "sourceHash": "7f4b864bed280004a737464a6a4474cd7ec9623a2b20aef26f78d19f4f6c0ed3",
      "label": "额外脱敏模式",
      "description": "除环境变量、`secrets.yml` 中的值和内置凭据格式外，还会对每一行直播内容中匹配这些额外正则表达式的内容进行脱敏"
    },
    "compaction.experimentalContextManagement": {
      "sourceHash": "5c17f992bba9bbeb54b5da3f247078e2c611710e68bb0cba5a9021f8b69f19d0",
      "label": "笔记支持的上下文窗口（实验性）",
      "description": "跨上下文窗口保留持久笔记和可搜索的原始历史记录"
    },
    "sharpshooter.model": {
      "sourceHash": "3013b8f5bec1695adf5e27718283ad929533280958a8d82488de34574f7e5631",
      "label": "Sharpshooter 模型",
      "description": "用于提取与整合的模型选择器；留空时使用 `smol` 角色"
    },
    "ttsr.judge": {
      "sourceHash": "38f231f5e83342a5b0840ce2b9b2011fb10c0193156bd94639f5d1fd354ef323",
      "label": "模型判定规则",
      "description": "针对已完成的回复、推理和工具调用，向 `judge` 模型角色询问每条 `question` 规则的问题；回答为肯定时，将该规则作为警告注入",
      "options": {
        "auto": {
          "label": "自动",
          "description": "仅当 `judge` 角色解析为原生 TypeSafe jev 模型时进行判定"
        },
        "on": {
          "label": "开启",
          "description": "始终进行判定，无论 `judge` 角色解析为哪个模型"
        },
        "off": {
          "label": "关闭",
          "description": "从不进行判定；问题规则保持不生效"
        }
      }
    },
    "providers.openaiLiveSteering": {
      "sourceHash": "bcd975ff6d66fcbddc9ba9f1b653f212c50d1d5eb56dfe96ee295c00a1c042ad",
      "label": "OpenAI 实时引导",
      "description": "通过 Codex WebSocket，将 GPT-6 回复流式输出期间输入的消息直接送入该回复，而不是等待下一个工具边界"
    },
    "providers.cacheWarming": {
      "sourceHash": "5b6489151ec4344b476990d8e4aa15da3cd6eee7f8733fb6100352d0e9df3f04",
      "label": "缓存保温",
      "description": "在上一次请求的提示词缓存条目即将过期前刷新它（Anthropic 使用 max_tokens 0 预热，其他情况以 1 token 输出重放）",
      "options": {
        "off": {
          "label": "关闭",
          "description": "禁用缓存保温"
        },
        "streaming": {
          "label": "运行期间",
          "description": "在工具长时间执行时保护高成本前缀；代理结束运行后停止"
        },
        "idle": {
          "label": "空闲期间",
          "description": "预期节省仍高于成本下限时，也在两次运行之间刷新 5 分钟缓存条目"
        }
      }
    },
    "providers.cacheWarmingStrategy": {
      "sourceHash": "55f2b60221283c367bf2b221916a6fafd57831738205111a9cd781c3820e7d67",
      "label": "缓存保温策略",
      "description": "刷新不再划算后如何衔接长时间工具调用：在缓存过期前压缩历史，或任其过期",
      "options": {
        "auto": {
          "label": "自动",
          "description": "刷新支出不超过更便宜的重建成本时持续刷新，之后压缩大型提示词或任缓存条目过期"
        },
        "keepalive": {
          "label": "保持存活",
          "description": "从不压缩；持续刷新直到不再划算"
        },
        "compact": {
          "label": "压缩",
          "description": "提示词达到衔接压缩阈值后，在首次决策时即压缩"
        }
      }
    },
    "providers.cacheWarmingCompactPercent": {
      "sourceHash": "518091892cf3a7bba501828e086354cdc56dd59bd90dc2cff54622dc97596767",
      "label": "缓存衔接压缩百分比",
      "description": "提示词须达到上下文窗口的该比例，长时间工具调用才可通过压缩衔接；与 token 数限制取较低者",
      "options": {
        "40": { "label": "40%" },
        "50": { "label": "50%" },
        "60": { "label": "60%" },
        "70": { "label": "70%" },
        "80": { "label": "80%" }
      }
    },
    "providers.cacheWarmingCompactTokens": {
      "sourceHash": "44c7f9ecf9806049db54123dc94b809a3e45638e2e097b66133b36ccf5049c15",
      "label": "缓存衔接压缩 token 数",
      "description": "提示词达到该 token 数后，长时间工具调用才可通过压缩衔接；与窗口百分比取较低者",
      "options": {
        "50000": { "label": "50K token" },
        "100000": { "label": "100K token" },
        "150000": { "label": "150K token" },
        "200000": { "label": "200K token" },
        "300000": { "label": "300K token" }
      }
    },
    "claudeResets.autoRedeem5h": {
      "sourceHash": "ea7f3ae8d3c5d6996d504d7a10b917a6eafe1b46ade0fc90c4c4568399e47b73",
      "label": "Claude 自动兑换已保存的重置（5h）",
      "description": "仅因 5 小时限额被阻断，或即将到期重置所覆盖的最满限额为 5h 时，消耗 Claude Cedar 或 Juniper 重置。unset 在消耗前询问，未经询问绝不消耗；yes 不经询问直接消耗；no 绝不消耗",
      "options": {
        "unset": {
          "label": "未设置",
          "description": "消耗前询问；未经询问绝不消耗"
        },
        "yes": {
          "label": "是",
          "description": "不经询问直接消耗符合条件的已保存重置"
        },
        "no": {
          "label": "否",
          "description": "绝不为此窗口消耗已保存的重置"
        }
      }
    },
    "claudeResets.autoRedeemWeekly": {
      "sourceHash": "70053e1e5cead287bbe7cbba679a2e3357b730b6f1861270eb723b2b992e3bae",
      "label": "Claude 自动兑换已保存的重置（每周）",
      "description": "因每周限额或特定模型限额被阻断，或即将到期重置所覆盖的最满限额为每周限额时，消耗 Claude Cedar 重置。unset 在消耗前询问，未经询问绝不消耗；yes 不经询问直接消耗；no 绝不消耗",
      "options": {
        "unset": {
          "label": "未设置",
          "description": "消耗前询问；未经询问绝不消耗"
        },
        "yes": {
          "label": "是",
          "description": "不经询问直接消耗符合条件的已保存重置"
        },
        "no": {
          "label": "否",
          "description": "绝不为此窗口消耗已保存的重置"
        }
      }
    },
    "claudeResets.autoRedeemFable": {
      "sourceHash": "382c0f97d50b5bfa97963c54955f21f192b504d10722b9702d7b2817e521f463",
      "label": "Claude 自动兑换 Fable 重置",
      "description": "消耗 Claude Fable 发布期重置，它会恢复 Fable 每周用量及 5 小时窗口。这类重置仅受此设置控制。unset 在消耗前询问，未经询问绝不消耗；yes 不经询问直接消耗；no 绝不消耗",
      "options": {
        "unset": {
          "label": "未设置",
          "description": "消耗前询问；未经询问绝不消耗"
        },
        "yes": {
          "label": "是",
          "description": "不经询问直接消耗符合条件的已保存重置"
        },
        "no": {
          "label": "否",
          "description": "绝不为此窗口消耗已保存的重置"
        }
      }
    },
    "claudeResets.minBlockedMinutes": {
      "sourceHash": "92d5083c31169533e3c215dffcfe0d8ce1d2c015544ae2e8bbb2abd4215cfee2",
      "label": "Claude 自动兑换最短阻断时间",
      "description": "仅当自然解除阻断的时间（已耗尽且受覆盖的各额度窗口中最晚的重置时间）至少还相隔所设分钟数时，才自动兑换；仅重置 5 小时限额的次数绝不用于每周限额或特定模型限额造成的阻断"
    },
    "claudeResets.keepCredits": {
      "sourceHash": "e011ed7107e11bb6d0bbffe6588bfa0c4598f1aa4d597a5882158639a6b94a6c",
      "label": "Claude 自动兑换保留次数",
      "description": "至少保留所设数量的 Claude 重置次数（0 允许自动消耗最后一次符合条件的重置）。保留数量适用于提前挽回，但不限制 5 分钟内到期且符合条件的重置"
    },
    "claudeResets.salvageHorizonHours": {
      "sourceHash": "d23b0074003328c50ff49b895d71f93356ccc8adec0148122068a256d944d9cf",
      "label": "Claude 重置到期利用窗口",
      "description": "启用自动兑换后，当服务器选定的 Cedar 重置将在所设小时数内到期，且其覆盖窗口有值得恢复的用量时，使用该重置。0 禁用提前挽回；5 分钟内到期且符合条件的 Cedar 或 Juniper 重置仍会尝试使用，不受用量或保留数量限制。提供商的限额要求仍然适用"
    },
    "telemetry.otlpExportEnabled": {
      "sourceHash": "b640daf01d74fa616c91990ca9ea7af48cbef704785407fee931fe8ce63c3414",
      "label": "OTLP 遥测导出",
      "description": "允许 OMP 使用 `OTEL_*` 端点导出追踪、日志和指标；更改在下次启动时生效"
    },
    "edit.recoverInlineEdits": {
      "sourceHash": "7343fa4d37e7952d3cb004d9456212f1aec27cb82f678f4d9cfaf881301f75b8",
      "label": "恢复行内编辑内容",
      "description": "将模型以纯文本输出的编辑内容转换为 `edit` 工具调用并执行"
    },
    "find.enabled": {
      "sourceHash": "5606348fb6573db75bbebdaf1a646af3287a1c9ce2bff65fcce25c76536bd950",
      "label": "find（语义 grep）",
      "description": "启用 `find` 工具：使用自然语言搜索文件和行范围，由 `judge` 模型角色进行判定。自动模式在首个可用的 `judge` 为原生模型时启用",
      "options": {
        "auto": {
          "label": "自动",
          "description": "首个可用的 `judge` 为原生模型时启用"
        },
        "on": {
          "label": "开启",
          "description": "始终启用，无论 `judge` 角色解析为哪个模型"
        },
        "off": {
          "label": "关闭",
          "description": "禁用 `find` 工具"
        }
      }
    },
    "find.timeoutMs": {
      "sourceHash": "49f57e06921bea462aa602ac39e4e3a180bb0b0592fd543e89ba5cf8170748af",
      "label": "find 超时",
      "description": "单次 `find` 工具调用的实际耗时上限（1000 至 600000 毫秒）。判定模型响应慢或串行处理时可调高。超时后返回已验证的命中项",
      "options": {
        "20000": { "label": "20 秒" },
        "60000": { "label": "1 分钟" },
        "120000": { "label": "2 分钟" },
        "300000": { "label": "5 分钟" },
        "600000": { "label": "10 分钟" }
      }
    },
    "images.questionRouting": {
      "sourceHash": "d2a6d7c92c0e3bc357b0bd48d7ba3e48edcc31d23bd597149f19a6520c880f68",
      "label": "图像问答模型路由",
      "description": "选择回答 `read` 的 `?q=` 图像问题的模型。自动模式依次尝试视觉角色、默认角色和当前模型，再尝试任一可用视觉模型，可能使用其他提供商。仅当前模型模式下，若当前模型无法读取图像，则请求失败",
      "options": {
        "auto": { "label": "自动", "description": "依次尝试视觉角色、默认角色、当前模型，再尝试任一可用视觉模型" },
        "active": { "label": "仅当前模型", "description": "绝不向其他模型或提供商发送图像" }
      }
    },
    "images.questionTimeoutMs": {
      "sourceHash": "addb2c58be4eb11390500602f75075398a60ffae7ff3fe3c1ac5546ddb46b078",
      "label": "图像问答超时",
      "description": "`read` 的 `?q=` 图像问答所调用的视觉模型的单次请求超时时间，单位为毫秒。提供商无响应时会尽快返回超时错误，而不是一直阻塞到手动中止。设为 0 可禁用超时",
      "options": {
        "0": {
          "label": "禁用"
        },
        "60000": {
          "label": "1 分钟"
        },
        "120000": {
          "label": "2 分钟"
        },
        "180000": {
          "label": "3 分钟"
        },
        "300000": {
          "label": "5 分钟"
        }
      }
    },
    "bash.allowCompoundCommands": {
      "sourceHash": "1fde7f22fa33d2b89f13823aeb39413637be5d60710e95e7adb3846cb99f147a",
      "label": "允许复合命令",
      "description": "按命令逐一评估字面的 `&&` 命令链；未匹配的命令使用常规 bash 审批策略和模式"
    },
    "eval.autoProvision": {
      "sourceHash": "3b6718dd13b8f1f01c6e6ec661df0a47a82a9326ea61a7c1a3fb0d130afed24b",
      "label": "Eval 环境配置",
      "description": "首次安装时自动创建受管理的 JavaScript eval 包环境"
    },
    "eval.tools.enabled": {
      "sourceHash": "2e96c57ce727cdfeecb7574f8168793d3190c77d0081cfca527e44e7a7b98653",
      "label": "Eval 定义工具",
      "description": "允许 `eval` 单元定义工具（Python 中使用 `@tool`，JS 中使用 `tool(fn)`），供 `task`、`agent()` 和 `workpool()` 子代理调用"
    },
    "eval.workpool.freshAgents": {
      "sourceHash": "5cf133fe8c2932fdb481d45a2c847a85f873d1801ee92d569999a3f5ed589482",
      "label": "Workpool 使用新子代理",
      "description": "为每个 `workpool` 条目启动新的子代理，而不是复用工作代理或批量处理排队条目"
    },
    "task.isolation.enabled": {
      "sourceHash": "5db54873c25a1bfb17303686081e7eefa87429640ea4a55c3c1ec0a2b4451e95",
      "label": "允许隔离子代理",
      "description": "允许任务通过 `isolated: true` 单独启用隔离；未指定的任务在共享检出目录中运行"
    },
    "isolation.backend": {
      "sourceHash": "1e899fa5bdbfc31f70c50e35c1cb7e4808d540c5d10c4b555988f6f8e1721717",
      "label": "隔离后端",
      "description": "用于子代理隔离和工作树克隆的后端",
      "options": {
        "auto": {
          "label": "自动",
          "description": "找到 ovnfs 时，隔离子代理和 `/wt` 使用 ovnfs 检出；否则（以及其他工作树场景）由 PAL 选择可用的最佳后端"
        },
        "apfs": {
          "label": "APFS",
          "description": "macOS `clonefile` 写时复制克隆（APFS）"
        },
        "btrfs": {
          "label": "btrfs",
          "description": "btrfs 子卷快照"
        },
        "zfs": {
          "label": "ZFS",
          "description": "ZFS 快照与克隆"
        },
        "reflink": {
          "label": "Reflink",
          "description": "Linux `FICLONE` 逐文件写时复制克隆"
        },
        "overlayfs": {
          "label": "Overlayfs",
          "description": "Linux 内核覆盖文件系统（或回退到 fuse-overlayfs）"
        },
        "projfs": {
          "label": "ProjFS",
          "description": "Windows 投影文件系统"
        },
        "block-clone": {
          "label": "块克隆",
          "description": "Windows `FSCTL_DUPLICATE_EXTENTS_TO_FILE`（NTFS/ReFS）"
        },
        "rcopy": {
          "label": "递归复制",
          "description": "可用时使用 `git worktree`，否则递归复制"
        }
      }
    },
    "worktree.clone": {
      "sourceHash": "f98f43c7bc4298cbd18bfa0d5e07dd8ab38a04f6d0e273c02b51c8b4495c2519",
      "label": "将检出目录克隆到工作树",
      "description": "通过 `github pr_checkout` 或 bash 中的 `git worktree add` 创建新工作树时，先对当前检出目录进行写时复制克隆。被忽略的构建产物（`node_modules`、`target`）及秘密文件（如 `.env` 和签名密钥）也会带入新工作树。文件系统不支持克隆时回退到普通检出"
    },
    "worktree.cleanSource": {
      "sourceHash": "4d35f684560894da43ae06091cb785ce2eabf253f82d0ebd7457653fdbb05f69",
      "label": "`/wt` 后清理源检出目录",
      "description": "通过 `/wt` 创建工作树时，在迁移更改后重置原检出目录中已跟踪文件的更改，并删除未跟踪文件"
    },
    "task.speculativeLaunch": {
      "sourceHash": "4d56c27d953d31f2b1a7b43d273f225333924f9ed1ec72e5f7b45b3ae5542de5",
      "label": "推测启动任务",
      "description": "每个 `tasks[]` 条目完成流式传输后立即启动对应的批次子代理，而不是等待整个 `task` 调用完成。若最终调用未通过校验、被阻止或参数发生变化，则中止已启动的代理。要求 `task` 审批自动允许，且没有扩展工具生命周期处理器"
    },
    "plan.autosave": {
      "sourceHash": "147992d843174000afa0bd4e2a4e72a874047e4de252f5b65bfdfae69c5b5e13",
      "label": "自动保存计划",
      "description": "计划模式完成时，自动将已批准的计划保存到磁盘"
    },
    "plan.autosaveDir": {
      "sourceHash": "251c61a6727af91357e6c9d81d63f8426f6246c83344a7632e8a5b39a21eb7ea",
      "label": "自动保存目录",
      "description": "自动保存计划的目录；支持 `~`、绝对路径和相对于当前工作目录的路径。留空时使用 `<project>/.omp/plans/`"
    },
    "browser.tern": {
      "sourceHash": "a3530a3b174b56497a54f9f602228a9aee8ae0149ad0647c8f26caa5f84abcc7",
      "label": "Tern 浏览器",
      "description": "在 Tern 面板内，将浏览器页签作为画中画置于 omp 面板上方（原生网页视图），而不是使用 omp 自有的无头浏览器；没有可承载的 Tern 窗口时回退到该浏览器。子代理不使用此模式，除非某次打开传入 `app: \"tern\"`。显式 `app`、Browser Relay 和浏览器 CDP URL 优先；将 `app` 设为 `\"own\"` 可让单次打开不使用此模式。设置 `PI_BROWSER_TERN=0` 或 `PI_BROWSER_TERN=1` 可覆盖此设置"
    },
    "browser.webkit": {
      "sourceHash": "7761d75fc241971ae7dba9e3a678a9b097bf10dfa957420d4a5c864501dbcbb4",
      "label": "WebKit 浏览器",
      "description": "引擎已安装时，在 omp 自有的无头 WebKit 引擎中打开浏览器页签，而不是使用受管 Chromium（未安装任何浏览器时，omp 会先将该引擎下载到 `~/.o2/lib/abkit`，之后才考虑 Chrome for Testing；参见“浏览器 WebKit 路径”）。在引擎未附带查看器的平台上，可见浏览器仍由 Chromium 打开，引擎无法启动的页签也仍使用 Chromium；显式 `app`、Browser Relay、浏览器 CDP URL、Tern 和 cmux 优先；将 `app` 设为 `\"chromium\"` 可让单次打开不使用此模式。设置 `PI_BROWSER_WEBKIT=0` 或 `PI_BROWSER_WEBKIT=1` 可覆盖此设置"
    },
    "browser.webkitPath": {
      "sourceHash": "82356332f8826291f095a81bd47f0ed738bf8e8723837e9667e22775dde4dc3d",
      "label": "浏览器 WebKit 路径",
      "description": "omp 的 WebKit 引擎：其宿主可执行文件，或 ABKit 引擎目录（其中的宿主程序为 ABHost；Windows 上为 ABHost.exe）。未设置时，omp 运行已安装的引擎 `~/.o2/lib/abkit/ABHost`（Windows 上为 ABHost.exe）。支持 `~`。`PI_BROWSER_WEBKIT_PATH` 会覆盖此设置"
    },
    "browser.freezeOnTurnEnd": {
      "sourceHash": "e6bd15c63d4108dd244a48a382138b01dc993112567005dfb88f483b85d1736f",
      "label": "轮次结束后冻结浏览器页签",
      "description": "轮次结束时冻结 OMP 自有的无头 Chromium 页签，避免动画在空闲时持续消耗 CPU/GPU。WebKit 页签不会冻结，页面会继续播放动画，直到关闭或被 `browser.idleCloseSec` 回收。Chromium 页签下次使用时自动解冻，打开时传入 `persist:true` 可让该页签不参与冻结"
    },
    "browser.idleCloseSec": {
      "sourceHash": "20a877089331e6c8fc135da9a6214ea29ea256e191d577e72e61ba05c28e7ed8",
      "label": "浏览器空闲关闭超时",
      "description": "关闭空闲超过所设秒数的 OMP 管理的无头浏览器页签和 Tern 浏览器画中画（0 表示从不关闭，但会话释放时仍会回收）。绝不影响通过 Relay、CDP 或独立启动的浏览器，也不影响其他会话的页签",
      "options": {
        "0": {
          "label": "从不"
        },
        "900": {
          "label": "15 分钟"
        },
        "1800": {
          "label": "30 分钟"
        },
        "3600": {
          "label": "1 小时"
        }
      }
    },
    "ida.python": {
      "sourceHash": "67c1e283db95d8cf4e481715ca889b359cf70d687dae4424069b70f3d9977950",
      "label": "IDA Python",
      "description": "能够导入 `ida_domain` 和 `idapro` 的 Python 解释器；留空时自动检测"
    },
    "ida.installDir": {
      "sourceHash": "354c0fea904e32644cb70ca8e9c3d37c42424c7ff385b54f26933f7f4c091ef8",
      "label": "IDA 安装目录",
      "description": "包含 `libidalib` 的目录，会导出为 `IDADIR`；留空时自动检测（`$IDADIR`、`ida-config.json`、标准安装路径）"
    },
    "disassembler.backend": {
      "sourceHash": "bad044cd40c7f90ac2c2b6d54fc521ac01f139497a60ef099f3e2bcf1698effc",
      "label": "反汇编器",
      "description": "`read` 的分析选择器与 `eval` 的 `dsm` 命名空间所用后端；直接读取可执行文件只显示元数据。自动模式在已安装 IDA Pro 时使用它，否则使用 Ghidra（首次分析时下载）；只有明确选择时才使用 Binary Ninja",
      "options": {
        "auto": {
          "label": "自动",
          "description": "找到带 idalib 的 IDA Pro 安装时使用 IDA Pro，否则使用 Ghidra；从不使用 Binary Ninja"
        },
        "ghidra": {
          "label": "Ghidra",
          "description": "通过 PyGhidra 使用 Ghidra；未安装时，首次分析会自动准备 Ghidra 12.2、JDK 25 和 PyGhidra"
        },
        "ida": {
          "label": "IDA Pro",
          "description": "通过 idalib 使用 IDA Pro；未找到安装时禁用分析"
        },
        "binja": {
          "label": "Binary Ninja",
          "description": "通过 Binary Ninja 的无头 Python API 使用（需要支持无头模式的许可证）；自动模式从不选择它；未找到安装时禁用分析"
        },
        "none": {
          "label": "无",
          "description": "仅显示可执行文件元数据；禁用分析"
        }
      }
    },
    "disassembler.maxOpen": {
      "sourceHash": "e629d10d5652855b014de756a5bc03e3630b674c701df09e4e26c7937205a052",
      "label": "最大打开数据库数",
      "description": "每个项目同时打开的数据库数量上限（每个数据库在 `omp ps` 中是一个 disasm 单元，标注其后端和二进制文件）；再打开一个时，会淘汰一个未被引用的空闲数据库。用完后请关闭保留的 `dsm` 句柄",
      "options": {
        "2": {
          "label": "2"
        },
        "4": {
          "label": "4"
        },
        "8": {
          "label": "8"
        },
        "16": {
          "label": "16"
        }
      }
    },
    "disassembler.idleCloseSec": {
      "sourceHash": "75a40e3f44ed2f16e7b77da9802d62a416635ecd8702d6d6561f7520ff604e85",
      "label": "空闲关闭超时",
      "description": "保存并关闭未被引用且空闲超过所设秒数的数据库（0 表示从不关闭）；保留的 `dsm` 句柄会保持打开。重新打开时会重置 `exec` 命名空间",
      "options": {
        "0": {
          "label": "从不"
        },
        "300": {
          "label": "5 分钟"
        },
        "900": {
          "label": "15 分钟"
        },
        "1800": {
          "label": "30 分钟"
        },
        "3600": {
          "label": "1 小时"
        }
      }
    },
    "ghidra.installDir": {
      "sourceHash": "e24292cd4139da1dd384047b3c4439e4a307b2c6331bcfd1698e19912fc55160",
      "label": "Ghidra 安装目录",
      "description": "Ghidra 12 及以上版本的安装目录（包含 `Ghidra/application.properties`）；留空时依次使用 `$GHIDRA_INSTALL_DIR`、Homebrew 安装，否则使用下载到 `~/.omp/ghidra` 下的受管版本"
    },
    "ghidra.python": {
      "sourceHash": "4d64b0f7a742459b7a9205594dffe21da49416041880ed34bd462234ee281652",
      "label": "Ghidra Python",
      "description": "能够导入 `pyghidra` 的 Python 解释器；留空时使用由安装包自带 wheel 构建的受管虚拟环境"
    },
    "binja.installDir": {
      "sourceHash": "646ee851f668e308dfd2dbf1d9745b2888f06632266a536bf76f204476d47373",
      "label": "Binary Ninja 安装目录",
      "description": "包含 Binary Ninja 核心库的目录，或 macOS 上的 .app 包；留空时依次使用 $BN_INSTALL_DIR、Binary Ninja 用户文件夹中的 lastrun 文件，最后是默认安装位置"
    },
    "binja.python": {
      "sourceHash": "72c0f8b7f583c0cde1d36e7226c77e1e19fa94eb49b276ec11b79da9db4f98b8",
      "label": "Binary Ninja Python",
      "description": "能够从安装目录的 python 子目录加载 Binary Ninja API 的 Python 3 解释器；留空时自动检测"
    },
    "mcp.startupTimeoutMs": {
      "sourceHash": "036eb918786f257149807dd371cd723429f05617777ea62ee84e5e863d5ca4de",
      "label": "MCP 启动等待时间",
      "description": "等待首次 MCP 工具发现的时长，单位为毫秒；0 表示一直等待连接完成建立或失败"
    },
    "display.subagentLivePreview": {
      "sourceHash": "e3d8dfcbb7365e3fea84f9af7aca32c2a7802c566b198cbc4d89626c83b6d011",
      "label": "子 Agent 实时预览",
      "description": "在每个固定显示的子 Agent 行下方，展示其当前或最近一次工具调用"
    },
    "ratchet.enabled": {
      "sourceHash": "1379f22f005a4b32982187246a60be28feff0466870b97897124dedae0a92450",
      "label": "Ratchet",
      "description": "启用 Ratchet 的 Eval／爬山优化 prelude；/ratchet 会为当前会话开启此功能"
    },
    "tools.artifactMaxBytes": {
      "sourceHash": "16b9b61fb913835334c7fb96d510931109a069d9471883c0949c676e73b6715a",
      "label": "Artifact 文件上限（MB）",
      "description": "为流式工具输出（bash、Python、JS eval）保存的 artifact 文件最大大小。超出上限时保留开头（最多 3 MB）和最近的剩余内容，并在两者之间插入截断提示；0 表示不限制",
      "options": {
        "0": {
          "label": "不限制",
          "description": "保存完整输出"
        },
        "4": { "label": "4 MB" },
        "16": {
          "label": "16 MB",
          "description": "默认"
        },
        "64": { "label": "64 MB" },
        "256": { "label": "256 MB" },
        "1024": { "label": "1 GB" }
      }
    },
    "task.completionProbe": {
      "sourceHash": "ab0ab9a8f42b5887eb815035a739eb7e9e522b4903b28eec8434f1c8d0b0a75b",
      "label": "子 Agent 完成度探测",
      "description": "通过类似 /btw 的缓存旁路请求，让工作中的子 Agent 估算任务完成度：分别在再过 2、5、10、30 分钟后询问，此后每小时询问一次。估算结果显示在 wait 和 task 视图的子 Agent 旁。仅询问交互式会话中由主 Agent 创建的子 Agent；print、RPC、ACP 和 SDK 运行不会探测"
    },
    "terminal.programStatus": {
      "sourceHash": "02efeda1a333fb278c8af8068e2b342ea9d6c0063e435027217abc47c5f79b49",
      "label": "程序状态（OSC 7501）",
      "description": "通过 OSC 7501 报告 Agent 正在工作、等待用户、已完成或失败的状态，供终端页签指示器和 Agent 收件箱使用"
    },
    "bash.gitGuard": {
      "sourceHash": "cffd9bcdc8db1143ecef7786d1e280dcaad15864b36978b62554cf2cbc81d68a",
      "label": "Git 防护",
      "description": "在仓库的主检出目录中，拒绝会丢弃或移动共享工作的 Git 命令：stash、reset --hard 或重置到另一提交、rebase/merge/pull/cherry-pick/revert（继续或中止当前操作除外）、commit --amend、非 dry-run 的 clean，以及非 merge/rebase 冲突期间的 checkout/switch/restore。在非裸的关联工作树中允许这些命令，执行 reset/checkout/switch/restore 前会先保存将被丢弃的未提交更改"
    },
    "worktree.onStart": {
      "sourceHash": "eb75fe3d4c29d8239f30e8668bdb130bb3d03544ba2b63b8db5580dfbdcec3e6",
      "label": "启动时的工作树",
      "description": "是否让新建交互式会话在新的关联工作树中启动",
      "options": {
        "off": {
          "label": "关闭",
          "description": "在当前检出目录中启动"
        },
        "ask": {
          "label": "询问",
          "description": "在会话启动时询问"
        },
        "create": {
          "label": "创建",
          "description": "始终在 `wt/*` 分支的新工作树中启动"
        }
      }
    },
    "worktree.onExit": {
      "sourceHash": "3480f2a332a7e09525d809a96e9fbdc2bc09de89fecbe9df0bccd68579a3c718",
      "label": "退出时的工作树",
      "description": "退出时如何处理自 omp 启动以来创建的工作树（启动时或通过 `/wt` 创建）",
      "options": {
        "keep": {
          "label": "保留",
          "description": "保留工作树"
        },
        "ask": {
          "label": "询问",
          "description": "退出时询问"
        },
        "remove": {
          "label": "移除",
          "description": "移除干净的工作树；有未提交更改或新提交时询问。被 Git 忽略的文件（如 `.env`）也会被删除"
        },
        "force": {
          "label": "强制移除",
          "description": "不经询问移除所有工作树，即使有未提交的更改。未提交的工作、被 Git 忽略的文件（如 `.env`）以及仅存在于分离 HEAD 上的提交都会丢失；分支上的新提交会保留"
        }
      }
    },
    "tts.localSpeed": {
      "sourceHash": "8360d7b556a97a1a224417f1be47320ebb05bac8bf0a07dd0a81ebc9411944a1",
      "label": "本地 TTS 语速",
      "description": "本地 TTS 后端（tts 工具、omp say）的语速。1 表示正常；限制在 0.8–1.3 范围内",
      "options": {
        "0.8": {
          "label": "0.8×"
        },
        "0.9": {
          "label": "0.9×"
        },
        "1": {
          "label": "1×（正常）"
        },
        "1.1": {
          "label": "1.1×"
        },
        "1.2": {
          "label": "1.2×"
        },
        "1.3": {
          "label": "1.3×"
        }
      }
    },
    "speech.speed": {
      "sourceHash": "62f359ba95a81052ea8b24ba36b2bb4e1ff7d9458418f475a0ebe1347305ae9b",
      "label": "语音朗读语速",
      "description": "朗读助手输出时的语速。1 表示正常；限制在 0.8–1.3 范围内",
      "options": {
        "0.8": {
          "label": "0.8×"
        },
        "0.9": {
          "label": "0.9×"
        },
        "1": {
          "label": "1×（正常）"
        },
        "1.1": {
          "label": "1.1×"
        },
        "1.2": {
          "label": "1.2×"
        },
        "1.3": {
          "label": "1.3×"
        }
      }
    }
  }
} satisfies LocalePack;
