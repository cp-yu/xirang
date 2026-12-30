---
identity: config-command
---

## MODIFIED Sections

### Section: 读取指导文件

`xirang config project --read <字段>` 一次只读一项，单独使用，不与 `--select` 或 `--json` 合用。只支持 `decomposition`、`modelMaintenance`、`correctionReview`、`optimizationReview` 和 `git.commitGuide`，其他参数值以非零退出并列出支持的字段。

对这些字段，`--select` 只查询路径，不要求所指文件可读。`--read` 读到文件时，先标明来源字段和路径，再给出全文，以 0 退出。

- [项目配置缺失](element:project-config)时，读取分解、动态维护或任一复审指导以非零退出，报告 `CONFIG_FILE_MISSING`，要求 Agent 告知用户、停止依赖该项指导的工作，不改读默认文件。
- 分解、动态维护或任一复审指导的文件不存在或不可读时，以非零退出，指明路径和来源字段，要求 Agent 告知用户、停止依赖该项指导的工作，不改用其他指导。若填写的值不含路径分隔符，另提示这里要填文件路径而非方法名。未配置该字段且默认文件缺失时，提示运行 `xirang update` 恢复。
- 查询或读取复审指导时，[不兼容的复审字段](element:project-config)引起的诊断关联到对应的现行字段。存在对应的不兼容输入时，读取该项指导失败，不输出默认文件正文。不兼容的名称也不能用作选择或读取参数。
- `git.commitGuide` 未配置或项目配置缺失时，不输出内容，以 0 退出。文件不存在或不可读时，只发出警告，stdout 为空，仍以 0 退出。
