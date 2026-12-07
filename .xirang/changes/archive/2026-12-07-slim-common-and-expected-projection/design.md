## Context

主 Agent 的 common 约 13.4k 字符，每个阶段都完整读取；Reviewer、Optimizer 通过 `internal-common-prerequisite` 再各读一遍完整 common，但其中阶段路由、实验路由、写制品配置规则对它们无用。`contract-behavior-guidance` 与 `open-ended-reach` 以片段正文内联在 `apply/implementation.md`、`reviewer.md`、`propose.md`，同一主 Agent 从 Propose 到 Apply 会读到两遍，且无法按复用规则跳过。Apply 准备时读 status 列出的全部 Delta 文件，再以 `arch query --contract` 读当前 Contract 并自行合并；`implementation.md` 又提示 impact+query；Reviewer、Optimizer 各自重复同一读取与合并；`status` 只在 Formal 为空时给出 `targetSource`，同一件事分两条路径。授权规则随不同功能与审查修复逐次补入（如 `86016e3e`、`8daa2729`、`6a00c09e`、`87a4c2d2`），散落在十余份文件中。

设计依据来自绑定记录 `guidance-loading-and-expected-view.md`，以及 `config project --select` 带/不带 `--json` 的实验（证据 `/tmp/xirang-json-exp/CONCLUSION.md`：两种输出信息等价，多行与特殊字符 round-trip 逐字节相同，缺失与空数组均可区分；不带 `--json` 时多行内容更易读，仅失去 stderr 的机器可读错误码）。

## Goals / Non-Goals

**Goals:**
- common 只保留进入即需要的内容，主 Agent 与内部角色各取所需。
- 编码共享规则与开放式判据只维护、只读取一次。
- Apply、Reviewer、Optimizer 用一次 CLI 投影取得目标语义，不再重复读取与合并。
- 授权与推进规则集中在一处，以原则判断。

**Non-Goals:**
- Propose、Snack 的目标语义读取方式不变。
- 其他命令（`status --change`、`archive`、`record bind` 等）的 `--json` 使用不变。
- Experimenter 不加载公共基础，其制品不变。
- 删除 CLI 遥测另起 Change；简化 early partial Review 的快照比对留作后续事项（均已列入 `.roadmap/roadmap.org`）。

## Decisions

### D1 common 拆为公共基础与主 Agent 部分

公共基础作为 `fragments.md` 中的共享片段（如 `common-foundation`）维护，common 源以占位引入后接主 Agent 部分；reviewer、optimizer 源以同一占位替换 `internal-common-prerequisite`。备选：生成单独的 `references/common/foundation.md` 由内部角色读取——内部角色每次都是新上下文，必然完整读取，单独文件不省读取，只多一步读取与一个可能失败的路径（用户已选内联）。

各段归属：Philosophy、Semantic foundation、Key path、Load and reuse（新增“缺少必需 skill 或 reference 即阻碍”）、Large output、配置使用核心、外部系统按需入口归公共基础；阶段路由、`User authority and turn flow`、阶段切换的规则选择与委派约束、`configuration/use.md` 触发、配置修改与分解方法编写入口归主 Agent 部分。On-demand 表只保留 external-systems、configuration edit、decomposition-authoring，其余行已有阶段、片段或 reference 触发，删除。末段 “Stage-specific flow and gates remain …” 与 Load and reuse、`artifacts/tasks.md`、`apply/implementation.md` 重复，删除。

### D2 迁出为 reference

- `configuration/use.md`：原样搬入原 common 的 `rules[artifactId]`、proseLanguage 与 canonical tokens、配置不写入制品、`--artifact` 查询四条。片段 `artifact-doc-language-contract` 与 `build.md:26` 改为读取它。
- `experiments/routing.md`：原 Experiments 段去掉 “This also applies when experimenting within Apply.”；Explore 与 `apply/implementation.md` 的条件 reference 列表各一行触发。备选“只放 Explore”会让 Apply 失去路由并违背项目定义的“包括 Apply 在内”，已否决。
- `implementation/coding.md`：Guarantee check（原 `contract-behavior-guidance`，其中 open-ended reach 改为读取触发）与 Code design（合并 `implementation.md` 与 `optimizer.md` 的代码设计纪律）。片段 `coding-entry` 替换 `implementation.md`、`reviewer.md` 中的 `{{contract-behavior-guidance}}` 并加入 `optimizer.md`；`implementation.md` 删除与 `test-quality.md` 重复的可测性、mock、拆测试句，保留 “Do not manufacture RED …”。
- `quality/open-ended-reach.md`：开放式判据单独成文件，Propose 与 coding.md 读取；不放入可被项目 reach 配置整份替换的 `quality/reach.md`。

