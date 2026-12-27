---
entity: element-declaration
identity: change-authoring
---

## MODIFIED Sections

### Section: 分析影响

判断是否以及如何修订已有模型前，按[动态维护](element:model-maintenance)取得项目选定的指导。随提案和设计分析完整的意图，在编写 Semantic Delta 前对照整个方案复核。

从各层应当持续满足的要求出发，读取相关的声明、Contract 与关系，包括父级自身的承诺。判断现有结构是否足以表达这些职责，并区分受到影响的 Element 与自身需要修改的 Element。结构与 Contract 是同一模型的两个方面，一起分析。

有适用的记录时，按 [Decision Record 的成文要求](element:decision-record)核对已采纳的要求、已确认的结构和有规范意义的场景，将其中适用的规范性内容与已确认的结构编入相应制品。

### Section: 内容归入哪份制品

编写每份制品前，先按该制品的定义确定内容归属，再使用它的指导和模板。

项目持续遵守的要求由 [Expected Semantic Model](element:expected-semantic-model) 表达。改变模型的内容或组织，包括为改善建模质量而作的调整，写进 [Semantic Delta](element:semantic-delta)。只约束本次的要求、方案与取舍写进 [Change Plan](element:change-plan)。

### Section: 修订已有的 Change

对照已确认的意图和 current Semantic Model，补齐缺失的内容，修订过时或矛盾的内容，保留无关内容，沿用仍准确、清楚且适合所在层级的表达。记录一项已有制品已经表达的裁决，本身不要求修改制品，也不妨碍因实际影响或[动态维护](element:model-maintenance)而作的必要调整。

保留已有的实施目标及其处置、进度、修正、细化和用户决定跳过的事项。修订后仍没有实施目标时，保留这项声明。按 [Tasks 的要求](element:tasks-document)单独跟踪必要修正、处理跳过工作引起的冲突。跳过工作影响成果或必要约束时，按用户裁决调和 Change。
