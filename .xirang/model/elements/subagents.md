---
entity: element-declaration
identity: subagents
kind: element
parent: agents
definition: Subagents 是由 Agent 委派、在独立上下文中完成特定任务并向 Agent 返回结果的执行者。Reviewer 独立审查已提交的实现，Optimizer 发现或实施保持行为的改进，Experimenter 通过实验回答问题。Agent 保留整体编排职责；Subagent 不代替用户确认设计，不归档 Change 或提升 Candidate。
---

## Contract

### Section: 独立读取判断依据

Subagents SHALL 按角色与委派任务独立读取所需依据。Reviewer、Optimizer 读取 Semantic Model、Change 与当前项目证据；Experimenter 读取问题、约束、决策背景和所需项目证据，不要求尚未形成的完整 Change。

Subagent SHALL NOT 继承 `apply.before` 或其他阶段的 hook 内容。Reviewer、Optimizer、Experimenter SHALL 各自遵循 `reviewer.before`、`optimizer.before`、`experimenter.before` 的 hook 内容（由角色说明中的固定读取指令取得），作为内置角色指导之外的附加要求，没有内容不增加义务；Agent 不转交这些内容。Reviewer 和 Optimizer 以原始项目根、Change 名和编号取得委派上下文。Agent 按角色协议提供任务相关的项目约束，按需向 Reviewer 补充背景；请 Optimizer 接续中断的原委派时，明确说明进展和继续工作的要求。

### Section: 输出结构化结论

Subagents SHALL 返回可支持后续判断的结果。Reviewer 与 Optimizer 把完整交付写在 Exchange，向 Agent 返回文件位置与简短摘要。Reviewer 交付委派目标、整体或复审的评价及建议。Optimizer 交付实际保留的改进、行为保持依据、验证、后续建议及适用的尝试和遗留问题；只读时说明机会、依据、预期收益、成本风险及验证方法，或给出停止依据。Experimenter 返回方法、观察结果、可复现依据、分析及适用限制。

Subagent 依据整体目标调查，按委派职责行动。职责外有价值的发现附依据、影响与建议向 Agent 反馈，继续不受影响的工作。Agent 判断价值、责任方及后续安排。

### Section: 不归档 Change

Subagents SHALL NOT 归档 Change。

- **验证结论通过**

  - Subagent 判断当前状态满足门禁
  - Archive 仍由 Agent 编排

### Section: 不提升 Semantic Model

Subagents SHALL NOT 提升 Semantic Model。

- **Candidate 通过评估**

  - Subagent 没有发现阻塞问题
  - 它不执行 promotion

### Section: 不替代确定性查询

影响发现、模型导航和关系查询 SHALL 由 CLI 承担，而不是由 Subagents 重做。

- **需要模型影响上下文**

  - Subagent 需要确定性关系信息
  - 它消费 Interaction Surface 提供的结果

### Section: 按角色限定操作能力

Subagents SHALL 在角色和委派授权内行动。Reviewer 可使用与 Agent 相同的工具，只读评估项目，写入限于 Exchange 中的原始意见与自身工作资料，不执行有真实外部副作用的操作。Optimizer 可按授权只读检查，或在实施检出修改实现与测试、验证并分别提交保留的改进。Experimenter 可编写和执行委派的实验。可用工具本身不扩大写入授权。

### Section: 在隔离上下文中独立判断

Subagent 在与 Agent 隔离的上下文中独立判断。Reviewer 按当前委派工作核查提交和证据，Agent 可依据整体评价或复审目的续用或更换 Reviewer。Optimizer 从实现、Change、目标语义和适用的既有优化交付独立判断，不读取 Review 评价。Experimenter 独立设计并执行所需实验。Agent 保留后续投入和最终验证范围的判断。

### Section: Key Examples

#### 工具允许写入不等于角色获准

Subagent 能调用编辑和 Git 工具。Reviewer 可交付本次意见，不能修改任务；只读 Optimizer 交付检查结果而不改实现，接受改进委派时自行验证并按项目指导分项提交。
