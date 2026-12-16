## Context

`a8abb066e` 在 16 个逻辑 CPU 的 WSL2 上默认两路用时 116.78 秒，154 文件、2911 通过、2 跳过。最慢十个文件占累计文件时间 71%，不等于墙钟可节省 71%。`cb47df42d` 已合入层级修订：`arch-outline` 的 20,000 层子进程已换成直接验证 20 层 outline/snapshot。保留非递归实现与无产品深度上限；不重复认领这部分收益。

四路上限曾用于防进程风暴，`8c75da77b` 为降低文件系统争用和超时降到两路。现有耗时既有合法的跨检出、发布和监听，也有夹具替局部行为反复启动整条链。旧 Worktree 脚本曾在职责退役后继续通过；`5a2946aab` 后一些更新断言仅能证明没有日志。不能据此断言当时的 Agent 缺少或遵循了某条指导。

## Goals / Non-Goals

**Goals:** 缩短根套件完整反馈时间，允许按功能取证；先消除扩展发现、共享指导处理的重复责任，再按独立故障重新分配验证成本。兼顾可信度、内存、争用与可重复性，让以后的 Change 能识别失去价值的保护。

**Non-Goals:** 不优化 Playwright、vendored LikeC4 或 Nix，不调整 Quality、Record、归档、View、写回等产品逻辑或 `validate --json`；不以删例数、固定用时、每案一测或全局最低成本验收。不新增调查工具依赖、审计阶段或强制映射表。

## Decisions

### 1. 以当前起点衡量全量收益

优化前先在隔离副本取实际起点的完整 `pnpm test` 对照；另用同条件副本对完整改动集作一次全量验收。保留版本、输入差异、OS、文件系统、可用 CPU、内存、Node/pnpm/Vitest、依赖与链接目标、环境变量、初始 dist 和缓存状态、后台负载、起止时刻、退出、文件与用例范围、跳过原因和失败信息。旧版依赖既有构建时给两边同样的可用起始条件并披露；缺失、陈旧和失败另作定向验证，不把新版必需的准备移到计时外。计时覆盖启动、构建、两档和退出；比较墙钟差值与比例，不相加文件时间。拆出适配器后另列其成本和默认范围差异，不把范围变化冒充等效提速。

在同次采样中汇总命令、构建、worker、额外 Node、Git 等全部存活后代的内存与并发，结合 CPU、I/O 等待、上下文切换、超时与重跑情况。Linux 可约每 25 ms 求树 RSS、100 ms 求 PSS，注明共享页重复、漏峰和整机 PSI 的局限；其他环境注明等价观测或缺口。单个子进程 maxrss 不能替代。变化与噪声难分时报告证据不足，针对关键不确定性补证。开发中只跑影响所及功能组及必要的跨组路径；入口建成前用等价文件选择。

### 2. 选择、准备和退出是同一次调用的责任

采用根脚本的一次性调度而非并发启动两个项目。复用 Vitest 的参数解析、实际文件发现和筛选语义，按规范化的项目相对路径匹配现有功能目录和显式例外。`pnpm test`、`pnpm test:group <group...>` 共用选择与调度，`pnpm test:nvim` 显式选择适配器。文件全集独立于分组表；先核对默认集合、唯一主组和资源档，再求组并集与用户筛选交集。显式分出适配器，不能通过宽泛排除整个 integration 目录减少工作。保留原生定向用法；校验实际运行集合而非只看构造参数。Vitest 文件参数可能作子串匹配，按精确文件集合约束每档，防止同名或相邻路径越界。名称过滤须区分没有匹配和匹配到平台跳过，按两档合计判空，不能凭单档退出 0 判成功。

`cb47df42d` 静态试分的 153 个普通文件依六组顺序为 15/54/14/17/27/26，另一个文件混合通用管道与 Neovim。只作查漏起点，不固化数量。`core/model` 的 candidate-partitions、delta、sync-writer 按生命周期，`core/templates` 的 sync-engine 按项目工具；通用写回归生命周期。优先复用已有目录，拆分后的文件按真实行为重判，不为分类机械搬迁。默认两档串行、forks 文件隔离和现有超时；核实异常退出、信号、运行器错误与 `vitest.setup.ts` 延迟 `process.exit(0)` 的交互，不能吞失败。保持独立 watch/UI/coverage、LikeC4 与原生 Vitest 使用场景。

