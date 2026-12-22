---
operation: MODIFIED
entity: element-declaration
identity: element-declaration
kind: element
parent: hierarchical-elements
definition: Element Declaration 定义 Element 在 Semantic Model 中的稳定结构标识与完整概念语义；它以 identity、kind、parent 和 definition 声明该 Element 是什么、为何独立存在及其抽象边界，但不承载属于 Element Contract 的职责、保证、约束或行为。
---

## ADDED Sections

### Section: 以 Definition 承担名称

Element Declaration SHALL 只以 identity 与 Definition 说明 Element 的名称，不另设 `title` 字段。Semantic Model、Candidate 与 Semantic Delta 中残留的 `title` 按[用户元数据](element:semantic-model)处理：CLI 不读取、不报错，原文保留。

### Section: Key Examples

#### Element 改变位置

- 一个 Element 移动到新的父 Element
- Element identity 保持不变

#### 概念改变后改名

- `invoice-export` 所表达的能力已从导出发票变成导出各类单据
- 修订该 Element 时 identity 改为 `document-export`，引用与 Relationships 同步更新

#### 查询 Element

- CLI 或 Agent 查询一个 Element
- Declaration 返回完整 Definition，使其无需从 Contract 或实现反推该 Element 的概念内涵和边界

#### 读取含 title 的旧文件

- Element 文件的 frontmatter 含 `title: 旧名称`，其余内容有效
- 读取、校验和查询成功，不产生诊断，语义输出不含 `title` 字段，文件内容不变

## MODIFIED Sections

### Section: 声明稳定 Element Identity

Element Declaration SHALL 声明稳定 `identity`；同一概念仅改变 Kind、Definition 或层级位置时，identity SHALL 保持不变。identity SHALL 直接说出概念本身，使读者只看名称就能判断它是什么；概念已经改变、原名称不再符合时，在同一次修订中改名。

### Section: 声明作者表述

Element Declaration SHALL 声明作者定义的非空 `definition`。Definition SHALL 在第一句用项目正文语言写明概念的名称和它是什么，并在本层说明概念的本质属性、独立存在的理由和边界，使读者只读定义就能理解其他地方对该概念的引用，并判断其下的分支是否与自己的问题有关。仅在界定概念所必需时说明例外、特殊情形及与父、子、兄弟的区别。
