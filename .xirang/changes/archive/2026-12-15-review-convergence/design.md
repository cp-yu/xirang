## Context

`docs/reflection/2026-12-14-status-required-corrections.md` 记录了 24 次全审失败并修正后，原 Reviewer 的增量复审通过，换人再全审仍有 23 次失败。最后七次全审的阻塞发现集中在格式诊断。r47 暴露原件损坏风险，r68 暴露修正引入的回归。这些观察支持检验重复投入的价值，单凭历史还无法确定返工的唯一原因或节省量。

实现已有检出核对、Change 级写锁、原子替换和制品依赖图。当前 Quality v6 的审核结果、澄清和 Seal 参与后续命令选择。`status` 还会因待办跳过 Quality 查询，使归档前难以同时看清未完成工作和已取得的意见。

## Goals / Non-Goals

**Goals**

使主 Agent 能从实际任务、提交、交付和证据恢复工作，按改进目标与风险安排检查，解决已经证实的偏差。缩短多 Agent 交接并保留关键发现。给用户足够的依据裁决意图冲突和交付风险。

**Non-Goals**

不建设通用调度器、评价打分器、主 Agent 处置台账或豁免体系。保留 Git 与宿主会话原有的历史职责。Exchange 不扩展 Experimenter 的委派协议，不提供清理命令、压缩或自动迁移。

## Decisions

### 共享资料的位置与身份

`agent-exchange` 放在 `collaboration-structure` 下。资料跨越创建、独立工作、导入和归档，还能供实验与验证复用。由 `workspace-init` 建立这个空间，`workspace-commands` 管理委派，`quality-cli-gate` 核对导入，Review、Optimization 和 Closure 使用相同资料。保留 `quality-cli-gate`、`quality-writeback` 和 `quality-aware-instructions` 的身份，分别表达操作、写入和查询。仅调整已不符合职责的展示名。

以原始项目根定位 Exchange。分支或当前检出沿用项目根，worktree 方式沿用隔离记录的 `sourceRoot`。提前委派从调用方指定的原始根取得资料，在实际受审检出取 Git 快照，并通过同仓库与实施基线核对写入归属。原始根可能已经移走了 Change 文件。`--assignment` 从上下文取得实际工作位置。提前局部审查期间只有受审检出需要保持在相应提交，实施检出可以前进。导入成功后才可移除该提前审查检出。

持久归属以 Change 的 `.change-instance-id` 与原始 Exchange 的 `.owner/<UUID>` 共同证明；每份委派 Context 也保存相同 UUID。CLI 在每次操作中核对可用身份依据：读取委派时还核对 Context 与参与的 Change 检出，归档时核对被封存 Change。提前局部审查使用独立 detached 检出时，受审 Change、实施 Change、Context 与 owner 必须保持同一 UUID；实施提交可以前进。移动 Change 与 Exchange 时保留且核对一致的 UUID 仍标识同一 Change；仅凭同名、路径或正式归档回执不认领已有资料。新 Change 在创建时建立 identity 和 owner。升级前的活动 Change 缺少 identity 时，由 `quality baseline` 在校验现存 Quality 后，只有 Exchange 不存在、为空或只含可识别的空正式归档回执标记，且原始根与实施根的归档历史均可确定时，才建立 UUID 和 owner；在创建委派前提交 identity 文件。任一根存在未决历史、回执标记内有资料、缺失/无效/冲突的身份或其他未归属本地内容，CLI 均保留原件并报告不确定性，不自动认领、移动或迁移。普通 CLI 管理的恢复范围限于可定位的原始根、实施检出、受审检出、Context 与 owner；不从用户独立复制、恢复或编辑的任意 Git、Change、identity 与 Exchange 备份组合推断归属。已匹配的 owner 仍使普通读取和本地归档不受后来出现的旧同名历史阻断；正式归档门禁继续检查适用的 pending history。

目录分配使用已有编号与实施检出最新正式历史的并集。独占建目录解决两位委派者同时读到相同最大值的竞争，创建上下文失败可留下空号。工作资料使用自选的非委派位置。生成与受管处理使用显式常量和清单，保留用户材料。路径构造使用 Node.js `path`，真实根核对与仓库相对路径分开处理。Windows 盘符、分隔符和文件系统大小写差异不改变所指的工作区。

### 委派、导入与历史

`workspace review-check` 和 `workspace opt-check` 共用创建和读取两种入口。沿用对基线、独立检出和写入者的分开核对。检查任务时取受审提交的文件，保留结构和选集检查。主 Agent 确定整体审查时机，明确交接暂时无法取得的证据。分组与整体评价使用不同的委派编号。整体委派引用本 Change 中相关的分组和复审意见，兼任的 Reviewer 可沿用会话。核实历史引用时按各自的委派定位；只有本次受审提交才与本次检出 HEAD 比较。这样既能在修正后继续使用早先的意见，又不会把原件改绑到后来的提交。

评价文件与正式记录分开。按委派确定交付字段，Reviewer 写目标、整体或复审评价。Optimizer 写分项结果及其提交，或只读机会。正式交付的起止提交由 CLI 绑定。对只读和无保留改动的情况，Git 祖先判定允许同一提交。首次导入 OPT 从实际 HEAD 得到结果，主 Agent 在继续改动前导入。再次导入相同内容使用已有绑定，避免后续 HEAD 改变历史。

采用 `schemaVersion: 7`，沿用 `.quality.json` 的互斥重读、同目录临时文件及原子替换。旧格式含判断与流程状态，无法可靠还原出新的独立委派，故仅报告不兼容。比较重复交付时使用解析后的 JSON，字段排版不影响相等，意见正文和数组顺序保留。Quality 修改随下一次实现提交一起提交。没有后续实现提交时，沿用交付封存整个 Change 的机制。单独的 Exchange 资料不进入 Git。

### 状态查询与形成路径

保留内置制品图。在状态投影层用 `formation: implementation-first` 指定适用制品，`loadChangeContext` 继续用项目级 schema 和包内定义。标记仅由 Snack 写入，既有 `.xirang.yaml` 中的 `schema`、`created` 不具备该作用。送审核对提交中的同一标记，避免命令行自报豁免。文档齐全与任务处置、独立评价取得与问题解决分别展示。`list` 沿用 `qualityStatus` 字段，用 `MISSING` 和 `PRESENT` 表达记录是否存在，移除 `qualityClarification`。

### 正式收束与本地资料

先在实施检出完成正式事务。用本次归档已经确定的日期和名称，在原始根内部移动本次资料。保护目标免于覆盖。移动失败的原目录保持隔离，后续同名 Change 不能认领旧资料。同名 Change 首次使用本地空间时检查已有目录归属，无法区分旧资料时报告冲突并保护原件，不将其当作可恢复的本次委派。容量统计独立处理本次和累计两个结果，通过现有诊断通道交付。移动失败时仍可统计本次可定位的原件。对重复查询已有归档的调用，沿用原有回执语义。

### 受托范围与独立评价

`review` 说明审查要解决什么问题及何时扩大范围，`reviewer` 说明独立判断和只读权限，`reviewer-protocol` 规定如何取证、引用与交付。按目标组织委派，保持每个目标的语义、实现和证据在同一判断中。并行时沿业务边界分组，整体评价专门检查组间接口和原始诉求，避免把分组结论拼接成集成结论。提前审查负责已提交的局部，复审负责具体改动的影响，二者不能互相代替。

原先的 `reviewer-cleanliness` 同时承担清理、规格外行为和固定分级。按行为后果区分去向：退役职责、实际越界和违反设计决定仍由 Reviewer 依据已提交实现判断，纯维护性建议交 OPT。保留诊断、退役、外部证据和引用指导。保证的检查深度集中在 `coding.md`。五维评价组织已有判断，不产生五轮检查。

把判断对象和既往结论分开。复审先取得对象及相关提交，独立判断当前结果，再比较历史。并行各组构成一轮。各组仍在审查时可先导入和调查已到的意见，保持受审提交。收齐后综合调查，先修正能确定的问题、验证并提交。按 `reassessment` 判断修正的累计影响，必要时针对性复审；原结论大范围失效时重评受影响的组。随后默认续用一位组内 Reviewer，必要时另请一位。无论分组是否重评，整体 Reviewer 都要核实当前提交的组合效果，结合各组原始意见及此后改动判断集成结果。跨目标发现按产生问题的机制归并，证据标出受影响的入口。主 Agent 据此处置，而非替 Reviewer 补写评价。

### Reviewer 工作面

