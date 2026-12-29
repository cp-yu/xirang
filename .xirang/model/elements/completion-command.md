---
identity: completion-command
parent: workspace-and-configuration
definition: 命令补全是息壤为 Zsh、Bash、Fish 和 PowerShell 提供的 `xirang` 输入辅助。补全脚本提供命令、选项和参数建议，在项目中还能按参数的用途查找 Change 和 Element。脚本的生成、安装和卸载由息壤负责，怎样触发、展示和选择建议由各 shell 负责。
---

## Contract

### Section: 选择 shell 和操作

`xirang completion --help` 列出三个子命令：`generate [shell]` 生成脚本，`install [shell]` 安装，`uninstall [shell]` 卸载。三者都可以显式指定 `zsh`、`bash`、`fish` 或 `powershell`。省略时，按以下顺序识别当前 shell：

1. `$SHELL` 非空时，依次检查整个路径是否包含 `zsh`、`bash` 或 `fish`，不区分大小写。使用第一个匹配的名称。三个名称都不匹配时，报告不支持该 shell，不再尝试其他依据。
2. `$SHELL` 未设置或为空时，只要 `$PSModulePath` 非空，就识别为 `powershell`，不限平台。

shell 名称无法解析，或显式指定、自动检测到的 shell 不受支持时，指出问题并列出支持的 shell。检测到不支持的名称时，保留该名称。无法自动检测时，提示显式指定。以上错误都以 1 退出。

`generate` 默认只向 stdout 写入完整脚本，可以直接重定向。JSON 模式返回同一份完整脚本。安装和卸载按[结果与诊断](element:results-and-diagnostics)返回必要的生效指引、警告和错误。安装时显式请求 `--verbose`，还返回安装详情。不附成功装饰或重复的创建回执，无必要结果和诊断时默认静默。

### Section: 各 shell 的原生补全

脚本使用各 shell 自己的补全、转义和导航方式，不改变按键行为。

| shell | 触发和展示 | 适用环境 |
|---|---|---|
| Zsh | 按一次 Tab 打开交互菜单，用 Tab 或方向键选择。 | 自动支持 Oh My Zsh 的增强菜单样式。 |
| Bash | 连按两次 Tab，建议以空格分隔或分栏显示。 | 支持 bash-completion v1 和 v2。 |
| Fish | 按一次 Tab，预览自动建议，使用原生配色和说明对齐方式。 | 按条件提供补全，自动利用 Fish 的内置缓存。 |
| PowerShell | 按 Tab 在原生补全界面中循环选择。 | 支持 Windows PowerShell 5.1 和 PowerShell Core 7 及以上版本。 |

四种 shell 的命令、选项、动态建议和错误信息一致。可以隔离环境变量和文件系统，在临时目录中分别核对四种 shell 的检测、生成与安装，不改动用户实际的 shell 配置。

### Section: 脚本覆盖的命令和参数

生成或安装时，以当时 `xirang` 实际提供的公开命令为准。脚本覆盖各层命令、位置参数、选项及其说明，保留子命令层级和选项的长短写法。选项限定了取值时，不要求每种脚本都列出全部可选值。隐藏的命令和选项、否定形式的选项、自动添加的 `--help` 和 `--version` 不列入建议。

位置参数按完整命令路径和参数位置提供相应的建议。只有明确指定了用途的位置参数才据此查找项目内容。仅仅接受位置参数，不表示该参数就是 Change 名称或 Element 标识。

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

### Section: 安装、重装与卸载的边界

安装只向所选 shell 登记的路径写入脚本，缺少所需目录时创建并继续安装。重装时，目标脚本内容相同就跳过重写，不同则先备份再更新。两种情况都不询问是否重装。

卸载要有用户确认或显式的 `--yes`。默认交互模式未提供 `--yes` 时先询问，未获确认就取消。JSON 模式下卸载必须提供 `--yes`，缺少时按[交互与授权规则](element:results-and-diagnostics)拒绝。