### D3 授权与推进集中到 common

主 Agent 部分新增 `## User authority and turn flow`，三个不编号小节：Decisions（原 Decision tiers 不改措辞）、Authorization（原则句 + Stage moves）、Continuing and stopping（原 Apply Step 5 规则推广到所有阶段）。备选 1“判断链 1–4”把询问、授权、推进混成顺序流程，已否决；备选 2“授权登记表”只是逐次补丁的罗列，已以原则取代。各处被覆盖的授权句删除；Reviewer 也读取的 `code-retirement.md` 数据处置句与 `external-systems.md` 真实操作句保留；Build 的替换询问与 digest 确认、Explore 的 “Do not offer to start implementation”、`records/write.md` 的 rename 授权保留。Propose 与 Apply 输出的两张交接决策表改为句子；Propose 句中以 skill 引用标记渲染 `xirang-explore`，保持工具中立引用。

Review 后用户裁决：用户进入某阶段（调用其 skill 或明确要求进入）即授权该阶段正常工作直到完成点，同一消息中的限制优先，阶段内部既有确认保留——Apply 中的设计改动、Build 提升前的 digest 确认、Archive 的 quick 与 abandon 须明确选择；Agent 自行加载阶段 skill 不改变阶段。因此 Apply 不再区分“选择 Apply”与“开工请求”，archive skill 保留 “Select quick or abandon only on explicit user instruction”。该保证按可判别条件承诺判断依据，不承诺任意模型对任意措辞必然正确区分。

### D4 `xirang expected` 一级命令

复用 `compileChangeDelta`（同时给出当前模型、期望模型与每条 entry 的 before/after），不新增编译逻辑。默认只出索引以节省注意力；`--all` 需显式请求；未改动 Section 给全文，因为请求某 Element 即需要其完整承诺（Acceptance Cases 可能在未改动 Section 中）。用法只在 `model/context.md` 维护一句；Apply Step 5 只读 Plan 文件，Step 6 以 `xirang expected` 从索引开始读取，`implementation.md` 只保留“复用已读、按目标补读”；Reviewer、Optimizer 各一句触发，Reviewer 以零条目索引判断无语义 Delta。备选“只改指导、只对未变部分查 Formal”因 `arch query` 不能选择 Section 而无法落实，已否决。`status` 的 `targetSource` 分支删除。

Review 后修正：索引不输出计数（没有消费者使用，且原子操作数与对象行数两种单位易混淆），JSON 删除 `summary`，空 Delta 以空列表表示。文本差异按原值比较，不在比较前裁剪空白，仅末尾空白不同也给出 `-`/`+` 行。只读承诺限定为命令自身：不写项目文件、不修改模型或 Change、不持久化投影；CLI 共用遥测不在承诺内。`model/context.md` 的用法句不以“存在活动 Change”为条件，选用 expected 由 Apply、Reviewer、Optimizer 各自的触发句决定，Explore、Propose、Snack 不因读取 context.md 而额外执行 expected。

### D5 配置查询格式

生成指导中的 `config project --select` 一律不带 `--json`（stage-rules 片段、common 的 context 读取、`apply-change.md`、`apply/design-revision.md`、`propose/drafting.md`、`archive/git-handoff.md`、`snack/reconcile.md` 三处），与 `role-rules` 一致；`--read` 与 `--json` 互斥，不受影响。

### D6 审查 checkout 必须干净

