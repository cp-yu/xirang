---
entity: element-declaration
identity: semantic-model-build
kind: element
parent: realization-process
title: Semantic Model Build
definition: Semantic Model Build 是 Realization 推进过程中构建或重建 Semantic Model 的过程。它在用户授权的探索范围与声明的权威依据下，由 Agent 编写完整的 Candidate Semantic Model，由 CLI 做只读确定性校验并给出 review digest，用户确认后由 CLI 原子提升为 Semantic Model 并保留必要 history；本过程不通过 Semantic Delta 演进模型，也不落实单次 Change 的项目改动。
---

## MODIFIED Sections

### Section: 产出完整 Candidate

Semantic Model Build SHALL 产出一个完整四分区 Candidate Semantic Model。

- **Candidate 可供审查**

  - 模型编写完成
  - Candidate 联合包含 Metamodel、Elements、Relationships 与 Views

- **Candidate 按四分区编写**

  - Agent 已解决所需的 semantic decisions
  - SHALL 编写 `.xirang/candidate/{metamodel,elements,relationships,views}/`，使其共同组成一个 Candidate
  - 每个 `elements/<identity>.md` 单元 SHALL 同时承载一个 Element Declaration 与至多一个 Element Contract（正文为 `## Contract`）
  - SHALL NOT 创建 `candidate/architecture`、`candidate/contracts` 或其他平行 Contract store

- **Required element 需要 contract**

  - Agent 编写 `contract: required` 的 element kind
  - 每个 required element SHALL 在其自身 `elements/` 单元正文中携带 Contract（至少一个 Section）
  - Agent SHALL 将缺失 Contract 视为 decision gap，不得创建 catch-all owner 或独立 Spec 单元

### Section: 确定性校验后执行独立语义审查

完整 Candidate 通过 `candidate check` 后，Semantic Model Build SHALL 启动一个新的 read-only clean-context 通用 subagent，要求其自行读取 `candidate.yaml`、`build.md`、四分区、权威来源、必要证据与 validation 结果并审查授权完整性和语义正确性；审查范围包括按机制划分的 Section 边界，以及规则正文不插例、示例仅在 Key Examples 中且具有信息增量且与 Contract 其余承诺一致。这两项判据只适用于本次 Build 新写或修改的 Contract；与正式模型一致、原样沿用的 Contract 不因这两项单独构成阻塞问题。

- **Candidate 结构有效**

  - deterministic validation 没有 ERROR
  - Build 在向用户呈现 digest 前执行独立 semantic review

- **可选 subagent 加速探索**

  - 并行探索有助于 Agent 理解用户批准的项目范围
  - Agent MAY 使用 task-specific prompts 调用 subagents
  - Candidate validation 与 promotion SHALL NOT 依赖 subagent availability 或固定 subagent role
