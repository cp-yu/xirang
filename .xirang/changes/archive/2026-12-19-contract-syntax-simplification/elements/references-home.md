---
entity: element-declaration
identity: references-home
kind: capability-specification
parent: agent-workbench-projection
title: 共享 Reference 交付
definition: 共享 Reference 交付是息壤完整专项指导的项目级交付契约。它按 Agent 正在做的事分组组织唯一内容来源，承载语义写作与质量协作等独立指导，维护项目根引用、文件唯一性、工具中立、按需加载和用户模板路由；公共基础与阶段流程由 skills 承担，物理同步由工作面整体执行。
---

## MODIFIED Sections

### Section: Business Logic

四分区差量的 Definition、Guidance、Template SHALL 从 semantic-delta 制品的写作指导源文件投影到项目根 `.xirang/references/artifacts/semantic-delta.md`，文件名与工作面入口一致，Windows、macOS、Linux 上均可按项目根定位。

内置 reference SHALL 唯一物化于项目根 `.xirang/references/<组>/<名>.md`，源文件为安装包内 `guidance/references/<组>/<名>.md`，两者一一对应；各工具 skill 目录不保存副本。内置文件按组放在对应子目录，目录名不证明其中每个文件都归 Xirang 管理，文件名不带 `xirang-` 前缀；名称与所在组及职责一致，而不是沿用旧文件名。reference 按 Agent 当下正在做的事组织：阶段专属内容按阶段分组，跨阶段内容按动作分组，共 38 份：

| 组 | reference |
|---|---|
| `artifacts/` | proposal、semantic-delta、design、tasks |
| `model/` | context、expected、authoring、business-specification、decomposition、decomposition-authoring |
| `records/` | use、write、compile |
| `explore/` | summary、return |
| `propose/` | drafting、closing、revision |
| `build/` | authoring、review、promotion |
| `snack/` | reconcile |
| `apply/` | implementation、output |
| `quality/` | review、review-findings、review-after-corrections、review-after-optimization、optimization、cli |
| `debugging/` | diagnosis |
| `implementation/` | coding、code-retirement |
| `experiments/` | routing |
| `archive/` | abandon |
| `configuration/` | use、edit |
| `cli/` | use |

生成入口标明 project-root file，以项目根解析路径；skill、内部 Agent 制品、reference 与共享片段中的引用使用 POSIX 记法的 `.xirang/references/<组>/<名>.md`，物理定位经 Node.js path API 完成，Windows、macOS、Linux 上交付相同的子目录结构。内容与规范生成源一致，同一完整规则只在一个位置维护。

同步 SHALL 逐文件覆盖清单内的受管文件，按需创建组子目录，不做目录级删除；清理只作用于显式登记及受管依据可确认的对象，不按名称模式猜测所有权。用户修改的受管文件按源模板重新交付，自定义方法和模板使用独立文件，留在 `.xirang/references/` 顶层或用户自选位置。

此前平铺交付的 31 个 `.xirang/references/xirang-*.md` 文件名 SHALL 作为显式清理清单登记在同步器中。update 时，清单内文件仅在带有 Xirang 托管标记或内容与已登记的已知版本一致时删除；清单外文件、不满足受管依据的同名文件以及 `.xirang/references/` 顶层的用户文件一律保留。

完整专项指导 SHALL 覆盖模型导航、语义写作及业务规格、结构分解及方法编写、证据与测试质量、配置修改、Decision Recording、Quality 与恢复。Decision Recording 指导 SHALL 按动作分为三份：`records/use.md` 承载使用记录（读取、面向用户呈现、记录决定与 Summary 门禁），开始使用记录时以及 Propose、Build 进入时读取；`records/write.md` 承载写入记录（确认即记录、条目写入标准、写入协议），需要写入或修订记录时读取；`records/compile.md` 承载编译记录（Change 记录选择与绑定、写作规则），选择、绑定记录或把记录编入 Change 或 Candidate 时读取。Explore 不读取编译指导。把记录原名复制到 Candidate 的 `records/` 的规则仅 Build 使用，由 `build/review.md` 承载。共享语义写作指导规定当前状态、Declaration/Contract 边界、Section、示例与源意图忠实性；质量协作指导衔接独立取证、委派、评价处置、复审、优化和交付，恢复入口在 Apply。common 承载配置使用核心（context 读取与 hook 作用范围）；写制品才需要的配置规则由 `configuration/use.md` 承载，主 Agent 编写或修订受工作流管理的文档前读取；用户修改请求按需读取 `configuration/edit.md`。

`apply/implementation.md` 提供实施、修正、验证与提前局部 Review 的判断依据。`quality/review.md` 承载各类 Review 的委派和委派前自查。`quality/review-findings.md` 承载整轮调查、同因问题处理、复发、修正及复审安排。`quality/optimization.md` 承载优化委派、结果处置和后续判断。中断的优化委派由 Apply 的 Resume 指导接续。`apply/output.md` 承载实施完成判断、完成指导、报告与交接。`quality/cli.md` 投影命令与委派输入格式。各入口按决策需要获取指导，委派步骤不重复各类审查的进入条件。

`model/expected.md` SHALL 统一承载目标语义读取协议：以 `xirang expected <change>` 列出改动对象，按 identity 读取当前问题需要的目标内容，仅需完整改动目标时用 `--all`。协议由使用方触发，与通用模型导航分开交付。

`implementation/coding.md` SHALL 是 Apply、Reviewer 与 Optimizer 共享的 [实施与证据判断指导](element:agent-prompt-guidance) 的唯一交付来源，承载 Verification and Validation（含可信证据与测试质量）和 Code design（含可测试性）。按实施或评价成果及其证据的需要读取。代码设计优先删除、标准库、平台原生能力、已安装依赖和直接表达，保持职责与控制流清晰、改动易局部化、各部分内聚、依赖显式且最小，不强行拆开相互依赖的部分，只为当前实现的具体收益增加结构。

