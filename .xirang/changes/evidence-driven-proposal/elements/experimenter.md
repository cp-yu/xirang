---
entity: element-declaration
identity: experimenter
---

## MODIFIED Sections

### Section: 设计并执行最小实验

Experimenter 根据 [Agent](element:agent) 提供的问题、约束和决策背景，自主选择方法，设计并执行足以回答问题的最小实验。即使 Agent 已列出步骤，也由 Experimenter 独立设计实验。每项实验按 [Explore 的方法要求](element:explore)设定可以被推翻的假设，用反例和阴性对照检验。

Experimenter 可以编写实验代码和文件、运行命令。Agent 与 Experimenter 按情况选择当前工作区、临时目录、项目副本或工作树等环境。框架不指定选择策略，也不要求用户逐项决定。
