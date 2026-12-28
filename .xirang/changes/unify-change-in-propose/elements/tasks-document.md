---
operation: MODIFIED
entity: element-declaration
identity: tasks-document
definition: "Tasks 是 Change Plan 中安排实施目标、跟踪必要修正和记录工作处置的文档。Proposal 说明要达成哪些改进，实施目标说明为取得或验证这些成果做了什么、还要做什么、依据什么判断完成。任务记录本身不是完成的证据。"
---

## MODIFIED Sections

### Section: 按可验证的成果安排实施目标

每个完整的 Change 都有 `tasks.md`。从 [Proposal](element:proposal-document) 的改进目标出发，结合 [Design](element:design-document) 和适用的 [Expected Semantic Model](element:expected-semantic-model)，确定为本次改进所做和要做的实施或独立验证工作。形成 Change 前已经为本次改进完成的工作同样列入实施目标。仅复用项目已有的能力，不把这项能力本身列为本次工作。没有这类工作且没有既有实施目标时，明确声明没有实施目标。Semantic Delta 为空也可能有工作；即使有模型改动，也未必需要修改实现。纯粹整理模型时，不为此虚构工作。

每个实施目标有清楚的完成边界和验证方向。一个实施目标可以支撑多项改进，同一项改进也可以由多个实施目标共同达成。多个部分需要共同落实同一个实施目标时，仍只列一项，不按完成进度或文件、组件、Section、示例的数量拆分。

在 [Propose](element:propose) 中起草任务时，Agent 只列实施目标，不预排具体实施文件、测试操作、命令或一般的技术次序。修订时按 [Change 写作](element:change-authoring)保留已有的实施目标及其处置。扩大范围时，原目标的完成记录仍成立，就保留它，为新增工作另列实施目标。原来没有实施目标、只需跟踪修正时，保留无实施目标声明，不为修正补造实施目标。

用户明确指定的[实施次序](element:change-plan)要体现在任务排列中，并在 [Apply](element:apply) 中遵守。该要求同时写进 Proposal 或 Design 至少一处；若还约束演进完成后持续成立的行为或数据状态，也写进相应的 Contract。一般的实施次序和技术依赖由 Agent 在 Apply 中决定，可以根据代码与测试现状安排。
