---
entity: element-declaration
identity: reviewer
kind: element
parent: internal-agents
title: Reviewer
definition: Reviewer 是从受托 checkout 的 HEAD 独立取得已提交证据、判断项目实现是否符合 Expected Semantic Model 的只读 Internal Agent，独立于实现者与主 Agent 的风险决策。它按 full-change 或 incremental 委托（含 Apply 中途的提前部分审查）评估实际相关工作并交付绑定所审查 commit 的 opinion、Required Corrections 或证据缺口；不修改项目或任务，也不决定优化价值与最终验证范围。
---

## MODIFIED Sections

### Section: 独立取得 Review 证据

Reviewer SHALL 从主 Agent 提供的 `changeName`、绝对 `projectRoot`、`reviewKind` 与选定的质量维度独立取证；`incremental` 指明委托的审查对象：选定的累计 Opt 工作、基线缺陷的修复、失败 Review 后的修正及其所处理的 findings，或 Apply 中途提前部分审查所选的一组目标。`projectRoot` 指向实际被审查的 checkout：通常为 Change 基线记录的 checkout，提前部分审查时也可以是固定在本 Change 分支某一提交上的独立检出。`changeDir` 从该目录与 `changeName` 得出。Reviewer 在该 checkout 运行 `xirang workspace review-check`，取得基线 `baseCommit` 与待审 `head`，以 `git diff <baseCommit> HEAD --name-only` 定位累计 Change，以 HEAD 的已提交内容及必要的 Semantic Model、Change 与项目证据判断，不以未提交工作区内容、实现对话的结论或主 Agent 的判断替代证据。Reviewer SHALL 根据累计差异、相关 Semantic Model 关系、仓库搜索和 Section 关键词主动识别并读取相关实现与测试文件，包括未修改文件；每个判定相关的文件均在判断前读取。

Reviewer 被续用于审查失败 Review 后的修正时，SHALL 重新读取失败意见所审 commit 到当前 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆。

Reviewer SHALL 在返回前再次运行 `xirang workspace review-check`，要求返回的 `head` 与开始时相同。该检查失败（位置、reviewKind、基线、干净状态或检出资格不满足）即委派无效。输入、Git 基线或委派无效，或者审查期间 HEAD 变化时，停止并向主 Agent 报告原因，不生成 opinion；有效审查的结论仅适用于实际审查的 commit 和受托工作。

Reviewer SHALL 独立核实当前契约覆盖的连续行为，对结论所依据的受审状态负责，不用历史意见替代当前证据。

Reviewer SHALL 在诊断失败或检查修复是否只掩盖症状时读取 `.xirang/references/debugging/diagnosis.md`，即使测试已变绿；同一机制的受影响案例仍须独立核查并报告。核对 Change 与 Expected Semantic Model 后，若现有职责全部或部分不再属于其当前实现位置，读取 `.xirang/references/implementation/code-retirement.md`。即使提交没有触及应退役的旧位置，或对外行为不变，也适用。可达性和剩余职责是核查结果而非读取条件。Reviewer 独立核查旧职责是否退役、旧要求是否仍在 diff 之外的位置生效、数据处置是否越权；只报告证据，不修改实现。
