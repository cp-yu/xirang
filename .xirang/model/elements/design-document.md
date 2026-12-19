---
entity: element-declaration
identity: design-document
kind: element
parent: change-plan
title: Design Document
definition: Design 是以解决方案为中心说明本次改进如何达成、为何可取和如何验证的计划文档，衔接提案与实施，不是讨论流水或决策条目的副本。
---

## Specification

### Section: Design 记录决策与策略

`design.md` SHALL 在 `## Solution` 中说明方案如何达成提案的改进，结合方案表达决定、理由、约束、重要备选的成本与取舍、实际风险和应对，以及适用的迁移安排。按方案用纯文本 identity 指明涉及或依赖的 Element 及其作用，包括重要的不变规范。提案与设计一起须让未参加讨论的读者理解方案并能定位实施依据。

### Section: 验收标准

`## Acceptance Criteria` SHALL 说明每项改进和 Change 整体达成目标的条件、可观察结果、判定方式与必要证据。无实施目标也须说明判定依据。保留用户、项目及方案要求的验证约束；具体测试分析、设计、执行和维护由 Apply 负责。
