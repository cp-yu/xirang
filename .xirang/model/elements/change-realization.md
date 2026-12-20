---
entity: element-declaration
identity: change-realization
kind: element
parent: realization-process
title: Change Realization
definition: Change Realization 是形成、落实并结束单次 Change 的过程。Change Formation 形成 Change，Change Implementation 落实改进，Archive 按用户授权交付或放弃。交付将目标语义应用于当前 Semantic Model；放弃只归档，不写入未交付的意图。
---

## Contract

### Section: 保持实现与模型一致

实现与验证 SHALL 以 [Change Plan](element:change-plan) 的本次要求和 Expected Semantic Model 的适用承诺为依据，核实改进及组合效果，已证实的偏差须通过修正实现或修订 Change 解决。交付只将通过模型校验的目标写入 current Semantic Model；放弃不改变 current Semantic Model，不回退已有实现。

### Section: 按形成、实施、归档推进

Change Realization SHALL 按实际形成路径组织 Change，通常经实现与质量评估后由 Archive 应用 Semantic Delta 并归档制品。用户也可在知悉未完成工作与审查情况后明确要求直接交付，或在任意阶段明确选择放弃，仅归档活动 Change。实施完成不授予归档权限，归档结果不证明实施或验证完成。
