---
entity: decision-record
change: knowledge-acquisition
semanticModelFingerprint: 0efffe80d5219f166584ad541cd44e9c7e6b34f2d4a06c6e8dea7e69f9771f8f
baseCommit: 7923383e15d44bf460eea45d92f33eb67054cda0
---
schemaVersion: 5
context: change
entries:
  - identity: acquisition-scope
    nature: normative
    decision: accepted
    content: |
      此次讨论以 Semantic Model 已写清楚、规则归属合适为前提。纳入两种情况：
      1. 没有意识到需要某项依据，所以没有去找。
      2. 意识到了，但没有找到或没有读到。
      还要考察取得所需依据的成本。模型没写清楚或规则放错位置属于建模，不在本次范围内。保留项目配置中编写或修改提示词前先读写作原则的指引。
  - identity: applying-known-evidence
    nature: normative
    decision: excluded
    content: |
      第 4 种情况：已经辨识出依据适用于当前判断，却没有正确运用。用户认为这是模型问题，本次不处理。
  - identity: recognizing-relevance
    nature: normative
    decision: accepted
    content: |
      第 3 种情况：已经读到了依据，但没有辨识出它与当前判断的关系。只观察，暂不作为改进目标。研究第 1、2 种情况时，如果发现辨识困难与信息量、组织方式或呈现时机有明显关系，再单独评估是否纳入。
      辨识成本仍在范围内，包括最终辨识正确、但为此读了大量无关信息的情况。
  - identity: knowledge-sources
    nature: normative
    decision: accepted
    content: |
      只研究如何取得 Semantic Model 直接表达的承诺，以及它明确指向的规范中的适用要求。区分规范正文的来源与 Agent 找到它的途径。Change Plan、历史决定和实现等可以提供线索或其他依据，但本次不改进这些来源自身的获取方式。
  - identity: knowledge-sources-rationale
    nature: informative
    decision: accepted
    content: |
      用户说明：「因为change plan 历史决定这些会融入到semantic model的。」其中成为项目持续要求的部分，按 Semantic Model 中的承诺研究，不需要为此把查找历史材料本身纳入范围。
  - identity: knowledge-needed-for-a-judgment
    nature: normative
    decision: accepted
    content: |
      用「缺少这项知识，是否可能改变 Agent 的判断」来界定当前工作所需要的知识。针对给定的 Change，以要作的判断为单位，考察缺少哪项知识，会使原本不合适的选择看似合理。不以是否已经发生错误为前提。
  - identity: acquire-at-judgment-time
    nature: normative
    decision: accepted
    content: |
      知识获取应当围绕 Agent 当前需要作出的判断动态进行，而不是围绕一个 Change 预先确定一组需要读取的 Element。Change 可以提供初始范围和已有依据，但这个范围不能穷尽后续所需的知识。随着方案形成、成文、实施和验证，按新出现的判断补充依据，不要求 Explore 预读 Apply 将来可能需要的全部内容。
  - identity: explore-reading-granularity
    nature: normative
    decision: accepted
    content: |
      同时研究读取粒度。除发现、定位和复用所需知识外，也研究能否在不损害判断可靠性的前提下，减少取得完整 Contract 所产生的辨识负担。这不等于已决定取消现行完整读取要求。
  - identity: section-title-signal
    nature: informative
    decision: pending
    content: |
      用户观察：「同时其实现在的 section 标题就有一些信息量了感觉。」已决定用标题帮助发现所需依据。标题本身不足以排除其余正文，见 progressive-disclosure-wording。
  - identity: section-overview
    nature: normative
    decision: accepted
    content: |
      Section 标题像 Element 的 Definition 一样，成为 Agent 浏览 Semantic Model 时可以主动取得的一层信息。可以一次查看一个或几个相关 Element 的 Definition 和全部 Section 标题，先了解这些 Element 涉及哪些事情，发现原先没有想到的判断依据，再决定深入哪些部分。不要求每次读取都先经过这一层。
  - identity: dynamic-heading-expansion
    nature: normative
    decision: accepted
    content: |
      按动态展开的方向设计 Section 标题和示例标题的浏览方式。用户同意探索这一方向，尚未确定示例标题随 Section 标题一起出现还是另行展开。
  - identity: browsing-choices
    nature: informative
    decision: pending
    content: |
      用户说：「我感觉可以做正交处理，但是又担心太多功能导致agent不知道怎么用。」要厘清 Agent 在浏览模型时需要独立作出的选择，避免为选择获取方式付出过多成本。本次入口与选项范围见 retrieval-interface-scope。
  - identity: programmatic-reading-option
    nature: informative
    decision: pending
    content: |
      用户提出：「或者其实因为现在就是规范形式的md，其实完全可以转为编写codemode获取？」已确认 CLI 提供的程序化读写能力足够；除以 Project Root 为起点时直接提供完整根 Contract（见 outline-project-root-contract）外，本次没有充分证据支持为标题或正文的不同浏览方式另设检索选项，范围见 retrieval-interface-scope。
      在当前项目用 codemode 处理 `xirang arch query apply propose --contract --json` 的结果，按 Element 只保留 identity、Definition 和全部 Section 标题，可从 20,176 字符的 CLI 输出得到 875 字符的紧凑 JSON，不含示例标题。另对 candidate 和 arch-impact 查询的 Section 正文查「硬链接」，标题均未命中，正文命中 candidate 的「只读校验完整的 Candidate」。这些结果只验证能取得指定内容，不代表 Agent 会主动查找、能排除未展开部分或实际工作成本更低。
  - identity: programmable-knowledge-access
    nature: normative
    decision: accepted
    content: |
      息壤主要提供结构化、可编程的知识访问能力，只为高频且有明确收益的阅读方式提供专门的 CLI 支持，其他查询和信息组织尽量交给 Agent 自主完成。
  - identity: sufficient-evidence-for-current-judgment
    nature: normative
    decision: accepted
    content: |
      同意把读取充分性的要求从「必须取得完整的相关 Contract」转向「必须取得足以支撑当前判断的完整依据」。Contract 仍是完整规范的组织单位，不一定是每次获取知识的最小阅读单位。不能完整加载整个 Semantic Model 时，也要从当前目标出发取得完整依据。如何发现遗漏、判断何时须扩大阅读或取得完整 Contract，仍需讨论。
  - identity: discovery-without-adjacency
    nature: informative
    decision: pending
    content: |
      用户用实现模块举例：「我在尝试实现一个模块的时候，需要注意到什么内容？」指出 Relationship 已在动态维护一部分联系，并问：「在没有层级联系以及 Relationship 联系的时候，怎么去找到一个和当前可能有关系的内容？」用户想到语义检索、全集检索，并推测 Semantic Model 构建良好时这样可能足够。评估怎样从线索发现影响当前判断的承诺、如何判断已经充分。
  - identity: retrieval-focus
    nature: normative
    decision: accepted
    content: |
      本次 Explore 先研究知识检索，再在此基础上研究 Semantic Model 的动态维护与更新。第一部分单独评估现有知识检索能力是否足够，不预设结论。用户认为至少 CLI 提供的程序化读写能力已经足够。第二部分的范围见 retrieval-and-evolution-scope。
  - identity: retrieval-baseline
    nature: normative
    decision: accepted
    content: |
      以不依赖外部语义检索的环境作为知识检索能力的设计基线。基础能力依靠息壤 CLI、常规全文检索、程序化处理和 LLM 的理解能力；环境提供的语义检索等作为增强。用户说明外部依赖具体是什么并不确定。
  - identity: root-reading-role
    nature: normative
    decision: accepted
    content: |
      用户指出 Project Root 是一定需要阅读的 Element，在息壤中的定位类似于 AGENTS.md 所提供的全局提示。具体读取范围、适用的执行者与读取时机另行确定。
  - identity: model-as-skills
    nature: informative
    decision: accepted
    content: |
      用户说明 Skill 组仅为类比：Definition 描述一个 Element 对应的内容，类似 Skill 的描述，读者还可通过 Section 名称逐渐展开。这个类比本身不要求生成 skill 或另建一套结构。
  - identity: root-reading-roles
    nature: normative
    decision: accepted
    content: |
      Project Root 的完整语义由 Agent、Reviewer 和 Optimizer 在各自的独立上下文中、依据模型作出项目判断前取得。Experimenter 不要求必读。用户确认将 Apply 中的实现 Subagent 从必读范围中移出：既不强制读取默认总览，也不强制读取 Project Root 的完整语义，具体任务按 implementation-task-and-independent-judgment 处理。
  - identity: skill-like-knowledge-discovery
    nature: normative
    decision: accepted
    content: |
      把类似一组 skill 的知识发现与按需展开方式写入本次演进后的 Semantic Model，作为持续要求。Agent 从 Element 的 Definition 了解它涵盖什么，判断是否与当前工作有关，还可以通过 Section 标题逐渐展开，取得所需的具体依据。这里借用的是 skill 的发现与读取方式，不要求把 Element 生成为实际的 skill。Project Root 的完整读取要求见 root-reading-role 与 root-reading-roles。
  - identity: sufficiency-next
    nature: informative
    decision: pending
    content: |
      已确定充分性的评价参照、按需继续检索的条件和评价原则。第二部分已区分修订时须追查的实际关联影响、按维护策略主动审视的范围，以及后续读者按当前判断取得的依据，见 minimum-evolution-maintenance、model-revision-impact-as-a-whole 和 maintain-knowledge-discoverability。
  - identity: sufficiency-by-equivalence
    nature: normative
    decision: accepted
    content: |
      对于当前需要作出的判断，以完整的 Semantic Model 及其明确指向的适用规范为参照。取得的项目知识能提供同等的判断依据，保持该判断的边界不变，就算充分。比较的是哪些选择允许或须排除、必须满足的条件、须保留的保证和仍需确认的事项，不是最终恰好选了同一方案。区分这个评价标准与 Agent 在工作中凭什么可以停止调查。
  - identity: retrieval-and-evolution-scope
    nature: normative
    decision: accepted
    content: |
      第二部分研究怎样在每次 Change 中动态更新已有的良好 Semantic Model，保持整体建模质量，包括抽象、归属、层级、关系、语义完整性和可检索性，不限于维护与知识检索直接相关的内容。以新的项目意图评价更新后的模型：准确表达变化，保留仍然有效的意图。考察能否以合理的成本通过局部更新在多次演进中保持质量。两部分一起探索，不预先规定必须合为一个 Change。
  - identity: equivalence-and-cost
    nature: normative
    decision: accepted
    content: |
      在保持当前判断与依据完整 Semantic Model 作出的判断语义等价的前提下，尽可能降低获取、辨识和使用知识的成本。等价是双向的：完整模型不允许的选择，取得的知识也不会允许；完整模型允许的选择，取得的知识也不会额外排除。等价不要求取得完全相同的原文，也不能由此推出已取得的每一项信息都不可缺少。
  - identity: challenge-provisional-judgment
    nature: normative
    decision: accepted
    content: |
      知识检索保留充分性作为结果要求。主动寻找能够推翻当前判断的条件，是按需使用的调查方法，不是每次检索的必经流程。不要求每次停止检索前都另行反证或重新建立对整个涉及范围的认识。
      区分检索与方案求证：在推荐或采用方案前，仍要主动寻找可能推翻方案的约束和反例。区分项目要求是否允许与实践中能否做到，各自取得相应依据。
  - identity: challenge-provisional-judgment-rationale
    nature: informative
    decision: accepted
    content: |
      用户说明：「就好像现在提出一个方案之后其实就应该提出推翻的条件， 其实这里是一样的内容，只不过一个是semantic model这个主观要求类的，一个是实践起来这类客观因素导致的」。前者问项目意图允许什么、要求什么；后者问在实际条件下能否做到。实践中的可行性不能代替项目意图，模型允许也不证明实际可行。
  - identity: rediscover-stopping-conditions
    nature: informative
    decision: pending
    content: |
      用户带回另一会话的研究，建议保留依据充分的标准，优先让 Agent 自然发现项目有哪些知识，使投入随判断需要变化，通过模型维护摊薄重复检索的成本。用户转述：「一个真正优秀的知识系统，应该让 Agent 在绝大多数情况下不需要像侦探一样工作，却在确实需要调查的时候，为它提供成为一个好侦探的条件。」
      停止检索与求证方案的区别见 challenge-provisional-judgment 和 continue-on-knowledge-gap。如何通过动态维护改善知识获取见 maintain-knowledge-discoverability。
  - identity: discovery-and-evaluation-evidence
    nature: informative
    decision: pending
    content: |
      用户提供的研究线索：Vercel 的 Next.js 16 任务中，常驻的压缩文档索引附带优先查阅匹配版本文档的要求，任务表现优于单纯提供按需使用的 skill（https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals）。没有单独检验停止检索条件。Agent Retrieval Bench 的预算指标主要考察文件级内容触达，不直接衡量任务成败（https://arxiv.org/abs/2607.24882）。
      评价原则见 evaluation-of-knowledge-retrieval。在可比投入下按判断考察取得的必要依据，能否揭示拟议改进的收益和退步，仍要结合实际任务核实。
  - identity: continue-on-knowledge-gap
    nature: normative
    decision: accepted
    content: |
      以“什么情况下需要继续检索”代替额外的停止检查。已有依据足以支撑当前判断时可直接使用。已有知识不足以回答当前问题、判断依赖尚无依据的前提，或已发现可能实质改变判断而仍待核实的其他线索时，按需补充依据。由 Agent 选择调查方法，不把这些情况写成每次必须依次执行的步骤。
      仍缺决定性依据且无法合理取得时，限制结论的范围或明确指出缺口。不能把没有发现限制当作不存在限制。
  - identity: evaluation-of-knowledge-retrieval
    nature: normative
    decision: accepted
    content: |
      将知识检索的评价原则写入本次演进后的 Semantic Model，作为息壤持续评价自身知识检索能力的标准，供评价工作指导、模型组织方式或 CLI 能力等改进使用，不是要求每个使用息壤的项目执行的流程。不要求 Agent 为每次工作列判断清单、知识清单、覆盖率或停止理由。具体实验题目、样本数量、token 预算和评分方式由每次评价决定。
      结合用户目标、具体方案与完整 Semantic Model，独立确定当前情境下需要作出的判断，不限于被评价的 Agent 实际想到或对用户报告的判断。考察是否发现了所需判断、是否在需要时取得必要依据、是否遗漏会实质改变判断的约束。
      充分性是正确性要求，效率是优化目标，以实际成果检验改进是否有价值。比较整个任务的累计输入、输出与缓存、工具调用、交互轮次、耗时、补查和返工，核实成果是否符合项目意图、是否完成任务。不用加权总分使效率收益抵消决定性遗漏。
  - identity: improve-model-during-evolution
    nature: normative
    decision: accepted
    content: |
      动态维护采用 B：既要保持良好的 Semantic Model 不因 Change 而退化，也要让原本不够良好的模型能够借助日常 Change 逐渐改善。动态维护包含重新抽象，不能只修正文字、冲突或失效的引用。结合变化后的项目意图和实际发现，判断哪些抽象和内容需要调整。
  - identity: find-evolution-guidance
    nature: normative
    decision: accepted
    content: |
      动态维护的要求集中组织，便于后续维护，让 Agent 容易发现何时需要使用这些规则，并能一起查看、思考。用户原话：「动态维护的要求可以放到一起，方便后续维护这个内容， 也方便agent查看、思考到发现需要使用这个规则。」
  - identity: evolution-maintenance-range
    nature: normative
    decision: accepted
    content: |
      以下为息壤的默认维护策略，允许项目按 maintenance-policy-boundary 定制。动态维护应有可以确定的最小范围。在此基础上，由 Agent 结合具体 Change 动态评估需要修改的范围，可以涉及本次 Change 仅仅使用、原本不必修改的内容。不因仅仅使用了某项内容就一律修改，也不把最初要修改的 Element 当作维护上限。
      用户原话：「同时我roadmap中讨论是否需要扩大动态维护的范围到Change仅仅是使用到的内容，我觉得是可以让agent动态评估需要修改的范围，最小的范围应该能确定， 最大的就是具体分析了。」
  - identity: evolution-maintenance-limits
    nature: informative
    decision: pending
    content: |
      动态维护是 semantic-model 下独立的 Element，见 maintenance-is-an-element 和 maintenance-parent。框架要求与可替换的默认维护策略见 maintenance-policy-boundary，维护时一并取得项目分解指导，适用时机见 maintenance-requires-decomposition 和 maintenance-at-impact-decision。如何通过动态维护减少反复调查见 maintain-knowledge-discoverability。
  - identity: maintenance-of-used-elements
    nature: normative
    decision: accepted
    content: |
      默认维护策略：对于本次 Change 仅仅使用到、原本不需要修改的 Element，在不改变既有意图、收益与成本相称且没有额外风险的情况下，允许 Agent 在阶段授权内自主决定将改善纳入本次 Change，并在审阅时说明，不必每次事先询问用户。这改变了 Explore 对这类 Element 一律由用户决定是否纳入的要求。其他需要用户裁决或明确授权的事项仍按原有要求处理。项目可定制是否扩大到此类内容和如何权衡收益与成本，见 maintenance-policy-boundary。
      用户补充：「然后对于收益不明显的，可以审阅的时候询问用户是否做。」这类改善可以在审阅时提出，由用户决定是否做，不作为已获同意的修改。
  - identity: minimum-evolution-maintenance
    nature: normative
    decision: accepted
    content: |
      默认维护策略以「为实现本次改进本来就必须修改的整个 Element」作为主动审视建模质量的最小范围。先依据本次改进及其实际影响识别这些 Element，整体审视它们的语义与组织，按需重新抽象和改善。该主动审视范围允许项目替换，见 maintenance-policy-boundary。
      对维护产生的语义与结构影响必须追查并处理完整，不限制传播深度。因关联修订或自主改善而另外纳入的 Element，须保证修订后的整体完整性与一致性，不自动要求全面寻找其他改善机会。其他改善机会由 Agent 按适用的维护策略判断；默认策略对仅仅使用到的内容按 maintenance-of-used-elements 处理。区分核对整个 Element 的正确性与主动寻找整个 Element 的其他改善机会。
      例如，从 A、B 抽出共同规则后，C 对旧规则的引用或示例失效，就须一并处理。在 B 中碰到与本次抽象无关的另一项可以与 C 归并的规则，则不因修改 B 自动要求继续调查。Project Root 必读不意味着每次 Change 都要对它全面检查建模质量。
  - identity: reassess-abstractions-as-a-whole
    nature: normative
    decision: accepted
    content: |
      默认维护策略对重新抽象采用 B：主动重新审视，按需重新推导。在最小维护范围内，从当前完整的项目意图出发审视已有抽象。保留这样的思考视角：「如果这些意图是一次性给出的，现有的抽象和组织方式仍然合理吗？」不受意图到达次序和已有划分的限制。发现实际问题或有明确的改善机会时，再深入推导替代方案。可以沿用仍然合适的抽象，不要求每次独立重新推导或提交两份建模方案。项目可定制发现重新抽象机会的方法，见 maintenance-policy-boundary。
  - identity: build-as-rederivation-rationale
    nature: informative
    decision: accepted
    content: |
      用户说明选择这一方式的理由：「B 加上你说的即可。  因为我们有build可以完成局部的A」。A 指针对选定范围独立重新推导合适的抽象，再与现有模型比较。这里说的是为什么日常 Change 不必每次都这样做。
  - identity: maintenance-is-an-element
    nature: normative
    decision: accepted
    content: |
      把通过 Change 动态维护和改善 Semantic Model 作为独立的 Element 表达，使需要这项知识的读者可以直接找到并引用它。用户确认：「可以的一个独立的element」。
  - identity: maintenance-parent
    nature: normative
    decision: accepted
    content: |
      模型动态维护（model-maintenance）直接放在 semantic-model 之下，与模型构建（semantic-model-build）并列。共同的质量目标由 semantic-model 表达，共同的建模方法通过引用复用。随 Change 持续维护模型不是 Build 流程的一部分，不为两者再增加一层。
  - identity: configurable-model-maintenance
    nature: normative
    decision: accepted
    content: |
      动态维护采用可由项目配置选择的专项指导。像项目分解指导一样，息壤提供内置的默认指导，项目可以指定自己的动态维护方法，不限于在内置指导之外追加要求。用户原话：「像项目分解指导一样，允许配置自己的。因为动态维护本身就依赖于怎么分解。」
  - identity: maintenance-requires-decomposition
    nature: normative
    decision: accepted
    content: |
      采用 A：进行动态维护时一并取得项目选用的动态维护指导和分解指导。项目分解指导是动态维护的必备依据，判断现有抽象、概念边界和职责归属是否仍然合理时就需要它，不以已决定新增、移动或重组 Element 为前提。即使最终不调整层级也适用。用户原话：「yes，A是对的 ，维护依赖于分解。」
      同一执行者可以复用完整、仍然有效的指导，不要求重复读取。仅使用 Semantic Model 获取知识、不涉及维护判断时，不因此要求读取这两份指导。
  - identity: maintenance-policy-boundary
    nature: normative
    decision: accepted
    content: |
      用户选择 B：最小主动维护范围属于默认维护策略，允许项目定制。息壤提供内置的动态维护策略，项目可以用自己的方法整体替换。主动审视的范围可以扩大或缩小；如何发现重新抽象的机会、是否扩大到仅使用的 Element、如何权衡改善收益与维护成本，都属于可替换的默认策略。
      框架仍要求准确表达当前项目意图、保留仍然有效的承诺、完整处理实际产生的关联影响、遵守项目的分解方法以及用户授权和确认要求。定制主动审视的范围不减免对修订后整体完整性和一致性的核实。进行动态维护时取得两份指导的要求不因替换策略而取消。
      例如，项目可以规定对影响明确的局部修改只在本次涉及的机制内主动寻找改善机会，不必主动寻找整个 Element 中的其他改善机会；仍须核实修订后的完整性和一致性，并完整处理关联影响。
  - identity: maintenance-at-impact-decision
    nature: normative
    decision: accepted
    content: |
      在判断一个具体 Change 对已有 Semantic Model 的改动范围之前，就必须取得项目的动态维护指导和分解指导，即使最终判断不需要修改模型。取得指导与实际开展维护分开：依据项目选定的策略和本次 Change 确定维护范围，不先用默认策略决定是否需要读取项目策略。
      Explore 中开始判断具体演进方案对模型的影响、Propose 中确定或修订模型的改动范围、Snack 中从已有实现判断模型的改动范围时适用。已取得且仍完整有效的指导可以复用，不因阶段切换重复读取。询问已有概念或行为、单纯调查问题、Apply 中单纯依据模型实施，不因此触发。Build 构建或重建模型使用构建和分解指导，不适用日常维护策略。
      例如，keep-candidate-file-permissions 即使最终没有 Semantic Delta 内容，判断是否需要改变已有模型时也应取得两份指导。按策略判断后仍可以不修改模型。
  - identity: maintain-knowledge-discoverability
    nature: normative
    decision: accepted
    content: |
      默认动态维护策略把未来使用者的知识获取视角与重新抽象的视角结合起来：「如果一个不了解本次讨论和修改过程的 Agent，将来需要解决类似的问题，它能否从自己的工作目标出发，以合理的成本找到并辨识所需的全部依据？」
      主动利用实际工作中暴露的知识获取困难和可以合理预见的使用场景，判断困难是否源于建模，发现并评估改善机会。既审视已有内容，也审视本次新增或修改的内容。迁移规则时，除了保留承诺、核实引用，还要考虑原本依赖它的使用者能否自然发现它。
      不把一次关键词未命中、两个 Element 曾被同时使用或 Agent 对已取得依据的运用错误直接当作建模缺陷。不因此堆积同义词、建立没有语义依据的 Relationship 或在各使用处重复共同规则。不要求每次重跑 Agent 实验或记录每次检索路径。
  - identity: discoverability-for-change
    nature: informative
    decision: accepted
    content: |
      用户说明为什么模型组织还要从实际使用出发判断：「组织得好， 但是无从使用，那么就丢失Change的功能了。」
  - identity: single-change-in-order
    nature: normative
    decision: accepted
    content: |
      两项改进合为一个 Change，作为一个整体交付。改进目标一是使 Agent 能以合理成本取得当前判断的充分依据，改进目标二是使 Semantic Model 在持续演进中保持并改善建模质量。本次落实有明确先后：先知识获取，再动态维护。用户原话：「合并成为一个change，按照你说的有先后。」这是本次 Change 的落实次序，不是其他项目每次工作的固定步骤。
  - identity: combined-effect-scenario
    nature: informative
    decision: pending
    content: |
      连续评价的要求已确定，见 combined-effect-acceptance。一种可能的场景：一次 Change 将分散的规则重新抽象、归并并迁移后，另一个未参与讨论的 Agent 从不同工作入口面对一个新问题，能否在作出判断之前，从演进后的模型中找到共同规则及该入口特有的例外。讨论时用过正文引用的定义从 semantic-model 迁至 model-structure 后，从 arch-plan-remove 而不是 arch-impact 查找的例子，不限定实际题目。
  - identity: combined-effect-acceptance
    nature: normative
    decision: accepted
    content: |
      用户选择 B：本次 Change 除了分别评价两项改进，还要把跨两次工作的真实连续评价作为共同效果的必要验收依据。知识获取在已有模型上考察作出判断前取得的依据是否充分、有无遗漏及整体工作成本。动态维护考察面对意图变化，是否准确调整模型、保留仍有效的承诺并按需改善抽象、组织和知识可获取性。
      Agent A 完成一次模型演进；Agent B 在独立上下文中，使用 A 实际维护后的 Semantic Model 和正常工作入口，面对另一个相关但不同的问题。B 不参加 A 的讨论，不提供上次的检索路径，也不提前告诉它规则迁移到了哪里。考察 B 在判断前取得的依据、判断结果和工作成本。只检查组织和引用、只由 A 自己回读，或只用预先准备好的模型分别评价，不能代替连续评价。
      这是息壤本次改进的验收要求，不要求使用息壤的各项目每次 Change 都做这样的实验。
  - identity: retrieval-interface-scope
    nature: normative
    decision: accepted
    content: |
      用户确认 `xirang arch outline` 以 Project Root 为实际起点时直接提供完整根 Contract（outline-project-root-contract），支持通过 `--change <name>` 指定一个活动 Change 的 Expected Semantic Model（expected-model-overview）。在明确推迟独立查询优化后，用户再次确认「这两个保留。」本次知识获取方面的 CLI 改动限于这两项。保留总览已有的 `--relationships` 和 `--metamodel` 及其组合行为，不新增独立查询入口，见 defer-independent-query-cli。其余沿用 Agent 推导、用户未反对的范围：依据 programmable-knowledge-access 和已有能力，保留其他 `xirang arch` 和 `xirang expected` 的既有查询能力与默认输出；Section 标题、示例标题和正文由 Agent 按需程序化展开，不规定必须采用某一种展示组合，不增设专门的标题检索选项。此范围不排除本次为动态维护增加项目配置及相应的指导读取能力。
  - identity: cost-effectiveness-for-this-change
    nature: normative
    decision: accepted
    content: |
      用户选择 A：本次 Change 以可靠性为前提，追求成本效益。降低整体成本是需要持续追求并实际评价的优化目标，不是必须同时达成的硬性验收目标。相同可靠性下，优先选择整体成本更低的方案。可靠性明显提高时，可以接受与收益相称的成本增加。不强制要求累计 token 用量低于改进前。长期收益尚未得到验证时，如实说明，不把预期收益当作已经取得的收益。
  - identity: separate-acceptance-references
    nature: normative
    decision: accepted
    content: |
      Agent 推导、用户未反对：评价 A 的维护以演进后的完整项目意图为参照，评价 B 的知识获取以 B 实际可用的完整模型及其明确指向的适用规范为参照，评价共同效果则回到用户意图和实际工作成果。不能把 A 的产物当成整个实验的标准答案。例如，A 归并共同规则时漏掉仍然有效的例外，B 即使取得了该模型所能提供的全部相关依据，维护和共同效果仍然不合格，不由此认定 B 漏读了模型中的承诺。
  - identity: model-context-opening-feedback
    nature: normative
    decision: accepted
    content: |
      对 guidance/references/model/context.md 开头的修改，保留原文「The Semantic Model」，这里不加 current；不在这里增加刚才拟议的那句 Project Root 必读指令。用户原话：「The **current** Semantic Model 这里不用加current，这里没有歧义。  增加的这一句不用增加，在arch outline中强制完整的project root的contract即可。」
  - identity: outline-project-root-contract
    nature: normative
    decision: accepted
    content: |
      用户选择前者：xirang arch outline 仅在总览实际以 Project Root 为起点时，直接提供该 Project Root 的完整 Contract，不需要另一次查询。以实际起点判断，不以是否显式给出 identity 或深度为准；展开非根分支时不附带 Project Root Contract。
      例如，在息壤自身，xirang arch outline、xirang arch outline --depth 0、xirang arch outline --all、xirang arch outline project.root 都提供完整根 Contract；xirang arch outline model-reading 和 xirang arch outline apply 不提供。project.root 只是本项目的根标识。
      Agent 推导、用户未反对：文本、Markdown 与 JSON 同样提供这些内容，不增加开关。根 Element 没有 Contract 时不虚构正文，空模型保持原有行为。
  - identity: implementation-task-and-independent-judgment
    nature: normative
    decision: accepted
    content: |
      Apply 中的实现 Subagent 落实 Agent 已经明确的具体任务。Agent 负责提供完成任务所需的背景、约束和判断结果。实现 Subagent 按实际需要补充知识，可以查询 Semantic Model，无须重新建立对整个项目的认识。遇到任务描述不足以确定项目应有行为的情况，可以向 Agent 反馈，不自行猜测。
  - identity: implementation-context-rationale
    nature: informative
    decision: accepted
    content: |
      用户先前说：「这里的话，Agent、Reviewer、Apply 中的实现 Subagent、Optimizer 这几个 Subagent。至于 Experimenter，就不太需要了。」随后针对实现 Subagent 补充：「我觉得实现subagent可能不需要，因为agent分配的时候此时应该是分配直接的任务，semantic model的理解已经在agent的上下文了，就足够了。」经明确询问，用户确认实现 Subagent 不必强制读取默认总览或 Project Root 的完整语义。
  - identity: default-overview-by-role
    nature: normative
    decision: accepted
    content: |
      用户确认完整默认总览（含 Project Root Contract）的读取范围：Agent、Reviewer、Optimizer 必读；Apply 中的实现 Subagent 和 Experimenter 按需。前三者各自在独立上下文中、依据模型作出项目判断前掌握完整默认总览，不仅是根的内容；同一执行者可以复用已经完整取得且仍然有效的内容。默认总览是按项目的默认深度展开，不要求读取全部层级或所有 Element 的 Contract。无模型语义内容时沿用有效空结果。
  - identity: overview-to-support-independent-judgment
    nature: informative
    decision: accepted
    content: |
      Reviewer 和 Optimizer 要独立发现 Agent 可能没有考虑到的问题。以本次总览改动为例，context-design-principles 的 Definition 在当前默认总览中明确说明它适用于 CLI 输出；只看 Project Root 的 Contract 和 arch-outline 的影响分析结果，并不能直接见到这条线索。完整默认总览让独立执行者在决定查什么之前先看到可用的项目知识。
  - identity: expected-model-overview
    nature: normative
    decision: accepted
    content: |
      用户确认：用 `xirang arch outline --change <name>` 选择指定活动 Change 的 Expected Semantic Model。不指定 `--change` 时仍然只读取 current Semantic Model，不因存在活动 Change 而自动切换。这改变 `arch-outline`、`model-reading` 中总览一律不读取活动 Change 的约束。
      两种来源使用相同的总览规则，包括默认深度、分支展开、以 Project Root 为实际起点时提供根的完整 Contract，以及输出格式。指定 Change 时明确标明来源；无法取得有效的 Expected Semantic Model 时报告错误，不回退到 current Semantic Model。按当前判断选择适用的模型，不要求每个执行者都固定读取两份总览。`xirang expected <change>` 仍默认提供改动索引。
  - identity: expected-overview-rationale
    nature: informative
    decision: accepted
    content: |
      改动索引回答「这次改变了什么」，总览回答「演进后的项目是什么」。Apply、Reviewer、Optimizer 依据预期内容判断时，旧总览可能给出不同的项目认知。默认总览已是多类执行者的必读内容，直接选择来源避免每个独立上下文自行处理快照；`xirang arch plan-remove` 已以 `--change <name>` 指定活动 Change。
      重放 `semantic-model-quality`：用提交 3002eb6e5 的基准和活动 Change，现有 CLI 导出的有效预期模型经相同总览投影，与交付提交 f27cee566 的默认层级、Definition 和另取的根 Contract 一致。虽无层级变化，交付前的 8 个可见 Definition 中 `realization`、`semantic-model` 两个不同，根的 10 个 Section 中「以用户意图驱动项目演进」也不同。这证明该样本的投影可复用，未测 Agent 的实际行为收益。
  - identity: outline-kind-selection
    nature: normative
    decision: accepted
    content: |
      本次保持 `xirang arch outline` 的 Kind 呈现规则：默认不显示任何 Element 的 Kind，Project Root 也不例外；显式指定 `--metamodel` 时仍标出显示范围内各 Element 的 Kind。不新增 `--kinds`。以 Project Root 为起点时提供完整的根 Contract，不要求为此额外取得 Kind。完整读取默认总览不等于逐项读取完整的 Element Declaration。
      用户对后续分离方案的选择：「通过arch query获取吧。 kind目前来看作用不明显了。」需要时通过 `xirang arch query` 取得 current Semantic Model 中指定 Element 的 Kind，可按 identity 批量查询。移除 `--metamodel` 后不另设显示开关的方案随独立查询一起推迟。
  - identity: outline-kind-value
    nature: informative
    decision: accepted
    content: |
      用户认为默认呈现 Kind 的信息增量不大：「呈现project root的kind，或者说呈现kind好像没有太多的信息增量吧？ 我觉得不用。」
  - identity: model-context-directory-term
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/references/model/context.md:5` 的首句由「Resolve the absolute Project Root.」改为「Resolve the absolute path to the project root directory.」这里指文件系统中的项目根目录，Project Root 指 Semantic Model 的最高层 Element。其余沿用 model-context-opening-feedback。
  - identity: equivalent-terminology-corrections
    nature: normative
    decision: accepted
    content: |
      用户说明：「跟这个一样的修改后续就直接修改就行。」本次 Change 范围内，与项目根目录这一处同类、只纠正明确的术语误用而不改变原意或行为的修改，后续直接处理，不逐处请用户确认。涉及实质要求或主要提示词表达的改动仍按原有确认要求处理。
  - identity: outline-instruction-without-role-check
    nature: normative
    decision: accepted
    content: |
      `guidance/references/model/context.md` 的总览指导直接说明怎样读取，不增加要求读者先判断自己是 Agent、Reviewer 还是 Optimizer 的段落。保持简短，由入口决定谁需要取得这份指导。用户原话：「感觉你新增的这段话不用，因为都已经读到了这个了，就不用根据什么身份，直接读就可以了。  可以精简很多的。」
  - identity: outline-instruction-wording
    nature: normative
    decision: accepted
    content: |
      用户确认在第二处定稿基础上补入复用条件（第十一处）。`guidance/references/model/context.md:9` 将「Use `xirang arch outline` to see what the project consists of.」替换为：

      Reuse the default outline of the applicable model if it is complete and up to date in your context. Otherwise, run `xirang arch outline` as a separate step and read the full output. For the Expected Semantic Model, add `--change <name>` to every outline command.

      后面的层级说明和分支展开指导保持不变。同一上下文跨阶段可以复用仍完整有效且适用的总览。复用读取指导不等于复用模型内容；已取得 current Semantic Model 的总览不代表已取得 Expected Semantic Model 的总览。各阶段无须分别说明总览的复用条件。
  - identity: element-content-and-retrieval-hint
    nature: informative
    decision: pending
    content: |
      讨论 `guidance/references/model/context.md:11–12` 的动态展开措辞时，用户反馈：「"the rules and examples" 第一句使用这个可以，但是第二句话，就应该换成element的内容表达了。   然后我觉得应该稍加提示可以使用各种检索方案，还是说前面有提到了？」按判断读取 Element 内容的措辞见 progressive-disclosure-wording。工具选择的原则见 open-choice-of-retrieval-tools，具体提示见 retrieval-tools-wording。
  - identity: open-choice-of-retrieval-tools
    nature: normative
    decision: accepted
    content: |
      知识检索指导可以点明息壤提供的 CLI 查询，不列举或限定其他检索工具和方法。由执行者根据具体问题和手头可用的工具自主选择。关于这种选择的提示应适用于知识检索，不局限于浏览或展开某个 Element。
  - identity: retrieval-hint-placement
    nature: informative
    decision: pending
    content: |
      用户对检索方式列举的反馈：「"CLI queries, programmatic processing, full-text search and, where available, semantic search." 列举可以，但是还是限制了，完全可以让有什么工具根据具体情况看盘， cli queries是我们提供的可以说，其他的就不限定。 然后我感觉这一句可以放到其他知道检索的内容，不局限在这里。」具体位置和措辞见 retrieval-tools-wording。
  - identity: progressive-disclosure-and-reading-goal
    nature: normative
    decision: accepted
    content: |
      在模型读取指导中区分目标和方法。目标是根据当前判断的需要，读到应当涉及的内容。可以用渐进式披露的方式将 Semantic Model 展开到上下文中，Definition、Section 标题和示例标题等是可用的技巧，不是目标，也不是固定的读取顺序。
  - identity: discovery-signals-and-sufficiency
    nature: informative
    decision: pending
    content: |
      用户原话：「我觉得可以更进一步的，可以使用渐进式披露思想，展开semantic model到context中， definition section  headinds这些都是技巧。技巧读到的内容能够做必要认定，但是不能作为充分判据   这是一个内容。 然后 根据需要阅读应该设计的内容这个是目标。」关于线索能支持什么认定和何以判断依据充分的措辞见 progressive-disclosure-wording。
  - identity: progressive-disclosure-wording
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/references/model/context.md:11–12` 将「Read the full Contract of the Element responsible for the question. When a Contract you rely on refers to another Element for part of the answer, read that Element's Contract too.」和「Read each relevant Element in full rather than relying on a snippet.」替换为以下两段，先表达目标，再表达方法及其边界：

      Read as much of each relevant Element as the current decision requires. Follow references that supply part of the answer.

      You can use progressive disclosure to bring the Semantic Model into context. Definitions, Section titles and example headings can help identify what you need to read, but cannot by themselves establish that you have read enough.
  - identity: retrieval-tools-wording
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/references/model/context.md:5` 中介绍模型位置与读取方式的句子改为：
      The Semantic Model is stored in `.xirang/model/{metamodel,elements,relationships}/`. Use the CLI queries below to retrieve the context you need without loading the entire model. You can combine them with any available tools that suit the question.
      工具选择适用于整个模型读取过程。区分检索整个模型与把整个模型加载到上下文，避免后者不妨碍前者。
  - identity: continue-retrieval-wording
    nature: normative
    decision: accepted
    content: |
      用户确认将判断是否继续检索的通用要求从 `guidance/fragments.md` 的 `explore-model-basis` 移至 `guidance/references/model/context.md`，紧接 progressive-disclosure-wording 的渐进式披露指导。移除原句「You have read enough when you can say which commitments already answer the question and which ones the solution relies on or would change.」，改为：

      Look further if what you have read does not answer the question, your decision depends on an unsupported assumption, or an unchecked lead could change your decision.

      If you cannot resolve a material gap, narrow your conclusion or state what remains unknown.
  - identity: no-ancestor-reading-restriction
    nature: normative
    decision: accepted
    content: |
      用户确认：删除 `guidance/references/model/context.md:11` 的「Read an ancestor's Contract only when a reference or search result leads to it.」，不加替代语句。同步取消 `model-reading` 中只在引用或检索结果指向祖先时才读祖先 Contract 的限制。祖先与其他 Element 一样，按当前判断需要读取，不因祖先身份要求逐级读取，也不因祖先身份限制读取。Project Root 仍由以它为起点的总览提供完整 Contract。
  - identity: discover-ancestor-from-definition
    nature: informative
    decision: accepted
    content: |
      旧限制是为了避免机械读取全部祖先的 Contract。以 CLI 输出为例，`context-design-principles` 是 `results-and-diagnostics` 的父级；总览中的 Definition 已说明其原则适用于 CLI 输出，不必另等引用或检索结果指向它才可以展开。
  - identity: focused-reading-without-narration
    nature: normative
    decision: accepted
    content: |
      用户确认：扩大读取或批量查询须有明确目的、控制范围，不强制每次先说出要回答的具体问题。同步调整 `model-reading` 中的对应要求。`guidance/references/model/context.md:11–12` 的「Batch only the selected identities whose semantics answer the current question.」和「Before expanding a read or issuing a batch, state the concrete question it must answer and include only the identities or file ranges required for that question.」合为：
      Keep each batch or expanded read focused on a specific question.
  - identity: focused-reading-rationale
    nature: informative
    decision: accepted
    content: |
      当初引入先说明问题的要求是为了避免无目的地批量读取。保留控制范围的目标，让 Agent 自行决定是否及怎样表达检索目的。取消显式说明会减少直接观察的线索，后续评价要留意实际读取范围和成本。
  - identity: no-topic-search-step
    nature: normative
    decision: accepted
    content: |
      用户对第八处答复：「我觉得这个甚至可以删除。」删除 `guidance/references/model/context.md:12` 的「Also search by topic for commitments the hierarchy does not reveal.」，不加入拟议的条件句。主题检索是可用的方法，不作为模型读取的固定步骤；`model-reading` 中对应的通用读取要求据此调整。此处删除的是步骤要求，不删除检索能力。
  - identity: explore-start-from-commitments
    nature: normative
    decision: accepted
    content: |
      用户确认将 `guidance/fragments.md:76` 的 `explore-model-basis` 开头「The Semantic Model states the project's confirmed intent. Use it to understand the project and to form and judge designs. Before proposing a solution, judging an existing rule flawed, or asking the user, look up the commitments on that topic.」改为：

      The Semantic Model states the project's confirmed intent. Use it to understand the project. Start from the applicable commitments when assessing the problem, developing and evaluating solutions, and deciding what to ask the user.

      独立进入 Explore 和从 Propose 或 Apply 返回 Explore 均适用。以适用的已有承诺为判断的出发点，不另行强调判定既有规则有问题这一特定情形，不强制为已有充分依据的判断重新检索。怎样取得和补充依据由共享的模型读取指导说明。
  - identity: explore-commitments-rationale
    nature: informative
    decision: accepted
    content: |
      曾有 Agent 在未核对适用范围时把 Explore 实验委派的特殊要求误判为与通用分流相矛盾。对问题的判断应以适用的已有承诺为基础，而不只是形成方案后才找依据。独立 Explore 有完整设计指导，从 Propose 或 Apply 返回 Explore 则不重读整份 skill；先前的审查已发现过返回入口遗漏决策前查证的情况。保留共用片段中的判断依据，合并重复强调，效果待实际评价。
  - identity: large-output-default-outline
    nature: normative
    decision: accepted
    content: |
      用户确认将 `guidance/fragments.md:61` 的 `common-foundation` 中的大输出处理指导改为：

      When a command may produce large output, write it to a file and read only the parts you need. Read the default model outline directly instead.

      默认模型总览的例外适用于共用该指导的 Agent、Reviewer 和 Optimizer，不只限于 Explore。完整读取的具体要求由 `guidance/references/model/context.md` 说明。
  - identity: explore-default-outline-entry
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/skills/explore.md:30` 的「Then run `xirang arch outline` as its own step and read the whole output directly, without filtering or truncating it.」改为：

      Start with the default outline of the current Semantic Model.

      独立 Explore 入口说明读取时机和模型来源，保留此前的 `{{model-context-entry}}`。具体读取方式、完整性与复用条件由共享的模型读取指导说明。
  - identity: explore-return-outline-entry
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/references/explore/return.md:16` 只保留「Follow `.xirang/references/model/context.md`.」，删除「If you have not already read the current model overview in full, run `xirang arch outline` as its own step and read the whole output directly, without filtering or truncating it.」。从 Propose 或 Apply 返回探索时，以具体设计问题确定适用的模型，按共享指导取得或复用总览，不限定为 current Semantic Model。
  - identity: expected-default-outline-entry
    nature: normative
    decision: accepted
    content: |
      用户原先确认开头只写「Start with the default outline.」，不重复总览命令。R2 讨论后，用户认为未必需要增加，但允许在这里补出命令。采用所提修订，`guidance/references/model/expected.md:6` 定稿为：

      Start with the default outline (`xirang arch outline --change <name>`). Choose the narrowest read that answers the current question:

      Propose 按需读取预期内容、Apply、Reviewer 和 Optimizer 取得预期内容时共用这份指导。修改时要区分当前与预期两个版本的 Project Root，不因此固定读取两份总览；不在这里重复完整读取和复用规则。
  - identity: model-query-source-grouping
    nature: normative
    decision: accepted
    content: |
      用户确认在 `guidance/references/model/context.md:10–12` 按模型来源组织查询指导：

      For the current Semantic Model:

      - Use `xirang arch impact <identity> --depth <n>` for …
      - Use `xirang arch query <identity>` for …
      - `xirang arch search` matches only identities, Definitions and Section titles; to cover Contract bodies, use your available search tools within `.xirang/model/`.

      For details of the Expected Semantic Model, use `xirang expected`.

      省略号表示保留这两条命令原有的用途与参数说明。按需读取、渐进式披露和继续检索等通用原则放在分组之外，适用于两种模型。不在这里重复 `model/expected.md` 的命令使用指导。
  - identity: optimizer-evidence-after-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认仅调整 `guidance/agents/optimizer.md:31–43` 的顺序。将以「Read the Change Plan from the assigned checkout. Follow `.xirang/references/model/expected.md` to read the target semantics.」「Read prior optimization results only from `related` in your assignment context.」「Start from `xirang quality changed-files "<change>"`.」开头的三段原文，按原有顺序整体移到 `## Evaluate and verify` 标题下的开头。

      先核实委派，再依次呈现 `{{common-foundation}}`、`{{model-context-entry}}`、`{{coding-entry}}`，然后是该标题与三段原文。`optimizer.before` 仍由公共基础后的原挂接点插入，在核实委派之后、读取预期内容之前。保留原有职责、权限和取证要求，不添加提示词。
  - identity: apply-plan-before-model-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认调整 `guidance/skills/apply-change.md:66–67` 的 Preparation 第 3、4 步：

      3. Read the complete Change Plan using the paths returned by `xirang status`.
      4. For the Expected Semantic Model, follow `.xirang/references/model/context.md` and `.xirang/references/model/expected.md`. Use the change index and the Element references in `design.md` to identify the commitments the solution changes or relies on.

      同步调整 `apply` 中开始或恢复前的读取顺序：先读完整的 Change Plan，再针对 Expected Semantic Model 一起使用两份模型读取指导。保留取得改动索引、结合设计中涉及和依赖的 Element 查明适用承诺的要求，不因此固定读取两份总览。
  - identity: propose-model-baseline
    nature: normative
    decision: accepted
    content: |
      用户确认将 `guidance/skills/propose.md:98–99` 的两条模型基准与检索指令（「Establish the baseline through the shared context and the model query result.」和以「For existing model objects, search finite candidates,」开头的整条）合为：

      - Use the current Semantic Model as the baseline. Identify the commitments the Change relies on or would affect.

      保留 `{{model-context-entry}}` 和第 88 行按需取得 Expected Semantic Model 的指导。区分合法空模型与不可用来源、如何查找和展开内容及恢复整体理解，由共享的模型读取指导说明。
  - identity: outline-expansion-not-diagnostic-only
    nature: normative
    decision: accepted
    content: |
      用户同意取消 `guidance/references/model/context.md:15` 及 `model-reading` 对仅在恢复整体理解不足或全局诊断时才可使用 `xirang arch outline --all --relationships --metamodel` 的特殊限制。不再把三个选项当成固定组合介绍。在第 9 行总览和分支展开说明后介绍「Use `--all` to expand the entire branch.」。保留默认总览、按需补读、恢复整体理解和大输出处理要求。不加入原拟介绍另外两个选项的句子。用户已将独立查询和从总览移除这两个选项推迟，见 defer-independent-query-cli；取消使用时机限制和移除 CLI 选项是两件事。
  - identity: outline-additional-data-question
    nature: informative
    decision: pending
    content: |
      用户原话：「看着ok，然后有一个问题，其实--relationship --metamodel就不能是现在的样子了，否则有点奇怪。 --relationships 按照正常理解就会是只看某个relationship内容吧？」第十九处按原有行为提出的「`--relationships` and `--metamodel` include data for the whole model, regardless of the selected branch or depth.」不采用。独立查询、彻底分离、Kind 标识、范围和来源的原讨论见 independent-relationship-and-metamodel-queries、separate-outline-from-relationships-and-metamodel、outline-kind-selection、relationship-query-scope、metamodel-query-scope 和 independent-query-model-source。
      用户已将独立查询和从总览移除这两个选项推迟，见 defer-independent-query-cli。总览直接提供根 Contract 和 `xirang arch outline --change <name>` 仍在本次范围内，见 retrieval-interface-scope。具体独立查询入口留待后续讨论，不影响本次交付。
  - identity: independent-relationship-and-metamodel-queries
    nature: normative
    decision: excluded
    content: |
      本次 Change 不做，保留为 Roadmap 后续方向（defer-independent-query-cli）。用户选择 B：「我觉得应该是B，relationship和 metamodel可以独立查询。」把 Relationship 和 Metamodel 各自作为可独立查询的内容，无须同时取得 Element 的层级总览和 Definition，也不要求两者一起查询。具体 CLI 入口未定。
  - identity: separate-outline-from-relationships-and-metamodel
    nature: normative
    decision: excluded
    content: |
      本次 Change 不做，保留为 Roadmap 后续方向（defer-independent-query-cli）。用户选择 B：「彻底分离。」从 `xirang arch outline` 移除 `--relationships` 和 `--metamodel`，不保留在层级总览中同时展开 Relationship 与 Metamodel 的组合查询。总览专注于 Element 层级，保留已确认的 Project Root Contract 和模型来源规则。Relationship 与 Metamodel 各自独立查询，需要组合时由调用方处理。适用于当前模型和预期模型的总览。
  - identity: relationship-query-scope
    nature: normative
    decision: excluded
    content: |
      本次 Change 不做，保留为 Roadmap 后续方向（defer-independent-query-cli）。用户选择 B：「B   更复杂的完全可以通过agent处理。」独立查询 Relationship 支持取得全部、按参与的 Element 筛选、按 Relationship Kind 筛选。按 Element 查询只取它作为 `source` 或 `target` 直接参与的 Relationship，不把邻居之间的关系一并返回；按 Relationship Kind 查询取得该 Kind 的关系。只看出向或入向关系、判断指定两个 Element 之间是否有某种关系等更复杂的筛选与分析交给 Agent，不为此增加任意组合 `source`、`kind`、`target` 的查询能力。
      例如，查询 `apply` 参与的关系，与 `xirang arch impact apply --depth 1 --paths` 返回的一跳范围内的关系不同：`archive --consumes--> semantic-delta` 和 `git-extension --extends--> archive` 都不直接涉及 `apply`。按 `consumes` 查询则不限定为 `apply` 参与的关系。
  - identity: metamodel-query-scope
    nature: normative
    decision: excluded
    content: |
      本次 Change 不做，保留为 Roadmap 后续方向（defer-independent-query-cli）。用户选择 A：独立查询 Metamodel 只提供完整的 Metamodel，包含全部 Element Kind 和 Relationship Kind 的声明、约束和正文。按需筛选交给 Agent，不在这个独立入口增加按一个或多个 Kind 的 identity 查询的能力。此处查询的是项目声明的语义词汇，不是哪些 Element 或 Relationship 使用了这些 Kind。
  - identity: independent-query-model-source
    nature: normative
    decision: excluded
    content: |
      本次 Change 不做，保留为 Roadmap 后续方向（defer-independent-query-cli）。用户同意 Relationship 和 Metamodel 的独立查询与 `xirang arch outline` 统一支持 `--change <name>`。默认只查 current Semantic Model；指定时只查该活动 Change 的有效 Expected Semantic Model，明确标明来源，无法取得时报告错误，不回退到 current Semantic Model。两种来源按相同的查询范围返回所选模型中的实际内容，不限于本次改动的部分，不混入已从预期模型移除的内容。`xirang expected <change>` 仍默认给出改动索引。
  - identity: independent-query-model-source-example
    nature: informative
    decision: pending
    content: |
      查询选定模型的内容与查询改动不同。历史 Change `model-terminology-alignment` 的 `extends` 中，`git-adapter → change-closure` 被 `git-adapter → archive` 替换，`git-adapter → apply` 保留。查询演进后的全部 `extends` 应包含到 `archive` 和 `apply` 的两条关系；变动清单只写移除和新增。同时 Metamodel 中 `capability-specification` 被 `capability` 替换。依据为提交 `e9dfb79e3` 前后模型与当时的 Semantic Delta。旧 Delta 含现行格式不接受的 `title` 和未声明操作的字段，未在现行 CLI 上重放成功。
  - identity: defer-independent-query-cli
    nature: normative
    decision: accepted
    content: |
      在讨论为 Relationship 和 Metamodel 设独立子命令还是扩展 `xirang arch query` 时，用户明确要求：「本次不做这个cli优化 ， 这个放到roadmap， 后续修改吧。」停止本次的独立查询入口设计，把这项优化作为后续工作放入 Roadmap，不选定命令名和参数组合。本次不以这些新入口为前提。此前关于查询能力的讨论保留供后续参考。
  - identity: apply-implementation-delegation-wording
    nature: normative
    decision: accepted
    content: |
      用户确认在 `guidance/references/apply/implementation.md:8–9` 复用准备阶段的模型知识和辨明适用要求的两条原文之后，新增一条：

      - If you delegate implementation work, give the Subagent a concrete task and the context, constraints and decisions it needs. Ask it to bring unresolved questions about intended behavior back to you rather than guess.

      由委派具体实施任务的 Agent 交接必要知识，见 implementation-task-and-independent-judgment。不强制委派，不增加原生角色或委派协议，不要求实现 Subagent 重复读取默认总览，也不限制其按需补充知识。
  - identity: explore-assess-impact-without-fixed-depth
    nature: normative
    decision: accepted
    content: |
      用户同意取消 Explore 中固定使用 `xirang arch impact <identities...> --depth 2` 的要求。`guidance/skills/explore.md:38` 改为：

      Determine what must change, what needs verification and what only provides context. Identify unresolved questions and discrepancies between the Semantic Model and the implementation. Before readiness, recheck focus Elements and evidence coverage and disclose gaps.

      同步调整 `explore` 的对应操作要求。Agent 负责判断影响范围，按需选择检索方式和展开深度。`xirang arch impact` 的能力、默认深度和模型来源不变，由共享读取指导说明。
  - identity: maintenance-guidance-entry
    nature: normative
    decision: accepted
    content: |
      用户确认第二十二处。`guidance/fragments.md:10–11` 的 `decomposition-entry` 删除「Contract-only work does not trigger this step.」，保留：

      Before forming or reorganizing a hierarchy, follow the output of `xirang config project --read decomposition`.

      其后新增共享片段：

      Before deciding whether or how to revise an existing Semantic Model for a Change, follow both the decomposition guidance and the output of `xirang config project --read modelMaintenance`.

      第一段供 Explore、返回 Explore、Propose（含修订）、Snack 和 Build 共用，第二段只供前四个入口共用。按 maintenance-at-impact-decision，在判断是否需要修改已有模型之前就取得两份指导，不以要改层级为前提。纯查阅、初步调查和独立 Build 不因此读取动态维护指导。有效指导的复用仍由公共基础规定。
  - identity: maintenance-guidance-configuration
    nature: normative
    decision: accepted
    content: |
      Agent 推导、用户未反对：依据 configurable-model-maintenance 及现有分解指导机制，新增项目配置字段 `modelMaintenance`。内置默认指导源文件为 `guidance/references/model/maintenance.md`，未配置时使用 `.xirang/references/model/maintenance.md`，项目配置的文件整份替换该项默认指导，不合并。用 `xirang config project --read modelMaintenance` 取得项目选用的指导。读取、校验、安装、更新和读取失败处理沿用 `decomposition` 的机制。
  - identity: explore-decomposition-trigger-removal
    nature: normative
    decision: accepted
    content: |
      用户确认第二十三处。`guidance/skills/explore.md:40` 删除中间一句「Invoke configured decomposition guidance only for new Elements, reparenting or sibling reorganization; Contract-only work does not require hierarchy design.」，保留首尾两句：

      Discuss specific model edits during Explore when the user requests them or when resolving a design decision requires it. Guidance does not expand Explore's write permissions.

      读取时机由 maintenance-guidance-entry 统一说明。取得维护指导不要求逐个讨论具体模型修改，项目自定指导不扩大 Explore 的写入权限。
  - identity: decomposition-guidance-adequacy-feedback
    nature: informative
    decision: pending
    content: |
      讨论 `guidance/skills/snack.md:52` 时，针对拟写的「If the decomposition guidance is insufficient for a structural decision, pause the affected work and explain what is missing.」，用户反馈：「感觉这个不足的情况不应该是使用时候负责的，应该是创建的时候负责的。」要区分分解指导本身是否足以指导工作，与使用时某个具体选择是否缺少项目证据、意图或授权。
  - identity: snack-decomposition-authorization
    nature: normative
    decision: accepted
    content: |
      用户确认第二十四处修订稿。`guidance/skills/snack.md:52` 删除原先将分解指导的使用限定为必须新增或重组层级的句子，以及指导不可用或不足时停止结构调和并报告逻辑名称的句子。整段改为：

      If the decomposition guidance suggests structure beyond the authorized scope, seek user confirmation before writing that structure.

      只在这里保留授权要求。读取时机按 maintenance-guidance-entry 处理，`snack` 中相应的读取限制及示例随之调整。文件不可用按通用读取规则和 CLI 诊断处理；具体决定缺乏依据按公共决策规则处理。
  - identity: guidance-adequacy-at-authoring
    nature: normative
    decision: accepted
    content: |
      按用户对第二十四处的意见和确认，分解指导本身是否充分由编写者在创建或修订时负责，不给使用者另设一项评价指导充分性的职责。Agent 推导、用户未反对：这一分工也适用于动态维护指导。使用者仍须解决具体工作中缺少的依据、用户决定和授权。
  - identity: decomposition-authoring-for-maintenance
    nature: normative
    decision: accepted
    content: |
      用户确认第二十五处。在 `guidance/references/model/decomposition-authoring.md:8` 的两句之间补充分解指导在编写时的判断标准，整段为：

      Describe how the project selects decomposition dimensions, identifies meaningful Element boundaries, and decides when further refinement is useful. Check that an Agent can use these criteria both to form a hierarchy and to judge whether an existing one still fits the project's intent. Use project examples where they clarify the guidance.

      创建或修订分解指导时兼顾形成层级和重新审视已有层级的需要，不要求穷举未来变化。例如「指导归到它服务的对象或阶段；几个对象共用时归工作指导」既能用于确定新内容的归属，也能判断原来专属于某个阶段的指导变成几个阶段共用后是否还适合留在原处。
  - identity: default-maintenance-range-wording
    nature: normative
    decision: accepted
    content: |
      用户确认第二十六处。将 `guidance/references/model/authoring.md:36` 的前两句「First identify which Elements must change to deliver the intended improvements. Then bring their existing semantics and organization up to date.」移入新增的 `guidance/references/model/maintenance.md`，改为以下两段，不在原处重复：

      First identify which Elements must change to deliver the intended improvements. Reassess the semantics and organization of each of these Elements as a whole and improve them where needed.

      Use your judgment about where else to look for improvements, weighing the likely benefits against the cost.

      这是可由项目替换的默认主动维护范围。若 A、B 为实现本次改进必须修改，归并两者的共同规则导致 C 的引用失效，修正 C 的引用并核实修订后整体完整一致仍是不可替换的模型写作要求；是否继续主动寻找 C 中其他无关的改善机会，由 Agent 按策略判断。
  - identity: default-maintenance-reassessment-wording
    nature: normative
    decision: accepted
    content: |
      用户确认第二十七处。在 `guidance/references/model/maintenance.md` 中紧接默认维护范围（default-maintenance-range-wording）新增：

      Consider the project intent as a whole after this Change. Ask: If the user had expressed it all at once, would the existing abstractions and organization still make sense?

      Explore alternative abstractions where you find a problem or a clear opportunity for improvement.

      主动重新审视已有抽象，按需深入推导，见 reassess-abstractions-as-a-whole。共同的建模方法仍由 `guidance/references/model/authoring.md` 说明，不在默认维护策略中重复。
  - identity: default-maintenance-discoverability-wording
    nature: normative
    decision: accepted
    content: |
      用户确认第二十八处。在 `guidance/references/model/maintenance.md` 中紧接重新抽象的指导（default-maintenance-reassessment-wording）新增：

      Imagine an Agent tackling a similar problem without knowing what was discussed or how the model changed. Starting from its own goal, could it find and recognize all the relevant commitments at a reasonable cost?

      Consider difficulties you encountered and those you can reasonably foresee. Determine whether they stem from the model itself. When moving a rule, consider how readers who depend on it will find it in its new location.

      从工作目标出发审视知识能否被找到和辨识，与 `guidance/references/model/authoring.md:42` 从读者角度核实读到 Element 后的理解互补。具体适用见 maintain-knowledge-discoverability，不在提示词中另列反例或规定检索实验。
  - identity: default-maintenance-used-elements-wording
    nature: normative
    decision: accepted
    content: |
      用户确认第二十九处。`guidance/fragments.md:76` 的 `explore-model-basis` 末尾保留「When the model is missing, outdated or unclear where you rely on it, say so.」，删除「Improve it in this Change if that Element is changing anyway; otherwise let the user decide whether to include it.」。将是否纳入的判断移入 `guidance/references/model/maintenance.md`，在 default-maintenance-discoverability-wording 后新增：

      For Elements the Change relies on but would not otherwise modify, you may include improvements without asking first if they are within your authority, preserve the user's intent, introduce no additional risk and clearly justify their cost.

      If the benefit is unclear, you may instead ask whether to include the improvement when presenting your work to the user.

      Explore 仍要说明所依赖的模型内容缺失、过时或不清楚的情况。是否主动纳入改善按项目选用的维护策略决定，见 maintenance-of-used-elements。审阅时向用户说明额外修订的责任仍由 `guidance/references/model/authoring.md` 规定，替换维护策略也不免除，不在默认策略中重复。
  - identity: propose-semantic-delta-content-or-organization
    nature: normative
    decision: accepted
    content: |
      用户确认第三十处再次修订稿。在 `guidance/skills/propose.md:68–71` 的「For each confirmed decision or permitted elaboration:」下，保留 Change Plan 的条目，将「Revise the Semantic Delta if the Expected Semantic Model would otherwise fail to express the project's enduring requirements accurately.」整句替换为：

      Revise the Semantic Delta if it calls for a change to the content or organization of the Expected Semantic Model.

      根据决定或允许补充的内容是否要求改变 Expected Semantic Model 的内容或组织来判断是否修订 Semantic Delta。既包括准确表达项目意图所需的改动，也包括按策略纳入的建模质量改善。同步调整 `propose` 和 `change-authoring` 中仅当模型不能准确表达长期要求才修订的限制。两方面都无需修改时，仍可为空；不在这句中另列维护策略或改善事项。
  - identity: propose-semantic-delta-wording-feedback
    nature: informative
    decision: accepted
    content: |
      用户对第三十处先提出「我感觉这里需要整句修改，而不是补充。」，对将落实维护改善与准确表达长期要求并列的版本指出「这样可以。 但是后半句我感觉多余了，至少当前表达有问题。」定稿与上一条并列回答一项决定或允许补充的内容应落在哪份制品，使用「content or organization」概括，不展开原因。
  - identity: propose-record-ruling-without-forcing-edits
    nature: normative
    decision: accepted
    content: |
      用户确认第三十一处。`guidance/references/propose/revision.md:6` 保留「Bind applicable Records to the selected Change.」，将「If its artifacts already express the ruling, keep them intact.」改为：

      Recording a ruling does not require revising artifacts that already reflect it.

      用户直接要求修订和从 Apply 返回 Propose 时，记录制品已经表达的裁决本身不要求修改制品，也不禁止因其他实际影响或维护策略而有依据地修订。
  - identity: snack-revise-existing-artifacts
    nature: normative
    decision: accepted
    content: |
      用户确认第三十二处。`guidance/skills/snack.md:22` 只删除「revise only what」中的「only」，改为：

      Before updating an existing Change, read its complete Change Plan and Semantic Delta. Create missing artifacts and revise what is outdated or inconsistent. Preserve unrelated content.

      更新已有 Change 仍须读完整的 Change Plan 和 Semantic Delta，修订过时或不一致的内容，保留无关内容。过时和不一致不再是允许修改的唯一情形；是否纳入其他建模质量改善由项目选用的动态维护策略决定。
  - identity: authoring-entry-all-model-content
    nature: normative
    decision: accepted
    content: |
      用户确认第三十三处。`guidance/fragments.md:94` 的 `semantic-authoring-entry` 由「Before exploring or writing an Element Declaration or Contract, read project-root file `.xirang/references/model/authoring.md`.」改为：

      Before designing or writing any part of the Semantic Model, read project-root file `.xirang/references/model/authoring.md`.

      模型写作指导覆盖设计或编写 Semantic Model 的任一部分，包括只改 Relationship 或 Metamodel、不改 Element Declaration 和 Contract 的情况。单纯为理解项目而查阅模型不因此读取写作指导。
  - identity: revision-impact-scope-feedback
    nature: normative
    decision: accepted
    content: |
      用户对第三十四处要求：规则和示例共同确定 Contract 的承诺，不在泛指受影响内容时另列「including rules and examples」，将整体考虑受影响内容与追查影响合并表达。判断是否省略其他位置已有的要求，要核对执行者在作出该判断时能否实际取得它，特别注意动态维护指导的适用条件。
  - identity: revision-impact-guidance-availability
    nature: informative
    decision: pending
    content: |
      用户原话：「主要是术语方面的问题，   ruls and example 实际上就是 conracts   including就不需要了。  同时consider all affected content together ，这个可以和前面的合并。     最后一句其实其他位置已经包含了不是吗？ 这里需要多注意一个是否其他位置的动态更新是否在此时能读到。」上一版末句是「Revise it as needed so the model expresses the project intent accurately, completely and consistently.」。
  - identity: model-revision-impact-as-a-whole
    nature: normative
    decision: accepted
    content: |
      用户确认第三十四处精简版。`guidance/references/model/authoring.md:32–34` 将标题「## Revising an Element」和以「When revising an Element, trace the impact of the revision」开头的整段替换为：

      ## Revising the Semantic Model

      Trace each revision's direct and indirect effects across the Semantic Model, assess the affected content as a whole, and make the necessary updates.

      对每项模型修订都要追查直接、间接影响，整体核对受影响的内容并落实必要的修订。这是项目替换维护策略也不能免除的共同要求。省去检索手段和 Contract 内容的列举，保留规则与示例相互影响的复核；不重复此时公共基础已经提供的质量标准。
  - identity: explain-additional-model-revisions
    nature: normative
    decision: accepted
    content: |
      用户确认第三十五处。`guidance/references/model/authoring.md:36` 保留「Remove only the repetition, preserving what each Element adds.」，将末句「Explain any additional revisions during review.」另起一段改为：

      When presenting your work to the user, explain any model revisions beyond those needed to achieve the Change's improvement goals.

      向用户呈现时说明为达成本次改进目标所必需的修订之外的所有模型修订，不限于归并共同规则产生的修订。此要求保留在共同的模型写作指导中，项目替换默认维护策略也不免除。
  - identity: review-element-in-resulting-model
    nature: normative
    decision: accepted
    content: |
      用户确认第三十六处。`guidance/references/model/authoring.md:42` 以「Review each affected Element's Declaration and Contract together,」开头的整段改为：

      Review each affected Element's Declaration, Contract and Relationships together in the context of the resulting Semantic Model. Would a reader unfamiliar with the Change correctly understand the Element's primary responsibilities, its contribution to the whole, and the relative importance of its commitments?

      在修订后的模型中联合核对受影响 Element 的 Declaration、Contract 与 Relationship，判断不了解本次 Change 的读者能否正确理解职责、贡献和主次。与默认维护策略中从工作目标出发能否发现并辨识所需依据的视角互补，见 default-maintenance-discoverability-wording。
  - identity: separate-maintenance-authoring-guidance
    nature: normative
    decision: excluded
    content: |
      针对第三十七处「为动态维护提供独立的编写指导」的方案，用户答复：「我感觉不用。」本次不新增 `guidance/references/model/maintenance-authoring.md`，也不在 `guidance/skills/common.md` 的按需表中增加指向它的入口。这不改变已经确认的可配置维护方法、内置默认维护指导，以及指导本身的充分性由编写者负责的分工。
  - identity: apply-investigation-when-goal-unclear
    nature: normative
    decision: accepted
    content: |
      用户确认自查中对 `apply`「从适用承诺追到实际行为」的调整。实施目标或验证方向不明确时，保留先主动调查的要求，取消必须调用 `xirang arch impact` 和 `xirang arch query --contract` 的规定。结合 Change Plan、Expected Semantic Model 和项目证据查明要求；需要理解既有承诺或判断须保留的行为时，按需查阅 current Semantic Model。按共享模型读取指导选择检索方式，仍无法确定的实质问题再请用户裁决。
      现有实施提示词已无固定调用要求，不另增提示词。两条命令仍查询 current Semantic Model，不能用它们代替预期语义。例如本次拟新增的 `model-maintenance` 在交付前不在当前模型中。
  - identity: behavior-evaluation-llm
    nature: normative
    decision: accepted
    content: 用户指定：「使用llmgw/gpt-6.2-sol模型」。本次 Change 的行为评价统一使用 `llmgw/gpt-6.2-sol`，包括知识获取与动态维护的基线和新版对照，以及跨两次工作的 Agent A、Agent B。对照保持 LLM 和设置一致。这是本次验收条件，不是项目的默认 LLM，也不授权提前实施或试跑。
  - identity: propose-derived-integration-details
    nature: normative
    decision: accepted
    content: Agent 推导、用户未反对：`model-maintenance` 沿用同级的 `element` Kind，不为导航新增 Kind 或 Relationship。沿用分解指导机制，新建配置显式写出 `modelMaintenance` 默认路径，已有配置不补键；升级时同步工作台，缺少默认文件用 `xirang update` 恢复，同名项目扩展须改声明名及对应配置键。总览在同一份所选模型上投影，根 Contract 与层级分开，JSON 按顺序给出 Section 标题和正文。
  - identity: consolidation-comparison-scope
    nature: normative
    decision: accepted
    content: |
      用户确认 R1 修订稿。以完整的概念或机制（concept or mechanism）为比较对象，不用本次明确改变的部分预先限定归并范围。比较的是共同决定结果的条件、规则和例外，不按 Contract 或 Section 的组织边界机械确定范围。例如比较柜台和自助柜的取件资格时，除时限，还要辨别已付款、未撤销这两个共同前提，保留证件、代领授权与取件码、尺寸等各自特有的限制；不因此纳入凭条补打或格口编号。无需新增模型结构或专有术语。

      `guidance/references/model/authoring.md:36` 原整段替换为：

      When revising a concept or mechanism, compare it in full with related concepts and mechanisms across the Semantic Model. Identify and consolidate everything they share, including what the Change leaves unchanged, within the same Change. Remove only the repetition, preserving what each Element adds.
  - identity: no-further-behavior-trials
    nature: normative
    decision: accepted
    content: |
      R1 复验完成、讨论 R2 时，用户决定「不用再新的模型测试」。本次 Change 不再增加 LLM 行为试跑。以已有实际轨迹和成果评价行为及成本，保留原始结果、偏差和证据限制；未测情境及 R2 修订后的行为效果不推定通过。该决定不改变项目的长期要求。
  - identity: reviewer-change-index-entry
    nature: normative
    decision: accepted
    content: |
      用户确认 R3。仅补齐 Reviewer 既有的改动索引读取职责与空索引判断边界。预期总览的读取顺序仍由共享指导负责，不把改动索引变成所有角色一律必读。`guidance/agents/reviewer.md:38` 改为：

      Read the Change Plan, then follow `.xirang/references/model/expected.md` to read the change index and the target semantics within your assigned scope.

      An empty change index means the Expected Semantic Model is unchanged, not necessarily that the Semantic Delta has no Entries.
structure:
  elements:
    - identity: model-maintenance
      parent: semantic-model
  relationships: []
  elementKinds: []
  relationshipKinds: []
