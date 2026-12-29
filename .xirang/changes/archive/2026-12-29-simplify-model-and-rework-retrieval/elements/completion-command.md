---
identity: completion-command
---

## MODIFIED Sections

### Section: 项目中的动态建议

脚本通过 `__complete` 的默认协议取得动态建议。按[当前项目](element:workspace)查找，结果缓存 2 秒。当前目录不是息壤项目时，`__complete` 静默失败，不给出项目建议。此时只提供脚本内置的命令和选项补全。

| 参数用途 | 建议范围 |
|---|---|
| 普通 Change 名称，如 `xirang show`、`xirang check` 和 `xirang status` 的第一个位置参数 | 只列出有 `proposal.md` 的活动 Change，不列归档目录或历史项。 |
| `xirang model` 下的 `--change` 值 | 按普通 Change 名称提供活动 Change 建议。 |
| Element 的 identity，如 `xirang model get-elements` 的位置参数或直接查询的 `--element` 值 | 按参数用途从 current Semantic Model 取得。已指定 Change 时不建议 Element 标识，也不回退到当前标识。`xirang model show-diff` 不补全比较对象。 |
| `xirang archive` 的位置参数 | 所有合法的活动 Change 目录，包括没有 `proposal.md` 的目录，以及交付和放弃两类历史中已稳定完成的项。排除已撤回的归档和保留名 `archive`。使用不带日期的原名，按名称去重，同名时活动 Change 优先。 |

四种 Shell 都提供模型命令、选项和上述基础建议。补全不编译 Semantic Delta，不从 Candidate、历史或 Expected Semantic Model 取 Element 标识。没有建议不限制实际接受的输入。

[归档](element:archive)建议还受完成状态限制。只要任一历史位置有同名未完成标记，`xirang archive` 的位置参数就不建议这个名称，带日期的历史补全也不建议它的回执；其他名称不受影响。读取期间发现归档已撤回时，这两处都不回退到同名旧回执。

PowerShell 脚本提供 `Get-XirangChanges`、`Get-XirangArchiveChanges` 和 `Get-XirangContracts`，分别取得普通 Change 名称、归档参数和带 Contract 的 Element 标识。组合建议也使用各自对应的结果。

### Section: Key Examples

#### 同名的校验命令与 Candidate 子命令

为任一支持的 shell 生成脚本，`xirang setup`、`xirang check`、`xirang model check` 和 `xirang record check` 都在相应层级。输入 `xirang candidate` 后请求补全，得到 `init`、`status`、`check` 和 `promote`。继续补全时，`init` 提供选择起点的选项，`check` 包括 `--json`，`promote` 包括 `--digest`。

#### 同一子命令的两个位置参数

`xirang quality` 下的 `baseline`、`assign`、`open`、`import`、`skip-opt`、`changed-files` 和 `status` 都有各自的选项。它们的第一个位置参数与顶层 `xirang check` 和 `xirang status` 一样建议普通活动 Change。`xirang quality assign` 的第二个位置参数则按[委派](element:delegation)用途建议 `review` 和 `opt`。

#### PowerShell 配置路径含空格

在 Windows 上运行 `xirang completion install powershell --verbose --json`。即使路径包含空格，安装详情和导入指引仍指向同一实际脚本，按指引加载即可启用补全。即使用户配置中有多行字符串、注释、残缺标记或对同一脚本的其他导入，重装和确认卸载都保留原件；卸载只移除脚本。

#### 选择了 Change 的读取

`xirang model get-elements --change test-change-derived-view test-` 不建议 Element 标识。输入完整的 `test-entity` 后仍能读到只在预期模型中存在的内容。
