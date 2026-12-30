---
"xirang": patch
---

**BREAKING**：缺少项目配置（`.xirang/config.yaml` 和 `.xirang/config.yml` 都不存在）时，工作开始读取挂接点现在会失败并报告 `CONFIG_FILE_MISSING`，不再按默认配置继续。先从 Git 或备份恢复原配置；项目确实没有过配置时，运行 `xirang setup` 创建。没有把配置提交到 Git 的项目，新建工作树后需要先补上配置。`archive.before`、`archive.after` 和 `build.after` 不受影响。

缺少项目配置时，`xirang config project --read` 读取分解、动态维护或复审指导改为报告 `CONFIG_FILE_MISSING`，原先是 `CONFIG_REFERENCE_UNREADABLE`。
