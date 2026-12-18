---
entity: element-declaration
identity: hierarchical-elements
kind: element
parent: semantic-model
title: Hierarchical Elements
definition: |-
  从 Project Root 开始、按项目需要逐层精化的项目抽象结构。每个 Element 表达项目在某一抽象层级上可独立理解的语义单元，父 Element 表达较高层抽象，子 Element 对其进一步精化。
---

## MODIFIED Sections

### Section: 以父子层级精化语义

非空语义模型 SHALL 只有一个 Project Root；每个非根 Element SHALL 通过显式 parent identity 归属父 Element，子 Element SHALL 对父 Element 作进一步精化。

- **下钻项目抽象**

  - 用户从一个 Element 查看其 children
  - 每个 child 在更具体的抽象层级细化该 Element

- **唯一 Project Root 校验通过**
  - 模型包含一个标记为 root 的 project element 且其他 elements 均可追溯到该 root
  - root validation SHALL 通过

同一组兄弟 SHALL 按一个维度组织。依据部分是否值得独立理解或演进选择精化深度，明确各自的概念边界和对父级的贡献；父级可直接承担其余职责，多项精化可共同实现同一保证。
