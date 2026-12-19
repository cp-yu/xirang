---
entity: element-declaration
identity: neovim
kind: capability-specification
parent: interaction-surfaces
title: Neovim
definition: Neovim 是面向 Xirang 用户的编辑器内文本交互界面，独立建模以承载在 Neovim 中审阅活动 Change 的交互职责。它包含 Change Delta 文件的模型前后对比、Change Plan 阅读及返回源文件编辑的导航；不负责 Semantic Delta 编译、模型持久化或 Web 的图形化浏览，也不构成规范性语义来源。它与提供确定性操作的 CLI、提供浏览器可视化浏览的 Web 相区别。
---

## MODIFIED Sections

### Section: Key Examples

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### 修改 Definition

- 用户修改可见 Element 的 `definition` 并保存
- CLI 将完整目标 Definition 写回对应的 Element Declaration `MODIFIED` Entry

#### 微调或删除 Section 内容

- 用户修改 Section 正文（包括示例）或删除 Section 中部分内容并保存
- CLI 将该 Section 写为 `MODIFIED`

#### 增加、删除或改名 Section

- 用户新增完整 Section、删除整个 Section，或修改现有 Section 标题并保存
- 新 Section 写为 `ADDED`，删除的 Section 写为 `REMOVED`，标题修改写为旧 Section `REMOVED` 与新标题 Section `ADDED`

#### 混合支持与不支持编辑

- 用户同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
- CLI 保存支持的修改，忽略其它修改
- Neovim 在 status bar 提示被忽略的修改，成功刷新后显示 CLI 接受的目标内容

#### 保存无效目标

- CLI 拒绝写回并返回错误诊断
- Neovim 保留用户的右侧草稿，左侧仍不可编辑

#### 刷新先后与无效输入

同一 Change 连续更新，较晚启动的投影先完成。早请求随后返回不得覆盖它。再次刷新发现目标无效时撤下过期对比并提示，保留未保存草稿；首次即无效时不创建审阅 tab。

#### 无数据写回与视图状态

退出 0 且 stdout 是 `{"success":true}`，在原 tab 刷新接受的投影。保留文件、窗格、左右光标与视口、展开状态和列表宽度，缩短的内容将光标限制在有效范围。
