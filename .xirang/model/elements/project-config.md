---
identity: project-config
parent: workspace-and-configuration
definition: 项目配置是一个项目的共同背景、操作策略和在指定环节生效的工作要求。它为 CLI、Agent 与 Subagent 提供一致的有效值，规定每项设置适用于什么工作，以及用户和 Agent 怎样维护这些设置。项目的长期产品要求属于 Semantic Model，用户环境中的工具设置属于全局配置。
---

## Contract

### Section: 项目配置的范围

普遍约定写在 `AGENTS.md`，可解析的操作策略和作用范围明确的工作要求写在项目配置中，产品长期遵守的要求写进 [Semantic Model](element:semantic-model)。项目偏好只保存在当前项目的相应字段中，不提供跨项目的个人偏好或另一套通用提示词。[全局配置](element:global-config)不自动转为项目偏好。

CLI 提供[配置说明、有效值查询和只读校验](element:config-command)。Agent 判断是否有用户授权，并在适用的工作中落实自然语言要求。读到有效值或核对了改动，不等于取得授权，也不能证明要求已经执行。

### Section: 生效文件与有效值

每次 CLI 查询项目配置的有效值时，都从磁盘读取当前项目的 `.xirang/config.yaml`，仅当它不存在时才选用 `.xirang/config.yml`。两个文件不合并，[配置校验](element:config-command)会标明未采用的文件。普通读取不写文件。

- 两个文件都不存在时，普通读取可以返回空结果或安全的默认值。工作开始时[读取挂接点](element:extensions)，以及[读取分解、动态维护或复审指导](element:config-command)，都按失败处理，不以默认值或默认文件代替。
- 报告项目配置缺失时使用 `CONFIG_FILE_MISSING`，提示先从 Git 或备份恢复原配置，确实没有过配置才运行 `xirang setup` 创建。
- 文件不可读时报告失败，不当作缺失。
- YAML 解析或转换失败时，报告 `CONFIG_UNREADABLE`，不从损坏的内容恢复字段、补默认值或推断引用。即使能看出显式路径、别名或合并来源，也不据此追加引用错误。
- 转换成功时，逐项校验字段。合法值统一归一化，CLI、运行时、Agent 和 Subagent 都使用这些有效值，不各自重新解释原始 YAML。普通读取对非法项按各字段的规则给出诊断、略去或回退，保留其他合法值。可独立校验的内容继续校验。

读取与校验均保留解析警告和各自范围内的字段、引用诊断。转换成功时，不显示将集合键转成字符串的提示，也不因此抑制其他警告。

### Section: 新建与更新

CLI 中只有 `xirang setup` 创建项目配置。它使用不含版本号的现行模板，写入以下设置：

| 字段 | 初值 |
|---|---|
| `schema` | `semantic-model` |
| `model.outline.depth` | `2` |
| `extensions` | `[git]` |
| `decomposition`、`modelMaintenance` | 「分解、动态维护与复审指导」中各自的默认路径 |
| `git.isolation`、`git.merge.strategy`、`git.branch.deleteAfterArchive` | 各自的默认值 |

模板提供字段说明，用注释介绍可选的写作语言、`context`、`hooks`、`correctionReview`、`optimizationReview` 和 `git.commitGuide`，不为举例而启用它们。模板、CLI 文档、[配置说明、查询与校验](element:config-command)对字段含义、合法值、默认值和作用范围的解释一致。

解析时可以省略 `schema`，不告警。填写时只接受 `semantic-model`，数字或空串等非法值告警并略去。配置可解析而 `schema` 缺失或被略去时，有效值为 `semantic-model`。

`model.outline.depth` 为非负整数，对两种模型来源统一控制从起点向下展开的深度，不另行限制 Definition。新建配置、查询有效值和[显示模型总览](element:model-outline)都采用默认深度 `2`。值非法时，普通读取告警并回退到 `2`，[配置校验](element:config-command)则报错。

项目配置不要求版本号，不按版本转换。`setup` 与 `update` 都不代为转换不兼容的字段。安装与更新怎样保护原件、处理缺失、不可解析或不兼容的项目配置，见[工作区的创建与保护规则](element:workspace)。

### Section: 共同背景与写作语言

`context` 是共同背景，`proseLanguage` 指定写作语言，适用于所有相关制品。背景和语言字段都须为字符串，类型不对时告警并略去相应字段。

