---
entity: element-declaration
identity: example
kind: element
parent: element-contract
definition: "Example 是 Element Contract 中用具体条件、动作与可观察结果说明或补足规则的示例。它用来确定仅靠规则还说不清的边界，与规则共同确定承诺。示例是可选的正文内容，不是独立的模型结构。"
---

## Contract

### Section: 示例怎样确定承诺

规则已经足以讲清承诺时，不写示例。需要用具体情境确定边界或消除歧义时，按用户意图写出条件、动作和可观察的结果。这个结果不必已经能从规则唯一推出，但不能违背已确定的规则，也不能引入与 Contract 无关的要求。

示例与规则有同等约束力。实现要满足整个适用的 Contract，未列举的情形仍按规则判断。示例可以为测试提供情境与预期，不决定测试数量。

### Section: 集中写在 Key Examples 中

同一个 Element 的全部示例集中写在 `### Section: Key Examples` 中，每个示例以按情境命名的四级标题开头。没有示例时省略这个 Section。

示例标题只组织正文，不产生 identity。CLI 不把示例识别为独立的结构，也不检查示例标题是否缺失或重复。

### Section: 随 Section 一起修改

新增、修改或移除示例时，[Semantic Delta](element:semantic-delta) 按整个 `Key Examples` Section 在改动前后是否存在选择操作：

- 首次建立这一 Section，用 `ADDED`，写出全部内容。
- 前后都有这一 Section，用 `MODIFIED`，写出改动后的完整内容。
- 移除全部示例并删除这一 Section，用 `REMOVED`，只列原有标题。移除后的 Contract 仍须符合 [Element Kind 的要求](element:metamodel)。

不为单个示例创建 Semantic Delta Entry，语义差异也只在 [Section](element:section) 层级呈现。
