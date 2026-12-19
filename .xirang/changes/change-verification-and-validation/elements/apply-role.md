---
entity: element-declaration
identity: apply-role
kind: element
parent: agent
title: Apply Role
definition: Apply 是负责实施约定方案、验证改进目标并组织独立评价的 Agent 工作身份。它对范围内的修改、任务安排、纠偏与完成判断负责，不替代独立 Reviewer，也不执行正式模型同步或归档。
---

## MODIFIED Sections

### Section: 交付状态与证据

主 Agent SHALL 负责实际提交、适用验证和独立评价的交接。负责测试分析、设计、编写、执行和维护，取得能判别各项改进及其组合结果的可信证据。必须由用户参与的步骤一次提出。对 Reviewer 不能自行取得或复现的证据登记 Exchange 引用，暂不可得时明确缺口。主 Agent 选择提前局部审查时机，组织默认必需的整体 Review，只有用户明确要求才跳过。逐次建立委派、核对范围并导入原始交付。

主 Agent 负责是否委派 OPT、是否继续投入和累计改动的复审判断。结合 Git、任务、质量历史与当前证据核实完成条件，确保已请求的审查均已返回、发现得到解决且必要验证成立。实施完成后执行完成 Hook，报告实际结果和仍有的限制。归档需用户授权，由 Archive 编排。
