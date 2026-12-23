---
entity: element-declaration
identity: semantic-delta
---

## MODIFIED Sections

### Section: 在 Entry 粒度表达 operation

Delta 中的 Metamodel 与 Element Declaration Entry SHALL 在 frontmatter 携带 `operation`；Element Contract 的 Section Entries SHALL 通过 `## ADDED Sections`、`## MODIFIED Sections` 与 `## REMOVED Sections` 分节获得操作类型；Relationship entries SHALL 各自携带 operation（仅 ADDED 或 REMOVED，endpoint/kind 变化以 REMOVED 旧 tuple 与 ADDED 新 tuple 表达）。

没有 `operation` 的 Element 单元表示 Element Declaration 不变，frontmatter 只用于定位所修改的 Section，SHALL 只写 `entity` 与 `identity`；出现其他字段时拒绝。

- **仅修改 Element Contract**
  - Delta 只改变一个 Element 的 Sections
  - frontmatter 只写 `entity` 与 `identity`，Element Declaration 保持不变

### Section: 支持 Element 单元内独立 Entries

一个 Element Delta 单元 SHALL 能独立表达 Declaration Entry 与零到多个 Section Entries；仅修改 Declaration 时正文 SHALL 为空。

- **同时修改声明和契约**
  - 一个 Element 的 parent 与多个 Sections 均需改变
  - 同一单元以 frontmatter 的 `operation: MODIFIED` 与 `parent` 表达声明修改，以 Sections 分节表达各 Section 的完整目标

### Section: 禁止冲突操作

同一 identity 在一个 Semantic Delta 中 SHALL NOT 出现冲突操作；`ADDED` identity 已存在、`MODIFIED`/`REMOVED` identity 不存在 SHALL 被验证拒绝。

- **检测标识前置条件**
  - `ADDED` identity 已存在于当前模型，或 `MODIFIED`/`REMOVED` identity 不存在
  - validation SHALL 返回包含 operation、identity 与 source location 的 error

- **同一 identity operation 冲突**
  - 同一 identity 出现多个不构成合法 structural replacement 的 operations
  - validation SHALL 返回 conflict error
  - MUST NOT 依赖 source order 选择 operation

### Section: 联合验证 Kind 目标

Metamodel Entry 以 Element Kinds 与 Relationship Kinds 的稳定 identity 识别对象；Kind 变化 SHALL 与 Expected Semantic Model 中的 Element Declarations 与 Relationships 联合理解。

- **修改 Kind 约束**
  - delta `MODIFIED` element kind 或 relationship kind
  - Expected Model 中全部 elements 与 relationships SHALL 重新验证

### Section: 统一操作类型

Semantic Delta 的操作类型 SHALL 只有 ADDED、MODIFIED 与 REMOVED，各操作写出的内容由 [Semantic Delta Entry](element:semantic-delta-entry) 规定。

### Section: Key Examples

#### 只改 Section 与漏写 operation

单元只写 `entity: element-declaration`、`identity: cli`，并在 `## MODIFIED Sections` 中给出一个 Section 的完整目标：Delta 有效，只有该 Section 变化。再写出 `definition` 而没有 `operation` 时，Delta 被拒绝；加上 `operation: MODIFIED` 后，`definition` 与该 Section 一并变化。

#### 改变 kind 使用 MODIFIED Declaration

- element 的 kind、Definition 或 parent 在相同稳定 identity 下发生变化
- delta SHALL 使用 `MODIFIED` Element Declaration 写出变化的字段
- 该 Element 的稳定 identity SHALL 保持不变

#### identity 变化使用 REMOVED + ADDED

- element 的稳定 identity 本身发生变化
- delta SHALL 使用 `REMOVED` old element 与一个完整 `ADDED` new element
- MUST NOT 使用 `MODIFIED` 改变 identity

#### 禁止 raw extend reconciliation

- skill 指导 delta authoring
- MUST NOT 将 raw LikeC4 `extend` 描述为 canonical operation
- SHALL 指引使用 identity-level 单元记法
