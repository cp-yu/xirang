---
entity: element-declaration
identity: extension-mechanism
kind: capability-specification
parent: extensions
title: Extension Mechanism
definition: Extension Mechanism 是扩展向息壤注入知识的统一机制，独立建模以让 hook 点、扩展声明、启用顺序与送达方式在一处定义。它包含中心 hook 表、扩展目录声明与启用、同一点内容的合并顺序、工作面中读取指令的生成、随 CLI 成功输出携带的完成后内容、`xirang hooks` 查询与生成的 `.xirang/hooks.md`。它不包含具体扩展注入的内容（如 Git 扩展），也不包含项目配置字段的解析与迁移规则。
---

## Specification

### Section: Scope and Non-goals

Extension Mechanism SHALL 定义 hook 点及其契约、扩展的声明与启用、同一点内容的合并、内容送达 Agent 的方式，以及面向用户的 hook 文档与查询。hook 只追加知识。

不包含替换型定制：`context`、`decomposition`、`correctionReview`、`optimizationReview` 保持为框架定制点。扩展不提供由 CLI 执行的程序；内置扩展与项目扩展能力相同，都只在 hook 点注入知识并由扩展名确定自己的配置命名空间。内部角色与制品不设 `.after` 点。

### Section: Business Logic

**hook 表。** 框架 SHALL 以代码中的一张 hook 表登记全部 hook 点；每个点登记名称、框架此时的保证与送达方式。生成、读取、文档与测试使用同一张表。点只用 `before` / `after` 两个词：

| hook 点 | 框架此时保证 | 送达方式与位置 |
|---|---|---|
| `explore`、`propose`、`build`、`snack`、`apply`、`archive` 的 `.before` | 阶段已选定，尚未开始 | 读取指令：各阶段 skill 入口 |
| `explore.self-review.before` | 即将进行 Design Summary 前的自查 | 读取指令：Explore Summary 门禁开头 |
| `propose.self-review.before` | 即将进行收尾一致性检查 | 读取指令：Propose 收尾检查开头 |
| `apply.self-review.before` | 即将为本次委派的目标、整体、提前局部或复审范围做自查 | 读取指令：`quality/review.md` 标题后，自查前 |
| `opt.before` | 进入优化步骤 | 读取指令：`quality/optimization.md` 的 `# Optimization` 标题后 |
| `reviewer`、`optimizer`、`experimenter` 的 `.before` | 内部角色已接受委派 | 读取指令：角色说明入口 |
| `proposal`、`design`、`tasks`、`semantic-delta` 的 `.before` | 即将编写该制品 | 读取指令：该制品的 artifact reference |
| `explore.after`、`propose.after`、`snack.after` | 阶段到达完成点：Explore 交接 Propose、Propose 收尾状态输出之后、Snack 结束总结之前 | 读取指令：完成步骤 |
| `apply.after` | 主 Agent 已判断实施完成，尚未总结 | 读取指令：`apply/output.md` 中完成判断之后、汇报之前 |
| `build.after` | Candidate 已提升为正式模型 | 随 `xirang candidate promote` 成功输出携带 |
| `archive.after` | 归档已成功，输出注明归档模式 | 随 `xirang archive` 成功输出携带 |

读取指令按表中的入口交付：`explore/summary.md` 在 “Before a ready Summary:” 前及交接末尾；`propose/closing.md` 在完整收尾检查前及交接后；Snack 在结束总结前。Apply 的点分别由阶段与表中对应的 reference 交付。实施完成时由主 Agent 主动读取并遵循 `apply.after`，不等待 CLI 写入或归档。修订由 Propose 入口读取 `propose.before`。返回探索入口读取 `explore.before`，不触发独立 Summary 的专用点。不在 `.xirang/hooks/` 写内容副本；config 与 setup 的引导指向 `.xirang/hooks.md`。

**扩展声明与启用。** 项目配置的 `extensions` SHALL 按顺序列出启用的扩展：内置扩展按名称引用，项目扩展按目录路径引用。扩展目录含 `extension.yaml`，声明 `name` 与 `hooks`（hook 点 → 知识文件）；`name` 是扩展稳定且唯一的 identity，也是其配置顶层键，独立的 `configNamespace` 声明无效。扩展名 SHALL 不含点号 `.`。第三方扩展名须避开框架保留的配置根键（含 `correctionReview`、`optimizationReview` 及已退役而保留的 `reassessment`、`optReassessment` 等根键）；声明检查须指出扩展名与冲突的前缀。内置 `git` 使用 `git.*`。扩展配置不得遮蔽核心字段，混合选择时仍按各自归属返回。内置扩展随 CLI 发布，由 setup 安装到 `.xirang/extensions/<name>/`。项目配置的 `hooks` 是项目自身的内联内容：hook 点 → 字符串数组。

**有序发现。** 对同一启用集合，配置投影、校验和 hook 加载 SHALL 共用引用解析、声明校验与身份归属判定。按启用顺序解析目录与声明，保留每项来源及问题；内置 Git 目录只接受 `git`。Windows、macOS 和 Linux 按平台路径规则定位同一项目下的声明，以声明名而非目录名或引用写法识别扩展。先判定集合中的身份唯一性，再使用有效归属；知识文件按消费范围另行读取。

