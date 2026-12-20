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
  - Agent 与用户 MAY 使用 `xirang expected <name>` 查看改动索引与计数

- **Review projections 一致**
  - 同一 current Semantic Model 与 change inputs 未变化
  - CLI 与 JSON SHALL 使用一致的 identities、operations、counts 与 diagnostics
