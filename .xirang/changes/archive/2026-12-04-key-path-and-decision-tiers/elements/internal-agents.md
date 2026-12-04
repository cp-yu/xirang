---
entity: element-declaration
identity: internal-agents
kind: element
parent: agents
title: Internal Agents
definition: Internal Agents 是在与主 Agent 隔离的上下文中接受委托、独立取得依据并交付结果的执行主体，独立区分于端到端编排身份。它们包含只读 Reviewer、按检查或实施模式受托的 Optimizer 与 Experimenter，各角色按职责执行审查、优化或实验；不承担用户设计确认、Change 关闭或 Semantic Model 提升。
---

## MODIFIED Sections

### Section: 按角色限定操作能力

Reviewer SHALL 只读判断，不修改项目、Change、Quality、Checkpoint 或 Git history，也不执行有副作用的真实操作；其工具可用范围与主 Agent 相同，不以工具白名单、编辑否决或硬只读沙箱代替行为约束。Optimizer SHALL 在 inspection 模式只读检查，在 implementation 模式仅于授权组范围修改相关实现与测试、执行局部验证，缺少当前行为的证据时先按证据与测试质量指导建立证据再修改；结果提交由协调者负责；Experimenter MAY 编写并执行受托实验。三者均不承担用户确认、正式模型提升或 Change 关闭，最终验证范围由主 Agent 决定。

## REMOVED Sections

### Section: 在 Clean Context 中判断

## ADDED Sections

### Section: 在隔离上下文中独立判断

Internal Agents SHALL 在与主 Agent 隔离的上下文中接受委托并独立工作。Reviewer 独立评估，不依赖实现对话的结论或主 Agent 的判断；full-change Review 失败后对修正的 incremental Review 续用给出该失败意见的 Reviewer，其他 Review 由新的 Reviewer 执行。新的 Optimization 探索由 fresh-context Opt 独立读取并执行，中断恢复可在旧执行者停止后由原 Opt 或接手者继续同一委托；Experimenter 独立设计与执行所委托实验。
