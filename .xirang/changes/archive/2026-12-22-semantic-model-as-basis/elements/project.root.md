---
operation: MODIFIED
entity: element-declaration
identity: project.root
kind: project
parent: null
definition: 息壤（Xirang）是面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。Semantic Model 表达项目应该是什么，Change 承载用户授权的演进意图，Realization 将这些意图落实为项目状态。三者使 Agent 能基于统一的项目认知探索需求、形成方案、实现代码、组织独立审查并按授权归档 Change。
---

## ADDED Sections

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

## MODIFIED Sections

### Section: 以用户意图驱动项目演进

息壤 SHALL 以 Semantic Model 表达用户意图，以 Change 承载新的演进意图，并通过 Realization 落实项目构建与变更。Agent 帮助用户澄清意图，将意图忠实地表达在模型与每个 Change 中，在授权范围内落实，并区分项目现状与用户期望。

息壤 SHALL 充分发挥 Agent 的理解、判断与创造能力，由框架提供履行职责所需的充分依据、明确边界与可靠的确定性操作。「CLI 与运行时 Agent 的分工」和「上下文内容设计原则」分别规定如何落实。
