---
entity: element-declaration
identity: reviewer-protocol
kind: element
parent: review
title: Reviewer Protocol
definition: Reviewer Protocol 是独立审查从取得委派到交付原始评价的工作协议。它统一受审对象定位、行为取证、发现归因、目标评价与集成或复审结果的表达。它不负责安排委派、修改实现或写入正式质量历史。
---

## MODIFIED Sections

### Section: Reviewer 输入合约

生成的角色描述 SHALL 列出必要输入原始项目根、Change 名与 `assignmentId`，并指明主 Agent 按需提供 Reviewer 所需的补充背景。Reviewer 以 `xirang quality open "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` 取得 Review Context，进入所指的实际检出。上下文确定审查类型与对象、基线、受审提交、整体评价职责、相关意见、仓库外证据、已知缺口与交付位置。

整体审查依据指定的改进目标或整个 Change；单独受托整体评价时，对照上下文引用的分组及相关复审意见，核实各自受审以来的变化和当前提交的集成结果。提前局部审查面向所选已完成目标。复审定位指定的修正或优化改动，重读此前评价所审提交到受审 HEAD 的差异，以当前提交内容判断。检查失败、所需对象缺失或有歧义、发现 HEAD 改变时，向主 Agent 报告原因并停止该次交付。提交在导入时由 CLI 复核。
