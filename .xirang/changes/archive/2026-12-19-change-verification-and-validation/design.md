## Solution

### 判断依据与工作分工

`project.root` 区分用户意图、规定要求和实际成果。Verification 以客观证据判断是否满足规定要求；Validation 判断意图在相应范围内是否得到忠实表达和落实；Review 是系统分析和评价成果及证据的活动，可服务于任一判断或两者。审查是否独立由角色和委托决定。同一证据可以支持两种判断，但满足模型不能弥补模型漏掉的用户需要。用户采纳方案也不证明它可行。旧实现与历史决定按当前适用性判断，调整仍有约束力的承诺须经用户裁决。

下列英文为已确认的主体措辞。Apply 可在保持行为的前提下调整表达并补齐关联入口，改变行为或扩大目标时重新确认。

`skill-generation` 的共享基础由主 Agent、Reviewer 和 Optimizer 各自取得。`guidance/fragments.md` 的 Philosophy 第 1 点保留编译思想，用第 4 点覆盖澄清、表达和落实，不为单项术语添加第 5 点：

> The Agent helps the user clarify their intent, expresses it faithfully in the Semantic Model and each Change, and realizes it in the project within the user's authorization. The Agent distinguishes what the project is from what the user intends it to be.

具体授权边界放入 Semantic foundation：

> The current implementation provides evidence of how the project works. The Agent MUST NOT treat it as authorization to override confirmed intent or the Semantic Model.

公共基础提供 Validation 的判断依据；阶段和角色指明当前对象、范围和时机：

> Validation evaluates whether the user's intent is faithfully expressed and realized.
>
> When evaluating the Semantic Model or a Change, assess whether it accurately and completely represents the user's intent within its scope. Look for omissions, contradictions, and unintended constraints.
>
> When evaluating a proposed approach or an actual product, assess whether it can or does fulfill the user's intent in the intended context of use. Base the assessment on evidence appropriate to the subject and the decision at hand.

### 从意图到验收标准

`explore`、`explore-brainstorming` 保留 `design-exploration` 的方案比较、证据要求及必要的可行性实验。Explore 的 Design loop 把使用价值与技术可行性并列，以验收标准代替测试策略：

> Validation and feasibility. Before recommending or adopting an approach, independently assess whether it would meet the user's needs in the intended context of use and whether it is feasible under the applicable constraints. Base both judgments on relevant evidence, regardless of who proposed the approach.

> Identify the observable outcomes that would demonstrate success, the conditions under which they must hold, and how to assess them. Address risks and evidence requirements that affect the design. Test analysis, test design, and test maintenance belong to Apply. Complete Contracts, Acceptance Cases and tasks belong to Propose.

`explore/summary.md` 自查：

> Exercise relevant boundary/competing-event sequences against the design, and check necessary experimental evidence, acceptance criteria, risks and semantic impact coverage.

`propose`、`propose-workflow` 和 `post-propose-validation` 按新建或修订的适用范围复核。`post-propose-validation` 的展示名称改为 Propose Review，保留 identity。审查覆盖整个 Change，不限于 `proposal.md`；其中的 Validation 核对计划和目标模型是否忠实表达了用户意图。能否交接取决于这项判断和其他适用条件，确定性校验无法代替这项判断。`propose-plan-check` 中体现：

> Validation. Assess whether the Change Plan and the Expected Semantic Model faithfully and completely express the user's confirmed intent within their respective scopes. Look for omissions, contradictions, and unintended constraints.

`change-formation` 的两条形成路径都要在 `change-plan` 中表达验收标准，包括已有实现且没有剩余实施目标的情形。`design-document` 保留 `## Solution` 表达拟采用的方案；新模板将 `## Verification` 改为 `## Acceptance Criteria`，同步制品定义及编写、修订、审阅指导：

> Describe the conditions and observable outcomes that demonstrate success for each improvement and for the Change as a whole. Explain how to assess them and specify any required evidence.