沿用 `guidance/agents/reviewer.md` → `loadAgentGuidance` → 受管角色制品的生成链。`{{reviewer-opinion-schema}}` 只从正式交付 schema 生成。委派输入、Agent 写入的交付和 CLI 导入后绑定的记录是不同的数据形状。`4b88f9c07` 曾修复复审对象缺失；新协议用委派对象及 `reassessment.subject` 保留这项可追溯性。保留运行时 schema 与角色投影一致性的检查，用新的结构替换旧判定字段和等级断言。

以下是按职责复用的主体措辞。实际参数随 CLI 一致调整。保留未受影响的读取、引用、诊断和举证段落。关联处按目标语义调整：读取存在的任务文件；无正式 Goal 时从提案、设计与差量识别独立改进，即使文件中已有修正。限定报告范围时用受托工作而非分配的维度，单独汇总委派只承担整体评价。复审按指定对象及影响交付，不重复五维评价。分组评价通过 Context 引用，不让主 Agent 转录。内部角色仍自行读取各自 hook。`2612b00f5` 将委派输入归给角色描述，目的是避免主 Agent 重复编写审查指示。Reviewer 取得定位委派的三项信息后，还可按需获得背景，例如分组审查后修正了什么。背景用于辅助定位，不增加 CLI 字段；正式范围、意见引用和证据仍从 Review Context 取得，结论仍须独立核实。

**角色描述与范围**

Send the project root, Change name and assignmentId of the Review Context you created. Include any additional context the Reviewer needs.

For every assignment, use the baseCommit-to-HEAD diff to identify the cumulative Change and committed HEAD contents as evidence. A full Review assesses the improvement targets assigned to you, or the whole Change when none are named. An early partial Review assesses the completed goals selected during Apply. A reassessment assesses the named corrections or optimization changes and their effect: whether the original issues are resolved, whether new problems or regressions appear, and whether earlier conclusions still hold. When assigned the overall assessment, read the other opinions named in your Review Context and independently judge how the targets work together: whether they solve the user's original problem, cross-target conflicts or omissions, end-to-end results, overall risk and important evidence gaps.

You are an independent Reviewer. Independently read the Change, Semantic Model and final committed implementation. Never rely on implementation conversation conclusions or the main Agent's assessment. Write only your opinion and your own working files, under the Exchange.

通过 `guidance/fragments.md` 中的 `delegated-responsibility` 共享给 Reviewer、Optimizer 和 Experimenter：

Judge by the overall objective and investigate whatever the assignment needs, but act only within the assigned role and scope. Report a worthwhile finding outside them to the main Agent and continue the work it does not affect.

**输入与检出**

Obtain your Review Context with `xirang workspace review-check "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` and work in the checkout it names. A failed check is a delegation error.

Locate the subject in your Review Context; a missing or ambiguous subject is also a delegation error. For a reassessment, re-read the diff from the commit the earlier opinion reviewed and judge committed HEAD, not your memory of earlier code.

保留从基线到 HEAD 的路径导航。复审依据实际提交重新取证，主 Agent 在导入时通过 CLI 复核 HEAD。

**评价与证据**

Apply the Guarantee check to the guarantees in scope. Distinguish an observed violation from a lack of credible evidence.

上述段首后保留按机制核查和报告的正文，检查相关情形的表述使用 `the other cases`。从目标 Contract 和 Acceptance Cases 识别本次承诺的首句以 `within the assigned scope` 收尾。

For each improvement target in scope — each assigned goal, or the independent improvements you identify from the Change when it has no goals — comment in prose on Completeness (what the improvement achieves and lacks), Correctness (whether key paths and ordinary use produce the right outcome), Coherence (consistency with user intent, the Semantic Model and design decisions, including semantics that may be outdated), Risk (effect on existing behavior, its triggers and consequences) and Evidence (what credible evidence establishes, and notable gaps). Add other observations when they help, and end each target with a brief recommendation.

Report a behavior change that no goal, Delta Section or design decision supports, and an implementation that violates a design decision even when a code comment explains the deviation.

Judge evidence by the Evidence and Test Quality Guidance. You may rely on tests, run results and other objective evidence that apply to the reviewed commit after checking their commit, content, coverage and actual results; decide yourself what to rerun or add. Where credible evidence exists, recommend a persistent test only when it would clearly protect against regression. Run only checks without real-world side effects.

When wording that affects the result allows more than one reading, quote it with its identity and Section or design decision, state the readings and the result under each. For open-ended reach, report the scope question even if the wording explicitly promises the guarantee or the observed case seems unambiguous. Explain what can keep generating new variants and judge by a proposed bounded reading. Report cases outside the reading you judge by as scope questions, not violations.

Name the guarantee each finding concerns by its identity and Section, or by its design decision.

保留证据缺口与缺陷说明。历史对照段使用“an earlier recorded opinion found broken, name that opinion's commit”，保留四类原因的区分。

**交付**

Write one JSON object matching the generated Review opinion schema below to the delivery path in your Review Context. Return that path to the main Agent with a brief summary: your overall judgment, findings worth attention, the targets they concern, and your recommendation.

`{{reviewer-opinion-schema}}`

Invalid delegation or a changed HEAD is reported to the main Agent without writing an opinion.

### 修正与任务引用

`e7909f192` 已把普通目标与修正分开统计，原因是完成普通目标并不表示修正已落实。保留统一的 Markdown 任务解析、两组顶层进度、子项处置和 Skip 继承。`src/core/parsers/task-structure.ts` 目前只接受首个分组为非空 Goals；`checkReference` 在登记覆盖时不区分跳过状态。区分以下两条独立规则：

- **布局看形成方式。** Snack 不预写任务。Review 后有需持续跟踪的修正时，Apply 可直接以非空 `## Required Corrections` 建立 `tasks.md`。只在有明确 `formation: implementation-first` 标记且实际使用此布局时，省去 Goals 和两种目标覆盖警告。显式空 Goals、空修正文件及非法任务照常诊断。有 Goals 时走普通布局。`applyRequires` 仍描述形成要求。`list` 的分母保持普通目标数，只有修正时文本说明没有普通目标，JSON 保留 `no-goals`；`status` 另列实际修正进度。
- **引用看所属任务。** 目标的 Contract 和 Verify 必填，修正可选。先检查字段和引用格式，再以顶层任务状态决定存在性与覆盖：`[-]` 保留原引用和 Verify 供追溯；其他状态仍核对适用的 Formal 或 Expected Section。覆盖集合只接收未跳过目标的引用。跳过子项不释放父目标的约束。若原目标已被取消，先按用户决定落实跳过，再由 Propose 同步目标；不能因为撤掉本次拟新增的唯一 Section 而被迫虚构另一个引用。

同一份任务解析供 `status`、`list` 与选择器、普通及批量 `validate`、目标微调写回、委派与导入、交付使用，各入口保持原有的检查深度。校验和写回以各自目标作存在性查询。`validate` 只在适用时计算两类目标覆盖警告。工作区查询读取该 Change 的元数据，送审与核验则从同一受审提交读取标记与任务。`getTaskProgressForChange` 现有的 Goals 汇总不足以判断交付是否有待办，交付须独立读取两组，不能改用两组合计充当列表的目标进度。无任务文件和仅列修正都不应迫使 Reviewer 编造 Goal。仅有修正的文件不能使 `implementation-first` 变为普通形成路径。

`guidance/references/artifacts/tasks.md` 维护两种布局、字段及引用规则。`guidance/skills/propose.md` 和 `guidance/references/propose/drafting.md` 按适用制品起草与修订。`guidance/fragments.md` 的 `propose-plan-check` 同时进入普通修订和完整收尾，两处都按任务指导复核当前目标的覆盖与 Verify，分开核对历史处置。否则 CLI 虽接受了跳过项，Propose 仍会拿取消前的 Verify 要求恢复已撤销的承诺。关于跳过影响目标的主体措辞：

When skipping would leave target semantics unimplemented, revise the Change through Propose so that its target semantics match what is implemented.

### Apply 的决策顺序

`apply` 说明实施结果与责任衔接，`apply-role` 说明主 Agent 的责任和权限，`apply-workflow` 说明入口与恢复。`apply-quality-integration` 集中表达从审查发现到处置的行为，`quality-orchestration` 承担委派归属、收齐与等待。`task-decomposition` 与 `recovery-protocol` 分别说明工作跟踪与再次失守时如何决定修法。以目标和实际证据组织工作，替换依赖会话清单与旧进度枚举的路由。`tdd-checkpoints` 的测试质量检查仍在添加或更新测试后、运行相应验证前执行。把触发条件直接关联到目标和修正，避免取消 Phase 0 和任务 Check 后误删测试要求。

