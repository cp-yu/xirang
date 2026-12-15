---
entity: element-declaration
identity: confirmed-design-record
kind: element
parent: design-record
title: "中间设计记录"
definition: "中间设计记录是 Design Record 维护的当前设计制品，独立承载形成过程所需的设计状态与依据。它包含具有内容性质和决策状态的自由文本条目、已确认结构目标及相关模型基准；不等同于完整模型、Semantic Delta 或执行计划，也不独立确定 Expected Semantic Model。"
---

## MODIFIED Sections

### Section: 按 Change 绑定并随归档封存

Change-context Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定由 Propose 在开始处理目标 Change 时建立；Snack 不绑定 Record。绑定只确定归属，不表示接受或封存；绑定后 Record 仍是活动记录，Explore、Propose 可按确认规则继续更新，阶段切换不改变绑定或活动状态。除非用户明确授权通过 `record discard` 丢弃，绑定的 Record SHALL 保持活动直至其 Change 归档。丢弃会从活动集合移除该 Record，使其不再属于任何 Change，不形成归档副本。交付和放弃均随 Change 原样封存当时仍绑定且活动的 Record，不解绑或放回活动记录。Build Record 不绑定 Change；Build 将其原样复制为 Candidate 来源快照，活动 Record 仅在 Candidate 成功提升且其字节与已审快照完全一致时清理，提升失败或活动 Record 在复制后发生变化时保留。

- **一个 Change 绑定两份记录**

  - Change C 先后绑定 r1 与 r2
  - 两份均属于 C；之后用户回到 Explore 修改 r1，r1 仍绑定 C 且保持活动。

- **放弃时直接封存**

  - 绑定 r1 的 Change C 以 `--abandon` 归档
  - r1 随 C 原样封存，不再出现在活动记录中；之后重做需新建 Record。

- **显式丢弃已绑定记录**

  - 用户明确授权丢弃已绑定的 r1，`record discard` 成功
  - r1 不再是活动记录或 C 的绑定记录；之后归档 C 不创建 r1 的归档副本。

- **Build 复制后又修改**

  - Build 已复制 Record b 为 Candidate 来源快照，用户随后又修订 b
  - 提升成功后 b 与快照字节不同，b 保留为活动记录。
