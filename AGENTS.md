# 息壤（Xirang）

息壤是面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。

## 语义对象（项目应该是什么、应该如何变化）

- **Semantic Model** 是项目用户意图的完整结构化规范表达。它让用户以更少的注意力在不同抽象层级理解、讨论和决策项目，让 Agent 据此导航、验证、实现和演进项目，使最终产品与模型保持一致。
- **Change** 是经用户授权、以一项或多项改进为目标的项目演进单元。这些改进共同构成一个交付整体。Change 由 Change Plan 与 Semantic Delta 组成。Change Plan 表达本次演进的意图、解决方案与落实安排；Semantic Delta 表达本次演进引起的 Semantic Model 变化。

## Realization（如何落实用户意图）

Realization 是将项目意图落实为项目状态的维度，由两个角度共同描述：

- **推进过程**：如何构建或重建 Semantic Model，以及形成、实施和归档 Change。
- **协作结构**：参与者的职责、决策依据的维护、交互界面、扩展知识与本地交接空间。

## 术语

编写或修改 Semantic Model、Change 制品、CLI 对外文本、Agent 与 Subagent 提示词和项目文档时，用词以 [`docs/glossary.md`](docs/glossary.md) 为准：使用规范名，不写“不再使用”一栏中的写法。标识符在改名前保持原样；现有文本中尚未对齐的写法不在无关改动中顺带替换。新增或改名术语时，同步更新术语表。
