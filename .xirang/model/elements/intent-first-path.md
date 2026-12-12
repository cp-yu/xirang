---
entity: element-declaration
identity: intent-first-path
kind: element
parent: change-formation
title: Intent-first Path
definition: Intent-first Path 从用户意图出发，通过 Explore 澄清设计，通过 Propose 形成或修订完整 Change。同一 Change 的阶段可在授权范围内往返，开工要求完整 Change 和明确实施授权。
---

## Specification

### Section: 从用户意图出发

Intent-first Path SHALL 以尚待形成 Change 的用户意图为起点，并在项目实现前形成 Change。

- **用户提出新意图**
  - 目标实现尚未发生
  - Agent 先进入 Formation

### Section: 先由 Explore 形成 Change 雏形

设计尚需系统澄清时，Intent-first Path SHALL 通过 Explore 澄清意图、范围与影响，在满足 Explore 自身门禁时形成不持久化的 Design Summary。若已确认依据足以形成 Change，SHALL 不强制先执行 Explore 或另行接受 Summary。

为解决成文或实施中出现的设计问题返回 Explore 时，SHALL 只澄清问题及关联影响，解决后交回当前授权的工作，无需另作完整 Summary。

### Section: 再由 Propose 形成完整 Change

Intent-first Path SHALL 由 Propose 形成或修订完整的 Semantic Delta 与 Change Plan。复用适用 Summary，无 Summary 时核对当前设计依据和待决问题。用户可随时切换阶段，不要求先完成或接受上一阶段。同一 Change 按 Explore → Propose → Apply → Archive 的次序授权至指定阶段，范围内可按需往返，超出范围须显式授权。用户限制、当前阶段的准备、确认、校验与独立操作授权仍适用。

### Section: Formation 后方可实现

对于 Intent-first Path，Apply SHALL 只在用户明确授权实施、整个 Change 的目标相关决策已解决、Delta 与 Plan 完整，且满足 Apply 入口要求时开始或恢复实现。SHALL NOT 要求另行接受整份 Change，也不允许对当前 Change 局部开工。

- **完整 Change 审阅后用户要求实施**
  - 用户未另行接受 Summary 或整份 Change，其他开工条件具备
  - 进入 Apply 并完成入口检查后开始实现。

- **只有设计确认**
  - 还有影响目标的待决事项，或未获明确实施授权
  - 项目实现不得开始。
