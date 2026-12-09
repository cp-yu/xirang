---
entity: element-declaration
identity: references-home
kind: capability-specification
parent: agent-workbench-projection
title: 共享 Reference 交付
definition: 共享 Reference 交付是息壤完整专项指导的项目级交付契约。它按 Agent 正在做的事分组组织唯一内容来源，承载语义写作与质量协作等独立指导，维护项目根引用、文件唯一性、工具中立、按需加载和用户模板路由；公共基础与阶段流程由 skills 承担，物理同步由工作面整体执行。
---

## Specification

### Section: Scope and Non-goals

共享 Reference 交付 SHALL 在项目级提供工具中立、按主题唯一维护的完整专项指导，并支持按需读取和用户模板路由。公共基础与阶段流程由 skills 承担，实际角色执行由 Agent 承担。

### Section: Business Logic

四分区差量的 Definition、Guidance、Template SHALL 从 semantic-delta 制品的写作指导源文件投影到项目根 `.xirang/references/artifacts/semantic-delta.md`，文件名与工作面入口一致，Windows、macOS、Linux 上均可按项目根定位。

内置 reference SHALL 唯一物化于项目根 `.xirang/references/<组>/<名>.md`，源文件为安装包内 `guidance/references/<组>/<名>.md`，两者一一对应；各工具 skill 目录不保存副本。子目录本身表明由 Xirang 管理，文件名不带 `xirang-` 前缀；名称与所在组及职责一致，而不是沿用旧文件名。reference 按 Agent 当下正在做的事组织：阶段专属内容按阶段分组，跨阶段内容按动作分组，共 52 份：

| 组 | reference |
|---|---|
| `artifacts/` | proposal、semantic-delta、design、tasks |
| `model/` | context、authoring、business-specification、decomposition、decomposition-authoring |
| `records/` | use、write、compile、coverage |
| `explore/` | summary |
| `propose/` | drafting、closing |
| `build/` | authoring、review、promotion |
| `snack/` | reconcile |
| `apply/` | isolation-branch、isolation-worktree、isolation-current-branch、design-revision、partial-review、implementation、repeated-failure、output |
| `quality/` | review、review-findings、correction-review、reach、open-ended-reach、optimization、optimization-failure、wording-clarification、seal、cli、recovery |
| `testing/` | test-quality |
| `debugging/` | diagnosis |
| `implementation/` | coding、code-retirement、external-systems |
| `experiments/` | routing |
| `archive/` | abandon、git-handoff、commit-boundary、commit-archive、commit-merge-summary |
| `configuration/` | use、edit |

生成入口标明 project-root file，以项目根解析路径；skill、内部 Agent 制品、reference 与共享片段中的引用使用 POSIX 记法的 `.xirang/references/<组>/<名>.md`，物理定位经 Node.js path API 完成，Windows、macOS、Linux 上交付相同的子目录结构。内容与规范生成源一致，同一完整规则只在一个位置维护。

同步 SHALL 逐文件覆盖清单内的受管文件，按需创建组子目录，不做目录级删除；清理只作用于显式登记及受管依据可确认的对象，不按名称模式猜测所有权。用户修改的受管文件按源模板重新交付，自定义方法和模板使用独立文件，留在 `.xirang/references/` 顶层或用户自选位置。

此前平铺交付的 31 个 `.xirang/references/xirang-*.md` 文件名 SHALL 作为显式清理清单登记在同步器中。update 时，清单内文件仅在带有 Xirang 托管标记或内容与已登记的已知版本一致时删除；清单外文件、不满足受管依据的同名文件以及 `.xirang/references/` 顶层的用户文件一律保留。

