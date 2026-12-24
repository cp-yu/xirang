---
entity: element-declaration
identity: authoring-conventions
kind: element
parent: guidance
definition: 共享语义写作指导规定如何把项目意图组织为可独立理解、相互协调、可持续维护的模型。它面向建模与演进中的作者；业务行为的推演由专用指导细化，Agent 工作台的安装与载入由参考交付机制负责。
---

## Contract

### Section: Progressive Rigor

息壤 conventions SHALL 默认保持轻量，只在风险或协调复杂度要求时按比例提升严谨度。

- **Routine change specification**
  - change 是本地且低风险
  - authors 使用简洁、behavior-first Sections，最小仪式

- **High-risk or cross-boundary change specification**
  - change 跨团队、跨仓库、破坏 API contract、迁移密集或安全/隐私敏感
  - authors 按比例增加细节与显式验证期望

### Section: Structured Format for Behavioral Contracts

Element Contracts SHALL 使用一致、可解析的结构；每份 Contract 通过其宿主 Element 单元自声明绑定唯一 owner。

- 在 Element Contract 中记录规范语义时，SHALL 使用 level-3 heading 格式 `### Section: <标题>`，正文直接陈述目标行为或保证。
- Section 标题 SHALL 描述持久、可验证的规范承诺，并保持简洁。
- Section 正文 SHALL 使用最能完整表达该 Section 语义的载体；规范 SHALL NOT 强制单一载体，也 SHALL NOT 要求固定的子标题结构。组内 MAY 使用自定子标题组织内容，子标题不构成 identity。
- 需要具体情境补足规则时，SHALL 在 `### Section: Key Examples` 中以按情境命名的四级标题写出 [示例](element:example)。
- 示例 SHALL 表达可观察的结果，仅针对本次演进的实现选择与排除、方案取舍及其理由由 `design.md` 承载，实施工作由 `tasks.md` 承载。

编写示例代码 SHALL 使用 Markdown 代码围栏。Markdown 块外的普通段落按正文理解，不按 HTML 标签推断作者意图。

### Section: Header-Based Section Identification

Section 标题 SHALL 作为 current Semantic Model 与 change-local 源之间的 unique identity。Section operation vocabulary SHALL 只有 `ADDED`、`MODIFIED`、`REMOVED`。

- 处理 delta changes 时，SHALL 使用 normalized exact `### Section: <标题>` header 匹配；normalization SHALL 为 trim 后 case-sensitive equality。
- Section 标题变化时，change SHALL 在 REMOVED section 声明 old title，并在 ADDED section 包含 new title 的完整目标 Section；MUST NOT 使用 `## RENAMED Sections`，因为标题即 identity。
- 创建或修改 Sections 时，target Contract 内 SHALL 不存在 duplicate normalized headers；validation SHALL 将 duplicates 报为 error。

### Section: 变更内 Contract 表达目标稳态

Change-local Section Entries SHALL 使用 ADDED、MODIFIED、REMOVED。ADDED/MODIFIED 携带目标状态下成立的完整内容；正文不承载相对其他状态的变更叙述，MODIFIED 保留该目标中仍成立的内容（包括示例）及 exact Section title。REMOVED 只声明所移除 Section 的 identity，不携带正文、理由或迁移安排；这些安排属于 Change Plan。

示例是宿主 Section 的普通正文，不独立携带操作类型；目标中不存在的示例在完整目标 Section 中省略。

- 删除一个 Section：REMOVED 只含其标题；Expected Model 不保留该 Section 或删除叙述。
- 修改一个 Section 并取消其中一个示例：目标正文直接表达仍成立的承诺和示例。
- 改名 Section：REMOVED 声明旧标识，ADDED 声明新标识及完整目标内容。

### Section: semantic-model instruction 区分结构 token 和填充 prose

写作指导 SHALL 区分结构标记与自然语言。`### Section:`、`Key Examples`、操作类型、identity、schema keys、路径、命令及代码标识保留原文；自然语言遵循有效 proseLanguage。MODIFIED Section 使用准确的原有标题。

### Section: Change Review 使用统一 Diff IR

系统 SHALL 通过同一 Diff IR 支持 Agent 与用户审阅 active change 的 effective semantic changes。

