---
entity: element-declaration
identity: apply-workflow
kind: element
parent: apply
title: Apply Workflow
definition: Apply Workflow 是主 Agent 进入或恢复 Apply 时的工作流程。它依据用户授权、制品、实际提交、进度和证据衔接实施、独立审查、可选优化与完成交接。具体修法、任务细化及受托者的工作协议各由相应指导承担。
---

## MODIFIED Sections

### Section: 实施与证据

Apply SHALL 在进入 Implementation 时读取 `.xirang/references/apply/implementation.md`，处理任务文件时读取 `.xirang/references/artifacts/tasks.md`，按实际需要加载适用的诊断、退役或实验指导。修改前，以计划和目标模型的适用承诺对照当前实现与可用证据，追踪实现如何满足或违反承诺，识别受影响的依赖、需保持的既有行为和能揭示失守的证据。修改后按 Verification 与 Validation 评价更新后的实现，包括受影响的依赖和须保持的既有行为，确认原有故障已解决。仅复用对当前实现、适用条件及结果仍有效的证据，区分已发现的问题与已验证的修复。配置、schema、模板和指令的证据来自运行时或生成面消费者。

### Section: 审查与优化的进入时机

Apply SHALL 在相应决策点提供指导。实施中可为已完成、已提交且可独立验证的实施目标安排提前审查，前提是对剩余工作的收益值得额外成本。其余实施可继续。各项改进已实现，实施目标和修正均已完成、经用户跳过或仅等待暂不可得的证据时，请求整体 Review 并在 Review Context 记录缺口；用户明确要求跳过时尊重该决定。单个目标完成不自动推进整个 Change。

实际委派时使用 `quality/review.md`；处理意见或自查发现同一保证再次失守时使用 `quality/review-findings.md`。处理整轮发现后按 `correctionReview` 判断是否需要复审。并行各组为一轮，修正及必要复审后另行委派当前提交的整体评价。整体审查处理后可通过 `quality/optimization.md` 委派 OPT，结束时按 `optimizationReview` 判断累计保留改动是否需要复审。完成判断与交接由 `apply/output.md` 承担。
