# CLI 文本与对外命名约定

本文规定息壤 CLI 的命令与选项、帮助、消息、诊断文本，以及结果的格式、JSON 字段、枚举值和错误码的写法。所有命令共同的行为要求见 Semantic Model 的 `results-and-diagnostics`，本文规定这些要求在输出中的具体写法。新增或修改 CLI 时遵循本文。用词以 [术语表](glossary.md) 为准。

这些名称没有固定的外部消费者，不符合本文的现有写法可以直接修改，不需要保留兼容。

## 命令与选项命名

名称要说明作用，让人看到名字就知道命令会做什么、选项会改变什么。

1. **形式**：命令名与选项名用小写 kebab-case。命令组名是对象（名词），子命令是动作（动词），如 `record create`、`candidate check`。Change 的常用操作例外，动作在前：`new change`、`list`、`show`、`check`。
2. **动作词一词一义**：同一个动作词在所有命令中含义相同。`check` 只读校验并报告问题，不创建、不修改；`show` 读取一个对象，`list` 列出多个对象，`status` 报告进展或状态。
3. **同名选项一词一义**：同名选项在所有命令中含义和取值类型都相同，如 `--change <name>` 总是选择一个活动 Change，`--json` 总是输出 JSON。
4. **一种效果一个选项**：两个选项产生完全相同的结果时只保留一个。例如，`arch outline` 输出 JSON 只用 `--json`，`--format` 只用于选择 `text` 或 `markdown`。
5. **不留空选项**：只有一个可用取值或等同默认行为的选项不提供。
6. **开关写法**：布尔开关用肯定形式；关闭默认开启的行为用 `--no-<x>`，如 `--no-quality`。

## 语言

CLI 的帮助、消息和诊断全部使用英文。

## 大小写

- 专名首字母大写，例如 Change、Element、Section、Candidate、Decision Record。
- 小写只用于普通名词，以及标识符和命令本身。

## 字面值引用

所有字面值一律加反引号，包括：

- 命令、选项、路径、配置键、枚举值、identity；
- Change 名、Section 标题等由用户提供的名称。

## 错误消息

- `message` 只用一句话说明出了什么问题。出错的值加反引号。句首大写，句末加句号。
- `message` 中不加前缀（如 `Error:`、`✗`），也不重复错误码。级别和错误码由各自的字段承载。
- 必要的处理建议写进 `suggestion`，不写进 `message`。是否需要提供建议，遵循 Semantic Model 的 `results-and-diagnostics`。
- 枚举值出错时，列出所有可选值。
- 操作失败统一以 `Cannot …` 开头，不使用 `Failed to`、`Could not`、`Unable to`。`Invalid`、`Unknown`、`Unsupported`、`Missing` 按含义选用。

## 结果的格式

JSON 与默认文本是同一数据的两种呈现，信息相同。校验没有发现问题，也没有必须返回的结果或另外请求的数据时，默认文本可以不输出。

### JSON 外层

JSON 模式的整个 stdout 是一个对象 `{success, data?, diagnostics?, guidance?}`，不含版本标识：

- `success`：当且仅当退出码为 0 时为 `true`。
- `data`：所请求的结果，可以是对象、数组、标量或空集合。没有结果时省略。
- `diagnostics`：没有诊断时省略。
- `guidance`：随成功结果附带的追加指导，按挂接点与来源分组，不放入 `data`。

检查类命令在 `data` 中返回结论。批量 `xirang check` 返回 `total`、`passed` 和 `failed`，其余返回 `valid`。没有 `data` 表示调用本身未能完成。

### 信息放在哪里

同一字段名在同一命令中只有一种含义。

| 信息 | 位置 |
|---|---|
| 当前或目标的状态与内容 | `data` 中按对象组织，每段正文只出现一次 |
| 变化 | `change`，只写变化了什么，只有变化的部分带 `before` |
| 导航（parent、children 等） | `hierarchy`，注明依据，如 `basis: "expected"`。它只供导航，不表示这些对象发生了变化 |
| 实际范围与截断 | `scope`，以及 `result: {total, returned, limit, truncated}` |
| 流程中的阻塞项 | `data.blockers`，每项为 `{code, message, ids?, owner}`，`owner` 由 `code` 确定 |
| 调用本身的问题，或使 `data` 不可靠的情况 | `diagnostics` |

### 对象与状态

- 对象类型为 `entity`，标识为 `identity`，需要消歧时写作 `<entity>:<identity>`。`kind` 表示所在对象的类别：在模型中为 Element Kind 或 Relationship Kind，在其他结果中可表示委派类型、来源类别等。Section 标题为 `title`，计数为 `counts`。选项、JSON、交互选项、补全和诊断中都以 `contract` 指 Element Contract。
- Relationship 写作 `{source, kind, target}`，文本写作 `source --kind--> target`，反向遍历写作 `target <--kind-- source`。不用控制字符或前缀拼接标识。
- 改动写作 `ADDED`、`MODIFIED`、`REMOVED`，选中但未改动的对象写作 `UNCHANGED`。

### 缺失与截断

- 集合字段恒在，没有内容时为空列表。
- 对象中存在但本次没有输出的内容，以 `included: false` 标明。由选项控制的整块输出，未带选项时省略。
- 截断的片段标明 `truncated` 与原长。
- 汇总待办或未完成项时，同时给出它们的 id。

### 诊断字段

每项诊断必有 `{code, level, message, scope}`：

- `code` 表示发生了什么，由诊断码注册表统一管理。无法归类的意外异常使用 `INTERNAL_ERROR`。
- `level` 表示它对本次调用的影响。同一事实在不同命令中可以有不同的 `level`。
- `scope` 为 `{kind, ref, file?, line?}`，分别为所指对象的类别、名称或路径，以及可确定的文件和行号。

以下字段按需给出：

