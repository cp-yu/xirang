---
entity: element-declaration
identity: element-contract
kind: element
parent: hierarchical-elements
title: Element Contract
definition: Element Contract 定义 Element 在一个确定模型状态中、其自身抽象层级上的完整规范性语义。它以该模型状态自身为视角，描述 Element 承担的职责、提供的保证、遵循的约束与表现的行为，只包含在该状态下成立的语义，不包含相对于其他模型状态的变更叙述。
---

## Specification

### Section: 只表达当前模型状态

Element Contract SHALL 只包含其所在模型状态下成立的规范性语义，SHALL NOT 保留新增、修改、删除或历史过程叙述。某项语义不再属于目标状态时，更新后的 Contract 直接不再包含它，也不写「已删除」之类的说明；变化过程由 Change 承载。

### Section: 使用规范 Contract 结构

Element Contract 正文 SHALL 仅包含 `## Specification`，其下只以 `### Section:` 与 `#### Acceptance Case:` 构成结构；Element 的完整描述性概念语义由 Declaration Definition 承载。正文包含 Specification 之外的结构内容时，CLI SHALL 报告验证错误。Section 正文内部不受载体、结构或子标题形式限制。

Section identity 由宿主 Element identity 与 Section 标题共同确定：Element 内使用标题，跨模型全局寻址使用 `<element identity>#<title>`，Semantic Delta 据此唯一定位目标 Section。Formal 与 Delta SHALL 按相同 Markdown 结构读取同一 Section 及其 Acceptance Cases；注释、围栏等字面示例不产生结构。写入后回读的结构与预览一致，Formal 正文保留作者的 Markdown 原文。

### Section: 完整表达自身抽象层级语义

Element Contract SHALL 完整表达宿主 Element 在自身抽象层级承担的职责、保证、约束与行为，明确决定本层结果的适用条件和重要例外：用户或 Agent 无需读取 children Contracts，即可理解并判断该 Element 在本层的规范承诺。Contract MAY 表达由 children 进一步精化或共同实现的语义，父子 Elements 在各自层级相互覆盖是允许的；父 Contract 保留本层完整承诺而不逐项复制 children，children 表达各自的精化，而不用于补充父层遗漏的语义。完整性以能判别本层承诺是否兑现为准，无须将实现流程逐步写成代码或伪代码。

判断依据是理解所用概念的读者能否确定本层承诺何时适用、要求什么和是否兑现。实现途径本身属于持续约束时也须明确表达。

### Section: 承诺随机制表达

Element Contract SHALL 以可独立演进的机制或规则体组织职责、行为与保证。各机制说明适用条件及结果；跨机制或由多个子级共同履行的保证由承担它的层级表达。描述功能行为时还须讲清职责范围、必要排除、规则相互作用、相关边界、异常和可观察结果。

通则与 [Acceptance Cases](element:acceptance-case) 共同确定承诺。说明性例子留在讨论中；有规范价值的具体验收场景集中在 `Key Acceptance Cases`，无案例可省略该区。作者与审查者核对完整性和一致性，不能以标题齐全或结构校验代替。
