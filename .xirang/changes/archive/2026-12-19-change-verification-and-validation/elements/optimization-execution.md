---
entity: element-declaration
identity: optimization-execution
kind: element
parent: quality
title: Optimization Execution
definition: Optimization Execution 是 Quality 中衔接优化委派、交接、恢复、问题处置与最终验证的执行协议。它区分主 Agent 的编排、Optimizer 的执行和 Git 承载的实际进展；交付内容由 Optimizer Findings 规定，确定性核验由 CLI 承担。
---

## MODIFIED Sections

### Section: 失败尝试与正确性缺陷分流

优化中出现故障时 SHALL 先对照优化起点、实际提交和触发条件，查清影响与原因。

- 优化引入：执行中由 Optimizer 处理；交付后由主 Agent 针对相关提交安排修正或撤销。放弃一项可选优化时验证恢复结果，保留其他可靠成果并说明处置。
- 优化前已存在：Optimizer 将证据交回主 Agent，主 Agent 按普通 Review 发现调查同一机制、处理偏差和验证修正，按项目的 `correctionReview` 决定是否复审。修正与优化分开提交。
- 归因不清、授权或语义有疑问：报告证据，暂停依赖该结论的工作。主 Agent 按职责及用户授权处理，继续不受影响的工作。无关历史问题不自动扩大改动范围。

### Section: 主 Agent 决定最终验证

OPT 结束时，主 Agent SHALL 按 `xirang config project --read optimizationReview` 对累计保留的改动及其组合影响决定是否独立复审。以实际提交、后续修正或撤销及仍适用的验证证据为准。后一次只读或无改动交付不抵消既有改动。普通修正与优化后复审指导分别适用。

核对原独立评价的适用性。默认改变多个入口或持久数据依赖的机制、风险重大或行为保持仍有明显不确定性时，委派 Reviewer 针对累计改动和实际影响复审。影响明确、风险低且证据充分时可复用既有验证。项目可要求全部保留改动均复审。主 Agent 对必要验证和最终判断负责，补足仍缺的证据，解决复审发现。
