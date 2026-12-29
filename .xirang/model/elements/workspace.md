---
identity: workspace
parent: workspace-and-configuration
definition: 工作区是项目根目录中的 `.xirang/` 目录及其内容，是息壤定位项目、保存模型和 Change、提供项目配置与共享指导的地方。初始化建立项目所需的目录和所选工具的 Agent 工作台，更新维护已有工作区的受管内容。编写项目语义和自行修改用户内容不属于这两项操作。
---

## Contract

### Section: 怎样确定项目根目录

需要项目的命令只把当前工作目录作为项目根目录。当前目录没有 `.xirang/` 时，命令报 `PROJECT_DIRECTORY_MISSING` 并以非零退出，不以默认值或空结果继续。上级目录中有 `.xirang/` 时，只在诊断中提示最近的那个项目根目录，不切换目录。

以下调用不要求当前目录已有工作区：

- `xirang setup`，可以显式指定目标目录。
- 不带子命令的 `xirang config`，用于查看[项目配置说明](element:config-command)。
- `xirang config` 下管理[全局配置](element:global-config)的 `path`、`list`、`get`、`set`、`unset`、`reset` 和 `edit`。
- [命令补全](element:completion-command) `xirang completion`。
- `--help` 和 `--version`。

`xirang update` 只刷新当前项目。可以省略路径，或给出 `.` 等按[路径规则](element:results-and-diagnostics)规范化后仍指向当前目录的路径。指向其他目录时，在任何刷新前报 `ARGUMENT_INVALID`，提示切换到目标项目根目录后运行。当前目录缺少工作区时，提示使用 `xirang setup`，不创建部分工作区。

### Section: 工作区保存什么

初始化、构建 Candidate 和保存历史都遵循[项目只有一个工作区的规定](element:project.root)。`xirang setup` 和 `xirang update` 都不从项目证据推断 Candidate 的语义。`xirang update` 按工作区的标准布局定位，不猜测自定义目录名。

| 位置（相对 `.xirang/`） | 内容与建立时机 |
|---|---|
| `changes/`、`changes/archive/` | 初始化时建立，保存活动和已归档的 Change，各自的 Semantic Delta 随 Change 保存。 |
| `references/`、`config.yaml` | 初始化时提供的共享指导与项目配置。已有项目配置的选用规则见下文。 |
| `extensions/<name>/`、`hooks.md` | `xirang setup` 安装的全部[内置扩展](element:extensions)和按挂接点表生成的说明。 |
| `exchange/` | 无论工作区是否已存在，`xirang setup` 都在原始项目根下建立 [Agent Exchange](element:agent-exchange)。目录及其历史保留在本地，由 Git 忽略；已有资料和用户的忽略规则保持有效。 |
| `model/` | [current Semantic Model](element:semantic-model) 的两个分区。模型建立后只从此处读取，不从历史恢复或补全。 |
| `candidate/` | [Build](element:semantic-model-build) 按需建立，供一个活动的 [Candidate](element:candidate) 使用。 |
| `history/` | promotion 或清理非活动工作区时按需建立，保存历史。 |

### Section: 初始化与工具选择

`xirang setup` 建立工作区并为用户明确选择的工具安装 [Agent 工作台](element:agent-workbench)。对已有工作区重跑时，保留模型和用户内容，按下文的规则保护项目配置，只在用户明确选择工具后刷新这些工具的工作台。

- 非交互安装须通过 `--tools` 显式给出合法的工具选择。选择非法或缺少必需的选择时，说明如何更正并以非零退出，不猜测安装对象。即使在终端里，`xirang setup --json` 也不发起选择，缺少必需的 `--tools` 时不安装。
- `--force` 和 `--yes` 对 `xirang setup` 都是未知选项，在写入工作区前拒绝。
- 交互和非交互安装都不询问或要求项目定义。显式传入 `--project-definition` 时，在向工作区写入任何内容或修改工具文件前以非零退出。提示移除参数即可安装，项目留到 Build 或 Change 中定义，不声称已保存定义。