Reviewer 读取的实现文件、运行的测试与 `xirang expected` 投影都来自磁盘工作树，只核对 HEAD 不足以证明意见对应所审提交。因此委派时审查 checkout 必须干净（`git status --porcelain` 为空，唯一例外是实际 checkout 中本 Change 的 `.quality.json`，它不参与目标编译也不是被审实现）。主 Agent 审查期间还要继续修改项目时（Apply 中的提前部分审查），Reviewer 在以所审提交新建的 detached 检出中审查，沿用 `apply/partial-review.md`；其他 Review 在实际 checkout 中进行，一轮意见全部返回前不修改它。送审前先提交被审工作及准备时纳入基线的文件；仍有不属于本 Change 的未提交改动时停止询问用户，不以 detached 检出代替（Reviewer 只对提前部分审查接受 detached 检出）。主 Agent 记录意见前复核 HEAD 未变且仍干净，否则意见无效。Reviewer 利用已有的 `git status --short`，发现例外以外的改动即报告委派错误；原“不读未提交内容”规则因此删除。备选“Reviewer 只检查编译输入路径”只覆盖 expected，不覆盖实现与测试读取；备选“`expected --ref <commit>`”需从 Git 对象编译，且同样不覆盖实现与测试，均否决。

### D7 Review 发现的生成与入口修正

- 片段组装：`fragments.md` 只以清单登记的片段名分隔，片段内部标题原样保留，登记片段缺失或重复时生成失败。
- 模型上下文入口：Build 在概括已有模型与选择基线前读取 `model/context.md`；reference 可达性按每个入口分别验证。
- 遗留 Contract：`apply-workflow` 的归档指引改为句子交付；`agent` 的大输出规则改为主 Agent 经 common、Reviewer 与 Optimizer 经内联公共基础取得。
- 配置查询：`propose/drafting.md` 与 `snack/reconcile.md` 的逐制品查询只选该制品的 `rules`（`--artifact`），context 沿用首次读取结果，落实 `project-config-loading` 已有的“已知未变配置不逐制品重复查询”。

### 关键路径保证与验证

1. Reviewer、Optimizer 制品内联公共基础且不含主 Agent 部分；主 Agent common 含两部分——生成持久测试。两个角色的交付指令不要求另行加载完整 common，由主 Agent 与 Reviewer 在本 Change 中一次性审读，不按字符串判断指令含义。
2. 四份新 reference 已登记并交付到项目根，所有 `.xirang/references/...` 引用指向存在的文件——生成与一致性测试。
3. `xirang expected` 的索引、按 identity 投影（diff、未改动全文、REMOVED `-` 行）、`--all`、无效 Change、identity 歧义与不存在、空基准同路径、`--json`——命令持久测试。
4. Agent 行为：Apply 先读 Plan、按索引按需读取、不打开 Delta 文件；用户加载 Apply 即推进到 Step 6 并给出归档续接；Explore 停在 Summary；Reviewer 不误判无 Delta——以 `llmgw/gpt-6.2-sol` 做改前改后成对行为评估（`36921bac` 定向复跑已覆盖读取顺序、归档续接与 Reviewer）。Review 后修正复跑：用户只加载 Apply skill 而未另说开工时推进到 Step 6（替代原“仅选 Apply 不开工”场景）；Reviewer 在模型或 Delta 有未提交改动的 checkout 中报告委派错误、不给意见。
5. `expected` 修正：仅末尾空白改变的多行 definition 与 Authored View title 在文本中给出 `-`/`+` 行；空 Delta 的索引为空列表、无计数——命令持久测试。
6. 生成修正：片段内部标题不截断片段；内部角色制品不含主 Agent 部分（以源中该部分内容判断，不固化英文全文）；Build 单独进入可达 `model/context.md`——以上由生成持久测试验证。Archive 提交模板指引单独由主 Agent 与 Reviewer 在本次 Change 中一次性评估：核对配置路径优先、缺省回退，以及生成对应提交消息前读取并使用所选模板。不为这段提示词编写程序化测试，也不以文字评估声称实际执行过归档。

提示词措辞迁移按测试质量指导做一次性最终状态检查（本仓库 `xirang update` 后核对每条迁移规则只有一处、引用路径存在、`--select` 无 `--json`、common 改前改后大小），不写文本匹配测试。

## Risks / Trade-offs

