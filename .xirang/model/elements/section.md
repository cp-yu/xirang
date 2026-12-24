---
entity: element-declaration
identity: section
kind: element
parent: element-contract
definition: "Section 是 Element Contract 中表达一个可独立演进的机制或一组相关规则的规范节。它把决定结果的条件、行为和保证放在一起，是 Semantic Delta 直接修改 Contract 的最小单位。内部的子标题只组织正文。"
---

## Contract

### Section: 按能独立演进的机制划分

先按[概念与规则的归属](element:hierarchical-elements)判断内容是否成为独立的 Element。写进 Contract 时，在宿主 Element 的抽象层级上，只有能单独新增、修改或移除、值得独立维护的机制或规则体，才划为一个 Section。

承诺写在产生它的机制中。机制内部的条件、步骤、规则、结果与保证留在一起，可以用子标题自顶向下组织。正文长度不是划分 Section 的依据。不按句子、分句、规范关键词、单条承诺或预定的条数机械拆分。独立的不变量、顺序、原子性、一致性和完成条件仍要表达，不要求各自成为 Section。

只复述 Definition 或其他 Section、没有增加规范承诺的内容不构成 Section。可以自主命名时，用简洁的标题点明机制或规则所规定的、可验证的承诺，细节演进后仍适用。

### Section: 以宿主和标题定位

Section 的稳定标识由宿主 Element 的 identity 和 Section 标题共同确定。在同一个 Element 内用标题定位，在整个模型中用 `<element identity>#<title>` 定位。标题变化表示旧 Section 与新 Section，不是同一 Section 改名。

[Semantic Delta](element:semantic-delta) 直接作用于 Contract 的最小单位是 Section。只改变一个 Section 时，直接定位它，不替换整份 Contract。内部子标题没有独立的 identity，不能单独作为修改目标。

### Section: 选择表达形式

选择最能完整、无歧义地表达机制的形式。可以使用散文、列表、表格、状态机、时序图、矩阵、结构化数据等，也可以混用。没有固定的形式清单或子标题结构。

| 要说明什么 | 可以怎样表达 |
|---|---|
| 跨系统的严密步骤 | 用中性动词、统一缩进和条件分支写结构化伪代码。 |
| 多个条件交叉决定的结果 | 用决策表代替层层嵌套的条件。步骤和判定并存时，可以与伪代码合用。 |
| 金额、积分或分段计价 | 用公式和输入输出依赖表表达计算关系，不必逐步描述循环累加。 |
| 收到外部通知后的响应 | 写成「监听到事件 → 检查前置条件 → 触发动作」。 |

表达业务机制时保留业务语义，去掉编程语言的语法细节。不直接搬用程序语句，不用语言级的类型声明、解析调用、数据结构 API、遍历下标或指针表达机制。仅约束本次演进的实现选择、被否决的方案和代码组织说明写进[设计文档](element:design-document) `design.md`。

### Section: 正文中的标识

无论使用哪种形式，引用语义对象时都用它的稳定 identity。复用其他 Element 的语义时按[正文引用](element:model-structure)书写。Agent 把点分标识符作为 identity 查询，不按点分段猜测固定层级。

### Section: 正文的保留与校验

正文保留原文。Markdown 注释块中的 Section 标题不产生标识，无须解释块内的 HTML 标签。

就正文的形式而言，只有完全为空才无效。只含空白或 HTML 注释算空；段落、列表、表格、代码围栏、非注释的原始 HTML 块和小标题等其余内容都算正文，不要求出现规范关键词。CLI 不因缺少某种结构、子标题或表达形式而判定 Section 无效。伪代码、决策表、公式等供读者与 Agent 理解规范，CLI 不解析或校验这些形式自身的语法。

### Section: Key Examples

#### 子标题不是独立的修改目标

标题为 `Business Logic` 的 Section 中有“超时处理”子标题。只改超时处理时，Semantic Delta 仍以 `Business Logic` 定位这个 Section，不能以“超时处理”单独定位。
