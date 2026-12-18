---
entity: element-declaration
identity: change-plan
operation: MODIFIED
kind: element
parent: change
title: Change Plan
definition: |-
  Change Plan 是 Change 中承载本次演进意图、解决方案与落实安排的组成部分。它让用户判断为什么值得改、要改成什么样，并让实施者理解如何改、为何这样改及如何确认成果。
---

## ADDED Sections

### Section: 本次演进的约束

已确定的范围、决策、实施及验证要求 SHALL 约束本次落实。背景、理由、备选或建议不自动产生实施义务。计划不参与目标模型推导；须持续成立的规范由目标模型完整表达。Decision Record 可用于核对，但不代替计划中遗漏的要求。

## MODIFIED Sections

### Section: Proposal 说明意图与影响

完整计划 SHALL 以 [Proposal](element:proposal-document) 说明问题、改进目标、为什么值得在此范围做、预期变化及影响。

### Section: Design 记录决策与策略

[Design](element:design-document) SHALL 说明解决方案、为何值得这样做、关键约束与如何核实每项改进及共同效果。

### Section: Tasks 安排待执行工作

[Tasks](element:tasks-document) SHALL 按实际工作安排实施目标、完成依据和验证方向，或明确无实施目标，并单独跟踪必要修正。两条形成路径均须具备三份计划制品。用户指定的次序必须保留，否则排列不构成约束。

## REMOVED Sections

### Section: Implementation-first 不生成 Tasks

### Section: Change Plan 仅作辅助
