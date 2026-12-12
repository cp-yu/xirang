---
entity: element-declaration
identity: candidate-commands
kind: element
parent: deterministic-operations
title: "Candidate Commands"
definition: "Candidate Commands 定义 `xirang candidate` 命令面的生命周期行为：`init` 创建隔离 workspace、`status` 只读报告状态、`validate` 确定性只读校验并生成 reviewDigest、`promote` 在 digest 门禁与历史保留下原子替换 formal source。"
---

## MODIFIED Sections

### Section: Candidate validation SHALL 确定性且只读

`xirang candidate validate` SHALL 只读校验 `candidate.yaml`、`build.md`、四分区的规范表示与完整语义闭包。Candidate 可没有来源快照，或仅有一份 `records/<原始文件名>`。来源身份只由快照原名表达，`candidate.yaml` 不含来源字段。按 Record 的文件名规则和精确大小写识别，按 UTF-8 原始字节解析，允许来源格式接受的换行。必须是合法 Build 上下文。将每个已确认结构对象和明确字段与 Candidate 比对，`removed: true` 必须不存在。对象缺失、字段不符、删除未落实均报告具体差异。

在 Windows、macOS、Linux 上 SHALL 通过 Node.js 路径组件定位，校验受管根、祖先与包含关系，读取前拒绝符号链接（含悬空符号链接）、非常规文件、嵌套目录、不合法文件名、多份来源和未允许的根文件。提升在恢复或写入前也须拒绝符号链接形式的 `.xirang`。此处的 no-symlink 规则不承诺拒绝具有多个硬链接的普通文件。有效结果的 SHA-256 `reviewDigest` 绑定 Candidate 内所有文件的相对路径与原始字节，包括元数据、`build.md`、四分区和存在的快照，不含 Formal 比较或差异输出。无效输入不交付可提升的 digest。

- **Valid Candidate 生成 review digest**

  - Candidate 具有一个 Project Root、合法 identity 与 containment、合法 kind policies、完整 required contracts、合法 Sections 与合法 semantic relations
  - Candidate 自有制品满足其 canonical encoding、newline、Unicode、ordering 与 frontmatter 规则；复制的 Record 满足其来源格式，所有文件遵守 path 与 no-symlink 规则
  - validation 默认 SHALL 只返回必要的 `reviewDigest`；--details SHALL 额外返回 deterministic inventory 与 formal comparison/diff。警告与错误 SHALL 写入 stderr，--json 时为结构化 JSON；无效 Candidate 非零退出且不得交付可用于提升的 digest
  - 对未变化 bytes 重复 validation SHALL 返回相同 digest

- **Non-canonical Candidate 被拒绝**

  - Candidate 自有制品违反 canonical representation rule
  - validation SHALL 返回包含 file、location、violated rule 与 expected representation 的 failure diagnostic
  - SHALL NOT 自动 format、reorder、normalize 或 rewrite Candidate

- **Validate 不修改文件**

  - validation 成功或失败
  - Candidate、formal model 与 history 下的 bytes SHALL 保持不变

- **来源绑定 review digest**
  - Windows 项目中，来源 `Design.md` 使用 CRLF，快照在 `records` 的直接子文件中保留同一名称和字节。改名或将 CRLF 改为 LF 后，即使内容仍有效也得到不同 digest。macOS 和 Linux 遵循相同规则。
- **拒绝多份或不安全的快照**
  - `records` 下同时出现 `a.md` 与 `b.md`，或 `a.md` 是指向外部的符号链接，校验失败，不读取链接目标，不允许提升。

- **快照结构与 Candidate 不一致**

  - 快照结构确认 Element D 的 parent 为 X，Candidate 中为 Y
  - validation 逐项报告字段差异并失败。

### Section: Candidate promotion SHALL 保留 history 并原子替换 formal source

Promotion 在替换正式模型前 SHALL 创建不可变 `.xirang/history/builds/<build-id>/` 条目，包含 `build.md`、存在时的原名快照 `records/<原始文件名>`、提升元数据和完整 previous model。以可恢复事务仅替换正式四分区。成功后，按快照的精确名称在互斥保护内比对并仅清理与已提升快照逐字节一致的活动 Build Record。缺失、不同或无法安全清理时报告实际状态，不删除其他版本。提升失败不清理来源。并发保护限 Xirang CLI 写操作，自动恢复要求事务受管目录未被外部替换为符号链接。

- **Promotion 成功**

  - digest 与 revalidation gates 通过
  - history SHALL 包含完整 previous formal source 与 project-relative promotion metadata
  - 正式模型的语义单元 SHALL 与 Candidate target 完全一致，删除 Candidate 中不存在的 stale formal 单元。
  - post-write formal validation SHALL 通过
  - 只有所有前置步骤成功后才 SHALL 删除 active Candidate

- **Backup 无法完成**

  - 无法将完整 previous formal source 写入 history
  - promotion SHALL 在替换 formal source 前失败
  - SHALL NOT 留下 partial successful history entry

- **Replacement 期间 promotion 失败**

  - staging、directory replacement 或 post-write validation 失败
  - transaction SHALL 恢复 previous formal model
  - SHALL 保留 active Candidate
  - SHALL 删除 incomplete transaction/history state

- **History 保留**

  - promotion 重复成功
  - 息壤 SHALL 保留全部 build history entries，直到用户删除
  - formal readers SHALL NOT 将 history 用作 runtime fallback semantic source

- **来源只进入 history**

  - 带确认记录来源的 Candidate 成功 promotion
  - history 下的 records 保留原名和精确字节，正式模型只有四个规范分区。

- **提升后清理一致的活动记录**

  - 活动 Build Record 与已提升快照字节完全一致
  - promotion 成功后删除该活动 Record。

- **活动记录在复制后变化**

  - 用户在复制后修订了活动 Build Record
  - promotion 成功但保留该 Record，并报告其与快照不同。

- **全部已审文件被删除**

  - Candidate 目录仍在，仅留下 `candidate.yaml`
  - 使用旧摘要请求提升时，同时报告 digest 不符与 Candidate 不完整，不写入正式模型或历史。
