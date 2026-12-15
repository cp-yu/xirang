---
entity: element-declaration
identity: completion-command
operation: MODIFIED
kind: capability-specification
parent: cli
title: "Completion Command"
definition: "Completion Command 定义 `xirang completion` 为 Zsh、Bash、Fish 与 PowerShell 生成/安装/卸载 shell completion 的行为：native shell 行为集成、命令结构、shell 检测、基于运行时命令树的 completion 生成、动态 completion 与错误处理。"
---

## ADDED Sections

### Section: Scope and Non-goals

`xirang completion` SHALL 为 Zsh、Bash、Fish 与 PowerShell 生成、安装及卸载补全。脚本使用各 shell 原生触发、展示、导航和转义方式，不接管用户交互。

### Section: Business Logic

`generate`、`install`、`uninstall` SHALL 支持指定 shell 或自动检测。未指定时从 SHELL 检测，Windows 可依据 PSModulePath 识别 PowerShell。命令树由运行时反射取得，覆盖当前命令、参数和描述，不暴露退役命令。动态建议区分普通活动 Change、正式模型 identity 和归档位置参数；保留 shell 使用的 `__complete` 默认协议。

`generate` 默认 stdout 只交付完整脚本，JSON 在 `data.script` 交付。安装与卸载默认无必要结果、无诊断时静默；JSON 服从单对象契约，必要的重新加载指引和显式 `--verbose` 请求的安装详情随结果交付，真实警告和错误按模式提供。不输出成功装饰或重复创建回执，非交互不显示进度。

### Section: Edge Cases and Exception Handling

显式 shell 不受支持、无法检测、操作权限不足或卸载目标不存在时 SHALL 以 1 退出并指引合法选择或解决方式。缺少配置目录时按安装目标创建。项目外动态查询不输出项目建议，保留静态补全。默认交互卸载未确认则取消；JSON 缺少必要确认时非零退出，不询问、不修改。不以 JSON 模式代替 `--yes`。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: Zsh native completion

- generating Zsh completion scripts
- use Zsh completion system with `_arguments`, `_describe`, and `compadd`
- completions SHALL trigger on single TAB (standard Zsh behavior)
- display as an interactive menu that users navigate with TAB/arrow keys
- support Oh My Zsh's enhanced menu styling automatically

#### Acceptance Case: Bash native completion

- generating Bash completion scripts
- use Bash completion with `complete` builtin and `COMPREPLY` array
- completions SHALL trigger on double TAB (standard Bash behavior)
- display as space-separated list or column format
- support both bash-completion v1 and v2 patterns

#### Acceptance Case: Fish native completion

- generating Fish completion scripts
- use Fish's `complete` command with conditions
- completions SHALL trigger on single TAB with auto-suggestion preview
- display with Fish's native coloring and description alignment
- leverage Fish's built-in caching automatically

#### Acceptance Case: PowerShell native completion

- generating PowerShell completion scripts
- use `Register-ArgumentCompleter` with scriptblock
- completions SHALL trigger on TAB with cycling behavior
- display with PowerShell's native completion UI
- support both Windows PowerShell 5.1 and PowerShell Core 7+

#### Acceptance Case: No custom UX patterns

- implementing completion for any shell
- do NOT attempt to customize completion trigger behavior
- do NOT override shell-specific navigation patterns
- ensure completions feel native to experienced users of that shell

#### Acceptance Case: Available subcommands

- user executes `xirang completion --help`
- display available subcommands:
- `generate [shell]` - Generate completion script for a shell (outputs to stdout)
- `install [shell]` - Install completion (auto-detects or requires explicit shell)
- `uninstall [shell]` - Remove completion (auto-detects or requires explicit shell)

#### Acceptance Case: Detecting Zsh from environment

- no shell is explicitly specified
- read the `$SHELL` environment variable and extract the shell name
- validate the shell is one of: `zsh`, `bash`, `fish`, `powershell`
- throw an error if the shell is not supported

#### Acceptance Case: Detecting PowerShell from environment

- `$PSModulePath` environment variable is present
- detect shell as `powershell`

#### Acceptance Case: Detecting Bash from environment

- `$SHELL` contains `bash` in the path
- detect shell as `bash`
- proceed with bash-specific completion logic

#### Acceptance Case: Unsupported shell detection

- shell path indicates an unsupported shell
- throw error: "Shell '<name>' is not supported. Supported shells: zsh, bash, fish, powershell"