- **审阅变化**
  - 审阅一个 active change
  - Agent 与用户 MAY 使用 `xirang expected <name>` 查看改动索引与计数

- **Review projections 一致**
  - 同一 current Semantic Model 与 change inputs 未变化
  - CLI 与 JSON SHALL 使用一致的 identities、operations、counts 与 diagnostics

### Section: Verb–Noun CLI Command Structure

CLI 命名指导 SHALL 优先采用动作明确的顶层命令；具有内聚生命周期的持久资源可使用稳定名词命名空间，命名空间只聚合该资源的相关操作。

- setup 表达工作区初始化动作。
- candidate init/status/check/promote 聚合 Candidate 生命周期。
- 未注册命令应报告不存在，不隐式转发到其他操作。

### Section: 模型演进中的目标表达

Agent SHALL 先依据预期改进识别必须修改的 Element。沿层级、类型化关系、显式引用和搜索结果追查对象内外的影响，包括定义变化的使用方、规则与示例的相互影响。重审抽象层次和职责归属；为层级不能表达的实际协作、依赖与约束维护 [Relationships](element:relationships)，不从链接增减推断关系。

在这些必须修改的对象内同步维护过时、不完整或不协调的语义与组织。归并本次新增或修改的概念与规则时，重复表述它们的其他 Element 同样需要修改。审阅时说明额外修订。表达准确且适合本层时沿用原文，包括用户原话。迁移、合并、拆分与移除时逐一辨别承诺是转移还是终止；保留仍适用的条件、数值、例外、时序与已确认示例。重构或文件删除不授权取消承诺。

### Section: Key Examples

撰写者 SHALL 区分实现取舍与规范承诺，保留可判定的行为。

#### 实现方案排除的归属

用户仅在本次预览方案中排除自研 HTTP 服务。该取舍写入设计，不据此禁止项目将来采用这种服务。

#### 迁移职责后查找仍陈述旧要求的 Contract

失败后的增量复审改由 Reviewer 自行重读失败提交到 HEAD 的差异。起草时，Agent 除修改 `quality-orchestration` 中该流程的 Section 外，还查到 `quality-collaboration-guidance` 未改动的 Section「修正审查 reference」与 `shared-references` 的 Business Logic 仍要求 Agent 在续用消息里交代检查方法，一并修订为：Agent 只发送失败 findings 与所在提交，Reviewer 自行重读差异并判断修正结果。首次送审前，目标模型中不再同时存在两份相反的要求。

#### 逐层精化与指定深度

仅要求层级能按项目需要精化时，写明按需精化，不从中推出支持无限深度。若项目明确要求支持 10000 层，完整保留该承诺，不能因使用罕见而自行降低。

#### 共享判定和入口职责

多个入口使用统一版本判定。仅比较规则变化时，修改负责判定的机制；归档读者仍能判断告警方向及操作是否继续，无须阅读比较算法。若某入口的回退条件改变，则维护该入口自己的承诺。

#### 长期要求与本次路径

本次选择逐段 `lstat` 来保证证据可读、安全并能诊断失败，模型保留保证，方案保留选型。若用户另要求所有入口始终由统一组件判定，后者也是模型中的架构约束。

#### 分解方法与缺口

Contract-only 修改不读分解方法；结构工作取得配置路径后文件不可读，则停止该工作；用户创建方法时加载编写指导并保存独立项目文件。

#### 默认和用户分解方法

默认方法文件可读并支持按项目需要逐层精化；配置其他合法方法路径时入口读取该路径，不用默认内容覆盖。

### Section: 整体与局部

Agent SHALL 按 [Semantic Model](element:semantic-model) 的归属标准判断一项意图是否由模型表达，包括不直接呈现给产品使用者的设计原则。Change 决定哪些语义需要变化，目标模型中各对象的职责决定如何组织、详略和主次。以不了解本次变更的读者视角联合审阅每个受影响 Element 的声明与契约，核对读者会理解的主要职责、对整体的贡献及各项承诺的相对重要性。