安装成功只表示工作区就绪，不表示 Build 已完成。`xirang setup` 不建立 `.xirang/model/`，不生成 Project Root、占位 Contract 或任何 Relationship Kind，也不从项目证据推断 Element 或 Contract 的语义。首次写入模型有两种途径：在 Build 中提升 Candidate，或在[交付 Change](element:archive) 时应用建立模型的 Semantic Delta。

### Section: 项目配置的创建与保护

`xirang setup` 按[项目配置](element:project-config)的文件选择规则沿用已有配置，不另建第二份。缺少配置时，按其中的现行模板写出全部字段说明和实际初值。用户未选择的可选内容只写注释示例。

刷新 Agent 工作台不改动项目配置的任何字节，包括注释、排版和用户指定的 `decomposition` 和 `modelMaintenance`。不自动补键、合并字段或迁移配置。

重跑 `xirang setup` 时，如果用户在交互安装中明确给出不同的非空写作语言，且安装时读取、解析和检查已有项目配置的字段都没有发现错误，就更新其中的 `proseLanguage`。字段取值非法时，即使只显示为警告也不更新；仅仅是引用的指导文件不存在，不妨碍更新。其余情况下保留原文件。`xirang update` 始终保留原文件，也不改写项目根目录中 `AGENTS.md` 的引导内容，不转换 Change、`.apply-isolation.json` 或原 Decision Record。

项目配置缺失、不可读或损坏时，`update` 报告问题，不创建或修复项目配置，仍可独立刷新受管的 Agent 工作台。解析失败或含不兼容字段时，按[格式诊断](element:results-and-diagnostics)报告，并附简短的修复提示，不静默改用默认值。损坏的项目配置由用户或经授权的 Agent 处理。

### Section: 识别要更新的工具

`xirang update` 依据工具的显式元数据和当前项目已安装的受管 skill 识别已配置的工具，不根据全局配置选择工具。

- 有任一受管的 stage skill 或受管的 `xirang-common`（下称 `common`）就算已配置。只剩 `common` 时也能补齐工作台。只有同名的用户文件或目录不算已配置，也不会触发反复刷新。
- 只有工具的 command 文件而没有 skill 时，不据此认定已配置，不更新或删除那些文件。发现支持的工具目录却没有受管 skill 时，报告情况并引导运行 `setup`，不静默安装。
- Agent 工具自己的用户配置文件不存在时，跳过对该文件的更新，不创建它。

`update` 从[全局配置](element:global-config)中清理明确列出的 `profile`、`workflows` 和 `delivery`，保存清理结果，按所选输出模式报告实际清理的字段。这项操作不恢复项目配置。

### Section: 按项目同步共享指导

每次 `setup` 或 `update` 都按[共享 Reference 的安装范围](element:shared-references)和[工作台的批次同步规则](element:agent-workbench)处理项目的共享指导。`update` 每次都独立核对共享指导，不以各工具的文件是否有变化为前提。

`setup` 先按选择核对共享登记和目标的祖先目录，再做可能创建路径的权限探测。登记冲突或共享目录的祖先是符号链接时，在写入前拒绝。`update` 也在写入前报告登记冲突。共享指导未能就绪时，不继续刷新依赖它的工具。

`update` 刷新静态的 `.xirang/hooks.md`，不安装、刷新或校验[扩展](element:extensions)。工作台在登记的位置生成挂接点的读取指令，与扩展当前的状态无关。

### Section: 按工具刷新 Agent 工作台

`setup` 对本次明确选择的工具、`update` 对项目已配置的工具，分别按当前模板同步 [Agent 工作台的全部适用入口与角色制品](element:agent-workbench)。需要时才按该工具的调用方式提供提示。

普通更新对每个已配置工具的 skill 和 Subagent 制品按登记逐文件核对。只写缺失、版本不同或内容不符的文件。已同步的文件不重写，无需取得它们的写权限。`update --force` 则刷新所有已配置工具的全部适用受管文件。