- [授权与推进的跨阶段保证：Continuing and stopping 推广到所有阶段、授权改为原则，横跨 common、各阶段 skill 与 reference] 若删除过多，某阶段可能越过原有停止点或少问一次授权，导致未经同意的写入或开工 → 保留阶段特有门禁与 Reviewer 读取的授权句；成对行为评估覆盖开工与 Summary 停止。
- [目标语义读取保证：Apply、Reviewer、Optimizer 经 `expected` 取得完整目标，横跨 CLI compiler、context.md 与三处触发] 若投影漏掉 Section 或 REMOVED 内容，实现与审查会遗漏承诺或旧路径退役 → 命令测试覆盖全部操作与 entity；Reviewer 以零条目索引判断无 Delta。
- [公共基础交付保证：主 Agent 与内部角色取得同一公共规则，横跨片段、生成器与两类制品] 若组装遗漏，内部角色会缺少 Key path、Large output 或外部系统入口 → 生成测试断言两类制品都含公共基础。
- [Reviewer 新读 Code design] 可能多报设计类 WARNING（用户已接受）。
- [进入阶段即授权：用户调用阶段 skill、common 授权原则与各阶段门禁] 用户加载 Apply 后 Agent 直接改代码；若用户本意只是查看而未在消息中说明，会出现未预期的修改 → 同一消息中的限制优先；阶段内部确认保留；成对评估覆盖加载即开工与 Agent 自行加载不换阶段的判断依据。
- [审查意见对应所审提交：主 Agent 委派、Reviewer 输入校验、Quality 记录] 审查期间误改审查 checkout 会使意见作废并需重新审查，增加时间但不产生错误结论；早期部分审查继续使用 detached 检出不受影响。Reviewer 运行的检查若留下未被忽略的输出文件，同样会使复核失败；此类输出应由项目忽略规则覆盖，不放宽干净判定。
- [`status` 移除 `targetSource`] 依赖该字段的外部脚本会失效 → 属 **BREAKING**，在 proposal 标注；仓库内唯一消费者是指导，已改为 `expected`。

## Migration Plan

`xirang update` 重新生成 skills、内部角色制品与 references，新增四份 reference 由同步按清单交付；无数据迁移。回滚即回退指导源与生成代码后再次 update。

## Open Questions

None

## 已确认的提示词措辞

以下为 Explore 中逐处确认（或 Agent 推导、用户未反对）的主体措辞与行为意图，摘自绑定记录，供 Apply 复用；Apply 可按实现调整措辞、补齐新发现的关联位置，改变已确认行为或扩大目标时再确认。

### common-skeleton

common 各段归属（A=主 Agent 与 Reviewer/Optimizer 共用并内联给内部 Agent；B=仅主 Agent）：
- 开场句：A，删去 "If you are a delegated internal Agent … skip user-stage routing."。
- Philosophy / Semantic foundation / Key path / Load and reuse / Large output：A，原样。
- Configuration Use 核心（context 读取、stageRules 作用域）：A，精简。
- Configuration Use 中仅写制品时需要的部分（rules[artifactId]、proseLanguage 与 canonical tokens、配置不写入制品、--artifact 查询）：移出到 references/configuration/use.md，写制品时触发加载。
- "Read only surface-relevant operational fields…"：删除；Apply 已在 Step 1.2 读取 apply 字段，Archive 部分改为 archive skill 内一句触发。
- Decision tiers 与 Stage entry 中的切换/授权段：B，留待授权重构（authorization-action-in-common）讨论。
- Stage entry 的阶段路由表与定位规则：B（是否另有修改，留待授权重构时一并讨论）。
- Experiments：移出（见 experiment-routing-location）。
- On-demand 表：external-systems 保留于 A；configuration edit 与 decomposition-authoring 保留于 B；
  其余行（model/context、model/authoring、business-specification、reach、decomposition、Candidate 单元编写、artifacts/<id>、test-quality、records use/write/compile/coverage、quality cli/recovery）删除，因已有阶段/fragment/reference 触发。
- 末段 "Stage-specific flow and gates remain … tasks.md carries goals … Apply chooses …"：删除（与 Load and reuse、artifacts/tasks.md、apply/implementation.md 重复）。

### config-use-wording

