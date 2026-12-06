---
entity: element-declaration
identity: artifact-workflow-commands
kind: element
parent: deterministic-operations
title: Artifact Workflow Commands
definition: Artifact Workflow Commands 是 Change 制品推进的 CLI 命令面。它通过 status 展示制品依赖、完成概况与实现推进状态，通过 new change 创建活动 Change；适用于 scaffolded 与已有 Change。静态制品写作和推进指导由工作流文件承载，Quality 详情由专门的质量查询提供。
---

## MODIFIED Sections

### Section: Status Command

系统 SHALL 通过 xirang status --change <id> 只读返回活动 Change 的制品完成状态、依赖缺口、目标完成概况及必要的 Quality 概况，支持仅有目录的 scaffolded Change。每个 artifact SHALL 标明 done、ready 或 blocked；blocked SHALL 列出缺失依赖，状态 SHALL 保留 outputPath 及实际已存在的输出路径，不嵌入文件正文。

JSON SHALL 包含 changeName、schemaName、isComplete、artifacts、applyRequires、state、goals 与 gaps。isComplete 表达制品完整性，SHALL NOT 被解释为 Quality 完成；goals 仅包含 total、completed、remaining 计数，不回传目标正文。gaps SHALL 定位缺失或非法的 prerequisite。具备任务完成后判断条件时，quality SHALL 仅提供当前 Quality 状态概况，不重复完整意见或历史；具体 Review、Opt、Seal 缺口通过 quality status 获取。

- scaffolded Change 的全部 artifacts 尚不存在：根 artifact 为 ready，依赖它的 artifacts 为 blocked，并列出缺失依赖；state 为 blocked。
- 必需制品齐全但 tasks.md 缺失、无目标或为不支持格式：state 为 blocked，gaps 指出实际缺口。
- 存在未完成目标：state 为 ready，返回完成与剩余计数，目标内容由 tasks.md 读取。
- 目标全部完成：联合 Quality 门禁给出 needs_review、needs_optimize 或 all_done；计数完成不得单独产生 all_done。
- 用户未指定 --change 且存在活动 Change，或指定的 Change 不存在：非零退出，stderr 给出具体诊断及可用 Change；无活动 Change 且未指定时按空查询返回。

文本 SHALL 表达同一制品状态、具体缺口和目标完成概况；不依赖 spinner 传递状态。

对已选择的活动 Change，status SHALL 仅在已初始化且正式模型没有语义内容时，随制品状态指出该 Change 的目标语义读源。返回的是使用现有制品路径的条件，不是目标正文、静态阶段教程、校验结果或实施许可；已建模项目沿用原有状态输出。
