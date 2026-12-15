---
entity: element-declaration
identity: project.root
kind: project
parent: null
title: "息壤（Xirang）"
definition: "面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。它包含表达项目应该是什么的 Semantic Model、承载新的演进意图的 Change，以及负责落实这些意图的 Realization；三者共同使 Agent 能够基于统一的项目认知完成需求探索、方案形成、代码实现、独立审查和变更收束。"
---

## MODIFIED Sections

### Section: 保持稳定成功标准

息壤 SHALL 提供确定的 CLI 入口与生成的 Agent 工作流。通常由 Agent 形成 Change、落实目标并依据可复现证据和独立评价判断实施结果。每项改进的关键路径须成立。通过 Apply 完成实施时，除非用户明确要求跳过，须取得对完整 Change 的独立评价；主 Agent 负责解决已证实的偏差，确认必要验证成立。

用户掌握收束授权。用户知悉未完成工作与审查情况后也可选择直接交付。交付以一次归档校验并应用 Semantic Delta、封存 Change；放弃只封存，不应用 Delta。归档结果不证明实施或审查完成。CLI 的旧版本用法不保证在新版本中继续可用，允许用户与 Agent 协作完成升级适配。

- **Change 达到稳态**
  - 一个 Change 完成
  - 其外部可观察行为 SHALL 由 Element-owned Contracts 表达
  - 其架构意图 SHALL 由稳定 Elements、refinement containment 与类型化语义关系表达
  - validation SHALL 在提升前检测不完整或矛盾的 source
