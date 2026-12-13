---
entity: confirmed-design-record
change: status-required-corrections
semanticModelFingerprint: 737de90c05b82ca781c294780c86d0e8fd82c6feb0de4f0c0a3e51af627e7bc2
---
schemaVersion: 4
context: change
relatedIdentities:
  - status-command
  - apply
  - quality-writeback
  - workspace-commands
  - reviewer
  - tasks-document
  - task-decomposition
  - quality
  - review
  - apply-role
  - apply-quality-integration
  - optimization
  - optimizer
  - quality-cli-gate
  - design-record-operations
  - confirmed-design-record
  - validation-commands
  - project-config-loading
  - workspace-update
entries:
  - identity: visible-corrections
    nature: normative
    decision: accepted
    content: |
      xirang status 分别显示普通 Goals 和 Required Corrections 的任务进度。即使 3/3 个目标完成，若另有「- [ ] R1: 修复直接送审时遗漏的检查」，仍可看出有 1 个待处理修正。
  - identity: prior-review
    nature: informative
    decision: pending
    content: |
      讨论依据来自 rule-provenance-and-model-maintenance 归档的 .quality.json。代码修复通过针对性复审，完整复审发现 tasks.md 尚未同步勾选，之后补勾。此案可用于区分实际修复、清单记录与审查意见。
  - identity: reporting-boundary
    nature: normative
    decision: accepted
    content: |
      用户确认 xirang status 的顶层 state 同时考虑 Goals 和 Required Corrections，不新增状态。制品缺失或结构错误优先 blocked；制品合法但任一组仍有 [ ] 顶层任务时为 ready，表示仍需实施或核对，不表示允许送审。只有两组均已处理（[x] 或合法 [-]）且启用 Quality 查询时才按现有 Quality 规则决定状态。--no-quality 仍不读取 Quality，保留两组进度与非 Quality 诊断。status 只读，不修改复选框或历史意见；已有审查结论可通过 xirang quality status 查询。
      3/3 Goals 完成、修正项 0/1 时，即使已有通过的 Review 仍为 ready；修正项 1/1 后若尚未审查则 needs_review，已有有效 Seal 则 all_done。Goals 2 项完成 1 项跳过、修正 1 项完成 1 项跳过，已有有效 Seal 时也为 all_done。
  - identity: output-shape
    nature: normative
    decision: accepted
    content: |
      status 的文本与 JSON 分别统计 Goals 和 Required Corrections 的总数、已完成 [x]、已跳过 [-]、待处理 [ ]，不重复输出任务正文。只统计顶层任务，按需细化的子任务不参与独立计数。例如 G1 已完成且有已跳过子任务，G2 尚未完成，R1 已完成、R2 经用户决定整项跳过时，Goals 总数 2、完成 1、跳过 0、待处理 1；Required Corrections 总数 2、完成 1、跳过 1、待处理 0。
  - identity: pre-review-task-check
    nature: normative
    decision: accepted
    content: |
      用户确认扩展现有只读命令 xirang workspace review-check，不另设送审命令。主 Agent 在完成实施和必要验证、提交待审内容之后，委派 Reviewer 之前，必须在实际待审工作区运行该检查。失败时指出具体问题，主 Agent 先处理再检查，通过前不委派。Reviewer 仍在启动时独立检查，返回意见前复查并要求同一 HEAD，检查失败不出具 Review 意见。
      保留现有目录、Git 基线、分支与审查类型、工作区洁净检查和成功返回的 baseCommit、head。检查 tasks.md 结构、父子状态一致性、[-] 的非空 Skip 原因或合法继承，以及受审范围内无未处理的任务和子任务。适用于普通 Goal 及 Required Correction。CLI 不自动勾选，不以文字代替用户授权，不判断实际实现正确性或证据充分性。
      用户原话：「那么其实交给review之前，应该有一个cli指令需要执行，这个指令包含了tasks是否全部勾选（可能是[x]也可能是[-] 用户觉得不用做）」。完整送审时，即使 3/3 Goals 已勾选、修复已通过针对性复审，只要仍有一项未处理的修正（如 - [ ] R1: 修复直接送审时遗漏的检查），必须指出该项并阻止委派。待主 Agent 核实证据、更新任务、提交并通过检查后才能送审。
  - identity: windows-ci-example
    nature: informative
    decision: pending
    content: |
      用户举例「我提出[-] 是有一个例子，windows ci，有几次propose的时候我没注意到，apply时候说需要做，我觉得不需要，就说明跳过。」2026-12-02-guide-debugging-and-code-retirement 的 design.md 和 Quality testScope 记录本次无需 Windows 实测或 CI，平台支持承诺保持，未运行不宣称通过。标记适用范围已由 split-on-partial-skip 与 whole-task-skip-reason 确认，此条仅保留历史背景。
  - identity: whole-task-skip-reason
    nature: normative
    decision: accepted
    content: |
      用户选择方案 B。用户明确决定整项任务无需执行时，Agent 在 tasks.md 中保留该任务，用 [-] 标记跳过，并在该任务下用 Skip: 写明简短原因。单独标记 [-] 而未说明原因不满足要求。
      确认的示例片段：
      - [-] G3: 执行 Windows CI 验证
        - Skip: 用户确认本次无需 Windows CI
  - identity: split-on-partial-skip
    nature: normative
    decision: accepted
    content: |
      用户确认 B「按需细化」。Propose 起草时只形成目标级任务；Apply 可根据实际需要在原 Goal 下添加子任务，只跟踪该目标范围内值得独立跟踪的工作。子任务无需穷尽父目标，不强制拆分，不为凑齐清单补写已经完成的其他工作，也不把细化项提升为同级 Goal。
      存在 [ ] 子任务时，父目标不能标记 [x]。所有子任务均已处理（完成或由用户明确取消）也不自动完成父目标；Agent 仍须根据父目标自身的 Contract、Verify 和实际证据独立判断，证据不足时父目标保持 [ ]。
      用户场景：「我提出[-] 是有一个例子，windows ci，有几次propose的时候我没注意到，apply时候说需要做，我觉得不需要，就说明跳过。」可只在跨平台迁移目标下记录「- [-] 执行 Windows CI 验证」并附「Skip: 用户确认本次无需 Windows CI。」无需补列 Linux 验证和实现工作。若剩余证据足以支持父目标的适用要求，父目标可为 [x]，该子任务仍为 [-]；跳过本次 CI 不代表 Windows 验证已通过或取消平台支持。
  - identity: subtask-scope
    nature: normative
    decision: accepted
    content: |
      普通 Goal 与 Required Correction都作为任务，Apply 均可按需增加一层子任务。子任务下不再嵌套任务。若已有子任务需要进一步细化，将它拆分为原父任务下多个同级子任务，不增加任务层级。各子任务分别表达所承担的工作及其处置，仍属原父任务的范围。
      例如修正项下「检查其他迁移入口」需要分别跟踪导入和恢复两个入口时，可将这一项拆成该修正项下的「检查导入入口」和「检查恢复入口」。导入入口验证完成、恢复入口尚未检查时，前者 [x]、后者 [ ]，父修正项仍未完成。
  - identity: closed-parent-task
    nature: normative
    decision: accepted
    content: |
      无论普通 Goal 还是 Required Correction，父任务标记 [x] 或 [-] 时，均不得存在 [ ] 子任务。子任务已全部处置不反推父任务完成。
      用户决定取消整个父任务时，父任务标记 [-] 并用 Skip: 说明原因。已完成的子任务保留 [x]，尚未处理的子任务随父任务改为 [-]，这些随父任务取消的子任务继承父级 Skip 原因，无须重复填写。独立跳过子任务仍须写明自身原因。已完成子任务的标记记录已做工作，相关实现是否保留依据调整后的目标语义判断。
      例：G2「提供配置导出能力」下的「实现配置序列化」已完成，「实现文件导出」和「验证导出结果」未处理。用户取消 G2 后，G2 为 [-] 并注明「Skip: 用户决定本次不再提供配置导出能力。」，三项依次为 [x]、[-]、[-]，后两项无需重复原因。任何一项仍为 [ ] 都与父任务关闭状态矛盾。
  - identity: review-task-scope
    nature: normative
    decision: accepted
    content: |
      用户确认每次送审前，仅以实际受审提交的任务清单为准。该提交中的全部 Required Corrections 必须处理完毕，包括提前部分审查，不要求其他分支的修正完成。检查不依赖修正项与本次选中 Goal 的显式关联。此前确认的完成与用户取消规则同样适用；检查清单不代替解决实际阻塞问题和必要复审。
      即使提前只送审已完成的 G1、G2，只要受审提交中仍有任一 [ ] 修正任务或修正子任务，就不能发起审查。清单全部处理后，此条件不再阻止送审，其他条件仍须满足。
  - identity: shared-task-format
    nature: normative
    decision: accepted
    content: |
      用户选择 B，统一任务基本结构。Goals 中的普通目标和 Required Corrections 中的修正任务都必须有编号（分别为 G<n> 和 R<n>）、状态与具体任务描述，共用按需细化、状态与 Skip 规则。Goal 仍须至少一条 Contract 引用和一条 Verify；Required Correction 的 Contract 与 Verify 按需提供，缺少其中任一或两者都不构成格式错误，也不因此阻止送审。
      Apply 以实现和验证为主。由 Apply 的提示指导 Agent 核对适用承诺、判断如何验证并取得证据，不要求为每条修正重复把这些判断写入 tasks.md。例如修正「修复配置迁移时特殊字符丢失的问题」无需补写 Contract 或 Verify 才能登记；字段可省略不表示可以省略实际验证或以勾选代替证据。
  - identity: goal-review-scope
    nature: normative
    decision: accepted
    content: |
      用户确认送审范围。完整审查、修正后的常规增量复审、优化后的审查均要求全部 Goal 已处理（[x] 或 [-]）。仅 Early Partial Review 例外：用 --kind incremental --early-partial --goals G1 G2 这样的显式目标列表指定审查范围，所选目标必须存在且为 [x]，不能是 [ ] 或 [-]；未选普通目标可以待办。所有审查均要求全部 Required Corrections 已处理，并检查整个任务文件的结构、父子状态与 Skip 原因。CLI 核对确定性条件，哪些目标涉及关键路径、是否能独立验证仍由 Agent 判断。
      例：G1、G2 已完成，G3 待办，G4 由用户取消，所有修正均已处理，其他检查通过时提前审查 G1、G2 可行；选 G3 或 G4 不可行。G3 仍待办时不可常规送审。即使只提前审查 G1、G2，有任一未处理修正也不能送审。
  - identity: correction-type-labels
    nature: normative
    decision: accepted
    content: "用户确认移除 [code_fix] 和 [artifact_fix] 分类。Required Corrections 统一使用 R<n>: 加具体任务描述，如 - [ ] R1: 统一配置迁移对空值的处理行为。同一修正可同时涉及实现与 Change 制品，按需使用子任务，不因修改对象不同强制拆分。各阶段的修改权限仍然适用。"
  - identity: task-format-breaking-change
    nature: normative
    decision: accepted
    content: 用户明确「当前 change 会是 break change，不用管之前的已有的 change」。任务格式为破坏性变更，只支持新格式，不为已有 Change 兼容或迁移旧格式，不批量改写已有 Change。旧式 - [ ] [code_fix] 描述 或 - [ ] [artifact_fix] 描述 不再是合法修正项；读取校验时报告格式错误，不静默忽略。
  - identity: artifact-format-diagnostics
    nature: normative
    decision: accepted
    content: |
      用户明确「这些制品相关的问题并不需要做迁移，只需要在 cli 的报错中提供无法被解析的内容，同时提供一个提示词，要求 agent 本身完成修改。另外，提供一个当前版本正确的模板即可。甚至都不用写 expected 是什么样的内容。仅仅是在报错的时候提供。」
      用户随后确认原文及完整模板均按需获取。对 Agent 编写的制品，框架不负责历史格式迁移。仅在 CLI 发现无法解析的制品内容并报错时，提供错误来源、原因、解析器已有的可靠位置、简短修复提示和获取对应现行模板的方式，不另写一套 Expected 格式说明。原文按 diagnostic-source-boundary 取得。CLI 不代改制品，成功时不附加修复提示或模板获取指引。以 tasks.md 为例，遇到旧修正行时，Agent 可据诊断查看该行原文并使用现行模板。合法的未勾选任务仅是待办，不是解析错误。
  - identity: artifact-diagnostics-scope
    nature: normative
    decision: accepted
    content: |
      用户确认将制品格式演进与解析失败处理提升为息壤框架设计原则，本次与任务管理、送审检查放在同一个 Change 中落实，不限于 tasks.md，也覆盖其他 Agent 编写的制品、Record 和配置。用户原话「另外的话，就其实对 record 、配置类的完全可以以一样的形式完成。是的，晋升为一个框架设计原则是 OK 的。然后直接和本次劝解一起完成吧。虽然说本次劝解会有一点职责模糊，但是刚好可以测试一下key path 。以及 partial review。」
      框架按当前格式校验而不为旧格式编写迁移。解析失败时提供错误来源、原因、已有的可靠位置、简短修复提示和获取对应现行模板的方式，不重复给出 Expected 写法，成功时不增加这些输出。持久化原件按权限读取，stdin 原文由调用者保留。该原则不授权直接改动本次工作区的既有用户数据。
  - identity: combined-change-review
    nature: informative
    decision: accepted
    content: |
      用户希望借此同一 Change 中不同目标组实际检验 key path 与 early partial Review。形成 Change 时标明各关键路径保证与验证依据，识别可独立核实且仍有后续实质工作的目标组；在获授权进入 Apply 后按适用门禁开展提前部分审查，不以部分审查替代最终完整审查。
  - identity: config-migration-boundary
    nature: normative
    decision: accepted
    content: |
      用户选择 A。本次移除已有的项目配置自动迁移机制，包括 configVersion 1→2、2→3 及 xirang update 对历史配置内容的自动改写。配置不兼容时保留原文件，不丢弃用户设置、不静默回退为默认值。按已确认的框架原则，给出错误来源、原因、已有的可靠位置、简短修复提示及获取当前配置模板的方式，由 Agent 按需读取配置原文，依据用户意图修复并校验。例如旧版 stageRules、rules、apply.defaultIsolation 不由 update 自动迁移或当作无配置忽略。
  - identity: record-repair-path
    nature: normative
    decision: accepted
    content: |
      用户选择 B。Record 无法解析时，Agent 根据原始内容、CLI 诊断和当前模板形成完整的修复候选，交给 CLI 受控校验与替换，不直接编辑受管文件。CLI 校验通过后才原子替换原文件；校验失败原文件不变。格式修复须保留原有绑定、用户确认内容和条目的决策状态、相关模型基准，不能将修复当成重新确认或刷新基准。正常的设计更新仍使用原有受控操作。
  - identity: parallel-apply-trial
    nature: informative
    decision: accepted
    content: |
      用户要求「看看 apply 的时候能不能使用 worktree，然后多个 subagent 完成实现，然后再合并。如果这个思路可行的话，后面可能会考虑增加一个 Change。」本次作为 Apply 期间的一次实施实验安排带入设计与计划。获准实施后，选取可独立交付的工作，多个受托实现 Agent 各在独立 Git worktree 并行实施，主 Agent 合并到本 Change 的集成分支并验证累计结果。结合 key path 和提前部分 Review 观察实际可行性。记录并行范围、冲突、集成返工和验证证据，报告限制。不是在本次 Change 中为框架实现通用并行 Apply 能力，不代替独立审查或授权归档、合入主干。
  - identity: record-repair-unrecoverable
    nature: normative
    decision: accepted
    content: |
      用户确认修复边界：「完全不需要提前约定什么样的一个修改方法，Agent 本身具有足够的能动性，它自己知道怎么处理。然后对于这些哎已经完全无法得知的内容，确实是应该交由用户完成。同时 Agent 在处理的时候不能够破坏原有意思」。
      该原则适用于制品、Record 和配置。框架约束修复结果和写入权限，不按损坏类型预设修复步骤。Agent 自主选择方法，依据可核实的信息修复表达，保留原意；无法可靠确定的内容不猜测、不用模板默认值冒充原意，保留原件、指出具体缺口，交由用户补充或裁定后再继续。
      Record 仍通过已确认的受控替换入口写入。无法核实原有确认状态或历史基准时，不自行认定已确认或用当前模型重建历史；修复期间若原件被其他人修改，不覆盖新版本，须根据最新内容重新判断。可确定的格式问题无需用户逐项指定改法。
  - identity: task-guidance-placement
    nature: normative
    decision: accepted
    content: |
      用户认可按需跟踪实施与验证工作、区分任务清单和执行日志的理由。Apply 的任务维护指导不重复证据要求，不附加 Preserve canonical headings 等通用格式提醒。保留原有实际验证责任。guidance/references/apply/implementation.md 此处只写：
      Maintain `tasks.md` throughout implementation, refining tasks into subtasks as needed.
      由 guidance/references/artifacts/tasks.md 集中表达细化、父任务独立判断及 Skip 规则。用户认可的主体措辞：
      During Apply, refine goals and Required Corrections into subtasks as needed to track work, not to log execution. Split a subtask into siblings rather than nesting further.
      Subtasks need not cover the entire parent task, so completing them all does not establish parent completion.
      Skip work only on the user's explicit decision. Record the reason under `Skip`. Subtasks skipped with their parent inherit its reason.
  - identity: task-content-guidance
    nature: normative
    decision: accepted
    content: 用户确认任务 Reference 将任务与执行日志的职责边界合并到细化指导中，不再单列文件、命令、输出等禁写清单。子任务可为说明工作而提及必要的文件、命令或验证动作；不把任务清单用作执行日志。主体措辞见 task-guidance-placement。
  - identity: review-dispatch-guidance
    nature: normative
    decision: accepted
    content: |
      用户认可 guidance/references/quality/review.md 中主 Agent 委派前的指令，统一调用 CLI，不在 Prompt 重复列举 CLI 的检查条件。主体措辞：
      Before delegating any Review, run `xirang workspace review-check "<changeName>" --kind <reviewKind> --project-root "<projectRoot>"` in the actual review checkout. For early partial Review, add `--early-partial --goals <goalIds...>`. Do not delegate until the check passes.
  - identity: main-review-commit-check
    nature: normative
    decision: accepted
    content: |
      用户确认精简主 Agent 送审 Prompt，保留委派前执行 review-check 的指令，删除解释如何使用返回的提交及要求主 Agent 记录前单独重复检查的两句。记录独立 Review 意见时，由 xirang quality review 内部复用 review-check 逻辑，依据 Opinion 内唯一的 Review Context 核实目标 Change、实际受审工作区、适用任务状态以及当前受审 HEAD 与意见提交的一致性；不一致时拒绝写入。原委派与意见的对应关系由主 Agent 判断。提前部分审查只针对固定的审查工作区核对受审 HEAD，不要求实施工作区停止推进。保留 Reviewer 独立核对。
  - identity: review-commit-guidance
    nature: normative
    decision: accepted
    content: |
      用户要求不在主 Agent 的送审 Prompt 中追加「Use the returned HEAD as the intended commit.」。CLI 返回清楚的受审提交字段，Agent 据此工作；删除重复解释不取消意见绑定受审提交的要求。
  - identity: quality-revision-interface
    nature: normative
    decision: accepted
    content: 用户确认第三种方案：使用统一、可读的结构化 Review Context 贯穿委派前检查、Reviewer 接收委派与独立核查、返回意见和主 Agent 写入意见。workspace review-check 返回包含 Change、基线及受审提交、实际审查工作区、Review 类型与适用受审范围的上下文，不产生 checkToken，不维护 Token 存储或生命周期。CLI 复用同一结构核对受审对象和范围，Agent 无须分别管理多个重复参数。独立 Review 不依赖 Quality revision；保留写入互斥与原子追加，提前部分审查仍允许实施分支推进。
  - identity: review-token-concurrent-quality
    nature: normative
    decision: accepted
    content: |
      每条有效的独立 Review 是对具体 Git commit 与受审范围的判断，可独立追加到同一 Change 的 Quality。无需等待其他独立委派结束或先将它们合并为一条意见。其他意见先写入不会使本条意见或原始委派上下文 失效；不以版本号、完成或写入先后决定意见之间的覆盖关系。主 Agent 结合当前实现及证据综合判断适用性与所需修正。保留一条意见不等于它证明合并后的实现已通过审查。
      用户场景：「我现在在 A 时间节点，那我此时有三个 WorkTree B1、B2、B3，那么它们先后完成先后完成 Review，那这个 Review 的结果其实完全都是可以写到这一个 Quality Judgment 中。然后呢我在 B2 完成的时候，我以 B2 为节点然后形成了一个 C，那我 C 在时间完成的时候，那我其实 B1、B3 还没有完成 Review，那其实这几个完全可以写入 Quality」。按 B2、C、B1、B3 或其他顺序完成，四条有效意见都可留存。B1 对某问题的 FAIL 不因独立的 B3 PASS 晚写入而消失，反过来也不能仅因 B1 晚写入就否定 C 的结果。
  - identity: quality-version-scope
    nature: normative
    decision: accepted
    content: |
      用户确认整个 Quality 不再维护独立的业务修订号，适用于 Review、措辞澄清、Opt、Seal 和状态查询。移除文档 revision、意见 recordedRevision 及对应的 --version 预期写入版本要求，不将其改名或藏入 Review Context。保留 schemaVersion 作为文件格式标识。用户依据：「其实现在 review 的意见和 commit 相挂钩，就已经能够有所谓的版本信息。在 Quality Judgment 文件中不需要单独维护这些。那真的需要查看版本的时候，就 Agent 可以通过 Git 的一个内容得知。」
      意见仍绑定实际受审的 Git commit 与范围。不得依据意见写入次序判断审查覆盖关系。保留写入互斥、原子更新及适用业务前提核对，不丢失其他有效意见。需要核对实现历史时由 Agent 使用 Git，不能将提交的祖先关系本身当作缺陷已修复的证据。
  - identity: quality-gate-responsibilities
    nature: normative
    decision: accepted
    content: |
      用户认可 CLI 仅执行必要的确定性门禁，主 Agent 承担审查意见之间的语义判断并通过 Seal 对最终交付判断负责。CLI 核对意见格式、受审提交与工作区、任务送审条件，以及 Seal 所需的完整审查 PASS、明确 Opt 处置、合法提交和完整声明等可确定的必要条件。不按最后写入的意见或 Git 祖先关系推断不同 Review 的语义覆盖或历史 FAIL 已解决。
      主 Agent 结合 Quality 判断记录、受审范围、Git 和实际验证证据判断缺陷是否仍存在、修复及其影响是否已审查、是否需要额外复审以及是否足以交付。不能用 CLI 接受写入代替判断或忽略未解决的阻塞问题。B1 FAIL、B2 PASS 合并为 C 后，C 的 PASS 是否解决 B1 的问题取决于当前实现、审查范围及证据，不能仅凭写入顺序或 C 是合并提交判定。
  - identity: quality-review-aggregation
    nature: normative
    decision: accepted
    content: |
      用户选择 B：同一轮 Review 中不同 Reviewer 的独立意见分别写入 Quality，不合并成一条由主 Agent 改写的意见。各意见保留自身的 Review 范围、提交、结果、summary 与 findings。意见可随各 Reviewer 完成而写入，不必等待整轮全部结束；未返回的必需意见状态仍由当前编排会话协调。Quality 可同时保留多个 Reviewer 对同一提交不同维度的意见，也可追加其他提交的 Review。
      单个维度的 full-change PASS 不证明全轮通过，也不独立满足完整审查门禁。主 Agent 综合本轮所有已分配维度的意见并负责处理缺口；CLI 不因最后写入 PASS 覆盖其他 FAIL，也不从意见顺序推断整轮通过。需要表达全轮完成时保留各原始意见及其分配范围/关联，由主 Agent 判断完整性，不重写他人结论。
      同一失败 full-change 后的针对性 incremental correction Review 等既有 Reviewer 角色约束，须按其职责处理，不因独立意见存储而改变。
  - identity: quality-round-judgment
    nature: normative
    decision: accepted
    content: |
      用户确认「主 Agent 自己判断就足够了」。不新增整轮通过声明，不让 CLI 维护委派清单、审查轮次或 Reviewer 返回进度。主 Agent 负责核实本轮必要意见齐全、综合独立意见并判断能否进入 Opt，最终通过 Seal 对交付判断负责。CLI 可检查是否存在 full-change PASS 这一必要条件，不因有单条 PASS 就断言完整审查已通过。若委派三个维度只有一个 PASS，其余尚未返回，可以记录这条意见，但主 Agent 不得据此进入 Opt。
  - identity: independent-review-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/quality/review.md 的主体措辞：
      Record each valid Reviewer opinion independently as it returns, using `.xirang/references/quality/cli.md`. Before proceeding to Opt or Seal, assess whether the required reviews are complete and whether their findings have been resolved.
      有效意见逐条记录，不要求合并或整轮回执。恢复 Apply 时同样由主 Agent 从已有意见及项目证据判断充分性，无法确认时补充必要的独立审查，不因 CLI 状态推测已通过。
  - identity: late-partial-review-cutoff
    nature: normative
    decision: accepted
    content: |
      用户确认取消提前部分审查意见的记录截止条件。完整审查已经发起，不使晚返回的有效提前审查意见失效；仍按实际受审提交逐条记录，由主 Agent 判断发现是否影响当前实现。统一记录规则只在 Review Reference 维护。quality review 写入时需复核受审工作区，因此有效意见全部记录且不再有 Reviewer 使用后才能清理该审查 worktree。
      guidance/references/apply/partial-review.md 用户确认的主体措辞：
      Include recorded Quality updates in the next reviewed commit. Remove the review checkout once all its opinions have been recorded and no Reviewer uses it. For a QUESTION finding or FAIL, read `.xirang/references/quality/review-findings.md`.
  - identity: seal-review-completion
    nature: normative
    decision: accepted
    content: |
      用户确认「既然是 seal 就应该是所有都完成」。提前部分审查未返回时可继续实施、发起完整审查，也可逐条记录其他有效意见。Seal 前主 Agent 必须收齐所有已委派且仍有效的审查意见，包括未结束的提前部分审查，记录全部有效意见并完成对发现的判断、必要修正、验证及复审。CLI 不维护委派清单或 Reviewer 的执行进度。
      场景：提前部分审查 B 和完整审查均 PASS，但较早发起的提前部分审查 A 尚未返回。此时不得 Seal。若 A 随后返回 FAIL，主 Agent 记录其意见并核实对当前实现的影响，处理完必要工作后才可 Seal，不能仅凭完整审查 PASS 忽略 A。
  - identity: seal-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/quality/seal.md 的主体措辞：
      Before Seal, ensure all delegated Reviews have concluded, all valid opinions are recorded, and all required work, corrections and verification are complete. Assess the final implementation against the Change and the available evidence.
      Run `xirang quality seal <change-name>` using the generated Seal schema. Only Quality record commits advancing HEAD do not change the evaluated implementation commit. Seal does not run tests or compare the commit with HEAD/workspace.
      同步删除对 revision conflict 的提示。不再按最新写入意见或修订号推断资格，不重复 CLI 确定性条件或 Review Reference 已维护的优化后审查规则，保留主 Agent 的交付判断责任。
  - identity: optimization-baseline-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/quality/optimization.md 中普通 Opt 起始基线的主体措辞：
      Start optimization from a commit whose implementation has passed the required full-change Review, or from its authorized wording clarification. Otherwise, obtain full-change Review through Step 3.
      主 Agent 根据实现和审查证据判断基线，不按意见写入顺序选取。保留完整审查门槛和获授权的纯措辞澄清例外，增量审查不能独立替代完整审查。
  - identity: artifact-repair-prompt
    nature: normative
    decision: accepted
    content: |
      用户确认删除 guidance/references/records/use.md 中从「Records require `schemaVersion: 4`」至「report the diagnostic for user handling.」的旧格式处理段落，不在该处补充修复流程。正常指导不重复当前格式要求或预加载修复提示。用户选择 B。CLI 统一维护权威的现行模板。仅在发生格式错误时，CLI 随诊断给出获取对应模板的方式和简短修复提示，不内联完整模板。运行时 Agent 自行判断是否需要取得模板，按需获取。以下为适用制品共用的提示。
      Repair the artifact using the current template, preserving the original intent. Ask the user only when the intended content cannot be reliably determined.
      对 Record 等受控写入制品，CLI 还提供相应修复命令的使用说明，不授权直接编辑受管文件。
  - identity: config-edit-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/configuration/edit.md 第 3 条精简为：
      Locate the active project file (.yaml takes precedence over .yml). Preserve unrelated user values, comments and layout while editing the corresponding field. Only setup creates new project configuration; the CLI does not repair existing files.
      配置修复提示只在 CLI 实际报错时提供，包含必要的用户授权提醒、获取当前配置模板的方式及修复后运行 xirang config check 的要求，无需 Agent 先另建工作区获取模板。保留编辑时对原用户值、注释和排版的保护。
  - identity: config-version-removal
    nature: normative
    decision: accepted
    content: |
      用户确认本次移除项目配置的 configVersion 字段和相关维护逻辑，不再依版本号选择迁移步骤。新配置、现行模板和校验均不要求版本号；只按当前规则解析、校验，配置修复由 Agent 负责。此项针对项目配置，与 Quality 的文件格式标识 schemaVersion 不同。
  - identity: premerge-partial-review
    nature: normative
    decision: accepted
    content: |
      用户确认方案 B。允许 Early Partial Review 在受审提交尚未合入本 Change 实施分支时进行。移除受审 HEAD 必须为实施分支当前提交的祖先这一条件，委派前、Reviewer 独立检查及意见写入复核均不以已合入为前提。继续要求本 Change 的有效基线、受审提交从该基线派生、独立干净的 detached HEAD 审查工作区及固定的受审提交。保留其余审查范围与任务检查条件。普通 Review 的工作区要求不因此放宽。
      从 A 并行产生 B1、B2，二者尚未合入时均可在对应独立检出上提前审查，通过其他条件的意见分别绑定 B1、B2 记录。任何一个分支的 PASS 均不能替代对集成结果 M 的验证和完整审查。本次只支持该审查场景，不把多 Subagent 实施实验转为框架的正式并行工作流。
  - identity: reviewer-context-guidance
    nature: normative
    decision: accepted
    content: "用户认可 guidance/agents/reviewer.md 中 Reviewer 检查提示的精简，结合统一数据结构将此前的 Token 参数换为 Review Context。主体措辞：Before changing directories or reading Review inputs, run `xirang workspace review-check` with the supplied Review Context from the launch working directory. Repeat the check before returning. A failed check is a delegation error: report it to the main Agent and return no Review opinion. 具体命令参数随统一结构落定；CLI 负责确定性的一致性核对。"
  - identity: review-context-comparison
    nature: normative
    decision: accepted
    content: |
      用户选择 B。主 Agent 负责核对 Reviewer 返回的 Opinion 是否与原委派对应，确认无误后向 xirang quality review 提交 Opinion（内含 Review Context），不另传一份最初的 Context。CLI 不维护委派关系，也不独立证明一份本身合法的意见就是某次委派的返回。并行委派 B1、B2 时，两份意见即使分别合法，主 Agent 也不能把 B2 的返回算作 B1 已完成。
  - identity: reviewer-assignment-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 委派说明：
      Assign with only: the Review Context returned by `xirang workspace review-check`; assigned quality dimensions and review subject where applicable; user rulings that bound the Review; evidence it cannot reproduce, as file path and commit.
      Role 同步去掉重复的字段枚举。确定性工作区和提交上下文由 CLI 生成，主 Agent 补充审查意图、裁定和不可复现的外部证据。
  - identity: optimizer-assignment-alignment
    nature: normative
    decision: accepted
    content: |
      用户要求「opt 也需要对应修改」。Optimizer 委派也采用结构化上下文，避免重复组织确定性字段。与已确认的 Opt 基线规则一致，不用最新写入的 full-change 意见替代主 Agent 的判断。保留 inspection 和 implementation 模式及主 Agent 的授权范围与约束。
  - identity: opt-context-source
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/optimizer.md 委派字段调整，主体措辞：
      Assign with only: the Opt Context returned by `xirang workspace opt-check`; mode (inspection or implementation); the authorized scope and constraints.
      CLI 返回 Opt Context，集中承载 Change、工作区、完整审查依据与实际优化起点等确定性信息。主 Agent 选择适用的完整审查依据并决定模式、授权范围和约束。优先复用足以提供该上下文的现有命令，否则提供上述 opt-check 入口。优化起点和实际交付后的结果提交不可混淆。
  - identity: optimizer-entry-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认新增 xirang workspace opt-check，在委派时生成统一 Opt Context，Optimizer 在受托工作区开始 inspection 或 implementation 前使用该上下文独立核对，失败时停止并报告。上下文包含 change、projectRoot、baseCommit（实施前基线）、reviewedCommit（主 Agent 选定的完整审查通过提交）与 commit（实际优化起点）；措辞澄清或后续优化可能使后两者不同。不依赖最近写入的意见。implementation 可以留下受托编辑，不要求返回前再次通过入口的洁净工作区检查。
      guidance/agents/optimizer.md 用户确认的主体措辞：
      Before inspection or implementation, run `xirang workspace opt-check` with the supplied Opt Context in the assigned checkout. Stop and report a failed check. Read the Change Plan and relevant prior Opt opinions. Read the target semantics through `xirang expected` as directed by the model context reference.
  - identity: premerge-correction-snapshot
    nature: normative
    decision: accepted
    content: |
      用户确认「送审的时候要求当前状态下所有 required correction 都是完成的，并不要求其他分支」。委派前、Reviewer 复核和意见写入时均核对同一受审提交中的任务状态，不跨分支汇总修正清单。
      B1 提交中 G1 已完成且无待办修正；B2 的 FAIL 导致集成分支新增 R1 [ ]。只要其他条件成立，B1 可以提前送审，无论 R1 是在 B1 委派前还是审查期间出现，都不因此拒收 B1 的有效意见。包含 R1 [ ] 的集成提交则不能送审。主 Agent 仍须对集成结果完成必要修正、验证和完整审查后再 Seal。
  - identity: local-contract-refactor
    nature: normative
    decision: accepted
    content: 用户同意在本次 Change 内将 status-command、artifact-workflow-commands、quality-aware-instructions、list-command、quality-writeback、design-record-operations 这六个 Contract 整理为 4+N 业务规格，按机制组织、去除同层重复、补齐关键验收案例。保持 identity 和层级关系以及未受本次设计影响的原有承诺，不扩至无关旧版 Contract。
  - identity: task-identity-and-markup
    nature: normative
    decision: accepted
    content: |
      用户裁定「是的，1B2A」。G、R 各组内按数字编号去重，禁止前导零；G1 与 G01 不得同时存在，R 编号同理。按 Markdown 解析器识别的节点及源码区间区分结构和示例：只在实际列表项和普通正文区域检查任务标记，不从代码、注释内部恢复任务含义。跨行代码或注释尾部再接说明文字也不改变其内部示例的性质。真实正文中错误缩进的复选框和结构字段不得被吞作普通续行、跳过原因或验证内容。
  - identity: diagnostic-source-boundary
    nature: normative
    decision: accepted
    content: |-
      用户选择 B。YAML、JSON、Markdown 等制品发生格式错误时，CLI 报告实际来源、原因和解析器已提供的可靠定位信息，如行号、列号、字段路径或字节偏移。没有可靠位置时保留实际错误，不猜测位置或虚构内容。CLI 无须另行推导或随错误回显最小相关原文。运行时 Agent 根据诊断按需读取原文及上下文，判断失败原因并在权限内修复。可直接读取的文件由 Agent 自行查看。受管 Record 的持久化原件可通过受控入口读取，解码失败时可取得可核实的原始字节。用户选择 B，stdin 输入的原文由调用者负责保留。CLI 对失败的 stdin 报告来源、原因及已有的可靠定位信息，无须回显、暂存或提供重取输入的能力。解码失败不得用替换字符冒充原文，写入失败时已有持久化数据保持不变。Agent 提交的文本或 Neovim 写回草稿由调用方保留。一次性管道未保留副本时，调用者需自行重新生成输入。获取原文不扩大写入权限，诊断不得泄露无关内容。格式错误时提供简短修复提示、获取对应现行模板的方式和适用的受控写入用法。
      例如解析器只能定位到第 15 行附近时，CLI 如实提供已有位置，Agent 可根据需要查看第 10～20 行或完整文件。未闭合的 hooks: [bad 后的无关注释不能当作错误来源。空文件或只有空白时不虚构缺失内容。
  - identity: review-opinion-writer-checkout
    nature: normative
    decision: accepted
    content: 用户选择 B。主 Agent 提交每条原始 Review Opinion 时，xirang quality review 必须核对写入工作树的实际 Git 根目录和当前分支与本 Change 实施基线的 checkoutRoot 和 branchName 一致。不一致时拒绝写入，原记录不变。实施工作树 M 可以提交独立审查工作树 B1 的有效意见，即使 B1 尚未合入。误从 B1 或持有相同基线副本的其他工作树发起写入时必须拒绝。提前部分审查仍可在独立干净的 detached 工作树进行，实施分支可继续推进。
  - identity: cli-runtime-agent-responsibility
    nature: normative
    decision: accepted
    content: |-
      用户选择 B，将 CLI 与运行时 Agent 的职责划分作为息壤框架设计、实现和验证的共同原则。设计每项 CLI 能力时先判断运行时 Agent 能否基于已有信息与工具完成任务，再判断程序化实现能否带来值得维护的可靠性或效率收益。
      CLI 提供可核实的事实、必要的确定性操作和权威信息获取能力，包括实际错误及可靠位置、按权限取得持久化原件与当前格式或模板的途径。调用者负责保留自己经 stdin 提交的原文。程序负责确定性校验、身份和写入边界、原件保护、并发冲突检测和原子状态转换等适用保证，防止无效数据进入正式状态。运行时 Agent 在授权范围内按需读取上下文，理解错误、自主选择修复方法、保留原意、重新校验，并根据实际结果判断证据是否充分。无法可靠还原的意图、决定或历史保留原件请用户裁决，不能用模板默认值代替。
      验证区分程序保证和 Agent 协作结果。CLI 的确定性约束看实际入口行为，交给 Agent 的判断看它能否取得所需信息、完成任务、保留原意并在无法判断时停下询问。衡量效率时同时考察工具调用、交互和返工，不能只看单个程序输出或测试通过数。
  - identity: archive-invalid-task-confirmation
    nature: normative
    decision: accepted
    content: |-
      用户选择 B。默认交付和 --quick 下，tasks.md 存在但无效时，CLI 须报告任务清单无效、无法可靠判断完成度，并在写入模型和移动 Change 前取得继续交付的明确确认。即使统计的待办数为零也须确认。交互时默认不继续，拒绝或回车不写入、不移动。非交互未提供 --yes 时停止。--yes 可明确继续，仍须报告问题，其他交付条件继续生效。--quick 仅豁免 Seal。
      例如普通目标「- [-] G1: Windows CI」具备 Contract 和 Verify 但缺少 Skip 理由时，不能据此免除确认。没有 tasks.md 或清单有效且普通目标全部完成或合法跳过时，不触发未完成任务询问。有效清单有普通目标待办时沿用已有提示和确认。--abandon 保留原有放弃确认，不额外要求确认任务清单。
  - identity: yaml-diagnostic-key-origin
    nature: normative
    decision: accepted
    content: "用户选择 B。配置、Record 和模型的 YAML 格式诊断以解析器能确认的原始输入结构为界。直接书写的字段名保留原始键段，含点的单键仍是一段。用别名作键时，文本与 JSON 的消息、字段路径等只展示可核实的来源位置、别名或所属字段，不展开所引正文。无法确认时不猜测。例：context 中 &policy 锚定 PRIVATE 和 second line，hooks 下写 *policy : [one]，未知 hook 的消息和 repair.field 都不得出现这段正文。直接写 bad.hook 时仍可报告该完整键段。"
structure:
  elements:
    - identity: status-command
      kind: capability-specification
      parent: deterministic-operations
    - identity: artifact-workflow-commands
      kind: capability-specification
      parent: deterministic-operations
    - identity: quality-aware-instructions
      kind: capability-specification
      parent: deterministic-operations
    - identity: list-command
      kind: capability-specification
      parent: deterministic-operations
    - identity: quality-writeback
      kind: capability-specification
      parent: quality
    - identity: design-record-operations
      kind: capability-specification
      parent: deterministic-operations
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects:
  element-kind:browser-specification:
    identity: browser-specification
    contract: required
    contractFormat: business-specification
    body: "`browser-specification` SHALL 标识浏览器与视觉呈现能力的规范性规格 Element，承载明确的范围、机制、异常结果与可观察验收承诺。其每个实例 SHALL 具有符合 business-specification 4+N 形式的 Contract；层级按语义精化组织，不按实现文件分解。该 Kind 不自动适用于项目中其他概念或组织性 Elements。"
  element-kind:capability-specification:
    identity: capability-specification
    contract: required
    contractFormat: business-specification
    body: |-
      `capability-specification` SHALL 标识具有明确职责边界、处理机制、异常结果和可观察验收承诺的能力规格。每个实例 SHALL 具有完整的 4+N Contract，包含 Scope and Non-goals、Business Logic、Edge Cases and Exception Handling、Key Acceptance Cases 四个固定 Section，以及有独立维护价值时的附加 Section；关键验收 Section SHALL 包含非空 Acceptance Case。

      父能力 SHALL 在自身抽象层级独立表达完整承诺，子能力进一步精化。层级由语义精化关系决定，不按实现文件或固定深度划分。概念定义、工作身份和规范指导不因具有 Contract 而适用此 Kind。
  element-kind:element:
    identity: element
    contract: optional
    body: "`element` 标识 Semantic Model 中承载规范性语义的普通 Element。层级位置与细化关系由 parent/children 决定，不因 Element Kind 受限；任何 Element 都可以在任意抽象层级出现。"
  element-kind:perspective:
    identity: perspective
    contract: optional
    nodePresentation:
      shape: document
      color: indigo
      border: solid
    body: "`perspective` 标识从一个独立分解角度组织 descendants 的 Element。Perspective 本身表达该分解角度的概念边界，children 构成该角度下的抽象或进一步 Perspectives；它不是 View，也不以颜色、形状或布局定义语义。Perspective 的层级位置与其 children 的 Element Kind 不受 Metamodel 白名单限制，由抽象与细化关系决定。"
  element-kind:project:
    identity: project
    contract: required
    root: true
    body: The single Project Root of the Semantic Model.
  element:agent:
    declaration:
      identity: agent
      kind: element
      parent: agents
      title: Agent
      definition: Agent 是与用户交互、并端到端编排 Realization 的默认执行身份。它可写入项目与 Change 制品，消费 CLI 的查询与投影，在需要时委托 Internal Agents；不得替代用户作出需明确授权的决策，也不得自行重做 CLI 已提供的确定性操作。
    sections:
      - name: 写入获授权制品
        body: |-
          Agent SHALL 在授权范围内写入项目与 Change 制品。

          - **Apply 获准修改项目**
            - Change 已进入 Implementation
            - Agent 写入实现所需项目文件
        acceptanceCases: []
      - name: 消费 CLI 查询与投影
        body: |-
          Agent SHALL 消费 CLI 提供的查询与投影结果推进编排。

          - **需要模型上下文**
            - Agent 需要确定性模型信息
            - 它使用 CLI 查询结果
        acceptanceCases: []
      - name: 按需委托 Internal Agents
        body: |-
          Agent SHALL 按角色委托 Internal Agents：独立正确性评估交给 Reviewer，优化执行交给 Opt，实验交给 Experimenter；主 Agent 不以自身判断或 Opt 自测代替必需的独立 Review。需要反复尝试或会产生大量输出的实验 SHALL 委托 Experimenter，主 Agent 只取回结论与证据文件路径；需要用户实时参与的实验由主 Agent 自行执行，不经 Experimenter 中转。

          - **需要用户实时参与的实验**
            - 实验需要用户在 Chrome 中配置自动填充、观察窗口是否弹到屏幕，或由用户告知需先点登录按钮
            - 主 Agent 自行执行该实验，输出按大输出规则写入文件并只读取摘要
        acceptanceCases: []
      - name: 不替代用户授权
        body: |-
          Agent SHALL NOT 替代用户作出需要明确授权的决策。让用户参与前，Agent SHALL 按 common 的决策分级处理每个待决事项：改变用户已确认意图、或推导与查证都无法确定的事项由用户裁决；能明确推导的默认值由 Agent 自定并附依据呈现，不记为用户确认；事实先查证，包括决定依赖现有内容时它为何被引入、该理由是否仍成立。各类判定标准与问法只由 common 维护。

          设计修改 SHALL 先获用户批准，普通修订同样适用。Agent 可在当前阶段直接呈现已明确的读法与后果，请用户裁决。用户已对呈现的读法作出选择时，该选择即授权相应修改，不重复询问。尚需探索方案、可行性或影响时，由 Explore 承担。问题大小不决定该职责。

          Agent SHALL 以原则判断哪些动作须先取得用户的明确同意：把工作推进到用户授权范围之外，或执行任何模式的归档、提升 Candidate，或在当前工作内无法撤回、影响超出当前工作（替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent）。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有的确认仍然保留：进入 Apply 即实现至 Step 6 输出，Apply 中的设计改动仍须用户确认；进入 Build 可编写并校验 Candidate，提升前仍须用户确认 review digest；进入 Archive 即授权默认交付，quick 与 abandon 仍须用户明确选择。Agent 自行加载阶段 skill（如按描述匹配自动加载或只为查看规则）不改变当前阶段，也不扩大用户授权。只为动作做准备、使其可行或提出它——确认设计、完成上一步、呈现选项——不构成授权。

          本保证按上述可判别条件承诺 Agent 的判断依据；不承诺任意模型对任意自然语言措辞必然正确区分，行为评估只证明所测模型与场景下的表现。

          - **Candidate 等待确认**
            - CLI 返回有效 review digest
            - Agent 请求用户确认而不自行 promotion

          - **已表达偏好不重复询问**
            - 用户已说“弹出让我处理就可以了”，设计验证页的处理方式
            - Agent 不再询问是否由用户人工处理，而在下一次回复中附依据呈现该推导

          - **提问补足用户未见的信息**
            - Reviewer 结论指出配置文件为符号链接时 setup 判定失败，该结论此前未告诉用户
            - Agent 提问时说明触发场景与该结论，不只称“这个问题”，用户无需再问“恢复路径是什么意思？”或“这个情况是十分巧合的吗？”才能判断；本次会话已告知且未变化的内容不再重复

          - **实验后改变方案**
            - Apply 中实验表明原定方案不可行，用户说“可以继续了”
            - Agent 先呈现设计变更摘要并等待确认，确认前不修改 Change 制品、不继续实现

          - **用户加载 Apply 即开工**
            - 用户调用 `xirang-apply-change` 并给出 Change 名，没有另说“开始实现”
            - Agent 完成入口核对后直接实现并推进到 Step 6 输出，不再停下询问是否开工

          - **同一消息限定只读**
            - 用户调用 `xirang-apply-change` 并说“先看看状态”
            - Agent 只做只读检查并报告，不修改项目

          - **Agent 自行加载阶段 skill**
            - Explore 中 Agent 为确认 Apply 的规则自行读取 `xirang-apply-change`
            - 当前阶段仍是 Explore，不开始实现；未获实施授权时须先征得用户同意

          - **提出选项不等于授权**
            - Snack 完成后 Agent 提出可用 quick 归档
            - 用户选择该模式前不执行归档
        acceptanceCases: []
      - name: 不重做确定性操作
        body: |-
          Agent SHALL NOT 自行重做 CLI 已提供的确定性操作。

          - **CLI 提供原子转换**
            - Realization 需要 promotion、sync 或 archive
            - Agent 调用 CLI 而不手工模拟转换
        acceptanceCases: []
      - name: 负责优化范围与最终验证
        body: |-
          主 Agent SHALL 在必需 Review 前确认受托实现已提交、适用测试已运行通过，委派 Reviewer 审查 checkout 的当前 HEAD；可以按非冲突质量维度并行委派，并在取得全部有效结论后合并为一条 Review opinion。主 Agent SHALL 确定 Opt 委托范围、处理越界和契约问题，依据实际代码、证据、收益、成本与风险判断继续投入；优化前实现须通过 `full-change` Review。主 Agent SHALL 根据累计优化改动、行为保持与测试覆盖决定最终所需测试；保留改动必须独立 Review，按影响选择 full-change 或 incremental，全量测试不自动要求。已确认的当前 Change 原有正确性缺陷 SHALL 修复并对缺陷修复及影响执行 `incremental` Review。full-change Review 失败时，主 Agent SHALL 修正并提交，续用给出失败意见的 Reviewer（每个失败维度各一）对修正做 incremental Review，通过后委派新的 Reviewer 做 full-change Review。必需的验证全部通过、证据适用、交付完整且无未解决的正确性或恢复问题后才可保存最终成功状态并完成；旧 Review 不证明后续改动，后续代码变化重新判断受影响验证。

          主 Agent SHALL 在收尾告知放弃优化的事项、原因及处理结果；中断更换写入者前确认旧 Opt 停止，无法确认归属或恢复可靠时不继续完成。Reviewer 输入或 HEAD 变化导致无法形成意见时修正委派、重新审查，不把该错误当作实现 FAIL。

          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。
        acceptanceCases: []
      - name: 按用户意图修改项目配置
        body: |-
          Agent SHALL 将用户明确提出的长期配置要求或上下文明确的配置修改写入当前项目对应配置项，不重复请求同一内容的保存授权；仅本次要求不得升级为长期设置，范围不明时先澄清。模型自行提出或推断的习惯未经用户确认不得持久化。

          修改前 SHALL 按 common 入口读取项目根 reference `.xirang/references/configuration/edit.md`，先查字段定义与说明，优先更新已有项，不另存同义个人偏好。没有对应能力时说明限制，不造无效键。修改 SHALL 保留无关用户内容，不通过直接改 configVersion 跳过迁移；配置修改须符合当前角色授权，Reviewer 保持只读。

          修改后 SHALL 重新读取适用有效配置并核对，完成必要配置校验，简短报告字段、前后值、影响操作与生效时机；不必展示整份 check。用户可直接编辑，也可委托 Agent 处理缺失文件或按完整项目配置模板修复损坏的原文件，并在修复后运行 `xirang config check`。CLI 不承担恢复；不为修复另设命令、文档或工作流程。context 读取出错不得被冒充为成功，也不得成为无法获取诊断/编辑指导的循环门禁。无文件监听或自动 session 刷新。

          - 在 Definition 加载深度配置语境中，“以后默认展开三层”：更新 definitionDepth 为 3；“这次展开三层”：仅本次读取；“改成三层”且正在讨论配置：更新对应字段。此处“展开”不表示裁剪树或浏览器状态。
          - 已有隔离配置项时，用户提出默认 worktree：更新 git.isolation，不另写同义个人偏好。
        acceptanceCases: []
      - name: 按阶段计划推进并告知阶段转变
        body: |-
          同一个 Change 的阶段顺序为 Explore → Propose → Apply → Archive。用户明确请求某阶段，授权范围即截至该阶段，包含为完成该项工作所需的前序阶段。Agent SHALL 在范围内按需往返，只在超出范围前取得显式授权。即使尚未创建制品，授权也只针对正在形成的这个 Change。用户可随时收窄或撤回授权。此顺序不涵盖 Build、Snack。

          点名多个阶段时依序执行。已授权 Apply 时，Propose 交付就绪的 Change、披露自行补充的内容及其依据和位置、警告、证据缺口和适用性判断后即继续，不另行等待整单接受。各阶段保留自己的准备、确认、校验和操作权限。每次转入当前阶段时随下一步工作告知，不单独等待批准。Apply 内的方案实验仍在 Apply 内，同样随行动告知。

          Agent SHALL 把已授权工作推进到范围终点，包括完成用户在范围内要求的调整后继续。只在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent 或完成授权范围的输出时结束回合。
        acceptanceCases: []
      - name: 大输出写入文件
        body: 预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），Agent SHALL 先将输出写入文件，再只读取所需部分（如失败项、汇总统计或相关片段），不把完整输出读入上下文。该规则由 common 公共基础声明：主 Agent 经 common 取得，Reviewer 与 Optimizer 经其制品内联的公共基础取得；Experimenter 不加载公共基础，由其角色内容直接规定同一规则。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Agent SHALL 按用户对当前 Change 的授权范围决定是否继续。
        acceptanceCases:
          - name: 只授权 Explore
            body: 仅授权 Explore 时，确认设计不能自动进入 Propose。用户明确要求“实施”后，需要先形成 Change 时可经过 Propose 再进入 Apply，无需逐次请求授权。
          - name: 往返与跨 Change
            body: 仅授权 C 的 Propose 时可走 Propose → Explore → Propose，不能自动开工。授权 C 的 Apply 后，可走 Apply → Explore、Apply → Propose 或 Apply → Explore → Propose → Apply。未授权 Archive 时不归档，也不据此实施 D。
          - name: 现有限制优先
            body: 用户一次授权 Propose 和 Apply，随后要求只看状态。Agent 只读报告，不继续实施。用户撤回后也不得按原计划推进。
  element:agents:
    declaration:
      identity: agents
      kind: element
      parent: participants
      title: Agents
      definition: Agents 是可代表息壤推进 Realization 的执行主体。它们理解 Semantic Model 与项目证据，形成或调和 Change，实现 Change，组织独立评估，并在用户授权下推进模型构建与 Change 收束；Agents 分为 Agent 与 Internal Agents。
    sections:
      - name: 理解语义与项目证据
        body: |-
          Agents SHALL 理解 Semantic Model、Change、用户决策与项目证据，并以其作为推进依据。

          - **判断下一步行动**
            - Agent 接手 Realization
            - 它先读取适用语义与证据
        acceptanceCases: []
      - name: 形成或调和 Change
        body: |-
          Agents SHALL 按适用 Formation Path 形成或调和 Change。

          - **Change 尚未形成**
            - 用户意图或已有实现需要规范化
            - Agent 使用 Intent-first 或 Implementation-first Path
        acceptanceCases: []
      - name: 实现 Change
        body: |-
          Agents SHALL 将已形成 Change 落实到项目。

          - **Change 进入 Implementation**
            - Change 已完成 Formation
            - Agent 依据 Expected Semantic Model 修改项目
        acceptanceCases: []
      - name: 组织独立评估
        body: |-
          Agents SHALL 组织对项目结果的独立评估。

          - **Apply 产生项目状态**
            - 当前实现可供验证
            - Agent 委托适用 Internal Agent 评估
        acceptanceCases: []
      - name: 经授权推进构建与收束
        body: |-
          Agents SHALL 仅在用户授权下推进 Semantic Model Build 与需要授权的 Change 收束事项。

          - **授权尚未获得**
            - 下一状态转换需要用户确认
            - Agent 暂停推进并请求授权
        acceptanceCases: []
      - name: 分为两类协作身份
        body: |-
          Agents SHALL 分为 Agent 与 Internal Agents。

          - **分配执行与判断**
            - Realization 同时需要编排和独立评估
            - 分别由 Agent 与 Internal Agent 承担
        acceptanceCases: []
  element:apply:
    declaration:
      identity: apply
      kind: element
      parent: change-implementation
      title: Apply
      definition: Apply 是 Change Implementation 中落实 Change 项目改动的活动，独立承载按 Expected Semantic Model、Change Plan 与当前状态实施普通项目工作及处理相应修正。存在 tasks.md 时按执行与验证安排推进，并将结果交给 Verify；优化阶段集成受托 Opt 的实施与主 Agent 的最终验证编排，不承担逐方向选择协议或模型同步归档。
    sections:
      - name: 以 Expected Semantic Model 为目标
        body: |-
          Apply SHALL 以 Expected Semantic Model 为项目目标状态。

          - **开始 Change Implementation**
            - 当前模型与 Delta 可推导 Expected Model
            - Apply 依据该目标判断实现工作

          Apply SHALL 从首次实现和首次修正起，按完整用户承诺而非已有实现或测试确定预期。从用户起点追到可观察结果；对契约要求不同结果的入口，分别核对区分条件及其结果。

          首次进入或恢复 Apply 时，Apply SHALL 先读取 Change Plan，再经 `xirang expected` 读取目标语义：先取改动索引，再依据 Plan 只为当前工作所需的 identity 取得期望内容，不再打开 Semantic Delta 文件或把当前 Contract 与 Delta 自行合并；正式模型有无语义内容走同一路径，不因首建增加前置检查。CLI 报告 Change 无效时不得把预览或未经校验的 Delta 当作可实施的目标。用户进入 Apply 即授权实现至 Step 6 输出；进入 Apply 的同一消息限定只读检查时，只做只读检查，不改项目。
        acceptanceCases: []
      - name: 落实全部项目改动
        body: |-
          Apply SHALL 结合 Change Plan 与当前项目状态落实 Change 要求的全部项目改动。

          - **Change 含多个影响面**
            - 实现尚未覆盖全部目标语义
            - Apply 继续直到完整落实
        acceptanceCases: []
      - name: 遵循现有 Tasks 安排
        body: |-
          当 `tasks.md` 存在时，Apply SHALL 以其中与用户对齐的目标和验证方向推进，遵守用户明确要求的先后次序；对未指定顺序的目标 SHALL 根据当前代码与测试现状安排实施顺序、文件、测试动作、层级、命令和具体操作。Apply SHALL 不以这些现场判断修改已确认的目标语义或业务时序。

          - **Change 具有目标任务**
            - Apply 开始执行
            - 先读取目标 Contract 与 Plan，再确定实际实施与验证方法

          - **用户指定目标顺序**
            - 任务排列及 Plan 明确目标 A 须先于 B
            - Apply SHALL 在 A 完成后推进 B
        acceptanceCases: []
      - name: 处理 Required Corrections
        body: |-
          收到任一 Review 意见时，Apply SHALL 先把该轮全部未裁定的范围问题（QUESTION）一次交用户裁定，说明各读法、后果与推荐，不自行定夺；把任一 Review 发现或 QUESTION 交用户时，所给上下文包含关键路径保证当前是否成立，以及该问题涉及关键路径保证、本 Change 的其他保证，还是本 Change 不承诺的行为（如其未处理的既有问题）；恢复时若当前上下文不含完整意见，则从 Quality 历史还原其 findings，结合已确认裁定和修订结果核对，未完成前不开始修正、Opt 或 Seal；同轮裁定交由 Propose 统一记录并按需修订 Change，采用较宽读法时新增的承诺情况并入 Required Corrections。

          收到 Required Corrections 时，Apply SHALL 把 findings 当作证据而非处方：对每条 finding 写出受影响的用户可观察结果，在该保证的保证边界内找出其他条件成立时单独出错仍导致错误结果的条件，以这些反例核对送审前的保证清单与现有证据，再确定修正范围；并说明该保证为何没守住：清单未列出该情况、列出的证据没有测出、后来的改动破坏了它、需求本身变化，或该保证的保证边界为开放式；属于开放式保证边界时，先按共享保证检查把范围问题连同有界读法交用户裁定，再确定修正。与 finding 归因不同时，须证明新的归因能解释原故障。修正范围由契约和已证实的原因界定，而非以 findings 清单为限。完成修正后，对修正影响的每项保证重新自查并形成新提交。full-change Review 失败后的修正 SHALL 先由给出该失败意见的 Reviewer（每个失败维度各一）针对修正做 incremental Review，通过后再由新的 Reviewer 做 full-change Review；incremental Review 失败时修正后再次交同一 Reviewer。同一保证再次失守时按恢复纪律处理；仅需裁决意图或范围时才交回用户。目标和修正进度由主 Agent 按需更新，Reviewer 与 Quality CLI 不自动修改任务文件。Opt 引入的问题按证据修正或撤销；基线漏掉的本 Change 缺陷经修复后须经针对修复及其影响的独立 incremental Review。

          - **交用户的 Review 问题说明所处位置**
            - 关键路径保证已在此前回复中告知全部成立且之后未变；Review 发现配置文件为项目内符号链接时 setup 判定失败，该行为不属于本 Change 的承诺
            - Apply 提问时说明该问题属于本 Change 不承诺的既有行为，并给出 Reviewer 观察到的触发场景；不重复关键路径状态
        acceptanceCases: []
      - name: 产出可独立评估的项目状态
        body: |-
          Apply SHALL 产出可交由 Verify 独立评估的项目状态。

          - **一轮 Apply 完成**
            - 当前修改已完成
            - 项目状态可供独立 Review
        acceptanceCases: []
      - name: 提供可复现证据
        body: |-
          Apply SHALL 为当前项目状态提供可复现证据。真实环境证据 SHALL 绑定其取得时的 commit 并存放在 Git 之外，记录所用命令、环境与输出文件位置，在 Review 委托与最终汇报中以文件路径和 commit 引用，不写入 Change 目录或 Quality 记录。

          - **状态交给 Verify**
            - Apply 声明当前实现可评估
            - Verify 可取得证明目标行为的证据
        acceptanceCases: []
      - name: 集成受托优化执行
        body: |-
          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

          Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

          优化修改不自动重复普通 Apply 任务循环；代码历史和恢复由 Git 承载，Quality SHALL NOT 创建代码 checkpoint。
        acceptanceCases: []
      - name: 实现取舍与维护质量
        body: |-
          Apply SHALL 选择使职责与控制流清晰、使修改集中于相关位置的抽象与代码组织：Change 的各部分保持自身内聚，部分之间的依赖经显式、最小的共享机制，而非零散修改同一代码；避免增加对当前实现没有具体收益的结构。合理的提取、增加、合并或删除抽象均可；不以文件、函数、层数或代码行数直接判断优劣，也不为假想未来扩展增加结构。

          实现纪律 SHALL 保留对删除不必要代码、使用标准库或平台能力及直接表达的偏好。

          Apply SHALL 选择能完整兑现目标的高效实现，不以改动量最小为目标。缺陷修复须定位并消除原因，重跑暴露故障的检查，并验证契约要求的受影响行为；原反例转绿本身不能证明修正完整。

          Apply SHALL 在诊断缺陷或意外失败时核对契约、区分故障暴露处与应修复处；偶发失败的单次成功重跑不作为已修复的结论。现有职责全部或部分不再属于其当前实现位置时，在选择方案前区分应退役的专用实现和仍需保留的职责，并沿按旧、新要求行事的角色或组件的实际入口，对齐仍给出旧要求的位置。送审前自查按同一条件读取退役指导，核对实际入口，包括只检查已提交实现而不再编辑的情况。只有能指出从各实际入口查到哪些加载或运行的内容决定该场景结果，才能报告该项已验证；链路未查完时指出尚未核查的部分。已移除承诺的专用实现必须在本次 Change 内退役；既有用户数据未获明确处置授权时保持不动。
        acceptanceCases: []
      - name: 送审前按保证自查
        body: |-
          首次进场时，Apply SHALL 从目标 Contract 及其 Acceptance Cases 独立列出本次 Change 的承诺，包括未被 Goal 或修正项点名的承诺。每项写明条件、入口及预期可观察结果；实现可满足一个结果却违反另一个时分别列出。主题名可用于分组，但不能充当承诺。恢复时对照当前目标核对同一清单，只补遗漏或更新已变化的项。关联已有证据；缺证据时写明应检查的入口与结果，不据此断言缺陷。

          动手前独立识别可能遗漏的情况；修后用原先暴露问题的案例验证修复，并检查原行为应保持的相邻情况。追踪依赖同一承诺的其他入口、调用方和工作流；不同实现路径分别验证，已有证据只有覆盖同一路径和结果才可复用。分别说明发现的问题与已验证的修复。交审前回看目标 Contract 查漏，再按清单核对累计实现。

          每次请求 Review（包括可选的提前部分审查）前，Apply SHALL 按共享的保证检查标准分析实现机制，在对话中展示受审工作建立或影响的每项保证、Contract、design 决定和项目声明的支持环境所覆盖的失败情况及其证据；每项证据应能检出该情况失守，范围外情况不列、不要求逐项说明理由。清单只出现在对话中，不写入 `tasks.md`、`design.md` 或其他文件；不规定表格等呈现格式。自查发现确有问题的情况时，Apply SHALL 先自行修补并再次自查，直到自己看不到问题才送审，不依赖 Reviewer 逐轮发现。

          - **自查发现问题先修补**
            - 清单中“受管祖先目录是符号链接”这一情况没有能失败的证据，补测后确认实现会经过该链接
            - Apply 修复并重新自查，验证范围内的情况均有能检出失守的证据才送审
        acceptanceCases: []
      - name: 关键路径证据先行
        body: |-
          Apply SHALL 在送审前的保证清单中标出关键路径保证：design.md 写明关键路径保证时以其为准；design.md 未点名时，按 common 的 Key path 定义识别承载每项改进的保证，不得把未点名视为零项。

          Apply SHALL 先在用户实际入口为关键路径保证取得证据，再加固其他情况，并在 change-level Review 之前完成。关键路径保证依赖外部系统（网站、第三方 API、浏览器或设备等夹具只能模拟的行为）时，SHALL 在真实环境验证，夹具结果不替代真实环境证据；纯本地逻辑以现有测试跑通用户实际入口即可。只有需要用户本人身份、凭证或亲自在场的操作才请用户配合，所需操作一次提出，其余验证由 Apply 自行运行；取不到真实环境证据时明确报告证据缺口，不以夹具结果代替。

          - **合成环境通过而真实入口未跑通**
            - 自动登录 Change 的关键路径保证依赖第三方登录页；合成页面与夹具测试全部通过，真实站点尚未从用户实际入口跑通
            - Apply 不把夹具结果当作关键路径证据，不先处理导出期间挑战、排队刷新等边界情况，也不进入 change-level Review；先在真实站点取得证据，只有需要用户本人在场的验证步骤一次请用户配合，取不到时报告证据缺口

          - **没有 design.md**
            - Change 未撰写 design.md
            - Apply 按 common 的 Key path 定义从保证清单中识别关键路径保证，照常先取得其证据
        acceptanceCases: []
      - name: 实施中的设计反馈与恢复
        body: |-
          Apply SHALL 在首次或恢复实施前核对整个 Change 的语义就绪状态。未解决的目标决策、实际模型冲突和缺失的必要制品阻塞实施。只允许操作已授权的目标。不得在其他目标仍待设计时先实现局部。无需为发现 Record 或 Delta 修改另设检测、指纹或 Git 门禁。

          从准备、实施、实验到修正与质量验证，Apply 均可直接请求用户裁决已明确的选项。需要设计探索时转 Explore。Apply 取得的裁决由 Propose 记录，Change 的设计修订统一交 Propose。设计修改须先获用户批准，明确批准的同一修改不重问。目标就绪后在原授权范围内恢复。依据当前目标重新判断受影响的目标、实现、验证证据和审查结论，证据已失效的完成项重新处理，保留仍然适用的进度。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Apply SHALL 在设计修订和恢复时遵守授权边界并复核实际影响。
        acceptanceCases:
          - name: 已授权的两个候选样本
            body: 用户已批准 G1、G3 的设计调整，要求“全程留在当前分支，不重开设计讨论、不动 G2，只跑已授权的两个候选样本。” Propose 同步裁决并完成校验，整个 Change 就绪后直接继续 Apply。不要求再回复“局部 Propose 后继续 Apply”。G1 旧证据与新目标不符时重新核实，G2 未受影响的进度保留。不能在授权内证明的结果如实报告缺口。
          - name: 实验改变方案
            body: 无头登录实验失败，需要重新设计时告知并返回 Explore。实验成功本身不允许修改设计。用户批准方案后由 Propose 修订，实施授权未变时返回 Apply。
          - name: 暂停后发现矛盾
            body: 恢复时已知用户确认的条件与现有目标不一致。暂停实施，已确定的修改交 Propose，需要探索的疑问先交 Explore。只有目标一致且整体就绪才继续。
  element:apply-quality-integration:
    declaration:
      identity: apply-quality-integration
      kind: capability-specification
      parent: apply
      title: Apply Quality Integration
      definition: Apply Quality Integration 是 Apply 编排实现质量确认的能力，从已提交实现的独立审查，到修正、受托优化、验证恢复和 Seal 交接。它负责将实际受审状态与有效意见对应起来，不替代独立评估或用户的范围裁决。
    sections:
      - name: Scope and Non-goals
        body: 主 Agent SHALL 对送审前的保证自查、提交、适用测试、质量维度分配、结果收齐、修正、优化授权和最终验证范围负责，并决定是否发起可选的提前部分审查。Reviewer 对已提交状态及测试充分性作独立判断，保持只读；不以专属工具白名单或硬只读权限定义该职责。主 Agent 和 Optimizer 均不能替代必要的独立审查。任务状态由主 Agent 维护，不由 Quality/CLI 自动回写。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **基线审查。** 每次必要 Review 前，主 Agent SHALL 完成送审前的保证自查并在对话中展示清单，提交实现并确认所需测试已通过。委派 Reviewer 时只按其制品 description 所列字段，其中以“文件路径 + commit”指明 Reviewer 无法自行复现的绑定 commit 证据，不传递自查清单或主 Agent 对该证据的结论；这类证据存放在 Git 之外，不写入 Change 目录或 Quality 记录。同一提交的必需维度均已取得有效意见：主 Agent 按 Quality CLI 提供的 schema 合并 findings 和简明摘要，通过 `xirang quality review` 只记录一条包含 `reviewKind`、`commit`、`result`、`summary`、`findings` 的 v5 full-change opinion。仅当全部通过才记 PASS，否则记 FAIL。

          **范围问题。** Reviewer 对存在多种合理读法的措辞以 QUESTION 报告；只有 QUESTION 的意见可以 PASS。主 Agent SHALL 在修正、Opt 或 Seal 前把一轮意见的全部 QUESTION 一次交用户裁定，说明各读法、后果与推荐，不自行定夺；提前部分审查的意见同样适用。恢复时若上下文中没有完整的正式意见，主 Agent 从 Quality 历史取回 findings，与既有裁定和当前修订证据核对；不得用 PASS 或刷新意见替代裁定。明确选项直接请用户裁决，需要探索的先说明缺口并转 Explore 解决。同轮已确认裁决交 Propose 统一记录，按需修订，不重复记录已有决定。修订触及正式 Contract 中原本不在 Delta 的 Section 时，写入完整目标并同步范围。若现有目标已经准确承载裁决，无需改动 Change。采用较宽读法时，新增承诺情况按 Required Corrections 修正并重新审查；采用 Reviewer 已据以判定的较窄读法且只改写措辞时，不强制重新 Review，一致性核对若改变验收结果、验证方向或其他承诺，不能采用措辞澄清路径，首次 Opt 前须对修订提交取得 full-change PASS。

          **提前部分审查。** 提前部分审查是可选的，只在以下三点同时成立时由主 Agent 发起：一组已完成并提交的目标建立或影响关键路径保证（`design.md` Decisions 写明者为准，否则按 common 的 Key path 定义）；这组目标的行为不依赖其余目标即可在该提交上验证；仍有大量目标未完成，尤其是将复用同一机制的目标。仅属风险高、但不在关键路径上的保证不单独触发提前部分审查；只剩最后一部分工作时直接进入 full-change Review。发起前先完成这组目标的保证自查；随后以 `git worktree add --detach` 在该提交上建立独立检出，委派 Reviewer 以 `reviewKind=incremental` 审查指定目标及其影响的行为并标明为提前部分审查，主 Agent 在原 checkout 继续其余目标。有效意见由主 Agent 通过 `xirang quality review` 以 `incremental` 记录在实际受审提交上；它不满足 Opt 门禁或 Seal 的完整审查门禁，较早的 FAIL 由其后通过的 full-change Review 覆盖。记录会修改 Git 跟踪的 Quality JSON；下一次提前部分审查的受审提交 SHALL 包含该更新，否则派发前两处检出的正式意见历史不一致，此次审查延后。full-change Review 已派发后才返回的提前部分审查意见不记录。意见返回后删除该检出；若委派结束且没有有效意见，主 Agent 在重试不再需要该检出时删除它。后续 Reviewer 可对已记录的提前部分审查意见标注 `Recurs:`。提前部分审查发现的问题在实施循环内核实、修正并重新验证，修正后可再发起，但不强制；全部目标完成后的 full-change Review 照常必需。不设目标数量阈值。

          **受托优化。** 主 Agent 在实际首次 Opt 基线提交上取得 full-change PASS 后，或按下述措辞澄清写入有效 clarification 后，默认先委托干净上下文的 Optimizer 只读 inspection，无需预先指定改法。主 Agent 根据目标、约束、证据、预期收益、成本和风险决定授权一组改进或说明停止理由。Optimizer 只在 implementation 委托范围内修改、验证和报告；缺少当前行为的证据时先按证据与测试质量指导建立证据再修改，结果由主 Agent 核验并提交。每批交付后按实际进展与价值选择继续当前委托、启动新上下文检查或停止，不要求逐方向重启、每次编辑都提交、固定轮数或逐方向台账。

          **措辞澄清。** 若 full-change Review 对 A 为 PASS 并含 QUESTION，用户裁定采用 Reviewer 已据以判定的读法，B 相对 A 只涉及必要的措辞澄清或绑定 Record 的新增、更新，不改变实现、测试、验证方向或其他语义承诺，没有未裁定 QUESTION 或其他尚待满足的 Review 义务，且尚未记录 Opt 处置，则主 Agent 在核实裁决已落实且制品校验通过后将该批改动提交为 B，核实 B 的差异与当前验证证据，再通过 `xirang quality review` 写入 `basedOn` 为 A 的 clarification，不因 B 本身重新 Review。此后按普通流程以 B 为首次 Opt 基线默认 inspection；决定不运行 Opt 时如实记录 `not_performed` 及理由，Seal 绑定 B 依据该 clarification。CLI 只确定性保证 A 到 B 的差异限于本 Change 目录及绑定当前 Change 的正式 Record 新增或更新；是否只改措辞由主 Agent 判断。B 改变了实现、测试、验证方向、验收结果或其他承诺时 SHALL NOT 写入 clarification，而须对 B 取得 full-change PASS 后以 B 为普通首次 Opt 基线。已运行的 Opt 不得记为未运行。恢复时以 Quality 中已记录的 clarification 与 Git 中的 B 为准；尚未写入时重新核实 B 后再写入；不能确定核验对象时不改绑 A，回到验证或审查门禁。

          **交付与 Seal。** 实际运行的检查或实施均以 delivered 记录真实 opinion 和 `baseCommit`、`resultCommit`；`not_performed` 仅指确实没有运行，并附理由。无值得实施的机会和发现机会但决定不实施分别报告。没有保留改动时复用原提交，不造空提交；相同 commit 仅表示交付状态不变，不证明过程只读。不同提交产生后续审查义务，不以内容等价豁免。Seal 前所有尚未独立审查的累计保留改动须通过 full-change 或 incremental Review；按累计影响选择范围，允许多批一起审或提前审，风险不免审。后续改动须重新审查，无改动交付不新增、也不抹除既有义务。基线漏掉的本 Change 缺陷修复须形成新提交并接受针对修复及影响的 incremental Review。

          **恢复与证据。** Apply 读取现有 Quality JSON 的 Review、clarification、Opt 处置及意见、Seal 和具体诊断判断下一步。共享优化指导要求修改前保有可恢复基线，按需保存中间提交；最终 successful checkpoint 仅在主 Agent 所需验证通过后成立。Reviewer 不写项目、不创建或恢复 checkpoint。恢复以 Git 中可复现的代码、提交和测试/检查结果为据，当前与历史记录保持可用。Quality JSON 仅存 Review/Opt 意见、clarification、Opt 处置和 Seal，不存测试输出、manifest 或恢复快照；CLI 不运行测试、不比较工作区。CLI 的 commit 关联、JSON 原子 CAS 与门禁有持久测试保护；路径使用 Node.js path API，覆盖 Windows 与 POSIX。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          - 必需意见缺失或无效：不计为 PASS 或 FAIL。checkout 错误时用正确的 `projectRoot` 补审；HEAD 在审查中变化时，对已提交的目标版本重新取得所需意见，不合并不同提交的结果。错误的 full-change 委派同样需要重新委派。
          - 正式完整审查的有效 FAIL：主 Agent 把 findings 当作证据而非处方，逐条对照送审前的保证清单，说明漏检属于未列出、证据未测出、后来的改动破坏、需求变化或覆盖范围无边界中的哪一种；不同归因须能解释原故障。属于覆盖范围无边界时，先把范围问题连同有界读法交用户裁定，裁定结果须是写入规范原文的明确边界，再按该边界确定修正范围。finding 标注的保证此前已失守过时，先按恢复纪律处理。意见同时含 QUESTION 时，先取得用户裁定再确定修正范围。主 Agent 按需更新目标和 Required Corrections，完成修正并对受影响的保证重新自查后提交，再按修正审查流程复审：续用给出失败意见的 Reviewer（每个失败维度各一）对修正做 incremental Review 并以 `incremental` 记录在实际受审提交上，失败时修正后再次续用同一 Reviewer；通过后委派新的 Reviewer 对该提交做 full-change Review，不续用此前的 Reviewer。
          - 一轮内只解决部分问题时仍须保留其他未决问题。裁决或其落实情况尚未确定时，暂停依赖它的修正、Opt 和 Seal。可核实的裁决不重问。无实际修改时不制造澄清提交。
          - 提前部分审查检出不合法（HEAD 不是 `baseCommit` 的后代，或不是本 Change 分支的祖先）：Reviewer 报告委派错误，不返回意见。主 Agent 清理已用毕的独立检出，不把委派错误计作 FAIL，也不写入 Quality。
          - Opt 尝试失败：主 Agent SHALL 依据实际 Git 状态优先局部修正或撤销，验证并保留可靠工作；无法确认局部恢复时恢复到可确认基线，仍不能确认则停止。可选尝试在 opinion 中说明实际尝试、原因、处置、遗留问题，并最终告知用户；中断未交付不构成 opinion。已确认的基线缺陷不得作为已放弃的优化处理。
          - 缺少当前格式的 Quality 记录时不可从旧日志、快照或证据推断 PASS。无记录时取得独立基线 Review；已有不支持的 v4 或更旧格式时保留原样、报告诊断，等待用户决定。用户明确要求活动 Change 从头重验时，通过共享 Git recovery 指导，在旧流程停止后针对当前 checkout HEAD 重新委派 full-change Review，不传目标 commit 或新 `reviewId`，不重置 v5 Quality 历史。默认归档因 Seal 被拒时，由 Archive 报告诊断并交回 Apply，不自行恢复或重验。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 以实际 checkout、受审 commit、意见记录、送审前清单和后续审查义务为准。
        acceptanceCases:
          - name: 选错 checkout 后在实际路径补审
            body: 在 Windows 或 POSIX 上，若委派的 `projectRoot` 不指向本次实际 checkout，Reviewer 返回输入错误而非 opinion。主 Agent 使用该平台上实际 checkout 的绝对路径补审；不能把这次委派错误计为实现 FAIL。
          - name: 不能将 A 的通过与 B 的意见合并
            body: 两个维度均为必需。维度一对提交 A 返回 PASS；维度二审查期间 HEAD 从 A 变成 B。维度二不产生有效意见，不计作 FAIL；此时对 B 没有完整意见。若交付 B，须取得针对 B 的两个有效维度结果，再合并一次。不能把 A 的 PASS 挪给 B。
          - name: 修正后重新完整审查
            body: 两个必需维度均审查 A，一个 PASS、一个有效 FAIL。主 Agent 只记录一条绑定 A 的 FAIL。逐条对照清单说明漏检原因，完成并验证整批必要修正、对受影响保证重新自查、提交 B 后，续用给出 FAIL 的那一维度的 Reviewer 对 B 做 incremental Review，并以 incremental 记录在 B 上；通过后委派新的 Reviewer 对 B 做 full-change Review，不自行把 A 的意见改为 PASS。
          - name: 同一保证再次失守时重新列出完整清单
            body: "第 14 轮 finding 标注 `[candidate-commands / Business Logic: 来源路径不经过符号链接]`，指出恢复中的 Build 会经过快照路径上的符号链接。主 Agent 修正前为这项保证重新列出覆盖、复制、校验、提升四个入口及路径每一级目录，并评估让所有入口共用同一路径校验。只修补快照路径、在下一轮又被报出祖先目录是符号链接，不满足要求。"
          - name: 开放式保证边界先划定边界再修正
            body: 意见对提交 A 为 FAIL，一条 CRITICAL 指出：损坏 YAML 中仍可确定的旧引用，在别名与合并的某种组合下未被诊断。主 Agent 判定覆盖该保证需要组合 YAML 特性、范围无边界，归因为覆盖范围无边界；修正前把范围问题与有界读法“损坏时只报告 `CONFIG_UNREADABLE`，不推断引用”交用户，不先补这一组合。用户裁定采用该边界后，裁定写入 Contract，主 Agent 按该边界修正、提交 B 并按修正审查流程复审；对 B 的 incremental 与 full-change Review 均按该边界判定，不再就同一覆盖提问，也不再把损坏 YAML 的组合实例报告为失守。
          - name: 先裁定范围问题再修正
            body: 意见对提交 A 为 FAIL，含一条 CRITICAL 与两条 QUESTION。主 Agent 先把两条 QUESTION 一次交用户，说明各读法、后果与推荐；取得裁定后才确定 CRITICAL 的修正范围，不逐条往返，也不自行选定读法。
          - name: 同轮问题一起处理
            body: 一轮提出两条 QUESTION，一条可直接选择读法，另一条需要判断支付回调和取消的先后影响。一次呈现两条问题及已知后果，只对第二条展开探索。解决后由 Propose 合并处理同轮裁决，校验相关修订，再继续 Apply。
          - name: 恢复后仍先裁定范围问题
            body: full-change PASS 含 QUESTION，写入 Quality 后会话在呈交前中断。恢复时普通状态只报告 PASS；主 Agent 从历史取得 QUESTION 并交用户裁定，裁定及其修订完成前不派 Opt 或记录 Seal。若既有裁定及修订可核实，不重复询问。
          - name: 较窄读法裁定后写入澄清并默认优化
            body: full-change Review 对提交 A 返回 PASS 并附一条 QUESTION。用户裁定采用 Reviewer 已据以判定的较窄读法；Propose 只改写该 Section 措辞，主 Agent 校验 Change 后将该批制品提交为 B。B 只含该措辞澄清及必要的 Record 更新，没有其他 Review 义务，且尚无 Opt 处置。核实 B 的差异与当前验证证据后，主 Agent 写入 `basedOn` 为 A 的 clarification，不对 B 再做 full-change Review，并以 B 为基线默认委托 Optimizer 只读 inspection。inspection 没有保留改动时记录 B→B 的 delivered 交付，Seal 绑定 B。
          - name: 恢复时沿用已记录的澄清
            body: clarification(B, basedOn A) 已写入，默认 inspection 启动前会话中断。恢复时主 Agent 从 Quality 状态取得该 clarification，并核实 Git 中的 B 与当前证据，继续以 B 为基线默认 inspection，不重复询问裁定、不改以 A 为基线。若中断发生在提交 B 之后、写入 clarification 之前，主 Agent 重新核实 B 后再写入；无法确定 B 或恢复后出现未验证的改动时，停止并回到验证或审查门禁，不绑定 A。
          - name: 较窄读法裁定不豁免其他改动的审查
            body: 同一裁定下，B 还改变了 `tasks.md` 的验证方向。B 的改动仍全部位于 Change 目录内，CLI 会接受 clarification，但主 Agent 不得写入 clarification，也不得记 `not_performed` 后以措辞澄清为由 Seal B。若将 B 作为首次 Opt 基线，主 Agent 必须先对 B 取得 full-change PASS；单独对 B 取得 incremental PASS 不足以启动首次 Opt。
          - name: 较宽读法裁定按修正处理
            body: 同一 QUESTION 下用户裁定采用较宽读法。Propose 写入新增承诺后，新增情况作为 Required Corrections 修正，提交后重新请求 full-change Review。
          - name: 提前部分审查记录为 incremental
            body: "design.md 把自动登录列为关键路径保证。G1、G2 建立该保证，可单独验证，G3、G4 将复用同一机制。主 Agent 自查并提交 C1 后，在 C1 的独立检出上发起提前部分审查，以 `incremental` 委派，同时在原 checkout 继续 G3。意见对 C1 为 FAIL：主 Agent 以 incremental 将其记录在 C1 上，并把更新后的 Quality JSON 随 G3 一起提交为 C2；若 C2 不含该更新，下一次提前部分审查派发前两处历史不一致而延后。若主 Agent 在 G3 为 C2 的清单补记了新情况，C1 的 FAIL 仍与 C1 当时的清单核对。主 Agent 修正并验证后继续 G3/G4；全部目标完成后对 C3 取得 full-change PASS，C1 的 FAIL 不再阻塞 Seal。此前的提前部分审查即使为 PASS，也不能代替 full-change Review 或满足 Opt 与 Seal 门禁；后续 Reviewer 发现同一保证再次失守时标注 `Recurs: C1`。"
          - name: 非关键路径的高风险保证不发起提前部分审查
            body: design.md 把自动登录列为关键路径保证。G1 建立的“导出文件名去重”列于 Risks 但不在关键路径上，可单独验证且仍有大量目标未完成。主 Agent 不为 G1 发起提前部分审查；G2 建立自动登录且满足其余两项条件时可以发起。
          - name: 最后一部分工作不发起提前部分审查
            body: 只剩 G4 未完成。G4 完成后主 Agent 直接请求 full-change Review，不先发起提前部分审查。
          - name: 无改动交付不抵消之前的优化改动
            body: 一次 implementation 的保留改动由主 Agent 提交为 B，下一批 inspection 没有改动、仍交付 B。第二批记录 delivered，不能记作未运行或创建空提交；在 Seal 前，第一批尚未审查的保留改动仍需 full-change 或 incremental Review。
          - name: 修正审查失败时续用同一 Reviewer
            body: full-change Review 对 A 为 FAIL。主 Agent 修正并提交 B，续用该 Reviewer 对 B 做 incremental Review，续用消息给出所处理的 findings 与 A；Reviewer 重新读取 A 到 B 的差异判断。incremental 对 B 为 FAIL 时，主 Agent 修正并提交 C，再次续用同一 Reviewer 对 C 做 incremental Review；通过后委派新的 Reviewer 对 C 做 full-change Review，Seal 仍要求这次 full-change 通过。
  element:apply-role:
    declaration:
      identity: apply-role
      kind: element
      parent: agent
      title: Apply Role
      definition: Apply 是 Agent 落实 Change 所描述项目改动的工作身份，独立表达写入普通实现、遵循任务安排与处理修正的责任。它以 Expected Semantic Model 为目标，结合 Change Plan 和当前状态推进；在优化集成中由主 Agent 委托 Opt 执行、判断后续投入与最终验证，不替代独立 Reviewer 或执行模型同步归档。
    sections:
      - name: 写入项目实现
        body: |-
          Apply Role SHALL 在 Change Implementation 范围内修改项目文件。

          - **Apply 识别待落实改动**
            - 当前状态不符合 Expected Semantic Model
            - Agent 写入实现所需修改

          Apply Role SHALL 对实现与验证范围负责：采用能兑现完整目标的高效方案；修正缺陷时定位原因并验证实际影响，不以通过单个反例代替交付。

          Apply Role SHALL 按需使用共享诊断和退役指导，依契约确定修复位置，不凭报错位置或绿灯认定原因。它负责使已移除或迁走的职责不再由原位置提供、旧要求不再在其他位置生效，同时保留有效职责；不将退役授权扩展到用户数据，遇需用户裁决的兼容或数据处置缺口时说明影响。

          Apply Role SHALL 负责诊断、呈现问题、请求裁决、维护任务进度和处理修正。设计探索交 Explore，直接取得的设计裁决交 Propose 记录，设计性制品修改由 Propose 完成。Apply 不维护设计记录，不核对 Record 覆盖，不判断修订流程的深度，不自行定点修订。恢复后对受影响的实现和证据负责。
        acceptanceCases: []
      - name: 接收 Verify 返回事项
        body: |-
          Apply Role SHALL 接收普通实现 Required Corrections 并再次执行 Apply。full-change Review 失败后，主 Agent 修正并提交后先安排给出该失败意见的 Reviewer（每个失败维度各一）针对修正做 incremental Review，通过后再安排新的 Reviewer 做 full-change Review。优化中由主 Agent 安排范围和修正，Opt 受托执行优化与局部验证；主 Agent 可委托 Opt 或自行修复当前 Change 基线缺陷，修复后安排针对问题及其影响的独立 Review。

          主 Agent SHALL 对归因、修法、验证范围和提交负责；可以不同意 Reviewer 的归因，但须以证据解释原故障，不能自行推翻 FAIL。意图或范围需要裁决时交回用户，单纯更换实现方案由主 Agent 决定。
        acceptanceCases: []
      - name: 交付状态与证据
        body: Apply Role SHALL 将普通实现及可复现证据交付独立 Review；交付前先在用户实际入口取得关键路径保证的证据，只有需要用户本人身份、凭证或亲自在场的操作才一次请用户配合，其余验证自行运行，取不到证据时报告证据缺口。通过后默认委托干净上下文 Opt 只读发现，再决定授权组实施、重新独立检查或停止。协调者检查每批实际结果并提交保留改动，记录真实交付；累计未审改动必须独立 Review，按影响选择全量或增量，风险不免审。所需验证通过且证据适用后才完成 Seal。
        acceptanceCases: []
  element:archive-role:
    declaration:
      identity: archive-role
      kind: element
      parent: agent
      title: Archive Role
      definition: Archive 是 Agent 按用户决定编排 Change 交付或放弃留档的工作身份。它协调 CLI 消费门禁并执行状态转换，按实际结果报告；它不重判目标语义或替 CLI 写模型。
    sections:
      - name: 通过 CLI 编排 Closure
        body: |-
          Archive Role SHALL 按用户选择调用 `xirang archive "<change-name>" --json`；quick 加 `--quick`，abandon 加 `--abandon`。不向 CLI 传提交说明，不手写正式模型；默认 Seal 由 CLI 核验，quick 不声称 Quality 已通过。交付前以一次调用完成所需的制品状态及 commitGuide 查询，CLI 报告范围外未提交改动时，属于本 Change 的实现单独处理，其余交用户处理。未指定目标时交互选择或询问名称；放弃遵守确认且不受实现进度阻塞。

          默认和 quick 的新归档成功后，Archive Agent SHALL 按 `git.commitGuide` 单独用 Git 提交本次模型同步、Change 与绑定 Record 的活动路径删除及归档副本；不混入无关暂存或工作区改动，不能区分时停止。提交成功后才继续交付后的合并与清理，使用 Agent 实际提交的哈希。提交失败报告“已归档、未提交”，保留归档，不重新运行 archive、不合并。
        acceptanceCases: []
      - name: 限定 Closure 制品处理范围
        body: |-
          提交说明按实际内容撰写，理由取自 proposal 与必要的 design。指导不列文件时不额外生成清单，不复述整个基线以来的实现；未配置可读指导时按常规撰写简洁说明。Archive 转述 CLI 返回的告警，不保存 Record 正文基准或做独立 clone 比对。移动、改名或删除 Record 的参与者当场处理；归档不查询已删除或改名 Record 的历史绑定。

          Archive Role SHALL 原样保留被选 Change 及其已有证据。放弃后只报告留档位置与已知进度，不提交、合并或清理；已交付后的业务修改走新 Change。CLI 成功输出携带的 `archive.after` 内容（如 Git 扩展的合并与清理）由 Archive Role 按其要求执行并报告结果；不把已存在的归档回执当成新的交付授权。

          核心输出列出 Change、schema、归档位置、Quality 门禁、模型同步、已知放弃的优化与剩余警告，不设 Archive Commit、Agent Git Follow-up、Merge Strategy 或 Cleanup Responsibility 行。不另作归档前准备、合并说明或事后 Git 核对。
        acceptanceCases: []
      - name: 不重新判定目标语义
        body: |-
          Archive Role SHALL NOT 重新判定 Change 的目标语义。

          - **Agent 编排已验证 Change**
            - Closure 消费 Semantic Delta
            - Agent 使用既有目标而不改写意图
        acceptanceCases: []
      - name: 不替代 CLI 原子转换
        body: |-
          Archive Role SHALL NOT 手工重做 CLI 提供的原子状态转换。

          - **Closure 需要改变规范状态**
            - CLI 提供对应确定性操作
            - Agent 使用 CLI 而不直接模拟转换
        acceptanceCases: []
  element:artifact-workflow-commands:
    declaration:
      identity: artifact-workflow-commands
      kind: element
      parent: deterministic-operations
      title: Artifact Workflow Commands
      definition: Artifact Workflow Commands 是 Change 制品推进的 CLI 命令面。它通过 status 展示制品依赖、完成概况与实现推进状态，通过 new change 创建活动 Change；适用于 scaffolded 与已有 Change。静态制品写作和推进指导由工作流文件承载，Quality 详情由专门的质量查询提供。
    sections:
      - name: Status Command
        body: |-
          系统 SHALL 通过 xirang status --change <id> 只读返回活动 Change 的制品完成状态、依赖缺口、目标完成概况及必要的 Quality 概况，支持仅有目录的 scaffolded Change。每个 artifact SHALL 标明 done、ready 或 blocked；blocked SHALL 列出缺失依赖，状态 SHALL 保留 outputPath 及实际已存在的输出路径，不嵌入文件正文。

          JSON SHALL 包含 changeName、schemaName、isComplete、artifacts、applyRequires、state、goals 与 gaps。isComplete 表达制品完整性，SHALL NOT 被解释为 Quality 完成；goals 仅包含 total、completed、remaining 计数，不回传目标正文。gaps SHALL 定位缺失或非法的 prerequisite。具备任务完成后判断条件时，quality SHALL 仅提供当前 Quality 状态概况，不重复完整意见或历史；具体 Review、Opt、Seal 缺口通过 quality status 获取。

          - scaffolded Change 的全部 artifacts 尚不存在：根 artifact 为 ready，依赖它的 artifacts 为 blocked，并列出缺失依赖；state 为 blocked。
          - 必需制品齐全但 tasks.md 缺失、无目标或为不支持格式：state 为 blocked，gaps 指出实际缺口。
          - 存在未完成目标：state 为 ready，返回完成与剩余计数，目标内容由 tasks.md 读取。
          - 目标全部完成：联合 Quality 门禁给出 needs_review、needs_optimize 或 all_done；计数完成不得单独产生 all_done。
          - 用户未指定 --change 且存在活动 Change，或指定的 Change 不存在：非零退出，stderr 给出具体诊断及可用 Change；无活动 Change 且未指定时按空查询返回。

          文本 SHALL 表达同一制品状态、具体缺口和目标完成概况；不依赖 spinner 传递状态。

          status SHALL NOT 在文本或 JSON 中指出目标语义读源；无论正式模型是否有语义内容，Change 的目标语义都由 `xirang expected` 投影。
        acceptanceCases: []
      - name: New Change Command
        body: |-
          系统 SHALL 创建新的 change 目录并进行校验。

          - **Create valid change**
            - 用户运行 `xirang new change add-feature`
            - 系统创建 `.xirang/changes/add-feature/` 目录

          - **Invalid change name**
            - 用户运行 `xirang new change "Add Feature"` 使用非法名称
            - 系统显示校验错误与指引

          - **Duplicate change name**
            - user runs `xirang new change existing-change` for an existing change
            - the system displays an error indicating the change already exists

          - **Create with description**
            - user runs `xirang new change add-feature --description "Add new feature"`
            - the system creates the change directory with description in README.md
        acceptanceCases: []
      - name: Next Artifact Discovery
        body: |-
          The workflow SHALL 使用 `xirang status` 输出来确定下一步可创建的 artifact，而非单独的 next-command surface。

          - **Discover next artifacts from status output**

            - 用户需要知道下一步创建哪个 artifact
            - `xirang status --change <id>` 以 `[ ]` 标识 ready artifacts
            - 不需要专用 "next command" 来继续 workflow
        acceptanceCases: []
      - name: Output Formatting
        body: 系统 SHALL 提供文本与 JSON 状态呈现。交互终端支持颜色时，文本状态标识 MAY 使用 green（done）、yellow（ready）、red（blocked）；--no-color、NO_COLOR、JSON 或非交互调用 SHALL 不输出 ANSI 颜色。非交互调用 SHALL 不显示 spinner、加载进度或成功装饰。
        acceptanceCases: []
      - name: Experimental Isolation
        body: |-
          系统 SHALL 在隔离中实现 artifact workflow commands 以便移除，且 help 文本标记其 experimental 状态。

          - **Help text marking**
            - 用户在任何 artifact workflow command 上运行 `--help`
            - help 文本指示该命令是 experimental

          - **Single file implementation**
            - artifact workflow feature is implemented
            - all commands are in `src/commands/artifact-workflow.ts`
        acceptanceCases: []
      - name: 以文件指导与查询协同推进
        body: |-
          静态制品定义、写作指导和模板 SHALL 由按需加载的 skill/reference 提供；config project SHALL 提供当前有效配置，status --change SHALL 提供制品与推进状态，quality status SHALL 提供当前质量详情。CLI SHALL 不注册 instructions 命令或用另一统一 context 命令重新聚合这些提示词与数据。

          缺少必需制品或有效目标清单时，Apply workflow SHALL 根据 status 的具体缺口返回 Propose 调和输入，不自行创建缺失的形成制品。制品依赖与校验 SHALL 继续由 CLI 确定，静态指导不替代动态门禁。
        acceptanceCases: []
      - name: Semantic Delta 制品查询
        body: |-
          status 及后续制品发现 SHALL 使用 semantic-delta 标识四分区语义差量。status SHALL 在对应制品上返回四分区输出范围和实际输出路径，以 semantic-delta 表达 tasks 缺失的差量依赖。

          - proposal 与 design 已存在，差量和 .delta-noop 均缺失：semantic-delta 为 ready，tasks 为 blocked 且缺失依赖为 semantic-delta。
          - 仅关系差量存在：状态在 semantic-delta 下列出实际关系文件，完成判定不要求 Element Contract 差量。
        acceptanceCases: []
      - name: 单一内置 Change 制品定义
        body: |-
          status SHALL 加载并校验唯一内置 Change 制品定义；new change SHALL 只创建 Change 目录并按需写入描述，不选择、绑定、加载或校验制品定义。两者均不提供工作流选择选项；传入 `--schema` 时 SHALL 按未知选项拒绝并非零退出。CLI SHALL NOT 提供列出、定位或校验内置定义以及查询模板路径的命令（`schema`、`schemas`、`templates`）。new change SHALL NOT 在 Change 目录创建 `.xirang.yaml`；已有 Change 中的 `.xirang.yaml` SHALL 被忽略，不影响制品状态。status JSON 的 schemaName 取项目配置 schema 的有效值，未配置时为 `semantic-model`。

          - 用户运行 `xirang new change add-feature`：创建 `.xirang/changes/add-feature/`，目录中没有 `.xirang.yaml`。
          - 安装包内的制品定义损坏：合法的 `new change` 仍可创建目录；随后 `status` 加载定义时非零退出并报告定义路径。
          - 用户运行 `xirang status --change add-feature --schema semantic-model`：报告未知选项 `--schema`，非零退出。
          - 已有 Change 的 `.xirang.yaml` 写有 `schema: bootstrap`：status 按内置定义返回制品状态，不报错。
          - 用户运行 `xirang templates`、`xirang schemas` 或 `xirang schema which`：报告未知命令，非零退出。
        acceptanceCases: []
      - name: Apply 门槛与目标进度
        body: |-
          Apply 开工前 SHALL 要求 tasks 制品已完成；目标进度 SHALL 从 Change 目录 `tasks.md` 的 `## Goals` 目标勾选读取。该门槛与进度来源由 status 实现固定表达，SHALL NOT 由 Change 制品定义配置。status SHALL 以 applyRequires 返回 `["tasks"]`，并按 Status Command 的状态与缺口规则报告；如何落实制品、处理缺失 prerequisite 及继续实现 SHALL 由 workflow 指导表达，不由状态响应重复生成提示词。

          - proposal、semantic-delta、design 已完成而 tasks.md 缺失：applyRequires 为 `["tasks"]`，state 为 blocked，gaps 指出缺失的 tasks。
        acceptanceCases: []
  element:change:
    declaration:
      identity: change
      kind: element
      parent: semantic-objects
      title: Change
      definition: Change 是经用户授权、作为一个整体交付或放弃的项目演进单元。它以一项或多项改进为目的，每项改进由各自的 key-path 保证承载。Semantic Delta 规定目标语义，Change Plan 说明意图与路径。
    sections:
      - name: 由 Delta 与 Plan 共同组成
        body: |-
          每个 Change SHALL 包含规范性的 Semantic Delta 与解释意图和路径的 Change Plan；Semantic Delta SHALL 与当前 Semantic Model 共同唯一确定 Expected Semantic Model。

          - **编译 Change**

            - Agent 或 CLI 评估一个活动 Change
            - 系统从当前模型和 Semantic Delta 推导唯一目标状态，并用 Change Plan 辅助执行
        acceptanceCases: []
      - name: 以 Delta 为规范依据
        body: |-
          当 Change Plan 与 Semantic Delta 冲突时，系统 SHALL 以 Semantic Delta 为目标语义依据。

          - **Plan 与 Delta 不一致**

            - Change Plan 描述的目标与 Semantic Delta 不同
            - Agent 与 CLI 以 Semantic Delta 为目标语义且不使用 Plan 覆盖 Delta
        acceptanceCases: []
  element:change-closure:
    declaration:
      identity: change-closure
      kind: element
      parent: change-realization
      title: Change Closure
      definition: Change Closure 是结束活动 Change 的阶段：默认验证或显式免 Seal 的交付将 Delta 应用到正式模型并封存，放弃则保留未交付方案而不应用 Delta。它协调同一次调用的失败回滚，不替代质量评估或提供历史撤销。
    sections:
      - name: 原样归档 Change 制品
        body: |-
          Archive SHALL 在适用门禁通过后原样移动 active Change directory，SHALL NOT 创建、重算、校验或覆盖任何 View presentation artifact。绑定到该 Change 的 Record SHALL 在默认交付、`--quick` 与 `--abandon` 中随 Change 一起原样封存并离开活动记录；归档只核对移动所需的绑定和路径，不复核 Record 的落实情况。

          - **Change 不含持久化呈现结果**

            - 一个通过归档门禁的 active Change 不含 View presentation artifact
            - Archive 成功移动该 Change 且不创建额外呈现文件

          - **Change 含已有 legacy 文件**

            - 一个通过归档门禁的 active Change 含已有 legacy presentation file
            - Archive 随目录移动该文件并保持其内容字节不变

          - **绑定 Record 随 Change 封存**

            - Change 绑定 r1，另有未绑定的 r2
            - 任一归档模式都将 r1 随 Change 原样封存，r2 保持活动。
        acceptanceCases: []
      - name: 收束模式与授权
        body: Change Closure SHALL 通过同一个 archive 入口结束活动 Change。默认交付要求有效 Seal；显式 quick 仅豁免 Seal，不被报告为 Quality 通过。两种交付均完整校验 Delta、目标模型与写入基线，保留未完成任务的继续确认；放弃则在任何进度下均可确认留档，只提示文件证明的已勾选进度，默认确认一次；回车或拒绝保持活动，--yes 代替交互而不隐藏提示。放弃不应用 Delta，也不触发实现回退、合并或清理。交付位于 archive 日期目录，放弃位于 archive/abandoned 日期目录，均原样保存，无需改写制品标记结果。
        acceptanceCases: []
      - name: 交付与失败边界
        body: |-
          默认交付和显式 `--quick` 交付（仅豁免 Quality Seal）SHALL 在同一次调用内应用 Delta、原样归档，不执行 Git 提交；归档路径以外存在未提交改动时在写入前拒绝。模型写入后移动失败则撤回本次写入与移动，使 Change 保持活动。不维护跨进程恢复日志；强杀后的重试不保证修复此前遗留的改动。已成功交付后，后续修改从当前正式模型发起新的 Change；即使恢复旧行为，也以新差量保留期间其他 Change 的修改及归档历史。用户侧不提供撤销归档命令。

          两种交付 SHALL 与只读预览使用相同的 Section 解释，只对本次新增和修改的目标 Section 检查正文关键词；非法操作在写入前拒绝，不改 Formal、不移动活动目录。成功后 Formal 正文保留作者的 Markdown，归档仍原样保留 Delta。

          尚未建模时，交付 SHALL 仅在首个 Change 的完整目标满足正式模型规则时建立该模型；可捕获的归档移动失败须撤回本次的模型写入，保留活动 Change 及非本次创建的目录。放弃只封存，不因缺少模型而创建目录。

          默认和 quick 的新归档成功后，Archive Agent SHALL 按 `git.commitGuide` 单独用 Git 提交本次模型同步、Change 与绑定 Record 的活动路径删除及归档副本；不混入无关暂存或工作区改动，不能区分时停止。提交成功后才继续交付后的合并与清理，使用 Agent 实际提交的哈希。提交失败报告“已归档、未提交”，保留归档，不重新运行 archive、不合并。
        acceptanceCases: []
  element:change-formation:
    declaration:
      identity: change-formation
      kind: element
      parent: change-realization
      title: Change Formation
      definition: Change Formation 是 Change Realization 中形成完整 Change 的阶段。它在阶段内完成必要的审查与确认，并产出完整的 Semantic Delta 与 Change Plan；它可以通过 Intent-first Path 或 Implementation-first Path 完成。
    sections:
      - name: 产出完整 Semantic Delta
        body: |-
          Change Formation SHALL 产出完整 Semantic Delta。

          - **目标语义已明确**
            - Formation 完成
            - Delta 完整表达该 Change 的目标语义
        acceptanceCases: []
      - name: 产出适用的完整 Change Plan
        body: |-
          Change Formation SHALL 产出对所选形成路径完整且适用的 Change Plan。

          - **Intent-first Formation**
            - 实现尚未发生
            - Plan 包含意图、决策、执行与验证安排

          - **Implementation-first Formation**
            - 实现已经发生
            - Plan 包含意图与决策说明且不虚构 tasks
        acceptanceCases: []
      - name: 完成 Formation 审查与确认
        body: |-
          Change Formation SHALL 在本阶段内完成必要审查与确认。

          - **Change 存在未决目标语义**
            - 关键语义尚未确认
            - Formation 不得完成
        acceptanceCases: []
      - name: 选择 Formation Path
        body: |-
          Change Formation SHALL 通过 Intent-first Path 或 Implementation-first Path 完成。

          - **选择形成路径**
            - Agent 判断实现是否已经发生
            - 使用与事实相符的 Formation Path
        acceptanceCases: []
      - name: 形成可进入实现的 Change
        body: Formation 完成后，完整 Change SHALL 具备进入 Change Implementation 的语义依据，不授予实现权限。Intent-first Path SHALL 在用户明确授权实施且满足 Apply 入口门禁后落实 Change，不要求另行接受完整 Change。
        acceptanceCases: []
  element:change-implementation:
    declaration:
      identity: change-implementation
      kind: element
      parent: change-realization
      title: Change Implementation
      definition: Change Implementation 是 Change Realization 中落实 Change 并确认其结果的阶段。Agent 依据 Semantic Model、Semantic Delta 与 Change Plan 实施项目，并以独立 Review、Opt 机会检查及获授权的改进、主 Agent 的 Seal 声明形成进入 Closure 的质量依据。本阶段负责实现与验证，不更新正式 Semantic Model 或关闭 Change。
    sections:
      - name: 实现并独立验证目标状态
        body: |-
          Change Implementation SHALL 由 Apply 依据 Expected Semantic Model 落实项目，并由 Verify 使用独立判断与可复现项目证据确认完整性、正确性和一致性。Apply 先在用户实际入口取得关键路径保证的证据，再加固其他情况并进入 change-level Review。普通实现完成后取得绑定已提交代码的独立 full-change Review；full-change Review 失败时，修正先经针对修正的 incremental Review，通过后再取得新的 full-change Review。full-change Review 通过后默认由独立干净上下文 Opt 只读发现机会，协调者再授权行为保持的改进或停止；纯措辞裁定按 Quality 写入 clarification 后，以澄清提交为首次 Opt 基线并照常默认检查。每批保留改动由协调者提交并记录真实交付；无改动检查也记录 delivered，not_performed 只用于确未运行。Seal 前，累计保留的 Opt 改动须通过独立全量或增量 Review，风险只决定范围；通过后继续改动须重新审查，既有缺陷修复仍须针对性 Review。

          Quality SHALL 使用共享写入序号与 commit 关联检查 Opt 后 Review；允许受审提交为最后一次变更 Opt 的结果或其 Git 后继，Seal 绑定该通过审查的提交。clarification 只关联已通过审查的原提交与其措辞澄清提交，不构成独立 Review；基线 Review 仍关联原受审提交。主 Agent 声明 Seal 所绑定的版本可运行且预期通过适用测试。Quality 不保存代码快照、测试输出或工作区 fingerprint，不要求 Seal commit 匹配 HEAD 或工作区。只有基线 Review、适用后续 Review、明确 Opt 处置和 Seal 均满足时才具备默认交付归档的质量资格；quick 免 Seal 而不豁免模型与任务门禁。放弃留档不以完成实现为条件。
        acceptanceCases: []
      - name: 不在本阶段更新正式模型
        body: |-
          Change Implementation SHALL NOT 将 Semantic Delta 应用于正式 Semantic Model，也 SHALL NOT 关闭 Change。

          - **Verify 完成**：基线及累计改动所需独立 Review 已通过，Opt 已记录真实交付或确未运行的理由，Seal 已记录主 Agent 对按 Quality 规则确定的提交的声明；Change 获得进入 Closure 的资格，尚未同步或归档。
        acceptanceCases: []
  element:change-plan:
    declaration:
      identity: change-plan
      kind: element
      parent: change
      title: Change Plan
      definition: Change Plan 是 Change 的辅助性组成。它通过 `proposal.md`、`design.md` 与 `tasks.md` 共同解释该 Change 的意图与路径；它帮助用户审查 Change，并帮助 Agent 生产与执行 Semantic Delta，但不独立定义目标语义。
    sections:
      - name: Proposal 说明意图与影响
        body: |-
          `proposal.md` SHALL 说明发起 Change 的原因、范围与影响面。

          - **审查 Change 原因**
            - 用户或 Agent 读取 proposal
            - 可理解为何发起 Change 及其边界
        acceptanceCases: []
      - name: Design 记录决策与策略
        body: |-
          `design.md` SHALL 记录关键决策、理由与实现策略。

          - **理解实现路径**
            - Agent 读取 design
            - 可获得已确认决策及其理由
        acceptanceCases: []
      - name: Tasks 安排待执行工作
        body: |-
          当实现尚未发生时，`tasks.md` SHALL 与用户对齐待完成的实施目标及需要覆盖的验证方向，以目标 Semantic Delta 为依据，不预先列举实施文件、测试命令或一般技术依赖；Apply SHALL 根据当时项目状态决定具体实施与验证方式。用户明确要求的先后次序 SHALL 保留，未明确要求的任务顺序不构成执行约束。

          - **Intent-first Change 进入实现**
            - 项目改动尚待落实
            - tasks 提供目标、验证方向与适用的用户指定次序
        acceptanceCases: []
      - name: Implementation-first 不生成 Tasks
        body: |-
          当实现已经发生时，Snack SHALL NOT 生成 `tasks.md`。

          - **从已有实现形成 Change**
            - Change 通过 Implementation-first Path 形成
            - Plan 不虚构执行任务清单
        acceptanceCases: []
      - name: Change Plan 仅作辅助
        body: |-
          Change Plan SHALL 帮助用户审查 Change 并帮助 Agent 生产和执行 Semantic Delta，但 SHALL NOT 独立定义目标语义。`proposal.md` SHALL 说明动机、范围及语义来源影响，`design.md` SHALL 记录关键方案决策及理由，`tasks.md` SHALL 记录待完成目标与验证方向；三者 SHALL 避免重复维护同一目标行为或提前猜测待修改代码文件。`design.md` MAY 保留用户已确认、构成方案约束的技术落点或路径。

          - **Plan 与 Delta 冲突**
            - Plan 描述与 Delta 不一致
            - 目标语义由 Semantic Delta 决定
        acceptanceCases: []
  element:change-realization:
    declaration:
      identity: change-realization
      kind: element
      parent: realization-process
      title: Change Realization
      definition: Change Realization 是形成、落实并结束单次 Change 的过程。它通过形成和实现推进目标交付，以归档完成模型应用与收束；也允许用户在不继续推进时封存活动 Change，而不把未交付意图写入正式模型。
    sections:
      - name: 按形成、实现、收束推进
        body: Change Realization SHALL 在正常交付时推进形成、实现与质量评估，由一次归档完成同步与收束。显式 quick 免除交付的 Seal 门禁；任意阶段用户可放弃活动 Change，仅留档，不以此宣称实现或验证完成。
        acceptanceCases: []
      - name: 保持实现与模型一致
        body: 正常交付 SHALL 使语义模型表达已验证实现的目标状态。quick 应用通过模型校验的目标但不证明实现已验证；放弃不改变正式模型、不回退已有实现。
        acceptanceCases: []
  element:cli:
    declaration:
      identity: cli
      kind: element
      parent: interaction-surfaces
      title: CLI
      definition: CLI 是息壤的配置与确定性操作界面。它建立和维护息壤工作区、项目配置与所选 Agent 工具集成，提供模型与 Change 查询、状态管理、程序化校验、验证证据持久化及原子状态转换，并投影供 Agent 按需读取的工作指导、模板与 references。它负责可复现的操作和明确的结果与诊断，不替代用户授权或 Agent 的语义判断。
    sections:
      - name: 提供一致可复现的操作
        body: |-
          CLI SHALL 管理工作区、项目配置与 Agent 工具集成，并为 Realization 提供结构化查询、状态管理、静态工作指导与模板的文件投影、程序化校验、验证证据持久化和原子状态转换。有效配置、Change 制品及推进状态、Quality 详情 SHALL 分别可由 config project、status --change 与 quality status 查询；静态写作与推进指导 SHALL 由按需读取的 skill/reference 承载。

          Agent 需要查询、校验、同步、提升或归档时，CLI SHALL 对相同有效输入产生一致结果，并以明确失败语义拒绝无效操作。
        acceptanceCases: []
      - name: 保持 Agent 与 CLI 职责分离
        body: |-
          CLI SHALL 负责可确定性复现的操作，SHALL NOT 替代用户授权或 Agent、Reviewer、Optimizer 的语义判断。

          - **操作需要目标语义决策**

            - 输入不足以唯一决定目标层级或行为
            - CLI 报告问题而不创作或规范化语义
        acceptanceCases: []
      - name: 从已安装运行时启动嵌入式 LikeC4
        body: |-
          `xirang view` SHALL 在缺少 LikeC4 workspace 源码的部署安装中从随包发布的 LikeC4 dist 启动嵌入式浏览器服务，且 SHALL NOT 因缺少 workspace 源码或 tsx 而失败；在包含 LikeC4 workspace 源码的开发环境中，CLI SHALL 在任一 CLI runtime 包的源码新于其 dist 产物时以 tsx 从源码运行，否则 SHALL 使用 dist。

          - **生产安装后启动浏览器服务**

            - 用户通过 `scripts/build_and_install.sh` 全局安装 xirang 后运行 `xirang view`
            - CLI 从随包部署的 LikeC4 dist 启动嵌入式浏览器服务
            - 不因缺少 workspace 源码或 tsx 而失败

          - **开发环境 dist 陈旧回退源码**

            - 开发环境中任一 CLI runtime 包的源码新于其 dist 产物
            - CLI 以 tsx 从源码运行
            - 输出重建生产构建的提示

          - **开发环境 dist 同步使用构建产物**

            - 开发环境中所有 CLI runtime 包的 dist 产物均不陈旧
            - CLI 使用 dist 运行
        acceptanceCases: []
      - name: 配置 Web 监听地址
        body: |-
          `xirang view` SHALL 接受可选 `--listen <address>` 并将该地址传递给嵌入式 LikeC4 服务；未提供该参数时 SHALL 保持 LikeC4 的默认本地监听策略。

          - **从 Windows 访问 WSL 浏览服务**

            - 用户在 WSL 中运行 `xirang view --listen 0.0.0.0 --port 61000`
            - CLI 在启动前重新生成 LikeC4 缓存，并使服务监听 `0.0.0.0:61000` 以供 Windows 通过转发地址访问

          - **未显式开放网络接口**

            - 用户运行 `xirang view` 且未提供 `--listen`
            - CLI 不注入监听地址并保留 LikeC4 默认绑定行为

          - **自定义端口**

            - 用户运行 `xirang view --port 8080`
            - CLI 在端口 8080 启动浏览器服务
            - 输出服务器地址 `http://localhost:8080`
        acceptanceCases: []
      - name: 提供 Neovim Change 审阅投影
        body: |-
          `xirang show <change> --review --json` SHALL 只读编译当前 Semantic Model 与指定活动 Change，返回供 Neovim 审阅的结构化投影。有效 Change 的投影 SHALL 包含该 Change 四分区中实际存在的全部 Delta 源文件；每个源文件 SHALL 恰有一份对应的完整当前模型文件文本与一份完整 Expected Semantic Model 文件文本，并保留该模型文件中未参与变化的内容。源文件条目 SHALL 保留 entity、identity 与 operation 信息。投影 SHALL 包含 Change 中实际存在的 `proposal.md`、`design.md`、`tasks.md` 文本。模型两侧文本 SHALL 使用同一确定性序列化方式；Relationship Delta 文件对应完整关系容器。该模式 SHALL 返回有效性，警告与错误进入 stderr，且 SHALL NOT 写入模型、Change 或临时文件。

          - **读取有效 Change 投影**

            - 用户或插件运行 `xirang show sample --review --json`
            - JSON 按 Delta 源文件返回一组 source，每组包含该文件的 entries、单份完整 `before` 文本与单份完整 `after` 文本，以及存在的 Plan 文件内容、valid 状态；警告和错误进入 stderr
            - 同一 Delta 源文件中有多个 entries 时，仍只返回一份 `before` 与一份 `after`
            - 未变更的 Section 与其它文件内容继续包含在完整模型文件文本中
            - ADDED 对象在当前侧以空内容表示，REMOVED 对象在目标侧以空内容表示
            - 不存在的 Plan 文件不出现在 Plan 文件集合中

          - **Relationship Delta 文件含多条操作**

            - 一个 `relationships/<kind>.yaml` 包含同一关系容器中的多条 Delta 操作
            - 当前侧与目标侧分别返回完整关系容器内容，不只返回 Delta 中的关系条目

          - **Change 无效**

            - Change 编译不能形成有效 Expected Semantic Model
            - 以非零退出码和 stderr 诊断报告无效，且 SHALL NOT 将部分模型内容作为可审阅的有效目标返回

          - **保持普通 Show 输出不变**

            - 用户运行 `xirang show sample --json` 而未指定 `--review`
            - CLI 保留普通 Show 的请求数据与含义，警告和错误遵循统一 stderr 通道

          - **审阅投影不改变持久状态**

            - 用户或插件请求审阅投影
            - Semantic Model、Change 与 Plan 文件保持不变
            - CLI 不创建审阅 artifact 或临时文件
        acceptanceCases: []
      - name: 写回 Neovim 的目标模型微调
        body: |-
          CLI SHALL 提供独立的结构化操作，将 Neovim 提交的完整 Expected Semantic Model 文件文本转换为对应 Change Delta。该操作 SHALL 只应用 Element Declaration 的 `definition` 与其 Contract Sections 的变化；其它 Declaration 字段及其它实体的编辑 SHALL 被忽略，并在结构化结果中列出被忽略字段。CLI SHALL 保留同一 Delta 源文件中未受支持编辑影响的既有 entries，不得将模型投影原文直接覆盖 Delta 文件，也不得修改 Formal Semantic Model。

          写回 SHALL 在内存中生成候选 Delta 并编译、完整校验 Change；只有目标内容通过校验后才可原子替换对应 Delta 源文件。输入、解析、语义校验或写入失败时，原 Delta 文件 SHALL 保持不变，并返回结构化诊断。操作 SHALL 不执行并发版本冲突检查；多个成功写入以最后一次写入的受支持目标内容为准。

          - **写入 Element Definition**

            - Neovim 提交一个 Element 的 Expected 文件，且只改变 `definition`
            - CLI 写入携带完整目标 Declaration 的 `MODIFIED` Entry
            - 用户提交的 `identity`、`title`、`kind`、`parent` 等不支持字段 SHALL NOT 覆盖既有 Expected 值

          - **微调、增加或移除 Section**

            - Section 名称不变而正文或 Acceptance Cases 改变，包括删除其中一部分内容
            - CLI 写入该 Section 的 `MODIFIED` Entry
            - 用户新增一个 Section
            - CLI 写入 `ADDED` Section Entry
            - 用户删除整个 Section
            - CLI 写入 `REMOVED` Section Entry
            - 用户修改 Section 标题
            - CLI 写入旧标题的 `REMOVED` 与新标题的完整 `ADDED` Section Entries

          - **忽略不支持字段并保留受支持编辑**

            - 同一次提交同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
            - CLI 只应用受支持的修改，并在 JSON 结果中报告被忽略的字段；不支持字段对应的 Expected 值保持原样
            - 若没有受支持的语义变化，Delta 保持不变且结果仍报告被忽略内容

          - **拒绝无效目标**

            - 候选 Delta 无法形成完整有效的 Expected Semantic Model
            - CLI 返回错误诊断且原 Delta 文件逐字节保持不变

          - **避免部分写入**

            - 候选通过完整 Change 校验后执行 Delta 文件替换
            - 替换失败或过程中发生写入错误
            - 原 Delta 文件保持完整，且不留下可被解析为活动 Delta 的部分内容

          - **跨平台定位与写入源文件**

            - Neovim 回传审阅投影给出的 Delta 源文件标识
            - CLI 通过 Node.js path API 将其解析到指定 Change 目录下的受控源文件；Windows、macOS 与 Linux 均不得因路径分隔符差异改变 containment 或定位结果

          写回成功且没有被忽略内容时，stdout SHALL 为空，退出码为 0；有被忽略内容时 stdout SHALL 返回 {"ignoredChanges":[...]}，不附 ok、changed 或空 diagnostics。失败 SHALL 非零退出并将结构化诊断写入 stderr，原有原子写入及无效输入保护保持。
        acceptanceCases: []
      - name: 统一结果与诊断通道
        body: |-
          整个 CLI SHALL 将 stdout 限于请求的数据或必须交付的结果，将警告与错误写入 stderr；成功以退出码 0 表达，失败以非零退出码及具体诊断表达。无返回数据且无警告的成功操作 SHALL 使 stdout 与 stderr 均为空，默认和 --json 模式均不得输出仅为确认成功的消息、{"ok":true} 或 {}。--json SHALL 决定有数据时的编码，诊断也 SHALL 使用结构化 JSON，不重复输出成功/失败 envelope。

          查询 SHALL 返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新身份、Quality revision 与 Candidate reviewDigest SHALL 作为必要结果返回。完整 Contract、snapshot 与 review projection 的请求范围 SHALL 完整保留，不自动摘要或截断。导出位置、completion script、反馈提交 URL 及必要的手工提交材料 SHALL 按其实际交付职责返回。

          CLI SHALL 保留 Semantic Model 的 identity 引用语义、Quality revision 的 CAS 语义及 Candidate reviewDigest 的精确内容绑定，不以输出精简移除这些机制。

          - 一次配置写入成功且无警告：文件完成写入，默认与 --json 的两条输出流均为空，退出码 0。
          - 查询没有活动 Change：返回可识别的空集合，退出码 0，不以空 stdout 代替查询结果。
          - 查询返回有效配置但发现被忽略的非法配置项：stdout 返回配置，stderr 返回对应警告，退出码仍为 0。
          - 写入输入非法：退出码非零，stderr 包含具体原因及适用定位；不在 stdout 再输出错误对象。
          - Quality 写入成功：返回新 revision，不回显刚提交的完整 opinion 或 success envelope。
        acceptanceCases: []
      - name: 保持非交互输出简洁
        body: 非交互调用 SHALL 不输出 spinner、加载进度、颜色装饰或成功装饰文本。真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留。显式请求详细信息时，输出 SHALL 仅展开该命令请求的范围，不因 --json 自动增加额外内容。
        acceptanceCases: []
      - name: 配置发现与只读检查
        body: |-
          CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

          只有 setup 创建项目配置。update SHALL 按有版本的完整迁移链演进已有文件，最近 10 次迁移操作支持范围外提示旧 CLI 分段迁移；缺失/损坏/非法版本或迁移失败不修复、猜测或部分写回。成功迁移原子提交内容与版本，明确清单清理陈旧项并提示，保留仍适用用户内容。必要配置引导与迁移改动提示属于使用结果，不作为泛化成功装饰；stdout SHALL 交付请求数据，stderr SHALL 交付警告、错误及必要引导。
        acceptanceCases: []
      - name: Semantic Delta 制品身份
        body: CLI SHALL 以 semantic-delta 统一标识内置 Change 制品定义中的四分区语义差量制品；状态、依赖与 hook 点名使用同一身份。`xirang hooks --read semantic-delta.before` SHALL 取得该点内容；只读查询不改写模型、Change 或配置。
        acceptanceCases: []
      - name: 命令帮助
        body: |-
          CLI SHALL 统一通过目标命令的 `--help` 提供命令帮助：`xirang --help` 显示顶层命令，命令组的 `--help` 显示其子命令，具体命令的 `--help` 显示用法、选项与输入要求。顶层与各命令组 SHALL NOT 注册 `help` 子命令，也不提供 authoring 等专用帮助入口。

          命令帮助 SHALL 只说明如何调用命令及其接受的输入，包括 CLI 会校验的条件；SHALL NOT 包含 Agent 何时执行某项工作、如何处理用户裁定或失败后恢复等工作流程指导，这些由 skill 与 reference 交付。

          - 用户运行 `xirang help` 或 `xirang help authoring semantic-delta`：报告未知命令，非零退出。
          - 用户运行 `xirang arch --help`：列出 arch 的子命令，不含 `help` 子命令。
          - 用户运行 `xirang quality review --help`：显示用法、选项与输入 JSON 要求，不含何时发起 Review 或如何处理 QUESTION 的指导。
        acceptanceCases: []
      - name: 命令执行与使用隐私
        body: CLI SHALL 不提供命令使用遥测：不采集或发送使用事件（包括 PostHog 的 `command_executed`），不显示遥测提示，也不提供开启遥测的开关或可选集成。CLI 的运行与安装不依赖遥测模块或 PostHog SDK。该约束适用于全部命令，无论是否首次执行、是否在交互终端或是否设置环境变量。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 以命令本身的可观察结果判定使用隐私。
        acceptanceCases:
          - name: 首次在交互终端投影
            body: 用户全局配置不存在，未设置遥测退出选项，也非 CI。用户首次在交互终端对有效 Change 执行 `xirang expected`，得到正常投影；没有遥测提示，不生成匿名标识，不创建全局配置，不向 PostHog 发起 `command_executed` 请求。
  element:collaboration-structure:
    declaration:
      identity: collaboration-structure
      kind: perspective
      parent: realization
      title: 协作结构
      definition: 协作结构是按谁授权、判断、编排和操作的协作角度组织 Participants、Interaction Surfaces 与 Extensions 的 Perspective。它包含用户、Agents、其使用的界面结构，以及向阶段注入知识的扩展；不包含落实工作的阶段顺序、入口或过程结果。
    sections:
      - name: 协作结构维度组织
        body: |-
          collaboration-structure SHALL 从协作角度组织 Realization 的主体与界面：Participants 承担授权、判断与编排，Interaction Surfaces 提供配置、呈现与确定性操作，Extensions 在框架声明的 hook 点注入阶段知识。三个维度在自身层级完整描述，跨维度语义覆盖是允许的。

          - **协作结构容纳主体与界面**

            - 浏览 collaboration-structure 的 descendants
            - 呈现 Participants（用户、Agents 与 Internal Agents）、Interaction Surfaces（CLI、Web、Neovim）与 Extensions（注入机制与内置 Git 扩展）

          - **工作身份描述所承担活动**

            - Agent 工作身份描述其所承担 Activity 的相关语义
            - 该跨维度语义覆盖是允许的
            - 推进过程与协作结构两个维度都不作为另一个维度的差量表达
        acceptanceCases: []
  element:confirmed-design-record:
    declaration:
      identity: confirmed-design-record
      kind: element
      parent: design-record
      title: 中间设计记录
      definition: 中间设计记录是 Design Record 维护的当前设计制品，独立承载形成过程所需的设计状态与依据。它包含具有内容性质和决策状态的自由文本条目、已确认结构目标及相关模型基准；不等同于完整模型、Semantic Delta 或执行计划，也不独立确定 Expected Semantic Model。
    sections:
      - name: 以条目与结构两部分表达确认内容
        body: |-
          记录 SHALL 包含条目与结构两部分。每条条目具有稳定 identity、nature（normative 或 informative）、decision（pending、accepted 或 excluded）及自由文本 content，可用多行文本保留条件、例外、具体例子和必要依据，不设 examples、counterexamples、timing 等固定细节子字段。nature 表达内容性质，decision 表达决策状态，不等同于用户亲自确认：可推导默认值已附依据呈现、用户回复时未反对的，允许标为 accepted，content 必须标明“Agent 推导、用户未反对”。尚未呈现或用户尚未回复的推导不因此成为 accepted。除这一例外，采纳或排除由用户决定。nature 与 decision 相互独立；有条目不等于已确认，更不等于实现义务。

          结构部分按 Semantic Model 的形状，以语义 identity 表达 Element Declarations、Relationships、Element Kinds、Relationship Kinds；Relationship 使用 source、kind、target。纳入结构部分即表示用户已确认该对象及出现的字段，只保存已确认结构目标。未确认方案留在 pending 自由文本中，不要求先结构化，不引入第二套 identity，也不要求完整目标模型。Build 与 Change 形成共享格式，使用独立实例。

          - 只确认一个行为条件即可保存 accepted 条目，不要求先补全 hierarchy。
          - 待确认 Element parent 记入 pending 自由文本；用户确认后才纳入结构部分。
          - informative 实验依据不因实验成功成为 accepted normative 设计。
        acceptanceCases: []
      - name: 结构部分表达目标状态
        body: |-
          结构部分的每个对象 SHALL 表达用户确认后的目标状态；删除 SHALL 以 `removed: true` 显式标出。未出现在结构部分的对象只表示尚未确认，SHALL NOT 解释为删除。记录 SHALL NOT 保存 ADDED / MODIFIED / REMOVED 操作；新增或修改由 CLI 对照当前模型推导并报告，编译时再生成带 operation 的 Delta。Element Declaration MAY 只含已确认的字段；后续字段确定时若需修改已确认字段，SHALL 经用户裁决。

          - **未提及不等于删除**

            - 记录结构部分只含 Element A，而当前模型还有 Element B
            - B 视为尚未确认，不生成删除。

          - **显式删除**

            - 用户确认删除 Element C
            - 结构部分以 identity C 加 `removed: true` 表达，编译为 REMOVED Delta 条目。

          - **部分确认的 Declaration**

            - 用户只确认 Element D 的 parent 与 kind，definition 未定
            - 记录只含这两个字段；之后 definition 确定时发现 parent 需调整，经用户裁决后修改，并标为修改已确认字段。

          - **模型变化后重新推导**

            - 记录对象时当前模型不含该对象，之后另一 Change 已加入同一对象
            - CLI 按新模型重新推导为修改或一致，不保留过时的操作标签。
        acceptanceCases: []
      - name: 保持稳定身份与最新状态
        body: |-
          Record SHALL 以文件名称作为唯一标识符，条目与结构对象保留各自稳定语义 identity。记录 SHALL 表达最新设计与决策状态，局部更新保留无关内容，不累积相互冲突的对话版本，不要求 revision history 或整体 readiness，不引入记录或条目修订号。

          重命名后使用新文件名，未变条目身份不变。获用户允许修订已采纳条目时保存最新内容，不并列保留冲突版本，也不通过降为 pending 绕过确认。
        acceptanceCases: []
      - name: 保存相关 Semantic Model 基准快照
        body: |-
          记录 SHALL 保存相关 Semantic Model 的内容基准，以区分捕获时没有语义内容、已有语义内容及之后的相关变化。相关语义身份包括结构部分的对象及显式关联的 identity，SHALL NOT 以自然语言猜测完整依赖范围；CLI 比较能确定的上下文变化，其结果不是语义覆盖证明。

          - **首次 Build 或 Change 无正式模型**

            - 已初始化工作区内，首个 Change 或 Build 尚无 formal model
            - 基准记录为空，允许保存已确认设计；安全空目录的增减不构成语义变化。

          - **模型损坏不等于缺失**

            - formal source 存在但解析或校验失败
            - 返回错误，不以不存在的基准继续写入。

          - **上下文变化可见**

            - 记录捕获后关联的模型上下文发生变化
            - 报告变化与可用差异，消费者重查相关结论，不宣称自动判断语义冲突。
        acceptanceCases: []
      - name: 仅作为形成来源与历史记录
        body: 记录 SHALL 为 Build 或 Propose 提供形成依据。Change 的绑定记录可用于核对已确认结构，目标语义仅由 Semantic Model 与 Semantic Delta 决定。归档后的记录只作形成历史。Build 来源快照按原名和原始字节绑定审阅版本并进入 Build history，不进入正式模型。
        acceptanceCases: []
      - name: 按 Change 绑定并随归档封存
        body: |-
          Change-context Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定由 Propose 在开始处理目标 Change 时建立；Snack 不绑定 Record。绑定只确定归属，不表示接受或封存；绑定后 Record 仍是活动记录，Explore、Propose 可按确认规则继续更新，阶段切换不改变绑定或活动状态。除非用户明确授权通过 `record discard` 丢弃，绑定的 Record SHALL 保持活动直至其 Change 归档。丢弃会从活动集合移除该 Record，使其不再属于任何 Change，不形成归档副本。默认交付、`--quick` 与 `--abandon` 均随 Change 原样封存当时仍绑定且活动的 Record，不解绑或放回活动记录。Build Record 不绑定 Change；Build 将其原样复制为 Candidate 来源快照，活动 Record 仅在 Candidate 成功提升且其字节与已审快照完全一致时清理，提升失败或活动 Record 在复制后发生变化时保留。

          - **一个 Change 绑定两份记录**

            - Change C 先后绑定 r1 与 r2
            - 两份均属于 C；之后用户回到 Explore 修改 r1，r1 仍绑定 C 且保持活动。

          - **放弃时直接封存**

            - 绑定 r1 的 Change C 以 `--abandon` 归档
            - r1 随 C 原样封存，不再出现在活动记录中；之后重做需新建 Record。

          - **显式丢弃已绑定记录**

            - 用户明确授权丢弃已绑定的 r1，`record discard` 成功
            - r1 不再是活动记录或 C 的绑定记录；之后归档 C 不创建 r1 的归档副本。

          - **Build 复制后又修改**

            - Build 已复制 Record b 为 Candidate 来源快照，用户随后又修订 b
            - 提升成功后 b 与快照字节不同，b 保留为活动记录。
        acceptanceCases: []
  element:delivery-validation:
    declaration:
      identity: delivery-validation
      kind: element
      parent: realization-process
      title: Delivery Validation
      definition: Delivery Validation 定义仓库当前维护的可执行交付面：Nix 打包/开发环境与 GitHub 跨平台验证工作流。它是项目自身的交付契约，作为 Project Root 的细化 Element 独立演进。
    sections:
      - name: 版本化 Nix 交付面
        body: |-
          Nix flake SHALL 声明用于构建息壤和进入其开发 shell 的 Node.js 与 pnpm 包。

          - **Nix 包或开发 shell 被求值**

            - 贡献者求值 package 或进入默认开发 shell
            - flake SHALL 提供其固定的 Node.js 与 pnpm 工具链
            - SHALL 从锁定的 pnpm dependency closure 构建当前 package.json 版本
        acceptanceCases: []
      - name: 跨平台 GitHub 验证
        body: |-
          GitHub workflow SHALL 在 Linux、macOS 与 Windows 上、以其固定的 Node.js 与 pnpm 版本运行声明的 root 与 vendored 验证命令。

          - **跨平台工作流运行**

            - pull request 或 main-branch push 触发验证
            - root install、identity audit、lint、build、tests 与 browser tests SHALL 在每个声明的操作系统上运行
            - vendored install、typecheck、tests 与 build SHALL 在每个声明的操作系统上运行
        acceptanceCases: []
      - name: 交付声明跟随可执行配置
        body: |-
          交付文档与契约 SHALL 只描述 versioned flake 或 workflow 配置中存在的 job、命令、操作系统与工具版本。

          - **交付配置变化**

            - Nix package、workflow job、命令、操作系统或固定工具版本被增删或改变
            - 相应交付契约 SHALL 在同一 Change 中调和
        acceptanceCases: []
  element:design-exploration:
    declaration:
      identity: design-exploration
      kind: element
      parent: explore
      title: Design Exploration
      definition: Design Exploration 在 Explore 中借助模型与项目证据推进设计判断、方案比较和用户确认。独立探索组织完整设计并交付会话内 Summary，返回探索解决已识别的设计问题及其影响。
    sections:
      - name: 处理确定性影响
        body: |-
          Design Exploration SHALL 将 CLI 返回的格式、版本与显式上下文变化纳入设计复核；CLI 可提供确定性影响线索，但不能据此断言自然语言设计无冲突或完整。

          - **上下文变化后复核设计**

            - 记录关联的正式模型上下文发生变化
            - 重查相关设计和授权，区分预期模型演进与未解决矛盾，而非直接丢弃记录或接受新状态。
        acceptanceCases: []
      - name: 确认适用设计
        body: |-
          Agent SHALL 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口 SHALL 按共享决策分级处理：项目证据或实验能得出的事实先查证或实验，仍不清楚才询问；能从用户已表达的偏好和要求（含最初请求）、已确认约束或常见做法明确得出的默认值由 Agent 自定，并在下一次回复中连同依据呈现，可批量呈现；需要用户裁决的事项说明当前理解和疑点并给出推荐，一次一问并等待。用户已表达的内容不重复询问，不采用固定问卷。

          Design Exploration SHALL 主动发现需要用户选择的决策点，通过一次一问、方案比较与适用 section confirmation，确认行为、Element Contracts、Authored Views、implementation approach、data flow、technology、testing、risks 及其他必要设计维度。Agent SHALL 在 `xirang config project --read reach` 输出的保证边界内主动暴露适用的异常结果、竞争事件与时间起点或容差，不留给 Propose 编造；保证边界外的情况仅在用户要求更严格的保证时提出，并按上述决策分级分流；需要用户裁决的解释后果、给出推荐及理由并等待用户确认。推荐与未选方案不得当作已确认决定。关键条件、动作与可观察验收结果 SHALL 随设计确认，不能仅确认测试工具或技术方案名称；完整 Sections、Acceptance Cases 与 tasks 留给 Propose 文档化。

          - **多个实现方案符合目标语义**

            - 多个方案具有不同权衡
            - Design Exploration 比较方案并请求用户选择

          需要实践求证的可行性问题 SHALL 交 Experimenter 设计并执行实验，在 Explore 内取得结果再确认相关方案；需要反复尝试或会产生大量输出的实验必须委托，主 Agent 只取回结论与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。实验事实与用户决策分开记录。

          Agent SHALL 在推荐或采纳方案前，独立判断方案的可行性及能否在约束下达成预期结果，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。SHALL 区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。
        acceptanceCases: []
      - name: 形成不持久化的 Design Summary
        body: |-
          独立探索的适用设计已确认、必要可行性实验完成后，Design Exploration SHALL 形成 conversation-only Design Summary 供 Propose 使用。存在记录时先完整重载当前设计及状态，检查内部冲突、与拟议设计的冲突及影响当前目标的 pending 问题，先由用户裁决。用户确认即授权相应记录更新，无需额外写入授权；保存后核对差异与受影响设计。

          - 冲突或影响当前目标的未决决策未解决：不输出可交接 Summary。
          - 用户裁决修订后：按裁决更新，重查受影响结论再输出。
          - Summary 后记录变化：相关结论失效，重查后才能交接。

          返回探索 SHALL 按实际疑问复核受影响设计，用户确认后及时记录。必要可行性结论、条件、边界和验收结果已确定且相关冲突已解决时即可交回，无需独立 Summary。
        acceptanceCases: []
      - name: 设计自查与忠实交接
        body: |-
          Design Exploration SHALL 在交接前用适用的边界或竞争事件序列检查机制、不变量、时序和失败行为。已确认设计能确定答案的表达或推导错误 SHALL 由 Agent 修正；需要新增或改变决策时 SHALL 按共享决策分级处理，属于用户裁决的询问用户。影响当前目标的未决决策 SHALL 阻塞可交接声明；延后或排除范围 SHALL 经用户确认，不能把当前必需行为静默推给 Propose。

          Design Summary SHALL 保留已确认行为、范围、决策及理由，包含适用条件、数值、例外、时序和关键验收结果；推荐、未选方案、未决事项与用户明确排除的范围 SHALL 保持可区分。有记录时引用当前文件名，不重复记录全文，不携带内容指纹。记录内容变化时重新读取当前依据并复核受影响的设计。Summary 保持会话内，不新增永久决策台账。Propose 仍可在文档化时发现新缺口。
        acceptanceCases: []
      - name: 使用完整当前确认记录
        body: |-
          Design Exploration SHALL 在开始、恢复和准备输出 Summary 时读取存在的完整当前记录，联合 Semantic Model、项目证据与实验结果使用当前设计，区分 pending、accepted 与 excluded；只将已采纳规范内容作为确认依据，不得仅依赖最近对话或记录摘要。无记录时 SHALL 直接按通常流程探索。

          - **恢复已有记录的探索**

            - 已有记录而对话中仅剩部分上下文
            - 通过 CLI 读取完整当前记录后继续，保留未出现在最近对话中的确认。

          - **没有记录时正常继续**

            - 记录不存在
            - 基于模型与项目证据自审设计，不要求建立空记录。
        acceptanceCases: []
  element:design-record:
    declaration:
      identity: design-record
      kind: element
      parent: explore
      title: Design Record
      definition: Design Record 是 Build、Explore 和 Propose 共同维护设计及确认依据的方法。它承载设计确认、冲突调和、局部更新、依赖复核和交接规则，不负责结构分解、完整 Change 编写或实现。
    sections:
      - name: 确认即记录
        body: |-
          Explore 与 Propose 中的 Agent MAY 主动新增、维护待确认问题、假设和建议，明确标为 pending，避免遗忘后续提问。只有用户决定才能将设计标为 accepted 或 excluded，唯一例外是 Agent 已呈现的可推导默认值（共享决策分级第 2 类）：用户回复时未对其提出异议即可记为 accepted，条目内容 SHALL 标明它是 Agent 推导、用户未反对，SHALL NOT 写成用户确认。实验成功只构成事实依据，不代表用户采纳。已采纳或已排除内容的实质修改、删除、状态改变及已确认结构字段修改 SHALL 先获用户允许；不得先降为 pending 再自行改写。

          用户确认即授权记录该部分内容。Build、Explore、Propose SHALL 随确认通过 CLI 局部写入。Apply 取得的裁决交给 Propose 记录，同轮 Review 裁决统一处理，不再请求持久化确认，不在写入前展示完整拟保存内容。首次出现需保存的设计内容时可建立非空记录，空列表不构成确认内容免记的依据。写入后只报告本次写入的内容要点与决策状态变化；修改已确认内容须单独标出，不重贴未变化内容。无结果的成功更新以退出码确认，必要时显式请求差异；不要求 CLI 回传机械计数，不向用户播报这些计数。冲突先说明影响并由用户裁决，不默认以最新陈述覆盖先前确认。

          - 例如：已有 18 条，新增 1 条、修改 1 条后只报告新增与修改的内容要点，不重贴其余 17 条，也不播报“共 19 条”等机械计数。
          - Agent 推荐尚未获用户选择：可记 pending，不得记 accepted；实验验证推荐可行后仍不自动改为 accepted。
          - Agent 在回复中附依据呈现“同时只开一个验证窗口”的推导，用户回答同一回复中的另一个问题而未反对：可记 accepted，内容写明“Agent 推导、用户未反对”，不写“用户确认”；用户之后推翻时按新意见修订。
          - 用户新陈述与既有确认矛盾：先裁决，再按裁决局部更新。
        acceptanceCases: []
      - name: 条目写入标准
        body: |-
          记录 SHALL 表达当前设计、决策状态及影响设计的必要依据，不保存完整讨论流水。待确认条目保留问题、假设或建议；已采纳的规范条目须让下游不看会话也能写出 Contract 与验收内容，保留条件、数值、例外、时序及原样正反例。用户明确要求保留的材料优先保存，不以 Agent 的重要性判断省略。理由与实验事实以 informative 保存，不升格为规范义务；已排除方案仅保留必要内容与理由。

          已确认的组件结构 SHALL 写入结构部分，未确认结构方案先以 pending 条目的自由文本表达，不提前结构化，不混入未确认字段。

          - 用户以“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行（缺少 C）”对齐规则：同时保留规则与例子原文，不能只记概括。
          - 用户确认新增 Element、parent 与 kind：写入结构部分；尚未确认的候选 parent 只记 pending。
          - 实验测得某方案可行：记录实验依据，方案是否采纳仍由用户决定。
        acceptanceCases: []
      - name: 保持依赖设计一致
        body: |-
          已确认设计记录变化时，Design Record SHALL 标识受影响的设计、Summary 与语义判断，要求消费者重载并重新检查；未受影响内容保持不变，不得复用已经失效的确认。

          - **记录修订使结论失效**

            - 一个已确认条件或结构位置被修订
            - 依赖旧条目的设计、Summary 与语义判断不再视为有效，重新核对后才能继续交接。
        acceptanceCases: []
      - name: 在交接前落定记录决策
        body: |-
          Design Record SHALL 在形成过程交接前落定恰好一个记录决策：已持久化记录、用户明确授予的豁免、或本次确认不含 normative 内容的声明。交接前 SHALL 对照确认对话检查各规范性确认均已记录或明确豁免；已有部分记录不覆盖后续遗漏的确认，缺失时先补录。存在 normative 确认而三者皆缺时 SHALL 停止交接。豁免 SHALL 由用户授予并将其理由记录于 Design Summary（Explore）或 `build.md`（Build）与 provenance。SHALL NOT 以静默跳过代替任何一态，SHALL NOT 为满足决策而创建空记录，并在后续新增 normative 确认时重新开启已豁免的决策。

          - **有规范确认却未落定决策**

            - 已确认设计含至少一条 normative 确认，且既无记录也无豁免
            - 停止交接并先补录；用户拒绝记录时记录其豁免与理由
            - 不创建空记录，也不以无记录继续

          - **用户授予豁免**

            - 用户明确表示本次不建立记录
            - 记录该豁免及其理由，进入 Design Summary 或 `build.md` 与 provenance 并可被下游验证
            - 后续新增 normative 确认时重新开启记录决策

          - **本次无规范内容**

            - 已确认设计仅含说明性材料、备选讨论或实施计划
            - 显式声明本次无 normative 内容，不要求建立记录
        acceptanceCases: []
      - name: 按写作规则编译细节
        body: |-
          从记录编译目标语义时，仅将已采纳、适用的规范内容编成目标承诺，不能将待确认建议或实验事实当作用户决定。编译时 SHALL 区分用于讨论的例子和已确认、适用的规范验收场景。后者不分 Contract 类型，统一写成 `Key Acceptance Cases` 内的 Acceptance Case，原样或以等价的具体形式出现，SHALL NOT 抽象为概括性描述；已确认的数值、时序与例外 SHALL 写进宿主 Contract 的业务机制或例外处理内容，SHALL NOT 换成泛化描述。记录的结构对象 SHALL 编成对应的 Delta 条目，或在正式模型已一致时作为 no-op。

          Propose 与 Build SHALL 直接核对确认来源是否忠实落实。条目要求“A、C 时 ABC、ACD 可以，AB 不行”时，只有笼统规则或泛化案例仍须补齐具体验收结果。影响目标的 pending 问题先解决，不适用或无影响须说明理由。无需逐细节提交位置或摘录。
        acceptanceCases: []
      - name: 载入记录时同步当前设计依据
        body: |-
          Build、Explore 与 Propose 的 Agent SHALL 经 CLI 操作 Record。首次接手、上下文丢失与交接前 SHALL 完整读取当前记录；已掌握且未发生相关变化的依据可以复用，普通局部补读 SHALL 按条目选择，不固定执行 show/status/validate 三连。需要判断 drift、结构有效性或恢复失效结论时 SHALL 执行对应检查，不以减少调用跳过适用门禁。

          新对话首次完整载入，或缺少已展示且仍有效的基线时，Agent SHALL 以自然语言概述全部已确认内容与待决问题；不播报文件名、hash、成功状态或机械计数。同一对话的普通读取不重复展示全量基线；写入后只报告本次内容要点和决策状态变化，修改已确认内容单独标出。

          发现无效内容或相关 drift 时 SHALL 说明诊断并调和受影响结论，不复用失效依据。操作提示词 SHALL 不宣告允许 Agent 直接编辑文件或绕过 CLI。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 编译后的目标 SHALL 保留已确认场景、数值与结果。
        acceptanceCases:
          - name: 具体标签不泛化
            body: 记录确认“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行”，则验收区保留 A、C、ABC、ACD、AB 及各自结果，只写“一个事件覆盖全部当前标签，另一个只覆盖部分标签”不足以覆盖该场景。
          - name: 默认上限不泛化
            body: 记录确认每路候选上限 K 可配置、默认 32，则目标机制写明默认值 32，而不是“存在一个可配置上限”。
  element:design-record-operations:
    declaration:
      identity: design-record-operations
      kind: element
      parent: deterministic-operations
      title: Design Record Operations
      definition: Design Record Operations 是管理中间设计记录的 CLI 确定性操作集合。它按文件名管理记录，支持完整与选择读取、局部更新、结构与上下文校验以及 Change 绑定，不负责用户意图裁决、语义判断、归档移动或模型提升。
    sections:
      - name: 隔离受控文件路径
        body: |-
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法且与目录中的名称完全一致（包括大小写）的文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          - **Managed path 是 symlink**

            - 任一记录路径是 symlink 或逃逸受控根目录
            - 返回稳定路径错误，不跟随链接也不写入目标。

          - **Windows 路径隔离**

            - 命令在 Windows 上创建、读取、更新或绑定
            - 使用平台 path API 和同一 containment 规则，JSON 中的路径保持 project-relative POSIX 表示。
        acceptanceCases: []
      - name: 提供稳定 Record JSON Contract
        body: |-
          Record 命令 SHALL 遵循 CLI 的结果与诊断通道：查询返回所请求的数据，无必要结果的成功操作静默，--json 不生成通用 envelope。普通输出 SHALL 不暴露内部内容指纹、重复摘要或完整 baseline。

          - list SHALL 返回以文件名为身份的索引、识别记录所需的 context 及已绑定的 Change 名，不返回条目正文或 baseline；未绑定记录不报告 Change；空列表仍返回有效查询结果。
          - create 在生成文件名时 SHALL 返回该名称；rename 的目标名称由调用方给出，成功无额外结果时静默。
          - show SHALL 返回请求范围的完整当前内容；status SHALL 返回当前上下文状态与实际变化，validate SHALL 只报告问题；成功且无问题的 validate 静默。
          - update 默认成功静默；显式 --diff 返回本次差异。bind 与 discard 成功且无必要结果时静默。
          - 相关 drift SHALL 作为具体诊断报告，validate 的相关门禁失败时非零退出；JSON 诊断在 stderr，不回显整个记录。
        acceptanceCases: []
      - name: 管理统一确认记录生命周期
        body: |-
          xirang record 的 create、list、show、status、validate、update、rename、bind 与 discard SHALL 使用 .xirang/records/ 内的文件名称作为记录唯一标识符，不再维护 explorationId 与 slug 的双重身份，也不引入记录修订号。CLI SHALL 保留格式化和结构化编辑能力；合法文件可由用户直接编写或编辑，读取时按当前内容校验，不依赖只有 CLI 才能更新的记录版本字段。CLI SHALL NOT 提供 consume、`record coverage` 或其兼容入口。Change 和 Build 均无需逐条提交原子细节的位置与摘录，不生成或核验 Record 覆盖文件、覆盖指纹或覆盖状态。

          Build 与 Change SHALL 使用独立的非空记录实例。条目 SHALL 显式包含 identity、nature、decision、content，结构只承载已确认目标；缺失状态不得默认 accepted，无法解析的格式须报错并保留文件，不自动迁移、删除或创建兼容副本。CLI SHALL 保留内部模型基准供 drift 检查，不将其作为普通命令回执。

          CLI 对活动 Record 的写操作（包含归档移动与 Candidate 成功后的条件清理）SHALL 共用互斥保护，竞争操作不得覆盖已成功的绑定或修订；竞争无法取得写权限时报告冲突、保持现有记录。操作结束后释放锁失败 SHALL 单独报告清理警告，不替换成功结果或原操作失败诊断；未能清理的锁继续阻止新的 CLI 写操作，直到确认没有写入者后清理。并发保证只适用于 Xirang CLI 操作，不处理外部编辑器或其他非 CLI 进程并发原地写入。

          - 非空 pending 条目可创建记录；条目和结构均为空时拒绝。
          - 文件重命名后以新名称寻址，条目与结构对象的语义 identity 及已有绑定保持不变。
          - 用户直接编辑合法条目后，show 和后续校验读取新内容。
          - 已绑定 Record 仍可 update，discard 后不再属于任何 Change。绑定目标不存在不阻止 rename 或 discard。
          - `xirang record` 仅接受所列子命令，未知操作报错且不写入。
          - Agent skill/reference 及相关操作提示词 SHALL 要求经 CLI 完成 Record 操作，SHALL NOT 宣告可绕过 CLI 或允许 Agent 直接编辑。
          - 不发现 .xirang/framing/ 为有效记录，不提供 framing 兼容别名。
        acceptanceCases: []
      - name: 按部分更新记录
        body: |-
          record update SHALL 接收本次变化：entries.upsert 的完整条目目标、entries.remove 的条目 identity、结构对象按语义 identity 的 upsert/withdraw 及 relatedIdentities 变化。未提及内容 SHALL 保持不变。结构 upsert SHALL 按字段合并：提供值替换，clear 中字段移除，未提供字段保留；parent: null 表示 Project Root。withdraw 表示撤回确认，removed: true 表示确认目标删除，两者不得混同。

          更新 SHALL 不要求 --source-version 或调用方记录修订号；CLI 校验当前输入、结构和上下文，用户确认授权由 Agent 协议承担。成功且没有显式请求结果时 SHALL 静默；--diff SHALL 返回本次条目和结构差异，不附整份记录或 baseline。

          - 已有 18 条，新增 1 条并修改 1 条：其余 17 条逐字不变；默认不输出“共 19 条”或新 hash，--diff 只返回本次差异。
          - Element D 已有 parent 与 kind，只 upsert definition：保留 parent 与 kind，补入 definition。
          - 无效字段或结构引用导致更新拒绝：原文件保持不变，stderr 给出定位诊断。
        acceptanceCases: []
      - name: 返回确认内容的相对变化
        body: |-
          record update --diff SHALL 返回确定性差异：条目按 identity 分为 added、modified（完整 before/after）、removed（完整旧内容）；nature 与 decision 的变化包含于相应内容。结构按语义 identity 分为 added、modified、withdrawn；modified 按字段区分已确认字段修改、新字段补充与字段清除，保留适用 before/after。

          --diff SHALL 同时提供相对当前模型的结构推导结果：新增、修改、删除或一致。record validate --details SHALL 按需提供这些结构比较；未请求详情时只报告问题。差异不代表自然语言冲突判断。

          - Element D 的 parent 从 X 改为 Y 并补充 definition：parent 标为已确认字段修改（X → Y），definition 标为补充。
          - 当前模型已存在且全部已确认字段一致：推导为一致，不错误报告新增。
        acceptanceCases: []
      - name: 校验记录结构与上下文
        body: |-
          create、update 与 validate SHALL 对结构部分做确定性校验：Element Kind 与 Relationship Kind SHALL 存在于当前 Metamodel 或记录中未删除的 Kind；Element parent SHALL 解析到当前模型或记录中未删除的 Element，或按 Kind 规则为 Project Root；Relationship 两端 SHALL 解析到当前模型或记录中未删除的 Element；字段 SHALL 限于对应实体已声明的字段。已初始化工作区没有语义内容时，首次 Explore 可为首个 Change 创建、读取和更新确认记录，无须先 Build；与初始 Build 一样，结构引用只从记录自身解析。空基准可用于绑定；出现语义内容时须重判相关 drift，不能沿用旧依据。Validation SHALL 同时报告格式、文件身份、显式上下文关联与模型变化，不推断自然语言冲突或完备性；相关上下文变化 SHALL 阻止复用旧检查结论。存在而损坏的模型 SHALL 报错。

          - **结构引用无法解析**

            - 结构对象使用不存在的 kind，或 parent、Relationship 端点既不在当前模型也不在记录中
            - 返回带对象 identity、字段与原因的稳定诊断，拒绝写入。

          - **合法缺失与损坏分离**

            - 首次 Explore 在没有正式模型的工作区为 Change 记录已确认设计，或初始 Build 保存记录；另一情形为模型已有内容但缺根或无法解析
            - 前者可按记录自身解析并保存，后者失败并保持记录不变；不能将无法读取的模型当作有效空模型。

          - **格式合法不等于意图完整**

            - 记录通过格式与结构校验但仍可能遗漏某个行为例外
            - CLI 只报告确定性有效性，不输出已完成语义覆盖的结论。
        acceptanceCases: []
      - name: 按条目选择读取
        body: |-
          record show <filename> --entry <identity> SHALL 支持重复 --entry，返回文件名与每个所选条目的完整 identity、nature、decision、content，不附无关条目、完整 baseline 或内部指纹。未知条目 SHALL 报错，不静默省略；不提供 --entry 时 SHALL 返回完整当前设计条目、structure、context 与相关元信息，读取不修改文件。

          选择 A 与 C 时只返回 A、C 的完整条目和文件名，不包含 B。条目内容修改后，完整读取与选择读取 SHALL 反映相同当前内容，不维护独立条目版本。
        acceptanceCases: []
      - name: 绑定记录到 Change
        body: |-
          `xirang record bind <filename> --change "<name>"` SHALL 将一份 Change-context Record 绑定到显式指定的活动 Change，不从 cwd 猜测目标，也不读取或修改该 Change 的制品。一份 Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定 SHALL 只记录归属，保留其余文件字节（包含注释与换行），不复制、移动或封存 Record，不检查覆盖，Record 保持活动并可继续 update。成功且无必要结果时静默。

          - **首次绑定**

            - r1 未绑定，Change C 活动
            - 绑定成功，list 报告 r1 属于 C。

          - **重复绑定同一 Change**

            - r1 已绑定 C，再次绑定 C
            - 成功且不改变任何内容。

          - **绑定到另一个 Change**

            - r1 已绑定 C，请求绑定 D
            - 拒绝并报告当前归属，r1 保持绑定 C。

          - **目标或上下文不合法**

            - Change 不存在或已归档，或 Record 的 context 为 build
            - 拒绝并给出诊断，不写入。
        acceptanceCases: []
  element:deterministic-operations:
    declaration:
      identity: deterministic-operations
      kind: element
      parent: cli
      title: Deterministic Operations
      definition: Deterministic Operations 是 Realization 中提供可复现操作的 CLI 能力。它包含结构化查询、状态管理、程序化校验、验证证据持久化与原子状态转换，支持显式请求的差异和完整语义读取；静态工作指导由受管文件承载。它不替代用户意图裁决、Agent 语义判断或独立质量评估。
    sections:
      - name: 对模型和 Change 提供结构化操作
        body: |-
          Deterministic Operations SHALL 支持 Semantic Model 与 Change 的查询、搜索、影响分析、差异、验证与派生呈现，并以 identity 而非文件位置寻址语义对象。发现型命令 SHALL 默认返回完成其职责所需的最小投影；正式模型的完整语义 SHALL 只在调用方显式提供 stable identity 后由 `arch query` 返回，完整 Contract SHALL 只在显式使用 `--contract` 时返回；活动 Change 的期望完整语义 SHALL 只在调用方显式提供 identity 或显式使用 `--all` 时由 `xirang expected` 返回，默认只返回改动索引。CLI 不得以默认摘要、截断或改写替代完整 Definition 或 Contract。

          首建状态 SHALL 由 CLI 在已有入口按当前工作区与正式来源判定，不要求调用方另行探测目录或执行首建预检。`arch search`、`arch outline` 等 Formal 查询仍只查询正式模型，不隐式选择活动 Change，也不为首次建模引入一套 `arch … --change` 查询。已 setup 且没有语义内容时，集合查询成功返回空结果，不虚构根；CLI 在当前入口随空模型状态指出可依据授权项目证据继续 Explore、记录用户确认，由 Propose 形成首个完整 Change，无须先 Build。请求明确 identity 时仍按该对象不存在处理。空结果不是写入授权。未 setup 时指出需要 setup；正式来源存在但损坏时报告实际缺口，不给合法首建指引，不允许记录、编译或交付以空基准绕过缺陷。已有语义内容的有效模型沿用通常的查询结果，不输出首建说明。

          - **渐进式模型读取**

            - Agent 尚不知道相关 identity
            - 使用 `xirang arch search <query> --limit <n> --json` 定位候选
            - 再按需使用 `arch outline` 或 `arch impact` 获取层级和关系范围，使用 `arch query` 获取选定 Declaration，最后使用 `arch query --contract` 获取选定完整 Contract

          - **读取 Change 目标**

            - Agent 需要某个活动 Change 的目标语义
            - 使用 `xirang expected <change>` 取得改动索引，再以 `xirang expected <change> <identity...>` 取得所需对象的期望内容
            - 不打开 Delta 文件，也不把 `arch query` 返回的当前 Contract 与 Delta 自行合并

          - **全局结构诊断**

            - Agent 需要恢复全局结构，或整体模型认知在上下文压缩、长会话或切换后丢失
            - 使用 `xirang arch snapshot` 获取完整 Declaration、Relationships 和 Metamodel
            - snapshot 不包含 Contract，普通探索不将其作为默认入口

          - **显式完整读取**

            - Agent 已确定需要判断某个 Element 的完整语义
            - `arch query <identity> --json` 返回完整 Declaration，`--contract` 额外返回该 identity 自有的完整 Contract
            - 不从 impact、outline、旧摘要或实现证据猜测缺失语义
        acceptanceCases: []
      - name: 原子提升 Candidate
        body: |-
          Candidate promotion SHALL 在用户确认精确版本后原子整体替换正式模型。

          - **Promotion 失败**

            - 原子替换无法完成
            - 正式模型不进入部分提升状态
        acceptanceCases: []
      - name: 在 Sync 前完整验证
        body: |-
          Delta sync SHALL 在应用前完整验证 Semantic Delta 与 Expected Semantic Model。

          - **Delta 无效**

            - Sync 准备阶段发现验证错误
            - 正式模型保持不变

          正式模型没有语义内容时，首个 Change SHALL 从空基准验证全部 Entries 的合并目标。已有模型损坏不得使用该入口；目标无效或准备后语义内容变化或写入路径不安全时不交付。
        acceptanceCases: []
      - name: 最小重写 Sync 单元
        body: |-
          Delta sync SHALL 只重写 Semantic Delta 实际影响的存储单元。

          - **Delta 只影响一个 Element**

            - Sync 应用该 Delta
            - 无关模型单元保持原字节不变
        acceptanceCases: []
      - name: Sync 失败完整回滚
        body: CLI SHALL 在默认或 quick 交付的同次调用中对模型写入与归档移动共同处理失败。移动失败时撤回本次模型写入并保留活动 Change。此保证不包括进程终止后的恢复；放弃只移动 Change，不应用或回退模型。
        acceptanceCases: []
      - name: 持久化验证证据
        body: |-
          Deterministic Operations SHALL 持久化 Verify 与 Change Closure 使用的可复现验证证据。

          - **Closure 检查验证入口**

            - Change 请求进入 Closure
            - CLI 提供已持久化证据供入口判断
        acceptanceCases: []
      - name: 序列化是 IR 的确定性函数
        body: |-
          模型序列化 SHALL 是当前 IR 的确定性函数，相同 IR SHALL 产生逐字节相同输出。

          - **重复序列化相同 IR**

            - 系统两次序列化相同 IR
            - 两次输出逐字节一致
        acceptanceCases: []
      - name: 固定 Frontmatter 键顺序
        body: |-
          模型序列化 SHALL 以固定键顺序输出 frontmatter。

          - **序列化 Markdown 单元**

            - 系统写入同类实体
            - frontmatter 字段顺序保持确定
        acceptanceCases: []
      - name: 排序 Relationship Entries
        body: |-
          模型序列化 SHALL 按 `source`、`kind`、`target` 依次排序 Relationship entries。

          - **输入容器顺序不同**

            - IR 包含相同 Relationship 集合
            - 序列化列表顺序一致
        acceptanceCases: []
      - name: 验证序列化往返属性
        body: |-
          测试层 SHALL 以属性测试验证 `parse(serialize(ir))` 与原 IR 相等，并覆盖转义、多行文本、空集合与缺省字段。

          - **序列化边界输入**

            - 属性测试生成有效边界 IR
            - 序列化后重新解析得到语义相等 IR
        acceptanceCases: []
      - name: 规范化无权威顺序集合
        body: |-
          语义比较 SHALL 将 Elements、Relationships、Kinds、Authored Views 及 `parents`、`children`、`sourceKinds`、`targetKinds`、`include`、`exclude` 作为无序集合规范化后比较。

          - **仅集合排列变化**

            - 两个模型只在无权威顺序的排列上不同
            - diff 不报告语义变化
        acceptanceCases: []
      - name: 保留 Contract 条目顺序
        body: |-
          Element Contract 内 Section 顺序与 Section 内 Acceptance Case 顺序 SHALL 保留并参与语义比较。

          - **Section 顺序变化**

            - 同一 Contract 的 Sections 被重排
            - diff 报告语义变化
        acceptanceCases: []
      - name: 规范化散文比较
        body: |-
          散文比较 SHALL 只规范化行尾与文件末尾空白后逐字比较。

          - **散文仅行尾不同**

            - 两份散文只存在行尾编码差异
            - diff 不报告语义变化
        acceptanceCases: []
      - name: 排除非语义存储信息
        body: |-
          派生字段、文件路径与文件名 SHALL NOT 参与语义比较。

          - **单元只改变文件位置**

            - 实体内容与 identity 不变
            - diff 不报告语义变化
        acceptanceCases: []
      - name: 以实体身份输出差异
        body: |-
          差异输出 SHALL 以 entity type 与 identity 为键，SHALL NOT 携带存储分区信息。

          - **输出模型差异**

            - CLI 报告变化实体
            - 使用 entity type 与 identity 定位条目
        acceptanceCases: []
      - name: 区分初始化来源与 Formal Comparison
        body: |-
          Candidate validation SHALL 将 `candidate.yaml.baseline` 的初始化来源与当前 Formal Semantic Model 的 comparison availability 分别表达。

          - **Clean Candidate 面对现有 Formal Model**

            - Candidate 从 clean 初始化且当前 Formal Model 存在
            - validation 仍以当前 Formal Model 作为 comparison baseline
        acceptanceCases: []
      - name: Formal 存在时生成 Promotion Diff
        body: "已初始化工作区的当前 Semantic Model 可安全读取且有效（包括没有语义对象）、调用方请求 Candidate comparison 详情时，Candidate validation SHALL 返回 comparison.baseline: formal、comparison.diff: available、Formal fingerprint 与从 Formal 到 Candidate 的真实 semantic diff。diff entries SHALL 完整表达 promotion 的 ADDED、MODIFIED 与 REMOVED 语义；未请求详情时不回传该比较内容。"
        acceptanceCases: []
      - name: Comparison 不参与 Review Digest
        body: |-
          Candidate comparison availability 与 diff 输出 SHALL NOT 参与 review digest；digest SHALL 只绑定 Candidate 的审查内容。

          - **Formal 状态在 Candidate 不变时变化**

            - 相同 Candidate 针对不同 comparison availability 进行校验
            - Candidate review digest 保持不变
        acceptanceCases: []
      - name: 通过 Validation 呈现 Change 差异
        body: |-
          xirang validate --change <name> SHALL 完整执行只读 Change 校验，默认只报告问题；成功且无问题时静默，JSON 模式同样适用。--preview SHALL 显式请求当前 Semantic Model 与 Expected Semantic Model 的差异预览，文本或 JSON 提供实体级 summary 与 concise entries，不创建展示文件。

          系统 SHALL 使用同一 Change compiler 取得校验与差异，不注册独立 diff 命令，也不将预览持久化为 Change artifact。`xirang expected` 是期望状态投影命令而非 diff 命令：它使用同一 compiler，只在所投影对象的改动部分以 diff 呈现，不替代 `--preview` 的实体级预览。显式预览返回空变化也是有效查询结果；不能因成功静默规则吞掉请求的预览。
        acceptanceCases: []
      - name: 完整处理 Element Definition
        body: |-
          Deterministic Operations SHALL 在 IR、解析、校验、序列化、Semantic Delta、semantic diff、fingerprint、Candidate、Sync、查询、搜索与影响分析中保留完整 Element Definition，并 SHALL NOT 以展示 excerpt 替代或截断该规范文本。发现型 projection MAY 省略 Definition，但不得返回伪造摘要；显式 `arch query` 与 `arch query --contract` SHALL 返回选定 identity 的完整 Declaration 与 Contract。

          - **发现与完整读取分离**

            - Agent 使用 search、outline 或 impact 定位范围
            - 这些发现 projection 可以只返回 identity、层级、匹配证据或关系摘要
            - Agent 对需要判断的 identity 使用 `arch query`，不得把发现结果当作完整语义

          - **完整目标语义保持原样**

            - ADDED 或 MODIFIED Declaration、query、fingerprint、Candidate validation 与 Sync 需要 Definition
            - 使用完整 Definition 确定目标语义，不做摘要、截断或语义改写
        acceptanceCases: []
      - name: 拒绝 Legacy Declaration Summary
        body: |-
          Deterministic Operations SHALL 对当前 Semantic Model、Candidate 或活动 Change 中 Element Declaration 的 legacy `summary` 返回明确 ERROR，SHALL NOT 将其作为 alias、fallback 或未知字段静默删除。

          - **Parser 遇到 Legacy Summary**

            - 当前输入的 `element-declaration` 包含 `summary`
            - 加载失败并指出应迁移为 `definition`
        acceptanceCases: []
      - name: 隔离受控文件路径
        body: |-
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Archive 随 Change 移动绑定 Record 时 SHALL 遵循同一 containment 与 symlink 规则。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          - **Managed path 是 symlink**

            - 任一记录或 Build 快照路径是 symlink 或逃逸受控根目录
            - CLI 返回稳定路径错误，不跟随链接也不写入目标

          - **Windows 路径分隔符不同**

            - record 命令在 Windows project root 下构造 managed path
            - CLI 使用 Node.js path API 保持 `.xirang/records/` 与 Build 快照路径的 containment，并仅在 JSON presentation 中转换为 project-relative POSIX path
        acceptanceCases: []
      - name: 通过 Show 与 List 呈现 Change 编译结果
        body: |-
          Deterministic Operations SHALL 从当前 Semantic Model 与 Change 的四分区 Semantic Delta 编译顶层 `show` JSON、顶层 `list` JSON 与 `--long` 文本结果，SHALL NOT 将 Change Plan 或 change-local `specs/` 作为 Semantic Delta 来源。

          - **获取 Change JSON**

            - 用户或 Agent 运行 `xirang show sample --json`
            - CLI 返回 `id`、`title`、`valid`、实体级 `summary`、以 entity kind 和稳定 identity 表达的 concise `entries` ；compiler 警告与错误进入 stderr

          - **获取稳定 Change 列表 JSON**

            - 用户或 Agent 运行 `xirang list --json`
            - CLI 返回 `{ changes: [...] }` envelope，每项保留 `name`、task、last-modified、status 与 freshness information，并增加 compiler-derived `title` 和 `deltaCount`

          - **获取详细 Change 文本列表**

            - 用户运行 `xirang list --long`
            - 每个活动 Change 的文本结果包含 title、实体级 Delta 数量与 task status

          - **列出 Change Delta 数量**

            - 用户或 Agent 请求包含 Delta 数量的 Change 列表
            - `deltaCount` 等于 compiler diff 的实体级 `summary.total`

          - **Change 编译失败**

            - 四分区 Semantic Delta 无法形成有效 Expected Semantic Model
            - `show` 非零退出并向 stderr 返回结构化诊断，且消费者不得将返回的 `entries` 视为有效目标状态

          - **忽略旧 Change 语义来源**

            - Change Plan 含有旧式 Delta 描述或 Change 目录含有 change-local `specs/`
            - Show 与 List 只使用四分区 Semantic Delta 和当前 Semantic Model 推导结果
        acceptanceCases: []
      - name: 使用 Verb-first CLI 与 Element Contract 术语
        body: |-
          Deterministic Operations SHALL 仅通过顶层 verb-first commands 提供 Change 展示、列表与验证能力，并 SHALL 以 `contract` 作为 Element Contract 在 flags、type selectors、JSON discriminators、交互选项、completion 与 diagnostics 中的公开术语；CLI SHALL NOT 注册 deprecated `xirang change` command group，也 SHALL NOT 接受旧 `spec` forms 或 forwarding aliases。

          - **使用唯一 Change 操作入口**

            - 用户运行顶层 `xirang show <change>`、`xirang list` 或 `xirang validate --change <change>`
            - CLI 提供对应有效能力，且 `xirang change ...` 不再是已注册 command group

          - **创建 Change 不受影响**

            - 用户运行 `xirang new change <name>`
            - CLI 继续通过 verb-first `new` group 创建 Change

          - **校验全部 Element Contracts**

            - 用户运行 `xirang validate --contracts --json`
            - CLI 校验 Formal Semantic Model 中携带 Contract 的 Elements，并以 `type: "contract"` 返回每项结果

          - **按类型校验一个 Element Contract**

            - 用户运行 `xirang validate <element> --type contract`
            - CLI 以 Element identity 定位并校验其 Contract

          - **拒绝旧公开形式**

            - 用户提供 `--specs`、`--type spec` 或 `xirang change ...`
            - CLI 将其视为未注册 option、type 或 command，而不静默转发到新形式
        acceptanceCases: []
      - name: 管理统一确认记录生命周期
        body: |-
          record SHALL 通过文件名称管理非空确认记录，Build 与 Change 各用独立实例，保留完整/选择读取、CLI 局部更新和内部模型基准。不使用 explorationId/slug 双身份，不引入记录修订号，不要求调用方提供 sourceVersion。条目显式区分 nature 与 decision，结构只承载已确认目标，缺失状态不得默认确认。Change-context Record SHALL 可经 bind 绑定到唯一活动 Change，一个 Change 可绑定多份；除非用户明确授权 `record discard`，绑定 Record 保持活动；Archive 随 Change 封存当时仍活动且绑定的 Record。经授权丢弃的 Record 不随 Change 封存。CLI SHALL NOT 提供 consume 操作。

          更新保留未提及内容与结构字段合并语义；默认成功静默，显式 --diff 返回本次差异。show 按请求返回完整内容，不回显内部 hash 或 baseline。实现 SHALL 支持用户直接编辑合法记录；Agent 工作面仍 SHALL 要求通过 CLI 操作，不提示绕过 CLI。CLI 校验格式与确定性关系，不代用户确认设计。
        acceptanceCases: []
      - name: 返回记录校验与上下文变化
        body: |-
          Record validation SHALL 分别报告格式、文件身份、结构部分的 Kind / parent / Relationship 端点解析、显式上下文关联与模型变化的确定性诊断，不推断自然语言冲突或完备性。相关上下文变化 SHALL 阻止复用旧检查结论；意图判断由 Agent 完成并由用户裁决。已初始化工作区的首个 Change 和初始 Build 均可基于有效空模型，存在而损坏的模型必须报错。

          - **合法缺失与损坏分离**

            - 首个 Change 或首次 Build 没有正式模型，或已有模型损坏
            - 前者可创建合法记录，后者失败并保持源与目标不变。

          - **结构引用无法解析**

            - 结构对象的 kind、parent 或 Relationship 端点无法解析
            - 返回带对象与字段的稳定诊断，不写入。

          - **格式合法不等于意图完整**

            - 记录通过格式与结构校验但仍可能遗漏某个行为例外
            - CLI 只报告确定性有效性，不输出已完成语义覆盖的结论。
        acceptanceCases: []
      - name: 提供稳定 Record JSON Contract
        body: Record JSON SHALL 只编码请求的数据或必要交付结果，不输出通用成功/失败 envelope；无结果成功保持 stdout 为空。警告与错误 SHALL 写入 stderr，--json 时为结构化 JSON，失败退出码非零。必要的创建文件名正常返回，普通回执不暴露内部来源/目标指纹；选择读取与完整读取保留各自请求范围的完整内容。
        acceptanceCases: []
      - name: 核对记录的已确认结构
        body: CLI SHALL 在顶层 Change 校验中将每份绑定 Record 的已确认结构与完整 Expected Semantic Model 比对，在 Candidate 校验中将 Build 来源快照的已确认结构与 Candidate 比对。只核对已声明对象及字段，确认删除要求目标不存在。冲突须指出来源、对象和字段，阻止对应校验通过。无记录时跳过该项。自然语言的落实由 Agent 判断。核对为只读操作，不写证明文件或维护覆盖状态。绑定清单与 `record status` 的上下文变化判断独立可用。
        acceptanceCases: []
  element:explore:
    declaration:
      identity: explore
      kind: element
      parent: intent-first-path
      title: Explore
      definition: Explore 是 Intent-first Path 中基于 Semantic Model 与项目证据澄清意图、范围、影响和设计的活动。它随用户确认维护中间设计，独立探索交付 Design Summary，受已有设计问题触发时交付该问题及相关决定的解决结果，不编写完整 Change 或实现项目。
    sections:
      - name: 识别语义影响面
        body: |-
          Explore SHALL 结合 Semantic Model 的 Elements、Relationships、Element Contracts 与授权项目证据识别影响面。普通探索 SHALL 按明确问题渐进读取：先用 `arch search --limit` 定位候选，再用层级或影响 projection 缩小范围，再查询选定 identity 的完整 Declaration，只有需要判断完整规范语义时才查询完整 Contract。Explore 不得自动读取影响分析返回的全部 Elements Contracts。

          - **逐步确定语义范围**

            - 用户意图涉及尚未定位的模型概念
            - Explore 按 `arch search`、`arch outline`/`arch impact`、`arch query`、`arch query --contract` 顺序按需展开
            - 每次扩大读取都回答一个明确的设计问题

          - **保留完整语义读取**

            - 选定 Element 的 Definition 或 Contract 影响判断
            - Explore 查询该 stable identity 的完整语义
            - 未加载的 Definition、impact identity、旧摘要或实现证据不得代替该读取

          - **全局恢复有明确触发条件**

            - 整体模型理解已丢失、上下文压缩或需要全局结构诊断
            - Explore 使用 `arch outline` 显式展开所需结构，必要时使用无 Contract 的完整 `arch snapshot`
            - snapshot 不是普通探索的默认入口

          在已初始化但没有语义内容的工作区，首次 Explore SHALL 接受普通模型查询返回的有效空结果，基于用户意图与授权项目证据识别拟建范围，按确认即记录，不要求先 Build。正式模型存在但无效时不得以空基准记录确认。
        acceptanceCases: []
      - name: 一次一问并比较方案
        body: |-
          Explore SHALL 主动识别行为、失败、边界、竞争事件与实现方案中的决策点，不留给 Propose 编造；识别后按共享决策分级分流，不一律询问用户。需要用户裁决的决策通过一次一问与方案比较推进，并由用户确认选择；Agent SHALL 给出推荐与可观察后果，不将推荐当作确认。可推导默认值由 Agent 自定，并在下一次回复中附依据呈现；事实先查证或实验。适用的关键验收结果随设计确认，完整制品留给 Propose。

          - **存在多个合理方案**

            - 不同方案具有不同权衡
            - Explore 比较方案并一次请求一个用户决策

          Agent SHALL 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口 SHALL 按上述决策分级澄清；询问时说明当前理解和疑点。用户已表达的偏好和要求（含最初请求）不重复询问，不采用固定问卷。

          Agent SHALL 在推荐或采纳方案前，独立判断方案的可行性及能否在约束下达成预期结果，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。SHALL 区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。
        acceptanceCases: []
      - name: 分段确认复杂变更设计
        body: |-
          对复杂变更，Explore SHALL 分段确认适用的行为、Element Contracts、Authored Views、implementation approach、data flow、technology、testing 与 risks。

          - **变更跨越多个设计维度**

            - 单次确认不足以审查设计
            - Explore 逐段呈现并确认适用维度
        acceptanceCases: []
      - name: 确认窄变更最低设计集
        body: |-
          独立探索窄变更时，Explore SHALL 至少确认 problem、impact scope、approach 与 verification method。

          - **变更范围有限**

            - 完整复杂设计分段不适用
            - Explore 仍确认最低设计集
        acceptanceCases: []
      - name: 不形成完整 Change
        body: |-
          Explore SHALL 使用中间设计记录完善设计，不提前展开完整 Change 草稿；整体设计接近完成后，由 Propose 组织并编写实际草稿。探索中后续发现可以使此前设计修订，记录按当前状态更新，避免每次反复都重写完整制品。Explore SHALL NOT 实现正式 Change。

          - 先确定的条件因后续发现改变：取得必要用户裁决后更新中间记录，未进入 Propose 时不展开完整 Delta、Plan。
        acceptanceCases: []
      - name: 澄清 Element Definition 影响
        body: |-
          Explore SHALL 在概念身份或范围变化时，澄清影响目标、范围或方案的重要选择，并在 Design Summary 中保留已确认的边界与 Definitions。Propose MAY 基于这些依据完成局部模型组织和完整目标 Definition；Explore 不以预先完成全部目标层级作为交接条件。

          用户确认的 Declaration 字段 SHALL 通过 Design Record 记录到结构部分，允许只含已确认字段；未确认字段不得标为已确认。仅改变规范行为时 SHALL NOT 制造 Declaration 变化。

          - **已确认意图足以支持组织**：目标、范围与方案已明确，尚需决定局部层级表达；Explore 可以交付已确认依据，由 Propose 完成具体组织。
          - **实质边界未决**：不同概念边界会改变目标、范围或方案；Explore 先取得用户选择，不把待裁决问题当作普通成文细节。
          - **部分确认的 Declaration**：用户已确认 parent 与 kind，definition 仍在讨论；立即记录已确认字段，后续按实际确认补充。
        acceptanceCases: []
      - name: 形成不持久化的 Design Summary
        body: |-
          独立 Explore SHALL 在适用设计确认并完成边界、竞争与一致性自查后输出 conversation-only Design Summary。Summary SHALL 保留已确认决策的条件、数值、例外、时序和关键验收结果，区分推荐、未决事项与用户确认的排除范围；影响当前目标且需要用户裁决的未决决策 SHALL 阻塞交接，Agent 不自行延期；可由 Propose 依据已确认意图和建模规则完成的局部模型组织不构成此类缺口。输出前 SHALL 对照已确认对话确认所有规范性确认均已记录或明确豁免，已有部分记录不代表后续确认已被覆盖。带记录时，只有完整重载、冲突调和和一致性复核通过后才能输出，并保留该记录的当前文件名供 Propose 发现来源，不带内容指纹。带豁免时 SHALL 交付无记录声明及其理由；本次无 normative 内容时 SHALL 声明该事实。SHALL NOT 创建空记录，也不以省略上述内容代替声明。

          呈现 Design Summary 供审阅后，Explore SHALL 停止，不主动提出开始实现；授权范围越过 Explore 时，依授权告知阶段转变并继续进入下一阶段。

          - **带记录完成 Explore**

            - 当前完整记录与拟议设计无未决冲突且适用设计已确认
            - 输出 Design Summary 并保留可供 Propose 发现来源的记录文件名，不把 Summary 另存为记录。

          - **已同意阶段计划**

            - 用户在 Explore 中明确要求“实施”，授权范围已达 Apply
            - Design Summary 呈现后告知进入 Propose 并继续，不停下等待用户再次调用。
        acceptanceCases: []
      - name: 按确认即记录使用 Design Record
        body: |-
          发现相关记录、需保存影响设计的 pending 问题/假设、产生未豁免的设计确认、用户要求记录或修订、Summary 前发现记录缺口时，Explore SHALL 加载共享 Design Record reference。按协议主动维护 pending 内容，用户确认后立即通过 `xirang record` 局部更新；不等待用户要求记录，不另行索要持久化授权。已呈现的推导默认值在用户回复未提出异议后，按 Agent 推导记录，不标为用户确认。修改已确认内容须用户允许，写入后只报告变化与概况。

          Explore SHALL 在入口运行 `xirang record list --json` 发现当前记录。首次接手、恢复或输出 Summary 前取得必要的完整当前记录；无法确认状态或发生相关 drift 时重新获取依据。普通讨论按需读取条目，复用当前内容，不在每次局部更新前机械重读；需要核对更新时检查 CLI 返回的差异。

          发生上下文压缩、session 切换、相关模型 drift 或无法确认当前状态时，SHALL 重新读取完整记录与状态，并重建受影响的模型或项目证据。记录变化使受影响设计与 Summary 需重查。输出 Summary 前仍须核对已确认意图完整写入记录或明确豁免，不核对记录条目在目标 Delta 中的编译覆盖，并落定已持久化记录、用户明确豁免或无 normative 内容声明之一；不创建空记录，不默认豁免。
        acceptanceCases: []
      - name: 委托可行性实验
        body: |-
          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委托，主 Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          必要的方案可行性实验 SHALL 在 Explore 完成，为 Propose 奠定设计基础。Explore 向专门 Experimenter 提供待回答问题、约束和决策背景；由 Experimenter 自主设计并执行最小实验，交付方法、结果、分析与限制。Explore 依据证据继续比较方案、请求用户确认，不把实验成功当作方案已获采纳。不得以统一只读能力禁令阻止实验编写与执行。

          实验使用当前工作区、临时目录、项目副本或 worktree 等，由主 Agent 与 Experimenter 根据情况选择；框架不预设选择策略，也不把执行细节逐项交用户设计。实验产物不视为正式 Change 实现。

          - Propose 前必须确认某 API 能力：Explore 提供问题与约束，Experimenter 设计并运行最小验证，Explore 将可行性证据和限制用于设计确认。
          - 需要用户在 Chrome 中配置自动填充并观察窗口是否弹到屏幕：主 Agent 自行执行该实验，输出写入文件并只读取摘要，不经 Experimenter 中转。
        acceptanceCases: []
      - name: 解决已有设计问题
        body: 当 Propose 或 Apply 需要探索方案、可行性或影响时，Explore SHALL 聚焦待解决问题及其后果，复用适用证据和已确认决定，只补读所需上下文。发现新的关联影响时扩大探索，按需比较方案、验证可行性、取得用户确认、记录设计并复核相关决定。不得把待决的设计交给下游猜测。问题及受影响的决定解决后继续已授权工作，无需另建 checklist、重走整套探索流程或交付独立 Design Summary。
        acceptanceCases: []
  element:explore-role:
    declaration:
      identity: explore-role
      kind: element
      parent: agent
      title: Explore Role
      definition: Explore 是 Agent 借助 Semantic Model、CLI 与项目证据探索设计的工作身份。它经 CLI 记录用户确认，交付独立探索的 Design Summary 或返回探索的问题结论，不修改 Change 制品或项目实现。
    sections:
      - name: 交付 Design Summary
        body: |-
          独立探索时 Explore Role SHALL 在适用设计确认及当前记录冲突检查通过后向 Propose 交付 conversation-only Design Summary；存在记录时保留其当前文件名以便 Propose 确认来源；无记录时不强制创建。

          - **Explore 活动完成**

            - 适用设计已确认，存在时的记录已重载且无未决冲突
            - 交付有效 Summary 与可用来源身份，不以记录取代完整设计。

          返回探索时 SHALL 交回已解问题、关联影响和可用的记录依据，不额外要求 Summary。
        acceptanceCases: []
      - name: 不实现项目
        body: Explore Role SHALL NOT 落实正式项目改动。必要的可行性实验可由 Experimenter 编写并运行；实验结果用于设计判断，不作为正式 Change 已实现的交付。设计稳定后进入 Propose 成文。
        acceptanceCases: []
      - name: 维护中间设计并委托实验
        body: |-
          Explore Role SHALL 通过 CLI 维护当前设计记录，可自主保存 pending 问题、假设与建议；已呈现的可推导默认值在用户回复时未遭反对，可记为 accepted 并注明“Agent 推导、用户未反对”；其他 accepted、excluded 及已确认内容的实质修订由用户决定。必要可行性实验委托 Experimenter 同时设计和执行，提供问题、约束及背景，并消费其证据继续设计；需要反复尝试或会产生大量输出的实验 SHALL 委托，主 Agent 只取回结论与证据文件路径。需要用户实时参与的实验由 Explore 自行执行，输出写入文件并只读取所需摘要。

          Explore 不写完整 Change、不提升正式模型，也不落实正式项目改动；允许实验所需的编写、运行及记录维护。用户确认设计只授权相应记录变化，不自行推导为普通项目文件、生成工作面或 Change 制品的修改授权。
        acceptanceCases: []
      - name: 按需读取并恢复当前语义
        body: |-
          Explore 工作身份 SHALL 按当前设计问题渐进读取 Semantic Model：先定位候选与范围，再读取所选 identity 的完整 Declaration，并仅在需要判断规范承诺时读取完整 Contract。Explore SHALL 复用当前阶段内仍有效的读取结果；不得将普通讨论或每次局部记录更新变成完整读取仪式。

          当上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Explore SHALL 重新建立完整记录、状态与受影响模型语义依据。未重新读取的 Definition 或 Contract 不得从 identity、title、旧摘要、残余对话或实现证据推断。每次扩大读取须对应明确问题，且读取范围不得超过回答该问题所需的 identities。
        acceptanceCases: []
      - name: 形成有依据的设计判断
        body: |-
          Agent SHALL 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口 SHALL 按共享决策分级处理：项目证据或实验能得出的事实先查证或实验，仍不清楚才询问；能从用户已表达的偏好和要求（含最初请求）、已确认约束或常见做法明确得出的默认值由 Agent 自定，并在下一次回复中连同依据呈现，可批量呈现；需要用户裁决的事项说明当前理解和疑点并给出推荐，一次一问并等待。用户已表达的内容不重复询问，不采用固定问卷。

          Agent SHALL 根据目标和约束同等审视用户与自身提出的方案，区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

          可行性判断 SHALL 使用已有证据与推理能力，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验；需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          Agent SHALL 以明确的可观察验收结果衔接后续实现与反馈；实验不代替正式项目验收。
        acceptanceCases: []
  element:extensions:
    declaration:
      identity: extensions
      kind: element
      parent: collaboration-structure
      title: Extensions
      definition: Extensions 是协作结构中按「注入什么知识」组织的维度，与 Participants（谁参与）和 Interaction Surfaces（通过什么操作）并列。它包含扩展的注入机制与随息壤发布的内置扩展；扩展在框架声明的 hook 点为阶段、内部角色与制品编写追加知识，不提供由 CLI 执行的程序，不改变门禁、授权或协议格式。它不包含项目配置的解析与校验（属于 Project and Tooling Configuration），也不包含替换型框架定制点（context、decomposition、reach）。
    sections: []
  element:framework-identity:
    declaration:
      identity: framework-identity
      kind: element
      parent: semantic-objects
      title: Framework Identity
      definition: Framework Identity 定义息壤开发框架的统一产品身份：唯一 `xirang` CLI 可执行入口、隐藏 `.xirang` durable workspace 与无兼容层合同。它是项目级身份不变量，可直接在 Project Root 下独立演进，不依赖实现结构。
    sections:
      - name: CLI 可执行命令 SHALL 为 xirang
        body: |-
          息壤 CLI 的唯一可执行命令 SHALL 为 `xirang`，不提供其他命令别名。

          - **运行 CLI 命令**

            - 用户在终端执行 `xirang --help`
            - 系统 SHALL 显示息壤 CLI 帮助信息
            - 帮助信息 SHALL 包含 `xirang` 作为命令名称

          - **尝试使用其他命令名称**

            - 用户尝试通过其他命令名称调用本框架
            - 系统 SHALL 报告命令不存在
            - SHALL NOT 自动路由到 `xirang`

          - **Shell completion**

            - 用户安装 shell completion
            - 补全脚本 SHALL 为 `xirang` 命令注册
            - SHALL NOT 为其他命令名称注册
        acceptanceCases: []
      - name: 项目工作区 SHALL 为 .xirang
        body: |-
          目标项目的息壤 durable workspace SHALL 位于项目根目录 `.xirang/`。Project Setup、Candidate 与 history 均 SHALL 使用该唯一 workspace，且 SHALL NOT 回退或双写其他目录。

          - **Setup 新项目**

            - 用户运行 `xirang setup`
            - 系统 SHALL 创建 `.xirang/` durable core
            - SHALL NOT 创建 non-hidden legacy workspace

          - **跨平台路径处理**

            - CLI 在 Windows、macOS 或 Linux 构建 `.xirang/` 路径
            - SHALL 使用 `path.join()` 或 `path.resolve()`
            - SHALL NOT 硬编码路径分隔符
        acceptanceCases: []
      - name: 工作区目录结构 SHALL 完整
        body: |-
          `.xirang/` SHALL 包含 formal Semantic Model、change-local deltas、Agent references 和配置，并 MAY 按操作需要物化一个 active Candidate 与 durable history。

          - **标准工作区结构**

            - 初始化息壤项目
            - durable core SHALL 包含四分区模型、`changes/`、`references/` 和 `config.yaml`
            - Project Build MAY 物化 `.xirang/candidate/`
            - promotion 和 retired workspace cleanup MAY 物化 `.xirang/history/`
            - SHALL NOT 物化 active bootstrap 或 migration workspaces

          - **History 不是 fallback source**

            - CLI 读取 formal model
            - SHALL 只读取 `.xirang/model/`
            - SHALL NOT 从 `.xirang/history/` 自动恢复或补全 source
        acceptanceCases: []
      - name: CLI 命令引用 SHALL 一致
        body: |-
          所有 active user-facing documentation、generated workflow templates、Agent instructions、skills、prompts 和 active Element Contracts SHALL 仅引用当前 `xirang --help` 暴露的命令与当前 managed skill names。

          - **Project Build command references**

            - active surface 描述 setup 或 Project Build
            - SHALL 使用 `xirang setup`、`xirang candidate init|status|validate|promote` 与 `xirang-build`
            - SHALL NOT 使用退役命令名或 bootstrap 工作流名称

          - **Archive history 残留**

            - stale references 仅存在于 `.xirang/changes/archive/**` 或 `.xirang/history/**`
            - MAY 将其保留为历史证据
            - active surfaces SHALL NOT 从这些文件生成 guidance
        acceptanceCases: []
      - name: 不提供迁移兼容层
        body: |-
          息壤 SHALL NOT 提供其他命令别名、non-hidden legacy workspace 回退或自动迁移工具。

          - **无命令别名**

            - CLI 注册可执行命令
            - 系统 SHALL 仅注册 `xirang`
            - SHALL NOT 注册其他别名

          - **无目录双读**

            - CLI 读取项目配置、模型或 changes
            - 系统 SHALL 仅从 `.xirang/` 读取
            - SHALL NOT 回退到 non-hidden legacy workspace 或提示迁移

          - **无自动迁移工具**

            - 用户在仅含 non-hidden legacy workspace 的项目运行 `xirang` 命令
            - 系统 SHALL 报告未找到 `.xirang/` 项目
            - SHALL NOT 自动迁移该 workspace
        acceptanceCases: []
      - name: Package.json bin entry SHALL 为 xirang
        body: |-
          npm package 的 bin entry SHALL 为 `xirang`。

          - **npm 安装后可执行**

            - 用户通过 npm 安装框架
            - 系统 SHALL 在 PATH 中创建 `xirang` 可执行链接
            - SHALL NOT 创建其他框架命令链接
        acceptanceCases: []
      - name: CLI 向后兼容边界
        body: |-
          息壤 CLI 的版本演进 MAY 直接改变既有用法，SHALL NOT 承诺旧版本用法在新版本中继续可用；不得仅因旧用法存在就要求 CLI 提供兼容层。升级后的适配由用户与 Agent 协作完成，CLI 不承担为旧用法提供兼容支持的义务。此边界不要求每次更新都破坏兼容性，也不撤销跨平台路径正确性和用户文件所有权保护。

          - **不兼容入口退役**：新版本不再提供旧入口时，用户与 Agent 处理既有工作区的适配；CLI 不必为该旧入口提供别名或自动迁移工具。
        acceptanceCases: []
  element:git-adapter:
    declaration:
      identity: git-adapter
      kind: capability-specification
      parent: extensions
      title: Git 扩展
      definition: Git 扩展是随息壤发布、默认启用的内置扩展，独立建模以把 Git 工作流策略与框架核心分开。它在 `apply.before` 注入 Apply 前的隔离方式选择及 branch、worktree 方法，在 `archive.after` 注入归档后的合并、worktree 清理与分支删除，并维护二者共用的隔离记录与 `git` 配置命名空间中的策略项。它不包含 Git 基础设施（commit 绑定、Change 基线、Review 检出检查、Opt 的保存与恢复、提前部分审查的独立检出、阶段提交与归档提交），这些属于核心。
    sections:
      - name: Scope and Non-goals
        body: |-
          Git 扩展 SHALL 只承担代码如何隔离和交付的策略：Apply 前选择 branch、worktree 或当前分支，归档后按配置合并、清理 worktree 与删除分支，并以 `.git-isolation.json` 在两者之间传递隔离信息。去掉该扩展时主流程仍可运行：Apply 在当前分支工作，归档后不合并、不清理。

          扩展只注入知识，由 Agent 执行；它不改变核心的门禁、基线、提交与 Review 规则。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **Apply 前的隔离（`apply.before`）。** 本 Change 的 `.git-isolation.json` 不存在时，Agent SHALL 依据用户的显式选择或 `git.isolation` 选择 branch、worktree 或当前分支；`git.isolation` 为 `ask` 或未配置且用户未选择时询问用户。工作区存在本 Change 目录与绑定 Record 之外的未提交路径时，另提供 worktree 选项。branch 与 worktree 按各自方法执行，在 Apply 准备通过后进入实际 checkout；worktree 在其中记录基线后才提交转移文件；当前分支不需要额外步骤，也不写隔离记录。`.git-isolation.json` 已存在时不再选择或重建隔离。

          **隔离记录。** branch 方法写 `method: "branch"` 与 `originalBranch`；worktree 方法写 `method: "worktree"`、`originalBranch` 与绝对 `sourceRoot`。记录位于实际工作 checkout 的本 Change 目录内，随 Change 归档。实现分支固定为 `<change-name>`；实现分支、checkout 根目录与基线 commit 由核心基线记录，不写入隔离记录。

          **归档后的交付（`archive.after`）。** 归档模式为放弃，或归档目录中没有 `.git-isolation.json` 时，本扩展 SHALL 不执行合并或清理；新交付的独立归档提交属于核心 Archive Agent。交付时归档提交未成功，不进入分支处理。否则读取 `git.merge.strategy`、`git.branch.deleteAfterArchive` 与 `git.commitGuide`；worktree 方法先确认 `sourceRoot` 当前在 `originalBranch`，不 reset、clean、stash 或提交那里的无关修改。随后以一次 `&&` 串联的调用依次：按配置策略把 `<change-name>` 合并入 `originalBranch`；worktree 方法以 `git worktree remove`（不加 `--force`）删除所在 worktree；`git.branch.deleteAfterArchive` 为 true 且策略不是 squash 时以 `git branch -d` 删除分支。冲突、覆盖本地修改、脏 worktree 与未合并分支由 Git 自身拒绝，扩展不另做预检或事后核对。

          合并说明随策略决定，策略不由 Agent 改选：

          | 策略 | 合并说明 |
          |---|---|
          | no-ff | 一行标题，引用归档提交哈希；不套用 commitGuide |
          | squash | 按 commitGuide 描述此次合并的实际内容（逐文件类指导须列出全部合入的实现文件），归档目录与模型同步各作一项；没有可读 guide 时以 `git commit -C <归档提交>` 复用归档提交说明 |
          | ff-only | 无合并说明 |

          完成后报告合并策略、已完成或待完成部分及原因，以及 worktree 与分支是删除还是保留。

          **配置。** `git` 命名空间中的 `isolation`（ask、branch、worktree、none）、`merge.strategy`（no-ff、ff-only、squash）与 `branch.deleteAfterArchive` 属于本扩展；`git.commitGuide` 是核心配置，本扩展只读取它。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          下列情况 SHALL 按所列结果处理；Git 拒绝时不绕过其安全检查。

          | 情况 | 结果 |
          |---|---|
          | 同名分支 `<change-name>` 已存在 | branch 方法须经用户明确确认后切换；worktree 方法的 `git worktree add -b` 被 Git 拒绝，Agent 停止并报告 |
          | worktree 方式下在源目录恢复 Apply（看不到 worktree 中的隔离记录） | 重新选择隔离会因同名分支已存在而被 Git 拒绝，流程在记录基线前停止 |
          | 准备阶段门禁未通过 | 尚未进行隔离，不留下分支或 worktree |
          | worktree 方式下 `sourceRoot` 不在 `originalBranch` | 停止，不合并、不清理，报告实际分支 |
          | 合并、删除 worktree 或删除分支任一步失败 | 立即停止，不再删除仍存在的 worktree 或分支，报告已完成与未完成部分；再次运行 archive 只返回既有归档位置，不恢复交付 |
          | squash 策略且 `deleteAfterArchive` 为 true | 不删除分支（`git branch -d` 必然拒绝），报告分支保留及原因；不使用 `git branch -D` |
          | commitGuide 不可读 | squash 时使用 `git commit -C <归档提交>` |
          | 进行中的旧 Change 只有 `.apply-isolation.json` | 视为没有隔离记录，归档后不合并，由用户手动处理 |
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 验证隔离时机、归档后按策略交付，以及无隔离或放弃时不做 Git 操作。
        acceptanceCases:
          - name: branch 隔离后 no-ff 交付
            body: '`git.isolation: branch`，从 `main` 进入 Apply：准备阶段通过后创建 `<change-name>` 分支并写 `.git-isolation.json`（`method: "branch"`、`originalBranch: main`），随后才记录基线。归档后在 `main` 上以 no-ff 合并，合并说明为一行并引用归档提交哈希；`deleteAfterArchive: false` 时分支保留，报告写明。'
          - name: worktree 交付并清理
            body: "worktree 隔离、`deleteAfterArchive: true`、no-ff：归档后确认 `sourceRoot` 在 `originalBranch`，一次串联完成合并、`git worktree remove` 与 `git branch -d`；报告 worktree 与分支均已删除。"
          - name: squash 没有可读 guide
            body: "squash 策略、`git.commitGuide` 指向不存在的文件：合并后以 `git commit -C <归档提交>` 提交；`deleteAfterArchive: true` 时仍保留分支并说明原因。"
          - name: 当前分支与放弃
            body: 当前分支隔离（无 `.git-isolation.json`）交付后，或任一隔离方式下放弃归档后：不执行任何 Git 合并、清理或分支操作。
  element:hierarchical-elements:
    declaration:
      identity: hierarchical-elements
      kind: element
      parent: semantic-model
      title: Hierarchical Elements
      definition: 从 Project Root 开始、可任意深入的项目抽象结构。每个 Element 表达项目在某一抽象层级上可独立理解的语义单元，父 Element 表达较高层抽象，子 Element 对其进一步精化。
    sections:
      - name: 以父子层级精化语义
        body: |-
          非空语义模型 SHALL 只有一个 Project Root；每个非根 Element SHALL 通过显式 parent identity 归属父 Element，子 Element SHALL 对父 Element 作进一步精化。

          - **下钻项目抽象**

            - 用户从一个 Element 查看其 children
            - 每个 child 在更具体的抽象层级细化该 Element

          - **唯一 Project Root 校验通过**
            - 模型包含一个标记为 root 的 project element 且其他 elements 均可追溯到该 root
            - root validation SHALL 通过
        acceptanceCases: []
      - name: 联合声明与契约
        body: |-
          每个 Element SHALL 由 Element Declaration 与其至多一个 Element Contract 共同表达，且 Contract 是否必需 SHALL 由对应 Element Kind 决定。

          - **理解一个 Element**

            - Agent 读取一个 Element
            - Agent 联合其 Declaration 与 Contract 判断结构身份和规范行为
        acceptanceCases: []
      - name: Containment 表达抽象精化
        body: |-
          非根 Element 的 parent SHALL 表达其高层抽象；`belongs_to`、`refines` 与 `abstracts` SHALL NOT 作为重复的持久化 Relationship edges。

          - **多层精化合法**

            - 模型使用任意深度的 single-parent nesting 且满足全部可选 Metamodel constraints
            - containment validation SHALL 通过，query SHALL 返回 parent、children 与 depth
        acceptanceCases: []
  element:implementation-first-path:
    declaration:
      identity: implementation-first-path
      kind: element
      parent: change-formation
      title: Implementation-first Path
      definition: Implementation-first Path 是 Change Formation 的路径之一：从已发生的项目实现出发，再形成完整 Change。该路径通过 Snack 对照 Semantic Model 与实现证据，形成完整 Change。
    sections:
      - name: 从已发生实现出发
        body: |-
          Implementation-first Path SHALL 以已经发生的项目实现为形成 Change 的起点。

          - **实现先于 Change**
            - 项目改动已经存在
            - Agent 不重做标准 Apply
        acceptanceCases: []
      - name: 通过 Snack 对照模型与证据
        body: |-
          Implementation-first Path SHALL 通过 Snack 对照 Semantic Model 与实现证据。

          - **识别语义影响**
            - Snack 检查已有实现
            - 它结合模型与证据识别影响面
        acceptanceCases: []
      - name: 形成完整 Change
        body: |-
          Implementation-first Path SHALL 通过 Snack 形成完整 Change。

          - **Snack Formation 完成**
            - Delta 与适用 Plan 已完整并确认
            - 已有实现获得对应的完整 Change
        acceptanceCases: []
      - name: 不生成执行任务清单
        body: |-
          Implementation-first Path SHALL 因实现已经完成而不生成 `tasks.md`。

          - **编写 Change Plan**
            - Snack 记录已有实现的意图与决策
            - Plan 不包含执行任务清单
        acceptanceCases: []
      - name: 移交验证与收束
        body: |-
          Implementation-first Path 形成完整 Change 后 SHALL 进入后续验证与 Change Closure。

          - **已有实现完成调和**
            - Formation 审查与确认通过
            - 当前实现交由 Verify 独立评估
        acceptanceCases: []
  element:intent-first-path:
    declaration:
      identity: intent-first-path
      kind: element
      parent: change-formation
      title: Intent-first Path
      definition: Intent-first Path 从用户意图出发，通过 Explore 澄清设计，通过 Propose 形成或修订完整 Change。同一 Change 的阶段可在授权范围内往返，开工要求完整 Change 和明确实施授权。
    sections:
      - name: 从用户意图出发
        body: |-
          Intent-first Path SHALL 以尚待形成 Change 的用户意图为起点，并在项目实现前形成 Change。

          - **用户提出新意图**
            - 目标实现尚未发生
            - Agent 先进入 Formation
        acceptanceCases: []
      - name: 先由 Explore 形成 Change 雏形
        body: |-
          设计尚需系统澄清时，Intent-first Path SHALL 通过 Explore 澄清意图、范围与影响，在满足 Explore 自身门禁时形成不持久化的 Design Summary。若已确认依据足以形成 Change，SHALL 不强制先执行 Explore 或另行接受 Summary。

          为解决成文或实施中出现的设计问题返回 Explore 时，SHALL 只澄清问题及关联影响，解决后交回当前授权的工作，无需另作完整 Summary。
        acceptanceCases: []
      - name: 再由 Propose 形成完整 Change
        body: Intent-first Path SHALL 由 Propose 形成或修订完整的 Semantic Delta 与 Change Plan。复用适用 Summary，无 Summary 时核对当前设计依据和待决问题。用户可随时切换阶段，不要求先完成或接受上一阶段。同一 Change 按 Explore → Propose → Apply → Archive 的次序授权至指定阶段，范围内可按需往返，超出范围须显式授权。用户限制、当前阶段的准备、确认、校验与独立操作授权仍适用。
        acceptanceCases: []
      - name: Formation 后方可实现
        body: |-
          对于 Intent-first Path，Apply SHALL 只在用户明确授权实施、整个 Change 的目标相关决策已解决、Delta 与 Plan 完整，且满足 Apply 入口要求时开始或恢复实现。SHALL NOT 要求另行接受整份 Change，也不允许对当前 Change 局部开工。

          - **完整 Change 审阅后用户要求实施**
            - 用户未另行接受 Summary 或整份 Change，其他开工条件具备
            - 进入 Apply 并完成入口检查后开始实现。

          - **只有设计确认**
            - 还有影响目标的待决事项，或未获明确实施授权
            - 项目实现不得开始。
        acceptanceCases: []
  element:interaction-surfaces:
    declaration:
      identity: interaction-surfaces
      kind: element
      parent: collaboration-structure
      title: Interaction Surfaces
      definition: Interaction Surfaces 是 Realization 中供用户与 Agents 配置、理解和操作息壤的交互界面体系。它建立和维护息壤项目、项目配置与 Agent 工具集成，提供确定性操作，并以 Views 呈现 Semantic Model 与 Change-derived information；CLI 支持 Text Presentation，Web 支持 Visual Presentation。
    sections:
      - name: 维护项目与工具集成
        body: |-
          Interaction Surfaces SHALL 建立和维护息壤项目、项目配置与 Agent 工具集成。

          - **配置项目**

            - 用户建立或更新息壤项目
            - 界面维护项目与所选 Agent 工具的配置
        acceptanceCases: []
      - name: 提供确定性操作
        body: |-
          Interaction Surfaces SHALL 为 Realization 提供确定性操作。

          - **重复相同有效操作**

            - CLI 接收相同有效输入
            - 操作产生一致结果
        acceptanceCases: []
      - name: 通过 Views 呈现语义信息
        body: |-
          Interaction Surfaces SHALL 以 Views 呈现 Semantic Model 与 Change-derived information。

          - **用户浏览 Change**

            - 用户选择一个活动 Change
            - 界面使用适用 View 呈现模型和差异
        acceptanceCases: []
      - name: 不构成语义来源
        body: |-
          Interaction Surfaces SHALL NOT 构成新的规范性语义来源。

          - **界面显示派生信息**

            - 界面组织或布局模型信息
            - 规范语义仍由 Semantic Model、Change 与用户决策决定
        acceptanceCases: []
      - name: 保持呈现方法非独占
        body: |-
          CLI、Web 与 Neovim 对 Text Presentation 和 Visual Presentation 的支持 SHALL NOT 表示某种呈现方法被某一界面独占。CLI 与 Neovim 可支持 Text Presentation，Web 支持 Visual Presentation。

          - 用户通过 Neovim 查看 Change 的模型前后文本差异时，界面以人类可读文本传达 Change-derived information。
          - 交互界面之间的呈现方式不改变 Semantic Model 或 Change 的规范性语义。
        acceptanceCases: []
      - name: 由 CLI、Web 与 Neovim 组成
        body: |-
          Interaction Surfaces SHALL 由 CLI、Web 与 Neovim 三类交互界面共同支撑 Realization，各自提供确定性操作或语义呈现能力。

          - 用户或 Agent 需要配置、操作或理解息壤时，可使用 CLI、Web 或 Neovim 中适用的界面。
          - CLI 提供确定性操作与结构化数据；Web 提供浏览器可视化浏览；Neovim 提供 Change 文件级文本审阅。
        acceptanceCases: []
  element:internal-agents:
    declaration:
      identity: internal-agents
      kind: element
      parent: agents
      title: Internal Agents
      definition: Internal Agents 是在与主 Agent 隔离的上下文中接受委托、独立取得依据并交付结果的执行主体，独立区分于端到端编排身份。它们包含只读 Reviewer、按检查或实施模式受托的 Optimizer 与 Experimenter，各角色按职责执行审查、优化或实验；不承担用户设计确认、Change 关闭或 Semantic Model 提升。
    sections:
      - name: 独立读取判断依据
        body: |-
          Internal Agents SHALL 按角色与委托问题独立读取所需依据。Reviewer、Optimizer 读取 Semantic Model、Change 与当前项目证据；Experimenter 读取问题、约束、决策背景和所需项目证据，不要求尚未形成的完整 Change。

          内部角色 SHALL NOT 继承 `apply.before` 或其他阶段的 hook 内容。Reviewer、Optimizer、Experimenter SHALL 各自遵循 `reviewer.before`、`optimizer.before`、`experimenter.before` 的 hook 内容（由角色说明中的固定读取指令取得），作为内置角色指导之外的附加要求，没有内容不增加义务；协调者不转交这些内容，仍可在委派中传入其他任务相关项目约束。
        acceptanceCases: []
      - name: 输出结构化结论
        body: Internal Agents SHALL 向主 Agent 返回足以支持后续编排的证据与结果。Reviewer 返回所评估范围的独立结论与修正事项；Opt 在 inspection 返回证据化机会及预期收益、成本风险和验证方法或停止依据，在 implementation 返回实际保留改动、行为保持依据、测试与证据、放弃及遗留问题、后续建议；Experimenter 返回方法、观察结果与限制。Opt 的交付不决定整个 Optimization 完成，其自测不作为独立 Review；主 Agent 决定后续投入与最终验证，不替用户确认设计。
        acceptanceCases: []
      - name: 不关闭 Change
        body: |-
          Internal Agents SHALL NOT 关闭 Change。

          - **验证结论通过**

            - Internal Agent 判断当前状态满足门禁
            - Closure 仍由 Agent 编排
        acceptanceCases: []
      - name: 不提升 Semantic Model
        body: |-
          Internal Agents SHALL NOT 提升 Semantic Model。

          - **Candidate 通过评估**

            - Internal Agent 没有发现阻塞问题
            - 它不执行 promotion
        acceptanceCases: []
      - name: 不替代确定性查询
        body: |-
          影响发现、模型导航和关系查询 SHALL 由 CLI 与 Web 承担，而不是由 Internal Agents 重做。

          - **需要模型影响上下文**

            - Internal Agent 需要确定性关系信息
            - 它消费 Interaction Surface 提供的结果
        acceptanceCases: []
      - name: 按角色限定操作能力
        body: Reviewer SHALL 只读判断，不修改项目、Change、Quality、Checkpoint 或 Git history，也不执行有副作用的真实操作；其工具可用范围与主 Agent 相同，不以工具白名单、编辑否决或硬只读沙箱代替行为约束。Optimizer SHALL 在 inspection 模式只读检查，在 implementation 模式仅于授权组范围修改相关实现与测试、执行局部验证，缺少当前行为的证据时先按证据与测试质量指导建立证据再修改；结果提交由协调者负责；Experimenter MAY 编写并执行受托实验。三者均不承担用户确认、正式模型提升或 Change 关闭，最终验证范围由主 Agent 决定。
        acceptanceCases: []
      - name: 在隔离上下文中独立判断
        body: Internal Agents SHALL 在与主 Agent 隔离的上下文中接受委托并独立工作。Reviewer 独立评估，不依赖实现对话的结论或主 Agent 的判断；full-change Review 失败后对修正的 incremental Review 续用给出该失败意见的 Reviewer，其他 Review 由新的 Reviewer 执行。新的 Optimization 探索由 fresh-context Opt 独立读取并执行，中断恢复可在旧执行者停止后由原 Opt 或接手者继续同一委托；Experimenter 独立设计与执行所委托实验。
        acceptanceCases: []
  element:list-command:
    declaration:
      identity: list-command
      kind: element
      parent: deterministic-operations
      title: List Command
      definition: List Command 定义 `xirang list` 的行为：扫描活动 changes，统计任务完成度，并支持 `--json`（含 qualityStatus）、`--long` 与 `--sort` 输出；它只表达当前 active-change 表面，不提供 Contract 扫描或 Contract JSON listing。
    sections:
      - name: Command Execution
        body: |-
          命令 SHALL 扫描并分析活动 changes。

          - **Scanning for changes (default)**

            - `xirang list` 不带 flags 执行
            - 扫描 `.xirang/changes/` 目录并排除 `archive/` 子目录
            - 解析每个 change 的 `tasks.md` 统计任务完成度

          - **显式列出 changes**

            - 使用 `--changes` 执行
            - 与默认行为一致地列出活动 changes
        acceptanceCases: []
      - name: Task Counting
        body: |-
          命令 SHALL 使用标准 markdown checkbox patterns 准确统计任务完成状态。

          - **Counting tasks in tasks.md**

            - 解析 `tasks.md` 文件
            - 统计已完成（`- [x]`）与未完成（`- [ ]`）任务并计算总数
        acceptanceCases: []
      - name: Output Format
        body: |-
          命令 SHALL 以清晰的可读表格显示 changes 与任务进度。

          - **Displaying change list (default)**

            - 展示 changes 列表
            - 显示 change 名称与任务进度列

          - **Long 输出**

            - 使用 `--long` 执行
            - 每个 change 显示 title、Delta 数量与 task status
        acceptanceCases: []
      - name: Empty State
        body: |-
          命令 SHALL 在无活动 changes 时提供清晰反馈。

          - **Handling empty state (changes)**

            - 没有活动 changes（只有 archive/ 或空 changes/）
            - 显示 "No active changes found."
        acceptanceCases: []
      - name: Error Handling
        body: |-
          命令 SHALL 优雅处理缺失文件与目录。

          - **Missing tasks.md file**

            - change 目录没有 `tasks.md` 文件
            - 以 "No tasks" 状态显示该 change

          - **Missing changes directory**

            - `.xirang/changes/` 目录不存在
            - 显示错误并提示 setup
            - 以 exit code 1 退出
        acceptanceCases: []
      - name: 排序保持确定性
        body: |-
          命令 SHALL 保持一致的 changes 排序以保证可预测输出。

          - **排序 changes**

            - 展示多个 changes
            - 默认按最近修改排序，`--sort name` 按 change 名称排序
        acceptanceCases: []
      - name: list --json 输出包含 quality 状态
        body: |-
          `xirang list --json` SHALL 为每个 Change 包含 `qualityStatus` 字段，该字段只反映新 Quality JSON 与 Seal 状态，不反映代码新鲜度。

          - **Seal 有效**：新 JSON 中存在 Seal 且其 Git commit object 可解析时，`qualityStatus` SHALL 为 `clean`。
          - **记录存在但 Seal 不可用**：新 JSON 存在但缺少 Seal 或其 commit object 无法解析时，`qualityStatus` SHALL 为 `dirty`。
          - **新记录不存在**：`.quality.json` 不存在时 `qualityStatus` SHALL 为 `MISSING`；旧 snapshot/log/evidence 不作为新协议记录。
          - **不比较实现状态**：HEAD 或工作区内容与 Seal commit 不同、工作区非 clean，均不得单独改变 `qualityStatus`。
          - **原 status 字段不变**：输出的 `status` 字段 SHALL 保持与原有逻辑一致（基于 task count）。
          - **措辞澄清关联**：存在有效 clarification 时 SHALL 输出 `qualityClarification: {commit, basedOn}`，其中 `commit` 是最新有效澄清的提交，`basedOn` 是实际受审提交；不存在有效澄清（包括被后续 full-change 取代）时省略该字段。该关联不改变 `qualityStatus`。
        acceptanceCases: []
  element:metamodel:
    declaration:
      identity: metamodel
      kind: element
      parent: semantic-model
      title: Metamodel
      definition: Semantic Model 使用的可扩展语义记法。它声明用于表达 Hierarchical Elements 的 Element Kinds 与用于表达 Relationships 的 Relationship Kinds，并可为每种 Kind 定义其所有实例共享的语义。
    sections:
      - name: 声明模型记法
        body: |-
          Metamodel SHALL 以稳定 identity 声明 Element Kinds 与 Relationship Kinds，并可规定各 Kind 的共享语义、契约策略、层级约束与关系端点约束。

          - **验证模型实体**

            - Element 或 Relationship 引用一个 Kind
            - 该 Kind 在 Metamodel 中存在且实体满足其约束
        acceptanceCases: []
      - name: 联合理解 Kind 变更
        body: |-
          Metamodel Kind 的变化 SHALL 与使用该 Kind 的 Element Declarations 或 Relationships 联合验证。

          - **修改 Kind 约束**

            - 一个 Kind 的共享约束发生变化
            - 目标模型中的全部相关实例按新约束重新验证
        acceptanceCases: []
      - name: 使用规范 Kind 字段
        body: |-
          Element Kind SHALL 声明 `identity` 与 `contract`，并可声明 `root`、`parents`、`children`、`nodePresentation`；`nodePresentation` SHALL 是可选 mapping，可声明 `shape`、`color`、`border`，其值域由 Xirang 与 LikeC4 适配所使用的显式枚举定义并由校验器约束。Relationship Kind SHALL 声明 `identity`，并可声明 `sourceKinds`、`targetKinds` 与 Kind 级 `presentation`；`presentation` SHALL 是可选 mapping，仅可声明 `color`、`line`、`head`、`tail`，各字段值域 SHALL 完整复用 LikeC4 公开支持的对应合法集合并由 Xirang 输入校验器严格执行。Kind 正文可表达其所有实例共享的语义。

          - **声明受约束 Relationship Kind**

            - Relationship Kind 限制允许的 endpoint Kinds
            - Metamodel 以 `sourceKinds` 与 `targetKinds` 声明并由模型校验器执行约束

          - **Element Kind 声明节点呈现**

            - Element Kind 声明合法 `nodePresentation`
            - 呈现只作为全局默认节点呈现，不改变该 Kind 的规范语义
            - 校验器验证字段和值合法性

          - **Relationship Kind 声明关系呈现**

            - Relationship Kind 声明合法 `presentation`
            - 该 Kind 的全部 Relationship instances 共享已声明的 `color`、`line`、`head` 与 `tail`
            - 未声明子字段分别继承 LikeC4 默认值
            - presentation 不改变 Relationship 的规范语义或 identity

          - **Relationship presentation 缺失**

            - Relationship Kind 未声明 `presentation`
            - 该 Kind 的 Relationships 使用 LikeC4 默认关系呈现

          - **非法 Kind presentation 被拒绝**

            - `nodePresentation` 或 Relationship `presentation` 包含未知字段、非法值或错误类型
            - 模型校验器返回 `ERROR`
            - 系统不将未知值自由透传给 LikeC4 renderer
        acceptanceCases: []
      - name: 默认开放 nesting
        body: |-
          未声明的 Kind pair constraint 不构成隐式禁止；显式声明的 parent/child 约束 SHALL 由验证器执行。

          - **未声明约束时通过**

            - parent kind 与 child kind 均存在且 Metamodel 未声明对应限制
            - containment SHALL 通过验证，不因深度或 kind pair 未列入固定表而失败
        acceptanceCases: []
  element:neovim:
    declaration:
      identity: neovim
      kind: element
      parent: interaction-surfaces
      title: Neovim
      definition: Neovim 是面向 Xirang 用户的编辑器内文本交互界面，独立建模以承载在 Neovim 中审阅活动 Change 的交互职责。它包含 Change Delta 文件的模型前后对比、Change Plan 阅读及返回源文件编辑的导航；不负责 Semantic Delta 编译、模型持久化或 Web 的图形化浏览，也不构成规范性语义来源。它与提供确定性操作的 CLI、提供浏览器可视化浏览的 Web 相区别。
    sections:
      - name: 浏览 Change 内容
        body: |-
          Neovim SHALL 为一个活动 Change 提供独立审阅 tab 与不影响全局 quickfix 列表的左侧文件列表。列表 SHALL 按 Delta 分区分组且可展开，列出 Change 中实际存在的全部 Delta 文件，并列出实际存在的 `proposal.md`、`design.md` 与 `tasks.md`。用户 SHALL 可通过 `<Tab>` 与 `<S-Tab>` 在列表条目间切换。

          - Delta 文件按 `elements/`、`metamodel/`、`relationships/` 与 `views/` 分组。
          - Plan 文件作为 Change 专属条目呈现，不混入全局 quickfix 或 Change 之外的内容。
        acceptanceCases: []
      - name: 对比 Semantic Delta 对应的完整模型内容
        body: |-
          Neovim SHALL 将 Delta 源文件对应的模型内容呈现为左右两栏：左侧是当前 Semantic Model 对应的完整内容且只读，右侧是应用整个 Change 后 Expected Semantic Model 对应的完整内容且可编辑，并自动执行文本 diff。两侧 SHALL 使用一致的展示规范化。Delta 文件自身的差量内容 SHALL NOT 被误作完整目标模型内容。Plan 文件 SHALL 单栏只读呈现。

          - Relationship Delta 文件与其它 Delta 文件使用相同对比方式；关系文件包含多条操作时，两侧呈现对应的完整关系容器。
          - ADDED 对象的当前侧为空，REMOVED 对象的目标侧为空。
          - Expected Semantic Model 使用 Neovim 内存缓冲区承载编辑；临时投影不直接覆盖 Delta 源文件，Formal Semantic Model 不接受写入。
        acceptanceCases: []
      - name: 定位源文件并刷新审阅
        body: |-
          用户 SHALL 能从审阅条目跳转至对应的真实 Change 源文件编辑。Change 源文件保存或当前 Semantic Model 变化后，Neovim SHALL 自动重新取得审阅投影并更新文件列表与对比内容。通过右侧 Expected Semantic Model 保存成功后，Neovim SHALL 在现有审阅 tab 内刷新投影，并保留当前 Delta 源文件、焦点窗格、左右光标与视口位置、列表展开状态及宽度；重新呈现后的光标位置 SHALL 限制在有效范围内。首次打开时 Change 无效，Neovim SHALL 不创建审阅 tab，仅在消息区域提示无效；已打开的审阅在重新计算发现无效时 SHALL 撤下旧对比并提示无效，不得继续显示过期结果。

          - 跳转编辑的目标是 Change 中对应的真实 Delta 或 Plan 文件，而非临时展示内容。
          - 当前 Change 或模型发生变化后，较早开始的异步投影结果 SHALL NOT 覆盖更新的结果。
          - 写回失败时，Neovim 保留右侧编辑草稿，不以旧投影覆盖它。

          Change 选择 SHALL 从成功的 list 查询解析完整 changes 数据，审阅 SHALL 从成功的 show --review 查询读取完整模型与 Plan 数据；命令失败时从 stderr 读取诊断，不把缺失或部分结果当作有效查询。通道调整 SHALL 保留现有刷新、异步顺序及视图状态保证。
        acceptanceCases: []
      - name: 保存 Expected Semantic Model 微调
        body: |-
          用户 SHALL 能通过保存右侧完整 Expected Semantic Model 文本请求 CLI 写回当前 Delta 源文件。Neovim SHALL 只允许编辑右侧目标模型，左侧当前模型与 Plan 保持只读。CLI 报告被忽略的不支持字段时，Neovim SHALL 在 status bar 提示用户；受支持的 `definition` 与 Contract Section 修改仍 SHALL 正常保存。写回失败时 SHALL 保留草稿供继续编辑或重试。

          - **修改 Definition**

            - 用户修改可见 Element 的 `definition` 并保存
            - CLI 将完整目标 Definition 写回对应的 Element Declaration `MODIFIED` Entry

          - **微调或删除 Section 内容**

            - 用户修改 Section 正文、Acceptance Cases 或删除 Section 中部分内容并保存
            - CLI 将该 Section 写为 `MODIFIED`

          - **增加、删除或改名 Section**

            - 用户新增完整 Section、删除整个 Section，或修改现有 Section 标题并保存
            - 新 Section 写为 `ADDED`，删除的 Section 写为 `REMOVED`，标题修改写为旧 Section `REMOVED` 与新标题 Section `ADDED`

          - **混合支持与不支持编辑**

            - 用户同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
            - CLI 保存支持的修改，忽略其它修改
            - Neovim 在 status bar 提示被忽略的修改，成功刷新后显示 CLI 接受的目标内容

          - **保存无效目标**

            - CLI 拒绝写回并返回错误诊断
            - Neovim 保留用户的右侧草稿，左侧仍不可编辑

          Neovim SHALL 根据 CLI 退出码判断保存结果：退出码 0 且 stdout 为空时仍视为保存成功，并在现有 tab 刷新 accepted projection；stdout 有 ignoredChanges 时继续在 status bar 展示被忽略字段。非零退出码时 SHALL 读取 stderr 中的结构化诊断、呈现具体失败并保留未保存草稿。stdout 为空不得被当作 JSON 解码失败或保存失败。
        acceptanceCases: []
  element:optimization:
    declaration:
      identity: optimization
      kind: element
      parent: quality
      title: Optimization
      definition: Optimization 是 Quality 中保持目标语义与行为的实现改进活动，独立承载只读机会发现、授权组实施、局部验证和结果交付。它从独立基线 Review 后的干净上下文检查开始，协调者选择实施范围、后续投入和验证范围，Reviewer 评估累计保留改动。代码历史与恢复由 Git 承载，不由 Quality 复制。
    sections:
      - name: 读取完整优化依据
        body: |-
          Optimization SHALL 读取 Semantic Model、Change、当前代码、通过的基线 Review 及其 commit、Opt 委托范围、项目证据与既有 Opt opinions。后续委托基于累计改动后的实际状态，不能假定基线 Review 审查过这些改动；代码恢复依据从 Git history 取得，不依赖 Quality checkpoint。

          每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。
        acceptanceCases: []
      - name: 优先消除不必要复杂度
        body: |-
          Optimization SHALL 优先识别可删除或简化的不必要复杂度。

          - **正确实现含冗余复杂度**

            - 删除或简化可保持行为
            - Optimization 将其作为候选事项

          抽象增加、合并或删除 SHALL 按对职责、控制流和修改局部性的具体收益判断；函数、文件、层数和体积本身不决定优劣。
        acceptanceCases: []
      - name: 优化必须存在的工作
        body: |-
          Optimization SHALL 评估必要工作是否可通过更合适的算法、数据结构、控制流、I/O 或资源使用提高效率。

          - **必要工作存在可证明低效**

            - 更合适实现可保持目标语义
            - Optimization 可形成候选事项
        acceptanceCases: []
      - name: 只选择有价值且可验证的事项
        body: |-
          选中的优化 SHALL 有可说明的实际收益、充分代码证据、目标语义与行为保持约束、相称的成本风险和可执行验证。Opt 与主 Agent 根据证据及委托约束判断价值，不要求固定收益等级或 CLI 门槛。用户给出的收益、范围、预算与停止条件 SHALL 遵守；没有新证据或实质进展的重复尝试 SHALL 停止，并在交付 Opt opinion 时记录处理结果。

          - **收益无法证明**：仅重排代码而无效果或收益依赖未知条件时，不声称已证明收益；获得适用证据后再判断是否实施。
        acceptanceCases: []
      - name: 语义变化形成新 Change
        body: |-
          改变 Expected Semantic Model 的建议 SHALL 形成新的 Change。

          - **建议会改变目标行为**

            - 候选方向不是行为保持优化
            - 它不在当前 Optimization 中实施
        acceptanceCases: []
      - name: 无需继续优化时完成
        body: |-
          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

          Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

          Opt opinion SHALL 按模式报告机会、实际保留结果、验证、失败或放弃事项及继续建议，不要求证明不存在更多机会。适用测试在实施过程中运行，Quality 不保存原始测试输出或判断其客观成功。
        acceptanceCases: []
      - name: 在独立审查基线后开始
        body: Optimization SHALL 在实现通过独立 full-change Review 后默认启动干净上下文的只读检查；协调者不以自己的无需优化判断替代这次独立发现。实施只在明确授权后开始。后续 Opt 可基于累计优化状态，不强制每批取得新基线 Review。实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。
        acceptanceCases: []
      - name: 委托内执行与局部验证
        body: |-
          inspection SHALL 独立只读评估当前实现，动态选择可读性、可维护性、认知与结构复杂度、性能、资源、健壮性、封装、类型安全、扩展性等适用维度，允许评估未列出的相关维度。返回具有具体代码证据的机会、预期收益、成本、风险和验证方法，或说明无需继续。结构信号本身不能证明修改价值，程序体积小不能作为无需维护质量评估的依据。

          implementation SHALL 仅实施获授权的一组相关改进并验证行为，保持目标语义和项目行为；可在组内连续修改、合并与局部验证后统一交付，不要求每个函数修改后交回。范围外机会只报告、不自行实施。既有发现和尝试是结合当前实现重新评估的证据，不是必须保留的结论；没有改动是合法结果，不为证明任务价值制造工作。

          实施前 SHALL 检查对应行为证据，行为覆盖缺失时按证据与测试质量指导先建立当前行为的可信证据；实施后运行局部验证，低风险不免除验证。协调者判断最终验证范围，自测不代替独立 Review。
        acceptanceCases: []
      - name: 按证据处理问题
        body: Opt SHALL 区分优化引入的问题、优化前已存在且被基线 Review 漏掉的当前 Change 正确性缺陷、无关历史问题及需求契约冲突。优化问题可依据 Git 中实际代码状态局部修正或撤销；基线缺陷的证据 SHALL 交给主 Agent 判断并安排修复，可继续委托 Opt 或由主 Agent 处理，修正必须形成不同 Git commit，并经针对问题及影响的独立 Review 后才能作为已处理。无关历史问题记录在 Opt opinion 并告知，不自动扩大范围；需求契约冲突交给主 Agent 澄清，需要用户决策时询问用户，不擅改目标语义。无法确认恢复可靠时停止并交回主 Agent，不以未解决状态完成。
        acceptanceCases: []
      - name: 按实际影响确定文件范围
        body: |-
          Opt SHALL 以当前 Change 目标和证据化影响为界，按需追踪调用、依赖及其他调用方，允许必要的实现/测试文件新增、删除或移动，不固定为原文件列表或一层依赖。

          - **公共辅助函数**：优化当前 Change 新增的查询逻辑需要调整其调用的公共辅助函数，可以纳入，但必须检查其他调用方；顺便重构另一套无关查询系统超出本次委托。
        acceptanceCases: []
  element:optimizer:
    declaration:
      identity: optimizer
      kind: element
      parent: internal-agents
      title: Optimizer
      definition: Optimizer 是受协调 Agent 委托、独立读取证据并评估或实施行为保持改进的 Internal Agent。它以 inspection 承担只读机会检查，以 implementation 承担授权组内修改与局部验证，交付发现、保留结果、证据与限制。提交结果、后续投入、独立 Review 编排和 Change 收尾由协调者负责；它不替代 Reviewer 或决定目标语义。
    sections:
      - name: 独立取得 Optimization 依据
        body: Optimizer SHALL 独立读取 Semantic Model、Change、当前代码、已通过的基线 Review 及其 commit、委托范围、项目证据和既有 Opt opinions。新探索使用 fresh context；恢复时主 Agent 确认旧写入者已停止后，由原 Opt 或接手者检查 Git history 与当前状态。Optimizer 不把主 Agent 的实现判断当作事实，也不依赖 Quality checkpoint。
        acceptanceCases: []
      - name: 交付结构化 Optimization 结论
        body: |-
          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

          inspection SHALL 报告机会、依据与预期收益、成本、风险、验证方案或停止依据；implementation 报告实际保留改动、收益及影响、行为保持依据、实际验证结果和证据位置、放弃与撤销原因、遗留问题及后续建议。每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

          CLI 分配意见写入 revision；交付不代表 Change 完成，协调者负责后续投入及必需独立 Review。
        acceptanceCases: []
      - name: 在委托范围内修改并测试
        body: |-
          inspection SHALL 独立只读评估当前实现，动态选择可读性、可维护性、认知与结构复杂度、性能、资源、健壮性、封装、类型安全、扩展性等适用维度，允许评估未列出的相关维度。返回具有具体代码证据的机会、预期收益、成本、风险和验证方法，或说明无需继续。结构信号本身不能证明修改价值，程序体积小不能作为无需维护质量评估的依据。

          implementation SHALL 仅实施获授权的一组相关改进并验证行为，保持目标语义和项目行为；可在组内连续修改、合并与局部验证后统一交付，不要求每个函数修改后交回。范围外机会只报告、不自行实施。既有发现和尝试是结合当前实现重新评估的证据，不是必须保留的结论；没有改动是合法结果，不为证明任务价值制造工作。

          实施模式 SHALL 先检查现有行为证据；行为覆盖缺失时，在改实现前按证据与测试质量指导建立当前行为的可信证据，再修改实现，运行相关局部测试并如实报告。按影响追踪依赖、检查并验证公共调用方与组合行为，可新增、删除或移动必要实现与测试；不自行扩大授权范围。
        acceptanceCases: []
      - name: 保存进展并可靠恢复
        body: Git SHALL 承载协调者核对并提交的优化结果与恢复历史；Quality 不保存委托开始、暂停、进度或中间恢复位置。已交付 Opt opinion SHALL 关联起始 `baseCommit` 与交付 `resultCommit`。中断工作没有完成 opinion，主 Agent SHALL 在确认旧写入者停止后依据 Git history、working-tree status 和当前代码决定继续、修正或撤销；不得把未提交或未交付改动认定为已交付 Opt opinion。恢复不可靠时停止并交回主 Agent。
        acceptanceCases: []
      - name: 负责问题分流与取舍
        body: Opt SHALL 区分优化引入的问题、优化前已存在且被基线 Review 漏掉的当前 Change 正确性缺陷、无关历史问题及需求契约冲突。优化问题可修正或撤销并在 Opt opinion 中如实记录；基线缺陷的证据 SHALL 交给主 Agent 判断并安排修复，修正形成不同 Git commit 后须通过针对问题及影响的独立 Review。无关历史问题记录并告知，不自动扩大范围；需求契约冲突交给主 Agent 澄清，需要用户决策时询问用户，不擅改目标语义。恢复失败时按 Git 状态报告不确定性，不以未解决状态完成。
        acceptanceCases: []
  element:participants:
    declaration:
      identity: participants
      kind: element
      parent: collaboration-structure
      title: Participants
      definition: Participants 是 Realization 中参与意图授权、语义判断与项目落实的行为主体。由用户与 Agents 组成：用户保留意图与关键授权；Agents 依据 Semantic Model、Change、用户决策与项目证据推进 Realization，并通过 Interaction Surfaces 完成查询、投影与确定性操作。
    sections:
      - name: 由用户与 Agents 组成
        body: |-
          Participants SHALL 由用户与 Agents 组成。

          - **识别协作主体**

            - Realization 分配授权或执行职责
            - 职责归属于用户或适用 Agent
        acceptanceCases: []
      - name: 用户保留意图与关键授权
        body: |-
          Participants 的协作结构 SHALL 保留用户对意图与关键事项的授权权力。

          - **需要关键授权**

            - 事项必须由用户判断
            - Agents 等待用户授权
        acceptanceCases: []
      - name: Agents 依据语义与证据推进
        body: |-
          Participants 的协作结构 SHALL 由 Agents 依据 Semantic Model、Change、用户决策与项目证据推进 Realization。

          - **Agent 推进工作**

            - 用户已提供必要授权
            - Agent 使用规范语义与证据继续落实
        acceptanceCases: []
      - name: 通过 Interaction Surfaces 操作
        body: |-
          Participants SHALL 通过 Interaction Surfaces 完成查询、投影与确定性操作。

          - **需要确定性查询**

            - Participant 需要模型或 Change 信息
            - 通过 Interaction Surface 获取结果
        acceptanceCases: []
  element:post-propose-validation:
    declaration:
      identity: post-propose-validation
      kind: element
      parent: propose-workflow
      title: Post-propose Validation
      definition: Post-propose Validation 在 Propose 交接前核对设计依据、目标语义和计划的一致性，按修订影响确定复核范围。普通修订校验完整目标及任务，新建或复杂修订还审阅完整生效差异。报错阻塞就绪，警告按影响披露。
    sections:
      - name: 计划一致性复核
        body: |-
          Post-propose Validation SHALL 在确定性校验前按适用范围将 change-local Contracts、`proposal.md`、`design.md`、Semantic Delta 与 `tasks.md` 联合对照各阶段取得的用户确认；不得仅以制品互相一致代替来源忠实性。复核 SHALL 检查修订决定在目标态中的每一处出现，包括 Delta 未改动的 Contract 文字；只有 Plan 保留准确的历史描述。已确认来源能确定修正方式时 SHALL 自行修正；属于共享决策分级中的用户裁决时 SHALL 呈现全部发现，一次请求一个决策并等待确认。既定范围内细节 MAY 在完成时披露，但不得借此大量扩写设计。新确认的行为及推导补充的可观察保证 SHALL 贯穿 Delta 与 Plan，不只藏于 design 或 tasks。复核 SHALL 确认 design.md 写明关键路径保证及各自的验证方式，缺失时补写。

          复核 SHALL 检查两段覆盖：已采纳且适用的记录内容到目标语义，以及需实施的目标语义到 `tasks.md` 的目标归属。第一段 SHALL 按性质、决策状态与适用性筛选规范内容，直接核对条件、数值、例子、反例、时序与例外的目标语义；影响目标的 pending 决策先解决，excluded 与 informative 不强造 Contract。第二段 SHALL 检查本 Change Semantic Delta 中需要实现的每个 Section 都由交付它的目标引用，且每条 Verify 与所引 Contract 一致，不比它更窄、更宽或与之矛盾；不逐项假设单个结果出错再要求 Verify 单独判出，也不提前要求文件、命令、测试动作或逐项 executable Check。确定性校验报出未被引用的 Delta Section 或被移除 Element 时，SHALL 视为 tasks 覆盖缺口：按 tasks 的写作要求补齐引用，或在审阅中向用户说明该 Section 为何无需实现。引用存在不证明归属正确或 Verify 一致；双方共同遗漏的确认细节仍阻塞完成。缺失行为先补 Contract，再调整 Plan；未决意图交由用户裁决。

          - **检测到矛盾时自行修正**
            - 任务目标或 Verify 与 change-local 目标语义冲突，或比所引 Contract 更窄、更宽
            - 来源能确定修正方式时 SHALL 修正后继续复核，否则询问用户

          - **矛盾反映用户意图不对齐**
            - 已确认来源不足以裁决
            - SHALL 呈现发现并等待用户决定，不自行新增目标行为

          - **复核干净时无声继续**
            - 未发现矛盾或覆盖缺口
            - SHALL 进入确定性校验，不要求用户确认每一个制品

          - **复核由 Propose 完成**
            - Apply 启动实施
            - Apply SHALL NOT 重新执行 Formation 的计划一致性复核

          - **引用落在不交付该 Section 的目标上**
            - Section 被引用，但引用它的目标并不交付该 Section
            - SHALL 改由交付它的目标引用，不能以引用存在宣称已覆盖

          - **目标到任务存在遗漏**
            - 需要实现的 Section 没有交付它的目标
            - SHALL 新增或调整目标并引用该 Section，不在任务内另造规范语义

          - **未被引用的 Delta Section**
            - 确定性校验报出某个 MODIFIED Section 未被任何目标引用
            - 该 Section 需要实现时，SHALL 由交付它的目标引用，没有这样的目标时新增目标；只澄清措辞时，SHALL 在审阅中说明无需实现的原因
        acceptanceCases: []
      - name: 完整机制自查
        body: |-
          Propose SHALL 在保证边界内用适用的边界或竞争事件序列检验机制、不变量、时序及验收结果，具体推演初始状态、事件顺序与预期结果，并检查实现方案能否落实这些结果；只列出场景名称不构成机制检查。发现问题时 SHALL 区分表达或推导错误与缺失决策。前者依据已确认设计修正，后者先向用户询问；结构合法与引用有效不能证明机制正确。

          SHALL 对支撑实施方案达成验收结果的关键假设应用方案评估要求：复用仍适用的证据，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，独立判断方案是否可行及能否在约束下达成预期结果，并向用户表达判断和关键理由。用户确认不自动成为可行性证据；方案失败本身不证明意图理解错误或目标不可实现。先定位事实判断、方案或意图理解中的问题，不能因自身方案失败就要求用户重述已清楚的意图。

          - **已采纳路线遇到反证**：来源已确认路线，但项目证据否定关键假设时，指出实际问题并按缺口处理规则修订或返回 Explore，不据确认宣称可行。
          - **推演中的方案失败**：先复核方案及假设；只有证据暴露意图歧义或约束冲突时才请求对应裁决，不能把一个方案不成立等同目标不可能实现。
        acceptanceCases: []
      - name: 收尾确定性校验门禁
        body: |-
          Post-propose Validation SHALL 在计划一致性复核与用户裁决后的最终制品上执行确定性校验作为收尾门禁：普通修订运行 `xirang validate --change "<name>" --json`，联合校验整个目标、绑定记录的已确认结构和任务。新建及复杂修订运行 `xirang validate --change "<name>" --preview --json` 并审阅生效差异；报错阻塞 Apply 就绪声明，最多修复一轮、复检一次，警告本身不阻塞。格式修复 SHALL 仅重述已有承诺，不得为了满足校验器而新增限制或行为；修复后 SHALL 重新核对受影响的语义结论。

          - **报错阻塞 Apply 就绪声明**

            - 确定性校验返回报错
            - SHALL 阻塞 Apply 就绪声明
            - SHALL 最多修复一轮并复检一次

          - **修复后报错残留**

            - 修复一轮并复检后仍有报错
            - SHALL 保持阻塞并报告残留报错

          - **仅警告不阻塞**

            - 确定性校验仅有警告且语义就绪已满足
            - 警告本身 SHALL 不阻塞 Apply 就绪声明
            - SHALL 说明警告对用户判断的影响；已审过且影响未变的警告不重复说明

          Propose 的工作流提示 SHALL 只引导只读预览，不调用归档或写入正式模型。
        acceptanceCases: []
  element:project-build-role:
    declaration:
      identity: project-build-role
      kind: element
      parent: agent
      title: Project Build Role
      definition: Project Build 是 Agent 构建或重建 Semantic Model 的工作身份。它在用户授权的探索范围与声明的权威依据下，编写完整的 Candidate Semantic Model，使用 CLI 做只读校验，向用户呈现 valid Candidate 与 review digest；仅在用户确认后，由 CLI 将 Candidate 原子提升为 Semantic Model。
    sections:
      - name: 在授权边界内写入 Candidate
        body: |-
          Project Build Role SHALL 在用户授权范围与权威依据下写入 Candidate Semantic Model 与临时 `build.md`。

          - **Project Build 需要编译语义**

            - Agent 已获得范围和依据授权
            - 它只在 Candidate 工作区写入构建制品
        acceptanceCases: []
      - name: 呈现 Candidate 并请求确认
        body: |-
          Project Build Role SHALL 仅在完整 Candidate 通过 deterministic validation 与 clean-context semantic review 后，向用户呈现 Candidate、Formal comparison、审查信息与 review digest，并请求用户确认精确版本。

          - **Candidate 完成全部审查**

            - CLI 返回有效 digest 且 semantic review PASS
            - Agent 请求确认而不自行作出授权决定
        acceptanceCases: []
      - name: 通过 CLI 推进确定性门禁
        body: |-
          Project Build Role SHALL 使用 CLI 执行 Candidate 校验与经授权的 promotion，SHALL NOT 手工重做这些确定性操作。

          - **用户确认当前 Digest**

            - Agent 获得精确版本授权
            - 它调用 CLI promotion
        acceptanceCases: []
      - name: 编排 Modeling Decision Gate
        body: |-
          Project Build Role SHALL 识别会改变目标 Semantic Model 的未决选择，向用户提供受限选项，并将裁决作为例外 provenance 记录到 `build.md`。

          - **实现证据不能唯一确定用户意图**

            - 多个目标语义与现有权威相容
            - Agent 暂停相关编写并请求用户裁决
        acceptanceCases: []
      - name: 委托 Clean-context Semantic Review
        body: |-
          Project Build Role SHALL 将 structurally valid Candidate 的审查入口和权威依据交给通用 read-only clean-context subagent，SHALL NOT 将自身完成声明作为审查证据。

          - **Subagent 返回阻塞 Finding**

            - semantic review 返回 BLOCKER 或 HIGH
            - Agent 修正 Candidate 或返回 Modeling Decision Gate
        acceptanceCases: []
      - name: 执行 Promotion 后检查
        body: |-
          Project Build Role SHALL 在经授权 promotion 后执行 Candidate status、四分区目录和 Formal validation 检查，并只在全部满足时报告完成。

          - **Formal validation 失败**

            - promotion 命令已经成功但 post-check 失败
            - Agent 报告当前状态且不自动重试 promotion
        acceptanceCases: []
      - name: 初始阶段检测 subagent 可用性并询问模型
        body: |-
          Project Build Role SHALL 在初始询问阶段（与探索范围选择同时）检测当前环境是否可用 subagent，可用时询问用户 subagent 应使用什么模型。

          - **检测 subagent 可用性**

            - Build 启动且用户已选择探索范围
            - Agent SHALL 检测当前环境是否提供 subagent 能力
            - 可用时 SHALL 询问用户后续 subagent 使用什么模型

          - **Subagent 不可用**

            - 当前环境无法提供 subagent
            - Agent SHALL 继续使用自身模型完成迁移工作
            - 非复制改写仍应由 Agent 选择内容归属
        acceptanceCases: []
      - name: 审查已恢复内容不复活退役语义
        body: |-
          Project Build Role SHALL 在委托 clean-context semantic review 时，要求 subagent 检查 recovered legacy/formal 内容是否匹配当前行为且不复活退役词汇或已记录排除项。

          - **Review 发现已恢复内容包含退役行为**

            - subagent 发现 recovered 内容正向使用已排除的语义（如 Spec store、architecture-delta.c4 持久化、impact-sweeper）
            - review 返回 BLOCKER 或 HIGH finding
            - Agent 修正 Candidate 后重新审查
        acceptanceCases: []
      - name: 区分用户与 Agent 修改后的 promotion 处理
        body: |-
          Project Build Role SHALL 在 promotion 前重跑 `candidate validate --json` 并核对之前独立审查的 digest。无论谁修改 Candidate，已知修改或 digest 不同均 SHALL 使原审查及用户确认失效；Agent 须重新发起 clean-context review，再请求用户确认新的 review digest。用户手动编辑不构成确认；此规则不依赖是否有 Record。多次 review 和重新验证是预期流程。

          - **用户修改 Candidate 元数据**

            - 用户修改已审 Candidate 的 `candidate.yaml`，其他 Candidate 文件不变
            - 重新验证产生不同 digest；须重新独立审查并取得用户对该 digest 的确认才可提升。
        acceptanceCases: []
  element:project-config-loading:
    declaration:
      identity: project-config-loading
      kind: capability-specification
      parent: project-config-management
      title: 项目配置
      definition: 项目配置是单个息壤项目的配置读取与使用契约。它独立承载项目配置文件选择、字段校验、安全回退、有效值与默认值、语言和规则作用域、引用解析及版本元数据，为 CLI、运行时和 Agent 提供一致的项目配置；用户意图授权与实际规则执行由对应 Agent 和操作承担。
    sections:
      - name: Scope and Non-goals
        body: 项目配置 SHALL 承担单个项目配置的文件选择、字段校验、归一化、默认值、引用解析和消费作用域，为 CLI、运行时与 Agent 提供一致数据。普通读取不修改文件；配置整体诊断、版本迁移、用户授权和实际执行由对应能力承担。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          项目 hooks 的制品点 SHALL 使用当前 schema 的制品 ID。四分区差量的点为 `semantic-delta.before`，它作用于 semantic-delta 制品的完整内容；proposal、design、tasks 的点不混入该内容。

          项目配置 SHALL 经文件选择、字段解析和归一化形成有效值，再按字段作用域供对应工作消费。

          #### 文件与有效数据

          读取 SHALL 优先 `.xirang/config.yaml`，缺失时选用 `.xirang/config.yml`，不合并；Windows、macOS、Linux 通过平台路径解析定位。每次 CLI 查询读取当前磁盘内容。字段独立校验，合法值经共享管线归一化，消费者不重解 raw YAML。解析层 schema 可省略；有效值为非空合法字符串。

          新配置功能性默认值 SHALL 为 configVersion: 3、schema: semantic-model、decomposition: .xirang/references/model/decomposition.md、architecture.outline.definitionDepth: 2、extensions: [git]、git.isolation: ask、git.merge.strategy: no-ff、git.branch.deleteAfterArchive: false。可选 context、hooks、reach、语言覆盖和 git.commitGuide 以注释示例介绍。setup 使用这些默认值；适用版本迁移只补缺失的必要字段，并按精确旧值改写已失效的旧默认值，保留仍适用值、嵌套内容、注释和排版。

          configVersion SHALL 是不小于 1 的整数，由 setup/update 管理，与 CLI 软件版本和工作流 schema 区分；普通解析保留真实合法值，不为无效或缺失值制造 1。git.isolation 未配置时采用 ask，已有 worktree 等合法值保持。

          #### 只读配置校验

          `xirang config check` SHALL 对可正常解析和转换的项目配置继续按现有规则校验字段、版本与引用，配置不能升级不取消校验。YAML 解析或转换失败时报告 `CONFIG_UNREADABLE`，不从损坏内容恢复有效字段或推断引用，不追加基于推断的 `CONFIG_REFERENCE_UNREADABLE`。校验不修改配置，也不生成修复方案。

          项目配置读取与校验 SHALL 保留解析告警及各自适用的字段和引用诊断，JSON 模式下诊断经结构化 stderr 输出。YAML 转换成功时，不转发 YAML 库关于集合键转为字符串的提示，不为该提示拦截 Node 进程全局告警通道。

          #### 语言、背景、扩展与 hooks

          有效语言 SHALL 优先 proseLanguage；未配置时使用 docLanguage 的有效字符串读取别名，不改写磁盘。两者均未配置时不产生覆盖。新写或改写的自然语言标题、描述、理由、目标、风险及总结遵循有效语言；SHALL/MUST、结构及模板标题、IDs、schema keys、relation types、paths、commands 和代码标识保留原文。业务规格四个固定标题保持英文，MODIFIED Section 使用 exact title。英文项目术语可嵌入目标语言，普通句子不能被示例语言覆盖。

          context SHALL 为不超过 50KB 的字符串，原样保留换行、Markdown、URL、<、>、& 和引号；JSON 转义不改变解码内容。Agent 加载 common（或内部角色读取其内联的公共基础）后通过 `xirang config project --select context` 获取并读取背景。同 Agent、同项目、内容仍可用且未变时复用；切换项目、上下文丢失或自行修改相关配置后重读。用户外部编辑不触发文件监听或 session 自动刷新。缺失 context 不生成背景义务，重新读取核对不证明自然语言规则已执行。

          extensions SHALL 为有序列表，每项是内置扩展名或指向扩展目录的绝对路径或项目根相对路径；顺序决定同一 hook 点的拼接顺序。加载不读取扩展目录内容；扩展名、目录与 `extension.yaml` 的有效性由 check 与 hook 读取检查。普通加载、核心字段选择和 update 迁移 SHALL 只读取项目配置；扩展损坏不阻断核心查询或配置迁移。显式查询扩展字段、请求完整配置投影或运行 config check 时，SHALL 按已启用扩展声明确认命名空间归属；未声明或已退役的字段不作为扩展配置返回。以扩展声明的 `name` 为顶层键，内置 Git 沿用 `git.isolation` 等路径。

          hooks SHALL 为 hook 点名到非空字符串数组的映射，内容、Markdown 与换行原样保留，多行内容不拆分。合法键来自 hook 表，不按路径或名称模式推断；每个未知键单独告警并列出合法点，同一进程同一警告只交付一次。hooks 内容是内置指导之外的附加要求，不替代它们，排在已启用扩展的内容之后。

          proseLanguage/context 作用于所有适用制品；hooks 内容只在其 hook 点生效，缺失 context 或没有内容的点不产生附加义务。Git 扩展按需读取 git.isolation、git.merge.strategy 与 git.branch.deleteAfterArchive；Apply 与 Archive 撰写提交说明时读取 git.commitGuide。非结构工作不加载分解方法，不相关工作面不取得无关操作要求。context 读取与 hook 作用范围由 common 公共基础交付，写制品时的配置规则由 `configuration/use.md` 按需提供，修改协议由 edit reference 按需提供；已知未变配置不逐制品重复查询，不要求逐制品英文散文扫描。查询交付数据，静态指导单独承载规则。

          #### 指导与 Git 配置

          decomposition 与 reach SHALL 各为指向指导文件的非空路径，只接受绝对路径（含 Windows 盘符路径）或项目根相对路径，不接受内联文本；不含路径分隔符的值也按项目根相对路径解析，不再映射到 `.xirang/references/` 下的裸名称。字段缺失时分别采用默认文件 `.xirang/references/model/decomposition.md` 与 `.xirang/references/quality/reach.md`。加载不维护方法名单、不解释文件内容、不检查文件存在性；`config project --read <字段>` 与 check 检查所指文件存在且可读。

          git.isolation 接受 ask、branch、worktree、none；git.merge.strategy 接受 no-ff、ff-only、squash；branch.deleteAfterArchive 为布尔值。git.commitGuide 为可选的提交说明指导文件路径，接受项目根相对路径、`~/` 开头的路径与绝对路径，`~/` 按各平台用户主目录展开；没有内置默认文件，未配置时不读取任何模板。`config project --read git.commitGuide` 输出所指文件全文，文件不存在或不可读时告警并按未配置处理；指导引用的附带文件（如 `references/commit-template.md`）由 Agent 按需读取。定位使用平台用户主目录与路径解析（`os.homedir`、`path.resolve`）。路径字符串不改写，平台差异仅影响物理定位。

          #### hook 作用范围

          每个 hook 点的内容只在该点生效，作为内置指导之外的附加要求；空数组有效且不增加义务。阶段 `.before` 内容在离开该阶段后不作为后续阶段规则执行，不声称清除会话记忆；hook 内容不自动成为 Semantic Model 或设计制品，期间用户确认的设计决定正常交接。内部角色不继承任何阶段的 hook 内容，也不依赖协调者转交自身内容。context 为共同背景，制品点只约束对应制品，不借 `design.before` 承载 Explore 阶段指导。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          字段解析 SHALL 保留其他合法值，并将可定位诊断交付 stderr；check 对相同非法输入按其错误规则处理。

          | 条件 | 普通读取结果 |
          |---|---|
          | 文件不存在 | 空读取/安全默认，不创建 |
          | YAML 无法解析 | 警告并安全回退，不修复 |
          | schema 为数字或空串，context/语言为错误类型 | 警告并省略对应字段；schema 缺失在解析层不告警 |
          | context 大于 50KB | 报实际大小与限值并省略；恰好 50KB 接受 |
          | hooks 不是映射，或某点的值不是数组 | 告警并省略该字段或该点，保留其他合法点 |
          | hooks 数组含非字符串或空字符串 | 告警并只保留有效非空字符串 |
          | hooks 含 hook 表之外的键 | 对每项告警并省略，不阻断其他合法点 |
          | extensions 不是列表或某项不是非空字符串 | 告警并省略该项，保留其他扩展 |
          | decomposition 或 reach 非字符串、空串，或项目根相对路径含反斜杠或 .. 穿越 | 告警并省略，不回退默认文件；其他字段可用 |
          | git.commitGuide 为空串或非字符串 | 告警并省略，按未配置处理 |
          | git.isolation 非法 | 告警并回退 ask |
          | merge.strategy 非法或 branch.deleteAfterArchive 非布尔 | 分别告警并回退 no-ff 或 false |
          | definitionDepth 负数或非整数 | 告警并回退 2；其他合法字段可用 |
          | configVersion 缺失或非法 | 不伪造版本，不阻断其他合法字段；迁移另行拒绝 |
          | context 查询失败 | 报告失败，不声称已加载，也不阻断获取诊断或编辑指导 |

          加载 SHALL 忽略 profile、workflows、delivery、propose、optimization 及其子项；前三者给出可操作警告，propose 静默忽略。git.autoCommit、git.archive.commitMessage.convention、git.merge.commitMessage.convention、git.commitMessage.boundary、git.commitMessage.archive、git.commitMessage.merge 告警并省略，提示改用 git.commitGuide；stageRules、rules 与 apply.defaultIsolation 不进入有效值，告警并提示运行 `xirang update` 迁移；git.merge.messageFrom 不进入有效值。普通读取不改写磁盘，check 对明确忽略名单逐项警告并建议删除，仅有此类问题且其他配置合法时退出 0。

          hooks SHALL 沿用字段独立校验：空数组合法且无附加义务。config check 将未知 hook 点或非法值按既有错误规则退出 1；不修改配置。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 独立解析字段与 hooks
            body: schema 为 semantic-model、context 为 123、hooks["semantic-delta.before"] 为 ["Valid"]：返回 schema 和该点内容并对 context 告警。hooks["proposal.before"] 为 "not an array" 时不影响 semantic-delta；为 ["Valid rule",123,""] 时仅保留 Valid rule。
          - name: 语言优先与规范标记
            body: "proseLanguage: 中文 与 docLanguage: zh-CN 同时存在时使用中文；仅 docLanguage: zh-CN 时有效语言为 zh-CN。中文 prose 可写“生成 artifact 的 workflow 调用 propose”；普通英文说明不符合覆盖，canonical 标记及四个业务规格标题不翻译。"
          - name: Context 大小与原文
            body: 1KB 及恰好 50KB 的 context 均保留；51KB 被省略并报告大小/限值。包含 Markdown、URL、<、>、&、引号及多行内容时，JSON 解码后内容相同。
          - name: 背景复用与自行修改
            body: common 后进入 Explore 取得 context；切换 Apply 且背景未变、仍可用时复用，Git 扩展按需读取隔离配置。Agent 修改 context 后重新查询新值；外部修改不触发自动刷新。
          - name: 制品点匹配与附加性
            body: hooks["proposal.before"] 有 Rule 1、Rule 2 时，proposal 点完整保留两条，design 点不接收它们。proposal 点要求 rollback plan 时，与内置要求同时执行，不改变 design；没有内容的点不增加义务。
          - name: 默认值与用户值
            body: 新配置含 configVersion 3、decomposition .xirang/references/model/decomposition.md、definitionDepth 2、extensions [git]、git.isolation ask 和 Git 默认值。已有隔离值 worktree、自定义 decomposition 及注释时，适用迁移保留它们，不恢复缺失配置文件。
          - name: 分解路径解析
            body: decomposition 为 .pi/skills/xirang-project-decomposition/SKILL.md 时原样保留项目根相对路径；为 /opt/methods/c4.md 或 C:\methods\c4.md 时按绝对路径保留；为 c4 时按项目根相对路径 c4 解析，不再映射到 .xirang/references/c4.md。
          - name: 非法分解路径
            body: decomposition 为含 .. 穿越的项目根相对路径时告警并省略，不隐式注入默认文件；缺失字段则使用默认文件；reach 缺失时使用 .xirang/references/quality/reach.md。
          - name: Git 混合默认与非法值
            body: '只配置 merge.strategy: ff-only 时保留 ff-only，分支保留值为 false，isolation 为 ask，commitGuide 未配置。rebase 或字符串 "true" 分别回退 no-ff、false；git.commitMessage.archive 被告警并省略，提示改用 git.commitGuide。git.commitGuide 为 `~/.codex/skills/git-commit-reasons/SKILL.md` 时按当前平台的用户主目录定位；所指文件不存在时 `--read` 告警并按未配置处理。'
          - name: 可读与损坏配置的校验边界
            body: '配置可读、`configVersion: "1"` 且 decomposition 指向不存在的 `xirang-semantic-refinement.md` 时，config check 报告版本无效和 `CONFIG_REFERENCE_UNREADABLE`。相同旧值出现在无法解析或转换的 YAML 中时（包括根层显式值、别名和合并源），config check 只报告 `CONFIG_UNREADABLE`，不返回有效配置，不改动原始字节。'
          - name: 集合键转换提示与有效诊断
            body: "`optimization` 下的复合键 `? [a, b]` 可成功转换，独立的 decomposition 引用缺失时，`config project` 保留有效字段，`config check` 报告退役字段和 `CONFIG_REFERENCE_UNREADABLE`；两者均不发出集合键转换提示。"
          - name: 版本与忽略输入
            body: 'configVersion: 1 保留真实整数；字符串 "1"、0 或缺失不变成 1。optimization 输入不进入有效值，仅有此问题时 check 警告并退出 0，文件不变。'
          - name: 阶段 hook 隔离与交接
            body: hooks["explore.before"] 为 ["每次只讨论一个问题"]，hooks["apply.before"] 为 ["优先遵循本项目实现边界"]：Explore 仅取得前者，Apply 仅取得后者；Explore 中已确认的设计可交接，Explore 的执行规则不继续约束 Apply，内部 Optimizer 不自动继承 Apply 内容。
          - name: 空点与非法点
            body: hooks["explore.before"] 为 [] 时沿用内置指导；hooks["planner.before"] 为 ["自动规划"] 是未知点，普通读取告警并省略、check 退出 1；合法 apply 点仍保留；hooks["optimizer.before"] 为 ["保留回归测试"] 合法，只由 Optimizer 取得。数组 ["保留原文",123,""] 仅保留第一项并报告无效成员。
          - name: 未迁移的旧键
            body: configVersion 2 的配置仍含 stageRules.apply 与 apply.defaultIsolation：普通读取不把它们作为有效值，告警并提示运行 `xirang update`；运行后它们分别成为 hooks["apply.before"] 与 git.isolation。
  element:project-config-management:
    declaration:
      identity: project-config-management
      kind: capability-specification
      parent: project-tooling-configuration
      title: 配置管理
      definition: 配置管理是息壤对项目配置和全局工具配置的统一管理能力。它按作用域区分两类配置，提供发现、读取、校验、有效值与默认值，并管理项目配置的有界版本演进；项目内的开发要求由项目配置表达，全局配置保存工具级设置，Agent 承担用户授权判断与语义执行。
    sections:
      - name: Scope and Non-goals
        body: 配置管理 SHALL 管理项目开发要求与全局工具设置的独立作用域，提供配置发现、有效值、校验和项目配置版本演进。AGENTS.md 承载普遍约定，项目配置承载可解析操作策略和有明确消费范围的要求；项目偏好仅在当前项目持久化，不提供跨项目个人偏好或平行通用提示词系统。用户授权判断及自然语言要求的实际执行由 Agent 承担。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          配置管理 SHALL 联合提供作用域隔离、共享有效值与可靠版本演进，使配置入口、说明和实际行为一致。

          #### 配置作用域与统一定义

          系统 SHALL 以当前项目 `.xirang/config.yaml` 或 `.yml` 保存项目配置，以平台用户配置目录保存全局工具设置，不把全局工具设置自动迁移为项目偏好。项目偏好使用受支持的对应字段。字段说明、合法取值、默认值、CLI 文档和 YAML 注释示例 SHALL 来自一致的配置定义；可选项以注释示例介绍，不为展示而启用。

          用户 SHALL 能从 setup 完成提示、顶层 help、config 说明及 YAML 文件发现配置能力。config 展示可配置内容，config project 返回当前有效值，config check 解释可用性、来源、忽略/回退项、作用阶段/制品/操作及修正建议；说明可使用英文。用户可直接编辑或委托 Agent 修改配置。

          #### 有效读取与检查

          普通读取 SHALL 选择 `.yaml`，仅在其不存在时回退 `.yml`；同时存在时不合并。合法字段经共享归一化供 CLI、运行时与工作流消费，非法字段给出诊断并采用相应回退，不丢弃其他合法字段。每次 CLI 查询反映当前磁盘内容。全局读取按默认值合并有效设置，保留普通未知字段。

          只读 check SHALL 支持详细文本及 JSON，聚合所有可继续检查的独立问题，返回真实有效值、显式/默认来源和对应作用域；它不证明 Agent 已执行自然语言规则。`hooks["tasks.before"]` 仅约束 tasks.md 编写。检查说明采用的文件位置，同时存在的 `.yml` 须标明未采用。Windows、macOS、Linux 的定位和判断语义一致。

          #### 配置生命周期与版本演进

          只有 setup SHALL 创建项目配置。项目配置使用与软件发布号及工作流 schema 独立的整数 configVersion，基线为 1，由 setup/update 管理。update 只演进已有、可解析且版本合法的配置。CLI SHALL 保留最近 10 次迁移操作，容量按操作数计，不按发布次数或含当前版本的配置版本数计。

          update SHALL 在执行前验证完整所需迁移链。全部步骤和最终校验成功后，一次原子写回内容与新版本；按明确字段和受管说明清单补必要结构/说明及清理陈旧内容，报告实际修改，保留仍适用用户值、注释与排版，不按模式猜测所有权。已是目标版本时不重复迁移，重复 update 不重复插入、清理或报告。

          超窗口须给出项目当前版本、目标版本及 CLI 最低支持起始版本，用户先安装合适旧 CLI 完成前段迁移，再用最新版继续；跨多个窗口可重复分段迁移。CLI 不自动安装或运行旧 CLI，不跳过缺失步骤。

          项目 SHALL 以 context 表达共同背景，以 hooks 在 hook 表登记的点（阶段与其自查、Quality 子阶段、内部角色、制品编写及阶段完成后）追加指导，以 extensions 启用注入知识的扩展。每个点的内容只在该点生效，阶段离开后不继续作为后续阶段规则；没有内容无附加要求，内部角色不继承阶段内容。项目可通过 reach 选择保证边界指导文件，整份替换默认文件；审查协议不可配置。说明、有效查询与检查保持同一字段和作用域定义，用户确认的设计决定可正常交接。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          系统 SHALL 按下列条件交付诊断与结果，不以默认值冒充已验证配置。

          | 条件 | 结果 |
          |---|---|
          | 项目配置缺失、不可读或 YAML 损坏 | 普通读取安全回退；check 定位原因并退出 1；查询、check、update 不创建、恢复或修理文件，由用户或委托 Agent 处理 |
          | 未初始化、未知嵌套字段、未知制品规则名、非法值或引用不可用 | check 给出原因与修正建议、说明存在的回退，退出 1；其余可检查部分继续 |
          | 输入属于明确忽略名单 | 项目/全局读取忽略 profile、workflows、delivery、propose、optimization 及子项；普通读取不写磁盘，前三者给出可操作警告，propose 静默忽略；check 逐项警告并建议删除，仅有此类问题时退出 0 |
          | 可选字段缺失 | 展示默认行为或无附加要求，无错误时退出 0 |
          | configVersion 缺失、非整数或小于 1 | 拒绝迁移，原文件不变，不猜测版本或自动填 1 |
          | 项目版本高于 CLI 目标 | 原文件不变，不降级或删除较新字段，提示使用支持该版本的新 CLI |
          | 所需链不完整或超窗口 | 原文件不变，不先执行可用部分，报告版本范围及旧 CLI 中转方式 |
          | 任一步、最终校验或写入失败 | 原内容与原版本保持完整，不保留部分结果 |
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 发现并使用项目配置
            body: setup 后，提示含配置路径及 config、config project、config check 三个入口；YAML 有字段说明与可选注释示例，`hooks["tasks.before"]` 的作用限于 tasks.md。
          - name: 完整的十次迁移
            body: 目标 15，CLI 保留 5→6 至 14→15 共 10 次迁移。项目版本 5 的全部步骤及校验成功后，内容与版本一次提交为 15。
          - name: 超窗口不部分迁移
            body: 同一目标和窗口下，项目版本 3 保持原样；诊断含当前 3、目标 15、最低起始 5，并提示旧 CLI 中转。版本 15 不重复迁移。
          - name: 迁移失败保持原文件
            body: 合法配置迁移第二步失败或最终校验失败：内容及 configVersion 与迁移前一致，不出现半迁移状态。
          - name: 严格检查与普通读取
            body: 未知嵌套字段与合法语言配置同时存在：普通读取仍返回合法语言；check 报具体未知字段并退出 1，文件不变。仅有 optimization 输入问题时退出 0 并警告。
          - name: 缺失与双扩展名
            body: 配置缺失时 check 说明位置并退出 1，update 不重建；两种扩展名同时存在时只使用 .yaml 并列出 .yml 未采用。
          - name: 阶段与制品要求分离
            body: 只为 hooks["explore.before"] 配置讨论方法时，Explore 使用它，Propose/Apply 不作为自己的阶段规则执行；hooks["design.before"] 继续仅约束 design 制品，check 说明两个点的作用范围。
  element:project-tooling-configuration:
    declaration:
      identity: project-tooling-configuration
      kind: capability-specification
      parent: cli
      title: Project and Tooling Configuration
      definition: Project and Tooling Configuration 是 CLI 中建立和维护息壤项目及其工具环境的能力。它通过相应 CLI commands 初始化和更新息壤工作区，读取和管理项目配置，选择、安装、刷新与同步 Agent 工具集成，并维护息壤托管的 Agent 工作面及其 instructions、templates 与 references。
    sections:
      - name: Scope and Non-goals
        body: Project and Tooling Configuration SHALL 建立和维护工作区、配置及所选 Agent 工具集成，交付完整公共/阶段工作面和所需专项指导。它负责配置与交付的一致性，用户设计判断、Candidate 语义编写及项目实现由相应工作身份承担。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          系统 SHALL 通过 setup 建立新工作区并保留已有用户内容，不索取 Project Definition，不创建任何模型种子；正式模型由后续 Build 或首个 Change 建立。所选工具获得 common、六个阶段 skills、支持的内部 Agent 制品及共享 references。

          工作面 SHALL 支持 common 的自然语言阶段入口与直接阶段入口。补齐缺少公共指导时保留已选阶段，不循环加载；公共基础、阶段流程、专项规则各有唯一来源，按需加载并在同项目有效上下文中复用。复用不取消模型、Record、配置、Git 或 Quality 状态检查。

          语义写作、Design Record 和默认结构分解指导 SHALL 由框架单一来源交付，Build/Explore/Propose/Snack 按工作触发读取，不运行时依赖用户级 problem-framing skill。受管新增/更新/删除按明确名单定位，保留用户方法、skill 和未登记内容。物理路径通过平台 API 定位，Windows、macOS、Linux 等价。

          项目配置 SHALL 承载当前项目基础设置和作用域明确的偏好，AGENTS.md 承载普遍约定，全局工具设置单独管理。setup/help/config/YAML 使配置可发现；config project 返回有效值，config check 只读详细解释有效性、来源、范围与诊断；字段定义、说明和默认值一致。common 取得 context，修改协议按需加载，授权修改后重读验证，不自动保存模型建议。

          architecture.outline.definitionDepth SHALL 为非负整数，默认 2，共享默认值用于 setup、有效数据和 outline；显式 Definition projection 使用该默认，--definition-depth 仅覆盖当前调用，不裁剪层级树或控制浏览器展开。

          只有 setup SHALL 创建项目配置；update 对已有合法版本配置先验证完整链，仅保留最近 10 次迁移操作，全部成功后原子写回内容与版本。按明确清单补说明/结构、清理陈旧内容并报告，保护仍适用用户值、注释和排版，重复执行不重复修改。

          公共、阶段与内部角色工作面 SHALL 按 hook 表交付各点的附加指导：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，各阶段与内部角色只取得自身点的内容，与共同 context 分离。没有内容时采用内置指导，内部角色不继承阶段内容；hook 内容不自动形成模型内容，已确认设计正常交接。配置说明、查询、校验、生成面与 `.xirang/hooks.md` 使用同一张 hook 表。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          配置缺失/损坏时 SHALL 由用户或委托 Agent 处理，查询/check/update 不恢复。版本缺失、非法、较新、链不完整或执行失败时原文件不变，不猜测或填 1；超窗口报告当前/目标/最低起始版本并提示旧 CLI 中转，不自动安装或跳步骤。

          非法 definitionDepth 的普通读取 SHALL 告警并回退 2，check 报错误；其他合法配置可用。指导不可用、状态已变或正文丢失时须重新取得，不能用静态复用绕过适用门禁。受管同步只更新明确对象，不覆盖用户专用指导。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 项目与工具建立
            body: 用户只选择工具即可建立配置和对应工作面，不产生正式模型，所有公共/阶段入口可达。
          - name: 自然语言与直接入口
            body: 只加载 common 后说“探索一下这个需求”时进入 Explore；直接加载 Explore 时补齐 common，已选阶段不变。
          - name: 默认深度与覆盖
            body: 配置 definitionDepth 为 4 时有效查询和未被参数覆盖的 Definitions 使用 4；缺失默认 2，非法值普通读取回退 2 且 check 报错，命令覆盖不改配置。
          - name: 版本演进与内容保护
            body: 已有合法版本配置升级成功后原子提交内容/版本，用户方法、注释、排版保留；缺链或步骤失败不改变原文件。
          - name: 跨平台受管交付
            body: Windows、macOS、Linux 同步后，语义写作/Design Record/default refinement 引用指向可读同版本指导，用户文件不被覆盖。
          - name: 阶段指导贯通
            body: 项目关闭所有扩展，只配置 hooks["explore.before"]：update 后Explore 与 Apply 入口各有自己的读取指令，Apply 读取结果为空且不沿用 Explore 内容，配置查询与 check 显示正确作用范围。
  element:project.root:
    declaration:
      identity: project.root
      kind: project
      parent: null
      title: 息壤（Xirang）
      definition: 面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。它包含表达项目应该是什么的 Semantic Model、承载新的演进意图的 Change，以及负责落实这些意图的 Realization；三者共同使 Agent 能够基于统一的项目认知完成需求探索、方案形成、代码实现、独立审查和变更收束。
    sections:
      - name: 以用户意图驱动项目演进
        body: |-
          息壤 SHALL 以 Semantic Model 表达用户意图，以 Change 承载新的演进意图，并通过 Realization 落实项目构建与变更。

          - **推进项目演进**
            - 用户表达项目目标或新的变更意图
            - Agent 依据相应 Semantic Model 或 Change 推进 Realization
        acceptanceCases: []
      - name: 保留用户授权
        body: |-
          息壤 SHALL 由用户保留意图确认和无法由语义与项目证据确定之决策的授权权力。

          - **遇到未决语义**
            - 目标层级、契约或关系无法从权威依据确定
            - Agent 请求用户裁决而不自行猜测
        acceptanceCases: []
      - name: 表达项目意图与范围
        body: |-
          息壤 SHALL 让用户表达项目行为、架构意图、所有权、边界与语义协作，构成 Agent 可在不发明重大决策的前提下编译的模型。

          - **Agent 编译一个 Change**
            - Agent 探索、提议、实现、验证、同步或归档一个 Change
            - 它 SHALL 将模型分区与 Element Contracts 视为同一个 Xirang Semantic Model 的组成来源
            - SHALL 只把实现代码用作当前证据
        acceptanceCases: []
      - name: 保持稳定成功标准
        body: |-
          息壤 SHALL 提供确定的 CLI 入口与生成的 Agent 工作流表面，在正常交付路径上经形成、实现与 Quality 后，以一次归档应用通过校验的 Delta 并封存 Change。显式 quick 只免 Seal；放弃留档不应用 Delta，也不表示完成验证。CLI 的旧版本用法不保证在新版本中继续可用，允许用户与 Agent 协作完成升级适配。

          - **Change 达到稳态**
            - 一个 Change 完成
            - 其外部可观察行为 SHALL 由 Element-owned Contracts 表达
            - 其架构意图 SHALL 由稳定 Elements、refinement containment 与类型化语义关系表达
            - validation SHALL 在提升前检测不完整或矛盾的 source
        acceptanceCases: []
      - name: 维护全局语义不变量
        body: |-
          非空语义模型 SHALL 恰有一个 Project Root；每个非根 Element SHALL 恰有一个 parent；稳定 Element identity SHALL 独立于 containment path；每个 Element Contract SHALL 有一个显式 owner Element；contract required 的 Elements SHALL 具有真实契约。

          - **source 不完整**
            - 绑定、层级决策、契约、关系端点或必需策略无法从授权 source 确定
            - 息壤 SHALL 报告审查缺口
            - SHALL NOT 从文件名、imports、calls、source 布局、文本相似性或 catch-all owner 推断该决策
        acceptanceCases: []
      - name: 独立产品与持久工作区
        body: |-
          息壤 SHALL 通过唯一 `xirang` CLI 与 `.xirang` workspace 独立运行。Setup、Project Build、Candidate、formal source 与 history SHALL 具有明确边界，且不得存在 migration 或 history fallback semantic stores。

          - **项目 setup 或 build**
            - 息壤创建 setup skeleton 或 Agent 构建 Candidate
            - generated workflows SHALL 使用当前 Xirang identity 和统一 Semantic Model
            - retired bootstrap/migration workspaces SHALL 仅归档为 history evidence
            - runtime SHALL NOT 消费这些 retired inputs
        acceptanceCases: []
      - name: 证据门禁的源提升
        body: |-
          Candidate 模型与本次用户要求 SHALL 在 `.xirang/candidate/` 中保持隔离，直到记法、identities、policies、relationships、平台行为与 rollback path 通过 validation，且用户明确授权当前 `reviewDigest`。

          - **Candidate 有未解决缺口**
            - required validation 或 human decision 缺失
            - formal `.xirang/model/` SHALL 保持不变

          - **用户确认后 Candidate 改变**
            - `build.md` 或 Candidate source 在用户确认后发生变化
            - prior authorization SHALL 失效
            - promotion SHALL 要求新的 valid `reviewDigest`

          - **Promotion 成功**
            - confirmed digest 仍新鲜且原子转换完成
            - formal `.xirang/model/` SHALL 被完整替换
            - previous formal source SHALL 保存在 `.xirang/history/`
        acceptanceCases: []
  element:propose:
    declaration:
      identity: propose
      kind: element
      parent: intent-first-path
      title: Propose
      definition: Propose 是 Intent-first Path 中形成和修订 Change 的阶段。它依据确认意图、有效 Summary 和适用 Record 组织 Semantic Delta 与 Change Plan，处理直接裁决及 Apply 交来的裁决，判断修订影响并核对目标语义、计划和任务的一致性。它交付可实施的 Change，不实施项目、更新正式模型或关闭 Change。
    sections:
      - name: 复用已确认 Design Summary
        body: |-
          Propose SHALL 承接并复用 Explore 形成的已确认 Design Summary，以完整文档化为主要职责，不静默重做设计。 存在确认记录时 SHALL 核对 Summary 所依赖的记录版本；受影响内容变化或冲突未决时，先调和和重新确认，不能直接沿用旧 Summary。

          - **Design Summary 已存在**

            - Propose 接收完整 Summary
            - Agent 忠实编译已确认决策
        acceptanceCases: []
      - name: 补足最低语义就绪条件
        body: |-
          缺少有效 Design Summary 时，Propose SHALL 通过项目证据与针对性提问主动建立对问题、期望结果、约束、影响范围、方案及验证方式的理解，不把用户提供的路线当成完整意图。SHALL 解决影响目标的重大缺口，包括 Definition、Contract 与结构范围上的未决 Semantic Delta 决策；已明确内容直接复用，不使用固定问卷。

          - **用户直接进入 Propose**：对话中没有完整 Summary，用户只说“加一个缓存。”时，先理解要解决的问题及路线是否为明确约束，再判断语义就绪，不直接猜定目标。
        acceptanceCases: []
      - name: 查缺补漏与决策确认
        body: |-
          Propose SHALL 思考并与用户交互，组织实际 Change 草稿，提出想法并讨论成文时发现的问题。

          Propose SHALL 复用已确认决定及仍适用的证据，在推荐方案或认定方案就绪前，独立判断方案是否可行、能否在约束下达成预期结果。SHALL 主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，并向用户表达自己的判断和关键理由。MAY 依据已确认意图和建模规则自主完成局部模型组织，并处理既定范围和方案内的细枝末节、案例组织与表达或推导修正；不得以合理补充为名自主大量扩写或替用户形成实质设计。补出的分支、默认值、错误结果及限制 SHALL 对照确认来源，不能静默改变承诺。

          成文中发现的待决事项 SHALL 按共享决策分级处理。事实先查证，能明确推导的细节自主决定，附依据披露且不标为用户确认。已有承诺决定如何改正的写作错误自行修正。选项及后果明确时，直接向用户请求裁决。仍需探索方案、可行性或影响时，转 Explore 解决后继续 Propose。重大选择未决前不写入依赖内容。

          用户说“细枝末节的内容点的话，我觉得可以放权”时，Agent 可处理局部细节，但不能自行写很多实质内容；允许交互不等于无需确认。直接要求 Propose、不追问或 override 就绪建议都不提供缺失决策，无法确认时报告阻碍。

          - **局部组织存在多个合理方案**：方案均符合确认意图与框架约束，差异不构成实质权衡；Agent 比较后作出有依据的组织选择并提交审阅，不因答案不唯一或新增/重组层级自动暂停。
          - **变更取消职责**：移除某个 Element 同时意味着取消已确认承诺；Agent 在编写依赖该决定的目标内容前询问用户，不能以结构精简代替授权。
        acceptanceCases: []
      - name: 编写完整 Semantic Delta
        body: |-
          Propose SHALL 以 Semantic Delta 表达 Change 的完整目标语义。

          - **目标设计已明确**

            - Agent 编译目标状态
            - Delta 完整表达新增、修改或移除的语义

          首个 Change 的语义基准为空时，Propose SHALL 以空基准编译全部目标单元，建模时包含项目选定的 Kind、唯一根以及目标所需的其他单元。修改或移除已有 Section 时核对其 Formal 原文；新增 Element 或 Section 的目标来自已确认设计，不要求从 Formal 读到尚不存在的对象。只读审阅不写入正式模型；不得用空基准替代损坏的已有模型。
        acceptanceCases: []
      - name: 编写完整 Change Plan
        body: |-
          Propose SHALL 以 Change Plan 分别解释意图与范围、关键方案决策、待完成目标及验证方向，而不以任务重新定义目标语义。`proposal.md` SHALL 表达动机、范围和语义来源影响；`design.md` SHALL 表达关键决策、理由和取舍，可保留用户确认的技术落点；`tasks.md` SHALL 用于与用户对齐实施目标和应验证的行为、边界及可观察结果。Propose SHALL NOT 预先猜测具体待修改的代码或测试文件、执行命令与一般技术实施顺序；用户明确要求的次序 SHALL 保留在 Plan 中。

          - **Change 需要审查与执行**
            - Agent 形成 Plan
            - Plan 提供职责清晰且不重复维护目标语义的三份文档
        acceptanceCases: []
      - name: 完成 Formation 审查与确认
        body: |-
          Propose SHALL 在新建或复杂修订时默认连续编写完整 Change 后集中交用户审阅，用户明确要求交互推进时才 SHALL 按一项机制及其目标、验证方向分段展示实际草稿，听取反馈并继续；不按制品、Element 数量或写作依赖机械设置审阅轮次。无论模式，遇到影响当前目标的重大缺口 SHALL 先说明选项与理由、等待用户裁决；批量模式不授予猜测决策的权力。普通 Change SHALL NOT 设置用户接受整份 Change 的单独动作；用户审阅与反馈修订 Change，是否开始实现由用户的实施请求与 Apply 入口依据决定。同一 Change 的授权已达 Apply 且允许继续实施时：Propose 形成完整 Change 后呈现 Change 摘要即进入 Apply，不再停下等待集中审阅，用户可随时叫停；该摘要仍按审阅披露规则说明 Propose 自行补充的内容及其依据和制品位置，以及影响用户判断的警告、证据缺口与适用性例外，这些说明不阻塞进入 Apply；影响当前目标、需要用户裁决的缺口仍先停下等待。

          新建或复杂修订 SHALL 对照确认来源检查完整机制、制品一致性和适用边界/竞争序列，不以制品互相一致或 CLI 通过代替语义判断。新确认的决策及允许自主处理的可观察细节 SHALL 贯穿 Delta 与 Plan；推导内容不得写回为用户确认。影响当前目标的未决问题阻塞完成。

          - **默认批量**
            - 用户未要求分段交互
            - Propose SHALL 在决策齐备时形成完整 Change 再集中审阅

          - **用户要求交互**
            - 用户明确希望边写边审
            - Propose SHALL 按机制展示包含对应目标与验证方向的实际草稿，反馈后再推进

          - **用户审阅后直接要求实施**
            - 用户看过修订版本后说“开始实现”
            - Propose 不再追问是否接受整份 Change；进入 Apply 由其入口核对决定

          - **阶段计划已同意**
            - 用户在 Explore 中说“实施”，并同意经过 Propose 与 Apply
            - Propose 形成完整 Change 后呈现 Change 摘要，其中指出自行补充及其依据和位置与非阻塞警告，告知进入 Apply 并继续；成文中发现会扩大范围的缺口时仍停下询问

          Propose SHALL 检查支持实现预期结果的证据及关键假设；用户确认本身不证明可行性，方案失败本身不证明意图理解错误或目标不可实现。SHALL 区分事实判断、方案缺陷与意图理解缺口，按已确认依据修正可确定的错误，重大方案调整或目标与约束冲突按决策确认规则处理。

          草稿审阅 SHALL 呈现全部结构变化及其理由和语义影响，区分语义保留的组织调整与真正改变或移除承诺；用户确认不替代 Agent 对结构合理性和目标表达完整性的判断。该审阅不以逐 Element、逐层或逐 Section 审批为固定流程。
        acceptanceCases: []
      - name: 不实现项目
        body: |-
          Propose SHALL NOT 实现项目。

          - **Change 已完整形成**

            - Propose 到达出口
            - 项目实现仍由后续 Apply 落实
        acceptanceCases: []
      - name: 不更新或关闭 Change 状态
        body: |-
          Propose SHALL NOT 将 Semantic Delta 同步到 Semantic Model，也 SHALL NOT 关闭 Change。

          - **Delta 校验通过**

            - 完整 Change 可进入 Change Implementation
            - 正式模型与活动 Change 状态保持未收束
        acceptanceCases: []
      - name: 遵循共享 Contract 语义
        body: |-
          Propose SHALL 按共享 Element Contract、Section 与 Acceptance Case 语义编写 Contract Delta，并以 Section 的独立演进边界确定 Entries。

          - **编写多个 Section 义务**

            - 已确认设计包含可独立变化的规范承诺
            - Propose 将其表达为独立 Section Entries，并仅以 Acceptance Cases 具体化各自宿主 Section

          Propose SHALL 在完整目标模型上下文中联合审视受影响 Elements 的 Declaration、Contract 与关系，并按共享写作规则调整表达。影响范围包含承接或细化原有语义的 Elements，不限于新增或删除的节点；不因此改写无关内容。
        acceptanceCases: []
      - name: 编写完整 Definition 目标态
        body: |-
          Propose SHALL 为每个 ADDED 或 MODIFIED Element Declaration 编写完整目标态 Definition，SHALL NOT 以本次变化摘要、proposal 动机、design 实现方案或 Contract 义务代替 Definition；Contract-only Change SHALL NOT 为润色改写 Definition；过时或不完整的 Definition 按共享模型演进规则处理。

          - **已有确认边界**：复用 Design Summary 或记录中的确认依据，按建模规则完成完整目标 Definition。
          - **局部组织可确定**：有多个合适的表达或组织方案，但没有待用户裁决的实质选择；按本阶段的决策规则自主处理并提交审阅。
          - **存在实质决策缺口**：概念身份、职责边界或结构选择会改变已确认承诺或构成重大权衡；按本阶段决策规则处理，不猜测目标语义。
        acceptanceCases: []
      - name: 处理已确认设计记录
        body: |-
          Propose SHALL 在入口读取共享 Design Record reference，通过 `xirang record list --json` 主动发现相关 Change-context 记录，不以 Summary 是否提及为前提。适用记录为已绑定到目标 Change 的记录及适用的未绑定 Change-context 记录；绑定到其他 Change 的记录不适用。目标 Change 确定后 SHALL 经 `xirang record bind <filename> --change "<name>"` 绑定所选的未绑定记录，绑定后记录保持活动。首次接手时完整读取当前记录，核对上下文与适用 Summary。编写相关部分确需核对时 MAY 使用 `record show <filename> --entry ... --json` 选择条目，不要求每段或每次局部更新前重读全文。

          Propose 与 Explore 共用记录。MAY 自主写入和维护 pending 问题、假设、建议；accepted、excluded 及既有确认的实质修改 SHALL 获用户允许，再经 CLI 局部更新，不将自行推导写成用户确认。有效上下文未发生变化时 SHALL 复用完整最新的记录内容；局部更新以 CLI 返回的本次差异及已知条目为依据。无法确定当前记录状态时重新加载后调和，不猜测或覆盖。

          SHALL 按需使用 `record status` 和 `record validate` 核对基准或格式。发生上下文压缩、会话切换、相关 Semantic Model drift 或无法确定当前记录状态时，重新建立完整依据。只编译已采纳且适用的规范内容，保留条件、数值、时序、例外与具体例子；结构部分编成匹配 Delta 或确认 no-op，不按实现关系重新派生。记录不是完整 Semantic Delta；说明材料按性质进入 Plan 或 provenance。

          无记录时 SHALL 核对用户明确豁免或本次无 normative 内容声明；未声明不得当作隐式豁免或确认内容已落实，先取得记录决策，不建立空记录。记录维护本身不要求返回 Explore；需要重新实验或方向重探时返回 Explore。

          Propose SHALL 记录自身及 Apply 直接取得的设计裁决，按共享协议维护并绑定首份或后续适用 Record。复用 Explore 已记录的内容。起草和审阅中出现的新来源也适用，修改相应制品前先完成绑定。若裁决仅确认已有语义，可以只更新 Record。无记录时不为凑齐流程创建空记录。
        acceptanceCases: []
      - name: 验证确认内容到目标语义的覆盖
        body: |-
          Propose SHALL 在审阅前对照用户确认、适用记录与目标语义，核实承诺的条件、例外、数值、时序和正反例。新建和复杂修订检查整个 Change，普通修订检查受影响内容及其关联影响。已有语义满足时可确认 no-op。CLI 负责结构一致性，语义判断由 Propose 完成，不生成独立证明。

          影响当前 Change 的 pending 问题须解决，不能忽略后宣布就绪；不影响当前目标时记录理由。excluded 仅保留必要理由，informative 进入 Plan 或来源历史，不强写为 Contract 承诺。输出简明语义判断与未覆盖身份，不以位置存在或 CLI 通过证明语义完整；缺义务先补 Contract，缺决策先询问用户。豁免或无 normative 内容时显式声明无条目需覆盖。
        acceptanceCases: []
      - name: 审阅时披露自行补充与影响判断的信息
        body: |-
          向用户展示完整草稿或修订版本供审阅时，Propose SHALL 在会话中主动指出该版本中 Propose 自行补充的内容及其依据和制品位置，使用户能将其与此前已确认的设计区分；跟踪对象是编写或修订时自行补入的内容，不限于已在会话中出现的内容，用户新确认的决定不混作自行补充。首次审阅完整草稿时没有自行补充 SHALL 简短说明，不单独播报没有新决策，之后不重复未变的“无”。之后的审阅 SHALL 以用户上次审阅的版本为基准，只说明实质变化及其影响，包括由用户要求的改动连带改变的行为或验收结果；已审过且内容与影响均未变的事项不重复。SHALL 同时指出影响用户判断的非阻塞警告、证据缺口与适用性例外（已确认内容被判为不适用于本次 Change，或 pending 问题被判为不影响目标）及其理由；说明警告与证据缺口时区分 CLI 实际验证结果、Agent 语义判断与尚无证据的部分。“不阻塞”不等于可以等到结束总结或进入 Apply 时才说。可供查阅的制品不替代主动说明；写入 Change 而未向用户指出不算已披露。披露不替代重大决策的事先确认，也不要求用户逐项审批；不建立补充台账，也不向规范正文写入来源或确认状态。

          Propose 结束总结报告制品、校验结果与就绪状态，不在此时首次披露判断所需的信息，也不再按沿用确认、自行补充、新确认决策与未决事项复述。制品齐全与 CLI 校验通过 SHALL NOT 代替语义就绪判断；影响目标行为、范围或实现方案的未决重大决策 SHALL 阻止 ready-for-apply 声明；合理推导并披露的细节不因缺少单独确认而阻塞。结束总结 SHALL 区分实际 CLI 结果、Agent 语义检查发现与仍存在的证据缺口，以简明的检查发现及相关制品位置支持就绪结论，不以制品数量、引用合法或依赖声明代替实际覆盖、机制与可执行性检查。

          - **首次完整审阅**

            - Propose 为某 Contract 补了一个超时后的边界条件
            - 审阅时说明该补充、依据与位置；没有任何补充时简短说明“无自行补充”。

          - **修订后再审**

            - 用户只要求把超时从 30 秒改为 60 秒，这也改变了一个边界案例的预期结果
            - 再审时指出超时与该案例结果两处变化，不只说“已按反馈修改”，也不重列已审且未变的补充。

          - **适用性例外**

            - 一条已确认内容被判为不适用于本次 Change
            - 审阅时指出该条目与理由，不逐条复述已经落实的事项。
        acceptanceCases: []
      - name: 标识跨机制的高风险保证
        body: |-
          Propose SHALL 在挑战完整机制时，识别需要在多种不同实现机制上同时成立的保证，例如同时涉及文件系统路径、Git 暂存区与工作区、解析与编码或中断恢复；不以保证或目标的数量阈值触发。仅当失守会改变用户关心的结果时才提示风险；涉及多个机制本身不是风险。对这类保证，Propose SHALL：

          - 审阅草稿时作为影响判断的警告告知用户。
          - 在 `design.md` 的 Risks 中列出该保证及其涉及的机制；Risks 不建议提前部分审查的目标，也不穷举实现状态，实现状态由 Apply 送审前的保证自查列出。
          - 保证涉及多步骤操作时，在 Contract 中写明中途中断或部分完成时允许的中间状态及各自结果，以及必须拒绝的中间状态；不把它留给 Apply 或 Reviewer 推断。

          Propose SHALL NOT 因此建议把一个 Change 拆分为多个 Change；可分别验证的部分仍是同一 Change 中的目标。

          - **漏归档会导致记录不可找回**
            - 两份绑定记录应随 Change 封存；若只提交一份就清理 Worktree，用户将无法从归档找回另一份
            - `design.md` Risks 列出漏归档风险及其涉及的记录移动和 Git 交付，审阅时向用户提示该风险

          - **中间状态写入 Contract**
            - Build 复制了记录快照，确认前活动来源发生变化
            - Contract 写明快照可以留在 Candidate，但不能继续以原审阅版本提升。
        acceptanceCases: []
      - name: 写明保证的适用边界
        body: |-
          对本 Change 新增或修改的保证，Propose SHALL 依据 `xirang config project --read reach` 输出的保证边界指导确定其保证边界；保证边界取决于入口、输入来源或环境时，在其 Contract 或 design 决定中写明覆盖与排除的部分，使 Apply 与 Review 无需推测其范围；不要求每项保证都附边界说明。偏离保证边界指导的保证边界须以已确认设计为依据，否则作为决策缺口询问用户。Propose SHALL NOT 写出保证边界为开放式的保证，判定使用与 Apply、Reviewer 保证检查相同的开放式判据：自行将其约束为有界范围；约束会改变已确认承诺或用户意图不明时，作为决策缺口询问用户。验收 SHALL 检查可区分的决策场景中的实际行为：已确认意图足以确定边界时自行写明有界保证；用户意图不明或划界会改变已确认承诺时先询问，不自行定稿。验收不要求穷举任意自然语言措辞或外部格式特性组合。

          - **环境相关的保证**
            - 保证为“partial 独立检出可复现自查依据”，其结果取决于 Git 配置与文件名编码
            - Propose 写明覆盖本组自查实际读取的已跟踪文件、未跟踪文件与目录内容，以及是否排除仓库本地 Git 配置覆盖与非 UTF-8 文件名；是否排除由用户决定

          - **偏离默认保证边界须有依据**
            - 默认保证边界不覆盖刻意构造的输入；已确认设计未要求脱敏识别刻意取与响应头相同值的 Cookie
            - Propose 不自行在 Contract 中写入该覆盖；认为需要时作为决策缺口询问用户

          - **损坏输入不推断**
            - 已确认设计为“update 不改写无法解析的配置；check 报告引用不可读”
            - Propose 将 check 的引用诊断限定于可解析的配置，损坏配置只报告不可读；不写“损坏时仍推断可确定的旧引用”
        acceptanceCases: []
      - name: 按影响修订已有 Change
        body: |-
          Propose SHALL 统一处理用户直接要求和 Apply 转交的修订。根据语义复杂度、不确定性和对既有承诺的实际影响决定检查深度。Element、Section 与文件数量均不能决定复杂度，不另设评分。修订设计须已获用户批准，已明确的同一裁决不重复询问。

          目标明确、后果可直接确定时，直接修订相关制品，按已确认意图检查受影响承诺、验收结果、设计决定、目标和验证方向。检查以实际关联为界，无需整单重审。复杂修订执行完整的适用 Propose 流程。发现更广影响或未解依赖时扩大复核，必要时转入完整流程。每次修订均对当前 Change 做确定性校验。只有整个 Change 已就绪才可交回实施。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Propose SHALL 依据实际影响决定修订深度和交接结果。
        acceptanceCases:
          - name: 多个 Element 的普通修改
            body: 用户已确认两个 Element 的同一超时时间由 30 秒改成 60 秒，确认无其他依赖。直接同步关联目标、验收与计划并校验，无需重审无关内容。
          - name: 一个 Section 内的大量新增内容
            body: 同一 Section 中加入并发状态、先后顺序和失败处理。即使只改一个 Section 也走完整的适用流程，检查边界及竞争序列。
          - name: 裁决已经满足
            body: 用户裁决与现有 Contract 和计划一致，但需要保留该裁决。Propose 更新 Record，核实已有承诺后交回，不制造语义差量。
  element:propose-role:
    declaration:
      identity: propose-role
      kind: element
      parent: agent
      title: Propose Role
      definition: Propose 是 Agent 形成或修订完整 Change 的工作身份。它编写 Semantic Delta 与 Change Plan，记录设计裁决、绑定适用 Record，组织相应的语义复核和确定性校验，不修改实现、正式模型或归档状态。
    sections:
      - name: 写入 Change 制品
        body: |-
          Propose Role SHALL 在意图先行路径中负责 Change 的创建与设计性修订。可直接请用户裁决明确选项并处理已授权的细节，需设计探索时转 Explore。依据影响判断修订深度和需要交用户审阅的变化。

          可通过 CLI 维护与 Explore 共用的设计记录：pending 内容可主动维护，accepted、excluded 与已确认内容实质修改遵循用户确认边界。除此之外不任意写入 Change 目录外项目文件，不实现项目或更新正式模型。

          Propose Role SHALL 复用有效的已确认理解；缺少有效 Summary 时，主动取证并通过针对性提问理解问题、目标、约束、方案及验证方式，不将候选路线当成完整意图。成文时检查方案及关键假设的证据；确认不证明可行，方案失败不自动证明意图误解或目标不可达。已有依据能确定的错误自行修正；涉及已确认承诺或重大取舍时说明选项并请求裁决，不重复询问已明确内容。
        acceptanceCases: []
      - name: 交付可进入实现的 Change
        body: |-
          Propose Role SHALL 将 Propose 完成的完整 Change 交付给 Change Implementation。

          - **Propose 活动完成**

            - Delta、Plan、审查与确认均完整
            - Agent 报告该 Change 可进入 Change Implementation
        acceptanceCases: []
      - name: 不修改项目或正式模型
        body: |-
          Propose Role SHALL NOT 修改项目实现，也 SHALL NOT 将 Delta 应用于 Semantic Model。

          - **Change 已形成**

            - Propose 到达出口
            - 项目实现与正式模型保持未落实该 Change 的状态
        acceptanceCases: []
      - name: 复用有效上下文并按需补读
        body: |-
          Propose 工作身份 SHALL 按修订范围和记录协议获取所需确认依据，在上下文有效期间复用最近成功读取且仍有效的记录内容、摘要与已知 identity；局部问题通过 `record show --entry` 选择读取，通过 CLI 局部更新，必要时用 `--diff` 核对变化。Semantic Model 读取 SHALL 从候选定位逐步展开到显式 identity 的完整 Declaration 与 Contract，不自动查询 impact 返回的全部 identities。

          上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Propose SHALL 重新建立完整依据。Agent MUST NOT 从旧摘要、路径、残余会话内容或实现证据猜测缺失的 Definition、Contract 或记录状态。完整 Contract 与 Acceptance Cases 不得被摘要、截断或改写。
        acceptanceCases: []
      - name: 维护裁决与确认依据
        body: Propose Role SHALL 通过 CLI 记录直接取得及 Apply 转交的裁决，选择与绑定适用记录，对照已确认意图检查目标语义与计划，协调校验和就绪交接。设计问题已由 Explore 记录时沿用其结果。记录保持活动直至随 Change 归档或经授权丢弃。
        acceptanceCases: []
  element:propose-workflow:
    declaration:
      identity: propose-workflow
      kind: element
      parent: propose
      title: Propose Workflow
      definition: Propose Workflow 定义创建与修订 Change 的指导入口、语义准备、影响分析、制品编写与收尾。它依据决策和实际影响选择相应的探索、修订与审阅方式。
    sections:
      - name: Propose 创建完整 change 制品
        body: |-
          系统 SHALL 提供 propose workflow，在不实施代码的前提下创建或更新 change，并生成 `proposal.md`、delta Contracts、`design.md`、`tasks.md` 与架构变化所需的结构目标制品。Workflow SHALL 在 semantic readiness 通过或用户明确 override 后才创建新 change，并 SHALL 将 graph 与 contract impacts 解释为同一 Semantic Model 的 module scopes。

          - **创建新 change**

            - 用户明确要求创建 new change
            - semantic readiness 已通过或用户已明确 override
            - 派生 change ID 不存在
            - workflow SHALL 执行 `xirang new change`
            - SHALL 按 artifact dependency order 生成 apply 所需制品

          - **Readiness 未通过时不创建 change**

            - semantic readiness 不完整且用户未 override
            - SHALL 报告缺失项并停止
            - SHALL NOT 创建 change directory

          - **更新 existing change**

            - 用户明确要求更新 existing change
            - SHALL 原地更新
            - SHALL 合并现有 artifacts、当前输入、Design Summary、formal model 与 implementation evidence 判断 readiness

          - **Workflow stage 边界**

            - 生成 propose skill
            - 声明 PROPOSE 只写目标 Change 制品，禁止修改 implementation 或正式模型
            - 允许通过 CLI 维护共享设计记录，pending 可主动维护，accepted、excluded 及确认内容的实质修改须用户允许；允许将适用记录绑定到所选 Change 。除此之外不得任意写入 Change 目录外文件，不将记录权限视为正式实现权限

          - **New change ID 冲突**

            - 用户要求 new change 且 ID 已存在
            - SHALL 停止并要求另一个 ID
            - SHALL NOT 覆盖或自动改名

          - **Identity 不明确且 ID 已存在**

            - 用户意图未明确区分 update existing change 或 create new change
            - 派生 ID 已存在
            - SHALL 一次询问用户选择
            - non-interactive mode SHALL fail fast

          - **等价 artifact 结果**

            - 用户调用 propose
            - change directory 与 planning artifact set SHALL 完整创建
        acceptanceCases: []
      - name: Propose smart routing
        body: |-
          Propose SHALL 优先复用 conversation 中已确认的 `Design Summary`，忠实文档化已确认设计。它 MAY 依据已确认意图和建模规则完成局部模型组织，并在既定范围内自主处理细枝末节、组织案例和目标及修正表达或推导错误，不得自主大量扩写实质设计；新发现的待决事项 SHALL 按共享决策分级处理，属于用户裁决的重大决策点先说明选项与推荐，再一次一问等待用户确认。读法和后果明确时就地请用户裁决。若需要设计探索，发起处读取 `.xirang/references/explore/return.md`，问题解决后恢复 Propose。披露不能代替确认。没有有效 Summary 时 SHALL 通过项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案和验证方式的理解，不把用户给出的路线视为完整意图；解决影响目标且需要用户裁决的缺口及未决 Source decisions 后判断 semantic readiness，不得使用输入长度或技术关键词评分。Readiness 与 override 结果 SHALL 只存在于对话状态，不得写入 artifacts。

          Propose SHALL 复用已确认决定及仍适用的证据，在推荐方案或认定方案就绪前，独立判断方案是否可行、能否在约束下达成预期结果。SHALL 主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，并向用户表达自己的判断和关键理由。

          - **复用 Design Summary**
            - conversation 包含已确认的 Design Summary
            - Propose 说明正在复用，向 proposal、Delta、design 与 tasks 分发适用的确认内容
            - SHALL NOT 重新执行字符数或 detail score 判断

          - **Semantic readiness 不完整**
            - 必要设计依据缺失或影响目标的实质 Source decision 未决
            - Propose 列出具体缺口，可直接裁决的选项就地询问，需要设计探索时返回 Explore。
            - readiness 通过或被明确 override 前 SHALL NOT 创建 change 或写入制品
            - 新决策确认前 SHALL NOT 将依赖它的内容写成确定方案

          - **用户显式 override**
            - Propose 已报告 readiness 缺口且用户明确要求直接生成
            - Propose 接受 override 但 SHALL NOT 猜测影响 behavior 或 architecture 的关键决策；必要确认无法取得时报告阻碍

          - **无 Summary 的最低就绪条件**
            - 问题、期望结果、约束、影响范围、方案与验证方式均明确且不存在影响 Source 的未决决策
            - Propose 说明就绪并继续，不因涉及多个 subsystem 就强制返回 Explore

          - **测试安排分发**
            - 已确认测试策略含过时测试原因或一次性验证
            - 过时原因写入 design；tasks 只记录对应目标与要验证的结果，包括删除后的缺失结果，不预定测试文件、动作或一次性命令
            - Apply 在实施时判断具体测试更新、删除与一次性验证，不制造多余持久测试

          - **Routing decision 不污染 artifacts**
            - Propose 报告 readiness、缺失项或 override
            - 这些运行过程信息 SHALL 只保留在对话，不写入 Change 制品

          - **已有充分上下文**：复用已明确内容，继续成文，不为完成流程重复提问。

          可按已确认意图与框架规则完成的局部组织 SHALL NOT 作为独立的就绪阻塞；真正待裁决的承诺、范围或重大方案选择仍阻塞相关写入，显式 override 不提供缺失决策。
        acceptanceCases: []
      - name: Proposal 分离 behavior 与 architecture source impact
        body: |-
          Proposal SHALL 保留 canonical `## Source Impact` 兼容结构，并分别声明 behavior source scope 与 architecture source scope。两部分 SHALL 明确属于同一个 Semantic Model；Element 的 Contract 由该 Element 的稳定 identity 定位（Section 全局寻址为 `<element identity>#<Section name>`），不存在独立 Spec ID 或 Contract 绑定 registry。

          - **Contract scope 使用 Element identity**

            - Element Contract behavior 或 guarantee 变化
            - Behavior Source SHALL 使用受影响 Element 的稳定 identity
            - change-local delta SHALL 只为这些 Elements 在 change `elements/` 分区创建或修改对应单元

          - **Graph scope 使用 elementId**

            - Metamodel、element、containment、definition、relationship 或 view 变化
            - Architecture Source SHALL 使用稳定 identity 或明确的新 element identity
            - exact graph operations SHALL 定义在四分区 Semantic Delta 中

          - **Source module 不变化**

            - 某 module scope 确认不变
            - 对应 section SHALL 写 `None`
            - unresolved impact MUST NOT 表示为 `None`

          - **Proposal 分离 source impact**

            - Agent 获取 proposal definition
            - Behavior Source SHALL 使用 Element 稳定 identity
            - Architecture Source SHALL 使用 stable element identities

          - **Optional contract 缺失不创建 Spec**

            - optional element 没有 Contract
            - propose MUST NOT 仅凭该状态创建 Contract 单元
            - required element 缺失 contract SHALL 作为 source completeness gap 处理
        acceptanceCases: []
      - name: Propose 在架构 delta 前 reconcile architecture scope
        body: |-
          Contracts 与 `design.md` 完成后，propose SHALL 重新读取 proposal graph scope、design decisions、formal Semantic Model 与 implementation evidence，再生成结构目标。Workflow SHALL 在完整 Target Semantic Model 上联合检查 Element Declarations、Relationships 与 Element Contracts。

          - **Design 改变 graph scope**

            - 已确认决定或允许自主完成的局部模型组织使结构影响及相关 Contract 归属与 proposal 初稿不同；写入 design 本身不构成确认
            - SHALL 更新 proposal 中受影响的源范围，并同步调和 Delta 与 Plan
            - exact target graph SHALL 写入 Semantic Delta

          - **Contract 建立或取消联系**

            - 新增或修改的 Contract 建立或取消与另一 Element 的联系
            - SHALL 在 Architecture Source 声明相关 identity，并在 `relationships/` 写入对应 ADDED 或 REMOVED Relationship
            - 推出的 Relationship 作为 Propose 自行补充的内容在审阅时披露

          - **无 graph change**

            - Declaration、Relationship、Kind 与 View 均无变化，包括新增或修改的 Contract 没有建立或取消联系
            - Architecture Source 为 `None`
            - SHALL 省略结构目标

          - **指导生成 Semantic Delta**

            - change 影响 Architecture semantics
            - skill SHALL 指导在对应分区创建顶层 ADDED、MODIFIED、REMOVED sections
            - SHALL 要求 MODIFIED entity 使用完整 target payload

          - **Binding 指向同一 delta 新 element**

            - Contract 的宿主 Element 只存在于同一 delta 中新增
            - propose SHALL 在 Target Semantic Model 上联合验证
            - MUST NOT 将其误报为 formal model missing element

          - **Graph no-op**

            - Architecture Source 为 None
            - SHALL 省略 `metamodel/`、`relationships/` 与 `views/` delta 单元
            - SHALL NOT 创建空 model 单元
        acceptanceCases: []
      - name: Propose 状态输出保持收敛
        body: |-
          Propose SHALL 默认只在 readiness、blocker、草稿审阅与 final summary 节点输出流程状态；用户要求交互模式时 SHALL 在按机制展示草稿的审阅节点与用户讨论，而不逐制品播报进度。需要用户决定时 SHALL 一次询问一个问题。

          - **Readiness 状态**
            - Propose 完成 semantic readiness 判断
            - SHALL 报告 Design Summary reuse、readiness 或具体 gap

          - **草稿审阅**
            - Propose 展示完整草稿或修订版本
            - SHALL 披露自行补充及其依据和位置，修订时只说明相对上次审阅的实质变化，并指出影响判断的警告、证据缺口与适用性例外

          - **最终总结**
            - Propose 完成 artifacts、validation 与 report generation
            - SHALL 汇总 artifacts、errors/warnings、effective diff review 与 ready-for-apply 状态
            - SHALL NOT 按沿用确认、自行补充、新确认决策与未决事项四类复述，也不在此时首次披露审阅所需的信息
            - SHALL 区分实际 CLI 结果、Agent 语义检查与证据缺口，不以制品数量或引用合法代替实际覆盖，不另建补充台账
            - 影响目标或方案的未决决策 SHALL 阻塞 ready-for-apply

          - **Blocker 状态**
            - identity、source decision、validation 或 effective diff 阻塞流程
            - SHALL 报告必要 blocker，需用户决定时一次问一个问题
        acceptanceCases: []
      - name: 仅在 Propose 形成结构目标时应用拆分指导
        body: |-
          Propose Workflow SHALL 仅在形成或重组 hierarchy 时读取 normalized decomposition 指向的完整方法，并在框架约束内组织结构；已经确认的记录或 Summary 结构决定 SHALL 复用，不静默重做。局部组织与实质选择的处理 SHALL 使用本阶段的统一决策规则，不因记录部分确认、答案不唯一或 BF 逐层推进自动暂停。

          - **记录只确认部分结构**：保留已确认字段，对其余部分依据当前模型、意图和配置方法继续组织；需要改变确认决定或作出实质选择时，先请求用户裁决。
          - **Contract-only**：没有 hierarchy 形成或重组需求时，不加载分解方法，不因存在默认方法制造结构变化。
          - **指导不可读**：停止相关结构形成，不替换为另一个方法或从实现目录猜测目标。
          - **方法存在语义疑点**：按本阶段决策规则取证和判断；需要用户裁决时等待，不能以方法内的笼统逐层确认要求替代该判断。
        acceptanceCases: []
      - name: Propose 按 TDD 闭环划分 Tasks
        body: |-
          Propose 生成 `tasks.md` 时 SHALL 按用户能审阅的目标行为而非代码文件、组件或规范条目数量组织任务。编写目标前，Propose SHALL 从本 Change Semantic Delta 确定每个需要实现的 Section 由哪个目标交付；每个目标 SHALL 引用它交付的 Contract Section（可为多条），并按 Tasks Document 的定位写一条 Verify，而不复制完整规范或提前选择测试边界、动作、文件与命令。相关提示词、受管生成面及实现由 Apply 在同一目标下形成可验证闭环。Propose SHALL 对照已确认来源和目标 Contract 检查 Section 归属与 Verify 的一致性，不能仅核对引用存在；缺少目标行为时先修正 Contract。只有用户指定的实施次序 SHALL 排列为任务先后并在 design 或 proposal 至少一处说明；普通技术依赖由 Apply 在现场判断。

          - **跨组件目标**
            - 多个实现面交付同一行为
            - Propose SHALL 作为同一目标与验证方向呈现，不按文件类型拆分

          - **用户指定先后次序**
            - 用户要求 A 完成后才能推进 B
            - tasks SHALL 把 A 放在 B 前，design 或 proposal 至少一处说明依据；业务时序或数据状态约束 SHALL 由 Delta Contract 表达

          - **就绪复核**
            - 目标语义已确定，Propose 准备声明可实施
            - SHALL 检查每个待实现目标有可理解的任务与验证方向，未规定普通任务必须预先达成独立 GREEN 或列出全部实际依赖
        acceptanceCases: []
      - name: Propose 使用制品定义先行写作
        body: |-
          每个 artifact 写入前，workflow SHALL 读取 resolved definition，按 content boundaries 路由语义，再执行 artifact instruction 与 template。Delta Contracts SHALL 只包含 target-state 的 Sections 与 Acceptance Cases；Acceptance Case SHALL 描述特定条件下的可观察行为，SHALL NOT 规定实现结构、文档排版、说明性措辞、标题顺序或测试拆分，除非该精确表示本身就是可观察契约；完成 artifacts 后 SHALL 使用统一 change compiler 审阅 effective changes。

          - **Acceptance Case operations 通过 diff 审阅**

            - Agent 已完成 delta Contracts、design、结构目标与 combined validation
            - SHALL 通过 validate --change <name> --preview 显式请求并审阅 concise preview
            - 非预期 operation SHALL 阻塞 ready-for-apply 并要求修正 source

          - **Sections 按 Behavior Source 生成**

            - propose 创建 change-local Contracts
            - SHALL 只消费 proposal Behavior Source 中的 Element identities
            - SHALL 读取 Formal Contract 的 exact Section titles 后 author delta

          - **Specs boundary 不重复定义**

            - workflow 生成 Contracts
            - SHALL 按需读取共享制品 reference 中的 resolved definition 与 Element-owned Contract delta authoring 指导
            - SHALL NOT 在 workflow template 维护竞争的 behavior boundary

          - **Acceptance Case 写行为而非排版**

            - Propose 编写或修改 Acceptance Case
            - Acceptance Case SHALL 描述条件与可观察结果
            - SHALL NOT 把生成文档标题、段落顺序或完整例句当作行为，除非该精确 token 本身是对外协议
        acceptanceCases: []
      - name: 按复杂度组织交互审阅
        body: |-
          创建或复杂修订时，工作流 SHALL 在影响目标的决定已明确后完成适用的完整起草、一致性检查和校验，再集中审阅。用户要求交互时按机制或相关组呈现实际草稿、目标及验证方向，收取反馈后继续，分段讨论仍须完成整单收尾。需要裁决时不猜测。已授权继续实施时披露补充、依据、警告与影响后即交回 Apply，不要求另行接受整单。记录在此期间保持活动。

          已有 Change 从 Flow 入口读取 `.xirang/references/propose/revision.md`。目标及后果明确时直接修订，并复核受影响的 Contract、验收、决定、目标与验证方向。普通修订执行 `xirang validate --change "<name>" --json`。发现关联影响或未解依赖时扩大复核。复杂修订走完整适用流程，不按文件、Element 或 Section 数量分流。
        acceptanceCases: []
  element:quality:
    declaration:
      identity: quality
      kind: element
      parent: change-implementation
      title: Quality
      definition: Quality 是 Change Implementation 中以 commit 绑定的 Review、Opt 交付与 Seal 声明协调实现判断并控制进入 Closure 的阶段。它承载独立基线审查、默认独立机会检查、授权改进及保留改动的累计独立审查；主 Agent 负责投入和声明，Reviewer 独立判断，CLI 校验意见顺序与提交关联。它不负责代码恢复或工作区新鲜度判定。
    sections:
      - name: Review 通过后建立 Baseline
        body: Quality SHALL 在 Opt 或 Seal 前要求至少一条通过的 `full-change` Review。Review opinion 绑定已提交且在审查期间 HEAD 不变的 Git commit；完整 Review 失败后的修正形成不同 Git commit，先通过针对修正的 `incremental` Review，再取得新的通过的 full-change Review。通过的完整 Review 是后续 Opt 的基线，不证明 Opt 以后的改动经过独立审查；纯措辞裁定按 `apply-quality-integration` 写入 clarification 时，首次 Opt 基线移到其澄清提交，clarification 不构成独立审查；Quality 不为 commit 保存代码恢复状态。
        acceptanceCases: []
      - name: 成功优化推进 Checkpoint
        body: 最终状态完成主 Agent 判断所需的全部验证且证据仍适用时，Quality SHALL 保存最终 successful checkpoint。优化中的中间状态按恢复需要保存；局部测试通过不自动构成最终成功，也不要求每个方向 commit 或 Review。
        acceptanceCases: []
      - name: 失败优化恢复 Checkpoint
        body: 优化引入的问题 SHALL 依据实际证据局部修正或撤销并验证，保留其他可靠优化，不因测试或 Review 失败固定整批回滚。合并后无法直接定位时 MAY 拆分、二分或采用更合适方法；各部分单测通过但组合失败时 SHALL 检查组合影响。无法确认局部恢复可靠时 SHALL 恢复到可确认基线；仍无法确认时停止并交回主 Agent，不以未解决状态完成。
        acceptanceCases: []
      - name: 保留失败方向与优化历史
        body: Quality SHALL 在唯一质量 JSON 中保留 Review opinion 历史及 Opt opinions，包含已放弃方向、原因和处理结果，以供主 Agent 后续判断并避免重复尝试。该记录保存意见，不保存代码快照、测试输出或恢复事件；Git 承载代码修改和恢复历史。
        acceptanceCases: []
      - name: 仅以最新成功状态完成
        body: |-
          优化前实现 SHALL 通过独立 full-change Review。Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

          协调者根据累计改动、行为保持依据与覆盖确定适用测试和范围并说明理由，Opt 自测不替代独立 Review；已确认的当前 Change 基线缺陷须修复并通过针对修复及影响的 incremental Review。只有所需验证全部通过、证据适用、交付完整且无未解决正确性或恢复问题，才可保存最终 successful checkpoint 并完成。
        acceptanceCases: []
      - name: 收口后确认可进入 Change Closure
        body: |-
          Quality SHALL 仅在基线 Review 与适用的累计独立 Review 均已通过、Seal 前已有真实 Opt 处置、且主 Agent 已记录有效 Seal 声明时认定 Quality 完成并取得默认交付归档的质量资格；quick 的豁免与放弃留档不表示 Quality 完成。已执行 Opt 的处置 SHALL 包含 opinion 及 `baseCommit`、`resultCommit`；未执行 Opt 的处置 SHALL 包含简短理由。Seal 声明 SHALL 绑定一个 Git commit，并由主 Agent 声明该版本可运行且预期通过适用测试。CLI 不执行测试、不保存测试输出、不要求工作区 clean、不要求 Seal commit 等于 HEAD 或工作区内容，也不要求在 Seal 或 Archive 前单独提交 Quality JSON。Archive 的 Quality 门禁只确认 Seal commit 对象仍存在。

          存在变更 Opt 时，CLI SHALL 要求其后的 full-change 或 incremental PASS，受审 commit 等于最后一次变更 Opt 的结果或为其 Git 后继，Seal 绑定该受审 commit。只读交付不能抹去此前义务。Seal 时写入顺序中最新一条 Review（不含 clarification）SHALL 为 PASS；较早的 incremental FAIL 由其后通过的 full-change Review 覆盖。

          纯措辞裁定按 `apply-quality-integration` 写入 clarification 时，原 full-change PASS 仍关联 A，clarification 关联 A 与其澄清提交 B；clarification 不能满足任何 Review 门禁或 Opt 后补审，未完成的其他 Review 义务不得跳过。
        acceptanceCases: []
      - name: 活动 Change 的显式重新验证
        body: |-
          用户明确要求活动 Change 从头重新验证时，Quality SHALL 在原流程已停止、无旧执行者或待处理写入与恢复后，在同一 Change 保留原代码、commits/checkpoints、旧记录和失败原因，并建立新的验证依据。新基线 SHALL 由 fresh-context Reviewer 重新审查，旧 PASS 只作历史参考；不修改历史冒充新结果。普通修正、局部撤销和中断续跑 SHALL 继续原委托，不自动变为从头重验。

          - **同代码重审**：用户因旧证据不可信要求从头 Review/Optimization，即使代码相同也取得新的独立 Review，保留旧历史。
          - **旧执行者未结束**：Reviewer 或 Opt 仍在运行时，不开启并行重验或更换写入者。
          - **旧格式记录**：不支持的旧记录给出诊断并原样保留，如何继续由主 Agent 与用户判断，不自动转换成新完成结论。
        acceptanceCases: []
      - name: 按阶段与证据缺口推进
        body: |-
          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。若 Apply 对 A 的 PASS+QUESTION 裁定按 `apply-quality-integration` 写入 clarification，默认 inspection 以其澄清提交 B 为基线。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

          Review findings、WARNING、QUESTION 和 Required Corrections SHALL 由协调者处理，Quality 不自动修改 tasks.md。QUESTION SHALL 在修正、Opt 或 Seal 前交用户裁定。已确认的基线缺陷修复必须经针对修复及影响的 incremental Review；没有有效 Seal 不得执行默认交付归档；quick 与放弃不代表 Quality 完成。
        acceptanceCases: []
      - name: 单一 Quality Record 承载意见与 Seal
        body: |-
          Quality SHALL 仅将 Review opinions、措辞澄清关联（clarification）、Opt opinions 或明确不做 Opt 的处置及当前 Seal 声明持久化在每个 Change 的一个 Git-tracked JSON 文档中。代码状态、执行过程、测试输出与恢复状态不复制进该文档；CLI 对更新执行原子写入与 revision compare-and-swap。

          Review、clarification 与 Opt opinions SHALL 保存 CLI 分配的写入 revision，复用同一个 CAS revision，不新增时间戳或第二套计数器。schemaVersion 为 5；旧版本明确拒绝并保持原样，不迁移、不补造历史顺序。
        acceptanceCases: []
  element:quality-aware-instructions:
    declaration:
      identity: quality-aware-instructions
      kind: element
      parent: deterministic-operations
      title: Quality-aware Instructions
      definition: Quality-aware Instructions 是 Change 推进状态与 Quality 门禁的集成职责。它在 status 查询中联合目标完成度与 Review、Opt disposition、Seal 判定推进状态，供工作流选择后续活动；它不定义 Quality 命令、意见保存或独立质量评估，也不把制品完成等同于实现已验证。
    sections:
      - name: 联合目标与 Quality 判定推进状态
        body: |-
          `status --change` SHALL 联合 `tasks.md` 的 Goals 完成度与 v5 Quality 门禁给出 state。必需制品或目标跟踪存在缺口时为 `blocked`，无缺口且仍有未完成目标时为 `ready`。全部目标完成但缺少通过的 full-change、存在未解决的同类 FAIL，或累计变更 Opt 缺少其后的且提交关联有效的 full-change/incremental PASS 时为 `needs_review`；Review 满足但缺少 Opt 处置或 Seal 时为 `needs_optimize`；完整门禁及 Seal commit 均有效时为 `all_done`。

          判断 SHALL 复用 Quality 门禁，不比较 HEAD/工作区，不把只读 Opt 当新增审查义务，也不要求所有优化都重做完整 Review。v4 及更旧格式明确诊断且不推定通过；Change status 只带必要概况，详情由 quality status 提供。
        acceptanceCases: []
  element:quality-cli-gate:
    declaration:
      identity: quality-cli-gate
      kind: capability-specification
      parent: quality
      title: Quality CLI Gate
      definition: Quality CLI Gate 是 Quality 的确定性接口与门禁能力，独立负责单一记录中的 Review 意见、措辞澄清关联、Opt 处置及 Seal，校验 commit identity、共享写入序号、首次 Opt 起点、变更交付后的审查关联和失败状态。它提供状态诊断与 Archive Seal commit 检查；不执行测试、不比较工作区、不修改任务、不判断澄清是否只改措辞、不评价优化价值或选择 Review 范围。
    sections:
      - name: 统一输出与诊断结构
        body: |-
          所有 xirang quality 子命令 SHALL 将请求的结果写入 stdout，将警告和错误写入 stderr。写入成功 SHALL 只返回供后续 CAS 使用的新 revision，不回显提交的完整 opinion、Opt 或 Seal，也不附 ok 或通用 allowedNextOperations。

          门槛或关联不满足 SHALL 以 exit 1 退出；输入形状非法 SHALL 以 exit 2 退出并使用 INVALID_INPUT。失败诊断 SHALL 保留稳定 code；适用的字段诊断 SHALL 包含 path、expected、actual 与 fix。--json 时 stderr SHALL 使用结构化 JSON。成功状态查询的待办缺口 SHALL 作为所请求的状态数据返回；命令执行失败不得伪装成空成功。

          缺少 Opt 后通过 Review、写入顺序不满足、Git 祖先关联不满足、Seal 受审提交不匹配，以及 clarification 的基准、QUESTION、祖先、路径边界或 Opt 处置条件不满足时，SHALL 返回稳定的具体门禁诊断；不能判定 Git 关联时报告失败，不当作满足。字段输入、CAS 或写入失败不推进 revision，不产生部分历史。
        acceptanceCases: []
      - name: 协议说明的单一来源与投影
        body: |-
          系统 SHALL 从实现使用的同一批协议常量和字段定义生成 Quality 命令帮助及 Apply 的 Quality 执行 references，覆盖 Review opinion、clarification、Opt disposition、Seal、commit 关联、最小合法 JSON 示例、CAS revision 和失败诊断。不维护平行手写 schema 或旧方向指令；CLI 只校验 JSON 结构、Git commit identity、声明的流程条件及关联，不运行测试或评分自然语言充分性。

          Quality 命令帮助 SHALL 只说明调用方式与输入要求：子命令、选项、输入 JSON 形状及最小合法示例、CLI 校验的流程条件与 commit 关联、CAS revision、退出码与诊断 code；SHALL NOT 包含 Agent 何时发起 Review、如何处理裁定、并发冲突或失败后恢复等工作指导。Apply 的 Quality 执行 references SHALL 同时交付上述调用说明与工作指导。

          此帮助的内容限制 SHALL NOT 改写实际失败时已有的诊断。例如已有 Opt 处置而拒绝澄清时，运行时诊断保留不要重置 Opt 历史、回到适用 Review 路径的提示；`--help` 只说明拒绝条件，不复述该提示。

          Reviewer 工作面 SHALL 只投影 Reviewer 可交付的 reviewKind 与意见形状，不包含 clarification 或 basedOn。

          Archive 工作面 SHALL NOT 投影 Apply 专属的 Quality 执行或恢复 references。默认交付时，Archive SHALL 仅通过归档 CLI 消费已记录的有效 Seal；Seal 被拒绝时转达具体诊断并交回 Apply，不在 Archive 中执行或恢复 Quality。
        acceptanceCases: []
      - name: Scope and Non-goals
        body: |-
          `xirang quality` 的 baseline、review、opt、seal、status 子命令 SHALL 以每个 Change 唯一的 v5 Quality JSON 记录 Change 基线、Review 意见、措辞澄清关联（clarification）、Opt 处置与 Seal，并对 commit identity、写入顺序、Git 祖先关联、路径边界和失败状态执行确定性门禁。

          CLI 不执行测试；除 baseline 外不比较 HEAD 或工作区；不修改 tasks、不保存进度、恢复位置或原始测试输出，不评价 findings 充分性、跳过理由或优化价值，不替代协调者合并质量维度，也不选择 Review 范围。CLI 不判断 Change 制品的改动是否只是措辞、是否改变承诺；这项判断由主 Agent 负责。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **写入事务。** 每次写入 SHALL 以调用方提供的 CAS revision 比对当前记录；成功时 revision 加一，并把新 revision 写入本次每条意见的 `recordedRevision`，调用方不提供 recordedRevision。同一次提交的多条 Opt 意见共享 revision 并保持数组顺序；Review 与 Opt 不共享 revision，不另设计数器或时间戳。写入 Review（含 clarification）或 Opt 处置时清除现有 Seal。字段非法、CAS 冲突或门禁失败时不推进 revision，原 JSON 保持不变，不写入部分意见。

          **基线。** `xirang quality baseline "<change>"` SHALL 在当前 checkout 记录本 Change 的基线：`baseCommit`（当前 HEAD）、`branchName`（当前分支）与 `checkoutRoot`（checkout 根目录的绝对路径），作为 Quality JSON 的 `baseline` 对象写入；该写入沿用 CAS revision 与原子写入，不清除 Seal。首次运行时检查当前 checkout 的未提交改动：本 Change 目录 `.xirang/changes/<name>/` 与绑定到本 Change 的 Record 视为 Change 本身，不计入；存在其他未提交改动时拒绝记录并列出这些路径，带 `--include-dirty` 时照常记录。基线已存在时再次运行 SHALL 只核对当前分支与 checkout 根目录是否与记录一致：一致则原样返回已记录基线；不一致则失败并给出记录值与当前值，不检查未提交改动，不覆盖基线。HEAD 为 detached 时拒绝记录。

          **Review 意见。** `xirang quality review` SHALL 接受 reviewKind 为 `full-change` 或 `incremental` 的 Reviewer 意见：真实 Git commit、PASS/FAIL、非空 summary 与 findings。`incremental` 覆盖 Opt 后的累计改动、基线漏检缺陷的修复、失败 Review 后的修正与 Apply 中途提前部分审查的目标等委托指定的对象，CLI 不区分也不核对审查的实际对象。结果只适用于实际受审 commit 及范围，不保存 reviewId/scope，不自动修改 tasks。同类 FAIL 之后的同类 PASS 必须绑定不同 commit；FAIL 是否仍阻塞 Seal 按下述 Seal 规则以写入顺序判定；无效委派和 HEAD 变化不记录为 FAIL。

          **措辞澄清关联。** 同一命令 SHALL 接受主 Agent 写入的 `{reviewKind: "clarification", commit: B, basedOn: A, result: "PASS", summary, findings}`，表示 B 只是对已通过审查的 A 做措辞澄清。`basedOn` 只允许出现在 clarification 中且必须提供；clarification 的 result 只能为 PASS。写入时 CLI SHALL 逐条检查，任一条件不满足即拒绝写入：

          1. `basedOn` 等于写入顺序中最新一条 full-change 意见的 commit，该意见为 PASS，且其 findings 中至少一条以 `QUESTION [` 开头；
          2. A 是 B 的 Git 祖先，且 A 不等于 B；
          3. A 到 B 的提交树差异只允许本 Change 的 `.xirang/changes/<name>/` 目录内的改动，以及 `.xirang/records/<filename>` 下绑定当前 Change 的正式 Record 的新增或更新；重命名按删除旧路径与新增新路径分别判定；
          4. 当前记录尚无任何 Opt 处置（delivered 或 not_performed）。

          同一 A 上 MAY 写入多条 clarification。recordedRevision 大于最新 full-change 的 clarification 为有效 clarification；记录新的 full-change 后，此前的 clarification 全部失效。clarification 不是独立审查：它不能满足任何 Review 门禁或 Opt 后补审，也不能解决任何类别的 FAIL。

          **活动 Record 例外。** CLI SHALL 读取 A、B 的提交树，不使用工作区内容。B 中的例外路径必须是有效文件名、普通 Git 文件且内容为绑定当前 Change 的有效 Design Record；同路径在 A 中若存在也必须满足这些条件。删除 Record、改动其他 Change 或未绑定的 Record SHALL 被拒绝。

          **路径边界判定。** 路径检查 SHALL 以 Git 报告的仓库相对路径为准：从项目目录取得当前 Change 的仓库相对前缀（POSIX `/` 分隔），对 A 到 B 的每个变化路径按完整路径段比较是否位于该前缀之下，不以子串包含判断。Windows 与 POSIX 上对同一提交差异得出相同结论；与 Change 目录同名前缀的其他目录（如 `<name>-old/`）不属于本 Change。

          **Opt 处置与起点。** `xirang quality opt` SHALL 在最新 full-change 为 PASS 时，记录至少一条真实 delivered opinion，或确未运行时带简短非空理由的 not_performed。每条 opinion 保留 opinionId、baseCommit、resultCommit、summary、findings，CLI 校验 opinionId 唯一与 commit 对象存在。实际完成的只读检查或无改动工作 SHALL 使用 delivered；not_performed 仅表示 Opt 确实未运行。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由。已有 delivered 历史 SHALL NOT 被 not_performed 替换；无变更意见继续追加而不覆盖历史。

          baseCommit SHALL 按以下规则承接：

          | 状态 | 期望的 baseCommit |
          |---|---|
          | 无既有交付，存在有效 clarification | 最新一条有效 clarification 的 commit；以 A 为起点被拒绝 |
          | 无既有交付，无有效 clarification | 最新 full-change PASS 的 commit |
          | 有既有交付 | 最近交付的 resultCommit；该交付之后若有基于其结果或后继提交的通过 Review，可承接该最新受审提交 |
          | 同批多条意见 | 逐条承接前一条的 resultCommit |

          承接后续受审提交仅确定起点。结果提交由协调者核对并提交；相等提交不代表过程只读，不同提交形成新交付状态，无需 readonly 字段或提交树比较。

          **Seal。** `xirang quality seal` SHALL 要求最新 full-change 为 PASS、写入顺序中最新一条非 clarification Review 为 PASS、已有 Opt 处置及合法 Seal 声明：commit 存在，canRun 与 testsExpectedToPass 为 true，testScope 与 assessment 非空。存在 baseCommit 不等于 resultCommit 的 Opt 时，取写入顺序中最后一条此类交付 O（同事务按数组顺序）；必须存在当前通过的 full-change 或 incremental 意见 R，满足 R.recordedRevision > O.recordedRevision，且 R.commit 等于 O.resultCommit 或 O.resultCommit 是 R.commit 的 Git 祖先，Seal.commit 必须等于 R.commit。clarification 不能满足这项后审义务。

          没有变更 Opt 时不新增后审义务，之后的无变更意见不改变 O；此时 CLI 不限制 Seal 绑定哪个存在的 commit，由主 Agent 判断。后续变更交付使旧 PASS 不再满足顺序条件；较早的 incremental FAIL 由其后通过的 full-change 覆盖，full-change PASS 之后的 incremental FAIL 在出现新的 PASS 前阻塞 Seal。CLI 记录主 Agent 对最终验证范围的声明及其与实际必需 Review 的 reviewKind 和 commit 关联，不决定风险范围，不存储或评分测试输出与自然语言依据。主 Agent 可认为未受后续改动影响的原测试证据仍适用，但不能把它冒充新测试或 Reviewer PASS；失败、缺失或已确认受影响却未验证的证据不能支撑正向 Seal 声明。CLI 不要求 Quality JSON 单独提交。

          **Status。** `xirang quality status` SHALL 只读解析 v5 Quality JSON，报告已记录的基线，按 reviewKind 报告当前结论与 commit 关联（仅展示当前有效的 clarification，同时报告 basedOn）、未解决 FAIL、Opt 处置、累计审查缺口与 Seal。最新 full-change 缺失或不是 PASS、写入顺序中最新一条非 clarification Review 不是 PASS，或最后一次变更 Opt 缺少满足写入顺序及祖先关联的 full-change/incremental PASS 时为 needs_review；Review 门禁满足但缺少 Opt 处置或 Seal 时为 needs_optimize；所有门禁满足且 Seal 的提交关联及 commit 对象有效时为 all_done。只读 Opt 不单独造成 needs_review；clarification 不改变状态判定。默认输出当前 revision、门禁与具体缺口，不展开历史正文；`--history` 返回完整记录，包括意见 recordedRevision。缺少记录时报告缺失与 revision 0。

          含 `supplemental` 的 v5 记录不符合当前格式；CLI 拒绝读取，不改写文件。新写入的 Reviewer 意见只接受 `full-change` 与 `incremental`。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          下列异常 SHALL 按所列结果处理；门禁失败不推进 revision，原记录保持不变。

          | 情况 | 结果 |
          |---|---|
          | clarification 的 basedOn 不是最新 full-change 的 commit、该 full-change 不是 PASS 或没有 `QUESTION [` 开头的 finding | 拒绝写入，返回对应的稳定诊断，记录不变 |
          | B 不是 A 的后代，或 A 等于 B | 拒绝写入 |
          | A 到 B 有任一变化路径既不位于本 Change 目录内，也不符合活动 Record 例外 | 拒绝写入 |
          | 已记录 delivered 或 not_performed 后再写 clarification | 拒绝写入；主 Agent 改走对 B 的 full-change Review |
          | clarification 带 result FAIL、缺少 basedOn，或其他 reviewKind 带 basedOn | 输入形状非法 |
          | 写入 reviewKind 为 `supplemental` 的意见 | 输入形状非法，记录不变 |
          | 已有 v5 记录的历史中含 `supplemental` 意见 | 格式非法，拒绝读取，不改写文件 |
          | 存在有效 clarification 时首条 Opt 以 A 或更早的 clarification 为 baseCommit | 以提交顺序不合法拒绝 |
          | 无法判定 Git 祖先关系或提交差异 | 报告失败，不当作满足 |
          | commit 不是完整 Git object ID 或不存在 | 拒绝写入 |
          | B 经历史重写变为与原交付无祖先关系的 C | 该 Review 不能沿用原交付关联；拒绝 Seal，不自动补造 Opt 或迁移历史 |
          | 已按旧纯措辞例外记录 not_performed 并 Seal 的 v5 记录 | 保持有效，不迁移，不要求补写 clarification |
          | 记录不可解析、序号非法 | status 非零退出并诊断，原记录保持不变 |
          | v4 及更早的 Quality JSON | 返回 UNSUPPORTED_QUALITY_VERSION 并保留原文件；不迁移、不补造意见顺序、不重写或删除；历史 snapshot、event log、evidence 不解释为新协议结果，不提供活动旧 Change 的升级路径或历史顺序恢复，既有忽略规则和归档保持原样 |
          | baseline 首次运行时存在本 Change 与绑定 Record 之外的未提交改动且未带 `--include-dirty` | 拒绝记录，列出这些路径，记录不变 |
          | 已有基线时在其他分支或其他 checkout 运行 baseline | 失败并给出记录值与当前值，基线不变 |
          | baseline 在 detached HEAD 或非 Git 仓库运行 | 拒绝记录 |
          | 进行中的旧 Change 只有 `.apply-isolation.json`、Quality JSON 没有基线 | 不读取旧文件推断基线；需要基线的命令提示先运行 baseline |
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 下列案例 SHALL 以真实 Git 提交与 Quality JSON 写入顺序判定，并在 Windows 与 POSIX 上得出相同结果。
        acceptanceCases:
          - name: 变更 Opt 缺少后审时拒绝 Seal
            body: Review①→Opt 修改②：缺少后审，拒绝 Seal。Review①→Opt 修改②→Review 通过③且提交关联正确：其他门禁满足时允许 Seal。
          - name: 较早的 incremental FAIL 由其后的 full-change PASS 覆盖
            body: incremental(C1) FAIL→full-change(C3) PASS→Opt not_performed：其他门禁满足时允许 Seal，status 不因 C1 的 FAIL 报告 needs_review。full-change(A) PASS→Opt 修改为 B→incremental(B) FAIL：拒绝 Seal，status 为 needs_review；随后对修正 C 取得 incremental PASS 且提交关联满足时允许 Seal(C)。full-change(A) PASS→Opt 只读交付 A→incremental(D) FAIL：拒绝 Seal。
          - name: Opt 之间穿插 incremental 不影响 Opt 门禁
            body: full-change(A) PASS→Opt 交付 A→B→incremental(B) PASS→Opt 以 B 为 baseCommit 交付 B→C：被接受。
          - name: 只读交付不新增也不抹去后审义务
            body: Review①→Opt 只读检查②：不新增后审义务。Review①→Opt 修改②→Opt 只读检查③：仍须审查②。
          - name: 后审失败修正后 Seal 修正提交
            body: 基线 Review(A) 通过→Opt 交付 B→Review(B) 失败→协调者提交修正 C→Review(C) 通过：B 是 C 的祖先、同类 FAIL 已解决且其他门禁满足，允许 Seal(C)。晚写的旧 A 的 Review 不能覆盖 B。B 经重写历史变为与 B 无祖先关系的 C 时，该 Review 不能沿用 B 的关联，拒绝 Seal。
          - name: Seal 必须绑定后审提交
            body: Review(C) 通过后声明 Seal(D)：即使 D 存在，也不满足本次后审提交匹配，拒绝 Seal。仅 Quality 记录推进 HEAD 不要求把 Seal 改绑到新 HEAD。
          - name: 措辞澄清后从澄清提交开始首次 Opt
            body: 'full-change 对 A 为 PASS，findings 含 `QUESTION [quality / Business Logic: "交互调用"]`。B 是 A 的子提交，只改动 `.xirang/changes/demo/elements/quality.md` 与绑定 `demo` 的有效 `.xirang/records/demo.md`。写入 `{reviewKind: "clarification", commit: B, basedOn: A, result: "PASS"}` 被接受；随后 baseCommit 为 A 的首条 Opt 被拒绝，baseCommit 与 resultCommit 均为 B 的无改动交付被接受；Seal(B) 在其他门禁满足时被接受，不要求对 B 另做 full-change Review。'
          - name: 多次澄清以最新澄清提交为起点
            body: A 的 full-change PASS 含 QUESTION。依次写入 clarification(B, basedOn A) 与 clarification(C, basedOn A)，C 是 B 的后代且 A 到 C 只改动本 Change 目录。首条 Opt 以 B 为 baseCommit 被拒绝，以 C 为 baseCommit 被接受。
          - name: 不满足条件的澄清被拒绝
            body: 以下每种情况单独发生时，clarification 写入都被拒绝且 revision 不变：A 的 full-change PASS 没有 QUESTION；B 改动了 `src/core/quality/engine.ts`；B 改动了 `.xirang/changes/demo-old/tasks.md`；B 等于 A；B 不是 A 的后代；已记录 not_performed；A 之后又记录了对 D 的 full-change，而 basedOn 仍为 A。
          - name: 只接受提交树中绑定当前 Change 的 Record
            body: 对 Change `demo`，B 新增绑定 `demo` 的有效 Record，或更新 A 中已绑定 `demo` 的 Record，其他改动只在本 Change 目录内时可以写入澄清。若 B 改动了另一个 Change 的 Record、未绑定 Record、删除了 Record，或把 A 中属于他处的 Record 改绑为 `demo`，则拒绝且不写入；即使工作区另有同名且正确绑定的文件，结果仍不变。
          - name: 新的完整审查使旧澄清失效
            body: clarification(B, basedOn A) 已记录，之后对 D 记录 full-change PASS。首条 Opt 必须以 D 为 baseCommit；以 B 为 baseCommit 被拒绝。
          - name: 澄清不能替代 Opt 后补审
            body: clarification(B, basedOn A) 后，Opt 交付 B→C 且 C 不等于 B。只有 clarification 时 Seal(C) 被拒绝；对 C 取得 incremental 或 full-change PASS 后，Seal(C) 在其他门禁满足时被接受。
          - name: 不同平台对 Change 目录边界判定一致
            body: Change 名为 `demo`。在 Windows 上 Change 目录为 `.xirang\changes\demo`，Git 报告变化路径 `.xirang/changes/demo/tasks.md`：判定为本 Change 内；报告 `.xirang/changes/demo-old/tasks.md`：判定为本 Change 外。POSIX 上对同一提交差异得出相同结论。
          - name: Status 报告门禁与历史
            body: 基线 PASS、变更 Opt、无后审：needs_review。后审顺序有效但审查的是旧基线提交：仍为 needs_review。只读 Opt 且基线有效、Seal 缺失：needs_optimize。clarification(B, basedOn A) 已记录、无 Opt：仍为 needs_optimize，并报告 clarification 的 commit 与 basedOn。默认查询只给当前概况，`--history` 返回全部历史意见和写入序号。
          - name: 合并后的 reviewKind
            body: 对失败 full-change 后的修正提交写入 reviewKind 为 `incremental` 的意见被接受；同一意见以 `supplemental` 写入时以输入形状非法拒绝，revision 不变。含 `supplemental` 的 v5 记录不符合当前格式；CLI 拒绝读取，不改写文件。
          - name: 旧版本记录保持原样
            body: Change 目录中存在 schemaVersion 为 4 的 Quality JSON：任一 quality 子命令返回 UNSUPPORTED_QUALITY_VERSION，文件内容逐字节不变。
          - name: 基线首次记录与恢复核对
            body: 在分支 `feat-x` 的 checkout `/repo` 中，工作区只有 `.xirang/changes/feat-x/` 与其绑定 Record 未提交：baseline 记录当前 HEAD、`feat-x` 与 `/repo`。随后切到 `main` 再运行：失败并给出 `feat-x` 与 `main`，基线不变；回到 `feat-x` 再运行：原样返回同一基线。
          - name: 其他未提交改动需要确认
            body: 首次运行 baseline 时另有未提交的 `src/a.ts`：拒绝并列出 `src/a.ts`；带 `--include-dirty` 重跑后记录基线，`src/a.ts` 内容不变。
  element:quality-writeback:
    declaration:
      identity: quality-writeback
      kind: element
      parent: quality
      title: Quality Writeback
      definition: Quality Writeback 是 Quality opinion 与 Seal 声明的唯一持久化能力，负责单一 Git-tracked JSON record 的原子更新、CAS revision 与 Review/Opt 历史保留。它不修改 `tasks.md`、不保存代码快照或测试输出、不维护额外 log/evidence 文件；修正与任务状态由主 Agent 处理。
    sections:
      - name: CRITICAL 不一致触发回写
        body: 当 Review 发现 CRITICAL 级 spec-code 不一致时，Reviewer SHALL 在 Review opinion 中报告证据与 Required Corrections。Quality/CLI SHALL NOT 自动取消 `tasks.md` 中的 `[x]` 或写入修正清单；主 Agent 判断问题后自行处理代码、任务状态及所需制品更新，并为修正提交新 Git commit 后重新 Review。
        acceptanceCases: []
      - name: Required Corrections 清单生成
        body: Review opinion SHALL 保留结构化 findings 与 Required Corrections，供主 Agent 判断和处理。主 Agent SHALL 决定是否将修正加入或更新 `tasks.md`，并负责修复及其提交；Quality/CLI 不根据 severity 推断任务是否完成，不自动追加 task checkbox，也不替代主 Agent 判断 `artifact_fix` 或 `code_fix` 的实际处理。
        acceptanceCases: []
      - name: 状态快照持久化
        body: |-
          每个 Change SHALL 仅以 .xirang/changes/<change>/.quality.json 持久化 Quality。记录包含 schemaVersion: 5、Change identity、单调递增 revision、Review opinions、Opt 处置/意见及当前 Seal；每条 Review/Opt opinion 有正整数 recordedRevision，等于写入它的成功事务 revision，不大于记录 revision。每次成功写入全局 revision 增加一，失败不增加；CLI 在同一锁、CAS、原子事务内分配并保存序号，调用方不传意见序号。多条 Opt 在同事务共享 recordedRevision，按数组保留顺序；跨事务先后用 revision，不新增时间戳或独立计数器。

          CLI SHALL 校验意见序号与记录 revision 的一致性及各历史数组的顺序，不接受缺失、非法或越界序号。使用 Node.js path API 定位、同目录临时文件与原子 rename 写入；CAS 冲突保留原文件。Windows、macOS、Linux 同样保留历史和事务原子性。v4 及更早格式保持原字节并明确拒绝，不转换为 v5。
        acceptanceCases: []
      - name: append-only 历史日志
        body: |-
          Review opinion 与已记录的 Opt opinions SHALL 按追加历史保留在同一 JSON 中，不另建 append-only event log 或重复全量 snapshot。新 opinion 不得覆盖既有 opinion；当前 Seal 是单一声明字段。提交旧 revision 时 SHALL 拒绝更新，不得静默覆盖并发写入。

          已交付 Opt 历史 SHALL NOT 通过改写 not_performed 清除；无变更交付追加真实意见，也保留此前累计审查义务。
        acceptanceCases: []
      - name: 质量记录的受控轮换
        body: 新协议 SHALL NOT 提供旧记录迁移或轮换：不读取、不转换、不重写、不删除 `.quality-state.json`、`.quality-log.jsonl`、`.quality-lock`、`.quality-evidence/` 或历史归档。既有 `.gitignore` 规则与旧文件保持原样。没有 `.quality.json` 时按新协议记录缺失处理，不把旧 Review、Opt、测试或 Checkpoint 记录解释为新协议证据。
        acceptanceCases: []
      - name: 必要持久化边界
        body: Quality JSON SHALL 仅持久化 Review opinions 历史、Opt opinions 或明确不做 Opt 的理由，以及当前 Seal 声明和 CAS revision。Review 与 Opt opinions 按其确认的 Git commit 关联；Seal 记录主 Agent 声明的 commit、`canRun`、`testsExpectedToPass`、测试范围和 assessment。CLI 不持久化委托进度、代码 manifest、恢复位置、测试输出、重复状态快照或泛化操作日志；代码修改、失败尝试和恢复由 Git 承载。
        acceptanceCases: []
  element:realization:
    declaration:
      identity: realization
      kind: perspective
      parent: project.root
      title: Realization
      definition: Realization 是将项目意图落实为项目状态的 Perspective，独立建模以从推进过程与协作结构两个互补角度组织 Semantic Model 构建和 Change 演进。在推进过程上，它通过 Semantic Model Build 构建或重建 Semantic Model，通过 Change Realization 将已授权 Change 落实为项目新状态并收束；在协作结构上，由 Participants 承担授权、判断与编排，由 Interaction Surfaces 提供配置、呈现与确定性操作，由 Extensions 在框架声明的 hook 点注入阶段知识。
    sections:
      - name: 通过 Semantic Model Build 构建模型
        body: |-
          Realization SHALL 通过 Semantic Model Build 构建或重建 Semantic Model。

          - **项目需要建立模型**

            - 用户授权模型构建范围与依据
            - Realization 进入 Semantic Model Build
        acceptanceCases: []
      - name: 通过 Change Realization 落实变更
        body: |-
          Realization SHALL 通过 Change Realization 将已授权 Change 落实为项目新状态并完成收束。

          - **Change 获得授权**

            - 完整 Change 可进入实现
            - Realization 推进 Change Implementation 与 Closure
        acceptanceCases: []
      - name: Participants 承担协作职责
        body: |-
          Realization SHALL 由 Participants 承担授权、判断与编排。

          - **推进需要语义判断**

            - 确定性操作不足以完成决策
            - 适用 Participant 承担判断
        acceptanceCases: []
      - name: Interaction Surfaces 提供操作支撑
        body: |-
          Realization SHALL 由 Interaction Surfaces 提供配置、呈现与确定性操作。

          - **推进需要模型操作**

            - Agent 需要查询、校验或状态转换
            - 它通过适用 Interaction Surface 完成操作
        acceptanceCases: []
      - name: 以两个维度完整描述落实
        body: |-
          Realization SHALL 由推进过程完整描述 Activity 或 Stage 的入口、推进、约束与结果，并由协作结构完整描述 Participant 或 Agent 工作身份的授权、责任、判断、操作、协调与交付。

          - **理解同一落实工作**

            - 用户或 Agent 查看一个 Realization 工作
            - 推进过程说明工作如何成立且协作结构说明主体承担什么职责
        acceptanceCases: []
      - name: 允许跨维度语义覆盖
        body: |-
          推进过程与协作结构 MAY 在各自维度表达相互覆盖的规范语义，且任一维度 SHALL NOT 被表达为另一维度的差量。

          - **Role 承担 Activity**

            - Agent 工作身份描述其承担 Activity 的相关职责
            - Activity 与 Role Contracts 分别保持各自维度的完整语义
        acceptanceCases: []
      - name: Extensions 注入阶段知识
        body: |-
          Realization SHALL 允许 Extensions 在框架声明的 hook 点为阶段、内部角色与制品编写追加知识。注入只增加指导，不改变推进过程的门禁、用户授权与协议格式；去掉某个扩展时推进过程仍按核心规则运行。

          - **项目关闭 Git 扩展**

            - 项目的 `extensions` 不含 `git`
            - Apply 在当前分支工作，归档后不合并、不清理，其余门禁不变
        acceptanceCases: []
  element:realization-process:
    declaration:
      identity: realization-process
      kind: perspective
      parent: realization
      title: 推进过程
      definition: 推进过程是按落实工作如何发生的过程角度组织 Semantic Model Build 与 Change Realization 的 Perspective。它包含各阶段和活动的入口、顺序、约束与结果，不包含承担这些工作的 Participants、Agent 工作身份或 Interaction Surfaces。
    sections:
      - name: 推进过程维度组织
        body: |-
          realization-process SHALL 从过程推进角度组织 Realization 的落实活动：Semantic Model Build 构建或重建 Semantic Model，Change Realization 将已授权 Change 落实为项目新状态并收束。

          - **推进过程容纳两类落实活动**

            - 浏览 realization-process 的 descendants
            - 呈现 Semantic Model Build 与 Change Realization 及其细化阶段

          - **过程维度不定义语义来源**

            - 用户或 Agent 依据推进过程推进项目
            - 过程维度自身不构成新的语义来源
            - 规范性语义仍由 Semantic Model 与 Change 表达
        acceptanceCases: []
  element:relationships:
    declaration:
      identity: relationships
      kind: element
      parent: semantic-model
      title: Relationships
      definition: Relationships 是 Elements 之间显式的、类型化的语义联系。每个 Relationship 连接 source Element 与 target Element，并使用由 Metamodel 声明的 Relationship Kind，表达 Elements 之间的协作、依赖或约束；它补充 Hierarchical Elements 无法表达的联系。
    sections:
      - name: 表达跨层级语义联系
        body: |-
          Relationship SHALL 以 source Element identity、Relationship Kind identity 与 target Element identity 表达层级结构无法表达的协作、依赖或约束。

          - **建立语义联系**
            - 两个 Elements 存在需要显式表达的协作关系
            - 模型以 Metamodel 已声明的 Relationship Kind 连接二者
        acceptanceCases: []
      - name: 以全部内容确定 identity
        body: |-
          Relationship identity SHALL 由有方向的 source、kind 与 target 三元组完整确定，并且 Relationship SHALL NOT 包含其他字段或 MODIFIED 状态。

          - **改变关系端点**
            - source、kind 或 target 任一项变化
            - 该变化表示移除旧 Relationship 并新增不同 Relationship
        acceptanceCases: []
      - name: 保持容器无语义
        body: |-
          Relationship 容器 SHALL 仅包含 `relationships` 列表，条目 SHALL 仅含 `source`、`kind` 与 `target`；文件名、路径和分组方式 SHALL NOT 参与 identity 或语义。

          - **按不同 Kind 重新分组**
            - 相同 Relationship entries 被移动到不同容器文件
            - 模型比较不报告语义差异
        acceptanceCases: []
      - name: 保持关系词汇精确
        body: |-
          Relationship SHALL 使用 Metamodel 声明的 Relationship Kind；containment 派生语义（`belongs_to`、`refines`、`abstracts`）SHALL NOT 作为持久化 relationship edges。

          - **持久化 containment 关系被拒绝**
            - 模型显式声明 `belongs_to`、`refines` 或 `abstracts` edge
            - validation SHALL 返回重复语义 ERROR
        acceptanceCases: []
      - name: 校验关系端点
        body: |-
          Relationship endpoints SHALL 引用可解析 Elements，并遵守 Metamodel 可选 `sourceKinds` 与 `targetKinds`；未声明 endpoint constraint 时默认开放。

          - **Endpoint 约束违规**
            - relationship endpoint kind 不满足显式 Metamodel constraint
            - validation SHALL 返回包含 relation 与 endpoint kinds 的 ERROR
        acceptanceCases: []
  element:review:
    declaration:
      identity: review
      kind: element
      parent: quality
      title: Review
      definition: Review 是 Quality 中由 Reviewer 独立于实现过程与主 Agent 结论评估实现正确性的活动，独立承载基于证据的结论与修正意见。每条 Review opinion 绑定一个已提交的 Git commit；Review 不修改项目、不管理代码恢复，也不替主 Agent 决定优化价值或最终验证范围。
    sections:
      - name: 在每次 Apply 修改后执行
        body: 普通 Apply 完成所有目标与 Required Corrections 后 SHALL 在 Opt 前执行 `full-change` Review；被审查实现 SHALL 先提交为 Git commit 且本次所需测试已由主 Agent 运行通过。在此之前，主 Agent 可对建立或影响关键路径保证的一组已完成目标发起可选的提前部分审查，以 `incremental` 委派并写入 Quality；它不替代本 Section 规定的任何 Review。full-change Review 不通过时，主 Agent SHALL 处理修正、形成新的修正 commit，先对修正执行 `incremental` Review，通过后再执行新的 full-change Review，直到 full-change Review 通过；修正流程以通过的 full-change Review 收口。Opt 后累计保留且尚未审查的变更 SHALL 在 Seal 前通过 full-change 或 incremental Review，主 Agent 按累计影响选择范围，可累计多批后审查或提前审查，不能以低风险免审；完整 Review 漏掉的既有 Change 缺陷经修复后 SHALL 执行针对缺陷修复及其影响的 `incremental` Review。
        acceptanceCases: []
      - name: 读取完整评估依据
        body: |-
          Review SHALL 读取 Semantic Model、Change、当前项目状态与项目证据。

          - **Reviewer 形成判断**

            - Review 获取输入
            - 四类依据共同支持结论
        acceptanceCases: []
      - name: 评估目标实现质量
        body: |-
          Review SHALL 在受托质量维度内评估完整性、正确性、一致性、项目约束和必要清理。`full-change` 覆盖完整累计 Change；`incremental` 覆盖委托中指定的改动及其受影响行为，指定对象为 Opt 后的累计改动、完整 Review 漏掉的原有 Change 缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的一组已完成目标。审查失败 Review 后的修正时，incremental Review 确认每条所处理的 finding 已解决，修正代码及同一机制可达的其他代码没有类似问题，且修正未破坏受影响行为。按维度分工时，每位 `full-change` Reviewer 在自己的维度内仍审查完整 Change；委派覆盖不到完整 Change 时交回主 Agent 重新委派，不产生 FAIL opinion。主 Agent收齐维度结论后合并为一条意见，失败或未解决的必需维度不得合并为 PASS。

          Review SHALL 按 Apply 与 Reviewer 共用的保证检查标准，审查受托范围内的全部保证；发现某一情况失守，不结束对该保证或其他保证的检查，并按失守机制完整报告该机制在保证覆盖范围内影响的情况；所有失守或缺少证据的情况都须报告。

          Review SHALL 在受托范围核实补丁是否只是掩盖失守；单次未复现不是修复证据。移除行为或替换已有实现时，独立检查旧职责是否仍被实现及用户数据的处置是否超出授权，即使专用旧入口没有进入 diff。
        acceptanceCases: []
      - name: 先证据后结论
        body: |-
          Review SHALL 只以充分且适用于受审 commit 的可信证据判定通过；完成声明、任务勾选或主 Agent 的判断都不构成证据。Review 先判定关键路径保证，再判定边界情况。

          Reviewer 能自行取得的证据由其独立取得，包括重跑无副作用的检查；有副作用的真实操作（如写入真实账号、触发外部验证）不由 Review 执行，Review 审查 Apply 提供的绑定 commit 的证据。依赖外部系统的关键路径保证缺少真实环境证据时，Review 判为证据缺口，不以夹具结果代替。

          - **只有完成声明**

            - 当前状态缺少覆盖目标行为的证据
            - Review 不推测通过
        acceptanceCases: []
      - name: 输出 Required Corrections 或证据缺口
        body: |-
          证据缺失、证据矛盾或实现不符合目标时，Review SHALL 输出 Required Corrections 或明确证据缺口。

          - **发现阻塞问题**

            - 当前实现未满足门禁
            - 问题返回 Apply

          每个问题 SHALL 标明所违反的保证，并报告有证据的原因；未确定根因不妨碍报告已证实的故障。

          Contract 或 design 决定的措辞存在多种合理读法时，Review SHALL 按明确承诺的读法判定，并把较宽读法作为范围问题与阻塞问题分开报告；保证的覆盖范围无边界时，同样作为范围问题报告并按有界读法判定。范围问题本身不构成 Required Correction，由主 Agent 交用户裁定。
        acceptanceCases: []
      - name: 通过状态具备 Checkpoint 资格
        body: 基线 Review 通过后，项目状态 SHALL 具备 baseline checkpoint 资格。优化中的 Review 通过仅满足其实际范围内的独立验证要求，最终 successful checkpoint 仍以主 Agent 确定的全部验证通过且证据当前为条件。
        acceptanceCases: []
      - name: 结论绑定被评估状态
        body: |-
          Review opinion SHALL 关联实际审查 checkout 的 HEAD Git commit、`reviewKind`、`result`、`summary` 与 `findings`。Reviewer 从 Change 基线中不可变的 `baseCommit` 与 HEAD 的提交树差异定位累计 Change。审查所在 checkout SHALL 在委派时干净：`git status --porcelain` 为空，唯一例外是实际 checkout 中本 Change 的 `.quality.json`；这项检查与检出资格由 `xirang workspace review-check` 确定性判定；Reviewer 读取的实现、运行的测试与 `xirang expected` 投影因此都对应所审提交。主 Agent 在审查期间还要继续修改项目时（Apply 中的提前部分审查），SHALL 让 Reviewer 在以所审提交新建的独立 detached 检出中审查；其他 Review 在实际 checkout 中进行，一轮全部意见返回前不修改该 checkout。送审前主 Agent SHALL 先提交被审工作及 Apply 准备时纳入基线的文件；仍有不属于本 Change 的未提交改动时停止并询问用户如何处理，不改用 detached 检出代替。主 Agent 记录意见前 SHALL 复核审查 checkout 的 HEAD 未变且仍然干净，否则该意见无效，须对干净状态重新审查。HEAD 在审查期间变化时停止并报告主 Agent，不返回意见；后续实现改变不得重绑旧意见。提前部分审查可在固定于本 Change 分支某一提交上的独立检出中进行，其 `incremental` 意见写入 Quality，但不满足 Opt 门禁或 Seal 的完整审查门禁。只有通过的 `full-change` Review 才允许进入 Opt 或满足 Seal 的完整审查门禁。

          - **审查期间修改了 Delta**
            - 主 Agent 委派 full-change Review 后、意见返回前，在实际 checkout 中修改了本 Change 的 Delta 文件而未提交
            - 记录前复核发现 checkout 不干净，该意见不写入 Quality；主 Agent 处理改动后对干净状态重新委派

          - **送审前出现无关改动**
            - 实现已提交，实际 checkout 中出现一个不属于本 Change、也未在准备时纳入基线的未提交文件
            - 主 Agent 不委派 Review，停止并询问用户如何处理该文件
        acceptanceCases: []
      - name: 修改后重新 Review
        body: |-
          失败的 full-change Review 修正 SHALL 形成不同 Git commit，先通过针对修正的 incremental Review，再通过新的 full-change Review；incremental Review 失败时继续修正并再次接受 incremental Review。Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

          已确认的基线缺陷修复 SHALL 接受针对该修复及其影响的 incremental Review。incremental 意见只证明委托中指定的对象及其影响。Seal 前，写入顺序中最新一条 Review（不含 clarification）SHALL 为 PASS：较早的 incremental FAIL 由其后通过的 full-change Review 覆盖，full-change PASS 之后的 incremental FAIL 在出现新的 PASS 前阻塞 Seal。主 Agent SHALL 以覆盖该失败对象的 Review 解决 FAIL，不以针对其他对象的 incremental PASS 代替。后续意见绑定真实受审 commit。
        acceptanceCases: []
      - name: 独立于实现结论评估
        body: |-
          Review SHALL 由 Reviewer 独立执行，不依赖实现对话的结论或主 Agent 的判断。full-change Review 失败后对修正的 incremental Review 续用给出该失败意见的 Reviewer（每个失败维度各一），在其原上下文中进行；该 Reviewer SHALL 重新读取失败意见所审 commit 到当前 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆。其他 Review 由新的 Reviewer 执行；修正后的 full-change Review SHALL 由新的 Reviewer 执行，不续用此前的 Reviewer。

          Review SHALL 独立判断当前受审状态。判断同一承诺是否再次失守时，以有关提交和当时契约为据，不将后来引入的回归误报为前轮遗漏。
        acceptanceCases: []
  element:reviewer:
    declaration:
      identity: reviewer
      kind: element
      parent: internal-agents
      title: Reviewer
      definition: Reviewer 是从受托 checkout 的 HEAD 独立取得已提交证据、判断项目实现是否符合 Expected Semantic Model 的只读 Internal Agent，独立于实现者与主 Agent 的风险决策。它按 full-change 或 incremental 委托（含 Apply 中途的提前部分审查）评估实际相关工作并交付绑定所审查 commit 的 opinion、Required Corrections 或证据缺口；不修改项目或任务，也不决定优化价值与最终验证范围。
    sections:
      - name: 独立取得 Review 证据
        body: |-
          Reviewer SHALL 从主 Agent 提供的 `changeName`、绝对 `projectRoot`、`reviewKind` 与选定的质量维度独立取证；`incremental` 指明委托的审查对象：选定的累计 Opt 工作、基线缺陷的修复、失败 Review 后的修正及其所处理的 findings，或 Apply 中途提前部分审查所选的一组目标。`projectRoot` 指向实际被审查的 checkout：通常为 Change 基线记录的 checkout，提前部分审查时也可以是固定在本 Change 分支某一提交上的独立检出。`changeDir` 从该目录与 `changeName` 得出。Reviewer 在该 checkout 运行 `xirang workspace review-check`，取得基线 `baseCommit` 与待审 `head`，以 `git diff <baseCommit> HEAD --name-only` 定位累计 Change，以 HEAD 的已提交内容及必要的 Semantic Model、Change 与项目证据判断，不以未提交工作区内容、实现对话的结论或主 Agent 的判断替代证据。Reviewer SHALL 根据累计差异、相关 Semantic Model 关系、仓库搜索和 Section 关键词主动识别并读取相关实现与测试文件，包括未修改文件；每个判定相关的文件均在判断前读取。

          Reviewer 被续用于审查失败 Review 后的修正时，SHALL 重新读取失败意见所审 commit 到当前 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆。

          Reviewer SHALL 在返回前再次运行 `xirang workspace review-check`，要求返回的 `head` 与开始时相同。该检查失败（位置、reviewKind、基线、干净状态或检出资格不满足）即委派无效。输入、Git 基线或委派无效，或者审查期间 HEAD 变化时，停止并向主 Agent 报告原因，不生成 opinion；有效审查的结论仅适用于实际审查的 commit 和受托工作。

          Reviewer SHALL 独立核实当前契约覆盖的连续行为，对结论所依据的受审状态负责，不用历史意见替代当前证据。

          Reviewer SHALL 在诊断失败或检查修复是否只掩盖症状时读取 `.xirang/references/debugging/diagnosis.md`，即使测试已变绿；同一机制的受影响案例仍须独立核查并报告。核对 Change 与 Expected Semantic Model 后，若现有职责全部或部分不再属于其当前实现位置，读取 `.xirang/references/implementation/code-retirement.md`。即使提交没有触及应退役的旧位置，或对外行为不变，也适用。可达性和剩余职责是核查结果而非读取条件。Reviewer 独立核查旧职责是否退役、旧要求是否仍在 diff 之外的位置生效、数据处置是否越权；只报告证据，不修改实现。
        acceptanceCases: []
      - name: 交付结构化 Review 结论
        body: |-
          Reviewer SHALL 向主 Agent 交付包含 `reviewKind`、所审查 HEAD 的 `commit`、`result`、自然语言 `summary` 与 `findings` 的 Review opinion。`full-change` 在受托质量维度内审查完整累计 Change；`incremental` 审查委托中指定的改动及受影响行为，指定对象为累计 Opt 改动、完整 Change Review 漏掉的原有 Change 缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的一组目标。多个质量维度由主 Agent 汇总为一条意见；Reviewer 不把自身或 Opt 的测试结果当作其他维度已审查的证明。阻塞问题和证据缺口交由主 Agent 处理。

          Reviewer SHALL 对意见的证据范围负责：先判定关键路径保证，再判定边界情况；审完受托范围内的全部保证，按失守机制报告所有失守或缺少证据的情况，写明每个机制确认失守、检查后成立与未能检查的部分；每个问题标明所违反的保证，说明预期、实际结果与可证明的原因，同一保证此前失守过时予以注明；根因未定时明确区分已证实的故障和待验证的假设。要求的行为缺少可信证据时报告 CRITICAL；仅缺持久测试不构成 CRITICAL，行为已有可信证据且持久测试明显能防止回归时报告 WARNING。措辞存在多种合理读法或保证边界为开放式时，以范围问题单独报告，交主 Agent 转用户裁定，不计为失守。证据类问题写明当前实现产生的结果、能穿过现有验证的合理回归及现有证据覆盖到哪一步。
        acceptanceCases: []
      - name: 保持只读且不修改项目与任务
        body: Reviewer SHALL 只读审查，不修改项目、Change 制品、`tasks.md`、Quality JSON、Checkpoint 或 Git history，也不创建或恢复代码状态。Reviewer SHALL NOT 执行有副作用的真实操作，如写入真实账号或触发外部验证；它审查主 Agent 提供的证据，只重跑无副作用的检查。可用工具不限制上述职责；发现问题只返回评估结果，后续修正与任务状态由主 Agent 负责。
        acceptanceCases: []
  element:semantic-delta:
    declaration:
      identity: semantic-delta
      kind: element
      parent: change
      title: Semantic Delta
      definition: Semantic Delta 是 Change 的规范性组成，由一组相对于当前 Semantic Model 声明的 Semantic Delta Entries 构成。它与当前 Semantic Model 共同唯一确定 Expected Semantic Model；持久化于 `.xirang/changes/<change>/` 的四分区，其修改语为 ADDED、MODIFIED 与 REMOVED。
    sections:
      - name: 唯一确定目标模型
        body: |-
          Semantic Delta SHALL 由一组 Semantic Delta Entries 构成，并与当前 Semantic Model 共同唯一确定 Expected Semantic Model。

          - **应用完整 Delta**
            - 同一 Change 的全部 Entries 一并应用
            - 结果是唯一的 Expected Semantic Model

          已初始化工作区没有语义内容时，首个 Change SHALL 以有效的空实体集作为运算基准。全部 Entries 的应用结果仍须满足完整模型的规则。
        acceptanceCases: []
      - name: 与 Model 同构存储
        body: |-
          Semantic Delta SHALL 持久化于 `.xirang/changes/<change>/` 的四个模型分区，并在 Model 单元字段基础上为每个 Entry 携带 operation。

          - **加载 Change Delta**
            - CLI 读取一个活动 Change
            - CLI 从四分区联合加载全部 Entries 而不从 Plan 推断缺失语义

          - **创建结构 delta**
            - change 修改 Metamodel、elements、containment 或 semantic relationships
            - SHALL 在 `.xirang/changes/<name>/` 对应分区（`metamodel/`、`elements/` Declaration Entry、`relationships/`）写入 delta 单元
            - 使用与 Model 同构的单元记法并携带 operation 字段

          - **结构模块与 Contract 同属一个 delta**
            - change 同时修改结构与 Element Contracts
            - Metamodel、Element Declaration 与 Relationship operations SHALL 写入对应分区单元
            - Section operations SHALL 写入对应 change-local `elements/` 单元正文
            - 系统 SHALL 共同 materialize 一个 Target Semantic Model
        acceptanceCases: []
      - name: 不污染目标状态
        body: |-
          Delta operation 与变更历史 SHALL 只属于 Change，SHALL NOT 成为 Expected Semantic Model 或同步后 Semantic Model 的组成。

          - **同步 Delta**
            - Semantic Delta 成功应用到正式模型
            - 结果只保留目标语义内容而不保留修改语
        acceptanceCases: []
      - name: 使用统一修改语
        body: |-
          Semantic Delta 的修改语 SHALL 只有 ADDED、MODIFIED 与 REMOVED；ADDED 与 MODIFIED 携带对应实体的完整目标内容，REMOVED 只声明需要移除实体的 identity。

          - **修改现有实体**
            - 一个现有实体在目标状态中内容变化
            - MODIFIED Entry 直接声明其完整目标态而不叙述变化过程

          - **改变 kind 使用 MODIFIED Declaration**
            - element 的 kind、Definition、title 或 parent 在相同稳定 identity 下发生变化
            - delta SHALL 使用携带完整目标态的 `MODIFIED` Element Declaration
            - 该 Element 的稳定 identity SHALL 保持不变

          - **identity 变化使用 REMOVED + ADDED**
            - element 的稳定 identity 本身发生变化
            - delta SHALL 使用 `REMOVED` old element 与一个完整 `ADDED` new element
            - MUST NOT 使用 `MODIFIED` 改变 identity

          - **禁止 raw extend reconciliation**
            - skill 指导 delta authoring
            - MUST NOT 将 raw LikeC4 `extend` 描述为 canonical operation
            - SHALL 指引使用 identity-level 单元记法
        acceptanceCases: []
      - name: 在 Entry 粒度表达 operation
        body: |-
          Delta 中的 Metamodel、View 与 Element Declaration Entry SHALL 在 frontmatter 携带 `operation`；Element Contract 的 Section Entries SHALL 通过 `## ADDED Sections`、`## MODIFIED Sections` 与 `## REMOVED Sections` 分节获得修改语；Relationship entries SHALL 各自携带 operation（仅 ADDED 或 REMOVED，endpoint/kind 变化以 REMOVED 旧 tuple 与 ADDED 新 tuple 表达）。

          - **仅修改 Element Contract**
            - Delta 只改变一个 Element 的 Sections
            - Element frontmatter 只用于定位且不声明 Declaration operation
        acceptanceCases: []
      - name: 支持 Element 单元内独立 Entries
        body: |-
          一个 Element Delta 单元 SHALL 能独立表达 Declaration Entry 与零到多个 Section Entries；仅修改 Declaration 时正文 SHALL 为空。

          - **同时修改声明和契约**
            - 一个 Element 的 parent 与多个 Sections 均需改变
            - 同一单元分别以 frontmatter operation 和 Sections 分节表达完整目标 Entries
        acceptanceCases: []
      - name: 禁止冲突操作
        body: |-
          同一 identity 在一个 Semantic Delta 中 SHALL NOT 出现冲突操作；`ADDED` identity 已存在、`MODIFIED`/`REMOVED` identity 不存在、声明 MODIFIED 无有效变化 SHALL 被验证拒绝。

          - **检测身份前置条件**
            - `ADDED` identity 已存在于当前模型，或 `MODIFIED`/`REMOVED` identity 不存在
            - validation SHALL 返回包含 operation、identity 与 source location 的 ERROR

          - **声明 MODIFIED 无有效变化**
            - `MODIFIED` payload 与当前模型聚合相同
            - validation SHALL 返回 operation reconciliation ERROR

          - **Operation identity precondition**
            - `ADDED` identity 已存在，或 `MODIFIED`/`REMOVED` identity 不存在
            - SHALL 返回包含 operation、identity 与 source location 的 ERROR

          - **Declared MODIFIED 无 effective change**
            - `MODIFIED` payload 与 Formal aggregate 相同
            - validation SHALL 返回 operation reconciliation ERROR

          - **同一 identity operation 冲突**
            - 同一 identity 出现多个不构成合法 structural replacement 的 operations
            - validation SHALL 返回 conflict ERROR
            - MUST NOT 依赖 source order 选择 operation
        acceptanceCases: []
      - name: 联合验证 Kind 目标
        body: |-
          Metamodel Entry 以 Element Kinds 与 Relationship Kinds 的稳定 identity 识别对象；Kind 变化 SHALL 与 Expected Semantic Model 中的 Element Declarations 与 Relationships 联合理解。

          - **修改 Kind 约束**
            - delta `MODIFIED` element kind 或 relationship kind
            - payload SHALL 包含该 identity 的完整目标 constraints
            - Expected Model 中全部 elements 与 relationships SHALL 重新验证
        acceptanceCases: []
  element:semantic-model:
    declaration:
      identity: semantic-model
      kind: element
      parent: semantic-objects
      title: Semantic Model
      definition: Semantic Model 是项目用户意图的完整结构化规范表达，独立建模以统一声明项目是什么。它服务两个目标：让用户以更少的注意力在不同抽象层级理解、讨论和决策项目；让 Agent 据此导航、验证、实现和演进项目，使最终产品与模型保持一致。它包含 Metamodel、Hierarchical Elements、Relationships 与 Views，不包含单次演进的 Semantic Delta、Change Plan 或落实这些意图的 Realization 过程。
    sections:
      - name: 完整表达项目语义
        body: |-
          Semantic Model SHALL 在可扩展 Metamodel 约束下，以任意深度的 Hierarchical Elements、显式 Relationships 与 Views 完整表达项目用户意图。

          - **Agent 理解项目**

            - Agent 导航或验证项目
            - Agent 可从模型获得所需层级、契约和关系而无需猜测
        acceptanceCases: []
      - name: 使用稳定 identity
        body: |-
          Semantic Model SHALL 只以稳定 identity 引用语义对象，且文件路径、目录结构与语法位置 SHALL NOT 构成 identity 或层级语义。

          - **移动存储单元**

            - 一个语义实体的文件被移动但 identity 与内容不变
            - 模型语义保持不变
        acceptanceCases: []
      - name: 完整四分区持久化
        body: |-
          Semantic Model SHALL 完整持久化于 `.xirang/model/` 的 `metamodel`、`elements`、`relationships` 与 `views` 四个逻辑分区。只按存在的模型单元持久化语义，不要求为零对象的分区保留物理目录。

          - **加载正式模型**

            - CLI 读取 `.xirang/model/`
            - CLI 联合四个分区构建完整模型
        acceptanceCases: []
      - name: 使用 Element 存储单元
        body: |-
          `elements` 中每个 Markdown 单元 SHALL 表达一个 Element Declaration 及其至多一个 Element Contract。

          - **加载 Element 单元**

            - CLI 读取 `elements` 分区中的 Markdown 单元
            - 它联合 frontmatter Declaration 与正文 Contract 构建一个 Element
        acceptanceCases: []
      - name: 使用 Metamodel 存储单元
        body: |-
          `metamodel` 中每个 Markdown 单元 SHALL 表达一个 Element Kind 或 Relationship Kind。

          - **加载 Kind 单元**

            - CLI 读取 `metamodel` 分区中的 Markdown 单元
            - 它依据 entity 加载一个 Kind
        acceptanceCases: []
      - name: 使用 Authored View 存储单元
        body: |-
          `views` 中每个 Markdown 单元 SHALL 表达一个 Authored View。

          - **加载 View 单元**

            - CLI 读取 `views` 分区中的 Markdown 单元
            - 它依据 frontmatter 加载一个 Authored View
        acceptanceCases: []
      - name: 使用 Relationship 列表容器
        body: |-
          `relationships` 文件 SHALL 仅作为任意多条 Relationship 的结构化列表容器。

          - **重组 Relationship 文件**

            - Relationship entries 在容器文件之间重新分组但三元组集合不变
            - 模型语义保持不变
        acceptanceCases: []
      - name: 自声明实体类型
        body: |-
          除 Relationship 容器文件外，每个 Markdown 单元 SHALL 在 frontmatter 以 `entity` 声明自身类型；分区 SHALL NOT 决定 entity type，错置单元 SHALL 按自声明解析并产生 `ENTITY_PARTITION_MISMATCH` WARNING。

          - **Element 单元位于错误分区**

            - 一个自声明 `element-declaration` 的单元出现在非 `elements` 分区
            - 加载器按 Element 解析、报告 warning，且不因该 warning 判定模型无效
        acceptanceCases: []
      - name: 约束 Identity 语法
        body: |-
          持久 identity SHALL 匹配 `[A-Za-z0-9._-]+`，SHALL NOT 包含路径分隔符或文件系统保留字符。

          - **Identity 含路径分隔符**

            - 一个模型实体声明不合法 identity
            - CLI 拒绝该模型
        acceptanceCases: []
      - name: 保持 Kind Identity 全局唯一
        body: |-
          Element Kind 与 Relationship Kind identities 在 Metamodel 内 SHALL 全局唯一。

          - **两类 Kind 使用相同 Identity**

            - Metamodel 声明重复 Kind identity
            - CLI 拒绝该模型
        acceptanceCases: []
      - name: 不以 LikeC4 持久化语义
        body: |-
          LikeC4 SHALL NOT 参与 Semantic Model 的规范持久化。

          - **保存正式模型**

            - 系统写入 `.xirang/model/`
            - 只写入四分区源而不写入 `.c4`
        acceptanceCases: []
      - name: 整体生成 LikeC4 缓存
        body: |-
          `.c4` SHALL 由完整 Semantic Model 整体生成到 `.xirang/.cache-likec4/`。

          - **生成可视化源**

            - CLI 为模型生成 LikeC4 表示
            - 产物只写入缓存
        acceptanceCases: []
      - name: 不回写生成期结构
        body: |-
          生成期局部名与嵌套结构 SHALL NOT 回写 Semantic Model。

          - **LikeC4 派生局部名**

            - 生成器为当前输出分配局部名
            - 该名称不成为持久 identity
        acceptanceCases: []
      - name: 只以 Identity 建立引用
        body: |-
          `parent`、Relationship endpoints、Kind 的 `parents`、`children`、`sourceKinds`、`targetKinds` 以及 View 的 `of`、`include`、`exclude` SHALL 只引用对应语义对象的 identity。

          - **被引用单元改名**

            - 一个存储文件改名但其中实体 identity 不变
            - 全部语义引用仍解析到同一实体
        acceptanceCases: []
      - name: 建立 Identity Source Index
        body: |-
          加载器 SHALL 以 entity type 与 identity 共同建立 `(entity type, identity) → source module` 索引；同一 identity 在不同实体类型下 SHALL 分别定位到各自的存储单元。

          - **定位语义实体来源**

            - CLI 需要读取或重写一个实体
            - 它 SHALL 按该实体的 entity type 与 identity 通过索引定位对应存储单元

          - **跨类型同名单元各自定位**

            - 模型同时包含同名 element 与 element-kind
            - CLI 通过索引定位其中任一实体
            - SHALL 定位到该实体所属类型的存储单元
            - MUST NOT 定位到另一类型实体的存储单元
        acceptanceCases: []
      - name: 保持文件组织非规范
        body: |-
          目录内文件名与位置 SHALL 只作为组织约定；默认可使用 `elements/<identity>.md`、`metamodel/<kind identity>.md`、`views/<view identity>.md` 并按 Relationship Kind 分组容器，但偏离默认 SHALL NOT 改变模型语义。

          已初始化工作区按四个逻辑分区的语义内容读取。不存在的分区目录 SHALL 按该分区没有语义对象处理；整个正式目录不存在、分区全空或只剩 `.gitkeep` 时，都是可继续建模的有效空模型。占位文件不参与语义，Build 与 Change 不为保留空目录生成 `.gitkeep`，已有占位无需清理。受管路径不安全、内容不可读取或解析失败须报告实际错误，不得当作零对象。

          - **使用非默认文件名**

            - 有效单元使用不同文件名
            - 加载与模型比较依据 entity 和 identity 正常处理该单元

          - **Git 检出不要求空分区目录**

            - 已有合法根 Element 和 Kind，Git 检出后没有 `relationships/` 和 `views/`：模型有效，分别读作零条关系、零个视图，不必补目录。
            - 若实际存在一条指向不存在 Element 的关系，校验须报告端点错误；不能用空分区规则跳过该关系。
        acceptanceCases: []
      - name: 保持 Section Name 唯一
        body: |-
          同一 Element Contract 内的 Section names SHALL 唯一。

          - **Contract 包含重名 Sections**

            - Validator 发现同一 Element Contract 中两个 Sections 使用相同 name
            - Validator 返回 `DUPLICATE_SECTION_NAME` ERROR
        acceptanceCases: []
      - name: 保持 Acceptance Case Name 唯一
        body: |-
          同一 Section 内的 Acceptance Case names SHALL 唯一。

          - **Section 包含重名 Acceptance Cases**

            - Validator 发现同一 Section 中两个 Acceptance Cases 使用相同 name
            - Validator 返回 `DUPLICATE_ACCEPTANCE_CASE_NAME` ERROR
        acceptanceCases: []
      - name: 验证 Element Kind 引用
        body: |-
          每个 Element Declaration 的 `kind` SHALL 引用已声明的 Element Kind。

          - **Element 使用未声明 Kind**

            - Validator 无法在 Metamodel 中解析 Element 的 kind
            - Validator 返回 `UNDECLARED_ELEMENT_KIND` ERROR
        acceptanceCases: []
      - name: 验证 Relationship Kind 引用
        body: |-
          每个 Relationship 的 `kind` SHALL 引用已声明的 Relationship Kind。

          - **Relationship 使用未声明 Kind**

            - Validator 无法在 Metamodel 中解析 Relationship 的 kind
            - Validator 返回 `UNDECLARED_RELATIONSHIP_KIND` ERROR
        acceptanceCases: []
      - name: 验证 Kind Constraint 引用
        body: |-
          Element Kind 的 `parents`、`children` 与 Relationship Kind 的 `sourceKinds`、`targetKinds` SHALL 只引用已声明的 Element Kinds；该引用闭包 SHALL NOT 要求 `parents` 与 `children` 机械对称。

          - **Constraint 引用未声明 Kind**

            - Validator 在任一 Kind constraint 字段发现无法解析的 identity
            - Validator 返回 `UNRESOLVED_KIND_REFERENCE` ERROR
        acceptanceCases: []
      - name: 验证 Authored View 引用
        body: |-
          Authored View 的 `of`、list-form `include` 与 `exclude` SHALL 只引用已声明的 Elements；`include: '*'` SHALL 不要求逐项引用检查。

          - **View 引用未声明 Element**

            - Validator 无法解析 `of`、list-form `include` 或 `exclude` 中的 Element identity
            - Validator 返回 `UNRESOLVED_VIEW_REFERENCE` ERROR
        acceptanceCases: []
      - name: 保持 Identity 命名空间独立
        body: |-
          Semantic Model SHALL 将 identity 唯一性约束在各自的实体类型命名空间内：Element identity、Metamodel Kind identity（Element Kind 与 Relationship Kind 共用）与 Authored View identity SHALL 各自独立；不同命名空间使用相同 identity SHALL 合法，MUST NOT 被报告为冲突，且引用 SHALL 按字段的实体类型解析。

          - **Element 与 Element Kind 跨类型同名**

            - 模型同时包含 element-declaration `implementation` 与 element-kind `implementation`
            - CLI 加载该模型
            - 两个实体 SHALL 各自独立存在且 MUST NOT 产生冲突诊断
            - Element 的 `kind` 引用 SHALL 解析到 element-kind，引用 MUST NOT 因同名而解析到另一类型的实体
        acceptanceCases: []
  element:semantic-model-build:
    declaration:
      identity: semantic-model-build
      kind: element
      parent: realization-process
      title: Semantic Model Build
      definition: Semantic Model Build 是 Realization 推进过程中构建或重建 Semantic Model 的过程。它在用户授权的探索范围与声明的权威依据下，由 Agent 编写完整的 Candidate Semantic Model，由 CLI 做只读确定性校验并给出 review digest，用户确认后由 CLI 原子提升为 Semantic Model 并保留必要 history；本过程不通过 Semantic Delta 演进模型，也不落实单次 Change 的项目改动。
    sections:
      - name: 遵守用户授权范围与依据
        body: |-
          Semantic Model Build SHALL 在用户授权的探索范围与声明的权威依据下推进。

          - **开始模型构建**

            - 用户明确范围与权威来源
            - Agent 只在授权边界内编译目标语义
        acceptanceCases: []
      - name: 选择探索范围与 Candidate 起点
        body: |-
          Build 启动时 SHALL 让用户选择探索范围（whole project、code and tests、documentation and current Xirang 或 custom paths and rules），并在当前 formal model 存在时显式选择 Candidate 起点（基于当前模型构建、重新构建或使用指定内容作为起点）。

          - **用户选择探索范围**

            - Build 在无 active Candidate 时启动
            - 用户声明的 source-of-truth 约束被记录在 `build.md`
            - 不静默将代码、测试、文档、配置、Git history 或当前 Xirang 指定为 source of truth

          - **用户选择基于当前模型构建**

            - 用户选择“基于当前 Xirang 构建”
            - Candidate 从当前 formal source 初始化，且 digest-confirmed promotion 前当前 formal source 保持不变

          - **用户选择重新构建**

            - 用户选择“重新构建 Xirang”
            - clean Candidate 只有空的四个语义分区，不预设根身份、Kind 或项目定义；首次 Build 同样可从此起点编写。当前 formal source MAY 作为选定证据但不被复制到 Candidate

          - **用户指定构建起点**

            - 用户选择"使用指定内容作为起点"
            - Candidate 仅从用户批准的路径初始化
            - SHALL NOT 推断额外的 baseline 路径
        acceptanceCases: []
      - name: 产出完整 Candidate
        body: |-
          Semantic Model Build SHALL 产出一个完整四分区 Candidate Semantic Model。

          - **Candidate 可供审查**

            - 模型编写完成
            - Candidate 联合包含 Metamodel、Elements、Relationships 与 Views

          - **Candidate 按四分区编写**

            - Agent 已解决所需的 semantic decisions
            - SHALL 编写 `.xirang/candidate/{metamodel,elements,relationships,views}/`，使其共同组成一个 Candidate
            - 每个 `elements/<identity>.md` 单元 SHALL 同时承载一个 Element Declaration 与至多一个 Element Contract（正文为 `## Specification`）
            - SHALL NOT 创建 `candidate/architecture`、`candidate/contracts` 或其他平行 Contract store

          - **Required element 需要 contract**

            - Agent 编写 `contract: required` 的 element kind
            - 每个 required element SHALL 在其自身 `elements/` 单元正文中携带 Contract（至少一个 Section）
            - Agent SHALL 将缺失 Contract 视为 decision gap，不得创建 catch-all owner 或独立 Spec 单元
        acceptanceCases: []
      - name: 不通过 Change 构建模型
        body: |-
          Semantic Model Build SHALL NOT 通过 Change 或 Semantic Delta 构建或重建 Semantic Model。

          - **执行 Project Build**

            - 目标是整体构建模型
            - Agent 使用 Candidate 而不创建模型 Change
        acceptanceCases: []
      - name: 只读校验 Candidate
        body: |-
          CLI SHALL 对 Candidate 执行只读确定性校验。

          - **Candidate 存在错误**

            - 校验发现无效语义或记法
            - CLI 返回 diagnostics 且不修改 Candidate
        acceptanceCases: []
      - name: 返回 Review Digest
        body: |-
          CLI SHALL 为有效 Candidate 返回绑定该精确版本的 review digest。

          - **Candidate 校验通过**

            - Candidate 没有验证错误
            - CLI 返回可供确认的 digest
        acceptanceCases: []
      - name: 由用户确认精确版本
        body: |-
          Promotion SHALL 仅接受用户确认的 Candidate 精确版本。

          - **Candidate 在确认后改变**

            - 当前内容与用户确认的 digest 不一致
            - CLI 拒绝 promotion
        acceptanceCases: []
      - name: 原子提升并保留 History
        body: |-
          用户确认后，CLI SHALL 将 Candidate 原子提升为 Semantic Model 并保留必要 history。

          - **Promotion 成功**

            - 当前 Candidate 匹配已确认 digest
            - 正式模型整体进入新状态且历史保留
        acceptanceCases: []
      - name: 整体替换正式模型
        body: |-
          Promotion SHALL 以 Candidate 的四个分区整体替换 `.xirang/model/`；Candidate 中不存在的正式模型单元 SHALL NOT 被保留。

          - **Candidate 删除旧单元**

            - 已确认 Candidate 不包含旧模型中的实体
            - promotion 后该实体不再属于正式模型
        acceptanceCases: []
      - name: 隔离临时构建依据
        body: |-
          `build.md` 等临时 scaffolding SHALL NOT 成为提升后 Semantic Model 的组成。 已确认设计来源快照同样 SHALL 只进入 Build history，不提升为正式模型分区。

          - **提升 Candidate**

            - promotion 成功
            - `.xirang/model/` 仅包含四个规范分区
        acceptanceCases: []
      - name: 先初始化再记录构建依据
        body: |-
          Semantic Model Build SHALL 在确定 Candidate baseline 并执行 `candidate init` 后，才将授权范围、权威顺序和当前要求写入 `.xirang/candidate/build.md`。 独立的 CLI-managed 已确认设计记录 MAY 在 Candidate 初始化前建立，但不得提前写入尚不存在的 Candidate build.md；它不能绕过后续范围、依据与精确版本确认。

          - **开始新的 Build**

            - 用户已选择 Candidate baseline
            - Agent 先初始化 Candidate workspace，再写入 build.md
        acceptanceCases: []
      - name: 显式处理 Active Candidate
        body: |-
          进入 Build 时已存在 active Candidate，Semantic Model Build SHALL 向用户呈现其 baseline、inventory 与 status，并要求用户明确选择继续或授权丢弃后重新初始化。

          - **检测到 Active Candidate**

            - Candidate status 报告 active
            - Build 不静默继续或替换该 Candidate
        acceptanceCases: []
      - name: 在编写前通过 Modeling Decision Gate
        body: |-
          Semantic Model Build SHALL 在探索授权证据后、首次编写 Candidate 前解决所有会改变目标模型的未决选择，并按权威冲突、Element identity 与边界、hierarchy、Metamodel、Contracts、Relationships、Authored Views 的依赖顺序推进。

          - **多个目标模型符合现有依据**

            - 一个未决选择会改变稳定 identity、层级、契约、Kind、Relationship 或 View
            - Agent 提供受限选项并一次请求一个用户裁决
        acceptanceCases: []
      - name: 仅记录例外 Provenance
        body: |-
          `build.md` SHALL 仅在全局权威顺序之外记录用户裁决、权威冲突解决、非显然证据选择和明确排除的实现事实，并 SHALL 标识决策、依据及影响范围。

          - **语义直接来自全局权威**

            - 目标语义可从已记录权威唯一确定
            - Build 不为该语义重复创建逐条来源记录
        acceptanceCases: []
      - name: 按 BFS 语义层编写 Candidate
        body: |-
          Semantic Model Build SHALL 依次编写 Metamodel、Element Declarations 与 hierarchy、Element Contracts、Relationships、Authored Views；每个 Declaration SHALL 在对应 Contract 之前完成完整 Definition，并在每层完成后执行针对该层的 Agent 检查。

          - **中间层尚不完整**

            - required Contracts 尚未在 Declaration 层之后写入
            - Build 不对故意不完整的中间状态要求完整 candidate validate
        acceptanceCases: []
      - name: 按独立演进边界编写 Sections
        body: |-
          Semantic Model Build SHALL 以机制或规则体能否独立新增、修改或移除判断 Section 边界，并把承诺写在产生它的机制中；SHALL NOT 按句子、分句、`SHALL` 数量、单条承诺或目标条数机械拆分。

          - **动作与结果不可分**

            - 条件、动作、结果与保证属于同一不可独立演进的机制
            - Build 将它们保留在一个 Section 中
        acceptanceCases: []
      - name: 保留独立整体约束
        body: |-
          Element Contract 中只复述 Declaration Definition 或 sibling Sections 语义并集且不增加规范承诺的条目 SHALL NOT 成为 Section；独立的不变量、顺序、原子性、一致性或完成条件 SHALL 仍被表达，但不要求各自成为 Section。

          - **父级定义跨子能力顺序**

            - 整体 Element 需要约束多个子行为的顺序
            - Build 在负责的 Section 中保留该整体约束
        acceptanceCases: []
      - name: 确定性校验后执行独立语义审查
        body: |-
          完整 Candidate 通过 `candidate validate` 后，Semantic Model Build SHALL 启动一个新的 read-only clean-context 通用 subagent，要求其自行读取 `candidate.yaml`、`build.md`、四分区、权威来源、必要证据与 validation 结果并审查授权完整性和语义正确性；审查范围包括按机制划分的 Section 边界，以及规则正文不插例、Acceptance Case 仅在验收区且由适用机制推出并具有信息增量。这两项判据只适用于本次 Build 新写或修改的 Contract；与正式模型一致、原样沿用的 Contract 不因这两项单独构成阻塞问题。

          - **Candidate 结构有效**

            - deterministic validation 没有 ERROR
            - Build 在向用户呈现 digest 前执行独立 semantic review

          - **可选 subagent 加速探索**

            - 并行探索有助于 Agent 理解用户批准的项目范围
            - Agent MAY 使用 task-specific prompts 调用 subagents
            - Candidate validation 与 promotion SHALL NOT 依赖 subagent availability 或固定 subagent role
        acceptanceCases: []
      - name: 只以阻塞语义问题拒绝审查
        body: |-
          Candidate semantic review SHALL 只以 `BLOCKER` 或 `HIGH` findings 判定 FAIL，SHALL NOT 将措辞偏好或非阻塞样式意见送入修正循环。

          - **Review 只有样式意见**

            - Subagent 未发现授权、完整性或语义正确性问题
            - Semantic review 返回 PASS
        acceptanceCases: []
      - name: Candidate 修改后重新审查
        body: |-
          任何 Candidate 修改 SHALL 使先前 semantic review 结论失效；Build SHALL 重新运行 deterministic validation，并启动另一个新的 clean-context subagent。

          - **修正 Review Finding**

            - Agent 修改 Candidate source
            - Build 不恢复或复用原 subagent 上下文
        acceptanceCases: []
      - name: 缺少 Clean Context 时 Fail Closed
        body: |-
          当前工具无法提供 clean-context subagent 时，Semantic Model Build SHALL 暂停并报告缺失能力，SHALL NOT 退化为 authoring Agent 自审。

          - **工具不支持隔离委托**

            - Build 到达 semantic review gate
            - Build 不向用户声明 Candidate 已通过完整审查
        acceptanceCases: []
      - name: Promotion 后验证 Build 后置条件
        body: |-
          Promotion 成功后，Semantic Model Build SHALL 依次确认 Candidate inactive、正式模型通过 `arch validate --json`，且可读内容与已确认目标一致，才报告 Build 完成。

          - **Post-promotion Validation 有 Warning**

            - Formal validation success 且包含 warnings
            - Build 报告 warnings 但仍可完成
        acceptanceCases: []
      - name: 后置条件失败时不自动重试
        body: |-
          任一 promotion 后置条件失败时，Semantic Model Build SHALL 报告 promotion 是否成功、失败条件及当前 Formal/Candidate 状态，SHALL NOT 自动再次 promotion。

          - **Promotion 成功但 Candidate 仍 Active**

            - post-promotion status 不满足生命周期条件
            - Build 停止完成声明并报告异常
        acceptanceCases: []
      - name: 编写完整 Element Definition
        body: |-
          Semantic Model Build SHALL 结合 Element 的 parent、children 与 siblings 编写完整 Definition，使 Agent 可仅从 Declaration 与相邻层级上下文识别该 Element 的概念身份、独立理由和范围边界。

          - **Definition 只是标题换写**

            - Candidate Declaration 未完整表达 Element 的概念身份或边界
            - Build 在进入 Contract 层前修正该 Definition
        acceptanceCases: []
      - name: 独立审查 Definition 质量
        body: |-
          Candidate semantic review SHALL 检查每个 Definition 是否完整、是否混入 Contract 或实现语义，以及是否与 parent、children 或 siblings 重复、冲突或发生边界漂移。

          - **Clean-context Review 发现概念边界冲突**

            - 两个 Elements 的 Definitions 无法区分各自独立概念范围
            - review 返回阻塞 finding，Build 修正 Candidate 或返回 Modeling Decision Gate
        acceptanceCases: []
      - name: Element Kind 是语义标签不约束层级
        body: |-
          Semantic Model Build 编写 Element Declaration 时 SHALL 将 Element Kind 视为项目定义的语义标签，而非层级约束：优先选择最能准确表达该 Element 语义的最具体既有 Kind；当无合适 Kind 时，通过 Metamodel 新增或细化 Kind，而不是削弱 Element 的语义仅因能通过验证就使用泛化 Kind。任何 Kind 可出现在任意深度，父 Element 的 Kind 不限制子 Element 的 Kind。层级只表达抽象→细化。`parent` 字段必需，children 由 parents 推导获得。

          - **跨 kind 层级**

            - Agent 编写一个 element 其为任意 Kind
            - Build SHALL 接受该层级结构
            - SHALL NOT 因 kind 不匹配白名单而拒绝

          - **无合适 Kind 时通过 Metamodel 新增**

            - 项目当前没有 Kind 能准确表达 Element 的语义
            - Build SHALL 在 Metamodel 中新增或细化一个 Kind
            - SHALL NOT 使用一个虽然可验证但语义不匹配的泛化 Kind
        acceptanceCases: []
      - name: 从 legacy 文档恢复语义需 agent 选择归属
        body: |-
          Semantic Model Build 从 legacy 文档或正式模型恢复仍适用的行为时，SHALL 由 Agent 确定每段内容归属于哪个 Element、哪个层级、哪个 Contract Section。内容归属是语义选择，需要 model 理解能力，不得由文件名称、标题匹配或程序化映射自动决定。

          - **纯复制可直接做**

            - 恢复内容可直接复制且无需改写
            - Agent MAY 直接复制

          - **非复制改写必须通过 subagent**

            - 恢复内容需要改写或词汇迁移（如 `spec` → `contract`、`architecture-delta.c4` → 四分区 Semantic Delta、`.opsx` → `.xirang`）
            - Agent SHALL 通过 subagent 完成（有 subagent 时）
            - SHALL 使用初始阶段用户选择的模型

          - **已覆盖内容不重复添加**

            - Candidate 已有内容覆盖 legacy 文档的同义行为
            - Agent SHALL 跳过该内容

          - **退役行为不复活**

            - legacy 文档包含已明确排除的退役行为（如 architecture-delta.c4 持久化、Spec store/registry/frontmatter、`xirang change/spec/diff` 命令组、独立 `xirang sync` 或 `--no-sync`、impact-sweeper、operation label 接受）
            - Agent SHALL NOT 将该行为写入 Candidate
            - SHALL 在 `build.md` 中记录 covered、added 与 retired 的 sources
        acceptanceCases: []
      - name: 按项目配置形成 Candidate hierarchy
        body: |-
          Semantic Model Build SHALL 在 Modeling Decision Gate 与首次 Candidate hierarchy 写入前消费 normalized `decomposition`：完整读取解析路径指向的指导文件，并按其形成 Candidate hierarchy；文件缺失或不可读时 fail closed。CLI 解析是机械的名称到路径映射，SHALL NOT 解释方法论内容。拆分指导只决定 Element abstraction/refinement 使用的分解坐标系，SHALL NOT 覆盖用户授权、证据权威、Element Contract 或 Relationship 语义。

          - **读取解析后的指导文件**

            - 有效配置的 `decomposition` 解析出指导文件路径
            - Build 在结构决策前完整读取该文件并遵循其拆分指导
            - 对每个 sibling set 执行单维度、MECE 与 BFS 检查

          - **指导文件不可用时停止结构形成**

            - 解析路径的指导文件缺失或不可读
            - Build fail closed 并报告该解析路径
            - 不以任何默认方法继续写入 Candidate hierarchy

          - **独立语义审查检查拆分一致性**

            - Candidate 进入 clean-context semantic review
            - review 检查 hierarchy 是否一致应用已选择的拆分指导
            - 检查同一 sibling set 未混合不相容的职责、生命周期、部署或实现维度
        acceptanceCases: []
      - name: 复用确认记录形成 Candidate
        body: Build SHALL 使用独立的 Build Record，按共享的写作与确认规则维护设计。对照完整最新 Record 直接核对适用的已确认承诺，保留条件、数值、时序、例外和正反例的具体验收结果。先解决影响目标的 pending 决策、遗漏和矛盾，不适用或无影响项说明理由。excluded 和 informative 只保留必要依据。CLI 比对已确认结构，Agent 判断语义忠实性。不存在来源时须在 `build.md` 写明用户豁免或无规范性确认，不创建空记录。
        acceptanceCases: []
      - name: 复制记录来源后确认精确 Candidate
        body: |-
          有来源时，Build SHALL 将唯一适用活动记录的精确原始字节复制到 Candidate 的 `records/<原始文件名>`，保留文件名大小写和换行。首次和恢复复制都先核对来源、祖先目录、受控目录与目的文件。目录必须真实，目标仅可缺失或为同名普通文件，拒绝符号链接、路径逃逸与额外来源。若已有来源与选定身份不同，先调和，不能擅自替换。只在已核实目录中独占创建临时文件后重命名发布，不通过目的文件写入，不从命令输出复写。失败或中断保留活动来源，未取得所需快照时不得将预检结果交付审阅。

          Build SHALL 对最终 Candidate 执行只读校验、独立审查和用户 digest 确认。有记录时在请求确认前和确认后调用提升前，以快照的精确文件名核对活动来源字节。缺失、不可读或不一致时停止，调和来源并按需重新复制、校验、审查和确认。用户或 Agent 修改了 Candidate、或 digest 改变时，原审阅和确认失效。无来源时核实记录决策，仍须校验、审查和确认。提升后核实 history 与来源清理结果，快照仅留在历史中。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Build SHALL 以最终审阅版本和实际来源控制交接。
        acceptanceCases:
          - name: 审批期间活动记录变化
            body: 独立审查通过后用户修改了活动来源。即使 Candidate 未变，Build 也须暂停确认或提升，调和新版本并重新审查和确认。
          - name: 未完成快照
            body: 已选定 Build Record，复制前中断。恢复时核对原始来源并完成安全复制，未带快照的预检 digest 不得用于此次交付。
  element:semantic-objects:
    declaration:
      identity: semantic-objects
      kind: perspective
      parent: project.root
      title: 语义对象
      definition: 语义对象是从项目规范语义构成角度组织 Semantic Model 与 Change 的 Perspective。它独立建模以将项目应该是什么及应该如何变化，与负责落实这些意图的 Realization 区分开；包含 Semantic Model 与 Change，不包含落实过程、参与者或交互界面。
    sections:
      - name: 语义对象维度组织
        body: |-
          semantic-objects SHALL 从语义角度组织 Semantic Model 与 Change：Semantic Model 表达项目当前状态下的结构化语义，Change 表达针对该模型的一次演进意图。两个维度在自身层级完整描述，跨维度语义覆盖是允许的。

          - **语义对象容纳模型与变更**

            - 浏览 semantic-objects 的 descendants
            - 同时呈现 Semantic Model 的组成（Metamodel、Hierarchical Elements、Relationships、Views）与 Change 的组成（Semantic Delta、Change Plan）

          - **维度独立演进**

            - Change 以 Semantic Delta 表达针对 Semantic Model 的演进意图
            - Semantic Model 与 Change 各自作为独立语义对象演进
            - 语义对象的组织不引入新的规范性语义
        acceptanceCases: []
  element:snack:
    declaration:
      identity: snack
      kind: element
      parent: implementation-first-path
      title: Snack
      definition: Snack 是 Implementation-first Path 的形成阶段。它从已发生的项目实现出发，对照 Semantic Model 形成完整 Change：通过 CLI 查询 Elements、Relationships 与 Element Contracts，并结合 conversation context、working-tree / staged / HEAD 与用户指定 diff 等实现证据识别影响面；再按证据与 Semantic Model 写出或更新 Semantic Delta 以及 `proposal.md` 与 `design.md`，不生成 `tasks.md`。
    sections:
      - name: 从已发生实现开始 Formation
        body: |-
          Snack SHALL 以已经发生的项目实现作为 Change Formation 输入。

          - **实现先于 Change**

            - 项目改动已经存在
            - Snack 对该状态进行语义调和
        acceptanceCases: []
      - name: 对照模型与实现证据识别影响
        body: |-
          Snack SHALL 结合 Semantic Model 查询以及 conversation context、working tree、staged、HEAD 与用户指定 diff 等适用证据识别影响面。

          - **收集已有实现证据**

            - Snack 开始
            - 它读取可用证据并与模型对照
        acceptanceCases: []
      - name: 形成或更新 Semantic Delta
        body: |-
          Snack SHALL 按实现证据与 Semantic Model 写出或更新 Semantic Delta。

          - **实现改变规范行为**

            - 当前模型未表达已实现目标状态
            - Snack 形成对应 Delta Entries
        acceptanceCases: []
      - name: 形成或更新意图与决策说明
        body: |-
          Snack SHALL 写出或更新 `proposal.md` 与 `design.md`。

          - **解释已有实现**

            - Change 需要记录原因与关键决策
            - Snack 调和 proposal 与 design
        acceptanceCases: []
      - name: 保持已一致内容不变
        body: |-
          Snack SHALL 保持已经与实现证据和 Semantic Model 一致的 Change 内容不变。

          - **现有 Entry 已匹配实现**

            - 某项语义无需调整
            - Snack 不改写该内容
        acceptanceCases: []
      - name: 不生成 Tasks
        body: |-
          Snack SHALL NOT 生成 `tasks.md`。

          - **实现已经完成**

            - Snack 形成 Change Plan
            - Plan 不包含虚构的执行任务
        acceptanceCases: []
      - name: 完成 Formation 审查与确认
        body: |-
          Snack SHALL 在 Change Formation 内完成必要审查与确认。

          - **实现意图存在歧义**

            - 证据不能唯一确定目标语义
            - Snack 等待用户确认
        acceptanceCases: []
      - name: 移交验证与收束
        body: |-
          Snack 完成后，已有实现 SHALL 对照完整 Change 进入后续验证与 Change Closure。

          - **Snack Formation 完成**

            - Change 已完整且确认
            - 当前实现进入 Verify
        acceptanceCases: []
      - name: 遵循共享 Contract 语义
        body: |-
          Snack SHALL 按共享 Element Contract、Section 与 Acceptance Case 语义调和 Contract Delta，并以 Section 的独立演进边界确定 Entries。

          - **已有实现影响多个规范承诺**

            - 实现证据分别改变可独立演进的语义
            - Snack 将变化调和为独立 Section Entries，并保持 Acceptance Cases 从属于各自宿主 Section
        acceptanceCases: []
      - name: 仅从充分证据调和 Definition
        body: |-
          Snack SHALL 只有在已确认用户意图与实现证据足以确定稳定概念身份和边界时才创建或修改 Element Definition；文件名、类名、符号、调用关系或实现移动 SHALL NOT 单独证明 Declaration 变化。

          - **代码结构不足以确定概念边界**

            - 多个 Definition 均与当前实现证据相容
            - Snack 标记未决内容并等待用户确认，不从代码结构自动生成 Definition

          - **实现重构不改变概念**

            - 已发生修改只移动代码或重命名实现符号且 Element 概念边界不变
            - Snack 不产生 Declaration Delta
        acceptanceCases: []
  element:snack-role:
    declaration:
      identity: snack-role
      kind: element
      parent: agent
      title: Snack Role
      definition: Snack 是 Agent 在 Implementation-first Path 中、从已发生实现出发形成或调和 Change 的工作身份。它对照 Semantic Model 与实现证据写出或更新 Semantic Delta 以及 Plan 中的意图与决策说明；因实现已完成，不生成执行任务清单。
    sections:
      - name: 限定 Change 写入范围
        body: |-
          Snack Role MAY 写入或更新 Semantic Delta、`proposal.md` 与 `design.md`，SHALL NOT 生成 `tasks.md`。

          - **Snack 需要调和制品**
            - 活动识别出不一致或缺失内容
            - Agent 只写入适用的 Change 制品
        acceptanceCases: []
      - name: 保留一致制品内容
        body: |-
          Snack Role SHALL 避免改写已被 Snack 判定与模型和实现证据一致的内容。

          - **某项 Change 内容已一致**
            - Agent 执行制品更新
            - 该内容保持不变
        acceptanceCases: []
      - name: 交付当前实现供独立验证
        body: |-
          Snack Role SHALL 将完整 Change 与当前项目状态交付给 Verify。

          - **Snack 活动完成**
            - Formation 审查与确认通过
            - Agent 组织后续独立评估
        acceptanceCases: []
  element:status-command:
    declaration:
      identity: status-command
      kind: element
      parent: deterministic-operations
      title: Status Command
      definition: Status Command 定义 xirang status 对 Change 制品、任务目标、绑定记录清单与默认 Quality 状态的查询，以及空查询和错误的结果。
    sections:
      - name: Status command exits gracefully when no changes exist
        body: 未提供 --change 且不存在任何活动 Change 时，status SHALL 返回有效的空查询结果并以 exit code 0 退出。JSON SHALL 返回 {"changes":[]}；文本 SHALL 明确表示没有活动 Change，不附创建指令或通用成功回执。该结果 SHALL 与无返回数据操作成功时的空 stdout 区分。
        acceptanceCases: []
      - name: Existing status validation behavior is preserved
        body: |-
          存在活动 Change 但用户未提供 --change 时，status SHALL 非零退出，并在 stderr 给出 Missing required option --change 及可用 Change。显式指定不存在的 Change 时 SHALL 非零退出，并报告 Change '<name>' not found。--json 时诊断 SHALL 为结构化 JSON。

          无活动 Change 的优雅退出只适用于未选择目标的 status 查询；显式指定不存在的目标不得变成成功空结果。
        acceptanceCases: []
      - name: 不读取 Quality 的制品状态
        body: "`xirang status --no-quality` SHALL 保持制品状态、目标计数和非 Quality 诊断，不读取 Quality 记录、不评估 Review、Opt 或 Seal，也不输出 Quality 诊断。其 `ready` 与 `blocked` 只描述制品与目标，不表示该 Change 的 Quality 门禁已通过。未指定该选项时，状态查询保留既有的 Quality 评估行为。"
        acceptanceCases: []
      - name: 报告绑定 Record 清单
        body: '`xirang status --change "<name>"` SHALL 只读列出当前绑定记录的精确文件名。JSON `records` 每项仅含 `filename`，无绑定时省略。文本模式逐项给出名称。该清单独立于 `--no-quality`，不影响制品、任务和 Quality 的状态。`--no-records` 只跳过清单，可用于 Archive 制品预检。Git worktree 隔离转移前后可据此核对同一组绑定文件。'
        acceptanceCases: []
  element:task-decomposition:
    declaration:
      identity: task-decomposition
      kind: element
      parent: apply
      title: Task Decomposition
      definition: Task Decomposition 定义 Apply Phase 0 如何依据 `tasks.md` 中已形成的 task-level TDD 闭环执行实现工作、收集证据、更新进度并处理失败恢复。它不定义执行主体、任务调度方式或具体实现方法。
    sections:
      - name: Apply Phase 0 SHALL 依据 task-level TDD 处理 pending task
        body: |-
          Apply Phase 0 SHALL 读取 `tasks.md` 中的未完成目标及验证方向，以目标 Semantic Model、Change Plan、项目约束和当前实现证据动态确定实施步骤、代码范围、测试动作与顺序。选择下一个目标时，对用户明确要求的目标顺序 SHALL 遵守；没有明确要求时，按当前代码与测试证据决定顺序，`tasks.md` 中目标的列出顺序本身不构成要求的顺序；通常的技术依赖由 Apply 根据现场决定，不以额外编排规则替代 Contract。每个目标 SHALL 形成适用的实现和验证闭环，只有验证证据充分才更新该目标完成状态。

          - **处理未完成目标**
            - tasks.md 含待实现目标
            - Apply SHALL 读取目标与验证方向，确定具体实现与验证方式并取得证据

          - **实现纪律保持中性**
            - Apply 进入实施循环
            - 首次编辑或修正前读取的 `.xirang/references/apply/implementation.md` SHALL 用 `Implementation Discipline` 提供不绑定执行主体、调度方式或临时材料的指导

          - **目标列出顺序不构成要求**
            - tasks.md 按 G1、G2、G3 列出目标，用户未要求先后，当前代码显示 G3 是 G1 的前置
            - Apply MAY 先实施 G3；用户明确要求先完成 G1 时 SHALL 先完成 G1

          - **准备在 skill 正文，后续步骤指向 reference**
            - Apply 进入或续做时直接按 skill 正文完成准备
            - 执行实施循环、Review、Optimization、Seal 或输出时 SHALL 读取 `.xirang/references/quality/` 或 `.xirang/references/apply/` 下对应 reference，skill 正文只保留触发条件与路径
        acceptanceCases: []
      - name: Checks 是任务进度源
        body: |-
          系统 SHALL 使用 `tasks.md` 的目标级 checkbox 和 Required Corrections 记录 Apply Phase 0 进度与恢复工作。目标的实现与适用验证证据均成立时 SHALL 勾选目标；证据不足时 SHALL 保持未完成，不把具体文件、命令、测试结果或执行日志回填 tasks。现有 `.quality.json` SHALL 仅用于保存 commit-bound Review 意见、Opt 处置和 Seal 的验证范围/判断摘要，不作为测试输出日志；本流程 SHALL NOT 新增持久化的逐项目标测试日志。Reviewer SHALL 从当前项目与可复现证据独立判断，而不是信任 checkbox 或摘要。

          - **完成目标后勾选**
            - 实施已完成且适用验证实际通过
            - 系统 SHALL 勾选该目标；无证据时不得勾选

          - **Required Corrections 优先**
            - tasks 包含未完成的 `## Required Corrections` 项
            - 系统优先处理相关 `[code_fix]` 或 `[artifact_fix]`，证据通过后勾选

          - **跨平台命令兼容**
            - 系统执行或生成涉及路径的命令
            - SHALL 使用 Node.js path 模块，不硬编码平台路径分隔符
        acceptanceCases: []
      - name: 任务执行失败处理
        body: |-
          目标验证失败时，Apply SHALL 保持该目标未完成，补齐证据后按恢复协议处理；恢复后只有适用验证通过才更新其完成状态。

          补充上下文时，Apply SHALL 使用 Change artifacts、formal Contracts、Semantic Model navigation 与当前 code evidence；MUST NOT 读取或要求 code-map，也 MUST NOT 使用已移除的 query navigation options。

          - **目标或验证方向不明确**
            - Apply 发现目标含糊
            - SHALL 先读取 proposal、design、Delta Contracts、formal Contracts 与项目代码；使用 `xirang arch impact` 和针对性 `xirang arch query --contract` 查明语义，不因首次模糊立即询问用户

          - **项目上下文不足**
            - Apply 无法找到相关现有代码或测试
            - SHALL 使用 CodeGraph 或 `rg`/`read` 获取实现证据，将探索转为当前目标的可验证步骤，不从模型猜 code paths
        acceptanceCases: []
  element:tasks-document:
    declaration:
      identity: tasks-document
      kind: element
      parent: change-plan
      title: Tasks Document
      definition: Tasks Document 是 Change Plan 中安排执行步骤与验证检查的文档。它帮助 Agent 生产与执行 Semantic Delta，不独立定义目标语义。
    sections:
      - name: Tasks 安排执行与验证
        body: |-
          `tasks.md` SHALL 在形成 Change 时列出与用户达成一致的实施目标；每个目标引用它交付的 Element Contract Section，并有一条 Verify。目标的验收依据是所引 Section 加 Verify：目标语义由所引 Contract 承载，任务中不另写一套行为定义；行为缺失时先补 Contract。Verify SHALL NOT 重述所引 Contract，只写 Contract 本身回答不了的内容：该目标负责所引 Section 的哪一部分；本 Change 带来的变化，包括移除后不再出现的结果、迁移与兼容退出及必须保持不变的行为；单个 Section 看不出的组合结果或验证环境。Verify SHALL NOT 比所引 Contract 更窄、更宽或与之矛盾。`tasks.md` SHALL NOT 要求 Propose 预列具体实现或测试文件、测试动作、测试层级、命令、用例拆分及细排的实施操作；这些由 Apply 结合当前项目状态确定。`proposal.md`、`design.md` 与 `tasks.md` SHALL 分别承载范围、关键决策与目标验证，不机械重复目标描述。

          - **目标已确认**
            - Propose 形成 Change Plan
            - tasks 标识待实现目标、所引 Section 与 Verify，不把具体测试手段提前固定

          - **目标语义不完整**
            - Verify 涉及尚未写入 Contract 的行为
            - Propose SHALL 先修正目标 Contract，不以 tasks 补足规范

          - **Verify 与所引 Contract 矛盾**
            - 所引 Section 要求配置的模板不可读时报告错误，Verify 却写成回退到内置模板
            - SHALL 修正 Verify 使其与 Contract 一致，不以 Verify 改变目标语义

          - **移除的行为**
            - 目标引用的 REMOVED Section 已不在目标 Contract 中
            - Verify SHALL 写出该行为不再出现的可观察结果
        acceptanceCases: []
      - name: Tasks 按 TDD 闭环组织
        body: |-
          `tasks.md` 的每个目标 SHALL 有可理解的完成边界和验证方向；多个实现面共同交付同一目标时 SHALL 作为一个目标呈现，不按文件、组件、Section 或 Acceptance Case 数量机械拆分。任务仅在用户明确要求先后次序时 SHALL 按该顺序排列；该要求 SHALL 同时出现在 `proposal.md` 或 `design.md` 至少一处，若约束目标行为或数据状态也 SHALL 进入相应 Contract。通常的技术实施顺序和依赖 SHALL 由 Apply 决定，不因任务排列被误认为用户要求。

          - **行为横跨多个实现面**
            - 同一目标需要 CLI、提示词、生成面及测试共同完成
            - tasks SHALL 将其作为一个目标；Apply 负责形成可验证的实施闭环

          - **用户明确要求先后次序**
            - 目标 A 须先于目标 B
            - tasks SHALL 将 A 排在 B 前面，Apply SHALL 遵守该约束

          - **无指定次序**
            - tasks 列出多个目标而用户未要求顺序
            - Apply MAY 根据代码和测试现状安排实施顺序
        acceptanceCases: []
      - name: 任务粒度对齐规范容器
        body: |-
          `tasks.md` SHALL 从本 Change Semantic Delta 的 Sections 核对实施目标是否遗漏；多个规范细节同属一个可观察目标时 SHALL 合并说明，不为每个 Section、边界项或 Acceptance Case 机械创建任务或可执行 Check。每个目标 SHALL 有一条或多条 Contract Section 引用，指向它交付的 Section，并只有一条 Verify。本 Change Semantic Delta 中需要实现的 ADDED、MODIFIED 或 REMOVED Section SHALL 各被交付它的目标引用；被整体移除且在 Formal 模型中有 Contract 的 Element，SHALL 至少有一个目标引用其 Formal Contract 中的某个 Section。覆盖以本 Change 的 Semantic Delta 为界，不扩展到 Delta 之外未修改的 Contract。引用是目标验收依据的一部分；所引 Section 的条件、边界与例外由该 Section 承载，Verify 不重复列出。引用 SHALL 帮助定位目标语义，不以引用数量代替语义覆盖检查。

          - **目标包含边界与例外**
            - Contract 明确条件、边界或例外
            - 交付该 Section 的目标 SHALL 引用它；这些结果作为验收依据由所引 Section 承载，Verify 不重复列出

          - **一个目标兑现多个 Section**
            - 同一可观察目标需要两个 Element 的 Section 共同兑现
            - 该目标 SHALL 引用这两个 Section 并只有一条 Verify，不因 Section 数量拆成两个目标

          - **Delta Section 无需实现**
            - 某个 MODIFIED Section 只澄清措辞，不改变需要实现的行为
            - 该 Section MAY 不被任何目标引用；Propose 在审阅中说明原因
        acceptanceCases: []
      - name: Checks 按可观察行为组织
        body: |-
          `tasks.md` SHALL 使用目标级完成状态记录进度：只有目标的适用行为已实现、验证方向获得实际证据时 Apply 才 SHALL 标记完成；不得以勾选代替证据，也不向 tasks 回填实施文件、测试动作、命令或输出。Apply SHALL 按当前测试选择复用、修改、新增、删除或一次性验证，采用能检验目标行为的适当测试边界；不把规格句数或 Acceptance Case 数量机械转换为测试数量。无需新增持久化逐项测试日志；独立 Review SHALL 基于当前实现和可复现证据取证，Quality 的结论摘要 SHALL NOT 冒充原始测试输出。

          - **完成目标**
            - 实施与适用验证实际通过
            - Apply 勾选该目标，不在 tasks 中补写测试命令或执行日志

          - **证据不足**
            - 只有完成声明或 Quality 摘要，无可复现的行为验证依据
            - 目标 SHALL 保持未完成
        acceptanceCases: []
  element:text-presentation:
    declaration:
      identity: text-presentation
      kind: element
      parent: view-presentation
      title: Text Presentation
      definition: Text Presentation 是通过人类可读文本向用户传达 View 所组织语义信息的呈现方法。它可以使用标题、段落、列表、表格或文本差异等形式组织内容，使用户能够阅读、引用和审查 View；文本的排版、措辞与输出载体只服务于呈现。
    sections:
      - name: 以人类可读文本传达 View
        body: |-
          Text Presentation SHALL 通过标题、段落、列表、表格或文本差异等人类可读形式组织并传达 View 的语义信息，使用户能够阅读、引用和审查该 View。

          - **阅读 Change-derived View**

            - 系统以 Text Presentation 呈现一个 Change-derived View
            - 用户可从文本中识别该 View 组织的语义变化
        acceptanceCases: []
      - name: 排除程序化结构数据
        body: |-
          文本的排版、措辞与输出载体 SHALL 只服务于呈现且 SHALL NOT 构成规范性语义；仅供程序消费的结构化数据 SHALL NOT 属于 Text Presentation。

          - **CLI 返回 JSON IR**

            - CLI 输出仅供程序消费的结构化结果
            - 该结果不因采用文本编码而成为 Text Presentation
        acceptanceCases: []
  element:user:
    declaration:
      identity: user
      kind: element
      parent: participants
      title: 用户
      definition: 用户表达并确认用户意图，裁决无法仅从 Semantic Model、Change 与项目证据确定的语义与范围问题，并授权需要用户判断的重要决策与状态转换；用户不必亲自执行项目修改或确定性 CLI 操作。
    sections:
      - name: 表达用户意图
        body: |-
          用户 SHALL 表达项目或 Change 的用户意图。

          - **发起项目演进**
            - 用户希望建立项目或改变目标状态
            - 用户说明期望意图
        acceptanceCases: []
      - name: 确认用户意图
        body: |-
          用户 SHALL 确认将被落实的用户意图。

          - **Agent 形成目标表达**
            - Agent 将意图编译为 Candidate 或 Change
            - 用户确认该目标表达
        acceptanceCases: []
      - name: 裁决证据无法确定的问题
        body: |-
          用户 SHALL 裁决无法仅从 Semantic Model、Change 与项目证据确定的语义与范围问题。

          - **存在多个合理解释**
            - 不同解释会改变目标语义
            - 用户选择目标解释
        acceptanceCases: []
      - name: 授权重要决策与状态转换
        body: |-
          用户 SHALL 授权需要用户判断的重要决策与状态转换。

          - **提升 Candidate**
            - Candidate 已验证并呈现 digest
            - 用户决定是否授权 promotion
        acceptanceCases: []
      - name: 无需亲自执行落实操作
        body: |-
          用户 SHALL NOT 被要求亲自执行项目修改或确定性 CLI 操作。

          - **已完成必要授权**
            - 后续步骤可由 Agent 与 CLI 确定推进
            - Agent 代表用户完成操作
        acceptanceCases: []
  element:validation-commands:
    declaration:
      identity: validation-commands
      kind: capability-specification
      parent: deterministic-operations
      title: Validation Commands
      definition: Validation Commands 是顶层 validate 的确定性校验能力。它支持活动 Change 与正式 Element Contracts 的单项、批量和类型选择。对 Change 联合校验完整目标模型、绑定记录的确认结构与任务结构，按显式请求呈现编译器的差异预览，不修改来源或生成持久审阅制品。
    sections:
      - name: Scope and Non-goals
        body: 顶层 `validate` SHALL 只校验活动 Change 或 Formal Element Contract，支持单项、批量、按类型过滤和显式预览。校验成功或失败均不写 Formal、Delta 或审阅制品；不提供 `--artifacts` 或制品级校验。它不解释 HTML 标签语义，不改变 Web 渲染。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Change 校验 SHALL 先识别四分区的记法、操作及 identity 前置条件，再在同一基线上物化完整目标：已初始化且无语义内容时使用有效空基准，分区目录缺失等同该分区没有对象；非空模型无有效唯一根、来源不安全或不可读时不得当作空基准，联合检查 Metamodel、层级、引用、Contract 与任务结构。不能将源文件作为附加模块复制。声明与 Section 可在同一单元共同生效；仅有 Contract 操作时不要求结构操作。Contract 与结构源分别诊断，合并判定。

          Section 输入只接受 ADDED、MODIFIED、REMOVED；按宿主与 trim 后区分大小写的标题映射。ADDED 要求该 Section 尚不存在（新 Element 可以新增 Section）；MODIFIED、REMOVED 要求它存在。映射后只检查本次 ADDED、MODIFIED 的完整目标 Section，不只检查修改行。REMOVED 没有目标正文；未改动的旧 Section 缺少关键词不阻塞本次 Change。此范围不缩小完整目标的结构与引用校验。

          Formal、Delta、预览、校验与交付 SHALL 按同一 Markdown 边界区分操作、Section、Acceptance Case 和示例；结构标记须出现在可承载该结构的位置。规范正文只取 Section 自身在首个案例前的 Markdown 正文文字，其中须有独立大写单词 SHALL 或 MUST；仅有 MAY 不满足。首行或后续正文行均可，包括仅有 `**Constraint**: The system MUST ...` 的情形。围栏、代码示例、原始 HTML 节点、链接地址和链接标题不提供关键词；链接标签的正文可以。围栏后的真实正文仍计入。LF、CRLF、CR 不改变判断。Markdown 认出的 HTML 块整体保留，不解释标签，也不跨节点追踪 script、template 或注释状态。用于校验的文字不替代 Formal 或归档中的 Markdown 原文。

          单项、批量及预览中的 Change 校验 SHALL 对同一份成功编译的 Expected Semantic Model 逐份核对本 Change 绑定记录的 `structure`。按 identity 定位 Element、Kind 或有向 Relationship。已声明存在的对象必须存在，只比较明确指定的字段，显式 `parent: null` 也须相符，`removed: true` 要求对象不存在。未提及对象和未指定字段不受记录约束。无绑定时跳过此项。记录不参与合成目标，正式 Contract 单独校验不读取 Change 记录。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          任一源模块失败，整体 SHALL 失败，报告出错模块和位置，其余可解析内容仍可用。显式 `--preview` 可呈现确实可计算的部分，不声称目标完整；默认只报问题。Error、warning、info 指向源文件和结构化位置；错误给出可执行的修正指引（期望结构、示例标题和适用命令）。缺必要章节给出最小规范骨架并指向共享写作 reference。缺正文或必需关键词，说明 Section 自身需要什么正文并给出合规示例。

          - 重复新增建议用 MODIFIED；修改不存在的 Section 报其名并建议 ADDED；宿主不存在时说明不能修改。删除不存在的 Section 报错。非法 RENAMED Sections 报 `UNSUPPORTED_OPERATION`，提示先 REMOVED 旧标题再 ADDED 新标题。
          - 显式 Change 不存在或已归档时报告 unknown active change，不校验其他 Change。引用未知 Element 时指出 Delta 路径和语义错误，不改 Formal。
          - 四分区没有 Semantic Delta 源单元时，有 `.delta-noop` 才豁免无差量错误；无标记则报告 `No deltas found` 类错误并说明允许的 Section 操作。仅含导航占位的 Element 单元须与 Formal 声明一致；该单元可通过校验但不产生语义操作，无需 `.delta-noop`。

          已绑定记录无法安全读取、格式非法或结构不一致时，对应 Change SHALL 校验失败，诊断标明来源。结构冲突给出对象 identity、字段及预期与实际差异。无有效目标时不得以局部编译结果证明一致。`--preview` 仍可显示可计算的差异。不得写回来源或结果。
        acceptanceCases: []
      - name: 选择、输出与预览
        body: |-
          `validate` SHALL 在交互终端无参数时提示选择。非 TTY、`--no-interactive` 或 `XIRANG_INTERACTIVE=0` 禁止交互；无选择时打印可用命令或 flags 并退出 1。唯一名称自动匹配；重名说明两类匹配、建议 `--type change` 或 `--type contract`，退出 1 且不执行。显式类型按指定类型处理；未知名称报告 not-found、给出可用的近似建议并退出 1。

          `--change <name>` 选择一个活动 Change。`--all` 批量检查全部活动 Change 和有 Contract 的 Formal Elements；`--changes`、`--contracts` 分别过滤类型，不包含 archive。批量有界并发（默认约 6）。默认无问题时 stdout、stderr 均为空；问题写 stderr，JSON 以 item id、type 和具体 issue 定位，不输出通过回执、durationMs 或默认汇总。失败退出 1；非 strict 的 warning 不单独导致失败，`--strict` 将 warning 视为 error。非交互不显示进度、当前项、计数或 spinner。

          只有显式 `--preview` 才在 stdout 呈现来自同一编译器和 Diff IR 的实体级 summary 与按类型和稳定 identity 标识的 concise entries；`--json` 不隐式开启预览，也不返回完整 before/after。有效空差异有空 entries；只有 Contract 差异时不显示虚构的结构变化。不创建 effective-change.md 等展示制品。
        acceptanceCases: []
      - name: 任务目标校验
        body: |-
          `tasks.md` SHALL 使用目标级布局：每个目标具有非空目标、一条或多条 Contract Section 引用、一条可观察验证方向及一个可更新的完成状态。多条引用以重复的 `- Contract: `<identity>` / Section "<title>"` 行表达，`- Verify:` 仍为一条。每条引用的 Element identity 与 Section 须存在于目标或 Formal Contract，任一条不存在即报错；只有一条引用的目标照常有效。不要求路径式锚点、Acceptance Case 或一对一 Check。校验不要求预列文件、命令、测试动作或证据，不从文件清单推测冲突，也不从目标排列推断用户顺序或技术依赖。用户指定的顺序由 Propose 与 Apply 对照确认来源及 Plan 审查。不符合上述目标级格式的任务内容 SHALL 报错。

          Change 存在 `tasks.md` 时，校验 SHALL 以本 Change Semantic Delta 的 Section 条目与全部目标引用做显式比对：

          - ADDED、MODIFIED 或 REMOVED Section 未被任何目标引用时，逐条报 WARNING，写明 Element identity 与 Section 标题。
          - Element Declaration 为 REMOVED、该 Element 在 Formal 模型中有 Contract，且其 Formal Section 均未被引用时，只报一条 WARNING，写明该 Element；被移除 Element 没有 Contract 时不报。Delta 同时声明移除该 Element 的 Section 时，覆盖仍按整个 Element 判断，不额外报 Section WARNING。
          - Section 匹配沿用引用校验的宿主 identity 与 trim 后区分大小写的标题。

          没有 `tasks.md` 时不做任务校验，也不报这些 WARNING。这些 WARNING 只提示覆盖缺口，不判断 Section 是否需要实现；按既有规则不使默认校验失败，也不阻止依赖 Change 校验的目标模型写回，仅在 `--strict` 下视为 error。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下用例 SHALL 以实际目标结构、诊断、读回内容及写入前后的状态为准。
        acceptanceCases:
          - name: 注释不产生结构
            body: |-
              以下有效 Element Delta 只新增 Real rule；注释中的 Section、Acceptance Case 都不进入模型结构；注释保留原文，其中的 SHALL 不能替代规范正文。
              ```markdown
              ## ADDED Sections

              ### Section: Real rule

              Root SHALL keep the record.

              <!--
              ### Section: Commented example
              Root SHALL NOT be installed.
              #### Acceptance Case: Commented case
              This is an example.
              -->
              ```

              预览与交付后 Formal 回读均只有 Real rule；Formal 正文与封存的 Delta 保留注释原文。
          - name: 块后真实操作
            body: |-
              以下 HTML 块里的反引号不是 Markdown 围栏；换成含反引号的 HTML 注释同理。随后的 RENAMED Sections 必须报 UNSUPPORTED_OPERATION；预览、默认交付和 --quick 都应拒绝，不写 Formal、不移动活动目录。
              ````markdown
              ## ADDED Sections

              ### Section: Real rule

              Root SHALL keep the record.

              <div>
              ```
              </div>

              ## RENAMED Sections

              ### Section: Old rule
              Root SHALL keep the old rule.
              ````
          - name: 正文按 Markdown 节点取词
            body: |-
              ```markdown
              <!-- note --> <script>
              const example = "MUST";
              </script>
              ```
              第一行是 Markdown 的 HTML 块，第二行是普通段落；其中的 MUST 计入，不因 HTML 的 script 含义排除。
              ```markdown
              <template>
              <p>example</p>

              <p>Only MUST in template</p>
              </template>
              ```
              此例只产生 Markdown 原始 HTML 块，没有正文关键词；依据是 Markdown 节点，不是 template 标签。如果标签之间另有 Markdown 普通段落，按普通段落处理。
              ```markdown
              Read [the guide](/guide "MUST")
              ```
              只有链接标题含 MUST，不计入。链接的可见标签可以承载规范正文。标签属性里的 `<!--` 不另外开启一段跨节点注释，也不得因此吞掉后续 Markdown 正文。

              `[The system MUST keep the record](/guide)` 可提供关键词；`<span title="<!--">Root MUST keep the record.</span>` 中属性不吞掉后续正文。把含 MUST 的代码放入 Markdown 代码围栏则不提供关键词。仅列 MAY 或仅在验收案例中出现 MUST 均不满足。
          - name: 只查本次目标正文
            body: 旧 B 缺词，只修改合法 A 时不因 B 失败。同时修改 B 则核对 B 的完整目标正文，包括未变化的行；B 若仍缺词即拒绝。删除 B 只核对操作是否合法，不查已删除的正文。
          - name: 验证入口与输出保持独立
            body: 无交互且未选项时退出 1；单项重名时提示指定类型。仅有 warning 时默认不失败，严格模式失败。单独给 --json 不输出差异；显式预览才输出实际可计算的 entries。
          - name: 目标格式与无差量声明
            body: 引用有效 Section 且有验证方向的目标不因没有文件或命令而失败；目标缺少验证方向时报错。四分区为空时有 .delta-noop 不报无差量，缺少该标记则报错。
          - name: 一个目标引用多个 Section
            body: G1 有两条 Contract 行，分别指向存在的 `A` / Section "S1" 与 `B` / Section "S2"，并有一条验证方向：任务校验通过。把第二条改为不存在的 `B` / Section "Missing"：报错并指出这条引用。只有一条有效引用的目标仍然通过。
          - name: 未被引用的 Delta Section 报警告
            body: Delta 对 `A` 新增 S1、修改 S2、移除 S3；tasks 只有 G1 引用 `A` / Section "S1"。默认校验退出 0，并有两条 WARNING，分别写明 `A` 的 S2 与 S3。为 G1 补引用 S2，并新增 G2 引用 S3（S3 仍在 Formal Contract 中）后，这两条 WARNING 不再出现。存在任一此类 WARNING 时，`--strict` 使校验失败。
          - name: 移除整个 Element 只报一条
            body: Delta 只有 `B` 的 Declaration REMOVED，`B` 在 Formal 模型中有 S1、S2、S3；tasks 没有引用 `B`：只报一条写明 `B` 的 WARNING，不按 S1、S2、S3 各报一条。任一目标引用 `B` / Section "S2" 后不再报。若 Delta 同时列出 `B` 的 S1、S3 为 REMOVED，仍只报一条写明 `B` 的 WARNING；引用未显式列出的 S2 也不再报。被移除的 `C` 在 Formal 模型中没有 Contract：不报。
          - name: 没有 tasks.md 不检查覆盖
            body: Snack 形成的 Change 没有 `tasks.md`，Delta 修改了 `A` 的 S1：校验不报未被引用的 WARNING。
          - name: 结构声明与目标不一致
            body: 绑定记录确认 payment 的 parent 为 order，完整目标为 account，即使两种结构分别都合法，`xirang validate --change` 和批量校验中该 Change 均失败并指出记录、payment、parent、order 与 account。未确认的 title 不作比较。
          - name: 多份来源和删除
            body: 绑定两份记录，第一份已满足，第二份确认删除的 Kind 仍存在，校验失败。移除该对象且完整目标合法时通过。未绑定及其他 Change 的记录不施加结构约束。
  element:view-presentation:
    declaration:
      identity: view-presentation
      kind: perspective
      parent: views
      title: View Presentation
      definition: View Presentation 是 Views 按语义信息如何传达给用户划分的呈现维度。View 可以采用 Visual Presentation、Text Presentation，或者同时提供两种呈现方法；呈现方法不改变 View 的呈现视角、组成方式或所依据的规范性语义。
    sections:
      - name: 支持一种或多种呈现方法
        body: |-
          View Presentation SHALL 允许一个 View 采用 Visual Presentation、Text Presentation 或同时采用两种方法。

          - **同时提供视觉与文本呈现**

            - 一个 View 需要支持浏览和引用
            - 系统可同时提供 Visual Presentation 与 Text Presentation
        acceptanceCases: []
      - name: 不改变 View 语义依据
        body: |-
          同一个 View 的不同呈现方法 SHALL 表达同一呈现视角，并 SHALL NOT 改变该 View 的组成方式或规范性依据。

          - **切换呈现方法**

            - 用户在同一 View 的视觉与文本形式之间切换
            - View 选择和组织的语义保持一致
        acceptanceCases: []
  element:views:
    declaration:
      identity: views
      kind: element
      parent: semantic-model
      title: Views
      definition: Views 是 Semantic Model 面向用户的呈现层。View 面向特定的理解、讨论、审查或决策目的，选择、组织并呈现 Semantic Model 的语义对象及与 Change 相关的派生信息；Views 不引入规范性语义，也不改变或替代 Semantic Model 与 Change 所表达的规范性语义。
    sections:
      - name: 组织面向用户的模型视角
        body: |-
          View SHALL 从 Semantic Model 中选择并组织 Elements 与 Relationships，以形成面向用户的特定视角。

          - **用户切换视角**

            - 用户选择一个 View
            - 系统按该视角组织相关 Elements 与 Relationships
        acceptanceCases: []
      - name: 不承载规范性语义
        body: |-
          View SHALL NOT 引入规范性语义，且 View 的变化 SHALL NOT 改变 Semantic Model 的语义。

          - **调整 View 布局**

            - View 的选择或布局发生变化
            - 模型规范性语义保持不变
        acceptanceCases: []
      - name: 区分 Authored 与 Derived Views
        body: |-
          Views SHALL 由 Authored Views 与 Derived Views 组成。

          - **确定 View 来源**

            - 系统提供一个 View
            - 该 View 要么由用户声明，要么由语义输入派生
        acceptanceCases: []
      - name: 区分 View Composition 与 View Presentation
        body: |-
          Views SHALL 以 View Composition 表达呈现视角如何形成，并以 View Presentation 表达语义信息如何传达给用户；两个维度 SHALL 相互独立。

          - **同一 View 采用多种呈现方法**

            - 一个 Authored View 或 Derived View 同时提供 Visual Presentation 与 Text Presentation
            - 两种方法表达同一呈现视角且不改变该 View 的组成方式
        acceptanceCases: []
      - name: 排除纯程序化数据
        body: |-
          仅供程序消费的结构化数据 SHALL NOT 属于 Views。

          - **CLI 输出结构化结果**

            - CLI 输出仅供程序消费的 JSON 结果
            - 该结果不因文本编码而成为 View
        acceptanceCases: []
  element:visual-presentation:
    declaration:
      identity: visual-presentation
      kind: browser-specification
      parent: view-presentation
      title: Visual Presentation
      definition: Visual Presentation 是通过图形元素、空间组织与视觉编码向用户传达 View 所组织语义信息的呈现方法。它可以提供选择、导航和下钻等交互，使用户能够观察整体结构并查看局部语义；图形布局、视觉样式与交互状态只服务于呈现。
    sections:
      - name: Scope and Non-goals
        body: Visual Presentation SHALL 通过图形元素、空间组织与视觉编码传达 View 的语义信息，并 MAY 提供选择、导航和下钻交互；负责布局与关系呈现、尺度相关可读性和嵌套对比，不改变 View composition 或模型规范性语义。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Visual Presentation SHALL 通过以下规则保持原生布局、业务样式、关系身份与运行时可读性。

          #### 视觉选择不构成规范性语义

          图形布局、视觉样式与 runtime interaction state SHALL 只服务于呈现，SHALL NOT 成为 Semantic Model 或 Change 的规范性语义。持久 presentation MAY 存在于 Metamodel，作为 Element Kind 的 `nodePresentation` 或 Relationship Kind 的 `presentation` 全局默认值；它不改变 Kind 的规范语义、View composition 或 Relationship identity。Renderer SHALL 使用 LikeC4 默认值补全缺失字段，且非法值 SHALL 在 Xirang 输入校验阶段被拒绝。

          #### 原生布局管线

          Visual Presentation SHALL 基于由官方 LikeC4 parser 与 validator 建立的 base model，让每个 Web runtime projection 通过官方 compute-view 与 Graphviz layout 产生最终 geometry 与 Relationship routing；正常呈现 SHALL NOT 在 layout 后使用另一套固定网格或手工 spline 替换结果。

          #### 叠加差异而不覆盖业务呈现

          Visual Presentation SHALL 将 Element Kind 与 Relationship Kind presentation 作为前景业务样式，并通过独立 overlay 呈现 ADDED、MODIFIED 与 REMOVED；diff state SHALL 同时使用非颜色视觉标记，SHALL NOT 仅通过覆盖业务 color、line、head、tail、shape 或 border 表达。

          #### 分离 Relationship Edges

          Visual Presentation SHALL 为每个 Xirang Relationship 保留独立 visual edge，分别使用各自 identity、Kind presentation、diff state、label、arrow 与 details mapping。布局前，映射到相同可见 endpoints 的同向 Relationships 聚合为单条携带全部 relation identities 的官方 Graphviz edge 以复用 geometry，避免平行关系数导致的布局/内存爆炸；布局后，Xirang 依据聚合 edge 携带的 identities 恢复独立 visual edges，并重新应用各自的 Kind presentation 与 diff state。A→B 与 B→A 作为不同方向由 Graphviz 分别 routing，不得方向合并；同向不同 Kind 或同向不同 diff operation 的 Relationships 保持独立 identity、label、presentation 与详情映射，共享 geometry 不改变语义或交互身份。

          #### 在重新布局时保持视觉锚点

          Graphviz 在 focus、展开或 Mode 变化后 MAY 重新排列 projection；Visual Presentation SHALL 以触发 Element 或当前 focus 作为视觉锚点，尽量保持其屏幕位置与 viewport，并以平滑过渡更新其他节点。系统 SHALL NOT 在每次交互后自动 fit 全图。

          #### Compound endpoint 布局预处理

          Visual Presentation SHALL 在官方 Graphviz layout 之前，对包含 compound endpoint edges 的 Element View projection 跳过 `unflatten` 的 disconnected-node chaining 预处理，直接使用 LikeC4 printer 生成的 DOT 进入 Graphviz layout；Full Model 的折行候选与普通候选均遵守该约束；对不包含 compound endpoint edges 的 Element View projection，SHALL 保留既有 `unflatten` 预处理。判定 SHALL 基于 layout 前已建立的 compound endpoint 拓扑，不依赖 View 来源、focus、expanded set 或 Presentation Mode。

          #### 可读性与安全布局选择

          Visual Presentation SHALL 随观察尺度调整内容密度和文字大小，在可用边界内保持节点与容器文字可读，并在多层嵌套中保持标题和边框可辨识。Full Model SHALL 仅在原生折行布局安全且改善参考视口可读性、边长增长处于约定范围内时采用折行，否则保留普通 Graphviz 布局；Authored、dynamic 与 deployment views 保持既有布局行为。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 当前 projection 无法完成普通 Graphviz layout 时，Browser SHALL 显示结构化错误与 retry，不静默切换其他 renderer。折行候选路由失败或收益不足时 SHALL 使用普通候选；文本空间不足时 SHALL 优先保持节点边界，必要时截断。非法 Kind presentation SHALL 在 Xirang 输入校验阶段拒绝，缺失字段使用 LikeC4 默认值。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 系统 SHALL 通过以下验收案例验证本 Contract 的承诺。
        acceptanceCases:
          - name: 以视觉形式传达 View：浏览层级结构
            body: |-
              - 用户通过 Visual Presentation 查看一个层级 View
              - 用户可观察整体结构并导航到局部语义
          - name: 视觉选择不构成规范性语义：调整视觉布局
            body: |-
              - 同一 semantic projection 的节点位置、routing 或 viewport 发生变化
              - View Selection 与模型规范语义保持不变
          - name: 视觉选择不构成规范性语义：Kind presentation 不改变语义
            body: |-
              - Element Kind 声明 `nodePresentation` 或 Relationship Kind 声明 `presentation`
              - 该 Kind 实例的职责、行为、层级与 Relationship 语义保持不变
              - presentation 不参与 View Selection 决策
          - name: 视觉选择不构成规范性语义：缺失 Relationship presentation 字段
            body: |-
              - Relationship Kind 未声明 `presentation` 或只声明部分子字段
              - 缺失内容分别使用 LikeC4 默认值
          - name: 使用原生 LikeC4 布局管线：呈现 Model 与等价 Authored View
            body: |-
              - Model Selection 与 Authored View Selection 形成相同可见语义集合
              - 两者使用相同 LikeC4/Graphviz 管线
              - Full Model MAY 在该管线的 DOT 生成阶段启用兄弟单元折行择优；Authored View 保留既有布局配置
              - 两者均不在 layout 后替换 Graphviz geometry 或 spline
          - name: 使用原生 LikeC4 布局管线：Graphviz 失败
            body: |-
              - 当前 projection 无法完成 Graphviz layout
              - Browser 显示结构化错误与 retry
              - 不静默回退低质量 renderer
          - name: 叠加差异而不覆盖业务呈现：呈现修改的 Relationship
            body: |-
              - 一个具有 Kind presentation 的 Relationship 为 MODIFIED
              - 前景 edge 保持该 Kind 的 color、line、head 与 tail
              - 更宽的半透明 underlay 与状态图标表达 MODIFIED
          - name: 叠加差异而不覆盖业务呈现：呈现 REMOVED Element
            body: |-
              - diff-capable projection 包含 REMOVED Element
              - Element 保留 before-state 业务样式并降低主体透明度
              - 状态描边与图标明确表示 REMOVED
          - name: 叠加差异而不覆盖业务呈现：非颜色识别
            body: |-
              - 用户无法依赖颜色区分 diff state
              - 状态图标、形态与 tooltip 仍可区分 ADDED、MODIFIED 与 REMOVED
          - name: 分离 Relationship Edges：同时呈现两个方向
            body: |-
              - 当前 projection 包含 A→B 与 B→A
              - 两个方向的路径由 Graphviz 分别 routing，且任一 edge 可独立 hover、选择和打开详情
          - name: 分离 Relationship Edges：一个方向发生变化
            body: |-
              - reciprocal pair 中只有一个 Relationship 携带 diff operation
              - diff overlay 只作用于该方向
              - 另一方向的业务 presentation 保持不变
          - name: 分离 Relationship Edges：同向 Relationships 具有不同 Kind presentation
            body: |-
              - 多个同向 Relationships 映射到相同可见 source/target 且使用不同 Kind presentation
              - 每个 Relationship 保留独立 visual edge、label 与业务 presentation
              - 一个 edge 的 diff operation 不改变其他 edge
          - name: 在重新布局时保持视觉锚点：就地展开 Element
            body: |-
              - 用户展开一个具有 children 的 Element并收到新 layout
              - 该 Element 尽量保持原屏幕锚点
              - viewport 不被自动重置为全图
          - name: 在重新布局时保持视觉锚点：首次打开 projection
            body: |-
              - 一个 projection 首次显示且没有既有视觉锚点
              - Browser MAY 执行初始 fit view
          - name: 跳过 Compound Projection 的 disconnected-node chaining 预处理：呈现 Compound Projection
            body: |-
              - 当前 Element View projection 至少一条 visual edge 的 source 或 target endpoint 是 compound container
              - 布局前 SHALL NOT 执行 `unflatten`
              - 该 projection 的 printer DOT 直接进入 Graphviz layout，折行候选与普通候选均不执行 `unflatten`
          - name: 跳过 Compound Projection 的 disconnected-node chaining 预处理：呈现非 Compound Projection
            body: |-
              - 当前 Element View projection 不含 compound endpoint edges
              - 布局前 SHALL 执行既有 `unflatten` 预处理
              - Full Model 的候选择优不改变该预处理判定
          - name: 跳过 Compound Projection 的 disconnected-node chaining 预处理：Compound 存在但 edges 均为 leaf-to-leaf
            body: |-
              - 视图包含 compound nodes，但所有 visual edges 的 endpoints 均不是 compound
              - 布局前 SHALL 执行既有 `unflatten` 预处理
              - 判定依据为 edge endpoints 而非视图是否包含 compound nodes
          - name: 子能力保持父层可读性保证
            body: |-
              - **GIVEN** 用户在有多层容器的 Full Model 中缩小画布
              - **WHEN** 浏览全图并选择一条关系
              - **THEN** 总览隐藏节点摘要和空闲关系标签，选中关系标签仍可查看，文字保持在节点可用边界内
  element:web:
    declaration:
      identity: web
      kind: browser-specification
      parent: interaction-surfaces
      title: Web
      definition: Web 是息壤在浏览器中的可视化交互界面，以经 Xirang 改造的 LikeC4 为技术支撑，与 CLI 并列作为 Interaction Surface，向用户呈现 Semantic Model、active Candidate 与 active Changes 的层级浏览与差异审查。它独立建模以承接面向用户的浏览编排语义；不包含 CLI 的配置维护与确定性操作，不构成规范性语义来源，不负责规范语义持久化、Candidate promotion 与 Change Closure。
    sections:
      - name: 启动边界：项目根发现与无项目失败
        body: "`xirang view` SHALL 从嵌套目录沿父目录向上发现最近的 `.xirang/` 项目根，并仅在该项目根下启动嵌入式浏览器；不存在 `.xirang/` 项目，或受管工作区路径不安全时 SHALL 以非零状态失败，不在该路径下写缓存或启动服务。"
        acceptanceCases: []
      - name: 支持分层语义浏览
        body: |-
          Web SHALL 在单一 route 中使用 Full Model 或 Authored View Selection，并可结合 Model Selection（active Candidate 或活动 Change 的 Expected Semantic Model），在被浏览 Model 实例内呈现不同抽象层级的 Elements、Element Contracts 与 Relationships；普通 Browser 的当前层 SHALL 由 View Selection 边界、focus、direct children、已就地展开后代与可映射到不同可见 endpoints 的 Relationships 共同确定。

          交互式 Browser SHALL 为所有 Model Selection 提供当前 focus 的 breadcrumb，包括 Candidate 与活动 Change，并保持 ancestor 导航可用。原生视图缺少标题时，导航栏与视图详情 SHALL 使用当前 View Selection 的可读名称；focus 不为视图 root 时附带 focus Element 标题。

          有效工作区没有语义内容时，Browser SHALL 显示尚无内容，不虚构根节点。Formal 损坏时，Browser SHALL 报告 Formal 诊断、明确比较不可用，并允许只读浏览自身有效的 Candidate 目标。该浏览不放宽提升门禁。缓存构建或发布失败时，Browser SHALL 报告具体原因。已打开的页面 MAY 继续显示已加载的上次有效图，但 SHALL 明确标注它不是当前结果；冷启动 SHALL NOT 把旧磁盘缓存当成有效模型。首屏与后续投影 SHALL 只使用同一次已验证且已发布的快照，不以磁盘缓存或其他模型的图替代不可用的选择。自身可发布的 Candidate 目标仍可独立浏览，但 SHALL NOT 显示与未发布 Formal 的比较。

          Formal 损坏时，活动 Change SHALL 仅在编译器能从完整、可确定的输入形成完整目标且目标独立通过完整语义校验时可只读浏览。Browser SHALL 展示 Change 目标与 Formal 诊断，并明确 Formal 比较不可用；交付仍被阻止。输入缺失、作用对象不确定或目标校验失败时，Browser SHALL 显示原因，不猜测输入，不以 Formal 旧图替代 Change 目标。

          例如 Formal 根标题类型错误，但活动 Change 用完整声明替换它，编译得到完整有效的目标时，Browser SHALL 显示使用修复后标题的目标图，而 Formal 比较不可用，Change 不得交付。Formal 修复后，Browser SHALL 以当前 Formal 判定比较是否可用；Delta 若仍无效，继续报告实际 Delta 错误，不沿用 Formal 比较不可用的旧标记。
        acceptanceCases: []
      - name: 保持 Authored View 声明视角
        body: Authored View SHALL 以持久化 `include`、`exclude` 与可选 `of` 确定 View Selection 边界，并 SHALL 在该边界内支持与 Model 相同的 focus、下钻、breadcrumb 与就地展开；这些 runtime 状态 SHALL NOT 修改 View Definition。
        acceptanceCases: []
      - name: focus 失效时确定性回退
        body: Semantic Model、Candidate 或 Semantic Delta 刷新使当前 focus 不再存在时，Web SHALL 沿刷新前的 ancestor 链回退到最近仍存在的 Element，并在没有可用 ancestor 时回退 Project Root。
        acceptanceCases: []
      - name: URL 编码导航状态并响应浏览器前进后退
        body: Web SHALL 在单一 route 的 URL 中编码 `view`、`model`、`mode` 与 `focus`，并将三维选择与 focus 变化呈现为浏览器历史步；expanded set SHALL 只存储于 Controller 会话和 browser history state，不进入 URL。浏览器前进/后退 SHALL 恢复对应状态，且同步 SHALL NOT 产生循环或重复历史条目。
        acceptanceCases: []
      - name: focus breadcrumb 可拖动
        body: Web 的 focus breadcrumb 导航 SHALL 可通过拖动手柄在 diagram 容器内移动，使用户可将它移开以避免遮挡编辑器控件；拖动 SHALL NOT 触发 diagram 平移，且 breadcrumb 内元素按钮的 focus 导航 SHALL 保持可用。
        acceptanceCases: []
      - name: 提供当前 view 的层级树导出
        body: Web SHALL 在当前所选模型内解析当前 View，为其提供层级树导出：以该 View 的根为起点，按声明中的父子关系组织边界内全部元素，不包含边界外元素，也不因当前 focus 或就地展开状态裁剪。
        acceptanceCases: []
      - name: 层级树多格式与字段选择
        body: 层级树导出 SHALL 支持三种序列化格式——纯文本缩进树（`├──`/`└──` 树形线）、Markdown 嵌套列表与 JSON 结构化层级——由用户在导出页选择；文本与 Markdown 每行内容 SHALL 按 `title`/`fqn`/`kind` 字段组合呈现，JSON SHALL 恒包含 `title`、`fqn`、`kind` 与 `children`。
        acceptanceCases: []
      - name: 图片导出所见即所得
        body: Web SHALL 通过既有图片导出入口导出当前 layouted projection：PNG/JPG SHALL 包含当前 View Selection、optional Change、Presentation Mode、focus、direct children 与已就地展开后代对应的画布内容；交互式 Browser chrome SHALL 被排除，在没有可用 snapshot 时 SHALL 回退到既有默认导出行为。
        acceptanceCases: []
      - name: 文件类导出保持完整模型结构
        body: DOT、D2、Mermaid、PlantUML、Draw.io 和层级树 SHALL 导出在当前选中的 Formal、Candidate 或活动 Change 目标内解析出的完整 View。Full Model SHALL 导出当前所选模型全部元素及其层级；Authored View SHALL 只导出其声明边界内全部元素及其层级，不包含边界外元素。文件类导出 SHALL NOT 反映当前 focus 或就地展开状态；PNG/JPG 按“图片导出所见即所得”呈现当前视图。
        acceptanceCases: []
      - name: 提供三维独立控制
        body: Web SHALL 在单一 Browser route 中以持久可见且相互独立的 Model Selection、View Selection 与 Presentation Mode 控件形成当前浏览状态。Model Selection SHALL 为 baseline、active Candidate（若存在，`model=candidate`）或一个活动 Change 的 Expected Semantic Model（`model=change:<identity>`），Candidate 不存在时 SHALL NOT 出现该值；View Selection SHALL 只选择 Full Model 或一个对当前 Model 实例解析非空的 Authored View；Presentation Mode SHALL 在非 baseline Model 时提供 `complete`、`complete-with-diff` 与 `diff-only`，baseline 时锁定为 `complete`。
        acceptanceCases: []
      - name: 协调 View Selection 运行时状态
        body: Web SHALL 在切换 View Selection 时保留仍属于新选择边界的 focus，并将 expanded set 限制为新选择中仍有效且可达的 Elements；focus 不再有效时 SHALL 回到新 View 默认 root，Model Selection 与 Presentation Mode SHALL 保持不变。
        acceptanceCases: []
      - name: 静态渲染不呈现交互式 Browser Chrome
        body: Web 的三个控制器、breadcrumb、loading/error controls 与其他交互式 Browser chrome SHALL 只在交互页面呈现；首页卡片、悬停预览与 PNG/JPG 导出 SHALL 只呈现当前 layouted projection。
        acceptanceCases: []
      - name: 首页提供 Candidate 与活动 Change 快速入口
        body: |-
          Web 首页 SHALL 为 active Candidate（若存在）与每个活动 Change 提供快速入口卡片；Candidate 卡片 SHALL 以 `model=candidate` 状态打开单一 route 并省略 `mode`；活动 Change 卡片 SHALL 以 `model=change:<name>&mode=diff-only` 状态打开单一 route；活动 Change 与 Candidate SHALL NOT 因首页入口而形成独立 View source。

          首页卡片与 Browser 差异面板 SHALL 使用相同的实体分类与操作计数口径：Elements 只统计 Element Declaration entries，Relationships 统计 Relationship entries，Sections 统计 Section entries，Metamodel 统计 Element Kind 与 Relationship Kind entries，Views 统计 Authored View entries；Acceptance Cases 与其他内部子项 SHALL NOT 独立计数。零计数分类 SHALL 不显示。
        acceptanceCases: []
      - name: 切换 View、Model 或 Mode 后自动适配视口
        body: Web SHALL 在 View Selection、Model Selection 或 Presentation Mode 切换产生的新 projection 应用后，自动缩放并居中，使该 projection 的全部内容完整可见；由 focus 下钻或就地展开引起的 projection 更新 SHALL NOT 触发自动适配，SHALL 保持用户当前视口。
        acceptanceCases: []
      - name: 呈现 Model 目标与差异
        body: Web SHALL 将 Model Selection、View Selection 与 Presentation Mode 确定性组合并呈现对应 projection；非 baseline Model SHALL 提供 `complete`、`complete-with-diff` 与 `diff-only` 三种 Presentation Mode，默认值按 Model 值区分（Candidate 为 `complete`，活动 Change 为 `complete-with-diff`），baseline SHALL 锁定为 `complete`；系统 SHALL NOT 为每个 Model 值创建独立可选 View source。`complete` 与 `complete-with-diff` projection SHALL 使用该 Model 的 target-only sources，`diff-only` projection SHALL 使用 baseline 与该 Model 的 union sources；REMOVED elements SHALL 仅在 `diff-only` 中以 ghost 保留。
        acceptanceCases: []
      - name: Scope and Non-goals
        body: Web SHALL 作为与 CLI 并列的 Interaction Surface，提供 Semantic Model、active Candidate 与活动 Change 的分层浏览和差异审阅；不构成规范性语义来源，不负责规范语义持久化、Candidate promotion 或 Change Closure。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Web SHALL 将 Model Selection、View Selection 与 Presentation Mode 组合为单一 route 中的浏览状态，依据 View 边界和 focus 呈现层级、详情与差异，维持 URL 与导航历史一致。交互式页面 SHALL 提供可识别的视图标题、各 Model 的 breadcrumb、差异审阅入口和可收起的 minimap；静态呈现 SHALL 排除交互 chrome。当前状态、导出与刷新 SHALL 分别遵循本 Contract 的对应独立承诺。

          正文中的模型内相对 Markdown 文档引用 SHALL 定位到当前 Model Selection 内目标 Element 的 Contracts，文件名不得作为 identity；源 Markdown 保持原样，外部网页链接保持正常行为。目标在当前 View 边界之外时也 SHALL 可阅读其 Contracts，且 Model、View、Mode、focus 与图形视口保持不变，不把目标加入当前图形。带标题 fragment 的引用 SHALL 在正文加载完成后定位到对应标题。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          找不到 Xirang 项目时 SHALL 以非零状态失败且不启动服务器；focus 失效时 SHALL 沿旧 ancestor 链回退至最近仍存在的 Element，无可用 ancestor 时回退 Project Root。新 View 不含当前 focus 时 SHALL 使用该 View 默认 root；新组合没有差异时 SHALL 显示空差异状态而不修改选择。没有可用图片 snapshot 时 SHALL 沿用默认导出行为。

          点击无法解析的本地文档引用、当前所选模型中不存在的目标或无 Contract 的目标时，Web SHALL 在正文附近显示“无法定位引用目标”，保留当前页面，不跳入无效 diagram 路由。目标 Contract 存在而标题 fragment 不存在时 SHALL 打开目标正文并提示未找到定位位置；该反馈为界面提示。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 系统 SHALL 通过以下验收案例验证本 Contract 的承诺。
        acceptanceCases:
          - name: 启动边界：项目根发现与无项目失败：项目根向上发现
            body: |-
              - 用户从 `.xirang/changes/some-change/` 等子目录运行 `xirang view`
              - CLI 沿父目录向上查找最近包含 `.xirang/` 的目录作为项目根
              - 使用该项目根的 Formal source 与 active changes
          - name: 启动边界：项目根发现与无项目失败：未找到项目
            body: |-
              - 用户在不包含 `.xirang/` 的目录运行 `xirang view`
              - CLI 报错："未找到 Xirang 项目"
              - 以非零状态退出且不启动服务器
          - name: 支持分层语义浏览：下钻 Full Model 或 Authored View
            body: |-
              - 用户在 Full Model 或 Authored View Selection 中进入具有 children 的 Element
              - Browser 保持当前 View Selection，更新 focus、runtime projection、breadcrumb 与导航历史
          - name: 支持分层语义浏览：浏览 Element 详情
            body: |-
              - 用户选择没有 children 的 Element
              - Browser 展示其声明、Contract、Relationships 与 refinement context
              - 不创建新的 View identity 或空 route
          - name: 支持分层语义浏览：在 Change 中导航层级
            body: |-
              - 用户在活动 Change 的 Full Model 中下钻
              - breadcrumb 呈现当前层级，点击 ancestor 更新 focus
              - 缺少原生标题时使用当前视图名称，而不是 `Untitled View`
          - name: 保持 Authored View 声明视角：浏览 Authored View 子树
            body: |-
              - 用户在 Authored View 中 focus 或展开具有 children 的 Element
              - Browser 只显露该 View 选择闭包内且未被 `exclude` 剪除的 descendants
              - Authored View 文件保持不变
          - name: 保持 Authored View 声明视角：切换后呈现声明边界内内容
            body: |-
              - 用户从 Model View 切换到 Authored View
              - 投影只呈现该 View 选择闭包内的 Elements，边界外 Elements 不呈现
              - 初始 focus 为该 View 的根 Element，不引用 View 外 Element
          - name: 保持 Authored View 声明视角：在 Authored View 内就地展开
            body: |-
              - 用户在 Authored View 内就地展开选择闭包内的 Element
              - Browser 以与 Model View 一致的方式呈现其 children
          - name: 保持 Authored View 声明视角：在 Authored View 内显示 focus breadcrumb
            body: |-
              - 用户在 Authored View 内下钻到闭包内 Element
              - focus breadcrumb 以该 View 根为起点呈现路径
              - 路径在该 View 边界处截断，不包含 View 外祖先
          - name: focus 失效时确定性回退：Change 更新移除当前 focus
            body: |-
              - 用户正在 Change-derived View 中浏览的 Element 被更新后的 Semantic Delta 移除
              - Browser 选择最近仍存在的 ancestor、更新布局和 breadcrumb，且旧请求不得恢复已移除 focus
          - name: focus 失效时确定性回退：Candidate 更新移除当前 focus
            body: |-
              - 用户正在 Candidate 目标模型中浏览的 Element 被更新后的 Candidate 移除
              - Browser 选择最近仍存在的 Candidate ancestor、更新布局和 breadcrumb，且旧 source 内容不得恢复已移除 focus
          - name: URL 编码导航状态并响应浏览器前进后退：下钻与 breadcrumb 跳转
            body: |-
              - 用户下钻 Element 或点击 breadcrumb ancestor
              - Browser 将新 focus 写入 URL 并新增历史步
              - 浏览器后退恢复先前 focus 与 projection
          - name: URL 编码导航状态并响应浏览器前进后退：控件变化
            body: |-
              - 用户改变 View Selection、Model Selection 或 Presentation Mode
              - Browser 将对应 `view`、`model` 或 `mode` 写入 URL
              - 一次用户操作只形成一个历史步
          - name: URL 编码导航状态并响应浏览器前进后退：expanded 不进入 URL
            body: |-
              - 用户就地展开任意数量的 Elements
              - URL 不增加 expanded identities
              - 前进后退可通过 history state 恢复，刷新后使用当前 focus 的默认折叠状态
          - name: URL 编码导航状态并响应浏览器前进后退：深链恢复
            body: |-
              - 用户直接打开携带有效 `view`、`model`、`mode` 或 `focus` 的 URL
              - Controller 建立对应合法状态
              - 不存在的 identity 触发确定性默认回退而不是空白画布
          - name: focus breadcrumb 可拖动：拖动 breadcrumb
            body: |-
              - 用户按住 breadcrumb 拖动手柄并在 diagram 容器内移动指针
              - breadcrumb 跟随指针移动
              - diagram 视图 SHALL NOT 随之平移或缩放
          - name: focus breadcrumb 可拖动：breadcrumb 按钮仍可导航
            body: |-
              - 用户点击 breadcrumb 内的元素按钮
              - 对应元素成为 focus
              - 该点击 SHALL NOT 启动拖动
          - name: 提供当前 view 的层级树导出：导出当前 view 层级树
            body: |-
              - 用户从导出菜单选择层级树导出
              - 打开层级树导出页，内容为当前 view 的元素层级树
              - 根节点为当前 view 的根元素，子孙按父子关系嵌套
          - name: 提供当前 view 的层级树导出：树仅含当前 view 元素
            body: |-
              - 当前 view 只呈现模型的一部分元素
              - 层级树 SHALL 只包含该 view 呈现的元素及其层级
              - SHALL NOT 混入 view 之外的模型元素
          - name: 层级树多格式与字段选择：切换导出格式
            body: |-
              - 用户在层级树导出页选择纯文本、Markdown 或 JSON 格式
              - 内容按所选格式重新渲染
              - 复制与下载的文件扩展名与所选格式一致（`.tree.txt`/`.tree.md`/`.tree.json`）
          - name: 层级树多格式与字段选择：选择每行字段
            body: |-
              - 用户勾选 `title`、`fqn` 与 `kind` 字段
              - 文本与 Markdown 的每行按选中字段组合呈现
              - 未选中的字段不出现在行内容中
          - name: 层级树多格式与字段选择：JSON 输出全字段
            body: |-
              - 格式为 JSON
              - 输出为嵌套 JSON，每个节点包含 `title`、`fqn`、`kind` 与 `children`
              - 不受字段选择影响
          - name: 图片导出所见即所得：导出聚焦且就地展开的 Authored View
            body: |-
              - 用户在 Authored View Selection 中 focus 并展开部分后代后导出 PNG 或 JPG
              - 导出节点和 edges 与屏上 projection 一致
              - 不包含三个控制器或 breadcrumb
          - name: 图片导出所见即所得：导出 Complete with diff
            body: |-
              - 用户在 `complete-with-diff` 中导出 PNG 或 JPG
              - 导出图片保留画布上可见的业务 presentation 和 diff overlay
              - 图片不加入画布未显示的 REMOVED Element
          - name: 图片导出所见即所得：导出 Diff only
            body: |-
              - 用户在 `diff-only` 中导出 PNG 或 JPG
              - REMOVED Element 的 ghost 只在此模式的画布中呈现；只有当前画布显示的 ghost 才随图片导出
          - name: 图片导出所见即所得：无前置 snapshot
            body: |-
              - 用户直接打开导出页且没有交互 Browser 写入的 snapshot
              - 导出回退到既有默认行为且不产生错误
          - name: 文件类导出保持完整模型结构：导出 dot/mmd/puml/d2/Draw.io 文件
            body: |-
              - 用户在聚焦并就地展开后导出 dot、d2、mmd、puml 或 Draw.io
              - 导出包含在当前选中模型内解析的完整 View 及其元素层级，与当前 focus 和就地展开无关
          - name: 文件类导出保持完整模型结构：导出层级树
            body: |-
              - 用户在聚焦后导出层级树
              - 树包含当前 View 边界内的完整元素层级，而非仅当前 focus 视图
          - name: 文件类导出保持完整模型结构：在当前 Candidate 内导出 Authored View
            body: |-
              - Candidate 有 A、B，当前 Authored View 只选了 A
              - DOT、D2、Mermaid、PlantUML、Draw.io 和层级树都只包含 A，不包含 B，也不替换成 Formal 内容
              - 切换到 Full Model 后，六种导出都包含该 Candidate 的 A、B
          - name: 提供三维独立控制：三维独立切换
            body: |-
              - 用户改变 Model Selection、View Selection 或 Presentation Mode
              - 另外两个维度的选择保持不变
              - 新的组合状态立即生成对应 projection
          - name: 提供三维独立控制：Candidate 提供三态 Mode
            body: |-
              - Model Selection 为 active Candidate
              - Presentation Mode 控件列出 `complete`、`complete-with-diff` 与 `diff-only`
              - 默认为 `complete`
          - name: 协调 View Selection 运行时状态：切换到仍包含当前 focus 的 Authored View
            body: |-
              - 当前 focus 与部分 expanded Elements 仍属于新 Authored View 的选择边界
              - Browser 保留 focus 与仍有效的 expanded Elements
              - 使用新 projection key 重新布局
          - name: 协调 View Selection 运行时状态：切换后 focus 不可用
            body: |-
              - 当前 focus 不在新选择中或被 `exclude` 剪除
              - Browser 回到新 View 默认 root
              - 被排除或不可达的 expanded Elements 不得重新出现
          - name: 协调 View Selection 运行时状态：当前 Model 在新 View 中无差异
            body: |-
              - 保留的非 baseline Model Selection 与新 View Selection 没有交集
              - Browser 显示明确的空差异状态
              - 不自动修改 View、Model 或 Mode
          - name: 静态渲染不呈现交互式 Browser Chrome：导出当前 projection
            body: |-
              - 用户从交互 Browser 导出 PNG 或 JPG
              - 图片包含当前 projection 内容
              - 不包含 View、Change、Mode 控件、breadcrumb 或 diagnostics chrome
          - name: 首页提供 Candidate 与活动 Change 快速入口：点击 Candidate 卡片
            body: |-
              - 用户在首页点击 Candidate 入口卡片
              - Browser 以 `model=candidate` 状态打开，URL 不含 `mode`
              - Model Selection 显示 Candidate，Mode 为 `complete`
          - name: 首页提供 Candidate 与活动 Change 快速入口：点击活动 Change 卡片
            body: |-
              - 用户在首页点击一个活动 Change 卡片
              - Browser 以 `model=change:<name>&mode=diff-only` 状态打开
              - View Selection 保持 Full Model
          - name: 首页提供 Candidate 与活动 Change 快速入口：首页与面板计数一致
            body: |-
              - 一个 Change 含一条 MODIFIED Section，但没有 Element Declaration entry
              - 首页卡片与面板均计为 Sections `~1`，不增加 Elements 计数
              - 该 Section 的宿主仍可在修改节点列表中定位
          - name: 切换 View、Model 或 Mode 后自动适配视口：切换 View 后适配
            body: |-
              - 用户在交互式 Browser 中切换 View Selection
              - 新 projection 应用后视口自动缩放并居中
              - 该 projection 的全部内容完整可见
          - name: 切换 View、Model 或 Mode 后自动适配视口：切换 Model 后适配
            body: |-
              - 用户切换 Model Selection
              - 新 projection 应用后视口自动缩放并居中
              - 该 projection 的全部内容完整可见
          - name: 切换 View、Model 或 Mode 后自动适配视口：切换 Mode 后适配
            body: |-
              - 用户切换 Presentation Mode
              - 新 projection 应用后视口自动缩放并居中
              - 该 projection 的全部内容完整可见
          - name: 切换 View、Model 或 Mode 后自动适配视口：快速入口进入后适配
            body: |-
              - 用户通过首页快速入口卡片以 `view`/`model`/`mode` 状态打开单一 route
              - 首个 projection 应用后视口自动缩放并居中
              - 该 projection 的全部内容完整可见
          - name: 切换 View、Model 或 Mode 后自动适配视口：下钻与就地展开不触发适配
            body: |-
              - 用户下钻 focus 或就地展开后代
              - 视口保持用户当前位置
              - 不自动缩放或居中
          - name: 呈现 Model 目标与差异：Complete 模式
            body: |-
              - 用户使用 `complete`
              - baseline 呈现当前模型，非 baseline Model 呈现其目标模型
              - 不添加 diff overlay
          - name: 呈现 Model 目标与差异：Complete with diff 模式
            body: |-
              - 用户使用 `complete-with-diff`
              - Browser 呈现该 Model 的 target projection
              - 可见节点与边叠加 ADDED、MODIFIED 与 REMOVED 差异标记
              - REMOVED elements 不属于 target projection，不在该模式中呈现
          - name: 呈现 Model 目标与差异：Diff only 模式
            body: |-
              - 用户使用 `diff-only`
              - Browser 仅保留 changed objects、必要 ancestors、Relationship endpoints 与 removed ghosts
              - unchanged context 不计入 diff counts
          - name: 呈现 Model 目标与差异：浏览 Candidate 默认目标态
            body: |-
              - 用户以 `model=candidate` 打开
              - Browser 呈现 Candidate 目标模型，Mode 为默认 `complete`，无差异标记
          - name: 提供可收起的交互式缩略图：在桌面使用缩略图
            body: |-
              - 用户在交互式 Browser 浏览一个较大的 projection
              - minimap 呈现节点与当前视口，用户可平移、缩放或收起 minimap
          - name: 提供可收起的交互式缩略图：窄屏与静态呈现
            body: |-
              - 用户在窄屏打开 Browser
              - minimap 默认隐藏，仍可通过开关展开
              - 静态预览与图片导出不包含 minimap 或开关
          - name: 正文跨 View 阅读证据
            body: |-
              - 当前页面为 `/view/full-model/?view=scenario`，正文含 `[ftape 驱动迁移案例](ftape-linux-timing.md)`，当前所选模型存在目标 Contract，但当前 View 不含该证据 Element。
              - 点击 SHALL 打开 `ftape-linux-timing` 的 Contracts，保持当前 Model、View、Mode、focus 与图形视口；不访问 `/view/full-model/ftape-linux-timing.md`，源 Markdown 保持原样。
          - name: 正文标题定位与失败反馈
            body: |-
              - 目标 Contract 存在且 fragment 对应标题存在时，点击 SHALL 在正文加载后定位到该标题。
              - 目标正文存在而标题缺失时 SHALL 打开正文并提示未找到定位位置。
              - 本地引用目标不存在、无法解析或无 Contract 时 SHALL 在正文附近显示“无法定位引用目标”，保留当前页面，不进入无效 diagram 路由。
          - name: 当前模型内的证据阅读
            body: |-
              - Semantic Model、Candidate 或 Change 中的同一目标 identity 有不同正文，用户正在其中一个 Model Selection 阅读。
              - 点击有效本地引用 SHALL 打开当前所选模型的目标正文并保持该选择；外部网页引用保持正常行为。
      - name: 提供可收起的交互式缩略图
        body: |-
          Web SHALL 在交互式 diagram 中提供可收起的 minimap，展示当前 projection 的节点分布与当前视口，并允许通过 minimap 平移和缩放画布。变化节点 SHALL 使用对应操作颜色，未变化节点 SHALL 使用中性灰色，容器 SHALL 使用透明填充以保留子节点辨识度；缩略图背景 SHALL 跟随明暗主题。

          窄于或等于 48em 的视口 SHALL 默认隐藏 minimap，并提供展开按钮；其他视口默认显示。minimap 与其开关 SHALL NOT 出现在静态预览或 PNG/JPG 导出中。
        acceptanceCases: []
  element:workspace-commands:
    declaration:
      identity: workspace-commands
      kind: capability-specification
      parent: deterministic-operations
      title: Workspace Commands
      definition: Workspace Commands 是 `xirang workspace` 命令组，独立建模以把「当前 checkout 相对本 Change 的状态」这类确定性查询从 Agent 指导收进 CLI。它包含检查当前 checkout 能否作为某次 Review 的审查对象的 `review-check`，以及列出本 Change 改动文件的 `changed-files`。它不写入 Quality、不修改项目或 Git 历史，也不判断审查范围、优化价值或实现是否正确；基线的记录属于 Quality CLI。
    sections:
      - name: Scope and Non-goals
        body: |-
          `xirang workspace` SHALL 提供两个只读命令：`review-check` 判定当前 checkout 能否作为指定 Review 的审查对象并返回待审 commit，`changed-files` 返回本 Change 的改动路径。两者都以 Quality JSON 中记录的本 Change 基线为依据。

          命令不修改工作区、Quality JSON 或 Git 历史，不运行测试，不决定 Review 的对象与范围。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **review-check。** `xirang workspace review-check "<change>" --kind <full-change|incremental> [--early-partial] --project-root "<root>"` SHALL 在启动目录执行以下检查，任一不满足即以委派错误失败并说明原因：

          1. `<change>` 是活动 Change，`--kind` 为 `full-change` 或 `incremental`，`--early-partial` 只与 `incremental` 同用，`--project-root` 为绝对路径。
          2. 启动目录所在 Git checkout 的根目录与 `--project-root` 按规范化路径相同（Windows 上先做路径规范化），且 projectRoot 不是子目录。
          3. 由 projectRoot 与 change 推出的 Change 目录存在，Quality JSON 中有本 Change 的基线，且基线 commit 可解析。
          4. `git status --porcelain --untracked-files=all` 为空；唯一例外是在基线记录的实现 checkout 中，本 Change 的 `.quality.json` 可以有未提交改动。
          5. 检出资格：不带 `--early-partial` 时，当前分支等于基线 `branchName`，checkout 根目录等于基线 `checkoutRoot`；带 `--early-partial` 时，HEAD 为 detached，基线 commit 是 HEAD 的祖先，且 HEAD 是本地分支 `branchName` 最新 commit 的祖先。

          全部通过时 SHALL 返回 `baseCommit` 与 `head`（当前 HEAD commit）。Reviewer 在开始审查与返回意见前各运行一次，两次 `head` 必须相同；意见绑定返回的 `head`，不接受调用方指定的目标 commit。

          **changed-files。** `xirang workspace changed-files "<change>"` SHALL 返回基线 commit 到 HEAD 的已提交改动路径与当前未提交改动路径的并集（仓库相对路径、去重），只返回路径，不返回 diff 内容；Change 缺少基线时失败并提示先记录基线。

          两条命令均支持 `--json`；Git 调用失败按命令错误报告，不伪造结果。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          下列情况 SHALL 按所列结果处理；两个命令均只读。

          | 情况 | 结果 |
          |---|---|
          | 在 worktree 方式的源目录对 full-change 运行 review-check | 根目录与基线 `checkoutRoot` 不同，委派错误 |
          | 实现 checkout 中除 `.quality.json` 外有未提交文件 | 委派错误，列出这些路径 |
          | 提前部分审查的独立检出中 `.quality.json` 有改动 | 委派错误（例外只适用于实现 checkout） |
          | `--early-partial` 但 HEAD 不是 detached，或 HEAD 不在实现分支历史上 | 委派错误 |
          | Change 不存在、已归档或缺少基线 | 命令失败并说明原因 |
          | 非 Git 仓库 | 命令失败，说明本命令需要 Git |
          | 基线 commit 因历史改写不可解析 | 委派错误，不以其他 commit 替代 |
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 验证错误 checkout、脏工作区与提前部分审查的判定，以及改动路径的范围。
        acceptanceCases:
          - name: 实现 checkout 通过
            body: 基线 `branchName` 为 `feat-x`、`checkoutRoot` 为 `/repo/.worktrees/feat-x`；在该 worktree 中只有 `.quality.json` 未提交时运行 `review-check feat-x --kind full-change --project-root /repo/.worktrees/feat-x`：通过，返回基线 commit 与当前 HEAD。
          - name: 错误的 projectRoot
            body: 同一 Change，从 `/repo` 启动但传入 `--project-root /repo/.worktrees/feat-x`：委派错误，不返回 `head`。
          - name: 提前部分审查的独立检出
            body: 实现分支在 C3，主 Agent 在 C1 上以 `git worktree add --detach` 建立检出：`--kind incremental --early-partial` 通过；同一检出不带 `--early-partial` 时因分支不符而失败。
          - name: 改动路径
            body: 基线之后提交了 `src/a.ts` 的修改，工作区另有未提交的 `src/b.ts`：`changed-files` 返回 `src/a.ts` 与 `src/b.ts`，不含基线之前已存在且未改动的文件。
          - name: 转移来的实现计入累计审查
            body: 源目录有用户确认纳入 Change 的 `carried.ts`。在新 worktree 记录分支、根目录和转移提交前的 HEAD，提交 `carried.ts`，再提交 `later.ts`；工作区干净时，`changed-files` 和 Reviewer 以 `review-check` 返回的基线到 HEAD 的 diff 均包含这两个文件。重跑 baseline 不移动起点，只列出 `later.ts` 不合格。
  element:workspace-init-update:
    declaration:
      identity: workspace-init-update
      kind: capability-specification
      parent: project-tooling-configuration
      title: 工作区初始化与更新
      definition: 工作区初始化与更新是 CLI 中初始化和更新息壤工作区的能力。它通过 `xirang setup` 与 `xirang update` 创建或保留 `.xirang` durable workspace、安装固定 Agent workflow 集合、刷新受管 Agent surfaces，并维护配置默认值与退役 workspace 的迁移。
    sections:
      - name: Scope and Non-goals
        body: 工作区初始化与更新 SHALL 建立并维护 durable workspace、项目配置及所选工具的受管工作面，区分首次创建和已有工作区维护。它不从项目证据推断 Candidate 语义，也不将初始化声明为 Project Build 完成。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          setup SHALL 创建或保留 .xirang durable core、changes、references 和项目配置；新配置含 configVersion 基线及字段说明。首次安装不要求项目定义，不创建正式模型；已有模型、配置和用户内容保持，用户明确选择工具后刷新对应工作面。

          setup/update SHALL 交付固定六阶段 skills：propose、explore、apply、archive、build、snack，连同 common、适用内部角色及 references。工具检测和适配以显式元数据与受管 skills 为依据。非交互 setup 使用明确 supported --tools；跨平台操作使用路径 API。

          只有 setup SHALL 创建项目配置。update 只处理已有、可解析且版本合法的 .yaml 或 .yml，优先 .yaml；完整迁移链预检后执行最近 10 次操作支持范围内的迁移，全部成功后原子写回内容和版本。按明确清单补必要结构/说明及清理内容，保护用户值、注释、排版，报告实际修改，重复 update 不重复修改或报告。

          受管工作面按当前模板同步，必要数据写 stdout，具体警告/错误和必要生效引导写 stderr，无必要结果的成功操作保持静默。受管清理按明确名单与所有权依据保留用户内容。对明确支持迁移的非活动 workspace，用户确认后完整移动到 .xirang/history/legacy-<timestamp>/ 并以 manifest 记录原始相对路径，运行时使用当前活动路径。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          无工作区的 update SHALL 失败并指引 setup，不创建部分 workspace。非交互 setup 缺少合法 tools 选择时报告可操作错误。项目配置缺失、损坏或版本不可用时诊断并保留，不恢复或猜测版本；链不全、超窗口或执行失败不保留部分迁移。

          超窗口 SHALL 报告当前、目标及最低起始版本，由用户先用旧 CLI 分段中转。用户拒绝非活动 workspace 迁移时 setup/update 失败，不删除或部分移动该目录。文件权限/写入错误须定位路径；用户文件不因名字相同而成为清理对象。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 首次与已有项目
            body: 新项目 setup 创建配置、changes/references 和所选工作面，不创建正式模型；已有项目再次 setup 保留模型及用户配置，不推断项目 Elements 或 Contracts。
          - name: 非交互与跨平台
            body: 无 prompts 环境显式传 supported --tools 可完成初始化；无效工具值失败。Windows/POSIX 的逻辑目录与生成内容一致。
          - name: 十步迁移边界
            body: 目标 15、保留 5→6 至 14→15 时，版本 5 可成功升至 15；版本 3 保持原样并提示旧 CLI 中转；版本 15 不重复迁移。
          - name: 缺失配置与重复更新
            body: 删除配置后 update 不创建文件；已有配置成功更新后再次 update 无重复清理或无意义成功回执。
          - name: 非活动工作区确认
            body: 支持迁移的 workspace 在用户确认后完整进入 history 且 manifest 记录原路径；用户拒绝时命令失败、原目录完整不变。
  element:workspace-update:
    declaration:
      identity: workspace-update
      kind: capability-specification
      parent: workspace-init-update
      title: Workspace Update
      definition: Workspace Update 是 xirang update 对现有息壤工作区的维护能力。它刷新已配置工具的受管工作面、按版本演进已有项目配置并报告陈旧内容清理，处理固定工作流集合和受管历史；它不创建或修理缺失、损坏的项目配置，也不承担用户语义判断。
    sections:
      - name: Scope and Non-goals
        body: Workspace Update SHALL 维护已有工作区的受管工具工作面和有版本项目配置，保护用户内容并报告实际变化。它不创建缺失工作区或项目配置，不修复损坏配置，不改写根级 AGENTS stub。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          update SHALL 在已有工作区内维护受管工作面、演进合法版本配置，并按确认和所有权边界处理非活动内容。

          #### 工具工作面维护

          update SHALL 要求 .xirang workspace，根据全局工具设置、显式元数据和已生成 skills 识别配置工具，为其刷新 common、固定六阶段及适用角色/references，并刷新静态 `.xirang/hooks.md`。update 不安装、刷新或验证扩展；工作面中的读取指令按框架登记位置固定生成，不取决于扩展的当前状态。精确 skill 集合为 xirang-propose、xirang-explore、xirang-apply-change、xirang-archive-change、xirang-build、xirang-snack，不使用全局 workflow-selection 设置选择子集。

          工作面 SHALL 由共享生成流程按当前模板同步；不属于固定集合的受管技能仅按明确清理名单及所有权依据处理，保留用户 skills。全局 profile、workflows、delivery 输入按明确名单清理保存，stderr 报告实际字段。项目配置的正常迁移与全局字段清理不承担缺失/损坏项目文件恢复。

          工具已有 command 文件但无 skills 时，不据此认定已配置，不刷新或删除那些 command 文件。发现支持的工具目录但无受管 skills 时，报告并引导 setup，不静默安装。

          无精确 invocation 元数据的工具使用中性 skill 文案并标明 skillDirName；Codex 引导使用精确的 $xirang-propose、$xirang-explore、$xirang-apply-change、$xirang-archive-change、$xirang-build、$xirang-snack。必要重启提示说明 skills/workflow files 的生效，不使用 slash-command 语义。成功无必要结果时静默，实际修改、警告和必要生效提示遵循 stderr 通道。

          #### 项目配置迁移

          update SHALL 选择原有 .yaml 优先、.yml 回退的活动文件，只对可解析、具有合法 configVersion 的配置迁移，不新建第二份文件。配置版本独立软件发布，CLI 只保留最近 10 次迁移操作；先完整验证版本、所需链和窗口，再执行所有步骤及最终结果校验。已是目标版本不重复迁移。

          框架生成的 YAML 说明 SHALL 放在对应键上方的独立注释行。迁移受影响键的行尾注释时，保留文字并移为独立注释行；未修改字段保持原布局。不能安全迁移时保留原文件和版本并报告原因。

          迁移 SHALL 按明确字段与受管说明清单补必要结构/说明、删除陈旧内容，不按模式猜用户内容；保留仍适用值、context、hooks、decomposition、自定义文件、注释和排版。默认分解指导迁入子目录后，configVersion 1 → 2 步骤 SHALL 仅当 decomposition 的值恰好等于 `xirang-semantic-refinement.md` 时将其改写为 `.xirang/references/model/decomposition.md`，其他值（如 c4、自定义裸名称或项目根相对路径）及缺失字段保持不变；旧值不作为兼容别名继续生效，而由迁移改写。configVersion 2 → 3 步骤 SHALL 将 `stageRules.<键>` 改写为 `hooks["<键>.before"]`、`rules.<制品>` 改写为 `hooks["<制品>.before"]`、`apply.defaultIsolation` 改写为 `git.isolation`，原文内容不变，旧键不保留为别名；缺少 `extensions` 时补 `[git]`，已有值不改；`git.commitMessage.*` 不迁移，报告其已退役并提示改用 `git.commitGuide`。迁移不修改 Change 数据，进行中 Change 的 `.apply-isolation.json` 不转换。全部成功后内容与版本一次原子写回；报告实际修改，重复执行不重复插入或报告。Windows、macOS、Linux 的定位与迁移语义一致。

          所需早期操作不在窗口时，诊断 SHALL 给出当前版本、目标版本、最低支持起始版本，提示用户先安装合适旧 CLI 中转再用最新版；跨多个窗口可分段继续，不自动安装旧 CLI，不跳过缺失步骤。

          迁移无法安全完成时，update SHALL 保留原配置及版本，报告实际路径、可定位的字段与原因，并采用 config check 的 Agent 修复提示与提示词。CLI 不为同时出现的新旧键自动决定合并、去重或覆盖。

          #### 非活动工作区

          对明确支持迁移的非活动 workspace，setup/update SHALL 在用户确认后完整移动到 .xirang/history/legacy-<timestamp>/，manifest 记录原始相对路径；运行时使用当前活动目录。物理定位使用平台路径 API，不按目录名模式猜测清理对象。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          update SHALL 按以下情况保护原状态并给出具体诊断。

          | 条件 | 结果 |
          |---|---|
          | .xirang 不存在 | 非零退出并指引 setup，不创建部分 workspace |
          | 项目配置缺失、不可读或 YAML 损坏 | 报告并跳过配置修改，不创建或修复；可独立刷新受管工具工作面 |
          | configVersion 缺失、非整数或小于 1 | 不猜测或补 1，原文件不变 |
          | configVersion 高于当前 CLI 目标 | 不降级或删除较新字段，原文件不变，提示支持该版本的新 CLI |
          | 链不完整或超窗口 | 原文件不变，不先执行部分步骤，报告所需版本范围 |
          | 任一步、最终校验或写入失败 | 原内容及原版本保持完整，无半迁移文件 |
          | 文件权限/写入失败 | 错误携带可定位路径 |
          | AI 工具的用户配置文件不存在 | 不创建该用户配置文件，跳过对应更新 |
          | 用户拒绝非活动 workspace 迁移 | setup/update 失败，不删除或部分移动原目录 |
          | 同名但非受管的用户文件 | 不覆盖或清理 |
          | 配置可读但未能迁移，decomposition 仍为 `xirang-semantic-refinement.md`，旧平铺文件已按受管依据清理 | 不保留旧文件或别名；结构工作因指导不可读而停止，config check 报告该引用不可用 |
          | 配置 YAML 解析或转换失败 | 不推断字段，不改写项目配置；旧平铺文件仍按受管所有权规则处理，config check 只报告配置不可读 |

          工作区使用已定义的默认目录布局，不由 update 推测自定义目录名。必要诊断不以工具列表、版本或无变化成功摘要替代。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 缺失工作区或配置
            body: 项目外运行 update 失败并提示 setup，不留下部分目录；工作区存在但项目配置被删除时不重建，可独立刷新受管 skills。
          - name: 工具发现边界
            body: 仅有 command 文件的工具不视为已配置；支持目录存在但无 managed skills 时，提示 setup，未静默安装或删 command 文件。
          - name: 固定工作流与引导
            body: 已配置 Codex 刷新六个精确 skill 名称，必要引导使用 $xirang-apply-change 等名称；未登记用户 skill 原样保留。
          - name: 十次链与超窗口
            body: 目标 15、保留 5→6 至 14→15：版本 5 全部成功后升 15；版本 3 原样并报告当前 3、目标 15、最低 5 及旧 CLI 中转；版本 15 不重复迁移。
          - name: 异常版本与执行失败
            body: 缺少版本、字符串版本、0 或较新版本均不改写；第二步失败、最终校验失败或写入失败时，原内容和原 configVersion 完整不变。
          - name: 迁移失败提供修复提示
            body: 迁移因配置错误无法完成时，用户看到实际文件、失败原因及可直接交给 Agent 的修复提示词；原文件字节和版本不变。
          - name: Yml 内容保护与幂等
            body: 只有 .yml 且有用户 context、hooks、项目方法及注释：在原文件迁移，保留适用内容，不新增 .yaml；再次 update 不重复修改或报告清理。
          - name: 非活动 workspace 确认
            body: 确认后原目录完整迁入 history 并可由 manifest 找到原路径；拒绝时命令失败，原目录未部分移动。
          - name: 损坏配置不迁移
            body: 已有工作区中，项目配置 YAML 解析或转换失败且旧平铺参考具有受管所有权时，update 报告配置不可读、不迁移并保留原始字节；可按原有所有权规则清理旧参考，不保留旧名别名。随后 config check 报告配置不可读，不推断旧引用。
          - name: 默认分解路径迁移
            body: "configVersion 1、decomposition: xirang-semantic-refinement.md 且带注释：执行 1 → 2 步骤后为 configVersion 2、decomposition: .xirang/references/model/decomposition.md，注释与其他字段保留，Windows 上写入同一 POSIX 记法值。configVersion 1、decomposition: c4 时升为 2 且 c4 不变。再次 update 不重复修改或报告。"
          - name: 阶段规则与制品规则迁入 hooks
            body: 'configVersion 2 含 stageRules.explore: ["一次一问"]、rules.design: ["写明回退方案"]、apply.defaultIsolation: worktree 与注释：update 后为 configVersion 3，hooks["explore.before"]、hooks["design.before"] 保留原文，git.isolation 为 worktree，extensions 为 [git]，注释保留；Explore 读取项目的 explore.before，Apply 读取来自 Git 的 apply.before，不包含 Explore 规则。再次 update 不重复修改或报告。'
  relationship-kind:constrains:
    identity: constrains
    body: ""
  relationship-kind:consumes:
    identity: consumes
    body: ""
  relationship-kind:extends:
    identity: extends
    body: "`extends` 从扩展指向其注入知识的阶段：source 在 target 的 hook 点追加知识，可增加流程内容，但不改变 target 的门禁、授权与协议格式。"
  relationship-kind:invokes:
    identity: invokes
    body: ""
  relationship-kind:precedes:
    identity: precedes
    body: ""
  relationship-kind:produces:
    identity: produces
    body: ""
  relationship-kind:responsible-for:
    identity: responsible-for
    body: "`responsible-for` 从 Participant 或工作身份指向其承担职责的 Activity 或 Stage。该关系表示职责关联，不表示 source 独占或独自执行 target，也不转移用户、CLI 或其他 Participants 在该过程中的职责。"
  relationship-kind:supports-presentation:
    identity: supports-presentation
    body: "`supports-presentation` 从 Interaction Surface 指向其支持的 View Presentation，表示该交互界面能够通过目标呈现方法向用户传达 Views。该关系不表示排他归属，也不改变 View 的组成方式、呈现视角或规范性依据。"
  relationship-kind:validates:
    identity: validates
    body: ""
  "relationship:agent\0invokes\0deterministic-operations":
    source: agent
    kind: invokes
    target: deterministic-operations
  "relationship:apply\0consumes\0semantic-delta":
    source: apply
    kind: consumes
    target: semantic-delta
  "relationship:apply\0precedes\0review":
    source: apply
    kind: precedes
    target: review
  "relationship:apply-role\0responsible-for\0apply":
    source: apply-role
    kind: responsible-for
    target: apply
  "relationship:archive-role\0responsible-for\0change-closure":
    source: archive-role
    kind: responsible-for
    target: change-closure
  "relationship:change-closure\0consumes\0semantic-delta":
    source: change-closure
    kind: consumes
    target: semantic-delta
  "relationship:change-closure\0invokes\0deterministic-operations":
    source: change-closure
    kind: invokes
    target: deterministic-operations
  "relationship:change-closure\0produces\0semantic-model":
    source: change-closure
    kind: produces
    target: semantic-model
  "relationship:change-formation\0consumes\0semantic-model":
    source: change-formation
    kind: consumes
    target: semantic-model
  "relationship:change-formation\0precedes\0change-implementation":
    source: change-formation
    kind: precedes
    target: change-implementation
  "relationship:change-formation\0produces\0change":
    source: change-formation
    kind: produces
    target: change
  "relationship:change-implementation\0consumes\0change":
    source: change-implementation
    kind: consumes
    target: change
  "relationship:change-implementation\0precedes\0change-closure":
    source: change-implementation
    kind: precedes
    target: change-closure
  "relationship:change-realization\0consumes\0change":
    source: change-realization
    kind: consumes
    target: change
  "relationship:cli\0supports-presentation\0text-presentation":
    source: cli
    kind: supports-presentation
    target: text-presentation
  "relationship:delivery-validation\0validates\0framework-identity":
    source: delivery-validation
    kind: validates
    target: framework-identity
  "relationship:design-exploration\0consumes\0confirmed-design-record":
    source: design-exploration
    kind: consumes
    target: confirmed-design-record
  "relationship:design-record\0produces\0confirmed-design-record":
    source: design-record
    kind: produces
    target: confirmed-design-record
  "relationship:deterministic-operations\0consumes\0change":
    source: deterministic-operations
    kind: consumes
    target: change
  "relationship:deterministic-operations\0consumes\0confirmed-design-record":
    source: deterministic-operations
    kind: consumes
    target: confirmed-design-record
  "relationship:deterministic-operations\0consumes\0semantic-model":
    source: deterministic-operations
    kind: consumes
    target: semantic-model
  "relationship:deterministic-operations\0produces\0confirmed-design-record":
    source: deterministic-operations
    kind: produces
    target: confirmed-design-record
  "relationship:deterministic-operations\0validates\0semantic-delta":
    source: deterministic-operations
    kind: validates
    target: semantic-delta
  "relationship:deterministic-operations\0validates\0semantic-model":
    source: deterministic-operations
    kind: validates
    target: semantic-model
  "relationship:explore\0invokes\0deterministic-operations":
    source: explore
    kind: invokes
    target: deterministic-operations
  "relationship:explore\0precedes\0propose":
    source: explore
    kind: precedes
    target: propose
  "relationship:explore-role\0responsible-for\0explore":
    source: explore-role
    kind: responsible-for
    target: explore
  "relationship:framework-identity\0constrains\0workspace-init-update":
    source: framework-identity
    kind: constrains
    target: workspace-init-update
  "relationship:git-adapter\0extends\0apply":
    source: git-adapter
    kind: extends
    target: apply
  "relationship:git-adapter\0extends\0change-closure":
    source: git-adapter
    kind: extends
    target: change-closure
  "relationship:metamodel\0constrains\0hierarchical-elements":
    source: metamodel
    kind: constrains
    target: hierarchical-elements
  "relationship:metamodel\0constrains\0relationships":
    source: metamodel
    kind: constrains
    target: relationships
  "relationship:neovim\0consumes\0cli":
    source: neovim
    kind: consumes
    target: cli
  "relationship:neovim\0supports-presentation\0text-presentation":
    source: neovim
    kind: supports-presentation
    target: text-presentation
  "relationship:optimization\0consumes\0change":
    source: optimization
    kind: consumes
    target: change
  "relationship:optimizer\0responsible-for\0optimization":
    source: optimizer
    kind: responsible-for
    target: optimization
  "relationship:post-propose-validation\0invokes\0deterministic-operations":
    source: post-propose-validation
    kind: invokes
    target: deterministic-operations
  "relationship:project-build-role\0responsible-for\0semantic-model-build":
    source: project-build-role
    kind: responsible-for
    target: semantic-model-build
  "relationship:propose\0consumes\0confirmed-design-record":
    source: propose
    kind: consumes
    target: confirmed-design-record
  "relationship:propose\0invokes\0deterministic-operations":
    source: propose
    kind: invokes
    target: deterministic-operations
  "relationship:propose\0precedes\0apply":
    source: propose
    kind: precedes
    target: apply
  "relationship:propose-role\0responsible-for\0propose":
    source: propose-role
    kind: responsible-for
    target: propose
  "relationship:quality\0validates\0change-implementation":
    source: quality
    kind: validates
    target: change-implementation
  "relationship:review\0consumes\0change":
    source: review
    kind: consumes
    target: change
  "relationship:review\0precedes\0optimization":
    source: review
    kind: precedes
    target: optimization
  "relationship:review\0validates\0change-implementation":
    source: review
    kind: validates
    target: change-implementation
  "relationship:reviewer\0responsible-for\0review":
    source: reviewer
    kind: responsible-for
    target: review
  "relationship:semantic-delta\0constrains\0apply":
    source: semantic-delta
    kind: constrains
    target: apply
  "relationship:semantic-model-build\0consumes\0confirmed-design-record":
    source: semantic-model-build
    kind: consumes
    target: confirmed-design-record
  "relationship:semantic-model-build\0invokes\0design-record":
    source: semantic-model-build
    kind: invokes
    target: design-record
  "relationship:semantic-model-build\0produces\0semantic-model":
    source: semantic-model-build
    kind: produces
    target: semantic-model
  "relationship:snack\0invokes\0deterministic-operations":
    source: snack
    kind: invokes
    target: deterministic-operations
  "relationship:snack\0precedes\0quality":
    source: snack
    kind: precedes
    target: quality
  "relationship:snack-role\0responsible-for\0snack":
    source: snack-role
    kind: responsible-for
    target: snack
  "relationship:user\0constrains\0agent":
    source: user
    kind: constrains
    target: agent
  "relationship:validation-commands\0consumes\0confirmed-design-record":
    source: validation-commands
    kind: consumes
    target: confirmed-design-record
  "relationship:web\0supports-presentation\0visual-presentation":
    source: web
    kind: supports-presentation
    target: visual-presentation
-->
