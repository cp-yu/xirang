---
entity: element-declaration
identity: semantic-delta
kind: element
parent: change
title: Semantic Delta
definition: Semantic Delta 是 Change 中相对于当前 Semantic Model 表达本次演进所引起模型变化的条目集合。它与当前模型共同唯一确定 Expected Semantic Model，区别于对本次实施的安排。
---

## ADDED Sections

### Section: 统一操作类型

Semantic Delta 的操作类型 SHALL 只有 ADDED、MODIFIED 与 REMOVED；ADDED 与 MODIFIED 携带对应实体的完整目标内容，REMOVED 只声明需要移除实体的 identity。

- **修改现有实体**
  - 一个现有实体在目标状态中内容变化
  - MODIFIED Entry 直接声明其完整目标态而不叙述变化过程

- **改变 kind 使用 MODIFIED Declaration**
  - element 的 kind、Definition、title 或 parent 在相同稳定 identity 下发生变化
  - delta SHALL 使用携带完整目标态的 `MODIFIED` Element Declaration
  - 该 Element 的稳定 identity SHALL 保持不变

- **identity 变化使用 REMOVED + ADDED**
  - element 的稳定 identity 本身发生变化
  - delta SHALL 使用 `REMOVED` old element 与一个完整 `ADDED` new element
  - MUST NOT 使用 `MODIFIED` 改变 identity

- **禁止 raw extend reconciliation**
  - skill 指导 delta authoring
  - MUST NOT 将 raw LikeC4 `extend` 描述为 canonical operation
  - SHALL 指引使用 identity-level 单元记法

## MODIFIED Sections

### Section: 不污染目标状态

Delta operation 与变更历史 SHALL 只属于 Change，SHALL NOT 成为 Expected Semantic Model 或同步后 Semantic Model 的组成。

- **同步 Delta**
  - Semantic Delta 成功应用到 current Semantic Model
  - 结果只保留目标语义内容而不保留操作类型

### Section: 在 Entry 粒度表达 operation

Delta 中的 Metamodel 与 Element Declaration Entry SHALL 在 frontmatter 携带 `operation`；Element Contract 的 Section Entries SHALL 通过 `## ADDED Sections`、`## MODIFIED Sections` 与 `## REMOVED Sections` 分节获得操作类型；Relationship entries SHALL 各自携带 operation（仅 ADDED 或 REMOVED，endpoint/kind 变化以 REMOVED 旧 tuple 与 ADDED 新 tuple 表达）。

- **仅修改 Element Contract**
  - Delta 只改变一个 Element 的 Sections
  - Element frontmatter 只用于定位且不声明 Declaration operation

### Section: 禁止冲突操作

同一 identity 在一个 Semantic Delta 中 SHALL NOT 出现冲突操作；`ADDED` identity 已存在、`MODIFIED`/`REMOVED` identity 不存在、声明 MODIFIED 无有效变化 SHALL 被验证拒绝。

- **检测标识前置条件**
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

## REMOVED Sections

### Section: 使用统一修改语
