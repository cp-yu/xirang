---
operation: MODIFIED
entity: element-declaration
identity: arch-outline
kind: capability
parent: deterministic-operations
definition: Arch Outline 是按层级呈现 current Semantic Model 的确定性总览能力。它以 Element 的 identity 与 Definition 说明项目由什么组成，使 Agent 能了解整体、选择相关分支并逐层展开；它不返回 Element Contracts、实现证据或 Agent 判断，也不维护跨调用状态。
---

## MODIFIED Sections

### Section: Scope and Non-goals

Arch Outline SHALL 只读呈现 current Semantic Model 的层级与 Definition，供理解整体、选择分支与恢复认知。它不返回 Contracts 或 Sections，不读取活动 Change、实现代码或 Git 证据。

### Section: Business Logic

`xirang arch outline [identity]` SHALL 从起点按层级先序显示各 Element 的 identity 与完整 Definition。省略 identity 时起点为 Project Root；指定时以该 Element 为起点，格式与深度规则相同。起点的 depth 为 0。

**显示范围。** 默认显示到有效的 architecture.outline.definitionDepth，其默认值为 2，即包括起点在内的三层。`--depth <n>` 只覆盖本次调用，不改项目配置。`--all` 显示起点及其全部后代，不能与 `--depth` 同时使用。范围以外的 Element 不显示；有后代被隐藏的 Element 标明隐藏的后代总数，使调用方知道可以继续展开。显示的 Definition 不摘要或截断。

**显式选择。** `--relationships` 返回全部持久 Relationships，保持 canonical source、kind 与 target。`--metamodel` 返回完整 Element Kind 与 Relationship Kind 声明，并给出所显示 Element 的 kind。两者的内容不随显示范围裁剪。

**结果。** JSON 的 `data` 为 `{selection, elements, relationships?, metamodel?, counts}`：

- `selection` 为 `{root, depth, shown, total, relationships, metamodel}`：起点 identity、实际显示的最大深度、显示的 Element 数、起点及其全部后代的总数，以及是否选择 Relationships 与 Metamodel。
- `elements` 按层级先序排列，每项含 `identity`、`parent`、`depth`、`definition` 与 `hiddenDescendants`；选择 Metamodel 时另含 `kind`。不含 `children`，子元素由 `parent` 与先序位置确定。
- `relationships` 每项为 `{source, kind, target}`；`metamodel` 含完整 Element Kinds 与 Relationship Kinds。
- `counts` 给出整个模型的 Element、Relationship 与各类 Kind 的数量。

文本与 markdown 首行回显 `selection`、全局 `counts` 与起点的 `parent`，并说明 `(+N)` 表示隐藏的后代数。每个 Element 以 `- <identity>` 逐层缩进呈现，有隐藏后代时在其后标明 `(+N)`，选择 Metamodel 时另标 `[<kind>]`；Definition 作为缩进块紧随节点，多行内容保持在块内，不破坏树结构。Relationships 一行一条 `source --kind--> target`；Metamodel 按 Kind 分块列出字段与正文，不内嵌 JSON。

`--format` SHALL 支持 text 与 markdown，默认为 text；JSON 只由 `--json` 请求，`--format json` 按非法取值拒绝。三种呈现从同一 canonical result 生成。模型、配置和参数不变时集合与顺序确定。每次调用重新读取当前模型和配置，不创建 cache、fingerprint、session state、report 或项目文件；Windows、macOS、Linux 的标识及排序语义一致。

### Section: Edge Cases and Exception Handling

非法 `--depth`（负数或非整数）SHALL 非零退出并说明合法值，不静默替换为默认；同时使用 `--depth` 与 `--all` 时 SHALL 拒绝并说明二者只能选一。起点不存在或只匹配派生 FQN 时按 [Arch Query](element:arch-query) 的未知 identity 规则诊断，不返回其他内容。配置字段非法时按项目配置普通读取规则告警并回退 2。已初始化且无语义内容时，未指定起点的调用 SHALL 成功返回空层级与零计数，并以 info 诊断 `MODEL_EMPTY` 给出[首建指引](element:deterministic-operations)，此时 `selection.root` 为 null，`selection.depth` 为 0；无工作区、来源不安全、不可读或内容无效时 SHALL 非零退出并报告实际错误。depth 0 是合法值，只显示起点及其隐藏的后代数。

### Section: Key Examples

#### 默认总览

模型有 128 个 Element、最深 7 层，配置采用默认深度，运行 `xirang arch outline`：只显示 depth 0、1、2 的 Element 及其 Definition，不出现更深的 identity。`collaboration-structure` 有 65 个后代未显示，该行标明 `(+65)`；没有隐藏后代的 Element 不标数量。首行给出显示数、总数与深度范围。加 `--json` 时范围相同，该 Element 的 `hiddenDescendants` 为 65。Contracts 不出现。

#### 展开分支

运行 `xirang arch outline collaboration-structure`：该 Element 的 depth 为 0，显示它及其下两层，更深处继续以 `(+N)` 标明。`selection.total` 只计该分支。

#### 深度与配置

配置值为 4 时默认显示到 depth 4；显式 `--depth 1` 时只显示 depth 0、1，后续调用的默认值不变。`--depth 0` 只显示起点。

#### 全部层级

运行 `xirang arch outline --all --relationships --metamodel --json`：返回全部 Element 的 identity、kind、parent、depth 与 Definition，`hiddenDescendants` 均为 0，并返回全部 Relationships 与 Kinds。

#### 限定层级时选择关系

默认深度下选择 `--relationships`：层级仍只显示前三层，Relationships 完整返回，包括端点未显示的关系。

#### 非法参数、空模型与读取失败

`--depth -1`、非整数深度、`--all --depth 1`、不存在的起点均失败并指出原因；`--definitions` 与 `--definition-depth` 按未知选项失败。已 setup 的空模型返回空层级；现存来源读取失败则报告错误，不返回伪造的空层级。

#### 确定性与跨平台只读

相同模型、配置、选项重复执行，在 text、markdown 与 JSON 中保持相同内容及确定顺序；Windows 与 POSIX 的定位差异不改变 identity，工作区无新文件。

#### 多段 Definition 不打断树

`change` 的 Definition 有两段时，文本与 markdown 中两段都缩进在 `change` 节点之下，第二段不顶格出现，也不被读作独立节点。