用户的文件或目录挡住工具的 skill 或角色文件时，保留原件。`setup` 要求完整安装，受阻时指出工具和路径并以非零退出；`update` 跳过被用户内容占用的位置，不单因该位置被占用而失败。必要写入失败时，命令以非零退出，不称该工具已就绪。中断或部分失败时，区分各工具的实际成败，保留已成功的结果和仍需使用的指导。

解除阻碍后，按每个工具的实际状态重试：

- 尚未装上任何受管 skill 的工具，须重跑 `xirang setup` 并明确选择该工具。
- 已配置的工具，重跑 `xirang update` 即可补齐仍未同步的受管内容，无需 `--force`。

### Section: 清理受管内容

`setup` 与 `update` 只清理明确列入清理名单且有息壤所有权依据的退役内容。即使使用 `update --force`，也不凭名称相同、目录模式或其他工具的生成标记覆盖或删除用户内容。用户可以在同一项目使用 OpenSpec，OpenSpec 与 OPSX 的文件保持原路径和内容。

即使受管正文已经同步，`update` 也要完成适用的清理：

- 工具本地的清理取决于该工具所需的内容是否已经就绪。
- 只对已配置的工具清理明确登记的历史入口，历史目录与当前目录分别定位。批次中有工具未能完整刷新时，不启动依赖整批成功的历史入口或旧共享指导清理。
- 清理中断时，报告实际删除的数量和失败路径，不把剩余项算作已清理。重跑普通更新时补做剩余清理，不重复已经完成的操作。

### Section: 非活动工作区的去向

只有明确列为可迁移的非活动工作区才按此处理。`setup` 和 `update` 在用户确认后把原目录完整移入 `.xirang/history/legacy-<timestamp>/`，在 manifest 中记录原始相对路径。运行时仍使用当前活动目录。

用户拒绝或缺少必要确认时，命令失败，不删除或部分移动原目录。JSON 模式不交互索取确认。

### Section: 安装与更新后的提示

`setup` 和 `update` 按[结果与诊断](element:results-and-diagnostics)区分请求的数据和必要引导，不附通用成功回执。文件权限或写入错误须指明路径。

- `xirang setup` 完成后，即使没有警告，也按诊断返回简短的配置引导。引导指出项目配置的实际位置、已启用的扩展和 Hook 说明文件 `.xirang/hooks.md`，给出 `xirang config`、`xirang config project` 和 `xirang config check` 三个入口。通过 `xirang config` 可以了解写作语言、共同背景、Hook、分解指导、动态维护指导、实施隔离、Git 合并策略、归档后分支保留和提交说明指导。安装完成时不重复整套入门说明或列出全部生成路径。项目不是 Git 仓库时，安装照常完成，提示 Apply、Quality 和交付归档需要 Git。
- `xirang update` 报告实际修改。某个工具所需内容都已就绪且本次确实写了文件时，提示重启 Agent 工具会话以使新装或刷新的工作指导生效。后续清理失败也保留该提示。不用工具列表、版本或无变化摘要代替必要诊断。

这些修改说明和引导都按[诊断](element:results-and-diagnostics)返回。

### Section: Key Examples

#### 在子目录中查询项目与全局配置

`/p` 是项目根目录，`/p/src` 没有工作区。在 `/p/src` 运行 `xirang config project --select proseLanguage`，命令报 `PROJECT_DIRECTORY_MISSING`，提示 `/p` 含有 `.xirang/`，不返回空对象。在同一目录执行 `xirang config path` 则正常返回全局配置路径。

#### 显式指定另一个项目

A 与 B 都已初始化。在 A 的项目根目录执行 `xirang update` 或 `xirang update .` 刷新 A。传入指向 B 的相对或绝对路径时，两个项目都不写入。`xirang setup` 仍可指定 B。

#### 新配置中的默认值与可选内容

