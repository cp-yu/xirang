---
entity: element-declaration
identity: acceptance-case
kind: element
parent: section
title: Acceptance Case
definition: Acceptance Case 是承载关键验收用例的 Section 内部的结构子单元，以具体条件、动作和明确的预期结果判定实现是否符合本 Contract 的适用规则，并只补充机制未钉住的信息，可直接交付测试团队转化为自动化测试契约。它是承载验收用例的专属形式，不构成通用结构要求——其它 Sections 内部不受其约束。
---

## MODIFIED Sections

### Section: 规范约束与测试契约

每个 Acceptance Case SHALL 是所在 Contract 中具有规范约束力的组成：实现进入案例声明的条件时，SHALL 满足其规范结果。案例 SHALL 以便于测试团队直接转化为自动化测试的条件、动作与可观察结果书写，SHALL NOT 承载实现设计。

- `tasks.md` 的目标通过引用承载案例的 Section 建立验证关系。
- 业务规格 Contract SHALL 包含 Key Acceptance Cases 及至少一个非空案例，作为验收与验证的规范依据；测试的预期结果 SHALL 来自已确认意图与规范承诺，不得由实现自行定义。
