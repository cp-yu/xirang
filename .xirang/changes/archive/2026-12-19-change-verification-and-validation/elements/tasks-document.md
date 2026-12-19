---
entity: element-declaration
identity: tasks-document
kind: element
parent: change-plan
title: Tasks Document
definition: Tasks 是 Change Plan 中组织实施目标、完成依据与验证方向，跟踪工作、修正及处置的任务文档。实施目标是取得或验证成果所需的工作，区别于 Proposal 界定的改进目标，也区别于已取得的证据。
---

## ADDED Sections

### Section: 按可验证的实施目标组织工作

`tasks.md` 的每个目标 SHALL 有可理解的完成边界和验证方向；多个实现面共同交付同一目标时 SHALL 作为一个目标呈现，不按文件、组件、Section 或 Acceptance Case 数量机械拆分。任务仅在用户明确要求先后次序时 SHALL 按该顺序排列；该要求 SHALL 同时出现在 `proposal.md` 或 `design.md` 至少一处，若同时约束演进完成后持续成立的行为或数据状态，也 SHALL 进入相应 Contract。通常的技术实施顺序和依赖 SHALL 由 Apply 决定，不因任务排列被误认为用户要求。

- **行为横跨多个实现面**
  - 同一目标需要 CLI、提示词、生成面及测试共同完成
  - tasks SHALL 将其作为一个目标；Apply 负责形成可验证的实施闭环

- **用户明确要求先后次序**
  - 目标 A 须先于目标 B
  - tasks SHALL 将 A 排在 B 前面，Apply SHALL 遵守该约束

- **无指定次序**
  - tasks 列出多个目标而用户未要求顺序
  - Apply MAY 根据代码和测试现状安排实施顺序

## MODIFIED Sections

### Section: Tasks 安排执行与验证

每个完整 Change SHALL 有 `tasks.md`。从 Proposal 的改进目标出发，结合 Design 与适用目标模型确定尚需实施或独立验证的工作。实施目标可支撑多项改进，同一改进也可由多项目标完成。Delta 为空不表示没有工作，已有差量也不必然要求改实现。

每个实施目标 SHALL 说明可核验结果，以下引用可组合且可重复，合计至少一条：

- `Proposal: <改进目标名称>`
- `Design: <方案、决定或约束>`
- ``Contract: `<identity>` / Section "<title>"``

引用须能定位实际交付的内容。每个实施目标另有且仅有一条 `Verify:`，指明如何判断该目标完成。按目标范围说明如何核实规定要求或预期使用效果，必要时兼顾两者，涵盖相应的组合效果、迁移或保持条件；引用已有判据，不重复或改写所引要求。没有合适的引用时先核实工作必要性及相应制品有无遗漏。Propose 不预排具体实施文件、测试操作、命令或普通技术次序。

## REMOVED Sections

### Section: Tasks 按 TDD 闭环组织
