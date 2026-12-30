# xirang

## 0.3.3

### Patch Changes

- **升级步骤**：先保存 `.xirang/extensions/` 中的本地修改，再依次运行 `xirang update` 和 `xirang setup --tools none`，刷新工作指导和内置扩展。使用 Shell 补全的请重新安装。然后按下列说明调整项目，用 `xirang config check` 和 `xirang model check` 核对。
- **BREAKING**：Semantic Model 只保留 `elements/` 和 `relationships/` 两个分区。取消 Element Kind、`metamodel/` 和 `entity` 字段，仍适用的共同要求写入 Contract。每个 Relationship Kind 用一份 YAML 写明定义和所属实例，实例不再写 `kind`。每个 Element 都须有 Contract，且各 Section 正文非空。活动 Change 和 Candidate 同样需要调整，不提供自动迁移。
- **BREAKING**：`xirang arch` 和 `xirang expected` 由 `xirang model` 取代，不保留别名。常用对应关系：`arch outline` → `model show-outline`，`arch query` → `model get-elements`，`arch search` → `model search-elements`，`arch check` → `model check`，`expected --export` → `model export-snapshot`。`arch impact` 拆为 `model show-neighborhood`、`list-relationships` 和 `list-references`。用 `--change <name>` 读取某个 Change 的 Expected Semantic Model，用 `model show-diff --change <name>` 查看实际差异。
- **BREAKING**：配置项 `architecture.outline.definitionDepth` 改为 `model.outline.depth`，请自行改名。`modelMaintenance` 成为保留的配置键，用来选择模型维护指导。
- **BREAKING**：移除 `xirang-snack` 以及 `snack.before`、`snack.after`。已有实现时也用 `xirang-propose` 形成或修订 Change，请从项目配置和扩展中删除旧挂接点。
- **BREAKING**：Decision Record 使用第 6 版。仍在使用的旧记录请逐份用 `xirang record repair <name>.md` 修复。
- **BREAKING**：工作开始时，缺少项目配置、扩展或指导文件缺失、`extensions` 写法有误都会立即报错，不再按默认值继续。配置缺失时先从 Git 或备份恢复，确实没有过才运行 `xirang setup`。配置没有提交到 Git 的项目，新建工作树后要先补上。
- **BREAKING**：在区分大小写的文件系统上，新增模型单元或 Decision Record 时，只差大小写的名称按重名拒绝。已有文件不受影响。
- 新增可选的内置扩展 `terminology`，帮助 Agent 核对业内既定术语。启用时写 `extensions: [git, terminology]`。**BREAKING**：项目根目录下原有的同名扩展须改写为 `./terminology`。
- Agent 会独立判断目标与方案并说明理由，方案有依据后才写进模型。Apply 把需要用户决定的问题集中提出，也可以先做有助于当前工作的重构。
- `xirang candidate promote` 不再改变 Candidate 中文件和目录的权限。
- 新增多个 Git 仓库共用一个 Semantic Model 的使用说明，见 `docs/multi-repository.md`。

## 0.3.2

### Patch Changes

- **许可变更**：Xirang 从本版起采用 MIT + No Capture（MITNC-1.1）。未被第 2 节排除的使用者仍可商用。完整条款见发布包中的 `LICENSE`，第三方许可声明见 `THIRD_PARTY_NOTICES`。
- **BREAKING**：移除 `xirang view` 和模型呈现字段。校验命令由 `validate` 改为 `check`，例如全量校验使用 `xirang check --all`。委派操作统一到 `xirang quality`。升级后请运行 `xirang update` 刷新工作指导，并按新命令调整脚本。
- **BREAKING**：Element Contract 改用 `## Contract` 和非空 Section，示例作为普通正文编写。Semantic Delta 的 `MODIFIED` 只修改显式写出的字段，删除可选字段请写 `null`。
- **BREAKING**：Decision Record 改用文件名标识和 v5 格式。请用 `xirang record repair` 检查并修复仍在使用的 v4 文件，复核决策后再显式刷新模型基准。Quality 升至 v8，不读取 v7；进行中的 v7 工作请先用匹配的旧版 CLI 和指导完成。
- `xirang arch outline` 默认显示前三层，可指定 Element 展开分支或用 `--all` 查看全貌。`xirang expected <change> --export <directory>` 可导出完整的 Expected Semantic Model。
- Apply 按 Acceptance Criteria 和风险选择验证证据。Reviewer 可跨工作树读取证据、按编号查阅历史意见，并针对修正的实际影响复审。

