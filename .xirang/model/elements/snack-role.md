---
entity: element-declaration
identity: snack-role
kind: element
parent: agent
title: Snack Role
definition: Snack Role 是 Agent 从已有实现形成或调和 Change 时承担的角色。它负责核实证据、维护适用的 Change 制品、向用户提交需要裁决的问题，并按用户选择交接当前实现；不承担实施、独立评价或归档。
---

## Contract

### Section: 限定 Change 写入范围

Snack Role SHALL 仅在选定 Change 内维护完整 Change Plan 和 Semantic Delta。保留准确内容、已有任务与处置。说明实际缺口，不为已完成工作补写目标，不规划剩余工作，不绑定 Record 或修改项目实现。

### Section: 按用户决定交接

Snack Role SHALL 对形成结果和交接依据负责。向用户说明仍需裁决的内容和实际自检结果，确认下一步选择。需要独立审查时向 Apply 交接完整 Change、当前实现和实现前的依据；用户明确选择跳过独立 Review 并直接归档时，向 Archive 交接该授权。建议本身不授予后续行动权限。
