## Why

用户在实施中已批准修改、也已授权继续工作，现有流程仍可能因修改跨越多个 Element 而停下索取阶段许可。Record Coverage 要求提交摘录和指纹，却无法判断设计是否得到忠实表达。

## What Changes

- 同一 Change 在获准的阶段范围内按需往返。需要探索方案、可行性或影响时回到 Explore，已明确的选项可在原阶段请用户裁决。
- 由 Propose 统一记录 Apply 取得的裁决并按需修订。按语义复杂度确定复核范围，每次修订都校验。Apply 恢复后重新判断受影响的实现与证据。
- **BREAKING** 移除 Change 和 Build 的 Record Coverage 命令、文件、指纹、状态及交接要求。`status` 仅列出绑定文件名。`validate --change` 对照每份绑定记录核对明确确认的结构，语义忠实性由 Propose 和 Build 负责。
- **BREAKING** Candidate 和 Build history 使用 `records/<原始文件名>` 保存唯一来源快照。原名和原始字节一并纳入审阅与提升保护。
- 同步公共及阶段指导、专项 Reference、扩展提示与工具投影。保留用户对设计和独立操作的决定权。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `agent` — 阶段授权范围、独立操作授权与裁决权
- `intent-first-path` — 设计澄清、修订与已授权实施的往返
- `explore` — 完整探索与按问题返回的完成条件
- `design-exploration` — 按探索目的确定交接内容
- `explore-role` — 探索身份按入口交付完整设计或问题结论
- `explore-brainstorming` — 独立入口 checklist 与返回时的探索范围
- `propose` — 形成和修订 Change 的语义检查、授权与交接
- `propose-role` — 承接裁决、写入与审阅职责
- `propose-workflow` — 已有 Change 修订入口、决策分流与按需审阅
- `post-propose-validation` — 语义复核与普通、复杂修订的确定性校验
- `design-record` — 记录维护、编译忠实性及依赖复核
- `apply` — 实施就绪、设计反馈和修订后的验证
- `apply-role` — 实施身份的写入权限和证据责任
- `apply-workflow` — 全程分流与恢复判断
- `apply-quality-integration` — 同轮 QUESTION 的裁决、落位及澄清证据
- `quality-cli-gate` — 纯措辞裁决的合法提交实例
- `design-record-operations` — 文件身份、绑定及上下文校验
- `confirmed-design-record` — 形成依据与审阅快照的归属
- `deterministic-operations` — 受控路径与确认结构的确定性核对
- `status-command` — 读取绑定文件名，保持制品与 Quality 就绪语义
- `validation-commands` — 单项及批量 Change 的结构诊断
- `change-closure` — 归档的职责边界
- `change-archive` — 移动活动记录与路由错误处理
- `semantic-model-build` — 按确认依据审阅及核实来源
- `candidate-commands` — 快照校验、摘要、历史和条件清理
- `skill-generation` — 当前阶段、授权范围与按需指导投影
- `references-home` — 返回探索和修订指导的唯一来源与交付路径
- `extension-mechanism` — 各阶段和修订入口的 hook 归属

### Architecture Source

#### Added Elements

None

#### Modified Elements

- `intent-first-path` — Intent-first Path 从用户意图出发，通过 Explore 澄清设计，通过 Propose 形成或修订完整 Change。同一 Change 的阶段可在授权范围内往返，开工要求完整 Change 和明确实施授权。
- `explore` — Explore 是 Intent-first Path 中基于 Semantic Model 与项目证据澄清意图、范围、影响和设计的活动。它随用户确认维护中间设计，独立探索交付 Design Summary，受已有设计问题触发时交付该问题及相关决定的解决结果，不编写完整 Change 或实现项目。
- `design-exploration` — Design Exploration 在 Explore 中借助模型与项目证据推进设计判断、方案比较和用户确认。独立探索组织完整设计并交付会话内 Summary，返回探索解决已识别的设计问题及其影响。
- `explore-role` — Explore 是 Agent 借助 Semantic Model、CLI 与项目证据探索设计的工作身份。它经 CLI 记录用户确认，交付独立探索的 Design Summary 或返回探索的问题结论，不修改 Change 制品或项目实现。
- `explore-brainstorming` — Explore Brainstorming 通过项目证据、一次一问、方案比较和分段确认完善中间设计，按需委托可行性实验并维护设计记录。独立入口包含完整流程和 Design Summary，返回入口聚焦当前问题。
- `propose` — Propose 是 Intent-first Path 中形成和修订 Change 的阶段。它依据确认意图、有效 Summary 和适用 Record 组织 Semantic Delta 与 Change Plan，处理直接裁决及 Apply 交来的裁决，判断修订影响并核对目标语义、计划和任务的一致性。它交付可实施的 Change，不实施项目、更新正式模型或关闭 Change。
- `propose-role` — Propose 是 Agent 形成或修订完整 Change 的工作身份。它编写 Semantic Delta 与 Change Plan，记录设计裁决、绑定适用 Record，组织相应的语义复核和确定性校验，不修改实现、正式模型或归档状态。
- `propose-workflow` — Propose Workflow 定义创建与修订 Change 的指导入口、语义准备、影响分析、制品编写与收尾。它依据决策和实际影响选择相应的探索、修订与审阅方式。
- `post-propose-validation` — Post-propose Validation 在 Propose 交接前核对设计依据、目标语义和计划的一致性，按修订影响确定复核范围。普通修订校验完整目标及任务，新建或复杂修订还审阅完整生效差异。报错阻塞就绪，警告按影响披露。
- `design-record` — Design Record 是 Build、Explore 和 Propose 共同维护设计及确认依据的方法。它承载设计确认、冲突调和、局部更新、依赖复核和交接规则，不负责结构分解、完整 Change 编写或实现。
- `design-record-operations` — Design Record Operations 是管理中间设计记录的 CLI 确定性操作集合。它按文件名管理记录，支持完整与选择读取、局部更新、结构与上下文校验以及 Change 绑定，不负责用户意图裁决、语义判断、归档移动或模型提升。
- `status-command` — Status Command 定义 xirang status 对 Change 制品、任务目标、绑定记录清单与默认 Quality 状态的查询，以及空查询和错误的结果。
- `validation-commands` — Validation Commands 是顶层 validate 的确定性校验能力。它支持活动 Change 与正式 Element Contracts 的单项、批量和类型选择。对 Change 联合校验完整目标模型、绑定记录的确认结构与任务结构，按显式请求呈现编译器的差异预览，不修改来源或生成持久审阅制品。

#### Removed Elements

None

#### Architecture Relations

- `validation-commands` 直接使用 `confirmed-design-record` 核对已确认结构。保留既有阶段顺序、职责分配、层级、Kind 和 View。

## Impact

影响直接或经 Apply 修订 Change 的用户、Build 审阅者、消费 Record 与状态 JSON 的脚本及各 Agent 工具的受管工作面。需更新 CLI、指导源、相关生成面和测试。现有活动记录仍可编辑、绑定、随 Change 归档和检查模型上下文变化。历史制品保留原貌，使用旧布局的在途 Candidate 需在新布局下重新校验与确认。实施授权、Quality 和归档的独立门禁继续生效。
