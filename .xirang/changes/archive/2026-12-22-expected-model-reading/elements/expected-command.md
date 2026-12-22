---
operation: MODIFIED
entity: element-declaration
identity: expected-command
kind: capability
parent: deterministic-operations
title: Expected Command
definition: Expected Command 定义 `xirang expected` 对活动 Change 的 Expected Semantic Model 的只读投影：默认只输出改动索引，按显式 identity 或显式 `--all` 输出期望状态内容，并以相对当前模型的 diff 呈现改动部分；显式 `--export` 把完整模型的快照写入项目外的目录。它不写入项目文件、不修改模型或 Change，也不替代 `check` 的校验。
---

## MODIFIED Sections

### Section: Scope and Non-goals

`xirang expected` SHALL 投影指定活动 Change 的 Expected Semantic Model，不修改项目、模型或 Change，也不替代校验。只有显式导出才持久化结果，且只写入项目外的目录。

### Section: Business Logic

`xirang expected <change> [identities...] [--all] [--export <directory>] [--json]` SHALL 使用与 `check` 相同的编译器，对照 current Semantic Model 编译完整目标后投影。已初始化且无语义内容时使用有效空基准。

**改动索引。** 未给 identity，也未带 `--all` 或 `--export` 时，命令 SHALL 只输出改动索引，不输出任何 Declaration、Contract 或 Kind 正文。文本首行写明 `Expected changes — <change>` 及图例（`+` added、`~` modified、`-` removed，不含正文），随后每个被改动对象一块：

- 首行为操作标记、entity 与 identity
- Element 另起一行写 `declaration:` 及被改动的 Declaration 字段名，声明未变时写 `unchanged`；父节点有变化时再写一行：新增为 `+ parent: <新父节点>`，移除为 `- parent: <原父节点>`，改挂为 `~ parent: <原父节点> -> <新父节点>`；然后逐行列出被改动 Section 的标记与标题
- Relationship 写作 `source --kind--> target` 及操作标记；Relationship 的标识即其全部内容，索引中已完整

JSON 的 `data` 为 `{change, counts, objects}`。每个对象含 `entity`、`identity`、`operation`，Element 另含 `change: {declaration: [字段名], parent: {before, after}, sections: [{title, operation}]}`，Element Kind 另含 `change: {fields: [字段名]}`；Relationship 对象为 `{entity: "relationship", operation, source, kind, target}`。Element 只改 Section 时 `operation` 为 `MODIFIED` 且 `change.declaration` 为空列表；`MODIFIED` 对象的 `change` SHALL 不为空。`change.parent` 只在父节点有变化时出现，新增只带 `after`，移除只带 `before`；根元素的父节点在 JSON 中为 `null`，在文本中写作 `(none)`。

索引 SHALL 给出对象级计数：JSON 的 `counts` 为 `{objects, ADDED, MODIFIED, REMOVED, parentChanges}`，文本在图例后一行写 `counts: objects=<n> ADDED=<n> MODIFIED=<n> REMOVED=<n> parentChanges=<n>`。`parentChanges` 统计新增、移除和改挂的 Element，为 0 时也写出，表示层级没有变化；有无改动以对象列表是否为空判断。Delta 为空（包括只有 `.delta-noop` 标记）时，文本输出全零计数与 `No change entries.`，JSON 的 `data.objects` 为空数组且计数均为 0，均以零退出。

**详情。** 给出一个或多个 identity 时，命令 SHALL 只输出这些对象，按参数顺序呈现；`--all` SHALL 依次输出索引中的全部对象。参数可以是 Element、Element Kind 或 Relationship Kind 的 identity；Relationship 不作为参数，其完整内容已在索引中，`--all` 中仍以三元组与操作呈现。所选对象未被 Delta 改动时 `operation` 为 `UNCHANGED`，输出其期望状态的完整内容。详情 SHALL 保留索引中的全部字段且含义不变，另加三部分：

- `target`：期望状态。Element 为 Declaration（kind、parent、title、definition）与按期望顺序的全部 Section；Element Kind 为其期望声明。每段正文只出现一次。按 identity 读取时每个 Section 给出全文；`--all` 时未改动 Section 写作 `{title, operation: "UNCHANGED", included: false}`，不输出正文。
- `change` 中的 `before`：只为 MODIFIED 与 REMOVED 的 Section、字段给出当前原文；ADDED 与未改动部分不带 `before`。
- `hierarchy`：`{basis: "expected", parent, children: [{identity, membership}]}`，表示 Expected Semantic Model 中的位置，不表示变化。`membership` 取 `added`（期望中新归入该父节点）、`removed`（当前在该父节点下、期望中已不在）或 `unchanged`，与子元素自身的对象级 `operation` 无关。

