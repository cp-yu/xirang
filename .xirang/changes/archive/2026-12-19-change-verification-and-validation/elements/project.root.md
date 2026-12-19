---
entity: element-declaration
identity: project.root
kind: project
parent: null
title: 息壤（Xirang）
definition: 面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。它包含表达项目应该是什么的 Semantic Model、承载新的演进意图的 Change，以及负责落实这些意图的 Realization；三者共同使 Agent 能够基于统一的项目认知完成需求探索、方案形成、代码实现、独立审查和变更收束。
---

## MODIFIED Sections

### Section: 以用户意图驱动项目演进

息壤 SHALL 以 Semantic Model 表达用户意图，以 Change 承载新的演进意图，并通过 Realization 落实项目构建与变更。Agent 帮助用户澄清意图，将意图忠实地表达在模型与每个 Change 中，在授权范围内落实，并区分项目现状与用户期望。

- **推进项目演进**
  - 用户表达项目目标或新的变更意图
  - Agent 依据相应 Semantic Model 或 Change 推进 Realization

### Section: CLI 与运行时 Agent 的分工

息壤 SHALL 在设计和实现 CLI 能力时，先判断运行时 Agent 能否利用已有信息与工具完成任务，再根据可核实的可靠性或效率收益判断程序化实现是否值得维护。CLI 提供可复现的事实、权威信息的获取途径和必要操作，负责适用的身份、权限、有效性、并发与原子写入保障。运行时 Agent 在授权范围内取得上下文、判断意图、选择方法并验证结果。原意或历史依据无法可靠确定时，保留原件并请用户裁决。

Agent SHALL 依据客观证据区分两种判断：Verification（验证）判断成果是否满足规定要求，包括 [Change Plan](element:change-plan) 对本次演进的约束及目标模型的全部适用规范；Validation（确认）判断用户意图是否在各自范围内得到忠实、完整的表达，在预期使用场景下能否或是否已经得到落实。Review（审查）系统分析和评价工作成果与相关证据，识别问题、风险与不足，可支持任一判断或两者。审查的目的与是否由独立角色执行分别确定。

区分程序保证与协作结果，按各自的适用条件核实。验证投入与产品承诺分别确定。仅凭最终结果不能判定过程约束是否满足。交给 Agent 的判断以实际任务中能否取得所需信息、保留原意、完成任务或在依据不足时停下询问为准。评估效率时须计入工具调用、交互和返工。
