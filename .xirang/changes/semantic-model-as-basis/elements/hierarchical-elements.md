---
operation: MODIFIED
entity: element-declaration
identity: hierarchical-elements
kind: element
parent: semantic-model
definition: Hierarchical Elements 是从 Project Root 开始、按项目需要逐层精化的项目抽象结构。每个 Element 表达项目在某一抽象层级上可独立理解的语义单元，父 Element 表达较高层抽象，子 Element 对其进一步精化。
---

## MODIFIED Sections

### Section: Key Examples

多层结构的校验与查询 SHALL 保持一致。

#### 多层精化合法

模型使用正常多层 single-parent nesting 且满足全部可选 Metamodel constraints，containment validation SHALL 通过。`xirang arch outline --all --json` SHALL 按先序返回各 Element 的 `parent` 与 `depth`，由先序位置与 `parent` 确定子元素，不重复列出 `children`，并给出各层 Element 的 Definition；文本以缩进呈现同一嵌套树。