完整专项指导 SHALL 覆盖模型导航、语义写作及业务规格、结构分解及方法编写、证据与测试质量、外部系统、配置修改、Design Record、Quality 与恢复。Design Record 指导 SHALL 按动作分为四份：`records/use.md` 承载使用记录（读取、面向用户呈现、记录决定与 Summary 门禁），开始使用记录时以及 Propose、Build 进入时读取；`records/write.md` 承载写入记录（确认即记录、条目写入标准、写入协议），需要写入或修订记录时读取；`records/compile.md` 承载编译记录（Change 记录选择与绑定、写作规则），选择、绑定记录或把记录编入 Change 或 Candidate 时读取；`records/coverage.md` 承载覆盖门禁，在收尾的覆盖检查时读取。Explore 不读取编译与覆盖指导。把记录复制为 Candidate `record-source.md` 的规则仅 Build 使用，由 `build/review.md` 承载。共享语义写作指导规定当前状态、Declaration/Contract 边界、Section/Acceptance Case 与源意图忠实性；质量协作指导引用证据与测试质量指导，规定 Review 证据判定、角色委派、意见、Seal 与恢复。common 承载配置使用核心（context 读取与 stageRules 作用域）；写制品才需要的配置规则由 `configuration/use.md` 承载，主 Agent 编写或修订受工作流管理的文档前读取；用户修改请求按需读取 `configuration/edit.md`。

`testing/test-quality.md` SHALL 以 Evidence and Test Quality Guidance 为标题，作为证据与测试质量的唯一出处：承载什么算可信证据（对情况结果的观察，该情况失守时会显示出来）、默认以一次性检查验证而只在回归保护值得持续维护时新增持久测试，以及新增或修改持久测试时的品质原则与维护规则。其他 skill、内部 Agent 制品、reference 与共享片段引用它，不重复描述；路径不变，现有入口无需改动。

`quality/correction-review.md` SHALL 承载 full-change Review 失败后修正的复审指导，在 full-change Review 失败后、复审修正前读取：续用给出失败意见的 Reviewer（每个失败维度一个）做针对修正的 incremental Review，按 description 字段指出所处理的 findings 及其所在 commit；独立重读差异和判断结果由 Reviewer 协议承担；incremental Review 通过后由新的 Reviewer 做 full-change Review，不续用先前 Reviewer；该 full-change Review 再次失败时重复该流程。

`implementation/external-systems.md` SHALL 承载设计、实现或验证依赖项目控制之外系统（网站、第三方 API、浏览器或设备）的行为时的指导，由 Explore、Propose、Apply 与 Reviewer 共用。其唯一加载入口是 common 公共基础按需入口中的一行（Trigger：Design, implement or verify behavior that depends on an external system），各阶段 skill 与 `apply/implementation.md` 不另设触发；它与 common 的其他公共参考一同交付，不依赖是否安装某个阶段。内容包括：

- 设计前摸清事实：确认依赖该系统的设计前，在真实环境实际走完整流程，记录页面或状态、跳转、实现要依赖的结构与网络请求；把 DOM、响应等真实样本保存在 Git 之外，并在设计记录或 Design Summary 中写明路径；未能观察到的状态列为明确未知项，写明 Apply 的处理方式：真实遇到时再采集，或保守地转交用户。
- 夹具：夹具只验证给定已观察外部状态时项目自己控制的决定；由已采集的真实样本构造并在提交前脱敏，不凭猜测构造；不为无人观察到的外部行为（如设想的时序）构造夹具，按 open-ended coverage 设界。
- 真实环境证据：关键路径保证依赖外部系统时，在真实环境验证，夹具结果不能替代；证据绑定其取得时的 commit 并存放在 Git 之外，因为真实日志可能含账号数据。只有需要用户本人身份、凭证或亲自在场的步骤才请用户配合，并一次提出，其余检查由 Agent 自行运行；取不到证据时报告证据缺口，不以夹具代替。

`implementation/coding.md` SHALL 承载 Apply、Reviewer 与 Optimizer 共用的编码规则，在实现、审查或优化代码前读取：保证检查（从契约出发的行为检查标准）与代码设计（优先删除、标准库、平台原生能力、已安装依赖与直接表达；职责与控制流清晰、改动易局部化；各部分内聚，部分之间的必要依赖经显式、最小的共享机制，而非重复实现或分散修改同一代码；不强行拆开相互依赖的部分；只为当前实现的具体收益增加结构）。可测性、mock 边界与测试拆分只由 `testing/test-quality.md` 承载，不在此重复。

`quality/open-ended-reach.md` SHALL 承载开放式保证边界的判据，由 Propose 与 `implementation/coding.md` 的保证检查引用，各自只追加本处的处理动作；它不放入可被项目 reach 配置整份替换的 `quality/reach.md`。

`experiments/routing.md` SHALL 承载主 Agent 的实验路由：需要用户实时参与的实验由主 Agent 亲自执行，输出无论大小写入文件、只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 与 Apply 在需要实验时读取。

