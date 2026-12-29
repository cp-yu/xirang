---
identity: change-authoring
parent: writing
definition: Change 写作是把已确认的意图写成一个完整 Change 的方法，包括怎样分析影响、内容归入哪份制品、按什么次序编写，以及怎样修订已有的 Change。从意图或已有实现形成 Change 时都适用。Semantic Delta 中的模型内容怎样表达由模型写作规定，各制品包含什么由该制品规定。
---

## Contract

### Section: 按风险决定详略

默认保持轻量。只影响局部、风险低的改动，用简洁、说明行为的 Section 表达。跨团队、跨仓库、破坏 API、需要大量迁移，或涉及安全与隐私时，按比例增加细节和明确的验证要求。

### Section: 分析影响

判断是否以及如何修订已有模型前，按[动态维护](element:model-maintenance)取得项目选定的指导。随提案和设计分析完整的意图，在编写 Semantic Delta 前对照整个方案复核。

从各层应当持续满足的要求出发，读取相关的声明、Contract 与关系，包括父级自身的承诺。判断现有结构是否足以表达这些职责，并区分受到影响的 Element 与自身需要修改的 Element。结构与 Contract 是同一模型的两个方面，一起分析。

有适用的记录时，按 [Decision Record 的成文要求](element:decision-record)核对已采纳的要求、已确认的结构和有规范意义的场景，将其中适用的规范性内容与已确认的结构编入相应制品。

### Section: 内容归入哪份制品

编写每份制品前，先按该制品的定义确定内容归属，再使用它的指导和模板。

项目持续遵守的要求由 [Expected Semantic Model](element:expected-semantic-model) 表达。改变模型的内容或组织，包括为改善建模质量而作的调整，写进 [Semantic Delta](element:semantic-delta)。只约束本次的要求、方案与取舍写进 [Change Plan](element:change-plan)。

### Section: 编写次序

依次编写或调和 `proposal.md`、`design.md`、Semantic Delta 和 `tasks.md`。结构与 Contract 的改动一起写入 Semantic Delta。任务依据提案、设计与 Expected Semantic Model 的承诺编写。在 [Propose](element:propose) 中，哪些情形须在编写任务前先校验，由该阶段规定。每份制品写成后，对照它的定义与模板核对。

### Section: 完整表达 Expected Semantic Model

Semantic Delta 完整表达本次对模型的改变，使 Expected Semantic Model 符合已确认的意图和适用的项目要求；没有改变时声明为空。在既定范围内合理补全必要的细节，超出依据的能力先由用户决定。

- 复用已有的标识。修改或移除 Section 前，在 current Semantic Model 中核对它的标题与原文；新增的内容来自已确认的设计。
- 模型为空时，第一个 Change 以空集为基准；需要建模时，写出 Expected Semantic Model 所需的全部内容，包括所用的 Relationship Kind 声明和唯一的 Project Root。已有的模型损坏时，不能当作空模型处理。
- 已有的上下文不足以确定改动后的语义时，按[模型读取指导](element:model-reading)取得所需的 [Expected Semantic Model](element:expected-semantic-model)。Expected Semantic Model 不依赖任务文件就能理解。
- 新建或复杂修订的全部制品写成并通过校验后，用 `xirang model show-diff --change <name> --summary` 核对[差异摘要](element:model-diff)与计数。概念退役、改名或重新定义时，核对包括未改动内容在内的全部 Element、Relationship Kind 声明与 Relationship，查明是否仍有失效的内容。出现非预期的改动时修正来源，解决前不能宣布就绪。

形成 Change 时不写入 current Semantic Model。

### Section: 完整表达计划

无论从意图还是从已有的实现出发，都按 [Change Plan](element:change-plan) 的要求完整编写三份制品。

按 [Tasks](element:tasks-document) 的要求安排实际工作，保留用户指定的次序和方案所需的技术约束，不预先猜测实施细节；设计中的验收标准和证据要求，在相应的任务中保留验证方向。本次改进已经完成的部分也写进计划，依据核实结果记录任务状态。

验收依据覆盖能够区分决策的情形，不要求穷举措辞或格式的组合。

### Section: 修订已有的 Change

对照已确认的意图和 current Semantic Model，补齐缺失的内容，修订过时或矛盾的内容，保留无关内容，沿用仍准确、清楚且适合所在层级的表达。记录一项已有制品已经表达的裁决，本身不要求修改制品，也不妨碍因实际影响或[动态维护](element:model-maintenance)而作的必要调整。

保留已有的实施目标及其处置、进度、修正、细化和用户决定跳过的事项。修订后仍没有实施目标时，保留这项声明。按 [Tasks 的要求](element:tasks-document)单独跟踪必要修正、处理跳过工作引起的冲突。跳过工作影响成果或必要约束时，按用户裁决调和 Change。
