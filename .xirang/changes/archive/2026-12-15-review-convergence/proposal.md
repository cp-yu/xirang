## Why

`status-required-corrections` 在 50 个提交上收到 76 条意见。独立审查发现过原件损坏和修正引入的回归，反复全量审查也让工作长期停留在同一类格式诊断上。需要保留发现关键问题的能力，减少重复调查、交接和返工。

## What Changes

- 以用户能得到的改进、关键路径与现实风险组织取证。形成 Change 时主动核对可能妨碍目标的历史约束，有实质取舍时由用户裁决。
- 主 Agent 与三个受托角色按整体目标调查、在各自授权内行动。工作恢复或情况变化时，主 Agent 判断哪些工作复用、修订或重做，并向接手者交代进展和下一步。`reach`、`reassessment` 和 `optReassessment` 分别定制保证范围与核查深度、修正及优化后的独立复审策略。实施完成后由主 Agent 在总结前读取 `apply.after`。
- **BREAKING** Review 按改进目标和集成结果交付原始评价。主 Agent 综合调查整轮发现，按修正或优化的实际影响决定复审。并行分组自成一轮，修正及必要复审后再对当前提交独立评价整体效果。OPT 可选，Optimizer 独立提交各项保留的改进，中断后可接续原委派。
- Snack 在形成阶段不生成任务文件。Apply 可为后续修正按需创建只含 Required Corrections 的任务文件；跳过任务的引用保留作历史，不承担当前目标覆盖。
- **BREAKING** 委派与交付经本地 Exchange 交接。新版 Quality 记录基线、原始评价与优化事实，CLI 输出操作结果与进度。取消 Seal、措辞澄清记录、评价等级与 Quality 流程门禁。
- **BREAKING** 交付和放弃均封存本次本地资料。取消 `--quick` 与 `seal.before`。交付前说明未完成工作、已跳过工作与审查情况。Snack 支持直接交付或先独立审查。

## Source Impact

### Behavior Source

#### New Specs

- `agent-exchange` — 原始工作区共享的本地资料、委派标识、恢复与留档。

#### Modified Specs

- `realization` — 协作资料与职责边界。
- `collaboration-structure` — Exchange 与主体、界面和扩展的协作。
- `workspace-init-update` — 建立并保留本地资料空间。
- `workspace-init` — setup 创建 Exchange 并隔离本地文件。
- `quality` — 独立评价、可选优化、完成依据与历史。
- `quality-execution-model` — 主 Agent、独立角色与 CLI 的判断和写入职责。
- `workspace-commands` — 创建与读取委派，区分首次启动与接续中断的 OPT，核对实际工作区和证据引用。
- `quality-cli-gate` — 记录基线、按委派导入、核实提交和查询事实。
- `quality-writeback` — 新格式、并发与重复导入保护。
- `artifact-workflow-commands` — 识别 implementation-first 所需制品。
- `quality-aware-instructions` — 区分形成缺口与实际质量进展。
- `status-command` — 独立查询两组进度和已导入事实。
- `list-command` — 列表中的 Quality 记录可用性。
- `validation-commands` — 仅修正布局、跳过引用与目标覆盖，交付与预览对非法差量的一致诊断。
- `deterministic-operations` — 持久证据、列表和正式归档事务边界。
- `cli` — 确定性支持和帮助边界。
- `command-reference-consistency` — 当前命令及历史引用的范围。
- `completion-introspect` — 补全可发现的 Quality 子命令。
- `review` — 整体、提前局部和针对性复审的适用范围与产出。
- `reviewer` — 独立判断、只读项目和交付权限。
- `reviewer-protocol` — 五维评价、整体判断、复审、证据复用及规格外改动。
- `internal-agents` — 独立取得依据、交接与角色权限。
- `subagent-self-read` — 保持独立判断与证据分工。
- `apply` — 关键路径验证、修正、交付与恢复。
- `apply-role` — 实施与处置责任。
- `apply-workflow` — 入口、基线、送审、恢复与完成。
- `apply-quality-integration` — 分组与整体评价之间的修正、复审、交接和恢复。
- `task-decomposition` — 验证与持续跟踪的修正。
- `tdd-checkpoints` — 实现目标与处理修正时，新增或修改的测试沿用现有质量要求。
- `change-plan` — 区分已有实现的形成和后续必须跟踪的修正。
- `tasks-document` — 按需跟踪修正，保留跳过任务的历史依据，维护目标语义一致性。
- `recovery-protocol` — 复发调查与继续投入的判断。
- `quality-orchestration` — 委派、等待与处置顺序。
- `optimization` — 有收益的自主优化与缺陷分流。
- `optimization-execution` — 单次委派、分项提交、恢复与后续判断。
- `optimizer-findings` — 只读机会与实际交付的区别。
- `optimizer-protocol` — 工作依据、执行、提交和交接。
- `optimizer-smells` — 只读检查与自主改进共用的候选信号和判断边界。
- `optimizer` — 改进权限、局部验证与职责外反馈。
- `change-implementation` — 完成依据与独立质量判断。
- `change-realization` — 区分实施完成与用户授权的交付或放弃。
- `change-closure` — 封存、授权及本地资料处理时机。
- `change-archive` — 交付与放弃的确定性检查、两组待办提醒、正式归档与本地资料的失败边界。
- `change-sync` — 交付时校验与同步。
- `archive-role` — 交付前告知、取得授权、按回执提交及报告实际结果。
- `confirmed-design-record` — 两种模式下绑定记录原样封存。
- `implementation-first-path` — 已有实现形成 Change 后的审查与收束选择。
- `snack` — 按已有实现证据调和制品并完成形成审查。
- `snack-workflow` — 维护形成标记，交接直接归档、先审查或继续开发的选择。
- `snack-role` — 维护形成标记并按用户选择交接。
- `project.root` — 实现确认与模型交付的成功标准。
- `agents` — 按整体目标判断、按职责行动和反馈。
- `agent` — 决策、工作复用与交接、优化投入、验证与用户授权。
- `propose` — 审视历史约束、风险与受影响的承诺，按形成路径修订计划。
- `propose-role` — 调查并交付涉及意图取舍的裁决。
- `propose-workflow` — 确定影响范围时对照历史语义，修订时保留原有任务处置。
- `post-propose-validation` — 复核实际交付目标，区分跳过项的历史依据。
- `agent-prompt-guidance` — 共享取证准则与按决策点读取的指导。
- `references-home` — 更新受管参考文件及可定制指导。
- `skill-generation` — 阶段入口、触发与生成面一致性。
- `internal-subagent-generation` — 角色权限、必要输入、Reviewer 补充背景与交付格式。
- `tool-invocation-references` — 以工具实际入口呈现阶段调用，区分返回探索、采纳设计修改和交付授权。
- `agent-workbench-projection` — 指导投影、生成清单和用户定制保护。
- `project-config-management` — 三份独立指导的作用域。
- `project-config-loading` — 复审指导路径、默认值与错误处理。
- `config-command` — 配置读取、说明与校验。
- `extension-mechanism` — 自查、优化与完成 hook 的位置和时机。
- `branch-isolation` — 实施检出在转移提交前记录覆盖已有实现的基线，与原始工作区共享本地交接资料。

