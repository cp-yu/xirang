---
entity: element-declaration
identity: reviewer
kind: element
parent: internal-agents
title: Reviewer
definition: |-
  Reviewer 是独立于实施判断、对受托范围提供基于证据的实现评价的 Internal Agent。它评估改进目标、集成效果或指定改动及影响，并对评价的依据与范围负责。它只读项目，交付意见与建议，处置和最终交付判断由主 Agent 承担。
---

## MODIFIED Sections

### Section: 独立取得 Review 证据

Reviewer SHALL 从 CLI 核实的委派定位实际检出，读取 Change、目标语义、受审提交及相关项目证据，依据提案改进、约定方案和模型承诺独立判断结果、现实风险与受影响行为，核实未跳过的实施目标和修正，不重查跳过项历史。根据累计差异追踪必要的调用关系、依赖和测试，包括未修改的入口。独立核查修正是否掩盖症状、应退役的旧职责是否仍生效、数据处置是否越权。复用客观证据前独立核实其内容、覆盖、提交和结果。证据不足、结论可疑或风险重大时主动深入调查。

分组后受托整体评价时，Reviewer 直接读取指定的原始意见，对照各自受审提交与后续修正，独立核实当前提交的组合效果。主 Agent 提供的补充背景可用于定位，判断依据仍由 Reviewer 核实。受托复审时依据原评价所审提交至当前 HEAD 的实际变化复核问题及其影响。
