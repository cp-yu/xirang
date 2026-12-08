---
entity: element-declaration
identity: business-specification-standard
kind: element
parent: authoring-conventions
title: Business Specification Standard
definition: Business Specification Standard 定义业务规格类 Element Contract 的 4+N 内容结构，以四个必需 Section 承载范围、完整业务机制、异常防御与关键验收案例，并允许增加值得独立维护的规范大点。适用范围由 Element Kind 显式声明，CLI 校验必要结构，撰写者与审查者判断语义覆盖与正确性；框架概念及组织性 Element 不因具有 Contract 而自动适用。
---

## MODIFIED Sections

### Section: 适用范围显式声明

business-specification Contract SHALL 表达目标项目的功能行为、约束及可观察验收结果。Agent 在探索或编写 Element Contract 前 SHALL 根据其目标承诺判断是否属于此类 Contract，不以既有 Kind 缺少格式声明作为豁免，也不以 Element 的层级位置决定适用性。

承载 business-specification Contract 的 Element SHALL 使用同时声明 `contract: required` 与 `contractFormat: business-specification` 的 Kind；撰写者按目标语义更新既有 Kind 或声明合适的 Kind。此 Kind 的全部实例 SHALL 满足 4+N 结构。通用概念及组织性 Element 无需采用该格式；与承载 business-specification Contracts 的 Elements 并存时 SHALL 使用不同 Kinds。

Project Root MAY 直接承载 business-specification Contract，同时保留 Kind 的 `root: true` 和 Element 的 `parent: null`；Element identity SHALL 保持，不要求将 Kind 重命名为 business，也不为采用该格式强制增加子 Element。Root 在具有 children 后仍承载本层业务承诺时同样适用；通用 Root 不因位于根层级而自动成为业务规格，框架初始化不要求统一生成业务规格 Root。

CLI SHALL 根据 Kind 声明确定适用范围，SHALL NOT 从 identity、标题、路径或正文推测业务语义。未声明 contractFormat 的 Kind 保持通用 Contract 结构；声明未知格式或对业务规格声明 optional Contract SHALL 报错。

### Section: 验收案例作为 TDD 依据

Key Acceptance Cases SHALL 存在，且包含至少一个具备非空正文的 `#### Acceptance Case:`；第一个案例前保留对所验证承诺的简短说明。Acceptance Case SHALL 仅在该 Section 内使用，以具体条件、动作及可观察结果具体化 Business Logic 与 Edge Cases and Exception Handling 已定义的承诺：案例可由其中一项或多项适用规则推出，不必直接由 Business Logic 推出，并只补充机制未钉住的信息——用户确认的原样正反例及其数值、例外与时序，歧义规则的一种读法，或关键路径、边界值。案例不得引入独立语义，不得与机制冲突，也不得由实现反推预期结果；数量以足够指导验收为准，不按类型配额，不要求每个细节对应一个案例。

写不出有信息增量的案例时，依次判断机制是否缺少可观察结果、Element 是否实为概念或指导而非业务行为、本层是否没有独立可观察行为，并相应补全结果、改用非业务规格 Kind，或并入父或兄弟 Element。

tasks.md 的目标及验证方向与 TDD 测试 SHALL 追溯这些规范结果；缺少预期结果属于需要先解决的规格缺口，而不是由测试编写者自行补出业务决策。

### Section: 结构门禁与语义审查

CLI SHALL 对完整 Semantic Model 执行结构校验；验证 Change 时 SHALL 检查 Expected Semantic Model，不要求每份 Delta 重复携带未变动的基础 Sections。缺失、重复或正文为空的必需 Section、缺少或正文为空的 Acceptance Case、Acceptance Case 放在非专属 Section 中，均 SHALL 报错。

语义覆盖、规范正确性、+N 是否值得独立维护，以及 Acceptance Case 是否由机制推出并具有信息增量，SHALL 由撰写者与审查者判断，Build 的独立语义审查复核这些判据；结构通过不代表语义正确。完整标准由 `.xirang/references/model/business-specification.md` 承载。Build、Explore、Propose 与 Snack 工作面 SHALL 在探索或编写 Element Contract 前提供 business-specification Contract 的定义并要求判断；目标承诺属于该类 Contract，或宿主 Kind 已声明 `contractFormat: business-specification` 时，SHALL 读取完整标准。common 的按需加载索引 SHALL 以探索或编写 business-specification Contract 为入口，完整触发条件由共享阶段入口表达。自然语言 SHALL 使用 business-specification Contract 指代该类 Element Contract，不作为与 Contract 并列的语义对象；机器字段、文件路径及 `## Specification` 记法保持。Apply 消费 Contract 的目标语义，不加载 4+N 撰写规则。

## ADDED Sections

### Section: 4+N 内容结构

业务规格类 Contract SHALL 包含以下四个标题完全一致的英文 Section，标题 SHALL NOT 随正文语言翻译，每个 Section SHALL 具有非空正文。同一层级的每条规则只在负责的 Section 中表达一次；精简表达不放松这一结构，条件、数值、例外与时序完整保留。

- `Scope and Non-goals`：只写本 Element 的职责及澄清边界所必需的排除，不复述完整管线，不承载整个 Change 的目标、非目标或实现选型。
- `Business Logic`：在宿主 Element 的抽象层级完整表达相关联的业务机制及其约束。同一机制的条件、顺序与结果在本 Section 内组织，不因存在工程特征而自动拆成额外 Sections。内部可用无 identity 的子标题自顶向下组织，并自由使用文字、伪代码、表格、公式、状态图、流程图等载体，图与其解释的机制放在一起；实现选型与实现理由属于 design.md。
- `Edge Cases and Exception Handling`：补充适用的极值、空值、资源缺失或耗尽、安全防御和故障处理结果，可使用表格或等价载体，并与 Business Logic 保持一致；不适用的类别不虚构义务，无额外适用异常时仍在正文说明。
- `Key Acceptance Cases`：按「验收案例作为 TDD 依据」承载关键验收案例。

业务目标 SHALL 由 Declaration 的 `definition` 表达，不作为第五个基础 Section；Definition 保持完整概念定义，不退化为一句用途摘要。

+N Section 标题不受固定命名约束；只有具有值得独立维护边界的机制才提升为额外 Section，不按步骤、规则或工程特征机械拆分。撰写者与审查者 SHALL 检查适用的状态、并发、时序、外部依赖与降级内容是否得到完整表达，但不要求这些特征各占一个 Section。父子 Contract 在不同抽象层级的必要覆盖保持完整。


### Section: Key Acceptance Cases

格式适用性 SHALL 取决于目标承诺，而不是根层级。

#### Acceptance Case: AirwayManagementDevice 根节点承担业务承诺

AirwayManagementDevice 仅有 `project.root`，使用未声明 contractFormat 的 project Kind，新增 Contract 规定输入消抖、脉冲波形及启停行为。Agent 判断其属于 business-specification Contract，读取完整标准，并在有写权限的编译阶段为项目内 project Kind 声明 `contract: required` 与 `contractFormat: business-specification`；保留 `project.root`、`parent: null` 与 Kind 的 `root: true`，目标 Contract 使用四个固定基础 Section，不要求额外创建子 Element 或改名 Kind。以后新增 children 时，Root 自身层级的业务承诺继续保留。

## REMOVED Sections

### Section: 四个固定基础 Section

### Section: 关联业务机制集中表达

### Section: 按独立维护边界增加大点

### Section: 边界与异常显式表达

### Section: 职责边界与同层精简
