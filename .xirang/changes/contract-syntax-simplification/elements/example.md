---
operation: ADDED
entity: element-declaration
identity: example
kind: element
parent: section
title: Example
definition: Example 是 Element Contract 中用具体情境说明规则的示例：当 Section 的规则本身不足以把承诺讲清楚时，用具体的条件、输入、动作与可观察结果来证明或补足它。示例与规则共同确定承诺，具有规范效力；它是可选的增补内容，集中写在 Key Examples 这一普通 Section 中，不是独立的结构单元，也不是测试用例或验收标准。
---

## ADDED Sections

### Section: 可选并集中放置

Example SHALL 是可选的增补内容：Section 的规则足以讲清承诺时不写示例。Element 的全部示例集中写在 `### Section: Key Examples` 中，每个示例以按情境命名的四级标题开头；没有示例时省略该 Section。示例标题只组织正文，不产生 identity，CLI 不把示例识别为独立结构。

### Section: 与规则共同确定承诺

示例 SHALL 与 Contract 中的规则共同确定承诺，具有与规则相同的约束力。示例可依据用户意图钉住边界或消除规则的歧义，不要求其结果已由规则唯一确定；示例的结果不得违背已确定的规则，也不得引入与 Contract 无关的要求。

实现须满足整个适用 Contract。示例可为测试提供情境与预期，但不决定测试数量；未列举的情形仍按规则判断。

### Section: 随宿主 Section 变化

示例的新增、修改或移除 SHALL 作为 `Key Examples` Section 完整目标内容的变化表达：Delta 使用该 Section 的 MODIFIED，不为单个示例创建 Semantic Delta Entry，语义差异也只在 Section 层级呈现。
