---
entity: element-declaration
identity: element-declaration
kind: element
parent: hierarchical-elements
definition: "Element Declaration 是对一个 Element 的标识、Kind、层级位置和概念内涵的完整声明。它让读者无需展开 Contract 就能辨认这个概念、理解对它的引用，并判断是否需要继续阅读这一分支。Element 在本层承担的规范义务属于 Element Contract。"
---

## Contract

### Section: 声明 Element 及其层级位置

CLI 从 Element 的 Markdown 文件开头的 frontmatter 读取 Declaration。`entity: element-declaration` 表明这是一份 Element Declaration。完整声明还包括：

| 字段 | 含义 |
|---|---|
| `identity` | 这个 Element 的[稳定标识](element:model-structure)。 |
| `kind` | [Metamodel](element:metamodel) 已声明的 Element Kind 的标识。 |
| `parent` | 非根 Element 取直接父级的标识，Project Root（[根 Kind](element:metamodel) 的实例）取 `null`。新增 Project Root 时可省略，与显式写 `parent: null` 等价。 |
| `definition` | 作者写出的完整、非空的 Definition。 |

### Section: 概念与名称保持一致

Element 的名称只由 identity 和 Definition 表达。identity 直接说出概念本身，使读者只看名称就能判断它是什么。同一概念仅改变 Kind、Definition 或层级位置时，identity 保持不变。概念已经改变、原名称不再符合时，在同一次修订中改名，并同步更新引用和 [Relationships](element:relationships)。

### Section: Definition 表达什么

Definition 第一句用项目正文语言写明概念的名称和它是什么。在本层说明本质属性、独立存在的理由和边界。读者只读 Definition 就能理解其他地方对这一概念的引用，并判断其下的分支是否与自己的问题有关。只在界定概念所必需时说明例外、特殊情形及与父级、子级、同级的区别。

Definition 描述稳定的概念，不机械拼接相邻 Element 的定义。规范义务、示例和验收条件不写在这里，也不写实现路径、代码结构、Change 的动机或历史。规范性承诺由 [Element Contract](element:element-contract) 表达。

### Section: 保存和读取完整定义

作者的概念表述只以完整的 `definition` 保存，不另存节选。查询 Declaration 时返回完整的 Definition，读者无须从 Contract 或实现反推概念的内涵和边界。

`title` 按[用户元数据](element:model-structure)处理。`summary` 则是 CLI 明确拒绝的字段：在 current Semantic Model、Candidate 或 active Change 的 Declaration 中遇到它，加载失败，不忽略、代用或自动改写。移除 Declaration 的 Entry 中出现 `summary` 时，指出应删去这个多余的字段；其他情形指出应改用 `definition`。

### Section: Key Examples

#### 概念改变后改名

`invoice-export` 表达的能力从导出发票变成导出各类单据。修订时将 identity 改为 `document-export`，引用与 Relationships 同步更新。若只是把导出发票移到新的父级，仍用 `invoice-export`。

#### 声明里还有另一个名称

current Semantic Model 的 Element 文件在 frontmatter 中写有 `title: 旧名称`，其余内容有效。读取、校验和查询都成功，不产生诊断，语义输出不含 `title`，文件内容不变。
