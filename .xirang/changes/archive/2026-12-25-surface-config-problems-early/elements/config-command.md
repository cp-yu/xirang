---
entity: element-declaration
identity: config-command
---

## MODIFIED Sections

### Section: 按请求范围报告问题

每次调用按[结果与诊断](element:results-and-diagnostics)提供必要的配置引导。`config project` 和 `config check` 对同一问题使用相同的诊断码，级别按对本次调用的影响确定。

- 完整查询报告全部配置诊断。选择字段时，逐项报告影响所选数据的诊断，其他配置问题合为一条 info，说明数量并指向 `xirang config check`。
- 某个问题使所选字段的返回值被省略、回退或改变，才算影响该字段。`extensions` 的值是启用列表，列表中的扩展声明损坏或重名并不改变它。
- 扩展的声明损坏，导致所选的扩展字段查询失败时，指出读不了的声明文件。声明中连扩展名都读不出时，说明它可能是原因，不断言有关或无关。
- 非法值回退到默认值时，查询给出 `CONFIG_VALUE_INVALID` 警告，指出文件、行号、原值、采用的默认值和受影响字段。默认输出还在查询结果末尾标明哪些字段受警告影响，使回退值与显式值可以区分。
- 每条影响请求数据的项目配置错误和普通加载时相应的警告，都直接要求 Agent 向用户说明并询问如何处理；已有适用决定时按决定处理。CLI 不代为询问，回退或校验结果不代替授权。字段或取值有误时，还指引通过 `xirang config` 核对拼写和支持的值。
- 格式错误按[格式诊断](element:results-and-diagnostics)报告生效文件和已有的可靠字段或位置。即使项目配置损坏，仍能在当前工作区取得现行模板。

### Section: Key Examples

#### 选择名称中带点号的挂接点

`semantic-delta.before` 的内容为 `["保持完整目标内容"]`，`proposal.before` 的内容为 `["说明动机"]`。校验识别两个合法点。`xirang config project --select hooks.semantic-delta.before` 只返回前一组原文，仍以完整点名标明，不把点名中的点号当作层级。改为 `--select proseLanguage --select hooks.proposal.before` 时，只返回有效语言和后一组原文。修改语言后重查，得到新值。

项目还配置了 `explore.before`、`apply.before` 和 `design.before`。单选 `hooks.explore.before` 时只有 Explore 的要求。合用 `--select hooks.apply.before --select hooks.design.before` 时，两个点都保留，不含 Explore 的要求。校验说明每项只在对应的挂接点生效。因此 `design.before` 只约束 `design.md` 的编写。

未配置的 `hooks.snack.before` 是合法选择，单选成功，返回空映射。`hooks.reviewer.before` 是合法路径；`hooks.planner.before` 则选择失败，写在项目配置中也会使校验失败。配置中有未知挂接点时，合法的 `apply.after` 仍可单独读取。

#### 同名字段由扩展名区分

两个扩展各有 `Demo` 字段。完整查询同时返回 `A.Demo` 的 `quick` 和 `B.Demo` 的 `strict`，单选各得其值。交换启用顺序不改变结果。单选 `git.isolation` 不打开扩展声明，与 `B.Demo` 按任一顺序合选也不会被遮蔽。

`acme.quality` 作为扩展名不能通过校验。已启用 `acme` 且它的 `quality.mode` 为 `strict` 时，`--select acme.quality.mode` 只返回这个值，并保留原有的嵌套结构。

#### 启用列表与扩展是否完好

项目启用 `Valid`、两个重名的扩展和一个声明损坏的扩展，`Valid.setting` 为 `strict`。`--select extensions --select Valid.setting` 返回完整的启用列表和 `strict`，重名与损坏合为一条 info。只选 `extensions` 时，同样返回完整列表，不逐条警告。

`Valid` 的声明只有 YAML 标签警告时，单选 `Valid.setting` 仍得到 `strict`，这条警告计入 info。声明改为 `hooks: 3` 而仍能读出名称时，单选 `Valid.setting` 失败，诊断指出该声明是原因。声明损坏到读不出名称时，查询同样失败，诊断指出该文件并说明它可能是原因。

