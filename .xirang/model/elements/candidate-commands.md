---
entity: element-declaration
identity: candidate-commands
kind: capability
parent: deterministic-operations
title: Candidate Commands
definition: Candidate Commands 定义 `xirang candidate` 命令面的生命周期行为：`init` 创建隔离 workspace、`status` 只读报告状态、`check` 确定性只读校验并生成 reviewDigest、`promote` 在 digest 门禁与历史保留下原子替换 current Semantic Model。
---

## Contract

### Section: Scope and Non-goals

Candidate 命令 SHALL 管理隔离的 Build 起点、状态、只读校验和经确认摘要约束的原子提升，历史和确认来源不充当 current Semantic Model。

### Section: Business Logic

`xirang candidate init` 按明确指定的起点创建唯一的活动工作区 `.xirang/candidate/`。起点可以是当前 Semantic Model、空白结构或用户指定的路径。

空白初始化只建立 `candidate.yaml`、`build.md` 和三个空分区，不预写语义对象或推断业务。从当前模型初始化时，按逻辑分区复制已有源文件的字节和标识，允许空目录缺失。元数据只保存规范的项目相对路径。

`xirang candidate status` 只读报告是否存在活动 Candidate。存在时给出起点 `baseline`、完整性 `completeness`（`complete` 或 `incomplete`，后者列出缺失的必需文件或目录，例如 `candidate.yaml`）、各分区文件数 `counts` 与 `validation: "not-run"`。状态查询不代替校验，不表示 Candidate 有效或可提升。默认不列出逐文件清单或继续、重新开始的提示。`xirang candidate status --inventory` 另列分区文件清单、历史数量、磁盘用量和后续操作提示。不存在活动 Candidate 时，查询成功并明确报告不存在，不以空输出代替结果。查询不修改 Candidate、当前 Semantic Model 或历史。

`xirang candidate check` 只读校验 `candidate.yaml`、`build.md`、三分区的规范表示与完整语义闭包。Candidate 可没有来源快照，或仅有一份 `records/<原始文件名>`。来源标识只由快照原名表达，`candidate.yaml` 不含来源字段。按 Record 的文件名规则和精确大小写识别，按 UTF-8 原始字节解析，允许来源格式接受的换行。来源必须是合法的 Build 上下文。将每个已确认结构对象和明确字段与 Candidate 比对，`removed: true` 的对象必须不存在。对象缺失、字段不符、删除未落实均报告具体差异。

Windows、macOS 和 Linux 上的路径分隔符差异不改变受管文件的定位和目录归属。校验受管根、祖先与包含关系，读取前拒绝符号链接（含悬空符号链接）、非常规文件、嵌套目录、不合法文件名、多份来源和未允许的根文件。提升在恢复或写入前也须拒绝符号链接形式的 `.xirang`。禁止符号链接不意味着拒绝具有多个硬链接的普通文件。有效结果的 SHA-256 `reviewDigest` 绑定 Candidate 内所有文件的相对路径与原始字节，包括元数据、`build.md`、三分区和存在的快照，不含与当前 Semantic Model 的比较或差异输出。无效输入不交付可提升的摘要。

校验是检查类命令：有效时默认文本为 `valid` 与带标签的 `reviewDigest <digest>` 两行，JSON 的 `data` 为 `{valid: true, reviewDigest}`；`xirang candidate check --comparison` 另交付确定性清单和与当前 Semantic Model 的比较及差异，或明确的不可用原因。无效时非零退出，`data` 为 `{valid: false, counts: {candidate, current}}`，按来源给出错误数，不交付摘要。由同一根因引出的错误只报根因：没有活动 Candidate 时只报 `CANDIDATE_MISSING` 并建议 `xirang candidate init`，不再逐项报告缺失的元数据文件。诊断独立归入 `diagnostics`。

`xirang candidate promote --digest <reviewDigest>` 创建不可变的 Candidate 快照并重新执行校验，只有提交的摘要与新计算的摘要完全一致时才允许提升。

提升在替换当前 Semantic Model 前创建不可变的 `.xirang/history/builds/<build-id>/` 条目，包含 `build.md`、存在时的原名快照 `records/<原始文件名>`、提升元数据和完整的原模型。以可恢复事务仅替换 Semantic Model 的三分区。成功后，按快照的精确名称在互斥保护内比对并仅清理与已提升快照逐字节一致的活动 Build Record。缺失、不同或无法安全清理时报告实际状态，不删除其他版本。提升失败不清理来源。并发保护限于息壤 CLI 的写操作，自动恢复要求事务受管目录未被外部替换为符号链接。

完成写入后验证当前 Semantic Model 与目标完整一致，不保留目标外的旧单元；通过后才删除活动 Candidate，交付 `historyPath` 和适用的来源清理状态。历史保留至用户删除。

### Section: Edge Cases and Exception Handling

已有活动 Candidate 时 SHALL 拒绝覆盖，状态提供继续或显式重启依据。校验不自动格式化、排序或重写；违反规范表示时报告来源、可靠位置、规则和期望表示。无效输入非零退出。提升重验失败或摘要不符均在正式写入前拒绝，同时可知的缺损和摘要不符均报告。备份失败不替换；暂存、替换或写后校验失败恢复原模型，保留活动 Candidate，清理不完整事务和历史。不使用历史替代当前 Semantic Model。