### Architecture Source

#### Added Elements

- `agent-exchange` — 将跨检出、跨会话存在的本地资料空间独立放在协作结构下。

#### Modified Elements

- `realization`、`collaboration-structure` — 协作结构纳入本地交接空间。
- `workspace-init`、`workspace-commands` — 区分原始工作区、实际检出和交付位置。
- `quality`、`quality-execution-model`、`quality-orchestration` — 主 Agent 依实际证据编排与判断。
- `quality-cli-gate`、`quality-writeback`、`quality-aware-instructions`、`artifact-workflow-commands` — 保留身份，职责集中于确定性操作和事实查询。
- `reviewer`、`reviewer-protocol`、`internal-agents`、`subagent-self-read` — 独立评价与受托写入权限。
- `apply`、`apply-quality-integration`、`apply-workflow`、`change-implementation` — 处理评价和验证完成的责任。
- `change-plan`、`task-decomposition` — 区分实施目标与按需跟踪的修正。
- `tdd-checkpoints` — 测试质量检查属于 Apply 的实施工作，不依赖固定阶段标签。
- `optimization`、`optimization-execution`、`optimizer`、`optimizer-protocol`、`optimizer-findings` — Optimizer 提交并交付，主 Agent 决定后续投入。
- `change-closure`、`change-archive`、`archive-role` — 区分知情授权、正式封存、本地资料处理和后续 Git 操作。
- `snack`、`snack-workflow`、`snack-role` — 将形成标记与按用户选择交接纳入已有实现的调和职责。
- `agent-prompt-guidance`、`extensions` — 质量协作指导与独立定制点的边界。
- `tool-invocation-references` — 已有的工具渲染能力采用 `capability-specification`，沿用原身份与父级，按具体能力表达正常、异常与可验收的调用结果。

#### Removed Elements

- `reviewer-cleanliness` — 取消独立清洁度维度。影响目标行为和越界的发现由 Reviewer 协议承接，纯实现质量机会交给 OPT。
- `archive-quality-gate` — 其唯一职责是校验归档所需的 Seal。交付前告知与授权归 Archive，正式校验和应用归交付命令。

#### Architecture Relations

- `workspace-init` 建立 Exchange。`workspace-commands`、`quality-cli-gate`、`review`、`optimization` 和 `change-closure` 使用同一份资料。CLI、Agent 与活动之间保留原有责任分工。

## Impact

涉及工作区安装、项目配置、Git 工作树、Quality JSON、命令帮助和补全、活动 Change 查询、归档、工作指导源与各工具的受管生成面，以及根目录 `AGENTS.md`。旧活动 Quality 需要由用户决定处理方式，历史归档原样保留。验证覆盖实际 CLI 和同条件下的 Agent 行为。
