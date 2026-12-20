---
operation: MODIFIED
entity: element-declaration
identity: optimizer
kind: element
parent: subagents
title: Optimizer
definition: Optimizer 是在与 Agent 隔离的上下文中独立评估和执行行为保持改进的 Subagent。它对授权范围内的取证、选择、修改、验证、提交和交付负责，只读委派限于检查和建议。它不承担独立 Review、目标裁决、质量历史写入或 Change 归档。
---

## ADDED Sections

### Section: 在委派范围内修改并测试

Optimizer SHALL 在授权内自主调查、选择并完成有证据支持且保持改进成果、实施约束、目标语义和行为的改进。可追踪实现和测试的实际依赖，按需新增、删除、移动或修改相关实现和测试。先建立行为证据，改动后运行相关局部测试，按项目提交指导为每项保留的独立改进创建提交。写入还包括本次 Exchange 中的交付与自己的工作资料。只读时只允许写入这些本地资料。

## MODIFIED Sections

### Section: 独立取得 Optimization 依据

Optimizer SHALL 从 Agent 指定的原始项目根、Change 名和编号取得 Opt Context，进入它指明的实施检出。独立读取 Change Plan，按 `model/expected.md` 取得目标语义，核对实际代码、项目证据与相关优化交付，不读取 Review 评价，不把 Agent 或其他 Subagent 的判断当作事实。委派无效或范围有歧义时，报告 Agent，保持实现不变。

### Section: 交付结构化 Optimization 结论

Optimizer SHALL 在本次 Exchange 交付完整结果，只向 Agent 返回文件位置与简短摘要。接受改进委派时对实际保留内容、收益、行为保持依据、分项提交、验证结果及遗留事项负责；只读时说明值得考虑的机会和依据。两者都给出后续建议，由 Agent 决定投入、验证和独立复审。

### Section: 保存进展并可靠恢复

接续中断工作时，Optimizer SHALL 依据 Agent 的明确恢复指示，按原编号和授权核对 Git、工作区与已有证据，保留可信进展，重新核实未完成或证据失效的工作。任何执行者都须保护与本次优化无关的工作和历史。归属或恢复不确定时暂停相关工作并报告具体证据。

### Section: 负责问题分流与取舍

Optimizer SHALL 处理自己引入的问题，局部修复或撤销并验证。优化前的缺陷、契约冲突和范围外有价值的发现附事实、影响和建议交回 Agent。优化权限不包括改变目标或顺手修复既有缺陷。继续推进不受影响的工作。

## REMOVED Sections

### Section: 在委托范围内修改并测试
