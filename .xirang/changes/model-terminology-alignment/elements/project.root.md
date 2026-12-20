---
operation: MODIFIED
entity: element-declaration
identity: project.root
kind: project
parent: null
title: 息壤（Xirang）
definition: 面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。它包含表达项目应该是什么的 Semantic Model、承载新的演进意图的 Change，以及负责落实这些意图的 Realization；三者共同使 Agent 能够基于统一的项目认知探索需求、形成方案、实现代码、组织独立审查并按授权归档 Change。
---

## MODIFIED Sections

### Section: 保持稳定成功标准

息壤 SHALL 提供确定的 CLI 入口与生成的 Agent 工作流。通常由 Agent 形成 Change、落实目标并依据可复现证据和独立评价判断实施结果。每项改进都须达成，共同解决约定的问题；落实结果须符合本次约定及项目的长期承诺。通过 Apply 完成实施时，除非用户明确要求跳过，须取得对完整 Change 的独立评价；Agent 负责解决已证实的偏差，确认必要验证成立。

用户掌握归档授权。用户知悉未完成工作与审查情况后也可选择直接交付。交付在一次调用中校验并应用 Semantic Delta，归档 Change；放弃只归档，不应用 Delta。归档结果不证明实施或审查完成。CLI 的旧版本用法不保证在新版本中继续可用，允许用户与 Agent 协作完成升级适配。

- **Change 达到稳态**
  - 一个 Change 完成
  - 项目持续承诺的外部可观察行为 SHALL 由 Element-owned Contracts 表达
  - 其架构意图 SHALL 由稳定 Elements、refinement containment 与类型化语义关系表达
  - validation SHALL 在提升前检测不完整或矛盾的 source

### Section: CLI 与运行时 Agent 的分工

息壤 SHALL 在设计和实现 CLI 能力时，先判断运行时 Agent 能否利用已有信息与工具完成任务，再根据可核实的可靠性或效率收益判断程序化实现是否值得维护。CLI 提供可复现的事实、权威信息的获取途径和必要操作，负责适用的标识、权限、有效性、并发与原子写入保障。运行时 Agent 在授权范围内取得上下文、判断意图、选择方法并验证结果。原意或历史依据无法可靠确定时，保留原件并请用户裁决。

Agent SHALL 依据客观证据区分两种判断：Verification（验证）判断成果是否满足规定要求，包括 [Change Plan](element:change-plan) 对本次演进的约束及目标模型的全部适用规范；Validation（确认）判断用户意图是否在各自范围内得到忠实、完整的表达，在预期使用场景下能否或是否已经得到落实。Review（审查）系统分析和评价工作成果与相关证据，识别问题、风险与不足，可支持任一判断或两者。审查的目的与是否由独立角色执行分别确定。

区分程序保证与协作结果，按各自的适用条件核实。验证投入与产品承诺分别确定。仅凭最终结果不能判定过程约束是否满足。交给 Agent 的判断以实际任务中能否取得所需信息、保留原意、完成任务或在依据不足时停下询问为准。评估效率时须计入工具调用、交互和返工。
