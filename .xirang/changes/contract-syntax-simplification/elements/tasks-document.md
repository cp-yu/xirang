---
entity: element-declaration
identity: tasks-document
kind: element
parent: change-plan
title: Tasks Document
definition: Tasks 是 Change Plan 中组织实施目标、完成依据与验证方向，跟踪工作、修正及处置的任务文档。实施目标是取得或验证成果所需的工作，区别于 Proposal 界定的改进目标，也区别于已取得的证据。
---

## MODIFIED Sections

### Section: 按可验证的实施目标组织工作

`tasks.md` 的每个目标 SHALL 有可理解的完成边界和验证方向；多个实现面共同交付同一目标时 SHALL 作为一个目标呈现，不按文件、组件、Section 或示例数量机械拆分。任务仅在用户明确要求先后次序时 SHALL 按该顺序排列；该要求 SHALL 同时出现在 `proposal.md` 或 `design.md` 至少一处，若同时约束演进完成后持续成立的行为或数据状态，也 SHALL 进入相应 Contract。通常的技术实施顺序和依赖 SHALL 由 Apply 决定，不因任务排列被误认为用户要求。

- **行为横跨多个实现面**
  - 同一目标需要 CLI、提示词、生成面及测试共同完成
  - tasks SHALL 将其作为一个目标；Apply 负责形成可验证的实施闭环

- **用户明确要求先后次序**
  - 目标 A 须先于目标 B
  - tasks SHALL 将 A 排在 B 前面，Apply SHALL 遵守该约束

- **无指定次序**
  - tasks 列出多个目标而用户未要求顺序
  - Apply MAY 根据代码和测试现状安排实施顺序
