---
entity: element-declaration
identity: optimization-execution
kind: element
parent: quality
title: Optimization Execution
definition: Optimization Execution 是 Quality 中衔接优化委派、交接、恢复、问题处置与最终验证的执行协议。它区分 Agent 的编排、Optimizer 的执行和 Git 承载的实际进展；交付内容由 Optimizer Findings 规定，确定性核验由 CLI 承担。
---

## MODIFIED Sections

### Section: 失败尝试与正确性缺陷分流

优化中出现故障时，依据起点、实际提交和触发条件核实影响与原因。

- 优化引入：执行中由 Optimizer 处理；交付后由 Agent 只修正或撤销导致问题的改动。验证恢复结果，保留其他可靠成果并说明处置。无法确定能否安全恢复时，向用户说明证据并暂停相关工作。
- 优化前已存在：Optimizer 将证据交回 Agent，Agent 按普通 Review 发现调查同一机制、处理偏差和验证修正，按项目的 `correctionReview` 决定是否复审。修正与优化分开提交。
- 归因不清、授权或语义有疑问：报告证据，暂停依赖该结论的工作。Agent 按职责及用户授权处理，继续不受影响的工作。无关历史问题不自动扩大改动范围。
