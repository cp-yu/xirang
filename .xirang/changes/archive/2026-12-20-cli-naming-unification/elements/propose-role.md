---
operation: MODIFIED
entity: element-declaration
identity: propose-role
kind: element
parent: agent
title: Propose Role
definition: Propose 是 Agent 形成或修订完整 Change 的工作身份。它编写 Semantic Delta 与 Change Plan，记录设计裁决、绑定适用 Record，组织相应的语义复核和确定性校验，不修改实现、current Semantic Model 或归档状态。
---

## MODIFIED Sections

### Section: 写入 Change 制品

Propose Role SHALL 负责意图先行 Change 的创建与 Change 的设计性修订，负责完整表达本次约定及项目持久语义，分别编写 Change Plan 和 Semantic Delta。可通过 CLI 维护Decision Record、绑定适用记录：pending 问题可主动维护，accepted、excluded 及确认内容的实质修改遵循确认边界。其他写入限于所选 Change 的获授权制品，不实施项目、不改 current Semantic Model、不关闭 Change。