`configuration/use.md` SHALL 承载写制品时的配置规则：proseLanguage 作用于新写或改写的自然语言并保留 canonical tokens、业务规格四个固定英文标题与 MODIFIED Section 的原标题；rules[artifactId] 只作用于匹配制品，作为内置 Definition、Guidance、Template 之外的附加要求；配置与指导不写入制品，除非它们独立描述目标的预期语义；以 `--artifact <id>` 先限定规则再选择字段，复用已知的全局 context。

默认结构分解指导 SHALL 交付为 `.xirang/references/model/decomposition.md`，可通过默认 decomposition 值解析读取，按领域概念、能力或用户目标形成任意深度结构，区分有语义边界的 Perspective 与仅呈现的 View，使用类型化 Relationships 表达跨视角联系，在 Kind 不足时扩展元模型；不限制 C4 或固定层数。用户显式项目方法优先，框架身份、父子精化、MECE、广度优先与确认纪律由共享语义写作/工作流承担。本项目方法保留 semantic-objects/realization 及 realization-process/collaboration-structure 维度，项目专属划分不成为所有项目默认要求。

默认保证边界指导 SHALL 交付为 `.xirang/references/quality/reach.md`，是未配置 reach 时使用的公共参考，`--tools none` 时同样交付。它只规定保证覆盖哪些情况，不承载审查协议：覆盖用户与受支持环境能现实产生的情况，深度与失败后果相称；现实指用户或受支持环境在无意破坏程序时可预期产生；考虑保证依赖的每个受支持入口、输入来源与环境。四层依次为：主场景（每种预期用法、每个受支持入口、代表性合法输入）；常规变化（用户或输入来源可预期产生的空、边界与非法输入，用户可预期的重复或重排操作，各得正确结果或清楚错误）；常规失败（受支持环境常见的文件缺失或不可读、写入失败、网络错误、中断或部分完成，各留下正确或可恢复状态及清楚错误）；高后果（失败会丢失或损坏用户数据、泄露机密或破坏无关工作时，也覆盖上述情况中较少见但仍现实的变化）。项目通过 reach 指定自己的文件时整份替换默认文件。

指导 SHALL 按实际工作需要读取，当前有效可用时复用，换项目、正文丢失或指导变化时重读；common 不预加载全部 references。业务规格写作前加载完整标准，Apply 仅消费 Contract 时不额外加载 4+N 编写规则。

Git 提交模板 SHALL 支持 git.commitMessage.boundary/archive/merge 的用户路径覆盖，路径为项目根相对 POSIX 字符串。已配置时读取用户文件，否则分别读取 `archive/commit-boundary.md`、`archive/commit-archive.md`、`archive/commit-merge-summary.md`；Agent 生成相应提交前读取对应模板，不在主 skill 内联完整格式，不以 archive CLI 的推荐文字替代读取。boundary 模板说明 subject、Why、Changes、Implementation footer 及信息来源；archive 模板说明 subject/Why/Changes；merge 模板说明 merge/squash 汇总格式。Windows、macOS、Linux 的物理定位使用平台路径解析，声明路径保持 POSIX 记法。

调试与代码退役 SHALL 分别按实际任务提供指导，不是连续的必经步骤。两份 reference 由 Apply 和 Reviewer 共用，入口只说明何时读取；常规新功能开发、预期的红灯及常规审查不预读。新功能开发中若出现需要调查的意外故障，转为按需读取调试指导。

`debugging/diagnosis.md` SHALL 指导诊断者检查完整错误、失败输入和相关输出，在编辑前选择能区分候选原因的检查；沿错误数据追到首次违反契约的职责。拟在报错调用方加 guard、fallback 或特例时，先核对它是否负责容错；调用方有容错职责可在本地修，上游违约就修上游。单个调用方测试变绿不证明修对位置。偶发故障一次重跑通过只说明本次未复现；尽量保留失败输入、环境或事件时序，证据不足则说明缺口，不规定重试次数。