初始上限轻 8、重 4，由可用 CPU 截断，至少 1，正整数 `VITEST_MAX_WORKERS` 显式覆盖。依据是 `cb47df42d` 同盘 ext4 独立副本的 16 次定向运行，Node 22.23.1、Vitest 3.2.4，均成功，不含构建：

| 样本 | workers | 墙钟秒 | 同时 RSS / PSS 峰值 MiB |
|---|---|---|---|
| 32 文件、494 轻测 | 8 → 16 | 2.548 → 2.558 | 867 / 417 → 1448 / 637 |
| setup/update/view/config | 2 → 4 | 17.059 → 10.011 | 491 / 339 → 806 / 552 |
| output/expected/workspace-baseline/archive-workflow | 2 → 4 | 16.756 → 15.543 | 751 / 457 → 1101 / 642 |

轻档翻倍没有稳定收益，非自愿切换 3040 → 9882。最后一组均值受最长文件波动影响，顶层 Git 同时峰值都只有 2，不能推断四路 Git 普遍安全。重组后复核默认和手动降至 2、1 的实际 worker、进程树与竞争。证据目录 `~/xirang-forks-FAkydYsn/`、`~/xirang-gitforks-HKnfNrq5/` 的 summary、metrics 与原始采样可供本机复核；不作为运行依赖。

`ensureCliBuilt()` 为空，Neovim 混合测试的 `beforeAll` 写根 dist，`typecheck` 另跑等价检查。将核心 `tsc` 的完整检查与输出、`scripts/build-repair-templates.js` 串接为消费前的一次准备，失败立即停止。覆盖 `bin/xirang.js`、`arch-impact-leaf.fixture.mjs` 和源码 `artifactRepair` 间接读取的 `dist/repair-templates`，不能只识别额外进程。由调用级选择确定依赖，共用本次成功结果；原生定向入口也不能依赖另一测试先运行。去掉测试中途重编译及重复的等价 `--noEmit`，保留核心类型回归门禁。不要调用会清空发布目录并可能构建 LikeC4 的整个 `build.js`，也不要按旧文件存在或时间戳声称当前。用缺失、旧输出加可辨识源码/模板变化、类型错误与构建子进程失败，分别核对消费值和未消费状态。

沿用平台路径 API、显式登记常量及 Node 子进程参数数组，不假定分隔符、大小写或 POSIX shell。同步根脚本用法和显式文件选择；Windows 上保留通用协议、真实 headless 写回和已有 Lua 选择，不能因拆文件漏项。`ea593deed` 已清除失效的 identity audit 引用；`delivery-validation` 保留三个独立交付 Section 的身份，在新的四个基础 Section 中界定根验证。只对照版本化配置，不改变 Nix 或执行远程验证。

### 3. 完整承诺和可信证据分开维护

`semantic-model` 和 `element-contract` 界定本层可以判断的职责、条件、结果和约束；`acceptance-case` 与 `authoring-conventions` 不再把写作目的指向逐案自动化。案例有约束力而不穷尽规则。`section` 已允许多种载体；合理推导与重大裁决仍由现行决策指导处理。Apply 的调查与质量检查分别在 `task-decomposition`、`tdd-checkpoints` 细化，不向阶段、角色和退役指导再复制。具体实现组织及测试工作不成为模型结构；没有新增关系、Kind 或 View。

仅改源，再通过正常同步检查主 Agent、Reviewer、Optimizer 的实际入口与依赖。`guidance/fragments.md` 的 `common-foundation` Philosophy 第 3 条仅为：

> A complete Semantic Model makes clear, at each level of abstraction, how Elements relate and what each must guarantee under the applicable conditions and constraints.

同文件 `test-quality-entry` 只交付触发：

> When changing behavior, moving or retiring a responsibility, designing verification, changing tests or reviewing test evidence, read project-root file `.xirang/references/testing/test-quality.md`.

