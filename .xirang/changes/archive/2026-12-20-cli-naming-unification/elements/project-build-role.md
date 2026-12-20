---
entity: element-declaration
identity: project-build-role
kind: element
parent: agent
title: Project Build Role
definition: Project Build 是 Agent 构建或重建 Semantic Model 的工作身份。它在用户授权的探索范围与声明的权威依据下，编写完整的 Candidate Semantic Model，使用 CLI 做只读校验，向用户呈现 valid Candidate 与 review digest；仅在用户确认后，由 CLI 将 Candidate 原子提升为 Semantic Model。
---

## MODIFIED Sections

### Section: 呈现 Candidate 并请求确认

Project Build Role SHALL 仅在完整 Candidate 通过 deterministic validation 与 clean-context semantic review 后，向用户呈现 Candidate、current Semantic Model comparison、审查信息与 review digest，并请求用户确认精确版本。

- **Candidate 完成全部审查**

  - CLI 返回有效 digest 且 semantic review PASS
  - Agent 请求确认而不自行作出授权决定

### Section: 执行 Promotion 后检查

Project Build Role SHALL 在经授权 promotion 后执行 Candidate status、三分区目录和 current Semantic Model validation 检查，并只在全部满足时报告完成。

- **current Semantic Model validation 失败**

  - promotion 命令已经成功但 post-check 失败
  - Agent 报告当前状态且不自动重试 promotion

### Section: 审查已恢复内容不复活退役语义

Project Build Role SHALL 在委托 clean-context semantic review 时，要求 subagent 检查 recovered legacy/current Semantic Model 内容是否匹配当前行为且不复活退役词汇或已记录排除项。

- **Review 发现已恢复内容包含退役行为**

  - subagent 发现 recovered 内容正向使用已排除的语义（如 Spec store、architecture-delta.c4 持久化、impact-sweeper）
  - review 返回 BLOCKER 或 HIGH finding
  - Agent 修正 Candidate 后重新审查
