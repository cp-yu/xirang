---
entity: element-declaration
identity: agents
kind: element
parent: participants
title: "Agents"
definition: "Agents 是可代表息壤推进 Realization 的执行主体。它们理解 Semantic Model 与项目证据，形成或调和 Change，实现 Change，组织独立评估，并在用户授权下推进模型构建与 Change 收束；Agents 分为 Agent 与 Internal Agents。"
---

## ADDED Sections

### Section: 依据与推进职责

Agents SHALL 依据用户决策、Semantic Model、Change 与项目证据推进 Realization。按授权构建或重建模型，从意图或已有实现形成或调和 Change，依据 Expected Semantic Model 落实项目，按适用路径组织独立评价，在用户授权下交付或放弃。需用户决定的事项保留给用户，未经授权不执行相应状态转换。

### Section: 分工与反馈

主 Agent SHALL 对端到端编排负责；Internal Agents 在独立上下文中承担受托的评价、优化或实验。各方以整体目标判断工作所需的上下文和依赖，自主调查，在各自职责与授权内行动并对结果负责。职责外有价值的发现连同事实、影响和建议交给责任方。受托者反馈给主 Agent，由其判断价值、归属并安排后续。发现影响正确性、可行性或授权时只暂停受影响的工作，继续其余工作。

### Section: Key Acceptance Cases

Agents SHALL 区分履职所需的调查与可自行采取的行动。

#### Acceptance Case: 受托实验发现更优方案

为验证方案 A，Experimenter 查到 B 在相同输入下可避免一次重复处理。它交回可复现依据、影响和建议，继续不受影响的实验；主 Agent 判断是否需要进一步设计或用户裁决，实验成功本身不表示已经采纳 B。

#### Acceptance Case: 既有缺陷与独立改进并存

Optimizer 发现实施前已存在的排序偏差，另一项独立改进不依赖该偏差。Optimizer 交回偏差及影响，继续获授权的改进。主 Agent 核实并安排缺陷处理，不让该反馈失去责任人。

## REMOVED Sections

### Section: 理解语义与项目证据

### Section: 形成或调和 Change

### Section: 实现 Change

### Section: 组织独立评估

### Section: 经授权推进构建与收束

### Section: 分为两类协作身份
