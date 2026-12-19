---
entity: element-declaration
identity: arch-outline
kind: capability-specification
parent: deterministic-operations
title: Arch Outline
definition: Arch Outline 定义 `xirang arch outline` 的确定性模型结构总览能力：它为 Agent 的整体语义认知与遗忘恢复投影全部 Element identities 和 hierarchy、全部 persisted Relationships 及完整 Metamodel Kinds，并只在配置深度内携带完整 Element Definition；它不返回 Authored Views、Element Contracts、实现证据或 Agent 判断，也不维护跨调用状态。
---

## MODIFIED Sections

### Section: Scope and Non-goals

Arch Outline SHALL 只读投影当前 Formal Semantic Model 的完整层级及显式选择的语义展开，供导航与认知恢复。它不返回 Authored Views、Contracts 或 Sections，不读取活动 Change、实现代码或 Git 证据。
