---
entity: element-declaration
identity: decision-record
---

## MODIFIED Sections

### Section: 绑定与归档

一份 `change` 记录至多绑定一个 Change，一个 Change 可以绑定多份记录。Agent 在 Propose 开始处理相应活动 Change 时，通过[绑定命令](element:decision-record-operations)建立绑定。`build` 记录不绑定 Change，其来源快照与活动记录的处置见 [Semantic Model Build](element:semantic-model-build)。

绑定只确定归属，不表示采纳或归档。切换阶段不改变绑定或活动状态，Agent 在 Explore 和 Propose 中仍可按确认规则更新。Change Plan 可以引用绑定记录，但记录不属于 Change 制品，不能补足计划或规范中遗漏的要求。Expected Semantic Model 只由 current Semantic Model 与 Semantic Delta 决定。

除非用户明确授权并通过 `record discard` 丢弃，绑定记录一直保持活动，直至其 Change [归档](element:archive)。丢弃后从活动记录中移除，不属于任何 Change，也不产生归档副本。交付与放弃都随 Change 原样归档当时仍绑定且活动的记录，不解绑、不放回活动记录。归档记录只作形成历史。
