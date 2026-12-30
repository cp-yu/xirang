---
identity: extensions
parent: guidance
definition: 扩展是通过 Hook 在指定位置为 Agent 与 Subagent 追加工作指导的能力。内置扩展、项目扩展与项目直接写入的指导共用一套挂接点和送达规则。这里规定如何声明、启用、合并、查询和校验扩展，具体追加什么由各扩展和项目决定。
---

## Contract

### Section: Hook 的作用与边界

内置扩展与项目扩展能力相同。两者都只在挂接点为阶段、Build、Subagent 或制品编写追加指导，不提供由 CLI 执行的程序。项目在[项目配置](element:project-config)中用 `context` 说明共同背景，用 `hooks` 直接为指定挂接点追加指导，用 `extensions` 启用扩展。

追加内容放在内置[工作指导](element:guidance)之后，不替换它。已确认的意图、用户授权、门禁、协议格式、各方的写入权限，以及关键路径上的保证所需的可信证据，都不因追加内容而改变。移除扩展后，工作仍按核心规则进行。`context` 和[分解、动态维护与复审指导](element:project-config) 由框架另行提供定制，不属于 Hook。

### Section: 声明与启用扩展

内置扩展随 CLI 发布，现有 [`git`](element:git-extension) 和 [`terminology`](element:terminology-extension)。`xirang setup` 把它们全部安装到 `.xirang/extensions/<name>/`，安装不等于启用。两类扩展的引用方式、启用顺序和默认启用的扩展见[项目配置的 `extensions` 字段](element:project-config)。

扩展目录中的 `extension.yaml` 声明：

- `name`：扩展稳定且唯一的 identity，直接用作扩展配置的顶层键。标识与配置命名空间不能分别声明。名称不含 `.`。
- `hooks`：从挂接点名称到指导文件的对应关系。

项目扩展不能以息壤保留的配置顶层键命名。保留范围包括 `correctionReview`、`optimizationReview` 等现行配置键，也包括已不支持的旧配置键（如 `reassessment`、`optReassessment`）和 `configVersion`。冲突时，声明校验指出扩展名与冲突的前缀。

项目配置中的 `hooks` 则从挂接点名称指向字符串数组，内容就是项目自己的指导。

### Section: 识别扩展与配置归属

对同一启用集合，查询完整配置、显式查询项目扩展字段、运行 `xirang config check`、校验扩展和加载 Hook 都按以下规则识别扩展：

1. 按启用顺序定位目录并校验声明，保留每项的来源与问题。与内置扩展名完全相同的值指内置扩展，即使项目根目录下有同名目录；其他值按[路径规则](element:results-and-diagnostics)定位。以声明名识别扩展，不以目录名或引用写法为准。内置扩展的目录只接受与它同名的声明。
2. 只有在整个启用集合中合法且唯一的声明名，才能使用对应的非保留配置顶层键。重复同一引用、不同引用指向同一声明、不同目录声明同一名称，都使集合校验失败。指出重复名称和各引用位置，不按顺序取舍，不合并冲突的配置或指导，也不重复加载。
3. 扩展配置不能遮蔽核心字段。混合查询时按各自归属返回。例如，[Git 扩展](element:git-extension)使用 `git.*`，其中的核心字段仍归框架。

指导文件另按各项操作需要的范围读取。

### Section: 挂接点的时机与送达位置

下表列出全部挂接点。合法名称只取自表中，不根据路径或命名规律推断。生成工作指导、读取内容和编写挂接点文档时，名称、届时框架的保证和送达方式都以此为准。

挂接点只用 `.before` 和 `.after` 区分时机，Subagent 与制品只设 `.before`。`.before` 的指导从该点起适用；若某个动作必须先于后续工作完成，追加的指导自行写明。