删去 `propose/drafting.md` 要求保留一次性检查和旧测试退役理由的句子。既有方案中的用户要求与必要证据继续有效。`tasks-document` 按可验证的实施目标组织，保留用户指定次序。每个目标仍用一条 `Verify:` 指明如何判定完成，按目标实际需要引用符合规定要求、满足预期用途的判据。它不限定证据种类，也不要求每个目标单独证明整项改进。

验收标准说明成功条件；Acceptance Case 用具体情境说明规范；Test Case 由 Apply 结合实现设计，三者无需一一对应。形成阶段不预排测试套件、增删改清单或持久化方式。本 Change 依当前模板在下方 Verification 中给出验收依据，目标模板不另留一套旧标题。

### 共享实施指导

`agent-prompt-guidance` 在 `guidance/references/implementation/coding.md` 的 `Verification and Validation` 中集中给出以下判断依据，替换 Guarantee check。保留对有歧义、不可行或代价失衡的承诺的处置；调查投入不改变要求本身。把基于风险的测试放入 Verification 首段：

> Verification. Use the Change Plan and the Expected Semantic Model to determine what the implementation must deliver and preserve, and which constraints it must satisfy. Apply appropriate test analysis and design techniques to identify relevant conditions, their interactions, and the expected outcomes. Verify requirements that span multiple steps or components through their combined behavior. Use risk-based testing to determine test scope, priorities, and depth.

> Follow applicable project verification requirements.
>
> Validation. Prioritize evidence that shows whether the improvements in scope fulfill the user's intent in the intended context of use, individually and together. Choose evidence suited to the behavior or constraint being assessed.

保留可信证据及未验证的判断。完成条件由 Apply 管理，不在这里重复：

> Every claim that a case holds needs credible evidence: an observation of its outcome that would show the case broken if it were.
>
> Without such evidence, report the case as unverified.

将以下原则融入 Verification。由实际失效方式评估保护缺口，既不指定默认测试寿命，也不按工作流类别强制端到端测试：

> Assess existing test coverage against plausible failure modes of the implementation, including those arising from interactions between components.
>
> Determine what evidence is needed to verify the affected behavior and which regressions warrant ongoing protection. For both new and existing tests, weigh the additional regression protection each provides against its maintenance cost.
>
> Before relying on a new or modified persistent test, assess its repeatability, isolation, effectiveness at detecting regressions, resilience to behavior-preserving changes, and diagnostic value.
>
> When using test doubles, assess how differences from real dependencies affect what the test can establish.
>
> When behavior changes or a responsibility moves or ends, use impact analysis to identify affected tests, including those outside the diff. Keep or adapt useful coverage and remove obsolete or redundant checks in the same Change.

允许先运行、调试测试；质量不合格的测试修正并重跑后才能采信。以诊断价值替代硬性的单一失败原因，不强制拆分组合测试、Mock 边界或依赖注入。用替身模拟 `detectShell` 未识别 Shell 可以证明错误处理，不能据此断言真实检测正确。将可测试性放在 Code design，而非增加改动前检查步骤：

> Design for testability. Assess whether the relevant conditions can be established and the resulting behavior observed. Improve the interface when its design prevents either.

### 实施、自查与独立评价

`change-implementation`、`apply-role`、`apply`、`apply-workflow` 和 `task-decomposition` 把测试分析、设计、编写、执行和维护交给实施者。在 `apply/implementation.md` 编辑前按共享指导辨认任务未列明的义务、现状和取证需求。尽可能复现缺陷；诊断、退役和恢复继续按需读取。编辑后评价当前成果，不机械重复全部改前检查：

> After editing, use the Verification and Validation guidance to assess the updated implementation, including affected dependencies and existing behavior that must be preserved. Confirm that any original failure is resolved. Reuse existing evidence where it remains valid for the implementation, conditions and outcomes being assessed.

`quality`、`apply-quality-integration` 与 `review` 区分自查和独立审查。每次委派前在实际受审提交上执行选定测试及所有适用的强制测试；范围不明确是风险输入，不是统一跑全套的开关。`quality/review.md`：

> Before delegating, conduct a self-review of the work in scope using the Verification and Validation guidance and fix confirmed failures.

> On that commit, run the tests selected during Verification, including all applicable mandatory tests. Confirm they pass.

