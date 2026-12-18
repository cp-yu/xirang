---
entity: element-declaration
identity: business-specification-standard
operation: MODIFIED
kind: element
parent: authoring-conventions
title: Business Specification Standard
definition: |-
  业务行为建模指导帮助作者在具体业务情境下表达规则如何相互作用，使读者能判断何种行为与结果符合用户意图。它细化通用模型写作方法，不是另一种契约格式。
---

## ADDED Sections

### Section: 按功能行为选用

Build、Explore、Propose 与 Snack 在探索或编写规定目标项目功能行为的 Contract 前 SHALL 取得 `.xirang/references/model/business-specification.md`。依据所表达的语义选用，适用于任何层级，包括根。仅阅读和落实承诺不触发写作指导。

### Section: 业务机制与结果判定

作者 SHALL 从 Definition 所述业务目的明确职责与必要排除，集中说明相互关联的规则如何在适用条件下共同决定行为与结果。必要时就近使用子标题或图示。边界与异常随机制表达，值得独立维护时单列。

从具体初态推演事件直至结果，按实际风险改变条件、时序与先后，考虑并发和外部失败。区分必须、允许和禁止的结果，以及意图允许的自由与尚待裁决的取舍。自查全部承诺能否放过禁止行为或排除允许行为，核实异常输入、极值、资源缺失或耗尽、安全风险与失败结果；逐案核对信息贡献、可观察性、意图依据与一致性。没有案例本身不构成缺口。

## MODIFIED Sections

### Section: Key Acceptance Cases

业务承诺 SHALL 按实际行为识别，保留用户允许的自由。

#### Acceptance Case: 项目根承载业务

AirwayManagementDevice 只有 `project.root`，project Kind 未标注格式。为输入消抖、脉冲及启停编写 Contract 前读取业务指导；无需为此另设 Kind、标题或子级，保留 `parent: null` 和 `root: true`。将来精化时仍保留根层承诺。

#### Acceptance Case: 允许的竞争结果

两人同时抢最后一件，若只要求至多一人成功，不指定谁赢；若要求先到先得，必须能判断先后。支付限时 15 分钟、14 分 59 秒付款而通知在 15 分 01 秒到达时，若依据不足以确定以哪一时点为准，应提出该问题而不擅定订单结果。

## REMOVED Sections

### Section: 适用范围显式声明

### Section: 验收案例作为 TDD 依据

### Section: 结构门禁与语义审查

### Section: 4+N 内容结构
