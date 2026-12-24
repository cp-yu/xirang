---
entity: element-declaration
identity: change-plan
kind: element
parent: change
definition: "Change Plan 是 Change 中表达本次演进意图、解决方案与落实安排的部分。它让用户判断为什么值得改、要改成什么样，让实施者理解如何改、为何这样改及如何判定成果。项目持续遵守的规范由 Expected Semantic Model 表达。"
---

## Contract

### Section: 三份制品共同说明本次演进

无论从已确认的意图还是已有的实现出发，完整的 Change Plan 都包含三份制品：

- [Proposal](element:proposal-document) 说明问题、改进目标、为什么值得在这个范围内改、预期变化及影响。
- [Design](element:design-document) 说明解决方案、选择它的理由、关键约束，以及每项改进和共同效果的验收标准。
- [Tasks](element:tasks-document) 根据实际工作安排实施目标、完成依据和验证方向，或明确声明没有实施目标。必要修正单独跟踪。保留用户指定的次序，否则排列本身不约束实施次序。

计划中确定的范围、决策、实施及验证要求约束本次落实。计划不参与模型推导，持续成立的规范由 [Expected Semantic Model](element:expected-semantic-model) 完整表达。

### Section: 引用已绑定的决定

计划可以直接写明约定，也可以用自然语言引用本 Change 已绑定的 [Decision Record](element:decision-record)。按文件名指明记录，写清采用什么内容、用于何处。可以引用整份记录，也可以用条目标识限定范围，以能无歧义地确定所需内容为准。

执行者按计划的引用读取相应内容。背景、理由、备选方案或建议不自动产生实施义务。计划没有写明或引用的要求，执行者不能自行从记录补入。

引用失效、内容冲突或适用范围不清时，暂停依赖该内容的工作，由 [Propose](element:propose) 核实并处理。
