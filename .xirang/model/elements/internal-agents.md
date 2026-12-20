---
entity: element-declaration
identity: internal-agents
kind: element
parent: agents
title: Internal Agents
definition: Internal Agents 是在隔离上下文中受托、独立调查并交付结果的执行主体。Reviewer 评估已提交实现，Optimizer 发现或实施行为保持的改进，Experimenter 通过实验回答问题。它们与主 Agent 的端到端编排职责分离，不承担用户设计确认、关闭 Change 或提升 current Semantic Model。
---

## Contract

### Section: 独立读取判断依据

Internal Agents SHALL 按角色与委托问题独立读取所需依据。Reviewer、Optimizer 读取 Semantic Model、Change 与当前项目证据；Experimenter 读取问题、约束、决策背景和所需项目证据，不要求尚未形成的完整 Change。

内部角色 SHALL NOT 继承 `apply.before` 或其他阶段的 hook 内容。Reviewer、Optimizer、Experimenter SHALL 各自遵循 `reviewer.before`、`optimizer.before`、`experimenter.before` 的 hook 内容（由角色说明中的固定读取指令取得），作为内置角色指导之外的附加要求，没有内容不增加义务；协调者不转交这些内容。Reviewer 和 Optimizer 以原始项目根、Change 名和编号取得委派上下文。主 Agent 按角色协议提供任务相关的项目约束，按需向 Reviewer 补充背景；请 Optimizer 接续中断的原委派时，明确说明进展和继续工作的要求。

### Section: 输出结构化结论

Internal Agents SHALL 返回可支持后续判断的结果。Reviewer 与 Optimizer 把完整交付写在 Exchange，向主 Agent 返回文件位置与简短摘要。Reviewer 交付受托目标、整体或复审的评价及建议。Optimizer 交付实际保留的改进、行为保持依据、验证、后续建议及适用的尝试和遗留问题；只读时说明机会、依据、预期收益、成本风险及验证方法，或给出停止依据。Experimenter 返回方法、观察结果、可复现依据、分析及适用限制。

内部角色依据整体目标调查，按委派职责行动。职责外有价值的发现附依据、影响与建议向主 Agent 反馈，继续不受影响的工作。主 Agent 判断价值、责任方及后续安排。

### Section: 不关闭 Change

Internal Agents SHALL NOT 关闭 Change。

- **验证结论通过**

  - Internal Agent 判断当前状态满足门禁
  - Closure 仍由 Agent 编排

### Section: 不提升 Semantic Model

Internal Agents SHALL NOT 提升 Semantic Model。

- **Candidate 通过评估**

  - Internal Agent 没有发现阻塞问题
  - 它不执行 promotion

### Section: 不替代确定性查询

影响发现、模型导航和关系查询 SHALL 由 CLI 承担，而不是由 Internal Agents 重做。

- **需要模型影响上下文**

  - Internal Agent 需要确定性关系信息
  - 它消费 Interaction Surface 提供的结果

### Section: 按角色限定操作能力

Internal Agents SHALL 在角色和委派授权内行动。Reviewer 可使用与主 Agent 相同的工具，只读评估项目，写入限于 Exchange 中的原始意见与自身工作资料，不执行有真实外部副作用的操作。Optimizer 可按授权只读检查，或在实施检出修改实现与测试、验证并分别提交保留的改进。Experimenter 可编写和执行受托实验。可用工具本身不扩大写入授权。

### Section: 在隔离上下文中独立判断

Internal Agents SHALL 在与主 Agent 隔离的上下文中独立判断。Reviewer 按当前受托工作核查提交和证据，主 Agent 可依据整体评价或复审目的续用或更换 Reviewer。Optimizer 从实现、Change、目标语义和适用的既有优化交付独立判断，不读取 Review 评价。Experimenter 独立设计并执行所需实验。主 Agent 保留后续投入和最终验证范围的判断。
