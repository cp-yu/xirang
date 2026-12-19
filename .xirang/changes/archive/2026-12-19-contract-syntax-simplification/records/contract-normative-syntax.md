---
entity: confirmed-design-record
change: contract-syntax-simplification
semanticModelFingerprint: 1c6fb10ccd5f9adcff3a574f6f806b4a620789071baf977f12fe09c8ded4af21
---
schemaVersion: 4
context: change
relatedIdentities:
  - section
  - acceptance-case
  - element-contract
  - authoring-conventions
  - validation-commands
  - semantic-validation
  - semantic-delta-entry
  - agent-prompt-guidance
  - framework-identity
  - example
  - mechanism-expression-authoring
entries:
  - identity: combined-change-scope
    nature: informative
    decision: accepted
    content: |
      用户确认把用词调研 T15（取消 SHALL / MUST 校验、`## Contract` 标题、`authoring.md` 抽象层级规则）与 T6a（Acceptance Case 改名为 Example）合并为同一个 Change，并作为调研后续 Change 中最先实施的一个：T16（CLI 文本与命名）、T6（定义层级对齐）和 T10（正文修订）都依赖本 Change 定下的语法与写作规则。
  - identity: remove-section-keyword-check
    nature: normative
    decision: accepted
    content: |
      用户确认取消“每个 Section 必须含 SHALL 或 MUST”的校验，并认为这是早期版本的要求，不适合现在。
      依据：该规则来自 OpenSpec 时期（2025-08 `cb0d6f318` 为 requirement 引入）；Element Contract 按定义就是 Element 的完整规范性语义，内容无须靠关键词才具有规范效力，关键词只在区分强度时有用；强制关键词制造套话——现有模型 83 个 Key Acceptance Cases 导语几乎都是为过校验而写（如“以下场景 SHALL 按实际输入、操作与可观察结果验收。”），805 个 Section 中 462 个恰含一个 SHALL。
      放宽对用户现有模型兼容。降为 warning 被否定：作者与 Agent 仍会为消除提示写套话。
  - identity: contract-heading
    nature: normative
    decision: accepted
    content: |
      用户确认 Contract 的容器标题由 `## Specification` 改为 `## Contract`，并按 `framework-identity` 的无兼容层合同直接切换：解析器只认 `## Contract`，遇到 `## Specification` 时与其他容器外内容一视同仁，报通用诊断（见 `contract-switch-details`）；不做新旧双读，也不提供迁移脚本。本仓库与用户项目都由 Agent 依诊断把该标题行全局替换为 `## Contract`，用户认为这一替换足够简单，Agent 自己就能处理。发布说明标注破坏性变更。
  - identity: contract-term-rationale
    nature: informative
    decision: accepted
    content: |
      保留 Contract 而非改用 Specification 的理由（用户认可）：Contract 来自 2026-07-22 `unify-opsx-semantic-model` 的 Typed Element Contracts，原为 Element Kind 声明的承担内容、Spec 为承载文件；两层合并后标题未改。SDD 工具（Spec Kit、Kiro、OpenSpec）的 spec 多指按功能或变更写的需求文档；Contract（Element 对使用方承担的义务与保证）更贴合按 Element、长期有效、逐层细化的规范，也与“子 Element 不违反父 Element 的保证”一致。不是为回避 Specification 而选的词。
  - identity: example-rename
    nature: normative
    decision: accepted
    content: |
      用户确认 Acceptance Case 改名为 Example（中文“示例”），承载它的 Section 由 `Key Acceptance Cases` 改为 `Key Examples`（关键示例）。
      含义已变化，不能叫“验收案例”：Example 不是必写内容，而是增补出来的内容，用具体条件、动作与结果证明或补足 Contract 中其他 Section 的规范，具有规范效力。
      依据业界 Specification by Example / Example Mapping 的“规则 + 关键示例”结构；也使 Acceptance Criteria（验收标准）、Example（示例）、Test Case（测试用例）自然区分。中文不用“实例”，因为它在本项目指 Kind 的实例。
  - identity: abstraction-level-rule
    nature: normative
    decision: accepted
    content: |
      用户确认在产品写作指导 `authoring.md` 补充“抽象层级”规则：命令、路径、字段名等具体接口细节只写在负责该接口的 Element 中；其他 Element 提到时写概念名，必要时用 Element 链接指向负责者，不重复具体值。
      判断依据是“该具体值是谁的承诺内容”而非层级高低（如 `framework-identity` 负责 `xirang` 可执行名与 `.xirang` 工作区名，写在第 2 层是对的）；`design.md`、`tasks.md` 不属模型，不受约束。
      用户确认的修订（经逐类推理）：其他地方只在某条承诺或示例的要点依赖确切值时重复写出（如跨 Element 约束“Record 的 `semanticModelFingerprint` 必须等于某处报告的指纹”、要点依赖具体文件或命令的示例），此时重复有意义——接口变化时该承诺或示例本就需要重审；示例不另设例外，由同一标准覆盖，要点不依赖确切值时写概念（如“没有 Quality 记录”）。
      理由：本层用概念写完整承诺即可，不把子层细节上提（补足 `authoring.md` 现有的“本层完整、子层细化”）；接口改动只影响负责者；上层易读；Element 链接使 `xirang arch impact` 能追踪依赖。
      实例：`.quality.json` 现出现在 7 个 Element，负责者只有 `quality-writeback`、`quality-cli-gate`；`xirang-definition.md` 第 297、347 行在定义层级写出具体路径。
      对外接口（命令、选项、输出字段、持久化文件路径与格式、配置键、错误码、Git 层面行为）可以写入负责它的 Element；内部实现（函数 / 类名、平台 API、内部数据结构）不写入模型。该标准已在 `authoring.md` 中，现有模型的违例源于标准新近加入、旧内容未更新，随正文修订处理，不属本 Change。
  - identity: keyword-removal-scope
    nature: normative
    decision: accepted
    content: |
      Agent 推导的移除范围（用户无异议，属 Agent 推导而非用户确认）：删除 `containsShallOrMust`（`src/core/parsers/section-text.ts:72`）及其在 `validator.ts:101-107`、`change-compiler.ts:247-252` 的调用；诊断码 `SECTION_NO_NORMATIVE_KEYWORD` 从 `diagnostic-registry.ts` 退役，不保留兼容；删除消息常量 `SECTION_NO_SHALL`，改写以 SHALL 为例的 `SECTION_PROSE_EXAMPLE`；`guidance/references/model/authoring.md:74` 删除“Put a standalone uppercase SHALL or MUST …”及仅为关键词判定服务的说明；模型中陈述该规则的内容（`authoring-conventions` 第 26、28、34 行，`section` 第 33 行，`semantic-delta-entry` 第 80 行，`validation-commands` 第 127、133 行的关键词例子）随之修订；相关测试（validate、output、change-compiler、contract-validation、expected-model-writeback、view、archive、validation、e2e semantic-browser-publication）按新行为调整。
  - identity: section-content-rule
    nature: normative
    decision: accepted
    content: |-
      用户确认：现行 `SECTION_NO_PROSE`（Section 在首个 Acceptance Case 之前必须有正文）改为“Section 不能完全为空”，Key Examples 不设特例；Key Examples 只有示例、没有导语即合格，由此消除为过校验而写的导语。
      用户确认代码块算内容（与现行规则不同，现行不把代码块当正文）；HTML 注释在 Markdown 中就是注释，不算内容。
      Agent 推导（用户无异议前为推导）：凡会被渲染的内容都算，包括 Example、表格、非注释的原始 HTML 块（现行规则下 `<template>` 等原始 HTML 块不算正文，将改为算）；只有空白与注释不算。
  - identity: strength-expression
    nature: normative
    decision: accepted
    content: |-
      用户确认：Contract 中写入的内容都是必须遵循的承诺（Semantic Model 是 source），不设规范关键词体系——不使用 SHALL / MUST / MAY 等标签词，也不规定固定的中文对照词表。用户认为 SHALL / MUST 是弱 Agent 时期为形成规范而设的要求。适用于产品指导（所有用户项目）与息壤自身模型。
      Agent 评估（用户认可）：自然语言加 Contract 已允许的表达形式（表格、决策表、状态机、公式、伪代码、代码块、Example）足够，前提是三个条件：
      1. 结构分离（已有）：Contract 只写承诺与 Example，理由与本次方案写在 `design.md`、Decision Record。
      2. 措辞精确（需在指导中写明）：允许与禁止作为承诺内容明确写出（可以 / 不得 / may / must not）；不写“建议 / should”，也不写“尽量”“通常”“适当”等含糊修饰；用户允许的灵活空间（可以 A 也可以 B）与尚未决定的业务决策分开写清。`business-specification.md` 已要求区分 required / permitted / prohibited 及灵活空间与未决决策，只需补“不写含糊修饰”。
      3. 复杂条件用合适载体表达，边界用 Example 钉住（已有）。
      区分：允许与禁止是承诺内容，去掉会改变意思；SHALL 只是给本已必须成立的陈述加标签，去掉意思不变。SHOULD 在给 Agent 的 source 中有害：Agent 无法判断何时可例外，应把例外条件写明。
      评估依据：RFC 2119 关键词区分规范句与说明句的作用已由文档结构承担；按句子关键词计数或追踪在息壤中未使用（按 Section identity 追踪）；Anthropic 提示词最佳实践指出新模型对强调更敏感，“CRITICAL: You MUST”类写法会导致过度触发，宜用正常语气；中文正文夹 SHALL 造成中英混杂。EARS（WHEN … THE SYSTEM SHALL …，Kiro 等使用）的价值在“触发条件 → 响应”模板，可作可选写法，不需强制关键词。
      局限：“去掉关键词后 Agent 执行不变差”基于推理与厂商指导，未在本项目做对照实验；用户同意不做该实验。
      现有模型中的 SHALL 等写法仍可被解析、不强制改写，视为旧写法，由正文修订（T10）改为自然陈述；不在本 Change 中改。
  - identity: example-protocol-names
    nature: normative
    decision: accepted
    content: |-
      用户确认：解析器不再识别示例标题。`Key Examples` 只是普通 Section，示例是其中的普通正文内容；“每个 Element 的示例集中放在 `### Section: Key Examples`”只在写作指导中显式声明，校验器不强制。
      用户的理由：Element 是行为的最小单位，各 Section 分别描述该 Element；某个 Section 讲不清时就在唯一的 Key Examples Section 中增补示例，一个 Example Section 足够。Agent 先前提出的“示例默认放在被说明规则所在 Section”方案（B）因此撤回：同一 Element 内改两个 Section 仍是一次 Delta，B 的局部修改优势不重要，反而增加放置判断与不一致。
      用户确认示例小标题不要求 `Example:` 前缀：Section 名已说明这里是示例，每个示例用四级标题按情境命名（如 `#### 已开始备货时取消`）。
      用户确认保留 Section 名 `Key Examples`：Example 是增补内容，有信息增量；有信息增量就不可删除，不可删除就说明它重要。没有示例时省略该 Section。
      随之删除而不是改名（Agent 推导）：模型 IR 的 `AcceptanceCase` 类型与 Section 的 `acceptanceCases`；解析器对 `#### Acceptance Case:` 的识别（`section-text.ts` 的 `ACCEPTANCE_CASE_HEADER`、`section-blocks.ts`、`parser.ts:144-171`）；序列化中的案例输出（`serializer.ts:25-27`）；重名与无标题检查（`validator.ts:287-300`、`parser.ts:151`）；`arch query`、`candidate` JSON 中的 `acceptanceCases`；语义 diff 的 `acceptance-case` 类型（`semantic-diff.ts`）；`change-compiler.ts:230` 的案例边界检查；`repair.ts` 的 `caseIndex`；`element-references.ts` 对案例正文的单独收集（并入 Section 正文）。Delta 语义不受影响：示例本来就随宿主 Section 的 MODIFIED 变化。
      Semantic Browser 不处理（用户确认，后续将拆离仓库）：`likec4/packages/diagram/src/` 中自行解析 Acceptance Case 的 Contracts 标签与 diff 展示，模型标题变更后会显示为普通文本，留给 Browser 自行处理。
  - identity: contract-switch-details
    nature: normative
    decision: accepted
    content: |-
      用户确认（修订先前 Agent 推导的专门诊断方案）：不为 `## Specification` 设专门诊断，一视同仁。旧标题与其他容器外内容一样落入通用的 `UNSUPPORTED_CONTRACT_CONTENT`，其消息随容器名改为指向 `## Contract`（“Place Contract content inside a ### Section: block under ## Contract.”）。先前推导的 `CONTRACT_HEADING_RETIRED` 不采用。
      Agent 推导（用户无异议）：
      - 容器标题只认 `## Contract`（与现行一样不区分大小写）；序列化器写出 `## Contract`，`contract-links.ts` 的偏移量随之调整。
      - 已归档 Change 不被解析（`list`、`view`、`change-utils`、`workflow` 的发现逻辑均跳过 `archive` 目录），旧文件保持原样。
      - 指导中的说法同步：`guidance/references/artifacts/semantic-delta.md:31`、`guidance/references/build/authoring.md:17`、`model/context.md` 的 “expressed as `## Specification`”。
  - identity: own-model-migration
    nature: normative
    decision: accepted
    content: |-
      用户确认：息壤自身模型的 `## Specification` → `## Contract`、`#### Acceptance Case: X` → `#### X`（798 处）、`### Section: Key Acceptance Cases` → `### Section: Key Examples`（83 处）都直接修改，不写 Delta、不在 Change 中表达：它们不改变 Semantic Model 的语义，走 Change 还会产生自举问题。
      用户确认：为过校验而写的导语套话保留，后续修改相关 Element 时动态更新；现有 SHALL 等写法继续保留，不影响理解。
      修改顺序（Agent 推导，用户无异议，属推导而非用户确认）：两处标题改名在 Propose 之前单独提交——旧解析器可接受（案例内容成为 Section 正文，导语仍含 SHALL，旧关键词校验仍通过），且 Propose 写 Delta 时引用的 Section 标题（Key Examples 即 identity）需先改好；`## Specification` → `## Contract` 在 Apply 中与解析器切换放在同一提交，保证每个提交的模型都能被同一提交的 CLI 解析。
      本 Change 的 Delta 只表达语义修订：描述这些机制的元素（`acceptance-case`、`section`、`authoring-conventions`、`validation-commands` 等），基于已改名的模型编写；模型正文中另有 9 处以文字提到 “Key Acceptance Cases”，都在这些元素中，随 Delta 修订。历史 Record（如 `delegation-handoff-hardening.md`）中的旧 Section 名不解析、不修改。
      标题替换只针对真正的 Markdown 标题，不改代码围栏与 HTML 注释中演示语法的内容（Agent 推导，用户无异议）。
  - identity: guidance-docs-sync
    nature: normative
    decision: accepted
    content: |-
      Agent 推导（用户无异议，属推导而非用户确认）：产品指导已逐处确认（见 guidance-* 条目）。文档同步：
      - `docs/concepts.md`：第 21、114 行 `## Specification` → `## Contract`；Contract 格式示例改用 `## Contract`、`### Section: Key Examples` 与按情境命名的四级标题；“Key elements” 表删除 `#### Acceptance Case:` 与 “SHALL/MUST/SHOULD | RFC 2119 keywords” 两行；删除 “RFC 2119 keywords (SHALL, MUST, SHOULD, MAY) communicate intent” 一段；“Rules and Acceptance Cases jointly define the commitment …” 改为 Key Examples 表述并删除与 `authoring.md` 重复的部分。
      - `docs/xirang-integration.md:19`、`docs/architecture-integration.md:29`、`README.md:28`：`## Specification` → `## Contract`，Acceptance Case 表述改为 Key Examples 中的示例。
      - `docs/glossary.md`：Element Contract 行标题改为现行 `## Contract`；Example 与 Key Examples 行改为“写作约定，解析器不识别”，删除“现行语法 `#### Acceptance Case:`、改名待实施”；“与现有文本的差异”中 Example 协议名一行删除（协议名随删除消失），Acceptance Case 语法与 `## Contract` 两行在完成后移除。
      - `CHANGELOG.md`：标注破坏性变更（`## Contract`、示例不再是结构单元、`acceptanceCases` 字段与 `acceptance-case` diff 类型移除、关键词校验取消）。
  - identity: guidance-authoring-section-body
    nature: normative
    decision: accepted
    content: |-
      用户确认 `guidance/references/model/authoring.md` 第 72–74 行的修改：
      原文第 72 行末 “`### Section:` headers are the only structural unit inside `## Specification`.” 改为 “… inside `## Contract`.”；第 74 行整段删除，即删除 “Use Markdown code fences for code examples. Put a standalone uppercase SHALL or MUST in the Section’s own Markdown prose before any Acceptance Case. Link labels can supply prose; link addresses, link titles, and raw HTML nodes cannot. Ordinary Markdown paragraphs outside those nodes still count; do not infer additional boundaries from HTML tags.”
      理由：SHALL / MUST 要求已取消；“哪些内容算正文”的说明只服务于关键词判定；“Section 不能完全为空”由 CLI 校验，指导不重复；用户认为 “Use Markdown code fences for code examples.” 也可删除。
  - identity: guidance-authoring-key-examples
    nature: normative
    decision: accepted
    content: |-
      用户确认 `guidance/references/model/authoring.md` 第 76–86 行由 “## Acceptance Cases” 改为：
      ## Key Examples

      Use examples in discussion to clarify intent.

      Rules and examples together define the Contract's commitments. Use rules to express general behavior. When a concrete scenario and its expected outcome can resolve an ambiguity more effectively than elaborating the rule, express them as an example.

      Check each example's outcome against the user's intent and the rest of the Contract.

      Group all of an Element's examples under `### Section: Key Examples`. Omit this Section if there are none.

      Start each example with a level-4 heading that names the situation, and specify the relevant conditions, inputs, actions, and expected observable outcomes.

      理由：原第三段已表达“规则说不清时用具体情境补充”，即 Example 的增补含义，只替换名称；“all of an Element's examples” 对应示例集中在一个 Section；去掉 `#### Acceptance Case:` 前缀，改为四级标题按情境命名。第 26、32 行的 “Acceptance Cases”“acceptance scenarios” 属机械改名，另行确认。
      用户修订（同次讨论）：删除 “Preserve confirmed examples and select additional examples for the information they contribute to the Contract.”。“保留已确认示例”属于动态更新，由 “Revising an Element” 一节第 32 行（机械改名为 “confirmed examples”）承担；“按信息增量挑选”已由第三段“具体情境比细化规则更能消除歧义时才写示例”表达，避免重复。
  - identity: guidance-contract-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认在 `guidance/references/model/authoring.md` 第 56 行（“Match the scope and strength of each commitment …”）之后新增一段：
      Everything a Contract states is binding. State explicitly which behaviors and outcomes are permitted and which are prohibited. State each commitment definitely; where it depends on circumstances, state the conditions. When multiple outcomes are possible, distinguish the flexibility allowed by the user's intent from decisions that remain unresolved.
      并删除 `guidance/references/model/business-specification.md` 第 18 行整段（“Make clear which behaviors and observable outcomes are required, permitted, or prohibited. When multiple outcomes are possible, distinguish the flexibility allowed by the user's intent from business decisions that remain unresolved.”），按单一事实来源移入 `authoring.md`：写 Contract 时必读 `authoring.md`，`business-specification.md` 只在写业务行为时读。
      理由：首句说明为何不需要关键词，避免读者把未标 SHALL 的句子当描述；允许与禁止是承诺内容；“business decisions” 改为 “decisions” 以适用于所有 Contract；“required” 由首句覆盖而删去。用户要求第三句不呈现反面写法（不列 should、usually 等），改为正面表述 “State each commitment definitely; where it depends on circumstances, state the conditions.”
      用户提醒：后续修改注意动态更新相关内容的表述，并避免重复描述。
  - identity: guidance-authoring-abstraction
    nature: normative
    decision: accepted
    content: |-
      用户确认在 `guidance/references/model/authoring.md` 第 11 行（“Express each Element's semantics in terms of these abstractions, so that readers can understand its complete commitments at its own level and follow references to explore the underlying details.”）之后追加：
      Specify concrete details such as commands, paths and field names in the Element responsible for them. Elsewhere, refer to the concept or link to that Element; repeat the exact value only where a commitment or example depends on it.
      不新增章节：第 9 行（Element 链接引用、同一知识多处独立出现时提炼抽象）与第 11 行已覆盖抽象层级规则的大部分，只补“具体接口细节写在哪里”。逐类推理（上层自身承诺具体值、上层只需概念、他处仅使用、承诺依赖确切值、示例依赖确切值、退役旧名）确认默认规则成立，并为依赖确切值的承诺与示例补充例外。
  - identity: guidance-semantic-delta
    nature: normative
    decision: accepted
    content: |-
      用户确认 `guidance/references/artifacts/semantic-delta.md` 的修改：
      - 第 31 行 “Element Contract target content is `## Specification`; …” 改为 “… `## Contract`; …”。
      - 删除第 33 行整条：“Each ADDED or MODIFIED Section must contain the uppercase keyword `SHALL` or `MUST` in its own body, before any Acceptance Case headers; keywords only inside case bodies do not satisfy this format check. Restate the confirmed commitment without adding a new restriction.”（后半句原为防止作者为补 SHALL 改动承诺，关键词要求取消后不再需要。）
      - 删除第 35 行整条：“Agent MUST NOT author Acceptance Case operation labels.”（Acceptance Case 不再是结构单元。）
      - 模板第 63–68 行删除 `#### Acceptance Case: <name>` 及 “- <observable acceptance result; use this form only inside Key Acceptance Cases>”，保留 `### Section: <name>` 与正文占位；示例写法由 `authoring.md` 的 Key Examples 一节统一规定，模板不重复。
  - identity: guidance-business-selfcheck
    nature: normative
    decision: accepted
    content: 用户确认删除 `guidance/references/model/business-specification.md` Self-check 第 3 项：“What information does each Acceptance Case contribute to the Contract? Are its expected outcomes observable, grounded in the user's intent, and consistent with the rest of the Contract?”，保留第 1、2 项。理由：三个要点（信息增量、结果可观察、与意图及 Contract 其余部分一致）已由 `authoring.md` Key Examples 一节覆盖，写业务行为 Contract 时必读 `authoring.md`，删除不丢要求。
  - identity: guidance-mechanical-renames
    nature: normative
    decision: accepted
    content: |-
      用户确认以下机械修改（只改名称或删除重复，不改指导含义）：
      - `guidance/references/model/context.md:8`：“expressed as `## Specification`” → “expressed as `## Contract`”。
      - `guidance/references/build/authoring.md:17`：“exactly the `## Specification` section: `### Section: <name>` items, each with a free body and optionally `#### Acceptance Case: <name>` blocks inside `Key Acceptance Cases`.” → “exactly the `## Contract` section: `### Section: <name>` items, each with a free body.”（示例约定由 `authoring.md` 统一说明）。
      - `guidance/references/build/review.md:16`：“whether Acceptance Cases contribute information … confinement of those cases to Key Acceptance Cases … Apply the mechanism and acceptance criteria only to …” → “whether examples contribute information … confinement of examples to Key Examples … Apply the mechanism and example criteria only to …”。
      - `guidance/references/records/compile.md:10`：“as Acceptance Cases in `Key Acceptance Cases`” → “as examples in `Key Examples`”；“Discussion examples alone do not establish acceptance outcomes.” → “Examples used only in discussion do not establish expected outcomes.”（区分讨论中的例子与 Contract 示例，原意不变）。
      - `guidance/skills/explore.md:61`：“Complete Contracts, Acceptance Cases and tasks belong to Propose.” → “Complete Contracts and tasks belong to Propose.”（示例属于 Contract）。
      - `guidance/skills/propose.md:54`：“organize the model and acceptance cases” → “organize the model and examples”。
      - `guidance/references/model/authoring.md:26`：“including rules and Acceptance Cases” → “including rules and examples”。
      - `guidance/references/model/authoring.md:32`：“confirmed acceptance scenarios” → “confirmed examples”（“保留已确认示例”只保留在这一处）。
      生成副本（`.xirang/references/`、`.pi/skills/` 等）由 Apply 中的 `xirang update` 重新生成，不手改。
  - identity: example-element
    nature: normative
    decision: accepted
    content: |-
      用户确认：息壤自身模型中的元素 `acceptance-case` 调整为 `example`——identity 改为 `example`、title 改为 `Example`，仍位于 `section` 下，与 `mechanism-expression-authoring` 同为“Section 内容的表达方式”这一分解维度的兄弟元素。Delta 中以 REMOVED `acceptance-case` + ADDED `example` 表达，`authoring-conventions`（Section: 承诺的范围与强度）与 `element-contract`（Section: 承诺随机制表达）中指向它的链接同步更新。
      依据：Example 有自己的含义与边界（增补性、具规范效力、可选、集中在 Key Examples、不是测试用例或验收标准），单独 Definition 能确立独立概念；Agent 需要它与 Acceptance Criteria、Test Case 的区分。未采用：删除元素并入 `section` / `element-contract`；保留 identity 只改 title（identity 与名称不对应，即调研 G-2 问题）。
      新 Definition 与 Contract 内容待确认；Contract 将按新含义重写（原“仅在关键验收案例大点内使用”“从属于 Section 差量”等描述语法结构行为的 Section 不再成立）。
  - identity: example-definition
    nature: normative
    decision: accepted
    content: |-
      用户确认 `example` 的 Definition（见 structure）。相对原 Acceptance Case Definition：保留“具体条件、动作与预期结果”“与规则共同界定”“不是测试代码”之意；去掉“验收场景”“验收与验证的规范依据”（易与 Acceptance Criteria 混淆）与“独立的差量对象”（已非结构单元）；写入增补性、可选、集中于 Key Examples、普通内容；“不是测试用例或验收标准”用于界定与术语表中 Test Case、Acceptance Criteria 的边界。
      Contract 由 Propose 编写，只写该概念自身必须满足的约束（可选、集中放置、具规范效力、作为普通内容随宿主 Section 变化），示例的选取与写法由 `authoring.md` 规定、不重复；原描述语法结构行为的 Section 删除。
  - identity: model-delta-scope
    nature: normative
    decision: accepted
    content: |-
      Agent 推导（用户无异议，属推导而非用户确认）：Semantic Delta 的语义修订由 Propose 做完整影响分析后编写；Explore 已识别的必改范围：
      - 概念：ADDED `example`、REMOVED `acceptance-case`；`section`（Key Acceptance Cases 相关 Section、正文关键词判定）；`element-contract`（“仅包含 `## Specification`，其下只以 `### Section:` 与 `#### Acceptance Case:`”、链接）；`semantic-delta-entry`（Section “将 Acceptance Case 变化归入 Section”）；`semantic-model`（Section “保持 Acceptance Case Name 唯一”）；`semantic-validation`（规范关键词、案例相关检查）；`authoring-conventions`（SHALL / MUST 结构要求、链接）。
      - CLI 与编译：`validation-commands`、`change-sync`、`arch-query`（`acceptanceCases` 输出与 `#### Acceptance Case:` 呈现）、`xirang-contract-delivery`、`semantic-model-build`（`## Specification`、Build 审查范围）、`arch-impact` / `arch-outline` 中 Acceptance Case 正文的表述。
      - 指导：`propose`、`propose-workflow`、`design-record`、`references-home`、`tasks-document`、`skill-generation`、`agent-prompt-guidance` 中与关键词、Acceptance Case 相关的承诺。
      - 不修订 Semantic Browser 相关元素（`web` 下的 `xirang-diff-overlay`、`text-diff-presentation`、`diff-overview-navigation` 等）：与用户“Browser 不处理、后续拆离仓库”的决定一致，其模型描述随 Browser 一并处理。
      - Key Examples 导语中的 SHALL 与旧写法不在 Delta 中改写（见 own-model-migration）。
  - identity: propose-bootstrap-check
    nature: normative
    decision: accepted
    content: 用户裁决：本 Change 新增或修改的 Delta 内容仍可使用 SHALL 等词，以通过 Propose 阶段旧 CLI 的关键词校验；之后不专门再改一次。Agent 先前建议的“按自然陈述书写并把诊断作为自举例外写入 design.md”不采用。现有及本 Change 写入的 SHALL 均作为旧写法保留，随后续修改相关 Element 时动态更新。
  - identity: acceptance-criteria
    nature: normative
    decision: accepted
    content: |-
      Agent 推导的验收标准（用户无异议，属推导而非用户确认）：
      1. `xirang check` 接受不含 SHALL / MUST 的 Section；只含空白或 HTML 注释的 Section 报错；只含代码块、表格或非注释原始 HTML 的 Section 通过。
      2. 容器标题只认 `## Contract`；含 `## Specification` 的单元报 `UNSUPPORTED_CONTRACT_CONTENT`，消息指向 `## Contract`；序列化写出 `## Contract`。模型、Delta、Candidate 一致。
      3. `#### Acceptance Case:` 与按情境命名的四级标题都只是 Section 正文：`arch query`、`candidate` 输出不再含 `acceptanceCases`，语义 diff 不再产生 `acceptance-case` 条目，Section 级 diff 含示例文本变化；重名、无标题案例检查消失。
      4. 迁移后的息壤自身模型通过 `xirang check --all`；本 Change 可经 `xirang archive` 应用 Delta。
      5. `xirang update` 生成的指导含已确认措辞，不再含关键词要求、`#### Acceptance Case:` 模板或 `## Specification`。
      6. 文档与 `CHANGELOG.md` 按 guidance-docs-sync 同步，破坏性变更已标注。
  - identity: section-empty-code
    nature: normative
    decision: accepted
    content: 用户确认：诊断码 `SECTION_NO_PROSE` 在本 Change 中改名为 `SECTION_EMPTY`（含义变为“Section 完全为空”，代码块等也算内容，原名不再准确），消息说明该 Section 为空；与其他破坏性变更一起写入 changeset，不留到 T16。
