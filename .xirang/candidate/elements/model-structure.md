---
entity: element-declaration
identity: model-structure
kind: element
parent: semantic-model
definition: "模型结构是 Semantic Model 的组成方式和有效性规则。它说明 Metamodel、按层级组织的 Element 与显式的 Relationship 怎样共同表达一个模型，怎样标识和引用其中的内容，以及怎样保存、比较和校验整个模型。怎样组织项目意图由模型写作说明，如何取得所需内容由模型读取说明。"
---

## Contract

### Section: 三个逻辑分区

current Semantic Model 完整保存在 `.xirang/model/`。CLI 联合读取以下三个分区。这个目录中三个分区以外的内容不属于模型，CLI 不读取、不报错，也不删除。

| 分区 | 每个文件表达什么 | 默认的组织方式 |
|---|---|---|
| `metamodel` | 一个 Markdown 文件声明一个 [Element Kind 或 Relationship Kind](element:metamodel)。 | `metamodel/<kind identity>.md` |
| `elements` | 一个 Markdown 文件表达一个 [Element](element:hierarchical-elements)，由 frontmatter 中的 Declaration 和正文中至多一份属于它的 Contract 共同构成。 | `elements/<identity>.md` |
| `relationships` | 一个文件只容纳一份 [Relationship](element:relationships) 列表，条数不限。 | 按 Relationship Kind 分组。 |

除关系列表外，每个 Markdown 文件都在 frontmatter 中用 `entity` 声明内容的类别。放错分区时仍按声明解析，报告 `UNIT_PARTITION_MISMATCH` 警告，不因此判定模型无效。文件名、目录位置和关系列表的分组只是组织约定。

### Section: 空模型与缺失的分区

在已经初始化的工作区中读取 current Semantic Model 时，不存在的分区目录表示该分区没有语义内容，无须为它建目录。整个模型目录不存在、各分区全空或只剩 `.gitkeep` 时，都是可以继续建模的有效空模型。占位文件不参与语义，已有的不用清理；Build 和 Change 都不为保留空目录生成 `.gitkeep`。

受管路径不安全、内容不可读或解析失败时，报告实际错误，不能当作空模型或空分区。

### Section: 标识、引用与文件定位

CLI 为 Semantic Model 和 [Change](element:change) 提供查询、搜索、影响分析、差异比较、校验和派生呈现。这些操作和模型中的引用都按稳定的 identity 定位语义对象，不按文件位置。

Element 和 Kind 声明的持久标识须完整匹配 `[A-Za-z0-9._-]+`，不能含路径分隔符或文件系统保留字符。标识独立于 Element 所在的父子层级。文件路径、目录结构和语法位置都不决定标识或层级。只移动文件或改文件名，原有引用仍指向相同的内容。

Element 的标识在全部 Element 中唯一。Element Kind 和 Relationship Kind 共用另一个命名空间，两类 Kind 之间也不能重名。标识不合法或在同一命名空间重复时，CLI 拒绝模型。Element 与 Kind 同名合法，不产生冲突诊断。

引用按字段所指的类别解析。`parent` 和关系端点引用 Element，`kind` 引用相应类别的 Kind，Kind 的 `parents`、`children`、`sourceKinds` 和 `targetKinds` 引用 Element Kind。CLI 读取或重写时，按声明的类别和 identity 一起定位对应的文件。

### Section: 正文中的 Element 引用

复用另一个 Element 的语义时，在 Definition 或 Section 正文（包括示例）中写 `[label](element:<identity>)`，由上下文说明具体适用的内容。仅提及概念时可以按阅读需要链接。引用指向 Element，不指向 Section，不自动继承整个 Contract，也不建立 Relationship。

按 Markdown 链接的目的地直接解析标识。标题不承载引用。普通文档路径、外部链接及代码或注释里的示范文本不参与。被引用的 Element 可以没有 Contract。移动文件、拆分它的 Section 或在 Change 中使用同一引用，都不改变所指。

### Section: 用户元数据

Element Declaration 和两类 Kind 的顶层 frontmatter 中，框架不认识的字段是用户元数据，不构成模型语义。读取 current Semantic Model 和 [Candidate](element:candidate) 时忽略这些字段，不因此拒绝输入。CLI 不维护它们，重写所在文件时可以丢弃。