文本详情以 `## <标记> <entity> <identity>` 开头，Element 首行注明声明是否改动；随后一行 `hierarchy (expected model; not changes): parent=<parent>; children=<列表>`，子项以 `(+)`、`(-)` 标出归属变化。MODIFIED 的字段与 Section 以带完整上下文的 unified diff 呈现，未变行只出现一次，`-` 行为当前内容、`+` 行为期望内容；ADDED 给出全文；未改动 Section 给出全文或在 `--all` 下只列标题；REMOVED Section 列在期望 Section 之后，以 `-` 行给出当前原文。每个 Section 只有一行标题。REMOVED Element SHALL 以 `-` 行给出其当前 Declaration 与 Contract；Element Kind 的 MODIFIED 部分以 diff 呈现，REMOVED 以 `-` 行给出当前内容。

**导出。** `--export <directory>` SHALL 把完整的 Expected Semantic Model 写成快照，供调用方用任意工具检索。快照按 `metamodel/`、`elements/`、`relationships/` 三个分区组织，文件格式与 `.xirang/model/` 相同：包含未改动的对象与 Section，不含本次移除的对象和改动前的内容，也不写出没有语义的未知顶层键。快照不随 Semantic Delta 更新。

目录由调用方指定，相对路径按当前目录解析；不存在时连同缺少的上级目录一并创建，已存在时必须为空。它 SHALL 位于当前检出的项目根之外，按解析符号链接后的实际位置判断。Windows、macOS 与 Linux 采用同一规则，Windows 上与项目处于不同盘符即为项目外。命令 SHALL 在编译和目录检查都通过后才开始写入。导出以调用方保持目标目录及其上级路径稳定为前提，不保证抵御其他进程并发替换目录。

成功时文本首行写明 `Expected Semantic Model — <change>`，下一行写 `directory: <绝对路径>`；JSON 的 `data` 为 `{change, directory}`，`directory` 同为绝对路径。只有命令成功才表示快照完整。

JSON 以当前原文与期望全文表达改动，不内嵌 diff 文本。文本输出中的差异 SHALL 按字段与 Section 的原值比较，不在比较前裁剪或规范化空白：当前值与期望值不同（包括仅末尾空白不同）时出现对应的 `-`/`+` 行，期望值保留其末尾空白。命令帮助只说明调用方式与参数：`<change>`、`[identities...]`、`--all`、`--export` 与 `--json`；shell 补全 SHALL 对 `<change>` 位置参数补全活动 Change。

### Section: Edge Cases and Exception Handling

Delta 记法、operation、identity 冲突、目标校验错误或 current Semantic Model 损坏时 SHALL 非零退出，按所选模式提供诊断，不输出期望内容或索引。Change 不存在或非活动时同样失败并给出可用 Change。identity、`--all` 与 `--export` 两两互斥。同时存在多种同名实体时在诊断的结构化字段中列出候选，要求 `<entity>:<identity>` 限定。当前与 Expected Semantic Model 均无该对象时指出 identity，并给出存在的相近 identity。这些选择错误均非零退出，不返回其他对象的部分结果。

导出目录位于项目内、非空、不是目录或无法访问时 SHALL 非零退出，指出该目录和原因，不写入任何文件。发现导出路径已被替换时停止并报错。写入中途失败时非零退出，按本次创建的清单逐一移除文件和目录，不触及其他内容；未能移除的，在诊断中指出路径。进程被强制终止时可能留下不完整内容，不作为成功结果；该目录非空时不能直接再次用于导出。

### Section: Key Examples

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### 空基准的首个 Change

- 已 setup、current Semantic Model 没有语义内容，活动 Change 含根 Kind 与唯一根
- 命令输出该 Change 的索引；按 identity 读取时给出期望内容，全部操作为 ADDED

#### 无效 Change

- Delta 中同一 identity 同时 ADDED 与 REMOVED
- 非零退出，默认 stderr 报告冲突且 stdout 为空；JSON 的 diagnostics 报告冲突，不含目标数据

#### 索引不含正文

