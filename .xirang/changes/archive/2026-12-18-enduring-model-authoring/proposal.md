## Why

一次变更的重点不一定是项目的长期重点：如果归档读者要先理解版本比较算法、多个命令各自规定同一判定、一次实现选择也变成日后的硬约束，阅读、演进和验证都会越来越贵。仅精简文字无法消除这种重复；让计划承接本次决策，让模型保留长期承诺，才能在降低理解成本的同时防止真实约束丢失。

## What Changes

- **按长期职责组织模型**：读者在关注的层级就能判断承诺，按需追到复用的概念；业务规则与具体案例共同澄清行为，按实际机制组织，不为固定标题补内容。
- **让语义复用可追查**：可用稳定身份引用 Element，发现谁使用了它、删除会留下什么缺口；**BREAKING** 完整模型拒绝指向不存在对象的显式语义引用。用户自定义元数据不参与语义演进，原值不因写回丢失。
- **把本次改进讲清并落实到计划**：探索时判断值不值得、改到哪里，跨阶段保留决策依据。用户可仅凭提案判断意图；实施者从方案定位相关语义与验证办法。即使模型不变，也能约束一次重构并判断它是否成功。
- **统一两条形成路径和任务依据**：**BREAKING** 完整 Change 一律需要任务文件；明确无实施目标与缺失文件不同。先确定方案再形成差量。实施目标可直接落实计划要求，已有实现仍须核对完整意图，不能为了结案缩小目标。
- **按成果实施与独立评价**：分别验证每项改进及其共同效果，以风险和证据判断是否复审。**BREAKING** 分组改用提案中的改进名，提前审查仍用已完成的实施目标编号。外部系统的具体验证方法由用户、项目或 Change 决定。

不改 Semantic Browser 或拆仓，不重排无关模型，不迁移历史归档，不实施作为对照的版本提醒或证据路径功能。目标是用更少注意力作出正确判断，不以篇幅下降代替质量。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `project.root`：改进成果、长期规范和本次要求共同决定实施是否成功。
- `semantic-objects`：以 Plan 与 Delta 共同表达演进意图。
- `semantic-model`：从长期模型理解局部，按稳定身份组合语义，区分用户元数据。
- `hierarchical-elements`：以贡献与边界按需精化。
- `element-declaration`：用概念的必要特征界定 Definition。
- `element-contract`：本层完整性、长期约束和规则与案例的共同作用。
- `section`：按机制划分，不要求固定业务大点。
- `acceptance-case`：具体验收结果可澄清规则并补充规范信息。
- `element-kind`：由契约策略决定必需性，不选择业务格式。
- `semantic-validation`：统一结构检查，核实正文引用目标。
- `semantic-delta`：仅表达长期规范变化，允许没有条目。
- `semantic-delta-entry`：区分完整目标字段与用户元数据。
- `change`：改进与交付整体、制品边界与冲突处理。
- `change-plan`：明确本次约束与完整计划的分工。
- `proposal-document`：可单独判断价值、目标、边界及影响。
- `design-document`：以方案、依据、语义导航及验证组织设计。
- `tasks-document`：区分两种目标、完成依据、无目标声明与处置。
- `realization`：跨阶段保留决策依据。
- `collaboration-structure`：区分决策记录与协作资料。
- `design-record`：传递意图、依据与适用范围，按范围编译。
- `confirmed-design-record`：区分性质、状态与约束范围。
- `design-record-operations`：兼容含旧格式的记录，按有效字段核对。
- `semantic-model-build`：按需精化并审阅规则与案例的整体语义。
- `candidate`：区分成文来源、管理数据、提升与历史。
- `change-realization`：按本次要求与目标模型共同落实。
- `change-formation`：两条路径交付同一套完整制品。
- `implementation-first-path`：调和已发生的实现并识别剩余工作。
- `explore`：评估改进价值、范围并交接决定。
- `design-exploration`：在选择实现路线前判断是否值得及改到何处。
- `explore-brainstorming`：从讨论到交接保留价值判断与约束范围。
- `propose`：按完整意图编译、修订并核实两类承诺。
- `propose-workflow`：先形成解决方案，再落实模型差量和任务。
- `post-propose-validation`：核对方案、验证与实施目标的覆盖。
- `snack`：对照既有实现保留完整意图与任务处置。
- `snack-workflow`：统一影响分析与调和顺序，解决实质性疑问。
- `change-implementation`：以每项改进及组合效果判断交付。
- `apply`：依据完整 Change 安排工作并取证。
- `apply-workflow`：按 Plan 导航、核对就绪与送审条件。
- `task-decomposition`：依据可用引用落实目标并跟踪修正。
- `tdd-checkpoints`：外部系统的验证方式取决于适用要求。
- `apply-quality-integration`：区分提前审查、完整送审、复审与完成。
- `quality`：以改进和证据的实际状态决定推进。
- `quality-orchestration`：按提案目标安排分组并核实完成条件。
- `review`：分别评价改进、组合结果与修正影响。
- `reviewer-protocol`：按范围定位依据，按目标独立评价。
- `optimization`：保持改进成果与约束，评估累计影响。
- `optimization-execution`：以实际影响、证据及风险判断优化复审。
- `optimizer-protocol`：以完整 Change 确定可保留的优化。
- `quality-cli-gate`：分组改进与提前审查的范围协议。
- `change-closure`：交付前核实统一的必要制品。
- `change-archive`：按实际任务布局处理缺口。
- `change-sync`：同一身份重写保留用户元数据。
- `agents`：落实完整 Change 的各项要求。
- `agent`：负责核实改进及组合成果。
- `explore-role`：对改进价值、范围与记录负责。
- `propose-role`：对完整计划及长期语义忠实性负责。
- `snack-role`：维护实际制品，不规划剩余工作。
- `apply-role`：对约定方案与改进效果负责。
- `archive-role`：区分缺少文件和明确无目标。
- `reviewer`：按授权范围检查承诺与未跳过工作。
- `optimizer`：在本次约束内改进并验证。
- `deterministic-operations`：区分语义序列化与存储保留，校验记录有效字段。
- `arch-query`：投影契约策略与原有案例位置。
- `arch-impact`：直接反向引用按引用方与位置归组。
- `arch-plan-remove`：纳入仍然存续的显式引用。
- `arch-validate`：对完整目标核实引用与通用结构。
- `artifact-graph`：按解决方案建立差量依赖。
- `artifact-workflow-commands`：合并创建边界，统一状态与必要制品。
- `instruction-loader`：保持制品定义、模板、校验和写入边界。
- `validation-commands`：校验统一任务布局、引用和覆盖警告。
- `status-command`：明确缺失、无目标及修正进度。
- `list-command`：列表区分任务缺失和无目标。
- `quality-aware-instructions`：统一就绪判断，独立展示质量事实。
- `workspace-commands`：分组按改进名，提前审查按完成的实施目标。
- `authoring-conventions`：整体建模、按需精化、引用复用与局部维护。
- `business-specification-standard`：依业务情境推演并判断结果。
- `agent-prompt-guidance`：从成果与风险出发判断保证、取证及复审。
- `project-config-loading`：规范标题和自然语言边界。
- `agent-workbench-projection`：交付统一基础与按需读取入口。
- `references-home`：明确交付名单、指导归属和退役清理。
- `skill-generation`：各工作身份按判断需要取得相应规则。

