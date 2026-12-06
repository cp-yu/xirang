---
entity: element-declaration
identity: skill-generation
kind: capability-specification
parent: agent-workbench-projection
title: 公共与阶段 Skill 交付
definition: 公共与阶段 Skill 交付是息壤工作指导面向用户 Agent 的投影契约。它独立承载 common 与六个阶段的入口、内容分工、配置和语义读取、按需指导、阶段行为及合法 frontmatter；共享生成与同步由工作面整体负责，内部角色和专项 reference 的完整内容由各自交付能力承担。
---

## MODIFIED Sections

### Section: Business Logic

Propose、Snack 及共享差量写作入口 SHALL 以 `semantic-delta` 标识完整 Semantic Delta，读取项目根 `.xirang/references/artifacts/semantic-delta.md`，并通过 `config project --artifact semantic-delta` 取得适用规则。制品依赖及完成状态使用同一身份。

Skill 交付 SHALL 联合组织公共入口、阶段动作和按需指导，使独立入口获得所需依据并保留适用工作边界。

#### 入口、公共内容与复用

common SHALL 交付英文 Philosophy，表达结构化人类意图、统一 Semantic Model、Change 的目标状态及 Plan 的辅助角色、关键语义决策完整性和 Agent 依意图落实项目。该定义片段不承载真实编译器管线、语法细则或阶段执行步骤，不受制品 proseLanguage 覆盖。

用户只加载 common 并表达阶段意图时，Agent SHALL 读取相应阶段 skill；直接加载阶段时补齐缺失 common，保留已选阶段。阶段正文保留职责、动作、输入权威、停止/确认条件及输出交接，完整规则仅在负责的 common/reference 维护，入口保留触发和必要提醒。用户 SHALL 可随时以自然语言切换到任一阶段，切换不要求当前阶段完成或其产出被接受；所选阶段保留自身准备、确认、校验与授权门禁。请求点名多个阶段时依序完成，不要求用户逐个调用 skill。请求隐含用户未点名的阶段（如在 Explore 中说“实施”隐含先经过 Propose），或 Agent 判断工作应转入另一阶段时，SHALL 先告知用户将经过哪些阶段，经用户同意后才推进；用户已点名全部阶段（如“propose 然后 apply”）时不再确认。点名或已同意的阶段计划即满足中间审阅与开始实施的确认：Propose 完成后呈现 Change 摘要即继续进入 Apply，用户可随时叫停；该摘要仍说明 Propose 自行补充的内容及其依据和位置，以及影响用户判断的警告、证据缺口与覆盖例外，这些说明不阻塞进入 Apply；第 1 类用户裁决与 Apply 中的设计变更仍须用户确认。每次阶段转变 SHALL 告知用户；Apply 中途转入方案实验或设计讨论仍在 Apply 内，同样告知但无需征求同意，而 Agent 判断需从 Apply 转入 Explore 或 Propose 时按上述规则先取得同意。告知 SHALL 与随后继续的工作一并发出，不以只有文字、没有后续工作的告知单独结束回合。识别或加载阶段不授权跳过门禁，也不授权在点名或已同意的阶段计划之外自动进入下一阶段。该规则只由 common 完整声明，阶段正文只在其停止点保留必要提醒。

skill 与 reference 中读取或加载 reference 的指令，含义为具备其完整当前内容，而不是重读；各入口不重复复用限定。同 Agent、同项目且指导仍有效可用时跨阶段复用；新 Agent、必要正文丢失或指导变化时取得所需内容。独立 Reviewer/Optimizer 从各自上下文判断公共依据是否可用，保留受托角色及权限，不重新选择用户阶段。主 Agent 已读不等于子 Agent 已读。

#### 关键路径、决策分级与大输出

common SHALL 定义 Key path：Change 作出一项或多项改进，其关键路径保证是承载这些改进、构成该 Change 主要交付内容的保证；任一关键路径保证失守，Change 即未达成目的；每项改进均由关键路径保证承载。common 只给出该定义，不列举各阶段义务；各阶段对关键路径保证的命名、取证与审查规则写在各自 skill 或 reference 中并引用该定义。

common SHALL 定义 Decision tiers，所有阶段在让用户参与前先对每个待决事项分级；各阶段引用该分级，不另行维护判定标准或问法：

1. 用户裁决：会改变已确认承诺、扩大范围、改变业务结果或用户义务、决定重大业务或架构权衡，或多个合理选项的后果是用户在意的。Agent 说明缺口与备选方案，给出推荐及理由，一次只问一个聚焦问题并等待，用户回答前不把该选择当作已定。提问给出用户无需回问即可判断的上下文：包含经工具、子代理或 Review 获知而尚未告诉用户的信息，省略本次会话已告知且未变化的内容，用户要求时除外。直接推进或不要提问的请求不提供此类决定；无法取得时报告阻碍，不猜测。
2. 可推导默认值：能从用户已表达的内容（含最初请求）、已确认约束或常见做法明确得出。Agent 自行决定，并在推导出后的下一次回复中连同推导依据呈现；可多条一并呈现，存在下一个用户裁决问题时与其一起呈现，不为此单独停下等待，也不留到 Design Summary 统一说明。用户回复时未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。用户已表达的偏好与要求不再重复询问；已确认意图能确定答案时，不请用户修正 Agent 自身的错误。呈现不替代第 1 类所需的确认。
3. 事实：项目证据或实验能得出。先查证或实验，仍无法确定时才询问用户。

