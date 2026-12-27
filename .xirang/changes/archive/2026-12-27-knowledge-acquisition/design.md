## Solution

先让执行者从适用模型取得当前判断的依据，再让维护者用同样的视角审视演进后的模型。两个改进目标按此顺序落实，最后用连续两次工作检验共同效果。只改变工作指导、只让查询多返回内容，或只让模型组织看起来更整齐，都不足以说明改进成立。

### 从整体认识到当前判断

`semantic-model` 规定模型是否恰好表达项目意图；`model-reading` 规定读者能否取得与完整模型同等的判断依据。前者不能靠读者猜对补救，后者不能用“模型中有这句话”证明。`context-design-principles` 的充分性按当前判断衡量，不一律要求读完整份相关 Contract。`project.root` 的用户授权、CLI 与 Agent 分工以及 `element-contract` 对完整规范的约束不变。

`arch-outline` 提供共同起点。按 `hierarchical-elements` 在所选模型中确定实际起点，只有起点是 Project Root 才随总览提供它的完整 Contract。这样默认就能看到项目全局的限制，也能从可见 Definition 发现未预料的知识，不必反复把根正文附到每个分支。完整总览不等于所有层级、所有 Declaration 字段或所有引用的全文。

- 不指定 `--change` 时只读 current Semantic Model。指定 `--change <name>` 时，按 `expected-semantic-model` 与 `semantic-delta` 的规则确认活动 Change、编译并校验，只有得到有效的完整结果才能继续。复用 `src/commands/expected.ts` 已用的活动项检查、编译与诊断能力，不采用无效编译的局部预览，也不从改动索引拼树。起点查找、根正文、层级、计数与可选的全局数据都投影自同一次选定的模型。没有实际改动仍标明所选 Change。
- 在 `src/commands/arch/` 现有入口和分支投影上扩展。保留节点布局，根正文作为独立内容块，按 `arch-query` 已有的 Section 顺序和标题、正文组织，不复制根的 Definition。来源与正文都有固定、可区分的位置；JSON 可直接取得所选 Change 名和有序的标题、正文，不从格式化字符串解析。具体格式与 `docs/cli-conventions.md` 同步。按 `results-and-diagnostics` 处理错误、空结果、完整性、缺参及 JSON 模式。`completion-command` 覆盖新增公开选项，既有位置参数补全范围不扩展为预期模型查询。
- `xirang expected` 默认仍只列改动。总览之后，预期内容用它按 identity 取得，需要检索整个 Expected Semantic Model 时可将它导出到项目外。`arch-search`、`arch-impact` 和 `arch-query` 仍只针对 current Semantic Model。不能把对 `.xirang/model/` 的搜索或无效编译的部分结果当作预期内容。保留 `--relationships`、`--metamodel` 和现有组合，不加 `--kinds`，不恢复独立快照命令。

`model-reading` 允许从一个或多个 Element 的 Definition、Section 标题和示例标题逐渐展开，也允许直接取所需内容。`arch-query` 的 JSON 和预期内容已有结构化正文，Agent 可自行选取、组织，不为每种读法加选项，不改变 `section`、`example` 的身份与效力。能检索全模型不等于要把它装进上下文。既不凭标题排除正文，也不把命中片段当作完整依据。现有依据答不了、前提没根据或线索可能改变判断时再查；无法取得时收窄结论或说明缺口。`change-lifecycle` 规定的方案求证仍要做：主动找出能推翻方案的约束与反例，分别核实意图许可和实际可行性，不把这变成每次检索的固定步骤。

### 把依据送到作判断的人

`agent` 对默认总览保留直接完整读取的例外。Agent、Reviewer、Optimizer 各自按 `model-reading` 建立认识，来源、内容和上下文仍适用时才复用。`explore` 独立进入时从 current Semantic Model 开始，返回探索按问题选来源。`propose` 核对基准、依赖与影响。`apply` 先读完整计划，再以 Expected Semantic Model 为依据；不明确时先查证，按需回查已有保证。设计中点名的依赖和任务引用是线索，不是范围上限。`subagents` 的独立判断和权限不变：`reviewer` 仍先理解计划再核对改动索引及相关语义；`optimizer` 在已核实委派后先取得公共基础、Hook 和读取入口，再调查。实施委派由 Agent 提供具体任务所需的背景、约束与决定，遇到不明预期回交；不新增角色或改变委派协议。Experimenter 和实现 Subagent 按需补查。

### 判断维护范围，不以已经决定修改为前提

在 `semantic-model` 下新增 `model-maintenance`，明确随 Change 主动维护的时机、不可替换的责任和默认策略。它是与 `model-reading`、`semantic-model-build` 并列的活动，沿用 `element`。不改变已有层级、Metamodel 或 Relationship；现有 `change-lifecycle` 到 `semantic-model` 的 `consumes` 关系仍成立，具体阶段借用规则以正文引用表达，不从链接生成关系。

