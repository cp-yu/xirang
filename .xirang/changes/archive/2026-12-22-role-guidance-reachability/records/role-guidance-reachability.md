---
entity: decision-record
change: role-guidance-reachability
semanticModelFingerprint: ae88b2d173dbd3b947f0183e05382d8dbac1e899534f905d1546bef174e64ada
---
schemaVersion: 4
context: change
relatedIdentities:
  - agent-workbench-projection
  - reviewer-protocol
  - assignment-commands
entries:
  - identity: review-evidence-as-role-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认：把 Reviewer 定位审查证据的问题作为「从各角色的实际入口验证 Agent 工作台的指导是否可达」的实际案例一并处理，不为此单独做 CLI 功能。讨论从路线图和项目事实出发。用户明确说明，其他 LLM 写入 delegation-handoff-hardening.md 的设计未经其确认，不能作为本次已确认的要求。
      原始案例：「同一批 8 份文件以相对路径交接时全部被误报缺失，改用绝对路径即可读取。让 Reviewer 从委派上下文直接取得按 Change 所在 Exchange 解析的路径，保留原始登记。在关联 worktree 中核对两种登记指向同一文件；文件不可读时指出实际路径和系统错误。」这是路线图原文，其中的解决方案不视为本次已确认的设计。
      归类依据：登记方按原始项目根下该 Change 的 Exchange 登记相对路径，首轮 Reviewer 却只查了数字委派目录。数字编号关联委派和意见，未规定证据应放在编号目录中。路径基准已写在委派方指导中，Reviewer 的实际入口没有交代。第二次委派同时提供绝对登记和明确目录，不能只归功于绝对路径。
  - identity: workbench-wide-scope
    nature: normative
    decision: accepted
    content: |
      用户选择 B：本次核查覆盖整个 Agent 工作台，包括 common、六个阶段 skill（Explore、Propose、Apply、Archive、Build、Snack）和三个 Subagent（Reviewer、Optimizer、Experimenter）。从各自的实际入口按职责核对能否获得履责需要的项目特有知识，不能只看文件存在或所有入口的引用并集。不预设每个入口都要改。
      Agent 推导，提出时用户未反对：复用现有逐入口检查，适合自动验证的依赖再补充，不另建常驻维护机制，不把说明性措辞写入断言。现有检查已经覆盖部分按角色登记的依赖；知识是否齐备还需要按工作情境判断。
  - identity: workbench-knowledge-direction
    nature: normative
    decision: accepted
    content: |
      用户确认以方向 B「系统核查 Agent 工作台的知识供给」为主体。按执行者的职责和具体工作情境，核对需要作出的判断和操作、所需的息壤特有知识，以及从实际入口取得这些知识的时机和途径。考察完整性、可达性、准确性、适时性和经济性。修正有依据的缺口，保留有价值的回归保护，不限于路线图已列出的案例。
      是否值得建立额外的持续保障机制，应依据本次核查的发现判断，不预设要建设该机制。区分框架造成的信息缺口与信息充分时的执行失误，不以保证 Agent 永不犯错为目标。
  - identity: knowledge-supply-boundary
    nature: normative
    decision: accepted
    content: |
      用户确认的供给边界：框架应保证执行者在需要作出判断或采取行动时，能够获得必要的息壤特有知识。对于可以通过已有工具低成本、可靠地自行获取的信息，不必重复提供；对于缺失后容易导致错误判断、越权操作、数据损失或反复返工的信息，应主动提供或明确获取入口。
      息壤特有的规则和约束由框架负责提供。技术栈、业务规则、项目约束与用户配置等目标项目特有知识，由框架提供获取途径，执行者按需读取。通用专业知识和具体执行方法原则上由执行者自行掌握和运用。
      判断时区分后果：找错证据位置可能让 Reviewer 在没有其他提示的情况下得出错误结论；Record 文件名缺少 .md 时 CLI 会拒绝，能否低成本纠正与是否频繁返工需要分别判断；不常用的命令参数可以按需查 --help。不能仅凭 CLI 可查就认定已充分提供，也不要求在提示词中穷举规则。
  - identity: fix-at-responsible-source
    nature: normative
    decision: accepted
    content: |
      用户对知识供给问题的解决范围选择「B 同时C。」按问题成因选择最合适的修正位置，不限于 Agent 工作台：可以修正 CLI 帮助、执行结果和诊断，根因在底层机制设计时也允许重新设计机制。以履责所需知识的供给为目标，不扩展无关功能或重构无关机制。该范围决定不等于批准了某项具体改法，也不预设为 Reviewer 证据定位单独增加 CLI 功能。
      Agent 推导，提出时用户未反对：同一知识只维护一份，按使用情境在需要时提供。执行者从 skill 或 Subagent 入口取得职责、权限、判断原则和获取其他知识的时机，专项知识按需从 reference 取得。命令用法、当前事实与失败恢复分别由 CLI 帮助、执行结果和诊断承担；项目配置与 hook 提供项目要求与扩展知识，Semantic Model 表达项目规范。确定性工作优先由 CLI 承担，依赖意图、情境与专业经验的判断留给执行者。以最小充分供给为准，不为能可靠取得的知识增加重复内容。
  - identity: review-evidence-path-convention
    nature: normative
    decision: accepted
    content: |
      用户认可审查证据交接时每份证据只给一个路径，路径使用绝对路径或相对于项目根的路径，不再引入额外的相对基准。原话：「所以要么是绝对路径，要么是相对项目根路径，不要新增额外的相对方案？       我觉得这样是ok。」
      这里讨论的是 Review 证据的交接，不能据此推定所有命令的路径规则都要改。Reviewer 的实际检出可能与保存证据的原始项目根不同，不能让它靠猜测编号目录的层级定位文件。
  - identity: review-evidence-registration-base
    nature: normative
    decision: accepted
    content: |
      用户确认取消新 Review 委派证据登记中以 Change 的 Exchange 为基准的简写。新登记接受绝对路径，或相对于 --project-root 指定的原始项目根的路径。证据仍须位于所属 Change 的 Exchange 内。例如 /repo/.xirang/exchange/demo/apply/a.log 可登记为该绝对路径或 .xirang/exchange/demo/apply/a.log；不再把 apply/a.log 当作相对于该 Change 的 Exchange 的登记，也不按实施检出、当前目录或数字委派目录猜测。已有历史登记不删除、不改写。
      按已讨论的交接方式，quality assign 与 quality open 对本次 Review 的每份已登记证据只返回一个可直接使用的绝对 path；保存的原始登记与供读取的返回结果相区分。数字编号机制不变。修正在现有委派流程内完成，不增加单独定位证据的命令。
      用户明确裁决：「旧exchange不做兼容处理。」撤回已有委派按原语义读取的约定，不为旧 Exchange 保留相对路径解析或迁移逻辑。
  - identity: review-evidence-missing-after-assign
    nature: normative
    decision: accepted
    content: |
      更正后用户选择 A（保留现状）。此前 Agent 误称 quality open 不复查证据，用户据此选过 C；实际上 quality assign、quality open 与 quality import 都经 verify 调用 checkReview，核对每份证据仍是该 Change 的 Exchange 内的文件且证据提交可解析（src/core/quality/assignments.ts:123-134、176）。
      保留这一复查，不改动：证据在创建委派后被移走时，打开与导入均报 EVIDENCE_INVALID。不增加返回字段或新诊断，Reviewer 提示词不为此增加专门指导。用户原有判断「reviewer 这个情况算是特殊情况，我觉得不应该是框架处理的内容」仍成立：不新增处理，也不移除现有保护。
      解析基准改为原始项目根后，旧 Exchange 中相对于 Change 的 Exchange 登记的委派在打开时同样报 EVIDENCE_INVALID，不会静默指向错误路径，符合不做兼容的决定。
  - identity: review-evidence-result-shape
    nature: normative
    decision: accepted
    content: |
      用户确认机制 1：创建委派时证据路径以 --project-root 为基准解析，证据仍须是该 Change 的 Exchange 内的文件。context.json 保存原始登记，不改写。quality assign 与 quality open 结果中的 assignment.evidence[].path 改为解析后的绝对路径，其余字段不变，不另增顶层证据字段，每份证据只出现一个路径。Reviewer 从命令结果读取委派，不读取 context.json。
  - identity: evidence-invalid-diagnostic-unchanged
    nature: normative
    decision: accepted
    content: |
      用户确认 EVIDENCE_INVALID 的现有诊断文本无需修改：「原先的内容没有问题的，我觉得不用修改。」现有文本已给出登记值和该 Change 的 Exchange 目录，委派方可低成本纠正。
  - identity: workbench-audit-scope
    nature: normative
    decision: accepted
    content: |
      用户确认全局核查后的纳入范围：本次 Change 纳入四项。
      A1：Reviewer 入口未说明委派中 assignment.evidence（已登记的仓库外证据）与 assignment.gaps（已知缺口）。
      A2：Reviewer 入口要求对照已记录意见，但未说明其来源；整体评价可用 open 结果的 related，其余需 quality status --history。
      B3：Explore 入口「即使单次短检查也委派」与 experiments/routing.md 只委派需反复尝试或大输出的实验相互矛盾。
      B4：Explore 读取活动 Change 时只要求读 Plan 与 Delta，未指向 model/expected.md 取得目标语义。
      暂不纳入：Propose 适用 Record 的判据、Experimenter 执行位置对基线与 changed-files 的影响，均为疑似，待有实际出错案例再处理。其余核查发现经复核不成立或属低成本可自取。
      用户随后撤回 A1：「感觉修改相对路径根之后就差不多了。」Reviewer 从 quality open 的结果读取委派，assignment 中的 evidence 与 gaps 已随结果给出，证据路径改为绝对路径后无需在入口另行说明。
      用户确认撤回 B3：Explore 入口「even when a single short check will suffice」系有意规定（提交 e45b1aa33，源于 Review 的 CRITICAL 发现），与 explore-brainstorming Contract 一致；experiments/routing.md 是 Explore、Propose、Apply 共用的一般分流，Explore 对决定设计的可行性实验另有更严格的委派要求，二者不矛盾，不做修改。
      B4 按用户裁决改为只修正术语：「这里不改，实际上change plan 就包含了你说的内容。这里更多的需要做的是术语和 是否暴露了expected的问题。」Explore 不引入 expected；guidance/skills/explore.md 中「Read the active Change’s Plan and Delta completely.」改为「Read the Change Plan and Semantic Delta of the active Change completely.」，以符合术语表首次出现写全称的规定，行为不变。
  - identity: reviewer-role-check-removed
    nature: normative
    decision: accepted
    content: |
      用户确认删除 Reviewer 入口的角色检查：guidance/agents/reviewer.md 中 quality open 一句改为「Obtain your Review Context with `xirang quality open "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` and work in the checkout it names. Use `assignment` for the scope, `commit` for the reviewed revision and `paths.delivery` for the opinion.」删除「check that `role` is `review` …」和「Report a role mismatch to the Agent and stop.」
      理由：误交的 OPT 委派只会让 Reviewer 产出一份审查意见，导入时 CLI 按 OPT 交付格式解析会拒绝，不损坏记录；保留工作位置这一必要信息。Optimizer 入口的角色检查保留，因为 Optimizer 会修改并提交实现，误领 Review 委派会在导入拒绝前改动实现。
  - identity: review-history-source
    nature: normative
    decision: accepted
    content: |
      用户选择 A：Reviewer 从 `xirang quality status "<change>" --history` 读取正式历史意见；整体评价按 assignment.references 中的委派编号在该历史中定位所引用的意见。quality assign 与 quality open 对 Review 委派不再返回 related；CLI 对 references 的存在性校验及整体评价须引用分组评价的规则不变。OPT 委派的 related 保留，它是 Optimizer 只读取既有 OPT 交付、不接触 Review 意见的隔离机制。
      同步范围：assignment-result 的返回结构、docs/cli.md 的字段说明、Semantic Model 中 Review 委派上下文关于相关意见的描述（assignment-commands、reviewer-protocol）。早期局部审查在 detached 检出中读到的是受审提交时的历史，这符合其只对照受审提交之前意见的需要。
  - identity: reviewer-history-wording
    nature: normative
    decision: accepted
    content: |
      用户确认 Reviewer 入口的措辞（guidance/agents/reviewer.md）：对照已记录意见一句改为「After independently assessing the current commit, read the formal opinion history with `xirang quality status "<change>" --history` in your checkout and compare the relevant recorded opinions and their commits.」；整体评价一句把「referenced in your Review Context」改为「listed in `assignment.references`」。Reviewer 入口及其引用的 reference 均不可达 quality/cli.md，且该文件只给命令格式，不说明何时读取历史，因此需要在入口给出这条指令。
  - identity: no-continuous-audit-mechanism
    nature: normative
    decision: accepted
    content: |
      Agent 推导，在 Design Summary 中提出、用户未反对并要求进入 Propose：不另建持续核查知识供给的机制。本次确认的缺口均为局部问题，由现有的逐入口检查与回归测试保护。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects:
  element-kind:capability:
    identity: capability
    contract: required
    body: |-
      `capability` 标识具有明确职责边界、处理机制和可观察结果的能力。每个实例在自身层级用 Contract 完整表达这些承诺，包括适用的边界条件与异常行为，按值得独立维护的机制组织内容。

      父能力在自身抽象层级可独立判断，子能力进一步精化。层级由语义精化关系决定，不按实现文件或固定深度划分。概念定义、Agent role 和规范指导不因具有 Contract 而成为能力。
  element-kind:element:
    identity: element
    contract: optional
    body: "`element` 标识 Semantic Model 中承载规范性语义的普通 Element。层级位置与细化关系由 parent/children 决定，不因 Element Kind 受限；任何 Element 都可以在任意抽象层级出现。"
  element:agent-workbench-projection:
    declaration:
      identity: agent-workbench-projection
      kind: capability
      parent: project-tooling-configuration
      title: Agent 工作台投影与同步
      definition: Agent 工作台投影与同步是息壤按所选 Agent 工具的能力生成和维护工作指导的能力。Agent 工作台包括公共与阶段 skill、Subagent 制品和共享 reference。该能力负责统一登记、工具适配、确定性生成、受管同步与一致性验证；具体角色执行和用户意图判断由相应参与者承担。
    sections:
      - name: Scope and Non-goals
        body: Agent 工作台投影与同步 SHALL 按 tools 能力交付公共/阶段 skills、Subagent 制品和共享 references，并承担跨制品的登记、确定性生成、受管同步及一致性验证。用户负责需要其裁决的设计决定。Agent 负责整体推进，Agent 与 Subagent 按各自职责和授权执行具体工作；工作台只提供指导，不代替参与者判断或执行。
      - name: Business Logic
        body: |-
          Agent 工作台 SHALL 从统一登记按工具能力生成各类指导，并在同步中保持内容一致性、用户边界及文件长度约束。

          #### 统一登记与交付

          setup/update SHALL 使用同一清单和共享生成流程交付 common、六个阶段 skills、适用 Subagent 制品及 references。阶段 ID 与 skill 名称/目录对应为 propose→xirang-propose、explore→xirang-explore、apply→xirang-apply-change、archive→xirang-archive-change、build→xirang-build、snack→xirang-snack，每个阶段登记一次。common 是公共入口，Reviewer/Optimizer/Experimenter 是 Subagent，不形成额外阶段；成员不由 profile 选子集，不另生成与其并列的命令入口。

          完整批次 SHALL 按项目从公共、阶段及适用角色的登记取得所需 references，写入前统一校验名称、来源和工具中立性，一次同步实际内容。无工具只交付公共集合。各工具按显式元数据使用其调用语法与角色格式。工具阶段只处理自身 skills、适用角色和受管清理。产物只落在项目登记位置，不向外部工具主目录发布。各入口应能独立取得依赖，完整的 Agent 工作台不交付孤立的共享指导。单工具独立同步或局部工作流须自行保证其所需引用齐备，不依赖其他工具先安装。每次调用重新核对当前来源和目标，不沿用上次成功状态。

          受管新增、覆盖、替换和删除 SHALL 按显式登记名称及受管依据定位，保留用户文件，不按前缀、glob 或名称模式猜所有权。工具能力、安装路径和格式由显式元数据提供；跨平台通过路径 API 定位逻辑等价的文件。

          工具特有改写 SHALL 在共享管线按制品类型、适用条件、阶段和优先级确定性执行。支持 skills 的工具直接生成 skills，skill 变换不调用 command adapter；生成入口不独立实现隐式改写。

          #### 内容分工与一致性

          common SHALL 由公共基础与 Agent 部分组成：公共基础提供 Philosophy、统一语义依据、identity 基本约束、改进与实施目标的区分、流程裁量边界、加载复用、大输出处理、配置使用核心、context 查询；Agent 部分提供阶段选择、当前阶段的行动与反馈边界、用户权限与回合推进（决策分级、授权原则、阶段计划确认、已有工作的复用、修订或重做、委派接续、推进与停止）、写制品前的配置规则入口及配置修改入口。Agent 读取完整 common；Reviewer、Optimizer 制品在生成时内联公共基础，不加载 common。用户可从 common 选择阶段，也可直接进入阶段并补齐 common；保留已选阶段，不循环加载。阶段 skills 承担各自入口和推进，Subagent 制品承担完整角色定义，references 承担完整专项指导。

          内置 references SHALL 唯一交付于项目根 `.xirang/references/<组>/<名>.md`，各工具目录不复制内容。为所选工具生成的 Agent 工作台使 Apply 与适用的 Reviewer 制品按工作条件指向同一项目根的诊断和代码退役 reference；Propose、Apply、Reviewer 与 Optimizer 可从各自的使用处取得统一的期望模型读取指导。受管交付不表示在阶段或角色入口预读。语义写作、默认分解方法、方法编写、实施与证据评价的共享指导（含测试质量和代码设计）、制品写作配置规则、配置修改、实验路由、Decision Record 机制和 Quality 指导各有唯一来源。动态数据分别通过 config project、status、quality status 查询；Agent 工作台按决策点通过 `config project --read` 取得普通修正复审与优化后复审指导；同一字段的默认文件虽由公共清单交付，不在 common 预读。静态复用不取消模型、Record、配置、Git 或 Quality 的适用状态检查。

          同一执行者在同一项目中可复用仍然有效且可用的指导。更换执行者、上下文丢失或指导变化时，重新取得所需内容，不无条件预加载全部指导。配置修改 reference 为 `.xirang/references/configuration/edit.md`，common 在用户修改请求时引导加载。更新保留项目方法、用户文件及显式 decomposition、correctionReview 与 optimizationReview 值。

          同一规范内容的工具投影 SHALL 行为等价，源模板与生成面同步。验证检查工作流登记、目录、导出、入口、公共依赖、读取路由、停止条件、权限和交接；普通散文或标题顺序不替代行为依据。

          #### 文件长度

          生成的每个 workflow SKILL.md SHALL 不超过 20,000 个字符，每个 reference 不超过 12,500 个字符。字符按 Unicode 码点计数，逐文件计算、覆盖所有已定义工具变体。超限诊断按文件与变体报告实际字符数、限值和超出量，按字符数降序；同文件同长度变体合并，不同长度分别列出。拆分/精简保持协议及可达入口，长度通过不证明行为改善。

          公共、阶段和 Subagent 制品 SHALL 从 hook 表交付各点的读取指令：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，阶段只读取本阶段的点，Reviewer、Optimizer、Experimenter 制品只读取自身角色点，不把内容复制进 Agent 工作台或模型。受管生成继续按显式名称登记替换，在 Windows、macOS、Linux 上保持相同语义。

          公共入口 SHALL 使使用 CLI 的 Agent 能按需取得同一份命令使用指导。日常操作采用可直接阅读的调用，显式保留决定信息范围的选项；需要程序消费时可选 JSON。安装与更新按相同登记交付。
      - name: Edge Cases and Exception Handling
        body: |-
          生成与同步 SHALL 对工具配置和能力定义不匹配给出可操作错误。不支持 Subagent 制品的工具不生成该类型，但仍交付支持的 skills/references，Project Build 不因缺少 Subagent 制品受阻。未登记或缺少受管依据的用户文件不得删除或覆盖；同名不构成所有权。不可用或失效指导不能凭已加载的历史记录替代，应重新取得所需内容。超限文件须明确报告，不能以目录总字符数掩盖单文件问题。

          登记冲突 SHALL 在写入前指出来源。共享目录不得经链接写入；共享交付受阻时不发布依赖它的 Agent 工作台。批次允许保留已成功的写入，工具级失败分别报告；所需替代内容未就绪时保留仍有用的旧指导。重跑以实际状态补齐。
      - name: Key Examples
        body: |-
          #### 统一 Agent 工作台的固定成员

          对同一工具配置执行 setup/update，得到 common 和六个精确 skill 名称，包括 xirang-apply-change、xirang-archive-change；支持 Subagent 制品的工具另有三个角色，入口均可解析。

          #### 工具变换与用户文件

          同输入及工具定义生成同内容；匹配变换不影响其他工具。目录中同名非受管用户文件保持原样，自定义 decomposition 值不变。

          #### Reference 唯一与按需加载

          普通读取配置直接使用 common；用户要求修改时加载项目根 edit reference。各工具均定位同一个可读 reference，不产生目录内副本。

          #### 独立文件限值

          skill 为 20,000 个字符，reference 为一行 12,500 个字符时均通过；在该 reference 末尾再加一个字符，只报告 reference 超限 1 个字符，不把两文件相加。

          #### 变体分组

          Explore 的 default/claude/codex 均为 20,341 个字符时合并报告，超限 341 个字符；Propose 的 claude/codex 为 20,404、default 为 20,380 个字符时分别报告超限 404 与 380 个字符。

          #### 不支持 Subagent 制品的工具

          工具只支持 skills：仍交付公共和阶段指导，Build 可通过 Candidate 编写、校验、确认与提升推进。

          #### 跨平台 hook 读取指令

          Windows 与 POSIX 的工具目录分隔符不同，但六个阶段的 `.before` 均有内容时，生成的六个阶段入口各自读取本阶段的点；Agent 工作台按平台路径 API 定位，用户自定义未登记文件不受修改。

          #### 公共基础内联到 Reviewer 与 Optimizer 制品

          对支持 Subagent 制品的工具执行 setup/update：xirang-reviewer 与 xirang-optimizer 制品包含与 common 公共基础相同的规则内容，不含加载 xirang-common 的指令，也不含阶段路由或用户权限与回合推进；修改公共基础源后 update，common 与两个角色制品同步变化。Experimenter 制品不含公共基础。

          #### 读取命令构成可达入口

          修正指导能通过 `--read correctionReview` 取得默认文件。若优化步骤误用同一字段，虽然两份文件都已安装，优化后复审指导仍不可达，验证须报告缺口。项目单独指定两份其他文件后执行 update，路径与文件保留，各入口读到自己的内容。

          #### 刷新同一 Agent 工作台

          用户选择的工具上已有受管的 Apply、Reviewer 和 Optimizer。刷新后从实施、处置和优化分别能取得相应指导，角色交付格式与 CLI 一致，现行 Agent 工作台不依赖受管旧指导。用户设置的角色模型、同目录未登记的参考文件不变。

          #### 全工具与独立交付

          Windows 与 POSIX 上对全部支持工具依次安装、普通更新、强制更新。每次共享规划、登记校验与内容同步各一次，不随刷新工具数增长。项目内实际入口与各工具登记完全一致，无已退役入口；外部空 `CODEX_HOME` 仍为空。每个 skill 和适用角色分别可取得其依赖，完整集合无孤立指导，工具内无副本。

          在各自的空项目单独安装 Claude、Pi、Codex、OpenCode 或仅支持 skills 的 Cursor，分别得到 `/`、`/skill:`、`$`、中性和中性调用方式，前四者角色分别为 Markdown、Markdown、TOML、Markdown，最后一种不产生角色；每次都能独立取得所需指导。
      - name: 指导源文件与组装
        body: |-
          息壤交付的静态指导正文 SHALL 以随安装包发布的 Markdown + YAML frontmatter 源文件维护，代码只负责读取与组装，不内嵌正文。源文件位于安装包 `guidance/` 下：`skills/<skill>.md` 对应 common 与各阶段 SKILL.md，`agents/<agent>.md` 对应 Subagent 制品，`references/<组>/<名>.md` 一一对应交付的 `.xirang/references/<组>/<名>.md`（含 `artifacts/` 下各制品写作指导），`fragments.md` 集中多处复用的短片段并按名称区分。一份交付文件对应一份源文件；只用一次的内容直接写入使用它的源文件；frontmatter 承载名称、描述等结构化信息。

          正文 SHALL 以单独成行的命名占位（如 `{{model-context-entry}}`）引入共享片段或程序生成内容，名称经代码中的显式清单解析为 `fragments.md` 中的片段或生成函数；不使用 HTML 注释或路径 include 表示引用。必须与代码保持一致的内容（如 Quality 命令及委派输入、各角色交付形状、阶段表）SHALL 由程序生成，不另建源文件。common 公共基础作为 `fragments.md` 中的共享片段维护，由 common 源与 Reviewer、Optimizer 源以占位引入，同一内容只维护一份。Reviewer、Optimizer 和 Experimenter 通过同一个 `delegated-responsibility` 片段取得委派职责：即使上下文中没有项目术语表，每个角色也能从自己的入口辨认自己是接受委派的 Subagent，Agent 是委派方。角色行动与反馈遵循 [Subagents](element:subagents) 的职责边界。Agent 的阶段职责在 common 的 Stage entry 处交付。跨角色共用的较长规则（如编码共享规则）交付为 reference，由片段给出一行读取触发，而不是把正文内联进多个制品。源文件 SHALL 以 Node.js path API 相对安装包根定位，在 Windows、macOS、Linux 上一致。

          - 源文件引用清单中不存在的占位名：生成失败，报告源文件与占位名，不交付含未解析占位的内容。
          - 清单中某条目未被任何源文件使用：一致性验证报告该条目。
          - 交付正文引用的 `.xirang/references/` 路径不在交付集合中，或完整的 Agent 工作台的某份交付 reference 未被任何 skill、Subagent 制品或 reference 引用：一致性验证报告该路径或 reference。对通过 `config project --read` 取得的默认指导，按实际字段和其登记路径核实引用；文件存在或登记在交付清单内本身不能证明入口可达。
          - 源文件缺失或不可读：报告该源文件路径，不以空内容代替。
          - `fragments.md` 中只有显式清单登记的片段名构成片段分隔；片段正文中的其他标题（包括形如片段名的小写二级标题）原样属于该片段，不截断片段。登记的片段缺失或同名片段重复时生成失败并报告片段名。

          - **片段内部标题不截断内容**
            - 公共基础片段内有一个未登记为片段名的二级标题 `## reuse`，其后还有大输出、context 查询与 Hook 作用域规则
            - common、Reviewer 与 Optimizer 制品都完整包含该标题及其后的全部规则
  element:assignment-commands:
    declaration:
      identity: assignment-commands
      kind: capability
      parent: deterministic-operations
      title: Assignment Commands
      definition: Assignment Commands 是以 Change 实施基线和实际 Git 检出为依据的委派与改动查询能力。它在 Exchange 建立和复核 Review 与 OPT 委派，为 Subagent 指明工作位置，并提供改动路径导航。命令位于 `quality` 命令组；基线记录、意见导入与 Quality 状态查询由 [Quality CLI](element:quality-cli-gate) 承担。
    sections:
      - name: Scope and Non-goals
        body: Assignment Commands SHALL 以活动 Change 的实施基线提供 `quality assign`、`quality open` 和 `quality changed-files`。创建委派只写本地 Exchange，打开与查询保持只读。审查充分性、工作授权和流程选择由 Agent 判断。
      - name: Business Logic
        body: |-
          **位置与标识**

          Agent 在实际受审或优化检出运行 `xirang quality assign <change> review --project-root <root>` 或 `xirang quality assign <change> opt --project-root <root>`，以标准输入提供一个 JSON 对象。`<root>` 是定位共享 Exchange 的原始项目绝对根。CLI SHALL 从当前 Git 状态取得实际 checkout、分支和 HEAD，核实它与原始工作区、该 Change 的基线及实施检出同属一个项目。路径按平台解析为实际目录，禁止用子目录冒充根。

          普通 Review、复审和 OPT 使用基线所指实施根和分支。仅提前局部 Review 使用同仓库、独立且干净的 detached 检出，HEAD 须由基线派生，可尚未合入。创建委派、首次启动和通常复核时，HEAD 须与本次工作起点相符，检出须干净，只有实施检出允许本 Change 的 `.quality.json` 尚未提交。中断的 OPT 另按接续规则复核。

          **Review 输入**

          委派声明 `full`、`early-partial` 或 `follow-up`，以及适用的改进目标或实施目标、复审对象、是否负责整体评价、应参考的评价、仓库外证据与已知证据缺口。`full` 的 `change` 覆盖改进与整体，`group` 的 `goals` 为一个或多个 Proposal 改进目标名称，`overall` 独立评价分组后的整体效果。CLI 只检查各名称为非空文本，由 Reviewer 对照提案定位。`early-partial` 的 `goals` 指定非空的实施目标编号选集，CLI 须核实每项目标在受审提交中存在且为 `[x]`，否则拒绝委派。`follow-up` 指明要复核的修正或优化改动及相应依据。

          CLI SHALL 以受审提交中的 Change 为准，检查整个任务文件的结构、引用、父子状态与跳过理由，核对早审所选实施目标存在。合法待办可以保留。缺文件、仅含修正或任务结构非法时拒绝委派。显式无目标不妨碍按改进名分组或整体评价。跳过项的历史引用仅核对格式，不作为当前目标的依据。已知缺口与证据分开登记。仓库外证据引用包含该 Change 的 Exchange 中的文件路径、取得时的提交和简短说明，CLI 校验文件存在和提交可解析，可信度与适用范围由 Reviewer 判断。被引用评价须可对应到本 Change 的实际委派，按各自受审提交定位，可以早于本次委派所审的提交。

          **OPT 输入**

          委派指明是否只读，可提供范围和约束。范围缺省为完整 Change。CLI 以实施检出的当前 HEAD 为优化起点。Subagent 可取得相关的既有优化交付，独立取得优化依据。Opt Context 的 `related` 只包含既有 OPT 交付，不包含 Review 评价。

          **发布与复核**

          CLI 按 Exchange 的统一编号分配规则发布上下文，返回 `assignmentId` 和委派位置。创建、打开与接续三种调用 SHALL 返回同一结构 `{operation, assignmentId, role, assignment, commit, paths: {context, delivery}, checks, related}`：`operation` 为 `created`（本次新建了该编号）、`opened` 或 `resumed`，使创建的副作用在结果中可见；`checks` 给出 head、checkout、baseline 与 identity 的核对结果，接续时检出含未提交工作则为 `dirty-allowed` 并列出路径；不重复 Context 中已有的绝对路径。Subagent 以原始项目根、Change 名和编号运行 `xirang quality open <change> --project-root <root> --assignment <id>` 打开委派；委派类型由委派本身决定。CLI SHALL 从所指实际检出复核标识、角色、基线、提交和适用范围；提前局部 Review 还核对 detached Review Change 与实施 Change 的 identity 和 Context 一致。实施 HEAD 可以前进，但标识必须相同。标识缺失或冲突时不得发布或读取可用委派。返回此次委派的工作位置、实施基线、目标提交、角色与模式、范围、相关资料和交付位置。打开委派不要求 Subagent 先知道实际检出。受审内容与委派目标取自同一提交。

          **接续 OPT 原委派**

          Agent 明示恢复时，Subagent 使用 `xirang quality open <change> --project-root <root> --assignment <id> --resume`。该选项只用于打开尚未交付的 OPT 原委派。CLI SHALL 复核原始项目、Change、实施基线、实际检出根和分支、角色与授权。改进委派允许 HEAD 为原优化起点或其后代，允许存在未提交工作。返回原上下文，并分开给出当前 HEAD 和未提交路径，覆盖暂存、未暂存及未跟踪的改动。只读委派仍要求原起点和通常的洁净状态。

          恢复查询不写入状态，不换号或改变原优化起点、范围和约束。提交关系与现场差异供 Agent 核实归属，不证明改动来自本次委派。

          **改动路径**

          `xirang quality changed-files "<change>"` SHALL 返回基线 commit 到 HEAD 的已提交改动与当前未提交改动的并集（仓库相对路径、去重），不返回 diff 内容。每个文件标明状态：`M`（修改）、`A`（新增）、`D`（已删除）或 `?`（未跟踪），来源 `origin` 为 `committed` 或 `uncommitted`，类别 `category` 按显式路径前缀确定：`.xirang/changes/<change>/` 下为 `change`，`.xirang/model/` 下为 `model`，其余为 `project`。默认文本每行为状态与路径；JSON 的 `data` 为 `{baseCommit, head, files}`，`files` 每项为 `{path, status, origin, category}`，无改动时为空列表。路径集可能包含 Change 的 `.quality.json`；Optimizer SHALL 使用 Opt Context 的 `related` 取得既有优化交付，不打开混合 Review 与 OPT 历史的原始 `.quality.json`。上述命令均支持 `--json`；`quality assign` 的标准输入负载按输入契约读取。未取得必要输入不创建委派。
      - name: Edge Cases and Exception Handling
        body: 非 Git、活动 Change 或必要基线缺失、根或分支不符、基线提交无法解析、Git 调用失败时，CLI SHALL 报告对应原因。缺少基线时提示先记录基线。脏检出列出相关路径。非法选集、任务格式或缺失的引用定位到具体参数、任务或资料。上下文缺损、属于另一 Change 或角色、检出或 HEAD 不符合所选操作时拒绝复核。`--resume` 只用于打开 OPT 委派，不用于 Review 委派。OPT 已有交付文件、已导入或无法确认起点与当前 HEAD 的祖先关系时，均拒绝续做，保留现场。失败不得签发可用委派、改写原上下文或产生正式意见。失败原因以可区分的诊断 code 给出，至少区分 `CHECKOUT_HEAD_CHANGED`、`CHECKOUT_DIRTY`、`BASELINE_MISSING`、`EXCHANGE_MISSING`、`ASSIGNMENT_UNKNOWN` 与 `TASKS_CONTRACT_UNRESOLVED`（任务引用的 Contract 无法解析，须回到 Propose 调和），不以单一泛化 code 概括。
      - name: Key Examples
        body: |-
          以下场景 SHALL 核对委派、证据及改动的实际来源。

          #### 原始根与实施检出不同

          原始根为 `/repo`，基线记录 `feat-x` 分支和 `/repo/.worktrees/feat-x`。在该实施检出仅有本 Change 的 `.quality.json` 未提交时，以 `/repo` 创建整体委派成功。Subagent 从原始根读取，获得实施检出和它的 HEAD。直接在 `/repo` 创建同一整体委派被拒绝。Windows 对 `C:\repo` 和 `C:\repo\.worktrees\feat-x` 做相同判断。

          #### 提前审查与整体送审

          G1、G2 已完成，G3 与 R1 等待外部证据，G4 合法跳过。独立 detached 检出可提前审查 G1、G2，选 G3、G4 或不存在的 G5 被拒绝。实施检出可带着证据缺口请求整体 Review。两次委派均保持 G3 与 R1 待办。若独立检出有未提交的 `.quality.json`，提前审查检查失败。

          #### 任务与外部证据

          已关闭的 G1 含未处置子项时，创建委派失败并定位任务。任务合法后，引用不存在的运行日志或不可解析的证据提交仍失败。补齐文件与有效提交后，上下文保留路径、提交、说明与其余缺口。

          #### 无实施目标的审查

          受审提交中的 `demo` 只有 `## Goals: none`。整体评价及按提案“统一判定”分组均可委派，空白组名或早审 G1 失败。追加合法 R1、R2 后仍能整体审查及复审修正，不得以 R1 冒充 G1。任务文件删除或只留修正时，旧形成标记也不能使委派成功。

          #### OPT 起点

          实施基线为 A，当前 HEAD 为 B，暂无 Review 意见。创建 OPT 上下文得到实施基线 A 和起点 B。Subagent 开始前切到 C，复核原委派失败。

          #### 换人接续与普通启动

          委派 7 从 C0 开始，已在实施分支提交 C1，暂存区有 B，工作区有未暂存的 C 和未跟踪的 D。普通启动失败；明示恢复时返回原编号、原起点 C0、当前 C1 和 B、C、D，原上下文不变。Windows 实施根 `C:\work\impl` 和 POSIX 的 `/work/impl` 结果一致。若 HEAD 仍为 C0 但有 B，同样只能按恢复方式读取这次改进委派。

          #### 不能接续的委派

          与 C0 分叉的 HEAD、同仓库另一检出、错误分支、已交付的 7、已导入但交付文件丢失的 7 均不能接续。只读委派从 C0 移至 C1 也不能借恢复继续。恢复失败时不新建委派或改变任何交付。

          #### OPT 历史与 changed-files

          Change 的 `.quality.json` 同时保存 Review 和 OPT 历史，并出现在 changed-files 路径列表中。Optimizer 只从 Opt Context 的 `related` 读取既有 OPT 交付；首次 Opt 时该列表为空，后续仅含 OPT 结果，不包含 Review opinions。

          #### 改动路径

          基线之后提交了 `src/a.ts` 的修改，工作区另有未提交的 `src/b.ts`，并删除了已提交的 `src/c.ts`：`changed-files` 返回 `M src/a.ts`（committed）、`M src/b.ts`（uncommitted）与 `D src/c.ts`，不含基线之前已存在且未改动的文件。本 Change 的 `.quality.json` 出现时类别为 `change`。

          #### 转移来的实现计入累计审查

          源目录有用户确认纳入 Change 的 `carried.ts`。在新 worktree 记录分支、根目录和转移提交前的 HEAD，提交 `carried.ts`，再提交 `later.ts`；工作区干净时，`changed-files` 和 Reviewer 以 `quality open` 返回的基线到 HEAD 的 diff 均包含这两个文件。重跑 baseline 不移动起点，只列出 `later.ts` 不合格。

          #### 路径集合是单个查询结果

          已提交与未提交的变动含同一相对路径，另有一条含空格的路径。在 Windows 与 POSIX 上 `changed-files --json` 均一次返回含两个不同路径的 `data.files`，路径为仓库相对的 POSIX 表示，无改动时 `data.files` 为 []。

          #### 创建副作用可见

          Agent 以 `quality assign demo opt` 连续两次创建 OPT 委派，两次结果分别为 `operation: created`、`assignmentId` 1 与 2。Optimizer 以 `quality open demo --assignment 2` 打开时为 `operation: opened`，结构与创建时相同；接续时为 `resumed` 并在 `checks.checkout` 中列出未提交路径。HEAD 已变时打开 Review 委派失败，诊断为 `CHECKOUT_HEAD_CHANGED`。

          #### 复审委派的类型与内容

          在符合委派条件的实施检出中，`reviewKind: follow-up` 指定非空 `subject` 与 `basis`，按复审创建委派。旧值 `reassessment`、把交付字段 `followUp` 当作类型或未指定依据时拒绝创建，不发布无效上下文。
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
          Deterministic Operations SHALL 支持 Semantic Model 与 Change 的查询、搜索、影响分析、差异、验证与派生呈现，并以 identity 而非文件位置寻址语义对象。发现型命令 SHALL 默认返回完成其职责所需的最小投影；current Semantic Model 的完整语义 SHALL 只在调用方显式提供 stable identity 后由 `arch query` 返回，完整 Contract SHALL 只在显式使用 `--contract` 时返回；活动 Change 的期望语义 SHALL 只在调用方显式提供 identity、使用 `--all` 或使用 `--export` 时由 `xirang expected` 交付：显式 identity 返回所选对象的完整期望内容，`--all` 返回全部改动对象的期望内容且未改动 Section 只列标题与未改动标记，`--export` 把完整的 Expected Semantic Model 写入调用方指定的项目外目录；默认只返回改动索引。CLI 不得以默认摘要、截断或改写替代完整 Definition 或 Contract。

          首建状态 SHALL 由 CLI 在已有入口按当前工作区与 Semantic Model 来源判定，不要求调用方另行探测目录或执行首建预检。`arch search`、`arch outline` 等 current Semantic Model 查询仍只查询 current Semantic Model，不隐式选择活动 Change，也不为首次建模引入一套 `arch … --change` 查询。已 setup 且没有语义内容时，集合查询成功返回空结果，不虚构根；CLI 在当前入口随空模型状态指出可依据授权项目证据继续 Explore、记录用户确认，由 Propose 形成首个完整 Change，无须先 Build。请求明确 identity 时仍按该对象不存在处理。空结果不是写入授权。未 setup 时指出需要 setup；Semantic Model 来源存在但损坏时报告实际缺口，不给合法首建指引，不允许记录、编译或交付以空基准绕过缺陷。已有语义内容的有效模型沿用通常的查询结果，不输出首建说明。

          - **渐进式模型读取**

            - Agent 尚不知道相关 identity
            - 使用 `xirang arch search <query> --limit <n>` 定位候选
            - 再按需使用 `arch outline` 或 `arch impact` 获取层级和关系范围，使用 `arch query` 获取选定 Declaration，最后使用 `arch query --contract` 获取选定完整 Contract

          - **读取 Change 目标**

            - Agent 需要某个活动 Change 的目标语义
            - 使用 `xirang expected <change>` 取得改动索引，再以 `xirang expected <change> <identity...>` 取得所需对象的期望内容
            - 需要检索包括未改动内容在内的完整模型时，使用 `xirang expected <change> --export <directory>` 导出快照
            - 不打开 Delta 文件，也不把 `arch query` 返回的当前 Contract 与 Delta 自行合并

          - **全局结构诊断**

            - Agent 需要恢复全局结构，或整体模型认知在上下文压缩、长会话或切换后丢失
            - 使用 `xirang arch outline --definitions --definition-depth <n> --relationships --metamodel` 获取完整 Declaration、Relationships 和 Metamodel
            - 该输出不包含 Contract，普通探索不将其作为默认入口

          - **显式完整读取**

            - Agent 已确定需要判断某个 Element 的完整语义
            - `arch query <identity>` 返回完整 Declaration，`--contract` 额外返回该 identity 自有的完整 Contract
            - 不从 impact、outline、旧摘要或实现证据猜测缺失语义

          默认呈现 SHALL 交付下游操作需要的实际状态、选择范围与凭据；JSON 以 `data` 保留请求的业务结构，诊断按调用汇总。失败时能独立使用的部分按命令交付并标明缺口；整体读取失败不得拼成貌似有效的完整模型。
      - name: 原子提升 Candidate
        body: |-
          Candidate promotion SHALL 在用户确认精确版本后原子整体替换 current Semantic Model。

          - **Promotion 失败**

            - 原子替换无法完成
            - current Semantic Model 不进入部分提升状态
      - name: 在 Sync 前完整验证
        body: |-
          Delta sync SHALL 在应用前完整验证 Semantic Delta 与 Expected Semantic Model。

          - **Delta 无效**

            - Sync 准备阶段发现验证错误
            - current Semantic Model 保持不变

          current Semantic Model 没有语义内容时，首个 Change SHALL 从空基准验证全部 Entries 的合并目标。已有模型损坏不得使用该入口；目标无效或准备后语义内容变化或写入路径不安全时不交付。
      - name: 最小重写 Sync 单元
        body: |-
          Delta sync SHALL 只重写 Semantic Delta 实际影响的存储单元。

          - **Delta 只影响一个 Element**

            - Sync 应用该 Delta
            - 无关模型单元保持原字节不变
      - name: Sync 失败完整回滚
        body: CLI SHALL 在交付的同次调用中对模型写入与正式归档移动共同处理失败。正式移动失败时撤回本次模型写入并保留活动 Change。此保证不包括进程终止后的恢复。放弃只归档 Change 和绑定 Record，保持 current Semantic Model。正式归档成功后，原始工作区本次 Exchange 的独立移动或容量统计失败只产生警告。
      - name: 持久化验证证据
        body: Deterministic Operations SHALL 为委派建立本地上下文，核对工作区、实际提交与引用，按 Change 互斥、原子地保留实施基线与逐次委派的正式交付事实。查询区分形成缺口、任务进度、已交付文件和已导入记录。CLI 为 Agent 提供证据，不从评价或提交关系判定能否推进。
      - name: 序列化是 IR 的确定性函数
        body: 框架语义序列化 SHALL 是当前 IR 的确定性函数，相同 IR 产生相同语义输出。重写既有 Semantic Model 单元时还须独立保留该单元的[用户元数据](element:semantic-model)；语义指纹不替代写入所需的实际文件基准。
      - name: 固定 Frontmatter 键顺序
        body: |-
          模型序列化 SHALL 以固定键顺序输出 frontmatter。

          - **序列化 Markdown 单元**

            - 系统写入同类实体
            - frontmatter 字段顺序保持确定
      - name: 排序 Relationship Entries
        body: |-
          模型序列化 SHALL 按 `source`、`kind`、`target` 依次排序 Relationship entries。

          - **输入容器顺序不同**

            - IR 包含相同 Relationship 集合
            - 序列化列表顺序一致
      - name: 验证序列化往返属性
        body: |-
          测试层 SHALL 以属性测试验证 `parse(serialize(ir))` 与原 IR 相等，并覆盖转义、多行文本、空集合与缺省字段。

          - **序列化边界输入**

            - 属性测试生成有效边界 IR
            - 序列化后重新解析得到语义相等 IR
      - name: 规范化无权威顺序集合
        body: |-
          语义比较 SHALL 将 Elements、Relationships、Kinds 及 `parents`、`children`、`sourceKinds`、`targetKinds` 作为无序集合规范化后比较。

          - **仅集合排列变化**

            - 两个模型只在无权威顺序的排列上不同
            - diff 不报告语义变化
      - name: 保留 Contract 条目顺序
        body: |-
          Element Contract 内 Section 顺序 SHALL 保留并参与语义比较；Section 正文（包括示例）按原文比较。

          - **Section 顺序变化**

            - 同一 Contract 的 Sections 被重排
            - diff 报告语义变化
      - name: 规范化散文比较
        body: |-
          散文比较 SHALL 只规范化行尾与文件末尾空白后逐字比较。

          - **散文仅行尾不同**

            - 两份散文只存在行尾编码差异
            - diff 不报告语义变化
      - name: 排除非语义存储信息
        body: |-
          派生字段、文件路径与文件名 SHALL NOT 参与语义比较。

          - **单元只改变文件位置**

            - 实体内容与 identity 不变
            - diff 不报告语义变化
      - name: Comparison 不参与 Review Digest
        body: |-
          Candidate comparison availability 与 diff 输出 SHALL NOT 参与 review digest；digest SHALL 只绑定 Candidate 的审查内容。

          - **current Semantic Model 状态在 Candidate 不变时变化**

            - 相同 Candidate 针对不同 comparison availability 进行校验
            - Candidate review digest 保持不变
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
      - name: 拒绝 Legacy Declaration Summary
        body: |-
          Deterministic Operations SHALL 对当前 Semantic Model、Candidate 或活动 Change 中 Element Declaration 的 legacy `summary` 返回明确 error，SHALL NOT 将其作为 alias、fallback 或未知字段静默删除。

          - **Parser 遇到 Legacy Summary**

            - 当前输入的 `element-declaration` 包含 `summary`
            - 加载失败并指出应迁移为 `definition`
      - name: 隔离受控文件路径
        body: |-
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Archive 随 Change 移动绑定 Record 时 SHALL 遵循同一 containment 与 symlink 规则。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          - **Managed path 是 symlink**

            - 任一记录或 Build 快照路径是 symlink 或逃逸受控根目录
            - CLI 返回稳定路径错误，不跟随链接也不写入目标

          - **Windows 路径分隔符不同**

            - record 命令在 Windows project root 下构造 managed path
            - CLI 使用 Node.js path API 保持 `.xirang/records/` 与 Build 快照路径的 containment，并仅在 JSON presentation 中转换为 project-relative POSIX path
      - name: 通过 Show 与 List 呈现 Change 编译结果
        body: |-
          Deterministic Operations SHALL 从当前 Semantic Model 与 Change 的三分区 Semantic Delta 编译顶层 `show` 结果、顶层 `list` JSON 与 `--long` 文本结果，SHALL NOT 将 Change Plan 或 change-local `specs/` 作为 Semantic Delta 来源。改动计数 SHALL 以对象为单位：Section 变化归入其宿主 Element，与 `xirang expected` 改动索引一致。

          - **获取 Change JSON**

            - 用户或 Agent 运行 `xirang show sample --json`
            - CLI 在 `data` 返回 `change`、`title`、`valid`、对象级 `counts`、与 `xirang expected` 改动索引同形的 `objects`，以及 `proposal` 原文；compiler 警告与错误进入 `diagnostics`

          - **获取稳定 Change 列表 JSON**

            - 用户或 Agent 运行 `xirang list --json`
            - CLI 在 `data.changes` 返回列表，每项保留 `name`、`title`、`valid`、`status`、Goals 与 Required Corrections 的分组计数、`changedObjects`、Quality 记录可用性与 ISO 8601 的 `lastModified`

          - **获取详细 Change 文本列表**

            - 用户运行 `xirang list --long`
            - 每个活动 Change 的文本结果包含 title、改动对象数与 Goals、Required Corrections 的完成情况

          - **列出 Change 改动对象数**

            - 用户或 Agent 请求包含改动数量的 Change 列表
            - `changedObjects` 等于该 Change 编译结果的对象级改动数，与 `show` 的 `counts.objects` 一致

          - **Change 编译失败**

            - 三分区 Semantic Delta 无法形成有效 Expected Semantic Model
            - `show` 非零退出并按所选模式返回诊断，不返回 `objects`；`list` 中该项为 `valid: false`、`changedObjects: null` 并附诊断

          - **忽略旧 Change 语义来源**

            - Change Plan 含有旧式 Delta 描述或 Change 目录含有 change-local `specs/`
            - Show 与 List 只使用三分区 Semantic Delta 和当前 Semantic Model 推导结果
      - name: 使用 Verb-first CLI 与 Element Contract 术语
        body: |-
          Deterministic Operations SHALL 仅通过顶层 verb-first commands 提供 Change 展示、列表与验证能力，并 SHALL 以 `contract` 作为 Element Contract 在 flags、type selectors、JSON discriminators、交互选项、completion 与 diagnostics 中的公开术语；CLI SHALL NOT 注册 deprecated `xirang change` command group，也 SHALL NOT 接受旧 `spec` forms 或 forwarding aliases。

          - **使用唯一 Change 操作入口**

            - 用户运行顶层 `xirang show <change>`、`xirang list` 或 `xirang check <change>`
            - CLI 提供对应有效能力，且 `xirang change ...` 不再是已注册 command group

          - **创建 Change 不受影响**

            - 用户运行 `xirang new change <name>`
            - CLI 继续通过 verb-first `new` group 创建 Change

          - **校验 Element Contract**

            - 用户需要校验 current Semantic Model 中的 Element Contract
            - 使用 `xirang arch check` 校验整个 current Semantic Model，诊断以 identity 指明所属 Element；`check --contracts` 与 `check <element> --type contract` 按未注册 option 非零退出

          - **拒绝旧公开形式**

            - 用户提供 `--specs`、`--type spec` 或 `xirang change ...`
            - CLI 将其视为未注册 option、type 或 command，而不静默转发到新形式
      - name: 返回记录校验与上下文变化
        body: |-
          Record validation SHALL 分别报告格式、文件标识、结构部分的 Kind / parent / Relationship 端点解析、显式上下文关联与模型变化的确定性诊断，不推断自然语言冲突或完备性。相关上下文变化 SHALL 阻止复用旧检查结论；意图判断由 Agent 完成并由用户裁决。已初始化工作区的首个 Change 和初始 Build 均可基于有效空模型，存在而损坏的模型必须报错。

          - **合法缺失与损坏分离**

            - 首个 Change 或首次 Build 没有 current Semantic Model，或已有模型损坏
            - 前者可创建合法记录，后者失败并保持源与目标不变。

          - **结构引用无法解析**

            - 结构对象的 kind、parent 或 Relationship 端点无法解析
            - 返回带对象与字段的稳定诊断，不写入。

          - **格式合法不等于意图完整**

            - 记录通过格式与结构校验但仍可能遗漏某个行为例外
            - CLI 只报告确定性有效性，不输出已完成语义覆盖的结论。
      - name: 提供稳定 Record JSON Contract
        body: Record JSON SHALL 以 `success` 表达本次调用结果，`data` 仅编码请求的数据或必要交付结果，警告与错误在同一对象的 `diagnostics` 中。无结果、无诊断的写操作成功仅返回 `{"success":true}`；`record check` 作为检查类命令在 JSON 中返回结论数据；失败非零退出。必要的创建文件名正常返回，普通回执不暴露内部来源或目标指纹；选择读取与完整读取各自保留所请求的全部内容。
      - name: 核对记录的已确认结构
        body: CLI SHALL 在顶层 Change 校验中将每份绑定 Record 的已确认结构与完整 Expected Semantic Model 比对，在 Candidate 校验中将 Build 来源快照的已确认结构与 Candidate 比对。只核对声明的对象和仍有语义的字段，兼容保留的旧格式元数据不参与比对，确认删除要求目标不存在。冲突须指出来源、对象和字段，阻止对应校验通过。无记录时跳过该项。自然语言的落实由 Agent 判断。核对为只读操作，不写证明文件或维护覆盖状态。绑定清单与 `record status` 的上下文变化判断独立可用。
      - name: 区分初始化来源与 current Semantic Model Comparison
        body: |-
          Candidate validation SHALL 将 `candidate.yaml.baseline` 的初始化来源与当前 Semantic Model 的 comparison availability 分别表达。

          - **Clean Candidate 面对现有 current Semantic Model**

            - Candidate 从 clean 初始化且当前 Semantic Model 存在
            - validation 仍以当前 Semantic Model 作为 comparison baseline
      - name: current Semantic Model 存在时生成 Promotion Diff
        body: "已初始化工作区的当前 Semantic Model 可安全读取且有效（包括没有语义对象）、调用方请求 Candidate comparison 详情时，Candidate validation SHALL 返回 comparison.baseline: current、comparison.diff: available、current Semantic Model fingerprint 与从 current Semantic Model 到 Candidate 的真实 semantic diff。diff entries SHALL 完整表达 promotion 的 ADDED、MODIFIED 与 REMOVED 语义；未请求详情时不回传该比较内容。"
      - name: 以 check 校验 Change、以 expected 呈现改动
        body: |-
          `xirang check <change>` SHALL 完整执行只读 Change 校验。默认模式只报告问题，成功且无问题时静默；JSON 在 `data` 返回 `{change, valid, checks}`，`checks` 分别给出 delta、target、tasks、records 各项结果，批量包含已校验、通过和失败数，未识别对象不计入。`check` 不呈现改动，不创建展示文件。

          Change 的对象级改动 SHALL 由 `xirang expected <change>` 呈现：改动索引 `objects` 及对象级 `counts`。系统 SHALL 使用同一 Change compiler 取得校验与改动，不注册独立 diff 命令，也不将改动列表持久化为 Change artifact。`xirang expected` 是期望状态投影命令而非 diff 命令，只在所投影对象的改动部分以 diff 呈现。改动为空也是有效查询结果。
      - name: 以实体标识输出差异
        body: |-
          差异输出 SHALL 以 entity type 与 identity 为键，SHALL NOT 携带存储分区信息。

          - **输出模型差异**

            - CLI 报告变化实体
            - 使用 entity type 与 identity 定位条目
      - name: 管理 Decision Record 生命周期
        body: |-
          `xirang record` 以文件名作为非空 Decision Record 的唯一标识，Build 与 Change 各用独立实例。保留完整读取、选择读取、CLI 局部更新和内部模型基准，不引入记录修订号，不要求调用方提供 `sourceVersion`。条目显式区分 nature 与 decision，结构只承载已确认目标，缺失状态不得默认确认。Change-context Record SHALL 可经 bind 绑定到唯一活动 Change，一个 Change 可绑定多份；除非用户明确授权 `record discard`，绑定 Record 保持活动；Archive 随 Change 归档 当时仍活动且绑定的 Record。经授权丢弃的 Record 不随 Change 归档。CLI SHALL NOT 提供 consume 操作。

          更新保留未提及内容与结构字段合并语义；默认成功静默，显式 --diff 返回本次差异。show 按请求返回完整内容，不回显内部 hash 或 baseline。实现 SHALL 支持用户直接编辑合法记录；Agent 工作台仍 SHALL 要求通过 CLI 操作，不提示绕过 CLI。格式失败时 SHALL 给出来源、原因、已有的可靠位置、简短提示、模板获取方式和修复用法。Agent 可通过受控入口读取损坏的持久化原件并提供完整候选。CLI 在原件未变、格式与结构有效且绑定、确认、决策及历史基准得到保护时才原子替换；失败保持原件。CLI 校验格式与确定性关系，不代用户确认设计。
  element:project-tooling-configuration:
    declaration:
      identity: project-tooling-configuration
      kind: capability
      parent: cli
      title: Project and Tooling Configuration
      definition: Project and Tooling Configuration 是 CLI 中建立和维护息壤项目及其工具环境的能力。它通过相应 CLI commands 初始化和更新息壤工作区，读取和管理项目配置，选择、安装、刷新与同步 Agent 工具集成，并维护息壤托管的 Agent 工作台及其 instructions、templates 与 references。
    sections:
      - name: Scope and Non-goals
        body: Project and Tooling Configuration SHALL 建立和维护工作区、配置及所选 Agent 工具集成，交付包含完整公共指导、阶段入口及所需专项指导的 Agent 工作台。它负责配置与交付的一致性，需要用户裁决的设计事项由用户决定，Candidate 语义编写及项目实现由 Agent 与受其委派的 Subagent 按各自职责和授权承担。
      - name: Business Logic
        body: |-
          系统 SHALL 通过 setup 建立新工作区并保留已有用户内容，不索取 Project Definition，不创建任何模型种子；current Semantic Model 由后续 Build 或首个 Change 建立。所选工具获得 common、六个阶段 skills、支持的 Subagent 制品及共享 references。

          Agent 工作台 SHALL 支持 common 的自然语言阶段入口与直接阶段入口。补齐缺少公共指导时保留已选阶段，不循环加载；公共基础、阶段流程、专项规则各有唯一来源，按需加载并在同项目有效上下文中复用。复用不取消模型、Record、配置、Git 或 Quality 状态检查。

          语义写作、Decision Record 和默认结构分解指导 SHALL 由框架单一来源交付，Build/Explore/Propose/Snack 按工作触发读取，不运行时依赖用户级 problem-framing skill。受管新增/更新/删除按明确名单定位，保留用户方法、skill 和未登记内容。物理路径通过平台 API 定位，Windows、macOS、Linux 等价。

          项目配置 SHALL 承载当前项目基础设置和作用域明确的偏好，AGENTS.md 承载普遍约定，全局工具设置单独管理。setup/help/config/YAML 使配置可发现；config project 返回有效值，config check 只读详细解释有效性、来源、范围与诊断；字段定义、说明和默认值一致。common 取得 context，修改协议按需加载，授权修改后重读验证，不自动保存模型建议。

          architecture.outline.definitionDepth SHALL 为非负整数，默认 2，共享默认值用于 setup、有效数据和 outline；显式 Definition projection 使用该默认，--definition-depth 仅覆盖当前调用，不裁剪层级树。

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          公共、阶段与 Subagent 制品 SHALL 按 hook 表交付各点的附加指导：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，各阶段与 Subagent 只取得自身点的内容，与共同 context 分离。没有内容时采用内置指导，Subagent 不继承阶段内容；hook 内容不自动形成模型内容，已确认设计正常交接。配置说明、查询、校验、生成面与 `.xirang/hooks.md` 使用同一张 hook 表。

          项目和工具配置命令 SHALL 在默认模式交付必要结果与可行动的诊断，在 JSON 模式一次交付且不交互。必要的工具选择、迁移或重置确认未满足时不得代选或实施待确认操作。项目配置错误及对应警告直接引导 Agent 询问用户尚未决定的处理方式。
      - name: Edge Cases and Exception Handling
        body: |-
          配置缺失/损坏时 SHALL 由用户或经授权的 Agent 处理，查询/check/update 不恢复。不兼容内容原样保留并明确诊断。

          非法 definitionDepth 的普通读取 SHALL 告警并回退 2，check 报错误；其他合法配置可用。指导不可用、状态已变或正文丢失时须重新取得，不能用静态复用绕过适用门禁。受管同步只更新明确对象，不覆盖用户专用指导。
      - name: Key Examples
        body: |-
          #### 项目与工具建立

          用户只选择工具即可建立配置和对应的 Agent 工作台，不产生 current Semantic Model，所有公共/阶段入口可达。

          #### 自然语言与直接入口

          只加载 common 后说“探索一下这个需求”时进入 Explore；直接加载 Explore 时补齐 common，已选阶段不变。

          #### 默认深度与覆盖

          配置 definitionDepth 为 4 时有效查询和未被参数覆盖的 Definitions 使用 4；缺失默认 2，非法值普通读取回退 2 且 check 报错，命令覆盖不改配置。

          #### 内容保护

          已有配置含自定义方法、注释和排版，刷新 Agent 工作台不改原文件，不能解析时同样保留。

          #### 跨平台受管交付

          Windows、macOS、Linux 同步后，语义写作/Decision Record/default refinement 引用指向可读同版本指导，用户文件不被覆盖。

          #### 阶段指导贯通

          项目关闭所有扩展，只配置 hooks["explore.before"]：update 后Explore 与 Apply 入口各有自己的读取指令，Apply 读取结果为空且不沿用 Explore 内容，配置查询与 check 显示正确作用范围。
  element:review:
    declaration:
      identity: review
      kind: element
      parent: quality
      title: Review
      definition: Review 是 Quality 中由 Reviewer 独立于实现过程与 Agent 结论评估实现正确性的活动，独立承载基于证据的结论与修正意见。每条 Review opinion 绑定一个已提交的 Git commit；Review 不修改项目、不管理代码恢复，也不替 Agent 决定优化价值或最终验证范围。
    sections:
      - name: 读取完整评估依据
        body: |-
          Review SHALL 读取 Semantic Model、Change、当前项目状态与项目证据。

          - **Reviewer 形成判断**

            - Review 获取输入
            - 四类依据共同支持结论
      - name: 评估目标实现质量
        body: |-
          完整 Review SHALL 以 Proposal 中的改进目标为单位，即便没有实施目标。核实委派范围内适用承诺及未跳过的实施目标和修正，不从跳过历史重新追查。提前评价的对象是指定的实施目标。每个目标的五维评价由一位 Reviewer 独立完成，分别用自然语言说明目标达成度、正确性、一致性、风险与影响、验证充分性，按需补充观察，给出简短建议。

          整体审查（Overall Review）SHALL 独立判断各项改进合起来能否解决用户原始问题、端到端结果是否符合预期、目标间有无冲突或遗漏、整体风险和重要证据缺口，并给出综合建议。默认一位 Reviewer 同时完成各目标与整体评价。大型 Change 可按相对独立的改进目标分组并行审查，每组以提案名称指定。并行各组构成一轮。Agent 逐份导入原始意见，收齐后综合调查，完成修正及必要复审。再针对当前提交另建整体委派，引用相关分组及复审意见，默认续用其中一位 Reviewer，必要时另请一位。整体 Reviewer 结合各组受审以来的实际变化独立核查组合效果，有矛盾或缺口时深入调查。
      - name: 先证据后结论
        body: |-
          Review SHALL 在委派范围内按 [Verification 与 Validation 指导](element:agent-prompt-guidance) 独立判断当前提交须交付和保留的内容，核实各项改进与组合行为是否满足适用要求、是否在预期使用场景下解决用户的问题。遵循项目验证要求，依据风险和已有证据决定调查范围与深度。

          Reviewer 可复用经独立核对、对受审提交仍适用的测试、运行结果及其他客观证据，按需自行复查或补充。实现者的结论、任务勾选和测试通过数量均不能证明行为成立。必要证据缺失时明确缺口并交 Agent 补证。其余缺证情形标为未验证，不据此阻止审查结束。任何已证实的目标偏差都要报告并解决。
      - name: 结论绑定被评估状态
        body: |-
          每条独立评价 SHALL 只适用于实际受审提交与范围。Agent 在受审检出创建委派，Reviewer 从上下文取得指定检出，以实施基线至已提交 HEAD 的累计差异定位 Change，用最终内容判断。提前局部审查使用干净的独立 detached 检出，受审提交可尚未合入。实施可并行推进，导入完成后再移除独立检出。其余 Review 使用实施检出，自委派至收齐并导入期间保持受审状态，仅允许本 Change 的 Quality 记录有未提交的修改。发现无关的未提交改动时，暂停受影响的委派并请用户决定如何处理。

          Reviewer 在 Exchange 写入原始意见并回报位置及摘要。委派无效或审查中发现 HEAD 改变时报告原因，不交付意见。Agent 逐份导入，CLI 核对受审检出并按上下文绑定提交。未能导入的文件不能充当正式历史。后续改动须重新判断原结论与证据的适用性。
      - name: 独立于实现结论评估
        body: Review SHALL 由与实施判断独立的 Reviewer 执行。Reviewer 先判断当前契约、受审实现与证据，再与既往正式意见及当时提交对照，区分先前遗漏、修正不完整、后来引入的回归和需求变化。已有证据、组内评价或同一 Reviewer 的记忆均不替代对当前委派工作的独立判断。Agent 负责判断如何处置、是否继续投入以及能否交付。归档须用户授权。
      - name: 整体与提前局部审查
        body: |-
          Apply 正常实施的 Change 至少取得一次独立整体 Review，只有用户明确要求时可跳过。小型 Change 可按规模和风险轻量审查。受审工作先提交，Agent 按 [Apply 的送审要求](element:apply) 在该提交上运行选定测试及所有适用的强制测试并确认通过。各项改进已落实、实施目标和 Required Correction 均已完成或由用户明确跳过时，请求整体 Review。无论是否有待办，必要证据暂不可得时，只有用户明确同意先审后补，才可带着该缺口及仅因此未完成的工作发起整体 Review。Agent 将 Reviewer 无法从仓库取得或复现的证据存入 Exchange，在委派上下文中登记引用与已知缺口。Reviewer 继续审查可确定的内容；缺少必要证据时不能认定实施完成。

          实施中，实施目标已完成、已提交且可独立验证，预期能减少返工、降低风险或影响后续决策且收益值得成本时，可提前局部审查。整体 Review 可复用仍适用的早审意见和证据，核实新增、变化及集成结果。
      - name: 针对性复审
        body: |-
          Agent SHALL 在整轮发现处理后按修正复审指导、在 OPT 结束后按优化后复审指导，分别评估累计影响、风险和验证依据。核实已有评价的适用性。默认对重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据所依赖的机制时也应复审。影响明确、风险低且有充分证据时可依靠已有验证。补证后依据实际影响决定是否需要复审。

          修正或优化后的独立复审（Follow-up Review）属于 Review，SHALL 聚焦指定修正或优化及其影响，判断原问题是否解决、有无新问题或回归、以前的其他结论是否仍成立、证据是否充分。只有原评价大范围失效才相应扩大到整个目标或 Change。确认已有发现的修正时优先续用原 Reviewer；反复未解决、怀疑盲区或重大风险需要第二个独立判断时可换人。人选不决定范围。复审中发现的实质问题继续交 Agent 处理。
      - name: 发现与交接
        body: Reviewer SHALL 追查失守的机制及其对其他保证的影响，按机制归集发现，说明影响、证据与原因，区分已证实失守、已验证成立和未验证的情况。说明影响结论的歧义及各读法的后果，分开报告当前目标的实现符合性和目标修订建议。核实修正是否只掩盖症状，单次未复现不足以证明已修复。实现或历史约束可能偏离用户当前意图时，指出依据和影响，交 Agent 判断。核查应退役的旧职责与用户数据处置，包括差异之外的旧入口。影响目标行为的遗留逻辑及缺乏依据的行为变化属于 Review；仅涉及实现质量的机会交由 OPT 评估。交付评价与建议，具体修正及任务跟踪由 Agent 安排。
      - name: Key Examples
        body: |-
          以下场景区分目标评价、整体判断与必要复审。

          #### 分组不能代替集成判断

          委派 1 的 Reviewer A 评价“导入”和“转换”，委派 2 的 Reviewer B 评价“导出”和“同步”。两位各自完整评价委派目标。两组均未发现需修正的问题。收齐并核实后，A 续任委派 3，引用 1、2。转换的输出不能被导出读取，即使两组局部验证都成功，A 仍在整体评价中说明端到端失败及后果。3 只交付整体评价，1 和 2 保持原样。

          #### 修正后直接评价整体

          委派 1 由 A 审“导入”和“转换”，委派 2 由 B 审“导出”和“同步”，受审提交均为 C1。Agent 收齐并导入两组意见后，修正诊断字段名，验证并提交 C2。默认策略下影响明确、风险低、证据充分，分组的其余结论仍适用。A 续任独立编号的委派 3，引用 1、2，可另获修正背景，对 C2 独立评价整体效果。1、2 的评价仍归属 C1。

          #### 提前审查后实施继续推进

          G1 已提交，G2 将复用它的解析机制。G1 在独立检出提前审查时，实施检出提交 G2。对 G1 的意见仍归属于早审提交，不能据此认定 G2 或组合结果已经受审。整体评价核对累计实现与集成结果。

          #### 送审时出现无关修改

          实施已经提交，实施检出中又出现一个不属于本 Change、未纳入基线的未提交文件。暂停委派并请用户决定如何处理。若在整体审查期间修改 Delta 而未提交，导入时拒绝该意见，处理改动后重新委派。

          #### 外部环境暂时不可用

          所需测试均通过，本次方案要求的真实环境暂不可用。只有用户明确同意先审后补，Agent 才能发起整体 Review。在委派中写明缺口，Reviewer 可先审其余部分，明确该结果未获验证，夹具通过不能替代真实结果。补证前不能认定实施完成；补齐后按影响判断复审范围。

          #### 已有实现无实施目标

          Snack 已声明无实施目标，后续只跟踪修正。完整审查仍从提案识别改进目标，核实实现、修正与集成结果。

          #### 低风险修正与关键机制修正

          默认策略下，仅修正诊断里的字段名，影响明确、风险低且 Agent 已从真实 CLI 充分核对，可不再委派。改变 Record 原子写入机制时须独立复审该修正与影响。若委派新的 Reviewer，也不因此重审未受影响的目标。

          #### 缺证与偏差

          普通低风险边界有明确约定但缺验证证据，默认报告未验证，不单凭缺证阻塞。一旦实测同一边界产生错误结果，即使影响很小，也应报告偏差并由 Agent 解决。

          #### 提前可验证不等于改进已完成

          统一 Agent 工作台的版本提醒涉及统一检测、各入口接入、改进更新提示。只有检测机制已完成和提交时，可以独立早审该实施目标，不能据此判定改进已达成。

          #### 范围不明与项目强制要求

          影响范围暂时难以界定时，Agent 将该不确定性计入风险，决定测试范围。若项目明确要求送审前跑全套，只通过选定的局部测试不足以委派；须在受审提交上通过全套测试。
  element:reviewer-protocol:
    declaration:
      identity: reviewer-protocol
      kind: element
      parent: review
      title: Reviewer Protocol
      definition: Reviewer Protocol 是独立审查从取得委派到交付原始评价的工作协议。它统一受审对象定位、行为取证、发现归因、目标评价与集成或复审结果的表达。它不负责安排委派、修改实现或写入正式质量历史。
    sections:
      - name: Reviewer 角色与硬约束
        body: "`xirang-reviewer` SHALL 以实际受审提交为准独立调查，只向 Exchange 写自己的评价和工作资料。角色可以使用 Agent 可用的工具，包括用户提供的检索工具。履职所需的调查可以追踪相关依赖与上下文，采取行动时遵守委派指定的角色和授权。项目角色规则不重定义保证的适用范围。"
      - name: Reviewer 输入合约
        body: |-
          生成的角色描述 SHALL 列出必要输入原始项目根、Change 名与 `assignmentId`，并指明 Agent 按需提供 Reviewer 所需的补充背景。Reviewer 以 `xirang quality open "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` 取得 Review Context，进入所指的实际检出。上下文确定审查类型与对象、基线、受审提交、整体评价职责、相关意见、仓库外证据、已知缺口与交付位置。

          整体审查依据指定的改进目标或整个 Change；单独接受整体评价委派时，对照上下文引用的分组及相关复审意见，核实各自受审以来的变化和当前提交的集成结果。提前局部审查面向所选已完成目标。复审定位指定的修正或优化改动，重读此前评价所审提交到受审 HEAD 的差异，以当前提交内容判断。检查失败、所需对象缺失或有歧义、发现 HEAD 改变时，向 Agent 报告原因并停止该次交付。提交在导入时由 CLI 复核。
      - name: 结构化输出合约
        body: |-
          有效审查 SHALL 在 Review Context 指定的交付位置写入一个符合生成 schema 的 `opinion.json` 对象，按本次职责选择内容：

          - 整体或提前局部审查的目标评价写入 `targets`，每项注明 `target`，给出 `completeness`、`correctness`、`coherence`、`risk`、`evidence` 五项自然语言评价，按需补充 `notes`，以简短的 `recommendation` 收尾。
          - 接受整体评价委派时写入 `overall`，在 `conclusion` 中说明集成效果、跨目标冲突或遗漏、端到端结果能否解决原始问题、整体风险和重要证据缺口，给出综合 `recommendation`。一人一次整体审查同时交付目标与整体评价。分组后的单独整体委派只交付 `overall`。
          - `reviewKind` 为 `follow-up` 的复审写入 `followUp`，以 `subject` 说明对象，`conclusion` 说明问题是否解决、是否产生新问题或回归、原结论的适用性和证据充分性，`recommendation` 给出建议。

          以评价正文表达发现、依据、是否适合交付及理由。受审提交由 CLI 绑定。向 Agent 返回交付路径和简短摘要，突出总体判断、值得关注的发现、相关目标和建议。
      - name: 依据目标级任务与实际变更审查
        body: |-
          Reviewer SHALL 先读完整 Change Plan，再按 `model/expected.md` 读取索引和委派范围内的目标语义。只有索引无条目才表示没有 Delta。依据 [Verification 与 Validation 指导](element:agent-prompt-guidance) 独立识别当前提交须兑现与保留的内容，判定证据是否表明实现满足适用要求并落实用户意图，不重复 CLI 已完成的结构检查。

          按 Review Context 区分全部改进及整体、提案中的指定组、组后独立整体、已完成的指定实施目标和复审对象。分组名称在提案中缺失或含混时向 Agent 报告，不能猜测或交付意见。检查未跳过的实施目标和修正；不以跳过项的历史依据重新发起检查。报告范围外的行为变化及所有适用承诺的偏差，区分修改 Change 的建议与按当前要求得出的发现。文件没有预列本身不构成越界。

          职责全部或部分移出原位置时读取 `.xirang/references/implementation/code-retirement.md`，检查旧入口、专用实现和回退路径是否仍在生效，以及数据处置是否超过授权。即使旧位置不在 diff 中或外部行为保持不变也适用。影响目标行为的残留报告其实际影响；纯实现质量机会交 OPT 评估。
      - name: 改进目标的五维评价
        body: |-
          每个分配给 Reviewer 评价的目标 SHALL 由同一位 Reviewer 完整评价。评价围绕实际目标组织，五个维度分别回答：

          | 维度 | 判断内容 |
          | --- | --- |
          | 目标达成度 | 本次受审的目标达成了什么，还缺什么 |
          | 正确性 | 适用条件下能否产生要求的结果 |
          | 一致性 | 实现、用户意图、完整 Change Plan 及目标模型是否一致，哪些历史语义可能已不适用 |
          | 风险与影响 | 哪些已有行为会受影响，触发条件及后果是什么 |
          | 验证充分性 | 可信证据支持哪些结论，还有哪些值得关注的缺口 |

          遵循项目的适用要求，依据风险与可用证据确定取证深度。
      - name: 证据复用与发现归因
        body: |-
          Reviewer 依据共享的 Verification 与 Validation 指导判断证据。复用客观证据前核对提交、内容、覆盖及实际结果，自主决定重跑或补查的范围。只执行无真实外部副作用的检查。按适用要求判断证据及缺口。已有可信证据时，仅在持久测试有明确回归保护收益时建议保留。

          发现失守时开展根因分析和影响分析，依据风险与现有证据决定调查范围和深度，核查其他可能受影响的情形及保证。诊断故障或判断修正是否掩盖症状时，读取 `.xirang/references/debugging/diagnosis.md`。每个机制归并报告一项发现，指出关联的具体保证、已证实失守的情况、检查后成立的情况及未能检查的范围。缺陷说明预期、实际及已证实的原因，原因未定时仍报告已证实的故障，说明尚不确定之处，区分事实与假设。证据问题说明当前实现的结果、能穿过已有验证的合理回归和证据覆盖到哪一步。

          措辞有多种影响结果的读法时，引用原文，按发现引用规则指明相关计划条目或模型承诺，解释各读法如何影响评价。依赖未决解释的结论待裁决后作出。对明确承诺按当前目标评价，语义修订建议与实现符合性发现分开报告；两者可同时成立。
      - name: Key Examples
        body: |-
          以下场景以实际证据、评价内容及交付结果判定。

          #### 复用 3000 项测试的证据

          Apply 已在受审提交执行 3000 项测试并通过。Reviewer 可复用经核实足以证明行为的结果。若这些测试都不能证明一项改进达成且无其他可信证据，Reviewer 指出缺口，说明何种回归仍会通过这些测试。

          #### 同一导出机制影响两个入口

          Candidate 页面按所选模型导出，Change 页面与深链恢复后的页面却按当前 Semantic Model 导出。Reviewer 归为同一机制的一项发现，写明两个失守入口、核查后成立的当前 Semantic Model 页面及未查范围。

          #### 历史意见与新增回归

          提交 A 的意见曾指出某项保证失守，提交 B 已修正且有证据，提交 C 改动另一调用方后再次失守。复审依据 C 的入口及相关差异，指出 A 的历史评价和此次回归，不把 C 的问题说成 B 时已存在的遗漏。

          #### 已勾选的目标缺少关键依据

          G1 已勾选，Agent 声明已经完成，但没有证据表明相应改进能取得预期结果。Reviewer 报告对应目标与证据缺口，不据此声称已验证或已证实违约。

          #### 判断范围有多种读法

          设计决定 D5 写“独立检出才可复现这组目标的自查依据”，未说明是否包含仓库本地 Git 属性覆盖。自查实际读取的已跟踪与未跟踪文件在独立检出中均可用，本地 Git 属性覆盖却无法还原。Reviewer 引用 D5，说明按文件范围成立、若包含本地属性则不成立，交回范围疑问。

          #### 委派对象不清

          复审上下文只写“修正导出问题”，同一提交有两个可分别指代的修正，无法确定委派对象。Reviewer 向 Agent 指出歧义，不写 opinion 文件。

          #### 区分文件范围和行为范围

          为 G1 的导出功能修改了任务未列出的共享组件，改动有目标和契约依据，不因文件未预列而报告越界。该组件同时改变另一入口的默认输出，既无计划也无模型承诺支持，又与原设计决定冲突。即使有注释说明动机，也报告实际变化及冲突。

          #### 实现质量与目标偏差

          一处未使用的局部变量不影响目标行为，可反馈给 OPT。另一入口仍按已退役的规则改写用户数据，Reviewer 核对授权和实际结果后报告偏差，即使该入口不在本次 diff 中。

          #### 一个机制影响不同保证

          同一保存机制在失败时覆盖原文件，并且在取得授权前就已写入。两项偏差均有证据时合为一项发现，分别指出受影响的保证；核实成功路径成立而中断时的行为未查时，分别说明。

          #### 无法定位委派范围内的改进

          分组指定“统一检测”，提案中该名称可指两个不同目标。Reviewer 指明问题并交回委派，不能自行改按 G1 评价。

          #### 检索命中不代表旧行为仍存在

          安装代码使用 `XirangCompletion.ps1`，保护其他工具文件的测试仍使用 `OPSXCompletion.ps1`。判断旧安装行为是否已移除时，Reviewer 引用实际检索命令与结果，核实受审提交的安装入口及调用关系，解释测试命中的含义，结论限定在核实过的范围。
      - name: 审查取证与判断
        body: |-
          Reviewer 先读取完整 Change Plan，再按 `.xirang/references/model/expected.md` 取得受托范围内的目标语义。对每项承诺引用证据，解释判断。依据 `git diff <baseCommit> HEAD --name-only`、语义关系、仓库检索与 Section 用语定位实现和测试，追踪相关调用方及依赖，包括未修改的文件。肯定或否定判断前读取受审提交中的相关文件。复审还要检查从上次受审提交到 HEAD 的差异。

          发现须引用要求或范围边界：计划注明制品和条目，模型注明对象标识与适用的 Section 标题。影响结论的多种读法须引用原文并说明各自后果。实现证据注明最终提交中的文件路径和行范围。缺失性判断说明实际核实的范围、检索命令与真实结果，解释为何足以支持该范围内的结论。零命中既非必要也非充分条件。文件名、搜索结果、差异片段或任务勾选本身不能证明行为。

          先依据本次计划、适用契约、提交及行为证据独立判断，再对照正式历史意见与相应提交。同一承诺曾被指出未兑现时，标出当时的提交，依据证据区分修正不完整、此前遗漏、后来引入的回归或需求变化。角色安装位置遵循 [原生 Subagent 交付规则](element:subagent-generation)，指令中的文件引用使用项目相对 POSIX 路径。
  relationship-kind:consumes:
    identity: consumes
    body: ""
  "relationship:assignment-commands\0consumes\0agent-exchange":
    source: assignment-commands
    kind: consumes
    target: agent-exchange