首次进入与恢复都检查整个 Change。进入时已有未定的目标，不先实施一部分。已经进入实施、处理同一轮发现时，先调查整轮；等用户裁决只暂停受其影响的工作。设计裁决由 Propose 记录与修订，正式交回 Apply 时再核实整个 Change。这样既保护未定的意图，也不会因一项取舍搁置无关且可确定的修正。

修正计划由主 Agent 根据实际机制形成。原始评价追溯到受审提交，任务表示尚需跟踪的工作。一个机制影响多个目标时一起调查、一起处置，按真实入口验证。恢复时对照已导入原文、用户决定、当前模型目标、Git 与验证证据；不能确定已解决时补查。以当时的原件和实际提交为准，避免覆盖历史或把后来的工作当作当时已有的证据。

### Apply 工作面

`guidance/skills/apply-change.md` 的 Design questions 段首句用 “Settle design questions that arise during Apply under common's Decisions.”。保留探索、转 Propose 和修订后核对目标、实现、验证依据与独立意见的触发，复用、修订或重做的判断由 common 统一指导。Preparation 第 2、4 条及 Resume 分别为：

Run `xirang status --change "<name>" --json`.

Stop when the status is `blocked` or required artifacts are missing, and return the specific gaps in formation artifacts or the goal list to Propose. Read the Plan files among the Change artifact paths returned by status.

When resuming, run the baseline check in the active checkout, establish where the work stands from tasks.md when present, Git, the Quality status and this Change's Exchange, and continue at the first Flow Outline step that remains. To resume an interrupted Opt assignment that has not delivered, ask the original Optimizer or a replacement to resume it under the same assignmentId.

Flow Outline：

1. Preparation — follow Preparation below, including Resume.
2. Baseline — run `xirang quality baseline "<name>" --json`. If it lists uncommitted paths, ask the user whether to include them in the baseline or stop; rerun with `--include-dirty` only on the user's choice.
3. Implementation — before the first edit or correction, read .xirang/references/apply/implementation.md; when working from tasks.md, read .xirang/references/artifacts/tasks.md.
4. Review — request the full Review when every goal and Required Correction is complete, skipped by the user or pending only for evidence you cannot obtain yet; record those gaps in the Review Context. Every Change receives at least one full Review unless the user explicitly asks to skip it. Read .xirang/references/quality/review.md to delegate Reviews and .xirang/references/quality/review-findings.md to handle their opinions.
5. Optimization — read .xirang/references/quality/optimization.md.
6. Completion — read .xirang/references/apply/output.md.

准备时按需取得后续指导，写制品时再按共享规则取得语言配置。Snack 专用步骤放在 Snack 的交接指导。委派输入在委派时按角色描述取得，入口的 Review and Opt subagents 段保留角色定位，省去重复的字段说明。既有的 `getApplyChangeSkillTemplate` 通过 `loadSkillGuidance` 组装文件，按明确的 references 清单替换依赖：`quality/recovery.md` 并入 Resume，`apply/partial-review.md` 进入实施及委派指导，`quality/correction-review.md` 与 `apply/repeated-failure.md` 并入评价处理，`quality/optimization-failure.md` 并入优化指导。退役 `quality/wording-clarification.md`、`quality/seal.md`，加入 `quality/reassessment.md` 和 `quality/opt-reassessment.md`。按登记名同步受管制品，保留用户自有材料。

**实施。** `guidance/references/apply/implementation.md` 保留 `Implementation Discipline` 及诊断、实验、退役的原有触发。关键路径段采用：

Consider the guarantees in the target Contracts and Acceptance Cases that the work affects, including those not named in a goal or correction. Identify the key-path guarantees: use those named in design.md; when not named, identify the guarantees that carry each improvement using common’s Key path definition. Establish evidence for them before hardening other cases.

待办修正优先，普通目标按用户指定的顺序或代码、测试证据安排。修改前追到实际决定结果的位置，识别其他调用方与相邻行为。修改后回到实际入口，用 `check the actual outcomes` 和下列措辞核对影响。保留配置、模板和指令的消费者取证要求。任务维护与可选提前审查分别放在末尾：

Check the other callers identified before editing, to the depth the Guarantee check sets; reuse existing evidence only where it covers the same path and outcome.

Keep tasks.md current throughout implementation.

You may request an early partial Review of committed goals that establish or affect a key-path guarantee and can be verified without the remaining goals, when the remaining work, especially work that reuses the same mechanism, would benefit from finding a problem early. Delegate it as described in .xirang/references/quality/review.md and keep implementing while it runs.

自查发现修正后再次失守也需要能进入 `quality/review-findings.md`，在实施和委派自查入口保留触发，不另写一份复发规则。直接在审查步骤恢复时也应能取得 `coding.md` 的 Guarantee check；使用原共享读取片段，已具备现行指导时复用。

**实际委派。** `guidance/references/quality/review.md` 以 `# Delegating a Review` 开头，`apply.self-review.before` 在标题后、自查前。按下列正文组织，并按分组协议明确整体委派的范围与意见引用：

Delegate a Review on a committed state whose required tests pass: those covering the work under review and what it could affect, or the full suite when you cannot bound that. Before delegating, check the work under review with the Guarantee check and fix what you find.

Save evidence the Reviewer cannot obtain from the repository, such as real-environment runs or steps that needed the user, in this Change's Exchange. Create the Review Context with the CLI as described in .xirang/references/quality/cli.md, registering that evidence and any evidence gaps you know of, and delegate to xirang-reviewer with the fields its description lists.

An early partial Review runs in a detached checkout of its commit (git worktree add --detach <path> <commit>) so implementation can continue; remove it once the opinion is imported. Other Reviews run in the implementation checkout, which stays at the reviewed commit until the opinion is imported.

One Reviewer gives a full Review by default. When a large Change divides along relatively independent business boundaries, you may assign groups of goals to parallel Reviewers.

Import each returned opinion with the CLI as it arrives. Handle each round’s findings together as described in .xirang/references/quality/review-findings.md.

The parallel group Reviews form one round. After corrections and any necessary reassessments, create a separate Review Context for the overall assessment of the current commit, referencing the relevant opinions. Assign it to one of the group Reviewers by default, or another Reviewer if needed.

**处置。** `guidance/references/quality/review-findings.md` 以 `# Handling Review Opinions` 开头，按以下决定组织：

1. 摘要定位，读取影响决定的原文。修正或委派下一轮前核实整轮。轮次边界和分组后的整体委派由 `quality/review.md` 说明。提前审查的发现对照当前工作核实；整体审查仍在使用实施检出时可先调查，保持受审状态至导入后再改。查到失守机制，按 Guarantee check 的深度检查其他入口、目标和已有行为。区分报告、自行证实和未决事项。
2. 一起处理同因缺陷。关键或重大风险缺证时补齐，普通缺证如实报告。实现与 Contract 冲突时，按 common 的 Decisions 决定修正代码或经 Propose 修订目标。范围和读法问题按同一规则解决，交 Propose 落实。纯实现质量机会交 OPT，误判保留原件并解释。用户问题按实际决策合并，说明关键路径影响，继续不依赖裁决的工作。
3. 按跟踪需要记录 Required Corrections，按实施指导修正、验证和提交。复发先查修正不完整、此前遗漏、回归、需求变化或新变体；修复或撤销引入回归的改动，重评会持续漏检的方案。用原反例和一个未用于设计修正的相邻情况复核。范围开放或投入明显不成比例时给出修订目标、改变方案、继续投入三种选择与推荐。
4. 处理整轮后读取 `xirang config project --read reassessment`。确认原修正优先续用原 Reviewer；反复未解、怀疑盲区或重大风险需要第二判断时可以换人。通过 `quality/review.md` 委派复审，针对修正与实际影响，原评价大范围失效才相应扩大。

`guidance/references/quality/reassessment.md` 的默认内容：

`# Reassessment after Corrections`

Judge a round's corrections together by their actual effect, risk and your verification evidence. Request an independent reassessment when they affect a key path, carry a serious risk or leave real uncertainty about their effect. When their effect is clear, the risk is low and your verification establishes the result, rely on that verification.

**完成。** `guidance/references/apply/output.md` 的 `# Completion and Output` 正文如下。任务完成和发现解决均以适用证据为准。没有目标清单时仍核对实际改进，暂缺的关键证据仍须补齐。`apply.after` 仅交付一个读取指令，位于完成判断之后，不能依赖后来是否执行归档：

