---
entity: element-declaration
identity: expected-semantic-model
kind: element
parent: semantic-delta
definition: "Expected Semantic Model 是 current Semantic Model 与一个活动 Change 的 Semantic Delta 共同确定的完整模型。它表达该 Change 交付后项目应该是什么，供用户和 Agent 查看改动、理解改动后的语义或检索整个模型。它是从两者推导的结果，不是另一份 Change 制品。"
---

## Contract

### Section: 读取一个活动 Change 的预期内容

`xirang expected <change> [identities...] [--all] [--export <directory>] [--json]` 先按 [Change 校验](element:change)所用的 [Semantic Delta 规则](element:semantic-delta)，对照同一份 current Semantic Model 核对全部 Entry，合成完整的 Expected Semantic Model，再从中取出请求的内容。

Agent 按[模型读取](element:model-reading)选择能回答当前问题的最小范围。需要先确定改动涉及哪些对象时，先看改动索引，再按需读取有关对象。

改动索引、详情和快照都由 `xirang expected` 提供。索引和详情中的差异都按实体类别和 identity 标识对象，不附带存储分区信息。

`xirang expected` 不替代 `xirang check <change>`，不修改项目、模型或 Change。只有显式导出才保存结果。输入不变时，默认模式与 JSON 模式的标识、操作类型、计数和诊断一致，遵循[共同的结果与诊断规则](element:results-and-diagnostics)。命令帮助只说明上述调用方式与参数；[命令补全](element:completion-command)在 `<change>` 位置提供活动 Change。

外部工具可以读取活动 Change 改动前后的完整模型，并把微调写回 Semantic Delta。

### Section: 默认只列改动索引

不给 identity、`--all` 或 `--export` 时，返回 Change 名、改动索引和对象级计数。索引列出实际改动，区分新增、修改和移除，不含任何 Declaration、Contract 或 Kind 正文。文本给出操作标记的图例。标为修改的对象至少有一项具体改动。

- Element 列出改变的 Declaration 字段名，以及每个改动的 Section 的标题和操作类型。只改 Section 也算修改了该 Element，声明标为未改动，改动字段列表为空。
- 只有父级发生变化时才列父级信息。新增 Element 只列新父级，移除只列原父级，改挂同时列出原父级和新父级。Project Root 标明没有父级。
- Element Kind 列出改动的字段名。
- Relationship 列出操作类型和完整的有向三元组。标识本身就是它的全部内容。

计数包括改动对象总数，新增、修改和移除的对象数，以及新增、移除或改挂的 Element 合计数。最后一项即使为零也列出，表示层级没有变化。是否有改动看对象列表是否为空。空 Delta，包括只含 `.delta-noop` 的 Change，查询成功，明确没有改动，列表为空，各项计数为零。

### Section: 按标识读取与展开全部改动

显式给出一个或多个 identity，只按参数顺序返回所选对象。可以选 Element、Element Kind 或 Relationship Kind。未被 Delta 改动的对象标为 `UNCHANGED`，仍返回完整的预期内容。Relationship 不作为参数；使用 `--all` 时，依次返回索引中的全部对象，包括 Relationship 的三元组和操作类型。

详情保留索引中各项信息及其含义，另给出预期内容、改动前的原文和 Element 的层级位置。

- Element 给出 Declaration 的 Kind、父级和 Definition，以及按预期顺序排列的全部 Section，并标明各自是否改动。按 identity 读取时每个 Section 都给出全文。`--all` 只对未改动的 Section 省略正文，保留标题，标明未改动且未包含正文。每段正文只出现一次。
- Kind 给出预期的声明。被移除的对象没有预期内容，给出当前原文。
- Element 的层级位置以 Expected Semantic Model 为准，列出父级、全部子级以及已移出的子级。对每个子级标明新归入、已移出或归属未变。这是导航信息，不是改动清单；归属变化与子级自身的操作类型是两件事。

### Section: 怎样比较改动前后的内容

只对发生改动的部分呈现差异。按字段和 Section 的原值比较，比较前不裁剪或规范化空白，保留末尾空白。只有修改或移除的字段、Section 附当前原文，新增或未改动的部分不附原值。

- 文本中，新增给出全文，修改用带完整上下文的 unified diff 表示。未变行只出现一次，`-` 行是当前内容，`+` 行是预期内容。每个 Section 只列一次标题。移除的 Section 排在预期保留的所有 Section 之后，以 `-` 行给出原文。移除整个 Element 时给出当前 Declaration 和 Contract，移除 Element Kind 时给出当前内容，均用 `-` 行。
- JSON 直接给出当前原文与预期全文，不内嵌 diff 文本。

### Section: 无法确定模型或所选对象

以下情形均以非零退出，按所选模式报告诊断，不返回索引、预期内容或其他对象的部分结果：

- Change 不存在或不活动：列出可用的 Change。
- current Semantic Model 损坏，Delta 记法、操作类型或 identity 有误或冲突，或完整的 Expected Semantic Model 校验失败：指出实际问题。
- identity、`--all` 和 `--export` 中同时使用两种或更多选择方式。
- 按未限定类别的 identity 读取时，在 current Semantic Model 和 Expected Semantic Model 中合计匹配到不同类别的多个对象：在诊断的结构化字段中列出候选，要求以 `<entity>:<identity>` 限定。
- current Semantic Model 和 Expected Semantic Model 中都没有该对象：指出请求的 identity，并给出实际存在的相近 identity。

