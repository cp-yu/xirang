---
identity: decision-record-operations
parent: decision-record
definition: Decision Record 的命令（Decision Record Operations）是 CLI 按文件名管理活动记录的能力。它支持查询和局部维护记录、绑定 Change、校验格式与结构引用、判断模型变化和保留原意的格式修复。语义核对、Change 归档和 Candidate 提升不属于这些命令。
---

## Contract

### Section: 受管文件与操作权限

`xirang record` 只在 `.xirang/records/` 中按合法且大小写完全匹配的文件名发现和管理普通文件。发现记录不探查 Change 目录。遗留在其他位置的文件和目录不影响记录操作。

在[共同的路径规则](element:results-and-diagnostics)之外，受管路径不能越出规定目录。文件及祖先目录中遇到符号链接一律拒绝，不跟随链接。路径越界或有符号链接时，给出稳定的路径错误，不写入目标。[归档](element:archive)移动绑定记录时遵守相同的限制。

用户和 Agent 的维护权限见 [Decision Record](element:decision-record)。Agent 工作台提供的指导须遵循这些权限，要求 Agent 通过 CLI 操作记录，不引导绕过 CLI。文件变化后，CLI 按新内容重新判断。

CLI 校验格式和可确定的关系，不代替用户确认设计，不推断模型变化与决定的相关性、自然语言冲突或语义完整性。[决定的复核与成文结果的核对](element:decision-record)由 Agent 负责。

### Section: 输入与帮助

各子命令的帮助说明调用所需的输入和选项组合：

- 凡接受记录名的命令都要求以 `.md` 结尾的文件名，并给出合法示例。改名区分现名与新名。绑定说明上下文和活动 Change 的要求。
- 创建接收完整的 YAML，更新接收 YAML 补丁，单独刷新基准不需要补丁。修复区分读取原件与凭原件摘要提交完整 Markdown。
- 说明怎样通过标准输入或 `--from` 指定的文件提供内容。输入文件不受记录文件名规则约束。

按[结果与诊断](element:results-and-diagnostics)指出实际出错的参数、违反的条件和必要的纠正方法。文件名错误区分扩展名、含有目录、首字符、字符范围、长度或保留名称等原因，不把输入来源或正文的错误归为记录名错误。

默认模式可从交互终端读取标准输入。JSON 模式下，需要完整记录、补丁或修复输入时，须使用命令支持的文件或管道；若只有交互终端，则立即报错，不等待输入，不写入。

### Section: 创建与格式校验

`xirang record create` 接受只有待定条目的记录。CLI 生成文件名时返回该名称。

创建和读取都按 [Decision Record 的格式](element:decision-record)校验所读内容。只读取绑定信息时也校验文件头的类型和允许的字段。结构字段限于相应声明允许的字段。

当前格式不接受退役的分类、契约策略或端点类别字段。按[记录的部分确认规则](element:decision-record)校验声明和关系，标签与备注的取值规则与模型一致。旧版的读取例外只适用于列举和受控修复，不能据此按当前格式使用正文。

### Section: 取得基准与判断模型变化

创建时取得 [Decision Record 的模型基准](element:decision-record)。普通更新、绑定、改名、读取、检查和格式修复均保留原基准。变化判断只比较 current Semantic Model 与基准的语义指纹，不依赖 Git 历史或提交是否变化。保留下来的历史指纹不能证明当前语义未变时，提示复核，不自行重置基准。

已初始化且没有语义内容的模型可以作为第一个 Change 和 Build 的基准，也可在这种状态下绑定记录。模型损坏时报错，不当作空模型或未变化，原件与目标均不改动。

### Section: 列举与读取

普通结果不附内部指纹、重复摘要或完整基准。查询绑定清单与判断模型变化各自独立，都不以已确认结构与成文结果的核对为前提。

- `xirang record list` 以文件名标识记录，列出上下文、是否绑定和各决定状态的条目数。仅已绑定的记录给出所属 Change。空列表有效，不附条目正文或基准。
- 在 `xirang record list` 中，若文件头有效且可以可靠识别为旧版本，列出文件名、不支持的版本标记和可确定的绑定信息，不推测上下文或计数。不因这类旧版本使整批失败，不自动迁移。其他记录照常列出；路径不安全、文件头损坏等错误仍按原要求拒绝。只在确需使用时用 `xirang record repair <filename>` 逐份受控修复，常规读写和内容校验拒绝旧版本。
- `xirang record show <filename>` 返回当前完整条目、结构、上下文和相关元信息。可重复指定 `--entry <identity>`，此时只返回文件名、部分读取的标记、所选标识、条目总数和每个所选条目的完整字段。未知条目报错，不静默省略。
- `xirang record status <filename>` 返回文件名、模型自记录基准以来是否变化，以及可得的 `baseCommit`。不按对象、字段或是否阻塞分类。

