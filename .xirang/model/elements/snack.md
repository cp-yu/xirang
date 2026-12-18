---
entity: element-declaration
identity: snack
kind: element
parent: implementation-first-path
title: Snack
definition: Snack 是从已有实现出发调和完整 Change 的活动。它对照用户意图、当前模型和实现证据识别实际影响、已有成果和缺口，衔接后续开发、规划、独立审查或收束。
---

## Specification

### Section: 对照模型与实现证据识别影响

Snack SHALL 从已经发生的项目实现出发，经 CLI 查询 Elements、Relationships 与 Element Contracts，结合会话、工作区、暂存区、HEAD 和用户指定的差异等适用依据，分别识别 Contract 与结构影响。

只有已确认意图和实现证据足以确定稳定概念身份与边界时，才可创建或修改 Element Definition。文件名、类名、符号、调用关系或实现移动本身不能证明 Declaration 改变。目标语义仍有歧义时，标出未决内容并取得用户裁决。

### Section: 移交验证与收束

Snack SHALL 在 Formation 内完成必要审查与确认，报告实际差量与剩余问题。形成完整 Change 后，询问用户是否跳过独立 Review 直接归档，或先审查、继续开发。选择先审查时交接已有实现的范围和基线依据；选择直接归档时交接用户的明确决定和实际进度。完成形成审查不代表已取得独立评价。

### Section: 按证据调和制品

Snack SHALL 读取已有完整计划和差量，按确认意图、当前模型和实现证据补齐缺失、修订过时或矛盾的制品，保留仍准确及无关内容。区分实现事实与意图，核对既有结构及各层长期承诺。任务文件保留已有工作和处置；工作完成且无目标时明确声明无实施目标。发现缺口保留原目标，说明剩余工作，不自行规划或宣布完成。

### Section: Key Acceptance Cases

以下场景 SHALL 核对调和范围和交接依据。

#### Acceptance Case: 既有实现同时改变两个机制

已有实现分别改变导入校验和导出排序，目标均已确认，提案已一致。Snack 保留提案，按需更新设计，以各自的 Section 表达两个独立机制，在对应 Contract 的验收区保留场景，无遗留工作或既有目标时在任务文件声明无目标。

#### Acceptance Case: 文件移动与概念改变

仅移动解析器并重命名实现符号，职责边界未变，不产生 Declaration 差量。若实现证据还可对应两个不同的职责边界且目标未定，标出歧义、等待用户确认，不从新文件名推断归属。

#### Acceptance Case: 形成审查和独立评价

完整计划和差量已与既有实现相符，用户确认形成结果，尚未选择下一步。此时可提供交接选择，不能据此宣布已有独立评价或执行归档。

#### Acceptance Case: 四个入口完成三个

用户要求统一四个 CLI 入口，只完成三个。指出第四个入口的缺口，既不缩为三个也不声明无工作或代拟第四项任务。用户可继续开发再调和，或转 Propose 安排。
