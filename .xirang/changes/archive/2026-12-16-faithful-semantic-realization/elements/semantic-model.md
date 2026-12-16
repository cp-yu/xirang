---
entity: element-declaration
identity: semantic-model
kind: "element"
parent: "semantic-objects"
title: "Semantic Model"
definition: "Semantic Model 是项目用户意图的完整结构化规范表达，独立建模以统一声明项目是什么。它服务两个目标：让用户以更少的注意力在不同抽象层级理解、讨论和决策项目；让 Agent 据此导航、验证、实现和演进项目，使最终产品与模型保持一致。它包含 Metamodel、Hierarchical Elements、Relationships 与 Views，不包含单次演进的 Semantic Delta、Change Plan 或落实这些意图的 Realization 过程。"
---

## MODIFIED Sections

### Section: 完整表达项目语义

Semantic Model SHALL 在可扩展 Metamodel 约束下，以按项目需要逐层精化的 Hierarchical Elements、显式 Relationships 与 Views 完整表达项目用户意图。

- **Agent 理解项目**

  - Agent 导航或验证项目
  - Agent 可从模型获得所需层级、契约和关系而无需猜测
