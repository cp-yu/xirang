---
operation: MODIFIED
entity: element-declaration
identity: semantic-model
kind: element
parent: semantic-objects
title: Semantic Model
definition: Semantic Model 是项目用户意图的完整结构化规范表达，独立建模以统一声明项目是什么。它服务两个目标：让用户以更少的注意力在不同抽象层级理解、讨论和决策项目；让 Agent 据此导航、验证、实现和演进项目，使最终产品与模型保持一致。它包含 Metamodel、Hierarchical Elements 与 Relationships，不包含单次演进的 Semantic Delta、Change Plan 或落实这些意图的 Realization 过程。
---

## ADDED Sections

### Section: 完整三分区持久化

Semantic Model SHALL 完整持久化于 `.xirang/model/` 的 `metamodel`、`elements` 与 `relationships` 三个逻辑分区。只按存在的模型单元持久化语义，不要求为零对象的分区保留物理目录。`.xirang/model/` 中三个分区以外的目录与文件（包括早期版本的 `views/`）不属于 Semantic Model，CLI 不读取、不报错，也不删除。

- **加载 current Semantic Model**

  - CLI 读取 `.xirang/model/`
  - CLI 联合三个分区构建完整模型

## MODIFIED Sections

### Section: 完整表达项目语义

Semantic Model SHALL 在可扩展 Metamodel 约束下，以按项目需要逐层精化的 Hierarchical Elements 与显式 Relationships 完整表达项目用户意图。用户与 Agent 无须猜测模型层级、契约与关系，在各自关注的抽象层级都能判断 Elements 如何关联、各自承担什么职责、在何种条件和约束下必须保证什么结果，包括影响判断的重要例外。完整性不要求穷举满足同一承诺的内部实现步骤。

遵循明确的实现约束。保持目标语义的常规、稳定、低影响细节可按项目惯例推导并说明依据。合理选择会导致实质不同的用户可观察结果、用户义务、风险或架构取舍时，须先请用户裁决，将结论按性质落实到相应语义或设计制品。

从模型整体看，各层局部内容的归属、详略与主次 SHALL 符合该层对整体的贡献。项目长期遵守的约束由模型表达；仅对一次演进有效的决定由 [Change Plan](element:change-plan) 承载。维护者在演进完成后可以改变而不违背持续意图的实现选择，本身不构成项目规范。

### Section: 自声明实体类型

除 Relationship 容器文件外，每个 Markdown 单元 SHALL 在 frontmatter 以 `entity` 声明自身类型；分区 SHALL NOT 决定 entity type，错置单元 SHALL 按自声明解析并产生 `UNIT_PARTITION_MISMATCH` warning。

- **Element 单元位于错误分区**

  - 一个自声明 `element-declaration` 的单元出现在非 `elements` 分区
  - 加载器按 Element 解析、报告 warning，且不因该 warning 判定模型无效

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

### Section: 用户元数据

Element Declaration 与 Element Kind 的顶层 frontmatter 中，框架不认识的字段 SHALL 作为用户元数据保留在存储中，不构成模型语义。current Semantic Model、Candidate、Delta 的新增和修改均忽略其语义，不因有这些字段拒绝输入。框架已识别的字段仍按其定义、类型和适用限制处理。

## REMOVED Sections

### Section: 完整四分区持久化
### Section: 使用 Authored View 存储单元
### Section: 不以 LikeC4 持久化语义
### Section: 整体生成 LikeC4 缓存
### Section: 验证 Authored View 引用
