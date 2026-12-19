---
entity: element-declaration
identity: change-formation
kind: element
parent: change-realization
title: Change Formation
definition: Change Formation 是 Change Realization 中形成完整 Change 的阶段。它在阶段内完成必要的审查与确认，并产出完整的 Semantic Delta 与 Change Plan；它可以通过 Intent-first Path 或 Implementation-first Path 完成。
---

## Specification

### Section: 产出完整 Semantic Delta

Change Formation SHALL 产出完整 Semantic Delta，使目标模型的承诺与已确认意图及适用项目要求相符。在既定范围和方案内合理补全必要细节，超出依据的能力须经用户决定才能写入目标。

- **目标语义已明确**
  - Formation 完成
  - Delta 完整表达该 Change 的目标语义

### Section: 产出适用的完整 Change Plan

Change Formation SHALL 在两条路径上产出同样完整的 [Change Plan](element:change-plan)，区别在于尚须安排的工作。

- **Intent-first Formation**
  - 实现尚未发生
  - Plan 包含意图、决策、验收标准和实施安排

- **Implementation-first Formation**
  - 实现已经发生
  - Plan 包含完整意图、方案、验收标准和剩余工作安排，任务文件保留已有处置，工作已完成且没有实施目标时明确无目标

### Section: 完成 Formation 审查与确认

Change Formation SHALL 在本阶段内完成必要审查与确认。

- **Change 存在未决目标语义**
  - 关键语义尚未确认
  - Formation 不得完成

### Section: 选择 Formation Path

Change Formation SHALL 通过 Intent-first Path 或 Implementation-first Path 完成。

- **选择形成路径**
  - Agent 判断实现是否已经发生
  - 使用与事实相符的 Formation Path

### Section: 形成可进入实现的 Change

Formation 完成后，完整 Change SHALL 具备进入 Change Implementation 的语义依据，不授予实现权限。Intent-first Path SHALL 在用户明确授权实施且满足 Apply 入口门禁后落实 Change，不要求另行接受完整 Change。

形成阶段 SHALL 核对各项改进的目标、方案、单项与整体验收标准及全部适用的模型承诺。实质冲突、依赖的未决决定或必要工作的遗漏阻止就绪。
