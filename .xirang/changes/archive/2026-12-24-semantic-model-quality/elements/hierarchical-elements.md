---
entity: element-declaration
identity: hierarchical-elements
---

## ADDED Sections

### Section: 概念与规则的归属

概念与规则 SHALL 写在需要它的读者能够找到的位置。Element 可以通过总览中的 Definition 找到，也可以被直接引用；Section 只能通过它所在的 Element 找到。

- 一个概念有自己的含义和边界，并且需要被单独找到或使用时，成为独立的 Element。
- 其他情况下，写进 Definition 能涵盖其全部适用对象的最具体的 Element 的 Contract。
- 没有这样的 Element，说明某个 Definition 已经过时，或者缺少一个抽象，先解决这个问题。

## MODIFIED Sections

### Section: 以父子层级精化语义

非空语义模型 SHALL 只有一个 Project Root；每个非根 Element SHALL 通过显式 parent identity 归属父 Element，子 Element SHALL 对父 Element 作进一步精化。

- **下钻项目抽象**

  - 用户从一个 Element 查看其 children
  - 每个 child 在更具体的抽象层级细化该 Element

- **唯一 Project Root 校验通过**
  - 模型包含一个标记为 root 的 project element 且其他 elements 均可追溯到该 root
  - root validation SHALL 通过

同一组兄弟 SHALL 按一个维度组织，明确各自的概念边界和对父级的贡献。是否继续精化，按「概念与规则的归属」判断；父级可直接承担其余职责，多项精化可共同实现同一保证。
