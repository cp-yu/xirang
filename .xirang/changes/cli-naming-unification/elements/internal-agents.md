---
operation: MODIFIED
entity: element-declaration
identity: internal-agents
kind: element
parent: agents
title: Internal Agents
definition: Internal Agents 是在隔离上下文中受托、独立调查并交付结果的执行主体。Reviewer 评估已提交实现，Optimizer 发现或实施行为保持的改进，Experimenter 通过实验回答问题。它们与主 Agent 的端到端编排职责分离，不承担用户设计确认、关闭 Change 或提升 current Semantic Model。
---

## MODIFIED Sections

### Section: 不替代确定性查询

影响发现、模型导航和关系查询 SHALL 由 CLI 承担，而不是由 Internal Agents 重做。

- **需要模型影响上下文**

  - Internal Agent 需要确定性关系信息
  - 它消费 Interaction Surface 提供的结果
