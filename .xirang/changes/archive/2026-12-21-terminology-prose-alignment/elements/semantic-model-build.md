---
entity: element-declaration
identity: semantic-model-build
kind: element
parent: realization-process
title: Semantic Model Build
definition: Semantic Model Build 是 Realization 推进过程中构建或重建 Semantic Model 的过程。它在用户授权的探索范围与声明的权威依据下，由 Agent 编写完整的 Candidate Semantic Model，由 CLI 做只读确定性校验并给出 review digest，用户确认后由 CLI 原子提升为 Semantic Model 并保留必要 history；本过程不通过 Semantic Delta 演进模型，也不落实单次 Change 的项目改动。
---

## MODIFIED Sections

### Section: 显式处理 Active Candidate

进入 Build 时已有活动 Candidate，Agent 向用户呈现其基准和完整性状态，按需查询文件清单。由用户明确选择继续，或授权丢弃后重新初始化。

- **检测到活动 Candidate**

  - 在用户作出选择前，Agent 不自行继续或替换该 Candidate。
  - 用户选择继续时，Agent 保留现有 Candidate，跳过初始化。