| 挂接点 | 此时的条件 | 读取指令的位置或返回指导的命令 |
|---|---|---|
| `explore`、`propose`、`build`、`apply`、`archive` 各自的 `.before` | 已选定相应工作，尚未开始 | 各自的 skill 入口 |
| `explore.self-review.before` | 即将为 Design Summary 做自查 | `explore/summary.md` 的 “Before a ready Summary:” 之前 |
| `propose.self-review.before` | 即将做完整的一致性检查 | `propose/closing.md` 的收尾检查开头 |
| `apply.self-review.before` | 每次委派审查前即将自查，包括提前局部审查、完整审查中的逐项评价和整体审查，以及复审 | `apply/self-review.md` 标题后 |
| `opt.before` | 进入优化步骤 | `quality/optimization.md` 的 `# Optimization` 标题后 |
| `reviewer`、`optimizer`、`experimenter` 各自的 `.before` | 相应的 Subagent 已接受委派 | 各自的角色说明入口 |
| `proposal`、`design`、`tasks`、`semantic-delta` 各自的 `.before` | 即将编写相应制品 | 该制品的 reference |
| `explore.after` | Explore 向 Propose 交接 | `explore/summary.md` 的交接末尾 |
| `propose.after` | Propose 已输出收尾状态 | `propose/closing.md` 的交接之后 |
| `apply.after` | Agent 已判断实施完成，尚未总结 | `apply/output.md` 的完成判断后、汇报前 |
| `build.after` | Candidate 已提升为 current Semantic Model | 随 `xirang candidate promote` 的成功结果返回 |
| `archive.after` | 归档成功，结果注明归档模式 | 随 `xirang archive` 的成功结果返回 |

修订 Change 时从 Propose 入口读取 `propose.before`。返回探索时在返回入口读取 `explore.before`，不触发独立 Design Summary 专用的挂接点。实施完成时，Agent 主动读取并遵循 `apply.after`，不等待 CLI 写入或归档。

### Section: 读取与预览指导

每个显式读取位置都固定生成一行 ``Follow the output of `xirang hooks --read <point>`.``，即使该点没有追加内容。指令不内嵌正文，`.xirang/hooks/` 下也不写副本。新增、改写或清空内容都在下次读取时生效，指令不变，无须运行 `xirang update`。

用户与 Agent 可以随时用 `xirang hooks --read <point>` 预览任何挂接点，包括在实施完成、提升 Candidate 或归档之前读取相应的 `.after`。预览只显示指导，不执行操作，不证明操作完成，也不改变指导的适用和自动送达时机。

读取时按以下规则处理：

- 未登记的名称以非零退出，`HOOK_POINT_UNKNOWN` 列出可供程序读取的全部有效挂接点。
- 以后会让工作停下的配置问题，在读取时就报错，不等用到有问题的内容。除项目配置[缺失、不可解析或含不兼容输入](element:project-config)外，还校验所有启用扩展的声明、它们声明的全部指导文件和配置值，以及[分解、动态维护与复审指导](element:project-config)的路径和文件可读性。检查不代替执行者在相应决策点取得指导正文。[`extensions`](element:project-config) 没写成列表或某项不是非空字符串时，要启用的扩展无法加载，同样按读取失败处理。其他非法值和未知字段按普通读取的规则警告，不妨碍读取。
- 归档和提升 Candidate 时工作已经完成，不因用不到的指导受阻。读取 `archive.before`、`archive.after` 和 `build.after` 时，只校验已有的项目配置能否使用、所有启用扩展的声明和本点引用的指导文件。项目配置缺失不使这三个点读取失败。
- 校验失败以非零退出，不返回部分指导，项目内联内容也不例外。一次列出能独立查出的全部问题，要求 Agent 告知用户，解决前不继续相应的工作。扩展的声明或指导文件有问题时，`HOOK_EXTENSION_INVALID` 指出实际出错的扩展、文件、挂接点和原因，不把其他点的问题归咎于所请求的点。项目配置缺失，以及配置值和分解、动态维护、复审指导的问题，使用与[配置校验](element:config-command)相同的诊断码；默认指导文件缺失时，提示运行 `xirang update` 恢复。
- 校验通过时，先按 `extensions` 顺序拼接各扩展在该点的指导，再追加项目 `hooks` 的内联内容。每段前标明来源，即扩展名或项目内联的 `hooks`。

