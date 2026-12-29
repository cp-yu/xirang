---
identity: workspace
---

## MODIFIED Sections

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
