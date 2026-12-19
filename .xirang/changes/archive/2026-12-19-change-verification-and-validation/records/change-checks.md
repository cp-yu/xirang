---
entity: confirmed-design-record
change: change-verification-and-validation
semanticModelFingerprint: 88cba9cd3100c789efb27c81347a4cf52334679cc8a27d9958ad78fb1a222b46
---
schemaVersion: 4
context: change
relatedIdentities:
  - post-propose-validation
  - apply
  - review
  - agent-prompt-guidance
  - validation-commands
  - arch-validate
  - candidate-commands
  - design-record-operations
  - explore
  - explore-brainstorming
  - references-home
  - propose
  - semantic-model
  - change
  - skill-generation
  - agent-workbench-projection
  - internal-subagent-generation
  - design-exploration
  - tasks-document
  - design-document
  - propose-workflow
  - reviewer-protocol
  - optimizer
  - optimizer-protocol
  - apply-workflow
  - tdd-checkpoints
  - internal-agents
  - extension-mechanism
  - change-implementation
  - task-decomposition
  - command-reference-consistency
  - deterministic-operations
  - cli
  - expected-command
  - semantic-model-build
  - project.root
  - framework-identity
  - quality
  - apply-role
  - apply-quality-integration
  - completion-command
  - completion-introspect
  - project-build-role
  - authoring-conventions
  - design-record
  - snack-workflow
entries:
  - identity: use-existing-engineering-knowledge
    nature: normative
    decision: accepted
    content: |
      用户确认：息壤应当让 Agent 知道在什么目标、约束和项目背景下运用自己已有的软件工程能力。讨论 Change 过程中的检查指导时，以此为原则。对业界已有的通用工程方法，优先考虑如何让 Agent 调用这些知识，而非由息壤自行重述一套简化的方法。
  - identity: terminology-across-change
    nature: normative
    decision: accepted
    content: |
      用户确认在 Change 生命周期中，根据判断依据区分 Verification 与 Validation，按实际开展的工程活动使用 Review。措辞应直白、达意。
      Verification（验证）通过客观证据判断工作成果是否满足规定的要求。Validation（确认）通过客观证据判断工作成果在预期使用场景下是否满足用户的实际需要。用户同意方案属于设计决策，判断方案能否解决问题仍需证据。
      Review（审查）系统地分析和评价工作成果及相关证据，识别问题、风险和不足，形成有依据的判断。一次审查可服务于上述任一目的或两者，两种判断可共用证据。例如对 CLI 精简索引，核实索引完整、准确且省略正文属于 Verification，核实 Agent 实际使用时能否以更低成本正确理解变更范围属于 Validation。审查设计、实现与使用证据可同时评价两者。
      check 可作普通动词核对具体事项。reassessment 可泛指重新评估，修正或优化后的独立复审归入 Review。现有 validate 对制品结构、引用和模型规则的确定性校验属于 Verification 中可机械执行的部分。
  - identity: why-verification-misses-cases
    nature: informative
    decision: pending
    content: |
      用户尤其关注当前指导是否缺少能让 Agent 想到相关工程方法的业界术语，也认为既有指导对自主判断的限制和项目上下文不足都可能参与其中。三者可以共同作用。混选漏检不能单独证明哪种因素起作用，或证明改名就会改善核验结果。
  - identity: separate-activity-from-collaboration
    nature: normative
    decision: accepted
    content: |
      用户确认：在 Change 生命周期中，将工程活动与协作关系分开表达。优先用业界已有的工程活动术语说明做什么，用检查对象、角色与独立性、发生时机说明具体情境，不为每个流程节点的检查另造概念。主 Agent 与 Reviewer 可运用相同的工程方法，独立审查仍须独立判断。
  - identity: core-terms
    nature: normative
    decision: accepted
    content: |
      用户同意将本次讨论的 Change 检查用词收敛到 Verification、Validation 和 Review。Check 与 Reassessment 不再单列为工程活动概念。用户要求先定义好用词，再调整现有 validate 用法。CLI 的用词决定见 cli-check。
  - identity: terminology-in-use
    nature: normative
    decision: accepted
    content: |
      Agent 根据用户确认的 Change 检查术语、实施指导读取范围和 CLI 改名推导，已向用户说明且用户未提出异议：同步 CLI 命令、帮助、补全、文档和生成工作面，所有当前消费者改用新命令；只在相关处同步 Build 使用的命令和共享指导，不改变 Build 流程本身。校验语义与复审机制不变。
      用户后续同意将 review-activity-names 与 review-contract-names 中列出的名称一起调整，取代原先保留这些配置键和协议字段的决定。其余协议不作术语迁移。
  - identity: cli-check
    nature: normative
    decision: accepted
    content: |
      用户确认将 CLI 的确定性校验动词统一为 check，中文称为“校验”。将 `xirang validate`、`xirang arch validate`、`xirang candidate validate`、`xirang record validate` 分别改为 `xirang check`、`xirang arch check`、`xirang candidate check`、`xirang record check`。保留 `xirang config check` 和 `xirang extensions check`。
      命令通过表示满足这次执行所覆盖的确定性规则。完整的 Verification 与 Validation 仍需结合各自的判断依据和证据。
  - identity: implementation-guidance-heading
    nature: normative
    decision: accepted
    content: |
      用户确认以 `Verification and Validation` 组织原 `guidance/references/implementation/coding.md` 中 `## Guarantee check` 涉及的判断指导。按 Agent 作出判断时需要的知识组织运行时上下文。优先融入现有指导，不预设新增文件；只有确有可独立复用、按需读取的专业内容时再考虑单设 Reference。代码设计留在 coding 指导中。
      Common 提供基础认知，包括 Validation 定义。各阶段提示在作出判断时说明目标，必要时读取专项 Reference。通过共享片段保持相同指导单处维护、按使用场景交付。独立启动的 Reviewer 和 Optimizer 要从自己的入口获得判断依据，不依赖主 Agent 的上下文。
      Validation 从 Explore 开始，在 Propose、Apply、Reviewer 和 Optimizer 的工作中继续使用。针对实现的 Verification 供 Apply、Reviewer 和 Optimizer 在各自职责范围内使用。
  - identity: validation-starts-in-explore
    nature: normative
    decision: accepted
    content: |
      用户明确要求将 Validation 贯穿项目周期，从 Explore 就开始考虑用户的实际需要与预期使用场景。用户指出，相比之下，针对实现的 Verification 范围较窄，在 Apply 产出实现后开展。
  - identity: cli-check-compatibility
    nature: normative
    decision: accepted
    content: |
      Agent 根据 `framework-identity` 的 CLI 向后兼容边界和命令统一的目标推导，已向用户说明且用户未提出异议。四个改名入口直接替换旧用法，不保留 `validate` 别名。
  - identity: validation-of-semantic-model
    nature: normative
    decision: accepted
    content: |
      用户确认息壤中的 Validation 评价用户意图是否得到了忠实的表达与落实。主体措辞：“Validation evaluates whether the user's intent is faithfully expressed and realized.”
      表达覆盖 Semantic Model 和 Change：模型本身须忠实、完整地表达项目用户意图，Change 须忠实表达本次演进意图。落实覆盖实际项目成果：依据实际使用证据判断项目是否真正实现用户意图。即使实现完全符合模型，模型遗漏用户要求仍会导致意图没有得到落实。用户所说的 Solution 指 Apply 形成的实际成果，不能用这个词统称所有阶段的判断对象。
  - identity: standalone-philosophy-definition
    nature: normative
    decision: excluded
    content: |
      用户不采纳在 Xirang Philosophy 中新增第 5 点、单独解释 Validation 的提议。单项工程术语的定义不适合独占一条框架理念。
  - identity: agent-responsibility-in-philosophy
    nature: normative
    decision: accepted
    content: |
      用户认可将 `guidance/fragments.md` 的 Xirang Philosophy 第 4 点改为：
      “The Agent helps the user clarify their intent, expresses it faithfully in the Semantic Model and each Change, and realizes it in the project within the user's authorization. The Agent distinguishes what the project is from what the user intends it to be.”
      原来的编译器比喻侧重 Apply，不能概括 Explore 等阶段的协作职责。第 4 点明确 Agent 帮用户澄清、忠实表达和按授权落实意图，并将最后一句提升为区分项目现状与用户意图的原则。第 1 点中体现编译思想的表述保留。
  - identity: implementation-evidence-in-semantic-foundation
    nature: normative
    decision: accepted
    content: |
      用户确认将 `guidance/fragments.md` 原 Xirang Philosophy 第 4 点中关于现有代码的具体约束移入 `Semantic foundation`，主体措辞为：
      “The current implementation provides evidence of how the project works. The Agent MUST NOT treat it as authorization to override confirmed intent or the Semantic Model.”
      当前实现提供项目如何运作的证据，范围不局限于代码。即便用户指定已有实现作为 Build 或 Snack 的依据，授权也来自用户，不能由现状自行推得。Philosophy 第 4 点表达区分现状与意图的原则，Semantic foundation 规定证据和授权的边界。
  - identity: validation-guidance
    nature: normative
    decision: accepted
    content: |
      用户认可 Validation 指导的以下主体内容，放置和触发方式另议：
      “Validation evaluates whether the user's intent is faithfully expressed and realized.

      When evaluating the Semantic Model or a Change, assess whether it accurately and completely represents the user's intent within its scope. Look for omissions, contradictions, and unintended constraints.

      When evaluating a proposed approach or an actual product, assess whether it can or does fulfill the user's intent in the intended context of use. Base the assessment on evidence appropriate to the subject and the decision at hand.”
      依判断对象区分意图的表达、方案达成预期的能力与实际成果。各阶段使用适合当时判断的证据，由 Agent 选择专业方法。
  - identity: explore-validation-and-feasibility
    nature: normative
    decision: accepted
    content: |
      用户确认在 `guidance/skills/explore.md` 的 Design loop 第 4 点开头并列呈现 Validation 与可行性评估，主体措辞：
      “Validation and feasibility. Before recommending or adopting an approach, independently assess whether it would meet the user's needs in the intended context of use and whether it is feasible under the applicable constraints. Base both judgments on relevant evidence, regardless of who proposed the approach.”
      在推荐或采纳方案前，分别判断它能否满足用户的实际需要、能否在适用约束下实现。无论由用户还是 Agent 提出，均须独立判断并有相关证据。复用现有比较方案、寻找反例、获取证据与实验的指导，不增加流程步骤。
  - identity: propose-validate-intent
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/fragments.md` 的 `propose-plan-check` 共享片段中关于 Propose 的 Validation 主体措辞：
      “Validation. Assess whether the Change Plan and the Expected Semantic Model faithfully and completely express the user's confirmed intent within their respective scopes. Look for omissions, contradictions, and unintended constraints.”
      对新建与修订 Change，分别依据 Change Plan 对本次演进的职责和 Expected Semantic Model 对项目目标状态的职责，核实已确认意图的表达，识别遗漏、矛盾和非预期的约束。沿用按实际影响确定的审查范围。
  - identity: durable-principles
    nature: normative
    decision: accepted
    content: |
      按用户已确认的各项归属汇总：本项目编写 Agent 工作指导的原则由项目配置承载（guidance-config-additions 与 guidance-config-single-source），不为这些写作原则新增模型概念。项目持续提供的 Agent 职责、证据与授权边界、各阶段判断与独立评价要求、测试职责及工作面交付要求由相应的现有 Semantic Model 语义承载，含 `tdd-checkpoints` 移除后的职责归属。已确认的英文措辞及其行为意图由 Propose 带入本次 `design.md`，供 Apply 复用；Apply 可调整实现措辞、补齐关联位置，改变已确认的行为或扩大目标时再确认。此次行为对照及指定模型是本次交付要求，不是所有使用息壤的项目的固定验收方案。
  - identity: guidance-design-principles
    nature: normative
    decision: accepted
    content: |
      用户明确调整归属：以下三项是息壤项目编写和维护 Agent 工作指导的通用设计原则，适用于公共与阶段 Skill、Reference 以及内部 Agent 提示词，不限于本次 Verification 与 Validation。它们不作为工作指导设计规范写入 Semantic Model。用户提出可由息壤自身的项目 Config 承载。
      一、利用 Agent 已有的专业能力。明确工作目标、项目背景、判断依据、约束与质量要求。对成熟的工程方法优先使用准确、通用的专业术语，引导 Agent 在适用要求和授权范围内自主选择方法。
      二、按判断需要组织知识。让 Agent 在需要作出判断时取得与当前工作相关的充分依据。
      三、分离知识维护与知识交付。统一维护相同的指导知识，按阶段、角色和工作情境交付。独立运行的 Agent 能从自己的入口获得履职所需的指导。
  - identity: guidance-config-additions
    nature: normative
    decision: accepted
    content: |
      用户对拟加入本项目 `.xirang/config.yaml` 的 `context` 的两段措辞表示“还行”，另要求优化与其相邻的原有规则。新增内容的主体措辞：
      “编写或修改 Xirang 生成提示词时，优先使用准确、通用的专业术语，明确工作目标、项目背景、判断依据、约束与质量要求，引导 Agent 运用已有的专业知识，自主选择适合当前问题的工程方法。

      按照 Agent 作出判断时所需要的知识组织指导，使其在需要时获得与当前工作相关的充分依据。根据阶段、角色和工作情境交付指导，确保独立运行的 Agent 能够从自己的入口获得履行职责所需要的知识。”
      仅针对息壤项目自身的提示词编写工作。
  - identity: guidance-config-single-source
    nature: normative
    decision: accepted
    content: |
      用户确认将本项目 `.xirang/config.yaml` 的 `context` 中按“同一提示词系统”划分维护范围、列举独立角色的原段落替换为以下措辞，与已确认的新增两段配合使用：
      “遵循单一事实来源原则（Single Source of Truth），同一知识只在一处维护。根据使用场景，在提示词中直接提供所需内容，或明确何时、从何处读取。”
      同一来源可以向多个角色交付。按角色提供完整指导与单处维护相容；独立角色所需知识的完整性由前一段规定。该规则约束本项目编写提示词，不新增面向用户项目的配置项。
  - identity: implementation-verification-test-design
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/references/implementation/coding.md` 原 Guarantee check 第一段的改写，并强调测试本身由 Apply 负责。主体措辞：
      “Verification. Use the Change Plan and the Expected Semantic Model to determine what the implementation must deliver and preserve, and which constraints it must satisfy. Apply appropriate test analysis and design techniques to identify relevant conditions, their interactions, and the expected outcomes. Verify requirements that span multiple steps or components through their combined behavior.”
      依据计划和目标模型识别实现与保留义务及约束。在实现验证中引入 Test Analysis 和 Test Design，引导 Agent 选择合适的专业方法，识别条件及其相互作用，核实跨步骤和组件的组合行为。方法选择并不固定为某一种技术，行为改善仍需证据。
  - identity: testing-is-implementation-work
    nature: normative
    decision: accepted
    content: |
      用户确认：委托 Agent 实施的是项目，包含代码编写与测试。测试分析、测试设计、编写、执行和维护由 Apply 中的 Agent 负责。把实现委托给 Agent，却在设计确认时要求用户决定具体测试安排，与这项分工相冲突。
      Explore 保留影响设计的判断：哪些条件下应当观察到什么结果、如何判断目标达成，以及影响设计的风险与证据要求。保留必要的方案可行性实验。用户明确提出的要求与适用的项目约束仍然有效。
      用户确认 `guidance/skills/explore.md` Design loop 第 7 点的主体措辞：
      “Identify the observable outcomes that would demonstrate success, the conditions under which they must hold, and how to assess them. Address risks and evidence requirements that affect the design. Test analysis, test design, and test maintenance belong to Apply. Complete Contracts, Acceptance Cases and tasks belong to Propose.”
      同步调整 `explore-brainstorming` 及有关规则，不再要求 Explore 预先列出测试复用、增删改清单、指定权威测试套件或逐项分类持久与一次性验证。由 Apply 结合实际实现与已有覆盖作出相应判断。
  - identity: change-stage-responsibilities
    nature: normative
    decision: accepted
    content: |
      用户确认三个阶段的核心职责：Explore 澄清用户意图与质量期望；Propose 将意图与质量要求转化为可实施、可判定的规范；Apply 实现项目，取得足以证明成果符合要求的证据。此处界定质量工作的分工，适用于本次讨论涉及的阶段。
  - identity: current-applicability
    nature: normative
    decision: accepted
    content: |
      用户确认原则：“以当前用户意图和目标状态为判断依据，既有实现与历史决策应根据其当前适用性判断其价值，而不因其已经存在就默认延续。”
      原因是笼统要求 Preserve 容易把历史测试安排逐次累积为后续义务。仍然适用的确认决定和项目要求继续生效；调整已确认的承诺仍遵守用户决策与授权边界。
  - identity: remove-propose-preservation-rule
    nature: normative
    decision: accepted
    content: |
      用户确认直接删除 `guidance/references/propose/drafting.md` 中紧随 “Write `proposal.md` and `design.md` first.” 之后的 “Preserve the verification strategy in `design.md`, including one-time checks and the reasons for retiring obsolete tests.”，不加替代句。
      `guidance/references/artifacts/design.md` 已要求说明如何判断每项改进及共同效果，制品编写流程不重复规定。Propose 说明判定依据，Apply 决定具体测试安排。删除的是流程中预设的测试维护要求，`design.md` 仍须提供判定依据，该部分的标题按后续确认的 design-acceptance-criteria 改为 `## Acceptance Criteria`。
  - identity: explore-acceptance-criteria
    nature: normative
    decision: accepted
    content: |
      用户确认在 Explore 以 Acceptance Criteria（验收标准）替代 Testing Strategy 作为设计阶段需明确的内容。`guidance/references/explore/summary.md` 的自查项改为：
      “Exercise relevant boundary/competing-event sequences against the design, and check necessary experimental evidence, acceptance criteria, risks and semantic impact coverage.”
      Explore 明确在什么条件下出现什么可观察结果才算达到目标，Propose 通过 Acceptance Case 表达需要用场景说明的规范，Apply 根据实际实现设计 Test Case。三者不要求一一映射。用户或项目明确要求的质量约束、影响设计的证据要求和必要可行性实验仍然有效。
  - identity: implementation-validation
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/references/implementation/coding.md` 中第 8 行关于项目验证要求与实际成果 Validation 的主体措辞：
      “Follow applicable project verification requirements.

      Validation. Prioritize evidence that shows whether the improvements in scope fulfill the user's intent in the intended context of use, individually and together. Choose evidence suited to the behavior or constraint being assessed.”
      遵循适用的项目验证要求。在预期使用场景下分别判断各项改进及共同效果能否真正实现用户意图，选择适合行为或约束的证据。即便各项已定义目标均达成，仍需判断用户的问题是否得到解决。
  - identity: risk-based-testing-discretion
    nature: normative
    decision: accepted
    content: |
      用户选择进一步简化 `guidance/references/implementation/coding.md` 的风险与测试指导。框架给出工程原则与目标，Agent 在适用要求内自主决定测试范围、方法和深度。用户特别指出，不应由通用指导以 “For workflows” 为条件统一规定端到端测试，尽管它在许多场景都适用。用户或项目可以通过适用的 Hook、context 或全局提示词要求在合适的地方使用这种方法。
      具体测试手段的选择与实际效果的判定是不同问题。各项改进及共同效果仍须有可信证据，项目明确提出的验证要求仍然有效。
  - identity: risk-guidance-phrasing
    nature: normative
    decision: accepted
    content: |
      用户确认将 `guidance/references/implementation/coding.md` 原第 10 行整段收敛为 “Use risk-based testing to determine test scope, priorities, and depth.”，合并到 Verification 段落中，不单独成段。同步调整 `agent-prompt-guidance` 与 `review` 中针对工作流实际入口和特定风险的固定验证规定。继续要求判断各项改进和组合效果、依据可信证据作出结论，并遵循适用的项目验证要求。
  - identity: pre-review-test-scope
    nature: normative
    decision: accepted
    content: |
      用户确认取消框架在送审前因影响范围无法界定而强制运行全套测试的兜底规定。`guidance/references/quality/review.md` 的主体措辞改为：
      “On that commit, run the tests selected during Verification, including all applicable mandatory tests. Confirm they pass.”
      主 Agent 在受审提交上运行选定的测试并确认通过。测试范围由 Agent 结合风险和影响范围的不确定性决定，所有适用的强制性测试仍需运行；项目可以明确要求全套测试。调整 `apply` 与 `review` 的相应约束。影响范围不明是需要考虑的风险，对大型或高成本套件不宜由框架统一决定具体投入。
  - identity: pre-review-self-review
    nature: normative
    decision: accepted
    content: |
      用户确认在 `guidance/references/quality/review.md` 将送审前的自查称为 Self-review，主体措辞：
      “Before delegating, conduct a self-review of the work in scope using the Verification and Validation guidance and fix confirmed failures.”
      每次委派前主 Agent 审视本次受审范围内的工作成果并修正已证实的问题。Self-review 和 Independent Review 共享 Verification and Validation 指导，Reviewer 独立判断并提交意见。自查可复用对受审实现和判断仍有效的证据；受审提交上的测试要求见 pre-review-test-scope。
  - identity: reviewer-independent-judgment
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/agents/reviewer.md` 的独立审查主体措辞：
      “Use the Verification and Validation guidance to independently identify what the current commit must deliver and preserve within the assigned scope. Assess whether the evidence demonstrates that the implementation meets those requirements and fulfills the user's intent.”
      Reviewer 在受托范围内独立判断交付及保留义务、实现是否符合规定要求，以及用户意图是否真正得到落实。独立性在于形成判断。Reviewer 可以复用经自己核实且适用于当前受审提交的证据，自主决定需要补充的调查与测试。
  - identity: reviewer-failure-analysis
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/agents/reviewer.md` 中 Reviewer 发现故障后的调查指导，主体措辞：
      “When a case breaks, perform root cause analysis and impact analysis. Determine the scope and depth of investigation based on risk and available evidence.”
      Reviewer 识别问题的根因及其对其他行为、组件和使用场景的潜在影响，依据风险与现有证据决定调查范围和深度。具体诊断方法沿用共享的 `debugging/diagnosis.md`；Reviewer 负责调查和报告。
  - identity: apply-review-findings
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/references/quality/review-findings.md` 中主 Agent 处理 Review 发现的主体措辞：
      “When a case breaks, perform root cause analysis and impact analysis. Determine the scope and depth of investigation based on risk and available evidence. Fix confirmed failures with a common cause together. Obtain any missing evidence required by the Verification and Validation guidance; report other gaps as unverified.”
      前两句与 reviewer-failure-analysis 由同一共享片段维护、分别交付。Reviewer 调查并独立评价，主 Agent 对照当前项目状态核实发现，可复用仍适用的可靠证据，一并解决已证实的同源问题并验证修正，补齐必要证据，将其他证据缺口标为未验证。
  - identity: optimizer-verification-and-validation
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/agents/optimizer.md` 中 Optimizer 修改后的评价职责，主体措辞：
      “After editing, use the Verification and Validation guidance to verify that the optimization preserves observable behavior and satisfies applicable constraints. Assess whether the affected improvements still fulfill the user's intent, individually and together.”
      Verification 关注优化前后可观察行为是否保持、适用约束是否满足。Validation 关注受影响的各项改进及其共同效果是否仍然满足用户意图。由影响分析、测试分析和基于风险的测试判断应核查的范围，不单独指定共享调用方。优化前已有的缺陷交回主 Agent 处理，优化权限不扩大。
  - identity: no-default-test-lifetime
    nature: normative
    decision: accepted
    content: |
      用户确认删除 `guidance/references/testing/test-quality.md` 中的 “Verify with a one-time check by default.”。框架不默认选择一次性验证或持久化测试。Agent 在满足适用的用户和项目要求、取得可信证据的前提下，依据回归风险和长期维护价值选择做法。同步调整 `agent-prompt-guidance` 的“可信证据与持久测试取舍”。项目对特定场景的明确要求继续适用。
  - identity: test-lifetime-wording
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/references/testing/test-quality.md` 中原第 10 行的替换措辞：
      “Determine what evidence is needed to verify the affected behavior and which regressions warrant ongoing protection. For both new and existing tests, weigh the additional regression protection each provides against its maintenance cost.”
      分别判断本次受影响行为所需的验证证据和需要长期防范的回归。对新增及已有测试都权衡相对其他覆盖的增量回归保护与维护成本，由 Agent 在适用要求内选择验证与维护方式。
  - identity: evidence-gaps-and-completion
    nature: normative
    decision: accepted
    content: |
      用户确认仅删除 `guidance/references/testing/test-quality.md` 第 8 行的 “Missing evidence blocks completion when the Guarantee check requires it.”，保留 “Without such evidence, report the case as unverified.”
      测试质量指导负责说明如何报告证据缺口。Apply 的完成条件仍要求所有必要证据齐备且适用；暂时缺少必要证据时，相关工作保持待完成。沿用 `guidance/references/apply/output.md` 与 `guidance/references/apply/implementation.md` 的规定，不在测试质量指导中重复设置完成条件。
  - identity: post-edit-assessment
    nature: normative
    decision: accepted
    content: |
      用户认可 `guidance/references/apply/implementation.md` 第 19 行的主体措辞：
      “After editing, use the Verification and Validation guidance to assess the updated implementation, including affected dependencies and existing behavior that must be preserved. Confirm that any original failure is resolved. Reuse existing evidence where it remains valid for the implementation, conditions and outcomes being assessed.”
      编辑前要理解现状、识别影响与取证需求；编辑后评价更新后的实现，不要求机械重复编辑前的检查。保留对依赖、应保留的已有行为、原始故障和证据适用性的关注。第 11 行对 Guarantee check 的引用同步改为 Verification and Validation guidance，其余要求不变。用户另要求回查历史上的 TDD 相关指导及其当前适用性。
  - identity: tdd-history-and-scope
    nature: informative
    decision: pending
    content: |
      用户要求回查 Apply 的 TDD 历史。2026-06-02-enforce-apply-strict-tdd 曾要求行为改动先写测试并确认预期失败再实现；2026-06-06-pocock-tdd-integration 的设计决策 4 将测试质量检查放在 RED 前，防止低质量测试驱动实现。2026-12-04-key-path-and-decision-tiers 与 2026-12-08-guidance-defaults-and-review-delegation（设计 D3 与归档记录 tdd-essence-rethink、implementation-red-residue）改为先确定可观察判据、凭能揭示失守的证据作判断，去掉默认先写失败测试的要求。后者明确未处理 TDD 命名。
      当前 `guidance/references/apply/implementation.md:13` 要求编辑前确定怎样的证据能揭示问题；缺陷诊断尽可能复现、行为保持优化先取得基线，各有其取证目的。测试质量检查时机见 test-quality-before-reliance，测试替身见 test-doubles-and-evidence，接口可测试性见 design-for-testability，原 Element 及命名处置见 retire-tdd-checkpoints 与 retire-tdd-naming。历史回查不产生额外目标要求。
  - identity: test-quality-before-reliance
    nature: normative
    decision: accepted
    content: |
      用户确认将 `tdd-checkpoints` 的“测试质量标准验证”中检查时机由运行测试前改为采信测试结果前，主体措辞为：“Apply 主 Agent 在为目标或修正添加或更新测试后、将测试结果作为验证证据前，MUST 验证测试符合共享测试品质……若测试违反质量标准，Agent MUST 修正测试并运行修正后的版本。”具体质量要求按后续确认的 persistent-test-quality 调整，涉及运行顺序的案例随之对齐。
      原检查为避免低质量测试进入 RED/GREEN 循环而设。执行测试本身可能是调试测试、确认前置条件与断言是否有效的必要手段。允许先试运行，测试结果被采信前必须满足质量要求。
  - identity: tdd-method-discretion
    nature: normative
    decision: accepted
    content: |
      Agent 依据用户对工程方法自主选择的要求和 TDD 的历史取舍推导，已向用户说明且用户未提出异议：在遵守用户及项目适用要求的前提下，TDD 是 Apply 可选的工程方法，框架不预设先写失败测试或强制采用 RED/GREEN 循环。无需在 `guidance/references/apply/implementation.md` 额外添加 TDD 指令。保留编辑前明确可观察判据、可行时复现缺陷以及行为保持优化前获取当前行为证据的要求。
  - identity: test-doubles-and-evidence
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/references/testing/test-quality.md` 第 22 行后两句替换为：“When using test doubles, assess how differences from real dependencies affect what the test can establish.”
      采用 Test Doubles（测试替身）的通用概念，涵盖 Mock、Stub、Fake 等。由 Agent 在适用的项目和用户要求内判断是否使用测试替身、在哪个边界使用及如何实现。判断替身与真实依赖的差异对验证结论的影响，避免以局部验证证明未覆盖的真实协作。例：`test/commands/completion.test.ts:154` 通过 Mock 内部的 `detectShell` 模拟无法识别 Shell，能验证 CLI 错误提示与退出码，不能证明 Shell 检测本身正确。
      相应取消 `tdd-checkpoints`、`agent-prompt-guidance` 等模型约束及相关案例中仅可 Mock 系统边界、禁止 Mock 内部模块、强制依赖注入、因此必须停止实现并重构接口的统一规定。接口可测试性见 design-for-testability，通用指导归属见 test-guidance-ownership。
  - identity: design-for-testability
    nature: normative
    decision: accepted
    content: |
      用户认可 `guidance/references/testing/test-quality.md` 原第 22 行开头两句的替换措辞：“Design for testability. Assess whether the relevant conditions can be established and the resulting behavior observed. Improve the interface when its design prevents either.”
      把可测试性作为设计原则，关注可控性（能否建立相关条件）与可观测性（能否观察实际行为），不再规定修改行为前单独执行一次接口检查。只有接口设计确实妨碍建立这些条件或观察结果时才要求改善接口。同步调整 `tdd-checkpoints` 的可测试性要求。按 test-guidance-ownership 归入 Code design。
  - identity: test-guidance-ownership
    nature: normative
    decision: accepted
    content: |
      用户提出通过 Hook 向 Apply 注入项目测试方案并取消单独的默认测试指导文件，确认：“取消息壤内置的独立测试指导文件，仅将必要的通用质量原则融入现有工作指导。具体测试实践由 Agent 自主决定，项目可通过 Hook 补充或约束。”
      取消 `guidance/references/testing/test-quality.md` 及其独立工作面交付与读取入口。此前引用该路径的确认以当时的源码为定位依据，调整的是知识归属与交付方式，已确认的行为意图继续有效。原共享测试指导（ace2cffb1）曾用来纠正多个阶段把每个 Scenario 机械映射为持久测试的问题。现在 Explore 和 Propose 不再预先决定测试安排，测试分析、设计、执行和维护由 Apply 负责，不再需要向多个阶段交付独立的测试方法指导，也不整篇搬迁原文件。
      `guidance/references/implementation/coding.md` 的 Verification and Validation 承载可信证据的判断标准；Verification 统筹测试分析与设计、基于风险的测试、回归保护价值和维护成本等必要原则；Design for Testability 归入 Code design。其他尚需取舍的具体内容逐处处理。未配置测试指导时，Agent 仍须负责测试并取得足以支持结论的可信证据。
      项目可通过现有 `apply.before` 提供 TDD、测试金字塔、Mock 策略、覆盖率、工具等要求或引用自有文件。Reviewer、Optimizer 不继承主 Agent 的 Hook，若同样需要遵循项目指导，可分别用 `reviewer.before`、`optimizer.before` 指向同一来源。Hook 追加项目要求，不替代框架质量门槛；不新增配置项、Hook 点或默认项目测试文件。
  - identity: persistent-test-quality
    nature: normative
    decision: accepted
    content: |
      用户确认将 `guidance/references/testing/test-quality.md` 原第 12–16 行精简后融入 Verification：
      “Before relying on a new or modified persistent test, assess its repeatability, isolation, effectiveness at detecting regressions, resilience to behavior-preserving changes, and diagnostic value.”
      采信新增或修改的持久测试之前，评估可重复性、隔离性、回归检出能力、对不改变被测行为的改动的适应性与诊断价值。由 Agent 结合测试性质判断。以诊断价值取代硬性的单一失败原因约束；只因一个原因失败是改善诊断的一种方法，集成或端到端测试也可能合理地暴露多个环节的故障。同步调整模型中要求按失败原因强制拆分的规则和案例。
  - identity: coverage-against-failure-modes
    nature: normative
    decision: accepted
    content: |
      用户确认将 `guidance/references/testing/test-quality.md` 原第 18 行精简后融入 Verification：
      “Assess existing test coverage against plausible failure modes of the implementation, including those arising from interactions between components.”
      依据需求识别测试条件、交互和预期结果，同时依据实际实现识别可能的失效方式，包含组件交互导致的失效，判断已有测试究竟能发现哪些故障。用基于风险的测试判断哪些覆盖缺口值得投入。测试边界及是否优先选择更简单、局部、快速的测试交由 Agent 判断，不由框架单独规定。同步调整相关模型要求。
  - identity: test-maintenance-impact-analysis
    nature: normative
    decision: accepted
    content: |
      用户确认将 `guidance/references/testing/test-quality.md` 原第 20 行精简后融入 Verification：
      “When behavior changes or a responsibility moves or ends, use impact analysis to identify affected tests, including those outside the diff. Keep or adapt useful coverage and remove obsolete or redundant checks in the same Change.”
      行为变化、职责转移或终止时，影响分析须识别所有受影响的测试，包括本次 diff 之外的测试。既有测试即使仍然通过，也可能已经失去原来的回归保护作用。结合现有覆盖对失效方式的检出能力，在同一 Change 内保留或调整有用保护、清理过时或冗余的检查。完成受影响的测试维护属于实施完整性要求，具体调查方法由 Agent 判断。
  - identity: retire-tdd-checkpoints
    nature: normative
    decision: accepted
    content: |
      用户明确同意从目标模型中移除 `tdd-checkpoints`，不改名保留，也不新建 Test Quality Element。原本独立的 TDD 检查点机制已不再成立，保留下来的职责分别属于实现设计和验证质量。独立指导文件的取消本身不是删除 Element 的依据。
      `apply` 及 `agent-prompt-guidance` 在各自的现有职责内承接仍然适用的要求和有判别价值的案例。可测试性原则属 Code design；测试质量与采信时机、测试替身对证据的影响属 Verification。此前提到调整 `tdd-checkpoints` 的条目均指其原来承载的语义，按本决定迁移，不在原 Element 上继续维护。
  - identity: retire-tdd-naming
    nature: normative
    decision: accepted
    content: |
      Agent 根据已经确认的职责分工推导，已向用户说明且用户未提出异议：同步修正 `README.md` 中将 Apply 描述为默认采用 TDD 的表述和 `tasks-document` 中“Tasks 按 TDD 闭环组织”的 Section 标题。按可验证的实施目标组织工作，保留用户指定的次序；技术实施步骤和顺序由 Apply 决定。不改历史归档。
  - identity: agent-behavior-outcome
    nature: normative
    decision: accepted
    content: |
      用户最初希望实施者更早发现同一机制的组合缺陷，减少独立 Review 才暴露的遗漏。首轮对照未观察到相对改善，用户要求再增加一组实验并单独呈现，明确“如实记录即可，并不要求真的做到更好”。追加一组后，用户裁决：“没有行为的退化，足够了。”本次交付保留实际行为对照，不再以证实相对改善为前提。
      本次 Change 在 Apply 中按项目已有 `.pi/skills/harness-optimization-methodology/SKILL.md` 做一次性 Agent 行为对照，以现有指导为基线，以改进后的指导为候选。评价实际有效性（包括独立 Review 前能否发现相关组合缺陷）、泛化能力（在未参与指导设计的问题上能否自主选择合适方法）和效率（工具调用、Token 消耗及返工代价等）。具体评估方案由 Apply 负责；不新增常设评测框架或规定固定的测试步骤。评价本次改进的实际效果，不将某个原因假设直接视为已证实结论。
  - identity: behavioral-evaluation-model
    nature: normative
    decision: accepted
    content: |
      用户指定：“llmgw/gpt-6.2-sol 作为行为评估模型”。本次 Change 的一次性 Agent 行为对照中，基线组与候选组使用相同的 `llmgw/gpt-6.2-sol` 和可比条件；如指定模型不可用，报告证据缺口，不擅自换用其他模型。此选择不改变产品默认模型或独立 Review 等其他工作所用模型。
  - identity: agent-behavior-acceptance
    nature: normative
    decision: accepted
    content: |
      用户在 Apply 中修订本次验收标准：依据同一指定模型在可比条件下的首次实施或首次修正结果，核实候选相对基线在已检查的行为上没有观察到退化，并如实记录结果与局限。历史案例、未参与指导设计的场景和追加实验均纳入报告；继续比较组合缺陷的检出、修正、遗留问题、返工和成本，但不要求检出更早、遗漏更少或成本更低。不得把样本中未观察到退化解释为普遍等效或已经证明改善；缺少可比证据不能以常规测试代替。
  - identity: design-acceptance-criteria
    nature: normative
    decision: accepted
    content: |
      用户同意将 `guidance/references/artifacts/design.md` 中 `## Verification` 改为 `## Acceptance Criteria`，主体措辞：
      “Describe the conditions and observable outcomes that demonstrate success for each improvement and for the Change as a whole. Explain how to assess them and specify any required evidence.”
      `design.md` 表达各项改进及整体成果可被接受的条件、可观察结果、判定方式及必要证据，涵盖 Verification 与 Validation 所需的判定依据。Propose 将 Explore 中明确的意图和质量期望编译为可实施、可判定的规范；具体测试安排由 Apply 决定。用户或项目明确要求的证据仍属约束。同步调整设计制品的定义、指导及相关模型要求。
  - identity: design-solution-terminology
    nature: normative
    decision: accepted
    content: |
      Agent 根据 Change Plan 表达解决方案的职责推导，已向用户说明且用户未提出异议：`design.md` 保留 `## Solution`，表示拟采用的解决方案，与 Apply 交付的实际成果通过上下文区分。
  - identity: implementation-guidance-trigger
    nature: normative
    decision: accepted
    content: |
      用户同意将 `guidance/fragments.md` 的 `coding-entry` 改为：“Before working on or evaluating a Change's implementation, including its supporting evidence, read project-root file `.xirang/references/implementation/coding.md`.”
      在需要实施或评价实施成果及其证据时取得共享指导。包括只改配置、文档或 Agent 提示词的 Change，以及恢复 Apply 后直接核实证据或处理 Review 意见、无需编辑代码的场景。Apply、Reviewer 和 Optimizer 从各自入口取得运行时所需指导。移除原测试指导读取入口，Explore、Propose、Build 和 Snack 不额外读取实施方法。
  - identity: active-fixture-command-references
    nature: normative
    decision: accepted
    content: |
      用户明确授权：“可以一起修改，因为这算是一个 example change 存在”。将活动样例 Change `test-change-derived-view` 的 `.xirang/changes/test-change-derived-view/tasks.md:5,9` 两条 `Verify:` 适配纳入本次工作。仅修改这两条验证方向，保持样例目标、Semantic Delta 和进度不变，不实施或归档该样例，不据此改写其他 Change 或历史归档。
      两项均将 `xirang validate` 改为 `xirang check` 并按实际输出协议判断。普通 `--change test-change-derived-view --json` 校验结果见 `data.valid`，G2 仍需确认伪代码正文没有引起正文格式错误。G1 原有 `entries` 和 `element-declaration` 判据已过时；实际只读核对，加 `--preview` 后在 `data.preview.objects` 可见 element、element-kind、relationship-kind、relationship 各一个 ADDED 对象。区分数据与实际呈现，CLI 差异数据本身不能证明 Change-derived View 渲染正确。
  - identity: change-design-scope
    nature: normative
    decision: accepted
    content: |
      用户审阅并确认“重构 Change 生命周期的质量指导”Design Summary，授权进入 Propose。以工程活动和职责重新组织各阶段指导、取消独立默认测试方法文件、统一 CLI 确定性校验用词，并将实际 Agent 行为对照纳入同一 Change，按用户在 Apply 中修订的 agent-behavior-acceptance 验收。同步新装、升级、帮助、补全和活动样例的适用入口，升级只按现有受管依据清理已退役指导，保护用户文件；保持 Build 流程、授权、独立 Review 和完成条件，不追改历史归档。质量协议按用户后续同意的 review-contract-names 调整命名，保留其余约定。具体措辞与约束见对应已确认条目。原因假设不是已证实效果，TDD 历史回查与漏检原因两条信息均无待决的目标要求。
  - identity: change-terminology-scope
    nature: normative
    decision: accepted
    content: |
      用户在审阅用词对照后限定：“不扩大到那么多，仅仅涉及到当前的 Verification Validation 相关内容即可”。本次处理已确认的判断职责、证据要求和直接关联的用词与入口，不把同词异义、无关模型名称或既有协议的全面统一列为本次目标。
  - identity: propose-readiness-review-name
    nature: normative
    decision: excluded
    content: |
      用户指出 Propose readiness review 这一名称不合适，因为核对内容不是 readiness。不将 post-propose-validation 改为该名称。判断计划与目标模型是否忠实表达已确认意图，和该判断对交接的影响，是不同问题。
  - identity: review-activity-names
    nature: normative
    decision: accepted
    content: |
      用户同意将 Post-propose Validation 改称 Propose Review。Propose 是阶段；Proposal 是 `proposal.md`，审查范围不局限于它。核对完整 Change 的计划与目标模型、按影响复核修订，分别说明 Validation 和确定性校验的作用。名称不采用 Readiness。
      用户同意审查活动名称按 Review 统一：Overall Assessment → Overall Review；Reassessment → Follow-up Review；Reassessment after Corrections → Review after Corrections；Reassessment after Opt → Review after Optimization。区分审查活动与审查结论。适用范围是本次工作涉及的审查活动，不是把任何语境下的评估都当成 Review。
  - identity: review-contract-names
    nature: normative
    decision: accepted
    content: |
      用户同意一并调整质量协议与配置的下列名称，替代先前保留相应旧字段的决定。审查意见中与 recommendation 并列的 assessment 改为 conclusion，适用于整体审查和复审。复审委派的 reviewKind 值由 reassessment 改为 follow-up；复审交付的意见对象名由 reassessment 改为 followUp。项目配置的修正复审指导键 reassessment 改为 correctionReview，优化复审指导键 optReassessment 改为 optimizationReview。两种复审仍按各自的适用条件决定，不改变评价范围或委派职责。
  - identity: review-name-migration
    nature: normative
    decision: accepted
    content: |
      用户同意 Quality 直接升级到 schemaVersion: 8，不提供旧协议兼容层。读取或写入已有 v7 记录时报版本不兼容，保留原始字节，不自动转换、丢弃或当作没有记录。旧格式委派、意见不得作为新协议导入；保留历史归档。适配或用旧版完成在途工作由用户与 Agent 处理。相比双格式，单一协议避免长期维护转换路径。
      Agent 依据已有项目配置的不兼容字段规则提出，已向用户说明且用户未提出异议：旧配置键 reassessment 与 optReassessment 分别指向新键 correctionReview 与 optimizationReview 的修复提示；不保留别名，不自动改写用户配置，遇到旧键不能按未配置静默采用默认复审指导。
      本 Change 在 Apply 开始时会创建旧协议基线。实施本次变更所用的 CLI 与指导、委派和质量历史须保持同一协议版本，不能因验证新版本而中途切换自身的协作协议。
structure:
  elements:
    - identity: tdd-checkpoints
      removed: true
    - identity: post-propose-validation
      title: Propose Review
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects:
  element-kind:capability-specification:
    identity: capability-specification
    contract: required
    body: |-
      `capability-specification` SHALL 标识具有明确职责边界、处理机制、适用的边界与异常行为和可观察结果的能力规格。每个实例 SHALL 在自身层级完整表达这些承诺，按值得独立维护的机制组织 Contract。

      父能力在自身抽象层级可独立判断，子能力进一步精化。层级由语义精化关系决定，不按实现文件或固定深度划分。概念定义、工作身份和规范指导不因具有 Contract 而适用此 Kind。
  element-kind:element:
    identity: element
    contract: optional
    body: "`element` 标识 Semantic Model 中承载规范性语义的普通 Element。层级位置与细化关系由 parent/children 决定，不因 Element Kind 受限；任何 Element 都可以在任意抽象层级出现。"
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
      - name: 按需委托 Internal Agents
        body: 主 Agent SHALL 按角色和任务委派，在约束范围内提供所需背景，接收反馈并判断归属和后续行动。请另一位 Agent 接续委派时，主动说明已做到哪里、接下来如何推进。独立评价交给 Reviewer，可选的只读检查或行为保持改进交给 Optimizer。需要反复尝试或将产生大量输出的实验交给 Experimenter，只取回结论及证据路径；需要用户实时参与时由主 Agent 自行执行，输出无论大小均写入文件，只读取和报告所需摘要。
        acceptanceCases: []
      - name: 不替代用户授权
        body: |-
          Agent SHALL NOT 替代用户作出需要明确授权的决策。让用户参与前，Agent SHALL 按 common 的决策分级处理每个待决事项：改变用户已确认意图、或推导与查证都无法确定的事项由用户裁决；能明确推导的默认值由 Agent 自定并附依据呈现，不记为用户确认；事实先查证，包括决定依赖现有内容时它为何被引入、该理由是否仍成立。各类判定标准与问法只由 common 维护。

          设计修改 SHALL 先获用户批准，普通修订同样适用。Agent 可在当前阶段直接呈现已明确的读法与后果，请用户裁决。用户已对呈现的读法作出选择时，该选择即授权相应修改，不重复询问。尚需探索方案、可行性或影响时，由 Explore 承担。问题大小不决定该职责。

          Agent SHALL 以原则判断哪些动作须先取得用户的明确同意：把工作推进到用户授权范围之外，或执行任何模式的归档、提升 Candidate，或在当前工作内无法撤回、影响超出当前工作（替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent）。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有的确认仍然保留：进入 Apply 即落实至实施完成总结，Apply 中的设计改动仍须用户确认；进入 Build 可编写并校验 Candidate，提升前仍须用户确认 review digest；用户进入 Archive 即授权正常交付，仍须就尚未获知情批准的交付缺口取得确认；仅用户明确要求时放弃。Agent 自行加载阶段 skill（如按描述匹配自动加载或只为查看规则）不改变当前阶段，也不扩大用户授权。只为动作做准备、使其可行或提出它——确认设计、完成上一步、呈现选项——不构成授权。

          本保证按上述可判别条件承诺 Agent 的判断依据；不承诺任意模型对任意自然语言措辞必然正确区分，行为评估只证明所测模型与场景下的表现。
        acceptanceCases: []
      - name: 按用户意图修改项目配置
        body: |-
          Agent SHALL 将用户明确提出的长期配置要求或上下文明确的配置修改写入当前项目对应配置项，不重复请求同一内容的保存授权；仅本次要求不得升级为长期设置，范围不明时先澄清。模型自行提出或推断的习惯未经用户确认不得持久化。

          修改前 SHALL 按 common 入口读取项目根 reference `.xirang/references/configuration/edit.md`，先查字段定义与说明，优先更新已有项，不另存同义个人偏好。没有对应能力时说明限制，不造无效键。修改 SHALL 定位生效文件并保留无关用户值、注释及排版，不把格式错误当作修改意图的授权；配置修改须符合当前角色授权，Reviewer 保持只读。

          修改后 SHALL 重新读取适用有效配置并核对，完成必要配置校验，简短报告字段、前后值、影响操作与生效时机；不必展示整份 check。用户可直接编辑，也可委托 Agent 处理缺失文件或按需取得当前项目配置模板并修复损坏的原文件，并在修复后运行 `xirang config check`。CLI 不承担恢复；不为修复另设命令、文档或工作流程。context 读取出错不得被冒充为成功，也不得成为无法获取诊断/编辑指导的循环门禁。无文件监听或自动 session 刷新。

          - 在 Definition 加载深度配置语境中，“以后默认展开三层”：更新 definitionDepth 为 3；“这次展开三层”：仅本次读取；“改成三层”且正在讨论配置：更新对应字段。此处“展开”不表示裁剪树或浏览器状态。
          - 已有隔离配置项时，用户提出默认 worktree：更新 git.isolation，不另写同义个人偏好。

          遇到 CLI 报告的项目配置错误或相应警告，Agent SHALL 主动说明问题并直接询问用户如何处理，除非用户已有适用决定。不得等用户自行发现或自行迁移；只在角色与授权范围内按决定处理，并复检实际结果。
        acceptanceCases: []
      - name: 按阶段计划推进并告知阶段转变
        body: |-
          同一个 Change 的阶段顺序为 Explore → Propose → Apply → Archive。用户明确请求某阶段，授权范围即截至该阶段，包含为完成该项工作所需的前序阶段。Agent SHALL 在范围内按需往返，只在超出范围前取得显式授权。即使尚未创建制品，授权也只针对正在形成的这个 Change。用户可随时收窄或撤回授权。此顺序不涵盖 Build、Snack。

          点名多个阶段时依序执行。已授权 Apply 时，Propose 交付就绪的 Change、披露自行补充的内容及其依据和位置、警告、证据缺口和适用性判断后即继续，不另行等待整单接受。各阶段保留自己的准备、确认、校验和操作权限。每次转入当前阶段时随下一步工作告知，不单独等待批准。Apply 内的方案实验仍在 Apply 内，同样随行动告知。

          Agent SHALL 把已授权工作推进到范围终点，包括完成用户在范围内要求的调整后继续。恢复工作或情况变化时，依据整体目标和当前证据决定哪些工作复用、修订或重做。只在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent 或完成授权范围的输出时结束回合。
        acceptanceCases: []
      - name: 大输出写入文件
        body: 预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），Agent SHALL 先将输出写入文件，再只读取所需部分（如失败项、汇总统计或相关片段），不把完整输出读入上下文。该规则由 common 公共基础声明：主 Agent 经 common 取得，Reviewer 与 Optimizer 经其制品内联的公共基础取得；Experimenter 不加载公共基础，由其角色内容直接规定同一规则。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Agent SHALL 按当前工作职责、用户授权、实际发现与验证依据决定如何继续。
        acceptanceCases:
          - name: 只授权 Explore
            body: 仅授权 Explore 时，确认设计不能自动进入 Propose。用户明确要求“实施”后，需要先形成 Change 时可经过 Propose 再进入 Apply，无需逐次请求授权。
          - name: 往返与跨 Change
            body: 仅授权 C 的 Propose 时可走 Propose → Explore → Propose，不能自动开工。授权 C 的 Apply 后，可走 Apply → Explore、Apply → Propose 或 Apply → Explore → Propose → Apply。未授权 Archive 时不归档，也不据此实施 D。
          - name: 现有限制优先
            body: 用户一次授权 Propose 和 Apply，随后要求只看状态。Agent 只读报告，不继续实施。用户撤回后也不得按原计划推进。
          - name: Candidate 等待确认
            body: CLI 返回有效 review digest，Agent 请求用户确认该版本，不自行提升。
          - name: 已表达偏好不重复询问
            body: 用户已说“弹出让我处理就可以了”。设计验证页处理方式时，不再询问是否由用户人工处理，在下一次回复附依据呈现推导。
          - name: 提问补足用户未见的信息
            body: Reviewer 发现配置文件为符号链接时 setup 判定失败，用户尚不知情。需要裁决时说明触发条件、实际结果和影响，用户无需再问“恢复路径是什么意思？”或“这个情况是十分巧合的吗？”。已告知且未变的内容不再重复。
          - name: 实验后改变方案
            body: Apply 实验表明原定方案不可行，用户说“可以继续了”。Agent 先说明设计修改、请求裁决；批准前不修改依赖该决定的 Change 制品或继续相关实施。
          - name: 用户加载 Apply 即开工
            body: 用户调用 `xirang-apply-change` 并给出 Change 名，没有另说“开始实现”。入口核对通过后直接落实至实施完成总结，不再询问是否开工。用户同时说“先看看状态”时只做只读检查并报告。
          - name: 加载指导和提出选项不授予权限
            body: Explore 中 Agent 为查规则读取 `xirang-apply-change`，当前阶段仍是 Explore，不开始实现。Snack 提出跳过独立审查直接交付的选项，用户未选择时不执行归档。
          - name: 实验需要用户实时参与
            body: 用户须在 Chrome 中配置自动填充、观察窗口是否弹到屏幕，或告知何时先点登录按钮。主 Agent 自行执行实验，输出写入文件，只读并报告摘要。
          - name: 修订后继续已有工作
            body: G1 的查询条件未变，G2 改了导出字段，G3 依赖这个字段。原有证据仍能证明 G1 时沿用其结果；修订 G2 的实现，重新验证受影响的导出及 G3 的读取。由另一位 Agent 接手时，主 Agent 说明已核实的进展、尚缺的验证和继续工作的范围。
          - name: 评价与处置的责任
            body: 主 Agent 收到一份建议交付的整体评价，但另一份已请求的早审仍在进行。主 Agent 不宣布完成；晚到意见指出已改动过的导出路径时，对照当前提交核实后再决定如何处置。
          - name: 项目配置尚无处置决定
            body: "加载发现非法 `configVersion: 3`，用户未决定时，Agent 说明问题并询问，不直接删除。用户已指定清理当前仓库该键则按权限处理并复检，不重复询问，也不扩及其他项目。"
      - name: 按授权修复表达
        body: Agent SHALL 在当前阶段与写入权限内，依据诊断按需读取原文及上下文，自主判断是否取得现行模板，选择修复方法，保留原意并重新校验。经 stdin 提交时由调用者保留输入。无法可靠还原的用户意图、决定或历史依据不得猜测或以模板默认值替代；保留原件，指出具体缺口，请用户补充或裁定后再继续。对已有修复授权且原意明确的制品格式问题，不逐项请用户指定改法；项目配置问题先核对用户对该问题的处理决定。受管对象只能通过对应受控入口，错误提示不扩大授权。
        acceptanceCases: []
      - name: 授权内的行动与确定性操作
        body: Agent SHALL 依据整体目标调查当前阶段履职所需的事实和关联影响，在该阶段职责与授权内修改项目及相应制品。需要可复现的查询、校验或状态转换时，使用 CLI 已提供的操作和投影，不自行重做。职责外有价值的问题交给相应阶段，需用户决定时按决策分级处理。暂停受正确性、可行性或授权问题影响的工作，继续不受影响的工作。
        acceptanceCases: []
      - name: 质量编排与完成判断
        body: |-
          主 Agent SHALL 确定受审范围，在委派前核实受审工作已提交并运行所需测试，确认通过。通过 CLI 创建委派，收齐并核实请求的独立意见，按原委派分别导入；不能以自评或优化者的验证代替必要的独立评价。按改进目标分组时，先处置各组发现，完成修正和必要复审，再委派对当前提交的独立整体评价。委派失效或没有取得必要评价时核实原因、安排补救，不据此认定实现有误。根据当前目标、实际代码及证据调查整轮发现，按实际影响解决偏差并决定复审；提交先后、祖先关系或意见写入次序均不证明问题已解决。

          主 Agent 在整体评价处理后按收益、成本、风险及进展决定是否优化、委托范围与后续投入。Optimizer 自行提交保留的独立改进。主 Agent 负责导入实际交付或记录确未执行的原因，安排已有缺陷与优化回归的处理，按累计影响和相应项目指导分别决定修正与优化后的独立复审。中断后更换写入者须先确认原写入者停止，无法确认归属和可靠接续时保护现场。

          主 Agent 负责最终验证范围及证据适用性，代码变化后重新判断受影响的验证。各项改进及共同效果有可信依据、约定的实施要求和适用模型承诺已满足、实施目标与修正均完成或经用户明确跳过、取得独立整体评价或用户明确要求跳过、已请求的评价全部返回且发现得到解决、必要验证通过且证据仍适用时，方可判断实施完成。遵循完成指导并按实际结果报告，交付归档还须用户授权。
        acceptanceCases: []
  element:agent-prompt-guidance:
    declaration:
      identity: agent-prompt-guidance
      kind: element
      parent: references-home
      title: 质量协作指导
      definition: 质量协作指导是在实施和独立协作中按决策点交付的专项指导。它承载共享的保证检查、取证与复审判断依据，衔接委派、评价处置、优化、恢复与完成交接；角色本身的评估与行动权限由各自职责界定，协议格式和记录操作由 CLI 约束。
    sections:
      - name: 从契约出发的行为检查
        body: |-
          Apply、Reviewer 与 Optimizer SHALL 从首次实施、修正、审查或优化起使用同一 Guarantee check。

          **实现义务。** Change Plan 与 Expected Semantic Model 共同界定须交付的结果与适用约束。逐项辨明适用承诺的条件及条件下必须成立的事实，区分要求不同结果的情况。保证跨步骤或组件时整体判断；各环节独立成立不能证明组合结果。已定方案约束本次实施，背景、否决方案及风险说明本身不构成产品承诺。

          **验证投入。** 遵循适用的项目验证要求，按行为与约束性质优先核实改进及共同效果。工作流从实际入口核实代表性使用直至要求的结果。对有现实依据且后果严重的风险及重要既有行为的回归，即使不常见也深入调查；其他保证按风险取证。默认在各项改进与组合结果已有可信证据、重大风险得到合理检查后可结束主动搜索。项目可以通过适用的 context、相应作用点的 Hook 或它们引用的指导要求更广或更严格的检查，包括逐项核查。检查深度不增减模型承诺；已证实的违约仍须报告并解决。

          **有疑问的承诺。** 歧义影响实现或判断时，说明合理读法及其后果，依赖未决解释的判断留待解决后作出。承诺明确但看似不可行或代价与预期结果明显不相称时，说明问题并建议修订，在目标修订前仍依据现行承诺评估已有实现及证据。受托者分开报告符合性与修订建议，交主 Agent 处置。主 Agent 推动裁决，暂停依赖未决事项的实施和追加验证，继续不受影响的工作。不能以暂停或建议替代证据。

          **交付与读取。** 共同标准只在 `.xirang/references/implementation/coding.md` 的 Guarantee check 维护。以同一共享触发使 Apply 在实施、修正与委派前自查需要时、Reviewer 核实委派后审查前、Optimizer 优化前取得它；直接从审查恢复也可读取。当前完整指导可复用。指导按原则表述，不以领域示例限定范围。
        acceptanceCases: []
      - name: 可信证据与持久测试取舍
        body: |-
          证据与测试质量指导（Evidence and Test Quality Guidance，交付于 `.xirang/references/testing/test-quality.md`）SHALL 是可信证据定义与持久测试取舍的唯一出处；保证检查、Apply、Reviewer 与 Optimizer 引用它，不各自重复描述。它规定：

          - 每项“某情况成立”的判断 MUST 有可信证据：实际观察到该情况的可观察结果，且该情况坏掉时证据会显示出来。没有证据的情况不得称为已验证或已经违约。保证检查所需的证据缺口须补齐；默认对其余缺证情形说明未验证，不单凭缺证阻塞。
          - 默认考虑一次性验证。对 Change 影响的新增和已有测试，评估其在当前实现中能否暴露缺陷、相对其他证据的独立价值、边界是否适合及是否值得持续维护。仅缺持久测试本身不是问题。
          - 从行为追到负责的实现机制，识别各自和协作时的失效方式，核对已有测试能捕获什么。只补值得保护的缺口，在能可靠暴露失守的边界取证。入口独有策略和跨边界风险须有相应证据；验证效果相当时优先简单、局部、快速的检查。
          - 行为改变、职责转移或终止时，从原行为及其失效方式回查受影响的测试，包括 diff 外、仍通过或不直接调用旧实现的测试。逐项判断当前还能检出什么问题，在同一 Change 内保留或调整有用保护，移除过时或冗余检查。能发现退役行为意外恢复的检查仍可能有用。
          - 新增或修改持久测试时，测试可隔离重复，不依赖执行顺序或外部可变来源；行为失守时失败，在保持行为的重构、格式与措辞改动下通过；只因一个原因失败，一个测试可覆盖共享同一行为与失败原因的多个 Acceptance Case。行为难测时改善接口，不 mock 内部。

          修缺陷前复现失败、行为保持修改前取得当前行为证据分别由诊断指导与 Optimizer 协议承担，本指导不重复。
        acceptanceCases: []
      - name: 质量协作与协议交付
        body: |-
          质量协作指导 SHALL 让主 Agent 从实施、委派、意见处置、优化和完成各自的决策点取得适用指导。独立角色自带职责、权限和判断标准；工具适配提供调用方式。主 Agent 提供真实委派依据，等待所需的独立结果，不以自评取代独立判断。取得交付后，导入原件并核实对当前决定有影响的内容。实际交付与仅有委派、已导入与已解决分别判断。恢复工作以 Git、当前目标、任务、正式历史及 Exchange 为依据，不能从交付次序或文件存在推断完成。

          命令与字段格式 SHALL 使用 CLI 的同一份协议定义。`quality/cli.md` 提供命令用法和 Review、OPT 委派输入；Reviewer 与 Optimizer 制品分别取得自己的交付格式。主 Agent 依据诊断和实际状态处理失败，保护原件与历史；无效委派、提交无法核实或发生变化时，不自行替换提交或补写受托意见。旧格式无法读取时保留原件并说明限制。Archive 只按交付需要核对已知事实和取得知情授权。
        acceptanceCases: []
      - name: 按处置对象读取复审指导
        body: |-
          主 Agent SHALL 在处理完一轮发现后从 `xirang config project --read reassessment` 取得修正复审指导，OPT 结束时从 `xirang config project --read optReassessment` 取得优化后复审指导。两处按各自实际累计影响、风险和验证证据作决定，不互用另一场景的要求。

          核对原有评价是否仍适用。默认对风险重大或效果仍明显不确定的修正独立复审；对改变多个入口或持久数据依赖的机制、风险重大或行为保持仍明显不确定的保留优化独立复审。影响明确、风险低且已有充分验证时可依靠该验证。项目可以分别要求全部修正或全部保留优化独立复审，也可约定轮次提醒。默认不设轮数上限或提醒阈值。决定需要复审后，由委派指导提供调用方式，复审评价由 Reviewer 交付。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 质量协作指导 SHALL 使各角色按本次要求与目标模型判别实际结果与证据缺口，分别依适用策略判断复审。
        acceptanceCases:
          - name: 默认配置须连续可用
            body: 新项目生成默认配置，配置检查也能对另一份配置单独通过。须用实际生成的配置作为检查输入并观察通过，才能证明连续操作成立。
          - name: 首次故障暴露共享机制
            body: Formal、Candidate 与 Change 页面共六个导出入口依赖“使用当前所选模型”。发现 Candidate 的 PNG 取错模型后，沿同一选择机制检查其他受影响入口及组合结果，按风险验证；只修点名入口不足以证明共享问题解决。
          - name: 普通缺证与实际偏差
            body: 各项成果、组合结果、重要回归和重大风险均已核实。普通非关键的提示文案边界没有验证依据，默认说明未验证，可结束主动检查；已经观察到违反 Contract 的返回内容时必须处理，即使改动很小。
          - name: 未声明的环境
            body: 独立检出可复现自查依据，项目只声明 macOS、Linux、Windows。`core.filemode=false`、`.git/info/attributes` 覆盖与 POSIX 非 UTF-8 文件名均无适用承诺且没有现实来源依据，不推定必须逐项验证。若“可复现”有多种影响判断的读法，提出范围疑问。
          - name: 检查不能创建承诺
            body: "模型仅承诺 Candidate 提升中断后自动恢复，未要求在刻意更换符号链接破坏恢复后仍成功。模型也未要求接受非标准的 `operation: !MODIFIED` 或 `title: !vendor Root`。追加这些检查本身不产生相应的支持承诺。"
          - name: 明确承诺优先
            body: Contract 明确要求脱敏识别刻意取与响应头相同值的 Cookie。按明确承诺核实这种刻意输入；泄露机密有严重后果，缺可信证据时须补齐。
          - name: 建议不替代目标
            body: 明确要求从任意损坏 YAML 诊断仍可确定的旧引用，或静态测试拦住提示词的任意同义改写。发现难以兑现时，说明限制并提出修订建议，如损坏时只报告 `CONFIG_UNREADABLE`；未经修订，不能按建议判定符合。已明确的合法 v1 升级 v2 仍须兑现。
          - name: 检查后外部状态持续变化
            body: 第三方页面在检查后、动作前仍可随时变化。若承诺对变化后的动作没有明确要求，说明不同解释对判断的影响，交回未决选择。若明确要求操作时状态仍一致且现有方案无法保障，按该要求报告已知差距并另提修订建议。
          - name: 有限范围与严格定制
            body: "`update` 承诺刷新全部 24 种已配置工具的受管工作面。承诺覆盖 24 种工具；默认按改进成果、共同机制和实际风险选择证据，项目明确要求逐项核查时检查全部 24 种。"
          - name: 两种复审各自独立
            body: 项目仅要求所有普通修正独立复审。已通过实际 CLI 验证的低风险诊断字段修正仍送复审；只删除未使用局部变量且已充分验证的优化按默认策略可不复审。若只要求所有优化复审，同一组合中前者按默认策略可不复审，后者须复审。
          - name: 写入结果不证明授权顺序
            body: 模型要求只能在用户授权后写入文件。即使最终写入的文件完全正确，也须有能分辨授权和写入先后关系的证据；已知先写入再授权时判为违约，仅知文件内容正确时不能判定授权顺序。
          - name: 全部合法文件名
            body: 模型要求正确处理所有合法文件名。Reviewer 按改进目标和实际风险取证，默认不必枚举全部合法文件名。发现某个合法名称处理错误时，即使未列入代表样本也须报告。
          - name: 明确的深度承诺
            body: 受审项目明确承诺任意深度，实现明确拒绝超过 100 层的有效输入。即使 Reviewer 认为 100 层已足够，也须报告不符合现行承诺，另提修订建议；不能据此判定通过。
          - name: 通过的旧版本检查没有到达版本判定
            body: "检查给出缺少基准块的 `schemaVersion: 3` Record，只断言出现错误。实际先报 `MALFORMED_DOCUMENT`，即使检查通过，也没有旧版本拒绝的证据。补全其余有效内容后，须观察到 `UNSUPPORTED_RECORD_VERSION` 且原件不变，才证明这项拒绝行为。"
          - name: 文件系统责任改变后的长期保护
            body: 合法模型允许缺少空分区目录后，原有两条重新克隆流程仍通过。当重新检出没有额外的持续回归价值、实际风险是读取或初始化误拒绝缺少空目录的合法模型时，用已有根和 Kind、缺少 `relationships` 与 `views` 目录的真实工作区持续核实读取、校验与从 current 初始化；在相关机制变化时一次性核实重新检出，不因旧流程能通过就长期重复克隆。
  element:agent-workbench-projection:
    declaration:
      identity: agent-workbench-projection
      kind: capability-specification
      parent: project-tooling-configuration
      title: Agent 工作面投影与同步
      definition: Agent 工作面投影与同步是息壤按工具能力交付可用工作指导的能力。它按交付对象区分公共与阶段 skills、内部 Agent 制品和共享 references，并承担跨对象的登记、工具适配、确定性生成、受管同步与一致性验证；具体角色执行和用户语义决策由对应 Agent 承担。
    sections:
      - name: Scope and Non-goals
        body: Agent 工作面投影与同步 SHALL 按 tools 能力交付公共/阶段 skills、内部 Agent 制品和共享 references，并承担跨制品的登记、确定性生成、受管同步及一致性验证。具体角色执行、用户设计判断和项目实现由对应 Agent 承担。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          工作面 SHALL 从统一登记按工具能力生成各类指导，并在同步中保持内容一致性、用户边界及文件长度约束。

          #### 统一登记与交付

          setup/update SHALL 使用同一清单和共享生成流程交付 common、六个阶段 skills、适用内部 Agent 制品及 references。阶段 ID 与 skill 名称/目录对应为 propose→xirang-propose、explore→xirang-explore、apply→xirang-apply-change、archive→xirang-archive-change、build→xirang-build、snack→xirang-snack，每个阶段登记一次。common 是公共入口，Reviewer/Optimizer/Experimenter 是内部角色，不形成额外阶段；成员不由 profile 选子集，不生成平行 command 工作面。

          完整批次 SHALL 按项目从公共、阶段及适用角色的登记取得所需 references，写入前统一校验名称、来源和工具中立性，一次同步实际内容。无工具只交付公共集合。各工具按显式元数据使用其调用语法与角色格式。工具阶段只处理自身 skills、适用角色和受管清理。产物只落在项目登记位置，不向外部工具主目录发布。各入口应能独立取得依赖，完整工作面不交付孤立的共享指导。单工具独立同步或局部工作流须自行保证其所需引用齐备，不依赖其他工具先安装。每次调用重新核对当前来源和目标，不沿用上次成功状态。

          受管新增、覆盖、替换和删除 SHALL 按显式登记名称及受管依据定位，保留用户文件，不按前缀、glob 或名称模式猜所有权。工具能力、安装路径和格式由显式元数据提供；跨平台通过路径 API 定位逻辑等价的文件。

          工具特有改写 SHALL 在共享管线按制品类型、适用条件、阶段和优先级确定性执行。支持 skills 的工具直接生成 skills，skill 变换不调用 command adapter；生成入口不独立实现隐式改写。

          #### 内容分工与一致性

          common SHALL 由公共基础与主 Agent 部分组成：公共基础提供 Philosophy、统一语义依据、identity 基本约束、改进与实施目标的区分、流程裁量边界、加载复用、大输出处理、配置使用核心、context 查询；主 Agent 部分提供阶段选择、当前阶段的行动与反馈边界、用户权限与回合推进（决策分级、授权原则、阶段计划确认、已有工作的复用、修订或重做、委派接续、推进与停止）、写制品前的配置规则入口及配置修改入口。主 Agent 读取完整 common；Reviewer、Optimizer 制品在生成时内联公共基础，不加载 common。用户可从 common 选择阶段，也可直接进入阶段并补齐 common；保留已选阶段，不循环加载。阶段 skills 承担各自入口和推进，内部角色制品承担完整角色定义，references 承担完整专项指导。

          内置 references SHALL 唯一交付于项目根 `.xirang/references/<组>/<名>.md`，各工具目录不复制内容。配置 Agent 工具的工作面使 Apply 与适用的 Reviewer 制品按工作条件指向同一项目根的诊断和代码退役 reference；Propose、Apply、Reviewer 与 Optimizer 可从各自的使用处取得统一的期望模型读取指导。受管交付不表示在阶段或角色入口预读。语义写作、默认分解方法、方法编写、证据与测试质量、编码共享规则、制品写作配置规则、配置修改、实验路由、Decision Recording 和 Quality 指导各有唯一来源。动态数据分别通过 config project、status --change、quality status 查询；工作面按决策点通过 `config project --read` 取得普通修正复审与优化后复审指导；同一字段的默认文件虽由公共清单交付，不在 common 预读。静态复用不取消模型、Record、配置、Git 或 Quality 的适用状态检查。

          同 Agent、同项目、当前仍有效可用的指导可复用，新 Agent、上下文丢失或指导变化时重读，不无条件预加载全部指导。配置修改 reference 为 `.xirang/references/configuration/edit.md`，common 在用户修改请求时引导加载。更新保留项目方法、用户文件及显式 decomposition、reassessment 与 optReassessment 值。

          同一规范内容的工具投影 SHALL 行为等价，源模板与生成面同步。验证检查工作流登记、目录、导出、入口、公共依赖、读取路由、停止条件、权限和交接；普通散文或标题顺序不替代行为依据。

          #### 文件长度

          生成的每个 workflow SKILL.md SHALL 不超过 20,000 个字符，每个 reference 不超过 12,500 个字符。字符按 Unicode 码点计数，逐文件计算、覆盖所有已定义工具变体。超限诊断按文件与变体报告实际字符数、限值和超出量，按字符数降序；同文件同长度变体合并，不同长度分别列出。拆分/精简保持协议及可达入口，长度通过不证明行为改善。

          公共、阶段和内部角色工作面 SHALL 从 hook 表交付各点的读取指令：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，阶段只读取本阶段的点，Reviewer、Optimizer、Experimenter 制品只读取自身角色点，不把内容复制进工作面或模型。受管生成继续按显式名称登记替换，在 Windows、macOS、Linux 上保持相同语义。

          公共入口 SHALL 使使用 CLI 的 Agent 能按需取得同一份命令使用指导。日常操作采用可直接阅读的调用，显式保留决定信息范围的选项；需要程序消费时可选 JSON。安装与更新按相同登记交付。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          生成与同步 SHALL 对工具配置和能力定义不匹配给出可操作错误。未支持内部 Agent 制品的工具不生成该类型，但仍交付支持的 skills/references，Project Build 不因缺少 subagent 制品受阻。未登记或缺少受管依据的用户文件不得删除或覆盖；同名不构成所有权。不可用或失效指导不能凭已加载的历史记录替代，应重新取得所需内容。超限文件须明确报告，不能以目录总字符数掩盖单文件问题。

          登记冲突 SHALL 在写入前指出来源。共享目录不得经链接写入；共享交付受阻时不发布依赖它的工作面。批次允许保留已成功的写入，工具级失败分别报告；所需替代内容未就绪时保留仍有用的旧指导。重跑以实际状态补齐。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 统一固定工作面
            body: 对同一工具配置执行 setup/update，得到 common 和六个精确 skill 名称，包括 xirang-apply-change、xirang-archive-change；支持内部 Agent 的工具另有三个角色，入口均可解析。
          - name: 工具变换与用户文件
            body: 同输入及工具定义生成同内容；匹配变换不影响其他工具。目录中同名非受管用户文件保持原样，自定义 decomposition 值不变。
          - name: Reference 唯一与按需加载
            body: 普通读取配置直接使用 common；用户要求修改时加载项目根 edit reference。各工具均定位同一个可读 reference，不产生目录内副本。
          - name: 独立文件限值
            body: skill 为 20,000 个字符，reference 为一行 12,500 个字符时均通过；在该 reference 末尾再加一个字符，只报告 reference 超限 1 个字符，不把两文件相加。
          - name: 变体分组
            body: Explore 的 default/claude/codex 均为 20,341 个字符时合并报告，超限 341 个字符；Propose 的 claude/codex 为 20,404、default 为 20,380 个字符时分别报告超限 404 与 380 个字符。
          - name: 不支持内部 Agent 的工具
            body: 工具只支持 skills：仍交付公共和阶段指导，Build 可通过 Candidate 编写、校验、确认与提升推进。
          - name: 跨平台 hook 读取指令
            body: Windows 与 POSIX 的工具目录分隔符不同，但六个阶段的 `.before` 均有内容时，生成的六个阶段入口各自读取本阶段的点；工作面按平台路径 API 定位，用户自定义未登记文件不受修改。
          - name: 公共基础内联到内部角色
            body: 对支持内部 Agent 的工具执行 setup/update：xirang-reviewer 与 xirang-optimizer 制品包含与 common 公共基础相同的规则内容，不含加载 xirang-common 的指令，也不含阶段路由或用户权限与回合推进；修改公共基础源后 update，common 与两个角色制品同步变化。Experimenter 制品不含公共基础。
          - name: 读取命令构成可达入口
            body: 修正指导能通过 `--read reassessment` 取得默认文件。若优化步骤误用同一字段，虽然两份文件都已安装，优化后复审指导仍不可达，验证须报告缺口。项目单独指定两份其他文件后执行 update，路径与文件保留，各入口读到自己的内容。
          - name: 同一工作面刷新
            body: 用户选择的工具上已有受管的 Apply、Reviewer 和 Optimizer。刷新后从实施、处置和优化分别能取得相应指导，角色交付格式与 CLI 一致，现行工作面不依赖受管旧指导。用户设置的角色模型、同目录未登记的参考文件不变。
          - name: 全工具与独立交付
            body: |-
              Windows 与 POSIX 上对全部支持工具依次安装、普通更新、强制更新。每次共享规划、登记校验与内容同步各一次，不随刷新工具数增长。项目内实际入口与各工具登记完全一致，无已退役入口；外部空 `CODEX_HOME` 仍为空。每个 skill 和适用角色分别可取得其依赖，完整集合无孤立指导，工具内无副本。

              在各自的空项目单独安装 Claude、Pi、Codex、OpenCode 或仅支持 skills 的 Cursor，分别得到 `/`、`/skill:`、`$`、中性和中性调用方式，前四者角色分别为 Markdown、Markdown、TOML、Markdown，最后一种不产生角色；每次都能独立取得所需指导。
      - name: 指导源文件与组装
        body: |-
          息壤交付的静态指导正文 SHALL 以随安装包发布的 Markdown + YAML frontmatter 源文件维护，代码只负责读取与组装，不内嵌正文。源文件位于安装包 `guidance/` 下：`skills/<skill>.md` 对应 common 与各阶段 SKILL.md，`agents/<agent>.md` 对应内部 Agent 制品，`references/<组>/<名>.md` 一一对应交付的 `.xirang/references/<组>/<名>.md`（含 `artifacts/` 下各制品写作指导），`fragments.md` 集中多处复用的短片段并按名称区分。一份交付文件对应一份源文件；只用一次的内容直接写入使用它的源文件；frontmatter 承载名称、描述等结构化信息。

          正文 SHALL 以单独成行的命名占位（如 `{{model-context-entry}}`）引入共享片段或程序生成内容，名称经代码中的显式清单解析为 `fragments.md` 中的片段或生成函数；不使用 HTML 注释或路径 include 表示引用。必须与代码保持一致的内容（如 Quality 命令及委派输入、各角色交付形状、阶段表）SHALL 由程序生成，不另建源文件。common 公共基础作为 `fragments.md` 中的共享片段维护，由 common 源与 Reviewer、Optimizer 源以占位引入，同一内容只维护一份。三个内部角色另以 `delegated-responsibility` 取得受托职责原则，主 Agent 的阶段职责在 common 的 Stage entry 处交付。跨角色共用的较长规则（如编码共享规则）交付为 reference，由片段给出一行读取触发，而不是把正文内联进多个制品。源文件 SHALL 以 Node.js path API 相对安装包根定位，在 Windows、macOS、Linux 上一致。

          - 源文件引用清单中不存在的占位名：生成失败，报告源文件与占位名，不交付含未解析占位的内容。
          - 清单中某条目未被任何源文件使用：一致性验证报告该条目。
          - 交付正文引用的 `.xirang/references/` 路径不在交付集合中，或完整工作面的某份交付 reference 未被任何 skill、内部 Agent 制品或 reference 引用：一致性验证报告该路径或 reference。对通过 `config project --read` 取得的默认指导，按实际字段和其登记路径核实引用；文件存在或登记在交付清单内本身不能证明入口可达。
          - 源文件缺失或不可读：报告该源文件路径，不以空内容代替。
          - `fragments.md` 中只有显式清单登记的片段名构成片段分隔；片段正文中的其他标题（包括形如片段名的小写二级标题）原样属于该片段，不截断片段。登记的片段缺失或同名片段重复时生成失败并报告片段名。

          - **片段内部标题不截断内容**
            - 公共基础片段内有一个未登记为片段名的二级标题 `## reuse`，其后还有大输出、context 查询与 Hook 作用域规则
            - common、Reviewer 与 Optimizer 制品都完整包含该标题及其后的全部规则
        acceptanceCases: []
  element:agents:
    declaration:
      identity: agents
      kind: element
      parent: participants
      title: Agents
      definition: Agents 是可代表息壤推进 Realization 的执行主体。它们理解 Semantic Model 与项目证据，形成或调和 Change，实现 Change，组织独立评估，并在用户授权下推进模型构建与 Change 收束；Agents 分为 Agent 与 Internal Agents。
    sections:
      - name: 依据与推进职责
        body: Agents SHALL 依据用户决策、Semantic Model、Change 与项目证据推进 Realization。按授权构建或重建模型，从意图或已有实现形成或调和 Change，依据本次约定及 Expected Semantic Model 落实各项改进，按适用路径组织独立评价，在用户授权下交付或放弃。需用户决定的事项保留给用户，未经授权不执行相应状态转换。
        acceptanceCases: []
      - name: 分工与反馈
        body: 主 Agent SHALL 对端到端编排负责；Internal Agents 在独立上下文中承担受托的评价、优化或实验。各方以整体目标判断工作所需的上下文和依赖，自主调查，在各自职责与授权内行动并对结果负责。职责外有价值的发现连同事实、影响和建议交给责任方。受托者反馈给主 Agent，由其判断价值、归属并安排后续。发现影响正确性、可行性或授权时只暂停受影响的工作，继续其余工作。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Agents SHALL 区分履职所需的调查与可自行采取的行动。
        acceptanceCases:
          - name: 受托实验发现更优方案
            body: 为验证方案 A，Experimenter 查到 B 在相同输入下可避免一次重复处理。它交回可复现依据、影响和建议，继续不受影响的实验；主 Agent 判断是否需要进一步设计或用户裁决，实验成功本身不表示已经采纳 B。
          - name: 既有缺陷与独立改进并存
            body: Optimizer 发现实施前已存在的排序偏差，另一项独立改进不依赖该偏差。Optimizer 交回偏差及影响，继续获授权的改进。主 Agent 核实并安排缺陷处理，不让该反馈失去责任人。
  element:apply:
    declaration:
      identity: apply
      kind: element
      parent: change-implementation
      title: Apply
      definition: Apply 是将获授权的 Change 落实为项目成果的活动。它结合项目现状实施约定方案，核实改进目标，组织独立评价、处理发现并判断完成。正式应用模型变化及封存属于 Change Closure。
    sections:
      - name: 以 Expected Semantic Model 为目标
        body: |-
          Apply SHALL 交付 [Change Plan](element:change-plan) 约定的成果，遵守本次实施约束，以 Expected Semantic Model 为项目目标状态。

          - **开始 Change Implementation**
            - 当前模型与 Delta 可推导 Expected Model
            - Apply 同时依据本次约定判断实现工作

          Apply SHALL 从首次实现和首次修正起，按计划与目标模型的全部适用承诺确定预期。对照当前实现与可用证据，追踪承诺如何兑现或失守，区分条件及其结果，识别受影响的依赖和须保持的既有行为。修改后复核这些判断、原有故障与组合结果。

          首次进入或恢复 Apply 时，Apply SHALL 先读取 Change Plan，再经 `xirang expected` 读取目标语义：先取改动索引，再结合设计中受影响及依赖的 Element 只为当前工作所需的 identity 取得期望内容，不再打开 Semantic Delta 文件或把当前 Contract 与 Delta 自行合并；正式模型有无语义内容走同一路径，不因首建增加前置检查。CLI 报告 Change 无效时不得把预览或未经校验的 Delta 当作可实施的目标。用户进入 Apply 即授权实现至 Step 6 输出；进入 Apply 的同一消息限定只读检查时，只做只读检查，不改项目。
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
          Apply SHALL 优先处理可执行的 Required Corrections，再按 `tasks.md` 中目标的实际引用与验证方向推进，遵守用户明确要求的先后次序；对未指定顺序的目标 SHALL 根据当前代码与测试现状安排实施顺序、文件、测试动作、层级、命令和具体操作。Apply SHALL 不以这些现场判断修改已确认的目标语义或业务时序。

          Apply SHALL 按实际工作维护目标和需要跟踪的修正，可细化一层。完成以实现和适用的可信证据为准，修正未附引用 或 Verify 时也须核实适用承诺与证据。子项处置完毕不证明父项完成。用户明确跳过时保留任务、原有依据、已完成工作及跳过原因。若跳过会使改进或约束落空，请用户裁决，按需交 Propose 修订 Change。仅跳过某项验证时，按其余证据判断相应保证是否成立。

          - **Change 具有目标任务**
            - Apply 开始执行
            - 先读取 Plan 和相关目标承诺，再确定实际实施与验证方法

          - **用户指定目标顺序**
            - 任务排列及 Plan 明确目标 A 须先于 B
            - Apply SHALL 在 A 完成后推进 B
        acceptanceCases: []
      - name: 处理 Required Corrections
        body: |-
          Apply SHALL 在修正或委派下一轮前综合调查整轮发现，核实实际证据、原因、影响、可选做法和代价。第一次发现问题就沿产生它的机制检查其他入口、目标和已有行为，按共用的保证检查标准确定深度，一并处理已证实的同类问题。对照当前实现核实提前审查的发现，区分 Reviewer 报告、自行证实的结果与未决事项。

          按保证检查补齐必要证据，其余缺口标明未验证。所有已证实的越界或违约均须处理，依用户意图修正实现或由 Propose 修订 Change。沿用或改变历史承诺涉及实质取舍时，查清原约束的目的和当前影响，将确需裁决的问题集中交给用户。等候答复时继续无关且可独立确定的修正。证据不支持的评价保留原件并说明处置理由；纯实现质量机会交 OPT 评估。

          简单修正直接实施。需持续跟踪、跨步骤或可能跨会话的修正才写入 Required Corrections，同因发现可合并；声明无实施目标时保留该声明，另列修正。验证修正与实际影响后提交，按整轮累计影响、风险和证据决定复审。再次失守时先核对现行要求、上次修正的实际对象及其证据能证明的范围，查明无效或漏检原因，再决定修正、撤销或调整方案。
        acceptanceCases: []
      - name: 产出可独立评估的项目状态
        body: Apply SHALL 交付已提交、可独立评估的项目状态及可复现证据。每个正常实施的 Change 至少取得一次独立整体 Review，只有用户明确要求时可跳过。单人评价或分组后独立综合均须覆盖改进目标和集成结果。并行各组按一轮处置，修正及必要复审后再独立评价当前提交的整体效果。改进及共同效果已有可信依据、本次要求和适用规范均已落实、实施目标和修正均已完成或按用户决定跳过、已请求的 Review 均已收回且发现已解决、必要验证通过且证据仍适用时，由主 Agent 判断实施完成。完成后、总结前主动读取并遵循 `apply.after`，按实际结果与用户授权交接。
        acceptanceCases: []
      - name: 提供可复现证据
        body: Apply SHALL 为当前项目状态提供可复现证据。Reviewer 无法从仓库取得或复现的证据存放在本 Change 的 Exchange，委派时在 Review Context 中登记文件路径、取得时的提交和简短说明。暂时不能取得的证据作为缺口说明，区分缺证与已证实的偏差。
        acceptanceCases: []
      - name: 集成受托优化执行
        body: |-
          整体 Review 的发现处理后，主 Agent MAY 决定委派 OPT。Optimizer 在授权范围内独立发现、选择、实施并验证行为保持的改进，分项提交；只读委派仅交付建议和依据。主 Agent SHALL 导入实际交付、阅读摘要，依据实际结果和预期价值决定是否继续，确未执行时记录简短原因。

          OPT 结束时，主 Agent 根据优化后复审指导判断累计保留改动是否需独立复审，对最终验证负责。对优化前已经存在的缺陷按普通 Review 发现处理。优化导致的问题依 Git 证据局部修正或撤销并验证，保留其他可靠工作，无法确认恢复时交用户决定。
        acceptanceCases: []
      - name: 实现取舍与维护质量
        body: |-
          Apply SHALL 选择使职责与控制流清晰、使修改集中于相关位置的抽象与代码组织：Change 的各部分保持自身内聚，部分之间的依赖经显式、最小的共享机制，而非零散修改同一代码；避免增加对当前实现没有具体收益的结构。合理的提取、增加、合并或删除抽象均可；不以文件、函数、层数或代码行数直接判断优劣，也不为假想未来扩展增加结构。

          实现纪律 SHALL 保留对删除不必要代码、使用标准库或平台能力及直接表达的偏好。

          Apply SHALL 选择能完整兑现目标的高效实现，不以改动量最小为目标。缺陷修复须定位并消除原因，重跑暴露故障的检查，并验证契约要求的受影响行为；原反例转绿本身不能证明修正完整。

          Apply SHALL 在诊断缺陷或意外失败时核对契约、区分故障暴露处与应修复处；偶发失败的单次成功重跑不作为已修复的结论。现有职责全部或部分不再属于其当前实现位置时，在选择方案前区分应退役的专用实现和仍需保留的职责，并沿按旧、新要求行事的角色或组件的实际入口，对齐仍给出旧要求的位置。已移除承诺的专用实现必须在本次 Change 内退役；既有用户数据未获明确处置授权时保持不动。
        acceptanceCases: []
      - name: 送审前按保证自查
        body: |-
          每次委派 Review 前，Apply SHALL 对本次受审工作按共享 Guarantee check 自查，先修正已证实的问题。按保证性质核实受托成果与现实风险，只复用对当前实现、条件和结果仍有效的证据。自查覆盖受审工作涉及的本次要求和模型承诺，不限于任务列举的内容。

          主 Agent 在已提交的状态上运行覆盖受审工作和可能影响的测试并确认通过，无法界定影响时运行全套。在实际受审检出通过 CLI 创建委派，核对每份交付与受托范围后分别导入。实施目标已完成、提交且能独立验证，预期减少返工、降低风险或辅助后续决策的收益值得投入时，可在独立检出提前局部审查，继续实施其余工作。整体 Review 在各项改进已落实，实施目标与修正已完成、获准跳过或仅因暂不可得的证据而待办时发起。提前审查不替代整体判断。
        acceptanceCases: []
      - name: 实施中的设计反馈与恢复
        body: |-
          Apply SHALL 在首次进入或恢复实施前核对整个 Change 的语义就绪状态。可能改变目标、范围或既定方案的未决决定、计划与目标模型相互冲突或不符合确认设计，以及缺失的必要制品阻塞进入实施。只开始已授权且整个 Change 就绪的工作。

          准备、实施、实验、修正和质量验证中出现的设计问题按 common 的 Decisions 判断。事实先查证；已确认意图能确定的处理直接落实并说明。需要用户选择且方案与后果已清楚时直接请求裁决，需要探索时返回 Explore。设计裁决交 Propose 记录，设计性制品的修订由 Propose 完成。进行中优先解决待决问题，在裁决前暂停依赖它的实施及追加验证，继续不受影响的工作。歧义影响判断时说明各合理解释及其后果，暂不作依赖该解释的结论。明确但明显不可行或代价失衡的承诺，依据当前目标如实评估既有证据，单独建议修订。正式返回实施时复核整个 Change 就绪性。

          恢复时在实际实施检出核对基线，结合任务、Git、Quality 与 Exchange 确认进展。按当前目标和提交重评受影响的实现、证据和独立意见，重开依据失效的工作，保留仍适用的进度，在原授权内继续。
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
          - name: 自查发现真实偏差
            body: 主 Agent 送审前发现受管祖先目录为符号链接时实现会经过该链接，违反目标。先修正原因并重新验证相关路径，再委派 Reviewer。
          - name: 暂时缺证
            body: 本次方案明确要求在真实站点验证自动登录。夹具通过，站点暂不可用。完成可独立进行的检查并标明缺口后可先审；所需证据取得前不能勾选该目标或宣布完成。
          - name: 进行中的依赖与重新进场
            body: 实施中发现一项明确承诺的代价与目标明显不相称。主 Agent 说明已有证据反映的偏差或缺口，优先推动修订，暂停依赖裁决的实现与追加验证，继续独立工作；若在裁决未决时正式恢复 Apply，整个 Change 未就绪，不能仅按已就绪的部分开工。
      - name: 改进成果与证据
        body: 按 [保证检查](element:agent-prompt-guidance)，Apply SHALL 优先核实各项改进及其共同效果，工作流从实际入口查到结果。深入核实有现实依据的严重风险和重要回归，其余按风险取证。遵循项目及本次的验证要求，产生外部副作用须先获授权，必须由用户参与的操作集中提出。必要证据暂不可得时可带着明确缺口先审，继续能独立完成的工作；补齐前相应工作保持待办。
        acceptanceCases: []
  element:apply-quality-integration:
    declaration:
      identity: apply-quality-integration
      kind: capability-specification
      parent: apply
      title: Apply Quality Integration
      definition: Apply Quality Integration 是主 Agent 将独立审查、发现处置、可选优化与完成判断衔接到实施工作的能力。它使每次处置对应实际受审状态和项目证据，不代替独立评价或用户对目标的裁决。
    sections:
      - name: Scope and Non-goals
        body: 主 Agent SHALL 对受审工作、自查、委派范围、整轮意见处置、后续投入和最终验证负责。Reviewer 独立判断，Optimizer 受托检查或改进，CLI 校验操作所需的确定性事实。主 Agent 自查和 Optimizer 自测均不能替代必要的独立评价。任务进度由主 Agent 维护。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **从实施进入审查。** 主 Agent SHALL 在已提交的实施目标可单独验证、对后续返工、风险或判断的收益值得投入时选择早审，不要求先合入。各项改进已落实，实施目标和修正均完成、用户明确跳过或仅因暂不可得证据待办时请求整体 Review，缺口在委派上下文说明。只有用户明确要求才可跳过。

          **委派与收齐。** 每次委派 Review 前，按共享 Guarantee check 自查本次受审工作，修正已证实的问题。以已提交的状态运行覆盖该工作和可能影响的测试并确认通过，无法界定时运行全套。将仓库中无法取得或复现的证据存入本次 Exchange，在 Review Context 中登记路径、提交、简述及另列的已知缺口。通过 CLI 从受审检出建立委派，提供原始项目根、Change 名与编号，并按需提供 Reviewer 所需的补充背景。Windows、macOS 和 Linux 均由 CLI 按平台路径定位原始工作区与实际检出。

          提前审查在独立、干净、固定于受审提交的 detached 检出进行，实施可继续；导入相应意见且不再使用后移除该检出。其他审查保持实施检出和受审提交至意见导入完成，其间允许本 Change 的 Quality 更新。每份交付到达时核对委派与实际范围，在实施检出原样导入。默认一位 Reviewer 负责目标与整体。大型 Change 按提案中相对独立的改进目标名称分组时，并行各组构成一轮。部分意见到达后可先调查，待该轮意见收齐并导入后再修改受审工作。

          **整轮调查。** 主 Agent SHALL 阅读摘要，按需取得原始交付；对影响决定的实质性发现直接查阅足够的原文及依据。修正或委派下一轮前，结合受审与当前提交、用户意图、目标和证据，综合核实该轮发现、原因、影响、可选方案和修正代价。提前意见对照当前工作核实。首次发现时追到产生问题的机制，按保证检查的深度核查它影响的其他入口、目标与已有行为。区分所报告的情况、自行证实的情况和待决问题。每项实质发现均应能说明处置及其依据。

          | 核实结果 | 处置 |
          | --- | --- |
          | 已证实的实现缺陷 | 无需等待裁决时，在授权内消除原因，同机制的已证实问题一起处理。归因不同于评价时，用证据解释原故障。 |
          | 实现越界或违反计划或模型要求 | 依据当前意图查明哪一方有误，即使偏差很小也使两者一致。已确认意图足以确定的修订经 Propose 落实并说明。 |
          | 改进成果或重大风险缺少必要证据 | 主动补证，暂不可得时继续其他工作，缺口保持可见。默认对其他普通情况仅标明未验证，不单凭缺证阻塞。 |
          | 歧义影响判断 | 说明各合理解释对实施或评价的影响，先解决选择，再作依赖该解释的判断。 |
          | 承诺明确但似不可行或明显不相称 | 按当前目标核实已有证据和偏差，另提修订建议，优先推动裁决。 |
          | 证据不支持评价 | 保留原评价并用实际证据说明不采纳的理由。 |
          | 纯实现质量机会 | 交由 OPT 评估。 |

          **裁决与修正。** 对必须在原承诺和当前方向之间选择的事项，查明原约束的目的、是否仍适用和各选项的后果。涉及目标以外的既有行为时说明触发条件和范围区别。合并依赖同一决策的发现，集中说明需要用户判断的问题、对预期改进的影响和推荐理由。改进状态只在用户尚未知晓、状态改变或用户询问时说明。选项清楚时直接请用户裁决，需要探索时转 Explore。等待裁决期间暂停依赖裁决的实施及追加验证，继续可独立确定的工作。同轮已获裁决交 Propose 记录并按需修订，复用已有决定，返回后按当前目标重评影响。简单修正直接处理；需持续跟踪、跨步骤或可能跨会话时才维护 Required Corrections。核实修正结果及受影响行为后提交。

          **复审与收敛。** 处置完整轮后，按项目 `reassessment` 指导判断累计修正。核对既有结论是否仍适用。默认存在重大风险或明显不确定性时独立复审；影响明确、低风险且证据充分时可依靠已有验证。确认原发现的修正优先续用原 Reviewer，反复未解决、怀疑盲区或重大风险需要第二个判断时可以换人。复审针对具体改动和实际影响，只有原结论大范围失效才相应扩大。补证、修改措辞或更换 Reviewer 本身不决定范围。项目可要求所有修正均复审，或在复审指导中约定轮次提醒。依据每轮实际进展、问题、风险和继续投入的价值判断收敛，默认不设轮次上限或提醒。

          **分组后的整体评价。** 处理分组发现时，先完成能独立确定的修正、验证和提交。按修正复审指导判断哪些分组结论仍适用、哪些修正需要针对性复审、哪些组需要重新评价。完成必要复审后，主 Agent 针对当前提交另建整体委派，引用相关分组及复审意见。默认续用一位组内 Reviewer，必要时另请一位。核实各项目标和集成结果均得到独立评价。

          **优化与完成。** 处理整体 Review 后可委派 OPT，首次覆盖整个 Change，后续可缩小。主 Agent 导入实际交付，按结果和预期价值决定是否继续。确未执行时记录简短原因。结束时单独按 `optReassessment` 判断累计保留改动。改进及组合结果已有可信证据、计划与模型要求均已兑现、适用任务均已完成或经用户明确跳过、已有独立整体评价或用户明确要求跳过、所请求的 Review 都已返回且发现得到解决、所需验证通过、必要证据充分并仍适用时，主 Agent 才可认定实施完成。随后在总结前读取并遵循 `apply.after`。

          **恢复。** 核实实施基线，结合任务、Git、Quality、Exchange 和当前目标确认工作进度。按需读取已导入的原始意见及其提交，核对用户裁决和修订结果。检查已交付而未导入的资料，核实适用性并续办未竟工作。既往进展和证据仍有效时复用；用户明确要求从头验证则保留历史，在当前提交上重新整体审查。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          主 Agent SHALL 按以下条件处理不完整或失效的依据：

          - 无关的未提交改动影响委派时，暂停该委派，请用户决定如何处理。委派无效、受审检出或提交不符时，先核实正确位置和提交，按仍需的范围重新委派。文件送达但导入失败时保留原件，修复后按同一委派重试；不能恢复的缺失意见重新取得。已有正式评价不因 Exchange 丢失而失效。旧格式或损坏记录保留原件，向用户说明诊断。
          - 缺失结果不算已审查。等待超时不代表失败。已开始整体 Review 时仍可收到提前审查意见，逐条导入并核实其对当前实现的影响，不能凭到达先后、Git 祖先关系或其他评价认定问题已经解决。
          - 同一保证修正后再次失守时，再次修改前对照当前要求、前次修正的实际对象与证据证明的范围，查明复发原因，重评共同机制和方案的适用性。修复或撤销引入回归的改动，复核原故障和涉及同一机制的其他相关情况。投入明显不相称时说明取舍和建议，交用户决定修订目标、换方案或继续投入。
          - 仅跳过验证步骤不取消目标。跳过会使目标未被实现时须经 Propose 修订；跳过的历史引用不能证明已兑现承诺。显式声明无实施目标的 Change，仍须核实实际改进与修正。
          - OPT 报告的原有缺陷按普通发现处理。保留的优化造成问题时按实际提交局部修正或撤销，验证并保留其他可靠工作。中断不代表已交付。可接续的 OPT 由主 Agent 说明恢复原委派、进展和下一步，接手者核对原起点以来的提交、现场和证据；归属不明或不能确认可靠恢复时，停止受影响的工作并向用户说明证据。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 对照实际委派、项目行为、原始意见和处置结果判断。
        acceptanceCases:
          - name: Windows 与 POSIX 上的两处根目录
            body: 原始根为 `C:\repo`，实施工作树为 `C:\repo\.worktrees\demo`。普通 Review 在原始根误建委派被拒，主 Agent 改在实施工作树建立委派，仍以原始根定位资料。对 `/repo` 与 `/repo/.worktrees/demo` 结果相同。委派错误不构成实现评价。
          - name: 部分意见与提交变化
            body: 提交 A 的两组独立委派只导入第一组时中断。恢复后不能用第一组替代第二组或整体判断。若第二组对应的受审 HEAD 已变为 B，该委派不能改绑，针对实际改动重评适用范围并补齐必要评价。A 的原始评价保持原样。
          - name: 分组后先修正再综合
            body: 两组并行审查 C1。先到的意见指出 Record 写入缺陷，主 Agent 导入并调查，另一组仍在审查时保持 C1。收齐并导入后修正原子写入、验证并提交 C2。默认策略要求独立复审修正与实际影响；若只有一组的原判断大范围失效，重评该组，保留另一组仍适用的依据；若两组都依赖被修正的写入机制且原判断均大范围失效，则重评两组。完成所需复审后，另建引用相关意见的整体委派，核实当前提交的端到端结果。其间中断，恢复时不能把分组或复审意见当作已有整体评价。
          - name: 早审与晚到意见
            body: G1、G2 建立可独立验证的共享机制，G3、G4 会复用该机制。主 Agent 委派 Reviewer 在独立检出审查 C1，同时继续实施。C2 的整体评价已导入，早审才指出 C1 的缺陷。主 Agent 仍导入 C1 的评价，核实该问题在 C2 是否成立。若仍成立则修正、验证并判断复审；不能仅凭已取得整体意见完成。
          - name: 整体审查期间收到早审缺陷
            body: 提交 C2 正在实施检出接受整体 Review，独立检出的 C1 意见此时返回。主 Agent 可导入 C1 的意见并核实影响，保持 C2 受审状态，待整体评价导入后再落实仍需的修正。若 C1 与另一分支合入 C2，两边各自拿到的局部意见仍不能证明 C2 的集成结果。
          - name: 早审的收益
            body: 前两个目标建立后续八个目标会共用的机制，独立早审能避免大量返工，值得安排。若各项相互独立，或只剩最后一项且后续无法受益，不因目标重要而加审。
          - name: 首次发现就核对同一机制
            body: 一条意见只报告错误消息带出原始正文。主 Agent 沿同一诊断机制检查 Contract 标识、Record 补丁及别名键对应的入口，核对文本、JSON、修复信息和失败后原件。已经证实的同因问题一起修正，并核对直接书写的同名键仍可用于定位。不能假定未经核实的入口也有问题。
          - name: 同一承诺再次失守
            body: 第 14 轮发现恢复中的 Build 会经过快照路径上的符号链接，之前修正仅处理了被点名的路径。主 Agent 核对覆盖、复制、校验、提升共用的处理方式与祖先目录对结果的影响，查明漏检原因并整体解决已证实的问题。轮数本身既不触发用户裁决，也不能代替必要复核。
          - name: 可独立修正与待裁决事项并存
            body: 同轮两条发现依赖同一项历史约束是否继续适用，另一条是独立的明确实现缺陷。主 Agent 核实整轮后将前两条合并，说明取舍和对改进的影响；等待用户时修正第三条。决定落实后针对整轮累计修正判断复审。
          - name: 本次范围外的现有行为
            body: 用户已获知改进状态且没有变化。Reviewer 发现配置文件为项目内符号链接时 setup 失败，该行为不属于本次承诺。若确需用户决定是否扩大范围，主 Agent 说明触发条件、既有行为与本次目标的区别及取舍，不重复已知的改进状态。
          - name: 误判和微小偏差
            body: Reviewer 称输入为空时未报错，实际受审入口已明确拒绝该输入。保留评价并说明反证。另一个入口证实违反 Contract，影响虽小仍需解决，不能因成本较高而自行接受。
          - name: 恢复后核对裁决
            body: 已导入意见中的一个范围问题尚未提交用户就中断。恢复时摘要没有原文，主 Agent 从历史取得该问题，核对目标和现有依据，确有取舍才请求用户决定。若已有裁决且修订已正确落实，则不重新询问。
          - name: 措辞修订与实际行为变化
            body: 意见针对 A，Propose 在 B 澄清措辞。先前判断仍适用、影响明确且已有充分证据时可继续，不另建评价。若 B 改变验收结果且存在重大风险，则按新承诺修正或补证，默认独立复审受影响的工作；原意见仍属于 A。
          - name: 多轮修正与更换人选
            body: 第一次修改只修正诊断字段名且已从实际入口核实，默认可不再委派。后续修改 Record 原子写入，默认需复审；原 Reviewer 已多次漏掉相同机制时可换人，复审仍针对该改动和实际影响。项目若明确要求每次修正复审，则字段名修正也要委派。
          - name: 只读交付与累计影响
            body: Optimizer 实施并提交了多个入口依赖的 Delta 解析改进，随后一次只读检查没有保留新改动。两次交付都导入，仅后一次无改动。OPT 结束时按优化后策略判断累计改动，默认仍须独立复审共享解析机制。
          - name: 无实施目标时的证据缺口
            body: "`## Goals: none`，用户选择先审查，已导入整体意见，但缺少该项目明确要求的真实登录结果。两组待办均为零也不能执行完成 Hook。补齐证据并判断原意见是否仍适用。"
          - name: 恢复后的完成判定
            body: 目标全部勾选，R1 的修正已提交，但本次约定验证依赖的外部环境尚不可用，整体意见已指出缺口。保持 R1 待办，继续补证。取得证据并核实适用范围后，根据风险决定是否复审，处理完所需工作再执行完成 Hook。
  element:apply-role:
    declaration:
      identity: apply-role
      kind: element
      parent: agent
      title: Apply Role
      definition: Apply 是负责实施约定方案、验证改进目标并组织独立评价的 Agent 工作身份。它对范围内的修改、任务安排、纠偏与完成判断负责，不替代独立 Reviewer，也不执行正式模型同步或归档。
    sections:
      - name: 写入项目实现
        body: |-
          Apply Role SHALL 在 Change Implementation 范围内修改项目文件。

          - **Apply 识别待落实改动**
            - 当前状态不符合 Expected Semantic Model
            - Agent 写入实现所需修改

          Apply Role SHALL 对实现与验证范围负责：遵守计划中的约定与目标模型的全部适用承诺，落实已定方案；修正缺陷时定位原因并验证实际影响，不以通过单个反例代替交付。

          Apply Role SHALL 按需使用共享诊断和退役指导，依计划和契约确定修复位置，不凭报错位置或绿灯认定原因。它负责使已移除或迁走的职责不再由原位置提供、旧要求不再在其他位置生效，同时保留有效职责；不将退役授权扩展到用户数据，遇需用户裁决的兼容或数据处置缺口时说明影响。

          Apply Role SHALL 负责诊断、呈现问题、请求裁决、维护任务进度和处理修正。设计探索交 Explore，直接取得的设计裁决交 Propose 记录，设计性制品修改由 Propose 完成。Apply 不维护 Decision Record，不核对 Record 覆盖，不判断修订流程的深度，不自行定点修订。恢复后对受影响的实现和证据负责。
        acceptanceCases: []
      - name: 交付状态与证据
        body: |-
          主 Agent SHALL 负责实际提交、适用验证和独立评价的交接。负责取得能判别各项改进及其组合结果的可信证据，工作流须从实际入口核实代表性结果，必须由用户参与的步骤一次提出。对 Reviewer 不能自行取得或复现的证据登记 Exchange 引用，暂不可得时明确缺口。主 Agent 选择提前局部审查时机，组织默认必需的整体 Review，只有用户明确要求才跳过。逐次建立委派、核对范围并导入原始交付。

          主 Agent 负责是否委派 OPT、是否继续投入和累计改动的复审判断。结合 Git、任务、质量历史与当前证据核实完成条件，确保已请求的审查均已返回、发现得到解决且必要验证成立。实施完成后执行完成 Hook，报告实际结果和仍有的限制。归档需用户授权，由 Archive 编排。
        acceptanceCases: []
      - name: 处置独立评价与缺陷反馈
        body: |-
          主 Agent SHALL 对整轮 Review 发现的调查、取舍、修正、提交与复审判断负责。独立核实证据和原因，首次发现即检查同一机制影响的其他入口、目标和已有行为；整合重复发现，决定需持续跟踪的修正。不同归因要能解释原故障；不采纳缺乏依据的发现时保留原意见，说明判断依据。Optimizer 提供的既有缺陷证据由主 Agent 接收处置。

          主 Agent 依据 common 的 Decisions 解决实现与目标的偏差。能独立确定的事项自行处理，设计修订交 Propose。需要用户取舍时先查清影响与代价，合并同一决策影响的问题，在等待裁决时继续不受影响的修正。主 Agent 依据整轮实际效果和适用指导决定是否复审、复审对象及人选。
        acceptanceCases: []
  element:apply-workflow:
    declaration:
      identity: apply-workflow
      kind: element
      parent: apply
      title: Apply Workflow
      definition: Apply Workflow 是主 Agent 进入或恢复 Apply 时的工作流程。它依据用户授权、制品、实际提交、进度和证据衔接实施、独立审查、可选优化与完成交接。具体修法、任务细化及受托者的工作协议各由相应指导承担。
    sections:
      - name: Apply 完成时输出 archive 指引
        body: |-
          主 Agent SHALL 在各项改进及其共同效果已有可信依据、计划的实施要求与目标模型的适用承诺已兑现、全部实施目标与 Required Corrections 完成或经用户明确跳过、已取得独立整体 Review 或用户明确要求跳过、已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时判断实施完成。随后在总结前主动读取并遵循 `xirang hooks --read apply.after`。

          总结只提供用户尚未获知或发生变化的信息：两组进度、实际审查与跳过情况、发现如何解决、优化结果或未执行原因、仍有的问题和证据缺口、最终验证依据。继续使用同一实施工作区和分支，工作树由后续授权的 Git 操作处理。已获归档授权时进入 Archive，否则在末句用实际 Change 名提示 `xirang-archive-change`，由 Archive 负责后续交付检查。
        acceptanceCases: []
      - name: 记录 Change 基线
        body: Apply SHALL 在准备后、实施前于选定的实际实施检出运行 `xirang quality baseline "<name>"`，在任何转移提交前记录基线。首次记录默认取 HEAD；交接已指定实现起点时以 `--base` 保留该起点。在没有 Change 隔离记录的 linked worktree 中，须同时以 `--exchange-root <sourceRoot>` 指定经核验的 Exchange 所属 checkout 根。若未提交的修改仅涉及本 Change 目录和绑定 Record，可直接记录。若列出其他未提交路径，询问用户纳入或停止，只有用户选择纳入时才保留原起点并带 `--include-dirty` 重试。建立基线时保持原件。已有基线时只核对实际检出与分支，不因 HEAD 推进而改写。恢复时在当前检出核对；位置不符则暂停，在记录的实施检出与分支恢复。
        acceptanceCases: []
      - name: 提交说明按用户指导
        body: Apply 期间主 Agent 的每次提交 SHALL 按 `xirang config project --read git.commitGuide` 输出的指导编写提交说明；该配置未设置或文件不可读时按常规约定撰写简洁说明。框架不规定提交说明的格式。Optimizer 按同一项目指导为自己保留的改进分项提交。
        acceptanceCases: []
      - name: 按问题性质转入探索或修订
        body: "`xirang-apply-change` SHALL 按 common 的 Decisions 区分证据可查明的事实、可独立推导的处理和需要用户裁决的设计问题。需要探索时读取 `.xirang/references/explore/return.md`；直接获得设计裁决或需修订 Change 时转 Propose。该规则适用于准备、实施、实验、审查、修正与恢复。进行中优先解决待决事项，暂停依赖裁决的实施和追加验证，继续无关工作。返回实施前核实整个 Change 就绪、实际检出和基线，依据修订后的目标重评实现与验证。仅继续已获授权且仍适用的工作。"
        acceptanceCases: []
      - name: 准备与恢复
        body: |-
          `xirang-apply-change` SHALL 先确定并告知实际 Change，通过 `xirang status --change "<name>"` 取得制品路径和进度。`blocked` 或缺少必要制品时，指出形成制品或清单的具体缺口并交 Propose。加载共享模型上下文，先读完整 Plan，再按 `model/expected.md` 结合 `xirang expected` 索引与设计指向的对象读取改动及不变的依赖。核对全 Change 与已确认设计，不能把 `ready` 直接当作语义就绪。任务进度只描述任务本身，Dashboard 以 “Tasks Done” 标示任务全部完成的分类。

          恢复时以实施基线、`tasks.md`、Git、Quality 与本次 Exchange 判断已完成的工作。缺少判断所需的评价细节时读取正式历史，对照已确认决定及其实际落实情况。从第一个尚未完成的适用步骤继续。接续中断且未交付的 OPT 时，向原执行者或接手者明示恢复原委派，交代进展与下一步；已有交付文件时先核实并处理原件。用户明确要求从头验证时保留已有历史，针对当前已提交状态重新取得独立整体评价。
        acceptanceCases: []
      - name: 实施与证据
        body: Apply SHALL 在进入 Implementation 时读取 `.xirang/references/apply/implementation.md`，处理任务文件时读取 `.xirang/references/artifacts/tasks.md`，按实际需要加载适用的诊断、退役或实验指导。修改前，以计划和目标模型的适用承诺对照当前实现与可用证据，追踪实现如何满足或违反承诺，识别受影响的依赖、需保持的既有行为和能揭示失守的证据。修改后重复改前检查，验证受影响的承诺，确认原有故障已解决，按共用 Guarantee check 的深度复核依赖与既有行为。仅复用对当前实现、适用条件及结果仍有效的证据，区分已发现的问题与已验证的修复。配置、schema、模板和指令的证据来自运行时或生成面消费者。
        acceptanceCases: []
      - name: 审查与优化的进入时机
        body: |-
          Apply SHALL 在相应决策点提供指导。实施中可为已完成、已提交且可独立验证的实施目标安排提前审查，前提是对剩余工作的收益值得额外成本。其余实施可继续。各项改进已实现，实施目标和修正均已完成、经用户跳过或仅等待暂不可得的证据时，请求整体 Review 并在 Review Context 记录缺口；用户明确要求跳过时尊重该决定。单个目标完成不自动推进整个 Change。

          实际委派时使用 `quality/review.md`；处理意见或自查发现同一保证再次失守时使用 `quality/review-findings.md`。处理整轮发现后按 `reassessment` 判断是否需要复审。并行各组为一轮，修正及必要复审后另行委派当前提交的整体评价。整体审查处理后可通过 `quality/optimization.md` 委派 OPT，结束时按 `optReassessment` 判断累计保留改动是否需要复审。完成判断与交接由 `apply/output.md` 承担。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 核对实际恢复位置与后续动作。
        acceptanceCases:
          - name: 初次进入与恢复位置
            body: 仅 Change 自身制品与绑定 Record 未提交时，记录基线不询问用户。另有无关文件时，用户选择停止则不纳入。已在工作树记录基线却从原始目录恢复时，核对失败，不能用原始目录重记基线。
          - name: 继续已提交的审查工作
            body: G1 已完成、G2 仍需实现，G1 早审正在进行，继续 G2。之后整体评价已导入、修正 R1 待办时中断。恢复后先从原始意见和实现核对 R1，继续未完成的修正，不因已经有整体评价而直接完成。
          - name: 完成判断与交接
            body: 用户只授权 Apply。目标完成、必要证据充分、各项审查及处理完成，主 Agent 未运行 OPT 并记录原因。此时先读取完成 Hook 再总结，末句提示实际 Change 的归档方式，工作区与分支保持不变。用户已授权 Archive 时从同一位置进入归档。
          - name: 任务进度不等于实施完成
            body: 所有任务已完成，整体评价尚未返回。只报告任务已完成，不触发完成 Hook。Dashboard 按任务分类时使用 “Tasks Done”，不把它标成 “Completed Changes”。
  element:arch-validate:
    declaration:
      identity: arch-validate
      kind: capability-specification
      parent: deterministic-operations
      title: Arch Validate
      definition: Arch Validate 是对当前正式模型或活动 Change 的期望模型进行只读记法与语义校验的命令。它判定完整模型是否有效，不承担任务进度判断或模型写回。
    sections:
      - name: Scope and Non-goals
        body: "`arch validate` SHALL 只读检查正式模型或指定活动 Change 的完整目标模型，不应用差量，不生成持久输出，不承担任务校验。"
        acceptanceCases: []
      - name: Business Logic
        body: |-
          无选择时 SHALL 校验 Formal 四分区的记法与语义。`--change <name>` 使用 Change 编译器在同一只读基准上联合应用四分区的声明，检查操作、身份前置条件、完整目标及严格移除。校验覆盖唯一根、非根唯一父节点、无环包含、precedes 无环、Metamodel、关系端点、适用契约及其结构。正常无诊断时退出 0，默认静默；JSON 在 `data` 返回 `{scope, valid, counts}`，`scope` 为 `{model: "formal"}` 或 `{model: "expected", change}`，`counts` 给出 errors 与 warnings 数。发现错误时非零退出，JSON 仍返回 `valid: false` 与计数。诊断以 `identity` 字段指明所涉对象。

          完整校验 SHALL 按 [语义验证](element:semantic-validation) 核对正文中的 Element 引用；目标不存在时失败，普通链接不受影响。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 不接受独立 Delta 路径选项。`--change` 指向不存在或非活动的 Change 时 SHALL 报 `UNKNOWN_CHANGE` 并非零退出，列出可用 Change，不按空 Delta 判为有效。参数、来源、记法或语义错误 SHALL 非零退出，保留适用的来源、身份、字段与位置及修正指导。无效操作不得解释为追加合并。诊断默认写 stderr，JSON 经统一对象交付。仅有警告不阻止成功。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、操作与可观察结果验收。
        acceptanceCases:
          - name: 验证语法正确的模型
            body: |-
              - 模型四分区语法正确
              - 运行 `xirang arch validate`
              - 成功且无问题时默认两条流为空，JSON 返回 `success: true` 与 `data: {scope: {model: "formal"}, valid: true, counts: {errors: 0, warnings: 0}}`
              - 退出码 SHALL 为 0
          - name: 验证失败时显示错误
            body: |-
              - 模型语法错误
              - 运行 `xirang arch validate`
              - 默认在 stderr 显示具体错误，JSON 对象的 success 为 false，diagnostics 给出原因和下一步
              - 退出码 SHALL 为非零
          - name: 检查 precedes cycle
            body: |-
              - 模型包含 precedes cycle: A → B → C → A
              - 运行 `xirang arch validate`
              - SHALL 检测到 cycle
              - SHALL 输出错误 "Precedes cycle detected: A → B → C → A"
              - precedes relations MUST 形成 DAG
          - name: 检查 containment cycle
            body: |-
              - 一个非根 Element 的 parent chain 形成 cycle
              - SHALL 检测到 containment cycle 并输出错误
          - name: 检查非根 Element 恰有一个 parent
            body: |-
              - 一个非根 Element 没有 parent
              - SHALL 输出 "Element <id> has no parent" 类错误
          - name: 校验有效的 Change 目标
            body: |-
              - change 包含四分区 Semantic Delta
              - 运行 `xirang arch validate --change sample`
              - SHALL 验证 operations、identity preconditions、完整 target payloads、containment、Metamodel、relationships 与 strict removals
              - validation 成功时 exit code SHALL 为 0
          - name: 无效的空操作块
            body: 活动 Change 中声明了操作块却没有条目，报告结构错误，提示省略空操作块。不把明确的 `.delta-noop` 无差量声明当作空操作块。
          - name: Partial target 失败
            body: |-
              - MODIFIED element 缺少必填完整 target fields
              - SHALL 返回包含 identity、field 与 source location 的 ERROR
          - name: Formal snapshot 不被修改
            body: |-
              - 执行任意 `arch validate --change sample`
              - command SHALL NOT 写入 Formal model、Contracts 或 change artifacts
          - name: Raw extend delta 被拒绝
            body: |-
              - delta 使用 raw LikeC4 `extend` 作为 reconciliation operation
              - SHALL 返回 unsupported delta syntax ERROR
              - SHALL NOT 将 additive merge 当作 target replacement
          - name: 仅接受活动 Change 选择目标
            body: "`arch validate --delta anything.c4 --json` 非零退出，返回一个带诊断的失败对象，不读取该路径或写入模型。"
          - name: 不存在的 Change
            body: "运行 `xirang arch validate --change nochange --json`，或以已归档 Change 名运行。非零退出，诊断为 `UNKNOWN_CHANGE` 并列出可用 Change，不返回 `valid: true`。"
  element:authoring-conventions:
    declaration:
      identity: authoring-conventions
      kind: element
      parent: references-home
      title: 共享语义写作指导
      definition: 共享语义写作指导规定如何把项目意图组织为可独立理解、相互协调、可持续维护的模型。它面向建模与演进中的作者；业务行为的推演由专用指导细化，工作面的安装与载入由参考交付机制负责。
    sections:
      - name: Progressive Rigor
        body: |-
          息壤 conventions SHALL 默认保持轻量，只在风险或协调复杂度要求时按比例提升严谨度。

          - **Routine change specification**
            - change 是本地且低风险
            - authors 使用简洁、behavior-first Sections，最小仪式

          - **High-risk or cross-boundary change specification**
            - change 跨团队、跨仓库、破坏 API contract、迁移密集或安全/隐私敏感
            - authors 按比例增加细节与显式验证期望
        acceptanceCases: []
      - name: Structured Format for Behavioral Contracts
        body: |-
          Element Contracts SHALL 使用一致、可解析的结构与规范关键词；每份 Contract 通过其宿主 Element 单元自声明绑定唯一 owner。

          - 在 Element Contract 中记录规范语义时，SHALL 使用 level-3 heading 格式 `### Section: <标题>`，并紧跟 SHALL 或 MUST 语句描述目标行为或保证。
          - Section 标题 SHALL 描述持久、可验证的规范承诺，并保持简洁。
          - Section 正文 SHALL 使用最能完整表达该大点语义的载体；规范 SHALL NOT 强制单一载体，也 SHALL NOT 要求固定的子标题结构。组内 MAY 使用自定子标题组织内容，子标题不构成 identity。
          - 承载关键验收用例时，SHALL 使用 `#### Acceptance Case: <名称>` 表达该用例，为验收与验证提供具体依据。
          - Acceptance Case SHALL 表达可观察的验收结果，仅针对本次演进的实现选择与排除、方案取舍及其理由由 `design.md` 承载，实施工作由 `tasks.md` 承载。

          编写示例代码 SHALL 使用 Markdown 代码围栏。关键词写在 Section 自身的 Markdown 正文里，不依赖链接标题或原始 HTML 节点；链接标签可以承载规范正文。Markdown 块外的普通段落按正文理解，不按 HTML 标签推断作者意图。
        acceptanceCases: []
      - name: Header-Based Section Identification
        body: |-
          Section 标题 SHALL 作为 Formal 与 change-local 源之间的 unique identity。Section operation vocabulary SHALL 只有 `ADDED`、`MODIFIED`、`REMOVED`。

          - 处理 delta changes 时，SHALL 使用 normalized exact `### Section: <标题>` header 匹配；normalization SHALL 为 trim 后 case-sensitive equality。
          - Section 标题变化时，change SHALL 在 REMOVED section 声明 old title，并在 ADDED section 包含 new title 的完整目标 Section；MUST NOT 使用 `## RENAMED Sections`，因为标题即 identity。
          - 创建或修改 Sections 时，target Contract 内 SHALL 不存在 duplicate normalized headers；validation SHALL 将 duplicates 报为 ERROR。
          - Acceptance Case 标题变化且没有 stable identity 时，SHALL 显示一个 REMOVED 与一个 ADDED；SHALL NOT 自动推断 rename。
        acceptanceCases: []
      - name: 变更内 Contract 表达目标稳态
        body: |-
          Change-local Section Entries SHALL 使用 ADDED、MODIFIED、REMOVED。ADDED/MODIFIED 携带目标状态下成立的完整内容；正文不承载相对其他状态的变更叙述，MODIFIED 保留该目标中仍成立的案例及 exact Section title。REMOVED 只声明所移除 Section 的 identity，不携带正文、理由或迁移安排；这些安排属于 Change Plan。

          Acceptance Cases 是宿主 Section 的内部结构，不独立携带修改语。目标中不存在的案例在完整目标 Section 中省略；呈现层可根据两状态派生案例差异，不把派生操作写回源。

          - 删除一个 Section：REMOVED 只含其标题；Expected Model 不保留该 Section 或删除叙述。
          - 修改一个 Section 并取消其中一个案例：目标正文直接表达仍成立的承诺和案例。
          - 改名 Section：REMOVED 声明旧身份，ADDED 声明新身份及完整目标内容。
        acceptanceCases: []
      - name: semantic-model instruction 区分结构 token 和填充 prose
        body: 写作指导 SHALL 区分结构标记与自然语言。`### Section:`、`#### Acceptance Case:`、`Key Acceptance Cases`、修改语、identity、schema keys、路径、命令及代码标识保留原文；自然语言遵循有效 proseLanguage。MODIFIED Section 使用准确的原有标题。
        acceptanceCases: []
      - name: Change Review 使用统一 Diff IR
        body: |-
          系统 SHALL 通过同一 Diff IR 支持 Agent 与用户审阅 active change 的 effective semantic changes。

          - **审阅变化**
            - 审阅一个 active change
            - Agent 与用户 MAY 使用 `xirang validate --change <name>` 查看 concise preview
            - MAY 在 `xirang view` 选择该 active change 查看 Contract 与结构 diff

          - **Review projections 一致**
            - 同一 Formal 与 change inputs 未变化
            - CLI、JSON 与 Web SHALL 使用一致的 identities、operations、counts 与 diagnostics
        acceptanceCases: []
      - name: Verb–Noun CLI Command Structure
        body: |-
          CLI 命名指导 SHALL 优先采用动作明确的顶层命令；具有内聚生命周期的持久资源可使用稳定名词命名空间，命名空间只聚合该资源的相关操作。

          - setup 表达工作区初始化动作。
          - candidate init/status/validate/promote 聚合 Candidate 生命周期。
          - 未注册命令应报告不存在，不隐式转发到其他操作。
        acceptanceCases: []
      - name: 模型演进中的目标表达
        body: |-
          Agent SHALL 先依据预期改进识别必须修改的 Element。沿层级、类型化关系、显式引用和搜索结果追查对象内外的影响，包括定义变化的使用方、规则与案例的相互影响。重审抽象层次和职责归属；为层级不能表达的实际协作、依赖与约束维护 [Relationships](element:relationships)，不从链接增减推断关系。

          在这些必须修改的对象内同步维护过时、不完整或不协调的语义与组织，审阅时说明额外修订。仅作为上下文阅读的对象不因此进入差量。表达准确且适合本层时沿用原文，包括用户原话。迁移、合并、拆分与移除时逐一辨别承诺是转移还是终止；保留仍适用的条件、数值、例外、时序与确认案例。重构或文件删除不授权取消承诺。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 撰写者 SHALL 区分实现取舍与规范承诺，保留可判定的行为。
        acceptanceCases:
          - name: 实现方案排除的归属
            body: 用户仅在本次预览方案中排除自研 HTTP 服务。该取舍写入设计，不据此禁止项目将来采用这种服务。
          - name: 迁移职责后查找仍陈述旧要求的 Contract
            body: 失败后的增量复审改由 Reviewer 自行重读失败提交到 HEAD 的差异。起草时，Agent 除修改 `quality-orchestration` 中该流程的 Section 外，还查到 `agent-prompt-guidance` 未改动的 Section「修正审查 reference」与 `references-home` 的 Business Logic 仍要求协调者在续用消息里交代检查方法，一并修订为：协调者只发送失败 findings 与所在提交，Reviewer 自行重读差异并判断修正结果。首次送审前，目标模型中不再同时存在两份相反的要求。
          - name: 逐层精化与指定深度
            body: 仅要求层级能按项目需要精化时，写明按需精化，不从中推出支持无限深度。若项目明确要求支持 10000 层，完整保留该承诺，不能因使用罕见而自行降低。
          - name: 共享判定和入口职责
            body: 多个入口使用统一版本判定。仅比较规则变化时，修改负责判定的机制；归档读者仍能判断告警方向及操作是否继续，无须阅读比较算法。若某入口的回退条件改变，则维护该入口自己的承诺。
          - name: 长期要求与本次路径
            body: 本次选择逐段 `lstat` 来保证证据可读、安全并能诊断失败，模型保留保证，方案保留选型。若用户另要求所有入口始终由统一组件判定，后者也是模型中的架构约束。
      - name: 整体与局部
        body: |-
          Agent SHALL 从模型整体自顶向下理解各层的职责与贡献。Change 决定哪些语义需要变化，目标模型中各对象的职责决定如何组织、详略和主次。以不了解本次变更的读者视角联合审阅每个受影响 Element 的声明与契约，核对读者会理解的主要职责、对整体的贡献及各项承诺的相对重要性。

          沿 [层级](element:hierarchical-elements) 按需精化。设想单独的 Definition 会定义什么：独立概念及其边界可成为子 Element；当前概念必须满足的要求按机制写成 Section。复用已有的概念、规则和行为，将多处独立表达的共同知识归到适当抽象。依赖其他 Element 的语义时使用[模型的引用记法](element:semantic-model)，以自然的标签及上下文说明借用什么、如何适用。当前层级的承诺仍须独立可判断。
        acceptanceCases: []
      - name: 承诺的范围与强度
        body: |-
          Agent SHALL 按用户意图和适用项目要求，检查措辞在正常与极限条件下实际要求的结果。澄清有实质差别的读法，补足有依据的细节，未决取舍交用户判断。职责排除以界定边界所需为限。

          判断某个途径能否在 Change 完成后换用而不违反项目仍然成立的意图。表达不依赖途径的保证；途径本身也是持久要求时才作为规范。一次性约束、方案与选择理由写进设计。按 [验收案例](element:acceptance-case) 的信息贡献检查规则与案例的组合，保留已确认场景。
        acceptanceCases: []
  element:candidate-commands:
    declaration:
      identity: candidate-commands
      kind: capability-specification
      parent: deterministic-operations
      title: Candidate Commands
      definition: Candidate Commands 定义 `xirang candidate` 命令面的生命周期行为：`init` 创建隔离 workspace、`status` 只读报告状态、`validate` 确定性只读校验并生成 reviewDigest、`promote` 在 digest 门禁与历史保留下原子替换 formal source。
    sections:
      - name: Scope and Non-goals
        body: Candidate 命令 SHALL 管理隔离的 Build 起点、状态、只读校验和经确认摘要约束的原子提升，历史和确认来源不充当正式模型。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          `xirang candidate init` SHALL 根据一个明确的起点创建唯一 active `.xirang/candidate/` workspace：current formal model、clean skeleton 或用户指定路径。

          clean 只建立 `candidate.yaml`、`build.md` 和四个空分区，不预写语义对象或推断业务。current 按逻辑分区复制已有源字节和身份，允许空目录缺失；元数据只保存规范的项目相对路径。

          candidate status SHALL 只读报告 active workspace 是否存在，存在时给出 starting point、`completeness`（`complete` 或 `incomplete`，后者列出缺失的必需文件或目录，例如缺少 `candidate.yaml`）、各分区文件数 `counts` 与 `validation: "not-run"`——状态查询不代替校验，不表示 Candidate 有效或可提升。--details SHALL 另列分区文件清单、history count 与 disk usage；默认不输出逐文件清单或重复的继续、重启指导。不存在 Candidate 时 SHALL 成功返回不存在状态，不以空 stdout 代替查询结果。查询不修改 Candidate、formal source 或 history。

          `xirang candidate validate` SHALL 只读校验 `candidate.yaml`、`build.md`、四分区的规范表示与完整语义闭包。Candidate 可没有来源快照，或仅有一份 `records/<原始文件名>`。来源身份只由快照原名表达，`candidate.yaml` 不含来源字段。按 Record 的文件名规则和精确大小写识别，按 UTF-8 原始字节解析，允许来源格式接受的换行。必须是合法 Build 上下文。将每个已确认结构对象和明确字段与 Candidate 比对，`removed: true` 必须不存在。对象缺失、字段不符、删除未落实均报告具体差异。

          在 Windows、macOS、Linux 上 SHALL 通过 Node.js 路径组件定位，校验受管根、祖先与包含关系，读取前拒绝符号链接（含悬空符号链接）、非常规文件、嵌套目录、不合法文件名、多份来源和未允许的根文件。提升在恢复或写入前也须拒绝符号链接形式的 `.xirang`。此处的 no-symlink 规则不承诺拒绝具有多个硬链接的普通文件。有效结果的 SHA-256 `reviewDigest` 绑定 Candidate 内所有文件的相对路径与原始字节，包括元数据、`build.md`、四分区和存在的快照，不含 Formal 比较或差异输出。无效输入不交付可提升的 digest。

          校验是检查类命令：有效时默认文本为 `valid` 与带标签的 `reviewDigest <digest>` 两行，JSON 的 `data` 为 `{valid: true, reviewDigest}`；`--details` 另交付确定性 inventory 和 Formal 比较及差异或明确的不可用原因。无效时非零退出，`data` 为 `{valid: false, counts: {candidate, formal}}`，按来源给出错误数，不交付 digest。由同一根因引出的错误只报根因：没有活动 Candidate 时只报 `NO_ACTIVE_CANDIDATE` 并建议 `xirang candidate init`，不再逐项报告缺失的元数据文件。诊断独立归入 `diagnostics`。

          `xirang candidate promote --digest <reviewDigest>` SHALL 创建 immutable Candidate snapshot、重新执行 validation，并且只有 supplied digest 与新计算 digest 完全一致时才允许 promotion。

          Promotion 在替换正式模型前 SHALL 创建不可变 `.xirang/history/builds/<build-id>/` 条目，包含 `build.md`、存在时的原名快照 `records/<原始文件名>`、提升元数据和完整 previous model。以可恢复事务仅替换正式四分区。成功后，按快照的精确名称在互斥保护内比对并仅清理与已提升快照逐字节一致的活动 Build Record。缺失、不同或无法安全清理时报告实际状态，不删除其他版本。提升失败不清理来源。并发保护限 Xirang CLI 写操作，自动恢复要求事务受管目录未被外部替换为符号链接。

          完成写入后验证正式模型与目标完整一致，不保留目标外的旧单元；通过后才删除活动 Candidate，交付 historyPath 和适用的来源清理状态。历史保留至用户删除。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 已有活动 Candidate 时 SHALL 拒绝覆盖，状态提供继续或显式重启依据。校验不自动格式化、排序或重写；违反规范表示时报告来源、可靠位置、规则和期望表示。无效输入非零退出。提升重验失败或摘要不符均在正式写入前拒绝，同时可知的缺损和摘要不符均报告。备份失败不替换；暂存、替换或写后校验失败恢复原模型，保留活动 Candidate，清理不完整事务和历史。不使用历史替代运行时正式源。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、操作与可观察结果验收。
        acceptanceCases:
          - name: 初始化 clean Candidate
            body: |-
              - command 使用 clean starting point
              - 创建 candidate.yaml、build.md，以及 metamodel、elements、relationships、views 四个空分区。不预写任何 Kind、根 Element、占位定义、契约或其他语义对象
              - 不推断业务 Elements 或 Contracts，不修改 .xirang/model/
          - name: 初始化 current Candidate
            body: |-
              - command 使用 current model starting point
              - SHALL 按四个逻辑分区从当前模型初始化，已有语义单元完整复制到 Candidate，不以缺少空分区目录为由拒绝
              - SHALL 保留 source bytes 和稳定 identities
          - name: Active Candidate 已存在
            body: |-
              - `.xirang/candidate/` 已存在
              - initialization SHALL 失败且不得覆盖该 workspace
              - status SHALL 提供 resume 或显式 restart 指引
          - name: Windows Candidate path
            body: |-
              - initialization 在 Windows 上运行
              - filesystem paths SHALL 使用 Node.js path APIs 构建
              - `candidate.yaml` SHALL 只保存 canonical project-relative path representation
          - name: 从空白编写第一个根
            body: |-
              - 初始化不替用户决定项目语义；Candidate 可继续编写。
              - 用户选用 identity `usbipd-auto`、`parent: null`，自行声明合法根 Kind 并补齐模型。完整校验通过后可依既有确认门禁提升，不需要先删除或覆盖 `project.root`。
          - name: Valid Candidate 生成 review digest
            body: |-
              - Candidate 具有一个 Project Root、合法 identity 与 containment、合法 kind policies、完整 required contracts、合法 Sections 与合法 semantic relations
              - Candidate 自有制品满足其 canonical encoding、newline、Unicode、ordering 与 frontmatter 规则；复制的 Record 满足其来源格式，所有文件遵守 path 与 no-symlink 规则
              - validation 默认 SHALL 返回 `valid` 与必要的 `reviewDigest`；--details SHALL 额外返回 deterministic inventory 与 formal comparison/diff。警告与错误默认写入 stderr，--json 时进入 `diagnostics`；无效 Candidate 非零退出且不得交付可用于提升的 digest
              - 对未变化 bytes 重复 validation SHALL 返回相同 digest
          - name: Non-canonical Candidate 被拒绝
            body: |-
              - Candidate 自有制品违反 canonical representation rule
              - validation SHALL 返回包含 file、location、violated rule 与 expected representation 的 failure diagnostic
              - SHALL NOT 自动 format、reorder、normalize 或 rewrite Candidate
          - name: Validate 不修改文件
            body: |-
              - validation 成功或失败
              - Candidate、formal model 与 history 下的 bytes SHALL 保持不变
          - name: 来源绑定 review digest
            body: "- Windows 项目中，来源 `Design.md` 使用 CRLF，快照在 `records` 的直接子文件中保留同一名称和字节。改名或将 CRLF 改为 LF 后，即使内容仍有效也得到不同 digest。macOS 和 Linux 遵循相同规则。"
          - name: 拒绝多份或不安全的快照
            body: "- `records` 下同时出现 `a.md` 与 `b.md`，或 `a.md` 是指向外部的符号链接，校验失败，不读取链接目标，不允许提升。"
          - name: 快照结构与 Candidate 不一致
            body: |-
              - 快照结构确认 Element D 的 parent 为 X，Candidate 中为 Y
              - validation 逐项报告字段差异并失败。
          - name: Digest 仍然有效
            body: |-
              - supplied digest 与 valid Candidate snapshot 匹配
              - promotion SHALL 准备完整 formal target
              - SHALL 仅通过 atomic promotion transaction 继续
          - name: 用户确认后 Candidate 发生变化
            body: |-
              - `build.md`、已确认设计来源快照或任一 Candidate 单元字节在 user confirmation 后发生变化
              - promotion SHALL 以 digest mismatch 失败
              - current formal source 与 active Candidate SHALL 保持不变
          - name: Revalidation 失败
            body: |-
              - Candidate 在 promotion 时不再通过 validation
              - promotion SHALL 在 formal writes 前失败
              - active Candidate SHALL 保留以便修复
          - name: Promotion 成功
            body: |-
              - digest 与 revalidation gates 通过
              - history SHALL 包含完整 previous formal source 与 project-relative promotion metadata
              - 正式模型的语义单元 SHALL 与 Candidate target 完全一致，删除 Candidate 中不存在的 stale formal 单元。
              - post-write formal validation SHALL 通过
              - 只有所有前置步骤成功后才 SHALL 删除 active Candidate
          - name: Backup 无法完成
            body: |-
              - 无法将完整 previous formal source 写入 history
              - promotion SHALL 在替换 formal source 前失败
              - SHALL NOT 留下 partial successful history entry
          - name: Replacement 期间 promotion 失败
            body: |-
              - staging、directory replacement 或 post-write validation 失败
              - transaction SHALL 恢复 previous formal model
              - SHALL 保留 active Candidate
              - SHALL 删除 incomplete transaction/history state
          - name: History 保留
            body: |-
              - promotion 重复成功
              - 息壤 SHALL 保留全部 build history entries，直到用户删除
              - formal readers SHALL NOT 将 history 用作 runtime fallback semantic source
          - name: 来源只进入 history
            body: |-
              - 带确认记录来源的 Candidate 成功 promotion
              - history 下的 records 保留原名和精确字节，正式模型只有四个规范分区。
          - name: 提升后清理一致的活动记录
            body: |-
              - 活动 Build Record 与已提升快照字节完全一致
              - promotion 成功后删除该活动 Record。
          - name: 活动记录在复制后变化
            body: |-
              - 用户在复制后修订了活动 Build Record
              - promotion 成功但保留该 Record，并报告其与快照不同。
          - name: 全部已审文件被删除
            body: |-
              - Candidate 目录仍在，仅留下 `candidate.yaml`
              - 使用旧摘要请求提升时，同时报告 digest 不符与 Candidate 不完整，不写入正式模型或历史。
          - name: 详细比较与不可用原因
            body: 有效 Candidate 显式请求 --details，默认输出和 JSON 均交付 inventory 与实际 Formal 比较及差异，若无可比较基准则说明原因，不能用计数代替差异。改变比较来源而未改变 Candidate 字节，不改变摘要。
          - name: 状态不代替校验
            body: "活动 Candidate 文件齐全时 `candidate status --json` 为 `completeness.status: complete`、`validation: not-run` 与各分区计数，不列逐个文件；删除 `candidate.yaml` 后为 `incomplete` 并列出该文件。没有活动 Candidate 时 `candidate validate` 只报一条 `NO_ACTIVE_CANDIDATE`。"
  element:change:
    declaration:
      identity: change
      kind: element
      parent: semantic-objects
      title: Change
      definition: |-
        Change 是经用户授权、以一项或多项改进为目标的项目演进单元。这些改进共同构成一个交付整体。

        Change 由 Change Plan 与 Semantic Delta 组成。Change Plan 表达本次演进的意图、解决方案与落实安排；Semantic Delta 表达本次演进引起的 Semantic Model 变化。
    sections:
      - name: 由 Delta 与 Plan 共同组成
        body: 每个 Change SHALL 以一项或多项改进为交付整体。[Change Plan](element:change-plan) 规定本次要达成的成果和约定的落实要求；[Semantic Delta](element:semantic-delta) 只与当前模型一起确定唯一的 Expected Semantic Model。实施须同时满足两者各自范围内的承诺。
        acceptanceCases: []
      - name: Change Artifacts
        body: Change Artifacts SHALL 仅包括直接承载 Plan 的 `proposal.md`、`design.md`、`tasks.md` 和表达 Semantic Delta 的制品。空差量以 `.delta-noop` 表明已完成，不产生模型操作。只读预览不作为制品。形成依据、质量记录与本地交接资料分别承担决策、独立评价及协作职责，绑定或共同封存不改变这一边界。
        acceptanceCases: []
      - name: 与确认意图一致
        body: Plan 与目标模型 SHALL 共同忠实表达已确认意图。实质冲突意味着 Change 未就绪；依据已确认意图修正不符的一方，依据不足时请用户裁决。不以模型推导规则决定用户意图。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 形成与落实 SHALL 同时检查改进和项目要求。
        acceptanceCases:
          - name: 方向相反
            body: 用户要求版本漂移只告警、不阻断操作。提案与方案准确，Delta 要求阻断，须修正 Delta 后再实施。
          - name: 符合模型但不符合本次决定
            body: 本次约定不引入新依赖。实现满足目标模型但引入了新依赖，实施仍不合格；本次约定本身不限制以后的演进。
  element:change-implementation:
    declaration:
      identity: change-implementation
      kind: element
      parent: change-realization
      title: Change Implementation
      definition: Change Implementation 是依据完整 Change 落实项目、验证结果并处理发现的阶段。Apply 与 Quality 提供实际实现、独立意见和验证依据，主 Agent 据此判断完成并交接。将目标语义写入正式模型和封存 Change 属于 Change Closure。
    sections:
      - name: 实现并独立验证目标状态
        body: |-
          Change Implementation SHALL 结合当前实现落实约定方案、Change Plan 的本次要求和 Expected Semantic Model 的全部适用承诺。Apply 遵循项目验证要求，核实各项改进及其共同效果，深入检查现实的严重风险与重要回归，工作流从实际入口查到要求的结果，其他保证按风险取证。验证投入不改变实现目标。遇到待决设计问题，优先推动解决，暂停依赖该决定的实施和追加验证，继续不受影响的工作。受审工作先提交，所需测试通过后进行独立 Review。必要证据暂不可得时可以先审，明确缺口并继续补证。已完成且可独立验证的实施目标可按收益提前独立审查，但局部评价不代替对累计结果与集成效果的判断。

          主 Agent SHALL 收齐并核实请求的评价，按整轮调查发现及同机制影响，解决已证实的偏差。整体 Review 处理后可委派 OPT，在保持行为的前提下独立改进、验证并分项提交。修正和累计保留的优化分别依据各自的项目指导、实际影响、风险和证据决定是否独立复审。Quality 按委派保留与提交及范围关联的原始评价、优化交付或确未执行的理由，Git 承载实际修改和恢复。

          主 Agent SHALL 在约定成果及组合效果已有可信依据、计划与模型要求均已满足、实施目标与 Required Corrections 均已完成或经用户明确跳过、已取得至少一次独立整体 Review 或用户明确要求跳过、所有已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时，判断实施完成。OPT 可选。完成后在总结前遵循 `apply.after`，按授权交接。
        acceptanceCases: []
      - name: 不在本阶段更新正式模型
        body: Change Implementation SHALL NOT 将 Semantic Delta 应用于正式 Semantic Model，也 SHALL NOT 关闭 Change。完成实施后，Change 仍为活动状态，直至用户授权的归档成功。
        acceptanceCases: []
  element:change-plan:
    declaration:
      identity: change-plan
      kind: element
      parent: change
      title: Change Plan
      definition: Change Plan 是 Change 中承载本次演进意图、解决方案与落实安排的组成部分。它让用户判断为什么值得改、要改成什么样，并让实施者理解如何改、为何这样改及如何确认成果。
    sections:
      - name: Proposal 说明意图与影响
        body: 完整计划 SHALL 以 [Proposal](element:proposal-document) 说明问题、改进目标、为什么值得在此范围做、预期变化及影响。
        acceptanceCases: []
      - name: Design 记录决策与策略
        body: "[Design](element:design-document) SHALL 说明解决方案、为何值得这样做、关键约束与如何核实每项改进及共同效果。"
        acceptanceCases: []
      - name: Tasks 安排待执行工作
        body: "[Tasks](element:tasks-document) SHALL 按实际工作安排实施目标、完成依据和验证方向，或明确无实施目标，并单独跟踪必要修正。两条形成路径均须具备三份计划制品。用户指定的次序必须保留，否则排列不构成约束。"
        acceptanceCases: []
      - name: 本次演进的约束
        body: 已确定的范围、决策、实施及验证要求 SHALL 约束本次落实。背景、理由、备选或建议不自动产生实施义务。计划不参与目标模型推导；须持续成立的规范由目标模型完整表达。Decision Record 可用于核对，但不代替计划中遗漏的要求。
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
        body: Change Realization SHALL 按实际形成路径组织 Change，通常经实现与质量评估后由一次归档应用 Semantic Delta 并封存。用户也可在知悉未完成工作与审查情况后明确要求直接交付，或在任意阶段明确选择放弃，仅封存活动 Change。实施完成不授予归档权限，归档结果不证明实施或验证完成。
        acceptanceCases: []
      - name: 保持实现与模型一致
        body: 实现与验证 SHALL 以 [Change Plan](element:change-plan) 的本次要求和 Expected Semantic Model 的适用承诺为依据，核实改进及组合效果，已证实的偏差须通过修正实现或修订 Change 解决。交付只将通过模型校验的目标写入正式模型；放弃不改变正式模型，不回退已有实现。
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
          CLI SHALL 管理工作区、项目配置与 Agent 工具集成，并为 Realization 提供结构化查询、状态管理、静态工作指导与模板的文件投影、程序化校验、验证证据持久化和原子状态转换。有效配置、Change 制品及推进状态、Quality 详情 SHALL 分别可由 config project、status --change 与 quality status 查询；CLI 以原始项目根定位共享 Exchange，支持在实际检出创建和读取委派、导入绑定提交的评价与交付，分开报告形成缺口、任务进度和质量事实。静态写作与推进指导 SHALL 由按需读取的 skill/reference 承载。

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
          `xirang show <change> --review --json` SHALL 只读编译当前 Semantic Model 与指定活动 Change，返回供 Neovim 审阅的结构化投影。有效 Change 的投影 SHALL 包含该 Change 四分区中实际存在的全部 Delta 源文件；每个源文件 SHALL 恰有一份对应的完整当前模型文件文本与一份完整 Expected Semantic Model 文件文本，并保留该模型文件中未参与变化的内容。源文件条目 SHALL 保留 entity、identity 与 operation 信息；Relationship 条目以 `source`、`kind`、`target` 三元组表达，不使用控制字符或前缀拼接的身份串。投影 SHALL 包含 Change 中实际存在的 `proposal.md`、`design.md`、`tasks.md` 文本。模型两侧文本 SHALL 使用同一确定性序列化方式；Relationship Delta 文件对应完整关系容器。该模式 SHALL 返回有效性，警告与错误进入 `diagnostics`，且 SHALL NOT 写入模型、Change 或临时文件。`--review` 是编辑器投影，只与 `--json` 一同使用；单独使用时 SHALL 非零退出并说明须同时指定 `--json`，不静默退回普通 Show。

          - **读取有效 Change 投影**

            - 用户或插件运行 `xirang show sample --review --json`
            - JSON 的 `data` 按 Delta 源文件返回一组 source，每组包含该文件的 entries、单份完整 `before` 文本与单份完整 `after` 文本，以及存在的 Plan 文件内容、valid 状态；警告和错误进入 `diagnostics`
            - 同一 Delta 源文件中有多个 entries 时，仍只返回一份 `before` 与一份 `after`
            - 未变更的 Section 与其它文件内容继续包含在完整模型文件文本中
            - ADDED 对象在当前侧以空内容表示，REMOVED 对象在目标侧以空内容表示
            - 不存在的 Plan 文件不出现在 Plan 文件集合中

          - **Relationship Delta 文件含多条操作**

            - 一个 `relationships/<kind>.yaml` 包含同一关系容器中的多条 Delta 操作
            - 当前侧与目标侧分别返回完整关系容器内容，不只返回 Delta 中的关系条目

          - **Change 无效**

            - Change 编译不能形成有效 Expected Semantic Model
            - 以非零退出码和 `diagnostics` 报告无效，且 SHALL NOT 将部分模型内容作为可审阅的有效目标返回

          - **保持普通 Show 输出不变**

            - 用户运行 `xirang show sample --json` 而未指定 `--review`
            - CLI 返回普通 Show 的概况、对象级改动列表与 proposal，警告和错误遵循统一 JSON 诊断规则

          - **未带 JSON 的审阅请求**

            - 用户运行 `xirang show sample --review`
            - 非零退出并说明 `--review` 须与 `--json` 一同使用，stdout 不输出 proposal

          - **审阅投影不改变持久状态**

            - 用户或插件请求审阅投影
            - Semantic Model、Change 与 Plan 文件保持不变
            - CLI 不创建审阅 artifact 或临时文件
        acceptanceCases: []
      - name: 写回 Neovim 的目标模型微调
        body: |-
          CLI SHALL 提供独立的结构化操作，将 Neovim 提交的完整 Expected Semantic Model 文件文本转换为对应 Change Delta。该操作 SHALL 只应用 Element Declaration 的 `definition` 与其 Contract Sections 的变化；其它 Declaration 字段及其它实体的编辑 SHALL 被忽略，并在结构化结果中逐项列出被忽略内容。CLI SHALL 保留同一 Delta 源文件中未受支持编辑影响的既有 entries，不得将模型投影原文直接覆盖 Delta 文件，也不得修改 Formal Semantic Model。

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
            - CLI 只应用受支持的修改，并在 JSON 结果的 `ignored` 中逐项报告被忽略的字段；不支持字段对应的 Expected 值保持原样
            - 若没有受支持的语义变化，Delta 保持不变，结果为 `changed: false` 且仍报告被忽略内容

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

          写回成功 SHALL 以 0 退出。JSON 成功时 `data` 为 `{change, source, changed, ignored}`：`changed` 表示本次是否实际改写 Delta 源文件，`ignored` 为 `{scope, name, reason}` 列表，`scope` 取 `field`（被忽略的 Declaration 字段）或 `source`（整个非 Element 源文件的编辑），无忽略项时为空列表。默认文本在没有忽略项时静默，有忽略项时逐条列出。失败 SHALL 非零退出并通过相应模式交付诊断，原有原子写入及无效输入保护保持。
        acceptanceCases: []
      - name: 统一结果与诊断通道
        body: |-
          一次性命令 SHALL 按单次调用交付结果，退出码 0 表示调用成功，非零表示调用失败，保留各命令的退出码分类。业务对象是否有效、就绪或本次已变更，按命令结果判断。默认模式以 stdout 提供请求数据和必要结果，以 stderr 提供诊断及必要引导；无结果、无诊断且无需引导时成功静默。默认输出 SHALL 足以直接完成对应工作流。

          **项目根。** 需要项目的命令 SHALL 以当前工作目录为项目根，不向上查找。当前目录没有 `.xirang/` 时 SHALL 报 `PROJECT_ROOT_NOT_FOUND` 并非零退出，不以默认值或空结果继续；通过 Node.js `path` API 逐级向上找到最近的 `.xirang/` 时，诊断给出其所在目录作为提示，但不切换根。全局工具配置（`config path/list/get/set/unset/reset/edit`）、`setup`、`completion`、`--help` 与 `--version` 不受此检查。Windows、macOS 与 Linux 的判定与提示一致。`xirang update` 只刷新当前项目根；可省略路径或传入 `.` 等规范化后仍为当前根的路径。显式路径指向其他目录时 SHALL 在任何刷新前报 `INVALID_ARGUMENT`，提示切换到目标项目根后运行。

          **JSON 外层。** JSON 模式（支持的 `--json` 及等价 JSON 格式选项）SHALL 将整个 stdout 编码为单个可直接解析的对象，CLI 诊断不另写 stderr。命令行中出现 `--json` 即按 JSON 模式交付，包括它位于需要取值的选项之后、参数解析失败或提前失败的情形；选项缺少取值时报 `INVALID_ARGUMENT`，不把 `--json` 当作取值。对象为 `{success, data?, diagnostics?, guidance?}`，不含版本标识：

          - `success` 为布尔值，当且仅当退出码为 0 时为 true。
          - 有业务结果时以 `data` 承载所请求的完整范围与类型，包括数组、标量和有效空集合；无结果时省略。不能以通用回执替代实际数据。
          - 有诊断时以 `diagnostics` 一次交付，无诊断时省略。
          - 命令随成功结果附带的追加指导（如 hook 点内容）以 `guidance` 交付，每项注明所属点与各来源内容，不放入 `data`。
          - 检查类命令（`validate`、`arch validate`、`record validate`、`extensions check`、`candidate validate`）在 JSON 中 SHALL 返回结论数据：有效时含检查范围、计数与 `valid: true`；发现问题时以非零退出，仍在 `data` 中返回 `valid: false` 与各项检查结果。没有 `data` 只表示调用本身未能完成。

          **信息分层。** 结果中的每类信息 SHALL 放在固定位置，同一字段名在同一命令中只有一种含义：

          | 性质 | 位置 |
          |---|---|
          | 当前或目标状态与内容 | `data` 中按对象组织，每段正文只出现一次 |
          | 变化 | `change`，只描述变化了什么，只有变化部分带 `before` |
          | 导航（parent、children 等） | `hierarchy`，注明依据（如 `basis: "expected"`），不表示变化 |
          | 实际生效范围与截断 | `scope`，以及 `result: {total, returned, limit, truncated}` |
          | 流程中的阻塞项（blocked、漂移、待办） | `data.blockers`，每项 `{code, message, ids?, owner}`，`owner` 由 code 确定 |
          | 调用本身的问题或使 `data` 不可靠的情况 | `diagnostics` |

          **用词。** 输出 SHALL 沿用模型源文件的词汇：对象类型为 `entity`，身份为 `identity`，需消歧时写作 `<entity>:<identity>`；`kind` 只表示 Element Kind 或 Relationship Kind；Section 标题为 `title`，计数为 `counts`。Relationship 一律以 `{source, kind, target}` 表达，文本写作 `source --kind--> target`，箭头为真实方向；反向遍历写作 `target <--kind-- source`；不得以控制字符或前缀拼接身份串。Delta 操作保持 `ADDED`、`MODIFIED`、`REMOVED`（选中而未改动的对象为 `UNCHANGED`），其他状态枚举用小写连字符形式。

          **缺失、截断与部分结果。** 集合字段 SHALL 恒在，没有内容时为空列表。对象内可存在但本次未输出的内容 SHALL 以 `included: false` 显式标明，不以字段缺失表达；由命令选项控制的整块输出（如预览、路径、`--details` 明细）在未带选项时省略。截断的片段 SHALL 标明 `truncated` 与原长。调用失败时 SHALL NOT 交付看似完整的数据；命令允许交付的可计算局部结果须显式标明不完整。给出待办或未完成项的汇总时 SHALL 同时给出这些项的 id。

          **诊断。** 每项诊断为 `{code, level, message, scope, affects?, suggestion?, cause?}`：

          - `code` SHALL 取自一张显式登记的注册表，不使用 `COMMAND_ERROR` 等泛化代码；无法归类的意外异常使用 `INTERNAL_ERROR`。
          - `code` 表示发生的事实，`level`（`error`、`warning` 或 `info`）表示它对本次调用的影响；同一事实在不同命令中可以有不同 `level`。
          - `scope` 为 `{kind, ref, file?, line?}`，定位诊断所指对象与可靠位置。
          - `affects` 列出受影响的 `data` 路径。
          - `suggestion` 是字符串，只在有针对该问题的具体处理时给出；不以与问题无关的通用建议填充。
          - 由同一根因引出的诊断以 `cause` 指向根因，不并列堆叠派生错误。
          - 修复模板路径与给 Agent 的修复提示在一次调用中只出现一次。

          **文本呈现。** 默认文本与 JSON SHALL 是同一数据的两种呈现，标签与 JSON 字段逐字对应，任一方不多出或缺少信息。首行说明结果是什么，有结论时同时给出结论。多行值缩进成块，不内嵌 JSON，不出现 YAML 锚点。诊断影响 `data` 时，stdout 末尾 SHALL 加一行 `# <N> <level>(s) affect <path> (see stderr)`；追加指导以分隔行标明不属于命令结果。

          查询 SHALL 返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新身份、委派上下文与 Candidate reviewDigest SHALL 作为必要结果返回。完整 Contract、snapshot 与 review projection 的请求范围 SHALL 完整保留，不自动摘要或截断。导出位置与 completion script 等必要结果 SHALL 按命令的实际交付职责返回。

          CLI SHALL 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate reviewDigest 的精确内容绑定，不以输出精简移除这些机制。

          长驻的 `xirang view` 不适用一次性结果封装；在服务就绪时立即交付实际地址，JSON 直接返回 `{urls}`，运行时诊断实时送往 stderr，不等进程结束，不追加一次性回执。
        acceptanceCases: []
      - name: 保持非交互输出简洁
        body: |-
          非交互调用 SHALL 不输出 spinner、加载进度、颜色装饰或成功装饰文本。真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留。显式请求详细信息时，输出 SHALL 仅展开该命令请求的范围，不因 --json 自动增加额外内容。

          JSON 模式 SHALL 在选择、确认、读取人工输入或启动交互式编辑器之前确定非交互策略，即使是 TTY 也不询问。缺少必要参数、确认或非交互输入时非零退出，指明缺项及取得授权后的合法重试方法，不执行待确认操作，不隐含同意或强制覆盖。命令约定的文件和管道负载不属于人工交互。默认模式按环境与命令选项决定是否交互。
        acceptanceCases: []
      - name: 配置发现与只读检查
        body: |-
          CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

          只有 setup 创建项目配置。update 保留原文件，不按版本迁移或修复；不兼容输入须报告，不能静默当作未配置。必要配置引导不作为泛化成功装饰；默认在 stderr 提供，JSON 模式纳入 `diagnostics`。影响所请求数据的项目配置错误及普通加载警告 SHALL 在该条诊断中直接要求 Agent 在用户尚未决定时询问处理方式，不能以回退或检查结果代替授权；与本次请求无关的配置问题合并为一条 info 诊断，给出数量并指向 `xirang config check`。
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
          - 用户运行 `xirang quality review --help`：显示用法、所需委派编号及导入条件。何时发起 Review、如何处理发现由工作指导说明。
        acceptanceCases: []
      - name: 命令执行与使用隐私
        body: CLI SHALL 不提供命令使用遥测：不采集或发送使用事件（包括 PostHog 的 `command_executed`），不显示遥测提示，也不提供开启遥测的开关或可选集成。CLI 的运行与安装不依赖遥测模块或 PostHog SDK。该约束适用于全部命令，无论是否首次执行、是否在交互终端或是否设置环境变量。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 以命令本身的可观察结果判定输出、交互、使用隐私和格式诊断。
        acceptanceCases:
          - name: 首次在交互终端投影
            body: 用户全局配置不存在，未设置遥测退出选项，也非 CI。用户首次在交互终端对有效 Change 执行 `xirang expected`，得到正常投影；没有遥测提示，不生成匿名标识，不创建全局配置，不向 PostHog 发起 `command_executed` 请求。
          - name: 定位与原文分开取得
            body: "解析器只报告配置第 15 行附近出错时，CLI 保留该位置、原因、简短修复提示和模板获取方式。Agent 可按需查看第 10～20 行或完整文件。未闭合的 `hooks: [bad` 后的无关注释不充当错误来源。空文件或仅有空白时不虚构内容。Record 合并字段 decision 非法时不回显同一条目的无关 content。"
          - name: YAML 键的来源
            body: "配置的 `context` 用 `&policy` 锚定两行正文 `PRIVATE` 和 `second line`，`hooks` 下写 `*policy : [one]`。文本和 JSON 均报告未知 hook，消息和 `repair.field` 均不包含所引正文。直接写 `bad.hook` 时保留该完整键段。Record 和模型中同类未知键遵循相同规则。"
          - name: 提交者保留写回输入
            body: Agent 提交 stdin 或 Neovim 发送写回草稿，非法字节导致解码失败时，诊断指明 stdin 和已有可靠位置，原有持久化数据不变。调用者可从所留副本或草稿修复后重试。一次性管道未留副本时由调用者重新生成输入。
          - name: 无数据的写入
            body: 保存合法配置或成功导入 Quality 意见，无警告且无需返回数据。默认两条流为空，JSON 的 stdout 仅为 `{"success":true}`，两者退出 0，均不重复已提交内容。
          - name: 有效数据伴随配置警告
            body: '配置只选 proseLanguage，值为中文，另有一个与之无关的不兼容字段。默认给出所选值，stderr 只有一条 info 指出另有 1 个配置问题并指向 `xirang config check`；JSON 一次交付 `success:true`、`data.proseLanguage` 为中文及该 info，退出 0。若 proseLanguage 自身取值非法而回退，则给出回退值、带 `affects: ["proseLanguage"]` 的 warning，stdout 末尾提示该警告影响 proseLanguage。'
          - name: 参数失败与连续调用
            body: 命令带 --json 和未知选项，非零退出，stdout 只有一个 success 为 false、带具体错误与合法用法的对象。随后正常空查询成功，data 表示有效空集合，不带前一次诊断。
          - name: 缺授权与合法输入
            body: 在交互终端执行需要确认的 JSON 写入，未提供确认时不提示、不执行、返回失败。通过管道提交合法写回负载且授权齐备时正常处理，不等待人工输入。
          - name: 带路径的诊断
            body: Windows 中含空格的项目路径与 Linux、macOS 对应路径上，制品格式错误均定位到实际来源和可用坐标，给出授权内修复与复检方向。路径经 JSON 解码后仍按命令约定可用。
          - name: 在子目录运行
            body: 项目根为 `/p`，用户在 `/p/src` 运行 `xirang config project --select proseLanguage`。命令非零退出，报 `PROJECT_ROOT_NOT_FOUND` 并提示 `/p` 含有 `.xirang/`，不返回 `{}`。在 Windows 含空格路径下提示的目录同样正确。在任意目录运行 `xirang config path` 不受影响。
          - name: 刷新限于当前项目
            body: 项目 A 与 B 均已初始化。用户在 A 根执行 `xirang update` 或 `xirang update .` 时 SHALL 刷新 A；传入 B 的绝对或相对路径时 SHALL 非零退出，两个项目均不写入。Windows 含空格路径、macOS 和 Linux 遵循同一规则。`setup` 仍可显式指定目标。
          - name: JSON 位于取值选项之后
            body: "用户运行 `xirang config project --select --json`。stdout 为单个 `success: false` 对象，诊断为 `INVALID_ARGUMENT` 并指出 `--select` 缺少取值，不把 `--json` 当作字段路径。"
          - name: 检查类命令的 JSON 结论
            body: "`xirang arch validate --json` 在有效模型上返回 `success: true` 与 `data.valid: true`、检查范围及错误与警告计数；`xirang arch validate --change nochange --json` 因 Change 不存在非零退出，诊断为 `UNKNOWN_CHANGE` 并列出可用 Change，不返回 `valid: true`。"
      - name: 按现行格式诊断制品
        body: |-
          CLI SHALL 对其实际读取并解析的 Agent 编写制品、Record 和配置按当前格式处理，不转换旧格式、批量重写或推测意图。适用于 Change Plan、四分区 Delta、正式及候选模型源、设计记录、项目及工具配置的共享读取路径；单项、批量、状态、校验及写操作前置读取遇同一格式错误时同等交付。仅在解析或格式校验报错时，CLI SHALL 给出实际来源、原因、解析器已有的可靠位置、取得对应现行模板的方式及以下简短提示。诊断不内联完整模板，不另写 Expected 格式说明。

          项目配置按配置裁决规则处理。对其他可由 Agent 修复的制品，提示在授权内对照现行模板保留原意、修正并复检；意图无法可靠确定时先询问用户。

          CLI SHALL 保留已有的可靠行列、字段路径或字节偏移等定位信息。没有可靠位置时报告实际错误，不猜测字段或伪造位置。诊断无需推导或回显最小原文片段，不得泄露无关内容。YAML 诊断以解析器可确认的原始输入结构为界。直接书写的字段名保留原始键段。别名用作键时，消息和字段路径等只展示可核实的来源位置、别名或所属字段，不展开所引正文。受控写入附合法入口用法。文件原件按权限读取，受管 Record 提供受控原件读取。stdin 原文由提交者保留，CLI 无须回显、暂存或提供重取能力。解码失败不得用替换字符冒充原文，写入失败保持既有数据不变。

          CLI SHALL 统一维护与当前格式同源的模板，允许按需获取。无法可靠判定具体类型时，给出可选模板的获取途径，不声称已确定类型。未发生解析的纯列举不新增解析。成功、合法待办、单纯缺文件、权限、引用、上下文变化或业务门禁失败不附格式修复材料。CLI 生成的内部状态不属于 Agent 源制品，不开放对 Quality 等内部文件的手改权限。

          全局工具配置无法解析时，按所选模式明示问题、修复提示和全局 JSON 模板获取方式，读取时提供安全默认值，不把回退值写回损坏文件。项目 YAML 无法解析不返回伪造的有效值。
        acceptanceCases: []
      - name: 诊断与下一步行动
        body: 每条警告或错误 SHALL 在诊断本身说明发生的问题与已知影响；存在针对该问题的可执行处理时在 `suggestion` 中给出，不以与问题无关的通用建议填充。默认文本与 JSON 表达相同处置边界。能确定的制品格式问题引导在授权内修复并复检；缺少前提指出如何满足；缺少授权指出由谁确认及确认后如何继续；项目配置问题指向用户决定。保留业务专用修复信息与可靠定位，不虚构事实、不泄露无关正文、不授权绕过保护。诊断为判断提供依据，不替用户裁决或代替 Agent 判断进度。
        acceptanceCases: []
  element:collaboration-structure:
    declaration:
      identity: collaboration-structure
      kind: perspective
      parent: realization
      title: 协作结构
      definition: 协作结构是从协作角度组织 Realization 的 Perspective。它区分承担工作与决策的 Participants、维护意图与依据的 Decision Recording、提供操作的 Interaction Surfaces、注入知识的 Extensions 和存放本地交接资料的 Agent Exchange。落实工作的阶段与顺序由推进过程表达。
    sections:
      - name: 协作结构维度组织
        body: |-
          协作结构 SHALL 明确 Participants 的授权、判断与编排职责，Interaction Surfaces 的配置、呈现与确定性操作，以及 Extensions 在框架登记点提供的阶段知识。Agent Exchange 为同一 Change 的委派、交付与证据提供独立于 Git 的本地空间，实施及审查检出共享原始工作区的资料，收束后保留本地历史。

          [Decision Recording](element:design-record) 在多个阶段之间维持当前意图与确认依据。主体、决策记录机制、界面、扩展与交接资料各自完整描述其职责和边界。工作身份可表达所承担活动的相关语义。协作结构和推进过程允许跨维度覆盖，双方均独立表达自身承诺。
        acceptanceCases: []
  element:command-reference-consistency:
    declaration:
      identity: command-reference-consistency
      kind: element
      parent: cli
      title: Command Reference Consistency
      definition: Command Reference Consistency 定义活动命令引用与当前 CLI surface 的一致性契约：active user-facing 文档、模板、skills、prompts 与 active Specs 的命令示例必须与 `xirang --help` 一致；stale 引用清理须在生成源头进行，并按类别报告残留。
    sections:
      - name: Active command references match the current CLI surface
        body: |-
          息壤 SHALL 保持 active user-facing documentation、generated workflow templates、Agent instructions、skills、prompts 和 active Element Contracts 中的命令示例与当前 `xirang --help` 一致。

          - **Project setup 与 Build references**

            - active surface 描述项目 setup、Project Build、Candidate validation 或 promotion
            - SHALL 使用 `xirang setup`、`xirang-build` 和 `xirang candidate init|status|validate|promote`
            - SHALL NOT 引用退役命令名或 bootstrap 工作流名称

          - **Formal validation references**

            - active surface 描述 Candidate promotion 后的 formal validation
            - SHALL 使用 `xirang arch validate` 核对提升后的正式模型；警告须报告，不因警告单独判定后置条件失败
            - SHALL 区分独立实现评价与 Project Build promotion gate

          - **Quality command references**

            - active surface 描述代码质量验证与优化
            - SHALL 使用 `xirang quality baseline|review|opt|status`，委派使用 `xirang workspace review-check|opt-check`
            - SHALL NOT 引用 `xirang verify`、`--type` 或相位编号

          - **Historical references**

            - retired references 仅位于 `.xirang/changes/archive/**` 或 `.xirang/history/**`
            - SHALL 将其与 active stale references 分开报告
            - SHALL NOT 修改历史证据
        acceptanceCases: []
      - name: Command-reference cleanup is source-backed
        body: |-
          息壤 SHALL 在生成 stale 命令引用的源头清理它们，而不仅在生成的副本中清理，只要生成的 surface 可以重新创建 stale 文本。

          - **生成文件有模板源**

            - stale 命令引用出现在生成的 skill、command、prompt 或 Agent instruction 文件中
            - 实现 SHALL 识别是否有源模板或 transform 发出该文本
            - 如果源存在，更新源使重新生成不会重新引入 stale 命令
            - 仅在需要时更新生成的副本以保持仓库一致

          - **历史归档 artifacts 不是默认清理目标**

            - 在 `.xirang/changes/archive/**` 下发现 stale 命令引用
            - 它们 SHALL 默认视为历史证据
            - SHALL NOT 修改，除非它们被用作当前 user-facing guidance
        acceptanceCases: []
      - name: Cleanup verification reports remaining stale references by class
        body: |-
          Command cleanup SHALL 通过可重复审计按 active docs、source templates、generated skills、help/completion、active Element Contracts 和 historical evidence 分类报告 stale references。

          - **清理后审计**

            - Project Build surface 切换完成
            - active classes SHALL 不包含退役命令或工作流 references
            - audit SHALL 单独报告 archive/history 中允许保留的 occurrences
        acceptanceCases: []
  element:completion-command:
    declaration:
      identity: completion-command
      kind: capability-specification
      parent: cli
      title: Completion Command
      definition: Completion Command 定义 `xirang completion` 为 Zsh、Bash、Fish 与 PowerShell 生成/安装/卸载 shell completion 的行为：native shell 行为集成、命令结构、shell 检测、基于运行时命令树的 completion 生成、动态 completion 与错误处理。
    sections:
      - name: Scope and Non-goals
        body: "`xirang completion` SHALL 为 Zsh、Bash、Fish 与 PowerShell 生成、安装及卸载补全。脚本使用各 shell 原生触发、展示、导航和转义方式，不接管用户交互。"
        acceptanceCases: []
      - name: Business Logic
        body: |-
          `generate`、`install`、`uninstall` SHALL 支持指定 shell 或自动检测。未指定时从 SHELL 检测，Windows 可依据 PSModulePath 识别 PowerShell。命令树由运行时反射取得，覆盖当前命令、参数和描述，不暴露退役命令。动态建议区分普通活动 Change、正式模型 identity 和归档位置参数；保留 shell 使用的 `__complete` 默认协议。

          `generate` 默认 stdout 只交付完整脚本，JSON 在 `data.script` 交付。安装与卸载默认无必要结果、无诊断时静默；JSON 服从单对象契约，必要的重新加载指引和显式 `--verbose` 请求的安装详情随结果交付，真实警告和错误按模式提供。不输出成功装饰或重复创建回执，非交互不显示进度。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 显式 shell 不受支持、无法检测、操作权限不足或卸载目标不存在时 SHALL 以 1 退出并指引合法选择或解决方式。缺少配置目录时按安装目标创建。项目外动态查询不输出项目建议，保留静态补全。默认交互卸载未确认则取消；JSON 缺少必要确认时非零退出，不询问、不修改。不以 JSON 模式代替 `--yes`。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、操作与可观察结果验收。
        acceptanceCases:
          - name: Zsh native completion
            body: |-
              - generating Zsh completion scripts
              - use Zsh completion system with `_arguments`, `_describe`, and `compadd`
              - completions SHALL trigger on single TAB (standard Zsh behavior)
              - display as an interactive menu that users navigate with TAB/arrow keys
              - support Oh My Zsh's enhanced menu styling automatically
          - name: Bash native completion
            body: |-
              - generating Bash completion scripts
              - use Bash completion with `complete` builtin and `COMPREPLY` array
              - completions SHALL trigger on double TAB (standard Bash behavior)
              - display as space-separated list or column format
              - support both bash-completion v1 and v2 patterns
          - name: Fish native completion
            body: |-
              - generating Fish completion scripts
              - use Fish's `complete` command with conditions
              - completions SHALL trigger on single TAB with auto-suggestion preview
              - display with Fish's native coloring and description alignment
              - leverage Fish's built-in caching automatically
          - name: PowerShell native completion
            body: |-
              - generating PowerShell completion scripts
              - use `Register-ArgumentCompleter` with scriptblock
              - completions SHALL trigger on TAB with cycling behavior
              - display with PowerShell's native completion UI
              - support both Windows PowerShell 5.1 and PowerShell Core 7+
          - name: No custom UX patterns
            body: |-
              - implementing completion for any shell
              - do NOT attempt to customize completion trigger behavior
              - do NOT override shell-specific navigation patterns
              - ensure completions feel native to experienced users of that shell
          - name: Available subcommands
            body: |-
              - user executes `xirang completion --help`
              - display available subcommands:
              - `generate [shell]` - Generate completion script for a shell (outputs to stdout)
              - `install [shell]` - Install completion (auto-detects or requires explicit shell)
              - `uninstall [shell]` - Remove completion (auto-detects or requires explicit shell)
          - name: Detecting Zsh from environment
            body: |-
              - no shell is explicitly specified
              - read the `$SHELL` environment variable and extract the shell name
              - validate the shell is one of: `zsh`, `bash`, `fish`, `powershell`
              - throw an error if the shell is not supported
          - name: Detecting PowerShell from environment
            body: |-
              - `$PSModulePath` environment variable is present
              - detect shell as `powershell`
          - name: Detecting Bash from environment
            body: |-
              - `$SHELL` contains `bash` in the path
              - detect shell as `bash`
              - proceed with bash-specific completion logic
          - name: Unsupported shell detection
            body: |-
              - shell path indicates an unsupported shell
              - throw error: "Shell '<name>' is not supported. Supported shells: zsh, bash, fish, powershell"
          - name: Detecting Fish from environment
            body: |-
              - `$SHELL` contains `fish` in the path
              - detect shell as `fish`
              - proceed with fish-specific completion logic
          - name: 所有 shell 暴露当前 commands
            body: |-
              - 为 Zsh、Bash、Fish 或 PowerShell 生成 completion
              - output SHALL 包含 `setup`
              - SHALL 包含 `candidate` 及其 `init`、`status`、`validate`、`promote` subcommands
              - SHALL NOT 包含退役命令名
              - SHALL 包含每个 current command 的 flags 与 descriptions
          - name: Generated script 保持 shell-native
            body: |-
              - 为任一 supported shell 生成 completion
              - SHALL 保持该 shell 的 native completion primitives、escaping 和 interaction behavior
              - SHALL 从 runtime command introspection 获取 command definitions
          - name: Candidate subcommand completion
            body: |-
              - 用户输入 `xirang candidate <TAB>`
              - shell SHALL 建议 `init`、`status`、`validate`、`promote`
              - `init` SHALL complete its starting-point options
              - `validate` SHALL complete `--json`
              - `promote` SHALL complete `--digest`
          - name: 普通 Change ID 与 Formal Element identity
            body: |-
              - 普通 Change ID SHALL 仅建议具有 `proposal.md` 的活动 Change，不包含归档目录或历史项
              - Element identity SHALL 来自 Formal Semantic Model，不从 Candidate 或历史推断
          - name: 归档参数补全
            body: |-
              - `archive` 的位置参数 SHALL 建议合法的活动 Change（包括未编写 `proposal.md` 的活动目录）及交付与放弃历史中的稳定完成项，不建议保留名称 `archive`
              - 建议 SHALL 使用无日期的原 Change 名，去重；同名活动 Change 优先于已完成历史
              - 任一历史位置存在同名未完成标记时，归档参数补全 SHALL 不建议该名称，带日期的历史补全 SHALL 不建议其回执；其他名称不受影响。读取期间发现归档已撤回时，两个补全入口均不回退到同名旧回执
          - name: Project 外 completion
            body: |-
              - 当前目录不是 Xirang project
              - 动态 provider SHALL 返回空 suggestions（`__complete` 静默失败）
              - shell 仅提供脚本内置的 static command 和 flag suggestions
          - name: Shell-specific generators
            body: |-
              - implementing completion generators
              - 为每个 shell 创建 generator class，实现公共 `CompletionGenerator` 接口
              - 所有 generators 消费同一份来自 introspection function 的 `CommandDefinition[]`
          - name: 命令树运行时反射
            body: |-
              - 补全系统需要命令定义
              - 通过运行时反射函数从 Commander.js `Command` 实例反射命令树
              - 通过集中式常量合并 `positionalType` 注解
              - 不存在独立的静态 `COMMAND_REGISTRY` 数组
          - name: Shell-specific installers
            body: |-
              - implementing completion installers
              - create installer classes for each shell: `ZshInstaller`, `BashInstaller`, `FishInstaller`, `PowerShellInstaller`
              - implement a common `CompletionInstaller` interface with methods:
              - `install(script: string): Promise<InstallationResult>` - Installs completion script
              - `uninstall(): Promise<{ success: boolean; message: string }>` - Removes completion
              - each installer handles shell-specific paths, config files, and installation patterns
          - name: Factory pattern for shell selection
            body: |-
              - selecting shell-specific implementation
              - use `CompletionFactory` class with static methods:
              - `createGenerator(shell: SupportedShell): CompletionGenerator`
              - `createInstaller(shell: SupportedShell): CompletionInstaller`
              - factory uses switch statements with TypeScript exhaustiveness checking
              - adding new shell requires updating `SupportedShell` type and factory cases
          - name: Dynamic completion providers
            body: |-
              - implementing dynamic completions
              - create a `CompletionProvider` class that encapsulates project discovery logic
              - implement methods:
              - `getChangeIds(): Promise<string[]>` - Discovers active change IDs
              - `getContractElementIds(): Promise<string[]>` - Discovers Element identities whose Contract is non-empty（经 Element identity 索引）
              - implement caching with 2-second TTL using class properties
          - name: Type-safe shell detection
            body: |-
              - implementing shell detection
              - define a `SupportedShell` type as literal type: `'zsh' | 'bash' | 'fish' | 'powershell'`
              - implement `detectShell()` function in `src/utils/shell-detection.ts`
              - 返回 `{ shell, detected }`；shell 解析或支持性错误由 `CompletionCommand` 层以支持的 shell 列表报出
          - name: 权限错误
            body: |-
              - 安装因文件权限失败
              - 显示指明权限问题的清晰错误
              - 建议使用合适权限或替代安装方式
              - 以 exit code 1 退出
          - name: 安装 Fish completion
            body: |-
              - 用户执行 `xirang completion install fish`
              - 创建 Fish completions 目录（如不存在）并写入 completion
          - name: 安装 PowerShell completion
            body: |-
              - 用户执行 `xirang completion install powershell`
              - 通过 `$PROFILE` 或默认路径检测 PowerShell profile 并写入 completion
          - name: 自动检测 shell 安装
            body: |-
              - 用户执行 `xirang completion install` 而不指定 shell
              - 使用 shell 检测逻辑检测当前 shell
              - 为检测到的 shell 安装 completion
          - name: 重复安装与更新
            body: 同一 shell 再次安装，目标脚本相同时跳过重写；内容不同时先备份再更新。两种情况都不为重装提示确认，安装不接受 `--yes`。
          - name: Installing for Oh My Zsh
            body: |-
              - 用户执行 `xirang completion install zsh`
              - detect if Oh My Zsh is installed by checking for `$ZSH` environment variable or `~/.oh-my-zsh/` directory
              - create custom completions directory at `~/.oh-my-zsh/custom/completions/` if it doesn't exist
              - write completion script to `~/.oh-my-zsh/custom/completions/_xirang`
              - ensure `~/.oh-my-zsh/custom/completions` is in `$fpath` by updating `~/.zshrc` if needed
              - 仅交付使变更生效所必需的 `exec zsh` 或终端重启提示
          - name: Installing for standard Zsh
            body: |-
              - user executes `xirang completion install zsh` and Oh My Zsh is not detected
              - create completions directory at `~/.zsh/completions/` if it doesn't exist
              - write completion script to `~/.zsh/completions/_xirang`
              - add `fpath=(~/.zsh/completions $fpath)` to `~/.zshrc` if not already present
              - add `autoload -Uz compinit && compinit` to `~/.zshrc` if not already present
              - 仅交付使变更生效所必需的 `exec zsh` 或终端重启提示
          - name: Installing for Bash with bash-completion
            body: |-
              - user executes `xirang completion install bash`
              - detect if bash-completion is installed by checking `/usr/share/bash-completion`、`/usr/local/share/bash-completion`、`/opt/homebrew/etc/bash_completion.d`、`/usr/local/etc/bash_completion.d` 或 `/etc/bash_completion.d`
              - 写入 completion 到 `~/.local/share/bash-completion/completions/xirang`
              - 以 marker（`# Xirang:START`/`# Xirang:END`）在 `~/.bashrc` 中 source 该文件
              - 未检测到 bash-completion 时显示 warning 并建议 `brew install bash-completion@2`
              - 仅交付使变更生效所必需的 `exec bash` 或终端重启提示
          - name: 未安装时报错
            body: |-
              - 尝试卸载未安装的 completion
              - 显示 completion 未安装的错误
              - 以 exit code 1 退出
          - name: 自动检测 shell 卸载
            body: |-
              - 用户执行 `xirang completion uninstall` 而不指定 shell
              - 检测当前 shell 并卸载该 shell 的 completion
          - name: Uninstalling Zsh completion
            body: |-
              - 默认交互模式执行 `xirang completion uninstall zsh`
              - prompt for confirmation before proceeding (unless `--yes` flag provided)
              - if user declines, cancel uninstall and display "Uninstall cancelled."
              - if user confirms, remove `~/.oh-my-zsh/custom/completions/_xirang` if Oh My Zsh is detected
              - remove `~/.zsh/completions/_xirang` if standard Zsh setup is detected
              - remove fpath modifications from `~/.zshrc` using marker-based removal
              - 成功无必要结果和诊断时默认静默
          - name: Uninstalling Bash completion
            body: |-
              - 默认交互模式执行 `xirang completion uninstall bash`
              - prompt for confirmation (unless `--yes` flag provided)
              - if user confirms, remove completion file from bash-completion directory or `~/.bash_completion.d/`
              - remove sourcing lines from `~/.bashrc` using marker-based removal
              - 成功无必要结果和诊断时默认静默
          - name: Uninstalling Fish completion
            body: |-
              - 默认交互模式执行 `xirang completion uninstall fish`
              - prompt for confirmation (unless `--yes` flag provided)
              - if user confirms, remove `~/.config/fish/completions/xirang.fish`
              - 成功无必要结果和诊断时默认静默（无需修改配置文件）
          - name: Uninstalling PowerShell completion
            body: |-
              - 默认交互模式执行 `xirang completion uninstall powershell`
              - prompt for confirmation (unless `--yes` flag provided)
              - if user confirms, remove completion import from PowerShell profile using marker-based removal
              - remove completion script file
              - 成功无必要结果和诊断时默认静默
          - name: Unsupported shell
            body: |-
              - user requests completion for unsupported shell
              - display error message listing supported shells
              - exit with code 1
          - name: Shell not detected
            body: |-
              - `xirang completion install` cannot detect current shell
              - display error: "Could not auto-detect shell. Please specify shell explicitly."
              - exit with code 1
          - name: 缺失 shell 配置目录
            body: |-
              - 期望的 shell 配置目录不存在
              - 自动创建该目录，不附普通创建回执
              - 继续安装
          - name: Generator output verification
            body: |-
              - testing completion generators
              - 为每个 shell generator 创建测试套件
              - 验证生成脚本包含该 shell 的预期模式、命令注册与动态 completion 占位符
          - name: Mock shell environment
            body: |-
              - writing tests for shell detection
              - allow overriding `$SHELL` and `$PSModulePath` environment variables
              - use dependency injection for file system operations
              - test detection for all four shells independently
          - name: Installer simulation
            body: |-
              - testing installation logic
              - create test suite for each shell installer
              - use temporary test directories instead of actual home directories
              - verify file creation without modifying real shell configurations
              - test path resolution logic independently
              - mock file system operations to avoid side effects
          - name: Cross-shell consistency
            body: |-
              - testing completion behavior
              - verify all shells support the same commands and flags
              - verify dynamic completions work consistently across shells
              - ensure error messages are consistent across shells
          - name: 运行时反射取代静态注册表
            body: |-
              - `CompletionCommand` 被实例化
              - 构造函数 SHALL 接收 Commander.js `Command` 实例作为参数
              - 在 generate/install 操作中调用运行时反射函数
              - 不 import 或引用静态 command-registry 模块
          - name: 生成脚本与非交互卸载
            body: "`completion generate bash` 默认 stdout 可直接重定向为脚本，JSON 在 data.script 交付同一脚本。TTY 中卸载带 --json 但没有必要的 --yes 时不询问、不删文件，非零退出并给出确认指引；获得授权加 --yes 后才执行。"
          - name: Windows 配置路径
            body: Windows 的 PowerShell profile 位于带空格路径时，按平台路径规则定位配置和登记脚本。安装后 JSON 的详细结果保留实际路径；卸载只移除受管导入和脚本，用户其余配置保留。
      - name: 脚本与动态建议
        body: 每种 shell SHALL 使用专属生成器与安装器，通过统一接口与穷尽的工厂选择实现，注入 Commander.js 的 program 并合并显式登记的参数类型，不维护另一份静态命令表。动态来源按项目发现，使用 2 秒缓存；普通 Change 须有 proposal，归档位置参数还可包含尚无 proposal 的合法活动目录及稳定历史，以无日期名称去重、活动优先，排除保留名、未完成和已撤回项。正式身份从 Formal 读取。
        acceptanceCases: []
      - name: 安装与卸载
        body: 安装 SHALL 按平台路径和各 shell 约定写入显式登记的脚本，按受管标记维护必要配置，不按名称模式删除用户文件。已安装且内容相同则跳过重写，不同则先备份再更新；安装不使用 `--yes`，不就重复安装询问。卸载仅在确认或显式 `--yes` 时移除相应脚本与受管配置，保留用户内容。物理路径按平台路径组件构造，Windows 和 POSIX 不假设相同分隔符。
        acceptanceCases: []
      - name: 检测与安装的可验证性
        body: 四种 shell 的生成、检测和安装 SHALL 可分别验证，允许隔离环境变量与文件系统，使用临时目录而不修改真实 shell 配置，并能核对跨 shell 的命令、选项、动态建议和错误一致性。
        acceptanceCases: []
  element:completion-introspect:
    declaration:
      identity: completion-introspect
      kind: element
      parent: cli
      title: Completion Introspect
      definition: Completion Introspect 定义从 Commander.js 命令树运行时反射生成 `CommandDefinition[]` 的行为：命令元数据提取、集中式 `POSITIONAL_TYPE_MAP` 注入、与补全脚本生成器接口兼容，以及防漏测试确保 positionalType 完整性。
    sections:
      - name: 从 Commander.js 命令树反射生成 CommandDefinition 数组
        body: |-
          系统 SHALL 提供 `introspectCommands(program)` 函数，通过遍历 Commander.js 的 `program` 实例运行时提取所有命令元数据。

          - **提取顶层命令基本信息**

            - 调用 `introspectCommands(program)`
            - 返回的每个 `CommandDefinition` 的 `name` 与 `description` SHALL 等于对应 `Command` 实例的返回值

          - **提取命令 flags**

            - 一个 Commander.js 命令注册了 `.option('--json', 'Output as JSON')`
            - 对应 `CommandDefinition.flags` 中 SHALL 包含 `{ name: 'json', description: 'Output as JSON', takesValue: false }`
            - `option.negate === true` 与 `option.hidden === true` 的条目 SHALL 被排除

          - **递归提取子命令**

            - 一个命令注册了子命令
            - 对应 `CommandDefinition.subcommands` SHALL 递归包含所有子命令的 `CommandDefinition`

          - **排除自动生成的 help 和 version options**

            - Commander.js 自动添加 `--help` 和 `--version` options
            - 这些 options SHALL 不出现在提取的 `flags` 数组中

          - **提取短标志**

            - 一个 Commander.js 命令注册了 `.option('-y, --yes', 'Skip confirmation')`
            - 对应 flag 条目 SHALL 包含 `short: 'y'`

          - **提取带参数值的 flags**

            - 一个命令注册了 `.option('--type <type>', ...)` 并通过 `.choices([...])` 限定值
            - flag 条目 SHALL 包含 `takesValue: true` 与 `values: [...]`

          - **提取位置参数**

            - 命令通过 `.command('validate [item-name]')` 声明位置参数
            - `acceptsPositional` SHALL 为 `true`

          - **排除 hidden 命令**

            - Commander.js 命令以 `{ hidden: true }` 注册
            - introspect 结果 SHALL NOT 包含该命令
        acceptanceCases: []
      - name: positionalType 通过集中式 Map 注入
        body: |-
          系统 SHALL 维护一个 `POSITIONAL_TYPE_MAP` 常量，将命令路径映射到对应的 `positionalType` 值，并在 introspect 过程中合并到输出。

          - **顶层命令的 positionalType 注入**

            - `POSITIONAL_TYPE_MAP` 包含 `{ 'archive': 'archive-change-id', 'show': 'change-id' }` 且调用 `introspectCommands(program)`
            - `archive` 命令的 `CommandDefinition.positionalType` SHALL 为 `'archive-change-id'`，`show` SHALL 为 `'change-id'`

          - **未注册命令无 positionalType**

            - 一个命令有位置参数但未在 `POSITIONAL_TYPE_MAP` 中注册
            - 该命令的 `positionalType` SHALL 为 `undefined`

          - **quality 命令通过反射可发现**

            - 对包含 `quality` 命令的 `program` 实例调用 `introspectCommands()`
            - 返回结果 SHALL 包含 `quality` 条目及其 `baseline`/`review`/`opt`/`status` 子命令
            - 各子命令 SHALL 携带对应 flags 与 `positionalType`

          - **嵌套子命令的 positionalType 注入**

            - `POSITIONAL_TYPE_MAP` 包含 `{ 'arch.impact': 'element-id' }`
            - 调用 `introspectCommands(program)`
            - `arch` 命令下 `impact` 子命令的 `positionalType` SHALL 为 `'element-id'`
        acceptanceCases: []
      - name: introspect 输出与补全脚本生成器接口兼容
        body: |-
          `introspectCommands` 的返回值 SHALL 符合现有 `CommandDefinition[]` 类型定义，使所有 shell completion generators 无需修改即可消费。

          - **类型兼容性**

            - `introspectCommands` 返回的数组传入某个 generator 的 `generate()`
            - SHALL 通过 TypeScript 编译且生成有效的补全脚本

          - **生成结果等价性**

            - 对完整 CLI `program` 调用 `introspectCommands` 并传入 generators
            - 生成的补全脚本 SHALL 在命令名、flags、子命令结构上与重构前等价
        acceptanceCases: []
      - name: 防漏测试确保 positionalType 完整性
        body: |-
          系统 SHALL 通过自动化测试确保所有声明了位置参数的命令都在 `POSITIONAL_TYPE_MAP` 中有对应条目。

          - **新增带参数命令但未更新 Map 时测试失败**

            - CLI 新增了一个带位置参数的命令
            - 该命令路径未在 `POSITIONAL_TYPE_MAP` 中注册
            - 防漏测试 SHALL 失败并报告缺失的命令路径
        acceptanceCases: []
  element:design-document:
    declaration:
      identity: design-document
      kind: element
      parent: change-plan
      title: Design Document
      definition: Design 是以解决方案为中心说明本次改进如何达成、为何可取和如何验证的计划文档，衔接提案与实施，不是讨论流水或决策条目的副本。
    sections:
      - name: Design 记录决策与策略
        body: "`design.md` SHALL 在 `## Solution` 中说明方案如何达成提案的改进，结合方案表达决定、理由、约束、重要备选的成本与取舍、实际风险和应对，以及适用的迁移安排。按方案用纯文本 identity 指明涉及或依赖的 Element 及其作用，包括重要的不变规范。提案与设计一起须让未参加讨论的读者理解方案并能定位实施依据。"
        acceptanceCases: []
      - name: 验证方案
        body: "`## Verification` SHALL 说明如何判定每项改进和共同效果，保留适用的一次性验证与退役旧测试的理由。无实施目标也要说明验证依据。具体验证要求由用户、项目及本次方案确定。"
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

          Design Exploration SHALL 主动发现需要用户选择的决策点，通过一次一问、方案比较与适用 section confirmation，确认行为、Element Contracts、Authored Views、implementation approach、data flow、technology、testing、risks 及其他必要设计维度。结合项目性质、既有实践、技术约束与失败后果，将适用项目要求（包括宽泛的质量目标）具体化为相称的保障方案、可观察结果与验证方式。主动提出影响预期行为的异常结果、边界与竞争事件，包括适用的时间起点或容差。能合理确定的细节按依据补全；实质取舍及依据之外的保障说明后果、给出推荐及理由并等待用户裁决。推荐与未选方案不得当作已确认决定。关键条件、动作与可观察验收结果 SHALL 随设计确认，不能仅确认测试工具或技术方案名称；完整 Sections、Acceptance Cases 与 tasks 留给 Propose 文档化。

          - **多个实现方案符合目标语义**

            - 多个方案具有不同权衡
            - Design Exploration 比较方案并请求用户选择

          需要实践求证的可行性问题 SHALL 交 Experimenter 设计并执行实验，在 Explore 内取得结果再确认相关方案；需要反复尝试或会产生大量输出的实验必须委托，主 Agent 只取回结论与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。实验事实与用户决策分开记录。

          Agent SHALL 在推荐或采纳方案前，独立判断方案的可行性及能否在约束下达成预期结果，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。SHALL 区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          在判断具体路线之前 SHALL 先评估改变本身的价值与适当范围。区分问题成立、改进值得、路线可行有效且成本合理三种判断。关键依据变化时重新评估并说明理由，明确的情形无需固定问卷或额外批准。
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
      - name: Key Acceptance Cases
        body: 设计讨论 SHALL 把适用的抽象要求落到具体风险、方案和可观察结果，区分既有要求与待选能力。
        acceptanceCases:
          - name: 高可靠性项目中的保存
            body: 项目要求“本项目对可靠性有很高的要求。”用户讨论保存功能时没有重述。无论该要求来自本环节适用的 Hook 还是其他适用项目依据，Agent 都主动分析可能的数据损失、失败后保留的状态和相称的保护与验证方式，明确如何观察保存成功与失败的结果。仅凭这句要求不能断定必须支持跨进程崩溃恢复；认为值得提供时说明取舍，请用户决定。
  element:design-record:
    declaration:
      identity: design-record
      kind: element
      parent: collaboration-structure
      title: Decision Recording
      definition: Decision Recording 是在模型构建和项目演进中共同维护意图、决定、理由与适用范围的协作机制。它以独立的 Decision Record 传递确认依据，区别于作出设计选择、划分模型层级及编写最终制品。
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
          [Decision Record](element:confirmed-design-record) SHALL 让未参加对话的读者理解用户意图、决定、依据和每项决定的适用范围。待确认条目保留问题、假设或建议；重要的价值判断、方案取舍和实施约束随决定传递，保留条件、数值、例外、时序及原样正反例。用户明确要求保留的材料优先保存，不以 Agent 的重要性判断省略。理由与实验事实以 informative 保存，不升格为规范义务；已排除方案仅保留必要内容与理由。

          已确认的组件结构 SHALL 写入结构部分，未确认结构方案先以 pending 条目的自由文本表达，不提前结构化，不混入未确认字段。

          - 用户以“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行（缺少 C）”对齐规则：同时保留规则与例子原文，不能只记概括。
          - 用户确认新增 Element、parent 与 kind：写入结构部分；尚未确认的候选 parent 只记 pending。
          - 实验测得某方案可行：记录实验依据，方案是否采纳仍由用户决定。
        acceptanceCases: []
      - name: 保持依赖设计一致
        body: |-
          Decision Record 变化时，使用方 SHALL 标识受影响的设计、Summary 与语义判断，要求消费者重载并重新检查；未受影响内容保持不变，不得复用已经失效的确认。

          - **记录修订使结论失效**

            - 一个已确认条件或结构位置被修订
            - 依赖旧条目的设计、Summary 与语义判断不再视为有效，重新核对后才能继续交接。
        acceptanceCases: []
      - name: 在交接前落定记录决策
        body: |-
          Decision Recording SHALL 在形成过程交接前落定恰好一个记录决策：已持久化记录、用户明确授予的豁免、或本次确认不含 normative 内容的声明。交接前 SHALL 对照确认对话检查各规范性确认均已记录或明确豁免；已有部分记录不覆盖后续遗漏的确认，缺失时先补录。存在 normative 确认而三者皆缺时 SHALL 停止交接。豁免 SHALL 由用户授予并将其理由记录于 Design Summary（Explore）或 `build.md`（Build）与 provenance。SHALL NOT 以静默跳过代替任何一态，SHALL NOT 为满足决策而创建空记录，并在后续新增 normative 确认时重新开启已豁免的决策。

          - **有规范确认却未落定决策**

            - 已确认设计含至少一条 normative 确认，且既无记录也无豁免
            - 停止交接并先补录；用户拒绝记录时记录其豁免与理由
            - 不创建空记录，也不以无记录继续

          - **用户授予豁免**

            - 用户明确表示本次不建立记录
            - 记录该豁免及其理由，进入 Design Summary 或 `build.md` 与 provenance 并可被下游验证
            - 后续新增 normative 确认时重新开启记录决策

          - **本次无规范内容**

            - 已确认设计仅含说明性材料、备选讨论或未被选用的建议
            - 显式声明本次无 normative 内容，不要求建立记录
        acceptanceCases: []
      - name: 按写作规则编译细节
        body: |-
          消费者 SHALL 只把适用且已采纳的规范要求编成承诺。针对本次演进的目标、方案、实施和验证要求在 Change Plan 中完整表达；持续要求直接核对 Expected Semantic Model。Build 对照完整 Candidate。每项要求在所属位置保留确认的条件、数值、时序与例外。用于讨论的例子和确认的验收场景分开；持续有效的规范场景原样或等价具体地写成 `Key Acceptance Cases` 中的案例。结构对象按身份编入相应目标，已有语义一致时无需差量。

          Propose 与 Build SHALL 直接对照适用的完整确认依据与实际成文结果。影响目标的 pending 问题先解决，不适用或无影响项说明理由；结构通过不代替语义核对，无需逐细节提交位置或摘录。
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
          - name: 适用范围不同
            body: “本次改造不得引入新的第三方依赖”和“项目不得引入新的第三方依赖”都可为 accepted normative。前者落实到本次方案，后者须在目标模型中成立；后者已由当前模型完整表达时无需另写差量。
  element:design-record-operations:
    declaration:
      identity: design-record-operations
      kind: capability-specification
      parent: deterministic-operations
      title: Decision Record Operations
      definition: Decision Record Operations 是管理决策记录的确定性 CLI 能力。它按文件名管理记录，支持完整与选择读取、局部更新、受控修复、结构与上下文校验及 Change 绑定；意图裁决、语义判断、正式归档与模型提升各有其责任方。
    sections:
      - name: Scope and Non-goals
        body: Record 操作 SHALL 以受管文件名管理 Change 和 Build 的独立非空记录，提供局部更新、确定性校验、绑定及受控格式修复，不作用户意图判断、语义覆盖、归档或提升。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法且与目录中的名称完全一致（包括大小写）的文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          xirang record 的 create、list、show、status、validate、update、rename、bind、repair 与 discard SHALL 使用 .xirang/records/ 内的文件名称作为记录唯一标识符，不再维护 explorationId 与 slug 的双重身份，也不引入记录修订号。CLI SHALL 保留格式化和结构化编辑能力；合法文件可由用户直接编写或编辑，读取时按当前内容校验，不依赖只有 CLI 才能更新的记录版本字段。CLI SHALL NOT 提供 consume、`record coverage` 或其兼容入口。Change 和 Build 均无需逐条提交原子细节的位置与摘录，不生成或核验 Record 覆盖文件、覆盖指纹或覆盖状态。

          Build 与 Change SHALL 使用独立的非空记录实例。条目 SHALL 显式包含 identity、nature、decision、content，结构只承载已确认目标；缺失状态不得默认 accepted，无法解析的格式须报错并保留文件，不自动迁移、删除或创建兼容副本。CLI SHALL 保留内部模型基准供 drift 检查，不将其作为普通命令回执。

          **相关范围。** 一份记录的相关上下文 SHALL 由记录显式声明的对象（`relatedIdentities` 与 `structure` 引用的对象）、这些对象的直接 parent 与所属 Kind，以及与这些对象直接相连的 Relationship 及其 Relationship Kind 组成，不沿 Relationship 继续向外递归。drift 判定只比较保存基准与当前模型在当前相关范围内的对象：范围内对象有变化为 `relevant`，阻止复用旧检查结论；范围内无变化而模型其他部分变化为 `unrelated`，照常报告但不阻塞；均无变化为 `none`。以较宽旧范围保存的基准中，当前范围以外的对象不参与 `relevant` 判定。

          CLI 对活动 Record 的写操作（包含归档移动与 Candidate 成功后的条件清理）SHALL 共用互斥保护，竞争操作不得覆盖已成功的绑定或修订；竞争无法取得写权限时报告冲突、保持现有记录。操作结束后释放锁失败 SHALL 单独报告清理警告，不替换成功结果或原操作失败诊断；未能清理的锁继续阻止新的 CLI 写操作，直到确认没有写入者后清理。并发保证只适用于 Xirang CLI 操作，不处理外部编辑器或其他非 CLI 进程并发原地写入。

          Record 命令 SHALL 遵循 CLI 的结果与诊断通道：查询返回所请求的数据，无必要结果且无诊断的成功操作默认静默，JSON 仅返回 `{"success":true}`。以下静默均指默认模式，JSON 将必要结果放入 `data`，诊断放入 `diagnostics`。普通输出 SHALL 不暴露内部内容指纹、重复摘要或完整 baseline。

          - list SHALL 返回以文件名为身份的索引，每项含 `context`（`build` 或 `change`）、`binding: {state, change?}`（`state` 为 `bound` 或 `unbound`，只有 `bound` 带 `change`）与按 decision 的条目计数 `entries: {accepted, excluded, pending}`；不返回条目正文或 baseline；空列表仍返回有效查询结果。文本每份记录一行，写明 context、绑定与条目计数。
          - create 在生成文件名时 SHALL 返回该名称；rename 的目标名称由调用方给出，成功无额外结果时静默。
          - show SHALL 返回请求范围的完整当前内容。
          - status SHALL 返回 `drift`（`none`、`unrelated` 或 `relevant`）、`blocking`（该漂移是否使 validate 失败）与 `changed`：`changed.related` 列出相关范围内每个变化对象的 entity、identity（Relationship 为 `source`、`kind`、`target`）、`how`（`added`、`modified` 或 `removed`）及修改的字段；`changed.reached` 给出相关范围外变化对象的数量，`--details` 时另列出这些对象。
          - validate 是检查类命令：默认成功且无问题时静默；JSON 在 `data` 返回 `{filename, valid, checks}`，`checks` 分别给出 format、structure 与 drift 的结果；失败时非零退出，仍返回 `valid: false`、`checks` 与 `blockers`，不另加无信息的外层失败诊断。诊断以 `scope` 定位记录文件，`identity` 字段只用于模型对象。
          - update 默认成功静默；显式 --diff 返回本次差异。bind 与 discard 成功且无必要结果时静默。
          - 相关 drift SHALL 作为 validate 的阻塞项报告，validate 的相关门禁失败时非零退出；不回显整个记录。

          record update SHALL 接收本次变化：entries.upsert 的完整条目目标、entries.remove 的条目 identity、结构对象按语义 identity 的 upsert/withdraw 及 relatedIdentities 变化。未提及内容 SHALL 保持不变。结构 upsert SHALL 按字段合并：提供值替换，clear 中字段移除，未提供字段保留；parent: null 表示 Project Root。withdraw 表示撤回确认，removed: true 表示确认目标删除，两者不得混同。

          更新 SHALL 不要求 --source-version 或调用方记录修订号；CLI 校验当前输入、结构和上下文，用户确认授权由 Agent 协议承担。默认模式成功且无诊断、没有显式请求结果时 SHALL 静默；--diff SHALL 返回本次条目和结构差异，不附整份记录或 baseline。

          record update --diff SHALL 返回确定性差异：条目按 identity 分为 added、modified（完整 before/after）、removed（完整旧内容）；nature 与 decision 的变化包含于相应内容。结构按语义 identity 分为 added、modified、withdrawn；modified 按字段区分已确认字段修改、新字段补充与字段清除，保留适用 before/after。

          --diff SHALL 同时提供相对当前模型的结构推导结果：新增、修改、删除或一致。record validate --details SHALL 按需提供这些结构比较，校验通过与失败时均提供；未请求详情时不提供。差异不代表自然语言冲突判断。

          create、update 与 validate SHALL 对结构部分做确定性校验：Element Kind 与 Relationship Kind SHALL 存在于当前 Metamodel 或记录中未删除的 Kind；Element parent SHALL 解析到当前模型或记录中未删除的 Element，或按 Kind 规则为 Project Root；Relationship 两端 SHALL 解析到当前模型或记录中未删除的 Element；字段 SHALL 限于对应实体已声明的字段。已初始化工作区没有语义内容时，首次 Explore 可为首个 Change 创建、读取和更新确认记录，无须先 Build；与初始 Build 一样，结构引用只从记录自身解析。空基准可用于绑定；出现语义内容时须重判相关 drift，不能沿用旧依据。Validation SHALL 同时报告格式、文件身份、显式上下文关联与模型变化，不推断自然语言冲突或完备性；相关上下文变化 SHALL 阻止复用旧检查结论。存在而损坏的模型 SHALL 报错。

          record show <filename> --entry <identity> SHALL 支持重复 --entry，返回文件名、`partial: true`、所选条目 identity 列表 `selected`、记录的条目总数 `totalEntries` 与每个所选条目的完整 identity、nature、decision、content，不附无关条目、完整 baseline 或内部指纹。未知条目 SHALL 报错，不静默省略；不提供 --entry 时 SHALL 返回完整当前设计条目、structure、context 与相关元信息，读取不修改文件。

          `xirang record bind <filename> --change "<name>"` SHALL 将一份 Change-context Record 绑定到显式指定的活动 Change，不从 cwd 猜测目标，也不读取或修改该 Change 的制品。一份 Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定 SHALL 只记录归属，保留其余文件字节（包含注释与换行），不复制、移动或封存 Record，不检查覆盖，Record 保持活动并可继续 update。成功且无必要结果时静默。

          **格式修复。** 只对不能按当前格式读取的原记录提供 record repair <filename>。格式失败时交付来源、原因、已有可靠位置、模板获取方式、简短修复提示及命令用法。此入口允许取得原件及其摘要，无法解码时可取得原始字节。通过 stdin 提交的候选由调用者保留。正常回执不附修复材料。Agent 按权限提交完整候选而非增量补丁。CLI SHALL 在共同写锁内核对自取得原文以来文件未变，验证文件身份、上下文、格式、非空、结构引用及可核实的绑定、原确认内容、决策和历史基准一致，校验通过才在同目录原子替换。修复不自动刷新基准或接受 drift，不绕过普通更新的确认授权。无法机械判定的原意由 Agent 对照原文与用户裁定核实。普通设计变动仍走 update。

          非空 pending 条目足以建档；条目与结构均空则拒绝。不以 .xirang/framing/ 发现记录或提供兼容别名。

          JSON 模式下，需要完整记录、补丁或修复输入时，SHALL 接受命令支持的文件或管道负载；没有可读负载且只连接交互终端时直接报告缺失，不等候人工填写，不创建或改写记录。

          对既有 Decision Record 的 `structure.elementKinds`，CLI SHALL 兼容读取并保留原 `contractFormat` 键值，新记录不写入。历史基准保留原始内容。比较上下文及确认结构时只忽略该退役字段，仍核对其他有效字段；其他未知结构字段仍按记录协议拒绝。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 路径越界、名称不完全匹配、符号链接、未知操作、未知条目、无效结构、竞争或写入失败 SHALL 报错，不写目标或覆盖新内容。文件变化时据新内容重判；无法确定确认状态、绑定或历史基准时保留原件，交用户补足，不能以当前模型重建历史。未绑定可绑定，重复绑定同一 Change 幂等；另绑、非活动目标或 Build 绑定失败。合法记录仍可由用户编辑，Agent 仅用 CLI。改名保留内容身份与绑定，discard 后解除归属；绑定目标已失不阻止改名或丢弃。合法无模型可作空基准，损坏模型不可；锁清理失败的警告不取代操作结果。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 以 Decision Record Operations 的实际输入与结果判定。
        acceptanceCases:
          - name: 保留绑定与历史
            body: 绑定 C 的 r.md 中有 accepted 与 pending，基准为 M0，现模型 M1。格式损坏后完整候选恢复表达，仍绑定 C、状态不变且仍按 M0 判断变化；候选引用不存在的 Kind 时拒绝，文件不变。
          - name: 陈旧候选
            body: 读取坏文件后另一人改写同名记录，旧候选被拒绝；无法辨认原决定时不写 accepted，等待用户裁定。
          - name: 跨平台隔离
            body: Windows、macOS、Linux 上同名大小写不符、受管祖先或文件为链接均不得跟随写入；合法 Windows 路径输出项目相对 POSIX 表示。
          - name: 局部更新与绑定
            body: 18 条中改一条再增一条，其他 17 条保持；D 仅补 definition 保留 parent、kind，--diff 表达补充。选择 A、C 只返回二者。首次绑定 C 成功，再绑定 C 不改内容，改绑 D 失败。
          - name: 受管写入与额外诊断
            body: 通过管道提交合法 update，无差异请求且无问题时 JSON 仅返回成功；显式 --diff 时 data 为本次差异。若成功写入后释放锁失败，保留成功与已有结果，诊断单独说明锁及安全处置。
          - name: 保真与有效字段
            body: 既有 Kind 结构含 `contractFormat`，读取、更新别的条目、绑定和校验成功，原值保留。仅此字段退役不报漂移；若 `contract` 也变化，仍报告真实漂移。Expected 与 Build Candidate 无此字段均不因此失败，其他确认字段冲突仍阻止通过。
          - name: 相关范围与漂移
            body: "记录 r.md 声明 `relatedIdentities: [a]`，a 的 parent 为 p，a 与 b 之间有一条 `consumes` 关系，b 与 c 之间另有一条关系。修改 a 的 definition 或 p 的 definition 时 `drift` 为 `relevant`、`blocking: true`，`changed.related` 列出该对象与 `definition` 字段；只修改 c 时为 `unrelated`、`blocking: false`，`changed.reached.count` 为 1，`record validate` 通过。r.md 的旧基准按原先递归范围保存了 c，仍只按当前范围判定。"
          - name: 列表显式表达绑定
            body: 'r.md 绑定 C 且含 2 条 accepted、1 条 pending，s.md 未绑定。`record list --json` 中 r.md 为 `binding: {state: "bound", change: "C"}`、`entries: {accepted: 2, excluded: 0, pending: 1}`，s.md 为 `binding: {state: "unbound"}`。'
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
          Deterministic Operations SHALL 支持 Semantic Model 与 Change 的查询、搜索、影响分析、差异、验证与派生呈现，并以 identity 而非文件位置寻址语义对象。发现型命令 SHALL 默认返回完成其职责所需的最小投影；正式模型的完整语义 SHALL 只在调用方显式提供 stable identity 后由 `arch query` 返回，完整 Contract SHALL 只在显式使用 `--contract` 时返回；活动 Change 的期望语义 SHALL 只在调用方显式提供 identity 或显式使用 `--all` 时由 `xirang expected` 返回：显式 identity 返回所选对象的完整期望内容，`--all` 返回全部改动对象的期望内容且未改动 Section 只列标题与未改动标记；默认只返回改动索引。CLI 不得以默认摘要、截断或改写替代完整 Definition 或 Contract。

          首建状态 SHALL 由 CLI 在已有入口按当前工作区与正式来源判定，不要求调用方另行探测目录或执行首建预检。`arch search`、`arch outline` 等 Formal 查询仍只查询正式模型，不隐式选择活动 Change，也不为首次建模引入一套 `arch … --change` 查询。已 setup 且没有语义内容时，集合查询成功返回空结果，不虚构根；CLI 在当前入口随空模型状态指出可依据授权项目证据继续 Explore、记录用户确认，由 Propose 形成首个完整 Change，无须先 Build。请求明确 identity 时仍按该对象不存在处理。空结果不是写入授权。未 setup 时指出需要 setup；正式来源存在但损坏时报告实际缺口，不给合法首建指引，不允许记录、编译或交付以空基准绕过缺陷。已有语义内容的有效模型沿用通常的查询结果，不输出首建说明。

          - **渐进式模型读取**

            - Agent 尚不知道相关 identity
            - 使用 `xirang arch search <query> --limit <n>` 定位候选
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
            - `arch query <identity>` 返回完整 Declaration，`--contract` 额外返回该 identity 自有的完整 Contract
            - 不从 impact、outline、旧摘要或实现证据猜测缺失语义

          默认呈现 SHALL 交付下游操作需要的实际状态、选择范围与凭据；JSON 以 `data` 保留请求的业务结构，诊断按调用汇总。失败时能独立使用的部分按命令交付并标明缺口；整体读取失败不得拼成貌似有效的完整模型。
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
        body: CLI SHALL 在交付的同次调用中对模型写入与正式归档移动共同处理失败。正式移动失败时撤回本次模型写入并保留活动 Change。此保证不包括进程终止后的恢复。放弃只封存 Change 和绑定 Record，保持正式模型。正式归档成功后，原始工作区本次 Exchange 的独立移动或容量统计失败只产生警告。
        acceptanceCases: []
      - name: 持久化验证证据
        body: Deterministic Operations SHALL 为委派建立本地上下文，核对工作区、实际提交与引用，按 Change 互斥、原子地保留实施基线与逐次委派的正式交付事实。查询区分形成缺口、任务进度、已交付文件和已导入记录。CLI 为 Agent 提供证据，不从评价或提交关系判定能否推进。
        acceptanceCases: []
      - name: 序列化是 IR 的确定性函数
        body: 框架语义序列化 SHALL 是当前 IR 的确定性函数，相同 IR 产生相同语义输出。重写既有正式单元时还须独立保留该单元的[用户元数据](element:semantic-model)；语义指纹不替代写入所需的实际文件基准。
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
          xirang validate --change <name> SHALL 完整执行只读 Change 校验。默认模式只报告问题，成功且无问题、未请求预览时静默；JSON 在 `data` 返回 `{change, valid, checks}`，`checks` 分别给出 delta、target、tasks、records 各项结果，批量包含已校验、通过和失败数，未识别对象不计入。--preview SHALL 显式请求当前 Semantic Model 与 Expected Semantic Model 的差异预览，在 `data.preview` 中以 `complete`、对象级 `counts` 与 `objects` 交付，`objects` 与 `xirang expected` 改动索引同形；文本先给出校验结论，再以同一改动索引呈现。不创建展示文件。

          编译未能形成完整目标时，预览 SHALL 给出可计算的对象并以 `complete: false` 与原因标明不完整，文本首行写明预览不完整及原因；仅任务等非目标检查失败而编译成功时，预览 `complete: true`，失败的检查在 `checks` 中标明。

          系统 SHALL 使用同一 Change compiler 取得校验与差异，不注册独立 diff 命令，也不将预览持久化为 Change artifact。`xirang expected` 是期望状态投影命令而非 diff 命令：它使用同一 compiler，只在所投影对象的改动部分以 diff 呈现，不替代 `--preview` 的对象级预览。显式预览返回空变化也是有效查询结果；不能因成功静默规则吞掉请求的预览。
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
          Deterministic Operations SHALL 从当前 Semantic Model 与 Change 的四分区 Semantic Delta 编译顶层 `show` 结果、顶层 `list` JSON 与 `--long` 文本结果，SHALL NOT 将 Change Plan 或 change-local `specs/` 作为 Semantic Delta 来源。改动计数 SHALL 以对象为单位：Section 变化归入其宿主 Element，与 `xirang expected` 改动索引一致。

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

            - 四分区 Semantic Delta 无法形成有效 Expected Semantic Model
            - `show` 非零退出并按所选模式返回诊断，不返回 `objects`；`list` 中该项为 `valid: false`、`changedObjects: null` 并附诊断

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
            - CLI 校验 Formal Semantic Model 中携带 Contract 的 Elements，在 `data` 汇总已校验、通过和失败数，按对象报告的问题保留 `type: "contract"`，不逐项列出通过者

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

          更新保留未提及内容与结构字段合并语义；默认成功静默，显式 --diff 返回本次差异。show 按请求返回完整内容，不回显内部 hash 或 baseline。实现 SHALL 支持用户直接编辑合法记录；Agent 工作面仍 SHALL 要求通过 CLI 操作，不提示绕过 CLI。格式失败时 SHALL 给出来源、原因、已有的可靠位置、简短提示、模板获取方式和修复用法。Agent 可通过受控入口读取损坏的持久化原件并提供完整候选。CLI 在原件未变、格式与结构有效且绑定、确认、决策及历史基准得到保护时才原子替换；失败保持原件。CLI 校验格式与确定性关系，不代用户确认设计。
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
        body: Record JSON SHALL 以 `success` 表达本次调用结果，`data` 仅编码请求的数据或必要交付结果，警告与错误在同一对象的 `diagnostics` 中。无结果、无诊断的写操作成功仅返回 `{"success":true}`；`record validate` 作为检查类命令在 JSON 中返回结论数据；失败非零退出。必要的创建文件名正常返回，普通回执不暴露内部来源或目标指纹；选择读取与完整读取各自保留所请求的全部内容。
        acceptanceCases: []
      - name: 核对记录的已确认结构
        body: CLI SHALL 在顶层 Change 校验中将每份绑定 Record 的已确认结构与完整 Expected Semantic Model 比对，在 Candidate 校验中将 Build 来源快照的已确认结构与 Candidate 比对。只核对声明的对象和仍有语义的字段，兼容保留的旧格式元数据不参与比对，确认删除要求目标不存在。冲突须指出来源、对象和字段，阻止对应校验通过。无记录时跳过该项。自然语言的落实由 Agent 判断。核对为只读操作，不写证明文件或维护覆盖状态。绑定清单与 `record status` 的上下文变化判断独立可用。
        acceptanceCases: []
  element:expected-command:
    declaration:
      identity: expected-command
      kind: capability-specification
      parent: deterministic-operations
      title: Expected Command
      definition: Expected Command 定义 `xirang expected` 对活动 Change 的 Expected Semantic Model 的只读投影：默认只输出改动索引，按显式 identity 或显式 `--all` 输出期望状态内容，并以相对当前模型的 diff 呈现改动部分；它不写入项目文件、不修改模型或 Change、不持久化投影，也不替代 `validate --change` 的校验与预览。
    sections:
      - name: Scope and Non-goals
        body: "`xirang expected` SHALL 只读投影指定活动 Change 的期望状态，不修改项目、模型或 Change，不持久化结果，也不替代校验或实体级差异预览。"
        acceptanceCases: []
      - name: Business Logic
        body: |-
          `xirang expected <change> [identities...] [--all] [--json]` SHALL 使用与 `validate --change` 相同的编译器，对照 Formal 编译完整目标后投影。已初始化且无语义内容时使用有效空基准。

          **改动索引。** 未给 identity 且未带 `--all` 时，命令 SHALL 只输出改动索引，不输出任何 Declaration、Contract、Kind 或 View 正文。文本首行写明 `Expected changes — <change>` 及图例（`+` added、`~` modified、`-` removed，不含正文），随后每个被改动对象一块：

          - 首行为操作标记、entity 与 identity
          - Element 另起一行写 `declaration:` 及被改动的 Declaration 字段名，声明未变时写 `unchanged`；再逐行列出被改动 Section 的标记与标题
          - Relationship 写作 `source --kind--> target` 及操作标记；Relationship 的身份即其全部内容，索引中已完整

          JSON 的 `data` 为 `{change, objects}`。每个对象含 `entity`、`identity`、`operation`，Element 另含 `change: {declaration: [字段名], sections: [{title, operation}]}`，Element Kind 与 Authored View 另含 `change: {fields: [字段名]}`；Relationship 对象为 `{entity: "relationship", operation, source, kind, target}`。Element 只改 Section 时 `operation` 为 `MODIFIED` 且 `change.declaration` 为空列表；`MODIFIED` 对象的 `change` SHALL 不为空。索引不输出条目计数；有无改动只以对象列表是否为空判断。Delta 为空（包括只有 `.delta-noop` 标记）时，文本输出 `No change entries.`，JSON 的 `data.objects` 为空数组，均以零退出。

          **详情。** 给出一个或多个 identity 时，命令 SHALL 只输出这些对象，按参数顺序呈现；`--all` SHALL 依次输出索引中的全部对象。参数可以是 Element、Element Kind、Relationship Kind 或 Authored View 的 identity；Relationship 不作为参数，其完整内容已在索引中，`--all` 中仍以三元组与操作呈现。所选对象未被 Delta 改动时 `operation` 为 `UNCHANGED`，输出其期望状态的完整内容。详情 SHALL 保留索引中的全部字段且含义不变，另加三部分：

          - `target`：期望状态。Element 为 Declaration（kind、parent、title、definition）与按期望顺序的全部 Section；Element Kind 与 Authored View 为其期望声明。每段正文只出现一次。按 identity 读取时每个 Section 给出全文；`--all` 时未改动 Section 写作 `{title, operation: "UNCHANGED", included: false}`，不输出正文。
          - `change` 中的 `before`：只为 MODIFIED 与 REMOVED 的 Section、字段给出当前原文；ADDED 与未改动部分不带 `before`。
          - `hierarchy`：`{basis: "expected", parent, children: [{identity, membership}]}`，表示期望模型中的位置，不表示变化。`membership` 取 `added`（期望中新归入该父节点）、`removed`（当前在该父节点下、期望中已不在）或 `unchanged`，与子元素自身的对象级 `operation` 无关。

          文本详情以 `## <标记> <entity> <identity>` 开头，Element 首行注明声明是否改动；随后一行 `hierarchy (expected model; not changes): parent=<parent>; children=<列表>`，子项以 `(+)`、`(-)` 标出归属变化。MODIFIED 的字段与 Section 以带完整上下文的 unified diff 呈现，未变行只出现一次，`-` 行为当前内容、`+` 行为期望内容；ADDED 给出全文；未改动 Section 给出全文或在 `--all` 下只列标题；REMOVED Section 列在期望 Section 之后，以 `-` 行给出当前原文。每个 Section 只有一行标题。REMOVED Element SHALL 以 `-` 行给出其当前 Declaration 与 Contract；Element Kind 与 Authored View 的 MODIFIED 部分以 diff 呈现，REMOVED 以 `-` 行给出当前内容。

          JSON 以当前原文与期望全文表达改动，不内嵌 diff 文本。文本输出中的差异 SHALL 按字段与 Section 的原值比较，不在比较前裁剪或规范化空白：当前值与期望值不同（包括仅末尾空白不同）时出现对应的 `-`/`+` 行，期望值保留其末尾空白。命令帮助只说明调用方式与参数：`<change>`、`[identities...]`、`--all` 与 `--json`；shell 补全 SHALL 对 `<change>` 位置参数补全活动 Change。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: Delta 记法、operation、identity 冲突、目标校验错误或正式模型损坏时 SHALL 非零退出，按所选模式提供诊断，不输出期望内容或索引。Change 不存在或非活动时同样失败并给出可用 Change。`--all` 与 identity 互斥。同时存在多种同名实体时在诊断的结构化字段中列出候选，要求 `<entity>:<identity>` 限定。当前与期望模型均无该对象时指出 identity，并给出存在的相近 identity。这些选择错误均非零退出，不返回其他对象的部分结果。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、操作与可观察结果验收。
        acceptanceCases:
          - name: 空基准的首个 Change
            body: |-
              - 已 setup、正式模型没有语义内容，活动 Change 含根 Kind 与唯一根
              - 命令输出该 Change 的索引；按 identity 读取时给出期望内容，全部操作为 ADDED
          - name: 无效 Change
            body: |-
              - Delta 中同一 identity 同时 ADDED 与 REMOVED
              - 非零退出，默认 stderr 报告冲突且 stdout 为空；JSON 的 diagnostics 报告冲突，不含目标数据
          - name: 索引不含正文
            body: |-
              - Change 修改 `authored-views` 的 definition，新增 `test-entity` 及其两个 Section，移除一条 Relationship
              - 索引列出 `authored-views` 的 Declaration MODIFIED（definition），`test-entity` ADDED 及 `+` 标记的两个 Section 标题，以及被移除 Relationship 的完整三元组；不出现任何 definition 或 Section 正文
          - name: 空 Delta 的索引
            body: |-
              - Change 只有 `.delta-noop` 标记
              - 文本输出 `No change entries.`，`--json` 输出 `data.objects: []`，均以零退出，不输出计数
          - name: MODIFIED Section 的 diff
            body: |-
              - 某 Element 的 Business Logic 被修改一行，其余 Section 未改动
              - 输出中 Business Logic 标为 MODIFIED，仅该行以 `-`/`+` 成对出现，其余行只出现一次；其他 Section 给出全文并标明未改动
          - name: 跨类型同名
            body: |-
              - `test-references` 同时是 Element 与 Relationship Kind 的 identity
              - 只给 `test-references` 时报告歧义并列出 `element:test-references` 与 `relationship-kind:test-references`，非零退出
          - name: 仅末尾空白改变的字段
            body: |-
              - Change 只在某 Element 多行 definition 的末行、或某 Authored View title 末尾增加两个空格
              - 文本输出对该字段给出 `-` 当前行与 `+` 期望行，期望行保留两个末尾空格；JSON 中 `change` 的 `before` 与 `target` 中的期望值同样不同
          - name: 只改 Section 的 Element
            body: |-
              - Change 只修改 `cli` 的一个 Section，Declaration 不变
              - 索引中 `cli` 为 `MODIFIED`，文本写 `declaration: unchanged` 并以 `~` 列出该 Section；JSON 的 `change.declaration` 为空列表，`change.sections` 只含该 Section
          - name: 导航不是变化
            body: |-
              - Change 新增 `test-entity` 挂在 `cli` 下，并把 `cli` 的另一个子元素改挂到别处；`cli` 其余子元素未变
              - 读取 `cli` 时 `hierarchy.children` 列出期望中的全部子元素与被移出的子元素：`test-entity` 为 `membership: added`，被改挂的子元素为 `membership: removed`，其余为 `unchanged`；文本以 `(+)`、`(-)` 标出
              - 未变化的子元素不出现在 `change` 中
          - name: --all 只列未改动 Section 的标题
            body: |-
              - 某 Element 有 15 个 Section，Change 只修改其中 1 个
              - `--all --json` 中该 Element 的 `target.sections` 含 15 项，14 个未改动项为 `included: false` 且无正文，被修改项有期望全文，`change.sections` 中该项带 `before`
              - 按该 identity 读取时 15 个 Section 均给出全文，每段正文只出现一次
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
          Explore SHALL 结合本次意图与适用项目要求完善设计，即使用户未重述既有要求。把抽象质量目标展开为相称的保障方案与可观察结果，主动识别影响行为的失败、边界、竞争事件与实现取舍，按共享决策分级处理。需要用户裁决的决策通过一次一问与方案比较推进，并由用户确认选择；Agent SHALL 给出推荐与可观察后果，不将推荐当作确认。可推导默认值由 Agent 自定，并在下一次回复中附依据呈现；事实先查证或实验。适用的关键验收结果随设计确认，完整制品留给 Propose。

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
          Explore SHALL 通过 [Decision Recording](element:design-record) 随确认记录适用范围和依据，完善设计，不提前展开完整 Change 草稿；整体设计接近完成后，由 Propose 组织并编写实际草稿。探索中后续发现可以使此前设计修订，记录按当前状态更新，避免每次反复都重写完整制品。Explore SHALL NOT 实现正式 Change。

          - 先确定的条件因后续发现改变：取得必要用户裁决后更新中间记录，未进入 Propose 时不展开完整 Delta、Plan。
        acceptanceCases: []
      - name: 澄清 Element Definition 影响
        body: |-
          Explore SHALL 在概念身份或范围变化时，澄清影响目标、范围或方案的重要选择，并在 Design Summary 中保留已确认的边界与 Definitions。Propose MAY 基于这些依据完成局部模型组织和完整目标 Definition；Explore 不以预先完成全部目标层级作为交接条件。

          用户确认的 Declaration 字段 SHALL 通过 Decision Recording 记录到结构部分，允许只含已确认字段；未确认字段不得标为已确认。仅改变规范行为时 SHALL NOT 制造 Declaration 变化。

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
      - name: 随确认维护决策依据
        body: |-
          发现相关记录、需保存影响设计的 pending 问题/假设、产生未豁免的设计确认、用户要求记录或修订、Summary 前发现记录缺口时，Explore SHALL 加载共享 Decision Recording 指导。按协议主动维护 pending 内容，用户确认后立即通过 `xirang record` 局部更新；不等待用户要求记录，不另行索要持久化授权。已呈现的推导默认值在用户回复未提出异议后，按 Agent 推导记录，不标为用户确认。修改已确认内容须用户允许，写入后只报告变化与概况。

          Explore SHALL 在入口运行 `xirang record list` 发现当前记录。首次接手、恢复或输出 Summary 前取得必要的完整当前记录；无法确认状态或发生相关 drift 时重新获取依据。普通讨论按需读取条目，复用当前内容，不在每次局部更新前机械重读；需要核对更新时检查 CLI 返回的差异。

          发生上下文压缩、session 切换、相关模型 drift 或无法确认当前状态时，SHALL 重新读取完整记录与状态，并重建受影响的模型或项目证据。记录变化使受影响设计与 Summary 需重查。输出 Summary 前仍须核对已确认意图完整写入记录或明确豁免，不核对记录条目在目标 Delta 中的编译覆盖，并落定已持久化记录、用户明确豁免或无 normative 内容声明之一；不创建空记录，不默认豁免。
        acceptanceCases: []
      - name: 改进的价值与范围
        body: Explore SHALL 先核实问题，再独立判断是否值得改变及改到什么程度，随后评估方案。比较不改、利用现有能力和更小范围的结果，结合收益、实施与长期维护成本和风险说明推荐，包括不改或少改的建议。依据变化时重新判断。需要用户取舍时请其裁决；知悉代价后用户仍要求推进则尊重决定。重要依据随确认传递。
        acceptanceCases: []
  element:explore-brainstorming:
    declaration:
      identity: explore-brainstorming
      kind: element
      parent: design-exploration
      title: Explore Brainstorming
      definition: Explore Brainstorming 通过项目证据、一次一问、方案比较和分段确认判断改变的价值与范围，完善中间设计，按需委托可行性实验并维护决策记录。独立入口包含完整流程和 Design Summary，返回入口聚焦当前问题。
    sections:
      - name: Explore 必须执行 brainstorming checklist
        body: |-
          独立进入 Explore 时 SHALL 按当前问题和有效上下文组织 brainstorming checklist，覆盖适用的设计职责：探索项目上下文（evidence-first）、提供 visual companion（如果需要）、一次一问澄清需求、提出 2-3 个方案并对比权衡、分段呈现设计并逐段确认、生成 Design Summary。

          - **完整 brainstorming 流程**

            - 用户调用 explore workflow
            - 系统按当前缺口推进适用设计工作，复用已有理解和确认，不重复执行固定问卷
            - 关于现有代码、架构或技术决策的所有声明必须基于项目证据，不得用通用知识替代项目事实

          - **跳过 visual companion**

            - 用户的需求不涉及视觉内容
            - 系统跳过 visual companion 步骤，直接进入一次一问

          分析问题之后、比较方案之前 SHALL 说明改进的价值和适当范围。随讨论检验不改、少改与复用现状的后果，保留影响范围和路线选择的取舍依据。
        acceptanceCases: []
      - name: 一次一问的提问纪律
        body: |-
          系统 SHALL 主动发现用户尚未考虑的决策点，包括适用的失败结果、事件竞争和时间起点或容差，不留给 Propose 编造，并按共享决策分级分流，不一律询问用户：

          - 需要用户裁决的，SHALL 解释备选方案的可观察后果并给出有理由的推荐，每次只问一个问题，等待用户回答后再继续。
          - 可推导默认值由系统自定，SHALL 在推导出后的下一次回复中附推导依据呈现；多条可一并呈现，并与下一个需用户裁决的问题一起发出，不单独停下等待，也不留到 Design Summary 统一说明。用户回复未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。
          - 项目证据或实验能得出的事实先查证或实验，查不清才问。

          推荐本身不构成确认。

          - **单个问题等待**

            - 系统需要澄清多个方面
            - 系统先问第一个问题，等待用户回答后再问第二个问题

          - **优先多选题**

            - 问题有明确的几个选项
            - 系统以多选题形式提问，而非开放式问题

          - **已表达偏好不重复询问**

            - 用户最初说“当需要手机验证的时候，我再手动配置”，后又说“弹出让我处理就可以了”
            - 设计验证页处理时，系统不再询问是否由用户人工处理，而在下一次回复中说明“我根据前面‘弹出让我处理就可以了’推出：遇到验证页时弹出窗口交由你处理，你看一下是否 OK”

          - **推导默认值批量呈现**

            - “同时只开一个验证窗口”“不共享验证会话”可从已确认意图与约束推出
            - 系统自定并附依据，与下一个需用户裁决的问题在同一回复中呈现，不逐条提问
            - 用户回答该问题而未反对这些推导时，按 Agent 推导记录，不标为用户确认

          Agent SHALL 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口 SHALL 按上述决策分级澄清；询问时说明当前理解和疑点。用户已表达的偏好和要求（含最初请求）不重复询问，不采用固定问卷。

          - **只表达意图**：用户说“我想更快地找到问题。”时，理解当前困难、使用情境与希望改善的结果，帮助探索路径，不猜定用户已选择方案。
          - **只提出路线**：用户说“加一个缓存。”时，理解要解决的问题及为何想到缓存，辨别它是候选建议还是明确约束。
          - **混合表达**：用户同时表达目标与路线时，辨别需保留的目标和可调整的路径。
          - **信息已充分**：已有背景、目标与证据足以继续时，复用它们推进，不重复询问或强制实验。
        acceptanceCases: []
      - name: 2-3 方案对比
        body: |-
          存在需要选择的关键方案时，系统 SHALL 提出 2-3 个可行方案并对比权衡；每个方案包含方案描述、优势、劣势、适用场景，并推荐其中一个方案且说明理由。

          - **方案对比呈现**

            - 系统理解了需求且存在尚未确定的关键方案选择
            - 系统提出 2-3 个方案并对比权衡
            - 系统推荐其中一个方案并说明理由

          - **用户选择方案**

            - 用户选择了某个方案或提出修改
            - 系统基于选定方案继续设计

          - **方案对比时加入 ponytail 视角**

            - 系统呈现 2-3 个技术方案，且 ponytail ladder 判断某方案存在不必要的抽象、新依赖或已有平台能力可覆盖的实现
            - 系统 SHALL 用一行指出 ponytailladder 建议（如：「ponytail 说：这个抽象现在不需要，直接调 stdlib 够用。要换成这个吗？」）
            - 系统 SHALL 等待用户确认后才调整方案
            - 若无 ponytailladder 可简化项，系统 SHALL 自然跳过

          已确定的选择 SHALL 复用，不为满足数量制造替代方案。

          Agent SHALL 在推荐或采纳方案前，独立判断方案的可行性及能否在约束下达成预期结果，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。SHALL 区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

          - **用户路线遇到反证**：依据问题重新比较可行路径，不因某条路线失败直接否定用户目标。
          - **Agent 路线失败**：先检查自身方案和技术假设，不无依据重开意图确认。
          - **明确约束冲突**：用户明确要求的路线无法同时满足目标时，呈现冲突及可调整选项，等待用户选择。
        acceptanceCases: []
      - name: 分段设计呈现
        body: |-
          系统 SHALL 分段呈现并确认适用于当前问题的设计内容。设计确认 SHALL 包含行为、职责边界与关键条件下的可观察验收结果，不只确认技术方案或测试工具。复杂变更还覆盖适用的 architecture、core components、data flow、technology stack、testing strategy 与 risks/trade-offs；窄修改 MAY 省略明显不适用的章节，但 MUST 至少确认 problem、impact scope、approach 与 verification method。Testing Strategy SHALL 先应用共享测试品质（可重复隔离、锁行为不锁结构、单一失败原因，以及难测先改设计），再决定 reuse、modify、add、delete 或 one-time；SHALL NOT 按 Acceptance Case 条数机械规划持久化测试。

          - **逐段确认**

            - 系统准备呈现完整设计
            - 系统依次呈现并确认适用的业务行为、边界、关键验收结果、架构方案、核心组件、数据流、技术栈、测试策略、风险和权衡
            - 不要求 Explore 写完 Contract 的四个 Section、全部 Acceptance Cases 或任务清单

          - **窄修改压缩设计确认**

            - 当前问题不需要独立的组件、数据流或技术栈决策
            - 系统 MAY 省略这些不适用章节
            - SHALL 仍分别确认 problem、impact scope、approach 与 verification method
            - verification method SHALL 仍应用共享测试品质

          - **Testing Strategy 应用测试品质**

            - Testing Strategy 阶段呈现验证计划
            - 系统 SHALL 先说明要防止的可观察行为回归与现有覆盖
            - SHALL 只在现有测试无法保护该行为时规划新增持久化测试
            - SHALL 为每个新增边界说明它能捕获、现有测试捕获不到的缺陷

          - **Testing Strategy 按行为而非 Acceptance Case 规划**

            - 一个 Section 含多个描述同一行为与同一失败原因的 Acceptance Case
            - Testing Strategy SHALL 将它们规划为一条持久化测试或一个验证项
            - SHALL NOT 为每个 Acceptance Case 各规划一个测试文件

          - **Testing Strategy 阶段识别过时测试**

            - 设计涉及架构变更、API 重构、数据布局调整或行为删除
            - 系统 SHALL 读取相关测试并识别假设冲突、重复保护、结构耦合或弱断言测试
            - 系统 SHALL 将它们分类为更新、删除或保留
            - 若项目存在多个测试目录，系统 SHALL 确定权威测试套件

          - **Testing Strategy 阶段分类 persistent 与 one-time verification**

            - Testing Strategy 阶段呈现测试项
            - 系统 SHALL 将每个验证项分类为 persistent 或 one-time verification
            - 对 one-time verification 项，系统 SHALL 不规划 persistent 测试文件
            - 当存在 one-time verification 项时，系统 SHALL 在 Design Summary 的 Testing Strategy 下输出 `One-time Verification` 子节
            - typecheck、build、一次性 grep 与纯制品文本核对 SHALL 归入 one-time，除非它们本身就是该行为的唯一可观察证据

          - **用户要求修改**

            - 用户在某一段提出修改意见
            - 系统修改该段内容并复核依赖它的设计结论
            - 重新呈现受影响内容，等待确认
            - 确认后继续下一段

          - **Test Maintenance 子节格式**

            - 现有测试需要更新、删除或被新测试替代
            - Testing Strategy SHALL 列出 reuse、modify、delete、add 与 one-time 项及原因
            - SHALL 标注 authoritative suite

          - **单方案中发现过度规格化**

            - 系统在讨论单个设计决策（如数据模型、API 设计、组件层次），且 ponytailladder 发现该设计引入了不必要的抽象、新依赖或已有平台能力可覆盖的实现
            - 系统 SHALL 用一行指出简化方式
            - 系统在 ponytailladder 无特别发现时自然跳过，不强制输出
        acceptanceCases: []
      - name: Design Summary 生成
        body: |-
          独立 Explore SHALL 在设计确认和机制自查后生成 conversation-only Design Summary。自查 SHALL 用适用的边界或竞争事件序列检验不变量、时序与失败行为；能依据已确认设计修正的表达或推导错误由 Agent 修正，需要新决策时按共享决策分级处理，属于用户裁决的询问用户。Summary SHALL 保留决策的条件、数值、例外、时序与关键验收结果，区分确认、推荐、未决与用户明确排除的范围；当前目标依赖的未决决策不得以 Agent 自行延期方式放行。复杂语义模型变更 SHALL 明确记录适用的 decisions；窄修改 SHALL 至少汇总 problem、impact scope、approach 与 verification method；natural-language prose SHALL 跟随用户语言，canonical tokens、paths 与 commands SHALL 保持 canonical。存在适用的 Decision Record 时，输出前 SHALL 完整重载并完成冲突裁决、受影响结论重查；未决冲突与过期检查不能放行 Summary。

          - **Semantic Model Design Summary**

            - 讨论涉及 Semantic Model structure
            - summary SHALL 使用 stable canonical terminology
            - SHALL 区分 authored semantic content、derived views 与 implementation evidence
            - MUST NOT 发明独立持久化 IR

          - **Design Summary 存储**

            - summary 完成
            - SHALL 保留在 conversation
            - 仅授权 Explore 时，呈现后停止，SHALL 由用户显式触发 propose
            - 授权范围已越过 Explore 时，告知阶段转变并按计划继续进入 Propose

          - **复杂变更的 Design Summary 格式**

            - complex change 的适用设计段落已确认
            - summary SHALL 包含 architecture、components、data flow、technology、testing 与 risks 中适用部分

          - **Design Summary 输出语言**

            - 用户主要使用非 English language
            - natural-language prose SHALL 跟随用户语言
            - canonical tokens、paths 与 commands SHALL 保持 canonical

          - **窄修改的 Design Summary 格式**

            - narrow change 不需要独立 components、data flow 或 technology decisions
            - SHALL 至少汇总 problem、impact scope、approach 与 verification method
        acceptanceCases: []
      - name: 范围检查和拆解建议
        body: |-
          系统 SHALL 在 explore 阶段检查范围，如果过大则建议拆分。

          - **范围过大提示**

            - 用户描述的需求涉及多个独立子系统
            - 系统在探索项目上下文后提示"这个需求涉及多个独立子系统，建议拆分为多个变更"
            - 系统帮助用户识别独立子系统并建议实现顺序

          - **拆分后继续**

            - 用户同意拆分并选择先实现某个子系统
            - 系统针对该子系统继续 brainstorming 流程
        acceptanceCases: []
      - name: 设计确认不是写入授权
        body: 用户选择方案或确认设计段落 SHALL 授权记录相应决定，并据此继续 Explore。该确认不自动授权落实正式项目、修改正式模型或编写完整 Change。pending 信息可按共享协议主动保存；实验委托与执行遵循实验角色职责，不因用户尚未采纳方案而禁止实践求证。
        acceptanceCases: []
      - name: Explore 使用 todo 跟踪流程
        body: "`xirang-explore` 的 skill 正文 SHALL 在独立进入且 todo 工具可用时要求：读取项目 context 前创建唯一的 brainstorming checklist，覆盖 context、适用的 visual decision、一次一问、方案比较、分段确认、自查、Summary 审查与交接，并在每个适用阶段完成时更新。该 checklist 只表示对话流程进度，不授权 main explore agent 创建、编辑或删除项目文件。"
        acceptanceCases: []
      - name: 仅在结构设计中应用项目拆分指导
        body: |-
          Explore Brainstorming SHALL 在需求涉及新增或重组 Element hierarchy 时消费 normalized `decomposition`，并将其用于结构方案比较与 Design Summary；行为、实现或 Contract-only 讨论 SHALL NOT 因该配置被扩展为结构重组。对 `skill` 的调用仍属于结构设计辅助，SHALL NOT 放宽 Explore workflow stage 边界。

          - **探索结构变化**

            - 用户意图会新增 Element、改变 parent 或重组 sibling set
            - Explore 在比较结构方案前使用配置的方法或调用配置的 skill
            - 在 Design Summary 记录已确认的结构方向而不写入 Change artifacts

          - **探索 Contract-only 变化**

            - 用户意图只改变既有 Element Contract 或实现方式
            - Explore 不调用自定义拆分 skill
            - 不因默认拆分方法产生额外结构变化

          - **custom skill 请求写入**

            - decomposition skill 的指令要求越过 Explore 的记录、实验与正式实现边界
            - 主 Explore Agent 忽略冲突指令，不直接编写正式模型或完整 Change
            - 设计状态通过 Decision Recording 协议管理，结构目标仍只纳入用户确认字段
        acceptanceCases: []
      - name: Explore 主代理维护设计与实验边界
        body: |-
          Explore main agent SHALL 可检查证据、运行查询、提问、比较方案、通过 CLI 维护 Decision Record，并委托 Experimenter 设计与执行必要可行性实验。记录遵守 pending 自主维护及用户独占确认权；实验不形成正式项目实现。主 Agent 不直接编写完整 Change，不修改正式模型或普通生成工作面。不得保留阻止实验的统一只读能力限制。

          获取影响面时 SHALL 先用 arch search 选择 focus identities，再用 identity-only arch impact 获取 refinement、Relationships 与 canonical paths，最后 batch arch query 读取判断所需的完整 Definitions 与 Contracts。实现证据由代码工具获取，不能从 Relationship adjacency 自动推断必须修改，也不能从 identity、title 或残余上下文猜测未读语义。

          生成的 Explore skill SHALL 明确记录维护、实验委托和正式实现之间的权限边界；需要完整 Change 时交 Propose。

          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委托，主 Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          - **局部实验成功**：仅某接口能力得到验证时，使用该事实判断相关部分，不宣称整套方案已通过验证。
        acceptanceCases: []
      - name: Explore 设计循环与总结关口的指导分配
        body: |-
          `xirang-explore` SHALL 在 skill 正文中承载设计循环（Design loop：理解问题、主动澄清缺口、分段确认适用机制或设计部分、评估可行性、按测试质量指导设计验证）以及已有 Change 的捕获规则，进入 Explore 即可使用，不另读设计指南。总结关口与交接由项目根 `.xirang/references/explore/summary.md` 承载，Agent 准备输出 Design Summary 时读取；讨论中途或中途切换阶段时不读取。

          Explore 指导 SHALL NOT 暗示 Explore 可直接编写完整 Change 或落实正式项目；需要完整 Change 时以 `xirang-propose` 逻辑名称路由，记录维护与委托实验按各自角色协议执行。

          - **讨论中途不读取总结关口**
            - Explore 正在逐段确认设计，尚未准备输出 Design Summary
            - Agent 仅依据 skill 正文推进，不读取 `explore/summary.md`

          - **准备总结时读取总结关口**
            - 适用设计已逐段确认，Agent 准备输出 Design Summary
            - Agent 读取 `explore/summary.md` 并按其总结关口检查后再呈现 Summary

          提示词 SHALL 在组合后的上下文中保持精简；在适用位置表达关键判断与边界，复用已有规则，不将同一原则在各阶段重复展开，也不把每个例子或推论都变成独立指令。

          Propose 和 Apply 返回探索时 SHALL 从发起位置直接使用 `explore/return.md`。仅针对待解问题履行适用的判断、确认、记录和证据要求，无需独立入口的清单、全套制品重读和总结流程。独立 Explore 不加载返回指导。
        acceptanceCases: []
      - name: 已有 Change 的设计交接
        body: 在已有 Change 上独立探索时，Agent SHALL 在 Design Summary 中指出需要修订的部分、决定的适用范围和重要依据，保留对验证安排和测试去留的结论。通过 CLI 维护 Decision Record，不直接写入 Change 或正式模型。
        acceptanceCases: []
  element:extension-mechanism:
    declaration:
      identity: extension-mechanism
      kind: capability-specification
      parent: extensions
      title: Extension Mechanism
      definition: Extension Mechanism 是扩展向息壤注入知识的统一机制，独立建模以让 hook 点、扩展声明、启用顺序与送达方式在一处定义。它包含中心 hook 表、扩展目录声明与启用、同一点内容的合并顺序、工作面中读取指令的生成、随 CLI 成功输出携带的完成后内容、`xirang hooks` 查询与生成的 `.xirang/hooks.md`。它不包含具体扩展注入的内容（如 Git 扩展），也不包含项目配置字段的解析与迁移规则。
    sections:
      - name: Scope and Non-goals
        body: |-
          Extension Mechanism SHALL 定义 hook 点及其契约、扩展的声明与启用、同一点内容的合并、内容送达 Agent 的方式，以及面向用户的 hook 文档与查询。hook 只追加知识。

          不包含替换型定制：`context`、`decomposition`、`reassessment`、`optReassessment` 保持为框架定制点。扩展不提供由 CLI 执行的程序；内置扩展与项目扩展能力相同，都只在 hook 点注入知识并由扩展名确定自己的配置命名空间。内部角色与制品不设 `.after` 点。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **hook 表。** 框架 SHALL 以代码中的一张 hook 表登记全部 hook 点；每个点登记名称、框架此时的保证与送达方式。生成、读取、文档与测试使用同一张表。点只用 `before` / `after` 两个词：

          | hook 点 | 框架此时保证 | 送达方式与位置 |
          |---|---|---|
          | `explore`、`propose`、`build`、`snack`、`apply`、`archive` 的 `.before` | 阶段已选定，尚未开始 | 读取指令：各阶段 skill 入口 |
          | `explore.self-review.before` | 即将进行 Design Summary 前的自查 | 读取指令：Explore Summary 门禁开头 |
          | `propose.self-review.before` | 即将进行收尾一致性检查 | 读取指令：Propose 收尾检查开头 |
          | `apply.self-review.before` | 即将为本次委派的目标、整体、提前局部或复审范围做自查 | 读取指令：`quality/review.md` 标题后，自查前 |
          | `opt.before` | 进入优化步骤 | 读取指令：`quality/optimization.md` 的 `# Optimization` 标题后 |
          | `reviewer`、`optimizer`、`experimenter` 的 `.before` | 内部角色已接受委派 | 读取指令：角色说明入口 |
          | `proposal`、`design`、`tasks`、`semantic-delta` 的 `.before` | 即将编写该制品 | 读取指令：该制品的 artifact reference |
          | `explore.after`、`propose.after`、`snack.after` | 阶段到达完成点：Explore 交接 Propose、Propose 收尾状态输出之后、Snack 结束总结之前 | 读取指令：完成步骤 |
          | `apply.after` | 主 Agent 已判断实施完成，尚未总结 | 读取指令：`apply/output.md` 中完成判断之后、汇报之前 |
          | `build.after` | Candidate 已提升为正式模型 | 随 `xirang candidate promote` 成功输出携带 |
          | `archive.after` | 归档已成功，输出注明归档模式 | 随 `xirang archive` 成功输出携带 |

          读取指令按表中的入口交付：`explore/summary.md` 在 “Before a ready Summary:” 前及交接末尾；`propose/closing.md` 在完整收尾检查前及交接后；Snack 在结束总结前。Apply 的点分别由阶段与表中对应的 reference 交付。实施完成时由主 Agent 主动读取并遵循 `apply.after`，不等待 CLI 写入或归档。修订由 Propose 入口读取 `propose.before`。返回探索入口读取 `explore.before`，不触发独立 Summary 的专用点。不在 `.xirang/hooks/` 写内容副本；config 与 setup 的引导指向 `.xirang/hooks.md`。

          **扩展声明与启用。** 项目配置的 `extensions` SHALL 按顺序列出启用的扩展：内置扩展按名称引用，项目扩展按目录路径引用。扩展目录含 `extension.yaml`，声明 `name` 与 `hooks`（hook 点 → 知识文件）；`name` 是扩展稳定且唯一的 identity，也是其配置顶层键，独立的 `configNamespace` 声明无效。扩展名 SHALL 不含点号 `.`。第三方扩展名须避开框架保留的配置根键（含 `reassessment`、`optReassessment` 和明确保留的退役根键）；声明检查须指出扩展名与冲突的前缀。内置 `git` 使用 `git.*`。扩展配置不得遮蔽核心字段，混合选择时仍按各自归属返回。内置扩展随 CLI 发布，由 setup 安装到 `.xirang/extensions/<name>/`。项目配置的 `hooks` 是项目自身的内联内容：hook 点 → 字符串数组。

          **有序发现。** 对同一启用集合，配置投影、校验和 hook 加载 SHALL 共用引用解析、声明校验与身份归属判定。按启用顺序解析目录与声明，保留每项来源及问题；内置 Git 目录只接受 `git`。Windows、macOS 和 Linux 按平台路径规则定位同一项目下的声明，以声明名而非目录名或引用写法识别扩展。先判定集合中的身份唯一性，再使用有效归属；知识文件按消费范围另行读取。

          **合并。** 同一 hook 点的内容 SHALL 先按 `extensions` 的列表顺序拼接各扩展的知识文件，再追加项目 `hooks` 中的内联内容；每段前加来源标题 `**Additional guidance from \`<source>\`:**`，`<source>` 为扩展名或 `project hooks`。内容只追加到内置指导之后，不替换内置指导；Philosophy 中不属于默认值的事项（已确认意图、用户授权、门禁、协议格式、角色写入边界与关键路径保证的可信证据）不因注入内容改变。`.before` 内容从该点起适用；需要先于后续工作完成的动作由注入内容自行写明。

          **送达。** 框架 SHALL 在每个显式读取点的登记位置固定生成一行 `Follow the output of \`xirang hooks --read <point>\`.`，不内嵌正文。读取时先验证启用扩展的声明及本点引用；失败非零退出，不输出部分指导，诊断以 `HOOK_EXTENSION_INVALID` 指出实际出错的扩展、文件与 hook 点（不归咎于被请求的点）及原因，并在 `suggestion` 中提示 Agent 告知用户。验证通过后按合并顺序输出，合法空点成功返回空。`hooks --read` 的文本保持合并后的 Markdown，不含生成标记注释；JSON 的 `data` 为 `{point, delivery, sections}`，`sections` 按合并顺序每项 `{source, kind, content}`，`kind` 为 `extension` 或 `inline`，空点为空列表。新增、修改与清空内容下次读取即生效，无须 update。随 CLI 输出携带的点只在对应命令成功时给出该点内容：JSON 置于结果顶层的 `guidance`，每项注明所属点与各来源内容，不放入 `data`；文本在命令结果之后以分隔行标明以下为追加指导、不属于命令结果。命令失败或未完成新的状态转换时不给出。用户和 Agent SHALL 可随时通过 `hooks --read` 主动预览所有登记点，包括在实施完成、Candidate 提升、归档前分别读取 `apply.after`、`build.after`、`archive.after`。预览只显示指导，不执行操作或证明操作已完成；用户和 Agent 按约定使用内容，自动交付仍遵循登记时机。

          **查询与文档。** `xirang hooks` SHALL 列出 hook 表、已启用扩展及各点当前生效的来源：每个点给出 `point`、`when`（触发时机）、`consumer`（读取该点的 skill、reference 或命令）、`delivery`（`read` 或 `output`）与 `additions`（追加内容的来源）；没有追加内容时文本写明仅有内置指导，不留空。文本以带表头的表格呈现全部点。某个已启用扩展无效时，列表仍给出其他来源的点并附该扩展的诊断，以非零退出。setup/update 由 hook 表生成 `.xirang/hooks.md`：按流程顺序列出各点名称、框架此时保证、送达位置或命令，给出各点先后关系的文字流程（如 `explore.before → explore.self-review.before → explore.after → propose.before → …`），以及 `hooks` 与 `extension.yaml` 的写法示例；静态点表与 CLI 一致，当前生效来源由运行时查询提供。

          **独立验证。** `xirang extensions check [内置扩展名或项目扩展目录]` SHALL 只读验证扩展：项目扩展始终按目录定位，声明名不作为目录别名；指定对象时检查该扩展，无须先启用；不带参数时检查项目已启用的扩展。检查声明格式、hook 点名及所有声明的知识文件是否可读，不执行文件内容，并与 `config check` 使用同一检查逻辑，一次报出全部问题。通过退出 0，默认文本静默，JSON 的 `data` 为 `{checked}`，每项 `{name, kind, dir, hooks, files}`；未启用任何扩展时为空列表并附 info 诊断 `NO_EXTENSIONS_ENABLED`。失败非零退出，每个问题以 `EXTENSION_MANIFEST_INVALID`、`EXTENSION_HOOK_UNKNOWN`、`EXTENSION_KNOWLEDGE_UNREADABLE` 或 `EXTENSION_IDENTITY_CONFLICT` 指出扩展、相关路径和原因。 此命令不是 update 的步骤，也不是读取 hook 的前置操作。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          下列情况 SHALL 按所列结果处理。

          | 情况 | 结果 |
          |---|---|
          | `xirang hooks --read` 的点不在 hook 表中 | 非零退出，诊断 `HOOK_POINT_UNKNOWN` 以结构化字段列出有效 hook 点 |
          | 读取一个当前没有内容的合法点 | 输出为空，退出 0 |
          | 同一引用重复、不同引用定位同一声明，或不同目录声明同一 `name` | 报重复身份，指出名称及各冲突引用位置；不按先后取舍、不合并配置或知识、不重复加载。启用集合检查失败；`hooks --read` 非零退出且不给出任何部分指导，项目内联内容也不例外 |
          | `extensions` 列出的内置扩展名未知、项目扩展目录不存在，或 `extension.yaml` 无效 | `config check` 报错并指出扩展与原因；读取受影响的点非零退出，不静默跳过该扩展 |
          | 扩展声明的知识文件不存在或不可读 | 同上，诊断给出文件路径与扩展名 |
          | 某点由空变为有内容或相反 | 指令不变，下次读取返回当前内容 |
          | `candidate promote` 或 `archive` 失败、被拒或只返回既有归档位置 | 输出不含追加指导（`guidance`） |
          | 放弃归档成功 | 输出含 `archive.after` 内容并注明模式为 abandon，由注入内容决定是否执行 |
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 验证登记位置、合并顺序与来源，并区分主动读取和仅随新状态转换成功送达的内容。
        acceptanceCases:
          - name: 固定生成读取指令
            body: 项目 `hooks` 只有 `explore.before`、`propose.before`、`apply.before`、`reviewer.before` 与 `apply.after`，`extensions` 为空：update 后 Explore、Propose、Apply 入口与 Reviewer 角色说明各出现一行读取指令，返回探索入口也生成 explore.before 的读取指令，修订使用 Propose 入口；`apply/output.md` 在完成条件和总结之间只有一条 `apply.after` 读取指令；其余显式读取位置同样有各自的指令，读取未配置的点返回空。
          - name: 扩展先于项目内容
            body: '`extensions: [git]`，项目 `hooks["apply.before"]` 为 ["先读实现边界"]：`xirang hooks --read apply.before` 先输出 `**Additional guidance from \`git\`:**` 及 Git 扩展的隔离内容，再输出 `**Additional guidance from \`project hooks\`:**` 与「先读实现边界」。'
          - name: 完成后内容只随成功输出
            body: '`hooks["archive.after"]` 有交付说明。归档被拒绝或只返回旧位置时没有 `guidance`；新归档成功才在 `guidance` 中交付该说明，`data` 注明实际模式。Candidate 提升失败时不交付 `build.after`。'
          - name: 内容变化无需 update
            body: "`opt.before` 从空变为有内容、改写、再清空，全程不运行 update：同一条读取指令依次返回新增内容、新措辞和空输出。"
          - name: 未启用的扩展也可验证
            body: 项目未启用 `./demo`。指定该目录检查成功且不启用它，JSON 的 `data.checked` 只含 demo；删除其声明的两个知识文件后再检查，非零退出并同时指出两个路径。不带参数则不检查这个未启用的目录。
          - name: 未知点
            body: "`xirang hooks --read review.before`：非零退出，诊断列出有效 hook 点，其中包含 `apply.self-review.before`。"
          - name: 自查指导只在指定关口生效
            body: Explore 可在自查时要求子 Agent 执行具体检查，Propose 可追加项目特有的检查；Apply 可在送审前要求 exploratory-tester 从用户入口做端到端探索，或要求完整 typecheck 和 lint。这些规则不成为其他阶段的入口要求。
          - name: 主动读取实施完成指导
            body: "`apply.after` 配置反思要求。目标都已勾选但早审尚未收回，或关键证据仍缺时，不执行完成指导。实施完成后即使没有 OPT、尚未授权归档，也由主 Agent 在总结前按登记点读取并遵循。提前预览只取得内容，导入评价不返回这一点。"
          - name: 同一入口覆盖不同审查
            body: 提前局部、分组、单独的整体综合及修正或 OPT 后的复审，每次委派都在 `quality/review.md` 自查前取得 `apply.self-review.before`。进入优化步骤时在 `quality/optimization.md` 取得 `opt.before`，仅受托的 Optimizer 读取 `optimizer.before`。
          - name: 未知点与保留字段
            body: "`hooks --read seal.before` 非零退出，列出的合法点不含该名。第三方扩展声明 `name: optReassessment` 时报告与框架配置根键冲突；不把项目复审路径当成扩展设置。"
          - name: 启用集合与单独检查
            body: "`./one` 和 `./two` 均合法声明 `name: demo`，各有不同的 `apply.before`，项目也有该点内容。两种启用顺序下，无参数 `extensions check` 均失败并指出 `demo` 和两处引用；读取该点失败且 stdout 为空。指定 `./one` 单独检查通过。改为两次引用 `./one` 仍报重复，指出列表中两个位置。"
          - name: 同一内置身份的两种路径
            body: Windows 上同时启用 `git` 和指向项目 `.xirang\extensions\git` 的绝对路径，和 POSIX 上使用相应路径一样，报重复 `git`。单独检查该目录，若声明名被改为 `demo`，则报内置身份不符而非加载为项目扩展。
          - name: 按来源拆分读取结果
            body: '`extensions: [git]`，项目 `hooks["apply.before"]` 为 ["先读实现边界"]。`xirang hooks --read apply.before --json` 的 `data.sections` 依次为 `{source: "git", kind: "extension"}` 与 `{source: "project hooks", kind: "inline", content: "先读实现边界"}`。`xirang hooks` 中 `apply.before` 的 additions 为 git 与 project hooks，`design.before` 写明仅有内置指导。'
  element:extensions:
    declaration:
      identity: extensions
      kind: element
      parent: collaboration-structure
      title: Extensions
      definition: Extensions 是协作结构中按「注入什么知识」组织的维度，与 Participants（谁参与）和 Interaction Surfaces（通过什么操作）并列。它包含扩展的注入机制与随息壤发布的内置扩展；扩展在框架声明的 hook 点为阶段、内部角色与制品编写追加知识，不提供由 CLI 执行的程序，不改变门禁、授权或协议格式。它不包含项目配置的解析与校验（属于 Project and Tooling Configuration），也不包含替换型框架定制点（context、decomposition、reassessment、optReassessment）。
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
      definition: Internal Agents 是在隔离上下文中受托、独立调查并交付结果的执行主体。Reviewer 评估已提交实现，Optimizer 发现或实施行为保持的改进，Experimenter 通过实验回答问题。它们与主 Agent 的端到端编排职责分离，不承担用户设计确认、关闭 Change 或提升正式模型。
    sections:
      - name: 独立读取判断依据
        body: |-
          Internal Agents SHALL 按角色与委托问题独立读取所需依据。Reviewer、Optimizer 读取 Semantic Model、Change 与当前项目证据；Experimenter 读取问题、约束、决策背景和所需项目证据，不要求尚未形成的完整 Change。

          内部角色 SHALL NOT 继承 `apply.before` 或其他阶段的 hook 内容。Reviewer、Optimizer、Experimenter SHALL 各自遵循 `reviewer.before`、`optimizer.before`、`experimenter.before` 的 hook 内容（由角色说明中的固定读取指令取得），作为内置角色指导之外的附加要求，没有内容不增加义务；协调者不转交这些内容。Reviewer 和 Optimizer 以原始项目根、Change 名和编号取得委派上下文。主 Agent 按角色协议提供任务相关的项目约束，按需向 Reviewer 补充背景；请 Optimizer 接续中断的原委派时，明确说明进展和继续工作的要求。
        acceptanceCases: []
      - name: 输出结构化结论
        body: |-
          Internal Agents SHALL 返回可支持后续判断的结果。Reviewer 与 Optimizer 把完整交付写在 Exchange，向主 Agent 返回文件位置与简短摘要。Reviewer 交付受托目标、整体或复审的评价及建议。Optimizer 交付实际保留的改进、行为保持依据、验证、后续建议及适用的尝试和遗留问题；只读时说明机会、依据、预期收益、成本风险及验证方法，或给出停止依据。Experimenter 返回方法、观察结果、可复现依据、分析及适用限制。

          内部角色依据整体目标调查，按委派职责行动。职责外有价值的发现附依据、影响与建议向主 Agent 反馈，继续不受影响的工作。主 Agent 判断价值、责任方及后续安排。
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
        body: Internal Agents SHALL 在角色和委派授权内行动。Reviewer 可使用与主 Agent 相同的工具，只读评估项目，写入限于 Exchange 中的原始意见与自身工作资料，不执行有真实外部副作用的操作。Optimizer 可按授权只读检查，或在实施检出修改实现与测试、验证并分别提交保留的改进。Experimenter 可编写和执行受托实验。可用工具本身不扩大写入授权。
        acceptanceCases: []
      - name: 在隔离上下文中独立判断
        body: Internal Agents SHALL 在与主 Agent 隔离的上下文中独立判断。Reviewer 按当前受托工作核查提交和证据，主 Agent 可依据整体评价或复审目的续用或更换 Reviewer。Optimizer 从实现、Change、目标语义和适用的既有优化交付独立判断，不读取 Review 评价。Experimenter 独立设计并执行所需实验。主 Agent 保留后续投入和最终验证范围的判断。
        acceptanceCases: []
  element:internal-subagent-generation:
    declaration:
      identity: internal-subagent-generation
      kind: capability-specification
      parent: agent-workbench-projection
      title: Internal Subagent Generation
      definition: Internal Subagent Generation 是框架内部 Agent 的工具原生制品投影能力，独立承载显式注册、按工具渲染、按角色配置权限、安装更新及用户模型设置保留；覆盖 Reviewer、Optimizer 与 Experimenter，不形成用户工作流，也不承担各角色的任务执行。
    sections:
      - name: Scope and Non-goals
        body: 内部 Agent 制品交付 SHALL 为 Reviewer、Optimizer、Experimenter 生成工具原生角色文件，维护角色内容、权限表达、安装路径及用户模型设置。内部角色不注册为用户工作流，制品生成不执行其受托任务。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          共享注册 SHALL 显式包含 xirang-reviewer、xirang-optimizer、xirang-experimenter，不按目录/glob/regex 推断成员。模板包含 name、description、prompt，可带 tools、disallowedTools、model、mode、metadata、referenceFiles 等语义字段，工具专属 frontmatter 由适配负责。Experimenter 内容承担实验设计、执行、证据及范围边界。Reviewer 与 Optimizer 制品 SHALL 在生成时内联 common 公共基础，作为各自上下文的公共依据，不包含加载 xirang-common 的指令，也不包含仅主 Agent 使用的阶段路由与用户权限规则；Experimenter 不内联公共基础，其角色内容直接包含所需规则。

          工具元数据通过 agentsDir 与 agentFormat 声明支持：Claude、Pi、OpenCode 使用 Markdown，Codex 使用 TOML。制品位于项目根下工具 agentsDir 的 agents/<name>.<ext>，目录/文件名称显式登记，使用平台路径解析；Markdown 扩展名 .md，Codex 为 .toml，TOML 字符串正确转义。

          setup/update SHALL 通过共享生成流程交付角色及 workflow skills。模板 model 仅明确且非 inherit 时输出；更新文件有用户非 inherit model 时，按对应格式解析并将原值注入新生成内容，以重新解析后值相等为准，保留控制字符与美元符号的个数，其余受管内容按模板刷新。受管清理按显式名单及文件 ownership/header 证据处理，同名不足以证明所有权。

          Reviewer 生成面 SHALL 不设专属工具白名单、Edit/Write 否决或只读沙箱：Claude/Pi 省略限定 tools，OpenCode 允许 edit，Codex 使用与可写 Agent 相同工作区沙箱；实际操作仍受角色约束，Reviewer 只写本次 Exchange 内的意见和自己的工作资料，不修改项目、Change、Quality 或 Git 历史。Optimizer 在改进委派内可改实现、测试并提交保留改进；只读委派仅写本次 Exchange 中的交付与工作资料。Experimenter 在实验范围内可写。主 Agent 按当前工具能力选择 Reviewer 的调用方式，可以后台调用；通用指导及 Pi 专属制品均不提示或规定 Pi Reviewer 的后台模式。Pi Optimizer 使用前台调用指导。

          三种角色 SHALL 共用受托职责片段：依据整体目标调查，行动限于受托角色与范围，职责外有价值的发现交回主 Agent 并继续不受影响的工作。各自取得本角色 hook，保留本角色交付协议。Reviewer 和 Optimizer 的角色描述列明新委派所需的原始项目根、Change 名及委派编号。Reviewer 描述还指明按需提供补充背景；Optimizer 的新委派只传这三项，接续中断的原委派时另明示恢复。两者各自在执行前通过 CLI 取得对应上下文，将原件写入本次 Exchange，返回位置和简短摘要。生成器分别投影与导入格式相符的 Review 或 OPT 交付 schema；工具专用调用方式不改变字段含义和权限。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          未声明 agentsDir 的工具 SHALL 不生成角色制品，但不阻塞 Project Build 的 Candidate 工作。既有或模板 model 为 inherit 时不作为显式模型字段输出；首次生成未指定 model 时省略。用户同名非受管文件 SHALL 保留，不因名称匹配被清理或覆盖。跨平台定位不得依赖固定斜杠；角色工具可用不构成角色写入授权。

          有明确受管依据的旧版、仅剩受管头或正文截断的角色制品 SHALL 可恢复。Codex 末尾生成字段写入中断而前置设置可解析时，保留完整设置中的自选模型并恢复正文；前置用户设置损坏时普通和强制更新均拒绝猜测或覆盖该文件。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 四种工具格式
            body: Claude/Pi/OpenCode 的三个角色为 Markdown .md；Codex 对应为 TOML .toml，路径均在各自项目工具 agents 目录，Windows/POSIX 定位同一逻辑目标。
          - name: 保留用户模型
            body: 既有 xirang-reviewer Markdown 含用户 model，update 保留它；Codex xirang-reviewer.toml 中 model = "gpt-5" 更新后仍为 gpt-5，其余受管内容刷新。
          - name: inherit 与首次生成
            body: model 为 inherit 的覆盖不保留为显式字段；首次生成模板无 model 时输出不含 model。
          - name: 权限与受管边界
            body: Reviewer 可用环境工具但指导保持只读；用户创建同名且无受管标记的文件，setup/update 保留原样。
          - name: 无内部 Agent 支持
            body: 当前工具没有 agentsDir，不生成角色文件；Build 仍可通过 Candidate 编写、校验、确认与提升完成。
          - name: 角色制品自带公共基础
            body: 四种工具格式生成的 xirang-reviewer 与 xirang-optimizer（含 Codex TOML）都包含公共基础正文且字符串转义正确，不出现加载 xirang-common 或 `../skills/xirang-common/SKILL.md` 的指令；xirang-experimenter 不包含公共基础。
          - name: 四工具独立委派与接续
            body: 在四种工具的新委派入口，Reviewer 与 Optimizer 分别只需原始项目根、demo 和委派编号。Reviewer 可另获与本次审查相关的背景，仍从 Review Context 取得审查对象并独立核实。Optimizer 从 Opt Context 取得授权。主 Agent 请另一位 Optimizer 接续未交付的 OPT 7，说明进展与下一步，接手者沿用 7 核实现场；相同现场不改变普通首次启动的条件。各角色交付形状与相应导入入口一致。
          - name: 职责外发现仍有交接
            body: 三个角色均可为履职追查共享依赖。Reviewer 可提示不影响正确性的结构问题，Optimizer 可报告原实现的缺陷，Experimenter 可说明更优方案的实验证据；三者均交给主 Agent 决定后续，不据此改变获授权的任务。
          - name: 工具允许写入不等于角色获准
            body: 受托者能调用编辑和 Git 工具。Reviewer 可交付本次意见，不能修改任务；只读 Optimizer 交付检查结果而不改实现，受托改进时自行验证并按项目指导分项提交。
          - name: 模型值的八种编码
            body: |-
              Codex TOML 的 `model = 'gpt-5'`、`model = "gpt-\u0035"`、`"model" = "gpt-\U00000035"` 以及下列首行以换行结束的多行基本字符串，刷新后均解码为 `gpt-5`：

              ```toml
              model = """
              gpt-5"""
              ```

              Codex 的 `model = "vendor/model$$$$preview"` 与 Pi 的 `model: "vendor/model$$$$preview"` 均保留四个美元符；Codex 的 `model = "vendor/model\b\u007f"`、Pi 的 `model: "vendor/model\b\u0000"` 分别保留退格与 DEL、退格与 NUL，不变成字面转义串。
          - name: 生成中断与设置损坏
            body: Codex 受管文件前部模型设置完整，末尾生成字段在部分字段名、起始引号、部分 CRLF 正文或部分结束符处截断，更新恢复正文且保留已有模型，原本没有自选模型时不凭截断内容补出设置。若用户模型的引号本身未闭合，两种更新均失败，文件原样保留。
  element:optimization:
    declaration:
      identity: optimization
      kind: element
      parent: quality
      title: Optimization
      definition: Optimization 是 Quality 中可选的实现改进活动。在保持目标语义和项目行为的前提下，独立发现有实际收益的机会，按委派只读评估或实施、验证并交付改进。是否继续投入及是否复审由主 Agent 判断，纠正已有行为偏差属于实施工作。
    sections:
      - name: 读取完整优化依据
        body: 整体 Review 的发现处理后，主 Agent 可委派 OPT。委派前，主 Agent SHALL 确认发现已按性质和实际影响处置、必要的独立复审已完成，且复用的 Review 证据仍适用于当前实现。复审范围由实际影响决定；单有修正提交不机械要求新的 full-change Review。Optimizer SHALL 从实施检出的代码、Change Plan 和目标语义独立判断，结合项目证据与相关的既有 OPT 交付评估当前实现，不读取 Review 评价或原始 `.quality.json`。该混合正式记录可能出现在 `changed-files` 中；Optimizer 只从 Opt Context 的 `related` 读取既有优化交付。首次覆盖整个 Change，后续可缩小范围。每次以当前实际状态为准，既往结论须核实是否仍适用。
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
        body: Optimizer SHALL 按具体代码证据、行为保持依据、实际收益、成本风险与可执行的验证方法选择改进。保持约定改进成果、实施约束、适用模型语义和行为，遵守用户的范围、预算、收益及停止条件。无法证明收益时暂缓，没有新证据或实质进展的重复尝试应停止并说明处理结果。
        acceptanceCases: []
      - name: 语义变化形成新 Change
        body: 改变目标语义的改进建议 SHALL 交回主 Agent，采纳时形成新的 Change。当前实现已经偏离本次意图或目标承诺时，按本次 Change 的发现处理。
        acceptanceCases: []
      - name: 无需继续优化时完成
        body: 主 Agent SHALL 导入每次实际交付，按结果、风险与预期价值决定继续或结束。确未执行时记录简短理由。只读或没有保留改动的工作仍有实际交付。优化结束时，主 Agent 对累计保留改动判断验证及独立复审需要。核对原独立评价的适用性。默认改变多个入口或持久数据依赖的机制、风险重大或行为保持仍有明显不确定性时独立复审；影响明确、风险低且验证充分时可依靠已有证据。
        acceptanceCases: []
      - name: 委托内执行与局部验证
        body: 默认一次委派由 Optimizer 自主发现、评估、选择、实施和验证改进，按独立改进分别提交后在 Exchange 统一交付。实施前 SHALL 建立当前行为的可信证据，实施后验证实际结果及受影响的调用方和组合行为。只读委派评估机会并给出建议，保持实施检出不变。
        acceptanceCases: []
      - name: 按证据处理问题
        body: 优化引入的问题 SHALL 依据 Git 和实际故障局部修正或撤销，验证恢复结果，保留其他可靠工作。优化前已存在的缺陷由 Optimizer 提供证据，主 Agent 按普通发现处理。中断时依据原委派、Git 和实际工作区恢复，不能把已提交但未交付的工作当作完整结果。归属或恢复不可靠时暂停受影响的工作，交主 Agent 处理；仍无法确定时由用户裁决。
        acceptanceCases: []
      - name: 按实际影响确定文件范围
        body: |-
          Opt SHALL 以当前 Change 目标和证据化影响为界，按需追踪调用、依赖及其他调用方，允许必要的实现/测试文件新增、删除或移动，不固定为原文件列表或一层依赖。

          - **公共辅助函数**：优化当前 Change 新增的查询逻辑需要调整其调用的公共辅助函数，可以纳入，但必须检查其他调用方；顺便重构另一套无关查询系统超出本次委托。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 下列场景 SHALL 核对优化对目标行为的影响及其职责边界。
        acceptanceCases:
          - name: 一次委派覆盖完整改进
            body: G1 的解析和 G2 的查询均可简化。首次委派未指定候选，Optimizer 自行取得两处现有行为的证据，验证改进与组合效果，分别提交两项独立改进，一次交付。主 Agent 可只针对 G2 继续委派。
          - name: 行为变化与现有缺陷
            body: 去除重复输入能降低开销，但目标要求保留重复项。Optimizer 保持原有输入语义，把改变这一约定的建议交回主 Agent。另一入口在优化前已经丢失重复项，须作为当前缺陷交回处理，不能以放弃优化结案。
  element:optimizer:
    declaration:
      identity: optimizer
      kind: element
      parent: internal-agents
      title: Optimizer
      definition: Optimizer 是在与主 Agent 隔离的上下文中独立评估和执行行为保持改进的 Internal Agent。它对授权范围内的取证、选择、修改、验证、提交和交付负责，只读委派限于检查和建议。它不承担独立 Review、目标裁决、质量历史写入或 Change 收束。
    sections:
      - name: 独立取得 Optimization 依据
        body: Optimizer SHALL 从主 Agent 指定的原始项目根、Change 名和编号取得 Opt Context，进入它指明的实施检出。独立读取 Change Plan，按 `model/expected.md` 取得目标语义，核对实际代码、项目证据与相关优化交付，不读取 Review 评价，不把其他 Agent 的判断当作事实。委派无效或范围有歧义时，报告主 Agent，保持实现不变。
        acceptanceCases: []
      - name: 交付结构化 Optimization 结论
        body: Optimizer SHALL 在本次 Exchange 交付完整结果，只向主 Agent 返回文件位置与简短摘要。受托改进时对实际保留内容、收益、行为保持依据、分项提交、验证结果及遗留事项负责；只读时说明值得考虑的机会和依据。两者都给出后续建议，由主 Agent 决定投入、验证和独立复审。
        acceptanceCases: []
      - name: 在委托范围内修改并测试
        body: Optimizer SHALL 在授权内自主调查、选择并完成有证据支持且保持改进成果、实施约束、目标语义和行为的改进。可追踪实现和测试的实际依赖，按需新增、删除、移动或修改相关实现和测试。先建立行为证据，改动后运行相关局部测试，按项目提交指导为每项保留的独立改进创建提交。写入还包括本次 Exchange 中的交付与自己的工作资料。只读时只允许写入这些本地资料。
        acceptanceCases: []
      - name: 保存进展并可靠恢复
        body: 接续中断工作时，Optimizer SHALL 依据主 Agent 的明确恢复指示，按原编号和授权核对 Git、工作区与已有证据，保留可信进展，重新核实未完成或证据失效的工作。任何执行者都须保护与本次优化无关的工作和历史。归属或恢复不确定时暂停相关工作并报告具体证据。
        acceptanceCases: []
      - name: 负责问题分流与取舍
        body: Optimizer SHALL 处理自己引入的问题，局部修复或撤销并验证。优化前的缺陷、契约冲突和范围外有价值的发现附事实、影响和建议交回主 Agent。优化权限不包括改变目标或顺手修复既有缺陷。继续推进不受影响的工作。
        acceptanceCases: []
  element:optimizer-protocol:
    declaration:
      identity: optimizer-protocol
      kind: element
      parent: optimization
      title: Optimizer Protocol
      definition: Optimizer Protocol 是 Optimizer 从接收委派到交付的工作约束。它说明如何定位实际工作、独立取证、选择并验证改进、提交和恢复。它不决定后续投入、受托之外的目标或正式记录的写入。
    sections:
      - name: Optimizer 角色与硬约束
        body: "`xirang-optimizer` SHALL 按 Opt Context 的授权行动。只读检查评估机会与验证方法；改进委派在授权范围内自主选择、实施和验证。可用工具只供履行相应职责，改进时仅修改项目实现与测试、创建相应提交。交付与工作资料写在本次 Exchange。主 Agent 掌握范围、继续投入和独立 Review 安排。角色模板不声明默认 model，保留用户工具配置的 model。"
        acceptanceCases: []
      - name: Optimizer 输入合约
        body: |-
          角色描述 SHALL 指明新委派只需原始项目根、Change 名和 `assignmentId`。以 `xirang workspace opt-check "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` 取得 Opt Context，在指定检出工作。只有主 Agent 明示恢复中断的原委派时附加 `--resume`。复核失败、角色或授权不明、范围有歧义时报告主 Agent，保持实现不变。未指定范围表示整个 Change。

          读取 Change Plan 和相关的既有 OPT 交付，且仅从 Opt Context 的 `related` 读取优化历史。不读取 Review 评价或原始 `.quality.json`；该文件混合 Review 与 OPT 正式历史，且可能出现在 `changed-files` 路径中。`xirang expected` 按需提供目标语义。以当前实现核实既往优化发现和已放弃尝试是否仍然适用。
        acceptanceCases: []
      - name: 优化原则与禁止项
        body: |-
          Optimizer SHALL 只选择有具体代码证据、实际收益、相称成本与风险、可验证且保持预期改进、约定约束、目标语义和行为的改进。优先消除不必要的复杂度，再改进确有必要的工作。按适用行为保持输入输出、顺序、重复项、键唯一性、副作用及次数、错误与时机、精度和兼容性。

          评估 Change 各部分的内聚与耦合。对跨部分重复实现或零散修改同一处代码的情况，核实是否需要共享机制。需要的依赖保持显式、最小，不强行拆开相互依赖的部分。
        acceptanceCases: []
      - name: 跨工具 skill 路径兼容
        body: |-
          Optimizer subagent artifact SHALL 经现有 per-tool renderer 和路径 API 生成，在 macOS、Linux、Windows 上使用一致角色权限。报告引用与 CLI 关联采用项目相对 POSIX 逻辑路径，实际文件访问用平台 path API。

          - **Windows 路径**：反斜杠输入经规范化后与同一文件证据关联一致，不要求 Opt 手工生成哈希。
        acceptanceCases: []
      - name: 依据影响追踪执行范围
        body: Optimizer SHALL 按授权范围、Change 目标与实际影响追踪调用方和依赖，必要时可跨越原文件清单和直接依赖，检查共享逻辑的其他调用方。实施改进可新增、删除或移动必要的实现与测试文件。受托范围外的发现附事实、影响和建议交回主 Agent。
        acceptanceCases: []
      - name: 保留失败依据并停止无进展尝试
        body: Optimizer SHALL 结合现有实现、既往尝试和新依据判断是否继续。无新证据或实质进展的重复尝试停止并保留处理依据。已有缺陷交主 Agent 处理；影响当前工作正确性或授权的疑问暂停相应工作，继续其余可独立推进的改进。
        acceptanceCases: []
      - name: 执行并交付实际结果
        body: |-
          经验证的独立改进 SHALL 按 `xirang config project --read git.commitGuide` 的项目指导分别在原委派起点之上提交。相互依赖的修改可作为一项改进。未设置或无法读取指导时沿用常规简洁说明。保留已有历史和无关工作。

          将本次委派结果按角色制品中的交付 schema 一次写至 Opt Context 指定的位置。向主 Agent 返回位置与实际结果的简短摘要，突出影响后续判断的发现、涉及的改进和建议。
        acceptanceCases: []
      - name: 按必要边界保存并恢复
        body: 恢复时 SHALL 核对原优化起点以来的提交、磁盘差异和验证证据，区分已验证的成果、未竟尝试及与本次无关的工作。对优化引入的问题，能可靠处理时仅修正或撤销相关改动，再验证恢复效果和组合影响。无法辨明归属或可靠恢复时停止相关操作，提供实际证据给主 Agent。
        acceptanceCases: []
      - name: 先建立行为证据再修改实现
        body: |-
          Optimizer SHALL 先核查已有行为证据及其所属测试，缺少覆盖时在修改实现前取得能揭示行为变化的可信依据。证据应在原行为上成立，持久测试按回归保护价值决定，必要时采用一次性检查。多项小改进可以共享证据。

          实施后按项目通常方式运行相关局部测试，按共享 Guarantee check 核实受影响的改进成果和适用约束，工作流从实际入口核实代表性结果，按风险核实共享调用方、重要回归和组合行为。报告真实命令、结果和扩大验证的建议。风险低也须验证所改行为。
        acceptanceCases: []
      - name: Optimizer scope 从改动路径导航
        body: Optimizer SHALL 从 `xirang workspace changed-files "<change>"` 给出的实施基线到 HEAD 的已提交路径与未提交路径的并集开始导航，读取实现文件内容并按需要追踪调用和依赖。若路径列表含 Change 的 `.quality.json`，跳过该文件并使用 Context `related` 中的 OPT 交付；路径查询失败时停止并报告。不能依据分支名推定范围，或以局部差异代替最终文件内容。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下情况 SHALL 核对判断所依据的证据、授权和实际操作。
        acceptanceCases:
          - name: 委派与范围
            body: 主 Agent 只提供原始根、Change 名和编号。Opt Context 的实施检出与原始根不同、没有限定范围。Optimizer 在实施检出按整个 Change 判断。若编号指向 Review、缺少基线或无法得到改动路径，报告具体缺口，不以当前分支名猜测范围。
          - name: 共享查询逻辑
            body: 本次查询调用的公共辅助函数还服务于其他入口。发现需要调整该函数时，查看最终文件及其他调用方，验证共同结果；另一套无关查询系统只反馈，不一并重写。后续委派只授权 G2 时，不把 G1 的独立改进带入提交。
          - name: 静态收益和运行条件
            body: 无顺序语义的成员查询反复线性扫描，已核实键及重复项语义，可采用查找结构，并验证复杂度收益与实际行为。另一个缓存建议的收益依赖未知负载和命中率，缺少适用证据时不能声称有收益。
          - name: 先取得行为依据
            body: 已有测试仅覆盖普通输入，待优化的分支还涉及重复项和错误时机。修改前核实原实现对这两种情况的实际结果，修改后对照验证并报告局部测试结果。只在改后观察或把未运行的测试写成成功均不满足要求。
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
          Propose SHALL 从确认意图核对实际 Change Plan 和 Expected Semantic Model，检查遗漏、矛盾与无意增加的约束。新建与复杂修订对照完整最新 Decision Records、确认的 Design Summary 和后续裁决检查整个 Change；普通修订按实际影响复核。核对相关层级及未改动的承诺原文，不能以文件间相符代替忠实性。

          检查方案能否实现每项改进、验证能否揭露单项或组合失败，以及是否遗漏工作，包括声明 `## Goals: none` 时。按 [任务依据](element:tasks-document) 核对未跳过目标实际交付的引用与验证方向，单独复核跳过决定及剩余证据。识别需落实的 Section 或被移除宿主的覆盖缺口；实质遗漏补齐并复核，纯模型调整引起的警告在审阅中列名说明理由。历史引用只供追溯。

          能按来源确定的错误直接修订，实质取舍呈现影响并逐项请用户裁决。校验错误或计划检查失败阻塞就绪；无误继续，无须逐件批准。Apply 核实就绪，不重复形成过程。
        acceptanceCases: []
      - name: 完整机制自查
        body: |-
          Propose SHALL 用适用的边界或竞争事件序列检验完整机制、不变量、时序、异常行为及验收结果，具体推演初始状态、事件顺序与预期结果，并检查实现方案能否落实这些结果；只列出场景名称不构成机制检查。发现问题时 SHALL 区分表达或推导错误与缺失决策。前者依据已确认设计修正，后者先向用户询问；结构合法与引用有效不能证明机制正确。

          SHALL 对支撑实施方案达成验收结果的关键假设应用方案评估要求：复用仍适用的证据，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，独立判断方案是否可行及能否在约束下达成预期结果，并向用户表达判断和关键理由。用户确认不自动成为可行性证据；方案失败本身不证明意图理解错误或目标不可实现。先定位事实判断、方案或意图理解中的问题，不能因自身方案失败就要求用户重述已清楚的意图。

          - **已采纳路线遇到反证**：来源已确认路线，但项目证据否定关键假设时，指出实际问题并按缺口处理规则修订或返回 Explore，不据确认宣称可行。
          - **推演中的方案失败**：先复核方案及假设；只有证据暴露意图歧义或约束冲突时才请求对应裁决，不能把一个方案不成立等同目标不可能实现。
        acceptanceCases: []
      - name: 收尾确定性校验门禁
        body: |-
          Post-propose Validation SHALL 在计划一致性复核与用户裁决后的最终制品上执行确定性校验作为收尾门禁：普通修订运行 `xirang validate --change "<name>"`，联合校验整个目标、绑定记录的已确认结构和任务。新建及复杂修订运行 `xirang validate --change "<name>" --preview` 并审阅生效差异；报错阻塞 Apply 就绪声明，最多修复一轮、复检一次，警告本身不阻塞。普通修订和完整收尾均 SHALL 对照当前目标语义、项目证据与用户决定判断每条警告；妨碍兑现承诺的问题须在交接前解决，说明新增或变化的决策影响。格式修复 SHALL 仅重述已有承诺，不得为了满足校验器而新增限制或行为；修复后 SHALL 重新核对受影响的语义结论。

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
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、处置与结果判定。
        acceptanceCases:
          - name: 跳过与真实遗漏并存
            body: G1 取消导出，保留历史引用；S2 仍需实现且仅 G1 引用。按取消范围修订目标，为 S2 补齐实际负责的目标及引用，不能以跳过代替交付。若另有无需实施的 S3，审阅时列名说明理由。
          - name: 只跳过部分验证
            body: 用户只跳过一项验证，原业务承诺仍然有效。核对剩余依据，不能把跳过当成取消业务要求；对是否仍须交付存在实质歧义时请用户裁决。
          - name: 遗漏与矛盾
            body: 重试上限已从 3 次裁决为 2 次，记录和 Delta 均为 2 次，提案仍要求 3 次，修订提案；若只在历史背景中准确提及 3 次则无冲突。即使 Goals 声明为 none，仍需独立落实的验证目标被漏掉也阻塞就绪。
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

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          公共、阶段与内部角色工作面 SHALL 按 hook 表交付各点的附加指导：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，各阶段与内部角色只取得自身点的内容，与共同 context 分离。没有内容时采用内置指导，内部角色不继承阶段内容；hook 内容不自动形成模型内容，已确认设计正常交接。配置说明、查询、校验、生成面与 `.xirang/hooks.md` 使用同一张 hook 表。

          项目和工具配置命令 SHALL 在默认模式交付必要结果与可行动的诊断，在 JSON 模式一次交付且不交互。必要的工具选择、迁移或重置确认未满足时不得代选或实施待确认操作。项目配置错误及对应警告直接引导 Agent 询问用户尚未决定的处理方式。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          配置缺失/损坏时 SHALL 由用户或委托 Agent 处理，查询/check/update 不恢复。不兼容内容原样保留并明确诊断。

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
          - name: 内容保护
            body: 已有配置含自定义方法、注释和排版，刷新工具工作面不改原文件，不能解析时同样保留。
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
          息壤 SHALL 让用户表达项目行为、架构意图、所有权、边界与语义协作，构成 Agent 可在不发明重大决策的前提下编译的模型。Agent 结合适用项目要求完整表达用户意图，合理补全其成立所需的细节，使承诺的范围与强度有据可依。超出这些依据的能力作为建议交用户决定。

          - **Agent 编译一个 Change**
            - Agent 探索、提议、实现、验证、同步或归档一个 Change
            - 它 SHALL 将模型分区与 Element Contracts 视为同一个 Xirang Semantic Model 的组成来源
            - SHALL 只把实现代码用作当前证据
        acceptanceCases: []
      - name: 保持稳定成功标准
        body: |-
          息壤 SHALL 提供确定的 CLI 入口与生成的 Agent 工作流。通常由 Agent 形成 Change、落实目标并依据可复现证据和独立评价判断实施结果。每项改进都须达成，共同解决约定的问题；落实结果须符合本次约定及项目的长期承诺。通过 Apply 完成实施时，除非用户明确要求跳过，须取得对完整 Change 的独立评价；主 Agent 负责解决已证实的偏差，确认必要验证成立。

          用户掌握收束授权。用户知悉未完成工作与审查情况后也可选择直接交付。交付以一次归档校验并应用 Semantic Delta、封存 Change；放弃只封存，不应用 Delta。归档结果不证明实施或审查完成。CLI 的旧版本用法不保证在新版本中继续可用，允许用户与 Agent 协作完成升级适配。

          - **Change 达到稳态**
            - 一个 Change 完成
            - 项目持续承诺的外部可观察行为 SHALL 由 Element-owned Contracts 表达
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
      - name: CLI 与运行时 Agent 的分工
        body: |-
          息壤 SHALL 在设计和实现 CLI 能力时，先判断运行时 Agent 能否利用已有信息与工具完成任务，再根据可核实的可靠性或效率收益判断程序化实现是否值得维护。CLI 提供可复现的事实、权威信息的获取途径和必要操作，负责适用的身份、权限、有效性、并发与原子写入保障。运行时 Agent 在授权范围内取得上下文、判断意图、选择方法并验证结果。原意或历史依据无法可靠确定时，保留原件并请用户裁决。

          验证 SHALL 区分程序保证与协作结果。实现须符合 [Change Plan](element:change-plan) 中对本次演进有约束力的要求及目标模型的全部适用规范。程序保证按其适用条件和要求核实，工作流从实际入口查到要求的结果；仅凭最终结果不能判定过程约束是否满足。验证投入与产品承诺分别确定。交给 Agent 的判断以实际任务中能否取得所需信息、保留原意、完成任务或在依据不足时停下询问为准。评估效率时须计入工具调用、交互和返工。
        acceptanceCases: []
  element:propose:
    declaration:
      identity: propose
      kind: element
      parent: intent-first-path
      title: Propose
      definition: Propose 是 Intent-first Path 中形成和修订 Change 的阶段。它依据确认意图、有效 Summary 和适用 Record 组织 Semantic Delta 与 Change Plan，处理直接裁决及 Apply 交来的裁决，判断修订影响并核对目标语义、计划和任务的一致性。它交付可实施的 Change，不实施项目、更新正式模型或关闭 Change。
    sections:
      - name: 查缺补漏与决策确认
        body: |-
          Propose SHALL 在确定 Change 影响范围时，将受影响的 Semantic Model 与当前实现分别对照用户当前意图。两者均是判断依据，不能代替意图。即使字面上没有冲突，只要有依据认为既有规则、约束或设计决定可能妨碍目标，也须查明其原本解决的问题、理由今天是否成立，以及沿用或调整对当前结果的影响。已确认意图决定的关联修订随 Change 编入 Delta、同步计划并说明；仍需在沿用原承诺与采用当前方向之间作实质选择时，说明依据、后果与建议，请用户裁决。不扩大到无关历史问题。

          推荐方案或认定方案就绪前，复用仍适用的决定和证据，主动补足所缺依据，独立判断可靠性、适用性、可行性与能否达成目标，向用户说明判断和关键理由。不限定证据来源。用户确认不证明可行，方案失败不直接证明意图理解有误或目标不可达。

          Propose SHALL 在已确认范围和方案内组织模型与验收案例，补全合理细节，保留仍准确的用户措辞。呈现草稿前和局部修订后，对照已确认设计与适用项目要求，逐一核对受影响分支的条件、动作、时序和结果，包括默认处理、错误处理与限制。表达或推理错误直接修正；每项用户决定只在其确认范围内生效。披露推导依据，不把推导标为用户确认。

          实质性选择按 common 的 Decisions 处理。选项及后果明确时直接请用户裁决。需探索方案、可行性或影响时，返回 Explore 解决后继续。用户要求直接成文、不追问或越过就绪建议，不提供缺失的决定；无法取得确认时报告阻碍，不写入依赖未决选择的内容。
        acceptanceCases: []
      - name: 编写完整 Semantic Delta
        body: |-
          Propose SHALL 以 Semantic Delta 完整表达本次持久模型变化，没有模型变化时声明空差量。

          - **目标设计已明确**

            - Agent 编译目标状态
            - Delta 完整表达新增、修改或移除的语义

          首个 Change 的语义基准为空时，Propose SHALL 以空基准编译全部目标单元，建模时包含项目选定的 Kind、唯一根以及目标所需的其他单元。修改或移除已有 Section 时核对其 Formal 原文；新增 Element 或 Section 的目标来自已确认设计，不要求从 Formal 读到尚不存在的对象。只读审阅不写入正式模型；不得用空基准替代损坏的已有模型。
        acceptanceCases: []
      - name: 编写完整 Change Plan
        body: Propose SHALL 以 [Change Plan](element:change-plan) 完整表达本次意图、价值、改进范围及影响、约定方案及理由、取舍、风险与验证策略，并依据实际工作形成 Tasks。保留用户指定次序及方案所需的技术约束，避免预猜实施细节。修订时保留既有进度、修正、细化与用户处置；若跳过影响成果或必要约束，按用户裁决调和 Change。对已经实现的工作核对其结果，不虚构目标。
        acceptanceCases: []
      - name: 完成 Formation 审查与确认
        body: |-
          Propose SHALL 在新建或复杂修订时默认连续编写完整 Change 后集中交用户审阅，用户明确要求交互推进时才 SHALL 按一项机制及其目标、验证方向分段展示实际草稿，听取反馈并继续；不按制品、Element 数量或写作依赖机械设置审阅轮次。无论模式，遇到影响当前目标的重大缺口 SHALL 先说明选项与理由、等待用户裁决；批量模式不授予猜测决策的权力。普通 Change SHALL NOT 设置用户接受整份 Change 的单独动作；用户审阅与反馈修订 Change，是否开始实现由用户的实施请求与 Apply 入口依据决定。同一 Change 的授权已达 Apply 且允许继续实施时：Propose 形成完整 Change 后呈现 Change 摘要即进入 Apply，不再停下等待集中审阅，用户可随时叫停；该摘要仍按审阅披露规则说明 Propose 自行补充的内容及其依据和制品位置，以及影响用户判断的警告、证据缺口与适用性例外，这些说明不阻塞进入 Apply；影响当前目标、需要用户裁决的缺口仍先停下等待。

          新建或复杂修订 SHALL 对照确认来源检查完整机制、制品一致性和适用边界/竞争序列，不以制品互相一致或 CLI 通过代替语义判断。新确认的决策及允许自主处理的可观察细节 SHALL 贯穿 Delta 与 Plan；推导内容不得写回为用户确认。影响当前目标的未决问题阻塞完成。

          草稿审阅 SHALL 呈现全部结构变化及其理由和语义影响，区分语义保留的组织调整与真正改变或移除承诺；用户确认不替代 Agent 对结构合理性和目标表达完整性的判断。该审阅不以逐 Element、逐层或逐 Section 审批为固定流程。

          Propose SHALL 交付与确认意图一致、可进入实施的 Change。形成就绪不等于落实项目；本阶段不实施项目、不把 Delta 应用于正式模型，也不关闭 Change。
        acceptanceCases: []
      - name: 遵循共享 Contract 语义
        body: Propose SHALL 以完整目标模型联合审视受影响 Elements 的 Declaration、Contract 和关系，覆盖承接或细化原有语义的 Elements。Contract 在宿主层级完整表达保证；按可独立演进的机制或规则体划分 Section，以 Section 为 Contract 的差量单位。具体验收案例写在 `Key Acceptance Cases` 中，与规则共同明确承诺。保留必要的跨层承诺，同层不重复维护同一义务。
        acceptanceCases: []
      - name: 编写完整 Definition 目标态
        body: |-
          Propose SHALL 为每个 ADDED 或 MODIFIED Element Declaration 编写完整目标态 Definition，SHALL NOT 以本次变化摘要、proposal 动机、design 实现方案或 Contract 义务代替 Definition；Contract-only Change SHALL NOT 为润色改写 Definition；过时或不完整的 Definition 按共享模型演进规则处理。

          - **已有确认边界**：复用 Design Summary 或记录中的确认依据，按建模规则完成完整目标 Definition。
          - **局部组织可确定**：有多个合适的表达或组织方案，但没有待用户裁决的实质选择；按本阶段的决策规则自主处理并提交审阅。
          - **存在实质决策缺口**：概念身份、职责边界或结构选择会改变已确认承诺或构成重大权衡；按本阶段决策规则处理，不猜测目标语义。
        acceptanceCases: []
      - name: 验证确认内容到目标语义的覆盖
        body: |-
          Propose SHALL 在审阅前对照用户确认、完整适用记录、计划与目标模型，核实承诺的条件、例外、数值、时序和正反例。新建和复杂修订检查整个 Change，普通修订检查受影响内容及其关联影响。已有语义满足时可确认 no-op。CLI 负责结构一致性，语义判断由 Propose 完成，不生成独立证明。

          影响当前 Change 的 pending 问题须解决，不能忽略后宣布就绪；不影响当前目标时记录理由。excluded 仅保留必要理由，informative 进入 Plan 或来源历史，不强写为 Contract 承诺。输出简明语义判断与未覆盖身份，不以位置存在或 CLI 通过证明语义完整；按适用范围补齐遗漏，缺决策先询问用户。豁免或无 normative 内容时显式声明无条目需覆盖。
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
          Propose SHALL 核对保证跨越不同机制时的实际风险，尤其是用户能否得到连续的结果。草稿审阅时，若失守会改变用户关心的结果，指出保证及对用户的后果。分组起草时包括与其他已知组的交互；新发现或实质变化的风险在下次征求反馈或报告就绪前说明。`design.md` 随方案说明实际风险及应对，不要求逐项列出保证或涉及的机制。

          对多步骤保证 SHALL 推演中断或部分成功时允许的状态、要求的结果及须拒绝的状态。按适用范围分别落实到本次方案或长期承诺。可独立验证的部分仍作为同一 Change 的目标，不因涉及多个机制、目标数量或保证数量而建议拆为多个 Change。
        acceptanceCases: []
      - name: 写明保证的适用边界
        body: Propose SHALL 按共享语义写作规则检查承诺的实际含义。不同的入口、输入来源、环境或其他条件会使合理读法产生实质不同的义务时，写清有依据的适用边界。持续约束由目标 Contract 表达，仅限本次的要求及方案取舍由计划表达。意图不明或需要改变已确认承诺时，先解决决策缺口。验收依据可区分的决策情形，不要求穷举自然语言措辞或格式组合。
        acceptanceCases: []
      - name: 按影响修订已有 Change
        body: |-
          Propose SHALL 统一处理用户直接要求和 Apply 转交的修订。根据语义复杂度、不确定性和对既有承诺的实际影响决定检查深度。Element、Section 与文件数量均不能决定复杂度，不另设评分。修订设计须已获用户批准，已明确的同一裁决不重复询问。

          目标明确、后果可直接确定时，直接修订相关制品，按已确认意图检查受影响承诺、验收结果、设计决定、目标和验证方向。检查以实际关联为界，无需整单重审。复杂修订执行完整的适用 Propose 流程。发现更广影响或未解依赖时扩大复核，必要时转入完整流程。每次修订均对当前 Change 做确定性校验。只有整个 Change 已就绪才可交回实施。

          对确认决定和合理补充，Propose SHALL 分别判断：目标、方案、工作或验证策略受影响则修订 Plan；目标模型不足以准确表达长期要求才修订 Delta。普通修订复核编辑及由此可能不准确或不完整的其他内容。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Propose SHALL 对照当前意图、既有承诺和实际影响判断是否就绪，说明风险并按授权交接。
        acceptanceCases:
          - name: 多个 Element 的普通修改
            body: 用户已确认两个 Element 的同一超时时间由 30 秒改成 60 秒，确认无其他依赖。直接同步关联目标、验收与计划并校验，无需重审无关内容。
          - name: 一个 Section 内的大量新增内容
            body: 同一 Section 中加入并发状态、先后顺序和失败处理。即使只改一个 Section 也走完整的适用流程，检查边界及竞争序列。
          - name: 裁决已经满足
            body: 用户裁决与现有 Contract 和计划一致，但需要保留该裁决。Propose 更新 Record，核实已有承诺后交回，不制造语义差量。
          - name: 已有设计与直接提议
            body: 有已确认的 Summary 时复用有效决定。用户仅说“加一个缓存”且无有效 Summary 时，先查明要解决的问题以及缓存是否为明确约束，不据此直接确定目标。
          - name: 约束没有字面冲突
            body: 用户只要求提高审查效率，未点名“逐项验证全部保证”。项目证据表明这项约束可能造成重复审查。Propose 查明它曾用来防止漏掉其他入口，对照如今的遗漏风险和返工代价。用户尚未决定是否保留原承诺时，先说明各选项和建议，请用户选择；已确认按各项改进的实际结果与风险取证时，直接修订受影响的旧约束并说明。
          - name: 整理表达与取消职责
            body: 用户说明“细枝末节的内容点的话，我觉得可以放权”。局部组织有多种合规方案且无实质权衡，Propose 自行选择并附依据呈现。删除一个 Element 会取消已确认承诺时，先取得用户决定。
          - name: 交互与已授权实施
            body: 默认在决定齐备后集中呈现完整草稿。用户要求分组时，呈现该组实际机制、目标和验证方向，听取反馈再继续。用户在 Explore 时说“实施”并同意经过 Propose 与 Apply，或审阅后说“开始实现”，整个 Change 就绪后披露补充、依据、位置及警告，继续 Apply，不索要整单接受；仍有扩大范围的缺口时先请用户裁决。
          - name: 形成结束
            body: 完整意图先行 Change 已通过校验，Delta 与三份 Plan 文档分工明确。仅授权 Propose 时，报告就绪，项目实现和正式模型仍未按该 Change 修改，Change 保持活动。
          - name: 漏归档会导致记录不可找回
            body: 两份绑定记录应随 Change 封存，若只提交一份就清理工作树，用户将无法从归档找回另一份。Propose 在审阅时直接说明这项后果，在设计风险中说明记录移动与 Git 交付的风险及应对。
          - name: 中间状态写入 Contract
            body: Build 复制了记录快照，确认前活动来源发生变化。Contract 写明快照可以留在 Candidate，但不能继续按原审阅版本提升。
          - name: 环境相关的保证
            body: 独立检出可复现自查依据，结果取决于 Git 配置与文件名编码。写明覆盖实际读取的已跟踪文件、未跟踪文件与目录内容；仓库本地 Git 配置覆盖与非 UTF-8 文件名是否排除仍需用户选择时，先取得决定。
          - name: 超出依据的保障作为建议
            body: 已确认的脱敏设计及适用项目要求均未涵盖刻意取与响应头相同值的 Cookie。认为值得扩大识别范围时，先请用户决定，不直接扩大 Contract。
          - name: 损坏输入不推断
            body: 已确认 update 不改写无法解析的配置，check 对无法解析的配置只报告 `CONFIG_UNREADABLE`，对可解析配置报告不可读的引用。成文和局部修订后都保留这一区别，不要求从损坏输入中推断旧引用。
      - name: 建立形成依据
        body: Propose SHALL 承接 Explore 形成的已确认 Design Summary，忠实编译已确认的决定。存在 Decision Record时核对 Summary 所依赖的版本，变化影响原结论或仍有冲突时先调和并重新确认。缺少有效 Summary 时，依据项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案及验证方式的理解，不把给定路线当成完整意图。复用已明确的内容，解决会影响目标的 Definition、Contract、结构与其他实质缺口。
        acceptanceCases: []
      - name: 使用决策依据
        body: |-
          Propose SHALL 在入口读取[Decision Recording](element:design-record) 的共享指导，通过 `xirang record list` 主动发现相关 Change-context 记录，不以 Summary 是否提及为前提。适用记录为已绑定到目标 Change 的记录及适用的未绑定 Change-context 记录；绑定到其他 Change 的记录不适用。目标 Change 确定后 SHALL 经 `xirang record bind <filename> --change "<name>"` 绑定所选的未绑定记录，绑定后记录保持活动。首次接手时完整读取当前记录，核对上下文与适用 Summary。编写相关部分确需核对时 MAY 使用 `record show <filename> --entry ...` 选择条目，不要求每段或每次局部更新前重读全文。

          Propose 与 Explore 共用记录。MAY 自主写入和维护 pending 问题、假设、建议；accepted、excluded 及既有确认的实质修改 SHALL 获用户允许，再经 CLI 局部更新，不将自行推导写成用户确认。有效上下文未发生变化时 SHALL 复用完整最新的记录内容；局部更新以 CLI 返回的本次差异及已知条目为依据。无法确定当前记录状态时重新加载后调和，不猜测或覆盖。

          SHALL 按需使用 `record status` 和 `record validate` 核对基准或格式。发生上下文压缩、会话切换、相关 Semantic Model drift 或无法确定当前记录状态时，重新建立完整依据。只编译已采纳且适用的规范内容，保留条件、数值、时序、例外与具体例子；结构部分编成匹配 Delta 或确认 no-op，不按实现关系重新派生。记录不是完整 Semantic Delta；一次性约束落实到计划，持续要求对照完整目标模型，说明材料按性质进入 Plan 或 provenance。

          无记录时 SHALL 核对用户明确豁免或本次无 normative 内容声明；未声明不得当作隐式豁免或确认内容已落实，先取得记录决策，不建立空记录。记录维护本身不要求返回 Explore；需要重新实验或方向重探时返回 Explore。

          Propose SHALL 记录自身及 Apply 直接取得的设计裁决，按共享协议维护并绑定首份或后续适用 Record。复用 Explore 已记录的内容。起草和审阅中出现的新来源也适用，修改相应制品前先完成绑定。若裁决仅确认已有语义，可以只更新 Record。无记录时不为凑齐流程创建空记录。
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
          系统 SHALL 提供 propose workflow，在不实施代码的前提下创建或更新 change，并生成 `proposal.md`、`design.md`、完整的 Semantic Delta 和 `tasks.md`。Workflow SHALL 在 semantic readiness 通过或用户明确 override 后才创建新 change，并 SHALL 将 graph 与 contract impacts 解释为同一 Semantic Model 的 module scopes。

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
            - SHALL 原地更新，保留已有工作与处置，按实际需要调和
            - SHALL 合并现有 artifacts、当前输入、Design Summary、formal model 与 implementation evidence 判断 readiness

          - **Workflow stage 边界**

            - 生成 propose skill
            - 声明 PROPOSE 只写目标 Change 制品，禁止修改 implementation 或正式模型
            - 允许通过 CLI 维护共享决策记录，pending 可主动维护，accepted、excluded 及确认内容的实质修改须用户允许；允许将适用记录绑定到所选 Change。除此之外不得任意写入 Change 目录外文件，不将记录权限视为正式实现权限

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
            - change directory 与完整计划 SHALL 完整创建
        acceptanceCases: []
      - name: Propose smart routing
        body: |-
          Propose SHALL 优先复用 conversation 中已确认的 `Design Summary`，忠实文档化已确认设计。它 MAY 依据已确认意图和建模规则完成局部模型组织，并在既定范围内自主处理细枝末节、组织案例和目标及修正表达或推导错误，不得自主大量扩写实质设计；新发现的待决事项 SHALL 按共享决策分级处理，属于用户裁决的重大决策点先说明选项与推荐，再一次一问等待用户确认。读法和后果明确时就地请用户裁决。若需要设计探索，发起处读取 `.xirang/references/explore/return.md`，问题解决后恢复 Propose。披露不能代替确认。没有有效 Summary 时 SHALL 通过项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案和验证方式的理解，不把用户给出的路线视为完整意图；解决影响目标且需要用户裁决的缺口及未决 Source decisions 后判断 semantic readiness，不得使用输入长度或技术关键词评分。Readiness 与 override 结果 SHALL 只存在于对话状态，不得写入 artifacts。

          Propose SHALL 复用已确认决定及仍适用的证据，在推荐方案或认定方案就绪前，独立判断方案是否可行、能否在约束下达成预期结果。SHALL 主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，并向用户表达自己的判断和关键理由。

          在 Documentation and gap handling 的证据判断之后、决定影响面与编写目标前，Propose SHALL 对照当前意图检查受影响的旧语义和实现。对可能妨碍目标的既有约束，即使没有字面冲突也调查引入目的、现有必要性及保留或调整的后果。依 common 的 Decisions 分流，直接修订确认依据已决定的偏差并披露；原承诺与当前方向之间尚有实质选择时交用户裁决。

          - **复用 Design Summary**
            - conversation 包含已确认的 Design Summary
            - Propose 说明正在复用，按决定的适用范围形成完整 Change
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
          Propose Workflow SHALL 仅在形成或重组 hierarchy 时读取 normalized decomposition 指向的完整方法，并在框架约束内组织结构；已经确认的记录或 Summary 结构决定 SHALL 复用，不静默重做。局部组织与实质选择的处理 SHALL 使用本阶段的统一决策规则，不因记录部分确认或答案不唯一自动暂停。

          - **记录只确认部分结构**：保留已确认字段，对其余部分依据当前模型、意图和配置方法继续组织；需要改变确认决定或作出实质选择时，先请求用户裁决。
          - **Contract-only**：没有 hierarchy 形成或重组需求时，不加载分解方法，不因存在默认方法制造结构变化。
          - **指导不可读**：停止相关结构形成，不替换为另一个方法或从实现目录猜测目标。
          - **方法存在语义疑点**：按本阶段决策规则取证和判断；需要用户裁决时等待，不能以方法内的笼统逐层确认要求替代该判断。
        acceptanceCases: []
      - name: Propose 使用制品定义先行写作
        body: |-
          每个 artifact 写入前，workflow SHALL 读取 resolved definition，按 content boundaries 路由语义，再执行 artifact instruction 与 template。Delta Contracts SHALL 只包含 target-state 的 Sections 与 Acceptance Cases；Acceptance Case SHALL 描述特定条件下的可观察行为，SHALL NOT 规定实现结构、文档排版、说明性措辞、标题顺序或测试拆分，除非该精确表示本身就是可观察契约；完成 artifacts 后 SHALL 使用统一 change compiler 审阅 effective changes。

          - **Acceptance Case operations 通过 diff 审阅**

            - Agent 已完成 delta Contracts、design、结构目标与 combined validation
            - SHALL 通过 validate --change <name> --preview 显式请求并审阅 concise preview
            - 非预期 operation SHALL 阻塞 ready-for-apply 并要求修正 source

          - **Sections 按影响分析生成**

            - propose 创建 change-local Contracts
            - SHALL 结合已确认意图与完整方案确定实际需要修改的 Element identities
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

          已有 Change 从 Flow 入口读取 `.xirang/references/propose/revision.md`。目标及后果明确时直接修订，并复核受影响的 Contract、验收、决定、目标与验证方向。普通修订执行 `xirang validate --change "<name>"`。发现关联影响或未解依赖时扩大复核。复杂修订走完整适用流程，不按文件、Element 或 Section 数量分流。

          起草指导 SHALL 在征求反馈前检查跨机制风险。审阅中指出保证失守对用户的实际后果，包括已知各组的交互；新发现或实质变化的风险在后续反馈或就绪前提出。设计保留改进与组合验证、实际风险及其应对。中断和部分成功的处置按要求的适用范围表达。
        acceptanceCases: []
      - name: 影响分析与目标编译
        body: |-
          Propose SHALL 随提案和设计分析完整意图，在形成差量前对照方案复核。从各层应承担的持续要求出发，读相关声明、契约与协作关系，包括父级自身承诺；检查现有结构是否足以表达职责，区分受到影响和自身须改的对象。按 [决策记录机制](element:design-record) 编译已确认结构及具体场景。

          按 [制品依赖](element:artifact-graph) 写出提案和设计，再统一形成结构与 Contract 的差量。执行 `xirang arch validate --change "<name>"` 并修正全部错误后，根据提案、设计与目标承诺编写 [Tasks](element:tasks-document)，逐份对照 Plan 的定义与模板核实。验证方案包括一次性核实与退役旧测试的理由；相应实施目标保留验证方向。

          新建和修订期间，已有上下文不足以确定实际目标时 SHALL 通过 `model/expected.md` 按需读取。无需等待任务文件即可理解已形成的目标模型。
        acceptanceCases: []
  element:quality:
    declaration:
      identity: quality
      kind: element
      parent: change-implementation
      title: Quality
      definition: Quality 是 Change Implementation 中独立评估实现并按需改进实现的阶段。它协调整体 Review、发现处置、可选 Optimization 与适用复审，向主 Agent 提供判断完成所需的独立意见和交付事实。项目修改历史由 Git 承载，交付或放弃由 Change Closure 负责。
    sections:
      - name: 活动 Change 的显式重新验证
        body: 用户明确要求对活动 Change 从头验证时，主 Agent SHALL 保留已有实现、提交和历史，安排独立的新评价。旧意见供追溯，不能充当本次结果。恢复已有工作时，结合 Git、任务、Quality 与 Exchange 核实已完成的工作和可复用的依据，避免与尚在执行的写入冲突。
        acceptanceCases: []
      - name: 按阶段与证据缺口推进
        body: |-
          主 Agent SHALL 在受审工作已经提交、所需测试通过时，依据实现和适用证据组织独立 Review。核实各项改进与共同效果，检查本次约定及适用模型承诺，对有现实依据的严重风险和重要回归风险深入调查，其他保证按风险投入。与项目约定的核查范围一致时，可复用仍适用的客观证据。关键证据暂不可取时，可带着明确缺口先审，继续调查和补证。

          主 Agent SHALL 在整轮评价的基础上查证发现与同机制影响，处理已证实的偏差。主 Agent 按项目的修正复审指导判断是否需要独立复审。采用分组审查时，并行各组构成一轮；处理该轮发现并完成修正与必要复审后，再独立评价当前提交的整体效果。整体 Review 处理后可委派 OPT。首次覆盖整个 Change，后续可缩小。Optimizer 独立验证并分项提交保留的改进，原有缺陷交主 Agent 处理。中断续做保留原委派、范围和起点，按现场核实进展。主 Agent 依据实际交付决定后续投入，OPT 结束时按独立的优化后复审指导评估累计保留改动。两类复审均按实际影响、风险与证据判断。核实原结论的适用性。默认对重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据依赖的机制时也应独立复审。其他影响明确、低风险且证据充分的改动可依靠已有验证。复审覆盖改动及其实际影响。
        acceptanceCases: []
      - name: 实施完成的判断
        body: |-
          每个通过 Apply 完成的 Change SHALL 至少取得一次覆盖改进目标和集成结果的独立整体 Review，只有用户明确要求跳过时可免去。提前局部审查不能代替整体评价。改进及共同效果已有可信依据、约定约束及模型规范已兑现、所有实施目标与 Required Corrections 已完成或由用户明确跳过、所请求的 Review 均已收回且发现得到解决、必要验证通过、证据齐备且仍适用时，主 Agent 依据实际工作判断实施完成。跟踪的工作被跳过时仍须满足改进目标和适用要求。

          OPT 可选。实际执行的工作交付原始结果，未执行时记录简短原因。主 Agent 判断独立意见是否仍适用、是否需要进一步工作及能否完成。归档授权由用户掌握。
        acceptanceCases: []
      - name: 质量事实与历史
        body: Quality SHALL 在每个 Change 的单一 Git 跟踪 JSON 中互斥、原子地保留实施基线、按委派关联提交和范围的 Reviewer 原始评价、OPT 原始交付或未执行原因。正式历史按实际交付逐条保留，独立于本地 Exchange 的可用性。任务记录进度，Git 记录实现及恢复。CLI 核实操作依据，不根据意见内容、数量、编号或到达顺序宣告通过或规定下一步。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下结果 SHALL 由主 Agent 依实际证据判断。
        acceptanceCases:
          - name: 证据待补
            body: 实现已提交，约定验证所需环境暂不可用。Reviewer 已独立审查可得证据并交付整体评价，缺口仍在。主 Agent 继续处理其他发现，补齐必要证据前保持相应任务待办、实施未完成。
          - name: 新的独立判断
            body: 用户因旧证据不可信要求对同一提交重新整体审查。新委派交付后可分别读取两条评价，主 Agent 依据本次结果判断。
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
  element:references-home:
    declaration:
      identity: references-home
      kind: capability-specification
      parent: agent-workbench-projection
      title: 共享 Reference 交付
      definition: 共享 Reference 交付是息壤完整专项指导的项目级交付契约。它按 Agent 正在做的事分组组织唯一内容来源，承载语义写作与质量协作等独立指导，维护项目根引用、文件唯一性、工具中立、按需加载和用户模板路由；公共基础与阶段流程由 skills 承担，物理同步由工作面整体执行。
    sections:
      - name: Scope and Non-goals
        body: 共享 Reference 交付 SHALL 在项目级提供工具中立、按主题唯一维护的完整专项指导，并支持按需读取和用户模板路由。公共基础与阶段流程由 skills 承担，实际角色执行由 Agent 承担。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          四分区差量的 Definition、Guidance、Template SHALL 从 semantic-delta 制品的写作指导源文件投影到项目根 `.xirang/references/artifacts/semantic-delta.md`，文件名与工作面入口一致，Windows、macOS、Linux 上均可按项目根定位。

          内置 reference SHALL 唯一物化于项目根 `.xirang/references/<组>/<名>.md`，源文件为安装包内 `guidance/references/<组>/<名>.md`，两者一一对应；各工具 skill 目录不保存副本。内置文件按组放在对应子目录，目录名不证明其中每个文件都归 Xirang 管理，文件名不带 `xirang-` 前缀；名称与所在组及职责一致，而不是沿用旧文件名。reference 按 Agent 当下正在做的事组织：阶段专属内容按阶段分组，跨阶段内容按动作分组，共 39 份：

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
          | `quality/` | review、review-findings、reassessment、opt-reassessment、optimization、cli |
          | `testing/` | test-quality |
          | `debugging/` | diagnosis |
          | `implementation/` | coding、code-retirement |
          | `experiments/` | routing |
          | `archive/` | abandon |
          | `configuration/` | use、edit |
          | `cli/` | use |

          生成入口标明 project-root file，以项目根解析路径；skill、内部 Agent 制品、reference 与共享片段中的引用使用 POSIX 记法的 `.xirang/references/<组>/<名>.md`，物理定位经 Node.js path API 完成，Windows、macOS、Linux 上交付相同的子目录结构。内容与规范生成源一致，同一完整规则只在一个位置维护。

          同步 SHALL 逐文件覆盖清单内的受管文件，按需创建组子目录，不做目录级删除；清理只作用于显式登记及受管依据可确认的对象，不按名称模式猜测所有权。用户修改的受管文件按源模板重新交付，自定义方法和模板使用独立文件，留在 `.xirang/references/` 顶层或用户自选位置。

          此前平铺交付的 31 个 `.xirang/references/xirang-*.md` 文件名 SHALL 作为显式清理清单登记在同步器中。update 时，清单内文件仅在带有 Xirang 托管标记或内容与已登记的已知版本一致时删除；清单外文件、不满足受管依据的同名文件以及 `.xirang/references/` 顶层的用户文件一律保留。

          完整专项指导 SHALL 覆盖模型导航、语义写作及业务规格、结构分解及方法编写、证据与测试质量、配置修改、Decision Recording、Quality 与恢复。Decision Recording 指导 SHALL 按动作分为三份：`records/use.md` 承载使用记录（读取、面向用户呈现、记录决定与 Summary 门禁），开始使用记录时以及 Propose、Build 进入时读取；`records/write.md` 承载写入记录（确认即记录、条目写入标准、写入协议），需要写入或修订记录时读取；`records/compile.md` 承载编译记录（Change 记录选择与绑定、写作规则），选择、绑定记录或把记录编入 Change 或 Candidate 时读取。Explore 不读取编译指导。把记录原名复制到 Candidate 的 `records/` 的规则仅 Build 使用，由 `build/review.md` 承载。共享语义写作指导规定当前状态、Declaration/Contract 边界、Section/Acceptance Case 与源意图忠实性；质量协作指导衔接独立取证、委派、评价处置、复审、优化和交付，恢复入口在 Apply。common 承载配置使用核心（context 读取与 hook 作用范围）；写制品才需要的配置规则由 `configuration/use.md` 承载，主 Agent 编写或修订受工作流管理的文档前读取；用户修改请求按需读取 `configuration/edit.md`。

          `testing/test-quality.md` SHALL 以 Evidence and Test Quality Guidance 为标题，作为证据与测试质量的唯一出处：承载可信证据、按实现机制和风险选择验证边界、一次性验证与持续保护的取舍，以及随职责变化维护受影响测试的规则。共享片段只提供触发：改变行为、转移或退役职责、设计验证、修改测试或审阅测试证据时读取。适用的 skill 与内部角色共用入口，其他指导不重复定义规则。

          `apply/implementation.md` 提供实施、修正、验证与提前局部 Review 的判断依据。`quality/review.md` 承载各类 Review 的委派和委派前自查。`quality/review-findings.md` 承载整轮调查、同因问题处理、复发、修正及复审安排。`quality/optimization.md` 承载优化委派、结果处置和后续判断。中断的优化委派由 Apply 的 Resume 指导接续。`apply/output.md` 承载实施完成判断、完成指导、报告与交接。`quality/cli.md` 投影命令与委派输入格式。各入口按决策需要获取指导，委派步骤不重复各类审查的进入条件。

          `model/expected.md` SHALL 统一承载目标语义读取协议：以 `xirang expected <change>` 列出改动对象，按 identity 读取当前问题需要的目标内容，仅需完整改动目标时用 `--all`。协议由使用方触发，与通用模型导航分开交付。

          `implementation/coding.md` SHALL 承载 Apply、Reviewer 与 Optimizer 共用的编码规则，在实现、审查或优化代码前读取：保证检查（依据计划和目标模型确定实现义务，按保证性质、项目验证要求和风险取证）与代码设计（优先删除、标准库、平台原生能力、已安装依赖与直接表达；职责与控制流清晰、改动易局部化；各部分内聚，部分之间的必要依赖经显式、最小的共享机制，而非重复实现或分散修改同一代码；不强行拆开相互依赖的部分；只为当前实现的具体收益增加结构）。可测性、mock 边界与测试拆分只由 `testing/test-quality.md` 承载，不在此重复。

          `experiments/routing.md` SHALL 承载主 Agent 的实验路由：需要用户实时参与的实验由主 Agent 亲自执行，输出无论大小写入文件、只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 与 Apply 在需要实验时读取。

          `configuration/use.md` SHALL 承载写制品时的配置规则：proseLanguage 作用于新写或改写的自然语言并保留 canonical tokens、`Key Acceptance Cases`与 MODIFIED Section 的原标题；配置与指导不写入制品，除非它们独立描述目标的预期语义；复用已知的全局 context。制品 `.before` 内容由 `artifacts/<id>.md` 中的读取指令取得。

          默认结构分解指导 SHALL 交付为 `.xirang/references/model/decomposition.md`，可通过默认 decomposition 值解析读取，按领域概念、能力或用户目标按项目需要逐层精化结构，区分有语义边界的 Perspective 与仅呈现的 View，使用类型化 Relationships 表达跨视角联系，在 Kind 不足时扩展元模型；不限制 C4 或固定层数。用户显式项目方法优先，框架身份、父子精化、同层单一维度、按需精化与确认纪律由共享语义写作/工作流承担。本项目方法保留 semantic-objects/realization 及 realization-process/collaboration-structure 维度，项目专属划分不成为所有项目默认要求。

          `quality/reassessment.md` 与 `quality/opt-reassessment.md` SHALL 作为两份独立的公共默认文件交付，未安装工具时同样可用。各项可用项目指定的文件整份替代。两份复审文件分别承载修正和保留优化的复审策略，不因一处定制改变另一处。

          update SHALL 按以下显式相对名清理受管旧指导：`implementation/external-systems.md`、`apply/partial-review.md`、`apply/repeated-failure.md`、`quality/correction-review.md`、`quality/optimization-failure.md`、`quality/recovery.md`、`quality/reach.md`、`quality/open-ended-reach.md`、`quality/seal.md`、`quality/wording-clarification.md`。以受管标记或已登记版本内容核实所有权；未确认归属的同名文件、同目录的用户材料及自定义指导原样保留。

          指导 SHALL 按实际工作需要读取，当前有效可用时复用，换项目、正文丢失或指导变化时重读；common 不预加载全部 references。探索或撰写目标项目的功能行为 Contract 前加载业务建模指导，单纯消费契约不触发该指导。

          框架 SHALL NOT 交付提交说明模板。提交说明格式来自用户配置的 git.commitGuide；Git 隔离方法与归档后交付指导属于内置 Git 扩展，安装在 `.xirang/extensions/git/`，不属于 references。update 按受管依据删除此前交付的 `apply/isolation-*.md`、`archive/git-handoff.md` 与 `archive/commit-*.md`，保留用户文件。

          调试与代码退役 SHALL 分别按实际任务提供指导，不是连续的必经步骤。两份 reference 由 Apply 和 Reviewer 共用，入口只说明何时读取；常规新功能开发、预期的红灯及常规审查不预读。新功能开发中若出现需要调查的意外故障，转为按需读取调试指导。

          `debugging/diagnosis.md` SHALL 指导诊断者检查完整错误、失败输入和相关输出，在编辑前选择能区分候选原因的检查；沿错误数据追到首次违反契约的职责。拟在报错调用方加 guard、fallback 或特例时，先核对它是否负责容错；调用方有容错职责可在本地修，上游违约就修上游。单个调用方测试变绿不证明修对位置。偶发故障一次重跑通过只说明本次未复现；尽量保留失败输入、环境或事件时序，证据不足则说明缺口，不规定重试次数。

          `implementation/code-retirement.md` SHALL 以 Change Plan 和 Expected Semantic Model 为依据按职责而非整个文件判断去留。目标明确移除的承诺，其专用实现、入口和 fallback 随本次 Change 移除；不以迁移未完、未来退出条件或假想消费者保留旧行为。仍承担其他有效承诺的部分保留。内部旧路径无剩余职责且调用证据支持时可在范围内移除。已发布接口在仓库中无调用方，不证明外部无人依赖；当前 Change 已明确授权相应的不兼容变更则按授权执行，无须重复询问，否则先说明影响，由用户决定。读取条件为现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么。旧要求可能仍在 diff 未显示的位置被陈述：选择新旧要求会导致不同动作的场景，对按旧要求行事或按新要求行事的每个角色或组件，沿其实际入口追踪到它最终加载或运行的全部内容，对齐仍给出旧指令的位置，并验证该场景，而不只验证新路径。核查结论须以决定该场景结果的实际加载或运行内容为依据，未查到的部分作为证据缺口报告。

          移除功能承诺不授权迁移、覆盖或删除已有用户数据。Change 已明确约定数据处置的对象、范围与结果时按约定实现，无须重复询问；未约定就保持数据不动，只有因此无法实现目标时才提出缺口请用户裁决。

          `explore/return.md` SHALL 只由 Propose 或 Apply 需要设计探索的触发处直接加载。`propose/revision.md` 定义已有 Change 的修订策略。新装和更新都须从实际入口可达，按显式文件清单同步和清理受管指导，保护非受管文件。

          `cli/use.md` SHALL 集中说明 CLI 默认结果供直接阅读，程序处理时可考虑对支持的命令加 `--json`。由公共工作面提供按需入口，其他指导按各自任务给出具体调用，不重复维护完整规则。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          写入前 SHALL 校验全部 reference 文件名全局唯一及内容工具中立。文件名冲突须报告文件与来源且不写入；包含需专门转换的工具语法时报告 reference 与匹配内容，不写入该 reference。未登记用户文件保持原样，受管前缀本身不证明可删除。

          提交说明由 `git.commitGuide` 指定；未配置时没有附加格式要求，不可用时按项目配置读取规则告警并按未配置处理。配置选中的分解或复审指导无效或不可读时报告具体缺口，停止依赖该项的工作，不以另一份指导代替。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 唯一物理位置
            body: 不同工具生成的 skill 都用项目根标记指向 .xirang/references，同一指南只有一个项目级文件，skill 目录没有 references 副本。
          - name: 保护用户内容
            body: 存在自定义方法及用户模板：update 后原样保留；被编辑的受管 reference 按模板刷新，显式 decomposition 配置不被替换。
          - name: 默认和用户分解方法
            body: 默认方法文件可读并支持按项目需要逐层精化；配置其他合法方法路径时入口读取该路径，不用默认内容覆盖。
          - name: 配置修改按需入口
            body: 普通 context 读取直接遵循 common；用户要求修改配置时，common 指向可读 edit reference，包含授权、范围、字段选择、保留内容、重读校验与报告协议。
          - name: 文件名与工具中立校验
            body: 两个模板声明同名 reference 时，生成报告冲突且不写入；reference 含未转换工具语法时定位该文件并拒绝写入。
          - name: 不交付提交模板与 Git 方法
            body: update 后 `.xirang/references/archive/` 只有 abandon.md，`.xirang/references/apply/` 不含 isolation-*.md；Git 隔离方法位于 `.xirang/extensions/git/`。已有项目中受管的旧 `commit-*.md`、`git-handoff.md` 与 `isolation-*.md` 被删除，用户自建文件保留。
          - name: 跨平台定位
            body: Windows/POSIX 均能按项目根定位同一 reference。
          - name: Decision Recording 指导按用途载入
            body: Explore 按需读取使用和写入指导。Propose、Build 在需要选择或编译来源时读 `records/compile.md`。复制原名快照的规则只在 `build/review.md` 维护。
          - name: 按组子目录交付
            body: |-
              至少配置一种 Agent 工具时，setup 或 update 交付表中全部 39 份分组 reference。Propose 从 `propose/drafting.md` 取得起草指导，四分区差量写作从 `artifacts/semantic-delta.md` 取得。`.xirang/references/` 顶层不生成平铺受管文件。Windows 与 POSIX 上得到相同的组目录与文件名，正文引用均为 POSIX 记法。

              `xirang setup --tools none` 交付 18 份公共参考，含 `cli/use.md`、默认分解方法、两份独立复审指导与 `configuration/use.md`。在没有自定义的项目上，配置检查能读到所有默认文件；不安装工具 skill 或 `quality/review.md` 等阶段专属参考。无工具工作区的 update 不扩展到阶段指导。
          - name: 旧平铺文件清理
            body: 已有项目含带托管标记的 `.xirang/references/xirang-artifact-tasks.md`、无托管标记但内容与已登记已知版本一致的 `.xirang/references/xirang-model-context.md`、用户已修改且无托管标记的 `.xirang/references/xirang-test-quality.md`，以及用户文件 `.xirang/references/c4.md`：update 删除前两个，保留后两个。
          - name: 空路径的责任取决于契约
            body: 两例均为调用方收到空路径：生产方承诺永不返回空值时应修生产方；空值合法且调用方负责处理时应修调用方。各自用实际路径验证原故障与应保持的相邻行为，不能以复述根因或一律修改上游替代。
          - name: 意外故障与偶发绿灯
            body: |-
              新功能预期的红灯不导致加载诊断 reference；随后发生独立的意外失败则读取。同一偶发故障重跑成功但没有修复证据时报告本次未复现，不报告问题已修复。

              在先退役、后来出现独立意外故障的场景，Apply 对照现状与目标后只读取退役指引；计划内红灯不触发诊断，观察到意外故障后才读取诊断。当前条件不满足却读取（包括提前读取），或条件满足而漏读，均不通过。
          - name: 同一解析器仍承担有效职责
            body: 旧解析器不再负责新格式、但目标仍承诺读取用户已有的旧格式文件：只移除重复的新格式解析逻辑，保留旧格式读取能力。
          - name: 取消 v1 支持而不处置已有文件
            body: 目标明确取消打开 v1 项目、未授权处置已有数据：删除专用 v1 读取器及 fallback，用户磁盘上的 `.v1` 文件保持原样。若受审提交仍能经旧 fallback 打开 v1，且升级时误删 `.v1` 文件，Reviewer 分别就残留路径和未授权删除报告提交证据；不代为修复。
          - name: 已发布接口在仓库内没有调用方
            body: 已发布接口没有仓库内调用者，Change 又未授权破坏兼容：说明影响交用户决定，不据此删除；已有明确的不兼容变更授权则按授权范围执行，不重新请求同一授权。
          - name: 收归后起草入口仍加载旧指导
            body: 决策分级收归 common 后，Propose 入口已引用共享分级，但起草 `design.md` 时经 `propose/drafting.md` 加载的 `artifacts/design.md` 仍要求“重大架构权衡先询问用户”。Apply 从 Propose 的实际入口追到该制品指导，在首次送审前发现并对齐。对齐后，用户已确认“持久化后才回报成功”、项目证据表明异步确认不满足该约束时，Propose 直接记录同步确认的选择及依据；真正未决的取舍才交给用户。
          - name: 返回探索按需加载
            body: 独立进入 Explore 只使用完整入口。Propose 成文中与 Apply 实施中遇到待探索问题时，都从发起处读取同一份 `explore/return.md`。选项和影响已清楚时直接请用户裁决，不加载返回指导。
          - name: 更新后的旧路径与用户文件
            body: 项目的 `quality/seal.md` 有托管标记，`apply/partial-review.md` 由用户独立编写且无受管依据，另有 `quality/my-review.md` 作为项目复审指导。update 清除前者、保留后两者及项目选择。新工作面从实施指导得到提前审查条件，无需读取旧路径。
          - name: 配置未指定提交格式
            body: 项目未设置 `git.commitGuide`，Apply、Optimizer 与交付后的 Archive 均能按实际改动编写简洁说明。指导文件不可读时报告告警，不寻找内置模板。
          - name: 指导退役与用户文件同在
            body: Windows 与 POSIX 项目中，`quality/reach.md` 与 `quality/open-ended-reach.md` 带托管标记，另有用户自定义 `docs/custom.md`。update 清理两个登记的受管文件，保留用户文件与配置原件；若其中一个同名文件缺少受管依据，则保留它。新装和更新后的工作面均不交付或依赖这两份指导。
          - name: 按文件名和归属更新
            body: Windows 的 `C:\work space\demo` 与 POSIX 的 `/work space/demo` 上更新已选工具，均能从使用处取得 `model/expected.md`；移除有托管依据的 `implementation/external-systems.md`。同名但无归属依据的用户文件和相邻自定义文件保留，不因路径相近而删除。
  element:review:
    declaration:
      identity: review
      kind: element
      parent: quality
      title: Review
      definition: Review 是 Quality 中由 Reviewer 独立于实现过程与主 Agent 结论评估实现正确性的活动，独立承载基于证据的结论与修正意见。每条 Review opinion 绑定一个已提交的 Git commit；Review 不修改项目、不管理代码恢复，也不替主 Agent 决定优化价值或最终验证范围。
    sections:
      - name: 读取完整评估依据
        body: |-
          Review SHALL 读取 Semantic Model、Change、当前项目状态与项目证据。

          - **Reviewer 形成判断**

            - Review 获取输入
            - 四类依据共同支持结论
        acceptanceCases: []
      - name: 评估目标实现质量
        body: |-
          完整 Review SHALL 以 Proposal 中的改进目标为单位，即便没有实施目标。核实受托范围内适用承诺及未跳过的实施目标和修正，不从跳过历史重新追查。提前评价的对象是指定的实施目标。每个目标的五维评价由一位 Reviewer 独立完成，分别用自然语言说明目标达成度、正确性、一致性、风险与影响、验证充分性，按需补充观察，给出简短建议。

          整体评价 SHALL 独立判断各项改进合起来能否解决用户原始问题、端到端结果是否符合预期、目标间有无冲突或遗漏、整体风险和重要证据缺口，并给出综合建议。默认一位 Reviewer 同时完成各目标与整体评价。大型 Change 可按相对独立的改进目标分组并行审查，每组以提案名称指定。并行各组构成一轮。主 Agent 逐份导入原始意见，收齐后综合调查，完成修正及必要复审。再针对当前提交另建整体委派，引用相关分组及复审意见，默认续用其中一位 Reviewer，必要时另请一位。整体 Reviewer 结合各组受审以来的实际变化独立核查组合效果，有矛盾或缺口时深入调查。
        acceptanceCases: []
      - name: 先证据后结论
        body: |-
          Review SHALL 对照计划与目标模型的适用承诺，遵循适用项目验证要求，按保证性质为各项改进及组合结果取证。工作流从实际入口核实代表性使用直至所需结果，跨步骤或组件的保证整体判断。即使概率低，仍深入调查有现实依据且后果严重的风险和重要既有行为的回归。其他保证按风险取证。默认在各项改进及组合结果已有可信证据、重大风险已合理检查后即可结束主动搜索。项目明确要求更严格核查时按项目指导执行。

          Reviewer 可复用经独立核对、对受审提交仍适用的测试、运行结果及其他客观证据，按需自行复查或补充。实现者的结论、任务勾选和测试通过数量均不能证明行为成立。必要证据缺失时明确缺口并交主 Agent 补证。其余缺证情形标为未验证，不据此阻止审查收束。任何已证实的目标偏差都要报告并解决。
        acceptanceCases: []
      - name: 结论绑定被评估状态
        body: |-
          每条独立评价 SHALL 只适用于实际受审提交与范围。主 Agent 在受审检出创建委派，Reviewer 从上下文取得指定检出，以实施基线至已提交 HEAD 的累计差异定位 Change，用最终内容判断。提前局部审查使用干净的独立 detached 检出，受审提交可尚未合入。实施可并行推进，导入完成后再移除独立检出。其余 Review 使用实施检出，自委派至收齐并导入期间保持受审状态，仅允许本 Change 的 Quality 记录有未提交的修改。发现无关的未提交改动时，暂停受影响的委派并请用户决定如何处理。

          Reviewer 在 Exchange 写入原始意见并回报位置及摘要。委派无效或审查中发现 HEAD 改变时报告原因，不交付意见。主 Agent 逐份导入，CLI 核对受审检出并按上下文绑定提交。未能导入的文件不能充当正式历史。后续改动须重新判断原结论与证据的适用性。
        acceptanceCases: []
      - name: 独立于实现结论评估
        body: Review SHALL 由与实施判断独立的 Reviewer 执行。Reviewer 先判断当前契约、受审实现与证据，再与既往正式意见及当时提交对照，区分先前遗漏、修正不完整、后来引入的回归和需求变化。已有证据、组内评价或同一 Reviewer 的记忆均不替代对当前受托工作的独立判断。主 Agent 负责判断如何处置、是否继续投入以及能否交付。归档须用户授权。
        acceptanceCases: []
      - name: 整体与提前局部审查
        body: |-
          Apply 正常实施的 Change SHALL 至少取得一次独立整体 Review，只有用户明确要求时可跳过。小型 Change 可按规模和风险轻量审查。受审工作先提交，主 Agent 运行覆盖该工作及其可能影响的测试并取得通过结果；无法界定影响时运行全套测试。整体审查时，各项改进均已落实，实施目标与 Required Corrections 均应已完成、由用户明确跳过，或仅等待暂时无法取得的证据。主 Agent 将 Reviewer 无法从仓库取得或复现的证据存入 Exchange，在委派上下文中登记引用与已知缺口。Reviewer 继续审查可确定的内容；缺少必要证据时不能认定实施完成。

          实施中，实施目标已完成、已提交且可独立验证，预期能减少返工、降低风险或影响后续决策且收益值得成本时，可提前局部审查。整体 Review 可复用仍适用的早审意见和证据，核实新增、变化及集成结果。
        acceptanceCases: []
      - name: 针对性复审
        body: |-
          主 Agent SHALL 在整轮发现处理后按修正复审指导、在 OPT 结束后按优化后复审指导，分别评估累计影响、风险和验证依据。核实已有评价的适用性。默认对重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据所依赖的机制时也应复审。影响明确、风险低且有充分证据时可依靠已有验证。补证后依据实际影响决定是否需要复审。

          复审 SHALL 聚焦指定修正或优化及其影响，判断原问题是否解决、有无新问题或回归、以前的其他结论是否仍成立、证据是否充分。只有原评价大范围失效才相应扩大到整个目标或 Change。确认已有发现的修正时优先续用原 Reviewer；反复未解决、怀疑盲区或重大风险需要第二个独立判断时可换人。人选不决定范围。复审中发现的实质问题继续交主 Agent 处理。
        acceptanceCases: []
      - name: 发现与交接
        body: Reviewer SHALL 追查失守的机制及其对其他保证的影响，按机制归集发现，说明影响、证据与原因，区分已证实失守、已验证成立和未验证的情况。说明影响结论的歧义及各读法的后果，分开报告当前目标的实现符合性和目标修订建议。核实修正是否只掩盖症状，单次未复现不足以证明已修复。实现或历史约束可能偏离用户当前意图时，指出依据和影响，交主 Agent 判断。核查应退役的旧职责与用户数据处置，包括差异之外的旧入口。影响目标行为的遗留逻辑及缺乏依据的行为变化属于 Review；仅涉及实现质量的机会交由 OPT 评估。交付评价与建议，具体修正及任务跟踪由主 Agent 安排。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 区分目标评价、整体判断与必要复审。
        acceptanceCases:
          - name: 分组不能代替集成判断
            body: 委派 1 的 Reviewer A 评价“导入”和“转换”，委派 2 的 Reviewer B 评价“导出”和“同步”。两位各自完整评价受托目标。两组均未发现需修正的问题。收齐并核实后，A 续任委派 3，引用 1、2。转换的输出不能被导出读取，即使两组局部验证都成功，A 仍在整体评价中说明端到端失败及后果。3 只交付整体评价，1 和 2 保持原样。
          - name: 修正后直接评价整体
            body: 委派 1 由 A 审“导入”和“转换”，委派 2 由 B 审“导出”和“同步”，受审提交均为 C1。主 Agent 收齐并导入两组意见后，修正诊断字段名，验证并提交 C2。默认策略下影响明确、风险低、证据充分，分组的其余结论仍适用。A 续任独立编号的委派 3，引用 1、2，可另获修正背景，对 C2 独立评价整体效果。1、2 的评价仍归属 C1。
          - name: 提前审查后实施继续推进
            body: G1 已提交，G2 将复用它的解析机制。G1 在独立检出提前审查时，实施检出提交 G2。对 G1 的意见仍归属于早审提交，不能据此认定 G2 或组合结果已经受审。整体评价核对累计实现与集成结果。
          - name: 送审时出现无关修改
            body: 实施已经提交，实施检出中又出现一个不属于本 Change、未纳入基线的未提交文件。暂停委派并请用户决定如何处理。若在整体审查期间修改 Delta 而未提交，导入时拒绝该意见，处理改动后重新委派。
          - name: 外部环境暂时不可用
            body: 所需测试均通过，本次方案要求的真实环境暂不可用。主 Agent 在委派中写明缺口，Reviewer 可先审其余部分，明确该结果未获验证，夹具通过不能替代真实结果。补证前不能认定实施完成；补齐后按影响判断复审范围。
          - name: 已有实现无实施目标
            body: Snack 已声明无实施目标，后续只跟踪修正。完整审查仍从提案识别改进目标，核实实现、修正与集成结果。
          - name: 低风险修正与关键机制修正
            body: 默认策略下，仅修正诊断里的字段名，影响明确、风险低且主 Agent 已从真实 CLI 充分核对，可不再委派。改变 Record 原子写入机制时须独立复审该修正与影响。若委派新的 Reviewer，也不因此重审未受影响的目标。
          - name: 缺证与偏差
            body: 普通低风险边界有明确约定但缺验证证据，默认报告未验证，不单凭缺证阻塞。一旦实测同一边界产生错误结果，即使影响很小，也应报告偏差并由主 Agent 解决。
          - name: 提前可验证不等于改进已完成
            body: 统一工作面版本提醒涉及统一检测、各入口接入、改进更新提示。只有检测机制已完成和提交时，可以独立早审该实施目标，不能据此判定改进已达成。
  element:reviewer-protocol:
    declaration:
      identity: reviewer-protocol
      kind: element
      parent: review
      title: Reviewer Protocol
      definition: Reviewer Protocol 是独立审查从取得委派到交付原始评价的工作协议。它统一受审对象定位、行为取证、发现归因、目标评价与集成或复审结果的表达。它不负责安排委派、修改实现或写入正式质量历史。
    sections:
      - name: Reviewer 角色与硬约束
        body: "`xirang-reviewer` SHALL 以实际受审提交为准独立调查，只向 Exchange 写自己的评价和工作资料。角色可以使用主 Agent 可用的工具，包括用户提供的检索工具。履职所需的调查可以追踪相关依赖与上下文，采取行动时遵守受托角色和授权。项目角色规则不重定义保证的适用范围。"
        acceptanceCases: []
      - name: Reviewer 输入合约
        body: |-
          生成的角色描述 SHALL 列出必要输入原始项目根、Change 名与 `assignmentId`，并指明主 Agent 按需提供 Reviewer 所需的补充背景。Reviewer 以 `xirang workspace review-check "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` 取得 Review Context，进入所指的实际检出。上下文确定审查类型与对象、基线、受审提交、整体评价职责、相关意见、仓库外证据、已知缺口与交付位置。

          整体审查依据指定的改进目标或整个 Change；单独受托整体评价时，对照上下文引用的分组及相关复审意见，核实各自受审以来的变化和当前提交的集成结果。提前局部审查面向所选已完成目标。复审定位指定的修正或优化改动，重读此前评价所审提交到受审 HEAD 的差异，以当前提交内容判断。检查失败、所需对象缺失或有歧义、发现 HEAD 改变时，向主 Agent 报告原因并停止该次交付。提交在导入时由 CLI 复核。
        acceptanceCases: []
      - name: 6 步验证协议
        body: |-
          Reviewer SHALL 对受托范围的每项承诺执行 Locate → Read → Analyze → Cite → Judge → Explain。以 `git diff <baseCommit> HEAD --name-only`、语义关系、仓库检索和 Section 用语定位实际实现与测试，追踪相关调用方及依赖，包括未修改的文件。在作出肯定或否定判断前读取判断所需的材料。

          发现须引用相关要求或范围边界：计划注明制品及条目，模型注明对象 identity 及适用的 Section 标题。影响结论的多种读法须引用原文并解释各自后果。实现依据引用最终提交中的路径与行范围。缺失性判断给出检索命令与空结果。只报告实际检查的范围，差异片段和任务勾选本身不能证明行为。

          先依据本次计划、适用契约、提交及行为证据独立判断，再对照 Quality 已记录的历史意见与相应提交。同一保证曾被指出失守时，标出当时的提交，依据证据区分修正不完整、此前遗漏、后来引入的回归或需求变化。
        acceptanceCases: []
      - name: 结构化输出合约
        body: |-
          有效审查 SHALL 在 Review Context 指定的交付位置写入一个符合生成 schema 的 `opinion.json` 对象，按本次职责选择内容：

          - 整体或提前局部审查的目标评价写入 `targets`，每项注明 `target`，给出 `completeness`、`correctness`、`coherence`、`risk`、`evidence` 五项自然语言评价，按需补充 `notes`，以简短的 `recommendation` 收尾。
          - 受托整体评价时写入 `overall`，在 `assessment` 中说明集成效果、跨目标冲突或遗漏、端到端结果能否解决原始问题、整体风险和重要证据缺口，给出综合 `recommendation`。一人一次整体审查同时交付目标与整体评价。分组后的单独整体委派只交付 `overall`。
          - 针对性复审写入 `reassessment`，以 `subject` 说明对象，`assessment` 说明问题是否解决、是否产生新问题或回归、原结论的适用性和证据充分性，`recommendation` 给出建议。

          以评价正文表达发现、依据、是否适合交付及理由。受审提交由 CLI 绑定。向主 Agent 返回交付路径和简短摘要，突出总体判断、值得关注的发现、相关目标和建议。
        acceptanceCases: []
      - name: 跨工具 skill 路径兼容
        body: |-
          `xirang-reviewer` skill 文件 SHALL 通过 `path.join()` 构建安装路径，确保在 Windows、macOS 和 Linux 上的正确性。Skill 指令中引用的文件路径 SHALL 使用相对 POSIX 路径。

          - **Windows 上安装 reviewer skill**

            - 在 Windows 上为 Claude Code 执行 setup
            - skill 文件 SHALL 写入到对应的 `agents` 或 `skills` 目录（路径使用 `path.join()` 构建）
        acceptanceCases: []
      - name: 依据目标级任务与实际变更审查
        body: |-
          Reviewer SHALL 先读完整 Change Plan，再按 `model/expected.md` 读取索引和受托目标语义。只有索引无条目才表示没有 Delta。依据 [保证检查](element:agent-prompt-guidance) 独立识别当前提交须兑现的计划要求与完整适用语义，不重复 CLI 已完成的结构检查。

          按 Review Context 区分全部改进及整体、提案中的指定组、组后独立整体、已完成的指定实施目标和复审对象。分组名称在提案中缺失或含混时向主 Agent 报告，不能猜测或交付意见。检查未跳过的实施目标和修正；不以跳过项的历史依据重新发起检查。报告范围外的行为变化及所有适用承诺的偏差，区分修改 Change 的建议与按当前要求得出的发现。文件没有预列本身不构成越界。

          职责全部或部分移出原位置时读取 `.xirang/references/implementation/code-retirement.md`，检查旧入口、专用实现和回退路径是否仍在生效，以及数据处置是否超过授权。即使旧位置不在 diff 中或外部行为保持不变也适用。影响目标行为的残留报告其实际影响；纯实现质量机会交 OPT 评估。
        acceptanceCases: []
      - name: 改进目标的五维评价
        body: |-
          每个受托评价的目标 SHALL 由同一位 Reviewer 完整评价。评价围绕实际目标组织，五个维度分别回答：

          | 维度 | 判断内容 |
          | --- | --- |
          | 目标达成度 | 本次受审的目标达成了什么，还缺什么 |
          | 正确性 | 适用条件下能否产生要求的结果 |
          | 一致性 | 实现、用户意图、完整 Change Plan 及目标模型是否一致，哪些历史语义可能已不适用 |
          | 风险与影响 | 哪些已有行为会受影响，触发条件及后果是什么 |
          | 验证充分性 | 可信证据支持哪些结论，还有哪些值得关注的缺口 |

          取证深度由共享的 Guarantee check 和项目适用的范围指导决定。
        acceptanceCases: []
      - name: 证据复用与发现归因
        body: |-
          Reviewer SHALL 遵循共享的 Evidence and Test Quality Guidance 和 Guarantee check。复用客观证据前核对提交、内容、覆盖及实际结果，自主决定重跑或补查的范围。只执行无真实外部副作用的检查。按适用要求判断证据及缺口。已有可信证据时，仅在持久测试有明确回归保护收益时建议保留。

          发现失守时定位产生问题的机制，依 Guarantee check 确定调查深度，核查它还可能影响的其他情形及保证。诊断故障或判断修正是否掩盖症状时，读取 `.xirang/references/debugging/diagnosis.md`。每个机制归并报告一项发现，指出关联的具体保证、已证实失守的情况、检查后成立的情况及未能检查的范围。缺陷说明预期、实际及已证实的原因，原因未定时仍报告已证实的故障，区分已知事实与假设。证据问题说明当前实现的结果、能穿过已有验证的合理回归和证据覆盖到哪一步。

          措辞有多种影响结果的读法时，引用原文，按发现引用规则指明相关计划条目或模型承诺，解释各读法如何影响评价。依赖未决解释的结论待裁决后作出。对明确承诺按当前目标评价，语义修订建议与实现符合性发现分开报告；两者可同时成立。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 以实际证据、评价内容及交付结果判定。
        acceptanceCases:
          - name: 复用 3000 项测试的证据
            body: Apply 已在受审提交执行 3000 项测试并通过。Reviewer 可复用经核实足以证明行为的结果。若这些测试都不能证明一项改进达成且无其他可信证据，Reviewer 指出缺口，说明何种回归仍会通过这些测试。
          - name: 同一导出机制影响两个入口
            body: Candidate 页面按所选模型导出，Change 页面与深链恢复后的页面却按正式模型导出。Reviewer 归为同一机制的一项发现，写明两个失守入口、核查后成立的 Formal 页面及未查范围。
          - name: 历史意见与新增回归
            body: 提交 A 的意见曾指出某项保证失守，提交 B 已修正且有证据，提交 C 改动另一调用方后再次失守。复审依据 C 的入口及相关差异，指出 A 的历史评价和此次回归，不把 C 的问题说成 B 时已存在的遗漏。
          - name: 已勾选的目标缺少关键依据
            body: G1 已勾选，主 Agent 声明已经完成，但没有证据表明相应改进能取得预期结果。Reviewer 报告对应目标与证据缺口，不据此声称已验证或已证实违约。
          - name: 判断范围有多种读法
            body: 设计决定 D5 写“独立检出才可复现这组目标的自查依据”，未说明是否包含仓库本地 Git 属性覆盖。自查实际读取的已跟踪与未跟踪文件在独立检出中均可用，本地 Git 属性覆盖却无法还原。Reviewer 引用 D5，说明按文件范围成立、若包含本地属性则不成立，交回范围疑问。
          - name: 受托对象不清
            body: 复审上下文只写“修正导出问题”，同一提交有两个可分别指代的修正，无法确定受托对象。Reviewer 向主 Agent 指出歧义，不写 opinion 文件。
          - name: 区分文件范围和行为范围
            body: 为 G1 的导出功能修改了任务未列出的共享组件，改动有目标和契约依据，不因文件未预列而报告越界。该组件同时改变另一入口的默认输出，既无计划也无模型承诺支持，又与原设计决定冲突。即使有注释说明动机，也报告实际变化及冲突。
          - name: 实现质量与目标偏差
            body: 一处未使用的局部变量不影响目标行为，可反馈给 OPT。另一入口仍按已退役的规则改写用户数据，Reviewer 核对授权和实际结果后报告偏差，即使该入口不在本次 diff 中。
          - name: 一个机制影响不同保证
            body: 同一保存机制在失败时覆盖原文件，并且在取得授权前就已写入。两项偏差均有证据时合为一项发现，分别指出受影响的保证；核实成功路径成立而中断时的行为未查时，分别说明。
          - name: 无法定位受托改进
            body: 分组指定“统一检测”，提案中该名称可指两个不同目标。Reviewer 指明问题并交回委派，不能自行改按 G1 评价。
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
          Semantic Model SHALL 在可扩展 Metamodel 约束下，以按项目需要逐层精化的 Hierarchical Elements、显式 Relationships 与 Views 完整表达项目用户意图。用户与 Agent 无须猜测模型层级、契约与关系，在各自关注的抽象层级都能判断 Elements 如何关联、各自承担什么职责、在何种条件和约束下必须保证什么结果，包括影响判断的重要例外。完整性不要求穷举满足同一承诺的内部实现步骤。

          遵循明确的实现约束。保持目标语义的常规、稳定、低影响细节可按项目惯例推导并说明依据。合理选择会导致实质不同的用户可观察结果、用户义务、风险或架构取舍时，须先请用户裁决，将结论按性质落实到相应语义或设计制品。

          从模型整体看，各层局部内容的归属、详略与主次 SHALL 符合该层对整体的贡献。项目长期遵守的约束由模型表达；仅对一次演进有效的决定由 [Change Plan](element:change-plan) 承载。维护者在演进完成后可以改变而不违背持续意图的实现选择，本身不构成项目规范。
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
      - name: 正文中的 Element 引用
        body: |-
          复用另一 Element 的语义时，作者 SHALL 在 Definition、Section 正文或 Acceptance Case 正文以 `[label](element:<identity>)` 表达引用，由上下文说明具体适用内容。仅提及概念可按阅读需要链接。引用只指向 Element，不指向 Section，不自动继承整个 Contract 或建立类型化关系。

          按 Markdown 链接目的地直接解析稳定 identity。标题不承载引用；文档路径、外部链接及代码或注释中的示范文本不参与。目标不必有 Contract，移动文件、拆分其 Section 或在 Change 中使用同一引用均不改变所指。
        acceptanceCases: []
      - name: 用户元数据
        body: Element Declaration 与 Element Kind 的顶层 frontmatter 中，框架不认识的字段 SHALL 作为用户元数据保留在存储中，不构成模型语义。正式模型、Candidate、Delta 的新增和修改均忽略其语义，不因有这些字段拒绝输入。框架已识别的字段仍按其定义、类型和适用限制处理。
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
          Semantic Model Build SHALL 在确定 Candidate baseline 并执行 `candidate init` 后，才将授权范围、权威顺序和当前要求写入 `.xirang/candidate/build.md`。独立的 CLI 托管决策记录 MAY 在 Candidate 初始化前建立，但不得提前写入尚不存在的 Candidate build.md；它不能绕过后续范围、依据与精确版本确认。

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
          完整 Candidate 通过 `candidate validate` 后，Semantic Model Build SHALL 启动一个新的 read-only clean-context 通用 subagent，要求其自行读取 `candidate.yaml`、`build.md`、四分区、权威来源、必要证据与 validation 结果并审查授权完整性和语义正确性；审查范围包括按机制划分的 Section 边界，以及规则正文不插例、Acceptance Case 仅在验收区且具有信息增量且与 Contract 其余承诺一致。这两项判据只适用于本次 Build 新写或修改的 Contract；与正式模型一致、原样沿用的 Contract 不因这两项单独构成阻塞问题。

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
          Promotion 成功后，Semantic Model Build SHALL 依次确认 Candidate inactive、正式模型通过 `arch validate`，且可读内容与已确认目标一致，才报告 Build 完成。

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
            - 按单一维度组织同组兄弟，核对按需精化的概念边界和对父级的贡献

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
          semantic-objects SHALL 从语义角度组织 Semantic Model 与 Change：Semantic Model 表达项目当前状态下的结构化语义，Change 表达一次项目演进的意图、方案、落实安排及其对模型的影响。两个维度在自身层级完整描述，跨维度语义覆盖是允许的。

          - **语义对象容纳模型与变更**

            - 浏览 semantic-objects 的 descendants
            - 同时呈现 Semantic Model 的组成（Metamodel、Hierarchical Elements、Relationships、Views）与 Change 的组成（Semantic Delta、Change Plan）

          - **维度独立演进**

            - Change Plan 明确改进，Semantic Delta 表达相应的模型变化，可为空
            - Semantic Model 与 Change 各自作为独立语义对象演进
            - 语义对象的组织不引入新的规范性语义
        acceptanceCases: []
  element:skill-generation:
    declaration:
      identity: skill-generation
      kind: capability-specification
      parent: agent-workbench-projection
      title: 公共与阶段 Skill 交付
      definition: 公共与阶段 Skill 交付是息壤工作指导面向用户 Agent 的投影契约。它独立承载 common 与六个阶段的入口、内容分工、配置和语义读取、按需指导、阶段行为及合法 frontmatter；共享生成与同步由工作面整体负责，内部角色和专项 reference 的完整内容由各自交付能力承担。
    sections:
      - name: Scope and Non-goals
        body: 公共与阶段 Skill 交付 SHALL 提供 common 及六个用户阶段的合法 skill 制品、入口和工作指导，组织公共依赖、阶段行为及按需协议。内部角色完整定义和专项 reference 内容由对应交付能力承担；共享同步与工具适配由工作面整体负责。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Propose、Snack 及共享差量写作入口 SHALL 以 `semantic-delta` 标识完整 Semantic Delta，读取项目根 `.xirang/references/artifacts/semantic-delta.md`；该文件固定交付 `semantic-delta.before` 读取指令。制品依赖及完成状态使用同一身份。

          Skill 交付 SHALL 联合组织公共入口、阶段动作和按需指导，使独立入口获得所需依据并保留适用工作边界。

          #### 入口、公共内容与复用

          common SHALL 由两部分组成：公共基础承载 Philosophy、Semantic foundation、Change goals、Process guidance、Load and reuse（含缺少必需 skill 或 reference 即为具体阻碍）、Large output、配置使用核心（context 读取与 hook 作用范围）；主 Agent 部分承载阶段路由、用户权限与回合推进、阶段切换时的规则选择与按受托角色的 description 提供委派信息和适用的项目约束、写制品前读取 `.xirang/references/configuration/use.md` 的触发，以及配置修改与分解方法编写入口。主 Agent 的 common 交付两部分；Reviewer、Optimizer 制品在生成时内联公共基础，不含主 Agent 部分，也不加载 common。common 只保留进入即需要的内容：按步骤或条件才需要的内容由 reference 承载并在阶段或步骤的触发处读取；已由阶段、共享片段或 reference 触发的入口不在 common 重复登记。

          common SHALL 以英文陈述四项 Philosophy：结构化表达人类意图，使用户用更少注意力理解和决策，Agent 能据此编译产品；[Change](element:change) 的 Plan 约束本次约定、Delta 和当前模型确定目标，两者共同忠实表达确认意图，实质冲突阻塞实施；完整模型在各抽象层级表达关联与适用条件下的保证；Agent 忠实落实授权意图，现有代码只作实现证据。此处不使用第二人称，不承载存储或阶段步骤，不受 proseLanguage 覆盖。

          用户只加载 common 并表达阶段意图时，Agent SHALL 读取相应阶段 skill；直接加载阶段时补齐缺失 common，保留已选阶段。用户调用阶段 skill 即进入该阶段；Agent 自行加载阶段 skill（按描述匹配自动加载或只为查看规则）不改变当前阶段。阶段正文保留职责、动作、输入权威、停止/确认条件及输出交接，完整规则仅在负责的 common/reference 维护，入口保留触发和必要提醒。common 的阶段路由只给出阶段到 skill 的对应表、各阶段用途与定位规则，不以示例句列举意图说法；意图不能确定有后果的阶段选择时先澄清。

          skill 与 reference 中读取或加载 reference 的指令，含义为具备其完整当前内容，而不是重读；各入口不重复复用限定。同 Agent、同项目且指导仍有效可用时跨阶段复用；新 Agent、必要正文丢失或指导变化时取得所需内容。Reviewer、Optimizer 的公共依据来自其制品内联的公共基础，按同一复用规则判断所需 reference 是否可用，保留受托角色及权限，不选择用户阶段。主 Agent 已读不等于子 Agent 已读。缺少必需的 skill 或 reference 时报告为具体阻碍，不在缺少其指导时继续。

          #### 目标、流程与大输出

          公共基础 SHALL 用 Change goals 区分 Proposal 的改进成果和 Tasks 中按需安排的实施工作。其后的 Process guidance 允许说明具体理由后调整推荐流程，但必须遵循确认意图、用户授权、角色写入权限、适用门禁与协议格式。

          common 主 Agent 部分的 Decisions 小节 SHALL 定义 Decision tiers，所有阶段在让用户参与前先对每个待决事项分级；各阶段引用该分级，不另行维护判定标准或问法：

          1. 用户裁决：会改变用户已确认的意图（无论在 Semantic Model、Record 还是本次对话中），或第 2、3 类都无法确定。Agent 以用户熟悉的说法依次说明它涉及什么、为何出现、所涉现有约束为何被引入、当前状态（有助时举例）、各选项及后果与推荐，其中包含经工具、子代理或 Review 获知而用户尚未看到的信息、省略已说过的内容，一次只问一个聚焦问题；同一决定影响多项发现时一并说明；用户回答前不把该选择当作已定。
          2. 可推导默认值：能从用户已表达的内容（含最初请求）、已确认约束或常见做法明确得出。Agent 自行决定，并在推导出后的下一次回复中连同推导依据呈现；可多条一并呈现，存在下一个用户裁决问题时与其一起呈现，不为此单独停下等待，也不留到 Design Summary 统一说明。用户回复时未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。用户已表达的偏好与要求不再重复询问；已确认意图能确定答案时，不请用户修正 Agent 自身的错误。呈现不替代第 1 类所需的确认。
          3. 事实：项目证据或实验能得出，包括现有内容是什么，以及在决定依赖它时，它为何被引入、该理由是否仍成立。引入理由说明当时有什么需要，以及引入这项内容如何满足该需要。建议去留时须能指出支持当时需要及满足方式的证据；证据不足时说明缺哪项事实，不据此推荐。先查证或实验，仍无法确定时才询问用户，并指出缺少的事实。

          common SHALL 规定：预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），先写入文件，再只读取所需部分（如失败项、汇总统计或相关片段）。该规则在公共基础中，适用于所有阶段及内联公共基础的 Reviewer、Optimizer；Experimenter 不加载 common，由其角色内容直接规定同一规则。


          #### 配置与模型读取

          common 公共基础 SHALL 包含配置使用核心和 `xirang config project --select context` 入口：加载后读取项目背景并原样遵循其含义、Markdown 与多行内容，同项目当前内容未变可复用，自行修改、换项目或上下文丢失后重读；不重解 raw YAML；hook 内容只在其点生效，每个点的位置给出自身读取指令，CLI 结果携带 hooks 内容时按该点的指导遵循，作为内置指导的附加要求。写制品才需要的 proseLanguage 与 canonical tokens、配置与指导不写入制品由 `.xirang/references/configuration/use.md` 承载；主 Agent 在编写或修订 Change 制品、Record、Candidate 单元或其他受工作流管理的文档前读取它，Propose、Snack、Build 在写作入口保留读取提醒。Apply、受托改进的 Optimizer 与 Archive 在撰写提交说明前以 `config project --read git.commitGuide` 取得指导；隔离与合并配置由 Git 扩展内容自行读取。生成指导中的 `xirang config project --select` 查询一律不带 `--json`；`--read decomposition`、`--read reassessment`、`--read optReassessment` 与 `--read git.commitGuide` 分别读取指向文件。

          用户请求修改配置时 SHALL 按需加载项目根 `.xirang/references/configuration/edit.md`，取得授权范围、长期/本次、字段选择、内容保留、重读校验与简短报告规则；此入口不授予只读角色写权限。

          模型导航 SHALL 按有限 search 候选、outline 整体层级、impact 局部影响和显式 identities 的 query/query --contract 展开。读取仅涵盖当前决策需要的对象，完整 Declaration/Contract 不摘要、不截断、不从名字或代码猜测。不批量 query 全部 impact 结果；snapshot 保留给必要全局诊断，默认 onboarding 不使用它。整体理解丢失时先恢复 outline，具体语义缺失时查询其 identity。各阶段与内联公共基础的角色在导航或解读 Semantic Model 前读取 `model/context.md`，由各自入口给出触发；Build 在概括已有模型与选择基线前同样读取。目标语义读取用 `model/expected.md` 的独立协议。Propose 在已有信息不足时按需取得，包括普通修订；Apply 实施准备、Reviewer 独立审查和 Optimizer 获取目标语义时固定触发。按需选读目标，不自行合并原文与差量。

          公共基础 SHALL 提供 `.xirang/references/cli/use.md` 的按需入口。面向 Agent 直接阅读的日常 CLI 示例省略 `--json`，保留 `--preview`、`--details`、`--history` 及其他决定范围的参数；需要程序处理时可选支持的 JSON 模式，不假定两种呈现逐字段相同。扩大读取前说明具体问题。并发只用于独立小查询，不输出过量原始嵌套 JSON。

          #### 分解与阶段工作

          Build/Explore/Propose/Snack 仅在形成或重组 hierarchy 时，按 `config project --read decomposition` 的输出取得有效方法；普通 Contract-only 工作不加载它。框架父子精化、同层单一维度、按需精化和用户授权纪律由 semantic-authoring 承载，项目方法决定具体分解维度；不要求每层机械等待确认。

          创建或修改项目方法时，common SHALL 路由到 decomposition-authoring 指导；方法是项目维护的独立 Markdown，通过 decomposition 选择。日常使用方法不预加载编写指南，不修改受管默认文件替代自定义方法。

          Build SHALL 确定探索范围与权威依据，编写 build.md 和四分区 Candidate，使用 candidate validate 并经用户确认提升；不依赖内部 Agent 可用性。Propose 对照当前意图审视已有承诺和实现，查清可能妨碍目标的约束及后果。Apply 按约定方案、目标模型及实际工作落实改进；有实施目标时依据其交付引用和 Verify 对齐，跳过项保留历史处置，修正按实际跟踪需要写入，具体测试工作由 Apply 决定。适用工作身份通过共享片段取得测试质量指导的读取条件，按需读取测试质量和语义写作指导，复用有效内容。

          实验路由 SHALL 由 `.xirang/references/experiments/routing.md` 承载：主 Agent 亲自执行需要用户实时参与的实验，输出无论大小都写入文件，只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 在运行或委派实验前读取它，Apply 在可行性问题需要实验解决时读取它；common 不包含实验路由。

          Snack SHALL 明确从既有实现创建或更新 Change。证据涵盖对话、工作树、暂存、HEAD 与指定提交或范围。对照完整意图与模型按需调和 Plan 与 Delta，保留准确内容和既有任务处置。说明未完成工作；完成且无目标时明确无目标。形成后校验并审阅，交接继续开发、先审查或直接归档的选择，先审查时一并交接覆盖已有实现的基线起点。

          #### 用户权限与回合推进

          common 主 Agent 部分 SHALL 以 `User authority and turn flow` 一节统一承载用户授权与行动规则，分为 Decisions、Authorization 与 Continuing and stopping 三个小节，各回答一个问题，不编号为顺序流程。阶段 skill 与 reference 删除被其覆盖的授权句，只保留本阶段特有的门禁与动作处的必要提醒（如 Build 的替换询问与 digest 确认）；Reviewer 也读取的 reference 中的授权句（代码退役的数据处置）保留在原处。

          Authorization SHALL 以原则判断，不逐条登记动作：超出用户授权范围的动作及独立授权动作——任何模式的归档、提升 Candidate——以及在当前工作内无法撤回或影响超出当前工作的动作——替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent——须先取得用户的明确同意。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有确认保留（Build 提升前的 digest 确认、交付缺口须获知情批准、放弃须用户明确选择）。Agent 自行加载阶段 skill 不改变当前阶段。只为动作做准备、使其可行或提出它的情形不构成授权：确认设计、完成上一步、呈现选项。

          用户 SHALL 可随时以自然语言切换阶段，不要求当前阶段完成或产出被接受。遵循当前阶段的规则与职责。common 的 Stage entry SHALL 指导主 Agent 依据整体目标调查履职所需情况，按当前阶段职责和权限行动，将有价值的职责外发现交相应阶段或按 Decisions 提请用户处理，继续不受影响的工作。common 的 Continuing and stopping 统一指导主 Agent 在恢复工作或情况变化时，根据整体目标和当前证据决定复用、修订或重做哪些工作；请另一位 Agent 接续委派时，说明进展和下一步。各阶段保留适用的触发、准备、确认、校验与授权门禁。Authorization 只规定授权范围与边界，设计修改的决定权由 Decisions 与相应阶段的确认规则规定。对于同一个 Change，按 Explore → Propose → Apply → Archive 的顺序授权至用户指定阶段。范围内按需自由往返，超出范围先取得明确授权。多阶段计划按用户指定顺序执行，满足中间审阅与开始实施的阶段授权。限制和撤回优先，不延伸到其他 Change、Build 或 Snack。阶段转变和 Apply 内转入实验随下一项工作告知，不为告知单独停顿。

          common 不设受托子代理默认等待预算；没有明确提醒约定时，经过时间或一次等待读取超时不触发用户询问；明确约定时按约提醒。Continuing and stopping SHALL 适用于所有阶段：已授权工作做到其范围终点，包括完成该范围内用户要求的调整之后；进度随下一项动作报告，不单独发出只报进度的回复，没有工具调用的回复即结束回合；仅在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent，或已授权范围的输出完成时结束回合。

          #### 生成与验证

          skill 的 name、description、license、compatibility、metadata SHALL 写为合法 YAML 字符串，解析后保持模板值。源模板、工具投影与行为验证一致；不以自然语言全文、标题顺序或字节快照代替关键协议、门禁和禁止操作的验证。

          上下文优化 SHALL 先取消无必要调用和读取，再删无用回执与重复内容，再缩小范围，最后选择紧凑表示。相同任务目的和场景比较 stdout/stderr、文件读取及累计开销，未运行 tokenizer 不报告 token 节省；不把同量内容从 CLI 搬到文件当收益。行为比较控制模型和设置，覆盖重复及不同场景，检查产物、加载、暂停、返工、耗时与可得 token；必要语义或确认缺失属于回归。

          #### hook 读取指令

          生成工作面 SHALL 在 hook 表登记的每个显式读取位置写入一行 `Follow the output of \`xirang hooks --read <point>\`.`；空点也保留指令，读取结果为空。阶段 `.before` 与角色 `.before` 位于各 skill 与角色说明的入口位置；自查、Opt、主动读取的阶段 `.after` 与制品 `.before` 位于 hook 表登记的位置。仅因补齐 common 不重新选阶段，也不预读其他点的内容；同一点在同项目且内容仍可用未变时复用，读取失败报告，不伪称已加载。

          公共配置指导 SHALL 表述为：“Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes `guidance`, follow each entry as its point's guidance. Hook guidance adds to built-in guidance rather than replacing it.”
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          指导 SHALL 对实际缺口采用下列边界：缺少 context 不制造要求，查询失败报告且不伪称成功，不引入监听；无法读取配置选中的分解方法时停止结构工作，不替换方法。阶段按 CLI 在当前入口报告的状态与可用来源行动。常驻指导不分阶段铺陈首建流程，不要求为判别首建额外运行检查或加载专项说明；已有对象按需读其 Formal 原文，新增对象的目标取自已确认设计和 Change，不向 Formal 索取不存在的原文。已有模型损坏时，只读探索可声明限制并使用部分证据，编译或写入语义的工作不得视为空基准。

          来源或目标变化、相关 drift、状态未知及上下文丢失 SHALL 触发所需当前依据重读；普通阶段复用不取消 Record、模型、配置、Git 或 Quality 检查。读取输出被截断时缩小或分批取得缺失内容，不能当作完整证据。缺少实质用户决策时停在适用确认点，已进入阶段不代表获得决定授权。生成 frontmatter 含特殊字符时必须仍可解析，不能以表面无引号文本假定正确。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 受托任务的提醒由用户约定
            body: 用户明确要求「十分钟后告诉我」时，主 Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。
          - name: 双向入口不循环
            body: 只加载 common 后说“进入 Explore”：加载 Explore。直接加载 Explore 且 common 缺失：补读 common 后继续 Explore，不重新路由或要求用户手动补调。
          - name: 阶段复用与新 Agent
            body: 同项目从 Explore 到 Propose，公共指导仍有效则只补新增需求；新委派的 Reviewer 从其制品内联的公共基础取得公共依据，不加载 common，保持只读角色。
          - name: 配置按需消费
            body: 进入 Explore 后读取 context，不无条件加载 Git 扩展内容、提交说明指导或 `configuration/use.md`；首次编写受工作流管理的文档前读取 `configuration/use.md`；用户请求修改配置才加载 edit reference。
          - name: 分解方法与缺口
            body: Contract-only 修改不读分解方法；结构工作取得配置路径后文件不可读，则停止该工作；用户创建方法时加载编写指南并保存独立项目文件。
          - name: 渐进模型读取
            body: impact 返回多个身份时，只 query 当前判断需要的完整语义；整体上下文丢失时恢复 outline，输出截断时取得缺失内容，不用旧摘要补猜。
          - name: Snack 证据和条件调和
            body: "仅有 staged 变更时也能定位影响；制品与实现、模型一致时不重写，缺失语义时形成 Delta；保留任务处置，工作已完成且没有目标时声明 `## Goals: none`。"
          - name: 合法 Frontmatter
            body: description 含 sync:、双引号或换行，在 setup/update 交付的 YAML 中可解析，字段值与原模板语义一致。
          - name: 直接入口与跨阶段隔离
            body: "`propose.before` 与 `apply.before` 有内容时，直接进入 Propose 读取 `propose.before`；从 Explore 切换 Apply 时读取 `apply.before`，不沿用 Explore 执行规则。common 的 context 可以复用，已确认的设计决定继续交接。内部 Reviewer/Optimizer 保持受托角色，不读取 `apply.before`。"
          - name: 随时切换阶段
            body: Propose 展示草稿后用户要求“开始实现”，进入 Apply 并执行入口核对。Apply 中用户明确批准取消优先于重试的修改后，转 Propose 更新记录和相关目标，随后恢复 Apply。用户对已呈现的读法作出裁决即已批准该修改。仅在 Explore 中确认“取消优先”不授权实施。
          - name: 实施请求覆盖必要前序阶段
            body: Explore 中用户明确说“实施”，Agent 可先经 Propose 形成就绪的 Change，再进入 Apply，不再要求同意阶段计划。仍须披露默认超时的依据、位置和非阻塞警告，涉及扩大范围的决定仍要询问用户。
          - name: 阶段转变告知随工作发出
            body: |-
              用户已点名“propose 然后 apply”，Propose 完成：Agent 告知进入 Apply，并在同一回复中发出 Apply 入口核对的工具调用；只有文字告知、没有后续工作而结束回合，不通过。

              Apply 中无头登录失败：Agent 告知转入方案实验并在同一回复中开始实验，不停下征求同意。实验表明需要重新设计、Agent 判断应回到 Explore 时，随探索工作告知转入 Explore，不另行征求切换许可。
          - name: 决策分级
            body: 一批待决事项中，“是否扩大到另一个子系统”属第 1 类，一次只问这一个问题并附推荐；“同时只开一个验证窗口”可从已确认约束推出，属第 2 类，Agent 自定并在该问题所在回复中附依据一并呈现，不单独停下；“某接口是否返回所需字段”可由查询或实验得出，属第 3 类，先查证而不询问。用户回答第 1 类问题而未对推导提出异议：该推导记录为 Agent 推导，不标为用户确认；用户之后推翻时按新意见修正。
          - name: 成果不等于任务进度
            body: 工作面区分改进与实施目标。两个改进对应三个实施目标，即使目标全部勾选，若一项改进未达成仍不能判断完成。
          - name: 大输出写入文件
            body: 运行完整测试套件时，主 Agent 将输出写入文件，只读取失败项与汇总统计；Reviewer 运行测试、Experimenter 保存页面 dump 时同样先写入文件，只读取相关片段，不把完整输出读入上下文。
          - name: 读取指令不等于重读
            body: 同一 Agent 在 Explore 已读取 `records/use.md`，切换到 Build 时遇到“MUST read”该文件的指令：内容仍完整可用则直接复用；上下文丢失或文件已更新则重新读取。
          - name: Propose 渐进读取
            body: 进入 Propose 时只读取 skill 与所需公共指导；准备阶段发现影响目标的决策缺口而停止时，未读取 `propose/drafting.md` 或 `propose/closing.md`。准备通过后读取起草 reference 写制品，制品全部完成后才读取收尾 reference 执行完整一致性检查与校验。
          - name: Build 续做只读当前阶段
            body: 新会话续做一个已写完 Candidate、尚未校验的 Build：Agent 先判断处于校验与审阅阶段，只读取 `build/review.md`，不读取 `build/authoring.md` 或 `build/promotion.md`；审阅发现问题回到编写时才读取 `build/authoring.md`。
          - name: Apply 从完成判断续做
            body: 恢复时已取得整体 Review，所有发现和优化均已处置。按实际检出、基线、目标、两组进度、Git、Quality、Exchange 及已有证据核实后，直接从 `apply/output.md` 判断是否完成。无需重读实施、委派或优化指导。必要证据失效时补证，不能提前执行完成指导。
          - name: Apply 实施前读取实施指导
            body: 进入实施步骤时，即使不需要修改代码也取得 `apply/implementation.md`，可判断是否值得提前审查，不预读委派、评价处置和复审策略。自查发现修正后同一保证再次失守时，在再次编辑前取得 `quality/review-findings.md` 的复发指导；委派时才读 `quality/review.md`。
          - name: 首建指引不进入日常流程
            body: 在一个刚完成 setup 的项目，Agent 从正常模型查询取得继续探索的依据，在用户确认后记录设计；Propose 相对空基准形成完整 Change。新会话中用户加载 Apply 恢复时，经 `xirang expected` 取得经校验的目标后继续实现，不要求先 Build 或额外查阅首建文档。在另一个已有有效非空模型的项目执行相同阶段，Agent 不为识别首建多跑检查，日常输出和必读工作面不增加首建教程。
          - name: 内部角色只取公共基础
            body: setup 后的 Reviewer 与 Optimizer 制品包含 Philosophy、Change goals、Process guidance、Large output 与 context 读取，不含阶段路由与 `User authority and turn flow`，也不含加载 xirang-common 的指令；主 Agent 的 common 同时包含两部分。
          - name: 迁出内容按需读取
            body: 主 Agent 在 Explore 中只做讨论时不读取 `experiments/routing.md`、`configuration/use.md` 或 `implementation/coding.md`；需要委派可行性实验时先读取 `experiments/routing.md`；Apply 中可行性问题需要实验时同样读取该文件。同一会话中 Explore 与 Propose 先后需要仍然有效且已完整读取的共享语义写作指导时，直接复用。
          - name: 授权按原则判断
            body: |-
              - 在 Explore 或 Propose 中，用户只说“设计没问题”，未请求进入 Apply，也没有已同意的 Apply 阶段计划：确认设计，不开始实现；Agent 自行加载 Apply skill 不改变阶段。
              - 整个 Change 已就绪，用户调用 Apply skill，或说“进入 Apply，设计没问题”：完成入口检查后直接实现并推进到实施完成总结，不再索要开工确认。
              - 用户调用 Apply skill，同时说“先看看状态”：本次只做只读检查，不改项目。
              - Apply 内发生设计变更，先取得用户确认；完成获准的调整后继续到实施完成总结。实施完成但用户未请求归档：提示 `xirang-archive-change` 与 Change 名，不开始归档。Snack 中 Agent 提出跳过独立审查直接交付的选项，用户选择前不执行归档。
          - name: 配置查询不带 --json
            body: common 读取 context 使用不带 `--json` 的 `config project --select`；`--read decomposition`、`--read reassessment`、`--read optReassessment` 与 `--read git.commitGuide` 入口读取指向文件。
          - name: 固定生成读取指令
            body: 仅启用 Git 扩展且项目只配置 `apply.after` 时，update 后 Apply 入口有 `apply.before`，输出指导在判断完成后、总结前有一条 `apply.after` 读取指令。Explore 入口、`explore/summary.md`、Reviewer 说明与 `artifacts/design.md` 中各有本处指令，合法空点返回空。
          - name: 判断旧约束去留前查清引入理由
            body: Reviewer 指出验收案例“超过设定的等待预算就询问用户”与工作面不一致，是否保留它取决于它为何存在。Agent 先查到该规则由旧 Verify 提交 186485199 改写而来，来源是外部工具 `TaskOutput` 单次最多阻塞 10 分钟的读取上限，超时后任务仍可能正常运行，来源规则只要求终止任务须询问用户；然后才提出选择。第一次提问即区分并说明后果：单次等待读取超时不代表任务失败；终止受托任务须用户同意。未约定提醒时，首次提问可以省略另约提醒的选项。已有明确约定时按约提醒。用户无须追问“为什么要设置这个等待时间”。来历不影响去留判断的约束不追溯历史。
          - name: 建议精简委派前核对原字段的引入场景
            body: 审视历史协议时发现主 Agent 两次漏传 Optimizer 的 `changeDir`。提出精简建议前，先查清工作树隔离为何需要这个字段，再核实仅有原始 `projectRoot`、Change 名和编号时，是否能从委派上下文定位实际实施目录。判断是否保留“测试须足够快”的门禁时同样先查清来历。
          - name: 履职所需的调查与行动
            body: Apply 在处理导出缺陷时发现目标中两条承诺冲突。查实影响后，需裁决的取舍交用户，设计修订交 Propose。独立的导入修正仍可继续。Propose 返回时复核整个 Change，就绪后再恢复相关实施。
          - name: 无实施目标的审查
            body: Snack 形成的 Change 明确无实施目标，用户选择先审查。通过计划与目标模型核实累计范围和实际改进后进入委派，无需起草虚构目标。直接从委派步骤恢复时也能取得共享 Guarantee check。
      - name: 阶段指导渐进开放
        body: |-
          阶段指导 SHALL 按“何时需要”渐进开放，而不只看“终将读取”：只有进入该阶段即需要、且仅该阶段使用的内容并入阶段 skill 正文，避免先读 skill 再为必读正文另读一次；同一阶段内后续步骤（包括每次必经的固定线性步骤）或特定条件才需要的内容拆为 reference，进入阶段时不读入当前步骤用不到的规则，skill 在该步骤或条件的触发处说明读取哪份 reference，处于前一步骤时不读取后续步骤的 reference；多个阶段共用的内容保留为 reference，不并入任何一个 skill。规则长短或是否详细本身不决定拆分，同一完整规则不在 skill 与 reference 两处维护。执行者所需的规则放在执行者实际读取的位置，不要求其翻阅其他阶段的写作指导推断自身职责；执行侧已有的规则不再复制。

          | 阶段 | skill 正文 | 按步骤或条件读取的 reference |
          |---|---|---|
          | Explore | 入口与边界、设计循环（Design loop）、已有 Change 的捕获 | 准备输出 Design Summary 时读 `explore/summary.md`（总结关口与交接）；运行或委派实验前读 `experiments/routing.md` |
          | Propose | 读写权限、决策分流、准备和 Change 身份 | 信息不足时按 `model/expected.md` 读取目标。已有 Change 读取 `propose/revision.md`。新建或复杂修订在准备通过后读 `propose/drafting.md`，完整草稿完成后读 `propose/closing.md`。需要返回探索时读 `explore/return.md` |
          | Build | 准备：开头说明、设计输入、Guardrails，以及第 1–6 步（查找记录、检查已有 Candidate、选择探索范围、选择子 Agent 模型、初始化、写 build.md） | 编写读 `build/authoring.md`（第 7–10 步，含模型记法）；校验与审阅读 `build/review.md`（第 11–13 步，含复制记录到 Candidate）；用户确认后读 `build/promotion.md`（第 14–15 步） |
          | Snack | 确定 Change、核对实现与确认目标、结合模型判断影响 | 确定影响范围后读 `snack/reconcile.md`，调和制品、自检与交接 |
          | Apply | 准备与恢复、基线、实施和整体 Review 的进入条件、受托角色定位及流程交接 | 需返回探索时读 `explore/return.md`。进入实施步骤时读 `apply/implementation.md`，由此取得提前局部审查的条件；使用任务文件时读 `artifacts/tasks.md`。实施、修正与委派前自查按需读 `implementation/coding.md`，实验前读 `experiments/routing.md`。实际委派读 `quality/review.md`，处理评价或自查发现同一保证再次失守时读 `quality/review-findings.md`。优化读 `quality/optimization.md`。处理评价和优化的步骤分别在判断修正或优化后复审时读取 `reassessment` 或 `optReassessment`。委派输入与导入操作按需读 `quality/cli.md`。判断完成、总结与交接读 `apply/output.md`。 |
          | Archive | 选择 Change 与模式、核对交付缺口和审查情况、取得知情授权、运行归档、按实际成功结果处理提交及报告 | 用户明确要求放弃时读 `archive/abandon.md` |

          Propose 准备阶段因决策缺口停止时 SHALL NOT 读取起草或收尾 reference。Build 常跨会话续做：续做时 skill SHALL 先判断当前所处阶段，只读取该阶段的 reference；审阅发现问题回到编写，等待用户确认前不读取提升 reference。Apply 续做从首个尚未完成的适用步骤开始，可直接进入审查、处置、优化或完成判断，Review and Opt subagents 因 Review 与 Opt 共用而留在 skill 正文，授权后推进至输出步骤由 common 的回合推进规则提供，使任一入口都具备这些规则；实施纪律只在实施循环中需要，不留在 skill 正文。common 只保留进入即需要的公共内容，其余按步骤或条件迁出为 reference；Reviewer、Optimizer、Experimenter 内部 Agent 制品各保持整份，其中 Reviewer、Optimizer 内联公共基础，并按工作条件读取共享 reference。

          Apply 在核对现有行为与计划和模型承诺后、选择实现方案前，在同一决策点分别判定诊断与代码退役的触发条件。只读取当前证据满足条件的指引；两项都不满足时不读，出现改变当前任务判断的新证据时重新判定。

          已有缺陷报告、观察到需调查的缺陷或出现意外操作失败才读取 `debugging/diagnosis.md`。为尚未实现的目标写出的预期红灯不触发诊断，包括验证 v1 应被拒绝的测试。若退役开始时没有诊断触发条件，则不读取诊断指引；途中出现意外故障时再读取。

          现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么时，在选择实现前读取 `implementation/code-retirement.md`。委派前按共享 Guarantee check 自查实际受审工作。Reviewer 有独立的退役指导入口。

          阶段转换处 SHALL 有明确的读取指引；skill、内部 Agent 制品与 reference 中出现的每个 `.xirang/references/` 路径都指向交付集合中存在的文件，且每份交付 reference 至少被一处引用。可达性按每个阶段与内部角色入口分别判断：入口所需的 reference 须能从该入口自身的指导及其读取的 reference 到达，不以其他阶段的引用代替。
        acceptanceCases: []
  element:snack:
    declaration:
      identity: snack
      kind: element
      parent: implementation-first-path
      title: Snack
      definition: Snack 是从已有实现出发调和完整 Change 的活动。它对照用户意图、当前模型和实现证据识别实际影响、已有成果和缺口，衔接后续开发、规划、独立审查或收束。
    sections:
      - name: 对照模型与实现证据识别影响
        body: |-
          Snack SHALL 从已经发生的项目实现出发，经 CLI 查询 Elements、Relationships 与 Element Contracts，结合会话、工作区、暂存区、HEAD 和用户指定的差异等适用依据，分别识别 Contract 与结构影响。

          只有已确认意图和实现证据足以确定稳定概念身份与边界时，才可创建或修改 Element Definition。文件名、类名、符号、调用关系或实现移动本身不能证明 Declaration 改变。目标语义仍有歧义时，标出未决内容并取得用户裁决。
        acceptanceCases: []
      - name: 移交验证与收束
        body: Snack SHALL 在 Formation 内完成必要审查与确认，报告实际差量与剩余问题。形成完整 Change 后，询问用户是否跳过独立 Review 直接归档，或先审查、继续开发。选择先审查时交接已有实现的范围和基线依据；选择直接归档时交接用户的明确决定和实际进度。完成形成审查不代表已取得独立评价。
        acceptanceCases: []
      - name: 按证据调和制品
        body: Snack SHALL 读取已有完整计划和差量，按确认意图、当前模型和实现证据补齐缺失、修订过时或矛盾的制品，保留仍准确及无关内容。区分实现事实与意图，核对既有结构及各层长期承诺。任务文件保留已有工作和处置；工作完成且无目标时明确声明无实施目标。发现缺口保留原目标，说明剩余工作，不自行规划或宣布完成。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 核对调和范围和交接依据。
        acceptanceCases:
          - name: 既有实现同时改变两个机制
            body: 已有实现分别改变导入校验和导出排序，目标均已确认，提案已一致。Snack 保留提案，按需更新设计，以各自的 Section 表达两个独立机制，在对应 Contract 的验收区保留场景，无遗留工作或既有目标时在任务文件声明无目标。
          - name: 文件移动与概念改变
            body: 仅移动解析器并重命名实现符号，职责边界未变，不产生 Declaration 差量。若实现证据还可对应两个不同的职责边界且目标未定，标出歧义、等待用户确认，不从新文件名推断归属。
          - name: 形成审查和独立评价
            body: 完整计划和差量已与既有实现相符，用户确认形成结果，尚未选择下一步。此时可提供交接选择，不能据此宣布已有独立评价或执行归档。
          - name: 四个入口完成三个
            body: 用户要求统一四个 CLI 入口，只完成三个。指出第四个入口的缺口，既不缩为三个也不声明无工作或代拟第四项任务。用户可继续开发再调和，或转 Propose 安排。
  element:snack-workflow:
    declaration:
      identity: snack-workflow
      kind: element
      parent: snack
      title: Snack Workflow
      definition: Snack Workflow 是实现先行的调和协议，规定如何选择 Change、核实实现证据、判断语义影响、调和制品、自检并交接用户选择。
    sections:
      - name: Snack 条件式 reconcile artifacts
        body: |-
          Snack SHALL 默认创建新的 Change，并 SHALL 仅在用户明确要求修改当前或已有 Change 时更新已有 Change。更新前 SHALL 阅读完整 Change Plan 与 Semantic Delta，只补齐缺失或修订过时、不一致的内容。

          - **默认创建新 Change**

            - 用户调用 Snack 且未明确要求修改当前或已有 Change
            - Snack SHALL 从 implementation evidence 拟定新的 kebab-case Change ID
            - SHALL 使用 `xirang list` 确认该 ID 未被占用
            - SHALL 执行 `xirang new change "<name>"`
            - SHALL 依据意图和证据形成所需制品

          - **Implementation evidence 无法形成清晰 ID**

            - 用户未提供 Change ID 且 implementation evidence 无法形成清晰的新 ID
            - Snack SHALL 询问用户提供 Change ID
            - SHALL NOT 猜测 Change ID

          - **明确更新已有 Change**

            - 用户明确要求修改指定的已有 Change
            - Snack SHALL 使用该 Change ID 进入更新模式
            - SHALL 先读取已有 artifacts
            - SHALL 保留 unrelated human-authored content

          - **明确更新当前 Change 但未命名**

            - 用户明确要求修改当前 Change 但未提供 Change ID
            - Snack SHALL 使用 `xirang list` 解析唯一 active Change
            - active Change 为多个或不存在时 SHALL 询问目标 Change

          - **新建 Change ID 已存在**

            - 默认新建模式拟定或接收的 Change ID 已存在且用户未明确要求更新
            - Snack SHALL 停止并要求不同的 Change ID
            - SHALL NOT 将已存在的 Change ID 本身解释为更新意图
            - SHALL NOT 更新该已有 Change
            - SHALL NOT 自动生成替代 ID
        acceptanceCases: []
      - name: Snack 收集多源代码证据
        body: |-
          Snack SHALL 将 conversation context、working-tree diff、staged diff、HEAD diff 与用户指定 commit/range 组成 evidence union。`git diff` MUST NOT 被视为唯一 evidence。

          - **自然语言 range**

            - 用户用自然语言指定 commit、branch 或 range
            - snack SHALL 将其解析为 evidence selector
            - SHALL NOT 将其当作 CLI flag
        acceptanceCases: []
      - name: Snack 定位当前架构上下文
        body: |-
          Snack SHALL 使用 Formal Semantic Model 的 Project Root、stable elements、abstraction/refinement hierarchy、Element Contracts 与 semantic relationships 定位 context。CodeGraph 或 `rg`/`read` 仅提供 current implementation evidence。

          - **Mechanical evidence 不创建 semantic facts**

            - code 出现 file、symbol、export、import 或 call change
            - SHALL 作为 implementation evidence
            - MUST NOT 直接创建 element、containment 或 relationship

          - **不确定 mapping**

            - code 无法唯一映射到 stable elementId 或 Contract owner
            - SHALL 在写入依赖内容前按决策规则解决实质疑问
            - MUST NOT 按文件名或固定层级 pattern 猜测
        acceptanceCases: []
      - name: Snack 执行一次自检
        body: |-
          Snack SHALL 运行 `xirang validate --change "<name>" --preview` 校验整个 Change。依据实现证据与用户决定判断警告的实际影响。确需修正且属于本职责的问题按制品指导修复一轮、复检一次。保留已有任务及处置；超出职责的问题报告给责任方，不为消除警告生成或修改任务。

          无 ERROR 时对照实现证据和已授权意图审阅完整计划与最终生效差异，即使语义差异为空也核实实际改进。若出现依据不支持的操作，修正职责内相应制品，不编辑只读预览。汇总实际 Contract 与结构操作，说明最终校验结果、代码推导和未解决问题。影响目标的决定未解决或校验仍有错误时，报告缺口，不把调和当作已经完成。
        acceptanceCases: []
      - name: 仅对已授权结构 reconciliation 应用拆分指导
        body: |-
          Snack Workflow SHALL 仅当 conversation context、Formal Semantic Model 与 implementation evidence 共同证明本次已发生实现需要新增或重组 durable hierarchy 时消费 normalized `decomposition`。拆分指导 SHALL 帮助形成目标结构，SHALL NOT 将文件、symbol、import 或 call 变化直接提升为 Element 或 containment。

          - **已发生实现包含结构变化**

            - 授权证据明确要求新增 Element 或改变 hierarchy
            - Snack 使用配置的方法或调用配置的 skill 形成目标 sibling set
            - 仍以 Formal Semantic Model 与用户意图确定 stable identity 和边界

          - **实现移动但结构语义不变**

            - code 只发生文件移动、重命名、import 或调用重排且 durable graph facts 不变
            - Snack 不调用 decomposition skill
            - 保持已有结构

          - **拆分结果无法由证据授权**

            - 方法或 skill 建议的结构超出已发生实现和用户授权
            - Snack 不写入该结构
            - 标记需要用户确认而不借机重排 Formal 模型

          - **custom skill 不可用**

            - 已确认需要结构 reconciliation 但配置的 skill 找不到或调用失败
            - Snack fail closed 并报告逻辑名称
            - 不生成猜测性的 hierarchy Delta
        acceptanceCases: []
      - name: Snack 使用制品定义先行写作
        body: "Snack SHALL 依次调和 `proposal.md`、`design.md`、Semantic Delta 和 `tasks.md`，按共同的 Definition、Guidance、Template 与写入策略处理。保留已有任务和处置；工作已完成且未记录实施目标时写 `## Goals: none`，不追补已完成目标。"
        acceptanceCases: []
      - name: 已有实现的交接
        body: |-
          调和完成后，Snack SHALL 询问是否跳过独立 Review 通过 `xirang-archive-change` 直接交付。用户明确选择此项即已要求跳过并授权归档；交付前仍须核实其他需确认的情况。也可选择先经 `xirang-apply-change` 取得整体 Review，或继续开发后再调和。

          先审查时，Snack SHALL 依据实际实现范围确定起点并交给 Apply。首次记录基线在实际实施检出选定后、转移提交之前完成。已有提交包含实现时，使用 `xirang quality baseline "<change-name>" --base <commit>` 指向实现开始前的提交。只有未提交实现时，沿用提交前的 HEAD。在尚未写隔离记录的 linked worktree 中还须传入 `--exchange-root <sourceRoot>`，以便 Exchange owner 写入原始项目根，而 identity 保留在实施检出的 Change 目录。另有待纳入的未提交工作时须经用户同意，保留选定起点并使用 `--include-dirty`。无法确定实现起点时先查证，必要时请用户裁决。

          送审提交须包含完整 Change 和实际实现。即使任务文件声明无实施目标，Reviewer 也从提案识别各项改进，结合约定方案与目标模型核实成果。需要持续跟踪的修正由 Apply 按任务规则处理。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 区分实际形成方式、授权和实施范围。
        acceptanceCases:
          - name: 创建与再次调和
            body: 已完成的 `demo` 无待安排工作，创建完整计划及相应差量，在任务文件声明无目标。再次调和时保留已有 R1 与处置、目录内无关文件；调和原由 Propose 形成的 Change 时保留已有 Goals。
          - name: 选择直接交付
            body: 用户在 Snack 结束时选择跳过独立审查并直接归档。Archive 按已获授权继续，报告按用户要求跳过。若已有待办修正，仍须列明并就待办取得确认。用户只选继续开发时，不开始归档或委派 Review。
          - name: 已提交实现再转移
            body: A → B → C，B 和 C 已包含实现，另有用户确认纳入的未提交修改。用户选择先审查并使用 worktree。实际工作树在 C 上，转移提交 D 前以 `--base A` 和 `--include-dirty` 记录基线。D 含制品与转移的实现。转移后写入的隔离记录尚未提交时不能送审；该记录随 E 提交后，审查覆盖 A 到 E 的累计结果，不从 C 或 D 开始，也不把基线绑定到源检出。
          - name: 实现尚未提交
            body: 当前分支的 HEAD 为 A，全部实现尚未提交。用户选择先审查并同意纳入这些改动，基线记录 A。提交实现与完整 Change 后，Review 可覆盖这些改进，无须虚构实施目标。用户选择停止时保留现场，不委派。
          - name: 调和已有的跳过目标
            body: 已有意图先行 Change 的某 Section 只被已跳过的 G1 引用。Snack 核对实现证据与用户决定，保留 G1 的处置，不为消除警告改写 tasks。若另有职责内的差量格式错误，修复一轮并复检，说明实际预览和剩余问题；目标仍未确定时不宣称完成。
      - name: 实现证据与影响分析
        body: |-
          Snack SHALL 对照确认的改进目标检查已有实现。缺口不能由代码倒推为范围缩小；用户可继续开发后再调和，或交 Propose 规划。区分事实与推断，重要推断在 Plan 中说明依据；写入前解决影响目标的实质疑问。

          从证据定位相关 Element，判断实现如何达成改进。结合意图辨别持久要求，逐层对照声明、契约及父级自身承诺，检查层级和关系是否足以表达职责，确定哪些模型对象的语义确实改变。只发生行为变化时无需虚构结构变化，只有实现变化时允许空 Delta。
        acceptanceCases: []
  element:task-decomposition:
    declaration:
      identity: task-decomposition
      kind: element
      parent: apply
      title: Task Decomposition
      definition: Task Decomposition 是 Apply 按需安排与细化目标和修正的实施纪律。它使每项待做工作有可检查的完成边界，区分实际验证与进度标记；不预定执行主体、调度方式或具体实现方法。
    sections:
      - name: 任务执行失败处理
        body: |-
          验证失败或缺少必要证据时，Apply SHALL 保持相应目标或修正待办。先查明实际失败或缺证的原因，按需诊断、修正和补证，只有实现与适用证据充分后才更新为完成。

          补充上下文时，Apply SHALL 使用 Change artifacts、formal Contracts、Semantic Model navigation 与当前 code evidence；MUST NOT 读取或要求 code-map，也 MUST NOT 使用已移除的 query navigation options。

          - **目标或验证方向不明确**
            - Apply 发现目标含糊
            - SHALL 先读取 proposal、design、目标语义、相关正式 Contract 与项目代码；使用 `xirang arch impact` 和针对性 `xirang arch query --contract` 查明语义，不因首次模糊立即询问用户

          - **项目上下文不足**
            - Apply 无法找到相关现有代码或测试
            - SHALL 获取实现证据，将探索转为当前目标的可验证步骤，不从模型猜 code paths
        acceptanceCases: []
      - name: 实施目标与验证方向
        body: |-
          Apply SHALL 结合目标语义、计划、项目约束和代码证据安排文件、顺序与实际验证。优先处理可推进的待办修正，再继续普通目标。安排目标时遵守用户明确要求的次序，无指定次序时依据实际依赖选择。每个未跳过的目标以所引承诺及 Verify 确定完成边界。修正未附引用或 Verify 时，以适用承诺和实际故障确定验证范围。

          修改实现或调整测试前，Apply SHALL 对照目标承诺与现状，从受影响行为追到负责的实现机制与责任边界，识别依赖、须保持的行为、独立与组合失效方式。按风险核对已有证据及缺口，选择局部验证和必要的入口组合验证，覆盖入口独有策略。依共享测试质量指导处置受影响的测试，以能暴露行为失守的结果判断是否达成。
        acceptanceCases: []
      - name: 修正与进度维护
        body: |-
          主 Agent SHALL 随实施维护任务。需要持续跟踪、跨步骤或可能跨会话的修正写入 Required Corrections，简单修正直接验证并提交。同因问题可作为一项处理。没有实施目标时在明确无目标声明后按需追加修正组，保留修正的进度、子项和跳过原因。实际修正和已有实现的改进目标分开判断。

          目标和修正可按需细化，父项是否完成根据实现及证据独立判断。经用户决定跳过的工作保留原因和历史依据；若跳过影响改进或约束须请用户裁决并按需经 Propose 修订。进度由任务记录，原始评价由 Quality 保存。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 区分实施目标、任务细化与已获得证据。
        acceptanceCases:
          - name: 用户未指定次序
            body: G1、G2、G3 依次列出，代码表明 G3 是 G1 的前置。没有指定次序时可先做 G3；用户明确要求 G1 先做时遵守其要求。
          - name: 同因修正与一次处理
            body: 两条发现源自同一解析器，涉及两个入口且需要跨步骤验证。主 Agent 可用 R1 跟踪两处，不为每条发现建任务。另一处仅需直接改正一个诊断字段且可以当场核实，直接修正、验证和提交即可。
  element:tasks-document:
    declaration:
      identity: tasks-document
      kind: element
      parent: change-plan
      title: Tasks Document
      definition: Tasks 是 Change Plan 中组织实施目标、完成依据与验证方向，跟踪工作、修正及处置的任务文档。实施目标是取得或验证成果所需的工作，区别于 Proposal 界定的改进目标，也区别于已取得的证据。
    sections:
      - name: Tasks 安排执行与验证
        body: |-
          每个完整 Change SHALL 有 `tasks.md`。从 Proposal 的改进目标出发，结合 Design 与适用目标模型确定尚需实施或独立验证的工作。实施目标可支撑多项改进，同一改进也可由多项目标完成。Delta 为空不表示没有工作，已有差量也不必然要求改实现。

          每个实施目标 SHALL 说明可核验结果，以下引用可组合且可重复，合计至少一条：

          - `Proposal: <改进目标名称>`
          - `Design: <方案、决定或约束>`
          - ``Contract: `<identity>` / Section "<title>"``

          引用须能定位实际交付的内容。另有且仅有一条 `Verify:` 说明如何判断该目标已完成，含相应的组合效果、迁移或保持条件；不重复或改写所引要求。没有合适的引用时先核实工作必要性及相应制品有无遗漏。Propose 不预排具体实施文件、测试操作、命令或普通技术次序。
        acceptanceCases: []
      - name: Tasks 按 TDD 闭环组织
        body: |-
          `tasks.md` 的每个目标 SHALL 有可理解的完成边界和验证方向；多个实现面共同交付同一目标时 SHALL 作为一个目标呈现，不按文件、组件、Section 或 Acceptance Case 数量机械拆分。任务仅在用户明确要求先后次序时 SHALL 按该顺序排列；该要求 SHALL 同时出现在 `proposal.md` 或 `design.md` 至少一处，若同时约束演进完成后持续成立的行为或数据状态，也 SHALL 进入相应 Contract。通常的技术实施顺序和依赖 SHALL 由 Apply 决定，不因任务排列被误认为用户要求。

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
          每个需要实施的 ADDED、MODIFIED 或 REMOVED Section SHALL 由实际交付它的未跳过目标以 Contract 引用。整 Element 移除需要实施且原有 Contract 时，至少引用一项 Formal Section。计划引用、修正、子项和跳过历史均不抵充该覆盖。一个目标可同时交付多个 Section；纯语义整理无需虚构工作。移除行为时 Verify 须说明如何确认该行为不再出现；责任迁移要核实保留的能力。

          Agent SHALL 核对遗漏，即使无实施目标或没有覆盖警告。覆盖计数不证明实施完成。
        acceptanceCases: []
      - name: Checks 按可观察行为组织
        body: |-
          Propose SHALL 只起草目标级任务；修订时保留适用的修正、细化及用户处置，无实施目标时保留明确声明，不为修正补造 Goals。Apply 直接解决简单问题；需持续跟踪、跨步骤或可能跨会话的修正写入 Required Corrections。同一机制的多项发现可合并为一项修正。Apply 可在普通目标或修正任务下增加一层子任务，以跟踪值得单列的实施或验证工作，不写执行日志。可以提及说明工作必需的文件、命令和验证动作。不要求细化、穷举或补录其他已完成工作；需再细分时拆为原父下的同级子项，不提升为新目标。

          完成须有实现和适用验证证据，不能从子项全部处置反推。Apply 按当前行为选择复用、修改、新增、删除或一次性验证，测试边界取决于风险而非条款数；不新增逐项测试日志。Reviewer 按可复现证据独立判断，不信任勾选或摘要。
        acceptanceCases: []
      - name: 任务与处置
        body: |-
          任务文件 SHALL 以 `## Goals` 及至少一项 `G<n>` 开始，无实施目标则以 `## Goals: none` 代替，二者互斥。任一布局后可接一个非空的 `## Required Corrections`，含至少一项 `R<n>`。两组顶层行均为 Markdown 复选框、组内唯一编号、冒号及非空具体描述，分别使用 `G<n>` 和 `R<n>`，n 为组内唯一的十进制数字编号，不允许前导零；两组可各自使用同一数字。修正的交付对象引用与单条 Verify 各自可选，提供时沿用目标的字段格式；缺少字段也须验证。修正不使用对象分类标签，单项可涉及实现和制品，不改变阶段写入权限。子项为父项下缩进的复选框和非空描述，无须编号或重复父项字段。

          任务与字段 SHALL 按 Markdown 列表节点和源码区间识别。只在实际列表项及普通正文中检查结构标记；正文中缩进错误的复选框、Proposal、Design、Contract、Verify 或 Skip 不得混入描述、验证内容或跳过原因。代码或注释内部的标记不产生任务、字段或缩进错误。

          [ ] 为待处理，[x] 为完成，[-] 仅适用于用户明确取消的工作，保留任务并在其下以 Skip: 记录非空简短原因。单独跳过子项也须有自身原因。取消整个父项时保留已完成子项，将待办子项同步标为 [-]，随父取消者继承父级原因；已做实现是否保留按调整后的目标判断。父项 [x] 或 [-] 时不得有待办子项；子项全部处置而父项仍待办合法。跳过不表示通过。若跳过会使改进或约束不能满足，须解决与用户意图的冲突，按裁决经 Propose 修订 Change；仅跳过不改变目标的验证或工具步骤时记录原因，仍按适用证据判断完成。

          跳过的任务保留原有各类引用、Verify 和 Skip 原因，字段格式及必填性不变。其引用仅用于追溯，不要求对应 Section 仍在当前或目标模型中，也不计入目标覆盖。待办和已完成项的 Contract 引用须能定位到当前或目标模型的 Section。单独跳过子项不改变父项引用的适用规则。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 两类任务 SHALL 适用以下处置。
        acceptanceCases:
          - name: 数字编号与示例边界
            body: G1 和 R1 可并存，G01、R01 即使单独出现也不合法，同组重复 G1 或 R1 均不合法。跨行代码或 HTML 注释中的 `- [ ] 示例` 后接普通说明仍不产生待办或报错。空 Skip 后的 Verify 若过度缩进而被 Markdown 并入同一段落，不能当作原因通过校验。
          - name: 整项跳过
            body: "`- [-] G3: 执行 Windows CI 验证` 保留目标引用和 Verify，另附 `- Skip: 用户确认本次无需 Windows CI` 时合法；删掉原因则非法。"
          - name: 仅取消一次验证
            body: "跨平台迁移 G1 下只列 `- [-] 执行 Windows CI 验证` 和 `Skip: 用户确认本次无需 Windows CI。`，无需补列 Linux 和实施工作。有充分其他证据时 G1 可为 [x]，否则仍 [ ]；不得宣称 Windows 验证通过或取消平台支持。"
          - name: 子项不是进度证明
            body: R1 的“检查其他迁移入口”拆为同级“检查导入入口”[x]、“检查恢复入口”[ ] 时 R1 仍待办；后者完成也不自动关闭 R1。
          - name: 父目标取消
            body: G2 提供配置导出能力：实现配置序列化已完成，实现文件导出、验证导出结果待办。用户取消 G2，父项 [-] 附“用户决定本次不再提供配置导出能力。”，三项为 [x]、[-]、[-]，后两者不重复原因；任一仍 [ ] 均非法。Propose 从目标中撤掉尚未实现的配置导出承诺。若 G2 原本只引用本次拟新增的「配置导出」Section，该 Section 在正式模型与修订后的目标中均不存在，保留原引用、Verify 和原因的 G2 仍合法。
          - name: 修正跨对象
            body: "`- [ ] R1: 统一配置迁移对空值的处理行为` 可同时涉及代码与制品。“修复配置迁移时特殊字符丢失的问题”可不附 Contract 或 Verify；缺一或两者皆缺均不免除实际验证。"
          - name: 已有实现只有修正待跟踪
            body: "已完成的实现声明 `## Goals: none`。Review 后跟踪 R1「修正导出逻辑并验证其他共用入口」、R2「处理配置迁移中的数据丢失问题」，追加修正组，二者可分别细化、验证或由用户明确跳过。删去无目标声明只留修正不合法。"
          - name: 重构不改变模型
            body: 四个入口原本都正确。G1 引用 Proposal「消除重复判定」与 Design「共享版本检测机制」，Verify 同时核实四处共用一套判定和原行为不变。只证明原 Contract 仍满足不足以完成 G1。
          - name: 真正没有目标
            body: "仅纠正模型概念且实现无须跟进时，`## Goals: none` 可为全部内容。若另有独立验证尚需完成，则列出相应目标。"
  element:tdd-checkpoints:
    declaration:
      identity: tdd-checkpoints
      kind: element
      parent: apply
      title: TDD Checkpoints
      definition: TDD Checkpoints 定义 Apply 在实现目标和处理修正时执行的测试质量检查点：共享测试品质、接口可测试性与 Mock 边界，确保 Apply 添加或更新的测试可重复隔离、锁行为不锁结构、失败原因单一，并在添加或更新测试、修改行为前约束可测试性与 Mock 边界。它约束已选择的测试如何写，不决定某种情况是否需要持久测试；可信证据与持久测试取舍由证据与测试质量指导承担。
    sections:
      - name: 接口设计可测试性检查
        body: |-
          Apply SHALL 在改变行为前评估接口是否可测试：外部依赖能否注入、结果能否观察、职责是否可分离。难测时先识别原因，仅当接口设计确实造成该问题时才调整接口，不以内部 mock 或结构耦合断言掩盖问题。

          - 隐式全局依赖确实妨碍公共行为验证时，改善注入或观察边界；公共接口已能验证时，不因跨步骤验证缺失而强制重构。
        acceptanceCases: []
      - name: 测试质量标准验证
        body: |-
          Apply 主 Agent 在为目标或修正添加或更新测试后、运行相应验证前，MUST 验证测试符合共享测试品质：可隔离重复；通过公共接口锁行为、不锁结构；一条失败对准一个行为原因。Agent SHALL 核实前置条件确实到达目标机制，断言能区分预期结果与可能的错误结果，并按共享指导核实其独立保护价值与边界。效果相当时优先简单、局部、快速的检查。若测试违反质量标准，Agent MUST 修正后再运行相应验证。测试慢本身不要求重写。

          - **跨平台安装回归**

            - 跨平台安装缺陷只有真实安装才能发现，且回归保护值得长期维护时，保留真实安装测试，即使运行较慢。

          - **按失效方式判定重复**

            - 同一结果由不同入口产生，已有检查无法发现另一入口绕过必需策略时，须保留该入口的有效证据。
            - 同一行为与失效方式已有充分保护时，不重复添加。按实际职责组织测试，历史文件位置不决定归属。

          - **私有方法测试失败**

            - Master Agent 编写的测试直接调用私有方法或访问内部状态
            - Agent MUST 重写测试，改为通过公共接口间接验证该行为

          - **内部 mock 检查失败**

            - Master Agent 编写的测试 mock 了项目内部的类、模块或函数
            - Agent MUST 重写测试，移除内部 mock，改为真实调用或重构接口

          - **独立行为才拆分测试**

            - Master Agent 编写的测试在一个 `it()` 块中验证了两个独立的用户行为
            - Agent MUST 拆分为两个独立测试

          - **同一行为不因多句规格拆分**

            - 多个 Acceptance Case 或规格句子描述同一行为与同一失败原因
            - Agent 可用一条测试覆盖
            - SHALL NOT 仅为对应每句话而拆分 `it()`

          - **重构存活性检查**

            - Master Agent 编写的测试仅依赖公共接口和行为契约，不依赖实现细节、文档排版或模型散文
            - 该测试被标记为可在重构后存活，Agent 继续运行相应验证

          - **公共接口测试通过**

            - Master Agent 编写的测试通过调用公共方法并验证返回值或可观察副作用
            - Agent 继续运行相应验证

          - **单一失败原因通过**

            - Master Agent 编写的测试虽有多个 `expect()` 调用，但都在验证同一个用户行为的不同方面（如返回对象的多个字段）
            - Agent 继续运行相应验证

          - **变异思考实验失败则重写**

            - 翻转关键比较或删除关键状态更新后，测试仍会通过
            - Agent MUST 重写断言，使该合理行为变异失败
            - SHALL NOT 仅断言对象不为 null 或文本包含某句说明性措辞
        acceptanceCases: []
      - name: Mock 边界约束强制
        body: |-
          Apply Master Agent 在实现目标与验证行为时，MUST 强制执行 Mock 边界约束：Mock 仅限系统边界（外部 API、数据库、时间源、文件系统）；禁止 mock 内部类、模块或项目控制的协作者；使用依赖注入模式将可 mock 的系统边界作为参数传入。若实现需要 mock 内部代码，Agent MUST 停止实现，重构接口以接受该依赖为参数。


          - **外部 API mock 允许**

            - Master Agent 实现代码需要调用外部支付网关 API
            - Agent 允许在测试中 mock 该 API 客户端，并通过依赖注入传入

          - **内部模块 mock 拒绝**

            - Master Agent 实现代码需要调用同项目的另一个服务类
            - Agent MUST 拒绝 mock，改为在测试中使用该服务类的真实实例

          - **内部协作者 mock 拒绝触发重构**

            - Master Agent 发现实现需要 mock 内部类才能测试
            - Agent MUST 停止实现，重构接口将该内部类作为参数注入，然后继续

          - **数据库 mock 允许**

            - Master Agent 实现代码需要查询数据库
            - Agent 允许在测试中 mock 数据库连接或使用测试数据库

          - **时间源 mock 允许**

            - Master Agent 实现代码需要获取当前时间戳
            - Agent 将时间源（如 `() => Date.now()`）作为参数注入，允许测试传入固定值

          - **文件系统 mock 允许**

            - Master Agent 实现代码需要读写文件
            - Agent 将文件系统操作（如 `fs` 模块包装）作为参数注入，允许测试 mock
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

          Section 的划分以可独立演进的机制为依据。单项与批量校验 SHALL 不因正文长度产生拆分建议或任何诊断；结构和正文规则仍独立适用。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          任一源模块失败，整体 SHALL 失败，报告出错模块和位置，其余可解析内容仍可用。显式 `--preview` 可呈现确实可计算的部分，并以 `preview.complete: false` 与原因标明不完整，文本首行写明预览不完整；默认只报问题。Error、warning、info 指向源文件和结构化位置；错误给出可执行的修正指引（期望结构、示例标题和适用命令）。缺必要章节给出最小规范骨架并指向共享写作 reference。缺正文或必需关键词，说明 Section 自身需要什么正文并给出合规示例。

          - 重复新增建议用 MODIFIED；修改不存在的 Section 报其名并建议 ADDED；宿主不存在时说明不能修改。删除不存在的 Section 报错。非法 RENAMED Sections 报 `UNSUPPORTED_OPERATION`，提示先 REMOVED 旧标题再 ADDED 新标题。
          - 显式 Change 不存在或已归档时报告 unknown active change，不校验其他 Change。引用未知 Element 时指出 Delta 路径和语义错误，不改 Formal。
          - 四分区没有 Semantic Delta 源单元时，有 `.delta-noop` 才豁免无差量错误；无标记则报告 `No deltas found` 类错误并说明允许的 Section 操作。仅含导航占位的 Element 单元须与 Formal 声明一致；该单元可通过校验但不产生语义操作，无需 `.delta-noop`。

          已绑定记录无法安全读取、格式非法或结构不一致时，对应 Change SHALL 校验失败，诊断标明来源。结构冲突给出对象 identity、字段及预期与实际差异。无有效目标时不得以局部编译结果证明一致。`--preview` 仍可显示可计算的差异，并按目标是否完整标明 `complete`。不得写回来源或结果。
        acceptanceCases: []
      - name: 选择、输出与预览
        body: |-
          `validate` SHALL 在允许交互的终端无参数时提示选择。JSON 模式、非 TTY、`--no-interactive` 或 `XIRANG_INTERACTIVE=0` 禁止交互；无选择时打印可用命令或 flags 并退出 1。唯一名称自动匹配；重名说明两类匹配、建议 `--type change` 或 `--type contract`，退出 1 且不执行。显式类型按指定类型处理；未知名称报告 not-found、给出可用的近似建议并退出 1。

          `--change <name>` 选择一个活动 Change。`--all` 批量检查全部活动 Change 和有 Contract 的 Formal Elements；`--changes`、`--contracts` 分别过滤类型，不包含 archive。批量有界并发（默认约 6）。非 JSON 模式无问题且未请求预览时两条流均为空，问题写 stderr。JSON 将各对象的 id、type、具体问题、可用位置和适用行动汇入 `diagnostics`，保持对象归属，不输出逐项通过回执或 durationMs。失败退出 1；非 strict 的 warning 不单独导致失败，显式 `--strict` 下所有 warning 均计为失败，不为授权跳过自动豁免。非交互不显示过程计数、当前项或 spinner。

          批量 JSON SHALL 在同一结果的 `data` 返回实际完成判定的对象数 `total`、按本次校验模式通过的 `passed` 和失败的 `failed`，各对象仅计一次，total = passed + failed。空集合三项均为 0。发现来源失败时不虚构对象或把未检查者计为通过；能确定的统计照常交付，整体失败，具体诊断指明不完整的范围。单项校验作为检查类命令，JSON 在 `data` 返回结论：Change 为 `{change, valid, checks}`，`checks` 分别给出 delta、target、tasks、records 的 `ok`、`failed` 或 `skipped`；Contract 为 `{identity, valid}`。发现问题时以 1 退出并仍返回 `valid: false` 与适用的 `checks`。

          只有显式 `--preview` 才呈现来自同一编译器和 Diff IR 的对象级预览：文本先给出 `Change <name>: valid` 或失败结论，再以与 `xirang expected` 相同的改动索引呈现；JSON 在 `data.preview` 中交付 `complete`、对象级 `counts` 与和改动索引同形的 `objects`，目标不完整时另含 `reason`。`--json` 不隐式开启预览，也不返回完整 before/after。有效空差异的 `objects` 为空列表；只有 Contract 差异时 Element 的 `change.declaration` 为空列表，不显示虚构的结构变化。不创建 effective-change.md 等展示制品。
        acceptanceCases: []
      - name: 任务目标校验
        body: |-
          存在 `tasks.md` 时，CLI SHALL 按 [Tasks](element:tasks-document) 的布局检查目标声明、引用、处置与验证方向。`## Goals` 后至少一个实施目标，或独立声明 `## Goals: none`。二者互斥。任一布局均可附加非空修正组；空 Goals、仅修正或缺少目标声明均不合法，不从形成路径推断。

          实施目标有具体描述、一项或多项交付对象引用、恰一条非空 Verify。Proposal、Design 与 Contract 可重复或组合。计划引用逐条检查非空，不解析提案或设计匹配名称；语义由 Agent 核实。Contract 使用 ``- Contract: `<identity>` / Section "<title>"``，未跳过项的每条 Contract 引用均须解析到目标或正式模型的相应 Section。校验不要求文件、命令、案例锚点或逐项 Check，不从排列推断执行次序。

          CLI SHALL 按任务与处置规则校验整份文件的分组、编号、描述、字段、层级和状态，修正的引用和 Verify 分别可选，有引用时同样校验。跳过的目标和修正保留原字段和 Skip 原因，仍检查字段结构、必填性及引用语法，引用不查所指 Section 是否存在，也不用于覆盖。无编号的分类修正、过深嵌套、关闭父项含待办、缺非空 Skip 且不能继承均定位报错，不兼容、不跳过或迁移。父项跳过时子项可继承；CLI 不推断授权、实际完成或证据。合法待办不报格式错误。修正与子项不补足目标的覆盖义务。

          声明 `## Goals: none` 时仍独立检查修正，不产生未引用 Section 或被移除 Element 的覆盖警告。

          有实际实施目标时，校验 SHALL 以本 Change Semantic Delta 的 Section 条目与全部未跳过目标的 Contract 引用做显式比对。只有这些引用可用于目标覆盖：

          - ADDED、MODIFIED 或 REMOVED Section 缺少有效目标引用时，逐条报 WARNING，写明 Element identity 与 Section 标题。
          - Element Declaration 为 REMOVED、该 Element 在 Formal 模型中有 Contract，且没有有效目标引用其任一 Formal Section 时，只报一条 WARNING，写明该 Element；被移除 Element 没有 Contract 时不报。Delta 同时声明移除该 Element 的 Section 时，覆盖仍按整个 Element 判断，不额外报 Section WARNING。
          - Section 匹配沿用引用校验的宿主 identity 与 trim 后区分大小写的标题。

          没有 `tasks.md` 时不做任务校验，也不报这些 WARNING。警告 SHALL 指明没有未跳过的 Goal 提供所需引用，引导对照当前承诺和已记录的跳过决定核实是否遗漏工作，不断言从未被引用，不判断是否需要实现或授权是否成立；不使默认校验失败，也不阻止依赖 Change 校验的目标模型写回，仅在 `--strict` 下视为 error。

          单项、批量和预览校验以及目标模型微调写回使用相同的布局与引用规则。微调时针对写回候选目标和 Formal 核对引用，错误阻止写回并保留原 Delta。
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
              以下 HTML 块里的反引号不是 Markdown 围栏；换成含反引号的 HTML 注释同理。随后的 RENAMED Sections 必须报 UNSUPPORTED_OPERATION；预览与交付均应拒绝，不写 Formal、不移动活动目录。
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
            body: 无交互且未选项时退出 1；单项重名时提示指定类型。仅有 warning 时默认不失败，严格模式失败。单独给 --json 不输出差异；显式预览才输出实际可计算的 objects。
          - name: 目标格式与无差量声明
            body: 引用有效 Section 且有验证方向的目标不因没有文件或命令而失败；目标缺少验证方向时报错。四分区为空时有 .delta-noop 不报无差量，缺少该标记则报错。
          - name: 一个目标引用多个 Section
            body: G1 有两条 Contract 行，分别指向存在的 `A` / Section "S1" 与 `B` / Section "S2"，并有一条验证方向：任务校验通过。把第二条改为不存在的 `B` / Section "Missing"：报错并指出这条引用。只有一条有效引用的目标仍然通过。
          - name: 未被引用的 Delta Section 报警告
            body: Delta 对 `A` 新增 S1、修改 S2、移除 S3；tasks 只有 G1 引用 `A` / Section "S1"。默认校验退出 0，并有两条 WARNING，分别写明 `A` 的 S2 与 S3。为 G1 补引用 S2，并新增 G2 引用 S3（S3 仍在 Formal Contract 中）后，这两条 WARNING 不再出现。存在任一此类 WARNING 时，`--strict` 使校验失败。
          - name: 移除整个 Element 只报一条
            body: Delta 只有 `B` 的 Declaration REMOVED，`B` 在 Formal 模型中有 S1、S2、S3；tasks 没有引用 `B`：只报一条写明 `B` 的 WARNING，不按 S1、S2、S3 各报一条。任一未跳过目标引用 `B` / Section "S2" 后不再报。若 Delta 同时列出 `B` 的 S1、S3 为 REMOVED，仍只报一条写明 `B` 的 WARNING；引用未显式列出的 S2 也不再报。被移除的 `C` 在 Formal 模型中没有 Contract：不报。
          - name: 没有 tasks.md 不检查覆盖
            body: 形成中的 Change 尚无 `tasks.md`，Delta 修改了 `A` 的 S1：校验不报未被引用的 WARNING。
          - name: 无目标与独立修正
            body: "修改 A 的 S1 并移除有 Contract 的 B，任务文件为 `## Goals: none` 加合法 R1、R2。无其他问题时 `--strict` 通过，无目标覆盖警告。删去声明、只留空修正标题、前置空 Goals 或为待办 R1 引用不存在的 Section，分别报错。改列 G1 时实际检查覆盖。"
          - name: 历史引用与当前覆盖
            body: |-
              用户取消配置导出，新增的「配置导出」Section 随修订撤掉。G2 为 `[-]`，保留原引用、Verify 与 Skip，仍合法。跳过的 R1 保留同一引用也合法。引用的 identity 语法非法，或 G2 缺少全部引用、Verify 或必要的原因，分别报错。改为待办或已完成并去掉 Skip，仍引用不存在的 Section，报引用错误。

              若另一项仍需交付的 S2 只被已跳过的 G2 引用，报告 S2 的覆盖警告；已移除且有正式 Contract 的 B 也仅被跳过目标引用时，仍对 B 报一次警告。另有未跳过的目标提供相应引用后，警告消失。
          - name: 微调与任务引用
            body: 当前 Delta 另有有效修改。编辑目标时撤掉仅由已跳过 G2 引用的新增 Section，其他内容均合法，写回成功，G2 的依据原样保留。同一初始内容中 G2 仍为待办或已完成时，写回因引用失效被拒绝，原 Delta 不变。换为明确无实施目标且跟踪合法 R1 的 Change，允许写回。
          - name: 结构声明与目标不一致
            body: 绑定记录确认 payment 的 parent 为 order，完整目标为 account，即使两种结构分别都合法，`xirang validate --change` 和批量校验中该 Change 均失败并指出记录、payment、parent、order 与 account。未确认的 title 不作比较。
          - name: 多份来源和删除
            body: 绑定两份记录，第一份已满足，第二份确认删除的 Kind 仍存在，校验失败。移除该对象且完整目标合法时通过。未绑定及其他 Change 的记录不施加结构约束。
          - name: 不识别旧式修正
            body: "`- [ ] [code_fix] 描述` 和 `- [ ] [artifact_fix] 描述` 各自触发指向 tasks.md 对应行的格式诊断，附简短提示和当前模板的获取方式。Agent 可据此读取原行。合法 R1 无 Contract 或 Verify 仍通过格式检查。"
          - name: 单项校验成功与大段正文
            body: "合法业务规格的 Business Logic 超过 500 字符，其他结构、正文与案例均有效。单查与批量都不因长度输出 INFO 或拆分建议。普通单查退出 0 且两条流为空，JSON 单查返回 `success: true` 与 `data.valid: true`。仅将 Business Logic 改为自定标题仍通过；清空 Section 自身正文则报结构错误。"
          - name: 批量统计与发现失败
            body: 100 项全部通过时 success 为 true，total/passed/failed 为 100/100/0；其中一项失败时为 false 和 100/99/1，诊断定位该项。已校验的 99 个 Contract 全部通过、另一个目录不可读时为 false 和 99/99/0，诊断定位目录。成功的空批次为 true 和 0/0/0。
          - name: 任务读取失败仍有可用预览
            body: 指定 `validate --change sample --preview --json`，已编译出差异，但 tasks.md 不可读。退出 1，success 为 false，`data.valid` 为 false 且 `checks.tasks` 为 `failed`，`data.preview.complete` 为 true 并含实际 counts 与 objects，diagnostics 指出任务读取失败。去掉 --preview 不交付差异。
          - name: 仅跳过目标引用
            body: 只有已跳过的 G1 引用了目标 Section，另有一项 Required Correction 引用它。普通和严格模式均说明没有未跳过目标覆盖并指向承诺与跳过决定；仅此警告时普通模式退出 0，严格模式退出 1，JSON 的 success 分别为 true、false。
          - name: 引用核对的职责
            body: G1 只引用 Proposal「消除重复判定」或只引用 Design「共享判定」，均有一条 Verify，格式通过。增加一条非空的另一方案名，即使写错也不做文本匹配；空白引用、只有 Verify、两条 Verify 或另附失效的当前 Contract 引用均失败。R1 可无字段、仅有引用、仅有一条 Verify 或两者都有。
          - name: 目标不完整时的预览
            body: 指定 `validate --change sample --preview --json`，Delta 中一个单元 REMOVED 了不存在的 Element，其余单元可编译。退出 1，`data.valid` 为 false、`checks.target` 为 `failed`，`data.preview.complete` 为 false 并给出原因与其余可计算的 objects；文本首行写明预览不完整及原因，不呈现为完整预览。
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
  "relationship:apply\0consumes\0change-plan":
    source: apply
    kind: consumes
    target: change-plan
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
  "relationship:change-plan\0constrains\0apply":
    source: change-plan
    kind: constrains
    target: apply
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
  "relationship:explore\0invokes\0design-record":
    source: explore
    kind: invokes
    target: design-record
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
  "relationship:neovim\0consumes\0cli":
    source: neovim
    kind: consumes
    target: cli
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
  "relationship:propose\0invokes\0design-record":
    source: propose
    kind: invokes
    target: design-record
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
  "relationship:review\0consumes\0agent-exchange":
    source: review
    kind: consumes
    target: agent-exchange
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
  "relationship:validation-commands\0consumes\0confirmed-design-record":
    source: validation-commands
    kind: consumes
    target: confirmed-design-record
reached:
  element-kind:browser-specification:
    identity: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    body: 778efee11d836072811ea2c4c5aeca823cecaa44b6169350e7c47d7ee92071e5
  element-kind:perspective:
    identity: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    contract: 47d1d0b33374b93a697dddf5b4b1947f2247dccef58b3eab195e7678da749d52
    nodePresentation: ca39e84a6ef535696faae7ce459143ea6f6c7cb513418701620971a228cb27da
    body: 4022b943517b7dcc478da2029020d323c2574f1ec199cc8c09e11e555cd5bf0d
  element:acceptance-case:
    identity: 587a1edfb925700c0bcf0a8822e2d6dcef04f8807ce3610167b075e50cc840d6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: b8d04e8098b69733a2253ba85a12df2213b0f665b6e356e4c060eef1e9ac13cd
    definition: 5febeb18cda3f9ac32300fb1502eb5ae4757cd937a3aa932c20855681e2b9d22
    sections: 07bbd8d5bbb78361cc3685de6ac3a443f7dabbd2a9773f9e9a822a559a8aa07a
  element:agent-exchange:
    identity: daef7b1a1a9f0bce26688a5dd06f15e6d61baa10deed3357e27dc61b8820567a
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 957856217ae8325d4eaba8d64ef4988ed21a6c885ccbcb613b67b065ab8ed5a8
    definition: b05b7b3ab23aea22b44b4b40a7ee5f3b87e2b33d373e2ff8ea1232a745862334
    sections: 5c81fcd24c69cda01385b1a6bbae11d0e85e8a56a419f2356d3debf0386c302b
  element:agent-tool-integration:
    identity: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 67fa6993a637d1c89cdd72412962280d2f3a96b41376f612d5af38d86cdd3110
    definition: 2e657b49272cd433f90106d346a319cde5bc7c8f2ee15ddbb2f8c9610c3cee05
    sections: 33d6ace3d3d7a83b369f4f5be5cd241d462e71f5a96bd7f7b6338754d8df0527
  element:arch-export:
    identity: 6ddc34e10801dbf85ff964578642184882ef1ff91042c06f5fd73c87a3b25eeb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 38588e4038954651a388e56dbd8052008ae66f5c0e40168826340e9239a29bbc
    definition: 10b9efea5c3b05c1f2d5eecbcb3eca92894817d8866e9ed5be6f0d81a5bcf179
    sections: 6895b061c6bf5ff3c8b89f18a1a9d37482ffdd97b9d33984209d9bef95321184
  element:arch-impact:
    identity: 5b63302a46d9a58567fde98c524260ea77d74acadef1ec167c72914c87201496
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9400b14993bda271ba3e2197cf5ca102f7d3f312b6436cbe3f08dd02c3b66d83
    definition: 2e3078c527cc60196e5bca4b825868f5435c5d8f793c623e8d1e986e56c72241
    sections: a7e6e7cd623a0a8b352164829dfb06bd4d03bf2f13498e16d149be8fb3195e6c
  element:arch-outline:
    identity: c83a1959fc5522b7d40adf551407a8fe5d1958c3e418e0c1fdbca9811399fe50
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 51650d2eb8e3668c45cb6cd5beda035bbbb7f9ba1ea9caa597dc88d85231e4e1
    definition: b52f06d7fd8653c4af7648179ff05e71a6b822328bc025ab758a9899ce0baf51
    sections: f944bc193132aeb7d6d43a070f8c51ddbbcc2377d4af47dd81b81ea8ef6355b7
  element:arch-plan-remove:
    identity: d04a55fa6e6f0960af581ad8030f3cbd422043006de1953668a4d44f1902b7f1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 73148aaf280cd51735652cfa818ba8488d03df08f74552a0ede9179b2b9f9354
    definition: 3f94e6b1a3136603d0c1bfb215fc7621aaeebc5291a3d44627dd8bf300f949ed
    sections: 470702d7b700eb5bfced7aeed889f1dad64d617dffbbb7a5b8bf0f2f39820722
  element:arch-query:
    identity: eec4765ca7404ab5a2c492d29a001335fcb46bdf6643f96bfda0bc75c825be23
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 42fb0fd5426770c4c36ec20938d03e91996fe98609a277205f50ab9abfead92d
    definition: 6f76b7eb21abc07b2440396f623b97916267f10f8d07eaef255c8a4b2910b3cb
    sections: f4553b9bc46e92cd78bca88152cab2367698d38e5cabafebdbfe60e73b709f18
  element:arch-search:
    identity: 4b2a55ac4d236471bc1ee565b81770e4b4b807e0dcc0d887b8560edf1fff989e
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a6076f1d0e38fab34102f669e76dee6dcca2fe8174aacd749a02160ebb79e92d
    definition: cbc92fae6d1b578f29b657beb227d6cf42f309190f484dba2d040c8108049709
    sections: c6a1ed3a2aa2df3ee0e8c8b5b8063ee973bd0caffdd5f52ae3d12c1ab06f2487
  element:arch-snapshot:
    identity: 45374da2bf0aafe1662b251a92815f2439480b26beeddc16ef77f61b80f7dfea
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e3a0da5ceb0c4f3bc0ce6c373cae8cde53cbc7261e87cff69a1d452a51eda55b
    definition: 2b8cd429d15b7c4b0b63c66c675ad9aa00971d2775ff9ac3e102d8eb56d539e4
    sections: 4a1cf38bfbc4f0471233f965be27ace486b572c8366af784ef8ffb489e164f0e
  element:archive-role:
    identity: 39b74c6f1eb26ed311ff58539d0b5d81cb051a006b6f6ce1051bdc4b8aa2eb20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 0d7a5516af65293799608363a561a803504ae319cb3bb19f24bbadf3d6eb0a98
    definition: ae46813545465754af16bb4b2e13260a1c4ca070055c1ee28179b9e4f4ab7950
    sections: bc486d44d82b7c6e473571419dc823bc5d642b48299ea1631326edf4ec95aedd
  element:artifact-authoring:
    identity: 4bda770104051cc314f8f6c8ccefceaa871ad3ba9c2e742cc894579a0983e0da
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 1169726e9ad4ab359bf8126c21f2991bb942e6486d8ca057aea3f0603596ed17
    definition: 726fff214ca05677a46efe9484e34ac64863b256f2a79909d3330c0a57027c46
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:artifact-graph:
    identity: ac1ce99542c6ad9d8dd1ff2c6c345d0f0c8ccc83b33cf5bf22b0fa8d0b13228e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a748f837965e21c52d207d5de10d69b49bb7abd94ca080d802d16f2bee654b99
    definition: 1931888e6b278ce211fa7e25b7e2b085004ff76aade5ced988c97abf08cd4463
    sections: 3f52e9454e7853e64a72d0123c3476f0f001edc6824975ee1476c17c26a6fbcd
  element:artifact-workflow-commands:
    identity: 3c6e9c3b9a0cf987a35a95536af838b96ed37d5ca03985768f87b1e46f851832
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 2d72472cbd876325da8d187e464b440a38b93f20d76fef2d80cb6d57732aadbc
    definition: 8d1fd7bf676e900b8644aa42c07fb269bccf67b1bb7c10ac3f4e80c9d477499f
    sections: a25982274d1120bafb4b5917f4f3fa47b512098496e2e8f54664b0464e2d4f5e
  element:authored-views:
    identity: 7f46fa7d7561a033f0af3fbe24fff04fe9d014cd26dec4439f4a7197caee38b0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f702f4cf234fec557e751397a92cfe850194212afbb449a03de2f4cb38bfd5ad
    title: d00b554826e6231ee3d52c77fac087c3c790c911216278818ff33d57391ef2b8
    definition: f3a9e1cfd0b209ca00e9a53f6aa5604a56b4974ba4eb477dce733cc3e49b4b0a
    sections: 6d334b17cf4b589ce0fb31de025f129213d9adadde79c3bb1ec01c8d169ea19f
  element:branch-isolation:
    identity: c4fc9fab1e60ffb12f2cce1f9a55870188e7bf76b7f5652540a4d2dd769b9229
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    title: cd3859ddddf26adf7871be51b76428c146a1ff51870e5d0339563b3e12231262
    definition: d1eeb4100802855c4f84346410b3bda6d0f32df895dc2eeb23586e2914ec502e
    sections: 887ff30db6049cfae66358b13c01dd1d9bf1568f9285eb0cd1815f5e0031c032
  element:business-specification-standard:
    identity: 152e246f6878c4e1e2246375a27cb37cdcecc27bbb142a6b4fdbbcdd623ae0ef
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    title: 8bf8876062341c0b51ae152a7bfa926b90fe4e1ae0ff08fa653afc0d8f34d082
    definition: d48512c2371fd1dba6a83d40e2a8aa465a2df143afd20a5b5b9d4f162e340f1f
    sections: 41e42fbf5eb68438ff35960e75309d31ad0c3330aaa680eb2023e3f7b899dc3f
  element:candidate:
    identity: 6201e275c993fded1b6a1b7b64f106686c702d9fdff8af32b560aad5d781015c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    title: db6efafb36497e3314b9535cfae8057d1ef7fa7ba0d12fe1bd8b0fb8d52cd9b7
    definition: ea6670cf89d4e94b91494b3afda7655fd026535f7f8297b93517371011c1a976
    sections: 0c8768adf608178d838fceb72eec5859bd140fc8c423956bbb107662c9b6d407
  element:change-archive:
    identity: e636deff29a5f4c9736b06529f3637241bc7b4723d0ef9b4f5443359904d786c
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    title: eaceb283c9fa761daa75490628a22d2725095c9c6f4fa4c8c021e9cea662b6b0
    definition: a4f0f5b102042c80f08671411cb43433ee7ed7d508abed5ae3f4d6caafaf2a89
    sections: cac50d49c347ebd724c320492dafda91deb2aab37e8cc6d6e89c458001645094
  element:change-closure:
    identity: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 51e53fecae3107e402a3289a856656aba69599ac6f40a0e2c51ba8d6322fdaa5
    definition: 439ce667b2a5fdf3e6df2a4749f41eab56b9dd06e22e0c870bd09c7ecf0ac7f6
    sections: 0909e43e40e4e212be5955ad3d0ca4fa67fc3abe99b1c4c24366ea73f943bb41
  element:change-formation:
    identity: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 84cb0440d34dbaaea2cc3901a87cf8a7167bb48c5716d564a26b0387546874eb
    definition: f9eaabcddf0f3ff71d56e9c8f792f10cb04da7193bf73e7cc22c7d4588329530
    sections: c0edde57c4e899153679fbd29a415a0c1fc5f8ca08a2bd5f3eb71645043c9ba1
  element:change-sync:
    identity: 3bebd566e05278671b5a98ceeab2a79d67df9c7ca26733b1cd944da644ddddd2
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    title: 600dae25da404c60378eeaddd68133c2c5d3fd4c4646801eb7a590e2a99f990a
    definition: a9da209851e76accaf0c28ee220b3ef0ff5a40fce66b33a379a75e6054aa7af5
    sections: ec86c8a957653fe14a266773f5b83f11f055b911db3dab058a3f83cf4a5254c7
  element:config-command:
    identity: 581fd96082a01af79f6e20d1701b7d02d9770dd75d34d1e996aa9c3222c3e71b
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ca3e4fb40a9be0c7c26cae50599d5e17b828ed8120690082207a0826e769cdb0
    definition: ec9e87548d39a16ee01dead6b4fc2a5476610db5af313373236d310148efb8fc
    sections: c9187f9cfe13412666761741a2308714227e3cac74a96602d316b803d139273e
  element:confirmed-design-record:
    identity: 24fd0ff9358f15a185383104c480adc9c3ca5b790cd2d733939117b7fe0740cb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2aad0bb9aa1aad5e04172ff95636b7dc399c29d162513ded67e00f7141ef97b8
    title: 4d9dbbcddd08d7863a3bf70b71f41df9024fc80e15a21ffbbb990e9791428d8b
    definition: b9fa0d7532680fc42736e48180ad6b6cb33642000f438e32649453c41fffb742
    sections: 15bb99cb6c8956b59501f2b3f6e6cdab071abbcec650fabf6122d9a7fb22e88c
  element:delivery-validation:
    identity: 810d042b7634474e842a6b24234b315e3394f1ad73231faf156e182b8f2f51be
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 180cee4c08f03db82675dba097fe019df72fed505cf40b838169727830e46d70
    definition: f348fd21913e503737f0892ea7f6c5c862cd6d46dafcfb410dada2854cb5a801
    sections: ebfced494e72b80e225df892fd1a98f30e5bb800bd5f2ac3dd25d8b7b36b6ff4
  element:diff-overview-navigation:
    identity: 9556f905c0f16a20a1c5ae93c7f7a9607d5ad29c29b829e669f79264594e9a65
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    title: dd15b5ec3220d5a89618b7a74b99de62a5a87406a5b5edd393a3ecd7ba59e5ae
    definition: 531d04039b1b088849eb3291038c139f7d0ab40924c82ee0da3fcdc4875bcf69
    sections: 1aa45d19a55af2b195b03a53b350d73057dd9bc9693367c51d2073da92c68347
  element:element-contract:
    identity: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: 2023f07b148b9d0d3e896fca41c1a1780ac671efb8d89feeb11ae2031e72858c
    definition: 19489ee6f28f4ad60b9457477bb3f9b9fbf536a7b9489bbb0122088bd8c64545
    sections: 69ae1e94e497d3aa0b5a80d0961cced85adacfb2910f2054eccf291acd607d8a
  element:element-declaration:
    identity: a1ed483286f16a4d2e913037dcd3c42fe5f79724834d406049b65f4fc975a0e7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: a0eb3962fc2b614abc1695f3089cc5d7b82822fb54da3467bac23466208d9a62
    definition: 2079f85dd73fb01f757c616d75cdf2665bd84e9e7e7628c6e0c1e1a53081f701
    sections: 4893612eb64c241867d65d872c149d0956035ac972be4ee18f4ebb16a3da9116
  element:element-kind:
    identity: ccfe1666d514746a8627e3b53265dc51db112520f15c6bff5fa3611941cbe614
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: 9595fd9d7c53792d1d3f90e857dc170d2b9b5411576f89753fc38ffee7ae5a77
    definition: 83ce1e44ba625103cc5e0d743105a136735c6cb54991db8c1f273d4f4c5886ca
    sections: d6b3da9a943f25c6a2066bf203c7a1ed1c37c81445eb36ad3d94766034e9a0b7
  element:experimenter:
    identity: 3d2e597c3a9a9cf648fa7f1c77c6203f14fa60b2563fab5df8aad8f5705d5ff8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: d4f82eac168202819b862406f5aee199801adfb0206cdc41a2967f49ab3fe084
    definition: 4984cab25a51d8db3e7a306a01493df7deedc9de2cb96c98274e566737fcbf3d
    sections: e3684fa6adb889e5b99f8c0ac977e2ce828cae3c4a07356d5ec43c9fbca48007
  element:explore-role:
    identity: 48aca3b2253a00feb85af263f2afdc140498a18b2398162197a08a420b4a5a87
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 1a7fa1b41f8ac15976bfd880124312c8c2719c9b0cccbbd64daf1e7f3fab3af7
    definition: 1d5d4c202c7fd77dba6d192a8b1102a8ca80123e9871129558e7e6c0a76039ae
    sections: a37d1af15a549a13343ee1802623dd1d90cf26fc6168bbb08017437e6eb33b15
  element:full-model-layout-selection:
    identity: c64f96b7c81f79a242f36a607063e50cc14745658b20130d79edadf7aec23b91
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    title: 043298b29e8b40bcc5ad5f468e1cb71d5add4529e4be49299aebbbb57be98926
    definition: abbddec49127a4f382ee4cb0c9fe52d93c98c2578e81ae7ddb63949cdda0d319
    sections: 0f3e6e68b812f9703f3ebe3d3c8d280c218e52e713301ee7ec319bf917ca83cf
  element:full-model-view:
    identity: 115016dc780b32e32552a624b82dbde92736746e1cd7aba07a5e0ac05d88cf85
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f702f4cf234fec557e751397a92cfe850194212afbb449a03de2f4cb38bfd5ad
    title: 63894cd814e765b4c8ab56b896a090996eac7d3b9e13eb701962c8de0f5b34cd
    definition: cc7482de3663da19b857e16ccb2bd2054171112a42ed1cc6d09f24c852166063
    sections: 64ed928a6f71db1a378faa31907868f07dae1a8ad9491906fb25a40768d3132b
  element:git-adapter:
    identity: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 64c8299555d5cb7ab864e128386f50321e04b488a77a876164a06351fb306899
    definition: 928911b6a102d09f0948967bcf22f4d76000aae6c0e2936740e305dc8d7c2336
    sections: 32b8a6ff4dfa597f7fe1ac90bf1f15172cd08c772f601c41df99e268e85118a8
  element:global-config:
    identity: e8a6a84d9db52d9aaef168c824ebe50ff87ff16d7e83af4ceec5cbf158cf5964
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: f30ec7d794f9f3c47465eea300066bbf525f422e02020bc036644d1e93fc5e68
    definition: e54f1a64ecc69dc7c1f4d8489244e836108f5445cc710490e85d16118fed6239
    sections: fe9c9f2cee8b5ce6e1796c34afb9a4609cd284d19787c01adda7e219541ae9cc
  element:hierarchical-elements:
    identity: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: e5db0a0edb17504e5d7672d4ee11d8c92121002eff63560bc2f5c139188be413
    definition: 3ddfcb7b91ec270a3d8751d793f8cee9f8a451606ef3aaa4940733720201ae48
    sections: 388d4e2598e0d4f2e9afb1509eff6d54f7101d88170b19ef9a07526d5858b33f
  element:implementation-first-path:
    identity: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 5b5fee6214f25bdc6919dab48ff3bb2edf0eecf2c7c45256d72980770d68eb75
    definition: de177f70080b652ef13bf4d792ab80214b7a3e8e1ddf56fbcaf38e925f1975f3
    sections: 6ec1110b107b928c80eec68ffdd1e614669087039b35d2e83a0d4eaf75fa90d5
  element:instruction-loader:
    identity: e8ef7763659d2ad1103f8f13214a3827382deda7c42b2e32c067f3f3af3f581f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: bef08875f2d5b572b5b77908d63b0e0b63fcb08e3da33f88fd474c88221dc32e
    definition: 54ec37569eccbf38e3959cd00e3080618f98bc4a4f61cd50613f9c9286966af9
    sections: f9a9e7e356d10c2aa6cafc6cf9df2ae4255cbb90771f8674c39606714aeedd41
  element:list-command:
    identity: bf2e58a4f76d7d4d7a10ee50991aabe7ad499caf637fea7da7af2f3d296b258a
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9e0c77cb31ada4c07667c8e9d302bff3f9b3b346bfab6e9c84a31d4af0709e60
    definition: f98f5a9cb00a3fbb877af4757ff02bc7fa45a9048ac113cf3f99a4f850d76762
    sections: e34d08b360389d3fb85616c3877ba934f922ad25ef366da6cb2f7c5b40a25531
  element:mechanism-expression-authoring:
    identity: b93127e33add47fc0994f0bc428b8ba90b70347bc192054838a815343ff1f035
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: 81842e479140a9ec42c99f6e6b953da2b0bf0bf41eef31597506009511f30f29
    definition: f32942624448484f6e0171d869d7c19977a687592e70bd02345ca91bfdc293f9
    sections: dd37c499344cd75a42df0d8ccb968ff7f6da5e40e9851c2bcc70b6a523a4bf97
  element:metamodel:
    identity: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 1e7f0570a1c76d18977e022d8ff4d689eb27c9974ac9d270d039c689abce150b
    definition: 6cbea66c4488bf956bbe55cd7773b1ae30dee2b5988d068da463d7b49e708d16
    sections: 388c258beb7e6ec73e7a49c83c49693df5a4734be667e5b81b225f1256411edd
  element:neovim:
    identity: 10ed681bd09542730d9acfe62a1a4e440228273d64bfec911d1227078f60d925
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 3f143896d4a685691679b936d622d0a8473ba7c75e176dd02272830f862c1235
    definition: b4a473fd89ec9d478a1ce192d0e6119df9037aa9ed9f3aef669a9e4fe44bd06c
    sections: ca6670435f74cda9c9232ca6d46da81bb332155a36e7df7873f055c834070707
  element:nested-container-presentation:
    identity: 8898fae9be837cdafdb97c508da2b5eff7507716012bb2785ef1a8f89832ff56
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    title: c7e1de8d3ae1233731b2f4c09f94edf4c77bc70a6a4083278e7281c2ccbb4a3f
    definition: 64e2006ff8495dff2e627b72bb610189dcd76cfdaa854eb1cdd7259fd81f534e
    sections: 0f36633c461e5b6f7462efa41ea844b2b6de63ea1b3253edbf99ce6c402023cc
  element:optimization-execution:
    identity: b61746a667cd2a7d2e6876da6e7cde79f6ba6a78873e4774a33c833b0d1c1a20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: c630d9512aaa63817bb8c75191c8a06c9873cc897166836c52a8143b3d8c60c1
    definition: a42ecec73295d1579501f6d33a44f80150c70e794da409c61ecbb35728c03ea8
    sections: 7eec0fa0165d6c5613a4c06b7f747cf2945300407f5a9e9ebf54a7ca799acca2
  element:optimizer-findings:
    identity: 7f4c82aa510eba4735afc393ee7efead54a4788349d323f3921d5e6cc00bbdc7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 359ef1e5427700070bedcc2588cded3f517f968fa0f0d5cb1584b33df4873f2b
    definition: 2a5b39129428499b926ffca2c300bf8c4c161a604c3ec808a139dc26d81176f3
    sections: 8d11b05a767dd991fe49c3e9df50fd750ee2010c50eb5982a0b74d4c3a2e33be
  element:optimizer-smells:
    identity: e16250db14760d53dba894fa70e9624dfbb833a66a57c9b6cc5763e765199b7a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 9a448a779d102293f3c36ac659fa999c8fc05ece5aee288cb5a20a93a0fa5172
    definition: 1bce3b1da560f368d6404334310248c89e64a4c43b74cef9a5f311a3b3d124a4
    sections: 73f5aa8d2eecd0e64d70dd9ce251aa450ffc70e31c1be0c5b170811a4b169b19
  element:participants:
    identity: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: df7357f6075de61f97ca0bf7d0b33f59eee1e431c85e2a02da41aa1a9dfa57dd
    definition: 32c3a2b5d51ac9204165969f3a8ee0237196d855e2d3499e0186431b865e3016
    sections: 6f990cb6e54e9de308232f3dd5d8b2740f9500542fdfee5d97365b68766a4aad
  element:project-config-loading:
    identity: 12a918bd793ae4076a2bf33387ec81b04ff67c7c37d5db77f0f8d282d98c0e8d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: 21f4ff0974fb77299d7675de0e7f2e5221205a7bcfe1ff136d9c0e61f6ce87d3
    definition: 98936f0c592a7d6c202450f02a4975fe2c2260141ae7d908e968a2d17119e6dd
    sections: 7d3ccf4f4de8a9570008a680c8b8c84b2f1f858af7e4e3ee7aa51120a7f16bec
  element:project-config-management:
    identity: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 747b4a31bd3c8089ac987f65138b02462469da474d517e0866e6ae05356c3dee
    definition: 415dd80417b50536d7beb29af3b16282388d06658e30a34d20f66732bfe4bb68
    sections: 17a587fd5bd1dae8dcaecab931084fa9285ac2cac8d470d2d65724e12559f857
  element:proposal-document:
    identity: eee93097cb25d87c8f39236f2e439064a1b0cbaa3223b40e1b6bf0e7476a50f3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 00c063f76f0bddf495f4301c3bf53e9825ce8a6378b7ca65f34ade1ecb3da71d
    definition: 54c3ec5c9c3722cbe9dfad983d6a7afe5d767d6aae0a8bbbe83f97a2cb14d195
    sections: b7af6dea9b355ba91f95d809579aff2cc28d480273a67924568566b8d0b22367
  element:propose-role:
    identity: bdfb15a27b19f22203d2a994e42dc552c0b96a5a12092bcc7fa7f29f9569b285
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 370d07974fbc0308f49734f29e2754c8baea9e3fab81cc4caf4c4d5009d41371
    definition: 1e2984df3fff1a421d6ff33ec071991d72a25198b895d21a46d68ea2f99c325c
    sections: 338ea0e388380e2058996676becf4dece2307c162d2f390a78791b84bc34dc95
  element:quality-aware-instructions:
    identity: 27d7950bff7f15288825d8208119746baef0336ff1e86a5010451ef0c7eb034d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e64914166be4581f8247b3065a5d0f68023ad8cb877fa1b417d13cce272fb53f
    definition: 830c7f1c911b0f1c7e15dfd256995f875ced65e3d773a4a2bc09945ef60db737
    sections: da3ba54c2cbfcb430d0d4aaaf6afa0635e4faa73e5ee96152d8cbae3ee08fcce
  element:quality-cli-gate:
    identity: 04b097505cda97bb6aa3ff2b36e83faaa1ea2d33408d6be5e11c27575026ee0d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 28812498c8cf3c2d6e33a67b36b735e49dc45dafc50468d85c3412fc45141a11
    definition: 43dfc5710ec9ab24b198213fa4475fb677431e1be84848d4ac3cf66e52b7c393
    sections: b8d9c9d397ac67d0c326db1cc8bc1c52c9cc9904bc2e217da28d6d1a152f7865
  element:quality-execution-model:
    identity: 337ad23304834e246da6a6a82b51a160fd43918b8007df69a26a181df27180f0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: e12cdabd86213052a488f125050ecbc8fb8bd600ddc4066b333a8e06428e9fa1
    definition: 0852278dbab175459d854653650c4d19d51176fa5d9ac17a7f92e83745e68b3f
    sections: 0849241f6b6bf8095b6548d0d1b8a2beb019b5e50c8965aeaad319f9633511b8
  element:quality-orchestration:
    identity: 5189a47ae101effef39301bc8f25880c726b7cd0f9771d3af27bf77101590d51
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: eba95ec2f43d9e0374ff0c7f358a2dbef653835567b3f162ec388df4701139cd
    definition: 1453e5aca49b1db0fbd0dbcb7e53c027297bb792b29e61bac85c7123856fc7e3
    sections: de50d2bbbab32197814f10b50320afcc3a2b4120bee900ed1ec174350932f8b4
  element:quality-writeback:
    identity: a818b47858a6ef29f08a6750fa8576b836fa26f70e2556153cc163ac97a93284
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: a4462a8712669318b61f0b3580dd6ac7633d4d3fb1278aa5c6280e9ab2310b30
    definition: 9f15a22dd88e65868c9e3beb22dbaf3487d6d61fcdfd24dddaa87d3e49504073
    sections: 4b721461f0bf32d5bd9a8ada1639dc15c9c4ee2e10cf8c6ef0f291af1df5a610
  element:realization:
    identity: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: e5ec28c57ff60eae560321c3fabf785de38dc252908cc1a067721ca51fd1e966
    definition: 59f3851bf2a4ebe6c3368fc3ed29b087eb699c15dce6bfb3d7cd223ad348ab0c
    sections: 75b6fde8b87f1e3fd898f405d72cba6b3e7a48567ddb82ef2016bd8ec02d191c
  element:recovery-protocol:
    identity: 314d6a2218afe0bae40aa0de7e1500c09b7b62cbdbd794502ba8c0a7b75906a9
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 5cf0717ee17672fff4ca81bc8f62f767b6f93e9e860b2bcb022a6ec2aece93c1
    definition: 38679204d4b2e5e7142705d5468c20e6e9952b6f12dca08b61d8c93e840ff7e1
    sections: c7e64ff9336fc91b52b768d3db04196f1e41129b55f7f1627cb257b1d4be2631
  element:relationship-kind:
    identity: 89ebae5e1dc8a3c5d3d818b674a9518913e45c7122ccad7262b399fb3d45d90f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: bf3643edc17cf5a6afe238606f0799781252f4cb8cdd0450ba34ed73201740bd
    definition: 3b1c32c5c7e68e938e6b29986067a2616c3b428c6cfcb7654a1c338ffe97024b
    sections: 3e12371449ba8e20af43e8eaa9e17b7b8c3558a92cbe14b74412d61de847d824
  element:relationship-semantics:
    identity: d773987b10841f16c711473887117717bd4ea0b3704264488558fd0537801412
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    title: 62d38c742f1bf689fad449d8813600ab37c2a8a4b933f00eadb356a29c5da10a
    definition: f1cb30a5b8eb22841a3eb9e914f010600b17f47f899b8ae9766dba75ae161cc8
    sections: 232d98c4a6cf3a29a7477b41f75c3a191974ff8447af436cc96267d01ca4814f
  element:relationships:
    identity: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: eea2e4c7bedec689e7b9d2769837cb769252ba373f33b4bb55dbf045542bbd84
    definition: b83aba49568c0ac6d01de59d7bfcb72814ff3d403caecbce046b4c64d663e559
    sections: 80111ddf24dc1f3fce1db9b74324d25946d0a731e7d6e4f6d6b88810263764c5
  element:reviewer:
    identity: 02b93b284a355f07b100886c95994a31e0fe6600d5efcc80d96d4e74ffdba0a5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: 290ed313c738b007c0a615cd7e8c109dafb5a24a2a4da15eaf39ea8d2c2e761c
    definition: c6dbbff6cf354ca032a595e128c618bf56994da8318e3a11eee3f988377219f7
    sections: cf0c9d42c43df724812bdde3ceffbe8e096f0297c1e3490a3760881ff30a7d3e
  element:section:
    identity: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    title: dba6a7b56cf7083fa449cf5ebf367dc47556f7fc8e450685383e031fe19c3c26
    definition: 436f73b5ef83035469d0ce29b8a2b484733ef93322112c8c691dc1e7df17d502
    sections: 8b641dc8df39b16dc1ab198a318ca8cc15a023ff4ce222f76b1cda434627ecae
  element:semantic-browser:
    identity: 354d37cb472c47293f87dba3572e44c9142c31809514bd5cc1cf368014243cb3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: ac94f092a2db89f4e34000de046f5f10f454b7a2b323b6851c24c439ec826a92
    definition: 09fd07460768b1a3270fdb11eb767aa8742c5c0d82722a1693fa85bb34bb8f02
    sections: 67e0dbba1ef77737724829f8ca9bd62ec881b67f3536180df0fe662eb65a5747
  element:semantic-delta:
    identity: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 99e73477a0f8549856185d6c9cdfe31c82c15c331eb424e289dd655dd04382f8
    definition: 27c180fcd3d99796f254c7eaf47288aa5e43ec5067f117ff906f89f0e06e6ba6
    sections: 9313c84c23359dcd7f4bba5b911c8e51e9546095e1238d01f2d9d79be90ff627
  element:semantic-delta-entry:
    identity: 9f4aba02561b618b97c3ebe9026736a1e8f022e04a9a728a5d0fbf6cb486c840
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    title: d88ab7e14968b638a122375f37457616dc061e762c920b40454315236ca2466a
    definition: 7dab2785bc8d06912a5be44de233832f570ccefd0df880b57cd7fed3727c9cf4
    sections: 91debfff188c15f6f8f20eacafc256d83c0fd45573aeefb3b7af1fb18faf9c70
  element:semantic-validation:
    identity: 0f92578bf8c1a00a99b9e39d2418831cb7faf3cb2c2a0c95cd5a555e8965289f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 0abdf819752fc80d8ad8fbdc0ecbf19d4a5430c8add6ddffd6d7ae5ee7ca6529
    definition: 1464022db75f077649d8ba18267bc17089792c741673dfc154836a31ec5ad368
    sections: 05fdcd697ddfc94440c909c2c99d6a3e38465ecc71117a9f1b94795d62e06c23
  element:show-command:
    identity: bb0f88698ec56d5bcd5f8cc69bcd626f1f45033e01ae9303ac6a3c867cdd8c51
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 13a253033e4d147636f295cb394e07003af00b3d3aa417a06130914619c99dfe
    definition: 1078230a747ead0d02027866bb105908908fce9b8dd000fe13e22ca4bae44ec0
    sections: 35a1105deea5e144f0ed5369dbb68005f1cb49db2b1d0b054f0517201810a75d
  element:snack-role:
    identity: 02a3f94a6bac58e2d2e436165b903792f53d1dc71217084be8350fe538ee31f1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: b04071cbe1c1b533e80347c25012742aced6a7f282d42b847d1ee9e37d10affc
    definition: 640b93048591ac345e043e2fad252fcef7cc6915c67c9b503e793b224fd0d66e
    sections: a3cfc44366296a3767d596e40fdfc1f850358327a22c0b7f129cbc0f81c2ffb2
  element:status-command:
    identity: d28ed6e50ff60282496f2a27f28fd5c9512c6ed968936da36cf8a7550cb4cdcf
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e4d1860e4a7c519451132166357ad4f19a381b623e8cdb341a1b65bc1f7dc84b
    definition: e7a72a132ae604f5da145829e5fff9753c3ceffaabf0f1c2ee6fcbbd34e7265a
    sections: c6c29daf70e368154d17f6e9cabd802f0bd242917b9245654db64dc79c9c71ad
  element:subagent-self-read:
    identity: 90a3be9d76b1362ef33dad0ef6afaeb2252f84657778d421f42dd6c74539753b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: f48f6a15fb824c79821ec79213d31d2269e84e641acb20145766d2cb97a5c5ab
    definition: 076ca92330bb9a39f101fcdeacd311c41f96a835e9031e9507536db67bc53c61
    sections: 3b316d3d209cbf89145036505375a9c837752eb056e8c7b9515504a2acbe0787
  element:text-diff-presentation:
    identity: 0e2fa4d72c9e51994b56b221b9ba8e2ce4b8f8830dbef9f8b4b8abf0edadc029
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    title: f65b50434dba8c89711336e3e8cebb706344b1542ae9c9d66bb5cc348a3f0eb2
    definition: 90660fd8ccd2a8f21684e0a285fc7984274a2f55aa2ae08471da57be8b7a0e39
    sections: c042deea9e097403ebdbbe72490191817a0a02c7cda1f92c40ea7dce84ddf00f
  element:text-presentation:
    identity: db645a3226b0a6530898f0b7f7675d08cfd4a50e69c8fb0cd0d5fc0ad3586f55
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 34d229ce38e1dd2f62ca8ea86e241fac9a46543e8015cf9e248140374cca5d3f
    title: 5d3e50cdda61fd7c785928fa0a091811e0c5b077aaef9e5118fe42afdc4b4923
    definition: 18ebf19c9b7040d68d7befc8376d282cb3921d39f9ea1ed0a6476ddfc9b89d7b
    sections: d91d823c594e723a42dc569c7447f1008a27c4dc8ff8b572ff459fae8760cae7
  element:tool-invocation-references:
    identity: 1f4db3f1da4f92b4539d190dcfb5d85ca955edddb88946f90a2ba6f0c6129745
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 7f00aa69d6aba75bf0b4833bbd9d2630f3d801c9ae0bb79d67a3730bc052cded
    definition: f49210256cf4b9849eb19390b03afb9b59312bcb13012ee5d71c09d397e27aeb
    sections: 0bab5efb63e81905348d3fd632f38cd80b77a706bbf61e8cd93068122ce0ce53
  element:tool-paths:
    identity: dd81b99e2b85f789ad68f6e07ac514c19a050a01c239d9657c00040f7ff97ce8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 3472c2450b6f7b0240eba0573e473f13f8970dd20a68ad1857dad069502f0600
    definition: cdc409faf9f6ae74d07a1f543a15ff4f6638c21502ad74672c7e0695477fe4c6
    sections: fce0bee92901185df89a29264131d532ba5ccd3c1580c0c0f9cf8cb8f71d4854
  element:user:
    identity: 3190d261d186aeead3a8deec202737c7775af5c8d455a9e5ba958c48b5fd3f59
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 3ff564cde918a018d17ffe15357b04fcfd8ae7d238e011ea841b43535546a20f
    definition: ede867d61480df716a2ce23b1ad8042dc9d44c7092d726bce628f49840872c13
    sections: f4de73285978f39e9453f04223e22d8a8c0433589e1e7672021fa006dff0a193
  element:view-composition:
    identity: f702f4cf234fec557e751397a92cfe850194212afbb449a03de2f4cb38bfd5ad
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: f51ad48275128167febf6df5118a91cb43b2080462177f4cf12c4c8232092dba
    title: 3f99d570aa8051134e7e0b5dd9f97e7cd13f3109fcfa0912abe313c6b4041ed8
    definition: e4986d0224f4ede8c369323207e9af7577106426e0f0a168b9e2606dc7126741
    sections: 177a6372c7206d26854c31d09ac49aa8b5c057832a28384a3b0069b74be14134
  element:view-presentation:
    identity: 34d229ce38e1dd2f62ca8ea86e241fac9a46543e8015cf9e248140374cca5d3f
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: f51ad48275128167febf6df5118a91cb43b2080462177f4cf12c4c8232092dba
    title: ee51fac6846dd48170abcf49c118db1ba8911dc844270d70f96cbbb18507b761
    definition: bb4dd49022810150c6381f489193cd6e812eff83bad5aa97712d69f0ecb526e0
    sections: 94079dcc6a78d3769501a71620c705d9e58c985f0b3ef3f7bc5de7661e0ba6df
  element:views:
    identity: f51ad48275128167febf6df5118a91cb43b2080462177f4cf12c4c8232092dba
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: fb82f09f8ed3059e3b6ae88f711059d5027708fc741b62a73d9a74fa3c8ffaab
    definition: fefe8d75445ef22b17c9155b1dbdd1a9e478fa473ca9b15745aab2e71b14821f
    sections: 2bfb7d2af770e3f10bf23fbb2d1815ac897b817a416b0db20b8b31bda2c96d7a
  element:visual-presentation:
    identity: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: 34d229ce38e1dd2f62ca8ea86e241fac9a46543e8015cf9e248140374cca5d3f
    title: 3b6219f8633dcb41756f367890c941d6cbb94a76eaf76edf47ba3f7f43df69aa
    definition: 8e13507208dc12b5c3fbbcc68e785003db1f0dcae3e3e05a619bdc088c4aee40
    sections: 59e704347874d068860db7532f06ffa5250d090646a28f2397e17e745e776f60
  element:web:
    identity: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 6350f0c2ac05de0bb56b9e8a30a05a84d22ac153482c57b3ff129dbcfe8b2553
    definition: 61c21ebffb7ff23c7b13e7a400ea66f5a7d52ede4917d1fd58a7980d32b5ada1
    sections: 4f34143f019e0f24c762cb92eba998b991042085e98fe481375adc49da44061a
  element:workspace-commands:
    identity: f56f0926544d505a0c25c6ee3543b2cfd7c846be1eab05328491ca6ca9e370c9
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 696f3bea8a13586339060f3825905ff046a42f060100f9ddb3ff47259e3510e3
    definition: 274a3148fd131776636327cf624b32bb8d0ddecef5548216c513a8865acd629c
    sections: 906c9f052d2ed227b7127565c1504bba5d0f18a6f7f5d96f2ecaedd42874f712
  element:workspace-init:
    identity: 58480888b99ca6de2cf3d3811a9357e6af5338483b33188f9ae6da369b23d1c1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 1c83025d79cf22e8a80f36fe90e5a8413b125667dd2ba4941936b40b3f1a8bff
    definition: ad750849eaaff9d168b7b0e9892450cbf76197367974b14dd420f3a410563ad6
    sections: c3e41d433f99955de6c30a31225a8c96ac83f93964d87e232a696aa90346ec05
  element:workspace-init-update:
    identity: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: deeec319f70e9ad11895722fd6f78db49c3474feff408456d506982cee8db616
    definition: 25bac195e922489b596e21804dd4ceaf95c6639e3e4be5e9bf33c8e6c219a9df
    sections: 2e3b34d7a7044398c81cf06e4ef4ce383cc12e492c9a1839d782317ea51c5fc2
  element:workspace-update:
    identity: 567a407f54293dfe6e9a1d71ae85e574b3f25de5142433c540a8a4ddfbbdf350
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 2c1dd85420d4e9602fd305721eda76cfe48ae82b5b1b30384d60e46d83b27133
    definition: a2c8364c7e562eb555da6131d747d5cdfbd46d95b57d67dc135e2f6f94d12b97
    sections: 7974b5ceaa340d60027bb44727846463bfbde7d2b02e7ed4420982cefb6f6616
  element:xirang-contract-delivery:
    identity: 7ef6ddbeb334736272072f175d6f6fd7a777bdfee0bf7e61f1f70dc3a307de8e
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: 8b41fa568636d6349a1362a232a42d93513e3a14140196b04aa8bf74ca81f6d0
    definition: 5513844357ba303de43b95d37c08b7c958ed1a41ad786ccb60f293b272b260a0
    sections: a0a9f6770d036cc632a7706cb38d5c4771c0dfb4004814ba41c625129d3370ed
  element:xirang-diff-overlay:
    identity: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: fb47056045a8a5e44438348aacd4af7fd1073a5028f8b0f1139be691cd2496ab
    definition: f232cb61889b4a43990ec13d9f637dba014dbbf67ee52745e79a902f47523cf1
    sections: 2cdcee9121e8e76a952671e320e08a7032c217b0c0d93af781e5cd2025cdc8b2
  element:xirang-projection-service:
    identity: e0515796e4d39daee058f92491f6618827a3a3da7a77fbff6472820cad02d0e2
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: 0b53a3dc2135f1e68dc2eba007b156c3423a2576b71c0b9b9d6445f78e4f038b
    definition: 4902feb1a91c6a7269695c2cf1dfd4e52858eab41bea050ddd25f2cb55e7fd5c
    sections: 6f024edd4e2b3f540c0432c82746451fa26a5cd8bf6f92738baf2db9c023482e
  element:zoom-level-presentation:
    identity: cb8b7a901f126d1d62af1681181979e0d60d09c165cab290874a5d6dc7b33107
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    title: 0131cf4ef6c1c8b45b77439a6ae676d84e1185be68333f9ebfbe138551f9bf5d
    definition: f61f25cb44c73e9a84114c51ff36820557e3dc02de1572be3b93b3235c88b2d9
    sections: f00fd7511b91327b87ede72036ac0f0020047178937ea5b4f9e4559baa09a626
  "relationship:archive-role\0responsible-for\0change-closure": {}
  "relationship:change-closure\0consumes\0agent-exchange": {}
  "relationship:change-closure\0consumes\0semantic-delta": {}
  "relationship:git-adapter\0extends\0change-closure": {}
  "relationship:metamodel\0constrains\0hierarchical-elements": {}
  "relationship:metamodel\0constrains\0relationships": {}
  "relationship:neovim\0supports-presentation\0text-presentation": {}
  "relationship:optimization\0consumes\0agent-exchange": {}
  "relationship:quality-cli-gate\0consumes\0agent-exchange": {}
  "relationship:snack-role\0responsible-for\0snack": {}
  "relationship:user\0constrains\0agent": {}
  "relationship:web\0supports-presentation\0visual-presentation": {}
  "relationship:workspace-commands\0consumes\0agent-exchange": {}
  "relationship:workspace-init\0produces\0agent-exchange": {}
  view:workflow:
    identity: 1688d51cb2decc79d2c2d21d78c57a76c7ed3e9bd2a2e245da0c35e213c857a9
    include: 1dd5d515256a683800cb48ec2ed27f8bfbe73b0bb7d8eea1aff168ee364d4a4d
    of: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 5fa5c70451b7823d34a7160c73497c84878d6e262570cc2ace863b0e95d467a2
-->
