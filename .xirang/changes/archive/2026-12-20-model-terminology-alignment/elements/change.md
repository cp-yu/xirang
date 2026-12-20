---
entity: element-declaration
identity: change
kind: element
parent: semantic-objects
title: Change
definition: 'Change 是经用户授权、以一项或多项改进为目标的项目演进单元。这些改进共同构成一个交付整体。


  Change 由 Change Plan 与 Semantic Delta 组成。Change Plan 表达本次演进的意图、解决方案与落实安排；Semantic Delta 表达本次演进引起的 Semantic Model 变化。'
---

## MODIFIED Sections

### Section: Change Artifacts

Change Artifacts SHALL 仅包括直接承载 Plan 的 `proposal.md`、`design.md`、`tasks.md` 和表达 Semantic Delta 的制品。空差量以 `.delta-noop` 表明已完成，不产生模型操作。只读预览不作为制品。形成依据、质量记录与本地交接资料分别承担决策、独立评价及协作职责，绑定或共同归档不改变这一边界。
