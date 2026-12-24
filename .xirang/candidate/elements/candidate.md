---
entity: element-declaration
identity: candidate
kind: element
parent: semantic-model-build
definition: "Candidate Semantic Model 是 Semantic Model Build 中在隔离工作区编写、供独立审查和用户确认的完整模型。它把项目结构和 Element Contract 一起表达，是整体替换 current Semantic Model 的依据。初始化信息、本次构建依据和决策记录快照随 Candidate 一起接受检查，但不属于提升后的模型。"
---

## Contract

### Section: 隔离模型与构建依据

`.xirang/candidate/` 是唯一的活动 Candidate 工作区。它把本次模型和用户要求与 `.xirang/model/` 隔离：

- `metamodel/`、`elements/` 和 `relationships/` 共同承载完整的 [Semantic Model](element:semantic-model)。Element 的 Contract 与它自己的声明保存在一起。
- CLI 管理 `candidate.yaml`，记录初始化起点等元数据。`build.md` 由作者编写，临时保存构建依据。存在决策记录来源时，另存原件快照。构建依据只需这些文件，不另要求证据清单、领域映射或契约回填文件。
- 只读校验的结果不是模型内容。提升后，只有模型的三个分区成为 current Semantic Model。构建依据、记录快照和历史只用于构建、审计或恢复，不作为读取 current Semantic Model 的备用来源。
- CLI 访问活动 Candidate 或 Build 历史中的记录快照时，包括查询状态，遇到路径越界或符号链接（包括悬空链接），都给出稳定的路径错误，不跟随链接，也不写入目标。

记法、标识、Kind 策略、关系、平台行为和回退途径通过所需校验，且用户明确授权当前审阅摘要后，才能提升。必要校验或用户裁决缺失时，保持 current Semantic Model 不变。怎样取得审查和授权，由 [Build](element:semantic-model-build) 规定。

### Section: 按明确的起点初始化

`xirang candidate init` 按指定起点创建活动工作区，不修改 current Semantic Model。`.xirang/candidate/` 已存在时拒绝覆盖。元数据中的路径只保存为[规范的项目相对路径](element:results-and-diagnostics)。

- 从空白开始，只创建 `candidate.yaml`、`build.md` 和三个空分区，不预写 Kind、Project Root、占位定义、契约或其他语义内容，也不推断业务。
- 从 current Semantic Model 开始，按三个逻辑分区完整复制已有来源，保留源文件字节和稳定标识。空分区没有物理目录也可以初始化。
- 从指定内容开始，只用用户选定的路径。

### Section: 查询活动状态和完整性

`xirang candidate status` 只读查询，不修改 Candidate、current Semantic Model 或历史。没有活动 Candidate 时，查询成功并明确报告不存在。

有活动 Candidate 时，给出起点、必需文件与目录是否齐全、各分区文件数，以及尚未执行校验的标记。缺项时列出缺失的必需文件或目录。齐全不表示有效或可以提升。

默认不列逐个文件，也不提示继续或重新开始。指定 `--inventory` 时，另列分区文件清单、历史数量、磁盘用量和后续操作提示。若有活动 Candidate，这些提示同时说明怎样继续编辑和怎样显式重新开始。由 [Build](element:semantic-model-build) 中的 Agent 询问用户选择哪一种。

### Section: 只读校验完整的 Candidate

`xirang candidate check` 校验 `candidate.yaml`、`build.md`、三个分区和存在的来源快照。没有活动 Candidate 时，只报 `CANDIDATE_MISSING`，建议先执行 `xirang candidate init`，不逐一报告缺失的文件。

- 读取前核对受管根目录、祖先目录和路径归属。路径越界或含符号链接（包括悬空链接）时，给出稳定的路径错误，不跟随链接，也不写入目标。拒绝非常规文件、非法文件名和未允许的根目录文件。普通文件有多个硬链接本身不是拒绝理由。
- 检查 Candidate 自有制品的规范表示，包括编码、换行、Unicode、排序与文件头。违反规则时指出来源、可靠位置、规则和期望表示，不自动排版、排序、规范化或改写。
- Candidate 的三个语义分区都须有真实目录，可以有子目录。按[模型结构](element:model-structure)联合校验三个分区的完整语义；只有非空模型才要求恰有一个 Project Root。

无论成败，Candidate、current Semantic Model 和历史的字节都不变。Candidate 或 current Semantic Model 有错误，整次校验就失败，即使没有请求比较也是如此。

- 整次校验通过时，默认返回有效结论和审阅摘要。
- 失败时以非零退出，给出实际诊断。JSON 另给出无效结论，分别列出 Candidate 和 current Semantic Model 的错误数。即使指定 `--comparison`，也不返回审阅摘要、清单、比较或差异。

### Section: 核对记录快照和已确认结构

Candidate 可以没有记录快照，或只有一份 `records/<原始文件名>`。`records/` 只接受直接子文件，读取前拒绝子目录和多份来源。按 [Decision Record 的文件名规则](element:decision-record-operations)和精确大小写识别来源，来源标识只由原文件名表达，`candidate.yaml` 不另含来源字段。快照按 UTF-8 原始字节解析，接受来源格式允许的换行，且必须是合法的 Build 上下文记录。

