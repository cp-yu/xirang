---
entity: element-declaration
identity: authoring-conventions
kind: element
parent: references-home
title: 共享语义写作指导
definition: 共享语义写作指导规定如何把项目意图组织为可独立理解、相互协调、可持续维护的模型。它面向建模与演进中的作者；业务行为的推演由专用指导细化，工作面的安装与载入由参考交付机制负责。
---

## MODIFIED Sections

### Section: Header-Based Section Identification

Section 标题 SHALL 作为 current Semantic Model 与 change-local 源之间的 unique identity。Section operation vocabulary SHALL 只有 `ADDED`、`MODIFIED`、`REMOVED`。

- 处理 delta changes 时，SHALL 使用 normalized exact `### Section: <标题>` header 匹配；normalization SHALL 为 trim 后 case-sensitive equality。
- Section 标题变化时，change SHALL 在 REMOVED section 声明 old title，并在 ADDED section 包含 new title 的完整目标 Section；MUST NOT 使用 `## RENAMED Sections`，因为标题即 identity。
- 创建或修改 Sections 时，target Contract 内 SHALL 不存在 duplicate normalized headers；validation SHALL 将 duplicates 报为 error。

### Section: Change Review 使用统一 Diff IR

系统 SHALL 通过同一 Diff IR 支持 Agent 与用户审阅 active change 的 effective semantic changes。

- **审阅变化**
  - 审阅一个 active change
  - Agent 与用户 MAY 使用 `xirang check --change <name> --preview` 查看 concise preview

- **Review projections 一致**
  - 同一 current Semantic Model 与 change inputs 未变化
  - CLI 与 JSON SHALL 使用一致的 identities、operations、counts 与 diagnostics
