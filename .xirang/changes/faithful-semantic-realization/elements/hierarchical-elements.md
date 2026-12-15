---
entity: element-declaration
identity: hierarchical-elements
operation: MODIFIED
kind: "element"
parent: "semantic-model"
title: "Hierarchical Elements"
definition: "从 Project Root 开始、按项目需要逐层精化的项目抽象结构。每个 Element 表达项目在某一抽象层级上可独立理解的语义单元，父 Element 表达较高层抽象，子 Element 对其进一步精化。"
---

## MODIFIED Sections

### Section: Containment 表达抽象精化

非根 Element 的 parent SHALL 表达其高层抽象；`belongs_to`、`refines` 与 `abstracts` SHALL NOT 作为重复的持久化 Relationship edges。

模型按项目需要逐层精化，层级语义不预设固定层数上限，也不保证极端深度下的可用性。满足适用 Metamodel 约束的正常多层结构 SHALL 通过 containment validation；层级查询按请求范围完整返回父子关系和各 Element 的深度。

## ADDED Sections

### Section: Key Acceptance Cases

多层结构的校验与查询 SHALL 保持一致。

#### Acceptance Case: 多层精化合法

模型使用正常多层 single-parent nesting 且满足全部可选 Metamodel constraints，containment validation SHALL 通过。`xirang arch outline --format json` SHALL 对层级投影中的各 Element 返回 parent、children 与 depth；`xirang arch snapshot` SHALL 以嵌套树完整呈现模型中的各层 Element。
