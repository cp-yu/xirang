---
entity: element-declaration
identity: subagent-self-read
kind: element
parent: internal-agents
title: Subagent Self-Read
definition: Subagent Self-Read 是 Reviewer 与 Optimizer 独立取证及工具能力的约束，独立区分只读审查、只读机会检查与授权优化实施。角色能力不构成写入授权，Optimizer 按委派模式读取或实施验证；提交和最终验证编排由协调者负责，它不改变目标语义。
---

## Specification

### Section: Subagent 工具权限定义

Reviewer SHALL 拥有主 Agent 的正常工具范围，包括环境中可用的检索和编辑工具；使用权限不构成修改授权，Reviewer 只读评估项目。Optimizer SHALL 在委托范围内拥有实际读取、搜索、修改实现和测试、运行局部测试的能力，不得仅在 prompt 声称可写而由原生权限阻止；两者均独立读取实际依据，不依赖主 Agent 转述。

Optimizer 的工具能力 SHALL NOT 代替模式授权；inspection 保持只读，只有 implementation 可实施获授权组的修改，结果 Git 提交由协调者负责。

### Section: Subagent Bash 允许命令范围

Reviewer SHALL 不通过 Bash 或其他工具修改项目、Change、Quality、Checkpoint 或 Git 历史；可自主选择可用的只读检索与判断手段，不设 Bash 命令类别白名单。Optimizer MAY 在委托范围内使用实现、测试和可靠恢复所需的文件操作，不得借写入权限改变目标语义或丢弃不明历史。

### Section: Subagent 测试策略（L1）

主 Agent SHALL 在 Review 委派前运行并检查本次所需测试全部通过。Reviewer SHALL 按证据与测试质量指导独立检查受托行为与边界是否有可信证据，而不必重跑测试，也不能仅凭复选框或测试通过断定行为正确：要求的行为缺少可信证据时报告 CRITICAL，不得 PASS；结果在显然的行为突变下仍不变的测试或检查不构成可信证据；仅缺持久测试不构成 CRITICAL，行为已有可信证据且持久测试明显能防止回归时报告 WARNING，允许 PASS 并交主 Agent 与用户决定是否补充。Optimizer SHALL 在 implementation 对改动运行相关局部测试，行为覆盖缺失时先按证据与测试质量指导建立当前行为的可信证据，再修改实现；inspection 如实报告已有证据与建议，不制造实施验证。主 Agent 按累计风险判断测试及独立 Review 范围，保留未审改动不能免审。
