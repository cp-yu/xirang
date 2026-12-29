---
identity: change
parent: project.root
definition: Change 是经用户授权、以一项或多项改进为目标的项目演进单元。这些改进共同构成一个交付整体。Change 由 Change Plan 与 Semantic Delta 组成。Change Plan 表达本次演进的意图、解决方案与落实安排；Semantic Delta 表达本次演进引起的 Semantic Model 变化。
---

## Contract

### Section: 本次改进与项目要求

一个 Change 把一项或多项改进作为一个整体交付。[Change Plan](element:change-plan) 规定本次要达成的成果和约定的落实要求。[Expected Semantic Model](element:expected-semantic-model) 只由 current Semantic Model 和本 Change 的 [Semantic Delta](element:semantic-delta) 共同确定，结果唯一。

形成和落实 Change 时，同时核对本次改进和项目要求。计划与 Expected Semantic Model 共同忠实表达已确认的意图，实施同时满足两者各自范围内的要求。

两者实质冲突时，Change 尚未就绪。依据已确认的意图修正不符的一方，依据不足时请用户裁决。不用模型的推导规则决定用户意图。

### Section: 制品与其他资料

Change 制品只包括直接承载计划的 `proposal.md`、`design.md`、`tasks.md` 和表达 Semantic Delta 的制品。没有 [Semantic Delta 源单元](element:semantic-delta)时，用 `.delta-noop` 表明制品已经完成；标记本身不改变模型。编写时遵循[共同写作要求](element:writing)和 [Change 写作](element:change-authoring)的规定。

只读预览和标识资料不是制品。[Decision Record](element:decision-record) 提供决策依据，[质量记录](element:quality-record)保存独立评价等事实，[Agent Exchange](element:agent-exchange) 用于本地协作。绑定或共同归档不使这些资料成为 Change 制品。

### Section: 创建活动 Change

`xirang new change <name>` 在项目根目录下创建 `.xirang/changes/<name>/`，按需补齐父目录。名称是尚未占用的 `kebab-case` 名，不是路径。路径分隔符不能改变目录归属。创建时为 Change 分配稳定的 UUID，确定对应的 Exchange 归属。指定 `--description` 时把描述写入 `README.md`。创建不生成 Change 制品，也不加载制品定义。

- 名称非法或已被占用时，指出具体问题。创建失败不覆盖已有 Change。
- current Semantic Model 未通过[基准检查](element:model-structure)时，拒绝创建，保留具体错误和可靠位置。说明是无效的基准阻止创建，并另行提示修复模型须单独取得用户授权。不按空模型绕过错误。合法的空模型不阻止创建。

创建命令的帮助标明 `experimental`。状态查询的帮助见 [Change Lifecycle](element:change-lifecycle)。

### Section: 四项制品的依赖和完成判定

从刚创建、还没有制品的 Change 开始，无论从意图还是已有的实现出发，都使用同一份内置制品定义。它给出以下制品标识、完整的依赖关系和相对于活动 Change 目录的产出位置。报告制品状态、可推进项和缺失依赖时使用同一组标识。

| 制品 | 直接依赖 | 产出位置 |
|---|---|---|
| `proposal` | 无 | `proposal.md` |
| `design` | `proposal` | `design.md` |
| `semantic-delta` | `design` | `{elements,relationships}/**/*` |
| `tasks` | `semantic-delta` | `tasks.md` |

按文件系统中的实际产出判断制品是否完成。单文件制品看该文件是否存在。`semantic-delta` 在任一分区有匹配文件即算完成。两个分区都为空或缺失时，只有存在 `.delta-noop` 才算完成。Change 目录不存在时，四项都未完成。

从 [`xirang status` 的查询结果](element:change-lifecycle)中，按制品状态和缺失依赖判断可以推进哪些制品，按阻塞项查明哪些输入缺口阻止进入 Apply。不另设查询下一项制品的命令。

有效项目配置与质量详情分别查询，入口见[状态查询](element:change-lifecycle)。

### Section: 制品定义的来源和错误