**合并。** 同一 hook 点的内容 SHALL 先按 `extensions` 的列表顺序拼接各扩展的知识文件，再追加项目 `hooks` 中的内联内容；每段前加来源标题 `**Additional guidance from \`<source>\`:**`，`<source>` 为扩展名或 `project hooks`。内容只追加到内置指导之后，不替换内置指导；Philosophy 中不属于默认值的事项（已确认意图、用户授权、门禁、协议格式、角色写入边界与关键路径保证的可信证据）不因注入内容改变。`.before` 内容从该点起适用；需要先于后续工作完成的动作由注入内容自行写明。

**送达。** 框架 SHALL 在每个显式读取点的登记位置固定生成一行 `Follow the output of \`xirang hooks --read <point>\`.`，不内嵌正文。读取时先验证启用扩展的声明及本点引用；失败非零退出，不输出部分指导，诊断以 `HOOK_EXTENSION_INVALID` 指出实际出错的扩展、文件与 hook 点（不归咎于被请求的点）及原因，并在 `suggestion` 中提示 Agent 告知用户。验证通过后按合并顺序输出，合法空点成功返回空。`hooks --read` 的文本保持合并后的 Markdown，不含生成标记注释；JSON 的 `data` 为 `{point, delivery, sections}`，`sections` 按合并顺序每项 `{source, kind, content}`，`kind` 为 `extension` 或 `inline`，空点为空列表。新增、修改与清空内容下次读取即生效，无须 update。随 CLI 输出携带的点只在对应命令成功时给出该点内容：JSON 置于结果顶层的 `guidance`，每项注明所属点与各来源内容，不放入 `data`；文本在命令结果之后以分隔行标明以下为追加指导、不属于命令结果。命令失败或未完成新的状态转换时不给出。用户和 Agent SHALL 可随时通过 `hooks --read` 主动预览所有登记点，包括在实施完成、Candidate 提升、归档前分别读取 `apply.after`、`build.after`、`archive.after`。预览只显示指导，不执行操作或证明操作已完成；用户和 Agent 按约定使用内容，自动交付仍遵循登记时机。

**查询与文档。** `xirang hooks` SHALL 列出 hook 表、已启用扩展及各点当前生效的来源：每个点给出 `point`、`when`（触发时机）、`consumer`（读取该点的 skill、reference 或命令）、`delivery`（`read` 或 `output`）与 `additions`（追加内容的来源）；没有追加内容时文本写明仅有内置指导，不留空。文本以带表头的表格呈现全部点。某个已启用扩展无效时，列表仍给出其他来源的点并附该扩展的诊断，以非零退出。setup/update 由 hook 表生成 `.xirang/hooks.md`：按流程顺序列出各点名称、框架此时保证、送达位置或命令，给出各点先后关系的文字流程（如 `explore.before → explore.self-review.before → explore.after → propose.before → …`），以及 `hooks` 与 `extension.yaml` 的写法示例；静态点表与 CLI 一致，当前生效来源由运行时查询提供。

**独立验证。** `xirang extensions check [内置扩展名或项目扩展目录]` SHALL 只读验证扩展：项目扩展始终按目录定位，声明名不作为目录别名；指定对象时检查该扩展，无须先启用；不带参数时检查项目已启用的扩展。检查声明格式、hook 点名及所有声明的知识文件是否可读，不执行文件内容，并与 `config check` 使用同一检查逻辑，一次报出全部问题。通过退出 0，默认文本静默，JSON 的 `data` 为 `{checked}`，每项 `{name, kind, dir, hooks, files}`；未启用任何扩展时为空列表并附 info 诊断 `NO_EXTENSIONS_ENABLED`。失败非零退出，每个问题以 `EXTENSION_MANIFEST_INVALID`、`EXTENSION_HOOK_UNKNOWN`、`EXTENSION_KNOWLEDGE_UNREADABLE` 或 `EXTENSION_IDENTITY_CONFLICT` 指出扩展、相关路径和原因。 此命令不是 update 的步骤，也不是读取 hook 的前置操作。

### Section: Edge Cases and Exception Handling

下列情况 SHALL 按所列结果处理。

| 情况 | 结果 |
|---|---|
| `xirang hooks --read` 的点不在 hook 表中 | 非零退出，诊断 `HOOK_POINT_UNKNOWN` 以结构化字段列出有效 hook 点 |
| 读取一个当前没有内容的合法点 | 输出为空，退出 0 |
| 同一引用重复、不同引用定位同一声明，或不同目录声明同一 `name` | 报重复身份，指出名称及各冲突引用位置；不按先后取舍、不合并配置或知识、不重复加载。启用集合检查失败；`hooks --read` 非零退出且不给出任何部分指导，项目内联内容也不例外 |
| `extensions` 列出的内置扩展名未知、项目扩展目录不存在，或 `extension.yaml` 无效 | `config check` 报错并指出扩展与原因；读取受影响的点非零退出，不静默跳过该扩展 |
| 扩展声明的知识文件不存在或不可读 | 同上，诊断给出文件路径与扩展名 |
| 某点由空变为有内容或相反 | 指令不变，下次读取返回当前内容 |
| `candidate promote` 或 `archive` 失败、被拒或只返回既有归档位置 | 输出不含追加指导（`guidance`） |
| 放弃归档成功 | 输出含 `archive.after` 内容并注明模式为 abandon，由注入内容决定是否执行 |

