---
entity: element-declaration
identity: semantic-validation
kind: element
parent: semantic-model
title: Semantic Validation
definition: Semantic Validation 定义 Semantic Model 语义验证器的检查契约：ownership cardinality、precedes DAG、metadata 完整性、结构化错误输出与 Kind 约束执行。它以当前四分区 Semantic Model 为对象，不依赖 LikeC4 nesting 或 legacy spec registry。
---

## MODIFIED Sections

### Section: 通用契约结构

验证器 SHALL 按 Kind 的契约策略和通用 Section 结构校验，不从业务标题或 `contractFormat` 选择检查。没有固定的业务标题清单或最低示例数。保留 Section 非空、标题唯一性等通用检查。示例的组织位置、是否写示例、单个示例是否充分由作者与审查者负责，解析、查询、差异与写回按实际所属 Section 保留。
