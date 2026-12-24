---
entity: element-declaration
identity: project.root
kind: project
parent: null
definition: 息壤（Xirang）是面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。Semantic Model 表达项目应该是什么，Change 承载用户授权的演进意图，Realization 将这些意图落实为项目状态。三者使 Agent 能基于统一的项目认知探索需求、形成方案、实现代码、组织独立审查并按授权归档 Change。
---

## Contract

### Section: 以用户意图驱动项目演进

用户意图包括项目意图和演进意图。项目意图说明项目应该是什么，演进意图说明项目应该如何变化。息壤 SHALL 以 Semantic Model 表达项目意图，以 Change 承载新的演进意图，并通过 Realization 落实项目构建与变更。Agent 帮助用户澄清意图，将意图忠实地表达在模型与每个 Change 中，在授权范围内落实，并区分项目现状与用户期望。

息壤 SHALL 充分发挥 Agent 的理解、判断与创造能力，由框架提供履行职责所需的充分依据、明确边界与可靠的确定性操作。「CLI 与运行时 Agent 的分工」和「上下文内容设计原则」分别规定如何落实。

### Section: 保留用户授权

息壤 SHALL 由用户保留意图确认和无法由语义与项目证据确定之决策的授权权力。

- **遇到未决语义**
  - 目标层级、契约或关系无法从权威依据确定
  - Agent 请求用户裁决而不自行猜测

### Section: 表达项目意图与范围

息壤 SHALL 让用户表达项目行为、架构意图、所有权、边界与语义协作，构成 Agent 可在不发明重大决策的前提下编译的模型。Agent 结合适用项目要求完整表达用户意图，合理补全其成立所需的细节，使承诺的范围与强度有据可依。超出这些依据的能力作为建议交用户决定。

- **Agent 编译一个 Change**
  - Agent 探索、提议、实现、验证、同步或归档一个 Change
  - 它 SHALL 将模型分区与 Element Contracts 视为同一个 Xirang Semantic Model 的组成来源
  - SHALL 只把实现代码用作当前证据

### Section: 保持稳定成功标准

息壤 SHALL 提供确定的 CLI 入口与生成的 Agent 工作流。通常由 Agent 形成 Change、落实目标并依据可复现证据和独立评价判断实施结果。每项改进都须达成，共同解决约定的问题；落实结果须符合本次约定及项目的长期承诺。通过 Apply 完成实施时，除非用户明确要求跳过，须取得对完整 Change 的独立评价；Agent 负责解决已证实的偏差，确认必要验证成立。

用户掌握归档授权。用户知悉未完成工作与审查情况后也可选择直接交付。交付在一次调用中校验并应用 Semantic Delta，归档 Change；放弃只归档，不应用 Delta。归档结果不证明实施或审查完成。CLI 的旧版本用法不保证在新版本中继续可用，允许用户与 Agent 协作完成升级适配。

- **Change 达到稳态**
  - 一个 Change 完成
  - 项目持续承诺的外部可观察行为 SHALL 由 Element-owned Contracts 表达
  - 其架构意图 SHALL 由稳定 Elements、refinement containment 与类型化语义关系表达
  - validation SHALL 在提升前检测不完整或矛盾的 source

### Section: 维护全局语义不变量

非空语义模型 SHALL 恰有一个 Project Root；每个非根 Element SHALL 恰有一个 parent；稳定 Element identity SHALL 独立于 containment path；每个 Element Contract SHALL 有一个显式 owner Element；contract required 的 Elements SHALL 具有真实契约。

- **source 不完整**
  - 绑定、层级决策、契约、关系端点或必需策略无法从授权 source 确定
  - 息壤 SHALL 报告审查缺口
  - SHALL NOT 从文件名、imports、calls、source 布局、文本相似性或 catch-all owner 推断该决策

### Section: 独立产品与持久工作区

息壤 SHALL 通过唯一 `xirang` CLI 与 `.xirang` workspace 独立运行。Setup、Project Build、Candidate、current Semantic Model 与 history SHALL 具有明确边界，且不得存在 migration 或 history fallback semantic stores。