默认输出是合并后的 Markdown，没有生成标记注释。JSON 给出挂接点、送达方式和按合并顺序排列的各段，逐段注明来源、类别（扩展或内联）及内容。合法的空点以 0 退出，文本为空，JSON 中的内容列表为空。

### Section: 随状态转换返回指导

`build.after` 与 `archive.after` 只在对应命令成功完成新的状态转换时随结果返回。命令失败、操作被拒或只返回既有归档位置时都不给出追加指导。放弃归档成功也返回 `archive.after`，注明模式为 `abandon`，是否执行其中的动作由追加指导决定。

追加指导与命令结果分开。默认输出在结果之后标明以下是追加指导，不属于命令结果。JSON 在业务数据之外单列指导，注明所属挂接点与各来源的内容。

### Section: 查询挂接点与当前来源

`xirang hooks` 列出已启用的扩展和全部挂接点。每个点给出名称、触发时机、使用它的 skill、Subagent 角色说明、reference 或命令、送达方式（主动读取或随结果返回），以及当前生效的追加来源。没有追加来源时，默认输出写明只有内置指导。某个启用扩展无效时，仍列出其他来源的挂接点，附上该扩展的诊断，以非零退出。

[项目配置的说明、注释示例与校验](element:config-command)也以这份清单为准。

`xirang setup` 和 `xirang update` 生成 `.xirang/hooks.md`，`config` 与 `setup` 的引导指向该文件。文档按流程顺序列出与 CLI 一致的挂接点、届时框架的保证、送达位置或命令，用文字串起先后关系，并给出项目 `hooks` 和 `extension.yaml` 的写法示例。当前生效的来源通过 `xirang hooks` 查询。

### Section: 校验扩展

`xirang extensions check [内置扩展名或项目扩展目录]` 只读校验扩展。指定对象时只校验该扩展，无须启用它。项目扩展始终按目录定位，声明名不是目录别名。省略参数时校验项目启用的扩展。这项校验不是 `update` 的步骤，读取 Hook 前也不必先运行它。

与[项目配置校验](element:config-command)使用相同的扩展校验规则：检查声明格式、挂接点名称、identity 冲突和全部声明的指导文件是否可读，不执行文件内容，一次报告全部问题。未知的内置扩展名、缺失的项目目录、无效的声明、缺失或不可读的指导文件都会使 `xirang config check` 报错。指出扩展、原因和相关路径；内置扩展缺少声明或指导文件时，还提示用 `xirang setup` 恢复。读取挂接点时，在该次读取的校验范围内遇到这些问题也按读取失败处理，给出同样的指引，不能跳过该扩展。

JSON 给出校验结论和受检扩展清单，逐项列出名称、类别、目录、挂接点和文件。

- 通过时以 0 退出，无诊断时默认静默。无参数且没有启用任何扩展时，清单为空，附 `info` 级提示 `EXTENSION_NONE_ENABLED`。
- 失败时以非零退出。按问题分别以 `EXTENSION_MANIFEST_INVALID`、`EXTENSION_HOOK_UNKNOWN`、`EXTENSION_GUIDANCE_UNREADABLE` 或 `EXTENSION_IDENTITY_CONFLICT` 指出扩展、相关路径和原因。

### Section: Key Examples

#### 同一点有两种来源

项目设置 `extensions: [git]`，在 `hooks` 的 `apply.before` 下写入 `["先读实现边界"]`。`xirang hooks --read apply.before` 先给出标明来自 `git` 的隔离指导，再给出标明来自项目 `hooks` 的「先读实现边界」。JSON 分别标明两段来自扩展和项目配置。`xirang hooks` 为该点列出这两个来源，默认输出为 `design.before` 写明只有内置指导。

#### 各次自查只取本次指导

项目要求 Explore 自查时委派 Subagent 做一项检查，Propose 自查时检查项目特有的约束，Apply 送审前由 `exploratory-tester` 从用户入口做端到端探索，或执行完整的类型检查和 lint。这些要求不成为其他阶段的入口条件。

