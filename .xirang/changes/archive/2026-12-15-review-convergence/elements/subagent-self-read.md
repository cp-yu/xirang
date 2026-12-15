---
entity: element-declaration
identity: subagent-self-read
operation: MODIFIED
kind: element
parent: internal-agents
title: "Subagent Self-Read"
definition: "Subagent Self-Read 是 Reviewer 与 Optimizer 自行取得项目证据的共同约束。它区分检索、验证和受托修改所需的工具能力与实际行动权限。受托者对证据负责，委派及最终风险判断归主 Agent。"
---

## MODIFIED Sections

### Section: Subagent 工具权限定义

Reviewer SHALL 拥有与主 Agent 相同的正常工具范围，包括环境提供的检索和编辑工具。Optimizer SHALL 实际具备授权范围所需的读取、搜索、修改实现与测试、运行局部测试和提交改进的能力。两者均自行取得判断依据，按委派使用能力。

### Section: Subagent Bash 允许命令范围

Reviewer SHALL 自主选择可用的检索和取证手段，不按 Bash 命令类别设白名单。无论使用何种工具，Reviewer 只写 Exchange 中的意见和自己的工作资料，不修改项目、Change、任务、正式质量记录或 Git 历史。Optimizer 在只读委派中保持实现不变；受托改进时可执行所需的文件操作、测试、分项提交和局部恢复，保护不属于本次授权的工作。

### Section: Subagent 测试策略（L1）

主 Agent SHALL 在委派 Review 前运行本次所需测试并核实全部通过。Reviewer 依据共享证据标准独立核实已有结果是否适用、是否能暴露实际行为回归，自行决定需要重跑或补充的检查。缺乏可信证据与已证实违约分别报告。Optimizer 实施前先建立当前行为的可信证据，实施后运行相关局部测试，只读检查如实报告依据与建议。主 Agent 判断累计风险、必要验证和复审，自测不能替代需要的独立评价。
