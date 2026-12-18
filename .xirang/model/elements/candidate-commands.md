---
entity: element-declaration
identity: candidate-commands
kind: capability-specification
parent: deterministic-operations
title: Candidate Commands
definition: Candidate Commands 定义 `xirang candidate` 命令面的生命周期行为：`init` 创建隔离 workspace、`status` 只读报告状态、`validate` 确定性只读校验并生成 reviewDigest、`promote` 在 digest 门禁与历史保留下原子替换 formal source。
---

## Specification

### Section: Scope and Non-goals

Candidate 命令 SHALL 管理隔离的 Build 起点、状态、只读校验和经确认摘要约束的原子提升，历史和确认来源不充当正式模型。

### Section: Business Logic

`xirang candidate init` SHALL 根据一个明确的起点创建唯一 active `.xirang/candidate/` workspace：current formal model、clean skeleton 或用户指定路径。

clean 只建立 `candidate.yaml`、`build.md` 和四个空分区，不预写语义对象或推断业务。current 按逻辑分区复制已有源字节和身份，允许空目录缺失；元数据只保存规范的项目相对路径。

candidate status SHALL 只读报告 active workspace 是否存在，存在时给出 starting point、`completeness`（`complete` 或 `incomplete`，后者列出缺失的必需文件或目录，例如缺少 `candidate.yaml`）、各分区文件数 `counts` 与 `validation: "not-run"`——状态查询不代替校验，不表示 Candidate 有效或可提升。--details SHALL 另列分区文件清单、history count 与 disk usage；默认不输出逐文件清单或重复的继续、重启指导。不存在 Candidate 时 SHALL 成功返回不存在状态，不以空 stdout 代替查询结果。查询不修改 Candidate、formal source 或 history。

`xirang candidate validate` SHALL 只读校验 `candidate.yaml`、`build.md`、四分区的规范表示与完整语义闭包。Candidate 可没有来源快照，或仅有一份 `records/<原始文件名>`。来源身份只由快照原名表达，`candidate.yaml` 不含来源字段。按 Record 的文件名规则和精确大小写识别，按 UTF-8 原始字节解析，允许来源格式接受的换行。必须是合法 Build 上下文。将每个已确认结构对象和明确字段与 Candidate 比对，`removed: true` 必须不存在。对象缺失、字段不符、删除未落实均报告具体差异。

在 Windows、macOS、Linux 上 SHALL 通过 Node.js 路径组件定位，校验受管根、祖先与包含关系，读取前拒绝符号链接（含悬空符号链接）、非常规文件、嵌套目录、不合法文件名、多份来源和未允许的根文件。提升在恢复或写入前也须拒绝符号链接形式的 `.xirang`。此处的 no-symlink 规则不承诺拒绝具有多个硬链接的普通文件。有效结果的 SHA-256 `reviewDigest` 绑定 Candidate 内所有文件的相对路径与原始字节，包括元数据、`build.md`、四分区和存在的快照，不含 Formal 比较或差异输出。无效输入不交付可提升的 digest。

校验是检查类命令：有效时默认文本为 `valid` 与带标签的 `reviewDigest <digest>` 两行，JSON 的 `data` 为 `{valid: true, reviewDigest}`；`--details` 另交付确定性 inventory 和 Formal 比较及差异或明确的不可用原因。无效时非零退出，`data` 为 `{valid: false, counts: {candidate, formal}}`，按来源给出错误数，不交付 digest。由同一根因引出的错误只报根因：没有活动 Candidate 时只报 `NO_ACTIVE_CANDIDATE` 并建议 `xirang candidate init`，不再逐项报告缺失的元数据文件。诊断独立归入 `diagnostics`。

`xirang candidate promote --digest <reviewDigest>` SHALL 创建 immutable Candidate snapshot、重新执行 validation，并且只有 supplied digest 与新计算 digest 完全一致时才允许 promotion。