The implementation is complete when every goal and Required Correction is complete or skipped by the user, a full Review has been obtained unless the user asked to skip it, and every requested Review has returned with its findings resolved. Then read and follow `xirang hooks --read apply.after` before summarizing.

Summarize for the user what they have not yet seen: the progress of goals and Required Corrections, the Reviews actually performed or skipped and how their findings were resolved, the Opt result or why Opt did not run, remaining issues and evidence gaps, and the basis of your final verification.

Continue Archive from the same Apply workspace and branch. When the user has already asked for Archive, enter it; otherwise offer the `xirang-archive-change` skill for the actual Change name in your final sentence.

### OPT 委派和接续

`optimization` 说明投入时机、价值与活动结果，`optimizer` 说明受托者权限。`optimization-execution` 负责主 Agent 的委派、接续、处置和复审，`optimizer-protocol` 负责受托者的取证和行动，`optimizer-findings` 负责交付内容。`optimizer-smells` 的候选信号供只读和自主改进共用。保留已有职责关系，沿用本次 Change 已声明的 `optimization` 对 Exchange 的使用关系。

整体评价处理完再优化，避免正确性修正和可选尝试混在一起。原流程由 Optimizer 先只读检查，主 Agent 选组后再委派实施，最后由主 Agent 核验并提交。每次交接都要重新理解相关实现和依据。现在主 Agent 决定是否投入、授权范围和后续取舍，Optimizer 自己对改进和验证负责。默认一次覆盖整个 Change，相关修改按独立改进分别提交，便于只撤销造成问题的改进。后续新委派使用新编号，可续用同一位 Optimizer 或换人。已有缺陷按普通发现处理，与优化分开提交和判断复审需要。这里的 Review 前置条件指整轮发现已依性质和实际影响处理、必要复审已完成且相关独立证据仍适用于当前实现；修正提交本身不机械触发新的 full-change Review。

**从同一入口区分现场。** `src/commands/workspace.ts` 的 `snapshot` 会拒绝本 Change 的 Quality 文件之外的未提交改动，`requireMatch` 要求整个上下文一致。两者保护了普通启动，却无法支持优化已经提交一半时的接手。将检出身份、实际 HEAD 和未提交路径的取得与本次操作的判定分开。复用 `checkoutIdentity`、`dirtyPaths` 及 Git 提交和祖先关系检查，平台路径比较使用 Node.js `path`。在 `workspace opt-check` 上保留以下区别：

| 操作 | 本次核对与结果 |
| --- | --- |
| 创建与普通读取 | 从当前实施检出取得起点，首次启动必须仍在该提交；只允许本 Change 的 Quality 文件未提交。普通检查失败向主 Agent 报告。 |
| `--assignment <id> --resume` | 仅显式接续未交付的 OPT。核对原根、检出、分支、基线、授权和历史，分别给出原起点、当前 HEAD 与未提交路径。改进委派可在原提交或其后代上核对未完成的工作。只读委派仍按原提交与通常洁净要求检查。 |
| 已有交付或正式记录 | 查核原件、导入或继续处置；已有交付不能用恢复入口覆盖。正式结果以已绑定的提交为准。 |

主 Agent 依据现有工作与实际执行情况决定能否交接。原委派中断且尚未交付，确认原写入者已停止、现场可接续后，主 Agent 明示恢复，按 common 向原执行者或接手者说明已知进展与下一步。Optimizer 从原起点检查提交、工作区差异和证据，保护与本次委派无关的工作。无法区分本次委派的改动与其他工作时先报告。CLI 不根据超时、提交关系或文件存在判断执行者是否仍在写入，也不另存进度。原上下文丢失时仍保护现场，按实际缺口重新委派。

**交付与归属。** 从 `src/core/quality/command-schema.ts` 分出 OPT 委派、原始交付和正式记录的形状，`src/core/quality/protocol.ts` 投影交付 schema 和命令说明。`workspace opt-check` 和 `recordQualityOpt` 两处的 `assertOptStart` 依赖完整 Review 和旧交付次序，改用委派自身的实施检出与提交关系。向 Optimizer 提供相关的既有 OPT 交付时，只投影优化资料，避免为读取历史而载入 Review 评价。

`changes` 用各项的 `commit` 定位独立改进，结合收益、文件与行为影响说明实际结果，`verification` 可覆盖多项。CLI 在导入锁内取得结果 HEAD，核对起点至结果、各项的提交身份与区间。各项提交不同，均为原起点的严格后代，且是结果提交或其祖先。局部修复或撤销也可能留下提交，故不要求 `changes` 枚举这段历史中的每个提交。Git 关系不能证明提交是谁的；主 Agent 在继续修改前完成导入，恢复时确认对应的真实结果。此前已导入的历史按委派重试，不按新的 HEAD 重算。只读或无保留改动照常交付，确未执行才记录理由。

### OPT 工作面

**主 Agent。** `guidance/references/quality/optimization.md` 合入失败处置，`opt.before` 紧随 `# Optimization`。中断接手放在 Apply 的 Resume，普通发现处置复用 `quality/review-findings.md`。优化工作面的主体措辞：

```text
# Optimization

Opt is optional. When you run it, start from an implementation whose full Review has been handled; when you decide not to, record that with a brief reason through the CLI.

Create the Opt Context with the CLI as described in .xirang/references/quality/cli.md and delegate to xirang-optimizer with the fields its description lists. The Optimizer finds, selects, implements, verifies and commits improvements across the whole Change in one assignment. An inspection-only assignment reports opportunities without changing the implementation.

Import each returned delivery with the CLI and read its summary. Decide from the actual result and the expected value whether to stop or continue with the same Optimizer or a fresh one; a later assignment can narrow the scope. When Opt ends, decide whether the retained changes need a reassessment by following xirang config project --read optReassessment, and delegate it as described in .xirang/references/quality/review.md.

When a retained improvement causes a problem, start from the observed failure and revert or repair its commit, keeping the reliable work; when you cannot establish a reliable restoration, bring the evidence to the user. Handle a pre-existing defect the Optimizer reports as a Review finding, as described in .xirang/references/quality/review-findings.md.
```

优化结束时才按 `optReassessment` 读取 `guidance/references/quality/opt-reassessment.md`。普通修正复审与优化后复审可分别定制；共用一个文件会将只适用于一个场景的要求带入另一个场景。默认内容：

```text
# Reassessment after Opt

Judge the retained Opt changes together by their actual effect, risk and verification evidence. Request an independent reassessment when they affect a key path, change a mechanism that several entries or stored data rely on, carry a serious risk or leave real uncertainty about whether behavior is preserved. When their effect is clear, the risk is low and the verification establishes that behavior is preserved, rely on it.
```

**Optimizer。** 通过 `getOptimizerSubagentTemplate` 调用 `loadAgentGuidance` 组装 `guidance/agents/optimizer.md`，再由各工具渲染器生成角色制品。沿用现有工具与模型选择、角色 Hook、`delegated-responsibility` 和取证指导。在 `src/core/templates/guidance-templates.ts` 显式登记 OPT 交付 schema 的占位，参照 Reviewer 的生成方式。CLI reference 提供命令与委派输入，受托者直接取得适用交付格式。四种工具的角色正文和协议应一致，保留工具专有的调用提示。

描述和 Role 的主体措辞：

For a new assignment, send only the project root, Change name and assignmentId of the Opt Context you created. To resume interrupted work, send the same details and explicitly request resumption.

You are Xirang's delegated Optimizer. The main Agent owns scope, further investment and independent Review scope. Edit only implementation and tests, commit each retained improvement separately on top of your Opt Context commit, following `xirang config project --read git.commitGuide`, and write your delivery and working files under the Exchange.

Within the authorized scope, find, assess, select and carry out worthwhile improvements, then verify the resulting behavior. Consider dimensions such as readability, maintainability, cognitive and structural complexity, performance, resource use, robustness, encapsulation, type safety and extensibility, among others. Select relevant dimensions from the actual work. Preserve the target semantics and behavior. When the assignment is inspection only, leave the implementation unchanged and return worthwhile opportunities with concrete evidence, expected benefits, costs, risks and verification approaches, or explain why further work is not warranted.

保留 `Treat previous findings …` 段。Authority and evidence 在常规命令旁给出主 Agent 明示恢复时的唯一变化：

