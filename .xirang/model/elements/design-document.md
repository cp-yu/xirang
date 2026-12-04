---
entity: element-declaration
identity: design-document
kind: element
parent: change-plan
title: Design Document
definition: Design Document 是 Change Plan 中记录关键决策、理由与实现策略的文档。它帮助用户审查 Change 的实现路径，不独立定义目标语义。
---

## Specification

### Section: Design 记录决策与策略

design.md SHALL 记录关键决策、理由与实现策略。

- **撰写 Design**

  - 形成 Change Plan
  - design.md 记录关键决策、理由与实现策略

- **Design 不定义目标语义**

  - Change Plan 与 Semantic Delta 冲突
  - 以 Semantic Delta 为准

### Section: Decisions 写明关键路径保证

Change 具有关键路径保证且撰写 design.md 时，design.md 的 Decisions SHALL 写明哪些保证构成关键路径及每项的验证方式；关键路径保证依赖外部系统时，其验证方式包含真实环境验证。关键路径保证的可观察行为仍由 Contract 与 Acceptance Cases 定义，design.md 只记录哪些保证属于关键路径及如何验证；关键路径不写入 tasks.md。Decisions MAY 随关键路径保证写明建议提前部分审查的目标；该建议只供 Apply 参考，由 Apply 决定是否发起。

- **依赖外部站点的关键路径**
  - Change 的关键路径保证是用户在真实第三方站点上完成自动登录
  - design.md 的 Decisions 写明该保证属于关键路径，并写明以绑定 commit 的真实站点运行验证；tasks.md 不出现关键路径条目
