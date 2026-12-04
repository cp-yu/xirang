---
entity: element-declaration
identity: review
kind: element
parent: quality
title: Review
definition: Review 是 Quality 中由 Reviewer 独立于实现过程与主 Agent 结论评估实现正确性的活动，独立承载基于证据的结论与修正意见。每条 Review opinion 绑定一个已提交的 Git commit；Review 不修改项目、不管理代码恢复，也不替主 Agent 决定优化价值或最终验证范围。
---

## MODIFIED Sections

### Section: 在每次 Apply 修改后执行

普通 Apply 完成所有目标与 Required Corrections 后 SHALL 在 Opt 前执行 `full-change` Review；被审查实现 SHALL 先提交为 Git commit 且本次所需测试已由主 Agent 运行通过。在此之前，主 Agent 可对建立或影响关键路径保证的一组已完成目标发起可选的提前部分审查，以 `incremental` 委派并写入 Quality；它不替代本 Section 规定的任何 Review。full-change Review 不通过时，主 Agent SHALL 处理修正、形成新的修正 commit，先对修正执行 `incremental` Review，通过后再执行新的 full-change Review，直到 full-change Review 通过；修正流程以通过的 full-change Review 收口。Opt 后累计保留且尚未审查的变更 SHALL 在 Seal 前通过 full-change 或 incremental Review，主 Agent 按累计影响选择范围，可累计多批后审查或提前审查，不能以低风险免审；完整 Review 漏掉的既有 Change 缺陷经修复后 SHALL 执行针对缺陷修复及其影响的 `incremental` Review。

### Section: 评估目标实现质量

Review SHALL 在受托质量维度内评估完整性、正确性、一致性、项目约束和必要清理。`full-change` 覆盖完整累计 Change；`incremental` 覆盖委托中指定的改动及其受影响行为，指定对象为 Opt 后的累计改动、完整 Review 漏掉的原有 Change 缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的一组已完成目标。审查失败 Review 后的修正时，incremental Review 确认每条所处理的 finding 已解决，修正代码及同一机制可达的其他代码没有类似问题，且修正未破坏受影响行为。按维度分工时，每位 `full-change` Reviewer 在自己的维度内仍审查完整 Change；委派覆盖不到完整 Change 时交回主 Agent 重新委派，不产生 FAIL opinion。主 Agent收齐维度结论后合并为一条意见，失败或未解决的必需维度不得合并为 PASS。

Review SHALL 按 Apply 与 Reviewer 共用的保证检查标准，审查受托范围内的全部保证；发现某一情况失守，不结束对该保证或其他保证的检查，并按失守机制完整报告该机制在保证覆盖范围内影响的情况；所有失守或缺少证据的情况都须报告。

Review SHALL 在受托范围核实补丁是否只是掩盖失守；单次未复现不是修复证据。移除行为或替换已有实现时，独立检查旧职责是否仍被实现及用户数据的处置是否超出授权，即使专用旧入口没有进入 diff。

### Section: 结论绑定被评估状态

Review opinion SHALL 关联实际审查 checkout 的 HEAD Git commit、`reviewKind`、`result`、`summary` 与 `findings`。Reviewer 从不可变 `baseCommit` 与 HEAD 的提交树差异定位累计 Change，审查期间只以已提交 HEAD 内容作为实现证据；未提交内容不属于该意见。HEAD 在审查期间变化时停止并报告主 Agent，不返回意见；后续实现改变不得重绑旧意见。提前部分审查可在固定于本 Change 分支某一提交上的独立检出中进行，其 `incremental` 意见写入 Quality，但不满足 Opt 门禁或 Seal 的完整审查门禁。只有通过的 `full-change` Review 才允许进入 Opt 或满足 Seal 的完整审查门禁。

### Section: 修改后重新 Review

失败的 full-change Review 修正 SHALL 形成不同 Git commit，先通过针对修正的 incremental Review，再通过新的 full-change Review；incremental Review 失败时继续修正并再次接受 incremental Review。Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

已确认的基线缺陷修复 SHALL 接受针对该修复及其影响的 incremental Review。incremental 意见只证明委托中指定的对象及其影响。Seal 前，写入顺序中最新一条 Review（不含 clarification）SHALL 为 PASS：较早的 incremental FAIL 由其后通过的 full-change Review 覆盖，full-change PASS 之后的 incremental FAIL 在出现新的 PASS 前阻塞 Seal。主 Agent SHALL 以覆盖该失败对象的 Review 解决 FAIL，不以针对其他对象的 incremental PASS 代替。后续意见绑定真实受审 commit。
