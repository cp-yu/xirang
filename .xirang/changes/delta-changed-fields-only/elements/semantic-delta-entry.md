---
entity: element-declaration
identity: semantic-delta-entry
---

## MODIFIED Sections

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

## REMOVED Sections

### Section: 省略的属性不得存在于目标态