## 0.3.1

### Patch Changes

- **BREAKING**：统一一次性 CLI 命令的 JSON 结果与非交互行为，诊断直接说明下一步；保留默认成功静默与既有退出码语义，长驻的 `xirang view` 单独处理。
- **BREAKING**：移除 `reach` 配置、读取接口与两份专项指导，不提供专用迁移；实现义务由目标模型决定，按保证性质、关键路径与风险选择证据。
- **BREAKING**：启用列表中的重复扩展身份成为错误。依赖同名拼接或重复加载的项目须消除重复引用，或为不同扩展使用不同名称及配置根。
- **BREAKING**：目标与修正任务统一编号、处置与细化并分别展示进度；原始意见逐条保留并绑定实施工作树、分支与 Git 提交范围，不再使用 Quality 业务修订号。
- **BREAKING**：按现行格式读取制品和配置，不自动迁移；损坏记录经受控替换修复，CLI 提供可信诊断与按需获取的修复模板。
- **BREAKING**：Review 按改进目标和集成结果交付原始评价，主 Agent 按修正或优化的实际影响决定复审；Optimizer 可选并独立分项提交保留的改进。
- **BREAKING**：委派与交付经本地 Exchange 交接，Quality 记录实施基线、原始评价与优化事实；取消 Seal、措辞澄清记录与评价等级。
- **BREAKING**：交付与放弃均封存本次本地资料；取消 `--quick` 与 `seal.before`，交付前说明未完成与已跳过的工作及审查情况。
- **BREAKING**：移除 Record Coverage 命令、文件、指纹、状态及交接要求；`status` 仅列出绑定文件名，`validate --change` 对照每份绑定记录核对已确认的结构。
- **BREAKING**：Candidate 与 Build history 使用 `records/<原始文件名>` 保存唯一来源快照，原名和原始字节一并纳入审阅与提升保护。
- 同一 Change 在获准的阶段范围内按需往返：需要探索时回到 Explore，由 Propose 统一记录 Apply 取得的裁决并按语义复杂度修订。
- 忠实文档化已确认设计：结合用户意图与适用项目要求完善设计，在实施、审查与修正中区分已知偏差、未决解释和语义修订建议。
- 测试按功能选择并按资源分档运行全量验证，使用当前源码产物；按实际失效方式重组重型回归保护并随职责变化维护已有测试。
- 安装和更新按项目批量交付共享指导，普通更新只修复缺失或漂移的工具文件，保留独立同步、用户内容保护和失败恢复。

## 0.3.0

### Minor Changes

- 新增 Hook 扩展机制。项目可在登记位置注入工作流指导，`xirang hooks --read <point>` 可预览指定位置，`xirang extensions check` 可在启用前检查内置或项目扩展。扩展名称用于配置路径首段，须精确匹配且不能含点号。
- **BREAKING**：项目配置升级到 v3。对已有工作区执行 `xirang update --force`，将旧的 `stageRules` 和 `rules` 迁移到 `hooks`，将 Git 隔离策略迁移到 `git`。自定义提交指引改用 `git.commitGuide`，原 `git.commitMessage` 路径退役。无法安全迁移时保留原配置并报告出错字段。
- **BREAKING**：`xirang archive` 应用 Semantic Delta、封存 Change 及其绑定记录。Git 提交由 Agent 按提交指引单独完成，后续合并与清理由内置 Git 扩展指导。成功回执可交付阶段完成后的 hook 指导。
- `xirang quality baseline` 记录实现与审查的 Git 基线。Reviewer 用 `xirang workspace review-check` 核对检出资格，Reviewer 和 Optimizer 用 `xirang workspace changed-files` 定位本次变更。

## 0.2.13

### Patch Changes

