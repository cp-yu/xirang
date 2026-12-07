---
entity: element-declaration
identity: intent-first-path
kind: element
parent: change-formation
title: Intent-first Path
definition: Intent-first Path 是 Change Formation 的路径之一：从用户意图出发，先形成 Change，再进入实现。Explore 澄清需要讨论的设计，Propose 基于充分确认的意图形成完整 Change；用户可在 Explore、Propose 与 Apply 之间切换，但开工要求完整 Change 及明确实施授权。
---

## MODIFIED Sections

### Section: 再由 Propose 形成完整 Change

Intent-first Path SHALL 通过 Propose 将已确认意图收成包含 Semantic Delta 与 Change Plan 的完整 Change；已有适用 Summary 时复用，没有 Summary 时直接核对当前设计依据与待确认决策。用户可随时切换或返回 Explore、Propose 或 Apply，无需上一阶段宣布完成；用户明确进入某阶段，即授权该阶段的正常工作；已同意的阶段计划同样授权其点名的阶段。该授权不免除阶段的准备、校验或阶段内另行规定的确认。同一请求中的范围限制优先。
