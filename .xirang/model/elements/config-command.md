---
entity: element-declaration
identity: config-command
kind: capability-specification
parent: cli
title: Config Command
definition: Config Command 是息壤配置说明、查询、检查与管理的命令族。它以 config 介绍项目配置、以 project 查询有效数据、以 check 只读诊断可用性和作用范围，并保留全局工具设置的 path、list、get、set、unset、reset、edit。它区分项目配置和全局工具配置，不编写用户意图或重复交付工作流静态提示词。
---

## Specification

### Section: Scope and Non-goals

Config Command SHALL 提供项目配置说明、查询、只读检查和全局工具配置管理，明确各入口作用域。项目配置修改由用户或授权 Agent 完成；全局管理命令不作为项目写入接口。

### Section: Business Logic

`config project --select hooks.semantic-delta.before` SHALL 返回项目该 hook 点的有效原文；config check SHALL 将 `semantic-delta.before` 识别为合法 hook 点。

命令族 SHALL 按项目读取与全局管理的作用域交付数据、诊断和操作结果。

#### 项目入口

无子命令的 `xirang config` SHALL 展示配置路径、全部受支持字段、用途、默认值、合法值或示例及作用范围；未初始化也可查看，不创建文件。说明与 YAML 来自同一字段定义，可使用英文。顶层 help 与 config --help SHALL 区分 config、config project、config check 和全局管理命令。

`config project` SHALL 读取当前磁盘并返回共享归一化数据，完整查询包含适用的 proseLanguage、context、decomposition、correctionReview、optimizationReview、architecture、extensions、hooks、git。可重复 --select 按点路径选择并保留原嵌套结构；hook 点名中的点号作为点名的一部分匹配（如 `hooks.apply.self-review.before`）。合法未配置可选字段省略，无字段时返回 {}。不提供 `--artifact` 选项。

只选核心字段时 SHALL 不读取扩展声明。完整查询和扩展字段选择保留有效的核心字段选择规则，仅将唯一确认的扩展作为扩展值来源，不读取知识正文。选择扩展字段时将点路径首段与该扩展的完整名称精确匹配。仅指定名称时选择扩展根，其余各段定位该扩展的字段。

`config project` 的诊断 SHALL 与请求范围对应：只输出影响所选字段的诊断，与所选字段无关的配置问题合并为一条 info 诊断，给出数量并指向 `xirang config check`；完整查询时全部诊断都相关。非法取值回退为默认值时，以 `CONFIG_VALUE_INVALID` warning 指明文件、行、原值与所用默认值，并以 `affects` 指向该字段，stdout 末尾提示该警告影响的字段，使回退值与显式值可区分。完整查询包含 `hooks` 时附一条 info 诊断，说明这里只有项目内联的追加内容，各点的完整有效指导由 `xirang hooks --read <point>` 取得。选择路径非法时，诊断以结构化字段列出合法的字段路径。修复模板路径与给 Agent 的修复提示在一次调用中只出现一次。

文本以紧凑 YAML-like 表达，JSON 的 `data` 只承载所请求数据；context/hooks 原文、换行及特殊字符在解码后相同，不附 prompt fragments、compiledLines 或重复静态指导。git 保持 isolation、merge.strategy、branch.deleteAfterArchive、commitGuide 结构，语言、背景、制品规则和操作配置遵守共享消费范围。

`config project --read <字段>` SHALL 只支持 decomposition、correctionReview、optimizationReview 与 git.commitGuide，单独使用。git.commitGuide 已配置且可读时，第一行输出 `# git.commitGuide: <路径>`，随后输出该文件全文；未配置时输出为空；所指文件不存在或不可读时 stderr 告警、stdout 为空，均退出 0。decomposition、correctionReview 与 optimizationReview：解析有效路径后，第一行输出 `# <字段>: <路径>`，随后输出该文件全文，退出 0；文件不存在或不可读时非零退出，诊断给出路径与来源字段，并写明 Agent 须告知用户、停止依赖它的工作且不改用其他指导；值不含路径分隔符时诊断另提示该字段不再接受裸名称、需改用路径；字段未配置而默认文件缺失时提示运行 `xirang update` 恢复。`--select` 仍只返回路径值。

