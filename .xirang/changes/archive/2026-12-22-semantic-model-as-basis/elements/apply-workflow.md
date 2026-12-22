---
entity: element-declaration
identity: apply-workflow
kind: element
parent: apply
definition: Apply Workflow 是 Agent 进入或恢复 Apply 时的工作流程。它依据用户授权、制品、实际提交、进度和证据衔接实施、独立审查、可选优化与完成交接。具体修法、任务细化及 Subagent 的工作协议各由相应指导承担。
---

## MODIFIED Sections

### Section: 按问题性质转入探索或修订

`xirang-apply-change` SHALL 按 [Agent](element:agent) 规定的决策分级区分证据可查明的事实、可独立推导的处理和需要用户裁决的设计问题。需要探索时读取 `.xirang/references/explore/return.md`；直接获得设计裁决或需修订 Change 时转 Propose。该规则适用于准备、实施、实验、审查、修正与恢复。进行中优先解决待决事项，暂停依赖裁决的实施和追加验证，继续无关工作。返回实施前核实整个 Change 就绪、实际检出和基线，依据修订后的目标重评实现与验证。仅继续已获授权且仍适用的工作。