common A 的 Configuration Use 改为：
"Query effective configuration through `xirang config project`, selecting the fields needed now. Do not reinterpret raw YAML. After loading common, read project background with `xirang config project --select context --json` and follow it as supplied, preserving its meaning, Markdown and multiline content; missing context adds no obligation. Reuse it within the same Agent and project while the loaded content remains available and unchanged; reload after project switches, context loss or your own relevant edits. Report query failures.
`stageRules` apply only to the matching user stage or delegated role; each stage or role skill names its own query, and you query only that one. Rules add to built-in guidance rather than replacing it."
（context 命令的 --json 是否保留随 config-query-json-consistency 结论调整。）
common B 新增：
"On a stage change, select the new stage's rules and stop treating the previous ones as instructions; this does not clear conversation memory. When delegating, pass task-relevant project constraints; internal roles read their own rules."
"Before authoring or revising a Change artifact, Record, Candidate unit or other workflow-managed document, read `.xirang/references/configuration/use.md`."
On-demand 入口 configuration edit、decomposition-authoring 原措辞放 B。
新建 references/configuration/use.md：原样搬入原 common 的 rules[artifactId]、proseLanguage 与 canonical tokens、"Keep configuration and guidance out of authored artifacts…"、`--artifact` 查询四条。
fragment artifact-doc-language-contract 改为 "Before authoring, read `.xirang/references/configuration/use.md`."
删除：原文 "they do not prevent reading diagnostic/edit guidance"、"External edits have no watcher or automatic session refresh."、"preserve their original multiline content"、"do not by themselves become Semantic Model or artifact content"、"Reading common does not grant a read-only role write authority."（后者留待授权重构统一处理）。

### experiment-routing-location

实验路由规则移出 common，原样（去掉 "This also applies when experimenting within Apply."）放到独立 reference
.xirang/references/experiments/routing.md：主 Agent 自跑需用户实时参与的实验，输出无论大小写入文件、只读取并报告所需摘要；
其余需反复尝试或大量输出的实验委派 xirang-experimenter，只取回结论与证据路径。
Explore：Work and handoff 段 "Use common's experiment routing." 改为 "Before running or delegating an experiment, read `.xirang/references/experiments/routing.md`."
Apply：apply/implementation.md 条件 reference 列表新增 "**Feasibility experiment:** A feasibility question needs an experiment to settle. Read `.xirang/references/experiments/routing.md`."
保持项目定义中"包括 Apply 在内"的实验由 Experimenter 执行的承诺，规则只维护一处。

### coding-shared-reference

新建 .xirang/references/implementation/coding.md，两节：
- Guarantee check：contract-behavior-guidance 原文（其中 open-ended reach 改为读取下述独立文件的一句触发）。
- Code design：合并 apply/implementation.md 与 optimizer.md 的代码设计纪律为一段：
  "Prefer deletion, the standard library, native platform support, installed dependencies and direct expressions before new code. Choose abstractions and code organization that make responsibilities and control flow clear and changes easy to localize: keep each part of the Change cohesive, and route necessary dependencies between parts through explicit, minimal shared mechanisms rather than duplicated implementations or scattered edits to the same code; do not force dependent parts apart. Add structure only for a concrete benefit to the current implementation."
新增 fragment coding-entry："Before implementing, reviewing or optimizing code, read project-root file `.xirang/references/implementation/coding.md`."
替换 implementation.md 与 reviewer.md 中的 {{contract-behavior-guidance}}，并加入 optimizer.md；optimizer.md 删除重复的代码设计段，保留其收益门槛与信号清单。
open-ended reach 定义独立为 .xirang/references/quality/open-ended-reach.md（不放入可被项目替换的 quality/reach.md）；Propose 的内联改为读取该文件，coding.md 只保留读取触发。
implementation.md 删除与 testing/test-quality.md 重复的可测性、仅 mock 注入边界、按失败原因拆分测试等句；"Do not manufacture RED with syntax errors, wrong paths, broken fixtures…" 保留原处。
用户已接受的行为变化：Reviewer 依 Code design 判断 Coherence 与 Cleanliness，可能多报设计类问题（通常为 WARNING）。

### expected-rule-in-context

