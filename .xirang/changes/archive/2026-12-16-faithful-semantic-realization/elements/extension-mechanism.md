---
entity: element-declaration
identity: extension-mechanism
kind: "capability-specification"
parent: "extensions"
title: "Extension Mechanism"
definition: "Extension Mechanism 是扩展向息壤注入知识的统一机制，独立建模以让 hook 点、扩展声明、启用顺序与送达方式在一处定义。它包含中心 hook 表、扩展目录声明与启用、同一点内容的合并顺序、工作面中读取指令的生成、随 CLI 成功输出携带的完成后内容、`xirang hooks` 查询与生成的 `.xirang/hooks.md`。它不包含具体扩展注入的内容（如 Git 扩展），也不包含项目配置字段的解析与迁移规则。"
---

## MODIFIED Sections

### Section: Scope and Non-goals

Extension Mechanism SHALL 定义 hook 点及其契约、扩展的声明与启用、同一点内容的合并、内容送达 Agent 的方式，以及面向用户的 hook 文档与查询。hook 只追加知识。

不包含替换型定制：`context`、`decomposition`、`reassessment`、`optReassessment` 保持为框架定制点。扩展不提供由 CLI 执行的程序；内置扩展与项目扩展能力相同，都只在 hook 点注入知识并由扩展名确定自己的配置命名空间。内部角色与制品不设 `.after` 点。