#### Acceptance Case: Detecting Fish from environment

- `$SHELL` contains `fish` in the path
- detect shell as `fish`
- proceed with fish-specific completion logic

#### Acceptance Case: 所有 shell 暴露当前 commands

- 为 Zsh、Bash、Fish 或 PowerShell 生成 completion
- output SHALL 包含 `setup`
- SHALL 包含 `candidate` 及其 `init`、`status`、`validate`、`promote` subcommands
- SHALL NOT 包含退役命令名
- SHALL 包含每个 current command 的 flags 与 descriptions

#### Acceptance Case: Generated script 保持 shell-native

- 为任一 supported shell 生成 completion
- SHALL 保持该 shell 的 native completion primitives、escaping 和 interaction behavior
- SHALL 从 runtime command introspection 获取 command definitions

#### Acceptance Case: Candidate subcommand completion

- 用户输入 `xirang candidate <TAB>`
- shell SHALL 建议 `init`、`status`、`validate`、`promote`
- `init` SHALL complete its starting-point options
- `validate` SHALL complete `--json`
- `promote` SHALL complete `--digest`

#### Acceptance Case: 普通 Change ID 与 Formal Element identity

- 普通 Change ID SHALL 仅建议具有 `proposal.md` 的活动 Change，不包含归档目录或历史项
- Element identity SHALL 来自 Formal Semantic Model，不从 Candidate 或历史推断

#### Acceptance Case: 归档参数补全

- `archive` 的位置参数 SHALL 建议合法的活动 Change（包括未编写 `proposal.md` 的活动目录）及交付与放弃历史中的稳定完成项，不建议保留名称 `archive`
- 建议 SHALL 使用无日期的原 Change 名，去重；同名活动 Change 优先于已完成历史
- 任一历史位置存在同名未完成标记时，归档参数补全 SHALL 不建议该名称，带日期的历史补全 SHALL 不建议其回执；其他名称不受影响。读取期间发现归档已撤回时，两个补全入口均不回退到同名旧回执

#### Acceptance Case: Project 外 completion

- 当前目录不是 Xirang project
- 动态 provider SHALL 返回空 suggestions（`__complete` 静默失败）
- shell 仅提供脚本内置的 static command 和 flag suggestions

#### Acceptance Case: Shell-specific generators

- implementing completion generators
- 为每个 shell 创建 generator class，实现公共 `CompletionGenerator` 接口
- 所有 generators 消费同一份来自 introspection function 的 `CommandDefinition[]`

#### Acceptance Case: 命令树运行时反射

- 补全系统需要命令定义
- 通过运行时反射函数从 Commander.js `Command` 实例反射命令树
- 通过集中式常量合并 `positionalType` 注解
- 不存在独立的静态 `COMMAND_REGISTRY` 数组

#### Acceptance Case: Shell-specific installers

- implementing completion installers
- create installer classes for each shell: `ZshInstaller`, `BashInstaller`, `FishInstaller`, `PowerShellInstaller`
- implement a common `CompletionInstaller` interface with methods:
- `install(script: string): Promise<InstallationResult>` - Installs completion script
- `uninstall(): Promise<{ success: boolean; message: string }>` - Removes completion
- each installer handles shell-specific paths, config files, and installation patterns

#### Acceptance Case: Factory pattern for shell selection

- selecting shell-specific implementation
- use `CompletionFactory` class with static methods:
- `createGenerator(shell: SupportedShell): CompletionGenerator`
- `createInstaller(shell: SupportedShell): CompletionInstaller`
- factory uses switch statements with TypeScript exhaustiveness checking
- adding new shell requires updating `SupportedShell` type and factory cases

#### Acceptance Case: Dynamic completion providers

- implementing dynamic completions
- create a `CompletionProvider` class that encapsulates project discovery logic
- implement methods:
- `getChangeIds(): Promise<string[]>` - Discovers active change IDs
- `getContractElementIds(): Promise<string[]>` - Discovers Element identities whose Contract is non-empty（经 Element identity 索引）
- implement caching with 2-second TTL using class properties

#### Acceptance Case: Type-safe shell detection

- implementing shell detection
- define a `SupportedShell` type as literal type: `'zsh' | 'bash' | 'fish' | 'powershell'`
- implement `detectShell()` function in `src/utils/shell-detection.ts`
- 返回 `{ shell, detected }`；shell 解析或支持性错误由 `CompletionCommand` 层以支持的 shell 列表报出

