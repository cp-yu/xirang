---
operation: MODIFIED
entity: element-declaration
identity: section
kind: element
parent: element-contract
title: Section
definition: Section 是 Element Contract 中具有稳定 identity 的规范性语义单元，用于表达宿主 Element 在自身抽象层级上一个可独立演进的机制或规则体及其蕴含的承诺。它是 Contract 的顶层规范节，以自由形式完整表达该机制，不限定表达载体，也不要求固定的子标题结构。
---

## MODIFIED Sections

### Section: 正文载体与表达边界

Section 正文 SHALL 以最能完整表达该机制的形式书写，SHALL NOT 被限定为固定载体或固定子标题结构；规范 SHALL NOT 因缺少某类结构、某个子标题或某种载体而判定 Section 无效；只有完全为空的 Section 无效，只含空白或 HTML 注释即为空，代码块、表格、原始 HTML 等其余内容都算正文。

- 载体可以是散文、列表、表格、决策表、公式与输入输出依赖表、伪代码块、事件三元组、状态机、时序图或其它更贴合语义的形式，一个 Section 可混合多种载体。组内子标题不构成 identity，不参与差量寻址。
- 正文 SHALL 保留原文。Markdown 注释块中的 Section 标题不产生标识，不需解释块内 HTML 标签。
- 正文中对语义对象的引用 SHALL 使用其稳定 identity；读取点分标识符时将其作为 identity 查询，SHALL NOT 从 dot segments 猜测固定层级。
- 正文表达规范语义与机制，SHALL NOT 直接搬运编程语言语句、遍历下标、指针或语言级数据结构 API；仅约束本次演进的实现选择、被否决方案与代码组织说明归入 `design.md`，表达机制可使用中性动词与统一缩进。
