---
entity: element-declaration
identity: implementation-first-path
kind: element
parent: change-formation
title: "Implementation-first Path"
definition: "Implementation-first Path 是 Change Formation 的路径之一：从已发生的项目实现出发，再形成完整 Change。该路径通过 Snack 对照 Semantic Model 与实现证据，形成完整 Change。"
---

## MODIFIED Sections

### Section: 形成完整 Change

Implementation-first Path SHALL 以已经发生的项目实现为起点。Snack 对照 Semantic Model 与实现证据识别影响，经必要审查与确认形成完整的 Semantic Delta 和适用的 Change Plan，标明实现先行。Plan 说明意图与决策，不为已有实现生成执行任务清单。

### Section: 移交验证与收束

形成完整 Change 后，Implementation-first Path SHALL 按用户决定移交：可明确跳过独立 Review 直接交付归档，也可由 Apply 对照 Change 组织独立整体 Review 并处理发现。进入 Apply 时从覆盖已有实现的基线开始，按需跟踪后续修正，不重做已有实现。用户也可继续开发，按新的实现证据再次调和。

## REMOVED Sections

### Section: 从已发生实现出发

### Section: 通过 Snack 对照模型与证据

### Section: 不生成执行任务清单
