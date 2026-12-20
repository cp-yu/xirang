---
entity: element-declaration
identity: candidate
kind: element
parent: semantic-model-build
title: Candidate
definition: Candidate 是 Semantic Model Build 中由 Agent 编写的完整 Candidate Semantic Model。它以统一形式表达目标模型（Architecture 与 Element Contracts 一体），经 CLI 只读确定性校验给出 review digest，用户确认后由 CLI 原子提升为 Semantic Model。
---

## MODIFIED Sections

### Section: Candidate 统一表达目标模型

Candidate SHALL 以统一形式表达目标 Semantic Model：Architecture 与 Element Contracts 一体编写。

- **Candidate 校验**

  - 用户确认 Candidate 版本
  - CLI 对 Candidate 做只读确定性校验并给出 review digest

- **Candidate 原子提升**

  - 用户确认该版本
  - CLI 将 Candidate 原子提升为 Semantic Model
  - 保留必要 history

- **临时 scaffolding 不定义 durable 语义**

  - Candidate 过程中存在临时 scaffolding（如 build.md）
  - 该 scaffolding 不定义 durable 语义

构建制品定义 SHALL 分开标识 CLI 管理的 `candidate.yaml`、作者编写的临时 `build.md`、三分区 Candidate 模型、只读校验结果、提升后的 Semantic Model 的三分区与历史快照。Element 的契约随本单元持久化。构建依据、记录快照与历史只供形成、审计或恢复，不是 Semantic Model 来源或运行时回退，不另要求 evidence.yaml、domain-map 或规格回填文件。
