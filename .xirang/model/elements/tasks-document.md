---
entity: element-declaration
identity: tasks-document
kind: element
parent: change-plan
title: Tasks Document
definition: Tasks Document 是 Change Plan 中安排执行步骤与验证检查的文档。它帮助 Agent 生产与执行 Semantic Delta，不独立定义目标语义。
---

## Specification

### Section: Tasks 安排执行与验证

Propose 形成意图先行的 Change 时，`tasks.md` SHALL 列出与用户达成一致的实施目标；每个目标引用它交付的 Element Contract Section，并有一条 Verify。目标的验收依据是所引 Section 加 Verify：目标语义由所引 Contract 承载，任务中不另写一套行为定义；行为缺失时先补 Contract。Verify SHALL NOT 重述所引 Contract，只写 Contract 本身回答不了的内容：该目标负责所引 Section 的哪一部分；本 Change 带来的变化，包括移除后不再出现的结果、迁移与兼容退出及必须保持不变的行为；单个 Section 看不出的组合结果或验证环境。Verify SHALL NOT 比所引 Contract 更窄、更宽或与之矛盾。`tasks.md` SHALL NOT 要求 Propose 预列具体实现或测试文件、测试动作、测试层级、命令、用例拆分及细排的实施操作；这些由 Apply 结合当前项目状态确定。`proposal.md`、`design.md` 与 `tasks.md` SHALL 分别承载范围、关键决策与目标验证，不机械重复目标描述。

- **目标已确认**
  - Propose 形成 Change Plan
  - tasks 标识待实现目标、所引 Section 与 Verify，不把具体测试手段提前固定

- **目标语义不完整**
  - Verify 涉及尚未写入 Contract 的行为
  - Propose SHALL 先修正目标 Contract，不以 tasks 补足规范

- **Verify 与所引 Contract 矛盾**
  - 所引 Section 要求配置的模板不可读时报告错误，Verify 却写成回退到内置模板
  - SHALL 修正 Verify 使其与 Contract 一致，不以 Verify 改变目标语义

- **移除的行为**
  - 目标引用的 REMOVED Section 已不在目标 Contract 中
  - Verify SHALL 写出该行为不再出现的可观察结果

### Section: Tasks 按 TDD 闭环组织

`tasks.md` 的每个目标 SHALL 有可理解的完成边界和验证方向；多个实现面共同交付同一目标时 SHALL 作为一个目标呈现，不按文件、组件、Section 或 Acceptance Case 数量机械拆分。任务仅在用户明确要求先后次序时 SHALL 按该顺序排列；该要求 SHALL 同时出现在 `proposal.md` 或 `design.md` 至少一处，若约束目标行为或数据状态也 SHALL 进入相应 Contract。通常的技术实施顺序和依赖 SHALL 由 Apply 决定，不因任务排列被误认为用户要求。

- **行为横跨多个实现面**
  - 同一目标需要 CLI、提示词、生成面及测试共同完成
  - tasks SHALL 将其作为一个目标；Apply 负责形成可验证的实施闭环

- **用户明确要求先后次序**
  - 目标 A 须先于目标 B
  - tasks SHALL 将 A 排在 B 前面，Apply SHALL 遵守该约束

- **无指定次序**
  - tasks 列出多个目标而用户未要求顺序
  - Apply MAY 根据代码和测试现状安排实施顺序

### Section: 任务粒度对齐规范容器

采用 Goals 时，Agent SHALL 对照本 Change Semantic Delta 的 Sections 核对实施目标是否遗漏；多个规范细节同属一个可观察目标时 SHALL 合并说明，不为每个 Section、边界项或 Acceptance Case 机械创建任务或可执行 Check。每个目标 SHALL 有一条或多条 Contract Section 引用和一条 Verify。未跳过目标引用它交付的 Section；跳过目标保留原引用供追溯。本 Change Semantic Delta 中需要实现的 ADDED、MODIFIED 或 REMOVED Section SHALL 各被交付它的未跳过目标引用；被整体移除且在 Formal 模型中有 Contract 的 Element，SHALL 至少有一个未跳过目标引用其 Formal Contract 中的某个 Section。覆盖以本 Change 的 Semantic Delta 为界，不扩展到 Delta 之外未修改的 Contract。仅含修正的任务文件不承担目标覆盖。有效目标的引用是目标验收依据的一部分；所引 Section 的条件、边界与例外由该 Section 承载，Verify 不重复列出。引用 SHALL 帮助定位目标语义，不以引用数量代替语义覆盖检查。

- **目标包含边界与例外**
  - Contract 明确条件、边界或例外
  - 交付该 Section 的目标 SHALL 引用它；这些结果作为验收依据由所引 Section 承载，Verify 不重复列出

- **一个目标兑现多个 Section**
  - 同一可观察目标需要两个 Element 的 Section 共同兑现
  - 该目标 SHALL 引用这两个 Section 并只有一条 Verify，不因 Section 数量拆成两个目标

- **Delta Section 无需实现**
  - 某个 MODIFIED Section 只澄清措辞，不改变需要实现的行为
  - 该 Section MAY 不被任何目标引用；Propose 在审阅中说明原因

### Section: Checks 按可观察行为组织

