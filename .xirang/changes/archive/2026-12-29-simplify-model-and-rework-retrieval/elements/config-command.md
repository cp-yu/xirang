---
identity: config-command
---

## MODIFIED Sections

### Section: 查询有效值

`xirang config project` 按[项目配置](element:project-config)的规则从当前磁盘内容取得有效值。完整查询包含适用的 `schema`、`proseLanguage`、`context`、`decomposition`、`modelMaintenance`、`correctionReview`、`optimizationReview`、`model`、`extensions`、`hooks`、`git` 和有明确归属的扩展配置。

重复使用 `--select <路径>` 可以一次选择多个字段。只返回所选数据，保留原有的嵌套结构，不附静态指导或拼装后的提示词。`context` 和 Hook 的原文、换行与特殊字符在解码后保持不变。

- 路径以点号分段。`--select hooks` 取得有效的内联映射。选择单个挂接点时，`hooks.` 后面是完整点名，包括其中的点号，如 `hooks.apply.self-review.before`。
- 何时读取扩展声明，按[字段归属规则](element:project-config)判断。查询扩展值不改变核心字段的选择规则。扩展路径首段须精确匹配完整的声明名；只写名称选择整个扩展，其余各段定位其中的字段。
- 无法唯一确定归属的扩展值在完整查询中略去，显式选择其路径则按非法选择处理。选择路径非法时以非零退出，诊断以结构化列表给出合法字段路径。
- 合法可选字段未配置且没有默认值时略去。没有任何字段可返回时，成功返回空映射。

完整查询包含 `hooks` 时，附一条 info，说明这里只含项目内联的追加内容，并指引 Agent 用 `xirang hooks --read <point>` 取得某个挂接点合并后的完整有效指导。