### Section: Key Examples

#### 从空白开始

空白初始化创建 `candidate.yaml`、`build.md` 及 `metamodel`、`elements`、`relationships` 三个空分区，不预写 Kind、根 Element、占位定义、契约或其他语义对象，不推断业务 Element 或 Contract，不修改 `.xirang/model/`。

#### 从当前模型开始

从当前模型初始化时，按三个逻辑分区完整复制已有语义单元，保留源文件字节和稳定标识，不因缺少空分区目录而拒绝。

#### 已有活动 Candidate

`.xirang/candidate/` 已存在时，初始化失败，不覆盖工作区。`xirang candidate status` 返回基准、完整性状态、分区计数及未执行校验的标记，不列文件清单或后续操作提示。`xirang candidate status --inventory` 另列文件清单及继续、重新开始的提示。由 [Build](element:semantic-model-build) 的 Agent 向用户询问选择。

#### Windows 上的路径

即使 Windows 目录使用反斜杠，初始化也在同一项目根下建立与 macOS、Linux 相同的目录结构。`candidate.yaml` 仅保存规范的项目相对路径。

#### 从空白编写第一个根

- 初始化不替用户决定项目语义；Candidate 可继续编写。
- 用户选用 identity `usbipd-auto`、`parent: null`，自行声明合法根 Kind 并补齐模型。完整校验通过后可依既有确认门禁提升，不需要先删除或覆盖 `project.root`。

#### 有效 Candidate 的审阅摘要

Candidate 只有一个项目根，标识、包含关系、Kind 策略、必要契约、Section 和语义关系合法。自有制品满足规范的编码、换行、Unicode、排序和文件头规则，复制的记录满足来源格式，所有文件符合路径和禁止符号链接的约束。`xirang candidate check` 默认返回 `valid` 和必要的 `reviewDigest`。`--comparison` 另提供确定性清单与当前模型的实际比较和差异。警告与错误默认写入 stderr，使用 `--json` 时进入 `diagnostics`。无效时非零退出，不交付可用于提升的摘要。相同字节重复校验得到相同摘要。

#### 拒绝非规范的 Candidate

自有制品违反规范表示时，诊断标明文件、位置、违反的规则与预期表示，不自动排版、重排、规范化或改写。无论校验是否通过，Candidate、当前模型和历史中的字节不变。

#### 来源绑定 review digest

- Windows 项目中，来源 `Design.md` 使用 CRLF，快照在 `records` 的直接子文件中保留同一名称和字节。改名或将 CRLF 改为 LF 后，即使内容仍有效也得到不同 digest。macOS 和 Linux 遵循相同规则。

#### 拒绝多份或不安全的快照

- `records` 下同时出现 `a.md` 与 `b.md`，或 `a.md` 是指向外部的符号链接，校验失败，不读取链接目标，不允许提升。

#### 快照结构与 Candidate 不一致

- 快照结构确认 Element D 的 parent 为 X，Candidate 中为 Y
- 校验逐项报告字段差异并失败。

#### 提升时核实已确认的版本

提交的摘要匹配有效快照时，准备完整目标模型，只能通过原子事务提升。确认后 `build.md`、设计来源快照或任一单元的字节改变时，因摘要不匹配失败，当前模型和活动 Candidate 均保持不变。提升时复检失败也在写入模型前停止，保留 Candidate 供修正。

#### 提升成功

摘要与复检通过后，历史包含完整的原模型与相对项目根的提升元数据。当前模型与 Candidate 的目标完全一致，不保留 Candidate 中没有的旧单元。写入后校验通过且所有前置步骤均成功，才删除活动 Candidate。

#### 备份与替换失败

无法在历史中完整备份原模型时，替换前失败，不留下部分成功的历史条目。准备、目录替换或写入后校验失败时，恢复原模型，保留活动 Candidate，删除未完成的事务和历史状态。

#### 保留历史

多次提升成功后，保留所有 Build 历史直到用户删除。读取当前模型时不得以历史为备用语义来源。

#### 来源只进入 history

- 带 Decision Record 来源的 Candidate 提升成功
- history 下的 records 保留原名和精确字节，当前 Semantic Model 只有三个规范分区。

#### 提升后清理一致的活动记录

- 活动 Build Record 与已提升快照字节完全一致
- promotion 成功后删除该活动 Record。

#### 活动记录在复制后变化

- 用户在复制后修订了活动 Build Record
- promotion 成功但保留该 Record，并报告其与快照不同。

#### 全部已审文件被删除

- Candidate 目录仍在，仅留下 `candidate.yaml`
- 使用旧摘要请求提升时，同时报告 digest 不符与 Candidate 不完整，不写入当前 Semantic Model 或历史。

#### 详细比较与不可用原因

有效 Candidate 显式请求 `--comparison`，默认输出和 JSON 均交付清单与实际当前 Semantic Model 比较及差异，若无可比较基准则说明原因，不能用计数代替差异。改变比较来源而未改变 Candidate 字节，不改变摘要。

#### 状态不代替校验

活动 Candidate 文件齐全时 `xirang candidate status --json` 为 `completeness.status: complete`、`validation: not-run` 与各分区计数，不列逐个文件；删除 `candidate.yaml` 后为 `incomplete` 并列出该文件。没有活动 Candidate 时 `xirang candidate check` 只报一条 `CANDIDATE_MISSING`。