配置说明与模板 SHALL 给出 `correctionReview` 与 `optimizationReview` 的各自作用范围和默认路径，说明可复制相应默认文件、修改后以绝对路径或项目根相对路径选用。两者分别决定何时需要独立复审，可要求所有修正或所有保留的优化接受复审。两者均不配置协议格式。

`config check` SHALL 汇总所有可独立检查的问题，包括重复身份及各引用位置；两个已启用扩展均缺声明时报告两条路径，同一合法声明中两个知识文件均缺失时报告两个文件。

`config check` SHALL 只读详细检查 YAML、嵌套字段名、类型/取值、hook 点名，有效 decomposition、correctionReview 与 optimizationReview 所指文件的存在性与可读性，已启用扩展的名称、目录、`extension.yaml` 与知识文件；git.commitGuide 所指文件不可读只告警。报告实际路径、最终有效值、显式/默认来源、忽略与回退内容、作用阶段/制品/操作、问题原因与修正建议；支持 --json，不提供精简模式或专用筛选，Agent 可自行处理 JSON。独立可检查部分须全部完成，不能解析的部分说明不可检查，不伪造值。检查不证明自然语言规则已执行。

check 的结果 SHALL 先给结论：文本首行写明所检查的文件、`valid` 或 `invalid` 及错误与警告数，以及未采用的配置文件；JSON 的 `data` 含 `file: {path, present, unusedFiles}`、`valid`、`checkable` 与 `fields`，每个字段只在 `fields` 中出现一次，不另附与之重复的有效值映射或与诊断重复的警告列表；文本不使用 YAML 锚点或别名。字段来源 `source` 取 `explicit`、`default`、`absent`、`fallback`、`ignored`，或以 `alias:<旧字段名>` 表示该值来自旧字段名。YAML 无法解析时 `fields` 为空列表且 `checkable` 为 false，不列出伪造的缺失字段。`.xirang/` 存在但缺少项目配置文件时报 `CONFIG_FILE_MISSING`，不暴露底层文件系统错误。同一配置问题在 `config project` 与 `config check` 中使用同一诊断 code，`level` 按对该命令的影响确定。

文件选择 SHALL 为 .yaml 优先、.yml 回退，同时存在时在 `unusedFiles` 中标明 .yml 未采用，不合并。默认请求数据写 stdout，警告/错误写 stderr；JSON 统一交付业务结果与结构化诊断；跨平台定位和判断一致。

配置格式错误时，CLI SHALL 报告生效文件、原因、已有的可靠字段或位置、简短修复提示及当前模板获取方式。影响所请求数据的项目配置错误和相应加载警告须直接要求 Agent 向用户说明并询问处理方式，已有决定则遵循；字段或取值错误还应指引查阅 `xirang config` 核对拼写和支持值。按授权处理时保护原意、注释、无关值和排版，修复后运行 `xirang config check` 并说明改动与结果。项目配置损坏时也能在当前工作区取得模板。普通成功或非格式问题不附带修复材料。

#### 全局入口

全局 path/list/get/set/unset/reset/edit SHALL 使用实际 JSON camelCase 键及点路径，帮助明确标注全局作用域。其 --scope 默认为 global，只支持 global；项目读取使用 project/check 的显式入口。

| 命令 | 行为 |
|---|---|
| path | 返回全局配置绝对路径，退出 0；文本只输出路径，JSON 为 `{path, exists}` |
| list | 返回全部有效配置，文本为缩进 YAML-like，--json 以 data 返回有效配置 |
| get <key> | 返回原始标量；对象用 JSON；支持 featureFlags.someFlag 等嵌套路径；不是合法键时报 `CONFIG_KEY_UNKNOWN`，合法但未设置时报 `CONFIG_KEY_UNSET` 并给出默认值，诊断列出合法键 |
| set <key> <value> | true/false 转布尔，合法整数/浮点转数字，其余为字符串；--string 强制字符串；必要时创建中间对象，写入前校验 |
| unset <key> | 移除覆盖后采用默认；不存在则保持文件不变并退出 0 |
| reset --all | 确认后删除全局文件或重置默认；-y 跳过本次确认 |
| edit | 默认使用 EDITOR 或 VISUAL 打开全局配置，缺失时以默认值创建，等待 editor 关闭 |

