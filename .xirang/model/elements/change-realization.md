---
entity: element-declaration
identity: change-realization
kind: element
parent: realization-process
title: Change Realization
definition: Change Realization 是形成、落实并结束单次 Change 的过程。它通过形成和实现推进目标交付，以归档完成模型应用与收束；也允许用户在不继续推进时封存活动 Change，而不把未交付意图写入 current Semantic Model。
---

## Contract

### Section: 按形成、实现、收束推进

Change Realization SHALL 按实际形成路径组织 Change，通常经实现与质量评估后由一次归档应用 Semantic Delta 并封存。用户也可在知悉未完成工作与审查情况后明确要求直接交付，或在任意阶段明确选择放弃，仅封存活动 Change。实施完成不授予归档权限，归档结果不证明实施或验证完成。

### Section: 保持实现与模型一致

实现与验证 SHALL 以 [Change Plan](element:change-plan) 的本次要求和 Expected Semantic Model 的适用承诺为依据，核实改进及组合效果，已证实的偏差须通过修正实现或修订 Change 解决。交付只将通过模型校验的目标写入 current Semantic Model；放弃不改变 current Semantic Model，不回退已有实现。
