---
operation: MODIFIED
entity: element-declaration
identity: design-exploration
kind: element
parent: explore
title: "Design Exploration"
definition: "Design Exploration 在 Explore 中借助模型与项目证据推进设计判断、方案比较和用户确认。独立探索组织完整设计并交付会话内 Summary，返回探索解决已识别的设计问题及其影响。"
---

## MODIFIED Sections

### Section: 形成不持久化的 Design Summary

独立探索的适用设计已确认、必要可行性实验完成后，Design Exploration SHALL 形成 conversation-only Design Summary 供 Propose 使用。存在记录时先完整重载当前设计及状态，检查内部冲突、与拟议设计的冲突及影响当前目标的 pending 问题，先由用户裁决。用户确认即授权相应记录更新，无需额外写入授权；保存后核对差异与受影响设计。

- 冲突或影响当前目标的未决决策未解决：不输出可交接 Summary。
- 用户裁决修订后：按裁决更新，重查受影响结论再输出。
- Summary 后记录变化：相关结论失效，重查后才能交接。

返回探索 SHALL 按实际疑问复核受影响设计，用户确认后及时记录。必要可行性结论、条件、边界和验收结果已确定且相关冲突已解决时即可交回，无需独立 Summary。
