---
entity: element-declaration
identity: artifact-graph
kind: element
parent: deterministic-operations
title: Artifact Graph
definition: Artifact Graph 定义 Change 制品推进使用的制品依赖图模型：内置 Change 制品定义的加载与校验、构建顺序计算、完成状态检测、ready/blocked 查询与完成检查。它只描述制品、产出位置与依赖，不承载 Agent 写作指导或 Apply 门槛。
---

## MODIFIED Sections

### Section: State Detection

系统 SHALL 通过扫描 filesystem 检测 artifact 完成状态。

- **Simple file exists**
  - artifact 生成某文件且该文件存在
  - artifact 被标记为 completed

- **Glob pattern with files**
  - artifact 生成 glob pattern 且目录包含匹配文件
  - artifact 被标记为 completed

- **Completion marker exists**
  - glob artifact 声明 `completionMarker` 且该文件存在
  - artifact SHALL 标记为 completed，即使 glob 没有匹配文件

- **Missing change directory**
  - change 目录不存在
  - 全部 artifacts 标记为未完成（空状态）

- **Simple file missing**
  - artifact 生成 "proposal.md" 且该文件不存在
  - artifact 不标记为 completed

- **Glob pattern empty**
  - an artifact generates `{elements,metamodel,relationships}/**/*` and all three delta partition directories are empty or missing
  - the artifact is not marked as completed（除非 completionMarker 存在）

### Section: Semantic Model 制品图

内置 Change 制品定义 SHALL 使用 proposal、semantic-delta、design、tasks 四个制品 ID。proposal 无前置依赖；design 依赖 proposal；semantic-delta 依赖 design；tasks 依赖 semantic-delta。

semantic-delta SHALL 表达完整三分区 Semantic Delta，输出匹配 `{elements,metamodel,relationships}/**/*`，无语义差量时的完成标记为 .delta-noop。状态、ready/blocked 与缺失依赖 SHALL 使用同一制品 ID；所有分区均可独立构成差量，不把 semantic-delta 限于 Element Contracts。

- proposal 与 design 完成后：semantic-delta 可推进，tasks 仍等待 semantic-delta。
- Change 只有 relationships 差量：semantic-delta 按输出存在性判为完成。
- 三分区无输出且有 .delta-noop：semantic-delta 完成；三分区和标记都缺失：未完成。
- status JSON 使用 semantic-delta 标识该制品，指向相同三分区输出。

只有 `proposal.md` 时，design 可推进而 semantic-delta 仍被 design 阻塞。
