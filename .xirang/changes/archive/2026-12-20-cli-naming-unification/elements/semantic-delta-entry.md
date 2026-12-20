---
operation: MODIFIED
entity: element-declaration
identity: semantic-delta-entry
kind: element
parent: semantic-delta
title: Semantic Delta Entry
definition: Semantic Delta Entry 是 Semantic Delta 的组成单位。每个 Entry 由修改语、entity type 与 identity 构成：修改语确定应用方式，entity type 与 identity 共同确定作用对象；Entry 的 entity type 覆盖 Element Declaration、Section、Relationship、Element Kind 与 Relationship Kind。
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
  - identity SHALL 不存在于 current Semantic Model

- **修改 parent**
  - `MODIFIED element` 的 target parent 与 current Semantic Model 不同
  - Target SHALL 保持 stable element identity
  - validation SHALL 重新检查 containment 与 Metamodel constraints

### Section: 以实体粒度作用

Entry SHALL 作用于 Element Declaration、Section、Relationship、Element Kind 或 Relationship Kind；同一 entity type 与 identity 在一个 Delta 中 SHALL NOT 存在冲突操作。

- **检测冲突操作**

  - 同一实体在一个 Delta 中出现互相冲突的 Entries
  - CLI 拒绝该 Delta

### Section: 作用于 Element Contract 的 Entry 以 Section 为对象

Element Contract Entry SHALL 以 Section 为粒度，而不是整份 Contract。

- **修改 Contract 中一项语义**

  - Change 只改变一个 Section
  - Delta 只寻址该 Section 的 identity 与完整目标内容

操作与 identity 在输入层判定；新增、修改映射到完整目标 Section 后 SHALL 按 current Semantic Model 的正文规则校验，不重查未改动 Section。删除只声明 identity，无目标正文；完整目标的结构与引用校验不因此缩小。
