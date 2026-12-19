---
entity: element-declaration
identity: propose
kind: element
parent: intent-first-path
title: Propose
definition: Propose 是 Intent-first Path 中形成和修订 Change 的阶段。它依据确认意图、有效 Summary 和适用 Record 组织 Semantic Delta 与 Change Plan，处理直接裁决及 Apply 交来的裁决，判断修订影响并核对目标语义、计划和任务的一致性。它交付可实施的 Change，不实施项目、更新正式模型或关闭 Change。
---

## MODIFIED Sections

### Section: 查缺补漏与决策确认

Propose SHALL 在确定 Change 影响范围时，将受影响的 Semantic Model 与当前实现分别对照用户当前意图。两者均是判断依据，不能代替意图。即使字面上没有冲突，只要有依据认为既有规则、约束或设计决定可能妨碍目标，也须查明其原本解决的问题、理由今天是否成立，以及沿用或调整对当前结果的影响。已确认意图决定的关联修订随 Change 编入 Delta、同步计划并说明；仍需在沿用原承诺与采用当前方向之间作实质选择时，说明依据、后果与建议，请用户裁决。不扩大到无关历史问题。

推荐方案或认定方案就绪前，复用仍适用的决定和证据，主动补足所缺依据，独立判断可靠性、适用性、可行性与能否达成目标，向用户说明判断和关键理由。不限定证据来源。用户确认不证明可行，方案失败不直接证明意图理解有误或目标不可达。

Propose SHALL 在已确认范围和方案内组织模型与示例，补全合理细节，保留仍准确的用户措辞。呈现草稿前和局部修订后，对照已确认设计与适用项目要求，逐一核对受影响分支的条件、动作、时序和结果，包括默认处理、错误处理与限制。表达或推理错误直接修正；每项用户决定只在其确认范围内生效。披露推导依据，不把推导标为用户确认。

实质性选择按 common 的 Decisions 处理。选项及后果明确时直接请用户裁决。需探索方案、可行性或影响时，返回 Explore 解决后继续。用户要求直接成文、不追问或越过就绪建议，不提供缺失的决定；无法取得确认时报告阻碍，不写入依赖未决选择的内容。

### Section: 遵循共享 Contract 语义

Propose SHALL 以完整目标模型联合审视受影响 Elements 的 Declaration、Contract 和关系，覆盖承接或细化原有语义的 Elements。Contract 在宿主层级完整表达保证；按可独立演进的机制或规则体划分 Section，以 Section 为 Contract 的差量单位。示例写在 `Key Examples` 中，与规则共同明确承诺。保留必要的跨层承诺，同层不重复维护同一义务。