在新项目选择工具完成安装后，`model.outline.depth` 为 2，`decomposition` 指向 `.xirang/references/model/decomposition.md`，`modelMaintenance` 指向 `.xirang/references/model/maintenance.md`，`extensions` 为 `[git]`，`git.isolation` 为 `ask`。`hooks` 和 `git.commitGuide` 只出现在注释示例中，`.xirang/extensions/git/`、`.xirang/extensions/terminology/` 和 `.xirang/hooks.md` 都已存在，其中 `terminology` 没有启用。

#### 新增本地交接资料后重跑安装

对已有工作区运行 `xirang setup`，再在 Exchange 中写入 `demo/1/context.json` 和本地归档资料。Git 忽略这两处资料，再次运行 `xirang setup` 后原件和用户的忽略规则都保留。

#### 权限探测可能创建父目录

用户指定尚不存在的多层目录，两个来源在 `.xirang/references/` 下登记了同组同名的 reference。`xirang setup` 报告冲突，不因探测权限而留下父目录。已有项目的共享分组目录是符号链接时，拒绝写入，链接和指向的内容都不变。

#### 保留原文与使用分解指导是两件事

项目只有 `.xirang/config.yml`，其中保留用户的背景、Hook、注释和自定义 `decomposition` 路径 `.pi/skills/xirang-project-decomposition/SKILL.md`。用户未要求更改写作语言，重跑 `xirang setup` 或反复运行 `xirang update` 都不改原件或另建 `.yaml`。即使原值为 `c4`，也原样保留；保留原文不表示它是可用的[分解指导](element:model-authoring)。

如果 `decomposition` 指向 `xirang-semantic-refinement.md`，该文件已按受管依据清理，`xirang update` 不改引用，也不为它保留文件或别名。`xirang config check` 报告引用不可用，依赖该指导的结构工作和动态维护停止。若 YAML 本身解析或转换失败，`xirang update` 报告项目配置不可读，不推断字段，原文件字节不变。仍可按所有权清理受管文件，`xirang config check` 只报告项目配置不可读，不推断其中的引用。

#### 同一个项目有两套工具生成的内容

所选工具的目录中有 `opsx-new-change`、`opsx-impact-sweeper`、用户自建的 skill 和属于息壤的退役文件。即使登记的退役路径上只有 OpenSpec 生成的文件，`xirang setup`、`xirang update` 和 `xirang update --force` 也保留它。三个命令照常提供工作台，按各自的清理范围移除息壤自己的退役文件，前两个目录和用户 skill 的路径与字节不变。

#### 多个工具的内容不同步

一个工具只剩受管 `common`，另一个已经同步。普通更新只补齐前者，强制更新则刷新两者。随后同一版本的某份受管正文被改动，普通更新能修复；再次运行不重写，没有其他必要诊断时静默成功。

#### 同一工具内只有部分文件可写

Pi 只有 Apply 的 skill 内容不符。Subagent 制品均已同步且可读，但所在目录不可写。普通更新只修复 Apply，成功并提示重启。如果 Reviewer 的正文也不符且无法写入，命令报告 Pi 和受阻路径，以非零退出，不提示 Pi 已就绪。恢复权限后重跑，只补齐仍未同步的文件并提示重启。

#### 只剩清理时遇到同名用户目录

工具的受管正文已经同步，一份已登记的旧文件仍在，另一处目标被同名用户目录占用。普通更新保留用户目录、完成适用清理，不重写已经同步的工作台。重跑也不会因该目录反复刷新。

#### 历史目录不同，清理中途失败

Claude Code、Cursor、Windsurf、Codex、Gemini、Continue 和 Cline 各自只清理已登记且归属息壤的退役入口，未配置工具的旧入口不动。Cline 的当前目录 `.cline` 与历史目录 `.clinerules` 分开定位，Codex 的 `opsx-new-change` 保留。已删除一项后因权限无法删除下一项时，报告已删一项及失败路径，未删项仍在；恢复权限后重跑完成清理。
