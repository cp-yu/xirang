---
entity: element-declaration
identity: decision-record
kind: element
parent: decision-record-mechanism
definition: Decision Record 是由 [Decision Record 机制](element:decision-record-mechanism) 维护的独立决策依据。它以条目、已确认结构及相关模型基准表达当前意图、决定、依据与范围，支持脱离会话形成和核对 Change 或 Candidate。它不替代实施计划或 Semantic Delta。
---

## ADDED Sections

### Section: 形成依据、计划引用与历史记录

记录为 Build 或 Propose 提供形成、修订与核对依据。绑定记录可用于核对已确认结构，也可由 [Change Plan](element:change-plan) 引用。记录不属于 Change Artifacts，不替代计划或规范中遗漏的要求；目标语义仅由当前 Semantic Model 与 Semantic Delta 决定。归档后的记录只作形成历史。Build 来源快照按原名和原始字节绑定审阅版本并进入 Build history，不进入 current Semantic Model。

## REMOVED Sections

### Section: 仅作为形成来源与历史记录
