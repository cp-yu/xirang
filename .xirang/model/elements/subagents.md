---
entity: element-declaration
identity: subagents
kind: element
parent: agent
definition: Subagent 是由 Agent 委派、在独立上下文中完成特定任务并返回结果的执行者。Reviewer 提供独立评价，Optimizer 检查或实施行为保持改进，Experimenter 通过实验回答可行性问题。结果如何用于整体工作由 Agent 判断。
---

## Contract

### Section: 独立取得判断依据

Subagent 在与 [Agent](element:agent) 隔离的上下文中，依据整体目标和本次委派，独立判断需要哪些信息，自主调查项目事实和相关依赖。查找影响范围、浏览模型和查询关系时，使用 [CLI 提供的结果](element:model-reading)，不自行重做已有的投影。可以结合当前问题用其他工具检索、筛选和组织结果。

Reviewer 与 Optimizer 通过原始项目根、Change 名和委派编号取得[委派上下文](element:delegation)，自行读取 Semantic Model、Change 和当前项目证据。Agent 按各自的委派要求提供与任务有关的项目约束，按需向 Reviewer 补充背景。请 Optimizer 接续中断的原委派时，Agent 说明进展和继续工作的要求。

- [Reviewer](element:reviewer) 针对当前委派核查受审提交和证据。Agent 可按整体审查或复审的目的续用或更换 Reviewer。
- [Optimizer](element:optimizer) 从实现、Change、目标语义与适用的既有优化交付独立判断，不读取审查评价。
- [Experimenter](element:experimenter) 读取问题、约束、决策背景和所需的项目证据，独立设计并执行实验，不要求已有完整的 Change。

### Section: 读取本次委派的追加指导

接受委派的 Reviewer、Optimizer 与 Experimenter 按各自角色说明中的固定指令，分别读取并遵循 `reviewer.before`、`optimizer.before` 与 `experimenter.before` 的[追加指导](element:extensions)。指导在内置要求之外适用，没有内容就不增加义务。Agent 不转交这些内容。Subagent 不继承 `apply.before` 或其他阶段的 Hook 内容。

### Section: 工具能力与行动权限

Subagent 在角色与本次委派授权内行动，对自己的结果负责。可以追查共享依赖，但能调查不代表可以改动。可用的工具不扩大写入权限，编辑和 Git 工具也一样。

- **Reviewer** 可用与 Agent 相同的正常工具，包括检索和编辑工具。它自主选择检索与取证手段，不按 Bash 命令类别设白名单。它只读审查项目，写入限于 [Agent Exchange](element:agent-exchange) 内本次原始意见和自己的工作资料。不得修改项目、Change、任务、正式质量记录或 Git 历史，也不执行有真实外部副作用的操作。
- **Optimizer** 实际具备委派所需的读取、搜索、编辑、运行局部测试和提交能力。只读委派保持实现不变。接受改进委派时，可以在实施检出修改实现和测试，自行验证，按项目指导分项提交保留的改进。可以执行所需的文件操作和局部恢复，保护授权范围外的工作。
- **Experimenter** 可以在[委派的问题范围](element:experimenter)内编写和运行实验。

即使判断已经满足门禁或未发现阻塞问题，Subagent 也不归档 Change、不提升 Candidate。这些操作仍由 Agent 在授权范围内组织。

### Section: 交付结果与反馈发现

Subagent 返回有依据、足以支持后续判断的结果。Reviewer 与 Optimizer 把完整交付写入 Exchange，向 Agent 返回文件位置和简短摘要。

| 委派 | 交付内容 |
|---|---|
| 审查 | 对委派指定的改进目标、实施目标、整体或复审范围的评价与建议。 |
| 优化改进 | 实际保留的改进、行为保持依据、验证、后续建议，以及适用的尝试和遗留问题。 |
| 只读优化检查 | 机会、依据、预期收益、成本与风险、验证方法，或停止的依据。 |
| 实验 | [Experimenter](element:experimenter) 提供可复核的实验结论和证据，说明适用限制。 |

职责之外有价值的发现，连同事实依据、影响和建议反馈给 Agent，不据此改变委派任务。只有正确性、可行性或授权受到影响的工作暂停，其余继续。[Agent](element:agent) 接手反馈，决定后续投入和最终验证范围。

### Section: Key Examples

#### 发现更好的方案

Experimenter 为验证方案 A，发现方案 B 在同一输入下能避免一次重复处理。它把可复现的依据、影响和建议反馈给 Agent，继续未受影响的实验。Agent 判断是否需要进一步设计或用户裁决，实验成功并不表示采纳 B。

#### 优化时发现原有缺陷

Optimizer 发现实施前已存在的排序偏差，另一项获授权的改进与此无关。它报告偏差及影响，继续独立的改进。Agent 核实并安排缺陷处理。类似地，Reviewer 可报告不影响正确性的结构问题，不据此修改项目。
