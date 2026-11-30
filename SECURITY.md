# 安全政策

## 支持范围

| 插件版本 | OMP 版本 | 状态 |
|---|---|---|
| 18.6.6 | 18.6.1 | 历史验证基线 |
| 18.6.7 | 18.6.3 | 历史验证基线 |
| 18.8.0 | 18.8.0 | 历史验证基线 |
| 18.8.4 | 18.8.4 | 历史验证基线 |
| 18.8.8 | 18.8.8 | 已发布的 macOS/Linux 基线 |
| 18.9.1 | 18.9.1 | 已发布的 macOS/Linux 基线 |
| 18.10.2 | 18.10.2 | 已发布的 macOS/Linux 基线 |
| 18.10.3 | 18.10.3 | 已发布的 macOS/Linux 基线 |
| 18.11.1 | 18.11.1 | 已发布的 macOS/Linux 基线 |
| 18.11.3（历史候选） | 18.11.3 | 未发布；早期重启驱动初始空白页target/数量未持久化，完整资源账本门禁未过 |
| 18.12.1 | 18.12.1 | macOS/Linux 验证基线；仅本次发布明确豁免真实默认opener打开/失败回收验收，该项仍未验证，详见CONTEXT.md |
| 18.12.2（候选） | 18.12.2 | 未发布；真实默认opener因锁屏未验，18.12.1例外不继承。其余本轮证据见CONTEXT.md，不以main或本机升级代替Release |
| 18.12.3（候选） | 18.12.3 | 未发布；本轮screenLocked/displayCount0，无法建立默认opener页面归属与失败回收基线；其余门禁独立记录，不继承18.12.1例外 |
| 18.12.5（候选） | 18.12.5 | 未发布；桌面未锁屏，但两次实时控制确认超时、inactive，默认opener未验；不继承18.12.1例外 |
| 18.12.6 | 18.12.6 | macOS编译版及macOS/Linux CI；真实系统默认opener的URL/次数/正常与断言失败定向回收已补验，不继承18.12.1例外；实际发布以GitHub tag/Release为准 |
| 18.13.1（候选） | 18.13.1 | 真实compiled Bun1.4.4；当前默认opener因锁屏未验，完整门禁未过，不发布、不继承历史例外 |
| 18.13.3（候选） | 18.13.3 | 官方compiled与外部Bun均1.4.4；真实默认opener控制确认未获回应，未发布，不继承历史例外 |
| 18.14.0（候选） | 18.14.0 | 官方compiled与外部Bun均1.4.4；默认opener因锁屏无法安全验收，官方冷摄取竞态相关源码未修复，不发布 |
| 18.14.1（候选） | 18.14.1 | 两项设置新增；完整静态门禁及实际编译版分项验收，官方冷摄取竞态未修、默认opener页面身份受限，未发布 |
| 18.15.0（历史候选） | 18.15.0 | 非Tern系统浏览器默认opener补验通过；该制品冷摄取未修，未发布 |
| 18.16.0（历史候选） | 18.16.0 | 冷摄取官方修复实际compiled通过；驱动资源回收未过，最终系统opener/冷安装未重验，未发布；Tern可选未验证 |
| 18.17.0（历史候选） | 18.17.0 | 新设置/Commands/Spotlight显示适配；未完成compiled/Web完整门禁，未发布 |
| 18.18.6 | 18.18.6 | macOS编译版三面完整验收，真实系统默认opener与API/权限/SSE/费用边界通过；Tern未验证 |
| 18.18.8 | 18.18.8 | 修复官方后台自动更新替换PATH启动器；macOS编译版三面验收；Tern未验证 |
| 18.19.0 | 18.19.0 | Settings/Stats Spotlight失败原因适配；macOS编译版三面验收、冷摄取、系统默认opener及API/权限/SSE边界见CONTEXT；Tern未验证；实际发布以GitHub tag/Release为准 |
| 18.20.0（历史候选） | 18.20.0 | 未发布，由18.20.2取代；锁屏导致默认opener页面身份/回收无法验收；仅源码合同、provider行为与compiled JSON/summary通过；Tern未验证 |
| 18.20.2（历史候选） | 18.20.2 | 未发布，由18.20.3取代；仍锁屏，默认opener、完整三面、冷摄取与冷安装未重验；源码合同、compiled smoke（测试专属opener）与Spotlight worker API对照通过；Tern未验证 |
| 18.20.3（历史候选） | 18.20.3 | 未发布，由18.22.0取代；仍锁屏，默认opener、完整三面、冷摄取与冷安装未重验；源码合同与compiled smoke（测试专属opener）通过；Tern未验证 |
| 18.22.0（历史候选） | 18.22.0 | 未发布，由18.22.2取代；仍锁屏，默认opener、完整三面、冷摄取与冷安装未重验；源码合同与compiled smoke（测试专属opener）通过；Tern未验证 |
| 18.22.2（历史候选） | 18.22.2 | 未发布，由19.0.0取代；仍锁屏，默认opener、完整三面、冷摄取与冷安装未重验；源码合同与compiled smoke（测试专属opener）通过；Tern未验证 |
| 19.0.0（历史候选） | 19.0.0 | 未发布，由19.0.1取代；仍锁屏，默认opener、完整三面、冷摄取与冷安装未重验；源码合同与compiled smoke（测试专属opener）通过；Tern未验证 |
| 19.0.1（历史候选） | 19.0.1 | 未发布，由19.1.0取代；仍锁屏，默认opener、完整三面、冷摄取与冷安装未重验；源码合同、compiled smoke（测试专属opener）与新时间范围受管headless DOM驱动通过；Tern未验证 |
| 19.1.0（历史候选） | 19.1.0 | 未发布，由19.1.1取代；仍锁屏，默认opener、完整三面、冷摄取与冷安装未重验；源码合同与compiled smoke（测试专属opener）通过；Tern未验证 |
| 19.1.1（候选） | 19.1.1 | 未发布；仍锁屏，默认opener、完整三面、冷摄取与冷安装未重验；源码合同与compiled smoke（测试专属opener）通过；Tern未验证 |
| 19.3.0（历史候选） | 19.3.0 | 未发布，由 19.4.0 取代 |
| 19.4.0（候选） | 19.4.0 | 未发布。桌面锁定期间，完整三面、系统默认开页、当前制品冷摄取及冷安装待验，参见 CONTEXT.md |

