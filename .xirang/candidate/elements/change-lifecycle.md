---
entity: element-declaration
identity: change-lifecycle
kind: element
parent: change
definition: "Change Lifecycle 是一个 Change 从探索到交付或放弃的整个过程。Explore 澄清意图与设计，Propose 形成或修订完整 Change，Apply 实施、验证并组织审查，Archive 交付或放弃。从已有实现出发时，由 Snack（实现先行形成 Change）形成或调和 Change。进入一个阶段就是把授权扩大到这个阶段的工作，在授权范围内可以往返。制品是否齐备、实施进度和独立审查情况分别反映这个过程的不同方面。"
---

## Contract

### Section: 阶段的授权与切换

对同一个 [Change](element:change)，用户按 Explore → Propose → Apply → Archive 的次序授权至指定阶段。用户可以随时切换阶段，不必先完成或接受上一阶段的结果。Agent 在已授权的范围内按需往返，超出范围须取得用户明确授权。

切换阶段不取消用户的限制。当前阶段的准备、确认与校验仍须完成，需单独授权的操作仍须取得授权。

### Section: 从意图或已有实现形成 Change

Agent 先查明项目实现是否已经发生。

- 实现尚未发生时，先形成 Change。需要系统澄清意图、范围、影响或方案时，进入 [Explore](element:explore)。独立探索满足交接条件后，在会话中呈现 Design Summary。已有设计依据充分时，可以直接进入 [Propose](element:propose)，复用仍适用的确认与证据，形成或修订完整的 Change，无需先取得或接受 Design Summary。
- 从已有实现出发时，在 [Snack](element:snack) 中对照已确认的意图、模型和实现证据形成或调和 Change。实现还有缺口时，保留原改进目标，由用户决定后续安排。

无论从哪里出发，Agent 都在形成 Change 时完成必要的审查与确认。关键语义尚未确认时，不能认为已形成完整 Change。Agent 核对各项改进的目标、方案、单项与整体的验收标准及全部适用的模型承诺。尚有实质冲突、所依赖的决定未解决或遗漏必要工作时，Change 不具备实施条件。

### Section: 判断拟议方案能否满足需要、是否可行

在 Explore 和 Propose 中，无论方案由谁提出，Agent 在推荐或采用前都要依据证据独立判断：在预期使用场景下能否满足用户的实际需要（[Validation](element:project.root)），在适用约束下能否实现并达到预期结果。检查关键假设，主动补足缺少的证据，不限定来源，核实证据的可靠性和适用性，向用户说明判断与关键理由。

用户采纳或确认方案不证明它可行。方案失败本身也不证明理解错了意图或改进目标无法达成。

### Section: 何时可以开始或恢复实施

完整的 [Change Plan](element:change-plan) 与 [Semantic Delta](element:semantic-delta) 提供实施依据，不授予实施权限。

对从用户意图出发形成的 Change，Agent 每次开始或恢复实施前，都须核实以下条件全部满足：

- 用户已明确授权实施。
- 影响改进目标的决定都已解决，Plan 和 Delta 完整，整个 Change 已就绪。
- 满足 [Apply](element:apply) 的入口要求。

满足条件后即开始或恢复实施，不要求用户另行接受 Design Summary 或整份 Change。不能因其中一部分已就绪而局部开工。Apply 发现缺少必需制品、缺少实施目标声明或已有任务文件不合法时，按具体缺口返回 Propose 修订。

实施进行中发现设计疑问时，Agent 优先推动解决，暂停依赖该决定的实施和追加验证，继续不受影响的工作。重新进入 Apply 时，仍须核对整个 Change 是否就绪。

成文或实施期间需要返回 Explore 时，只解决待决问题及其影响，解决后继续已授权的工作，无需另作完整 Design Summary。

从已有实现形成完整 Change 后，按 [Snack 的交接规则](element:snack)由用户选择下一步。选择先审查时，Agent 在 Apply 中从覆盖已有实现的基线开始，按[完整审查](element:review)的要求送审，不重做已有实现。

### Section: 实施完成与归档

在 Apply 中，Agent 结合当前实现落实约定方案。实施与验证都以 Plan 的本次要求和 [Expected Semantic Model](element:expected-semantic-model) 的全部适用承诺为依据，核实各项改进和共同效果是否在预期使用场景下满足用户意图。已证实的偏差通过修正实现或修订 Change 解决。

