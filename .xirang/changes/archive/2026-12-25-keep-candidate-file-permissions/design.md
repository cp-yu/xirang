## Solution

删除 `src/core/candidate/promotion.ts` 中设为只读和改回可写的两个函数及全部调用。提升、失败恢复、中断恢复和清理只移动、删除文件，不改权限。涉及 Element `candidate`。这是实现层面的修正，其契约没有只读或权限方面的要求，不修改 Semantic Model。

去掉只读后，写入内容与确认版本的一致性仍由已有机制保证：

- Candidate 先移入 `.xirang/.candidate-promotion-<id>/`，往原路径写入不会改到它。
- 写入模型和历史的内容，来自复检时读入内存且摘要一致的快照。`candidate` 中“不可变的 Candidate 快照”指这份内容。
- 写后对移走的 Candidate 重新校验审阅摘要，不一致则回滚。

取舍：

- 不记录和恢复原权限。中断恢复需要持久化每个文件的权限，而只读本身没有实际保护作用。
- 不新增 Agent 提示词规则，依靠已有的摘要复核。
- 不为删除旧内容给目录补写权限。只读子目录和旧版残留少见，手动处理即可（用户选定）。

平台行为与限制：

- Linux（非 root）：Candidate 子目录只读时，移走的旧内容无法递归删除，后续 Candidate 写命令报 `EACCES`。旧版 CLI 中断留下的只读残留，在清理或移回时同样报 `EACCES`。处理办法是 `chmod -R u+w .xirang/.candidate-promotion-*` 后重试。
- Linux（非 root）：`.xirang/candidate/` 本身只读时无法移走，提升在写入模型前失败。这一行为与改动前相同。
- Windows 和 macOS 上的上述情形未验证。
- 成功提升后的模型文件是新写入的，权限取系统默认值。本次不改变。

## Acceptance Criteria

- 提升成功和失败两种情况下，经硬链接指向 Candidate 文件的路径保持原权限；失败时 Candidate 中收紧过的文件与目录权限不变。由 `test/commands/candidate-promote.test.ts` 的回归用例核实，该用例在 Windows 上跳过。
- 原有的提升、回滚和中断恢复用例继续通过。
- 构建、lint 和全量测试通过。
