---
entity: element-declaration
identity: expected-command
kind: element
parent: deterministic-operations
title: Expected Command
definition: Expected Command 定义 `xirang expected` 对活动 Change 的 Expected Semantic Model 的只读投影：默认只输出改动索引，按显式 identity 或显式 `--all` 输出期望状态内容，并以相对当前模型的 diff 呈现改动部分；它不写入项目文件、不修改模型或 Change、不持久化投影，也不替代 `validate --change` 的校验与预览。
---

## MODIFIED Sections

### Section: 编译 Change 后投影目标

`xirang expected <change> [identities...] [--all] [--json]` SHALL 以 `validate --change` 使用的同一 Change compiler，对照当前正式模型编译指定的活动 Change，再基于得到的 Expected Semantic Model 输出投影；命令只读：不写入项目文件，不修改正式模型或 Change，也不持久化投影。正式模型已初始化但没有语义内容时以有效空基准编译，与正式模型已有语义内容时走同一路径。

Change 无效（Delta 记法、operation、identity 冲突或目标模型校验错误）或正式模型损坏时，SHALL 只在 stderr 输出诊断并以非零退出，stdout 不输出任何期望内容或索引。指定的 Change 不存在或不是活动 Change 时同样非零退出，并给出诊断与可用 Change。

- **空基准的首个 Change**
  - 已 setup、正式模型没有语义内容，活动 Change 含根 Kind 与唯一根
  - 命令输出该 Change 的索引；按 identity 读取时给出期望内容，全部操作为 ADDED

- **无效 Change**
  - Delta 中同一 identity 同时 ADDED 与 REMOVED
  - stderr 报告冲突，退出码非零，stdout 为空
