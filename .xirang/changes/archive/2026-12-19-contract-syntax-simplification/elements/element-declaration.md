---
entity: element-declaration
identity: element-declaration
kind: element
parent: hierarchical-elements
title: Element Declaration
definition: Element Declaration 定义 Element 在 Semantic Model 中的稳定结构身份与完整概念语义；它以 identity、kind、parent、title 和 definition 声明该 Element 是什么、为何独立存在及其抽象边界，但不承载属于 Element Contract 的职责、保证、约束或行为。
---

## MODIFIED Sections

### Section: 保持 Definition 为稳定概念语义

Definition SHALL 描述 Element 的稳定目标概念，SHALL NOT 包含规范义务、示例、验收条件、实现路径、代码结构、Change 动机或历史，也 SHALL NOT 通过机械拼接相邻 Elements 的 Definitions 形成。

- **编写 Element Definition**

  - Agent 创建或修改一个 Element Declaration
  - Definition 只表达该 Element 的概念身份和边界，规范性承诺仍由 Element Contract 表达
