---
entity: element-declaration
identity: apply-workflow
kind: element
parent: apply
title: "Apply Workflow"
definition: "Apply Workflow 定义 `xirang-apply-change` 如何处理 Apply 的任务执行状态、任务级行为证据与 Quality 阶段门禁。它包含 pending Checks 的证据处理、`needs_review` 与 `needs_optimize` 状态分支，以及全部任务完成后的独立 Review 入口；它不定义 Phase 0 的执行主体、任务编排方式或临时实现材料。"
---

## ADDED Sections

### Section: 按问题性质转入探索或修订

`xirang-apply-change` SHALL 在全局工作规则中区分直接裁决、需要设计探索和 Change 修订。需要探索时直接加载 `.xirang/references/explore/return.md`，无需探索时不触发。取得用户设计裁决或需修订时转 Propose。适用范围包括实验、Review、恢复和修正。返回时检查整个 Change 就绪性、当前 checkout、基线和证据，按修订后的目标重评实施进度。只有获准且仍适用的工作可以继续。

## REMOVED Sections

### Section: Apply 准备阶段按覆盖状态分流