### Section: 校验记录与比较结构

创建、更新和检查记录时都校验结构引用。用 current Semantic Model 和记录中未删除的对象解析；模型没有语义内容时只从记录本身解析。

- Relationship 引用的 Kind 须在当前模型或记录中有未删除的声明。
- `parent` 须指向未删除的 Element，或用 `null` 表示 Project Root。
- Relationship 的两端都须指向未删除的 Element。

引用无法解析时，给出明确指出对象和字段的稳定诊断。校验不通过时不写入。结构比较和更新差异按同一套[字段相等规则](element:decision-record)判断，未确认的字段不参与比较。

`xirang record check <filename>` 校验文件标识、格式与结构引用，并判断模型是否变化。JSON 结果给出文件名、校验结论、可得的格式和结构检查结果及模型变化情况。诊断以记录文件定位检查范围，模型对象才用 identity 定位。

- 只有模型变化时，文本给出提示，校验仍成功。这不放宽记录的结构比较，也不放宽已确认结构与 Expected Semantic Model 或 Candidate 的核对。
- 无法比较时报告错误，不宣称未变。校验失败时以非零退出，返回未通过的结论、可得的检查结果与阻塞原因，不另加没有新信息的失败诊断。
- 只有显式指定 `--structure` 时才附上可得的结构比较，校验成功与失败均如此。

### Section: 局部更新与刷新基准

`xirang record update <filename>` 按标识接受以下补丁。未提及的内容保持不变。

| 补丁 | 效果 |
|---|---|
| `entries.upsert` | 用完整条目新增或替换。 |
| `entries.remove` | 按标识移除条目。 |
| `structure` 的 `upsert` | 按语义标识逐字段合并。提供的值替换原值，`clear` 移除字段，`parent: null` 表示根。 |
| `structure` 的 `withdraw` | 撤回对对象的确认，区别于用 `removed: true` 确认删除对象。 |

普通更新必须提供补丁。按 [Decision Record 的要求复核决定](element:decision-record)后，加 `--refresh-baseline` 重新取得本次工作区的模型基准，无法取得 Git 提交时清除旧的 `baseCommit`。

没有补丁时只刷新，不等待交互输入。可以用 `--from` 或管道同时提交补丁。补丁与刷新在一次写入中原子生效。指定的文件不可读、显式补丁无效或结构校验失败时，保留原件，不能改为只刷新。

### Section: 更新差异

只有显式请求 `--diff` 时才返回本次条目与结构的差异，并附相对 current Semantic Model 推导的结构变化：新增、修改、删除或一致。只刷新基准时内容差异为空。不附整份记录或内部指纹。

- 条目按标识区分新增、修改、移除，分别给出完整新值、前后值或旧值，包括性质与决定状态的变化。
- 结构按标识区分新增、修改、撤回，并按字段区分替换、补充与清除，保留适用的前后值。

### Section: 绑定、改名与丢弃

`xirang record bind <filename> --change <name>` 只将 `change` 上下文的记录绑定到显式指定的活动 Change。不从当前目录猜测，不读写 Change 制品。未绑定时建立绑定，重复绑定同一 Change 不改动内容。改绑其他 Change、绑定非活动 Change 或绑定 Build 记录都失败。

绑定只写入归属，其余字节原样保留，包括注释和换行。不复制、移动或归档记录，不检查覆盖情况。绑定后的更新与归档遵循 [Decision Record 的归属规则](element:decision-record)。

`xirang record rename` 改变文件名，保留内容中的标识与绑定。`xirang record discard` 按授权丢弃记录并解除归属。绑定目标已经丢失不妨碍改名或丢弃。

### Section: 写入保护

所有对活动记录的 CLI 写入共用互斥保护，包括归档移动和 Candidate 提升成功后的条件清理。竞争不能覆盖已经成功的绑定或修订。无法取得写权限时报告冲突，保留原件。保护限于 CLI 操作，不涵盖其他进程直接改写文件。

名称不完全匹配、操作或条目未知、结构无效、发生竞争或写入失败时，报告错误，不写入目标或覆盖新内容。

更新、改名、绑定与丢弃按[结果与诊断](element:results-and-diagnostics)返回必要结果，没有额外结果与诊断时成功静默。操作结束后释放锁失败时，单独警告并说明怎样安全处置，不取代原来的结果。残留的锁在安全清理前继续阻止写入。

### Section: 格式诊断与受控修复

格式错误保留原件，按读取它的入口判断影响。按[格式诊断](element:results-and-diagnostics)说明修复方法，给出实际安装位置下可用的模板路径。模板按出错的内容选取：持久化记录用 `record.md`，创建输入用 `record-create.yaml`，更新补丁用 `record-update.yaml`。其他命令读到持久化记录错误时，同样指向完整文件模板。