- **BREAKING**：Quality 意见类别收敛：`reviewKind` 移除 `supplemental`，统一并入 `incremental`，CLI 拒绝旧值。
- **BREAKING**：彻底移除 CLI 使用遥测：不再收集、上报或保留使用数据。
- 新增 `xirang expected` 目标投影：Apply、Reviewer 与 Optimizer 按角色读取本次 Change 的目标语义与对应指导，无需通读全部制品。
- 指导面瘦身：common 只承载跨阶段共享规则（决策分级、阶段计划、实验分流），各阶段在决策点按证据读取分组 references，并区分默认流程与硬门禁。
- 规则去留须查引入理由：建议保留或删除既有规则前，查明当时的需要及引入如何满足它，并判断该理由是否仍成立；模型写作要求迁移、收归、替换或删除一项要求时，查找仍陈述旧要求的 Contract 一并修订，随 Contract 增删 Relationship，并在变更触及处局部维护模型。
- 退役检查统一触发：Apply 与 Reviewer 按同一条件读取退役指导，沿按旧、新要求行事角色的实际入口核查 diff 之外的旧要求；直接进入送审、恢复修正复审与显式重新验证同样执行送审前自查。
- 保证边界可替换配置：按影响范围选择 full-change 或 incremental 复审；复审提问须结合当前状态、已有裁决与证据缺口。
- 契约表达按机制组织：Contract 按 Section 机制归并承诺，验收案例收敛信息增量；验收依据不受规则所在 Section 限制。
- `setup` 安装工作区不再预写语义模型。
- 语义浏览器稳定性：修复冷启动占位与已发布缓存恢复、差异图聚合关系、目录监听与焦点回退、导出诊断与发布哈希一致性等问题。

## 0.2.12

### Patch Changes

- **BREAKING**：设计记录生命周期重构：Record 在 Propose 入口绑定到一个 Change，跨 Explore/Propose/Apply 自由切换阶段保持活跃，所有归档模式随 Change 原样封存且不再做覆盖核对；覆盖结果按 Record 保存、只针对其相关范围；Build 复制 Record 字节为 Candidate 的 `record-source.md` 并校验来源配对。移除 `xirang record consume`，无兼容别名，由 `xirang record bind` 取代。
- 工作流指导改为按阶段与动作按需交付：分组 references 在决策点按证据读取而非预加载；新增共享诊断与代码退役指引、重复审查失守的收敛边界；合并配置迁移使用版本化精确默认值，保留无关 YAML 值与格式。
- Apply 修正与独立 Review 以完整用户契约为准：修正须重跑同一行为检查并覆盖受影响路径；Review 意见绑定实际 checkout 与待交付提交；按承诺范围收束审查、裁定与优化门禁。
- Quality 支持纯措辞裁定后的首次 Opt：单独的措辞澄清记录关联 Git 提交与绑定 Record，不赋予澄清独立审查资格，也不收紧 Seal 选择。
- tasks 支持一个 Goal 引用多个 Section 并按 Verify 定位验证方向；`validate` 报告本次 Delta 的覆盖缺口。
- 统一 Markdown Section 语义：预览、正式模型、校验与交付共享同一结构与正文解释，规范关键词只针对本次 ADDED/MODIFIED 的目标 Section，作者原文在 Formal 与归档中原样保留；移除不参与正式校验的旧 schema。
- 退役反馈入口与未交付模板：移除 feedback 命令，workflow 只保留显式阶段身份与安装名；新增模型行为评估方法并接入 Apply 触发。

## 0.2.11

### Patch Changes

- **BREAKING**：`xirang archive` 在同一次调用内校验并应用 Semantic Delta、归档 Change。移除独立 `xirang sync` 及 `--no-sync`、`--no-validate`、`--no-verify`。目录移动失败时撤回本次模型写入，不做跨进程自动恢复。
- `xirang archive --quick` 仅跳过 Quality Seal；`xirang archive --abandon` 不应用 Delta，将 Change 原样保存在 `archive/abandoned/`。放弃前报告已勾选目标并请求确认，`--yes` 跳过确认但不隐藏进度；放弃不触发 Git 合并或清理。
- 更新 Archive、Snack、Propose 等工作流指引、生成面和命令补全。

