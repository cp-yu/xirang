---
operation: MODIFIED
entity: element-declaration
identity: change-implementation
kind: element
parent: change-realization
title: Change Implementation
definition: Change Implementation 是依据完整 Change 落实项目、验证结果并处理发现的阶段。Apply 与 Quality 提供实际实现、独立意见和验证依据，主 Agent 据此判断完成并交接。将目标语义写入 current Semantic Model 和封存 Change 属于 Change Closure。
---

## ADDED Sections

### Section: 不在本阶段更新 current Semantic Model

Change Implementation SHALL NOT 将 Semantic Delta 应用于 current Semantic Model，也 SHALL NOT 关闭 Change。完成实施后，Change 仍为活动状态，直至用户授权的归档成功。

## REMOVED Sections

### Section: 不在本阶段更新正式模型
