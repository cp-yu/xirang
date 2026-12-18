---
entity: element-declaration
identity: implementation-first-path
kind: element
parent: change-formation
title: Implementation-first Path
definition: Implementation-first Path 是 Change Formation 的路径之一：从已发生的项目实现出发，再形成完整 Change。该路径通过 Snack 对照 Semantic Model 与实现证据，形成完整 Change。
---

## Specification

### Section: 形成完整 Change

Implementation-first Path SHALL 从已有实现出发。Snack 对照确认意图、模型及实现证据形成完整计划与差量，不为做完的事虚构实施目标。若仍有缺口，保留原改进目标，说明剩余工作，由用户决定继续开发再调和或转 Propose 安排。

### Section: 移交验证与收束

形成完整 Change 后，Implementation-first Path SHALL 按用户决定移交：可明确跳过独立 Review 直接交付归档，也可由 Apply 对照 Change 组织独立整体 Review 并处理发现。进入 Apply 时从覆盖已有实现的基线开始，按需跟踪后续修正，不重做已有实现。用户也可继续开发，按新的实现证据再次调和。
