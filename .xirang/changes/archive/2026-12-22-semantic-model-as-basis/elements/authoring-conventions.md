---
operation: MODIFIED
entity: element-declaration
identity: authoring-conventions
kind: element
parent: guidance
definition: 共享语义写作指导规定如何把项目意图组织为可独立理解、相互协调、可持续维护的模型。它面向建模与演进中的作者；业务行为的推演由专用指导细化，Agent 工作台的安装与载入由参考交付机制负责。
---

## ADDED Sections

### Section: 结构分解方法

仅在形成或重组层级时，SHALL 按 `xirang config project --read decomposition` 的输出取得有效方法；仅修改 Contract 时不加载它。框架的父子精化、同层单一维度、按需精化和用户授权纪律由共享语义写作指导承载，项目方法决定具体分解维度；不要求每层机械等待确认。无法读取配置选中的方法时停止结构工作，不替换方法。

默认分解方法按领域概念、能力或用户目标按项目需要逐层精化结构，区分有语义边界的 Perspective，使用类型化 Relationships 表达跨视角联系，在 Kind 不足时扩展元模型；不限制 C4 或固定层数。用户显式项目方法优先，框架身份、父子精化、同层单一维度、按需精化与确认纪律由共享语义写作/工作流承担。本项目方法保留 semantic-objects/realization 及 realization-process/collaboration-structure 维度，项目专属划分不成为所有项目默认要求。

创建或修改项目方法时取得分解方法编写指导。方法是项目维护的独立 Markdown，通过 `decomposition` 选择。日常使用方法不预加载编写指导，不修改受管默认文件替代自定义方法。

## MODIFIED Sections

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

Agent SHALL 从模型整体自顶向下理解各层的职责与贡献。按 [Semantic Model](element:semantic-model) 的归属标准判断一项意图是否由模型表达，包括不直接呈现给产品使用者的设计原则。Change 决定哪些语义需要变化，目标模型中各对象的职责决定如何组织、详略和主次。以不了解本次变更的读者视角联合审阅每个受影响 Element 的声明与契约，核对读者会理解的主要职责、对整体的贡献及各项承诺的相对重要性。

沿 [层级](element:hierarchical-elements) 按需精化。设想单独的 Definition 会定义什么：独立概念及其边界可成为子 Element；当前概念必须满足的要求按机制写成 Section。identity 的命名、改名与 Definition 的开头遵循 [Element Declaration](element:element-declaration)，使读者能从名称与 Definition 判断是否展开其下的分支。复用已有的概念、规则和行为，将多处独立表达的共同知识归到适当抽象。依赖其他 Element 的语义时使用[模型的引用记法](element:semantic-model)，以自然的标签及上下文说明借用什么、如何适用。当前层级的承诺仍须独立可判断。命令、路径、字段名等具体细节写在负责它的 Element 中；其他位置引用概念或链接该 Element，只在承诺或示例依赖确切值时重复该值。
