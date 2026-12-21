---
entity: element-declaration
identity: intent-first-path
kind: element
parent: change-formation
title: Intent-first Path
definition: Intent-first Path 从尚未实施的用户意图出发，由 Propose 根据充分的设计形成或修订完整 Change。需要系统澄清时由 Explore 解决设计问题。各阶段可在同一 Change 的授权范围内往返，开工要求完整 Change 和明确的实施授权。
---

## Contract

### Section: 从用户意图出发

Intent-first Path SHALL 以尚待形成 Change 的用户意图为起点，并在项目实现前形成 Change。

- **用户提出新意图**
  - 目标实现尚未发生
  - Agent 先进入 Formation

### Section: 再由 Propose 形成完整 Change

Propose 依据充分的设计形成或修订完整的 Semantic Delta 和 Change Plan。适用的确认与证据都可复用，不以 Design Summary 为前提。用户可随时切换阶段，不要求先完成或接受上一阶段。同一 Change 按 Explore → Propose → Apply → Archive 的次序授权至指定阶段，范围内按需往返，超出范围须显式授权。用户限制、当前阶段的准备、确认、校验与独立操作授权仍适用。

### Section: Formation 后方可实现

对于 Intent-first Path，Apply SHALL 只在用户明确授权实施、整个 Change 的目标相关决策已解决、Delta 与 Plan 完整，且满足 Apply 入口要求时开始或恢复实现。SHALL NOT 要求另行接受整份 Change，也不允许对当前 Change 局部开工。

- **完整 Change 审阅后用户要求实施**
  - 用户未另行接受 Summary 或整份 Change，其他开工条件具备
  - 进入 Apply 并完成入口检查后开始实现。

- **只有设计确认**
  - 还有影响目标的待决事项，或未获明确实施授权
  - 项目实现不得开始。

### Section: 按设计问题进入 Explore

需要系统澄清设计时，通过 Explore 明确意图、范围与影响。独立探索在满足交接条件后形成会话内的 Design Summary。既有依据足够时可直接进入 Propose，无须先完成 Explore 或接受总结。

成文或实施中返回 Explore 时，聚焦待决问题及其后果，解决后继续已授权的工作，无需另作完整 Design Summary。
