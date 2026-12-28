---
entity: element-declaration
identity: design-document
kind: element
parent: change-plan
definition: Design 是 Change Plan 中说明解决方案和验收标准的文档。它把 Proposal 中的改进目标与实施联系起来，说明如何达成改进、方案为何可取、怎样判定成果。具体测试工作属于 Apply。
---

## Contract

### Section: 解决方案与取舍

未参与讨论的读者结合 [Proposal](element:proposal-document) 与 `design.md` 就能理解方案、定位实施依据。

在 `## Solution` 中说明方案如何达成提议的改进。可以说明方案中哪些部分已经实现、还差什么。具体任务的进度和处置记在 [Tasks](element:tasks-document) 中。结合方案说明作出的决定、理由和约束，比较重要备选方案的成本与取舍，说明实际风险、应对方式和适用的迁移安排。

按方案用纯文本 identity 指明涉及或依赖的 Element 及其作用，包括重要且保持不变的规范。

### Section: 验收标准

`## Acceptance Criteria` 分别说明每项改进和 Change 整体达成改进目标的条件、可观察结果、判定方式与必要证据。即使没有实施目标，也要说明判定依据。

保留用户、项目和方案要求的验证约束。具体测试的分析、设计、执行与维护由 [Apply](element:apply) 负责。