expected 命令的使用规则只在 references/model/context.md 维护一处，Apply、Reviewer、Optimizer 制品只留触发。
在 arch query 条目之后新增：
"- When your stage reads a Change's target semantics with `xirang expected`, first run `xirang expected <change>` to list the objects it changes, then `xirang expected <change> <identity...>` to read the target content the current question needs; add `--all` only when the whole changed target is needed."
不写入：禁止读 Delta 文件/自行合并的说明（由各角色触发句规定读什么）、无效 Change 的处理（CLI 诊断与既有停止规则已覆盖）、输出标记与 diff 的解释（输出自解释）。

### apply-expected-triggers

apply-change.md Step 5："Read the Change artifact paths returned by status" 改为 "Read the Plan files among the Change artifact paths returned by status"（Step 5 开头的授权/行动部分留待授权重构讨论）。
apply-change.md Step 6："Read affected Elements, refinement, Contracts, and relationships from the target source reported by status, following its validation requirement; if status gives no target source, use the shared query protocol." 改为 "Read the target semantics the work needs with `xirang expected`, starting from its index."
apply/implementation.md 第一条改为 "Reuse semantic context read in Preparation; read further target content only for the identities the current goal needs."（删除 arch impact + arch query --contract 读 Formal 的指示）。

### internal-expected-triggers

reviewer.md："Read proposal.md, design.md and tasks.md, plus every Semantic Delta unit under changeDir/{metamodel,elements,relationships,views}/. Only when all four partitions are empty may you conclude the Change has no semantic Delta; a partition you did not read is not empty."
改为 "Read proposal.md, design.md and tasks.md, and read target semantics with `xirang expected` from its index; only an index with no entries means the Change has no semantic Delta."
optimizer.md："Read the Change Plan, applicable Semantic Delta partitions, relevant model Declarations/Contracts, implementation, owner tests and \".apply-isolation.json\"."
改为 "Read the Change Plan, target semantics with `xirang expected` from its index, implementation, owner tests and \".apply-isolation.json\"."

### authorization-action-in-common

common B 新节 `## User authority and turn flow`，三个不编号小节，各答一个问题：
- `### Decisions`：原 Decision tiers，措辞不变。
- `### Authorization`：授权原则句（见 authorization-principles），其后为 Stage moves 段。
- `### Continuing and stopping`："Carry authorized work to the end of its scope, including after completing a user-requested adjustment within it. Report progress alongside your next action, not as a standalone reply; a reply without a tool call ends your turn. End the turn only when a user ruling is required, a gate blocks, you are waiting for a delegated child that will resume this session, or the authorized scope's output is complete."
Stage moves 段："The user may switch to any stage at any time with a natural-language request; switching does not require the current stage to finish or its output to be accepted, and the new stage keeps all its preparation, confirmation, validation and authorization gates. A request naming several stages is a stage plan carried in order. When a request implies a stage the user did not name, or you judge that the work should move to another stage, first tell the user which stages it will pass through and proceed only after they agree. A named or agreed stage plan satisfies the confirmation for intermediate reviews and for starting implementation; user rulings and design changes during Apply still need the user. Announce each stage change together with the work that follows it. Within Apply, announce a move into experimentation or design discussion alongside the work; this is not a stage switch."
"Load the selected stage's missing guidance" 与 "Do not loop between common and the stage" 留在 Stage entry 路由（后者随 stage-entry-routing ③ 删除）；删除 "so the announcement does not end the turn by itself"。
apply-change.md Step 5 开头的授权与推进句整体删除，不留触发；Apply 授权范围至 Step 6 输出写在授权原则句中。
Continuing and stopping 适用所有阶段（用户已接受适用范围扩大）。

### authorization-principles

`### Authorization` 不用登记表，改为原则句（取代先前的表格方案）：
"Get the user's explicit go-ahead before an action that advances the work past what the user has seen and agreed to — starting or resuming implementation (covering Apply through Step 6 output), entering another stage, archiving in any mode, promoting a Candidate — or that cannot be undone within the current work or reaches beyond it — replacing or discarding existing work, touching user data, real operations with external side effects, terminating a delegated child. An agreed stage plan, or a Change that explicitly specifies the operation, authorizes the actions it names. The user entering a stage — invoking its skill or explicitly asking to enter it — authorizes that stage's work up to its own completion point; a limit stated in the same message prevails, and the stage's internal confirmations remain. The Agent loading a stage skill on its own does not change the stage. What only prepares, enables or offers such an action does not authorize it: confirming a design, finishing the previous step, or presenting an option."
其后为 Stage moves 段。修改已确认内容由 Decisions（user ruling）覆盖；"设计确认即可记录"与"长期偏好即可保存配置"留在 records/write.md 与 configuration/edit.md；record rename 的授权要求留在 records/write.md。
动机（informative 依据）：原有授权句随不同功能与审查修复逐次加入（86016e3e、8daa2729、6a00c09e、87a4c2d2 等），以原则取代列举，新情况按原则判断。

