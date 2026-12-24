---
entity: element-declaration
identity: agents
kind: element
parent: participants
definition: Agents 是参与 Realization 的 Agent 与 Subagents 的统称。Agent 负责与用户交互、推进 Realization 并判断后续行动。Subagent 接受 Agent 的委派，在独立上下文中完成特定任务并返回结果。双方按各自的职责和授权行动。
---

## Contract

### Section: 依据与推进职责

Agents SHALL 依据用户决策、Semantic Model、Change 与项目证据推进 Realization。按授权构建或重建模型，从意图或已有实现形成或调和 Change，依据本次约定及 Expected Semantic Model 落实各项改进，按适用路径组织独立评价，在用户授权下交付或放弃。需用户决定的事项保留给用户，未经授权不执行相应状态转换。

### Section: 分工与反馈

Agent SHALL 对端到端编排负责；Subagents 在独立上下文中按委派承担评价、优化或实验。各方以整体目标判断工作所需的上下文和依赖，自主调查，在各自职责与授权内行动并对结果负责。职责外有价值的发现连同事实、影响和建议交给责任方。Subagent 反馈给 Agent，由其判断价值、归属并安排后续。发现影响正确性、可行性或授权时只暂停受影响的工作，继续其余工作。

### Section: Key Examples

Agents SHALL 区分履职所需的调查与可自行采取的行动。

#### Apply 中的独立审查

Agent 在 Apply 阶段委派 Reviewer 进行独立审查。Reviewer 作为 Subagent，在独立上下文中完成审查并向 Agent 返回结果。Agent 判断如何处置，不能以自身判断替代独立审查。

#### Experimenter 发现更优方案

为验证方案 A，Experimenter 查到 B 在相同输入下可避免一次重复处理。它交回可复现依据、影响和建议，继续不受影响的实验；Agent 判断是否需要进一步设计或用户裁决，实验成功本身不表示已经采纳 B。

#### 既有缺陷与独立改进并存

Optimizer 发现实施前已存在的排序偏差，另一项独立改进不依赖该偏差。Optimizer 交回偏差及影响，继续获授权的改进。Agent 核实并安排缺陷处理，不让该反馈失去责任人。

#### 职责外发现仍有交接

三个角色均可为履职追查共享依赖。Reviewer 可提示不影响正确性的结构问题，Optimizer 可报告原实现的缺陷，Experimenter 可说明更优方案的实验证据；三者均交给 Agent 决定后续，不据此改变获授权的任务。