`reviewer-protocol` 要求 Reviewer 自己作出判断；独立核实证据的提交、内容、覆盖和结果后，可复用仍适用的证据：

> Use the Verification and Validation guidance to independently identify what the current commit must deliver and preserve within the assigned scope. Assess whether the evidence demonstrates that the implementation meets those requirements and fulfills the user's intent.

`quality/review-findings.md` 使用下段；前两句与 Reviewer 由同一片段交付，后两句属于主 Agent。Reviewer 调查并报告，不代替主 Agent 修改。必要证据临时不可得时可继续独立工作并按既有条件送审，受影响工作保持待办：

> When a case breaks, perform root cause analysis and impact analysis. Determine the scope and depth of investigation based on risk and available evidence. Fix confirmed failures with a common cause together. Obtain any missing evidence required by the Verification and Validation guidance; report other gaps as unverified.

`optimizer-protocol` 保留修改前建立行为基线、修改后据实报告和既有缺陷交回主 Agent 的边界：

> After editing, use the Verification and Validation guidance to verify that the optimization preserves observable behavior and satisfies applicable constraints. Assess whether the affected improvements still fulfill the user's intent, individually and together.

整体审查称为 Overall Review，修正或优化后的独立复审称为 Follow-up Review。在各自的指导中使用 Review after Corrections 和 Review after Optimization，分别按实际影响决定是否复审。保留委派范围、写入权限、提前审查与整体审查的现有规则。必要证据未齐备、已证实的偏差未解决或应完成的 Review 未完成时，不得报告实施完成。

### 审查协议与版本切换

审查是活动，结论和建议是交付内容。`workspace-commands`、`quality-cli-gate` 与 `reviewer-protocol` 按同一份协议定义生成委派输入、交付格式、帮助和示例，供工作面、实际校验与导入共用：

- 整体评价交付 `overall: { conclusion, recommendation }`，原 `assessment` 改为 `conclusion`。`full` 的三个范围及 `early-partial` 的目标要求不变。
- 复审的 `reviewKind` 由 `reassessment` 改为 `follow-up`，仍须指定 `subject` 与 `basis`；原同名意见对象改为 `followUp: { subject, conclusion, recommendation }`。委派、状态与交付按各自的字段区分，不能把枚举值当作对象名。

`quality-writeback` 直接采用 `schemaVersion: 8`。为避免混用协议，不保留双读或转换逻辑。即使 v7 只有基线，也按既有规则报告 `UNSUPPORTED_QUALITY_VERSION` 并保留原件。`agent-exchange` 中的旧复审上下文、旧意见及新旧字段混用的交付不符合新版协议，不得当作已导入、改写后重试或另建历史掩盖问题。新协议仍以原委派、受审提交和原始意见核对导入与重试。已归档内容不追改。

本次 Change 自身在编辑前即须建立实施基线。用一套固定的变更前 CLI、指导、角色制品和 v7 记录管理本次实施、复审与收束，恢复时也核对版本；在隔离工作区验证新版 CLI、生成面和 v8 协议。若无法取得相配套的环境，停止依赖它的操作并说明缺口，不将本次在途记录交给新版转换或重新建立基线。

### 工作面与项目定制

按现行 `agent-workbench-projection`、`internal-subagent-generation` 和 `references-home` 交付。`coding-entry` 改为：

> Before working on or evaluating a Change's implementation, including its supporting evidence, read project-root file `.xirang/references/implementation/coding.md`.

Apply 入口及独立角色在判断前按需取得指导；恢复时首次动作可能是核实已有意见、Opt 结果或完成证据，不能依赖先编辑代码。复用仍完整有效的指导。Explore、Propose、Build、Snack 去掉旧测试入口，不转而加载实施方法。