#### Acceptance Case: 权限错误

- 安装因文件权限失败
- 显示指明权限问题的清晰错误
- 建议使用合适权限或替代安装方式
- 以 exit code 1 退出

#### Acceptance Case: 安装 Fish completion

- 用户执行 `xirang completion install fish`
- 创建 Fish completions 目录（如不存在）并写入 completion

#### Acceptance Case: 安装 PowerShell completion

- 用户执行 `xirang completion install powershell`
- 通过 `$PROFILE` 或默认路径检测 PowerShell profile 并写入 completion

#### Acceptance Case: 自动检测 shell 安装

- 用户执行 `xirang completion install` 而不指定 shell
- 使用 shell 检测逻辑检测当前 shell
- 为检测到的 shell 安装 completion

#### Acceptance Case: 重复安装与更新

同一 shell 再次安装，目标脚本相同时跳过重写；内容不同时先备份再更新。两种情况都不为重装提示确认，安装不接受 `--yes`。

#### Acceptance Case: Installing for Oh My Zsh

- 用户执行 `xirang completion install zsh`
- detect if Oh My Zsh is installed by checking for `$ZSH` environment variable or `~/.oh-my-zsh/` directory
- create custom completions directory at `~/.oh-my-zsh/custom/completions/` if it doesn't exist
- write completion script to `~/.oh-my-zsh/custom/completions/_xirang`
- ensure `~/.oh-my-zsh/custom/completions` is in `$fpath` by updating `~/.zshrc` if needed
- 仅交付使变更生效所必需的 `exec zsh` 或终端重启提示

#### Acceptance Case: Installing for standard Zsh

- user executes `xirang completion install zsh` and Oh My Zsh is not detected
- create completions directory at `~/.zsh/completions/` if it doesn't exist
- write completion script to `~/.zsh/completions/_xirang`
- add `fpath=(~/.zsh/completions $fpath)` to `~/.zshrc` if not already present
- add `autoload -Uz compinit && compinit` to `~/.zshrc` if not already present
- 仅交付使变更生效所必需的 `exec zsh` 或终端重启提示

#### Acceptance Case: Installing for Bash with bash-completion

- user executes `xirang completion install bash`
- detect if bash-completion is installed by checking `/usr/share/bash-completion`、`/usr/local/share/bash-completion`、`/opt/homebrew/etc/bash_completion.d`、`/usr/local/etc/bash_completion.d` 或 `/etc/bash_completion.d`
- 写入 completion 到 `~/.local/share/bash-completion/completions/xirang`
- 以 marker（`# Xirang:START`/`# Xirang:END`）在 `~/.bashrc` 中 source 该文件
- 未检测到 bash-completion 时显示 warning 并建议 `brew install bash-completion@2`
- 仅交付使变更生效所必需的 `exec bash` 或终端重启提示

#### Acceptance Case: 未安装时报错

- 尝试卸载未安装的 completion
- 显示 completion 未安装的错误
- 以 exit code 1 退出

#### Acceptance Case: 自动检测 shell 卸载

- 用户执行 `xirang completion uninstall` 而不指定 shell
- 检测当前 shell 并卸载该 shell 的 completion

#### Acceptance Case: Uninstalling Zsh completion

- 默认交互模式执行 `xirang completion uninstall zsh`
- prompt for confirmation before proceeding (unless `--yes` flag provided)
- if user declines, cancel uninstall and display "Uninstall cancelled."
- if user confirms, remove `~/.oh-my-zsh/custom/completions/_xirang` if Oh My Zsh is detected
- remove `~/.zsh/completions/_xirang` if standard Zsh setup is detected
- remove fpath modifications from `~/.zshrc` using marker-based removal
- 成功无必要结果和诊断时默认静默

#### Acceptance Case: Uninstalling Bash completion

- 默认交互模式执行 `xirang completion uninstall bash`
- prompt for confirmation (unless `--yes` flag provided)
- if user confirms, remove completion file from bash-completion directory or `~/.bash_completion.d/`
- remove sourcing lines from `~/.bashrc` using marker-based removal
- 成功无必要结果和诊断时默认静默

#### Acceptance Case: Uninstalling Fish completion

