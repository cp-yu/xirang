---
entity: element-declaration
identity: semantic-model-build
kind: element
parent: realization-process
title: Semantic Model Build
definition: |-
  Semantic Model Build 是 Realization 推进过程中构建或重建 Semantic Model 的过程。它在用户授权的探索范围与声明的权威依据下，由 Agent 编写完整的 Candidate Semantic Model，由 CLI 做只读确定性校验并给出 review digest，用户确认后由 CLI 原子提升为 Semantic Model 并保留必要 history；本过程不通过 Semantic Delta 演进模型，也不落实单次 Change 的项目改动。
---

## MODIFIED Sections

### Section: 确定性校验后执行独立语义审查

完整 Candidate 通过 `candidate validate` 后，Semantic Model Build SHALL 启动一个新的 read-only clean-context 通用 subagent，要求其自行读取 `candidate.yaml`、`build.md`、四分区、权威来源、必要证据与 validation 结果并审查授权完整性和语义正确性；审查范围包括按机制划分的 Section 边界，以及规则正文不插例、Acceptance Case 仅在验收区且具有信息增量且与 Contract 其余承诺一致。这两项判据只适用于本次 Build 新写或修改的 Contract；与正式模型一致、原样沿用的 Contract 不因这两项单独构成阻塞问题。

- **Candidate 结构有效**

  - deterministic validation 没有 ERROR
  - Build 在向用户呈现 digest 前执行独立 semantic review

- **可选 subagent 加速探索**

  - 并行探索有助于 Agent 理解用户批准的项目范围
  - Agent MAY 使用 task-specific prompts 调用 subagents
  - Candidate validation 与 promotion SHALL NOT 依赖 subagent availability 或固定 subagent role

### Section: 按项目配置形成 Candidate hierarchy

Semantic Model Build SHALL 在 Modeling Decision Gate 与首次 Candidate hierarchy 写入前消费 normalized `decomposition`：完整读取解析路径指向的指导文件，并按其形成 Candidate hierarchy；文件缺失或不可读时 fail closed。CLI 解析是机械的名称到路径映射，SHALL NOT 解释方法论内容。拆分指导只决定 Element abstraction/refinement 使用的分解坐标系，SHALL NOT 覆盖用户授权、证据权威、Element Contract 或 Relationship 语义。

- **读取解析后的指导文件**

  - 有效配置的 `decomposition` 解析出指导文件路径
  - Build 在结构决策前完整读取该文件并遵循其拆分指导
  - 按单一维度组织同组兄弟，核对按需精化的概念边界和对父级的贡献

- **指导文件不可用时停止结构形成**

  - 解析路径的指导文件缺失或不可读
  - Build fail closed 并报告该解析路径
  - 不以任何默认方法继续写入 Candidate hierarchy

- **独立语义审查检查拆分一致性**

  - Candidate 进入 clean-context semantic review
  - review 检查 hierarchy 是否一致应用已选择的拆分指导
  - 检查同一 sibling set 未混合不相容的职责、生命周期、部署或实现维度

### Section: 先初始化再记录构建依据

Semantic Model Build SHALL 在确定 Candidate baseline 并执行 `candidate init` 后，才将授权范围、权威顺序和当前要求写入 `.xirang/candidate/build.md`。独立的 CLI 托管决策记录 MAY 在 Candidate 初始化前建立，但不得提前写入尚不存在的 Candidate build.md；它不能绕过后续范围、依据与精确版本确认。

- **开始新的 Build**

  - 用户已选择 Candidate baseline
  - Agent 先初始化 Candidate workspace，再写入 build.md
