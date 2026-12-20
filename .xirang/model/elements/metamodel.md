---
entity: element-declaration
identity: metamodel
kind: element
parent: semantic-model
title: Metamodel
definition: Semantic Model 使用的可扩展语义记法。它声明用于表达 Hierarchical Elements 的 Element Kinds 与用于表达 Relationships 的 Relationship Kinds，并可为每种 Kind 定义其所有实例共享的语义。
---

## Contract

### Section: 声明模型记法

Metamodel SHALL 以稳定 identity 声明 Element Kinds 与 Relationship Kinds，并可规定各 Kind 的共享语义、契约策略、层级约束与关系端点约束。

- **验证模型实体**

  - Element 或 Relationship 引用一个 Kind
  - 该 Kind 在 Metamodel 中存在且实体满足其约束

### Section: 联合理解 Kind 变更

Metamodel Kind 的变化 SHALL 与使用该 Kind 的 Element Declarations 或 Relationships 联合验证。

- **修改 Kind 约束**

  - 一个 Kind 的共享约束发生变化
  - 目标模型中的全部相关实例按新约束重新验证

### Section: 使用规范 Kind 字段

Element Kind SHALL 声明 `identity` 与 `contract`，并可声明 `root`、`parents`、`children`。Relationship Kind SHALL 声明 `identity`，并可声明 `sourceKinds` 与 `targetKinds`。Kind 中上述以外的字段（包括早期版本的 `nodePresentation` 与 `presentation`）不参与语义，CLI 忽略且不报错。Kind 正文可表达其所有实例共享的语义。

- **声明受约束 Relationship Kind**

  - Relationship Kind 限制允许的 endpoint Kinds
  - Metamodel 以 `sourceKinds` 与 `targetKinds` 声明并由模型校验器执行约束

### Section: 默认开放 nesting

未声明的 Kind pair constraint 不构成隐式禁止；显式声明的 parent/child 约束 SHALL 由验证器执行。

- **未声明约束时通过**

  - parent kind 与 child kind 均存在且 Metamodel 未声明对应限制
  - containment SHALL 通过验证，不因深度或 kind pair 未列入固定表而失败