## 0.2.10

### Patch Changes

- Contract 正文相对引用按 identity 导航：浏览器在生成展示数据时把正文中的相对 Markdown 引用解析为稳定 Element identity 与标题 fragment，点击打开目标 Element 的 Contracts，不再进入图形路由；外部链接保持网页行为，无法解析或目标无 Contract 时就地提示。
- 三种 Model Selection 正文隔离：Semantic Model、Candidate 与活动 Change 各自使用来源目录的显式路径映射解析引用，合成 Contract 中继承与修改 Section 按各自来源定位；文件名不作为 identity，Windows/macOS/Linux 按宿主路径规则匹配大小写。
- 正文导航确定性与来源一致：较早的响应或定位不得覆盖后续的 Element、模型或标题选择；导航意图绑定实际 Model source 身份，等价内容的不同 Change 之间不重放旧标题。
- 无效 source 保留最近成功投影：Change 或 Candidate 源无效时保留上次成功的正文、引用映射与展示版本，仅更新诊断；恢复有效后采用新投影。预加载 manifest 只接受当前协议版本。
- Quality 流程强化：独立优化检查（Optimization inspection）与累计 Review 门禁进入 Quality JSON 协议，Seal 绑定被审查提交。
## 0.2.9

### Patch Changes

- 配置发现与只读检查：`xirang config` 说明可独立于已初始化项目使用；`config project` 返回共享归一化的有效值（含 `apply`、`schema` 默认），`config check` 聚合独立问题、区分 explicit/default/fallback/ignored 来源，错误退出 1、仅忽略警告退出 0，不修改任何文件。
- 项目配置版本演进：新增有版本迁移链（最近 10 次操作），超窗口或缺链提示所需版本范围；缺失、非法或较新版本不猜测，步骤、最终校验或写入失败保留原文件与版本，成功原子写回；陈旧内容仅按明确清单清理并提示。
- 退役 Git 路径精确化：`git.autoCommit`、`git.archive.commitMessage.convention`、`git.merge.commitMessage.convention`、`git.merge.messageFrom` 按精确路径警告忽略，旧容器内未知嵌套字段仍为错误；全局默认值仅保留 `featureFlags`，项目策略不再注入全局配置。
- `rules.semantic-delta` 统一四分区差量规则键：`config project --artifact semantic-delta` 选择完整差量规则；`help authoring semantic-delta` 的 JSON 与文本输出交付统一 schema 模板，模板读取失败保留路径诊断。
- 工作面同步所有权保护：同名用户 skills、内部 Agent 与 references 不再被覆盖；受管文件携带生成标记，LF/CRLF 下已编辑受管文件按模板刷新，无工具 `setup`/`update` 也交付可读默认项目指导；内部 Agent 刷新保留用户 `model` 设置。

## 0.2.8

### Patch Changes

- CLI 统一结果协议：无必要结果的写入成功静默（stdout/stderr 均空），真实警告与错误进入 stderr 并按 `--json` 输出结构化诊断；查询返回所请求数据，校验预览、Quality 历史与 Candidate 详情改为显式请求展开。
- `config project` 支持可重复 `--select` 字段选择与 `--artifact` 规则限定；文本输出与 JSON 表达同一数据范围，未配置字段省略，多行及特殊字符串保留原值与标量边界。
- Record 采用文件名寻址（不再使用 slug + explorationId），内部保留来源字节与目标语义指纹门禁；移除 `instructions` 活跃命令，共享指导改为按制品读取 `.xirang/references/xirang-artifact-<id>.md`。
- Change/Quality 查询返回当前状态概况；Archive 指导要求归档前显式执行 `xirang sync`；Sync/Archive/List/plan-remove 等辅助路径保留真实编译警告并保持无问题操作静默。
- Neovim 审阅适配空成功输出与 stderr 失败诊断并规范化 Windows 保存路径；`view` 返回实际服务地址；补全安装器统一诊断编码，无问题安装与卸载静默。

## 0.2.7

### Patch Changes

