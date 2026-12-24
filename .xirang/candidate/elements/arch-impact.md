---
entity: element-declaration
identity: arch-impact
kind: capability
parent: model-reading
definition: "arch impact 是在 current Semantic Model 中查找指定 Element 周围影响范围的能力。它分别呈现层级中的精化、一定跳数内的 Relationship 和直接引用这些 Element 的位置，为 Agent 分析影响提供依据。哪些内容需要修改或验证，取决于具体改动。"
---

## Contract

### Section: 选择分析范围

`xirang arch impact <elementIds...>` 接受一个或多个稳定 identity，把指定的 Element 称为 `focus Elements`。去重并按稳定 identity 排序后，一次分析全部指定的 Element。任一 identity 未知时，调用失败，指出该项并提示先用 [arch search](element:arch-search) 检索，不把输入当作自然语言猜测。

命令遵循[模型读取的只读限制](element:model-reading)，不读取任何 Change，不依赖上次的查询，不提供文件、符号、导入或调用信息。无论成败都不创建报告、缓存或会话状态。

`--depth` 默认为 2，同时限定 Relationship 的跳数和后代的层数。结果给出实际采用的两个范围，并注明祖先始终全部列出。深度为 0 时不展开关系或后代。

### Section: 分开呈现三类邻接

结果保留全部 focus Elements 的 identity，按下列三类分别列出邻接，每一类都说明自己的范围。集合按稳定标识确定性排序，祖先和路径按各自的先后次序呈现。文本开头明确说明：邻接不表示必须修改或必须验证。

- **层级。** 每个 focus Element 单列一项，只给出它的 identity、从父级到唯一 Project Root 的完整祖先标识链，以及限定层数内每个后代的 identity 和层数。层级不占用关系跳数，也不进入关系路径。
- **关系。** 从所有 focus Elements 出发，沿入向和出向双向展开，采用当前 Metamodel 声明的全部 Relationship Kind，包括新增的 Kind。遇环在深度范围内终止并去重。对关系邻居只列稳定 identity 和跳数，另给出范围内的关系总数及按 Kind 的分布。没有相关关系时查询成功，邻居为空、关系数为 0，保留起点和层级信息。
- **直接引用。** 对每个 focus Element，按[正文引用](element:model-structure)查出直接引用方，按引用方 identity 归组。列出被引用的 identity、引用方 identity 和位置，区分 Definition 与具体的 Section 标题。示例归入所在 Section。同一目标、引用方和位置只列一次，不计出现次数，不追查间接引用。引用不受 `--depth` 或 `--paths` 影响，不进入关系路径，也不持久化反向索引。

文本和 JSON 都说明关系的计数范围：全部 focus Elements 和限定跳数内可达的关系邻居构成一个集合。来源和目标都在这个集合内的 Relationship 全部计入，包括邻居之间的关系。只因层级相邻而列出的祖先或后代不加入集合。计数与 `--paths` 展开的完整子图一致，不因是否请求路径而改变。

任何呈现都不附带完整 Element、Definition、Contract、Section 正文或契约统计。判断需要完整语义时，按 identity 用 [arch query](element:arch-query) 读取。

### Section: 展开关系子图和最短路径

只有显式选择 `--paths` 时，才在关系部分增加以下两项：

- 限定跳数内的完整关系子图。每条 Relationship 都保留模型中原有的来源、Kind 与目标，包括没有出现在所选路径上的关系。
- 在所选范围内，从每个 focus Element 到每个关系邻居的一条最短路径。存在等长最短路径时，按每一步的来源、Kind、目标依次作字典序比较，取最小的一条。

每一步保留关系原方向，另标明相对遍历方向。文本中的箭头始终表示真实关系方向。顺向遍历写作 `source --kind--> target`，沿入向关系反向遍历写作 `target <--kind-- source`。

### Section: Key Examples

#### 深度只限制两种展开

起点有多层祖先和后代。指定 `--depth 1`，关系只展开一跳，后代只列直接子级，层数为 1；祖先仍从父级一直列到 Project Root。只有父子关系的子级不因此出现在关系邻居或路径中。

#### 邻居之间的关系也计入总数

模型中只有 A → B、A → C、B → C 三条关系。从 A 展开一跳，B 和 C 都是关系邻居，关系总数为 3。加 `--paths` 时，到 B 和 C 的最短路径都不经过 B → C，完整子图仍列出它。

#### 深度为零仍有引用方

A 在 Definition 和 `Business Logic` 中引用 D，B 在多个示例中引用 D，C 在 `Exception Handling` 中引用 D，E 只引用 B。运行 `xirang arch impact D --depth 0`，列出 A 的两个位置、B 的 `Key Examples` 一次、C 的 `Exception Handling` 一次，不列 E。

#### 三类邻接分开，入向关系逆向遍历

起点 D 有 5 个祖先、20 个直接子级和 28 个关系邻居，其中有一条 `agent --invokes--> D`。默认结果把祖先和后代列在层级中，28 个关系邻居列在关系中，只有显式引用 D 的 Element 及位置列在直接引用中。加 `--paths` 时，从 D 走到 `agent` 的一步写作 `D <--invokes-- agent`。