- `affects` 列出受影响的 `data` 路径。`suggestion` 是处理建议字符串。`cause` 指向根因的诊断码，不并列堆叠由它引出的错误。`causeCode` 可保留 Agent 工具文件写入失败的底层错误码。
- `source` 区分来源，如 `current`、`delta`、`plan`、`candidate`，与 `scope.kind` 相同时省略。`location` 为 `{line, column, offset}`，行、列从 1 起，UTF-8 字节偏移从 0 起。Change 校验的 `error`、`warning`、`info` 都保留可确定的来源文件和位置。
- `entity` 指明对象类型，`identity` 指明对象标识。Relationship 用 `relationship: {source, kind, target}` 代替 `identity`。`field` 指明所涉字段。模型文件未能读入时，`omittedOwner` 只列可确定的 `entity` 和 `identity`，两者都不确定时为 `{}`。
- `expected`、`actual` 分别说明预期和实际的值、类型或约束。Quality 输入错误用 `scope.kind: "input"`，`scope.ref` 是字段路径或表示整个输入的 `$`。`candidates` 列出合法选项、消歧候选或近似匹配；未知挂接点的诊断在此列出全部有效挂接点。`default` 为未设置的配置键可用的默认值。
- `point` 是扩展声明中有问题的挂接点，`references` 列出冲突的扩展引用位置。`implementation` 是放弃 Change 时的任务进度，见 `archive`。
- `repair` 为 `{templatePath?, agentPrompt?, field?, location?}`。`repair.templatePath` 与文本 `Template: <路径>` 给出相同的模板绝对路径，以实际安装位置为准。`agentPrompt` 对应 `Agent prompt: <提示>`。同一路径和同一提示在一次调用中各出现一次。`repair.field` 是由键名和数组下标组成的路径，对应 `Field: <数组>`；`repair.location` 同上，对应 `Position: <行>:<列> (byte offset <偏移>)`。

### 默认文本

- 首行说明结果是什么，有结论时同时给出结论。标签与 JSON 字段一致。
- 多行值缩进成块，不内嵌 JSON，不出现 YAML 锚点。
- 诊断影响 `data` 时，stdout 末尾加一行 `# <N> <level>(s) affect <path> (see stderr)`。
- 追加指导以分隔行标明不属于命令结果。

### 各命令的结果结构

以下只列命令专有的格式。除另有说明外，字段从 JSON 的 `data` 起算，`?` 表示可选字段。

#### `new change`

成功时不回显 Change 名或实例标识。因 current Semantic Model 无效而无法创建时，各项错误及相应的 `Field:`、`Position:`、`Agent prompt:` 和 `Template:` 行合在一条 `MODEL_INVALID` 诊断的 `message` 中，不另列为多条诊断或 `repair` 字段。单独取得修复授权的提示在 `suggestion` 中。

#### `list`

