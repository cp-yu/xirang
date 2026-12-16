---
entity: element-declaration
identity: authoring-conventions
kind: "element"
parent: "references-home"
title: "共享语义写作指导"
definition: "共享语义写作指导是息壤 Declaration、Contract、Change 与相关交互表达的写作契约。它独立承载抽象层级完整性、目标状态表达、Section 身份与自由载体、规范标记、制品职责分工及精简规则，并由业务规格标准进一步细化专用格式；生成路径与加载入口由共享 Reference 交付负责。"
---

## MODIFIED Sections

### Section: 精简 Contract 表达

Contract SHALL 只写宿主 Element 在自身层级的职责、保证、约束与行为。Scope 写本 Element 的职责边界，Non-goals 只澄清必要职责排除，不罗列所有不负责的事情；整个 Change 范围属于 proposal，实现取舍与影响设计理解的理由属于 design。

Agent SHALL 按用户意图和适用项目要求确定每项承诺的范围与强度，检查措辞在实际使用及极限情形下产生的义务。合理补全使意图成立所需的细节。不同读法会产生实质不同的义务时，写清有依据的预期边界；仍需取舍时交用户决定。边界的表达取决于实际分歧，不要求统一设置数值上限或逐项列举适用范围。

SHALL 直接写条件、行为和结果，删除不增加含义的解释。

同层同一规则 SHALL 集中表达，其他位置补充不同信息：Scope 不复述完整管线，Business Logic 讲机制，异常部分补异常条件与结果，说明性例子用于对话，不放在规则正文；验收案例仅在 Key Acceptance Cases 中，由适用机制推出并具有信息增量（用户确认的例子、歧义规则的一种读法、关键路径或边界值），不换措辞重复正文。父子 Contract 在不同抽象层级的必要覆盖保持完整，不为去重使父级依赖 children 才能理解承诺。

已有表达在目标模型中仍准确且适当时 SHALL 尽量沿用，只调整受影响内容，不顺带润色整段；用户已确认且清楚的表达不为正式文档化重新包装，条件、数值、例外与时序完整保留。

### Section: Key Acceptance Cases

撰写者 SHALL 区分实现取舍与规范承诺，保留可判定的行为。

#### Acceptance Case: 实现方案排除的归属

pi-native-markdown-preview 的“自研 HTTP 预览服务”是实现方案排除，应放 design.md，放入该 Element Contract 的 Scope and Non-goals 属于错误路由。

#### Acceptance Case: 精简不得丢失可观察结果

“系统 MUST 对提交的来源版本进行严格校验，以确保更新始终基于最新记录，避免过期操作对现有内容造成覆盖。”可精简为“来源版本过期时，MUST 拒绝更新，记录保持不变。”

#### Acceptance Case: 迁移职责后查找仍陈述旧要求的 Contract

失败后的增量复审改由 Reviewer 自行重读失败提交到 HEAD 的差异。起草时，Agent 除修改 `quality-orchestration` 中该流程的 Section 外，还查到 `agent-prompt-guidance` 未改动的 Section「修正审查 reference」与 `references-home` 的 Business Logic 仍要求协调者在续用消息里交代检查方法，一并修订为：协调者只发送失败 findings 与所在提交，Reviewer 自行重读差异并判断修正结果。首次送审前，目标模型中不再同时存在两份相反的要求。

#### Acceptance Case: 逐层精化与指定深度

仅要求层级能按项目需要精化时，写明按需精化，不从中推出支持无限深度。若项目明确要求支持 10000 层，完整保留该承诺，不能因使用罕见而自行降低。