同一主版本的后续 OMP 版本会执行结构预检，但在完成 CI 和真实 `/settings` 验证前不视为正式支持。当前候选只接受 OMP 19.x；18.x 与 20 及以上版本默认失败关闭。

## Stats 本地服务边界

安装验证/扩展加载默认在独立 `~/.local/share/omp-settings-zh/bin` 生成 Stats 启动器，不覆盖官方二进制；仅维护当前 zsh/Bash 的受管 PATH 块，没有独立 Stats 启用命令。正常 PATH 命令卸载插件时预检所有权，随后自动清理；dry-run 不修改。安装/卸载保留无关内容，拒绝覆盖非本插件文件或已修改的受管块。唯一例外是有安装状态时、启动器位置被替换为当前用户的原生可执行文件（官方更新所致）：此时先 unlink 再写回启动器或在卸载时移除，原始 OMP 不改动。启动器与扩展把自身目录移出官方进程的 PATH，使官方 `update`/`update.auto` 只更新原位置。绝对路径调用原 OMP 绕过这些显示与卸载接入。
官方 update 透传时仅调整该命令 PATH 的目录优先级，使更新落在已记录的真正官方二进制而非受管启动器；不替换官方下载/校验/更新逻辑，不改用户永久 PATH 的其它内容。
安装阶段通过官方目录解析器恢复活动 Profile／XDG 下的稳定包链接，不绑定升级前缓存目录；只有与当前模块 realpath 一致的安装入口才接受。目录解析不读取凭据或配置值。

Web 模式为 Stats 子进程创建私有预加载 CJS，通过合并 `BUN_OPTIONS` 在启动时包装 `Bun.serve`。原 handler 先执行；只对带官方 Stats 身份标记的成功 HTML 注入脚本，在同一监听器提供同源 JS，不增加代理或其它监听器。非 Stats 服务、原授权拒绝/错误、API/SSE、方法与 CORS 行为保持；`x-omp-stats-dashboard` 是身份标记，**不是权限验证**。18.15.0官方`/api/close`另要求`X-Omp-Stats-Action:1`，身份头不能替代该操作头；插件不读取、翻译或放宽关闭API。原静态资源允许的跨 Origin/Host 请求仍按官方规则处理，不宣称额外拦截已发生。19.0.0官方新增DNS重绑定防护：IP字面量、localhost、单标签名与私有后缀（`.local`、`.lan`、`.ts.net`等）之外的点分Host须为绑定名或列入`OMP_STATS_ALLOWED_HOSTS`，否则官方返回403纯文本；该拒绝来自官方handler，插件因非ok响应原样透传，不放宽、不扩展该规则。

