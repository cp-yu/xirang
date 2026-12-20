---
entity: element-declaration
identity: confirmed-design-record
kind: element
parent: design-record
title: Decision Record
definition: Decision Record 是 [Decision Recording](element:design-record) 维护的独立决策依据。它以条目、已确认结构及相关模型基准表达当前意图、决定、依据与范围，支持脱离会话形成和核对 Change 或 Candidate，不是执行计划或差量。
---

## MODIFIED Sections

### Section: 保存相关 Semantic Model 基准快照

记录 SHALL 保存相关 Semantic Model 的内容基准，以区分捕获时没有语义内容、已有语义内容及之后的相关变化。相关语义身份包括结构部分的对象及显式关联的 identity，SHALL NOT 以自然语言猜测完整依赖范围；CLI 比较能确定的上下文变化，其结果不是语义覆盖证明。

- **首次 Build 或 Change 无 current Semantic Model**

  - 已初始化工作区内，首个 Change 或 Build 尚无 current Semantic Model
  - 基准记录为空，允许保存已确认设计；安全空目录的增减不构成语义变化。

- **模型损坏不等于缺失**

  - current Semantic Model 存在但解析或校验失败
  - 返回错误，不以不存在的基准继续写入。

- **上下文变化可见**

  - 记录捕获后关联的模型上下文发生变化
  - 报告变化与可用差异，消费者重查相关结论，不宣称自动判断语义冲突。

### Section: 仅作为形成来源与历史记录

记录 SHALL 为 Build 或 Propose 提供形成、修订与核对依据，不属于 Change Artifacts，也不替代遗漏的计划或规范。Change 的绑定记录可用于核对已确认结构，目标语义仅由 Semantic Model 与 Semantic Delta 决定。归档后的记录只作形成历史。Build 来源快照按原名和原始字节绑定审阅版本并进入 Build history，不进入 current Semantic Model。
