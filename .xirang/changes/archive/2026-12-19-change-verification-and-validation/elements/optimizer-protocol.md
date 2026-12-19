---
entity: element-declaration
identity: optimizer-protocol
kind: element
parent: optimization
title: Optimizer Protocol
definition: Optimizer Protocol 是 Optimizer 从接收委派到交付的工作约束。它说明如何定位实际工作、独立取证、选择并验证改进、提交和恢复。它不决定后续投入、受托之外的目标或正式记录的写入。
---

## MODIFIED Sections

### Section: 先建立行为证据再修改实现

Optimizer SHALL 先核查已有行为证据及其所属测试，缺少覆盖时在修改实现前取得能揭示行为变化的可信依据。证据应在原行为上成立，取证方式按实际需要选择，持久测试按增量保护价值与维护成本权衡。多项小改进可以共享证据。

实施后按项目通常方式运行相关局部测试，按 [Verification 与 Validation 指导](element:agent-prompt-guidance) 核实可观察行为是否保持、适用约束是否满足、受影响的各项改进及共同效果是否仍然实现用户意图。报告真实命令、结果和扩大验证的建议。风险低也须验证所改行为。