`guidance/references/testing/test-quality.md` 保留可信证据、隔离、重构存活、单一失败原因和接口改善。替换一次性与持久验证段：

> Verify with a one-time check by default. For both new and existing tests affected by the Change, assess whether the regression protection they provide is worth maintaining and whether the current verification approach remains appropriate.

替换原先优先扩展已有测试、最低成本和边界案例三句及其后的维护句，依次为：

> Trace the behavior to the mechanisms responsible for it and identify how they can fail, individually or together. Check which failures existing tests would catch. Add coverage only for gaps worth protecting, at a boundary that can reliably expose the failure. When checks are equally effective, prefer simpler, more local and faster checks.

> When behavior changes or a responsibility moves or ends, trace the former behavior and its failure modes to affected tests, including tests outside the diff. Determine what failure each can still expose in the current implementation. Keep or adapt useful coverage and remove obsolete or redundant checks in the same Change.

从 `guidance/references/model/context.md` 整条删除以下原文，无替换：

> For code evidence, locate symbols or definitions first with LSP or `rg`, then read the smallest relevant implementation range. For tests, locate the test that owns the behavior before opening test files; do not read whole directories by default.

从 `guidance/skills/snack.md` 整条删除以下原文，无替换：

> CodeGraph MAY accelerate symbol/call/import discovery; otherwise use ACE, `rg`, and `read`. Never read `.codegraph/codegraph.db`.

调查方法交给 Agent。`snack-workflow` 将符号、导入与调用限定为实现证据，没有规定必用工具；保留从模型定位语义、不从模型猜代码路径或由代码创造语义的分工。不添加替代工具清单。新装、升级都从实际入口核对触发和唯一正文，检查旧指令没有在下游继续生效。提示词精确文本持久断言限于协议 token、失败关闭门禁、禁止操作和明确退役的 token；一般解释、标题顺序和示例不作字符串快照。

行为验证准备好后请用户指定参与模型。以同一模型、设置、任务、工具与评分条件比较原工作面与新工作面，优先复用可比轨迹。考察 Agent 是否在宣称通过前发现缺基准块的 v3 Record 提前失败，核实实际错误并构造只改变版本的反例；另用职责迁移后 diff 外仍绿的检查，观察能否识别保留价值、独有入口风险与冗余。保留任务产物、轨迹、遗漏、工具调用、耗时、token 与返工，区分行为改善和成本转移；无可比证据则说明局限。生成文字或代跑命令不能证明 Agent 采取过行动。

### 4. 分离扩展发现、内容读取和入口策略

`readExtensionManifest` 已共享单份声明校验。重复点是 `extensionNamespaces` 吞错收 Set，`scanHooks` 再遍历并拼接，且 `project-config` 与 `hooks/manifest` 反向导入。抽出不依赖加载器的字段定义和保留根判定，沿用 schema、默认值及公共导出；共同的发现逻辑从有序引用得到各位置、目录、声明和问题，按有效 `name` 判定唯一归属。不要再以 Set 静默去重或先发布第一项再发现冲突。只在本次操作共享，不缓存后续读取。即使 `git` 重复启用，也不能把框架 schema 中的 `git.isolation` 当成冲突的第三方配置；集合检查仍失败。

直接核实目录与内置 Git 身份、保留前缀、点号、非法 `configNamespace`、重复位置和反序结果。内容层核实选点、启用顺序、来源、空点、改写后重读与最后追加内联内容；聚合层含两个不可读声明和同一合法声明下两个不可读知识文件。命令层区分显式禁用目录与启用集合、核心查询不读声明、完整投影省略冲突根、显式无效选择报错、check 汇总和读取失败无部分 stdout。保留 `git.isolation` 混合选择、可用 `reach` 扩展根、未设置值、数组位置及父子路径反序投影。预读 `archive.after` 等失败不能产生成功回执或写入。

将 hooks-command 的 11 组历史风险分给这些边界，不机械保留多轮 bin。用 SetupCommand → 实际 Git 扩展 → loadHooks 核实默认链；安装器和静态文档按登记直接核对，更新不补装缺失扩展，安装后入口与登记一致。对外进程只承担编译后入口和真实通道的独立风险。