`changes` 每项的 `name` 是活动 Change 名，`title` 没有标题时取 `name`，`lastModified` 是最后修改时间（UTC）。`valid` 表示能否编译为有效的 Expected Semantic Model。`changedObjects`、`goals`、`corrections` 及编译失败时的取值见 [CLI Reference 的 `list`](cli.md#xirang-list)。`quality` 为 `absent`（无 Quality 记录）或 `present`（存在且可读）。

`changes[].status` 与 `status` 命令的 `implementation.status` 共用以下取值。进度只计顶层项，跳过项计入总数，不计入完成数。

| 值 | 两组任务的进度 |
|---|---|
| `not-started` | 有实施目标，且两组全部待办；`status` 命令在缺少 `tasks.md` 时也用此值 |
| `in-progress` | 其余有待办的情形，包括只有 Required Corrections 待办 |
| `resolved` | 无待办，有跳过项 |
| `complete` | 无待办，无跳过项 |
| `invalid` | 清单非法或不可读。两组计数为零，待办列表为空，不表示已完成 |

`list` 另以 `no-tasks` 表示缺少 `tasks.md`，以 `no-goals` 表示明确没有实施目标且没有待办的 Required Corrections。

默认文本以 `Changes:` 开头，每行缩进两格，写 `<name>     <进度>  <YYYY-MM-DD>`，名称列对齐。`--long` 每行 `<name>: <title> [changedObjects <数量>] [<进度>]`，标题与名称相同时省略 `: <title>`，无法编译时数量写 `unavailable`。进度先写状态，再列出非空组，如 `in-progress  goals 1/3, 1 skipped, 1 pending (G3); corrections 0/2, 2 pending (R1 R2)`；为零的跳过、待办部分省略。空列表只写 `There are no active Changes.`。

#### `show` 与 `delta writeback`

普通结果的字段见 [CLI Reference 的 `show`](cli.md#xirang-show)。编译失败时没有 `data`。默认文本依次为：

```text
Change <name> — <title>  valid
counts: objects=<n> ADDED=<n> MODIFIED=<n> REMOVED=<n> parentChanges=<n>
objects (+ added, ~ modified, - removed; no bodies):
<与 expected 相同的改动索引各项>
--- proposal.md ---
<proposal.md 原文>
```

标题与名称相同时省略 ` — <title>`；空索引写 `No change entries.`。`proposal.md` 缺失时原文位置写 `(proposal.md not found)`。

`show --editor --json` 的文件分组及 `delta writeback` 的 `changed`、`ignored` 见 [Editor interface](cli.md#editor-interface)。`plans` 每项为 `{path, content}`；`sources[].entries[].entity` 取 `element-declaration`、`element-kind`、`relationship-kind`、`section` 或 `relationship`，Section 的 `identity` 为 `<Element identity>#<标题>`。仅定位的文件可有空 `entries`。写回结果另有 `change`（Change 名）和 `source`（所选源文件路径）；文本每个忽略项一行 ``Ignored <scope> `<name>`: <reason>``。

#### `check`

单项字段和批量计数见 [CLI Reference 的 `check`](cli.md#xirang-check)。`checks.delta`、`checks.target` 分别报告 Semantic Delta 和 Expected Semantic Model 的校验结果，取 `ok` 或 `failed`。`checks.tasks`、`checks.records` 还可为 `skipped`，分别表示没有任务清单、未进行绑定的 Decision Record 核对。

批量只计实际判定的对象，不列逐项回执。诊断用 `scope.kind: "change"` 和 `scope.ref` 中的 Change 名标明归属，current Semantic Model 用 `scope.kind: "model"` 和 `scope.ref: "current"`。`RECORD_STRUCTURE_MISMATCH` 用 `scope.file` 指明 Record 路径，`message` 写明对象、字段和不符之处。默认文本只报告诊断。

#### `status`

没有活动 Change 且未指定名称时，返回 `{"changes":[]}`，文本为 `No active changes.`。指定的名称不存在时报 `CHANGE_UNKNOWN`，消息以 `Change '<name>' not found.` 开头，随后列出可用的 Change；没有时提示怎样新建。单项结果中 `change` 为名称，`schema` 为生效的项目模式（`semantic-model`）。`formation.status`、`formation.applyRequires`、`quality.status` 和查询选项见 [CLI Reference 的 `status`](cli.md#xirang-status)。

- `formation.artifacts` 每项为 `{id, status, outputPath, missingDeps, outputs?, partitions?, completionMarker?}`。`id` 依次为 `proposal`、`design`、`semantic-delta`、`tasks`；`status` 为 `done`（已具备）、`ready`（依赖已齐）或 `blocked`（缺依赖）。`outputPath` 是相对 Change 目录的路径或匹配模式，`missingDeps` 列出缺少的制品 id，`outputs` 列出相对项目根目录的已有文件路径。`semantic-delta` 只在 `--files` 下带 `outputs`，另有 `partitions`（每项 `{partition, files}`，分别列出 `elements`、`metamodel`、`relationships` 的文件数）和 `completionMarker: {path, present}`（`.delta-noop` 路径及是否存在）。
- `implementation` 含 `status`、`goals`、`corrections`（见 `list`）和 `skipped`（每个跳过项的 `{id, reason}`）。
- `quality.status` 为 `present` 时，`quality.reviews` 按导入顺序列出 `{assignmentId, reviewKind, commit, scope?, goals?, subject?, references?}`，字段含义见 `quality assign`。`quality.opt` 无记录时为 `null`，未执行时为 `{disposition: "not-performed", reason}`，已有交付时为 `{disposition: "delivered", opinions}`。每项 `opinions` 含 `assignmentId`、`baseCommit`（本次优化起点）、`resultCommit`（结果提交）和 `readOnly`、`scope?`、`constraints?`。
- `records` 每项为 `{filename}`，不是字符串；空列表与省略条件见 [Record and Candidate results](cli.md#record-and-candidate-results)。`blockers` 每项为 `{code, path, line?, message, owner, repair?}`，`owner` 为 `propose`，`repair` 同诊断字段。

文本按下列顺序排列：

```text
<change> [<schema>]
formation: <状态> (applyRequires: tasks)
implementation: <状态>
  goals: <n> total, <n> done, <n> skipped, <n> pending (<id>, <id>)
  corrections: <同上>
  skipped <id>: <原因>
quality: <状态>
records: <文件名列表或 none>
blockers:
  <code> <path>:<line>: <message> (owner: propose)
artifacts:
  <状态> <id>: <outputPath> (requires: <缺失依赖>)
```

`implementation.status` 为 `invalid` 时不列进度明细。待办为零时省略编号括号。`quality: present` 下先写 `reviews: <n>`，逐项写 `assignmentId: …, reviewKind: …, commit: …` 和适用的 `, scope: …`，再分行列出 `goals`、`subject`、`references`；`opt: <disposition 或 none>` 下列 `reason` 或逐项写 `assignmentId: …, baseCommit: …, resultCommit: …, readOnly: …` 及适用的 `scope`、`constraints`。没有阻塞项时写 `blockers: none`；无行号时省略 `:<line>`。启用颜色时，制品状态 `done`、`ready`、`blocked` 分别为绿、黄、红。有 `repair` 时，修复信息缩进列在相应阻塞项下。制品没有缺失依赖时省略 ` (requires: …)`。制品下按适用情况列出 `elements <n>, metamodel <n>, relationships <n>`、每行一个文件路径、`<标记路径>: present` 或 `<标记路径>: missing`。

#### `expected`

索引为 `{change, counts, objects}`，`change` 为 Change 名。对象标识、计数、父级改动的 JSON 和文本、详情的正文范围及导出字段见 [CLI Reference 的 `expected`](cli.md#xirang-expected)。

- `objects` 中 `entity` 取 `element`、`element-kind`、`relationship-kind` 或 `relationship`。Element 的 `change.declaration` 按 `kind`、`parent`、`definition` 排列，`change.sections` 每项为 `{title, operation}`。只改 Section 时，Element 为 `MODIFIED`，`declaration` 为空列表。两类 Kind 的 `change.fields` 列出改动字段名。
- 索引首行为 `Expected changes — <change>  (+ added, ~ modified, - removed; no bodies)`，第二行是 `show` 的 `counts:` 行。每项首行为 `<标记> <entity> <identity>`，Relationship 用三元组代替 identity。Element 下缩进两格写 `declaration: <字段列表或 unchanged>`、适用的父级改动行和每个改动 Section 的 `<标记> <标题>`。Kind 有改动字段时写 `fields: <字段列表>`。空索引在全零计数后写 `No change entries.`。

详情为 `{change, objects}`，没有 `counts`。显式选择时按参数顺序，`--all` 按索引顺序。每项保留索引中的对象字段，Relationship 不再展开。

- Element 的 `target` 为 `{declaration: {kind, parent, definition}, sections}`，`sections` 按目标顺序逐项给出 `{title, operation, content}`，省略正文时用 `included: false` 代替 `content`。Kind 的 `target` 为 `arch outline` 中对应的 Kind 去掉 `identity`。对象被移除时 `target` 为 `null`。有原值的改动字段及 Section 分别在 `change.before`（按字段名取值）、`change.sections[].before` 给出原值。
- 只有 Element 有 `hierarchy`，移除时为 `null`，否则为 `{basis: "expected", parent, children}`。子项为 `{identity, membership}`，`membership` 取 `added`、`removed`、`unchanged`，只表示相对该父级的归属变化。
- 文本每项以 `## <标记> <entity> <identity>` 开头，`=` 表示 `UNCHANGED`。Element 标题行末追加 `  declaration: <字段列表或 unchanged>`。有层级时下一行为 `hierarchy (expected model; not changes): parent=<父级>; children=<子项列表>`，子项后缀 `(+)`、`(-)` 表示新归入、移出，空值写 `(none)`。字段按 `字段名: 值` 展示，每个 Section 以 `### <标记> <标题>` 开头。差异逐行保留全部上下文，`-` 为原文，`+` 为目标内容；移除的 Section 列在目标 Section 之后。空详情只写 `No change entries.`。

`--export` 的两行文本为 `Expected Semantic Model — <change>` 和 `directory: <绝对路径>`。

#### `archive`

归档路径、移动的 Decision Record 和已有归档的字段见 [CLI Reference 的 `archive`](cli.md#xirang-archive)。新归档另有 `mode`，交付为 `default`，放弃为 `abandon`。文本首行为项目相对归档路径，新归档接 `Mode: <mode>`，再为每份移动的记录写 `Moved Record: <文件名>`。已有归档只输出路径，stderr 提示 `Already archived.`。

放弃时，若有可计数的任务，`ARCHIVE_PROGRESS` 诊断的 `implementation` 含 `status`、`goals`、`corrections`，与 `status` 的进度口径相同。新归档的追加指导见 `hooks` 的 `archive.after`。

#### `arch outline`

- `source` 默认为 `{model: "current"}`。指定 `--change <name>` 后为 `{model: "expected", change: <name>}`，所有数据均来自该活动 Change 的有效 Expected Semantic Model。无法取得时不返回总览。
- `selection` 为 `{root, depth, shown, total, relationships, metamodel}`，依次为起点 identity、实际显示的最大深度、显示数、起点及其全部后代数，以及是否选了 Relationship 和 Metamodel。空模型的 `root` 为 `null`，`depth`、`shown`、`total` 均为 0。
- `elements` 按层级先序列出 `{identity, parent, depth, definition, hiddenDescendants, kind?}`。起点深度为 0；`parent` 是实际父级（Project Root 为 `null`），`definition` 为完整概要，`hiddenDescendants` 是该项下隐藏的后代数。仅 `--metamodel` 带 `kind`。
- 只有起点为 Project Root 且有 Contract 时才有 `rootContract`。`rootContract.sections` 按原顺序给出全部 `{title, body}`，不随层级深度裁剪。
- `counts` 为 `{elements, relationships, elementKinds, relationshipKinds}`，统计整个模型。`--relationships` 的 `relationships` 也列整个模型的三元组，不限于本次显示的分支。
- `--metamodel` 的 `metamodel.elementKinds` 每项为 `{identity, contract, root?, parents?, children?, body}`，`contract` 为 `required` 或 `optional`，`root` 表示是否为根，`parents`、`children` 列出允许的父、子 Kind。`metamodel.relationshipKinds` 每项为 `{identity, sourceKinds?, targetKinds?, body}`，分别限定来源和目标的 Kind。`body` 为 Kind 正文，没有时为 `""`。

文本与 Markdown 首行相同：

```text
Source: <来源>; Outline: `<root>` (parent: `<parent>`); depth 0-<depth>, <shown>/<total> shown; Relationships: <选择>; Metamodel: <选择>; model counts: Elements=<n>, Relationships=<n>, Element Kinds=<n>, Relationship Kinds=<n>; (+N) = hidden descendants
```

来源写 `current` 或 `` expected (`<name>`) ``。空起点或父级写 `(none)`，不加反引号。选择写 `included` 或 `not selected`。树中每层缩进两格，`- <identity>` 后依次按需加 ` (+<隐藏数>)`、` [<kind>]`，下一层缩进写完整概要。根 Contract 在树后独立成块，文本用 `[root contract]`，Markdown 用 `## Project Root Contract`，块内各节用 `### Section: <title>` 后接完整正文。`[relationships]` 下每行一个三元组，无项写 `(none)`。`[metamodel]` 下以 `element-kind <identity>`、`relationship-kind <identity>` 分块，字段和非空 `body:` 缩进列出。Markdown 的后两个块标题改为 `## Relationships`、`## Metamodel`。

#### `arch search`

`data` 为 `{query, matching, result, matches}`。

- `query` 是去掉首尾空白的检索词。`matching` 为 `{mode: "literal", caseSensitive: false, fields}`。`fields` 每项为 `{field, match}`，`match` 是匹配方式列表：`identity` 支持 `exact` 和 `substring`，`definition` 和 `section`（Section 标题）只支持 `substring`。
- `result` 的总数和返回数均按 Element 计，未设上限时 `limit` 为 `null`。`matches` 每项为 `{rank, identity, kind, parent, hits}`，排名从 1 起；同一 Element 的命中合并在 `hits` 中。
- `hits` 每项为 `{field, match, excerpt, truncated, totalChars}`。这里 `match` 是一个匹配方式；`excerpt` 是命中片段，最多 160 个 UTF-16 代码单元，`truncated` 表示片段是否截取，`totalChars` 是该字段的原长。片段截取与 `result.truncated` 的结果条数截断相互独立。

```text
search "<query>" — literal, case-insensitive; fields: identity (exact, substring), definition (substring), section (substring)
<returned> of <total> shown (limit <n>)
<rank>. <identity> [<kind>] parent=<parent>
   <field> (<match>, excerpt of <totalChars> chars): <excerpt>
```

未设上限写 `(no limit)`，父级为空写 `(none)`，未截取时省略 `, excerpt of … chars`。没有命中时，第二行后写 `No matches. This is a literal search: try other words or browse with xirang arch outline.`。

#### `arch query`

`elements` 是以 Element identity 为键的对象，不是数组。每个值为 `{entity: "element", identity, kind, parent, definition, contract}`。`contract` 为 `{required, present, sectionCount, included, sections?}`，依次表示 Kind 是否要求 Contract、实际是否存在、Section 数、本次是否含正文和 Section 列表。只有 `--contract` 时 `included` 为 `true`，并列出 `sections`，每项 `{title, body}`。`notIncluded` 固定为 `["hierarchy", "relationships", "references"]`。

文本每个 Element 一块：

```text
# element <identity>
kind: <kind>
parent: <parent>
definition: <概要>
contract: <required 或 optional>, <present 或 absent>, <n> sections (not included; add --contract)
not included: hierarchy, relationships, references (read them with xirang arch impact)
```

空父级写 `(none)`，多行概要另起缩进块。只有一个 Section 时写 `1 section`。`--contract` 省略括号内提示，在末行前以 `### Section: <标题>` 逐节列出正文。

#### `arch impact`

`focus` 是去重、排序后的 Element identity 列表，`scope` 为 `{relationHops, descendantLevels, ancestors: "all"}`。前两项分别为 Relationship 跳数上限和后代层数上限。文本前两行固定为：

```text
impact <focus 列表>   scope: relation hops=<n>, descendant levels=<n>, ancestors=all
note: adjacency only — not a must-change / must-verify conclusion
```

其后按三块排列：

- `containment (hierarchy, not relationships):` 对应 `containment`，每项 `{focus, ancestors, descendants}`。在各 `focus` 下，`ancestors:` 从父级到 Project Root 用 ` > ` 连接 identity；`descendants:` 每项 `<identity> (level <level>)` 对应 `{identity, level}`，直接子级的 `level` 为 1。
- `relationships (both endpoints in focus or related Elements within <n> hops; containment alone does not count):` 对应 `relationships`。`counts` 为 `{basis: "both-endpoints-in-focus-or-related", edges, kinds}`，`edges` 是两端都在范围内的 Relationship 数，`kinds` 每项 `{kind, count}`。`related` 列出非焦点的邻接 Element，每项 `{identity, hops}`，`hops` 是距最近焦点的跳数。文本为 `edges: <n> (<kind> <count>, …)`、`related: <identity> (<hops> hops), …`。无边时省略计数后的括号。
- `referenced by (Markdown links to the focus; independent of depth):` 对应 `referencedBy`，每项 `{target, source, at}`。位置 `at` 为 `{in: "definition"}` 或 `{in: "section", title}`。文本为 `<target> referenced by <source>: Definition` 或 `<target> referenced by <source>: Section: <title>`。空的祖先、后代、邻接、引用列表写 `(none)`。

`--paths` 在 `relationships` 中追加 `edges`（保留真实方向的三元组列表）和 `paths`（从每个焦点出发、在跳数上限内到达其他 Element 的最短路径，可到达另一焦点）。每条路径为 `{focus, related, steps}`，每步在三元组外另有 `traversal`，取 `outgoing`（顺向）或 `incoming`（反向）。文本在 `edge list:` 下逐行列出三元组，在 `paths:` 下写 `<focus> => <related>: <带方向的路径>`。

#### `arch plan-remove`

`subject.identity` 是拟移除的 Element。`analysis.mode` 为 `current-only` 时，`unresolved` 是当前依赖，`handled` 为 `null`；为 `against-change` 时，`analysis.change` 为 Change 名，`unresolved` 是仍存在的依赖，`handled` 是已处理的依赖。部分 Semantic Delta Entry 未能应用但仍有分析结果时，`analysis` 另含 `complete: false` 和 `reason`。

两个依赖组均为 `{count, relationships, references, descendants}`，分别为组内总数、Relationship 三元组列表、引用列表和后代 identity 列表。引用每项 `{source, at}`，位置同 `arch impact`。`parent` 为父级 identity 或 `null`，不计入依赖。

文本首行为 `plan-remove <identity>   analysis: current-only (no --change)` 或 `plan-remove <identity>   analysis: against-change <change>`，不完整时追加 `; complete: false; reason: <原因>`。`unresolved: <n>` 和 `handled: <n>` 下只列非空的 `relationships:`、`references:`、`descendants:`，引用写作 `<source> (Definition)` 或 `<source> (Section: <title>)`。未分析时写 `handled: not analysed (no --change)`。末行为 `context (not a dependency): parent=<父级或 (none)>`。

#### `arch check`

`data` 为 `{scope: {model: "current"}, valid, counts: {errors, warnings}}`。`counts` 分别统计错误和警告，只有警告时 `valid` 仍为 `true`。默认文本只报告诊断。

#### `candidate status`

`active` 表示是否有活动 Candidate。只有活动时才有以下字段：

- `baseline` 为 `{kind, reference}`。`clean` 的 `reference` 为 `null`，`current` 为 `.xirang`，`path` 为相对项目根目录的来源路径。没有起点信息时 `baseline` 为 `null`。
- `completeness` 为 `{status, missing}`。`status` 为 `complete` 或 `incomplete`，`missing` 列出缺少的 `candidate.yaml`、`build.md` 或分区目录名。
- `counts` 为 `{elements, metamodel, relationships}`，按分区统计文件数。`validation` 固定为 `not-run`。

`--inventory` 另有 `inventory: {partitions, bytes}`、`history: {count, bytes}` 和 `nextSteps`。`partitions` 以三个分区名为键，逐区列出相对 Candidate 目录的文件路径；两处 `bytes` 分别为 Candidate、Build 历史的总字节数，`count` 为历史条数。`nextSteps` 有活动 Candidate 时为 `{resume, restart}`，否则为 `{init}`，各值为提示文本。

文本首行为 `Candidate: <complete、incomplete 或 inactive>`，随后是对应数据的 YAML。

#### `candidate check` 与 `candidate promote`

通过校验时的 `valid`、`reviewDigest` 和提升后的 `historyPath` 见 [Record and Candidate results](cli.md#record-and-candidate-results)。`candidate check` 通过时文本固定先写两行：

```text
valid
reviewDigest <摘要>
```

`--comparison` 仅在通过时追加以下字段，文本接在这两行后，按 YAML 排列：

- `inventory` 在 `candidate status` 的清单上增加 `files`，列出所有文件，包括元数据、`build.md` 和已有的 Decision Record 快照。
- `comparison` 为 `{baseline: "current", diff: "available", semanticModelFingerprint}`，指明比较基准及其指纹，不是初始化起点。
- `diff` 为从 current Semantic Model 到 Candidate 的改动列表。`element-declaration`、`element-kind`、`relationship-kind` 和 `section` 项为 `{entity, identity, operation, before?, target?, position?}`。`before`、`target` 分别是改动前后的完整值，新增无 `before`，移除无 `target`。Section 以 `<Element identity>#<标题>` 标识，值为 `{title, body}`，顺序有变时 `position: {before, target}` 给出从 0 起的序号。`relationship` 项只有 `entity`、`operation` 和三元组；文本把三元组写成 `relationship: <source> --<kind>--> <target>`。

校验未通过时，`data` 为 `{valid: false, counts: {candidate, current}}`，分别统计 Candidate 与 current Semantic Model 的错误数；没有摘要或比较结果，默认文本只报告诊断。

`candidate promote` 的 `record` 仅在有来源快照时出现，为 `{filename, status, reason?}`。`status` 取 `removed`（已删除一致的活动记录）、`changed`（内容不同）、`missing`（记录不存在）或 `retained`（未能清理，附 `reason`）。文本先写项目相对历史路径，再按需写 `Record <filename>: <status> (<reason>)`，无原因时省略括号。追加指导见 `hooks` 的 `build.after`。

#### `record list`、`record show` 与 `record status`

文件标识、绑定字段和 `record status` 的全部字段见 [Record and Candidate results](cli.md#record-and-candidate-results)。除 `list` 和 `check` 的专用行格式外，`record` 的文本结果为对应数据的 YAML。

- `record list` 的 `records` 每项为 `{filename, context, binding, entries}`。`context` 取 `change` 或 `build`，`binding.state` 取 `bound` 或 `unbound`，`entries` 按 `accepted`、`excluded`、`pending` 分别计数。文本一份记录一行：`<filename>  <context>  bound:<change>  accepted <n>, excluded <n>, pending <n>`。未绑定改写为 `unbound`，空列表只写 `no records`。
- `record show` 返回 `filename` 和[记录正文的字段](cli.md#record-and-candidate-results)，不含文件头。`entries` 每项为 `{identity, nature, decision, content}`；`nature` 为 `normative` 或 `informative`，`decision` 取上述三个决定状态，`content` 是条目正文。指定 `--entry` 时只返回 `{filename, partial: true, selected, totalEntries, entries}`；`selected` 按请求顺序列出不重复的条目标识，`totalEntries` 是整份记录的条目数。
- `structure` 有四个列表：`elements` 用 `identity` 和已确认的 `kind`、`parent`、`definition`，`relationships` 用三元组，`elementKinds`、`relationshipKinds` 用 `identity` 和 `arch outline` 所列的已确认 Kind 字段（不含 `body`）。`removed: true` 表示已确认删除。既有记录中 Element 的 `title` 不输出，Element Kind 的 `contractFormat` 可随原值返回，但不参与结构比较。

#### `record check`

`data` 为 `{filename, valid, checks, blockers?, derived?}`。`checks.format` 为 `passed` 或 `failed`；`checks.structure` 除这两值外还可为 `not-run`（未能校验）。仅在可比较时给出布尔值 `checks.modelChanged`。未通过时 `blockers` 列出阻塞项，`owner` 为 `explore`，`ids` 可列出对象 identity 或 Relationship 的文本表示。

`--structure` 在可比较时返回 `derived` 列表，即使结构校验失败也保留。每项 `{ref, status, fields?}` 表示已确认结构相对 current Semantic Model 的变化：

- `ref` 是 `{element}`、`{elementKind}`、`{relationshipKind}`（值为 identity）或 `{relationship}`（值为三元组）。
- `status` 为 `added`、`modified`、`removed` 或 `unchanged`。只有 `modified` 带 `fields`，每项 `{field, record, model}` 对照记录与模型中的字段值。

通过、模型未变且未带 `--structure` 时静默。否则首行是 `<filename>: valid` 或 `<filename>: invalid`，在 `checks:` 下逐行缩进写 `<字段>: <结果>`，随后按需列出 `blockers:`、`derived:`。

#### `record update` 与 `record repair`

`record update --diff` 返回 `{diff, derived}`。`derived` 同 `record check --structure`，比较的是更新后的确认内容与 current Semantic Model。`diff` 只比较本次更新前后：

| 字段 | 每项内容 |
|---|---|
| `diff.entries.added`、`diff.entries.removed` | 完整新条目、完整旧条目 |
| `diff.entries.modified` | `{identity, before, after}`，保留新旧完整条目 |
| `diff.structure.added`、`diff.structure.withdrawn` | `{ref, after}`、`{ref, before}`。撤回确认不写作 `removed` |
| `diff.structure.modified` | `{ref, changedFields, addedFields, clearedFields}`，三组分别列 `{field, before, after}`、`{field, after}`、`{field, before}` |

`record repair` 读取原件时返回 `{filename, source, digest, encoding?}`。`source` 为原文，不能按 UTF-8 解码时为 Base64 字符串并带 `encoding: "base64"`；`digest` 为原始字节的 SHA-256 摘要（64 位小写十六进制）。带 `--digest` 提交修复或不带 `--diff` 更新时，成功不返回数据。

#### `quality baseline` 与 `quality changed-files`

`quality` 的分层文本按 `字段: 值` 排列，每层缩进两格，列表项以 `- ` 起行，空集合写 `none`。

`quality baseline` 返回 `{baseCommit, branchName, checkoutRoot}`，分别为基线提交、实施分支名和实施检出的项目根目录绝对路径。文本以 ``Baseline for Change `<change>` `` 开头，随后缩进列出三个字段。

`quality changed-files` 的顶层字段与文件状态见 [CLI Reference 的 `quality`](cli.md#xirang-quality)。`files` 每项为 `{path, status, origin, category}`，按仓库相对路径去重并排序。`origin` 为 `committed` 或 `uncommitted`，同一路径两者都有时取后者及其状态。`category` 为 `change`（本 Change 目录内）、`model`（`.xirang/model/` 内）或 `project`（其余）。前三行是 `Changed files: <n>`、`baseCommit: <基线提交>`、`head: <当前提交>`。每个文件写 `<status> <path>`，下一行缩进写 `origin: <origin>; category: <category>`。

#### `quality assign` 与 `quality open`

创建、打开和接续的共用字段、`operation` 取值及证据路径见 [CLI Reference 的 `quality`](cli.md#xirang-quality)。`assignmentId` 是正整数编号，`commit` 为受审提交或优化起点。`paths.context`、`paths.delivery` 分别是委派上下文和交付文件的绝对路径。

- `role: "review"` 时，`assignment.reviewKind` 取 `full`、`early-partial` 或 `follow-up`。`full` 的 `scope` 取 `change`（整个 Change）、`group`（`goals` 列改进目标名）或 `overall`（整体，带 `references`）。`early-partial` 的 `goals` 列实施目标编号。`follow-up` 用 `subject`、`basis` 表示复审对象和依据。Review 还可有 `references`（已导入的委派编号列表）、`evidence`（每项 `{path, commit, description}`）和 `gaps`（已知证据缺口的文本列表）。
- `role: "opt"` 时，`assignment` 为 `{readOnly, scope?, constraints?}`，分别为是否只读、范围和约束。仅此角色返回 `related`，其项与 `quality status --history` 的 `history.opt.opinions` 相同。

`checks` 包含四项核对结果：

| 字段 | 结构和取值 |
|---|---|
| `head` | `{status, expected, actual}`：委派提交与实际 HEAD 相同为 `matches`，已前进为 `advanced` |
| `checkout` | `{status, root, paths}`：实际检出根目录和未提交路径列表；`clean` 或 `dirty-allowed` |
| `baseline` | `status: "matches"` 和 `quality baseline` 的三个字段 |
| `identity` | `{status: "matches", changeInstanceId}`，标明核对的 Change 实例 |

文本以 `<operation> <role> assignment <assignmentId> at <commit>` 开头，依次列出 `assignment:`、`paths:`、`checks:` 和适用的 `related:`。

#### `quality status`

文本首行为 `Quality status for <change>: record <record>`。`change` 为 Change 名，`record` 为 `absent` 或 `present`。其余字段按以下顺序分块：

- `baseline.status` 为 `missing` 时带 `next`（`xirang quality baseline <change>`），为 `recorded` 时带 `quality baseline` 的三个字段。
- `review.full` 取 `imported` 或 `absent`，表示是否已导入 `full` 且范围为 `change` 或 `overall` 的 Review。`review.latest` 仅在有已导入的 Review 时出现，为最近一次的 `{id, kind, scope?, goals?, subject?, commit}`。
- `opt.status` 为 `absent`、`delivered` 或 `not-performed`，最后一种带 `reason`。
- `outstanding` 只列尚未导入的委派编号。`gaps` 每项 `{code, message, assignmentId?}`，与委派中登记的 `assignment.gaps` 不同。
- `assignments` 是摘要中唯一的委派列表，按编号排序，每个编号一项 `{id, role, kind, scope?, goals?, subject?, commit, status, resultCommit?}`。`kind` 为 Review 的 `reviewKind`，或 Optimization 的 `inspect`（只读）、`improve`（可改动）。`status` 为 `created`、`delivered` 或 `imported`，分别表示已创建、已有本地交付、已导入。已导入的 Optimization 另有结果提交 `resultCommit`。

`--history` 且有记录时，末尾追加 `history`，含 `schemaVersion`、`changeId`（Change 名）、`reviews`、`opt` 和可选的 `baseline`。`reviews` 每项为 `{context, opinion}`。`opt` 无记录时为 `null`，未执行时为 `{disposition: "not-performed", reason}`，已有交付时为 `{disposition: "delivered", opinions}`，每项 `{context, opinion, resultCommit}`。

- `context` 含 `assignmentId`、`change`、`changeInstanceId`、`projectRoot`（原始项目根）、`checkoutRoot`（委派检出根目录）、`baseline`、`commit`、`role` 和原始 `assignment`。
- `opinion` 是导入的原始意见。Review 的 `targets` 每项为 `{target, completeness, correctness, coherence, risk, evidence, recommendation, notes?}`，分别为评价对象、完整性、正确性、一致性、风险、证据、建议和附注。`full/change` 有 `targets` 和 `overall`，`full/group` 与 `early-partial` 只有 `targets`，`full/overall` 只有 `overall`；`follow-up` 只有 `followUp`。整体和复审结论的结构见 [CLI Reference 的 `quality`](cli.md#xirang-quality)。
- 只读 Optimization 的 `opinion` 为 `{opportunities, recommendation}`，列出改进机会和建议。允许改动时为 `{changes, verification, recommendation, attempts?, unresolved?}`，列出保留的改动、验证、建议及可选的尝试和未决事项。`changes` 每项为 `{commit, improvement, benefit, files, impact}`。

#### `config` 与 `config project`

无子命令的 `config` 只有文本。首行是 ``Project configuration: `.xirang/config.yaml` (`.xirang/config.yml` is the fallback).``。配置入口说明后，每项以 `` `<字段路径>` — <说明>`` 起行，按需列出 `Allowed values:`；下一行缩进写 `Scope: <作用范围>.` 和 `Default:`、`Optional.` 或 `Optional; example:`。

`config project` 的 `data` 直接是生效的项目配置。`--select` 只保留选中的字段及原有嵌套层级，未配置的可选值省略，没有选中值时返回 `{}`。文本为缩进的 YAML，不加标题。

| 字段 | 含义和取值 |
|---|---|
| `schema`、`proseLanguage`、`context` | 项目模式 `semantic-model`、正文语言、项目背景原文 |
| `decomposition`、`modelMaintenance`、`correctionReview`、`optimizationReview` | 分解、动态维护、修正后复审、优化后复审的指导文件路径 |
| `architecture.outline.definitionDepth` | `arch outline` 的默认显示深度 |
| `git.isolation`、`git.commitGuide` | 隔离方式 `ask`、`branch`、`worktree` 或 `none`；提交说明指导文件路径 |
| `git.merge.strategy`、`git.branch.deleteAfterArchive` | 合并策略 `no-ff`、`ff-only` 或 `squash`；归档后是否删除分支 |
| `extensions`、`hooks` | 启用的扩展引用列表，未配置时为 `[git]`，显式列表取代默认值。`[git, terminology]` 启用两个内置扩展，`[terminology]` 停用 `git`；以完整挂接点名为键的项目内联文本列表，如 `hooks["apply.before"]`。不含扩展的指导正文 |
| `<扩展名>` | 相应扩展的项目配置，按原有结构返回 |

`--read` 每次只读一个字段，只有文本，不与 `--select` 或 `--json` 合用。`decomposition`、`modelMaintenance`、`correctionReview`、`optimizationReview` 和 `git.commitGuide` 共用首行 `# <字段路径>: <配置中的路径或默认路径>`，下一行起是文件全文。`git.commitGuide` 未配置或不可读时 stdout 为空；不可读时另有警告。

#### `config check`

- `file` 为 `{path, present, unusedFiles}`，分别为选用的配置文件路径、是否存在和未采用的文件路径列表。`.yaml` 与 `.yml` 同时存在时，`.yml` 列在 `file.unusedFiles`。
- `valid` 表示是否通过，`checkable` 表示能否解析并校验各字段。无法解析时 `checkable: false`，`fields` 为空列表。
- `fields` 每个字段一项 `{path, description, scope, example?, allowedValues?, value?, source}`：字段路径、说明、作用范围、示例、允许值列表、生效值和来源。`source` 取 `explicit`（显式值）、`default`（默认值）、`absent`（未设置）、`fallback`（无效后回退）、`ignored`（已忽略）或 `alias:docLanguage`（`proseLanguage` 取自旧键 `docLanguage`）。

文本首行为 `Project configuration <path>: <valid 或 invalid> (<n> errors, <n> warnings)`，数量为 1 时用单数；有未采用的文件时追加 `; not used: <路径列表>`。随后按 YAML 列出上述数据，不用锚点或别名。错误和警告数只在文本首行给出。

#### `config path`、`config list`、`config get` 与 `config edit`

- `config path` 的 JSON 字段见 [CLI Reference 的 `config`](cli.md#xirang-config)，文本只写全局配置的绝对路径。
- `config list` 的 `data` 是全部生效的全局配置，含 `featureFlags`（以开关名为键的布尔值映射，默认为 `{}`）及保留的自定义字段。文本为缩进的 YAML。
- `config get` 的 `data` 直接是所选值，不包在 `value` 中。文本对标量直接写值，对对象和数组写单行 JSON。未知键的 `CONFIG_KEY_UNKNOWN` 诊断带 `candidates`；合法但未设置的键报 `CONFIG_KEY_UNSET`，有默认值时才给出 `default`。
- `config edit` 无专有回执；`--json` 返回 `TERMINAL_INTERACTIVE_REQUIRED` 诊断。

#### `hooks` 与 `extensions check`

`hooks` 返回 `{extensions, points}`。`extensions` 按配置顺序列出扩展引用，`points` 每项为 `{point, when, consumer, delivery, additions}`，依次为挂接点名、触发时机、读取方、送达方式和生效的追加来源列表。`delivery` 为 `read`（显式读取）或 `output`（随命令结果附带）。文本首行 `Extensions: <引用列表或 none>`；表头依次为 `POINT`、`WHEN`、`CONSUMER`、`DELIVERY`、`ADDITIONS`。来源以逗号分隔，无追加时写 `none (built-in only)`。

`hooks --read` 返回 `{point, delivery, sections}`。以后会让工作停下的配置问题使读取失败：不返回 `data`，以非零退出，扩展声明和指导文件的问题用 `HOOK_EXTENSION_INVALID`，配置值和分解、复审指导的问题沿用 `config check` 的诊断码。`archive.before`、`archive.after` 和 `build.after` 不检查其他挂接点的扩展指导、扩展配置值和分解、复审指导，`extensions` 的非法值也只警告。`sections` 按合并顺序列出 `{source, kind, content}`，先列扩展（`source` 为声明名，`kind: "extension"`），再列项目内联内容（`source: "project hooks"`，`kind: "inline"`）。`content` 为 Markdown 正文。文本每段以 ``**Additional guidance from `<source>`:**`` 起行，空一行后接正文。空挂接点的 `sections` 为 `[]`，文本为空。

`archive.after` 和 `build.after` 随新归档和提升结果附带时，顶层 `guidance` 每项为 `{point, sections}`，各段同 `hooks --read`。文本在各段前用 `--- Additional guidance: <point> (not part of the command result) ---` 分隔。

`extensions check` 返回 `{valid, checked}`。`valid` 是整次校验的结论；`checked` 按目录列出读到声明的扩展，不是通过校验的扩展列表。每项 `{name, kind, dir, hooks, files}` 依次为声明名、来源类别（`builtin` 或 `project`）、扩展绝对目录、声明的挂接点名列表和对应的指导文件绝对路径列表。`terminology` 指内置扩展，同名项目目录写作 `./terminology`。未指定校验对象且未启用扩展时 `checked` 为空，附 `EXTENSION_NONE_ENABLED` 提示。默认文本只报告诊断。内置扩展缺少声明或指导文件时，`xirang extensions check`、`xirang config check` 和 `xirang hooks --read` 在各自的检查范围内提示运行 `xirang setup --tools none` 恢复。

#### `completion`

- `completion generate` 的 `data.script` 为完整脚本，默认 stdout 只写脚本。
- `completion install` 和 `completion uninstall` 有加载或移除指引时以 `instructions` 返回字符串列表，文本逐行输出。PowerShell 的指引见 [CLI Reference 的 `completion`](cli.md#xirang-completion)。自动更新 shell 配置后，文本可写 ``Restart the shell or run `<重载命令>`.``，JSON 指引写 ``Restart the `<shell>` shell to activate completions.``。
- 卸载前用户在交互询问中拒绝，报 info 级 `OPERATION_CANCELLED`，消息为 `Completion removal was cancelled.`，以 0 退出。JSON 模式不询问，未给 `--yes` 时报 `CONFIRMATION_REQUIRED`，以 1 退出。两种情况都不改动文件。
- `completion install --verbose` 另给出 `installedPath` 和已有备份的 `backupPath`。文本在指引前写 ``Installed the completion script at `<路径>`.``，有备份或更新了 shell 配置时分别追加 ``Saved a backup at `<路径>`.``、``Updated `<配置路径>` to load completions.``。
- 动态补全 `__complete` 每项为 `<标识><制表符><说明>`，文本一项一行，JSON 的 `data` 是同样的字符串列表。`changes` 的说明是 `active Change`，`contracts` 是 `Element Contract`，`archive-changes` 是 `active Change` 或 `archived Change`，`archived-changes` 是 `archived Change`。

#### `setup` 与 `update`

这两个命令的安装、更新和生效提示都在 `diagnostics`，不在 `data` 或 `guidance`；默认写 stderr。

- `setup` 完成后的配置引导为 `CONFIG_GUIDANCE`（`info`）。`message` 和文本首行写 ``Project configuration is at `<路径>`; enabled extensions: <扩展列表>.``，未启用写 `none`，无法确定写 `unknown`；`suggestion` 指明挂接点文档和配置命令入口。非 Git 检出另有 `GIT_CHECKOUT_REQUIRED` 警告。
- `update` 更新共享 Reference 时以 `REFERENCES_UPDATED` 报告 `Updated <n> shared reference file(s).`，清理旧命令文件时以 `TOOL_ARTIFACTS_RETIRED` 报告 `Removed <n> retired command files.`（只有一个文件时写 `file`）。没有已配置的 Agent 工具时报 `TOOL_NONE_CONFIGURED`，发现新工具或额外 Skill 时以 `TOOL_DISCOVERY` 提示。
- 两者写入 Skill 或 Subagent 文件后，都用 `TOOL_RESTART_REQUIRED` 提示新指导在新的 Agent 工具会话中生效。

## 对外命名

| 对象 | 规则 | 例外 |
|---|---|---|
| JSON 键 | camelCase | — |
| 枚举值 | 小写 kebab-case。在文案中引用时写原值并加反引号，例如 `early-partial` | 语法 token 保持大写：`ADDED`、`MODIFIED`、`REMOVED` |
| 诊断级别 | 字段名为 `level`，取值为 `error`、`warning`、`info` | — |
| 错误码 | 全大写下划线，按“领域 + 对象 + 状况”的顺序构成，例如 `CONFIG_VALUE_INVALID`、`RECORD_WRITE_BUSY` | `yaml` 库透传的错误码保持原样 |

错误码的领域用具体对象，不额外添加大领域前缀。按实际状况选词：

- `MISSING`：必需的东西不存在；`UNKNOWN`：给出的名字找不到对应对象（不用 `NOT_FOUND`）；`REQUIRED`：操作有尚未满足的前置要求。
- `INVALID`：值违反规则；`MALFORMED`：结构无法解析；`UNSUPPORTED`：输入或操作可以识别，但不受支持。
- `MISMATCH`：应一致的值不匹配；`CONFLICT`：多个声明或操作不能并存；`DUPLICATE`：要求唯一的条目重复；`AMBIGUOUS`：给定输入有多个合理匹配；`ALREADY_EXISTS`：要创建的对象已存在。
- `BUSY`：资源正被占用；`FAILED`：操作未能完成；`UNREADABLE`：文件或数据无法读取；`UNSAFE`：路径或操作不满足安全约束。