### Section: Key Acceptance Cases

以下案例 SHALL 验证登记位置、合并顺序与来源，并区分主动读取和仅随新状态转换成功送达的内容。

#### Acceptance Case: 固定生成读取指令

项目 `hooks` 只有 `explore.before`、`propose.before`、`apply.before`、`reviewer.before` 与 `apply.after`，`extensions` 为空：update 后 Explore、Propose、Apply 入口与 Reviewer 角色说明各出现一行读取指令，返回探索入口也生成 explore.before 的读取指令，修订使用 Propose 入口；`apply/output.md` 在完成条件和总结之间只有一条 `apply.after` 读取指令；其余显式读取位置同样有各自的指令，读取未配置的点返回空。

#### Acceptance Case: 扩展先于项目内容

`extensions: [git]`，项目 `hooks["apply.before"]` 为 ["先读实现边界"]：`xirang hooks --read apply.before` 先输出 `**Additional guidance from \`git\`:**` 及 Git 扩展的隔离内容，再输出 `**Additional guidance from \`project hooks\`:**` 与「先读实现边界」。

#### Acceptance Case: 完成后内容只随成功输出

`hooks["archive.after"]` 有交付说明。归档被拒绝或只返回旧位置时没有 `guidance`；新归档成功才在 `guidance` 中交付该说明，`data` 注明实际模式。Candidate 提升失败时不交付 `build.after`。

#### Acceptance Case: 内容变化无需 update

`opt.before` 从空变为有内容、改写、再清空，全程不运行 update：同一条读取指令依次返回新增内容、新措辞和空输出。

#### Acceptance Case: 未启用的扩展也可验证

项目未启用 `./demo`。指定该目录检查成功且不启用它，JSON 的 `data.checked` 只含 demo；删除其声明的两个知识文件后再检查，非零退出并同时指出两个路径。不带参数则不检查这个未启用的目录。

#### Acceptance Case: 未知点

`xirang hooks --read review.before`：非零退出，诊断列出有效 hook 点，其中包含 `apply.self-review.before`。

#### Acceptance Case: 自查指导只在指定关口生效

Explore 可在自查时要求子 Agent 执行具体检查，Propose 可追加项目特有的检查；Apply 可在送审前要求 exploratory-tester 从用户入口做端到端探索，或要求完整 typecheck 和 lint。这些规则不成为其他阶段的入口要求。

#### Acceptance Case: 主动读取实施完成指导

`apply.after` 配置反思要求。目标都已勾选但早审尚未收回，或关键证据仍缺时，不执行完成指导。实施完成后即使没有 OPT、尚未授权归档，也由主 Agent 在总结前按登记点读取并遵循。提前预览只取得内容，导入评价不返回这一点。

#### Acceptance Case: 同一入口覆盖不同审查

提前局部、分组、单独的整体综合及修正或 OPT 后的复审，每次委派都在 `quality/review.md` 自查前取得 `apply.self-review.before`。进入优化步骤时在 `quality/optimization.md` 取得 `opt.before`，仅受托的 Optimizer 读取 `optimizer.before`。

#### Acceptance Case: 未知点与保留字段

`hooks --read seal.before` 非零退出，列出的合法点不含该名。第三方扩展声明 `name: optimizationReview` 或使用已退役的 `optReassessment` 作为名称时均报告与框架配置根键冲突；不把项目复审路径当成扩展设置。

#### Acceptance Case: 启用集合与单独检查

`./one` 和 `./two` 均合法声明 `name: demo`，各有不同的 `apply.before`，项目也有该点内容。两种启用顺序下，无参数 `extensions check` 均失败并指出 `demo` 和两处引用；读取该点失败且 stdout 为空。指定 `./one` 单独检查通过。改为两次引用 `./one` 仍报重复，指出列表中两个位置。

#### Acceptance Case: 同一内置身份的两种路径

Windows 上同时启用 `git` 和指向项目 `.xirang\extensions\git` 的绝对路径，和 POSIX 上使用相应路径一样，报重复 `git`。单独检查该目录，若声明名被改为 `demo`，则报内置身份不符而非加载为项目扩展。

#### Acceptance Case: 按来源拆分读取结果

`extensions: [git]`，项目 `hooks["apply.before"]` 为 ["先读实现边界"]。`xirang hooks --read apply.before --json` 的 `data.sections` 依次为 `{source: "git", kind: "extension"}` 与 `{source: "project hooks", kind: "inline", content: "先读实现边界"}`。`xirang hooks` 中 `apply.before` 的 additions 为 git 与 project hooks，`design.before` 写明仅有内置指导。