只有当前格式无法读取的记录才可通过 `xirang record repair <filename>` 取得原件和摘要。无法解码时可以取得原始字节。Agent 在授权范围内，凭摘要提交完整的 Markdown 修复稿。通过标准输入提交时自己保留副本。

为保留 [Decision Record 中的决定与模型基准](element:decision-record)，CLI 在共同写锁内核实以下条件：

1. 原件未变，修复稿的文件标识、上下文、格式、非空要求和结构引用均有效。
2. 原绑定、条目及决定状态、已确认的结构、原模型指纹和已有的提交标识均得到保留。对早期格式只核实保真所需的原始信息，不要求保留已失去语义的模型数据。

全部通过才在同一目录原子替换。无法核实或发生竞争时拒绝覆盖。原意、确认状态、绑定或历史基准不能可靠恢复时，保留原件，由用户补足或裁决，不能用 current Semantic Model 重建历史。

### Section: Key Examples

#### 记录名与输入文件的区别

`payload.yaml` 可读且内容合法。运行 `xirang record create design.yaml --from payload.yaml`，诊断指出记录名要以 `.md` 结尾，不写入记录。改用未占用的 `design.md`，同一输入即可创建。Windows 上再执行 `xirang record rename design.md sub\new.md`，指出新名不能含目录，保留 `design.md`。

#### 绑定信息与条目数

`r.md` 绑定 C，有 2 条已采纳、1 条待定。`s.md` 未绑定。`xirang record list` 列出 `r.md` 绑定 C，已采纳 2 条、已排除 0 条、待定 1 条；`s.md` 标为未绑定，不含 Change 名。

#### 局部更新保留其他确认

18 条中修改一条、新增一条，其余 17 条保持原样。为 D 补 `definition` 时，保留已确认的 `parent` 和 `note`，`--diff` 显示该字段是补充。随后按条目标识选读 A、C，只得到这两条的正文和字段，不带结构。

#### 追加决定不清除模型变化提示

在模型 M1 记录 A，未提交的模型修改形成 M2。即使 `HEAD` 没变，`xirang record status r.md` 也报告模型已变化。只追加 B 后仍报告已变化。其余检查通过时，`xirang record check r.md` 成功。

复核后执行 `xirang record update r.md --refresh-baseline`，不再报告变化，A、B 和绑定不变。此后只提交无关代码也不产生模型变化。

#### 补丁和基准同时生效

模型从 M1 变到 M2。`xirang record update r.md --refresh-baseline --from patch.yaml` 的补丁引用不存在的 `parent`，写入失败，原决定和 M1 基准都保留。补丁合法后，修订和 M2 基准一起生效。当前检出没有可取的提交时，新基准不含 `baseCommit`。

#### 从有效空模型开始

Build 在没有 Git 和模型内容的工作区创建记录。新增安全空目录不触发变化，首次出现有效的非空模型时提示变化。模型随后损坏时，刷新失败并报告错误，记录不变。

#### 新旧版本共同列举

当前记录与第 5 版的 `old-design.md`、`old-feature.md` 共存，两份旧记录的文件头可靠，后者绑定 `my-feature`。清单正常显示当前记录，另列 `old-design.md  unsupported version (5)  unbound` 和 `old-feature.md  unsupported version (5)  bound:my-feature`，不提供旧记录的条目计数。不能因此认定 `my-feature` 的绑定内容已通过校验。

#### 模板取决于哪份内容出错

在 Windows 上将 CLI 安装在含空格的目录。若 `r.md` 文件头的 `entity` 取值不合法，执行 `xirang record show`、通过 Change 校验读取该文件头或提交合法的更新补丁，均报告格式错误并保留原件。诊断中的路径都能打开该处安装的 `record.md`，模板写明 `entity: decision-record`。若原件合法而补丁格式错误，指向 `record-update.yaml`；创建输入格式错误则指向 `record-create.yaml`。

#### 修复时保护决定与基准

`r.md` 绑定 C，含已采纳和待定条目、已确认结构和 M1 指纹，未记录提交标识。current Semantic Model 为 M2。原件格式无法解析，普通读取失败且原件不变。提交保真的修复稿后仍绑定 C，保留条目、状态与结构，继续按 M1 提示变化，不补造提交标识。擅改决定、用 M2 替换指纹或引用不存在的 Relationship Kind 都会被拒绝。若读取坏文件后另有人改写了同名记录，先前准备的修复稿也不能覆盖它。无法辨认原决定时，等待用户裁决，不填成 `accepted`。

#### 写入成功后释放锁失败

通过管道提交合法更新，未请求差异且无问题时，JSON 模式只返回成功。请求 `--diff` 时另有本次差异。若写入成功后释放锁失败，仍保留成功结论和已请求的差异，另附关于锁及安全处置的警告。
