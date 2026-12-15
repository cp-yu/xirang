---
entity: element-declaration
identity: deterministic-operations
kind: element
parent: cli
title: "Deterministic Operations"
definition: "Deterministic Operations 是 Realization 中提供可复现操作的 CLI 能力。它包含结构化查询、状态管理、程序化校验、验证证据持久化与原子状态转换，支持显式请求的差异和完整语义读取；静态工作指导由受管文件承载。它不替代用户意图裁决、Agent 语义判断或独立质量评估。"
---

## MODIFIED Sections

### Section: Sync 失败完整回滚

CLI SHALL 在交付的同次调用中对模型写入与正式归档移动共同处理失败。正式移动失败时撤回本次模型写入并保留活动 Change。此保证不包括进程终止后的恢复。放弃只封存 Change 和绑定 Record，保持正式模型。正式归档成功后，原始工作区本次 Exchange 的独立移动或容量统计失败只产生警告。

### Section: 持久化验证证据

Deterministic Operations SHALL 为委派建立本地上下文，核对工作区、实际提交与引用，按 Change 互斥、原子地保留实施基线与逐次委派的正式交付事实。查询区分形成缺口、任务进度、已交付文件和已导入记录。CLI 为 Agent 提供证据，不从评价或提交关系判定能否推进。

### Section: 通过 Show 与 List 呈现 Change 编译结果

Deterministic Operations SHALL 从当前 Semantic Model 与 Change 的四分区 Semantic Delta 编译顶层 `show` JSON、顶层 `list` JSON 与 `--long` 文本结果，SHALL NOT 将 Change Plan 或 change-local `specs/` 作为 Semantic Delta 来源。

- **获取 Change JSON**

  - 用户或 Agent 运行 `xirang show sample --json`
  - CLI 返回 `id`、`title`、`valid`、实体级 `summary`、以 entity kind 和稳定 identity 表达的 concise `entries` ；compiler 警告与错误进入 stderr

- **获取稳定 Change 列表 JSON**

  - 用户或 Agent 运行 `xirang list --json`
  - CLI 返回 `{ changes: [...] }` envelope，每项保留 `name`、task、last-modified、status 与 Quality 记录可用性，并增加 compiler-derived `title` 和 `deltaCount`

- **获取详细 Change 文本列表**

  - 用户运行 `xirang list --long`
  - 每个活动 Change 的文本结果包含 title、实体级 Delta 数量与 task status

- **列出 Change Delta 数量**

  - 用户或 Agent 请求包含 Delta 数量的 Change 列表
  - `deltaCount` 等于 compiler diff 的实体级 `summary.total`

- **Change 编译失败**

  - 四分区 Semantic Delta 无法形成有效 Expected Semantic Model
  - `show` 非零退出并向 stderr 返回结构化诊断，且消费者不得将返回的 `entries` 视为有效目标状态

- **忽略旧 Change 语义来源**

  - Change Plan 含有旧式 Delta 描述或 Change 目录含有 change-local `specs/`
  - Show 与 List 只使用四分区 Semantic Delta 和当前 Semantic Model 推导结果
