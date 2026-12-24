---
entity: element-declaration
identity: semantic-model
kind: element
parent: semantic-objects
definition: "Semantic Model 是项目意图的完整结构化规范表达。它在不同抽象层级表达项目应该是什么，包括项目的设计原则、概念、职责、关系、行为与约束。\n\n它让用户以更少的注意力理解、讨论和决策项目，让 Agent 据此理解项目、形成和判断方案、实现、验证和演进项目，使项目成果与项目意图保持一致。"
---

## Contract

### Section: 完整表达项目语义

Semantic Model SHALL 在可扩展 Metamodel 约束下，以按项目需要逐层精化的 Hierarchical Elements 与显式 Relationships 完整表达项目意图。用户与 Agent 无须猜测模型层级、契约与关系，在各自关注的抽象层级都能判断 Elements 如何关联、各自承担什么职责、在何种条件和约束下必须保证什么结果，包括影响判断的重要例外。完整性不要求穷举满足同一承诺的内部实现步骤。

项目意图是用户意图中关于项目应该是什么的全部内容。它经过讨论、设计、决策和演进逐渐形成，不是某一次用户输入的直接映射。

遵循明确的实现约束。保持目标语义的常规、稳定、低影响细节可按项目惯例推导并说明依据。合理选择会导致实质不同的用户可观察结果、用户义务、风险或架构取舍时，须先请用户裁决，将结论按性质落实到相应语义或设计制品。

从模型整体看，各层局部内容的归属、详略与主次 SHALL 符合该层对整体的贡献。项目长期遵守的约束由模型表达；仅对一次演进有效的决定由 [Change Plan](element:change-plan) 承载。维护者在演进完成后可以改变而不违背持续意图的实现选择，本身不构成项目规范。

Semantic Model SHALL 既描述已经确定的产品设计，也为尚未确定的产品设计提供依据。影响多处设计、需要持续遵守的上层意图由模型表达，即使它不直接呈现给产品使用者。判断一项意图是否属于模型时，看未来再次面对不同的设计问题时，用户是否仍然希望 Agent 依据它作出判断：是则由模型表达；只解释本次选择、换一种方案仍完全符合用户意图的理由，由 Change Plan 承载。某个做法将来可能被复用，本身不使它成为规范。不要求项目建立专门的设计原则 Element 或采用固定结构。

单次演进的 Semantic Delta、Change Plan 与落实意图的 Realization 过程不属于 Semantic Model。

### Section: 使用稳定 identity

Semantic Model SHALL 只以稳定 identity 引用语义对象，且文件路径、目录结构与语法位置 SHALL NOT 构成 identity 或层级语义。

- **移动存储单元**

  - 一个语义实体的文件被移动但 identity 与内容不变
  - 模型语义保持不变

### Section: 使用 Element 存储单元

`elements` 中每个 Markdown 单元 SHALL 表达一个 Element Declaration 及其至多一个 Element Contract。

- **加载 Element 单元**

  - CLI 读取 `elements` 分区中的 Markdown 单元
  - 它联合 frontmatter Declaration 与正文 Contract 构建一个 Element

### Section: 使用 Metamodel 存储单元

`metamodel` 中每个 Markdown 单元 SHALL 表达一个 Element Kind 或 Relationship Kind。

- **加载 Kind 单元**

  - CLI 读取 `metamodel` 分区中的 Markdown 单元
  - 它依据 entity 加载一个 Kind

### Section: 使用 Relationship 列表容器

`relationships` 文件 SHALL 仅作为任意多条 Relationship 的结构化列表容器。

- **重组 Relationship 文件**

  - Relationship entries 在容器文件之间重新分组但三元组集合不变
  - 模型语义保持不变

### Section: 自声明实体类型

除 Relationship 容器文件外，每个 Markdown 单元 SHALL 在 frontmatter 以 `entity` 声明自身类型；分区 SHALL NOT 决定 entity type，错置单元 SHALL 按自声明解析并产生 `UNIT_PARTITION_MISMATCH` warning。

- **Element 单元位于错误分区**

  - 一个自声明 `element-declaration` 的单元出现在非 `elements` 分区
  - 加载器按 Element 解析、报告 warning，且不因该 warning 判定模型无效

### Section: 约束 Identity 语法

持久 identity SHALL 匹配 `[A-Za-z0-9._-]+`，SHALL NOT 包含路径分隔符或文件系统保留字符。

