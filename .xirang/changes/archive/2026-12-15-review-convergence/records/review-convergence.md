---
entity: confirmed-design-record
change: review-convergence
semanticModelFingerprint: 48e20668b3bb44470cabc0d4c570868e0e3d16495045b1998a20009e5727aedf
---
schemaVersion: 4
context: change
relatedIdentities:
  - review
  - reviewer
  - apply-quality-integration
  - quality
  - quality-cli-gate
  - reviewer-protocol
  - apply-workflow
  - propose
  - propose-workflow
  - authoring-conventions
  - quality-writeback
  - workspace-init
  - workspace-commands
  - change-archive
  - branch-isolation
  - quality-orchestration
  - archive-quality-gate
  - extension-mechanism
  - git-adapter
  - status-command
  - quality-execution-model
entries:
  - identity: change-scoped-waiver
    nature: normative
    decision: excluded
    content: |
      用户撤回此前允许为当前 Change 单独豁免已证实的 Contract 违反的设计。即使边界问题影响小、修复成本明显不成比例，也不以豁免代替修正代码或修订目标 Contract。用户决定不再要求某项行为时，将该决定落实到当前 Change 的目标语义，使实现与目标一致。
  - identity: review-convergence-scope
    nature: informative
    decision: accepted
    content: |
      用户希望基于 status-required-corrections 的复盘，探索如何减少 Review 反复返工，按整个 Change 的关键路径判断质量。具体复盘和证据见 docs/reflection/2026-12-14-status-required-corrections.md。讨论范围包括语义冲突裁决、主 Agent 同类排查、阻塞标准、修正复审安排及停止继续投入的条件。
  - identity: intent-conflict-and-correction
    nature: normative
    decision: accepted
    content: |
      主 Agent 先综合调查整轮 Review 发现，再统一安排修正和复审。用户明确「原则 能修的问题先修。」分组审查时，收齐并导入当批各组意见即对这批发现作综合调查，能确定的先修正、验证并提交，再判断分组评价是否需要重做，整体评价针对届时的实际版本。用户原话「对于能够独立确定的内容，不应该询问用户」。主 Agent 独立核实证据、根因、影响范围、相关语义是否仍适用，以及修正代价和可选方案。首次发现问题即沿同一机制排查其他入口、Goal 和已有行为，依项目 reach 控制深度，将已证实的同类问题一起处理。
      在已授权范围内，明确的实现缺陷直接修复，关键路径缺少可信证据时主动补证。当前已确认意图足以确定的语义偏差随 Change 修订并说明。Reviewer 判断有误时保留原始意见和有依据的处置理由。实现质量改进交 OPT 评估。
      发现代码与 Contract 不一致时，调查原因，直接依据 Common 的 Decisions 分级决定如何处理，不另立权限原则。历史语义与当前方向有实质冲突且已有依据无法确定取舍时，主 Agent 查清原约束的目的及现状，说明各选择的后果和建议，由用户裁决。合并同一决策影响的发现，只向用户集中提出确需其决定的事项。
      等待裁决时，与待决问题无关、能独立确定的修正继续推进，仅暂缓受裁决影响的工作。落实裁决并完成整轮处置后，统一安排复审。若整轮发现均能独立确定，直接处理，无需用户另行确认。
  - identity: review-and-waiver-handling
    nature: normative
    decision: accepted
    content: |
      用户认可 B。关键路径的必要验证证据暂时无法取得时，可以先进行独立 Review，但在证据补齐前不能认定实施完成。主 Agent 先做完所有能够独立完成的验证，说明仍缺少的证据；Reviewer 依据现有实现和证据审查，明确指出尚未验证的部分。主 Agent 继续处理其他发现并设法补证，不因部分验证受阻而暂停其他有价值的工作。
      例如关键路径验证依赖暂时不可用的外部环境或需要用户参与时，可先审查和处理其余工作。取得证据后依据复审策略判断是否需要再次委派，不因补证本身重新进行全量 Review。
  - identity: review-scope-first
    nature: informative
    decision: accepted
    content: |
      用户明确此前提出的方向本次都要讨论，先从前置的审查范围和取证要求谈起，再讨论发现后的处置。用户原话「本次 Change上面你开始提到的内容都需要讨论的。这里的话，我感觉需要从更前面的内容讨论，因为更前面的这时候讲到了一个无论什么方面都要审查到。我觉得这一个才是根因」。同类排查、语义冲突裁决、阻塞、复审和收敛均在讨论范围内。曾讨论过单次豁免，用户最终决定不采用。
  - identity: guarantee-evidence-scope
    nature: normative
    decision: accepted
    content: |
      用户选择 B，默认按整个 Change 的关键路径和实际风险确定主动审查范围。每项改进都要覆盖其关键路径，核实用户从实际入口能够取得预期结果。常规使用选有代表性的场景；对有现实依据且后果严重的风险、对既有重要行为的回归风险主动深入检查，即使发生概率低。
      对其他 Contract 保证仍需理解其语义，按风险投入取证，不把逐项证明每个边界情况作为结束审查的前提。核心目标已有可信证据、重大风险已经合理检查时，可以结束主动搜索。偶然发现的实际违规与未主动穷举要区分，已证实的不一致仍须解决。
  - identity: scope-history
    nature: informative
    decision: pending
    content: |
      归因假设待验证。历史 apply-review-convergence 因连续 16 轮全审失败、只修点名入口而加强逐项核对。review-convergence-boundary 和 guarantee-reach-and-review-efficiency 后来约束无界组合与不现实输入。现行 guidance/references/implementation/coding.md 仍要求每个纳入情况有可信证据，guidance/agents/reviewer.md 要求受托范围内每项保证都查。关键路径优先可能只改变顺序，未充分限制投入。历史不能证明这是唯一根因。
  - identity: project-review-reach
    nature: normative
    decision: accepted
    content: |
      保留单独的 reach.md 作为项目定制审查范围和严格程度的方式。框架为大多数项目提供上述关键路径与风险驱动的默认审查边界。需要非常严格审查的项目可通过自己的 reach.md 要求更广、更严的检查，包括逐项核查。息壤框架项目自身使用默认策略，无需专门加强或放宽。默认路径可按风险选择检查，明确要求严格检查的项目应按其指导执行。
  - identity: propose-stale-semantics
    nature: normative
    decision: accepted
    content: |
      用户要求在 Propose 就关注本次 Change 涉及的历史语义。Semantic Model 可能因内容陈旧而偏离用户当前意图。形成 Change 时须主动对照受影响的旧语义和用户当前意图，遇到偏差应在本次 Change 中顺手修订或交用户讨论，不能只因旧模型已有记载就照搬，也不能把实现本身当作用户意图。对需要在沿用原承诺和采纳当前方向之间作选择的情况，由用户裁决。
  - identity: propose-review-existing-constraints
    nature: normative
    decision: accepted
    content: |
      用户选择 B。Propose 确定本次 Change 的影响范围时，即使既有规则、约束或设计决策与需求没有字面冲突，只要项目证据表明它可能妨碍当前目标，也应主动调查它曾解决什么问题、现在是否仍有必要、保留或调整会怎样影响目标。用户无需事先点名这条规则。
      已确认意图直接确定的关联修订随本次 Change 写入 Semantic Delta，并向用户说明。仍涉及实质承诺取舍时，Agent 先查证，再说明依据、选项、影响和建议，请用户裁决。与当前目标无关的历史问题不自行扩大到本次 Change。
      例如用户要求提高审查效率，即使没有点名“逐项验证全部保证”，有证据表明该要求导致重复审查时仍须主动审视它。若是否放弃原承诺尚待选择，先由用户决定。
  - identity: propose-attention-rationale
    nature: informative
    decision: accepted
    content: |
      用户指出框架应节省用户注意力。Agent 主动发现、查证影响目标的历史约束，让用户只对确有取舍的意图问题作判断。
  - identity: explore-discussion-order
    nature: informative
    decision: accepted
    content: |
      用户要求本次 Explore 先确认全部需要讨论的设计内容，再逐一讨论各处提示词。已展示的 Propose 主体措辞尚未确认，留至提示词讨论阶段。本次顺序安排不作为框架对其他 Change 的通用要求。
  - identity: reviewer-independent-evidence-reuse
    nature: normative
    decision: accepted
    content: |
      用户选择 B。Reviewer 独立理解受托范围内的需求，识别关键路径和风险，并独立判断受审实现是否满足要求。Apply 负责组织验证，Reviewer 可以复用适用于受审提交的测试、运行结果和其他可信客观证据。主 Agent 的完成声明和主观结论不能作为通过依据。
      Reviewer 核对证据对应的提交、测试内容、覆盖范围及实际结果，判断能否支撑所需结论，自主决定哪些证据需要重新取得、哪些情况值得补充验证。遇到证据不足、结论可疑或高风险情况时，独立深入调查。
      例如 Apply 已执行 3000 项测试，Reviewer 核对后可复用足以支撑相关保证的结果，无需机械重跑全套。若通过的测试没有覆盖所需行为，仍须独立判断并指出证据缺口，不能凭通过数量判定该行为成立。
  - identity: ordinary-evidence-gap
    nature: normative
    decision: accepted
    content: |
      用户确认默认审查策略下，普通、非关键路径且不涉及重大风险的行为，即使 Contract 明确有要求，也不能仅因缺少验证证据阻塞 Review。不能把未验证报告为已经验证或已经违反承诺。若有具体证据表明确实违反了 Contract，则必须解决不一致。
  - identity: natural-language-review-assessment
    nature: normative
    decision: accepted
    content: |
      用户选择 B。Reviewer 独立调查，依据实际证据用自然语言给出评价、是否适合交付的建议和理由。取消要求 Reviewer 对整份意见强制给出 PASS 或 FAIL 的做法。主 Agent 结合独立评价、用户意图与目标语义、实际实现与验证、影响和修正成本及项目审查策略，综合判断下一步。主 Agent 对每项实质性发现都要有可说明的处置依据，不能为了推进流程忽略独立意见。已证实的不一致必须解决。
  - identity: goal-dimension-comments
    nature: normative
    decision: accepted
    content: |
      用户确认每个 Goal 的评价都要用自然语言逐一评论五个维度，避免遗漏。目标达成度（Completeness）说明预期改进实现了什么、缺少什么。正确性（Correctness）说明关键路径和正常使用的实际结果是否正确。一致性（Coherence）核对实现、用户意图、Semantic Model 和设计决策，指出可能失真的语义。风险与影响（Risk）说明对已有行为的影响、风险触发条件和后果。验证充分性（Evidence）说明可信证据支持的结论及值得关注的缺口。
      五维之外，Reviewer 可补充有助于理解该 Goal 实现情况的内容。补充可省略，不要求另设固定的第六个维度。每个 Goal 的评价以简短建议收尾。按维度评论遵循已确认的审查范围，不能由此推导出穷举验证的义务。
      代码结构、可维护性、复杂度和清理等实现质量改进交由 OPT 评价。若旧行为残留等问题已影响目标行为，Review 仍应在相应维度说明影响。
  - identity: review-dimension-delegation
    nature: normative
    decision: accepted
    content: |
      用户选择 C。默认由单个 Reviewer 审查整个 Change。必要时，例如 Change 规模较大且可按相对独立的业务边界划分时，主 Agent 可自主按 Goal 或相关 Goal 组拆分并行委派。每位 Reviewer 对所负责的每个 Goal 完整给出五维评价、可选补充和简短建议，不把同一 Goal 的五个维度分别委派给不同 Reviewer 拼合。
  - identity: overall-change-assessment
    nature: normative
    decision: accepted
    content: |
      用户认可由 Reviewer 负责整个 Change 的独立评价，主 Agent 负责综合判断和最终交付决策。单人审查时，同一位 Reviewer 一次完成各 Goal 和整体评价。按 Goal 拆分时，各组可以并行审查。主 Agent 默认指定其中一位分组 Reviewer 兼任整体评价，必要时也可另派独立 Reviewer。
      分组时，主 Agent 逐条保留各组原始意见及其受审提交。用户明确「委派整体本身是为了综合性的评估，也需要修正之后的版本，而且这种情况完全可以单独额外告知 reviewer，Agent 本身支持这个灵活性。」「那我感觉可以加上按需评估是否需要重新分组评估，不需要就是刚才讨论的。」并行的各组 Review 构成一轮。主 Agent 随交付逐份导入，收齐后综合调查并先处理能修的问题。按修正复审策略和实际影响决定是否需要针对性复审或重新做相关分组评价。完成修正和所需复审后，另建引用相关意见的 Review Context，对当前提交作整体评价；无需复审时直接进行这次委派。主 Agent 可另行告知 Reviewer 分组审查之后的修正。整体 Reviewer 结合自己对 Change 的理解、各组评价、实际修正和可信证据，独立核查当前已提交实现的集成效果。兼任时续用该 Reviewer。无需机械重复各组已完成的逐项审查，遇到意见矛盾或证据缺口时可自主深入调查。
      整体评价说明各 Goal 组合后能否解决用户的原始问题、是否存在跨 Goal 的冲突或遗漏、端到端操作能否取得预期结果、整体风险和重要证据缺口。允许补充其他整体发现，最后给出简短的综合建议。主 Agent 收集全部意见，核实并决定后续处置。
  - identity: project-reassessment-policy
    nature: normative
    decision: accepted
    content: |
      用户选择 B。整轮 Review 发现处理后，主 Agent 根据累计修正的实际影响、风险和验证证据，自主决定是否再次委派独立 Reviewer。影响明确、风险低且有充分自主验证证据的修正可以免于再次委派。影响关键路径、涉及重大风险或仍有较大不确定性的修正需要独立复审。取消每次修正后固定先增量复审再换人全量审查的要求。
      例如仅修正诊断中的字段名称，主 Agent 已通过实际 CLI 充分核对输出且影响明确、风险低，可以不再委派。修改 Record 原子写入机制仍须独立复审。
      用户要求「类似于 reach MD 文件的，那我感觉这一个评估什么时候需要复审，完全可以独立一个定制化的内容。」项目通过独立于 reach.md 的可定制指导文件规定何时需要复审。框架提供上述风险驱动的默认策略，严格项目可要求所有实现修正都接受独立复审。reach.md 继续负责主动检查的范围和深度。
  - identity: post-opt-review-policy
    nature: normative
    decision: accepted
    content: |
      OPT 后保留改动的复审策略单独放在一份项目可定制的指导文件中，与普通修正后的复审策略以及 reach.md 分开。判断是否需要复审时按当前事项加载对应指导，避免把仅在另一种场景适用的原则引入当前判断。项目可分别调整这两份复审指导。
      用户认可 OPT 后默认由主 Agent 根据累计保留改动的实际影响、风险和验证证据判断是否需要独立复审。影响明确、风险低且证据充分时可以不再委派，主 Agent 仍须完成必要验证并对判断负责。影响关键路径、风险重大或有较大不确定性时应独立复审。例如，删除未使用的局部变量可自主验证，改变多个入口共用的 Delta 解析机制、原子写入、并发控制或数据持久化机制则需要独立复审。
  - identity: separate-review-policy-context
    nature: informative
    decision: accepted
    content: |
      用户指出「如果是多个方向共用一个文件，那么它们可能会有一些不适合在其他方面使用的内容。这个时候为了避免上下文干扰，还不如单独一个文件」。普通修正与 OPT 的默认风险判断可以接近，场景专属的指导仍须允许分开维护和按需读取。
  - identity: quality-decision-boundary
    nature: normative
    decision: accepted
    content: |
      用户明确「Cli这边就提供流程上的支持，至于是否跳流程、是否经过下一个流程，其实完全由 Agent 本身判断。」主 Agent 依据用户授权、项目指导和实际证据判断哪些质量活动需要执行、可以跳过、何时进入下一步，对处置和交付负责。CLI 提供上下文、委派、导入、事实查询和记录能力，不以是否有过整体独立评价、OPT 处置或优化后复审作为进入下一质量活动的硬性先决条件，不从评价内容推断能否推进。
      CLI 仍核实当前操作自身所需的数据格式、提交、工作区与交付关联等确定性事实，不把未执行的活动记成已完成。Quality 保留必要客观事实、Reviewer 原始评价、OPT 交付或未执行原因，不另存主 Agent 逐轮综合判断。
  - identity: reviewer-opinion-delivery
    nature: normative
    decision: accepted
    content: |
      用户改选 B。Reviewer 交付自己的原始评价文件，返回文件位置及必要简短信息，不向主 Agent 重发整份评价。主 Agent 在实施检出通过 CLI 从文件导入原始评价，CLI 保持受审上下文和提交核验，写入本 Change 的 .quality.json。Reviewer 不直接修改 Quality、项目实现、Change 制品或 Git。仅交付文件不代表已经成功写入 Quality。主 Agent 核实受托范围、收齐意见并综合处置，无需转录全文。
  - identity: selective-review-reading
    nature: normative
    decision: accepted
    content: |
      用户选择 B。Reviewer 和 Optimizer 都把完整结果写入 Exchange，向主 Agent 返回文件路径和简短交付摘要，不在消息中重复全文。摘要突出整体判断或实际优化结果、值得关注的发现、相关 Goal 和建议，为下一步决策提供线索，无需逐个重述 Goal 的五维评价。
      主 Agent 按需读取原始交付。对影响交付判断的实质性发现必须取得充分的原始依据，不能只凭摘要处置。负责整体评价的 Reviewer 可直接读取各组的评价文件，无需主 Agent 重新转述。交付摘要不能替代正式 Quality 记录。
  - identity: change-agent-exchange
    nature: normative
    decision: accepted
    content: |
      用户选择 A。由 setup 在发起 Change 的原始项目工作区建立 .xirang/exchange/，按 Change 和委派隔离存放 Agent 交互文件，包括 Review Context、Opt Context 和评价交接文件。用户原话「这个文件夹不被 Git 记录。这些 Agent 交流的文件，在当前 Change 完成之后，统一归档处理。」
      同一原始项目工作区发起的 Change 共享这一个本地根目录。采用 Git worktree 隔离时，实施工作树及独立审查工作树仍访问原始工作区的同一份交互文件，不各建副本，也不依靠 Git 合并或移除工作树前再搬回。移除实施或审查 worktree 不丢失本地交互资料。交互文件不取代已导入的正式 Quality 记录。
  - identity: exchange-closure
    nature: normative
    decision: accepted
    content: |
      用户修订归档位置：「我感觉好像直接使用 exchange 里面的一个 archive 目录就好了，不要跟 change 放到一起。」Exchange 资料在原始项目工作区的 .xirang/exchange/archive/ 下独立归档，保留本地历史，不纳入 Git。使用同一次正式归档所确定的日期和 Change 名关联资料，便于按正式归档追溯，不要求两个归档目录物理合并。
      正常交付和放弃均随本次 Change 收束处理本次 Exchange，缺少交互文件不导致失败。正式归档成功后，若交互资料移动失败，保留原件并报告警告，不回滚或阻塞正式归档与后续正常操作。不能覆盖已有归档或将遗留资料混入同名新 Change。
  - identity: exchange-archive-worktree-timing
    nature: normative
    decision: accepted
    content: |
      采用 worktree 隔离时，正式归档在实施检出完成，Exchange 归档仍在原始工作区内完成，不依赖原始工作区出现对应正式归档，也不等待 Git 合并或移除工作树。用户明确「不需要处理遗留的 exchange。」每次只处理当前新完成归档的 Change，不顺带搬迁、重试或清理历史遗留资料。
  - identity: exchange-work-materials
    nature: normative
    decision: accepted
    content: |
      用户认可 Exchange 作为 Change 生命周期内 Agent 的通用本地工作资料空间，不限于 Reviewer 与 Optimizer 的文件交接。可保存 Review 与 Opt 的委派上下文和原始意见、实验资料、验证证据、测试日志、大型命令输出等，供其他 Agent 及后续会话按需复用。具体子目录按需创建，除规定的必要交接协议外，其他工作资料允许 Agent 自主组织。
  - identity: archive-size-notices
    nature: normative
    decision: accepted
    content: |
      用户原话「在 client 完成归档的时候，需要看一下当前 archive 的一个内容是否是比较大了，如果说是比较大的话，需要提示用户进行一个处理。archive 目录的话，超过两个 G 需要提醒，单个 change 的 exchange 内容超过 50 兆需要提醒」。
      用户确认两项容量提醒只针对 Exchange。归档完成时，原始工作区的 .xirang/exchange/archive/ 总容量超过 2 GB 时提醒用户处理，本次归档的单个 Change 的 Exchange 容量超过 50 MB 时也提醒用户处理。不额外统计正式 Change 归档目录 .xirang/changes/archive/。两项独立判断，等于对应阈值不触发该项；两者都超过时，两项都要告知。提醒不代表获准删除资料。
  - identity: exchange-cleanup-scope
    nature: normative
    decision: excluded
    content: |
      用户选择 A，本次 Change 不提供专门的 Exchange 清理命令，不自动删除或压缩。容量超限仅提醒，用户如需清理可另行要求 Agent 协助。
  - identity: archive-size-reporting
    nature: normative
    decision: accepted
    content: |
      Agent 推导、已向用户说明且未被反对的默认行为：按 1024 进制统计普通文件字节数（总目录阈值 2 × 1024³ 字节，单 Change 交互资料阈值 50 × 1024² 字节），不跟随符号链接访问外部目录。提醒给出实际大小、阈值、目录位置和处理建议；JSON 模式下也要让调用方能取得提醒并由 Agent 告知用户。统计失败或超限不影响归档成功。
  - identity: exchange-delivery-association
    nature: normative
    decision: accepted
    content: |
      用户认可 CLI 统一管理每次委派的唯一 assignmentId、上下文文件和交付目录，并明确「这个 ID 的话，我觉得不需要哈希，直接递增的数字已经足够完成」。CLI 在生成委派上下文时分配递增数字标识，关联 Exchange 中的上下文、交付结果及正式 Quality 意见，供跨会话恢复及重复导入保护。它表示一次委派，不是 Agent 会话、Quality 业务版本号或审查轮次，不能据此推断完成先后或覆盖关系。
      并行 Reviewer 审查同一提交时各有独立编号和文件。同一 Reviewer 续审新的修正提交、不同 Reviewer 对同一提交分别受托，都分配新编号，保留独立意见。中断后可定位已交付的文件；同一委派重复导入相同意见不追加，内容不同则报告冲突、原记录不变。
  - identity: assignment-number-scope
    nature: normative
    decision: accepted
    content: |
      用户确认统一编号和统一目录。以单个 Change 为范围，Reviewer 和 Optimizer 的委派共用从 1 开始的递增数字 assignmentId。并行分配不得重号，取消或中断可留空号。不复用的保证限于该 Change 现存 Exchange 目录或正式 Quality 记录中能够识别的编号。不在本次为 Experimenter 扩展委派协议。
      委派资料直接位于原始项目工作区 .xirang/exchange/<change-name>/<assignmentId>/，使用 context.json 和 opinion.json，无需再按角色分层。新委派的必要输入为原始项目根、Change 名称和 assignmentId。Reviewer 可按 prompt-reviewer-description 另获所需背景。OPT 新委派只传这三项；接续中断的 OPT 原委派时另由主 Agent 明示恢复。受托 Agent 通过 CLI 获取本次上下文，包括实际工作区、基线与目标提交、角色与工作模式、负责的 Goal 或修正范围、需要参考的其他交付及本次交付位置。项目根供查找 Exchange，不替代实际受审检出。
  - identity: assignment-recovery
    nature: normative
    decision: accepted
    content: |
      活动委派目录正常保留至归档。Exchange 意外丢失不使已导入 Quality 的正式意见失效。尚未交付且已丢失的工作重新委派，既无目录也无正式意见可以查证的历史编号不承诺恢复，不为此新增持久状态。例如只剩 Quality 中的 1 至 3，委派 4、5 未交付且目录已丢失，下一次可用 4；若 Quality 中还有 5，下一次应从 6 开始。
  - identity: directory-assignment-allocation
    nature: normative
    decision: accepted
    content: |
      CLI 读取 .xirang/exchange/<change-name>/ 下已有的数字委派目录，结合该 Change 正式 Quality 意见中已有的委派编号，按可识别的最大编号加 1，不回填中间空号；两处均无编号时从 1 开始。并行创建同号目录时只允许一个成功，其他分配者重新分配，不覆盖已有文件。无需在 Quality 中保存 lastAssignmentId，也不为分配编号另设持久计数器或委派清单。用户原话「如果是 cli完成这一个管理的话，那么不需要写这一个 last id，因为完全可以 cli 程序化地读这一个 exchange 的对应的 change 的目录，然后识别到我应该是使用哪一个 id，然后直接递增就 OK。」
  - identity: quality-assessment-history
    nature: normative
    decision: excluded
    content: |
      用户撤回独立保存主 Agent 每轮 Assessment 的决定。不把每轮自评、调查和综合处置过程另存到 .quality.json 或其他框架制品。主 Agent 仍须按证据作出判断、能解释处置理由。
  - identity: quality-history-rationale
    nature: informative
    decision: accepted
    content: |
      用户希望控制 Quality JSON 的体积。用户能直接和主 Agent 交流，需要追溯时可让 Agent 查询当时保存在本地的 Harness 会话；与 Reviewer 等 subagent 的交互不如主会话方便，因此仍保留 Reviewer 的原始评价。会话追溯是按需使用的已有能力。
  - identity: waiver-recovery
    nature: normative
    decision: excluded
    content: |
      随单次豁免机制取消，不设计豁免记录、跨会话核实或恢复豁免的流程。
  - identity: review-convergence-judgment
    nature: normative
    decision: accepted
    content: |
      用户确认默认不设置 Review 轮次上限或提醒阈值。主 Agent 根据每轮实际进展、问题性质、剩余风险和继续投入的价值判断是否收敛。项目如需轮次提醒或其他更严格要求，可在相应的复审指导中定制。
      新的关键路径缺陷继续修正；同一保证再次失守时重新调查根因及方案，出现修正引入的回归时重新评估、必要时撤销相关改动。连续出现更特殊的输入变体时审视范围和承诺是否合理。继续投入明显不合比例时考虑停止追加修正、调整方案或修订目标语义，按 Common 的 Decisions 分级处理，不保留已知偏差。无影响交付的实质问题时结束审查。不能以已投入的轮次或成本替代必要的验证或用户授权。
  - identity: review-rating-free
    nature: normative
    decision: accepted
    content: |
      Reviewer 以已确认的自然语言评价和建议表达判断，既不要求整份评价的 PASS / FAIL，也不要求给各项发现标注 CRITICAL、ERROR、WARNING、QUESTION 等固定等级或前缀。CLI 不根据这些标记判断流程。这与 CLI 自身报告无效输入、操作失败或容量提醒等诊断不同。
  - identity: apply-completion-hook
    nature: informative
    decision: accepted
    content: |
      用户说明早期 Seal 概念由当时的 Agent 在实践中提出，当前保留它的主要考虑是支持完成时的 Hook。息壤项目在 apply.after 要求按本次 Change 的证据进行自优化复盘，值得记录时写入 docs/reflection/ 并单独提交。
  - identity: seal-and-hook-options
    nature: normative
    decision: accepted
    content: |
      用户决定删除 Seal。Quality 不再要求或保存 Seal 声明，不另建完成标记；Archive 不以 Seal 为前提。Apply 完成与归档可以在不同会话，apply.after 保留为独立的 Apply 完成 Hook，由完成实施的 Agent 在交付总结前主动读取并遵循，不移到 archive.after。OPT 是否执行不决定 Change 的实施是否完成。
  - identity: completion-evidence
    nature: normative
    decision: accepted
    content: |
      用户原话「一个会话是否完成，其实完全可以通过 cli 读取的记录来判断：goals 是否都已经 check 上，是否有一次 passed review。其实对于一个 change 来说，这就是完成了；是否有 optimize 其实并不是关键」。用户确认 passed review 指已经取得适用的独立审查评价，并由主 Agent 判断相关问题已经妥善处理，不是 Reviewer 输出 PASS 标记。
      主 Agent 依据 CLI 提供的 Goals 和 Required Corrections 进度、独立评价及实际处置证据判断实施完成。仅收到评价不能推断问题已解决，仍有未处置的阻塞问题时不能据此声称完成。无需 OPT 或额外的 Seal 声明。CLI 不能仅按意见数量或自然语言内容推定通过。
  - identity: archive-modes
    nature: normative
    decision: accepted
    content: |
      用户确认删除 --quick。归档仅有正常交付和显式 --abandon 放弃。正常交付校验并应用 Semantic Delta、封存 Change；放弃仅封存，不应用 Delta。两种模式均须用户明确授权，CLI 不以 Review、OPT 或 Seal 作为归档前提。用户明确要求直接归档时，Agent 如实说明未完成事项和风险，不把直接归档说成已完成独立审查。
      正常交付时，Goals 或 Required Corrections 仍有待办、任务清单无效或不可读时，仍需提醒并要求确认，--yes 允许继续且不隐藏警告。保留适用的模型合法性校验、原件保护、并发控制和原子写入要求。
  - identity: first-independent-review
    nature: normative
    decision: accepted
    content: |
      用户确认：通过 Apply 正常完成实施的每个 Change 默认至少进行一次独立的整体 Review。小型 Change 可由 Reviewer 根据规模和风险轻量评价，主 Agent 不得仅因改动小而自行跳过。只有用户明确要求跳过时才可免去首次独立 Review；跳过不代表已经审查或审查通过。首次 Review 要求由 Agent 工作指导落实，不设 CLI 强制门禁。后续是否复审由主 Agent 依据项目指导和实际风险判断。
  - identity: focused-reassessment
    nature: normative
    decision: accepted
    content: |
      用户选择 B。需要独立复审时，针对修正及其实际影响评价：原问题是否解决、是否引入新问题或回归、此前其他评价结论是否仍成立、验证证据是否充分。无需对受影响的每个 Goal 机械重写五维评价。只有改动使原有评价大范围失效时，才相应扩大到整个 Goal 或 Change。复审中发现的关键问题仍须处理。
  - identity: repeated-full-review-rationale
    nature: informative
    decision: accepted
    content: |
      用户说明，原先在每次通过后再做全量 Review，是考虑不同上下文能够发现不同问题，希望找出此前漏掉的关键问题。实践中确实找到了关键问题，但也发现了相对于关键路径无关紧要的问题并因此阻滞实施，反复 Review 的 token 效率极低。这是本次选择针对性复审的原因。
  - identity: reassessment-reviewer-selection
    nature: normative
    decision: accepted
    content: |
      用户选择 C。主 Agent 根据复审目的决定是否续用原 Reviewer。确认已发现的问题是否修复时优先续用原 Reviewer，利用已有上下文；同一问题反复修正仍未解决、怀疑原有审查存在认知盲区、或重大风险需要第二个独立判断时，可委派新的 Reviewer。更换 Reviewer 不自动扩大复审范围，新的 Reviewer 也可只针对修正及其影响独立复审。
  - identity: contract-implementation-consistency
    nature: normative
    decision: accepted
    content: |
      用户明确：代码与 Contract 已证实不一致时，即使偏差很小也必须解决，可能修订 Contract，也可能修正代码，不能由主 Agent 以影响小为由自行接受偏差。需要使两者一致，不等于每一处不一致都必须询问用户。
  - identity: contract-authorship-rationale
    nature: informative
    decision: accepted
    content: |
      用户指出「在 propose 的时候，并不是用户全量地去描述这一个 Contract 应该如何构成」。需要区分 Contract 中用户亲自确认的内容和 Agent 补充的内容，讨论修订时的裁决权限。
  - identity: contract-decision-tiers
    nature: informative
    decision: accepted
    content: |
      用户指出「好像不需要这个原则，可以看到 Common 中有一个 Decision 分级」。讨论如何处理 Contract 与代码不一致时，已有 Common 的 Decisions 分级可用；此前提出的独立“决策权限对称性”原则并未获确认。
  - identity: early-partial-review
    nature: normative
    decision: accepted
    content: |
      用户选择 A。保留可选的提前局部 Review。已提交的部分 Goal 涉及关键路径、能独立验证、且仍有较多后续工作时，特别是后续工作会复用已实现的机制时，主 Agent 根据提前发现问题的实际收益决定是否委派。Reviewer 在隔离的检出审查已完成部分，主 Agent 可以并行继续实现后续 Goal。
      提前局部 Review 不替代整个 Change 的独立评价。后续整体 Review 可以复用仍适用的评价和证据，重点核查新增实现、变化及集成效果，无需机械重复此前的审查。
  - identity: quality-version-compatibility
    nature: normative
    decision: accepted
    content: |
      用户选择 A，沿用上一次 Change 的处理原则。新版 Quality 使用新的 schemaVersion，不提供旧版 Quality 的向后兼容或自动迁移。已归档 Change 原样保留。活动 Change 已有旧版本 .quality.json 时，需要读写该记录的 CLI 操作应明确报告版本不兼容，不能自动转换、覆盖或删除原件，由用户决定如何处理。
  - identity: opt-single-assignment
    nature: normative
    decision: accepted
    content: |
      用户认可 B。OPT 默认一次委派完成，Optimizer 独立发现、评估、选择、实施、验证并提交有价值的优化后统一交付，无需先提交只读检查结果等待主 Agent 逐项批准。首次委派覆盖整个 Change，后续委派可缩小范围。主 Agent 依据交付摘要与实际结果决定是否继续，不逐项核对改动。主 Agent 可单独委派只读检查，只读委派报告机会而不修改实现。
  - identity: status-facts-only
    nature: normative
    decision: accepted
    content: |
      Agent 根据已确认的 CLI 职责边界推导，已向用户说明且未被反对：Status 取消 needs_review、needs_optimize、all_done 这类由 Quality 推断下一步工作或实施完成的状态，提供 Goals、Required Corrections、Review 和 OPT 的客观进度，由主 Agent 判断。
  - identity: no-clarification-opinion
    nature: normative
    decision: accepted
    content: |
      Agent 根据已确认的 CLI 职责边界和复审策略推导，已向用户说明且未被反对：取消独立的措辞澄清记录及其专用流程。Contract 修订后直接根据实际影响判断是否需要复审。
  - identity: opt-defect-handling
    nature: normative
    decision: accepted
    content: |
      用户选择 A，保持职责分离。Optimizer 负责在保持行为不变的前提下改善实现，自行处理优化引入的问题。发现优化前已经存在的实现缺陷时，提供证据交回主 Agent，不作为优化顺手修复。主 Agent 按普通 Review 发现的处理机制调查、修正，依据普通修正的复审策略判断是否需要独立复审，不因缺陷在 OPT 中发现而强制复审。
  - identity: responsibility-and-handoff
    nature: normative
    decision: accepted
    content: |
      用户确认将从 Optimizer 场景提出的原则完善为整个 Realization 的通用协作原则，不限于 Internal Agents：「以整体目标为判断依据，以自身职责为行动边界。」职责边界限制的是行动权限，不限制履职所需的思考和调查。
      整体理解：根据履行职责的需要，主动理解相关上下文、依赖关系和整体目标。自主履职：在自身职责和授权范围内，自主判断并完成工作，对结果负责。越界反馈：发现职责外且有实际价值的问题或机会时，提供必要的事实、影响和建议，交由相应责任方判断和处理，不擅自扩大职责。保持推进：发现影响当前工作的正确性、可行性或授权时暂缓受影响的工作，继续推进不受影响的工作。
      主 Agent 收到反馈后判断价值、责任归属及后续安排。提示词用共同原则和各自职责指导自主判断，不在各角色处逐项重复列举情形。
  - identity: guarantees-without-checklist
    nature: normative
    decision: accepted
    content: |
      用户确认：「guarantee 这一个作为 Agent 实施时候需要思考的点之一，但并不需要去维护这一个清单」。Apply 在实施和验证时结合目标 Contract 思考需要兑现的保证，识别关键路径和重大风险；不要求在会话或制品中枚举、持续维护或恢复独立 Guarantee List。没有清单不免除对相关保证的理解和必要验证。
  - identity: propose-guarantees-without-list
    nature: normative
    decision: accepted
    content: |
      用户认可将 Guarantee 作为思考维度而非清单的原则同样应用到 Propose。Contract 完整表达规范性保证；design.md 重点描述关键路径及其验证、重要设计决策、实际风险与应对方案，不要求在 Risks 逐项列出每个 Guarantee 及其跨越的机制。仍需分析跨机制影响，避免遗漏会影响用户判断的风险。
  - identity: responsibility-principle-refinement
    nature: informative
    decision: accepted
    content: |
      用户提出的原意是「每一个部分仅仅完成自己职责内要求的内容；对于额外发现的内容，它应该告知给其他部分。」用户说明最初从 Optimizer 场景考虑，认可扩展到整个 Realization。职责分离旨在减少重复工作和越权，保留主动性，防止只转告却无人处理、局部判断忽略整体或无关发现干扰推进。
      检验场景：Optimizer 发现已有缺陷，调查并交回主 Agent，不擅自改变行为；Reviewer 发现代码结构复杂但行为正确，可以反馈优化机会，不当作正确性问题；Apply 发现 Contract 不合理，调查并通过 Propose 修订；Propose 主动判断历史设计对当前目标的影响，在职责内处理；Experimenter 发现更优方案，给出实验依据和建议，不自行决定采用；主 Agent 判断反馈价值及责任归属并安排后续。
  - identity: review-improvement-targets
    nature: normative
    decision: accepted
    content: |
      用户选择 B。Review 按本次 Change 要实现的各项改进目标组织评价，而非绑定 tasks.md 的 Goal 数据结构。有正式 Goal 时直接使用。Snack 形成的 Change 没有 tasks.md 时，Reviewer 根据 proposal.md、design.md 和 Semantic Delta 自主识别相对独立的改进目标，逐项进行五维评价并给出整体评价。不要求补写 tasks.md，不额外持久化目标清单，也不要求 CLI 识别这些目标。
  - identity: correction-task-selection
    nature: normative
    decision: accepted
    content: |
      用户选择 B。Reviewer 提供发现，主 Agent 综合调查整轮意见，决定需要落实的修正，可合并同一根因的多个发现，不要求与 Review 意见逐条对应。简单修正可直接完成并验证，不必先写入 tasks.md。需要持续跟踪、跨步骤或可能跨会话的修正才写入 Required Corrections，作为任务管理而非发现日志。
  - identity: review-check-task-progress
    nature: normative
    decision: accepted
    content: |
      Agent 根据已确认的 CLI 职责与证据缺口处理原则推导，已向用户说明且未被反对：workspace review-check 保留任务格式、引用对象、受审提交和工作区等确定性校验，不以任务全部完成为 Review 委派的硬条件。缺少必要验证证据的任务仍保持未完成，不为委派提前勾选。
  - identity: archive-pending-disclosure
    nature: normative
    decision: accepted
    content: |
      用户要求「当archive的时候，需要看一下是否所有都check，如果没有check应该告知什么还没check为什么（如果有这个信息的话）询问用户是否批准archive」。正常交付归档前检查 Goals、Required Corrections 及其子任务的实际勾选情况。有未完成项时，在继续归档前向用户具体说明哪些尚未完成、已知的原因（若有），询问用户是否批准在此情况下归档。不能只给出未完成数量或在用户不知情时替用户确认。
  - identity: archive-skipped-disclosure
    nature: normative
    decision: accepted
    content: |
      用户确认：正常归档前一并展示已明确批准跳过的 [-] 任务及跳过原因，不因已授权的跳过再次请求批准，也不把跳过当作已完成。任务清单有效时，只有仍为 [ ] 的任务触发额外的未完成确认；若两者并存，展示两类及其原因，仅针对未完成项询问是否仍批准归档。未完成原因未知时如实说明，不作猜测。任务清单无效或不可读的提醒和确认要求不变。
  - identity: verification-approach
    nature: normative
    decision: accepted
    content: |
      用户认可两层验证方案。用自动化测试和实际 CLI 操作验证 Quality、Exchange、委派、意见导入、状态查询、归档、并发与异常恢复等确定性机制。仅验证提示词生成不证明 Agent 行为。不能以遗漏关键问题为代价换取效率提升。
      用户在审阅新旧提示词差异和已有角色实验后，确认本 Change 的 Reviewer 行为验收通过，无需补做历史样本对照。r47 原件保护、r68 修正回归及从 r67 主动排查 r72、r74 同类入口均无需重演。本次验收允许合并考虑 llmgw/gpt-6.3-astra 与 llmgw/gpt-6.2-sol 的已有观察。保留审查关键问题和同因排查的行为要求。未运行的样本不计为检出，不从当前材料推断漏检率、返工次数、总 Token、工具调用或耗时的总体变化。
  - identity: prompt-responsibility-boundaries
    nature: normative
    decision: accepted
    content: |
      用户确认职责边界原则不放入 Philosophy，也不在 common-foundation 新增共用章节，而是主 Agent 与 subagent 分开表达，避免用 your 同时指代当前阶段和受托角色。
      主 Agent：在 guidance/skills/common.md 的 Stage entry 末段，于「Follow the current stage's rules and responsibilities.」之后加入「Judge by the overall objective and investigate whatever the stage's work needs, but act only within the current stage's responsibilities and authority. Route a worthwhile finding outside them to the responsible stage, or to the user under Decisions, and continue the work it does not affect.」
      Subagent：在 guidance/fragments.md 新增 delegated-responsibility 片段，由 Reviewer、Optimizer、Experimenter 引用，内容为「Judge by the overall objective and investigate whatever the assignment needs, but act only within the assigned role and scope. Report a worthwhile finding outside them to the main Agent and continue the work it does not affect.」
      交接内容不在此重复：向用户提问遵循 Decisions，subagent 返回内容由各自交付协议规定。Apply 须确认 Experimenter 生成结果包含该片段。
  - identity: prompt-reviewer-scope
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 中 Independent evidence review 第二段的修改。删去「Apply the guarantee check to every guarantee in the assigned scope. A broken case does not end the check of that guarantee or of the others; report every broken or unverified case you find, distinguishing an observed violation from a lack of credible evidence.」及「Do not stop at the first reproduced instance.」，并把同机制排查中的 every other case 改为 the other cases。
      段首改为「Apply the Guarantee check to the guarantees in scope. Distinguish an observed violation from a lack of credible evidence.」其后保留 diagnosis.md 触发、按机制排查和逐机制报告的原有内容。关键路径与风险的投入策略只在 coding.md 的 Guarantee check 维护，Reviewer 通过 coding-entry 读取，用户同意以此替换此前确认的段首两句。
      用户否决了「Direct your effort by key paths and actual risk」「you need not prove every boundary case」「Stop searching once…」等表述，认为它们过分强调本次修改方向；只正面描述目标行为。
  - identity: prompt-writing-positive-rule
    nature: informative
    decision: accepted
    content: |
      应用户要求，在 .xirang/config.yaml 的 context 中加入项目长期提示词写作规则，用户随后自行修订并提交（6d25ffbad）为：「编写或修改 Xirang 生成提示词时，不写为纠正旧规则或本次问题而加的反向强调；不了解修改背景的读者按原文应能得出同样的判断和投入。」该配置是直接的项目配置修改，不属于本次 Change 的目标语义。
  - identity: prompt-reviewer-dimensions
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 中 Independent evidence review 第四段的修改。段首由「Assess Completeness, Correctness, Coherence and Cleanliness within the assigned dimensions and scope.」改为「For each improvement target in scope — each assigned goal, or the independent improvements you identify from the Change when it has no goals — comment in prose on Completeness (what the improvement achieves and lacks), Correctness (whether key paths and ordinary use produce the right outcome), Coherence (consistency with user intent, the Semantic Model and design decisions, including semantics that may be outdated), Risk (effect on existing behavior, its triggers and consequences) and Evidence (what credible evidence establishes, and notable gaps). Add other observations when they help, and end each target with a brief recommendation.」
      保留语义对照、code-retirement.md 触发和不重复确定性结构校验三句。两条 CRITICAL 规则改为「Report a behavior change that no goal, Delta Section or design decision supports, and an implementation that violates a design decision even when a code comment explains the deviation.」Cleanliness 不再是 Review 维度，不再按维度委派。
  - identity: prompt-reviewer-evidence
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 中 Independent evidence review 第五段改为「Judge evidence by the Evidence and Test Quality Guidance. You may rely on tests, run results and other objective evidence that apply to the reviewed commit after checking their commit, content, coverage and actual results; decide yourself what to rerun or add. Where credible evidence exists, recommend a persistent test only when it would clearly protect against regression. Run only checks without real-world side effects.」
      删除原有 CRITICAL、WARNING、PASS 判定，关键路径先于边界情况的排序句，副作用举例，与证据复用重复的「judge the evidence Apply supplies」，TODO/FIXME/HACK 句，以及 cleanliness 和未授权行为句。
  - identity: review-evidence-provision
    nature: normative
    decision: accepted
    content: |
      用户认可 A 的思路但收窄范围：项目中的测试及其运行方式 Reviewer 可以直接看到，不必单独提供。委派 Review 前，主 Agent 应已运行本次所需的测试并全部通过，因此无需另行告知是否测试、是否通过。
      仅 Reviewer 无法从仓库直接取得或复现的证据，例如真实环境操作、需要用户参与的步骤、外部系统的输出，由主 Agent 保存到本次 Change 的 Exchange，生成 Review Context 时登记引用并写入 context.json。每条引用含文件路径、取得证据时的提交和简短说明。CLI 只检查文件存在、提交可解析，证据是否可信、能否覆盖所需行为由 Reviewer 判断。关键路径证据暂时无法取得时可以先 Review 的规则不变。
  - identity: prompt-reviewer-scope-question
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 中范围疑问段改为「When wording that affects the result allows more than one reading, quote it with its identity and Section or design decision, state the readings and the result under each. For open-ended reach, report the scope question even if the wording explicitly promises the guarantee or the observed case seems unambiguous. Explain what can keep generating new variants and judge by a proposed bounded reading. Report cases outside the reading you judge by as scope questions, not violations.」
      删除 QUESTION 固定前缀、关于从被拒输入恢复含义的边界偏好、CRITICAL 判定句，以及 QUESTION 与 FAIL、主 Agent 转交用户的说明。
  - identity: prompt-reviewer-finding-label
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 中发现标注段改为「Name the guarantee each finding concerns by its identity and Section, or by its design decision.」删除严重等级前缀、两个 CRITICAL 示例和证据缺口特例句。证据类发现及缺陷说明两段不变。
  - identity: prompt-reviewer-recurrence
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 中历史意见对照段把「that failed in an earlier Quality-recorded opinion, add `Recurs: <earlier commit>`」改为「an earlier recorded opinion found broken, name that opinion's commit」，其余不变，保留四类原因的区分。
  - identity: review-opinion-structure
    nature: normative
    decision: accepted
    content: |
      用户选择 A，opinion.json 按评价内容分字段，不含提交字段，受审提交由 CLI 在导入时从上下文绑定。首次 Review 和提前局部 Review 必须有 targets，每项含 target 和 completeness、correctness、coherence、risk、evidence 五维自然语言评价、可选 notes 及 recommendation；受托整体评价时还必须有 overall，含 assessment 与 recommendation。针对性复审改用 reassessment，含 subject、assessment、recommendation，不要求五维字段。
      CLI 只检查对应形态的必填字段存在且非空，不解读内容，不含 result、等级或 findings 列表。
  - identity: prompt-reviewer-output
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 的 Output 段改为「Write one JSON object matching the generated Review opinion schema below to the delivery path in your Review Context. Return that path to the main Agent with a brief summary: your overall judgment, findings worth attention, the targets they concern, and your recommendation.」，随后为 schema 占位，末句为「Invalid delegation or a changed HEAD is reported to the main Agent without writing an opinion.」
      删除 scope.subject 说明、PASS/FAIL 句、等级前缀、「Do not add fields … conversational preface」句，以及「Bind the opinion to the commit actually inspected and report any changes observed during assessment.」（受审提交由 CLI 绑定）。
  - identity: prompt-reviewer-role
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 的 Role 段。第一段改为「For every assignment, use the baseCommit-to-HEAD diff to identify the cumulative Change and committed HEAD contents as evidence. A full Review assesses the improvement targets assigned to you, or the whole Change when none are named. An early partial Review assesses the completed goals selected during Apply. A reassessment assesses the named corrections or optimization changes and their effect: whether the original issues are resolved, whether new problems or regressions appear, and whether earlier conclusions still hold. When assigned the overall assessment, read the other opinions named in your Review Context and independently judge how the targets work together: whether they solve the user's original problem, cross-target conflicts or omissions, end-to-end results, overall risk and important evidence gaps.」
      第二段改为「You are an independent Reviewer. Independently read the Change, Semantic Model and final committed implementation. Never rely on implementation conversation conclusions or the main Agent's assessment. Write only your opinion and your own working files, under the Exchange.」删除按质量维度审查句、与 Output 冲突的「Return an opinion bound to the HEAD commit …」、逐项禁止写入列表、checkpoints 及「Available tools do not grant permission to write」。
  - identity: prompt-reviewer-input
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 的输入与快照校验段改为三条：「Obtain your Review Context with `xirang workspace review-check "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` and work in the checkout it names. A failed check is a delegation error.」；「Locate the subject in your Review Context; a missing or ambiguous subject is also a delegation error. For a reassessment, re-read the diff from the commit the earlier opinion reviewed and judge committed HEAD, not your memory of earlier code.」；以及原有的 git diff 导航句。命令参数名为暂定，Apply 可按实现调整。
      删除启动目录校验、写入前重复校验、委派无效时的处理重复说明，以及各类委派的重复定义。
  - identity: opinion-import-head-check
    nature: normative
    decision: accepted
    content: |
      审查期间 HEAD 是否变化由 CLI 在导入评价时确定性检查：CLI 从 Review Context 取得受审提交与评价绑定，并核对受审检出的 HEAD 仍为该提交，否则拒绝导入。评价文件不含提交字段。Reviewer 无需在交付前重复校验，审查期间发现 HEAD 变化时按 Output 段末句报告主 Agent。
  - identity: prompt-reviewer-description
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md frontmatter 的 description 改为「Send the project root, Change name and assignmentId of the Review Context you created. Include any additional context the Reviewer needs.」三项是必要输入，主 Agent 按需补充 Reviewer 所需背景，适用于各类审查。补充背景不改变 Reviewer 独立判断的职责，不增加 CLI 字段。审查对象、改进目标、参考评价和仓库外证据均由 Review Context 提供，删除质量维度与用户裁决转述。
  - identity: prompt-reviewer-delivery-identification
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 中 Independent evidence review 第一段删去「, even if Propose or Apply did not list it」，其余不变。Reviewer 其余未讨论段落（审查流程、引用规则、证据类发现与缺陷说明、reach 不被项目角色规则重定义）保持不变。
  - identity: prompt-optimizer-role
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/optimizer.md Role 段修改：首段改为「You are Xirang's delegated Optimizer. The main Agent owns scope, further investment and independent Review scope. Edit only implementation and tests, commit each retained improvement separately on top of your Opt Context commit, following \`xirang config project --read git.commitGuide\`, and write your delivery and working files under the Exchange.」
      删除「Work in the assigned mode」及 inspection、implementation 两段，改为「Within the authorized scope, find, assess, select and carry out worthwhile improvements, then verify the resulting behavior.」，保留维度列举、「Select relevant dimensions from the actual work.」和「Preserve the target semantics and behavior.」，再加「When the assignment is inspection only, leave the implementation unchanged and return worthwhile opportunities with concrete evidence, expected benefits, costs, risks and verification approaches, or explain why further work is not warranted.」「Treat previous findings …」段不变。删除两句报告要求。
      「Structural signals alone do not justify an edit.」从 Role 段删除，该规则由 Evaluate and verify 段完整维护。
  - identity: prompt-optimizer-authority
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/optimizer.md 的 Authority and evidence 段对常规启动使用以下措辞；主 Agent 明示接续中断的原委派时，使用恢复方式复核而不按首次启动要求工作区与起点完全一致：「Obtain your Opt Context with \`xirang workspace opt-check "<change>" --project-root "<projectRoot>" --assignment <assignmentId>\` and work in the checkout it names. A failed check, or an ambiguous scope, is a delegation error: report it to the main Agent without changing the implementation. Read the Change Plan and relevant prior Opt deliveries. Read the target semantics through \`xirang expected\` as directed by the model context reference.」第二段保留 changed-files 起点及追踪调用与依赖的原文。
      删除在启动检出重复 opt-check、stdin 传入上下文、读取 Review 评价及 mode 缺失检查。未指定范围时默认覆盖整个 Change。Opt Context 含委派模式与可选的范围和约束；命令参数名暂定。
  - identity: opt-delivery-structure
    nature: normative
    decision: accepted
    content: |
      用户确认 OPT 交付文件结构。Optimizer 按独立改进分别提交保留的改动；交付文件不含起止提交，由 CLI 导入时从上下文取得起点、从当前 HEAD 取得结果并核对后代关系。实施委派的字段为 changes（保留改动、有证据的收益、影响的文件和行为，各项注明其提交）、verification（实际测试及结果）、可选 attempts（未完成或放弃的尝试及处理）、可选 unresolved（未解决问题）和 recommendation（是否值得继续优化、扩大测试或独立复审及理由）。只读检查委派为 opportunities 与 recommendation。CLI 只检查必填字段与提交关系等确定性条件，不解读内容。
  - identity: prompt-optimizer-handoff
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/optimizer.md 的 Recovery and handoff 段保留第一段的局部修复或撤销、保留无关可靠工作、不整体 reset/clean、归属或恢复不确定时停止回报的内容，删除已有缺陷与语义冲突两句。第二段改为「Write your delivery, matching the generated Opt delivery schema below, to the delivery path in your Opt Context. Return that path to the main Agent with a brief summary of the actual result.」随后为 Opt 交付 schema 占位。删除只读与实施两种汇报要求、区分被拒机会、主 Agent 提交与记录及空提交说明。
  - identity: prompt-optimizer-description
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/optimizer.md frontmatter 的 description 对常规委派使用以下三项输入；恢复中断的原委派时另说明是接手续做。常规委派措辞为「Assign with only: the project root, Change name and assignmentId of the Opt Context you created.」，Evaluate and verify 第二段段首由「In implementation mode,」改为「Before editing,」，其余不变。
  - identity: prompt-apply-guarantees
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/apply/implementation.md 第 11、12 行合并为一条，最终措辞以 prompt-apply-implementation 为准：「Consider the guarantees in the target Contracts and Acceptance Cases that the work affects, including those not named in a goal or correction. Identify the key-path guarantees: use those named in design.md; when not named, identify the guarantees that carry each improvement using common’s Key path definition. Establish evidence for them before hardening other cases.」删除在会话中建立、拆分、维护和恢复 Guarantee 清单的要求。
  - identity: prompt-apply-list-references
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/apply/implementation.md 第 20 行「update that case list with actual outcomes」改为「check the actual outcomes」。第 14 行中对清单的引用随「For a Review finding …」一句移出 implementation.md，同机制排查的最终措辞以 prompt-review-findings 为准。回到实际入口验证的要求不变。
  - identity: guarantee-list-dependency
    nature: informative
    decision: accepted
    content: |
      用户担心 Guarantee 清单大概率不完备，指导作用不明显，甚至可能把注意力引向过分的细节，要求直接重构依赖它的指导，而非逐处替换引用。Agent 补充的依据：清单只保存在会话中，恢复时不可靠；它只反映 Agent 当时的理解；上次 Change 中该规则存在时全量 Review 仍反复失败。
  - identity: apply-quality-guidance-restructure
    nature: normative
    decision: accepted
    content: |
      用户确认整体重构 Apply 的质量相关指导，按主 Agent 在各步骤的决策点组织，依赖 Contract 与 Acceptance Cases、已提交代码与证据、Quality 评价等持久依据，只写职责与判断依据。
      结构：apply-change.md 负责准备与恢复（并入 recovery.md）、基线，以及流程步骤中整体 Review 的进入条件和必须进行的要求；apply/implementation.md 负责实现与验证 Goal 和修正、关键路径取证，以及提前局部 Review 的进入条件；quality/review.md 只说明如何委派各类 Review，在实际委派时加载；quality/review-findings.md 负责评价处理、整轮调查、同机制排查、Contract 与代码不一致、修正任务选择、复发与收敛（并入 repeated-failure.md）、证据缺口、复审决定与人选；quality/optimization.md 负责 OPT（并入 optimization-failure.md）；apply/output.md 负责完成判断、apply.after、报告与交接；quality/cli.md 按新命令和 schema 重写；新增可定制的 quality/reassessment.md 与 quality/opt-reassessment.md，配置键暂定 reassessment、optReassessment。
      删除 seal.md、wording-clarification.md、correction-review.md、repeated-failure.md、partial-review.md、recovery.md、optimization-failure.md。正文按文件逐个讨论。
  - identity: guarantee-dimension-overreach
    nature: normative
    decision: accepted
    content: |
      用户确认问题在于 guidance/references/implementation/coding.md 的 Guarantee check 与其引用的 reach.md 四类情况对每项保证不分轻重地要求从入口、输入源、环境及主要用法、常规变化、常规故障、高后果等维度枚举并为每个纳入情况取得可信证据，造成组合爆炸并与关键路径、风险驱动的审查范围冲突。
      方向：Guarantee check 改为按关键路径和风险分配投入，与 Reviewer 已确认的口径一致；reach.md 由每项保证的覆盖清单改为判断什么是现实情况、后果多严重时查多深的依据，仍作为项目定制范围和严格程度的入口，严格项目可在自己的 reach 文件中要求逐项覆盖。开放式范围的界定与提问机制保持不变。
  - identity: prompt-coding-guarantee-check
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/implementation/coding.md 的 Guarantee check 第一段改为「Judge each Contract guarantee by its observable outcome from the user's starting point, including where the Contract requires different outcomes. Use the reach stated by the Contract and design decisions; for conditions they leave unstated, follow `xirang config project --read reach`. For each key-path guarantee, check from its real entry that representative uses get the intended outcome, and probe deeper where a realistic risk has a serious consequence or important existing behavior could regress, even if unlikely. Gather evidence for the other guarantees in proportion to their risk. When bounding an open-ended guarantee, retain the finite cases it expressly promises.」
      删除逐项枚举满足或破坏方式、现实情况判断与 WARNING 句、「A general outcome does not by itself establish every combination of preconditions.」（用户指出它同样把注意力引向组合），以及第三段末句「Every included case needs credible evidence …」。第二、三段其余不变。该规则由主 Agent、Reviewer、Optimizer 共用。
  - identity: prompt-reach-default
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/quality/reach.md 默认内容改为：「A case is within reach when the project's users or supported environments can realistically produce it without intending to break the program. The more serious the consequence of failure, the less common a realistic case can be and still deserve attention.」随后列出范围内的预期结果：empty, boundary and invalid input, and repeated or reordered operations, give a correct result or a clear error；common environment failures, such as a missing or unreadable file, a failed write, a network error or an interrupted run, leave a correct or recoverable state and a clear error；where a failure would lose or corrupt user data, expose secrets or break unrelated work, less common but realistic variations are handled as well。
      删除「Cover …」「Consider each supported entry point, input source and environment the guarantee relies on」及 Main use 类。每项保证查多深由 Guarantee check 决定，reach 只界定范围内情况及其预期结果，仍供 Explore、Apply、Review 使用。
  - identity: review-entry-and-placement
    nature: normative
    decision: accepted
    content: |
      用户指出委派相关内容放在 implementation.md 不合适、进入 Review 的描述冲突，要求彻底重构。implementation.md 只负责实现和验证 Goal 与修正，委派前自查归 review.md，复发处理归 review-findings.md（无论由 Review 还是自查发现）。各类 Review 的进入条件按 review-guidance-placement 放在各自决策点，review.md 只说明如何委派。
      提前局部 Review 为主 Agent 可选；整体 Review 必须进行，除非用户明确跳过；针对性复审在处理评价或 OPT 后按对应复审指导由主 Agent 决定。用户确认整体 Review 进入条件：「Request the full Review when every goal and Required Correction is complete or is pending only for evidence you cannot obtain yet; record those gaps in the Review Context.」完成沿用已实现且已取得可信证据的定义。Review Context 需能记录主 Agent 说明的已知证据缺口。
  - identity: review-guidance-exposure
    nature: normative
    decision: accepted
    content: |
      用户要求 Agent 在实现过程中就能知道可以使用提前局部 Review；review.md 何时暴露很重要，过早暴露整体 Review 与复审内容没有增益。用户指出 review.md 草稿整体仍是旧协议的写法（例如「Import each opinion as it returns; a delivered file is not recorded until imported.」），从 implementation.md 移入的内容也需要重新处理，不能照搬。
  - identity: review-guidance-placement
    nature: normative
    decision: accepted
    content: |
      用户确认各类 Review 的进入条件放在各自决策点：提前局部 Review 的条件放入 implementation.md，开始实现时即可知道；整体 Review 的进入条件及必须进行的要求放在 apply-change.md 的流程步骤；复审决定放在 review-findings.md 与 optimization.md。review.md 只说明如何委派，在主 Agent 实际委派时加载。
  - identity: prompt-review-delegation
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/quality/review.md 全文改为：
      # Delegating a Review
      Delegate a Review on a committed state whose required tests pass: those covering the work under review and what it could affect, or the full suite when you cannot bound that. Before delegating, check the work under review with the Guarantee check and fix what you find.
      Save evidence the Reviewer cannot obtain from the repository, such as real-environment runs or steps that needed the user, in this Change's Exchange. Create the Review Context with the CLI as described in .xirang/references/quality/cli.md, registering that evidence and any evidence gaps you know of, and delegate to xirang-reviewer with the fields its description lists.
      An early partial Review runs in a detached checkout of its commit (git worktree add --detach <path> <commit>) so implementation can continue; remove it once the opinion is imported. Other Reviews run in the implementation checkout, which stays at the reviewed commit until the opinion is imported.
      One Reviewer gives a full Review by default. When a large Change divides along relatively independent business boundaries, you may assign groups of goals to parallel Reviewers.
      Import each returned opinion with the CLI as it arrives. Handle each round’s findings together as described in .xirang/references/quality/review-findings.md.
      The parallel group Reviews form one round. After corrections and any necessary reassessments, create a separate Review Context for the overall assessment of the current commit, referencing the relevant opinions. Assign it to one of the group Reviewers by default, or another Reviewer if needed.
      原 implementation.md 第 24-26 行的处理：changed-files 定位删除（命令仍供 Optimizer）；逐项列出保证与证据改为用 Guarantee check 检查受审工作；各类型自查范围统一为受审工作；退役行为触发与「能指出实际入口加载或运行了什么才算已验证」删除；复发处理移入 review-findings.md。另删除未提交无关文件、跳过 Review 的汇报、按需阅读原文（移入 review-findings.md）、委派无效与 HEAD 变化的处理。
  - identity: prompt-apply-implementation
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/apply/implementation.md 的修改：关键路径条目末句改为「Establish evidence for them before hardening other cases.」（在已确认版本上删去 at the user's actual entry 与 and before change-level Review）。Goal 循环条目删除「Require credible evidence for corrections even without written Contract or Verify fields.」「Goal order in tasks.md alone is not a required order.」及其后全部 Review 相关句。修改前条目删除「For a Review finding …」一句，同机制排查移到 review-findings.md 另行讨论措辞。修改后条目把「Trace the other entry points, callers and workflows that rely on the same guarantee. Verify each distinct implementation path separately;」改为「Check the other callers identified before editing, to the depth the Guarantee check sets;」。任务维护改为「Keep tasks.md current throughout implementation.」
      末尾新增「You may request an early partial Review of committed goals that establish or affect a key-path guarantee and can be verified without the remaining goals, when the remaining work, especially work that reuses the same mechanism, would benefit from finding a problem early. Delegate it as described in .xirang/references/quality/review.md and keep implementing while it runs.」第 24-26 行按 prompt-review-delegation 移出。
  - identity: prompt-review-findings
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/quality/review-findings.md 全文改为「# Handling Review Opinions」，内容依次为：阅读摘要并按需阅读影响决定的发现原文；修正或再次委派前综合调查整轮，核对证据与原因，追溯到产生问题的机制并按 Guarantee check 的深度检查该机制影响到的其他入口、Goal 与已有行为，区分报告的问题、自行确认的问题与未决问题；提前局部 Review 的发现对照当前工作核对。
      按发现性质处理：实现缺陷与同机制问题一起修正；证据缺口在关键路径或重大风险上补齐，其他报告为未验证；代码与 Contract 不一致时查明哪方偏离用户意图并使两者一致，按 Common 的 Decisions 修代码或经 Propose 修订 Change；多种理解或开放式范围按 Decisions 处理，由 Propose 记入 Contract 或设计决策后再恢复受影响工作；实现质量改进交 Opt；证据不支持的发现保留原意见并说明理由。需用户决定的事项集中提出，合并同一决策的发现并说明是否涉及关键路径，不受影响的修正继续。需跨步骤或会话跟踪的修正记为 Required Correction，其余直接修正，修正按 implementation.md 进行后提交。
      同一保证在修正后再次失效时先查明原因（修正不完整、早先遗漏、修正引入回归、需求变化、范围不断产生新变体），整体修正或撤销引入回归的修正，原因会持续造成遗漏时重新考虑方案，用同一反例和一个未用于设计修正的相邻情况复核；范围开放或继续修正投入不成比例时，向用户给出修订目标、改变方案或继续投入三种选择并推荐。处理完整轮后按 xirang config project --read reassessment 决定是否复审；确认修正优先请原 Reviewer，问题反复、怀疑盲区或重大风险需要第二判断时可换新 Reviewer；复审对象为修正及其影响，修正使原评价大范围失效时扩大到整个 Goal 或 Change，按 review.md 委派。
      原 QUESTION 门禁中恢复时读取 Review 历史的内容移到 apply-change.md 恢复段；措辞澄清与 full-change PASS 删除；correction-review.md 与 repeated-failure.md 并入。common.md 中「Present a Review round's QUESTIONs together」待讨论 common.md 时同步修改。
  - identity: opt-design-concerns
    nature: normative
    decision: accepted
    content: |
      用户指出 Opt 不应被 Review 束缚，质疑在 Opt Context 中指定需参考的 Review 评价有何作用；首次 Opt 不应限制范围；在 Optimizer 一次委派自主完成并验证后，主 Agent 再核对其交付内容变得没那么必要，认为当前 Opt 设计有问题。用户还指出「when nothing is retained, the result commit is the base commit」是废话，「Verify the retained changes with the tests they need」在 Opt 时已完成，只读检查「when you want the opportunities」的描述不对。
  - identity: opt-redesign-proposal
    nature: normative
    decision: accepted
    content: |
      用户确认 OPT 重新设计：Optimizer 不读取 Review 评价，独立从代码、Change Plan 与目标语义出发；首次委派覆盖整个 Change，后续委派可缩小范围。Optimizer 在实施检出中按独立改进分别提交保留的改动，交付中写明起点与结果提交。主 Agent 不再逐项核对改动或代为提交，而是导入交付、阅读摘要，按实际结果决定是否继续，OPT 结束时按 OPT 后复审指导决定是否复审，发现问题时撤销或修复对应提交。OPT 仍在整体 Review 处理完后开始，以免修正与优化混杂，并非让 Optimizer 受 Review 内容约束。
  - identity: prompt-optimization
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/quality/optimization.md 全文改为：
      # Optimization
      Opt is optional. When you run it, start from an implementation whose full Review has been handled; when you decide not to, record that with a brief reason through the CLI.
      Create the Opt Context with the CLI as described in .xirang/references/quality/cli.md and delegate to xirang-optimizer with the fields its description lists. The Optimizer finds, selects, implements, verifies and commits improvements across the whole Change in one assignment. An inspection-only assignment reports opportunities without changing the implementation.
      Import each returned delivery with the CLI and read its summary. Decide from the actual result and the expected value whether to stop or continue with the same Optimizer or a fresh one; a later assignment can narrow the scope. When Opt ends, decide whether the retained changes need a reassessment by following xirang config project --read optReassessment, and delegate it as described in .xirang/references/quality/review.md.
      When a retained improvement causes a problem, start from the observed failure and revert or repair its commit, keeping the reliable work; when you cannot establish a reliable restoration, bring the evidence to the user. Handle a pre-existing defect the Optimizer reports as a Review finding, as described in .xirang/references/quality/review-findings.md.
      optimization-failure.md 并入；QUESTION 门禁、措辞澄清、两阶段委派、保留改动强制复审与中断恢复段（移到 apply-change.md）删除。
  - identity: apply-change-feedback
    nature: normative
    decision: accepted
    content: |
      用户对 apply-change.md 草稿的意见：Apply 不需要预先读取 proseLanguage（Propose 需要可以理解）；「make sure no earlier Reviewer or Optimizer is still working in it」无法确定，不做；Resume 写得简单，相信 Agent 运行时的能力。
  - identity: prompt-apply-change
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/skills/apply-change.md 的修改。Design questions 段首句改为「Settle design questions that arise during Apply under common's Decisions.」，其余不变。
      Flow Outline 改为：1. Preparation — follow Preparation below, including Resume. 2. Baseline — run \`xirang quality baseline "<name>" --json\`. If it lists uncommitted paths, ask the user whether to include them in the baseline or stop; rerun with \`--include-dirty\` only on the user's choice. 3. Implementation — before the first edit or correction, read .xirang/references/apply/implementation.md; when working from tasks.md, read .xirang/references/artifacts/tasks.md. 4. Review — request the full Review when every goal and Required Correction is complete or is pending only for evidence you cannot obtain yet; record those gaps in the Review Context. Every Change receives at least one full Review unless the user explicitly asks to skip it. Read .xirang/references/quality/review.md to delegate Reviews and .xirang/references/quality/review-findings.md to handle their opinions. 5. Optimization — read .xirang/references/quality/optimization.md. 6. Completion — read .xirang/references/apply/output.md.
      Preparation 第 2 条改为「Run \`xirang status --change "<name>" --json\`.」（Apply 不预先读取 proseLanguage，写 Change 产物时由 configuration/use.md 按需读取）；第 4 条改为「Stop when the status is \`blocked\` or required artifacts are missing, and return the specific gaps in formation artifacts or the goal list to Propose. Read the Plan files among the Change artifact paths returned by status.」第 1、3、5 条不变。
      Resume 改为「When resuming, run the baseline check in the active checkout, establish where the work stands from tasks.md, Git, the Quality status and this Change's Exchange, and continue at the first Flow Outline step that remains.」（并入 recovery.md）。Review and Opt subagents 段删除末句「Delegate with only the fields its description lists.」。frontmatter references 删除七个已撤销文件，加入 quality/reassessment.md 与 quality/opt-reassessment.md。删除 [Mode: Delegate Review] 标签与 Seal 步骤。
  - identity: prompt-apply-output
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/apply/output.md 全文改为：
      # Completion and Output
      The implementation is complete when every goal and Required Correction is complete or skipped by the user, a full Review has been obtained unless the user asked to skip it, and every requested Review has returned with its findings resolved. Then read and follow \`xirang hooks --read apply.after\` before summarizing.
      Summarize for the user what they have not yet seen: the progress of goals and Required Corrections, the Reviews actually performed or skipped and how their findings were resolved, the Opt result or why Opt did not run, remaining issues and evidence gaps, and the basis of your final verification.
      Continue Archive from the same Apply workspace and branch. When the user has already asked for Archive, enter it; otherwise offer the \`xirang-archive-change\` skill for the actual Change name in your final sentence.
      删除 Seal 状态与交接门禁、复审义务区分、外部证据引用、逐项列出未实施机会、改动最小与 Node 路径等杂项规则。
  - identity: prompt-reassessment-defaults
    nature: normative
    decision: accepted
    content: |
      用户确认新增两份可定制复审指导的默认内容。guidance/references/quality/reassessment.md：「# Reassessment after Corrections」「Judge a round's corrections together by their actual effect, risk and your verification evidence. Request an independent reassessment when they affect a key path, carry a serious risk or leave real uncertainty about their effect. When their effect is clear, the risk is low and your verification establishes the result, rely on that verification.」
      guidance/references/quality/opt-reassessment.md：「# Reassessment after Opt」「Judge the retained Opt changes together by their actual effect, risk and verification evidence. Request an independent reassessment when they affect a key path, change a mechanism that several entries or stored data rely on, carry a serious risk or leave real uncertainty about whether behavior is preserved. When their effect is clear, the risk is low and the verification establishes that behavior is preserved, rely on it.」
      src/core/config-fields.ts 新增 reassessment 与 optReassessment 字段，描述仿照 reach：复制对应默认文件后修改，可设定何时需要独立复审，包括要求所有修正或 Opt 改动都复审。
  - identity: cli-context-binding-feedback
    nature: normative
    decision: accepted
    content: |
      用户指出导入评价时核对「评价中的提交与上下文一致」没有必要：CLI 既然能得知上下文，就应直接处理，由 CLI 从委派上下文取得受审提交并绑定评价。用户还认为 cli.md 中「A Quality record from an earlier version is reported as incompatible: leave it unchanged and ask the user how to handle it.」已无必要。
  - identity: quality-cli-commands
    nature: normative
    decision: accepted
    content: |
      用户确认 Quality CLI 命令设计（参数名暂定，Apply 可按实现调整）：quality baseline 不变。在受审检出运行 workspace review-check <change> --project-root <root> --assign - 创建 Review 委派，stdin 传入类型（full、early-partial、reassessment）、Goal 或复审对象、是否负责整体评价、要参考的评价、仓库外证据和已知证据缺口；CLI 分配 assignmentId 并写入 context.json，核对检出与提交、任务格式、证据文件存在且提交可解析。workspace review-check … --assignment <id> 读取委派并核对实际检出与上下文一致。quality review <change> --assignment <id> 导入评价：按上下文类型检查必填字段，从上下文取得受审提交与评价绑定，核对受审检出 HEAD 仍为该提交，重复导入相同内容不追加、内容不同报冲突。
      workspace opt-check <change> --project-root <root> --assign - 创建 OPT 委派，stdin 传入是否只读及可选范围和约束；--assignment <id> 读取。quality opt <change> --assignment <id> 导入交付：检查必填字段，起点取自上下文，结果取自当前 HEAD，核对结果是起点的后代。quality opt <change> --not-performed --reason <text> 记录未执行。quality status <change> [--history] 给出基线、各委派的类型、提交和状态（已创建、已交付、已导入，由 CLI 读取 Exchange 确定）及 OPT 交付或未执行原因。workspace changed-files 不变。删除 quality seal 与措辞澄清记录。xirang status 的 state 只保留 blocked 与 ready。
      凡 CLI 能从委派上下文或 Git 直接取得的信息，不再要求 Agent 填写后再由 CLI 核对。
  - identity: prompt-quality-cli
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/quality/cli.md 手写部分改为：「# Quality CLI」「\`.quality.json\` keeps this Change's baseline, the imported Reviewer opinions and Opt deliveries, and the reason when Opt did not run. Each Review or Opt assignment has its own directory under \`.xirang/exchange/<change>/<assignmentId>/\` holding its context and delivery.」随后为命令列表及 Review、Opt 委派输入 schema 的生成占位。删除失败处理段及旧版 Quality 不兼容说明，删除措辞澄清、reviewedCommit 选择、Opt 起点承接与 Seal 相关规则。
  - identity: hook-points-adjustment
    nature: normative
    decision: accepted
    content: |
      用户确认 Hook 登记点调整：apply.self-review.before 改放在 review.md 标题之后、紧挨委派前自查；opt.before 锚点改为 # Optimization，说明改为 Entering Opt；apply.after 改为放在 output.md 中完成判断之后、汇报之前由 Agent 主动读取的登记点，说明改为 Implementation complete, before the completion summary，output.md 已确认的句子与生成器插入的指令只保留一处，具体措辞由 Apply 处理；xirang quality seal 不再输出 apply.after。
      用户选择 A：直接删除 seal.before，不做兼容，配置了它的项目由配置检查报告未知登记点后自行迁移。.xirang/hooks.md 的流程说明去掉 seal.before，改为 Closure: apply.after when implementation is complete。
  - identity: prompt-archive-change
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/skills/archive-change.md 的修改。第 1 步改为「Default to delivery. Select abandon only on explicit user instruction and dispatch it to step 2 before any delivery checks.」其余不变。
      第 3 步改为「Check delivery state」：「Read the commit guide with \`xirang config project --read git.commitGuide\` if you do not have it yet. Check the artifacts and imported Reviews with \`xirang status --change "<name>" --no-records --json\`, and the goals and Required Corrections in tasks.md, if you do not already know them. Before running archive, show the user any incomplete artifacts, pending items with the reasons you know, skipped items with their reasons, and a full Review that was neither obtained nor skipped at the user's request. Ask whether to deliver in that state unless only skipped items are reported, and pass \`--yes\` to the archive command only after the user approves.」（用户要求前两句均按需执行）
      第 4 步第一段改为「Run \`xirang archive "<change-name>" --json\`. Bound Records move with the Change unchanged.」后两段不变。第 5 步「After default or quick delivery」改为「After delivery」。第 6 步改为包含 change、schema、archive location、Review status、Semantic Model sync result 及 CLI 报告的 Exchange 提醒，删除 Review、Opt、Seal 证据与放弃优化尝试的汇报句，保留不报告 CLI 创建提交、合并或删除分支的句子。输出模板的 Quality Gate 行改为「Review: <full Review obtained / skipped at the user's request / not obtained>」。
      references/archive/abandon.md 删除「or a Seal」，「Report the actual result and stop」改为「Report the actual result, including any Exchange notices, and stop」。
      Agent 推导的默认做法（已说明依据、用户未反对）：既未取得整体 Review、用户也未要求跳过时，归档前告知用户并请其确认。
  - identity: prompt-propose-risk-check
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/propose/drafting.md 的 Draft review risk check 改为：「Before asking for feedback, tell the user in the draft review what could go wrong for them if a guarantee fails across mechanisms, naming the guarantee and the consequence. For a group draft, include interactions with other known groups. Raise newly discovered or materially changed risks before further feedback or readiness.」与「Record the real risks and their mitigations in \`design.md\` Risks, including those where a guarantee crosses several mechanisms. When a guarantee spans several steps, state in the Contract which interrupted or partial states are allowed and their outcomes, and which states must be rejected. Keep independently verifiable work as goals of this Change rather than recommending a split into separate Changes.」
      删除逐项列出 Guarantee 及其跨越机制的要求，以及「a link to Risks is not a warning」「Using several mechanisms is not itself a risk」两句。artifacts/design.md 中 Decisions 写明关键路径保证及验证方式的要求不变。
  - identity: skipped-goal-consistency
    nature: normative
    decision: accepted
    content: |
      用户选择 A。跳过的 Goal 或修正会使目标语义得不到实现时，经 Propose 修订 Change，使目标语义与实际实现一致；不涉及目标语义的跳过（如某项验证或工具步骤）只记录原因。guidance/references/artifacts/tasks.md 中「Skipping is not passing and does not waive a Contract or Review.」改为「When skipping would leave target semantics unimplemented, revise the Change through Propose so that its target semantics match what is implemented.」跳过仍只能由用户明确决定。
  - identity: snack-review-route
    nature: normative
    decision: accepted
    content: |
      用户说明 Snack 之后用户更倾向直接跳过 Review：Snack 结束时询问用户是否跳过独立 Review 直接归档；用户需要 Review 时，也应有对应的支持。原 Snack 结束提示中的 quick archive 选项随 --quick 删除。
  - identity: snack-review-support
    nature: normative
    decision: accepted
    content: |
      用户确认 Snack Change 的 Review 支持：Snack 在 Change 元数据 .xirang.yaml 中标记为 implementation-first，CLI 据此识别，创建 Review 委派时不再需要 --implementation-first 参数；xirang status 对此类 Change 不要求 tasks.md；Apply 对此类 Change 经基线后进入 Review。quality baseline 新增可指定实现开始前提交的方式（例如 --base <commit>），CLI 只核对该提交存在且是当前 HEAD 的祖先；实现尚未提交时沿用 --include-dirty。
      guidance/references/snack/reconcile.md 的 Output Hints 改为三项：「Archive without Review: ask the user whether to skip the independent Review and archive directly with the xirang-archive-change skill.」「Review first: when the implementation is already committed, record the baseline at the commit before it with \`xirang quality baseline "<change-name>" --base <commit>\`, then obtain a full Review through the xirang-apply-change skill.」「Continue development: review change → modify code → invoke the xirang-snack skill again through your Agent tool → continue iterating」。用户在 Snack 结束时选择跳过即属用户要求跳过 Review。
  - identity: prompt-small-followups
    nature: normative
    decision: accepted
    content: |
      用户确认：guidance/skills/common.md 的 Decisions 第 1 条删除「Present a Review round’s QUESTIONs together.」；guidance/references/implementation/coding.md Guarantee check 第三段删去两处「for the user」，「until the user rules」改为「until it is settled」，范围疑问由各角色按职责处理（子代理交主 Agent，主 Agent 按 Decisions 判断）。
      用户要求 Snack Change 进入 Review 的专门说明写在 Snack 的指导中，apply-change.md 不为此增加内容。Apply 对无 tasks.md 的 implementation-first Change 自然经基线进入 Review，status 不报 blocked 由 CLI 负责。
  - identity: quality-uncommitted-head-check
    nature: normative
    decision: accepted
    content: |
      Agent 推导、已向用户说明且未被反对：导入评价时的 HEAD 检查不受本 Change 的 .quality.json 未提交修改影响，Quality 记录随下一次实现提交一起提交，以便并行分组 Review 的各组评价都能导入。依据为现行做法。
  - identity: agents-md-sync
    nature: normative
    decision: accepted
    content: |
      Agent 推导、已向用户说明且未被反对：本次 Change 同步更新项目根目录 AGENTS.md（息壤项目定义）中涉及 Seal、quick 等已取消概念的内容。依据为 d902614e2 与 hook-extensions-and-git-adapter 两次 Change 均把 AGENTS.md 同步列入任务。
  - identity: prompt-propose-existing-semantics
    nature: normative
    decision: accepted
    content: |
      用户确认在 guidance/skills/propose.md 的 Documentation and gap handling 中，于 Evidence and judgment 之后新增：「Existing semantics: Compare the affected Semantic Model content and current implementation with the user's current intent; both are evidence, not intent. When an existing rule, constraint or design decision may hinder the target, even without a literal conflict, investigate why it was introduced, whether that reason still holds and how keeping or changing it affects the target. Revise what confirmed intent determines and disclose it; bring a choice between keeping an earlier commitment and adopting the current direction to the user under common's Decisions.」以落实 propose-stale-semantics 与 propose-review-existing-constraints。该措辞此前在提示词阶段被遗漏，于 Propose 阶段补上。
  - identity: propose-quality-storage-and-status
    nature: normative
    decision: accepted
    content: |
      Propose 在 A 组依据当前 v6、CLI 只存事实及保留单一制品定义推导，已向用户说明，未被反对：新版 Quality 用 schemaVersion 7；按 Change 互斥和原子替换。重复导入比较解析后的 JSON 内容，忽略排版和对象键顺序，保留数组顺序及评价原文。list 的 qualityStatus 只表示记录可用性，缺失为 MISSING、存在且有效为 PRESENT，不支持的版本或损坏明确诊断。status 有待办时仍报告已导入的事实。Snack 在 .xirang.yaml 使用 formation: implementation-first，只有此标记允许省略 tasks.md，不改变制品图和 schema 来源。
  - identity: propose-group-overall-assignment
    nature: normative
    decision: accepted
    content: |
      Propose 依据分组后再独立综合、保留原始交付及重复导入保护推导，已向用户说明，未被反对：分组时先分别交付各组 targets，按 overall-change-assessment 处理分组发现并判断重评需要后，另建独立编号的整体汇总委派，引用各组意见，单独交付 overall。无需重新分组评价的例子：委派 1 给 Reviewer A 审 G1、G2，委派 2 给 Reviewer B 审 G3、G4，两组审查的是修正前的提交 C1。主 Agent 先修正、验证并提交 C2，判断无需重做分组评价时，委派 3 可续用 A，引用 1、2，按需说明 C1 到 C2 的修正，对 C2 进行整体评价。1、2 的原始评价仍对应 C1。单人一次整体 Review 仍同时交付 targets 和 overall。
  - identity: propose-reviewer-scope-and-integration
    nature: normative
    decision: accepted
    content: |
      Propose 在 B 组依据 Snack 无任务、按改进目标委派和角色职责推导，已向用户说明且未被反对：Reviewer 仅在任务文件存在时读取，按实际受托工作说明覆盖。Reviewer 和 Optimizer 各自读取角色 Hook。新委派输入遵循 assignment-number-scope；用户已确认 Reviewer 可按需获得补充背景。续做中断的 OPT 依 opt-assignment-resume 明示恢复。分组审查即使组内分别验证成功，若 G2 的输出不能被 G3 读取，负责整体评价的 Reviewer 仍应独立发现并指出端到端失败及影响。
  - identity: propose-reviewer-behavior-scope
    nature: normative
    decision: accepted
    content: |
      B 组审阅确定：规格外行为、应退役而仍生效的旧职责、超出授权的数据处置由 Reviewer 核查，不能因取消 Cleanliness 维度而漏掉。某实现文件未在任务中预列本身不说明行为越界。只涉及实现质量的机会交 OPT 评估。
  - identity: snack-corrections-only
    nature: normative
    decision: accepted
    content: |
      用户选择 A：Snack 形成 Change 时仍不生成 tasks.md。Review 后若确实需要持续跟踪、跨步骤或跨会话的修正，Apply 可按需创建只有 ## Required Corrections 的 tasks.md，不补写 Goals；简单修正直接处理。只有明确标记为 formation: implementation-first 的 Change 允许这种格式，不触发目标覆盖缺失警告。已有修正沿用任务进度查询、恢复、跳过和归档提醒；Reviewer 仍从 Change 识别改进目标。
      例如只有 ## Required Corrections，含待办 R1「修正导出逻辑并验证其他共用入口」、R2「处理配置迁移中的数据丢失问题」，在标记的 Snack 中合法，普通 Change 中不合法。
  - identity: skipped-task-historical-references
    nature: normative
    decision: accepted
    content: |
      用户选择 A：已跳过的任务保留原 Contract 引用、Verify 和 Skip 原因。引用作为历史信息，CLI 仍检查其格式，但不要求所指 Section 在 Formal 或 Expected 中仍然存在，也不将已跳过任务的引用计入当前目标覆盖。Goal 仍须至少一条引用和一条 Verify；修正的 Contract 和 Verify 仍分别可选。待办和已完成任务的引用校验要求不变。
      例如本次 Change 原拟新增「配置导出」Section，G2 负责实现。用户取消该能力后，Apply 保留 G2 并标记 [-]、记录原因，Propose 撤掉该新增 Section。即使正式模型和目标模型均不再有它，保留原引用和 Verify 的 G2 仍合法。
  - identity: propose-task-history-and-scope
    nature: normative
    decision: accepted
    content: |
      Propose 在 C 组依据两组进度口径与历史引用规则推导，已向用户说明且未被反对：只有修正的 Snack 在 list 中显示没有普通目标，list --json 沿用 no-goals，status 仍单独展示实际修正进度。普通修订和完整收尾的计划一致性检查分开核对历史处置和当前目标，不因跳过项的原引用或 Verify 要求恢复已经撤掉的承诺。标记的 Snack 只有修正时不补写 Goals；目标模型微调写回遵循同样的任务布局和历史引用规则。
  - identity: propose-early-opinion-during-full
    nature: normative
    decision: accepted
    content: |
      Propose 在 C 组依据受审提交核验和提前审查检出独立推导，已向用户说明且未被反对：实施检出的 C2 正在接受整体 Review 时，独立检出 C1 的提前审查意见返回，可先导入并核实影响，保持 C2 受审状态直到整体意见导入，再落实仍需要的修正。早审晚到不能丢失，早审意见不能替代集成判断。
  - identity: opt-assignment-resume
    nature: normative
    decision: accepted
    content: |
      用户选择 A：OPT 中断后默认核对现场继续原委派，即使更换 Optimizer 也保留原编号、授权范围和优化起点。首次启动仍严格核对检出、起点和洁净状态；接手续做时，主 Agent 先判断需要恢复 OPT，在原始项目根、Change 名和委派编号之外，主动向原 Optimizer 或接手者说明恢复原委派以及如何根据已有工作继续。用户原话「opt 需要这个信息，不过是 Agent 先知道需要恢复 opt 的，那么应该是 Agent 主动告知 opt 怎么做。」CLI 在恢复方式下核对实际工作区、分支、起点与当前提交的祖先关系并提供当前状态。Optimizer 根据 Git 和实际代码核实已提交及未提交工作，决定保留、继续、修正或撤销；归属或可靠恢复不明时停下受影响的工作并交回主 Agent。不新增进度台账。
      例如委派 7 从 C0 开始，改进 A 已提交为 C1，改进 B 只做到一半就中断。接手者可在原委派下检查 A、B，不丢弃 A、不将 B 视为完成，也不因换人从 C1 重设起点。未明示恢复的普通启动在相同现场仍应失败。
  - identity: propose-opt-resume-check
    nature: normative
    decision: accepted
    content: |
      Propose 在 D 组依据原委派接续和只读权限推导，已向用户说明且未被反对：受托者在主 Agent 明示恢复时用 workspace opt-check --assignment <id> --resume 只读核对尚未交付的原委派，不建恢复台账。改进委派可有未提交工作，当前 HEAD 可以为起点或其后代；只读委派仍保持原提交和通常洁净要求。文件已交付时核实原件并导入，已导入时沿用正式历史，不以恢复入口重做。
  - identity: propose-opt-commits-and-context
    nature: normative
    decision: accepted
    content: |
      Propose 在 D 组依据分项提交、起止提交由 CLI 绑定和独立取证推导，已向用户说明且未被反对：保留的各项改进以各自不同的 commit 关联，均为原优化起点的严格后代，且为结果提交或其祖先。CLI 核对提交关系，不判断优化收益或改动归属。Optimizer 取得既有优化交付时只投影优化相关资料，不载入 Review 评价。
  - identity: snack-contract-organization
    nature: normative
    decision: accepted
    content: |
      用户选择 A：在本次 Change 内局部重组 implementation-first-path、snack 和 snack-role 的 Contract，按形成机制、证据与制品处理、验证与收束交接组织。路径讲如何从既有实现形成 Change 并移交，活动讲证据、制品与结果，角色讲职责和写入权限。保留既有有效承诺、各 Element 的 identity、Kind 和层级关系，不改成业务规格的 4+N 格式。
  - identity: propose-snack-baseline-checkout
    nature: normative
    decision: accepted
    content: |
      Propose 在 E 组依据基线绑定实际检出和分支、且必须覆盖转移来的实现推导，已向用户说明且未被反对：Snack 确定已有实现开始前的提交并交接给 Apply。在选定实际实施检出后、任何转移提交之前，以该提交作为 --base 记录基线；不能在切换分支或 worktree 前把基线绑定到源检出。Snack 专门说明仍由 Snack 的指导提供，Apply 沿用共用的基线步骤。
  - identity: propose-snack-existing-change-and-transfer
    nature: normative
    decision: accepted
    content: |
      Propose 在 E 组依据形成路径取决于实际来源、工作树转移和送审检出约束推导，已向用户说明且未被反对：Snack 仅调和一个原由 Propose 形成的 Change 时保留其意图先行的形成方式和任务要求。转移提交后写入的 .git-isolation.json 也须在送审前提交。实现前为 A，B、C 已包含实现，D 是转移提交，E 包含隔离记录时，审查覆盖 A 到 E 的累计结果。
  - identity: propose-archive-unreadable-quality
    nature: normative
    decision: accepted
    content: |
      Propose 在 E 组依据归档不依赖 Quality、用户知情决定和旧版原件保护推导，已向用户说明且未被反对：无法读取旧质量记录时，Agent 说明诊断和无法核实的审查情况，不将未知当作已审查。用户明确批准原样封存且其他交付条件满足时，CLI 不因记录格式阻止归档，原件随 Change 保留，不迁移或改写。
  - identity: guidance-and-role-contract-organization
    nature: normative
    decision: accepted
    content: 用户选择 A：F 组局部重组 agents、agent、propose、propose-role，分别按协作分工、授权与编排、形成结果和阶段边界、写入与交接职责组织，不改这四个 Element 的 Kind。tool-invocation-references 承载实际的工具调用引用渲染能力，改用 capability-specification 和 4+N Contract，保留已登记引用按工具呈现、未知阶段标记原样保留等有效承诺。五者 identity、层级关系和仍适用的承诺保持不变，不扩大到无关 Element。
  - identity: propose-invocation-authorization
    nature: normative
    decision: accepted
    content: Propose 依据 apply-change-revision 已确认的阶段授权推导并告知用户，未被反对：工具引用的呈现不改变阶段权限。同一 Change 已获 Propose 授权，遇到需要探索的设计问题时可返回 Explore，再继续 Propose，不因切换另行请批。设计修改仍须用户批准。只授权 Explore 时不能据此进入 Propose。
  - identity: propose-guidance-delivery
    nature: normative
    decision: accepted
    content: Propose 在 F 组依据配置检查会核实默认引用以及受管清单推导，已向用户说明且未被反对：无工具工作区也交付两份默认复审指导，setup --tools none 共交付 19 份公共参考，不安装阶段 skill；完整工作面交付 40 份分组参考。更新按七个明确退役的相对名与受管依据清理，不覆盖用户文件或定制选择。reassessment、optReassessment 作为项目配置根键，扩展同名时沿用既有冲突诊断，不自动改写配置。
  - identity: propose-guidance-ownership
    nature: normative
    decision: accepted
    content: Propose 在 F 组依据现行提交说明配置与已确认的委派指导推导，已向用户说明且未被反对：git.commitGuide 未设置或不可用时按未配置处理，不可用则告警，不回退内置提交模板。Apply 在选择实现前按条件读退役指导，Reviewer 在审查中独立按条件读取；每次委派前自查使用共享 Guarantee check，不另加退役专项读取步骤。
  - identity: common-reuse-after-change
    nature: normative
    decision: accepted
    content: |
      用户确认在 guidance/skills/common.md 的 Continuing and stopping 中，紧接「Carry authorized work to the end of its scope, including after completing a user-requested adjustment within it.」加入「When work resumes or circumstances change, use the overall objective and current evidence to decide what work to reuse, revise, or redo. When asking another Agent to resume an assignment, explain where the work stands and how to proceed.」
      主 Agent 在恢复工作或情况变化时，按整体目标和当前证据判断哪些工作复用、修订或重做。共用判断在 common 维护，各阶段保留适用的触发和具体要求。主 Agent 请另一位 Agent 接续委派时主动说明进度和接下来的做法。OPT 接续的分工见 opt-assignment-resume。
structure:
  elements:
    - identity: agent-exchange
      kind: capability-specification
      parent: collaboration-structure
    - identity: reviewer-cleanliness
      removed: true
    - identity: archive-quality-gate
      removed: true
    - identity: agents
      kind: element
      parent: participants
    - identity: agent
      kind: element
      parent: agents
    - identity: propose
      kind: element
      parent: intent-first-path
    - identity: propose-role
      kind: element
      parent: agent
    - identity: tool-invocation-references
      kind: capability-specification
      parent: agent-tool-integration
  relationships:
    - source: workspace-init
      kind: produces
      target: agent-exchange
    - source: workspace-commands
      kind: consumes
      target: agent-exchange
    - source: quality-cli-gate
      kind: consumes
      target: agent-exchange
    - source: review
      kind: consumes
      target: agent-exchange
    - source: optimization
      kind: consumes
      target: agent-exchange
    - source: change-closure
      kind: consumes
      target: agent-exchange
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
          主 Agent SHALL 在必需 Review 前确认受托实现已提交、适用测试已运行通过，委派 Reviewer 审查 checkout 的当前 HEAD；可以按非冲突质量维度并行委派，每次先在实际检出通过 review-check，逐条核实返回与原委派对应并分别记录。主 Agent 综合 Git、意见范围与当前证据判断缺口，不能以写入顺序或祖先关系认定解决。Opt 前核实完整审查通过，Seal 前收齐全部仍有效的委派并记录所有有效意见、完成必要修正和复审。主 Agent SHALL 确定 Opt 委托范围、处理越界和契约问题，依据实际代码、证据、收益、成本与风险判断继续投入；优化以前置完整审查或获授权的纯措辞澄清为依据，委派持 opt-check 的上下文。主 Agent SHALL 根据累计优化改动、行为保持与测试覆盖决定最终所需测试；保留改动必须独立 Review，按影响选择 full-change 或 incremental，全量测试不自动要求。已确认的当前 Change 原有正确性缺陷 SHALL 修复并对缺陷修复及影响执行 `incremental` Review。full-change Review 失败时，主 Agent SHALL 修正并提交，续用给出失败意见的 Reviewer（每个失败维度各一）对修正做 incremental Review，通过后委派新的 Reviewer 做 full-change Review。必需的验证全部通过、证据适用、交付完整且无未解决的正确性或恢复问题后才可保存最终成功状态并完成；旧 Review 不证明后续改动，后续代码变化重新判断受影响验证。

          主 Agent SHALL 在收尾告知放弃优化的事项、原因及处理结果；中断更换写入者前确认旧 Opt 停止，无法确认归属或恢复可靠时不继续完成。Reviewer 输入或 HEAD 变化导致无法形成意见时修正委派、重新审查，不把该错误当作实现 FAIL。

          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。
        acceptanceCases: []
      - name: 按用户意图修改项目配置
        body: |-
          Agent SHALL 将用户明确提出的长期配置要求或上下文明确的配置修改写入当前项目对应配置项，不重复请求同一内容的保存授权；仅本次要求不得升级为长期设置，范围不明时先澄清。模型自行提出或推断的习惯未经用户确认不得持久化。

          修改前 SHALL 按 common 入口读取项目根 reference `.xirang/references/configuration/edit.md`，先查字段定义与说明，优先更新已有项，不另存同义个人偏好。没有对应能力时说明限制，不造无效键。修改 SHALL 定位生效文件并保留无关用户值、注释及排版，不把格式错误当作修改意图的授权；配置修改须符合当前角色授权，Reviewer 保持只读。

          修改后 SHALL 重新读取适用有效配置并核对，完成必要配置校验，简短报告字段、前后值、影响操作与生效时机；不必展示整份 check。用户可直接编辑，也可委托 Agent 处理缺失文件或按需取得当前项目配置模板并修复损坏的原文件，并在修复后运行 `xirang config check`。CLI 不承担恢复；不为修复另设命令、文档或工作流程。context 读取出错不得被冒充为成功，也不得成为无法获取诊断/编辑指导的循环门禁。无文件监听或自动 session 刷新。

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
      - name: 按授权修复表达
        body: Agent SHALL 在当前阶段与写入权限内，依据诊断按需读取原文及上下文，自主判断是否取得现行模板，选择修复方法，保留原意并重新校验。经 stdin 提交时由调用者保留输入。无法可靠还原的用户意图、决定或历史依据不得猜测或以模板默认值替代；保留原件，指出具体缺口，请用户补充或裁定后再继续。可确定的格式问题不逐项请用户指定改法。受管对象只能通过对应受控入口，错误提示不扩大授权。
        acceptanceCases: []
  element:agent-tool-integration:
    declaration:
      identity: agent-tool-integration
      kind: element
      parent: project-tooling-configuration
      title: Agent 工具集成选择与维护
      definition: Agent 工具集成选择与维护是 CLI 中为所选 Agent 工具选择、安装、刷新与同步生成制品的元数据能力。它维护各工具的 skillsDir/agentsDir/agentFormat 路径元数据与 workflow 引用的显式工具表面调用语法，使生成与更新行为在支持平台上保持一致。
    sections:
      - name: 声明工具路径元数据
        body: |-
          Agent 工具集成 SHALL 为每个受支持工具声明 skills 生成路径、subagent artifact 路径与格式等元数据。

          - **查询工具元数据**

            - 系统按 tool ID 查找工具条目
            - 支持 skills 的工具暴露 `skillsDir`，支持 tool-native subagent artifact 的工具暴露 `agentsDir` 与 `agentFormat`

          - **不支持的工具**

            - 工具未声明所需元数据
            - 对应生成行为明确失败或跳过，不使用回退猜测
        acceptanceCases: []
      - name: 使用显式工具表面调用语法
        body: |-
          工作流调用提示 SHALL 只介绍全新安装后实际提供的 skill 入口。按 `workflowId` 识别已登记的阶段，从同一条目显式读取 `skillDirName`；不从阶段名拼接或猜测 skill 名称。

          Codex 使用 `$<skillDirName>`、Claude Code 使用 `/<skillDirName>`、Pi 使用 `/skill:<skillDirName>`。这些是工具调用 skill 的原生写法，不代表 Xirang 安装独立命令文件。没有已确认原生快捷语法时（包括 OpenCode），提示使用具名 skill，不依赖旧安装留下的 command 文件。

          通用工作流文档 SHALL 使用实际 skill 名称或自然语言请求；工具安装说明列出交付路径，不将旧命令目录列作安装目标。
        acceptanceCases: []
      - name: 跨平台路径处理
        body: |-
          Agent 工具集成生成的路径 SHALL 使用 Node.js path APIs 构造，不硬编码路径分隔符。

          - **Windows 路径**

            - 在 Windows 上构造 skills 或 agents 路径
            - 使用 `path.join()` 且结果与 Unix 平台逻辑一致
        acceptanceCases: []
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

          受管新增、覆盖、替换和删除 SHALL 按显式登记名称及受管依据定位，保留用户文件，不按前缀、glob 或名称模式猜所有权。工具能力、安装路径和格式由显式元数据提供；跨平台通过路径 API 定位逻辑等价的文件。

          工具特有改写 SHALL 在共享管线按制品类型、适用条件、阶段和优先级确定性执行。支持 skills 的工具直接生成 skills，skill 变换不调用 command adapter；生成入口不独立实现隐式改写。

          #### 内容分工与一致性

          common SHALL 由公共基础与主 Agent 部分组成：公共基础提供 Philosophy、统一语义依据、identity 基本约束、关键路径定义、加载复用、大输出处理、配置使用核心、context 查询及外部系统按需入口；主 Agent 部分提供阶段选择、用户权限与回合推进（决策分级、授权原则、阶段计划确认、推进与停止）、写制品前的配置规则入口及配置修改入口。主 Agent 读取完整 common；Reviewer、Optimizer 制品在生成时内联公共基础，不加载 common。用户可从 common 选择阶段，也可直接进入阶段并补齐 common；保留已选阶段，不循环加载。阶段 skills 承担各自入口和推进，内部角色制品承担完整角色定义，references 承担完整专项指导。

          内置 references SHALL 唯一交付于项目根 `.xirang/references/<组>/<名>.md`，各工具目录不复制内容。配置 Agent 工具的工作面使 Apply 与适用的 Reviewer 制品按工作条件指向同一项目根的诊断和代码退役 reference；设计、实现或验证依赖外部系统的行为时，各阶段与内联公共基础的 Reviewer、Optimizer 经公共基础的按需入口取得同一项目根的外部系统 reference。受管交付不表示在阶段或角色入口预读。语义写作、默认分解方法、方法编写、证据与测试质量、编码共享规则、开放式保证边界判据、外部系统、制品写作配置规则、配置修改、实验路由、Design Record 和 Quality 指导各有唯一来源。动态数据分别通过 config project、status --change、quality status 查询；静态复用不取消模型、Record、配置、Git 或 Quality 的适用状态检查。

          同 Agent、同项目、当前仍有效可用的指导可复用，新 Agent、上下文丢失或指导变化时重读，不无条件预加载全部指导。配置修改 reference 为 `.xirang/references/configuration/edit.md`，common 在用户修改请求时引导加载。更新保留项目方法、用户文件及显式 decomposition 与 reach 值。

          同一规范内容的工具投影 SHALL 行为等价，源模板与生成面同步。验证检查工作流登记、目录、导出、入口、公共依赖、读取路由、停止条件、权限和交接；普通散文或标题顺序不替代行为依据。

          #### 文件长度

          生成的每个 workflow SKILL.md SHALL 不超过 20,000 个字符，每个 reference 不超过 12,500 个字符。字符按 Unicode 码点计数，逐文件计算、覆盖所有已定义工具变体。超限诊断按文件与变体报告实际字符数、限值和超出量，按字符数降序；同文件同长度变体合并，不同长度分别列出。拆分/精简保持协议及可达入口，长度通过不证明行为改善。

          公共、阶段和内部角色工作面 SHALL 从 hook 表交付各点的读取指令：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，阶段只读取本阶段的点，Reviewer、Optimizer、Experimenter 制品只读取自身角色点，不把内容复制进工作面或模型。受管生成继续按显式名称登记替换，在 Windows、macOS、Linux 上保持相同语义。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 生成与同步 SHALL 对工具配置和能力定义不匹配给出可操作错误。未支持内部 Agent 制品的工具不生成该类型，但仍交付支持的 skills/references，Project Build 不因缺少 subagent 制品受阻。未登记或缺少受管依据的用户文件不得删除或覆盖；同名不构成所有权。不可用或失效指导不能凭已加载的历史记录替代，应重新取得所需内容。超限文件须明确报告，不能以目录总字符数掩盖单文件问题。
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
      - name: 指导源文件与组装
        body: |-
          息壤交付的静态指导正文 SHALL 以随安装包发布的 Markdown + YAML frontmatter 源文件维护，代码只负责读取与组装，不内嵌正文。源文件位于安装包 `guidance/` 下：`skills/<skill>.md` 对应 common 与各阶段 SKILL.md，`agents/<agent>.md` 对应内部 Agent 制品，`references/<组>/<名>.md` 一一对应交付的 `.xirang/references/<组>/<名>.md`（含 `artifacts/` 下各制品写作指导），`fragments.md` 集中多处复用的短片段并按名称区分。一份交付文件对应一份源文件；只用一次的内容直接写入使用它的源文件；frontmatter 承载名称、描述等结构化信息。

          正文 SHALL 以单独成行的命名占位（如 `{{model-context-entry}}`）引入共享片段或程序生成内容，名称经代码中的显式清单解析为 `fragments.md` 中的片段或生成函数；不使用 HTML 注释或路径 include 表示引用。必须与代码保持一致的内容（如 Quality 命令的参数与输入形状、阶段表）SHALL 由程序生成，不另建源文件。common 公共基础作为 `fragments.md` 中的共享片段维护，由 common 源与 Reviewer、Optimizer 源以占位引入，同一内容只维护一份；跨角色共用的较长规则（如编码共享规则、开放式保证边界判据）交付为 reference，由片段给出一行读取触发，而不是把正文内联进多个制品。源文件 SHALL 以 Node.js path API 相对安装包根定位，在 Windows、macOS、Linux 上一致。

          - 源文件引用清单中不存在的占位名：生成失败，报告源文件与占位名，不交付含未解析占位的内容。
          - 清单中某条目未被任何源文件使用：一致性验证报告该条目。
          - 交付正文引用的 `.xirang/references/` 路径不在交付集合中，或某份交付 reference 未被任何 skill、内部 Agent 制品或 reference 引用：一致性验证报告该路径或 reference。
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

          Apply SHALL 持续维护两组任务，按需细化一层；仅在用户明确决定后记录跳过和原因，保留已完成工作记录，不把全部子项处置视为父项完成。修正没有 Contract 或 Verify 时同样核实适用承诺和证据。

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

          完成必要验证、提交并自查后，主 Agent SHALL 在实际受审检出执行 workspace review-check；处理具体缺口并重查，通过前不委派。常规审查要求全部任务处置；仅提前部分审查允许未选目标待办，所选目标必须已完成，所有审查均以受审提交内的全部修正为准。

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
          **基线审查。** 每次必要 Review 前，主 Agent SHALL 完成送审前的保证自查并在对话中展示清单，提交实现并确认所需测试已通过。主 Agent 在实际受审检出运行 workspace review-check，失败先处理并重查，通过后才委派。委派 Reviewer 时只按其制品 description 所列字段，其中以“文件路径 + commit”指明 Reviewer 无法自行复现的绑定 commit 证据，不传递自查清单或主 Agent 对该证据的结论；这类证据存放在 Git 之外，不写入 Change 目录或 Quality 记录。主 Agent 逐条核实返回与委派对应，按原始范围、结论和提交独立写入；无需等待整轮。CLI 复用意见内唯一上下文检查，无法证明委派对应。主 Agent 按全部必需维度判断是否通过，未齐不能进入 Opt；恢复时从正式意见、Git 与证据核实，不足则补审。

          **范围问题。** Reviewer 对存在多种合理读法的措辞以 QUESTION 报告；只有 QUESTION 的意见可以 PASS。主 Agent SHALL 在修正、Opt 或 Seal 前收齐该轮意见，将其中全部 QUESTION 一次交用户裁定，说明各读法、后果与推荐，不自行定夺；提前部分审查的意见同样适用。恢复时若上下文中没有完整的正式意见，主 Agent 从 Quality 历史取回 findings，与既有裁定和当前修订证据核对；不得用 PASS 或刷新意见替代裁定。明确选项直接请用户裁决，需要探索的先说明缺口并转 Explore 解决。同轮已确认裁决交 Propose 统一记录，按需修订，不重复记录已有决定。修订触及正式 Contract 中原本不在 Delta 的 Section 时，写入完整目标并同步范围。若现有目标已经准确承载裁决，无需改动 Change。采用较宽读法时，新增承诺情况按 Required Corrections 修正并重新审查；采用 Reviewer 已据以判定的较窄读法且只改写措辞时，不强制重新 Review，一致性核对若改变验收结果、验证方向或其他承诺，不能采用措辞澄清路径，首次 Opt 前须对修订提交取得 full-change PASS。

          **提前部分审查。** 提前部分审查是可选的，只在以下三点同时成立时由主 Agent 发起：一组已完成并提交的目标建立或影响关键路径保证（`design.md` Decisions 写明者为准，否则按 common 的 Key path 定义）；这组目标的行为不依赖其余目标即可在该提交上验证；仍有大量目标未完成，尤其是将复用同一机制的目标。仅属风险高、但不在关键路径上的保证不单独触发提前部分审查；只剩最后一部分工作时直接进入 full-change Review。发起前先完成这组目标的保证自查；以独立干净 detached 检出固定基线派生的待审提交，不要求已合入。用 incremental、--early-partial 与 --goals 指定已完成目标，未选目标可待办，全部修正以该提交为准且须处置。可继续实施、发起完整审查并记录其他意见；提前审查不满足完整审查，不因完整审查已发起而失效。Quality 更新随下一受审提交纳入，不追溯要求已固定的并行快照历史同步。记录所有有效意见且无 Reviewer 使用后才清理审查检出。后续 Reviewer 可对已记录的提前部分审查意见标注 `Recurs:`。提前部分审查发现的问题在实施循环内核实、修正并重新验证，修正后可再发起，但不强制；全部目标完成后的 full-change Review 照常必需。不设目标数量阈值。

          **受托优化。** 委派先以选定的完整审查依据取得 Opt Context，不按写入先后选取；受托方先核对上下文。 主 Agent 在实际首次 Opt 基线提交上取得 full-change PASS 后，或按下述措辞澄清写入有效 clarification 后，默认先委托干净上下文的 Optimizer 只读 inspection，无需预先指定改法。主 Agent 根据目标、约束、证据、预期收益、成本和风险决定授权一组改进或说明停止理由。Optimizer 只在 implementation 委托范围内修改、验证和报告；缺少当前行为的证据时先按证据与测试质量指导建立证据再修改，结果由主 Agent 核验并提交。每批交付后按实际进展与价值选择继续当前委托、启动新上下文检查或停止，不要求逐方向重启、每次编辑都提交、固定轮数或逐方向台账。

          **措辞澄清。** 若 full-change Review 对 A 为 PASS 并含 QUESTION，用户裁定采用 Reviewer 已据以判定的读法，B 相对 A 只涉及必要的措辞澄清或绑定 Record 的新增、更新，不改变实现、测试、验证方向或其他语义承诺，没有未裁定 QUESTION 或其他尚待满足的 Review 义务，且尚未记录 Opt 处置，则主 Agent 在核实裁决已落实且制品校验通过后将该批改动提交为 B，核实 B 的差异与当前验证证据，再通过 `xirang quality review` 写入 `basedOn` 为 A 的 clarification，不因 B 本身重新 Review。此后按普通流程以 B 为首次 Opt 基线默认 inspection；决定不运行 Opt 时如实记录 `not_performed` 及理由，Seal 绑定 B 依据该 clarification。CLI 只确定性保证 A 到 B 的差异限于本 Change 目录及绑定当前 Change 的正式 Record 新增或更新；是否只改措辞由主 Agent 判断。B 改变了实现、测试、验证方向、验收结果或其他承诺时 SHALL NOT 写入 clarification，而须对 B 取得 full-change PASS 后以 B 为普通首次 Opt 基线。已运行的 Opt 不得记为未运行。恢复时以 Quality 中已记录的 clarification 与 Git 中的 B 为准；尚未写入时重新核实 B 后再写入；不能确定核验对象时不改绑 A，回到验证或审查门禁。

          **交付与 Seal。** Seal 前须收齐所有仍有效的委派，包括提前部分审查；记录全部有效意见，以范围、当前实现和证据完成发现判断、修正、验证和必要复审。实际运行的检查或实施均以 delivered 记录真实 opinion 和 `baseCommit`、`resultCommit`；`not_performed` 仅指确实没有运行，并附理由。无值得实施的机会和发现机会但决定不实施分别报告。没有保留改动时复用原提交，不造空提交；相同 commit 仅表示交付状态不变，不证明过程只读。不同提交产生后续审查义务，不以内容等价豁免。Seal 前所有尚未独立审查的累计保留改动须通过 full-change 或 incremental Review；按累计影响选择范围，允许多批一起审或提前审，风险不免审。后续改动须重新审查，无改动交付不新增、也不抹除既有义务。基线漏掉的本 Change 缺陷修复须形成新提交并接受针对修复及影响的 incremental Review。

          **恢复与证据。** Apply 读取现有 Quality JSON 的 Review、clarification、Opt 处置及意见、Seal 和具体诊断判断下一步。共享优化指导要求修改前保有可恢复基线，按需保存中间提交；最终 successful checkpoint 仅在主 Agent 所需验证通过后成立。Reviewer 不写项目、不创建或恢复 checkpoint。恢复以 Git 中可复现的代码、提交和测试/检查结果为据，当前与历史记录保持可用。Quality JSON 仅存 Review/Opt 意见、clarification、Opt 处置和 Seal，不存测试输出、manifest 或恢复快照；CLI 不运行测试，Seal 不比较工作区。CLI 的 commit 关联、JSON 互斥原子更新 与门禁有持久测试保护；路径使用 Node.js path API，覆盖 Windows 与 POSIX。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          - 必需意见缺失或无效：不计为 PASS 或 FAIL。checkout 错误时用正确的 `projectRoot` 补审；HEAD 在审查中变化时，对已提交的目标版本重新取得所需意见，不合并不同提交的结果。错误的 full-change 委派同样需要重新委派。
          - 正式完整审查的有效 FAIL：主 Agent 把 findings 当作证据而非处方，逐条对照送审前的保证清单，说明漏检属于未列出、证据未测出、后来的改动破坏、需求变化或覆盖范围无边界中的哪一种；不同归因须能解释原故障。属于覆盖范围无边界时，先把范围问题连同有界读法交用户裁定，裁定结果须是写入规范原文的明确边界，再按该边界确定修正范围。finding 标注的保证此前已失守过时，先按恢复纪律处理。意见同时含 QUESTION 时，先取得用户裁定再确定修正范围。主 Agent 按需更新目标和 Required Corrections，完成修正并对受影响的保证重新自查后提交，再按修正审查流程复审：续用给出失败意见的 Reviewer（每个失败维度各一）对修正做 incremental Review 并以 `incremental` 记录在实际受审提交上，失败时修正后再次续用同一 Reviewer；通过后委派新的 Reviewer 对该提交做 full-change Review，不续用此前的 Reviewer。
          - 一轮内只解决部分问题时仍须保留其他未决问题。裁决或其落实情况尚未确定时，暂停依赖它的修正、Opt 和 Seal。可核实的裁决不重问。无实际修改时不制造澄清提交。
          - 提前部分审查检出不合法（HEAD 不是 `baseCommit` 的后代，或不是独立干净的 detached 检出）：Reviewer 报告委派错误，不返回意见。主 Agent 清理已用毕的独立检出，不把委派错误计作 FAIL，也不写入 Quality。
          - Opt 尝试失败：主 Agent SHALL 依据实际 Git 状态优先局部修正或撤销，验证并保留可靠工作；无法确认局部恢复时恢复到可确认基线，仍不能确认则停止。可选尝试在 opinion 中说明实际尝试、原因、处置、遗留问题，并最终告知用户；中断未交付不构成 opinion。已确认的基线缺陷不得作为已放弃的优化处理。
          - 缺少当前格式的 Quality 记录时不可从旧日志、快照或证据推断 PASS。无记录时取得独立基线 Review；已有不支持的 历史格式时保留原样、报告诊断，等待用户决定。用户明确要求活动 Change 从头重验时，通过共享 Git recovery 指导，在旧流程停止后针对当前 checkout HEAD 重新委派 full-change Review，持重新核实的上下文，不重置 Quality 历史。默认归档因 Seal 被拒时，由 Archive 报告诊断并交回 Apply，不自行恢复或重验。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 以实际 checkout、受审 commit、意见记录、送审前清单和后续审查义务为准。
        acceptanceCases:
          - name: 选错 checkout 后在实际路径补审
            body: 在 Windows 或 POSIX 上，若委派的 `projectRoot` 不指向本次实际 checkout，Reviewer 返回输入错误而非 opinion。主 Agent 使用该平台上实际 checkout 的绝对路径补审；不能把这次委派错误计为实现 FAIL。
          - name: 不跨提交挪用
            body: 维度一已记录 A 的 PASS；维度二期间 HEAD 变 B，不返回意见。要交付 B，须对 B 取得两个有效维度的意见，分别记录。
          - name: 修正后重新完整审查
            body: 两个必需维度均审查 A，一个 PASS、一个有效 FAIL。主 Agent 分别保存 A 的 PASS 与 FAIL。逐条对照清单说明漏检原因，完成并验证整批必要修正、对受影响保证重新自查、提交 B 后，续用给出 FAIL 的那一维度的 Reviewer 对 B 做 incremental Review，并以 incremental 记录在 B 上；通过后委派新的 Reviewer 对 B 做 full-change Review，不自行把 A 的意见改为 PASS。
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
          - name: 提前审查与累计验证
            body: "G1、G2 建立自动登录关键路径，G3、G4 将复用。主 Agent 自查后以独立检出提前审查 C1，继续 G3；将该 incremental FAIL 与 C1 当时清单核对，写入后随下一受审提交 C2 带入，核实修正。C3 完整审查与证据覆盖问题后才能认定解决；复发可标 Recurs: C1。"
          - name: 非关键路径的高风险保证不发起提前部分审查
            body: design.md 把自动登录列为关键路径保证。G1 建立的“导出文件名去重”列于 Risks 但不在关键路径上，可单独验证且仍有大量目标未完成。主 Agent 不为 G1 发起提前部分审查；G2 建立自动登录且满足其余两项条件时可以发起。
          - name: 最后一部分工作不发起提前部分审查
            body: 只剩 G4 未完成。G4 完成后主 Agent 直接请求 full-change Review，不先发起提前部分审查。
          - name: 无改动交付不抵消之前的优化改动
            body: 一次 implementation 的保留改动由主 Agent 提交为 B，下一批 inspection 没有改动、仍交付 B。第二批记录 delivered，不能记作未运行或创建空提交；在 Seal 前，第一批尚未审查的保留改动仍需 full-change 或 incremental Review。
          - name: 修正审查失败时续用同一 Reviewer
            body: full-change Review 对 A 为 FAIL。主 Agent 修正并提交 B，续用该 Reviewer 对 B 做 incremental Review，续用消息给出所处理的 findings 与 A；Reviewer 重新读取 A 到 B 的差异判断。incremental 对 B 为 FAIL 时，主 Agent 修正并提交 C，再次续用同一 Reviewer 对 C 做 incremental Review；通过后委派新的 Reviewer 对 C 做 full-change Review，Seal 仍要求这次 full-change 通过。
          - name: 晚到的 A
            body: 提前 B 与完整审查均 PASS，提前 A 仍在途。允许记录已有意见但不得 Seal。A 在完整审查发起后返回 FAIL，仍记录；须核实影响、完成适用修正、验证及复审再 Seal。
          - name: 同轮三个维度
            body: 只返回一个 full-change PASS，可独立记录而不能开始 Opt。B1、B2 委派均有效时 B2 的意见不能充作 B1；恢复时无法证明齐全须补审。
          - name: 集成不能继承结论
            body: B1 FAIL 与 B2 PASS 合为 C。C 的 PASS 是否覆盖 B1 要看实际实现、范围和证据，不取决于合并关系或晚到顺序；合入前两个分支即使均 PASS，仍须对集成 M 验证和完整审查。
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
        body: Apply Role SHALL 将普通实现及可复现证据交付独立 Review；交付前先在用户实际入口取得关键路径保证的证据，只有需要用户本人身份、凭证或亲自在场的操作才一次请用户配合，其余验证自行运行，取不到证据时报告证据缺口。主 Agent SHALL 在委派前运行 review-check，核实每条返回意见与委派对应并分别提交，按实际审查范围与证据核实完整性；基线审查全部通过后默认委托干净上下文 Opt 只读发现，再决定授权组实施、重新独立检查或停止。协调者检查每批实际结果并提交保留改动，记录真实交付；累计未审改动必须独立 Review，按影响选择全量或增量，风险不免审。所有仍有效委派结束、全部有效意见已记录并完成处置和必要复审、所需验证通过且证据适用后才完成 Seal。
        acceptanceCases: []
  element:apply-workflow:
    declaration:
      identity: apply-workflow
      kind: element
      parent: apply
      title: Apply Workflow
      definition: Apply Workflow 定义 `xirang-apply-change` 如何处理 Apply 的任务执行状态、任务级行为证据与 Quality 阶段门禁。它包含 目标与修正 的证据处理、`needs_review` 与 `needs_optimize` 状态分支，以及全部任务处置后的独立 Review 入口；它不定义 Phase 0 的执行主体、任务编排方式或临时实现材料。
    sections:
      - name: Apply 模板 SHALL 处理中间验证状态
        body: |-
          `xirang-apply-change` 技能模板 SHALL 对 `needs_review` 和 `needs_optimize` 状态提供正确分支，无缝引导核实相应 Quality 条件。恢复时 SHALL 对照已有意见、范围、提交和实际证据核实必要审查及发现处置；不足则补审，不从状态或单条 PASS 推断完整通过。

          - **needs_review 状态进入 Review**

            - `status --change <name>` 返回 `state: 'needs_review'`
            - 模板 SHALL 指示 Agent 按 Review 指导委托 Reviewer 并保存 commit-bound opinion：full-change Review 由新的 Reviewer 执行，full-change Review 失败后的修正按 `.xirang/references/quality/correction-review.md` 送审
            - SHALL NOT 中断流程或要求用户手动触发

          - **needs_optimize 状态进入 Opt 处置与 Seal**

            - `status --change <name>` 返回 `state: 'needs_optimize'`
            - 核实完整审查已通过后，协调者 SHALL 默认委托独立只读 Opt 发现机会，再决定授权实施或停止，记录真实交付并在满足累计独立 Review 后完成 Seal
            - SHALL NOT 强制 Opt 产生改动，也 SHALL NOT 中断流程或要求用户手动触发

          - **Dashboard 分类标签不声称完成**

            - Dashboard 展示 task 全部完成的 change
            - 分类标签 SHALL 显示为 "Tasks Done" 而非 "Completed Changes"
        acceptanceCases: []
      - name: Apply Phase 0 SHALL 执行 pending Checks
        body: |-
          每个目标或 Required Correction 均 SHALL 先对照适用 Contract 检查当前行为和已有证据，再依据目标级验证方向、代码和现有证据选择具体动作。行为或代码改变时，可以在修改前进行行为检查；采用改前检查时，实施后重跑同一检查。改前检查不是必需步骤。实施后 SHALL 回到同一用户入口取得各情况的可信证据。修正缺陷时，除重跑触发检查，还须按契约验证受影响行为。只通过原检查不能作为完成依据。

          工作流按行为风险选择复用、修改、增加、删除或一次性验证，证据是否可信与是否新增持久测试按证据与测试质量指导（`.xirang/references/testing/test-quality.md`）判定。配置、schema、模板与指令改动从其运行时或生成面消费者取得证据。适用验证通过后才更新目标或 Required Correction 的 checkbox，任务细化用于跟踪工作而非记录执行日志。任务规则集中于 artifacts/tasks.md，implementation.md 的维护指令仅要求持续维护并按需细化。
        acceptanceCases: []
      - name: Apply 完成时输出 archive 指引
        body: Apply 在所有目标及 Required Corrections 已完成或经用户明确跳过、所有委派收束且有效意见均已记录并处置、Seal 有效且仅获 Apply 授权时，SHALL 在回复末句提示调用 `xirang-archive-change` skill 并标出实际 Change 名，两者顺序不限。指引以句子形式由 `.xirang/references/apply/output.md` 交付，不使用交接决策表，不列工具专属快捷命令，不自行启动 Archive。用户已授权归档时按 Archive 的门禁进入，不重复询问；没有有效 Seal 时不宣布默认归档就绪，也不进入默认 Archive。
        acceptanceCases: []
      - name: Apply 完成全部 Tasks 后统一进入 Change 级 Review
        body: |-
          `xirang-apply-change` workflow SHALL 将每个目标作为实施与验证闭环；单个目标完成 SHALL NOT 触发 Change-level Review、Optimization 或 workflow handoff。一组已完成目标满足提前部分审查条件时，主 Agent 可发起可选的提前部分审查，其意见以 `incremental` 写入 Quality；它不是 Change-level Review，不切换阶段，也不替代全部完成后的 Change-level Review。两组任务均已完成或经用户明确跳过、且关键路径保证已在用户实际入口取得证据后 SHALL 进入 Change-level Review。普通实现在该闭环后接受 Change-level Review；full-change Review 失败后的修正 SHALL 按 `.xirang/references/quality/correction-review.md` 先接受针对修正的 incremental Review，通过后再由新的 Reviewer 接受 full-change Review，Seal 仍要求修正后的完整审查通过；其他修正在 recovery 完成后重新接受 Change-level Review。Optimization 的累计保留改动 SHALL 在 Seal 前独立 Review，按影响选择全量或增量，允许累计多批后审查；Seal 证据缺口须补齐，基线缺陷修复必须经针对性的独立 incremental Review，不强制每项优化重做整 Change Review。

          提前部分审查 MAY 在合入前对独立提交进行；后续完整审查的启动不取消已发委派或阻止晚到意见记录。整合结果仍须累计验证和独立完整审查。

          - **普通目标完成不提前切换阶段**
            - 一个目标的实际验证已通过并勾选
            - Apply SHALL 保持 Phase 0，直到两组任务均已完成或经用户明确跳过

          - **提前部分审查不改变阶段**
            - 一组建立关键路径保证的目标完成并提交，主 Agent 在独立检出上发起提前部分审查
            - Apply SHALL 继续其余目标并保持 Phase 0；意见以 incremental 写入 Quality，不满足 Change-level Review

          - **全部完成后统一 Review**
            - 两组任务均已完成或经用户明确跳过，关键路径保证已在用户实际入口取得证据
            - Apply SHALL 进入一次 Change-level Review

          - **full-change Review 失败后的修正**
            - 普通实现的 full-change Review 失败产生 Required Corrections，修正已提交并运行所需测试
            - 修正 SHALL 先接受针对修正的 incremental Review；通过后修改后的 Change 状态再由新的 Reviewer 接受 full-change Review

          - **Seal 失败后的修正**
            - Seal 失败产生 Required Corrections
            - recovery 完成
            - 修改后的 Change 状态 SHALL 重新接受 Change-level Review
        acceptanceCases: []
      - name: 记录 Change 基线
        body: |-
          Apply SHALL 在准备阶段之后、实施循环之前运行 `xirang quality baseline "<name>" --json`；基线取自实际工作的 checkout；已在该 checkout 记录时只核对，不因 HEAD 推进而覆盖。CLI 列出未提交路径时，Agent 询问用户把它们纳入基线或停止 Apply，只在用户选择纳入后以 `--include-dirty` 重新运行，且不改动这些文件。恢复时再次运行同一命令：返回已记录基线则继续；报告当前分支或 checkout 与基线不符时停止，在基线记录的 checkout 中恢复，不重新记录或改写基线。自查与送审前需要本 Change 的改动范围时，以 `xirang workspace changed-files "<name>"` 取得基线到 HEAD 的已提交改动与未提交改动。

          - **首次进入且只有 Change 文件未提交**
            - 工作区只有 `.xirang/changes/<name>/` 与本 Change 的绑定 Record 未提交
            - 基线直接记录，不询问用户
          - **恢复时位于错误目录**
            - worktree 隔离的 Change 在源目录恢复
            - 基线命令报错并指出记录的 checkout，Apply 不进入实施循环

          核心准备保留 status、proseLanguage 与按需 Quality 查询，不查询隔离配置；`### Resume` 不重复准备或隔离门禁，头部不列隔离 reference。基线步骤的工作面表述为：

          2. Step 2: Baseline — run `xirang quality baseline "<name>" --json`. If it lists uncommitted paths, ask the user whether to include them in the baseline or stop; rerun with `--include-dirty` only on the user's choice. Never alter those files.

          准备阶段配置读取的指令为：2. Run `xirang status --change "<name>" --json`, `xirang config project --select proseLanguage`. Read the effective `proseLanguage`. Query `xirang quality status "<name>" --json` when current conclusions or missing Quality gates are needed.
        acceptanceCases: []
      - name: 提交说明按用户指导
        body: |-
          Apply 期间主 Agent 的每次提交（目标组保存、Required Corrections 修正、Opt 结果、完成后反思等）SHALL 按 `xirang config project --read git.commitGuide` 输出的指导编写提交说明；该配置未设置或文件不可读时按常规约定撰写简洁说明。框架不规定提交说明的格式。

          Apply skill 正文在 workflow-managed writes 指导后包含：Write every commit message in Apply by the guide from `xirang config project --read git.commitGuide`. Seal 不另行要求将 Quality JSON 交 Git handoff；Apply 输出仍禁止切换分支或删除 worktree，不分派 Archive 的 Git 职责。
        acceptanceCases: []
      - name: 按问题性质转入探索或修订
        body: "`xirang-apply-change` SHALL 在全局工作规则中区分直接裁决、需要设计探索和 Change 修订。需要探索时直接加载 `.xirang/references/explore/return.md`，无需探索时不触发。取得用户设计裁决或需修订时转 Propose。适用范围包括实验、Review、恢复和修正。返回时检查整个 Change 就绪性、当前 checkout、基线和证据，按修订后的目标重评实施进度。只有获准且仍适用的工作可以继续。"
        acceptanceCases: []
  element:archive-quality-gate:
    declaration:
      identity: archive-quality-gate
      kind: capability-specification
      parent: change-closure
      title: Archive Quality Gate
      definition: Archive Quality Gate 是默认交付归档消费 Quality Seal 的能力。它判定记录和绑定提交能否作为入口依据，并区分显式豁免和放弃留档；它不执行测试或代替 Apply 评估实现。
    sections:
      - name: Scope and Non-goals
        body: 归档的质量门禁 SHALL 只消费 Quality 证据，不伪造 Review、Opt 或 Seal，不在归档阶段补做独立审查。
        acceptanceCases: []
      - name: Business Logic
        body: 默认交付 SHALL 检查 Quality JSON 中存在有效 Seal 且绑定的 Git commit 可解析；Seal 门禁不比较 HEAD 或工作区、不要求 clean、不要求提前单独提交 Quality JSON。归档路径以外未提交改动的检查属于交付预检，不属于 Seal 门禁。Review、Opt 与最终验证由 Apply/Quality 负责。显式 quick 不要求 Seal，结果为跳过而非通过；放弃留档不消费 Quality 证据。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 默认模式下缺失、无效或不可解析的 Seal SHALL 阻止写入，给出诊断并交回 Apply；不读取为有效或迁移不支持的旧记录，不从中断的 Opt 推断 skip，不因 HEAD 变化重跑测试。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 下列 Seal 门禁结果 SHALL 不随工作区是否 clean 而变化。
        acceptanceCases:
          - name: 缺少 Seal
            body: 相同 Change 无 Seal：默认阻止；quick 继续模型与任务门禁但不写 Quality JSON；abandon 进入放弃确认。
          - name: 绑定提交存在
            body: 有效 Seal 的 commit 存在且不等于 HEAD：默认质量门禁通过，不声称本次执行过测试。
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
          - 承载关键验收用例时，SHALL 使用 `#### Acceptance Case: <名称>` 表达该用例，使测试团队可直接转化为自动化测试。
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
  element:branch-isolation:
    declaration:
      identity: branch-isolation
      kind: element
      parent: git-adapter
      title: Branch Isolation
      definition: Branch Isolation 定义 Git 扩展在 Apply 前执行 branch 与 worktree 两种隔离方法的行为：创建或切换实现分支、把本 Change 的文件转移到干净 worktree，并写入供归档后交付使用的隔离记录。当前分支方式不需要隔离步骤，不属于本 Element。它不包含隔离方式的选择时机与归档后的合并清理（属于 Git 扩展），也不包含 Change 基线的记录（属于核心 Apply）。
    sections:
      - name: Branch 方法
        body: 'Branch 方法 SHALL 先记录当前分支为 `originalBranch`，再以原生 Git 检测 `refs/heads/<change-name>`：不存在时以 `git switch -c <change-name>` 创建并切换；已存在时须经用户明确确认后 `git switch <change-name>`。切换后 SHALL 核对当前分支等于 `<change-name>`，不一致即停止。随后在本 Change 目录写入 `.git-isolation.json`，包含 `method: "branch"` 与 `originalBranch`。该方法不创建 worktree。'
        acceptanceCases: []
      - name: Worktree 方法
        body: |-
          Worktree 方法 SHALL 先记录当前分支为 `originalBranch`，以原生 `git worktree add`（通常为 `git worktree add .worktrees/<change-name> -b <change-name> HEAD`）从当前 HEAD 创建干净 worktree，不隐式携带源工作区的未提交文件。

          转移集合 SHALL 为本 Change 的 `.xirang/changes/<name>/` 文件、源工作区 `xirang status --change "<name>" --json` 列出的每份绑定 Record，以及用户确认的未提交路径。同一文件疑似混合本 Change 与无关修改时，不推测或拆分 hunks，由用户选择整文件纳入、手动拆分后重试，或放弃 worktree 方法；二进制文件按整文件处理。Agent 把每个路径的最终状态复制到 worktree，并重现删除。

          在新 worktree 中 SHALL 先运行 `xirang quality baseline`，将当前分支、根目录与转移提交前的 HEAD 记为基线。基线命令列出其他未提交路径时，只经用户同意以 `--include-dirty` 重跑；未成功记录则不提交、不清理源文件。随后按提交指导提交转移的路径，并核对 `xirang status --change "<name>" --json` 报告的绑定 Record 与源工作区相同；不一致即停止，此时不触碰源工作区。核对通过后，源工作区中被转移的已跟踪路径以 `git restore --source=HEAD --staged --worktree -- <paths>` 恢复，被转移的未跟踪文件删除，其他路径不动。最后在 worktree 的本 Change 目录写入 `.git-isolation.json`，包含 `method: "worktree"`、`originalBranch` 与绝对 `sourceRoot`。worktree 路径与 `sourceRoot` 按所在平台的路径规则构造，不硬编码分隔符。

          不对转移做字节或临时检出核验，不识别已删除或改名 Record 的归属：谁移动或删除了 Record，谁自行处理。

          - 源工作区有一份与本 Change 无关的未提交文件，用户未确认转移：该文件留在源工作区，worktree 中没有它。
          - 绑定 Record `r.md` 已被源 `.gitignore` 忽略：仍按 status 的绑定清单转移，worktree 中的 status 核对通过后才清理源中的 `r.md`。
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
  element:change-archive:
    declaration:
      identity: change-archive
      kind: capability-specification
      parent: change-closure
      title: Change Archive
      definition: Change Archive 是 CLI 结束活动 Change 的统一能力。它按用户选择在一次调用中交付模型更新并留档，或只封存放弃的方案；它保留原始制品，交付时同步模型并报告实际移动结果；它不判断实现质量，也不执行合并、分支或 worktree 清理。
    sections:
      - name: Scope and Non-goals
        body: "`xirang archive <change>` SHALL 将活动 Change 原样封存并结束其活动状态；默认或 `--quick` 同时应用 Semantic Delta，`--abandon` 只封存。CLI SHALL 封存 Change 与绑定 Record，交付时同步模型，不暂存、不提交、不接收提交说明参数，回执不含 Git 提交哈希；CLI 不合并、不切换或删除分支、不清理 worktree，不生成展示制品或测试证据。"
        acceptanceCases: []
      - name: Business Logic
        body: |-
          可直接指定 Change，也可在交互终端选择活动目录（排除归档）。非交互调用 SHALL 显式指定 Change 名；需要确认时还须提供 `--yes`。缺少所需输入时返回诊断，不写入模型或归档。CLI SHALL 区分三种模式：

          - 默认与 `--quick` 交付需要 Git 仓库。写入前 SHALL 检查归档路径以外的未提交改动：本 Change 目录与绑定到该 Change 的 Record 不计入；存在其他未提交改动时拒绝并列出这些路径，不写模型、不移动任何文件。
          - 默认检查有效的 Quality Seal；`--quick` 仅豁免 Seal，明确报告跳过，绝不声称 Quality 已通过。两者均校验 Delta、完整目标模型和写入前基线，在同一次调用内应用待写模型单元并将 Change 原样移至 `.xirang/changes/archive/YYYY-MM-DD-<change>/`。首个 Change 可从合法空基准交付完整目标；已有模型损坏不是空起点。没有模型写入时仅封存。CLI 不修改 Git index 或 HEAD。正常交付工作流对未完成制品列出警告并要求确认；普通目标有 [ ] 待办时提示继续，默认不继续，`--yes` 可显式继续。存在但无效的任务清单即使统计为零待办，也须明确报告清单无效、无法可靠判断完成度，在写入模型或移动 Change 前询问是否继续。拒绝、回车或非交互缺少 `--yes` 均保持原状。`--yes` 可代替继续确认，仍报告问题，其他交付条件仍须满足。没有任务文件或清单有效且普通目标均已完成或合法跳过时不触发未完成任务询问。
          - `--abandon` 不需要 Git，不提交；不检查 Seal、制品完成度或 Delta 合法性，不应用 Delta，不回退或合并实现。对任意实现进度均可封存，包括有提交、任务已勾选或制品不完整。有目标已勾选时先提示 `tasks.md` 的 `## Goals` 中可核实的已勾选目标数/目标总数，不据此推断 Apply 阶段或代码完成度；没有可用进度仍须确认。放弃默认询问一次，拒绝或回车不作改动；`--yes` 跳过询问，不隐藏进度。将活动目录原样移至 `.xirang/changes/archive/abandoned/YYYY-MM-DD-<change>/`；不补写状态文件，不进入交付后的 Git 流程。
          - 三种模式 SHALL 在移动 Change 的同一次调用内，将绑定到该 Change 的每份活动 Record 原样移入该 Change 的归档目录，使其不再出现在活动记录中；不复核这些 Record 的落实情况，未绑定的 Record 保持不变。
          - 返回实际归档位置和必要诊断；新交付与放弃成功时，输出附带 `archive.after` 的 hook 内容并注明归档模式。一次新归档确实移动 Record 时，JSON 结果 SHALL 在 `movedRecords` 给出准确文件名。无移动或只查询既有归档时不输出该字段。不输出虚构的验证结果。活动目录不存在且已有归档可定位时只返回该路径，不再次应用，也不附带 `archive.after` 内容。Windows、macOS、Linux 上按路径组件构造两个目的目录，保留文件内容和链接类型，文本 Record 不区分 LF 与 CRLF；在 POSIX 上还保留目录项和链接目标的原始字节以及目录权限。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          默认、quick、abandon 新归档均 SHALL 在任何写入前读取 `archive.after`。失败则报错并保留正式模型、活动 Change、绑定 Record 与 HEAD；修复或禁用扩展后可重试。仅新归档成功时交付预读内容，查询既有归档既不读取也不交付。

          默认交付和 `--quick` SHALL 在写入前拒绝完全空的 Change，并提示补充实际制品。完全空指 Change 目录树没有任何文件、没有绑定 Record，且没有待写模型单元。仅缺少 Delta 或 tasks.md 不构成完全空；`--abandon` 仍可封存空目录，不需要 Git 提交。

          CLI SHALL 在任何写入前拒绝同时指定 `--quick` 和 `--abandon`。独立 `xirang sync` 为未知命令；`--no-sync`、`--no-validate`、`--no-verify` 为未知选项，不提供兼容别名。缺少工作区、找不到 Change、目标目录冲突或权限错误时给出具体诊断，不覆盖其他归档。读取某份活动 Record 的路由头失败（不可解码为 UTF-8 或元数据无效）时，视为该 Record 不属于本次归档：只在文本与 JSON 结果中给出 warning，不阻断归档，该 Record 保持活动；这一处理仅限 archive，`record status` 等入口仍报错。绑定 Record 路径为 symlink、逃逸受控根目录或与归档目录中已有文件冲突时，SHALL 拒绝并报告该 Record，不改动正式模型或活动制品。只验证路由头，不验证正文。默认或 quick 交付在非 Git 仓库中时，在任何写入前拒绝。

          同一工作区的 Xirang 归档调用（含默认、quick 和 abandon）SHALL 互斥进入写入与补偿阶段；发现其他调用正在提交时拒绝写入并提示重试。归档运行期间，调用方 SHALL 让当前归档命令独占使用相关 Change、绑定 Record、归档路径及交付要写入的 Formal 文件；其他归档调用遵守同一互斥约束。CLI 不检测或协调不遵守这一约束的外部文件操作。CLI 仍 SHALL 拒绝已有目标冲突，且不将可识别的半成品视为成功归档。

          同一进程内，模型已写入、Change 或绑定 Record 移动失败，时，撤回本次写入与已完成的移动，恢复到调用前状态，原 Change 与绑定 Record 仍活动，可重试。出现 I/O 回滚错误时报告实际失败，不声称恢复成功。进程被强杀或断电后不维护恢复日志，不承诺下次调用自动恢复、续跑或回滚；需要时由用户或 Agent 对照 Git diff、模型、Change 目录与活动记录处理，不整体覆盖无关未提交修改。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下用例 SHALL 区分交付、放弃以及可捕获失败的结果。
        acceptanceCases:
          - name: 免 Seal 不是免校验
            body: 缺少 Seal、Delta 合法且有未完成目标时，quick 提示是否继续；拒绝不写模型、不移动目录。即使指定 --yes，Delta 非法也不交付。
          - name: 归档前读取失败
            body: 已启用扩展声明的 `archive.after` 文件缺失：默认、quick 与 abandon 均不归档，不移动绑定 Record 或提交。恢复文件后重试成功，再删去该文件并查询既有归档，仍返回归档位置，不交付 hook。
          - name: 完全空的 Change
            body: Change 仅含空目录、没有绑定 Record 且没有模型写入：默认交付与 `--quick` 拒绝，模型、活动目录、归档目录和 Git HEAD 不变，不添加归档标记；`--abandon --yes` 可原样封存。只有一份 proposal.md、没有 Delta 或 tasks.md 的 Change 不因本规则被拒绝。
          - name: 放弃 change-a
            body: tasks.md 中已有 2/5 个目标勾选完成时，先提示 2/5，再询问一次「放弃 change-a 并将其归档？[y/N]」。选择 N 或直接回车，Change 继续活动；--abandon --yes 仍提示 2/5，然后直接封存，不再询问。
          - name: 没有任务文件也可放弃
            body: 无 tasks.md、无 Seal 且 Delta 无法解析，仍可在确认后放弃。不声称实现尚未开始，不修改模型、分支或工作树。
          - name: 移动失败与中断不同
            body: 默认或 quick 在模型写入后移动失败：本次调用撤回模型写入，活动目录保持原样。若写入后进程被杀且留下同名未完成标记，即使活动目录仍在，默认、quick 和 abandon 均 SHALL 拒绝继续，提示检查工作区，不自动恢复或更改模型。确认原进程已结束并检查 Git diff、Formal、活动目录与未完成归档后，可人工处理残留。若决定保留遗留模型写入及完整活动 Change，并人工清除未完成归档及其标记，再执行 `--abandon` 只封存活动 Change，不回退保留的模型写入。
          - name: 提交后的清理或回执失败
            body: 成功封存后，私有源副本或 Record 写锁清理失败只报告警告且仍返回本次回执，不撤回已封存的 Change 或已写入的模型。若未收到成功回执，而活动目录不存在且可定位已完成的归档，重试只返回已有位置，不再次应用 Delta。若目的目录仍被标记为未完成，不返回成功回执，提示核对工作区。
          - name: 同一工作区竞争交付
            body: 一个交付调用正在写入正式模型时，另一个归档调用（即使针对另一 Change，或对同一 Change 执行放弃）不得进入写入阶段；后者失败并可在前者完成后重试，不撤销前者的写入，也不创建第二个归档结果。
          - name: Windows 上按结果留档
            body: 从 Windows 项目路径归档同一份制品时，默认和 quick 使用 archive 下的日期目录，abandon 使用 archive 下的 abandoned 子目录；两者均保留制品内容。
          - name: 绑定 Record 随 Change 封存
            body: Change C 绑定 r1、r2，另有未绑定的 r3。默认、--quick 或 --abandon 归档 C 后，r1、r2 原样位于 C 的归档目录且不再出现在 `xirang record list` 中；r3 仍为活动记录。归档不对记录内容执行目标结构比对。
          - name: Record 移动失败时一并撤回
            body: 默认交付已写入模型并移动 Change 后，移动 r1 失败：本次调用撤回模型写入与 Change 移动，C 与 r1 均保持活动，可重试。
          - name: 其他未提交改动阻止交付
            body: 默认交付 C 时，工作区除 C 的目录与绑定 Record 外还有未提交的 `src/util.ts`：CLI 拒绝并列出 `src/util.ts`，模型、C 与 Record 均不变。Agent 把它作为实现提交后重跑，交付成功。
          - name: CLI 成功不代表 Git 提交
            body: 默认交付或 quick 成功返回归档位置与模式，确实移动记录时给出 movedRecords；调用前后的 HEAD、index 不变。CLI 不返回提交哈希，后续 Agent 提交被拒也不改变既有归档。查询该归档只返回已有位置。
          - name: 放弃不提交
            body: "`--abandon --yes` 封存 C：不创建提交，输出附带注明 abandon 的 `archive.after` 内容。"
          - name: 非法跳过不能免除交付确认
            body: "`tasks.md` 只有 `- [-] G1: Windows CI`，具备 Contract 和 Verify 但缺少 Skip 理由。其余交付条件满足时，默认交付与 `--quick` 均报告清单无效、完成度无法可靠判断。即使待办数为零，拒绝、直接回车或非交互未传 `--yes` 均不写模型、不移动 Change 或绑定记录。传入 `--yes` 时保留警告并继续。改为合法跳过后不询问。对同一无效清单执行 `--abandon` 只保留放弃确认。"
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
        body: Change Closure SHALL 通过同一个 archive 入口结束活动 Change。默认交付要求有效 Seal；显式 quick 仅豁免 Seal，不被报告为 Quality 通过。两种交付均完整校验 Delta、目标模型与写入基线，有未完成的普通目标，或任务清单无效而无法可靠判断完成度时，均须先报告并取得继续交付的确认。未确认不得写模型或移动 Change。放弃则在任何进度下均可确认留档，只提示文件证明的已勾选进度，默认确认一次；回车或拒绝保持活动，--yes 代替交互而不隐藏提示。放弃不应用 Delta，也不触发实现回退、合并或清理。交付位于 archive 日期目录，放弃位于 archive/abandoned 日期目录，均原样保存，无需改写制品标记结果。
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

          任务仅在验证完成或用户明确跳过后处置；常规审查须两组全部处置。关键路径可在合入前基于独立提交提前审查已完成目标，该提交的全部修正须处置。逐条记录实际提交与范围的独立意见，不替代对集成结果的验证和完整审查。主 Agent SHALL 在 Opt 前核实必需维度全部通过，Seal 前收齐所有仍有效委派、记录全部有效意见并解决发现，不按到达顺序或祖先关系推断解决。Quality 按 commit 关联检查 Opt 后 Review；允许受审提交为最后一次变更 Opt 的结果或其 Git 后继，Seal 绑定该通过审查的提交。clarification 只关联已通过审查的原提交与其措辞澄清提交，不构成独立 Review；基线 Review 仍关联原受审提交。主 Agent 声明 Seal 所绑定的版本可运行且预期通过适用测试。Quality 不保存代码快照、测试输出或工作区 fingerprint，不要求 Seal commit 匹配 HEAD 或工作区。只有基线 Review、适用后续 Review、明确 Opt 处置和 Seal 均满足时才具备默认交付归档的质量资格；quick 免 Seal 而不豁免模型与任务门禁。放弃留档不以完成实现为条件。
        acceptanceCases: []
      - name: 不在本阶段更新正式模型
        body: |-
          Change Implementation SHALL NOT 将 Semantic Delta 应用于正式 Semantic Model，也 SHALL NOT 关闭 Change。

          - **Verify 完成**：基线及累计改动所需独立 Review 已通过，Opt 已记录真实交付或确未运行的理由，Seal 已记录主 Agent 对按 Quality 规则确定的提交的声明；Change 获得进入 Closure 的资格，尚未同步或归档。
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

          查询 SHALL 返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新身份、委派上下文 与 Candidate reviewDigest SHALL 作为必要结果返回。完整 Contract、snapshot 与 review projection 的请求范围 SHALL 完整保留，不自动摘要或截断。导出位置、completion script、反馈提交 URL 及必要的手工提交材料 SHALL 按其实际交付职责返回。

          CLI SHALL 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate reviewDigest 的精确内容绑定，不以输出精简移除这些机制。

          - 一次配置写入成功且无警告：文件完成写入，默认与 --json 的两条输出流均为空，退出码 0。
          - 查询没有活动 Change：返回可识别的空集合，退出码 0，不以空 stdout 代替查询结果。
          - 查询返回有效配置但发现被忽略的非法配置项：stdout 返回配置，stderr 返回对应警告，退出码仍为 0。
          - 写入输入非法：退出码非零，stderr 包含具体原因及适用定位；不在 stdout 再输出错误对象。
          - Quality 写入成功：无必要结果时静默，不回显刚提交的完整 opinion 或 success envelope。
        acceptanceCases: []
      - name: 保持非交互输出简洁
        body: 非交互调用 SHALL 不输出 spinner、加载进度、颜色装饰或成功装饰文本。真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留。显式请求详细信息时，输出 SHALL 仅展开该命令请求的范围，不因 --json 自动增加额外内容。
        acceptanceCases: []
      - name: 配置发现与只读检查
        body: |-
          CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

          只有 setup 创建项目配置。update 保留原文件，不按版本迁移或修复；不兼容输入须报告，不能静默当作未配置。必要配置引导不作为泛化成功装饰；stdout SHALL 交付请求数据，stderr SHALL 交付警告、错误及必要引导。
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
        body: 以下案例 SHALL 以命令本身的可观察结果判定使用隐私和格式诊断。
        acceptanceCases:
          - name: 首次在交互终端投影
            body: 用户全局配置不存在，未设置遥测退出选项，也非 CI。用户首次在交互终端对有效 Change 执行 `xirang expected`，得到正常投影；没有遥测提示，不生成匿名标识，不创建全局配置，不向 PostHog 发起 `command_executed` 请求。
          - name: 定位与原文分开取得
            body: "解析器只报告配置第 15 行附近出错时，CLI 保留该位置、原因、简短修复提示和模板获取方式。Agent 可按需查看第 10～20 行或完整文件。未闭合的 `hooks: [bad` 后的无关注释不充当错误来源。空文件或仅有空白时不虚构内容。Record 合并字段 decision 非法时不回显同一条目的无关 content。"
          - name: YAML 键的来源
            body: "配置的 `context` 用 `&policy` 锚定两行正文 `PRIVATE` 和 `second line`，`hooks` 下写 `*policy : [one]`。文本和 JSON 均报告未知 hook，消息和 `repair.field` 均不包含所引正文。直接写 `bad.hook` 时保留该完整键段。Record 和模型中同类未知键遵循相同规则。"
          - name: 提交者保留写回输入
            body: Agent 提交 stdin 或 Neovim 发送写回草稿，非法字节导致解码失败时，诊断指明 stdin 和已有可靠位置，原有持久化数据不变。调用者可从所留副本或草稿修复后重试。一次性管道未留副本时由调用者重新生成输入。
      - name: 按现行格式诊断制品
        body: |-
          CLI SHALL 对其实际读取并解析的 Agent 编写制品、Record 和配置按当前格式处理，不转换旧格式、批量重写或推测意图。适用于 Change Plan、四分区 Delta、正式及候选模型源、设计记录、项目及工具配置的共享读取路径；单项、批量、状态、校验及写操作前置读取遇同一格式错误时同等交付。仅在解析或格式校验报错时，CLI SHALL 给出实际来源、原因、解析器已有的可靠位置、取得对应现行模板的方式及以下简短提示。诊断不内联完整模板，不另写 Expected 格式说明。

          Repair the artifact using the current template, preserving the original intent. Ask the user only when the intended content cannot be reliably determined.

          文本与结构化 JSON 诊断均经 stderr。CLI SHALL 保留已有的可靠行列、字段路径或字节偏移等定位信息。没有可靠位置时报告实际错误，不猜测字段或伪造位置。诊断无需推导或回显最小原文片段，不得泄露无关内容。YAML 诊断以解析器可确认的原始输入结构为界。直接书写的字段名保留原始键段。别名用作键时，消息和字段路径等只展示可核实的来源位置、别名或所属字段，不展开所引正文。受控写入附合法入口用法。文件原件按权限读取，受管 Record 提供受控原件读取。stdin 原文由提交者保留，CLI 无须回显、暂存或提供重取能力。解码失败不得用替换字符冒充原文，写入失败保持既有数据不变。

          CLI SHALL 统一维护与当前格式同源的模板，允许按需获取。无法可靠判定具体类型时，给出可选模板的获取途径，不声称已确定类型。未发生解析的纯列举不新增解析。成功、合法待办、单纯缺文件、权限、引用、上下文变化或业务门禁失败不附格式修复材料。CLI 生成的内部状态不属于 Agent 源制品，不开放对 Quality 等内部文件的手改权限。

          全局工具配置无法解析时，向 stderr 明示问题、修复提示和全局 JSON 模板获取方式，读取时提供安全默认值，不把回退值写回损坏文件。项目 YAML 无法解析不返回伪造的有效值。
        acceptanceCases: []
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

          不包含替换型定制：`context`、`decomposition`、`reach` 保持为框架定制点。扩展不提供由 CLI 执行的程序；内置扩展与项目扩展能力相同，都只在 hook 点注入知识并由扩展名确定自己的配置命名空间。内部角色与制品不设 `.after` 点。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **hook 表。** 框架 SHALL 以代码中的一张 hook 表登记全部 hook 点；每个点登记名称、框架此时的保证与送达方式。生成、读取、文档与测试使用同一张表。点只用 `before` / `after` 两个词：

          | hook 点 | 框架此时保证 | 送达方式与位置 |
          |---|---|---|
          | `explore`、`propose`、`build`、`snack`、`apply`、`archive` 的 `.before` | 阶段已选定，尚未开始 | 读取指令：各阶段 skill 入口 |
          | `explore.self-review.before` | 即将进行 Design Summary 前的自查 | 读取指令：Explore Summary 门禁开头 |
          | `propose.self-review.before` | 即将进行收尾一致性检查 | 读取指令：Propose 收尾检查开头 |
          | `apply.self-review.before` | 即将委派任一 Review（full-change、提前部分审查、Opt 后 incremental、修正复审）前的保证检查 | 读取指令：委派前保证检查开头 |
          | `opt.before`、`seal.before` | 该 Quality 子阶段的前置条件已满足 | 读取指令：对应 reference 开头 |
          | `reviewer`、`optimizer`、`experimenter` 的 `.before` | 内部角色已接受委派 | 读取指令：角色说明入口 |
          | `proposal`、`design`、`tasks`、`semantic-delta` 的 `.before` | 即将编写该制品 | 读取指令：该制品的 artifact reference |
          | `explore.after`、`propose.after`、`snack.after` | 阶段到达完成点：Explore 交接 Propose、Propose 收尾状态输出之后、Snack 结束总结之前 | 读取指令：完成步骤 |
          | `apply.after` | Seal 已成功写入 | 随 `xirang quality seal` 成功输出携带 |
          | `build.after` | Candidate 已提升为正式模型 | 随 `xirang candidate promote` 成功输出携带 |
          | `archive.after` | 归档已成功，输出注明归档模式 | 随 `xirang archive` 成功输出携带 |

          读取指令按表中的入口交付：`explore/summary.md` 在 “Before a ready Summary:” 前及交接末尾；`propose/closing.md` 在完整收尾检查前及交接后；Snack 在结束总结前；`apply/implementation.md` 在委派前保证检查开头；`quality/optimization.md` 与 `quality/seal.md` 在标题后。修订由 Propose 入口读取 `propose.before`。返回探索入口读取 `explore.before`，不触发独立 Summary 的专用点。不在 `.xirang/hooks/` 写内容副本；config 与 setup 的引导指向 `.xirang/hooks.md`。

          **扩展声明与启用。** 项目配置的 `extensions` SHALL 按顺序列出启用的扩展：内置扩展按名称引用，项目扩展按目录路径引用。扩展目录含 `extension.yaml`，声明 `name` 与 `hooks`（hook 点 → 知识文件）；`name` 即扩展配置的顶层键，独立的 `configNamespace` 声明无效。扩展名 SHALL 不含点号 `.`。第三方扩展名须避开框架保留的配置根键（含退役根键）；声明检查须指出扩展名与冲突的前缀。内置 `git` 使用 `git.*`。单选 `git.isolation` 或与 `B.Demo` 一起选择时均返回内置隔离策略；`A.Demo`、`B.Demo` 可按各自扩展名查询。内置扩展随 CLI 发布，由 setup 安装到 `.xirang/extensions/<name>/`。项目配置的 `hooks` 是项目自身的内联内容：hook 点 → 字符串数组。

          **合并。** 同一 hook 点的内容 SHALL 先按 `extensions` 的列表顺序拼接各扩展的知识文件，再追加项目 `hooks` 中的内联内容；每段前加来源标题 `**Additional guidance from \`<source>\`:**`，`<source>` 为扩展名或 `project hooks`。内容只追加到内置指导之后，不替换内置指导；Philosophy 中不属于默认值的事项（已确认意图、用户授权、门禁、协议格式、角色写入边界与关键路径保证的可信证据）不因注入内容改变。`.before` 内容从该点起适用；需要先于后续工作完成的动作由注入内容自行写明。

          **送达。** 框架 SHALL 在每个显式读取点的登记位置固定生成一行 `Follow the output of \`xirang hooks --read <point>\`.`，不内嵌正文。读取时先验证启用扩展的声明及本点引用；失败非零退出，不输出部分指导，诊断指出 hook 点、扩展、相关路径与原因，并提示 Agent 告知用户。验证通过后按合并顺序输出，合法空点成功返回空。新增、修改与清空内容下次读取即生效，无须 update。随 CLI 输出携带的点只在对应命令成功时，于文本与 JSON 输出的 `hooks` 部分给出该点内容；命令失败或未完成新的状态转换时不给出。用户和 Agent SHALL 可随时通过 `hooks --read` 主动预览所有登记点，包括在 Seal、Candidate 提升、归档前分别读取 `apply.after`、`build.after`、`archive.after`。预览只显示指导，不执行操作或证明操作已完成；用户和 Agent 按约定使用内容，自动交付仍遵循登记时机。

          **查询与文档。** `xirang hooks` SHALL 列出 hook 表、已启用扩展及各点当前生效的来源。setup/update 由 hook 表生成 `.xirang/hooks.md`：按流程顺序列出各点名称、框架此时保证、送达位置或命令，给出各点先后关系的文字流程（如 `explore.before → explore.self-review.before → explore.after → propose.before → …`），以及 `hooks` 与 `extension.yaml` 的写法示例；静态点表与 CLI 一致，当前生效来源由运行时查询提供。

          **独立验证。** `xirang extensions check [内置扩展名或项目扩展目录]` SHALL 只读验证扩展：项目扩展始终按目录定位，声明名不作为目录别名；指定对象时检查该扩展，无须先启用；不带参数时检查项目已启用的扩展。检查声明格式、hook 点名及所有声明的知识文件是否可读，不执行文件内容。通过退出 0；失败非零退出并指出扩展、相关路径和原因。 此命令不是 update 的步骤，也不是读取 hook 的前置操作。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          下列情况 SHALL 按所列结果处理。

          | 情况 | 结果 |
          |---|---|
          | `xirang hooks --read` 的点不在 hook 表中 | 非零退出并列出有效 hook 点 |
          | 读取一个当前没有内容的合法点 | 输出为空，退出 0 |
          | `extensions` 列出的内置扩展名未知、项目扩展目录不存在，或 `extension.yaml` 无效 | `config check` 报错并指出扩展与原因；读取受影响的点非零退出，不静默跳过该扩展 |
          | 扩展声明的知识文件不存在或不可读 | 同上，诊断给出文件路径与扩展名 |
          | 某点由空变为有内容或相反 | 指令不变，下次读取返回当前内容 |
          | `quality seal`、`candidate promote` 或 `archive` 失败、被拒或只返回既有归档位置 | 输出不含 `hooks` 部分 |
          | 放弃归档成功 | 输出含 `archive.after` 内容并注明模式为 abandon，由注入内容决定是否执行 |
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 验证读取指令出现在每个登记的显式读取位置、合并顺序与来源，以及完成后内容只随成功输出送达。
        acceptanceCases:
          - name: 固定生成读取指令
            body: 项目 `hooks` 只有 `explore.before`、`propose.before`、`apply.before`、`reviewer.before` 与 `apply.after`，`extensions` 为空：update 后 Explore、Propose、Apply 入口与 Reviewer 角色说明各出现一行读取指令，返回探索入口也生成 explore.before 的读取指令，修订使用 Propose 入口；`apply.after` 不生成读取指令；其余显式读取位置同样有各自的指令，读取未配置的点返回空。
          - name: 扩展先于项目内容
            body: '`extensions: [git]`，项目 `hooks["apply.before"]` 为 ["先读实现边界"]：`xirang hooks --read apply.before` 先输出 `**Additional guidance from \`git\`:**` 及 Git 扩展的隔离内容，再输出 `**Additional guidance from \`project hooks\`:**` 与「先读实现边界」。'
          - name: 完成后内容只随成功输出
            body: '`hooks["apply.after"]` 有反思内容：Seal 被 CLI 拒绝时输出不含 `hooks`；随后 Seal 成功，输出的 `hooks` 部分给出该反思内容。'
          - name: 内容变化无需 update
            body: "`opt.before` 从空变为有内容、改写、再清空，全程不运行 update：同一条读取指令依次返回新增内容、新措辞和空输出。"
          - name: 未启用的扩展也可验证
            body: 项目未启用 `./demo`。指定该目录检查成功且不启用它；删除其声明的知识文件后再检查，非零退出并指出该路径。不带参数则不检查这个未启用的目录。
          - name: 未知点
            body: "`xirang hooks --read review.before`：非零退出，诊断列出有效 hook 点，其中包含 `apply.self-review.before`。"
          - name: 自查指导只在指定关口生效
            body: Explore 可在自查时要求子 Agent 执行具体检查，Propose 可追加项目特有的检查；Apply 可在送审前要求 exploratory-tester 从用户入口做端到端探索，或要求完整 typecheck 和 lint。这些规则不成为其他阶段的入口要求。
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
        body: Optimization SHALL 在实现通过独立 full-change Review 后默认启动干净上下文的只读检查；协调者不以自己的无需优化判断替代这次独立发现。主 Agent SHALL 按实现、完整审查证据及适用的获授权措辞澄清选择首次起点，不按写入先后选择；每次经 workspace opt-check 生成 Opt Context，受托方进入任一模式前独立复核，失败停止。实施只在明确授权后开始。后续 Opt 可基于累计优化状态，不强制每批取得新基线 Review。实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。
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
        body: Optimizer SHALL 独立读取 Semantic Model、Change、当前代码、已通过的基线 Review 及其 commit、委托范围、项目证据和既有 Opt opinions。在受托 checkout 开始任一模式前 SHALL 用委派的 Opt Context 运行 workspace opt-check 独立核对；失败停止并报告，不把实际起点误作结果。新探索使用 fresh context；恢复时主 Agent 确认旧写入者已停止后，由原 Opt 或接手者检查 Git history 与当前状态。Optimizer 不把主 Agent 的实现判断当作事实，也不依赖 Quality checkpoint。
        acceptanceCases: []
      - name: 交付结构化 Optimization 结论
        body: |-
          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

          inspection SHALL 报告机会、依据与预期收益、成本、风险、验证方案或停止依据；implementation 报告实际保留改动、收益及影响、行为保持依据、实际验证结果和证据位置、放弃与撤销原因、遗留问题及后续建议。每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

          交付不代表 Change 完成，协调者负责后续投入及必需独立 Review。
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
      - name: CLI 与运行时 Agent 的分工
        body: |-
          息壤 SHALL 在设计和实现 CLI 能力时，先判断运行时 Agent 能否利用已有信息与工具完成任务，再根据可核实的可靠性或效率收益判断程序化实现是否值得维护。CLI 提供可复现的事实、权威信息的获取途径和必要操作，负责适用的身份、权限、有效性、并发与原子写入保障。运行时 Agent 在授权范围内取得上下文、判断意图、选择方法并验证结果。原意或历史依据无法可靠确定时，保留原件并请用户裁决。

          验证 SHALL 区分程序保证与协作结果。程序保证以实际入口的可观察行为为准。交给 Agent 的判断以实际任务中能否取得所需信息、保留原意、完成任务或在依据不足时停下询问为准。评估效率时须计入工具调用、交互和返工。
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
      definition: Quality 是 Change Implementation 中以 commit 绑定的 Review、Opt 交付与 Seal 声明协调实现判断并控制进入 Closure 的阶段。它承载独立基线审查、默认独立机会检查、授权改进及保留改动的累计独立审查；主 Agent 负责投入和声明，Reviewer 独立判断，CLI 校验确定性前提与提交关联。它不负责代码恢复或工作区新鲜度判定。
    sections:
      - name: Review 通过后建立 Baseline
        body: Quality SHALL 在 Opt 或 Seal 前要求完整基线审查通过，CLI 检查存在 full-change PASS 仅是必要条件；主 Agent 核实所有必需维度和适用范围。意见逐条记录，不合并或等待整轮写入。Review opinion 绑定已提交且在审查期间 HEAD 不变的 Git commit；完整 Review 失败后的修正形成不同 Git commit，先通过针对修正的 `incremental` Review，再取得新的通过的 full-change Review。通过的完整 Review 是后续 Opt 的基线，不证明 Opt 以后的改动经过独立审查；纯措辞裁定按 `apply-quality-integration` 写入 clarification 时，首次 Opt 基线移到其澄清提交，clarification 不构成独立审查；Quality 不为 commit 保存代码恢复状态。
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

          Seal 前主 Agent SHALL 收齐所有已委派且仍有效的审查（包括提前部分审查），记录全部有效意见，依据实现、范围、Git 和验证证据判断并处理发现，完成必要修正、验证和复审。缺失或仍未知时不得 Seal。存在变更 Opt 时，CLI SHALL 要求对累计改动的非提前 full-change 或 incremental PASS，受审 commit 等于最后一次变更 Opt 的结果或为其 Git 后继，Seal 绑定该受审 commit。只读交付不能抹去此前义务。写入次序和 Git 祖先关系均不证明发现已解决。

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
        body: Quality SHALL 以每个 Change 唯一的 Git 跟踪 JSON 互斥、原子保留实施基线、各独立意见与范围、措辞澄清、Opt 意见或未做理由、当前 Seal。schemaVersion 只标识文件格式，旧格式拒绝并保留。实现版本依据 Git，不维护独立业务修订号、意见序号、轮次回执、委派清单或执行进度。不保存代码快照、恢复状态或原始测试输出。
        acceptanceCases: []
  element:quality-cli-gate:
    declaration:
      identity: quality-cli-gate
      kind: capability-specification
      parent: quality
      title: Quality CLI Gate
      definition: Quality CLI Gate 是对单一 Quality 记录的确定性操作能力。它核对 Review 上下文、提交关联、澄清、优化起点及 Seal 必要条件，提供状态与归档检查，不判定整轮审查或发现处置是否充分。
    sections:
      - name: 统一输出与诊断结构
        body: |-
          所有 xirang quality 子命令 SHALL 将请求的结果写入 stdout，将警告和错误写入 stderr。无必要结果的写入成功 SHALL 静默，不回显提交的完整 opinion、Opt 或 Seal，也不附 ok 或通用 allowedNextOperations。

          门槛或关联不满足 SHALL 以 exit 1 退出；输入形状非法 SHALL 以 exit 2 退出并使用 INVALID_INPUT。失败诊断 SHALL 保留稳定 code；适用的字段诊断 SHALL 包含 path、expected、actual 与 fix。--json 时 stderr SHALL 使用结构化 JSON。成功状态查询的待办缺口 SHALL 作为所请求的状态数据返回；命令执行失败不得伪装成空成功。

          缺少 Opt 后通过 Review、Git 祖先关联不满足、Seal 受审提交不匹配，以及 clarification 的基准、QUESTION、祖先、路径边界或 Opt 处置条件不满足时，SHALL 返回稳定的具体门禁诊断；不能判定 Git 关联时报告失败，不当作满足。字段输入、上下文或写入失败保留原件，不产生部分历史。
        acceptanceCases: []
      - name: 协议说明的单一来源与投影
        body: |-
          系统 SHALL 从实现使用的同一批协议常量和字段定义生成 Quality 命令帮助及 Apply 的 Quality 执行 references，覆盖 Review opinion、clarification、Opt disposition、Seal、commit 关联、最小合法 JSON 示例、Review Context、Opt Context 和失败诊断。不维护平行手写 schema 或旧方向指令；CLI 只校验上下文、JSON 结构、Git commit identity、声明的流程条件及关联，不运行测试或评分自然语言充分性。

          Quality 命令帮助 SHALL 只说明调用方式与输入要求：子命令、选项、输入 JSON 形状及最小合法示例、CLI 校验的流程条件与 commit 关联、Review Context 和 Opt Context、退出码与诊断 code；SHALL NOT 包含 Agent 何时发起 Review、如何处理裁定、并发冲突或失败后恢复等工作指导。Apply 的 Quality 执行 references SHALL 同时交付上述调用说明与工作指导。

          此帮助的内容限制 SHALL NOT 改写实际失败时已有的诊断。已有 Opt 处置而拒绝澄清时，运行时诊断保留不要重置 Opt 历史、回到适用 Review 路径的提示；`--help` 只说明拒绝条件，不复述该提示。

          Reviewer 工作面 SHALL 只投影 Reviewer 可交付的 reviewKind 与意见形状，不包含 clarification 或 basedOn。

          Archive 工作面 SHALL NOT 投影 Apply 专属的 Quality 执行或恢复 references。默认交付时，Archive SHALL 仅通过归档 CLI 消费已记录的有效 Seal；Seal 被拒绝时转达具体诊断并交回 Apply，不在 Archive 中执行或恢复 Quality。

          协议源 SHALL 统一生成工作区检查、上下文复核、Opinion 输入与记录示例；Reviewer 仅返回受托字段。Review reference 独占逐条记录规则；修正、提前审查和 Seal 指导引用相应职责而不复制判断清单。
        acceptanceCases: []
      - name: Scope and Non-goals
        body: quality 的 baseline、review、opt、seal、status SHALL 共用每个 Change 的 Quality JSON。CLI 校验格式、工作区与任务送审条件、Git 提交和可确定的必要关联；不运行测试、不修改任务、不判断用户授权、整轮完成、问题解决、澄清语义或优化价值。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **事务。** CLI SHALL 互斥重读并原子更新，不接受 revision、recordedRevision 或 --version，不在上下文隐藏版本要求。独立意见可逐条追加，Review、clarification 或 Opt 处置写入清除当前 Seal；失败不产生部分结果。

          **基线。** `xirang quality baseline "<change>"` SHALL 在当前 checkout 记录本 Change 的基线：`baseCommit`（当前 HEAD）、`branchName`（当前分支）与 `checkoutRoot`（checkout 根目录的绝对路径），作为 Quality JSON 的 `baseline` 对象写入；该写入沿用互斥原子写入，不清除 Seal。首次运行时检查当前 checkout 的未提交改动：本 Change 目录 `.xirang/changes/<name>/` 与绑定到本 Change 的 Record 视为 Change 本身，不计入；存在其他未提交改动时拒绝记录并列出这些路径，带 `--include-dirty` 时照常记录。基线已存在时再次运行 SHALL 只核对当前分支与 checkout 根目录是否与记录一致：一致则原样返回已记录基线；不一致则失败并给出记录值与当前值，不检查未提交改动，不覆盖基线。HEAD 为 detached 时拒绝记录。

          **Review。** 主 Agent 从实施检出提交每条原始 Opinion。CLI SHALL 在写入锁内核对写入者的实际 Git 工作树根及当前分支与本 Change 基线的 checkoutRoot 和 branchName 一致，任一不符则拒绝追加，原记录不变。输入只有一个 reviewContext（Change、根、实施基线、审查提交、类型和适用目标范围），scope 保留分配维度及适用审查对象，另有 PASS/FAIL、非空 summary、findings 字符串数组。CLI 对 full-change 或 incremental 内部复用 workspace review-check，在上下文指向的实际检出重核目标、基线、同一 HEAD、分支或 detached 资格、洁净及任务状态。只以受审提交为准，提前审查不要求已合入；不另传原始委派，不跟踪令牌。意见自身合法不能证明对应某次委派；同一提交的不同范围可分别 PASS、FAIL。无效委派不记为 FAIL。不按历史 FAIL、出现顺序、完整审查是否发起或别的分支进度拒收有效意见。

          **措辞澄清关联。** 同一命令 SHALL 接受主 Agent 写入的 `{reviewKind: "clarification", commit: B, basedOn: A, result: "PASS", summary, findings}`，表示 B 只是对已通过审查的 A 做措辞澄清。`basedOn` 只允许出现在 clarification 中且必须提供；clarification 的 result 只能为 PASS。写入时 CLI SHALL 逐条检查，任一条件不满足即拒绝写入：

          1. A 存在 full-change PASS，且该意见有以 `QUESTION [` 开头的 finding；
          2. A 是 B 的 Git 祖先，且 A 不等于 B；
          3. A 到 B 的提交树差异只允许本 Change 的 `.xirang/changes/<name>/` 目录内的改动，以及 `.xirang/records/<filename>` 下绑定当前 Change 的正式 Record 的新增或更新；重命名按删除旧路径与新增新路径分别判定；
          4. 当前记录尚无任何 Opt 处置（delivered 或 not_performed）。

          同一 A 上 MAY 写入多条 clarification。按所选 A 与实际澄清提交对应，不因其他独立意见进场而改绑。clarification 不是独立审查：它不能满足任何 Review 门禁或 Opt 后补审，也不能解决任何类别的 FAIL。

          **活动 Record 例外。** CLI SHALL 读取 A、B 的提交树，不使用工作区内容。B 中的例外路径必须是有效文件名、普通 Git 文件且内容为绑定当前 Change 的有效 Design Record；同路径在 A 中若存在也必须满足这些条件。删除 Record、改动其他 Change 或未绑定的 Record SHALL 被拒绝。

          **路径边界判定。** 路径检查 SHALL 以 Git 报告的仓库相对路径为准：从项目目录取得当前 Change 的仓库相对前缀（POSIX `/` 分隔），对 A 到 B 的每个变化路径按完整路径段比较是否位于该前缀之下，不以子串包含判断。Windows 与 POSIX 上对同一提交差异得出相同结论；与 Change 目录同名前缀的其他目录（如 `<name>-old/`）不属于本 Change。


          **Opt。** 调用方明确所选 reviewedCommit，须存在该提交的 full-change PASS。首批实际 baseCommit 为该提交或其适用澄清；同一依据已经澄清则从对应的澄清提交起步，多次连续澄清取该链的最终提交。后续承接真实交付的 resultCommit 或对其及后继取得通过审查的承接提交；同批逐条衔接。CLI 校验 opinionId 唯一、baseCommit 与 resultCommit 对象存在，保留 summary 与 findings。实际检查或实施均至少一条 delivered，等提交仅表示未改变交付；区分无机会与决定不做并记录理由。仅未运行可 not_performed 且理由非空，不能覆盖 delivered。选择与证据是否充分由主 Agent 负责。

          **Seal。** 必须有 full-change PASS、明确 Opt 处置、合法存在的 commit，canRun 与 testsExpectedToPass 均 true、testScope 与 assessment 非空。若有变更 Opt，累计交付链最后一个改变状态的 resultCommit 须有非提前 full-change 或 incremental PASS 关联：受审提交等于该结果或是其 Git 后继，Seal 绑定该受审提交。只读或无变更交付不新增也不冲销义务。无变更 Opt 时 CLI 不额外约束声明提交。仅检查必要关联，祖先关系不能证明发现已解决或受审范围充分。无需 Quality 单独提交，Seal 不比较 HEAD、工作区或运行测试。

          **状态。** 只读报告基线、各意见的提交、范围与结论概况、澄清关联、Opt 处置、必要门禁缺口及 Seal；--history 提供完整记录。缺记录如实报告。缺完整 PASS 或上述变更 Opt 的必要审查关联为 needs_review；否则缺有效处置或 Seal 为 needs_optimize；满足确定性条件且 Seal 提交有效为 all_done。不得按最后意见推定审查通过、FAIL 解除或整轮进度；status 不替代主 Agent 判断。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 输入、锁、上下文、Git 或业务检查失败 SHALL 拒绝且保留原文件。不得替代无法解析的完整 Git 对象 ID、猜测未知祖先关系或差异。不支持格式报 UNSUPPORTED_QUALITY_VERSION；不可解析记录及 supplemental 意见拒绝，不迁移。不以 .apply-isolation.json 推断基线。独立审查必须带唯一上下文；clarification 是主 Agent 关联，不接受 FAIL 或缺失 basedOn，其他类型不得带 basedOn。澄清的路径、QUESTION、祖先或 Opt 前提不成立时报告具体条件。实施基线不可在 detached、非 Git 或不同分支或 checkout 重建。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 按实际 Git 提交、上下文及业务关系判断，Windows 与 POSIX 结果一致。
        acceptanceCases:
          - name: 变更 Opt 缺少后审时拒绝 Seal
            body: Review①→Opt 修改②：缺少后审，拒绝 Seal。Review①→Opt 修改②→Review 通过③且提交关联正确：其他门禁满足时允许 Seal。
          - name: 顺序不判覆盖
            body: 同一 A 的完整性维度 PASS 和正确性 FAIL 分别保存。再写另一 PASS 不足以解决正确性问题；主 Agent 不能进入 Opt。CLI 不以最后一条结果充当整轮结论。
          - name: Opt 之间穿插 incremental 不影响 Opt 门禁
            body: full-change(A) PASS→Opt 交付 A→B→incremental(B) PASS→Opt 以 B 为 baseCommit 交付 B→C：被接受。
          - name: 只读交付不新增也不抹去后审义务
            body: Review①→Opt 只读检查②：不新增后审义务。Review①→Opt 修改②→Opt 只读检查③：仍须审查②。
          - name: 修正后的关联
            body: A 完整通过，优化交付 B，B 失败，修正 C 通过且覆盖该问题。C 为 B 后继，其他条件满足可 Seal(C)。晚到的 A 不能作为 B 的后审依据；与 B 无祖先关系的 C 也不行。
          - name: Seal 必须绑定后审提交
            body: Review(C) 通过后声明 Seal(D)：即使 D 存在，也不满足本次后审提交匹配，拒绝 Seal。仅 Quality 记录推进 HEAD 不要求把 Seal 改绑到新 HEAD。
          - name: 措辞澄清后从澄清提交开始首次 Opt
            body: 'full-change 对 A 为 PASS，findings 含 `QUESTION [quality / Business Logic: "交互调用"]`。B 是 A 的子提交，只改动 `.xirang/changes/demo/elements/quality.md` 与绑定 `demo` 的有效 `.xirang/records/demo.md`。写入 `{reviewKind: "clarification", commit: B, basedOn: A, result: "PASS"}` 被接受；随后 baseCommit 为 A 的首条 Opt 被拒绝，baseCommit 与 resultCommit 均为 B 的无改动交付被接受；Seal(B) 在其他门禁满足时被接受，不要求对 B 另做 full-change Review。'
          - name: 多次澄清以最新澄清提交为起点
            body: A 的 full-change PASS 含 QUESTION。依次写入 clarification(B, basedOn A) 与 clarification(C, basedOn A)，C 是 B 的后代且 A 到 C 只改动本 Change 目录。首条 Opt 以 B 为 baseCommit 被拒绝，以 C 为 baseCommit 被接受。
          - name: 澄清拒绝
            body: 缺 QUESTION、修改 src/core/quality/engine.ts 或 demo-old/tasks.md、B 等于 A 或非后代、已有 Opt 任一情形均拒绝，不改变记录。
          - name: 只接受提交树中绑定当前 Change 的 Record
            body: 对 Change `demo`，B 新增绑定 `demo` 的有效 Record，或更新 A 中已绑定 `demo` 的 Record，其他改动只在本 Change 目录内时可以写入澄清。若 B 改动了另一个 Change 的 Record、未绑定 Record、删除了 Record，或把 A 中属于他处的 Record 改绑为 `demo`，则拒绝且不写入；即使工作区另有同名且正确绑定的文件，结果仍不变。
          - name: 选定依据
            body: B 基于 A 澄清，另有 D 的完整 PASS。选 D 时核对 D；选择 A 时核实 B，不因 D 的写入次序改选。
          - name: 澄清不能替代 Opt 后补审
            body: clarification(B, basedOn A) 后，Opt 交付 B→C 且 C 不等于 B。只有 clarification 时 Seal(C) 被拒绝；对 C 取得 incremental 或 full-change PASS 后，Seal(C) 在其他门禁满足时被接受。
          - name: 不同平台对 Change 目录边界判定一致
            body: Change 名为 `demo`。在 Windows 上 Change 目录为 `.xirang\changes\demo`，Git 报告变化路径 `.xirang/changes/demo/tasks.md`：判定为本 Change 内；报告 `.xirang/changes/demo-old/tasks.md`：判定为本 Change 外。POSIX 上对同一提交差异得出相同结论。
          - name: 查询缺口
            body: A 完整通过，变更 Opt 交付 B。仅有旧 A 的 PASS 时 needs_review；B 的实际适用复审通过，缺 Seal 时 needs_optimize。--history 可读取各原始意见。
          - name: 记录前复查
            body: 受审快照 A 在返回后已移动到 B 或出现未提交 Delta，意见仍指 A，追加失败且历史不变。仅实施检出推进而独立 A 仍有效则可追加。
          - name: 原始意见只写入实施工作树
            body: M 为实施工作树。尚未合入的 B1 在独立 detached 工作树完成提前审查。从 M 的基线分支可追加 B1 的有效意见。从 B1、持有同一基线副本的其他工作树或 M 切换到的其他分支提交时，CLI 拒绝写入，原记录不变。
          - name: 旧版本记录保持原样
            body: Change 目录中存在 schemaVersion 为 4 的 Quality JSON：任一 quality 子命令返回 UNSUPPORTED_QUALITY_VERSION，文件内容逐字节不变。
          - name: 基线首次记录与恢复核对
            body: 在分支 `feat-x` 的 checkout `/repo` 中，工作区只有 `.xirang/changes/feat-x/` 与其绑定 Record 未提交：baseline 记录当前 HEAD、`feat-x` 与 `/repo`。随后切到 `main` 再运行：失败并给出 `feat-x` 与 `main`，基线不变；回到 `feat-x` 再运行：原样返回同一基线。
          - name: 其他未提交改动需要确认
            body: 首次运行 baseline 时另有未提交的 `src/a.ts`：拒绝并列出 `src/a.ts`；带 `--include-dirty` 重跑后记录基线，`src/a.ts` 内容不变。
  element:quality-execution-model:
    declaration:
      identity: quality-execution-model
      kind: element
      parent: quality
      title: Quality Execution Model
      definition: Quality Execution Model 定义 Apply 阶段 Quality 的 subagent-orchestrated 协作模型，独立承载主 Agent、按模式只读检查或授权实施的 Opt、只读 Reviewer 与确定性 CLI 的职责边界。主 Agent 负责范围、继续投入及最终验证判断，独立 Review 保留在 Reviewer；它不定义各角色具体评估方法或 CLI 输入形状。
    sections:
      - name: Quality 模板选择遵循执行模型
        body: |-
          系统 SHALL 对所有工具使用 subagent-orchestrated 模板骨架，通过显式 lookup 解析，不通过工具名称、路径或字符串模式推断支持能力，也不使用 current-agent-reread fallback。主 Agent 负责委托范围、越界处理、后续投入和最终风险验证，可读取代码与证据；Opt 独立读取，在 inspection 只读发现、在 implementation 执行授权组改进与局部测试，Reviewer 独立只读审查，CLI 负责确定性记录和门禁。主 Agent 不替代必需基线 Review 或基线缺陷修复的独立 Review。

          Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。
        acceptanceCases: []
  element:quality-orchestration:
    declaration:
      identity: quality-orchestration
      kind: element
      parent: quality
      title: Quality Orchestration
      definition: Quality Orchestration 是 Quality 的 Review、Opt 检查与授权实施及 Seal 提示协议，独立承载协调者的范围、等待、后续投入、Git 恢复、提交与最终声明编排。它区分实现、独立审查和确定性记录责任，供 Apply 与 Archive 共用；不替 Reviewer 作结论，不让 CLI 自主选择优化工作。
    sections:
      - name: Coordinator 角色声明
        body: |-
          Quality 提示词 SHALL 区分主 Agent、Optimizer、Reviewer 与 CLI：主 Agent 在委派前确保待审实现已提交且受托工作所需测试已运行通过，选择 `reviewKind` 与非冲突质量维度、处理输入错误和修正、核实委派对应、逐条记录并综合独立结论、决定 Opt 和最终 Seal；Reviewer 与 Optimizer 是携带完整息壤协议的 Xirang 子代理，自行取得所需的 Change、目标语义、证据与规则，其行为由各自协议规定，主 Agent 只按其制品 description 所列字段委派；CLI 只负责 上下文、opinion、Opt disposition、Seal 的确定性记录和门禁。主 Agent 和 Opt 的判断不能代替必需独立 Review。每次 Review 前所需测试指覆盖被审改动及其可能影响范围的测试；无法界定该影响时运行全量测试。

          面向当前执行者的提示词 SHALL 使用直接祈使或 you，不用 The main Agent 含混自指；内部角色指向另一协调角色时保留明确角色区别，不机械全局替换。
        acceptanceCases: []
      - name: 阶段模式标签
        body: |-
          quality 工作流提示词 SHALL 使用 mode label 标记主要阶段切换，以提示认知上下文切换。Mode label SHALL NOT 应用于 checkpoint 子状态；这些只是单一 `[Mode: Checkpoint]` 认知模式内的实现分支。

          - **主要阶段切换带有 mode label**

            - 工作流从证据准备切换到 reviewer 委派
            - step header SHALL 包含 `[Mode: Delegate Review]`
            - mode label SHALL 作为 step number 的前缀

          - **Checkpoint 子状态不单独使用 mode label**

            - 工作流处于 checkpoint 管理阶段
            - 单个 checkpoint 状态 SHALL NOT 获得独立 mode label
            - SHALL 在 `[Mode: Checkpoint]` section 内描述
        acceptanceCases: []
      - name: 显式 subagent delegation 指令
        body: 主 Agent SHALL 只按 Reviewer、Optimizer 制品 description 所列字段委派，字段即委派的全部内容；保证清单、字段之外的审查或优化指示，以及主 Agent 对证据的结论不进入委派。`incremental` 委派的审查对象为 Opt 后的累计工作、基线缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的已完成目标。可并行委派多个维度，但同轮委派 SHALL 分工不冲突、每个 `full-change` 维度覆盖整个累计 Change；委派前先通过实际受审检出的 review-check，委派持其上下文。主 Agent 将逐条记录指导集中在 Review reference；收到后核对原委派并原样独立写入，不合并或另传初始上下文。任何必需维度失败、缺失或未解决时不得据其他 PASS 进入 Opt。错误委派或 HEAD 变化交回重新委派，不写 FAIL opinion。
        acceptanceCases: []
      - name: Subagent 超时和等待规则
        body: |-
          受托子代理的等待 SHALL 由 common 的回合与授权规则承担，quality 提示词不另行重复：等待会唤醒本会话的受托子代理时结束回合，终止受托子代理须先取得用户同意；记录有效意见不等同于整轮完成，缺失或无效意见既不算 PASS 也不算 FAIL。息壤不设子代理默认等待预算；一次工具等待超时或仅经过一段时间，不构成失败，也不触发询问。有用户明确约定的提醒则遵守该约定。

          - **Subagent 未及时返回**

            - subagent 在预期时间内没有返回
            - coordinator SHALL NOT 将其视为失败
            - SHALL 继续等待
            - SHALL NOT 在收到结果前进入 payload 校验

          - **用户约定的提醒**

            - 用户明确要求「十分钟后告诉我」时，主 Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。
        acceptanceCases: []
      - name: Checkpoint 协议使用有序执行步骤
        body: 共享 reference SHALL 说明优化前独立 Review 和可恢复基线、按需中间保存、所需验证全部通过后的最终成功状态。失败可局部修正或撤销并保留可靠工作，不要求每方向 commit 或失败整批 reset/clean。恢复 SHALL 保留代码、commits/checkpoints、当前记录及全部历史；不能确认局部恢复则恢复可确认基线，再不能确认则停止。优化中断后 SHALL 在主 Agent 确认旧写入者已停止后核对原委托、最近进度与磁盘差异，默认继续同一委托；意外中断可能没有最终保存。记录 A 已完成而磁盘有半成品 B 时，检查 B 和相互影响后继续、修正或撤销，不直接判 B 完成或自动丢弃 A/B。未记录、未验证或过期证据需补查；归属或恢复可靠性不明时停止并交回主 Agent。只有主 Agent 主动开始新探索才建新委托。
        acceptanceCases: []
      - name: 语言一致性
        body: |-
          quality 工作流中新增或修改的 prompt text SHALL 使用与现有模板一致的语言。Mode label SHALL 使用 `[Mode: ...]` 形式。

          - **Mode label 使用固定形式**

            - quality prompt 被组装
            - 所有 mode label SHALL 以 `[Mode: <Label>]` 形式出现
        acceptanceCases: []
      - name: Git recovery 与 Seal 顺序
        body: |-
          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

          每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

          Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

          失败 Review 的修正 SHALL 形成新 Git commit，并按修正审查流程复审；基线缺陷修复必须经针对修复及影响的 incremental Review。每次 Opt 委派用 opt-check 产生上下文，不按写入次序选基线。Seal 前收齐所有仍有效的委派，记录全部有效意见并确认发现处理、修正、验证和复审完成。仅 Quality 记录提交推进 HEAD 不改变受评实现。通常 Seal 绑定满足验证与提交关联的受审 commit。纯措辞裁定满足 `apply-quality-integration` 定义的条件时，协调 Agent 提交 B 并写入 `basedOn` 为 A 的 clarification，再以 B 为首次 Opt 基线默认 inspection；原 full-change PASS 仍绑定 A，clarification 不计作独立审查。恢复或直接进入 Opt、Seal 时，以已记录的 clarification 与 Git 中的 B 及当前证据为据，不以理由文字或受审 A 替代；无法确定 B 或证据不适用时返回核验或审查，不写 Seal。Seal 不比较 HEAD/工作区或执行测试，Archive 只检查有效记录的 Seal commit 存在。
        acceptanceCases: []
      - name: 失败 full-change Review 后的修正审查
        body: |-
          full-change Review 失败、修正已提交且所需测试已运行后，主 Agent SHALL 先取得针对修正的 incremental Review，再取得 full-change Review：

          1. 续用给出失败意见的 Reviewer（每个失败维度各一）做 incremental Review，不新建 Reviewer，按其制品 description 所列字段委派，审查对象为所处理的 findings 及其所在 commit。Reviewer 按自身协议重读该 commit 到 HEAD 的差异，确认每条 finding 已解决且修正未破坏受影响行为；同一机制可达的其他情况按共享保证检查判断。
          2. 各独立意见以 `incremental` 记录在实际受审 commit 上。意见为 FAIL 时，修正后再次续用同一 Reviewer。
          3. incremental Review 通过后，委派新的 Reviewer 做 full-change Review，SHALL NOT 续用此前的 Reviewer。Seal 仍要求修正后新的 full-change Review 通过。
          4. 该 full-change Review 失败时，从第 1 步重复。
        acceptanceCases: []
  element:quality-writeback:
    declaration:
      identity: quality-writeback
      kind: capability-specification
      parent: quality
      title: Quality Writeback
      definition: Quality Writeback 以每个 Change 的单一受管 JSON 原子保存基线、独立意见、澄清、优化处置及 Seal，保留基于提交与范围的评估历史，不管理任务进度。
    sections:
      - name: Scope and Non-goals
        body: Quality SHALL 仅通过 CLI 原子维护每个 Change 的单一 Git 跟踪文件 .xirang/changes/<change>/.quality.json。实现历史与恢复由 Git 承担，不保存代码快照、manifest、执行进度、原始测试输出或平行日志。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          记录 SHALL 保留 schemaVersion 作为格式标识、Change 身份、实施基线、逐条独立 Review 与澄清历史、Opt 意见历史或未执行理由及单一当前 Seal。每条 Review 保留上下文、维度与对象、提交、结果、摘要及结构化 findings；CRITICAL 不一致由 Reviewer 报告证据和所需修正，主 Agent 判断并维护任务、提交修正并安排复审，CLI 不变更复选框或代判任务完成。Opt 以实际起止提交关联，空交付不覆盖既往义务。Seal 记录提交、可运行和预期通过声明、验证范围与评估。

          写入按 Change 互斥，在锁内重读、复核适用前提、合并追加，以同目录临时文件及原子 rename 替换。不同范围或提交的有效意见不相互覆盖，不因另一意见先写入而失效。没有业务修订号、意见序号、替代计数器、委派清单或轮次回执；历史依据 Git 与原始意见，不按完成或写入先后判断覆盖。Node.js path API 定位，Windows、macOS、Linux 同等保护。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 锁冲突、重查不符或提交写入失败 SHALL 保留原记录，不落部分意见；重试须从现有文件重核。已有交付不得用 not_performed 清除。不支持的格式拒绝并保留字节；缺 .quality.json 即无记录。不读取、迁移、轮换、改写或清除 .quality-state.json、.quality-log.jsonl、.quality-lock、.quality-evidence/ 或历史归档，保留既有忽略规则。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 以Quality Writeback 的实际输入与结果判定。
        acceptanceCases:
          - name: 交错提交
            body: A 派生 B1、B2、B3，在 B2 完成时从 B2 派生 C。按 B2、C、B1、B3 或其他顺序返回，四条有效意见都能追加。B3 PASS 不冲掉 B1 FAIL，B1 晚到也不能单凭顺序否定 C。
          - name: 互斥保护
            body: Windows 和 POSIX 两个写入者竞争，成功操作不丢失；冲突方重读后仍可追加独立有效意见，原子替换失败不留下半条意见。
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

          内置 reference SHALL 唯一物化于项目根 `.xirang/references/<组>/<名>.md`，源文件为安装包内 `guidance/references/<组>/<名>.md`，两者一一对应；各工具 skill 目录不保存副本。子目录本身表明由 Xirang 管理，文件名不带 `xirang-` 前缀；名称与所在组及职责一致，而不是沿用旧文件名。reference 按 Agent 当下正在做的事组织：阶段专属内容按阶段分组，跨阶段内容按动作分组，共 45 份：

          | 组 | reference |
          |---|---|
          | `artifacts/` | proposal、semantic-delta、design、tasks |
          | `model/` | context、authoring、business-specification、decomposition、decomposition-authoring |
          | `records/` | use、write、compile |
          | `explore/` | summary、return |
          | `propose/` | drafting、closing、revision |
          | `build/` | authoring、review、promotion |
          | `snack/` | reconcile |
          | `apply/` | partial-review、implementation、repeated-failure、output |
          | `quality/` | review、review-findings、correction-review、reach、open-ended-reach、optimization、optimization-failure、wording-clarification、seal、cli、recovery |
          | `testing/` | test-quality |
          | `debugging/` | diagnosis |
          | `implementation/` | coding、code-retirement、external-systems |
          | `experiments/` | routing |
          | `archive/` | abandon |
          | `configuration/` | use、edit |

          生成入口标明 project-root file，以项目根解析路径；skill、内部 Agent 制品、reference 与共享片段中的引用使用 POSIX 记法的 `.xirang/references/<组>/<名>.md`，物理定位经 Node.js path API 完成，Windows、macOS、Linux 上交付相同的子目录结构。内容与规范生成源一致，同一完整规则只在一个位置维护。

          同步 SHALL 逐文件覆盖清单内的受管文件，按需创建组子目录，不做目录级删除；清理只作用于显式登记及受管依据可确认的对象，不按名称模式猜测所有权。用户修改的受管文件按源模板重新交付，自定义方法和模板使用独立文件，留在 `.xirang/references/` 顶层或用户自选位置。

          此前平铺交付的 31 个 `.xirang/references/xirang-*.md` 文件名 SHALL 作为显式清理清单登记在同步器中。update 时，清单内文件仅在带有 Xirang 托管标记或内容与已登记的已知版本一致时删除；清单外文件、不满足受管依据的同名文件以及 `.xirang/references/` 顶层的用户文件一律保留。

          完整专项指导 SHALL 覆盖模型导航、语义写作及业务规格、结构分解及方法编写、证据与测试质量、外部系统、配置修改、Design Record、Quality 与恢复。Design Record 指导 SHALL 按动作分为三份：`records/use.md` 承载使用记录（读取、面向用户呈现、记录决定与 Summary 门禁），开始使用记录时以及 Propose、Build 进入时读取；`records/write.md` 承载写入记录（确认即记录、条目写入标准、写入协议），需要写入或修订记录时读取；`records/compile.md` 承载编译记录（Change 记录选择与绑定、写作规则），选择、绑定记录或把记录编入 Change 或 Candidate 时读取。Explore 不读取编译指导。把记录原名复制到 Candidate 的 `records/` 的规则仅 Build 使用，由 `build/review.md` 承载。共享语义写作指导规定当前状态、Declaration/Contract 边界、Section/Acceptance Case 与源意图忠实性；质量协作指导引用证据与测试质量指导，规定 Review 证据判定、角色委派、意见、Seal 与恢复。common 承载配置使用核心（context 读取与 hook 作用范围）；写制品才需要的配置规则由 `configuration/use.md` 承载，主 Agent 编写或修订受工作流管理的文档前读取；用户修改请求按需读取 `configuration/edit.md`。

          `testing/test-quality.md` SHALL 以 Evidence and Test Quality Guidance 为标题，作为证据与测试质量的唯一出处：承载什么算可信证据（对情况结果的观察，该情况失守时会显示出来）、默认以一次性检查验证而只在回归保护值得持续维护时新增持久测试，以及新增或修改持久测试时的品质原则与维护规则。其他 skill、内部 Agent 制品、reference 与共享片段引用它，不重复描述；路径不变，现有入口无需改动。

          `quality/correction-review.md` SHALL 承载 full-change Review 失败后修正的复审指导，在 full-change Review 失败后、复审修正前读取：续用给出失败意见的 Reviewer（每个失败维度一个）做针对修正的 incremental Review，按 description 字段指出所处理的 findings 及其所在 commit；独立重读差异和判断结果由 Reviewer 协议承担；incremental Review 通过后由新的 Reviewer 做 full-change Review，不续用先前 Reviewer；该 full-change Review 再次失败时重复该流程。

          `implementation/external-systems.md` SHALL 承载设计、实现或验证依赖项目控制之外系统（网站、第三方 API、浏览器或设备）的行为时的指导，由 Explore、Propose、Apply 与 Reviewer 共用。其唯一加载入口是 common 公共基础按需入口中的一行（Trigger：Design, implement or verify behavior that depends on an external system），各阶段 skill 与 `apply/implementation.md` 不另设触发；它与 common 的其他公共参考一同交付，不依赖是否安装某个阶段。内容包括：

          - 设计前摸清事实：确认依赖该系统的设计前，在真实环境实际走完整流程，记录页面或状态、跳转、实现要依赖的结构与网络请求；把 DOM、响应等真实样本保存在 Git 之外，并在设计记录或 Design Summary 中写明路径；未能观察到的状态列为明确未知项，写明 Apply 的处理方式：真实遇到时再采集，或保守地转交用户。
          - 夹具：夹具只验证给定已观察外部状态时项目自己控制的决定；由已采集的真实样本构造并在提交前脱敏，不凭猜测构造；不为无人观察到的外部行为（如设想的时序）构造夹具，按 open-ended coverage 设界。
          - 真实环境证据：关键路径保证依赖外部系统时，在真实环境验证，夹具结果不能替代；证据绑定其取得时的 commit 并存放在 Git 之外，因为真实日志可能含账号数据。只有需要用户本人身份、凭证或亲自在场的步骤才请用户配合，并一次提出，其余检查由 Agent 自行运行；取不到证据时报告证据缺口，不以夹具代替。

          `implementation/coding.md` SHALL 承载 Apply、Reviewer 与 Optimizer 共用的编码规则，在实现、审查或优化代码前读取：保证检查（从契约出发的行为检查标准）与代码设计（优先删除、标准库、平台原生能力、已安装依赖与直接表达；职责与控制流清晰、改动易局部化；各部分内聚，部分之间的必要依赖经显式、最小的共享机制，而非重复实现或分散修改同一代码；不强行拆开相互依赖的部分；只为当前实现的具体收益增加结构）。可测性、mock 边界与测试拆分只由 `testing/test-quality.md` 承载，不在此重复。

          `quality/open-ended-reach.md` SHALL 承载开放式保证边界的判据，由 Propose 与 `implementation/coding.md` 的保证检查引用，各自只追加本处的处理动作；它不放入可被项目 reach 配置整份替换的 `quality/reach.md`。

          `experiments/routing.md` SHALL 承载主 Agent 的实验路由：需要用户实时参与的实验由主 Agent 亲自执行，输出无论大小写入文件、只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 与 Apply 在需要实验时读取。

          `configuration/use.md` SHALL 承载写制品时的配置规则：proseLanguage 作用于新写或改写的自然语言并保留 canonical tokens、业务规格四个固定英文标题与 MODIFIED Section 的原标题；配置与指导不写入制品，除非它们独立描述目标的预期语义；复用已知的全局 context。制品 `.before` 内容由 `artifacts/<id>.md` 中的读取指令取得。

          默认结构分解指导 SHALL 交付为 `.xirang/references/model/decomposition.md`，可通过默认 decomposition 值解析读取，按领域概念、能力或用户目标形成任意深度结构，区分有语义边界的 Perspective 与仅呈现的 View，使用类型化 Relationships 表达跨视角联系，在 Kind 不足时扩展元模型；不限制 C4 或固定层数。用户显式项目方法优先，框架身份、父子精化、MECE、广度优先与确认纪律由共享语义写作/工作流承担。本项目方法保留 semantic-objects/realization 及 realization-process/collaboration-structure 维度，项目专属划分不成为所有项目默认要求。

          默认保证边界指导 SHALL 交付为 `.xirang/references/quality/reach.md`，是未配置 reach 时使用的公共参考，`--tools none` 时同样交付。它只规定保证覆盖哪些情况，不承载审查协议：覆盖用户与受支持环境能现实产生的情况，深度与失败后果相称；现实指用户或受支持环境在无意破坏程序时可预期产生；考虑保证依赖的每个受支持入口、输入来源与环境。四层依次为：主场景（每种预期用法、每个受支持入口、代表性合法输入）；常规变化（用户或输入来源可预期产生的空、边界与非法输入，用户可预期的重复或重排操作，各得正确结果或清楚错误）；常规失败（受支持环境常见的文件缺失或不可读、写入失败、网络错误、中断或部分完成，各留下正确或可恢复状态及清楚错误）；高后果（失败会丢失或损坏用户数据、泄露机密或破坏无关工作时，也覆盖上述情况中较少见但仍现实的变化）。项目通过 reach 指定自己的文件时整份替换默认文件。

          指导 SHALL 按实际工作需要读取，当前有效可用时复用，换项目、正文丢失或指导变化时重读；common 不预加载全部 references。业务规格写作前加载完整标准，Apply 仅消费 Contract 时不额外加载 4+N 编写规则。

          框架 SHALL NOT 交付提交说明模板。提交说明格式来自用户配置的 git.commitGuide；Git 隔离方法与归档后交付指导属于内置 Git 扩展，安装在 `.xirang/extensions/git/`，不属于 references。update 按受管依据删除此前交付的 `apply/isolation-*.md`、`archive/git-handoff.md` 与 `archive/commit-*.md`，保留用户文件。

          调试与代码退役 SHALL 分别按实际任务提供指导，不是连续的必经步骤。两份 reference 由 Apply 和 Reviewer 共用，入口只说明何时读取；常规新功能开发、预期的红灯及常规审查不预读。新功能开发中若出现需要调查的意外故障，转为按需读取调试指导。

          `debugging/diagnosis.md` SHALL 指导诊断者检查完整错误、失败输入和相关输出，在编辑前选择能区分候选原因的检查；沿错误数据追到首次违反契约的职责。拟在报错调用方加 guard、fallback 或特例时，先核对它是否负责容错；调用方有容错职责可在本地修，上游违约就修上游。单个调用方测试变绿不证明修对位置。偶发故障一次重跑通过只说明本次未复现；尽量保留失败输入、环境或事件时序，证据不足则说明缺口，不规定重试次数。

          `implementation/code-retirement.md` SHALL 以 Expected Semantic Model 为依据按职责而非整个文件判断去留。目标明确移除的承诺，其专用实现、入口和 fallback 随本次 Change 移除；不以迁移未完、未来退出条件或假想消费者保留旧行为。仍承担其他有效承诺的部分保留。内部旧路径无剩余职责且调用证据支持时可在范围内移除。已发布接口在仓库中无调用方，不证明外部无人依赖；当前 Change 已明确授权相应的不兼容变更则按授权执行，无须重复询问，否则先说明影响，由用户决定。读取条件为现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么。旧要求可能仍在 diff 未显示的位置被陈述：选择新旧要求会导致不同动作的场景，对按旧要求行事或按新要求行事的每个角色或组件，沿其实际入口追踪到它最终加载或运行的全部内容，对齐仍给出旧指令的位置，并验证该场景，而不只验证新路径。核查结论须以决定该场景结果的实际加载或运行内容为依据，未查到的部分作为证据缺口报告。

          移除功能承诺不授权迁移、覆盖或删除已有用户数据。Change 已明确约定数据处置的对象、范围与结果时按约定实现，无须重复询问；未约定就保持数据不动，只有因此无法实现目标时才提出缺口请用户裁决。

          `explore/return.md` SHALL 只由 Propose 或 Apply 需要设计探索的触发处直接加载。`propose/revision.md` 定义已有 Change 的修订策略。新装和更新都须从实际入口可达，按显式文件清单同步和清理受管指导，保护非受管文件。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          写入前 SHALL 校验全部 reference 文件名全局唯一及内容工具中立。文件名冲突须报告文件与来源且不写入；包含需专门转换的工具语法时报告 reference 与匹配内容，不写入该 reference。未登记用户文件保持原样，受管前缀本身不证明可删除。

          非法 Git 模板路径（绝对路径、.. 上溯、反斜杠或非字符串）SHALL 告警并省略覆盖，回退内置模板；合法路径在实际读取时不可用则报告读取问题，不假称指导已取得。配置选中的结构分解指导不可读时停止结构工作，不替换方法。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 唯一物理位置
            body: 不同工具生成的 skill 都用项目根标记指向 .xirang/references，同一指南只有一个项目级文件，skill 目录没有 references 副本。
          - name: 保护用户内容
            body: 存在自定义方法及用户模板：update 后原样保留；被编辑的受管 reference 按模板刷新，显式 decomposition 配置不被替换。
          - name: 默认和用户分解方法
            body: 默认方法文件可读并支持任意深度语义精化；配置其他合法方法路径时入口读取该路径，不用默认内容覆盖。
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
              至少配置一种 Agent 工具时，setup 或 update 交付全部 45 份分组 reference（含 `.xirang/references/debugging/diagnosis.md`、`.xirang/references/implementation/code-retirement.md`、`.xirang/references/implementation/external-systems.md`、`.xirang/references/quality/correction-review.md`、`.xirang/references/apply/implementation.md`、`.xirang/references/apply/repeated-failure.md`、`.xirang/references/implementation/coding.md`、`.xirang/references/quality/open-ended-reach.md`、`.xirang/references/experiments/routing.md` 与 `.xirang/references/configuration/use.md`）。Propose 起草阶段的指导位于 `.xirang/references/propose/drafting.md`，四分区差量写作指导位于 `.xirang/references/artifacts/semantic-delta.md`；`.xirang/references/` 顶层不再生成 `xirang-*.md` 受管文件。Windows 与 POSIX 上得到相同的组目录与文件名，生成正文中的引用均为 POSIX 记法。

              `xirang setup --tools none` 只交付 17 份公共参考（含默认结构分解指导、默认保证边界指导 `.xirang/references/quality/reach.md`、`.xirang/references/implementation/external-systems.md` 与 `.xirang/references/configuration/use.md`），不交付 Propose 等阶段专属参考（如 `quality/correction-review.md`），不安装任何工具 skill。无工具工作区的 update 不扩展交付范围。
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
        body: 普通 Apply 的所有目标与 Required Corrections 均完成或合法跳过后 SHALL 在 Opt 前执行 `full-change` Review；被审查实现 SHALL 先提交为 Git commit 且本次所需测试已由主 Agent 运行通过。在此之前，主 Agent 可对建立或影响关键路径保证的一组已完成目标发起可选的提前部分审查，以 `incremental` 委派并写入 Quality；它不替代本 Section 规定的任何 Review。full-change Review 不通过时，主 Agent SHALL 处理修正、形成新的修正 commit，先对修正执行 `incremental` Review，通过后再执行新的 full-change Review，直到 full-change Review 通过；修正流程以通过的 full-change Review 收口。Opt 后累计保留且尚未审查的变更 SHALL 在 Seal 前通过 full-change 或 incremental Review，主 Agent 按累计影响选择范围，可累计多批后审查或提前审查，不能以低风险免审；完整 Review 漏掉的既有 Change 缺陷经修复后 SHALL 执行针对缺陷修复及其影响的 `incremental` Review。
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
          Review SHALL 在受托质量维度内评估完整性、正确性、一致性、项目约束和必要清理。`full-change` 覆盖完整累计 Change；`incremental` 覆盖委托中指定的改动及其受影响行为，指定对象为 Opt 后的累计改动、完整 Review 漏掉的原有 Change 缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的一组已完成目标。审查失败 Review 后的修正时，incremental Review 确认每条所处理的 finding 已解决，修正代码及同一机制可达的其他代码没有类似问题，且修正未破坏受影响行为。按维度分工时，每位 `full-change` Reviewer 在自己的维度内仍审查完整 Change；委派覆盖不到完整 Change 时交回主 Agent 重新委派，不产生 FAIL opinion。主 Agent 逐条保留独立结论；缺失、失败或未解决的必需维度不允许整体验收。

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
          Review opinion SHALL 携带委派的唯一 Review Context、实际审查范围（维度与适用对象）、`result`、`summary` 与 `findings`。Reviewer 从 Change 基线中不可变的 `baseCommit` 与 HEAD 的提交树差异定位累计 Change。审查所在 checkout SHALL 在委派时干净：`git status --porcelain` 为空，唯一例外是基线实施 checkout 中本 Change 的 `.quality.json`；这项检查与检出资格由 `xirang workspace review-check` 确定性判定；Reviewer 读取的实现、运行的测试与 `xirang expected` 投影因此都对应所审提交。主 Agent 在审查期间还要继续修改项目时（Apply 中的提前部分审查），SHALL 让 Reviewer 在以所审提交新建的独立 detached 检出中审查；其他 Review 在实际 checkout 中进行，一轮全部意见返回前不改变该 checkout 的受审内容，仅允许本 Change 的 Quality 记录更新。送审前主 Agent SHALL 先提交被审工作及 Apply 准备时纳入基线的文件；仍有不属于本 Change 的未提交改动时停止并询问用户如何处理，不改用 detached 检出代替。主 Agent SHALL 在委派前于实际检出运行 review-check；未通过先处理并重查。Reviewer 启动和返回前独立复核；主 Agent 核对返回与委派对应后逐条提交，quality review 内部再检查同一上下文。变化或无效时不出具或写入意见，不改绑。以受审提交为准，所有修正均须处置；普通审查还须所有目标处置。提前审查仅选明确列出的已完成目标，允许其他目标待办，可在基线派生但未合入的独立干净 detached 检出上进行，实施可继续。只证明该提交与范围，必须验证并完整审查集成结果。只有通过的 `full-change` Review 才允许进入 Opt 或满足 Seal 的完整审查门禁。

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

          已确认的基线缺陷修复 SHALL 接受针对该修复及其影响的 incremental Review。incremental 意见只证明委托中指定的对象及其影响。Seal 前不得按到达先后或 Git 祖先关系判定缺陷解决。主 Agent SHALL 以覆盖该失败对象的 Review 解决 FAIL，不以针对其他对象的 incremental PASS 代替。后续意见绑定真实受审 commit。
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
          Reviewer SHALL 从主 Agent 提供的 Review Context 与选定的质量维度独立取证；`incremental` 指明委托的审查对象：选定的累计 Opt 工作、基线缺陷的修复、失败 Review 后的修正及其所处理的 findings，或 Apply 中途提前部分审查所选的一组目标。`projectRoot` 指向实际被审查的 checkout：通常为 Change 基线记录的 checkout，提前部分审查时也可以是固定在本 Change 基线派生而未必已合入的提交上的独立检出。`changeDir` 从该目录与 上下文中的 change 得出。Reviewer 在读取输入或切换目录前从启动目录持该上下文运行 `xirang workspace review-check`，取得基线 `baseCommit` 与待审 `head`，以 `git diff <baseCommit> HEAD --name-only` 定位累计 Change，以 HEAD 的已提交内容及必要的 Semantic Model、Change 与项目证据判断，不以未提交工作区内容、实现对话的结论或主 Agent 的判断替代证据。Reviewer SHALL 根据累计差异、相关 Semantic Model 关系、仓库搜索和 Section 关键词主动识别并读取相关实现与测试文件，包括未修改文件；每个判定相关的文件均在判断前读取。

          Reviewer 被续用于审查失败 Review 后的修正时，SHALL 重新读取失败意见所审 commit 到当前 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆。

          Reviewer SHALL 在返回前再次运行 `xirang workspace review-check`，要求返回的 `head` 与开始时相同。该检查失败（位置、reviewKind、基线、干净状态或检出资格不满足）即委派无效。输入、Git 基线或委派无效，或者审查期间 HEAD 变化时，停止并向主 Agent 报告原因，不生成 opinion；有效审查的结论仅适用于实际审查的 commit 和受托工作。

          Reviewer SHALL 独立核实当前契约覆盖的连续行为，对结论所依据的受审状态负责，不用历史意见替代当前证据。

          Reviewer SHALL 在诊断失败或检查修复是否只掩盖症状时读取 `.xirang/references/debugging/diagnosis.md`，即使测试已变绿；同一机制的受影响案例仍须独立核查并报告。核对 Change 与 Expected Semantic Model 后，若现有职责全部或部分不再属于其当前实现位置，读取 `.xirang/references/implementation/code-retirement.md`。即使提交没有触及应退役的旧位置，或对外行为不变，也适用。可达性和剩余职责是核查结果而非读取条件。Reviewer 独立核查旧职责是否退役、旧要求是否仍在 diff 之外的位置生效、数据处置是否越权；只报告证据，不修改实现。
        acceptanceCases: []
      - name: 交付结构化 Review 结论
        body: |-
          Reviewer SHALL 向主 Agent 交付包含 唯一 Review Context、受托维度及适用对象、`result`、自然语言 `summary` 与 `findings` 的 Review opinion。`full-change` 在受托质量维度内审查完整累计 Change；`incremental` 审查委托中指定的改动及受影响行为，指定对象为累计 Opt 改动、完整 Change Review 漏掉的原有 Change 缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的一组目标。各 Reviewer 独立交付，分别保留；Reviewer 不把自身或 Opt 的测试结果当作其他维度已审查的证明。阻塞问题和证据缺口交由主 Agent 处理。

          Reviewer SHALL 对意见的证据范围负责：先判定关键路径保证，再判定边界情况；审完受托范围内的全部保证，按失守机制报告所有失守或缺少证据的情况，写明每个机制确认失守、检查后成立与未能检查的部分；每个问题标明所违反的保证，说明预期、实际结果与可证明的原因，同一保证此前失守过时予以注明；根因未定时明确区分已证实的故障和待验证的假设。要求的行为缺少可信证据时报告 CRITICAL；仅缺持久测试不构成 CRITICAL，行为已有可信证据且持久测试明显能防止回归时报告 WARNING。措辞存在多种合理读法或保证边界为开放式时，以范围问题单独报告，交主 Agent 转用户裁定，不计为失守。证据类问题写明当前实现产生的结果、能穿过现有验证的合理回归及现有证据覆盖到哪一步。
        acceptanceCases: []
      - name: 保持只读且不修改项目与任务
        body: Reviewer SHALL 只读审查，不修改项目、Change 制品、`tasks.md`、Quality JSON、Checkpoint 或 Git history，也不创建或恢复代码状态。Reviewer SHALL NOT 执行有副作用的真实操作，如写入真实账号或触发外部验证；它审查主 Agent 提供的证据，只重跑无副作用的检查。可用工具不限制上述职责；发现问题只返回评估结果，后续修正与任务状态由主 Agent 负责。
        acceptanceCases: []
  element:reviewer-cleanliness:
    declaration:
      identity: reviewer-cleanliness
      kind: element
      parent: review
      title: Reviewer Cleanliness
      definition: Reviewer Cleanliness 定义 Review 对本次受托工作及其影响范围内必要清理的判断，关注重构残留、死 import、半迁移与未授权的行为变更；不把历史技术债或代码 TODO 标记本身作为清理目标，也不定义结构化计数器或文件归因清单。
    sections:
      - name: Cleanliness 维度定义
        body: Reviewer SHALL 检查本次受托工作及其影响中应清理而未清理的旧代码、由该 Change 引入的死 import 和半迁移状态；孤儿代码、死 import 和半迁移报告 CRITICAL。要求的行为不可触达时按 Correctness 判断；新引入的死代码按实际影响判断；无关的既有不可达代码不自动形成 finding。代码中的 TODO/FIXME/HACK 注释不单独触发清理或固定分级。
        acceptanceCases: []
      - name: 工具无关的检测策略
        body: Reviewer SHALL 自主选择项目可用的检索与分析工具取得清理证据，以最终已提交文件和相关调用方判断；不依赖 `tasks.md` 的文件清单、`evidenceFiles` 或固定的命令/启发式方法库。
        acceptanceCases: []
      - name: Cleanliness 与 Optimizer 的职责边界
        body: Review SHALL 判断受托工作及其影响是否完整、正确并完成必要清理；Optimization SHALL 在独立审查基线上选择和实施有实际收益且保持目标语义的改进。当前 Change 的真实正确性或清理缺陷不能作为可放弃优化：完整 Review 漏掉的既有 Change 缺陷经修复后 SHALL 对该缺陷修复与影响执行 `incremental` Review；Opt 引入的问题由主 Agent 处理，其他优化后 `incremental` Review 按实际风险安排。
        acceptanceCases: []
      - name: 规格外改动检测
        body: Reviewer SHALL 对累计 Change 差异中的行为改动与 goal、Delta Section 和 `design.md` 决定对照；没有任何一项为该行为改动提供依据时报告 CRITICAL。目标级 tasks 不列文件，某文件未被预列本身不构成越界；必要的共同辅助代码和相关调用方也纳入实际影响判断。
        acceptanceCases: []
  element:reviewer-protocol:
    declaration:
      identity: reviewer-protocol
      kind: element
      parent: review
      title: Reviewer Protocol
      definition: Reviewer Protocol 定义 Reviewer 角色与只读约束、commit-bound 输入合约、6 步验证协议、严重性阈值与证据标准、验证维度、结构化 Review opinion 输出合约及跨工具 skill 路径兼容。
    sections:
      - name: Reviewer 角色与硬约束
        body: "`xirang-reviewer` SHALL 独立检查受托质量维度内的最终已提交实现，逐项引用判断证据，不依赖实现对话的结论、Apply 的完成声明或主 Agent 的判断，不修改项目状态。生成的角色说明 SHALL 声明 Reviewer 的独立性而不声明 clean context；是否续用 Reviewer 由主 Agent 的委派指导决定；被续用审查修正时的审查要求由 Reviewer 协议承载。生成的 Role 起始段 SHALL 使用已确认的字面指令 `The main Agent supplies changeName, absolute projectRoot and reviewKind, plus any selected quality dimensions in the delegation. Derive changeDir from projectRoot and changeName.`；随后使用已确认的字面说明 `For every reviewKind, use the baseCommit-to-HEAD diff to identify the cumulative Change and committed HEAD contents as evidence. Full-change Review assesses the entire Change. Incremental Review assesses the assigned changes and their affected behavior: cumulative post-Opt changes, the repair of a Change defect missed by full-change Review, the corrections made after a failed Review, or a group of completed goals selected for early partial Review during Apply.`。Reviewer 可使用主 Agent 可用的工具，包括用户提供的检索工具，但工具能力不构成写入授权。Reviewer 不执行 Propose 已由 CLI 完成的 Expected Semantic Model 结构合法性复检；实现与已确认设计冲突时 SHALL 报 CRITICAL，不因代码注释解释偏离而降级。"
        acceptanceCases: []
      - name: Reviewer 输入合约
        body: |-
          生成的 description SHALL 只列 Review Context、适用的质量维度和受审对象、约束本次审查的用户裁决、不可复现证据的文件路径与提交。Role 不复述字段。委派字段遵循：

          Assign with only: the Review Context returned by `xirang workspace review-check`; assigned quality dimensions and review subject where applicable; user rulings that bound the Review; evidence it cannot reproduce, as file path and commit.

          从启动目录持上下文在读取输入或切换目录前以及返回前各运行 review-check。两次均需与委派一致；从 projectRoot 和 change 定位 Change，按 git diff <baseCommit> HEAD --name-only 导航，仅以受审 HEAD 的已提交内容作实现依据。提前部分审查允许未合入的基线后代，独立检出不能有任何改动；普通检出仅允许本 Change 的 Quality 文件未提交。错误 checkout、HEAD 变化、上下文失效、将局部对象当 full-change 均停止并报告，不返回 FAIL 或其他意见；一维度覆盖完整 Change 合法。生成的提示用统一检查而不复述脚本和条件：

          Before changing directories or reading Review inputs, run `xirang workspace review-check` with the supplied Review Context from the launch working directory. Repeat the check before returning. A failed check is a delegation error: report it to the main Agent and return no Review opinion.

          `incremental` 委派 SHALL 指明审查对象：所选的累计 Opt 工作、所审修复对应的基线缺陷、失败 Review 后的修正，或提前部分审查所选的目标。主 Agent 用已有标识或简短行为描述区分同一 HEAD 上的不同对象；Reviewer 自行定位提交中的实现并追踪影响。审查失败 Review 后的修正时，主 Agent 续用给出该失败意见的 Reviewer，审查对象为所处理的 findings 及其所在 commit；Reviewer 重新读取该 commit 到 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆，确认每条 finding 已解决且修正未破坏受影响行为。定向委派缺少对象或所指不清时，报告委派错误，请主 Agent 澄清，暂不返回意见。
        acceptanceCases: []
      - name: 6 步验证协议
        body: |-
          Reviewer SHALL 对 `full-change` 中每个 Delta Section、`incremental` 中受托对象（含提前部分审查所选目标）与受影响行为执行 Locate → Read → Analyze → Cite → Judge → Explain。`full-change` 的质量维度可分工，但每个受托维度均覆盖完整累计 Change。Reviewer SHALL 依累计差异、Semantic Model 关系、仓库搜索和 Section 关键词主动发现关联的实现与测试文件，在正面或负面判断前读取每个相关文件，包括未修改的调用方；不要求遍历全仓库所有文件。PASS 需要明确的可引用的最终状态证据；文件内容判断引用文件位置，缺失性判断引用搜索与空结果，不以 diff hunk 单独证明行为。

          Reviewer SHALL 先依据当前契约、受审提交及行为证据独立检查，形成当前判断后再核对相关历史意见及对应提交。`Recurs:` 仅引用 Quality 已记录的 Review 意见。某条 finding 涉及的保证在此前意见中失守过时，SHALL 在该 finding 中加入 `Recurs: <此前 commit>`，并说明证据支持的原因：修正不完整、此前已可见的遗漏、后来引入的回归或需求变化；不以历史意见充当检查清单或当前证据。Reviewer SHALL 在判断证据前取得项目的证据与测试质量指导；在本角色上下文已加载且仍现行时复用。
        acceptanceCases: []
      - name: 严重性阈值与证据标准
        body: |-
          Reviewer SHALL 从受托范围内的目标 Contract 及其 Acceptance Cases 独立确定当前提交的承诺，不以上游列项为界。分别报告已观察到的违约与证据不足；不另行交付一份保证清单。

          Reviewer SHALL 按证据与测试质量指导，以可观察行为与可信证据判断，而不以 Acceptance Case 与测试文件一一对应。要求的行为没有可信证据时报告 CRITICAL，意见为 FAIL；结果在显然的行为突变下仍不变的测试或检查不构成可信证据。仅缺少持久测试不构成 CRITICAL：行为已有可信证据且持久测试明显能防止回归时，在 `findings` 中报告 WARNING，允许意见为 PASS，并交主 Agent 和用户判断是否补测试。实现与目标行为矛盾、设计决定被违背或存在未由 goal、Delta Section、design 决定覆盖的 Change 行为改动时报告 CRITICAL。Reviewer SHALL 判断证据能否发现行为回归，而不以测试通过本身或目标复选框代替充分证据。证据类 finding SHALL 写明当前实现产生的结果、能穿过现有验证的合理回归，以及现有证据覆盖到哪一步。

          Reviewer SHALL 先判定关键路径保证（承载 Change 所交付改进的保证），再判定边界情况。保证边界外的情况不作为阻塞问题；顺带注意到时至多在 `findings` 中报告 WARNING。Reviewer SHALL NOT 执行有副作用的真实操作，如写入真实账号、触发短信验证或弹出打扰用户的窗口；它审查 Apply 提供的证据，只重跑无副作用的检查。依赖外部系统的关键路径保证缺少真实环境证据时报告证据缺口，不以夹具结果代替。

          措辞存在多种合理读法时，Reviewer SHALL 按明确承诺的读法判定，并把较宽读法以 QUESTION 报告；只有 QUESTION 时意见可为 PASS。明确承诺的情况缺少可信证据或被违反时仍为 CRITICAL，不得以 QUESTION 降级。保证边界按共享保证检查判定为开放式时，即使 Contract 或 design 决定明确承诺了该覆盖，Reviewer SHALL 以 QUESTION 提出有界读法并按其判定，不把有界读法之外的组合实例逐条报告为 CRITICAL；有界读法内的情况失守仍为 CRITICAL。

          Reviewer SHALL 对受托范围内的每项保证执行与 Apply 相同的保证检查；某一情况失守不结束对该保证或其他保证的检查。发现失守时，Reviewer SHALL 先找出使其失守的机制，在报告前检查该保证的保证边界内同一机制可能到达的其他情况；每个机制报告一条 finding，列出确认失守的情况、检查后成立的情况与未能检查的覆盖部分，不在复现第一个实例后停止。所有失守或缺少证据的机制都须报告。Reviewer 不取得 Apply 的自查清单，独立列出各项情况。对已确认偏差，Reviewer SHALL 说明契约要求、实际行为及证据支持的根因；原因不明时区分已知与未知，故障成立不要求根因已证实。

          - **同一机制的多个实例一次报告**
            - 导出只在 Candidate 页面按所选模型取数，Change 页面与深链恢复后的页面仍按正式模型导出
            - Reviewer 以一条 finding 列出这两种失守情况、检查后成立的 Formal 页面导出，以及未能检查的部分；不在本轮只报 Change 页面、留待下一轮再报深链
        acceptanceCases: []
      - name: 三个验证维度
        body: |-
          `xirang-reviewer` SHALL 依据受托工作检查 Completeness、Correctness、Coherence、Cleanliness 与最终项目状态对适用 Expected Semantic Model 语义的落实。`full-change` 检查所有目标级 goal 和 Required Correction；`incremental` 检查受托对象影响的目标、修正与语义；对象为失败 Review 后的修正时，确认每条所处理的 finding 已解决，修正代码及同一机制可达的其他代码没有类似问题，且修正未破坏受影响行为。仅有 tasks、没有 Delta Contracts 和 design 的 Change，完整 Review 检查目标完成情况并解释其他维度为何不适用。

          Correctness SHALL 比较目标行为、边界和可观察结果与最终实现、测试及其他可信证据；一项测试可覆盖多个 Acceptance Case，明确归为一次性验证的证据仍有效。需要删除时搜索符号、路径及引用，以搜索命令和空结果支持不存在判断；发现残留为 CRITICAL。行为保持目标 SHALL 检查相关测试能否发现行为回归，并在需要替换旧形态时核对旧形态已消失；新旧实现违背目标而并存是 CRITICAL。Coherence SHALL 检查 `design.md` 的决策与实现一致。Cleanliness SHALL 依本次受托工作及其影响检查必要清理。对齐检查 SHALL 将最终项目状态与 Contracts、Declarations、Relationships、Metamodel、Views 中适用的 Expected Semantic Model 语义对照，不重做层级循环等确定性结构校验。
        acceptanceCases: []
      - name: 结构化输出合约
        body: |-
          有效审查 SHALL 返回一条符合生成的 Review opinion schema 的 JSON 对象，仅含 唯一的 `reviewContext`、`scope`（受托维度和适用对象）、`result`（`PASS` 或 `FAIL`）、`summary` 字符串和 `findings` 字符串数组；模型对齐结论使用自然语言字段，不新增 `xirangAlignment`、`evidenceFiles` 或 `reviewId`。生成的 Output Contract SHALL 使用已确认的字面指令 `Return one JSON object matching the generated Review opinion schema below. Bind the opinion to the commit actually inspected and report any changes observed during assessment.`，在 schema 后说明 `Use result=PASS only when evidence supports the assigned work; otherwise use FAIL and state concrete findings.`；不重复其他章节已有的只读、引用与编排规则。只有受托工作有充分证据才可 PASS；否则 FAIL 并说明具体问题。输入或审查快照失效时向主 Agent 报告错误，不伪造有效意见或写入 Quality。

          每条 finding SHALL 以严重性和所违反的保证开头：`<严重性> [<Element identity> / <Section>: <具体保证>] — …`；保证来自 Change 的 `design.md` 决定时写作 `[design D<n>: <具体保证>]`。证据缺失或证据过弱的 finding 标注该证据应保护的保证。范围问题 SHALL 写作 `QUESTION [<Element identity> / <Section>: <原文摘录>] — …` 或 `QUESTION [design D<n>: <原文摘录>] — …`，写出各读法及按明确读法判定的结果。findings 以 CRITICAL、WARNING 或 QUESTION 开头。summary 不要求列出已检查的保证。

          - **按保证标注**
            - 快照路径经过符号链接
            - finding 写作 `CRITICAL [candidate-commands / Business Logic: provenance never passes through a symlink] — …`

          - **报告范围问题**
            - design D5 写“独立检出才可复现这组目标的自查依据”，未说明是否包含仓库本地 Git 属性覆盖
            - finding 写作 `QUESTION [design D5: 独立检出才可复现这组目标的自查依据] — 读法一：只含本组自查实际读取的已跟踪与未跟踪文件；读法二：还含仓库本地 Git 属性覆盖；按读法一已满足`，意见不因此 FAIL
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
          Reviewer SHALL 依据经 `xirang expected` 读取的目标语义、目标级 `tasks.md`、实际 commit 差异和可复现行为证据判断 Change 的实现范围与完成度：先取改动索引，再按受托范围取得所需对象的期望内容；只有索引报告零条目时才可判定 Change 没有语义 Delta。Reviewer 不依赖旧式 `Files`、`Verifies:`、`Preserves:` 或 nested `Checks`。Reviewer SHALL 自主定位相关实现与测试；不得仅因某个实际变更文件未在任务中预列而判定越界或未完成。目标 checkbox 不替代行为证据，目标未达到时 SHALL 给出基于 Contract 和项目证据的 Required Correction。

          - **实现文件未预列**
            - 某个实现文件未在目标级 tasks 中列出，但 commit 变更涉及该文件
            - Reviewer SHALL 对照 Change 目标、Contract 与证据判断是否相关，不因缺少旧式 Files 声明单独报错

          - **目标尚未实现**
            - 任务 checkbox 已完成，但目标语义缺少可信实现或验证证据
            - Reviewer SHALL 判定未通过并指出目标与证据缺口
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
          文本和 JSON SHALL 分别给出 Goals（goals）、Required Corrections（requiredCorrections）的 total、completed [x]、skipped [-]、remaining [ ]，不重复任务正文；子项不独立计数，无修正时四项为零。结构非法时报告缺口，不将部分解析当成成功。文本逐项列出精确绑定文件名，JSON records 每项仅 filename，无绑定省略；--no-records 只跳过清单，清单不参与推进判定，隔离前后可据此核对。

          --no-quality 独立保留制品、两组进度、非质量诊断及适用记录清单，不读取或评估 Quality、不输出其诊断，只返回 blocked 或 ready。默认按推进判定给出概况，历史用 quality status 查询。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 未选目标且无活动 Change 时 SHALL 以 0 返回有效空查询，文本明确无活动 Change，不带创建指令或成功回执，JSON 为 {"changes":[]}。已有活动 Change 但未选时非零退出，stderr 报 Missing required option --change 及可选项；显式不存在时报 Change '<name>' not found 并非零退出；--json 诊断结构化。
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
  element:tool-invocation-references:
    declaration:
      identity: tool-invocation-references
      kind: element
      parent: agent-tool-integration
      title: Tool Invocation References
      definition: Tool Invocation References 定义 workflow 引用在不同工具表面上的渲染规则：通过显式工具表面元数据渲染用户可调用 workflow 引用，缺少精确语法时使用中性 skill invocation 文案，不通过字符串猜测生成引用。
    sections:
      - name: Workflow 引用 SHALL 通过显式工具表面元数据渲染
        body: |-
          系统 SHALL 按 `workflowId` 识别共享清单中已登记的阶段，使用其显式 `skillDirName` 渲染工具 guidance 中的引用。阶段标识和交付名称各有一个来源，不另设同义阶段标识，不拼接或猜测 skill 名。只转换交付 skill 源中显式标记且阶段已登记的引用；未知阶段标记和普通文本原样保留。不为任意 Markdown 代码、转义或嵌套示例推断同形标记是否作为字面文字。

          对 `workflowId: archive`，实际交付名是 `xirang-archive-change`。Apply 在 Step 6、Seal 有效且只获 Apply 授权时，SHALL 使用同一份工具中立的归档指引：提示调用 `xirang-archive-change` skill，并保留可见的 `<change-name>` 参数；无须另列自然语言的归档入口。用户仍可直接通过自然语言请求 Archive。该指引不列工具专属快捷命令；其他 workflow 引用和 CLI 引导的渲染规则不受此限制。

          整份交付指令 SHALL 对动作、触发条件和阶段切换授权保持一致，参数在 Markdown 中可见，且提示能定位实际安装的 skill。未获得有效 Seal 时，CLI 拒绝默认归档，Change 保持活动。此保证不包含真实 Agent 在不同客户端、模型或会话中必然遵循。以 OpenCode 的 Propose 入口为例：孤立缺口留在当前阶段解决；需要较多设计工作时建议 Explore，不自动切换，交付文本渲染为 recommend the `xirang-explore` skill。

          Apply 的归档交接规则 SHALL 只在其输出步骤 reference `.xirang/references/apply/output.md` 中维护，Propose 的设计缺口交接规则 SHALL 只在其阶段 skill 中维护，二者以句子而非决策表表达；是否获得授权由 common 的用户权限与回合推进统一判断，其他交付指令只引用。Apply 无有效 Seal 时不宣布就绪、不开始默认归档；Seal 有效时，用户已请求归档（包括同一请求中）则按 Archive 的门禁交付，不要求再次授权，否则提示 `xirang-archive-change` skill 与 Change 名，不自行执行。Propose 的孤立缺口留在本阶段解决；需要可行性实验、方向重审或大幅重设计的缺口只建议 Explore，未决时不写依赖缺口的内容，进入 Explore 按 common 的阶段切换规则取得用户同意。
        acceptanceCases: []
      - name: 公共 skill 与阶段 skill 的定位
        body: |-
          系统 SHALL 通过显式登记的 skill 名称与工具路径元数据交付 common 与阶段 skills 的加载入口。Agent SHALL 使用所在工具已发现的 skill 位置，或生成面明确给出的路径读取指导，不猜测名称、目录或调用语法。common 路由使用显式阶段到 skill 的对应关系；阶段入口以显式 common 标识补齐依赖，已选阶段保持不变。

          精确用户调用语法存在时 SHALL 按工具元数据呈现；缺少时使用含明确 skill 名称的中性加载文案。自然语言表达阶段意图不要求用户再输入工具调用语法。生成路径 SHALL 使用 Node.js path API；内置 reference 引用仍明确以 project root 为基准。

          - **跨工具入口**：同一用户意图在各工具中定位对应 skill，补 common 后继续既定阶段。
          - **Windows 路径**：Windows、macOS、Linux 上按工具目录元数据解析文件，路径分隔符不改变依赖加载结果。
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

          CLI SHALL 按任务与处置规则校验整份文件的分组、编号、描述、字段、层级和状态，修正的引用和 Verify 分别可选，有引用时同样校验。无编号的分类修正、过深嵌套、关闭父项含待办、缺非空 Skip 且不能继承均定位报错，不兼容、不跳过或迁移。父项跳过时子项可继承；CLI 不推断授权、实际完成或证据。合法待办不报格式错误。修正与子项不补足目标的覆盖义务。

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
          - name: 不识别旧式修正
            body: "`- [ ] [code_fix] 描述` 和 `- [ ] [artifact_fix] 描述` 各自触发指向 tasks.md 对应行的格式诊断，附简短提示和当前模板的获取方式。Agent 可据此读取原行。合法 R1 无 Contract 或 Verify 仍通过格式检查。"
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
      definition: Workspace Commands 是基于 Change 实施基线与当前 Git 状态的只读查询。review-check 与 opt-check 分别生成和核对审查与优化上下文，changed-files 提供改动导航；不记录基线或意见，不评价实施结果。
    sections:
      - name: Scope and Non-goals
        body: workspace SHALL 以本 Change 的 Quality 基线提供只读的 review-check、opt-check 与 changed-files，不改项目、Quality 或 Git，不运行测试，不判断审查范围、授权或证据充分性。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **审查。** 委派前在实际检出执行 `xirang workspace review-check "<change>" --kind <full-change|incremental> --project-root "<root>"`。仅提前部分审查使用 `--kind incremental --early-partial --goals <goalIds...>`，必须显式提供非空选集。CLI SHALL 校验活动 Change、目录、审查类型和参数组合；从启动目录取得 checkout 根，与传入的绝对根路径按平台规范化后相等，不接受子目录冒充根。Quality 基线须属于该 Change，baseCommit 可解析；git status --porcelain --untracked-files=all 必须为空，仅实施检出可有本 Change 的 .quality.json 未提交。普通检出的分支与根须等于基线 branchName、checkoutRoot；提前部分审查须独立、干净、detached 且 HEAD 从该基线派生，不要求合入实施分支。

          任务以受审 HEAD 的 tasks.md 为准，校验整个文件的结构、父子状态和 Skip 自有或继承原因。全部修正及子项均须处置，不按目标关联过滤、不跨分支汇总。完整、常规修正增量和优化后审查要求全部普通目标均 [x] 或合法 [-]；提前部分仅要求选中目标存在且均 [x]，其余可待办。按形成协议无需任务文件的 implementation-first Change 不虚构任务，不能凭空选择目标；需要清单却缺失时失败。不勾选、不代替授权判断。

          成功返回 baseCommit、head 和唯一可传递的 Review Context（change、baseCommit、commit 即 head、实际绝对 projectRoot、reviewKind、earlyPartial 与适用 goals）。不接受调用方指定首次目标提交，不使用 token。凭上下文复查时重新求取并逐项核对，含同一 HEAD。quality review 在指定受审根内部复用该检查，并与写入目标的 Change、仓库和实施基线相核。追加原始意见还要求写入工作树的实际根目录与当前分支匹配基线记录的实施根目录与分支，不要求不同检出具备逐字相同的意见历史。

          **优化。** workspace opt-check 接受主 Agent 选择的 reviewedCommit，在基线实施 checkout 校验活动 Change、绝对根、分支、基线、同样的干净要求、指定提交的完整审查 PASS 及 HEAD 的优化起点关联；返回 Opt Context（change、projectRoot、baseCommit 为实施前基线、reviewedCommit 为所选完整审查提交、commit 为实际起点）。受托方在该检出持此上下文独立复核同一组条件。首次为所选通过提交或其有效措辞澄清，后续按已交付状态承接；不预填 resultCommit。

          **改动路径。** `xirang workspace changed-files "<change>"` SHALL 返回基线 commit 到 HEAD 的已提交改动路径与当前未提交改动路径的并集（仓库相对路径、去重），只返回路径，不返回 diff 内容；Change 缺少基线时失败并提示先记录基线。

          上述命令均支持 `--json`；Git 调用失败按命令错误报告，不伪造结果。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          下列情况 SHALL 按所列结果处理；三个命令均只读。

          | 情况 | 结果 |
          |---|---|
          | 在 worktree 方式的源目录对 full-change 运行 review-check | 根目录与基线 `checkoutRoot` 不同，委派错误 |
          | 实现 checkout 中除 `.quality.json` 外有未提交文件 | 委派错误，列出这些路径 |
          | 提前部分审查的独立检出中 `.quality.json` 有改动 | 委派错误（例外只适用于实现 checkout） |
          | `--early-partial` 但 HEAD 不是 detached，或 HEAD 未从基线派生 | 委派错误 |
          | Change 不存在、已归档或缺少基线 | 命令失败并说明原因 |
          | 任务、选集、上下文不符或复查时 HEAD 改变 | 定位字段或具体任务，检查失败，不签发有效委派结果 |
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
          - name: 提前审查选集
            body: G1、G2 [x]，G3 [ ]，G4 合法 [-]，全部修正已处置。独立 detached 检出通过 --kind incremental --early-partial --goals G1 G2，选 G3、G4 或不存在的目标失败；只要 G3 待办，普通送审也不通过。
          - name: 改动路径
            body: 基线之后提交了 `src/a.ts` 的修改，工作区另有未提交的 `src/b.ts`：`changed-files` 返回 `src/a.ts` 与 `src/b.ts`，不含基线之前已存在且未改动的文件。
          - name: 转移来的实现计入累计审查
            body: 源目录有用户确认纳入 Change 的 `carried.ts`。在新 worktree 记录分支、根目录和转移提交前的 HEAD，提交 `carried.ts`，再提交 `later.ts`；工作区干净时，`changed-files` 和 Reviewer 以 `review-check` 返回的基线到 HEAD 的 diff 均包含这两个文件。重跑 baseline 不移动起点，只列出 `later.ts` 不合格。
          - name: 修正不可遗漏
            body: 3/3 Goals 完成且修复已通过针对复审，R1“修复直接送审时遗漏的检查”或其子项仍待办时，完整送审和只选 G1、G2 均失败并定位缺口；核实、更新、提交并重新检查才可委派。
          - name: 分支隔离
            body: A 派生 B1、B2，均未合入。B1 的 G1 已完成且无待办修正。B2 失败使集成分支在委派前或审查中出现 R1 [ ]，不影响 B1 的委派、复核或写入；含该 R1 的提交不能送审。
          - name: 平台与优化
            body: Windows 盘符路径与 POSIX 原生绝对路径均按实际根比较，错误 worktree 失败。实施基线 A，完整通过 B，合法澄清 C，opt-check 分别返回 A、B、C；换到 D 后用原上下文检查失败。
  element:workspace-init:
    declaration:
      identity: workspace-init
      kind: capability-specification
      parent: workspace-init-update
      title: Workspace Init
      definition: Workspace Init 是 setup 建立或扩展息壤工作区的能力。它建立项目配置、changes、references 和所选工具的工作面，支持交互、非交互及跨平台安装；它不创建或修复正式模型，首次建模由后续 Build 或 Change 完成。
    sections:
      - name: Scope and Non-goals
        body: Workspace Init SHALL 通过 setup 创建可用工作区骨架、带说明的项目配置及所选工具工作面，并保留已有用户内容。安装成功只表示工作区就绪；setup 不收集项目定义，也不创建正式模型。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          新工作区 SHALL 建立项目配置、changes、changes/archive、references、内置扩展目录 `.xirang/extensions/git/`、由 hook 表生成的 `.xirang/hooks.md` 及所选工具工作面，不创建 `.xirang/model/`。交互和非交互安装都不询问或要求 Project Definition，不生成 `project.root` 或其他根、占位契约或任何 Kind，包括 `project`、`element`、`perspective`。首次项目语义由后续 Build 或 Change 写入。

          setup SHALL 为显式选择的工具交付 common、六个阶段 skills 和适用内部角色/共享 references。Project Build 使用 xirang-build，调用指导由工具适配按需提供，不在无必要结果的回执中重复整套 onboarding。所有路径使用平台 API，非交互场景要求显式合法 --tools。

          setup SHALL 创建带完整字段说明、功能性默认值和可选注释示例的项目配置，无 configVersion，definitionDepth 为 2，decomposition 为 .xirang/references/model/decomposition.md，extensions 为 [git]，git.isolation 为 ask；可选项不为介绍而启用。仅 setup 创建项目配置，其他命令不恢复缺失或损坏文件。

          已有工作区 SHALL 保留模型、配置及用户内容；有 .yml 时沿用，不另造 .yaml。保留用户明确 decomposition（包括 c4 或自定义路径），只在用户明确选择工具后刷新受管工作面，不把重跑 setup 当隐式配置迁移。

          完成后 SHALL 给出简短配置引导：实际位置、文档语言、项目背景与 hooks、已启用扩展、分解指导、实现隔离、Git 合并策略与归档后分支保留、提交说明指导，以及 config/config project/config check 入口。项目不是 Git 仓库时 SHALL 在 stderr 提示 Apply、Quality 与交付归档需要 Git，安装照常完成。可用英文；必要引导、警告与错误写 stderr，无其他请求结果时 stdout 为空，JSON 模式不混入请求数据流，不输出泛化成功装饰或全部生成路径。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 非法或缺少必需的非交互 tools 选择 SHALL 给出可操作诊断，不能猜测安装对象。已有模型与用户文件不因初始化被覆盖；配置文件存在时保留原内容，损坏文件交由用户或授权 Agent 处理。`--project-definition` 不是可接受的安装参数；显式传入时 SHALL 在任何工作区写入前非零退出，提示移除参数即可安装、项目定义留给 Build 或 Change，不忽略输入继续安装或声称定义已保存。路径分隔符不改变这些边界。发现需要迁移的非活动 workspace 时遵循明确名单和用户确认边界，不未经确认删除或部分移动。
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
            body: Windows、macOS、Linux 获得等价逻辑骨架与默认值；必要配置引导进入 stderr，无请求数据时 stdout 空，JSON 不混成功装饰。
          - name: 旧脚本携带项目定义
            body: 在新项目或已有项目中显式传 `--project-definition`：退出码非零，提示移除参数并在 Build 或 Change 中定义项目；不创建工作区，也不修改已有模型、配置或工具文件。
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
          setup SHALL 创建或保留 .xirang durable core、changes、references 和项目配置；新配置含 现行默认值及字段说明。首次安装不要求项目定义，不创建正式模型；已有模型、配置和用户内容保持，用户明确选择工具后刷新对应工作面。

          setup/update SHALL 交付固定六阶段 skills：propose、explore、apply、archive、build、snack，连同 common、适用内部角色及 references。工具检测和适配以显式元数据与受管 skills 为依据。非交互 setup 使用明确 supported --tools；跨平台操作使用路径 API。

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          受管工作面按当前模板同步，必要数据写 stdout，具体警告/错误和必要生效引导写 stderr，无必要结果的成功操作保持静默。受管清理按明确名单与所有权依据保留用户内容。对明确支持迁移的非活动 workspace，用户确认后完整移动到 .xirang/history/legacy-<timestamp>/ 并以 manifest 记录原始相对路径，运行时使用当前活动路径。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 无工作区的 update SHALL 失败并指引 setup，不创建部分 workspace。非交互 setup 缺少合法 tools 选择时报告可操作错误。项目配置缺失、损坏或不兼容时诊断，不自动恢复。用户拒绝非活动 workspace 迁移时 setup/update 失败，不删除或部分移动该目录。文件权限/写入错误须定位路径；用户文件不因名字相同而成为清理对象。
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
  identity:agent-exchange: null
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