沿 [层级](element:hierarchical-elements) 按需精化，概念与规则写在哪里按其中的「概念与规则的归属」决定；Contract 按 [Section](element:section) 的标准划分。identity 的命名、改名与 Definition 的开头遵循 [Element Declaration](element:element-declaration)，使读者能从名称与 Definition 判断是否展开其下的分支。复用已有的概念、规则和行为。依赖其他 Element 的语义时使用[模型的引用记法](element:semantic-model)，以自然的标签及上下文说明借用什么、如何适用。当前层级的承诺仍须独立可判断。命令、路径、字段名等具体细节写在负责它的 Element 中；其他位置引用概念或链接该 Element，只在承诺或示例依赖确切值时重复该值。

### Section: 承诺的范围与强度

Agent SHALL 按用户意图和适用项目要求，检查措辞在正常与极限条件下实际要求的结果。澄清有实质差别的读法，补足有依据的细节，未决取舍交用户判断。职责排除以界定边界所需为限。

Contract 写明的内容都具有约束力。明确写出允许与禁止的行为和结果；承诺使用确定的表述，取决于情况时写明条件；存在多种可能结果时，区分用户意图允许的灵活空间与尚未决定的事项。

判断某个途径能否在 Change 完成后换用而不违反项目仍然成立的意图。表达不依赖途径的保证；途径本身也是持久要求时才作为规范。一次性约束、方案与选择理由写进设计。按 [示例](element:example) 的信息贡献检查规则与示例的组合，保留已确认示例。

### Section: 结构分解方法

仅在形成或重组层级时，SHALL 按 `xirang config project --read decomposition` 的输出取得有效方法；仅修改 Contract 时不加载它。框架的父子精化、同层单一维度、按需精化和用户授权纪律由共享语义写作指导承载，项目方法决定具体分解维度；不要求每层机械等待确认。无法读取配置选中的方法时停止结构工作，不替换方法。

默认分解方法按领域概念、能力或用户目标按项目需要逐层精化结构，区分有语义边界的 Perspective，使用类型化 Relationships 表达跨视角联系，在 Kind 不足时扩展元模型；不限制 C4 或固定层数。用户显式项目方法优先，框架身份、父子精化、同层单一维度、按需精化与确认纪律由共享语义写作/工作流承担。本项目方法保留 semantic-objects/realization 及 realization-process/collaboration-structure 维度，项目专属划分不成为所有项目默认要求。

创建或修改项目方法时取得分解方法编写指导。方法是项目维护的独立 Markdown，通过 `decomposition` 选择。日常使用方法不预加载编写指导，不修改受管默认文件替代自定义方法。

### Section: 从两个方向形成抽象

Agent SHALL 从整体和具体要求两个方向形成抽象，使两者相互校正：

- 从整体出发，在每个抽象层级明确整体承担什么职责、各部分如何贡献。
- 从具体要求出发，归纳它们共有的概念与规则。

归纳出的概念在结构中没有位置，或者结构中的职责没有具体要求支撑时，对照用户意图重新审视两者。明确各个抽象及其关系之后，再用层级表达精化，用 [Relationships](element:relationships) 表达协作与约束。

不同的抽象都符合已知要求，却会使项目承诺实质不同的行为时，构造能够区分它们的场景，依据用户意图决定。仍无法决定时，请用户说明该场景中应当发生什么，而不是请用户在抽象概念之间选择。

### Section: 归并共同的概念与规则

Agent SHALL 在新增或修改一个概念或规则时，归并模型中关于同一件事的表述，初次建模时同样适用：

1. 收集模型中关于同一件事的全部表述，不限于正在修改的 Element。
2. 逐条对照，包括它们在哪些条件下要求不同的结果，分开共同的部分和各自特有的内容，并判断共同的部分是否来自一条模型还没有表达的上层意图。
3. 共同的部分只表达一次，写在[概念与规则的归属](element:hierarchical-elements)所确定的位置。其他 Element 引用它，只保留自己特有的内容。

归并 SHALL 在同一个 Change 内完成。对概念或规则的每一部分，包括本次没有改变的部分，都要查出重复表述它的其他 Element。只移除重复，保留每个 Element 增加的内容，不顺带处理其中与此无关的问题。

以下内容不算重复：

- 引用共同的判定，并保留各自不同的操作限制。
- 父级在本层级的完整承诺。父子 Element 在各自层级如何表达，遵循 [Element Contract](element:element-contract)。