Agent 根据工作进度与证据安排测试、独立[审查](element:review)和可选的[优化](element:optimization)。对局部工作的评价不能代替对累计结果与集成效果的判断。处理完整审查的发现后，才可以委派优化。Agent 按 [Apply 的完成条件](element:apply)判断实施是否完成，并按授权交接。

Apply 不将 Delta 应用于 current Semantic Model，也不归档 Change。实施完成不授予归档权限。直到用户授权的 [Archive](element:archive) 成功，Change 仍为活动状态。

通常在实施与审查后交付。用户也可以在知悉未完成的工作和审查情况后明确要求直接交付，或在任意阶段明确选择放弃。按[项目的交付与放弃规则](element:project.root)，只有交付才把通过校验的语义写入 current Semantic Model。放弃也不回退已有实现。归档结果不能证明实施、验证或审查已经完成。

### Section: 查询活动 Change 的状态

`xirang status <name>` 只读查询一个活动 Change，不修改任务或审查历史。命令帮助标明 `experimental`。

- 未指定名称且没有活动 Change 时，查询成功，返回空清单。文本明确说明没有活动 Change，不提示创建，也不附成功回执。
- 已有活动 Change 却未指定名称时，查询失败，指出缺少必需的名称并列出可选项。
- 显式指定的 Change 不存在时，查询失败，报告 `Change '<name>' not found`。失败按[结果与诊断](element:results-and-diagnostics)返回，不当作空查询。

结果先标明 Change 名和有效项目模式（默认为 `semantic-model`），给出可确定的状态与阻塞项，再给出制品明细。文本与 JSON 按同样的分类和状态值，分别表示制品是否齐备、两组任务的进度、质量概况和绑定的记录。查询得出 `blocked` 时仍以 0 退出。

每个阻塞项给出诊断码、说明、已有的路径和行号，以及由诊断码确定的处理方。例如任务结构问题由 `propose` 处理。阻塞项集中列出，不在诊断或 stderr 中重复。

制品状态只报告输出是否存在、路径、标记等信息，不嵌入制品文件正文。实际状态由磁盘上的输出决定，不由模板、静态定义或配置代替。

要查看目标语义，用 [`xirang expected`](element:expected-semantic-model)；要取得当前有效配置，用 [`xirang config project`](element:config-command)。制品写作所需的定义、指导和模板由[工作指导](element:guidance)按需提供。CLI 不提供汇集全部上下文的命令。

### Section: 制品的依赖与齐备条件

查询依据 [Change 的内置制品定义](element:change)判定依赖与完成情况，`status` 只列出尚缺的依赖。定义损坏时，查询失败，按该定义的诊断要求说明原因。

查询按依赖次序报告 `proposal`、`design`、`semantic-delta` 与 `tasks`。Apply 所要求的制品为 `tasks`。每项制品列出标识、预期输出路径或路径模式、实际存在的规范路径、尚缺的依赖和状态。状态分为：

- `done`：已有相应输出或完成标记。全部制品完成时，各项均为 `done`。
- `ready`：尚未完成，但已可创建。没有前置依赖，或所依赖的制品都已完成。
- `blocked`：尚未完成且有依赖未满足。列出全部尚缺的依赖，不把这项制品列为可创建。

定义了完成标记的制品，总是列出标记的预期路径并注明是否存在。`semantic-delta` 按 [Change 的完成判定](element:change)检查三个分区和 `.delta-noop`。默认只列各分区的文件数，加 `--files` 才列出逐文件路径。

文本直接用上述字样表示状态，不用任务勾选符号。交互终端支持颜色时，`done`、`ready`、`blocked` 可以分别用绿、黄、红标识。使用 `--no-color`、设置 `NO_COLOR`、以 JSON 输出或非交互调用时，不使用 ANSI 颜色。

**整体是否齐备**只有两种结果：缺少任何必需制品（包括 `tasks.md`）、缺少合法的实施目标声明、已有任务清单不合法或无法可靠读取时为 `blocked`，并指出具体缺口。其余为 `ready`，包括合法的待办、跳过，以及明确声明没有实施目标且 Required Corrections 缺省或合法的情形。这里的 `ready` 只说明必需输入齐备，不是对语义完整性或实施完成的判断。

### Section: 两组任务的进度

[任务文件](element:tasks-document)中的实施目标与 Required Corrections 共同决定实施进度，取值为 `not-started`、`in-progress`、`resolved`、`complete` 或 `invalid`。任务文件结构非法时，进度为 `invalid`，列出阻塞项，不根据部分解析结果给出计数。