- **项目 setup 或 build**
  - 息壤创建 setup skeleton 或 Agent 构建 Candidate
  - generated workflows SHALL 使用当前 Xirang identity 和统一 Semantic Model
  - retired bootstrap/migration workspaces SHALL 仅归档为 history evidence
  - runtime SHALL NOT 消费这些 retired inputs

### Section: 证据门禁的源提升

Candidate 模型与本次用户要求 SHALL 在 `.xirang/candidate/` 中保持隔离，直到记法、identities、policies、relationships、平台行为与 rollback path 通过 validation，且用户明确授权当前 `reviewDigest`。

- **Candidate 有未解决缺口**
  - required validation 或 human decision 缺失
  - `.xirang/model/` SHALL 保持不变

- **用户确认后 Candidate 改变**
  - `build.md` 或 Candidate source 在用户确认后发生变化
  - prior authorization SHALL 失效
  - promotion SHALL 要求新的 valid `reviewDigest`

- **Promotion 成功**
  - confirmed digest 仍新鲜且原子转换完成
  - `.xirang/model/` SHALL 被完整替换
  - previous Semantic Model SHALL 保存在 `.xirang/history/`

### Section: CLI 与运行时 Agent 的分工

息壤 SHALL 在设计和实现 CLI 能力时，先判断运行时 Agent 能否利用已有信息与工具完成任务，再根据可核实的可靠性或效率收益判断程序化实现是否值得维护。CLI 提供可复现的事实、权威信息的获取途径和必要操作，负责适用的标识、权限、有效性、并发与原子写入保障。运行时 Agent 在授权范围内取得上下文、判断意图、选择方法并验证结果。原意或历史依据无法可靠确定时，保留原件并请用户裁决。

Agent SHALL 依据客观证据区分两种判断：Verification（验证）判断成果是否满足规定要求，包括 [Change Plan](element:change-plan) 对本次演进的约束及目标模型的全部适用规范；Validation（确认）判断用户意图是否在各自范围内得到忠实、完整的表达，在预期使用场景下能否或是否已经得到落实。Review（审查）系统分析和评价工作成果与相关证据，识别问题、风险与不足，可支持任一判断或两者。审查的目的与是否由独立角色执行分别确定。

区分程序保证与协作结果，按各自的适用条件核实。验证投入与产品承诺分别确定。仅凭最终结果不能判定过程约束是否满足。交给 Agent 的判断以实际任务中能否取得所需信息、保留原意、完成任务或在依据不足时停下询问为准。评估效率时须计入工具调用、交互和返工。

### Section: 上下文内容设计原则

息壤为 Agent 与 Subagent 选取、组织和表达进入 LLM 上下文的信息时，SHALL 兼顾三个目标：

- **充分性**：执行者在需要时能从自己的入口取得当前判断所需的充分依据。按照执行者作出判断时所需要的知识组织内容，直接提供，或明确何时、从何处读取。
- **注意力效率**：只提供与当前工作相关、执行者无法自行推知的内容。优先使用准确、通用的专业术语，一个准确的词已能表达的含义，不再另加说明。同一知识只在一处维护，相关内容整体连贯。
- **自主性**：明确工作目标、项目背景、判断依据、约束与质量要求，只规定为满足约束所必需的步骤和顺序。具体执行策略由 Agent 或 Subagent 结合专业知识和现场信息自主决定。

三者相互制衡，缩短内容不能以缺少判断依据为代价。所需依据取决于要作的判断：判断是否展开某个分支，上层 Definition 就足够；判断方案是否违反既有承诺，须取得完整的相关 Contract。

内容按目标状态表达，不写为纠正旧规则或某次问题而加的反向强调；不了解修改背景的读者按原文应能得出同样的判断和投入。

本原则适用于息壤为 LLM 完成工作而主动设计的信息，包括 skill、Subagent 提示词、reference、CLI 为 Agent 组织的查询结果、诊断与后续操作指引、委派上下文和审查材料。用户项目的源代码和用户提供的原始内容不受此约束，息壤如何组织和呈现它们则受约束。具体设计由各自负责的 Element 规定，其中工作指导的要求见[工作指导](element:guidance)。

### Section: Key Examples

#### 推进项目演进

- 用户表达项目目标或新的变更意图
- Agent 依据相应 Semantic Model 或 Change 推进 Realization
