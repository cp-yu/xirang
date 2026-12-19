---
entity: element-declaration
identity: element-contract
kind: element
parent: hierarchical-elements
title: Element Contract
definition: Element Contract 定义 Element 在一个确定模型状态中、其自身抽象层级上的完整规范性语义。它以该模型状态自身为视角，描述 Element 承担的职责、提供的保证、遵循的约束与表现的行为，只包含在该状态下成立的语义，不包含相对于其他模型状态的变更叙述。
---

## MODIFIED Sections

### Section: 使用规范 Contract 结构

Element Contract 正文 SHALL 仅包含 `## Contract`，其下只以 `### Section:` 构成结构；Element 的完整描述性概念语义由 Declaration Definition 承载。正文包含 `## Contract` 之外的内容时，CLI SHALL 报告验证错误。Section 正文内部不受载体、结构或子标题形式限制。Contract 写明的全部内容都具有约束力，不以规范关键词区分是否构成承诺。

Section identity 由宿主 Element identity 与 Section 标题共同确定：Element 内使用标题，跨模型全局寻址使用 `<element identity>#<title>`，Semantic Delta 据此唯一定位目标 Section。Formal 与 Delta SHALL 按相同 Markdown 结构读取同一 Section；注释、围栏等字面示例不产生结构。写入后回读的结构与预览一致，Formal 正文保留作者的 Markdown 原文。

### Section: 承诺随机制表达

Element Contract SHALL 以可独立演进的机制或规则体组织职责、行为与保证。各机制说明适用条件及结果；跨机制或由多个子级共同履行的保证由承担它的层级表达。描述功能行为时还须讲清职责范围、必要排除、规则相互作用、相关边界、异常和可观察结果。

规则与 [示例](element:example) 共同确定承诺。说明性例子留在讨论中；有规范价值的示例集中在 `Key Examples`，没有示例时省略该 Section。作者与审查者核对完整性和一致性，不能以标题齐全或结构校验代替。
