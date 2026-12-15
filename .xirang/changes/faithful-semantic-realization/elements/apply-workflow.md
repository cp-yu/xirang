---
entity: element-declaration
identity: apply-workflow
kind: "element"
parent: "apply"
title: "Apply Workflow"
definition: "Apply Workflow 是主 Agent 进入或恢复 Apply 时的工作流程。它依据用户授权、制品、实际提交、进度和证据衔接实施、独立审查、可选优化与完成交接。具体修法、任务细化及受托者的工作协议各由相应指导承担。"
---

## MODIFIED Sections

### Section: 按问题性质转入探索或修订

`xirang-apply-change` SHALL 按 common 的 Decisions 区分证据可查明的事实、可独立推导的处理和需要用户裁决的设计问题。需要探索时读取 `.xirang/references/explore/return.md`；直接获得设计裁决或需修订 Change 时转 Propose。该规则适用于准备、实施、实验、审查、修正与恢复。进行中优先解决待决事项，暂停依赖裁决的实施和追加验证，继续无关工作。返回实施前核实整个 Change 就绪、实际检出和基线，依据修订后的目标重评实现与验证。仅继续已获授权且仍适用的工作。

### Section: 实施与证据

Apply SHALL 在首次编辑或修正前读取 `.xirang/references/apply/implementation.md`，处理任务文件时读取 `.xirang/references/artifacts/tasks.md`，按实际需要加载适用的诊断、退役或实验指导。修改前，以目标模型的适用承诺对照当前实现与可用证据，追踪实现如何满足或违反承诺，识别受影响的依赖、需保持的既有行为和能揭示失守的证据。修改后重复改前检查，验证受影响的承诺，确认原有故障已解决，按共用 Guarantee check 的深度复核依赖与既有行为。仅复用对当前实现、适用条件及结果仍有效的证据，区分已发现的问题与已验证的修复。配置、schema、模板和指令的证据来自运行时或生成面消费者。