提前局部审查、分组审查、单独的整体审查，以及修正或优化后的复审，每次委派的自查前都在 `apply/self-review.md` 中读取 `apply.self-review.before`。进入优化步骤时读取 `opt.before`，只有接受委派的 Optimizer 按角色说明读取并遵循 `optimizer.before`。

#### 已勾选全部实施目标

`apply.after` 要求反思。实施目标都已勾选，但提前审查尚未收回或关键证据仍缺时，不执行反思。提前预览只能看到要求，导入评价也不返回它。实施完成后，即使没有优化、尚未授权归档，Agent 仍在总结前读取并遵循它。

#### 在 Explore 开始时发现后续阶段的问题

启用的扩展为 `apply.before` 声明的指导文件不存在，项目的 `correctionReview` 指向不存在的 `docs/review.md`。读取 `explore.before` 即以非零退出，不返回任何指导，同时指出两个文件。`experimenter.before` 也读取失败。恢复两个文件后，读取成功。

`extensions` 写成 `[git, {path: ./demo}]` 或 `./demo` 时，读取 `explore.before` 失败，读取 `archive.before` 只警告。

只有 `git.isolation: maybe` 和未知字段时，读取 `explore.before` 警告并返回指导。`git.commitGuide` 所指的文件不存在时，读取不受影响。

Apply 完成后，`docs/review.md` 被删除。读取 `archive.before` 和归档都不受影响。扩展为 `archive.after` 声明的文件缺失时，归档在写入前失败。

#### 项目配置被误删

`.xirang/` 中的其他内容完好，`config.yaml` 被误删，也没有 `config.yml`。读取 `apply.before` 以非零退出，报告 `CONFIG_FILE_MISSING`，不返回默认启用的 `git` 扩展的指导。读取 `archive.before` 不因此失败。从 Git 恢复 `config.yaml` 后，`apply.before` 读取成功。

如果项目一直使用 `config.yml`，没有 `config.yaml` 不算缺失，按 `config.yml` 读取。

#### 单独校验未启用的目录

项目没有启用 `./demo`。指定该目录校验成功，受检扩展清单中只有 `demo`，不启用它。删除其声明的两个指导文件再校验，一次指出两个路径，以非零退出。不带参数时不检查该目录。

#### 不存在的挂接点与保留的配置名

读取 `review.before` 或 `seal.before` 时，以非零退出，列出的合法名称包括 `apply.self-review.before`，不含前两者。项目扩展声明 `name: optimizationReview` 或 `name: optReassessment` 时，均报告与息壤保留的配置顶层键冲突，项目的复审路径不被当作扩展配置。

#### 单独合法的两个扩展重名

`./one` 与 `./two` 都声明 `name: demo`，各有不同的 `apply.before`，项目也写了该点的指导。指定 `./one` 单独校验通过。一起启用时，不论顺序，无参数校验都失败，指出 `demo` 与两处引用。默认模式读取该点也失败，stdout 为空。改为两次引用 `./one`，仍指出列表中的两个冲突位置。

#### 内置扩展的两种引用

在 Windows 上同时启用 `git` 和指向项目 `.xirang\extensions\git` 的绝对路径，与在 POSIX 上使用对应路径一样，报告重复的 `git`。把该目录中的声明名改为 `demo` 后单独校验，报告内置扩展的名称不符，不将其作为项目扩展加载。

#### 内置扩展与项目的同名目录

项目根目录下有自己的扩展目录 `terminology/`。`extensions: [terminology]` 启用内置的术语扩展，`extensions: [./terminology]` 启用项目的扩展。

#### 在默认的扩展之外再启用一个

项目没有配置 `extensions`，生效的是 `[git]`。要同时使用术语扩展，写 `[git, terminology]`。只写 `[terminology]` 时，`git` 不再启用。

#### 启用后才发现没有安装

已有项目升级 CLI 后写入 `extensions: [git, terminology]`，但没有重跑 `xirang setup`。读取 `explore.before` 以非零退出，指出缺少的 `extension.yaml`，提示用 `xirang setup` 恢复。安装后再次读取，得到术语扩展的指导。