- **Identity 含路径分隔符**

  - 一个模型实体声明不合法 identity
  - CLI 拒绝该模型

### Section: 保持 Kind Identity 全局唯一

Element Kind 与 Relationship Kind identities 在 Metamodel 内 SHALL 全局唯一。

- **两类 Kind 使用相同 Identity**

  - Metamodel 声明重复 Kind identity
  - CLI 拒绝该模型

### Section: 不回写生成期结构

生成期局部名与嵌套结构 SHALL NOT 回写 Semantic Model。

- **派生局部名**

  - 生成器为当前输出分配局部名
  - 该名称不成为持久 identity

### Section: 只以 Identity 建立引用

`parent`、Relationship endpoints、Kind 的 `parents`、`children`、`sourceKinds`、`targetKinds` SHALL 只引用对应语义对象的 identity。

- **被引用单元改名**

  - 一个存储文件改名但其中实体 identity 不变
  - 全部语义引用仍解析到同一实体

### Section: 建立 Identity Source Index

加载器 SHALL 以 entity type 与 identity 共同建立 `(entity type, identity) → source module` 索引；同一 identity 在不同实体类型下 SHALL 分别定位到各自的存储单元。

- **定位语义实体来源**

  - CLI 需要读取或重写一个实体
  - 它 SHALL 按该实体的 entity type 与 identity 通过索引定位对应存储单元

- **跨类型同名单元各自定位**

  - 模型同时包含同名 element 与 element-kind
  - CLI 通过索引定位其中任一实体
  - SHALL 定位到该实体所属类型的存储单元
  - MUST NOT 定位到另一类型实体的存储单元

### Section: 保持文件组织非规范

目录内文件名与位置 SHALL 只作为组织约定；默认可使用 `elements/<identity>.md`、`metamodel/<kind identity>.md` 并按 Relationship Kind 分组容器，但偏离默认 SHALL NOT 改变模型语义。

已初始化工作区按三个逻辑分区的语义内容读取。不存在的分区目录 SHALL 按该分区没有语义对象处理；整个 Semantic Model 目录不存在、分区全空或只剩 `.gitkeep` 时，都是可继续建模的有效空模型。占位文件不参与语义，Build 与 Change 不为保留空目录生成 `.gitkeep`，已有占位无需清理。受管路径不安全、内容不可读取或解析失败须报告实际错误，不得当作零对象。

- **使用非默认文件名**

  - 有效单元使用不同文件名
  - 加载与模型比较依据 entity 和 identity 正常处理该单元

- **Git 检出不要求空分区目录**

  - 已有合法根 Element 和 Kind，Git 检出后没有 `relationships/`：模型有效，读作零条关系，不必补目录。
  - 若实际存在一条指向不存在 Element 的关系，校验须报告端点错误；不能用空分区规则跳过该关系。

### Section: 保持 Section Name 唯一

同一 Element Contract 内的 Section names SHALL 唯一。

- **Contract 包含重名 Sections**

  - Validator 发现同一 Element Contract 中两个 Sections 使用相同 name
  - Validator 返回 `SECTION_NAME_DUPLICATE` error

### Section: 验证 Element Kind 引用

每个 Element Declaration 的 `kind` SHALL 引用已声明的 Element Kind。

- **Element 使用未声明 Kind**

  - Validator 无法在 Metamodel 中解析 Element 的 kind
  - Validator 返回 `ELEMENT_KIND_UNKNOWN` error

### Section: 验证 Relationship Kind 引用

每个 Relationship 的 `kind` SHALL 引用已声明的 Relationship Kind。

- **Relationship 使用未声明 Kind**

  - Validator 无法在 Metamodel 中解析 Relationship 的 kind
  - Validator 返回 `RELATIONSHIP_KIND_UNKNOWN` error

### Section: 验证 Kind Constraint 引用

Element Kind 的 `parents`、`children` 与 Relationship Kind 的 `sourceKinds`、`targetKinds` SHALL 只引用已声明的 Element Kinds；该引用闭包 SHALL NOT 要求 `parents` 与 `children` 机械对称。

- **Constraint 引用未声明 Kind**

  - Validator 在任一 Kind constraint 字段发现无法解析的 identity
  - Validator 返回 `KIND_REFERENCE_UNKNOWN` error

### Section: 保持 Identity 命名空间独立

Semantic Model SHALL 将 identity 唯一性约束在各自的实体类型命名空间内：Element identity、Metamodel Kind identity（Element Kind 与 Relationship Kind 共用）SHALL 各自独立；不同命名空间使用相同 identity SHALL 合法，MUST NOT 被报告为冲突，且引用 SHALL 按字段的实体类型解析。

