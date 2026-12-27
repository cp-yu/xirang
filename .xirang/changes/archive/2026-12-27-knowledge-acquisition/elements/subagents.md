---
entity: element-declaration
identity: subagents
---

## MODIFIED Sections

### Section: 独立取得判断依据

Subagent 在与 [Agent](element:agent) 隔离的上下文中，依据整体目标和本次委派，独立判断需要哪些信息，自主调查项目事实和相关依赖。查找影响范围、浏览模型和查询关系时，使用 [CLI 提供的结果](element:model-reading)，不自行重做已有的投影。可以结合当前问题用其他工具检索、筛选和组织结果。

Reviewer 与 Optimizer 通过原始项目根、Change 名和委派编号取得[委派上下文](element:delegation)，自行读取 Semantic Model、Change 和当前项目证据。Agent 按各自的委派要求提供与任务有关的项目约束，按需向 Reviewer 补充背景。请 Optimizer 接续中断的原委派时，Agent 说明进展和继续工作的要求。

- [Reviewer](element:reviewer) 针对当前委派核查受审提交和证据。Agent 可按整体审查或复审的目的续用或更换 Reviewer。
- [Optimizer](element:optimizer) 从实现、Change、目标语义与适用的既有优化交付独立判断，不读取审查评价。
- [Experimenter](element:experimenter) 读取问题、约束、决策背景和所需的项目证据，独立设计并执行实验，不要求已有完整的 Change。