- `context` 最多 50 KB，恰好达到限值仍接受。超过时报告实际大小和限值，略去背景。保留原文，包括换行、Markdown、URL、`<`、`>`、`&` 和引号；JSON 解码后的内容相同。未配置时不增加要求。
- 优先使用 `proseLanguage`，未配置时才读取别名 `docLanguage` 的有效字符串，不改写文件。两者都没有时不指定语言。哪些内容按该语言写、哪些保留原文，见[写作](element:writing)。

Agent 从 common 取得公共基础，Reviewer 和 Optimizer 从各自制品取得内联的公共基础。随后三者分别运行 `xirang config project --select context` 并读完背景。查询失败时报告失败，不能声称已经加载；仍能取得诊断和编辑指导。

同一执行者在同一项目内可以跨阶段复用仍然有效且可用的背景。切换项目、丢失上下文或自行修改相关配置后重新读取。息壤不监听文件，用户从外部编辑不会自动刷新当前会话。

公共基础怎样说明背景与 Hook，以及写作和修改配置时的专项指导入口，见[工作指导](element:guidance)。各 Agent 工作台只取得相关操作的要求。配置查询提供数据，静态指导另行提供。

### Section: 启用扩展与确定字段归属

`extensions` 按顺序列出启用的[扩展](element:extensions)。未配置时为 `[git]`，配置后只启用列出的扩展，不与默认值合并。每项是非空字符串，填写内置扩展名，或以绝对路径、相对项目根目录的路径指向扩展目录。不是列表时告警并略去该字段；列表成员不是字符串或为空串时，只告警并略去该项。工作开始时[读取挂接点](element:extensions)则按读取失败处理。

普通加载、只查询核心字段和 `update` 对项目配置的校验都只读项目配置，扩展损坏不妨碍核心查询。查询时，框架预先定义的 `git` 字段也按核心字段处理。

完整查询和显式选择项目扩展字段时，按[扩展的识别与配置归属规则](element:extensions)读取声明，不读取扩展的指导正文。标识无效、未知或重复时，仍保留能独立确定的其他字段。

普通读取对无归属的未知字段告警并略去，不解释其值。即使值像版本号或指导路径，也不据此选择格式、提供默认路径或校验它指向的文件。

扩展名、目录和 `extension.yaml` 是否完整有效，由配置校验与 Hook 读取按各自范围检查。

### Section: Hook 的内容与作用范围

`hooks` 将[挂接点表](element:extensions)中的名称映射到由非空字符串组成的数组。保留各条的原文与次序，包括 Markdown 和换行，多行内容仍为一条。空数组合法，不增加要求。

普通读取按以下粒度处理问题：

- `hooks` 不是映射时，告警并略去整个字段。某个挂接点的值不是数组时，告警并只略去该点。
- 数组中有非字符串或空字符串时，告警并只保留非空字符串。
- 每个未知名称分别告警、列出合法挂接点并略去该项。同一进程内同一警告只给一次。

项目内联内容按[Hook 的合并规则](element:extensions)追加。每项要求只在指定的挂接点生效，包括阶段及其自查、Quality 子阶段、Subagent、制品编写和阶段完成后的挂接点。没有内容时不增加要求。

- 阶段的 `.before` 要求离开该阶段后不约束后续阶段，这不表示清除了会话记忆。Hook 内容不自动成为模型或设计制品的内容，期间用户确认的设计决定照常交接。
- Subagent 自行取得自己挂接点的内容，不依赖 Agent 转交，也不继承任何阶段的 Hook。
- 制品的挂接点按当前 `schema` 的制品 ID 命名，只约束该制品的编写。`semantic-delta.before` 作用于整个 [Semantic Delta](element:semantic-delta) 的两个分区，不混入 `proposal.before`、`design.before` 或 `tasks.before` 的要求。`tasks.before` 只约束 `tasks.md`，`design.before` 也不能用来指导 Explore。

项目可以在共同背景、相应挂接点或它们引用的项目指导中提出特殊验证要求，包括逐项核查。按各自的作用范围执行，不减免基本证据要求，也不自动改变模型承诺。

### Section: Git 操作与提交说明

Agent 按 [Git 扩展](element:git-extension)的指导，在选择隔离方式或归档后合并与清理时按需读取下列设置。保留合法值，缺失时使用各自的默认值，非法时分别告警并回退到该默认值。

| 字段 | 合法值 | 默认值 |
|---|---|---|
| `git.isolation` | `ask`、`branch`、`worktree`、`none` | `ask` |
| `git.merge.strategy` | `no-ff`、`ff-only`、`squash` | `no-ff` |
| `git.branch.deleteAfterArchive` | 布尔值 | `false` |

