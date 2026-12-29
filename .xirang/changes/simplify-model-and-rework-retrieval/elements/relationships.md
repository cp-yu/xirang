---
identity: relationships
operation: MODIFIED
definition: Relationship 是 Element 之间显式、有方向的语义关系，表达父子层级无法表达的协作、依赖或约束。Relationship Kind 是项目为同类关系定义的词汇，每条 Relationship 指明哪些 Element 以这种方式关联。
---

## MODIFIED Sections

### Section: 以方向、端点和 Kind 确定关系

每条 Relationship 的 identity 由 `source`、`kind`、`target` 共同确定，方向从 `source` 指向 `target`。在完整模型中，实例只写两个端点的 Element 标识，`kind` 取所在文件声明的 Relationship Kind 的 identity。实例不附加描述、备注或其他字段。父子层级已经表达的精化不另写为关系。

同一方向的两个端点可以有不同 Kind 的关系。三项中任一项改变，都表示移除原关系并新增另一条关系；[Semantic Delta](element:semantic-delta) 没有对单条 Relationship 的 `MODIFIED`。

### Section: 关系词汇由项目声明

息壤不为项目预设 Relationship Kind。项目在 `relationships/` 中用一份 YAML 文件声明一个 Kind，在顶层写 `identity` 和非空的 `definition`。定义说明关系含义、`source` 和 `target` 的角色以及适用于全部实例的共同约束。具体条件由有关 Element 的 Contract 说明。CLI 检查定义存在且非空，作者与审查者判断含义是否准确充分。

完整模型的同一文件用 `relationships` 列表给出全部实例。尚无实例时写 `relationships: []`。一个文件不混放多种 Kind，同一 Kind 不分散到多个文件。删除最后一条实例不删除声明。读取声明与[查询实例](element:direct-connections)彼此独立。

### Section: 校验整张关系图

按[完整模型的校验要求](element:model-structure)检查全部关系。

- 每条关系的 Kind 都要有声明，两个端点都要能解析到 Element。CLI 不按分类、标签、层级或文件位置限制端点资格。项目对关系使用的语义约束写在相应 Contract 或关系定义中，由作者与审查者判断。
- `source`、`kind`、`target` 三项完全相同的关系重复，校验失败。
- 项目声明了 `precedes` 时，全部可解析的 `precedes` 关系必须构成有向无环图。有环时（包括自环）报 `RELATIONSHIP_PRECEDES_CYCLE`，沿环路依次列出各 Element 的标识。该顺序检查不扩展到其他 Kind。

### Section: Key Examples

#### 两种行为指向同一份信息

项目定义了 `produces` 和 `consumes`，生产者产生一份信息，消费者使用它。二者以不同的关系指向同一信息 Element，都能通过校验。

#### 同一对端点有两种关系

A `invokes` B，也可以 A `consumes` B。再写一条 A `consumes` B 则因重复而失败。另建文件再次声明 `consumes` 也会失败。

#### 共同含义与具体条件

`explore` 以 `invokes` 指向 `experimenter`。定义说明起点在适用条件下调用终点完成工作，不能据此推断每次 Explore 都必须委派实验。
