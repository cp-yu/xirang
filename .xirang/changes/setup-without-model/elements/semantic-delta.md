---
entity: element-declaration
identity: semantic-delta
kind: element
parent: change
title: Semantic Delta
definition: Semantic Delta 是 Change 的规范性组成，由一组相对于当前 Semantic Model 声明的 Semantic Delta Entries 构成。它与当前 Semantic Model 共同唯一确定 Expected Semantic Model；持久化于 `.xirang/changes/<change>/` 的四分区，其修改语为 ADDED、MODIFIED 与 REMOVED。
---

## MODIFIED Sections

### Section: 唯一确定目标模型
Semantic Delta SHALL 由一组 Semantic Delta Entries 构成，并与当前 Semantic Model 共同唯一确定 Expected Semantic Model。

- **应用完整 Delta**
  - 同一 Change 的全部 Entries 一并应用
  - 结果是唯一的 Expected Semantic Model

工作区尚未建模时，首个 Change SHALL 以空实体集作为运算基准；它不是一个可单独校验通过的正式模型。全部 Entries 的应用结果仍须满足完整模型的规则。
