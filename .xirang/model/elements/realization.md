---
entity: element-declaration
identity: realization
kind: perspective
parent: project.root
title: Realization
definition: Realization 是将项目意图落实为项目状态的 Perspective。推进过程说明如何构建或重建 Semantic Model、形成、实施和归档 Change。协作结构说明参与者的职责、决策依据的维护、交互界面、扩展知识与本地交接空间。两个角度共同解释如何落实用户授权的工作，目标语义由 Semantic Model 与 Change 表达。
---

## Contract

### Section: 通过 Semantic Model Build 构建模型

Realization SHALL 通过 Semantic Model Build 构建或重建 Semantic Model。

- **项目需要建立模型**

  - 用户授权模型构建范围与依据
  - Realization 进入 Semantic Model Build

### Section: 通过 Change Realization 落实变更

Realization SHALL 通过 Change Realization 将已授权 Change 落实为项目新状态并完成归档。

- **Change 获得授权**

  - 完整 Change 可进入实现
  - Realization 推进 Change Implementation 与 Archive

### Section: Participants 承担协作职责

Realization SHALL 由 Participants 承担授权、判断与编排。

- **推进需要语义判断**

  - 确定性操作不足以完成决策
  - 适用 Participant 承担判断

### Section: Interaction Surfaces 提供操作支撑

Realization SHALL 由 Interaction Surfaces 提供配置、呈现与确定性操作。

- **推进需要模型操作**

  - Agent 需要查询、校验或状态转换
  - 它通过适用 Interaction Surface 完成操作

### Section: 以两个维度完整描述落实

Realization SHALL 由推进过程完整描述 Activity 或 Stage 的入口、推进、约束与结果，并由协作结构完整描述 Participant 或 Agent role 的授权、责任、判断、操作、协调与交付。

- **理解同一落实工作**

  - 用户或 Agent 查看一个 Realization 工作
  - 推进过程说明工作如何成立且协作结构说明主体承担什么职责

### Section: 允许跨维度语义覆盖

推进过程与协作结构 MAY 在各自维度表达相互覆盖的规范语义，且任一维度 SHALL NOT 被表达为另一维度的差量。

- **Role 承担 Activity**

  - Agent role 描述其承担 Activity 的相关职责
  - Activity 与 Role Contracts 分别保持各自维度的完整语义

### Section: Extensions 注入阶段知识

Realization SHALL 允许 Extensions 在框架声明的 hook 点为阶段、Subagent 与制品编写追加知识。注入只增加指导，不改变推进过程的门禁、用户授权与协议格式；去掉某个扩展时推进过程仍按核心规则运行。

- **项目关闭 Git 扩展**

  - 项目的 `extensions` 不含 `git`
  - Apply 在当前分支工作，归档后不合并、不清理，其余门禁不变

### Section: 在授权范围内协作

Realization 中的 Agent SHALL 依据整体目标调查履职所需的上下文，在各自职责和授权内行动。有价值的职责外发现连同依据、影响和建议交给责任方，Agent 判断后续安排。只有受正确性、可行性或授权问题影响的工作暂停。

### Section: 共享本地交接资料

同一 Change 的 Agents SHALL 经原始工作区的 Exchange 跨检出、跨会话交接委派与工作资料。它只在本地留存，随交付或放弃独立归档。已导入的独立意见由 Change 的正式 Quality 记录保留。

### Section: 跨阶段的决策依据

构建模型与形成、修订 Change 时，参与者 SHALL 通过 [Decision Record 机制](element:decision-record-mechanism) 传递意图、决定、理由及适用范围。记录服务于确认与核对，不独立确定项目目标。