`experiments/routing.md` SHALL 承载主 Agent 的实验路由：需要用户实时参与的实验由主 Agent 亲自执行，输出无论大小写入文件、只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 与 Apply 在需要实验时读取。

`configuration/use.md` SHALL 承载写制品时的配置规则：proseLanguage 作用于新写或改写的自然语言并保留 canonical tokens、`Key Examples` 与 MODIFIED Section 的原标题；配置与指导不写入制品，除非它们独立描述目标的预期语义；复用已知的全局 context。制品 `.before` 内容由 `artifacts/<id>.md` 中的读取指令取得。

默认结构分解指导 SHALL 交付为 `.xirang/references/model/decomposition.md`，可通过默认 decomposition 值解析读取，按领域概念、能力或用户目标按项目需要逐层精化结构，区分有语义边界的 Perspective 与仅呈现的 View，使用类型化 Relationships 表达跨视角联系，在 Kind 不足时扩展元模型；不限制 C4 或固定层数。用户显式项目方法优先，框架身份、父子精化、同层单一维度、按需精化与确认纪律由共享语义写作/工作流承担。本项目方法保留 semantic-objects/realization 及 realization-process/collaboration-structure 维度，项目专属划分不成为所有项目默认要求。

`quality/review-after-corrections.md` 与 `quality/review-after-optimization.md` SHALL 作为两份独立的公共默认文件交付，未安装工具时同样可用。各项可用项目指定的文件整份替代。两份默认指导的标题分别为 Review after Corrections 和 Review after Optimization，承载修正和保留优化的复审策略，不因一处定制改变另一处。

Windows、macOS 与 Linux 上，update SHALL 以项目根为基准，按平台路径规则逐项定位以下显式登记的相对名并清理受管旧指导：`testing/test-quality.md`、`quality/reassessment.md`、`quality/opt-reassessment.md`、`implementation/external-systems.md`、`apply/partial-review.md`、`apply/repeated-failure.md`、`quality/correction-review.md`、`quality/optimization-failure.md`、`quality/recovery.md`、`quality/reach.md`、`quality/open-ended-reach.md`、`quality/seal.md`、`quality/wording-clarification.md`。以受管标记或已登记版本内容核实所有权；未确认归属的同名文件、同目录的用户材料及自定义指导原样保留。

指导 SHALL 按实际工作需要读取，当前有效可用时复用，换项目、正文丢失或指导变化时重读；common 不预加载全部 references。探索或撰写目标项目的功能行为 Contract 前加载业务建模指导，单纯消费契约不触发该指导。

框架 SHALL NOT 交付提交说明模板。提交说明格式来自用户配置的 git.commitGuide；Git 隔离方法与归档后交付指导属于内置 Git 扩展，安装在 `.xirang/extensions/git/`，不属于 references。update 按受管依据删除此前交付的 `apply/isolation-*.md`、`archive/git-handoff.md` 与 `archive/commit-*.md`，保留用户文件。

调试与代码退役 SHALL 分别按实际任务提供指导，不是连续的必经步骤。两份 reference 由 Apply 和 Reviewer 共用，入口只说明何时读取；常规新功能开发、预期的红灯及常规审查不预读。新功能开发中若出现需要调查的意外故障，转为按需读取调试指导。

`debugging/diagnosis.md` SHALL 指导诊断者检查完整错误、失败输入和相关输出，在编辑前选择能区分候选原因的检查；沿错误数据追到首次违反契约的职责。拟在报错调用方加 guard、fallback 或特例时，先核对它是否负责容错；调用方有容错职责可在本地修，上游违约就修上游。单个调用方测试变绿不证明修对位置。偶发故障一次重跑通过只说明本次未复现；尽量保留失败输入、环境或事件时序，证据不足则说明缺口，不规定重试次数。

`implementation/code-retirement.md` SHALL 以 Change Plan 和 Expected Semantic Model 为依据按职责而非整个文件判断去留。目标明确移除的承诺，其专用实现、入口和 fallback 随本次 Change 移除；不以迁移未完、未来退出条件或假想消费者保留旧行为。仍承担其他有效承诺的部分保留。内部旧路径无剩余职责且调用证据支持时可在范围内移除。已发布接口在仓库中无调用方，不证明外部无人依赖；当前 Change 已明确授权相应的不兼容变更则按授权执行，无须重复询问，否则先说明影响，由用户决定。读取条件为现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么。旧要求可能仍在 diff 未显示的位置被陈述：选择新旧要求会导致不同动作的场景，对按旧要求行事或按新要求行事的每个角色或组件，沿其实际入口追踪到它最终加载或运行的全部内容，对齐仍给出旧指令的位置，并验证该场景，而不只验证新路径。核查结论须以决定该场景结果的实际加载或运行内容为依据，未查到的部分作为证据缺口报告。

移除功能承诺不授权迁移、覆盖或删除已有用户数据。Change 已明确约定数据处置的对象、范围与结果时按约定实现，无须重复询问；未约定就保持数据不动，只有因此无法实现目标时才提出缺口请用户裁决。

`explore/return.md` SHALL 只由 Propose 或 Apply 需要设计探索的触发处直接加载。`propose/revision.md` 定义已有 Change 的修订策略。新装和更新都须从实际入口可达，按显式文件清单同步和清理受管指导，保护非受管文件。

`cli/use.md` SHALL 集中说明 CLI 默认结果供直接阅读，程序处理时可考虑对支持的命令加 `--json`。由公共工作面提供按需入口，其他指导按各自任务给出具体调用，不重复维护完整规则。