- Explore/Propose 工作流提示词更新：Explore 设计循环要求主动理解意图/路线混合输入、澄清影响问题定义的关键缺口，以证据同等审视用户与自身方案，并按证据决定可行性实验（不再机械强制）；实验受阻或结果不明确时必须披露剩余疑点及其对决策影响。Propose 直接入口与成文自查要求补足目标、约束与语义就绪判断，不以确认替代可行性证据。
- Neovim 变更审阅支持目标模型微调写回：`xirang delta writeback <change> --source <path>` 从 stdin 将审阅投影中的 Expected Semantic Model 修改写回 Delta 源文件；补齐该命令的补全类型声明。
- Reviewer 委派调度指引集中化；Neovim 审阅修复差量条目归属、排队保存与写回正文细节。

## 0.2.6

### Minor Changes

- **BREAKING**：Quality Review 意见升级为 schemaVersion 4：`reviewId` 与自由文本 `scope` 退出，改用 `reviewKind`（`full-change`/`incremental`/`supplemental`）区分审查类别，意见绑定既有 Git commit；旧 schemaVersion 3 的 `.quality.json` 明确报不支持并保持原样，不迁移、不隐式导入。Seal 门禁仍要求最新 full-change Review 通过、无未解决失败与显式 Opt 处置。
- Reviewer 委派协议重写：Reviewer 从 checkout HEAD 自取审查目标、从 `.apply-isolation.json` 读取 `baseCommit`，按 baseCommit→HEAD 累计差异独立取证；调用方不再传目标 commit，委派输入错误或审查期间 HEAD 移动不产生意见，由主 Agent 修正后重新委派。主 Agent 在所需测试通过后按非冲突质量维度并行委派并汇总为一条意见。
- 解除 Reviewer 固定工具白名单：Claude/Pi/OpenCode/Codex 投影不再限制可用工具或硬性禁止编辑，只读责任保留在 Reviewer 指令中；Pi Reviewer 专属 Agent 声明后台运行以加载环境扩展，并由调用方等待完整结果后再汇总。

### Patch Changes

- Apply/Archive 指令、references 与生成面同步 reviewKind 语义；修复 Apply 模板 Step 3 引用路径投影；Reviewer 严格性测试改为直接校验生产生成的 Pi 指令而非本地模拟器。

## 0.2.5

### Patch Changes

- Propose 来源交接时序调整：审阅期间保持活动 Design Record，正式 `record coverage` 提前到用户接受最终 Change 之前；只有用户接受与当前覆盖结果对应的确切 Change 后才执行 `record consume`。consume 复核来源版本、目标指纹与结构，不重跑逐项覆盖，避免用户审阅报告后再修改时记录已被删除。
- Change 的 `record coverage` 在写入结果前将记录 `structure` 与 Expected Semantic Model 逐字段比对，结构不一致时拒绝且不替换已有结果；Candidate/Build 的结构门禁仍保持在 consume 执行。

## 0.2.4

### Minor Changes

- **BREAKING**：Quality 记录替换为单个 Git 跟踪的 JSON 文件（`.quality.json`）：仅保留 commit 绑定的 Review 意见、Opt 交付意见或显式 not_performed 处置、以及主 Agent 的 Seal 声明；`xirang quality` 只保留 `review/opt/seal/status` 子命令，0.2.3 的 delegation/verification/conclusion/checkpoint 命令不再存在。旧快照/日志/证据存储不读取、不迁移、不清理；Archive 仅校验 Seal 提交对象存在，不再比较工作区新鲜度。
- 新增 Neovim Change 审阅：`xirang show <change> --review --json` 提供只读投影（每个 Delta source 的当前/目标完整模型文本、ADDED/REMOVED 空侧、实际存在的 Plan 原文、valid 与 diagnostics）；仓库新增可复制的 `integrations/nvim` 插件，提供独立 tab、四分区分组列表、双栏只读 diff、Plan 单栏呈现、真实源文件跳转、保存与文件系统变更自动刷新及 generation 防乱序；Windows CI 安装 Neovim 并执行四个 headless 检查。

### Patch Changes

