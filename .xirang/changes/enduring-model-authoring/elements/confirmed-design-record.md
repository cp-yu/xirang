---
entity: element-declaration
identity: confirmed-design-record
operation: MODIFIED
kind: element
parent: design-record
title: Decision Record
definition: |-
  Decision Record 是 [Decision Recording](element:design-record) 维护的独立决策依据。它以条目、已确认结构及相关模型基准表达当前意图、决定、依据与范围，支持脱离会话形成和核对 Change 或 Candidate，不是执行计划或差量。
---

## MODIFIED Sections

### Section: 以条目与结构两部分表达确认内容

记录 SHALL 包含条目与结构两部分。每条条目具有稳定 identity、nature（normative 或 informative）、decision（pending、accepted 或 excluded）及自由文本 content，可用多行文本保留条件、例外、具体例子和必要依据，不设 examples、counterexamples、timing 等固定细节子字段。nature 表达内容性质，decision 表达决策状态，不等同于用户亲自确认：可推导默认值已附依据呈现、用户回复时未反对的，允许标为 accepted，content 必须标明“Agent 推导、用户未反对”。尚未呈现或用户尚未回复的推导不因此成为 accepted。除这一例外，采纳或排除由用户决定。nature 与 decision 相互独立；有条目不等于已确认，更不等于实现义务。

结构部分按 Semantic Model 的形状，以语义 identity 表达 Element Declarations、Relationships、Element Kinds、Relationship Kinds；Relationship 使用 source、kind、target。纳入结构部分即表示用户已确认该对象及出现的字段，只保存已确认结构目标。未确认方案留在 pending 自由文本中，不要求先结构化，不引入第二套 identity，也不要求完整目标模型。Build 与 Change 形成共享格式，使用独立实例。

- 只确认一个行为条件即可保存 accepted 条目，不要求先补全 hierarchy。
- 待确认 Element parent 记入 pending 自由文本；用户确认后才纳入结构部分。
- informative 实验依据不因实验成功成为 accepted normative 设计。

采纳后约束项目或某次 Change 的要求 SHALL 用 `normative`，背景、理由及证据用 `informative`。在 `content` 中写清适用范围，同一条目可同时含本次演进与长期要求。

### Section: 仅作为形成来源与历史记录

记录 SHALL 为 Build 或 Propose 提供形成、修订与核对依据，不属于 Change Artifacts，也不替代遗漏的计划或规范。Change 的绑定记录可用于核对已确认结构，目标语义仅由 Semantic Model 与 Semantic Delta 决定。归档后的记录只作形成历史。Build 来源快照按原名和原始字节绑定审阅版本并进入 Build history，不进入正式模型。
