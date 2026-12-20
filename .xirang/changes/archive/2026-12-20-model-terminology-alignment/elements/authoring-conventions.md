---
operation: MODIFIED
entity: element-declaration
identity: authoring-conventions
kind: element
parent: references-home
title: 共享语义写作指导
definition: 共享语义写作指导规定如何把项目意图组织为可独立理解、相互协调、可持续维护的模型。它面向建模与演进中的作者；业务行为的推演由专用指导细化，Agent 工作台的安装与载入由参考交付机制负责。
---

## MODIFIED Sections

### Section: Structured Format for Behavioral Contracts

Element Contracts SHALL 使用一致、可解析的结构；每份 Contract 通过其宿主 Element 单元自声明绑定唯一 owner。

- 在 Element Contract 中记录规范语义时，SHALL 使用 level-3 heading 格式 `### Section: <标题>`，正文直接陈述目标行为或保证。
- Section 标题 SHALL 描述持久、可验证的规范承诺，并保持简洁。
- Section 正文 SHALL 使用最能完整表达该 Section 语义的载体；规范 SHALL NOT 强制单一载体，也 SHALL NOT 要求固定的子标题结构。组内 MAY 使用自定子标题组织内容，子标题不构成 identity。
- 需要具体情境补足规则时，SHALL 在 `### Section: Key Examples` 中以按情境命名的四级标题写出 [示例](element:example)。
- 示例 SHALL 表达可观察的结果，仅针对本次演进的实现选择与排除、方案取舍及其理由由 `design.md` 承载，实施工作由 `tasks.md` 承载。

编写示例代码 SHALL 使用 Markdown 代码围栏。Markdown 块外的普通段落按正文理解，不按 HTML 标签推断作者意图。

### Section: 变更内 Contract 表达目标稳态

Change-local Section Entries SHALL 使用 ADDED、MODIFIED、REMOVED。ADDED/MODIFIED 携带目标状态下成立的完整内容；正文不承载相对其他状态的变更叙述，MODIFIED 保留该目标中仍成立的内容（包括示例）及 exact Section title。REMOVED 只声明所移除 Section 的 identity，不携带正文、理由或迁移安排；这些安排属于 Change Plan。

示例是宿主 Section 的普通正文，不独立携带操作类型；目标中不存在的示例在完整目标 Section 中省略。

- 删除一个 Section：REMOVED 只含其标题；Expected Model 不保留该 Section 或删除叙述。
- 修改一个 Section 并取消其中一个示例：目标正文直接表达仍成立的承诺和示例。
- 改名 Section：REMOVED 声明旧标识，ADDED 声明新标识及完整目标内容。

### Section: semantic-model instruction 区分结构 token 和填充 prose

写作指导 SHALL 区分结构标记与自然语言。`### Section:`、`Key Examples`、操作类型、identity、schema keys、路径、命令及代码标识保留原文；自然语言遵循有效 proseLanguage。MODIFIED Section 使用准确的原有标题。

### Section: Key Examples

撰写者 SHALL 区分实现取舍与规范承诺，保留可判定的行为。

#### 实现方案排除的归属

用户仅在本次预览方案中排除自研 HTTP 服务。该取舍写入设计，不据此禁止项目将来采用这种服务。

#### 迁移职责后查找仍陈述旧要求的 Contract

失败后的增量复审改由 Reviewer 自行重读失败提交到 HEAD 的差异。起草时，Agent 除修改 `quality-orchestration` 中该流程的 Section 外，还查到 `agent-prompt-guidance` 未改动的 Section「修正审查 reference」与 `references-home` 的 Business Logic 仍要求 Agent 在续用消息里交代检查方法，一并修订为：Agent 只发送失败 findings 与所在提交，Reviewer 自行重读差异并判断修正结果。首次送审前，目标模型中不再同时存在两份相反的要求。

#### 逐层精化与指定深度

仅要求层级能按项目需要精化时，写明按需精化，不从中推出支持无限深度。若项目明确要求支持 10000 层，完整保留该承诺，不能因使用罕见而自行降低。

#### 共享判定和入口职责

多个入口使用统一版本判定。仅比较规则变化时，修改负责判定的机制；归档读者仍能判断告警方向及操作是否继续，无须阅读比较算法。若某入口的回退条件改变，则维护该入口自己的承诺。

#### 长期要求与本次路径

本次选择逐段 `lstat` 来保证证据可读、安全并能诊断失败，模型保留保证，方案保留选型。若用户另要求所有入口始终由统一组件判定，后者也是模型中的架构约束。
