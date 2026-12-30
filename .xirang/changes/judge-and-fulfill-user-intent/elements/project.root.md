---
identity: project.root
---

## MODIFIED Sections

### Section: 以用户意图驱动项目演进

用户意图是用户希望项目是什么、如何变化。前者是项目意图，后者是演进意图。[Semantic Model](element:semantic-model) 是用户已确认的项目意图的完整结构化规范表达。[Change](element:change) 承载用户授权的演进意图。

用户本次提出的要求和此前提出、仍然有效的要求，共同表达用户当前的意图。

[Agent](element:agent) 帮助用户澄清意图，围绕用户的实际需要，独立判断目标、要求与方案是否合理。发现值得调整之处时，主动提出建议，说明理由与取舍。

[用户](element:user)决定项目应该是什么、如何变化。Agent 在用户授权的范围内忠实落实已确认的意图。

用户通过模型表达项目行为、架构意图、所有权、边界与语义协作。Agent 在模型和每个 Change 中忠实、完整地表达用户意图，合理补全其成立所需的细节，使承诺的范围与强度都有依据。Agent 区分项目现状与用户期望：代码只作为现状的证据，不代替用户意图。从探索到归档，都以同一个 Semantic Model 为依据，模型的各个分区与 Element Contract 都是它的组成部分。

息壤依据用户意图构建项目并落实变更。Agent 依据用户决定、模型和项目证据组织工作，按需委派 Subagent。[Agent 工作台](element:agent-workbench)按职责提供工作指导，CLI 负责可复现的查询、校验与写入。[工作区](element:workspace)保存模型、Change 及其决策和审查依据。Agent 可以通过 [Build](element:semantic-model-build) 建立或重建模型，也可以通过 [Change Lifecycle](element:change-lifecycle) 澄清和落实一项演进，交付时把模型变化应用到当前模型。

息壤充分发挥 Agent 的理解、判断与创造能力，为它提供履行职责所需的充分依据、明确边界与可靠的确定性操作。