无数据、无诊断的成功写操作 SHALL 退出 0，默认静默，JSON 仅返回成功。set 默认拒绝未知键，--allow-unknown 只允许普通未知键，不能绕过字段值校验或已知禁止路径。

hooks SHALL 可通过既有 --select 点路径查询，例如 config project --select hooks.explore.before --json 保留嵌套结构并只交付该点内容；--select hooks 返回有效映射。config 说明、注释示例与 check 使用 hook 表的同一组点定义，说明各点时机、空值以及内部角色只取得自身点；Agent 读取某点合并后的内容使用 `xirang hooks --read <point>`。

复审指导的查询和读取 SHALL 将[不兼容旧键](element:project-config-loading)的诊断关联到对应的新键。指定旧键作为选择或读取参数时仍按不支持的字段处理。存在对应旧配置时，读取该项指导失败，不输出默认文件正文。

### Section: Edge Cases and Exception Handling

命令 SHALL 按以下边界给出具体诊断，并保持只读操作及失败写入的文件不变。

| 条件 | 结果 |
|---|---|
| 扩展名重复 | check 退出 1 并继续独立检查；project 完整投影省略冲突的扩展值，显式选择无有效归属的扩展路径按非法选择处理；核心字段不受影响 |
| check 未初始化、配置缺失/不可读、YAML 失败、无扩展归属的普通未知顶层字段、未知嵌套字段/hook 点名、非法值、引用缺失/不可读、已启用扩展无效 | 报检查位置、原因和修正建议，退出 1；存在回退时说明真实回退，未知名提示可能拼写错误，其余独立检查继续 |
| check 发现不兼容历史键 | 退出 1，不自动改写；不要求配置版本；按[项目配置](element:project-config-loading)报告旧复审键对应的新键 |
| check 仅有明确忽略名单中的输入 | 逐项警告并建议删除，退出 0，不作为有效值 |
| 可选字段未填写 | 正常默认或无附加要求，无错误时退出 0 |
| project 的 --select 路径非法，或使用已移除的 --artifact | 非零退出并给出诊断；合法但未配置字段仍是有效空查询 |
| project 的 --read 字段不是 decomposition、correctionReview、optimizationReview 或 git.commitGuide | 非零退出并列出支持的字段 |
| --read 所指分解或复审文件不存在或不可读 | 非零退出；诊断含路径、来源字段及“告知用户、停止依赖它的工作、不改用其他指导”的要求；默认文件缺失时提示运行 `xirang update` |
| get 请求不存在的键 | 退出 1，默认 stdout 为空，诊断区分非法键与未设置的合法键并定位键；JSON 返回失败与诊断 |
| set 未允许的未知键或非法值 | 错误退出 1，不写文件，诊断使用注册表 code 且消息不带 `Error:` 前缀；featureFlags 的值须为布尔 |
| set propose、propose.smartRouting、propose.requireExplore、optimization 及其子键 | 即使 --allow-unknown 也拒绝并不写入 |
| reset 缺少 --all | 错误退出 1 |
| reset --all 的 JSON 调用缺少确认 | 不等待输入、不写入；指明须经用户同意再带 --yes 重试 |
| edit 使用 JSON | 在创建配置或启动编辑器前拒绝并提示改用交互入口 |
| 默认 edit 未配置 EDITOR/VISUAL | 提示设置 editor 并退出 1 |
| 全局管理请求 --scope project | 报不支持该管理作用域，退出 1，不执行配置操作 |

检查、查询和说明 SHALL NOT 创建、修改、恢复或修理项目配置。全局 edit 创建全局文件不改变 setup 独占项目配置创建的边界。

### Section: Key Acceptance Cases

以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

#### Acceptance Case: 非项目目录查看说明

未 setup 的目录运行 config，能看到字段、默认值、范围与三个入口，磁盘不产生项目配置。