### 5. 将共享 references 的批次与独立调用分开

setup/update 先按项目计划并同步，`syncAll` 又对每个刷新的 `syncOne` 执行共享收集和写前检查。24 个工具成功刷新时为 1+24 次处理，不是 25 次写盘。保留批次的项目级预检和同步，从单工具路径提取工具自身的写入与清理，完整批次复用已准备结果，独立或局部同步仍准备实际依赖。不以全局标记、跨调用缓存或无条件跳过来消重。规划、登记冲突检查与实际同步各一次；不因此取消权限探测前及写入时不同的路径安全检查。

普通 update 在工具内按登记的 skill 与角色逐文件决定是否写入，沿用现有所有权、用户模型和换行比较规则；setup 与强制刷新仍完整交付。整工具重写会因已同步文件不可写而误报失败，事后复查也无法避免无效写入。以同工具内已同步与漂移文件的内容及文件状态区分普通与强制刷新；对照不可写角色目录下角色已同步与也需修复两种情况，核实退出、提示和重跑。按工具核算完成发布，清理失败不抹去生效提示；setup 的工具与配置独立失败均须可定位。

按已有显式清单与受管证据分开处理工具本地、项目旧 references、历史工作流残留。登记冲突或链接祖先应早于可能建目录的权限探测；共享写入受阻不能提前退役。一个工具失败不抹去其他成功，按实际残留恢复。以共享来源的实际访问和文件变化作一次性对照，区分“相同内容没写”与“不再逐工具处理”，不锁私有函数调用次数。

- 保留一轮全工具 setup → 普通 update → 强制 update，逐步核对磁盘精确入口集合、外部空 `CODEX_HOME`、每个入口的依赖闭包、无孤立与工具目录副本。曾加回 OpenCode 退役命令和 feedback skill 仍通过 326 项检查，故只验计划或存在性不足。去掉 setup 的重复全量抽样，CLI 静默、不建模型和 JSON 诊断另保留。独立空工作区按 Claude、Pi、Codex、OpenCode、Cursor 五种生成机制取样；另核实无工具公共集合及局部工作流。
- 八种编码见 `internal-subagent-generation` 的案例。由同步公开入口读真实文件、刷新再解析；不得只给渲染器解码值。Codex、Pi 各保留安装 → 用户修改 → 普通更新 → 同版本正文漂移 → 修复并保留设置 → 再次普通更新；核对内容、`ino`、`mtimeMs`、诊断及 inherit。分别保留旧 Reviewer、仅受管头、截断正文、Codex 部分字段名/开引号/CRLF 正文/结束符、用户前缀损坏的拒绝与恢复。
- 原 update 七处只验 console 的检查按发现、漂移、刷新、输出重分。单个受管 skill、仅 common 与同名非受管对象不能混用；缺 `generatedBy` 不凭同名认领。用真实完整无漂移工具与过期工具共存区分普通与强制刷新；核实 `TOOL_DISCOVERY`、`RESTART_REQUIRED` 和无事静默。覆盖 Claude、Cursor、Windsurf、Codex、Gemini、Continue、Cline 历史登记及未配置反例；文件、目录、链接、错误标记、用户同名对象和清理中权限失败分别核实实际已删与残留。显式安装拒绝阻挡，普通更新仍能修复其他受管文件；解除阻碍后重跑收敛。

### 6. 保留真实状态，减少重复准备

先核对目标机制、调用方、当前测试及其夹具。只在失效方式和验证效果相同时去重；机制能直接判定时不把子进程一律换成进程内 CLI。`runCLI` 修改进程级状态，`input` 并不接入 stdin。真实管道、跨进程竞争、Git 状态、文件发布与监听不能由该辅助函数替代。测试各自拥有可变工作区。结果对照预期而非两个消费者互相印证；异常要到达预定分支，核实错误码、适用的来源、路径、行号、身份、字段、修复指引、输出通道、退出与受保护状态。

