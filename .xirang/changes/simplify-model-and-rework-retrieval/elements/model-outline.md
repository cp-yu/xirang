---
identity: model-outline
operation: ADDED
parent: model-reading
definition: 模型总览是从 Project Root 或指定 Element 浏览模型层级的入口。它用祖先标识链定位分支，用完整的 Definition 和可继续展开的范围帮助读者选择后续阅读内容。
---

## ADDED Sections

### Section: 从起点展开层级

`xirang model show-outline [identity]` 按[统一的来源选择](element:model-reading)从指定 Element 开始，省略标识时从 Project Root 开始。起点的相对深度为 0。按从根到起点的顺序给出包括两端的完整 identity 链。链中的祖先不占用展开深度，不计入分支数量，不附祖先的 Definition 或 Contract。

默认向下展开到[项目配置](element:project-config) `model.outline.depth` 的有效深度，默认值为 2。`--depth <n>` 接受非负整数，只覆盖本次调用，0 只显示起点。`--all-descendants` 展开全部后代，与 `--depth` 互斥。参数非法时说明合法取值或互斥要求，调用失败，不回退到默认值。

### Section: 呈现分支与全局规模

按层级先序给出显示范围内每个 Element 的 identity、直接父级、相对深度、完整 Definition 及未显示的后代总数。子级由父级标识与先序位置确定，不另列子级清单。文本和 Markdown 只在有隐藏后代时标出数量。结果说明来源、起点、实际显示的最大深度、显示数、起点连同全部后代的总数，以及整个模型的 Element、Relationship 和 Relationship Kind 各自的总数。

以 Project Root 为实际起点时，直接给出根 Contract 的全部 Section，按原顺序保留标题和正文，与层级分开呈现。其他起点不附根 Contract。总览不附其他 Contract、标签、备注、关系或关系声明详情。需要时独立[查询连接及其含义](element:direct-connections)。

`--format` 接受 `text`（默认）和 `markdown`。JSON 用 `--json` 请求，拒绝 `--format json`。各形式的内容和顺序相同。文本和 Markdown 开头说明来源、范围、祖先链、全局计数及隐藏后代的标记，多行 Definition 留在所属节点下，Contract 中的标题和列表不作为节点。

已初始化的空模型未指定起点时，成功返回空层级，计数和深度为 0，标明没有起点，按[空模型规则](element:model-reading)给出 `info` 级的 `MODEL_EMPTY` 提示。

### Section: Key Examples

#### 由起点而不是命令写法决定是否带上根正文

息壤的 Project Root 是 `project.root`，有 Contract。`xirang model show-outline`、`xirang model show-outline --depth 0`、`xirang model show-outline --all-descendants` 和 `xirang model show-outline project.root` 均给出相同的完整根 Contract。`xirang model show-outline model-reading` 和 `xirang model show-outline apply` 都不附它。查看 `reviewer` 的位置链为 `project.root > change > change-lifecycle > apply > review > reviewer`；查看 `apply` 则止于 `apply`。

#### 活动 Change 更换了 Project Root

活动 Change `move` 移除旧根 `a`，改用有 Contract 的 `b` 为唯一的新根。Expected Semantic Model 有效时，`xirang model show-outline --change move --depth 0` 显示 `b` 和它的 Contract，指明来源是 `move`。指定 `a` 并选择 `move` 报未知起点。省略 `--change` 时仍从 `a` 开始。若 `move` 留下两个根，选择它时调用失败，不显示任一棵树。

#### 分支规模不同于全局规模

模型有 128 个 Element，最深 7 层。按默认深度 2 查看总览，层级只显示深度 0、1、2 的节点和 Definition。某分支还有 65 个后代未显示，文本和 JSON 都在该节点标明隐藏了 65 个后代。

指定该分支的 identity 再查，分支起点深度为 0，又能看到它下面两层。分支总数只计它和全部后代，全局 Element 数仍是 128。

#### 临时缩小范围

配置深度为 4。加 `--depth 1` 只显示起点和直接子级；下一次省略 `--depth`，又显示到深度 4。加 `--depth 0` 时只显示起点。

#### 多段 Definition

`change` 的 Definition 有两段。文本与 Markdown 都把第二段放在 `change` 之下，不把它显示成另一个节点。