- **Element 与 Element Kind 跨类型同名**

  - 模型同时包含 element-declaration `implementation` 与 element-kind `implementation`
  - CLI 加载该模型
  - 两个实体 SHALL 各自独立存在且 MUST NOT 产生冲突诊断
  - Element 的 `kind` 引用 SHALL 解析到 element-kind，引用 MUST NOT 因同名而解析到另一类型的实体

### Section: 正文中的 Element 引用

复用另一 Element 的语义时，作者 SHALL 在 Definition 或 Section 正文（包括示例）中以 `[label](element:<identity>)` 表达引用，由上下文说明具体适用内容。仅提及概念可按阅读需要链接。引用只指向 Element，不指向 Section，不自动继承整个 Contract 或建立类型化关系。

按 Markdown 链接目的地直接解析稳定 identity。标题不承载引用；文档路径、外部链接及代码或注释中的示范文本不参与。目标不必有 Contract，移动文件、拆分其 Section 或在 Change 中使用同一引用均不改变所指。

### Section: 用户元数据

Element Declaration 与 Element Kind 的顶层 frontmatter 中，框架不认识的字段属于用户元数据，不构成模型语义。读取 current Semantic Model 与 Candidate 时 SHALL 忽略这些字段，不因此拒绝输入。CLI 不维护用户元数据，也不承诺保留，重写所在单元时可以丢弃。Semantic Delta 不接受用户元数据。框架已识别的字段仍按其定义、类型和适用限制处理。

### Section: 完整三分区持久化

Semantic Model SHALL 完整持久化于 `.xirang/model/` 的 `metamodel`、`elements` 与 `relationships` 三个逻辑分区。只按存在的模型单元持久化语义，不要求为零对象的分区保留物理目录。`.xirang/model/` 中三个分区以外的目录与文件（包括早期版本的 `views/`）不属于 Semantic Model，CLI 不读取、不报错，也不删除。

- **加载 current Semantic Model**

  - CLI 读取 `.xirang/model/`
  - CLI 联合三个分区构建完整模型

### Section: Key Examples

#### 具体设计与它所依据的原则

- 一条面向 Agent 的命令默认只展开前三层，并保留继续展开的线索，这是一项具体设计
- 设计另一条面向 Agent 的命令时，仍依据执行者当前判断所需的信息和注意力投入取舍内容，不从前一条命令推出它也应当展示三层

#### 遗漏意图与多加约束

用户要求数据在应用重启后仍然存在，不关心存储方式。模型允许数据在重启后丢失，就遗漏了项目意图；模型规定必须使用 SQLite，就施加了项目意图并不要求的约束，因为其他存储方案同样符合意图。

#### 读完整份 Contract 才能判断哪些规则无关

一个 Element 的 Contract 有十条规则，最终只有三条与本次 Change 有关。Agent 需要读完整份 Contract 才能确定另外七条无关时，辨识这七条也是寻找所需信息的过程，不能只根据最终用到了哪三条判断读取是否必要。

### Section: 模型质量的判断标准

评价 Semantic Model 的质量 SHALL 以它所要表达的项目意图为参照：

- **恰好表达项目意图。** 一个项目符合 Semantic Model，当且仅当它符合项目意图。符合模型的项目都符合项目意图，模型就没有遗漏；符合项目意图的项目都符合模型，模型就没有施加项目意图并不要求的约束。
- **不以特定结构评价。** 不同的模型可以有不同的组织形态。评价的依据是它能否良好地表达项目意图，而不是是否采用某种结构。
- **演进不降低质量。** 项目意图变化时，模型准确表达变化后的意图，保留仍然有效的意图，并按需重新抽象，调整概念边界、职责、层级和关系。模型的组织服务于当前的项目意图，不应过度受意图到达顺序的影响。对于相同的项目意图，经过多次 Change 演进的模型与一次建成的模型应当质量相当，不要求结构相同。
- **在具体的 Change 中提供必要且充分的信息。** 模型为 Agent 提供的工作信息是否必要且充分，放到具体的 Change 中评价。评价必要性时，Agent 为找到和辨识这些信息而付出的认知成本也计算在内。
- **降低认知成本。** 在满足以上各项的基础上，尽量降低用户与 Agent 理解、寻找、辨识和使用项目知识的认知成本。
