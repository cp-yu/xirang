---
entity: element-declaration
identity: element-declaration
kind: element
parent: hierarchical-elements
title: Element Declaration
definition: Element Declaration 定义 Element 在 Semantic Model 中的稳定结构身份与完整概念语义；它以 identity、kind、parent、title 和 definition 声明该 Element 是什么、为何独立存在及其抽象边界，但不承载属于 Element Contract 的职责、保证、约束或行为。
---

## MODIFIED Sections

### Section: 只持久化 Definition

Element Declaration SHALL 只以 `definition` 持久化作者概念表述，SHALL NOT 持久化 `summary` 或任何 Definition excerpt。

- **加载 Legacy Declaration**

  - 当前 Semantic Model、Candidate 或活动 Change 中的 Element Declaration 使用 `summary`
  - CLI 返回明确的 legacy field error，且不静默忽略、回退或改写该字段
