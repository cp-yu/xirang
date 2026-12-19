---
entity: element-declaration
identity: authoring-conventions
kind: element
parent: references-home
title: 共享语义写作指导
definition: 共享语义写作指导规定如何把项目意图组织为可独立理解、相互协调、可持续维护的模型。它面向建模与演进中的作者；业务行为的推演由专用指导细化，工作面的安装与载入由参考交付机制负责。
---

## MODIFIED Sections

### Section: Change Review 使用统一 Diff IR

系统 SHALL 通过同一 Diff IR 支持 Agent 与用户审阅 active change 的 effective semantic changes。

- **审阅变化**
  - 审阅一个 active change
  - Agent 与用户 MAY 使用 `xirang check --change <name> --preview` 查看 concise preview
  - MAY 在 `xirang view` 选择该 active change 查看 Contract 与结构 diff

- **Review projections 一致**
  - 同一 Formal 与 change inputs 未变化
  - CLI、JSON 与 Web SHALL 使用一致的 identities、operations、counts 与 diagnostics

### Section: Verb–Noun CLI Command Structure

CLI 命名指导 SHALL 优先采用动作明确的顶层命令；具有内聚生命周期的持久资源可使用稳定名词命名空间，命名空间只聚合该资源的相关操作。

- setup 表达工作区初始化动作。
- candidate init/status/check/promote 聚合 Candidate 生命周期。
- 未注册命令应报告不存在，不隐式转发到其他操作。