- Change 修改 `arch-search` 的 definition，新增 `test-entity` 及其两个 Section，移除一条 Relationship
- 索引列出 `arch-search` 的 Declaration MODIFIED（definition），`test-entity` ADDED 及 `+` 标记的两个 Section 标题，以及被移除 Relationship 的完整三元组；不出现任何 definition 或 Section 正文

#### 空 Delta 的索引

- Change 只有 `.delta-noop` 标记
- 文本输出 `No change entries.`，`--json` 输出 `data.objects: []`，计数均为 0，均以零退出

#### MODIFIED Section 的 diff

- 某 Element 的 Business Logic 被修改一行，其余 Section 未改动
- 输出中 Business Logic 标为 MODIFIED，仅该行以 `-`/`+` 成对出现，其余行只出现一次；其他 Section 给出全文并标明未改动

#### 跨类型同名

- `test-references` 同时是 Element 与 Relationship Kind 的 identity
- 只给 `test-references` 时报告歧义并列出 `element:test-references` 与 `relationship-kind:test-references`，非零退出

#### 仅末尾空白改变的字段

- Change 只在某 Element 多行 definition 的末行、或某 Element title 末尾增加两个空格
- 文本输出对该字段给出 `-` 当前行与 `+` 期望行，期望行保留两个末尾空格；JSON 中 `change` 的 `before` 与 `target` 中的期望值同样不同

#### 只改 Section 的 Element

- Change 只修改 `cli` 的一个 Section，Declaration 不变
- 索引中 `cli` 为 `MODIFIED`，文本写 `declaration: unchanged` 并以 `~` 列出该 Section，没有 `parent` 行，`parentChanges` 为 0；JSON 的 `change.declaration` 为空列表，`change.sections` 只含该 Section

#### 导航不是变化

- Change 新增 `test-entity` 挂在 `cli` 下，并把 `cli` 的另一个子元素改挂到别处；`cli` 其余子元素未变
- 读取 `cli` 时 `hierarchy.children` 列出期望中的全部子元素与被移出的子元素：`test-entity` 为 `membership: added`，被改挂的子元素为 `membership: removed`，其余为 `unchanged`；文本以 `(+)`、`(-)` 标出
- 未变化的子元素不出现在 `change` 中

#### --all 只列未改动 Section 的标题

- 某 Element 有 15 个 Section，Change 只修改其中 1 个
- `--all --json` 中该 Element 的 `target.sections` 含 15 项，14 个未改动项为 `included: false` 且无正文，被修改项有期望全文，`change.sections` 中该项带 `before`
- 按该 identity 读取时 15 个 Section 均给出全文，每段正文只出现一次

#### 父节点变化

- Change 把 `change-sync` 从 `change-closure` 改挂到 `archive`，在 `decision-record-mechanism` 下新增 `decision-record`，移除 `collaboration-structure` 下的 `design-record`；其他 Element 的父节点不变
- 索引在三者之下依次写出 `~ parent: change-closure -> archive`、`+ parent: decision-record-mechanism`、`- parent: collaboration-structure`，`parentChanges` 为 3
- JSON 中三者的 `change.parent` 分别为 `{before: "change-closure", after: "archive"}`、`{after: "decision-record-mechanism"}`、`{before: "collaboration-structure"}`

#### 导出包含未改动的内容

- Change 只修改 `apply` 的一个 Section 并移除 `internal-agents`；`apply` 的其他 Section 和整个 `agent` 未改动
- `xirang expected demo --export ../demo-model` 写出全部 Element、Kind 与 Relationship：`elements/agent.md` 和 `elements/apply.md` 都有完整正文，被修改的 Section 只有期望内容；没有 `elements/internal-agents.md`
- 命令报告导出目录的绝对路径，项目内文件不变

#### 拒绝项目内或非空的导出目录

- 项目根为 `/work/app`，`/tmp/link` 是指向 `/work/app/docs` 的符号链接，`/tmp/used` 中已有一个文件
- 分别导出到 `/work/app/out`、`/tmp/link/out` 和 `/tmp/used`，三次都非零退出；项目不变，原有文件保留，没有新增文件
- Windows 上项目根为 `C:\work\app` 时，`C:\work\app\out` 被拒绝，不存在的 `D:\out` 可以导出

#### 导出中途失败

- 目录原本不存在，写出若干文件后磁盘空间不足
- 命令非零退出并报告原因，已写出的文件和新建的目录都被移除，不报告导出成功