制品定义只取自安装包根目录下的 `definitions/change-artifacts.yaml`。CLI 不在项目目录或用户数据目录中查找制品定义，那里即使有同名文件，也不能替代或覆盖安装包中的定义。创建和状态查询不生成或采用 Change 目录中的本地定义。制品、任务布局和形成要求不受本地声明影响。

定义只包含每项制品的标识 `id`、产出位置 `generates`、依赖 `requires`、写作指导路径 `guidance` 和可选的完成标记 `completionMarker`。定义不包含写作指导正文、模板或 Apply 的门槛。Agent 按需从 [skill 和参考指导](element:guidance)取得制品说明、写作指导与模板，创建和状态查询命令不生成写作指导。

定义合法时，使用所有制品及其依赖。定义损坏时，`xirang status` 报告定义路径和具体问题：

- 缺少必填字段或字段格式有误，指出制品和字段路径。
- 标识重复或引用了不存在的制品，指出重复的标识或非法引用。
- 依赖成环，列出成环的制品标识。

### Section: 列出活动 Change

`xirang list` 只从 `.xirang/changes/` 下的活动目录取得清单，排除 `archive/`，不按对象种类筛选。目录存在但没有活动 Change 时，文本说明没有活动 Change，JSON 返回空列表。缺少 `.xirang/changes/` 时退出 1，指引运行 `setup`。

默认按最近修改时间排序，`--sort name` 按名称排序。排序结果确定，其他排序值以 `ARGUMENT_INVALID` 失败。日期格式符合 ISO 8601，不随系统区域改变。

默认列表不扫描 Contract，也不编译 Change。只有 `--long` 和 `--json` 逐项编译 Change，统计改动对象数。

- 默认列表和 `--long` 都列出名称和进度状态，并分别显示实施目标与必要修正的进度，没有条目的组不显示。
- 默认列表另列最后修改日期。`--long` 另列标题和改动对象数，没有标题时不重复名称。
- JSON 列出每项的名称、标题、能否形成有效的 Expected Semantic Model、进度状态、两组任务的计数、改动对象数、质量记录可用性和最后修改时间。

### Section: 列表中的进度和质量记录

列表与 [`xirang status`](element:change-lifecycle) 对 [Tasks](element:tasks-document) 使用相同的顶层任务计数规则。总数包含跳过的项。文本与 JSON 的进度状态和计数一致。JSON 分别给出实施目标和必要修正的总数、完成数、跳过数、待办数和待办编号。

缺少 `tasks.md` 仍列出该 Change，文本和 JSON 都标为 `no-tasks`。任务格式错误时，状态为 `invalid` 并报告具体问题，不能当作缺文件。文件合法时，以下列条件判断进度：

| 条件 | 列表状态 |
|---|---|
| 列有实施目标，且两组的全部任务都待办 | `not-started` |
| 其他仍有任何待办的情形，包括实施目标都已完成而仍有修正待办 | `in-progress` |
| 明确声明 `## Goals: none`，没有待办的修正 | `no-goals` |
| 列有实施目标，两组任务全部完成 | `complete` |
| 列有实施目标，两组任务都已处置且含跳过 | `resolved` |

质量记录的可用性与进度分开判断。活动记录缺失为 `absent`，存在、可读且有效为 `present`。版本不符或损坏时给出诊断，不算作缺失。列表不读 Exchange，不比较提交与工作区来判断质量。

### Section: 查看和校验时的交互条件

`show` 和 `check` 在 JSON 模式、标准输入不是终端、指定 `--no-interactive` 或设置 `XIRANG_INTERACTIVE=0` 时都不交互。

### Section: 查看单个活动 Change

`xirang show <change>` 只读展示指定的活动 Change，不选择单个 Element 或 Contract，也不写入投影。展示结果不作为语义来源。未给名称时，只有允许交互且有活动 Change 才列出候选，展示用户选中的一项。

以下情形退出 1：

- 允许交互、未给名称且没有活动 Change 可选时，提示没有可展示的活动 Change。
- 指定的名称不存在或已归档时，指出该名称不对应活动 Change，有近似匹配时给出建议。
- 非交互调用未给名称时，不提示选择，给出 `xirang show <change>` 的用法。

