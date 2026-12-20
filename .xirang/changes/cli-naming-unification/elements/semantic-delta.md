---
entity: element-declaration
identity: semantic-delta
kind: element
parent: change
title: Semantic Delta
definition: Semantic Delta 是 Change 中相对于当前 Semantic Model 表达本次演进所引起模型变化的条目集合。它与当前模型共同唯一确定 Expected Semantic Model，区别于对本次实施的安排。
---

## MODIFIED Sections

### Section: 唯一确定目标模型

Semantic Delta SHALL 由一组 Semantic Delta Entries 构成，并与当前 Semantic Model 共同唯一确定 Expected Semantic Model。

- **应用完整 Delta**
  - 同一 Change 的全部 Entries 一并应用
  - 结果是唯一的 Expected Semantic Model

已初始化工作区没有语义内容时，首个 Change SHALL 以有效的空实体集作为运算基准。全部 Entries 的应用结果仍须满足完整模型的规则。

目标模型 SHALL 表达演进后持续成立的项目要求。已有承诺满足要求时无需条目。没有模型变化时集合为空，目标即当前模型；空差量的完成标记不属于 Entries。分区按实际变化使用，仅有关系变化时不制造 Element 差量。

### Section: 与 Model 同构存储

Semantic Delta SHALL 持久化于 `.xirang/changes/<change>/` 的四个模型分区，并在 Model 单元字段基础上为每个 Entry 携带 operation。

- **加载 Change Delta**
  - CLI 读取一个活动 Change
  - CLI 从三分区联合加载全部 Entries 而不从 Plan 推断缺失语义

- **创建结构 delta**
  - change 修改 Metamodel、elements、containment 或 semantic relationships
  - SHALL 在 `.xirang/changes/<name>/` 对应分区（`metamodel/`、`elements/` Declaration Entry、`relationships/`）写入 delta 单元
  - 使用与 Model 同构的单元记法并携带 operation 字段

- **结构模块与 Contract 同属一个 delta**
  - change 同时修改结构与 Element Contracts
  - Metamodel、Element Declaration 与 Relationship operations SHALL 写入对应分区单元
  - Section operations SHALL 写入对应 change-local `elements/` 单元正文
  - 系统 SHALL 共同 materialize 一个 Target Semantic Model

### Section: 不污染目标状态

Delta operation 与变更历史 SHALL 只属于 Change，SHALL NOT 成为 Expected Semantic Model 或同步后 Semantic Model 的组成。

- **同步 Delta**
  - Semantic Delta 成功应用到 current Semantic Model
  - 结果只保留目标语义内容而不保留修改语

### Section: 在 Entry 粒度表达 operation

Delta 中的 Metamodel 与 Element Declaration Entry SHALL 在 frontmatter 携带 `operation`；Element Contract 的 Section Entries SHALL 通过 `## ADDED Sections`、`## MODIFIED Sections` 与 `## REMOVED Sections` 分节获得修改语；Relationship entries SHALL 各自携带 operation（仅 ADDED 或 REMOVED，endpoint/kind 变化以 REMOVED 旧 tuple 与 ADDED 新 tuple 表达）。

- **仅修改 Element Contract**
  - Delta 只改变一个 Element 的 Sections
  - Element frontmatter 只用于定位且不声明 Declaration operation

### Section: 禁止冲突操作

同一 identity 在一个 Semantic Delta 中 SHALL NOT 出现冲突操作；`ADDED` identity 已存在、`MODIFIED`/`REMOVED` identity 不存在、声明 MODIFIED 无有效变化 SHALL 被验证拒绝。

- **检测身份前置条件**
  - `ADDED` identity 已存在于当前模型，或 `MODIFIED`/`REMOVED` identity 不存在
  - validation SHALL 返回包含 operation、identity 与 source location 的 error

- **声明 MODIFIED 无有效变化**
  - `MODIFIED` payload 与当前模型聚合相同
  - validation SHALL 返回 operation reconciliation error

- **Operation identity precondition**
  - `ADDED` identity 已存在，或 `MODIFIED`/`REMOVED` identity 不存在
  - SHALL 返回包含 operation、identity 与 source location 的 error

- **Declared MODIFIED 无 effective change**
  - `MODIFIED` payload 与 current Semantic Model aggregate 相同
  - validation SHALL 返回 operation reconciliation error

- **同一 identity operation 冲突**
  - 同一 identity 出现多个不构成合法 structural replacement 的 operations
  - validation SHALL 返回 conflict error
  - MUST NOT 依赖 source order 选择 operation
