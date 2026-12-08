---
entity: element-declaration
identity: section
kind: element
parent: element-contract
title: Section
definition: Section 是 Element Contract 中具有稳定 identity 的规范性语义单元，用于表达宿主 Element 在自身抽象层级上一个可独立演进的机制或规则体及其蕴含的承诺。它是 Contract 的顶层大点：组内以自由形式完整表达该机制，不限定表达载体，也不要求固定的子标题结构。
---

## MODIFIED Sections

### Section: 业务规格覆盖的必备大点

声明 `contractFormat: business-specification` 的 Kind 所属 Element Contract SHALL 包含四个固定英文 Section：`Scope and Non-goals`、`Business Logic`、`Edge Cases and Exception Handling`、`Key Acceptance Cases`。CLI SHALL 校验这些 Section 的存在、唯一性与非空内容；通用概念 Contract 不自动适用。

- 业务目标由 Element Declaration 的 `definition` 表达，不重复为 Section。
- 关联业务机制及其图示 SHALL 集中在 Business Logic 内；+N 仅用于值得独立维护的机制，名称自由。
- Key Acceptance Cases SHALL 包含至少一个非空 Acceptance Case，作为验收与验证的规范依据；案例按信息增量选择，不按类型配额；其它 Sections SHALL NOT 使用 Acceptance Case。