Promotion 在替换正式模型前 SHALL 创建不可变 `.xirang/history/builds/<build-id>/` 条目，包含 `build.md`、存在时的原名快照 `records/<原始文件名>`、提升元数据和完整 previous model。以可恢复事务仅替换正式四分区。成功后，按快照的精确名称在互斥保护内比对并仅清理与已提升快照逐字节一致的活动 Build Record。缺失、不同或无法安全清理时报告实际状态，不删除其他版本。提升失败不清理来源。并发保护限 Xirang CLI 写操作，自动恢复要求事务受管目录未被外部替换为符号链接。

完成写入后验证正式模型与目标完整一致，不保留目标外的旧单元；通过后才删除活动 Candidate，交付 historyPath 和适用的来源清理状态。历史保留至用户删除。

### Section: Edge Cases and Exception Handling

已有活动 Candidate 时 SHALL 拒绝覆盖，状态提供继续或显式重启依据。校验不自动格式化、排序或重写；违反规范表示时报告来源、可靠位置、规则和期望表示。无效输入非零退出。提升重验失败或摘要不符均在正式写入前拒绝，同时可知的缺损和摘要不符均报告。备份失败不替换；暂存、替换或写后校验失败恢复原模型，保留活动 Candidate，清理不完整事务和历史。不使用历史替代运行时正式源。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 初始化 clean Candidate

- command 使用 clean starting point
- 创建 candidate.yaml、build.md，以及 metamodel、elements、relationships、views 四个空分区。不预写任何 Kind、根 Element、占位定义、契约或其他语义对象
- 不推断业务 Elements 或 Contracts，不修改 .xirang/model/

#### Acceptance Case: 初始化 current Candidate

- command 使用 current model starting point
- SHALL 按四个逻辑分区从当前模型初始化，已有语义单元完整复制到 Candidate，不以缺少空分区目录为由拒绝
- SHALL 保留 source bytes 和稳定 identities

#### Acceptance Case: Active Candidate 已存在

- `.xirang/candidate/` 已存在
- initialization SHALL 失败且不得覆盖该 workspace
- status SHALL 提供 resume 或显式 restart 指引

#### Acceptance Case: Windows Candidate path

- initialization 在 Windows 上运行
- filesystem paths SHALL 使用 Node.js path APIs 构建
- `candidate.yaml` SHALL 只保存 canonical project-relative path representation

#### Acceptance Case: 从空白编写第一个根

- 初始化不替用户决定项目语义；Candidate 可继续编写。
- 用户选用 identity `usbipd-auto`、`parent: null`，自行声明合法根 Kind 并补齐模型。完整校验通过后可依既有确认门禁提升，不需要先删除或覆盖 `project.root`。

#### Acceptance Case: Valid Candidate 生成 review digest

- Candidate 具有一个 Project Root、合法 identity 与 containment、合法 kind policies、完整 required contracts、合法 Sections 与合法 semantic relations
- Candidate 自有制品满足其 canonical encoding、newline、Unicode、ordering 与 frontmatter 规则；复制的 Record 满足其来源格式，所有文件遵守 path 与 no-symlink 规则
- validation 默认 SHALL 返回 `valid` 与必要的 `reviewDigest`；--details SHALL 额外返回 deterministic inventory 与 formal comparison/diff。警告与错误默认写入 stderr，--json 时进入 `diagnostics`；无效 Candidate 非零退出且不得交付可用于提升的 digest
- 对未变化 bytes 重复 validation SHALL 返回相同 digest

#### Acceptance Case: Non-canonical Candidate 被拒绝

- Candidate 自有制品违反 canonical representation rule
- validation SHALL 返回包含 file、location、violated rule 与 expected representation 的 failure diagnostic
- SHALL NOT 自动 format、reorder、normalize 或 rewrite Candidate

#### Acceptance Case: Validate 不修改文件

- validation 成功或失败
- Candidate、formal model 与 history 下的 bytes SHALL 保持不变

#### Acceptance Case: 来源绑定 review digest