#### Acceptance Case: 项目组合查询

--select proseLanguage --select hooks.proposal.before 只返回有效语言和 proposal 点内容，不返回 semantic-delta 点内容。修改语言后再次查询，返回新值。

#### Acceptance Case: Semantic Delta 点贯通

hooks["semantic-delta.before"] 为 ["保持完整目标内容"] 且 hooks["proposal.before"] 为 ["说明动机"] 时，`config project --select hooks.semantic-delta.before --json` 仅在 `data.hooks["semantic-delta.before"]` 返回 ["保持完整目标内容"]；check 不把 semantic-delta.before 判为未知点；`--artifact semantic-delta` 非零退出。

#### Acceptance Case: 有效空查询与拼写错误

合法可选字段未配置时返回空映射且退出 0，JSON 的 data 为 {}；拼错选择路径时非零退出并给出具体诊断，不冒充空结果。

#### Acceptance Case: 项目配置错误交由用户决定

项目配置含非法值时，check 退出 1，错误指明文件、字段、原因并指导 Agent 询问用户如何处理，文件字节不变。用户已经决定后按授权修正并复检。

#### Acceptance Case: 独立问题聚合

git.isolaton 与 hooks["unknown.before"] 同时存在：两项均被定位，check 退出 1，原文件不变。

#### Acceptance Case: 警告与可选缺失

其他配置合法且含 optimization 时，check 警告列出节点、有效值不包含它、退出 0；未配置 context 不产生背景义务。

#### Acceptance Case: 双扩展名与引用

同时有 .yaml/.yml 时只检查 .yaml，并在首行与 `file.unusedFiles` 列出 .yml 未采用；活动配置引用不存在文件时报具体路径并退出 1，不修改配置。

#### Acceptance Case: 全局类型与保护

set featureFlags.newFlag true 保存布尔并默认成功静默；set someFutureKey 123 默认拒绝，--allow-unknown 可保存数字；该选项不能保存 propose.smartRouting 或 optimization，也不能接受非法 featureFlags 值。

#### Acceptance Case: 全局读取与编辑

默认 get 不存在键时退出 1 且 stdout 空；unset 不存在键退出 0 且文件不变。配置 EDITOR 且全局文件缺失时默认 edit 可创建全局默认文件，不创建项目配置。

#### Acceptance Case: hook 点路径

配置 hooks 的 explore.before、apply.before 与 design.before：--select hooks.explore.before 只返回 Explore 内容；--select hooks.apply.before --select hooks.design.before 同时保留两点，不交付 Explore 内容。合法未配置的 hooks.snack.before 是空查询，hooks.planner.before 为非法选择路径而报错，hooks.reviewer.before 为合法选择路径，check 对非法配置键也报告错误。

#### Acceptance Case: 读取提交说明指导

git.commitGuide 为 `~/.codex/skills/git-commit-reasons/SKILL.md` 且文件存在：`config project --read git.commitGuide` 首行输出 `# git.commitGuide: ~/.codex/skills/git-commit-reasons/SKILL.md`，随后输出全文，退出 0。文件被删除后：stderr 告警，stdout 为空，退出 0；未配置时 stdout 为空，退出 0。

#### Acceptance Case: 读取指导文件全文

decomposition 未配置且默认文件存在：`config project --read decomposition` 首行输出 `# decomposition: .xirang/references/model/decomposition.md`，随后输出该文件全文，退出 0。decomposition 为 docs/method.md 而文件不存在：非零退出，诊断含 docs/method.md、来源字段 decomposition，以及告知用户、停止依赖它的工作、不改用其他指导的要求。decomposition 为 c4 且项目根下没有 c4：诊断另提示该字段不再接受裸名称、需改用路径。缺省时删除默认分解文件后 `--read decomposition` 非零退出并提示运行 `xirang update`。

#### Acceptance Case: 扩展名限定同名字段

扩展 A 和 B 各有 `Demo` 字段。`A.Demo: quick` 与 `B.Demo: strict` 应在完整投影同时呈现，分别选择时只返回对应扩展的值；交换启用顺序，归属与值保持一致。单选 `git.isolation` 或与 `B.Demo` 以任意顺序一起选择，内置隔离策略均不被遮蔽。

