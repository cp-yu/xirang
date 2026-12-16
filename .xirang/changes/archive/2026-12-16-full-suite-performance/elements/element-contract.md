---
entity: element-declaration
identity: element-contract
kind: element
parent: hierarchical-elements
title: Element Contract
definition: Element Contract 定义 Element 在一个确定模型状态中、其自身抽象层级上的完整规范性语义。它以该模型状态自身为视角，描述 Element 承担的职责、提供的保证、遵循的约束与表现的行为，只包含在该状态下成立的语义，不包含相对于其他模型状态的变更叙述。
---

## MODIFIED Sections

### Section: 完整表达自身抽象层级语义

Element Contract SHALL 完整表达宿主 Element 在自身抽象层级承担的职责、保证、约束与行为，明确决定本层结果的适用条件和重要例外：用户或 Agent 无需读取 children Contracts，即可理解并判断该 Element 在本层的规范承诺。Contract MAY 表达由 children 进一步精化或共同实现的语义，父子 Elements 在各自层级相互覆盖是允许的；父 Contract 保留本层完整承诺而不逐项复制 children，children 表达各自的精化，而不用于补充父层遗漏的语义。完整性以能判别本层承诺是否兑现为准，无须将实现流程逐步写成代码或伪代码。

属于 business-specification Contract 时，SHALL 以业务规格标准的固定容器承载各类细节，使未撰写的业务目标、范围边界、边界值与异常或适用的 +N 大点可从缺失的容器直接识别。通用概念与组织性 Contract 不因具有 Contract 而强制适用 4+N；Root 的层级位置不决定格式适用性。