`git.commitGuide` 可指定提交说明指导文件。接受绝对路径、相对项目根目录的路径或以 `~/` 开头的路径。定位时把 `~/` 展开为当前平台的用户主目录，不改写路径字符串。非字符串或空串告警并按未配置处理。没有内置默认文件，未配置时不读任何模板。

在[工作指导规定的场合](element:guidance)，Agent 或 Optimizer 撰写提交说明前，须通过[指导读取命令](element:config-command)取得该文件全文。命令报告文件不存在或不可读时，按未配置处理。指导另行引用的文件，如 `references/commit-template.md`，由 Agent 按需读取。

### Section: 忽略与不兼容的输入

普通读取项目配置和全局配置时，都忽略 `profile`、`workflows`、`delivery`、`propose`、`optimization` 及其子项。对前三项给出说明如何处理的警告，静默忽略 `propose`。项目配置另有以下处理：

- 对 `git.autoCommit`、`git.archive.commitMessage.convention`、`git.merge.commitMessage.convention`、`git.commitMessage.boundary`、`git.commitMessage.archive` 和 `git.commitMessage.merge` 告警并略去，提示改用 `git.commitGuide`。
- `git.merge.messageFrom` 是明确忽略的键，普通读取时告警并略去。[配置校验](element:config-command)建议删除它，不提示改用 `git.commitGuide`。
- `stageRules`、`rules`、`apply.defaultIsolation`、`reassessment` 和 `optReassessment` 是不兼容输入。按格式错误报告，不作为可忽略项、别名或缺省，不推测其有效值。
- `reassessment` 和 `optReassessment` 的诊断分别指向 `correctionReview` 和 `optimizationReview`。即使已有相应的新键，也要处理冲突。相应的旧值不并入有效配置，不以默认指导代替，其他独立设置仍然有效。

### Section: 按用户意图编辑和修复

用户可以直接编辑项目配置，或请 Agent 修改。Agent 在当前权限内处理，Reviewer 保持只读。

- 用户明确要求长期采用，或上下文已明确是要修改配置时，写入当前项目的对应字段，不重复请求保存授权。仅本次的要求不持久化。范围不明时先澄清，Agent 提出或推断的习惯须经用户确认才保存。
- 遇到 CLI 报告的项目配置错误或相应警告时，主动向用户说明并直接询问如何处理。已有适用决定时按决定处理，不等用户自行发现。格式错误和回退值都不授权改写或迁移。
- 修改前按 common 的入口读取 `.xirang/references/configuration/edit.md`，核对字段定义和说明，优先更新已有项，不另存同义的个人偏好。没有对应能力时说明限制，不造无效键。
- 定位生效文件，保留原意、无关值、注释和排版。文件缺失或损坏由用户或经授权的 Agent 处理，可按需取得现行项目配置模板修复原件。CLI 不恢复原件，不另设修复命令、文档或工作流程。
- 修改后重新读取适用的有效值，核对实际结果并完成必要的校验。简短报告改动的字段、前后值、受影响的操作和生效时机。
- 修复不可用的配置后，运行 `xirang config check`，在说明改动时一并报告校验结果，无需展示整份报告。

### Section: Key Examples

#### 一次要求与长期设置

讨论模型总览深度时，用户说“以后默认显示到深度 3”，Agent 将 `model.outline.depth` 设为 `3`。正在讨论配置时说“改成深度 3”，也这样处理。“这次显示到深度 3”则只在本次使用 `--depth 3`。用户要求默认使用 worktree 时，修改 `git.isolation`，不另存同义的个人偏好。

#### 语言与背景各自生效

`proseLanguage: 中文` 与 `docLanguage: zh-CN` 同时存在时，使用中文。只写后者时，有效语言为 `zh-CN`。同一项目在 Explore 读过背景，转入 Apply 时仍可复用，Agent 另按 Git 扩展的指导在需要时读取隔离设置。Agent 自己修改 `context` 后，再查询取得新值。

#### 一个制品的配置损坏

`schema` 为 `semantic-model`，`context` 为数字 `123`，`semantic-delta.before` 含一条 `Valid`，`proposal.before` 却是字符串。普通读取保留 `schema` 和 Semantic Delta 的要求，对其余两项告警。把 `proposal.before` 改为 `["Valid rule", 123, ""]` 后，该点只保留 `Valid rule`，不影响其他点。

#### 切换阶段与委派

