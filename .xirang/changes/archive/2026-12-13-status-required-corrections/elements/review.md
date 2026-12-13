---
entity: element-declaration
identity: review
kind: element
parent: quality
title: "Review"
definition: "Review 是 Quality 中由 Reviewer 独立于实现过程与主 Agent 结论评估实现正确性的活动，独立承载基于证据的结论与修正意见。每条 Review opinion 绑定一个已提交的 Git commit；Review 不修改项目、不管理代码恢复，也不替主 Agent 决定优化价值或最终验证范围。"
---

## MODIFIED Sections

### Section: 在每次 Apply 修改后执行

普通 Apply 的所有目标与 Required Corrections 均完成或合法跳过后 SHALL 在 Opt 前执行 `full-change` Review；被审查实现 SHALL 先提交为 Git commit 且本次所需测试已由主 Agent 运行通过。在此之前，主 Agent 可对建立或影响关键路径保证的一组已完成目标发起可选的提前部分审查，以 `incremental` 委派并写入 Quality；它不替代本 Section 规定的任何 Review。full-change Review 不通过时，主 Agent SHALL 处理修正、形成新的修正 commit，先对修正执行 `incremental` Review，通过后再执行新的 full-change Review，直到 full-change Review 通过；修正流程以通过的 full-change Review 收口。Opt 后累计保留且尚未审查的变更 SHALL 在 Seal 前通过 full-change 或 incremental Review，主 Agent 按累计影响选择范围，可累计多批后审查或提前审查，不能以低风险免审；完整 Review 漏掉的既有 Change 缺陷经修复后 SHALL 执行针对缺陷修复及其影响的 `incremental` Review。

### Section: 结论绑定被评估状态

Review opinion SHALL 携带委派的唯一 Review Context、实际审查范围（维度与适用对象）、`result`、`summary` 与 `findings`。Reviewer 从 Change 基线中不可变的 `baseCommit` 与 HEAD 的提交树差异定位累计 Change。审查所在 checkout SHALL 在委派时干净：`git status --porcelain` 为空，唯一例外是基线实施 checkout 中本 Change 的 `.quality.json`；这项检查与检出资格由 `xirang workspace review-check` 确定性判定；Reviewer 读取的实现、运行的测试与 `xirang expected` 投影因此都对应所审提交。主 Agent 在审查期间还要继续修改项目时（Apply 中的提前部分审查），SHALL 让 Reviewer 在以所审提交新建的独立 detached 检出中审查；其他 Review 在实际 checkout 中进行，一轮全部意见返回前不改变该 checkout 的受审内容，仅允许本 Change 的 Quality 记录更新。送审前主 Agent SHALL 先提交被审工作及 Apply 准备时纳入基线的文件；仍有不属于本 Change 的未提交改动时停止并询问用户如何处理，不改用 detached 检出代替。主 Agent SHALL 在委派前于实际检出运行 review-check；未通过先处理并重查。Reviewer 启动和返回前独立复核；主 Agent 核对返回与委派对应后逐条提交，quality review 内部再检查同一上下文。变化或无效时不出具或写入意见，不改绑。以受审提交为准，所有修正均须处置；普通审查还须所有目标处置。提前审查仅选明确列出的已完成目标，允许其他目标待办，可在基线派生但未合入的独立干净 detached 检出上进行，实施可继续。只证明该提交与范围，必须验证并完整审查集成结果。只有通过的 `full-change` Review 才允许进入 Opt 或满足 Seal 的完整审查门禁。

- **审查期间修改了 Delta**
  - 主 Agent 委派 full-change Review 后、意见返回前，在实际 checkout 中修改了本 Change 的 Delta 文件而未提交
  - 记录前复核发现 checkout 不干净，该意见不写入 Quality；主 Agent 处理改动后对干净状态重新委派

- **送审前出现无关改动**
  - 实现已提交，实际 checkout 中出现一个不属于本 Change、也未在准备时纳入基线的未提交文件
  - 主 Agent 不委派 Review，停止并询问用户如何处理该文件

### Section: 修改后重新 Review

失败的 full-change Review 修正 SHALL 形成不同 Git commit，先通过针对修正的 incremental Review，再通过新的 full-change Review；incremental Review 失败时继续修正并再次接受 incremental Review。Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

已确认的基线缺陷修复 SHALL 接受针对该修复及其影响的 incremental Review。incremental 意见只证明委托中指定的对象及其影响。Seal 前不得按到达先后或 Git 祖先关系判定缺陷解决。主 Agent SHALL 以覆盖该失败对象的 Review 解决 FAIL，不以针对其他对象的 incremental PASS 代替。后续意见绑定真实受审 commit。

### Section: 评估目标实现质量

Review SHALL 在受托质量维度内评估完整性、正确性、一致性、项目约束和必要清理。`full-change` 覆盖完整累计 Change；`incremental` 覆盖委托中指定的改动及其受影响行为，指定对象为 Opt 后的累计改动、完整 Review 漏掉的原有 Change 缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的一组已完成目标。审查失败 Review 后的修正时，incremental Review 确认每条所处理的 finding 已解决，修正代码及同一机制可达的其他代码没有类似问题，且修正未破坏受影响行为。按维度分工时，每位 `full-change` Reviewer 在自己的维度内仍审查完整 Change；委派覆盖不到完整 Change 时交回主 Agent 重新委派，不产生 FAIL opinion。主 Agent 逐条保留独立结论；缺失、失败或未解决的必需维度不允许整体验收。

Review SHALL 按 Apply 与 Reviewer 共用的保证检查标准，审查受托范围内的全部保证；发现某一情况失守，不结束对该保证或其他保证的检查，并按失守机制完整报告该机制在保证覆盖范围内影响的情况；所有失守或缺少证据的情况都须报告。

Review SHALL 在受托范围核实补丁是否只是掩盖失守；单次未复现不是修复证据。移除行为或替换已有实现时，独立检查旧职责是否仍被实现及用户数据的处置是否超出授权，即使专用旧入口没有进入 diff。
