---
entity: element-declaration
identity: neovim
operation: MODIFIED
kind: capability-specification
parent: interaction-surfaces
title: "Neovim"
definition: "Neovim 是面向 Xirang 用户的编辑器内文本交互界面，独立建模以承载在 Neovim 中审阅活动 Change 的交互职责。它包含 Change Delta 文件的模型前后对比、Change Plan 阅读及返回源文件编辑的导航；不负责 Semantic Delta 编译、模型持久化或 Web 的图形化浏览，也不构成规范性语义来源。它与提供确定性操作的 CLI、提供浏览器可视化浏览的 Web 相区别。"
---

## ADDED Sections

### Section: Scope and Non-goals

Neovim SHALL 为活动 Change 提供编辑器内的文本审阅、源文件导航与授权的目标微调，不负责编译，不将投影直接写成正式模型。

### Section: Business Logic

Neovim SHALL 为一个活动 Change 提供独立审阅 tab 与不影响全局 quickfix 列表的左侧文件列表。列表 SHALL 按 Delta 分区分组且可展开，列出 Change 中实际存在的全部 Delta 文件，并列出实际存在的 `proposal.md`、`design.md` 与 `tasks.md`。用户 SHALL 可通过 `<Tab>` 与 `<S-Tab>` 在列表条目间切换。

- Delta 文件按 `elements/`、`metamodel/`、`relationships/` 与 `views/` 分组。
- Plan 文件作为 Change 专属条目呈现，不混入全局 quickfix 或 Change 之外的内容。

Neovim SHALL 将 Delta 源文件对应的模型内容呈现为左右两栏：左侧是当前 Semantic Model 对应的完整内容且只读，右侧是应用整个 Change 后 Expected Semantic Model 对应的完整内容且可编辑，并自动执行文本 diff。两侧 SHALL 使用一致的展示规范化。Delta 文件自身的差量内容 SHALL NOT 被误作完整目标模型内容。Plan 文件 SHALL 单栏只读呈现。

- Relationship Delta 文件与其它 Delta 文件使用相同对比方式；关系文件包含多条操作时，两侧呈现对应的完整关系容器。
- ADDED 对象的当前侧为空，REMOVED 对象的目标侧为空。
- Expected Semantic Model 使用 Neovim 内存缓冲区承载编辑；临时投影不直接覆盖 Delta 源文件，Formal Semantic Model 不接受写入。

选择、审阅和写回 SHALL 分别通过 `list`、`show --review` 与 `delta writeback` 的 JSON 模式执行。每次解析一个完整 stdout 对象，按退出码与 success 判断调用结果。选择读取 `data.changes`，审阅读取 `data` 中完整模型与 Plan，写回通过标准输入提交完整目标。

用户 SHALL 能从审阅条目跳转至对应的真实 Change 源文件编辑。Change 源文件保存或当前 Semantic Model 变化后，Neovim SHALL 自动重新取得审阅投影并更新文件列表与对比内容。通过右侧 Expected Semantic Model 保存成功后，Neovim SHALL 在现有审阅 tab 内刷新投影，并保留当前 Delta 源文件、焦点窗格、左右光标与视口位置、列表展开状态及宽度；重新呈现后的光标位置 SHALL 限制在有效范围内。跳转目标是真实 Delta 或 Plan 文件。较早开始的异步投影不得覆盖较新的结果。

保存右侧完整目标时，CLI 将受支持的 definition 和 Contract Section 修改写回对应 Delta；新增、修改、删除分别表达为 ADDED、MODIFIED、REMOVED，改名为旧标题移除和新标题新增。写回成功无需 data；存在 `data.ignoredChanges` 时在 status bar 报告忽略字段。

### Section: Edge Cases and Exception Handling

查询失败或缺少必要投影时 SHALL 显示具体失败，不使用部分内容。首次无效不创建审阅 tab，仅在消息区提示；已打开后无效则撤下过期对比并提示。非零退出时从统一结果的 `diagnostics` 取得原因。写回被拒绝或无法确认成功时保留右侧草稿供重试，不以旧投影覆盖。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 修改 Definition

- 用户修改可见 Element 的 `definition` 并保存
- CLI 将完整目标 Definition 写回对应的 Element Declaration `MODIFIED` Entry

#### Acceptance Case: 微调或删除 Section 内容

- 用户修改 Section 正文、Acceptance Cases 或删除 Section 中部分内容并保存
- CLI 将该 Section 写为 `MODIFIED`

#### Acceptance Case: 增加、删除或改名 Section

- 用户新增完整 Section、删除整个 Section，或修改现有 Section 标题并保存
- 新 Section 写为 `ADDED`，删除的 Section 写为 `REMOVED`，标题修改写为旧 Section `REMOVED` 与新标题 Section `ADDED`

#### Acceptance Case: 混合支持与不支持编辑

- 用户同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
- CLI 保存支持的修改，忽略其它修改
- Neovim 在 status bar 提示被忽略的修改，成功刷新后显示 CLI 接受的目标内容

#### Acceptance Case: 保存无效目标

- CLI 拒绝写回并返回错误诊断
- Neovim 保留用户的右侧草稿，左侧仍不可编辑

#### Acceptance Case: 刷新先后与无效输入

同一 Change 连续更新，较晚启动的投影先完成。早请求随后返回不得覆盖它。再次刷新发现目标无效时撤下过期对比并提示，保留未保存草稿；首次即无效时不创建审阅 tab。

#### Acceptance Case: 无数据写回与视图状态

退出 0 且 stdout 是 `{"success":true}`，在原 tab 刷新接受的投影。保留文件、窗格、左右光标与视口、展开状态和列表宽度，缩短的内容将光标限制在有效范围。

## REMOVED Sections

### Section: 浏览 Change 内容

### Section: 对比 Semantic Delta 对应的完整模型内容

### Section: 定位源文件并刷新审阅

### Section: 保存 Expected Semantic Model 微调
