---
entity: element-declaration
identity: change-plan
kind: element
parent: change
definition: Change Plan 是 Change 中承载本次演进意图、解决方案与落实安排的组成部分。它让用户判断为什么值得改、要改成什么样，并让实施者理解如何改、为何这样改及如何确认成果。
---

## MODIFIED Sections

### Section: 本次演进的约束

已确定的范围、决策、实施及验证要求约束本次落实。Change Plan 可以直接写明约定，也可以用自然语言引用本 Change 已绑定的 [Decision Record](element:decision-record)。按文件名指明记录，按需以条目标识限定引用，明确采用什么内容、用于何处。可引用整份记录或其中的条目，以能无歧义地确定所需内容为准。

执行者按计划的引用读取相应内容。背景、理由、备选或建议不自动产生实施义务，未写明或引用的要求不能由执行者自行从记录补齐。引用失效、内容冲突或适用范围不清时，暂停依赖该内容的工作，由 [Propose](element:propose) 核实并处理。计划不参与模型推导；持续成立的规范由 Expected Semantic Model 完整表达。
