---
entity: element-declaration
identity: section
---

## MODIFIED Sections

### Section: 以独立机制划定 Section

Section SHALL 表达宿主 Element 在自身抽象层级上一个可独立演进的机制或规则体，连同它蕴含的承诺。只有当一个机制能够单独新增、修改或移除时才划为独立 Section；SHALL NOT 按句子、分句、`SHALL` 数量、单条承诺或目标条数机械拆分。承诺写在产生它的机制中。

- 机制内部的条件、步骤、规则、结果与保证留在同一 Section，可用无 identity 的子标题自顶向下组织；只有值得独立维护的机制才提升为独立 Section。
- 只复述 Declaration Definition 或 sibling Sections 而不增加规范承诺的内容不构成 Section；独立的不变量、顺序、原子性、一致性与完成条件仍须表达，但不要求各自成为 Section。

内容应当成为独立的 Element 还是写进 Contract，按[概念与规则的归属](element:hierarchical-elements)判断。可自主命名时，标题 SHALL 以细节演进后仍适用的机制或规则体为名。
