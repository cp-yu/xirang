---
entity: element-declaration
identity: workspace
---

## MODIFIED Sections

### Section: 项目配置的创建与保护

`xirang setup` 按[项目配置](element:project-config)的文件选择规则沿用已有配置，不另建第二份。缺少配置时，按其中的现行模板写出全部字段说明和实际初值。用户未选择的可选内容只写注释示例。

刷新 Agent 工作台不改动项目配置的任何字节，包括注释、排版和用户指定的 `decomposition` 和 `modelMaintenance`。不自动补键、合并字段或迁移配置。

重跑 `xirang setup` 时，如果用户在交互安装中明确给出不同的非空写作语言，且安装时读取、解析和检查已有项目配置的字段都没有发现错误，就更新其中的 `proseLanguage`。字段取值非法时，即使只显示为警告也不更新；仅仅是引用的指导文件不存在，不妨碍更新。其余情况下保留原文件。`xirang update` 始终保留原文件，也不改写项目根目录中 `AGENTS.md` 的引导内容，不转换 Change、`.apply-isolation.json` 或原 Decision Record。

项目配置缺失、不可读或损坏时，`update` 报告问题，不创建或修复项目配置，仍可独立刷新受管的 Agent 工作台。解析失败或含不兼容字段时，按[格式诊断](element:results-and-diagnostics)报告，并附简短的修复提示，不静默改用默认值。损坏的项目配置由用户或经授权的 Agent 处理。

### Section: 安装与更新后的提示

`setup` 和 `update` 按[结果与诊断](element:results-and-diagnostics)区分请求的数据和必要引导，不附通用成功回执。文件权限或写入错误须指明路径。

- `xirang setup` 完成后，即使没有警告，也按诊断返回简短的配置引导。引导指出项目配置的实际位置、已启用的扩展和 Hook 说明文件 `.xirang/hooks.md`，给出 `xirang config`、`xirang config project` 和 `xirang config check` 三个入口。通过 `xirang config` 可以了解写作语言、共同背景、Hook、分解指导、动态维护指导、实施隔离、Git 合并策略、归档后分支保留和提交说明指导。安装完成时不重复整套入门说明或列出全部生成路径。项目不是 Git 仓库时，安装照常完成，提示 Apply、Quality 和交付归档需要 Git。
- `xirang update` 报告实际修改。某个工具所需内容都已就绪且本次确实写了文件时，提示重启 Agent 工具会话以使新装或刷新的工作指导生效。后续清理失败也保留该提示。不用工具列表、版本或无变化摘要代替必要诊断。

这些修改说明和引导都按[诊断](element:results-and-diagnostics)返回。

### Section: Key Examples

#### 在子目录中查询项目与全局配置

`/p` 是项目根目录，`/p/src` 没有工作区。在 `/p/src` 运行 `xirang config project --select proseLanguage`，命令报 `PROJECT_DIRECTORY_MISSING`，提示 `/p` 含有 `.xirang/`，不返回空对象。在同一目录执行 `xirang config path` 则正常返回全局配置路径。

#### 显式指定另一个项目

A 与 B 都已初始化。在 A 的项目根目录执行 `xirang update` 或 `xirang update .` 刷新 A。传入指向 B 的相对或绝对路径时，两个项目都不写入。`setup` 仍可指定 B。

#### 新配置中的默认值与可选内容

在新项目选择工具完成安装后，`architecture.outline.definitionDepth` 为 2，`decomposition` 指向 `.xirang/references/model/decomposition.md`，`modelMaintenance` 指向 `.xirang/references/model/maintenance.md`，`extensions` 为 `[git]`，`git.isolation` 为 `ask`。`hooks` 和 `git.commitGuide` 只出现在注释示例中，`.xirang/extensions/git/` 和 `.xirang/hooks.md` 都已存在。

#### 新增本地交接资料后重跑安装

对已有工作区运行 `setup`，再在 Exchange 中写入 `demo/1/context.json` 和本地归档资料。Git 忽略这两处资料，再次运行 `setup` 后原件和用户的忽略规则都保留。

#### 权限探测可能创建父目录

用户指定尚不存在的多层目录，两个来源在 `.xirang/references/` 下登记了同组同名的 reference。`xirang setup` 报告冲突，不因探测权限而留下父目录。已有项目的共享分组目录是符号链接时，拒绝写入，链接和指向的内容都不变。

#### 保留原文与使用分解指导是两件事

项目只有 `.xirang/config.yml`，其中保留用户的背景、Hook、注释和自定义 `decomposition` 路径 `.pi/skills/xirang-project-decomposition/SKILL.md`。用户未要求更改写作语言，重跑 `xirang setup` 或反复运行 `xirang update` 都不改原件或另建 `.yaml`。即使原值为 `c4`，也原样保留；保留原文不表示它是可用的[分解指导](element:model-authoring)。

如果 `decomposition` 指向 `xirang-semantic-refinement.md`，该文件已按受管依据清理，`update` 不改引用，也不为它保留文件或别名。`xirang config check` 报告引用不可用，依赖该指导的结构工作和动态维护停止。若 YAML 本身解析或转换失败，`update` 报告项目配置不可读，不推断字段，原文件字节不变。仍可按所有权清理受管文件，`xirang config check` 只报告项目配置不可读，不推断其中的引用。

#### 同一个项目有两套工具生成的内容

所选工具的目录中有 `opsx-new-change`、`opsx-impact-sweeper`、用户自建的 skill 和属于息壤的退役文件。即使登记的退役路径上只有 OpenSpec 生成的文件，`setup`、`update` 和 `update --force` 也保留它。三个命令照常提供工作台，按各自的清理范围移除息壤自己的退役文件，前两个目录和用户 skill 的路径与字节不变。

#### 多个工具的内容不同步

一个工具只剩受管 `common`，另一个已经同步。普通更新只补齐前者，强制更新则刷新两者。随后同一版本的某份受管正文被改动，普通更新能修复；再次运行不重写，没有其他必要诊断时静默成功。

#### 同一工具内只有部分文件可写

Pi 只有 Apply 的 skill 内容不符。Subagent 制品均已同步且可读，但所在目录不可写。普通更新只修复 Apply，成功并提示重启。如果 Reviewer 的正文也不符且无法写入，命令报告 Pi 和受阻路径，以非零退出，不提示 Pi 已就绪。恢复权限后重跑，只补齐仍未同步的文件并提示重启。

#### 只剩清理时遇到同名用户目录

工具的受管正文已经同步，一份已登记的旧文件仍在，另一处目标被同名用户目录占用。普通更新保留用户目录、完成适用清理，不重写已经同步的工作台。重跑也不会因该目录反复刷新。

#### 历史目录不同，清理中途失败

Claude Code、Cursor、Windsurf、Codex、Gemini、Continue 和 Cline 各自只清理已登记且归属息壤的退役入口，未配置工具的旧入口不动。Cline 的当前目录 `.cline` 与历史目录 `.clinerules` 分开定位，Codex 的 `opsx-new-change` 保留。已删除一项后因权限无法删除下一项时，报告已删一项及失败路径，未删项仍在；恢复权限后重跑完成清理。