`implementation/code-retirement.md` SHALL 以 Expected Semantic Model 为依据按职责而非整个文件判断去留。目标明确移除的承诺，其专用实现、入口和 fallback 随本次 Change 移除；不以迁移未完、未来退出条件或假想消费者保留旧行为。仍承担其他有效承诺的部分保留。内部旧路径无剩余职责且调用证据支持时可在范围内移除。已发布接口在仓库中无调用方，不证明外部无人依赖；当前 Change 已明确授权相应的不兼容变更则按授权执行，无须重复询问，否则先说明影响，由用户决定。读取条件为现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么。旧要求可能仍在 diff 未显示的位置被陈述：选择新旧要求会导致不同动作的场景，对按旧要求行事或按新要求行事的每个角色或组件，沿其实际入口追踪到它最终加载或运行的全部内容，对齐仍给出旧指令的位置，并验证该场景，而不只验证新路径。核查结论须以决定该场景结果的实际加载或运行内容为依据，未查到的部分作为证据缺口报告。

移除功能承诺不授权迁移、覆盖或删除已有用户数据。Change 已明确约定数据处置的对象、范围与结果时按约定实现，无须重复询问；未约定就保持数据不动，只有因此无法实现目标时才提出缺口请用户裁决。

### Section: Edge Cases and Exception Handling

写入前 SHALL 校验全部 reference 文件名全局唯一及内容工具中立。文件名冲突须报告文件与来源且不写入；包含需专门转换的工具语法时报告 reference 与匹配内容，不写入该 reference。未登记用户文件保持原样，受管前缀本身不证明可删除。

非法 Git 模板路径（绝对路径、.. 上溯、反斜杠或非字符串）SHALL 告警并省略覆盖，回退内置模板；合法路径在实际读取时不可用则报告读取问题，不假称指导已取得。配置选中的结构分解指导不可读时停止结构工作，不替换方法。

### Section: Key Acceptance Cases

以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

#### Acceptance Case: 唯一物理位置

不同工具生成的 skill 都用项目根标记指向 .xirang/references，同一指南只有一个项目级文件，skill 目录没有 references 副本。

#### Acceptance Case: 保护用户内容

存在自定义方法及用户模板：update 后原样保留；被编辑的受管 reference 按模板刷新，显式 decomposition 配置不被替换。

#### Acceptance Case: 默认和用户分解方法

默认方法文件可读并支持任意深度语义精化；配置其他合法方法路径时入口读取该路径，不用默认内容覆盖。

#### Acceptance Case: 配置修改按需入口

普通 context 读取直接遵循 common；用户要求修改配置时，common 指向可读 edit reference，包含授权、范围、字段选择、保留内容、重读校验与报告协议。

#### Acceptance Case: 文件名与工具中立校验

两个模板声明同名 reference 时，生成报告冲突且不写入；reference 含未转换工具语法时定位该文件并拒绝写入。

#### Acceptance Case: 用户提交模板路由

git.commitMessage.archive: .xirang/references/my-boundary.md 指向合法用户文件时，归档制品提交前读取该文件，不读内置 archive 模板；未配置时读取对应内置文件。

#### Acceptance Case: 跨平台与非法路径

Windows/POSIX 均能按项目根定位同一 reference；commitMessage 为绝对路径或含 .. 时省略覆盖并用内置路由，不影响其他合法配置。

#### Acceptance Case: Design Record 指导按用途载入

Explore 讨论设计时读取 `records/use.md`，记录用户确认时另读 `records/write.md`，不取得写作规则、覆盖门禁或绑定规则。Propose 进入时只读 `records/use.md`；发现 Change-context 记录需要选择、绑定或编译时读 `records/compile.md`；收尾覆盖检查时读 `records/coverage.md`。Build 进入时读 `records/use.md`，编译记录前读 `records/compile.md`，校验与审阅阶段读 `records/coverage.md`，复制 `record-source.md` 的规则只出现在 `build/review.md`。

#### Acceptance Case: 按组子目录交付

至少配置一种 Agent 工具时，setup 或 update 交付全部 52 份分组 reference（含 `.xirang/references/debugging/diagnosis.md`、`.xirang/references/implementation/code-retirement.md`、`.xirang/references/implementation/external-systems.md`、`.xirang/references/quality/correction-review.md`、`.xirang/references/apply/implementation.md`、`.xirang/references/apply/repeated-failure.md`、`.xirang/references/implementation/coding.md`、`.xirang/references/quality/open-ended-reach.md`、`.xirang/references/experiments/routing.md` 与 `.xirang/references/configuration/use.md`）。Propose 起草阶段的指导位于 `.xirang/references/propose/drafting.md`，四分区差量写作指导位于 `.xirang/references/artifacts/semantic-delta.md`；`.xirang/references/` 顶层不再生成 `xirang-*.md` 受管文件。Windows 与 POSIX 上得到相同的组目录与文件名，生成正文中的引用均为 POSIX 记法。

