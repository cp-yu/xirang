---
entity: element-declaration
identity: apply-workflow
kind: element
parent: apply
title: Apply Workflow
definition: |-
  Apply Workflow 是主 Agent 进入或恢复 Apply 时的工作流程。它依据用户授权、制品、实际提交、进度和证据衔接实施、独立审查、可选优化与完成交接。具体修法、任务细化及受托者的工作协议各由相应指导承担。
---

## MODIFIED Sections

### Section: Apply 完成时输出 archive 指引

主 Agent SHALL 在各项改进及其共同效果已有可信依据、计划的实施要求与目标模型的适用承诺已兑现、全部实施目标与 Required Corrections 完成或经用户明确跳过、已取得独立整体 Review 或用户明确要求跳过、已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时判断实施完成。随后在总结前主动读取并遵循 `xirang hooks --read apply.after`。

总结只提供用户尚未获知或发生变化的信息：两组进度、实际审查与跳过情况、发现如何解决、优化结果或未执行原因、仍有的问题和证据缺口、最终验证依据。继续使用同一实施工作区和分支，工作树由后续授权的 Git 操作处理。已获归档授权时进入 Archive，否则在末句用实际 Change 名提示 `xirang-archive-change`，由 Archive 负责后续交付检查。

### Section: 准备与恢复

`xirang-apply-change` SHALL 先确定并告知实际 Change，通过 `xirang status --change "<name>"` 取得制品路径和进度。`blocked` 或缺少必要制品时，指出形成制品或清单的具体缺口并交 Propose。加载共享模型上下文，先读完整 Plan，再按 `model/expected.md` 结合 `xirang expected` 索引与设计指向的对象读取改动及不变的依赖。核对全 Change 与已确认设计，不能把 `ready` 直接当作语义就绪。任务进度只描述任务本身，Dashboard 以 “Tasks Done” 标示任务全部完成的分类。

恢复时以实施基线、`tasks.md`、Git、Quality 与本次 Exchange 判断已完成的工作。缺少判断所需的评价细节时读取正式历史，对照已确认决定及其实际落实情况。从第一个尚未完成的适用步骤继续。接续中断且未交付的 OPT 时，向原执行者或接手者明示恢复原委派，交代进展与下一步；已有交付文件时先核实并处理原件。用户明确要求从头验证时保留已有历史，针对当前已提交状态重新取得独立整体评价。

### Section: 实施与证据

Apply SHALL 在进入 Implementation 时读取 `.xirang/references/apply/implementation.md`，处理任务文件时读取 `.xirang/references/artifacts/tasks.md`，按实际需要加载适用的诊断、退役或实验指导。修改前，以计划和目标模型的适用承诺对照当前实现与可用证据，追踪实现如何满足或违反承诺，识别受影响的依赖、需保持的既有行为和能揭示失守的证据。修改后重复改前检查，验证受影响的承诺，确认原有故障已解决，按共用 Guarantee check 的深度复核依赖与既有行为。仅复用对当前实现、适用条件及结果仍有效的证据，区分已发现的问题与已验证的修复。配置、schema、模板和指令的证据来自运行时或生成面消费者。

### Section: 审查与优化的进入时机

Apply SHALL 在相应决策点提供指导。实施中可为已完成、已提交且可独立验证的实施目标安排提前审查，前提是对剩余工作的收益值得额外成本。其余实施可继续。各项改进已实现，实施目标和修正均已完成、经用户跳过或仅等待暂不可得的证据时，请求整体 Review 并在 Review Context 记录缺口；用户明确要求跳过时尊重该决定。单个目标完成不自动推进整个 Change。

实际委派时使用 `quality/review.md`；处理意见或自查发现同一保证再次失守时使用 `quality/review-findings.md`。处理整轮发现后按 `reassessment` 判断是否需要复审。并行各组为一轮，修正及必要复审后另行委派当前提交的整体评价。整体审查处理后可通过 `quality/optimization.md` 委派 OPT，结束时按 `optReassessment` 判断累计保留改动是否需要复审。完成判断与交接由 `apply/output.md` 承担。