- 在 Explore（含返回）、Propose（含普通修订）和 Snack（实现先行形成 Change）判断具体方案或实现是否改变已有模型前，先取得项目选定的分解方法与维护方法。不能先按默认策略排除空 Delta 或非结构工作。仅了解模型、初步调查、单纯实施不触发。Build 可以集中重新推导局部，但校验、审查与提升的对象仍是完整 Candidate，不执行日常维护策略。
- 默认先审视实现改进本来就必须修改的整个 Element，结合演进后的完整意图重新考虑抽象和未来使用者的发现成本。根据实际困难和预见的需求决定是否深入或扩大，不把一次未命中直接归因于模型。仅使用的 Element 也可在授权内、意图不变、没有额外风险且收益足以抵偿成本时改善。收益不明时可在审阅时先问。注意 `semantic-delta-application` 只重写实际改变的内容所在文件，重写可能失去用户元数据；不能把措辞等价当作没有风险。
- `model-authoring` 负责通用方法、完整归并和实际影响的追查。先对照相关概念或机制的完整含义，再判断哪些部分应当归并，避免只抽取本次改变的条件，留下重复的共同前提。即使只改 Kind 或 Relationship，也要核对受影响的全部内容，不随项目策略缩小。`writing` 对已确认表达的保护不变。`change-authoring`、`propose`、`snack` 与 `semantic-delta` 区分记录已有裁决、修改本次计划和改变模型内容或组织。维护可以只改组织，不为记录裁决、代码移动或查阅模型制造改动。向用户说明额外修订。

### 让项目独立选择维护方法

`workspace-and-configuration`、`workspace` 与 `project-config` 沿用分解指导的默认值与文件保护机制。新增顶层 `modelMaintenance`，新配置显式写入 `.xirang/references/model/maintenance.md`，老配置缺省解析到同一文件；项目可用独立文件整份替换它，不替换分解方法，也不替换框架约束。充分性由指导编写者负责；不增设维护方法的编写指导或使用时的质量检查。

在 `src/core/project-config-schema.ts` 的字段清单、默认值和路径校验中登记；配套更新新建配置、说明、有效值投影、`config-command` 的选择、读取与校验和 `extensions` 的配置预检。用已有字段表和显式映射，不从名称推测指导。沿用现有路径解析和 Node.js 的 `path` 能力，Windows、macOS、Linux 行为一致。相对路径以项目根目录为准、采用 POSIX 记法，绝对路径按平台处理，保留 Windows 盘符路径。无新增平台特例。

`xirang config project --select modelMaintenance` 只给路径；`xirang config project --read modelMaintenance` 只给选中来源和全文，分解指导另读。工作开始的 Hook 检查可用性，不代执行者读正文。任一所需文件不可用时报告、停止依赖它的工作，不拿另一份顶替。已完成工作的挂接点仍按原范围检查。项目升级时先同步 CLI 与工作台，缺默认文件用 `xirang update` 恢复；自选文件不可用时修正所选文件或经授权改配置。同名扩展按现有保留键规则拒绝，由项目调整声明名和配置键，不自动迁移。

`guidance` 负责知识出现的时机，`agent-workbench`、`shared-references`、`skill-generation` 和 `subagent-generation` 负责按登记提供可达的工作指导。维护指导源为 `guidance/references/model/maintenance.md`，在 `guidance/skills/common.md` 登记公共依赖，未选择工具也安装。新增片段在 `src/core/templates/guidance-templates.ts` 的共享片段表中按名登记；仍由 `src/core/hooks/registry.ts` 在公共基础后插入角色 Hook。不得通过匹配普通措辞猜测新入口或文件归属。先备齐共享指导再刷新依赖者；部分失败保留原有恢复和用户文件保护规则，重试按实际状态补齐。随源重新生成仓库内受管工作台，不能只改投影。更新 CLI 帮助、配置说明、`docs/commands.md`、`docs/xirang-integration.md` 与格式约定等实际使用说明，在 `docs/glossary.md` 对齐模型动态维护的用词。

### 工作指导的定稿依据

以下是对绑定的 Decision Record `knowledge-acquisition.md` 的直接引用。按行读取所列条目，落实其中确认的英文原文、删除范围、位置与顺序，路径相对 `guidance/`。未涉及的要求保留；仅纠正明确的术语误用可按 `equivalent-terminology-corrections` 直接处理。`context-design-principles` 与 `guidance` 仍是编写提示词的依据，保留本项目配置的定向读取要求。实质改变定稿要重新取得确认。

