---
entity: element-declaration
identity: snack
operation: MODIFIED
kind: element
parent: implementation-first-path
title: "Snack"
definition: "Snack 是从已有实现形成或调和 Change 的活动。它对照 Semantic Model 和实现证据识别影响，维护形成标记、Semantic Delta 和解释意图与决策的 Plan，交付可供审查或收束的 Change。独立评估和正式归档分别由后续阶段承担。"
---

## MODIFIED Sections

### Section: 对照模型与实现证据识别影响

Snack SHALL 从已经发生的项目实现出发，经 CLI 查询 Elements、Relationships 与 Element Contracts，结合会话、工作区、暂存区、HEAD 和用户指定的差异等适用依据，分别识别 Contract 与结构影响。

只有已确认意图和实现证据足以确定稳定概念身份与边界时，才可创建或修改 Element Definition。文件名、类名、符号、调用关系或实现移动本身不能证明 Declaration 改变。目标语义仍有歧义时，标出未决内容并取得用户裁决。

### Section: 移交验证与收束

Snack SHALL 在 Formation 内完成必要审查与确认，报告实际差量与剩余问题。形成完整 Change 后，询问用户是否跳过独立 Review 直接归档，或先审查、继续开发。选择先审查时交接已有实现的范围和基线依据；选择直接归档时交接用户的明确决定和实际进度。完成形成审查不代表已取得独立评价。

## ADDED Sections

### Section: 按证据调和制品

Snack SHALL 按确认的目标与证据写出或更新 `proposal.md`、`design.md` 与 Semantic Delta。由 Snack 形成的 Change 标明实现先行。提案说明动机、范围和影响，设计说明关键决策。Contract 差量遵循共享的 Section 与 Acceptance Case 语义，以可独立演进的机制为单位，案例从属于宿主 Contract 的验收区。结构与 Contract 使用同一语义身份空间。

只处理缺失、陈旧或不一致的内容。保留已与模型和证据一致的制品与无关内容，不生成 `tasks.md`。

### Section: Key Acceptance Cases

以下场景 SHALL 核对调和范围和交接依据。

#### Acceptance Case: 既有实现同时改变两个机制

已有实现分别改变导入校验和导出排序，目标均已确认，提案已一致。Snack 保留提案，按需更新设计，以各自的 Section 表达两个独立机制，在对应 Contract 的验收区保留场景，不预写执行任务。

#### Acceptance Case: 文件移动与概念改变

仅移动解析器并重命名实现符号，职责边界未变，不产生 Declaration 差量。若实现证据还可对应两个不同的职责边界且目标未定，标出歧义、等待用户确认，不从新文件名推断归属。

#### Acceptance Case: 形成审查和独立评价

提案、设计和差量已与既有实现相符，用户确认形成结果，尚未选择下一步。此时可提供交接选择，不能据此宣布已有独立评价或执行归档。

## REMOVED Sections

### Section: 从已发生实现开始 Formation

### Section: 形成或更新 Semantic Delta

### Section: 形成或更新意图与决策说明

### Section: 保持已一致内容不变

### Section: 不生成 Tasks

### Section: 完成 Formation 审查与确认

### Section: 遵循共享 Contract 语义

### Section: 仅从充分证据调和 Definition
