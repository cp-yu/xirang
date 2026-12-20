---
operation: MODIFIED
entity: element-declaration
identity: snack
kind: element
parent: implementation-first-path
title: Snack
definition: Snack 是从已有实现出发调和完整 Change 的活动。它对照用户意图、当前模型和实现证据识别实际影响、已有成果和缺口，衔接后续开发、规划、独立审查或归档。
---

## ADDED Sections

### Section: 移交验证与归档

Snack SHALL 在 Formation 内完成必要审查与确认，报告实际差量与剩余问题。形成完整 Change 后，询问用户是否跳过独立 Review 直接归档，或先审查、继续开发。选择先审查时交接已有实现的范围和基线依据；选择直接归档时交接用户的明确决定和实际进度。完成形成审查不代表已取得独立评价。

## MODIFIED Sections

### Section: 对照模型与实现证据识别影响

Snack SHALL 从已经发生的项目实现出发，经 CLI 查询 Elements、Relationships 与 Element Contracts，结合会话、工作区、暂存区、HEAD 和用户指定的差异等适用依据，分别识别 Contract 与结构影响。

只有已确认意图和实现证据足以确定稳定概念内涵与边界时，才可创建或修改 Element Definition。文件名、类名、符号、调用关系或实现移动本身不能证明 Declaration 改变。目标语义仍有歧义时，标出未决内容并取得用户裁决。

## REMOVED Sections

### Section: 移交验证与收束
