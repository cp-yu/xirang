---
entity: element-declaration
identity: semantic-delta-entry
kind: element
parent: semantic-delta
title: Semantic Delta Entry
definition: |-
  Semantic Delta Entry 是 Semantic Delta 的组成单位。每个 Entry 由修改语、entity type 与 identity 构成：修改语确定应用方式，entity type 与 identity 共同确定作用对象；Entry 的 entity type 覆盖 Element Declaration、Section、Relationship、Element Kind、Relationship Kind 与 Authored View。
---

## MODIFIED Sections

### Section: 使用统一修改语

Semantic Delta Entry SHALL 使用 ADDED、MODIFIED 或 REMOVED；ADDED 与 MODIFIED SHALL 携带对应实体的完整目标内容，REMOVED SHALL 只声明 entity type 与 identity。

- **修改规范性实体**

  - 一个现有实体在目标状态中内容变化
  - MODIFIED Entry 直接声明其完整目标态而不叙述变化过程

- **新增 element**
  - delta 在 `ADDED` 中声明 element
  - payload SHALL 包含 stable identity、kind、parent、title、definition 与完整的框架目标属性
  - identity SHALL 不存在于 Formal Model

- **修改 parent**
  - `MODIFIED element` 的 target parent 与 Formal Model 不同
  - Target SHALL 保持 stable element identity
  - validation SHALL 重新检查 containment 与 Metamodel constraints

### Section: 省略的属性不得存在于目标态

ADDED 与 MODIFIED SHALL 给出完整的框架目标属性，省略的可选语义属性在目标中不存在。Element Declaration 与 Element Kind 中的[用户元数据](element:semantic-model) 不参与语义比较，不通过 Delta 增删改；仅改变用户键不构成有效 MODIFIED。REMOVED 仍只声明受作用对象的身份。
