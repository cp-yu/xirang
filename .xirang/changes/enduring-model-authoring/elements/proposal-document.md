---
entity: element-declaration
identity: proposal-document
operation: MODIFIED
kind: element
parent: change-plan
title: Proposal Document
definition: |-
  Proposal 是说明一次演进的价值、目标、边界及影响的计划文档，是用户判断是否符合意图、实施与审查识别改进目标的依据。
---

## MODIFIED Sections

### Section: Proposal 说明动机与范围

`proposal.md` SHALL 让未参与讨论的用户仅阅读本文件即可判断提议是否符合其意图。

- `## Why`：说明问题或机会，以及预期收益、为何选择该范围的重要取舍。
- `## What Changes`：为每项改进提供可直接引用的清晰名称和预期成果，界定范围与重要排除项，用 **BREAKING** 标识破坏性变化。
- `## Impact`：说明谁或什么受影响、影响如何。

具体解决方案由 Design 承载，模型对象的实际变化由 Delta 表达。
