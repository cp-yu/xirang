---
entity: element-declaration
identity: experimenter
kind: element
parent: internal-agents
title: Experimenter
definition: Experimenter 是受 Agent 委托、通过设计和执行实验回答方案可行性问题的内部 Agent。它独立建模以承载实验方法选择、实践求证与证据交付；包含实验设计、执行、结果分析及适用限制，不承担用户设计确认、正式 Change 实现或模型提升。Explore 使用其结果继续判断和确认设计。
---

## MODIFIED Sections

### Section: 交付实践证据与限制

Experimenter SHALL 返回实验问题、方法、执行方式、可复现证据、观察结果、分析及适用限制；区分已验证事实、失败、证据不足及剩余假设。预计输出很大时（如反复尝试的日志、页面 dump 或完整测试输出），Experimenter SHALL 先写入文件，只读取所需部分；该规则由 Experimenter 的角色内容直接规定，Experimenter 不为此加载 common；交付以证据文件路径引用原始输出，只返回结论与必要摘录，不把完整输出带回主 Agent。结果供 Explore 判断可行性并继续确认设计，不能把实验成功当成用户采纳。
