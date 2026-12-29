---
identity: model-structure
parent: semantic-model
definition: 模型结构是 Semantic Model 的组成方式和有效性规则。它说明按层级组织的 Element 与显式的 Relationship 怎样共同表达一个模型，怎样标识和引用其中的内容，以及怎样保存、比较和校验整个模型。怎样组织项目意图由模型写作说明，如何取得所需内容由模型读取说明。
---

## Contract

### Section: 空模型与缺失的分区

在已经初始化的工作区中读取 current Semantic Model 时，不存在的分区目录表示该分区没有语义内容，无须为它建目录。整个模型目录不存在、各分区全空或只剩 `.gitkeep` 时，都是可以继续建模的有效空模型。占位文件不参与语义，已有的不用清理；Build 和 Change 都不为保留空目录生成 `.gitkeep`。

受管路径不安全、内容不可读或解析失败时，报告实际错误，不能当作空模型或空分区。

### Section: 标识、引用与文件定位

按类别和文件内容声明的 identity 定位语义对象，不按路径、语法位置或层级猜测。只在分区内移动或改名不改变所指。读取、比较、重写及 [Change](element:change) 的各项操作使用同一定位规则。

Element 和 Relationship Kind 的标识须完整匹配 `[A-Za-z0-9._-]+`，不含路径分隔符或文件系统保留字符。标识分别在各自类别内唯一；同类别重复或标识非法时拒绝模型。两个类别可以同名。

`parent` 和关系端点指向 Element，关系的 Kind 由所在声明的 identity 确定。[Relationship](element:relationships) 按有向三元组定位，[Section](element:section) 按宿主和标题定位。

### Section: 正文中的 Element 引用

复用另一个 Element 的语义时，在 Definition 或 Section 正文（包括示例）中写 `[label](element:<identity>)`，由上下文说明具体适用的内容。仅提及概念时可以按阅读需要链接。引用指向 Element，不指向 Section，不自动继承整个 Contract，也不建立 Relationship。

按 Markdown 链接的目的地直接解析标识。标题不承载引用。普通文档路径、外部链接及代码或注释里的示范文本不参与。Element 的 `note` 和 Relationship Kind 的 `definition` 不产生正文引用或删除依赖。移动文件、拆分它的 Section 或在 Change 中使用同一引用，都不改变所指。

### Section: 用户元数据

Element 的 frontmatter 和 Relationship Kind 声明的顶层中，框架不认识的普通字段是用户元数据，不构成模型语义。读取 current Semantic Model 和 [Candidate](element:candidate) 时忽略这些字段，不因此拒绝输入。CLI 不维护它们，重写所在文件时可以丢弃。`tags`、`note` 是框架维护的字段。此规则不放宽分区记法、关系实例的字段限制或明确拒绝的字段。

[Semantic Delta](element:semantic-delta) 不接受用户元数据。框架已经识别的字段仍按各自的定义、类型和适用限制处理，包括 [Declaration 中专门处理的字段](element:element-declaration)。

### Section: 写出与回读

同样的模型内容产生相同的语义输出。同类声明的字段顺序固定，同一 Kind 下的 Relationship 按 `source`、`target` 排序。生成输出时临时分配的局部名和嵌套结构不写回模型，也不产生持久标识。

写出再读回，模型语义不变，包括转义、多行文本、空集合和缺省字段。写入需要核对实际文件基准时，语义指纹不能代替它。

### Section: 怎样判断语义相同

按框架维护的内容比较模型，语义指纹和实际差异依据相同的相等规则。

- Element、Relationship Kind 与 Relationship 分别按无序集合比较。`tags` 按[标签相等规则](element:element-declaration)比较，未提供字段与提供空集合不同。辅助信息的变化也是模型内容的变化。
- 每份 Contract 的 Section 保留顺序，重排就构成语义变化。Section 正文包括示例，按原文比较。Markdown 统一换行符后，Section 前后不属于正文的分隔空行不参与比较。正文、两种 `definition` 和 `note` 的字段值保留有意义的全部原文，包括末尾空格，不为比较裁剪空白。
- 派生字段、文件名和路径不参与比较。

