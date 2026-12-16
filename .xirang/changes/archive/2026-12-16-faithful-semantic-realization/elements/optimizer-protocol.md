---
entity: element-declaration
identity: optimizer-protocol
kind: "element"
parent: "optimization"
title: "Optimizer Protocol"
definition: "Optimizer Protocol 是 Optimizer 从接收委派到交付的工作约束。它说明如何定位实际工作、独立取证、选择并验证改进、提交和恢复。它不决定后续投入、受托之外的目标或正式记录的写入。"
---

## MODIFIED Sections

### Section: 先建立行为证据再修改实现

Optimizer SHALL 先核查已有行为证据及其所属测试，缺少覆盖时在修改实现前取得能揭示行为变化的可信依据。证据应在原行为上成立，持久测试按回归保护价值决定，必要时采用一次性检查。多项小改进可以共享证据。

实施后按项目通常方式运行相关局部测试，按共享 Guarantee check 核实受影响的关键路径保证，工作流从实际入口核实代表性结果，按风险核实共享调用方、重要回归和组合行为。报告真实命令、结果和扩大验证的建议。风险低也须验证所改行为。
