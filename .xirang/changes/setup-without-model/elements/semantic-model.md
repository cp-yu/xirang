---
entity: element-declaration
identity: semantic-model
kind: element
parent: semantic-objects
title: Semantic Model
definition: Semantic Model 是项目用户意图的完整结构化规范表达，独立建模以统一声明项目是什么并为 Agent 导航、验证和演进提供依据。它包含 Metamodel、Hierarchical Elements、Relationships 与 Views，不包含单次演进的 Semantic Delta、Change Plan 或落实这些意图的 Realization 过程。
---

## MODIFIED Sections

### Section: 保持文件组织非规范

目录内文件名与位置 SHALL 只作为组织约定；默认可使用 `elements/<identity>.md`、`metamodel/<kind identity>.md`、`views/<view identity>.md` 并按 Relationship Kind 分组容器，但偏离默认 SHALL NOT 改变模型语义。

已存在的 `.xirang/model/` SHALL 包含全部四个分区，缺任一分区报错，不视为尚未建模。首次交付的每个正式分区 SHALL 包含 `.gitkeep`，即使该分区已有语义单元；占位不表达语义，不参与语义校验，删除最后一个语义单元时保持占位。

- **使用非默认文件名**

  - 有效单元使用不同文件名
  - 加载与模型比较依据 entity 和 identity 正常处理该单元

- **经 Git 检出保留四分区**

  - 首次 Build 提升或首个 Change 交付正式模型，将语义单元与占位一同提交，再从 Git 检出
  - 包括空分区在内的四个分区仍存在，模型有效；从非空分区移除最后一个语义单元后，若模型仍有效，该分区也随 Git 保留。
