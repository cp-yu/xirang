---
operation: MODIFIED
entity: element-declaration
identity: project-build-role
kind: element
parent: agent
title: Project Build Role
definition: Project Build Role 是 Agent 构建或重建 Semantic Model 时承担的角色。它在用户授权的探索范围与声明的权威依据下，编写完整的 Candidate Semantic Model，使用 CLI 做只读校验，向用户呈现 valid Candidate 与 review digest；仅在用户确认后，由 CLI 将 Candidate 原子提升为 Semantic Model。
---

## ADDED Sections

### Section: 委派 Clean-context Semantic Review

Project Build Role SHALL 将 structurally valid Candidate 的审查入口和权威依据交给通用 read-only clean-context Subagent，SHALL NOT 将自身完成声明作为审查证据。

- **Subagent 返回阻塞 Finding**

  - semantic review 返回 BLOCKER 或 HIGH
  - Agent 修正 Candidate 或返回 Modeling Decision Gate

### Section: 初始阶段检测 Subagent 可用性并询问模型

Project Build Role SHALL 在初始询问阶段（与探索范围选择同时）检测当前环境是否可用 Subagent，可用时询问用户 Subagent 应使用什么模型。

- **检测 Subagent 可用性**

  - Build 启动且用户已选择探索范围
  - Agent SHALL 检测当前环境是否提供 Subagent 能力
  - 可用时 SHALL 询问用户后续 Subagent 使用什么模型

- **Subagent 不可用**

  - 当前环境无法提供 Subagent
  - Agent SHALL 继续使用自身模型完成迁移工作
  - 非复制改写仍应由 Agent 选择内容归属

## MODIFIED Sections

### Section: 审查已恢复内容不复活退役语义

Project Build Role SHALL 在委派 clean-context semantic review 时，要求 Subagent 检查 recovered legacy/current Semantic Model 内容是否匹配当前行为且不复活退役词汇或已记录排除项。

- **Review 发现已恢复内容包含退役行为**

  - Subagent 发现 recovered 内容正向使用已排除的语义（如 Spec store、architecture-delta.c4 持久化、impact-sweeper）
  - review 返回 BLOCKER 或 HIGH finding
  - Agent 修正 Candidate 后重新审查

## REMOVED Sections

### Section: 委托 Clean-context Semantic Review

### Section: 初始阶段检测 subagent 可用性并询问模型