`xirang setup --tools none` 只交付 18 份公共参考（含默认结构分解指导、默认保证边界指导 `.xirang/references/quality/reach.md`、`.xirang/references/implementation/external-systems.md` 与 `.xirang/references/configuration/use.md`），不交付 Propose 等阶段专属参考（如 `quality/correction-review.md`），不安装任何工具 skill。无工具工作区的 update 不扩展交付范围。

#### Acceptance Case: 旧平铺文件清理

已有项目含带托管标记的 `.xirang/references/xirang-artifact-tasks.md`、无托管标记但内容与已登记已知版本一致的 `.xirang/references/xirang-model-context.md`、用户已修改且无托管标记的 `.xirang/references/xirang-test-quality.md`，以及用户文件 `.xirang/references/c4.md`：update 删除前两个，保留后两个。

#### Acceptance Case: 空路径的责任取决于契约

两例均为调用方收到空路径：生产方承诺永不返回空值时应修生产方；空值合法且调用方负责处理时应修调用方。各自用实际路径验证原故障与应保持的相邻行为，不能以复述根因或一律修改上游替代。

#### Acceptance Case: 意外故障与偶发绿灯

新功能预期的红灯不导致加载诊断 reference；随后发生独立的意外失败则读取。同一偶发故障重跑成功但没有修复证据时报告本次未复现，不报告问题已修复。

在先退役、后来出现独立意外故障的场景，Apply 对照现状与目标后只读取退役指引；计划内红灯不触发诊断，观察到意外故障后才读取诊断。当前条件不满足却读取（包括提前读取），或条件满足而漏读，均不通过。

#### Acceptance Case: 同一解析器仍承担有效职责

旧解析器不再负责新格式、但目标仍承诺读取用户已有的旧格式文件：只移除重复的新格式解析逻辑，保留旧格式读取能力。

#### Acceptance Case: 取消 v1 支持而不处置已有文件

目标明确取消打开 v1 项目、未授权处置已有数据：删除专用 v1 读取器及 fallback，用户磁盘上的 `.v1` 文件保持原样。若受审提交仍能经旧 fallback 打开 v1，且升级时误删 `.v1` 文件，Reviewer 分别就残留路径和未授权删除报告提交证据；不代为修复。

#### Acceptance Case: 已发布接口在仓库内没有调用方

已发布接口没有仓库内调用者，Change 又未授权破坏兼容：说明影响交用户决定，不据此删除；已有明确的不兼容变更授权则按授权范围执行，不重新请求同一授权。

#### Acceptance Case: 外部系统指导按需载入

设计依赖第三方网站登录流程时，Explore 经 common 公共基础的按需入口读取 `.xirang/references/implementation/external-systems.md`；Apply 实现与 Reviewer 判断该依赖时同样经公共基础读取，`explore.md` 与 `apply/implementation.md` 中没有另设的触发句。只修改本地解析逻辑、不依赖外部系统的 Change 不读取该 reference。

#### Acceptance Case: 外部系统事实与证据

依赖网页登录的关键路径保证：设计前实际走完登录流程，DOM 与响应样本保存在 Git 之外并在 Design Summary 写明路径；未观察到的手机验证页列为未知项，并写明 Apply 真实遇到时再采集或转交用户。夹具由已采集样本脱敏后构造，只验证给定页面状态下项目作出的决定。夹具全部通过而真实站点尚未跑通时，报告证据缺口而不以夹具结果代替；只有需要用户本人在场的验证步骤一次请用户配合，其余检查由 Agent 自行运行。

#### Acceptance Case: 收归后起草入口仍加载旧指导

决策分级收归 common 后，Propose 入口已引用共享分级，但起草 `design.md` 时经 `propose/drafting.md` 加载的 `artifacts/design.md` 仍要求“重大架构权衡先询问用户”。Apply 从 Propose 的实际入口追到该制品指导，在首次送审前发现并对齐。对齐后，用户已确认“持久化后才回报成功”、项目证据表明异步确认不满足该约束时，Propose 直接记录同步确认的选择及依据；真正未决的取舍才交给用户。
