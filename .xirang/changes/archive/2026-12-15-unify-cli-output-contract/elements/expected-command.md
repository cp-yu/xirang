---
entity: element-declaration
identity: expected-command
operation: MODIFIED
kind: capability-specification
parent: deterministic-operations
title: "Expected Command"
definition: "Expected Command 定义 `xirang expected` 对活动 Change 的 Expected Semantic Model 的只读投影：默认只输出改动索引，按显式 identity 或显式 `--all` 输出期望状态内容，并以相对当前模型的 diff 呈现改动部分；它不写入项目文件、不修改模型或 Change、不持久化投影，也不替代 `validate --change` 的校验与预览。"
---

## ADDED Sections

### Section: Scope and Non-goals

`xirang expected` SHALL 只读投影指定活动 Change 的期望状态，不修改项目、模型或 Change，不持久化结果，也不替代校验或实体级差异预览。

### Section: Business Logic

`xirang expected <change> [identities...] [--all] [--json]` SHALL 使用与 `validate --change` 相同的编译器，对照 Formal 编译完整目标后投影。已初始化且无语义内容时使用有效空基准。

未给 identity 且未带 `--all` 时，命令 SHALL 只输出改动索引，不输出任何 Declaration、Contract、Kind 或 View 正文：

- 每个被改动对象一行，含 entity type、identity 与操作
- Element 行另列 Declaration 被改动的字段名，以及被改动 Section 的标题与操作，ADDED、MODIFIED、REMOVED 分别以 `+`、`~`、`-` 标记
- Relationship 行列出完整的 source、kind、target 与操作；Relationship 的 identity 即其全部内容，索引中已完整

索引不输出条目计数；有无改动只以条目列表是否为空判断。Delta 为空（包括只有 `.delta-noop` 标记）时，索引 SHALL 不含任何条目并以零退出：文本输出说明没有改动条目，JSON 的 `data.entries` 为空数组。

给出一个或多个 identity 时，命令 SHALL 只输出这些对象，按参数顺序呈现。参数可以是 Element、Element Kind、Relationship Kind 或 Authored View 的 identity；Relationship 不作为参数，其完整内容已在索引中。所选对象未被 Delta 改动时，输出其期望状态的完整内容并标明未改动。

Element 的输出 SHALL 包含：

- Declaration：kind、parent、title、definition 的期望值；被改动的字段以当前到期望的行级 diff 呈现；并列出期望状态下的 parent 与 children identities
- Contract：按期望顺序列出全部 Section。ADDED Section 给出全文；MODIFIED Section 给出带完整上下文的 unified diff，未变行只出现一次，`-` 行为当前内容、`+` 行为期望内容；未改动 Section 给出全文并标明未改动；REMOVED Section 列在期望 Section 之后，以 `-` 行给出当前原文

REMOVED Element SHALL 以 `-` 行给出其当前 Declaration 与 Contract。Element Kind 与 Authored View 给出期望内容，MODIFIED 部分以 diff 呈现，REMOVED 以 `-` 行给出当前内容。

`--all` SHALL 输出全部被改动对象的上述内容，等价于依次给出索引中的全部对象；Relationship 仍以三元组与操作呈现。

默认输出 SHALL 为供阅读的 Markdown 文本；`--json` SHALL 在 `data` 表达同一信息：entries（entity、identity、operation；Element 的 Declaration 字段与各 Section 的 title、operation 及当前与期望全文）。JSON 以当前与期望全文表达改动，不内嵌 diff 文本。文本输出中的差异 SHALL 按字段与 Section 的原值比较，不在比较前裁剪或规范化空白：当前值与期望值不同（包括仅末尾空白不同）时出现对应的 `-`/`+` 行，期望值保留其末尾空白。命令帮助只说明调用方式与参数：`<change>`、`[identities...]`、`--all` 与 `--json`；shell 补全 SHALL 对 `<change>` 位置参数补全活动 Change。

### Section: Edge Cases and Exception Handling

Delta 记法、operation、identity 冲突、目标校验错误或正式模型损坏时 SHALL 非零退出，按所选模式提供诊断，不输出期望内容或索引。Change 不存在或非活动时同样失败并给出可用 Change。`--all` 与 identity 互斥。同时存在多种同名实体时列出候选，要求 `<entity>:<identity>` 限定。当前与期望模型均无该对象时指出 identity。这些选择错误均非零退出，不返回其他对象的部分结果。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 空基准的首个 Change

- 已 setup、正式模型没有语义内容，活动 Change 含根 Kind 与唯一根
- 命令输出该 Change 的索引；按 identity 读取时给出期望内容，全部操作为 ADDED

#### Acceptance Case: 无效 Change

- Delta 中同一 identity 同时 ADDED 与 REMOVED
- 非零退出，默认 stderr 报告冲突且 stdout 为空；JSON 的 diagnostics 报告冲突，不含目标数据

#### Acceptance Case: 索引不含正文

- Change 修改 `authored-views` 的 definition，新增 `test-entity` 及其两个 Section，移除一条 Relationship
- 索引列出 `authored-views` 的 Declaration MODIFIED（definition），`test-entity` ADDED 及 `+` 标记的两个 Section 标题，以及被移除 Relationship 的完整三元组；不出现任何 definition 或 Section 正文

#### Acceptance Case: 空 Delta 的索引

- Change 只有 `.delta-noop` 标记
- 文本输出说明没有改动条目，`--json` 输出 `data.entries: []`，均以零退出，不输出计数

#### Acceptance Case: MODIFIED Section 的 diff

- 某 Element 的 Business Logic 被修改一行，其余 Section 未改动
- 输出中 Business Logic 标为 MODIFIED，仅该行以 `-`/`+` 成对出现，其余行只出现一次；其他 Section 给出全文并标明未改动

#### Acceptance Case: 跨类型同名

- `test-references` 同时是 Element 与 Relationship Kind 的 identity
- 只给 `test-references` 时报告歧义并列出 `element:test-references` 与 `relationship-kind:test-references`，非零退出

#### Acceptance Case: 仅末尾空白改变的字段

- Change 只在某 Element 多行 definition 的末行、或某 Authored View title 末尾增加两个空格
- 文本输出对该字段给出 `-` 当前行与 `+` 期望行，期望行保留两个末尾空格；JSON 的当前与期望值同样不同

## REMOVED Sections

### Section: 编译 Change 后投影目标

### Section: 默认输出改动索引

### Section: 按 identity 投影期望内容

### Section: 显式请求全部改动内容

### Section: 文本与 JSON 输出
