---
entity: element-declaration
identity: mechanism-expression-authoring
kind: element
parent: section
title: Mechanism Expression Authoring
definition: Mechanism Expression Authoring 定义 Section 中表达业务机制的载体规范：载体不受封闭枚举限制，伪代码、决策表、公式表与事件三元组是常见形态的提示而非强制；伪代码块标注 `pseudocode` 语言、标识符引用稳定 identity，且验证器不强制校验载体语法。
---

## MODIFIED Sections

### Section: 组内允许混合载体

同一 Section 允许同时使用多种载体表达其不同方面。

- 某 Section 既有步骤序列又有判定规则时，MAY 同时包含伪代码块与决策表。
