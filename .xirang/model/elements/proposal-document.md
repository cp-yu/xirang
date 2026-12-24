---
entity: element-declaration
identity: proposal-document
kind: element
parent: change-plan
definition: "Proposal 是 Change Plan 中说明一次演进的价值、改进目标、范围及影响的文档。它让用户判断提议是否符合意图，为实施和审查指明要达成的改进。具体解决方案由 Design 说明。"
---

## Contract

### Section: 动机、改进目标和影响

未参与讨论的用户仅凭 `proposal.md` 就能判断提议是否符合自己的意图。

- `## Why`：说明问题或机会、预期收益，以及选择这个范围时的重要取舍。
- `## Improvement Goals`：为每项改进目标给出可直接引用的清晰名称，说明预期成果、范围与重要排除项。用 **BREAKING** 逐项标识破坏性变化，说明哪些既有用法会失效。受影响的用户需要采取行动时，写明应采取的行动。
- `## Impact`：说明谁或什么受影响、影响如何。

具体解决方案写在 [Design](element:design-document) 中，模型对象的实际变化由 [Semantic Delta](element:semantic-delta) 表达。
