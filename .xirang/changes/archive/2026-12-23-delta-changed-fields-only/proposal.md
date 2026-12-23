## Why

只改 Element 的 Section 时，编写指导说 frontmatter 只用于定位，校验却要求抄写 `definition`。Agent 按指导写出的 Delta 因此首次校验失败，要查回原文后重来。`enduring-model-authoring` 的四次 Propose 都因此返工，之后的会话中又出现四次，最近一次涉及 14 个 Element。抄来的内容并不参与结果，写错也能通过；真想修改声明却漏写 `operation` 时，修改会被静默丢弃。

修改声明时也要重写所有字段，抄入的旧值可能覆盖其间已更新的内容。

根源是写出的内容与要做的修改不一致。让 Delta 写什么就表示改什么，可以同时消除抄写、返工和静默丢失，规则也更少。

## Improvement Goals

### Delta 只写要改的内容

`operation` 说明对对象做什么：`ADDED` 新增整个对象，写完整内容；`MODIFIED` 只写要改的字段，`null` 表示删除字段；`REMOVED` 删除整个对象。只改 Section 时不写 `operation`，只写 `entity` 与 `identity`。编写指导、示例与校验要求一致。

**BREAKING**：

- 只改 Section 的单元写出 `kind`、`parent`、`definition` 等字段时，校验失败。须删去这些字段；要修改声明则加上 `operation: MODIFIED`。
- 修改 Kind 时，省略可选字段或说明正文不再表示删除，而是保持不变。要删除可选字段须写 `null`。说明正文不能通过 `MODIFIED` 清空。

### 写错字段名会报错

Delta 只接受 CLI 认识的字段，拼写错误不再被忽略。

**BREAKING**：Delta 中的 `title` 与自定义字段以前会被忽略，现在使校验失败，须删去。

### CLI 不再维护自定义字段

CLI 读取 Semantic Model 时仍忽略不认识的字段，但重写文件时不再保留。

**BREAKING**：归档重写某个 Element 或 Kind 的文件后，其中的自定义字段可能消失。需要长期保存的信息应存放在 Semantic Model 之外。本项目只有 `perspective` 的 `nodePresentation` 属于这种情况，CLI 已不使用它。

不包括：进一步简化 `operation` 的写法、Section 正文的局部修改，以及 Propose 其他环节的成本优化。

## Impact

- 编写和审阅 Delta 的 Agent 与用户：源文件只呈现实际修改，完整目标仍由 `xirang expected` 与编辑器审阅提供。
- CLI：`xirang check`、`xirang expected`、`xirang archive` 与 `xirang delta writeback`。
- Semantic Model：`semantic-delta-entry`、`semantic-delta`、`semantic-model`、`element-declaration`、`cli`、`check-command`、`change-sync`、`deterministic-operations`、`propose`、`propose-workflow`。
- 编写指导、校验报错所附的修复模板，以及 `docs/getting-started.md`、`docs/concepts.md` 的示例。
- 活动 Change `test-change-derived-view` 随本次实施更新为有效的 Change。已归档的 Change 不重新编译，不受影响。
