---
entity: element-declaration
identity: apply-workflow
kind: element
parent: apply
title: Apply Workflow
definition: Apply Workflow 定义 `xirang-apply-change` 如何处理 Apply 的任务执行状态、任务级行为证据与 Quality 阶段门禁。它包含 pending Checks 的证据处理、`needs_review` 与 `needs_optimize` 状态分支，以及全部任务完成后的独立 Review 入口；它不定义 Phase 0 的执行主体、任务编排方式或临时实现材料。
---

## MODIFIED Sections

### Section: Apply Phase 0 SHALL 执行 pending Checks

每个目标或 Required Correction 均 SHALL 先对照适用 Contract 检查当前行为和已有证据，再依据目标级验证方向、代码和现有证据选择具体动作。行为或代码改变时，可以在修改前进行行为检查；采用改前检查时，实施后重跑同一检查。改前检查不是必需步骤。实施后 SHALL 回到同一用户入口取得各情况的可信证据。修正缺陷时，除重跑触发检查，还须按契约验证受影响行为。只通过原检查不能作为完成依据。

工作流按行为风险选择复用、修改、增加、删除或一次性验证，证据是否可信与是否新增持久测试按证据与测试质量指导（`.xirang/references/testing/test-quality.md`）判定。配置、schema、模板与指令改动从其运行时或生成面消费者取得证据。适用验证通过后才更新目标或 Required Correction 的 checkbox，不把文件清单、命令和执行输出写回任务。
