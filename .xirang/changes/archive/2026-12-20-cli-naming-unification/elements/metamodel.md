---
entity: element-declaration
identity: metamodel
kind: element
parent: semantic-model
title: Metamodel
definition: Semantic Model 使用的可扩展语义记法。它声明用于表达 Hierarchical Elements 的 Element Kinds 与用于表达 Relationships 的 Relationship Kinds，并可为每种 Kind 定义其所有实例共享的语义。
---

## MODIFIED Sections

### Section: 使用规范 Kind 字段

Element Kind SHALL 声明 `identity` 与 `contract`，并可声明 `root`、`parents`、`children`。Relationship Kind SHALL 声明 `identity`，并可声明 `sourceKinds` 与 `targetKinds`。Kind 中上述以外的字段（包括早期版本的 `nodePresentation` 与 `presentation`）不参与语义，CLI 忽略且不报错。Kind 正文可表达其所有实例共享的语义。

- **声明受约束 Relationship Kind**

  - Relationship Kind 限制允许的 endpoint Kinds
  - Metamodel 以 `sourceKinds` 与 `targetKinds` 声明并由模型校验器执行约束
