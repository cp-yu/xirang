---
entity: element-declaration
identity: semantic-validation
kind: element
parent: semantic-model
title: Semantic Validation
definition: Semantic Validation 定义 Semantic Model 语义验证器的检查契约：ownership cardinality、precedes DAG、metadata 完整性、结构化错误输出与 Kind 约束执行。它以当前四分区 Semantic Model 为对象，不依赖 LikeC4 nesting 或 legacy spec registry。
---

## MODIFIED Sections

### Section: 语义验证器 SHALL 检查 ownership cardinality

语义验证器 SHALL 将层级 containment 解释为 abstraction/refinement，而非 domain ownership。语义内容为空时校验通过；非空模型 SHALL 恰有一个 Project Root；每个非 root element SHALL 恰有一个 parent，containment SHALL 无环，并 SHALL 遵守 Metamodel 中显式声明的 parent/child constraints。

- **检测缺失 Project Root**
  - 模型已有语义内容（例如仅声明根 Kind `hello-project`），但没有 Project Root Element 实例
  - SHALL 返回 `MISSING_PROJECT_ROOT` ERROR

- **检测多个 Project Roots**
  - 新版 model 包含多个 root elements
  - SHALL 返回 `MULTIPLE_PROJECT_ROOTS` ERROR
  - SHALL 列出 root element IDs

- **检测 containment cycle**
  - parent chain 形成 cycle
  - SHALL 返回 `CONTAINMENT_CYCLE` ERROR
  - SHALL 展示 cycle path

- **默认开放与显式约束**
  - Metamodel 未声明 kind pair constraint
  - nesting SHALL 通过
  - Metamodel 明确禁止该 parent/child pair
  - SHALL 返回 `INVALID_CONTAINMENT` ERROR

- **Root 缺失或重复**
  - 非空模型不包含 Project Root 或包含多个 Project Roots
  - validation SHALL 返回 ERROR
  - SHALL 列出检测到的 root element IDs
