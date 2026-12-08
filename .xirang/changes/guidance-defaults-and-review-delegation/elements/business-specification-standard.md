---
entity: element-declaration
identity: business-specification-standard
kind: element
parent: authoring-conventions
title: Business Specification Standard
definition: Business Specification Standard 定义业务规格类 Element Contract 的 4+N 内容结构，以四个必需 Section 承载范围、完整业务机制、异常防御与关键验收案例，并允许增加值得独立维护的规范大点。适用范围由 Element Kind 显式声明，CLI 校验必要结构，撰写者与审查者判断语义覆盖与正确性；框架概念及组织性 Element 不因具有 Contract 而自动适用。
---

## MODIFIED Sections

### Section: 验收案例作为 TDD 依据

Key Acceptance Cases SHALL 存在，且包含至少一个具备非空正文的 `#### Acceptance Case:`；第一个案例前保留对所验证承诺的简短说明。Acceptance Case SHALL 仅在该 Section 内使用，以具体条件、动作与可观察结果验证本 Contract 已定义的承诺。结果可由一项或多项适用规则推出，不限于特定 Section；案例只补充机制未钉住的信息——用户确认的原样正反例及其数值、例外与时序，歧义规则的一种读法，或关键路径、边界值。案例不得引入独立语义，不得与机制冲突，也不得由实现反推预期结果；数量以足够指导验收为准，不按类型配额，不要求每个细节对应一个案例。

写不出有信息增量的案例时，依次判断机制是否缺少可观察结果、Element 是否实为概念或指导而非业务行为、本层是否没有独立可观察行为，并相应补全结果、改用非业务规格 Kind，或并入父或兄弟 Element。

tasks.md 的目标及验证方向与验证证据 SHALL 追溯这些规范结果；缺少预期结果属于需要先解决的规格缺口，而不是由测试编写者自行补出业务决策。
