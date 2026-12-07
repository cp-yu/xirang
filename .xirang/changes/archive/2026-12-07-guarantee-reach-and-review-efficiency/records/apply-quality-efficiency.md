---
entity: confirmed-design-record
change: guarantee-reach-and-review-efficiency
semanticModelFingerprint: 4fabd0e1a6d137f37c47838498f80f647ef5033441336b2f32386bf1fb1b6c9e
---
schemaVersion: 4
context: change
relatedIdentities: []
entries:
  - identity: user-question-context
    nature: normative
    decision: accepted
    content: |
      Agent 向用户提问或请求裁决时，必须讲清理解该问题所需的上下文，同时避免重复已提供的信息导致信息量低：
      - 提供上下文前，先考虑本次会话中已经向用户提供过哪些信息；已提供过的信息可以不再重复（用户要求重复时除外）。
      - 通过工具（bash、read、子代理、Reviewer 等）获取、但尚未在回复中告诉用户的内容，不能假设用户已经知道，必须在提问中给出。
      - 目标：避免用户收到问题时一脸茫然、需要多次追问确认。
      会话中的反例（用户需要追问才能理解）：「恢复路径是什么意思？」「这个情况是十分巧合的吗？」，以及只说「这个问题」而不说明指配置链接还是缓存恢复。
      用户原话：「提供上下文的时候，考虑给用户提供过什么信息，提供过的信息可以不重复提供（用户要求除外），然后通过tool（bash read等操作）获取的内容，不能假设用户是知道的。」
  - identity: plausibility-filter
    nature: normative
    decision: accepted
    content: |
      Reviewer 需要“是否合理”的筛选，但不由 Reviewer 凭感觉判断发生概率，而是按情况来源划界；具体边界由可替换的覆盖策略文件决定（见 coverage-policy-replaceable）。被排除的情况可作为不阻断的 WARNING 告知。
  - identity: deferred-topics
    nature: informative
    decision: excluded
    content: |
      项目支持程度声明不再单独实现（由可替换覆盖策略承担）。key path 必填、收敛检查、自定义覆盖策略编写指导均已另行决定。
  - identity: coverage-policy-replaceable
    nature: normative
    decision: accepted
    content: |
      审查的保证边界（reach）复用 decomposition 的“整份替换”机制，而不是在提示词中按等级分支，也不是追加式规则：
      - 只把“保证边界策略”做成一份可替换的指导文件，由 config.yaml 的 reach 字段选择（路径形式见 guidance-path-forms）。框架自带默认文件，随 xirang update 更新；项目指定自己的文件时整份替换默认文件，Agent 每次只读取一份，避免两套冲突的提示词同时出现。
      - 默认策略正文见 default-coverage-file；严格项目可复制默认文件后改写。
      - 不可替换的固定协议：证据要求、commit 绑定、边界内缺少可信证据即 CRITICAL、输出格式。
      - 优先级写在固定部分：Contract 与 design 写明的范围（含覆盖与排除）优先；策略只补充它们未写明的部分（见 contract-behavior-coverage-definition）。因此单个能力仍可单独加严或放宽。
      - Reviewer、Apply（共享片段）与 Explore、Propose 读取同一份策略；Optimizer 不读取（见 optimizer-no-coverage）。
      - 代价（已知并接受）：项目使用自定义文件后，不会随框架更新默认文件；因此该文件保持小，只写保证边界。
      - 替代此前“新增追加式 Reviewer/Optimizer 规则项 + config 中默认提示词”的设想。
  - identity: guidance-file-cli-check
    nature: normative
    decision: accepted
    content: |
      coverage 与 decomposition 两个指导文件字段，统一由 CLI 检查所指文件是否存在且可读；提示词不再写“不可用就停止并上报”。
      - 可用：正常输出。
      - 不可用：CLI 以非 0 退出，错误信息给出路径与来源字段，并写明类似“If you are an Agent, report this to the user and stop the work that depends on it; do not substitute another policy”的要求。
      - 未配置该字段时解析为框架默认文件；默认文件被删除同样报错，并提示运行 xirang update 恢复。
      - 这两个字段只接受文件，不接受内联文本（用户：局部文本内容不够多，直接要求文件）。
  - identity: config-read-flag
    nature: normative
    decision: accepted
    content: |
      xirang config project 新增 --read <字段>（适用于 reach 与 decomposition）：第一行输出来源路径（如 "# reach: .xirang/references/quality/reach.md"），随后输出文件全文；文件不可用时按 guidance-file-cli-check 以非 0 退出并给出 Agent 上报提示。--select 行为不变，仍只输出路径；不让 --select 输出全文，因为它可多选并输出 YAML，长 Markdown 会打乱格式。只读取时不加 --json。
      decomposition-entry（guidance/fragments.md）改为："Before forming or reorganizing a hierarchy, follow the output of `xirang config project --read decomposition`."
      contract-behavior-guidance 的最终措辞见 contract-behavior-coverage-definition（按 reach-naming 替换术语）。
  - identity: guidance-path-forms
    nature: normative
    decision: accepted
    content: |
      coverage 与 decomposition 字段只接受两种文件路径形式：绝对路径，或以当前项目为根的相对路径。去掉简写名（如 my-method 解析为 .xirang/references/my-method.md）。遇到简写名时 CLI 明确报错并提示改用路径。
      Agent 推导（待用户无异议）：绝对路径按跨平台处理，包含 Windows 盘符路径（如 C:\...）。
  - identity: default-coverage-file
    nature: normative
    decision: accepted
    content: |
      框架默认覆盖策略文件 guidance/references/quality/coverage.md 的正文（用户确认；已合并原 contract-behavior-guidance 中的枚举维度；不加“Not covered”反例段；不举例）：

      # Coverage

      Cover what the project's users and supported environments can realistically produce, in proportion to the consequence of failure. A case is realistic when a user or a supported environment can be expected to produce it without intending to break the program. Consider each supported entry point, input source and environment the guarantee relies on.

      1. **Main use**: each way the guarantee is meant to be used, with representative valid input.
      2. **Ordinary variation**: empty, boundary and invalid input that users or input sources can be expected to produce, and repeated or reordered operations users can be expected to perform. Each gives a correct result or a clear error.
      3. **Ordinary failure**: failures the supported environment commonly produces, such as a missing or unreadable file, a failed write, a network error or an interrupted or partially completed run. Each leaves a correct or recoverable state and a clear error.
      4. **Higher consequence**: where a failure would lose or corrupt user data, expose secrets or break unrelated work, also cover less common but still realistic variations of the cases above.
  - identity: boundary-content-split
    nature: normative
    decision: accepted
    content: |
      边界相关内容分两类：“哪些情况算在范围内”（策略）归覆盖策略文件；“拿这些情况做什么”（主动提出、推演、报告、裁决、开放式覆盖划界）是流程，留在原位置，不迁入可替换文件。逐处：
      - fragments.md contract-behavior-guidance：删除 "and the declared supported environments … every entry point …, every source and form of input …, every state …, and every supported environment" 这串枚举维度，合并进覆盖策略文件；片段只保留 "Within that coverage, enumerate how the implementation can reach or break it."
      - fragments.md open-ended-coverage：保留。
      - propose.md "Local detail"：保留，改为只在 Contract/design 中写明与覆盖策略不同的覆盖或排除。
      - explore.md:56：保留并加读取入口；默认范围内照常讨论，超出默认范围只在用户希望加严时提出。
      - propose/closing.md:10：保留并加读取入口；推演限于覆盖范围。
      - apply/implementation.md、reviewer.md 中引用 coverage 的语句：不改。
      三处措辞后续逐处讨论。
  - identity: explore-coverage-wording
    nature: normative
    decision: accepted
    content: |
      guidance/skills/explore.md:56 中的句子改为：
      "Actively surface consequential failure, boundary and competing-event choices within the coverage from `xirang config project --read coverage` instead of leaving them for Propose to invent, then sort them by the decision tiers. Raise cases beyond that coverage only when the user asks for a stricter guarantee."
      读取入口写在该句内，不另起一行。
  - identity: propose-local-detail-wording
    nature: normative
    decision: accepted
    content: |
      guidance/skills/propose.md "Local detail" 条目中的句子改为：
      "For a guarantee this Change adds or changes, decide its reach with the coverage from `xirang config project --read coverage`; when that reach depends on entry points, input sources or environments, state in its Contract or design decision which it covers and which it excludes, so Apply and Review need not guess its reach. A reach that departs from that coverage needs a basis in the confirmed design; otherwise it is a Decision gap."
      被删除的保证无需写范围。已有保证的范围是否调整随 Change 推进在讨论中确认（沿用 Propose 现有“改变已确认承诺先问用户”规则），提示词不另行规定保留。
      其后的 {{open-ended-coverage}} 与划界句保持不变。（术语 coverage 可能更名，见命名讨论）
  - identity: propose-closing-wording
    nature: normative
    decision: accepted
    content: |
      guidance/references/propose/closing.md:10 中的句子改为：
      "Challenge the complete mechanism and its acceptance outcomes: try relevant boundary or competing-event sequences within the guarantee's coverage, tracing initial state, event order and expected outcome against invariants, timing and failure behavior."
      不在此处重复读取命令；"the guarantee's coverage" 沿用同阶段 Local detail 中的定义。
  - identity: contract-behavior-coverage-definition
    nature: normative
    decision: accepted
    content: |
      guidance/fragments.md contract-behavior-guidance 中覆盖定义改为 Contract 优先、策略补充未写部分（修订已确认的 config-read-flag 中的措辞）：
      "Judge each Contract guarantee by its observable outcome from the user's starting point, including where the Contract requires different outcomes. Its coverage is what the Contract and design decisions state; for what they leave unstated, use the cases selected by the output of `xirang config project --read coverage`. Within that coverage, enumerate how the implementation can reach or break it. Do not search beyond that coverage; a case you notice anyway is at most a non-blocking WARNING."
      取代 coverage-policy-replaceable 中“Contract 或 design 明确点名的情况一定覆盖；覆盖策略只决定未点名的情况”的表述：Contract 写明的覆盖与排除都优先于策略。
  - identity: common-question-context-wording
    nature: normative
    decision: accepted
    content: |
      提问上下文的完整规则放在 guidance/skills/common.md Decision tiers 第 1 条（User ruling），所有阶段适用；Apply 特有的 key path 进度说明另放 review-findings.md。在 "...then ask one focused question and wait before treating the choice as settled." 之后加：
      "Give the context the user needs to decide without asking back: include what you learned through tools, subagents or Reviews and have not yet told the user, and omit what you already told them in this conversation unless they ask for it."
  - identity: review-findings-question-context-wording
    nature: normative
    decision: accepted
    content: |
      guidance/references/quality/review-findings.md QUESTION gate 第二段末尾（"...do not settle one yourself." 之后）加：
      "When you take a Review finding or QUESTION to the user, the context you give includes whether the key-path guarantees hold and whether the question concerns a key-path guarantee, another guarantee of this Change, or behavior the Change does not commit to, such as an existing problem it does not address."
      不固定先后顺序；key path 状态未变化时按 common 的“已告知不重复”规则省略，不在此重复规定。适用于所有拿给用户的 Review 问题（含 CRITICAL），不限于 QUESTION。
  - identity: coverage-authoring-guidance
    nature: normative
    decision: accepted
    content: |
      不单独编写“自定义覆盖策略”的编写指导（不同于 decomposition-authoring.md）。只在 coverage 配置字段说明中写一句，类似：
      "Path to the coverage guidance file, absolute or project-root relative. To customize, copy the default `.xirang/references/quality/coverage.md` and state which cases a guarantee covers; the review protocol itself is not configurable."
      必须保留“审查协议不可配置”。
  - identity: key-path-required
    nature: normative
    decision: accepted
    content: |
      经 Intent-first Path 形成的 Change 必须在 design.md 写明 key-path guarantees 及各自的验证方式（用户推理：没有 key path 的 Change 不能称为 Change）。在 guidance/references/propose/closing.md 的计划一致性检查中加自查项："design.md names the key-path guarantees and how each is verified." 不做 CLI 格式检查（标题随 proseLanguage 变化，且判断是否真是 key path 需要语义判断）。
      Snack 不强制写明 key path；Apply/Quality 沿用 apply/implementation.md 中“未写明时按 common 的 Key path 定义自行识别”的兜底。
  - identity: remove-convergence-check
    nature: normative
    decision: accepted
    content: |
      删除收敛检查（连续两轮失败 Review 的阻断全部在 key path 之外即停止修正并交用户三选一）。理由：两次 Apply 中从未触发；其目标已由覆盖策略承担，覆盖范围内的阻断是应修的现实缺陷，为此打断会增加等待；同一保证反复失败仍由 apply/repeated-failure.md 处理。
      影响：guidance/references/quality/review-findings.md 中 Convergence check 段；guidance/references/quality/correction-review.md 中两处 "apply the convergence check"；Semantic Model 中 quality-orchestration 的 Section《边界发现的收敛检查》，以及 apply、quality、apply-quality-integration（含 Acceptance Case「连续两轮只剩边界发现时交用户裁定」）中的相关条款，由 Propose 写入 Delta。
  - identity: review-test-scope
    nature: normative
    decision: accepted
    content: |
      测试范围只在 guidance/references/quality/review.md《Reviewer delegation (all Review kinds)》第一段开头定义一次，适用于所有 Review：
      "Before each Review, run the required tests: those covering the changes under review and what they could affect, or the full suite when you cannot bound that effect."
      该文件已有的 "run the required tests" 写法保持不变。
      删除 guidance/references/quality/correction-review.md 开头的 "Use this after a full-change Review fails, once the corrections are committed and the required tests have run."（读取时机已由调用方 review.md 给出，前置条件由上句统一覆盖）。
      背景：dev-testing 全量约 33 次、合计约 7.3 h，原因是 "required tests" 未定义，Agent 倾向跑全量。
  - identity: optimizer-no-coverage
    nature: normative
    decision: accepted
    content: |
      Optimizer 不读取覆盖策略文件；Optimizer 的项目要求通过其 stageRules 提供。
  - identity: internal-agent-stage-rules
    nature: normative
    decision: accepted
    content: |
      stageRules 增加内部 Agent 的键：reviewer、optimizer、experimenter（具体键名 Propose 定）。各内部 Agent 自行读取自己的规则，不再依赖主 Agent 在委派中转交；仍不继承 Apply 规则。common 中 "Internal Optimizer, Reviewer and Experimenter have no stage keys..." 等相关表述需相应修改。
      审查覆盖范围仍只由覆盖策略文件与 Contract/design 决定，不通过 reviewer stageRules 调整（Agent 推导，避免两处冲突）。
  - identity: full-review-after-incremental
    nature: normative
    decision: accepted
    content: |
      增量复审通过后仍由新 Reviewer 做 full-change Review 的流程不变：两个 Change 中它都发现过主场景缺陷；其耗时主要来自刻意构造案例，预期由覆盖策略减少。
  - identity: reach-naming
    nature: normative
    decision: accepted
    content: |
      概念命名：英文统一为 reach，中文为“保证边界”。配置键 reach，命令 xirang config project --read reach，默认文件 guidance/references/quality/reach.md（生成到 .xirang/references/quality/reach.md）。本记录中已确认措辞里的 coverage（指保证边界的用法，含 "--read coverage"、"Its coverage is ..."、"within that coverage"、"the guarantee's coverage"）统一替换为 reach；动词 "reach or break it" 改为 "satisfy or break it"。已有提示词中同一概念的 "the guarantee's coverage"（reviewer.md、apply/implementation.md、open-ended-coverage 片段等）一并改为 reach。Record 覆盖、tasks 覆盖、测试覆盖等其他含义的 coverage 不改。
      原因：coverage（102 处）与 boundary（41 处）在 guidance 中已有多种含义，易冲突。
  - identity: verification-method
    nature: normative
    decision: accepted
    content: |
      验证方式：
      - CLI：持久单元测试，扩展现有 config 测试。覆盖 --read reach / --read decomposition 输出来源路径与全文；文件不可用非 0 退出并给出 Agent 上报提示；默认文件缺失提示 xirang update；绝对路径（含 Windows 盘符）与项目根相对路径；简写名被拒绝并提示改用路径；stageRules 接受 reviewer/optimizer/experimenter 键。原有 decomposition 简写名测试相应修改或删除。
      - 提示词：三层取证。(1) 指令文本：重新生成后检查投影文本，持久测试只断言协议性内容（如 --read reach）。(2) 命令结果：在真实项目中运行提示词中的命令。(3) Agent 实际行为：一次性对比实验，不保留为持久测试；以历史 Quality 记录中的 Review 意见为旧提示词基线，不重跑基线。历史主场景缺陷与明确承诺但罕见的缺陷各独立重审两次，仍应 CRITICAL。历史恢复负例的原始失败和措辞歧义如实保留；它不是通过证据。G3 负例改用预注册的单变量对照（每条件两次，四个独立上下文）：同一不发布的内部夹具人工设为 fixture-grid 时 formatRow 返回 unsupported layout；相同实现、任务、产品入口和默认 reach，仅 D1 一条设计承诺不同。未承诺对照版式时该情况不阻断（至多 WARNING）；明确承诺返回 sample label 时应为 CRITICAL。评分只看该特定条件及理由；无有效证据、只提疑问或未读适用策略不算通过。结果只证明对给定情况的分级，不能证明不主动寻找、旧误阻断已消失或 Apply 用时下降。
        另验证一个提问场景：把一条失败 Review 交给主 Agent，检查提问包含 key path 状态、问题类别、用户未见过的工具结果，且不重复已告知内容。
        具体提交由 Apply 按上述标准挑选。第 3 层测试模型：llmgw/gpt-6.2-sol（用户指定）。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects: {}
-->
