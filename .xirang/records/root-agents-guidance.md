---
entity: decision-record
semanticModelFingerprint: 55dfc721e1c9683ac0c26ee0f137368d100054d6d177e9d778fc6f13b394aeb3
---
schemaVersion: 5
context: change
entries:
  - identity: root-agents-scope
    nature: normative
    decision: accepted
    content: |
      用户确认精简本仓库根目录 AGENTS.md，删除常驻的 Definition Hierarchy、详细概念定义、阶段与角色职责、CLI 与浏览器说明等重复内容。保留项目定位、认知入口和根本原则，依据当前正式 Semantic Model 重新核对；上一版建议的具体表述未获确认。仅针对本仓库根文件，不删除模型、Skills 或 References 中的内容。
  - identity: root-agents-positioning
    nature: normative
    decision: accepted
    content: |
      用户确认以下项目定位和核心概念，直接用于本仓库 AGENTS.md。是否在 change 的 Definition 中保留“或放弃”另行讨论，尚未授权修改正式模型。
      # 息壤（Xirang）

      息壤是面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。

      ## 语义对象（项目应该是什么、应该如何变化）

      - **Semantic Model** 是项目用户意图的完整结构化规范表达。它让用户以更少的注意力在不同抽象层级理解、讨论和决策项目，让 Agent 据此导航、验证、实现和演进项目，使最终产品与模型保持一致。
      - **Change** 是经用户授权、作为一个整体交付或放弃的项目演进单元。它以一项或多项改进为目的，每项改进由各自的关键路径保证承载。Semantic Delta 规定目标语义，Change Plan 说明意图与路径。

      ## Realization（如何落实用户意图）

      Realization 是将项目意图落实为项目状态的维度，由两个角度共同描述：

      - **推进过程**：如何构建或重建 Semantic Model，以及形成、实施和收束 Change。
      - **协作结构**：参与者的职责、交互界面、扩展知识与本地交接空间。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