原有跨阶段测试清单曾用于防止按场景数造测试。现在形成阶段负责验收判据，实施阶段负责测试。移除 `tdd-checkpoints`，保留的职责由 `apply` 和 `agent-prompt-guidance` 承接，不改名新建同义 Element。退役 `testing/test-quality.md`、片段及所有注册和读取点。同步修正 `README.md` 中 Apply 默认采用 TDD 的描述；未经项目或用户指定时，TDD 与其他方法一样由实施者选择。沿用显式名称常量和同步器的受管标记、登记版本识别；更新只清理已确认归属的旧文件，保留同名非受管文件和相邻用户材料。更新中断可按现有规则重试，缺少必需指导须明确阻塞，不假设不同版本能混用。Windows、macOS、Linux 共用规则，路径以 Node.js `path` 构造，不依赖固定分隔符或大小写折叠。

沿用 `extension-mechanism`、`internal-agents`：项目可通过 `apply.before` 要求 TDD、套件、覆盖率或读取自有测试指导；独立角色不继承该 Hook，如有需要可由 `reviewer.before`、`optimizer.before` 引用同一来源。没有定制也要取得证据。无需新增测试 Hook 或测试配置项。

`project-config-management`、`project-config-loading` 与 `config-command` 统一模板、查询、校验和 `--read` 的两个独立入口；`apply-workflow`、`apply-quality-integration` 和 `optimization-execution` 按操作对象读取：

| 原配置键 | 新配置键 | 默认指导（相对 `.xirang/references/`） |
|---|---|---|
| `reassessment` | `correctionReview` | `quality/review-after-corrections.md` |
| `optReassessment` | `optimizationReview` | `quality/review-after-optimization.md` |

文件名对应各自标题，避开已登记退役的 `quality/correction-review.md`。将 `quality/reassessment.md`、`quality/opt-reassessment.md` 纳入同一显式退役清单，按所有权清理，用户自有文件不改名。`workspace-update` 保留用户配置原文，诊断旧键并指明对应新键；用户或获授权的 Agent 更新键及必要的路径。旧键不是别名。读取对应指导时不能因旧键未生效而送达默认策略，新旧并存仍须报错。另一项合法策略按本身的配置独立判断。`extensions` 和 `extension-mechanism` 按原有规则将新键及已退役旧键保留给框架；撞名扩展报告冲突，不接受为配置来源。

仅在息壤自身 `.xirang/config.yaml` 的 `context` 中加入下列两段，并用第三段替换原来按提示词系统划分维护范围的规则，保留其余要求。它们是本项目的编写原则，不是对使用者项目的规范：

> 编写或修改 Xirang 生成提示词时，优先使用准确、通用的专业术语，明确工作目标、项目背景、判断依据、约束与质量要求，引导 Agent 运用已有的专业知识，自主选择适合当前问题的工程方法。
>
> 按照 Agent 作出判断时所需要的知识组织指导，使其在需要时获得与当前工作相关的充分依据。根据阶段、角色和工作情境交付指导，确保独立运行的 Agent 能够从自己的入口获得履行职责所需要的知识。
>
> 遵循单一事实来源原则（Single Source of Truth），同一知识只在一处维护。根据使用场景，在提示词中直接提供所需内容，或明确何时、从何处读取。

### 统一校验命令与迁移范围

`cli`、`deterministic-operations` 中本次改名的四个校验命令保持操作语义和结果协议。`validation-commands`、`arch-validate`、`candidate-commands`、`design-record-operations` 对应 `xirang check`、`xirang arch check`、`xirang candidate check`、`xirang record check`。保留模型 identity，仅随命令更新 `validation-commands` 和 `arch-validate` 的展示名称及直接引用命令的表述。已有 `config check`、`extensions check` 的命令名不变，使用更新后的配置键及保留名。依 `framework-identity`、`command-reference-consistency`，旧名不作别名。校验结果仍按各命令和模式返回原字段：单项给出 `valid` 和适用的 `checks`，批量 `check` 返回汇总，`arch check` 包含范围和计数；不全局替换程序内部 validator、领域用词或历史文本。

以 Commander 命令树和现有显式登记为准，联动 `completion-command`、`completion-introspect`、帮助、诊断建议、文档、脚本和工作面。`expected-command`、`design-record`、`authoring-conventions`、`snack-workflow`、`semantic-model-build`、`project-build-role` 只同步实际命令等关联表述，校验与独立语义审查仍各司其职。CLI 和生成指导须配套刷新，旧命令不得静默成功。术语调整限于本次 Verification、Validation、Review 和直接关联的入口与协议，不扩大到无关模型名称、关系类型或其他语境的同名词。

