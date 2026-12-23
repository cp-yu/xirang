## Solution

### 编译时合并 MODIFIED

规则由 `semantic-delta-entry` 的 Section「统一操作类型」统一规定，适用于 Element Declaration、Element Kind 与 Relationship Kind，不为各类对象另设规则。

编译 Delta 时，把 `MODIFIED` 写出的字段合并到当前 Semantic Model 中的同一对象，得到完整目标，再交给差异比较、校验、展示和交付。后续环节继续处理完整对象，不需要各自理解局部写法。合并后仍执行原有的类型、层级、引用与 Kind 约束校验。`null` 只能删除可选字段；`parent: null` 仍表示 Project Root。

`ADDED` 与 `REMOVED` 沿用现有的对象级操作和前置条件，新 Element 的 Section 仍写在 `## ADDED Sections` 下。

### 按已定义的字段核对

Delta 单元的 frontmatter 按实体类型现有的字段定义核对，出现其他字段即拒绝。Relationship Kind 已有这项检查（`DELTA_FIELD_UNSUPPORTED`），扩展到 Element Declaration 与 Element Kind。

没有 `operation` 的 Element 单元只允许 `entity` 与 `identity`。出现其他字段即拒绝，不与当前值比较。所定位的 Element 须存在于当前模型或由同一 Change 新增。

### 删除自定义字段的保留机制

`enduring-model-authoring` 曾决定重写单元时保留自定义字段。用户现已裁决 CLI 不维护这类字段。归档与写回中的保留逻辑及其专用测试一并删除，读取时仍忽略这些字段。写入前对原文件的并发修改复核不变。

### 写回

`xirang delta writeback` 按同一规则写出：只改 Section 时写 `entity` 与 `identity`；声明有变化时写 `operation: MODIFIED` 与变化的字段；新增时写完整内容。`cli` 的写回承诺与此一致，`neovim` 仍提交完整目标。按 `deterministic-operations` 的「保留 Contract 条目顺序」，写回时按原顺序比较重新编译的 Section，无法还原提交顺序时保留原文件并报错。

### 删去未落实的要求

`semantic-delta` 要求拒绝没有实际变化的 `MODIFIED`，但这项检查在 `20fcf173f` 中丢失，目前放行。这类内容不影响结果，字段名拼写错误又已由字段核对发现，因此删去这条要求，不恢复检查。

### 编写指导、修复模板与示例

`guidance/references/artifacts/semantic-delta.md` 的措辞与示例采用 Decision Record `delta-declaration-partial-fields.md` 的 `guidance-operation-rule-wording`、`guidance-section-only-wording` 与 `guidance-section-only-example`。该文件 Definition 中的“Complete target-state Semantic Delta entries”去掉“Complete”。

校验报错所附的 Element 修复模板与操作相符：`ADDED` 使用现有的新增示例，其他情况使用只改 Section 的示例。生成的模板继续按名称显式登记，安装的 `.xirang/references/` 由源文件重新生成。

`docs/getting-started.md` 与 `docs/concepts.md` 的只改 Section 示例删去抄写的声明字段。

### 更新活动 Change

实施前安装的 CLI 仍要求宿主 `definition`，本 Change 的 Delta 因此暂时抄写声明。新规则生效后删去这些字段，使本 Change 能够继续校验和归档。

`test-change-derived-view` 引用了已不存在的 `authored-views`、`view-composition` 与一条 Relationship，目前校验失败。更新时改用现有对象，保留它覆盖 Element、Element Kind、Relationship Kind 与 Relationship 差量的测试用途。

### 取舍

- 在每个修改字段上方各写一次 `operation`：YAML 不允许重复的键，部分解析器会静默只留最后一个，不采用。
- 出现字段即视为修改、不写 `operation`：无法发现为定位而抄入的旧内容，不采用。`null` 表示删除的约定沿用 JSON Merge Patch。
- 允许定位单元抄写与当前值相同的字段：可以兼容旧写法，但需要逐字段比较，还要处理声明与 Section 分写在两个文件的情况，不采用。

### 风险

- **旧 Kind 写法含义改变且不报错**：靠省略删除约束的 Delta 会保留原约束，由 `xirang expected` 的改动字段核对。当前活动 Change 没有修改 Kind。
- **自定义字段丢失**：重写文件时不提示。提案已说明影响，用户已接受。

本 Change 不改变路径解析，单元仍按自身声明的 `entity` 与 `identity` 定位，在 Windows、macOS 与 Linux 上结果相同。

## Acceptance Criteria

**只写要改的内容**

- 只写 `entity`、`identity` 与 Section 操作的单元一次通过 `xirang check`，交付后 Element 的声明不变。
- 三类对象的 `MODIFIED` 只改变写出的字段。`null` 删除可选字段，`[]` 保留为空列表，二者在期望模型和交付结果中可以区分。必填字段为空或 `null` 时报错。
- `ADDED` 与 `REMOVED` Element 的现有行为不变。新增 Project Root 时，省略 `parent` 与写 `parent: null` 得到相同的完整目标；新增非根 Element 仍需指定父级。
- 校验、预览、交付与写回对同一 Delta 得出一致的目标。写回后重新编译的结果与提交内容一致。

**写错会报错**

- 有 `operation` 的单元出现不认识的字段，或没有 `operation` 的 Element 单元写出声明字段时，校验与交付均拒绝，不应用其中的有效部分。诊断指出对象、字段、位置和改法，所附模板与操作相符。

**自定义字段**

- 当前模型含自定义字段时仍能读取、查询和校验；重写该单元后框架内容正确；没有被重写的文件不变。代码中不再有保留自定义字段的路径。

**整体**

- 编写指导、修复模板与文档中的示例替换占位内容后可通过实际校验，Claude Code、Codex、OpenCode 与 Pi 读取的指导与源文件一致。
- 本 Change 与 `test-change-derived-view` 在新规则下均通过 `xirang check`。
- 用两个只改 Section 的案例各运行一次 Propose，首次校验不因宿主声明失败，声明保持不变。保存输入、模型与设置、首次校验输出和 Delta。样本太小，只说明这两例的结果，不据此宣称通过率的提升幅度。
