---
change: enduring-model-authoring
entity: confirmed-design-record
semanticModelFingerprint: 55dfc721e1c9683ac0c26ee0f137368d100054d6d177e9d778fc6f13b394aeb3
---
schemaVersion: 4
context: change
relatedIdentities:
  - authoring-conventions
  - element-declaration
  - element-contract
  - change
  - semantic-model
  - semantic-delta
  - change-plan
  - change-artifacts
  - proposal-document
  - design-document
  - tasks-document
  - design-exploration
  - design-record
  - confirmed-design-record
  - change-formation
  - task-decomposition
  - propose
  - quality
  - agent-exchange
  - change-creation
  - artifact-workflow-commands
  - collaboration-structure
  - explore
  - design-record-operations
  - apply
  - review
  - reviewer-protocol
  - project.root
  - optimization
  - apply-quality-integration
  - workspace-commands
  - validation-commands
  - post-propose-validation
  - status-command
  - artifact-graph
  - snack
  - snack-workflow
  - intent-first-path
  - implementation-first-path
  - snack-role
  - propose-workflow
  - artifact-authoring
  - expected-command
  - hierarchical-elements
  - relationships
  - apply-workflow
  - business-specification-standard
  - acceptance-case
  - section
  - semantic-model-build
  - relationship-semantics
  - semantic-validation
  - arch-validate
  - arch-impact
  - arch-plan-remove
  - references-home
  - skill-generation
  - element-kind
  - metamodel
  - semantic-delta-entry
  - deterministic-operations
  - change-sync
  - realization
  - realization-process
  - agent-prompt-guidance
  - tdd-checkpoints
  - agent-workbench-projection
  - list-command
  - change-archive
  - quality-cli-gate
entries:
  - identity: definition-conceptual-necessity
    nature: normative
    decision: accepted
    content: |
      用户认可通用写作原则：Element Definition 围绕概念的本质属性、独立存在的理由和抽象边界展开。仅当例外、特殊情形或处置方式对界定概念本身不可或缺时，才将其纳入 Definition。依据是概念必要性，不是发生频率。
  - identity: enduring-semantics
    nature: normative
    decision: accepted
    content: |
      用户要求把长期模型视角也用于 Contract 等语义表达。Semantic Model 长期存在，不应因为某项内容是当前 Change 的重点就过量强调它。以 change-drafting 工作区 8d5245ae6 封存的草案为讨论依据，关注语义组织和主次，而非文字润色。
  - identity: change-focus-and-model-perspective
    nature: normative
    decision: accepted
    content: |
      用户确认作为整个 Semantic Model 的通用建模原则，而非仅 Propose 的写作技巧：面向长期目标模型本身表达。Change 本身着重于改变的点没有问题。Change 决定哪些语义需要变化，目标模型中各对象的概念、职责和抽象层级决定承诺的归属、组织、详略与主次，不以本次 Change 的关注程度决定。Delta 中将成为模型的目标内容按此原则编写。围绕这次改变展开的大部分信息由 proposal、design、tasks 承载；各概念的细分边界仍待讨论。
  - identity: drafting-failures
    nature: normative
    decision: accepted
    content: |
      用户认可根因是以 Change 为中心编写 Semantic Model，而非以 Semantic Model 为中心吸收 Change；以下三个问题都需处理。以 change-drafting 的 8d5245ae6 为对照：1. 工作面漂移告警是该 Change 的重点，但对归档只是辅助行为，不应在归档 Contract 中抢占主次。2. 不在 project-tooling-configuration、config-command、workspace-commands 与 change-archive 各自完整展开同一版本检测机制；保留各自的承诺和差异。3. 区分长期约束和本次实现选型，不把为 Exchange 证据检查选择的逐段 lstat 等实现步骤自动固化为长期规范，不能因此丢失明确约束与安全、可读性、诊断结果。
  - identity: history-independent-reading
    nature: informative
    decision: accepted
    content: |
      用户将此前“假设这是初次建模”的自查视角修正为站在 Semantic Model 整体的立场。用户原话：“在没有 change 这些过程信息，只看 semantic model 的时候，会怎么样的去组织它？” “当 change 被 forgotten 的时候”可以帮助放下过程信息，重点是只看模型本身时局部与整体的关系、内容之间的协调和主次权重是否合理，而非设想某个时间点。相同目标经不同变更顺序形成时，语义归属、层级和主次仍应合理，不要求逐字相同或重写整个模型。
  - identity: change-composition-and-artifacts
    nature: normative
    decision: accepted
    content: |
      用户确认：在语义组成维度，Change 由 Semantic Delta 与 Change Plan 共同组成。Change Artifacts 仅指直接承载并持久化这些内容的制品集合，即 Semantic Delta 制品与 Change Plan 制品（proposal.md、design.md、tasks.md）。它不是与 Semantic Delta 并列的另一类语义内容，也不属于 Change Plan 的子概念。
      Record 是独立的决策依据；Quality Record 保存实施基线、独立评价和优化交付事实；Exchange 承载本地协作与交接资料。三者均不属于 Change Artifacts，与 Change 的关联或共同封存不改变其职责。Tasks 表达要完成的工作及其处置状态，不能用进度标记替代独立评价或验证事实。
      用户选择方案 A：Change Artifacts 作为 change 的 Contract 中的一个 Section，说明哪些制品共同表达 Change 及其边界。移除独立的 change-artifacts Element，不增加 Change Composition 层级；具体制品的内容规范由相应 Element 承担。将原 change-artifacts 中的制品定义加载、CLI 校验、Candidate 文件定义、指导交付等仍适用的承诺分别归入相应 Realization 能力，不能因移除 Element 而丢失这些承诺。
  - identity: change-plan-authority
    nature: normative
    decision: accepted
    content: |
      用户确认 Change Plan 对本次演进具有独立约束力，并明确“change-plan其实是change的关键组成， semantic delta反而才是次要的”。Change Plan 承载本次演进意图与落实安排，说明动机、改进目标、范围、关键决策及如何实施和验证。已确定的范围、决策与实施要求对本次落实有约束力；背景、理由、备选方案和建议不因写入 Plan 就自动成为要求。实现满足目标语义但违反已确定的本次实施约束，仍不合格。
      Change Plan 不独立定义目标模型语义，本次实施约束不自动成为后续项目规范。当前 Semantic Model 与 Semantic Delta 共同确定目标模型；需要长期成立却只写在 Plan 中的承诺应补入目标模型，不能用 Plan 替代遗漏的目标语义。
  - identity: proposal-intent-completeness
    nature: normative
    decision: accepted
    content: |
      用户确认 Proposal 应在本次演进意图层面完整自足。即使不阅读 Design、Tasks、Semantic Delta，用户也能仅凭 Proposal 理解要解决的问题、希望取得的改进、预期变化、范围边界与影响，判断本次改变是否符合自己的意图。该完整性不要求再写一套目标行为规格。
  - identity: change-plan-decision-questions
    nature: normative
    decision: accepted
    content: |
      用户提出理解 Change Plan 的五个问题：“为什么要改？ 改成什么样？ 怎么改？ 值不值得改？ 如何确保改到位？” 除了表达动机、预期改变、方案和验证，Change Plan 还应保存 Explore 中关于“值不值得改”的讨论所得，不能只留在探索会话中。
      用户确认价值判断的分工：Proposal 负责说明“为什么值得做这件事”，保留决定进行这次演进及划定其范围的价值与取舍依据；Design 负责说明“为什么值得这样做”，保留选择具体方案的理由、重要备选方案及其成本、风险与取舍。按实际决策保留重要依据，简单变更可简述，不强制每个 Change 做正式成本收益分析。
  - identity: design-solution-completeness
    nature: normative
    decision: accepted
    content: |
      用户认可 Design 以完整表达解决方案为核心。未参与 Explore 的读者，阅读 Proposal 和 Design 后应能理解本次改进的整体方案、为什么这样设计、如何起效，以及如何确保改到位。用户指出 Explore 阶段已有 Record 随讨论动态记录关键决策；Design 按解决方案组织说明，保留理解方案所需的决策及理由，而非复写一份决策记录。
  - identity: explore-change-value
    nature: normative
    decision: accepted
    content: |
      用户确认独立判断改变本身是否值得是 Explore 的基本职责。区分问题是否成立、是否值得改及改到什么程度、方案是否可行有效且代价合理。对照维持现状的后果、利用已有能力或缩小范围的可能性，权衡预期收益、实施与长期维护成本及风险；新证据或方案细化改变这些依据时重新判断。可行且有效的方案仍可能不值得做。
      必须判断，不必每次询问或做正式成本收益分析。收益明确且代价合理时简述依据并继续；收益有限或代价明显偏高时主动说明，能有依据地建议不做、少做或换一种方式。改变用户意图或范围、取舍依赖用户偏好或未决业务判断时请用户裁决，不替用户否决。用户了解代价后仍明确要求实现，尊重其决定，在授权范围内继续。重要判断与取舍依据随设计确认进入 Record，Propose 按已确认分工组织到 Proposal 和 Design 中。
  - identity: tasks-by-improvement
    nature: normative
    decision: accepted
    content: |
      用户确认：Tasks 以本次 Change 的改进目标为中心组织，而不是以 Semantic Delta 为中心。即使没有任何语义差量，一个 Change 也完全可以具有独立、完整的实施目标与验证要求。实施工作与语义变化不一一对应：修复实现以满足已有 Contract、保持规范不变的重构、消除技术债或补充测试都可能需要实施而不改变模型；仅纠正模型描述、实现已经正确时，有 Delta 也未必需要改动实现。依据本次演进意图、方案约束和适用的模型语义确定需要落实和验证的工作。
  - identity: task-completion-basis
    nature: normative
    decision: accepted
    content: |
      用户确认取消“每个实施目标必须引用 Contract”的普遍要求。每个实施目标必须具有明确、可核验的完成依据，可来自 Proposal 的预期改进、Design 已确定的方案和实施约束、适用的目标 Semantic Model，或它们的组合。需要实施的模型承诺仍必须得到覆盖，不能因允许引用其他依据而遗漏。Tasks 据此组织可判断完成情况的目标与验证要求，跟踪实施和修正进度，不重复定义目标语义。
      例如仅消除四个 CLI 入口重复的版本检测实现并保持外部行为不变时，原有 Contract 在改动前可能已全部满足，仅证明仍满足原有 Contract 不能证明完成了改进；还需核实消除重复这一目标实际达成。
  - identity: tasks-applicability
    nature: normative
    decision: accepted
    content: |
      用户修订并确认：一个完整 Change 必须具备 proposal.md、design.md 和 tasks.md，Semantic Delta 可为空。实施目标按实际工作需要安排，不由 Intent-first / Implementation-first 形成路径或 Delta 是否为空决定。需要实施和验证的新功能、保持模型语义不变的重构、无需改实现但有独立待验证目标，均应列出实施目标。仅修订模型概念定义且无其他待落实工作、通过 Snack 补充已经完成且无遗留工作的改动，均在 tasks.md 中声明 `## Goals: none`，不虚构实施目标。需跟踪的修正写入 Required Corrections。无实施目标不免除适用的验证、审查或其他质量要求。
  - identity: enduring-commitment-test
    nature: normative
    decision: accepted
    content: |
      用户认可区分本次演进需要实现的内容、演进完成后实际存在的内容、以及项目在目标状态下需要持续遵守的规范性语义。判断一项要求是否应成为模型承诺：“假设本次 Change 已经完成并封存，未来 Agent 在维护项目时改变了这项内容，是否会因此违反项目仍然成立的用户意图？”会则模型应表达；不会则不能仅凭它已被实现或长期存在就把它定为规范。现有模型已完整表达的承诺无须再为此产生 Delta。此判断决定规范内容取舍；从 Semantic Model 整体看局部的职责、层级与相对重要性，决定如何组织和表达。
      版本漂移时方向明确的告警、不中断原操作、各入口按一致规则判定属于持续保证。复用现有代码、本次不增加第三方依赖、实际使用某个共享函数并不自动成为长期约束；若用户明确要求必须由统一组件负责以避免各入口独立判定，该架构约束应进入模型。放弃备选方案的理由由 Change Plan 承载。
  - identity: change-definition-boundary
    nature: normative
    decision: accepted
    content: |
      用户确认结构部分中 change 的完整目标 Definition。以一项或多项改进共同构成的交付整体界定 Change，不以处置方式或验证机制界定它。各项改进须实际达成，如何取证与复审遵循 key-path-retention 的决定。交付与放弃的行为及后果由 Change Closure 规范。Definition 的调整不将本次演进的实施约束自动变成长期模型承诺。
  - identity: artifact-responsibility-review
    nature: normative
    decision: accepted
    content: |
      用户明确允许在整体设计讨论中重构 Change 相关制品的职责和边界。重新审视职责，不以现有分类为前提。Record 与 Change 的关系按 record-as-decision-basis；制品边界按 change-composition-and-artifacts。具体结构和实施方式未定。先讨论整体，提示词另议。
  - identity: record-as-decision-basis
    nature: normative
    decision: accepted
    content: |
      用户选择 A，并指出现有 Propose 已根据 Record 核对 Change 是否完整覆盖，实质上已经是 A。Record 是独立于 Change 的决策与确认依据，用于形成、核对和修订 Change，也可用于 Build；不作为 Change Plan 和 Semantic Delta 之外的第三个语义组成。绑定、后续修订及随同封存不改变这一职责。
      Propose 必须对照适用的 Record 核实已采纳的决定在 Change 中得到完整落实。仅约束本次实施的决定遗漏于 Plan 时，Change 不完整，需要修订 Plan，不能让执行者自行从 Record 补齐；持续生效的规范承诺由目标模型承载，已有语义满足时不为覆盖而虚构 Delta。保留既有覆盖核对机制，不把它当作新引入的阶段。
  - identity: decision-scope-handoff
    nature: normative
    decision: accepted
    content: |
      用户确认：Explore 在形成决定时明确其适用范围，Record 忠实保留用户意图、关键决定、依据及适用范围，让下游脱离会话也能辨明哪些只约束本次演进、哪些在目标项目中持续成立。即使 nature 和 decision 相同，作用范围也可能不同。Record 的写入标准应保证完整传递意图和决策，不能仅以是否足以写出 Contract 和 Acceptance Case 衡量。
      Propose 根据实际范围组织并核对整个 Change：问题、改进目标、价值判断与边界落实到 Proposal，解决方案、实施约束与取舍落实到 Design，实施目标与验证要求在适用时落实到 Tasks，持续规范核对 Expected Semantic Model。同一决定可以影响多个位置，不能到 Propose 才猜测用户原意。
      “不允许引入新的第三方依赖”若只针对本次 Change，是实施约束；若为项目长期要求，是项目规范。两者即使均已确认为规范性要求也不能混用。本次只确认职责分工，未决定是否增加结构化字段。
  - identity: change-creation-consolidation
    nature: normative
    decision: accepted
    content: |
      用户确认将 change-creation 的有效承诺合并到 CLI 的 artifact-workflow-commands，移除独立的 change-creation Element。保留程序化创建活动 Change 目录、按需创建父目录、kebab-case 名称校验、拒绝非法名称或重名及对应验收边界，与该命令既有的身份、Exchange 等要求一并理解。移除的是重复建模，不是创建能力。Change 直属组成仅为 Change Plan 与 Semantic Delta。
  - identity: record-collaboration-structure
    nature: normative
    decision: accepted
    content: |
      用户确认方案 A：把 design-record 及其子 Element confirmed-design-record 从 Explore 整体迁至 Realization 的协作结构。前者表达跨阶段维护意图、决策与确认依据的协作机制，后者表达该机制维护的记录制品。Build、Explore、Propose 等阶段按各自职责使用该机制和记录，以实际协作关系表达，不把记录作为单独的推进阶段。CLI 的 design-record-operations 仍归 deterministic-operations，负责确定性操作。
      用户确认名称：机制为 Decision Recording（决策记录机制），制品为 Decision Record（决策记录），CLI 能力为 Decision Record Operations（决策记录操作）。记录涵盖用户意图、关键决定及其依据，不局限于 Design 方案。
  - identity: improvement-and-implementation-goals
    nature: normative
    decision: accepted
    content: |
      用户认可区分改进目标与实施目标。每个 Change 都有一项或多项改进目标，由 Proposal 说明本次要取得的成果，贯穿 Design、Apply 和 Review。Design 说明实现方案及如何验证各项改进确实达成；Apply 以达成改进为目的组织实施和验证；Review 以改进目标为单位独立评价，结合实施目标核实工作完整性，并核实组合结果。
      Tasks 按需组织、跟踪为取得成果需要完成的实施目标及其验证，不定义改进目标。一项改进可由多项实施目标共同落实，一项实施目标也可支撑多项改进，无须一一对应。没有实施目标不意味着没有改进目标；所有任务都完成也不能证明改进已达成。
  - identity: key-path-meaning
    nature: informative
    decision: accepted
    content: |
      用户认可区分每项改进赖以成立的必要结果或条件与全部规范性验收要求。必要条件可能来自改进本身、必要方案约束或目标模型，不是在多个改进目标中选出少数需要完成的目标。原本为避免边缘细节挤占主要结果的验证、反复 Review 而引入的 Key Path，与明确的改进目标及按风险取证的职责重叠。用户决定不再把这一区分固化为单独的框架分类。
  - identity: key-path-retention
    nature: normative
    decision: accepted
    content: |
      用户确认退役 Key Path 作为 Xirang 的独立框架概念。Change 不必识别、标记关键路径，Design 不单独维护关键路径，Apply 和 Review 不以该分类安排工作，修正或优化不因触及所谓关键路径而单独触发独立复审。不限制具体项目在一般工程意义上使用这个词，也不另设同义分类。
      按每项改进实际要取得的成果组织实施、验证和独立审查。优先取得足以证明各项改进确实达成的可信证据，不能用完成任务或补齐边缘测试代替。按目标性质核实必要行为与约束，工作流从实际入口核实到结果。外部系统的具体取证方式按 external-systems-guidance-scope 的决定由用户按需确定。必要证据暂时不可得可说明缺口先审，补齐前不得认定实施完成。
      实现义务与取证投入分别判断。所有适用的目标语义和本次落实要求都须满足；已证实的偏差必须处置。对有现实依据的严重风险和重要回归深入核查，其余按风险取证。默认各项改进有可信证据、重要风险已充分核查即可停止主动搜索；遵循项目更严格的适用要求。修正与优化后依据累计实际影响、原独立评价是否仍适用、现有证据和剩余风险判断复审需要与范围；必须解决一个缺陷不等于必须再次独立审查。
  - identity: early-review-by-value
    nature: normative
    decision: accepted
    content: |
      用户确认保留提前局部 Review，作为主 Agent 按需安排的能力。受审部分须已完成、提交且可独立验证；当提前发现问题能减少后续返工、降低风险或影响后续实施决策，且预期收益值得额外审查成本时，主 Agent 可以提前委派。目标重要、Change 规模大或任务多本身都不触发提前审查，不要求 Key Path 标记。提前局部 Review 不替代整体 Review。
      例如前两项实施目标建立共享机制，后续八项都将依赖它，提前发现缺陷可以避免大规模返工。若工作相互独立，或只剩最后一项且后续工作无法从早审获益，则不因目标重要而额外安排早审。
  - identity: review-subject-by-purpose
    nature: normative
    decision: accepted
    content: |
      用户确认按目的区分审查对象：提前局部 Review 评价已完成、已提交且能独立验证的实施目标，以提前发现问题、减少返工；分组 Review 评价一组相对独立的改进目标，判断各项改进是否达成；整体 Review 面向整个 Change，判断各项改进及其组合效果能否解决用户原始问题；复审面向修正或优化及其实际影响，核实问题是否解决、有无回归、原有结论是否仍成立。
      统一工作面版本一致性提示涉及统一检测机制、接入各 CLI 入口、完善更新提示三项实施目标。只有检测机制完成时，可以就该项独立验证和早审，但不能据此判定整项改进已经达成。
  - identity: proposal-improvement-references
    nature: normative
    decision: accepted
    content: |
      用户确认 Proposal 显式、独立地表达每项改进目标，给出清晰可识别的名称和预期结果。Design、Tasks 和 Review 可以直接引用这些改进目标，不强制引入另一套编号体系，也不要求维护改进目标与实施目标的映射表。即使 tasks.md 声明 `## Goals: none`，也能从 Proposal 识别并引用各项改进目标进行审查，分组 Review 的范围不能依赖 Tasks 中的实施目标编号来确定。
  - identity: skip-work-and-improvement
    nature: normative
    decision: accepted
    content: |
      Agent 依据现有跳过规则和两类目标的区分推导，告知用户后未受反对：跳过实施目标不等于放弃改进目标。用户明确跳过工作时，若会使原有承诺无法兑现，须按用户裁决通过 Propose 修订 Change，不能以任务的跳过状态免除改进目标、本次实施约束或适用的模型承诺。仅跳过某种验证方式时，按剩余证据判断相应保证是否成立，跳过本身不构成验证通过。
  - identity: delta-section-task-coverage
    nature: normative
    decision: accepted
    content: |
      用户确认保留从需要落实的 Semantic Delta 到实施目标的显式覆盖。每个需要实施的变更 Section 都须由实际交付它的未跳过实施目标引用；仍按改进目标组织 Tasks，不要求每个实施目标都引用 Contract，也不按 Section 拆任务。没有任何语义差量时仍可有独立的实施目标。
      保留 CLI 对未引用的变更 Section 的覆盖警告，由 Agent 核实是否确有工作遗漏。需要落实却未被引用的须补齐，单纯澄清表述、无需实施的不因此虚构任务。跳过项的历史引用不计入当前覆盖，引用存在也不证明相应承诺已经落实。
  - identity: explicit-no-implementation-goals
    nature: normative
    decision: accepted
    content: |
      用户提出“如果是的话，我感觉直接 tasks.md 支持一个 goals：none 特殊声明就可以了”，确认用以下方案取代此前通过 Change 元数据决定是否省略 tasks.md 的方案。完整 Change 一律有 tasks.md。Propose 与 Snack 使用同一记法，CLI 从任务文件本身判断：有实施目标时按常规 `## Goals` 列一个或多个 G<n>；无实施目标时写 `## Goals: none`，可仅有这一行。出现需要跟踪的修正时可在 `## Goals: none` 后接非空的 `## Required Corrections` 及修正条目。`## Goals: none` 与实际 Goals 互斥。缺失文件、空的 `## Goals`、仅有修正而缺少目标声明均不表示已声明无实施目标。
      例如无实施目标但需跟踪修正时：

      ## Goals: none

      ## Required Corrections

      - [ ] R1: 修正版本检测的边界条件

      明确无实施目标与遗漏任务文件必须可区分，不表示没有改进目标，也不免除验证和审查。
  - identity: retire-formation-metadata
    nature: normative
    decision: accepted
    content: |
      用户确认取消 Change 目录下 `.xirang.yaml` 的框架依赖，不再按 `formation: implementation-first` 或其他此文件中的字段决定任务文件和任务布局，不引入 `implementationGoals: none` 元数据。已有 `.xirang.yaml` 文件不必删除或迁移，历史记录不必改写。保留 Intent-first 与 Implementation-first 两条形成路径，作为 Realization 中形成 Change 的过程，而非必须持久化的 Change 属性。任务制品统一要求，实施目标适用性由 tasks.md 自身表达。
  - identity: snack-reconciles-existing-work
    nature: normative
    decision: accepted
    content: |
      用户选择 A：Snack 只调和已有实现，已完成且没有需安排的实施目标时写 `## Goals: none`，不为已完成的工作补写实施目标，也不规划尚未完成的工作。发现已确认的改进目标尚有缺口时，须说明缺口，不得以已有实现为限擅自缩小改进范围，也不得把尚需安排的实施目标声明为无需安排。用户可以继续开发后再次 Snack，或转入 Propose 为剩余工作形成计划。是否需要安排实施目标取决于实际工作，规划剩余工作由 Propose 承担。
      例如用户希望统一四个 CLI 入口的版本检测机制，调用 Snack 时只完成三个。Snack 指出剩余入口未落实，不能把改进目标改成只统一三个入口，也不自行编写第四个入口的实施任务。
  - identity: proposal-without-source-inventory
    nature: normative
    decision: accepted
    content: |
      用户确认删除 Proposal 中单独维护的 Source Impact 清单，包括 Behavior Source 与 Architecture Source 两套枚举。用户原话：“yes，我觉得是删除，因为这个等于是做了重复的工作。 保留影响分析是合理、且必须的，因为semantic delta 依赖这一个。”
      Proposal 仍须面向用户讲清本次改进的范围、边界和实际影响。形成或调和 Change 时，Propose、Snack 必须依据已确认意图、当前模型和适用的项目证据分析影响，确定需要变化的 Contract 及结构等模型对象，并核实有无遗漏；据此形成 Semantic Delta，不再以 Proposal 中的逐对象清单驱动或限定 Delta。模型实际变化由 Semantic Delta 精确表达，改动索引由 CLI 派生，不在 Proposal 里重复维护。CLI 派生的索引能说明已写入哪些变化，不能替代判断哪些变化本应写入的影响分析。
  - identity: design-precedes-semantic-delta
    nature: normative
    decision: accepted
    content: |
      用户确认 Design 是形成 Semantic Delta 的前置依赖。Change 制品的逻辑形成顺序为 Proposal 明确改进意图与目标 → Design 明确完整解决方案 → 依据影响分析形成 Semantic Delta（可为空）→ 形成 Tasks（列出实施目标或显式声明 `## Goals: none`）。依赖上，Design 依赖 Proposal，Semantic Delta 依赖 Design；只有 Proposal 时，Design 已可推进，Semantic Delta 尚不具备前置条件。
      影响分析是形成 Delta 的必要工作，不是新的制品，可以在 Design 完成前就开始，并根据完整意图与方案核对哪些是本次实施决策、哪些是模型需要持续表达的规范。形成顺序不限制探索中的反复推敲。
  - identity: change-consistency-and-conflict
    nature: normative
    decision: accepted
    content: |
      用户确认不设 Change Plan 与 Semantic Delta 之间的普遍优先级，分别明确权威范围并要求整个 Change 一致。当前 Semantic Model 与 Semantic Delta 唯一确定 Expected Semantic Model，Change Plan 不参与模型推导。Change Plan 对本次演进中已确定的要求具有约束力。两者必须共同忠实表达已确认的用户意图；存在实质冲突时 Change 尚未就绪。依据已确认意图修正错误的一方，依据不足时请用户裁决，不能以模型推导结果代替对意图的判断。
      例如用户明确要求版本漂移只告警、不阻断操作，Proposal 与 Design 准确表达了这一点，但 Semantic Delta 规定阻断操作时，应修正 Delta，而不是按错误的 Delta 实施。
  - identity: decision-scope-in-content
    nature: normative
    decision: accepted
    content: |
      用户选择 A：Decision Record 保持条目的 identity、nature、decision、content 四个字段，不新增 scope 字段。适用范围由 content 准确表达，下游 Agent 无需原始会话即可区分本次演进的要求与持续生效的项目规范。同一决定包含两类约束时须讲清各自适用范围，不强制为分类拆成不同条目。
      “本次改造不得引入新的第三方依赖。”与“项目不得引入新的第三方依赖。”都可以是 normative、accepted，前者只约束本次实施，后者是长期项目规范。
  - identity: impact-vs-contract-responsibility
    nature: normative
    decision: accepted
    content: |
      用户认可区分受到影响的 Element 和自身规范性语义发生变化的 Element。共享机制集中表达完整规则及适用范围。仅因共享机制适用而受影响的入口，不必为此修改 Contract 或逐个声明接入；入口自身独立承担的承诺、特殊条件与例外在相应层级表达。若仅改变工作面版本比较规则而各入口职责不变，只需修改共享机制的 Contract；某入口特有的工作区回退规则则在相应入口表达。
      用户指出 change-drafting 已经列出关联 Element，仍把类似内容写入多份 Contract，没有利用 Semantic Model 的层次与联系，违背自顶向下的规则。要发挥抽象分层的作用，让用户在关心的层级理解所需内容，避免分辨大量重复和无关细节的注意力负担。
  - identity: plan-related-element-navigation
    nature: normative
    decision: accepted
    content: |
      用户明确 Change Plan 应指出关联的 Element。用户原话：“Change-plan中指出关联的element，这个是正确的，一个是需要对semantic model有足够的认知才能知道怎么撰写，另外一个是写出来关联的element可以辅助apply，增加apply时候的token效率（一个是减少检索semantic model，另外一个是只需要关注相邻的内容）。” 形成 Change 要充分理解模型的层次与联系，相关 Element 的指引要支持 Apply 定位所需上下文、减少重复检索和不必要的阅读。关联不等于必须改写 Contract。
  - identity: evaluate-model-structure-in-impact-analysis
    nature: normative
    decision: accepted
    content: |
      用户确认：影响分析不仅要判断现有 Element 的内容是否需要变化，还必须判断现有 Semantic Model 的抽象分层与关系是否足以合理地表达新的用户意图。先从整体职责自顶向下理解各层的承诺和细化，再结合跨层、跨分支的协作关系确定具体语义归属。现有分层或关系不足时，Agent 应主动考虑调整职责归属、补充抽象层级、建立必要关系，而非局限于现有 Element 集合逐个改写 Contract。结构本身是影响分析的对象，但不要求每个 Change 都重构模型。
      例如 change-drafting 中，工作面版本告警横跨配置、委派和归档。应先判断整体保证、共享机制、与各入口的协作关系及入口特有条件分别应由谁表达，检查已有的 Agent 工作面投影与同步等职责能否承载。用户只关心归档时无需在归档 Contract 阅读 SemVer 比较、受管文件识别等共享细节。此例说明判断方式，不预先指定该草案的结构调整结果。
  - identity: design-model-navigation
    nature: normative
    decision: accepted
    content: |
      用户确认由 Design 随解决方案组织关联 Element 的导航：指出相关 Element 的 identity，并讲清与该方案的关系、为什么需要关注。既可指向发生变化的对象，也可指向不变但须遵循或理解的现有规范。不单独维护平铺的 Element 清单，不要求固定表格，不复制 Contract 正文，也不要求这些 Element 都产生 Delta。Proposal 负责改进意图、价值、范围和影响，Tasks 负责实施目标与完成依据。
      Apply 从当前实施目标对应的方案定位所需 Element，按需沿层次与关系扩展阅读，避免重新进行一轮完整的模型检索。例如在工作面版本告警方案中，cli 已有的统一结果与诊断协议即使无需修改也值得指明，其他关联对象分别帮助理解整体职责、受管工作面机制及配置、委派、归档等接入场景。示意中的对象并非必须逐个列出的固定清单。
  - identity: evaluation-of-model-writing-and-navigation
    nature: normative
    decision: accepted
    content: |
      用户认可本次改进的验收方向：让用户与 Agent 用更少注意力获得当前判断所需的完整信息，不能以制品更短代替效果。只关心归档的用户无需阅读版本检测机制的内部细节；各抽象层级能独立理解本层承诺，上层表达整体保证，下层表达具体机制；共同规则归属明确，未来只改变版本比较规则无需同步修改所有接入入口的 Contract。分层精简后已确认的条件、例外、约束、验收结果不能丢失。Apply 能按 Design 定位所需上下文，包括未改动但必须遵循的规范，减少重复检索。
      本次验证分两层：一、以 change-drafting（8d5245ae6）原始设计记录和相同模型基准重新形成 Change，对比原草案与新草案的语义归属、完整性、重复程度和阅读负担。二、在可比条件下实际运行 Propose 与 Apply，对比模型检索范围、读取内容、Token 消耗及承诺遗漏情况；另选一个未参与本次设计讨论的案例，核实原则能否迁移。CLI 查询或提示词交付测试不能替代 Agent 行为验证。这是本次改进的验证安排，不是每个 Change 都要执行的通用流程。
  - identity: model-whole-and-parts
    nature: normative
    decision: accepted
    content: |
      用户明确 Semantic Model 贯穿产品整个生命周期，Change 只对应某次修订。撰写 Semantic Delta 中将进入模型的内容时，要从用户审阅 Semantic Model 整体的立场组织局部。用户原话：“所以说，我要求的是内容之间它是一个协调的，它整体局部的关系是明确的，权重是合理得当的。” 一项内容即使单独正确、可以长期存在、未来修改也无需在多处同步，仍须判断它与整体的关系和在本层应占的分量。不能仅以将来修改是否牵连别处、是否妨碍阅读作为组织恰当的判据。
  - identity: model-coherence-as-authoring-principle
    nature: normative
    decision: accepted
    content: |
      用户认可把整体与局部的协调性作为建模的上位原则。撰写时由 Change 确定哪些语义需要演进，从目标模型整体出发确定局部的结构位置、抽象程度和主次分量；审阅时把受影响 Element 的 Declaration 和 Contract 放回模型，检验只看模型的读者能否准确理解其主要职责、对整体的贡献和各项承诺的相对重要性。单纯没有重复不足以证明归属合理。
      guidance/references/model/authoring.md 的 Model evolution and hierarchy formation 开头，用户认可整体方向的前两段拟稿如下，供 Propose 带入 design.md：

      Write the Semantic Model as a coherent description of the project as a whole. When authoring a Semantic Delta, the Change determines what needs to evolve; the role of each Element in the resulting model determines how its content is organized, the level of detail it requires, and the emphasis it deserves.

      Work top down within the affected scope. At each level of abstraction, establish what the whole is responsible for and how its parts contribute. Use the hierarchy to express refinement and Relationships to express collaboration and constraints. Reconsider the structure itself where it no longer reflects this division of responsibility.

      接续 model-abstraction-and-composition-guidance 中另行确认的抽象、复用与引用段落，最后是从读者角度审阅的拟稿：

      Review each affected Element's Declaration and Contract together, in the context of the resulting Semantic Model, as a reader with no knowledge of the Change. What would that reader understand to be the Element's primary responsibilities, its contribution to the whole, and the relative importance of its commitments? Make sure that understanding matches the intended model.
  - identity: semantic-abstraction-and-reuse-direction
    nature: normative
    decision: accepted
    content: |
      用户对共享写作指导提出：“我想要的有点像是代码编写上的抽象、复用、引用。” 需要将这项原则表达为普遍的语义组织方式，不能局限于所谓共享机制，也不能把使用方的职责理解为写出与被复用内容相违背的点。
  - identity: model-abstraction-and-composition-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/model/authoring.md 的 Model evolution and hierarchy formation 开头拟稿中，抽象、复用与引用部分采用以下主体措辞，由 Propose 带入 design.md：

      Build the Semantic Model through abstraction and composition. Identify the concepts, rules, and behaviors that the model already expresses and reuse them by reference. Where the same underlying knowledge is independently expressed in multiple places, factor it into an appropriate abstraction.

      Express each Element's semantics in terms of these abstractions, so that readers can understand its complete commitments at its own level and follow references to explore the underlying details.

      从已有模型的抽象出发，借助引用和组合完整表达当前 Element 的语义。复用不限于共享机制，也不把使用方的语义写成相对被引用者的差异。读者无需展开底层定义即可判断本层承诺；需要细节时能沿引用深入。模型持续积累的抽象能减少后续重复表达同等复杂度意图的成本。
  - identity: element-definition-essential-characteristics-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/model/authoring.md 中 Element Definition Semantics 第一条的主体措辞，由 Propose 带入 design.md：

      A Definition SHALL express the essential characteristics of the concept an Element represents, why it stands as a concept in its own right, and where its boundaries lie at its level of abstraction. Distinguish it from its parent, children, and siblings where needed.

      Include a detail only when it is essential to understanding the concept itself or distinguishing it from other concepts.

      Definition 要让其他 Element 能直接使用已定义的概念。由本质属性、独立存在的理由和本层概念边界决定内容取舍，不机械枚举包含项与排除项。例如放弃 Change 是合法处置方式，但不是理解 Change 本身所必需的属性。
  - identity: definition-contract-boundary-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认合并精简 guidance/references/model/authoring.md 的 Element Definition Semantics 原第 2、3 条（第 15–16 行）。由 Propose 带入 design.md 的主体措辞：

      Define the concept independently of its current implementation and Change history. A reader should be able to understand what a reference to this Element means elsewhere in the model from its Definition alone.

      The Definition establishes what the concept means. The Element Contract specifies what must hold for it.

      读者只读 Definition 就能理解模型中其他地方对该概念的引用。以概念含义与规范性承诺的区别划分 Definition 与 Contract，不以句式判断定义质量，也不在此重复 Change Plan 的制品分工。
  - identity: contract-completeness-by-abstraction-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/model/authoring.md 中 Element Contract Semantics 第一条（第 20 行）对完整性的判断方式。由 Propose 带入 design.md 的主体措辞：

      An Element Contract SHALL express completely the responsibilities, guarantees, constraints, and behavior the host Element carries at its own abstraction level.

      Judge completeness at that level: can a reader who understands the concepts used in the Contract determine when its commitments apply, what they require, and whether they are fulfilled, without reading its children's Contracts?

      Children may refine or jointly fulfill these commitments.

      完整性相对于当前抽象层级判断。读者可依据模型中已定义概念的含义，独立判断本层承诺的适用条件、具体要求和是否兑现，既能复用抽象，也不把必须理解的本层承诺留给读者从子级补齐。
  - identity: enduring-requirement-vs-approach-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认合并处理 guidance/references/model/authoring.md 第 22 行及第 25 行中关于禁止实现与过程细节的部分。由 Propose 带入 design.md 的主体措辞：

      Scope states this Element's responsibilities and necessary exclusions.

      Distinguish enduring project requirements from decisions made for this Change. Ask: once the Change is complete, could a future maintainer choose a different approach without violating the user's intent for the project?

      Express the guarantees that must hold regardless of the approach. Include a particular approach in the Contract only when that choice itself is an enduring requirement.

      Record the solution, implementation decisions, constraints specific to this Change, and their rationale in `design.md`.

      按用户意图的约束范围判断归属，而非按内容的技术性质判断。若使用统一组件只是本次改造的方案，写入 Design；若用户要求项目始终通过统一组件承担这项职责，目标模型也须表达该长期架构约束。删除此处 pi-native-markdown-preview 的特定项目示例。原第 25 行的 Section 命名规则不在本次删除范围。
  - identity: preserve-meaning-when-simplifying-guidance
    nature: normative
    decision: excluded
    content: |
      用户撤回此前单列 Contract 精简原则的拟稿。整体协调、抽象复用、本层完整性和承诺的范围与强度已经约束表达；以文字数量为独立优化目标可能增加理解负担。纯表达重构仍应保持语义。
  - identity: remove-standalone-concision-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认直接删除 guidance/references/model/authoring.md 第 23 行整条，含来源版本过期的例子，不写替代段落；后续一并清理 guidance/references/model/business-specification.md 中重复的精简要求。追求降低读者的理解成本，而非减少字数。保持模型承诺完整、准确的要求不受影响。
  - identity: acceptance-case-increment-and-clarification
    nature: normative
    decision: accepted
    content: |
      用户确认选取 Acceptance Case 看信息增量。用户原话：“是增量，辅助用户理解是次要的，关键在于可能前面的 sections 表述不够清晰，可能有模糊点，通过 case 可以进一步澄清。所以这里的提示词还需要讨论。” 主要价值是通过具体场景和预期结果澄清其他 Sections 的模糊点，帮助阅读是次要作用。未确认本处的提示词拟稿。
  - identity: acceptance-case-normative-contribution
    nature: normative
    decision: accepted
    content: |
      用户确认 Acceptance Case 本身可以承载规范性信息增量，不要求其预期结果已由其他 Section 唯一确定。用户原话：“yes，因为很多时候规则不可能面面俱到，有模糊的点，这个时候增加案例比详尽规则性价比更高”。规则与案例共同确定 Contract 的规范性语义。规则表达一般承诺；当具体场景能更经济、准确地消除歧义时，可由案例明确预期结果，无须为了满足可推导性再把同一信息展开到规则正文。案例可确定有意图依据的读法，不能与已确定的规则冲突，也不能凭空引入无关需求。
      例如规则“每位用户每天最多领取一次奖励。”案例“用户在 23:59 领取奖励，次日 00:01 再次领取，领取成功。”案例可据已确认意图将“每天”明确为自然日而非滚动 24 小时；仅因规则原文未唯一确定该结果而排除案例不符合要求。取代旧的普遍可推导性判据，适用于模型、写作和审查，而非只删去某一处提示词。具体提示词另行确认。
  - identity: acceptance-case-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/model/authoring.md 第 24 行关于 Acceptance Case 的主体措辞，由 Propose 带入 design.md：

      Use examples in discussion to clarify intent.

      Rules and Acceptance Cases together define the Contract's commitments. Use rules to express general behavior. When a concrete scenario and its expected outcome can resolve an ambiguity more effectively than elaborating the rule, express them as an Acceptance Case.

      Preserve confirmed examples and select additional cases for the information they contribute to the Contract.

      规则与案例共同确定承诺，完整性针对整个 Contract。选择案例以其补充的信息为依据，取消结果须从其他规则推出的要求。Contract 更新时的关联复核另行表达。
  - identity: review-related-content-on-contract-update
    nature: normative
    decision: accepted
    content: |
      用户要求：“然后就是 contracts 更新的时候，所有相关内容需要考虑更新，acceptance case 也属于需要考虑的。不过这个内容应该写在其他地方”。修改 Contract 时应检查所有相关内容是否需要随之调整，包括受影响的 Acceptance Cases。复核义务不等于无差别改写；本要求属于模型演进时的维护职责，不放入案例选取与表达的指导。
  - identity: review-contract-revision-impact-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认替换 guidance/references/model/authoring.md 的 Model evolution and hierarchy formation 原第 8 行首句，并在明确 Reference 后确认将复核触发范围从 Contract 扩至 Element。由 Propose 带入 design.md 的主体措辞：

      When revising an Element, trace the impact of the revision within the Element and across the Semantic Model, using the Element hierarchy, Relationships, References, and available search tools. Review all affected content, including rules and Acceptance Cases, against the intended model. Update whatever is no longer accurate, complete, or consistent.

      修改 Element 时复核同一 Element 内及跨 Element 的影响，Definition 的含义或边界改变，即使 Contract 未改，也可能影响引用方。层级、Relationships、References 与搜索工具共同帮助确定复核范围。Contract 修订包括新增、调整与澄清，修改规则时检查相关案例，修改案例时也检查相关规则。复核所有受影响内容，只更新确须改变的部分。
  - identity: semantic-references-vs-relationships
    nature: normative
    decision: accepted
    content: |
      用户确认语义引用与 Relationship 是两个概念。引用利用模型中已定义的概念表达当前语义；Relationship 显式表达层级本身未表达的协作、依赖或约束。仅在正文中使用或提及另一个 Element 并不自动要求建立 Relationship；例如使用 Change 这个概念本身不要求增加一条指向 change 的关系。
  - identity: markdown-semantic-reference-addressing
    nature: normative
    decision: accepted
    content: |
      用户确认采用 Markdown 链接语法，以稳定的语义 identity 直接寻址模型内的引用目标，不依赖相对文件路径。正文通过自然的链接文字使用模型中的抽象，读者和 Agent 可沿引用定位其含义。目标单元文件改名、移动，或引用在 Change 与正式模型中的存储位置不同，不应仅因此改变引用所指的语义对象。Reference 不自动产生 Relationship。此次确认寻址原则，具体语法、支持的目标粒度和校验范围另行讨论。
  - identity: element-only-semantic-references
    nature: normative
    decision: accepted
    content: |
      用户确认语义引用只支持 Element 粒度。Element 是语义抽象与复用的基本单位。Section 是 Contract 内部的语义组织和独立演进单位，可由 Semantic Delta 寻址，但不作为跨 Element 语义引用的目标。正文可以指出使用了所引用 Element 的哪项语义。用户原话：“那如果说真的需要某一个具体的 Section 的一个描述，那完全可以在引用的地方引用这一个 Element，然后指出是某一个 Section 中的内容。” 例如可以写“遵循 [CLI](element:cli) 中关于统一结果与诊断通道的规定。”
      Section 的独立演进不表示能脱离其他规则、例外和 Acceptance Cases 提供完整语义。内部 Section 拆分、合并或更名不应仅因此使 Element 引用失效。浏览器内的标题定位仍可作为独立阅读辅助；不将其作为语义引用。若一项内容经常被独立复用，可据此考虑是否值得独立建模，不强制拆分。
  - identity: element-reference-authoring-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认在 guidance/references/model/authoring.md 的抽象复用段落补充引用时机及写法。由 Propose 带入 design.md，接续原已确认首句，以下前一句沿用、后两句为新增：

      Identify the concepts, rules, and behaviors that the model already expresses and reuse them by reference. When relying on another Element's semantics, reference it using a Markdown link of the form `[label](element:<identity>)`. Choose a label that reads naturally in context and make clear how the referenced semantics apply.

      仅在自然语言中提及概念时，按阅读需要使用链接；借用其他 Element 的语义构成当前语义时，应通过其稳定 identity 引用。例：“用户可以创建新的 Change。”不必仅因提及 Change 加链接；“归档时，系统 SHALL 按照 [Semantic Delta](element:semantic-delta) 的应用规则更新正式模型。”引用了已有规则。由上下文说明具体如何适用，链接本身不表示继承目标 Element 的全部承诺，也不自动建立 Relationship。
  - identity: validate-element-reference-targets
    nature: normative
    decision: accepted
    content: |
      用户确认将显式 Reference 的目标有效性纳入完整 Semantic Model 的确定性校验。CLI 依据被校验的完整模型解析 `[label](element:<identity>)`；目标 Element 存在即通过目标存在性检查，即使它没有 Contract，仍可引用其概念。目标不存在时报 ERROR。普通 Markdown 文档链接与外部链接不参与这项校验。目标存在但引用处使用其语义不正确，由 Agent 判断。
      对 Change，按整个 Semantic Delta 应用后的 Expected Semantic Model 判断。同一 Delta 中新增 Element 并引用它应通过；移除目标时，未改动的 Contract 内残留对该目标的引用也须报 ERROR。例：移除 change-creation 并将其职责并入 artifact-workflow-commands 后，若仍有“创建 Change 时遵循 [Change Creation](element:change-creation) 的规定。”，即使宿主 Contract 不在 Delta 中也要报错。
  - identity: element-reference-source-scope
    nature: normative
    decision: accepted
    content: |
      用户确认 Semantic Model 内支持 `[label](element:<identity>)` 的位置为 Element Definition、Contract 的各个 Section 正文及 Acceptance Case 正文。Element 标题和 Section 标题仅作名称，不作为 Reference 的承载位置。上述正文中显式 Reference 的目标存在性按完整模型校验。
  - identity: plain-text-change-plan-references
    nature: normative
    decision: accepted
    content: |
      用户明确：“在 change plan 中的一个引用的话，其实不需要套用这一个引用规则，完全就纯文本即可”。Change Plan 中提及或引用 Element 使用纯文本即可，不套用 Semantic Model 的 Markdown Reference 记法及目标存在性校验。Design 仍随方案指出相关 Element 的 identity 和关联原因，可描述迁移前或已移除的对象。
  - identity: exclude-semantic-browser-work
    nature: normative
    decision: excluded
    content: |
      用户明确：“不处理 semantic browser 相关内容，后续会拆分。browser 完全可以独立出来一个仓库，没必要和核心功能耦合”。本次不处理 Semantic Browser 的任何改动，不设计或实现引用的界面展示、点击跳转、阅读历史等行为，也不在本次执行拆仓。后续独立处理。
  - identity: reference-core-independence
    nature: normative
    decision: accepted
    content: |
      用户要求核心功能与 Semantic Browser 解耦。本次的 Element Reference 是模型记法，其识别、按 identity 寻址与完整模型校验不依赖 Semantic Browser 或其渲染、导航逻辑。核心功能的正确性可以独立于浏览器验证。
  - identity: maintain-typed-relationships-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认替换 guidance/references/model/authoring.md 的 Model evolution and hierarchy formation 原第 8 行第二句。由 Propose 带入 design.md 的主体措辞：

      Identify the collaborations, dependencies, and constraints between Elements that the hierarchy alone does not express. Maintain the corresponding typed Relationships as these connections evolve.

      依据层级本身无法表达的实际协作、依赖和约束维护类型化 Relationship；不根据 Markdown 链接的增减推断关系的增减。此处不另行重复 Reference 的定义与使用规则。
  - identity: find-element-references
    nature: normative
    decision: accepted
    content: |
      用户明确将 CLI 反向引用查询（Find References）纳入本次 Change。给定 Element identity，依据已有 Markdown Reference 确定性查出哪些地方引用了该 Element，不另行维护反向引用数据，不将 Reference 转化为 Relationship。即便被引用 Element 的 identity 不变、目标存在性校验通过，语义变化仍可能影响引用方。Agent 可据此定位并复核引用处的使用是否仍然正确，不要求每处引用都修改。例如 A、B、C 引用了 D，D 的语义发生变化时，可以从 D 找到 A、B、C 中的相应引用。
  - identity: references-in-arch-impact
    nature: normative
    decision: accepted
    content: |
      用户选择扩展 `xirang arch impact` 承载反向引用查询，不另设 `arch references` 命令。Agent 在分析同一批 focus Elements 的影响时，可以一起查到层级、Relationships 和显式 Reference 的信息，并能辨认各自的依据。用户原话：“感觉扩展 impact 足够了。因为 relationship 也在这里，同时 references 本身大部分会是层级子 element 的引用（我觉得）”。关于引用分布是用户的推测，并不限定只查层级内引用。
  - identity: direct-reference-lookup-and-removal
    nature: normative
    decision: accepted
    content: |
      Agent 根据显式 Reference 的语义与现有删除规划职责推导，告知用户后未受反对：反向查询定位直接引用方的 Element identity 及其引用位置。例如 A 引用 B，B 引用 D，查 D 的反向引用只找到 B 中的相应位置。A 是否受影响须结合 B 的语义进一步判断。
      用户纠正引用位置的层级：“definition section 是一个层级，acceptance case 是 section 的一部分。” 对引用方而言，Definition 与各 Section 是同一级的引用位置。Acceptance Case 正文中的引用属于所在的 Key Acceptance Cases Section，不能把 Acceptance Case 与 Definition、Section 并列。仍须识别并校验案例正文中的引用。
      `arch plan-remove` 对其他显式引用的分析复用同一引用识别能力。移除目标时，仍然存在的引用需要处理，不能因目标已声明移除而忽略。
  - identity: impact-reference-option-design
    nature: normative
    decision: accepted
    content: |
      用户指出：“--参数不适合表达额外展开注意一下”。设计 `arch impact` 反向引用查询时，不采用给默认结果附加 `--references` 选项以额外展开引用位置的方案。
  - identity: impact-reference-result-granularity
    nature: normative
    decision: accepted
    content: |
      用户确认 `xirang arch impact D` 直接返回对 D 的反向引用，按引用方 Element identity 组织，列出引用所在的 Definition 或具体 Section，定位到这一层为止，不展开正文或逐次出现的位置。同一引用方的同一位置对同一目标只列一次，含同一 Section 内多个 Acceptance Case 分别引用该目标的情形。举例：A 的 Definition 与 Business Logic、B 的多个 Acceptance Case、C 的 Exception Handling 都引用 D 时，查 D 列出 A 的 Definition 与 Section: Business Logic、B 的 Section: Key Acceptance Cases（只列一次）、C 的 Section: Exception Handling。`impact` 负责发现影响范围，Agent 按需用 `arch query` 读取具体语义。
  - identity: impact-reference-model-boundary
    nature: normative
    decision: accepted
    content: |
      Agent 根据 `arch impact` 的既有模型边界和 Reference 与 Relationship 的区别推导，告知用户后未受反对：`impact` 仍分析正式模型，Reference 不参与 Relationship 的路径计算。Change 中的引用完整性由 `validate` 对 Expected Semantic Model 校验。
  - identity: remove-repeated-hierarchy-completeness-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认删除 guidance/references/model/authoring.md 第 10 行的整句 “Parent-child hierarchy SHALL express semantic refinement, with each parent Contract complete at its own abstraction level without mechanically copying child detail.” 不在此处改写为另一句。层级表达精化和 Contract 在自身抽象层级完整的要求分别由模型组织原则和 Contract 完整性指导承担。第 10 行其余分解规则须另行修订。
  - identity: reconsider-complete-sibling-decomposition
    nature: normative
    decision: accepted
    content: |
      用户同意取消框架对同层 MECE 的要求。用户指出：“MECE 对于现在来讲不可能做到，也浪费精力。” 父 Element 在自身层级的承诺须完整，不要求其 children 穷尽这些语义，也不要求不同子 Element 的职责完全互斥。重在子 Element 是否有独立建模价值、抽象边界是否清晰以及彼此是否协调，允许不同 Element 共同承担一项职责的不同部分。
      例如，一个 Element 有三项职责，其中只有一项复杂到值得独立建模，另外两项在父级表达就足够了。不为穷尽而给另外两项各建一个子 Element，也不因不拆分而遗漏承诺。
  - identity: top-down-refinement-without-traversal-order
    nature: normative
    decision: accepted
    content: |
      用户同意把自顶向下的建模思维与广度优先的遍历策略分开。形成或调整层级时，从整体理解局部，按需精化，取消先形成并检查完整 sibling set 才能深入下一层的强制广度优先要求；框架不规定层级遍历顺序。删除 guidance/references/model/authoring.md 中 “this order does not require user approval at each layer and does not prevent revising an earlier layer when later evidence warrants it.” 这一针对过去误读的反向说明。阶段授权与用户裁决规则仍适用。该决定针对 Element 层级分解，不涉及 Build 中 Metamodel、Declarations、Contracts、Relationships、Views 等不同语义制品的编写依赖。
  - identity: selective-hierarchy-refinement-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/model/authoring.md 的 Model evolution and hierarchy formation 原第 10 行采用以下主体措辞，由 Propose 带入 design.md：

      For hierarchy formation, every sibling set SHALL use one decomposition dimension.

      Refine an Element where a distinct part of it warrants independent understanding or evolution. Make each child's boundary and its contribution to the parent clear in relation to its siblings.

      Project methods select concrete dimensions and refinement depth within these constraints.

      同一组兄弟 Element 仍须依据单一维度组织，以免混淆不同分类依据。项目方法选定具体维度与细化深度。是否值得独立理解或演进决定是否细化，结合兄弟 Element 讲清每个子 Element 的边界和对父级的贡献；自顶向下由模型整体组织原则表达。
  - identity: reuse-wording-and-preserve-commitments-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/model/authoring.md 原第 25 行前三句移到 Model evolution and hierarchy formation，适用于 Definition、Contract 等模型内容的修订。由 Propose 带入 design.md 的主体措辞：

      Limit revisions to the affected content. Reuse existing wording, including the user's own, where it remains clear, accurate, and appropriate at the intended level of abstraction.

      Preserve all commitments that still apply, including their conditions, numbers, exceptions, timing, and confirmed acceptance scenarios.

      表达的沿用取决于其是否仍清楚、准确并适合目标抽象层级；即使行为不变，也可为语义归属与模型组织需要改写。在抽象、合并、拆分、迁移时须完整保留仍然有效的承诺。只处理受影响内容，不顺带润色。原第 25 行的 Section 命名部分另行讨论。
  - identity: align-hierarchy-formation-guidance
    nature: normative
    decision: accepted
    content: |
      Agent 根据已确认的框架层级形成原则推导，告知用户后未受反对：Propose 及本项目的分解指导同步清理遗留的 MECE 和强制广度优先分解要求，依共享指导判断是否及如何精化。本项目选用的具体 Perspective 划分仍适用。
  - identity: stable-section-naming-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/model/authoring.md 原第 25 行末尾的命名要求移入相邻的 Section 划分指导，与独立演进原则一起表达。由 Propose 带入 design.md 的主体措辞：

      Where the title is not prescribed, name the Section for the mechanism or body of rules it defines. Choose a title that remains accurate as the details evolve.

      命名指导适用于可自主命名的 Section，业务规格的固定英文标题不变。Section 标题参与 identity，标题改变意味着删除旧 Section 并新增一个 Section。与描述本次 Change 动作的“补齐归档时缺失的版本告警”相比，“工作面版本一致性检查”描述持续存在的机制，版本比较规则调整后仍然成立。
  - identity: element-versus-section-distinction
    nature: normative
    decision: accepted
    content: |
      用户认可区分 Element 精化与 Section 划分的方向：两者都可以独立演进，不能单凭这一点决定采用哪种结构。关键在于是否形成独立的语义抽象。子 Element 表达有自身概念定义与边界的精化；Section 在当前 Element 的抽象层级组织值得独立维护的机制或规则体及其承诺。例如 Change Plan 作为 Change 的子 Element，Change Artifacts 在 Change Contract 中以 Section 说明其制品组成与边界。用户仅认可方向，未采纳第十三处首版英文拟稿。
  - identity: section-versus-child-element-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/model/authoring.md 原第 26 行前两句的第二稿，由 Propose 带入 design.md：

      When choosing between a child Element and a Section, ask what a separate Definition would establish.

      If it would introduce a distinct concept with its own meaning and boundaries, model it as a child Element. If it would describe what must hold for the current Element, express it in the current Element's Contract.

      Organize the Contract into Sections by independently evolvable mechanisms or bodies of rules. Keep each mechanism's conditions, behavior, and guarantees together.

      在子 Element 与 Section 之间作选择时，设想单独的 Definition 会定义什么。用概念自身的含义与边界区分独立抽象和当前 Element 的规范性要求。在 Contract 内以可独立演进的机制或规则体为单位组织 Section，将同一机制的条件、行为和保证放在一起。
  - identity: remove-redundant-section-restatement-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认直接删除 guidance/references/model/authoring.md 第 26 行第三句 “Restating the Definition or sibling Sections does not form a Section, but independent invariants, ordering, atomicity, consistency and completion conditions must still be stated.” 不增加替代提示词，不另立跨机制的 Section 划分规则。单纯复述不构成可独立演进的机制。整体保证仍须完整表达，按职责与抽象层级归属，依据已确认的整体与局部、Contract 完整性及 Section 划分原则处理。
      多个子 Element 共同承担的整体保证写在父 Element 的 Contract，各子 Element 表达自身职责与保证；同一 Element 内多个机制共同产生的保证由该 Element 的 Contract 表达。跨分支协作用 Relationship 表达联系，由承担相应职责的 Element 在 Contract 中表达具体承诺。例如 Change Closure 的“交付与失败边界”说明可捕获的正式封存移动失败时须一并撤回本次模型写入和移动；Change Archive 与 Change Sync 分别精化归档失败处置和模型文件恢复。例子说明归属，不要求改写这些归档 Element。
  - identity: business-acceptance-case-self-check-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第二十八处 guidance/references/model/business-specification.md 第 51–59 行的完整 Self-check，修订第十五处已确认的案例自查。由 Propose 带入 design.md：

      ## Self-check

      1. Could the Contract as a whole permit behavior the user intends to prohibit, or prohibit behavior the user intends to allow?
      2. Are the expected outcomes clear for relevant edge cases and failures? Consider invalid inputs, extreme values, missing or exhausted resources, and security risks.
      3. What information does each Acceptance Case contribute to the Contract? Are its expected outcomes observable, grounded in the user's intent, and consistent with the rest of the Contract?

      从约束不足或过度、遗漏的重要边界与异常行为、案例的规范信息增量与一致性三个角度检查业务规格。第三项保留第十五处的前两问，删除原末问 “Together, do the cases provide sufficient guidance for acceptance and verification?”。验收依据是整个 Contract；不要求案例集合自身足以指导验收和验证，也不要求其他规则已经能够推出案例结果。不再在这里检查 Kind、固定格式、+N 或 Tasks。
  - identity: business-scope-and-non-goals-guidance
    nature: normative
    decision: accepted
    content: |
      用户修订第十六处的适用范围：职责与必要排除项是业务规格的内容要求，不再要求独立的 `Scope and Non-goals` Section。保留 guidance/references/model/business-specification.md 原第 35 行已确认的主体措辞，Propose 带入 design.md 时按整个 Contract 的要求表达：

      State what this Element is responsible for in fulfilling the business purpose described in its Definition. Include only the exclusions needed to clarify that boundary.

      Definition 表达概念及其业务目的，Contract 表达为实现这一目的该 Element 承担的职责与边界。排除项仅用于必要的边界澄清，按实际机制和维护需要组织。通用写作指导已经承担的 Change Plan 内容归属、实现方案与长期约束之分、避免重复表达等规则不在此重复。
  - identity: business-logic-guidance
    nature: normative
    decision: accepted
    content: |
      用户修订第十七处的适用范围：Business Logic 是对业务规格 Contract 整体的内容要求，不是单个固定 Section 的要求。保留 guidance/references/model/business-specification.md 第 37 行已确认的主体意图。原拟稿的 “responsibilities stated in Scope and Non-goals” 随取消固定标题改指本 Element 的职责。Propose 带入 design.md 时按整个 Contract 理解：

      Explain how this Element fulfills its responsibilities. Present related business rules together and show how they interact to determine behavior and outcomes under the applicable conditions. Use subheadings and diagrams where they help readers follow the logic.

      从 Definition 的概念与业务目的、Contract 的职责和边界，递进至各 Section 共同表达如何履行这些职责。按可独立演进的业务机制或规则体组织 Section，集中表达相互关联的业务规则及其共同决定行为与结果的方式。通用写作指导已承担的规则不在此重复。
  - identity: business-edge-cases-and-exceptions-guidance
    nature: normative
    decision: accepted
    content: |
      用户同意修订先前第十八处决定：取消 `Edge Cases and Exception Handling` 固定必填要求。边界与异常必须考虑，随相关业务机制表达；只有值得独立维护时才单独组织。已有独立异常 Section 无须仅为新规则而迁移。`guidance/references/model/business-specification.md` 第 39 行不再作为一个必填区的专用说明，不要求 Business Logic 已覆盖时另写无额外异常的声明。仍在 Self-check 核实适用的异常输入、极值、资源缺失、资源耗尽、安全风险和失败结果，不逐项填充或虚构无关义务。
      边界不一定是异常，例如恰好达到允许的最大值仍可能属于正常业务行为。“当可用库存大于或等于请求数量时，扣减相应库存；否则拒绝请求，库存保持不变。”体现一个完整的扣减机制。多个业务流程共用的失败补偿机制若值得独立维护，则可以单独组织。
  - identity: business-key-acceptance-cases-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第二十九处，修订第十九处已确认的归属和措辞。将 guidance/references/model/business-specification.md 第 41 行的案例撰写方法与 guidance/references/model/authoring.md 第 29 行合并，仅在通用 authoring.md 保留。由 Propose 带入 design.md：

      Group Acceptance Cases under `### Section: Key Acceptance Cases`. Omit this Section if there are none.

      Start each case with `#### Acceptance Case: <descriptive name>` and specify the relevant conditions, inputs, actions, and expected observable outcomes.

      这套组织和撰写方法适用于所有 Contract。第七处指导何时取用具体验收场景、保留已确认示例以及案例的规范性作用，此处只指导如何撰写。测试数量与验证证据由验证指导负责，业务规格专注于业务行为建模。用户此前已取消以“写不出案例”为触发条件的诊断，不将该诊断移到 Self-check。检查整个 Contract 的承诺是否清晰、可判断、可验证；无案例本身不是规格缺口、Kind 错配或需要合并 Element 的依据。
  - identity: optional-business-acceptance-cases
    nature: normative
    decision: accepted
    content: |
      用户明确：“没有必要”强制每份业务规格 Contract 至少包含一个 Acceptance Case。业务规格按实际信息增量使用 Acceptance Cases；无值得保留的具体案例时可以省略 Key Acceptance Cases，CLI 不得仅因缺少该区或没有案例而拒绝这样的完整业务规格。存在用户已确认的具体案例时仍须保留。验收与验证以整个 Contract 的规范承诺为依据，不依赖案例数量，不因无案例而免除核实预期结果的责任。
      用户指出：“当时这个诊断源于 case 需要撰写，会被用到实现的测试中，但是现在情况发生了变化。甚至前面的 edge case 都有点重叠的感觉”。原先业务规格结构中至少一个案例的强制门槛不再适用。本项不决定 Edge Cases and Exception Handling 是否独立必填。
  - identity: business-specification-two-base-sections
    nature: normative
    decision: accepted
    content: |
      用户确认进一步取消最后一个固定必填 Section `Scope and Non-goals`，至此业务规格与普通 Contract 使用同一套按可独立演进的机制或规则体组织 Section 的原则。业务规格不再有 4+N 或 2+N 的固定必填标题。CLI 不因缺少 `Scope and Non-goals`、`Business Logic`、`Edge Cases and Exception Handling` 或 `Key Acceptance Cases` 标题而拒绝完整的业务规格。现有标题可继续使用，取消固定结构本身不要求迁移现有内容。实际有 Acceptance Cases 时仍归入 `Key Acceptance Cases`。
      在自身抽象层级，业务规格仍须讲清职责范围与必要排除项，由各 Section 共同完整表达相应的业务逻辑、适用的边界与异常行为及可观察的结果。规则由写作和审查承担，不能把不强制标题理解为免除内容责任。用户认可当前 Semantic Model 的层级、Definition、Contract、Section 等结构足以组织业务上下文；形式相同不表示每份 Contract 都是业务规格。
  - identity: business-logic-and-ordinary-sections
    nature: informative
    decision: accepted
    content: |
      用户指出：“就是感觉有点回去了  business logic 拆开就是其实就是常规的 section 组合内容，不过有了业务上下文”。用户进一步决定：“共同表达业务逻辑即可，实际上感觉现在也是共同表达业务逻辑了。同时这个 business logic 感觉可能会限制。” 已有的普通 Section 以可独立演进的机制或规则体组织承诺，固定 Business Logic 标题可能限制业务逻辑的组织。用户希望评估现有 Semantic Model 的层次是否足以表达业务上下文。
  - identity: retire-business-contract-format
    nature: normative
    decision: accepted
    content: |
      用户同意取消框架级 `contractFormat` 字段，不再把 `business-specification` 作为独立的 Contract 格式或据此选择结构门槛。保留 Element Kind 的 `contract: required | optional` 和项目自定义 Kind 的能力。统一 Element Contract 的基础结构和写作要求；业务行为相关的专用指导按实际表达的语义使用，不能要求为套用格式单独调整 Element Kind。
  - identity: unrecognized-element-fields
    nature: normative
    decision: accepted
    content: |
      用户原话：“然后 element 不认识的字段不做处理即可，这样用户还能用自定义字段，也做到兼容了”。框架不解释不认识的字段，也不因其存在而报错，允许用户使用自定义字段；旧的 `contractFormat: business-specification` 不再触发旧格式要求，不需要用户先删除它才能使用现有模型。
      Agent 依据 `contractFormat` 的实际位置和用户对 Element 的要求推导，告知用户后未受反对：该边界适用于 `element-declaration` 和 `element-kind` 的顶层 frontmatter，框架认识的字段仍按各自的规则校验。
  - identity: preserve-omitted-element-metadata
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A：框架不认识的字段是用户管理的元数据，语义上忽略，存储上保留。对同一 identity，即使 `MODIFIED` Element Declaration 携带完整的框架目标内容而未列出原有自定义字段，也必须保留这些字段及其值。仅修改 Contract 的 Section 导致整个 Element 单元写回时同样不能丢失自定义字段。Agent 不必为保持这些字段而在 Delta 中重抄。框架认识的可选语义属性继续遵循完整目标态规则，不把省略即保留扩大到这些属性。
      例：`inventory` 原有 `owner: supply-chain-team`、`priority: high`、`tags: [inventory, transaction]`，修改其 Definition 且未列出以上字段，或仅修改一个 Section，归档后这些字段和值都仍在。
  - identity: custom-metadata-outside-delta
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A：自定义字段由用户或其他工具直接维护，Semantic Delta 不负责其新增、修改或删除。Delta 即使显式给出自定义字段，也不将其作为目标语义、差异或正式模型元数据的更新。用户无需维护自定义字段的 Delta 协议。正式模型中已有 `owner: team-a`，`MODIFIED` Declaration 中显式写了 `owner: team-b`，归档后仍为 `owner: team-a`，不是 `team-b`。不通过 Delta 将新增对象上仅在 Delta 中给出的未知字段写入正式模型。
  - identity: retire-project-capability-4n
    nature: normative
    decision: accepted
    content: |
      用户确认本项目自身也取消 4+N 约束。保留 `capability-specification` Kind 及其 `contract: required`，在该 Kind 的共享语义中保留能力规格的职责边界、处理机制、适用的异常行为、可观察结果以及本层完整性与精化要求，去掉四个指定标题及至少一个案例的强制要求。项目不再把未采用 4+N 视为陈旧或触发重构。平铺 SHALL 清单与重复表达的问题由通用建模和动态局部维护规则处理，不为此单列项目 Hook。已有 Contract 不为更换格式而批量重构，后续演进中按需调整。此前明确排除的 Semantic Browser 仍不在本次修改范围内。
  - identity: remove-project-flat-contract-restructure-hook
    nature: normative
    decision: accepted
    content: |
      用户对第二十一处指出：“其实这个价值也消失了，因为要求动态更新”。直接删除 `.xirang/config.yaml` 中 `proposal.before` 第一条（第 48 行）整条，不采用改写为发现平铺 SHALL 即询问局部重构的候选。由 Propose 带入 design.md。仍按通用机制组织原则和模型动态局部维护规则处理实际影响范围内的语义组织问题，依据已确认意图能确定的修订直接处理并披露，不仅因发现平铺就单独询问。涉及改变已确认承诺、扩大范围或其他需用户裁决的取舍仍遵循原授权边界。此决定不删除按机制组织的要求，不授权批量整理无关内容。
  - identity: remove-project-deduplication-hook
    nature: normative
    decision: accepted
    content: |
      用户确认第二十二处删除 `.xirang/config.yaml` 的 `proposal.before` 第二条（第 49 行）整条，不采用缩写为一句的替代稿。与上一处合并后，该项目配置项不再有内容。去重、必要的跨层覆盖、动态局部维护及用户裁决由各自通用规则承担，不再另设本项目去重步骤及操作类型一律事先确认的规则。既有的用户授权与确认边界仍适用。
      项目特有的语义分工应在本项目自身的 Semantic Model 中表达清楚：活动说明过程与结果，角色说明责任与权限，协议说明具体机制。应先核实已有表达，充分之处不重复补写。保留活动和角色在各自维度的完整语义及必要覆盖。
  - identity: revisit-dynamic-model-maintenance
    nature: normative
    decision: accepted
    content: |
      用户明确修正此前选择：“不对  后者即可其实，因为变化少的 element 不维护代价可以接受。只改直接相关的 element 就行了。  最后一句不需要，因为 hook 会有更高优先级”。动态局部维护只针对 Change 本身需要修改的直接相关 Element。仅为了解上下文而阅读、引用或查询的 Element，不因此成为维护对象；变化较少的 Element 暂不整理的成本可以接受。不得为顺带维护把本来不需要修改的 Element 纳入 Delta。
      在直接相关且本来就需要修改的 Element 上，结合已确认意图、模型整体和当前建模原则检查既有语义与组织是否仍然恰当，按需维护。影响分析仍须找出实现本次意图所需的变动，不把必要的关联修正排除在外。第 23 处不采用覆盖所有实际阅读对象的第一稿，删去末句 “Where a correction requires a user decision, follow the shared decision rules.”，不在此处另写授权或优先级规则。
  - identity: dynamic-maintenance-order
    nature: normative
    decision: accepted
    content: |
      用户确认第二十三处 guidance/references/model/authoring.md 第 8 行后两句的主体措辞，由 Propose 带入 design.md：

      First identify which Elements must change to deliver the intended improvements. Then bring their existing semantics and organization up to date. Explain any additional revisions during review.

      用户明确判断顺序：“方向正确，但是应该是先判断必须修改哪些，然后在此基础上增加动态更新。提示词还能精简高效”。先依据本次改进目标及其影响判断哪些 Element 必须修改，再仅在这些 Element 内检查已有语义和组织，按需追加维护性修订，审阅时说明这些额外修订。不能把维护需求本身作为第一步纳入 Element 的理由。若本次改进无需修改任何 Element，就不因动态维护产生额外修改。如何判断语义与组织是否恰当由通用建模原则指导。
  - identity: business-guidance-trigger
    nature: normative
    decision: accepted
    content: |
      用户确认第二十四处 guidance/fragments.md 第 61 行共享加载条件的主体措辞，由 Propose 带入 design.md：

      Before exploring or authoring an Element Contract that specifies the target project's functional behavior, read project-root file `.xirang/references/model/business-specification.md`.

      Build、Explore、Propose、Snack 等复用同一触发条件。根据正在表达的语义决定是否加载业务规格指导，不要求 Agent 先对 Contract 分类，也不依据 Kind 的 contractFormat 字段决定。
  - identity: business-behavior-modeling-purpose
    nature: normative
    decision: accepted
    content: |
      用户确认将 Business Specification 从业务规格格式标准重新定位为业务行为建模指导。撰写目标：“让用户和 Agent 能够在具体业务情境下，根据 Semantic Model 理解业务如何运作，判断系统应当表现出什么行为、产生什么结果，以及这些结果是否符合用户意图。” 专用指导帮助 Agent 发现尚未充分表达的业务承诺，不重复通用 Contract、Section 与 Acceptance Case 的组织规则。
      围绕三方面指导思考与表达：业务机制——相关规则如何共同实现业务目的；业务推演——结合适用的状态、条件、事件顺序、并发与异常推演业务结果，发现遗漏和歧义；结果判定——明确必须、允许或禁止的行为与结果，使读者能判断是否合格，同时保留用户意图允许的实现自由。三方面不是新的 Section 划分，也不要求逐项填写。
      讨论场景：“订单创建后需在 15 分钟内支付，否则自动关闭。支付成功后，订单进入待发货状态。”用户在第 14 分 59 秒完成支付，系统在第 15 分 01 秒收到支付通知。两条规则各自清晰，仍须发现对计时依据和订单应处状态的歧义；该例不预设哪种业务结果正确。此处确认写作目标与指导定位，不把示例写入提示词。
  - identity: business-guidance-opening
    nature: normative
    decision: accepted
    content: |
      用户确认第二十五处 guidance/references/model/business-specification.md 第 4–31 行的修订稿，由 Propose 带入 design.md：

      # Modeling Business Behavior

      The Semantic Model should enable users and Agents to understand how business rules interact and to judge which behaviors and outcomes satisfy the user's intent in a given business situation.

      开篇直接陈述建模应当达到的效果，不再以 Kind 声明、4+N 结构示例和格式校验说明开篇。读者能理解业务规则之间的相互作用，在具体业务情境下判断哪些行为与结果符合用户意图；允许多种合格结果，不要求无依据地选定唯一结果。
  - identity: business-scenario-reasoning-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第二十六处 guidance/references/model/business-specification.md 第 47 行的主体措辞，由 Propose 带入 design.md：

      Reason through concrete business scenarios from the initial state to the outcome. Trace how the applicable rules interact as events unfold.

      Where relevant, vary the initial conditions, timing, and order of events. Consider concurrent events and external failures. Look for conflicting rules and unresolved business decisions.

      通过推演业务过程、改变可能影响结果的条件，发现孤立阅读规则时难以察觉的遗漏与冲突。推演是建模时的思考过程，不要求将所有推演场景写入 Contract。业务机制的撰写沿用已确认的第十六、十七处内容。
  - identity: business-outcome-judgment-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第二十七处 guidance/references/model/business-specification.md 第 49 行的主体措辞，由 Propose 带入 design.md：

      Make clear which behaviors and observable outcomes are required, permitted, or prohibited. When multiple outcomes are possible, distinguish the flexibility allowed by the user's intent from business decisions that remain unresolved.

      结果可判定不等于结果必须唯一。两名用户同时抢购最后一件商品，业务可能只要求最多一人购买成功，并不规定谁成功。但如果用户要求先到先得，就必须明确如何判定先后。Tasks 的撰写要求由 Tasks 自身的指导负责。
  - identity: acceptance-case-guidance-not-cli-gates
    nature: normative
    decision: accepted
    content: |
      用户同意方案 B：取消 contractFormat 后，不把原三项业务规格专用校验提升为通用 CLI 门禁。Acceptance Case 出现在其他 Section、存在 Key Acceptance Cases 但其中没有案例、案例正文为空，不再单独触发 MISPLACED_ACCEPTANCE_CASE、MISSING_KEY_ACCEPTANCE_CASE 或 EMPTY_KEY_ACCEPTANCE_CASE，也不另设替代检查。保留案例解析、无标题、同一 Section 内重名及既有通用 Section 正文等检查。其余结构合法时，CLI 不因这三种情况拒绝模型。
      写作仍将有价值的具体验收场景写为 Key Acceptance Cases 中有名称和实质内容的 Acceptance Case，没有案例时省略该区。Agent 依据用户意图和整个 Contract 检查案例的必要性、完整性与正确性，包括已确认场景有无遗漏，不将 CLI 通过当作语义审查。解析、查询、差异和写回应按案例所属的实际 Section 处理，不能因历史案例不在指定标题下而丢失。原固定格式及用必填案例保障 TDD 的前提已取消，统一写作约定不要求设置新门禁。
  - identity: change-authority-philosophy-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第三十处 guidance/fragments.md 第 19 行 Xirang Philosophy 第 2 条主体措辞，由 Propose 带入 design.md：

      The Change Plan sets out the intended improvements and how to deliver them. Its agreed scope, decisions, and constraints are binding for this Change. A Change's Semantic Delta, applied to the current Semantic Model, determines the Expected Semantic Model. Both must reflect the user's confirmed intent. A material conflict means the Change is not ready for implementation.

      主 Agent、Reviewer 与 Optimizer 共用此基础指导。Plan 约束本次演进，Delta 与当前模型确定目标模型。实质冲突按用户意图解决，不预设一方优先。
  - identity: project-responsibility-coverage
    nature: informative
    decision: accepted
    content: |
      Agent 根据本项目现有模型核实并推导，告知用户后未受反对：realization、realization-process 与 collaboration-structure 已说明活动的过程与结果、角色的责任与授权及各自维度的完整性；review、reviewer、reviewer-protocol 分别承担活动、工作身份和具体工作机制的说明。移除两条项目 Hook 不需要另写一套分工规则。随实际改动核对和维护必要的职责边界，保留各维度所需的承诺。
  - identity: common-change-goals-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第三十一处的第二段，替换 guidance/fragments.md 第 28–30 行的 Key path 段。由 Propose 带入 design.md：

      ## Change goals

      `proposal.md` defines one or more improvement goals: the outcomes the Change must achieve. When needed, `tasks.md` defines implementation goals: the work required to deliver and verify those outcomes.

      主 Agent、Reviewer 和 Optimizer 共用改进目标与实施目标的含义。用户仅确认这一段，指出第 22 行 Philosophy 第 5 条的改稿不够明白，该句另行讨论。
  - identity: philosophy-perspective
    nature: normative
    decision: accepted
    content: |
      用户明确：“philosophy 不使用 you。” Xirang Philosophy 以陈述方式表达框架基本理念，不以第二人称指示读者。用户确认将第 5 条整体移出 Philosophy，保留前四条，不补新条目。
      流程自主权和不可突破的约束属于 Agent 如何遵循工作指导的规则，在 guidance/fragments.md 的 common-foundation 中独立设置 `## Process guidance`，仍由主 Agent、Reviewer、Optimizer 共同遵循。每项改进达成所需的可信证据作为实施完成的必要条件，由 guidance/references/apply/output.md 的完成判据承载，不在 Philosophy 重复。调整归属不放宽既有授权、硬性门禁和证据要求。第三十一处第 5 条的第二人称改稿不采用。具体措辞另行确认。
  - identity: shared-process-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第三十二处，将 guidance/fragments.md 第 22 行原 Xirang Philosophy 第 5 条中的流程自主权和硬性约束移到 common-foundation 的 Change goals 之后，独立成段。由 Propose 带入 design.md：

      ## Process guidance

      Agents may adapt the recommended process if they state a concrete reason.

      They must honor confirmed intent, stay within the user's authorization and their role's write permissions, satisfy all applicable gates, and follow the prescribed protocol formats.

      主 Agent、Reviewer、Optimizer 均可给出具体理由调整推荐流程；已确认意图、用户授权、角色写入权限、适用门禁与规定的协议格式仍须遵守。实施完成的证据要求另由 Apply 完成判据承载。
  - identity: apply-completion-criteria-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第三十三处 guidance/references/apply/output.md 第 6–8 行的主体措辞，由 Propose 带入 design.md：

      The implementation is complete only when all of the following hold:

      - Credible evidence shows that each improvement goal has been met and that the improvements work together as intended.
      - The implementation satisfies the binding requirements of the Change Plan and the applicable commitments of the Expected Semantic Model.
      - All required checks have passed. All necessary evidence, including any previously deferred evidence, is available and still applies.
      - Every implementation goal and Required Correction is complete or explicitly skipped by the user.
      - A full Review has been obtained unless the user explicitly asked to skip it, and every requested Review has returned with its findings resolved.

      改进达成、规范与方案符合、验证充分、工作完成、审查收束五方面均是必要条件。改进目标是否达成与实施目标是否完成分别判断。声明 `## Goals: none` 或用户明确跳过某项实施目标时仍须判断改进及其组合效果是否达成。送审时暂缺的必要证据须在实施完成前补齐且仍适用。
  - identity: explore-value-assessment-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第三十四处 guidance/skills/explore.md 第 54–55 行之间，在理解问题之后、评估具体方案之前，补充以下主体措辞，由 Propose 带入 design.md：

      Assess whether a change is worth making and, if so, to what extent. Weigh the expected benefits against implementation costs, long-term maintenance costs, and risks. Consider the consequences of leaving things as they are and whether existing capabilities or a smaller change would suffice.

      Explain the reasoning behind the recommendation, even when it is to make no change. Revisit the assessment as the design or evidence evolves.

      Explore 先判断问题是否成立，再判断改变的价值和适当范围，再评估方案的可行性和有效性。价值判断随依据变化而复核，不增加独立审批步骤或固定成本收益分析要求。
  - identity: decision-record-writing-standard
    nature: normative
    decision: accepted
    content: |
      用户确认第三十五处，将第三十七处并入其中。guidance/references/records/write.md 第 12 行中原来以下游能否直接写出 Contract 和 Acceptance Cases 为判据的部分，改用以下主体措辞，由 Propose 带入 design.md：

      Pending entries preserve the question, assumption, or recommendation.

      The Record must enable a reader unfamiliar with the conversation to understand the user's intent, what was decided, why, and where each decision applies.

      用户确认第三十七处修订稿，替代先前的括注写法；只放在记录编写者与消费方都会读取的 guidance/references/records/use.md：

      For a Change, make each requirement's scope clear in `content`:

      - The Change Plan captures requirements specific to this Change.
      - The Expected Semantic Model reflects requirements that must continue to hold afterward.

      直接陈述两类要求的归属，避免将 Change 和 Change Plan 表达成同义词。持续性承诺直接核对 Expected Semantic Model，现有模型已满足时不要求制造 Delta。guidance/references/records/compile.md 第 8 行保留原有开头 “Compile only accepted normative content applicable to the current target into commitments.”，不另加第三十七处第一稿的 Change 和 Build 两段。
      记录以脱离会话仍能完整传递意图、决策、依据和适用范围为标准，涵盖本次演进的价值判断、方案取舍和实施约束。保留原有具体条件、数值、例外、时序及原样正反例等要求。不新增字段。
  - identity: decision-record-entry-nature
    nature: normative
    decision: accepted
    content: |
      用户确认第三十六处 guidance/references/records/write.md 第 12 行关于内容性质的主体措辞，并要求删除本处拟稿的最后一句 “Do not infer acceptance from a successful experiment.”。由 Propose 带入 design.md：

      Nature and decision are independent.

      Use `normative` for requirements that would bind the project or a specific Change if accepted. Use `informative` for context, rationale, and evidence.

      以采纳后是否产生约束力判断性质，不以是否进入 Semantic Model 判断；决定状态与性质独立。“项目不得引入第三方依赖”和“本次 Change 不得引入第三方依赖”都是 normative，适用范围由 content 表达。“选择该方案是为了降低长期维护成本”和“实验表明当前方案可行”是 informative。不能仅因决定属于实施计划就认定无规范性确认；design-record 中“本次无规范内容”的例子应依此修订。此处删除重复提醒，不改变确认授权规则。
  - identity: proposal-authoring-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第三十八处 guidance/references/artifacts/proposal.md 第 15–32 行的主体措辞，由 Propose 带入 design.md：

      Write `proposal.md` so the user can judge from it alone whether the proposed Change matches their intent.

      - Why: State the problem or opportunity and explain why the Change is worth making at the proposed scope.
      - What Changes: Give each improvement goal a clear name and describe its intended outcome. Make the scope and important exclusions explicit. Mark breaking changes with **BREAKING**.
      - Impact: Explain who or what is affected and how.

      保留 Why、What Changes、Impact 三个标题，模板与指导一致。取消 Why 的固定句数要求，删除 Source Impact 及其配套指导。影响分析仍为形成 Semantic Delta 的必要工作，不要求在 Proposal 重复维护语义对象清单。
  - identity: design-solution-authoring-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第三十九处 guidance/references/artifacts/design.md 第 18–19、31–34 行关于撰写目标的修订稿。第一段沿用，后两段精简。由 Propose 带入 design.md：

      Organize `design.md` around the solution. A reader unfamiliar with the discussion should be able to understand from `proposal.md` and `design.md` how the solution works, why it was chosen, and how to verify each improvement.

      Explain key decisions and the trade-offs behind them in the context of the solution.

      Reference the Elements the solution changes or relies on by identity and explain their role in the solution.

      以完整解决方案组织内容，结合方案表达决定及重要取舍，不将备选、约束、成本和风险机械枚举为每项决策必填内容。通过 changes or relies on 自然覆盖需修改和需遵循的 Element。新增 CLI 命令依赖已有的 CLI 输出协议时，即使该协议不变，也值得在 Design 中指出以便 Apply 定位。章节组织与模板另行讨论。
  - identity: design-solution-verification-template
    nature: normative
    decision: accepted
    content: |
      用户确认第四十处 guidance/references/artifacts/design.md 第 23–29、36–56 行的章节组织与模板。由 Propose 带入 design.md：

      ## Solution

      Explain how the solution delivers the intended improvements. Describe significant risks and how they are addressed.

      ## Verification

      Explain how to verify that each improvement goal is met and that the improvements work together as intended.

      Design 默认只保留上述两个章节，内部由 Agent 按实际方案自由组织。改进目标与范围由 Proposal 承载；必要背景、决策与理由、风险和取舍、适用的迁移安排随方案说明。影响目标的未决问题在 Formation 内解决。Verification 独立承载如何验证每项改进及其组合效果，供用户审阅及后续 Apply、Review 使用。
  - identity: implementation-goal-formation-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第四十一处 guidance/references/artifacts/tasks.md 第 16、30 行关于实施目标形成与划分的主体措辞，由 Propose 带入 design.md：

      Start with the improvement goals in `proposal.md`. Use `design.md` and the applicable commitments of the Expected Semantic Model to identify the work needed to achieve and verify them.

      Organize this work into implementation goals, each with a clear, verifiable outcome.

      实施目标以改进目标为出发点，依据整个 Change 确定达成和验证这些目标所需的工作，按可判断的完成结果组织，不按 Section 或 Acceptance Case 数量拆分。即使 Semantic Delta 为空，重构、消除技术债、补充验证等工作也可以形成实施目标。
  - identity: implementation-goal-plan-reference-fields
    nature: normative
    decision: accepted
    content: |
      用户指出：“在 design proposal 中的内容如何引用呢？这里只讲了 criteria 引用 design proposal。  这两个文件作为目标呢？” 用户选择方案 B。实施目标可直接落实 Proposal 中的改进目标、Design 中的具体方案、设计决策或实施约束，以及 Contract 中的规范性承诺。tasks.md 在实施目标下增加独立的 `Proposal:` 和 `Design:` 引用字段，与 `Contract:` 并列，三者按实际需要选用、可以组合。目标描述本身说明要取得的具体结果，引用指向该目标要落实的内容，`Verify:` 说明如何判断实施目标已经完成；不能仅把 Proposal、Design 当成 Verify 的依据。CLI 的任务字段解析需支持这两种新字段。
      `Proposal:` 按改进目标名称引用，`Design:` 按方案或决策名称引用，不引入额外编号体系。保留现有 Contract Section 的引用语法和需要实施的变更 Section 的覆盖要求。示例：消除四个 CLI 入口重复的版本检测逻辑，不涉及 Semantic Delta，也可直接引用 Proposal 与 Design：

      - [ ] G1: 统一四个 CLI 入口的版本检测逻辑
        - Proposal: 消除重复判定
        - Design: 共享版本检测机制
        - Verify: 四个入口共用同一套判定逻辑，原有行为保持不变。
  - identity: implementation-goal-reference-cardinality
    nature: normative
    decision: accepted
    content: |
      用户确认每个实施目标必须至少有一项交付对象引用，由 CLI 校验。`Proposal:`、`Design:` 和 `Contract:` 每种均按需、可多条，三种合计至少一条；`Verify:` 必须且仅一条，不能代替交付对象引用。只有 Proposal 或 Design 引用也能满足条数要求，不要求每个目标引用 Contract，不另设映射表。三类均无法引用时应核实目标是否必要、Change 是否遗漏相应的要求。此规则针对实施目标，不把 Required Corrections 当成实施目标。
  - identity: task-plan-reference-validation
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A：在任务结构与引用条数要求之外，CLI 对 `Proposal:`、`Design:` 每条引用只检查字段内容非空，不解析目标文档去核对名称、标题或目标是否存在。按名称用自然语言指明本次 Change 内的改进目标、方案、决策或约束，Agent 联合阅读核实能否定位及引用是否准确。不为此引入新的编号或 Markdown 子标题要求。`Contract:` 仍保留原有格式、目标存在性校验及跳过项例外，Plan 引用不充当 Contract Section 覆盖。
  - identity: task-deliverable-reference-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第四十二处 guidance/references/artifacts/tasks.md 第 20 行的修订稿。由 Propose 带入 design.md：

      Each goal MUST include one or more nested references to what it delivers. Use any combination of:

      - `Proposal: <improvement goal>`
      - `Design: <solution, decision, or constraint>`
      - ``Contract: `<identity>` / Section "<title>"``

      Make each reference specific enough to locate the relevant content.

      Include exactly one `Verify:` line stating what to check to establish the goal's completion. Refer to existing criteria rather than repeating them.

      引用说明实施目标直接落实什么，Verify 说明如何判断该目标已完成。此处不重复 CLI 校验细则。Design 的 Verification 说明如何验证改进目标与组合效果；Apply 结合实际项目状态确定具体取证方式。
  - identity: task-delta-coverage-and-retirement-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第四十三处 guidance/references/artifacts/tasks.md 第 21 行的主体措辞，由 Propose 带入 design.md：

      Every ADDED, MODIFIED or REMOVED Delta Section that needs implementation MUST be referenced by a non-skipped goal. When removing an Element requires implementation work, a non-skipped goal MUST reference at least one of its Formal Sections if it has a Contract.

      When the Change removes behavior, state in `Verify:` how to confirm that the behavior no longer occurs.

      区分模型对象是否移除、是否需要实施和是否要求行为消失。将 change-creation 合并到 artifact-workflow-commands 时，移除的是模型对象，创建 Change 的能力仍然保留；不能仅因移除 Element 就要求创建能力不再出现。保留 CLI 现有的覆盖警告，由 Agent 依据实际工作核实未引用的变更 Section 或被移除的 Element 是否存在实施遗漏，不为纯模型整理虚构任务。
  - identity: tasks-file-goals-declaration-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第四十四处 guidance/references/artifacts/tasks.md 第 19、34 行的修订稿。由 Propose 带入 design.md：

      Every Change requires `tasks.md`.

      Start with `## Goals` and one or more `- [ ] G<n>: <goal>` entries, or use `## Goals: none` when there are no implementation goals.

      两条形成路径使用统一任务结构。可选的 Required Corrections 由后续专门指导说明，此处不重复。
  - identity: task-correction-field-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第四十五处 guidance/references/artifacts/tasks.md 第 36 行末尾的主体措辞，由 Propose 带入 design.md：

      For corrections, references and a single `Verify:` line are independently optional. Use the same field formats as for implementation goals. Verify the applicable behavior even when these fields are absent.

      Required Corrections 可按实际修正对象使用 `Proposal:`、`Design:` 和 `Contract:` 引用。可以只写引用、只写一条 `Verify:`、两者都写或都不写。无论是否填写，仍须验证适用行为。
  - identity: task-skip-delivery-obligations-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第四十六处 guidance/references/artifacts/tasks.md 第 42 行末尾的主体措辞，由 Propose 带入 design.md：

      Keep the original references and `Verify:` fields on skipped items as history. Check their format; only non-skipped tasks must resolve their `Contract:` references in the formal or expected model. Skipping a subtask leaves the parent’s obligations intact.

      If skipping work would leave an improvement goal or a binding requirement unmet, resolve the conflict with the user and revise the Change through Propose as needed.

      跳过项保留 Proposal、Design、Contract 引用及验证方向供追溯，仍检查格式；只有未跳过项的 Contract 引用需要解析到模型。跳过工作不自动放弃改进目标、本次实施约束或适用的模型承诺。依据用户意图解决冲突，不能为匹配实际实现而反向调整要求。
  - identity: task-missing-reference-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第四十七处 guidance/references/artifacts/tasks.md 第 23–24 行的修改，由 Propose 带入 design.md：

      If no reference fits, check whether the work is necessary. Address any omission in the relevant artifact before adding or changing a goal.

      找不到适合的 Proposal、Design 或 Contract 引用时，先核实工作是否必要，再在相应制品中补齐遗漏，不默认补写 Contract。删除原第 24 行对三个 Plan 制品职责的重复概括，各自的写作指导承担这一职责。
  - identity: propose-summary-reuse-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第四十八处 guidance/skills/propose.md 第 79 行只保留首句，由 Propose 带入 design.md：

      Reuse a confirmed, still-current `Design Summary` when the conversation contains one, and state that it is being reused.

      删除从 “Route architecture decisions” 起的整句。就绪性判断在这里说明如何承接 Explore 的成果；制品分工交由各制品自身的写作指导，不再根据 Architecture Source 分派架构决策。
  - identity: propose-whole-change-impact-analysis-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第四十九处 guidance/references/propose/drafting.md 第 22–24 行的主体措辞，由 Propose 带入 design.md：

      Analyze the impact of the whole Change as you develop the proposal and design. Before drafting the Semantic Delta, check the analysis against the complete solution.

      From the confirmed intent, determine what must hold for the project after the Change and which Elements are responsible at each level of abstraction.

      Read the relevant Declarations and Contracts. For each affected Element, including parents, compare its own commitments with what the confirmed intent requires at that level.

      Assess whether the model's structure adequately expresses these responsibilities and their relationships. Determine which parts of the Semantic Model need to change.

      影响分析随 Proposal 和 Design 逐步深入，在形成 Semantic Delta 前结合完整方案复核。先依据确认意图判断各层应承担什么，再与现有模型比较；显式核实父级自身承诺，不能依据父级现有概括缩小已确认的承诺。现有抽象分层和关系是否合理也是分析对象，具体的 Contract 完整性判断由通用建模指导承担。
  - identity: propose-impact-record-compilation-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第五十处 guidance/references/propose/drafting.md 第 25–28 行精简为以下主体措辞，由 Propose 带入 design.md：

      Compile each applicable Decision Record through the shared Writing rules, including confirmed structure and concrete examples.

      这里只保留编译适用 Decision Record 的提醒。层级分解由通用建模及项目分解指导承担，重大决策与确认由 Propose 自身的决策规则承担，遗漏承诺由制品写作与一致性检查处理。删除强制广度优先和依赖 Behavior Source、Architecture Source 的要求。
  - identity: propose-artifact-dependency-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第五十一处的前两段，合并 guidance/references/propose/drafting.md 第 29–33、36–41 行中关于制品与 Delta 形成顺序的指导，由 Propose 带入 design.md：

      Generate ready artifacts in dependency order, using the drafting and review units above.

      Once `proposal.md` and `design.md` are complete, use the impact analysis to write the Semantic Delta. The Delta may be empty.

      不再将 Contract 和结构变化分成两个阶段编写，也不需要在 Design 完成后回头维护 Proposal 中的结构清单。保留制品写作指导的加载规则，具体 Delta 记法归入 Semantic Delta 写作指导。

      用户确认第三段的顺序与行为：紧接第二段，在 Semantic Delta 形成后通过 `xirang arch validate --change "<name>"` 校验 Expected Semantic Model，解决校验错误后按需读取目标语义，最后编写 Tasks。先有 Proposal，再有 Design，才形成 Semantic Delta；CLI 由当前 Semantic Model 和 Semantic Delta 推导 Expected Semantic Model，不依赖 tasks.md，也不增加独立目标模型制品。编写 Tasks 同时依据 Proposal、Design 和适用的目标模型承诺。
  - identity: propose-expected-reading
    nature: normative
    decision: accepted
    content: |
      用户确认第五十二处的触发条件，并在第六十处修订触发位置。由 Propose 带入 design.md：

      guidance/references/propose/drafting.md 第 41 行的校验步骤留在第五十一处确定的位置（完整 Delta 形成后、编写 Tasks 前）：

      Validate the Expected Semantic Model with `xirang arch validate --change "<name>"` and fix all errors before continuing.

      将第五十二处拟稿中的按需读取条件原样移至 guidance/skills/propose.md 的 `## Flow` 之前：

      When the available context is insufficient to determine what the Expected Semantic Model requires, follow `.xirang/references/model/expected.md` to read the relevant target content.

      新建、复杂修订和不经过 drafting.md 的普通修订均能按需读取目标语义。此处只调整读取指导的归属，不给普通修订增加校验步骤。已有信息足以判断相关承诺时无需再查；不足以判断改动与未改动内容组合后的承诺时，通过 CLI 读取实际目标内容。协议用法见 expected-target-reading-protocol-guidance。

      用户曾指出：“但是编写 task 前按照现在的设计不会有 expected semantic model”。经澄清，完整 Change 要求具备 tasks.md 与推导目标模型不依赖 tasks.md 两者并不冲突。
  - identity: expected-target-reading-protocol-guidance
    nature: normative
    decision: accepted
    content: |
      用户修订并确认第五十二处：从 guidance/references/model/context.md 第 12 行完全移除目标模型读取协议。将以下两句用法单独放入 guidance/references/model/expected.md，由 Propose 带入 design.md：

      Use `xirang expected <change>` to list the objects it changes.

      Use `xirang expected <change> <identity...>` to read the target content the current question needs; add `--all` only when the whole changed target is needed.

      由使用处决定是否触发，不在共用的模型上下文指导中向所有阶段提供命令再让各自判断适用性。删除原先确认的角色枚举及 “In other roles, follow the active role’s own reading instructions instead.”，不单列 Propose 跳过改动索引的例外。只有 Propose、Apply、Reviewer、Optimizer 提供读取入口；其他阶段和内部角色不引入此指导。Propose 按需触发；Apply 在实施准备阶段、Reviewer 在独立审查时、Optimizer 获取优化对象的目标语义时固定触发。固定触发仍按需要选择目标内容。
  - identity: propose-verification-strategy-handoff-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第五十三处 guidance/references/propose/drafting.md 第 34 行，删除拟稿末句 “Apply decides concrete test updates/removals.”，其余采用。由 Propose 带入 design.md：

      Preserve the verification strategy in `design.md`, including one-time checks and the reasons for retiring obsolete tests. Reflect the relevant verification directions in each implementation goal's `Verify:` field.

      Design 完整承接验证方案，即使没有实施目标也应保留；Tasks 承接各实施目标的验证方向。用户明确：“apply 这句删除，因为这是 apply 阶段的内容。” 具体测试工作的决定属于 Apply 阶段，不在此处规定。行为移除的验证要求由 Tasks 写作指导承担。
  - identity: propose-plan-artifact-check-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第五十四处 guidance/references/propose/drafting.md 第 42–45 行的主体措辞，由 Propose 带入 design.md：

      Check each Change Plan artifact against its Definition and Template.

      将下句移至 guidance/references/artifacts/tasks.md：

      Preserve existing corrections, refinements and skip decisions when revising `tasks.md`.

      Change Plan 是 Change 的关键组成，不再称为 compilation scaffolding。三种 Plan 制品统一检查，取消形成路径决定 Tasks 布局的规则。实施目标的覆盖性及验证方向由整个 Change 的一致性检查负责。修订 Tasks 时保留已有修正、任务细化和跳过决定，普通修订也适用。
  - identity: propose-consistency-check-starting-point
    nature: normative
    decision: accepted
    content: |
      用户确认第五十五处修订稿，guidance/fragments.md 第 70 行 propose-plan-check 前半段由 Propose 带入 design.md：

      Start from the user's confirmed intent. Check the Change Plan and the Expected Semantic Model for omissions, contradictions, and unintended constraints.

      新建与修订 Change 共用这一检查，从已确认的用户意图出发对照实际承诺。只保留检查的出发点、对象和需要发现的问题；要求归属由写作指导承担，复核范围由相应流程承担，问题处置遵循决策规则。不另设逐处检查与保留历史描述的提醒，不默认先修正 Contract 再调整 Plan。用户把重试上限从 3 次改成 2 次，Record 和 Delta 已更新但 Proposal 仍要求 3 次，仍属应检出的矛盾；准确的历史描述不构成现行承诺。
  - identity: propose-improvement-implementation-coverage-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第五十六处 guidance/fragments.md 第 70 行 propose-plan-check 中关于改进目标与实施目标覆盖检查的主体措辞，由 Propose 带入 design.md：

      Can the solution in `design.md` achieve each improvement goal? Would the planned verification reveal failures in the individual or combined results?

      Use `.xirang/references/artifacts/tasks.md` to check for missing implementation goals, including when `## Goals: none` is declared. Check that each non-skipped goal's references and `Verify:` match what it delivers. Check skipped work separately against the recorded decisions.

      忠实性检查之外，核实方案能否达成各改进目标，验证方案能否发现各自及组合结果的失守，实施安排有无遗漏或错配。即使明确声明无实施目标，也须判断是否遗漏应安排的工作。未跳过目标的引用和验证方向与实际交付内容相符；跳过工作单独对照相应决定复核。
  - identity: propose-closing-review-scope-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第五十七处 guidance/references/propose/closing.md 第 8–9 行的主体措辞，由 Propose 带入 design.md：

      Review the entire Change against all applicable sources of confirmed intent: the latest Decision Records in full, the confirmed Design Summary, and the user's decisions during Propose.

      For commitments in the Expected Semantic Model, check the actual wording at each responsible level of abstraction, including relevant unchanged content.

      完整收尾复核整个 Change，使用完整的适用确认来源，并按负责的抽象层级检查实际承诺，包括未修改的相关内容。此处不重复共享一致性检查、Record 编译规则或问题处置指导。
  - identity: propose-propagation-scope-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第五十八处修订稿，替代先前 guidance/skills/propose.md 第 61 行 Propagation and disclosure 的泛化表述 “Reflect confirmed decisions and permitted elaborations in all affected parts of the Change.”。由 Propose 带入 design.md：

      For each confirmed decision or permitted elaboration:

      - Revise the Change Plan if it changes the intended improvements, solution, implementation work, or verification strategy.
      - Revise the Semantic Delta if the Expected Semantic Model would otherwise fail to express the project's enduring requirements accurately.

      两项独立判断，一项决定可同时影响两者或仅影响其中之一。能否观察到某项行为本身不能决定它是否必须写入 Contract。例如仅本次迁移过程中需要向用户展示进度，这是可观察行为，但未必是项目需要持续遵守的规范。推导权限、待定事项及审阅披露分别由已有指导负责。用户指出：“in all affected 这个说法太泛了”“可以，但是这个表述在很多地方使用了”。
  - identity: propose-straightforward-revision-scope-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第五十九处修订稿，guidance/references/propose/revision.md 第 10 行关于普通修订的主体措辞，由 Propose 带入 design.md：

      For a straightforward revision, update the Change directly.

      Limit the consistency review to the edits and any other content they could make inaccurate or incomplete.

      普通修订直接进行。一致性复核覆盖修改本身和因此可能不再准确或完整的其他内容，即使它们不在已编辑的文件中。此处不逐类枚举检查对象，也不重复共享一致性检查的方法。该范围限定不改变确定性校验的范围。
  - identity: propose-interruption-risk-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第六十一处 guidance/references/propose/drafting.md 第 18 行前两句的修订稿，由 Propose 带入 design.md：

      When a guarantee spans several steps, consider what happens if the operation is interrupted or only some steps succeed. Which states are allowed, what outcomes are required, and which states must be rejected?

      保留对多步骤操作中断及部分成功的推演，明确允许、要求和拒绝的状态或结果。重大风险和应对措施的写作由 Design 指导承担，这里不重复。按约束的适用范围决定归属，不把所有中间状态一律写入 Contract。例如一次性迁移方案的中断处置可能仅约束本次 Change。
  - identity: remove-duplicate-change-split-reminder
    nature: normative
    decision: accepted
    content: |
      用户确认第六十二处修订稿，由 Propose 带入 design.md：直接删除 guidance/references/propose/drafting.md 第 18 行末句 “Keep independently verifiable work as goals of this Change rather than recommending a split into separate Changes.”，不增加替代句。第四十一处 guidance/references/artifacts/tasks.md 已确认措辞保持不变，不加 “within the same Change”。其中 “this work” 指前一句为达成和验证改进目标所需要的工作。Change 的交付整体性与实施目标的划分原则已表达该意图；能独立验证本身不构成拆分 Change 的理由。
  - identity: snack-purpose-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第六十三处 guidance/skills/snack.md 第 3–7、16 行，主体措辞由 Propose 带入 design.md。Skill description：

      Create or update a Change from an existing implementation.

      正文开头：

      Reconcile the Change Plan and Semantic Delta with the user's intent, the current Semantic Model, and the implementation evidence.

      Snack 与 Propose 的区别是形成 Change 的起点，不是形成不同的 Change。描述中不再把 Snack 定义为反向执行 Propose 和 Apply，也不声称简化 Design 或省略 Tasks。Skill description 说明使用时机，正文说明职责。
  - identity: snack-existing-artifact-reconciliation-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第六十四处合并 guidance/skills/snack.md 第 28、43 行，以下主体措辞由 Propose 带入 design.md：

      Before updating an existing Change, read its complete Change Plan and Semantic Delta. Create missing artifacts and revise only what is outdated or inconsistent. Preserve unrelated content.

      更新已有 Change 前完整读取 Change Plan 和 Semantic Delta，覆盖 tasks.md。不要求对每份制品显式分类。无论由用户还是 Agent 编写，保留仍然准确的内容；未完成工作依 snack-reconciles-existing-work 处理。
  - identity: snack-incomplete-implementation-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第六十五处在 guidance/skills/snack.md 第 46 行收集实现证据之后增加以下指导，由 Propose 带入 design.md：

      Compare the existing implementation with the confirmed improvement goals. If the implementation falls short, preserve the original goals and explain what remains to be done.

      The user can continue development and return to Snack, or switch to Propose to plan the remaining work.

      Snack 不以已有实现反向限定用户意图，也不自行规划剩余工作。用户要求统一四个 CLI 入口的版本检测机制，目前只完成三个时，保留原改进目标并指出第四个入口尚未落实。
  - identity: snack-shared-impact-analysis-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第六十六处 guidance/skills/snack.md 第 47–63 行的方向及主体措辞，由 Propose 带入 design.md：

      Use implementation evidence to identify the relevant Elements and understand how the improvements were achieved.

      Distinguish what the implementation does from what the user intends the project to guarantee.

      随后复用第四十九处 propose-whole-change-impact-analysis-guidance 中从 “From the confirmed intent” 至 “Determine which parts of the Semantic Model need to change.” 的后三段。将这三段提取为 Propose 与 Snack 共用的片段，原第四十九处的首段仍为 Propose 特有。两条路径的改进与方案依据不同，但都要从意图判断各层应承担的承诺，对照相关 Declaration、Contract 及现有分层和关系确定模型变化。实现事实本身不能证明长期规范变动。结构分解、语义查询和决策权限由已有指导负责。
  - identity: snack-artifact-order-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第六十七处 guidance/references/snack/reconcile.md 第 6–20 行的制品形成顺序及写作指导加载方式，以下主体措辞由 Propose 带入 design.md：

      Reconcile the Change artifacts in dependency order:

      1. `proposal.md`
      2. `design.md`
      3. Semantic Delta
      4. `tasks.md`

      随后复用 Propose 已有的 {{artifact-write-entry}} 共享片段。Snack 与 Propose 使用相同的制品定义、依赖关系和写作规范，不分别维护结构说明，不按 Contract 和结构分两次编写 Delta。Snack 特有的推断标记、Tasks 处理规则单独表达。
  - identity: snack-inference-and-uncertainty-guidance
    nature: normative
    decision: accepted
    content: |
      用户对第六十八处两个固定标记明确答复“不保留”。删除 guidance/skills/snack.md 第 46、53 行和 guidance/references/snack/reconcile.md 第 17、28 行中要求使用 `[INFERRED FROM CODE]`、`[REVIEW NEEDED]` 的指导和让用户事后排查标记的固定提示。由 Propose 带入 design.md 的替代指导主体措辞：

      Distinguish implementation facts from inferences about the user's intent or the reasons behind a design decision. Explain the basis for material inferences in the Change Plan.

      Resolve material uncertainties through common's Decisions before writing content that depends on them.

      保留对实现事实与推断的区分和重要推断的依据。涉及目标的实质性疑问按共享的决策规则在形成 Change 时解决，不留给用户按标签事后排查。
  - identity: snack-task-reconciliation-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第六十九处 guidance/references/snack/reconcile.md 第 21–22 行关于任务处理的主体措辞，由 Propose 带入 design.md：

      Preserve existing tasks and their dispositions.

      When the work is complete and no implementation goals have been recorded, write `## Goals: none` in `tasks.md`.

      取消 Snack 对 `.xirang.yaml` 和形成路径标记的依赖。保留已有目标、修正和处置状态，不为已完成的工作补写实施目标。需要规划剩余工作时按第六十五处指导处理。
  - identity: snack-plan-and-diff-review-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第七十处 guidance/references/snack/reconcile.md 第 22 行的最终自检主体措辞，由 Propose 带入 design.md：

      Review the Change Plan and the final preview against the user's intent and the implementation evidence. Report any discrepancies and the validation result.

      `xirang validate --change "<name>" --preview` 呈现语义差异，不包含 Change Plan 的内容。Snack 的最终自检同时覆盖 Plan 和语义差异，分别对照用户意图与实现证据。即使是没有 Semantic Delta 的重构，也须核实表达这次改进的 Plan。
  - identity: apply-target-navigation-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第七十一处 guidance/skills/apply-change.md 第 58 行 Preparation 第五步第一句的主体措辞，由 Propose 带入 design.md：

      After reading the Plan, follow `.xirang/references/model/expected.md` to read the target semantics. Use the change index and the Element references in `design.md` to identify the commitments the solution changes or relies on.

      Apply 在准备阶段先读 Plan，再按目标模型读取协议结合改动索引和 Design 的 Element 引用选读。索引指出语义变化，Design 也指出方案依赖的未变化语义。即使 Semantic Delta 为空，仍可从 Design 定位所需上下文，减少重复检索。
  - identity: apply-whole-change-readiness-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第七十二处 guidance/skills/apply-change.md 第 58 行 Preparation 第五步剩余部分的主体措辞，由 Propose 带入 design.md：

      Check that the Change Plan and the Expected Semantic Model are consistent with each other and with the confirmed design.

      Start or resume implementation only when the whole Change is free of unresolved conflicts or decisions that could alter its goals, scope, or agreed approach.

      Apply 在开工或恢复时核实整个 Change 已就绪。Plan 与目标模型相互冲突或与已确认设计不符，或仍有可能改变目标、范围、已定方案的待决事项时，不能只开工已就绪的部分。无需为此提前决定所有实施细节。
  - identity: apply-purpose-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第七十三处 guidance/skills/apply-change.md 第 26 行正文开头的主体措辞，由 Propose 带入 design.md：

      Implement the agreed solution and verify that it achieves the improvement goals in `proposal.md`.

      Apply 以落实已定方案、验证改进目标达成为职责，不能仅依据实施目标是否全部完成来判断改进是否达成。即使 tasks.md 声明 `## Goals: none`，适用的验证和审查职责仍然成立。
  - identity: apply-description-guidance
    nature: normative
    decision: accepted
    content: |
      用户修订第七十三处 guidance/skills/apply-change.md 第 3–4 行的 description：“start or continue 不需要 直接 implementing...即可”。由 Propose 带入 design.md：

      Implementing an Xirang Change.

      description 直接表明实施 Change，不以任务为对象，不列举开始或继续，也不并列含义不明确的 verify。src/core/templates/manifest/registry.ts 第 46 行的阶段描述同步对齐。具体实施和验证职责由正文说明。
  - identity: apply-verification-within-implementation
    nature: normative
    decision: accepted
    content: |
      第七十四处 guidance/skills/apply-change.md 第 46 行。用户在澄清 verify 指主 Agent 自身核实实施结果后指出：“那其实不用特别强调出来吧”。验证属于实施职责，Flow Outline 中保留 Implementation，不采用首稿的 Implementation and verification，也不在此单独强调 verify。第七十三处已确认的正文职责与实施完成所需的证据要求不变。
  - identity: apply-implementation-guidance-trigger
    nature: normative
    decision: accepted
    content: |
      用户确认第七十四处修订稿，删除 guidance/skills/apply-change.md 第 46 行的 “before the first edit or correction,”。由 Propose 带入 design.md：

      3. Implementation — read .xirang/references/apply/implementation.md; when working from tasks.md, read .xirang/references/artifacts/tasks.md.

      进入 Implementation 步骤即按共享加载与复用规则取得实施指导，无须以编辑、修正或其他具体动作为触发条件，即使只需核实已完成的实现也适用。处理任务文件时取得 Tasks 指导。
  - identity: apply-full-review-readiness-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第七十五处 guidance/skills/apply-change.md 第 47 行 Flow Outline 第四步第一句的主体措辞，由 Propose 带入 design.md：

      Review — request the full Review when all improvements have been implemented. Every implementation goal and Required Correction must be complete, skipped by the user or pending only for evidence you cannot obtain yet; record those gaps in the Review Context.

      整体送审先判断各项改进是否已经落实，再核对实施目标和 Required Corrections 的状态。即使没有实施目标，或所有实施目标都已完成，也须核实改进本身。仅因证据暂时无法取得而待办时可先送审，在 Review Context 中记录缺口；送审不代表实施完成。
  - identity: guarantee-check-obligations-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第七十六处 guidance/references/implementation/coding.md 第 6 行 Guarantee check 首句的主体措辞，由 Propose 带入 design.md：

      Use the Change Plan and the Expected Semantic Model to determine what the implementation must deliver and which constraints it must satisfy.

      Apply、Reviewer 和 Optimizer 共用这一判断依据，覆盖本次实施和持续规范两方面的要求。各自约束范围由 Xirang Philosophy 说明，不在此重复定义。仍按适用条件判断须成立的结果，跨步骤、跨组件的保证须联合评估。
  - identity: guarantee-check-evidence-priorities-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第七十七处 guidance/references/implementation/coding.md 第 8 行的主体措辞，由 Propose 带入 design.md：

      Follow applicable project verification requirements. Prioritize evidence that shows whether the improvements in scope achieve their intended outcomes, individually and together. Choose evidence suited to the behavior or constraint being assessed.

      For workflows, check representative uses from their actual entry points through to the required outcomes. Probe deeper where a realistic risk has a serious consequence or important existing behavior could regress, even if unlikely. Gather evidence for the other guarantees in proportion to their risk.

      以职责范围内的各项改进及其组合效果确定取证优先级，不再识别 Key Path。根据行为与约束的性质选择证据。保留从实际入口到结果的工作流验证，深入核查有现实依据的严重风险和重要回归，其余按风险取证。
  - identity: apply-implementation-check-scope-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第七十八处 guidance/references/apply/implementation.md 第 10–11 行的主体措辞，由 Propose 带入 design.md：

      - Reuse semantic context read in Preparation; read further target content only for the identities the current work needs.
      - Use the Guarantee check to determine what the current work must achieve and preserve, including commitments not referenced in `tasks.md`.

      实施中按当前工作需要补充读取目标语义，适用于没有实施目标的情况。复用共享 Guarantee check 的判断依据和取证优先级，检查应达成和须保持的承诺，包括 Tasks 引用没有列出的内容。
  - identity: apply-work-order-and-task-references-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第七十九处 guidance/references/apply/implementation.md 第 12 行的主体措辞，由 Propose 带入 design.md：

      Resolve actionable Required Corrections first. Follow the user's order for implementation goals, otherwise choose by dependencies and current code and test evidence. Use the references and `Verify:` directions provided in `tasks.md`.

      保留可执行修正优先、再按用户指定次序或依赖和现有代码与测试证据安排实施目标的规则。任务依据包括实际提供的各类引用和验证方向，不限于 Contract Section。修正项未提供引用或 Verify 仍须验证的要求由第四十五处 Tasks 指导承担。
  - identity: apply-pre-edit-analysis-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第八十处 guidance/references/apply/implementation.md 第 13 行和第 14 行开头的删减，由 Propose 带入 design.md：

      - Before editing, compare the current implementation and available evidence with the applicable commitments. Trace how the implementation fulfills or violates those commitments. Identify affected dependencies and existing behavior to preserve. Decide what evidence would reveal a violation.
      - Open only the references whose conditions are met.

      修改前对照 Guarantee check 确定的适用承诺，不将依据限定为目标 Semantic Model。删除第 14 行重复比较和选择指导的首句，保留后面的按条件加载与依据新证据复核等要求。
  - identity: apply-early-partial-review-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第八十一处 guidance/references/apply/implementation.md 第 26 行首句的主体措辞，由 Propose 带入 design.md：

      You may request an early partial Review of completed, committed implementation goals that can be verified independently.

      Weigh the cost of the extra Review against the potential to avoid rework, reduce risk, or inform decisions about the remaining work.

      提前局部 Review 的对象是已完成、已提交且可独立验证的实施目标。按对后续工作的预期收益是否值得额外成本决定是否委派，不依赖 Key Path，不限于复用同一机制的情形。保留原有委派方式及继续实施的指导。
  - identity: external-systems-guidance-scope
    nature: normative
    decision: accepted
    content: |
      用户对第八十二处指出：“删除这个部分的内容，因为这个算得上是 Change 补充内容，不适合框架中。用户可以自己决定怎么处理。”在明确整份指导与仅删除真实环境取证一节的差别后，用户选择“整份删除”。由 Propose 带入 design.md：

      整份删除 guidance/references/implementation/external-systems.md，包括 Establish facts before design、Fixtures、Real-environment evidence。移除 guidance/fragments.md 中的加载入口及 guidance/skills/common.md 中的交付声明，清理相应生成面和测试中的旧要求，不增加替代提示词。同步清理 Semantic Model 中对应的专用要求和依赖这些规则的验收预期，包括设计、Apply、Review、测试以及指导交付与加载。此决定修订先前保留框架级真实环境证据要求的确认。

      框架不因涉及外部系统而强制设计前在真实环境走通流程、指定夹具必须来自实测样本，或要求以真实环境运行作为统一验证条件。具体做法由用户按项目或 Change 的需要决定，适用时可在 design.md 的 Verification 中表达。通用的可信证据要求、证据缺口处理、工作流从实际入口核实到结果的要求和外部副作用授权边界仍然适用。用户要求真实环境验证的 Change 仍须遵循该要求。
  - identity: parallel-review-by-improvement-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第八十三处 guidance/references/quality/review.md 第 16 行的主体措辞，由 Propose 带入 design.md：

      One Reviewer gives a full Review by default. When a large Change can be divided into relatively independent groups of improvement goals, you may assign each group to a separate Reviewer in parallel. Identify the goals by their names in `proposal.md`.

      默认由一名 Reviewer 进行完整审查。大型 Change 的改进目标可以分成相对独立的组时，每组委派一位 Reviewer 并行评价。CLI 的分组审查按 proposal.md 中的改进目标名称指定范围，不再要求提供任务编号；即使 tasks.md 声明 `## Goals: none` 也可分组审查。提前局部审查仍以已完成的实施目标编号 G<n> 指定范围。分组后的独立综合评价要求不变。
  - identity: reviewer-assessment-subject-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第八十四处修订稿，guidance/agents/reviewer.md 第 17 行关于 full 与 early partial 审查对象的主体措辞，由 Propose 带入 design.md：

      A full Review assesses the assigned improvement goals from `proposal.md`, the overall result, or both, as specified in your Review Context.

      An early partial Review assesses the completed implementation goals selected during Apply.

      保持现有 Review 类型和范围的区分，不引入 whole-Change Review 类型。full 的 change 范围评价各项改进目标与整体效果，group 范围评价指定的一组改进目标，overall 范围单独评价分组后的整体效果。early-partial 评价指定的已完成实施目标。reassessment 仍评价修正或优化及其影响。
  - identity: group-review-goal-name-validation
    nature: normative
    decision: accepted
    content: |
      Agent 依据已确认的 Proposal 引用方式和 Reviewer 受审对象核实规则推导，告知用户后未受反对：分组委派仍需指明至少一项改进目标，CLI 检查各项名称为非空文本，不增加对 proposal.md 的结构解析和名称匹配门禁。由 Reviewer 根据 Review Context 和 proposal.md 核实能否准确定位指定改进目标；缺失或有歧义的对象按原委派错误规则处理。提前局部审查的实施目标编号与完成状态仍由 CLI 核对。
  - identity: reviewer-basis-and-navigation-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第八十五处，合并 guidance/agents/reviewer.md 第 35、37、39 行的各段首句，以下主体措辞由 Propose 带入 design.md：

      Read the Change Plan, then follow `.xirang/references/model/expected.md` to read the target semantics; only an index with no entries means the Change has no Semantic Delta.

      Use the Guarantee check to independently identify what the current commit must deliver within the assigned scope.

      Reviewer 先读完整 Change Plan，再通过共享目标模型读取协议读取目标语义。只有改动索引为空才能判定无 Semantic Delta。复用共享 Guarantee check 独立判断当前受审提交在受托范围内应交付什么，不将依据限定为 Contract 或 Acceptance Cases。
  - identity: reviewer-skip-obligation-recheck
    nature: normative
    decision: excluded
    content: |
      第八十六处 guidance/agents/reviewer.md 第 37 行，用户指出：“跳过就不用考虑承诺兑现的问题了”。不采用 “and whether any skipped work leaves a commitment unmet” 这项检查。Reviewer 不从已跳过项的历史引用或验证方向出发，重新追查这些工作对应的承诺是否兑现。
  - identity: reviewer-commitments-and-active-work-guidance
    nature: normative
    decision: accepted
    content: |
      用户裁决第八十六处“仅处理本处”。guidance/agents/reviewer.md 第 37 行第二句采用修订稿，由 Propose 带入 design.md：

      For each commitment in scope, follow Locate -> Read -> Analyze -> Cite -> Judge -> Explain.

      Check the completion of non-skipped implementation goals and Required Corrections.

      Reviewer 按受托范围核实当前适用承诺，只检查未跳过的实施目标与修正项的完成情况，不再从跳过项倒查承诺是否兑现。仅调整 Reviewer 的检查职责；第四十六处关于跳过决定影响交付要求时由 Propose 修订 Change 的规则保持不变。
  - identity: reviewer-five-dimensions-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第八十七处 guidance/agents/reviewer.md 第 41 行的五维评价主体措辞，由 Propose 带入 design.md：

      For each goal under review, comment in prose on:

      - Completeness (what has been achieved and what is missing)
      - Correctness (whether the implementation produces the required outcomes under the applicable conditions)
      - Coherence (consistency with user intent, the Change Plan and the Expected Semantic Model, including semantics that may be outdated)
      - Risk (effect on existing behavior, its triggers and consequences)
      - Evidence (what credible evidence establishes, and notable gaps)

      评价对象按第八十四处与受托范围确定，完整性判断成果和欠缺，正确性按适用条件下的结果判断，一致性同时覆盖用户意图、Change Plan 与 Expected Semantic Model。不再依据 Key Path，不再根据有无实施目标推定改进目标。保留原有的按需补充观察和每项目标简短建议的要求。
  - identity: reviewer-scope-and-violations-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第八十八处 guidance/agents/reviewer.md 第 43 行第一句的主体措辞，由 Propose 带入 design.md：

      Report behavior changes outside the agreed scope and any violations of applicable commitments.

      报告超出约定范围的行为变化和违反适用承诺的实现。不再枚举 Goal、Delta Section 或设计决定作为行为变化的依据。实现证据不能覆盖确认意图的原则已由 Xirang Philosophy 承担，不单列代码注释的情形。
  - identity: reviewer-finding-citation-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第八十九处 guidance/agents/reviewer.md 第 47、49 行两段首句的主体措辞，由 Propose 带入 design.md：

      For each finding, cite the relevant requirement or scope boundary.

      - For the Change Plan, identify the artifact and the relevant item.
      - For the Expected Semantic Model, give the object's identity and the Section title where applicable.

      When wording that affects the result allows more than one reading, quote it and explain how each reading affects your assessment.

      发现与歧义统一引用相应要求或范围边界。可直接指明 Proposal 中的改进目标与范围、Design 中的约束等 Plan 条目，目标模型以对象 identity 和适用时的 Section 标题定位，依据不限于 Contract Section。仍按原要求以已提交文件路径及行范围引用实现证据。
  - identity: review-findings-evidence-gaps-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第九十处 guidance/references/quality/review-findings.md 第 8 行最后一句的主体措辞，由 Propose 带入 design.md：

      Obtain any missing evidence required by the Guarantee check; report other gaps as unverified.

      处理 Review 意见时按共享 Guarantee check 确定需补齐的证据，报告其余未验证的范围。取证优先级和投入程度不在此另行规定。
  - identity: review-findings-scope-and-requirements-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第九十一处 guidance/references/quality/review-findings.md 第 10 行前两句的主体措辞，由 Propose 带入 design.md：

      Resolve any mismatch between the implementation and the agreed scope or requirements under common's Decisions: correct the implementation or have Propose revise the Change.

      Combine related choices for the user by decision, explain how each option affects the intended improvements and continue independent corrections.

      主 Agent 处理越界与违约两类偏差，按现有决策规则修正实现或由 Propose 修订 Change 中相应内容，不限于目标模型。需用户裁决时说明不同选择对预期改进的影响，继续独立修正。
  - identity: recurring-failure-investigation-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第九十二处 guidance/references/quality/review-findings.md 第 16 行首句的主体措辞，由 Propose 带入 design.md：

      When a guarantee fails again after a correction, compare the current requirement with what the previous correction addressed and what its evidence actually established.

      同一保证再次失守时，不限于 Contract 或设计决策，核对当前要求、上次修正实际解决的问题和上次证据能证明的结果。保留后续对修正不完整、遗漏、回归、要求变化或新变体的辨别，以及重新评估机制与方案的指导。
  - identity: correction-reassessment-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第九十三处 guidance/references/quality/reassessment.md 第 6 行的主体措辞，由 Propose 带入 design.md：

      Judge a round's corrections together by their actual effect, risk and your verification evidence. Check which conclusions from the previous Review still apply.

      Request an independent reassessment when the corrections carry a serious risk or leave real uncertainty about their effect.

      When their effect is clear, the risk is low and your verification establishes the result, rely on that verification.

      根据整轮修正的实际影响、风险、验证证据及既有独立评价的适用性判断复审需要。默认在存在严重风险或影响仍明显不确定时独立复审，取消 Key Path 触发条件。项目仍可通过 reassessment 单独配置修正后的复审指导。
  - identity: opt-reassessment-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认第九十四处 guidance/references/quality/opt-reassessment.md 第 6 行的主体措辞，由 Propose 带入 design.md：

      Judge the retained Opt changes together by their actual effect, risk and verification evidence. Check which conclusions from the previous Review still apply.

      Request an independent reassessment when the changes change a mechanism that several entries or stored data rely on, carry a serious risk or leave real uncertainty about whether behavior is preserved.

      Otherwise, when their effect is clear, the risk is low and the verification establishes that behavior is preserved, rely on it.

      优化结束时根据累计保留改动、风险、证据及原独立评价的适用性判断。取消 Key Path 触发条件。默认保留改变多个入口或持久数据所依赖的机制、风险重大、行为保持仍有明显不确定性这三类独立复审条件。局部验证通过不豁免第一类。
  - identity: implementation-and-review-alignment-guidance
    nature: normative
    decision: accepted
    content: |
      用户批量确认第九十五至一百零一处，以下主体措辞由 Propose 带入 design.md：

      95. guidance/agents/optimizer.md 第 22 行：Preserve the intended improvements, binding constraints, target semantics and behavior.
      96. 同文件第 28 行：Follow `.xirang/references/model/expected.md` to read the target semantics.
      97. 同文件第 42 行，选择改动的条件：the intended improvements, binding constraints, target semantics and behavior are preserved
      98. guidance/agents/reviewer.md 第 47 行：Report proposed revisions to the Change separately from findings about the implementation's compliance with its current requirements.
      99. guidance/references/implementation/code-retirement.md 第 10 行开头：Use the Change Plan and the Expected Semantic Model to determine the target
      100. guidance/skills/apply-change.md 第 62 行删去 tasks.md 后的 when present：establish where the work stands from tasks.md, Git, the Quality status and this Change's Exchange
      101. guidance/skills/archive-change.md 第 31 行：the implementation goals and Required Corrections in tasks.md

      优化须保持改进成果、本次约束、目标语义及行为，按独立协议取得目标语义。Reviewer 区分修订 Change 的建议和依据当前要求的符合性发现；退役职责以 Plan 和目标模型共同判断。Apply 恢复与 Archive 检查对齐任务文件必备和实施目标的含义。
  - identity: business-format-and-acceptance-guidance-alignment
    nature: normative
    decision: accepted
    content: |
      用户批量确认第一百零二至一百零七处，以下主体措辞和删除范围由 Propose 带入 design.md。路径均相对于 guidance/references/：

      102. build/authoring.md 第 11 行、artifacts/semantic-delta.md 第 23 行、records/write.md 第 14 行的 Element Kind 字段列表中均去掉 contractFormat，保留 contract、root、parents、children 等适用字段。
      103. configuration/use.md 第 6 行：Keep `Key Acceptance Cases` in English。保留原 MODIFIED Section 须使用既有准确标题和其余语言规则。
      104. 删除 artifacts/semantic-delta.md 第 34 行，标题语言与 MODIFIED 标题要求由 configuration/use.md 统一维护。
      105. 删除 model/authoring.md 第 26 行末尾 “For business-specification Contracts, follow project-root file `.xirang/references/model/business-specification.md`.”，由第二十四处共享入口按语义加载。
      106. artifacts/semantic-delta.md 第 44、105–107 行去掉两处业务规格专用指导，只保留一次通用规则：A Delta includes only changed Sections; CLI checks the complete Expected Contract.
      107. build/review.md 第 16 行修订为：Acceptance Cases contribute information and are consistent with the rest of the Contract

      取消 4+N 固定格式及其重复提示；Build 独立审查同样允许具体案例提供规范性信息增量，不再要求其结果能从其他规则推导。
  - identity: decision-record-and-change-formation-guidance-alignment
    nature: normative
    decision: accepted
    content: |
      用户批量确认第一百零八至一百一十五处，以下主体措辞和删除范围由 Propose 带入 design.md。路径均相对于 guidance/：

      108. references/records/use.md 第 4、6 行：Decision Recording Protocol / Decision Recording is the shared method for preserving user intent, decisions, their rationale and scope.
      109. references/records/compile.md 第 4 行及各处制品名称：Decision Record。区分机制（Decision Recording）与记录制品（Decision Record），相关入口及 CLI 文案同步对齐。
      110. references/records/compile.md 第 8 行：Compile confirmed normative scenarios that express enduring project requirements as Acceptance Cases in `Key Acceptance Cases`
      111. 同行：Preserve confirmed numbers, timing, and exceptions wherever the corresponding requirements are expressed.
      112. skills/explore.md 第 69 行，替代从 Carry future capture targets 起的制品路由清单：Identify which parts of the existing Change need revision in the Design Summary.
      113. 删除 skills/propose.md 第 99 行整段，不再按形成路径选择 Plan 制品或另设相关任务指导提醒。
      114. references/propose/closing.md 第 12 行，以 Check that the solution addresses the identified risks 替代 Reconcile the Risks and Contracts，保留其余适用指导。
      115. fragments.md 第 73 行：Errors from deterministic validation or the Change Plan checks block ready-for-apply.

      仅约束本次 Change 的要求也须完整保留，但不因此写入 Contract。Explore 对既有 Change 指明需要修订的内容，具体制品分工交由写作指导承担。按新的 Design 结构和 Change Plan 的约束地位做风险和就绪性检查。
  - identity: change-plan-artifact-definitions-guidance
    nature: normative
    decision: accepted
    content: |
      用户批量确认第一百一十六至一百一十八处。以下 frontmatter 定义由 Propose 带入 design.md，路径相对于 guidance/references/artifacts/。保留现有 Definition 字段结构与生成机制，Definition、Guidance 和 Template 应表达相同的制品定位。

      116. proposal.md 第 2–10 行：
      purpose: Explain why the Change is worth making and what it should achieve.
      compilationRole: Define the improvement goals, scope and expected impact of the Change.
      content.includes 移除 Behavior Source、Architecture Source，改为动机、价值、改进目标、范围及影响。

      117. design.md 第 2–13 行：
      purpose: Explain how the solution achieves the intended improvements and why it was chosen.
      compilationRole: Specify the solution, binding implementation constraints and verification strategy.
      content.includes 纳入验证方案，content.excludes 不再笼统排除可观察行为要求。

      118. tasks.md 第 2–11 行：
      purpose: Organize and track the work needed to deliver the intended improvements.
      compilationRole: Define implementation goals, their completion criteria and verification directions, and track Required Corrections.
      content.includes 的引用扩展至 Proposal、Design 和 Contract。
  - identity: decision-record-retired-contract-format
    nature: normative
    decision: accepted
    content: |
      用户选择 A：退役 contractFormat 后兼容读取已有 Decision Record。在已有记录的已确认结构 elementKinds 中，原 contractFormat 字段及其值原样保留，不再作为规范性字段参与目标结构核对；新记录不再写入该字段。不要求用户手动迁移或重写既有记录，原有其他结构字段的确认与核对规则不变。此处针对旧字段的兼容，不放宽记录结构对其他未知字段的检查。
      历史基准快照保留原始内容。仅因 contractFormat 退役不能报告虚假的模型漂移，也不能因此掩盖其他实际变化。已有记录含该字段时，仍能读取、更新其他条目、绑定与按适用规则校验；核对 Expected Semantic Model 或 Build Candidate 时不要求目标含该字段，其他确认字段仍须满足。此决定不将旧字段恢复为模型或 Delta 语义。
  - identity: task-readiness-coverage-and-archive
    nature: normative
    decision: accepted
    content: |
      Agent 依据已确认的任务文件规则及现有授权分工推导，告知用户后未受反对：缺少 tasks.md 时，status 判定 Change 未就绪。显式声明 `## Goals: none` 时，不产生未引用 Delta Section 或被移除 Element 的目标覆盖警告，由 Agent 核实是否确实没有遗漏工作；Required Corrections 仍独立检查。存在实际实施目标时保留原有覆盖警告及跳过项例外。
      归档沿用现有授权机制。缺少必要制品时，Archive 须说明缺口并取得用户批准，不额外增加 CLI 强制门禁。缺失文件不当作已确认无实施目标；清单无效、不可读或尚有待办时，仍按原规则处理。放弃与交付的授权边界不变。
  - identity: root-agents-change-definition-alignment
    nature: normative
    decision: accepted
    content: |
      用户确认第一百一十九处，将本仓库 AGENTS.md 第 8 行与 change 的已确认目标 Definition 同步，纳入本次 Change，由 Propose 带入 design.md，在 Apply 时处理，Explore 当前不动已暂存的文件。保留常驻指导中的简短条目形式，主体措辞：

      Change 是经用户授权、以一项或多项改进为目标的项目演进单元。这些改进共同构成一个交付整体。Change 由 Change Plan 与 Semantic Delta 组成。Change Plan 表达本次演进的意图、解决方案与落实安排；Semantic Delta 表达本次演进引起的 Semantic Model 变化。

      本次演进只对齐 Change 条目，替换原来以交付或放弃、关键路径和辅助性计划说明 Change 的旧表述。保留本仓库已精简的其余常驻指导，不将独立的根文件精简工作作为本次任务重做。
structure:
  elements:
    - identity: semantic-delta
      parent: change
    - identity: change-plan
      parent: change
    - identity: change
      definition: |-
        Change 是经用户授权、以一项或多项改进为目标的项目演进单元。这些改进共同构成一个交付整体。

        Change 由 Change Plan 与 Semantic Delta 组成。Change Plan 表达本次演进的意图、解决方案与落实安排；Semantic Delta 表达本次演进引起的 Semantic Model 变化。
    - identity: change-artifacts
      removed: true
    - identity: change-creation
      removed: true
    - identity: design-record
      parent: collaboration-structure
      title: Decision Recording
    - identity: confirmed-design-record
      parent: design-record
      title: Decision Record
    - identity: design-record-operations
      parent: deterministic-operations
      title: Decision Record Operations
  relationships: []
  elementKinds:
    - identity: capability-specification
      contract: required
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
  element:acceptance-case:
    declaration:
      identity: acceptance-case
      kind: element
      parent: section
      title: Acceptance Case
      definition: Acceptance Case 是 Key Acceptance Cases 内判定实现是否符合本 Contract 的规范性场景。它保留已确认的具体情形、澄清歧义或钉住关键路径与边界，为验收与验证提供依据，不是测试代码或独立差量单位。
    sections:
      - name: 仅在关键验收案例大点内使用
        body: Acceptance Case SHALL 仅写在 `Key Acceptance Cases` 中。业务规格必须有此区；普通 Contract 可按需设置此区，收纳一个或多个 Acceptance Case，也可以不设。不得另设自由形式的 Cases Section，也不要求每个机制都提供案例。
        acceptanceCases: []
      - name: 从属于 Section 差量
        body: |-
          Acceptance Case SHALL NOT 作为独立 Semantic Delta Entry；其变化 SHALL 作为宿主 Section 的完整目标内容变化表达。

          - 目标状态为现有验收大点增加案例时，Delta 使用 MODIFIED Section 携带该 Section 的全部目标内容。
        acceptanceCases: []
      - name: 由机制推出并具有信息增量
        body: |-
          Acceptance Case SHALL 具体化本 Contract 机制已定义的承诺。预期结果可以由一项或多项适用规则共同决定，不要求直接推出，也不以规则所在的 Section 为限；机制推不出的案例是需要解决的矛盾，SHALL NOT 作为案例保留。每个案例 SHALL 至少补充一项机制未钉住的信息：用户确认的原样例子（保留其数值、例外与时序）、歧义规则的一种读法，或关键路径、边界值；只对显然规则作实例化的案例不写。案例数量以足够指导验收为准，不按正向、边界、冲突等类型配额，也不要求逐一覆盖 Contract 中的每个细节。

          业务规格写不出有信息增量的案例时依次判断：机制缺少可观察结果时补全结果；内容本质是概念、组织或指导时改用非业务规格 Kind；本层没有独立可观察行为、只是子节点的汇总或碎片时并入父或兄弟 Element。该诊断是撰写指导，不作为 CLI 规则。
        acceptanceCases: []
      - name: 规范约束与测试契约
        body: |-
          Acceptance Case SHALL 以具体条件、动作与可观察结果补充所在 Contract，不承载实现设计。实现须满足完整适用 Contract，包括每个适用案例的规范结果；案例未列举的情形仍按适用规则判断。

          业务规格 Contract SHALL 包含 Key Acceptance Cases 及至少一个非空案例。`tasks.md` 的目标通过引用承载案例的 Section 建立验证关系。案例可提供测试场景和期望结果；测试按实际实现的责任边界与风险选择，不要求逐案对应或数量相等。测试是判定实现是否符合规范的证据，断言不得创设承诺或以实现反推期望。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 评估候选验收场景时 SHALL 分别核对规范依据和信息增量。
        acceptanceCases:
          - name: 候选案例与机制冲突
            body: Business Logic 写的是计算器，案例却描述「输入一段文字后输出下一个文字」（LLM 功能）：机制推不出该案例，二者冲突。
          - name: 显然规则的实例化
            body: 计算器的案例写「必须 1+100=101」：只是显然规则的实例化，没有信息增量，不写。
          - name: 边界与例外共同决定结果
            body: 离取货还有 55 分钟，但已经开始备货。若普通时间规则允许取消，而异常规则规定备货后不得取消，则请求应被拒绝，预约状态保持不变。这个验收案例有依据，不要求把备货规则再抄到 Business Logic。若 Contract 尚未决定备货后的结果，应先讨论并确认规则，而不是由案例擅定结果。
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

          主 Agent 负责最终验证范围及证据适用性，代码变化后重新判断受影响的验证。适用目标与修正均完成或经用户明确跳过、取得独立整体评价或用户明确要求跳过、已请求的评价全部返回且发现得到解决、必要验证通过且证据仍适用时，方可判断实施完成。遵循完成指导并按实际结果报告，交付归档还须用户授权。
        acceptanceCases: []
  element:agent-exchange:
    declaration:
      identity: agent-exchange
      kind: capability-specification
      parent: collaboration-structure
      title: Agent Exchange
      definition: Agent Exchange 是原始项目工作区内按 Change 隔离的本地协作空间。它独立于使用资料的角色和具体命令，承载交接文件、工作资料及其本地归档，生命周期跨越实施与审查检出。正式质量历史由 Change 的 Quality 记录承载。
    sections:
      - name: Scope and Non-goals
        body: Agent Exchange SHALL 保存同一 Change 的本地资料，提供可定位的委派、交付和归档位置。参与者按授权使用资料，正式意见以成功导入的 Quality 记录为准。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **共享空间**

          setup 在发起 Change 的原始项目根建立 `.xirang/exchange/`，其内容包括本地历史均排除在 Git 跟踪之外。源工作区、实施检出与独立审查检出 SHALL 访问同一份 `<change>/` 资料。移除工作树后资料仍留在原始工作区。Agent 可按需组织实验材料、验证证据、日志与大型输出，供其他 Agent 或后续会话取用。

          **身份与升级**

          每个新 Change SHALL 有稳定 UUID，保存在 Change 根的 `.change-instance-id`；其 Exchange 在 `.owner/<UUID>` 建立对应 owner。identity 文件随 Change 正常提交，不属于形成制品。CLI 创建、发布、读取、导入与归档时 SHALL 核对适用的 Change identity、Context identity 与 Exchange owner。提前局部 Review 使用独立 detached checkout 时，受审 Change 与实施 Change 必须具有 Context 和 owner 中相同的 UUID；提交可不同，identity 不可不同。对于升级前已经存在且缺少 identity 的活动 Change，`quality baseline` SHALL 先校验现存 Quality 记录，再定位并验证 Exchange 所属项目根；若当前 checkout 是尚未写入 Change 隔离记录的 linked worktree，调用者 SHALL 传入绝对 `--exchange-root <project-root>`。该路径必须是同一 Git repository 的 checkout 根；隔离记录已存在时，显式路径还必须与记录一致。只有当 Exchange 不存在、为空或只含可识别的空正式归档回执标记，且原始根与实施 checkout 的归档历史均可确定时，才能生成 UUID 并建立 owner。任一根的历史未决、回执标记内含有资料、身份依据缺失/无效/冲突或存在其他无法归属的本地资料时，操作 SHALL 在认领前报错并保留原件。此恢复保证限于 CLI 可定位的原始根、实施 checkout、受审 checkout、Context 与 owner；不得从任意组合的用户独立备份、恢复或编辑中推断归属。随后应随 Change 提交 identity 文件，再创建委派。

          已由匹配 UUID owner 识别的 Exchange 不依赖之后出现的旧同名归档历史来读取、委派或执行本地归档。正式归档操作仍 SHALL 检查本次归档所适用的 pending history；无 owner 的旧 Exchange 仍须以正式回执安全识别，且只有空的可识别回执目录可作为标记，历史不确定时保留资料并报错。

          **委派与恢复**

          Review 与 OPT 在每个 Change 共用正整数 `assignmentId`。CLI 在 `<change>/<assignmentId>/` 发布 `context.json`，受托者在同目录交付 `opinion.json`。一次委派占一个编号。同一 Reviewer 续审新的提交或多位 Reviewer 审查同一提交，各用独立编号。编号只关联委派、交付和正式意见，不能推出轮次、先后或覆盖。Experimenter 可存放工作资料，自主组织目录。

          分配时，CLI SHALL 取当前 Change 现存数字委派目录与实施检出正式 Quality 历史可识别的最大编号加一，两处均无编号时从 1 开始。独占创建目录，同号竞争失败者重读并重试。中断或取消可留空号，保留现存目录至收束。可恢复的编号只取自这两处。

          **收束**

          交付或放弃的正式归档成功后，在同一次调用中，CLI SHALL 按正式归档确定的日期和 Change 名，将本次资料在原始工作区内移至 `.xirang/exchange/archive/YYYY-MM-DD-<change>/`。即使正式归档发生在实施 worktree，也在 Git 合并和工作树移除之前独立处理。仅处理本次新归档的资料，保留历史原件。

          归档结束时统计 Exchange 本地归档总量和本次 Change 的本地资料量。只计普通文件的字节，统计不跟随符号链接。总量超过 2 GB（2 × 1024³ 字节）、本次超过 50 MB（50 × 1024² 字节）分别提醒，等于阈值不触发。每项给出实际大小、阈值、目录及处理建议，文本和 JSON 调用均可取得，Agent 向用户转达。容量提醒只提供处理建议，保留原资料。

          受管路径 SHALL 以平台路径组件定位，在 Windows、macOS、Linux 上核实同一原始根、所属 Change 和委派目录。工作资料不得覆盖受管交接文件或写出本地空间。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          上下文未写完的目录保留占号，缺失或无效的上下文不能用于新交付或导入。交付后导入前中断，可按委派找回文件并重试。资料丢失时已导入的意见仍有效，无法恢复的未交付工作重新委派。识别正式回执名称的目录若非空，仍属于未归属本地资料，不因名称可匹配就成为安全 marker。

          正式归档未成功时，Exchange 保持活动。缺少本次资料不影响归档，累计容量仍按实际归档目录统计。目标已有内容、原始根无法确定或移动失败时，CLI SHALL 保留原件并警告，不覆盖已有归档、不回滚正式归档、不阻塞后续操作。移动未成功时，本次容量以可确认归属的原件为准。统计失败只警告，仍报告另一项可确定的超限结果。保留的旧资料不得被同名新 Change 读取为本次委派或随其归档。仅查询既有归档不重试历史移动。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 验证资料归属、委派恢复和本地留档结果。
        acceptanceCases:
          - name: 原始工作区与两个检出
            body: Windows 项目根为 `C:\repo`，实施检出为 `C:\work\impl`，提前审查检出为 `C:\work\review`。同一 Change `demo` 的 1 号委派在 `C:\repo\.xirang\exchange\demo\1` 交接，移除审查检出仍能读到交付。实施检出交付成功时，原始工作区尚无对应正式归档，本地资料仍按该次日期归档。POSIX 上用 `/repo`、`/work/impl` 和 `/work/review` 得到相同结果。
          - name: 升级前的活动 Change
            body: 已有活动 Change `demo` 没有 `.change-instance-id` 且尚无 Exchange 资料。执行 `quality baseline` 后，CLI 为 Change 创建 UUID：identity 文件写在当前 Change 目录，对应 Exchange owner 写在所属项目根；若在未写入隔离记录的 linked worktree 中执行，调用者传入 `--exchange-root /repo`，owner 建在经验证的 `/repo` checkout。隔离记录存在时，CLI 从记录定位原始根，并拒绝与其不一致的显式路径。提交 identity 文件后可正常创建委派。若该 Exchange 已有未归属的 `evidence.md`，同一命令失败，identity 不保留，原文件字节不变。若现存 `.quality.json` 格式不受支持，命令在身份初始化前失败且不改动相关文件。
          - name: Worktree 中升级 legacy Change
            body: 原始工作区为 `/repo`，实施 worktree 为 `/work/impl`。尚无 `.git-isolation.json` 的 legacy Change 在实施检出首次运行 `quality baseline --exchange-root /repo`：identity 写入 `/work/impl` 中的 Change 目录，owner 建在 `/repo`；Exchange 含未归属 `evidence.md` 时失败，identity 不保留且原字节不变。完成文件转移、基线提交与源路径处理后写入指向 `/repo` 的隔离记录，再委派读取该 Exchange。
          - name: 历史仅存在于实施根
            body: 无 owner 的 legacy Change 在 `/work/impl` 初始化，原始 Exchange `/repo` 为空。只有 `/work/impl` 的 `.xirang/changes/archive/` 中存在同名 pending marker 时，不论 `.git-isolation.json` 已存在还是调用者在登记前显式提供 `--exchange-root /repo`，初始化均失败；identity、owner 和 baseline 不留下。原始根历史不确定时同样拒绝。若 owner 已匹配，则普通读取仍可继续，正式归档仍受自身 pending 检查约束。
          - name: 匹配 owner 与待处理旧历史
            body: "`demo` 的活动 Exchange 具有匹配的 `.owner/<UUID>`。即使原始工作区存在更早的同名 pending archive marker，Quality status 和 assignment lookup 仍可读取该 Exchange；实施 worktree 的正式放弃成功后，本地资料仍移到该次归档目录。无 owner 的 Exchange 仍拒绝依据不确定历史自动认领；正式归档自身的 pending guard 不变。"
          - name: 空回执标记与嵌套本地资料
            body: 无 owner 的旧 Exchange 含可识别的 `.after-delivered-2000-01-01/` 或 `.after-abandoned-2000-01-01/` marker。目录为空时，且原始与实施根的归档历史明确，可为 legacy Change 建立 UUID 和 owner；marker 内有 `old-evidence.md` 或其他条目时拒绝认领，identity 和 owner 不写入，文件原样保留。
          - name: 竞争与空号
            body: 新 Change 并发创建一次 Review 和一次 OPT 委派，得到 1 和 2，互不覆盖。3 号目录创建后中断，下一次分配 4。另一个 Change 从 1 开始。
          - name: 只剩正式意见
            body: 4、5 未交付且目录丢失，Quality 只有 1 至 3，下一次可用 4。若 Quality 还保留 5，下一次从 6 开始。原有评价仍可读。
          - name: 容量边界
            body: 交付后总量恰为 2 GB、本次恰为 50 MB 时无提醒。总量多 1 字节、本次不变时只报总量。放弃后本次多 1 字节而总量仍低于 2 GB 时只报本次。两项各多 1 字节时分别报告两项，正式归档的大小及指向外部目录的链接不计入。所有资料仍在。
          - name: 归档位置已占用
            body: "`demo` 放弃成功，但本地同日期目标已存在。CLI 报告放弃成功与移动警告，源和目标均原样保留。再次查询该次归档不移动文件，随后同名新 Change 不继承旧意见或文件。"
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

          **实现义务。** 目标 Semantic Model 决定实现必须兑现的全部规范性语义。逐项辨明适用承诺的条件及条件下必须成立的事实，区分要求不同结果的情况。保证跨步骤或组件时整体判断；各环节独立成立不能证明组合结果。设计决定帮助理解意图和方案，背景、否决方案及风险说明本身不构成产品承诺。

          **验证投入。** 遵循适用的项目验证要求，按保证性质为每项改进的关键路径取证。工作流从实际入口核实代表性使用直至要求的结果。对有现实依据且后果严重的风险及重要既有行为的回归，即使不常见也深入调查；其他保证按风险取证。默认在关键路径已有可信证据、重大风险得到合理检查后可结束主动搜索。项目可以通过适用的 context、相应作用点的 Hook 或它们引用的指导要求更广或更严格的检查，包括逐项核查。检查深度不增减模型承诺；已证实的违约仍须报告并解决。

          **有疑问的承诺。** 歧义影响实现或判断时，说明合理读法及其后果，依赖未决解释的判断留待解决后作出。承诺明确但看似不可行或代价与预期结果明显不相称时，说明问题并建议修订，在目标修订前仍依据现行承诺评估已有实现及证据。受托者分开报告符合性与修订建议，交主 Agent 处置。主 Agent 推动裁决，暂停依赖未决事项的实施和追加验证，继续不受影响的工作。不能以暂停或建议替代证据。

          **交付与读取。** 共同标准只在 `.xirang/references/implementation/coding.md` 的 Guarantee check 维护。以同一共享触发使 Apply 在实施、修正与委派前自查需要时、Reviewer 核实委派后审查前、Optimizer 优化前取得它；直接从审查恢复也可读取。当前完整指导可复用。指导按原则表述，不以领域示例限定范围。
        acceptanceCases: []
      - name: 可信证据与持久测试取舍
        body: |-
          证据与测试质量指导（Evidence and Test Quality Guidance，交付于 `.xirang/references/testing/test-quality.md`）SHALL 是可信证据定义与持久测试取舍的唯一出处；保证检查、Apply、Reviewer 与 Optimizer 引用它，不各自重复描述。它规定：

          - 每项“某情况成立”的判断 MUST 有可信证据：实际观察到该情况的可观察结果，且该情况坏掉时证据会显示出来。没有证据的情况不得称为已验证或已经违约。涉及关键路径或重大风险的必要缺口须补齐；默认对普通、非关键且不涉及重大风险的情况说明未验证，不单凭缺证阻塞。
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

          默认对影响关键路径、风险重大或效果仍明显不确定的修正独立复审；对影响关键路径、改变多个入口或持久数据依赖的机制、风险重大或行为保持仍明显不确定的保留优化独立复审。影响明确、风险低且已有充分验证时可依靠该验证。项目可以分别要求全部修正或全部保留优化独立复审，也可约定轮次提醒。默认不设轮数上限或提醒阈值。决定需要复审后，由委派指导提供调用方式，复审评价由 Reviewer 交付。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 质量协作指导 SHALL 使各角色按同一目标模型判别实际结果与证据缺口，分别依适用策略判断复审。
        acceptanceCases:
          - name: 默认配置须连续可用
            body: 新项目生成默认配置，配置检查也能对另一份配置单独通过。须用实际生成的配置作为检查输入并观察通过，才能证明连续操作成立。
          - name: 首次故障暴露共享机制
            body: Formal、Candidate 与 Change 页面共六个导出入口依赖“使用当前所选模型”。发现 Candidate 的 PNG 取错模型后，沿同一选择机制检查其他受影响入口及组合结果，按风险验证；只修点名入口不足以证明共享问题解决。
          - name: 普通缺证与实际偏差
            body: 关键路径、重要回归和重大风险均已核实。普通非关键的提示文案边界没有验证依据，默认说明未验证，可结束主动检查；已经观察到违反 Contract 的返回内容时必须处理，即使改动很小。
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
            body: "`update` 承诺刷新全部 24 种已配置工具的受管工作面。承诺覆盖 24 种工具；默认按关键路径、共同机制和实际风险选择证据，项目明确要求逐项核查时检查全部 24 种。"
          - name: 两种复审各自独立
            body: 项目仅要求所有普通修正独立复审。已通过实际 CLI 验证的低风险诊断字段修正仍送复审；只删除未使用局部变量且已充分验证的优化按默认策略可不复审。若只要求所有优化复审，同一组合中前者按默认策略可不复审，后者须复审。
          - name: 写入结果不证明授权顺序
            body: 模型要求只能在用户授权后写入文件。即使最终写入的文件完全正确，也须有能分辨授权和写入先后关系的证据；已知先写入再授权时判为违约，仅知文件内容正确时不能判定授权顺序。
          - name: 全部合法文件名
            body: 模型要求正确处理所有合法文件名。Reviewer 按关键路径和实际风险取证，默认不必枚举全部合法文件名。发现某个合法名称处理错误时，即使未列入代表样本也须报告。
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

          common SHALL 由公共基础与主 Agent 部分组成：公共基础提供 Philosophy、统一语义依据、identity 基本约束、关键路径定义、加载复用、大输出处理、配置使用核心、context 查询及外部系统按需入口；主 Agent 部分提供阶段选择、当前阶段的行动与反馈边界、用户权限与回合推进（决策分级、授权原则、阶段计划确认、已有工作的复用、修订或重做、委派接续、推进与停止）、写制品前的配置规则入口及配置修改入口。主 Agent 读取完整 common；Reviewer、Optimizer 制品在生成时内联公共基础，不加载 common。用户可从 common 选择阶段，也可直接进入阶段并补齐 common；保留已选阶段，不循环加载。阶段 skills 承担各自入口和推进，内部角色制品承担完整角色定义，references 承担完整专项指导。

          内置 references SHALL 唯一交付于项目根 `.xirang/references/<组>/<名>.md`，各工具目录不复制内容。配置 Agent 工具的工作面使 Apply 与适用的 Reviewer 制品按工作条件指向同一项目根的诊断和代码退役 reference；设计、实现或验证依赖外部系统的行为时，各阶段与内联公共基础的 Reviewer、Optimizer 经公共基础的按需入口取得同一项目根的外部系统 reference。受管交付不表示在阶段或角色入口预读。语义写作、默认分解方法、方法编写、证据与测试质量、编码共享规则、外部系统、制品写作配置规则、配置修改、实验路由、Design Record 和 Quality 指导各有唯一来源。动态数据分别通过 config project、status --change、quality status 查询；工作面按决策点通过 `config project --read` 取得普通修正复审与优化后复审指导；同一字段的默认文件虽由公共清单交付，不在 common 预读。静态复用不取消模型、Record、配置、Git 或 Quality 的适用状态检查。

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
            - 公共基础片段内有一个未登记为片段名的二级标题 `## reuse`，其后还有大输出、context 查询与外部系统入口规则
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
        body: Agents SHALL 依据用户决策、Semantic Model、Change 与项目证据推进 Realization。按授权构建或重建模型，从意图或已有实现形成或调和 Change，依据 Expected Semantic Model 落实项目，按适用路径组织独立评价，在用户授权下交付或放弃。需用户决定的事项保留给用户，未经授权不执行相应状态转换。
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
      definition: Apply 是在授权范围内把 Change 落实为项目状态的活动。它以 Expected Semantic Model 为目标，结合计划和项目证据实施、验证、处理修正并组织质量确认。独立判断由受托 Reviewer 提供，应用差量到正式模型与封存 Change 属于收束阶段。
    sections:
      - name: 以 Expected Semantic Model 为目标
        body: |-
          Apply SHALL 以 Expected Semantic Model 为项目目标状态。

          - **开始 Change Implementation**
            - 当前模型与 Delta 可推导 Expected Model
            - Apply 依据该目标判断实现工作

          Apply SHALL 从首次实现和首次修正起，按目标模型的全部适用规范性语义确定预期。对照当前实现与可用证据，追踪承诺如何兑现或失守，区分条件及其结果，识别受影响的依赖和须保持的既有行为。修改后复核这些判断、原有故障与组合结果。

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
          当 `tasks.md` 存在时，Apply SHALL 按其中适用的目标、验证方向和待办修正推进，遵守用户明确要求的先后次序；对未指定顺序的目标 SHALL 根据当前代码与测试现状安排实施顺序、文件、测试动作、层级、命令和具体操作。Apply SHALL 不以这些现场判断修改已确认的目标语义或业务时序。

          Apply SHALL 按实际工作维护目标和需要跟踪的修正，可细化一层。完成以实现和适用的可信证据为准，修正未附 Contract 或 Verify 时也须核实适用承诺与证据。子项处置完毕不证明父项完成。用户明确跳过时保留任务、原有依据、已完成工作及跳过原因。若跳过会使目标承诺落空，由 Propose 修订 Change，使目标与实现一致。仅跳过某项验证时，按其余证据判断相应保证是否成立。

          - **Change 具有目标任务**
            - Apply 开始执行
            - 先读取目标 Contract 与 Plan，再确定实际实施与验证方法

          - **用户指定目标顺序**
            - 任务排列及 Plan 明确目标 A 须先于 B
            - Apply SHALL 在 A 完成后推进 B
        acceptanceCases: []
      - name: 处理 Required Corrections
        body: |-
          Apply SHALL 在修正或委派下一轮前综合调查整轮发现，核实实际证据、原因、影响、可选做法和代价。第一次发现问题就沿产生它的机制检查其他入口、目标和已有行为，按共用的保证检查标准确定深度，一并处理已证实的同类问题。对照当前实现核实提前审查的发现，区分 Reviewer 报告、自行证实的结果与未决事项。

          实现缺陷在授权内直接修正，补齐关键路径及重大风险的证据。默认对非关键且不涉及重大风险的普通情况，仅缺证据时标明未验证，不单凭缺证阻塞审查。已证实的实现与 Contract 偏差无论大小均须解决，依据当前用户意图决定改代码还是由 Propose 修订目标。沿用或改变历史承诺涉及实质取舍时，查清原约束的目的和当前影响，将确需裁决的问题集中交给用户。等候答复时继续无关且可独立确定的修正。证据不支持的评价保留原件并说明处置理由；纯实现质量机会交 OPT 评估。

          简单修正直接实施。需持续跟踪、跨步骤或可能跨会话的修正才写入 Required Corrections，同因发现可合并；无目标清单的 `implementation-first` Change 可只跟踪这些修正。验证修正与实际影响后提交，按整轮累计影响、风险和证据决定复审。再次失守时先查明上次为何无效或漏检，再决定修正、撤销或调整方案。
        acceptanceCases: []
      - name: 产出可独立评估的项目状态
        body: Apply SHALL 交付已提交、可独立评估的项目状态及可复现证据。每个正常实施的 Change 至少取得一次独立整体 Review，只有用户明确要求时可跳过。单人评价或分组后独立综合均须覆盖改进目标和集成结果。并行各组按一轮处置，修正及必要复审后再独立评价当前提交的整体效果。适用的目标和修正均已完成或按用户决定跳过、已请求的 Review 均已收回且发现已解决、必要验证通过且证据仍适用时，由主 Agent 判断实施完成。完成后、总结前主动读取并遵循 `apply.after`，按实际结果与用户授权交接。
        acceptanceCases: []
      - name: 提供可复现证据
        body: Apply SHALL 为当前项目状态提供可复现证据。Reviewer 无法从仓库取得或复现的证据存放在本 Change 的 Exchange，委派时在 Review Context 中登记文件路径、取得时的提交和简短说明。真实环境证据另需保留所用命令、环境与输出文件位置，原始资料留在 Git 之外。暂时不能取得的证据作为缺口说明，区分缺证与已证实的偏差。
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
          每次委派 Review 前，Apply SHALL 对本次受审工作按共享 Guarantee check 自查，先修正已证实的问题。按保证性质核实关键路径与现实风险，只复用对当前实现、条件和结果仍有效的证据。自查覆盖受审工作涉及的模型承诺，不限于任务列举的内容。

          主 Agent 在已提交的状态上运行覆盖受审工作和可能影响的测试并确认通过，无法界定影响时运行全套。在实际受审检出通过 CLI 创建委派，核对每份交付与受托范围后分别导入。已完成并提交的目标能独立验证、建立或影响关键路径，且后续工作能从提前发现问题中获益时，可在独立检出提前局部审查，继续实施其余工作。整体 Review 在适用目标与修正已完成、获准跳过或仅因暂不可得的证据而待办时发起。提前审查不替代整体判断。
        acceptanceCases: []
      - name: 关键路径证据先行
        body: |-
          Apply SHALL 从目标模型识别本次工作涉及的保证，结合 Contract 和 Acceptance Cases 核对适用条件及结果，包括未在任务中点名的保证。以设计中明确的关键路径为准，未点名时根据每项改进赖以成立的结果识别。遵循适用项目验证要求，按保证性质先核实关键路径；对工作流从实际入口检查代表性使用直至要求的结果。即使概率低，对有现实依据且后果严重的风险、重要既有行为的回归深入检查，其他保证按风险取证。

          关键路径依赖外部系统时需要真实环境证据。真实副作用须先获授权，只有必须由用户本人参与的步骤才请其配合，所需操作一次提出。若暂时无法取得必要证据，完成其他能够独立完成的验证，在委派中指出缺口，继续有价值的审查和修正。补证前保持相应工作待办，不能以夹具或其他结果替代。
        acceptanceCases: []
      - name: 实施中的设计反馈与恢复
        body: |-
          Apply SHALL 在首次进入或恢复实施前核对整个 Change 的语义就绪状态。未解决的目标决策、实际模型冲突和缺失的必要制品阻塞进入实施。只开始已授权且整个 Change 就绪的工作。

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
          - name: 关键路径识别与暂时缺证
            body: 设计没有点名关键路径。自动登录是本次改进的主要结果，夹具全部通过，真实站点暂不可用。Apply 仍识别该关键路径，完成可独立进行的检查，告知已知缺口后可以先审，真实证据取得前不勾选该目标或宣布完成。
          - name: 进行中的依赖与重新进场
            body: 实施中发现一项明确承诺的代价与目标明显不相称。主 Agent 说明已有证据反映的偏差或缺口，优先推动修订，暂停依赖裁决的实现与追加验证，继续独立工作；若在裁决未决时正式恢复 Apply，整个 Change 未就绪，不能仅按已就绪的部分开工。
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
          **从实施进入审查。** 主 Agent SHALL 围绕实际改进检查关键路径与风险。实施中可提前审查已提交且能独立验证、建立或影响关键路径的已完成目标，条件是剩余工作能从提前发现问题中获益，尤其是会复用相关机制的工作。提前审查不要求先合入。所有适用目标与修正都已完成、经用户明确跳过或仅等待暂时无法取得的证据时，进入独立整体 Review。即使改动小也只有用户明确要求时才可跳过。

          **委派与收齐。** 每次委派 Review 前，按共享 Guarantee check 自查本次受审工作，修正已证实的问题。以已提交的状态运行覆盖该工作和可能影响的测试并确认通过，无法界定时运行全套。将仓库中无法取得或复现的证据存入本次 Exchange，在 Review Context 中登记路径、提交、简述及另列的已知缺口。通过 CLI 从受审检出建立委派，提供原始项目根、Change 名与编号，并按需提供 Reviewer 所需的补充背景。Windows、macOS 和 Linux 均由 CLI 按平台路径定位原始工作区与实际检出。

          提前审查在独立、干净、固定于受审提交的 detached 检出进行，实施可继续；导入相应意见且不再使用后移除该检出。其他审查保持实施检出和受审提交至意见导入完成，其间允许本 Change 的 Quality 更新。每份交付到达时核对委派与实际范围，在实施检出原样导入。默认一位 Reviewer 负责目标与整体。按业务边界分组时，并行各组构成一轮。部分意见到达后可先调查，待该轮意见收齐并导入后再修改受审工作。

          **整轮调查。** 主 Agent SHALL 阅读摘要，按需取得原始交付；对影响决定的实质性发现直接查阅足够的原文及依据。修正或委派下一轮前，结合受审与当前提交、用户意图、目标和证据，综合核实该轮发现、原因、影响、可选方案和修正代价。提前意见对照当前工作核实。首次发现时追到产生问题的机制，按保证检查的深度核查它影响的其他入口、目标与已有行为。区分所报告的情况、自行证实的情况和待决问题。每项实质发现均应能说明处置及其依据。

          | 核实结果 | 处置 |
          | --- | --- |
          | 已证实的实现缺陷 | 无需等待裁决时，在授权内消除原因，同机制的已证实问题一起处理。归因不同于评价时，用证据解释原故障。 |
          | 实现与 Contract 不一致 | 依据当前意图查明哪一方有误，即使偏差很小也使两者一致。已确认意图足以确定的修订经 Propose 落实并说明。 |
          | 关键路径或重大风险缺证 | 主动补证，暂不可得时继续其他工作，缺口保持可见。默认对其他普通情况仅标明未验证，不单凭缺证阻塞。 |
          | 歧义影响判断 | 说明各合理解释对实施或评价的影响，先解决选择，再作依赖该解释的判断。 |
          | 承诺明确但似不可行或明显不相称 | 按当前目标核实已有证据和偏差，另提修订建议，优先推动裁决。 |
          | 证据不支持评价 | 保留原评价并用实际证据说明不采纳的理由。 |
          | 纯实现质量机会 | 交由 OPT 评估。 |

          **裁决与修正。** 对必须在原承诺和当前方向之间选择的事项，查明原约束的目的、是否仍适用和各选项的后果。涉及目标以外的既有行为时说明触发条件和范围区别。合并依赖同一决策的发现，集中说明需要用户判断的问题、关键路径影响和推荐理由。关键路径状态只在用户尚未知晓、状态改变或用户询问时说明。选项清楚时直接请用户裁决，需要探索时转 Explore。等待裁决期间暂停依赖裁决的实施及追加验证，继续可独立确定的工作。同轮已获裁决交 Propose 记录并按需修订，复用已有决定，返回后按当前目标重评影响。简单修正直接处理；需持续跟踪、跨步骤或可能跨会话时才维护 Required Corrections。核实修正结果及受影响行为后提交。

          **复审与收敛。** 处置完整轮后，按项目 `reassessment` 指导判断累计修正。默认影响关键路径、存在重大风险或明显不确定性时独立复审；影响明确、低风险且证据充分时可依靠已有验证。确认原发现的修正优先续用原 Reviewer，反复未解决、怀疑盲区或重大风险需要第二个判断时可以换人。复审针对具体改动和实际影响，只有原结论大范围失效才相应扩大。补证、修改措辞或更换 Reviewer 本身不决定范围。项目可要求所有修正均复审，或在复审指导中约定轮次提醒。依据每轮实际进展、问题、风险和继续投入的价值判断收敛，默认不设轮次上限或提醒。

          **分组后的整体评价。** 处理分组发现时，先完成能独立确定的修正、验证和提交。按修正复审指导判断哪些分组结论仍适用、哪些修正需要针对性复审、哪些组需要重新评价。完成必要复审后，主 Agent 针对当前提交另建整体委派，引用相关分组及复审意见。默认续用一位组内 Reviewer，必要时另请一位。核实各项目标和集成结果均得到独立评价。

          **优化与完成。** 处理整体 Review 后可委派 OPT，首次覆盖整个 Change，后续可缩小。主 Agent 导入实际交付，按结果和预期价值决定是否继续。确未执行时记录简短原因。结束时单独按 `optReassessment` 判断累计保留改动。适用任务均已完成或经用户明确跳过、已有独立整体评价或用户明确要求跳过、所请求的 Review 都已返回且发现得到解决、必要证据充分并仍适用时，主 Agent 才可认定实施完成。随后在总结前读取并遵循 `apply.after`。

          **恢复。** 核实实施基线，结合任务、Git、Quality、Exchange 和当前目标确认工作进度。按需读取已导入的原始意见及其提交，核对用户裁决和修订结果。检查已交付而未导入的资料，核实适用性并续办未竟工作。既往进展和证据仍有效时复用；用户明确要求从头验证则保留历史，在当前提交上重新整体审查。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          主 Agent SHALL 按以下条件处理不完整或失效的依据：

          - 无关的未提交改动影响委派时，暂停该委派，请用户决定如何处理。委派无效、受审检出或提交不符时，先核实正确位置和提交，按仍需的范围重新委派。文件送达但导入失败时保留原件，修复后按同一委派重试；不能恢复的缺失意见重新取得。已有正式评价不因 Exchange 丢失而失效。旧格式或损坏记录保留原件，向用户说明诊断。
          - 缺失结果不算已审查。等待超时不代表失败。已开始整体 Review 时仍可收到提前审查意见，逐条导入并核实其对当前实现的影响，不能凭到达先后、Git 祖先关系或其他评价认定问题已经解决。
          - 同一保证修正后再次失守时，再次修改前对照目标与前次证据，查明复发原因，重评共同机制和方案的适用性。修复或撤销引入回归的改动，复核原故障和涉及同一机制的其他相关情况。投入明显不相称时说明取舍和建议，交用户决定修订目标、换方案或继续投入。
          - 仅跳过验证步骤不取消目标。跳过会使目标未被实现时须经 Propose 修订；跳过的历史引用不能证明已兑现承诺。省略任务文件或仅跟踪修正的 `implementation-first` Change，仍须核实实际改进与修正。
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
            body: G1、G2 建立可独立验证的关键路径，G3、G4 会复用该机制。主 Agent 委派 Reviewer 在独立检出审查 C1，同时继续实施。C2 的整体评价已导入，早审才指出 C1 的缺陷。主 Agent 仍导入 C1 的评价，核实该问题在 C2 是否成立。若仍成立则修正、验证并判断复审；不能仅凭已取得整体意见完成。
          - name: 整体审查期间收到早审缺陷
            body: 提交 C2 正在实施检出接受整体 Review，独立检出的 C1 意见此时返回。主 Agent 可导入 C1 的意见并核实影响，保持 C2 受审状态，待整体评价导入后再落实仍需的修正。若 C1 与另一分支合入 C2，两边各自拿到的局部意见仍不能证明 C2 的集成结果。
          - name: 非关键目标与最后一项工作
            body: 设计把自动登录定为关键路径。仅涉及文件名去重的独立目标虽有风险，但不影响关键路径，不单独触发提前审查。最后一个目标已经完成且没有剩余实施可从早审受益时，直接进入整体审查。
          - name: 首次发现就核对同一机制
            body: 一条意见只报告错误消息带出原始正文。主 Agent 沿同一诊断机制检查 Contract 标识、Record 补丁及别名键对应的入口，核对文本、JSON、修复信息和失败后原件。已经证实的同因问题一起修正，并核对直接书写的同名键仍可用于定位。不能假定未经核实的入口也有问题。
          - name: 同一承诺再次失守
            body: 第 14 轮发现恢复中的 Build 会经过快照路径上的符号链接，之前修正仅处理了被点名的路径。主 Agent 核对覆盖、复制、校验、提升共用的处理方式与祖先目录对结果的影响，查明漏检原因并整体解决已证实的问题。轮数本身既不触发用户裁决，也不能代替必要复核。
          - name: 可独立修正与待裁决事项并存
            body: 同轮两条发现依赖同一项历史约束是否继续适用，另一条是独立的明确实现缺陷。主 Agent 核实整轮后将前两条合并，说明取舍和关键路径影响；等待用户时修正第三条。决定落实后针对整轮累计修正判断复审。
          - name: 关键路径以外的现有行为
            body: 用户已获知关键路径状态且没有变化。Reviewer 发现配置文件为项目内符号链接时 setup 失败，该行为不属于本次承诺。若确需用户决定是否扩大范围，主 Agent 说明触发条件、既有行为与本次目标的区别及取舍，不重复已知的关键路径状态。
          - name: 误判和微小偏差
            body: Reviewer 称输入为空时未报错，实际受审入口已明确拒绝该输入。保留评价并说明反证。另一个入口证实违反 Contract，影响虽小仍需解决，不能因成本较高而自行接受。
          - name: 恢复后核对裁决
            body: 已导入意见中的一个范围问题尚未提交用户就中断。恢复时摘要没有原文，主 Agent 从历史取得该问题，核对目标和现有依据，确有取舍才请求用户决定。若已有裁决且修订已正确落实，则不重新询问。
          - name: 措辞修订与实际行为变化
            body: 意见针对 A，Propose 在 B 澄清措辞。先前判断仍适用、影响明确且已有充分证据时可继续，不另建评价。若 B 改变关键路径验收结果，则按新承诺修正或补证，默认独立复审受影响的工作；原意见仍属于 A。
          - name: 多轮修正与更换人选
            body: 第一次修改只修正诊断字段名且已从实际入口核实，默认可不再委派。后续修改 Record 原子写入，默认需复审；原 Reviewer 已多次漏掉相同机制时可换人，复审仍针对该改动和实际影响。项目若明确要求每次修正复审，则字段名修正也要委派。
          - name: 只读交付与累计影响
            body: Optimizer 实施并提交了多个入口依赖的 Delta 解析改进，随后一次只读检查没有保留新改动。两次交付都导入，仅后一次无改动。OPT 结束时按优化后策略判断累计改动，默认仍须独立复审共享解析机制。
          - name: 没有任务文件时的证据缺口
            body: 标记为 `implementation-first` 的 Change 没有任务文件。用户选择先审查，整体评价已导入，但自动登录仍缺真实环境证据。即使两组待办数均为零，Apply 仍需补证、核对结果并按实际影响决定复审，不能执行完成 Hook。
          - name: 恢复后的完成判定
            body: 目标全部勾选，R1 的修正已提交，但关键路径验证依赖的外部环境尚不可用，整体意见已指出缺口。保持 R1 待办，继续补证。取得证据并核实适用范围后，根据风险决定是否复审，处理完所需工作再执行完成 Hook。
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
      - name: 交付状态与证据
        body: |-
          主 Agent SHALL 负责实际提交、适用验证和独立评价的交接。负责取得能判别各关键路径保证的证据，工作流须从实际入口核实代表性结果，必须由用户参与的步骤一次提出。对 Reviewer 不能自行取得或复现的证据登记 Exchange 引用，暂不可得时明确缺口。主 Agent 选择提前局部审查时机，组织默认必需的整体 Review，只有用户明确要求才跳过。逐次建立委派、核对范围并导入原始交付。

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
          主 Agent SHALL 在全部适用目标与 Required Corrections 完成或经用户明确跳过、已取得独立整体 Review 或用户明确要求跳过、已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时判断实施完成。随后在总结前主动读取并遵循 `xirang hooks --read apply.after`。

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
          `xirang-apply-change` SHALL 先确定并告知实际 Change，通过 `xirang status --change "<name>"` 取得制品路径和进度。`blocked` 或缺少必要制品时，指出形成制品或清单的具体缺口并交 Propose。加载共享模型上下文，读取适用的 Plan 文件，再从 `xirang expected` 索引选择需要的目标语义。核对全 Change 与已确认设计，不能把 `ready` 直接当作语义就绪。任务进度只描述任务本身，Dashboard 以 “Tasks Done” 标示任务全部完成的分类。

          恢复时以实施基线、适用的任务文件、Git、Quality 与本次 Exchange 判断已完成的工作。缺少判断所需的评价细节时读取正式历史，对照已确认决定及其实际落实情况。从第一个尚未完成的适用步骤继续。接续中断且未交付的 OPT 时，向原执行者或接手者明示恢复原委派，交代进展与下一步；已有交付文件时先核实并处理原件。用户明确要求从头验证时保留已有历史，针对当前已提交状态重新取得独立整体评价。
        acceptanceCases: []
      - name: 实施与证据
        body: Apply SHALL 在首次编辑或修正前读取 `.xirang/references/apply/implementation.md`，处理任务文件时读取 `.xirang/references/artifacts/tasks.md`，按实际需要加载适用的诊断、退役或实验指导。修改前，以目标模型的适用承诺对照当前实现与可用证据，追踪实现如何满足或违反承诺，识别受影响的依赖、需保持的既有行为和能揭示失守的证据。修改后重复改前检查，验证受影响的承诺，确认原有故障已解决，按共用 Guarantee check 的深度复核依赖与既有行为。仅复用对当前实现、适用条件及结果仍有效的证据，区分已发现的问题与已验证的修复。配置、schema、模板和指令的证据来自运行时或生成面消费者。
        acceptanceCases: []
      - name: 审查与优化的进入时机
        body: |-
          Apply SHALL 在相应决策点提供指导。实施中可为能独立验证、已提交且建立或影响关键路径的已完成目标提前审查，前提是剩余工作能从提前发现问题中获益。其余实施可继续。适用目标和修正均已完成、经用户跳过或仅等待暂不可得的证据时，请求整体 Review 并记录缺口；用户明确要求跳过时尊重该决定。单个目标完成不自动推进整个 Change。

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
  element:arch-impact:
    declaration:
      identity: arch-impact
      kind: capability-specification
      parent: deterministic-operations
      title: Arch Impact
      definition: Arch Impact 定义 `xirang arch impact` 的影响 identity 发现行为：它接受一个或多个稳定 focus Element identities，返回 depth-bounded Relationship subgraph、canonical shortest paths 及独立 refinement context，并且只以稳定 identities 和结构记录表达相关范围；它不返回 Element Definition、Element Contract、Section、Acceptance Case 或实现证据，也不维护增量调用状态。
    sections:
      - name: Scope and Non-goals
        body: "`arch impact` SHALL 无状态地在 Formal 模型上发现有界关系影响与独立精化上下文，不写报告、缓存或项目文件，不读取 Change、Delta、实现或 Git，不提供 `--change`、`--code` 或代替 Agent 判断。"
        acceptanceCases: []
      - name: Business Logic
        body: |-
          `xirang arch impact <elementIds...>` SHALL 接受一个或多个稳定 identity 作为 focus Elements，去重后分析 Formal Semantic Model。Canonical user-facing term SHALL 为 `focus Elements`，JSON field `focusElements` SHALL 为稳定 identity array；命令 MUST NOT 使用 `seed` 或 `seeds` 表达该输入。

          命令 SHALL 从全部 focus Elements 对 incoming 与 outgoing Relationships 双向展开，默认 depth SHALL 为 `2`，并 SHALL 使用 Metamodel 当前声明的全部 Relationship kinds。分析 SHALL 遍历 depth 范围内所有相关 Relationship；默认投影 SHALL 返回 focus identities、related Element identities、独立 refinement context 与必要关系摘要，不返回 directed Relationship records。仅当调用方显式使用 `--paths` 时，输出 SHALL 包含完整 depth-bounded canonical Relationship subgraph 与 shortest paths。邻接不自动表示必须修改或必须验证。

          命令 SHALL 始终返回每个 focus Element 到唯一 Project Root 的完整 ancestor chain，并 SHALL 按 `--depth` 返回 focus descendants。每个 `refinementContext` record SHALL 使用 `focusElementId`、`elementId`、`direction` 与 `depth` 表达 containment context；MUST NOT 嵌套完整 Element。Containment SHALL NOT 消耗 Relationship hop，也 MUST NOT 出现在 `relationPaths`。

          指定 `--paths` 时 SHALL 为每个 focus Element 到每个 related Element 返回一条 canonical shortest path。Path SHALL 使用 `focusElementId` 与 `relatedElementId`，每个 step SHALL 包含 canonical `source`、`kind`、`target` 与相对 `traversal` direction。多个等长 shortest paths SHALL 按各 step 的 `source`、`kind`、`target` 字典序选择一条，并保留范围内全部关系的原方向。

          默认与 JSON 从相同结果投影，集合按稳定身份确定性排序。JSON 的 `data` 提供 identity-only 的 `focusElements` 与 `elements`、关系摘要、`refinementContext` 与范围统计；`relations` 和 `relationPaths` 只在显式请求时提供，执行诊断进入顶层 `diagnostics`。任何投影均不含完整 Element、Definition、Contract、Section、Acceptance Case、contracts、contractCount 或 contractBytes。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 任一 focus 未知时 SHALL 指明该项并非零退出，不猜测 FQN 或自然语言，提示先用 `arch search`。深度 0 不展开关系，遇环须在深度内终止并去重。无相关关系时成功，保留 focus 和精化上下文并给出空关系摘要。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、操作与可观察结果验收。
        acceptanceCases:
          - name: 多个 focus Elements 合并分析
            body: |-
              - 用户传入多个存在的稳定 identity
              - 命令 SHALL 在一个结果中分析全部 focus Elements
              - `focusElements` SHALL 对重复 identity 去重并稳定排序
          - name: unknown focus Element 失败
            body: |-
              - 任一输入 identity 不存在于 Formal Semantic Model
              - 命令 SHALL 非零退出
              - SHALL 明确报告不存在的稳定 identity
          - name: 不接受 FQN 或 free-form concept
            body: |-
              - 输入不是已存在的稳定 identity
              - 命令 SHALL NOT 将其作为 FQN 或自然语言 query 猜测解析
              - SHALL 指示调用方先使用 `xirang arch search`
          - name: 默认不返回 directed Relationship records
            body: |-
              - 用户未指定 `--paths`
              - 输出 SHALL 提供稳定排序的 related identities 与关系摘要
              - 输出 SHALL NOT 包含 `relations` 或 `relationPaths`
              - 始终保留 focus identities 和独立 refinement context，不含完整路径。
          - name: 显式展开完整子图
            body: |-
              - 用户指定 `--paths`
              - 返回 depth-bounded Relationship records 与 canonical shortest paths
              - 每条 Relationship SHALL 保持 Formal Model 中的 source-to-target 方向
              - 不在所选最短路径上的范围内关系仍保留在完整子图中。
          - name: depth traversal 保留完整分析
            body: |-
              - 用户省略 `--depth`
              - 内部分析 SHALL 使用两跳 Relationship traversal
              - `--depth 0` SHALL 不展开 related Elements
              - 新 Relationship kind SHALL 无需硬编码更新即可参与分析
          - name: related Elements 只返回 identity
            body: |-
              - Relationship traversal 发现相关 Element
              - `elements` SHALL 包含其稳定 identity
              - SHALL NOT 包含其 title、kind、parent、children、definition、contract policy 或 Contract
          - name: 等长路径选择稳定
            body: |-
              - focus Element 到 related Element 存在多个等长 shortest paths
              - `relationPaths` 只包含字典序最小的 canonical path
              - repeated execution 返回同一路径
          - name: cycles 不导致无限遍历
            body: |-
              - Relationship graph 包含 cycle
              - 命令在 requested depth 内终止并返回去重、稳定排序的结果
          - name: ancestor chain 完整返回
            body: |-
              - focus Element 位于多层 refinement hierarchy
              - `refinementContext` SHALL 以 Element identities 包含从其 parent 到 Project Root 的完整 chain
          - name: nesting 不成为 Relationship impact
            body: |-
              - 一个 Element 仅因 containment 与 focus Element 相邻
              - 它 MAY 出现在 `refinementContext`
              - SHALL NOT 仅因此出现在 `relationPaths`
          - name: descendants 按 depth 展开
            body: |-
              - focus Element 具有多层 children 且用户指定 `--depth 1`
              - `refinementContext` SHALL 包含 direct child identities
              - SHALL NOT 包含更深 descendants
          - name: refinement 不携带完整语义
            body: |-
              - ancestor 或 descendant 被加入 refinement context
              - record SHALL 只包含 focus identity、context Element identity、direction 与 depth
              - SHALL NOT 包含 Definition、Contract 或嵌套 Element object
          - name: active Change 不改变结果
            body: |-
              - 项目存在 active Change 且调用方未修改 Formal Semantic Model
              - `arch impact` 结果 SHALL 与没有该 Change 时相同
              - SHALL NOT 加载 Change 目录
          - name: 命令保持只读且无状态
            body: |-
              - `arch impact` 成功或失败
              - 命令 SHALL NOT 创建 report、cache、session state 或其他项目文件
              - repeated execution SHALL NOT 依赖此前返回过的 identities
          - name: 命令不分析代码
            body: |-
              - Formal Element 与实现 symbol 名称不同
              - 命令 SHALL NOT 搜索或猜测实现文件
              - 输出 SHALL 不包含 files、symbols、imports 或 calls
          - name: 无相关 Relationships 正常返回
            body: |-
              - focus Element 在 requested depth 内没有 semantic Relationships
              - 命令 exit code 为 `0`，返回空关系摘要并继续返回 focus identity 与 refinement context identities
          - name: projection 不包含完整语义
            body: |-
              - 用户检查任一 impact projection
              - 输出不含 Definition、Section、Acceptance Case 或 nested complete Element
              - 调用方使用 `arch query` 读取所需 identities 的完整语义
  element:arch-plan-remove:
    declaration:
      identity: arch-plan-remove
      kind: capability-specification
      parent: deterministic-operations
      title: Arch Plan Remove
      definition: Arch Plan Remove 定义 `xirang arch plan-remove` 的删除影响规划行为：分析严格非级联删除一个 Element 所需显式处理的 containment、semantic relationships 与其他语义引用（Element 的 Contract 随宿主单元一并删除），并在选中 change 时按已处理/未处理分类。
    sections:
      - name: Scope and Non-goals
        body: 系统 SHALL 提供只读命令 `xirang arch plan-remove <element-id>`，分析严格非级联删除一个 element 所需显式处理的 containment、semantic relationships 与其他语义引用。Element 的 Contract 随宿主单元一并删除，不构成需要显式处理的独立 binding。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          按稳定 identity 定位主体，读取其后代、关联关系、父级上下文与其他显式引用。

          `--change <active-change>` SHALL 基于该 change materialized target 分析删除影响，并将依赖按 change 已显式处理与仍未处理进行分类。

          目标中仍存在的依赖列为 Unresolved，Formal 中已显式解决的列为 Handled。依赖保留类型和规范身份，requiredCount 等于未解决数量。默认按组呈现，JSON 在 `data` 中提供 subject、change、context、handled、unresolved、requiredCount。发现依赖本身是成功结果，警告不吞掉可用计划。Windows、macOS 与 Linux 使用 Node.js 路径 API 解析工作区和 Change，按规定输出规范项目相对路径。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 未知 identity（包括只匹配 FQN 的输入）、读取或编译错误 SHALL 非零退出，保留可核实的归属、路径、代码及原因。若不能形成计划则不给出虚构依赖；已有可计算的计划不证明模型有效。不得将移除声明解释为自动处理引用。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、操作与可观察结果验收。
        acceptanceCases:
          - name: 分析 formal element
            body: |-
              - 用户对 Formal Semantic Model 中存在的 element 运行 `xirang arch plan-remove`
              - 命令 SHALL 以稳定 identity 输出 descendants、incident relationships、parent context 与其他显式引用
              - SHALL NOT 修改模型或 change artifacts
          - name: 仅匹配派生 FQN
            body: 输入是当前 FQN 但不是任何稳定 identity。命令非零退出并要求使用稳定 identity，不选择同名派生节点。
          - name: Element 不存在
            body: |-
              - 用户传入不存在的 element identity
              - 命令 SHALL 输出明确 not-found error
              - exit code SHALL 非零
          - name: 区分 Handled 与 Unresolved
            body: |-
              - selected change 已移除一条 incident relationship，但仍保留一个 child
              - output SHALL 在 `Handled` 中列出已移除 relationship
              - SHALL 在 `Unresolved` 中列出 child
              - SHALL 输出 `Required before target can validate` 数量
          - name: Replacement hint 不自动处理引用
            body: |-
              - selected change 声明 REMOVED Element 但旧 element 的 relationship 或 descendants 未被显式 reconcile
              - 这些依赖 SHALL 保持 `Unresolved`
              - REMOVED 仅声明 identity，不替用户迁移引用
          - name: Contract-only change
            body: |-
              - selected active change 没有结构单元 delta
              - command SHALL 基于 Formal model 与 change target 的 Element 单元分析
              - SHALL NOT 要求存在结构单元 delta
          - name: Human-readable dependencies
            body: |-
              - element 有 unresolved dependencies
              - text output SHALL 分组显示 `Handled`、`Unresolved` 与 required reconciliation count
              - exit code SHALL 为 0
          - name: JSON dependencies
            body: |-
              - 用户运行带 `--change` 的 `xirang arch plan-remove`
              - JSON 的 `data` SHALL 包含 subject、change、context、handled、unresolved 与 requiredCount
              - 每个 dependency SHALL 包含 type 与 canonical identity
              - 编译诊断进入同一对象的 `diagnostics`，不在计划内重复
          - name: 警告与计划同时交付
            body: |-
              - 读取模型或编译 Change 得到警告且删除计划可用
              - 默认输出保留计划，stderr 提供警告；JSON 以 data 和 diagnostics 同时交付，退出码均为 0
              - 无问题时 stderr SHALL 为空
          - name: 跨平台 change path
            body: |-
              - command 在 Windows、macOS 或 Linux 定位 change 与 Formal source
              - SHALL 使用 Node.js path API 与 normalized project-relative paths
              - SHALL NOT 假设路径分隔符
          - name: 定位失败仍能看到来源问题
            body: 目标 identity 不存在且 Formal 有分区警告时非零退出。JSON 包含来源警告和未找到错误，不返回虚构计划。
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
        body: 无选择时 SHALL 校验 Formal 四分区的记法与语义。`--change <name>` 使用 Change 编译器在同一只读基准上联合应用四分区的声明，检查操作、身份前置条件、完整目标及严格移除。校验覆盖唯一根、非根唯一父节点、无环包含、precedes 无环、Metamodel、关系端点、适用契约及其结构。正常无诊断时退出 0，默认静默，JSON 仅交付成功。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 不接受独立 Delta 路径选项。参数、来源、记法或语义错误 SHALL 非零退出，保留适用的来源、身份、字段与位置及修正指导。无效操作不得解释为追加合并。诊断默认写 stderr，JSON 经统一对象交付。仅有警告不阻止成功。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、操作与可观察结果验收。
        acceptanceCases:
          - name: 验证语法正确的模型
            body: |-
              - 模型四分区语法正确
              - 运行 `xirang arch validate`
              - 成功且无问题时默认两条流为空，JSON 只返回 `{"success":true}`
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
  element:archive-role:
    declaration:
      identity: archive-role
      kind: element
      parent: agent
      title: Archive Role
      definition: Archive 是 Agent 按用户决定编排交付或放弃的工作身份。它核实交付前应告知的事实与授权，调用 CLI 封存，按实际回执处理新交付的提交与后续工作。它不重新判定目标语义、执行独立评价或代替 CLI 转换状态。
    sections:
      - name: 通过 CLI 编排 Closure
        body: |-
          Archive Role SHALL 明确目标 Change 和用户授权。默认交付，名称不明时询问。用户明确要求放弃时直接进入放弃流程，目标不明可交互选择或询问。已归档时只查询既有位置。交付使用 `xirang archive "<change-name>"`，放弃加 `--abandon`。需要确认时只在用户已批准相应情况后使用 `--yes`。归档期间保持相关路径独占。交付因范围外未提交改动受阻时，只单独提交可确认属于本 Change 的实现，无关工作留给其所有者；不能区分时停止。

          取消、失败或仅返回既有位置时报告结果并停止。放弃只按实际回执报告留档位置、已知进度及 Exchange 提醒，不进入交付检查、提交、合并或清理。
        acceptanceCases: []
      - name: 限定 Closure 制品处理范围
        body: |-
          新交付成功后，Archive Role SHALL 依据实际差异、归档位置与回执列出的本次移动记录（JSON 为 `data.movedRecords`） 单独提交模型同步、Change 与移动的 Record，包含被跟踪的活动路径删除。保留无关暂存和工作区改动，归属不明时停止。不保存 Record 正文基准或独立克隆比对，不查已删除或改名 Record 的历史绑定，其处置由移动、改名或删除者负责。

          提交说明遵循 `git.commitGuide`，取材于本次实际内容、提案和必要的设计。逐文件指导下归档目录与模型同步各列一项；指导不列文件时不额外生成清单，不复述整个基线以来的实现。没有可读指导时按常规简述。提交失败报告“已归档、未提交”，保留归档，不重跑归档或合并。提交成功后按回执中的 `archive.after` 和实际提交继续，报告执行结果。

          交付摘要说明 Change、schema、归档位置、实际整体 Review 状态、模型同步结果，转达 CLI 警告和 Exchange 提醒。区分取得整体评价、用户要求跳过和未取得。只报告有依据的审查与测试事实，不把提交、合并或分支删除归于 CLI。核心模板不设 Archive Commit、Agent Git Follow-up、Merge Strategy 或 Cleanup Responsibility 行；不另行安排归档准备、合并说明或事后 Git 核对。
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
      - name: 交付前的知情确认
        body: |-
          Archive Role SHALL 按需取得提交指导，通过 `xirang status --change "<name>" --no-records` 核实适用制品、两组进度与已导入的 Review；有任务文件时核对 Goals、Required Corrections 和子项的实际勾选及原因。已有仍适用的信息可复用。分组目标评价或提前审查不代表已有整体评价。无法核实质量事实时保留原件，说明诊断及无法确认的范围。

          交付前向用户列出未完成的制品、每项待办和已知原因，原因未知时说明未知；同时展示已跳过的工作及其理由，随父项跳过的子项可沿用父项理由。任务清单无效或不可读时，说明问题及无法可靠判断的范围。未取得整体评价且用户未要求跳过时，告知这一情况。说明影响交付的已知风险，若用户尚未针对这些情况批准交付，合并询问是否仍要交付。仅有已授权的跳过时不重复请批；跳过不计作完成或已审查。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下情况 SHALL 区分交付授权、实际进展和独立评价。
        acceptanceCases:
          - name: 同时存在待办和跳过
            body: 已有整体评价，G1 待办，子项“核实导出结果”因环境不可用待办；G2 因用户取消而跳过，R1 待办且原因未知。Agent 列出 G1、子项及已知原因，说明 G2 和跳过理由，列出 R1 并说明原因未知，只针对待办询问是否仍交付。用户拒绝时不归档。若所有待办已解决且无其他缺口，不因 G2 再问。
          - name: 无任务文件的两种情况
            body: 提案、设计和差量齐全，用户已明确要求跳过独立 Review 并直接交付。标记为实现先行且没有任务文件时，不以缺少 Goals 或 Review 再询问。普通 Change 同样缺任务文件时，告知缺少所需制品并取得继续交付的确认。
          - name: 仅有分组评价
            body: 两组目标意见均已导入，尚无整体评价，也未要求跳过。即使所有任务已勾选，仍告知未取得整体评价并请用户决定。用户在知情后批准直接交付，回执只证明归档成功，不能报告已经整体审查。
          - name: 已有记录无法读取
            body: 旧版活动质量记录无法解析，用户没有要求跳过整体 Review，也无其他可靠的审查依据。Agent 说明诊断和无法确认的审查情况，询问是否仍要交付。用户明确批准原样封存且其他交付条件均满足，归档保留原始记录，不将未知状态报告为已审查。
          - name: 交付后提交被拒
            body: 正式归档成功，Git 拒绝提交。报告已归档、未提交及原因，保留原归档，未进入合并清理。再查询返回已有路径时，不重新发起归档提交或重放 Hook。
  element:artifact-authoring:
    declaration:
      identity: artifact-authoring
      kind: element
      parent: propose-workflow
      title: Artifact Authoring
      definition: Artifact Authoring 定义 Propose 生成完整 change 制品的行为：按依赖顺序，依据每个制品的定义、指令与模板，写出 proposal、delta Contracts、design、tasks 与结构目标；在 proposal 中分离 behavior 与 architecture source impact，在生成结构目标前重新对齐架构影响范围；tasks.md 按 TDD 闭环划分 task 边界。
    sections: []
  element:artifact-graph:
    declaration:
      identity: artifact-graph
      kind: element
      parent: deterministic-operations
      title: Artifact Graph
      definition: Artifact Graph 定义 Change 制品推进使用的制品依赖图模型：内置 Change 制品定义的加载与校验、构建顺序计算、完成状态检测、ready/blocked 查询与完成检查。它只描述制品、产出位置与依赖，不承载 Agent 写作指导或 Apply 门槛。
    sections:
      - name: Build Order Calculation
        body: |-
          系统 SHALL 计算 artifacts 的合法拓扑构建顺序。

          - **Linear dependency chain**
            - artifacts 形成线性链（A → B → C）
            - getBuildOrder() 返回 [A, B, C]

          - **Diamond dependency**
            - artifacts 形成菱形依赖（A → B, A → C, B → D, C → D）
            - getBuildOrder() 在 B 与 C 前返回 A，D 最后

          - **Independent artifacts**
            - artifacts have no dependencies
            - getBuildOrder() returns them in a stable order
        acceptanceCases: []
      - name: State Detection
        body: |-
          系统 SHALL 通过扫描 filesystem 检测 artifact 完成状态。

          - **Simple file exists**
            - artifact 生成某文件且该文件存在
            - artifact 被标记为 completed

          - **Glob pattern with files**
            - artifact 生成 glob pattern 且目录包含匹配文件
            - artifact 被标记为 completed

          - **Completion marker exists**
            - glob artifact 声明 `completionMarker` 且该文件存在
            - artifact SHALL 标记为 completed，即使 glob 没有匹配文件

          - **Missing change directory**
            - change 目录不存在
            - 全部 artifacts 标记为未完成（空状态）

          - **Simple file missing**
            - artifact 生成 "proposal.md" 且该文件不存在
            - artifact 不标记为 completed

          - **Glob pattern empty**
            - an artifact generates `{elements,metamodel,relationships,views}/**/*` and all four delta partition directories are empty or missing
            - the artifact is not marked as completed（除非 completionMarker 存在）
        acceptanceCases: []
      - name: Ready Artifact Query
        body: |-
          系统 SHALL 识别哪些 artifacts 已可创建。

          - **Root artifacts ready initially**
            - 没有 artifacts 完成
            - getNextArtifacts() 返回无依赖的 artifacts

          - **Blocked artifacts excluded**
            - artifact 有未完成的依赖
            - getNextArtifacts() 不包含该 artifact

          - **Dependent artifact becomes ready**
            - an artifact's dependencies are all completed
            - getNextArtifacts() includes that artifact
        acceptanceCases: []
      - name: Completion Check
        body: |-
          系统 SHALL 确定 graph 中全部 artifacts 何时完成。

          - **All complete**
            - graph 中全部 artifacts 在 completed set
            - isComplete() 返回 true

          - **Partially complete**
            - some artifacts in the graph are not completed
            - isComplete() returns false
        acceptanceCases: []
      - name: Blocked Query
        body: |-
          系统 SHALL 识别哪些 artifacts 被阻塞并返回其全部未满足依赖。

          - **Artifact blocked by multiple dependencies**
            - artifact C 依赖 A 与 B 且只有 A 完成
            - getBlocked() 返回 `{ C: ['B'] }`

          - **Artifact blocked by single dependency**
            - artifact B requires artifact A and A is not complete
            - getBlocked() returns `{ B: ['A'] }`

          - **Artifact blocked by all dependencies**
            - artifact C requires A and B, and neither is complete
            - getBlocked() returns `{ C: ['A', 'B'] }`
        acceptanceCases: []
      - name: Semantic Model 制品图
        body: |-
          内置 Change 制品定义 SHALL 使用 proposal、semantic-delta、design、tasks 四个制品 ID。proposal 无前置依赖；semantic-delta 与 design 依赖 proposal；tasks 依赖 semantic-delta 与 design。

          semantic-delta SHALL 表达完整四分区 Semantic Delta，输出匹配 `{elements,metamodel,relationships,views}/**/*`，无语义差量时的完成标记为 .delta-noop。状态、ready/blocked 与缺失依赖 SHALL 使用同一制品 ID；所有分区均可独立构成差量，不把 semantic-delta 限于 Element Contracts。

          - proposal 完成后：semantic-delta 与 design 可推进；只有 design 完成时，tasks 仍等待 semantic-delta。
          - Change 只有 relationships 或 views 差量：semantic-delta 按输出存在性判为完成。
          - 四分区无输出且有 .delta-noop：semantic-delta 完成；四分区和标记都缺失：未完成。
          - status JSON 使用 semantic-delta 标识该制品，指向相同四分区输出。
        acceptanceCases: []
      - name: Change 制品定义加载
        body: |-
          系统 SHALL 仅从安装包内的 `definitions/change-artifacts.yaml` 加载 Change 制品定义；项目目录与用户数据目录 SHALL NOT 参与查找、覆盖或 shadowing。路径 SHALL 以 Node.js path API 相对安装包根构造，在 Windows、macOS、Linux 上一致，不依赖硬编码分隔符。定义 SHALL 仅包含各制品的 `id`、产出位置 `generates`、可选完成标记 `completionMarker`、依赖 `requires` 及写作指导路径 `guidance`；Agent 写作指导、模板与 Apply 门槛不在定义中。定义的字段格式由格式校验 schema 检查。

          - **合法定义被加载**
            - 定义文件包含全部必填字段
            - 系统返回含全部制品与依赖的 ArtifactGraph

          - **缺少必填字段被拒绝**
            - 某制品缺少 `generates` 或 `guidance`
            - 系统抛出指明制品与字段路径的错误

          - **依赖成环被拒绝**
            - 定义包含循环依赖
            - 系统抛出列出成环制品 ID 的错误

          - **非法依赖引用被拒绝**
            - 某制品的 `requires` 引用不存在的制品 ID
            - 系统抛出标识非法引用的错误

          - **重复制品 ID 被拒绝**
            - 定义包含多个相同 ID 的制品
            - 系统抛出标识重复 ID 的错误

          - **项目或用户目录不参与加载**
            - 项目 `.xirang/` 或用户数据目录中存在同名定义文件
            - 系统仍加载安装包内的定义
        acceptanceCases: []
  element:artifact-workflow-commands:
    declaration:
      identity: artifact-workflow-commands
      kind: capability-specification
      parent: deterministic-operations
      title: Artifact Workflow Commands
      definition: Artifact Workflow Commands 是创建和查询活动 Change 的 CLI 能力。它呈现当前形成路径所需的制品依赖、可读的进度与缺口。写作指导由工作流文件承载，委派详情与评价原文由质量查询提供。
    sections:
      - name: Scope and Non-goals
        body: 命令面 SHALL 负责创建 Change、报告制品依赖和实现推进概况；不生成写作指导或独立 next 命令。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          `new change` SHALL 校验名称与唯一性，创建活动目录、稳定 Change UUID 和对应 Exchange owner，并可按 `--description` 写 README.md；UUID 与 owner 属于框架元数据，不计作 Change 形成制品。创建不加载制品定义。`status` 只读校验唯一内置定义，适用于空壳和已有 Change。普通 Change 使用 proposal、design、semantic-delta 和 tasks，`applyRequires` 为 `["tasks"]`。只有 Change 目录内 `.xirang.yaml` 明确声明 `formation: implementation-first` 时，使用前三项，`applyRequires` 为 `["design", "semantic-delta"]`，二者仍依赖 proposal。形成标记只决定任务制品和任务布局的适用性，内置定义和 schema 来源保持统一。

          JSON 的 `data` SHALL 返回 changeName、schemaName（有效项目 schema，默认 semantic-model）、isComplete（仅适用制品是否齐全）、artifacts、applyRequires、state、goals、requiredCorrections、gaps 及适用的 Quality 概况。进度来自实际任务文件，无任务文件的 Snack 两组均计零。Apply 后续仅跟踪修正时，目标数为零，修正按实际状态统计；不把任务文件变为形成所需制品。每个适用制品给出 done、ready 或 blocked、缺失依赖、outputPath 与实际存在路径。semantic-delta 表达四分区范围及实际路径，可由任一差量或 `.delta-noop` 满足。缺口指出缺少的前提，避免嵌入正文。目标语义由 `xirang expected` 投影。

          文本给出可直接判读的 schema、适用制品及路径、依赖与 applyRequires、状态、两组进度和具体缺口，以 [ ] 标识可创建制品。交互终端支持颜色时，文本状态标识 MAY 使用 green（done）、yellow（ready）、red（blocked）。`--no-color`、NO_COLOR、JSON 或非交互调用 SHALL 不输出 ANSI 颜色。非交互调用不显示 spinner、加载进度或成功装饰。

          静态制品定义、写作指导和模板由按需加载的 skill/reference 提供。`config project` 提供当前有效配置，`status --change` 提供制品与进度，`quality status` 提供当前质量详情。CLI 不注册 instructions 命令或另一聚合上下文命令。缺少必需制品、要求目标却缺少有效目标清单或已有任务文件不合法时，Apply 根据具体缺口返回 Propose 调和输入。创建和状态命令在帮助中标明 experimental。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 非法名称、重复创建、定义损坏、无法读取或解析的形成标记 SHALL 定位报错。创建不受损坏定义影响。无标记时按普通 Change 处理，不能凭缺少任务文件推定 Snack。两命令拒绝 `--schema`。`new change` 不创建 `.xirang.yaml`；自动生成的身份元数据不影响空壳 Change 的制品状态。Change 元数据中的 schema 不参与定义选择，CLI 不提供 schema、schemas 或 templates 命令。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 以Artifact Workflow Commands 的实际输入与结果判定。
        acceptanceCases:
          - name: 依赖发现
            body: new change add-feature 创建活动目录、UUID 与对应 Exchange owner，但不创建形成制品；重名或 Add Feature 失败。空壳 proposal ready，其余缺依赖，整体 blocked。已有 proposal 和 design，无差量或标记时 tasks 缺 semantic-delta；仅有关系差量即可满足此依赖并列路径，缺 tasks 仍 blocked。
          - name: 单一定义
            body: "定义损坏时可创建带描述的目录，随后 status 报错并指出定义路径；定义正常时 Change 内 schema: bootstrap 不影响结果。"
          - name: 同一内置定义下的两条形成路径
            body: "`a` 和 `b` 都有 proposal、design 和关系差量，均无 `tasks.md`。`a` 只有 `schema: semantic-model`，缺任务制品且 blocked。`b` 含 `formation: implementation-first`，三个适用制品均 done，`isComplete` 为 true，状态 ready。删除 `b` 的唯一差量且无完成标记，缺口指向 semantic-delta，状态 blocked。"
  element:authoring-conventions:
    declaration:
      identity: authoring-conventions
      kind: element
      parent: references-home
      title: 共享语义写作指导
      definition: 共享语义写作指导是息壤 Declaration、Contract、Change 与相关交互表达的写作契约。它独立承载抽象层级完整性、目标状态表达、Section 身份与自由载体、规范标记、制品职责分工及精简规则，并由业务规格标准进一步细化专用格式；生成路径与加载入口由共享 Reference 交付负责。
    sections:
      - name: Behavior-First Specification Boundary
        body: |-
          Element Contracts SHALL 表达其 owner Element 在对应 abstraction level 的可验证 intent、guarantees、constraints、Sections 与 Acceptance Cases。Contract SHALL 避免实现、refactor 与 process detail；parent Contract MUST NOT 逐条复制 child contracts，但 SHALL 在自身抽象层级独立表达完整承诺，不为去重遗漏父级语义，跨 element collaboration SHALL 由 Semantic Relationships 表达。

          - **Capability-like contract 表达行为**
            - element kind 的 contract schema 定义 observable behavior
            - Sections SHALL 聚焦 externally observable behavior、interfaces、error handling 与 constraints
            - Acceptance Cases SHALL 可测试或显式可验证

          - **Parent contract 表达本层 guarantees**
            - Contract 属于包含 child elements 的 parent
            - SHALL 表达 parent 本层 aggregate intent、guarantees、cross-child invariants 或 decomposition rationale
            - MUST NOT 逐条复制 child Contracts

          - **非 contract 内容路由**
            - 内容涉及具体 library、类/函数结构、实现层执行机制、call path、refactor rationale、rejected approach 或 exploration notes
            - SHALL 路由到 `design.md` 或 `tasks.md`
            - MUST NOT 作为 Element Contract 写入

          - **Section 使用稳态名称**
            - 为 Contract 撰写 Section
            - 标题 SHALL 使用持久、可验证的 contract 名称
            - SHALL NOT 使用缺口、恢复、迁移等一次性 change action 命名

          - **Section 以独立机制为单位**
            - candidate Section 覆盖多个互不相关的机制时 SHALL 拆分为独立 Sections
            - 同一机制的条件、动作、结果与保证 SHALL 在一个 Section 中表达，承诺写在产生它的机制中，SHALL NOT 按单条承诺拆分

          Agent 在探索或编写 Element Contract 前 SHALL 根据其目标承诺判断业务规格适用性。business-specification Contract 表达目标项目的功能行为、约束与可观察验收结果，其宿主 Kind SHALL 声明相应必需 Contract 与格式；缺少既有格式声明不免除该判断，已有业务格式声明仍要求加载标准。Project Root MAY 直接承载该类 Contract；通用概念及组织性 Contract 无需强制 4+N，同一 Kind 不混用两类语义。自然语言使用 business-specification Contract，现有机器格式标识与记法保持。
        acceptanceCases: []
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
          - Acceptance Case SHALL 表达可观察的验收结果，SHALL NOT 承载实现设计；实现选择、被否决方案与代码组织说明 SHALL 路由到 `design.md` 或 `tasks.md`。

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
        body: |-
          写作指导 SHALL 区分解析所需的 canonical tokens 与作者填充的自然语言。`### Section:`、`#### Acceptance Case:`、修改语、identity、schema keys、路径、命令及代码标识保持原文；自然语言遵循有效 proseLanguage。业务规格的四个固定标题保持英文，MODIFIED Section 保持 exact title。

          tasks.md SHALL 以 `## Goals`、稳定的 G<n> checkbox、Contract 引用与 Verify 方向组织目标。目标内容使用配置语言，具体实现文件、测试动作及执行日志由 Apply 根据项目证据安排，不写成任务制品的固定格式。

          - 中文目标正文可包含 canonical 英文标记；标记不得为迎合 proseLanguage 而翻译。
          - 任务引用精确指向 Element 与 Section，验证方向说明条件和可观察结果。
        acceptanceCases: []
      - name: Proposal 格式
        body: Proposal SHALL 说明发起 Change 的原因、变化范围、来源影响及实施影响，区分 Contract 影响与 Declaration、Relationship、Metamodel、View 的结构影响。说明须足以让用户理解当前问题、目标及破坏性影响，完整目标语义由 Semantic Delta 承载，关键决策由 design.md 承载。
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
      - name: 精简 Contract 表达
        body: |-
          Contract SHALL 只写宿主 Element 在自身层级的职责、保证、约束与行为。Scope 写本 Element 的职责边界，Non-goals 只澄清必要职责排除，不罗列所有不负责的事情；整个 Change 范围属于 proposal，实现取舍与影响设计理解的理由属于 design。

          Agent SHALL 按用户意图和适用项目要求确定每项承诺的范围与强度，检查措辞在实际使用及极限情形下产生的义务。合理补全使意图成立所需的细节。不同读法会产生实质不同的义务时，写清有依据的预期边界；仍需取舍时交用户决定。边界的表达取决于实际分歧，不要求统一设置数值上限或逐项列举适用范围。

          SHALL 直接写条件、行为和结果，删除不增加含义的解释。

          同层同一规则 SHALL 集中表达，其他位置补充不同信息：Scope 不复述完整管线，Business Logic 讲机制，异常部分补异常条件与结果，说明性例子用于对话，不放在规则正文；验收案例仅在 Key Acceptance Cases 中，由适用机制推出并具有信息增量（用户确认的例子、歧义规则的一种读法、关键路径或边界值），不换措辞重复正文。父子 Contract 在不同抽象层级的必要覆盖保持完整，不为去重使父级依赖 children 才能理解承诺。

          已有表达在目标模型中仍准确且适当时 SHALL 尽量沿用，只调整受影响内容，不顺带润色整段；用户已确认且清楚的表达不为正式文档化重新包装，条件、数值、例外与时序完整保留。
        acceptanceCases: []
      - name: 模型演进中的目标表达
        body: |-
          模型发生变化时，Agent SHALL 在目标模型上下文中联合审视受影响 Elements 的 Declaration 与 Contract，按需修订，使语义一致，并在各自抽象层级表达完整、合适的语义，避免重复。该要求覆盖持续开发中的增长、精化、重构和精简，不仅适用于新增功能，也不以有限场景清单限制适用范围。

          内容 MAY 在适当的抽象层级间迁移、改写，Sections MAY 调整、拆分、合并或消失；原文、Section 数量或位置保持不变不是语义保持的判据。增加子 Element 本身不减少父级职责：父 Contract 仍须独立表达本层完整承诺，子级进一步精化，不要求逐项复制子级细节。声明、Contract 和关系须在同一目标模型中联合判断。

          Element 或 Section 消失时 SHALL 判断其承载的语义是被适当位置保留，还是确实移除；实现重构或文件删除不自动授权取消业务承诺。真正改变已确认承诺时遵循当前工作流的用户决策规则。

          变更迁移、收归、替换或删除一项要求时，Agent SHALL 借助 Relationships 与可用的搜索工具查找当前仍陈述旧要求的 Contract，并一并修订。变更新增或修改的 Contract 建立或取消与另一 Element 的联系时，SHALL 增加或移除对应 Relationship。

          Agent SHALL 在变更触及之处保持模型最新：其 Declaration、Contract 与 Relationship 可能已随项目演进而过时或不完整。已确认意图能确定修正方式的直接修正，并在审阅时披露；其余交用户决定本次纳入或延后，不静默修改，也不静默忽略。

          - **增长后形成父子**：起初一个 Element 足以讲清楚的内容，随开发需要父子 Elements 表达；细节可以移入子级，父级原 Section 可以改写或重新组织，但父级仍独立表达其本层保证。
          - **重构后精简**：重构后某些 Element 或 Section 不再存在，内容更精简；仍有效的承诺由目标模型中的适当位置完整承载，不能仅因节点消失就认定承诺已取消。
          - **去重时保留精化**：父级表达整体保证、子级表达具体条件与实现该保证的行为；两层必要语义均保留，同层没有换措辞重复同一条规则。
          - **无关内容**：调整一个 Element 的内容归属时，仅检查和修改其实际影响范围，不顺带润色其他 Elements。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 撰写者 SHALL 区分实现取舍与规范承诺，保留可判定的行为。
        acceptanceCases:
          - name: 实现方案排除的归属
            body: pi-native-markdown-preview 的“自研 HTTP 预览服务”是实现方案排除，应放 design.md，放入该 Element Contract 的 Scope and Non-goals 属于错误路由。
          - name: 精简不得丢失可观察结果
            body: “系统 MUST 对提交的来源版本进行严格校验，以确保更新始终基于最新记录，避免过期操作对现有内容造成覆盖。”可精简为“来源版本过期时，MUST 拒绝更新，记录保持不变。”
          - name: 迁移职责后查找仍陈述旧要求的 Contract
            body: 失败后的增量复审改由 Reviewer 自行重读失败提交到 HEAD 的差异。起草时，Agent 除修改 `quality-orchestration` 中该流程的 Section 外，还查到 `agent-prompt-guidance` 未改动的 Section「修正审查 reference」与 `references-home` 的 Business Logic 仍要求协调者在续用消息里交代检查方法，一并修订为：协调者只发送失败 findings 与所在提交，Reviewer 自行重读差异并判断修正结果。首次送审前，目标模型中不再同时存在两份相反的要求。
          - name: 逐层精化与指定深度
            body: 仅要求层级能按项目需要精化时，写明按需精化，不从中推出支持无限深度。若项目明确要求支持 10000 层，完整保留该承诺，不能因使用罕见而自行降低。
  element:business-specification-standard:
    declaration:
      identity: business-specification-standard
      kind: element
      parent: authoring-conventions
      title: Business Specification Standard
      definition: Business Specification Standard 定义业务规格类 Element Contract 的 4+N 内容结构，以四个必需 Section 承载范围、完整业务机制、异常防御与关键验收案例，并允许增加值得独立维护的规范大点。适用范围由 Element Kind 显式声明，CLI 校验必要结构，撰写者与审查者判断语义覆盖与正确性；框架概念及组织性 Element 不因具有 Contract 而自动适用。
    sections:
      - name: 适用范围显式声明
        body: |-
          business-specification Contract SHALL 表达目标项目的功能行为、约束及可观察验收结果。Agent 在探索或编写 Element Contract 前 SHALL 根据其目标承诺判断是否属于此类 Contract，不以既有 Kind 缺少格式声明作为豁免，也不以 Element 的层级位置决定适用性。

          承载 business-specification Contract 的 Element SHALL 使用同时声明 `contract: required` 与 `contractFormat: business-specification` 的 Kind；撰写者按目标语义更新既有 Kind 或声明合适的 Kind。此 Kind 的全部实例 SHALL 满足 4+N 结构。通用概念及组织性 Element 无需采用该格式；与承载 business-specification Contracts 的 Elements 并存时 SHALL 使用不同 Kinds。

          Project Root MAY 直接承载 business-specification Contract，同时保留 Kind 的 `root: true` 和 Element 的 `parent: null`；Element identity SHALL 保持，不要求将 Kind 重命名为 business，也不为采用该格式强制增加子 Element。Root 在具有 children 后仍承载本层业务承诺时同样适用；通用 Root 不因位于根层级而自动成为业务规格，框架初始化不要求统一生成业务规格 Root。

          CLI SHALL 根据 Kind 声明确定适用范围，SHALL NOT 从 identity、标题、路径或正文推测业务语义。未声明 contractFormat 的 Kind 保持通用 Contract 结构；声明未知格式或对业务规格声明 optional Contract SHALL 报错。
        acceptanceCases: []
      - name: 验收案例作为 TDD 依据
        body: |-
          Key Acceptance Cases SHALL 存在，且包含至少一个具备非空正文的 `#### Acceptance Case:`；第一个案例前保留对所验证承诺的简短说明。Acceptance Case SHALL 仅在该 Section 内使用，以具体条件、动作与可观察结果验证本 Contract 已定义的承诺。结果可由一项或多项适用规则推出，不限于特定 Section；案例只补充机制未钉住的信息——用户确认的原样正反例及其数值、例外与时序，歧义规则的一种读法，或关键路径、边界值。案例不得引入独立语义，不得与机制冲突，也不得由实现反推预期结果；数量以足够指导验收为准，不按类型配额，不要求每个细节对应一个案例。

          写不出有信息增量的案例时，依次判断机制是否缺少可观察结果、Element 是否实为概念或指导而非业务行为、本层是否没有独立可观察行为，并相应补全结果、改用非业务规格 Kind，或并入父或兄弟 Element。

          tasks.md 的目标及验证方向与验证证据 SHALL 追溯这些规范结果；缺少预期结果属于需要先解决的规格缺口，而不是由测试编写者自行补出业务决策。
        acceptanceCases: []
      - name: 结构门禁与语义审查
        body: |-
          CLI SHALL 对完整 Semantic Model 执行结构校验；验证 Change 时 SHALL 检查 Expected Semantic Model，不要求每份 Delta 重复携带未变动的基础 Sections。缺失、重复或正文为空的必需 Section、缺少或正文为空的 Acceptance Case、Acceptance Case 放在非专属 Section 中，均 SHALL 报错。

          语义覆盖、规范正确性、+N 是否值得独立维护，以及 Acceptance Case 是否由机制推出并具有信息增量，SHALL 由撰写者与审查者判断，Build 的独立语义审查复核这些判据；结构通过不代表语义正确。完整标准由 `.xirang/references/model/business-specification.md` 承载。Build、Explore、Propose 与 Snack 工作面 SHALL 在探索或编写 Element Contract 前提供 business-specification Contract 的定义并要求判断；目标承诺属于该类 Contract，或宿主 Kind 已声明 `contractFormat: business-specification` 时，SHALL 读取完整标准。common 的按需加载索引 SHALL 以探索或编写 business-specification Contract 为入口，完整触发条件由共享阶段入口表达。自然语言 SHALL 使用 business-specification Contract 指代该类 Element Contract，不作为与 Contract 并列的语义对象；机器字段、文件路径及 `## Specification` 记法保持。Apply 消费 Contract 的目标语义，不加载 4+N 撰写规则。
        acceptanceCases: []
      - name: 4+N 内容结构
        body: |-
          业务规格类 Contract SHALL 包含以下四个标题完全一致的英文 Section，标题 SHALL NOT 随正文语言翻译，每个 Section SHALL 具有非空正文。同一层级的每条规则只在负责的 Section 中表达一次；精简表达不放松这一结构，条件、数值、例外与时序完整保留。

          - `Scope and Non-goals`：只写本 Element 的职责及澄清边界所必需的排除，不复述完整管线，不承载整个 Change 的目标、非目标或实现选型。
          - `Business Logic`：在宿主 Element 的抽象层级完整表达相关联的业务机制及其约束。同一机制的条件、顺序与结果在本 Section 内组织，不因存在工程特征而自动拆成额外 Sections。内部可用无 identity 的子标题自顶向下组织，并自由使用文字、伪代码、表格、公式、状态图、流程图等载体，图与其解释的机制放在一起；实现选型与实现理由属于 design.md。
          - `Edge Cases and Exception Handling`：补充适用的极值、空值、资源缺失或耗尽、安全防御和故障处理结果，可使用表格或等价载体，并与 Business Logic 保持一致；不适用的类别不虚构义务，无额外适用异常时仍在正文说明。
          - `Key Acceptance Cases`：按「验收案例作为 TDD 依据」承载关键验收案例。

          业务目标 SHALL 由 Declaration 的 `definition` 表达，不作为第五个基础 Section；Definition 保持完整概念定义，不退化为一句用途摘要。

          +N Section 标题不受固定命名约束；只有具有值得独立维护边界的机制才提升为额外 Section，不按步骤、规则或工程特征机械拆分。撰写者与审查者 SHALL 检查适用的状态、并发、时序、外部依赖与降级内容是否得到完整表达，但不要求这些特征各占一个 Section。父子 Contract 在不同抽象层级的必要覆盖保持完整。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 格式适用性 SHALL 取决于目标承诺，而不是根层级。
        acceptanceCases:
          - name: AirwayManagementDevice 根节点承担业务承诺
            body: "AirwayManagementDevice 仅有 `project.root`，使用未声明 contractFormat 的 project Kind，新增 Contract 规定输入消抖、脉冲波形及启停行为。Agent 判断其属于 business-specification Contract，读取完整标准，并在有写权限的编译阶段为项目内 project Kind 声明 `contract: required` 与 `contractFormat: business-specification`；保留 `project.root`、`parent: null` 与 Kind 的 `root: true`，目标 Contract 使用四个固定基础 Section，不要求额外创建子 Element 或改名 Kind。以后新增 children 时，Root 自身层级的业务承诺继续保留。"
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
  element:change-archive:
    declaration:
      identity: change-archive
      kind: capability-specification
      parent: change-closure
      title: Change Archive
      definition: Change Archive 是 CLI 结束活动 Change 的统一能力。交付在一次调用内同步模型并封存原始制品，放弃仅封存。正式封存后独立处理本次本地资料并报告实际结果。实施评价、用户授权判断及后续 Git 操作不属于此能力。
    sections:
      - name: Scope and Non-goals
        body: "`xirang archive <change>` SHALL 原样封存活动 Change 及其绑定 Record，结束活动状态。默认交付应用 Semantic Delta，显式 `--abandon` 只封存。两者均不以 Review、OPT 或质量记录为归档前提。已有的质量记录随 Change 原样封存，版本或内容不参与归档判定。CLI 不推断实施完成或生成验证证据、呈现制品。CLI 不暂存、不提交、不接收提交说明参数，不合并、切换或删除分支，不清理 worktree。"
        acceptanceCases: []
      - name: Business Logic
        body: |-
          可直接指定 Change，也可在交互终端选择活动目录（排除归档）。JSON 模式即使在终端也不选择或询问。非交互调用 SHALL 显式指定 Change 名，需要确认时还须提供 `--yes`。交互确认默认不继续。缺少所需输入、拒绝或回车均不写模型或移动制品。`--yes` 只代替交互确认，保留警告和进度提示。

          **交付（`default`）。** 在实际交付检出核实 Git 仓库，校验 Delta、完整目标模型和写入前基准。首个 Change 可从合法空基准交付完整目标，损坏的已有模型不是空起点。写入前检查未提交改动，只排除本 Change 目录及其绑定 Record；存在其他未提交路径时拒绝并列出路径。通过检查后在同一次调用中应用待写模型单元并将原始制品移至 `.xirang/changes/archive/YYYY-MM-DD-<change>/`。没有模型差异时只封存。Git index 和 HEAD 保持不变。

          交付前 SHALL 按形成标记和实际任务布局判断完成度：

          | 任务状态 | 写入或移动之前的处理 |
          | --- | --- |
          | 文件不存在，或有效清单中两组均无待办 | 不触发任务确认。合法跳过不是完成，也不属待办。 |
          | Goals 或 Required Corrections 有待办 | 分组提示实际待办数，合并询问是否继续；任一组单独有待办也须确认。 |
          | 已有清单无效或不可读 | 报告问题和完成度无法可靠判断，询问是否继续；部分解析或零待办不能免除确认。 |

          **放弃（`abandon`）。** 无需 Git，不检查制品完成度或 Delta 合法性，不应用 Delta、不回退或合并实现。任意进度均可封存。能核实普通目标已有勾选时，先提示 `tasks.md` 中已勾选目标数与目标总数，不据此推断 Apply 阶段或代码完成度。只询问一次是否放弃，不因任务状态或进度不可用追加交付确认。将活动目录原样移至 `.xirang/changes/archive/abandoned/YYYY-MM-DD-<change>/`，不补写状态文件，不进入交付后的 Git 流程。

          **封存与回执。** 两种模式均 SHALL 将当时绑定的活动 Record 原样移入该 Change 的归档目录，未绑定的 Record 不变。只核对路由头和移动路径，不验证正文或落实情况。Windows、macOS、Linux 按路径组件构造目的目录，保留文件内容和链接类型，文本 Record 不区分 LF 与 CRLF；POSIX 还保留目录项及链接目标的原始字节和目录权限。

          正式封存成功后，在同一次调用中按本次正式日期和 Change 名在原始工作区处理本次 Exchange 和独立容量提醒，先于归档后的 Git 操作。返回实际归档位置、模式、`archive.after` 内容及必要诊断，不含 Git 提交哈希。确实移动 Record 时默认回执列出本次移动的准确文件名，JSON 以 `data.movedRecords` 交付，无移动时省略。活动目录不存在且能定位已完成的归档时，只返回已有位置及已归档标识（JSON 为 `data.alreadyArchived:true`），不重复同步、处理 Exchange 或交付 Hook。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          两种模式新归档均 SHALL 在任何写入前读取 `archive.after`。读取失败时报告错误，保留正式模型、活动 Change、绑定 Record 与 HEAD，修复或禁用扩展后可重试。仅新归档成功时交付预读内容。查询既有归档既不读取也不交付。

          交付 SHALL 在写入前拒绝完全空的 Change，提示补充实际制品。完全空指 Change 目录树不存在用户创建的 Change 制品，仅有空目录或根层框架控制文件 `.change-instance-id`、`.git-isolation.json`、`.quality.json`，没有绑定 Record 且没有待写模型单元。仅缺少 Delta 或 `tasks.md` 不构成完全空；放弃可封存空目录。非 Git 仓库不能交付。独立 `xirang sync` 为未知命令；`--quick`、`--no-sync`、`--no-validate`、`--no-verify` 为未知选项，不提供兼容别名。

          缺少工作区、找不到 Change、目标目录冲突或权限错误时给出具体诊断，不覆盖其他归档。某份活动 Record 的路由头不可解码为 UTF-8 或元数据无效时，文本与 JSON 调用均给出警告，按非本次绑定处理，保留该 Record 活动；此处理只适用于 archive，`record status` 等入口仍报错。绑定 Record 为符号链接、逃逸受控根目录或与归档目录中已有文件冲突时，拒绝并指出该 Record，不改动正式模型或活动制品。

          同一工作区的交付和放弃 SHALL 互斥进入写入与补偿阶段；遇到另一次归档正在提交时拒绝写入并提示重试。调用方保持本次 Change、绑定 Record、归档路径及要写入的 Formal 文件由归档命令独占。CLI 不协调不遵守约束的外部写入。拒绝目标冲突，不把可识别的半成品当作成功归档。

          同一进程内，正式写入、Change 或绑定 Record 移动失败时，撤回本次写入和已完成的移动，恢复活动原件，可重试。回滚自身失败时报告实际错误，不宣称恢复成功。进程被强杀或断电后不维护恢复日志，不承诺下次调用自动恢复、续跑或回滚；对照 Git diff、实际模型、Change 与活动记录核实现场，不整体覆盖无关改动。

          正式封存成功后，私有副本或写锁清理失败只告警。没有本次 Exchange 不影响成功；无法核实原始根、目标已存在、移动或统计失败时保护原件并独立警告，不覆盖、不撤回正式结果、不阻止后续操作。文本与 JSON 调用均可取得已确定的容量提醒及警告。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 下列场景 SHALL 验证交付和放弃的确认、原件保护及失败边界。
        acceptanceCases:
          - name: 无质量记录的交付与模型校验
            body: 没有 `.quality.json`，Delta 合法且没有任务待办，其他交付条件齐备。交付成功，模式为 `default`，不补写质量记录。在相同初始条件下换成不合法的 Delta，即使带 `--yes` 也不写入或移动。用 `--quick` 调用时命令报告未知选项，活动目录、模型和本地资料不变。
          - name: 普通目标已处置而修正仍待办
            body: G1 已完成，G2 有合法跳过理由，R1 待办。交付明确提示待办修正，拒绝或回车后模型、活动 Change 和绑定 Record 均不变。带 `--yes` 时保留该警告，其他条件满足则交付。把 G1 也改为待办时同时提示两组待办，合并确认。
          - name: 仅有两项修正
            body: 标记为 `implementation-first`，无任务文件时不询问任务。随后任务文件仅含两个修正：R1 已完成，R2 待办。尽管普通目标为零，非交互交付未带 `--yes` 仍停止。用户明确跳过 R2 并附非空理由后不再触发任务确认；去掉理由后提示清单无效并要求确认。相同的仅修正清单用于无形成标记的 Change 时也提示无效。
          - name: 未能可靠读取任务
            body: 存在 `tasks.md` 但内容无法按 UTF-8 解码。不以零待办继续交付。非交互无 `--yes` 时不写入；用户确认后，警告仍可见，原文件字节随目录封存。
          - name: 查询和本地留档
            body: 在实施检出新交付或放弃后，原始工作区另有同日期同名的 Exchange 归档。正式回执和本地冲突警告均可取得，原件未被覆盖。查询这次正式归档只返回既有位置，不再移动、统计或触发 `archive.after`。
          - name: 归档前读取失败
            body: 已启用扩展声明的 `archive.after` 文件缺失：交付与放弃均不归档，不移动绑定 Record 或提交。恢复文件后重试成功，再删去该文件并查询既有归档，仍返回归档位置，不交付 hook。
          - name: 完全空的 Change
            body: Change 仅含空目录、根层框架控制文件 `.change-instance-id`、`.git-isolation.json` 或 `.quality.json`，没有绑定 Record 且没有模型写入：交付被拒绝，模型、活动目录、归档目录和 Git HEAD 不变，不添加归档标记；`--abandon --yes` 可原样封存。只有一份 proposal.md、没有 Delta 或 tasks.md 的 Change 不因本规则被拒绝。
          - name: 放弃 change-a
            body: tasks.md 中已有 2/5 个目标勾选完成时，先提示 2/5，再询问一次「放弃 change-a 并将其归档？[y/N]」。选择 N 或直接回车，Change 继续活动；--abandon --yes 仍提示 2/5，然后直接封存，不再询问。
          - name: 没有任务文件也可放弃
            body: 无 tasks.md 且 Delta 无法解析，仍可在确认后放弃。不声称实现尚未开始，不修改模型、分支或工作树。
          - name: 移动失败与中断不同
            body: 交付在模型写入后移动失败：本次调用撤回模型写入，活动目录保持原样。若写入后进程被杀且留下同名未完成标记，即使活动目录仍在，交付和放弃均须拒绝继续，提示检查工作区，不自动恢复或更改模型。确认原进程已结束并检查 Git diff、Formal、活动目录与未完成归档后，可人工处理残留。若决定保留遗留模型写入及完整活动 Change，并人工清除未完成归档及其标记，再执行 `--abandon` 只封存活动 Change，不回退保留的模型写入。
          - name: 提交后的清理或回执失败
            body: 成功封存后，私有源副本或 Record 写锁清理失败只报告警告且仍返回本次回执，不撤回已封存的 Change 或已写入的模型。若未收到成功回执，而活动目录不存在且可定位已完成的归档，重试只返回已有位置，不再次应用 Delta。若目的目录仍被标记为未完成，不返回成功回执，提示核对工作区。
          - name: 同一工作区竞争交付
            body: 一个交付调用正在写入正式模型时，另一个归档调用（即使针对另一 Change，或对同一 Change 执行放弃）不得进入写入阶段；后者失败并可在前者完成后重试，不撤销前者的写入，也不创建第二个归档结果。
          - name: Windows 上按结果留档
            body: 从 Windows 项目路径归档同一份制品时，交付使用 archive 下的日期目录，abandon 使用 archive 下的 abandoned 子目录；两者均保留制品内容。
          - name: 绑定 Record 随 Change 封存
            body: Change C 绑定 r1、r2，另有未绑定的 r3。以交付或放弃方式归档 C 后，r1、r2 原样位于 C 的归档目录且不再出现在 `xirang record list` 中；r3 仍为活动记录。归档不对记录内容执行目标结构比对。
          - name: Record 移动失败时一并撤回
            body: 默认交付已写入模型并移动 Change 后，移动 r1 失败：本次调用撤回模型写入与 Change 移动，C 与 r1 均保持活动，可重试。
          - name: 其他未提交改动阻止交付
            body: 默认交付 C 时，工作区除 C 的目录与绑定 Record 外还有未提交的 `src/util.ts`：CLI 拒绝并列出 `src/util.ts`，模型、C 与 Record 均不变。Agent 把它作为实现提交后重跑，交付成功。
          - name: CLI 成功不代表 Git 提交
            body: 交付成功返回归档位置与模式，确实移动记录时给出 movedRecords；调用前后的 HEAD、index 不变。CLI 不返回提交哈希，后续 Agent 提交被拒也不改变既有归档。查询该归档只返回已有位置。
          - name: 放弃不提交
            body: "`--abandon --yes` 封存 C：不创建提交，输出附带注明 abandon 的 `archive.after` 内容。"
          - name: 非法跳过不能免除交付确认
            body: "`tasks.md` 只有 `- [-] G1: Windows CI`，具备 Contract 和 Verify 但缺少 Skip 理由。其余交付条件满足时，交付报告清单无效、完成度无法可靠判断。即使待办数为零，拒绝、直接回车或非交互未传 `--yes` 均不写模型、不移动 Change 或绑定记录。传入 `--yes` 时保留警告并继续。改为合法跳过后不询问。对同一无效清单执行 `--abandon` 只保留放弃确认。"
          - name: 终端上的非交互放弃
            body: 在 TTY 调用 `xirang archive --abandon --json`，未给名称则不选择；给定名称而仍需确认时不询问。两者均失败，无移动或模型写入，分别指出缺项或要求询问用户、同意后用 --yes 重试。
          - name: 仅凭本次回执安排提交
            body: Windows 或 POSIX 上交付 demo，绑定 a.md、b.md，另有未绑定 c.md。默认回执列出实际归档位置和 a.md、b.md，JSON 的 data.movedRecords 也只含这两个文件名。仅查询已有位置时 success 为 true 且 alreadyArchived 为 true，不报告新移动，不再次执行交付后的提交或合并。
  element:change-artifacts:
    declaration:
      identity: change-artifacts
      kind: element
      parent: change-plan
      title: Change Artifacts
      definition: Change Artifacts 定义 Change 制品集合的结构化语义：proposal/design/tasks 作为 compilation scaffolding，四分区 Semantic Delta 作为 behavior/architecture source；effective diff 仅由只读 `xirang validate --change` 以 ephemeral text/JSON 输出提供，不存在持久化 review artifact；Validation commands 保持只读，generated write behavior 由显式 workflow command 持有。
    sections:
      - name: 结构化文件定义
        body: |-
          每个 Change 制品的写作指导源文件 SHALL 在 frontmatter 为受管 source 与 scaffolding 提供结构化 `FileDefinition`。Validation commands SHALL 保持只读；effective diff 仅由只读 `xirang validate --change` 输出，不持久化；generated write behavior SHALL 由显式 workflow command 持有。

          - **内置 artifact definition 可解析**

            - 系统加载各制品的写作指导源文件
            - 每个 FileDefinition SHALL 通过格式校验
            - Agent SHALL 可区分 semantic source、scaffolding 与只读 diff preview

          - **不完整 definition 被拒绝**

            - definition 缺少必填 boundary 或 write policy
            - 加载写作指导 SHALL 失败并报告制品与字段路径

          - **Validation contract 保持只读**

            - definition 投影 validation commands
            - SHALL 只列出只读 checks
            - 不存在 review artifact 生成命令；diff 呈现保持只读

          - **无持久化 review artifact 定义**

            - FileDefinition 描述 effective diff 呈现
            - SHALL 仅通过只读 `xirang validate --change` 提供 ephemeral text/JSON preview
            - SHALL NOT 定义、生成或持久化 review artifact 文件
        acceptanceCases: []
      - name: 制品语义边界
        body: |-
          Change 的语义来源 SHALL 由 semantic-delta 制品承载，它是 elements、metamodel、relationships、views 四分区的完整 Semantic Delta；elements 单元携带 Declaration 与 Section Entries，其余分区携带相应 Kind、Relationship 和 Authored View Entries。proposal、design、tasks 为辅助制品，不独立定义目标语义。

          semantic-delta SHALL 按实体身份表达目标内容，不包含派生 diff。effective diff 由当前 Formal Model 与 Change 确定性派生，通过只读 validate --change 或 Browser 呈现，不作为持久语义输入。

          - 仅 Relationship 或 Authored View 变化：对应分区完整表达变化，不伪造 Element Contract 差量或 .delta-noop。
          - 所有语义对象均无变化：使用 .delta-noop 完成标记，不生成空差量单元。
          - 某分区无变化：该分区可为空；其余真实差量仍共同推导目标模型。
          - 查看差异：从当前正式模型及差量派生，不以历史 review 文档作为规范来源。
        acceptanceCases: []
      - name: Candidate file definitions 分离 authoring 与 workflow state
        body: |-
          Candidate workspace SHALL 为 CLI-owned `candidate.yaml`、Agent-authored `build.md`、Agent-authored Candidate partitions、read-only validation output、formal bundle 和 history snapshots 提供彼此独立的 file semantics。

          - **Candidate source definitions**

            - Agent 初始化或编写 Candidate
            - definition SHALL 将 `build.md` 与四分区 Candidate 单元标识为 Agent-authored source
            - SHALL 将 `candidate.yaml` 标识为 CLI-owned lifecycle metadata
            - SHALL NOT 定义 evidence.yaml、domain-map 或 Spec backfill files

          - **Formal 与 history definitions**

            - 描述 Candidate promotion
            - formal `.xirang/model/` SHALL 保持为 durable semantic source
            - `.xirang/history/` SHALL 仅作为 audit 和 recovery evidence
            - history SHALL NOT 成为 runtime fallback semantic source

          - **Agent requests formal source definitions**

            - formal source definitions are rendered
            - `.xirang/model/` 四分区单元 SHALL 定义 Project Root、elements、containment、metamodel、views 与 persisted semantic relations
            - Element Contract SHALL 承载于宿主 Element 的 `elements/` 单元正文（一个 Element 至多一个 Contract）
            - legacy spec-store 或 LikeC4 模块 SHALL NOT 被描述为 active formal source
        acceptanceCases: []
      - name: 制品定义先行写作
        body: |-
          工作面 SHALL 以制品 Definition、Guidance、Template 的顺序交付静态写作依据。semantic-delta 的指导完整说明四分区对象、修改语与完整目标内容；项目 proseLanguage、context 由 config project 独立查询，制品 `.before` hook 内容由 reference 中的读取指令取得，不改变制品 purpose、compilationRole、content boundary 或 writePolicy。

          制品依赖与完成状态通过 status 查询。依赖尚未完成时，静态定义仍可读取，但不得把指导可读当作依赖已完成。通用静态制品指导不编排 sync 或 archive 等状态转换。

          - Agent 编写 semantic-delta：读取对应静态 reference；按其中的固定读取指令取得 `semantic-delta.before` 当前内容，作为附加要求，不覆盖定义。
          - Change 尚缺 proposal：可读取差量定义，status 仍按制品图报告 blocked。
        acceptanceCases: []
  element:change-closure:
    declaration:
      identity: change-closure
      kind: element
      parent: change-realization
      title: Change Closure
      definition: Change Closure 是按用户授权结束活动 Change 的阶段。交付应用通过校验的目标并封存，放弃只留档。本阶段协调正式模型与制品的共同失败处理、独立的本地资料归档和交付后的交接，不代替实施判断或提供历史撤销。
    sections:
      - name: 原样归档 Change 制品
        body: Change Closure SHALL 原样封存活动 Change 和当时仍绑定的活动 Record。只核对移动所需的绑定和路径，不复核记录落实情况；未绑定记录保留活动。封存不创建、重算、校验或覆盖 View 呈现制品，目录内已有文件随目录原样移动。
        acceptanceCases: []
      - name: 收束模式与授权
        body: |-
          Change Closure SHALL 通过同一归档入口响应用户明确授权的交付或放弃。交付前按实际形成方式核对制品、两组任务及子项、整体 Review 情况。说明不完整的制品、待办与已知原因、合法跳过及其原因，以及既未取得也未经用户要求跳过的整体 Review。清单无效或不可读时说明无法可靠判断。有上述缺口时须在用户知情后取得继续交付的确认；已授权的跳过不需再次批准。未获授权不写模型或移动制品。归档本身不以独立审查或优化为条件。

          交付校验并应用 Delta，封存至 archive 的日期目录。放弃在任意进度下均可选择，只提示可核实的已勾选目标进度，确认后封存至 archive/abandoned 的日期目录，不应用 Delta、不回退实现、不触发合并或清理。需要 CLI 确认时默认不继续，`--yes` 可代替交互但保留提示。
        acceptanceCases: []
      - name: 交付与失败边界
        body: |-
          交付 SHALL 在一次调用内核实 Delta、完整目标和写入基准，应用实际模型差异并完成正式封存。归档范围外的未提交改动阻止交付。预览和交付使用相同的 Section 解释，仅检查本次新增和修改的目标 Section 的正文关键词；保留作者的 Markdown。非法操作在写入前拒绝。尚未建模时只有完整合法的首个目标可建立模型，放弃不创建正式模型目录。

          发生可捕获的正式移动失败时，撤回本次模型写入和移动，保留活动 Change、绑定 Record 和非本次创建的目录。不承诺跨进程恢复。交付或放弃正式封存成功后，在同一次调用内以同一日期和名称在原始工作区独立归档本次 Exchange，报告容量提醒；本地失败保留原件、给出警告，不撤回正式封存。仅查询已有归档不重做收束。

          归档命令不执行 Git 提交。新交付由 Archive Agent 单独提交本次模型同步、Change 与绑定 Record 的归档及活动路径删除，排除无关工作。提交成功后才按实际回执和提交继续合并与清理；失败保留归档并报告已归档、未提交。成功交付后的业务修改须另起 Change，即使恢复旧行为也保留期间其他改动与归档历史，不提供撤销归档命令。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下结果 SHALL 以实际制品和工作区为准。
        acceptanceCases:
          - name: 原件随行
            body: C 含已有旧版呈现文件，绑定 r1，r2 未绑定。交付或放弃后原文件字节不变，不生成其他呈现文件；r1 随 C 封存，r2 仍活动。若 C 原本没有呈现文件，结果也没有。
          - name: 正式封存与本地资料分离
            body: 在实施 worktree 交付。绑定记录移动失败时，模型和本次移动一并撤回，原始工作区的 Exchange 不动。正式封存成功而原始工作区的本地目标已占用时，保留原件和既有目标，报告本地警告，仍可提交交付结果；不等合并后再处理本地资料。
  element:change-creation:
    declaration:
      identity: change-creation
      kind: element
      parent: change
      title: Change Creation
      definition: Change Creation 定义创建与校验 Change 目录的规范：程序化创建 `.xirang/changes/<name>/`、拒绝重复与非法名称，并强制 kebab-case 命名约定。
    sections:
      - name: Change Creation
        body: |-
          系统 SHALL 提供程序化创建新 change 目录的函数。

          - **Create change**
            - 以合法名称调用创建函数
            - 系统创建 `.xirang/changes/<name>/` 目录

          - **Duplicate change rejected**
            - 创建同名 change 且该目录已存在
            - 系统抛出指示 change 已存在的错误

          - **Creates parent directories if needed**
            - `.xirang/changes/` 不存在
            - 系统创建完整路径（含父目录）

          - **Invalid change name rejected**
            - 以非法名称调用创建函数
            - 系统抛出校验错误
        acceptanceCases: []
      - name: Change Name Validation
        body: |-
          系统 SHALL 校验 change 名称遵循 kebab-case 约定。

          - **Valid kebab-case name accepted**
            - 校验 `add-user-auth`
            - 校验返回 `{ valid: true }`

          - **Numeric suffixes accepted**
            - 校验 `add-feature-2`
            - 校验返回 `{ valid: true }`

          - **Single word accepted**
            - 校验 `refactor`
            - 校验返回 `{ valid: true }`

          - **Uppercase characters rejected**
            - 校验 `Add-Auth`
            - 校验返回 `{ valid: false, error: "..." }`

          - **Spaces rejected**
            - 校验 `add auth`
            - 校验返回 `{ valid: false, error: "..." }`

          - **Underscores rejected**
            - 校验 `add_auth`
            - 校验返回 `{ valid: false, error: "..." }`

          - **Special characters rejected**
            - 校验 `add-auth!`
            - 校验返回 `{ valid: false, error: "..." }`

          - **Leading hyphen rejected**
            - 校验 `-add-auth`
            - 校验返回 `{ valid: false, error: "..." }`

          - **Trailing hyphen rejected**
            - 校验 `add-auth-`
            - 校验返回 `{ valid: false, error: "..." }`

          - **Consecutive hyphens rejected**
            - 校验 `add--auth`
            - 校验返回 `{ valid: false, error: "..." }`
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
          Change Formation SHALL 产出完整 Semantic Delta，使目标模型的承诺与已确认意图及适用项目要求相符。在既定范围和方案内合理补全必要细节，超出依据的能力须经用户决定才能写入目标。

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
      definition: Change Implementation 是依据完整 Change 落实项目、验证结果并处理发现的阶段。Apply 与 Quality 提供实际实现、独立意见和验证依据，主 Agent 据此判断完成并交接。将目标语义写入正式模型和封存 Change 属于 Change Closure。
    sections:
      - name: 实现并独立验证目标状态
        body: |-
          Change Implementation SHALL 忠实落实 Expected Semantic Model 的全部适用规范性语义，结合 Change Plan 和当前实现推进。Apply 遵循项目验证要求，按保证性质核实每项改进的关键路径，工作流从实际入口查到要求的结果，其他保证按风险取证。验证投入不改变实现目标。遇到待决设计问题，优先推动解决，暂停依赖该决定的实施和追加验证，继续不受影响的工作。受审工作先提交，所需测试通过后进行独立 Review。关键证据暂不可得时可以先审，明确缺口并继续补证。已完成目标可提前独立审查，但局部评价不代替对累计结果与集成效果的判断。

          主 Agent SHALL 收齐并核实请求的评价，按整轮调查发现及同机制影响，解决已证实的偏差。整体 Review 处理后可委派 OPT，在保持行为的前提下独立改进、验证并分项提交。修正和累计保留的优化分别依据各自的项目指导、实际影响、风险和证据决定是否独立复审。Quality 按委派保留与提交及范围关联的原始评价、优化交付或确未执行的理由，Git 承载实际修改和恢复。

          主 Agent SHALL 在适用目标与 Required Corrections 均已完成或经用户明确跳过、已取得至少一次独立整体 Review 或用户明确要求跳过、所有已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时，判断实施完成。OPT 可选。完成后在总结前遵循 `apply.after`，按授权交接。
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
      definition: Change Plan 是 Change 的辅助性组成。它以提案与设计解释意图和路径，以适用的任务文件安排待实施目标或跟踪修正。它帮助用户审查 Change，并帮助 Agent 生产与执行 Semantic Delta，但不独立定义目标语义。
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
          当实现尚未发生时，`tasks.md` SHALL 与用户对齐待完成的实施目标及需要覆盖的验证方向，以目标 Semantic Delta 为依据，不预先列举实施文件、测试命令或一般技术依赖和子任务；Apply SHALL 根据当时项目状态决定具体实施与验证方式。用户明确要求的先后次序 SHALL 保留，未明确要求的任务顺序不构成执行约束。

          在实施中，Goals 与 Required Corrections 分别记录实施目标和需要持续跟踪的修正，均可细化一层并区分待办、完成和用户明确跳过；细化不取代目标验收或成为执行日志。跳过的任务保留原引用、验证方向及原因，供追溯而非承担当前目标覆盖。跳过会使承诺落空时，由 Propose 修订 Change，使目标与实际实施一致。

          - **Intent-first Change 进入实现**
            - 项目改动尚待落实
            - tasks 提供目标、验证方向与适用的用户指定次序
        acceptanceCases: []
      - name: Implementation-first 不生成 Tasks
        body: 当实现已经发生时，Snack SHALL NOT 生成 `tasks.md`。明确标记为 `implementation-first` 的 Change 在 Review 后有需持续跟踪的修正时，Apply 可创建只含 Required Corrections 的任务文件。它记录尚需处理的工作，既有实现的改进目标仍从提案、设计与 Semantic Delta 取得。
        acceptanceCases: []
      - name: Change Plan 仅作辅助
        body: |-
          Change Plan SHALL 帮助用户审查 Change 并帮助 Agent 生产和执行 Semantic Delta，但 SHALL NOT 独立定义目标语义。`proposal.md` SHALL 说明动机、范围及语义来源影响，`design.md` SHALL 记录关键方案决策及理由，存在的 `tasks.md` SHALL 记录适用的目标与验证方向或需要跟踪的修正；各制品 SHALL 避免重复维护同一目标行为或提前猜测待修改代码文件。`design.md` MAY 保留用户已确认、构成方案约束的技术落点或路径。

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
        body: Change Realization SHALL 按实际形成路径组织 Change，通常经实现与质量评估后由一次归档应用 Semantic Delta 并封存。用户也可在知悉未完成工作与审查情况后明确要求直接交付，或在任意阶段明确选择放弃，仅封存活动 Change。实施完成不授予归档权限，归档结果不证明实施或验证完成。
        acceptanceCases: []
      - name: 保持实现与模型一致
        body: 实现与验证 SHALL 以 Expected Semantic Model 为依据，已证实的偏差须通过修正实现或修订 Change 解决。交付只将通过模型校验的目标写入正式模型；放弃不改变正式模型，不回退已有实现。
        acceptanceCases: []
  element:change-sync:
    declaration:
      identity: change-sync
      kind: capability-specification
      parent: change-closure
      title: Change Sync
      definition: Change Sync 是交付归档内部将四分区 Semantic Delta 应用于正式模型的能力。它编译完整目标、验证并只写实际变化的模型单元，在本次调用内与封存共同回滚；它不提供独立 CLI 入口，也不管理 Quality 记录。
    sections:
      - name: Target compiler 清空 Contract 时保留 Element Declaration
        body: |-
          当一个 Formal Element 的全部 Sections 均通过 change-local `REMOVED Sections` 被显式删除，且 target 中没有剩余、ADDED 或 MODIFIED Section 时，Target Semantic Model compiler SHALL 只清除该 Element 单元正文中的 Contract，保留同一单元中的 Element Declaration（identity、kind、parent、title、definition 不变）。

          对于 contract policy 为 `optional` 的 Element Kind，序列化后 Element 单元 SHALL 只含 Declaration（declaration-only 单元）；对于 contract policy 为 `required` 的 Element Kind，Target Semantic Model validation SHALL 因 `MISSING_REQUIRED_CONTRACT` 失败。

          只有 change-local 显式声明 `REMOVED` Element Declaration Entry，且删除后 containment 与 relationships 等依赖校验通过时（Element 的 Contract 随宿主单元一并删除），atomic writer SHALL 才允许删除整个 Element 单元。

          - **全部 Sections 被删除（optional kind）**

            - formal Element 的 Kind contract policy 为 `optional`
            - change 对其全部 Sections 声明精确 REMOVED operation
            - target 没有新增或修改 Section
            - compiler SHALL 保留该 Element 的 Declaration 与稳定 identity
            - SHALL 序列化为只含 frontmatter Declaration 的 declaration-only 单元（正文不含 `## Specification`）

          - **全部 Sections 被删除（required kind）**

            - formal Element 的 Kind contract policy 为 `required`
            - target 中该 Element 没有任何 Section
            - Target Semantic Model validation SHALL 返回 `MISSING_REQUIRED_CONTRACT` ERROR
            - sync SHALL 失败且不写入该清空后的 target 状态

          - **显式删除 Element Declaration 且依赖校验通过**

            - change-local 对某 Element 声明显式 `REMOVED` Element Declaration Entry
            - 删除后无 surviving descendants、relationships 引用该 identity（Contract 随单元一并删除）
            - atomic writer SHALL 删除整个 Element 单元（Declaration 与 Contract 一并移除）

          - **显式删除 Element Declaration 但存在未处理依赖**

            - change-local 声明 `REMOVED` Element Declaration Entry 但该 Element 仍有 surviving children 或 relationships
            - validation SHALL 返回全部 unresolved dependencies
            - MUST NOT 级联删除该 Element 单元

          - **删除不完整**

            - formal Element 仍有剩余 Section
            - compiler SHALL 保留该 Contract 正文
            - SHALL NOT 因 Section 数量减少而推断 whole-Contract 或 whole-Element removal

          - **删除存在未处理依赖**

            - removed element 仍有 surviving descendants、relationships 或其他 references
            - SHALL 返回所有 unresolved dependencies
            - MUST NOT cascade delete

          - **严格 removal**

            - removed element 仍有 surviving descendants 或 relationships
            - SHALL 阻止 sync
            - MUST NOT cascade delete
        acceptanceCases: []
      - name: Scope and Non-goals
        body: 同步 SHALL 仅作为交付归档的内部操作，不单独选择 Change，不提供独立命令；不执行测试、不改绑测试或 Review、不改写 Quality 记录。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          同步 SHALL 从同一基准快照解析四分区 operation，物化完整目标、构建 identity 索引与差异、联合校验 syntax、identity、contract policy、引用及目标完整性，写入前复核正式模型指纹。只写有差异的单元；不同实体类型的同名 identity 分开路由。未提及的分区不变，无 operation 不写。合法且目标已完全体现在正式模型（包括 REMOVED 已不存在）时无需重写；不能用 identity 相同掩盖内容冲突。

          按完整 Section target 与 normalized identity 查找应用 ADDED/MODIFIED/REMOVED，不把冲突 ADDED 当修改；MODIFIED 不保留目标未包含的 Acceptance Case。拒绝 RENAMED，引导移除旧项并新增。按方向和 kind 识别 Relationship，仅允许新增或移除并检查端点。创建 Contract 时保留投影的语言策略、规范标题、关键词、identity 与代码记号，不向无关 Section 注入内容。

          交付 SHALL 与预览按同一 Markdown 边界识别操作、正文和示例。映射后仅按 Formal 规则检查新增或修改 Section 的完整目标正文；保留原始 Markdown 而非校验提取的文字。交付后回读的 Section 与案例同预览一致。

          已初始化且正式模型没有语义内容时，交付 SHALL 以空实体集为基准，对整个 Delta 的应用结果执行完整模型校验。写入前复查基准内容与受管路径安全；只新增安全的空分区目录不使基准过期。通过门禁后按实际目标单元写入，不为保留目录生成 `.gitkeep`；预览和失败的准备不创建正式目录。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 同步 SHALL 在正式基线变化、目标路径冲突、存在悬空引用、已有正式模型不完整或不可读、空 operation block、非法记法或联合校验失败时阻止交付，指出语义单元与路径，不部分写入。没有声明操作和 Section 操作的 Element 单元仅可作为与 Formal 声明相同的导航占位，不得借此声明变更；只读变更校验与交付使用同一检查。Delta 的 Section 标题必须非空，不得附加与标题以空格分隔的 Markdown 闭合井号，以免将排版误作 identity。Section 操作正文必须归属于有效 Section，不得将非空的游离正文静默丢弃。不同平台均基于原路径组件准备与恢复模型单元。在同一次调用内，写入及其后的封存若失败，撤销已写部分，恢复原模型文件及其权限，保留预先存在的模型目录；首个模型交付失败只撤销本次写入及本次创建的目录，保留其他进程创建的目录；成功时可由目标重建索引。仅输出真实警告和错误，JSON 模式输出结构化诊断。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 目标一致性与写入边界 SHALL 可从正式模型及活动目录检查。
        acceptanceCases:
          - name: 旧版已同步
            body: 旧版已应用 ADDED 单元、目标内容相同而 Change 仍活动：通过其他交付门禁后只归档，不重写正式文件。若同一新增 identity 内容不同则报告冲突，不封存。
          - name: 基线被改写
            body: 准备后正式模型指纹变化：拒绝所有写入，保留当前模型及活动 Change，提示重新校验。
          - name: 路径碰撞
            body: 同名 Element 与 Kind 目标路径不同时分别保留；若两个实体实际映射到同一路径则写入前报出两者及路径。
          - name: 首个 Change 交付完整模型
            body: setup 后尚无正式模型：同一 Delta 声明项目自己的根 Kind 和唯一根，预览通过但不写模型，通过交付门禁后可从实际写入的语义单元重读完整目标，不要求物化空分区。若非空目标无根、有两个根或引用缺失的 Kind，则拒绝交付，Change 仍活动，正式模型目录仍不存在。
          - name: 空基准写入前复核
            body: 首个 Change 从空基准准备后，另一进程只建了空的 `views/`：写入前复查内容未变且路径安全，继续交付，保留该目录；后续封存失败回滚也不删除它。若复查发现已加入实际语义内容，或目标路径已变得不安全，则停止，不覆盖。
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
          `xirang show <change> --review --json` SHALL 只读编译当前 Semantic Model 与指定活动 Change，返回供 Neovim 审阅的结构化投影。有效 Change 的投影 SHALL 包含该 Change 四分区中实际存在的全部 Delta 源文件；每个源文件 SHALL 恰有一份对应的完整当前模型文件文本与一份完整 Expected Semantic Model 文件文本，并保留该模型文件中未参与变化的内容。源文件条目 SHALL 保留 entity、identity 与 operation 信息。投影 SHALL 包含 Change 中实际存在的 `proposal.md`、`design.md`、`tasks.md` 文本。模型两侧文本 SHALL 使用同一确定性序列化方式；Relationship Delta 文件对应完整关系容器。该模式 SHALL 返回有效性，警告与错误进入 `diagnostics`，且 SHALL NOT 写入模型、Change 或临时文件。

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
            - CLI 保留普通 Show 的请求数据与含义，警告和错误遵循统一 JSON 诊断规则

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

          写回成功 SHALL 以 0 退出。无忽略项时无业务数据，有忽略项时返回 `ignoredChanges`。默认无数据、无诊断时静默；JSON 成功时分别交付 `{"success":true}` 或含 `data.ignoredChanges` 的成功对象。失败 SHALL 非零退出并通过相应模式交付诊断，原有原子写入及无效输入保护保持。
        acceptanceCases: []
      - name: 统一结果与诊断通道
        body: |-
          一次性命令 SHALL 按单次调用交付结果，退出码 0 表示调用成功，非零表示调用失败，保留各命令的退出码分类。业务对象是否有效、就绪或本次已变更，按命令结果判断。默认模式以 stdout 提供请求数据和必要结果，以 stderr 提供诊断及必要引导；无结果、无诊断且无需引导时成功静默。默认输出 SHALL 足以直接完成对应工作流，不要求照搬程序表示的全部字段。

          JSON 模式（支持的 `--json` 及等价 JSON 格式选项）SHALL 将整个 stdout 编码为单个可直接解析的对象，CLI 诊断不另写 stderr。正常返回、参数解析错误、缺少授权、提前失败和可捕获异常遵循同一协议：

          - `success` 为布尔值，当且仅当退出码为 0 时为 true。
          - 有业务结果时以 `data` 承载原结果的完整请求范围与类型，包括数组、标量和有效空集合；无结果时省略。不能以通用回执替代实际数据。
          - 无诊断时省略 `diagnostics`；有诊断时以该数组一次交付，保留各阶段可用的对象归属、代码、来源与定位。每项含 `level`（`error`、`warning` 或 `info`）、`code`、`message`，错误和警告含 `suggestion`。不得要求调用方从文本或 stderr 补全结果。无结果、无诊断的成功只返回 `{"success":true}`。
          - 调用失败仍交付该命令允许使用且已确定的结果，诊断说明失败及影响的范围；不得把不完整目标当作完整结果，或把没执行的操作报作完成。要求整体有效的查询、提升凭据或审阅投影不因存在局部数据而放宽条件。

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

          只有 setup 创建项目配置。update 保留原文件，不按版本迁移或修复；不兼容输入须报告，不能静默当作未配置。必要配置引导不作为泛化成功装饰；默认在 stderr 提供，JSON 模式纳入 `diagnostics`。项目配置错误及普通加载时相应的警告 SHALL 在该条诊断中直接要求 Agent 在用户尚未决定时询问处理方式，不能以回退或检查结果代替授权。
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
            body: 配置只选 proseLanguage，值为中文，另有不兼容字段。默认给出所选值与警告；JSON 一次交付 `success:true`、`data.proseLanguage` 为中文及带处理建议的 warning，退出 0。
          - name: 参数失败与连续调用
            body: 命令带 --json 和未知选项，非零退出，stdout 只有一个 success 为 false、带具体错误与合法用法的对象。随后正常空查询成功，data 表示有效空集合，不带前一次诊断。
          - name: 缺授权与合法输入
            body: 在交互终端执行需要确认的 JSON 写入，未提供确认时不提示、不执行、返回失败。通过管道提交合法写回负载且授权齐备时正常处理，不等待人工输入。
          - name: 带路径的诊断
            body: Windows 中含空格的项目路径与 Linux、macOS 对应路径上，制品格式错误均定位到实际来源和可用坐标，给出授权内修复与复检方向。路径经 JSON 解码后仍按命令约定可用。
      - name: 按现行格式诊断制品
        body: |-
          CLI SHALL 对其实际读取并解析的 Agent 编写制品、Record 和配置按当前格式处理，不转换旧格式、批量重写或推测意图。适用于 Change Plan、四分区 Delta、正式及候选模型源、设计记录、项目及工具配置的共享读取路径；单项、批量、状态、校验及写操作前置读取遇同一格式错误时同等交付。仅在解析或格式校验报错时，CLI SHALL 给出实际来源、原因、解析器已有的可靠位置、取得对应现行模板的方式及以下简短提示。诊断不内联完整模板，不另写 Expected 格式说明。

          项目配置按配置裁决规则处理。对其他可由 Agent 修复的制品，提示在授权内对照现行模板保留原意、修正并复检；意图无法可靠确定时先询问用户。

          CLI SHALL 保留已有的可靠行列、字段路径或字节偏移等定位信息。没有可靠位置时报告实际错误，不猜测字段或伪造位置。诊断无需推导或回显最小原文片段，不得泄露无关内容。YAML 诊断以解析器可确认的原始输入结构为界。直接书写的字段名保留原始键段。别名用作键时，消息和字段路径等只展示可核实的来源位置、别名或所属字段，不展开所引正文。受控写入附合法入口用法。文件原件按权限读取，受管 Record 提供受控原件读取。stdin 原文由提交者保留，CLI 无须回显、暂存或提供重取能力。解码失败不得用替换字符冒充原文，写入失败保持既有数据不变。

          CLI SHALL 统一维护与当前格式同源的模板，允许按需获取。无法可靠判定具体类型时，给出可选模板的获取途径，不声称已确定类型。未发生解析的纯列举不新增解析。成功、合法待办、单纯缺文件、权限、引用、上下文变化或业务门禁失败不附格式修复材料。CLI 生成的内部状态不属于 Agent 源制品，不开放对 Quality 等内部文件的手改权限。

          全局工具配置无法解析时，按所选模式明示问题、修复提示和全局 JSON 模板获取方式，读取时提供安全默认值，不把回退值写回损坏文件。项目 YAML 无法解析不返回伪造的有效值。
        acceptanceCases: []
      - name: 诊断与下一步行动
        body: 每条警告或错误 SHALL 在诊断本身说明发生的问题、已知影响与下一步可执行的处理，默认文本与 JSON 表达相同处置边界。能确定的制品格式问题引导在授权内修复并复检；缺少前提指出如何满足；缺少授权指出由谁确认及确认后如何继续；项目配置问题指向用户决定。保留业务专用修复信息与可靠定位，不虚构事实、不泄露无关正文、不授权绕过保护。诊断为判断提供依据，不替用户裁决或代替 Agent 判断进度。
        acceptanceCases: []
  element:collaboration-structure:
    declaration:
      identity: collaboration-structure
      kind: perspective
      parent: realization
      title: 协作结构
      definition: 协作结构是从协作角度组织 Realization 的 Perspective。它区分承担工作与决策的 Participants、提供操作的 Interaction Surfaces、注入知识的 Extensions 和存放本地交接资料的 Agent Exchange。落实工作的阶段与顺序由推进过程表达。
    sections:
      - name: 协作结构维度组织
        body: |-
          协作结构 SHALL 明确 Participants 的授权、判断与编排职责，Interaction Surfaces 的配置、呈现与确定性操作，以及 Extensions 在框架登记点提供的阶段知识。Agent Exchange 为同一 Change 的委派、交付与证据提供独立于 Git 的本地空间，实施及审查检出共享原始工作区的资料，收束后保留本地历史。

          主体、界面、扩展与交接资料各自完整描述其职责和边界。工作身份可表达所承担活动的相关语义。协作结构和推进过程允许跨维度覆盖，双方均独立表达自身承诺。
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
          Record SHALL 以文件名称作为唯一标识符，条目与结构对象保留各自稳定语义 identity。格式修复 SHALL 保留原有绑定、用户确认、决策状态与相关模型基准，不是重新确认或刷新基准；不可核实的内容由用户裁定。记录 SHALL 表达最新设计与决策状态，局部更新保留无关内容，不累积相互冲突的对话版本，不要求 revision history 或整体 readiness，不引入记录或条目修订号。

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
          Change-context Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定由 Propose 在开始处理目标 Change 时建立；Snack 不绑定 Record。绑定只确定归属，不表示接受或封存；绑定后 Record 仍是活动记录，Explore、Propose 可按确认规则继续更新，阶段切换不改变绑定或活动状态。除非用户明确授权通过 `record discard` 丢弃，绑定的 Record SHALL 保持活动直至其 Change 归档。丢弃会从活动集合移除该 Record，使其不再属于任何 Change，不形成归档副本。交付和放弃均随 Change 原样封存当时仍绑定且活动的 Record，不解绑或放回活动记录。Build Record 不绑定 Change；Build 将其原样复制为 Candidate 来源快照，活动 Record 仅在 Candidate 成功提升且其字节与已审快照完全一致时清理，提升失败或活动 Record 在复制后发生变化时保留。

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
      kind: capability-specification
      parent: realization-process
      title: Delivery Validation
      definition: Delivery Validation 是息壤仓库自身的交付验证能力。它界定版本化 Nix 包和开发环境、根测试套件的执行和结果判定、跨平台验证工作流及相应声明的一致性，供贡献者判定当前版本的交付依据；不定义使用息壤的其他项目如何组织验证。
    sections:
      - name: 版本化 Nix 交付面
        body: Nix flake SHALL 为 package 和默认开发 shell 提供固定的 Node.js 与 pnpm 工具链，从锁定的 pnpm dependency closure 构建当前 `package.json` 版本。
        acceptanceCases: []
      - name: 跨平台 GitHub 验证
        body: pull request 或 main 分支 push 触发的 GitHub workflow SHALL 在 Linux、macOS、Windows 各自以固定的 Node.js 与 pnpm 版本运行 root install、lint、build、tests、browser tests，以及 vendored install、typecheck、tests、build。
        acceptanceCases: []
      - name: 交付声明跟随可执行配置
        body: 交付文档与契约 SHALL 只描述版本化 flake、测试入口和工作流实际提供的包、任务、命令、平台和工具版本；配置增删或改变这些内容时在同一 Change 内调和对应声明。
        acceptanceCases: []
      - name: Scope and Non-goals
        body: 本仓库 SHALL 提供与当前源码一致的根 Vitest 全量和定向验证，以及独立的适配器验证。浏览器和 vendored LikeC4 有各自的验证入口；根套件仍覆盖本项目的 View 运行时与 LikeC4 集成。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          #### 选择功能范围

          根套件 SHALL 以实际发现的测试文件为准，每个默认文件按主要行为恰属一个功能组，跨层文件不重复分配。Windows、macOS 和 Linux 按平台路径定位，项目根相对位置相同的文件具有相同归属。功能组与资源档位相互独立。

          | 组名 | 主要职责 |
          |---|---|
          | `semantic-model` | 模型、解析、校验与语义差异 |
          | `change-lifecycle` | Candidate、Delta、通用写回、Record、Archive、Quality、Exchange 与工作区流程 |
          | `project-tooling` | 项目配置、安装更新、hooks 与工具同步 |
          | `architecture-view` | 架构查询、LikeC4 集成与 View 运行时 |
          | `agent-work-surface` | 模板、skills、提示词与 UI |
          | `cli-and-utilities` | CLI 入口与输出、补全及通用工具 |

          `pnpm test` 默认覆盖全部六组，包括编辑器无关的写回机制和真实 CLI 管道，不探测或启动 Neovim。`pnpm test:group <group...>` 对一个或多个组取并集去重。保留 Vitest 文件和测试名筛选，以及 `pnpm exec vitest run`、watch、UI、coverage 与 LikeC4 专用入口的独立用途。`pnpm test:nvim` 只选择 Neovim 适配器，显式验证一次实际 headless `:write` 路径。Windows 专项选择同时保留通用协议和适配器验证。

          #### 准备当前产物

          全量和依赖编译产物的选择 SHALL 在任何消费者启动前，按当前源码一次完成完整核心类型检查、编译及所需修复模板准备。两档共享当次结果，包括间接读取修复模板的源码入口。准备不依赖某个测试先执行，不再重复等价的类型检查，不为此重建 LikeC4。纯源码定向选择无需为无关入口编译。

          #### 资源与结果

          每个默认文件 SHALL 按实际资源行为分至一档。纯逻辑和少量局部文件操作归轻档；额外 CLI、Git、嵌套 Vitest、实际 LikeC4、密集安装发布与文件操作、监听恢复等重负载归重档。以文件为单位保持 forks 隔离，测试与 hook 超时各 30 秒，teardown 超时 3 秒。

          按选择先轻后重，两个档位不并行。可用逻辑 CPU 数为 C 时，默认 worker 上限分别为 `max(1, min(C, 8))` 和 `max(1, min(C, 4))`，显式正整数 `VITEST_MAX_WORKERS` 覆盖两档。全量成功要求完整选择、准备成功和两档均通过；定向结果只证明选中范围。平台或能力所限的跳过须与通过区分。

          开发中按受影响功能组验证，跨组契约覆盖全部相关组，完整改动集进行一次全量验证。判断套件性能改善时，SHALL 在隔离环境以优化起点同条件全量作对照，比较命令启动到退出的墙钟，包含命令内准备与调度；说明版本、环境、范围变化和跳过，结合进程树同时内存、CPU 与文件系统竞争、稳定性及有效覆盖判断。只有改善明确且必要验证未削弱或移出计时才能判为提速。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          根套件 SHALL 明确区分合法定向子集、选择错误和执行失败：

          - 组选择缺名、含未知组、筛选后总集为空、默认文件遗漏或多重归属、缺失或冲突的资源归类均失败，新增文件不能静默漏跑。定向结果仅一档非空时跳过空档。
          - 缺失或过期产物须按当前输入准备；类型检查、编译或模板准备失败即阻断消费，不使用旧输出。任一应跑档失败或异常终止均不得返回成功，已有成功结果和退出清理不能掩盖失败。
          - 性能差异与环境、准备条件差异或运行波动不可区分时，结论为证据不足。单个进程的最高内存不代表同时占用，不以固定秒数或跨机器统一内存值代替比较。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下情形 SHALL 能区分完整覆盖、合法定向执行与无效结果。
        acceptanceCases:
          - name: 跨组与单档
            body: 同时选择 `change-lifecycle project-tooling change-lifecycle` 时，每个入选文件只执行一次，其余组不执行。再用文件或名称筛选只命中轻档，轻档通过即可判该次定向成功。组列表含未知名或两档均无匹配时失败。
          - name: 路径、隔离与覆盖值
            body: Windows 上 `test\core\expected-model-writeback.test.ts` 与 POSIX 上对应位置均归 `change-lifecycle`。16 个可用逻辑 CPU 时两档上限依次为 8、4，2 个时均为 2，1 个时均为 1。16 个时显式设为 2 或 1，两档均采用指定值。轻档通过、重档异常终止，全量失败。
          - name: 新文件未被选中
            body: 新发现的默认文件没有主组，或同时进入两个主组，即使已选文件均通过，全量也失败并指出该文件。重复指定同一组不构成重复归属。
          - name: 旧构建与缺失模板
            body: 旧 CLI 可运行但源码已有类型错误，依赖该 CLI 的单组和全量均失败，不得用旧 CLI 得到通过结果。修正后，删除编译产物并修改修复模板再启动，首个消费者即使用当前输入生成的结果，两档不彼此改写。
          - name: 编辑器可选
            body: 没有 Neovim 的环境仍能完成默认通用 stdin 成功和失败验证。显式选择适配器时，通过 Neovim 的 `:write` 保存受支持的修改并能重读；只跑通用协议不证明这一结果。
  element:design-document:
    declaration:
      identity: design-document
      kind: element
      parent: change-plan
      title: Design Document
      definition: Design Document 是 Change Plan 中记录关键决策、理由与实现策略的文档。它帮助用户审查 Change 的实现路径，不独立定义目标语义。
    sections:
      - name: Design 记录决策与策略
        body: |-
          design.md SHALL 记录关键决策、理由与实现策略。

          - **撰写 Design**

            - 形成 Change Plan
            - design.md 记录关键决策、理由与实现策略

          - **Design 不定义目标语义**

            - Change Plan 与 Semantic Delta 冲突
            - 以 Semantic Delta 为准
        acceptanceCases: []
      - name: Decisions 写明关键路径保证
        body: |-
          每个 Change 都具有关键路径保证。经 Intent-first Path 形成的 Change，其 design.md 的 Decisions SHALL 写明哪些保证构成关键路径及每项的验证方式；Implementation-first Path 形成的 Change 可不写明，由 Apply 与 Review 按 common 的 Key path 定义识别。关键路径保证依赖外部系统时，其验证方式包含真实环境验证。关键路径保证的可观察行为仍由 Contract 与 Acceptance Cases 定义，design.md 只记录哪些保证属于关键路径及如何验证；关键路径不写入 tasks.md。Decisions MAY 随关键路径保证写明建议提前部分审查的目标；该建议只供 Apply 参考，由 Apply 决定是否发起。

          - **依赖外部站点的关键路径**
            - Change 的关键路径保证是用户在真实第三方站点上完成自动登录
            - design.md 的 Decisions 写明该保证属于关键路径，并写明以绑定 commit 的真实站点运行验证；tasks.md 不出现关键路径条目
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
      kind: capability-specification
      parent: deterministic-operations
      title: Design Record Operations
      definition: Design Record Operations 是管理中间设计记录的 CLI 确定性操作集合。它按文件名管理记录，支持完整与选择读取、局部更新、受控修复、结构与上下文校验以及 Change 绑定，不负责用户意图裁决、语义判断、归档移动或模型提升。
    sections:
      - name: Scope and Non-goals
        body: Record 操作 SHALL 以受管文件名管理 Change 和 Build 的独立非空记录，提供局部更新、确定性校验、绑定及受控格式修复，不作用户意图判断、语义覆盖、归档或提升。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法且与目录中的名称完全一致（包括大小写）的文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          xirang record 的 create、list、show、status、validate、update、rename、bind、repair 与 discard SHALL 使用 .xirang/records/ 内的文件名称作为记录唯一标识符，不再维护 explorationId 与 slug 的双重身份，也不引入记录修订号。CLI SHALL 保留格式化和结构化编辑能力；合法文件可由用户直接编写或编辑，读取时按当前内容校验，不依赖只有 CLI 才能更新的记录版本字段。CLI SHALL NOT 提供 consume、`record coverage` 或其兼容入口。Change 和 Build 均无需逐条提交原子细节的位置与摘录，不生成或核验 Record 覆盖文件、覆盖指纹或覆盖状态。

          Build 与 Change SHALL 使用独立的非空记录实例。条目 SHALL 显式包含 identity、nature、decision、content，结构只承载已确认目标；缺失状态不得默认 accepted，无法解析的格式须报错并保留文件，不自动迁移、删除或创建兼容副本。CLI SHALL 保留内部模型基准供 drift 检查，不将其作为普通命令回执。

          CLI 对活动 Record 的写操作（包含归档移动与 Candidate 成功后的条件清理）SHALL 共用互斥保护，竞争操作不得覆盖已成功的绑定或修订；竞争无法取得写权限时报告冲突、保持现有记录。操作结束后释放锁失败 SHALL 单独报告清理警告，不替换成功结果或原操作失败诊断；未能清理的锁继续阻止新的 CLI 写操作，直到确认没有写入者后清理。并发保证只适用于 Xirang CLI 操作，不处理外部编辑器或其他非 CLI 进程并发原地写入。

          Record 命令 SHALL 遵循 CLI 的结果与诊断通道：查询返回所请求的数据，无必要结果且无诊断的成功操作默认静默，JSON 仅返回 `{"success":true}`。以下静默均指默认模式，JSON 将必要结果放入 `data`，诊断放入 `diagnostics`。普通输出 SHALL 不暴露内部内容指纹、重复摘要或完整 baseline。

          - list SHALL 返回以文件名为身份的索引、识别记录所需的 context 及已绑定的 Change 名，不返回条目正文或 baseline；未绑定记录不报告 Change；空列表仍返回有效查询结果。
          - create 在生成文件名时 SHALL 返回该名称；rename 的目标名称由调用方给出，成功无额外结果时静默。
          - show SHALL 返回请求范围的完整当前内容；status SHALL 返回当前上下文状态与实际变化，validate SHALL 只报告问题；成功且无问题的 validate 静默。
          - update 默认成功静默；显式 --diff 返回本次差异。bind 与 discard 成功且无必要结果时静默。
          - 相关 drift SHALL 作为具体诊断报告，validate 的相关门禁失败时非零退出；JSON 诊断在 `diagnostics`，不回显整个记录。

          record update SHALL 接收本次变化：entries.upsert 的完整条目目标、entries.remove 的条目 identity、结构对象按语义 identity 的 upsert/withdraw 及 relatedIdentities 变化。未提及内容 SHALL 保持不变。结构 upsert SHALL 按字段合并：提供值替换，clear 中字段移除，未提供字段保留；parent: null 表示 Project Root。withdraw 表示撤回确认，removed: true 表示确认目标删除，两者不得混同。

          更新 SHALL 不要求 --source-version 或调用方记录修订号；CLI 校验当前输入、结构和上下文，用户确认授权由 Agent 协议承担。默认模式成功且无诊断、没有显式请求结果时 SHALL 静默；--diff SHALL 返回本次条目和结构差异，不附整份记录或 baseline。

          record update --diff SHALL 返回确定性差异：条目按 identity 分为 added、modified（完整 before/after）、removed（完整旧内容）；nature 与 decision 的变化包含于相应内容。结构按语义 identity 分为 added、modified、withdrawn；modified 按字段区分已确认字段修改、新字段补充与字段清除，保留适用 before/after。

          --diff SHALL 同时提供相对当前模型的结构推导结果：新增、修改、删除或一致。record validate --details SHALL 按需提供这些结构比较；未请求详情时只报告问题。差异不代表自然语言冲突判断。

          create、update 与 validate SHALL 对结构部分做确定性校验：Element Kind 与 Relationship Kind SHALL 存在于当前 Metamodel 或记录中未删除的 Kind；Element parent SHALL 解析到当前模型或记录中未删除的 Element，或按 Kind 规则为 Project Root；Relationship 两端 SHALL 解析到当前模型或记录中未删除的 Element；字段 SHALL 限于对应实体已声明的字段。已初始化工作区没有语义内容时，首次 Explore 可为首个 Change 创建、读取和更新确认记录，无须先 Build；与初始 Build 一样，结构引用只从记录自身解析。空基准可用于绑定；出现语义内容时须重判相关 drift，不能沿用旧依据。Validation SHALL 同时报告格式、文件身份、显式上下文关联与模型变化，不推断自然语言冲突或完备性；相关上下文变化 SHALL 阻止复用旧检查结论。存在而损坏的模型 SHALL 报错。

          record show <filename> --entry <identity> SHALL 支持重复 --entry，返回文件名与每个所选条目的完整 identity、nature、decision、content，不附无关条目、完整 baseline 或内部指纹。未知条目 SHALL 报错，不静默省略；不提供 --entry 时 SHALL 返回完整当前设计条目、structure、context 与相关元信息，读取不修改文件。

          `xirang record bind <filename> --change "<name>"` SHALL 将一份 Change-context Record 绑定到显式指定的活动 Change，不从 cwd 猜测目标，也不读取或修改该 Change 的制品。一份 Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定 SHALL 只记录归属，保留其余文件字节（包含注释与换行），不复制、移动或封存 Record，不检查覆盖，Record 保持活动并可继续 update。成功且无必要结果时静默。

          **格式修复。** 只对不能按当前格式读取的原记录提供 record repair <filename>。格式失败时交付来源、原因、已有可靠位置、模板获取方式、简短修复提示及命令用法。此入口允许取得原件及其摘要，无法解码时可取得原始字节。通过 stdin 提交的候选由调用者保留。正常回执不附修复材料。Agent 按权限提交完整候选而非增量补丁。CLI SHALL 在共同写锁内核对自取得原文以来文件未变，验证文件身份、上下文、格式、非空、结构引用及可核实的绑定、原确认内容、决策和历史基准一致，校验通过才在同目录原子替换。修复不自动刷新基准或接受 drift，不绕过普通更新的确认授权。无法机械判定的原意由 Agent 对照原文与用户裁定核实。普通设计变动仍走 update。

          非空 pending 条目足以建档；条目与结构均空则拒绝。不以 .xirang/framing/ 发现记录或提供兼容别名。

          JSON 模式下，需要完整记录、补丁或修复输入时，SHALL 接受命令支持的文件或管道负载；没有可读负载且只连接交互终端时直接报告缺失，不等候人工填写，不创建或改写记录。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 路径越界、名称不完全匹配、符号链接、未知操作、未知条目、无效结构、竞争或写入失败 SHALL 报错，不写目标或覆盖新内容。文件变化时据新内容重判；无法确定确认状态、绑定或历史基准时保留原件，交用户补足，不能以当前模型重建历史。未绑定可绑定，重复绑定同一 Change 幂等；另绑、非活动目标或 Build 绑定失败。合法记录仍可由用户编辑，Agent 仅用 CLI。改名保留内容身份与绑定，discard 后解除归属；绑定目标已失不阻止改名或丢弃。合法无模型可作空基准，损坏模型不可；锁清理失败的警告不取代操作结果。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 以Design Record Operations 的实际输入与结果判定。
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
          xirang validate --change <name> SHALL 完整执行只读 Change 校验，默认只报告问题，成功且无问题时静默。JSON 按一次调用交付成败、可用结果及诊断，批量包含已校验、通过和失败数，未识别对象不计入。--preview SHALL 显式请求当前 Semantic Model 与 Expected Semantic Model 的差异预览，文本或 JSON 提供实体级 summary 与 concise entries，不创建展示文件。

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
            - CLI 在 `data` 返回 `id`、`title`、`valid`、实体级 `summary`、以 entity kind 和稳定 identity 表达的 concise `entries`；compiler 警告与错误进入 `diagnostics`

          - **获取稳定 Change 列表 JSON**

            - 用户或 Agent 运行 `xirang list --json`
            - CLI 在 `data.changes` 返回列表，每项保留 `name`、task、last-modified、status 与 Quality 记录可用性，并增加 compiler-derived `title` 和 `deltaCount`

          - **获取详细 Change 文本列表**

            - 用户运行 `xirang list --long`
            - 每个活动 Change 的文本结果包含 title、实体级 Delta 数量与 task status

          - **列出 Change Delta 数量**

            - 用户或 Agent 请求包含 Delta 数量的 Change 列表
            - `deltaCount` 等于 compiler diff 的实体级 `summary.total`

          - **Change 编译失败**

            - 四分区 Semantic Delta 无法形成有效 Expected Semantic Model
            - `show` 非零退出并按所选模式返回诊断，且消费者不得将返回的 `entries` 视为有效目标状态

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
        body: Record JSON SHALL 以 `success` 表达本次调用结果，`data` 仅编码请求的数据或必要交付结果，警告与错误在同一对象的 `diagnostics` 中。无结果、无诊断的成功仅返回 `{"success":true}`，失败非零退出。必要的创建文件名正常返回，普通回执不暴露内部来源或目标指纹；选择读取与完整读取各自保留所请求的全部内容。
        acceptanceCases: []
      - name: 核对记录的已确认结构
        body: CLI SHALL 在顶层 Change 校验中将每份绑定 Record 的已确认结构与完整 Expected Semantic Model 比对，在 Candidate 校验中将 Build 来源快照的已确认结构与 Candidate 比对。只核对已声明对象及字段，确认删除要求目标不存在。冲突须指出来源、对象和字段，阻止对应校验通过。无记录时跳过该项。自然语言的落实由 Agent 判断。核对为只读操作，不写证明文件或维护覆盖状态。绑定清单与 `record status` 的上下文变化判断独立可用。
        acceptanceCases: []
  element:element-contract:
    declaration:
      identity: element-contract
      kind: element
      parent: hierarchical-elements
      title: Element Contract
      definition: Element Contract 定义 Element 在一个确定模型状态中、其自身抽象层级上的完整规范性语义。它以该模型状态自身为视角，描述 Element 承担的职责、提供的保证、遵循的约束与表现的行为，只包含在该状态下成立的语义，不包含相对于其他模型状态的变更叙述。
    sections:
      - name: 只表达当前模型状态
        body: Element Contract SHALL 只包含其所在模型状态下成立的规范性语义，SHALL NOT 保留新增、修改、删除或历史过程叙述。某项语义不再属于目标状态时，更新后的 Contract 直接不再包含它，也不写「已删除」之类的说明；变化过程由 Change 承载。
        acceptanceCases: []
      - name: 使用规范 Contract 结构
        body: |-
          Element Contract 正文 SHALL 仅包含 `## Specification`，其下只以 `### Section:` 与 `#### Acceptance Case:` 构成结构；Element 的完整描述性概念语义由 Declaration Definition 承载。正文包含 Specification 之外的结构内容时，CLI SHALL 报告验证错误。Section 正文内部不受载体、结构或子标题形式限制。

          Section identity 由宿主 Element identity 与 Section 标题共同确定：Element 内使用标题，跨模型全局寻址使用 `<element identity>#<title>`，Semantic Delta 据此唯一定位目标 Section。Formal 与 Delta SHALL 按相同 Markdown 结构读取同一 Section 及其 Acceptance Cases；注释、围栏等字面示例不产生结构。写入后回读的结构与预览一致，Formal 正文保留作者的 Markdown 原文。
        acceptanceCases: []
      - name: 完整表达自身抽象层级语义
        body: |-
          Element Contract SHALL 完整表达宿主 Element 在自身抽象层级承担的职责、保证、约束与行为，明确决定本层结果的适用条件和重要例外：用户或 Agent 无需读取 children Contracts，即可理解并判断该 Element 在本层的规范承诺。Contract MAY 表达由 children 进一步精化或共同实现的语义，父子 Elements 在各自层级相互覆盖是允许的；父 Contract 保留本层完整承诺而不逐项复制 children，children 表达各自的精化，而不用于补充父层遗漏的语义。完整性以能判别本层承诺是否兑现为准，无须将实现流程逐步写成代码或伪代码。

          属于 business-specification Contract 时，SHALL 以业务规格标准的固定容器承载各类细节，使未撰写的业务目标、范围边界、边界值与异常或适用的 +N 大点可从缺失的容器直接识别。通用概念与组织性 Contract 不因具有 Contract 而强制适用 4+N；Root 的层级位置不决定格式适用性。
        acceptanceCases: []
      - name: 承诺随机制表达
        body: |-
          Element Contract SHALL 以机制或规则体表达承诺：每项承诺写在产生它的机制中，Contract 不是相互独立的 SHALL 条目清单。该要求适用于全部 Element Contract，与 contractFormat 无关；business-specification 的 4+N 是它在业务规格上的特化。

          对话中的例子用于理解和澄清设计，可以尚无答案，不必全部进入模型。规则 Section SHALL 只写机制及其承诺，不穿插说明性例子；需要保留的具体验收场景只写成 `Key Acceptance Cases` 中的 Acceptance Case，不另设 Cases Section。业务规格须有验收区；普通 Contract 可有可无。每个验收案例的结果必须有本 Contract 的适用规则为依据，并有信息增量：保留用户确认的具体情形、消除歧义或钉住关键路径、边界。结果需跨多条规则才能推出，不是排除它的理由。

          CLI 只校验结构，不判断可推导性与信息增量；这两项由撰写 Contract 的 Build、Propose 与 Snack 判断，并由 Build 的独立语义审查复核。
        acceptanceCases: []
  element:element-declaration:
    declaration:
      identity: element-declaration
      kind: element
      parent: hierarchical-elements
      title: Element Declaration
      definition: Element Declaration 定义 Element 在 Semantic Model 中的稳定结构身份与完整概念语义；它以 identity、kind、parent、title 和 definition 声明该 Element 是什么、为何独立存在及其抽象边界，但不承载属于 Element Contract 的职责、保证、约束或行为。
    sections:
      - name: 由 Frontmatter 承载
        body: |-
          Element Declaration SHALL 由 Element Markdown 单元的 frontmatter 承载。

          - **解析 Element 单元**

            - CLI 加载一个 Element Markdown 单元
            - 它从 frontmatter 读取 Declaration
        acceptanceCases: []
      - name: 声明稳定 Element Identity
        body: |-
          Element Declaration SHALL 声明稳定 `identity`；Element 改变 Kind、Definition 或层级位置时该 identity SHALL 继续指向同一 Element。

          - **Element 改变位置**

            - 一个 Element 移动到新的父 Element
            - Element identity 保持不变
        acceptanceCases: []
      - name: 声明 Element Kind
        body: |-
          Element Declaration SHALL 以 `kind` 引用 Metamodel 声明的 Element Kind。

          - **验证 Element Kind**

            - Declaration 引用一个 Kind
            - 该 Kind 在 Metamodel 中存在
        acceptanceCases: []
      - name: 声明作者表述
        body: |-
          Element Declaration SHALL 声明 `title` 与作者定义的非空 `definition`；Definition SHALL 在 Element 自身抽象层级完整表达该 Element 是什么、为何独立存在、包含与排除什么，以及消除歧义所需的 parent、children 与 siblings 边界。

          - **查询 Element**

            - CLI 或 Agent 查询一个 Element
            - Declaration 返回完整 title 与 Definition，使其无需从 Contract 或实现反推该 Element 的概念身份和边界
        acceptanceCases: []
      - name: 声明层级位置
        body: |-
          Element Declaration SHALL 以引用 Element identity 的 `parent` 声明层级位置；Project Root SHALL 使用 `parent: null`。

          - **声明非根 Element**

            - Element 不是 Project Root
            - parent 引用其直接父 Element identity
        acceptanceCases: []
      - name: 保持 Definition 为稳定概念语义
        body: |-
          Definition SHALL 描述 Element 的稳定目标概念，SHALL NOT 包含规范义务、Acceptance Case、验收条件、实现路径、代码结构、Change 动机或历史，也 SHALL NOT 通过机械拼接相邻 Elements 的 Definitions 形成。

          - **编写 Element Definition**

            - Agent 创建或修改一个 Element Declaration
            - Definition 只表达该 Element 的概念身份和边界，规范性承诺仍由 Element Contract 表达
        acceptanceCases: []
      - name: 只持久化 Definition
        body: |-
          Element Declaration SHALL 只以 `definition` 持久化作者概念表述，SHALL NOT 持久化 `summary` 或任何 Definition excerpt。

          - **加载 Legacy Declaration**

            - 当前 Semantic Model、Candidate 或活动 Change 中的 Element Declaration 使用 `summary`
            - CLI 返回明确的 legacy field ERROR，且不静默忽略、回退或改写该字段
        acceptanceCases: []
  element:element-kind:
    declaration:
      identity: element-kind
      kind: element
      parent: metamodel
      title: Element Kind
      definition: Element Kind 是 Metamodel 中声明用于表达 Hierarchical Elements 的语义记法类别。每个 Element Kind 具有稳定 identity，可为所有实例定义共享语义；Kind 的变化影响不限于自身，目标 Metamodel 必须与 Element Declarations 和 Relationships 联合理解。
    sections:
      - name: Element Kind 声明
        body: |-
          Metamodel SHALL 声明用于表达 Hierarchical Elements 的 Element Kinds，并可为每种 Kind 定义其所有实例共享的语义。

          - **Kind 共享语义**

            - 多个 Element 声明同一 Element Kind
            - 该 Kind 的共享语义适用于其全部实例

          - **Kind identity 稳定**

            - 相同 identity 的 Kind 跨模型状态出现
            - 表示同一个 Kind，其共享语义可以发生改变
            - Kind identity 变化表示旧 Kind 与新 Kind，而不是同一个 Kind 的名称变化
        acceptanceCases: []
      - name: 业务规格 Contract 格式声明
        body: |-
          Element Kind MAY 声明 `contractFormat: business-specification`，此时 SHALL 同时声明 `contract: required`，全部实例 SHALL 使用业务规格 4+N 结构。未声明格式的 Kind 保持通用 Contract 结构。

          格式声明 SHALL 随 Kind 的目标内容参与解析、序列化和 Semantic Delta 应用；其变更影响 Expected Semantic Model 中的全部实例，不限于本次有 Element Delta 的实例。CLI SHALL 拒绝未知格式。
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

          未给 identity 且未带 `--all` 时，命令 SHALL 只输出改动索引，不输出任何 Declaration、Contract、Kind 或 View 正文：

          - 每个被改动对象一行，含 entity type、identity 与操作
          - Element 行另列 Declaration 被改动的字段名，以及被改动 Section 的标题与操作，ADDED、MODIFIED、REMOVED 分别以 `+`、`~`、`-` 标记
          - Relationship 行列出完整的 source、kind、target 与操作；Relationship 的 identity 即其全部内容，索引中已完整

          索引不输出条目计数；有无改动只以条目列表是否为空判断。Delta 为空（包括只有 `.delta-noop` 标记）时，索引 SHALL 不含任何条目并以零退出：文本输出说明没有改动条目，JSON 的 `data.entries` 为空数组。

          给出一个或多个 identity 时，命令 SHALL 只输出这些对象，按参数顺序呈现。参数可以是 Element、Element Kind、Relationship Kind 或 Authored View 的 identity；Relationship 不作为参数，其完整内容已在索引中。所选对象未被 Delta 改动时，输出其期望状态的完整内容并标明未改动。

          Element 的输出 SHALL 包含：

          - Declaration：kind、parent、title、definition 的期望值；被改动的字段以当前到期望的行级 diff 呈现；并列出期望状态下的 parent 与 children identities
          - Contract：按期望顺序列出全部 Section。ADDED Section 给出全文；MODIFIED Section 给出带完整上下文的 unified diff，未变行只出现一次，`-` 行为当前内容、`+` 行为期望内容；未改动 Section 给出全文并标明未改动；REMOVED Section 列在期望 Section 之后，以 `-` 行给出当前原文

          REMOVED Element SHALL 以 `-` 行给出其当前 Declaration 与 Contract。Element Kind 与 Authored View 给出期望内容，MODIFIED 部分以 diff 呈现，REMOVED 以 `-` 行给出当前内容。

          `--all` SHALL 输出全部被改动对象的上述内容，等价于依次给出索引中的全部对象；Relationship 仍以三元组与操作呈现。

          默认输出 SHALL 为供阅读的 Markdown 文本；`--json` SHALL 在 `data` 表达同一信息：entries（entity、identity、operation；Element 的 Declaration 字段与各 Section 的 title、operation 及当前与期望全文）。JSON 以当前与期望全文表达改动，不内嵌 diff 文本。文本输出中的差异 SHALL 按字段与 Section 的原值比较，不在比较前裁剪或规范化空白：当前值与期望值不同（包括仅末尾空白不同）时出现对应的 `-`/`+` 行，期望值保留其末尾空白。命令帮助只说明调用方式与参数：`<change>`、`[identities...]`、`--all` 与 `--json`；shell 补全 SHALL 对 `<change>` 位置参数补全活动 Change。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: Delta 记法、operation、identity 冲突、目标校验错误或正式模型损坏时 SHALL 非零退出，按所选模式提供诊断，不输出期望内容或索引。Change 不存在或非活动时同样失败并给出可用 Change。`--all` 与 identity 互斥。同时存在多种同名实体时列出候选，要求 `<entity>:<identity>` 限定。当前与期望模型均无该对象时指出 identity。这些选择错误均非零退出，不返回其他对象的部分结果。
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
              - 文本输出说明没有改动条目，`--json` 输出 `data.entries: []`，均以零退出，不输出计数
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
              - 文本输出对该字段给出 `-` 当前行与 `+` 期望行，期望行保留两个末尾空格；JSON 的当前与期望值同样不同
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

          Explore SHALL 在入口运行 `xirang record list` 发现当前记录。首次接手、恢复或输出 Summary 前取得必要的完整当前记录；无法确认状态或发生相关 drift 时重新获取依据。普通讨论按需读取条目，复用当前内容，不在每次局部更新前机械重读；需要核对更新时检查 CLI 返回的差异。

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
          Agent SHALL 区分用户意图、候选方案、明确路线要求与技术事实。用户可只表达意图、只提出路线或混合表达。Agent 负责理解现状、问题、目标及约束，从适用的项目背景、当前 Hook、所引用的指导或其他项目依据识别相关要求，按各自作用域使用。对抽象要求，结合项目性质、行业惯例、技术约束与失败后果主动提出相称的保障与验证方式。

          影响问题定义、方案选择或结果判断的事实先查证；按已表达偏好和要求、已确认约束或常见做法可合理确定的默认值自行补全，在下一次回复中附依据呈现，可批量说明。实质取舍及超出依据的保障交用户裁决，说明疑点、后果与推荐，一次一问并等待。已表达的要求不重复询问，不采用固定问卷。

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
      definition: 从 Project Root 开始、按项目需要逐层精化的项目抽象结构。每个 Element 表达项目在某一抽象层级上可独立理解的语义单元，父 Element 表达较高层抽象，子 Element 对其进一步精化。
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

          模型按项目需要逐层精化，层级语义不预设固定层数上限，也不保证极端深度下的可用性。满足适用 Metamodel 约束的正常多层结构 SHALL 通过 containment validation；层级查询按请求范围完整返回父子关系和各 Element 的深度。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 多层结构的校验与查询 SHALL 保持一致。
        acceptanceCases:
          - name: 多层精化合法
            body: 模型使用正常多层 single-parent nesting 且满足全部可选 Metamodel constraints，containment validation SHALL 通过。`xirang arch outline --format json` SHALL 对层级投影中的各 Element 返回 parent、children 与 depth；`xirang arch snapshot` SHALL 以嵌套树完整呈现模型中的各层 Element。
  element:implementation-first-path:
    declaration:
      identity: implementation-first-path
      kind: element
      parent: change-formation
      title: Implementation-first Path
      definition: Implementation-first Path 是 Change Formation 的路径之一：从已发生的项目实现出发，再形成完整 Change。该路径通过 Snack 对照 Semantic Model 与实现证据，形成完整 Change。
    sections:
      - name: 形成完整 Change
        body: Implementation-first Path SHALL 以已经发生的项目实现为起点。Snack 对照 Semantic Model 与实现证据识别影响，经必要审查与确认形成完整的 Semantic Delta 和适用的 Change Plan，标明实现先行。Plan 说明意图与决策，不为已有实现生成执行任务清单。
        acceptanceCases: []
      - name: 移交验证与收束
        body: 形成完整 Change 后，Implementation-first Path SHALL 按用户决定移交：可明确跳过独立 Review 直接交付归档，也可由 Apply 对照 Change 组织独立整体 Review 并处理发现。进入 Apply 时从覆盖已有实现的基线开始，按需跟踪后续修正，不重做已有实现。用户也可继续开发，按新的实现证据再次调和。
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
  element:list-command:
    declaration:
      identity: list-command
      kind: capability-specification
      parent: deterministic-operations
      title: List Command
      definition: List Command 定义 `xirang list` 的行为：扫描活动 changes，统计任务完成度，并支持 `--json`（含 qualityStatus）、`--long` 与 `--sort` 输出；它只表达当前 active-change 表面，不提供 Contract 扫描或 Contract JSON listing。
    sections:
      - name: Scope and Non-goals
        body: list SHALL 仅扫描 .xirang/changes/ 活动目录，排除 archive/，默认与 --changes 等价，不扫描 Contract。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          默认表格 SHALL 展示名称与任务进度，--long 含标题、差量数量和任务状态。默认最近修改排序，--sort name 按名称，结果确定。沿用顶层 Goals 口径，不把修正或子项加入分母。totalTasks 包含跳过，completedTasks 仅统计 [x]，跳过单列 skippedTasks；有目标且无待办即处置完毕，不能声称跳过已完成；无任务仍为 No tasks。仅列修正的 Snack 以无普通目标呈现，JSON 的 `status` 为 `no-goals`，不误报没有工作或已经完成。两组详情由 status 提供。

          JSON 的 `data.changes` 各项中的 `qualityStatus` SHALL 仅表示活动 Quality 记录是否存在且可读。缺记录为 `MISSING`，存在且有效为 `PRESENT`。不读取 Exchange，不以提交与工作区比较得出质量结论。记录版本不符或损坏时明确诊断，不能当作缺失。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 活动列表为空 SHALL 显示 No active changes found.；缺 changes 目录退出 1 并指引 setup。缺 tasks.md 仍列该 Change；格式错误明确诊断，不能按缺文件处理。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 以List Command 的实际输入与结果判定。
        acceptanceCases:
          - name: 目标进度和质量分离
            body: G1 完成、G2 合法跳过、有待办 R1，目标总数 2、完成 1、跳过 1；无 Quality 时 qualityStatus 为 MISSING，status 查询仍能看到待办修正。
          - name: 仅归档
            body: 只有 archive/ 时列表为空；缺 tasks.md 的活动项仍显示 No tasks。
          - name: 仅有修正
            body: 已标记的 Snack 只列待办 R1。列表显示没有普通目标，目标总数、已完成与已跳过均为零，任务格式合法；`status` 仍报告一项待办修正。
          - name: 仅有实施基线
            body: "有合法基线且尚无独立评价，`list --json` 报 `qualityStatus: PRESENT`。导入评价、实施 HEAD 前进后仍为 `PRESENT`。记录损坏时报告具体问题。"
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
      kind: capability-specification
      parent: interaction-surfaces
      title: Neovim
      definition: Neovim 是面向 Xirang 用户的编辑器内文本交互界面，独立建模以承载在 Neovim 中审阅活动 Change 的交互职责。它包含 Change Delta 文件的模型前后对比、Change Plan 阅读及返回源文件编辑的导航；不负责 Semantic Delta 编译、模型持久化或 Web 的图形化浏览，也不构成规范性语义来源。它与提供确定性操作的 CLI、提供浏览器可视化浏览的 Web 相区别。
    sections:
      - name: Scope and Non-goals
        body: Neovim SHALL 为活动 Change 提供编辑器内的文本审阅、源文件导航与授权的目标微调，不负责编译，不将投影直接写成正式模型。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Neovim SHALL 为一个活动 Change 提供独立审阅 tab 与不影响全局 quickfix 列表的左侧文件列表。列表 SHALL 按 Delta 分区分组且可展开，列出 Change 中实际存在的全部 Delta 文件，并列出实际存在的 `proposal.md`、`design.md` 与 `tasks.md`。用户 SHALL 可通过 `<Tab>` 与 `<S-Tab>` 在列表条目间切换。

          - Delta 文件按 `elements/`、`metamodel/`、`relationships/` 与 `views/` 分组。
          - Plan 文件作为 Change 专属条目呈现，不混入全局 quickfix 或 Change 之外的内容。

          Neovim SHALL 将 Delta 源文件对应的模型内容呈现为左右两栏：左侧是当前 Semantic Model 对应的完整内容且只读，右侧是应用整个 Change 后 Expected Semantic Model 对应的完整内容且可编辑，并自动执行文本 diff。两侧 SHALL 使用一致的展示规范化。Delta 文件自身的差量内容 SHALL NOT 被误作完整目标模型内容。Plan 文件 SHALL 单栏只读呈现。

          - Relationship Delta 文件与其它 Delta 文件使用相同对比方式；关系文件包含多条操作时，两侧呈现对应的完整关系容器。
          - ADDED 对象的当前侧为空，REMOVED 对象的目标侧为空。
          - Expected Semantic Model 使用 Neovim 内存缓冲区承载编辑；临时投影不直接覆盖 Delta 源文件，Formal Semantic Model 不接受写入。

          选择、审阅和写回 SHALL 分别通过 `list`、`show --review` 与 `delta writeback` 的 JSON 模式执行。每次解析一个完整 stdout 对象，按退出码与 success 判断调用结果。选择读取 `data.changes`，审阅读取 `data` 中完整模型与 Plan，写回通过标准输入提交完整目标。

          用户 SHALL 能从审阅条目跳转至对应的真实 Change 源文件编辑。Change 源文件保存或当前 Semantic Model 变化后，Neovim SHALL 自动重新取得审阅投影并更新文件列表与对比内容。通过右侧 Expected Semantic Model 保存成功后，Neovim SHALL 在现有审阅 tab 内刷新投影，并保留当前 Delta 源文件、焦点窗格、左右光标与视口位置、列表展开状态及宽度；重新呈现后的光标位置 SHALL 限制在有效范围内。跳转目标是真实 Delta 或 Plan 文件。较早开始的异步投影不得覆盖较新的结果。

          保存右侧完整目标时，CLI 将受支持的 definition 和 Contract Section 修改写回对应 Delta；新增、修改、删除分别表达为 ADDED、MODIFIED、REMOVED，改名为旧标题移除和新标题新增。写回成功无需 data；存在 `data.ignoredChanges` 时在 status bar 报告忽略字段。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 查询失败或缺少必要投影时 SHALL 显示具体失败，不使用部分内容。首次无效不创建审阅 tab，仅在消息区提示；已打开后无效则撤下过期对比并提示。非零退出时从统一结果的 `diagnostics` 取得原因。写回被拒绝或无法确认成功时保留右侧草稿供重试，不以旧投影覆盖。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、操作与可观察结果验收。
        acceptanceCases:
          - name: 修改 Definition
            body: |-
              - 用户修改可见 Element 的 `definition` 并保存
              - CLI 将完整目标 Definition 写回对应的 Element Declaration `MODIFIED` Entry
          - name: 微调或删除 Section 内容
            body: |-
              - 用户修改 Section 正文、Acceptance Cases 或删除 Section 中部分内容并保存
              - CLI 将该 Section 写为 `MODIFIED`
          - name: 增加、删除或改名 Section
            body: |-
              - 用户新增完整 Section、删除整个 Section，或修改现有 Section 标题并保存
              - 新 Section 写为 `ADDED`，删除的 Section 写为 `REMOVED`，标题修改写为旧 Section `REMOVED` 与新标题 Section `ADDED`
          - name: 混合支持与不支持编辑
            body: |-
              - 用户同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
              - CLI 保存支持的修改，忽略其它修改
              - Neovim 在 status bar 提示被忽略的修改，成功刷新后显示 CLI 接受的目标内容
          - name: 保存无效目标
            body: |-
              - CLI 拒绝写回并返回错误诊断
              - Neovim 保留用户的右侧草稿，左侧仍不可编辑
          - name: 刷新先后与无效输入
            body: 同一 Change 连续更新，较晚启动的投影先完成。早请求随后返回不得覆盖它。再次刷新发现目标无效时撤下过期对比并提示，保留未保存草稿；首次即无效时不创建审阅 tab。
          - name: 无数据写回与视图状态
            body: 退出 0 且 stdout 是 `{"success":true}`，在原 tab 刷新接受的投影。保留文件、窗格、左右光标与视口、展开状态和列表宽度，缩短的内容将光标限制在有效范围。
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
        body: Optimizer SHALL 按具体代码证据、行为保持依据、实际收益、成本风险与可执行的验证方法选择改进。遵守用户的范围、预算、收益及停止条件。无法证明收益时暂缓，没有新证据或实质进展的重复尝试应停止并说明处理结果。
        acceptanceCases: []
      - name: 语义变化形成新 Change
        body: 改变目标语义的改进建议 SHALL 交回主 Agent，采纳时形成新的 Change。当前实现已经偏离本次意图或目标承诺时，按本次 Change 的发现处理。
        acceptanceCases: []
      - name: 无需继续优化时完成
        body: 主 Agent SHALL 导入每次实际交付，按结果、风险与预期价值决定继续或结束。确未执行时记录简短理由。只读或没有保留改动的工作仍有实际交付。优化结束时，主 Agent 对累计保留改动判断验证及独立复审需要。默认影响关键路径、改变多个入口或持久数据依赖的机制、风险重大或行为保持仍有明显不确定性时独立复审；影响明确、风险低且验证充分时可依靠已有证据。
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
        body: Optimizer SHALL 从主 Agent 指定的原始项目根、Change 名和编号取得 Opt Context，进入它指明的实施检出。独立读取 Change Plan、目标语义、实际代码、项目证据与相关优化交付，不读取 Review 评价，不把其他 Agent 的判断当作事实。委派无效或范围有歧义时，报告主 Agent，保持实现不变。
        acceptanceCases: []
      - name: 交付结构化 Optimization 结论
        body: Optimizer SHALL 在本次 Exchange 交付完整结果，只向主 Agent 返回文件位置与简短摘要。受托改进时对实际保留内容、收益、行为保持依据、分项提交、验证结果及遗留事项负责；只读时说明值得考虑的机会和依据。两者都给出后续建议，由主 Agent 决定投入、验证和独立复审。
        acceptanceCases: []
      - name: 在委托范围内修改并测试
        body: Optimizer SHALL 在授权内自主调查、选择并完成有证据支持的改进。可追踪实现和测试的实际依赖，按需新增、删除、移动或修改相关实现和测试。先建立行为证据，改动后运行相关局部测试，按项目提交指导为每项保留的独立改进创建提交。写入还包括本次 Exchange 中的交付与自己的工作资料。只读时只允许写入这些本地资料。
        acceptanceCases: []
      - name: 保存进展并可靠恢复
        body: 接续中断工作时，Optimizer SHALL 依据主 Agent 的明确恢复指示，按原编号和授权核对 Git、工作区与已有证据，保留可信进展，重新核实未完成或证据失效的工作。任何执行者都须保护与本次优化无关的工作和历史。归属或恢复不确定时暂停相关工作并报告具体证据。
        acceptanceCases: []
      - name: 负责问题分流与取舍
        body: Optimizer SHALL 处理自己引入的问题，局部修复或撤销并验证。优化前的缺陷、契约冲突和范围外有价值的发现附事实、影响和建议交回主 Agent。优化权限不包括改变目标或顺手修复既有缺陷。继续推进不受影响的工作。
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
          Post-propose Validation SHALL 在确定性校验前按适用范围将 change-local Contracts、`proposal.md`、`design.md`、Semantic Delta 与存在的 `tasks.md` 联合对照各阶段取得的用户确认；不得仅以制品互相一致代替来源忠实性。复核 SHALL 检查修订决定在目标态中的每一处出现，包括 Delta 未改动的 Contract 文字；只有 Plan 保留准确的历史描述。已确认来源能确定修正方式时 SHALL 自行修正；属于共享决策分级中的用户裁决时 SHALL 呈现全部发现，一次请求一个决策并等待确认。既定范围内细节 MAY 在完成时披露，但不得借此大量扩写设计。新确认的行为及推导补充的可观察保证 SHALL 贯穿 Delta 与 Plan，不只藏于 design 或 tasks。复核 SHALL 确认 design.md 写明关键路径保证及各自的验证方式，缺失时补写。

          复核 SHALL 检查两段覆盖：已采纳且适用的记录内容到目标语义，以及采用 Goals 时需实施的目标语义到 `tasks.md` 的目标归属。第一段 SHALL 按性质、决策状态与适用性筛选规范内容，直接核对条件、数值、例子、反例、时序与例外的目标语义；影响目标的 pending 决策先解决，excluded 与 informative 不强造 Contract。第二段 SHALL 检查本 Change Semantic Delta 中需要实现的每个 Section 都由交付它的未跳过目标引用，且未跳过任务的 Verify 与适用的 Contract 一致，不比它更窄、更宽或与之矛盾；不逐项假设单个结果出错再要求 Verify 单独判出，也不提前要求文件、命令、测试动作或逐项 executable Check。对覆盖警告 SHALL 依据任务指导核实当前是否缺少必要工作。真实遗漏补齐任务与引用；无需实施的未引用 Section 逐项列名并在审阅时说明原因。用户取消目标时核对取消范围与目标语义；仅跳过部分验证时核对剩余依据。无法确定承诺是否继续时须请用户裁决。引用存在不证明归属正确或 Verify 一致；双方共同遗漏的确认细节仍阻塞完成。缺失行为先补 Contract，再调整 Plan；未决意图交由用户裁决。

          修订时 SHALL 核对取消决定、保留的历史依据与修订后的目标是否一致。跳过项的原引用和 Verify 描述取消前的工作，不按现行承诺改写或计入覆盖。对没有 Goals 的 `implementation-first` Change，核对实际改进与仍需处理的修正，不要求当前目标归属到任务。

          - **检测到矛盾时自行修正**
            - 当前任务目标或 Verify 与 change-local 目标语义冲突，或比所引 Contract 更窄、更宽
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
            - 所需 Section 只由不交付它的目标引用，或只有跳过任务的历史引用
            - SHALL 让交付它的未跳过目标引用，保留跳过项的历史依据

          - **目标到任务存在遗漏**
            - 采用 Goals 时，需要实现的 Section 没有交付它的未跳过目标
            - SHALL 新增或调整目标并引用该 Section，不在任务内另造规范语义

          - **未被引用的 Delta Section**
            - 确定性校验报出某个 MODIFIED Section 没有未跳过的目标引用
            - 该 Section 需要实现时，SHALL 由交付它的目标引用，没有这样的目标时新增目标；只澄清措辞时，SHALL 在审阅中说明无需实现的原因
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
          息壤 SHALL 提供确定的 CLI 入口与生成的 Agent 工作流。通常由 Agent 形成 Change、落实目标并依据可复现证据和独立评价判断实施结果。每项改进的关键路径须成立。通过 Apply 完成实施时，除非用户明确要求跳过，须取得对完整 Change 的独立评价；主 Agent 负责解决已证实的偏差，确认必要验证成立。

          用户掌握收束授权。用户知悉未完成工作与审查情况后也可选择直接交付。交付以一次归档校验并应用 Semantic Delta、封存 Change；放弃只封存，不应用 Delta。归档结果不证明实施或审查完成。CLI 的旧版本用法不保证在新版本中继续可用，允许用户与 Agent 协作完成升级适配。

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
      - name: CLI 与运行时 Agent 的分工
        body: |-
          息壤 SHALL 在设计和实现 CLI 能力时，先判断运行时 Agent 能否利用已有信息与工具完成任务，再根据可核实的可靠性或效率收益判断程序化实现是否值得维护。CLI 提供可复现的事实、权威信息的获取途径和必要操作，负责适用的身份、权限、有效性、并发与原子写入保障。运行时 Agent 在授权范围内取得上下文、判断意图、选择方法并验证结果。原意或历史依据无法可靠确定时，保留原件并请用户裁决。

          验证 SHALL 区分程序保证与协作结果。实现须忠实于目标模型的全部规范性语义。程序保证按其适用条件和要求核实，工作流从实际入口查到要求的结果；仅凭最终结果不能判定过程约束是否满足。验证投入与产品承诺分别确定。交给 Agent 的判断以实际任务中能否取得所需信息、保留原意、完成任务或在依据不足时停下询问为准。评估效率时须计入工具调用、交互和返工。
        acceptanceCases: []
  element:proposal-document:
    declaration:
      identity: proposal-document
      kind: element
      parent: change-plan
      title: Proposal Document
      definition: Proposal Document 是 Change Plan 中说明为何发起 Change 及其范围与影响面的文档。它帮助用户审查 Change 的动机与边界，不独立定义目标语义。
    sections:
      - name: Proposal 说明动机与范围
        body: |-
          proposal.md SHALL 说明为何发起 Change 及其范围与影响面。

          - **撰写 Proposal**

            - 形成 Change Plan
            - proposal.md 记录 Change 的动机、范围与影响面

          - **Proposal 不定义目标语义**

            - Change Plan 与 Semantic Delta 冲突
            - 以 Semantic Delta 为准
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
          Propose SHALL 以 Semantic Delta 表达 Change 的完整目标语义。

          - **目标设计已明确**

            - Agent 编译目标状态
            - Delta 完整表达新增、修改或移除的语义

          首个 Change 的语义基准为空时，Propose SHALL 以空基准编译全部目标单元，建模时包含项目选定的 Kind、唯一根以及目标所需的其他单元。修改或移除已有 Section 时核对其 Formal 原文；新增 Element 或 Section 的目标来自已确认设计，不要求从 Formal 读到尚不存在的对象。只读审阅不写入正式模型；不得用空基准替代损坏的已有模型。
        acceptanceCases: []
      - name: 编写完整 Change Plan
        body: |-
          Propose SHALL 以 Change Plan 分别解释意图与范围、关键方案决策、待完成目标及验证方向，而不以任务重新定义目标语义。`proposal.md` SHALL 表达动机、范围和语义来源影响；`design.md` SHALL 表达关键决策、理由、取舍与实际风险及对策，意图先行时写明各项改进的关键路径保证与验证方式，可保留用户确认的技术落点；为待实施工作起草的 `tasks.md` SHALL 用于与用户对齐实施目标和应验证的行为、边界及可观察结果。修订已有 Change 时保留适用的任务进度、修正和用户处置。用户跳过会使目标承诺落空时，按裁决修订目标，使其与实际实现一致；跳过任务的原引用和验证方向保留作历史。Propose SHALL NOT 预先猜测具体待修改的代码或测试文件、执行命令与一般技术实施顺序；用户明确要求的次序 SHALL 保留在 Plan 中。

          修订 `implementation-first` Change 时，Propose SHALL 直接核对已有实现的改进与目标语义。没有普通目标时，保持任务文件缺省或仅列修正，不为已有实现补编目标。
        acceptanceCases: []
      - name: 完成 Formation 审查与确认
        body: |-
          Propose SHALL 在新建或复杂修订时默认连续编写完整 Change 后集中交用户审阅，用户明确要求交互推进时才 SHALL 按一项机制及其目标、验证方向分段展示实际草稿，听取反馈并继续；不按制品、Element 数量或写作依赖机械设置审阅轮次。无论模式，遇到影响当前目标的重大缺口 SHALL 先说明选项与理由、等待用户裁决；批量模式不授予猜测决策的权力。普通 Change SHALL NOT 设置用户接受整份 Change 的单独动作；用户审阅与反馈修订 Change，是否开始实现由用户的实施请求与 Apply 入口依据决定。同一 Change 的授权已达 Apply 且允许继续实施时：Propose 形成完整 Change 后呈现 Change 摘要即进入 Apply，不再停下等待集中审阅，用户可随时叫停；该摘要仍按审阅披露规则说明 Propose 自行补充的内容及其依据和制品位置，以及影响用户判断的警告、证据缺口与适用性例外，这些说明不阻塞进入 Apply；影响当前目标、需要用户裁决的缺口仍先停下等待。

          新建或复杂修订 SHALL 对照确认来源检查完整机制、制品一致性和适用边界/竞争序列，不以制品互相一致或 CLI 通过代替语义判断。新确认的决策及允许自主处理的可观察细节 SHALL 贯穿 Delta 与 Plan；推导内容不得写回为用户确认。影响当前目标的未决问题阻塞完成。

          草稿审阅 SHALL 呈现全部结构变化及其理由和语义影响，区分语义保留的组织调整与真正改变或移除承诺；用户确认不替代 Agent 对结构合理性和目标表达完整性的判断。该审阅不以逐 Element、逐层或逐 Section 审批为固定流程。

          Propose SHALL 交付与确认意图一致、可进入实施的 Change。形成就绪不等于落实项目；本阶段不实施项目、不把 Delta 应用于正式模型，也不关闭 Change。
        acceptanceCases: []
      - name: 遵循共享 Contract 语义
        body: Propose SHALL 以完整目标模型联合审视受影响 Elements 的 Declaration、Contract 和关系，覆盖承接或细化原有语义的 Elements。Contract 在宿主层级完整表达保证；按可独立演进的机制或规则体划分 Section，以 Section 为 Contract 的差量单位。具体验收结果由同一 Contract 的适用规则推出，写在 `Key Acceptance Cases` 中。保留必要的跨层承诺，同层不重复维护同一义务。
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
          Propose SHALL 在入口读取共享 Design Record reference，通过 `xirang record list` 主动发现相关 Change-context 记录，不以 Summary 是否提及为前提。适用记录为已绑定到目标 Change 的记录及适用的未绑定 Change-context 记录；绑定到其他 Change 的记录不适用。目标 Change 确定后 SHALL 经 `xirang record bind <filename> --change "<name>"` 绑定所选的未绑定记录，绑定后记录保持活动。首次接手时完整读取当前记录，核对上下文与适用 Summary。编写相关部分确需核对时 MAY 使用 `record show <filename> --entry ...` 选择条目，不要求每段或每次局部更新前重读全文。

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
          Propose SHALL 核对保证跨越不同机制时的实际风险，尤其是用户能否得到连续的结果。草稿审阅时，若失守会改变用户关心的结果，指出保证及对用户的后果。分组起草时包括与其他已知组的交互；新发现或实质变化的风险在下次征求反馈或报告就绪前说明。`design.md` 的 Risks 写实际风险及应对，不要求逐项列出保证或涉及的机制。

          跨越多个步骤的保证，Contract SHALL 明确允许的中断或部分完成状态和各自结果，以及必须拒绝的状态。可独立验证的部分仍作为同一 Change 的目标，不因涉及多个机制、目标数量或保证数量而建议拆为多个 Change。
        acceptanceCases: []
      - name: 写明保证的适用边界
        body: Propose SHALL 按共享语义写作规则检查承诺的实际含义。不同的入口、输入来源、环境或其他条件会使合理读法产生实质不同的义务时，把设计依据足以确定的适用边界写入目标 Contract。设计取舍及理由写入设计决定。意图不明或需要改变已确认承诺时，先解决决策缺口。验收依据可区分的决策情形，不要求穷举自然语言措辞或格式组合。
        acceptanceCases: []
      - name: 按影响修订已有 Change
        body: |-
          Propose SHALL 统一处理用户直接要求和 Apply 转交的修订。根据语义复杂度、不确定性和对既有承诺的实际影响决定检查深度。Element、Section 与文件数量均不能决定复杂度，不另设评分。修订设计须已获用户批准，已明确的同一裁决不重复询问。

          目标明确、后果可直接确定时，直接修订相关制品，按已确认意图检查受影响承诺、验收结果、设计决定、目标和验证方向。检查以实际关联为界，无需整单重审。复杂修订执行完整的适用 Propose 流程。发现更广影响或未解依赖时扩大复核，必要时转入完整流程。每次修订均对当前 Change 做确定性校验。只有整个 Change 已就绪才可交回实施。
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
            body: 用户只要求提高审查效率，未点名“逐项验证全部保证”。项目证据表明这项约束可能造成重复审查。Propose 查明它曾用来防止漏掉其他入口，对照如今的遗漏风险和返工代价。用户尚未决定是否保留原承诺时，先说明各选项和建议，请用户选择；已确认按关键路径与风险取证时，直接修订受影响的旧约束并说明。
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
        body: Propose SHALL 承接 Explore 形成的已确认 Design Summary，忠实编译已确认的决定。存在设计记录时核对 Summary 所依赖的版本，变化影响原结论或仍有冲突时先调和并重新确认。缺少有效 Summary 时，依据项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案及验证方式的理解，不把给定路线当成完整意图。复用已明确的内容，解决会影响目标的 Definition、Contract、结构与其他实质缺口。
        acceptanceCases: []
  element:propose-role:
    declaration:
      identity: propose-role
      kind: element
      parent: agent
      title: Propose Role
      definition: Propose 是 Agent 形成或修订完整 Change 的工作身份。它编写 Semantic Delta 与 Change Plan，记录设计裁决、绑定适用 Record，组织相应的语义复核和确定性校验，不修改实现、正式模型或归档状态。
    sections:
      - name: 写入 Change 制品
        body: Propose Role SHALL 负责意图先行 Change 的创建与 Change 的设计性修订，编写目标 Semantic Delta 与适用的 Change Plan。可通过 CLI 维护共享设计记录、绑定适用记录：pending 问题可主动维护，accepted、excluded 及确认内容的实质修改遵循确认边界。其他写入限于所选 Change 的获授权制品，不实施项目、不改正式模型、不关闭 Change。
        acceptanceCases: []
      - name: 复用有效上下文并按需补读
        body: |-
          Propose 工作身份 SHALL 按修订范围和记录协议获取所需确认依据，在上下文有效期间复用最近成功读取且仍有效的记录内容、摘要与已知 identity；局部问题通过 `record show --entry` 选择读取，通过 CLI 局部更新，必要时用 `--diff` 核对变化。Semantic Model 读取 SHALL 从候选定位逐步展开到显式 identity 的完整 Declaration 与 Contract，不自动查询 impact 返回的全部 identities。

          上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Propose SHALL 重新建立完整依据。Agent MUST NOT 从旧摘要、路径、残余会话内容或实现证据猜测缺失的 Definition、Contract 或记录状态。完整 Contract 与 Acceptance Cases 不得被摘要、截断或改写。
        acceptanceCases: []
      - name: 维护裁决与确认依据
        body: |-
          Propose Role SHALL 复用仍有效的确认来源。缺少有效 Summary 时，以项目证据和针对性提问补足问题、目标、约束、范围、方案和验证方式，不能把用户提供的路线当成完整意图。独立核实方案、关键假设及影响当前目标的历史约束。既有语义和代码用于取证，不能替用户决定当前意图。可直接确定的关联修订落实并说明；涉及沿用原承诺还是采用当前方向的实质选择，先查明原目的、现状和后果，再按 common 的 Decisions 请用户裁决。需探索时转 Explore，已明确的内容不重复询问。用户确认不证明方案可行，方案失败不直接证明意图有误或目标不可达。

          通过 CLI 记录直接取得和 Apply 交来的设计裁决，复用 Explore 已记录的结果，选择并绑定适用记录。记录保持活动，直至随 Change 封存或经授权丢弃。按实际影响判断修订深度，组织目标语义、计划与确认来源的核对、用户审阅及确定性校验。说明补充、依据及缺口，整个 Change 就绪后才交给实施。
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
          系统 SHALL 提供 propose workflow，在不实施代码的前提下创建或更新 change，并生成 `proposal.md`、delta Contracts、`design.md`、适用的 `tasks.md` 与架构变化所需的结构目标制品。Workflow SHALL 在 semantic readiness 通过或用户明确 override 后才创建新 change，并 SHALL 将 graph 与 contract impacts 解释为同一 Semantic Model 的 module scopes。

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
            - SHALL 原地更新，保持其形成路径与任务制品的适用性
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
            - change directory 与适用的 planning artifact set SHALL 完整创建
        acceptanceCases: []
      - name: Propose smart routing
        body: |-
          Propose SHALL 优先复用 conversation 中已确认的 `Design Summary`，忠实文档化已确认设计。它 MAY 依据已确认意图和建模规则完成局部模型组织，并在既定范围内自主处理细枝末节、组织案例和目标及修正表达或推导错误，不得自主大量扩写实质设计；新发现的待决事项 SHALL 按共享决策分级处理，属于用户裁决的重大决策点先说明选项与推荐，再一次一问等待用户确认。读法和后果明确时就地请用户裁决。若需要设计探索，发起处读取 `.xirang/references/explore/return.md`，问题解决后恢复 Propose。披露不能代替确认。没有有效 Summary 时 SHALL 通过项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案和验证方式的理解，不把用户给出的路线视为完整意图；解决影响目标且需要用户裁决的缺口及未决 Source decisions 后判断 semantic readiness，不得使用输入长度或技术关键词评分。Readiness 与 override 结果 SHALL 只存在于对话状态，不得写入 artifacts。

          Propose SHALL 复用已确认决定及仍适用的证据，在推荐方案或认定方案就绪前，独立判断方案是否可行、能否在约束下达成预期结果。SHALL 主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，并向用户表达自己的判断和关键理由。

          在 Documentation and gap handling 的证据判断之后、决定影响面与编写目标前，Propose SHALL 对照当前意图检查受影响的旧语义和实现。对可能妨碍目标的既有约束，即使没有字面冲突也调查引入目的、现有必要性及保留或调整的后果。依 common 的 Decisions 分流，直接修订确认依据已决定的偏差并披露；原承诺与当前方向之间尚有实质选择时交用户裁决。

          - **复用 Design Summary**
            - conversation 包含已确认的 Design Summary
            - Propose 说明正在复用，向 proposal、Delta、design 与适用的 tasks 分发确认内容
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
          Propose 生成 `tasks.md` 时 SHALL 按用户能审阅的目标行为而非代码文件、组件或规范条目数量组织任务。编写目标前，Propose SHALL 从本 Change Semantic Delta 确定每个需要实现的 Section 由哪个目标交付；每个未跳过目标 SHALL 引用它交付的 Contract Section（可为多条），并按 Tasks Document 的定位写一条 Verify，而不复制完整规范或提前选择测试边界、动作、文件与命令。相关提示词、受管生成面及实现由 Apply 在同一目标下形成可验证闭环。Propose SHALL 对照已确认来源和目标 Contract 检查当前交付目标的 Section 归属与 Verify 的一致性，不能仅核对引用存在；缺少目标行为时先修正 Contract。只有用户指定的实施次序 SHALL 排列为任务先后并在 design 或 proposal 至少一处说明；普通技术依赖由 Apply 在现场判断。

          修订时按 Tasks Document 核对任务布局、细化和取消决定。跳过项保留历史依据，复核其对当前承诺的实际影响。`implementation-first` 没有 Goals 时，直接核对实际改进及已有修正，不起草普通目标。

          - **跨组件目标**
            - 多个实现面交付同一行为
            - Propose SHALL 作为同一目标与验证方向呈现，不按文件类型拆分

          - **用户指定先后次序**
            - 用户要求 A 完成后才能推进 B
            - tasks SHALL 把 A 放在 B 前，design 或 proposal 至少一处说明依据；业务时序或数据状态约束 SHALL 由 Delta Contract 表达

          - **就绪复核**
            - 目标语义已确定，Propose 准备交付包含 Goals 的 Change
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

          已有 Change 从 Flow 入口读取 `.xirang/references/propose/revision.md`。目标及后果明确时直接修订，并复核受影响的 Contract、验收、决定、目标与验证方向。普通修订执行 `xirang validate --change "<name>"`。发现关联影响或未解依赖时扩大复核。复杂修订走完整适用流程，不按文件、Element 或 Section 数量分流。

          起草指导 SHALL 在征求反馈前检查跨机制风险。审阅中指出保证失守对用户的实际后果，包括已知各组的交互；新发现或实质变化的风险在后续反馈或就绪前提出。设计保留关键路径及验证、实际风险及其应对。多步骤的允许状态、可观察结果和必须拒绝的状态写入 Contract，不另建保证清单。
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
          主 Agent SHALL 在受审工作已经提交、所需测试通过时，依据实现和适用证据组织独立 Review。每项改进都核实关键路径，对有现实依据的严重风险和重要回归风险深入调查，其他保证按风险投入。与项目约定的核查范围一致时，可复用仍适用的客观证据。关键证据暂不可取时，可带着明确缺口先审，继续调查和补证。

          主 Agent SHALL 在整轮评价的基础上查证发现与同机制影响，处理已证实的偏差。主 Agent 按项目的修正复审指导判断是否需要独立复审。采用分组审查时，并行各组构成一轮；处理该轮发现并完成修正与必要复审后，再独立评价当前提交的整体效果。整体 Review 处理后可委派 OPT。首次覆盖整个 Change，后续可缩小。Optimizer 独立验证并分项提交保留的改进，原有缺陷交主 Agent 处理。中断续做保留原委派、范围和起点，按现场核实进展。主 Agent 依据实际交付决定后续投入，OPT 结束时按独立的优化后复审指导评估累计保留改动。两类复审均按实际影响、风险与证据判断。默认对关键路径、重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据依赖的机制时也应独立复审。其他影响明确、低风险且证据充分的改动可依靠已有验证。复审覆盖改动及其实际影响。
        acceptanceCases: []
      - name: 实施完成的判断
        body: |-
          每个通过 Apply 完成的 Change SHALL 至少取得一次覆盖改进目标和集成结果的独立整体 Review，只有用户明确要求跳过时可免去。提前局部审查不能代替整体评价。所有适用目标与 Required Corrections 已完成或由用户明确跳过、所请求的 Review 均已收回且发现得到解决、必要验证证据充分时，主 Agent 依据实际工作判断实施完成。跟踪的工作被跳过时仍须保持目标语义与实现一致。

          OPT 可选。实际执行的工作交付原始结果，未执行时记录简短原因。主 Agent 判断独立意见是否仍适用、是否需要进一步工作及能否完成。归档授权由用户掌握。
        acceptanceCases: []
      - name: 质量事实与历史
        body: Quality SHALL 在每个 Change 的单一 Git 跟踪 JSON 中互斥、原子地保留实施基线、按委派关联提交和范围的 Reviewer 原始评价、OPT 原始交付或未执行原因。正式历史按实际交付逐条保留，独立于本地 Exchange 的可用性。任务记录进度，Git 记录实现及恢复。CLI 核实操作依据，不根据意见内容、数量、编号或到达顺序宣告通过或规定下一步。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下结果 SHALL 由主 Agent 依实际证据判断。
        acceptanceCases:
          - name: 证据待补
            body: 实现已提交，关键路径的真实环境暂不可用。Reviewer 已独立审查可得证据并交付整体评价，缺口仍在。主 Agent 继续处理其他发现，补齐必要证据前保持相应任务待办、实施未完成。
          - name: 新的独立判断
            body: 用户因旧证据不可信要求对同一提交重新整体审查。新委派交付后可分别读取两条评价，主 Agent 依据本次结果判断。
  element:quality-cli-gate:
    declaration:
      identity: quality-cli-gate
      kind: capability-specification
      parent: quality
      title: Quality CLI
      definition: Quality CLI 是以实施基线、Git 与委派上下文为依据的确定性操作能力。它记录基线，核实交付所对应的项目状态，导入原始意见并查询实际进展。独立判断属于受托者，是否推进与如何处置由主 Agent 决定。
    sections:
      - name: 统一输出与诊断结构
        body: '`xirang quality` 各子命令 SHALL 在默认模式将必要结果写入 stdout，警告和错误写入 stderr。无必要返回值且无诊断的成功写入默认静默，JSON 仅返回 `{"success":true}`。调用失败保留稳定 code，结构非法使用 `INVALID_INPUT` 并以 2 退出，关联不符或操作失败以 1 退出。字段诊断在适用时给出 path、expected、actual 和 fix。`--json` 将请求结果放入 `data`，诊断和处置建议放入同一对象的 `diagnostics`。默认可直接取得基线与未提交路径、状态中的委派事实和显式请求的历史。成功查询如实呈现缺失的事实。'
        acceptanceCases: []
      - name: 协议说明的单一来源与投影
        body: CLI 帮助与工作面 SHALL 从实现使用的同一份命令和字段定义生成对应协议。命令帮助说明用法、选项、必填输入、最小合法示例、确定性关联、退出码和诊断。主 Agent 的 Quality CLI reference 提供命令和委派输入形状，Reviewer 与 Optimizer 各自取得适用的交付 schema。阶段和角色指导承载执行时机与处置。归档工作面只消费所需查询和归档结果。
        acceptanceCases: []
      - name: Scope and Non-goals
        body: "`quality baseline`、`review`、`opt` 和 `status` SHALL 围绕活动 Change 的单一 Quality 记录提供确定性操作。CLI 校验当前操作涉及的格式、所属委派、检出与提交关联。任务处置、证据评价、是否进入下一活动或交付由 Agent 判断。"
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **实施基线**

          `xirang quality baseline <change>` SHALL 在首次记录时保存 `baseCommit`、`branchName` 和绝对 `checkoutRoot`。默认取当前 HEAD，指定 `--base <commit>` 时解析该提交并要求它是当前 HEAD 的 Git 祖先，适用于实现已提交的 Snack。CLI 不推断实现从何时开始。首次记录时列出并拒绝本 Change 目录与绑定 Record 以外的未提交改动，显式 `--include-dirty` 可纳入工作，文件保持原样。

          当当前 checkout 是尚无 Change 隔离记录的 linked worktree 时，`quality baseline` SHALL 要求 `--exchange-root <absolute-root>`，用它定位并初始化 Exchange；路径必须为同一 repository 的 Git checkout 根。隔离记录存在时，CLI 从记录定位 Exchange root；如果同时提供 `--exchange-root`，该路径 SHALL 与隔离记录一致。参数只决定 Exchange 所属项目根，不改变记录的 `checkoutRoot`。CLI SHALL 在创建 identity 或 owner 前完成路径核验。已有基线时只核对当前分支和检出根，一致则返回原基线，不因 HEAD 推进或未提交工作而改变。不同则报告两组值。

          **按委派导入**

          主 Agent 在记录的实施检出运行 `xirang quality review <change> --assignment <id>` 或 `xirang quality opt <change> --assignment <id>`。CLI 从原始工作区定位相应 Exchange。首次导入时在写入锁内核对实际写入根和分支、所属仓库和基线、委派类型与工作位置，按上下文读取 `opinion.json`，只检查相应结构、必填内容和可确定的关联。由 CLI 绑定能从上下文或 Git 确定的事实，调用方只指定 Change 和委派编号。每份交付按委派原子写入，重复请求按原委派和交付内容核对，已记录的提交不随之后的 HEAD 重新绑定。

          **Review**

          首次导入 SHALL 在上下文指定的受审检出复核委派条件，要求该处 HEAD 仍是上下文中的受审提交。还 SHALL 核对上下文 UUID 与实施 Change 的 identity；提前局部 Review 另外核对 detached Review Change 的 identity。Context、owner 与各参与 Change identity 任一缺失或冲突时，发布、打开、接续或首次导入均失败，不写入正式 Quality 评价。仅实施检出可有本 Change 的 `.quality.json` 未提交。提前局部审查核对独立检出，实施分支在此期间可继续推进，但身份必须保持相同。评价文件自身不填受审提交。

          - 负责目标的 `full` 和 `early-partial` 交付非空 `targets`。每项有 `target`、`completeness`、`correctness`、`coherence`、`risk`、`evidence`、`recommendation`，可附 `notes`。
          - 承担整体评价时交付 `overall`，含 `assessment` 和 `recommendation`。同一人一次负责目标与整体时两部分齐备。分组后另行委派的整体汇总只交付 `overall`，以引用定位相关分组及复审意见。这次汇总与所引用的评价各用独立编号，分别绑定各自的受审提交，引用不要求提交相同。
          - `reassessment` 交付 `reassessment`，含 `subject`、`assessment` 和 `recommendation`。

          所需评价字段为非空自然语言。CLI 不要求结果标记、等级或发现清单，也不从文字推断覆盖或结论。

          **OPT**

          CLI SHALL 从 Opt Context 取得起点，从实施检出当前 HEAD 取得结果，核实结果可由起点沿 Git 历史到达。中断接续仍从原委派的起点计算。首次导入时只允许本 Change 的 `.quality.json` 未提交。无保留改动可以是同一提交，只读检查要求起点与结果相同。改进交付含 `changes`、`verification` 与 `recommendation`，保留的各项以 `commit` 注明自身提交，并说明收益依据、文件和行为影响，可附 `attempts`、`unresolved`。各项提交须可解析、各不相同，位于原起点之后且为结果提交或其祖先。CLI 只核对这些提交关系与字段，不解释收益或据此判定工作归属。只读交付含 `opportunities` 与 `recommendation`。没有保留改动或可取机会时允许相应集合为空，仍须说明实际结果与建议。交付文件不填起止提交。

          `xirang quality opt <change> --not-performed --reason <text>` 记录确未执行的非空简短理由。已经执行的只读检查和无改动工作按实际交付导入。创建或导入 OPT 不要求先有特定 Review 记录。

          **只读查询**

          `xirang quality status <change>` SHALL 联合本地委派与正式历史，按编号报告类型、范围、适用提交和状态，并给出基线、OPT 交付概况或未执行理由。有效上下文已发布为已创建，出现交付文件为已交付，正式记录已经保存为已导入。已交付只表示文件已到达，已导入以正式记录为准。`--history` 提供完整正式历史。缺记录如实说明。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 首次建立基线时，非 Git、detached HEAD、指定提交不存在或祖先关系无法确认均 SHALL 失败，保留原件。linked worktree 尚无 Change 隔离记录而未提供 `--exchange-root`，路径不是绝对 checkout 根、属于另一 repository，或与既有隔离记录不一致时，CLI SHALL 在写入 identity、owner 或基线前失败。首次建立 legacy owner 时，只接受可确定的原始与实施根历史，以及空的可识别回执标记；任一根的历史未决、标记目录非空、或 Exchange 与 Change/Context identity 不一致均失败。提前 Review 在实施 identity 缺失或冲突时不发布、不打开、不导入，原始 opinion 与 Quality 记录保持不变。无可用上下文、缺交付文件、角色不符、必填字段为空、检出或提交不符均不得首次导入。读取到不支持的活动记录时明确报告版本错误。查询发现缺失或损坏的本地资料时，标出可确定的事实和具体缺口，不推测成功，也不消除已有正式记录。仅有空目录时保留占号，不视为有效委派。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 以实际检出、记录与状态输出判定，Windows 和 POSIX 结果一致。
        acceptanceCases:
          - name: 基线首次记录与恢复核对
            body: 分支 `feat-x` 的 `/repo` 仅有 `.xirang/changes/feat-x/` 与其绑定 Record 未提交，首次记录当前 HEAD、`feat-x` 与 `/repo`。随后切到 `main` 再运行，失败并给出两者。切回并推进 HEAD 后重跑，原基线不变。
          - name: linked worktree 尚无隔离记录的首次基线
            body: 实施 checkout 为同 repository 的 linked worktree `/work/impl`，原始 Exchange 根为 `/repo`，Change 尚无 `.git-isolation.json`。`quality baseline demo --exchange-root /repo` 保存 `/work/impl` 的 `checkoutRoot`，但把 legacy UUID owner 放在 `/repo`；遗漏参数、传入相对路径、其他 repository 的 checkout，或隔离记录存在后传入不同根时，均在写入身份与基线前失败。
          - name: 其他未提交改动需要确认
            body: 首次运行 baseline 时另有未提交的 `src/a.ts`，拒绝并列出该路径。带 `--include-dirty` 重跑后记录基线，文件内容不变。
          - name: Snack 指定实现前的提交
            body: A → B → C，B 和 C 已包含实现。首次以 `--base A` 记录时保存 A。另一首次记录指定不存在的提交或与 C 分叉的 D 均被拒绝。
          - name: 同一提交的两组与整体评价
            body: 实施检出 M 在 A 上，委派 1、2 分别评价 G1、G2。先导入 2 留下未提交 `.quality.json`，仍能导入 1。单独的整体委派 3 引用两组，只有完整 `overall` 即可导入。三条记录都关联 A。若 1 缺少 `risk` 或 3 缺少 `assessment`，对应导入失败。
          - name: 跨提交引用与导入
            body: 委派 1、2 对 C1 的意见均已导入。修正后在 C2 创建整体委派 3 并引用 1、2。首次导入 3 时受审检出仍在 C2，结果关联 C2，1、2 仍关联 C1；若首次导入前已推进到 C3，则拒绝导入 3，保留已有历史。
          - name: 提前意见只写入实施检出
            body: 独立 detached 检出仍在 A，实施检出 M 已前进到 B，A 尚未合入。从 M 的基线分支可导入并绑定 A。从独立检出、另一工作树或 M 的其他分支写入均失败。首次导入前若受审检出换到 C 或有未提交 Delta，则原记录不变。
          - name: 提前 Review 的实施身份
            body: 提前 Review 的 Context 与 detached checkout 记录 UUID A，实施 checkout 也记录 A，且 Exchange owner 为 A；允许实施 HEAD 前进后创建、打开和首次导入。若实施 identity 缺失或变为 B，则创建与打开失败，首次导入不写正式意见；恢复 A 后原 delivery 可正常导入。
          - name: 复审及 OPT 交付
            body: 修正复审提交非空 `subject`、`assessment`、`recommendation` 组成的 `reassessment` 即可导入。从 A 开始 OPT，两项改进依次提交 B、C，导入记录 A 至 C。切到与 A 分叉的 D 时首次导入失败。在 C 上只读检查未发现机会，导入 C 至 C 的实际交付，不能用未执行理由覆盖。
          - name: 接续后的分项提交
            body: 委派 7 的历史为 C0 → C1 → C2。中断前提交 A 为 C1，恢复后提交 B 为 C2。各项分别注明 C1、C2，导入一次，正式起止为 C0 与 C2。若两项填同一提交、某项填 C0 或不在这段历史上的提交、检出尚有未提交的实现改动，均拒绝首次导入，保留原文件和历史。
          - name: 中断与状态
            body: 委派 7 发布上下文后显示已创建。交付文件到达后为已交付，导入成功后为已导入。Exchange 丢失后仍能在 `--history` 中取得 7 号原始评价。
          - name: 分类失败与成功导入
            body: 结构非法的质量输入以 2 退出，JSON 结果 success 为 false，诊断保留 INVALID_INPUT 和适用字段信息。关联不符退出 1。正常导入且无额外结果或诊断时不回显意见，JSON 仅返回成功。
  element:realization:
    declaration:
      identity: realization
      kind: perspective
      parent: project.root
      title: Realization
      definition: Realization 是将项目意图落实为项目状态的 Perspective。推进过程说明如何构建或重建 Semantic Model、形成、实施和收束 Change。协作结构说明参与者的职责、交互界面、扩展知识与本地交接空间。两个角度共同解释如何落实用户授权的工作，目标语义由 Semantic Model 与 Change 表达。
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
      - name: 在授权范围内协作
        body: Realization 中的 Agent SHALL 依据整体目标调查履职所需的上下文，在各自职责和授权内行动。有价值的职责外发现连同依据、影响和建议交给责任方，主 Agent 判断后续安排。只有受正确性、可行性或授权问题影响的工作暂停。
        acceptanceCases: []
      - name: 共享本地交接资料
        body: 同一 Change 的 Agents SHALL 经原始工作区的 Exchange 跨检出、跨会话交接委派与工作资料。它只在本地留存，随交付或放弃独立归档。已导入的独立意见由 Change 的正式 Quality 记录保留。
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
          | `model/` | context、authoring、business-specification、decomposition、decomposition-authoring |
          | `records/` | use、write、compile |
          | `explore/` | summary、return |
          | `propose/` | drafting、closing、revision |
          | `build/` | authoring、review、promotion |
          | `snack/` | reconcile |
          | `apply/` | implementation、output |
          | `quality/` | review、review-findings、reassessment、opt-reassessment、optimization、cli |
          | `testing/` | test-quality |
          | `debugging/` | diagnosis |
          | `implementation/` | coding、code-retirement、external-systems |
          | `experiments/` | routing |
          | `archive/` | abandon |
          | `configuration/` | use、edit |
          | `cli/` | use |

          生成入口标明 project-root file，以项目根解析路径；skill、内部 Agent 制品、reference 与共享片段中的引用使用 POSIX 记法的 `.xirang/references/<组>/<名>.md`，物理定位经 Node.js path API 完成，Windows、macOS、Linux 上交付相同的子目录结构。内容与规范生成源一致，同一完整规则只在一个位置维护。

          同步 SHALL 逐文件覆盖清单内的受管文件，按需创建组子目录，不做目录级删除；清理只作用于显式登记及受管依据可确认的对象，不按名称模式猜测所有权。用户修改的受管文件按源模板重新交付，自定义方法和模板使用独立文件，留在 `.xirang/references/` 顶层或用户自选位置。

          此前平铺交付的 31 个 `.xirang/references/xirang-*.md` 文件名 SHALL 作为显式清理清单登记在同步器中。update 时，清单内文件仅在带有 Xirang 托管标记或内容与已登记的已知版本一致时删除；清单外文件、不满足受管依据的同名文件以及 `.xirang/references/` 顶层的用户文件一律保留。

          完整专项指导 SHALL 覆盖模型导航、语义写作及业务规格、结构分解及方法编写、证据与测试质量、外部系统、配置修改、Design Record、Quality 与恢复。Design Record 指导 SHALL 按动作分为三份：`records/use.md` 承载使用记录（读取、面向用户呈现、记录决定与 Summary 门禁），开始使用记录时以及 Propose、Build 进入时读取；`records/write.md` 承载写入记录（确认即记录、条目写入标准、写入协议），需要写入或修订记录时读取；`records/compile.md` 承载编译记录（Change 记录选择与绑定、写作规则），选择、绑定记录或把记录编入 Change 或 Candidate 时读取。Explore 不读取编译指导。把记录原名复制到 Candidate 的 `records/` 的规则仅 Build 使用，由 `build/review.md` 承载。共享语义写作指导规定当前状态、Declaration/Contract 边界、Section/Acceptance Case 与源意图忠实性；质量协作指导衔接独立取证、委派、评价处置、复审、优化和交付，恢复入口在 Apply。common 承载配置使用核心（context 读取与 hook 作用范围）；写制品才需要的配置规则由 `configuration/use.md` 承载，主 Agent 编写或修订受工作流管理的文档前读取；用户修改请求按需读取 `configuration/edit.md`。

          `testing/test-quality.md` SHALL 以 Evidence and Test Quality Guidance 为标题，作为证据与测试质量的唯一出处：承载可信证据、按实现机制和风险选择验证边界、一次性验证与持续保护的取舍，以及随职责变化维护受影响测试的规则。共享片段只提供触发：改变行为、转移或退役职责、设计验证、修改测试或审阅测试证据时读取。适用的 skill 与内部角色共用入口，其他指导不重复定义规则。

          `apply/implementation.md` 提供实施、修正、验证与提前局部 Review 的判断依据。`quality/review.md` 承载各类 Review 的委派和委派前自查。`quality/review-findings.md` 承载整轮调查、同因问题处理、复发、修正及复审安排。`quality/optimization.md` 承载优化委派、结果处置和后续判断。中断的优化委派由 Apply 的 Resume 指导接续。`apply/output.md` 承载实施完成判断、完成指导、报告与交接。`quality/cli.md` 投影命令与委派输入格式。各入口按决策需要获取指导，委派步骤不重复各类审查的进入条件。

          `implementation/external-systems.md` SHALL 承载设计、实现或验证依赖项目控制之外系统（网站、第三方 API、浏览器或设备）的行为时的指导，由 Explore、Propose、Apply 与 Reviewer 共用。其唯一加载入口是 common 公共基础按需入口中的一行（Trigger：Design, implement or verify behavior that depends on an external system），各阶段 skill 与 `apply/implementation.md` 不另设触发；它与 common 的其他公共参考一同交付，不依赖是否安装某个阶段。内容包括：

          - 设计前摸清事实：确认依赖该系统的设计前，在真实环境实际走完整流程，记录页面或状态、跳转、实现要依赖的结构与网络请求；把 DOM、响应等真实样本保存在 Git 之外，并在设计记录或 Design Summary 中写明路径；未能观察到的状态列为明确未知项，写明 Apply 的处理方式：真实遇到时再采集，或保守地转交用户。
          - 夹具：夹具只验证给定已观察外部状态时项目自己控制的决定；由已采集的真实样本构造并在提交前脱敏，不凭猜测构造；不为无人观察到的外部行为（如设想的时序）构造夹具，未能观测的行为列为证据缺口。
          - 真实环境证据：关键路径保证依赖外部系统时，在真实环境验证，夹具结果不能替代；证据绑定其取得时的 commit 并存放在 Git 之外，因为真实日志可能含账号数据。只有需要用户本人身份、凭证或亲自在场的步骤才请用户配合，并一次提出，其余检查由 Agent 自行运行；取不到证据时报告证据缺口，不以夹具代替。

          `implementation/coding.md` SHALL 承载 Apply、Reviewer 与 Optimizer 共用的编码规则，在实现、审查或优化代码前读取：保证检查（按目标模型确定实现义务，按保证性质、项目验证要求和风险取证）与代码设计（优先删除、标准库、平台原生能力、已安装依赖与直接表达；职责与控制流清晰、改动易局部化；各部分内聚，部分之间的必要依赖经显式、最小的共享机制，而非重复实现或分散修改同一代码；不强行拆开相互依赖的部分；只为当前实现的具体收益增加结构）。可测性、mock 边界与测试拆分只由 `testing/test-quality.md` 承载，不在此重复。

          `experiments/routing.md` SHALL 承载主 Agent 的实验路由：需要用户实时参与的实验由主 Agent 亲自执行，输出无论大小写入文件、只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 与 Apply 在需要实验时读取。

          `configuration/use.md` SHALL 承载写制品时的配置规则：proseLanguage 作用于新写或改写的自然语言并保留 canonical tokens、业务规格四个固定英文标题与 MODIFIED Section 的原标题；配置与指导不写入制品，除非它们独立描述目标的预期语义；复用已知的全局 context。制品 `.before` 内容由 `artifacts/<id>.md` 中的读取指令取得。

          默认结构分解指导 SHALL 交付为 `.xirang/references/model/decomposition.md`，可通过默认 decomposition 值解析读取，按领域概念、能力或用户目标按项目需要逐层精化结构，区分有语义边界的 Perspective 与仅呈现的 View，使用类型化 Relationships 表达跨视角联系，在 Kind 不足时扩展元模型；不限制 C4 或固定层数。用户显式项目方法优先，框架身份、父子精化、MECE、广度优先与确认纪律由共享语义写作/工作流承担。本项目方法保留 semantic-objects/realization 及 realization-process/collaboration-structure 维度，项目专属划分不成为所有项目默认要求。

          `quality/reassessment.md` 与 `quality/opt-reassessment.md` SHALL 作为两份独立的公共默认文件交付，未安装工具时同样可用。各项可用项目指定的文件整份替代。两份复审文件分别承载修正和保留优化的复审策略，不因一处定制改变另一处。

          update SHALL 按以下显式相对名清理受管旧指导：`apply/partial-review.md`、`apply/repeated-failure.md`、`quality/correction-review.md`、`quality/optimization-failure.md`、`quality/recovery.md`、`quality/reach.md`、`quality/open-ended-reach.md`、`quality/seal.md`、`quality/wording-clarification.md`。以受管标记或已登记版本内容核实所有权；未确认归属的同名文件、同目录的用户材料及自定义指导原样保留。

          指导 SHALL 按实际工作需要读取，当前有效可用时复用，换项目、正文丢失或指导变化时重读；common 不预加载全部 references。业务规格写作前加载完整标准，Apply 仅消费 Contract 时不额外加载 4+N 编写规则。

          框架 SHALL NOT 交付提交说明模板。提交说明格式来自用户配置的 git.commitGuide；Git 隔离方法与归档后交付指导属于内置 Git 扩展，安装在 `.xirang/extensions/git/`，不属于 references。update 按受管依据删除此前交付的 `apply/isolation-*.md`、`archive/git-handoff.md` 与 `archive/commit-*.md`，保留用户文件。

          调试与代码退役 SHALL 分别按实际任务提供指导，不是连续的必经步骤。两份 reference 由 Apply 和 Reviewer 共用，入口只说明何时读取；常规新功能开发、预期的红灯及常规审查不预读。新功能开发中若出现需要调查的意外故障，转为按需读取调试指导。

          `debugging/diagnosis.md` SHALL 指导诊断者检查完整错误、失败输入和相关输出，在编辑前选择能区分候选原因的检查；沿错误数据追到首次违反契约的职责。拟在报错调用方加 guard、fallback 或特例时，先核对它是否负责容错；调用方有容错职责可在本地修，上游违约就修上游。单个调用方测试变绿不证明修对位置。偶发故障一次重跑通过只说明本次未复现；尽量保留失败输入、环境或事件时序，证据不足则说明缺口，不规定重试次数。

          `implementation/code-retirement.md` SHALL 以 Expected Semantic Model 为依据按职责而非整个文件判断去留。目标明确移除的承诺，其专用实现、入口和 fallback 随本次 Change 移除；不以迁移未完、未来退出条件或假想消费者保留旧行为。仍承担其他有效承诺的部分保留。内部旧路径无剩余职责且调用证据支持时可在范围内移除。已发布接口在仓库中无调用方，不证明外部无人依赖；当前 Change 已明确授权相应的不兼容变更则按授权执行，无须重复询问，否则先说明影响，由用户决定。读取条件为现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么。旧要求可能仍在 diff 未显示的位置被陈述：选择新旧要求会导致不同动作的场景，对按旧要求行事或按新要求行事的每个角色或组件，沿其实际入口追踪到它最终加载或运行的全部内容，对齐仍给出旧指令的位置，并验证该场景，而不只验证新路径。核查结论须以决定该场景结果的实际加载或运行内容为依据，未查到的部分作为证据缺口报告。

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
          - name: Design Record 指导按用途载入
            body: Explore 按需读取使用和写入指导。Propose、Build 在需要选择或编译来源时读 `records/compile.md`。复制原名快照的规则只在 `build/review.md` 维护。
          - name: 按组子目录交付
            body: |-
              至少配置一种 Agent 工具时，setup 或 update 交付表中全部 39 份分组 reference。Propose 从 `propose/drafting.md` 取得起草指导，四分区差量写作从 `artifacts/semantic-delta.md` 取得。`.xirang/references/` 顶层不生成平铺受管文件。Windows 与 POSIX 上得到相同的组目录与文件名，正文引用均为 POSIX 记法。

              `xirang setup --tools none` 交付 19 份公共参考，含 `cli/use.md`、默认分解方法、两份独立复审指导、`implementation/external-systems.md` 与 `configuration/use.md`。在没有自定义的项目上，配置检查能读到所有默认文件；不安装工具 skill 或 `quality/review.md` 等阶段专属参考。无工具工作区的 update 不扩展到阶段指导。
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
          - name: 外部系统指导按需载入
            body: 设计依赖第三方网站登录流程时，Explore 经 common 公共基础的按需入口读取 `.xirang/references/implementation/external-systems.md`；Apply 实现与 Reviewer 判断该依赖时同样经公共基础读取，`explore.md` 与 `apply/implementation.md` 中没有另设的触发句。只修改本地解析逻辑、不依赖外部系统的 Change 不读取该 reference。
          - name: 外部系统事实与证据
            body: 依赖网页登录的关键路径保证：设计前实际走完登录流程，DOM 与响应样本保存在 Git 之外并在 Design Summary 写明路径；未观察到的手机验证页列为未知项，并写明 Apply 真实遇到时再采集或转交用户。夹具由已采集样本脱敏后构造，只验证给定页面状态下项目作出的决定。夹具全部通过而真实站点尚未跑通时，报告证据缺口而不以夹具结果代替；只有需要用户本人在场的验证步骤一次请用户配合，其余检查由 Agent 自行运行。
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
  element:relationship-semantics:
    declaration:
      identity: relationship-semantics
      kind: element
      parent: relationships
      title: Relationship Semantics
      definition: Relationship Semantics 定义 Relationships 的关系词汇、端点约束与全图语义验证契约。关系 Kind 的权威由当前 Semantic Model 的 Metamodel 投影确定，containment 派生语义不作为持久化 edges。
    sections:
      - name: 关系 Kind 权威来自 Metamodel 投影
        body: |-
          系统 SHALL 从当前 Metamodel 派生 relationship token、方向、含义、可选端点约束与合法 examples。Relationship 实例 SHALL 只由 `source`、`kind`、`target` 三元组构成，不含 description、note 或其他可变内容；Kind 的共享语义由对应 Metamodel 单元正文承载。Runtime validation、authoring guidance、query 与 view MUST 使用同一投影。

          - **Metamodel projection 保持一致**
            - 系统渲染 relation authoring surface
            - surface SHALL 包含 model 声明的 relationship kinds
            - endpoint rules SHALL 与 runtime validator 一致

          - **生成制品漂移被拒绝**
            - checked-in generated reference 与 Metamodel projection 不同
            - consistency check SHALL 失败
            - SHALL 指明显式生成文件

          - **提供 relationship kinds 参考**
            - skill 指导添加或删除 relationship
            - SHALL 从当前 Metamodel 读取允许 kinds（含 Kind 共享语义）
            - SHALL 说明 containment 不使用 relationship 重复表达
        acceptanceCases: []
      - name: 精确 relation vocabulary
        body: |-
          默认模型 SHALL 提供 `invokes`、`produces`、`consumes`、`precedes`、`constrains`、`validates`、`responsible-for` 与 `supports-presentation`。Containment SHALL 派生 `belongs_to`、`refines` 与 `abstracts` 查询语义，MUST NOT 将它们持久化为 relationship edges。

          - **默认 semantic relationships 通过**
            - relation 使用默认 token 且满足可选 endpoint constraints
            - parsing 与 semantic validation SHALL 通过

          - **Persisted containment relation 被拒绝**
            - 新版 graph 显式声明 `belongs_to`、`refines` 或 `abstracts` edge
            - validation SHALL 返回重复语义 ERROR
        acceptanceCases: []
      - name: Relation endpoint 合同
        body: |-
          Relationship endpoints SHALL 引用可解析 elements，并遵守 Metamodel 可选 `sourceKinds` 与 `targetKinds`。未声明 endpoint constraint 时默认开放。Relationship 实例 SHALL 只包含 `source`、`kind` 与 `target`，SHALL NOT 包含 description、note 或其他可变内容。

          - **Produces 和 consumes 表达 information flow**
            - information element kind 满足 Metamodel target constraint
            - producer `produces` information 且 consumer `consumes` information
            - 两条 relations SHALL 通过
            - information element MAY 拥有自己的 Contract

          - **Endpoint constraint 违规**
            - relation endpoint kind 不满足显式 Metamodel constraint
            - validation SHALL 返回包含 relation 与 endpoint kinds 的 ERROR
        acceptanceCases: []
      - name: Relation 全图语义验证
        body: |-
          系统 SHALL 对 formal model 与 target Semantic Model 执行同一 relation validator。Validator SHALL 检查 endpoint existence、optional kind constraints、self-loop、duplicate、dangling relation 与 cycle；`precedes` cycle MUST 为 ERROR。

          - **Precedes cycle 被拒绝**
            - `precedes` relations 形成 cycle
            - SHALL 返回使用 canonical identities 的 cycle path

          - **不同机制连接同一 pair**
            - A `invokes` B 且 A `consumes` B
            - SHALL 接受两条不同 kind relations
            - 重复 `{source,kind,target}` SHALL 被拒绝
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
      - name: 读取完整评估依据
        body: |-
          Review SHALL 读取 Semantic Model、Change、当前项目状态与项目证据。

          - **Reviewer 形成判断**

            - Review 获取输入
            - 四类依据共同支持结论
        acceptanceCases: []
      - name: 评估目标实现质量
        body: |-
          Review SHALL 以 Change 要交付的改进目标为单位。有正式 Goal 时直接使用，按当前目标核对跳过的处置及影响。Snack 没有正式 Goal 时，从提案、设计和 Semantic Delta 识别相对独立的改进，包含仅跟踪修正的情况。每个目标的五维评价由一位 Reviewer 独立完成，分别用自然语言说明目标达成度、正确性、一致性、风险与影响、验证充分性，按需补充观察，给出简短建议。

          整体评价 SHALL 独立判断各项改进合起来能否解决用户原始问题、端到端结果是否符合预期、目标间有无冲突或遗漏、整体风险和重要证据缺口，并给出综合建议。默认一位 Reviewer 同时完成各目标与整体评价。大型 Change 可按相对独立的业务边界分组并行审查。并行各组构成一轮。主 Agent 逐份导入原始意见，收齐后综合调查，完成修正及必要复审。再针对当前提交另建整体委派，引用相关分组及复审意见，默认续用其中一位 Reviewer，必要时另请一位。整体 Reviewer 结合各组受审以来的实际变化独立核查组合效果，有矛盾或缺口时深入调查。
        acceptanceCases: []
      - name: 先证据后结论
        body: |-
          Review SHALL 对照目标模型全部适用承诺，遵循适用项目验证要求，按保证性质为各项改进的关键路径取证。工作流从实际入口核实代表性使用直至所需结果，跨步骤或组件的保证整体判断。即使概率低，仍深入调查有现实依据且后果严重的风险和重要既有行为的回归。其他保证按风险取证。默认在关键路径已有可信证据、重大风险已合理检查后即可结束主动搜索。项目明确要求更严格核查时按项目指导执行。

          Reviewer 可复用经独立核对、对受审提交仍适用的测试、运行结果及其他客观证据，按需自行复查或补充。实现者的结论、任务勾选和测试通过数量均不能证明行为成立。关键路径或重大风险的必要证据缺失时明确缺口并交主 Agent 补证。关键路径依赖外部系统时须核实与提交对应的真实环境证据。默认策略下，普通非关键且不涉及重大风险的情况仅缺证据时标为未验证，不据此阻止审查收束。任何已证实的目标偏差都要报告并解决。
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
          Apply 正常实施的 Change SHALL 至少取得一次独立整体 Review，只有用户明确要求时可跳过。小型 Change 可按规模和风险轻量审查。受审工作先提交，主 Agent 运行覆盖该工作及其可能影响的测试并取得通过结果；无法界定影响时运行全套测试。整体审查时，适用的目标与 Required Corrections 均应已完成、由用户明确跳过，或仅等待暂时无法取得的证据。主 Agent 将 Reviewer 无法从仓库取得或复现的证据存入 Exchange，在委派上下文中登记引用与已知缺口。Reviewer 继续审查可确定的内容；缺少必要证据时不能认定实施完成。

          实施中，建立或影响关键路径的已完成目标可独立验证，且剩余工作能从早发现问题中获益时，可提前局部审查。整体 Review 可复用仍适用的早审意见和证据，核实新增、变化及集成结果。
        acceptanceCases: []
      - name: 针对性复审
        body: |-
          主 Agent SHALL 在整轮发现处理后按修正复审指导、在 OPT 结束后按优化后复审指导，分别评估累计影响、风险和验证依据。默认对关键路径、重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据所依赖的机制时也应复审。影响明确、风险低且有充分证据时可依靠已有验证。补证后依据实际影响决定是否需要复审。

          复审 SHALL 聚焦指定修正或优化及其影响，判断原问题是否解决、有无新问题或回归、以前的其他结论是否仍成立、证据是否充分。只有原评价大范围失效才相应扩大到整个目标或 Change。确认已有发现的修正时优先续用原 Reviewer；反复未解决、怀疑盲区或重大风险需要第二个独立判断时可换人。人选不决定范围。复审中发现的实质问题继续交主 Agent 处理。
        acceptanceCases: []
      - name: 发现与交接
        body: Reviewer SHALL 追查失守的机制及其对其他保证的影响，按机制归集发现，说明影响、证据与原因，区分已证实失守、已验证成立和未验证的情况。说明影响结论的歧义及各读法的后果，分开报告当前目标的实现符合性和目标修订建议。核实修正是否只掩盖症状，单次未复现不足以证明已修复。实现或历史约束可能偏离用户当前意图时，指出依据和影响，交主 Agent 判断。核查应退役的旧职责与用户数据处置，包括差异之外的旧入口。影响目标行为的遗留逻辑及缺乏依据的行为变化属于 Review；仅涉及实现质量的机会交由 OPT 评估。交付评价与建议，具体修正及任务跟踪由主 Agent 安排。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 区分目标评价、整体判断与必要复审。
        acceptanceCases:
          - name: 分组不能代替集成判断
            body: 委派 1 的 Reviewer A 评价 G1、G2，委派 2 的 Reviewer B 评价 G3、G4。两位各自完整评价受托目标。两组均未发现需修正的问题。收齐并核实后，A 续任委派 3，引用 1、2。G2 的输出不能被 G3 读取，即使两组局部验证都成功，A 仍在整体评价中说明端到端失败及后果。3 只交付整体评价，1 和 2 保持原样。
          - name: 修正后直接评价整体
            body: 委派 1 由 A 审 G1、G2，委派 2 由 B 审 G3、G4，受审提交均为 C1。主 Agent 收齐并导入两组意见后，修正诊断字段名，验证并提交 C2。默认策略下影响明确、风险低、证据充分，分组的其余结论仍适用。A 续任独立编号的委派 3，引用 1、2，可另获修正背景，对 C2 独立评价整体效果。1、2 的评价仍归属 C1。
          - name: 提前审查后实施继续推进
            body: G1 已提交，G2 将复用它的解析机制。G1 在独立检出提前审查时，实施检出提交 G2。对 G1 的意见仍归属于早审提交，不能据此认定 G2 或组合结果已经受审。整体评价核对累计实现与集成结果。
          - name: 送审时出现无关修改
            body: 实施已经提交，实施检出中又出现一个不属于本 Change、未纳入基线的未提交文件。暂停委派并请用户决定如何处理。若在整体审查期间修改 Delta 而未提交，导入时拒绝该意见，处理改动后重新委派。
          - name: 外部环境暂时不可用
            body: 所需测试均通过，关键路径还需在暂不可用的真实环境中验证。主 Agent 在委派中写明缺口，Reviewer 可先审其余部分，明确该路径未获验证，夹具通过不能替代真实结果。补证前不能认定实施完成；补齐后按影响判断复审范围。
          - name: 无任务的已有实现
            body: Snack 的提案、设计和差量涵盖两项独立改进，未生成任务文件。用户选择先审查。一位 Reviewer 对识别出的两项改进分别提供五维评价与建议，并交付整体评价，无需另写目标清单。后续只记录 R1、R2 时，重新整体审查仍按两项实际改进评价，修正不充当改进目标。
          - name: 低风险修正与关键机制修正
            body: 默认策略下，仅修正诊断里的字段名，影响明确、风险低且主 Agent 已从真实 CLI 充分核对，可不再委派。改变 Record 原子写入机制时须独立复审该修正与影响。若委派新的 Reviewer，也不因此重审未受影响的目标。
          - name: 缺证与偏差
            body: 普通低风险边界有明确约定但缺验证证据，默认报告未验证，不单凭缺证阻塞。一旦实测同一边界产生错误结果，即使影响很小，也应报告偏差并由主 Agent 解决。
  element:reviewer:
    declaration:
      identity: reviewer
      kind: element
      parent: internal-agents
      title: Reviewer
      definition: Reviewer 是独立于实施判断、对受托范围提供基于证据的实现评价的 Internal Agent。它评估改进目标、集成效果或指定改动及影响，并对评价的依据与范围负责。它只读项目，交付意见与建议，处置和最终交付判断由主 Agent 承担。
    sections:
      - name: 独立取得 Review 证据
        body: |-
          Reviewer SHALL 从 CLI 核实的委派定位实际检出，读取 Change、目标语义、受审提交及相关项目证据，自主识别关键路径、现实风险与受影响行为。根据累计差异追踪必要的调用关系、依赖和测试，包括未修改的入口。独立核查修正是否掩盖症状、应退役的旧职责是否仍生效、数据处置是否越权。复用客观证据前独立核实其内容、覆盖、提交和结果。证据不足、结论可疑或风险重大时主动深入调查。

          分组后受托整体评价时，Reviewer 直接读取指定的原始意见，对照各自受审提交与后续修正，独立核实当前提交的组合效果。主 Agent 提供的补充背景可用于定位，判断依据仍由 Reviewer 核实。受托复审时依据原评价所审提交至当前 HEAD 的实际变化复核问题及其影响。
        acceptanceCases: []
      - name: 交付结构化 Review 结论
        body: |-
          Reviewer SHALL 在受托范围内给出有依据的自然语言评价和建议。承担目标评价时，对每个受托目标分别说明达成度、正确性、一致性、风险与影响以及验证充分性；负责整体时判断是否解决用户原始问题、端到端效果、跨目标冲突与遗漏、重要风险及证据缺口。针对性复审重点回答指定改动有何效果、是否引入回归、先前结论是否仍成立及证据是否充分。

          Reviewer 负责按机制归并发现，分别说明已证实的偏差、已核实仍成立的情形与未核实范围。歧义影响结论时，指出具体依据和各合理读法的后果，交主 Agent 处理。对现行目标的符合性评价与语义修订建议分开交付。完整评价写入 Exchange，向主 Agent 返回文件位置与简短摘要，突出判断、值得关注的发现、相关目标和建议。由主 Agent 导入并决定处置。
        acceptanceCases: []
      - name: 保持只读且不修改项目与任务
        body: Reviewer SHALL 只写本次 Exchange 中自己的意见与工作资料。对项目实现、Change 制品、任务、Quality 和 Git 历史只读。可自主使用环境工具运行无外部副作用的检查；涉及真实副作用的操作只审阅已有证据。发现职责外的重要问题时报告影响与依据，继续不受影响的工作。输入无效、受审对象不清或发现 HEAD 改变时，向主 Agent 报告委派问题，不出具意见。
        acceptanceCases: []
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
          Reviewer SHALL 对受托工作涉及的改进目标、Required Corrections、适用的 Delta Sections 和设计决定执行 Locate → Read → Analyze → Cite → Judge → Explain。以 `git diff <baseCommit> HEAD --name-only`、语义关系、仓库检索和 Section 用语定位实际实现与测试，追踪相关调用方及依赖，包括未修改的文件。在作出肯定或否定判断前读取判断所需的材料。

          语义依据引用投影中的 Element identity 与 Section 或相应设计决定。实现依据引用最终提交中的路径与行范围。缺失性判断给出检索命令与空结果。只报告实际检查的范围，差异片段和任务勾选本身不能证明行为。

          先依据当前契约、提交及行为证据独立判断，再对照 Quality 已记录的历史意见与相应提交。同一保证曾被指出失守时，标出当时的提交，依据证据区分修正不完整、此前遗漏、后来引入的回归或需求变化。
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
          Reviewer SHALL 读取提案、设计和存在时的任务文件。用 `xirang expected` 先取索引，再取得与受托工作有关的期望内容。只有空索引才能判定无语义差量。结合目标 Contract 与 Acceptance Cases、Declaration、Relationship、Metamodel 和 View 中适用的语义判断实现，CLI 已完成的确定性结构检查无需重复。

          有正式目标时以 Goal 组织评价；无正式目标的 Snack 从提案、设计和差量识别独立改进，即使已有修正文件也一样。跳过项按当前语义核对处置结果，其历史引用不证明当前实现有依据。对累计变更中的行为变化，若没有适用的 Goal、Delta Section 或设计决定为其提供依据，报告该变化。实现与设计决定矛盾时，即使代码注释解释了偏离也须指出。某个文件没有预列本身不表示越界。

          职责全部或部分移出原位置时读取 `.xirang/references/implementation/code-retirement.md`，检查旧入口、专用实现和回退路径是否仍在生效，以及数据处置是否超过授权。即使旧位置不在 diff 中或外部行为保持不变也适用。影响目标行为的残留报告其实际影响；纯实现质量机会交 OPT 评估。
        acceptanceCases: []
      - name: 改进目标的五维评价
        body: |-
          每个受托改进目标 SHALL 由同一位 Reviewer 完整评价。评价围绕实际目标组织，五个维度分别回答：

          | 维度 | 判断内容 |
          | --- | --- |
          | 目标达成度 | 实现了哪些预期改进，还缺什么 |
          | 正确性 | 关键路径和正常使用的实际结果是否正确 |
          | 一致性 | 实现、用户意图、目标模型及设计决定是否一致，哪些历史语义可能已不适用 |
          | 风险与影响 | 哪些已有行为会受影响，触发条件及后果是什么 |
          | 验证充分性 | 可信证据支持哪些结论，还有哪些值得关注的缺口 |

          取证深度由共享的 Guarantee check 和项目适用的范围指导决定。
        acceptanceCases: []
      - name: 证据复用与发现归因
        body: |-
          Reviewer SHALL 遵循共享的 Evidence and Test Quality Guidance 和 Guarantee check。复用客观证据前核对提交、内容、覆盖及实际结果，自主决定重跑或补查的范围。只执行无真实外部副作用的检查。关键路径依赖外部系统时，审阅绑定提交的真实环境证据；缺少证据时明确未验证的部分，夹具结果只说明项目可控部分。已有可信证据时，仅在持久测试有明确回归保护收益时建议保留。

          发现失守时定位产生问题的机制，依 Guarantee check 确定调查深度，核查它还可能影响的其他情形及保证。诊断故障或判断修正是否掩盖症状时，读取 `.xirang/references/debugging/diagnosis.md`。每个机制归并报告一项发现，指出关联的具体保证、已证实失守的情况、检查后成立的情况及未能检查的范围。缺陷说明预期、实际及已证实的原因，原因未定时仍报告已证实的故障，区分已知事实与假设。证据问题说明当前实现的结果、能穿过已有验证的合理回归和证据覆盖到哪一步。

          措辞有多种影响结果的读法时，引用原文，标明对应 identity 与 Section 或具体设计决定，解释各读法如何影响评价。依赖未决解释的结论待裁决后作出。对明确承诺按当前目标评价，语义修订建议与实现符合性发现分开报告；两者可同时成立。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 以实际证据、评价内容及交付结果判定。
        acceptanceCases:
          - name: 复用 3000 项测试的证据
            body: Apply 已在受审提交执行 3000 项测试并通过。Reviewer 可复用经核实足以证明行为的结果。若这些测试都未覆盖一条关键路径且无其他可信证据，Reviewer 指出缺口，说明何种回归仍会通过这些测试。
          - name: 同一导出机制影响两个入口
            body: Candidate 页面按所选模型导出，Change 页面与深链恢复后的页面却按正式模型导出。Reviewer 归为同一机制的一项发现，写明两个失守入口、核查后成立的 Formal 页面及未查范围。
          - name: 历史意见与新增回归
            body: 提交 A 的意见曾指出某项保证失守，提交 B 已修正且有证据，提交 C 改动另一调用方后再次失守。复审依据 C 的入口及相关差异，指出 A 的历史评价和此次回归，不把 C 的问题说成 B 时已存在的遗漏。
          - name: 已勾选的目标缺少关键依据
            body: G1 已勾选，主 Agent 声明已经完成，但没有证据表明其关键路径能取得预期结果。Reviewer 报告对应目标与证据缺口，不据此声称已验证或已证实违约。
          - name: 判断范围有多种读法
            body: 设计决定 D5 写“独立检出才可复现这组目标的自查依据”，未说明是否包含仓库本地 Git 属性覆盖。自查实际读取的已跟踪与未跟踪文件在独立检出中均可用，本地 Git 属性覆盖却无法还原。Reviewer 引用 D5，说明按文件范围成立、若包含本地属性则不成立，交回范围疑问。
          - name: 受托对象不清
            body: 复审上下文只写“修正导出问题”，同一提交有两个可分别指代的修正，无法确定受托对象。Reviewer 向主 Agent 指出歧义，不写 opinion 文件。
          - name: 区分文件范围和行为范围
            body: 为 G1 的导出功能修改了任务未列出的共享组件，改动有目标和契约依据，不因文件未预列而报告越界。该组件同时改变另一入口的默认输出，既无目标、差量条款或设计决定支持，又与原设计决定冲突。即使有注释说明动机，也报告实际变化及冲突。
          - name: 实现质量与目标偏差
            body: 一处未使用的局部变量不影响目标行为，可反馈给 OPT。另一入口仍按已退役的规则改写用户数据，Reviewer 核对授权和实际结果后报告偏差，即使该入口不在本次 diff 中。
          - name: 一个机制影响不同保证
            body: 同一保存机制在失败时覆盖原文件，并且在取得授权前就已写入。两项偏差均有证据时合为一项发现，分别指出受影响的保证；核实成功路径成立而中断时的行为未查时，分别说明。
  element:section:
    declaration:
      identity: section
      kind: element
      parent: element-contract
      title: Section
      definition: Section 是 Element Contract 中具有稳定 identity 的规范性语义单元，用于表达宿主 Element 在自身抽象层级上一个可独立演进的机制或规则体及其蕴含的承诺。它是 Contract 的顶层大点：组内以自由形式完整表达该机制，不限定表达载体，也不要求固定的子标题结构。
    sections:
      - name: 作为 Contract 的差量单位
        body: |-
          Section SHALL 具有稳定 identity，并作为 Semantic Delta 直接作用于 Element Contract 的最小单位；identity 由宿主 Element identity 与 Section 标题共同确定，跨模型全局寻址使用 `<element identity>#<title>`。

          - 目标状态只改变一个 Section 时，Semantic Delta 直接寻址该 Section，而不替换整份 Contract。
          - Section 标题发生变化表示旧 Section 与新 Section，而不是同一个 Section 改名。
        acceptanceCases: []
      - name: 业务规格覆盖的必备大点
        body: |-
          声明 `contractFormat: business-specification` 的 Kind 所属 Element Contract SHALL 包含四个固定英文 Section：`Scope and Non-goals`、`Business Logic`、`Edge Cases and Exception Handling`、`Key Acceptance Cases`。CLI SHALL 校验这些 Section 的存在、唯一性与非空内容；通用概念 Contract 不自动适用。

          - 业务目标由 Element Declaration 的 `definition` 表达，不重复为 Section。
          - 关联业务机制及其图示 SHALL 集中在 Business Logic 内；+N 仅用于值得独立维护的机制，名称自由。
          - Key Acceptance Cases SHALL 包含至少一个非空 Acceptance Case，作为验收与验证的规范依据；案例按信息增量选择，不按类型配额；其它 Sections SHALL NOT 使用 Acceptance Case。
        acceptanceCases: []
      - name: 以独立机制划定 Section
        body: |-
          Section SHALL 表达宿主 Element 在自身抽象层级上一个可独立演进的机制或规则体，连同它蕴含的承诺。只有当一个机制能够单独新增、修改或移除时才划为独立 Section；SHALL NOT 按句子、`SHALL` 数量或单条承诺机械拆分。

          - 机制内部的步骤、规则、条件与结果留在同一 Section，可用无 identity 的子标题自顶向下组织；只有值得独立维护的机制才提升为独立 Section。
          - 只复述 Declaration Definition 或 sibling Sections 而不增加规范承诺的内容不构成 Section；独立的不变量、顺序、原子性、一致性与完成条件仍须表达，但不要求各自成为 Section。
        acceptanceCases: []
      - name: 正文载体与表达边界
        body: |-
          Section 正文 SHALL 以最能完整表达该机制的形式书写，SHALL NOT 被限定为固定载体或固定子标题结构；规范 SHALL NOT 因缺少某类结构、某个子标题或某种载体而判定 Section 无效。

          - 载体可以是散文、列表、表格、决策表、公式与输入输出依赖表、伪代码块、事件三元组、状态机、时序图或其它更贴合语义的形式，一个 Section 可混合多种载体。组内子标题不构成 identity，不参与差量寻址。
          - 正文 SHALL 保留原文；规范关键词按 Markdown 正文文字判定，不把示例或链接标题当作承诺。Markdown 注释块中的 Section 与 Acceptance Case 标题不产生身份，不需解释块内 HTML 标签。
          - 正文中对语义对象的引用 SHALL 使用其稳定 identity；读取点分标识符时将其作为 identity 查询，SHALL NOT 从 dot segments 猜测固定层级。
          - 正文表达规范语义与机制，SHALL NOT 直接搬运编程语言语句、遍历下标、指针或语言级数据结构 API；实现选择、被否决方案与代码组织说明路由到 `design.md` 或 `tasks.md`，表达机制可使用中性动词与统一缩进。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 寻址 SHALL 以 Section identity 为准。
        acceptanceCases:
          - name: 内部子标题不构成差量目标
            body: Business Logic 中有“超时处理”子标题时，只能以 Business Logic 的 Section identity 寻址，不能单独以该子标题作为 Section 差量目标。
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
  element:semantic-delta-entry:
    declaration:
      identity: semantic-delta-entry
      kind: element
      parent: semantic-delta
      title: Semantic Delta Entry
      definition: Semantic Delta Entry 是 Semantic Delta 的组成单位。每个 Entry 由修改语、entity type 与 identity 构成：修改语确定应用方式，entity type 与 identity 共同确定作用对象；Entry 的 entity type 覆盖 Element Declaration、Section、Relationship、Element Kind、Relationship Kind 与 Authored View。
    sections:
      - name: 使用统一修改语
        body: |-
          Semantic Delta Entry SHALL 使用 ADDED、MODIFIED 或 REMOVED；ADDED 与 MODIFIED SHALL 携带对应实体的完整目标内容，REMOVED SHALL 只声明 entity type 与 identity。

          - **修改规范性实体**

            - 一个现有实体在目标状态中内容变化
            - MODIFIED Entry 直接声明其完整目标态而不叙述变化过程

          - **新增 element**
            - delta 在 `ADDED` 中声明 element
            - payload SHALL 包含 stable identity、kind、parent、title、definition 与完整目标 metadata
            - identity SHALL 不存在于 Formal Model

          - **修改 parent**
            - `MODIFIED element` 的 target parent 与 Formal Model 不同
            - Target SHALL 保持 stable element identity
            - validation SHALL 重新检查 containment 与 Metamodel constraints
        acceptanceCases: []
      - name: 以实体粒度作用
        body: |-
          Entry SHALL 作用于 Element Declaration、Section、Relationship、Element Kind、Relationship Kind 或 Authored View；同一 entity type 与 identity 在一个 Delta 中 SHALL NOT 存在冲突操作。

          - **检测冲突操作**

            - 同一实体在一个 Delta 中出现互相冲突的 Entries
            - CLI 拒绝该 Delta
        acceptanceCases: []
      - name: 限制 Relationship 操作
        body: |-
          Relationship Entry SHALL 只使用 ADDED 或 REMOVED，因为其有向 source-kind-target 全部内容就是 identity。

          - **改变 Relationship**

            - 目标状态需要不同的 Relationship 三元组
            - Delta 移除旧三元组并新增新三元组
        acceptanceCases: []
      - name: 保持 Relationship 三元组唯一
        body: |-
          Relationship identity SHALL 为 `(source elementId, relationship kind, target elementId)`，同一 tuple SHALL 最多存在一条 relationship；endpoint 或 kind 变化 SHALL 使用 `REMOVED + ADDED`。

          - **重复三元组被拒绝**

            - 同一 `{source, kind, target}` 在一个 Delta 中重复
            - validation SHALL 拒绝该重复并保持旧三元组不变
        acceptanceCases: []
      - name: 将 Acceptance Case 变化归入 Section
        body: |-
          Acceptance Case 的新增、修改或移除 SHALL 由宿主 Section Entry 的完整目标内容表达。

          - **修改 Section 的验收行为**

            - Change 改变一个 Section 的 Acceptance Cases
            - Delta 使用 MODIFIED Section 而不创建独立 Acceptance Case Entry
        acceptanceCases: []
      - name: 省略的属性不得存在于目标态
        body: |-
          ADDED 与 MODIFIED 声明实体完整目标态时，omitted optional 直接属性 SHALL NOT 存在于 Target Model。

          - **MODIFIED 省略可选属性**

            - MODIFIED Element Declaration 未声明某个可选字段
            - Target Model 中该字段 SHALL 不存在
        acceptanceCases: []
      - name: 作用于 Element Contract 的 Entry 以 Section 为对象
        body: |-
          Element Contract Entry SHALL 以 Section 为粒度，而不是整份 Contract。

          - **修改 Contract 中一项语义**

            - Change 只改变一个 Section
            - Delta 只寻址该 Section 的 identity 与完整目标内容

          操作与 identity 在输入层判定；新增、修改映射到完整目标 Section 后 SHALL 按 Formal 的正文规则校验关键词，不重查未改动 Section。删除只声明 identity，无目标正文；完整目标的结构与引用校验不因此缩小。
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
          Semantic Model SHALL 在可扩展 Metamodel 约束下，以按项目需要逐层精化的 Hierarchical Elements、显式 Relationships 与 Views 完整表达项目用户意图。用户与 Agent 无须猜测模型层级、契约与关系，在各自关注的抽象层级都能判断 Elements 如何关联、各自承担什么职责、在何种条件和约束下必须保证什么结果，包括影响判断的重要例外。完整性不要求穷举满足同一承诺的内部实现步骤。

          遵循明确的实现约束。保持目标语义的常规、稳定、低影响细节可按项目惯例推导并说明依据。合理选择会导致实质不同的用户可观察结果、用户义务、风险或架构取舍时，须先请用户裁决，将结论按性质落实到相应语义或设计制品。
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
  element:semantic-validation:
    declaration:
      identity: semantic-validation
      kind: element
      parent: semantic-model
      title: Semantic Validation
      definition: Semantic Validation 定义 Semantic Model 语义验证器的检查契约：ownership cardinality、precedes DAG、metadata 完整性、结构化错误输出与 Kind 约束执行。它以当前四分区 Semantic Model 为对象，不依赖 LikeC4 nesting 或 legacy spec registry。
    sections:
      - name: 语义验证器 SHALL 检查 ownership cardinality
        body: |-
          语义验证器 SHALL 将层级 containment 解释为 abstraction/refinement，而非 domain ownership。语义内容为空时校验通过；非空模型 SHALL 恰有一个 Project Root；每个非 root element SHALL 恰有一个 parent，containment SHALL 无环，并 SHALL 遵守 Metamodel 中显式声明的 parent/child constraints。

          - **检测缺失 Project Root**
            - 模型已有语义内容（例如仅声明根 Kind `hello-project`），但没有 Project Root Element 实例
            - SHALL 返回 `MISSING_PROJECT_ROOT` ERROR

          - **检测多个 Project Roots**
            - 新版 model 包含多个 root elements
            - SHALL 返回 `MULTIPLE_PROJECT_ROOTS` ERROR
            - SHALL 列出 root element IDs

          - **检测 containment cycle**
            - parent chain 形成 cycle
            - SHALL 返回 `CONTAINMENT_CYCLE` ERROR
            - SHALL 展示 cycle path

          - **默认开放与显式约束**
            - Metamodel 未声明 kind pair constraint
            - nesting SHALL 通过
            - Metamodel 明确禁止该 parent/child pair
            - SHALL 返回 `INVALID_CONTAINMENT` ERROR

          - **Root 缺失或重复**
            - 非空模型不包含 Project Root 或包含多个 Project Roots
            - validation SHALL 返回 ERROR
            - SHALL 列出检测到的 root element IDs
        acceptanceCases: []
      - name: 验证器 SHALL 检测 precedes cycle
        body: |-
          验证器 SHALL 确保 `precedes` relations 形成有向无环图，并 SHALL 对任意 element kinds 使用 canonical identity 报告 path。

          - **检测简单 cycle**
            - `precedes` relations 为 A → B、B → C、C → A
            - 运行语义验证
            - SHALL 返回包含 A → B → C → A 的 ERROR

          - **检测自环**
            - element 声明 A `precedes` A
            - SHALL 返回 self-loop ERROR

          - **DAG 通过验证**
            - `precedes` relations 形成 DAG
            - cycle validation SHALL 通过
        acceptanceCases: []
      - name: 验证器 SHALL 检查 metadata 完整性
        body: |-
          验证器 SHALL 检查每个新版 element 包含唯一、非空 identity 与完整 Definition，并通过 identity source index 检查 contract completeness。

          - **缺失 identity**
            - 新版 element 未声明合法 identity
            - SHALL 返回 `MISSING_IDENTITY` ERROR

          - **重复 identity**
            - 多个 elements 声明相同 identity
            - SHALL 返回 `DUPLICATE_IDENTITY` ERROR
            - SHALL 列出冲突 identities

          - **Required contract 缺失**
            - element kind 的 `contractPolicy` 为 `required` 且该 element 没有 Contract
            - SHALL 返回 `MISSING_REQUIRED_CONTRACT` ERROR

          - **Optional contract 缺失**
            - element kind 的 `contractPolicy` 为 `optional` 且该 element 没有 Contract
            - SHALL NOT 产生 issue

          - **重复 elementId**
            - 多个 elements 声明相同 `identity`
            - SHALL 返回 `DUPLICATE_ELEMENT_ID` ERROR
            - SHALL 列出冲突 FQNs

          - **重复 elementId 被拒绝**
            - 两个 elements 声明同一 `identity`
            - validation SHALL 返回 ERROR
            - SHALL 报告两个 elements 的 FQN

          - **Required contract 完整**
            - required element 在其宿主 `elements/` 单元正文中携带 Contract（Sections 非空）
            - contract completeness SHALL 通过

          - **Required contract 缺失（kind policy）**
            - required element 没有任何对应 Contract
            - validation SHALL 返回 source completeness ERROR

          - **Optional contract 缺失（kind policy）**
            - optional element 没有对应 Contract
            - validation SHALL 通过且 MUST NOT 报缺失 contract warning
        acceptanceCases: []
      - name: 验证器 SHALL 提供结构化错误输出
        body: |-
          验证结果 SHALL 区分 errors 与 warnings，并为 root、element identity、containment、contracts 与 relations 提供稳定 code、message 和可选 element ID。

          - **结构化验证结果**
            - 运行完整 validation
            - SHALL 返回 errors 与 warnings 数组，errors SHALL 阻止验证通过，warnings SHALL NOT 阻止通过

          - **验证通过时无 errors**
            - root、identity、containment、contracts 与 relations 全部合法
            - result SHALL 为 success 且 errors 为空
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

          common SHALL 由两部分组成：公共基础承载 Philosophy、Semantic foundation、Key path、Load and reuse（含缺少必需 skill 或 reference 即为具体阻碍）、Large output、配置使用核心（context 读取与 hook 作用范围）及外部系统按需入口；主 Agent 部分承载阶段路由、用户权限与回合推进、阶段切换时的规则选择与按受托角色的 description 提供委派信息和适用的项目约束、写制品前读取 `.xirang/references/configuration/use.md` 的触发，以及配置修改与分解方法编写入口。主 Agent 的 common 交付两部分；Reviewer、Optimizer 制品在生成时内联公共基础，不含主 Agent 部分，也不加载 common。common 只保留进入即需要的内容：按步骤或条件才需要的内容由 reference 承载并在阶段或步骤的触发处读取；已由阶段、共享片段或 reference 触发的入口不在 common 重复登记。

          common SHALL 交付英文 Philosophy，依次表达：Xirang 是结构化的人类意图，其根本出发点是让用户以更少的注意力理解和决策项目，并让 Agent 将其编译为与意图一致的产品；Change 的 Semantic Delta 应用于当前 Semantic Model 确定 Expected Semantic Model，`proposal.md`、`design.md` 与 `tasks.md` 解释原因与做法、不定义目标语义，冲突时以 Delta 为准；完整的 Semantic Model 在每个抽象层级都说清 Elements 如何关联，以及各自在适用条件和约束下必须提供的保证；Agent 忠实将已授权意图落实到项目，现有代码是实现证据，不得悄悄覆盖已确认意图或 Semantic Model；流程指导给出默认值，能陈述具体理由时可以偏离并写明理由，已确认意图、用户授权、门禁、协议格式、角色写入边界与关键路径保证的可信证据不是默认值。该定义片段不承载存储分区、真实编译器管线、语法细则或阶段执行步骤，不受制品 proseLanguage 覆盖。

          用户只加载 common 并表达阶段意图时，Agent SHALL 读取相应阶段 skill；直接加载阶段时补齐缺失 common，保留已选阶段。用户调用阶段 skill 即进入该阶段；Agent 自行加载阶段 skill（按描述匹配自动加载或只为查看规则）不改变当前阶段。阶段正文保留职责、动作、输入权威、停止/确认条件及输出交接，完整规则仅在负责的 common/reference 维护，入口保留触发和必要提醒。common 的阶段路由只给出阶段到 skill 的对应表、各阶段用途与定位规则，不以示例句列举意图说法；意图不能确定有后果的阶段选择时先澄清。

          skill 与 reference 中读取或加载 reference 的指令，含义为具备其完整当前内容，而不是重读；各入口不重复复用限定。同 Agent、同项目且指导仍有效可用时跨阶段复用；新 Agent、必要正文丢失或指导变化时取得所需内容。Reviewer、Optimizer 的公共依据来自其制品内联的公共基础，按同一复用规则判断所需 reference 是否可用，保留受托角色及权限，不选择用户阶段。主 Agent 已读不等于子 Agent 已读。缺少必需的 skill 或 reference 时报告为具体阻碍，不在缺少其指导时继续。

          #### 关键路径与大输出

          common SHALL 定义 Key path：Change 作出一项或多项改进，其关键路径保证是承载这些改进、构成该 Change 主要交付内容的保证；任一关键路径保证失守，Change 即未达成目的；每项改进均由关键路径保证承载。common 只给出该定义，不列举各阶段义务；各阶段引用该定义；设计说明关键路径与验证方式，实施、审查和优化按同一 Guarantee check 取证，不在会话或制品中另行建立、维护或恢复逐项保证清单。

          common 主 Agent 部分的 Decisions 小节 SHALL 定义 Decision tiers，所有阶段在让用户参与前先对每个待决事项分级；各阶段引用该分级，不另行维护判定标准或问法：

          1. 用户裁决：会改变用户已确认的意图（无论在 Semantic Model、Record 还是本次对话中），或第 2、3 类都无法确定。Agent 以用户熟悉的说法依次说明它涉及什么、为何出现、所涉现有约束为何被引入、当前状态（有助时举例）、各选项及后果与推荐，其中包含经工具、子代理或 Review 获知而用户尚未看到的信息、省略已说过的内容，一次只问一个聚焦问题；同一决定影响多项发现时一并说明；用户回答前不把该选择当作已定。
          2. 可推导默认值：能从用户已表达的内容（含最初请求）、已确认约束或常见做法明确得出。Agent 自行决定，并在推导出后的下一次回复中连同推导依据呈现；可多条一并呈现，存在下一个用户裁决问题时与其一起呈现，不为此单独停下等待，也不留到 Design Summary 统一说明。用户回复时未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。用户已表达的偏好与要求不再重复询问；已确认意图能确定答案时，不请用户修正 Agent 自身的错误。呈现不替代第 1 类所需的确认。
          3. 事实：项目证据或实验能得出，包括现有内容是什么，以及在决定依赖它时，它为何被引入、该理由是否仍成立。引入理由说明当时有什么需要，以及引入这项内容如何满足该需要。建议去留时须能指出支持当时需要及满足方式的证据；证据不足时说明缺哪项事实，不据此推荐。先查证或实验，仍无法确定时才询问用户，并指出缺少的事实。

          common SHALL 规定：预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），先写入文件，再只读取所需部分（如失败项、汇总统计或相关片段）。该规则在公共基础中，适用于所有阶段及内联公共基础的 Reviewer、Optimizer；Experimenter 不加载 common，由其角色内容直接规定同一规则。

          common 公共基础的按需入口 SHALL 登记：设计、实现或验证依赖外部系统的行为时，读取项目根 `.xirang/references/implementation/external-systems.md`。该入口只在公共基础登记，各阶段与内联公共基础的 Reviewer、Optimizer 经此取得；阶段 skill 与 Apply 实施指导不另设触发句。

          #### 配置与模型读取

          common 公共基础 SHALL 包含配置使用核心和 `xirang config project --select context` 入口：加载后读取项目背景并原样遵循其含义、Markdown 与多行内容，同项目当前内容未变可复用，自行修改、换项目或上下文丢失后重读；不重解 raw YAML；hook 内容只在其点生效，每个点的位置给出自身读取指令，CLI 结果携带 hooks 内容时按该点的指导遵循，作为内置指导的附加要求。写制品才需要的 proseLanguage 与 canonical tokens、配置与指导不写入制品由 `.xirang/references/configuration/use.md` 承载；主 Agent 在编写或修订 Change 制品、Record、Candidate 单元或其他受工作流管理的文档前读取它，Propose、Snack、Build 在写作入口保留读取提醒。Apply、受托改进的 Optimizer 与 Archive 在撰写提交说明前以 `config project --read git.commitGuide` 取得指导；隔离与合并配置由 Git 扩展内容自行读取。生成指导中的 `xirang config project --select` 查询一律不带 `--json`；`--read decomposition`、`--read reassessment`、`--read optReassessment` 与 `--read git.commitGuide` 分别读取指向文件。

          用户请求修改配置时 SHALL 按需加载项目根 `.xirang/references/configuration/edit.md`，取得授权范围、长期/本次、字段选择、内容保留、重读校验与简短报告规则；此入口不授予只读角色写权限。

          模型导航 SHALL 按有限 search 候选、outline 整体层级、impact 局部影响和显式 identities 的 query/query --contract 展开。读取仅涵盖当前决策需要的对象，完整 Declaration/Contract 不摘要、不截断、不从名字或代码猜测。不批量 query 全部 impact 结果；snapshot 保留给必要全局诊断，默认 onboarding 不使用它。整体理解丢失时先恢复 outline，具体语义缺失时查询其 identity。各阶段与内联公共基础的角色在导航或解读 Semantic Model 前读取 `model/context.md`，由各自入口给出触发；Build 在概括已有模型与选择基线前同样读取。以 `xirang expected` 读取 Change 目标语义时，先取得改动索引，再读取当前问题所需对象，只在需要全部改动目标时使用 `--all`；该用法只在 `model/context.md` 维护，且不以“存在活动 Change”为选用条件。选用它的只有 Apply、Reviewer、Optimizer，由各自触发句决定，不分别读取 Delta 文件与当前 Contract 再自行合并；Explore、Propose、Snack 保持各自读取 Change 制品的方式。

          公共基础 SHALL 提供 `.xirang/references/cli/use.md` 的按需入口。面向 Agent 直接阅读的日常 CLI 示例省略 `--json`，保留 `--preview`、`--details`、`--history` 及其他决定范围的参数；需要程序处理时可选支持的 JSON 模式，不假定两种呈现逐字段相同。扩大读取前说明具体问题。并发只用于独立小查询，不输出过量原始嵌套 JSON。

          #### 分解与阶段工作

          Build/Explore/Propose/Snack 仅在形成或重组 hierarchy 时，按 `config project --read decomposition` 的输出取得有效方法；普通 Contract-only 工作不加载它。框架父子精化、同级 MECE、广度优先和用户授权纪律由 semantic-authoring 承载，项目方法决定具体分解维度；不要求每层机械等待确认。

          创建或修改项目方法时，common SHALL 路由到 decomposition-authoring 指导；方法是项目维护的独立 Markdown，通过 decomposition 选择。日常使用方法不预加载编写指南，不修改受管默认文件替代自定义方法。

          Build SHALL 确定探索范围与权威依据，编写 build.md 和四分区 Candidate，使用 candidate validate 并经用户确认提升；不依赖内部 Agent 可用性。Propose 对照当前意图审视已有承诺和实现，查清可能妨碍目标的约束及后果。Apply 按目标模型、适用的任务与当前代码实施；有普通目标时以 Goals、Contract、Verify 对齐，跳过项保留历史处置，修正按实际跟踪需要写入，具体测试工作由 Apply 决定。适用工作身份通过共享片段取得测试质量指导的读取条件，按需读取测试质量和语义写作指导，复用有效内容。

          实验路由 SHALL 由 `.xirang/references/experiments/routing.md` 承载：主 Agent 亲自执行需要用户实时参与的实验，输出无论大小都写入文件，只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 在运行或委派实验前读取它，Apply 在可行性问题需要实验解决时读取它；common 不包含实验路由。

          Snack SHALL 明确适用于已发生代码变化，可接收显式 Change 名或检测活动 Change。证据包括 conversation context、working-tree、staged、HEAD 及用户指定 commit/range；对照模型识别影响和 Contract 覆盖，按缺失、陈旧、不一致或已一致状态有条件地调和 proposal、design、Semantic Delta，形成时不生成 tasks.md，已一致内容不重写。描述与正文均须表达此边界。调和指导交付形成方式、预览校验以及直接归档、先审查或继续开发的选择；用户选择先审查时一并交接已有实现之前的基线起点。

          #### 用户权限与回合推进

          common 主 Agent 部分 SHALL 以 `User authority and turn flow` 一节统一承载用户授权与行动规则，分为 Decisions、Authorization 与 Continuing and stopping 三个小节，各回答一个问题，不编号为顺序流程。阶段 skill 与 reference 删除被其覆盖的授权句，只保留本阶段特有的门禁与动作处的必要提醒（如 Build 的替换询问与 digest 确认）；Reviewer 也读取的 reference 中的授权句（代码退役的数据处置、外部系统的真实操作）保留在原处。

          Authorization SHALL 以原则判断，不逐条登记动作：超出用户授权范围的动作及独立授权动作——任何模式的归档、提升 Candidate——以及在当前工作内无法撤回或影响超出当前工作的动作——替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent——须先取得用户的明确同意。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有确认保留（Build 提升前的 digest 确认、交付缺口须获知情批准、放弃须用户明确选择）。Agent 自行加载阶段 skill 不改变当前阶段。只为动作做准备、使其可行或提出它的情形不构成授权：确认设计、完成上一步、呈现选项。

          用户 SHALL 可随时以自然语言切换阶段，不要求当前阶段完成或产出被接受。遵循当前阶段的规则与职责。common 的 Stage entry SHALL 指导主 Agent 依据整体目标调查履职所需情况，按当前阶段职责和权限行动，将有价值的职责外发现交相应阶段或按 Decisions 提请用户处理，继续不受影响的工作。common 的 Continuing and stopping 统一指导主 Agent 在恢复工作或情况变化时，根据整体目标和当前证据决定复用、修订或重做哪些工作；请另一位 Agent 接续委派时，说明进展和下一步。各阶段保留适用的触发、准备、确认、校验与授权门禁。Authorization 只规定授权范围与边界，设计修改的决定权由 Decisions 与相应阶段的确认规则规定。对于同一个 Change，按 Explore → Propose → Apply → Archive 的顺序授权至用户指定阶段。范围内按需自由往返，超出范围先取得明确授权。多阶段计划按用户指定顺序执行，满足中间审阅与开始实施的阶段授权。限制和撤回优先，不延伸到其他 Change、Build 或 Snack。阶段转变和 Apply 内转入实验随下一项工作告知，不为告知单独停顿。

          common 不设受托子代理默认等待预算；没有明确提醒约定时，经过时间或一次等待读取超时不触发用户询问；明确约定时按约提醒。Continuing and stopping SHALL 适用于所有阶段：已授权工作做到其范围终点，包括完成该范围内用户要求的调整之后；进度随下一项动作报告，不单独发出只报进度的回复，没有工具调用的回复即结束回合；仅在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent，或已授权范围的输出完成时结束回合。

          #### 生成与验证

          skill 的 name、description、license、compatibility、metadata SHALL 写为合法 YAML 字符串，解析后保持模板值。源模板、工具投影与行为验证一致；不以自然语言全文、标题顺序或字节快照代替关键协议、门禁和禁止操作的验证。

          上下文优化 SHALL 先取消无必要调用和读取，再删无用回执与重复内容，再缩小范围，最后选择紧凑表示。相同任务目的和场景比较 stdout/stderr、文件读取及累计开销，未运行 tokenizer 不报告 token 节省；不把同量内容从 CLI 搬到文件当收益。行为比较控制模型和设置，覆盖重复及不同场景，检查产物、加载、暂停、返工、耗时与可得 token；必要语义或确认缺失属于回归。

          #### hook 读取指令

          生成工作面 SHALL 在 hook 表登记的每个显式读取位置写入一行 `Follow the output of \`xirang hooks --read <point>\`.`；空点也保留指令，读取结果为空。阶段 `.before` 与角色 `.before` 位于各 skill 与角色说明的入口位置；自查、Opt、主动读取的阶段 `.after` 与制品 `.before` 位于 hook 表登记的位置。仅因补齐 common 不重新选阶段，也不预读其他点的内容；同一点在同项目且内容仍可用未变时复用，读取失败报告，不伪称已加载。

          公共配置指导 SHALL 表述为：“Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes a `hooks` section, follow it as that point's guidance. Hook guidance adds to built-in guidance rather than replacing it.”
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
            body: 仅有 staged 变更时也能定位影响；制品与实现、模型一致时不重写，缺失语义时形成 Delta；任一情形都不生成 tasks.md。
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
          - name: 关键路径定义
            body: 一个 Change 包含两组改进：承载每组改进的保证都是关键路径保证，其中任一失守即判定 Change 未达成目的。common 只给出该定义；阶段义务从各阶段指导读取，common 不列举。
          - name: 大输出写入文件
            body: 运行完整测试套件时，主 Agent 将输出写入文件，只读取失败项与汇总统计；Reviewer 运行测试、Experimenter 保存页面 dump 时同样先写入文件，只读取相关片段，不把完整输出读入上下文。
          - name: 外部系统按需入口
            body: 设计依赖第三方网站登录流程时，Agent 经 common 公共基础的按需入口读取 `.xirang/references/implementation/external-systems.md`；只涉及本地逻辑的工作不读取。Explore skill 与 `apply/implementation.md` 中没有该 reference 的另设触发句。
          - name: 读取指令不等于重读
            body: 同一 Agent 在 Explore 已读取 `records/use.md`，切换到 Build 时遇到“MUST read”该文件的指令：内容仍完整可用则直接复用；上下文丢失或文件已更新则重新读取。
          - name: Propose 渐进读取
            body: 进入 Propose 时只读取 skill 与所需公共指导；准备阶段发现影响目标的决策缺口而停止时，未读取 `propose/drafting.md` 或 `propose/closing.md`。准备通过后读取起草 reference 写制品，制品全部完成后才读取收尾 reference 执行完整一致性检查与校验。
          - name: Build 续做只读当前阶段
            body: 新会话续做一个已写完 Candidate、尚未校验的 Build：Agent 先判断处于校验与审阅阶段，只读取 `build/review.md`，不读取 `build/authoring.md` 或 `build/promotion.md`；审阅发现问题回到编写时才读取 `build/authoring.md`。
          - name: Apply 从完成判断续做
            body: 恢复时已取得整体 Review，所有发现和优化均已处置。按实际检出、基线、目标、两组进度、Git、Quality、Exchange 及已有证据核实后，直接从 `apply/output.md` 判断是否完成。无需重读实施、委派或优化指导。必要证据失效时补证，不能提前执行完成指导。
          - name: Apply 实施前读取实施指导
            body: 完成准备后、首次编辑或修正前取得 `apply/implementation.md`，可判断是否值得提前审查，不预读委派、评价处置和复审策略。自查发现修正后同一保证再次失守时，在再次编辑前取得 `quality/review-findings.md` 的复发指导；委派时才读 `quality/review.md`。
          - name: 首建指引不进入日常流程
            body: 在一个刚完成 setup 的项目，Agent 从正常模型查询取得继续探索的依据，在用户确认后记录设计；Propose 相对空基准形成完整 Change。新会话中用户加载 Apply 恢复时，经 `xirang expected` 取得经校验的目标后继续实现，不要求先 Build 或额外查阅首建文档。在另一个已有有效非空模型的项目执行相同阶段，Agent 不为识别首建多跑检查，日常输出和必读工作面不增加首建教程。
          - name: 内部角色只取公共基础
            body: setup 后的 Reviewer 与 Optimizer 制品包含 Philosophy、Key path、Large output、context 读取与外部系统按需入口，不含阶段路由与 `User authority and turn flow`，也不含加载 xirang-common 的指令；主 Agent 的 common 同时包含两部分。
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
          - name: 无任务文件的审查
            body: Snack 形成的 Change 没有任务文件，用户选择先审查。经交接核实累计范围和实际改进后进入委派，不为审查起草 Goals。若直接从委派步骤恢复，仍能取得共享 Guarantee check。
      - name: 阶段指导渐进开放
        body: |-
          阶段指导 SHALL 按“何时需要”渐进开放，而不只看“终将读取”：只有进入该阶段即需要、且仅该阶段使用的内容并入阶段 skill 正文，避免先读 skill 再为必读正文另读一次；同一阶段内后续步骤（包括每次必经的固定线性步骤）或特定条件才需要的内容拆为 reference，进入阶段时不读入当前步骤用不到的规则，skill 在该步骤或条件的触发处说明读取哪份 reference，处于前一步骤时不读取后续步骤的 reference；多个阶段共用的内容保留为 reference，不并入任何一个 skill。规则长短或是否详细本身不决定拆分，同一完整规则不在 skill 与 reference 两处维护。执行者所需的规则放在执行者实际读取的位置，不要求其翻阅其他阶段的写作指导推断自身职责；执行侧已有的规则不再复制。

          | 阶段 | skill 正文 | 按步骤或条件读取的 reference |
          |---|---|---|
          | Explore | 入口与边界、设计循环（Design loop）、已有 Change 的捕获 | 准备输出 Design Summary 时读 `explore/summary.md`（总结关口与交接）；运行或委派实验前读 `experiments/routing.md` |
          | Propose | 读写权限、决策分流、准备和 Change 身份 | 已有 Change 读取 `propose/revision.md`。新建或复杂修订在准备通过后读 `propose/drafting.md`，完整草稿完成后读 `propose/closing.md`。需要返回探索时读 `explore/return.md` |
          | Build | 准备：开头说明、设计输入、Guardrails，以及第 1–6 步（查找记录、检查已有 Candidate、选择探索范围、选择子 Agent 模型、初始化、写 build.md） | 编写读 `build/authoring.md`（第 7–10 步，含模型记法）；校验与审阅读 `build/review.md`（第 11–13 步，含复制记录到 Candidate）；用户确认后读 `build/promotion.md`（第 14–15 步） |
          | Snack | 分析：开头说明、输入与第 1–7 步（确定 Change 与模式、收集代码证据、对应到模型、判断 Contract 与结构影响） | 确定影响范围后读 `snack/reconcile.md`（第 8–14 步与 Output Hints） |
          | Apply | 准备与恢复、基线、实施和整体 Review 的进入条件、受托角色定位及流程交接 | 需返回探索时读 `explore/return.md`。首次编辑或修正前读 `apply/implementation.md`，由此取得提前局部审查的条件；使用任务文件时读 `artifacts/tasks.md`。实施、修正与委派前自查按需读 `implementation/coding.md`，实验前读 `experiments/routing.md`。实际委派读 `quality/review.md`，处理评价或自查发现同一保证再次失守时读 `quality/review-findings.md`。优化读 `quality/optimization.md`。处理评价和优化的步骤分别在判断修正或优化后复审时读取 `reassessment` 或 `optReassessment`。委派输入与导入操作按需读 `quality/cli.md`。判断完成、总结与交接读 `apply/output.md`。 |
          | Archive | 选择 Change 与模式、核对交付缺口和审查情况、取得知情授权、运行归档、按实际成功结果处理提交及报告 | 用户明确要求放弃时读 `archive/abandon.md` |

          Propose 准备阶段因决策缺口停止时 SHALL NOT 读取起草或收尾 reference。Build 常跨会话续做：续做时 skill SHALL 先判断当前所处阶段，只读取该阶段的 reference；审阅发现问题回到编写，等待用户确认前不读取提升 reference。Apply 续做从首个尚未完成的适用步骤开始，可直接进入审查、处置、优化或完成判断，Review and Opt subagents 因 Review 与 Opt 共用而留在 skill 正文，授权后推进至输出步骤由 common 的回合推进规则提供，使任一入口都具备这些规则；实施纪律只在实施循环中需要，不留在 skill 正文。common 只保留进入即需要的公共内容，其余按步骤或条件迁出为 reference；Reviewer、Optimizer、Experimenter 内部 Agent 制品各保持整份，其中 Reviewer、Optimizer 内联公共基础，并按工作条件读取共享 reference。

          Apply 在核对现有行为与目标 Contract 后、选择实现方案前，在同一决策点分别判定诊断与代码退役的触发条件。只读取当前证据满足条件的指引；两项都不满足时不读，出现改变当前任务判断的新证据时重新判定。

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
      definition: Snack 是从已有实现形成或调和 Change 的活动。它对照 Semantic Model 和实现证据识别影响，维护形成标记、Semantic Delta 和解释意图与决策的 Plan，交付可供审查或收束的 Change。独立评估和正式归档分别由后续阶段承担。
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
        body: |-
          Snack SHALL 按确认的目标与证据写出或更新 `proposal.md`、`design.md` 与 Semantic Delta。由 Snack 形成的 Change 标明实现先行。提案说明动机、范围和影响，设计说明关键决策。Contract 差量遵循共享的 Section 与 Acceptance Case 语义，以可独立演进的机制为单位，案例从属于宿主 Contract 的验收区。结构与 Contract 使用同一语义身份空间。

          只处理缺失、陈旧或不一致的内容。保留已与模型和证据一致的制品与无关内容，不生成 `tasks.md`。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 核对调和范围和交接依据。
        acceptanceCases:
          - name: 既有实现同时改变两个机制
            body: 已有实现分别改变导入校验和导出排序，目标均已确认，提案已一致。Snack 保留提案，按需更新设计，以各自的 Section 表达两个独立机制，在对应 Contract 的验收区保留场景，不预写执行任务。
          - name: 文件移动与概念改变
            body: 仅移动解析器并重命名实现符号，职责边界未变，不产生 Declaration 差量。若实现证据还可对应两个不同的职责边界且目标未定，标出歧义、等待用户确认，不从新文件名推断归属。
          - name: 形成审查和独立评价
            body: 提案、设计和差量已与既有实现相符，用户确认形成结果，尚未选择下一步。此时可提供交接选择，不能据此宣布已有独立评价或执行归档。
  element:snack-role:
    declaration:
      identity: snack-role
      kind: element
      parent: agent
      title: Snack Role
      definition: Snack 是 Agent 从已有实现形成或调和 Change 的工作身份。它负责核实证据、维护适用的 Change 制品、向用户提交需要裁决的问题，并按用户选择交接当前实现；不承担实施、独立评价或归档。
    sections:
      - name: 限定 Change 写入范围
        body: Snack Role SHALL 仅在选定的 Change 内维护实现先行的形成标记、Semantic Delta、`proposal.md` 与 `design.md`。只写入证据和授权支持的内容，保留已一致的制品与无关内容。不得生成执行任务清单、改写已有任务处置、绑定 Record 或修改项目实现。
        acceptanceCases: []
      - name: 按用户决定交接
        body: Snack Role SHALL 对形成结果和交接依据负责。向用户说明仍需裁决的内容和实际自检结果，确认下一步选择。需要独立审查时向 Apply 交接完整 Change、当前实现和实现前的依据；用户明确选择跳过独立 Review 并直接归档时，向 Archive 交接该授权。建议本身不授予后续行动权限。
        acceptanceCases: []
  element:snack-workflow:
    declaration:
      identity: snack-workflow
      kind: element
      parent: snack
      title: Snack Workflow
      definition: Snack Workflow 是实现先行的 Change 调和协议。它规定如何选择 Change、识别证据与影响、维护形成信息和适用制品、自检并交接用户选择。后续独立审查与归档各自遵循相应流程。
    sections:
      - name: Snack 条件式 reconcile artifacts
        body: |-
          Snack SHALL 默认创建新的 Change，并 SHALL 仅在用户明确要求修改当前或已有 Change 时更新已有 Change。Snack SHALL 将 `proposal.md`、`design.md`、delta Contracts 与 Semantic Delta 分类为 missing、stale、inconsistent 或 current，仅修改 missing、stale 或 inconsistent 内容。

          - **默认创建新 Change**

            - 用户调用 Snack 且未明确要求修改当前或已有 Change
            - Snack SHALL 从 implementation evidence 拟定新的 kebab-case Change ID
            - SHALL 使用 `xirang list` 确认该 ID 未被占用
            - SHALL 执行 `xirang new change "<name>"`
            - SHALL 只创建 evidence 需要的 artifacts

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
            - SHALL 标记 `[REVIEW NEEDED]`
            - MUST NOT 按文件名或固定层级 pattern 猜测
        acceptanceCases: []
      - name: Snack 独立判断 Behavior Source impact
        body: |-
          Snack SHALL 独立判断 Element Contract impact。Element 的 Contract 由该 Element 的稳定 identity 定位（Contract 正文承载于宿主 Element 的 `elements/` 单元，一个 Element 至多一个 Contract）；optional element 没有 Contract 不构成 coverage gap。

          - **新 contract module**

            - target element 的 contract 需要独立新 Contract
            - SHALL 在 change `elements/` 分区为该 Element 创建或更新 delta 单元
            - SHALL 使用该 Element 的稳定 identity 定位宿主单元

          - **Behavior-preserving refactor**

            - code 只重构 implementation 且 Element Contract 不变
            - SHALL NOT 创建 delta Contract
            - later verification SHALL 对照该 formal Contract Section 给出可观察验证方向

          - **Required contract 缺失**

            - Metamodel 要求 contract 且宿主 Element 没有 Contract
            - SHALL 报 source completeness gap
            - MUST NOT 在 owner 未确认时自动创建 Contract 单元
        acceptanceCases: []
      - name: Snack 独立判断 Architecture Source impact
        body: |-
          Snack SHALL 仅在 Metamodel、Project Root、element identity/definition、containment、semantic relationship 或 view 发生 durable change 时声明 graph scope。Implementation-only movement MUST NOT 单独产生 graph operations。新增或修改的 Contract 建立或取消与另一 Element 的联系时，SHALL 将其作为 semantic relationship 的 durable change 声明并写入对应 Relationship。

          - **Durable graph change**

            - evidence 与 authorized decision 证明 graph fact 改变
            - proposal SHALL 声明 affected elementIds
            - Semantic Delta SHALL 定义 exact graph reconciliation

          - **Graph 不变**

            - graph facts 保持不变
            - Architecture Source SHALL 为 `None`
            - SHALL 省略 graph delta

          - **未解决 impact**

            - graph impact 无法确定
            - SHALL 停止写入并询问 focused question
            - MUST NOT 以 no-op 隐藏 uncertainty
        acceptanceCases: []
      - name: Snack 使用 Source Impact reconcile Proposal
        body: |-
          Snack SHALL 按需读取共享 proposal 制品定义与指导，并使用 canonical `## Source Impact` 独立记录 Behavior Source 与 Architecture Source。Behavior Source 使用 Element 稳定 identity（全局寻址 `<element identity>#<Section name>`），与 graph 使用的 identity 属于同一 identity 空间。

          - **Current proposal 保持不变**

            - proposal 已与 evidence 和 source impact 一致
            - snack SHALL 不修改该 artifact

          - **Behavior Source 驱动 Specs**

            - snack reconcile proposal
            - New/Modified Contracts SHALL 使用宿主 Element 的稳定 identity 声明
            - 同一列表 SHALL 驱动后续 delta Contracts
            - MUST NOT 使用 Xirang capability ID 作为 Contract 目录名
        acceptanceCases: []
      - name: Snack 始终生成 reconciliation result
        body: |-
          Snack SHALL 始终报告一个 Semantic Model reconciliation result：有 graph change 时生成 real Semantic Delta，只有 contract changes 时省略 graph delta，未解决 decision 时停止。

          - **Contract-only reconciliation**

            - Architecture Source 为 `None` 且 elements/ 单元中的 Element Contracts 改变
            - SHALL 只 reconcile proposal、design 与 Contracts
            - SHALL NOT 创建 canonical no-op graph 单元

          - **Real graph delta**

            - Architecture Source 声明 graph change
            - SHALL 基于 formal model、authorized design、Contracts 与 code evidence 生成最小 graph operations
        acceptanceCases: []
      - name: Snack 不生成 tasks
        body: "由 Snack 形成的 Change SHALL 在 Change 目录的 `.xirang.yaml` 中标明 `formation: implementation-first`。Snack 维护这一字段，保留已有无关字段。仅调和已有的意图先行 Change 时保持其原形成方式。标记已正确时不改写。元数据无法可靠读取或与已知形成方式冲突时，保留原件，查明并解决差异后再写。Snack 不生成 `tasks.md`；再次调和时保留已存在的任务及处置。"
        acceptanceCases: []
      - name: Snack 执行一次自检
        body: |-
          Snack SHALL 运行 `xirang validate --change "<name>" --preview` 校验整个 Change。依据实现证据与用户决定判断警告的实际影响。确需修正且属于本职责的问题按制品指导修复一轮、复检一次。保留已有任务及处置；超出职责的问题报告给责任方，不为消除警告生成或修改任务。

          无 ERROR 时对照实现证据和已授权意图审阅最终生效差异。若出现依据不支持的操作，修正相应的提案、设计或差量来源，不编辑只读预览。汇总实际 Contract 与结构操作，说明最终校验结果、代码推导和未解决问题。影响目标的决定未解决或校验仍有错误时，报告缺口，不把调和当作已经完成。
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
            - Architecture Source 保持 `None`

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
        body: |-
          每个 artifact 写入前，snack SHALL 读取 resolved `definition`，按内容归属判断，遵守 write policy，再执行 `instruction` 并填充 `template`。Projection、context、rules 与 reasoning MUST NOT 被复制进 artifact。

          - **Design 保持 template**

            - snack reconcile `design.md`
            - SHALL 保持 Context、Goals / Non-Goals、Decisions、Risks / Trade-offs
            - inferred content SHALL 标记 `[INFERRED FROM CODE]`
        acceptanceCases: []
      - name: 已有实现的交接
        body: |-
          调和完成后，Snack SHALL 询问是否跳过独立 Review 通过 `xirang-archive-change` 直接交付。用户明确选择此项即已要求跳过并授权归档；交付前仍须核实其他需确认的情况。也可选择先经 `xirang-apply-change` 取得整体 Review，或继续开发后再调和。

          先审查时，Snack SHALL 依据实际实现范围确定起点并交给 Apply。首次记录基线在实际实施检出选定后、转移提交之前完成。已有提交包含实现时，使用 `xirang quality baseline "<change-name>" --base <commit>` 指向实现开始前的提交。只有未提交实现时，沿用提交前的 HEAD。在尚未写隔离记录的 linked worktree 中还须传入 `--exchange-root <sourceRoot>`，以便 Exchange owner 写入原始项目根，而 identity 保留在实施检出的 Change 目录。另有待纳入的未提交工作时须经用户同意，保留选定起点并使用 `--include-dirty`。无法确定实现起点时先查证，必要时请用户裁决。

          送审的提交须包含适用制品及实际实现。由 Snack 形成时还须包含实现先行标记。Review 从该提交识别形成方式，无正式 Goal 时由 Reviewer 从提案、设计与差量识别各项改进。需要持续跟踪的修正由 Apply 按任务规则处理。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 区分实际形成方式、授权和实施范围。
        acceptanceCases:
          - name: 创建与再次调和
            body: "新建 `demo` 后由 Snack 写入 `formation: implementation-first`，形成提案、设计与差量，不创建任务文件。再次受托调和时，保留已有的 `created`、`schema` 和仅含 R1 的任务文件。相同目录只有 `created`、`schema` 而没有形成标记时，查询不能仅凭没有任务文件认定实现先行。若用户明确要求用 Snack 调和一个原由 Propose 形成的 Change，不为它改写形成方式或已有 Goals。"
          - name: 选择直接交付
            body: 用户在 Snack 结束时选择跳过独立审查并直接归档。Archive 按已获授权继续，报告按用户要求跳过。若已有待办修正，仍须列明并就待办取得确认。用户只选继续开发时，不开始归档或委派 Review。
          - name: 已提交实现再转移
            body: A → B → C，B 和 C 已包含实现，另有用户确认纳入的未提交修改。用户选择先审查并使用 worktree。实际工作树在 C 上，转移提交 D 前以 `--base A` 和 `--include-dirty` 记录基线。D 含标记、制品与转移的实现。转移后写入的隔离记录尚未提交时不能送审；该记录随 E 提交后，审查覆盖 A 到 E 的累计结果，不从 C 或 D 开始，也不把基线绑定到源检出。
          - name: 实现尚未提交
            body: 当前分支的 HEAD 为 A，全部实现尚未提交。用户选择先审查并同意纳入这些改动，基线记录 A。提交实现与带标记的 Change 后，Review 可覆盖这些改进，无须补写 Goals。用户选择停止时保留现场，不委派。
          - name: 调和已有的跳过目标
            body: 已有意图先行 Change 的某 Section 只被已跳过的 G1 引用。Snack 核对实现证据与用户决定，保留 G1 的处置，不为消除警告改写 tasks。若另有职责内的差量格式错误，修复一轮并复检，说明实际预览和剩余问题；目标仍未确定时不宣称完成。
  element:status-command:
    declaration:
      identity: status-command
      kind: capability-specification
      parent: deterministic-operations
      title: Status Command
      definition: Status Command 是活动 Change 的只读查询，展示制品状态、Goals 与 Required Corrections 分组进度、绑定记录和适用的质量概况，区分空结果、缺口和调用错误。
    sections:
      - name: Scope and Non-goals
        body: status SHALL 只读展示活动 Change 的制品、两组顶层任务、绑定记录与适用的质量概况，不修改任务或审查历史。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          文本和 JSON SHALL 分别给出 Goals（goals）、Required Corrections（requiredCorrections）的 total、completed [x]、skipped [-]、remaining [ ]，不重复任务正文。子项不独立计数，无修正时四项为零。结构非法时报告缺口，不将部分解析当成成功。文本逐项列出精确绑定文件名，JSON records 每项仅 filename，无绑定省略。`--no-records` 只跳过清单，清单不参与推进判定，隔离前后可据此核对。

          `status` SHALL 区分适用制品的就绪情况与质量进展。在 `implementation-first` 下允许省略 `tasks.md`，也允许只列 Required Corrections。仅有修正时 Goals 四项均为零，修正及其跳过按实际状态展示。即使任务待办或制品不齐，默认仍报告可确定的已导入 Review 与 OPT 事实及独立诊断，详情由 `quality status` 查询。`--no-quality` 保留制品、两组进度、非质量诊断及适用记录清单，跳过 Quality 读取及相关输出。两项查询开关均不改变 `blocked` 或 `ready` 的判定。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 未选目标且无活动 Change 时 SHALL 以 0 返回有效空查询，文本明确无活动 Change，不带创建指令或成功回执，JSON 的 data 为 {"changes":[]}。已有活动 Change 但未选时非零退出，诊断报告缺少必需的 --change 及可选项；显式不存在时报 Change '<name>' not found 并非零退出；JSON 失败以 success 为 false 和 diagnostics 表达，不冒充空查询。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 以Status Command 的实际输入与结果判定。
        acceptanceCases:
          - name: 双组分开
            body: G1 完成且子项已跳过，G2 待办；R1 完成，R2 整项合法跳过。文本和 JSON 两组按总、完成、跳过、待办分别为 2/1/0/1、2/1/1/0，不列正文。
          - name: 空与错误
            body: 无活动 Change 的空查询不是空 stdout；显式 --change missing 仍失败。
          - name: 独立选项
            body: Quality 损坏，绑定 r.md。--no-quality 仍显示 r.md 和两组进度，无质量诊断；再加 --no-records 才省略清单。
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
          Apply SHALL 结合目标语义、计划、项目约束和代码证据安排文件、顺序与实际验证。优先处理可推进的待办修正，再继续普通目标。安排目标时遵守用户明确要求的次序，无指定次序时依据实际依赖选择。每个未跳过的目标以所引承诺及 Verify 确定完成边界。修正未附 Contract 或 Verify 时，以适用承诺和实际故障确定验证范围。

          修改实现或调整测试前，Apply SHALL 对照目标承诺与现状，从受影响行为追到负责的实现机制与责任边界，识别依赖、须保持的行为、独立与组合失效方式。按风险核对已有证据及缺口，选择局部验证和必要的入口组合验证，覆盖入口独有策略。依共享测试质量指导处置受影响的测试，以能暴露行为失守的结果判断是否达成。
        acceptanceCases: []
      - name: 修正与进度维护
        body: |-
          主 Agent SHALL 随实施维护任务。需要持续跟踪、跨步骤或可能跨会话的修正写入 Required Corrections，简单修正直接验证并提交。同因问题可作为一项处理。明确标记 `implementation-first` 的 Change 没有任务文件时，Review 后按需创建仅含修正的文件，保留修正的进度、子项和跳过原因。实际修正和已有实现的改进目标分开判断。

          目标和修正可按需细化，父项是否完成根据实现及证据独立判断。经用户决定跳过的工作保留原因和历史依据；跳过影响目标语义时须由 Propose 修订。进度由任务记录，原始评价由 Quality 保存。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 区分业务目标、任务细化与已获得证据。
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
      definition: Tasks Document 是 Change Plan 中安排执行步骤与验证检查的文档。它帮助 Agent 生产与执行 Semantic Delta，不独立定义目标语义。
    sections:
      - name: Tasks 安排执行与验证
        body: |-
          Propose 形成意图先行的 Change 时，`tasks.md` SHALL 列出与用户达成一致的实施目标；每个目标引用它交付的 Element Contract Section，并有一条 Verify。目标的验收依据是所引 Section 加 Verify：目标语义由所引 Contract 承载，任务中不另写一套行为定义；行为缺失时先补 Contract。Verify SHALL NOT 重述所引 Contract，只写 Contract 本身回答不了的内容：该目标负责所引 Section 的哪一部分；本 Change 带来的变化，包括移除后不再出现的结果、迁移与兼容退出及必须保持不变的行为；单个 Section 看不出的组合结果或验证环境。Verify SHALL NOT 比所引 Contract 更窄、更宽或与之矛盾。`tasks.md` SHALL NOT 要求 Propose 预列具体实现或测试文件、测试动作、测试层级、命令、用例拆分及细排的实施操作；这些由 Apply 结合当前项目状态确定。`proposal.md`、`design.md` 与 `tasks.md` SHALL 分别承载范围、关键决策与目标验证，不机械重复目标描述。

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
          采用 Goals 时，Agent SHALL 对照本 Change Semantic Delta 的 Sections 核对实施目标是否遗漏；多个规范细节同属一个可观察目标时 SHALL 合并说明，不为每个 Section、边界项或 Acceptance Case 机械创建任务或可执行 Check。每个目标 SHALL 有一条或多条 Contract Section 引用和一条 Verify。未跳过目标引用它交付的 Section；跳过目标保留原引用供追溯。本 Change Semantic Delta 中需要实现的 ADDED、MODIFIED 或 REMOVED Section SHALL 各被交付它的未跳过目标引用；被整体移除且在 Formal 模型中有 Contract 的 Element，SHALL 至少有一个未跳过目标引用其 Formal Contract 中的某个 Section。覆盖以本 Change 的 Semantic Delta 为界，不扩展到 Delta 之外未修改的 Contract。仅含修正的任务文件不承担目标覆盖。有效目标的引用是目标验收依据的一部分；所引 Section 的条件、边界与例外由该 Section 承载，Verify 不重复列出。引用 SHALL 帮助定位目标语义，不以引用数量代替语义覆盖检查。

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
          Propose SHALL 只起草目标级任务；修订时保留适用的修正、细化及用户处置，不为仅有修正的任务文件补造 Goals。Apply 直接解决简单问题；需持续跟踪、跨步骤或可能跨会话的修正写入 Required Corrections。同一机制的多项发现可合并为一项修正。Apply 可在普通目标或修正任务下增加一层子任务，以跟踪值得单列的实施或验证工作，不写执行日志。可以提及说明工作必需的文件、命令和验证动作。不要求细化、穷举或补录其他已完成工作；需再细分时拆为原父下的同级子项，不提升为新目标。

          完成须有实现和适用验证证据，不能从子项全部处置反推。Apply 按当前行为选择复用、修改、新增、删除或一次性验证，测试边界取决于风险而非条款数；不新增逐项测试日志。Reviewer 按可复现证据独立判断，不信任勾选或摘要。
        acceptanceCases: []
      - name: 任务与处置
        body: |-
          通常，任务文件 SHALL 有唯一的 `## Goals`，含至少一项 `G<n>`；其后可有一个 `## Required Corrections`。仅当 Change 元数据明确标记 `formation: implementation-first` 时，允许省略文件，或由 Apply 在 Review 后按需创建只有一个 `## Required Corrections` 分组且至少含一项 `R<n>` 的文件。已显式列出 Goals 时仍按目标级布局处理，空 Goals 不合法。两组顶层行均为 Markdown 复选框、组内唯一编号、冒号及非空具体描述，分别使用 `G<n>` 和 `R<n>`，n 为组内唯一的十进制数字编号，不允许前导零；两组可各自使用同一数字。Goal 必须提供至少一条 Contract 和恰好一条 Verify；修正可分别省略或同时省略，两者提供时沿用相同字段格式。修正不使用对象分类标签，单项可涉及实现和制品，不改变阶段写入权限。子项为父项下缩进的复选框和非空描述，无须编号或重复父项字段。

          任务与字段 SHALL 按 Markdown 列表节点和源码区间识别。只在实际列表项及普通正文中检查结构标记；正文中缩进错误的复选框、Contract、Verify 或 Skip 不得混入描述、验证内容或跳过原因。代码或注释内部的标记不产生任务、字段或缩进错误。

          [ ] 为待处理，[x] 为完成，[-] 仅适用于用户明确取消的工作，保留任务并在其下以 Skip: 记录非空简短原因。单独跳过子项也须有自身原因。取消整个父项时保留已完成子项，将待办子项同步标为 [-]，随父取消者继承父级原因；已做实现是否保留按调整后的目标判断。父项 [x] 或 [-] 时不得有待办子项；子项全部处置而父项仍待办合法。跳过不表示通过。若跳过会留下未实现的目标语义，须由 Propose 修订 Change，使目标语义与实现一致；仅跳过不改变目标的验证或工具步骤时记录原因，仍按适用证据判断完成。

          跳过的任务保留原有 Contract 引用、Verify 和 Skip 原因，字段格式及必填性不变。其引用仅用于追溯，不要求对应 Section 仍在当前或目标模型中，也不计入目标覆盖。待办和已完成项的引用须能定位到当前或目标模型的 Section。单独跳过子项不改变父项引用的适用规则。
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
            body: "`formation: implementation-first` 的 Change 形成时无任务文件。Review 后需要跨会话处理 R1「修正导出逻辑并验证其他共用入口」和 R2「处理配置迁移中的数据丢失问题」。Apply 只写 `## Required Corrections` 和两项待办，两项可分别细化、验证或由用户明确跳过。未标记的普通 Change 使用同样文件不合法。"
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

          以 mock 或夹具代替网站、第三方服务、浏览器或设备等外部系统时，夹具 SHALL 只验证项目控制的判断逻辑，即给定观察到的外部状态应作出的决定；夹具形态 MUST 来自实测采集并脱敏的真实样本（如保存的真实 DOM、真实响应），不凭猜测构造。不为未实际观察到的外部行为（如设想的时序）构造夹具，而按 open-ended coverage 设界。与外部系统交互的正确性以绑定 commit 的真实环境证据为准，夹具结果不能替代。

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

          - **网页夹具来自真实样本**

            - 判断逻辑依赖第三方登录页的结构，线上页面以自定义 `span` 呈现标题
            - Agent 以实测保存的真实 DOM 构造夹具，验证给定该页面状态时项目作出的决定
            - SHALL NOT 自造假设使用语义标题的 DOM 夹具，也不以夹具通过代替真实页面上的证据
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

          Section 的划分以可独立演进的机制为依据。单项与批量校验 SHALL 不因正文长度产生拆分建议或任何诊断；结构和正文规则仍独立适用。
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
          `validate` SHALL 在允许交互的终端无参数时提示选择。JSON 模式、非 TTY、`--no-interactive` 或 `XIRANG_INTERACTIVE=0` 禁止交互；无选择时打印可用命令或 flags 并退出 1。唯一名称自动匹配；重名说明两类匹配、建议 `--type change` 或 `--type contract`，退出 1 且不执行。显式类型按指定类型处理；未知名称报告 not-found、给出可用的近似建议并退出 1。

          `--change <name>` 选择一个活动 Change。`--all` 批量检查全部活动 Change 和有 Contract 的 Formal Elements；`--changes`、`--contracts` 分别过滤类型，不包含 archive。批量有界并发（默认约 6）。非 JSON 模式无问题且未请求预览时两条流均为空，问题写 stderr。JSON 将各对象的 id、type、具体问题、可用位置和适用行动汇入 `diagnostics`，保持对象归属，不输出逐项通过回执或 durationMs。失败退出 1；非 strict 的 warning 不单独导致失败，显式 `--strict` 下所有 warning 均计为失败，不为授权跳过自动豁免。非交互不显示过程计数、当前项或 spinner。

          批量 JSON SHALL 在同一结果的 `data` 返回实际完成判定的对象数 `total`、按本次校验模式通过的 `passed` 和失败的 `failed`，各对象仅计一次，total = passed + failed。空集合三项均为 0。发现来源失败时不虚构对象或把未检查者计为通过；能确定的统计照常交付，整体失败，具体诊断指明不完整的范围。单项成功且无诊断和显式结果只返回 `{"success":true}`。

          只有显式 `--preview` 才在 stdout 呈现来自同一编译器和 Diff IR 的实体级 summary 与按类型和稳定 identity 标识的 concise entries；JSON 将可计算的 `summary`、`entries` 放在 `data` 中；`--json` 不隐式开启预览，也不返回完整 before/after。有效空差异有空 entries；只有 Contract 差异时不显示虚构的结构变化。不创建 effective-change.md 等展示制品。
        acceptanceCases: []
      - name: 任务目标校验
        body: |-
          含 Goals 的 `tasks.md` SHALL 使用目标级布局：每个目标具有非空目标、一条或多条 Contract Section 引用、一条可观察验证方向及一个可更新的完成状态。多条引用以重复的 ``- Contract: `<identity>` / Section "<title>"`` 行表达，`- Verify:` 仍为一条。待办和已完成任务的每条引用所指的 Element identity 与 Section 须存在于目标或 Formal Contract，任一条不存在即报错；只有一条引用的目标照常有效。不要求路径式锚点、Acceptance Case 或一对一 Check。校验不要求预列文件、命令、测试动作或证据，不从文件清单推测冲突，也不从目标排列推断用户顺序或技术依赖。用户指定的顺序由 Propose 与 Apply 对照确认来源及 Plan 审查。不符合上述目标级格式的任务内容 SHALL 报错。

          CLI SHALL 按任务与处置规则校验整份文件的分组、编号、描述、字段、层级和状态，修正的引用和 Verify 分别可选，有引用时同样校验。跳过的目标和修正保留原字段和 Skip 原因，仍检查字段结构、必填性及引用语法，引用不查所指 Section 是否存在，也不用于覆盖。无编号的分类修正、过深嵌套、关闭父项含待办、缺非空 Skip 且不能继承均定位报错，不兼容、不跳过或迁移。父项跳过时子项可继承；CLI 不推断授权、实际完成或证据。合法待办不报格式错误。修正与子项不补足目标的覆盖义务。

          只有明确标记 `formation: implementation-first` 的 Change 才可使用仅含 `## Required Corrections` 的任务文件，须有至少一项合法修正。仍校验修正、子项、状态和所附字段；该布局无目标覆盖义务，不产生未引用 Section 或已移除 Element 的警告。空的 Goals 分组不属于此布局。

          有 Goals 分组时，校验 SHALL 以本 Change Semantic Delta 的 Section 条目与全部未跳过目标的引用做显式比对。只有这些引用可用于目标覆盖：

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
            body: 无交互且未选项时退出 1；单项重名时提示指定类型。仅有 warning 时默认不失败，严格模式失败。单独给 --json 不输出差异；显式预览才输出实际可计算的 entries。
          - name: 目标格式与无差量声明
            body: 引用有效 Section 且有验证方向的目标不因没有文件或命令而失败；目标缺少验证方向时报错。四分区为空时有 .delta-noop 不报无差量，缺少该标记则报错。
          - name: 一个目标引用多个 Section
            body: G1 有两条 Contract 行，分别指向存在的 `A` / Section "S1" 与 `B` / Section "S2"，并有一条验证方向：任务校验通过。把第二条改为不存在的 `B` / Section "Missing"：报错并指出这条引用。只有一条有效引用的目标仍然通过。
          - name: 未被引用的 Delta Section 报警告
            body: Delta 对 `A` 新增 S1、修改 S2、移除 S3；tasks 只有 G1 引用 `A` / Section "S1"。默认校验退出 0，并有两条 WARNING，分别写明 `A` 的 S2 与 S3。为 G1 补引用 S2，并新增 G2 引用 S3（S3 仍在 Formal Contract 中）后，这两条 WARNING 不再出现。存在任一此类 WARNING 时，`--strict` 使校验失败。
          - name: 移除整个 Element 只报一条
            body: Delta 只有 `B` 的 Declaration REMOVED，`B` 在 Formal 模型中有 S1、S2、S3；tasks 没有引用 `B`：只报一条写明 `B` 的 WARNING，不按 S1、S2、S3 各报一条。任一未跳过目标引用 `B` / Section "S2" 后不再报。若 Delta 同时列出 `B` 的 S1、S3 为 REMOVED，仍只报一条写明 `B` 的 WARNING；引用未显式列出的 S2 也不再报。被移除的 `C` 在 Formal 模型中没有 Contract：不报。
          - name: 没有 tasks.md 不检查覆盖
            body: Snack 形成的 Change 没有 `tasks.md`，Delta 修改了 `A` 的 S1：校验不报未被引用的 WARNING。
          - name: 仅跟踪修正的校验
            body: 已标记为 `implementation-first` 的 Change 修改 A 的 S1 并移除有 Contract 的 B，任务文件只含 `## Required Corrections` 及合法的 R1、R2。无其他问题时 `--strict` 校验通过，不产生两种目标覆盖警告。去掉形成标记、只留空修正标题、前置空的 Goals 或给待办 R1 添加不存在的 Section 引用，分别报错。改为有 G1 的目标级布局时，仍检查 G1 的覆盖。
          - name: 历史引用与当前覆盖
            body: |-
              用户取消配置导出，新增的「配置导出」Section 随修订撤掉。G2 为 `[-]`，保留原引用、Verify 与 Skip，仍合法。跳过的 R1 保留同一引用也合法。引用的 identity 语法非法，或 G2 没有 Contract、Verify 或必要的原因，分别报错。改为待办或已完成并去掉 Skip，仍引用不存在的 Section，报引用错误。

              若另一项仍需交付的 S2 只被已跳过的 G2 引用，报告 S2 的覆盖警告；已移除且有正式 Contract 的 B 也仅被跳过目标引用时，仍对 B 报一次警告。另有未跳过的目标提供相应引用后，警告消失。
          - name: 微调与任务引用
            body: 当前 Delta 另有有效修改。编辑目标时撤掉仅由已跳过 G2 引用的新增 Section，其他内容均合法，写回成功，G2 的依据原样保留。同一初始内容中 G2 仍为待办或已完成时，写回因引用失效被拒绝，原 Delta 不变。换为仅含合法 R1 的已标记 Snack，不因缺少 Goals 拒绝写回。
          - name: 结构声明与目标不一致
            body: 绑定记录确认 payment 的 parent 为 order，完整目标为 account，即使两种结构分别都合法，`xirang validate --change` 和批量校验中该 Change 均失败并指出记录、payment、parent、order 与 account。未确认的 title 不作比较。
          - name: 多份来源和删除
            body: 绑定两份记录，第一份已满足，第二份确认删除的 Kind 仍存在，校验失败。移除该对象且完整目标合法时通过。未绑定及其他 Change 的记录不施加结构约束。
          - name: 不识别旧式修正
            body: "`- [ ] [code_fix] 描述` 和 `- [ ] [artifact_fix] 描述` 各自触发指向 tasks.md 对应行的格式诊断，附简短提示和当前模板的获取方式。Agent 可据此读取原行。合法 R1 无 Contract 或 Verify 仍通过格式检查。"
          - name: 单项校验成功与大段正文
            body: 合法业务规格的 Business Logic 超过 500 字符，其他结构、正文与案例均有效。单查与批量都不因长度输出 INFO 或拆分建议。普通单查退出 0 且两条流为空，JSON 单查只返回 `{"success":true}`。删除必填区仍报结构错误。
          - name: 批量统计与发现失败
            body: 100 项全部通过时 success 为 true，total/passed/failed 为 100/100/0；其中一项失败时为 false 和 100/99/1，诊断定位该项。已校验的 99 个 Contract 全部通过、另一个目录不可读时为 false 和 99/99/0，诊断定位目录。成功的空批次为 true 和 0/0/0。
          - name: 任务读取失败仍有可用预览
            body: 指定 `validate --change sample --preview --json`，已编译出差异，但 tasks.md 不可读。退出 1，单个对象的 success 为 false，data 仍有实际 summary 和 entries，diagnostics 指出任务读取失败。去掉 --preview 不交付差异。
          - name: 仅跳过目标引用
            body: 只有已跳过的 G1 引用了目标 Section，另有一项 Required Correction 引用它。普通和严格模式均说明没有未跳过目标覆盖并指向承诺与跳过决定；仅此警告时普通模式退出 0，严格模式退出 1，JSON 的 success 分别为 true、false。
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
      definition: Workspace Commands 是以 Change 实施基线和实际 Git 检出为依据的委派与改动查询能力。它在 Exchange 建立和复核 Review 与 OPT 委派，为受托者指明工作位置，并提供改动路径导航。基线记录与正式意见导入由 Quality 命令承担。
    sections:
      - name: Scope and Non-goals
        body: workspace SHALL 以活动 Change 的实施基线提供 `review-check`、`opt-check` 和 `changed-files`。创建委派只写本地 Exchange，读取与查询保持只读。审查充分性、工作授权和流程选择由 Agent 判断。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **位置与身份**

          主 Agent 在实际受审或优化检出运行 `xirang workspace review-check <change> --project-root <root> --assign -` 或 `xirang workspace opt-check <change> --project-root <root> --assign -`，以标准输入提供一个 JSON 对象。`<root>` 是定位共享 Exchange 的原始项目绝对根。CLI SHALL 从当前 Git 状态取得实际 checkout、分支和 HEAD，核实它与原始工作区、该 Change 的基线及实施检出同属一个项目。路径按平台解析为实际目录，禁止用子目录冒充根。

          普通 Review、复审和 OPT 使用基线所指实施根和分支。仅提前局部 Review 使用同仓库、独立且干净的 detached 检出，HEAD 须由基线派生，可尚未合入。创建委派、首次启动和通常复核时，HEAD 须与本次工作起点相符，检出须干净，只有实施检出允许本 Change 的 `.quality.json` 尚未提交。中断的 OPT 另按接续规则复核。

          **Review 输入**

          委派声明 `full`、`early-partial` 或 `reassessment`，以及适用的 Goal、复审对象、是否负责整体评价、应参考的评价、仓库外证据与已知证据缺口。`full` 可覆盖整个 Change、指定目标组或汇总各组后的独立整体评价。`early-partial` 指定非空的 Goal 选集，CLI 须核实每项目标在受审提交中存在且为 `[x]`，否则拒绝委派。`reassessment` 指明要复核的修正或优化改动及相应依据。

          CLI SHALL 以受审提交中的 Change 为准，检查整个任务文件的结构、引用、父子状态与跳过理由，核对所选目标存在。合法待办可以保留。只有 `implementation-first` 标记允许省略任务文件或只列修正。没有正式目标时不接受虚构的 Goal 引用。跳过项的历史引用仅核对格式，不作为当前目标的依据。已知缺口与证据分开登记。仓库外证据引用包含该 Change 的 Exchange 中的文件路径、取得时的提交和简短说明，CLI 校验文件存在和提交可解析，可信度与适用范围由 Reviewer 判断。被引用评价须可对应到本 Change 的实际委派，按各自受审提交定位，可以早于本次委派所审的提交。

          **OPT 输入**

          委派指明是否只读，可提供范围和约束。范围缺省为完整 Change。CLI 以实施检出的当前 HEAD 为优化起点。受托者可取得相关的既有优化交付，独立取得优化依据。Opt Context 的 `related` 只包含既有 OPT 交付，不包含 Review 评价。

          **发布与复核**

          CLI 按 Exchange 的统一编号分配规则发布上下文，返回 `assignmentId` 和委派位置。受托者以原始项目根、Change 名和编号运行对应命令，以 `--assignment <id>` 读取。CLI SHALL 从所指实际检出复核身份、角色、基线、提交和适用范围；提前局部 Review 还核对 detached Review Change 与实施 Change 的 identity 和 Context 一致。实施 HEAD 可以前进，但身份必须相同。身份缺失或冲突时不得发布或读取可用委派。返回此次委派的工作位置、实施基线、目标提交、角色与模式、范围、相关资料和交付位置。委派的读取不要求受托者先知道实际检出。受审内容与委派目标取自同一提交。

          **接续 OPT 原委派**

          主 Agent 明示恢复时，受托者使用 `xirang workspace opt-check <change> --project-root <root> --assignment <id> --resume`。该选项只用于读取尚未交付的 OPT 原委派。CLI SHALL 复核原始项目、Change、实施基线、实际检出根和分支、角色与授权。改进委派允许 HEAD 为原优化起点或其后代，允许存在未提交工作。返回原上下文，并分开给出当前 HEAD 和未提交路径，覆盖暂存、未暂存及未跟踪的改动。只读委派仍要求原起点和通常的洁净状态。

          恢复查询不写入状态，不换号或改变原优化起点、范围和约束。提交关系与现场差异供 Agent 核实归属，不证明改动来自本次委派。

          **改动路径**

          `xirang workspace changed-files "<change>"` SHALL 返回基线 commit 到 HEAD 的已提交改动路径与当前未提交改动路径的并集（仓库相对路径、去重），只返回路径，不返回 diff 内容。路径集可能包含 Change 的 `.quality.json`；Optimizer SHALL 使用 Opt Context 的 `related` 取得既有优化交付，不打开混合 Review 与 OPT 历史的原始 `.quality.json`。上述命令均支持 `--json`，路径集合在 `data` 中整体返回为数组；合法的 `--assign -` 管道负载仍按输入契约读取。未取得必要输入不创建委派。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 非 Git、活动 Change 或必要基线缺失、根或分支不符、基线提交无法解析、Git 调用失败时，CLI SHALL 报告对应原因。缺少基线时提示先记录基线。脏检出列出相关路径。非法选集、任务格式或缺失的引用定位到具体参数、任务或资料。上下文缺损、属于另一 Change 或角色、检出或 HEAD 不符合所选操作时拒绝复核。`--resume` 与创建委派或 Review 不能同时使用。OPT 已有交付文件、已导入或无法确认起点与当前 HEAD 的祖先关系时，均拒绝续做，保留现场。失败不得签发可用委派、改写原上下文或产生正式意见。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 核对委派、证据及改动的实际来源。
        acceptanceCases:
          - name: 原始根与实施检出不同
            body: 原始根为 `/repo`，基线记录 `feat-x` 分支和 `/repo/.worktrees/feat-x`。在该实施检出仅有本 Change 的 `.quality.json` 未提交时，以 `/repo` 创建整体委派成功。受托者从原始根读取，获得实施检出和它的 HEAD。直接在 `/repo` 创建同一整体委派被拒绝。Windows 对 `C:\repo` 和 `C:\repo\.worktrees\feat-x` 做相同判断。
          - name: 提前审查与整体送审
            body: G1、G2 已完成，G3 与 R1 等待外部证据，G4 合法跳过。独立 detached 检出可提前审查 G1、G2，选 G3、G4 或不存在的 G5 被拒绝。实施检出可带着证据缺口请求整体 Review。两次委派均保持 G3 与 R1 待办。若独立检出有未提交的 `.quality.json`，提前审查检查失败。
          - name: 任务与外部证据
            body: 已关闭的 G1 含未处置子项时，创建委派失败并定位任务。任务合法后，引用不存在的运行日志或不可解析的证据提交仍失败。补齐文件与有效提交后，上下文保留路径、提交、说明与其余缺口。
          - name: 无任务的 Snack
            body: 受审提交中的 `demo` 明确标记为 `implementation-first` 且没有任务文件。整体 Review 可创建，指定 G1 的委派失败。提交只列 R1、R2 的合法修正文件后，整体评价和指定修正的复审仍可委派，不能以 R1 冒充已完成的 G1 请求提前审查。去掉标记后，缺文件与只列修正均不能创建委派。
          - name: OPT 起点
            body: 实施基线为 A，当前 HEAD 为 B，暂无 Review 意见。创建 OPT 上下文得到实施基线 A 和起点 B。受托者开始前切到 C，复核原委派失败。
          - name: 换人接续与普通启动
            body: 委派 7 从 C0 开始，已在实施分支提交 C1，暂存区有 B，工作区有未暂存的 C 和未跟踪的 D。普通启动失败；明示恢复时返回原编号、原起点 C0、当前 C1 和 B、C、D，原上下文不变。Windows 实施根 `C:\work\impl` 和 POSIX 的 `/work/impl` 结果一致。若 HEAD 仍为 C0 但有 B，同样只能按恢复方式读取这次改进委派。
          - name: 不能接续的委派
            body: 与 C0 分叉的 HEAD、同仓库另一检出、错误分支、已交付的 7、已导入但交付文件丢失的 7 均不能接续。只读委派从 C0 移至 C1 也不能借恢复继续。恢复失败时不新建委派或改变任何交付。
          - name: OPT 历史与 changed-files
            body: Change 的 `.quality.json` 同时保存 Review 和 OPT 历史，并出现在 changed-files 路径列表中。Optimizer 只从 Opt Context 的 `related` 读取既有 OPT 交付；首次 Opt 时该列表为空，后续仅含 OPT 结果，不包含 Review opinions。
          - name: 改动路径
            body: 基线之后提交了 `src/a.ts` 的修改，工作区另有未提交的 `src/b.ts`：`changed-files` 返回 `src/a.ts` 与 `src/b.ts`，不含基线之前已存在且未改动的文件。
          - name: 转移来的实现计入累计审查
            body: 源目录有用户确认纳入 Change 的 `carried.ts`。在新 worktree 记录分支、根目录和转移提交前的 HEAD，提交 `carried.ts`，再提交 `later.ts`；工作区干净时，`changed-files` 和 Reviewer 以 `review-check` 返回的基线到 HEAD 的 diff 均包含这两个文件。重跑 baseline 不移动起点，只列出 `later.ts` 不合格。
          - name: 路径集合是单个查询结果
            body: 已提交与未提交的变动含同一相对路径，另有一条含空格的路径。在 Windows 与 POSIX 上 `changed-files --json` 均一次返回含两个不同路径的 data 数组，无改动时为 []。
  element:workspace-init:
    declaration:
      identity: workspace-init
      kind: capability-specification
      parent: workspace-init-update
      title: Workspace Init
      definition: Workspace Init 是 setup 建立或扩展息壤工作区的能力。它建立项目配置、活动与归档空间、本地 Exchange、references 和所选工具工作面，支持交互、非交互及跨平台安装。首次建模由后续 Build 或 Change 完成。
    sections:
      - name: Scope and Non-goals
        body: Workspace Init SHALL 通过 setup 创建可用工作区骨架、带说明的项目配置及所选工具工作面，并保留已有用户内容。安装成功只表示工作区就绪；setup 不收集项目定义，也不创建正式模型。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          新工作区 SHALL 建立项目配置、changes、changes/archive、references、内置扩展目录 `.xirang/extensions/git/`、由 hook 表生成的 `.xirang/hooks.md` 及所选工具工作面，不创建 `.xirang/model/`。交互和非交互安装都不询问或要求 Project Definition，不生成 `project.root` 或其他根、占位契约或任何 Kind，包括 `project`、`element`、`perspective`。首次项目语义由后续 Build 或 Change 写入。

          新安装和对已有工作区运行 setup 时 SHALL 建立 `.xirang/exchange/`，使该目录及其历史在本地保留并由 Git 忽略。已有资料和用户的忽略规则保持有效。

          setup SHALL 为显式选择的工具交付 common、六个阶段 skills 和适用内部角色/共享 references。Project Build 使用 xirang-build，调用指导由工具适配按需提供，不在无必要结果的回执中重复整套 onboarding。所有路径使用平台 API，非交互场景要求显式合法 --tools。

          setup SHALL 按显式选择先核对共享登记及目标祖先目录，再做可能创建路径的权限探测。项目共享指导按批次交付一次；无工具时仅交付公共指导。显式选择的工具须完整交付适用入口。

          setup SHALL 创建带完整字段说明、功能性默认值和可选注释示例的项目配置，无 configVersion，definitionDepth 为 2，decomposition 为 .xirang/references/model/decomposition.md，extensions 为 [git]，git.isolation 为 ask；可选项不为介绍而启用。仅 setup 创建项目配置，其他命令不恢复缺失或损坏文件。

          已有工作区 SHALL 保留模型、配置及用户内容；有 .yml 时沿用，不另造 .yaml。保留用户明确 decomposition（包括 c4 或自定义路径），只在用户明确选择工具后刷新受管工作面，不把重跑 setup 当隐式配置迁移。

          完成后 SHALL 给出简短配置引导：实际位置、文档语言、项目背景与 hooks、已启用扩展、分解指导、实现隔离、Git 合并策略与归档后分支保留、提交说明指导，以及 config/config project/config check 入口。项目不是 Git 仓库时 SHALL 提示 Apply、Quality 与交付归档需要 Git，安装照常完成。可用英文；必要引导、警告与错误默认写 stderr，无其他请求结果时默认 stdout 为空。JSON 模式在 `diagnostics` 中交付这些信息，不发起工具选择，不输出泛化成功装饰或全部生成路径。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          非法或缺少必需的非交互 tools 选择 SHALL 给出可操作诊断，不能猜测安装对象。已有模型与用户文件不因初始化被覆盖；配置文件存在时保留原内容，损坏文件交由用户或授权 Agent 处理。`--project-definition` 不是可接受的安装参数；显式传入时 SHALL 在任何工作区写入前非零退出，提示移除参数即可安装、项目定义留给 Build 或 Change，不忽略输入继续安装或声称定义已保存。路径分隔符不改变这些边界。发现需要迁移的非活动 workspace 时遵循明确名单和用户确认边界，不未经确认删除或部分移动。

          登记冲突或共享目录祖先为链接时 SHALL 在写入前拒绝。用户对象挡住必需入口时，保留对象并报告未能完整安装的工具和路径；不得用其他工具的成功代替。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 新项目骨架
            body: 用户尚未确定如何表达项目，选择工具但未提供项目定义：完成安装，配置、changes/archive、references 和工作面可用，`.xirang/model/` 不存在。用户即使已有定义，setup 也不是写入它的入口。
          - name: 新配置与发现入口
            body: 新 YAML 无 configVersion，含 definitionDepth 2、默认分解文件 .xirang/references/model/decomposition.md、extensions [git]、git.isolation ask 及完整说明，可选内容（含 hooks 与 git.commitGuide）为注释示例；`.xirang/extensions/git/` 与 `.xirang/hooks.md` 存在；完成提示含实际路径、代表性能力和三个配置入口。
          - name: 保留已有配置
            body: "已有 .yml 及 decomposition: c4 或 .pi/skills/xirang-project-decomposition/SKILL.md：原样保留，不另造 .yaml、不覆盖为默认方法。"
          - name: 工具选择与调用
            body: 合法非交互 --tools 交付固定六阶段和 common，Build invocation 使用工具适配的 xirang-build；非法值有可操作错误。
          - name: 跨平台及输出通道
            body: Windows、macOS、Linux 获得等价逻辑骨架与默认值。必要配置引导默认进入 stderr，无请求数据时 stdout 空；JSON 以成功对象和诊断交付，不混入成功装饰。TTY 上 `setup --json` 缺少必需的 --tools 时不选择、不安装，非零退出。
          - name: 旧脚本携带项目定义
            body: 在新项目或已有项目中显式传 `--project-definition`：退出码非零，提示移除参数并在 Build 或 Change 中定义项目；不创建工作区，也不修改已有模型、配置或工具文件。
          - name: 本地交接资料不随 Git 提交
            body: 对已存在工作区的 Windows、macOS 或 Linux 项目运行 setup，在 Exchange 中写入 `demo/1/context.json` 和本地归档资料。Git 均忽略这两处资料，再次 setup 保留原件和用户的忽略规则。
          - name: 嵌套目标受阻
            body: 对尚不存在的多层项目目标，登记中同名 reference 来自两个来源，setup 指出冲突且不因权限探测创建父目录。已有项目的共享分组目录是链接时拒绝写入，链接与指向内容不变。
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
          setup SHALL 创建或保留 .xirang durable core、changes、references 和项目配置；在原始工作区建立 Git 忽略的本地 Exchange，保留已有资料。新配置含现行默认值及字段说明。首次安装不要求项目定义，不创建正式模型；已有模型、配置和用户内容保持，用户明确选择工具后刷新对应工作面。

          setup/update SHALL 交付固定六阶段 skills：propose、explore、apply、archive、build、snack，连同 common、适用内部角色及 references。工具检测和适配以显式元数据与受管 skills 为依据。非交互 setup 使用明确 supported --tools；跨平台操作使用路径 API。

          同一次 setup 或 update SHALL 按项目统一规划、校验并同步一份适用的共享指导，无工具时提供公共部分，有工具时完整交付；各工具分别刷新自身工作面。后续调用依据当前内容重新判断，普通更新能恢复缺失与同版本漂移。

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          受管工作面按当前模板同步，默认将必要数据写 stdout，具体警告、错误和必要生效引导写 stderr，无结果和诊断的成功操作静默。JSON 模式不交互，以单个对象交付结果与诊断，缺少工具选择或必要确认时明确失败，不执行相应安装或迁移。受管清理按明确名单与所有权依据保留用户内容。对明确支持迁移的非活动 workspace，用户确认后完整移动到 .xirang/history/legacy-<timestamp>/ 并以 manifest 记录原始相对路径，运行时使用当前活动路径。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          无工作区的 update SHALL 失败并指引 setup，不创建部分 workspace。非交互 setup 缺少合法 tools 选择时报告可操作错误。项目配置缺失、损坏或不兼容时诊断，不自动恢复。用户拒绝非活动 workspace 迁移时 setup/update 失败，不删除或部分移动该目录。文件权限/写入错误须定位路径；用户文件不因名字相同而成为清理对象。

          登记冲突 SHALL 在写入前报告。共享交付受阻不得继续依赖它的刷新；逐工具失败须区分实际成功与失败，不能提前清理仍需保留的旧指导。解除阻碍后重跑可补齐受管内容。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 首次与已有项目
            body: 新项目 setup 创建配置、changes/references 和所选工作面，不创建正式模型；已有项目再次 setup 保留模型及用户配置，不推断项目 Elements 或 Contracts。
          - name: 非交互与跨平台
            body: 无 prompts 环境显式传 supported --tools 可完成初始化；无效工具值失败。Windows/POSIX 的逻辑目录与生成内容一致。
          - name: 重复刷新
            body: 含旧规则的 .yml 在重复 update 后字节不变，不生成 .yaml，不自动转换旧规则。
          - name: 缺失配置与重复更新
            body: 删除配置后 update 不创建文件；已有配置成功更新后再次 update 无重复清理或无意义成功回执。
          - name: 非活动工作区确认
            body: 支持迁移的 workspace 在用户确认后完整进入 history 且 manifest 记录原路径；用户拒绝时命令失败、原目录完整不变。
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
  "relationship:change-closure\0consumes\0agent-exchange":
    source: change-closure
    kind: consumes
    target: agent-exchange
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
  "relationship:optimization\0consumes\0agent-exchange":
    source: optimization
    kind: consumes
    target: agent-exchange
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
  "relationship:quality-cli-gate\0consumes\0agent-exchange":
    source: quality-cli-gate
    kind: consumes
    target: agent-exchange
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
  "relationship:workspace-commands\0consumes\0agent-exchange":
    source: workspace-commands
    kind: consumes
    target: agent-exchange
  "relationship:workspace-init\0produces\0agent-exchange":
    source: workspace-init
    kind: produces
    target: agent-exchange
-->
