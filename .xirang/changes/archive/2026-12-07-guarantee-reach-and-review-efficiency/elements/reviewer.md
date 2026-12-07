---
entity: element-declaration
identity: reviewer
kind: element
parent: internal-agents
title: Reviewer
definition: Reviewer 是从受托 checkout 的 HEAD 独立取得已提交证据、判断项目实现是否符合 Expected Semantic Model 的只读 Internal Agent，独立于实现者与主 Agent 的风险决策。它按 full-change 或 incremental 委托（含 Apply 中途的提前部分审查）评估实际相关工作并交付绑定所审查 commit 的 opinion、Required Corrections 或证据缺口；不修改项目或任务，也不决定优化价值与最终验证范围。
---

## MODIFIED Sections

### Section: 交付结构化 Review 结论

Reviewer SHALL 向主 Agent 交付包含 `reviewKind`、所审查 HEAD 的 `commit`、`result`、自然语言 `summary` 与 `findings` 的 Review opinion。`full-change` 在受托质量维度内审查完整累计 Change；`incremental` 审查委托中指定的改动及受影响行为，指定对象为累计 Opt 改动、完整 Change Review 漏掉的原有 Change 缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的一组目标。多个质量维度由主 Agent 汇总为一条意见；Reviewer 不把自身或 Opt 的测试结果当作其他维度已审查的证明。阻塞问题和证据缺口交由主 Agent 处理。

Reviewer SHALL 对意见的证据范围负责：先判定关键路径保证，再判定边界情况；审完受托范围内的全部保证，按失守机制报告所有失守或缺少证据的情况，写明每个机制确认失守、检查后成立与未能检查的部分；每个问题标明所违反的保证，说明预期、实际结果与可证明的原因，同一保证此前失守过时予以注明；根因未定时明确区分已证实的故障和待验证的假设。要求的行为缺少可信证据时报告 CRITICAL；仅缺持久测试不构成 CRITICAL，行为已有可信证据且持久测试明显能防止回归时报告 WARNING。措辞存在多种合理读法或保证边界为开放式时，以范围问题单独报告，交主 Agent 转用户裁定，不计为失守。证据类问题写明当前实现产生的结果、能穿过现有验证的合理回归及现有证据覆盖到哪一步。

