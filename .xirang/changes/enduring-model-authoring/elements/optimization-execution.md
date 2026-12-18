---
entity: element-declaration
identity: optimization-execution
kind: element
parent: quality
title: Optimization Execution
definition: |-
  Optimization Execution 是 Quality 中衔接优化委派、交接、恢复、问题处置与最终验证的执行协议。它区分主 Agent 的编排、Optimizer 的执行和 Git 承载的实际进展；交付内容由 Optimizer Findings 规定，确定性核验由 CLI 承担。
---

## MODIFIED Sections

### Section: 主 Agent 决定最终验证

OPT 结束时，主 Agent SHALL 按 `xirang config project --read optReassessment` 对累计保留的改动及其组合影响决定是否独立复审。以实际提交、后续修正或撤销及仍适用的验证证据为准。后一次只读或无改动交付不抵消既有改动。普通修正与优化后复审指导分别适用。

核对原独立评价的适用性。默认改变多个入口或持久数据依赖的机制、风险重大或行为保持仍有明显不确定性时，委派 Reviewer 针对累计改动和实际影响复审。影响明确、风险低且证据充分时可复用既有验证。项目可要求全部保留改动均复审。主 Agent 对必要验证和最终判断负责，补足仍缺的证据，解决复审发现。

### Section: Key Acceptance Cases

以下场景 SHALL 核对优化起点、工作归属和主 Agent 的后续判断。
#### Acceptance Case: 已提交一项，另一项尚未完成
委派 7 从 C0 开始，A 已提交为 C1，B 只改到一半时中断。主 Agent 请接手者恢复委派 7，说明 A 已提交、B 尚未完成，请其核实已有工作后继续 B。接手者检查 C1、B 的磁盘差异及现有证据。A 仍可靠则保留；B 补完并验证后独立提交 C2。原委派 7 一次交付 A 与 B，导入关联 C0 至 C2，不从 C1 重开。B 若无法可靠归属则暂停相关工作，保护 A 与现场并交回主 Agent。
#### Acceptance Case: 等待、交付与恢复
一次等待超时，Optimizer 仍在写入。主 Agent 等待，不另派写入者。之后 C2 的交付已到达，正式导入前会话中断。恢复时核对 C2，导入原件；若已经导入，沿用正式结果，均不重做优化。
#### Acceptance Case: 仅组合失败
A、B 分别通过局部验证，组合后 B 的缓存改变了 A 的错误返回顺序。核实归因后仅修复或撤销 B，验证组合行为与其他调用方。保留仍可靠的 A 和无关工作。
#### Acceptance Case: 两种复审策略分开使用
删除未使用的局部变量时发现优化前已存在的诊断字段名错误，主 Agent 另行修正并在实际 CLI 验证。两项影响明确、风险低且证据充分。项目只要求所有普通修正复审时，复审字段名修正；只要求所有优化复审时，复审删除变量的改动。另一项仍按其适用的默认策略判断。
#### Acceptance Case: 最后一次只读
首次改进了多个入口共用的 Delta 解析机制，第二次仅检查、没有新改动。按默认策略仍对解析改动及其影响独立复审。改动多个入口依赖的并发控制，或持久数据依赖的原子写入机制，局部测试通过也须独立复审。