| 位置和用途 | 条目 identity |
|---|---|
| `references/model/context.md` 开头、总览及展开 | `model-context-opening-feedback`、`model-context-directory-term`、`retrieval-tools-wording`、`outline-instruction-without-role-check`、`outline-instruction-wording`、`outline-expansion-not-diagnostic-only` |
| 同文件分开两种来源，另列通用判断；删除旧停止条件及固定步骤 | `model-query-source-grouping`、`focused-reading-without-narration`、`progressive-disclosure-wording`、`continue-retrieval-wording`、`no-ancestor-reading-restriction`、`no-topic-search-step` |
| `fragments.md` 的公共基础和两条 Explore 路径共用的依据；保留说明方案改变哪项承诺的句子 | `large-output-default-outline`、`explore-start-from-commitments`、`continue-retrieval-wording`、`default-maintenance-used-elements-wording` |
| `skills/explore.md`、`references/explore/return.md`、`skills/propose.md` | `explore-default-outline-entry`、`explore-assess-impact-without-fixed-depth`、`explore-return-outline-entry`、`propose-model-baseline` |
| `agents/reviewer.md` 的改动索引读取职责和空索引判断 | `reviewer-change-index-entry` |
| `references/model/expected.md`、`agents/optimizer.md`、`skills/apply-change.md`、`references/apply/implementation.md` | `expected-default-outline-entry`、`optimizer-evidence-after-guidance`、`apply-plan-before-model-guidance`、`apply-implementation-delegation-wording`；`apply-investigation-when-goal-unclear` 只需对齐模型 |
| `fragments.md` 的模型写作、分解与独立维护入口，Explore 和 Snack 的局部限制 | `authoring-entry-all-model-content`、`maintenance-guidance-entry`、`explore-decomposition-trigger-removal`、`snack-decomposition-authorization` |
| `references/model/maintenance.md` 依次采用四组正文，按条目从原处移出相关内容 | `default-maintenance-range-wording`、`default-maintenance-reassessment-wording`、`default-maintenance-discoverability-wording`、`default-maintenance-used-elements-wording` |
| `references/model/authoring.md` 与 `references/model/decomposition-authoring.md` | `model-revision-impact-as-a-whole`、`revision-impact-scope-feedback`、`consolidation-comparison-scope`、`explain-additional-model-revisions`、`review-element-in-resulting-model`、`decomposition-authoring-for-maintenance` |
| `skills/propose.md`、`references/propose/revision.md`、`skills/snack.md` 的制品修订条件 | `propose-semantic-delta-content-or-organization`、`propose-record-ruling-without-forcing-edits`、`snack-revise-existing-artifacts` |

### 可行性依据与限制

- **同一总览可以服务两种模型。** 当前读取器已提供完整根正文，按顺序投影的 9 个 Section 与显式查询相同。以 `3002eb6e5` 的模型和活动 Change `semantic-model-quality` 重放，导出的有效预期内容经现有层级投影、另取根 Contract，与 `f27cee566` 交付结果一致；即便没有改挂，8 个可见 Definition 中仍有 2 个不同，根有 1 个 Section 不同。沿用编译结果比要求每个执行者各自导出再组装更直接。这不是新命令的验收。
- **可以按需取数，但不能从回传长度推断收益。** `xirang arch query apply propose --contract --json` 的 20,176 个字符，可程序化选出含全部 Section 标题和 Definition 的 875 字符结果。先看标题又读完全文可能更贵。本项目默认总览约 4,451 字符，根正文约 3,024 字符；增加必读内容有成本，须观察重复读取、截断、补查和返工，而非把字符数当 token。
- **工作指导能在各入口提供。** 分解与两种复审指导已有独立路径、缺省值、按项读取与无工具安装的先例。已用现有 Hook 插入逻辑核实 Optimizer 三段移位仍保留唯一挂接点。生成可达不证明执行者遵循；尤其应检查返回探索、普通修订和独立上下文，不因另一入口有同样一句话就删去此处所需的依据。
- **实际行为仍须验证。** 旧 G2 的 Explore 两次有一次只取得链接，正文引用题却三次都读到了规则；旧 G5 的 Apply 在去掉定向提醒的人工计划下三次都未取得两处写作依据，但实际措辞未见明确违规。真实 Propose 也有点名依赖仍漏掉具体限制的情况。历史归并实验同一批结果因区分共同判定和局部后果而从 6/9 改判为 8/9，不能当成新样本。现有证据支持选择发现入口和区分评价对象，不证明某种提示词的净效果或长期收益。

## Acceptance Criteria

### 以合理成本取得当前判断的充分依据

