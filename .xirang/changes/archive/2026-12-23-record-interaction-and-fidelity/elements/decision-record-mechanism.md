---
entity: element-declaration
identity: decision-record-mechanism
kind: element
parent: collaboration-structure
definition: Decision Record 机制是在模型构建和项目演进中共同维护意图、决定、理由与适用范围的协作机制。它通过独立的 [Decision Record](element:decision-record) 传递确认依据。作出设计选择、划分模型层级及编写最终制品属于使用这些依据的活动。
---

## MODIFIED Sections

### Section: 条目写入标准

[Decision Record](element:decision-record) 以简明的关键设计内容，让未参与对话的读者理解意图、决定、理由和适用范围。按实际确认的范围完整保存决定：确认方向时保留方向和边界；确认具体方案或规则时优先保留确认原文；确认具体修改时完整保留修改及其准确措辞，包括 Semantic Model 和提示词修改。不得把后续展开的表述当作用户已经确认的内容。已确认结构写入结构部分，只写确认的字段。待定的问题、假设、建议或结构方案以 `pending` 条目的正文表示。

保留决定涉及的条件、数值、例外、时序、原样正反例、重要价值判断、方案取舍和实施约束。分析与证据只保留理解决定所需的内容；已排除方案保留必要内容与理由。用户明确要求记录的材料优先保存。需要保留的 Agent 解释和理由另写为 `informative` 条目，不混入确认原文。实验事实也用 `informative` 表达，实验成功本身不表示采纳。
