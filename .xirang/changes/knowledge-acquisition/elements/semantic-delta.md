---
operation: MODIFIED
entity: element-declaration
identity: semantic-delta
definition: "Semantic Delta 是一个 Change 相对 current Semantic Model 声明的一组 Semantic Delta Entry。它表达模型内容或组织的变化，与 current Semantic Model 共同确定唯一的 Expected Semantic Model。本次演进的理由、方案和落实安排属于 Change Plan。"
---

## MODIFIED Sections

### Section: 怎样确定演进后的模型

把同一个活动 Change 的全部 Entry 一起应用到同一份 current Semantic Model，得到完整的 [Expected Semantic Model](element:expected-semantic-model)。不从 [Change Plan](element:change-plan) 推断缺失的语义，也不把 Delta 源文件作为附加模块复制进模型。操作类型与变更历史只属于 Change，不进入 Expected Semantic Model 或交付后的模型。

按 [Change 写作](element:change-authoring)确定哪些改动写入 Delta。即使项目持续遵守的要求不变，模型的组织也可以改变。Entry 集合为空时，Expected Semantic Model 就是 current Semantic Model。反过来，即使两者相同，Delta 也可能包含 Entry，例如 `MODIFIED` Section 的正文与原文相同。

按[模型结构](element:model-structure)区分合法的空模型与损坏的模型。合法空模型以空集为基准；基准的记法、结构或引用有误，或来源不安全、不可读时，不能改用空集，也不能靠本次 Entry 补成合法基准。即使从空集开始，全部 Entry 合成的结果也要符合完整模型的规则。