- Windows 项目中，来源 `Design.md` 使用 CRLF，快照在 `records` 的直接子文件中保留同一名称和字节。改名或将 CRLF 改为 LF 后，即使内容仍有效也得到不同 digest。macOS 和 Linux 遵循相同规则。

#### Acceptance Case: 拒绝多份或不安全的快照

- `records` 下同时出现 `a.md` 与 `b.md`，或 `a.md` 是指向外部的符号链接，校验失败，不读取链接目标，不允许提升。

#### Acceptance Case: 快照结构与 Candidate 不一致

- 快照结构确认 Element D 的 parent 为 X，Candidate 中为 Y
- validation 逐项报告字段差异并失败。

#### Acceptance Case: Digest 仍然有效

- supplied digest 与 valid Candidate snapshot 匹配
- promotion SHALL 准备完整 formal target
- SHALL 仅通过 atomic promotion transaction 继续

#### Acceptance Case: 用户确认后 Candidate 发生变化

- `build.md`、已确认设计来源快照或任一 Candidate 单元字节在 user confirmation 后发生变化
- promotion SHALL 以 digest mismatch 失败
- current formal source 与 active Candidate SHALL 保持不变

#### Acceptance Case: Revalidation 失败

- Candidate 在 promotion 时不再通过 validation
- promotion SHALL 在 formal writes 前失败
- active Candidate SHALL 保留以便修复

#### Acceptance Case: Promotion 成功

- digest 与 revalidation gates 通过
- history SHALL 包含完整 previous formal source 与 project-relative promotion metadata
- 正式模型的语义单元 SHALL 与 Candidate target 完全一致，删除 Candidate 中不存在的 stale formal 单元。
- post-write formal validation SHALL 通过
- 只有所有前置步骤成功后才 SHALL 删除 active Candidate

#### Acceptance Case: Backup 无法完成

- 无法将完整 previous formal source 写入 history
- promotion SHALL 在替换 formal source 前失败
- SHALL NOT 留下 partial successful history entry

#### Acceptance Case: Replacement 期间 promotion 失败

- staging、directory replacement 或 post-write validation 失败
- transaction SHALL 恢复 previous formal model
- SHALL 保留 active Candidate
- SHALL 删除 incomplete transaction/history state

#### Acceptance Case: History 保留

- promotion 重复成功
- 息壤 SHALL 保留全部 build history entries，直到用户删除
- formal readers SHALL NOT 将 history 用作 runtime fallback semantic source

#### Acceptance Case: 来源只进入 history

- 带确认记录来源的 Candidate 成功 promotion
- history 下的 records 保留原名和精确字节，正式模型只有四个规范分区。

#### Acceptance Case: 提升后清理一致的活动记录

- 活动 Build Record 与已提升快照字节完全一致
- promotion 成功后删除该活动 Record。

#### Acceptance Case: 活动记录在复制后变化

- 用户在复制后修订了活动 Build Record
- promotion 成功但保留该 Record，并报告其与快照不同。

#### Acceptance Case: 全部已审文件被删除

- Candidate 目录仍在，仅留下 `candidate.yaml`
- 使用旧摘要请求提升时，同时报告 digest 不符与 Candidate 不完整，不写入正式模型或历史。

#### Acceptance Case: 详细比较与不可用原因

有效 Candidate 显式请求 --details，默认输出和 JSON 均交付 inventory 与实际 Formal 比较及差异，若无可比较基准则说明原因，不能用计数代替差异。改变比较来源而未改变 Candidate 字节，不改变摘要。

#### Acceptance Case: 状态不代替校验

活动 Candidate 文件齐全时 `candidate status --json` 为 `completeness.status: complete`、`validation: not-run` 与各分区计数，不列逐个文件；删除 `candidate.yaml` 后为 `incomplete` 并列出该文件。没有活动 Candidate 时 `candidate validate` 只报一条 `NO_ACTIVE_CANDIDATE`。
