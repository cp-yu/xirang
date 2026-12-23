---
entity: element-declaration
identity: semantic-delta-entry
kind: element
parent: semantic-delta
definition: Semantic Delta Entry 是 Semantic Delta 的组成单位。每个 Entry 由 operation、entity type 和 identity 构成。operation 指定操作类型，entity type 和 identity 共同确定作用对象。可操作的对象包括 Element Declaration、Section、Relationship、Element Kind 和 Relationship Kind。
---

## Contract

### Section: 以实体粒度作用

Entry SHALL 作用于 Element Declaration、Section、Relationship、Element Kind 或 Relationship Kind；同一 entity type 与 identity 在一个 Delta 中 SHALL NOT 存在冲突操作。

- **检测冲突操作**

  - 同一实体在一个 Delta 中出现互相冲突的 Entries
  - CLI 拒绝该 Delta

### Section: 限制 Relationship 操作

Relationship Entry SHALL 只使用 ADDED 或 REMOVED，因为其有向 source-kind-target 全部内容就是 identity。

- **改变 Relationship**

  - 目标状态需要不同的 Relationship 三元组
  - Delta 移除旧三元组并新增新三元组

### Section: 保持 Relationship 三元组唯一

Relationship identity SHALL 为 `(source elementId, relationship kind, target elementId)`，同一 tuple SHALL 最多存在一条 relationship；endpoint 或 kind 变化 SHALL 使用 `REMOVED + ADDED`。

- **重复三元组被拒绝**

  - 同一 `{source, kind, target}` 在一个 Delta 中重复
  - validation SHALL 拒绝该重复并保持旧三元组不变

### Section: 作用于 Element Contract 的 Entry 以 Section 为对象

Element Contract Entry SHALL 以 Section 为粒度，而不是整份 Contract。

- **修改 Contract 中一项语义**

  - Change 只改变一个 Section
  - Delta 只寻址该 Section 的 identity 与完整目标内容

操作与 identity 在输入层判定；新增、修改映射到完整目标 Section 后 SHALL 按 current Semantic Model 的正文规则校验，不重查未改动 Section。删除只声明 identity，无目标正文；完整目标的结构与引用校验不因此缩小。

### Section: 统一操作类型

Entry 以 entity type 与 identity 定位对象，operation SHALL 为 ADDED、MODIFIED 或 REMOVED，并决定写出的内容：

- **ADDED** 新增整个对象，目标内容必须完整。新增 Project Root 时，`parent` 的默认值遵循 [Element Declaration](element:element-declaration) 的层级规则。省略的可选字段在目标中不存在。
- **MODIFIED** 修改已有对象。Section 给出完整目标正文；其他对象只给出要修改的字段，未写出的字段与说明正文保持当前值。值为 `null` 表示删除该字段，必填字段不得删除或为空。Element 的 `parent: null` 表示 Project Root。
- **REMOVED** 删除整个对象，只声明 entity type 与 identity。

改变 identity SHALL 使用 REMOVED 与 ADDED。Entry 只能包含该实体类型已定义的字段，出现其他字段时 SHALL 拒绝整个 Entry。

### Section: Key Examples

#### 只修改写出的字段

当前 `cli` 的 `kind` 为 `capability`，`parent` 为 `tools`。Delta 为：

```yaml
entity: element-declaration
identity: cli
operation: MODIFIED
definition: CLI 是用户查询模型和操作 Change 的命令行界面。
```

目标中只有 `definition` 变化。把 `definition` 误写为 `defintion` 时，Delta 被拒绝；同时正确写出 `parent` 时仍被拒绝，不单独应用 `parent`。

#### 删除字段与空列表

当前 Element Kind `service` 的 `parents` 为 `[system]`。MODIFIED 写 `parents: null` 时删除该字段，父级 Kind 不受限制；写 `parents: []` 时不允许任何父级 Kind；不写 `parents` 时仍为 `[system]`。对 Element 写 `definition: null` 时被拒绝。

#### 新增 Element

`ADDED` 声明的 identity 在当前 Semantic Model 中不存在，目标声明包含稳定的 identity、kind、parent 与 definition。新增 Project Root 时，省略 `parent` 与写 `parent: null` 得到同一目标。新增非根 Element 时省略 `parent`，或新增第二个 Project Root，校验均失败。

#### 修改 parent

- MODIFIED 只写出新的 `parent`
- 目标 SHALL 保持该 Element 的 identity、kind 与 definition
- 校验 SHALL 重新检查层级与 Metamodel 约束
