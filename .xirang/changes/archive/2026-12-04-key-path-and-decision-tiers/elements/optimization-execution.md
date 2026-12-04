---
entity: element-declaration
identity: optimization-execution
kind: element
parent: quality
title: Optimization Execution
definition: Optimization Execution 是 Quality 的 Opt 检查、授权实施、交付与验证收口执行协议，独立承载基线、批次推进、Git 恢复及 Seal 衔接。它允许组内连续实施与局部验证，由协调者提交结果并安排累计独立审查；Quality 不保存执行进度或代码 checkpoint。报告内容由 Optimizer Findings 定义，机械关联由 Quality CLI Gate 定义。
---

## MODIFIED Sections

### Section: 主 Agent 决定最终验证

Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

协调者 SHALL 判断适用测试范围、运行所需验证，处理已确认缺陷及针对其修复与影响的 incremental Review；Opt 局部验证不能替代独立审查。只有基线与适用后续 Review、真实 Opt 处置和 commit 关联均满足时才记录 Seal 的 canRun、testsExpectedToPass、testScope 与 assessment；CLI 不执行测试或评分自然语言依据。