[Semantic Delta](element:semantic-delta) 不接受用户元数据。框架已经识别的字段仍按各自的定义、类型和适用限制处理，包括 [Declaration 中专门处理的字段](element:element-declaration)。

### Section: 写出与回读

同样的模型内容产生相同的语义输出。同类文件的 frontmatter 字段顺序固定，Relationship 列表依次按 `source`、`kind`、`target` 排序。生成输出时临时分配的局部名和嵌套结构不写回模型，也不产生持久标识。

写出再读回，模型语义不变，包括转义、多行文本、空集合和缺省字段。写入需要核对实际文件基准时，语义指纹不能代替它。

### Section: 怎样判断语义相同

比较两个模型时：

- Element、Relationship、Kind 以及 `parents`、`children`、`sourceKinds`、`targetKinds` 都按无序集合比较。仅排列不同不构成语义变化。
- 每份 Contract 的 Section 保留顺序，重排就构成语义变化。Section 正文包括示例，按原文比较。Markdown 统一换行符后，Kind 的说明正文忽略文件末尾的空白，包括最后一行末尾的空格，其余逐字比较。Definition 的字段值和 Section 正文中的行末空格参与比较；Section 前后不属于正文的分隔空行不参与比较。
- 派生字段、文件名和路径不参与比较。

### Section: 始终保留完整的 Definition

读取、校验、写出或同步模型，都保留完整的 Definition，不用节选、摘要、截断或改写代替原文。处理 Semantic Delta 中新增或修改的 Declaration、计算语义差异和指纹、校验 Candidate、查询、搜索和分析影响时，也以完整原文为准。

[用于定位范围的结果](element:model-reading)可以按各命令的约定省略 Definition，不得另造摘要。

### Section: 在完整模型中校验

联合三个分区校验模型的记法和语义。current Semantic Model、Candidate 和 [Expected Semantic Model](element:expected-semantic-model) 分别按各自的完整内容检查结构和引用。对 Expected Semantic Model，联合应用全部 Semantic Delta Entry 后再做这两项检查，包括未修改的内容。

- 空模型通过。非空模型按[层级规则](element:hierarchical-elements)检查是否恰有一个 Project Root、每个非根 Element 是否恰有一个父级。父级链不能成环。父子组合须符合 [Metamodel 的显式约束](element:metamodel)，不要求 `parents` 和 `children` 相互对称。
- 每个 Element 有唯一、非空的标识和完整的 Definition。Declaration 与 Relationship 使用的 Kind、Kind 约束引用的 Element Kind 都已声明。按[关系图的规则](element:relationships)检查全部端点与关系，包括 `precedes` 无环。
- 按 [Kind 的契约策略](element:metamodel)和[通用的 Contract 结构](element:element-contract)检查每个 Element。要求 Contract 时须有属于它的 Contract，且至少包含一个 Section；允许省略时，缺失不产生错误或警告。同一份 Contract 中的 Section 标题唯一。
- 核对全部正文引用。缺少所指 Element 时，报告错误，指出引用方和所缺标识。是否准确使用了所引语义，由 Agent 判断。

[Section 正文非空](element:section)的检查范围取决于校验对象：

- 运行 `arch check` 或在 `check --all` 中单独校验 current Semantic Model 时，检查它的全部 Section。校验 Candidate 时，检查 Candidate 的全部 Section。仅把 current Semantic Model 作为创建或编译 Change、校验 Candidate 的基准时，仍检查记法、结构和引用，但不对基准另做全部 Section 正文非空检查。
- 校验 Change 时，只检查本次 [Semantic Delta](element:semantic-delta) 新增（`ADDED`）或修改（`MODIFIED`）的 Section，以改动后的完整正文为准。未改动的 Section 即使正文为空，也不因此阻止该 Change 通过。

校验没有固定的业务标题清单或最低示例数。是否需要[示例](element:example)、放在哪里、单个示例是否充分，由作者与审查者负责。解析、查询、比较和写回时，示例原样留在实际所属的 Section 中。

### Section: 校验错误与警告

校验结果区分错误与警告。默认没有错误就通过；[`xirang check` 的严格模式](element:change)另有规定。对 Project Root、Element 标识、父子层级、Contract 和 Relationship 的诊断使用稳定的诊断码和说明，能确定涉及的 Element 时给出它的 identity。

