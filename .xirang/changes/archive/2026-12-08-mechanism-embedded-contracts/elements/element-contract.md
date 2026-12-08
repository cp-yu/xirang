---
entity: element-declaration
identity: element-contract
kind: element
parent: hierarchical-elements
title: Element Contract
definition: Element Contract 定义 Element 在一个确定模型状态中、其自身抽象层级上的完整规范性语义。它以该模型状态自身为视角，描述 Element 承担的职责、提供的保证、遵循的约束与表现的行为，只包含在该状态下成立的语义，不包含相对于其他模型状态的变更叙述。
---

## MODIFIED Sections

### Section: 只表达当前模型状态

Element Contract SHALL 只包含其所在模型状态下成立的规范性语义，SHALL NOT 保留新增、修改、删除或历史过程叙述。某项语义不再属于目标状态时，更新后的 Contract 直接不再包含它，也不写「已删除」之类的说明；变化过程由 Change 承载。

### Section: 使用规范 Contract 结构

Element Contract 正文 SHALL 仅包含 `## Specification`，其下只以 `### Section:` 与 `#### Acceptance Case:` 构成结构；Element 的完整描述性概念语义由 Declaration Definition 承载。正文包含 Specification 之外的结构内容时，CLI SHALL 报告验证错误。Section 正文内部不受载体、结构或子标题形式限制。

Section identity 由宿主 Element identity 与 Section 标题共同确定：Element 内使用标题，跨模型全局寻址使用 `<element identity>#<title>`，Semantic Delta 据此唯一定位目标 Section。Formal 与 Delta SHALL 按相同 Markdown 结构读取同一 Section 及其 Acceptance Cases；注释、围栏等字面示例不产生结构。写入后回读的结构与预览一致，Formal 正文保留作者的 Markdown 原文。

### Section: 完整表达自身抽象层级语义

Element Contract SHALL 完整表达宿主 Element 在自身抽象层级承担的职责、保证、约束与行为：用户或 Agent 无需读取 children Contracts，即可理解并判断该 Element 在本层的规范承诺。Contract MAY 表达由 children 进一步精化或共同实现的语义，父子 Elements 在各自层级相互覆盖是允许的；父 Contract 保留本层完整承诺而不逐项复制 children，children 表达各自的精化，而不用于补充父层遗漏的语义。

属于 business-specification Contract 时，SHALL 以业务规格标准的固定容器承载各类细节，使未撰写的业务目标、范围边界、边界值与异常或适用的 +N 大点可从缺失的容器直接识别。通用概念与组织性 Contract 不因具有 Contract 而强制适用 4+N；Root 的层级位置不决定格式适用性。

## ADDED Sections

### Section: 承诺随机制表达

Element Contract SHALL 以机制或规则体表达承诺：每项承诺写在产生它的机制中，Contract 不是相互独立的 SHALL 条目清单。该要求适用于全部 Element Contract，与 contractFormat 无关；business-specification 的 4+N 是它在业务规格上的特化。

对话中的例子用于理解和澄清设计，可以尚无答案，不必全部进入模型。规则 Section SHALL 只写机制及其承诺，不穿插说明性例子；需要保留的具体验收场景只写成 `Key Acceptance Cases` 中的 Acceptance Case，不另设 Cases Section。业务规格须有验收区；普通 Contract 可有可无。每个验收案例的结果必须有本 Contract 的适用规则为依据，并有信息增量：保留用户确认的具体情形、消除歧义或钉住关键路径、边界。结果需跨多条规则才能推出，不是排除它的理由。

CLI 只校验结构，不判断可推导性与信息增量；这两项由撰写 Contract 的 Build、Propose 与 Snack 判断，并由 Build 的独立语义审查复核。

## REMOVED Sections

### Section: 稳定寻址 Section

### Section: 允许 Children 精化与共同实现
