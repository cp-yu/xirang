---
entity: element-declaration
identity: candidate-commands
kind: capability
parent: deterministic-operations
title: Candidate Commands
definition: Candidate Commands 定义 `xirang candidate` 命令面的生命周期行为：`init` 创建隔离 workspace、`status` 只读报告状态、`check` 确定性只读校验并生成 reviewDigest、`promote` 在 digest 门禁与历史保留下原子替换 current Semantic Model。
---

## MODIFIED Sections

### Section: Key Examples

#### 从空白开始

空白初始化创建 `candidate.yaml`、`build.md` 及 `metamodel`、`elements`、`relationships` 三个空分区，不预写 Kind、根 Element、占位定义、契约或其他语义对象，不推断业务 Element 或 Contract，不修改 `.xirang/model/`。

#### 从当前模型开始

从当前模型初始化时，按三个逻辑分区完整复制已有语义单元，保留源文件字节和稳定标识，不因缺少空分区目录而拒绝。

#### 已有活动 Candidate

`.xirang/candidate/` 已存在时，初始化失败，不覆盖工作区。`xirang candidate status` 提示继续或明确选择重新开始。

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