`context: !foo hello` 的标签无法识别，单选 `context` 得到 `hello`。返回值丢掉了标签，因此逐条警告。

#### 重名、声明不可读与指导缺失并存

两个目录都声明 `A`，另有合法的 `B`。完整查询略去 `A`，保留 `B.Demo` 的 `strict`，显式选择 `A.Demo` 以非零退出。再有两个其他扩展的声明不可读、`B` 引用的两个指导文件缺失时，校验同时报告 `A` 的两处引用、两个声明路径和两个指导文件，退出 1，原件不变。

#### 路径有效不等于指导可用

`decomposition` 指向不存在的 `docs/method.md` 时，查询仍给出这个路径，读取失败并指明字段和路径。改成 `c4` 后，查询得到 `c4`。若项目根目录中没有这个文件，读取失败，另提示使用指导文件路径。省略该字段时，读取的是默认文件；若默认文件也缺失，则提示 `xirang update`。

同样，`correctionReview: stricter` 对应项目根目录中的 `stricter`，即使文件不存在也能查询到路径，读取和校验才报告不可用。

项目指定的 `correctionReview` 文件 `docs/review.md` 不存在，默认的优化后复审指导也被删除。校验分别指出两条路径，给出两条 `CONFIG_REFERENCE_UNREADABLE`，退出 1。分别读取两项指导均失败，要求告知用户并停止依赖该项的工作；只有后一项提示恢复默认文件。仍能单独查询分解指导路径。

#### 提交说明指导被删除

`git.commitGuide` 为 `~/.codex/skills/git-commit-reasons/SKILL.md`。当前平台的用户主目录下有这份可读文件时，`--read git.commitGuide` 先标明来源字段和配置中的路径，再给出全文。删除文件后再次读取，stderr 有警告，stdout 为空。去掉这项配置后再读，两者都为空。三次均退出 0。

#### 回退与无关问题

`git.isolation: maybe` 非法，另有未知字段 `apply.x`。单选 `git.isolation` 时，得到 `ask`，警告标明该字段使用了默认值，并指出受影响的只有这一项。`apply.x` 只计入一条指向 `xirang config check` 的 info。改为单选 `proseLanguage` 时，只有一条说明另有两个配置问题的 info。

对同一配置运行 `xirang config check`，结论为无效，`git.isolation` 只列一次，来源标为回退。如果 YAML 本身就无法解析，结果标明无法逐字段校验，不列任何字段。

#### 未知键不影响语言设置

项目配置了 `configVersion: 3` 和 `proseLanguage: 中文`。完整查询保留有效语言，对未知字段 `configVersion` 告警；校验对该字段报错。两条诊断都提示 Agent 主动询问用户尚未决定的处理方式。CLI 自己不交互、不删除该字段。

#### 忽略项和拼写错误

项目配置没有版本号，只有 `optimization` 被忽略，其他配置都合法。校验只对 `optimization` 发出警告并建议删除，有效值不含它，退出 0。再写入 `git.isolaton` 和 `hooks["unknown.before"]`，普通读取仍保留合法的语言设置，校验则分别指出两个未知名称，退出 1。两次校验都不改变文件。

#### 未知字段的值像指导路径

项目未启用名为 `reach` 的扩展，配置中有 `reach: docs/custom.md`。这不是框架提供的指导字段，不列入说明、模板和有效配置。`--read reach` 失败并列出支持的字段，`--select reach` 报告非法选择路径。校验按未知字段报错并退出 1，不检查 `docs/custom.md`，不影响独立的复审指导或配置原件。

#### 补上现行键仍有冲突

项目只有 `optReassessment: rules/opt.md` 时，`--read optimizationReview` 以非零退出，指明这两个键，不输出默认策略，校验也报错。又写入 `optimizationReview` 并不能消除冲突。用 `optReassessment` 调用 `--select` 或 `--read` 都失败。