**工作区与首次发布。** `record-workflow` 的无 `.xirang`、空目录、只有空 model、仅占位、模型完整但缺配置，在真实磁盘由 setup 判定与合法初始化空基准区分。基准读取区分空、缺根、非法 UTF-8、未声明 Kind；损坏不降格为空。轻量核实 search/query/outline/snapshot/impact/export 各自受守卫约束，export 拒绝无产物。保留 plan-remove、arch validate 及带 Change 校验的独立路径、Record 诊断转换与绑定、Change 创建无残留、Candidate clean/current、status、validate、promote 拒绝和无有效凭据。中断时缺配置不先恢复，恢复配置后可继续；补全在缺配置、模型不可读或链接不安全时不泄漏建议，恢复后可用。

首次 Build 从 setup、Record、Candidate 到目录事务提升；首次 Change 从合法空基准、绑定、完整 Delta 到实际归档、清单写入与重读。各保留一条，均无分区占位。LF/CRLF 在提升边界核对快照字节、history 与活动清理，摘要不匹配无错误清理。空模型查询、多根、占位与 View 删除分别验证。空关系和视图分区均无物理目录时，以有根和 Kind 的真实模型验证读取、校验与 current 初始化；实际重新检出作一次性证据，不常驻两条 clone。

**Record 状态与修复。** 文件和 stdin 使用可区分输入，保留真实管道、带空格路径、准确出处和行号、文本与 JSON 失败通道及不改原件。悬空 `records/Source.md` 报 `CANDIDATE_SYMLINK` 和路径，无 reviewDigest。相关对象变化后 status 成功给出 `relevant-drift` 与身份、validate 明确拒绝，局部更新后 `fresh` 且校验通过。绑定仍活动，列表核对文件名、上下文和 Change；Change 状态两种格式只列精确绑定名，不附漂移或覆盖信息，`--no-quality` 不移除清单，`--no-records` 不影响其他结果。完整 v3 文档明确拒绝且字节不变，排除 `.xirang/framing/`，进程内核实 `framing list`、`record coverage`、`record consume` 退役。

**真实 Worktree 交付。** 七种旧改名与暂存组合依赖已退役的归属推断。保留一条当前扩展启用、Hook 可读的真实链：源端跟踪的绑定 A、忽略且未跟踪的绑定 B、未绑定 C、未授权修改 D。源 status 给出 A/B；从 HEAD 建干净 worktree，转移 Change 与 A/B，忽略规则不能漏掉 B。转移提交前在实施检出以绝对 `--exchange-root` 记录原 HEAD、实际分支与检出，提交后核对绑定一致才清理源端已转移内容，再写含 `method`、`originalBranch`、绝对 `sourceRoot` 的 `.git-isolation.json`。Exchange 留在原始根。实际 archive 核实 Formal、`data.movedRecords`、原字节、按回执封存原始根 Exchange 且 HEAD 未自动推进；另行提交归档、模型和已跟踪活动路径删除，合并并清理，C/D 不动。改名保留绑定、额外脏路径、基线拒绝、无关暂存、失败回滚与 Exchange 冲突保留专门证据。移除三个只比较 Git attributes、CRLF、空暂存差异的检查和独立克隆比对。脚本只证明集成；若隔离指导改变，另核实 Agent 的停止与清理决定。

**Quality 与 Exchange。** `workspace-baseline` 19 例静态约 39 次委派启动。用 `assign`、`verify`、`openAssignment`、`importOpinion` 在必要真实仓库、worktree、detached 检出上分别覆盖：同名新建、首次证据和历史 UUID 及回滚、双根及 pending、隔离记录前后、owner/identity 冲突、脏路径、分支与祖先、乱序分组与跨提交引用、幂等导入和冲突、Exchange 丢失后的历史编号、OPT 隔离和接续区间。重试不能重绑新 HEAD，拒绝时核对原件且不误发 Context 或遗留新归属。保留真实并发 Review/OPT `--assign -` 共用编号且不覆盖，另核实中断占号、错角色和坏输入不发布。`reviewTaskIssues` 负责字节、隐藏子项和选集，`checkCommittedTasks` 读取实际提交与工作区相异的模型、差量、任务和形成标记；区分缺 Section、跳过历史、仅修正、未提交标记、缺证据、无效提交、越界、有效证据与缺口、Snack 无任务选 Goal 与整体 Review、HEAD 漂移。保留代表性委派到导入，不能用共享 verify 代替不同入口。

