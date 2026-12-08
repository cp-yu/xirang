---
entity: element-declaration
identity: semantic-model-build
kind: element
parent: realization-process
title: Semantic Model Build
definition: Semantic Model Build 是 Realization 推进过程中构建或重建 Semantic Model 的过程。它在用户授权的探索范围与声明的权威依据下，由 Agent 编写完整的 Candidate Semantic Model，由 CLI 做只读确定性校验并给出 review digest，用户确认后由 CLI 原子提升为 Semantic Model 并保留必要 history；本过程不通过 Semantic Delta 演进模型，也不落实单次 Change 的项目改动。
---

## MODIFIED Sections

### Section: 按独立演进边界编写 Sections

Semantic Model Build SHALL 以机制或规则体能否独立新增、修改或移除判断 Section 边界，并把承诺写在产生它的机制中；SHALL NOT 按句子、分句、`SHALL` 数量、单条承诺或目标条数机械拆分。

- **动作与结果不可分**

  - 条件、动作、结果与保证属于同一不可独立演进的机制
  - Build 将它们保留在一个 Section 中

### Section: 保留独立整体约束

Element Contract 中只复述 Declaration Definition 或 sibling Sections 语义并集且不增加规范承诺的条目 SHALL NOT 成为 Section；独立的不变量、顺序、原子性、一致性或完成条件 SHALL 仍被表达，但不要求各自成为 Section。

- **父级定义跨子能力顺序**

  - 整体 Element 需要约束多个子行为的顺序
  - Build 在负责的 Section 中保留该整体约束

### Section: 确定性校验后执行独立语义审查

完整 Candidate 通过 `candidate validate` 后，Semantic Model Build SHALL 启动一个新的 read-only clean-context 通用 subagent，要求其自行读取 `candidate.yaml`、`build.md`、四分区、权威来源、必要证据与 validation 结果并审查授权完整性和语义正确性；审查范围包括按机制划分的 Section 边界，以及规则正文不插例、Acceptance Case 仅在验收区且由适用机制推出并具有信息增量。这两项判据只适用于本次 Build 新写或修改的 Contract；与正式模型一致、原样沿用的 Contract 不因这两项单独构成阻塞问题。

- **Candidate 结构有效**

  - deterministic validation 没有 ERROR
  - Build 在向用户呈现 digest 前执行独立 semantic review

- **可选 subagent 加速探索**

  - 并行探索有助于 Agent 理解用户批准的项目范围
  - Agent MAY 使用 task-specific prompts 调用 subagents
  - Candidate validation 与 promotion SHALL NOT 依赖 subagent availability 或固定 subagent role
