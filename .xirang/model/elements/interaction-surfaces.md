---
entity: element-declaration
identity: interaction-surfaces
kind: element
parent: collaboration-structure
title: Interaction Surfaces
definition: Interaction Surfaces 是 Realization 中供用户与 Agents 配置、理解和操作息壤的交互界面体系。它建立和维护息壤项目、项目配置与 Agent 工具集成，提供确定性操作，并呈现 Semantic Model 与 Change-derived information。
---

## Contract

### Section: 维护项目与工具集成

Interaction Surfaces SHALL 建立和维护息壤项目、项目配置与 Agent 工具集成。

- **配置项目**

  - 用户建立或更新息壤项目
  - 界面维护项目与所选 Agent 工具的配置

### Section: 提供确定性操作

Interaction Surfaces SHALL 为 Realization 提供确定性操作。

- **重复相同有效操作**

  - CLI 接收相同有效输入
  - 操作产生一致结果

### Section: 不构成语义来源

Interaction Surfaces SHALL NOT 构成新的规范性语义来源。

- **界面显示派生信息**

  - 界面组织或布局模型信息
  - 规范语义仍由 Semantic Model、Change 与用户决策决定
