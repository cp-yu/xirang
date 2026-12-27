---
entity: element-declaration
identity: arch-outline
kind: capability
parent: model-reading
definition: 模型总览是 `xirang arch outline` 对 current Semantic Model 或指定 Change 的 Expected Semantic Model 的层级呈现。读者从层级中的 Definition 了解项目组成，选择要展开的分支。以 Project Root 为起点时，总览也提供它的完整 Contract。
---

## Contract

### Section: 从起点展开层级

`xirang arch outline [identity]` 默认只读 current Semantic Model。指定 `--change <name>` 时，读取该活动 Change 的完整、有效的 [Expected Semantic Model](element:expected-semantic-model)。起点、层级、正文、计数和附加内容都取自同一份所选模型，未改动的内容也在内。

从所选模型中的指定 Element 开始，省略 identity 时从 Project Root 开始。起点深度为 0，向下每层加 1。指定分支与查看全局采用相同的呈现方式和深度规则：

- 默认显示到[项目配置](element:project-config)中 `architecture.outline.definitionDepth` 的有效值，默认值和非法值的处理也按该处的规定。
- `--depth <n>` 只覆盖本次调用。只接受非负整数；0 只显示起点，仍给出隐藏的后代数。值非法时调用失败，说明合法取值，不回退。
- `--all` 显示起点和全部后代。与 `--depth` 一起使用时调用失败，说明二者只能选一。

遵循[模型读取的只读限制](element:model-reading)。每次调用都重新取得所选模型和配置，不创建缓存、指纹、会话状态或报告。模型、配置与参数不变时，返回的集合和顺序确定。

### Section: 呈现分支与全局规模

按层级先序列出范围内的 Element。每项给出 identity、父级、相对起点的深度、完整 Definition 和未显示的后代总数。由父级与先序位置判定子级，不另列子级清单。不列范围外的节点。

实际起点是 [Project Root](element:hierarchical-elements) 且有 Contract 时，直接给出它的全部 Section，按原顺序保留标题和完整正文。不因起点由用户指定或深度为 0 而省略。起点不是 Project Root 时不附根 Contract。任何总览都不展示其他 Element 的 Contract。

结果标明模型来源，选择预期内容时给出 Change 名。说明起点、实际显示的最大深度、显示数、起点连同全部后代的总数，以及是否选择了 Relationship 和 Metamodel。另给出整个模型的 Element、Relationship 和两类 Kind 各自的总数。

- `--relationships` 列出所选模型的全部 Relationship，保留每条的来源、Kind 和目标。
- `--metamodel` 列出全部 Element Kind 与 Relationship Kind 的完整声明，并标明每个显示的 Element 的 Kind。

这两项可独立选择或一起使用，均不按分支或深度裁剪。不选 `--metamodel` 时不标明节点的 Kind，Project Root 也不例外。

### Section: 选择呈现方式

`--format` 接受 `text` 和 `markdown`，默认 `text`。JSON 只用 `--json` 请求，`--format json` 按非法值拒绝。三种方式呈现相同的内容与顺序。

文本和 Markdown 开头给出模型来源、显示范围、全局计数和起点的父级，并说明怎样标示隐藏的后代数。Element 按层级呈现，只有隐藏了后代才标数量。选择 Metamodel 时在节点旁标明 Kind。多行 Definition 完整保留在所属节点之下。Project Root 的 Contract 与层级分开呈现，正文中的列表和标题不作为节点。Relationship 逐条显示方向，Metamodel 分 Kind 列出字段与正文，不嵌入 JSON。

### Section: 空层级与读取失败

按[模型读取](element:model-reading)区分有效的空模型与读取失败。已初始化的空模型未指定起点时，成功返回空层级，各计数和深度均为 0，标明没有起点，并以 `info` 级诊断 `MODEL_EMPTY` 提示如何继续。

指定的起点在所选模型中不存在时，按[指定 Element 查询](element:arch-query)的未知 identity 规则诊断，不返回其他内容。没有工作区、来源不安全、不可读或无效时，调用失败，报告实际错误。指定的 Change 不存在、已归档或不能形成有效的 Expected Semantic Model 时同样失败，不展示局部树，也不回退到 current Semantic Model。

### Section: Key Examples

#### 由起点而不是命令写法决定是否带上根正文

息壤的 Project Root 是 `project.root`，有 Contract。`xirang arch outline`、`xirang arch outline --depth 0`、`xirang arch outline --all` 和 `xirang arch outline project.root` 均给出相同的完整根 Contract。`xirang arch outline model-reading` 和 `xirang arch outline apply` 都不附它。另一项目的 Project Root 叫 `system`，它的 Kind 允许没有 Contract，实际也没有，查看总览时仍能看到 `system` 的 Definition，不虚构正文。

#### 活动 Change 更换了 Project Root

活动 Change `move` 移除旧根 `a`，改用有 Contract 的 `b` 为唯一的新根。Expected Semantic Model 有效时，`xirang arch outline --change move --depth 0` 显示 `b` 和它的 Contract，指明来源是 `move`。指定 `a` 并选择 `move` 报未知起点。省略 `--change` 时仍从 `a` 开始。若 `move` 留下两个根，选择它时调用失败，不显示任一棵树。

#### 分支规模不同于全局规模

模型有 128 个 Element，最深 7 层。按默认深度 2 查看总览，层级只显示深度 0、1、2 的节点和 Definition。某分支还有 65 个后代未显示，文本和 JSON 都在该节点标明隐藏了 65 个后代。

指定该分支的 identity 再查，分支起点深度为 0，又能看到它下面两层。分支总数只计它和全部后代，全局 Element 数仍是 128。

#### 临时缩小范围

配置深度为 4。加 `--depth 1` 只显示起点和直接子级；下一次省略 `--depth`，又显示到深度 4。加 `--depth 0` 时只显示起点。

#### 关系的端点在显示范围外

按默认深度 2 加 `--relationships`，层级仍只显示前三层，端点不在这三层中的关系也完整列出。改用 `--all --relationships --metamodel --json` 查看全局时，所有 Element 的隐藏后代数都是 0，每个 Element 都有 Kind，并列出全部 Relationship 和两类 Kind。

#### 多段 Definition

`change` 的 Definition 有两段。文本与 Markdown 都把第二段放在 `change` 之下，不把它显示成另一个节点。
