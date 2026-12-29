## Why

Agent 想知道 `apply` 直接参与哪些 Relationship，查看一个分支却得到整个模型的 32 条关系；展开一跳又得到 13 条，其中只有 9 条直接涉及 `apply`。想判断一次 Change 的后果时，当前内容和预期内容还要用不同的入口取得。差异能说明改了什么，却不能代替判断所需的完整规范。

与此同时，息壤自己的 65 个 Element 都已有 Contract，也没有使用按 Element Kind 限定父子或关系端点的能力。与其让作者继续维护分类、让读者从分类推断内容，不如要求每个 Element 都讲清自己的含义与要求，保留真正决定关系含义的 Relationship Kind。

把这两项改进一起交付，可以让建模、检索和演进使用同一套概念，避免为即将取消的模型结构再设计一套查询和过渡用法。代价是已有项目要调整文件和调用方式，原先依赖分类的语义约束需要显式表达和审查。

## Improvement Goals

### 简化 Semantic Model

让读者在每个抽象层级都能独立理解相应概念、主要构成、职责、协作和约束。维度用于分析，不限制同级划分。用可选的标签和备注辅助发现与理解，不用它们判定项目行为。让项目自己的关系词汇与实例放在一起，仍可分别演进。

- **BREAKING**：取消 Element Kind、独立的 Metamodel 和模型源文件的 `entity`。已有项目须调整 current Semantic Model、Candidate 和活动 Change 的 Semantic Delta，移除分类字段，把仍适用的共同要求转入 Contract。按分区整理文件，每个 Relationship Kind 在一份 YAML 中给出非空定义和所属实例，实例不再写 `kind`。依赖旧分区或旧编辑器文件布局的工具须同步更新。
- **BREAKING**：不再允许只有声明的 Element。须补全 Definition、Contract 及每个 Section 的正文，或重新组织没有独立规范价值的内容。校验 Change 时，未改动的空正文也会阻止通过；可在该 Change 中补齐或移除空正文。
- **BREAKING**：Decision Record 使用第 6 版。旧版可有限列举，常规读写前须逐份保真修复，不必批量处理。

### 重构模型检索体系

让 Agent 按问题选择浏览、检索、阅读、直接连接或邻域分析，对 current Semantic Model 和 Expected Semantic Model 使用相同的读法。实际变化、完整模型和供外部工具使用的快照各有明确的入口。连接提供调查线索，不代替影响判断。

- **BREAKING**：取消 `xirang arch` 和 `xirang expected`。脚本及工作指导须改用 `xirang model` 下对应的命令，按需指定 `--change`。总览不再附带关系或 Kind 详情；原聚合分析拆分，不提供专门的路径查询。需适配完整 Element、逐行命中、差异摘要和具体差异等输出。检索无效模型不再返回部分结果。
- **BREAKING**：将配置 `architecture.outline.definitionDepth` 改为 `model.outline.depth`。使用原键的项目须自行改名并保留所需深度，旧键按未知配置处理。

不增加旧用法的兼容入口、通用自动迁移、Candidate 或历史检索，也不将复杂图分析或语义判断交给 CLI。

## Impact

影响模型作者、Agent、Subagent、脚本和编辑器使用者。项目升级时须同步更新工作指导、命令补全和相关集成。Build、Change 的编写与校验、审阅、写回和交付都应保留有效语义及已有的写入保护。

息壤自身在本次 Change 内完成记法自举，更新项目配置、工作台、文档及活动示例 `test-change-derived-view` 的 Change Plan 和 Semantic Delta。示例继续保持活动、未完成，不实施或交付它。不改写历史，不顺带处理其他既有 Decision Record。