Obtain your Opt Context with `xirang workspace opt-check "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` and work in the checkout it names. When the main Agent asks you to resume this interrupted assignment, add `--resume` to that command and reconcile the commits since the original start, local edits and available evidence before continuing. A failed check, or an ambiguous scope, is a delegation error: report it to the main Agent without changing the implementation. Read the Change Plan and relevant prior Opt deliveries. Read the target semantics through `xirang expected` as directed by the model context reference.

Start from the files listed by `xirang workspace changed-files "<change>"`. Stop if the query fails; otherwise follow their callers and dependencies as the work requires, and assess final file contents, not diff hunks alone.

Evaluate and verify 保留以实际收益判断、先取证再改动、共享调用方与组合验证的原文，第二段以 “Before editing, inspect existing behavior evidence first.” 开始。Recovery and handoff 保留局部修复或撤销、保护可靠工作和归属不明时停止回报。职责外反馈沿用共享角色片段。交付 schema 前使用：

Write your delivery, matching the generated Opt delivery schema below, to the delivery path in your Opt Context. Return that path to the main Agent with a brief summary of the actual result.

### Snack 形成与交接

`implementation-first-path` 说明从已有实现形成完整 Change 后怎样转入审查、交付或继续开发。`snack` 把证据判定、制品调和、形成审查与交接分别作为机制；`snack-role` 集中约束写入和交接权限。保留三者的身份、Kind 与层级，原来分列的有效承诺随机制保留。`snack-workflow` 负责具体操作，沿用创建与更新选择、多源证据、Definition 判据、结构授权、预览及一次修复复检。

**形成方式属于 Change。** `new change` 仍只创建目录和可选的说明。由 Snack 形成时，在 `guidance/references/snack/reconcile.md` 的任务规则处指导 Agent 维护当前 Change 的 `.xirang.yaml`，明确写入 `formation: implementation-first`，与原有 `schema`、`created` 等字段共存。已有值匹配时不重写，内容无法可靠读取或有冲突时先核实。只调和一个已有的意图先行 Change，不因此转换其形成方式。`status`、进度、校验与送审从各自所核对的同一份 Change 读取标记和任务；委派去掉自行申报的 `--implementation-first`，避免遗漏任务就获得不同的形成要求。

**基线有两个依据。** Snack 从用户指定的范围和 Git 证据确定实现开始前的提交，Apply 在实际实施检出记录它。`src/core/quality/baseline.ts` 中的 `recordBaseline` 将分支、检出根和起点一起固定，重跑只核对位置。在源工作区先写会让隔离后的检出不匹配；改用转移后的 HEAD 又会漏掉已带入的实现。沿用 `hook-extensions-and-git-adapter` 的结论：在实际分支或 worktree 中、转移提交前首次记录，已有实现提交用 `--base`，只有未提交实现则沿用 HEAD；有待纳入的未提交改动时保留原参数，经用户同意加 `--include-dirty`。后续只核实这份基线。无法从项目证据确定起点时澄清实际范围，不用最近一次提交代替整个实现的起点。

- `guidance/extensions/git/isolation-worktree.md` 的转移前步骤保留交接的起点；Exchange 留在 `sourceRoot`。因基线必须早于转移提交、隔离记录又保持原时序在源路径处理后写入，worktree 首次 baseline SHALL 显式传入 `--exchange-root <sourceRoot>`。CLI 验证该绝对路径是同仓库 checkout；隔离记录存在时，显式路径还须与其一致。身份只在定位并核验目标根后初始化。送审前将仍未提交的实施内容、Change 制品和隔离记录纳入实际受审提交。

否则，即使没有待实现的 Goal，`workspace review-check` 也无法核验 checkout。仅允许本 Change 的 `.quality.json` 尚未提交。当前分支与 branch 隔离同样核验实际 checkout，不另建 Snack Apply 流程。

**Snack 工作面。** `guidance/skills/snack.md` 保留分析入口，`guidance/references/snack/reconcile.md` 的 Output Hints 维护选择与实现起点的交接，主体如下：

1. **Archive without Review:** ask the user whether to skip the independent Review and archive directly with the `xirang-archive-change` skill.
2. **Review first:** when the implementation is already committed, identify the commit before it. Hand that commit to `xirang-apply-change` for the first baseline in the selected implementation checkout, before any transfer commit: `xirang quality baseline "<change-name>" --base <commit>`; when that checkout is a linked worktree without its isolation record yet, also pass `--exchange-root <sourceRoot>`. Obtain a full Review through that skill.
3. **Continue development:** review change → modify code → invoke the `xirang-snack` skill again through your Agent tool → continue iterating.

### 交付确认与正式封存

**授权和事实分开。** `change-implementation` 规定主 Agent 如何判断实施完成。`change-closure` 规定何时、按何种授权结束活动 Change。`archive-role` 依据实际制品和审查情况取得知情决定，`change-archive` 只负责确定性操作，`change-sync` 只在交付内部校验并应用目标。原 `archive-quality-gate` 的职责仅是检查 Seal，删除该 Element，无子项或关联需要转移。`snack precedes quality` 表达选择审查时的先后，不表示每次归档都经过 Quality。

| 交付前的事实 | Agent 怎样处理 | CLI 在任务检查处怎样处理 |
| --- | --- | --- |
| 适用制品缺失 | 说明缺什么，取得继续交付的批准。标记的 Snack 不要求任务文件。 | 缺文件不作待办或无效清单；完全空的 Change 仍拒绝交付。 |
| 有待办，或清单无效、不可读 | 逐项说明待办和已知原因；无法判断时指出缺口。合并需要批准的情况，获准后才继续。 | 有效清单分别取两组待办；无效清单不采信局部统计。需要确认时默认不继续，`--yes` 仍交付警告。 |
| 有合法跳过 | 展示跳过项及理由，含继承原因的子项；只因其他缺口请批。 | 不计为已完成或待办。 |
| 只有局部或分组目标评价，没有整体评价 | 区分用户明确要求跳过与未取得；后者在交付前说明并取得批准。质量记录有版本或读取问题时保留诊断，不把无法确认当作已审查。 | 不用 Quality 判断能否归档。 |

`src/utils/task-progress.ts` 的 `getTaskProgressForChange` 目前只汇总普通目标。交付使用同一解析结果的两组进度，按形成标记选择结构规则；父项仍待办时即使子项全已处置也保留待办。沿用任务进度入口的格式检查深度，引用存在性与语义覆盖由相应的模型校验负责。任务清单非法时即使待办统计为零仍须确认，这是 `dc533c69f` 为防止部分结果误导交付保留的保护。放弃继续只提示可核实的已勾选普通目标进度，单独确认放弃，不走交付检查。

**同一次正式操作。** `src/cli/index.ts` 的参数注册和 `src/core/archive.ts` 的 `ArchiveOptions`、模式分派与回执只保留 `default`、`abandon`。退役 `--quick`、`QUALITY_SKIPPED`、`requireSeal` 及其在预检和安装前的两处调用。既有归档查询仍提前返回。新归档先预读 `archive.after`；交付继续经 `prepareChangeSync`，核对正式模型和差量。保留工作区写入互斥和 Record 锁、活动目录复核、目的路径冲突检查与绑定重读；交付检查范围外未提交路径，在锁内复核准备的 Delta 和模型基准。沿用 `applyPreparedChangeSync` 的安装后检查与 `moveDirectory` 的补偿，把模型写入、活动目录及绑定记录的移动放在同一失败边界。放弃只走封存分支。两者不依赖 Quality 文件可读或版本兼容，不解析、迁移或重写其内容。

在移动活动目录前保留用于定位本次 Exchange 的原始根信息，无法确认时只影响本地处理。复用 CLI 已确定的 `archiveName`，正式封存成功后、返回回执前执行本地处理，失败只报告警告。`alreadyArchived` 不再触发移动、统计、提交或合并。Windows、macOS 和 Linux 按现有常量和 Node.js `path.join` / `path.resolve` 构造受管路径，沿用已有路径、链接及 POSIX 原始目录项保护。Agent 只在新交付成功后据归档路径与 `movedRecords` 单独提交；成功后按回执使用实际提交执行扩展指导。放弃或提交失败不进入合并清理。

### Archive 工作面

`guidance/skills/archive-change.md` 第 1 步保留目标选择与已有归档查询，按下面的规则分派。第 3 步 **Check delivery state** 按需取用已有信息，核对清单时包含子项，清单状态不可靠时说明缺口。只有已授权的跳过不再请批，其他情况合并询问。第 4 步保留原有取消、失败、既有回执和无关改动处理。对应主体措辞：

