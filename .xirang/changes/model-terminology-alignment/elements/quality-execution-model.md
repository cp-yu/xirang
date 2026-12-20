---
operation: MODIFIED
entity: element-declaration
identity: quality-execution-model
kind: element
parent: quality
title: Quality Execution Model
definition: Quality Execution Model 是各工具承担质量工作的协作方式。它区分 Agent 的统筹判断、Reviewer 的独立评估、Optimizer 在委派范围内实施的改进和 CLI 的确定性操作。具体委派流程、评价方法和交付格式分别由编排与角色协议定义。
---

## MODIFIED Sections

### Section: Quality 模板选择遵循执行模型

系统 SHALL 通过显式登记为各工具选择由 Agent 编排 Subagent 的执行模型。Agent 依据用户授权、项目指导和实际证据决定委派、继续投入、必要复审和最终验证。需要独立 Review 时由 Reviewer 评估已提交项目，写入本次 Exchange 中的评价和工作资料。Optimizer 按委派只读检查或实施、验证并提交改进。CLI 提供委派上下文、原始交付导入和事实查询，核实相应的结构、检出、提交和关联。Agent 自查和 Optimizer 自测均不能充当独立 Review。
