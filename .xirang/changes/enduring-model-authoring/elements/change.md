---
entity: element-declaration
identity: change
operation: MODIFIED
kind: element
parent: semantic-objects
title: Change
definition: |-
  Change 是经用户授权、以一项或多项改进为目标的项目演进单元。这些改进共同构成一个交付整体。

  Change 由 Change Plan 与 Semantic Delta 组成。Change Plan 表达本次演进的意图、解决方案与落实安排；Semantic Delta 表达本次演进引起的 Semantic Model 变化。
---

## ADDED Sections

### Section: Change Artifacts

Change Artifacts SHALL 仅包括直接承载 Plan 的 `proposal.md`、`design.md`、`tasks.md` 和表达 Semantic Delta 的制品。空差量以 `.delta-noop` 表明已完成，不产生模型操作。只读预览不作为制品。形成依据、质量记录与本地交接资料分别承担决策、独立评价及协作职责，绑定或共同封存不改变这一边界。

### Section: 与确认意图一致

Plan 与目标模型 SHALL 共同忠实表达已确认意图。实质冲突意味着 Change 未就绪；依据已确认意图修正不符的一方，依据不足时请用户裁决。不以模型推导规则决定用户意图。

### Section: Key Acceptance Cases

形成与落实 SHALL 同时检查改进和项目要求。

#### Acceptance Case: 方向相反

用户要求版本漂移只告警、不阻断操作。提案与方案准确，Delta 要求阻断，须修正 Delta 后再实施。

#### Acceptance Case: 符合模型但不符合本次决定

本次约定不引入新依赖。实现满足目标模型但引入了新依赖，实施仍不合格；本次约定本身不限制以后的演进。

## MODIFIED Sections

### Section: 由 Delta 与 Plan 共同组成

每个 Change SHALL 以一项或多项改进为交付整体。[Change Plan](element:change-plan) 规定本次要达成的成果和约定的落实要求；[Semantic Delta](element:semantic-delta) 只与当前模型一起确定唯一的 Expected Semantic Model。实施须同时满足两者各自范围内的承诺。

## REMOVED Sections

### Section: 以 Delta 为规范依据
