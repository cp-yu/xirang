---
entity: element-declaration
identity: relationships
kind: element
parent: semantic-model
title: Relationships
definition: Relationships 是 Elements 之间显式的、类型化的语义联系。每个 Relationship 连接 source Element 与 target Element，并使用由 Metamodel 声明的 Relationship Kind，表达 Elements 之间的协作、依赖或约束；它补充 Hierarchical Elements 无法表达的联系。
---

## MODIFIED Sections

### Section: 保持关系词汇精确
Relationship SHALL 使用 Metamodel 声明的 Relationship Kind；containment 派生语义（`belongs_to`、`refines`、`abstracts`）SHALL NOT 作为持久化 relationship edges。

- **持久化 containment 关系被拒绝**
  - 模型显式声明 `belongs_to`、`refines` 或 `abstracts` edge
  - validation SHALL 返回重复语义 error

### Section: 校验关系端点
Relationship endpoints SHALL 引用可解析 Elements，并遵守 Metamodel 可选 `sourceKinds` 与 `targetKinds`；未声明 endpoint constraint 时默认开放。

- **Endpoint 约束违规**
  - relationship endpoint kind 不满足显式 Metamodel constraint
  - validation SHALL 返回包含 relation 与 endpoint kinds 的 error