有快照时，逐项对照 Candidate 核对快照中已确认的结构。只比对声明的对象和明确给出的、仍有语义的字段，不把保留的元数据当作结构要求。`removed: true` 要求对应对象不存在。对象缺失、字段不符或删除未落实时，逐项指明来源、对象、字段和具体差异，校验失败。

没有快照时跳过这项比对。比对不写证明文件，不维护覆盖状态。自然语言中的要求由 [Build](element:semantic-model-build) 的 Agent 另行核对。

### Section: 审阅摘要与 current Semantic Model 的比较

有效的 `reviewDigest` 是 SHA-256 摘要，绑定 Candidate 内每个文件的相对路径和原始字节，包括 `candidate.yaml`、`build.md`、三个分区和存在的记录快照。路径与字节相同，每次校验通过时得到的摘要就相同。current Semantic Model 是否可比较、比较结果及差异都不参与摘要计算。

只有整次校验通过且显式使用 `xirang candidate check --comparison` 时，才另给出确定的文件清单、与 current Semantic Model 的比较及差异。初始化起点与比较依据分别说明。即使从空白开始，也与 current Semantic Model 比较。

工作区已初始化，current Semantic Model 可安全读取且有效时，即使模型没有语义内容，也以它为比较基准。比较结果标明基准和差异可用，给出 current Semantic Model 指纹和从 current Semantic Model 到 Candidate 的实际[语义差异](element:model-structure)。差异完整表达提升的新增、修改与移除，不用计数代替。current Semantic Model 不可用时，由校验诊断说明原因。

### Section: 按确认的版本整体替换

`xirang candidate promote --digest <reviewDigest>` 按以下条件原子提升。CLI 的校验与提升本身不依赖 Subagent 是否可用或某一固定角色。

1. 取得不可变的 Candidate 快照，重新校验并计算摘要。只有校验通过且摘要与提交值完全一致才继续。只要 Candidate 改变，先前的授权即失效，须重新确认有效摘要。复检失败或摘要不符时，在正式写入前拒绝，current Semantic Model 和活动 Candidate 保持不变。能同时判定缺损与摘要不符时，两者都报告。
2. 替换前在 `.xirang/history/builds/<build-id>/` 建立不可变的历史条目，保存完整的原模型、`build.md`、提升元数据，以及存在时的原名原字节记录快照 `records/<原始文件名>`。元数据中的项目内路径相对于项目根目录。成功的各次历史保留至用户删除。
3. 在可恢复的事务中整体替换 current Semantic Model 的三个分区。写后核实 current Semantic Model 与所提升的模型完整一致，不保留 Candidate 中没有的旧内容。只有此前各步和写后校验全部通过，才删除活动 Candidate。返回历史路径和适用的来源清理状态。

### Section: 提升失败与恢复

备份失败时不替换，不留下不完整的历史条目。暂存、替换或写后校验失败时，恢复原模型，保留活动 Candidate，清理未完成的事务和历史。current Semantic Model 不进入部分提升的状态。提升失败时不清理活动记录来源。

并发保护只覆盖息壤 CLI 的写入。提升在恢复或写入前就要拒绝符号链接形式的 `.xirang`。自动恢复以事务受管目录未被外部替换为符号链接为前提。

### Section: 提升成功后清理记录来源

有记录快照时，提升成功后按快照的精确文件名查找活动 Build Record。在同一次互斥保护内比对并清理，只删除与已提升快照逐字节一致的活动记录。记录缺失、内容不同或无法安全清理时，报告实际情况，不删除其他版本。

### Section: Key Examples

#### 空白起点不指定根的名称

用户从空白开始，声明合法的根 Kind，选用 `usbipd-auto` 作 Project Root 的 identity，`parent: null`。补全模型、通过校验并完成审查与确认后，就可以提升，不必先删除或覆盖 `project.root`。

#### 齐全、缺件和没有活动工作区

活动工作区文件齐全，`xirang candidate status --json` 标明 `complete` 和 `validation: not-run`。删去 `candidate.yaml` 后再查，结果为 `incomplete` 并列出该文件。没有活动工作区时，状态查询成功，但校验只报 `CANDIDATE_MISSING`。

#### 改变快照与改变比较基准

Windows 项目的 `records/Design.md` 保留来源的 CRLF。改名或把 CRLF 换成 LF，即使记录仍然有效，摘要也会改变。在 macOS 和 Linux 上结果相同。反过来，同一个 Candidate 与两个均有效但不同的 current Semantic Model 比较，得到的摘要相同。若 current Semantic Model 损坏，校验失败，不返回摘要或差异。

#### 快照确认的父级与模型不同

快照确认 D 的父级是 X，Candidate 中写成 Y。即使 Y 是合法父级，校验也会指出快照来源和 D 的 `parent` 差异并失败。

#### 只剩元数据

已审查的 Candidate 只剩下 `candidate.yaml`。用旧摘要请求提升，同时报告 Candidate 不完整和摘要不符，不写 current Semantic Model 或历史。

#### 活动记录与已提升快照不同

记录复制后用户修订了活动 Build Record。提升成功后，CLI 在清理时发现内容不同，保留该活动记录并报告差异，历史中保存原快照。与快照字节一致时才删除活动记录。这与 Agent 在提升前发现来源变化就要暂停的[确认要求](element:semantic-model-build)分别适用。
