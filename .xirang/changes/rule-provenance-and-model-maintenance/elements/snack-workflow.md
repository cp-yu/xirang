---
entity: element-declaration
identity: snack-workflow
kind: element
parent: snack
title: Snack Workflow
definition: Snack Workflow 定义 snack 从已写代码反向 reconcile proposal、delta Contracts、design 与 Semantic Delta 的 code-first workflow：条件式 artifact reconcile、多源代码证据、独立判断 Behavior/Architecture Source impact、制品定义先行写作、不生成 `tasks.md` 与自检流程。
---

## MODIFIED Sections

### Section: Snack 独立判断 Architecture Source impact

Snack SHALL 仅在 Metamodel、Project Root、element identity/definition、containment、semantic relationship 或 view 发生 durable change 时声明 graph scope。Implementation-only movement MUST NOT 单独产生 graph operations。新增或修改的 Contract 建立或取消与另一 Element 的联系时，SHALL 将其作为 semantic relationship 的 durable change 声明并写入对应 Relationship。

- **Durable graph change**

  - evidence 与 authorized decision 证明 graph fact 改变
  - proposal SHALL 声明 affected elementIds
  - Semantic Delta SHALL 定义 exact graph reconciliation

- **Graph 不变**

  - graph facts 保持不变
  - Architecture Source SHALL 为 `None`
  - SHALL 省略 graph delta

- **未解决 impact**

  - graph impact 无法确定
  - SHALL 停止写入并询问 focused question
  - MUST NOT 以 no-op 隐藏 uncertainty
