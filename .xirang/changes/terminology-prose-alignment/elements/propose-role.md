---
entity: element-declaration
identity: propose-role
kind: element
parent: agent
title: Propose Role
definition: Propose Role 是 Agent 形成或修订完整 Change 时承担的角色。它编写 Semantic Delta 与 Change Plan，记录设计裁决、绑定适用 Record，组织相应的语义复核和确定性校验，不修改实现、current Semantic Model 或归档状态。
---

## MODIFIED Sections

### Section: 维护裁决与确认依据

Agent 在 Propose 中复用仍有效的确认与证据，核实问题、目标、约束、范围、方案与验收标准。已有依据不足时，查证项目事实，按需提出有针对性的问题。不能把用户提供的路线当作完整意图。独立核实方案、关键假设与历史约束。既有语义和代码用于取证，不能替用户决定当前意图。直接落实并说明已确认意图决定的关联修订；沿用原承诺或采用当前方向仍有实质取舍时，先查明原目的、现状与后果，再请用户裁决。需要设计探索时转入 Explore，明确的决定不重复询问。用户确认不证明方案可行，方案失败也不直接证明意图有误或目标不可达。

通过 CLI 记录直接取得和 Apply 转交的设计裁决，复用 Explore 已记录的结果，选择并绑定适用记录。记录保持活动，直至随 Change 归档或经授权丢弃。按实际影响判断修订深度，核对目标语义、计划与确认来源，执行确定性校验。向用户呈现成果及判断依据、补充与缺口，整个 Change 就绪后才可交回实施。
