---
entity: element-declaration
identity: task-decomposition
kind: element
parent: apply
title: "Task Decomposition"
definition: "Task Decomposition 定义 Apply Phase 0 如何依据 `tasks.md` 中已形成的 task-level TDD 闭环执行实现工作、收集证据、更新进度并处理失败恢复。它不定义执行主体、任务调度方式或具体实现方法。"
---

## MODIFIED Sections

### Section: Checks 是任务进度源

Apply SHALL 优先处理待办 Required Corrections，再继续普通目标；两组均按适用 Contract、实际行为与证据独立判断，修正缺少书面验证方向不免除验证。按需细化和维护任务，尊重用户明确的跳过决定，不以日志替代进度。证据不足保持待办；Reviewer 独立取证，Quality 只保存判断与验证范围摘要，不存执行日志。路径处理使用 Node.js path API，不硬编码平台分隔符。
