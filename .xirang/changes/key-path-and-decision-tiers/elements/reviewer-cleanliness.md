---
entity: element-declaration
identity: reviewer-cleanliness
kind: element
parent: review
title: Reviewer Cleanliness
definition: Reviewer Cleanliness 定义 Review 对本次受托工作及其影响范围内必要清理的判断，关注重构残留、死 import、半迁移与未授权的行为变更；不把历史技术债或代码 TODO 标记本身作为清理目标，也不定义结构化计数器或文件归因清单。
---

## MODIFIED Sections

### Section: Cleanliness 与 Optimizer 的职责边界

Review SHALL 判断受托工作及其影响是否完整、正确并完成必要清理；Optimization SHALL 在独立审查基线上选择和实施有实际收益且保持目标语义的改进。当前 Change 的真实正确性或清理缺陷不能作为可放弃优化：完整 Review 漏掉的既有 Change 缺陷经修复后 SHALL 对该缺陷修复与影响执行 `incremental` Review；Opt 引入的问题由主 Agent 处理，其他优化后 `incremental` Review 按实际风险安排。