| 情形 | 错误及定位 |
|---|---|
| 非空模型没有 Project Root，或有多个 Project Root | 分别为 `PROJECT_ROOT_MISSING`、`PROJECT_ROOT_DUPLICATE`，列出检测到的 Project Root 标识。 |
| 非根 Element 缺少父级 | 指明哪个 Element 没有父级。 |
| 父级链成环 | `ELEMENT_CONTAINMENT_CYCLE`，展示环路路径。 |
| 父子组合违反显式约束 | `ELEMENT_CONTAINMENT_INVALID`。 |
| Element 的标识缺失、不是字符串或为空字符串 | `IDENTITY_MISSING`。 |
| Element 的标识是非空字符串，但不符合标识语法 | `IDENTITY_INVALID`。 |
| 多个 Element 声明相同标识 | `IDENTITY_DUPLICATE`，列出冲突的标识。 |
| Element 或 Relationship 的 Kind 未声明 | 分别为 `ELEMENT_KIND_UNKNOWN`、`RELATIONSHIP_KIND_UNKNOWN`。 |
| Kind 约束引用了未声明的 Element Kind | `KIND_REFERENCE_UNKNOWN`。 |
| 缺少必需的 Contract | `ELEMENT_CONTRACT_MISSING`，指明所属 Element。 |
| 同一 Contract 内 Section 重名 | `SECTION_NAME_DUPLICATE`。 |
| Section 正文为空 | `SECTION_EMPTY`，定位到该 Section。 |

### Section: 只读校验 current Semantic Model

`xirang arch check` 只读校验整个 current Semantic Model。即使只想核对一个 Element 的 Contract，也执行完整校验，诊断用 identity 指明所涉对象。命令不应用 Semantic Delta，不生成持久输出，不写入模型、Contract 或 Change 制品，也不校验任务。完整的 Change 另由 [Change 的校验命令](element:change)检查。

不接受 Semantic Delta 路径或 Change 选择选项。`--delta` 和 `--change` 按未知选项拒绝，不读取所指路径或 Change。无效操作不解释为追加合并。

退出码、输出和诊断遵循[结果与诊断](element:results-and-diagnostics)。通过且没有诊断时默认静默。JSON 模式指出检查的是 current Semantic Model，给出模型是否有效的结论和错误、警告各自的数量。模型校验不通过时仍返回无效结论与计数。

参数、来源、记法或语义错误均使调用失败，诊断保留适用的来源、标识、字段、位置和修正指导。

### Section: Key Examples

#### 缺少分区与缺少 Project Root

Git 检出后只有合法的 Project Root 和对应的 Kind，没有 `relationships/`。模型有效，读作零条关系，无须补目录。若实际存在一条指向不存在的 Element 的关系，校验仍报告端点错误。若只声明根 Kind `hello-project`，没有 Project Root 实例，模型非空，校验报 `PROJECT_ROOT_MISSING`。

#### Element 和 Kind 同名

Element 及其 Element Kind 都声明 `identity: implementation`。CLI 分别定位到各自的文件，不报冲突。Element 的 `kind: implementation` 指向那个 Kind，而非 Element 本身。

#### 同批新增与移除后的残留引用

同一份 Semantic Delta 新增允许没有 Contract 的 Element D，在 A 的 Definition 和 B 的示例中引用 D。存在性检查通过。移除 D 时，即使只剩未修改的 B 还引用它，校验仍失败；同名 Kind 或普通文档链接都不能补足这个目标。

#### 结构校验与写作要求不同

Kind 要求 Contract。只有一个自行命名、正文完整的机制，没有示例，结构校验通过；整个 Contract 缺失则失败。其余结构合法时，示例写在其他 Section、`Key Examples` 只有自身正文，或有标题的示例正文为空，都不单独报错。

#### 先后次序成环

项目声明了 `precedes`，A、B、C 的 Kind 都可以作它的端点。A `precedes` B，B `precedes` C，C `precedes` A。运行 `xirang arch check` 失败，报告 `RELATIONSHIP_PRECEDES_CYCLE`，指出环路 `A` → `B` → `C` → `A`。若 A `precedes` A，则报告同一错误，环路为 `A` → `A`。
