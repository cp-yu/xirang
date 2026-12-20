---
entity: element-declaration
identity: hierarchical-elements
kind: element
parent: semantic-model
title: Hierarchical Elements
definition: 从 Project Root 开始、按项目需要逐层精化的项目抽象结构。每个 Element 表达项目在某一抽象层级上可独立理解的语义单元，父 Element 表达较高层抽象，子 Element 对其进一步精化。
---

## Contract

### Section: 以父子层级精化语义

非空语义模型 SHALL 只有一个 Project Root；每个非根 Element SHALL 通过显式 parent identity 归属父 Element，子 Element SHALL 对父 Element 作进一步精化。

- **下钻项目抽象**

  - 用户从一个 Element 查看其 children
  - 每个 child 在更具体的抽象层级细化该 Element

- **唯一 Project Root 校验通过**
  - 模型包含一个标记为 root 的 project element 且其他 elements 均可追溯到该 root
  - root validation SHALL 通过

同一组兄弟 SHALL 按一个维度组织。依据部分是否值得独立理解或演进选择精化深度，明确各自的概念边界和对父级的贡献；父级可直接承担其余职责，多项精化可共同实现同一保证。

### Section: 联合声明与契约

每个 Element SHALL 由 Element Declaration 与其至多一个 Element Contract 共同表达，且 Contract 是否必需 SHALL 由对应 Element Kind 决定。

- **理解一个 Element**

  - Agent 读取一个 Element
  - Agent 联合其 Declaration 与 Contract 判断结构标识和规范行为

### Section: Containment 表达抽象精化

非根 Element 的 parent SHALL 表达其高层抽象；`belongs_to`、`refines` 与 `abstracts` SHALL NOT 作为重复的持久化 Relationship edges。

模型按项目需要逐层精化，层级语义不预设固定层数上限，也不保证极端深度下的可用性。满足适用 Metamodel 约束的正常多层结构 SHALL 通过 containment validation；层级查询按请求范围完整返回父子关系和各 Element 的深度。

### Section: Key Examples

多层结构的校验与查询 SHALL 保持一致。

#### 多层精化合法

模型使用正常多层 single-parent nesting 且满足全部可选 Metamodel constraints，containment validation SHALL 通过。`xirang arch outline --json` SHALL 按先序返回各 Element 的 `parent` 与 `depth`，由先序位置与 `parent` 确定子元素，不重复列出 `children`；`xirang arch outline --definitions --definition-depth <n>` 在 n 不小于最大深度时 SHALL 在相同层级上完整展开各层 Element 的 Definition，文本以缩进呈现嵌套树。
