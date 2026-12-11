---
operation: MODIFIED
entity: element-declaration
identity: realization
kind: perspective
parent: project.root
title: Realization
definition: Realization 是将项目意图落实为项目状态的 Perspective，独立建模以从推进过程与协作结构两个互补角度组织 Semantic Model 构建和 Change 演进。在推进过程上，它通过 Semantic Model Build 构建或重建 Semantic Model，通过 Change Realization 将已授权 Change 落实为项目新状态并收束；在协作结构上，由 Participants 承担授权、判断与编排，由 Interaction Surfaces 提供配置、呈现与确定性操作，由 Extensions 在框架声明的 hook 点注入阶段知识。
---

## ADDED Sections

### Section: Extensions 注入阶段知识

Realization SHALL 允许 Extensions 在框架声明的 hook 点为阶段、内部角色与制品编写追加知识。注入只增加指导，不改变推进过程的门禁、用户授权与协议格式；去掉某个扩展时推进过程仍按核心规则运行。

- **项目关闭 Git 扩展**

  - 项目的 `extensions` 不含 `git`
  - Apply 在当前分支工作，归档后不合并、不清理，其余门禁不变
