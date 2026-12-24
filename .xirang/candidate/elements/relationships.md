---
entity: element-declaration
identity: relationships
kind: element
parent: model-structure
definition: "Relationships 是 Element 之间显式、有方向、以 Kind 区分的语义关系。它们表达父子层级无法表达的协作、依赖或约束。Relationship Kind 给出同类关系的共同含义，每条 Relationship 指明哪些 Element 以这种方式关联。"
---

## Contract

### Section: 以方向、端点和 Kind 确定关系

两个 Element 之间有层级无法表达、需要明确写出的协作、依赖或约束时，用 Relationship 连接它们。每条 Relationship 只含三个字段，共同确定其方向、含义和 identity：

| 字段 | 引用的标识 |
|---|---|
| `source` | 起点 Element 的 identity |
| `kind` | [Metamodel](element:metamodel) 声明的 Relationship Kind 的 identity |
| `target` | 终点 Element 的 identity |

同一方向的两个端点可以有不同 Kind 的关系。不在关系上附加描述、备注或其他字段。三项中任一项改变，都表示移除原关系并新增另一条关系；[Semantic Delta](element:semantic-delta) 没有对单条 Relationship 的 `MODIFIED`。

关系文件只包含 `relationships` 列表。文件名、路径和分组方式不参与标识或语义。同一批关系换到其他文件或按 Kind 重新分组，[模型比较](element:model-structure)不报告语义变化。

### Section: 关系词汇由项目声明

项目在 Metamodel 中声明可用的 Relationship Kind。适用于同一 Kind 全部实例的共享语义写在该 Kind 的正文中。息壤不提供默认的 Relationship Kind。校验、查询和写作指导都从当前 Metamodel 取得同一套标识、方向、含义、端点限制和合法示例。

[父子层级](element:hierarchical-elements)已经表达的语义不重复写成 Relationship。查询中的 `belongs_to`、`refines` 与 `abstracts` 由层级推得。

关系写作指导列出项目声明的全部 Relationship Kind，给出的端点规则与校验一致。指导增删关系的 skill 从当前 Metamodel 读取可用的 Relationship Kind 及其共享语义，并说明怎样避免重复表达层级。

生成并纳入版本管理的参考指导与当前 Metamodel 的投影不一致时，一致性检查失败，指出相应的生成文件。

### Section: 校验整张关系图

对 current Semantic Model 和 [Expected Semantic Model](element:expected-semantic-model) 采用相同的规则，检查全部关系的端点和 Kind、悬空引用、自环、重复与环路。

- 两个端点都要能解析到相应的 Element，缺少任一端点均报错。起点和终点分别遵守 `sourceKinds` 和 `targetKinds` 的显式限制，未声明限制的一端默认开放。违反限制时，错误指出相应的关系和端点的 Kind。
- `source`、`kind`、`target` 三项完全相同的关系重复，校验失败。
- 全部 `precedes` 关系须构成有向无环图，端点可以是该关系允许的任何 Kind。项目声明了 `precedes` 这个 Relationship Kind 时，对两个端点都能解析且符合端点限制的全部 `precedes` 关系一起检查环路：无环时通过这项检查；有环时（包括自环）报错，沿环路依次列出各 Element 的稳定标识。

### Section: Key Examples

#### 两种行为指向同一份信息

项目声明了 `produces` 和 `consumes`，信息 Element 满足两者的终点约束，生产者和消费者分别满足起点约束。生产者 `produces` 这份信息，消费者 `consumes` 它，两条关系都通过校验。信息 Element 可以有自己的 Contract。

#### 同一对端点有两种关系

项目声明的 Kind 允许 A `invokes` B，也允许 A `consumes` B。两条关系可以同时存在。再写一条 A `consumes` B，即使写在别的文件中，也因重复而失败。