### Section: 始终保留完整的 Definition

读取、校验、写出或同步模型，都保留完整的 Definition，不用节选、摘要、截断或改写代替原文。处理 Semantic Delta、计算差异和指纹、校验 Candidate 和检索时，也以完整原文为准。

[用于定位范围的结果](element:model-reading)可按命令约定省略 Definition 或只给命中行，具体差异可只给修改行及上下文，均不得另造摘要。

### Section: 在完整模型中校验

联合两个分区校验。current Semantic Model、Candidate 和 [Expected Semantic Model](element:expected-semantic-model) 分别按各自的完整内容检查。对 Expected Semantic Model，先将同一份 [Semantic Delta](element:semantic-delta) 的全部 Entry 合成，再检查整个结果，包括未改动的内容。

- 合法空模型通过。非空模型按[层级规则](element:hierarchical-elements)检查唯一的 Project Root、非根 Element 的唯一父级及父级链无环。
- 检查所有标识、[Element Declaration](element:element-declaration) 的必填和可选字段、[关系声明和实例](element:relationships)的定义、端点、重复与环路。
- 每个 Element 都有一份[完整的 Contract](element:element-contract)，至少一个 Section，同一 Contract 内标题唯一。逐个检查所有 [Section 正文非空](element:section)，包括未由 Change 修改的 Section。
- 核对全部正文引用。缺少所指 Element 时报告错误，指出引用方和所缺标识。是否准确复用语义由 Agent 判断。

只把 current Semantic Model 作为创建或编译 Change、校验 Candidate 的基准时，仍检查它的记法、结构和引用，不另查基准中每个 Section 的正文是否非空。Change 可以补齐或移除既有的空正文。单独校验 current Semantic Model（包括 `xirang check --all` 中的这一项）仍检查它的全部正文。

校验没有固定的业务标题清单或最低示例数。是否需要[示例](element:example)、放在哪里、单个示例是否充分，由作者与审查者负责。解析、查询、比较和写回时，示例原样留在实际所属的 Section 中。

### Section: 校验错误与警告

校验结果区分错误与警告。默认没有错误就通过；[`xirang check` 的严格模式](element:change)另有规定。对 Project Root、Element 标识、父子层级、Contract 和 Relationship 的诊断使用稳定的诊断码和说明，能确定涉及的 Element 时给出它的 identity。

| 情形 | 错误及定位 |
|---|---|
| 非空模型没有 Project Root，或有多个 Project Root | 分别为 `PROJECT_ROOT_MISSING`、`PROJECT_ROOT_DUPLICATE`，列出检测到的 Project Root 标识。 |
| 非根 Element 缺少父级 | 指明哪个 Element 没有父级。 |
| 父级链成环 | `ELEMENT_CONTAINMENT_CYCLE`，展示环路路径。 |
| Element 的标识缺失、不是字符串或为空字符串 | `IDENTITY_MISSING`。 |
| Element 的标识是非空字符串，但不符合标识语法 | `IDENTITY_INVALID`。 |
| 多个 Element 声明相同标识 | `IDENTITY_DUPLICATE`，列出冲突的标识。 |
| Relationship 的 Kind 未声明 | `RELATIONSHIP_KIND_UNKNOWN`。 |
| Element 缺少 Contract 或没有 Section | `ELEMENT_CONTRACT_MISSING`，指明所属 Element。 |
| 同一 Contract 内 Section 重名 | `SECTION_NAME_DUPLICATE`。 |
| Section 正文为空 | `SECTION_EMPTY`，定位到该 Section。 |

### Section: 只读校验 current Semantic Model

`xirang model check` 只读校验整个 current Semantic Model。即使只想核对一个 Element 的 Contract，也执行完整校验，诊断用 identity 指明所涉对象。命令不应用 Semantic Delta，不生成持久输出，不写入模型、Contract 或 Change 制品，也不校验任务。完整的 Change 另由 [Change 的校验命令](element:change)检查。

