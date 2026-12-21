---
entity: element-declaration
identity: decision-record-mechanism
kind: element
parent: collaboration-structure
title: Decision Record 机制
definition: Decision Record 机制是在模型构建和项目演进中共同维护意图、决定、理由与适用范围的协作机制。它通过独立的 [Decision Record](element:decision-record) 传递确认依据。作出设计选择、划分模型层级及编写最终制品属于使用这些依据的活动。
---

## MODIFIED Sections

### Section: 保持依赖设计一致

决定改变时，依赖旧决定的设计、Design Summary 和语义判断立即失效。使用方识别受影响的结论，按最新记录重新核实后方可再依赖或交接这些结论，以先发生者为准。无关结论继续有效。

已确认的条件或结构位置发生变化时，不能沿用由原内容推得的设计。即使期间未再使用，也须在相关交接前完成复核。
