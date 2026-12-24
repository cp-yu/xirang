---
entity: element-declaration
identity: section
kind: element
parent: element-contract
definition: Section 是 Element Contract 中具有稳定 identity 的规范性语义单元，用于表达宿主 Element 在自身抽象层级上一个可独立演进的机制或规则体及其蕴含的承诺。它是 Contract 的顶层规范节，以自由形式完整表达该机制，不限定表达载体，也不要求固定的子标题结构。
---

## Contract

### Section: 作为 Contract 的差量单位

Section SHALL 具有稳定 identity，并作为 Semantic Delta 直接作用于 Element Contract 的最小单位；identity 由宿主 Element identity 与 Section 标题共同确定，跨模型全局寻址使用 `<element identity>#<title>`。

- 目标状态只改变一个 Section 时，Semantic Delta 直接寻址该 Section，而不替换整份 Contract。
- Section 标题发生变化表示旧 Section 与新 Section，而不是同一个 Section 改名。

### Section: 以独立机制划定 Section

Section SHALL 表达宿主 Element 在自身抽象层级上一个可独立演进的机制或规则体，连同它蕴含的承诺。只有当一个机制能够单独新增、修改或移除时才划为独立 Section；SHALL NOT 按句子、分句、`SHALL` 数量、单条承诺或目标条数机械拆分。承诺写在产生它的机制中。

- 机制内部的条件、步骤、规则、结果与保证留在同一 Section，可用无 identity 的子标题自顶向下组织；只有值得独立维护的机制才提升为独立 Section。
- 只复述 Declaration Definition 或 sibling Sections 而不增加规范承诺的内容不构成 Section；独立的不变量、顺序、原子性、一致性与完成条件仍须表达，但不要求各自成为 Section。

内容应当成为独立的 Element 还是写进 Contract，按[概念与规则的归属](element:hierarchical-elements)判断。可自主命名时，标题 SHALL 以细节演进后仍适用的机制或规则体为名。

### Section: 正文载体与表达边界

Section 正文 SHALL 以最能完整表达该机制的形式书写，SHALL NOT 被限定为固定载体或固定子标题结构；规范 SHALL NOT 因缺少某类结构、某个子标题或某种载体而判定 Section 无效；只有完全为空的 Section 无效，只含空白或 HTML 注释即为空，代码块、表格、原始 HTML 等其余内容都算正文。

- 载体可以是散文、列表、表格、决策表、公式与输入输出依赖表、伪代码块、事件三元组、状态机、时序图或其它更贴合语义的形式，一个 Section 可混合多种载体。组内子标题不构成 identity，不参与差量寻址。
- 正文 SHALL 保留原文。Markdown 注释块中的 Section 标题不产生标识，不需解释块内 HTML 标签。
- 正文中对语义对象的引用 SHALL 使用其稳定 identity；读取点分标识符时将其作为 identity 查询，SHALL NOT 从 dot segments 猜测固定层级。
- 正文表达规范语义与机制，SHALL NOT 直接搬运编程语言语句、遍历下标、指针或语言级数据结构 API；仅约束本次演进的实现选择、被否决方案与代码组织说明归入 `design.md`，表达机制可使用中性动词与统一缩进。

### Section: Key Examples

寻址 SHALL 以 Section identity 为准。

#### 内部子标题不构成差量目标

Business Logic 中有“超时处理”子标题时，只能以 Business Logic 的 Section identity 寻址，不能单独以该子标题作为 Section 差量目标。
