---
entity: element-declaration
identity: semantic-model-build
kind: element
parent: realization-process
title: Semantic Model Build
definition: Semantic Model Build 是 Realization 推进过程中构建或重建 Semantic Model 的过程。它在用户授权的探索范围与声明的权威依据下，由 Agent 编写完整的 Candidate Semantic Model，由 CLI 做只读确定性校验并给出 review digest，用户确认后由 CLI 原子提升为 Semantic Model 并保留必要 history；本过程不通过 Semantic Delta 演进模型，也不落实单次 Change 的项目改动。
---

## ADDED Sections

### Section: 整体替换 current Semantic Model

Promotion SHALL 以 Candidate 的三个分区整体替换 `.xirang/model/`；Candidate 中不存在的 current Semantic Model 单元 SHALL NOT 被保留。

- **Candidate 删除旧单元**

  - 已确认 Candidate 不包含旧模型中的实体
  - promotion 后该实体不再属于 current Semantic Model

## MODIFIED Sections

### Section: 选择探索范围与 Candidate 起点

Build 启动时 SHALL 让用户选择探索范围（whole project、code and tests、documentation and current Xirang 或 custom paths and rules），并在当前 Semantic Model 存在时显式选择 Candidate 起点（基于当前模型构建、重新构建或使用指定内容作为起点）。

- **用户选择探索范围**

  - Build 在无 active Candidate 时启动
  - 用户声明的 source-of-truth 约束被记录在 `build.md`
  - 不静默将代码、测试、文档、配置、Git history 或当前 Xirang 指定为 source of truth

- **用户选择基于当前模型构建**

  - 用户选择“基于当前 Xirang 构建”
  - Candidate 从当前 Semantic Model 初始化，且 digest-confirmed promotion 前当前 Semantic Model 保持不变

- **用户选择重新构建**

  - 用户选择“重新构建 Xirang”
  - clean Candidate 只有空的四个语义分区，不预设根身份、Kind 或项目定义；首次 Build 同样可从此起点编写。当前 Semantic Model MAY 作为选定证据但不被复制到 Candidate

- **用户指定构建起点**

  - 用户选择"使用指定内容作为起点"
  - Candidate 仅从用户批准的路径初始化
  - SHALL NOT 推断额外的 baseline 路径

### Section: 产出完整 Candidate

Semantic Model Build SHALL 产出一个完整三分区 Candidate Semantic Model。

- **Candidate 可供审查**

  - 模型编写完成
  - Candidate 联合包含 Metamodel、Elements 与 Relationships

- **Candidate 按三分区编写**

  - Agent 已解决所需的 semantic decisions
  - SHALL 编写 `.xirang/candidate/{metamodel,elements,relationships}/`，使其共同组成一个 Candidate
  - 每个 `elements/<identity>.md` 单元 SHALL 同时承载一个 Element Declaration 与至多一个 Element Contract（正文为 `## Contract`）
  - SHALL NOT 创建 `candidate/architecture`、`candidate/contracts` 或其他平行 Contract store

- **Required element 需要 contract**

  - Agent 编写 `contract: required` 的 element kind
  - 每个 required element SHALL 在其自身 `elements/` 单元正文中携带 Contract（至少一个 Section）
  - Agent SHALL 将缺失 Contract 视为 decision gap，不得创建 catch-all owner 或独立 Spec 单元

### Section: 原子提升并保留 History

用户确认后，CLI SHALL 将 Candidate 原子提升为 Semantic Model 并保留必要 history。

- **Promotion 成功**

  - 当前 Candidate 匹配已确认 digest
  - current Semantic Model 整体进入新状态且历史保留

### Section: 隔离临时构建依据

`build.md` 等临时 scaffolding SHALL NOT 成为提升后 Semantic Model 的组成。 已确认设计来源快照同样 SHALL 只进入 Build history，不提升为 current Semantic Model 分区。

- **提升 Candidate**

  - promotion 成功
  - `.xirang/model/` 仅包含四个规范分区

### Section: 在编写前通过 Modeling Decision Gate

Semantic Model Build SHALL 在探索授权证据后、首次编写 Candidate 前解决所有会改变目标模型的未决选择，并按权威冲突、Element identity 与边界、hierarchy、Metamodel、Contracts、Relationships 的依赖顺序推进。