- Quality 平台修复：兼容符号链接路径前缀；修正存储边界后缀计算并按平台跳过 Windows 符号链接往返；移除破坏 Windows CI 的硬编码 /tmp 调试日志。

## 0.2.3

### Patch Changes

- 优化流程从方向循环改为委托式执行：主 Agent 判断累计交付与验证范围，统一 `quality review/delegation/verification/conclusion/checkpoint/status/seal` 完成门禁；Opt 在受委托范围内实施、运行真实本地测试并按时点保存，同委托恢复不换 ID；失败与放弃尝试保留原因、处理与恢复证据。显式重新验证（revalidation）建立新活动关联并归档旧流程，历史记录、提交与 checkpoint 不重写、不静默迁移。
- 退役 `optimization.directionLimit`、`optimization.directionRetries`、`optimization.minImpactLevel`：有效/默认/投影配置仅含 `optimization.enabled`（默认 `true`），退役键只产生明确诊断，不建立兼容路径。
- Sync 仅把实际确定性模型输出关联到既有验证证据并保留原执行时 manifest；外部改动不能被该关联掩盖。Archive 前统一要求基线 Review、完整交付或显式 skip、适用验证、最终结论与 successful checkpoint。
- 生成面（agent/skill/reference）改为按角色原生工具权限与运行时协议投影：可写 Opt、只读 Reviewer；CLI help、输入示例与恢复指引由同一协议渲染，不再附加固定方向协议。

## 0.2.2

### Minor Changes

- **BREAKING**：`xirang record` 设计记录升级为 schemaVersion 4：每条条目显式携带 `nature`（normative/informative）与 `decision`（pending/accepted/excluded），旧格式（schemaVersion 3 或缺失 decision）直接拒绝，不自动迁移、不创建兼容副本；`.xirang/framing/` 不再被发现为有效记录，`xirang framing` 按未知命令处理。新增按条目选择读取 `xirang record show <explorationId> --entry <identity>`（可重复）；`record coverage` 与 `record consume` 改为状态化门禁：pending 条目影响当前目标即拒绝、不影响须给理由，不适用须理由，consume 前强制存在绑定 sourceVersion 与目标指纹的有效覆盖结果并逐字段比对结构目标，历史快照仅作 history 与 digest 参与，不再按活动记录格式重解析。

### Patch Changes

- 新增 Experimenter 内部角色（`xirang-experimenter`）：Explore 可委托最小可行性实验并取回命令、实际输出与限制证据；Reviewer/Optimizer 仍为只读评估角色，三角色按 Claude Code/Pi/OpenCode/Codex 原生权限注册安装，用户自定义 model 值在 update 时保留。
- Propose 交互化：按机制复杂度组织审阅（简单集中审阅、复杂按机制分段），允许小范围交互调整与必要实验回退 Explore；收尾按已采纳义务、待决问题、排除方案与说明材料分类，CLI 校验通过不替代语义就绪。
- Contract 写作标准：保留 4+N 结构，按局部职责、直接表达、同层去重与沿用准确文本精简表达；共享 business-specification-standard 与 authoring-conventions 指导更新，父级需在本层独立承载目标承诺。
- 性能：记录结构校验在单次调用内复用模型索引（模型集合遍历 12→4 次）；覆盖检查对同一 Element 位置只解析一次并复用文本做摘录匹配；记录概况改为单次遍历计数，不再分配筛选数组。

## 0.2.0

### Minor Changes

- **BREAKING**：`decomposition` 配置从 `{method}|{skill}` tagged union 收敛为单个字符串。含 `/` 的值作为项目根相对路径原样保留，裸名称解析为 `.xirang/references/<值>`（不以 `.md` 结尾时补 `.md`）；`xirang config project --json` 与 instructions 的 `configProjection.normalized` 改为输出解析后的指导文件路径。结构形成入口的指导读取收敛为单条无分支规则：按解析路径完整读取指导文件，缺失或不可读即停止结构形成，不再存在按方法名分派与「Agent 自有方法知识」两条分支——它们正是 Agent 在非默认分支下读取未选择指导文件的根因。功能性默认值改为 `xirang-semantic-refinement.md`。含 union 的 v0.1.x 均未发布到 npm（npm 仅有 0.0.1/0.0.2），故不提供旧格式迁移逻辑；既有 `decomposition` 值只保留不覆盖，非法值 warning 后省略该字段。共享 `STRUCTURAL_DECOMPOSITION_GUIDANCE` 片段统一为英文单一语言。