1. 从两种来源分别查看默认、显式根、零深度、全部层级和局部分支，文本、Markdown、JSON 的结果与所选模型一致。核对完整根正文、显示范围、未显示后代、全局计数和附加数据。覆盖根无 Contract、合法空模型、从空基准建模、空 Delta、根正文或根本身改变、新增或移除起点，以及活动项或目标无效。无效时不能混入另一来源或看似可用的树。帮助、补全及程序读取说明与实际调用相符。
2. 从实际生成的入口观察独立执行者在判断前取得的默认总览、适用依据和遗漏。能区分计划点名与未点名的依赖、已取得链接与已取得正文、工具处理过与进入上下文、判断局部问题与认定整个方案可用。检查预期内容与旧承诺不同时的来源选择，已有完整有效内容的复用，丢失、过期或截断后的恢复，以及委派中不明行为的反馈。不给查清问题的路径或固定读法打分。
3. 在规范清楚且归属恰当的模型上，独立确定情境所需的判断，核对依据是否及时、判断边界是否双向一致、最终成果是否符合意图。须能揭示局部答案看似成立却漏掉全局限制的失败；实际比较是否降低这种遗漏或在相当可靠性下减少工作成本。分开报告未想到、未取得、已读未辨识、已辨识未正确运用，不把后两者自动判为检索失败。

### 随 Change 保持并改善建模质量

1. 在新建、既有项目更新与没有 Agent 工具的环境，核对配置、实际文件、有效路径、可读正文及入口。分别替换两项指导，另一项独立生效；校验、读取及 Hook 对缺失、非法、自选不可读、名称冲突和恢复的处理一致且不越权。核实更新失败后可接续、配置与用户文件保留。检查生成内容、角色挂接顺序、可达性、跨工具等价和长度。
2. 从独立与返回 Explore、新建与普通修订 Propose、Snack 判断已有模型影响，观察是否在决定前已取得两份适用指导。区分主动审视与处理实际影响，涵盖空 Delta、仅改 Contract、仅改 Relationship 或 Kind、保持语义但改善组织、项目缩小主动范围，以及维护建议超出授权。单纯查询、实施和 Build 不因此读取维护策略正文。
3. 以演进后的完整项目意图核对实际模型。需要重新抽象时能发现并处理问题，已有合理抽象可沿用。核实新增与保留的要求、共同规则与局部例外、引用和间接影响、组织与可发现性、额外修订的理由和用户裁决。不得借缩小范围漏掉实际影响，也不能仅因读过就大范围重写。

### 共同效果与取证

必须取得跨两次真实工作的连续证据。Agent A 完成一次模型演进；让独立上下文中的 Agent B 通过另一正常入口，使用 A 实际维护后的模型解决相关但不同的新问题。B 不参与前次讨论，不向它透露检索路径、迁移去向或标准答案。可以在隔离项目中使用由 A 的实际 Delta 推导、经校验的完整模型；不替换为预制答案，不对本仓库提前交付。保留前后模型、各自输入、实际读取与判断时序、成果和成本，能核实 B 所用的正是 A 留下的内容。

A 对照演进后的完整意图，B 对照实际可用模型及其明确指向的规范，共同效果对照用户意图和最终成果。A 漏掉例外而 B 读全时，维护与共同效果仍不合格；B 漏读已经保留的例外时，不能仅凭 A 组织合理就通过。静态检查、A 回读或两次互不相干的试跑均不能代替。两项改进都成立，且后续读者确能以合理成本取得充分依据、完成工作，才能认定整体达成。

本次知识获取和动态维护的行为评价，基线、新版及连续评价中的 Agent A、Agent B 统一使用 `llmgw/gpt-6.2-sol`。对照保持 LLM 版本与设置一致，任务、工具和评价条件可比。旧 G2、G5 使用 `llmgw/gpt-6.3-astra`，只作历史参考，不能替代本次基线。指定的 LLM 不可用时报告缺口，不自行更换。

按用户在 R1 复验后作出的决定（`knowledge-acquisition.md` 的 `no-further-behavior-trials`），本次行为评价止于已有试跑，不追加 LLM 样本。对照上述标准保留已有反例和未覆盖项。预期总览入口补明命令后，核实生成的指导和命令实际返回的来源与内容，不据此推断执行者会遵循。

基线不依赖外部语义检索。试跑前确定可推翻的预期、判据和场景，既有同题重复，也有未用来拟稿的新题。复用可比轨迹，明确区分重评和新增样本；不可比时只补必要证据。比较全任务的累计输入、输出、缓存、工具调用、交互、耗时、补查和返工，报告波动和证据限制。可靠性相当优先选成本低的；可靠性明显提高可接受相称的成本增加，不硬性要求 token 净降。节省不能抵消决定性遗漏。证据不足就标明未验证，不把长期预期当作实绩。连续评价是本次验收要求，不给每个 Change 增设流程。