服务的默认回环地址和显式 `--host` 均原样保留，公开官方端口仍有隐私风险；本插件不提供外网保护层，不要把会话统计公开到互联网。Bun 的预加载参数不能可靠解析含空格路径，启动器为此使用安全字符的私有临时路径；已有 BUN_OPTIONS 不覆盖。Hook 不作用于已经运行的服务，OMP/Bun 升级必须实测。

官方 CLI 读取统计并处理凭据与付费确认；插件不上传数据、不机器翻译或自动评估。官方信号合同为SIGINT130/SIGTERM143/SIGHUP129，正常关闭页面或API退出0；Ctrl+C/异常终止清理子进程与预加载文件，但进程退出或私有目录消失不能证明Tern block已关闭。网页语言仅写 localStorage，不写 OMP 配置。

## 验收资源边界

测试只认领有 run 清单、page/target ID 和精确 origin 证据的页面及自有服务。专属浏览器 Profile、opener 与 PATH 隔离仅限测试子进程，不改系统默认浏览器或产品逻辑；真实默认 opener 默认另验。仅18.12.1获维护者明确授权豁免该项实际打开/失败回收验收，Release必须标注未验证，不申请桌面控制；此例外不自动延续，其他门禁不变。先关自有页面，再停服务并确认端口关闭，最后删除私有临时目录；异常分支继续清理剩余资源并汇总失败，任何残留阻止发布。用户既有页面、服务、设置、会话与凭据不在清理或提交范围。

18.20.0、18.20.2、18.20.3、18.22.0、18.22.2、19.0.0、19.0.1、19.1.0与19.1.1九轮均`screenLocked:true`，原生AX窗口不可用；不绕过锁屏建立默认浏览器控制，也不拿旧版通过代证。18.20.2起各轮仅以无头受管Chrome和测试专属opener运行compiled smoke，18.20.2另用只记录URL的测试opener（未开页）对照原版/包装Spotlight API；二者都不是默认opener证据。官方#17758为当前tag祖先、query修复源码保持，但当前制品的冷摄取实际Web行为仍待解锁后独立验收。新设置只修改显示元数据，不改变暂停提供商的授权、Bash允许规则/环境变量匹配、选择性提交、待办提醒、待办后端镜像、Mnemopi召回过滤/嵌入请求、反汇编器/Ghidra/Binary Ninja下载与安装、内嵌网页远程加载、免密钥第三方网页服务、实时语音端点URL校验与密钥发送、工作树强制移除、缓存保温/衔接压缩计费、跨实例Agent消息、MCP eval命名空间/内置转换、共享MCP守护进程、工具命令挂载或计算机接管逻辑；`live.apiKey`凭据标记保持，`bash.allowedEnvVars`的安全警示（PATH、LD_PRELOAD等可导致任意命令执行）、`tui.renderEmbeds`会加载远程地址、`providers.webKeyless`会使用无你凭据的第三方服务、`task.crossInstance`允许同文件夹其他omp实例读取Agent输出并唤醒Agent、`mcp.shared`使所有omp实例共用同一MCP服务器进程、`computer.takeover`接管时使用真实指针和键盘（前台窗口/始终接管由omp而非Agent决定，拒绝时Agent自行接管与macOS菜单亦被拒绝）以及`worktree.onExit`强制移除会丢失未提交工作的提示均完整保留在译文中。18.22.2官方新增无凭据的`@openai/codex`最新版本查询（Codex客户端版本记录），由官方执行；compiled smoke将其在建连前拦截并单列计数，插件不发起该请求。19.1.0官方`omp update`验证成功后会经PATH解析的启动器执行`browser-relay sync`；受管启动器对非Stats命令直接exec官方二进制，不拦截该同步。19.1.1官方把旧`computer.backgroundFallback: refuse`迁移为`computer.takeover: refuse`，迁移由官方执行，插件不读取或改写配置值。

18.12.3本轮首个Stats登录shell驱动未在path_helper之后断言opener，潜在调用系统`/usr/bin/open`。精确origin为`http://127.0.0.1:52700`，因锁屏无法核实潜在原生页的target、存在或关闭；该轮不计全局零残留，即使其已知自有资源已回收也禁止发布。后续启动必须在同一shell处理完登录配置后，先断言`command -v open`（Linux为xdg-open）解析到本轮自有opener，再执行Stats；不得借安全重跑抹除未知页。解锁后仍须凭原生页面身份与run证据定向核查，不能批量关闭同origin页面。

