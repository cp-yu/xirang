---
identity: element-contract
parent: hierarchical-elements
definition: Element Contract 是 Element 在一个模型状态中、在自身抽象层级上的完整规范性语义。它说明该 Element 承担的职责、给出的保证、遵循的约束与表现的行为，供读者判断承诺是否兑现。概念本身由 Declaration 定义，变化过程由 Change 说明。
---

## Contract

### Section: 只表达所在模型状态的承诺

每份 Contract 只属于同一 Markdown 文件中[声明的 Element](element:element-declaration)。概念的完整定义写在 Declaration 中，Contract 直接陈述在这个模型状态下成立的行为和保证。

Contract 写明的全部内容都有约束力，不以是否使用规范关键词区分。一项要求在这个状态下不成立时，直接省去它，不写删除说明。新增、修改、删除的过程与历史由 [Change](element:change) 承载。

### Section: 本层承诺的完整性

理解所用概念的用户或 Agent，不读子级 Element 就能解释这一层的整体如何运作，判断它承担什么职责，受哪些约束，什么条件下应当有什么行为和结果，哪些重要例外会改变结果，以及这些承诺是否兑现。

当概念由多个部分共同构成时，说明主要构成、各部分的职责以及它们如何协作。构成不等于直接子级清单，不要求固定标题或逐一介绍子级。简单概念无须人为拆分。父级和子级可在各自层级表达同一保证。父级完整表达本层承诺，不逐项复制子级内容。子级可以进一步精化或共同履行，不能补足父级缺失的整体认识。跨机制的保证，包括多个行为的先后次序，由承担它的层级表达。

无须把实现流程逐步写成代码或伪代码。实现途径本身属于持续约束时，也要明确写出。

### Section: 按机制组织承诺

按 [Section](element:section) 的划分标准组织职责、行为与保证。每个机制写明适用条件与结果。描述功能行为时，按[模型写作](element:model-authoring)讲清职责边界、必要的排除、处理机制、规则怎样相互作用、相关的边界与异常，以及可观察的结果。

规则和[示例](element:example)共同确定承诺。纯说明性的例子留在讨论中。作者与审查者核对整份 Contract 的完整性和一致性，不能用标题齐全或结构校验通过代替。

### Section: Markdown 结构与回读

完整的 Element 必须有一份自己的 Contract，至少一个有实际规范内容的 Section，每个 Section 的正文都非空。不编造要求或复述 Definition 来满足结构校验。

Element 文件的正文只容纳 `## Contract` 及其下的 `### Section: <标题>` 和各自的正文。在 `## Contract` 之外写入其他正文，CLI 报告校验错误。Section 内部按[所表达的机制](element:section)选择形式和子标题。

current Semantic Model 和 [Semantic Delta](element:semantic-delta) 按同一 Markdown 结构读取 Section，按[宿主和标题](element:section)定位。注释、代码围栏等字面内容中的标题不产生结构。写入后回读的结构与预览一致，current Semantic Model 保留作者的 Markdown 正文原文。

### Section: Key Examples

#### 分清构成和精化

Project Root 的 Definition 说明项目是什么，Contract 说明项目的主要构成、职责与协作以及整体原则和约束。只列全局约束而读者必须先展开子级才能了解项目如何运作，仍不完整。

Change 由 Change Plan 和 Semantic Delta 构成。Change Lifecycle 说明阶段顺序、授权和往返规则，具有独立规范价值，可以精化 Change，但不是它的第三个组成部分。
