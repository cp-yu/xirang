---
identity: element-declaration
operation: MODIFIED
definition: Element Declaration 是对一个 Element 的标识、层级位置和概念内涵的完整声明，也可包含辅助发现与理解的标签和备注。它让读者无需展开 Contract 就能辨认这个概念、理解对它的引用，并判断是否需要继续阅读这一分支。Element 在本层承担的规范义务属于 Element Contract。
---

## MODIFIED Sections

### Section: 声明 Element 及其层级位置

CLI 从 Element 的 Markdown 文件开头的 frontmatter 读取 Declaration。

| 字段 | 含义 |
|---|---|
| `identity` | 这个 Element 的[稳定标识](element:model-structure)。 |
| `parent` | 直接父级的标识，Project Root 取 `null`。新增 Project Root 时可省略，与显式写 `parent: null` 等价。 |
| `definition` | 作者写出的完整、非空的 Definition。 |
| `tags` | 可选的自由标签集合。 |
| `note` | 可选的自由文本，允许多行。 |

标签用 YAML 列表表达，可以为空。每个标签是非空字符串，无须预先声明。比较完整值时不区分大小写，不允许重复；顺序和大小写变化不构成模型改变。保存和展示保留原写法。

标签和备注辅助分类、发现和理解，不是规范，不决定职责、行为、层级、Contract 或关系端点资格，不能替代 Definition 或 Contract。框架负责读取、检索、在重写时保留、通过 [Semantic Delta](element:semantic-delta) 修改或删除它们。

### Section: 概念与名称保持一致

Element 的名称只由 identity 和 Definition 表达。identity 直接说出概念本身，使读者只看名称就能判断它是什么。同一概念仅改变 Definition、辅助信息或层级位置时，identity 保持不变。概念已经改变、原名称不再符合时，在同一次修订中改名，并同步更新引用和 [Relationship](element:relationships)。

### Section: Key Examples

#### 概念改变后改名

`invoice-export` 表达的能力从导出发票变成导出各类单据。修订时将 identity 改为 `document-export`，引用与 Relationship 同步更新。若只是把导出发票移到新的父级，仍用 `invoice-export`。

#### 声明里还有另一个名称

current Semantic Model 的 Element 文件在 frontmatter 中写有 `title: 旧名称`，其余内容有效。读取、校验和查询都成功，不产生诊断，语义输出不含 `title`，文件内容不变。

#### 标签的比较和保存

`tags: [CLI, 查询]` 与 `[查询, cli]` 表达相同的集合。`[CLI, cli]` 重复，`[CLI, ""]` 和 `[""]` 含空字符串，均被拒绝。省略字段和写 `tags: []` 都合法，按标签检索时均不命中，但两份声明不同。只增加标签改变模型内容，不改变项目行为要求。