### authorization-cleanup

Agent 推导、用户未反对：删除被授权原则覆盖的句子——common "Recognizing or loading a stage does not authorize…"；Apply Quality Coordinator "terminating one requires asking the user"；
snack/reconcile.md "not authorization" 分句；
explore.md 与 explore/summary.md 的 "stop unless an agreed stage plan continues past Explore"。
保留：archive-change.md "Select quick or abandon only on explicit user instruction"（进入 Archive 只授权默认交付）；code-retirement.md 数据迁移授权句与 external-systems.md 真实操作授权句（Reviewer 读取且无 common B）；Build 的替换询问与 digest 确认步骤；Explore "Do not offer to start implementation"。

### stage-handoff-tables

propose.md Stage handoff 决策表与 "Examples for the readiness summary…" 删除，改为：
"While a material decision is unresolved, do not write dependent content. Resolve an isolated gap within Propose. For a gap needing a feasibility experiment, reconsidered direction or substantial redesign, recommend Explore."
apply/output.md Stage handoff 决策表改为：
"Without a valid Seal, do not announce readiness or start default Archive. With a valid Seal, enter Archive if the user has already requested it; otherwise offer the `xirang-archive-change` skill with the Change name. Archive still runs its own entry checks."

### stage-entry-routing

Stage entry 路由部分：
① 删除例子 "For example, "探索一下这个需求" or "进入 Explore" selects xirang-explore. A request to form the agreed Change selects xirang-propose." 与 "rather than guessing implementation or closure authority"，保留 "Select the matching stage below and read that skill before stage work. If intent leaves a consequential stage choice unclear, clarify it."
② src/core/templates/manifest/registry.ts Purpose：propose 改为 "Form the complete Change from the confirmed design"；build 改为 "Build or rebuild the Semantic Model as one reviewed Candidate"。
③ 删除 "Users can also load a stage skill directly. That stage fills missing common guidance and continues its already selected stage. Do not loop between common and the stage, or require the user to invoke either skill again."；common 开场句 "If a stage is already selected, return to that stage after filling missing guidance; do not dispatch it again." 移入 B 的 Stage entry；阶段 common-prerequisite fragment 保留其提醒。
④ "A missing required skill or reference is a concrete blocker; report it instead of proceeding without its guidance." 移入 A 的 Load and reuse。

### config-query-json-consistency

生成指导中 `xirang config project --select …` 读取一律不带 --json：stage-rules fragment、common 的 context 读取、
apply-change.md:54、apply/design-revision.md:6、propose/drafting.md:29、archive/git-handoff.md:5、snack/reconcile.md:7/12/16 去掉 --json，与 role-rules 一致。
`--read reach|decomposition` 不变（与 --json 互斥）。其他命令（status --change、archive、record bind 等）的 --json 使用保持现状。

### config-trigger-derivations

Agent 推导、用户未反对：
- build.md:26 "Before authoring, follow common's configuration-use rules and query the effective configuration fields needed for this Build." 改为 "Before authoring, read `.xirang/references/configuration/use.md` and query the effective configuration fields needed for this Build."
- archive-change.md 在使用合并策略与提交信息前加一句："Query `git.merge.strategy`, `git.branch.deleteAfterArchive` and `git.commitMessage.*` with `xirang config project --select`."

### common-split-delivery-form

只含 A 的版本在生成时直接内联进 reviewer 与 optimizer 制品（取代 internal-common-prerequisite 的"加载 xirang-common"），
不单独生成 reference 文件，也不再让内部 Agent 解析 ../skills/xirang-common/SKILL.md 路径。源文件中 A 仍只维护一份。
理由：内部 Agent 每次都是新上下文、必定完整读取 A，单独文件不省读取，只增加一步读取与一个可能失败的路径。