18.12.5新轮仅使用测试子进程专属opener，将真实官方URL转交具名headless主标签并在页面观察后确认；未调用系统默认opener。正常/故意断言失败回收先实测，网页按target、native PID、端口与私有preload目录登记；驱动参数/目录错误均先回收后重跑。原/包装跨Host/Origin静态与只读API的200保持，judge缺方法/操作头的405/403保持，身份头不是授权。真实前台PTY的ISIG、VINTR=03及foreground PGID实测后Ctrl+C均退出0；SIGKILL守护存在异步宽限期，不用即时端口断言冒充产品失败或跳过最终回收。历史18.12.3未知页仍仅报告，不能凭同origin擅自认领。

18.12.6初轮使用测试子进程专属opener；后续解锁后的独立run补验真实系统默认Chrome与/usr/bin/open，未替换opener、未修改全局PATH/默认浏览器或产品逻辑。用只记录后原样委托的用户preload核对原始URL和每次一次调用，opener退出0；仅认领本轮独占origin的新target，关闭前再次核对target ID/origin，随后释放具名tab句柄。用户同期新增/导航的target按ID保留，不用URL变化要求用户回退。补验阶段6页建/6关/0自有残留，3个Stats服务退出0、端口/private目录及隔离root回收；正常和故意断言失败分支均有证据。原/包装37份完整API与12项HTTP边界、自然SSE17→18及heartbeat、真实PTY/SIGKILL/父消失与冒烟中断的独立证据保持；原跨Host/Origin允许行为不变，身份头不是授权。主关闭串行恢复英文并禁止迟到挂载。历史未知页和首次Chrome启动target数量unknown继续单列，不借新轮抹除或冒称全历史零残留。

18.13.1新增受限文件夹设置由官方审批实现保证每次显式批准，翻译不弱化yolo或已记住授权之外的约束，也不修改项目级列表不得提升全局的条件。Stats仍为单官方监听器，已有flags/用户preload在实际Bun1.4.4执行，34/36份完整API及双项目自然16→17异步更新已对照。当前桌面锁屏，不启动不能安全认领/关闭的默认浏览器页面，测试专属opener转交不构成该门禁通过；没有完整验收就不发布。驱动失败与资源回收逐阶段记录，不操作身份未知的历史页或服务。

18.13.3新增扩展模式控制仅翻译官方读写权限说明，关闭时模式状态仍可读取；autoResume明确模型恢复失败且禁止回退时，新交互会话不载入旧历史。官方最低Bun升至1.4.4，外部PATH启动器与compiled内嵌运行时分别核验，不能互相代证。真实单监听器、36份完整API等价、原跨Host/Origin允许、judge405/403与身份头非授权、自然16→17/SSE心跳均留证。默认opener实时控制确认unanswered后已release，该阶段未启动，仍阻止发布。驱动失败、无target的开页前失败尝试与已知target计数分别保存，不伪造全历史页数或清理证明。

18.13.3还在原官方和包装compiled中复现首次摄取的旧查询覆盖时序：SSE版本2先于GET0完成，18秒后网页仍0而API已有16。API/数据没有被汉化层改写，不把显示旧快照称为正确统计，也不以刷新或后续增量成功抹除。该官方客户端竞态须作为独立Stats未过项，不在插件复制官方查询/调度逻辑；默认opener控制获准也不能单独解除禁止发布。

18.14.0新增out回复/扩展显示设置仅汉化元数据，不改变会话/导出/模型上下文原文，不介入taskFile的路径/SHA256记录或gitGuard主checkout/worktree防护。Stats新增搜索和追踪空态DOM入口仅处理已识别UI，数据/错误排除不扩张；query/query-store/live相关源码未修复18.13.3已知首次摄取竞态，不以强刷、轮询或后续更新冒称通过。当前screenLocked:true/displayCount0，不启动不能安全认领/回收的默认opener页面。受管工具的具名close曾只释放句柄，同target重用；该独占测试Profile按实际CDP关闭目标后回收进程，计实际唯一target，不把句柄释放或browser.tabs空列表当作页面销毁证明。

18.14.0资源身份新增未过项：omp18140-stats-managed1成功open/observe后tab.run解析失败，未启动服务/driver目录，finally具名close已release；target ID/独占Profile未记录，不能从后续共享CDP空列表推断其独立销毁。9个已知target建/关和35PID/6端口/12目录回收另有证据，未知尝试单列，不冒称全轮零残留，也不擅自认领用户页面；这与默认opener及cold-ingest分别阻止发布。