文本和 JSON 都给出名称、标题、有效性、按对象统计的改动及改动列表，随后提供 `proposal.md` 原文。没有标题时不重复名称。缺少 `proposal.md` 时，文本明确说明，JSON 中原文为空值。

### Section: 列表和单项展示中的模型改动

`xirang show`、`xirang list --long` 和 `xirang list --json` 都只根据 current Semantic Model 和两个分区的 Semantic Delta 推导改动，不以计划中的描述或其他本地文件代替 Delta。

- `xirang show` 使用与 [`xirang model show-diff --change <name> --summary`](element:model-diff) 相同的差异摘要和对象级计数。列表中的改动对象数等于 `xirang show` 的对象总数。
- 有警告但能形成有效的 Expected Semantic Model 时，正常展示，并给出警告。
- 不能形成有效的 Expected Semantic Model 时，`xirang show` 以非零退出并说明原因和处理建议，不返回改动列表，也不把局部结果当作有效模型。`xirang list --long` 和 `xirang list --json` 仍列出该项，给出诊断，其余信息照常返回。前者标明改动对象数不可用，后者标明无效、改动对象数为空值。

### Section: 选择校验范围

`xirang check` 对活动 Change 做只读校验，按整个 Change 判断，不单独校验一份制品。所有范围都排除归档内容。

- `xirang check <change>` 只校验指定的一项。指定的名称不存在或 Change 已归档时，报告该名称不对应活动 Change，退出 1，不校验其他 Change。有近似匹配时给出建议。
- `xirang check --changes` 校验全部活动 Change。
- `xirang check --all` 另将 current Semantic Model 作为一项，范围与单独执行 [`xirang model check`](element:model-structure) 相同。

批量校验限制同时处理的项数，默认约 6 项。允许交互的终端中没有指定范围时，提示选择一个活动 Change，或全部活动 Change 加上 current Semantic Model（同 `--all`）。不能交互且没有选择时，`xirang check` 给出可用命令或选项，退出 1。

### Section: 校验的结论与诊断

每个 Change 分别校验 [Semantic Delta](element:semantic-delta)、完整的 Expected Semantic Model、[任务](element:tasks-document)和[绑定记录中确认的结构](element:decision-record)。校验与[预期内容读取](element:model-reading)对同一 Change 使用相同的模型推导规则。单项与批量校验都不因 [Section](element:section) 正文长度给出诊断或拆分建议。

无论成败，校验都不写 current Semantic Model 或 Delta，不创建展示或审阅文件，也不返回改动或改动前后的正文。查看改动及计数用 `xirang model show-diff --change <name> --summary`。

校验失败退出 1。警告本身不使默认校验失败；`--strict` 把全部警告计为失败，用户授权跳过的工作也不自动豁免。默认输出只报告问题，没有问题时两条流都为空。非交互调用不显示过程计数或当前项。遵循共同的[结果与诊断](element:results-and-diagnostics)规则。

JSON 中的问题分别归属到所校验对象的标识和种类，保留具体问题、可用位置和适用的处置方法。不逐项返回通过回执或耗时。

- 单项返回 Change 名、是否通过，以及四项校验各自的结果：通过、失败或跳过。失败时仍返回未通过的结论和适用的分项结果。
- 批量按本次模式给出实际完成判定的对象总数、通过数和失败数。每项只计一次，总数等于通过数加失败数。空批次三项都是零。
- 查找校验对象时失败，整体失败，仍给出确定的统计，并指出未查全的范围。不虚构未识别的对象，也不把未校验的项计为通过。

### Section: Key Examples

#### 计划与模型各自约束什么

用户要求版本漂移只告警、不阻断操作。Proposal 与 Design 表述准确，Delta 却要求阻断。先修正 Delta，再实施。

本次还约定不引入新依赖。实现即使符合 Expected Semantic Model，引入了新依赖仍不合格。这项约定本身不限制以后的演进。

#### 名称不是路径

在路径含空格的 Windows 项目和 POSIX 项目中，缺少父目录时，创建 `add-user-auth`、`add-feature-2` 或 `refactor` 都能补齐目录。重名时报告已存在。`Add-Auth`、`Add Feature`、`add auth`、`add_auth`、`add-auth!`、`-add-auth`、`add-auth-` 和 `add--auth` 都是非法名称。

