---
entity: element-declaration
identity: metamodel
kind: element
parent: model-structure
definition: "Metamodel 是项目为 Semantic Model 定义的可扩展语义记法。它声明 Element Kind 与 Relationship Kind，集中表达同一 Kind 的实例共享的语义，以及契约、层级和关系端点的约束。具体的 Element 及其相互关系属于使用这些记法的模型内容。"
---

## Contract

### Section: Kind 与实例共享的语义

Metamodel 以[稳定标识](element:model-structure)声明两类 Kind。Element Kind 表达项目中一类 Element 的含义；Relationship Kind 定义 Element 之间的协作、依赖或约束，与 [Relationship](element:relationships) 的方向共同确定其含义。

Kind 的正文可以规定适用于其全部实例的共享语义。跨模型状态，identity 相同表示同一个 Kind，共享语义可以变化。identity 改变则是旧 Kind 和新 Kind，不是同一个 Kind 改名。

每个 Element 和 Relationship 都要引用已声明的相应 Kind，并满足其约束。Kind 变化时，按新的约束联合校验它和变更后模型中所有使用它的 Declaration 或 Relationship。

### Section: Kind 的声明与约束

Kind 在 Markdown 文件的 frontmatter 中声明。`entity` 表明是哪一类 Kind，其余字段如下：

| Kind | 必需字段 | 可选字段 |
|---|---|---|
| Element Kind | `identity`、`contract` | `root`、`parents`、`children` |
| Relationship Kind | `identity` | `sourceKinds`、`targetKinds` |

- `contract: required` 要求每个实例有 [Element Contract](element:element-contract)，`contract: optional` 允许省略。已有的 Contract 一律按通用的 [Section](element:section) 结构校验，不按业务标题选择检查规则。
- `root: true` 标记根 Kind。Project Root 的 Kind 必须有这个标记。根 Kind 的实例不能有父级，其 [Declaration](element:element-declaration) 中的 `parent` 为 `null`。
- `parents` 与 `children` 分别约束允许的父级与子级的 Kind。Kind 本身不限定深度。没有显式约束时，父级的 Kind 不限制子级的 Kind。声明了约束时，父子组合须满足双方各自声明的限制。
- `sourceKinds` 与 `targetKinds` 分别约束 Relationship 的起点与终点的 Element Kind，校验时按声明执行。

其他字段按[用户元数据](element:model-structure)处理。Element Kind 的 `contractFormat` 不决定 Contract 的格式，不触发专门的校验，也不进入语义投影。

### Section: 为 Element 选择 Kind

依据概念与共享语义选择 Element Kind。在 [Semantic Model Build](element:semantic-model-build) 中编写 Declaration 时，把 Kind 视为项目定义的语义标签，优先选用能准确表达该 Element 的最具体的已有 Kind。没有合适的 Kind 时，在 Metamodel 中新增或细化 Kind，不为通过校验而改用语义不符的宽泛 Kind。

[层级](element:hierarchical-elements)表达抽象与精化。Build 不按 Kind 预设层次或父子组合清单，但同样遵守项目在 Metamodel 中显式声明的父子约束。完整的 [Declaration](element:element-declaration) 包含 `parent`。哪些 Element 是某个 Element 的子级，由各自的 `parent` 推得，不从 Kind 推断。
