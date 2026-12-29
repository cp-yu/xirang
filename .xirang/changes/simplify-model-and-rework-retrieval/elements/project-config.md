---
identity: project-config
---

## MODIFIED Sections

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
