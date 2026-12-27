---
entity: element-declaration
identity: project-config
---

## MODIFIED Sections

### Section: 新建与更新

CLI 中只有 `xirang setup` 创建项目配置。它使用不含版本号的现行模板，写入以下设置：

| 字段 | 初值 |
|---|---|
| `schema` | `semantic-model` |
| `architecture.outline.definitionDepth` | `2` |
| `extensions` | `[git]` |
| `decomposition`、`modelMaintenance` | 「分解、动态维护与复审指导」中各自的默认路径 |
| `git.isolation`、`git.merge.strategy`、`git.branch.deleteAfterArchive` | 各自的默认值 |

模板提供字段说明，用注释介绍可选的写作语言、`context`、`hooks`、`correctionReview`、`optimizationReview` 和 `git.commitGuide`，不为举例而启用它们。模板、CLI 文档、[配置说明、查询与校验](element:config-command)对字段含义、合法值、默认值和作用范围的解释一致。

解析时可以省略 `schema`，不告警。填写时只接受 `semantic-model`，数字或空串等非法值告警并略去。配置可解析而 `schema` 缺失或被略去时，有效值为 `semantic-model`。

`architecture.outline.definitionDepth` 为非负整数。新建配置、查询有效值和[显示模型总览](element:arch-outline)都采用默认深度 `2`。值非法时，普通读取告警并回退到 `2`，[配置校验](element:config-command)则报错。

项目配置不要求版本号，不按版本转换。`setup` 与 `update` 都不代为转换不兼容的字段。安装与更新怎样保护原件、处理缺失、不可解析或不兼容的项目配置，见[工作区的创建与保护规则](element:workspace)。

### Section: Key Examples

#### 一次要求与长期设置

讨论模型总览深度时，用户说“以后默认显示到深度 3”，Agent 将 `architecture.outline.definitionDepth` 设为 `3`。正在讨论配置时说“改成深度 3”，也这样处理。“这次显示到深度 3”则只在本次使用 `--depth 3`。用户要求默认使用 worktree 时，修改 `git.isolation`，不另存同义的个人偏好。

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

## REMOVED Sections

### Section: 分解与复审指导

## ADDED Sections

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