退出码、输出和诊断遵循[结果与诊断](element:results-and-diagnostics)。通过且没有诊断时默认静默。JSON 模式指出检查的是 current Semantic Model，给出模型是否有效的结论和错误、警告各自的数量。模型校验不通过时仍返回无效结论与计数。

参数、来源、记法或语义错误均使调用失败，诊断保留适用的来源、标识、字段、位置和修正指导。

### Section: Key Examples

#### 缺少分区与缺少 Project Root

Git 检出后只有具有完整 Contract 的合法 Project Root，没有 `relationships/`。模型有效，读作零条关系，无须补目录。若实际存在一条指向不存在的 Element 的关系，校验仍报告端点错误。若只声明 Relationship Kind `invokes`，没有任何 Element，模型非空，校验报 `PROJECT_ROOT_MISSING`。

#### Element 和 Relationship Kind 同名

一个 Element 和一个 Relationship Kind 都声明 `identity: implementation`。CLI 分别定位到各自的文件，不报冲突。

把 `elements/business/cancellation.md` 改放在 `elements/billing/` 下，不改变其中 Element 的标识或父级。

#### 同名对象的删除与错置

删除没有依赖的 Element `review` 与无实例的 Relationship Kind `review`，两份操作都只有 `identity: review` 和 `operation: REMOVED`。前者在 `elements/` 的 Markdown 文件头内，后者在 `relationships/` 的独立 YAML 中。交换文件内容或漏写前者的文件头分隔符都失败，不误删同名对象。

#### 同批新增与移除后的残留引用

同一份 Semantic Delta 新增定义和 Contract 完整的 Element D，在 A 的 Definition 和 B 的示例中引用 D。存在性检查通过。移除 D 时，即使只剩未修改的 B 还引用它，校验仍失败；同名 Kind 或普通文档链接都不能补足这个目标。

#### 结构校验与写作要求不同

Element 只有一个自行命名、正文完整的 Section，没有示例，结构校验通过；整个 Contract 缺失则失败。其余结构合法时，示例写在其他 Section、`Key Examples` 只有自身正文，或有标题的示例正文为空，都不单独报错。

#### 先后次序成环

项目声明了 `precedes`，A、B、C 都存在。A `precedes` B，B `precedes` C，C `precedes` A。运行 `xirang model check` 失败，报告 `RELATIONSHIP_PRECEDES_CYCLE`，指出环路 `A` → `B` → `C` → `A`。若 A `precedes` A，则报告同一错误，环路为 `A` → `A`。

### Section: 两个逻辑分区

current Semantic Model 完整保存在 `.xirang/model/`。分区决定对象类别和记法，分区内可以有子目录。表中路径只是默认命名，实际文件名和分区内的位置不决定标识或层级。

| 分区 | 每个文件表达什么 | 默认命名 |
|---|---|---|
| `elements/` | 一个 Markdown 文件包含一个 [Element](element:hierarchical-elements) 的 Declaration 和 Contract。 | `elements/<identity>.md` |
| `relationships/` | 一个 YAML 文件包含一个 [Relationship Kind](element:relationships) 的声明及其全部实例。 | `relationships/<identity>.yaml` |

[Candidate](element:candidate) 采用相同的分区和记法。[Semantic Delta](element:semantic-delta) 在相应分区按操作类型表达改动。对三种来源，记法与分区不符均报错，不尝试按另一类别解析。以下记法均不受支持：模型源文件中的 `entity`、Element 的 `kind`、缺少顶层 `identity` 或在实例中写 `kind` 的关系文件，以及 `metamodel/` 内的模型源文件。指出实际位置、不支持的记法与应采用的写法，不静默跳过或自动转换。空的 `metamodel/` 或仅含 `.gitkeep` 不因此报错。

除此之外，模型目录中分区外的内容不属于模型，不读取、不报错、不删除。
