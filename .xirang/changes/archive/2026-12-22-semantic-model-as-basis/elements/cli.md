---
entity: element-declaration
identity: cli
kind: element
parent: interaction-surfaces
definition: CLI 是息壤的配置与确定性操作界面。它建立和维护息壤工作区、项目配置与所选 Agent 工具集成，提供模型与 Change 查询、状态管理、程序化校验、验证证据持久化及原子状态转换，并投影供 Agent 按需读取的工作指导、模板与 references。它负责可复现的操作和明确的结果与诊断，不替代用户授权或 Agent 的语义判断。
---

## MODIFIED Sections

### Section: 写回 Neovim 的目标模型微调

CLI 将 Neovim 提交的完整 Expected Semantic Model 文件文本转换为对应 Change 的语义差量。只应用 Element Declaration 的 `definition` 与其 Contract 中 Section 的变化。忽略其他声明字段和其他实体的编辑，在结构化结果中逐项列出。保留同一源文件中未受支持编辑影响的既有条目，不得用投影原文直接覆盖 Delta 文件，也不得修改当前 Semantic Model。

写回前，CLI 根据候选 Delta 完整编译并校验 Change。只有校验通过后，才可原子替换对应的 Delta 源文件。输入、解析、语义校验或写入失败时，原 Delta 文件保持不变，并返回结构化诊断。写回不执行并发版本冲突检查；多个成功写入以最后一次写入的受支持目标内容为准。

- 只修改 `definition` 时，写入完整的 `MODIFIED` 声明，`identity`、`kind`、`parent` 等字段仍以原目标为准。
- 同名 Section 的正文或示例改变（包括部分删除）时写入 `MODIFIED`。新增或删除整个 Section 时，分别写入 `ADDED` 或 `REMOVED`。改名表示为移除旧标题并新增完整的新 Section。
- 同时修改支持和不支持的内容时，只应用前者并逐项报告后者。不涉及受支持的语义变化时，不改写文件，仍报告忽略项，返回 `changed: false`。
- 候选无法形成完整有效的目标模型或替换中断时，原文件逐字节不变，不留下可解析为活动差量的部分内容。

CLI 将源文件标识解析到指定 Change 目录下的受控源文件。Windows、macOS 和 Linux 上的路径分隔符差异不影响目录包含关系的判定及文件定位结果。

写回成功以 0 退出。JSON 成功时 `data` 为 `{change, source, changed, ignored}`：`changed` 表示本次是否实际改写 Delta 源文件，`ignored` 为 `{scope, name, reason}` 列表，`scope` 取 `field`（被忽略的 Declaration 字段）或 `source`（整个非 Element 源文件的编辑），无忽略项时为空列表。默认文本在没有忽略项时静默，有忽略项时逐条列出。失败非零退出并通过相应模式交付诊断，原有原子写入及无效输入保护保持。
