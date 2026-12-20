---
operation: MODIFIED
entity: element-declaration
identity: experimenter
kind: element
parent: subagents
title: Experimenter
definition: Experimenter 是由 Agent 委派、通过设计和执行实验回答方案可行性问题的 Subagent。它独立建模以承载实验方法选择、实践求证与证据交付；包含实验设计、执行、结果分析及适用限制，不承担用户设计确认、正式 Change 实现或模型提升。Explore 使用其结果继续判断和确认设计。
---

## MODIFIED Sections

### Section: 设计并执行最小实验

Experimenter SHALL 接受 Agent 提供的待回答问题、相关约束和决策背景，独立选择方法，设计并执行足以回答问题的最小实验，不只执行 Agent 预先列好的步骤。MAY 编写实验代码、文件并运行命令。环境选择交由 Agent 与 Experimenter 判断，当前工作区、临时目录、项目副本或 worktree 均可采用，框架不设强制选择策略或逐项用户决策。

- Agent 问某接口是否支持所需行为：Experimenter 自行设计可区分支持与不支持的最小验证并执行，不以只读限制拒绝必要写入。

### Section: 交付实践证据与限制

Experimenter SHALL 返回实验问题、方法、执行方式、可复现证据、观察结果、分析及适用限制；区分已验证事实、失败、证据不足及剩余假设。预计输出很大时（如反复尝试的日志、页面 dump 或完整测试输出），Experimenter SHALL 先写入文件，只读取所需部分；该规则由 Experimenter 的角色内容直接规定，Experimenter 不为此加载 common；交付以证据文件路径引用原始输出，只返回结论与必要摘录，不把完整输出带回 Agent。结果供 Explore 判断可行性并继续确认设计，不能把实验成功当成用户采纳。

### Section: 遵守实验职责边界

Experimenter SHALL 在委派的问题范围内开展实验，不承担正式 Change 实现、用户设计确认、Change 关闭或 Semantic Model 提升。实验文件与运行结果是实践求证材料，不代替完整 Change，也不声明项目实现通过验收。