卸载只移除对应脚本和受管的配置内容，保留用户内容，不按名称模式删除文件。卸载目标不存在时，指出所选 shell 尚未安装补全，提示核对选择，以 1 退出。操作权限不足时，指出权限问题，建议使用合适的权限或其他安装方式，以 1 退出。

### Section: Zsh 的脚本和搜索路径

设置了 `$ZSH` 或存在 `~/.oh-my-zsh/` 目录时，按 Oh My Zsh 安装，否则按标准 Zsh 安装。

- Oh My Zsh：写入 `~/.oh-my-zsh/custom/completions/_xirang`。必要时更新 `~/.zshrc`，使 `~/.oh-my-zsh/custom/completions` 位于 `$fpath` 中。
- 标准 Zsh：写入 `~/.zsh/completions/_xirang`。在 `~/.zshrc` 中按缺少的内容分别补上 `fpath=(~/.zsh/completions $fpath)` 和 `autoload -Uz compinit && compinit`。

用受管标记维护所需配置。需要使改动生效时，只提示运行 `exec zsh` 或重启终端。用户拒绝卸载时，提示已取消。确认卸载后移除对应的 `_xirang`，按标记移除 `~/.zshrc` 中受管的 `fpath` 改动。

### Section: Bash 的脚本和加载方式

安装时在以下位置检测 bash-completion：

- `/usr/share/bash-completion`
- `/usr/local/share/bash-completion`
- `/opt/homebrew/etc/bash_completion.d`
- `/usr/local/etc/bash_completion.d`
- `/etc/bash_completion.d`

将脚本写入 `~/.local/share/bash-completion/completions/xirang`，在 `~/.bashrc` 中用 `# Xirang:START` 和 `# Xirang:END` 标出加载该文件的 `source` 内容。未检测到 bash-completion 时，发出警告并建议 `brew install bash-completion@2`。需要使改动生效时，只提示运行 `exec bash` 或重启终端。

确认卸载后，从 bash-completion 的补全目录或 `~/.bash_completion.d/` 移除对应文件，按标记移除 `~/.bashrc` 中受管的加载内容。

### Section: Fish 的补全目录

安装时将脚本写入 `~/.config/fish/completions/xirang.fish`。确认卸载后移除该文件，无需修改 Fish 的配置文件。

### Section: PowerShell 的手动导入

按 `PROFILE` 环境变量或平台默认路径定位脚本目录。只管理 `XirangCompletion.ps1`，安装、重装和卸载都不读取、执行、创建或修改 PowerShell 用户配置，也不依赖本机有可调用的 PowerShell。

安装和重装都提供可按实际路径加载脚本的命令，提示用户自行添加导入。确认卸载后只删除脚本，提示用户从使用它的配置中自行移除导入。文本和 JSON 两种结果都提供所需指引。

### Section: Key Examples

#### 同名的校验命令与 Candidate 子命令

为任一支持的 shell 生成脚本，`xirang setup`、`xirang check`、`xirang model check` 和 `xirang record check` 都在相应层级。输入 `xirang candidate` 后请求补全，得到 `init`、`status`、`check` 和 `promote`。继续补全时，`init` 提供选择起点的选项，`check` 包括 `--json`，`promote` 包括 `--digest`。

#### 同一子命令的两个位置参数

`xirang quality` 下的 `baseline`、`assign`、`open`、`import`、`skip-opt`、`changed-files` 和 `status` 都有各自的选项。它们的第一个位置参数与顶层 `xirang check` 和 `xirang status` 一样建议普通活动 Change。`xirang quality assign` 的第二个位置参数则按[委派](element:delegation)用途建议 `review` 和 `opt`。

#### PowerShell 配置路径含空格

在 Windows 上运行 `xirang completion install powershell --verbose --json`。即使路径包含空格，安装详情和导入指引仍指向同一实际脚本，按指引加载即可启用补全。即使用户配置中有多行字符串、注释、残缺标记或对同一脚本的其他导入，重装和确认卸载都保留原件；卸载只移除脚本。

#### 选择了 Change 的读取

`xirang model get-elements --change test-change-derived-view test-` 不建议 Element 标识。输入完整的 `test-entity` 后仍能读到只在预期模型中存在的内容。
