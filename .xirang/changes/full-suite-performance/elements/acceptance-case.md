---
operation: MODIFIED
entity: element-declaration
identity: acceptance-case
kind: element
parent: section
title: Acceptance Case
definition: Acceptance Case 是 Key Acceptance Cases 内判定实现是否符合本 Contract 的规范性场景。它保留已确认的具体情形、澄清歧义或钉住关键路径与边界，为验收与验证提供依据，不是测试代码或独立差量单位。
---

## MODIFIED Sections

### Section: 规范约束与测试契约

Acceptance Case SHALL 以具体条件、动作与可观察结果补充所在 Contract，不承载实现设计。实现须满足完整适用 Contract，包括每个适用案例的规范结果；案例未列举的情形仍按适用规则判断。

业务规格 Contract SHALL 包含 Key Acceptance Cases 及至少一个非空案例。`tasks.md` 的目标通过引用承载案例的 Section 建立验证关系。案例可提供测试场景和期望结果；测试按实际实现的责任边界与风险选择，不要求逐案对应或数量相等。测试是判定实现是否符合规范的证据，断言不得创设承诺或以实现反推期望。