Propose SHALL 只起草目标级任务；修订时保留适用的修正、细化及用户处置，不为仅有修正的任务文件补造 Goals。Apply 直接解决简单问题；需持续跟踪、跨步骤或可能跨会话的修正写入 Required Corrections。同一机制的多项发现可合并为一项修正。Apply 可在普通目标或修正任务下增加一层子任务，以跟踪值得单列的实施或验证工作，不写执行日志。可以提及说明工作必需的文件、命令和验证动作。不要求细化、穷举或补录其他已完成工作；需再细分时拆为原父下的同级子项，不提升为新目标。

完成须有实现和适用验证证据，不能从子项全部处置反推。Apply 按当前行为选择复用、修改、新增、删除或一次性验证，测试边界取决于风险而非条款数；不新增逐项测试日志。Reviewer 按可复现证据独立判断，不信任勾选或摘要。

### Section: 任务与处置

通常，任务文件 SHALL 有唯一的 `## Goals`，含至少一项 `G<n>`；其后可有一个 `## Required Corrections`。仅当 Change 元数据明确标记 `formation: implementation-first` 时，允许省略文件，或由 Apply 在 Review 后按需创建只有一个 `## Required Corrections` 分组且至少含一项 `R<n>` 的文件。已显式列出 Goals 时仍按目标级布局处理，空 Goals 不合法。两组顶层行均为 Markdown 复选框、组内唯一编号、冒号及非空具体描述，分别使用 `G<n>` 和 `R<n>`，n 为组内唯一的十进制数字编号，不允许前导零；两组可各自使用同一数字。Goal 必须提供至少一条 Contract 和恰好一条 Verify；修正可分别省略或同时省略，两者提供时沿用相同字段格式。修正不使用对象分类标签，单项可涉及实现和制品，不改变阶段写入权限。子项为父项下缩进的复选框和非空描述，无须编号或重复父项字段。

任务与字段 SHALL 按 Markdown 列表节点和源码区间识别。只在实际列表项及普通正文中检查结构标记；正文中缩进错误的复选框、Contract、Verify 或 Skip 不得混入描述、验证内容或跳过原因。代码或注释内部的标记不产生任务、字段或缩进错误。

[ ] 为待处理，[x] 为完成，[-] 仅适用于用户明确取消的工作，保留任务并在其下以 Skip: 记录非空简短原因。单独跳过子项也须有自身原因。取消整个父项时保留已完成子项，将待办子项同步标为 [-]，随父取消者继承父级原因；已做实现是否保留按调整后的目标判断。父项 [x] 或 [-] 时不得有待办子项；子项全部处置而父项仍待办合法。跳过不表示通过。若跳过会留下未实现的目标语义，须由 Propose 修订 Change，使目标语义与实现一致；仅跳过不改变目标的验证或工具步骤时记录原因，仍按适用证据判断完成。

跳过的任务保留原有 Contract 引用、Verify 和 Skip 原因，字段格式及必填性不变。其引用仅用于追溯，不要求对应 Section 仍在当前或目标模型中，也不计入目标覆盖。待办和已完成项的引用须能定位到当前或目标模型的 Section。单独跳过子项不改变父项引用的适用规则。

### Section: Key Acceptance Cases

两类任务 SHALL 适用以下处置。

#### Acceptance Case: 数字编号与示例边界

G1 和 R1 可并存，G01、R01 即使单独出现也不合法，同组重复 G1 或 R1 均不合法。跨行代码或 HTML 注释中的 `- [ ] 示例` 后接普通说明仍不产生待办或报错。空 Skip 后的 Verify 若过度缩进而被 Markdown 并入同一段落，不能当作原因通过校验。

#### Acceptance Case: 整项跳过

`- [-] G3: 执行 Windows CI 验证` 保留目标引用和 Verify，另附 `- Skip: 用户确认本次无需 Windows CI` 时合法；删掉原因则非法。

#### Acceptance Case: 仅取消一次验证

跨平台迁移 G1 下只列 `- [-] 执行 Windows CI 验证` 和 `Skip: 用户确认本次无需 Windows CI。`，无需补列 Linux 和实施工作。有充分其他证据时 G1 可为 [x]，否则仍 [ ]；不得宣称 Windows 验证通过或取消平台支持。

#### Acceptance Case: 子项不是进度证明

R1 的“检查其他迁移入口”拆为同级“检查导入入口”[x]、“检查恢复入口”[ ] 时 R1 仍待办；后者完成也不自动关闭 R1。

#### Acceptance Case: 父目标取消

G2 提供配置导出能力：实现配置序列化已完成，实现文件导出、验证导出结果待办。用户取消 G2，父项 [-] 附“用户决定本次不再提供配置导出能力。”，三项为 [x]、[-]、[-]，后两者不重复原因；任一仍 [ ] 均非法。Propose 从目标中撤掉尚未实现的配置导出承诺。若 G2 原本只引用本次拟新增的「配置导出」Section，该 Section 在正式模型与修订后的目标中均不存在，保留原引用、Verify 和原因的 G2 仍合法。

#### Acceptance Case: 修正跨对象

`- [ ] R1: 统一配置迁移对空值的处理行为` 可同时涉及代码与制品。“修复配置迁移时特殊字符丢失的问题”可不附 Contract 或 Verify；缺一或两者皆缺均不免除实际验证。

#### Acceptance Case: 已有实现只有修正待跟踪

`formation: implementation-first` 的 Change 形成时无任务文件。Review 后需要跨会话处理 R1「修正导出逻辑并验证其他共用入口」和 R2「处理配置迁移中的数据丢失问题」。Apply 只写 `## Required Corrections` 和两项待办，两项可分别细化、验证或由用户明确跳过。未标记的普通 Change 使用同样文件不合法。