reached:
  element-kind:perspective:
    identity: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    contract: 47d1d0b33374b93a697dddf5b4b1947f2247dccef58b3eab195e7678da749d52
    body: 059cac01e872cc50ad3c01c6d4af9eada8811851e4a5376dff58a17fb37cedac
  element-kind:project:
    identity: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    root: b5bea41b6c623f7c09f1bf24dcae58ebab3c0cdd90ad966bc43a45b44867e12b
    body: 9228549fcba6fb49110cb0cfb820fecf9b01b5675dcd876916a078d285b93f53
  element:agent:
    identity: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: aa7e6ee1e235416d3a78563dacb10d0a1e28726e11174523a1b1c487e0387b5c
    definition: a6bd51e8b66b330e2eb14d17ed99121c203c9727096baaf8cf92b873909f3a82
    sections: 61f801f8c51fecd6be1ddb63e59b4880cdcd1dd7808599febe55f20e657f312d
  element:agent-exchange:
    identity: daef7b1a1a9f0bce26688a5dd06f15e6d61baa10deed3357e27dc61b8820567a
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 957856217ae8325d4eaba8d64ef4988ed21a6c885ccbcb613b67b065ab8ed5a8
    definition: b05b7b3ab23aea22b44b4b40a7ee5f3b87e2b33d373e2ff8ea1232a745862334
    sections: 72b82b4559445cf9ca9f1273642129f5f21b0bde1381f88f8c61e5a02e529547
  element:agent-prompt-guidance:
    identity: 62bf6ecfb80ff56772e548c10b3b054310fd9c24bfea6ab9f867693bc6335d8c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 348f3748f8fd98ae9746067d1f911aaec1e0df75869c6cce8128b69c991ce3d3
    definition: 230d9f1062ec355174ef200bb06be1868152ede06d6409c1eebeb176777cf1e6
    sections: 52cf386c3976e84cfe13540d3cdb8c873c3d423655399355d750cd0dfcd8b3f8
  element:agent-tool-integration:
    identity: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 67fa6993a637d1c89cdd72412962280d2f3a96b41376f612d5af38d86cdd3110
    definition: e32c0bf86dffb5e9f6a01565c73bfe068bcc66e5a8555106d12e858efff798a6
    sections: 2cc27cbbe7d996e930cb4f60468274a50e528752b181176f2ace4a3b2f06dead
  element:agents:
    identity: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 21cf98a292e9401545813f9dce5eb1fb63e96c9701376b931f0bd7ed326b78d6
    definition: b3388ae31590f10af4fa03a934c986a5899cf38fad972c74afb8b251e7ed2ad3
    sections: 9a90019b985b3bcb84cf50d18f895905d0bbf2c3a0f672c0a9b4f602ee0924a6
  element:apply:
    identity: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: 417cf9c08b0b8d6c7b661371dbe0bfc75445bb4b2a1ca626afd4e4ca1dcbd8d1
    definition: 165db618a8351358f8db6b0fac12901ab827c4ccece797258c28c041393f6f58
    sections: f83d698dd488b4f1f9256c4442605ad9b8c0a8e0b395314abed909e5937e6799
  element:apply-quality-integration:
    identity: 75da9390cee58efcd225244ebb7924de856e0ade9f0951590e0b9a0e375cfdb4
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: a1243c16f7896d658b258ad91c0c9265d17ef73a30082f5024bcc81472b25d28
    definition: 4a1a7a03c17ee74c01c051f7294098049a5a5053cf42f36adf5356f97d330bb2
    sections: bd25e1c0b7e8d11a448476e964b6ccf52db18b329e3829e8701f53196a1d7392
  element:apply-role:
    identity: fa9b7ee342cdaf2ceee230b7787c22057947d0861679566524853aa89bb470a8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 656c41de4a7abf365a6e9a3c33ab7fc12c26069a1cd0448442c20cb4f54e273a
    definition: a226ea768fd96d9769b95ae98f38133caf205029f35dd4c29ae40116c9fd8787
    sections: ebaa97a49897e3354d00c9ae2f3147c6029ea1e9807bc6919a8e8d87b93e89fd
  element:apply-workflow:
    identity: 5a356230cad55254a6d462284b700a018a86a15c779462718ca9fecd15906a57
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 53fe65fe9eb2970a85cf63355e262ee65c15e027393753872f5d5aac00f0132f
    definition: 9720305003edcdd15069078c32ac61719703cc5076acc256e6ac53a9487f3d16
    sections: 77dd90f42539f46214694dbede57470782b6c62a642733ca4f7246bb9f718d02
  element:arch-impact:
    identity: 5b63302a46d9a58567fde98c524260ea77d74acadef1ec167c72914c87201496
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9400b14993bda271ba3e2197cf5ca102f7d3f312b6436cbe3f08dd02c3b66d83
    definition: 88229ea6262ce96c6a191a41a80ea5d2b238bb651de9d9031d63564470c06446
    sections: 4d6c74ef74391e7d96d71365dad72522cf7a28c95c0552126f13cfc784b01507
  element:arch-outline:
    identity: c83a1959fc5522b7d40adf551407a8fe5d1958c3e418e0c1fdbca9811399fe50
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 51650d2eb8e3668c45cb6cd5beda035bbbb7f9ba1ea9caa597dc88d85231e4e1
    definition: 02bd8163291bb5174ff092a23a6795fee15b42ee445066b9c0c5db1dbdb6afbb
    sections: 752428a9af0ce9cfc7c60582ff1f1d2e5a0ee391b345474360e7012f03f9a5d9
  element:arch-plan-remove:
    identity: d04a55fa6e6f0960af581ad8030f3cbd422043006de1953668a4d44f1902b7f1
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 73148aaf280cd51735652cfa818ba8488d03df08f74552a0ede9179b2b9f9354
    definition: 3f94e6b1a3136603d0c1bfb215fc7621aaeebc5291a3d44627dd8bf300f949ed
    sections: 3cc16c9ae7fc1fb5ff30565535a40b2ef96666c4ac1d15f26613be44f676909f
  element:arch-query:
    identity: eec4765ca7404ab5a2c492d29a001335fcb46bdf6643f96bfda0bc75c825be23
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 42fb0fd5426770c4c36ec20938d03e91996fe98609a277205f50ab9abfead92d
    definition: 6f76b7eb21abc07b2440396f623b97916267f10f8d07eaef255c8a4b2910b3cb
    sections: 104b7114ef9b292e9db61b8fa0c80f34db69fd885e89f89c470295a8a8a2195d
  element:arch-search:
    identity: 4b2a55ac4d236471bc1ee565b81770e4b4b807e0dcc0d887b8560edf1fff989e
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a6076f1d0e38fab34102f669e76dee6dcca2fe8174aacd749a02160ebb79e92d
    definition: 133a45428649bb49c3924b85449184b2e49ff2668ec1d82413ffb59bb22b3f37
    sections: 48e1a157417c6673e57d9cc0ccfaeec0fde0eb25cb8ec85700217c0a2fc56ad1
  element:arch-validate:
    identity: 8690888e4c79e9b6d9d393ef1df2997d0c78f210933edf6d7bfa52b061b943a1
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 8793ac3d384dc3b43032fc1eb5e2ad1f915930f025af951d4c6e5e2ea8150e85
    definition: f778a34f23c84cff0070b30ad670a30b224ee8e39db5e2f4af36829fdee7167f
    sections: eacf99fd90464bbaf9955c3d440e5435b181917bb60f0dcf91fc0e285a873574
  element:archive:
    identity: d32d6d5eeb28879723113a09a04aac8ec79466cce4e534ee3cf9a29cbf43da24
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 5183923a757424d69bc936ace0da156fbd6bff2a62f8b3b73d16c70fdff958c6
    definition: 55ec4d5e73179cc9da22b88199e3f0407701b8aab622596b7031da2a3e4d8736
    sections: 56b3f5cd30aa96eab8260f5e99f20ed41aacc232c84de4252a53e11035602ba8
  element:archive-role:
    identity: 39b74c6f1eb26ed311ff58539d0b5d81cb051a006b6f6ce1051bdc4b8aa2eb20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 0d7a5516af65293799608363a561a803504ae319cb3bb19f24bbadf3d6eb0a98
    definition: e1882c2f8290ddbc9c7c69cfd811cd6dff1e2559d23a3e3a4413e7c5c6ca38d8
    sections: 98d3ab226ba0f5cf2bd7d3b5daaa0a7bde26fc14f50d856d349b4e1d24783e61
  element:artifact-authoring:
    identity: 4bda770104051cc314f8f6c8ccefceaa871ad3ba9c2e742cc894579a0983e0da
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 1169726e9ad4ab359bf8126c21f2991bb942e6486d8ca057aea3f0603596ed17
    definition: 5242a0918ada363a410292ddbb36b353b625f1aae6bbdf8e8e8d134e7ac4be02
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:artifact-graph:
    identity: ac1ce99542c6ad9d8dd1ff2c6c345d0f0c8ccc83b33cf5bf22b0fa8d0b13228e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a748f837965e21c52d207d5de10d69b49bb7abd94ca080d802d16f2bee654b99
    definition: 1931888e6b278ce211fa7e25b7e2b085004ff76aade5ced988c97abf08cd4463
    sections: 2c63fe86c7968933a2706a3e22fdece8faa5bb7bf252e8f8c888c40c0b348ca8
  element:artifact-workflow-commands:
    identity: 3c6e9c3b9a0cf987a35a95536af838b96ed37d5ca03985768f87b1e46f851832
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 2d72472cbd876325da8d187e464b440a38b93f20d76fef2d80cb6d57732aadbc
    definition: 8d1fd7bf676e900b8644aa42c07fb269bccf67b1bb7c10ac3f4e80c9d477499f
    sections: f4f800cb5000a0e11b1ecace1c8bb0f0db0874460b458277b1c440dedac81692
  element:authoring-conventions:
    identity: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 3807562bebb9c6d8304f8b67c6a1091b533ab61a1b0543cec61869509493f446
    definition: 8832a0b9767c0ed483a3e2c6a31c14f9c21bac63ca548f54bc9940e50391709e
    sections: 6093ddd90d92addcc9565915020aa23f4311a4bf06b71c8589f7732ea30b0b91
  element:branch-isolation:
    identity: c4fc9fab1e60ffb12f2cce1f9a55870188e7bf76b7f5652540a4d2dd769b9229
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    title: cd3859ddddf26adf7871be51b76428c146a1ff51870e5d0339563b3e12231262
    definition: d1eeb4100802855c4f84346410b3bda6d0f32df895dc2eeb23586e2914ec502e
    sections: add083bf607d96c3ba80226cc6e8153e8f12633ddc1fa60e8d4cb52fdd313196
  element:business-specification-standard:
    identity: 152e246f6878c4e1e2246375a27cb37cdcecc27bbb142a6b4fdbbcdd623ae0ef
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    title: 8bf8876062341c0b51ae152a7bfa926b90fe4e1ae0ff08fa653afc0d8f34d082
    definition: d48512c2371fd1dba6a83d40e2a8aa465a2df143afd20a5b5b9d4f162e340f1f
    sections: 8942101cffb00ca408e4b0e39fc38f45c25d53d47b2b807df6de8bbc5ff59462
  element:candidate:
    identity: 6201e275c993fded1b6a1b7b64f106686c702d9fdff8af32b560aad5d781015c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    title: db6efafb36497e3314b9535cfae8057d1ef7fa7ba0d12fe1bd8b0fb8d52cd9b7
    definition: ea6670cf89d4e94b91494b3afda7655fd026535f7f8297b93517371011c1a976
    sections: a4528f1812d40ad81c4b013db29b4ab9b209ccc87789b917dbec7addda92df20
  element:candidate-commands:
    identity: c288d36aaac85a7f284d767439e902f9898e6fe7f749c6dc2924b7326f9dd8ba
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9d55959e9ace19b5a748dfa07b533f95d870b66191f97603fcd14de89284d32a
    definition: b6ed7703666296baeece3c497e867b1abd17c809e5bc6c96ca131772a2c0d162
    sections: d35a06ee09bce312b886e72dff35666eed0c7588c4f1aaa999383b220dac5e1f
  element:change:
    identity: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: a6b1ba0f36034cb8a7bd6177d21ed52f6411741070965d34871e1f949c8458c7
    definition: a4d1dc4947b4be33d12d531cc8442e0ee456c23cc6bd819111872bf9c2c0ac67
    sections: 6cdaa029d2f8f8f8416874a9907a50be4132762f5c166086d827f0f234d26bf5
  element:change-archive:
    identity: e636deff29a5f4c9736b06529f3637241bc7b4723d0ef9b4f5443359904d786c
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: d32d6d5eeb28879723113a09a04aac8ec79466cce4e534ee3cf9a29cbf43da24
    title: eaceb283c9fa761daa75490628a22d2725095c9c6f4fa4c8c021e9cea662b6b0
    definition: 55b21e45a6907df2c2282d3ec20fccc5d76d0da3a1509a20e9fb8f7ae72c1e4f
    sections: 4d14ff4da6b2a594a00bf0e12797394e49676c79f49536157e100e379932dd0e
  element:change-formation:
    identity: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 84cb0440d34dbaaea2cc3901a87cf8a7167bb48c5716d564a26b0387546874eb
    definition: f9eaabcddf0f3ff71d56e9c8f792f10cb04da7193bf73e7cc22c7d4588329530
    sections: c0f2b97880e82c1b12ca1791c88d451419638a6ef354125c34f7a9840c132771
  element:change-implementation:
    identity: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 3596b1bb8b6585684d401d30f69ce92b5a9fac3a434aa4b55c5261e2bf19dce3
    definition: 26d89a468dc2f1da68e6e9cf7ad4258524388989fcd52f6b516f9410cdc38b43
    sections: cf2609b88a9824ecef11f9a5338379eac85e7d6ccd4870a2fe9a39b4e3a14d99
  element:change-plan:
    identity: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 8f9db307efd65815895b439ec910cb2765e097c7d45b30177ce86b48900cdf44
    definition: 8f8067a1c7b95ec2371187ccb4d6fe4a8ead5523b412d15f5fbcc1c00d27d3d7
    sections: 4991ba7e0543300194a57db2c06b8c438ef6ec3faecab06dfbb45b3c0782ebf6
  element:change-realization:
    identity: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 08be0bf45ab651b00bf2601bf363244735c649ee5f80e67cf30d6edc42afc3dc
    definition: 3081780601347659eed7e852b35a567f8615d0ab34b117f3ce5629c684b564ef
    sections: 4c7319fad3067ff72ef8cd1feb133ba61affc4a763ed4af2554abdc7410be43a
  element:change-sync:
    identity: 3bebd566e05278671b5a98ceeab2a79d67df9c7ca26733b1cd944da644ddddd2
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: d32d6d5eeb28879723113a09a04aac8ec79466cce4e534ee3cf9a29cbf43da24
    title: 600dae25da404c60378eeaddd68133c2c5d3fd4c4646801eb7a590e2a99f990a
    definition: 08eaf83c904f9ded783aa5546ace0ef13e8357821fab25920e65e985c4c48e76
    sections: 07914263fc10131a2493ea23e78f7b661cfcd1292384ef26c6af40086049da31
  element:cli:
    identity: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 071ed5e9e01f128b1d2ea74b8f97331b9ca31e7c94ee97c654a19da4487b2cd0
    definition: 7ac948bce6c2e22107679d440f1b8ae0ddb34960f52600ced01b3a1e1ad2197e
    sections: 6af626dfa4228a487f2ad2ec021df0d3beb2ed8e6a8803af142da79213e7b2ce
  element:collaboration-structure:
    identity: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 8edab7f0c381469c842fc0b70332aeed7ec2a8a7f847c100779425e07899d585
    definition: 904198ae58e244e0f662a7ab371a1e2c407bd4ad6f8f130a2f531080adfa62ab
    sections: 0f2a9fc04ba74cfdcb1bbe58622cb528e7bea771097ddb5ccf2fa9cb292a2b68
  element:command-reference-consistency:
    identity: d8dd3d75e92234d7803b636a53ddf5880a896e7822d7c358fc01167a56bfdfa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: a2f78953ecba4e27f68ad2628167007d998b59a0fb0404eaeeb3643e6e81637f
    definition: f2af96cc4c09567defdd7e379c3ea681a12e36f707647bdfb501e3da2078f4de
    sections: d14ba48c7626f189ad83a935e33dc5b59f3dd64e2ec2b6aff2ab40300b866e25
  element:completion-command:
    identity: 0c8e46fbf8cee3e7aac234711e0fdcf6f9e1f579d65449bf45693842704124d5
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: b6dacdc32542e12ce4883400da1f37570fc297c71dddbfe1d11eb8745ecf4599
    definition: 32afde3ddbd0b08cae24a64ffb57c1d8b3b15da842190e6686c556a84c7ce5fb
    sections: c058f457d1eacd768ea6649c2513c736b852169bba00a1a73eda0752ac8440d6
  element:completion-introspect:
    identity: 1374009876bb4122a0b95d9e89b58a3c59462bb7a9c571e01c0121300b9ff78c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ec008c1a8836b31f9e5230de7cd7d87992e254be18aa2574dd3ca3058b9e3510
    definition: e486977c94c363b476b46091dcec6d326f4fac10eb58a15c21f9cdd1d592e0ee
    sections: 81950513eac92b09f39ffc470eddb7edabcc7122c59dc80ba04f636aa99b1b69
  element:config-command:
    identity: 581fd96082a01af79f6e20d1701b7d02d9770dd75d34d1e996aa9c3222c3e71b
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ca3e4fb40a9be0c7c26cae50599d5e17b828ed8120690082207a0826e769cdb0
    definition: ec9e87548d39a16ee01dead6b4fc2a5476610db5af313373236d310148efb8fc
    sections: ef98fb550d4a0652c8b4b1e412d82de9e70fc3d03ae5abc169da21dd2a458a70
  element:decision-record:
    identity: 8c3ec36a5406b0885af89b87609b4db5b31beb9cfaf47c4cc5b5aa5179d1c809
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e30e7f5233d5989620460bdd41f17f98f0d1a4f902493b7307c99751dbf01ad
    title: 4d9dbbcddd08d7863a3bf70b71f41df9024fc80e15a21ffbbb990e9791428d8b
    definition: 09486f3c19133416dc780839c82be2908a20dd6e89f0dca18688cdcce6030930
    sections: 1285bd5528d9fec5fe3cf1de2bdacf099e5cad3e4f8a6ec1c72c2c81f3dcfccf
  element:decision-record-mechanism:
    identity: 1e30e7f5233d5989620460bdd41f17f98f0d1a4f902493b7307c99751dbf01ad
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: e4957aaff809519790000a80af143d2b5fdf1bdef0c8577c097d37e9f8c0c710
    definition: 1569bb212c97e9ce347eb01f5bd8a904eef8712acb2e6a321d1e08105b536a13
    sections: 4efd6e24ae286c76dcea8853896b812c765debd1f5424fb440a03e83c2e21dd3
  element:decision-record-operations:
    identity: d98e89ad379dda5ba7fcad560a51bd928d9e790862ca8039d30e4ed245e0e7d4
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: c2a7de81db2aab654838f9d80b225fa4f992bfbff727971a1fb4e9fbc164c8be
    definition: 5a426fb6f504e81fa429455a1d92b8bfe702a430de42a0eae31564226a545569
    sections: 4f5cc461d7f5702d22bb6bc712fdf963675bf1b979b9059b46334bb141dfc611
  element:delivery-validation:
    identity: 810d042b7634474e842a6b24234b315e3394f1ad73231faf156e182b8f2f51be
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 180cee4c08f03db82675dba097fe019df72fed505cf40b838169727830e46d70
    definition: f348fd21913e503737f0892ea7f6c5c862cd6d46dafcfb410dada2854cb5a801
    sections: acf488e9f4cf20aa7b9a6b37d124a2a37243790e2d9fd02281069eceb661071f
  element:design-document:
    identity: ff658c58487a68899650e236782e78c1aacb3d0f70cd4982795353772f07cb8d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: aa307100543212222e9be913caedf04e019606bd82c5f0b6ca636ea9bb798989
    definition: 1d7c6d1261c6a543720b62fce22c9c32d76d3daed76deb2701b934d837001781
    sections: fe1d083bb191a6bc20dc33406b0ed1d347b1ae3101ebf7f87c30e98ff8759605
  element:design-exploration:
    identity: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    title: 4ea5956a9f840a6cf74eb2cd8bfc483fdc479049a7d61fa321c92dab3dbb1cfe
    definition: 9201e595bef5e208a0d29e94350ead5959be90bc04507038b55104f8f7d082bb
    sections: 663ea232a312fb66c4a0502f0de82eb60534883c27ca11cea8b4f350ee28b8cc
  element:element-contract:
    identity: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: 2023f07b148b9d0d3e896fca41c1a1780ac671efb8d89feeb11ae2031e72858c
    definition: 19489ee6f28f4ad60b9457477bb3f9b9fbf536a7b9489bbb0122088bd8c64545
    sections: a688aab8038dc1d2d7467d59ec6b9acaba66da46b77078befe6ac728cbb3d2af
  element:element-declaration:
    identity: a1ed483286f16a4d2e913037dcd3c42fe5f79724834d406049b65f4fc975a0e7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: a0eb3962fc2b614abc1695f3089cc5d7b82822fb54da3467bac23466208d9a62
    definition: e9cf6dd723567df9145ffa75251873ef1b5918989a18bd248b0732b192990508
    sections: 6fa0cda5168a7cc1f261eb82ac8c698922b95ef03f84137547cfbfbccc053233
  element:element-kind:
    identity: ccfe1666d514746a8627e3b53265dc51db112520f15c6bff5fa3611941cbe614
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: 9595fd9d7c53792d1d3f90e857dc170d2b9b5411576f89753fc38ffee7ae5a77
    definition: 83ce1e44ba625103cc5e0d743105a136735c6cb54991db8c1f273d4f4c5886ca
    sections: 88a4555fbebda7f58fe4fc632164bb427f2bc3ec7213723d7363966524d3ffa0
  element:example:
    identity: 2e23250164957d519115f2dd253384e487806e87cb3557eb1372b937dff93959
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: c6b2ce7837f7d3f4dc09849711ca94ef7d83fdc6d39014a5607305c55b33bea4
    definition: 9c74cbe9697d9725ad73ae176860c343d69ab5fa204d67b8ef153ec89f8cf212
    sections: 33c4760dcb3a5b10be431ae4f01f6e65814654e25ac5d5baf47f65d8fadfedc8
  element:expected-command:
    identity: d745dc19e17bf0aff97e023515dbd1759b8b3995739e01304ae17b79316c8625
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 0e55e3c2a43171041f1a16d9f2539df73acb7feef86e31223638585bd5ed57b1
    definition: 78af92c3730d9de007bd250df0fc2d0f09e3cbe41380448348542a4815f4641e
    sections: 893ae0cd24e843ac5543acd7538803256b7f03c74dc9571562865caa0a305aae
  element:experimenter:
    identity: 3d2e597c3a9a9cf648fa7f1c77c6203f14fa60b2563fab5df8aad8f5705d5ff8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: d4f82eac168202819b862406f5aee199801adfb0206cdc41a2967f49ab3fe084
    definition: 6e55980c82496722f44caf8eb02dd7d38bc29cf98fdccdcb9107f8e0455a8579
    sections: 5759226587b8d7a3ffa7b676af4e972f0969f9e3486ef75798ad2c4c83918c61
  element:explore:
    identity: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: e3abd89f854ecdf2057ff5efc6248d1047d33d11db8b2ccbec8aedd1c2c45cdc
    definition: 90ee5778307664cc0c79b5450ea360bc4e8655acfc75fcfeab2ade413d557f28
    sections: ebee505593eb44dff2346be60887787b5ff2c452a132b454dfc31466e5277b0e
  element:explore-brainstorming:
    identity: 183bd0d2382233e40d4b0b3a64f8d6e788329a9b110ad5f6749bbc0be4726186
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    title: bafab4d00dd045c46dc85530df2b92c7300b77e6d5cdb5318a303fcb68da0339
    definition: 16f6e552dcfaa9b94380b131547b2ddb62d353854f574cc72f2f9ed10e1b5db0
    sections: 685c7394ac312dc51fb94784b0a662aca3cebf13fb4440b4ef2b9466c33a8322
  element:explore-role:
    identity: 48aca3b2253a00feb85af263f2afdc140498a18b2398162197a08a420b4a5a87
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 1a7fa1b41f8ac15976bfd880124312c8c2719c9b0cccbbd64daf1e7f3fab3af7
    definition: 6f9fd23a1472667c5b769a02202bfcf015d1fb2cd154e90a80f212e43fe77dec
    sections: a2c484351ee145161954117e7768c5fcd39bbd6ec4d96d16c5367bf3d3107c3b
  element:extension-mechanism:
    identity: 3eb4f2bd108dd63bfc8d4c7c58c847e932ffe913e4f54583bb7b0aafeffee303
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 61a8af7c9ddfd63b5250d51ff28c7083f75d8a3720ccb94bebadcfbc5e666922
    definition: ea03ab6b949f38fb437f5e6beca96a4b9da52c4a589275bdf597b33903c5d71f
    sections: 300fe180bad2e7515d5f6fea4e626fb8c6ab98b772865c890345255503546afe
  element:extensions:
    identity: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: e2053fc07ecfd03162a4a046094f3cd2afbaf2a4633ebfc828099f474e7dc856
    definition: 24f22e66f5e1a17baef909aa0870d284b98e2712cf61a9f593441f021413b3e5
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:framework-identity:
    identity: 38657ce1b18267c82f5024c491729a5857c4bb7f0df4c99ac0362bd7f9cd1327
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: 9beb0010a496ed24db7195fc9c50e0d36fff7e0d7096e8da2baf2652bf3f6422
    definition: 5c564235eb0d8086a50190e0eede647b7cfa386807b58b52acd1806bcc40c576
    sections: 717bd5f96bc4647744b30400aa24f02355fafeaedd1d18e94f43cb97a3167567
  element:git-adapter:
    identity: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 64c8299555d5cb7ab864e128386f50321e04b488a77a876164a06351fb306899
    definition: 928911b6a102d09f0948967bcf22f4d76000aae6c0e2936740e305dc8d7c2336
    sections: 39af4a34b6f93e385589fa4bbd94656965c09f0dcbc2fd07af27190eecd6306f
  element:global-config:
    identity: e8a6a84d9db52d9aaef168c824ebe50ff87ff16d7e83af4ceec5cbf158cf5964
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: f30ec7d794f9f3c47465eea300066bbf525f422e02020bc036644d1e93fc5e68
    definition: e54f1a64ecc69dc7c1f4d8489244e836108f5445cc710490e85d16118fed6239
    sections: 56e73f4e4921dbfe6cf0b060a66991ba34baa8c8d65a96bb15e885defcef6956
  element:hierarchical-elements:
    identity: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: e5db0a0edb17504e5d7672d4ee11d8c92121002eff63560bc2f5c139188be413
    definition: 3ddfcb7b91ec270a3d8751d793f8cee9f8a451606ef3aaa4940733720201ae48
    sections: 2bf16e991052394752cea8c173eaa1f5c2fe5a141a91e991bb939473bb3ff6dd
  element:implementation-first-path:
    identity: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 5b5fee6214f25bdc6919dab48ff3bb2edf0eecf2c7c45256d72980770d68eb75
    definition: de177f70080b652ef13bf4d792ab80214b7a3e8e1ddf56fbcaf38e925f1975f3
    sections: c512f07ae1eeeba8b8f7b0217e393cb4f7c662eb7bb9dbefab8c21f1f1152a81
  element:instruction-loader:
    identity: e8ef7763659d2ad1103f8f13214a3827382deda7c42b2e32c067f3f3af3f581f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: bef08875f2d5b572b5b77908d63b0e0b63fcb08e3da33f88fd474c88221dc32e
    definition: 1be44064ac70b5452b92ec2f8de0522e5b607ffdc3034536a813e394649b7a45
    sections: e4712664b31655eb160f77dc09d50f4b2adf3ac7dfda83ae99b5ca457ee4c9fb
  element:intent-first-path:
    identity: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 180571d4cd1a627485655c856bb3725628e0d15ef5bb3cc4c87a2af5280ddf6a
    definition: 53c788c1f51e02bbd6eb4ed37b2b026b0c733ed64f010a1874d0c187bb560ef5
    sections: abdbacd20d08f4d80188f9e6ffb36be492eb5abf03173ebe882d0d6c14d26a20
  element:interaction-surfaces:
    identity: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 4c1dce8c4bdc98e513ae54c5abf04de1a310b195db1c5fb80b04f178cd201d95
    definition: 1790cbb73c86733c8a3e63119ded62d538444b829cdccf392aad3b39f2262592
    sections: bf63aac974f5eb86ad9d3495468ca34b600a6d8e2745a7545871c2cf08674f44
  element:list-command:
    identity: bf2e58a4f76d7d4d7a10ee50991aabe7ad499caf637fea7da7af2f3d296b258a
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9e0c77cb31ada4c07667c8e9d302bff3f9b3b346bfab6e9c84a31d4af0709e60
    definition: f98f5a9cb00a3fbb877af4757ff02bc7fa45a9048ac113cf3f99a4f850d76762
    sections: a9242fd257259e7ab32e980c630caec072d8e6a65d31c88ba7860afeab89be09
  element:mechanism-expression-authoring:
    identity: b93127e33add47fc0994f0bc428b8ba90b70347bc192054838a815343ff1f035
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: 81842e479140a9ec42c99f6e6b953da2b0bf0bf41eef31597506009511f30f29
    definition: f32942624448484f6e0171d869d7c19977a687592e70bd02345ca91bfdc293f9
    sections: e6f135489390f9247e8cff9d73f97bfe8ec7d7267cd1673a6e9141d8a8973164
  element:metamodel:
    identity: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 1e7f0570a1c76d18977e022d8ff4d689eb27c9974ac9d270d039c689abce150b
    definition: 6cbea66c4488bf956bbe55cd7773b1ae30dee2b5988d068da463d7b49e708d16
    sections: d4e8cf9433ed797179da49560727ac5d467973bc45a2d4a26f3ef53ab1e2b4f4
  element:neovim:
    identity: 10ed681bd09542730d9acfe62a1a4e440228273d64bfec911d1227078f60d925
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 3f143896d4a685691679b936d622d0a8473ba7c75e176dd02272830f862c1235
    definition: b028cd4a415a790a4534c16c76c8f869bae77548deeac74fbdc322068f2b595b
    sections: aa6b80e8cab58cfedc76f3c928905f4133695a7eb1c8043c3cf33118787d40a5
  element:optimization:
    identity: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 7822a13c86af94a328998e5d55ea508af0d6f87e7c337d8ebbac02fa9d952f9e
    definition: 18a8c2a96f5d9131bb2d676eb7495c8c9c7ac6ff3b78e69d31f99c4845fafff6
    sections: 6d0147e184837a97e40362cdc8db0615b5218fdd67f3b0339b7355486bf95a0b
  element:optimization-execution:
    identity: b61746a667cd2a7d2e6876da6e7cde79f6ba6a78873e4774a33c833b0d1c1a20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: c630d9512aaa63817bb8c75191c8a06c9873cc897166836c52a8143b3d8c60c1
    definition: 9da80c8f7faf1e3a01a29d66ed82c2f2e303a10228066d1e75b729e03af843cd
    sections: 8247db18a0834417c4a1e967d325c9d50d25bd4e5d07d8984ae5eaf3a9d117b4
  element:optimizer:
    identity: ec3070a22a384ffbf681f211b09160ce00d6ea014adeb6621565a8b9b392eaa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: 0cf7e95b1dd25eda5eabdb6d4b8298070df4245e506c4d490bbffb4476318524
    definition: 411a7e2a888f7e630ac4b59171696a94aec4c0fffe095c433a52bd606a4cbd1f
    sections: 5039db6ef91a2d1b98f7d99a87026340853db6fe5de938ce655345475e663460
  element:optimizer-findings:
    identity: 7f4c82aa510eba4735afc393ee7efead54a4788349d323f3921d5e6cc00bbdc7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 359ef1e5427700070bedcc2588cded3f517f968fa0f0d5cb1584b33df4873f2b
    definition: ee8017bf1a88eb5ded594eb6ad60a53bfdcc1455fecba55562f56fd7d82ce97d
    sections: c3652715623eb2aa8f89e516169f12be1ab661a827dc7b1c948bcd3ff973e938
  element:optimizer-protocol:
    identity: 80b7f64bd3a88746456715ae8fafd8c570e72564d196e9feaa0b11027748cd9a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 85e3e20442ca2f809f9f0ffa1b9775470cac2f563afa0b833dbbd58fc14c7147
    definition: a2580842ca94fa2f87dd5b1d5fd857ca88d36362dac4d1261ea98368cded4b12
    sections: 24734e19661590e09170ff2136292f4faac67ebd62129fd5412af8a6b92ee11c
  element:optimizer-smells:
    identity: e16250db14760d53dba894fa70e9624dfbb833a66a57c9b6cc5763e765199b7a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 9a448a779d102293f3c36ac659fa999c8fc05ece5aee288cb5a20a93a0fa5172
    definition: 1bce3b1da560f368d6404334310248c89e64a4c43b74cef9a5f311a3b3d124a4
    sections: 3bebb6d4aa97e3cbe534f6b1df62c186bd6280a072ad765ef852bb1afe7f5ee0
  element:participants:
    identity: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: df7357f6075de61f97ca0bf7d0b33f59eee1e431c85e2a02da41aa1a9dfa57dd
    definition: 32c3a2b5d51ac9204165969f3a8ee0237196d855e2d3499e0186431b865e3016
    sections: 3e58a2caade6651aea0bcc39023ab139a706afbc3f73af0d157dda4caf8f7813
  element:post-propose-validation:
    identity: bc06a1d2bb8565fd989e0e7dd6bf2e82812d50264ead707f276c89143a71153c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 28648d23325cd9c9917c6d262b939e51f3e67ce37ab3707fb72c12877efa1a3b
    definition: dbe1dbc13ff41438bd6861a2a862d52719613e3a4f6c621a3758f1edb2d70617
    sections: 1ec0261c6704bc13064f84d10d9ae74b5b11509e4dadcaa82ff2c9057836efd4
  element:project-build-role:
    identity: a83cf71f743b26e362a1750f00d5e09a6d395070f34b9700dc0e3eecfa4cb423
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 210a9ee9fd800181be408285acbed8791006e5edc9139b2b4443b7a06473e997
    definition: d9281199e493307ae66ce92136a8f30a169c329f6cf8e6133096e496af14dd6d
    sections: 2dd45c446df18469f8681e016ac0c03874abbb28c937625b548bc11a44dc9ced
  element:project-config-loading:
    identity: 12a918bd793ae4076a2bf33387ec81b04ff67c7c37d5db77f0f8d282d98c0e8d
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: 21f4ff0974fb77299d7675de0e7f2e5221205a7bcfe1ff136d9c0e61f6ce87d3
    definition: 39e748d84b1706787dc067400a4ef684bb9b462c6dac03af317025ed92a2be30
    sections: 0f840a378df1b3a5a531c6519dca014ae5bb5b233be9f82ccf33fd60c3fdce0c
  element:project-config-management:
    identity: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 747b4a31bd3c8089ac987f65138b02462469da474d517e0866e6ae05356c3dee
    definition: 415dd80417b50536d7beb29af3b16282388d06658e30a34d20f66732bfe4bb68
    sections: 27d4e62f0342771ec5a843fb12fd4232158b9323f46cca97726a4d45a60a0085
  element:project.root:
    identity: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    kind: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    parent: 74234e98afe7498fb5daf1f36ac2d78acc339464f950703b8c019892f982b90b
    title: 3d275a760b7854fcfa8506d12261693b8490cec12e3e38d155781db83888e7de
    definition: 57575347debfc35c0b6ec8d63c949f76bf7ad2ff5a722151a36e1fc3ba70b912
    sections: cffa0df7594818098bbecc6907440c5268ccf52ac5c59f4e3937d215b979d9f1
  element:proposal-document:
    identity: eee93097cb25d87c8f39236f2e439064a1b0cbaa3223b40e1b6bf0e7476a50f3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 00c063f76f0bddf495f4301c3bf53e9825ce8a6378b7ca65f34ade1ecb3da71d
    definition: 54c3ec5c9c3722cbe9dfad983d6a7afe5d767d6aae0a8bbbe83f97a2cb14d195
    sections: bfad4a5cd1d7e1387369a12ab8a46dfdad94a6cddda4250507d184484a2b7bcc
  element:propose:
    identity: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: b52be7b2543459b0b82084b6b7b9c91e0e77bab1af9fb64ec1e5a67ae30ca46f
    definition: 9e8b5117914f2f0d00bc2e3039f9274434e3c54d2abdbc513b7b6773b822ba6a
    sections: 0e281710b07a630dc938b6e83fb0eea75f24c84ffd90a40af5d0131fe5b5bf3b
  element:propose-role:
    identity: bdfb15a27b19f22203d2a994e42dc552c0b96a5a12092bcc7fa7f29f9569b285
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 370d07974fbc0308f49734f29e2754c8baea9e3fab81cc4caf4c4d5009d41371
    definition: 003c562794c4d76b116899085d3059ac0d52937a4a0caea3377566591b66179d
    sections: 3fd569f96c9ff8cc474554d7c8d4a48a0a81db860ed20b5ec04588ce1c86d8b6
  element:propose-workflow:
    identity: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    title: e88408199703a497abfd691c279a7338245375440a416880ab31838d322f4c5b
    definition: 8df984a790565e8f6dc98987c077a0ec639f8f5e38930cc0bc9ca7401ad27dee
    sections: 991d244fe094996e40590075e5214baa6a86fd2c59277c2090761a40d74a070f
  element:quality:
    identity: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: bfeb28708d3d10ce90b88d45a0793885f315c9cb1e4cfb2b6fe3b0a870aecb96
    definition: 57ac0c1346504296e12dacd2c957ddb92427c9982060b57a40bddebcacb1833b
    sections: 6307a0a77b7ab770209d628c8d7d1cb49a1bb01879f5907b97c14f2cb4011a71
  element:quality-aware-instructions:
    identity: 27d7950bff7f15288825d8208119746baef0336ff1e86a5010451ef0c7eb034d
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e64914166be4581f8247b3065a5d0f68023ad8cb877fa1b417d13cce272fb53f
    definition: 830c7f1c911b0f1c7e15dfd256995f875ced65e3d773a4a2bc09945ef60db737
    sections: 58cfd4457f1530359fbf486ef315a8824b70fdba447ddaa3103e35e660d69929
  element:quality-cli-gate:
    identity: 04b097505cda97bb6aa3ff2b36e83faaa1ea2d33408d6be5e11c27575026ee0d
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 28812498c8cf3c2d6e33a67b36b735e49dc45dafc50468d85c3412fc45141a11
    definition: 8301e5fd5973274ea8819768b71f83078bc716ecfba2eeb05206b8759592c1e9
    sections: 23d020143278b8bb1612f6443eb735773bf9aedb71984332124402f0d8e5d170
  element:quality-execution-model:
    identity: 337ad23304834e246da6a6a82b51a160fd43918b8007df69a26a181df27180f0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: e12cdabd86213052a488f125050ecbc8fb8bd600ddc4066b333a8e06428e9fa1
    definition: efcc3aaaf0ba3b04fc5216477eb4dbc46f2297e4857c2acdcb53e4a54770e932
    sections: d97b387e5158aa4d55158fc9c49dde10fe98233383fd150627faac54fbda3774
  element:quality-orchestration:
    identity: 5189a47ae101effef39301bc8f25880c726b7cd0f9771d3af27bf77101590d51
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: eba95ec2f43d9e0374ff0c7f358a2dbef653835567b3f162ec388df4701139cd
    definition: 1ad9cc91afbcf83de900b979400fbfd96e263377be083b77f46d96394886ce67
    sections: 3721af8a2b15d41911e7f60eddbb1ed6079540302e76cadc4585c329206b3c11
  element:quality-writeback:
    identity: a818b47858a6ef29f08a6750fa8576b836fa26f70e2556153cc163ac97a93284
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: a4462a8712669318b61f0b3580dd6ac7633d4d3fb1278aa5c6280e9ab2310b30
    definition: 9f15a22dd88e65868c9e3beb22dbaf3487d6d61fcdfd24dddaa87d3e49504073
    sections: 2fc1108ca0614edda576e5a54d8e37b7914f2540ea2e98ce97c9a1b0188fee97
  element:realization:
    identity: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: e5ec28c57ff60eae560321c3fabf785de38dc252908cc1a067721ca51fd1e966
    definition: d5075d167f4cd64111d7258df288a1c94aaae6a5f461a6e2c67173f98239969d
    sections: fb49dd2c8f60cf741d7e47a39ece7eb9d22eb86faf271cb6f33c52ed37bf4ed9
  element:realization-process:
    identity: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 3df6ae8d312b66369e8fc0ff1b46bdc39252d389d0bc158406b28fe0e252c628
    definition: 90615054d0d9d032a27148092fa6acfa7afd23dde2d3ae7f63bb5975ae2d0d34
    sections: 5b5feef7113ed5115b57b062f8ed4381cdf2b4e9507ce7c916043f92a01a7292
  element:recovery-protocol:
    identity: 314d6a2218afe0bae40aa0de7e1500c09b7b62cbdbd794502ba8c0a7b75906a9
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 5cf0717ee17672fff4ca81bc8f62f767b6f93e9e860b2bcb022a6ec2aece93c1
    definition: 38679204d4b2e5e7142705d5468c20e6e9952b6f12dca08b61d8c93e840ff7e1
    sections: 91a9a5425add4427af61c202d89969b4053c5c1af3cf38bd5458561ae17b9b6a
  element:references-home:
    identity: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: d0fa4578bfa36d254f0af7a10dab55622afd341368f3e30d60fc60d18f8706b6
    definition: ef5271e11fca5797a2cdfa8847984c28c92c622157cf27daa181321e764007a2
    sections: 2fb78991473e59ac792372f122758f58ba26587f8ab1dee6e674998b171f2b02
  element:relationship-kind:
    identity: 89ebae5e1dc8a3c5d3d818b674a9518913e45c7122ccad7262b399fb3d45d90f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: bf3643edc17cf5a6afe238606f0799781252f4cb8cdd0450ba34ed73201740bd
    definition: 3b1c32c5c7e68e938e6b29986067a2616c3b428c6cfcb7654a1c338ffe97024b
    sections: 7678be1f2f46f5ddfc0052f82cefa2f46291d39d81df9944fc158c6b3538625c
  element:relationship-semantics:
    identity: d773987b10841f16c711473887117717bd4ea0b3704264488558fd0537801412
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    title: 62d38c742f1bf689fad449d8813600ab37c2a8a4b933f00eadb356a29c5da10a
    definition: f1cb30a5b8eb22841a3eb9e914f010600b17f47f899b8ae9766dba75ae161cc8
    sections: 773c45a657677a9d7643003c866bd65cee56d0f58dcc12514718384c5bc2d64b
  element:relationships:
    identity: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: eea2e4c7bedec689e7b9d2769837cb769252ba373f33b4bb55dbf045542bbd84
    definition: b83aba49568c0ac6d01de59d7bfcb72814ff3d403caecbce046b4c64d663e559
    sections: 4a8e50fd89c16fbb4c6002a2ba9e6bb56e4b517449696c29af9e0dd8a885141b
  element:reviewer:
    identity: 02b93b284a355f07b100886c95994a31e0fe6600d5efcc80d96d4e74ffdba0a5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: 290ed313c738b007c0a615cd7e8c109dafb5a24a2a4da15eaf39ea8d2c2e761c
    definition: 96c2ea9f89cc6a09e7700171070138d081e7c1afdfae40f6e96feaea9256b1f3
    sections: d8d29c25028af76bb517e6007aba61c5e62685428b1392b33801430e8b13412c
  element:section:
    identity: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    title: dba6a7b56cf7083fa449cf5ebf367dc47556f7fc8e450685383e031fe19c3c26
    definition: 99b25d2abb4de2232e4b07aef1e467b4aa936a07f690657dcf39768b352d1fc0
    sections: f35e60134761055be6857f3d2ec53a8d019aa2b68a7d143738f9456a18749a92
  element:semantic-delta:
    identity: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 99e73477a0f8549856185d6c9cdfe31c82c15c331eb424e289dd655dd04382f8
    definition: 27c180fcd3d99796f254c7eaf47288aa5e43ec5067f117ff906f89f0e06e6ba6
    sections: fb2781672e1b0d8afcd3d1b84217d8914259fc98ba8e348913dafdc236a9b7e0
  element:semantic-delta-entry:
    identity: 9f4aba02561b618b97c3ebe9026736a1e8f022e04a9a728a5d0fbf6cb486c840
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    title: d88ab7e14968b638a122375f37457616dc061e762c920b40454315236ca2466a
    definition: dd2f79dbe7a43d5cee6afacaffb650789a5e0b4d3f27e9f81358417dfef5dba8
    sections: 311ada2d48bd4d530fdad13e07e29b785fc1305b723a7c21242801285c9eb5a9
  element:semantic-model:
    identity: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: 96062cf864f95fc786b1ebf3df4c1aff15d1fae59e46225b76299295303fe17b
    definition: 7d1035bc5991712ef2f71738cb75d0d0d3c0577b4cc7211b1ab5afcbb4bf015d
    sections: eb7d6db92722f4684ce8c7ced0d7317825d1f2c5e0d5bc99178a289cd4614d20
  element:semantic-model-build:
    identity: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 4121ad1be5994d0d71d9225be0da6612115a05150e1bd8e263b30395ed147439
    definition: 1fe4fb4a596314e90579f5a0010251125691116b6cc27c92ef51cb797e23ecb4
    sections: 9c478747cbeb76152934696855d3ba77985a5bbfdbde64ada02fb7b4f20a763b
  element:semantic-objects:
    identity: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: fe96cbb3d4460d2f411b1c182b44bde3a890f3e77aca5ecf2981fb0a8ec464e0
    definition: 711945614491d5666d8887f20263303cf09ef1008642e7a9bd44822aa368c39d
    sections: 6474915e70ceccbbc84c0d66bba6dda4d9b2e599b21646056b6d48e01aa37e43
  element:semantic-validation:
    identity: 0f92578bf8c1a00a99b9e39d2418831cb7faf3cb2c2a0c95cd5a555e8965289f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 0abdf819752fc80d8ad8fbdc0ecbf19d4a5430c8add6ddffd6d7ae5ee7ca6529
    definition: 16b949ad3b9eced5daf7b7b5cdd042a6fedaf7d6614a1bf8a68de92fb34a1e63
    sections: 14c37fc6328976091a594b436404a6d50d6b0945b004dc44464ce6c803ed7f73
  element:show-command:
    identity: bb0f88698ec56d5bcd5f8cc69bcd626f1f45033e01ae9303ac6a3c867cdd8c51
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 13a253033e4d147636f295cb394e07003af00b3d3aa417a06130914619c99dfe
    definition: 178651dceebed714d5a345e498a484235486b0cb2f975940295e7c0d1dae41d9
    sections: 17f80a428c8dbab18474ff10488fa0ddcd7b5a2d628a7b665c913fb6571e455a
  element:skill-generation:
    identity: 11fed5e462d14e623b46679a4bb84eac5851be35352138a58a60c48ad636a2d8
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 658d49995ff7e0e11a29cd309ee07ee9fe9d1786ba98d8aedb6ff0dc7d96c923
    definition: 635931e874b4b79c5d7176d048dc3dfadab1fe8a950af6d0f1fc1316db97412b
    sections: ab35ffedce9227af11f321b7c4c2d42809a9adf625d77e39683d3ec329c71830
  element:snack:
    identity: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    title: 89bdc73ad29e6901b6576207b8831bc6f9ca9fcbb318de62fae7054625fed79e
    definition: 1e2e9fb23dfd80f878309f6a9626835289fd30adfdce35bb9720b1319ef82e71
    sections: f84cc1d95c02e44afeb5b4cddc6706c3a191087b8393035a4141c38a2601da6e
  element:snack-role:
    identity: 02a3f94a6bac58e2d2e436165b903792f53d1dc71217084be8350fe538ee31f1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: b04071cbe1c1b533e80347c25012742aced6a7f282d42b847d1ee9e37d10affc
    definition: c0327a8079e495f47dc00a5f7a07097aabe7789ed5457f6a7626a2966a82792e
    sections: 73c126af51a159708ede6f390a5dfedf5f0cf72f5c1d3b48627751f6c80d2d94
  element:snack-workflow:
    identity: 301e19f2187381838253cefad8dd02ca81fa0f8e1ffcdc215c6e8fcb3314bd1f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    title: f777e78628762f79b25cacf21e612731a495f965d0dee14c44e9f4fc1b71ac2a
    definition: 89f6beee31a7a91a32e562ac118f2d0793d42f462e164476f958e73b55669778
    sections: 3fd69cf60a61b8a4232a95451134fa2b72eb94d78e6df11f42089050d1cbc430
  element:status-command:
    identity: d28ed6e50ff60282496f2a27f28fd5c9512c6ed968936da36cf8a7550cb4cdcf
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e4d1860e4a7c519451132166357ad4f19a381b623e8cdb341a1b65bc1f7dc84b
    definition: e7a72a132ae604f5da145829e5fff9753c3ceffaabf0f1c2ee6fcbbd34e7265a
    sections: c925e32c8585dfcf97a94cd1522045477388ad8dbef18a6f0432cb97b7a7341e
  element:subagent-generation:
    identity: d19dcb4ac6330c0eae394dc8a43a76c2488eb43eadda99b1e10df572be1076db
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 55f2f003af53e724ad8905277ec7d8483ffcf701f61ec798358b99bf399010d4
    definition: 57f73fcd6108783380cb473b9f645374d0f9b94bdf7d708c35672c58a4bfd327
    sections: e713980eff22f3729e680e06b667a81bd024fa602f805ce4366e6b34de9990e6
  element:subagent-self-read:
    identity: 90a3be9d76b1362ef33dad0ef6afaeb2252f84657778d421f42dd6c74539753b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: f48f6a15fb824c79821ec79213d31d2269e84e641acb20145766d2cb97a5c5ab
    definition: 4036f9d5f81438f3cd8b3f8270e8d154a9dac3af615c14c5c9e6907e53a19aeb
    sections: 3a1f21c8f91488bca102948f71aacbe36c2a1095f0a268775a70971eb188c1f6
  element:subagents:
    identity: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: 40b770b5e2d8888cf9f44e3aad0b4a441a3458bf5e4f24865abe38413b4d566d
    definition: 3feb5ba585bdb60bb3ef4099172e8751d27cb16929ec35b373a08139b5b6b6d7
    sections: 2e9bc81d833a3e20d14a07331e635c8c87cf54f1e75f0f5b774857c7e88bb21d
  element:task-decomposition:
    identity: af4c7845e2e0d4c272b6e05635b813b3684cc24103fd58d5377edb88126b9c3a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 61014f38edb0fb219c2901ef3c87b296c17d760fdf4b94c182d14294f2bd1815
    definition: 365d817c942e6b857b062a73a91828ca2c349f45ff9ff914a0798091e66c1f3e
    sections: d101eaa2503a8e07af1a986e19da0538a8c40674776ca2c014e5672e9e621c29
  element:tasks-document:
    identity: 9a2bd4973f992690db946a2667ab6fd548b8fe710170f4e071461cfe61eb52ec
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 624b598f19ddf234489891174b73af316b76e198ed8b9ef9fc3d25881ec85cd1
    definition: ec442466ab57d573fcd70a8761348fad24a6bcfdf39a24783fd9576ecbcf9a83
    sections: d7fc08d8bdcaec6676b80e655d58a24e7237013245a488c24e9fb840946cfeb7
  element:tool-invocation-references:
    identity: 1f4db3f1da4f92b4539d190dcfb5d85ca955edddb88946f90a2ba6f0c6129745
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 7f00aa69d6aba75bf0b4833bbd9d2630f3d801c9ae0bb79d67a3730bc052cded
    definition: 0f88fed3ac3441b571ddd2246dc07dc9fe52056b95945f049e50878f8acdbd55
    sections: 29aec098d365e79137404da03aa6f8304fdc9f028e68de0b750900a69b6aebc1
  element:tool-paths:
    identity: dd81b99e2b85f789ad68f6e07ac514c19a050a01c239d9657c00040f7ff97ce8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 3472c2450b6f7b0240eba0573e473f13f8970dd20a68ad1857dad069502f0600
    definition: ebd62834394dd7741a52b1957348fa4a55dc091467f7263c3882b1bcf5544589
    sections: 376212c5ed4d51fe6a00e0e439d89fad734e9e865e3f6e816b3b986868fa24fd
  element:user:
    identity: 3190d261d186aeead3a8deec202737c7775af5c8d455a9e5ba958c48b5fd3f59
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 3ff564cde918a018d17ffe15357b04fcfd8ae7d238e011ea841b43535546a20f
    definition: ede867d61480df716a2ce23b1ad8042dc9d44c7092d726bce628f49840872c13
    sections: 24ab519c4c94700ebcee9148890e9002c1f048dc3372207869c52ee6710de9dd
  element:validation-commands:
    identity: da5309333ed02fdba9c20c7f4f9f7fcfac87878c5299adfa155e9c896427ce52
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 4cb55e180d5f75c18b1790be95009ef2473f78fe4b3a2a4e99ddc997ba90019c
    definition: bba9473047c7c7bdc65fde87306012a33fb7b1c2563cecbf8cc827f4548ca220
    sections: 44c37f81d83258db94be158275e47cb7c4f0305472b02bb0712fca1ce3659e31
  element:workspace-init:
    identity: 58480888b99ca6de2cf3d3811a9357e6af5338483b33188f9ae6da369b23d1c1
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 1c83025d79cf22e8a80f36fe90e5a8413b125667dd2ba4941936b40b3f1a8bff
    definition: 1fd311a9d46fa1b4e88fc8aef947056b9b297a1a70fd9b6bcccc6988328ffeba
    sections: 5b38fba1032cfa21443c9c2e7b75fdd5a5439438dbf99f7e58d667780c7018e3
  element:workspace-init-update:
    identity: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: deeec319f70e9ad11895722fd6f78db49c3474feff408456d506982cee8db616
    definition: 5654ed12d8faf8047fe5495fc52a9f7292d20a39247d18f26986a2aa17131753
    sections: 4dcb1528050191affd36913992c2252844ae5dab2f540f476ef6273d7a6b0520
  element:workspace-update:
    identity: 567a407f54293dfe6e9a1d71ae85e574b3f25de5142433c540a8a4ddfbbdf350
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 2c1dd85420d4e9602fd305721eda76cfe48ae82b5b1b30384d60e46d83b27133
    definition: 79c9fbf86ad56f21689fc2678f92d465cef224a9ff12b9d06ed3502b8922572e
    sections: d387c7c7d131bdbb2f22955f719bedac7e70275a83c64636079d2d0525f8abc3
  relationship-kind:constrains:
    identity: 8d9b7f801636fda4cba967b73b900e0c927c2a1ad0f0f847cb7dd1b5e2f909eb
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:extends:
    identity: aadc5e04ec0e928d8a48193536aa1f90fd8502d49ffed06eac2f13f8e013a510
    body: df61beecbf6198400469022404d1b509c9431e0f8e5b08bebdf75d7573e62ed7
  relationship-kind:invokes:
    identity: 72887034afc431ffb213370e6584ee4ca573791072eec808d07cfe9f48c52c30
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:precedes:
    identity: c86196a0d5ffa587fa181c82838d980e9096d8411006e2edc196d2f29b49a951
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:produces:
    identity: a5819895c05400faf7253f8fc1a2feb4f06554cf7cb084ee7f4f356625ebbacd
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:responsible-for:
    identity: 780fce9f3468a6690b24d46cfdeec228be02457ff8358b137d843e1ea0709a8f
    body: fdafed1b243be9f2e3b49e17ececea176de1e3730f5a342e7e9de7c4f2a812df
  relationship-kind:validates:
    identity: d9429084e2d9f3264efc764dedf56e5db8a39f72db3230610f92d1d950cc7076
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  "relationship:agent\0invokes\0deterministic-operations": {}
  "relationship:apply\0consumes\0change-plan": {}
  "relationship:apply\0consumes\0semantic-delta": {}
  "relationship:apply\0precedes\0review": {}
  "relationship:apply-role\0responsible-for\0apply": {}
  "relationship:archive\0consumes\0agent-exchange": {}
  "relationship:archive\0consumes\0semantic-delta": {}
  "relationship:archive\0invokes\0deterministic-operations": {}
  "relationship:archive\0produces\0semantic-model": {}
  "relationship:archive-role\0responsible-for\0archive": {}
  "relationship:change-formation\0consumes\0semantic-model": {}
  "relationship:change-formation\0precedes\0change-implementation": {}
  "relationship:change-formation\0produces\0change": {}
  "relationship:change-implementation\0consumes\0change": {}
  "relationship:change-implementation\0precedes\0archive": {}
  "relationship:change-plan\0constrains\0apply": {}
  "relationship:change-realization\0consumes\0change": {}
  "relationship:decision-record-mechanism\0produces\0decision-record": {}
  "relationship:delivery-validation\0validates\0framework-identity": {}
  "relationship:design-exploration\0consumes\0decision-record": {}
  "relationship:deterministic-operations\0consumes\0change": {}
  "relationship:deterministic-operations\0consumes\0decision-record": {}
  "relationship:deterministic-operations\0consumes\0semantic-model": {}
  "relationship:deterministic-operations\0produces\0decision-record": {}
  "relationship:deterministic-operations\0validates\0semantic-delta": {}
  "relationship:deterministic-operations\0validates\0semantic-model": {}
  "relationship:explore\0invokes\0decision-record-mechanism": {}
  "relationship:explore\0invokes\0deterministic-operations": {}
  "relationship:explore\0precedes\0propose": {}
  "relationship:explore-role\0responsible-for\0explore": {}
  "relationship:framework-identity\0constrains\0workspace-init-update": {}
  "relationship:git-adapter\0extends\0apply": {}
  "relationship:git-adapter\0extends\0archive": {}
  "relationship:metamodel\0constrains\0hierarchical-elements": {}
  "relationship:metamodel\0constrains\0relationships": {}
  "relationship:neovim\0consumes\0cli": {}
  "relationship:optimization\0consumes\0agent-exchange": {}
  "relationship:optimization\0consumes\0change": {}
  "relationship:optimizer\0responsible-for\0optimization": {}
  "relationship:post-propose-validation\0invokes\0deterministic-operations": {}
  "relationship:project-build-role\0responsible-for\0semantic-model-build": {}
  "relationship:propose\0consumes\0decision-record": {}
  "relationship:propose\0invokes\0decision-record-mechanism": {}
  "relationship:propose\0invokes\0deterministic-operations": {}
  "relationship:propose\0precedes\0apply": {}
  "relationship:propose-role\0responsible-for\0propose": {}
  "relationship:quality\0validates\0change-implementation": {}
  "relationship:quality-cli-gate\0consumes\0agent-exchange": {}
  "relationship:review\0consumes\0agent-exchange": {}
  "relationship:review\0consumes\0change": {}
  "relationship:review\0precedes\0optimization": {}
  "relationship:review\0validates\0change-implementation": {}
  "relationship:reviewer\0responsible-for\0review": {}
  "relationship:semantic-delta\0constrains\0apply": {}
  "relationship:semantic-model-build\0consumes\0decision-record": {}
  "relationship:semantic-model-build\0invokes\0decision-record-mechanism": {}
  "relationship:semantic-model-build\0produces\0semantic-model": {}
  "relationship:snack\0invokes\0deterministic-operations": {}
  "relationship:snack\0precedes\0quality": {}
  "relationship:snack-role\0responsible-for\0snack": {}
  "relationship:user\0constrains\0agent": {}
  "relationship:validation-commands\0consumes\0decision-record": {}
  "relationship:workspace-init\0produces\0agent-exchange": {}
-->
