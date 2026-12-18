---
entity: element-declaration
identity: authoring-conventions
operation: MODIFIED
kind: element
parent: references-home
title: 共享语义写作指导
definition: |-
  共享语义写作指导规定如何把项目意图组织为可独立理解、相互协调、可持续维护的模型。它面向建模与演进中的作者；业务行为的推演由专用指导细化，工作面的安装与载入由参考交付机制负责。
---

## ADDED Sections

### Section: 整体与局部

Agent SHALL 从模型整体自顶向下理解各层的职责与贡献。Change 决定哪些语义需要变化，目标模型中各对象的职责决定如何组织、详略和主次。以不了解本次变更的读者视角联合审阅每个受影响 Element 的声明与契约，核对读者会理解的主要职责、对整体的贡献及各项承诺的相对重要性。

沿 [层级](element:hierarchical-elements) 按需精化。设想单独的 Definition 会定义什么：独立概念及其边界可成为子 Element；当前概念必须满足的要求按机制写成 Section。复用已有的概念、规则和行为，将多处独立表达的共同知识归到适当抽象。依赖其他 Element 的语义时使用[模型的引用记法](element:semantic-model)，以自然的标签及上下文说明借用什么、如何适用。当前层级的承诺仍须独立可判断。

### Section: 承诺的范围与强度

Agent SHALL 按用户意图和适用项目要求，检查措辞在正常与极限条件下实际要求的结果。澄清有实质差别的读法，补足有依据的细节，未决取舍交用户判断。职责排除以界定边界所需为限。

判断某个途径能否在 Change 完成后换用而不违反项目仍然成立的意图。表达不依赖途径的保证；途径本身也是持久要求时才作为规范。一次性约束、方案与选择理由写进设计。按 [验收案例](element:acceptance-case) 的信息贡献检查规则与案例的组合，保留已确认场景。

## MODIFIED Sections

### Section: semantic-model instruction 区分结构 token 和填充 prose

写作指导 SHALL 区分结构标记与自然语言。`### Section:`、`#### Acceptance Case:`、`Key Acceptance Cases`、修改语、identity、schema keys、路径、命令及代码标识保留原文；自然语言遵循有效 proseLanguage。MODIFIED Section 使用准确的原有标题。

### Section: 模型演进中的目标表达

Agent SHALL 先依据预期改进识别必须修改的 Element。沿层级、类型化关系、显式引用和搜索结果追查对象内外的影响，包括定义变化的使用方、规则与案例的相互影响。重审抽象层次和职责归属；为层级不能表达的实际协作、依赖与约束维护 [Relationships](element:relationships)，不从链接增减推断关系。

在这些必须修改的对象内同步维护过时、不完整或不协调的语义与组织，审阅时说明额外修订。仅作为上下文阅读的对象不因此进入差量。表达准确且适合本层时沿用原文，包括用户原话。迁移、合并、拆分与移除时逐一辨别承诺是转移还是终止；保留仍适用的条件、数值、例外、时序与确认案例。重构或文件删除不授权取消承诺。

### Section: Key Acceptance Cases

撰写者 SHALL 区分实现取舍与规范承诺，保留可判定的行为。
#### Acceptance Case: 实现方案排除的归属
用户仅在本次预览方案中排除自研 HTTP 服务。该取舍写入设计，不据此禁止项目将来采用这种服务。
#### Acceptance Case: 迁移职责后查找仍陈述旧要求的 Contract
失败后的增量复审改由 Reviewer 自行重读失败提交到 HEAD 的差异。起草时，Agent 除修改 `quality-orchestration` 中该流程的 Section 外，还查到 `agent-prompt-guidance` 未改动的 Section「修正审查 reference」与 `references-home` 的 Business Logic 仍要求协调者在续用消息里交代检查方法，一并修订为：协调者只发送失败 findings 与所在提交，Reviewer 自行重读差异并判断修正结果。首次送审前，目标模型中不再同时存在两份相反的要求。
#### Acceptance Case: 逐层精化与指定深度
仅要求层级能按项目需要精化时，写明按需精化，不从中推出支持无限深度。若项目明确要求支持 10000 层，完整保留该承诺，不能因使用罕见而自行降低。

#### Acceptance Case: 共享判定和入口职责

多个入口使用统一版本判定。仅比较规则变化时，修改负责判定的机制；归档读者仍能判断告警方向及操作是否继续，无须阅读比较算法。若某入口的回退条件改变，则维护该入口自己的承诺。

#### Acceptance Case: 长期要求与本次路径

本次选择逐段 `lstat` 来保证证据可读、安全并能诊断失败，模型保留保证，方案保留选型。若用户另要求所有入口始终由统一组件判定，后者也是模型中的架构约束。

### Section: Structured Format for Behavioral Contracts

Element Contracts SHALL 使用一致、可解析的结构与规范关键词；每份 Contract 通过其宿主 Element 单元自声明绑定唯一 owner。

- 在 Element Contract 中记录规范语义时，SHALL 使用 level-3 heading 格式 `### Section: <标题>`，并紧跟 SHALL 或 MUST 语句描述目标行为或保证。
- Section 标题 SHALL 描述持久、可验证的规范承诺，并保持简洁。
- Section 正文 SHALL 使用最能完整表达该大点语义的载体；规范 SHALL NOT 强制单一载体，也 SHALL NOT 要求固定的子标题结构。组内 MAY 使用自定子标题组织内容，子标题不构成 identity。
- 承载关键验收用例时，SHALL 使用 `#### Acceptance Case: <名称>` 表达该用例，为验收与验证提供具体依据。
- Acceptance Case SHALL 表达可观察的验收结果，仅针对本次演进的实现选择与排除、方案取舍及其理由由 `design.md` 承载，实施工作由 `tasks.md` 承载。

编写示例代码 SHALL 使用 Markdown 代码围栏。关键词写在 Section 自身的 Markdown 正文里，不依赖链接标题或原始 HTML 节点；链接标签可以承载规范正文。Markdown 块外的普通段落按正文理解，不按 HTML 标签推断作者意图。

## REMOVED Sections

### Section: Behavior-First Specification Boundary

### Section: Proposal 格式

### Section: 精简 Contract 表达
