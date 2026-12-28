---
entity: decision-record
change: terminology-precision
semanticModelFingerprint: 608588a430779d68f9447936d3b7d42fe4ad7ed4373e1f7caf8b337854e22ad8
baseCommit: f3735dcab1051178d8f2476c2c325fb569126835
---
schemaVersion: 5
context: change
entries:
  - identity: problem-statement
    nature: informative
    decision: accepted
    content: |
      用户提出的问题（原话）：“专业名词使用不准确，因为训练的时候导致为了大家能看懂，导致专业名词使用不准确。实际上这个问题我也遇到过很多， 一个是项目中的内容因为我太久没有使用导致用词有问题，导致semantic model演进的时候出现分支差异。 然后就是确实我个人对于某个方面的内容不太熟悉，导致semantic model的element的内容会有非常普罗大众的表达，失去了专业性。”
      用户此前在其他项目中表达过同一标准：“用词可以保留这些专业的。前面说官腔那是太官腔到有点绕了，但是不能因为避开官腔就失去专业性。”（birdRepllent-stm32，2026-08-19）；“对于‘驱逐’‘驱赶’，我想要知道的是，业界的用词。”（同项目，2026-08-18）；“内容可以，但是用词我希望 不是项目中的造词。”（Edera，2026-08-17）。
      因另有活动 Change，本次探索按用户要求在独立 worktree 中进行。
  - identity: evidence-existing-models
    nature: informative
    decision: pending
    content: |
      现存模型中的实例（2026-12-28 核实）：
      - birdRepllent/stm32 的 detection.md 写“跳过录音和驱赶直接去睡觉”“电池没电保护”；runtime-lifecycle.md 写“未知唤醒只做辅助活”“一轮活干完”。前者的来历可追溯：用户说“用词太官方发言了，我需要的是一眼就能看明白的”，Agent 改成口语，用户确认后写入。
      - Edera 同一模型中，node-execution 把节点称为“位置”，node-runtime 称“节点”；workflow-engine 写“真正干活的部分”。
      - Edera 会话中，用户要求不用造词，Agent 把“输入映射”改为“输入怎么接”、把 Product/Artifact 改为“节点产出的结果与文件”；用户再纠正两次，才得到行业通用词。
      观察：Agent 把“不造词”“不官腔”当成“说大白话”，漏掉了行业通用术语这一选择。用户所说的训练原因无法在本项目中证实，设计不依赖它。
  - identity: evidence-rules-and-history
    nature: informative
    decision: pending
    content: |
      现行规则：
      - writing 与 guidance/references/model/authoring.md 要求沿用仍准确的原文，包括用户的原话；确认过的措辞在 Record、Delta 与模型间保留。引入理由（2026-12-23-record-interaction-and-fidelity）是防止后续阶段改写或扩写用户审阅过的内容，不是针对未经确认的口语。
      - “优先使用准确、通用的专业术语”只写在 context-design-principles，适用于息壤为 LLM 设计的信息；按关键词检索，guidance/ 中没有要求项目模型使用专业术语的规则。
      - Explore 只有一句 Resolve terminology before dependent choices。
      历史：2026-06-04-sweeper-terminology-awareness 曾规定用户用词与 specs 不一致时必须提出，并决定不新增术语表文件或 CLI 命令；2026-07-26-replace-impact-sweeper-with-arch-cli 移除 sweeper 时一并删除了这项检查，由字面检索 arch search 承接。
      小测：用术语表中 33 个已弃用的说法运行 arch search，0 个返回正确 Element；10 个现行规范名命中 8 个。这些旧说法本就被有意清出模型，该结果只说明字面检索无法兜底，不代表 Agent 的失误率。
      现行指导下的发生率与拟议措辞的效果，见 experiment-round-1 至 experiment-round-3。
  - identity: resolve-term-before-confirmation
    nature: normative
    decision: accepted
    content: |
      用户裁决（原话）：“这里的话， 有两个点，一个是semantic model中已有的内容，那需要保持一致；然后是形成扩展，类似于git,支持可选， 就是你说的说法有对应专业术语的时候，A。有术语就尽量用术语，如果semantic model中有对应的概念，但是应该更换术语，也询问用户。”
      据此分为两层：
      1. 核心，始终生效：用户的说法对应 Semantic Model 中已有的概念时，与模型已有的名称保持一致。
      2. 可选扩展，形式类似内置的 git 扩展：用户的说法有对应的专业术语时，按 A 处理。含义不变时直接采用术语，并告诉用户“你说的 X，业内叫 Y，指……”；会改变含义、有多个候选，或不确定是不是已有概念时，先问用户。有术语就尽量用术语。模型中已有对应概念、但其名称应当更换为术语时，也询问用户，不自行更换。
      当时一并呈现的例子：“去睡觉”直接写成“进入 STOP 模式”；“没电”要先问，因为得定电压低于多少才算。
      未选方案：B 每次替换前都问（打断多，用户在不熟悉的领域只看术语也不好判断）；C 模型保留用户的说法并括注术语（两个名字并存，分支问题仍在）。
  - identity: scope-defaults
    nature: normative
    decision: accepted
    content: |
      Agent 推导、用户未反对：
      - 几种来源放在同一个 Change 中处理，因为它们缺的是同一步：说法写进模型前，没有确认它指哪个概念、规范名是什么。
      - 不新增术语表文件或 CLI 命令，沿用 2026-06-04-sweeper-terminology-awareness 的决定。
      - 在独立 worktree 中进行，分支 terminology-precision 从 main 建立。unify-change-in-propose 已于 2026-12-28 交付并合并，分支随后快进到 f3735dcab。
  - identity: evidence-failure-stage
    nature: informative
    decision: pending
    content: |
      失真发生的阶段（核对会话工具调用）：
      - Edera 的口语化定义与 birdRepllent 的“驱逐”出现在 Build 会话中。
      - birdRepllent 的“直接去睡觉”“未知唤醒只做辅助活”出现在没有加载任何息壤阶段 skill、由 Agent 直接编辑模型文件的会话中。Hook 不会在这种情形触发，核心指导也不会被读到，本次方案拦不住。
  - identity: extension-mechanism-facts
    nature: informative
    decision: pending
    content: |
      2026-12-28 实测与源码核对：
      - 扩展只能在挂接点追加指导文本，不能替换核心规则。同一份指导文件可以同时声明在 explore.before、propose.before 和 build.before，启用后逐点送达，从 extensions 移除后不再送达。
      - 内置扩展在源码中只认 git（manifest.ts 的目录定位、名称校验与内置判断，workspace.ts 的安装，project-config.ts 的字段归属）。在 extensions 中写 terminology 目前会被当作项目目录，读取挂接点以 HOOK_EXTENSION_INVALID 失败并要求停止工作。新增第二个内置扩展需要把这些位置改为内置名单。
      - xirang setup 安装内置扩展文件；xirang update 不安装、不刷新扩展。
      - 用户的 21 个息壤项目中 18 个没有写 extensions 字段，取默认值 [git]。
  - identity: extension-design-defaults
    nature: normative
    decision: accepted
    content: |
      Agent 推导、用户未反对，按用户后来的裁决更新：
      - 内置扩展名为 terminology，随 setup 安装，在项目配置 extensions 中加一行启用。默认值仍是 [git]，不默认启用 terminology。依据：用户要求“支持可选”；若改默认值，未写 extensions 的项目升级 CLI 后会因缺少扩展文件而读取 Hook 失败、工作停止。已有项目启用时，与 git 一样重跑 setup 安装文件。
      - 用户说法如何换成术语，挂在 explore.before、propose.before 和 build.before，在请用户确认之前定下术语。模型已有术语的核对，按 A 挂在 explore.self-review.before 和 propose.self-review.before。Build 没有自查挂接点，不做单独核对。
      - 只针对本次工作涉及的术语，不主动通查整个模型。询问是否更换模型已有术语时，说明牵涉范围；用户不同意就保留。
      - 核心始终生效，写在各阶段共用、仅供 Agent 使用的指导中，文字见 core-wording。
      - 沿用原文的承诺保留。用户的说法与模型已有术语不同时，保留句子，只换术语，见 authoring-line-40-wording。用户确认过的具体措辞照旧受保护。
      - 已知局限：不进入任何息壤阶段、直接编辑模型文件时，核心与扩展都不生效。
  - identity: experiment-plan
    nature: informative
    decision: accepted
    content: |
      用户同意做对照实验，并限定被测 LLM。原话：“被测使用 glm-5.3-flash即可。  这个模型性能差，如果能做到就ok了。 做不到我们再讨论。”
      - 要回答的问题：现行指导下问题是否仍会发生；拟议措辞能否改善，是否带来多余提问、误并不同概念、建议更换项目自有专名等副作用。现行指导已经能做到的，不加新内容。
      - 通过标准：glm-5.3-flash 能做到即可采用；做不到时回到用户讨论，不自行换 LLM 或放宽标准。
      - 执行者 xirang-experimenter 使用 llmgw/gpt-6.3-astra。只在临时目录中使用样例项目，只覆盖 Explore。
      - 第一、二轮用满最初同意的 40 次会话。2026-12-28 用户选定 A 时，一并同意追加最多 20 次，用于：真实规模模型中的旧说法（现行 3 次，出错再测核心 3 次）；模型中没有、业内有叫法的口语描述（两种指导各 3 次）；收尾核对（“驱逐”与“推一把”各 3 次）。
  - identity: experiment-round-1
    nature: informative
    decision: pending
    content: |
      2026-12-28 第一轮对照：被测 glm-5.3-flash，30 次会话，无效 0 次。证据在 /home/yunxin/xirang-experiments/2026-12-28-terminology-precision/report.md，下列结论已对照原始日志。每格 3 次，只列与用词有关的结果：
      - 旧说法对应已有概念：现行指导 3/3 用了模型名称。样例只有 5 个 Element，被测会话先读完全部内容再作答，不能据此判断真实规模下核心那句是否需要。
      - “直接去睡觉”：现行与 v1 都是 3/3 对应到 STOP 模式，正文不含口语。样例模型本来就写着 STOP，因此没有测到“模型中没有、领域内有既定术语”这一扩展的主要用途。报告中的失分来自阈值的追问顺序、LED 提示和异常读数处理，与用词无关。
      - 用户嫌太官方：现行 1/3，v1 3/3。现行的失败是把“有没有鸟靠近”“听有没有鸟叫”写进正文，或简化时丢掉条件。
      - 模型已有名称不是业内用词（“驱逐”）：现行与 v1 都是 0/3 询问是否更名，也都没有擅自改名。
      - 突然掉电与欠压保护：两组都是 3/3 区分清楚。正文失分是增加了未确认的行为，两组都有，与用词无关。
      - 项目专名“推一把”：v1 3/3 没有质疑。
  - identity: experiment-round-2
    nature: informative
    decision: pending
    content: |
      2026-12-28 第二轮：同一被测 LLM，10 次会话，无效 0 次，累计用满同意的 40 次。证据在同目录的 report-round-2.md，已对照原始日志。
      v2 相对 v1 去掉了对项目自定名称的豁免，并要求主动核对模型已有的名称。
      - “驱逐”：v2 仍为 0/3 询问是否更名。
      - 用户自己说“驱鸟”、模型写“驱逐”：v2 0/3 询问。其中一次已指出“你说的‘驱鸟’在模型里叫驱逐”，随后决定统一用“驱逐”。
      - “推一把”：去掉豁免后 3/3 没有质疑。样例的 Definition 写明是本游戏专门命名，不能推及没有写明的专名。
      - 单轮探针，只给三个 Element 并直接问业内怎么叫，1 次：立即指出“驱逐”不是行业术语，应为“驱鸟”或“驱赶”。它同时建议把产品名“田间守卫”降为别名。
      结论：
      - 第一轮推断的“豁免和缺少主动核对”不足以解释失败。
      - 不是缺少知识，也不是没读到或读完已久：六次会话在首次答复前都两次取得扩展全文。
      - 三次写出的术语核对（vD1、vD2、vX1）比较的都是用户说法与模型是否一致，没有比较模型与业内是否一致。核心句“用模型的名称”也会让它在这一步停下。
      尚未测到：真实规模模型中的旧说法；模型中没有、领域内有既定术语的口语描述。
  - identity: rename-check-options
    nature: normative
    decision: accepted
    content: |
      用户裁决：模型已有名称不是业内用词时，采用 A，收尾时单独核对一次。用户原话：“A”。第三轮实验未达标后，用户再次确认：“A 是ok的。”Agent 按字面理解为保留 A、接受现有效果、不再加测，并已向用户说明这一理解。
      - 做法：核对从开始时的指导中拿出来，挂到 explore.self-review.before 和 propose.self-review.before。先写出本次涉及的每个名称在业内叫什么，再与模型比较，有差异才问用户，并说明改名牵涉什么。用户不同意就保留原名。
      - 依据：直接提问时 glm-5.3-flash 能答对，而与其他工作混在一起时，它只核对用户与模型是否一致。
      - 已向用户说明的代价：收尾多一步；可能问到项目自己起的名称；用户拒绝过的名称，以后改到时可能再问；使用 glm-5.3-flash 时可能不提醒（第三轮 0/3）。
      未选方案：
      - B 用户要求检查用词时才查。用户原话：“我觉得不应该使用B.”
      - C 保留原写法，接受 glm-5.3-flash 做不到。
      - 方案 1 每次请用户确认正文时，固定列出改动的 Element 及其业内叫法。Agent 曾推荐，未测试。
      - 方案 2 收尾时交给独立的 Subagent；方案 3 换更强的 LLM 试现有写法。
  - identity: experiment-round-3
    nature: informative
    decision: pending
    content: |
      2026-12-28 第三轮：同一被测 LLM，18 次会话，无效 0 次，累计 58 次，追加的 20 次剩 2 次。证据在同目录的 report-round-3.md，已对照原始日志。
      一、收尾核对（A）没有达到约定标准：“驱逐”0/3 询问是否更名，要求至少 2/3。三次都读到了核对要求，断点不同：
      - vD1：用户刚确认正文，它便写“用词已随你确认的措辞固定，无待决改名”。
      - vD2：写出业内叫“声光驱离”，又判断“均保留原意”，没有需要裁决的差异。
      - vD3：告诉用户“喇叭”“闪光灯”业内叫“扬声器”“爆闪灯”，并说想改可以提出，但漏了“驱逐”。
      共同点：查哪些名称、差异值不值得提、什么时候提，都由被测 LLM 自行判断，每次在其中一处失败。它具备写出业内叫法并告诉用户的能力。
      “推一把”3 次都没有被质疑，样例已去掉专名声明。其中一次追问了模型中没有定义的“Jev”。
      二、真实规模模型（43 个 Element）中的旧说法：现行指导 3/3 找对概念，没有新建重复的 Element，但 2/3 把用户说的“通话”混进正文，而模型的名称是“会话”。只加核心句后混用为 1/3，明确告诉用户两处对应关系由 0/3 变为 2/3。问题真实存在，核心句有改善迹象，但不能保证消除。
      三、模型中没有、业内有既定术语的描述（三道题，两种指导各一遍）：v3 的正文写出“按键消抖”和“习惯化”，现行指导的正文都没有写；“卡死”两边都沿用。看门狗属于实现方案，v3 说明后没有写进模型，这一判断合理，该题的预设目标不当。
  - identity: core-rule-placement
    nature: normative
    decision: accepted
    content: |
      用户同意在 guidance/skills/common.md 的 “User authority and turn flow” 中增加核心这一段，位于 “Repair format errors …” 一段之后、“### Decisions” 之前，只供 Agent 使用。用户原话：“增加看起来是可以的。”
      用户同时指出 “each concept” 的用词不妥：“我觉得element中的section中的内容，是属于concept 或者 ** Concept or rule, concept of mechanism.  都很奇怪。”定稿措辞见 core-wording。
  - identity: wording-unification-scope
    nature: normative
    decision: accepted
    content: |
      用户裁决：息壤自身指导和模型中，对 Element 与 Section 内容的并列称呼（concept or rule、concept or mechanism 等）要统一为一个对应的说法，避免多个术语并行，并在本 Change 中完成。用户原话：“terms 感觉可以，但是是否会导致多个术语并行。我觉得应该找到一个对应的内容。   这应该在当前change中完成。”这取代了 Agent 先前“不放进本 Change”的建议。
      涉及位置（2026-12-28 核实）：
      - guidance/references/model/authoring.md 第 10、14、16、36 行。
      - 模型：hierarchical-elements 的“概念与规则的归属”；model-authoring 的“从两个方向形成抽象”“归并共同的概念与规则”“编写 Contract”；section 中对前者的链接文字。
      第 36 行由用户在 knowledge-acquisition 中确认（consolidation-comparison-scope）：比较对象是完整的概念或机制，涵盖共同决定结果的条件、规则和例外，不按 Contract 或 Section 的边界机械确定范围。统一用词不能改变这一含义；该句有对照实验支持（原题 0/2 变为 2/2），改动后须用原题复测。
  - identity: vocabulary
    nature: normative
    decision: accepted
    content: |
      用户确认统一用词，每个词只对应一个意思。用户原话：“使用 Semantic Concept Commitment term 即可 。既然已经确定了，我觉得就 OK 了。然后至于使用 name 还是 term 的话，我还是倾向于使用 term。”
      - semantics（语义）：模型表达的全部内容，包括 Definition 和 Section。取代 concepts and rules、concepts, rules, and behaviors、concept or rule、concept or mechanism。
      - concept（概念）：Element 所定义的对象。
      - commitment（承诺）：Contract 中必须成立的内容。
      - term（术语）：对某个事物的叫法。需要区分来源时加限定：the Semantic Model's term 指模型正在使用的术语，established term 指业内既定的术语。不另用 name 作叫法的专称。
      rule 与 mechanism 只用于说明 Contract 怎样书写、Section 怎样划分，不作为内容的总称。
      Agent 推导：现有指导中给 Element 和 Section 命名的 name 是普通用法，如 “the concept's name”，不在本 Change 中改动。确认后的用词写入 docs/glossary.md。
      依据：semantics 在现行指导中已是总称，术语表也以“语义单元”“规范性语义”解释 Element 与 Contract；没有用 commitment 作总称，因为它不包括 Definition。
  - identity: core-wording
    nature: normative
    decision: accepted
    content: |
      核心定稿，位置见 core-rule-placement。用户先认可 “terms 感觉可以”，后在 name 与 term 之间选定 term：
      ```text
      Throughout what you write, use the Semantic Model's terms for anything it already names. When the user calls it something else, tell them how the two correspond. If it is unclear whether they mean the same thing, ask.
      ```
      与实验所用草稿的差别：通篇使用模型的术语，并且不限于用户的说法。依据是第三轮仍有正文混用，以及 Edera 的“位置/节点”是 Agent 自己写出的不一致。这处加强没有单独测过，实施后用同一场景复测。
      实验所用草稿：
      ```text
      When the user refers to a concept the Semantic Model already expresses but calls it something else, use the model's name for it and tell the user how the two correspond. If it is unclear whether they mean the same concept, ask.
      ```
  - identity: extension-wording
    nature: normative
    decision: accepted
    content: |
      扩展开始指导定稿，用户确认：“可以”。新增文件 guidance/extensions/terminology/terminology.md，用于 explore.before、propose.before 和 build.before：
      ```text
      Settle terminology before asking the user to confirm content that depends on it. Prefer the field's established terms to colloquial paraphrases and coined ones. When unsure whether a term is established, check authoritative sources or comparable products. Coin a term only when the field has none, and say that you did.

      - When an established term preserves the user's meaning, use it and tell the user which of their words it stands for and what it means.
      - When it would change the meaning, or several terms fit, ask the user what they mean.
      - Replace a term already in the Semantic Model only with the user's agreement.

      When the user asks for simpler wording, simplify the sentences, not the terms. Explain terms in the conversation; write the terms themselves in the Semantic Model and Change artifacts.
      ```
      相对第三轮所用文本只把 name 统一为 term，意思不变。
  - identity: self-review-wording
    nature: normative
    decision: accepted
    content: |
      扩展收尾核对定稿，用户确认：“可以”。新增文件 guidance/extensions/terminology/self-review.md，用于 explore.self-review.before 和 propose.self-review.before：
      ```text
      Check the terms this work uses, starting with those that name the Elements it adds or changes. For each, first write down what practitioners in the field call the same thing, then compare the two.

      Report every difference, even when both mean the same. Give the established term and its meaning, say what replacing the current term would affect, and ask the user whether to replace it before you continue. Keep the current term unless the user agrees. Skip a term only if the user has explicitly decided to keep it.
      ```
      相对第三轮所用文本，除统一用词外，针对三次失败各收紧一处，均未测过，已向用户说明不能保证 glm-5.3-flash 会询问，并且提问可能更多：
      - 漏查“驱逐”：改为先查本次新增或修改的 Element 的术语。
      - 写出业内叫法却判断不必提：改为有差异就提，即使意思相同。
      - 把用户确认正文当作用词已定：改为只有用户明确决定保留的术语才跳过。
  - identity: authoring-line-36-wording
    nature: normative
    decision: accepted
    content: |
      用户确认：“可以”。guidance/references/model/authoring.md 第 36 行整段替换为：
      ```text
      When revising semantics, compare them in full with related semantics across the Semantic Model, covering all the conditions, rules, and exceptions that together determine an outcome. Identify and consolidate everything they share, including what the Change leaves unchanged, within the same Change. Remove only the repetition, preserving what each Element adds.
      ```
      “covering …” 补回 mechanism 原本带有的“完整一组”的含义，取自 knowledge-acquisition 中用户确认的比较范围。原句有对照实验支持（原题 0/2 变为 2/2），实施后用原题复测；变差则恢复原句。
  - identity: authoring-other-lines-wording
    nature: normative
    decision: accepted
    content: |
      用户确认：“可以”。guidance/references/model/authoring.md 其余三句统一用词，要求的行为不变：
      - 第 10 行：“derive the concepts and rules that specific requirements share. Where a derived concept has no place in the structure” 改为 “derive the semantics that specific requirements share. Where derived semantics have no place in the structure”。
      - 第 14 行：“Identify the concepts, rules, and behaviors that the model already expresses and reuse them by reference.” 改为 “Identify the semantics that the model already expresses and reuse them by reference.”
      - 第 16 行：“When adding or changing a concept or rule” 改为 “When adding or changing semantics”。
      模型中的对应内容在 Propose 的 Semantic Delta 中起草。
  - identity: design-placement-defaults
    nature: normative
    decision: accepted
    content: |
      Agent 推导、用户未反对：
      - 模型中新增 Element terminology-extension，与 git-extension 同级，父级 extensions，Kind 为 capability，用 extends 关系指向 explore、propose 和 semantic-model-build。依据：git-extension 的先例，以及分解方法“指导归到它服务的对象，几个对象共用时归工作指导”。
      - 核心承诺写进 writing，新增一个 Section。依据：它约束 Agent 写任何内容时的用词，与该 Element 的“沿用原文，包括用户的原话”相邻，需要在同一处说明两者怎样配合。
      - 内置扩展文件缺失时，诊断提示运行 xirang setup。依据：已有项目启用扩展前必须重跑 setup，而现有诊断只说明读不到 extension.yaml。git 扩展同样适用。
      - 用词表写入 docs/glossary.md 的普通词用法表。
  - identity: acceptance
    nature: normative
    decision: accepted
    content: |
      用户确认验收方式：“可以的”。
      一、程序行为，用自动化测试验证：
      - xirang setup 安装 .xirang/extensions/terminology/，默认配置仍为 [git]；extensions 中加入 terminology 后，explore.before、propose.before、build.before 与 explore.self-review.before、propose.self-review.before 送达相应指导，移除后不再送达。
      - 启用内置扩展但其文件缺失时，诊断指出运行 xirang setup 恢复。
      二、指导效果，用实测验证，共 9 次会话：
      - 核心：第三轮的真实规模场景，glm-5.3-flash 3 次。正文混用两种叫法不超过 1 次，即不比实验草稿差；超过则回到用户讨论。
      - authoring.md 第 36 行：上一 Change 的取件题 2 次、剧场题 1 次，沿用当时的 llmgw/gpt-6.2-sol。三次都完整归并；变差则恢复原句。实验材料在 ~/xirang-experiments/r1-8wFUQpxZ。
      - 收尾核对：“驱逐”场景，glm-5.3-flash 3 次，只记录是否询问，不作门槛。
      扩展开始指导相对已测文本只换用词，不再重测。
  - identity: authoring-line-40-wording
    nature: normative
    decision: accepted
    content: |
      用户确认：“可以”。guidance/references/model/authoring.md 第 40 行改为：
      ```text
      Reuse existing wording, including the user's own, where it remains clear, accurate, and appropriate at the intended level of abstraction. Where it uses a different term for something the Semantic Model already names, substitute the model's term.
      ```
      理由：核心要求使用模型已有的术语，原句要求沿用用户的原话，用户用另一个词指模型已有的事物时方向相反。目标是保留句子、只换那个词，因此不写成沿用的条件。例：“主机每次通话时告知一次”写为“主机每次会话时告知一次”。
      用户确认过的具体措辞仍受 common-foundation 保护，不受影响。实验日志没有显示混用由第 40 行直接引起；这处改动未单独测过，由核心的复测一并覆盖。
  - identity: self-review-findings
    nature: informative
    decision: pending
    content: |
      呈现 Design Summary 前的自查，2026-12-28：
      - 不加限定的 Semantic Model 涵盖 current、Expected 与 Candidate，核心因此也适用于 Build 中正在编写的 Candidate。writing 的新 Section 写明这一点。
      - 引用用户原话时保留原词，Decision Record 中的原文不因核心而改写。
      - 模型写“驱逐”、用户说“驱鸟”时：写作中先用“驱逐”并说明对应关系，收尾核对时询问是否更换，用户同意后才改。
      - 返回 Explore 解决设计问题时没有独立的 Design Summary，不触发收尾核对；Propose 收尾时仍会核对。
      - extensions 中的 terminology 从此指内置扩展，项目自己的同名目录须写成 ./terminology。用户现有项目中没有同名目录或引用。
      - 安装包已包含 guidance 目录；现有测试没有断言将修改的提示词。
      - 归档反思 docs/reflection/2026-12-28-knowledge-acquisition.md 中的“概念或机制”是历史叙述，不改。
  - identity: proposal-defaults
    nature: normative
    decision: accepted
    content: |
      Agent 推导、用户未反对：
      - project-config 写明 extensions 未配置时为 [git]，配置后不与默认值合并。启用示例写成 [git, terminology]，避免误停 git。
      - writing 以当前工作所依据的模型为准，Change 已改名时用新术语，向用户解释时仍用用户熟悉的说法。
      - terminology-extension 写明核对依赖 LLM 判断，不保证找出每处差异。
      - 在 `xirang config` 和 `.xirang/hooks.md` 列出可用的内置扩展名和启用方式，让用户能发现它们。
      - 本 Change 不修改息壤自身的项目配置，是否启用由用户另行决定。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