18.14.1新增Codex Daybreak Blue设置必须保留OpenAI可能使用会话内容改进模型及专用Daybreak模型例外的风险说明；标题刷新明确调用judge，默认0保持，不为验证运行付费评估。Stats94源码/74客户端逐字不变，冷摄取缺陷仍是硬阻塞。当前桌面虽解锁，但原生Chrome无可检查窗口，旧relay对Target.getTargets返回Not allowed；仅借用只读句柄后释放，不导航或关闭用户页面，不升级扩展或修改权限，默认opener阶段未启动。受管headless网页在测试子进程专属opener交付真实URL后验收，不冒充系统默认打开合同。

本轮网页驱动首轮把网络护栏错误地应用到测试opener自身，导致bridge POST被拒；未打开默认页。其已知target/服务端口均回收，但native/preload身份在转交前未成功记录，私有目录闭环缺少证据，失败保留而非称全轮零残留。后续驱动仅在真实官方execPath安装护栏，先记录native/preload再转交，单监听器/逐目录清理另验。历史身份未知页仍不触碰。

18.15.0新增按调用选择模型及允许列表只翻译官方授权边界：精确selector、配置已授权模型、项目只能缩窄授权，不能把列表写成可启用任意模型；maxEffort/widgets/ultrafast relay说明保留官方限制，不为验证生成job caption或提交prompt。关闭按钮只在官方可关闭页面出现，Close/title翻译不改变Esc、`/api/close`权限或关闭行为；系统fallback隐藏按钮，不能用该路径替代Tern验收。

18.15.0初轮记录：冷摄取query/query-store/live源码未修；当时relay只有URL、未取得稳定target ID，默认opener未启动。新Tern清理注册窗口、迟到block及3秒wrapper/5秒Tern关闭时限差异是源码推断，非动态复现，不据此添加shim。

2026-11-02补验：原生窗口接口失败后按Chrome原生数字tab ID建立基线；首个relay调用期间断线、浏览器进程更换，原因未确认，不擅自归因产品或关闭用户页。取得维护者明确恢复授权后恢复原窗口，登录重定向不自动认证。该次无自有target ID的尝试保持unknown；后续原生预检及真实系统open的正常/人为失败路径按新ID+精确origin回收，不把页面路由/hash变化误认为不同origin。只记录后原样委托Bun.spawn，原/usr/bin/open对原URL调用一次且退出0；单官方监听器、语言/刷新/API一致及page/port/private/root回收有证据，不修改默认浏览器/全局PATH/权限。