### Section: 导出完整快照

`--export <directory>` 把完整的 Expected Semantic Model 写到调用方指定的项目外目录，供任意工具检索。快照按 `.xirang/model/` 的格式组织为 `metamodel/`、`elements/` 和 `relationships/` 三个分区。包含未改动的对象与 Section，不含被移除的对象、改动前的内容或没有语义的未知顶层键。快照不随 Delta 更新。

相对路径按调用时的当前目录解析。以解析符号链接后的实际位置判断，目录必须在当前检出的项目根目录之外。Windows 上与项目分处不同盘符就属于项目外。目录已存在时必须为空；不存在时连同缺少的上级目录一起创建。

只有完整模型和目录检查都通过后才开始写入。路径位于项目内、非空、不是目录或无法访问时，指出路径和原因，非零退出，不写任何文件。调用方负责保持目录及其上级路径稳定；命令不保证抵御其他进程并发替换目录，发现路径已被替换时停止并报错。

写入中途失败时，非零退出，报告原因，逐一移除本次创建的文件和目录，不触及其他内容。移除失败时，诊断列出残留路径。进程被强制终止时可能留下不完整的内容；目录非空时不能直接用于再次导出。只有命令成功才代表快照完整，此时返回 Change 名和导出目录的绝对路径。

### Section: Key Examples

#### 从空模型读取第一个 Change

项目已初始化但没有语义内容。活动 Change 声明了项目自己的根 Kind 和唯一的 Project Root。默认查询列出索引，按 identity 读取能得到完整的预期内容，操作类型全是 `ADDED`。

#### 空 Delta 和无效 Delta

Change 只有 `.delta-noop` 时，文本给出 `No change entries.`，JSON 的 `data.objects` 为空列表，所有计数均为零，两种模式都成功。

Delta 同时新增和移除同一类别、同一 identity 的对象时，命令非零退出，默认模式的 stdout 为空，stderr 报告冲突；JSON 模式只报告失败和诊断，不含模型数据。

#### 对象数不是 Section 数

Change 修改 `arch-search` 的 `definition`，新增 `test-entity` 和它的两个 Section，移除一条 Relationship。索引列出三个对象：标明 `arch-search` 修改了哪个字段，列出新增 Element 及两个带 `+` 的 Section 标题，并给出被移除的完整三元组。没有 Definition 或 Section 正文。

#### 只改一个 Section 的一行

一个 Element 有 15 个 Section，只改了其中一个的一行。索引标明该 Element 为 `MODIFIED`，文本中 `declaration: unchanged`，只列出一个带 `~` 的 Section 标题，没有父级改动信息，`parentChanges` 为 0。

按 identity 读取时，15 个 Section 都有全文。文本中只有改动的那一行以 `-` 和 `+` 成对出现，其余行只出现一次。`--all --json` 仍列出 15 个 Section，其中 14 个标为 `included: false` 且没有正文，修改的那个有预期全文和改动前的原文。

#### 只改末尾的空格

给单行 Definition 的末尾，或多行 Definition 最后一行的末尾，加两个空格。文本列出 `-` 原行和 `+` 新行，后者保留两个空格。JSON 中原值与预期值也相差这两个空格。

#### 跨类别同名

`review` 既是 Element 又是 Relationship Kind 的 identity。只给这个名称，命令非零退出，列出 `element:review` 和 `relationship-kind:review`。

#### 层级位置和改动计数

在 `store` 下新增 `inventory`，把 `billing` 从 `store` 改挂到 `accounts`，再从 `tools` 下移除 `report`，其余归属不变。索引为三者分别列出新父级、原父级和新父级、原父级，`parentChanges` 为 3。

读取 `store` 时，子级列表中 `inventory` 标为新归入，`billing` 标为已移出，文本分别用 `(+)` 和 `(-)` 表示。其余子级标为归属未变。未改变的子级不进入改动清单。

#### 导出没有改动的整个分支

`demo` 只修改 `apply` 的一个 Section 并移除另一个 Element，`agent` 未变。`xirang expected demo --export ../demo-model` 成功后，`elements/agent.md` 和 `elements/apply.md` 都有完整正文，修改的 Section 只有新内容，被移除的 Element 没有文件。命令返回目录的绝对路径，项目内文件不变。

#### 新建目录后磁盘空间不足

导出目录原本不存在。写出几个文件后磁盘空间不足，命令非零退出，报告原因，移除已写出的文件和新建的目录，不报告导出成功。

#### 导出路径的实际位置

项目根目录为 `/work/app`，`/tmp/link` 指向 `/work/app/docs`，`/tmp/used` 中已有文件。分别导出到 `/work/app/out`、`/tmp/link/out` 和 `/tmp/used`，三次都失败，原文件保留，没有新增文件。Windows 上项目根目录为 `C:\work\app` 时，`C:\work\app\out` 被拒绝，不存在的 `D:\out` 可以使用。
