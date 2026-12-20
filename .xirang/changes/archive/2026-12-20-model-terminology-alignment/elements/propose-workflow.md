---
entity: element-declaration
identity: propose-workflow
kind: element
parent: propose
title: Propose Workflow
definition: Propose Workflow 定义创建与修订 Change 的指导入口、语义准备、影响分析、制品编写与收尾。它依据决策和实际影响选择相应的探索、修订与审阅方式。
---

## MODIFIED Sections

### Section: 影响分析与目标编译

Propose SHALL 随提案和设计分析完整意图，在形成差量前对照方案复核。从各层应承担的持续要求出发，读相关声明、契约与协作关系，包括父级自身承诺；检查现有结构是否足以表达职责，区分受到影响和自身须改的对象。按 [Decision Record 机制](element:decision-record-mechanism) 编译已确认结构及具体场景。

按 [制品依赖](element:artifact-graph) 写出提案和设计，再统一形成结构与 Contract 的差量。执行 `xirang check "<name>"` 并修正 delta 与 target 两项的全部错误后，根据提案、设计与目标承诺编写 [Tasks](element:tasks-document)，逐份对照 Plan 的定义与模板核实。Design 说明验收标准与必要证据，实施目标保留相应验证方向。

新建和修订期间，已有上下文不足以确定实际目标时 SHALL 通过 `model/expected.md` 按需读取。无需等待任务文件即可理解已形成的目标模型。