上游冷摄取问题已报[#17754](https://github.com/can1357/oh-my-pi/issues/17754)，上游独立复现并创建修复[#17758](https://github.com/can1357/oh-my-pi/pull/17758)。不上传真实会话、凭据或用户浏览器资料，不在插件复制查询或轮询；源码级修复回归不替代官方compiled验收。后续维护者确认Tern为可选宿主，未安装/未获邀不阻止明确非Tern范围发布；保留官方行为但标注未验证、不宣称支持。不自动注册候补、登录、接受条款或改变账户授权；纳入Tern支持前仍需真实环境独立验收。

smoke账本保留在运行树外，清理失败永久留证；实际观察CDP target消失、浏览器PID及Stats native/guard组、端口和private目录回收。Bun的exited结算状态为退出观察依据，不以信号退出后可能仍为null的exitCode反复等待或重发kill。历史身份缺证继续单列，不等同已证实持续泄漏；每个新run仍须独立证明全部自有资源闭环，不抹去原失败。

18.16.0新增BTW注入、预测候选及Hindsight全局范围仅翻译显示元数据，均默认false；候选复用同一次预测请求但增加输出Token费用，全局Hindsight无标签记忆跨项目可见，原授权/项目隔离与保存不改。真实TUI显示条件/恢复/effort参数隔离通过，不为验收触发模型、BTW注入或记忆写入。

18.16.0官方#17758成功结算后重检live版本，checksum匹配的原版/包装compiled分别以不存在HOME/.omp/stats.db的新环境实际验证GET0/SSE2→自动GET16，不刷新/切页或在插件轮询。33完整API逐值一致，13组HTTP边界原/包装26响应一致、真实SSE心跳通过；原跨Host/Origin静态/只读API200与无CORS授权保持，judge405/403及close false/405/403/404不改变，未发送有效judge。

本轮长browser tab.run临时驱动页面会话关闭后，在服务清理try之前进行的页面导航失败，漏等自有launcher；父按已登记归属SIGINT，native/端口/private/独占Chrome/Profile均回收，但工具宿主尚未reap该自有僵尸进程。精确PID/父宿主/失败及recovery证据仅存树外，不伪造ESRCH或杀工具宿主。此项属驱动/环境资源未过，非已证实插件泄漏；后续独立阶段正常清理不抹去原失败。原默认opener/最终精确SHA冷安装本轮未重验，不发布；Tern仍可选范围外，历史unknown继续独立审计。

永久smoke现通过原样委托Bun.spawn在开页前记opener PID/parent/原URL，并核对真实`.exited`、唯一调用与PID消失；树外sidecar在成功/断言失败/中断时均保留。完整资源门禁还要求所有初始target身份，不把未枚举的独占浏览器空白页补造数量；已确认独占浏览器PID死亡只能证明该进程页面整体销毁，不能补写未观测的target ID。

2026-11-04按原所有权账本及启动时间复查：上轮已登记launcher仍为同一工具宿主的僵尸子进程，原native/private/root已消失，原端口lsof无监听；这是确证的驱动回收阻塞，不是当前活动服务或身份未知历史页。当前接口无安全宿主定向reap能力，不重复kill僵尸、不杀宿主/用户会话、不修改权限。本轮仅运行隔离JSON/summary四个CLI进程，均退出0且PID/组ESRCH，运行树删除；页面创建/关闭/残留0/0/0、浏览器/opener/Web服务0。保留树外新旧账本，未启动浏览器正常/失败清理预检或最终冷安装，未发布；本轮零新增残留不抹去原失败。

2026-11-05独立复查：按原账本及启动时间确认同一工具宿主仍拥有该僵尸launcher，native不存在、原端口无监听、private/root不存在，不杀父宿主或用户会话。本轮独立run仅做来源/静态核对和隔离compiled JSON/summary，四CLI均退出0且PID/组ESRCH，root删除、cleanupErrors0，页面创建/关闭/残留0/0/0、浏览器/opener/Web服务0；正常/人为失败浏览器预检及最终冷安装未启动。起点CI的macOS无runner/无步骤且被取消，注释明确hosted runner获取失败/arm64容量不足，属环境未验；不以Linux成功代替macOS、不降低门禁。旧资源失败与历史target缺证继续独立保留，不将本轮零新增残留写成全历史已清理。

2026-11-06：真实官方宿主已更新18.17.0且checksum匹配官方资产；Settings仅增补显示文案，Spotlight实验不为验收启用，不发送整理/评估请求。Commands保留官方同步模型补全能力，不改变候选数据。旧驱动僵尸经原账本与启动时间确认仍属于原工具宿主；native、原端口和私有目录已消失，不终止父宿主或用户会话。当前只推进定向源码/自动门禁与不启动Web的隔离compiled检查；最终系统opener、API/SSE权限及冷安装未验，不追认为通过。本轮资源清单与失败记录留树外，页面和服务未创建；最后回收状态以CONTEXT现场结算为准。

2026-11-10：旧僵尸launcher及其原工具宿主现场均已消失，属原宿主退出后闭环，未杀父宿主或全局waitpid。18.18.6完整验收在隔离HOME进行，不上传会话或凭据，不触发付费评估；前三次TUI的后台技能描述压缩POST在建连前被拒（无发送、无费用），预置缓存后为0。首轮web驱动曾遗留2个本轮原版Stats进程，已按账本PID/端口/argv定向回收并确认端口关闭，未触碰用户页面或服务；用户现有Chrome标签未操作。

## 私密报告

可能导致凭据或配置值泄露、错误修改用户配置、阻止 OMP 启动、执行非预期代码或绕过失败关闭的问题，请通过本仓库 GitHub Security 页面提交私密漏洞报告，不要先创建公开 Issue。

报告请包含：

- OMP 和插件版本；
- 安装方式与操作系统；
- 最小复现步骤；
- 兼容提示或已脱敏日志；
- 是否仍能打开官方英文 `/settings`；
- 影响范围和你已验证的缓解方式。

不要提交完整 `config.yml`、API Key、token、会话内容或日志目录。只提供复现所需的脱敏最小片段。

普通兼容性、误译和显示问题请使用公开 Issue 模板。