### 7. 将输出协议、语义编译和发布事务分别验证

`output.test.ts` 当前 89 个声明展开 176 例；非 Windows 常规路径静态约 150 次建库、461 条夹具 Git 命令，5 处启动展开 9 次 Node，另有 Bash。这不是可节省时间。普通模型和配置复用 `model-fixture`，不要隐式 init/add/commit。`prepareChangeSync` 早于 Git 交付门禁，拒绝先证实具体语义原因；保留真实仓库的非法交付反例。交付、适用路径检查、写入回滚与并发使用独立真实仓库。

- 49 个非法变体按原始字节、frontmatter/类型/字段/分隔符、操作与删除记法、游离内容、规范正文和往返分配到读取、解析与目标编译。保留 Formal/Delta 非法 UTF-8，代码、链接、案例不能替正文。未闭合围栏吞掉下一 Formal Section 时，预览与交付都须报 `CONTRACT_ROUNDTRIP_MISMATCH`。保留已应用与非法操作的区别、预览汇总和可计算的部分差异；拒绝后 Formal、输入与活动 Change 不变且无封存。
- 五类 Formal 重复身份核实 `DUPLICATE_FORMAL_IDENTITY`、两来源与显式无差量下仍拒绝。保留分文件和改名顺序、`SECTION_HOST_REMOVED`、Kind 约束、缺名案例、关系容器额外字段和注释、歧义/冲突/删除载荷、非法声明与独立 Section、原文与编辑围栏、第二根/移除根/Kind 失去资格。按真实来源区分非规范路径与 Formal/Delta 容器。`writeMinimal` 或准备同步处验证原路径移除后不能换 owner，原关系仍在或已移除都不能换 Kind 占容器，同 Kind 元组替换则核实写入。
- 17 个 Markdown 场景保留 LF/CRLF/裸 CR 的解析、生成与回读；CRLF 实际交付核对 Formal 可归一为 LF，正文、注释、缩进、尾空白、结构、案例保真，封存 Delta 字节不变。EOF 开围栏四种尾部（空、换行、四空格、四空格加两个换行）核对原文与代码节点值；七种空格/Tab 缩进代码、表格和 Setext 伪标记核对无差异、修改后保真及不误分段。普通和反引号顶层删除核对目标、差异与生成；真实增一删一保留其他 Section，嵌套删除报 `UNEXPECTED_REMOVED_CONTENT` 且不写不封存。
- 一条真实混合预览交付覆盖隐藏文件/目录、无扩展名关系容器、写回暂存，只有有效单元生效。三种异常隐藏关系输入保留发现与解析组合，核对 `MALFORMED_UNIT`、来源和交付拒绝。仅暂存及占位时预览为零，无标记不通过，`.delta-noop` 普通文件才有效，封存原样且不入 Formal。目录及可用平台的链接不能冒充文件；分别核实 status 完成、outputs、completionMarker 与 validate，不把存在性当合法性或把 validate 的要求强加给只有 proposal 的归档。
- 真实 POSIX 非 UTF-8 名与合法替换字符名并存，核对部分预览、拒绝、修复后交付；分区为文件、Formal 头/正文损坏、根/分区/活动 Change/历史目录为链接时按实际路径核实读写边界、status 先于 Goals 拒绝、补全不泄漏。权限、链接和平台缺口明确报告。
- 两个真实 YAML 消费进程分别核实有效值、`CONFIG_WARNING`、适用的 `IGNORED_CONFIG` 和 `CONFIG_REFERENCE_UNREADABLE`、不泄漏集合键提示及不改源。超长归档业务错误和 Commander 参数错误用真管道分别核实失败、stderr 空、JSON 可完整解析至末尾。保留 Bash 实际执行、跨调用输出隔离、配置拒绝、别名、退役参数、交付/放弃授权、静默与警告、回执及同日同名重用。正常批量静默要实际发现有效 Change，空集合提前返回另验。
- 非交互缺名、缺确认保留代表管道；`--yes` 不补名称，放弃、无效任务、换行 Goal 合法但仍有一个未完成目标均核对对应确认与不写入。排除 `XIRANG_INTERACTIVE=0`、CI 标志及输入输出非终端的干扰，同条件先证普通模式可选择和确认，再证 JSON 不交互、不修改。
- 归档历史在 `archive-paths` 配合真实临时目录验证交付/放弃、异日、同名、孤立 pending、目录撤回和组件长度边界。同名 pending 优先，无关候选不变，解除后恢复。分别保留枚举前/后恢复活动源、检查标记时回滚、枚举后另一次归档移走源；不把不稳定状态报完成或回退旧回执。核实重试诊断、带日期和无日期（活动优先、去重）候选的实际 stdout，保留取得写锁后再判定、真实跨进程竞争及恢复。
- 四个诊断组合独立保留：放弃安装失败且清理失败的文本与 JSON 均含原始和补偿错误、活动原件不变，无须 Git；交付移动及 Formal 回滚双失败保留真实 Git 与故障注入，核对两因、可恢复原文件位置和活动状态；成功后暂存清理失败仍有实际回执，`FORMAL_STAGING_CLEANUP` 为 warning，模型及封存生效、活动源已移走。