#### current Semantic Model 有两处同类错误

`elements/one.md` 和 `elements/two.md` 第 3 行都是 `identity: 123`。`xirang new change blocked` 在默认和 JSON 模式下都以 `MODEL_INVALID` 拒绝创建，分别列出两处 `IDENTITY_MISSING` 及位置。相同的修复提示和模板路径各给一次，不同的分别保留。另行提示修复模型须单独取得用户授权。原模型不变，不创建 Change 或 Exchange。

#### 创建与查询依赖的依据不同

安装包里的制品定义损坏，仍能创建带描述的活动 Change，随后 `xirang status <name>` 报错并指出定义路径。定义正常时，刚创建的 Change 只有 `proposal` 可推进。只有 `proposal.md` 时，`design` 可推进，`semantic-delta` 仍缺 `design`。补齐 `design.md` 后，`semantic-delta` 可推进，`tasks` 仍等待它。只加入一条 Relationship 的 Delta 即满足这项依赖，但还缺 `tasks.md`，整体仍为 `blocked`。

#### 实施进度与质量记录相互独立

G1 完成、G2 合法跳过、R1 待办。实施目标总数 2，完成 1、跳过 1、待办 0；修正待办 1。列表状态是 `in-progress`。完成 R1 后，G1 和 G2 的处置仍保留，状态为 `resolved`。

另一个 Change 声明 `## Goals: none` 且只有 R1 待办，实施目标计数全为零，状态仍为 `in-progress`。完成这项修正后为 `no-goals`。

没有质量记录时，列表报告 `absent`。只有合法实施基线、还没有独立评价时，已经是 `present`。导入评价后，即使实施的 HEAD 前进，仍为 `present`。

#### 一个 Element 有多处变化

同一个 Change 修改一个 Element 的 Declaration 和两个 Section，又移除一条 Relationship。`xirang list --long`、`xirang list --json` 与 `xirang show` 都计为两个改动对象。即使最后一次修改早于 30 天，默认列表仍给出 ISO 8601 日期，不改用相对时间。`xirang list --sort size` 失败。

#### 正文长度和标题不决定有效性

业务规格中名为 `Business Logic` 的 Section 超过 500 字符，其余内容均合法。单项和批量校验都不给出长度提示或拆分建议。单项校验退出 0，默认模式两条流都为空，JSON 模式返回调用成功、校验通过。仅换成自定标题仍通过，清空该 Section 自身的正文则报告结构错误。

#### 单项校验中各项结果不同

`xirang check sample --json` 能从 Delta 得到合法的 Expected Semantic Model，却无法读取 `tasks.md`。命令退出 1，整体与校验结论均为失败，模型校验通过、任务校验失败，诊断指出任务读取失败。

如果 Delta 中有一处 `REMOVED` 指向不存在的 Element，即使其余部分都能正确处理，完整模型的校验也不通过。命令退出 1，返回校验未通过，诊断指出这处错误及相应的 identity。

#### 批次失败但失败计数为零

100 项全部通过时，总数、通过数、失败数为 100、100、0。一项未通过时为 100、99、1，诊断指向该项。如果 99 项都通过，另一个目录在查找时不可读，则为 99、99、0，诊断指向该目录，调用仍失败。成功的空批次为 0、0、0。

#### 全部活动 Change 与全部校验的区别

current Semantic Model 中一个既有 Section 的正文为空，两个活动 Change 都没有改它，其他校验通过。`xirang check --changes --json` 退出 1，计数为 2、0、2。`xirang check --all --json` 退出 1，计数为 3、0、3，`SECTION_EMPTY` 与 `xirang model check` 定位同一个 Section。若两个 Change 都补齐该正文，前者通过，后者仍因 current Semantic Model 中的空正文失败，计数为 3、2、1。

若问题改为 `root uses missing` 缺少指向的 Element，两个 Change 推导出的完整模型也继承了错误。两种校验都退出 1，计数分别为 2、0、2 和 3、0、3。诊断分别归属相应 Change 或 current Semantic Model，定位 `relationships/uses.yaml` 并给出 Relationship 三元组。