- 新增 `optimization.minImpactLevel` 配置（取值 `high`/`medium`/`low`，默认 `low`），声明可选取的最低优化收益等级。低于门槛的方向不再被报告，也不得被标注为 deferred 或通过抬高 `impactLevel` 越过门槛；当全部待选方向均低于门槛时该轮以 `NO_ACTIONABLE` 收口（终态 `NOT_NEEDED`），使「没有值得做的事」成为正当结论。门槛同时由 CLI 选择器确定性过滤与 Optimizer 的 admission gate 自我约束两处执行。默认值 `low` 为最宽门槛，既有项目行为与改动前一致。

- Definition Framing 从「可选增强」改为必须落定的记录决策：形成过程只要产生 normative 确认，就必须在交接前落定恰好一种终态——持久化记录、用户明确授予的豁免（连同理由写入 Design Summary 与 provenance）、或声明本次无 normative 内容。三者皆缺即阻塞，静默跳过不再是合法路径。`snack` 仍不产出该决策。

- 记录写入的确认改为按设计段落聚合：一个设计段落结束后一次性展示本段全部待写条目并取得该批决策，不再逐条打断；聚合只改变确认时机，不减少一次创建或更新所需的独立授权，未被用户在该批中处理并确认的条目不算已确认。

- 覆盖检查从叙事式自查改为逐条打钩：规范性条目须逐条标记落位于 Declaration、Contract、Relationship、Metamodel 或 Authored View，未标记即计为未覆盖并阻塞 ready-for-apply / promotion。原落位枚举遗漏 Authored View，会使合法的 View 条目被迫判为未覆盖，该缺口已修复。`propose` 与 Build 遇到无记录来源时必须要求其声明记录决策，未声明即阻塞并退回 Explore，不得当作隐式豁免。

- Agent 面文本统一为英文单一语言（含 `ELEMENT_DEFINITION_SEMANTICS`、`ELEMENT_CONTRACT_SEMANTICS`），并清除共享片段中的方法名分派表述。

## 0.1.1

### Patch Changes

- 修复 `xirang sync` / `xirang archive` 在跨实体类型同名 identity（如 element 与 element-kind、element 与 authored view 同名）时静默删除仍存在于 Target Semantic Model 单元的数据损失：identity source index 改为按 `(entity type, identity)` 定位，sync 目标树按实体类型保真路由；两个单元映射到同一目标路径时在写入前显式失败，Formal Semantic Model 保持不变。新增规范：identity 唯一性按实体类型命名空间分域，跨类型同名合法。

- change diff 与 contract 校验的诊断定位改为实体精确（碰撞模型下不再指向其他类型的存储单元）；`xirang validate --all/--contracts` 批量校验共享单次 formal 模型解析；`allowAlreadyApplied` 的 already-applied 判定改为实体精确匹配。


## 0.1.0

### Minor Changes

- 命令面 `xirang verify` 重构为 `xirang quality`。四个入口 `review` / `optimize` / `status` / `seal` 取代相位编号与 `--type` 判别；状态由"当前代码与历史 Review 记录的 evidence fingerprint 关系"唯一决定（`clean` / `dirty`）；优化以轮为单位提交方向台账，方向 ID 由 CLI 分配并回显，收口终态由 `stopReason` 推导；记录拆分为 `.quality-state.json` 快照与 append-only `.quality-log.jsonl`；协议说明由实现常量单源投影到 help 与 skill reference。配置项 `optimization.optRetries` 由 `optimization.directionLimit` 与 `optimization.directionRetries` 取代。

  旧命令族 `xirang verify`、`--type`、相位编号、`PENDING_VERIFICATION` 与 `.verify-result.json` 全部退役，不提供兼容别名。

## 0.0.1

Xirang 是独立的 Agent 驱动项目开发框架，本版本为其独立命名的初始发布。