#### Acceptance Case: 完整扩展名与嵌套字段

声明扩展名 `acme.quality` 时校验失败。启用扩展 `acme` 并配置 `quality.mode: strict` 后，`--select acme.quality.mode` 返回 `{"acme":{"quality":{"mode":"strict"}}}`。

#### Acceptance Case: 分别读取复审指导

未配置两项覆盖时，`config project --read correctionReview` 首行为 `# correctionReview: .xirang/references/quality/review-after-corrections.md`，随后为该文件全文。`--read optimizationReview` 单独返回 `# optimizationReview: .xirang/references/quality/review-after-optimization.md` 及对应全文。两项分别与 `--select` 或 `--json` 混用均拒绝。

#### Acceptance Case: 不可读不代用

普通修正指导指定 `docs/review.md` 但不存在，优化后复审默认文件也被删除。`config check` 分别报告两项 `CONFIG_REFERENCE_UNREADABLE` 和路径，退出 1。读取各自指导均非零退出，要求告知用户并停止依赖该项的工作，不代用其他策略；默认文件缺失另提示 `xirang update`。`--select decomposition` 仍返回可用路径。

#### Acceptance Case: 配置仍使用已撤销的点

项目 `hooks` 同时含 `seal.before` 与 `apply.after`。`config check` 报告前者为未知点并退出 1，保留配置原件；后者仍可按合法点单独读取。

#### Acceptance Case: 终端上不执行待确认操作

配置了 EDITOR 但全局文件尚不存在时，`config edit --json` 不创建文件、不启动编辑器。已有配置时 `config reset --all --json` 不读人工输入、不改变文件。两者非零退出且给出原因和下一步。

#### Acceptance Case: 不支持的指导字段

未启用同名扩展的项目中，`reach` 不出现在框架字段说明、模板或有效配置。`config project --read reach` 与其他不受支持的读取参数一样非零退出，列出支持字段。`--select reach` 按非法选择路径处理。配置中保留 `reach: docs/custom.md` 时，`config check` 按普通未知字段报错并退出 1，不检查该路径指向的文件；配置原件与独立复审指导均不受影响。

#### Acceptance Case: 独立冲突与读取范围

两个启用目录均声明 `A`，另有合法的 `B`，配置含 `A.Demo: quick`、`B.Demo: strict`。仅选 `git.isolation` 不打开声明；完整投影不含 A，保留 B 的 strict，显式选择 `A.Demo` 非零退出。再使两个其他声明不可读且 B 引用的两个知识文件缺失，check 同时报出 A 的两处引用、两个声明路径与两个知识文件，配置原件不变。

#### Acceptance Case: 回退值可见且诊断限于所选字段

配置中 `git.isolation: maybe` 非法，另有与之无关的未知字段 `apply.x`。`config project --select git.isolation` 给出 `isolation: ask`，stderr 为 `CONFIG_VALUE_INVALID` warning 并说明使用默认值 ask，JSON 诊断 `affects` 为 ["git.isolation"]，stdout 末尾提示该警告影响 git.isolation；`apply.x` 只计入一条 info，指向 `xirang config check`。`config project --select proseLanguage` 不输出 git.isolation 的 warning，只有一条指出 2 个其他配置问题的 info。

#### Acceptance Case: 检查结论前置且不重复

同一配置运行 `config check --json`：`data.valid` 为 false，`git.isolation` 只在 `fields` 中出现一次，`source` 为 `fallback`；不含与 `fields` 重复的有效值映射或与诊断重复的警告列表。YAML 无法解析时 `fields` 为 [] 且 `checkable` 为 false。

#### Acceptance Case: 旧键不能导致读取默认策略

配置中只有 `optReassessment: rules/opt.md` 时，`config project --read optimizationReview` 非零退出，指明旧键和新键，不输出默认策略；`config check` 报错。即使又写入 `optimizationReview`，旧键仍须处理。以旧名调用 `--select` 或 `--read` 均失败。
