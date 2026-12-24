---
entity: element-declaration
identity: arch-outline
kind: capability
parent: model-reading
definition: "arch outline 是 current Semantic Model 的层级总览。它把每个 Element 的 Definition 放在层级中呈现，供读者理解整体、选择要展开的分支或恢复对模型的认识。总览可以附带全局的 Relationship 和 Metamodel，不包含 Contract。"
---

## Contract

### Section: 从起点展开层级

`xirang arch outline [identity]` 从指定的 Element 开始，省略 identity 时从 Project Root 开始。起点深度为 0，向下每层加 1。指定分支与查看全局采用相同的呈现方式和深度规则：

- 默认显示到[项目配置](element:project-config)中 `architecture.outline.definitionDepth` 的有效值，缺省为 2，即包括起点在内的三层。配置值非法时按普通读取规则告警，回退到 2。
- `--depth <n>` 只覆盖本次调用。只接受非负整数；0 只显示起点，仍给出隐藏的后代数。值非法时调用失败，说明合法取值，不回退。
- `--all` 显示起点和全部后代。与 `--depth` 一起使用时调用失败，说明二者只能选一。

遵循[模型读取的只读限制](element:model-reading)。每次调用都重新读取 current Semantic Model 和配置，不创建缓存、指纹、会话状态或报告。模型、配置与参数不变时，返回的集合和顺序确定。

### Section: 呈现分支与全局规模

按层级先序列出范围内的 Element。每项给出 identity、父级、相对起点的深度、完整 Definition 和未显示的后代总数。由父级与先序位置判定子级，不另列子级清单。不列范围外的节点，也不返回 Contract 或 Section。

结果说明起点、实际显示的最大深度、显示数、起点连同全部后代的总数，以及是否选择了 Relationship 和 Metamodel。另给出整个模型的 Element、Relationship 和两类 Kind 各自的总数。

- `--relationships` 列出全部持久化的 Relationship，保留每条的来源、Kind 和目标。
- `--metamodel` 列出全部 Element Kind 与 Relationship Kind 的完整声明，并标明每个显示的 Element 的 Kind。

这两项附加内容不按分支或深度裁剪。

### Section: 选择呈现方式

`--format` 接受 `text` 和 `markdown`，默认 `text`。JSON 只用 `--json` 请求，`--format json` 按非法值拒绝。三种方式呈现相同的内容与顺序。

文本和 Markdown 开头给出显示范围、全局计数和起点的父级，说明 `(+N)` 表示隐藏的后代数。逐层缩进显示 Element，只有隐藏了后代才标数量。选择 Metamodel 时在节点旁标明 Kind。多行 Definition 完整保留在所属节点的缩进块内。Relationship 逐条显示方向，Metamodel 分 Kind 列出字段与正文，不嵌入 JSON。

### Section: 空层级与读取失败

按[模型读取](element:model-reading)区分有效的空模型与读取失败。已初始化的空模型未指定起点时，成功返回空层级，各计数为 0，起点为 `null`，深度为 0，并以 `info` 级诊断 `MODEL_EMPTY` 提示如何继续。

指定的起点不存在时，按 [arch query](element:arch-query) 的未知 identity 规则诊断，不返回其他内容。没有工作区、来源不安全、不可读或无效时，调用失败，报告实际错误。

### Section: Key Examples

#### 分支规模不同于全局规模

模型有 128 个 Element，最深 7 层。按默认深度 2 查看总览，只显示深度 0、1、2 的节点和 Definition。某分支还有 65 个后代未显示，文本标 `(+65)`，JSON 中该节点的 `hiddenDescendants` 为 65。

指定该分支的 identity 再查，分支起点深度为 0，又能看到它下面两层。分支总数只计它和全部后代，全局 Element 数仍是 128。

#### 临时缩小范围

配置深度为 4。加 `--depth 1` 只显示起点和直接子级；下一次省略 `--depth`，又显示到深度 4。加 `--depth 0` 时只显示起点。

#### 关系的端点在显示范围外

按默认深度 2 加 `--relationships`，层级仍只显示前三层，端点不在这三层中的关系也完整列出。改用 `--all --relationships --metamodel --json` 查看全局时，所有 Element 的隐藏后代数都是 0，每个 Element 都有 Kind，并列出全部 Relationship 和两类 Kind。

#### 多段 Definition

`change` 的 Definition 有两段。文本与 Markdown 都把第二段缩进在 `change` 之下，不把它显示成另一个节点。
