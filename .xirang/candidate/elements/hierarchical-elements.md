---
entity: element-declaration
identity: hierarchical-elements
kind: element
parent: model-structure
definition: "Hierarchical Elements 是从 Project Root 开始逐层精化的项目抽象结构。每个 Element 表达项目在某一层级上可以独立理解的概念。父子关系说明较具体的概念怎样细化上层抽象，其他协作、依赖与约束由 Relationships 表达。"
---

## Contract

### Section: 联合声明与契约理解 Element

每个 Element 由一份 [Element Declaration](element:element-declaration) 和至多一份 [Element Contract](element:element-contract) 共同表达。前者说明它是什么、如何标识、处在哪一层，后者说明它在这一层承担的职责和保证。Agent 结合两者判断结构和行为。Contract 是否必需由 [Element Kind](element:metamodel) 决定。

### Section: 以父子关系逐层精化

非空模型恰有一个 Project Root，即表达整个项目的最高层 Element。它由 [Metamodel 中的根 Kind](element:metamodel) 和 [Declaration 中的 `parent`](element:element-declaration) 共同确定。每个非根 Element 通过 `parent` 显式指向唯一的直接父级，沿父级都能追溯到 Project Root。

每个子级在更具体的层级细化父级。父子关系表达抽象与精化，不表示领域所有权，也不另写成 [Relationship](element:relationships)。

同一组子级按[模型写作](element:model-authoring)选定的同一个维度划分，明确各自的概念边界和对父级的贡献。多项精化可以共同实现同一保证，父级可以直接承担其余职责。是否继续精化，按下面的归属规则判断。

按项目需要逐层精化，不预设固定层数上限，也不保证极端深度下的可用性。满足 Metamodel 约束的正常多层结构通过[层级校验](element:model-structure)。层级查询与校验依据同一棵树。[模型总览](element:arch-outline)在请求的范围内完整呈现父子关系和各 Element 的深度。

### Section: 概念与规则的归属

概念与规则写在需要它的读者能够找到的位置。Element 可以通过总览中的 Definition 找到，也可以被直接引用；Section 只能通过它所在的 Element 找到。

- 一个概念有自己的含义和边界，并且需要被单独找到或使用时，成为独立的 Element。
- 其他情况下，写进 Definition 能涵盖其全部适用对象的最具体的 Element 的 Contract。
- 没有这样的 Element，说明某个 Definition 已经过时，或者缺少一个抽象，先解决这个问题。