- **多个目标模型符合现有依据**

  - 一个未决选择会改变稳定 identity、层级、契约、Kind 或 Relationship
  - Agent 提供受限选项并一次请求一个用户裁决

### Section: 按 BFS 语义层编写 Candidate

Semantic Model Build SHALL 依次编写 Metamodel、Element Declarations 与 hierarchy、Element Contracts、Relationships；每个 Declaration SHALL 在对应 Contract 之前完成完整 Definition，并在每层完成后执行针对该层的 Agent 检查。

- **中间层尚不完整**

  - required Contracts 尚未在 Declaration 层之后写入
  - Build 不对故意不完整的中间状态要求完整 candidate check

### Section: 确定性校验后执行独立语义审查

完整 Candidate 通过 `candidate check` 后，Semantic Model Build SHALL 启动一个新的 read-only clean-context 通用 subagent，要求其自行读取 `candidate.yaml`、`build.md`、三分区、权威来源、必要证据与 validation 结果并审查授权完整性和语义正确性；审查范围包括按机制划分的 Section 边界，以及规则正文不插例、示例仅在 Key Examples 中且具有信息增量且与 Contract 其余承诺一致。这两项判据只适用于本次 Build 新写或修改的 Contract；与 current Semantic Model 一致、原样沿用的 Contract 不因这两项单独构成阻塞问题。

- **Candidate 结构有效**

  - deterministic validation 没有 error
  - Build 在向用户呈现 digest 前执行独立 semantic review

- **可选 subagent 加速探索**

  - 并行探索有助于 Agent 理解用户批准的项目范围
  - Agent MAY 使用 task-specific prompts 调用 subagents
  - Candidate validation 与 promotion SHALL NOT 依赖 subagent availability 或固定 subagent role

### Section: Promotion 后验证 Build 后置条件

Promotion 成功后，Semantic Model Build SHALL 依次确认 Candidate inactive、current Semantic Model 通过 `arch check`，且可读内容与已确认目标一致，才报告 Build 完成。

- **Post-promotion Validation 有 Warning**

  - current Semantic Model validation success 且包含 warnings
  - Build 报告 warnings 但仍可完成

### Section: 后置条件失败时不自动重试

任一 promotion 后置条件失败时，Semantic Model Build SHALL 报告 promotion 是否成功、失败条件及当前 Semantic Model/Candidate 状态，SHALL NOT 自动再次 promotion。

- **Promotion 成功但 Candidate 仍 Active**

  - post-promotion status 不满足生命周期条件
  - Build 停止完成声明并报告异常

### Section: 从 legacy 文档恢复语义需 agent 选择归属

Semantic Model Build 从 legacy 文档或 current Semantic Model 恢复仍适用的行为时，SHALL 由 Agent 确定每段内容归属于哪个 Element、哪个层级、哪个 Contract Section。内容归属是语义选择，需要 model 理解能力，不得由文件名称、标题匹配或程序化映射自动决定。

- **纯复制可直接做**

  - 恢复内容可直接复制且无需改写
  - Agent MAY 直接复制

- **非复制改写必须通过 subagent**

  - 恢复内容需要改写或词汇迁移（如 `spec` → `contract`、`architecture-delta.c4` → 三分区 Semantic Delta、`.opsx` → `.xirang`）
  - Agent SHALL 通过 subagent 完成（有 subagent 时）
  - SHALL 使用初始阶段用户选择的模型

- **已覆盖内容不重复添加**

  - Candidate 已有内容覆盖 legacy 文档的同义行为
  - Agent SHALL 跳过该内容

- **退役行为不复活**

  - legacy 文档包含已明确排除的退役行为（如 architecture-delta.c4 持久化、Spec store/registry/frontmatter、`xirang change/spec/diff` 命令组、独立 `xirang sync` 或 `--no-sync`、impact-sweeper、operation label 接受）
  - Agent SHALL NOT 将该行为写入 Candidate
  - SHALL 在 `build.md` 中记录 covered、added 与 retired 的 sources

## REMOVED Sections

### Section: 整体替换正式模型