structure:
  elements:
    - identity: example
      kind: element
      parent: section
      title: Example
      definition: Example 是 Element Contract 中用具体情境说明规则的示例：当 Section 的规则本身不足以把承诺讲清楚时，用具体的条件、输入、动作与可观察结果来证明或补足它。示例与规则共同确定承诺，具有规范效力；它是可选的增补内容，集中写在 Key Examples 这一普通 Section 中，不是独立的结构单元，也不是测试用例或验收标准。
    - identity: acceptance-case
      removed: true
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
  element:acceptance-case:
    declaration:
      identity: acceptance-case
      kind: element
      parent: section
      title: Acceptance Case
      definition: Acceptance Case 是 Contract 中以具体条件、动作与预期结果确定承诺的验收场景。它与一般规则共同界定合格行为，是验收与验证的规范依据，不是测试代码或独立的差量对象。
    sections:
      - name: 仅在关键验收案例大点内使用
        body: "有具体验收场景时，作者 SHALL 在 `Key Acceptance Cases` 中以 `#### Acceptance Case: <名称>` 组织，写明相关条件、输入、动作及可观察结果；无案例时省略此区。"
        acceptanceCases: []
      - name: 从属于 Section 差量
        body: |-
          Acceptance Case SHALL NOT 作为独立 Semantic Delta Entry；其变化 SHALL 作为宿主 Section 的完整目标内容变化表达。

          - 目标状态为现有验收大点增加案例时，Delta 使用 MODIFIED Section 携带该 Section 的全部目标内容。
        acceptanceCases: []
      - name: 规范约束与测试契约
        body: 实现 SHALL 满足整个适用 Contract。案例可提供测试情境和预期，不决定测试数量；未列举的情形仍按适用承诺判断。验证用来观察承诺是否兑现，不得从现有实现反推预期。
        acceptanceCases: []
      - name: Key Examples
        body: |-
          评估候选验收场景时 SHALL 分别核对与确认意图及其他规则的一致性和信息增量。

          #### 候选案例与机制冲突

          Business Logic 写的是计算器，案例却描述「输入一段文字后输出下一个文字」（LLM 功能）：所述功能与已确认范围冲突，不能编入。

          #### 显然规则的实例化

          计算器的案例写「必须 1+100=101」：只是显然规则的实例化，没有信息增量，不写。

          #### 边界与例外共同决定结果

          离取货还有 55 分钟，但已经开始备货。若普通时间规则允许取消，而异常规则规定备货后不得取消，则请求应被拒绝，预约状态保持不变。这个验收案例有依据，不要求把备货规则再抄到 Business Logic。若 Contract 尚未决定备货后的结果，须先澄清意图，再以规则或案例确定结果。

          #### 每天的边界

          已确认按自然日领取，通则仅写“每位用户每天最多领取一次奖励”。用户在 23:59 领取，次日 00:01 再领成功。该结果排除滚动 24 小时的读法，保留案例即可。
        acceptanceCases: []
      - name: 案例的规范信息
        body: 作者 SHALL 保留已确认的适用情形及其具体数值、时序与例外，按信息增量选取其他场景。具体结果可依据用户意图澄清一般规则的歧义或钉住边界，不要求其已由其余规则唯一确定。结果不得违背已确定的规则或凭空引入无关要求。
        acceptanceCases: []
  element:agent-prompt-guidance:
    declaration:
      identity: agent-prompt-guidance
      kind: element
      parent: references-home
      title: 质量协作指导
      definition: 质量协作指导是在实施和独立协作中按决策点交付的专项指导。它承载共享的 Verification 与 Validation、取证及复审判断依据，衔接委派、评价处置、优化、恢复与完成交接；角色本身的评估与行动权限由各自职责界定，协议格式和记录操作由 CLI 约束。
    sections:
      - name: 从契约出发的行为检查
        body: |-
          Apply、Reviewer 与 Optimizer SHALL 在各自职责范围内使用同一 Verification and Validation 指导，分别判断实现是否符合规定要求、各项改进及共同效果是否在预期使用场景下满足用户意图。

          **实现义务。** Change Plan 与 Expected Semantic Model 共同界定须交付和保留的结果与适用约束。用合适的测试分析与设计技术识别适用条件、相互作用和预期结果。跨步骤或组件的要求须依据组合行为验证。已定方案约束本次实施，背景、否决方案、风险说明及建议本身不构成产品承诺。

          **取证与风险。** 选择适合行为或约束的证据，优先判断本次改进及其共同效果。按风险确定测试范围、优先级和深度，结合实际机制的可能失效方式评估现有覆盖，包括组件交互造成的失效。适用的项目和用户要求仍须满足，包括通过 context、相应 Hook 或其引用的指导明确的测试方法、范围或逐项核查要求。无需项目定制也须取得可信证据。验证投入不增减承诺，已证实的违约须报告并解决。

          **有疑问的承诺。** 歧义影响实现或判断时，说明合理读法及其后果，依赖未决解释的判断留待解决后作出。承诺明确但看似不可行或代价与预期结果明显不相称时，说明问题并建议修订，在目标修订前仍依据现行承诺评估已有实现及证据。受托者分开报告符合性与修订建议，交主 Agent 处置。主 Agent 推动裁决，暂停依赖未决事项的实施和追加验证，继续不受影响的工作。不能以暂停或建议替代证据。

          **交付与读取。** 实施及取证的共同判断依据由 `.xirang/references/implementation/coding.md` 统一提供。各角色在实施或评价 Change 的实现及其证据前按共享条件取得指导，适用于首次工作、修正、自查、独立审查、优化及直接恢复。仅涉及非代码成果或只核实已有证据也适用。当前完整指导可复用。
        acceptanceCases: []
      - name: 可信证据与持久测试取舍
        body: |-
          各角色 SHALL 以能揭示失守的结果观察为可信证据。缺乏依据的情况标为未验证，区别于已证实的偏差。由主 Agent 补齐必要证据；其余缺口按实际影响报告。

          区分验证当前行为所需的证据与值得持续防范的回归。对新增及已有测试，权衡相对其他覆盖的增量保护与维护成本；由实施者在适用要求内选择一次性检查、持久测试或其他有效证据，确定验证边界。没有持久测试本身不等于缺证。

          采信新增或修改的持久测试前，评估可重复性、隔离性、回归检出能力、对保持行为的改动的适应性及诊断价值。核实条件实际到达目标机制、断言可辨别错误。可先运行以调试测试，质量不合格时须修正并重跑。一个测试可覆盖多个验收案例；拆分取决于实际诊断价值，不由条款数或潜在失败原因数决定。使用测试替身时，判断其与真实依赖的差异限制了哪些结论。

          行为改变、职责转移或终止时，运用影响分析定位受影响测试，包括 diff 外、仍通过或不直接调用旧实现的测试。按当前检出能力在同一 Change 内保留或调整有用覆盖，移除过时或冗余的检查。能发现退役行为意外恢复的检查仍可能有用。

          故障复现和优化前建立行为基线分别由诊断指导和 Optimizer 协议承担。
        acceptanceCases: []
      - name: 质量协作与协议交付
        body: |-
          质量协作指导 SHALL 让主 Agent 从实施、委派、意见处置、优化和完成各自的决策点取得适用指导。独立角色自带职责、权限和判断标准；工具适配提供调用方式。主 Agent 提供真实委派依据，等待所需的独立结果，不以自评取代独立判断。取得交付后，导入原件并核实对当前决定有影响的内容。实际交付与仅有委派、已导入与已解决分别判断。恢复工作以 Git、当前目标、任务、正式历史及 Exchange 为依据，不能从交付次序或文件存在推断完成。

          命令与字段格式 SHALL 使用 CLI 的同一份协议定义。`quality/cli.md` 提供命令用法和 Review、OPT 委派输入；Reviewer 与 Optimizer 制品分别取得自己的交付格式。主 Agent 依据诊断和实际状态处理失败，保护原件与历史；无效委派、提交无法核实或发生变化时，不自行替换提交或补写受托意见。旧格式无法读取时保留原件并说明限制。Archive 只按交付需要核对已知事实和取得知情授权。
        acceptanceCases: []
      - name: 按处置对象读取复审指导
        body: |-
          主 Agent SHALL 在处理完一轮发现后从 `xirang config project --read correctionReview` 取得修正复审指导，OPT 结束时从 `xirang config project --read optimizationReview` 取得优化后复审指导。两处按各自实际累计影响、风险和验证证据作决定，不互用另一场景的要求。

          核对原有评价是否仍适用。默认对风险重大或效果仍明显不确定的修正独立复审；对改变多个入口或持久数据依赖的机制、风险重大或行为保持仍明显不确定的保留优化独立复审。影响明确、风险低且已有充分验证时可依靠该验证。项目可以分别要求全部修正或全部保留优化独立复审，也可约定轮次提醒。默认不设轮数上限或提醒阈值。决定需要复审后，由委派指导提供调用方式，复审评价由 Reviewer 交付。
        acceptanceCases: []
      - name: Key Examples
        body: |-
          质量协作指导 SHALL 使各角色按本次要求与目标模型判别实际结果与证据缺口，分别依适用策略判断复审。

          #### 默认配置须连续可用

          新项目生成默认配置，配置检查也能对另一份配置单独通过。须用实际生成的配置作为检查输入并观察通过，才能证明连续操作成立。

          #### 首次故障暴露共享机制

          Formal、Candidate 与 Change 页面共六个导出入口依赖“使用当前所选模型”。发现 Candidate 的 PNG 取错模型后，沿同一选择机制检查其他受影响入口及组合结果，按风险验证；只修点名入口不足以证明共享问题解决。

          #### 普通缺证与实际偏差

          各项成果、组合结果、重要回归和重大风险均已核实。普通非关键的提示文案边界没有验证依据，默认说明未验证，可结束主动检查；已经观察到违反 Contract 的返回内容时必须处理，即使改动很小。

          #### 未声明的环境

          独立检出可复现自查依据，项目只声明 macOS、Linux、Windows。`core.filemode=false`、`.git/info/attributes` 覆盖与 POSIX 非 UTF-8 文件名均无适用承诺且没有现实来源依据，不推定必须逐项验证。若“可复现”有多种影响判断的读法，提出范围疑问。

          #### 检查不能创建承诺

          模型仅承诺 Candidate 提升中断后自动恢复，未要求在刻意更换符号链接破坏恢复后仍成功。模型也未要求接受非标准的 `operation: !MODIFIED` 或 `title: !vendor Root`。追加这些检查本身不产生相应的支持承诺。

          #### 明确承诺优先

          Contract 明确要求脱敏识别刻意取与响应头相同值的 Cookie。按明确承诺核实这种刻意输入；泄露机密有严重后果，缺可信证据时须补齐。

          #### 建议不替代目标

          明确要求从任意损坏 YAML 诊断仍可确定的旧引用，或静态测试拦住提示词的任意同义改写。发现难以兑现时，说明限制并提出修订建议，如损坏时只报告 `CONFIG_UNREADABLE`；未经修订，不能按建议判定符合。已明确的合法 v1 升级 v2 仍须兑现。

          #### 检查后外部状态持续变化

          第三方页面在检查后、动作前仍可随时变化。若承诺对变化后的动作没有明确要求，说明不同解释对判断的影响，交回未决选择。若明确要求操作时状态仍一致且现有方案无法保障，按该要求报告已知差距并另提修订建议。

          #### 有限范围与严格定制

          `update` 承诺刷新全部 24 种已配置工具的受管工作面。承诺覆盖 24 种工具；默认按改进成果、共同机制和实际风险选择证据，项目明确要求逐项核查时检查全部 24 种。

          #### 两种复审各自独立

          项目仅要求所有普通修正独立复审。已通过实际 CLI 验证的低风险诊断字段修正仍送复审；只删除未使用局部变量且已充分验证的优化按默认策略可不复审。若只要求所有优化复审，同一组合中前者按默认策略可不复审，后者须复审。

          #### 写入结果不证明授权顺序

          模型要求只能在用户授权后写入文件。即使最终写入的文件完全正确，也须有能分辨授权和写入先后关系的证据；已知先写入再授权时判为违约，仅知文件内容正确时不能判定授权顺序。

          #### 全部合法文件名

          模型要求正确处理所有合法文件名。Reviewer 按改进目标和实际风险取证，默认不必枚举全部合法文件名。发现某个合法名称处理错误时，即使未列入代表样本也须报告。

          #### 明确的深度承诺

          受审项目明确承诺任意深度，实现明确拒绝超过 100 层的有效输入。即使 Reviewer 认为 100 层已足够，也须报告不符合现行承诺，另提修订建议；不能据此判定通过。

          #### 通过的旧版本检查没有到达版本判定

          检查给出缺少基准块的 `schemaVersion: 3` Record，只断言出现错误。实际先报 `MALFORMED_DOCUMENT`，即使检查通过，也没有旧版本拒绝的证据。可先试运行以定位测试问题。采信前须补全其余有效内容，修正断言并重跑，观察到 `UNSUPPORTED_RECORD_VERSION` 且原件不变，才证明这项拒绝行为。

          #### 文件系统责任改变后的长期保护

          合法模型允许缺少空分区目录后，原有两条重新克隆流程仍通过。当重新检出没有额外的持续回归价值、实际风险是读取或初始化误拒绝缺少空目录的合法模型时，用已有根和 Kind、缺少 `relationships` 与 `views` 目录的真实工作区持续核实读取、校验与从 current 初始化；在相关机制变化时一次性核实重新检出，不因旧流程能通过就长期重复克隆。

          #### 精简索引符合规范但实际任务未改善

          用户希望 Agent 以更低成本正确理解变更范围。CLI 索引完整、准确且省略正文，满足规定的输出要求（Verification）。如果 Agent 在可比任务中仍须逐项获取全部正文、总成本没有下降，就不能据输出符合规范认定需求已满足（Validation）。同一次审查可以评价这两方面的证据。

          #### 替身限定结论

          用测试替身让项目内部的 `detectShell` 返回无法识别 Shell，观察 CLI 报错并退出 1。该结果支持对错误处理的判断，不能证明真实检测函数能正确识别 Shell。

          #### 持续保护与成本

          只有真实安装能发现跨平台安装回归，且长期保护收益值得该成本时，即使较慢也保留。两个入口返回相同结果，但其中一个可绕过必需策略，不能仅凭返回值相同移除对该入口的有效保护。

          #### 配置的作用点

          项目在 `apply.before` 指定全套测试，未向独立角色配置同一要求。主 Agent 遵守该约束；Reviewer 和 Optimizer 各自依据本角色收到的要求独立判断。若三个作用点引用同一份项目指导，各自读取适用内容，均不免除通用证据要求。
        acceptanceCases: []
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
            - Agent 与用户 MAY 使用 `xirang check --change <name> --preview` 查看 concise preview
            - MAY 在 `xirang view` 选择该 active change 查看 Contract 与结构 diff

          - **Review projections 一致**
            - 同一 Formal 与 change inputs 未变化
            - CLI、JSON 与 Web SHALL 使用一致的 identities、operations、counts 与 diagnostics
        acceptanceCases: []
      - name: Verb–Noun CLI Command Structure
        body: |-
          CLI 命名指导 SHALL 优先采用动作明确的顶层命令；具有内聚生命周期的持久资源可使用稳定名词命名空间，命名空间只聚合该资源的相关操作。

          - setup 表达工作区初始化动作。
          - candidate init/status/check/promote 聚合 Candidate 生命周期。
          - 未注册命令应报告不存在，不隐式转发到其他操作。
        acceptanceCases: []
      - name: 模型演进中的目标表达
        body: |-
          Agent SHALL 先依据预期改进识别必须修改的 Element。沿层级、类型化关系、显式引用和搜索结果追查对象内外的影响，包括定义变化的使用方、规则与案例的相互影响。重审抽象层次和职责归属；为层级不能表达的实际协作、依赖与约束维护 [Relationships](element:relationships)，不从链接增减推断关系。

          在这些必须修改的对象内同步维护过时、不完整或不协调的语义与组织，审阅时说明额外修订。仅作为上下文阅读的对象不因此进入差量。表达准确且适合本层时沿用原文，包括用户原话。迁移、合并、拆分与移除时逐一辨别承诺是转移还是终止；保留仍适用的条件、数值、例外、时序与确认案例。重构或文件删除不授权取消承诺。
        acceptanceCases: []
      - name: Key Examples
        body: |-
          撰写者 SHALL 区分实现取舍与规范承诺，保留可判定的行为。

          #### 实现方案排除的归属

          用户仅在本次预览方案中排除自研 HTTP 服务。该取舍写入设计，不据此禁止项目将来采用这种服务。

          #### 迁移职责后查找仍陈述旧要求的 Contract

          失败后的增量复审改由 Reviewer 自行重读失败提交到 HEAD 的差异。起草时，Agent 除修改 `quality-orchestration` 中该流程的 Section 外，还查到 `agent-prompt-guidance` 未改动的 Section「修正审查 reference」与 `references-home` 的 Business Logic 仍要求协调者在续用消息里交代检查方法，一并修订为：协调者只发送失败 findings 与所在提交，Reviewer 自行重读差异并判断修正结果。首次送审前，目标模型中不再同时存在两份相反的要求。

          #### 逐层精化与指定深度

          仅要求层级能按项目需要精化时，写明按需精化，不从中推出支持无限深度。若项目明确要求支持 10000 层，完整保留该承诺，不能因使用罕见而自行降低。

          #### 共享判定和入口职责

          多个入口使用统一版本判定。仅比较规则变化时，修改负责判定的机制；归档读者仍能判断告警方向及操作是否继续，无须阅读比较算法。若某入口的回退条件改变，则维护该入口自己的承诺。

          #### 长期要求与本次路径

          本次选择逐段 `lstat` 来保证证据可读、安全并能诊断失败，模型保留保证，方案保留选型。若用户另要求所有入口始终由统一组件判定，后者也是模型中的架构约束。
        acceptanceCases: []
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

            - 用户运行顶层 `xirang show <change>`、`xirang list` 或 `xirang check --change <change>`
            - CLI 提供对应有效能力，且 `xirang change ...` 不再是已注册 command group

          - **创建 Change 不受影响**

            - 用户运行 `xirang new change <name>`
            - CLI 继续通过 verb-first `new` group 创建 Change

          - **校验全部 Element Contracts**

            - 用户运行 `xirang check --contracts --json`
            - CLI 校验 Formal Semantic Model 中携带 Contract 的 Elements，在 `data` 汇总已校验、通过和失败数，按对象报告的问题保留 `type: "contract"`，不逐项列出通过者

          - **按类型校验一个 Element Contract**

            - 用户运行 `xirang check <element> --type contract`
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
        body: Record JSON SHALL 以 `success` 表达本次调用结果，`data` 仅编码请求的数据或必要交付结果，警告与错误在同一对象的 `diagnostics` 中。无结果、无诊断的写操作成功仅返回 `{"success":true}`；`record check` 作为检查类命令在 JSON 中返回结论数据；失败非零退出。必要的创建文件名正常返回，普通回执不暴露内部来源或目标指纹；选择读取与完整读取各自保留所请求的全部内容。
        acceptanceCases: []
      - name: 核对记录的已确认结构
        body: CLI SHALL 在顶层 Change 校验中将每份绑定 Record 的已确认结构与完整 Expected Semantic Model 比对，在 Candidate 校验中将 Build 来源快照的已确认结构与 Candidate 比对。只核对声明的对象和仍有语义的字段，兼容保留的旧格式元数据不参与比对，确认删除要求目标不存在。冲突须指出来源、对象和字段，阻止对应校验通过。无记录时跳过该项。自然语言的落实由 Agent 判断。核对为只读操作，不写证明文件或维护覆盖状态。绑定清单与 `record status` 的上下文变化判断独立可用。
        acceptanceCases: []
      - name: 通过 check 呈现 Change 差异
        body: |-
          xirang check --change <name> SHALL 完整执行只读 Change 校验。默认模式只报告问题，成功且无问题、未请求预览时静默；JSON 在 `data` 返回 `{change, valid, checks}`，`checks` 分别给出 delta、target、tasks、records 各项结果，批量包含已校验、通过和失败数，未识别对象不计入。--preview SHALL 显式请求当前 Semantic Model 与 Expected Semantic Model 的差异预览，在 `data.preview` 中以 `complete`、对象级 `counts` 与 `objects` 交付，`objects` 与 `xirang expected` 改动索引同形；文本先给出校验结论，再以同一改动索引呈现。不创建展示文件。

          编译未能形成完整目标时，预览 SHALL 给出可计算的对象并以 `complete: false` 与原因标明不完整，文本首行写明预览不完整及原因；仅任务等非目标检查失败而编译成功时，预览 `complete: true`，失败的检查在 `checks` 中标明。

          系统 SHALL 使用同一 Change compiler 取得校验与差异，不注册独立 diff 命令，也不将预览持久化为 Change artifact。`xirang expected` 是期望状态投影命令而非 diff 命令：它使用同一 compiler，只在所投影对象的改动部分以 diff 呈现，不替代 `--preview` 的对象级预览。显式预览返回空变化也是有效查询结果；不能因成功静默规则吞掉请求的预览。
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

          判断依据是理解所用概念的读者能否确定本层承诺何时适用、要求什么和是否兑现。实现途径本身属于持续约束时也须明确表达。
        acceptanceCases: []
      - name: 承诺随机制表达
        body: |-
          Element Contract SHALL 以可独立演进的机制或规则体组织职责、行为与保证。各机制说明适用条件及结果；跨机制或由多个子级共同履行的保证由承担它的层级表达。描述功能行为时还须讲清职责范围、必要排除、规则相互作用、相关边界、异常和可观察结果。

          通则与 [Acceptance Cases](element:acceptance-case) 共同确定承诺。说明性例子留在讨论中；有规范价值的具体验收场景集中在 `Key Acceptance Cases`，无案例可省略该区。作者与审查者核对完整性和一致性，不能以标题齐全或结构校验代替。
        acceptanceCases: []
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
            - SHALL 使用 `xirang setup`、`xirang candidate init|status|check|promote` 与 `xirang-build`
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

          同一组兄弟 SHALL 按一个维度组织。依据部分是否值得独立理解或演进选择精化深度，明确各自的概念边界和对父级的贡献；父级可直接承担其余职责，多项精化可共同实现同一保证。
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
      - name: Key Examples
        body: |-
          多层结构的校验与查询 SHALL 保持一致。

          #### 多层精化合法

          模型使用正常多层 single-parent nesting 且满足全部可选 Metamodel constraints，containment validation SHALL 通过。`xirang arch outline --format json` SHALL 按先序返回各 Element 的 `parent` 与 `depth`，由先序位置与 `parent` 确定子元素，不重复列出 `children`；`xirang arch snapshot` SHALL 在相同层级上完整展开各层 Element 的 Definition，文本以缩进呈现嵌套树。
        acceptanceCases: []
  element:mechanism-expression-authoring:
    declaration:
      identity: mechanism-expression-authoring
      kind: element
      parent: section
      title: Mechanism Expression Authoring
      definition: Mechanism Expression Authoring 定义 Section 中表达业务机制的载体规范：载体不受封闭枚举限制，伪代码、决策表、公式表与事件三元组是常见形态的提示而非强制；伪代码块标注 `pseudocode` 语言、标识符引用稳定 identity，且验证器不强制校验载体语法。
    sections:
      - name: 载体不受封闭枚举限制
        body: |-
          Section 表达业务机制时 MAY 使用任何能完整、无二义表达该机制的载体，并 SHALL NOT 被限定为固定几种形式。

          - **规程型**（跨系统、步骤严密）MAY 使用结构化伪代码，采用中性动词、统一缩进与条件分支表述。
          - **规则判定型**（多维度交叉条件）MAY 使用决策表，避免多层嵌套条件语句。
          - **计算派生型**（金额、积分、分段计价）MAY 使用数学公式与输入输出依赖表，而非循环累加描述。
          - **事件驱动型**（响应外部通知）MAY 使用「监听到事件 → 检查前置 → 触发动作」三元组。
          - 以上四者是常见形态的提示而非枚举；项目以状态机、时序图、矩阵或结构化数据等更贴合语义的形式表达机制时，规范接受该载体。
        acceptanceCases: []
      - name: 载体不得退化为语言级代码
        body: |-
          Section 正文 SHALL NOT 直接搬运编程语言语句，SHALL NOT 使用语言级类型声明、解析调用、遍历下标或指针表达业务机制。

          - 载体应当去除语法噪音，保留业务语义而非机器语言细节。
        acceptanceCases: []
      - name: 载体标识符引用稳定 identity
        body: |-
          载体中的标识符 SHALL 引用 Semantic Model 中的稳定 Element identity。

          - 引用模型元素时 SHALL 使用稳定 identity（如 `apply`、`quality`）；示例：`apply.execute()`、`quality.review()`。
          - Agent 读取载体中的点分标识符时 SHALL 将其作为 identity 查询，SHALL NOT 从 dot segments 猜测固定层级。
        acceptanceCases: []
      - name: 组内允许混合载体
        body: |-
          一个 Section SHALL 允许同时使用多种载体表达同一大点的不同方面。

          - 某 Section 既有步骤序列又有判定规则时，MAY 同时包含伪代码块与决策表。
        acceptanceCases: []
      - name: 载体语法不参与验证
        body: |-
          Xirang 验证 MUST NOT 强制验证伪代码、决策表、公式或其它载体的语法。

          - Contract 包含伪代码块或决策表时，MUST NOT 解析或校验其语法；载体仅作为人类和 Agent 可读的规范表达。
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

          完整专项指导 SHALL 覆盖模型导航、语义写作及业务规格、结构分解及方法编写、证据与测试质量、配置修改、Decision Recording、Quality 与恢复。Decision Recording 指导 SHALL 按动作分为三份：`records/use.md` 承载使用记录（读取、面向用户呈现、记录决定与 Summary 门禁），开始使用记录时以及 Propose、Build 进入时读取；`records/write.md` 承载写入记录（确认即记录、条目写入标准、写入协议），需要写入或修订记录时读取；`records/compile.md` 承载编译记录（Change 记录选择与绑定、写作规则），选择、绑定记录或把记录编入 Change 或 Candidate 时读取。Explore 不读取编译指导。把记录原名复制到 Candidate 的 `records/` 的规则仅 Build 使用，由 `build/review.md` 承载。共享语义写作指导规定当前状态、Declaration/Contract 边界、Section/Acceptance Case 与源意图忠实性；质量协作指导衔接独立取证、委派、评价处置、复审、优化和交付，恢复入口在 Apply。common 承载配置使用核心（context 读取与 hook 作用范围）；写制品才需要的配置规则由 `configuration/use.md` 承载，主 Agent 编写或修订受工作流管理的文档前读取；用户修改请求按需读取 `configuration/edit.md`。

          `apply/implementation.md` 提供实施、修正、验证与提前局部 Review 的判断依据。`quality/review.md` 承载各类 Review 的委派和委派前自查。`quality/review-findings.md` 承载整轮调查、同因问题处理、复发、修正及复审安排。`quality/optimization.md` 承载优化委派、结果处置和后续判断。中断的优化委派由 Apply 的 Resume 指导接续。`apply/output.md` 承载实施完成判断、完成指导、报告与交接。`quality/cli.md` 投影命令与委派输入格式。各入口按决策需要获取指导，委派步骤不重复各类审查的进入条件。

          `model/expected.md` SHALL 统一承载目标语义读取协议：以 `xirang expected <change>` 列出改动对象，按 identity 读取当前问题需要的目标内容，仅需完整改动目标时用 `--all`。协议由使用方触发，与通用模型导航分开交付。

          `implementation/coding.md` SHALL 是 Apply、Reviewer 与 Optimizer 共享的 [实施与证据判断指导](element:agent-prompt-guidance) 的唯一交付来源，承载 Verification and Validation（含可信证据与测试质量）和 Code design（含可测试性）。按实施或评价成果及其证据的需要读取。代码设计优先删除、标准库、平台原生能力、已安装依赖和直接表达，保持职责与控制流清晰、改动易局部化、各部分内聚、依赖显式且最小，不强行拆开相互依赖的部分，只为当前实现的具体收益增加结构。

          `experiments/routing.md` SHALL 承载主 Agent 的实验路由：需要用户实时参与的实验由主 Agent 亲自执行，输出无论大小写入文件、只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 与 Apply 在需要实验时读取。

          `configuration/use.md` SHALL 承载写制品时的配置规则：proseLanguage 作用于新写或改写的自然语言并保留 canonical tokens、`Key Acceptance Cases`与 MODIFIED Section 的原标题；配置与指导不写入制品，除非它们独立描述目标的预期语义；复用已知的全局 context。制品 `.before` 内容由 `artifacts/<id>.md` 中的读取指令取得。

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
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          写入前 SHALL 校验全部 reference 文件名全局唯一及内容工具中立。文件名冲突须报告文件与来源且不写入；包含需专门转换的工具语法时报告 reference 与匹配内容，不写入该 reference。未登记用户文件保持原样，受管前缀本身不证明可删除。

          提交说明由 `git.commitGuide` 指定；未配置时没有附加格式要求，不可用时按项目配置读取规则告警并按未配置处理。配置选中的分解或复审指导无效或不可读时报告具体缺口，停止依赖该项的工作，不以另一份指导代替。
        acceptanceCases: []
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 唯一物理位置

          不同工具生成的 skill 都用项目根标记指向 .xirang/references，同一指南只有一个项目级文件，skill 目录没有 references 副本。

          #### 保护用户内容

          存在自定义方法及用户模板：update 后原样保留；被编辑的受管 reference 按模板刷新，显式 decomposition 配置不被替换。

          #### 默认和用户分解方法

          默认方法文件可读并支持按项目需要逐层精化；配置其他合法方法路径时入口读取该路径，不用默认内容覆盖。

          #### 配置修改按需入口

          普通 context 读取直接遵循 common；用户要求修改配置时，common 指向可读 edit reference，包含授权、范围、字段选择、保留内容、重读校验与报告协议。

          #### 文件名与工具中立校验

          两个模板声明同名 reference 时，生成报告冲突且不写入；reference 含未转换工具语法时定位该文件并拒绝写入。

          #### 不交付提交模板与 Git 方法

          update 后 `.xirang/references/archive/` 只有 abandon.md，`.xirang/references/apply/` 不含 isolation-*.md；Git 隔离方法位于 `.xirang/extensions/git/`。已有项目中受管的旧 `commit-*.md`、`git-handoff.md` 与 `isolation-*.md` 被删除，用户自建文件保留。

          #### 跨平台定位

          Windows/POSIX 均能按项目根定位同一 reference。

          #### Decision Recording 指导按用途载入

          Explore 按需读取使用和写入指导。Propose、Build 在需要选择或编译来源时读 `records/compile.md`。复制原名快照的规则只在 `build/review.md` 维护。

          #### 按组子目录交付

          至少配置一种 Agent 工具时，setup 或 update 交付表中全部 38 份分组 reference。Propose 从 `propose/drafting.md` 取得起草指导，四分区差量写作从 `artifacts/semantic-delta.md` 取得。`.xirang/references/` 顶层不生成平铺受管文件。Windows 与 POSIX 上得到相同的组目录与文件名，正文引用均为 POSIX 记法。

          `xirang setup --tools none` 交付 18 份公共参考，含 `cli/use.md`、默认分解方法、两份独立复审指导与 `configuration/use.md`。在没有自定义的项目上，配置检查能读到所有默认文件；不安装工具 skill 或 `quality/review.md` 等阶段专属参考。无工具工作区的 update 不扩展到阶段指导。

          #### 旧平铺文件清理

          已有项目含带托管标记的 `.xirang/references/xirang-artifact-tasks.md`、无托管标记但内容与已登记已知版本一致的 `.xirang/references/xirang-model-context.md`、用户已修改且无托管标记的 `.xirang/references/xirang-test-quality.md`，以及用户文件 `.xirang/references/c4.md`：update 删除前两个，保留后两个。

          #### 空路径的责任取决于契约

          两例均为调用方收到空路径：生产方承诺永不返回空值时应修生产方；空值合法且调用方负责处理时应修调用方。各自用实际路径验证原故障与应保持的相邻行为，不能以复述根因或一律修改上游替代。

          #### 意外故障与偶发绿灯

          新功能预期的红灯不导致加载诊断 reference；随后发生独立的意外失败则读取。同一偶发故障重跑成功但没有修复证据时报告本次未复现，不报告问题已修复。

          在先退役、后来出现独立意外故障的场景，Apply 对照现状与目标后只读取退役指引；计划内红灯不触发诊断，观察到意外故障后才读取诊断。当前条件不满足却读取（包括提前读取），或条件满足而漏读，均不通过。

          #### 同一解析器仍承担有效职责

          旧解析器不再负责新格式、但目标仍承诺读取用户已有的旧格式文件：只移除重复的新格式解析逻辑，保留旧格式读取能力。

          #### 取消 v1 支持而不处置已有文件

          目标明确取消打开 v1 项目、未授权处置已有数据：删除专用 v1 读取器及 fallback，用户磁盘上的 `.v1` 文件保持原样。若受审提交仍能经旧 fallback 打开 v1，且升级时误删 `.v1` 文件，Reviewer 分别就残留路径和未授权删除报告提交证据；不代为修复。

          #### 已发布接口在仓库内没有调用方

          已发布接口没有仓库内调用者，Change 又未授权破坏兼容：说明影响交用户决定，不据此删除；已有明确的不兼容变更授权则按授权范围执行，不重新请求同一授权。

          #### 收归后起草入口仍加载旧指导

          决策分级收归 common 后，Propose 入口已引用共享分级，但起草 `design.md` 时经 `propose/drafting.md` 加载的 `artifacts/design.md` 仍要求“重大架构权衡先询问用户”。Apply 从 Propose 的实际入口追到该制品指导，在首次送审前发现并对齐。对齐后，用户已确认“持久化后才回报成功”、项目证据表明异步确认不满足该约束时，Propose 直接记录同步确认的选择及依据；真正未决的取舍才交给用户。

          #### 返回探索按需加载

          独立进入 Explore 只使用完整入口。Propose 成文中与 Apply 实施中遇到待探索问题时，都从发起处读取同一份 `explore/return.md`。选项和影响已清楚时直接请用户裁决，不加载返回指导。

          #### 更新后的旧路径与用户文件

          项目的 `quality/seal.md` 有托管标记，`apply/partial-review.md` 由用户独立编写且无受管依据，另有 `quality/my-review.md` 作为项目复审指导。update 清除前者、保留后两者及项目选择。新工作面从实施指导得到提前审查条件，无需读取旧路径。

          #### 配置未指定提交格式

          项目未设置 `git.commitGuide`，Apply、Optimizer 与交付后的 Archive 均能按实际改动编写简洁说明。指导文件不可读时报告告警，不寻找内置模板。

          #### 指导退役与用户文件同在

          Windows 与 POSIX 项目中，`quality/reach.md` 与 `quality/open-ended-reach.md` 带托管标记，另有用户自定义 `docs/custom.md`。update 清理两个登记的受管文件，保留用户文件与配置原件；若其中一个同名文件缺少受管依据，则保留它。新装和更新后的工作面均不交付或依赖这两份指导。

          #### 按文件名和归属更新

          Windows 的 `C:\work space\demo` 与 POSIX 的 `/work space/demo` 上更新已选工具，均能从使用处取得 `model/expected.md`；移除有托管依据的 `implementation/external-systems.md`。同名但无归属依据的用户文件和相邻自定义文件保留，不因路径相近而删除。

          #### 按精确相对名退役测试指导

          Windows 项目根 `C:\work\demo` 与 POSIX 项目根 `/work/demo` 下各有受管的 `.xirang/references/testing/test-quality.md`，同目录还有用户的 `custom.md`。更新后旧受管文件和读取它的入口消失，用户文件原样保留。再次更新不重建旧文件。若同名文件无受管标记也不匹配登记版本，则保留它；新安装不生成该文件。

          #### 复审文件更新的所有权边界

          旧项目有受管的 `quality/reassessment.md`，同目录的 `opt-reassessment.md` 已由用户自建，不含受管标记且不匹配登记版本。更新后两份新默认指导可用，仅清理前一份受管旧文件，用户文件保留，不因仍存在同名旧文件而改用它。
        acceptanceCases: []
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
      - name: 以独立机制划定 Section
        body: |-
          Section SHALL 表达宿主 Element 在自身抽象层级上一个可独立演进的机制或规则体，连同它蕴含的承诺。只有当一个机制能够单独新增、修改或移除时才划为独立 Section；SHALL NOT 按句子、`SHALL` 数量或单条承诺机械拆分。

          - 机制内部的步骤、规则、条件与结果留在同一 Section，可用无 identity 的子标题自顶向下组织；只有值得独立维护的机制才提升为独立 Section。
          - 只复述 Declaration Definition 或 sibling Sections 而不增加规范承诺的内容不构成 Section；独立的不变量、顺序、原子性、一致性与完成条件仍须表达，但不要求各自成为 Section。

          需要独立定义含义与边界的概念由子 Element 表达；在当前概念下规定什么必须成立的内容归入 Contract。可自主命名时，标题 SHALL 以细节演进后仍适用的机制或规则体为名。
        acceptanceCases: []
      - name: 正文载体与表达边界
        body: |-
          Section 正文 SHALL 以最能完整表达该机制的形式书写，SHALL NOT 被限定为固定载体或固定子标题结构；规范 SHALL NOT 因缺少某类结构、某个子标题或某种载体而判定 Section 无效。

          - 载体可以是散文、列表、表格、决策表、公式与输入输出依赖表、伪代码块、事件三元组、状态机、时序图或其它更贴合语义的形式，一个 Section 可混合多种载体。组内子标题不构成 identity，不参与差量寻址。
          - 正文 SHALL 保留原文；规范关键词按 Markdown 正文文字判定，不把示例或链接标题当作承诺。Markdown 注释块中的 Section 与 Acceptance Case 标题不产生身份，不需解释块内 HTML 标签。
          - 正文中对语义对象的引用 SHALL 使用其稳定 identity；读取点分标识符时将其作为 identity 查询，SHALL NOT 从 dot segments 猜测固定层级。
          - 正文表达规范语义与机制，SHALL NOT 直接搬运编程语言语句、遍历下标、指针或语言级数据结构 API；仅约束本次演进的实现选择、被否决方案与代码组织说明归入 `design.md`，表达机制可使用中性动词与统一缩进。
        acceptanceCases: []
      - name: Key Examples
        body: |-
          寻址 SHALL 以 Section identity 为准。

          #### 内部子标题不构成差量目标

          Business Logic 中有“超时处理”子标题时，只能以 Business Logic 的 Section identity 寻址，不能单独以该子标题作为 Section 差量目标。
        acceptanceCases: []
  element:semantic-delta:
    declaration:
      identity: semantic-delta
      kind: element
      parent: change
      title: Semantic Delta
      definition: Semantic Delta 是 Change 中相对于当前 Semantic Model 表达本次演进所引起模型变化的条目集合。它与当前模型共同唯一确定 Expected Semantic Model，区别于对本次实施的安排。
    sections:
      - name: 唯一确定目标模型
        body: |-
          Semantic Delta SHALL 由一组 Semantic Delta Entries 构成，并与当前 Semantic Model 共同唯一确定 Expected Semantic Model。

          - **应用完整 Delta**
            - 同一 Change 的全部 Entries 一并应用
            - 结果是唯一的 Expected Semantic Model

          已初始化工作区没有语义内容时，首个 Change SHALL 以有效的空实体集作为运算基准。全部 Entries 的应用结果仍须满足完整模型的规则。

          目标模型 SHALL 表达演进后持续成立的项目要求。已有承诺满足要求时无需条目。没有模型变化时集合为空，目标即当前模型；空差量的完成标记不属于 Entries。分区按实际变化使用，仅有关系或视图变化时不制造 Element 差量。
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
            - payload SHALL 包含 stable identity、kind、parent、title、definition 与完整的框架目标属性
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
        body: ADDED 与 MODIFIED SHALL 给出完整的框架目标属性，省略的可选语义属性在目标中不存在。Element Declaration 与 Element Kind 中的[用户元数据](element:semantic-model) 不参与语义比较，不通过 Delta 增删改；仅改变用户键不构成有效 MODIFIED。REMOVED 仍只声明受作用对象的身份。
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
      - name: 完整目标中的引用闭包
        body: 验证器 SHALL 按 [正文引用](element:semantic-model) 的承载位置和身份检查所校验完整模型的全部显式引用。目标 Element 不存在时报 ERROR，指出引用方及所缺身份。Formal、Candidate 与 Expected 分别在自身状态检查，后者联合应用全部 Entries 后检查，包含未修改的宿主。是否准确使用目标语义由 Agent 判断。
        acceptanceCases: []
      - name: Key Examples
        body: |-
          完整性 SHALL 按所在模型状态判定。

          #### 同批新增与残留

          同一 Delta 添加没有 Contract 的合法 Element D，并在 A 的 Definition 和 B 的验收案例引用 D，存在性检查通过。移除 D 时，即使只剩未改动的 B 仍引用 D，也报错；有同名 Kind 或普通文档链接均不能补足该目标。

          #### 写作判断与语法门槛

          Kind 要求 Contract，只有一个自命名的完整机制且无案例可通过；缺失 Contract 仍失败。其余结构合法时，案例在其他 Section、验收区只有自身正文或有名案例正文为空，均不单独报错；无标题或同区同名案例仍失败。
        acceptanceCases: []
      - name: 通用契约结构
        body: 验证器 SHALL 按 Kind 的契约策略、通用 Section 和案例结构校验，不从业务标题或 `contractFormat` 选择检查。没有固定的业务标题清单或最低案例数。保留 Section 自身正文、规范关键词、标题和同一 Section 内案例名唯一性等通用检查。案例的组织位置、验收区是否有案例、单个案例正文是否充分由作者与审查者负责，解析、查询、差异与写回按实际所属 Section 保留。
        acceptanceCases: []
  element:validation-commands:
    declaration:
      identity: validation-commands
      kind: capability-specification
      parent: deterministic-operations
      title: Check Command
      definition: Check Command 是顶层 check 的确定性校验能力。它支持活动 Change 与正式 Element Contracts 的单项、批量和类型选择。对 Change 联合校验完整目标模型、绑定记录的确认结构与任务结构，按显式请求呈现编译器的差异预览，不修改来源或生成持久审阅制品。
    sections:
      - name: Scope and Non-goals
        body: 顶层 `check` SHALL 只校验活动 Change 或 Formal Element Contract，支持单项、批量、按类型过滤和显式预览。校验成功或失败均不写 Formal、Delta 或审阅制品；不提供 `--artifacts` 或制品级校验。它不解释 HTML 标签语义，不改变 Web 渲染。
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
          `check` SHALL 在允许交互的终端无参数时提示选择。JSON 模式、非 TTY、`--no-interactive` 或 `XIRANG_INTERACTIVE=0` 禁止交互；无选择时打印可用命令或 flags 并退出 1。唯一名称自动匹配；重名说明两类匹配、建议 `--type change` 或 `--type contract`，退出 1 且不执行。显式类型按指定类型处理；未知名称报告 not-found、给出可用的近似建议并退出 1。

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
      - name: Key Examples
        body: |-
          以下用例 SHALL 以实际目标结构、诊断、读回内容及写入前后的状态为准。

          #### 注释不产生结构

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

          #### 块后真实操作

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

          #### 正文按 Markdown 节点取词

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

          #### 只查本次目标正文

          旧 B 缺词，只修改合法 A 时不因 B 失败。同时修改 B 则核对 B 的完整目标正文，包括未变化的行；B 若仍缺词即拒绝。删除 B 只核对操作是否合法，不查已删除的正文。

          #### 验证入口与输出保持独立

          无交互且未选项时退出 1；单项重名时提示指定类型。仅有 warning 时默认不失败，严格模式失败。单独给 --json 不输出差异；显式预览才输出实际可计算的 objects。

          #### 目标格式与无差量声明

          引用有效 Section 且有验证方向的目标不因没有文件或命令而失败；目标缺少验证方向时报错。四分区为空时有 .delta-noop 不报无差量，缺少该标记则报错。

          #### 一个目标引用多个 Section

          G1 有两条 Contract 行，分别指向存在的 `A` / Section "S1" 与 `B` / Section "S2"，并有一条验证方向：任务校验通过。把第二条改为不存在的 `B` / Section "Missing"：报错并指出这条引用。只有一条有效引用的目标仍然通过。

          #### 未被引用的 Delta Section 报警告

          Delta 对 `A` 新增 S1、修改 S2、移除 S3；tasks 只有 G1 引用 `A` / Section "S1"。默认校验退出 0，并有两条 WARNING，分别写明 `A` 的 S2 与 S3。为 G1 补引用 S2，并新增 G2 引用 S3（S3 仍在 Formal Contract 中）后，这两条 WARNING 不再出现。存在任一此类 WARNING 时，`--strict` 使校验失败。

          #### 移除整个 Element 只报一条

          Delta 只有 `B` 的 Declaration REMOVED，`B` 在 Formal 模型中有 S1、S2、S3；tasks 没有引用 `B`：只报一条写明 `B` 的 WARNING，不按 S1、S2、S3 各报一条。任一未跳过目标引用 `B` / Section "S2" 后不再报。若 Delta 同时列出 `B` 的 S1、S3 为 REMOVED，仍只报一条写明 `B` 的 WARNING；引用未显式列出的 S2 也不再报。被移除的 `C` 在 Formal 模型中没有 Contract：不报。

          #### 没有 tasks.md 不检查覆盖

          形成中的 Change 尚无 `tasks.md`，Delta 修改了 `A` 的 S1：校验不报未被引用的 WARNING。

          #### 无目标与独立修正

          修改 A 的 S1 并移除有 Contract 的 B，任务文件为 `## Goals: none` 加合法 R1、R2。无其他问题时 `--strict` 通过，无目标覆盖警告。删去声明、只留空修正标题、前置空 Goals 或为待办 R1 引用不存在的 Section，分别报错。改列 G1 时实际检查覆盖。

          #### 历史引用与当前覆盖

          用户取消配置导出，新增的「配置导出」Section 随修订撤掉。G2 为 `[-]`，保留原引用、Verify 与 Skip，仍合法。跳过的 R1 保留同一引用也合法。引用的 identity 语法非法，或 G2 缺少全部引用、Verify 或必要的原因，分别报错。改为待办或已完成并去掉 Skip，仍引用不存在的 Section，报引用错误。

          若另一项仍需交付的 S2 只被已跳过的 G2 引用，报告 S2 的覆盖警告；已移除且有正式 Contract 的 B 也仅被跳过目标引用时，仍对 B 报一次警告。另有未跳过的目标提供相应引用后，警告消失。

          #### 微调与任务引用

          当前 Delta 另有有效修改。编辑目标时撤掉仅由已跳过 G2 引用的新增 Section，其他内容均合法，写回成功，G2 的依据原样保留。同一初始内容中 G2 仍为待办或已完成时，写回因引用失效被拒绝，原 Delta 不变。换为明确无实施目标且跟踪合法 R1 的 Change，允许写回。

          #### 结构声明与目标不一致

          绑定记录确认 payment 的 parent 为 order，完整目标为 account，即使两种结构分别都合法，`xirang check --change` 和批量校验中该 Change 均失败并指出记录、payment、parent、order 与 account。未确认的 title 不作比较。

          #### 多份来源和删除

          绑定两份记录，第一份已满足，第二份确认删除的 Kind 仍存在，校验失败。移除该对象且完整目标合法时通过。未绑定及其他 Change 的记录不施加结构约束。

          #### 不识别旧式修正

          `- [ ] [code_fix] 描述` 和 `- [ ] [artifact_fix] 描述` 各自触发指向 tasks.md 对应行的格式诊断，附简短提示和当前模板的获取方式。Agent 可据此读取原行。合法 R1 无 Contract 或 Verify 仍通过格式检查。

          #### 单项校验成功与大段正文

          合法业务规格的 Business Logic 超过 500 字符，其他结构、正文与案例均有效。单查与批量都不因长度输出 INFO 或拆分建议。普通单查退出 0 且两条流为空，JSON 单查返回 `success: true` 与 `data.valid: true`。仅将 Business Logic 改为自定标题仍通过；清空 Section 自身正文则报结构错误。

          #### 批量统计与发现失败

          100 项全部通过时 success 为 true，total/passed/failed 为 100/100/0；其中一项失败时为 false 和 100/99/1，诊断定位该项。已校验的 99 个 Contract 全部通过、另一个目录不可读时为 false 和 99/99/0，诊断定位目录。成功的空批次为 true 和 0/0/0。

          #### 任务读取失败仍有可用预览

          指定 `check --change sample --preview --json`，已编译出差异，但 tasks.md 不可读。退出 1，success 为 false，`data.valid` 为 false 且 `checks.tasks` 为 `failed`，`data.preview.complete` 为 true 并含实际 counts 与 objects，diagnostics 指出任务读取失败。去掉 --preview 不交付差异。

          #### 仅跳过目标引用

          只有已跳过的 G1 引用了目标 Section，另有一项 Required Correction 引用它。普通和严格模式均说明没有未跳过目标覆盖并指向承诺与跳过决定；仅此警告时普通模式退出 0，严格模式退出 1，JSON 的 success 分别为 true、false。

          #### 引用核对的职责

          G1 只引用 Proposal「消除重复判定」或只引用 Design「共享判定」，均有一条 Verify，格式通过。增加一条非空的另一方案名，即使写错也不做文本匹配；空白引用、只有 Verify、两条 Verify 或另附失效的当前 Contract 引用均失败。R1 可无字段、仅有引用、仅有一条 Verify 或两者都有。

          #### 目标不完整时的预览

          指定 `check --change sample --preview --json`，Delta 中一个单元 REMOVED 了不存在的 Element，其余单元可编译。退出 1，`data.valid` 为 false、`checks.target` 为 `failed`，`data.preview.complete` 为 false 并给出原因与其余可计算的 objects；文本首行写明预览不完整及原因，不呈现为完整预览。
        acceptanceCases: []
  identity:example: null
  relationship-kind:constrains:
    identity: constrains
    body: ""
  relationship-kind:consumes:
    identity: consumes
    body: ""
  relationship-kind:validates:
    identity: validates
    body: ""
  "relationship:delivery-validation\0validates\0framework-identity":
    source: delivery-validation
    kind: validates
    target: framework-identity
  "relationship:framework-identity\0constrains\0workspace-init-update":
    source: framework-identity
    kind: constrains
    target: workspace-init-update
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
    definition: 25bb990244004f83f5e7fbf345d4bfd06829680c53675808f0b6038c2060e201
    sections: f0e5d4aab1db9f2b0a92b667c7c2ea9682878a1729c5c60d3ad3dd45aa688f67
  element:agent-exchange:
    identity: daef7b1a1a9f0bce26688a5dd06f15e6d61baa10deed3357e27dc61b8820567a
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 957856217ae8325d4eaba8d64ef4988ed21a6c885ccbcb613b67b065ab8ed5a8
    definition: b05b7b3ab23aea22b44b4b40a7ee5f3b87e2b33d373e2ff8ea1232a745862334
    sections: 86c75e49dcf490f401066cc33d735b6113884e3b2e34138b793095186f16936a
  element:agent-tool-integration:
    identity: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 67fa6993a637d1c89cdd72412962280d2f3a96b41376f612d5af38d86cdd3110
    definition: 2e657b49272cd433f90106d346a319cde5bc7c8f2ee15ddbb2f8c9610c3cee05
    sections: 33d6ace3d3d7a83b369f4f5be5cd241d462e71f5a96bd7f7b6338754d8df0527
  element:agent-workbench-projection:
    identity: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 4d014b54a3cd99e6ba969e68afeff21c76fb840b4f91d48a83f9528824f64b1f
    definition: 3035fc0a05cee29e5873439de14bc7120545bc5afc4f57f42a29be7936889bb9
    sections: 53a3eddd24210dea3fbc77d3df8057246ab0eebfe625e453658abd6a3e00bf7c
  element:agents:
    identity: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 21cf98a292e9401545813f9dce5eb1fb63e96c9701376b931f0bd7ed326b78d6
    definition: 80da8396b78f729e35a514911ddc37d9cad1cf4b6a557f81b9591bd1f0f0a73c
    sections: 3e5143761c6d3facc3a8ffe5ee1f2d5c5f5faff141601c1911e6cba970485754
  element:apply:
    identity: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: 417cf9c08b0b8d6c7b661371dbe0bfc75445bb4b2a1ca626afd4e4ca1dcbd8d1
    definition: 874b6e5fbfab53a2e3bb9814430a1b07e58cc72a0254871ae5434a4fadb47c7b
    sections: aa8c675ef025a77c0bb62b40ac189147dfef627407ef396cad929973605abe23
  element:apply-quality-integration:
    identity: 75da9390cee58efcd225244ebb7924de856e0ade9f0951590e0b9a0e375cfdb4
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: a1243c16f7896d658b258ad91c0c9265d17ef73a30082f5024bcc81472b25d28
    definition: cfb66bdc0402137797930867582b6dc46bbfdf787cc77c072d0415828d7e809b
    sections: fb1c913caba7c65dc9141976f054c4ae98b94edd69fac44a63f46f958c3f4c4c
  element:apply-role:
    identity: fa9b7ee342cdaf2ceee230b7787c22057947d0861679566524853aa89bb470a8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 656c41de4a7abf365a6e9a3c33ab7fc12c26069a1cd0448442c20cb4f54e273a
    definition: 2e7d57d17f0f40bc6148885e4b29331cf3d0322ffcc3b0f4b3d6f9c311a54eba
    sections: 621cd3573345b8f17e38b5fd8d93b133c9135f9b8dfd26933a681b72ee9c5ff0
  element:apply-workflow:
    identity: 5a356230cad55254a6d462284b700a018a86a15c779462718ca9fecd15906a57
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 53fe65fe9eb2970a85cf63355e262ee65c15e027393753872f5d5aac00f0132f
    definition: 7fbe024bda3f8bcdd2fe2467fb2e2c830d5c628aa0893dacb57efdb82be06f51
    sections: e192264fa4cc8059bd8071a0d1aad4b3a42fbc6cc05dc5f15baf63399fbba55f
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
    sections: ddcbf5f1f2e69e8037ce4198458b445153c77d157b5fed13c035a2cb91a89708
  element:arch-outline:
    identity: c83a1959fc5522b7d40adf551407a8fe5d1958c3e418e0c1fdbca9811399fe50
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 51650d2eb8e3668c45cb6cd5beda035bbbb7f9ba1ea9caa597dc88d85231e4e1
    definition: b52f06d7fd8653c4af7648179ff05e71a6b822328bc025ab758a9899ce0baf51
    sections: 5ae700df15b4b76ef0977a6101bf972ff965fbb27ca1fa95dd68ed170b576a2d
  element:arch-plan-remove:
    identity: d04a55fa6e6f0960af581ad8030f3cbd422043006de1953668a4d44f1902b7f1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 73148aaf280cd51735652cfa818ba8488d03df08f74552a0ede9179b2b9f9354
    definition: 3f94e6b1a3136603d0c1bfb215fc7621aaeebc5291a3d44627dd8bf300f949ed
    sections: 485d82ebd829f01df8fba62c2677adf8778c748b9d091b13dc31f7a930e8b8eb
  element:arch-query:
    identity: eec4765ca7404ab5a2c492d29a001335fcb46bdf6643f96bfda0bc75c825be23
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 42fb0fd5426770c4c36ec20938d03e91996fe98609a277205f50ab9abfead92d
    definition: 6f76b7eb21abc07b2440396f623b97916267f10f8d07eaef255c8a4b2910b3cb
    sections: a0827c3c4bd539659714f89f5d27d7453cd8954f7757997949048c351d31565a
  element:arch-search:
    identity: 4b2a55ac4d236471bc1ee565b81770e4b4b807e0dcc0d887b8560edf1fff989e
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a6076f1d0e38fab34102f669e76dee6dcca2fe8174aacd749a02160ebb79e92d
    definition: cbc92fae6d1b578f29b657beb227d6cf42f309190f484dba2d040c8108049709
    sections: b257690aef4b5442eca0c989e06ef50822623814dc58ec7a567d57214d293698
  element:arch-snapshot:
    identity: 45374da2bf0aafe1662b251a92815f2439480b26beeddc16ef77f61b80f7dfea
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e3a0da5ceb0c4f3bc0ce6c373cae8cde53cbc7261e87cff69a1d452a51eda55b
    definition: 2b8cd429d15b7c4b0b63c66c675ad9aa00971d2775ff9ac3e102d8eb56d539e4
    sections: ebb7f2a999cfbf59f698eebf6ad686b053fb1f9c2ceb2d902e360af7fdfcfa02
  element:arch-validate:
    identity: 8690888e4c79e9b6d9d393ef1df2997d0c78f210933edf6d7bfa52b061b943a1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 8793ac3d384dc3b43032fc1eb5e2ad1f915930f025af951d4c6e5e2ea8150e85
    definition: ee6e2b92e0e172726ad69b0aad3b4033e3fbd4066664e596c7e5f1fd25351099
    sections: d34858568dcfae9fb9b7c818b1f8478cc0e8ec4737e0d49433c70ae85d5d0160
  element:archive-role:
    identity: 39b74c6f1eb26ed311ff58539d0b5d81cb051a006b6f6ce1051bdc4b8aa2eb20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 0d7a5516af65293799608363a561a803504ae319cb3bb19f24bbadf3d6eb0a98
    definition: ae46813545465754af16bb4b2e13260a1c4ca070055c1ee28179b9e4f4ab7950
    sections: 7f45524bfd0c5cd7cda4186f18f5908e5094795711eed8c36d4867d926cbfe7e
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
    sections: 95b9fc0329d2dd28b9d1c72e753f8975e3266ac2906e159b6f92ef392e6b24c6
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
    sections: 4d0199579b6a0f209e108d96a0888589e088c28e41a4a10e604ff9d1ddd5df1a
  element:candidate:
    identity: 6201e275c993fded1b6a1b7b64f106686c702d9fdff8af32b560aad5d781015c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    title: db6efafb36497e3314b9535cfae8057d1ef7fa7ba0d12fe1bd8b0fb8d52cd9b7
    definition: ea6670cf89d4e94b91494b3afda7655fd026535f7f8297b93517371011c1a976
    sections: 0c8768adf608178d838fceb72eec5859bd140fc8c423956bbb107662c9b6d407
  element:candidate-commands:
    identity: c288d36aaac85a7f284d767439e902f9898e6fe7f749c6dc2924b7326f9dd8ba
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9d55959e9ace19b5a748dfa07b533f95d870b66191f97603fcd14de89284d32a
    definition: 1c02701076531d2edfb6bfdf2bf38f9027520b5172f0aaffb07b7b6ae6c84321
    sections: 63ce6b8ee12afb63453febf3589e371fccafd82112007414cb906c46346d0154
  element:change:
    identity: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: a6b1ba0f36034cb8a7bd6177d21ed52f6411741070965d34871e1f949c8458c7
    definition: a4d1dc4947b4be33d12d531cc8442e0ee456c23cc6bd819111872bf9c2c0ac67
    sections: ffb7187840a0363c2acebd7be29d31f89b17db2f887bd6ba9517f8fcfa21679b
  element:change-archive:
    identity: e636deff29a5f4c9736b06529f3637241bc7b4723d0ef9b4f5443359904d786c
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    title: eaceb283c9fa761daa75490628a22d2725095c9c6f4fa4c8c021e9cea662b6b0
    definition: a4f0f5b102042c80f08671411cb43433ee7ed7d508abed5ae3f4d6caafaf2a89
    sections: 9afc16e98cf05e0d23ff62da2f4fdc89395ee01296c9fcd5f077c9d66f16531e
  element:change-closure:
    identity: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 51e53fecae3107e402a3289a856656aba69599ac6f40a0e2c51ba8d6322fdaa5
    definition: 439ce667b2a5fdf3e6df2a4749f41eab56b9dd06e22e0c870bd09c7ecf0ac7f6
    sections: d7d8487f80f9b1dc6e4cee1cf542ca44b256852fee8ea1f107beb26d1001171a
  element:change-formation:
    identity: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 84cb0440d34dbaaea2cc3901a87cf8a7167bb48c5716d564a26b0387546874eb
    definition: f9eaabcddf0f3ff71d56e9c8f792f10cb04da7193bf73e7cc22c7d4588329530
    sections: 42bf050d8da0280a66ef83da73b76392279f7833714de2f832b1e806ff888ee3
  element:change-implementation:
    identity: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 3596b1bb8b6585684d401d30f69ce92b5a9fac3a434aa4b55c5261e2bf19dce3
    definition: 61689edfb44f3bc7eb2c079f306c5cf578ddd15567e97e6bff1f927b96e4cbee
    sections: d9cffa7667e8faae5e682677f3ba7b1fd6e836ec505a21e4e0682c26ae6dd699
  element:change-plan:
    identity: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 8f9db307efd65815895b439ec910cb2765e097c7d45b30177ce86b48900cdf44
    definition: 8f8067a1c7b95ec2371187ccb4d6fe4a8ead5523b412d15f5fbcc1c00d27d3d7
    sections: cc0fbc37176a84fd8e7769f7e51466357268bb35f4476bdb4b8f23099158555f
  element:change-realization:
    identity: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 08be0bf45ab651b00bf2601bf363244735c649ee5f80e67cf30d6edc42afc3dc
    definition: 741edf678cc6ba819eef3091bd7c7e4ec6815c7a09b224ccde22cf0b3e25b93f
    sections: adc360552e126084864fea653887b0b8f42b53cb4e63ad4465d63c238ceaeee2
  element:change-sync:
    identity: 3bebd566e05278671b5a98ceeab2a79d67df9c7ca26733b1cd944da644ddddd2
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    title: 600dae25da404c60378eeaddd68133c2c5d3fd4c4646801eb7a590e2a99f990a
    definition: a9da209851e76accaf0c28ee220b3ef0ff5a40fce66b33a379a75e6054aa7af5
    sections: b510fc9e2953f26e54f1a17e498dde615815b8468ba50529cd792db826da066b
  element:cli:
    identity: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 071ed5e9e01f128b1d2ea74b8f97331b9ca31e7c94ee97c654a19da4487b2cd0
    definition: 7ac948bce6c2e22107679d440f1b8ae0ddb34960f52600ced01b3a1e1ad2197e
    sections: 4b0a05d6a69d3bd199f4db5c21a398d17b0e4e25ac15b18aeb6d87524e6536e6
  element:collaboration-structure:
    identity: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 8edab7f0c381469c842fc0b70332aeed7ec2a8a7f847c100779425e07899d585
    definition: b2999aed10afd5ef869d1fcca6de2b80b7630618a510eb4d37da8a79b2298b03
    sections: 84310bd749da337805b49f58e2f2b16b5c53a46bd603487850076cefe529d739
  element:command-reference-consistency:
    identity: d8dd3d75e92234d7803b636a53ddf5880a896e7822d7c358fc01167a56bfdfa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: a2f78953ecba4e27f68ad2628167007d998b59a0fb0404eaeeb3643e6e81637f
    definition: f2af96cc4c09567defdd7e379c3ea681a12e36f707647bdfb501e3da2078f4de
    sections: 53509cc98694061eb46b43c0ba0b70498c70453318e503bc15f87353c80a3dd0
  element:completion-command:
    identity: 0c8e46fbf8cee3e7aac234711e0fdcf6f9e1f579d65449bf45693842704124d5
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: b6dacdc32542e12ce4883400da1f37570fc297c71dddbfe1d11eb8745ecf4599
    definition: 32afde3ddbd0b08cae24a64ffb57c1d8b3b15da842190e6686c556a84c7ce5fb
    sections: fdb4a5043ca9956202412aeecd0b096dcee1c8b68bde687174a3714399295d13
  element:completion-introspect:
    identity: 1374009876bb4122a0b95d9e89b58a3c59462bb7a9c571e01c0121300b9ff78c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ec008c1a8836b31f9e5230de7cd7d87992e254be18aa2574dd3ca3058b9e3510
    definition: e486977c94c363b476b46091dcec6d326f4fac10eb58a15c21f9cdd1d592e0ee
    sections: 7a4ac6ba917f173ed47bd0f763f36b4642e61976d0f65ef93c638a656b8af40e
  element:config-command:
    identity: 581fd96082a01af79f6e20d1701b7d02d9770dd75d34d1e996aa9c3222c3e71b
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ca3e4fb40a9be0c7c26cae50599d5e17b828ed8120690082207a0826e769cdb0
    definition: ec9e87548d39a16ee01dead6b4fc2a5476610db5af313373236d310148efb8fc
    sections: b08a08ebcbc9de34286664535f66c3e0fc87e70909058270ab39d5326821788f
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
    sections: ddd7e4b9a945fc8d91447cf03b8638c5e349da733b66ade8379569a1ac636463
  element:design-document:
    identity: ff658c58487a68899650e236782e78c1aacb3d0f70cd4982795353772f07cb8d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: aa307100543212222e9be913caedf04e019606bd82c5f0b6ca636ea9bb798989
    definition: 1d7c6d1261c6a543720b62fce22c9c32d76d3daed76deb2701b934d837001781
    sections: f13176a63d7e430fb4f89f34582fd3df1f70493d0b95572e530690bc73ae3e0b
  element:design-exploration:
    identity: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    title: 4ea5956a9f840a6cf74eb2cd8bfc483fdc479049a7d61fa321c92dab3dbb1cfe
    definition: 9201e595bef5e208a0d29e94350ead5959be90bc04507038b55104f8f7d082bb
    sections: ddc173dedc1ef01bc4e9ce28f096a35e6e1f69884d36b3555499bd3faec7c70e
  element:design-record:
    identity: 2aad0bb9aa1aad5e04172ff95636b7dc399c29d162513ded67e00f7141ef97b8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: ec9e9ed66443d057047bfaab5efb937784e3302231c2f4d796a54a38d90d88a5
    definition: dfd4cd1bb2cb2e907f435af9eee925f9f0370bd33a02ab1418bfdad1b3bc9640
    sections: cfe1e411857f5350527b53a3458fda56a49a03be45aa3b73c35533516b1441da
  element:design-record-operations:
    identity: cfa940c1dd5001488530b8f6327aa421e770558b61d9c072965312e8d2c754ab
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: c2a7de81db2aab654838f9d80b225fa4f992bfbff727971a1fb4e9fbc164c8be
    definition: 5a426fb6f504e81fa429455a1d92b8bfe702a430de42a0eae31564226a545569
    sections: a5bae951dd63fcf477beb10407a713dadab49454238b94e044f2cc8686ab9eba
  element:diff-overview-navigation:
    identity: 9556f905c0f16a20a1c5ae93c7f7a9607d5ad29c29b829e669f79264594e9a65
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    title: dd15b5ec3220d5a89618b7a74b99de62a5a87406a5b5edd393a3ecd7ba59e5ae
    definition: 531d04039b1b088849eb3291038c139f7d0ab40924c82ee0da3fcdc4875bcf69
    sections: 691a7efcd316cd185f19d1c1237877a8a2c8412aa81b26cd45e575e6652af42d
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
  element:expected-command:
    identity: d745dc19e17bf0aff97e023515dbd1759b8b3995739e01304ae17b79316c8625
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 0e55e3c2a43171041f1a16d9f2539df73acb7feef86e31223638585bd5ed57b1
    definition: 674637d08a3f00a9011786a6d1ddaf5066df055860b6904eec32c65e3881a780
    sections: b336bcdfeaea0fedcd25aea0430bbbca75e8e806268b0dafb18d51cb24859cab
  element:experimenter:
    identity: 3d2e597c3a9a9cf648fa7f1c77c6203f14fa60b2563fab5df8aad8f5705d5ff8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: d4f82eac168202819b862406f5aee199801adfb0206cdc41a2967f49ab3fe084
    definition: 4984cab25a51d8db3e7a306a01493df7deedc9de2cb96c98274e566737fcbf3d
    sections: e3684fa6adb889e5b99f8c0ac977e2ce828cae3c4a07356d5ec43c9fbca48007
  element:explore:
    identity: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: e3abd89f854ecdf2057ff5efc6248d1047d33d11db8b2ccbec8aedd1c2c45cdc
    definition: 90ee5778307664cc0c79b5450ea360bc4e8655acfc75fcfeab2ade413d557f28
    sections: 78445fa3dff900290b3d0ea5c4ccdddae9b68f216773431df5e59b930bc48e84
  element:explore-brainstorming:
    identity: 183bd0d2382233e40d4b0b3a64f8d6e788329a9b110ad5f6749bbc0be4726186
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    title: bafab4d00dd045c46dc85530df2b92c7300b77e6d5cdb5318a303fcb68da0339
    definition: 2bf10072456405ab3af3b85551ef70063ee253f1ab8d4c0ed1d01eeff0919322
    sections: 54df8de305bd968314c816ae6d97320755ff588ebae6a17aa93d66a4bac5937f
  element:explore-role:
    identity: 48aca3b2253a00feb85af263f2afdc140498a18b2398162197a08a420b4a5a87
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 1a7fa1b41f8ac15976bfd880124312c8c2719c9b0cccbbd64daf1e7f3fab3af7
    definition: 1d5d4c202c7fd77dba6d192a8b1102a8ca80123e9871129558e7e6c0a76039ae
    sections: a37d1af15a549a13343ee1802623dd1d90cf26fc6168bbb08017437e6eb33b15
  element:extension-mechanism:
    identity: 3eb4f2bd108dd63bfc8d4c7c58c847e932ffe913e4f54583bb7b0aafeffee303
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 61a8af7c9ddfd63b5250d51ff28c7083f75d8a3720ccb94bebadcfbc5e666922
    definition: e92a3fa50178e91d89b3a2c3ff31dcb6d8001c6e8cfb8c77136e8532c5971668
    sections: 225b3cb742549fdcb00deb81a97ed69e81594188af27aa60a675a7eebda3c4fb
  element:extensions:
    identity: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: e2053fc07ecfd03162a4a046094f3cd2afbaf2a4633ebfc828099f474e7dc856
    definition: b8d3b8b7a398068079d74e1845e67c23d0054810b1658b2a1948c754572409f0
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:full-model-layout-selection:
    identity: c64f96b7c81f79a242f36a607063e50cc14745658b20130d79edadf7aec23b91
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    title: 043298b29e8b40bcc5ad5f468e1cb71d5add4529e4be49299aebbbb57be98926
    definition: abbddec49127a4f382ee4cb0c9fe52d93c98c2578e81ae7ddb63949cdda0d319
    sections: 03484a39045e6e46ee1ae9df76f415ec3ad9f90ff482bc8165a3bed8fdc8ba7c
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
    sections: cec5f464185cef3a14f778a7981d33b00f301202b419ea85fccbc4ea9e971f3b
  element:global-config:
    identity: e8a6a84d9db52d9aaef168c824ebe50ff87ff16d7e83af4ceec5cbf158cf5964
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: f30ec7d794f9f3c47465eea300066bbf525f422e02020bc036644d1e93fc5e68
    definition: e54f1a64ecc69dc7c1f4d8489244e836108f5445cc710490e85d16118fed6239
    sections: 1280eca99e3f5a448f228bcd20c5f2cff71aab8240e3d5a72eacb5adc14bf0c7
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
  element:intent-first-path:
    identity: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 180571d4cd1a627485655c856bb3725628e0d15ef5bb3cc4c87a2af5280ddf6a
    definition: 0b0225f983bdcbf517cad1255695dbdfaafb1796a7b2c09d999affecda1d4167
    sections: 6c0480424bc791e527cc4d2215b143c76ee0db043c7b95b20c1a97c66d5f3da4
  element:interaction-surfaces:
    identity: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 4c1dce8c4bdc98e513ae54c5abf04de1a310b195db1c5fb80b04f178cd201d95
    definition: 1c03f86b9eca417f47702256be1b500a32813981e8c2418f31e1254dc9eea0f6
    sections: c88002ced29a1fd27e210d02fb96cdb80aa63dfdd703211038207c278ebf4326
  element:internal-agents:
    identity: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: a10561b19237b58efd1f04d0349d44311df43b6e4852799120aeb31ce83d8b61
    definition: 9a50da6920144f42d0e505d0a6bfed0298266e5740943fd3e3b5caf45e9cfe08
    sections: b913d6dec6442592d4a53255854e87f23edc5d901d3b6b64d61e33371fb7d4fa
  element:internal-subagent-generation:
    identity: a978330f85400344ff868c6762ea8ee789cd83ec750297620c4fd5e2f9e2a530
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 46a5dbed75c6c78e6fb2028adc3cc2a13439759f539f691d40a2ca79dfad9795
    definition: e5e2e9bde242879da995e41927d411c749ba340058fb9d51b1b0b25eaf8f282f
    sections: cea0c346001ca387e608f734c3a36f62e80e2aea40078dbab87c11c9de192033
  element:list-command:
    identity: bf2e58a4f76d7d4d7a10ee50991aabe7ad499caf637fea7da7af2f3d296b258a
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9e0c77cb31ada4c07667c8e9d302bff3f9b3b346bfab6e9c84a31d4af0709e60
    definition: f98f5a9cb00a3fbb877af4757ff02bc7fa45a9048ac113cf3f99a4f850d76762
    sections: 6d6d617e26ec73273c710463959f94a01aadbe0fc2849e03a481a50f9f54702e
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
    sections: 80e76dab790c99687e9be68d69037effb6aa6b38fcebc16dc3b8acb1b91e8cd0
  element:nested-container-presentation:
    identity: 8898fae9be837cdafdb97c508da2b5eff7507716012bb2785ef1a8f89832ff56
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    title: c7e1de8d3ae1233731b2f4c09f94edf4c77bc70a6a4083278e7281c2ccbb4a3f
    definition: 64e2006ff8495dff2e627b72bb610189dcd76cfdaa854eb1cdd7259fd81f534e
    sections: e4b0fcb0e4f49c88d2fb1c0f57c8ba2f2ec148b069c552da1cdf8a79325eb56e
  element:optimization:
    identity: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 7822a13c86af94a328998e5d55ea508af0d6f87e7c337d8ebbac02fa9d952f9e
    definition: c8b96999a30f9b097a132c169abaabab837f88310216e2405e9389ed8b9350fc
    sections: d9ce55726a7231b314f9e6fafb46471b72a44944424146fdf5d8fd635412a8ae
  element:optimization-execution:
    identity: b61746a667cd2a7d2e6876da6e7cde79f6ba6a78873e4774a33c833b0d1c1a20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: c630d9512aaa63817bb8c75191c8a06c9873cc897166836c52a8143b3d8c60c1
    definition: a42ecec73295d1579501f6d33a44f80150c70e794da409c61ecbb35728c03ea8
    sections: aa15c31d7e3b5a0a520bfd0141f5f354538c45385a679f787eb0d1371249c9cf
  element:optimizer:
    identity: ec3070a22a384ffbf681f211b09160ce00d6ea014adeb6621565a8b9b392eaa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: 0cf7e95b1dd25eda5eabdb6d4b8298070df4245e506c4d490bbffb4476318524
    definition: 442bf734fc6e0b14f61d41d7c11c383688c4e1b4ceeb5f71a1cc585a05b18ed2
    sections: c5ad5b425f29d5c37feb8ac1693b8d4c129e89532aab52b41ef154edd0d312b2
  element:optimizer-findings:
    identity: 7f4c82aa510eba4735afc393ee7efead54a4788349d323f3921d5e6cc00bbdc7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 359ef1e5427700070bedcc2588cded3f517f968fa0f0d5cb1584b33df4873f2b
    definition: 2a5b39129428499b926ffca2c300bf8c4c161a604c3ec808a139dc26d81176f3
    sections: 49d1634a4b6252572ceecd3c66b8fbce5f14cc73c7d93c96395dd86015627a19
  element:optimizer-protocol:
    identity: 80b7f64bd3a88746456715ae8fafd8c570e72564d196e9feaa0b11027748cd9a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 85e3e20442ca2f809f9f0ffa1b9775470cac2f563afa0b833dbbd58fc14c7147
    definition: fa2f8eb49a4c2087942d53f1a3e167ba97d40eb5cd06cd2a6f803ff2bb2fdb7f
    sections: 3e325a0b02021c0b0f3de471654d986f0b191f98a69e8645f087b7c1f21ba1a8
  element:optimizer-smells:
    identity: e16250db14760d53dba894fa70e9624dfbb833a66a57c9b6cc5763e765199b7a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 9a448a779d102293f3c36ac659fa999c8fc05ece5aee288cb5a20a93a0fa5172
    definition: 1bce3b1da560f368d6404334310248c89e64a4c43b74cef9a5f311a3b3d124a4
    sections: e9aa81fb5d7ea8a6b2607ef8437875e728e82c637267c372434bb0fc057539b3
  element:participants:
    identity: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: df7357f6075de61f97ca0bf7d0b33f59eee1e431c85e2a02da41aa1a9dfa57dd
    definition: 32c3a2b5d51ac9204165969f3a8ee0237196d855e2d3499e0186431b865e3016
    sections: 6f990cb6e54e9de308232f3dd5d8b2740f9500542fdfee5d97365b68766a4aad
  element:post-propose-validation:
    identity: bc06a1d2bb8565fd989e0e7dd6bf2e82812d50264ead707f276c89143a71153c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 28648d23325cd9c9917c6d262b939e51f3e67ce37ab3707fb72c12877efa1a3b
    definition: dbe1dbc13ff41438bd6861a2a862d52719613e3a4f6c621a3758f1edb2d70617
    sections: 4bb1cb6304754f5e61c253f383d42931f0c57e9869845b45b36bdb2e83ccff93
  element:project-build-role:
    identity: a83cf71f743b26e362a1750f00d5e09a6d395070f34b9700dc0e3eecfa4cb423
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 210a9ee9fd800181be408285acbed8791006e5edc9139b2b4443b7a06473e997
    definition: a69f1f7fa8a863922ae87352c2d2135e3acff4c7c41dd352979fef8f2e94e82a
    sections: 77f510323c3824a4cb5e975ed67ac60898e5c30ae9e996d03cfc85ff01d31910
  element:project-config-loading:
    identity: 12a918bd793ae4076a2bf33387ec81b04ff67c7c37d5db77f0f8d282d98c0e8d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: 21f4ff0974fb77299d7675de0e7f2e5221205a7bcfe1ff136d9c0e61f6ce87d3
    definition: 98936f0c592a7d6c202450f02a4975fe2c2260141ae7d908e968a2d17119e6dd
    sections: ffe796356b3014b455bf4eb78aa03aa3ac7fcac8e0d468700ded93755c50d5b4
  element:project-config-management:
    identity: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 747b4a31bd3c8089ac987f65138b02462469da474d517e0866e6ae05356c3dee
    definition: 415dd80417b50536d7beb29af3b16282388d06658e30a34d20f66732bfe4bb68
    sections: 5a366f23f34104740a657d9fb2b1cb1827bfaf4f30cf4c4518b77572667403dd
  element:project-tooling-configuration:
    identity: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: 7bcd0ffbe5077b3e545ff81124a3ed1992eda09d18a11ac7c55d92a797bdff40
    definition: c117207e16e4c8cbb80e946f647245f9dc6e0e3f9ffe81bf6051004e5889c727
    sections: 3f9c1f524158a80a0cb3c6592c220e9a1180cae50fd77366d49523abe9bd4d59
  element:project.root:
    identity: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    kind: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    parent: 74234e98afe7498fb5daf1f36ac2d78acc339464f950703b8c019892f982b90b
    title: 3d275a760b7854fcfa8506d12261693b8490cec12e3e38d155781db83888e7de
    definition: 0cf6ee9e76a10df62518af09db9330ca6c839c15b31b076683851940773aea3f
    sections: 89b4fe066cedda6cfca3f68b14b13a2900780840b9974bc3aabf0c7a4d975eab
  element:proposal-document:
    identity: eee93097cb25d87c8f39236f2e439064a1b0cbaa3223b40e1b6bf0e7476a50f3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 00c063f76f0bddf495f4301c3bf53e9825ce8a6378b7ca65f34ade1ecb3da71d
    definition: 54c3ec5c9c3722cbe9dfad983d6a7afe5d767d6aae0a8bbbe83f97a2cb14d195
    sections: b7af6dea9b355ba91f95d809579aff2cc28d480273a67924568566b8d0b22367
  element:propose:
    identity: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: b52be7b2543459b0b82084b6b7b9c91e0e77bab1af9fb64ec1e5a67ae30ca46f
    definition: c088252221e5ae993e6a698a0cc9c209de5b678f03e802c55a41fc05f845c92b
    sections: 085e5e4b18335ff68ee22993e31b240b5f09a7a3ccf960c0a0d53d7857ee6d41
  element:propose-role:
    identity: bdfb15a27b19f22203d2a994e42dc552c0b96a5a12092bcc7fa7f29f9569b285
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 370d07974fbc0308f49734f29e2754c8baea9e3fab81cc4caf4c4d5009d41371
    definition: 1e2984df3fff1a421d6ff33ec071991d72a25198b895d21a46d68ea2f99c325c
    sections: 338ea0e388380e2058996676becf4dece2307c162d2f390a78791b84bc34dc95
  element:propose-workflow:
    identity: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    title: e88408199703a497abfd691c279a7338245375440a416880ab31838d322f4c5b
    definition: 8df984a790565e8f6dc98987c077a0ec639f8f5e38930cc0bc9ca7401ad27dee
    sections: 0ba4800d3f315f1071d1a9bfaaa62a16c016ce44bb4325afe0a2f426ed0f4052
  element:quality:
    identity: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: bfeb28708d3d10ce90b88d45a0793885f315c9cb1e4cfb2b6fe3b0a870aecb96
    definition: 19b7b1d6cf873aecfefba10bef3af5ff4070d84b51d955856ad1cb2f5e548608
    sections: 1224d6d2c2e3754c44136500bf7e8735c9e3632d4596f41e45bdb881e1c3067b
  element:quality-aware-instructions:
    identity: 27d7950bff7f15288825d8208119746baef0336ff1e86a5010451ef0c7eb034d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e64914166be4581f8247b3065a5d0f68023ad8cb877fa1b417d13cce272fb53f
    definition: 830c7f1c911b0f1c7e15dfd256995f875ced65e3d773a4a2bc09945ef60db737
    sections: 8fd43f4e0fd792ff43e5edb4095e4a8d7f20fdb7e86e02745a56a73470be6527
  element:quality-cli-gate:
    identity: 04b097505cda97bb6aa3ff2b36e83faaa1ea2d33408d6be5e11c27575026ee0d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 28812498c8cf3c2d6e33a67b36b735e49dc45dafc50468d85c3412fc45141a11
    definition: 43dfc5710ec9ab24b198213fa4475fb677431e1be84848d4ac3cf66e52b7c393
    sections: 9a671d834839d92e8db06776c99dbffda54c8cf4145ad4a9c23f39ba04879b02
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
    sections: 6a66338246d6d3ffec758b1ecb1a64618bbb77125489aff77e34e02e2988ad71
  element:realization:
    identity: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: e5ec28c57ff60eae560321c3fabf785de38dc252908cc1a067721ca51fd1e966
    definition: 59f3851bf2a4ebe6c3368fc3ed29b087eb699c15dce6bfb3d7cd223ad348ab0c
    sections: 75b6fde8b87f1e3fd898f405d72cba6b3e7a48567ddb82ef2016bd8ec02d191c
  element:realization-process:
    identity: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 3df6ae8d312b66369e8fc0ff1b46bdc39252d389d0bc158406b28fe0e252c628
    definition: 4f5dffce9c76910f18e92bbd836656f71f7cf04083355c1f98b3c151b8a7dfe6
    sections: 42f8468cedf1217d35da9c03208681091f06782dd898a3672977ea2aad21864b
  element:recovery-protocol:
    identity: 314d6a2218afe0bae40aa0de7e1500c09b7b62cbdbd794502ba8c0a7b75906a9
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 5cf0717ee17672fff4ca81bc8f62f767b6f93e9e860b2bcb022a6ec2aece93c1
    definition: 38679204d4b2e5e7142705d5468c20e6e9952b6f12dca08b61d8c93e840ff7e1
    sections: 6b7257dce7bab16a8c9f0d367187d238eafcbd323060b1f3d1b9aabb6ad496a7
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
  element:review:
    identity: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 552e425de43e12fc97c2b0ca14848411831b4f0018b5f3b3437403c4e4172ef2
    definition: c1a12a6a93cc6bee6620e70353b1f1853e7eadf709b22c012bb92db9a4aa08e9
    sections: 75cebd3259cc1a573e26f8020444b5464517117cebae5432cf602e330bae451f
  element:reviewer:
    identity: 02b93b284a355f07b100886c95994a31e0fe6600d5efcc80d96d4e74ffdba0a5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: 290ed313c738b007c0a615cd7e8c109dafb5a24a2a4da15eaf39ea8d2c2e761c
    definition: c6dbbff6cf354ca032a595e128c618bf56994da8318e3a11eee3f988377219f7
    sections: cf0c9d42c43df724812bdde3ceffbe8e096f0297c1e3490a3760881ff30a7d3e
  element:reviewer-protocol:
    identity: 11d94b3f45bddd6c8edb39971e51c4d7e9aa2ee5f512816d1f30b60cdb32544e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    title: 2ba1190a120287733ff42ecc9dc5b276eec0f559394c08c4a8d15a00225a420d
    definition: db89ed667c87bfce50f1ddc1b7a260e233e569d05ec0c6f4e843a3aa5cb5301b
    sections: 6dd211af3dec2c854f189b1327762b7d4677692eaafec682f41422414eaa3eba
  element:semantic-browser:
    identity: 354d37cb472c47293f87dba3572e44c9142c31809514bd5cc1cf368014243cb3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: ac94f092a2db89f4e34000de046f5f10f454b7a2b323b6851c24c439ec826a92
    definition: 09fd07460768b1a3270fdb11eb767aa8742c5c0d82722a1693fa85bb34bb8f02
    sections: 67e0dbba1ef77737724829f8ca9bd62ec881b67f3536180df0fe662eb65a5747
  element:semantic-model-build:
    identity: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 4121ad1be5994d0d71d9225be0da6612115a05150e1bd8e263b30395ed147439
    definition: 1fe4fb4a596314e90579f5a0010251125691116b6cc27c92ef51cb797e23ecb4
    sections: df3c301ca08860e09f93c338a6cac5591c8d7b790f0422bc8b43d695a3f27b0c
  element:show-command:
    identity: bb0f88698ec56d5bcd5f8cc69bcd626f1f45033e01ae9303ac6a3c867cdd8c51
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 13a253033e4d147636f295cb394e07003af00b3d3aa417a06130914619c99dfe
    definition: 1078230a747ead0d02027866bb105908908fce9b8dd000fe13e22ca4bae44ec0
    sections: 22483534e03ff782833c12547760ba45ccac065ebe1ad46c62f2255c1e45fcb0
  element:skill-generation:
    identity: 11fed5e462d14e623b46679a4bb84eac5851be35352138a58a60c48ad636a2d8
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 658d49995ff7e0e11a29cd309ee07ee9fe9d1786ba98d8aedb6ff0dc7d96c923
    definition: a85c8bbbad2f4f13c3700b9d344a8d5c9cb1a349eba3bfd340c41a145ef02f7f
    sections: 68a68e4cf8a72ce218c12739ea4503e4500770e3a5006151f51c0187d8ef35c2
  element:snack:
    identity: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    title: 89bdc73ad29e6901b6576207b8831bc6f9ca9fcbb318de62fae7054625fed79e
    definition: 250e962bfd3406b94d530524a79d3831f2a5da2c9488ef1e5bfb5b6484e9136c
    sections: bc9d885f88a221b116a349c7f4be3dd673394d39fe80a316c477037045a548f4
  element:snack-role:
    identity: 02a3f94a6bac58e2d2e436165b903792f53d1dc71217084be8350fe538ee31f1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: b04071cbe1c1b533e80347c25012742aced6a7f282d42b847d1ee9e37d10affc
    definition: 640b93048591ac345e043e2fad252fcef7cc6915c67c9b503e793b224fd0d66e
    sections: a3cfc44366296a3767d596e40fdfc1f850358327a22c0b7f129cbc0f81c2ffb2
  element:snack-workflow:
    identity: 301e19f2187381838253cefad8dd02ca81fa0f8e1ffcdc215c6e8fcb3314bd1f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    title: f777e78628762f79b25cacf21e612731a495f965d0dee14c44e9f4fc1b71ac2a
    definition: 89f6beee31a7a91a32e562ac118f2d0793d42f462e164476f958e73b55669778
    sections: 5ff115f2ae00e8e31f3dc16d277841c5a4ee3e4c53c9fe026592a10dcab3837b
  element:status-command:
    identity: d28ed6e50ff60282496f2a27f28fd5c9512c6ed968936da36cf8a7550cb4cdcf
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e4d1860e4a7c519451132166357ad4f19a381b623e8cdb341a1b65bc1f7dc84b
    definition: e7a72a132ae604f5da145829e5fff9753c3ceffaabf0f1c2ee6fcbbd34e7265a
    sections: e56db3857902b6e94eb5c66effce6585787b779bf0de3ce375aa75fd7c42669a
  element:subagent-self-read:
    identity: 90a3be9d76b1362ef33dad0ef6afaeb2252f84657778d421f42dd6c74539753b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: f48f6a15fb824c79821ec79213d31d2269e84e641acb20145766d2cb97a5c5ab
    definition: 076ca92330bb9a39f101fcdeacd311c41f96a835e9031e9507536db67bc53c61
    sections: 3b316d3d209cbf89145036505375a9c837752eb056e8c7b9515504a2acbe0787
  element:task-decomposition:
    identity: af4c7845e2e0d4c272b6e05635b813b3684cc24103fd58d5377edb88126b9c3a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 61014f38edb0fb219c2901ef3c87b296c17d760fdf4b94c182d14294f2bd1815
    definition: 365d817c942e6b857b062a73a91828ca2c349f45ff9ff914a0798091e66c1f3e
    sections: c9fa8c08f432dccadb0f68e243bba043774a872ded993401b5a5c9b1b6a46e7f
  element:tasks-document:
    identity: 9a2bd4973f992690db946a2667ab6fd548b8fe710170f4e071461cfe61eb52ec
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 624b598f19ddf234489891174b73af316b76e198ed8b9ef9fc3d25881ec85cd1
    definition: ec442466ab57d573fcd70a8761348fad24a6bcfdf39a24783fd9576ecbcf9a83
    sections: 6139fe47527ae476e90a650096e9944076521648aaae55edc0389a22687af918
  element:text-diff-presentation:
    identity: 0e2fa4d72c9e51994b56b221b9ba8e2ce4b8f8830dbef9f8b4b8abf0edadc029
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    title: f65b50434dba8c89711336e3e8cebb706344b1542ae9c9d66bb5cc348a3f0eb2
    definition: 90660fd8ccd2a8f21684e0a285fc7984274a2f55aa2ae08471da57be8b7a0e39
    sections: 07b5f45291ae670b50c86cdca69e18281085ac2704eb6dd1ddfc05040b120557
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
    sections: fa531a34e75357fdf3eb4bccceed9fa0f79ef158e36993dd8c92bcf55b7eba5e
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
    sections: f5e24457859990023c1f614ce80c4eb9dd5419d8e124ea9dcda9e3b4e5d612f2
  element:web:
    identity: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 6350f0c2ac05de0bb56b9e8a30a05a84d22ac153482c57b3ff129dbcfe8b2553
    definition: 61c21ebffb7ff23c7b13e7a400ea66f5a7d52ede4917d1fd58a7980d32b5ada1
    sections: 0b82038290ec5bbb52351afbb269a482ce95dcb56462524dfa88cf96031463e0
  element:workspace-commands:
    identity: f56f0926544d505a0c25c6ee3543b2cfd7c846be1eab05328491ca6ca9e370c9
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 696f3bea8a13586339060f3825905ff046a42f060100f9ddb3ff47259e3510e3
    definition: 274a3148fd131776636327cf624b32bb8d0ddecef5548216c513a8865acd629c
    sections: 3406acaaffa1c25d6ebe92cf8a1a53fa3580f867293c57dc87769b6c3bbb378c
  element:workspace-init:
    identity: 58480888b99ca6de2cf3d3811a9357e6af5338483b33188f9ae6da369b23d1c1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 1c83025d79cf22e8a80f36fe90e5a8413b125667dd2ba4941936b40b3f1a8bff
    definition: ad750849eaaff9d168b7b0e9892450cbf76197367974b14dd420f3a410563ad6
    sections: c1b10c7a124d581cbe863c5297a5f3f0bc32bee5c64d3431fa4d9de414b3c06d
  element:workspace-init-update:
    identity: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: deeec319f70e9ad11895722fd6f78db49c3474feff408456d506982cee8db616
    definition: 25bac195e922489b596e21804dd4ceaf95c6639e3e4be5e9bf33c8e6c219a9df
    sections: 449e56afde51c3b64d75b99ee838e393d16d06cd55efc9bd5f5b397af5fc415f
  element:workspace-update:
    identity: 567a407f54293dfe6e9a1d71ae85e574b3f25de5142433c540a8a4ddfbbdf350
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 2c1dd85420d4e9602fd305721eda76cfe48ae82b5b1b30384d60e46d83b27133
    definition: a2c8364c7e562eb555da6131d747d5cdfbd46d95b57d67dc135e2f6f94d12b97
    sections: 6bd2ffb283ae839fab9a26939b1d49607a1e8eb13cdcd8c0693a2b894bc042df
  element:xirang-contract-delivery:
    identity: 7ef6ddbeb334736272072f175d6f6fd7a777bdfee0bf7e61f1f70dc3a307de8e
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: 8b41fa568636d6349a1362a232a42d93513e3a14140196b04aa8bf74ca81f6d0
    definition: 5513844357ba303de43b95d37c08b7c958ed1a41ad786ccb60f293b272b260a0
    sections: c228b9f17f9a57094508c8727797e0204369e2fae9ebe14cb062c1fdcb0a7fcd
  element:xirang-diff-overlay:
    identity: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: fb47056045a8a5e44438348aacd4af7fd1073a5028f8b0f1139be691cd2496ab
    definition: f232cb61889b4a43990ec13d9f637dba014dbbf67ee52745e79a902f47523cf1
    sections: cc856f265b5e6a8696dda50da4aa6cdcdfaf83c52776c0261f772e7a33885278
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
    sections: b370ef078cdea28ebfe38969dad43dfe12ad5cab06d874478a5c2585390f707e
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
    body: 7b40b898c1f61c3a0fa4a25d8ac03c632c8a32481fd2035b4e3b2491c497868a
  relationship-kind:supports-presentation:
    identity: 6242e6212fb5ec8a29fc6d55de4bb0a6f66a6704f64c72bab1f4a79806fc1b2f
    body: a7b7e26ee71b9465819724f15b0c2c1353f179a2612a49be6047f408c33040cb
  "relationship:agent\0invokes\0deterministic-operations": {}
  "relationship:apply\0consumes\0change-plan": {}
  "relationship:apply\0consumes\0semantic-delta": {}
  "relationship:apply\0precedes\0review": {}
  "relationship:apply-role\0responsible-for\0apply": {}
  "relationship:archive-role\0responsible-for\0change-closure": {}
  "relationship:change-closure\0consumes\0agent-exchange": {}
  "relationship:change-closure\0consumes\0semantic-delta": {}
  "relationship:change-closure\0invokes\0deterministic-operations": {}
  "relationship:change-closure\0produces\0semantic-model": {}
  "relationship:change-formation\0consumes\0semantic-model": {}
  "relationship:change-formation\0precedes\0change-implementation": {}
  "relationship:change-formation\0produces\0change": {}
  "relationship:change-implementation\0consumes\0change": {}
  "relationship:change-implementation\0precedes\0change-closure": {}
  "relationship:change-plan\0constrains\0apply": {}
  "relationship:change-realization\0consumes\0change": {}
  "relationship:cli\0supports-presentation\0text-presentation": {}
  "relationship:design-exploration\0consumes\0confirmed-design-record": {}
  "relationship:design-record\0produces\0confirmed-design-record": {}
  "relationship:deterministic-operations\0consumes\0change": {}
  "relationship:deterministic-operations\0consumes\0confirmed-design-record": {}
  "relationship:deterministic-operations\0consumes\0semantic-model": {}
  "relationship:deterministic-operations\0produces\0confirmed-design-record": {}
  "relationship:deterministic-operations\0validates\0semantic-delta": {}
  "relationship:deterministic-operations\0validates\0semantic-model": {}
  "relationship:explore\0invokes\0design-record": {}
  "relationship:explore\0invokes\0deterministic-operations": {}
  "relationship:explore\0precedes\0propose": {}
  "relationship:explore-role\0responsible-for\0explore": {}
  "relationship:git-adapter\0extends\0apply": {}
  "relationship:git-adapter\0extends\0change-closure": {}
  "relationship:metamodel\0constrains\0hierarchical-elements": {}
  "relationship:metamodel\0constrains\0relationships": {}
  "relationship:neovim\0consumes\0cli": {}
  "relationship:neovim\0supports-presentation\0text-presentation": {}
  "relationship:optimization\0consumes\0agent-exchange": {}
  "relationship:optimization\0consumes\0change": {}
  "relationship:optimizer\0responsible-for\0optimization": {}
  "relationship:post-propose-validation\0invokes\0deterministic-operations": {}
  "relationship:project-build-role\0responsible-for\0semantic-model-build": {}
  "relationship:propose\0consumes\0confirmed-design-record": {}
  "relationship:propose\0invokes\0design-record": {}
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
  "relationship:semantic-model-build\0consumes\0confirmed-design-record": {}
  "relationship:semantic-model-build\0invokes\0design-record": {}
  "relationship:semantic-model-build\0produces\0semantic-model": {}
  "relationship:snack\0invokes\0deterministic-operations": {}
  "relationship:snack\0precedes\0quality": {}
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
