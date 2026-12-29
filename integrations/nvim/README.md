# Xirang Neovim Review

Copy `lua/xirang/review.lua` into your Neovim configuration and load it with:

```lua
require('xirang.review').setup()
```

The `xirang` executable on `PATH` must support `xirang show <change> --editor --json` and `xirang delta writeback`. Run `:XirangReview [change]` to review a named active Change, or omit the name to choose one. The review opens in its own tab. The left list groups Semantic Delta sources under `elements/` and `relationships/` and lists existing Change Plan files. Use `j`/`k` or the arrow keys to move within the list, and `<Tab>`/`<S-Tab>` to switch entries from the list or either comparison pane. Entries show `+` for added, `~` for modified, `-` for removed, and `*` for mixed operations or no actual change. The left pane shows the complete current model file; the right pane shows the complete Expected Semantic Model file. For a Relationship Kind that means its definition and all its Relationship instances on each side, even when only one entry changed. A pane is empty when there is no such file on that side. Change Plan entries use a single reading pane. Press `<CR>` to expand or collapse a group, `e` to open the selected source file, and `r` to refresh.

The integration watches the selected Change and `.xirang/model/`, and refreshes after Neovim writes to either tree. If refreshes overlap, an older result never replaces a newer one. If the Change becomes invalid, the outdated comparison is removed and a message explains why; unsaved drafts are kept. If it is invalid when you first open it, no review tab is created. The global quickfix list is not used. `closeCurrent()` closes the current tab only when it belongs to a Xirang Review session and returns `false` otherwise. Consumers with an existing close mapping can call it first and retain their existing fallback (for example, closing a managed Quickfix tab). To configure a non-default executable or project root, call `setup({ cli = { '/path/to/xirang' }, cwd = '/path/to/project' })`.

在右侧执行 `:write` 时，插件通过标准输入向 `xirang delta writeback <change> --source <source-path> --json` 提交完整的 Expected Semantic Model 文件。CLI 只写回 Element 的 `definition`、`tags`、`note` 和 Contract Sections。Section 支持增删、改名及正文（含示例）编辑。删除 `tags` 或 `note` 字段即移除该字段；`tags: []` 则保留一个空集合。仅调整标签大小写或顺序不构成修改。标识、父级、Relationship Kind 声明和 Relationship 实例等其他编辑不写回；状态栏会提示忽略项，刷新后恢复原有语义。整个 Change 通过校验后才替换选定的 Semantic Delta 源文件；保存失败保留右侧草稿和原文件。左侧 current Semantic Model 与 Change Plan 只读。

保存成功会复用当前 tab 和 buffers，保持选中文件、焦点、光标、视口、列表分组与宽度；内容缩短时光标落在有效位置。未保存的草稿按文件保留，刷新及保存期间继续输入的内容不会被覆盖。多次成功保存以最后一次为准，无版本冲突门禁。编辑写回要求 CLI 与插件同时更新到支持此命令和源文件级投影的版本。

Run the standalone headless checks from the repository root with `nvim --headless -u NONE -l integrations/nvim/tests/run.lua list|compare|refresh|close|windows-paths|save|save-race|context`.

使用 lualine 等状态栏插件时，可添加组件 `function() return vim.b.xirang_review_status or '' end` 呈现保存结果，避免状态栏重绘覆盖忽略项或失败提示。更新本集成时须同步实际 Neovim 配置中的 `lua/xirang/review.lua`；使用全局链接的 CLI 时，仅构建 CLI 不会更新该文件。
