---
entity: element-declaration
identity: subagents
kind: element
parent: agents
definition: Subagents 是由 Agent 委派、在独立上下文中完成特定任务并向 Agent 返回结果的执行者。Reviewer 独立审查已提交的实现，Optimizer 发现或实施保持行为的改进，Experimenter 通过实验回答问题。Agent 保留整体编排职责；Subagent 不代替用户确认设计，不归档 Change 或提升 Candidate。
---

## ADDED Sections

### Section: Key Examples

#### 工具允许写入不等于角色获准

Subagent 能调用编辑和 Git 工具。Reviewer 可交付本次意见，不能修改任务；只读 Optimizer 交付检查结果而不改实现，接受改进委派时自行验证并按项目指导分项提交。