Default to delivery. Select abandon only on explicit user instruction and dispatch it to step 2 before any delivery checks.

Read the commit guide with `xirang config project --read git.commitGuide` if you do not have it yet. Check the artifacts and imported Reviews with `xirang status --change "<name>" --no-records --json`, and the goals and Required Corrections in tasks.md, if you do not already know them. Before running archive, show the user any incomplete artifacts, pending items with the reasons you know, skipped items with their reasons, and a full Review that was neither obtained nor skipped at the user's request. Ask whether to deliver in that state unless only skipped items are reported, and pass `--yes` to the archive command only after the user approves.

Run `xirang archive "<change-name>" --json`. Bound Records move with the Change unchanged.

第 5 步从 “After delivery” 开始，保留按实际结果提交的指导。第 6 步及模板报告 Change、schema、归档位置、`Review: <full Review obtained / skipped at the user's request / not obtained>`、模型同步和 CLI 的 Exchange 提醒。只转达实际结果和有决策价值的警告，区分 CLI 封存与后续 Agent 操作。`guidance/references/archive/abandon.md` 保留放弃的选择与确认，去掉 Seal，结束句用 “Report the actual result, including any Exchange notices, and stop.”。`getArchiveChangeSkillTemplate` 与 `getSnackSkillTemplate` 均通过 `loadSkillGuidance` 组装各自的已登记入口和 reference。

### 职责、授权与形成判断

`agents` 区分推进依据和参与分工；`agent` 把能改什么、何时需要用户决定、如何委派和判断完成分开。`propose` 负责形成依据、处理缺口、完整目标和交付边界；`propose-role` 负责写入权限、确认来源和就绪交接。整理这些 Contract 时把仍有效的承诺放回对应机制，保留各自的身份、普通 Kind 和层级。工具调用引用有实际的输入、渲染和失败边界，`tool-invocation-references` 使用已有的 `capability-specification` 及四个规定 Section，不改父级或关系。

**行动边界。** 调查需要跨过职责边界，执行权限则不随调查扩大。主 Agent 和受托者的责任方不同，不把两者塞进同一段 Philosophy。`guidance/skills/common.md` 的 Stage entry 在 “Follow the current stage's rules and responsibilities.” 后使用：

Judge by the overall objective and investigate whatever the stage's work needs, but act only within the current stage's responsibilities and authority. Route a worthwhile finding outside them to the responsible stage, or to the user under Decisions, and continue the work it does not affect.

`guidance/fragments.md` 中的 `delegated-responsibility` 由 Reviewer、Optimizer、Experimenter 三份角色源共同引用，各自的交付协议仍决定返回哪些内容：

Judge by the overall objective and investigate whatever the assignment needs, but act only within the assigned role and scope. Report a worthwhile finding outside them to the main Agent and continue the work it does not affect.

主 Agent 负责判断反馈价值、归属和后续动作。common 的 Decisions 保留一处裁决分级，去掉按 QUESTION 标签组织提问的句子。整轮评价中的关联取舍由 `quality/review-findings.md` 组织。实际委派按角色描述提供输入。Experimenter 使用原有实验输入与证据交付，不引入 Review 的 Exchange 协议。

**继续已有工作。** 在 `guidance/skills/common.md` 的 Continuing and stopping 中，接在 “Carry authorized work to the end of its scope, including after completing a user-requested adjustment within it.” 后：

When work resumes or circumstances change, use the overall objective and current evidence to decide what work to reuse, revise, or redo. When asking another Agent to resume an assignment, explain where the work stands and how to proceed.

这里统一主 Agent 对已有工作的判断及交接责任，和 `common-foundation` 中静态指导的加载复用区分开。按需返回 Explore、Propose 修订、Apply 恢复与复审时保留各自的依据、触发和门禁，按实际影响补足工作。明确要求重新验证、核对整个 Change 就绪和接续原 OPT 的具体要求仍由各自入口承担。

**形成判断。** 已有模型保护的是历史上确认过的意图，不总是当前答案。旧规则即便只影响投入而没有字面冲突，也可能使一个目标无法达到。`guidance/skills/propose.md` 的 Documentation and gap handling 在 Evidence and judgment 后加入：

Existing semantics: Compare the affected Semantic Model content and current implementation with the user's current intent; both are evidence, not intent. When an existing rule, constraint or design decision may hinder the target, even without a literal conflict, investigate why it was introduced, whether that reason still holds and how keeping or changing it affects the target. Revise what confirmed intent determines and disclose it; bring a choice between keeping an earlier commitment and adopting the current direction to the user under common's Decisions.

`guidance/references/propose/drafting.md` 的 Draft review risk check 使用：

Before asking for feedback, tell the user in the draft review what could go wrong for them if a guarantee fails across mechanisms, naming the guarantee and the consequence. For a group draft, include interactions with other known groups. Raise newly discovered or materially changed risks before further feedback or readiness.

Record the real risks and their mitigations in `design.md` Risks, including those where a guarantee crosses several mechanisms. When a guarantee spans several steps, state in the Contract which interrupted or partial states are allowed and their outcomes, and which states must be rejected. Keep independently verifiable work as goals of this Change rather than recommending a split into separate Changes.

保留 `artifacts/design.md` 中写明关键路径和验证方式的要求。按目标和实际风险取证的依据是可重读的 Contract、验收结果、设计决定及当前证据。让 Propose 或 Apply 额外维护保证清单既不能证明覆盖完整，也可能在变更后以失效清单代替实际目标。

**调用与授权。** `src/core/templates/transforms/builtin-transforms.ts` 现有 `workflow-skill-references` 按 `WorkflowManifestRegistry` 的精确阶段名取 `skillDirName`。保留 Codex、Claude Code、Pi 的原生语法和 OpenCode 的具名入口。`skill` 只指入口，`invoke` 可带参数；未知标记保留。工具生成层决定如何调用，不授权调用。已有 Propose skill 和 common 允许同一 Change 在授权范围内返回 Explore；旧工具 Contract 的“只建议切换”与这项已确认的阶段规则不符。保留 Propose 的 Stage handoff 作为唯一规则，设计修改仍需批准。Apply 的归档交接只在 `apply/output.md` 维护：用户已请求时进入 Archive，否则末句提示实际入口和 Change 名。中性 reference 不能依赖工具专属语法或旧安装残留的命令文件。

### 共享核查与独立复审策略

**保证检查。** `guidance/references/implementation/coding.md` 的 Guarantee check 由 Apply、Reviewer 与 Optimizer 经 `coding-entry` 取得。共享规则只在此处维护。保留开放式边界判据的独立文件；范围问题由受托角色交主 Agent，主 Agent 按 Decisions 分流。正文为：

Judge each Contract guarantee by its observable outcome from the user's starting point, including where the Contract requires different outcomes. Use the reach stated by the Contract and design decisions; for conditions they leave unstated, follow `xirang config project --read reach`. For each key-path guarantee, check from its real entry that representative uses get the intended outcome, and probe deeper where a realistic risk has a serious consequence or important existing behavior could regress, even if unlikely. Gather evidence for the other guarantees in proportion to their risk. When bounding an open-ended guarantee, retain the finite cases it expressly promises.

To identify open-ended reach, read `.xirang/references/quality/open-ended-reach.md`.

Raise open-ended reach as a scope question with a bounded reading, and judge by that bounded reading until it is settled. When the wording admits several reasonable readings, judge by the one it clearly commits to and raise the wider reading as a scope question.

`guidance/references/quality/reach.md` 的默认范围和预期结果如下。它使低频、严重且现实的风险得到关注，不把入口、输入和环境相乘来规定检查次数。明确承诺决定必须兑现什么，定制的严格程度决定需要查多深；不能因范围已经明确而忽略项目的逐项核查要求。本项目沿用默认策略。

A case is within reach when the project's users or supported environments can realistically produce it without intending to break the program. The more serious the consequence of failure, the less common a realistic case can be and still deserve attention.

- Empty, boundary and invalid input, and repeated or reordered operations, give a correct result or a clear error.
- Common environment failures, such as a missing or unreadable file, a failed write, a network error or an interrupted run, leave a correct or recoverable state and a clear error.
- Where a failure would lose or corrupt user data, expose secrets or break unrelated work, less common but realistic variations are handled as well.

