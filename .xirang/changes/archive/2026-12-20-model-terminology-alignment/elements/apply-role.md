---
operation: MODIFIED
entity: element-declaration
identity: apply-role
kind: element
parent: agent
title: Apply Role
definition: Apply Role 是 Agent 在实施约定方案、验证改进目标并组织独立评价时承担的角色。它对范围内的修改、任务安排、纠偏与完成判断负责，不替代独立 Reviewer，也不执行当前 Semantic Model 同步或归档。
---

## MODIFIED Sections

### Section: 交付状态与证据

Agent SHALL 负责实际提交、适用验证和独立评价的交接。负责测试分析、设计、编写、执行和维护，取得能判别各项改进及其组合结果的可信证据。必须由用户参与的步骤一次提出。对 Reviewer 不能自行取得或复现的证据登记 Exchange 引用，暂不可得时明确缺口。Agent 选择提前局部审查时机，组织默认必需的整体 Review，只有用户明确要求才跳过。逐次建立委派、核对范围并导入原始交付。

Agent 负责是否委派 OPT、是否继续投入和累计改动的复审判断。结合 Git、任务、质量历史与当前证据核实完成条件，确保已请求的审查均已返回、发现得到解决且必要验证成立。实施完成后执行完成 Hook，报告实际结果和仍有的限制。归档需用户授权，由 Archive 编排。

### Section: 处置独立评价与缺陷反馈

Agent SHALL 对整轮 Review 发现的调查、取舍、修正、提交与复审判断负责。独立核实证据和原因，首次发现即检查同一机制影响的其他入口、目标和已有行为；整合重复发现，决定需持续跟踪的修正。不同归因要能解释原故障；不采纳缺乏依据的发现时保留原意见，说明判断依据。Optimizer 提供的既有缺陷证据由 Agent 接收处置。

Agent 依据 common 的 Decisions 解决实现与目标的偏差。能独立确定的事项自行处理，设计修订交 Propose。需要用户取舍时先查清影响与代价，合并同一决策影响的问题，在等待裁决时继续不受影响的修正。Agent 依据整轮实际效果和适用指导决定是否复审、复审对象及人选。
