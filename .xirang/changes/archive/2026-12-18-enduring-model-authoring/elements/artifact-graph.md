---
entity: element-declaration
identity: artifact-graph
kind: element
parent: deterministic-operations
title: Artifact Graph
definition: |-
  Artifact Graph 定义 Change 制品推进使用的制品依赖图模型：内置 Change 制品定义的加载与校验、构建顺序计算、完成状态检测、ready/blocked 查询与完成检查。它只描述制品、产出位置与依赖，不承载 Agent 写作指导或 Apply 门槛。
---

## MODIFIED Sections

### Section: Semantic Model 制品图

内置 Change 制品定义 SHALL 使用 proposal、semantic-delta、design、tasks 四个制品 ID。proposal 无前置依赖；design 依赖 proposal；semantic-delta 依赖 design；tasks 依赖 semantic-delta。

semantic-delta SHALL 表达完整四分区 Semantic Delta，输出匹配 `{elements,metamodel,relationships,views}/**/*`，无语义差量时的完成标记为 .delta-noop。状态、ready/blocked 与缺失依赖 SHALL 使用同一制品 ID；所有分区均可独立构成差量，不把 semantic-delta 限于 Element Contracts。

- proposal 与 design 完成后：semantic-delta 可推进，tasks 仍等待 semantic-delta。
- Change 只有 relationships 或 views 差量：semantic-delta 按输出存在性判为完成。
- 四分区无输出且有 .delta-noop：semantic-delta 完成；四分区和标记都缺失：未完成。
- status JSON 使用 semantic-delta 标识该制品，指向相同四分区输出。

只有 `proposal.md` 时，design 可推进而 semantic-delta 仍被 design 阻塞。