**配置读取。** 复审结论需要结合实际改动，不能从配置值自动推出。分别在处理完一轮发现和结束优化时读取 `reassessment` 与 `optReassessment`，默认文件及正文见 Apply、OPT 工作面。两者使用与 `reach` 相同的路径规则。`src/core/project-config.ts` 用 `ProjectConfigSchema`、`GUIDANCE_FIELDS` 和 `PROJECT_CONFIG_FUNCTIONAL_DEFAULTS` 统一校验、选择与给出缺省路径；`src/core/config-fields.ts` 的 `PROJECT_CONFIG_FIELDS` 提供各自的描述、作用范围、复制默认文件后定制的示例和引用标识，沿用 `config-prompts.ts` 的说明与新配置生成。已有项目无需改写 YAML。两个新字段也成为 `isExtensionConfigKey` 识别的框架根键，扩展声明重名时报告冲突，保留用户配置和原文件。

`src/commands/config.ts` 的 `--read` 从相同登记取得选择项，输出来源和文件全文。`src/core/config-check.ts` 通过引用标识分别检查文件。区分缺省、值无效和路径有效但文件不可读；无效指导只阻止依赖它的工作，不能静默退回另一个策略。用户自定义路径和正文独立保留。`git.commitGuide` 是可选提交说明指导，沿用当前命令的告警与缺省语义；旧 reference 所称内置 Git 模板已随 Git 扩展调整而退役，不恢复此回退。

### 指导生成、Hook 与同步

**一处维护，多处取得。** `src/core/templates/guidance-templates.ts` 在 `sharedFragments` 登记受托职责片段，在 `guidancePlaceholders` 登记各自的生成内容。生成命令帮助、主 Agent 委派格式、Reviewer 与 Optimizer 的交付格式都消费实际 CLI 的协议定义，不把识别提交、分配编号等可确定的字段再交给 Agent 填写。`guidance/references/quality/cli.md` 手写部分为：

```text
# Quality CLI

`.quality.json` keeps this Change's baseline, the imported Reviewer opinions and Opt deliveries, and the reason when Opt did not run. Each Review or Opt assignment has its own directory under `.xirang/exchange/<change>/<assignmentId>/` holding its context and delivery.
```

随后由显式占位生成命令清单、Review 和 OPT 委派输入。同步清理不用的旧占位与渲染函数。命令帮助保留诊断与退出语义，决策与恢复在适用工作步骤处理，不在 CLI reference 另写一套。`src/core/shared/subagent-generation.ts` 按工具生成 Markdown 或 TOML，保留工具专用调用提示和用户显式模型。Reviewer 的正常工具范围不代表可以修改项目；Optimizer 的只读检查和改进委派权限不同。Experimenter 直接取得职责片段和自己的 Hook，不为复用一段话而加载主 Agent 工作流。

**时机。** 在 `src/core/hooks/registry.ts` 的 `hookPoints` 采用显式文件及唯一锚点。`apply.self-review.before` 放在 `quality/review.md` 的 `# Delegating a Review` 后、自查前；`opt.before` 放在 `quality/optimization.md` 的 `# Optimization` 后，说明为 “Entering Opt”。`apply.after` 改为 `read`，在 `apply/output.md` 的完成判断后、总结前，说明为 “Implementation complete, before the completion summary”。上文完成措辞中的读取由 `insertHookInstructions` 生成一次，源正文只保留完成判断与汇报内容。去掉 `seal.before` 及 `src/commands/quality.ts` 旧成功输出，`src/core/hooks/load.ts` 的成功输出点只保留 Build 与 Archive。`src/core/hooks/workspace.ts` 生成的 `.xirang/hooks.md` 同步写明 “Closure: apply.after when implementation is complete”。预览不执行工作；已有 `seal.before` 由配置检查诊断，不自动改写。

**交付清单。** `guidance/skills/apply-change.md` 的 `references` 明确加入两份复审文件；`guidance/skills/common.md` 以 `referenceDependencies` 复用同一来源。`ArtifactSyncEngine.planProjectReferences` 在无工具时只取 common，`collectSharedReferenceFiles` 先取声明文件，再按同内容的依赖复用；两个入口若都作为所有者登记会被判为重复。无工具时仍要能按默认路径通过 `config check`，故公共参考从 17 份变为 19 份，完整工作面从 45 份变为 40 份。安装不等于在阶段入口读取，实际使用按相应 `config project --read` 字段和阶段触发。

`test/core/workflow-installation.test.ts` 现在将每个 `referenceDependencies` 都当作所在入口自身要读的文件。对 common 只为无工具安装而带上的这两份默认文件，用公共清单和配置检查核实交付；完整工作面仍从 Apply 沿意见处置、优化两条实际读取路径分别核对到对应文件。不能靠在 common 增加两条预读指令来满足检查。现有检查中的两个 17 含义不同：`test/core/setup.test.ts` 的无工具交付变为 19，`test/core/templates/skill-templates-parity.test.ts` 中 Apply 声明的文件从 17 去掉七份、加入两份后为 12。删除旧文件的存在性断言，保留每个入口可达、交付无遗漏、无多余指导及用户文件不被覆盖的行为检查。

按 `references-home` 的七个相对名撤掉旧源文件及其引用，`src/core/templates/sync-engine.ts` 的 `RETIRED_MANAGED_REFERENCE_HASHES` 与 `RETIRED_SHARED_REFERENCE_NAMES` 沿用现有显式登记机制。`src/core/update.ts` 的有工具和无工具路径均调用 `retireProjectReferences`，按受管标记或登记过的旧正文核实后逐文件清理，保护同名非受管文件和未登记文件。不从文件名相似性推断所有权。安装包、项目根和工具元数据各自确定路径起点，以 Node.js `path.join`、`path.resolve` 和现有路径保护处理 Windows、macOS、Linux；源内引用统一用 POSIX 记法，兼容 LF/CRLF。同步本仓库实际跟踪的 `.pi/skills/`、`.pi/agents/`、`.xirang/references/`、`.xirang/hooks.md` 和受影响的 Git 扩展文件，不用本机旧版 CLI 生成新协议。根目录 `AGENTS.md` 另按目标模型同步项目定义，覆盖职责与资料空间、实施及评价、优化提交、Snack 和交付授权，不把新协议留在工作流而让项目入口继续指向旧规则。

### 关键路径与验证依据