### Architecture Source

#### Added Elements

None

#### Modified Elements

- `change`：按改进目标界定交付整体。
- `change-plan`：本次演进的约束依据。
- `proposal-document`：改进意图与价值边界。
- `design-document`：方案与验证的承载者。
- `tasks-document`：实施目标及修正的载体。
- `semantic-delta`：长期模型变化的表达。
- `acceptance-case`：具有规范信息的具体情形。
- `authoring-conventions`：面向长期模型的通用写作指导。
- `business-specification-standard`：按功能行为选用的建模指导。
- `realization`：将跨阶段决策保留纳入协作维度。
- `collaboration-structure`：补足决策记录机制的归属。
- `design-record`：移至 collaboration-structure，命名为 Decision Recording。
- `confirmed-design-record`：在原机制下命名为 Decision Record。
- `design-record-operations`：在确定性操作下命名为 Decision Record Operations。
- `explore-brainstorming`：明确价值判断及决策记录职责。
- `artifact-authoring`：描述共同依赖次序下的完整编写职责。
- `artifact-workflow-commands`：统一的创建及就绪查询。
- `snack`：以实现为起点调和完整 Change。
- `snack-workflow`：面向已有工作的调和协议。
- `apply`：以达成改进为目标的实施活动。
- `apply-role`：负责落实约定方案及验证。
- `arch-impact`：区分结构、关系与语义引用的影响发现。
- Element Kind `capability-specification`：保留必需契约和能力语义，不规定四个标题或案例数量。

#### Removed Elements

- `change-artifacts`：制品边界并入 `change`，加载、写作与 Candidate 指导分别归还负责的能力。
- `change-creation`：创建与命名保证由 `artifact-workflow-commands` 承担。

#### Architecture Relations

- `explore`、`propose` 与 `semantic-model-build` 共用 `design-record`；`apply` 同时消费并受 `change-plan` 与 `semantic-delta` 约束。不改变视图。

## Impact

面向使用工作流的用户、模型作者及各 Agent。涉及模型读写与校验、引用查询、制品依赖、任务与进度、质量委派、归档、记录兼容、提示词源和安装更新。**BREAKING** CLI 不再解释或投影 `contractFormat`；依赖旧字段、业务格式诊断、形成标记或仅有修正的旧布局的工具和活动 Change 需要按新约定使用。旧记录无需手工迁移。项目专有修改限定在既有分解方法、两条提案 Hook 和常驻 Change 条目。