common SHALL 规定：预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），先写入文件，再只读取所需部分（如失败项、汇总统计或相关片段）。该规则适用于所有阶段及加载 common 的 Reviewer、Optimizer；Experimenter 不加载 common，由其角色内容直接规定同一规则。

common 的按需指导表 SHALL 登记：设计、实现或验证依赖外部系统的行为时，读取项目根 `.xirang/references/implementation/external-systems.md`。该入口只在 common 登记，各阶段与读取 common 的内部 Agent 经此取得；阶段 skill 与 Apply 实施指导不另设触发句。

#### 配置与模型读取

common SHALL 直接包含配置使用规则和 `xirang config project --select context --json` 入口；加载后读取项目背景，同项目当前内容未变可复用，自行修改、换项目或上下文丢失后重读。不重解 raw YAML；proseLanguage/context、canonical tokens、附加且匹配的 rules 和按需 Apply/Archive 配置依各自作用域生效。

用户请求修改配置时 SHALL 按需加载项目根 `.xirang/references/configuration/edit.md`，取得授权范围、长期/本次、字段选择、内容保留、重读校验与简短报告规则；此入口不授予只读角色写权限。

模型导航 SHALL 按有限 search 候选、outline 整体层级、impact 局部影响和显式 identities 的 query/query --contract 展开。读取仅涵盖当前决策需要的对象，完整 Declaration/Contract 不摘要、不截断、不从名字或代码猜测。不批量 query 全部 impact 结果；snapshot 保留给必要全局诊断，默认 onboarding 不使用它。整体理解丢失时先恢复 outline，具体语义缺失时查询其 identity。

Agent 阅读优先请求范围完整且紧凑的文本，程序需精确字段时使用 JSON，不假定两者信息等价。扩大读取前说明具体问题，代码/测试先定位拥有行为的符号或用例，再读必要范围。并发只用于独立小查询，不输出过量原始嵌套 JSON。

#### 分解与阶段工作

Build/Explore/Propose/Snack 仅在形成或重组 hierarchy 时，按 `config project --read decomposition` 的输出取得有效方法；普通 Contract-only 工作不加载它。框架父子精化、同级 MECE、广度优先和用户授权纪律由 semantic-authoring 承载，项目方法决定具体分解维度；不要求每层机械等待确认。

创建或修改项目方法时，common SHALL 路由到 decomposition-authoring 指导；方法是项目维护的独立 Markdown，通过 decomposition 选择。日常使用方法不预加载编写指南，不修改受管默认文件替代自定义方法。

Build SHALL 确定探索范围与权威依据，编写 build.md 和四分区 Candidate，使用 candidate validate 并经用户确认提升；不依赖内部 Agent 可用性。Apply 按目标模型、任务与当前代码实施；Propose/Apply 的 tasks 以 Goals、Contract、Verify 对齐，具体测试工作由 Apply 决定。适用工作身份按需读取测试质量和语义写作指导，复用有效内容。

Snack SHALL 明确适用于已发生代码变化，可接收显式 Change 名或检测活动 Change。证据包括 conversation context、working-tree、staged、HEAD 及用户指定 commit/range；对照模型识别影响和 Contract 覆盖，按缺失、陈旧、不一致或已一致状态有条件地调和 proposal、design、Semantic Delta，不生成 tasks.md，已一致内容不重写。描述与正文均须表达此边界。

#### 生成与验证

skill 的 name、description、license、compatibility、metadata SHALL 写为合法 YAML 字符串，解析后保持模板值。源模板、工具投影与行为验证一致；不以自然语言全文、标题顺序或字节快照代替关键协议、门禁和禁止操作的验证。

上下文优化 SHALL 先取消无必要调用和读取，再删无用回执与重复内容，再缩小范围，最后选择紧凑表示。相同任务目的和场景比较 stdout/stderr、文件读取及累计开销，未运行 tokenizer 不报告 token 节省；不把同量内容从 CLI 搬到文件当收益。行为比较控制模型和设置，覆盖重复及不同场景，检查产物、加载、暂停、返工、耗时与可得 token；必要语义或确认缺失属于回归。

#### 阶段指导加载

stageRules SHALL 为独立于 context 和 rules 的名称到字符串数组映射，支持 explore、propose、apply、archive、build、snack 六个用户阶段键，以及 reviewer、optimizer、experimenter 三个内部角色键。每个阶段仅加载 stageRules.<当前阶段>，每个内部角色仅加载 stageRules.<自身角色>，作为内置指导之外的附加要求；缺失或空数组不增加义务。离开阶段后不将其作为后续阶段规则执行，不声称清除会话记忆；规则本身不自动成为 Semantic Model 或设计制品，期间用户确认的设计决定正常交接。内部角色不继承 stageRules.apply 或其他阶段规则，也不依赖协调者转交自身规则。

每个阶段入口 SHALL 在选定阶段后通过 config project --select stageRules.<阶段> --json 获取有效数据，common 统一解释作用域；直接入口与 common 路由均遵守。仅因补齐 common 不重新选阶段，也不批量预读其他阶段规则。跨阶段切换重新选择当前阶段数据；同阶段、同项目且内容仍可用未变时复用，查询失败报告，不伪称已加载。

