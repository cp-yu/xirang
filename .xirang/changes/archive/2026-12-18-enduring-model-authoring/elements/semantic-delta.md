---
entity: element-declaration
identity: semantic-delta
operation: MODIFIED
kind: element
parent: change
title: Semantic Delta
definition: |-
  Semantic Delta 是 Change 中相对于当前 Semantic Model 表达本次演进所引起模型变化的条目集合。它与当前模型共同唯一确定 Expected Semantic Model，区别于对本次实施的安排。
---

## MODIFIED Sections

### Section: 唯一确定目标模型

Semantic Delta SHALL 由一组 Semantic Delta Entries 构成，并与当前 Semantic Model 共同唯一确定 Expected Semantic Model。

- **应用完整 Delta**
  - 同一 Change 的全部 Entries 一并应用
  - 结果是唯一的 Expected Semantic Model

已初始化工作区没有语义内容时，首个 Change SHALL 以有效的空实体集作为运算基准。全部 Entries 的应用结果仍须满足完整模型的规则。

目标模型 SHALL 表达演进后持续成立的项目要求。已有承诺满足要求时无需条目。没有模型变化时集合为空，目标即当前模型；空差量的完成标记不属于 Entries。分区按实际变化使用，仅有关系或视图变化时不制造 Element 差量。