两组分别统计顶层任务的总数、已完成数（`[x]`）、已跳过数（`[-]`）和待办数（`[ ]`）。列出待办标识，以及每个跳过项的标识和理由，不列正文。子项不独立计数。

声明 `## Goals: none` 时，实施目标各计数为零。没有 Required Corrections 时，该组各计数为零。实施目标全部完成但仍有待办的修正时，进度为 `in-progress`，明确列出待办的修正及其标识。

### Section: 质量概况与绑定的记录

默认查询同时返回下列信息。制品不齐、任务待办或已经完成，都不影响能确定的质量事实及其独立诊断。

- **质量概况**。区分没有[质量记录](element:quality-record)（`absent`）、存在（`present`）和无法读取（`unreadable`）。记录损坏或不受支持时明确诊断，不推定审查通过。列出已导入的审查类型、实际受审提交和相应的[审查范围](element:delegation)，区分分组的改进目标、提前局部审查的实施目标和复审对象，说明是否已有整体评价，以及已导入的优化交付或未执行理由。用 `xirang quality status <name>` 查询每次委派的详情，区分交付文件已到达和结果已导入正式记录。
- **绑定的 Decision Record**。列出精确文件名，供隔离前后核对；没有绑定时返回空清单。

`--no-quality` 跳过质量记录的读取，明确标为 `skipped`，不产生质量诊断，保留其他诊断、制品、两组进度及适用的记录清单。`--no-records` 只省略绑定记录清单。

查询不比较 HEAD 或工作区，也不按历史意见的先后推断覆盖。质量记录是否存在、内容和顺序、绑定记录清单以及两个查询开关都不影响制品是否齐备的判断。

### Section: Key Examples

#### 从没有制品到齐备

刚创建 `add-feature` 时，`proposal` 为 `ready`，其余制品均缺依赖，整体为 `blocked`。有了提案和设计，但没有 Delta 文件或空标记时，`tasks` 仍缺 `semantic-delta`。

只加入一个 Relationship 的 Delta 文件就能满足这项依赖，`--files` 列出它的路径。此时缺少 `tasks.md`，整体仍为 `blocked`。无论从意图还是已有实现出发，补上合法的 `## Goals: none` 后整体都为 `ready`；删除唯一的 Delta 文件且没有空标记，又会缺少 `semantic-delta`。

#### 两组任务与子项

G1 完成且有子项跳过，G2 待办；R1 完成，R2 整项合法跳过。按总数、完成、跳过、待办的次序，文本和 JSON 给出的两组计数分别为 2/1/0/1、2/1/1/0。待办列出 G2，跳过项列出 R2 及其理由。实施进度为 `in-progress`。

#### 只有修正，没有实施目标

其他制品齐全，`tasks.md` 以 `## Goals: none` 开头，只跟踪待办的 R1 和 R2。整体为 `ready`，实施目标为 0/0/0/0，Required Corrections 为 2/0/0/2。完成 R1、用户跳过 R2 后，后者变为 2/1/1/0，整体仍为 `ready`。缺少 R2 的跳过理由则为 `blocked`。

#### 跳过项缺少父级的理由

实施目标完成 2 项、跳过 1 项，Required Corrections 完成 1 项、跳过 1 项。合法跳过时，默认查询与 `--no-quality` 均为 `ready`。删除父级必需的 `Skip` 后，两种查询均为 `blocked`，已有独立评价也不能弥补这个缺口。

#### 修正与历史意见并存

G1、G2 已完成，R1 未勾选。实施进度为 `in-progress`，文本和 JSON 都明确列出 1 项待办修正 R1。

另一份 Change 的制品齐备，G1 至 G3 均已完成，R1 待办。同一提交上有两份针对实施目标的评价，没有整体评价。查询为 `ready`，仍列出 R1 和两份已导入的评价。完成 R1 及必要的复审后，仍为 `ready`，仍无整体评价。导入对修正后提交的整体评价后，制品状态不变，各份评价分别显示实际受审提交。

#### 独立选择要查的内容

质量记录损坏，Change 绑定了 `r.md`。默认查询报告 `unreadable` 并给出诊断。加 `--no-quality` 后为 `skipped`，没有质量诊断，仍显示 `r.md` 和两组进度。再加 `--no-records` 才省略清单。