- 默认交互模式执行 `xirang completion uninstall fish`
- prompt for confirmation (unless `--yes` flag provided)
- if user confirms, remove `~/.config/fish/completions/xirang.fish`
- 成功无必要结果和诊断时默认静默（无需修改配置文件）

#### Acceptance Case: Uninstalling PowerShell completion

- 默认交互模式执行 `xirang completion uninstall powershell`
- prompt for confirmation (unless `--yes` flag provided)
- if user confirms, remove completion import from PowerShell profile using marker-based removal
- remove completion script file
- 成功无必要结果和诊断时默认静默

#### Acceptance Case: Unsupported shell

- user requests completion for unsupported shell
- display error message listing supported shells
- exit with code 1

#### Acceptance Case: Shell not detected

- `xirang completion install` cannot detect current shell
- display error: "Could not auto-detect shell. Please specify shell explicitly."
- exit with code 1

#### Acceptance Case: 缺失 shell 配置目录

- 期望的 shell 配置目录不存在
- 自动创建该目录，不附普通创建回执
- 继续安装

#### Acceptance Case: Generator output verification

- testing completion generators
- 为每个 shell generator 创建测试套件
- 验证生成脚本包含该 shell 的预期模式、命令注册与动态 completion 占位符

#### Acceptance Case: Mock shell environment

- writing tests for shell detection
- allow overriding `$SHELL` and `$PSModulePath` environment variables
- use dependency injection for file system operations
- test detection for all four shells independently

#### Acceptance Case: Installer simulation

- testing installation logic
- create test suite for each shell installer
- use temporary test directories instead of actual home directories
- verify file creation without modifying real shell configurations
- test path resolution logic independently
- mock file system operations to avoid side effects

#### Acceptance Case: Cross-shell consistency

- testing completion behavior
- verify all shells support the same commands and flags
- verify dynamic completions work consistently across shells
- ensure error messages are consistent across shells

#### Acceptance Case: 运行时反射取代静态注册表

- `CompletionCommand` 被实例化
- 构造函数 SHALL 接收 Commander.js `Command` 实例作为参数
- 在 generate/install 操作中调用运行时反射函数
- 不 import 或引用静态 command-registry 模块

#### Acceptance Case: 生成脚本与非交互卸载

`completion generate bash` 默认 stdout 可直接重定向为脚本，JSON 在 data.script 交付同一脚本。TTY 中卸载带 --json 但没有必要的 --yes 时不询问、不删文件，非零退出并给出确认指引；获得授权加 --yes 后才执行。

#### Acceptance Case: Windows 配置路径

Windows 的 PowerShell profile 位于带空格路径时，按平台路径规则定位配置和登记脚本。安装后 JSON 的详细结果保留实际路径；卸载只移除受管导入和脚本，用户其余配置保留。

### Section: 脚本与动态建议

每种 shell SHALL 使用专属生成器与安装器，通过统一接口与穷尽的工厂选择实现，注入 Commander.js 的 program 并合并显式登记的参数类型，不维护另一份静态命令表。动态来源按项目发现，使用 2 秒缓存；普通 Change 须有 proposal，归档位置参数还可包含尚无 proposal 的合法活动目录及稳定历史，以无日期名称去重、活动优先，排除保留名、未完成和已撤回项。正式身份从 Formal 读取。

### Section: 安装与卸载

安装 SHALL 按平台路径和各 shell 约定写入显式登记的脚本，按受管标记维护必要配置，不按名称模式删除用户文件。已安装且内容相同则跳过重写，不同则先备份再更新；安装不使用 `--yes`，不就重复安装询问。卸载仅在确认或显式 `--yes` 时移除相应脚本与受管配置，保留用户内容。物理路径按平台路径组件构造，Windows 和 POSIX 不假设相同分隔符。

### Section: 检测与安装的可验证性

四种 shell 的生成、检测和安装 SHALL 可分别验证，允许隔离环境变量与文件系统，使用临时目录而不修改真实 shell 配置，并能核对跨 shell 的命令、选项、动态建议和错误一致性。

## REMOVED Sections

### Section: Native Shell Behavior Integration

### Section: Command Structure

### Section: Shell Detection

### Section: Completion Generation

### Section: Dynamic Completions

### Section: Architecture Patterns

### Section: Completion 安装

### Section: Completion 卸载

### Section: Error Handling

### Section: Output Format

### Section: Testing Support

### Section: Command Registry