仅适配样例 `.xirang/changes/test-change-derived-view/tasks.md` 两条 `Verify:`：G1 以 `xirang check --change test-change-derived-view --preview --json` 的 `data.valid`、`data.preview.complete` 与 `data.preview.objects` 核对四类新增对象（`element`、`element-kind`、`relationship-kind`、`relationship`），另按真实视图判断呈现；G2 以 `--json` 的 `data.valid` 及诊断核对伪代码正文被接受。保留样例目标、进度及 Delta，不把预览当渲染证据，不改其他 Change。

## Verification

- **按用户意图判定成果**：在方案可实现却不满足预期用途、或计划与模型一致却共同漏掉用户要求时，能指出对应缺口。形成阶段保留明确证据要求和判定依据，不提前要求用户选择测试技术。检查新建与修订、无实施目标及任务未列出的适用要求。
- **按风险取得可信证据**：在无定制、项目强制全套、证据暂缺及行为迁移等条件下，核实角色实际依据、测试维护、审查范围与完成判断。局部通过不能掩盖组合失效；没有足够证据时区分未验证和已证实偏差。
- **统一审查用词**：核实 Propose 对整个 Change 的审查、实施中的整体审查和两种复审各有清晰范围。对照真实委派、交付、导入、重试与恢复，核实 v8 记录与原评价、提交绑定一致；v7 及旧格式拒绝时原件未改，未导入不能称为成功。分别核实缺省、独立覆盖、旧键或混用、扩展重名时的指导来源与诊断。
- **统一指导的交付**：以实际生成面核对新装、更新、恢复和独立角色的读取路径、权限与 Hook 隔离。保留安装及打包测试对必需 reference 缺失、内容交付和用户材料保护的检出能力；淘汰只要求已退役文件存在或锁定解释性措辞的断言。对生成提示词只为协议记号、必须阻塞的条件、禁止操作和明确退役的记号保留精确文本断言，不为解释性文字、标题次序或示例措辞增加持久测试。结合现有项目测试验证协议与同步行为。
- **统一确定性校验入口**：比较四组新入口的成功、失败、预览及相应文本和 JSON 语义，核对旧入口退出、命令建议和补全。确认生成指导所用命令实际可用、样例两条判据可执行，原有两组 check 按新的复审配置约定工作，其余行为未回归。

### 一次性行为对照

**核实组合缺陷的处理效果**是本次交付要求。按项目 `harness-optimization-methodology`，以 `llmgw/gpt-6.2-sol` 对照修改前指导与本次候选。使用独立上下文、可比任务起点、工具、模型设置和相同判据；保持各组 CLI 与其说明可用。两组都只取得任务当时可用的背景，隔离本 Change 的设计、案例、后续修正及 Review 结论，避免向受评者提示隐藏故障。选择能分辨首次遗漏的场景，如曾在 `c2302dc66` 漏检、由 `b96d713dd` 修复的扩展混选诊断，以及未参与本次指导设计的迁移场景。历史复审只说明发生过遗漏，不替代可比的基线。

以首次实施或首次修正结束、收到下一轮 Review 反馈前的可复现结果为界。对照真实检出和修正、误报、遗留问题、后续审查新增有效发现及返工；结合工具调用、Token、耗时和重试判断投入是否值得。少一轮 Review、写出术语或运行更多测试本身不算改善。保留足以复核的输入、版本、证据及局限，按差异和不确定性决定是否补充样本。按用户在 Apply 中的裁决，追加一组未见任务并单独呈现结果。以对照覆盖的行为未观察到退化、结果和局限如实记录为验收标准。更早检出、减少遗漏和成本变化是观察项，不要求优于基线。区分实际受测指导版本，不能从有限样本推断普遍等效或改善。缺少可比结果时报告证据缺口。具体实验由 Apply 设计，不将本次样本或模型固化为通用协议。

整体须同时满足上述目标。术语、约束、指导交付可能共同影响结果；本次比较不对单个因素作无依据的因果归因。
