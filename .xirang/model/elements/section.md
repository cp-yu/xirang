---
entity: element-declaration
identity: section
kind: element
parent: element-contract
title: Section
definition: Section 是 Element Contract 中具有稳定 identity 的规范性语义单元，用于表达宿主 Element 在自身抽象层级上一个可独立演进的机制或规则体及其蕴含的承诺。它是 Contract 的顶层大点：组内以自由形式完整表达该机制，不限定表达载体，也不要求固定的子标题结构。
---

## Specification

### Section: 作为 Contract 的差量单位

Section SHALL 具有稳定 identity，并作为 Semantic Delta 直接作用于 Element Contract 的最小单位；identity 由宿主 Element identity 与 Section 标题共同确定，跨模型全局寻址使用 `<element identity>#<title>`。

- 目标状态只改变一个 Section 时，Semantic Delta 直接寻址该 Section，而不替换整份 Contract。
- Section 标题发生变化表示旧 Section 与新 Section，而不是同一个 Section 改名。

### Section: 业务规格覆盖的必备大点

声明 `contractFormat: business-specification` 的 Kind 所属 Element Contract SHALL 包含四个固定英文 Section：`Scope and Non-goals`、`Business Logic`、`Edge Cases and Exception Handling`、`Key Acceptance Cases`。CLI SHALL 校验这些 Section 的存在、唯一性与非空内容；通用概念 Contract 不自动适用。

- 业务目标由 Element Declaration 的 `definition` 表达，不重复为 Section。
- 关联业务机制及其图示 SHALL 集中在 Business Logic 内；+N 仅用于值得独立维护的机制，名称自由。
- Key Acceptance Cases SHALL 包含至少一个非空 Acceptance Case，作为 TDD 的规范依据；案例按信息增量选择，不按类型配额；其它 Sections SHALL NOT 使用 Acceptance Case。

### Section: 以独立机制划定 Section

Section SHALL 表达宿主 Element 在自身抽象层级上一个可独立演进的机制或规则体，连同它蕴含的承诺。只有当一个机制能够单独新增、修改或移除时才划为独立 Section；SHALL NOT 按句子、`SHALL` 数量或单条承诺机械拆分。

- 机制内部的步骤、规则、条件与结果留在同一 Section，可用无 identity 的子标题自顶向下组织；只有值得独立维护的机制才提升为独立 Section。
- 只复述 Declaration Definition 或 sibling Sections 而不增加规范承诺的内容不构成 Section；独立的不变量、顺序、原子性、一致性与完成条件仍须表达，但不要求各自成为 Section。

### Section: 正文载体与表达边界

Section 正文 SHALL 以最能完整表达该机制的形式书写，SHALL NOT 被限定为固定载体或固定子标题结构；规范 SHALL NOT 因缺少某类结构、某个子标题或某种载体而判定 Section 无效。

- 载体可以是散文、列表、表格、决策表、公式与输入输出依赖表、伪代码块、事件三元组、状态机、时序图或其它更贴合语义的形式，一个 Section 可混合多种载体。组内子标题不构成 identity，不参与差量寻址。
- 正文 SHALL 保留原文；规范关键词按 Markdown 正文文字判定，不把示例或链接标题当作承诺。Markdown 注释块中的 Section 与 Acceptance Case 标题不产生身份，不需解释块内 HTML 标签。
- 正文中对语义对象的引用 SHALL 使用其稳定 identity；读取点分标识符时将其作为 identity 查询，SHALL NOT 从 dot segments 猜测固定层级。
- 正文表达规范语义与机制，SHALL NOT 直接搬运编程语言语句、遍历下标、指针或语言级数据结构 API；实现选择、被否决方案与代码组织说明路由到 `design.md` 或 `tasks.md`，表达机制可使用中性动词与统一缩进。

### Section: Key Acceptance Cases

寻址 SHALL 以 Section identity 为准。

#### Acceptance Case: 内部子标题不构成差量目标

Business Logic 中有“超时处理”子标题时，只能以 Business Logic 的 Section identity 寻址，不能单独以该子标题作为 Section 差量目标。
