---
entity: element-declaration
identity: task-decomposition
kind: element
parent: apply
title: Task Decomposition
definition: Task Decomposition 是 Apply 按需安排与细化目标和修正的实施纪律。它使每项待做工作有可检查的完成边界，区分实际验证与进度标记；不预定执行主体、调度方式或具体实现方法。
---

## MODIFIED Sections

### Section: 实施目标与验证方向

Apply SHALL 结合目标语义、计划、项目约束和代码证据安排文件、顺序与实际验证。优先处理可推进的待办修正，再继续普通目标。安排目标时遵守用户明确要求的次序，无指定次序时依据实际依赖选择。每个未跳过的目标以所引承诺及 Verify 确定完成边界。修正未附引用或 Verify 时，以适用承诺和实际故障确定验证范围。

修改实现或调整测试前，Apply SHALL 对照目标承诺与现状，从受影响行为追到负责的实现机制与责任边界，识别依赖、须保持的行为、独立与组合失效方式。依据项目要求、风险和已有覆盖选择验证方式，考虑入口独有策略与组合影响。按 [共享实施指导](element:agent-prompt-guidance) 维护受影响的测试，以能暴露行为失守的结果判断是否达成。
