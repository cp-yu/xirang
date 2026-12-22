# 自举时让 Agent 和 Reviewer 使用同一份 CLI 构建

在 `role-guidance-reachability` 的实施提交 `a55c1f408` 上，全局 `xirang -V` 与 `node bin/xirang.js -V` 都显示 `0.3.1`，但两组只读查询的结果不同：

- `record check role-guidance-reachability.md`：全局安装返回 `RECORD_METADATA_INVALID`，要求 `entity: confirmed-design-record` 并建议修复；仓库构建接受 `entity: decision-record`。按前者修复会把有效的 Decision Record 改成错误格式。
- `quality assign --help`：全局安装仍说明证据相对于 Change 的 Exchange，仓库构建要求相对于原始项目根。按前者登记、用后者打开，会重现交接失败。

本次委派特别交代 Reviewer 使用仓库构建。可考虑在息壤自身的开发指导中指明如何选择和核对本次要验证的 CLI；遇到受管制品格式冲突时，先核对命令来源与实际协议，再判断是否需要修复制品。版本号相同不足以证明协议一致。