`explore.before` 要求“每次只讨论一个问题”，`apply.before` 要求“优先遵循本项目实现边界”。Explore 与 Apply 各自只取得自己的阶段要求。探索时确认的设计可以交接，讨论方法不约束 Propose 或 Apply。`optimizer.before` 中的“保留回归测试”仅由 Optimizer 取得；它不继承 Apply 的阶段要求。

把 `explore.before` 改为空数组并加入 `planner.before` 时，Explore 沿用内置指导，Apply 的要求仍有效。普通读取对未知的 `planner.before` 告警并略去该点，配置校验退出 1。

#### 逐项核查不触发复审

一个项目只用 `correctionReview` 要求每次修正都复审，`optimizationReview` 仍采用默认指导。另在 `reviewer.before` 要求逐项核查，只约束 Reviewer 怎样审查，不增加复审触发条件。另一个项目不受影响。

#### 相对路径与盘符路径

`decomposition` 指向 `.pi/skills/xirang-project-decomposition/SKILL.md` 时，从项目根目录定位该文件。`/opt/methods/c4.md` 和 `C:\methods\c4.md` 在各自平台按绝对路径保留。

项目只指定 `optimizationReview: docs/opt review.md` 时，`correctionReview` 仍采用自己的默认文件。之后改变修正策略，优化后复审的路径仍是 `docs/opt review.md`。

复审指导接受带空格的绝对路径，`rules/普通复审.md` 在 Windows 和 POSIX 上都相对项目根目录。写成 `rules\复审.md` 或 `../review.md` 时，略去这一项且不给默认路径，另一项合法的 `docs/opt review.md` 仍有效。

#### 不用默认指导覆盖用户的严格策略

项目有 `reassessment: rules/strict.md` 和 `optimizationReview: rules/opt.md`。读取时报告前者不兼容，提示改用 `correctionReview`，不给默认修正指导，保留优化指导路径。经授权改用正确的键并移除冲突项后，两项分别按原指定路径解析。

#### Git 设置独立回退

只配置 `git.merge.strategy: ff-only` 时，保留 `ff-only`，隔离方式为 `ask`，归档后删除分支的设置为 `false`，没有提交说明指导。合并策略为 `rebase`、删除设置为字符串 `"true"` 时，分别回退到 `no-ff` 和 `false`。另有 `git.commitMessage.archive` 时，告警并提示使用 `git.commitGuide`。

#### YAML 能否转换决定还能检查什么

`optimization` 下有复合键 `? [a, b]`，`decomposition` 所指文件缺失。转换成功时，查询保留有效字段，校验既报告忽略项又报告 `CONFIG_REFERENCE_UNREADABLE`，都不显示集合键转换提示。如果另有 `stageRules`，也单独报告该字段不兼容。

若 YAML 解析或转换失败，则只报告 `CONFIG_UNREADABLE` 并提供修复信息，不推断分解、动态维护或复审指导的引用，原文件不变。

### Section: 分解、动态维护与复审指导

下面四个字段各自选择一份指导。未配置某项时，使用该项的默认文件；指定文件时，整份替换该项默认指导，不与其他项合并。

| 字段 | 默认路径 | 使用时机 |
|---|---|---|
| `decomposition` | `.xirang/references/model/decomposition.md` | [形成或重组层级](element:model-authoring)前，以及[判断已有模型的改动范围](element:model-maintenance)前 |
| `modelMaintenance` | `.xirang/references/model/maintenance.md` | [判断已有模型的改动范围](element:model-maintenance)前，与分解指导一起使用 |
| `correctionReview` | `.xirang/references/quality/review-after-corrections.md` | Agent 在整轮修正后判断是否需要 Review after Corrections |
| `optimizationReview` | `.xirang/references/quality/review-after-optimization.md` | Agent 根据累计保留的优化判断是否需要 Review after Optimization |

每项只接受非空的指导文件路径，不接受内联正文。绝对路径包括 Windows 盘符路径。相对路径以项目根目录为基准，遵循[路径规则](element:results-and-diagnostics)。不含路径分隔符的值也按相对路径定位，不按方法名查找。非字符串、空串，或相对路径含反斜杠或 `..` 路径段时，普通读取告警并略去该项，不用默认文件顶替。

普通加载原样提供路径，不检查文件是否存在，也不解释正文。[读取指导和校验配置](element:config-command)时检查所指文件是否存在且可读。工作开始时[读取挂接点](element:extensions)也作这项检查，路径不合法、文件缺失或不可读都按读取失败处理。

Agent 在对应决策点读取并执行各自的复审指导。项目可以单独要求所有修正或所有保留的优化都接受独立复审。这些选择不改变委派、交付或导入协议，也不由 CLI 裁决是否复审。
