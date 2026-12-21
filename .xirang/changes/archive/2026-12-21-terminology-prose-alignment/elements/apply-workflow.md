---
entity: element-declaration
identity: apply-workflow
kind: element
parent: apply
title: Apply Workflow
definition: Apply Workflow 是 Agent 进入或恢复 Apply 时的工作流程。它依据用户授权、制品、实际提交、进度和证据衔接实施、独立审查、可选优化与完成交接。具体修法、任务细化及 Subagent 的工作协议各由相应指导承担。
---

## MODIFIED Sections

### Section: 准备与恢复

每次进入 `xirang-apply-change` 都告知用户要实施的 Change。用户已指定或上下文已明确时直接采用，不明确则运行 `xirang list` 并请用户选择。运行 `xirang status <name>`，若 `formation.status` 为 `blocked` 或必要制品缺失，停止并把具体缺口交给 Propose。否则从 `implementation` 获取待办目标和修正标识。任务进度只描述任务本身。

读取共享模型上下文，按状态提供的路径读取完整 Change Plan，再按 `model/expected.md` 结合 `xirang expected <name>` 索引与设计指向的对象，读取目标语义及不变的依赖。对照确认设计核对整个 Change，不能只凭 `ready` 判断语义就绪。

恢复时在实际检出核对基线，结合 `tasks.md`、Git、`xirang quality status <name>` 和本次 Exchange 确定进度，从首个未完成的适用步骤继续。按需核实正式历史与已有交付，按 [优化接续规则](element:optimization-execution) 恢复中断的委派。用户要求从头验证时保留历史，针对当前已提交状态重新取得独立整体评价。

### Section: 审查与优化的进入时机

Apply 在相应决策点提供指导。实施中可为已完成、已提交且可独立验证的实施目标安排提前审查，前提是对剩余工作的收益值得额外成本。其余实施可继续。除用户明确要求跳过外，各项改进已落实、实施目标和 Required Correction 均已完成或由用户明确跳过时，请求整体 Review。无论是否有待办，必要证据暂不可得时，只有用户明确同意先审后补，才可带着该缺口及仅因此未完成的工作发起整体 Review。按 `quality/review.md` 在 Review Context 记录缺口。单个目标完成不自动推进整个 Change。

实际委派时使用 `quality/review.md`；处理意见或自查发现同一保证再次失守时使用 `quality/review-findings.md`。处理整轮发现后按 `correctionReview` 判断是否需要复审。并行各组为一轮，修正及必要复审后另行委派当前提交的整体评价。整体审查处理后可通过 `quality/optimization.md` 委派 OPT，结束时按 `optimizationReview` 判断累计保留改动是否需要复审。完成判断与交接由 `apply/output.md` 承担。

### Section: Key Examples

以下场景核对实际恢复位置与后续动作。

#### 初次进入与恢复位置

仅 Change 自身制品与绑定 Record 未提交时，记录基线不询问用户。另有无关文件时，用户选择停止则不纳入。已在工作树记录基线却从原始目录恢复时，核对失败，不能用原始目录重记基线。

#### 继续已提交的审查工作

G1 已完成、G2 仍需实现，G1 早审正在进行，继续 G2。之后整体评价已导入、修正 R1 待办时中断。恢复后先从原始意见和实现核对 R1，继续未完成的修正，不因已经有整体评价而直接完成。

#### 完成判断与交接

用户只授权 Apply。目标完成、必要证据充分、各项审查及处理完成，Agent 未运行 OPT 并记录原因。此时先读取完成 Hook 再总结，末句提示实际 Change 的归档方式，工作区与分支保持不变。用户已授权 Archive 时从同一位置进入归档。

#### 任务进度不等于实施完成

所有任务已完成，整体评价尚未返回。只报告任务已完成，不触发完成 Hook。
