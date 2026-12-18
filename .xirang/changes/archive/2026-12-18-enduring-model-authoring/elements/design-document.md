---
entity: element-declaration
identity: design-document
operation: MODIFIED
kind: element
parent: change-plan
title: Design Document
definition: |-
  Design 是以解决方案为中心说明本次改进如何达成、为何可取和如何验证的计划文档，衔接提案与实施，不是讨论流水或决策条目的副本。
---

## ADDED Sections

### Section: 验证方案

`## Verification` SHALL 说明如何判定每项改进和共同效果，保留适用的一次性验证与退役旧测试的理由。无实施目标也要说明验证依据。具体验证要求由用户、项目及本次方案确定。

## MODIFIED Sections

### Section: Design 记录决策与策略

`design.md` SHALL 在 `## Solution` 中说明方案如何达成提案的改进，结合方案表达决定、理由、约束、重要备选的成本与取舍、实际风险和应对，以及适用的迁移安排。按方案用纯文本 identity 指明涉及或依赖的 Element 及其作用，包括重要的不变规范。提案与设计一起须让未参加讨论的读者理解方案并能定位实施依据。

## REMOVED Sections

### Section: Decisions 写明关键路径保证
