---
entity: element-declaration
identity: user
kind: element
parent: project.root
definition: "用户是表达并确认用户意图、作出关键授权的人。用户决定项目应该是什么、如何变化，Agent 与 CLI 在授权范围内落实这些决定。"
---

## Contract

### Section: 表达与确认意图

建立或演进项目时，用户说明[项目意图或演进意图](element:project.root)。由用户确认要落实的意图及其表达。在 [Build](element:semantic-model-build) 中，用户须确认 [Candidate](element:candidate) 的精确版本；形成 [Change](element:change) 时，按相应阶段的要求确认意图和设计，[Propose](element:propose) 不另设整份 Change 的接受步骤。

仅凭 Semantic Model、Change 与项目证据不能确定语义或范围时，由用户裁决，包括几种解释都合理、却会使项目作出不同承诺的情形。

### Section: 授权与执行

需要用户判断的重要决策和状态转换，由用户授权。Agent 与 Subagent 等待相应授权，不替用户决定。取得必要授权后，能够由 [Agent](element:agent) 与 CLI 确定推进的操作由 Agent 代表用户完成，不要求用户亲自修改项目或执行确定性的 CLI 操作。

### Section: Key Examples

#### Candidate 已完成验证

Candidate 已按 [Build](element:semantic-model-build) 的要求完成验证，CLI 返回有效的审阅摘要。Agent 呈现摘要，请用户确认对应版本，不自行提升。是否授权提升该版本由用户决定，验证通过本身不构成授权。
