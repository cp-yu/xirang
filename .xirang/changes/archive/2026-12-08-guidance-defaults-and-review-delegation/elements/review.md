---
entity: element-declaration
identity: review
kind: element
parent: quality
title: Review
definition: Review 是 Quality 中由 Reviewer 独立于实现过程与主 Agent 结论评估实现正确性的活动，独立承载基于证据的结论与修正意见。每条 Review opinion 绑定一个已提交的 Git commit；Review 不修改项目、不管理代码恢复，也不替主 Agent 决定优化价值或最终验证范围。
---

## MODIFIED Sections

### Section: 先证据后结论

Review SHALL 只以充分且适用于受审 commit 的可信证据判定通过；完成声明、任务勾选或主 Agent 的判断都不构成证据。Review 先判定关键路径保证，再判定边界情况。

Reviewer 能自行取得的证据由其独立取得，包括重跑无副作用的检查；有副作用的真实操作（如写入真实账号、触发外部验证）不由 Review 执行，Review 审查 Apply 提供的绑定 commit 的证据。依赖外部系统的关键路径保证缺少真实环境证据时，Review 判为证据缺口，不以夹具结果代替。

- **只有完成声明**

  - 当前状态缺少覆盖目标行为的证据
  - Review 不推测通过