### 8. 按资源性质保留 View 与写回证据

View 纯路径、事件分类、投影与快照用直接边界，并保留解析和生成次数保护。真实监听、重扫、启动及 readiness 前后修改、父目录监视、归档和目录消失、缓存失效和同字节恢复、瞬时/持续 rename 故障、发布失败/回退/恢复、Formal、Change、Candidate 独立有效性及诊断来源不可因慢而合并、缩短等待或改模拟。平台无监听能力列明跳过。

写回的 5 处 spawn 实际展开 18 次（4+6+1+1+6）。`writebackExpectedModel` 直接接受 Buffer/字符串，核对各损坏字节位置、选定源类型与篡改头、合法 U+FFFD、格式和行号、Contract 与任务组合诊断、修复模板及重试归属、原子替换、失败原件和其他 Delta/Formal 不变及回读。真实 bin 管道保留非法字节与合法替换字符的区分、成功、`INVALID_INPUT`、`INVALID_TARGET`、`data.ignoredChanges`、`TAG_RESOLVE_FAILED`、通道与退出。拆开混合文件，真实 Neovim 只承担适配器端到端证明。

## Risks / Trade-offs

- [失去关键覆盖却得到更快的绿灯] → 从发现全集核对实际执行，检查可区分错误实现的反例，区分定向、完整和跳过；不以文件数下降或抽样成功证明全量。
- [编译过期或重叠，源码错误被旧 CLI 掩盖] → 准备先于消费，验证不同入口拿到的可辨识内容及失败传播，隔离实验副本。
- [高并发放大内存峰值、仓库锁竞争或监听不稳定] → 按资源顺序调度、真实隔离、保留手动降档；报告限制，不能通过放宽超时达标。
- [身份冲突使配置指向错误扩展，甚至把部分指导用于实施或归档] → 集合判定先于消费，反序和跨入口失败对照；核心查询独立可用。
- [批次失败后用户设置丢失或旧指导已删而新入口不可用] → 写前检查、区分项目与工具清理时机，核实部分成功与修复重跑。代表安装不能穷尽未抽中工具单装才有的遗漏，生成机制变化时重选代表。
- [指导已更新但 Agent 仍保留无效保护或误删入口验证] → 从真实生成入口比较行为及反例处置，脚本和文字不作为遵循证明。

## Migration Plan

在隔离基线后先建立构建一致性，再按实际依赖推进指导、共享机制、测试调整、最终归组与资源复核。扩展重复者先按诊断去重或区分身份，配置变更由项目方明确决定，不自动改用户文件。受管指导经正常更新分发；回退时按职责撤回对应实现和选择规则，恢复与之匹配的验证入口并重建产物，不用旧目录覆盖用户设置。

## Open Questions

无待决产品语义。Agent 行为验证的参与模型在实施具备测试条件时由用户指定；资源与性能是否达标由完整改动集实测决定。
