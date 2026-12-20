---
entity: element-declaration
identity: semantic-model-build
kind: element
parent: realization-process
title: Semantic Model Build
definition: Semantic Model Build 是 Realization 推进过程中构建或重建 Semantic Model 的过程。它在用户授权的探索范围与声明的权威依据下，由 Agent 编写完整的 Candidate Semantic Model，由 CLI 做只读确定性校验并给出 review digest，用户确认后由 CLI 原子提升为 Semantic Model 并保留必要 history；本过程不通过 Semantic Delta 演进模型，也不落实单次 Change 的项目改动。
---

## ADDED Sections

### Section: 从 legacy 文档恢复语义需 Agent 选择归属

Semantic Model Build 从 legacy 文档或 current Semantic Model 恢复仍适用的行为时，SHALL 由 Agent 确定每段内容归属于哪个 Element、哪个层级、哪个 Contract Section。内容归属是语义选择，需要 model 理解能力，不得由文件名称、标题匹配或程序化映射自动决定。

- **纯复制可直接做**

  - 恢复内容可直接复制且无需改写
  - Agent MAY 直接复制

- **非复制改写必须通过 Subagent**

  - 恢复内容需要改写或词汇迁移（如 `spec` → `contract`、`architecture-delta.c4` → 三分区 Semantic Delta、`.opsx` → `.xirang`）
  - Agent SHALL 通过 Subagent 完成（有 Subagent 时）
  - SHALL 使用初始阶段用户选择的模型

- **已覆盖内容不重复添加**

  - Candidate 已有内容覆盖 legacy 文档的同义行为
  - Agent SHALL 跳过该内容

- **退役行为不复活**

  - legacy 文档包含已明确排除的退役行为（如 architecture-delta.c4 持久化、Spec store/registry/frontmatter、`xirang change/spec/diff` 命令组、独立 `xirang sync` 或 `--no-sync`、impact-sweeper、operation label 接受）
  - Agent SHALL NOT 将该行为写入 Candidate
  - SHALL 在 `build.md` 中记录 covered、added 与 retired 的 sources

### Section: 复用 Decision Record 形成 Candidate

Build SHALL 使用独立的 Build Record，按共享的写作与确认规则维护设计。对照完整最新 Record 直接核对适用的已确认承诺，保留条件、数值、时序、例外和正反例的具体验收结果。先解决影响目标的 pending 决策、遗漏和矛盾，不适用或无影响项说明理由。excluded 和 informative 只保留必要依据。CLI 比对已确认结构，Agent 判断语义忠实性。不存在来源时须在 `build.md` 写明用户豁免或无规范性确认，不创建空记录。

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
  - clean Candidate 只有空的三个语义分区，不预设根标识、Kind 或项目定义；首次 Build 同样可从此起点编写。当前 Semantic Model MAY 作为选定证据但不被复制到 Candidate

- **用户指定构建起点**

  - 用户选择"使用指定内容作为起点"
  - Candidate 仅从用户批准的路径初始化
  - SHALL NOT 推断额外的 baseline 路径

### Section: 确定性校验后执行独立语义审查

完整 Candidate 通过 `candidate check` 后，Semantic Model Build SHALL 启动一个新的 read-only clean-context 通用 Subagent，要求其自行读取 `candidate.yaml`、`build.md`、三分区、权威来源、必要证据与 validation 结果并审查授权完整性和语义正确性；审查范围包括按机制划分的 Section 边界，以及规则正文不插例、示例仅在 Key Examples 中且具有信息增量且与 Contract 其余承诺一致。这两项判据只适用于本次 Build 新写或修改的 Contract；与 current Semantic Model 一致、原样沿用的 Contract 不因这两项单独构成阻塞问题。

- **Candidate 结构有效**

  - deterministic validation 没有 error
  - Build 在向用户呈现 digest 前执行独立 semantic review

- **可选 Subagent 加速探索**

  - 并行探索有助于 Agent 理解用户批准的项目范围
  - Agent MAY 使用 task-specific prompts 调用 Subagents
  - Candidate validation 与 promotion SHALL NOT 依赖 Subagent availability 或固定 Subagent role

### Section: Candidate 修改后重新审查

任何 Candidate 修改 SHALL 使先前 semantic review 结论失效；Build SHALL 重新运行 deterministic validation，并启动另一个新的 clean-context Subagent。

- **修正 Review Finding**

  - Agent 修改 Candidate source
  - Build 不恢复或复用原 Subagent 上下文

### Section: 缺少 Clean Context 时 Fail Closed

当前工具无法提供 clean-context Subagent 时，Semantic Model Build SHALL 暂停并报告缺失能力，SHALL NOT 退化为 authoring Agent 自审。

- **工具不支持隔离委派**

  - Build 到达 semantic review gate
  - Build 不向用户声明 Candidate 已通过完整审查

### Section: 编写完整 Element Definition

Semantic Model Build SHALL 结合 Element 的 parent、children 与 siblings 编写完整 Definition，使 Agent 可仅从 Declaration 与相邻层级上下文识别该 Element 的概念内涵、独立理由和范围边界。

- **Definition 只是标题换写**

  - Candidate Declaration 未完整表达 Element 的概念内涵或边界
  - Build 在进入 Contract 层前修正该 Definition

### Section: 复制记录来源后确认精确 Candidate

有来源时，Build SHALL 将唯一适用活动记录的精确原始字节复制到 Candidate 的 `records/<原始文件名>`，保留文件名大小写和换行。首次和恢复复制都先核对来源、祖先目录、受控目录与目的文件。目录必须真实，目标仅可缺失或为同名普通文件，拒绝符号链接、路径逃逸与额外来源。若已有来源与选定标识不同，先调和，不能擅自替换。只在已核实目录中独占创建临时文件后重命名发布，不通过目的文件写入，不从命令输出复写。失败或中断保留活动来源，未取得所需快照时不得将预检结果交付审阅。

Build SHALL 对最终 Candidate 执行只读校验、独立审查和用户 digest 确认。有记录时在请求确认前和确认后调用提升前，以快照的精确文件名核对活动来源字节。缺失、不可读或不一致时停止，调和来源并按需重新复制、校验、审查和确认。用户或 Agent 修改了 Candidate、或 digest 改变时，原审阅和确认失效。无来源时核实记录决策，仍须校验、审查和确认。提升后核实 history 与来源清理结果，快照仅留在历史中。

## REMOVED Sections

### Section: 从 legacy 文档恢复语义需 agent 选择归属

### Section: 复用确认记录形成 Candidate