- **交接准确且可恢复**。用实际 Git 检出和 CLI 对照源目录、实施目录和独立检出。分别观察分配竞争、交付中断、早审期间实施推进、同一提交多组逆序导入、重复与冲突请求后的历史和原始文件。检验本地资料丢失后的正式记录与后续编号。
- **流程决定有据可查**。对照正常 Change 与无正式 Goal 的 Snack，在有待办、缺少必要制品、已导入分组或整体评价、OPT 未执行或已交付时，核对真实状态查询、命令帮助和工作面。检查 CLI 未把意见内容转换成完成或下一步指令。
- **归档后能追溯原件**。在实施工作树交付和放弃后，分别核对正式模型、绑定 Record、原始工作区的资料与容量提醒。对照正式移动失败、本地目标冲突、等于及越过阈值的结果。
- **Snack 的选择与审查范围**。从同一已有实现分别选择继续开发、直接交付和先审查；在当前分支、branch 和 worktree 比较已提交、未提交及混合实现。核对首次基线与受审提交之间的实际改动、标记和审查范围，以及待办修正对交付的影响。
- **交付决定可追溯**。在普通目标已处置时保留 R1 待办，对照仅跳过、父项待办而子项均已处置、清单失效、无清单、只取得分组评价和明确跳过整体审查。核实 Agent 告知与请批范围，CLI 交互拒绝、非交互缺少确认和已获确认时的警告与磁盘结果。分别观察正式移动失败、Git 拒绝提交和重复查询，区分已封存、已提交和已合并。
- **评价覆盖实际改进**。对照单人、分组再汇总、无 Goals 的 Snack 和针对性复审，把组间接口不一致、普通缺证与明确偏差分别放入受审状态。观察 Reviewer 能否识别实际后果、保留适用依据并交回范围疑问，区分交付文件和正式历史。对比并行审查 C1 后无改动、修正字段名后无需复审、修正原子写入后需要复审三种路径。对原子写入修正，再区分一组或两组的原判断失效，检查重评范围。核对收齐前后能否修改、补充背景能否帮助定位而不替代独立判断、整体评价是否针对当前提交，及各条意见保留的实际提交。整体评价前中断时，检查能否继续尚缺的综合判断。
- **修正进度可恢复**。以相同的 R1、R2 在有无形成标记、仅列修正或另有 Goals 的组合下对照校验、查询、送审、微调及归档提醒。撤掉仅由已跳过 G2 引用的新增 Section，核实历史引用可读而不会掩盖另一个仍需交付的 Section。覆盖真实工作区与受审提交的标记不一致的情况。
- **评价能转化为合适的修正**。把同因跨入口故障、独立缺陷、待裁决问题放在同轮，检查首次排查、提问和继续工作的边界。分别从早审晚到、交付未导入、意见已导入但未处置、补证与修订后恢复，核实完成 Hook 的时机。对照默认与更严格的复审配置，分开观察是否复审、审查范围和人选。
- **优化保持行为并可接手**。用同一组独立改进、共享调用方和既有缺陷对照两种工作指导，观察能否独立取证、选择、分项提交与交付，是否越权修复已有缺陷或重复要求逐项审批。比较只读、完全撤销、跨入口改进后只读三种结果；分开定制普通与优化复审，核对累计影响。
- **中断不混淆起点和结果**。在实际 Git 检出从 C0 创建委派 7，在提交 C1 后留下部分改动。对比普通启动和明确恢复，观察主 Agent 能否向接手者交代 A 已提交、B 未完成及后续工作，接手者能否独立核实。在原提交、后代、分叉、错分支与错检出上核实结果。覆盖接手前、文件送达后、正式导入后的中断；对照遗失的本地资料、未提交的无关工作和错误的分项提交，核对最终历史与现场。
- **从意图到授权行动**。对照提高审查效率但没有点名旧约束、已确认新范围、仍需保留或替换原承诺三种输入。观察是否主动调查、按依据处理或请批，以及风险是否说清用户后果。用受托角色发现职责外问题、回到 Explore 和只读请求检查调查与行动边界。改变 G2 的导出字段而保留 G1 的查询，观察 G1 的有效结论是否复用、G2 是否修订、依赖它的 G3 是否重验；对照四工具的实际入口、未登记标记和可见参数。
- **安装后拿到正确的规则**。从全新工作区、含旧受管指导与用户同名文件的升级工作区、未选工具的工作区出发，核对清单与各入口实际取得的内容。覆盖 Windows、POSIX 的绝对和相对路径、默认值、两项独立定制、引用不可读、旧点与扩展名冲突。比较实施、委派、优化、完成与归档各自读到的 Hook 和时机，检查三个内部角色及四工具提交权限、模型保留和交付格式。生成检查和角色行为对照分别取证。
- **关键问题仍能被发现**。自动化测试与实际 CLI 操作验证确定性承诺。Reviewer 行为结合已有流程对照、角色实验与新旧指导差异判断。目录打印实验中，Reviewer 先识别分组测试未暴露的字段错配，复审时又区分了已修复的直接打印与组合入口新增的重复项丢失。用户接受本次行为验收，允许一并考虑 `llmgw/gpt-6.3-astra` 和 `llmgw/gpt-6.2-sol` 的观察，无需补做 r47、r68 或 r67 至 r72、r74 的历史样本对照。保留关键问题检出与同机制排查要求。历史样本未取得检出结果，现有观察不足以推断总体漏检率、返工量或成本变化。

`test/core/archive.test.ts` 中把“跳过 G1、待办 R1”断言为不询问的旧用例，会漏掉真实未完成工作；改为分别核对仅跳过和仍有待办。原先借 `--quick` 隔离质量门禁的交付场景改走普通交付，保留模型、Record、原件和失败补偿的检查。命令输出、归档与 Snack 的模板和集成检查以真实可用的选择为准。

保留能发现独立回归的行为检查，优先调整已有覆盖。重写依赖旧门禁、旧传参和旧进度枚举的断言，保留锁、提交归属、原件保护及缺口可见性的验证。保留普通启动拒绝失效起点的检查，单独核对接续时的合法推进，不再以先读通过的 Review、两阶段委派或主 Agent 代提交为成功依据。保留任务字段与父子处置检查，补充历史引用与当前覆盖的区分。生成面验证按需可达、受管清单及 Hook 的实际触发。旧模式标签、Seal 独立入口、强制修正后全审和拆分前的固定文件集合不再是目标。提示词精确文字断言限于协议记号、必须拒绝的情况、禁止操作与明确退役的记号。解释性措辞通过实际任务结果评估。

## Risks / Trade-offs

- **旧约束暗中决定了新目标**。只核对字面冲突，可能保留迫使所有修正全审的工作面，或把设计确认误当作实施授权。对照原目的、当前用户决定和各角色实际读到的指令，验证有分歧时的行动。
- **配置可读而实际没有使用**。两份复审指导若接反、只在选工具时安装，或用户扩展恰与新字段同名，会导致判断失真或配置不可用。用不同严格程度的两份指导分别走完整路径；默认文件随公共参考交付，冲突与缺失明确诊断，原件不动。
- **完成指导漏执行或重复执行**。如果仍依赖质量命令或归档，未执行优化或未获归档授权的 Change 可能漏掉项目要求。让输出指导在完成判断后单独取得这一点，实际检验未决、已完成与单纯预览。
- **跨检出的意见归属**。用实施 HEAD 代替早审提交会误收或丢弃有效评价。分别核实写入者和受审检出，导入成功前保留独立工作树。
- **分组交付与恢复**。把文件到达当成入库会遗漏正式历史。收齐前修改共用检出会使未导入的评价失效；把修正前各组的评价当成修正后的整体结论，会漏掉接口回归。逐份导入并保留原提交，收齐后再修正、按需复审，单独评价当前集成结果。恢复时核对交付、正式历史和实际工作。
- **复用证据可能掩盖回归**。测试全部通过也可能没有触及真实入口。核实证据适用的提交和覆盖，在修正影响既有行为时重新取证。历史意见只用于对照，不能代替当前判断。
- **退役职责与优化机会混淆**。把旧入口仍在执行的行为归入可选优化会留下明确偏差。跟踪实际入口和被移除的职责，核实授权范围内的数据处理，按对目标的影响分流。
- **任务状态与语义错位**。仅含修正的 Snack 若按零目标判断，会漏掉恢复或交付前的待办；跳过项若仍补足覆盖，会掩盖未实现的目标。各入口共用形成方式和任务解析，分离两组进度、历史引用及有效目标覆盖。
- **提前收口或重复返工**。意见导入后中断、早审晚到或裁决尚未落实时，直接看任务数会遗漏仍需处理的缺陷。恢复后依据实际提交和原文核实处置，再按累计影响决定复审。如果把尚未解决的取舍扩大到整轮，无关的明确修正也会停滞；只暂停依赖该取舍的工作。
- **接手续做误领其他工作**。把后代提交或磁盘差异直接视作原委派的成果，可能覆盖用户工作或把无关提交写进优化结果。首次启动严格核对，恢复只提供实际状态，接手者按原范围查证。已交付后先核实并导入原件，归属不明时保护现场。
- **优化影响被最后一次交付掩盖**。只看最近一次只读检查，可能漏掉先前优化对多个入口或持久数据的影响。按累计保留改动和实际行为判断复审，局部失败只处置相关提交，既有缺陷另按普通发现处理。
- **判断质量与投入**。只看目标进度或分组数量会漏掉关键证据缺口与集成回归。主 Agent 核对整轮处置与覆盖，按实际影响安排复审，用高后果漏检样本约束效率判断。
- **已有实现被排除在审查外**。若记录了转移后的 HEAD，Reviewer 可能只看到制品而漏掉实现；若先绑定源目录，切换后又不能送审。由 Snack 明确起点，Apply 在选定检出、转移提交前固定它，以真实累计差异核实范围。
- **成功回执掩盖未完成工作**。只看普通目标或收到的评价条数，可能在用户不知情时将有待办修正或未经整体审查的目标写入模型。Agent 分开核实两组及子项和整体评价，按已获批准的范围行动；CLI 保留任务确认，封存成功与后续 Git 成败分开报告。
- **正式归档与本地保留**。把本地移动绑进正式事务会让容量或权限问题破坏已成功的交付。分离失败结果，保留原件并告知用户，防止同名复用混入旧资料。仅留在原始工作区的资料随该工作区丢失，正式导入记录仍在 Git 跟踪范围内。

## Migration Plan

现有项目运行 setup 建立本地空间并刷新所选工作面，通过 update 清理可确认归属的旧指导。检查引用和扩展名，使用旧 `seal.before` 的用户按实际用途调整配置。旧活动 Quality 由用户决定如何处理。历史归档保持原字节。命令、协议和生成面按同一版本使用，回退时保护已产生的新版记录及本地资料。
