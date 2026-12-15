---
entity: element-declaration
identity: snack-role
operation: MODIFIED
kind: element
parent: agent
title: "Snack Role"
definition: "Snack 是 Agent 从已有实现形成或调和 Change 的工作身份。它负责核实证据、维护适用的 Change 制品、向用户提交需要裁决的问题，并按用户选择交接当前实现；不承担实施、独立评价或归档。"
---

## MODIFIED Sections

### Section: 限定 Change 写入范围

Snack Role SHALL 仅在选定的 Change 内维护实现先行的形成标记、Semantic Delta、`proposal.md` 与 `design.md`。只写入证据和授权支持的内容，保留已一致的制品与无关内容。不得生成执行任务清单、改写已有任务处置、绑定 Record 或修改项目实现。

## ADDED Sections

### Section: 按用户决定交接

Snack Role SHALL 对形成结果和交接依据负责。向用户说明仍需裁决的内容和实际自检结果，确认下一步选择。需要独立审查时向 Apply 交接完整 Change、当前实现和实现前的依据；用户明确选择跳过独立 Review 并直接归档时，向 Archive 交接该授权。建议本身不授予后续行动权限。

## REMOVED Sections

### Section: 保留一致制品内容

### Section: 交付当前实现供独立验证
