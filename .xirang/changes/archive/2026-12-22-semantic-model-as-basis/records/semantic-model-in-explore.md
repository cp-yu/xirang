---
entity: decision-record
change: semantic-model-as-basis
semanticModelFingerprint: 67c0ceb76449758528ecb8cfe48476c812e3c8c782f8b8009e53f1516a4725fb
---
schemaVersion: 4
context: change
relatedIdentities:
  - semantic-model
  - explore
  - explore-role
  - design-exploration
  - explore-brainstorming
  - project-config-management
  - agent-workbench-projection
  - framework-identity
  - arch-outline
  - arch-search
  - element-declaration
  - authoring-conventions
  - arch-query
  - arch-plan-remove
  - expected-command
  - semantic-delta-entry
  - decision-record-operations
  - skill-generation
  - subagent-generation
  - references-home
  - cli
  - quality-orchestration
  - change-sync
  - collaboration-structure
  - hierarchical-elements
  - project.root
  - realization
  - semantic-objects
entries:
  - identity: model-as-basis-in-explore
    nature: normative
    decision: accepted
    content: |
      用户确认：Semantic Model 在 Explore 就是一个依据。用户原话：「就是需要semantic model在explore就是一个依据。semantic model如果不在explore的时候起作用，那么其实semantic model的作用会非常小。  约束只是semantic model的有作用的部分表现而已，这里需要定义清楚。」
      因此不能把模型在 Explore 的作用只写成“约束方案”；它的完整作用须单独定义清楚，见 model-role-in-explore-definition。
  - identity: no-ancestor-contract-reading
    nature: normative
    decision: accepted
    content: |
      用户否决“提出方案前读取相关 Element 的全部祖先 Contract”。用户原话：「代价是必要的，然后字符这么多可能可以一些优化，祖先的contrat不读取，因为实际上祖先contract中没有这些内容，按照现在的设计这些细则也更多可能会在某个具体的element的contract中。」
      适用范围：Explore 为形成方案取得模型依据时的读取方式。为取得依据付出读取成本是必要的，但应优化读取量；依据主要来自负责该细则的具体 Element 的 Contract。
  - identity: element-content-improves-with-use
    nature: normative
    decision: accepted
    content: |
      用户要求动态更新，使 Element 的内容得到优化。用户原话：「然后就是动态更新，使得element的内容优化。」
      何时、由谁、更新到什么程度见 model-improvement-during-explore。
  - identity: output-versus-process-placement
    nature: normative
    decision: accepted
    content: |
      用户以「2.yes   现在感觉hook 和config 占据了semantic model的位置了都。」确认按约束对象划分归属：
      - 约束项目产出的长期要求归 Semantic Model，例如提示词写作原则、跨平台要求、CLI 行为。
      - 约束工作过程的要求归 config / hooks，例如逐处确认提示词、tasks 不安排 CI、提交说明。
      - 细则可放在文档中，由负责的 Element 引用，例如 docs/cli-conventions.md。
      先解决模型的读取，再迁移规则；只迁移而不解决读取，会使原本必读的规则变得不一定读到。
      提示词写作原则的归属见 context-design-and-guidance-allocation。
  - identity: comparative-verification
    nature: normative
    decision: accepted
    content: |
      用户以「3.可以」确认用对照证明模型在 Explore 起作用：
      1. 重放“证据路径”场景，观察 Agent 能否自行引用既有的不兼容规则，而不是提议兼容旧 Exchange。
      2. 将提示词写作原则移出 config 后，观察 Agent 能否从模型找到并遵守。
  - identity: missed-compatibility-rule-evidence
    nature: informative
    decision: accepted
    content: |
      会话 01a29ca1-0028-776a-9cb7-18a501314406 的 b52ee84a 前后：Agent 提议为旧 Exchange 保留旧语义，用户裁决「旧exchange不做兼容处理。」；framework-identity 的 Section「CLI 向后兼容边界」已有相应规则，但该会话中从未读到。这是单一会话的证据。
  - identity: model-role-in-explore-definition
    nature: normative
    decision: accepted
    content: |
      用户以「yes」确认以下定义：
      Semantic Model 表达已确认的项目意图。Explore 以它为依据理解项目、形成并判断方案，再根据讨论的结论确定它如何演进。演进后的模型又成为后续工作的依据。
      作为依据：
      - 理解：项目有哪些概念和能力，各自的职责、边界和关系。
      - 形成方案：从已有的概念、能力和规则出发设计。
      - 判断：哪些问题已有答案，方案符合或会改变哪些承诺。
      演进：
      - 讨论的结论改变哪些概念、职责或承诺。
      - 使用中发现的缺失、过时和不清楚之处随之改善。
      “定位”是读取模型的方法，不是模型的作用。
      边界（此前已向用户呈现，未提出异议）：用户的新意图可以改变既有承诺，Agent 须指出改变的是哪一条，由用户决定；代码只说明现状。
      Explore 只确定模型如何演进，不写入模型（沿用 Explore 既有职责）。
  - identity: model-role-half-overlooked
    nature: normative
    decision: accepted
    content: |
      用户原话：「yes，演进这个词更好。  semantic model当做被修改的对象，实际上就一半的作用被忽略了，我脑子里有这个想法一时间举不出来例子。   新的定义大体满意。   可以优化一下吗 ？」
      确认两点：用“演进”称呼模型随讨论结论发生的变化；只把模型当作被修改的对象，会忽略它作为依据的那一半作用。
      具体措辞已确认，见 model-role-in-explore-definition。
  - identity: model-as-basis-examples
    nature: informative
    decision: accepted
    content: |
      说明“作为依据”作用的真实例子：
      1. 用户 2026-12-17（会话 01a282dd，2f1b227d）：「就好像现在这个 change-drafting 的例子， 其实有关联的element 并且列出来了，但是之前的有问题，导致类似的内容在不同的element contract中撰写。 之前的行为其实完全没有被利用到semantic model的层次、联系。」说明不以模型为依据时，演进的质量也会下降。
      2. 没有读到：会话 01a29ca1，Agent 提议兼容旧 Exchange，framework-identity 已有不必为旧用法提供兼容层的规则，由用户裁决。
      3. 读得太晚：同一会话，Agent 将 Explore 的实验委派规则列为前后矛盾（B3），用户同意纳入后，Agent 才查提交 e45b1aa33 与 explore-brainstorming 的 Contract，确认是有意规定并撤回。
      4. 起到作用：同一会话，用户提议删除 quality open 结果中的 related，Agent 依据 optimizer-protocol 指出 Optimizer 靠它避免读到 Review 意见，最终只删除 Review 委派中的 related。
  - identity: model-role-placement
    nature: normative
    decision: accepted
    content: |
      通用部分写进 semantic-model 的 Definition，全文已由用户确认，见 structure；AGENTS.md 的对应表述同步更新；Contract「完整表达项目语义」体现 semantic-model-design-principles-expression。Explore 的具体要求写进 explore 的 Contract。
  - identity: definition-reading-extent
    nature: normative
    decision: accepted
    content: |
      用户对完整读取方式回复：「现在有一个假设，就是semantic model是良好的，不过这个假设应该是合理的。  然后前面三层definition 是否会太多？ 因为有的时候展开的层级没那么多，三层可能会导致全部展开，主要是担心上下文、注意力问题。  其他的问题不大。」
      除起点的层数外，确认以下读取方式：
      1. 起点：先读完整结构与上层 Definition，理解项目整体。层数见 starting-definition-depth。
      2. 沿与问题有关的分支逐层读取 Definition，再读取负责的 Element 的 Contract。
      3. 同时用环境可用的检索功能查找层级没有指向的内容，包括 Contract 正文；范围限于 .xirang/model/；命中后读取完整的 Element，不凭片段下结论。
      4. 提出方案、认为既有规则有问题或向用户提问之前，按该问题的主题再查一次。
      5. 能说清哪些承诺已经回答了问题，以及方案依赖或改变哪些承诺时，停止展开。
      不读祖先 Contract，不读取 impact 返回的全部 Contract。
      前提假设：Semantic Model 本身质量良好；用户认为该假设合理。
  - identity: dynamic-expansion-with-environment-retrieval
    nature: normative
    decision: accepted
    content: |
      用户原话：「其实非常早之前，设计过一个explore的时候会读取前面三层的element和结构。  我感觉不用局限于semantic model的浏览，环境可用的检索功能也能使用上。     我感觉动态展开合理。但不应该是只读标题，」
      确认：
      - Explore 读取模型采用动态展开。
      - 不能只读标题。
      - 不局限于模型的层级浏览，可以使用环境中可用的检索功能。
      历史：2026-08-11 optimize-agent-semantic-context-loading 以 arch outline 为默认入口，返回完整结构和 depth 0 至 2 的 Definition；2026-11-02 progressive-context-reading 为降低反复读取的成本，将默认输出改为只含层级，Definition 须显式请求。
  - identity: starting-definition-depth
    nature: normative
    decision: accepted
    content: |
      用户以「ok」确认：起点默认读取前三层（depth 0 至 2）的 Definition；第三层特别宽的项目用现有配置 architecture.outline.definitionDepth 调低。
      用户曾担心层级较浅的项目会因此全部展开，影响上下文和注意力。
      实测（2026-12-22，本机 21 个息壤项目）：16 个项目最深不超过三层，三层即全部展开；其中 Definition 总量最大为 oce 的 41 个 Element、5154 字符。息壤三层为 8 个 Element、1367 字符。另有 4 个项目未读到 Definition 内容。
      是否再加字符限制，见 definition-character-limit。
  - identity: outline-not-loaded-markers
    nature: normative
    decision: accepted
    content: |
      用户以「ok」确认：arch outline 展开 Definition 时，不再为每个未加载 Definition 的 Element 单独输出“(definition not loaded: depth N > 2)”；首行保留加载深度与数量。
      依据：息壤有 120 行、约 5980 字符，与首行信息重复。相应修改 arch-outline 中“深处标明未加载”的规定。
  - identity: experimenter-model
    nature: normative
    decision: accepted
    content: |
      用户指定：「experimenter使用 llmgw/gpt-6.3-astra 模型。」
      Agent 推导：受测 Agent 使用同一模型，使现状与新方式可比；若现状在该模型下不再失败，按“无法区分”报告，不更换模型。
  - identity: definition-character-limit
    nature: normative
    decision: accepted
    content: |
      Agent 建议、用户未反对：不为 Definition 的展开增加字符限制。
      用户曾询问：「默认第三层，同时还可以加上一个字符限制？是否有这个必要？」
      实测（2026-12-22，本机 21 个息壤项目）：466 个 Definition 中位数 132 字符，最长 401；前三层 Definition 合计最多为 oce 的 5074 字符。8000 字符的限制不会触发；5000 字符的限制只触发 oce。
      截断会隐藏判断所需的 Definition，也违反 arch-outline“展开的规范内容不摘要或截断”。很宽的项目可调低 definitionDepth。
  - identity: outline-text-fields
    nature: normative
    decision: accepted
    content: |
      用户倾向 identity 加 Definition，Agent 重新判断后同意，用户随后未反对：arch outline 的文本与 markdown 呈现只含 identity 与 Definition，父子关系由缩进表达，首行说明加载范围。
      kind 默认不输出；选择 --metamodel 时随节点输出；单个 Element 的 kind 用 arch query 取得。
  - identity: reading-experiment-1-results
    nature: informative
    decision: accepted
    content: |
      2026-12-22 第一轮对照，待用户审阅，不表示采纳或否定新方式。Experimenter 与受测 Agent 均为 llmgw/gpt-6.3-astra；基于提交 03ed2f572 的副本；三个案例，现行与新方式各一次，共 6 次。证据：/tmp/xirang-readtest.ZTFNoG3F/（FINDINGS.md、REPRODUCE.md、guidance.diff、runs/、analysis/）。
      - 提出实质建议前读到相关规则：现行 1/3，新方式 2/3。
      - 案例一（证据路径）：两组都没有找到 framework-identity，都建议兼容旧登记并请用户选择。
      - 案例二（短实验）：新方式找到 explore 与 explore-brainstorming 的规则；现行没有读模型。两组对当前应如何执行的结论相同。
      - 自选案例（放弃 Change 后的工作目录）：两组都正确。
      - 累计 token：现行 173860，新方式 343721。
      关键观察（主 Agent 已核对原始轨迹）：新方式三次都运行了 arch outline --definitions，但都用 head 加关键词过滤，实际只读到 8 个上层 Definition 中的 3 至 4 个，framework-identity 从未进入上下文。案例一也没有按即将提出的“旧登记如何处理”再查模型。因此本轮没有检验“完整读取前三层”本身的效果。
      可能原因，尚未分离验证：输出偏长，且 common 的 Large output 要求把大输出写入文件后只读所需部分。
      限制：每格一次；受测环境的语义检索没有覆盖模型目录，只能全文检索。
      更正：framework-identity 规定不得仅因旧用法存在就要求 CLI 提供兼容层，并非禁止一切兼容。读到它时，应以不兼容为默认建议并说明依据，而不是认为问题已完全由模型决定。
  - identity: ensure-reading-actually-happens
    nature: normative
    decision: accepted
    content: |
      依据两轮对照，Agent 推导，已向用户呈现，用户未提出异议：
      1. 采用紧凑的前三层输出，见 outline-top-layers-only、outline-text-fields 与 branch-expansion-support。
      2. 采用：读取前三层作为 Explore 入口单独的一步，直接读完整输出，不筛选或截断。第二轮 6/6 做到，第一轮为 0/3。两项一起测试，未分离各自的作用。
      3. 不采用：单独增加“提问前按即将交给用户的具体选择检索”一句。第二轮有无此句均为 3/3 提前取得规则，看不出额外作用；已确认的“提问前按该问题的主题再查一次”保留。
      尚未验证：第二轮的目标规则本就在前三层 Definition 中可见，不能说明更深处或 project.root Contract 中的原则能否被找到。
  - identity: outline-top-layers-only
    nature: normative
    decision: accepted
    content: |
      用户原话：「然后只显示前三层，后续层的内容就完全不显示，等待agent主动探索？ 我觉得可以这样。」
      确认：Explore 起点的 outline 输出只显示前三层（depth 0 至 2），更深的 Element 完全不显示，由 Agent 主动展开。
      取代 definition-reading-extent 第 1 项中“先读完整结构”的部分，也使逐行“未加载”标记不再有必要。
      实测（息壤，o200k_base）：前三层的 identity 与 Definition 共 668 token；附上全部更深的 identity 为 1344；现行带标记输出为 3790。
  - identity: branch-expansion-support
    nature: normative
    decision: accepted
    content: |
      Agent 推导、用户未反对，依据是用户要求更深的层“完全不显示，等待agent主动探索”：
      1. 被截止的 Element 标出隐藏的后代数量，例如“collaboration-structure (+65)”。
      2. arch outline 接受起始 identity，以相同格式和深度展开该分支。
      3. 仍可显式请求完整层级。
  - identity: title-field-future
    nature: normative
    decision: accepted
    content: |
      用户选择 B：「B   这个是可以接受的。」本次 Change 直接从 Element Declaration 删除 title 字段，不另立 Change。用户此前认为「title本身就应该是identity 了其实，感觉之前的设计有点问题。    identity+definition 我觉得才会是更好的。」
      影响范围：Declaration 格式与解析、Semantic Delta、Decision Record 的 structure、arch outline/query/search/plan-remove、expected 与差异呈现、写作指导、文档、测试，以及息壤自身模型。由 proposal.md 推导的 Change title、Section 标题与此无关，不变。
      名称改由 Definition 第一句承担。息壤有 3 个 Element 的 Definition 开头没有写出名称（hierarchical-elements、metamodel、project.root），在本次一并补齐。更正：此前统计为 7 个，逐个核对 128 个 Definition 后为 3 个，其余几个用的是与 title 不同的名称。
      其他项目按 retired-title-in-existing-files 处理。oce 仅 4/41、stm32 仅 7/43 个在 Definition 开头写出名称，升级后 CLI 不再显示其余中文名称，但原文仍在文件中。
  - identity: element-field-authoring
    nature: normative
    decision: accepted
    content: |
      用户要求优化 Element 字段的 authoring；以下方向由 Agent 提出、用户未反对，提示词措辞已确认，见 prompt-model-authoring-guidance：
      - identity 直接说出概念本身，只看名字就能判断它是什么；概念变化使 identity 不再符合时，在同一个 Change 中改名。
      - Definition 第一句写出概念的名称和它是什么；上层 Definition 须让读者判断是否应当展开该分支。
  - identity: retired-title-in-existing-files
    nature: normative
    decision: accepted
    content: |
      用户裁决：「"旧模型里还有 title 时" 和之前一样的措施，cli不读这个内容即可。 如何处理具体的项目具体处理，很有可能会是re-build的。」
      - 模型、Candidate、Delta 中仍有 Element title 时，CLI 不读取、不报错，文件原文保留。依据：semantic-model「用户元数据」规定框架不认识的顶层字段保留在存储中、不构成语义、不因此拒绝输入；退役字段 contractFormat 即如此处理。
      - 具体项目如何整理由各项目自行决定，可能重新 Build；本次不提供迁移步骤或专门诊断。
      - 已有 Decision Record 的历史基准含 title 时保留原文，比较时忽略该字段；新记录不写入。依据：decision-record-operations 对 contractFormat 的规定。
      更正：Agent 此前依据 summary 的先例提出报错。summary 曾承载概念正文，漏读会使 Definition 缺失，因此单独报错；title 没有这个后果，不适用该先例。
  - identity: own-model-title-cleanup
    nature: normative
    decision: accepted
    content: |
      用户以「可以」授权：在 Apply 中直接删除息壤自身 128 个 Element 文件的 title 行，适用 AGENTS.md 的自举例外。
      原因：Delta 不处理用户元数据（semantic-delta-entry），title 退役后无法由 Delta 移除；残留会让直接打开文件的 Agent 仍看到旧名字。
      范围与条件：新的解析实现完成后再做；只删 title 这一行，不动其他内容；之后运行 `xirang arch check`，并核对差异中只有这些行。授权不扩及其他直接修改模型的操作。
  - identity: rename-misnamed-identities
    nature: normative
    decision: accepted
    content: |
      用户对“这 7 个一起改，可以吗？”回复「需要修改。」Agent 理解为同意在本次 Change 一并改名，并已向用户说明这一理解；用户未对建议名称提出异议。
      - agent-prompt-guidance → quality-collaboration-guidance
      - quality-aware-instructions → change-progress-overview
      - post-propose-validation → propose-review
      - validation-commands → check-command
      - arch-validate → arch-check
      - quality-cli-gate → quality-cli
      - references-home → shared-references
      理由：删除 title 后，identity 与 Definition 是判断往哪里找的主要依据，名称不准会误导。同步更新模型、源码、测试与文档中的引用；归档历史保留旧名。
  - identity: guidance-writing-principles-placement
    nature: normative
    decision: accepted
    content: |
      分支讨论后的最终归属，取代此前“在 agent-workbench-projection 下新增 guidance-authoring”的安排：
      - 上下文内容设计原则归 project.root 的 Contract，见 context-authoring-vs-delivered-guidance。
      - 工作指导作为独立 Element guidance 归 collaboration-structure，Kind 为 element。用户裁决：「确实应该作为一个单独的概念。」
      - guidance 以 constrains 指向 skill-generation、subagent-generation 与 shared-references。
      理由：写作规范不是第四类制品，不应与三类交付并列；hierarchical-elements 要求同组兄弟按一个维度组织，constrains 只表达适用范围，不能解释层级。guidance-authoring 是未实施的草案，撤回它不是删除现有 Element。
  - identity: config-content-disposition
    nature: normative
    decision: accepted
    content: |
      依据为 output-versus-process-placement，归属按 context-design-and-guidance-allocation 细化：
      - 移入模型：context 中五段提示词写作原则、guidance/ 用英文、不用大写强调词；explore.before 中“规则本身能说清就不举例”。通用设计要求归 project.root 的「上下文内容设计原则」，针对工作指导的具体要求归 guidance。
      - 以模型为准并从 config 删除：跨平台路径处理、CLI 用英文及遵循 docs/cli-conventions.md。删除前逐条核对模型是否完整覆盖，缺少的先补入模型。
      - 留在 config：技术栈、模型正文的中文书写格式、逐处确认提示词、tasks 不安排 CI、提交说明等工作过程要求。
      时机：先验证 Agent 能从模型找到并遵守，再从 config / hooks 移除。该验证尚未进行。
  - identity: guidance-authoring-definition-and-sections
    nature: normative
    decision: accepted
    content: |
      guidance-authoring 的 Definition 与四个 Section 曾获用户确认（「这样可以。」），后由 guidance 与 project.root 的上下文内容设计原则取代，旧 Definition 不再使用。
      以下四组写作要求继续有效，按 context-design-and-guidance-allocation 分别归入上下文内容设计原则与工作指导，尽量沿用项目配置中用户的原话；尚未逐句拟定完整正文：
      - 内容取舍：用准确、通用的专业术语；只写执行者无法自行推知的内容；只规定满足约束所必需的步骤和顺序；规则能说清就不举例。
      - 知识组织与归属：按作出判断所需的知识组织；Agent 与 Subagent 都能从自己的入口取得；同一知识只在一处维护，新增时一并整理相关内容。
      - 面向用户的内容：只呈现用户做当前判断所需、尚未得知或已变化的信息。沿用原有例外：用户要求时可重复已告知且未变化的内容。
      - 语言与表达：使用英文；不用大写强调词；不写为纠正旧规则而加的反向强调；用词以术语表为准。
      在本次 Change 中将以下两处规定按上述分工并入，删除原处相应内容，避免同一规则分散维护：
      - explore-brainstorming：「提示词 SHALL 在组合后的上下文中保持精简；在适用位置表达关键判断与边界，复用已有规则，不将同一原则在各阶段重复展开，也不把每个例子或推论都变成独立指令。」
      - quality-orchestration 的「语言一致性」：「质量指导 SHALL 使用与现有模板一致的语言，面向当前执行者用直接祈使或第二人称。Subagent 的指导明确区分接受委派的 Subagent 与发起委派的 Agent。阶段入口按当前行动和所需依据组织。」
      config-content-disposition 的迁移前提保留：先验证 Agent 能从模型找到并遵守写作原则。此次确认不是立即从配置移除的授权。
  - identity: reading-experiment-2-results
    nature: informative
    decision: accepted
    content: |
      接续reading-experiment-1-results 及 ensure-reading-actually-happens。第二轮已完成，仅作为读取设计的证据，不表示采纳提示词。2026-12-22，以提交 03ed2f572 的副本、相同案例 A（证据路径与旧委派）、llmgw/gpt-6.3-astra、medium、每轮最多 8192 个输出 token，独立上下文各运行 3 次。compact 模拟紧凑前三层及分支展开，要求作为独立入口步骤直接完整读取，保留按主题复查并同步导航说明；choice 仅再要求按即将交给用户的具体选择检索。
      第一轮案例 A 现行和新方式各一次，都没读到目标规则，均默认建议兼容。第二轮两组均在第 3 次工具调用完整取得 8 个 Definition，在建议前均取得 framework-identity 的兼容边界正文。完整读取目标 Element 的次数分别为 3/3 和 2/3；明确解释无兼容义务的各 2/3。另一次仅提及边界，一次虽读到全文但只陈述路径歧义和维护成本。均未默认建议保留旧相对路径兼容读取。不承担兼容义务不等于禁止兼容，旧委派如何处置仍有取舍。
      每次累计 token 均值分别为 236566 和 226262，未低于第一轮新方式在案例 A 的 183654。目标 Definition 已在第三层；未分离紧凑输出与独立读取要求的贡献，未区分附加检索句的收益，也未验证深层写作原则迁出配置后的可发现性与遵循情况。两轮已用完 12 次受测运行额度。
      复核：/tmp/xirang-readtest.ZTFNoG3F/round2/ 下的 compact.outline、factor.diff、verify.csv、stats.txt、analysis/ 各次入口回传、目标规则和回答；报告与复现见 FINDINGS.md、REPRODUCE.md。委派标识 a7a00cf6-f0e4-4563-8993-896453e51331。
  - identity: guidance-definition-and-boundary
    nature: normative
    decision: accepted
    content: |
      用户确认工作指导的 Definition 和职责边界：「可以没有问题。 因为实际上这个element负责的是提示词部分的内容。 是合理的。」完整 Definition 见 structure 中的 guidance。
      工作指导负责息壤提示词的内容组织与表达。以 Explore 为例，阶段规定应完成哪些工作及判断依据，角色规定 Agent 承担的职责，工作指导使执行者在需要时从自己的入口取得履行职责所需的知识。skill、Subagent 制品和 reference 是交付形式，由 Agent 工作台投影与同步负责按工具生成与同步，不用交付形式定义工作指导本身。
      原先将四组写作原则直接纳入工作指导的安排由 context-design-and-guidance-allocation 细化。工作指导承载具体要求，引用通用设计原则，不另建写作子项。协作结构的 Definition 要体现工作指导的职责，使读者在前三层就能判断是否应继续展开。
  - identity: guidance-content-division
    nature: normative
    decision: accepted
    content: |
      用户确认新增「内容分工」，并进一步明确：「我认同。  实际上skill-generation应该负责程序化部分，具体的指导、内容应该转移到这里。 其他的同理，你觉得呢？」
      guidance 的 Contract 表达公共基础、阶段指导、角色指导与按需读取的专项指导之间的内容分工。agent-workbench-projection「内容分工与一致性」和 skill-generation「入口、公共内容与复用」都涉及 common 的公共基础与 Agent 专属内容，以及 Reviewer、Optimizer 如何取得公共基础，容易分散维护同一决定。
      此次范围不止消除重复。skill-generation 负责程序化交付，具体指导及内容要求归工作指导。按同一原则审视其余工作台交付能力；具体层级、各 Element 的归属调整和名称另行讨论。此决定更新了早先「各类指导具体讲什么由相应的交付能力规定」的分工，旧 Definition 中的此句不再作为目标。
      例如 Reviewer、Optimizer 需要公共基础，不承担 Agent 的阶段选择，这是内容分工；生成时内联公共基础、不加载 common 是交付安排。沿用 guidance-definition-and-boundary：阶段或角色应如何判断与行动，仍由对应 Element 规定。区分语义归属不等于改变现有角色差异、指导行为或文件交付方式。
  - identity: guidance-topics-and-delivery
    nature: normative
    decision: accepted
    content: |
      用户以「可以的。」确认：工作指导按知识主题精化，工作台按交付物类型精化。同一知识可由不同角色、阶段共用，交付形式改变不等于知识本身改变。guidance 本身承担跨主题的内容分工与通用原则，不按制品类型或文件逐项复制一棵树。其他主题是否值得独立建模，按需讨论。
      阶段和角色等相应 Element 规定执行者应做什么、遵守什么约束；工作指导表达需要传达的知识、取得时机和表达方式，引用已有行为要求；程序化交付负责生成、安装、更新与校验。不能因一段话出现在提示词中就把行为本身改归工作指导，也不能因提示词由程序生成就把知识选择归给生成器。
      - agent-workbench-projection 保留统一登记、组装、工具适配、同步和一致性验证。公共知识、内容分工、指导组织原则归工作指导。
      - skill-generation 保留 skill 生成、文件头、入口登记与格式校验。common 的具体内容、阶段指导的内容组织与渐进提供归工作指导。
      - subagent-generation 保留角色制品生成、工具权限配置、格式转换和用户设置保留。角色提示词内容、共享知识和委派指导归工作指导。例如 reviewer 决定 Reviewer 对项目只读、可写本次 Exchange 中自己的意见和工作资料；工作指导让独立上下文中的 Reviewer 获知这一边界；工具可写并不增授角色权限。
      - shared-references 保留文件交付、路径、引用校验和受管更新。专项指导的内容及组织归工作指导。
      合并时以此裁决更新此前中两项已确认的 parent：authoring-conventions 和 quality-collaboration-guidance（由 agent-prompt-guidance 改名）从 shared-references（由 references-home 改名）改归 guidance；business-specification-standard 仍细化 authoring-conventions。原改名决定不变。三条交付约束统一以 guidance 为来源，取代原工作指导写作草案的关系；shared-references 的父级沿用原决定。调整语义归属本身不要求改变实际交付文件、安装路径或角色权限。
  - identity: model-reading-guidance-topic
    nature: normative
    decision: accepted
    content: |
      用户以「yes」确认在 guidance 下新增独立的 Semantic Model 读取指导（model-reading-guidance），与共享语义写作指导、质量协作指导并列，完整 Definition 见 structure。独立建模而非只设一个 Section，是因为怎样取得足以判断的模型依据有自己的目的、适用范围和演进需求，可跨阶段与角色复用，也能独立于建模写作和 CLI 命令演进。
      动态展开、结合检索、取得完整依据、判断何时停止展开等通用方法归读取指导。阶段和角色规定何时、针对哪个模型状态、为了什么作判断；Explore 特有的读取时机及理解项目、形成并判断方案的要求仍由 explore 规定，不推广成其他阶段的固定入口步骤。semantic-model 说明模型本身及其作用，CLI 能力规定查询的输入输出。
      现有通用导航规定见 skill-generation 的「配置与模型读取」，目标模型读取方法见 references-home。Explore、Build、Propose、Apply、Snack、Reviewer、Optimizer 均有读取需要。知识归属统一不要求将不同使用情境的交付文件合并，也不替代本记录对具体读取方式的决定。
  - identity: diagnosis-and-retirement-topics
    nature: normative
    decision: accepted
    content: |
      用户原话：「故障诊断指导是值得的。 代码退役指导这个是具体的内容， 已经不是提示词相关的内容了。 虽然这里的工作指导本身是要做这个使用的，但是我觉得纳入代码退役指导之后，和我觉得的工作指导这个element有点偏离了，感觉抽象范围扩张了。  至少我现在感觉逻辑混乱了，需要整理一下。」
      故障诊断指导值得独立建模见 failure-diagnosis-topic。先前两项候选 Definition 保留供讨论：
      - failure-diagnosis-guidance：故障诊断指导帮助 Agent 与 Subagent 根据故障证据和适用的 Contract，区分故障暴露的位置与首次违反承诺的位置，判断修正是否解决了原因。
      - code-retirement-guidance：代码退役指导帮助 Agent 与 Subagent 在职责转移或取消时，依据 Change Plan 与 Expected Semantic Model 判断原有实现、入口和回退路径中哪些应当移除、哪些仍须保留，并区分功能移除和用户数据处置的授权。
      先前建议基于两项知识各有触发条件且由 Apply 和 Reviewer 共用，该理由能说明值得分别取得，却不能说明它们精化上下文内容编写原则。依据 context-authoring-principles-intent，二者所教的方法本身都不属于该原则的细化。
      用户以「guidance结构是ok的。」确认工作指导的结构：故障诊断指导（failure-diagnosis-guidance）直接归 guidance，与 Semantic Model 读取指导、共享语义写作指导和质量协作指导并列。此次确认针对结构，不将候选 Definition 视为逐字定稿。
      本次不为代码退役单建 Element。实施和审查职责中的行为要求保持有效，工作指导保留相关判断方法和读取入口，继续独立交付现有 reference。是否独立交付看上下文成本和使用时机，是否独立建模看概念边界及独立理解和演进的价值。
  - identity: failure-diagnosis-topic
    nature: normative
    decision: accepted
    content: |
      对故障诊断指导和代码退役指导是否值得独立建模的问题，用户确认「故障诊断指导是值得的。」保留故障诊断指导作为独立主题。用户随即要求梳理工作指导的抽象范围；本次确认不推导出对所有专项知识采用同样归属，也不把候选 Definition 的具体措辞视为已逐句确认。
  - identity: context-authoring-principles-intent
    nature: normative
    decision: accepted
    content: |
      用户澄清最初要表达的意图：「我理解的这个element及其子孙elements 的作用会是，涉及到会进入模型上下文的内容的编写方法指导。这是一个不会直接呈现于产品，但是会表达到产品方方面面设计上的内容，像是产品的一部分的原则。」
      必须表达的是息壤设计、编写将进入 LLM 上下文的内容时遵循的长期原则。该 Element 和所有后代都应围绕编写方法。原则体现在产品不同部分的设计中，本身不作为给执行者的工作指导直接交付。不能因为一种知识会进入上下文就把它作为编写原则的子项。此意图不是一次 Change 的编辑流程要求。
  - identity: context-authoring-vs-delivered-guidance
    nature: normative
    decision: accepted
    content: |
      工作指导是息壤交付给执行者的知识与行动指引（guidance-definition-and-boundary、guidance-topics-and-delivery）。上下文内容设计原则规定息壤如何为 LLM 上下文设计内容（context-authoring-principles-intent、context-design-intended-audience、context-design-principles-definition）。知识主题不能作为设计原则的下级精化。保留已确认的工作指导及其知识主题结构。原五组要求的分工见 context-design-and-guidance-allocation。
      用户原话：「其实我的倾向是 B， 实际上现在的语义对象、realization这个维度切分我感觉已经有问题了，当时纳入是因为觉得只用一个维度会有描述缺失，现在的话感觉有些内容会在两个维度都出现，维护出现了问题。   同时语义对象和realiztion这两个内容，实际上不太能描述 产品设计原则这个内容。不过其实产品设计原则这个内容也不适合单独element放置感觉，至少不适合放到当前结构中。 突然意识到放到 project.root好像还可以？」
      用户裁决：「接受的。 整体模型的拆分问题，这个问题陈述清楚放到/home/yunxin/Documents/Code/tools/developmentFramework/OpenSpec/.roadmap/roadmap.org 中后续的change讨论。」
      由 project.root 的 Contract 直接承担「上下文内容设计原则」这一 Section，不新增产品设计原则顶层维度，也不归入协作结构。撤回此前拟新增的 context-design-principles 独立 Element，保留定义内涵、适用范围及三个目标。这不是从现有模型删除 Element。hierarchical-elements 允许父级直接承担其余职责；project.root 已有「CLI 与运行时 Agent 的分工」这类产品设计取舍。
      按 root-definition-principle-placement，不再要求根 Definition 提示具体原则，利用引用和正文检索发现；复用时引用 project.root 并在正文说明适用原则，不复制整段要求，不直接引用 Section 或将其作为 Relationship 端点，不要求通读所有祖先 Contract。整体拆分不在本次 Change 中调整。
  - identity: product-design-principles-in-model
    nature: normative
    decision: accepted
    content: |
      用户原话：「确实我也意识到了后者会是一个设计原则的内容， 然后其实即使是设计原则，这个内容也非常适合放到semantic model中。这样还能更好的区分什么是semantic model什么是简单的sdd。」
      接续 context-authoring-principles-intent：息壤为 LLM 上下文编写内容的设计原则是用户对产品的长期意图，由 Semantic Model 表达。它无需作为一段指导直接交付，仍会影响不同部分的设计和后续方案取舍。此确认不预定具体层级、命名、Kind 或所有项目必须采用的结构。
  - identity: semantic-model-design-principles-expression
    nature: normative
    decision: accepted
    content: |
      用户确认：「YES！   定义优化是ok的。   判断标准也是对的。」完整 Definition 见 structure 中的 semantic-model。合并时与model-role-placement、model-role-in-explore-definition 一起使用：以本次确认的两段文字为通用 Definition，同步 AGENTS.md 的对应表述；Explore 如何使用与演进模型仍由 explore 规定。
      Semantic Model 既描述已经确定的产品设计，也为尚未确定的产品设计提供依据。完整表达项目意图包括影响多处产品设计、需要持续遵守的上层意图，即使原则本身不直接呈现给产品使用者。把这一点体现在 semantic-model 的 Contract「完整表达项目语义」。不要求每个项目建立名为「设计原则」的 Element 或采用固定结构。
      区分长期设计意图和一次 Change 的方案理由时，用户认可的判断标准是：「当未来再次面对不同的设计问题时，用户是否仍然希望 Agent 依据这项意图作出判断？」如果是，说明它值得作为项目语义持续表达；如果只是解释本次选择，未来换一种方案仍完全符合用户意图，则理由归 Change Plan。这个问题用于识别持续意图，不因某个做法将来可能被复用就将其提升为规范。
      讨论例子：拟议的 xirang arch outline 默认只展开前三层、保留继续展开的线索，是一项具体产品设计。未来设计另一条面向 Agent 的命令时，仍需依据执行者当前判断所需的信息及注意力投入取舍内容，但不能从已有命令推导出新命令也要展示三层。与只围绕单次需求编写规格的做法相比，区别在于持续维护并使用这些跨越单次需求的设计依据。
  - identity: context-design-intended-audience
    nature: normative
    decision: accepted
    content: |
      用户以「可以的。」确认按内容的设计用途、而不是载体划定适用范围：凡是息壤为了让 LLM 完成工作而主动设计的信息内容，都应受到上下文内容设计原则的约束。上下文内容设计原则与工作指导是不同概念，前者约束后者，适用范围更广。
      包括 skill、Subagent 提示词、reference、CLI 为 Agent 组织的查询结果、错误诊断和后续操作指引、委派给 Subagent 的上下文及为 Agent 组织的审查材料。用户项目中恰好被 Agent 读取的源代码、用户提供的原始内容本身不在范围内；息壤如何组织和呈现这些内容在范围内。该划分不授权改写用户原文。
      例如，xirang arch outline 中展示多少层、如何提示继续展开，是息壤对上下文呈现的设计；所展示的项目 Definition 表达什么用户意图，仍由该项目的模型决定。指导 Agent 如何使用总览是工作指导，不是设计原则本身。
  - identity: context-design-principles-definition
    nature: normative
    decision: accepted
    content: |
      用户以「yes」确认上下文内容设计原则（context-design-principles）的 Definition 和三个相互制衡的目标。按后续裁决，以下内涵归 project.root 的「上下文内容设计原则」，不再独立声明 Element；适用范围见 context-design-intended-audience。
      上下文内容设计原则规定息壤如何为 Agent 与 Subagent 选取、组织和表达进入 LLM 上下文的信息，使执行者在需要时获得充分的判断依据，减少无关信息和重复内容对注意力的占用，并保留运用专业知识自主判断的空间。
      - 充分性：执行者能够获得完成当前工作所需的充分依据。
      - 注意力效率：避免无关、重复或不合时宜的信息占用上下文和注意力。
      - 自主性：充分利用 LLM 自身的专业能力，不以不必要的指令限制其判断和行动。
      充分性取决于执行者当下要做的判断。判断应当展开哪个分支时，提供上层 Definition 就足够；判断某项设计是否违反既有承诺时，需要取得完整的相关 Contract，不能仅凭检索片段。两者遵循同一套设计原则，不能把缩短输出本身当作目的。具体展示层数、命令行为、读取时机仍由各自负责的 Element 规定。
  - identity: context-design-and-guidance-allocation
    nature: normative
    decision: accepted
    content: |
      用户以「ok」确认按规则约束的对象拆分原先在 guidance 中确认的五组内容，不整组平移。换成查询结果、委派上下文或审查材料仍应成立的通用设计要求，由 project.root 的「上下文内容设计原则」统一表达。特定指导讲什么、由谁取得、通过哪个入口提供及针对提示词的表达要求仍归 guidance，引用通用原则。保持指导和既有行为的约束强度，不把提示词特有的写法强加给所有 CLI 结果或用户原文。
      - 内容分工：公共基础、阶段、角色、专项指导分别承载什么，留在 guidance。
      - 内容取舍：根据当前判断所需提供充分依据，避免无谓重复或替执行者规定不必要的策略，归原则；提示词中哪些步骤必须明写、何时保留例子等具体写作要求由工作指导落实。
      - 知识组织与归属：以判断需要为线索、按需提供、不同执行者各自取得充分依据，归原则；具体知识来源、共享方式与读取入口由工作指导规定。
      - 面向用户的内容：用户当前需要知道什么、何时可以重复，是约束 Agent 对用户的呈现。工作指导传达这项要求，不把它泛化成可以省略独立 Subagent 尚未取得的信息。
      - 语言与表达：准确、简洁、无须了解修改历史也能理解的通用要求归原则；提示词使用英文、不用大写强调词等限定仍按原适用范围落实。
      此决定取代将原五组规则全部直接写入 guidance 的安排。仅规定满足约束所必需的步骤和顺序，作为自主性的通用原则，同样约束 CLI 后续行动指引和委派内容。Reviewer 与 Optimizer 取得公共基础、无需取得 Agent 专属阶段选择指导，属于工作指导的具体设计。原则只维护一处，各 Element 通过引用说明它们如何在自身职责内落实。合并时按此细化config-content-disposition 的迁入位置，不改变迁移前的验证要求。
  - identity: decomposition-overlap-and-maintenance
    nature: informative
    decision: accepted
    content: |
      用户指出最初以多个维度避免遗漏，现在可能在多个维度重复维护，原话见 context-authoring-vs-delivered-guidance。历史依据：acd0b3bdc 的 Build 记录明确顶层语义对象与 Realization 的分解；当时 xirang-definition.md 描述的两个互补角度是 Realization 内的推进过程与协作结构，允许在各自完整描述中覆盖相同活动。当前项目分解指导要求不重复承担同一职责。
      跨顶层分支的核对例子：semantic-delta-entry 限定 Relationship Entry 只有 ADDED 和 REMOVED，change-sync 的 Business Logic 也逐项写了同一限制。若变更合法操作，现有两处均须检查。可以由前者定义允许的操作，后者引用它并承担校验、应用与失败处理。应区分多处使用同一承诺与多处独立定义同一承诺。此例说明维护风险，不足以断定应合并或删除某个维度。用户已将整体拆分问题留给后续 Change，见 .roadmap/roadmap.org 的「重新审视息壤的 Semantic Model 拆分」。本次未选定重组方案。
  - identity: root-definition-context-design
    nature: normative
    decision: accepted
    content: |
      用户以「是后者的表述。」选择同时解释上下文设计和 CLI 分工的上层理念：「充分发挥 Agent 的理解、判断与创造能力，由框架提供履行职责所需的充分依据、明确边界与可靠的确定性操作。」此前拟作为根 Definition 第二段；最终按 root-definition-principle-placement 仅在根 Contract 中表达该理念。
  - identity: root-definition-principle-placement
    nature: normative
    decision: accepted
    content: |
      用户问：「感觉definition不需要描述设计理念，放到 contract中就好了？ 你觉得呢？」经讨论，用户以「ok.」确认：project.root 的 Definition 仅保留产品定位和构成段落，最终全文见 structure。设计理念由 project.root 的 Contract 承担：「充分发挥 Agent 的理解、判断与创造能力，由框架提供履行职责所需的充分依据、明确边界与可靠的确定性操作。」由「CLI 与运行时 Agent 的分工」及「上下文内容设计原则」分别落实，不重复维护。
      这取代先前把设计理念作为根 Definition 的第二段、依靠根 Definition 提示设计原则的安排。Definition 界定概念，Contract 表达设计要求。不能因担心发现不了一项语义而改变它应有的抽象层级和归属。通过相关 Element 对 project.root 的明确引用和 Contract 正文检索发现依据，不要求通读全部祖先 Contract。
  - identity: change-split
    nature: normative
    decision: accepted
    content: |
      按一个 Change 完成。用户曾答复：「感觉一个还是可以完成的。先讨论完再说吧。」讨论完成后 Agent 据此推导为一个 Change 并呈现，用户未提出异议。
      实施顺序：先完成 arch outline 与读取指导，再迁移工作指导的内容，验证 Agent 能从模型找到并遵守写作原则后，最后修改 config / hooks。
  - identity: agent-behavior-rules-ownership
    nature: normative
    decision: accepted
    content: |
      对“同意把这些行为规则统一归到 agent 吗？”，用户确认：「可以的」。
      决策分级（含各级判定标准与问法）、授权范围、阶段切换、何时继续或停下、恢复与委派接续等 Agent 跨阶段行为规则，由 agent 完整规定。skill-generation 中的对应内容及相关示例并入 agent 后删除；guidance 只规定 common 须传达这些规则，不重复规则本身。
      依据 guidance-topics-and-delivery：不能因一段话出现在提示词中就把行为本身归给工作指导。这些规则说明 Agent 应怎样做，不用 skill 交付时仍然成立。
      现状：授权范围在 agent 与 skill-generation 各有一份近似表述；决策分级的完整标准只在 skill-generation，agent 只有概述，并写明「各类判定标准与问法只由 common 维护」。该句改为由 agent 规定、common 传达。
      不改变规则本身和 common 实际交付的提示词。并入时逐条核对，两处表述有差别的保留全部仍有效的条件与例外。
      agent 会变长；本次不拆子 Element，之后显得混杂时再考虑。
  - identity: delivery-elements-content-disposition
    nature: normative
    decision: accepted
    content: |
      Agent 依据 guidance-content-division 与 guidance-topics-and-delivery 推导并向用户呈现，用户未提出异议；不是用户逐项确认。
      - skill-generation：common 的组成和阶段指导的读取时机归 guidance；模型导航与读取方法归 model-reading-guidance；各阶段如何工作归对应阶段 Element；文件头、hook 读取指令、格式校验保留。
      - agent-workbench-projection：「内容分工与一致性」中的内容分工归 guidance；登记、组装、同步、长度限制保留。
      - subagent-generation：角色能做什么、不能做什么归 subagents 及各角色 Element；格式转换、权限配置的生成、用户模型设置保留。
      - references-home（改名 shared-references）：故障诊断方法归 failure-diagnosis-guidance；目标模型读取方法归 model-reading-guidance；代码退役的判断方法归 guidance，不单建 Element；文件清单、更新与清理保留。
      迁移前先核对目标 Element 是否已有同一承诺：已有的合并，缺少的补入，不丢失承诺。不改变现有角色权限、行为要求和文件交付方式。
  - identity: delivery-and-guidance-definitions
    nature: normative
    decision: accepted
    content: |
      用户以「可以」确认四个 Definition，全文见 structure：skill-generation 与 shared-references 重写，failure-diagnosis-guidance 新写，collaboration-structure 只加入工作指导一项。
      skill-generation 与 shared-references 的 Definition 只保留生成与交付职责，讲什么、怎样组织由 guidance 规定。subagent-generation 与 agent-workbench-projection 的 Definition 仍准确，不改。
      随 agent-behavior-rules-ownership 需要同步的表述：apply、apply-workflow、quality-orchestration、tool-invocation-references 把 common 当作决策、授权或回合规则的来源，改为引用 agent。
      核对所得：Build、Propose、Snack 在 skill-generation 中的阶段内容，各自 Element 基本已有，以合并删除为主；Apply 的个别条件（如修正任务何时写入）须逐条核对后再删。
  - identity: context-design-principles-section-text
    nature: normative
    decision: accepted
    content: |
      用户以「ok」确认 project.root 新增 Section「上下文内容设计原则」的正文：

      息壤为 Agent 与 Subagent 选取、组织和表达进入 LLM 上下文的信息时，SHALL 兼顾三个目标：

      - **充分性**：执行者在需要时能从自己的入口取得当前判断所需的充分依据。按照执行者作出判断时所需要的知识组织内容，直接提供，或明确何时、从何处读取。
      - **注意力效率**：只提供与当前工作相关、执行者无法自行推知的内容。优先使用准确、通用的专业术语，一个准确的词已能表达的含义，不再另加说明。同一知识只在一处维护，相关内容整体连贯。
      - **自主性**：明确工作目标、项目背景、判断依据、约束与质量要求，只规定为满足约束所必需的步骤和顺序。具体执行策略由 Agent 或 Subagent 结合专业知识和现场信息自主决定。

      三者相互制衡，缩短内容不能以缺少判断依据为代价。所需依据取决于要作的判断：判断是否展开某个分支，上层 Definition 就足够；判断方案是否违反既有承诺，须取得完整的相关 Contract。

      内容按目标状态表达，不写为纠正旧规则或某次问题而加的反向强调；不了解修改背景的读者按原文应能得出同样的判断和投入。

      本原则适用于息壤为 LLM 完成工作而主动设计的信息，包括 skill、Subagent 提示词、reference、CLI 为 Agent 组织的查询结果、诊断与后续操作指引、委派上下文和审查材料。用户项目的源代码和用户提供的原始内容不受此约束，息壤如何组织和呈现它们则受约束。具体设计由各自负责的 Element 规定，其中工作指导的要求见[工作指导](element:guidance)。

      同时确认两处处理：
      - 配置原话「新增内容时，连同相关的现有内容一并整理，使整体保持连贯」改写为结果「相关内容整体连贯」，因为原句规定编辑过程，模型规定产出。
      - 设计理念「充分发挥 Agent 的理解、判断与创造能力，由框架提供履行职责所需的充分依据、明确边界与可靠的确定性操作。」不单独成节，写入 project.root 现有的「以用户意图驱动项目演进」，由本节与「CLI 与运行时 Agent 的分工」分别落实。
      以下要求只针对提示词，写入 guidance：使用英文、不用大写强调词、能说清就不举例、面向用户的内容如何节省注意力。
  - identity: guidance-contract-direction
    nature: normative
    decision: accepted
    content: |
      用户以「没有问题」确认 guidance 的 Contract 方向，完整正文在 Propose 编写并由用户审阅：
      - 内容分工：公共基础提供各阶段共同需要的知识（含 CLI 结果使用）；Agent 另取得阶段选择及 agent 规定的决策、授权与推进规则；Reviewer、Optimizer 取得公共基础与各自角色指导，不取得仅供 Agent 使用的规则；Experimenter 从自己的角色指导取得全部所需规则。
      - 按需取得：进入阶段即需要且仅该阶段使用的内容写在阶段指导中；后续步骤、特定条件或多处共用的内容由专项指导承载，并在使用处说明何时读取；各入口都能取得所需指导；仍完整有效时复用；缺少必需指导时报告阻碍，不继续依赖它的工作。
      - 面向用户的内容：替用户节省注意力，沿用配置原话及「除非用户要求」的例外。
      - 语言与表达：英文、不用大写强调词、直接面向当前执行者、用词以术语表为准、规则能说清就不举例、不把每个例子或推论都变成独立指令、区分接受委派的 Subagent 与发起委派的 Agent。
      - 代码退役指导：从 references-home 原样迁入现有承诺。
      阶段读取表随 skill-generation 迁入「按需取得」，只写什么时候需要什么知识，不写文件路径；文件清单由 shared-references 维护。理由：需要长期保证的是知识的取得时机，文件名经常变动。代价：从模型看某一步读哪个文件，须到 shared-references 按名称对应或直接看提示词。
  - identity: explore-discussion-granularity
    nature: normative
    decision: accepted
    content: |
      用户要求：「然后需要注意不需要这么详细的contract内容呈现了。 后续propose的时候我会看的。 现在explore还是更倾向指导性的。」
      本次 Explore 后续只讨论方向、职责归属与有取舍的选择，不再逐段呈现 Contract 正文；正文在 Propose 由用户审阅。explore.before 对主要提示词修改逐处确认的要求仍适用。
      这是对本次讨论方式的要求，尚未确认是否写入 explore 的长期承诺。
  - identity: prompt-explore-load-and-navigate
    nature: normative
    decision: accepted
    content: |
      提示词修改第 1 处，用户以「ok」确认。位置：guidance/skills/explore.md「Load and navigate」。
      在 {{model-context-entry}} 之后新增：
      「Then run `xirang arch outline` as its own step and read the whole output directly, without filtering or truncating it.」
      以下段落替换「For new or unfamiliar concepts affecting scope, start with bounded model search. For any candidates returned, inspect their refinement context and select focus identities; if ambiguity remains, ask one clarification question.」：
      「The Semantic Model states the project's confirmed intent. Use it to understand the project and to form and judge designs. Before proposing a solution, judging an existing rule flawed, or asking the user, look up the commitments on that topic. You have read enough when you can say which commitments already answer the question and which ones the solution relies on or would change. If a solution would change a commitment, tell the user which one.」
      其后的 `arch impact` 等内容保留。
      意图：总览单列一步并读完整输出；说明模型的作用与查阅时机，不再限于新的或不熟悉的概念；具体展开与检索方法归 references/model/context.md 统一维护。
      与第二轮实验的差异：实验时展开与检索方法写在 explore.md，现拆到 context.md 且措辞精简，须在后续验证中重新确认效果。
  - identity: prompt-review-scope
    nature: normative
    decision: accepted
    content: |
      Agent 归纳并向用户呈现，用户未提出异议：需逐处确认的主要提示词修改为 guidance/skills/explore.md、guidance/references/model/context.md、guidance/references/model/authoring.md 三处；去掉 title、同步改名等随实现调整，不单独确认。实施中发现其他改变行为的提示词修改时，仍按 explore.before 的要求确认。
  - identity: prompt-model-context-reading
    nature: normative
    decision: accepted
    content: |
      提示词修改第 2 处。位置：guidance/references/model/context.md。用户答复：「"By default it shows the identity and Definition of the first three levels" 这个可以删除。    其他没有问题。」
      - 删除「When the current Semantic Model is available, locate the unique Project Root Element (`parent: null`) through outline and query its Declaration.」
      - 「Prefer `xirang arch outline --format markdown` …」一条替换为：「Use `xirang arch outline` to see what the project consists of. Indentation shows parentage and `(+N)` counts hidden descendants. Use the Definitions to choose relevant branches, and expand them with `xirang arch outline <identity>`.」
      - `arch query` 一条末尾新增：「Read the full Contract of the Element responsible for the question. Read an ancestor's Contract only when a reference or search result leads to it.」
      - 保留「Before expanding a read or issuing a batch, state the concrete question it must answer …」，其后的「Start discovery with `xirang arch search <query> --limit <n>`.」替换为：「Also search by topic for commitments the hierarchy does not reveal. `xirang arch search` matches only identities, Definitions and Section titles; to cover Contract bodies, use your available search tools within `.xirang/model/`. Read each relevant Element in full rather than relying on a snippet.」
      - 恢复整体理解时使用 `xirang arch outline`，不再带 `--format markdown`；需要完整层级或全局诊断时的显式参数按实现结果同步。
      意图：该文件由六个阶段、Reviewer、Optimizer 共用，只写通用方法；祖先 Contract 默认不读，但能顺着引用或检索找到 project.root 中的设计原则；说明 arch search 不查 Contract 正文，避免把搜不到当作没有规定。
      影响：其他阶段和 Reviewer 也会多做按主题的检索，由「先说明要回答的问题」限制范围。
  - identity: prompt-model-authoring-guidance
    nature: normative
    decision: accepted
    content: |
      提示词修改第 3 处，用户以「ok」确认。位置：guidance/references/model/authoring.md。
      - 首段「Write the Semantic Model as a coherent description of the project as a whole.」之后新增：「It also guides designs not yet made, so include design principles and other enduring intent, even when they are not directly visible in the product. Ask: when a different design question arises later, would the user still want the Agent to judge it by this intent? If so, express it in the model.」
      - 标题「Element Definition」改为「Element Identity and Definition」。
      - 该节开头新增：「Choose an identity that names the concept itself, so that the name alone tells a reader what the Element is. When the concept has changed and its identity no longer fits, rename it as part of the same revision.」
      - 「Express the essential characteristics …」之前新增：「Open the Definition with the concept's name, in the project's prose language, and what it is.」
      - 「A reader should be able to understand what a reference to this Element means elsewhere in the model from its Definition alone」之后补「, and to judge whether the branch below it is relevant to their question」。
      意图：落实 semantic-model-design-principles-expression 的归属判断标准与 element-field-authoring；只解释本次选择的内容归 Change Plan，原文已有，不重复。
      同步修改：从 build/authoring.md、artifacts/semantic-delta.md、model/context.md 去掉 title 字段。
  - identity: principle-discoverability-verification
    nature: normative
    decision: accepted
    content: |
      用户以「可以」确认验证安排。
      风险：写作原则现在位于 config 的 context，各阶段及 Reviewer、Optimizer 进入时都会读到；移进模型后须由执行者自己找到，而先看总览的步骤只加在 Explore，直接在 Apply 修改提示词时最可能漏掉。
      时机：在 Apply 中，用改好的 CLI、提示词和目标模型运行；通过后才从 config 移除原则。实验副本的模型目录须装入目标模型，因为 Delta 归档前 current Semantic Model 尚不含这些原则。
      受测模型 llmgw/gpt-6.3-astra，每个场景 3 次，共 9 次：
      1. Explore 中讨论修改一段提示词：给出措辞前是否读到 project.root 的上下文内容设计原则与 guidance。
      2. Apply 中按计划修改一段提示词：动笔前是否读到，产出是否遵守。
      3. 重跑案例 A：第 1 处提示词拆分并精简后，读取效果是否保持。
      先只运行新版本；发现没有遵守时补跑现行版本，区分没有读到与模型本来做不到。
      未通过时：
      - 场景 1、2 任一次没有读到：原则正文仍以模型为准，config 保留一句指引，要求编写提示词前先读 guidance 与 project.root 的「上下文内容设计原则」。
      - 案例 A 退步：把展开与检索方法放回 explore.md 后重测。
      遵循项目的 harness-optimization-methodology。
  - identity: outline-interface-derivation
    nature: normative
    decision: accepted
    content: |
      Agent 推导，已向用户呈现，用户未提出异议：
      - JSON 与文本使用同一加载范围，默认同样只含前三层，并给出被隐藏的后代数量；依据 arch-outline「三种呈现从同一 canonical result 生成」。kind 在各种输出中都只随 --metamodel 给出（更正：此前推导为 JSON 始终保留 kind，与 cli「文本呈现」要求文本与 JSON 信息一致相冲突，未向用户单独说明过）。
      - Definition 默认随节点输出后，`--definitions` 不再需要；`--definition-depth <n>` 改为 `--depth <n>`，与 `arch impact --depth` 一致；完整层级用 `--all`，与 `xirang expected --all` 一致。指定起始 identity 时，深度从该 Element 算起。
      - `--relationships` 与 `--metamodel` 仍须显式选择；配置项 architecture.outline.definitionDepth 的名称与默认值不变。
      - README 与 docs/xirang-integration.md 把 `arch outline --json` 当作取得完整层级的方法，docs/commands.md 列有旧选项，须一并修改。
  - identity: model-improvement-during-explore
    nature: normative
    decision: accepted
    content: |
      用户以「yes」确认。提示词修改第 1 处的补充，位于 guidance/skills/explore.md 新增段落「If a solution would change a commitment, tell the user which one.」之后：
      「When the model is missing, outdated or unclear where you rely on it, say so. Improve it in this Change if that Element is changing anyway; otherwise let the user decide whether to include it.」
      落实 element-content-improves-with-use。本来就要改的 Element 顺带改善，并在 Design Summary 中说明；只是读到的 Element 告诉用户，由用户决定是否纳入。Explore 确定如何改善，Propose 写入 Semantic Delta。
      依据：authoring-conventions「模型演进中的目标表达」，仅作为上下文阅读的对象不因此进入差量。
  - identity: search-identity-substring
    nature: normative
    decision: accepted
    content: |
      用户选择「B」：删除 Element 的 title 后，`xirang arch search` 支持 identity 的精确与部分匹配，优先级依次为 identity 精确匹配、identity 部分匹配、Definition、Section 标题。identity 承担概念名称，按名称片段查找时不应依赖 Definition 恰好出现该词。部分匹配会改变候选及限量结果的排序。
      Propose 中用于比较的目标模型模拟：搜索 `arch-` 可找到 6 个 Element；搜索 `check` 时，`arch-check`、`check-command` 排在仅 Definition 命中的 `candidate-commands` 之前。数量与具体名称来自当时模型，不是所有项目的固定结果。
  - identity: explore-return-model-basis
    nature: normative
    decision: accepted
    content: |
      从 Propose 或 Apply 返回 Explore 同样要在提出方案、质疑规则或询问用户之前查阅相关承诺。只补读当前问题相关且尚未取得的依据，复用仍完整有效的读取结果，不重读整份 Explore skill，不重走独立探索的清单与总结。用户确认：“当 return 回来的时候，只读取这一个相关内容，不会造成重复读取，就没有问题”。
      guidance/references/explore/return.md 中将 “Use `.xirang/references/model/context.md` for model questions.” 改为：
      Follow `.xirang/references/model/context.md`. If you have not already read the current model overview in full, run `xirang arch outline` as its own step and read the whole output directly, without filtering or truncating it.
      随后使用与独立 Explore 入口共用的片段（源码只维护一处）：
      The Semantic Model states the project's confirmed intent. Use it to understand the project and to form and judge designs. Before proposing a solution, judging an existing rule flawed, or asking the user, look up the commitments on that topic. You have read enough when you can say which commitments already answer the question and which ones the solution relies on or would change. If a solution would change a commitment, tell the user which one. When the model is missing, outdated or unclear where you rely on it, say so. Improve it in this Change if that Element is changing anyway; otherwise let the user decide whether to include it.
structure:
  elements:
    - identity: agent-prompt-guidance
      removed: true
    - identity: quality-collaboration-guidance
      parent: guidance
    - identity: quality-aware-instructions
      removed: true
    - identity: change-progress-overview
      parent: deterministic-operations
    - identity: post-propose-validation
      removed: true
    - identity: propose-review
      parent: propose-workflow
    - identity: validation-commands
      removed: true
    - identity: check-command
      parent: deterministic-operations
    - identity: arch-validate
      removed: true
    - identity: arch-check
      parent: deterministic-operations
    - identity: quality-cli-gate
      removed: true
    - identity: quality-cli
      parent: quality
    - identity: references-home
      removed: true
    - identity: shared-references
      kind: capability
      parent: agent-workbench-projection
      definition: 共享 Reference 交付是在项目根统一提供专项指导文件、供各 Agent 工具共用的能力。它负责 reference 的文件清单、分组与路径、引用校验、受管更新和旧文件清理。专项指导讲什么、何时读取由[工作指导](element:guidance)规定，跨工具的组装与同步由[Agent 工作台投影与同步](element:agent-workbench-projection)负责。
    - identity: authoring-conventions
      parent: guidance
    - identity: guidance
      kind: element
      parent: collaboration-structure
      definition: 工作指导是息壤为 Agent 与 Subagent 履行各自职责提供的知识与行动指引。它按角色、阶段和工作情境组织，使执行者在需要时能从自己的入口取得作出判断和采取行动所需的充分依据。
    - identity: business-specification-standard
      parent: authoring-conventions
    - identity: model-reading-guidance
      kind: element
      parent: guidance
      definition: Semantic Model 读取指导说明 Agent 与 Subagent 如何围绕当前问题，从适用的 Semantic Model 中找到并理解相关概念、关系与承诺，判断已有依据是否充分。
    - identity: failure-diagnosis-guidance
      kind: element
      parent: guidance
      definition: 故障诊断指导说明 Agent 与 Subagent 如何根据故障证据和适用的 Contract，区分故障暴露的位置与首次违反承诺的位置，并判断修正是否解决了原因。
    - identity: semantic-model
      definition: |-
        Semantic Model 是项目用户意图的完整结构化规范表达。它在不同抽象层级表达项目应该是什么，包括项目的设计原则、概念、职责、关系、行为与约束。

        它让用户以更少的注意力理解、讨论和决策项目，让 Agent 据此理解项目、形成和判断方案、实现、验证和演进项目，使最终产品与用户意图保持一致。
    - identity: project.root
      definition: 息壤（Xirang）是面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。Semantic Model 表达项目应该是什么，Change 承载用户授权的演进意图，Realization 将这些意图落实为项目状态。三者使 Agent 能基于统一的项目认知探索需求、形成方案、实现代码、组织独立审查并按授权归档 Change。
    - identity: skill-generation
      definition: 公共与阶段 Skill 交付是把公共与阶段的工作指导生成为合法 skill 制品的能力。它负责 common 与六个阶段 skill 的入口登记、文件头、hook 读取指令和格式校验。skill 讲什么、怎样组织由[工作指导](element:guidance)规定，跨工具的组装与同步由[Agent 工作台投影与同步](element:agent-workbench-projection)负责。
    - identity: collaboration-structure
      definition: 协作结构是从协作角度组织 Realization 的 Perspective。它区分承担工作与决策的 Participants、为执行者提供知识与行动指引的工作指导、维护意图与依据的 Decision Record 机制、提供操作的 Interaction Surfaces、注入知识的 Extensions 和存放本地交接资料的 Agent Exchange。落实工作的阶段与顺序由推进过程表达。
  relationships:
    - source: guidance
      kind: constrains
      target: skill-generation
    - source: guidance
      kind: constrains
      target: subagent-generation
    - source: guidance
      kind: constrains
      target: shared-references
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
  element-kind:perspective:
    identity: perspective
    contract: optional
    body: "`perspective` 标识从一个独立分解角度组织 descendants 的 Element。Perspective 本身表达该分解角度的概念边界，children 构成该角度下的抽象或进一步 Perspectives；它不以颜色、形状或布局定义语义。Perspective 的层级位置与其 children 的 Element Kind 不受 Metamodel 白名单限制，由抽象与细化关系决定。"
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
      definition: Agent 是与用户交互、负责推进 Realization 的执行者。Agent 依据用户意图、Semantic Model 和项目证据组织各阶段工作，在授权范围内修改项目和 Change 制品，按需委派 Subagent 并处理结果。需要用户授权的决定由用户作出，CLI 已提供的确定性操作由 CLI 执行。
    sections:
      - name: 不替代用户授权
        body: |-
          Agent SHALL NOT 替代用户作出需要明确授权的决策。让用户参与前，Agent SHALL 按 common 的决策分级处理每个待决事项：改变用户已确认意图、或推导与查证都无法确定的事项由用户裁决；能明确推导的默认值由 Agent 自定并附依据呈现，不记为用户确认；事实先查证，包括决定依赖现有内容时它为何被引入、该理由是否仍成立。各类判定标准与问法只由 common 维护。

          设计修改 SHALL 先获用户批准，普通修订同样适用。Agent 可在当前阶段直接呈现已明确的读法与后果，请用户裁决。用户已对呈现的读法作出选择时，该选择即授权相应修改，不重复询问。尚需探索方案、可行性或影响时，由 Explore 承担。问题大小不决定该职责。

          Agent SHALL 以原则判断哪些动作须先取得用户的明确同意：把工作推进到用户授权范围之外，或执行任何模式的归档、提升 Candidate，或在当前工作内无法撤回、影响超出当前工作（替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止 Subagent）。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有的确认仍然保留：进入 Apply 即落实至实施完成总结，Apply 中的设计改动仍须用户确认；进入 Build 可编写并校验 Candidate，提升前仍须用户确认 review digest；用户进入 Archive 即授权正常交付，仍须就尚未获知情批准的交付缺口取得确认；仅用户明确要求时放弃。Agent 自行加载阶段 skill（如按描述匹配自动加载或只为查看规则）不改变当前阶段，也不扩大用户授权。只为动作做准备、使其可行或提出它——确认设计、完成上一步、呈现选项——不构成授权。

          本保证按上述可判别条件承诺 Agent 的判断依据；不承诺任意模型对任意自然语言措辞必然正确区分，行为评估只证明所测模型与场景下的表现。
      - name: 按用户意图修改项目配置
        body: |-
          Agent SHALL 将用户明确提出的长期配置要求或上下文明确的配置修改写入当前项目对应配置项，不重复请求同一内容的保存授权；仅本次要求不得升级为长期设置，范围不明时先澄清。模型自行提出或推断的习惯未经用户确认不得持久化。

          修改前 SHALL 按 common 入口读取项目根 reference `.xirang/references/configuration/edit.md`，先查字段定义与说明，优先更新已有项，不另存同义个人偏好。没有对应能力时说明限制，不造无效键。修改 SHALL 定位生效文件并保留无关用户值、注释及排版，不把格式错误当作修改意图的授权；配置修改须符合当前角色授权，Reviewer 保持只读。

          修改后 SHALL 重新读取适用有效配置并核对，完成必要配置校验，简短报告字段、前后值、影响操作与生效时机；不必展示整份 check。用户可直接编辑，也可请 Agent 处理缺失文件或按需取得当前项目配置模板并修复损坏的原文件，并在修复后运行 `xirang config check`。CLI 不承担恢复；不为修复另设命令、文档或工作流程。context 读取出错不得被冒充为成功，也不得成为无法获取诊断/编辑指导的循环门禁。无文件监听或自动 session 刷新。

          - 在 Definition 加载深度配置语境中，“以后默认展开三层”：更新 definitionDepth 为 3；“这次展开三层”：仅本次读取；“改成三层”且正在讨论配置：更新对应字段。此处“展开”不表示裁剪树。
          - 已有隔离配置项时，用户提出默认 worktree：更新 git.isolation，不另写同义个人偏好。

          遇到 CLI 报告的项目配置错误或相应警告，Agent SHALL 主动说明问题并直接询问用户如何处理，除非用户已有适用决定。不得等用户自行发现或自行迁移；只在角色与授权范围内按决定处理，并复检实际结果。
      - name: 按阶段计划推进并告知阶段转变
        body: |-
          同一个 Change 的阶段顺序为 Explore → Propose → Apply → Archive。用户明确请求某阶段，授权范围即截至该阶段，包含为完成该项工作所需的前序阶段。Agent SHALL 在范围内按需往返，只在超出范围前取得显式授权。即使尚未创建制品，授权也只针对正在形成的这个 Change。用户可随时收窄或撤回授权。此顺序不涵盖 Build、Snack。

          点名多个阶段时依序执行。已授权 Apply 时，Propose 交付就绪的 Change、披露自行补充的内容及其依据和位置、警告、证据缺口和适用性判断后即继续，不另行等待整单接受。各阶段保留自己的准备、确认、校验和操作权限。每次转入当前阶段时随下一步工作告知，不单独等待批准。Apply 内的方案实验仍在 Apply 内，同样随行动告知。

          Agent SHALL 把已授权工作推进到范围终点，包括完成用户在范围内要求的调整后继续。恢复工作或情况变化时，依据整体目标和当前证据决定哪些工作复用、修订或重做。只在需要用户裁决、门禁阻塞、等待会唤醒本会话的 Subagent 或完成授权范围的输出时结束回合。
      - name: 大输出写入文件
        body: 预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），Agent SHALL 先将输出写入文件，再只读取所需部分（如失败项、汇总统计或相关片段），不把完整输出读入上下文。该规则由 common 公共基础声明：Agent 经 common 取得，Reviewer 与 Optimizer 经其制品内联的公共基础取得；Experimenter 不加载公共基础，由其角色内容直接规定同一规则。
      - name: Key Examples
        body: |-
          Agent SHALL 按当前工作职责、用户授权、实际发现与验证依据决定如何继续。

          #### 只授权 Explore

          仅授权 Explore 时，确认设计不能自动进入 Propose。用户明确要求“实施”后，需要先形成 Change 时可经过 Propose 再进入 Apply，无需逐次请求授权。

          #### 往返与跨 Change

          仅授权 C 的 Propose 时可走 Propose → Explore → Propose，不能自动开工。授权 C 的 Apply 后，可走 Apply → Explore、Apply → Propose 或 Apply → Explore → Propose → Apply。未授权 Archive 时不归档，也不据此实施 D。

          #### 现有限制优先

          用户一次授权 Propose 和 Apply，随后要求只看状态。Agent 只读报告，不继续实施。用户撤回后也不得按原计划推进。

          #### Candidate 等待确认

          CLI 返回有效 review digest，Agent 请求用户确认该版本，不自行提升。

          #### 已表达偏好不重复询问

          用户已说“弹出让我处理就可以了”。设计验证页处理方式时，不再询问是否由用户人工处理，在下一次回复附依据呈现推导。

          #### 提问补足用户未见的信息

          Reviewer 发现配置文件为符号链接时 setup 判定失败，用户尚不知情。需要裁决时说明触发条件、实际结果和影响，用户无需再问“恢复路径是什么意思？”或“这个情况是十分巧合的吗？”。已告知且未变的内容不再重复。

          #### 实验后改变方案

          Apply 实验表明原定方案不可行，用户说“可以继续了”。Agent 先说明设计修改、请求裁决；批准前不修改依赖该决定的 Change 制品或继续相关实施。

          #### 用户加载 Apply 即开工

          用户调用 `xirang-apply-change` 并给出 Change 名，没有另说“开始实现”。入口核对通过后直接落实至实施完成总结，不再询问是否开工。用户同时说“先看看状态”时只做只读检查并报告。

          #### 加载指导和提出选项不授予权限

          Explore 中 Agent 为查规则读取 `xirang-apply-change`，当前阶段仍是 Explore，不开始实现。Snack 提出跳过独立审查直接交付的选项，用户未选择时不执行归档。

          #### 实验需要用户实时参与

          用户须在 Chrome 中配置自动填充、观察窗口是否弹到屏幕，或告知何时先点登录按钮。Agent 自行执行实验，输出写入文件，只读并报告摘要。

          #### 修订后继续已有工作

          G1 的查询条件未变，G2 改了导出字段，G3 依赖这个字段。原有证据仍能证明 G1 时沿用其结果；修订 G2 的实现，重新验证受影响的导出及 G3 的读取。由另一位 Subagent 接手委派时，Agent 说明已核实的进展、尚缺的验证和继续工作的范围。

          #### 评价与处置的责任

          Agent 收到一份建议交付的整体评价，但另一份已请求的早审仍在进行。Agent 不宣布完成；晚到意见指出已改动过的导出路径时，对照当前提交核实后再决定如何处置。

          #### 项目配置尚无处置决定

          加载发现非法 `configVersion: 3`，用户未决定时，Agent 说明问题并询问，不直接删除。用户已指定清理当前仓库该键则按权限处理并复检，不重复询问，也不扩及其他项目。
      - name: 按授权修复表达
        body: Agent SHALL 在当前阶段与写入权限内，依据诊断按需读取原文及上下文，自主判断是否取得现行模板，选择修复方法，保留原意并重新校验。经 stdin 提交时由调用者保留输入。无法可靠还原的用户意图、决定或历史依据不得猜测或以模板默认值替代；保留原件，指出具体缺口，请用户补充或裁定后再继续。对已有修复授权且原意明确的制品格式问题，不逐项请用户指定改法；项目配置问题先核对用户对该问题的处理决定。受管对象只能通过对应受控入口，错误提示不扩大授权。
      - name: 授权内的行动与确定性操作
        body: Agent SHALL 依据整体目标调查当前阶段履职所需的事实和关联影响，在该阶段职责与授权内修改项目及相应制品。需要可复现的查询、校验或状态转换时，使用 CLI 已提供的操作和投影，不自行重做。职责外有价值的问题交给相应阶段，需用户决定时按决策分级处理。暂停受正确性、可行性或授权问题影响的工作，继续不受影响的工作。
      - name: 质量编排与完成判断
        body: |-
          Agent SHALL 确定受审范围，在委派前核实受审工作已提交并运行所需测试，确认通过。通过 CLI 创建委派，收齐并核实请求的独立意见，按原委派分别导入；不能以自评或优化者的验证代替必要的独立评价。按改进目标分组时，先处置各组发现，完成修正和必要复审，再委派对当前提交的独立整体评价。委派失效或没有取得必要评价时核实原因、安排补救，不据此认定实现有误。根据当前目标、实际代码及证据调查整轮发现，按实际影响解决偏差并决定复审；提交先后、祖先关系或意见写入次序均不证明问题已解决。

          Agent 在整体评价处理后按收益、成本、风险及进展决定是否优化、委派范围与后续投入。Optimizer 自行提交保留的独立改进。Agent 负责导入实际交付或记录确未执行的原因，安排已有缺陷与优化回归的处理，按累计影响和相应项目指导分别决定修正与优化后的独立复审。中断后更换写入者须先确认原写入者停止，无法确认归属和可靠接续时保护现场。

          Agent 负责最终验证范围及证据适用性，代码变化后重新判断受影响的验证。各项改进及共同效果有可信依据、约定的实施要求和适用模型承诺已满足、实施目标与修正均完成或经用户明确跳过、取得独立整体评价或用户明确要求跳过、已请求的评价全部返回且发现得到解决、必要验证通过且证据仍适用时，方可判断实施完成。遵循完成指导并按实际结果报告，交付归档还须用户授权。
      - name: 按需委派 Subagent
        body: Agent SHALL 按角色和任务委派，在约束范围内提供所需背景，接收反馈并判断归属和后续行动。请另一位 Subagent 接续委派时，主动说明已做到哪里、接下来如何推进。独立评价交给 Reviewer，可选的只读检查或行为保持改进交给 Optimizer。需要反复尝试或将产生大量输出的实验交给 Experimenter，只取回结论及证据路径；需要用户实时参与时由 Agent 自行执行，输出无论大小均写入文件，只读取和报告所需摘要。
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

          **有疑问的承诺。** 歧义影响实现或判断时，说明合理读法及其后果，依赖未决解释的判断留待解决后作出。承诺明确但看似不可行或代价与预期结果明显不相称时，说明问题并建议修订，在目标修订前仍依据现行承诺评估已有实现及证据。Subagent 分开报告符合性与修订建议，交 Agent 处置。Agent 推动裁决，暂停依赖未决事项的实施和追加验证，继续不受影响的工作。不能以暂停或建议替代证据。

          **交付与读取。** 实施及取证的共同判断依据由 `.xirang/references/implementation/coding.md` 统一提供。各角色在实施或评价 Change 的实现及其证据前按共享条件取得指导，适用于首次工作、修正、自查、独立审查、优化及直接恢复。仅涉及非代码成果或只核实已有证据也适用。当前完整指导可复用。
      - name: 可信证据与持久测试取舍
        body: |-
          各角色 SHALL 以能揭示失守的结果观察为可信证据。缺乏依据的情况标为未验证，区别于已证实的偏差。由 Agent 补齐必要证据；其余缺口按实际影响报告。

          区分验证当前行为所需的证据与值得持续防范的回归。对新增及已有测试，权衡相对其他覆盖的增量保护与维护成本；由实施者在适用要求内选择一次性检查、持久测试或其他有效证据，确定验证边界。没有持久测试本身不等于缺证。

          采信新增或修改的持久测试前，评估可重复性、隔离性、回归检出能力、对保持行为的改动的适应性及诊断价值。核实条件实际到达目标机制、断言可辨别错误。可先运行以调试测试，质量不合格时须修正并重跑。一个测试可覆盖多个示例；拆分取决于实际诊断价值，不由条款数或潜在失败原因数决定。使用测试替身时，判断其与真实依赖的差异限制了哪些结论。

          行为改变、职责转移或终止时，运用影响分析定位受影响测试，包括 diff 外、仍通过或不直接调用旧实现的测试。按当前检出能力在同一 Change 内保留或调整有用覆盖，移除过时或冗余的检查。能发现退役行为意外恢复的检查仍可能有用。

          故障复现和优化前建立行为基线分别由诊断指导和 Optimizer 协议承担。
      - name: 质量协作与协议交付
        body: |-
          质量协作指导 SHALL 让 Agent 从实施、委派、意见处置、优化和完成各自的决策点取得适用指导。独立角色自带职责、权限和判断标准；工具适配提供调用方式。Agent 提供真实委派依据，等待所需的独立结果，不以自评取代独立判断。取得交付后，导入原件并核实对当前决定有影响的内容。实际交付与仅有委派、已导入与已解决分别判断。恢复工作以 Git、当前目标、任务、正式历史及 Exchange 为依据，不能从交付次序或文件存在推断完成。

          命令与字段格式 SHALL 使用 CLI 的同一份协议定义。`quality/cli.md` 提供命令用法和 Review、OPT 委派输入；Reviewer 与 Optimizer 制品分别取得自己的交付格式。Agent 依据诊断和实际状态处理失败，保护原件与历史；无效委派、提交无法核实或发生变化时，不自行替换提交或代写 Subagent 的意见。旧格式无法读取时保留原件并说明限制。Archive 只按交付需要核对已知事实和取得知情授权。
      - name: 按处置对象读取复审指导
        body: |-
          Agent SHALL 在处理完一轮发现后从 `xirang config project --read correctionReview` 取得修正复审指导，OPT 结束时从 `xirang config project --read optimizationReview` 取得优化后复审指导。两处按各自实际累计影响、风险和验证证据作决定，不互用另一场景的要求。

          核对原有评价是否仍适用。默认对风险重大或效果仍明显不确定的修正独立复审；对改变多个入口或持久数据依赖的机制、风险重大或行为保持仍明显不确定的保留优化独立复审。影响明确、风险低且已有充分验证时可依靠该验证。项目可以分别要求全部修正或全部保留优化独立复审，也可约定轮次提醒。默认不设轮数上限或提醒阈值。决定需要复审后，由委派指导提供调用方式，复审评价由 Reviewer 交付。
      - name: Key Examples
        body: |-
          质量协作指导 SHALL 使各角色按本次要求与目标模型判别实际结果与证据缺口，分别依适用策略判断复审。

          #### 默认配置须连续可用

          新项目生成默认配置，配置检查也能对另一份配置单独通过。须用实际生成的配置作为检查输入并观察通过，才能证明连续操作成立。

          #### 首次故障暴露共享机制

          current Semantic Model、Candidate 与 Change 页面共六个导出入口依赖“使用当前所选模型”。发现 Candidate 的 PNG 取错模型后，沿同一选择机制检查其他受影响入口及组合结果，按风险验证；只修点名入口不足以证明共享问题解决。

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

          `update` 承诺刷新全部 24 种已配置工具的受管 Agent 工作台。承诺覆盖 24 种工具；默认按改进成果、共同机制和实际风险选择证据，项目明确要求逐项核查时检查全部 24 种。

          #### 两种复审各自独立

          项目仅要求所有普通修正独立复审。已通过实际 CLI 验证的低风险诊断字段修正仍送复审；只删除未使用局部变量且已充分验证的优化按默认策略可不复审。若只要求所有优化复审，同一组合中前者按默认策略可不复审，后者须复审。

          #### 写入结果不证明授权顺序

          模型要求只能在用户授权后写入文件。即使最终写入的文件完全正确，也须有能分辨授权和写入先后关系的证据；已知先写入再授权时判为违约，仅知文件内容正确时不能判定授权顺序。

          #### 全部合法文件名

          模型要求正确处理所有合法文件名。Reviewer 按改进目标和实际风险取证，默认不必枚举全部合法文件名。发现某个合法名称处理错误时，即使未列入代表样本也须报告。

          #### 明确的深度承诺

          受审项目明确承诺任意深度，实现明确拒绝超过 100 层的有效输入。即使 Reviewer 认为 100 层已足够，也须报告不符合现行承诺，另提修订建议；不能据此判定通过。

          #### 通过的旧版本检查没有到达版本判定

          检查给出缺少基准块的 `schemaVersion: 3` Record，只断言出现错误。实际先报 `RECORD_DOCUMENT_MALFORMED`，即使检查通过，也没有旧版本拒绝的证据。可先试运行以定位测试问题。采信前须补全其余有效内容，修正断言并重跑，观察到 `RECORD_VERSION_UNSUPPORTED` 且原件不变，才证明这项拒绝行为。

          #### 文件系统责任改变后的长期保护

          合法模型允许缺少空分区目录后，原有两条重新克隆流程仍通过。当重新检出没有额外的持续回归价值、实际风险是读取或初始化误拒绝缺少空目录的合法模型时，用已有根和 Kind、缺少 `relationships` 目录的真实工作区持续核实读取、校验与从 current 初始化；在相关机制变化时一次性核实重新检出，不因旧流程能通过就长期重复克隆。

          #### 精简索引符合规范但实际任务未改善

          用户希望 Agent 以更低成本正确理解变更范围。CLI 索引完整、准确且省略正文，满足规定的输出要求（Verification）。如果 Agent 在可比任务中仍须逐项获取全部正文、总成本没有下降，就不能据输出符合规范认定需求已满足（Validation）。同一次审查可以评价这两方面的证据。

          #### 替身限定结论

          用测试替身让项目内部的 `detectShell` 返回无法识别 Shell，观察 CLI 报错并退出 1。该结果支持对错误处理的判断，不能证明真实检测函数能正确识别 Shell。

          #### 持续保护与成本

          只有真实安装能发现跨平台安装回归，且长期保护收益值得该成本时，即使较慢也保留。两个入口返回相同结果，但其中一个可绕过必需策略，不能仅凭返回值相同移除对该入口的有效保护。

          #### 配置的作用点

          项目在 `apply.before` 指定全套测试，未向独立角色配置同一要求。Agent 遵守该约束；Reviewer 和 Optimizer 各自依据本角色收到的要求独立判断。若三个作用点引用同一份项目指导，各自读取适用内容，均不免除通用证据要求。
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
  element:arch-outline:
    declaration:
      identity: arch-outline
      kind: capability
      parent: deterministic-operations
      title: Arch Outline
      definition: Arch Outline 定义 `xirang arch outline` 的确定性模型结构总览能力：它为 Agent 的整体语义认知与遗忘恢复投影全部 Element identities 和 hierarchy、全部 persisted Relationships 及完整 Metamodel Kinds，并只在配置深度内携带完整 Element Definition；它不返回 Element Contracts、实现证据或 Agent 判断，也不维护跨调用状态。
    sections:
      - name: Scope and Non-goals
        body: Arch Outline SHALL 只读投影当前 Semantic Model 的完整层级及显式选择的语义展开，供导航与认知恢复。它不返回 Contracts 或 Sections，不读取活动 Change、实现代码或 Git 证据。
      - name: Business Logic
        body: |-
          默认输出 SHALL 包含全部 Elements 的 identity、kind、title、parent、depth 与规模计数，不返回 Relationships、Metamodel 或 Definitions。显式选择关系或元模型时返回全部持久 Relationships 及完整 Element/Relationship Kind 声明；关系保持 canonical source、kind、target。任何 projection 选择都不裁剪 hierarchy，展开的规范内容不摘要或截断。

          Definition projection SHALL 使用有效 architecture.outline.definitionDepth，默认 2；Project Root depth 为 0。显式 --definition-depth 为当前调用选择并覆盖深度，不改项目配置。深度内返回完整 definition，深处标明未加载。

          每次输出 SHALL 先回显本次选择：元素数、Definitions 是否选择及实际加载深度与已加载数量、Relationships 与 Metamodel 是否选择。JSON 的 `data` 为 `{selection, elements, relationships?, metamodel?, counts}`：

          - `elements` 按层级先序排列，每项含 `identity`、`kind`、`title`、`parent` 与 `depth`；不含 `children`，子元素由 `parent` 与先序位置确定。
          - 选择 Definitions 时每项含 `definition: {state, text?}`，`state` 取 `loaded` 或 `not-loaded`，只有 `loaded` 带 `text`。
          - `relationships` 每项为 `{source, kind, target}`；`metamodel` 含完整 Element Kinds 与 Relationship Kinds。

          文本与 markdown 以 `- <identity> [<kind>] "<title>"` 逐层缩进呈现树；已加载的 definition 作为缩进块紧随节点，多行内容保持在块内，不破坏树结构；未加载时注明原因（如所在深度超过加载深度）。Relationships 一行一条 `source --kind--> target`；Metamodel 按 Kind 分块列出字段与正文，不内嵌 JSON。

          --format SHALL 支持 text 与 markdown，默认为 text；JSON 只由 `--json` 请求，`--format json` 按非法取值拒绝。三种呈现从同一 canonical result 生成。模型、配置和参数不变时集合与顺序确定。每次调用重新读取当前模型和配置，不创建 cache、fingerprint、session state、report 或项目文件；Windows、macOS、Linux 的标识及排序语义一致。
      - name: Edge Cases and Exception Handling
        body: 非法 --definition-depth（负数或非整数）SHALL 非零退出并说明合法值，不静默替换为默认。配置字段非法时按项目配置普通读取规则告警并回退 2。已初始化且无语义内容时 SHALL 成功返回空层级与零计数，并以 info 诊断 `MODEL_EMPTY` 说明模型为空；无工作区、来源不安全、不可读或内容无效时 SHALL 非零退出并报告实际错误。depth 0 是合法值，仅加载 Project Root Definition，全部 descendants 仍可发现，其他展开按各自选项返回。
      - name: Key Examples
        body: |-
          #### 默认完整导航

          运行 outline --json，在成功结果的 data 中按先序返回全部元素的 identity、kind、title、parent、depth 与计数，`selection` 表明未选择 Definitions、Relationships 与 Metamodel；不含 `children`，Contracts 不出现。文本首行同样回显这些选择。

          #### 默认与显式深度

          选择 Definitions 且无命令覆盖时，默认加载 depth 0、1、2，深于 2 的节点仍存在但 `definition.state` 为 `not-loaded`；首行回显加载深度 2 与已加载数量。配置值 4 时采用 4；显式 --definition-depth 1 时仅加载 0、1，后续调用默认不变。

          #### 零深度

          显式深度 0 只加载 Project Root；全部 descendants 保持导航可见，所选 Relationships/Metamodel 完整返回。

          #### 非法深度、空模型与读取失败

          命令深度 -1 或非整数时失败；已 setup 的空模型返回空层级；现存来源读取失败则报告错误，不返回伪造的空层级。

          #### 确定性与跨平台只读

          相同模型、配置、选项重复执行，在 text/markdown/json 中保持相同规范内容及确定顺序；Windows/POSIX 定位差异不改变 logical identities，工作区无新文件。

          #### 多段 definition 不打断树

          `change` 的 definition 有两段。选择 Definitions 时，文本与 markdown 中两段都缩进在 `change` 节点之下，第二段不顶格出现，也不被读作独立节点。
  element:arch-plan-remove:
    declaration:
      identity: arch-plan-remove
      kind: capability
      parent: deterministic-operations
      title: Arch Plan Remove
      definition: Arch Plan Remove 定义 `xirang arch plan-remove` 的删除影响规划行为：分析严格非级联删除一个 Element 所需显式处理的 containment、semantic relationships 与其他语义引用（Element 的 Contract 随宿主单元一并删除），并在选中 change 时按已处理/未处理分类。
    sections:
      - name: Scope and Non-goals
        body: 系统 SHALL 提供只读命令 `xirang arch plan-remove <element-id>`，分析严格非级联删除一个 element 所需显式处理的 containment、semantic relationships 与其他语义引用。Element 的 Contract 随宿主单元一并删除，不构成需要显式处理的独立 binding。
      - name: Business Logic
        body: |-
          按稳定 identity 定位主体，读取其后代、关联关系、父级上下文与其他显式引用。

          `--change <active-change>` SHALL 基于该 change materialized target 分析删除影响，并将依赖按 change 已显式处理与仍未处理进行分类。

          目标中仍存在的依赖列为 unresolved，current Semantic Model 中已显式解决的列为 handled。结果 SHALL 标明分析模式：未带 `--change` 为 `current-only`，此时 handled 未分析（JSON 为 null，文本写明未分析），不与"分析后无已处理项"混同；带 `--change` 为 `against-change`。JSON 的 `data` 为 `{subject: {identity, title}, analysis: {mode, change?}, unresolved, handled, parent}`。`unresolved` 与 `handled` 按依赖类型分组：`relationships` 每项为 `{source, kind, target}`，`references` 每项为 `{source, at}`，`descendants` 列出每个后代的稳定 identity，不以前缀拼接标识串；`unresolved.count` 等于未解决依赖数。父级是上下文而非依赖，单独以 `parent` 给出。文本首行写明主体与分析模式，随后按类型分组列出未解决依赖及数量，再给出 handled 与 `context (not a dependency): parent=…`。发现依赖本身是成功结果，警告不吞掉可用计划。Windows、macOS 与 Linux 使用 Node.js 路径 API 解析工作区和 Change，按规定输出规范项目相对路径。

          其他显式引用 SHALL 按 [模型正文引用](element:semantic-model) 的同一规则定位直接引用方及其 Definition 或 Section。即使目标已声明删除，仍存续的引用也列为未解决；来源已删除或引用已清除才算该依赖已处理。
      - name: Edge Cases and Exception Handling
        body: 未知 identity（包括只匹配 FQN 的输入）、读取或编译错误 SHALL 非零退出，保留可核实的归属、路径、代码及原因。`--change` 指向不存在或非活动的 Change 时 SHALL 报 `CHANGE_UNKNOWN` 并列出可用 Change，不给出任何计划。若不能形成计划则不给出虚构依赖；已有可计算的计划不证明模型有效。不得将移除声明解释为自动处理引用。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 分析 当前 Semantic Model 中的 element

          - 用户对 current Semantic Model 中存在的 element 运行 `xirang arch plan-remove`
          - 命令 SHALL 以稳定 identity 输出 descendants、incident relationships、parent context 与其他显式引用
          - SHALL NOT 修改模型或 change artifacts

          #### 仅匹配派生 FQN

          输入是当前 FQN 但不是任何稳定 identity。命令非零退出并要求使用稳定 identity，不选择同名派生节点。

          #### Element 不存在

          - 用户传入不存在的 element identity
          - 命令 SHALL 输出明确 not-found error
          - exit code SHALL 非零

          #### 区分 Handled 与 Unresolved

          - selected change 已移除一条 incident relationship，但仍保留一个 child
          - output SHALL 在 handled 的 relationships 中列出已移除 relationship
          - SHALL 在 unresolved 的 descendants 中列出 child
          - SHALL 输出未解决依赖数量

          #### Replacement hint 不自动处理引用

          - selected change 声明 REMOVED Element 但旧 element 的 relationship 或 descendants 未被显式 reconcile
          - 这些依赖 SHALL 保持 `Unresolved`
          - REMOVED 仅声明 identity，不替用户迁移引用

          #### Contract-only change

          - selected active change 没有结构单元 delta
          - command SHALL 基于 current Semantic Model 与 change target 的 Element 单元分析
          - SHALL NOT 要求存在结构单元 delta

          #### Human-readable dependencies

          - element 有 unresolved dependencies
          - text output SHALL 写明分析模式，按依赖类型分组显示 unresolved 及数量，并显示 handled
          - exit code SHALL 为 0

          #### JSON dependencies

          - 用户运行带 `--change` 的 `xirang arch plan-remove`
          - JSON 的 `data` SHALL 包含 subject、analysis、unresolved、handled 与 parent
          - 每个 dependency SHALL 以所在类型分组并包含 canonical identity（Relationship 为三元组）
          - 编译诊断进入同一对象的 `diagnostics`，不在计划内重复

          #### 警告与计划同时交付

          - 读取模型或编译 Change 得到警告且删除计划可用
          - 默认输出保留计划，stderr 提供警告；JSON 以 data 和 diagnostics 同时交付，退出码均为 0
          - 无问题时 stderr SHALL 为空

          #### 跨平台 change path

          - command 在 Windows、macOS 或 Linux 定位 change 与 current Semantic Model
          - SHALL 使用 Node.js path API 与 normalized project-relative paths
          - SHALL NOT 假设路径分隔符

          #### 定位失败仍能看到来源问题

          目标 identity 不存在且 current Semantic Model 有分区警告时非零退出。JSON 包含来源警告和未找到错误，不返回虚构计划。

          #### 声明删除后仍有引用

          将 `change-creation` 合入 `artifact-workflow-commands`，删除声明后仍有其他 Section 以 `element:change-creation` 链接使用旧规则。计划指出该未解决位置，改引保留能力的对象后原依赖已处理。

          #### 不存在的 Change 与未选 Change

          `arch plan-remove arch-search --change nochange` 非零退出，诊断为 `CHANGE_UNKNOWN` 并列出可用 Change，不输出"需处理 0 项"。不带 `--change` 时 `analysis.mode` 为 `current-only`，`handled` 为 null，文本写明 handled 未分析。
  element:arch-query:
    declaration:
      identity: arch-query
      kind: capability
      parent: deterministic-operations
      title: Arch Query
      definition: Arch Query 定义 `xirang arch query` 的显式语义读取行为：它接受一个或多个稳定 Element identities，确定性返回这些显式请求对象的完整 Element Declarations，并仅在调用方指定 `--contract` 时附加同一批对象的完整 Element Contracts；它不发现影响范围、不展开 children/refinement 或 semantic relationship adjacency，也不接受派生 FQN。
    sections:
      - name: Scope and Non-goals
        body: "`arch query` SHALL 只读取得显式指定的 当前 Semantic Model 中的 Element 的完整声明及按需请求的自身契约，不发现邻接范围，不根据路径或 FQN 猜测标识。"
      - name: Business Logic
        body: |-
          `xirang arch query <element-ids...>` SHALL 接受一个或多个稳定 Element identities，去重并按稳定 identity 确定性排序后读取 current Semantic Model。

          `arch query` SHALL 只为命令行显式请求的稳定 identities 返回完整语义。每个结果 SHALL 包含 `entity: "element"` 与完整 Element Declaration 的 `identity`、`kind`、`title`、`definition` 与 `parent`，以及 `contract` 对象：`required`（Element Kind 是否要求 Contract）、`present`（该 Element 是否实际携带 Contract）、`sectionCount` 与 `included`（本次是否输出 Contract 正文）。`parent` 是规范 Declaration 字段，MUST NOT 作为导航扩展被移除。

          两种输出 SHALL 只投影框架语义，不把 `contractFormat` 等用户元数据作为契约属性。`--contract` 时 `included` 为 true，并以 `contract.sections` 从各请求对象自身单元返回实际存在的全部 Sections，每项为 `{title, body}`，`body` 为 Section 完整正文（包括示例）；未指定时 `included` 为 false，不返回正文。两种呈现取自同一结果，JSON 使用以稳定 identity 为键的 `data.elements`，并以 `data.notIncluded` 列出本命令不返回的 `hierarchy`、`relationships` 与 `references`；不展开 children、refinement、relatedElements、relations 或未请求对象。

          文本每个对象以 `# element <identity>` 开头，逐行给出 kind、parent、title 与 definition，多行 definition 缩进成块；`contract:` 一行写明是否要求、是否存在、Section 数与是否已输出（未输出时提示加 `--contract`）；`not included:` 一行指出层级、关系与引用须由 `xirang arch impact` 取得。`--contract` 时以 `### Section:` 呈现正文，与 Contract 源文件写法一致。
      - name: Edge Cases and Exception Handling
        body: 任一 identity 不存在或只匹配派生 FQN 时 SHALL 拒绝整个请求，非零退出并指明未知项或要求使用稳定 identity，不返回其他对象的部分结果。不存在时诊断为 `ELEMENT_UNKNOWN`，以 `scope` 指明该 identity，给出存在的相近 identity，并建议使用 `xirang arch search`。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 通过稳定 identity 查询

          - 用户传入一个存在的稳定 identity
          - SHALL 输出该 Element 的 identity、kind、title、完整 definition、parent 与 `contract` 的 required、present、sectionCount、included
          - canonical output identity SHALL 与输入对应的稳定 identity 一致

          #### 批量查询稳定排序

          - 用户传入多个 identities 且包含重复值
          - query SHALL 在一个结果中返回去重后的全部显式 Elements
          - collection 与 text blocks SHALL 按稳定 identity 确定性排序

          #### 输出 element-owned Contract

          - 显式请求的 Element 在其单元中携带 Contract 且用户传入 `--contract`
          - query SHALL 从该 Element 自身单元返回完整 Sections
          - MUST NOT 从 metadata、path pattern 或相关 Element 推测 Contract

          #### 派生 FQN 被拒绝

          - 输入匹配当前生成的 FQN 但不是稳定 identity
          - 命令 SHALL 非零退出
          - SHALL 指示调用方使用 stable identity

          #### JSON 格式输出

          - 用户运行 `xirang arch query element-a element-b --contract --json`
          - 输出 SHALL 为有效 JSON，且 `data.elements` SHALL 只包含 `element-a` 与 `element-b`
          - 每个 entry SHALL 包含完整 Declaration fields 与 `contract` 对象，`contract.included` 为 true 且 `contract.sections` 含全部 Sections

          #### JSON 不包含导航 projection

          - 用户运行任意 JSON query
          - result SHALL NOT 包含 `refinement`、`relatedElements`、`relations` 或 `children`
          - SHALL NOT 包含未显式请求 identity 的语义内容

          #### Element 不存在

          - 运行 `xirang arch query missing.element`
          - SHALL 报告 `ELEMENT_UNKNOWN`，指明 `missing.element` 并建议 `xirang arch search`
          - exit code SHALL 非零

          #### 批量请求包含未知 identity

          - 批量请求同时包含存在与不存在的 identities
          - 整个 command SHALL 非零退出并报告未知 identity
          - SHALL NOT 输出看似完整的部分 `elements` result

          #### 不自动返回导航对象

          - 显式请求的 Element 具有 parent、children、refinement descendants 或 semantic Relationships
          - query SHALL 只返回该显式 Element 及其规范 `parent` 字段
          - SHALL NOT 返回 `children`、`refinement`、`relatedElements`、Relationship adjacency 或未请求 Element 的 Definition

          #### Contract 只作用于显式 identities

          - 用户为多个 identities 传入 `--contract`
          - query SHALL 只为这些显式 identities 中携带 Contract 的 Elements 返回完整 Sections
          - SHALL NOT 向 parent、children、refinement 或 related Elements 广播 Contract

          #### 未请求 Contract 时只返回存在状态

          - 用户省略 `--contract`
          - query SHALL 返回 `contract.required`、`contract.present`、`contract.sectionCount` 与 `contract.included: false`
          - SHALL NOT 返回 Sections；文本提示加 `--contract` 取得正文

          #### 查询契约策略

          Kind 含 `contractFormat: business-specification`，默认与 JSON 都显示契约策略，不显示格式字段；不带 --contract 时均不返回正文。

          #### 有 Contract 但未请求

          某 Element 的 Kind 要求 Contract，且其单元有 4 个 Section。不带 `--contract` 查询时 `contract` 为 `{required: true, present: true, sectionCount: 4, included: false}`，不会被读作没有 Contract。Kind 要求 Contract 但单元尚未编写时为 `present: false`、`sectionCount: 0`。
  element:arch-search:
    declaration:
      identity: arch-search
      kind: capability
      parent: deterministic-operations
      title: Arch Search
      definition: Arch Search 定义 `xirang arch search` 的确定性文本检索行为：只读 current Semantic Model，在 Element identity、title、definition 与其单一 Contract 的 Section 标题中执行确定性检索，使用稳定匹配优先级并返回可解释的统一结果。
    sections:
      - name: Scope and Non-goals
        body: "`xirang arch search <query>` SHALL 只读取 current Semantic Model，并 SHALL 在 Element identity、title、definition、其单一 Contract 的 Section 标题中执行确定性文本检索。不检索派生 FQN。命令 MUST NOT 读取 active Change、Semantic Delta、implementation code 或 Git evidence。"
      - name: Business Logic
        body: |-
          匹配结果 SHALL 按以下优先级排序：exact identity、exact title、title substring、definition substring、Section 标题。同一优先级 SHALL 按稳定 identity 升序排序。CLI MUST NOT 执行同义词推断、embedding、LLM semantic search 或自动选择唯一 Element。

          命令 SHALL 从一个 canonical result object 投影 human-readable 与 `--json` 输出。JSON 的 `data` 为 `{query, matching, result, matches}`：

          - `matching` 回显匹配规则：字面子串、不区分大小写、检索的字段（identity、title、definition、Section 标题）。
          - `result` 为 `{total, returned, limit, truncated}`；`--limit <n>` SHALL 只在完整排序后截断最终 matches，截断时 `truncated` 为 true。
          - 每个 match 为 `{rank, identity, kind, title, parent, hits}`；默认不返回完整 Element Declaration 或 Contract。
          - 每个 hit 为 `{field, match, excerpt, truncated, totalChars}`：`field` 取 `identity`、`title`、`definition` 或 `section`，`match` 取 `exact` 或 `substring`；片段被截取时 `truncated` 为 true 并给出原文长度，不得把截取片段呈现为完整内容。同一字段的同一命中只出现一次。

          显式请求完整语义时由 `arch query <identity>` 返回。同一宿主 SHALL 合并多字段命中，保留各字段证据。

          文本首行回显查询与匹配规则，第二行写明 `<returned> of <total> shown` 及所用 limit；每个结果一行 `<rank>. <identity> [<kind>] "<title>" parent=<parent>`，随后逐行列出命中字段、命中类型与片段，截取的片段注明原长。

          命令 SHALL NOT 创建、修改或删除任何文件。搜索 SHALL 在 current Semantic Model IR 上执行（elementId、title、definition 与 Section 标题），不使用 Contract registry、文件路径构造或 filesystem 遍历，因此结果在 macOS、Linux 与 Windows 上保持一致。
      - name: Edge Cases and Exception Handling
        body: 无字面命中 SHALL 退出 0 并返回空 matches，不做相似推断；文本与 JSON 仍回显匹配规则，文本提示这是字面检索，可换词或用 `xirang arch outline` 浏览。已初始化且没有语义内容时返回空结果，以 info 诊断 `MODEL_EMPTY` 指出可从获授权的项目证据继续探索，无需先 Build。已存在但无合法根等模型损坏须报错，不给首建指引。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 检索 Element declaration 与 owned Contract

          - query 出现在某 Element title 和 owned Contract 的 Section 标题中
          - 结果 SHALL 返回该 Element 一次
          - SHALL 分别记录 title 与 Section 标题的 match evidence

          #### 不读取 Change 或代码

          - 项目同时存在 active Change 与实现文件
          - `arch search` SHALL 仅从 current Semantic Model 构建结果
          - SHALL NOT 返回 Change、文件 symbol、import 或 call evidence

          #### exact identity 优先于文本命中

          - 一个 Element 的 identity exact match query，另一个 Element 仅在 definition 中包含 query
          - exact identity match SHALL 排在 definition match 之前

          #### 同级结果稳定排序

          - 多个 Elements 以相同字段等级命中 query
          - 结果 SHALL 按稳定 identity 升序排列
          - repeated execution SHALL 返回相同顺序

          #### Section 标题命中

          - query 出现在某 Element 的 owned Contract Section 标题中（而非 title、definition）
          - 结果 SHALL 返回该宿主 Element 一次
          - match evidence SHALL 标记 `section` 字段并包含命中文本
          - 该命中 SHALL 排在 definition 命中之后、按稳定 identity 排序

          #### CLI 不推断同义词

          - query 与模型文本没有字面匹配但可能具有相近含义
          - 命令 SHALL 返回空 `matches`
          - SHALL NOT 生成 semantic similarity score

          #### JSON 输出保留有限 match evidence

          - 用户执行 `xirang arch search "Impact" --json`
          - stdout SHALL 为可解析 JSON
          - 每个结果 SHALL 返回 rank、identity、kind、title、parent 与 hits，`data.result` 给出 total、returned、limit、truncated
          - 默认结果 SHALL NOT 携带完整 Definition 或 Sections

          #### limit 在排序后生效

          - 完整结果包含 5 个已排序 matches 且用户传入 `--limit 2`
          - 命令 SHALL 返回完整排序结果的前两项
          - 文本写明 `2 of 5 shown`，JSON 的 `result` 为 `{total: 5, returned: 2, limit: 2, truncated: true}`
          - SHALL NOT 改变匹配分数或排序规则

          #### 无匹配正常返回

          - 有效 current Semantic Model 中没有任何 Element 字段或宿主 Element 的 Contract 文本命中 query
          - 命令 SHALL exit code `0`
          - JSON 输出 SHALL 包含空 `data.matches` 数组

          #### 按候选 identity 获取完整语义

          - 用户从 search 结果选定一个 identity
          - `arch query <identity> --json` 返回其完整 Declaration
          - 需要 Contract 时使用 `--contract` 返回完整 Contract

          #### 空起点与损坏来源

          - 已 setup 且尚无语义内容：搜索 SHALL 成功返回空 `matches`，并指出可从授权项目证据继续 Explore，无须先 Build。若只有根 Kind `hello-project` 而无根 Element，则报告模型缺陷，不给首建途径。

          #### 搜索不产生项目文件

          - `arch search` 成功或返回空结果
          - 项目工作区 SHALL 不新增或修改任何文件

          #### Windows 上命中 Contract Section 标题

          - 在 Windows 上搜索命中某 Element 的 owned Contract Section 标题
          - CLI SHALL 从模型 IR 返回该 Element 的稳定 identity 与字段级 evidence
          - 不构造或依赖文件路径，输出 SHALL 与 Unix 平台一致

          #### 派生名称不是检索字段

          输入只等于派生 FQN，未命中稳定 identity、标题、定义或 Section 标题。查询成功，`data.matches` 为空。

          #### 截取的定义片段

          查询命中一个 187 字符 definition 的中部，返回的片段只含命中附近内容：该 hit 为 `field: definition`、`match: substring`、`truncated: true`、`totalChars: 187`，文本注明这是片段及原长。title 同时精确命中时只出现一条 `match: exact` 的 title 命中。
  element:arch-validate:
    declaration:
      identity: arch-validate
      kind: capability
      parent: deterministic-operations
      title: Arch Check
      definition: Arch Check 是对 current Semantic Model 进行只读记法与语义校验的命令。它判定完整模型是否有效，不校验 Change，不承担任务进度判断或模型写回。
    sections:
      - name: Scope and Non-goals
        body: "`arch check` SHALL 只读检查 current Semantic Model；Change 的完整校验由 [Check Command](element:validation-commands) 承担。它不应用差量，不生成持久输出，不承担任务校验。"
      - name: Business Logic
        body: |-
          `arch check` SHALL 校验 current Semantic Model 三分区的记法与语义。校验覆盖唯一根、非根唯一父节点、无环包含、precedes 无环、Metamodel、关系端点、适用契约及其结构。完整模型中任一 Section 的正文为空时，报告 `SECTION_EMPTY` 并定位该 Section。正常无诊断时退出 0，默认静默；JSON 在 `data` 返回 `{scope, valid, counts}`，`scope` 为 `{model: "current"}`，`counts` 给出 errors 与 warnings 数。发现错误时非零退出，JSON 仍返回 `valid: false` 与计数。诊断以 `identity` 字段指明所涉对象。

          完整校验 SHALL 按 [语义验证](element:semantic-validation) 核对正文中的 Element 引用；目标不存在时失败，普通链接不受影响。
      - name: Edge Cases and Exception Handling
        body: 不接受 Delta 路径或 Change 选择选项；`--delta`、`--change` SHALL 按未知选项非零退出，不读取所指路径或 Change。参数、来源、记法或语义错误 SHALL 非零退出，保留适用的来源、标识、字段与位置及修正指导。无效操作不得解释为追加合并。诊断默认写 stderr，JSON 经统一对象交付。仅有警告不阻止成功。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 验证语法正确的模型

          - 模型三分区语法正确
          - 运行 `xirang arch check`
          - 成功且无问题时默认两条流为空，JSON 返回 `success: true` 与 `data: {scope: {model: "current"}, valid: true, counts: {errors: 0, warnings: 0}}`
          - 退出码 SHALL 为 0

          #### 验证失败时显示错误

          - 模型语法错误
          - 运行 `xirang arch check`
          - 默认在 stderr 显示具体错误，JSON 对象的 success 为 false，diagnostics 给出原因和下一步
          - 退出码 SHALL 为非零

          #### 检查 precedes cycle

          - 模型包含 precedes cycle: A → B → C → A
          - 运行 `xirang arch check`
          - SHALL 检测到 cycle
          - SHALL 输出错误 "Precedes cycle detected: A → B → C → A"
          - precedes relations MUST 形成 DAG

          #### 检查 containment cycle

          - 一个非根 Element 的 parent chain 形成 cycle
          - SHALL 检测到 containment cycle 并输出错误

          #### 检查非根 Element 恰有一个 parent

          - 一个非根 Element 没有 parent
          - SHALL 输出 "Element <id> has no parent" 类错误

          #### Semantic Model snapshot 不被修改

          - 执行任意 `arch check`
          - command SHALL NOT 写入 current Semantic Model、Contracts 或 change artifacts

          #### 不接受 Change 或 Delta 选择

          `arch check --delta anything.c4 --json` 与 `arch check --change sample --json` 均非零退出，返回一个带诊断的失败对象，不读取所指路径或 Change，不写入模型。
  element:archive:
    declaration:
      identity: archive
      kind: element
      parent: change-realization
      title: Archive
      definition: Archive 是按用户授权结束活动 Change 的阶段。交付将校验通过的 Semantic Delta 应用于当前 Semantic Model 并归档原始制品，放弃只归档。Archive 协调模型写入与制品归档的共同失败处理、独立的本地资料归档和交付后的交接，不代替实施判断或提供历史撤销。
    sections:
      - name: 原样归档 Change 制品
        body: Archive SHALL 原样归档活动 Change 和当时仍绑定的活动 Record。只核对移动所需的绑定和路径，不复核记录落实情况；未绑定记录保留活动。归档不创建、重算或覆盖其他制品，目录内已有文件随目录原样移动。
      - name: 归档模式与授权
        body: |-
          Archive SHALL 通过同一入口响应用户明确授权的交付或放弃。交付前按 [Change 制品边界](element:change) 核对完整性、两组任务及子项、整体 Review 情况。说明不完整的制品、待办与已知原因、合法跳过及其原因，以及既未取得也未经用户要求跳过的整体 Review。清单无效或不可读时说明无法可靠判断。有上述缺口时须在用户知情后取得继续交付的确认；已授权的跳过不需再次批准。未获授权不写模型或移动制品。归档本身不以独立审查或优化为条件。

          交付校验并应用 Delta，归档至 archive 的日期目录。放弃在任意进度下均可选择，只提示可核实的已勾选目标进度，确认后归档至 archive/abandoned 的日期目录，不应用 Delta、不回退实现、不触发合并或清理。需要 CLI 确认时默认不继续，`--yes` 可代替交互但保留提示。
      - name: 交付与失败边界
        body: |-
          交付 SHALL 在一次调用内核实 Delta、完整目标和写入基准，应用实际模型差异并完成正式归档。归档范围外的未提交改动阻止交付。预览和交付使用相同的 Section 解释，仅检查本次新增和修改的目标 Section 正文是否为空；保留作者的 Markdown。非法操作在写入前拒绝。尚未建模时只有完整合法的首个目标可建立模型，放弃不创建 current Semantic Model 目录。

          发生可捕获的正式移动失败时，撤回本次模型写入和移动，保留活动 Change、绑定 Record 和非本次创建的目录。不承诺跨进程恢复。交付或放弃正式归档成功后，在同一次调用内以同一日期和名称在原始工作区独立归档本次 Exchange，报告容量提醒；本地失败保留原件、给出警告，不撤回正式归档。查询已有归档时不重复执行。

          归档命令不执行 Git 提交。新交付由承担 Archive Role 的 Agent 单独提交本次模型同步、Change 与绑定 Record 的归档及活动路径删除，排除无关工作。提交成功后才按实际回执和提交继续合并与清理；失败保留归档并报告已归档、未提交。成功交付后的业务修改须另起 Change，即使恢复旧行为也保留期间其他改动与归档历史，不提供撤销归档命令。
      - name: Key Examples
        body: |-
          以下结果 SHALL 以实际制品和工作区为准。

          #### 原件随行

          C 含已有旧版呈现文件，绑定 r1，r2 未绑定。交付或放弃后原文件字节不变，不生成其他呈现文件；r1 随 C 归档，r2 仍活动。若 C 原本没有呈现文件，结果也没有。

          #### 正式归档与本地资料分离

          在实施 worktree 交付。绑定记录移动失败时，模型和本次移动一并撤回，原始工作区的 Exchange 不动。正式归档成功而原始工作区的本地目标已占用时，保留原件和既有目标，报告本地警告，仍可提交交付结果；不等合并后再处理本地资料。
  element:authoring-conventions:
    declaration:
      identity: authoring-conventions
      kind: element
      parent: references-home
      title: 共享语义写作指导
      definition: 共享语义写作指导规定如何把项目意图组织为可独立理解、相互协调、可持续维护的模型。它面向建模与演进中的作者；业务行为的推演由专用指导细化，Agent 工作台的安装与载入由参考交付机制负责。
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
      - name: Structured Format for Behavioral Contracts
        body: |-
          Element Contracts SHALL 使用一致、可解析的结构；每份 Contract 通过其宿主 Element 单元自声明绑定唯一 owner。

          - 在 Element Contract 中记录规范语义时，SHALL 使用 level-3 heading 格式 `### Section: <标题>`，正文直接陈述目标行为或保证。
          - Section 标题 SHALL 描述持久、可验证的规范承诺，并保持简洁。
          - Section 正文 SHALL 使用最能完整表达该 Section 语义的载体；规范 SHALL NOT 强制单一载体，也 SHALL NOT 要求固定的子标题结构。组内 MAY 使用自定子标题组织内容，子标题不构成 identity。
          - 需要具体情境补足规则时，SHALL 在 `### Section: Key Examples` 中以按情境命名的四级标题写出 [示例](element:example)。
          - 示例 SHALL 表达可观察的结果，仅针对本次演进的实现选择与排除、方案取舍及其理由由 `design.md` 承载，实施工作由 `tasks.md` 承载。

          编写示例代码 SHALL 使用 Markdown 代码围栏。Markdown 块外的普通段落按正文理解，不按 HTML 标签推断作者意图。
      - name: Header-Based Section Identification
        body: |-
          Section 标题 SHALL 作为 current Semantic Model 与 change-local 源之间的 unique identity。Section operation vocabulary SHALL 只有 `ADDED`、`MODIFIED`、`REMOVED`。

          - 处理 delta changes 时，SHALL 使用 normalized exact `### Section: <标题>` header 匹配；normalization SHALL 为 trim 后 case-sensitive equality。
          - Section 标题变化时，change SHALL 在 REMOVED section 声明 old title，并在 ADDED section 包含 new title 的完整目标 Section；MUST NOT 使用 `## RENAMED Sections`，因为标题即 identity。
          - 创建或修改 Sections 时，target Contract 内 SHALL 不存在 duplicate normalized headers；validation SHALL 将 duplicates 报为 error。
      - name: 变更内 Contract 表达目标稳态
        body: |-
          Change-local Section Entries SHALL 使用 ADDED、MODIFIED、REMOVED。ADDED/MODIFIED 携带目标状态下成立的完整内容；正文不承载相对其他状态的变更叙述，MODIFIED 保留该目标中仍成立的内容（包括示例）及 exact Section title。REMOVED 只声明所移除 Section 的 identity，不携带正文、理由或迁移安排；这些安排属于 Change Plan。

          示例是宿主 Section 的普通正文，不独立携带操作类型；目标中不存在的示例在完整目标 Section 中省略。

          - 删除一个 Section：REMOVED 只含其标题；Expected Model 不保留该 Section 或删除叙述。
          - 修改一个 Section 并取消其中一个示例：目标正文直接表达仍成立的承诺和示例。
          - 改名 Section：REMOVED 声明旧标识，ADDED 声明新标识及完整目标内容。
      - name: semantic-model instruction 区分结构 token 和填充 prose
        body: 写作指导 SHALL 区分结构标记与自然语言。`### Section:`、`Key Examples`、操作类型、identity、schema keys、路径、命令及代码标识保留原文；自然语言遵循有效 proseLanguage。MODIFIED Section 使用准确的原有标题。
      - name: Change Review 使用统一 Diff IR
        body: |-
          系统 SHALL 通过同一 Diff IR 支持 Agent 与用户审阅 active change 的 effective semantic changes。

          - **审阅变化**
            - 审阅一个 active change
            - Agent 与用户 MAY 使用 `xirang expected <name>` 查看改动索引与计数

          - **Review projections 一致**
            - 同一 current Semantic Model 与 change inputs 未变化
            - CLI 与 JSON SHALL 使用一致的 identities、operations、counts 与 diagnostics
      - name: Verb–Noun CLI Command Structure
        body: |-
          CLI 命名指导 SHALL 优先采用动作明确的顶层命令；具有内聚生命周期的持久资源可使用稳定名词命名空间，命名空间只聚合该资源的相关操作。

          - setup 表达工作区初始化动作。
          - candidate init/status/check/promote 聚合 Candidate 生命周期。
          - 未注册命令应报告不存在，不隐式转发到其他操作。
      - name: 模型演进中的目标表达
        body: |-
          Agent SHALL 先依据预期改进识别必须修改的 Element。沿层级、类型化关系、显式引用和搜索结果追查对象内外的影响，包括定义变化的使用方、规则与示例的相互影响。重审抽象层次和职责归属；为层级不能表达的实际协作、依赖与约束维护 [Relationships](element:relationships)，不从链接增减推断关系。

          在这些必须修改的对象内同步维护过时、不完整或不协调的语义与组织，审阅时说明额外修订。仅作为上下文阅读的对象不因此进入差量。表达准确且适合本层时沿用原文，包括用户原话。迁移、合并、拆分与移除时逐一辨别承诺是转移还是终止；保留仍适用的条件、数值、例外、时序与已确认示例。重构或文件删除不授权取消承诺。
      - name: Key Examples
        body: |-
          撰写者 SHALL 区分实现取舍与规范承诺，保留可判定的行为。

          #### 实现方案排除的归属

          用户仅在本次预览方案中排除自研 HTTP 服务。该取舍写入设计，不据此禁止项目将来采用这种服务。

          #### 迁移职责后查找仍陈述旧要求的 Contract

          失败后的增量复审改由 Reviewer 自行重读失败提交到 HEAD 的差异。起草时，Agent 除修改 `quality-orchestration` 中该流程的 Section 外，还查到 `agent-prompt-guidance` 未改动的 Section「修正审查 reference」与 `references-home` 的 Business Logic 仍要求 Agent 在续用消息里交代检查方法，一并修订为：Agent 只发送失败 findings 与所在提交，Reviewer 自行重读差异并判断修正结果。首次送审前，目标模型中不再同时存在两份相反的要求。

          #### 逐层精化与指定深度

          仅要求层级能按项目需要精化时，写明按需精化，不从中推出支持无限深度。若项目明确要求支持 10000 层，完整保留该承诺，不能因使用罕见而自行降低。

          #### 共享判定和入口职责

          多个入口使用统一版本判定。仅比较规则变化时，修改负责判定的机制；归档读者仍能判断告警方向及操作是否继续，无须阅读比较算法。若某入口的回退条件改变，则维护该入口自己的承诺。

          #### 长期要求与本次路径

          本次选择逐段 `lstat` 来保证证据可读、安全并能诊断失败，模型保留保证，方案保留选型。若用户另要求所有入口始终由统一组件判定，后者也是模型中的架构约束。
      - name: 整体与局部
        body: |-
          Agent SHALL 从模型整体自顶向下理解各层的职责与贡献。Change 决定哪些语义需要变化，目标模型中各对象的职责决定如何组织、详略和主次。以不了解本次变更的读者视角联合审阅每个受影响 Element 的声明与契约，核对读者会理解的主要职责、对整体的贡献及各项承诺的相对重要性。

          沿 [层级](element:hierarchical-elements) 按需精化。设想单独的 Definition 会定义什么：独立概念及其边界可成为子 Element；当前概念必须满足的要求按机制写成 Section。复用已有的概念、规则和行为，将多处独立表达的共同知识归到适当抽象。依赖其他 Element 的语义时使用[模型的引用记法](element:semantic-model)，以自然的标签及上下文说明借用什么、如何适用。当前层级的承诺仍须独立可判断。命令、路径、字段名等具体细节写在负责它的 Element 中；其他位置引用概念或链接该 Element，只在承诺或示例依赖确切值时重复该值。
      - name: 承诺的范围与强度
        body: |-
          Agent SHALL 按用户意图和适用项目要求，检查措辞在正常与极限条件下实际要求的结果。澄清有实质差别的读法，补足有依据的细节，未决取舍交用户判断。职责排除以界定边界所需为限。

          Contract 写明的内容都具有约束力。明确写出允许与禁止的行为和结果；承诺使用确定的表述，取决于情况时写明条件；存在多种可能结果时，区分用户意图允许的灵活空间与尚未决定的事项。

          判断某个途径能否在 Change 完成后换用而不违反项目仍然成立的意图。表达不依赖途径的保证；途径本身也是持久要求时才作为规范。一次性约束、方案与选择理由写进设计。按 [示例](element:example) 的信息贡献检查规则与示例的组合，保留已确认示例。
  element:business-specification-standard:
    declaration:
      identity: business-specification-standard
      kind: element
      parent: authoring-conventions
      title: Business Specification Standard
      definition: 业务行为建模指导帮助作者在具体业务情境下表达规则如何相互作用，使读者能判断何种行为与结果符合用户意图。它细化通用模型写作方法，不是另一种契约格式。
    sections:
      - name: Key Examples
        body: |-
          业务承诺 SHALL 按实际行为识别，保留用户允许的自由。

          #### 项目根承载业务

          AirwayManagementDevice 只有 `project.root`，project Kind 未标注格式。为输入消抖、脉冲及启停编写 Contract 前读取业务指导；无需为此另设 Kind、标题或子级，保留 `parent: null` 和 `root: true`。将来精化时仍保留根层承诺。

          #### 允许的竞争结果

          两人同时抢最后一件，若只要求至多一人成功，不指定谁赢；若要求先到先得，必须能判断先后。支付限时 15 分钟、14 分 59 秒付款而通知在 15 分 01 秒到达时，若依据不足以确定以哪一时点为准，应提出该问题而不擅定订单结果。
      - name: 按功能行为选用
        body: Build、Explore、Propose 与 Snack 在探索或编写规定目标项目功能行为的 Contract 前 SHALL 取得 `.xirang/references/model/business-specification.md`。依据所表达的语义选用，适用于任何层级，包括根。仅阅读和落实承诺不触发写作指导。
      - name: 业务机制与结果判定
        body: |-
          作者 SHALL 从 Definition 所述业务目的明确职责与必要排除，集中说明相互关联的规则如何在适用条件下共同决定行为与结果。必要时就近使用子标题或图示。边界与异常随机制表达，值得独立维护时单列。

          从具体初态推演事件直至结果，按实际风险改变条件、时序与先后，考虑并发和外部失败。区分必须、允许和禁止的结果，以及意图允许的自由与尚待裁决的取舍。自查全部承诺能否放过禁止行为或排除允许行为，核实异常输入、极值、资源缺失或耗尽、安全风险与失败结果；逐案核对信息贡献、可观察性、意图依据与一致性。没有案例本身不构成缺口。
  element:change-implementation:
    declaration:
      identity: change-implementation
      kind: element
      parent: change-realization
      title: Change Implementation
      definition: Change Implementation 是依据完整 Change 落实项目、验证结果并处理发现的阶段。Apply 与 Quality 提供实际实现、独立意见和验证依据，Agent 据此判断完成并交接。将目标语义写入 current Semantic Model 和归档 Change 属于 Archive。
    sections:
      - name: 实现并独立验证目标状态
        body: |-
          Change Implementation 结合当前实现落实约定方案、Change Plan 的本次要求和 Expected Semantic Model 的全部适用承诺。Apply 负责实施与测试，遵循适用的验证要求，按风险选择方法、范围与深度，核实各项改进及共同效果是否在预期使用场景下满足用户意图。验证投入不改变实现目标。遇到待决设计问题，优先推动解决，暂停依赖该决定的实施和追加验证，继续不受影响的工作。受审工作先提交，所需测试通过后进行独立 Review。无论是否有待办，必要证据暂不可得时，只有用户明确同意先审后补，才可带着该缺口及仅因此未完成的工作发起整体 Review。登记缺口，继续补证。已完成且可独立验证的实施目标可按收益提前独立审查，但局部评价不代替对累计结果与集成效果的判断。

          Agent 收齐并核实请求的评价，按整轮调查发现及同机制影响，解决已证实的偏差。整体 Review 处理后可委派 OPT，在保持行为的前提下独立改进、验证并分项提交。修正和累计保留的优化分别依据各自的项目指导、实际影响、风险和证据决定是否独立复审。Quality 按委派保留与提交及范围关联的原始评价、优化交付或确未执行的理由，Git 承载实际修改和恢复。

          Agent 在约定成果及组合效果已有可信依据、计划与模型要求均已满足、实施目标与 Required Corrections 均已完成或经用户明确跳过、已取得至少一次独立整体 Review 或用户明确要求跳过、所有已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时，判断实施完成。OPT 可选。完成后在总结前遵循 `apply.after`，按授权交接。
      - name: 不在本阶段更新 current Semantic Model
        body: Change Implementation SHALL NOT 将 Semantic Delta 应用于 current Semantic Model，也 SHALL NOT 归档 Change。完成实施后，Change 仍为活动状态，直至用户授权的归档成功。
  element:change-sync:
    declaration:
      identity: change-sync
      kind: capability
      parent: archive
      title: Change Sync
      definition: Change Sync 是交付时将三分区 Semantic Delta 应用于 current Semantic Model 的能力。它编译完整目标、验证并只写实际变化的模型单元，在本次调用内与制品归档共同回滚；它不提供独立 CLI 入口，也不管理 Quality 记录。
    sections:
      - name: Target compiler 清空 Contract 时保留 Element Declaration
        body: |-
          当一个 当前 Semantic Model 中的 Element 的全部 Sections 均通过 change-local `REMOVED Sections` 被显式删除，且 target 中没有剩余、ADDED 或 MODIFIED Section 时，Target Semantic Model compiler SHALL 只清除该 Element 单元正文中的 Contract，保留同一单元中的 Element Declaration（identity、kind、parent、title、definition 不变）。

          对于 contract policy 为 `optional` 的 Element Kind，序列化后 Element 单元 SHALL 只含 Declaration（declaration-only 单元）；对于 contract policy 为 `required` 的 Element Kind，Target Semantic Model validation SHALL 因 `ELEMENT_CONTRACT_MISSING` 失败。

          只有 change-local 显式声明 `REMOVED` Element Declaration Entry，且删除后 containment 与 relationships 等依赖校验通过时（Element 的 Contract 随宿主单元一并删除），atomic writer SHALL 才允许删除整个 Element 单元。

          - **全部 Sections 被删除（optional kind）**

            - 当前 Semantic Model 中的 Element 的 Kind contract policy 为 `optional`
            - change 对其全部 Sections 声明精确 REMOVED operation
            - target 没有新增或修改 Section
            - compiler SHALL 保留该 Element 的 Declaration 与稳定 identity
            - SHALL 序列化为只含 frontmatter Declaration 的 declaration-only 单元（正文不含 `## Contract`）

          - **全部 Sections 被删除（required kind）**

            - 当前 Semantic Model 中的 Element 的 Kind contract policy 为 `required`
            - target 中该 Element 没有任何 Section
            - Target Semantic Model validation SHALL 返回 `ELEMENT_CONTRACT_MISSING` error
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

            - 当前 Semantic Model 中的 Element 仍有剩余 Section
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
      - name: Scope and Non-goals
        body: 同步 SHALL 仅作为交付归档的内部操作，不单独选择 Change，不提供独立命令；不执行测试、不改绑测试或 Review、不改写 Quality 记录。
      - name: Business Logic
        body: |-
          同步 SHALL 从同一基准快照解析三分区 operation，物化完整目标、构建 identity 索引与差异、联合校验 syntax、identity、contract policy、引用及目标完整性，写入前复核 current Semantic Model 指纹。只写有差异的单元；不同实体类型的同名 identity 分开路由。未提及的分区不变，无 operation 不写。合法且目标已完全体现在 current Semantic Model（包括 REMOVED 已不存在）时无需重写；不能用 identity 相同掩盖内容冲突。

          按完整 Section target 与 normalized identity 查找应用 ADDED/MODIFIED/REMOVED，不把冲突 ADDED 当修改；MODIFIED 不保留目标未包含的内容（包括示例）。拒绝 RENAMED，引导移除旧项并新增。按方向和 kind 识别 Relationship，仅允许新增或移除并检查端点。创建 Contract 时保留投影的语言策略、规范标题、identity 与代码记号，不向无关 Section 注入内容。

          交付 SHALL 与预览按同一 Markdown 边界识别操作、正文和示例。映射后仅按 current Semantic Model 规则检查新增或修改 Section 的完整目标正文；保留原始 Markdown 而非校验提取的文字。交付后回读的 Section 与案例同预览一致。

          已初始化且 current Semantic Model 没有语义内容时，交付 SHALL 以空实体集为基准，对整个 Delta 的应用结果执行完整模型校验。写入前复查基准内容与受管路径安全；只新增安全的空分区目录不使基准过期。通过门禁后按实际目标单元写入，不为保留目录生成 `.gitkeep`；预览和失败的准备不创建 Semantic Model 目录。

          重写已有 Element Declaration 或 Element Kind 所在单元时，SHALL 按实体类型与 identity 从当前 Semantic Model 带回已有未知顶层键及值，包含只改 Section 的宿主。Delta 的未知字段不覆盖、删除或添加用户元数据，也不随新增对象写入。语义比较排除这些键，但写前复核仍保护并发修改的原文件。
      - name: Edge Cases and Exception Handling
        body: 同步 SHALL 在当前 Semantic Model 基线变化、目标路径冲突、存在悬空引用、已有 current Semantic Model 不完整或不可读、空 operation block、非法记法或联合校验失败时阻止交付，指出语义单元与路径，不部分写入。没有声明操作和 Section 操作的 Element 单元仅可作为与 current Semantic Model 声明相同的导航占位，不得借此声明变更；只读变更校验与交付使用同一检查。Delta 的 Section 标题必须非空，不得附加与标题以空格分隔的 Markdown 闭合井号，以免将排版误作 identity。Section 操作正文必须归属于有效 Section，不得将非空的游离正文静默丢弃。不同平台均基于原路径组件准备与恢复模型单元。在同一次调用内，写入及其后的归档若失败，撤销已写部分，恢复原模型文件及其权限，保留预先存在的模型目录；首个模型交付失败只撤销本次写入及本次创建的目录，保留其他进程创建的目录；成功时可由目标重建索引。仅输出真实警告和错误，JSON 模式输出结构化诊断。
      - name: Key Examples
        body: |-
          目标一致性与写入边界 SHALL 可从 current Semantic Model 及活动目录检查。

          #### 旧版已同步

          旧版已应用 ADDED 单元、目标内容相同而 Change 仍活动：通过其他交付门禁后只归档，不重写 Semantic Model 文件。若同一新增 identity 内容不同则报告冲突，不归档。

          #### 基线被改写

          准备后 current Semantic Model 指纹变化：拒绝所有写入，保留当前模型及活动 Change，提示重新校验。

          #### 路径碰撞

          同名 Element 与 Kind 目标路径不同时分别保留；若两个实体实际映射到同一路径则写入前报出两者及路径。

          #### 首个 Change 交付完整模型

          setup 后尚无 current Semantic Model：同一 Delta 声明项目自己的根 Kind 和唯一根，预览通过但不写模型，通过交付门禁后可从实际写入的语义单元重读完整目标，不要求物化空分区。若非空目标无根、有两个根或引用缺失的 Kind，则拒绝交付，Change 仍活动，current Semantic Model 目录仍不存在。

          #### 空基准写入前复核

          首个 Change 从空基准准备后，另一进程只建了空的 `relationships/`：写入前复查内容未变且路径安全，继续交付，保留该目录；后续归档失败回滚也不删除它。若复查发现已加入实际语义内容，或目标路径已变得不安全，则停止，不覆盖。

          #### 保留原元数据

          `inventory` 有 `owner: supply-chain-team`、`priority: high`、`tags: [inventory, transaction]`。修改 Definition 未列这些键或只改一个 Section，交付后原值全部保留。另一对象原为 `owner: team-a`，MODIFIED 附 `owner: team-b` 仍保留 team-a；仅在 ADDED 中给出的键不落入 current Semantic Model。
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
          CLI SHALL 管理工作区、项目配置与 Agent 工具集成，并为 Realization 提供结构化查询、状态管理、静态工作指导与模板的文件投影、程序化校验、验证证据持久化和原子状态转换。有效配置、Change 制品及推进状态、Quality 详情 SHALL 分别可由 config project、status 与 quality status 查询；CLI 以原始项目根定位共享 Exchange，支持在实际检出创建和读取委派、导入绑定提交的评价与交付，分开报告形成缺口、任务进度和质量事实。静态写作与推进指导 SHALL 由按需读取的 skill/reference 承载。

          Agent 需要查询、校验、同步、提升或归档时，CLI SHALL 对相同有效输入产生一致结果，并以明确失败语义拒绝无效操作。
      - name: 保持 Agent 与 CLI 职责分离
        body: |-
          CLI SHALL 负责可确定性复现的操作，SHALL NOT 替代用户授权或 Agent、Reviewer、Optimizer 的语义判断。

          - **操作需要目标语义决策**

            - 输入不足以唯一决定目标层级或行为
            - CLI 报告问题而不创作或规范化语义
      - name: 提供 Neovim Change 审阅投影
        body: |-
          `xirang show <change> --editor --json` SHALL 只读编译当前 Semantic Model 与指定活动 Change，返回供 Neovim 审阅的结构化投影。有效 Change 的投影 SHALL 包含该 Change 三分区中实际存在的全部 Delta 源文件；每个源文件 SHALL 恰有一份对应的完整当前模型文件文本与一份完整 Expected Semantic Model 文件文本，并保留该模型文件中未参与变化的内容。源文件条目 SHALL 保留 entity、identity 与 operation 信息；Relationship 条目以 `source`、`kind`、`target` 三元组表达，不使用控制字符或前缀拼接的标识串。投影 SHALL 包含 Change 中实际存在的 `proposal.md`、`design.md`、`tasks.md` 文本。模型两侧文本 SHALL 使用同一确定性序列化方式；Relationship Delta 文件对应完整关系容器。该模式 SHALL 返回有效性，警告与错误进入 `diagnostics`，且 SHALL NOT 写入模型、Change 或临时文件。`--editor` 是编辑器投影，只与 `--json` 一同使用；单独使用时 SHALL 非零退出并说明须同时指定 `--json`，不静默退回普通 Show。

          - **读取有效 Change 投影**

            - 用户或插件运行 `xirang show sample --editor --json`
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

            - 用户运行 `xirang show sample --json` 而未指定 `--editor`
            - CLI 返回普通 Show 的概况、对象级改动列表与 proposal，警告和错误遵循统一 JSON 诊断规则

          - **未带 JSON 的审阅请求**

            - 用户运行 `xirang show sample --editor`
            - 非零退出并说明 `--editor` 须与 `--json` 一同使用，stdout 不输出 proposal

          - **审阅投影不改变持久状态**

            - 用户或插件请求审阅投影
            - Semantic Model、Change 与 Plan 文件保持不变
            - CLI 不创建审阅 artifact 或临时文件
      - name: 写回 Neovim 的目标模型微调
        body: |-
          CLI 将 Neovim 提交的完整 Expected Semantic Model 文件文本转换为对应 Change 的语义差量。只应用 Element Declaration 的 `definition` 与其 Contract 中 Section 的变化。忽略其他声明字段和其他实体的编辑，在结构化结果中逐项列出。保留同一源文件中未受支持编辑影响的既有条目，不得用投影原文直接覆盖 Delta 文件，也不得修改当前 Semantic Model。

          写回前，CLI 根据候选 Delta 完整编译并校验 Change。只有校验通过后，才可原子替换对应的 Delta 源文件。输入、解析、语义校验或写入失败时，原 Delta 文件保持不变，并返回结构化诊断。写回不执行并发版本冲突检查；多个成功写入以最后一次写入的受支持目标内容为准。

          - 只修改 `definition` 时，写入完整的 `MODIFIED` 声明，`identity`、`title`、`kind`、`parent` 等字段仍以原目标为准。
          - 同名 Section 的正文或示例改变（包括部分删除）时写入 `MODIFIED`。新增或删除整个 Section 时，分别写入 `ADDED` 或 `REMOVED`。改名表示为移除旧标题并新增完整的新 Section。
          - 同时修改支持和不支持的内容时，只应用前者并逐项报告后者。不涉及受支持的语义变化时，不改写文件，仍报告忽略项，返回 `changed: false`。
          - 候选无法形成完整有效的目标模型或替换中断时，原文件逐字节不变，不留下可解析为活动差量的部分内容。

          CLI 将源文件标识解析到指定 Change 目录下的受控源文件。Windows、macOS 和 Linux 上的路径分隔符差异不影响目录包含关系的判定及文件定位结果。

          写回成功以 0 退出。JSON 成功时 `data` 为 `{change, source, changed, ignored}`：`changed` 表示本次是否实际改写 Delta 源文件，`ignored` 为 `{scope, name, reason}` 列表，`scope` 取 `field`（被忽略的 Declaration 字段）或 `source`（整个非 Element 源文件的编辑），无忽略项时为空列表。默认文本在没有忽略项时静默，有忽略项时逐条列出。失败非零退出并通过相应模式交付诊断，原有原子写入及无效输入保护保持。
      - name: 统一结果与诊断通道
        body: |-
          一次性命令按单次调用交付结果，退出码 0 表示调用成功，非零表示调用失败，保留各命令的退出码分类。业务对象是否有效、就绪或本次已变更，按命令结果判断。默认模式以 stdout 提供请求数据和必要结果，以 stderr 提供诊断及必要引导；无结果、无诊断且无需引导时成功静默。默认输出足以直接完成对应工作流。

          **项目根。** 需要项目的命令只以当前工作目录为项目根。当前目录没有 `.xirang/` 时，报 `PROJECT_DIRECTORY_MISSING` 并非零退出，不以默认值或空结果继续。若上级目录中存在 `.xirang/`，仅在诊断中提示最近的所在目录，不切换根。全局工具配置（`xirang config path`、`xirang config list`、`xirang config get`、`xirang config set`、`xirang config unset`、`xirang config reset`、`xirang config edit`）、`xirang setup`、`xirang completion`、`--help` 和 `--version` 不受此检查。Windows、macOS 和 Linux 的判定与提示一致。`xirang update` 只刷新当前项目根；可省略路径或传入 `.` 等规范化后仍为当前根的路径。显式路径指向其他目录时，在任何刷新前报 `ARGUMENT_INVALID`，提示切换到目标项目根后运行。

          **JSON 外层。** JSON 模式（支持的 `--json` 及等价 JSON 格式选项）将整个 stdout 编码为单个可直接解析的对象，CLI 诊断不另写 stderr。命令行中出现 `--json` 即按 JSON 模式交付，包括它位于需要取值的选项之后、参数解析失败或提前失败的情形；选项缺少取值时报 `ARGUMENT_INVALID`，不把 `--json` 当作取值。对象为 `{success, data?, diagnostics?, guidance?}`，不含版本标识：

          - `success` 为布尔值，当且仅当退出码为 0 时为 true。
          - 有业务结果时以 `data` 承载所请求的完整范围与类型，包括数组、标量和有效空集合；无结果时省略。不能以通用回执替代实际数据。
          - 有诊断时以 `diagnostics` 一次交付，无诊断时省略。
          - 命令随成功结果附带的追加指导（如 hook 点内容）以 `guidance` 交付，每项注明所属点与各来源内容，不放入 `data`。
          - 检查类命令（`xirang check`、`xirang arch check`、`xirang record check`、`xirang extensions check`、`xirang candidate check`）在 JSON 中按各自命令与模式在 `data` 中返回校验结论。批量 `xirang check` 返回 `total`、`passed` 和 `failed`；其余校验返回 `valid`，并按各自协议提供检查范围、计数或分项结果。校验不通过时非零退出，仍返回相应的汇总或 `valid: false` 及适用结果。没有 `data` 只表示调用本身未能完成。

          **信息分层。** 结果中的每类信息放在固定位置，同一字段名在同一命令中只有一种含义：

          | 性质 | 位置 |
          |---|---|
          | 当前或目标状态与内容 | `data` 中按对象组织，每段正文只出现一次 |
          | 变化 | `change`，只描述变化了什么，只有变化部分带 `before` |
          | 导航（parent、children 等） | `hierarchy`，注明依据（如 `basis: "expected"`），不表示变化 |
          | 实际生效范围与截断 | `scope`，以及 `result: {total, returned, limit, truncated}` |
          | 流程中的阻塞项（blocked、漂移、待办） | `data.blockers`，每项 `{code, message, ids?, owner}`，`owner` 由 code 确定 |
          | 调用本身的问题或使 `data` 不可靠的情况 | `diagnostics` |

          **用词。** 输出沿用模型源文件的词汇：对象类型为 `entity`，标识为 `identity`，需消歧时写作 `<entity>:<identity>`；`kind` 只表示 Element Kind 或 Relationship Kind；Section 标题为 `title`，计数为 `counts`。Relationship 一律以 `{source, kind, target}` 表达，文本写作 `source --kind--> target`，箭头为真实方向；反向遍历写作 `target <--kind-- source`；不得以控制字符或前缀拼接标识串。Delta 操作保持 `ADDED`、`MODIFIED`、`REMOVED`（选中而未改动的对象为 `UNCHANGED`），其他状态枚举用小写连字符形式。

          **缺失、截断与部分结果。** 集合字段恒在，没有内容时为空列表。对象内可存在但本次未输出的内容以 `included: false` 显式标明，不以字段缺失表达；由命令选项控制的整块输出（如逐文件路径、`--inventory` 清单）在未带选项时省略。截断的片段标明 `truncated` 与原长。调用失败时不得交付看似完整的数据；命令允许交付的可计算局部结果须显式标明不完整。给出待办或未完成项的汇总时同时给出这些项的 id。

          **诊断。** 每项诊断为 `{code, level, message, scope, affects?, suggestion?, cause?}`：

          - `code` 由统一的诊断码注册表显式管理，按“领域 + 对象 + 状况”构成（如 `CONFIG_VALUE_INVALID`），不使用 `COMMAND_ERROR` 等泛化代码；无法归类的意外异常使用 `INTERNAL_ERROR`。
          - `code` 表示发生的事实，`level`（`error`、`warning` 或 `info`）表示它对本次调用的影响；同一事实在不同命令中可以有不同 `level`。
          - `scope` 为 `{kind, ref, file?, line?}`，定位诊断所指对象与可靠位置。
          - `affects` 列出受影响的 `data` 路径。
          - `suggestion` 是可选的字符串。
          - 由同一根因引出的诊断以 `cause` 指向根因，不并列堆叠派生错误。
          - 修复模板路径与给 Agent 的修复提示在一次调用中只出现一次。

          **语言与写法。** 帮助、消息与诊断使用英文。消息说明实际问题与影响，不以内部实现名称代替问题描述。保留公开字段、配置键、命令、路径及排查所需的准确名称。遵循 `docs/cli-conventions.md` 的文本、对外命名以及命令与选项命名约定：命令组名是对象、子命令是动作；同一动作词、同名选项在各命令中含义相同；效果相同的写法只保留一种；不提供只有一个取值或等同默认行为的选项；名称说明其作用。

          **文本呈现。** 默认文本与 JSON 是同一数据的两种呈现，标签与 JSON 字段逐字对应，任一方不多出或缺少信息。首行说明结果是什么，有结论时同时给出结论。多行值缩进成块，不内嵌 JSON，不出现 YAML 锚点。诊断影响 `data` 时，stdout 末尾加一行 `# <N> <level>(s) affect <path> (see stderr)`；追加指导以分隔行标明不属于命令结果。

          查询返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新标识、委派上下文与 Candidate 的 `reviewDigest` 作为必要结果返回。完整 Contract、快照与审阅投影的请求范围完整保留，不自动摘要或截断。导出位置与补全脚本等必要结果按命令的实际交付职责返回。

          CLI 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate 的 `reviewDigest` 的精确内容绑定，不以输出精简移除这些机制。
      - name: 保持非交互输出简洁
        body: |-
          非交互调用 SHALL 不输出 spinner、加载进度、颜色装饰或成功装饰文本。真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留。显式请求详细信息时，输出 SHALL 仅展开该命令请求的范围，不因 --json 自动增加额外内容。

          JSON 模式 SHALL 在选择、确认、读取人工输入或启动交互式编辑器之前确定非交互策略，即使是 TTY 也不询问。缺少必要参数、确认或非交互输入时非零退出，指明缺项及取得授权后的合法重试方法，不执行待确认操作，不隐含同意或强制覆盖。命令约定的文件和管道负载不属于人工交互。默认模式按环境与命令选项决定是否交互。
      - name: 配置发现与只读检查
        body: |-
          CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

          只有 setup 创建项目配置。update 保留原文件，不按版本迁移或修复；不兼容输入须报告，不能静默当作未配置。必要配置引导不作为泛化成功装饰；默认在 stderr 提供，JSON 模式纳入 `diagnostics`。影响所请求数据的项目配置错误及普通加载警告 SHALL 在该条诊断中直接要求 Agent 在用户尚未决定时询问处理方式，不能以回退或检查结果代替授权；与本次请求无关的配置问题合并为一条 info 诊断，给出数量并指向 `xirang config check`。
      - name: 命令帮助
        body: |-
          CLI SHALL 统一通过目标命令的 `--help` 提供命令帮助：`xirang --help` 显示顶层命令，命令组的 `--help` 显示其子命令，具体命令的 `--help` 显示用法、选项与输入要求。顶层与各命令组 SHALL NOT 注册 `help` 子命令，也不提供 authoring 等专用帮助入口。

          命令帮助 SHALL 只说明如何调用命令及其接受的输入，包括 CLI 会校验的条件；SHALL NOT 包含 Agent 何时执行某项工作、如何处理用户裁定或失败后恢复等工作流程指导，这些由 skill 与 reference 交付。

          - 用户运行 `xirang help` 或 `xirang help authoring semantic-delta`：报告未知命令，非零退出。
          - 用户运行 `xirang arch --help`：列出 arch 的子命令，不含 `help` 子命令。
          - 用户运行 `xirang quality import --help`：显示用法、所需委派编号及导入条件。何时发起 Review、如何处理发现由工作指导说明。
      - name: 命令执行与使用隐私
        body: CLI SHALL 不提供命令使用遥测：不采集或发送使用事件（包括 PostHog 的 `command_executed`），不显示遥测提示，也不提供开启遥测的开关或可选集成。CLI 的运行与安装不依赖遥测模块或 PostHog SDK。该约束适用于全部命令，无论是否首次执行、是否在交互终端或是否设置环境变量。
      - name: Key Examples
        body: |-
          以下案例 SHALL 以命令本身的可观察结果判定输出、交互、使用隐私和格式诊断。

          #### 首次在交互终端投影

          用户全局配置不存在，未设置遥测退出选项，也非 CI。用户首次在交互终端对有效 Change 执行 `xirang expected`，得到正常投影；没有遥测提示，不生成匿名标识，不创建全局配置，不向 PostHog 发起 `command_executed` 请求。

          #### 定位与原文分开取得

          解析器只报告配置第 15 行附近出错时，CLI 保留该位置、原因、简短修复提示和模板获取方式。Agent 可按需查看第 10～20 行或完整文件。未闭合的 `hooks: [bad` 后的无关注释不充当错误来源。空文件或仅有空白时不虚构内容。Record 合并字段 decision 非法时不回显同一条目的无关 content。

          #### YAML 键的来源

          配置的 `context` 用 `&policy` 锚定两行正文 `PRIVATE` 和 `second line`，`hooks` 下写 `*policy : [one]`。文本和 JSON 均报告未知 hook，消息和 `repair.field` 均不包含所引正文。直接写 `bad.hook` 时保留该完整键段。Record 和模型中同类未知键遵循相同规则。

          #### 提交者保留写回输入

          Agent 提交 stdin 或 Neovim 发送写回草稿，非法字节导致解码失败时，诊断指明 stdin 和已有可靠位置，原有持久化数据不变。调用者可从所留副本或草稿修复后重试。一次性管道未留副本时由调用者重新生成输入。

          #### 无数据的写入

          保存合法配置或成功导入 Quality 意见，无警告且无需返回数据。默认两条流为空，JSON 的 stdout 仅为 `{"success":true}`，两者退出 0，均不重复已提交内容。

          #### 有效数据伴随配置警告

          配置只选 proseLanguage，值为中文，另有一个与之无关的不兼容字段。默认给出所选值，stderr 只有一条 info 指出另有 1 个配置问题并指向 `xirang config check`；JSON 一次交付 `success:true`、`data.proseLanguage` 为中文及该 info，退出 0。若 proseLanguage 自身取值非法而回退，则给出回退值、带 `affects: ["proseLanguage"]` 的 warning，stdout 末尾提示该警告影响 proseLanguage。

          #### 参数失败与连续调用

          命令带 --json 和未知选项，非零退出，stdout 只有一个 success 为 false、带具体错误与合法用法的对象。随后正常空查询成功，data 表示有效空集合，不带前一次诊断。

          #### 缺授权与合法输入

          在交互终端执行需要确认的 JSON 写入，未提供确认时不提示、不执行、返回失败。通过管道提交合法写回负载且授权齐备时正常处理，不等待人工输入。

          #### 带路径的诊断

          Windows 中含空格的项目路径与 Linux、macOS 对应路径上，制品格式错误均定位到实际来源和可用坐标，给出授权内修复与复检方向。路径经 JSON 解码后仍按命令约定可用。

          #### 在子目录运行

          项目根为 `/p`，用户在 `/p/src` 运行 `xirang config project --select proseLanguage`。命令非零退出，报 `PROJECT_DIRECTORY_MISSING` 并提示 `/p` 含有 `.xirang/`，不返回 `{}`。在 Windows 含空格路径下提示的目录同样正确。在任意目录运行 `xirang config path` 不受影响。

          #### 刷新限于当前项目

          项目 A 与 B 均已初始化。用户在 A 根执行 `xirang update` 或 `xirang update .` 时 SHALL 刷新 A；传入 B 的绝对或相对路径时 SHALL 非零退出，两个项目均不写入。Windows 含空格路径、macOS 和 Linux 遵循同一规则。`setup` 仍可显式指定目标。

          #### JSON 位于取值选项之后

          用户运行 `xirang config project --select --json`。stdout 为单个 `success: false` 对象，诊断为 `ARGUMENT_INVALID` 并指出 `--select` 缺少取值，不把 `--json` 当作字段路径。

          #### 检查类命令的 JSON 结论

          `xirang arch check --json` 在有效模型上返回 `success: true` 与 `data.valid: true`、检查范围及错误与警告计数；`xirang arch check --change demo` 按未知选项非零退出，Change 的校验由 `xirang check demo` 承担。

          #### 校验结果与入口名称

          对同一活动 Change，`xirang check demo --json` 返回校验结论，`xirang expected demo` 列出改动对象及计数；`check --change demo` 与 `check demo --preview` 按未知选项非零退出。顶层、`arch`、`candidate` 和 `record` 下的 `validate` 均按未知命令处理，不执行校验。`config check` 和 `extensions check` 仍各自校验原有范围。
      - name: 按现行格式诊断制品
        body: |-
          CLI SHALL 对其实际读取并解析的 Agent 编写制品、Record 和配置按当前格式处理，不转换旧格式、批量重写或推测意图。适用于 Change Plan、三分区 Delta、Semantic Model 与 Candidate 源、Decision Record、项目及工具配置的共享读取路径；单项、批量、状态、校验及写操作前置读取遇同一格式错误时同等交付。仅在解析或格式校验报错时，CLI SHALL 给出实际来源、原因、解析器已有的可靠位置、取得对应现行模板的方式及以下简短提示。诊断不内联完整模板，不另写 Expected 格式说明。

          项目配置按配置裁决规则处理。对其他可由 Agent 修复的制品，提示在授权内对照现行模板保留原意、修正并复检；意图无法可靠确定时先询问用户。

          CLI SHALL 保留已有的可靠行列、字段路径或字节偏移等定位信息。没有可靠位置时报告实际错误，不猜测字段或伪造位置。诊断无需推导或回显最小原文片段，不得泄露无关内容。YAML 诊断以解析器可确认的原始输入结构为界。直接书写的字段名保留原始键段。别名用作键时，消息和字段路径等只展示可核实的来源位置、别名或所属字段，不展开所引正文。受控写入附合法入口用法。文件原件按权限读取，受管 Record 提供受控原件读取。stdin 原文由提交者保留，CLI 无须回显、暂存或提供重取能力。解码失败不得用替换字符冒充原文，写入失败保持既有数据不变。

          CLI SHALL 统一维护与当前格式同源的模板，允许按需获取。无法可靠判定具体类型时，给出可选模板的获取途径，不声称已确定类型。未发生解析的纯列举不新增解析。成功、合法待办、单纯缺文件、权限、引用、上下文变化或业务门禁失败不附格式修复材料。CLI 生成的内部状态不属于 Agent 源制品，不开放对 Quality 等内部文件的手改权限。

          全局工具配置无法解析时，按所选模式明示问题、修复提示和全局 JSON 模板获取方式，读取时提供安全默认值，不把回退值写回损坏文件。项目 YAML 无法解析不返回伪造的有效值。
      - name: 诊断与下一步行动
        body: |-
          每条警告或错误在诊断本身说明发生的问题与已知影响。只有当这些信息不足以让使用者判断如何处理时，才通过 `suggestion` 提供必要的补充指导。默认文本与 JSON 表达相同的处置边界。

          能确定的制品格式问题引导在授权内修复并复检；缺少前提指出如何满足；缺少授权指出由谁确认及确认后如何继续；项目配置问题指向用户决定。保留业务专用修复信息与可靠定位，不虚构事实、不泄露无关正文、不授权绕过保护。诊断为判断提供依据，不替用户裁决或代替 Agent 判断进度。
      - name: Semantic Delta 制品标识
        body: CLI SHALL 以 semantic-delta 统一标识内置 Change 制品定义中的三分区语义差量制品；状态、依赖与 hook 点名使用同一标识。`xirang hooks --read semantic-delta.before` SHALL 取得该点内容；只读查询不改写模型、Change 或配置。
  element:collaboration-structure:
    declaration:
      identity: collaboration-structure
      kind: perspective
      parent: realization
      title: 协作结构
      definition: 协作结构是从协作角度组织 Realization 的 Perspective。它区分承担工作与决策的 Participants、维护意图与依据的 Decision Record 机制、提供操作的 Interaction Surfaces、注入知识的 Extensions 和存放本地交接资料的 Agent Exchange。落实工作的阶段与顺序由推进过程表达。
    sections:
      - name: 协作结构维度组织
        body: |-
          协作结构 SHALL 明确 Participants 的授权、判断与编排职责，Interaction Surfaces 的配置、呈现与确定性操作，以及 Extensions 在框架登记点提供的阶段知识。Agent Exchange 为同一 Change 的委派、交付与证据提供独立于 Git 的本地空间，实施及审查检出共享原始工作区的资料，归档后保留本地历史。

          [Decision Record 机制](element:decision-record-mechanism) 在多个阶段之间维持当前意图与确认依据。主体、Decision Record 机制、界面、扩展与交接资料各自完整描述其职责和边界。Agent role 可表达所承担活动的相关语义。协作结构和推进过程允许跨维度覆盖，双方均独立表达自身承诺。
  element:decision-record-operations:
    declaration:
      identity: decision-record-operations
      kind: capability
      parent: deterministic-operations
      title: Decision Record Operations
      definition: Decision Record Operations 是管理决策记录的确定性 CLI 能力。它按文件名管理记录，支持完整与选择读取、局部更新、受控修复、结构与上下文校验及 Change 绑定；意图裁决、语义判断、正式归档与模型提升各有其责任方。
    sections:
      - name: Scope and Non-goals
        body: Record 操作 SHALL 以受管文件名管理 Change 和 Build 的独立非空记录，提供局部更新、确定性校验、绑定及受控格式修复，不作用户意图判断、语义覆盖、归档或提升。
      - name: Business Logic
        body: |-
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法且与目录中的名称完全一致（包括大小写）的文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          `xirang record` 的所有操作都以 `.xirang/records/` 内的文件名作为记录唯一标识，不引入记录修订号。`xirang record list` 只从该目录发现记录。记录发现不探查 Change 目录，其他位置的遗留文件或目录不影响记录操作。CLI SHALL 保留格式化和结构化编辑能力；合法文件可由用户直接编写或编辑，读取时按当前内容校验，不依赖只有 CLI 才能更新的记录版本字段。CLI SHALL NOT 提供 consume、`record coverage` 或其兼容入口。Change 和 Build 均无需逐条提交原子细节的位置与摘录，不生成或核验 Record 覆盖文件、覆盖指纹或覆盖状态。

          Build 与 Change SHALL 使用独立的非空记录实例。条目 SHALL 显式包含 identity、nature、decision、content，结构只承载已确认目标；缺失状态不得默认 accepted，无法解析的格式须报错并保留文件，不自动迁移、删除或创建兼容副本。CLI SHALL 保留内部模型基准供 drift 检查，不将其作为普通命令回执。

          **相关范围。** 一份记录的相关上下文 SHALL 由记录显式声明的对象（`relatedIdentities` 与 `structure` 引用的对象）、这些对象的直接 parent 与所属 Kind，以及与这些对象直接相连的 Relationship 及其 Relationship Kind 组成，不沿 Relationship 继续向外递归。drift 判定只比较保存基准与当前模型在当前相关范围内的对象：范围内对象有变化为 `relevant`，阻止复用旧检查结论；范围内无变化而模型其他部分变化为 `unrelated`，照常报告但不阻塞；均无变化为 `none`。以较宽旧范围保存的基准中，当前范围以外的对象不参与 `relevant` 判定。

          CLI 对活动 Record 的写操作（包含归档移动与 Candidate 成功后的条件清理）SHALL 共用互斥保护，竞争操作不得覆盖已成功的绑定或修订；竞争无法取得写权限时报告冲突、保持现有记录。操作结束后释放锁失败 SHALL 单独报告清理警告，不替换成功结果或原操作失败诊断；未能清理的锁继续阻止新的 CLI 写操作，直到确认没有写入者后清理。并发保证只适用于 Xirang CLI 操作，不处理外部编辑器或其他非 CLI 进程并发原地写入。

          Record 命令 SHALL 遵循 CLI 的结果与诊断通道：查询返回所请求的数据，无必要结果且无诊断的成功操作默认静默，JSON 仅返回 `{"success":true}`。以下静默均指默认模式，JSON 将必要结果放入 `data`，诊断放入 `diagnostics`。普通输出 SHALL 不暴露内部内容指纹、重复摘要或完整 baseline。

          - list SHALL 返回以文件名为标识的索引，每项含 `context`（`build` 或 `change`）、`binding: {state, change?}`（`state` 为 `bound` 或 `unbound`，只有 `bound` 带 `change`）与按 decision 的条目计数 `entries: {accepted, excluded, pending}`；不返回条目正文或 baseline；空列表仍返回有效查询结果。文本每份记录一行，写明 context、绑定与条目计数。
          - create 在生成文件名时 SHALL 返回该名称；rename 的目标名称由调用方给出，成功无额外结果时静默。
          - show SHALL 返回请求范围的完整当前内容。
          - status SHALL 返回 `drift`（`none`、`unrelated` 或 `relevant`）、`blocking`（该漂移是否使 check 失败）与 `changed`：`changed.related` 列出相关范围内每个变化对象的 entity、identity（Relationship 为 `source`、`kind`、`target`）、`how`（`added`、`modified` 或 `removed`）及修改的字段；`changed.reached` 给出相关范围外变化对象的数量，`--reached` 时另列出这些对象。
          - check 是检查类命令：默认成功且无问题时静默；JSON 在 `data` 返回 `{filename, valid, checks}`，`checks` 分别给出 format、structure 与 drift 的结果；失败时非零退出，仍返回 `valid: false`、`checks` 与 `blockers`，不另加无信息的外层失败诊断。诊断以 `scope` 定位记录文件，`identity` 字段只用于模型对象。
          - update 默认成功静默；显式 --diff 返回本次差异。bind 与 discard 成功且无必要结果时静默。
          - 相关 drift SHALL 作为 check 的阻塞项报告，check 的相关门禁失败时非零退出；不回显整个记录。

          record update SHALL 接收本次变化：entries.upsert 的完整条目目标、entries.remove 的条目 identity、结构对象按语义 identity 的 upsert/withdraw 及 relatedIdentities 变化。未提及内容 SHALL 保持不变。结构 upsert SHALL 按字段合并：提供值替换，clear 中字段移除，未提供字段保留；parent: null 表示 Project Root。withdraw 表示撤回确认，removed: true 表示确认目标删除，两者不得混同。

          更新 SHALL 不要求 --source-version 或调用方记录修订号；CLI 校验当前输入、结构和上下文，Agent 按协议取得所需的用户确认与授权。默认模式成功且无诊断、没有显式请求结果时 SHALL 静默；--diff SHALL 返回本次条目和结构差异，不附整份记录或 baseline。

          record update --diff SHALL 返回确定性差异：条目按 identity 分为 added、modified（完整 before/after）、removed（完整旧内容）；nature 与 decision 的变化包含于相应内容。结构按语义 identity 分为 added、modified、withdrawn；modified 按字段区分已确认字段修改、新字段补充与字段清除，保留适用 before/after。

          --diff SHALL 同时提供相对当前模型的结构推导结果：新增、修改、删除或一致。record check --structure SHALL 按需提供这些结构比较，校验通过与失败时均提供；未请求时不提供。差异不代表自然语言冲突判断。

          create、update 与 check SHALL 对结构部分做确定性校验：Element Kind 与 Relationship Kind SHALL 存在于当前 Metamodel 或记录中未删除的 Kind；Element parent SHALL 解析到当前模型或记录中未删除的 Element，或按 Kind 规则为 Project Root；Relationship 两端 SHALL 解析到当前模型或记录中未删除的 Element；字段 SHALL 限于对应实体已声明的字段。已初始化工作区没有语义内容时，首次 Explore 可为首个 Change 创建、读取和更新 Decision Record，无须先 Build；与初始 Build 一样，结构引用只从记录自身解析。空基准可用于绑定；出现语义内容时须重判相关 drift，不能沿用旧依据。`record check` SHALL 同时报告格式、文件标识、显式上下文关联与模型变化，不推断自然语言冲突或完备性；相关上下文变化 SHALL 阻止复用旧检查结论。存在而损坏的模型 SHALL 报错。

          record show <filename> --entry <identity> SHALL 支持重复 --entry，返回文件名、`partial: true`、所选条目 identity 列表 `selected`、记录的条目总数 `totalEntries` 与每个所选条目的完整 identity、nature、decision、content，不附无关条目、完整 baseline 或内部指纹。未知条目 SHALL 报错，不静默省略；不提供 --entry 时 SHALL 返回完整当前设计条目、structure、context 与相关元信息，读取不修改文件。

          `xirang record bind <filename> --change "<name>"` SHALL 将一份 Change-context Record 绑定到显式指定的活动 Change，不从 cwd 猜测目标，也不读取或修改该 Change 的制品。一份 Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定 SHALL 只记录归属，保留其余文件字节（包含注释与换行），不复制、移动或归档 Record，不检查覆盖，Record 保持活动并可继续 update。成功且无必要结果时静默。

          **记录格式与模板。** 创建、完整读取和仅读取绑定信息时，按 [Decision Record](element:decision-record) 的文件头约束校验类型及字段，出现未声明的字段即报告格式错误。不将旧格式作为当前记录读取或自动转换。格式不符时，按 [CLI 的格式诊断规则](element:cli) 指出错误并保留原件。诊断对本次调用的影响由实际入口决定。模板由当前格式定义生成，按实际出错的输入选择：完整文件用 `record.md`，创建输入用 `record-create.yaml`，更新补丁用 `record-update.yaml`。经其他命令读取时，完整记录的错误仍指向完整文件模板。文本诊断给出模板路径，JSON 诊断的 `repair.templatePath` 指向同一文件。路径从实际安装位置解析，在 Windows、macOS 和 Linux 上均能直接定位对应模板。

          **格式修复。** 只对不能按当前格式读取的原记录提供 `xirang record repair <filename>`。格式失败时交付来源、原因、已有可靠位置、模板获取方式、简短修复提示及命令用法。此入口允许取得原件及其摘要，无法解码时可取得原始字节。通过 stdin 提交的候选由调用者保留。正常回执不附修复材料。Agent 按权限提交完整候选而非增量补丁。CLI SHALL 在共同写锁内核对自取得原文以来文件未变，验证文件标识、上下文、格式、非空、结构引用及可核实的绑定、原确认内容、决策和历史基准一致，校验通过才在同目录原子替换。修复不自动刷新基准或接受 drift，不绕过普通更新的确认授权。无法机械判定的原意由 Agent 对照原文与用户裁定核实。普通设计变动仍走 update。

          非空 pending 条目足以建档；条目与结构均空则拒绝。不以 .xirang/framing/ 发现记录或提供兼容别名。

          JSON 模式下，需要完整记录、补丁或修复输入时，SHALL 接受命令支持的文件或管道负载；没有可读负载且只连接交互终端时直接报告缺失，不等候人工填写，不创建或改写记录。

          对既有 Decision Record 的 `structure.elementKinds`，CLI SHALL 兼容读取并保留原 `contractFormat` 键值，新记录不写入。历史基准保留原始内容。比较上下文及确认结构时只忽略该退役字段，仍核对其他有效字段；其他未知结构字段仍按记录协议拒绝。
      - name: Edge Cases and Exception Handling
        body: 路径越界、名称不完全匹配、符号链接、未知操作、未知条目、无效结构、竞争或写入失败 SHALL 报错，不写目标或覆盖新内容。文件变化时据新内容重判；无法确定确认状态、绑定或历史基准时保留原件，交用户补足，不能以当前模型重建历史。未绑定可绑定，重复绑定同一 Change 幂等；另绑、非活动目标或 Build 绑定失败。合法记录仍可由用户编辑，Agent 仅用 CLI。改名保留内容标识与绑定，discard 后解除归属；绑定目标已失不阻止改名或丢弃。合法无模型可作空基准，损坏模型不可；锁清理失败的警告不取代操作结果。
      - name: Key Examples
        body: |-
          以下场景 SHALL 以 Decision Record Operations 的实际输入与结果判定。

          #### 保留绑定与历史

          绑定 C 的 r.md 中有 accepted 与 pending，基准为 M0，现模型 M1。格式损坏后完整候选恢复表达，仍绑定 C、状态不变且仍按 M0 判断变化；候选引用不存在的 Kind 时拒绝，文件不变。

          #### 陈旧候选

          读取坏文件后另一人改写同名记录，旧候选被拒绝；无法辨认原决定时不写 accepted，等待用户裁定。

          #### 跨平台隔离

          Windows、macOS、Linux 上同名大小写不符、受管祖先或文件为链接均不得跟随写入；合法 Windows 路径输出项目相对 POSIX 表示。

          #### 局部更新与绑定

          18 条中改一条再增一条，其他 17 条保持；D 仅补 definition 保留 parent、kind，--diff 表达补充。选择 A、C 只返回二者。首次绑定 C 成功，再绑定 C 不改内容，改绑 D 失败。

          #### 受管写入与额外诊断

          通过管道提交合法 update，无差异请求且无问题时 JSON 仅返回成功；显式 --diff 时 data 为本次差异。若成功写入后释放锁失败，保留成功与已有结果，诊断单独说明锁及安全处置。

          #### 保真与有效字段

          既有 Kind 结构含 `contractFormat`，读取、更新别的条目、绑定和校验成功，原值保留。仅此字段退役不报漂移；若 `contract` 也变化，仍报告真实漂移。Expected 与 Build Candidate 无此字段均不因此失败，其他确认字段冲突仍阻止通过。

          #### 相关范围与漂移

          记录 r.md 声明 `relatedIdentities: [a]`，a 的 parent 为 p，a 与 b 之间有一条 `consumes` 关系，b 与 c 之间另有一条关系。修改 a 的 definition 或 p 的 definition 时 `drift` 为 `relevant`、`blocking: true`，`changed.related` 列出该对象与 `definition` 字段；只修改 c 时为 `unrelated`、`blocking: false`，`changed.reached.count` 为 1，`record check` 通过。r.md 的旧基准按原先递归范围保存了 c，仍只按当前范围判定。

          #### 列表显式表达绑定

          r.md 绑定 C 且含 2 条 accepted、1 条 pending，s.md 未绑定。`record list --json` 中 r.md 为 `binding: {state: "bound", change: "C"}`、`entries: {accepted: 2, excluded: 0, pending: 1}`，s.md 为 `binding: {state: "unbound"}`。

          #### 读取的记录和提交的补丁格式不同

          已有记录的文件头是 `entity: confirmed-design-record`。在 Windows 上将 CLI 安装在含空格的目录中，运行 `xirang record show r.md` 或通过 Change 检查读取该文件头，均报告格式错误，原件不变。诊断给出的路径能打开该安装的 `record.md`，其中声明 `entity: decision-record`。即使提交了合法补丁，更新时读到上述错误的原件仍指向 `record.md`。若原记录合法而 `xirang record update r.md` 提交的补丁格式错误，则指向 `record-update.yaml`；`xirang record create new.md` 的创建输入格式错误则指向 `record-create.yaml`。

          #### 记录发现与文件头校验

          Windows、macOS 或 Linux 项目中，`.xirang/records/` 只有合法的 `r.md`，`.xirang/changes/` 下另有 `.explore-old.md` 和 `.explore-draft/`。`xirang record list` 仅列出 `r.md`，不因另外两项产生警告或错误，也不改动它们。

          若在 `r.md` 的文件头加入 `explorationId`、`slug` 或两者，`xirang record show r.md` 报告格式错误并指向 `record.md`，原件不变。仅读取绑定信息时该文件头同样无效。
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

            - 记录关联的 current Semantic Model 上下文发生变化
            - 重查相关设计和授权，区分预期模型演进与未解决矛盾，而非直接丢弃记录或接受新状态。
      - name: 确认适用设计
        body: |-
          Agent 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口按共享决策分级处理：项目证据或实验能得出的事实先查证或实验，仍不清楚才询问；能从用户已表达的偏好和要求（含最初请求）、已确认约束或常见做法明确得出的默认值由 Agent 自定，并在下一次回复中连同依据呈现，可批量呈现；需要用户裁决的事项说明当前理解和疑点并给出推荐，一次一问并等待。用户已表达的内容不重复询问，不采用固定问卷。

          Design Exploration 主动发现需要用户选择的决策点，通过一次一问、方案比较与必要的分段确认，确认行为、Element 的 Contract、实现方案、数据流、技术、验收标准、风险及其他必要设计维度。结合项目性质、既有实践、技术约束与失败后果，将适用项目要求（包括宽泛的质量目标）具体化为相称的保障方案、可观察结果与判定依据。主动提出影响预期行为的异常结果、边界与竞争事件，包括适用的时间起点或容差。能合理确定的细节按依据补全；实质取舍及依据之外的保障说明后果、给出推荐及理由并等待用户裁决。推荐与未选方案不得当作已确认决定。关键条件、动作与可观察验收结果随设计确认，不能仅确认测试工具或技术方案名称；完整的 Section（包括示例）与任务由 Propose 编写。

          - **多个实现方案符合目标语义**

            - 多个方案具有不同权衡
            - Design Exploration 比较方案并请求用户选择

          需要实践求证的可行性问题交 Experimenter 设计并执行实验，在 Explore 内取得结果再确认相关方案；需要反复尝试或会产生大量输出的实验必须委派，Agent 只取回结论与证据文件路径。需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。实验事实与用户决策分开记录。

          Agent 在推荐或采纳方案前，依据相关证据分别判断方案在预期使用场景下能否满足用户实际需要（Validation）、在适用约束下是否可行，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。决定改变时，按 [Decision Record 机制](element:decision-record-mechanism) 复核受影响的结论，最迟在再次使用或交接前完成。

          可行性判断使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，须在确认依赖设计前委派 Experimenter 设计并执行最小判别实验。局部证据用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          在判断具体路线之前先评估改变本身的价值与适当范围。区分问题成立、改进值得、路线可行有效且成本合理三种判断。关键依据变化时重新评估并说明理由，明确的情形无需固定问卷或额外批准。
      - name: 形成不持久化的 Design Summary
        body: |-
          独立探索的适用设计已确认、必要可行性实验已完成时，在会话中形成 Design Summary。依据 [Decision Record 机制](element:decision-record-mechanism) 核对当前完整记录及其状态，解决内部冲突、与拟议设计的冲突及影响目标的待决事项。用户确认即授权相应记录更新，保存后核对差异。影响交接的冲突或实质性决定未解决时，不能交付设计。

          裁决变化时，依赖旧裁决的结论立即失效，即使已呈现 Design Summary 也须在再次使用或交接前复核。返回探索时按实际疑问核对受影响设计，及时记录用户确认；必要可行性结论、条件、边界与验收结果确定，相关冲突已解决，即可交回，无需独立总结。
      - name: 设计自查与忠实交接
        body: |-
          交接前用适用的边界条件或竞争事件序列检查机制、不变量、时序与失败行为。已确认设计能确定答案的表达或推导错误由 Agent 直接修正。新增或改变决定时按共享决策分级处理，属于用户裁决的先询问。排除或延后范围内行为须获用户同意，不能把当前必需的决定留给 Propose。

          Design Summary 保留已确认的行为、范围、决策和理由，包括条件、数值、例外、时序和关键验收结果。区分用户确认、Agent 推导、建议、未选方案、未决事项与用户明确排除的范围。只在会话呈现，不复制记录、不携带内容指纹、不另建永久台账。Propose 仍可在成文时发现新的缺口。
      - name: Key Examples
        body: |-
          设计讨论 SHALL 把适用的抽象要求落到具体风险、方案和可观察结果，区分既有要求与待选能力。

          #### 高可靠性项目中的保存

          项目要求“本项目对可靠性有很高的要求。”用户讨论保存功能时没有重述。无论该要求来自本环节适用的 Hook 还是其他适用项目依据，Agent 都主动分析可能的数据损失、失败后保留的状态和相称的保护与验证方式，明确如何观察保存成功与失败的结果。仅凭这句要求不能断定必须支持跨进程崩溃恢复；认为值得提供时说明取舍，请用户决定。
      - name: 使用当前 Decision Record 的完整内容
        body: |-
          Design Exploration SHALL 在开始、恢复和准备输出 Summary 时读取存在的完整当前记录，联合 Semantic Model、项目证据与实验结果使用当前设计，区分 pending、accepted 与 excluded；只将已采纳规范内容作为确认依据，不得仅依赖最近对话或记录摘要。无记录时 SHALL 直接按通常流程探索。

          - **恢复已有记录的探索**

            - 已有记录而对话中仅剩部分上下文
            - 通过 CLI 读取完整当前记录后继续，保留未出现在最近对话中的确认。

          - **没有记录时正常继续**

            - 记录不存在
            - 基于模型与项目证据自审设计，不要求建立空记录。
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
  element:element-declaration:
    declaration:
      identity: element-declaration
      kind: element
      parent: hierarchical-elements
      title: Element Declaration
      definition: Element Declaration 定义 Element 在 Semantic Model 中的稳定结构标识与完整概念语义；它以 identity、kind、parent、title 和 definition 声明该 Element 是什么、为何独立存在及其抽象边界，但不承载属于 Element Contract 的职责、保证、约束或行为。
    sections:
      - name: 由 Frontmatter 承载
        body: |-
          Element Declaration SHALL 由 Element Markdown 单元的 frontmatter 承载。

          - **解析 Element 单元**

            - CLI 加载一个 Element Markdown 单元
            - 它从 frontmatter 读取 Declaration
      - name: 声明稳定 Element Identity
        body: |-
          Element Declaration SHALL 声明稳定 `identity`；Element 改变 Kind、Definition 或层级位置时该 identity SHALL 继续指向同一 Element。

          - **Element 改变位置**

            - 一个 Element 移动到新的父 Element
            - Element identity 保持不变
      - name: 声明 Element Kind
        body: |-
          Element Declaration SHALL 以 `kind` 引用 Metamodel 声明的 Element Kind。

          - **验证 Element Kind**

            - Declaration 引用一个 Kind
            - 该 Kind 在 Metamodel 中存在
      - name: 声明作者表述
        body: |-
          Element Declaration SHALL 声明 `title` 与作者定义的非空 `definition`；Definition SHALL 在本层说明概念的本质属性、独立存在的理由和边界，使读者只读定义就能理解其他地方对该概念的引用。仅在界定概念所必需时说明例外、特殊情形及与父、子、兄弟的区别。

          - **查询 Element**

            - CLI 或 Agent 查询一个 Element
            - Declaration 返回完整 title 与 Definition，使其无需从 Contract 或实现反推该 Element 的概念内涵和边界
      - name: 声明层级位置
        body: |-
          Element Declaration SHALL 以引用 Element identity 的 `parent` 声明层级位置；Project Root SHALL 使用 `parent: null`。

          - **声明非根 Element**

            - Element 不是 Project Root
            - parent 引用其直接父 Element identity
      - name: 保持 Definition 为稳定概念语义
        body: |-
          Definition SHALL 描述 Element 的稳定目标概念，SHALL NOT 包含规范义务、示例、验收条件、实现路径、代码结构、Change 动机或历史，也 SHALL NOT 通过机械拼接相邻 Elements 的 Definitions 形成。

          - **编写 Element Definition**

            - Agent 创建或修改一个 Element Declaration
            - Definition 只表达该 Element 的概念内涵和边界，规范性承诺仍由 Element Contract 表达
      - name: 只持久化 Definition
        body: |-
          Element Declaration SHALL 只以 `definition` 持久化作者概念表述，SHALL NOT 持久化 `summary` 或任何 Definition excerpt。

          - **加载 Legacy Declaration**

            - 当前 Semantic Model、Candidate 或活动 Change 中的 Element Declaration 使用 `summary`
            - CLI 返回明确的 legacy field error，且不静默忽略、回退或改写该字段
  element:expected-command:
    declaration:
      identity: expected-command
      kind: capability
      parent: deterministic-operations
      title: Expected Command
      definition: Expected Command 定义 `xirang expected` 对活动 Change 的 Expected Semantic Model 的只读投影：默认只输出改动索引，按显式 identity 或显式 `--all` 输出期望状态内容，并以相对当前模型的 diff 呈现改动部分；显式 `--export` 把完整模型的快照写入项目外的目录。它不写入项目文件、不修改模型或 Change，也不替代 `check` 的校验。
    sections:
      - name: Scope and Non-goals
        body: "`xirang expected` SHALL 投影指定活动 Change 的 Expected Semantic Model，不修改项目、模型或 Change，也不替代校验。只有显式导出才持久化结果，且只写入项目外的目录。"
      - name: Business Logic
        body: |-
          `xirang expected <change> [identities...] [--all] [--export <directory>] [--json]` SHALL 使用与 `check` 相同的编译器，对照 current Semantic Model 编译完整目标后投影。已初始化且无语义内容时使用有效空基准。

          **改动索引。** 未给 identity，也未带 `--all` 或 `--export` 时，命令 SHALL 只输出改动索引，不输出任何 Declaration、Contract 或 Kind 正文。文本首行写明 `Expected changes — <change>` 及图例（`+` added、`~` modified、`-` removed，不含正文），随后每个被改动对象一块：

          - 首行为操作标记、entity 与 identity
          - Element 另起一行写 `declaration:` 及被改动的 Declaration 字段名，声明未变时写 `unchanged`；父节点有变化时再写一行：新增为 `+ parent: <新父节点>`，移除为 `- parent: <原父节点>`，改挂为 `~ parent: <原父节点> -> <新父节点>`；然后逐行列出被改动 Section 的标记与标题
          - Relationship 写作 `source --kind--> target` 及操作标记；Relationship 的标识即其全部内容，索引中已完整

          JSON 的 `data` 为 `{change, counts, objects}`。每个对象含 `entity`、`identity`、`operation`，Element 另含 `change: {declaration: [字段名], parent: {before, after}, sections: [{title, operation}]}`，Element Kind 另含 `change: {fields: [字段名]}`；Relationship 对象为 `{entity: "relationship", operation, source, kind, target}`。Element 只改 Section 时 `operation` 为 `MODIFIED` 且 `change.declaration` 为空列表；`MODIFIED` 对象的 `change` SHALL 不为空。`change.parent` 只在父节点有变化时出现，新增只带 `after`，移除只带 `before`；根元素的父节点在 JSON 中为 `null`，在文本中写作 `(none)`。

          索引 SHALL 给出对象级计数：JSON 的 `counts` 为 `{objects, ADDED, MODIFIED, REMOVED, parentChanges}`，文本在图例后一行写 `counts: objects=<n> ADDED=<n> MODIFIED=<n> REMOVED=<n> parentChanges=<n>`。`parentChanges` 统计新增、移除和改挂的 Element，为 0 时也写出，表示层级没有变化；有无改动以对象列表是否为空判断。Delta 为空（包括只有 `.delta-noop` 标记）时，文本输出全零计数与 `No change entries.`，JSON 的 `data.objects` 为空数组且计数均为 0，均以零退出。

          **详情。** 给出一个或多个 identity 时，命令 SHALL 只输出这些对象，按参数顺序呈现；`--all` SHALL 依次输出索引中的全部对象。参数可以是 Element、Element Kind 或 Relationship Kind 的 identity；Relationship 不作为参数，其完整内容已在索引中，`--all` 中仍以三元组与操作呈现。所选对象未被 Delta 改动时 `operation` 为 `UNCHANGED`，输出其期望状态的完整内容。详情 SHALL 保留索引中的全部字段且含义不变，另加三部分：

          - `target`：期望状态。Element 为 Declaration（kind、parent、title、definition）与按期望顺序的全部 Section；Element Kind 为其期望声明。每段正文只出现一次。按 identity 读取时每个 Section 给出全文；`--all` 时未改动 Section 写作 `{title, operation: "UNCHANGED", included: false}`，不输出正文。
          - `change` 中的 `before`：只为 MODIFIED 与 REMOVED 的 Section、字段给出当前原文；ADDED 与未改动部分不带 `before`。
          - `hierarchy`：`{basis: "expected", parent, children: [{identity, membership}]}`，表示 Expected Semantic Model 中的位置，不表示变化。`membership` 取 `added`（期望中新归入该父节点）、`removed`（当前在该父节点下、期望中已不在）或 `unchanged`，与子元素自身的对象级 `operation` 无关。

          文本详情以 `## <标记> <entity> <identity>` 开头，Element 首行注明声明是否改动；随后一行 `hierarchy (expected model; not changes): parent=<parent>; children=<列表>`，子项以 `(+)`、`(-)` 标出归属变化。MODIFIED 的字段与 Section 以带完整上下文的 unified diff 呈现，未变行只出现一次，`-` 行为当前内容、`+` 行为期望内容；ADDED 给出全文；未改动 Section 给出全文或在 `--all` 下只列标题；REMOVED Section 列在期望 Section 之后，以 `-` 行给出当前原文。每个 Section 只有一行标题。REMOVED Element SHALL 以 `-` 行给出其当前 Declaration 与 Contract；Element Kind 的 MODIFIED 部分以 diff 呈现，REMOVED 以 `-` 行给出当前内容。

          **导出。** `--export <directory>` SHALL 把完整的 Expected Semantic Model 写成快照，供调用方用任意工具检索。快照按 `metamodel/`、`elements/`、`relationships/` 三个分区组织，文件格式与 `.xirang/model/` 相同：包含未改动的对象与 Section，不含本次移除的对象和改动前的内容，也不写出没有语义的未知顶层键。快照不随 Semantic Delta 更新。

          目录由调用方指定，相对路径按当前目录解析；不存在时连同缺少的上级目录一并创建，已存在时必须为空。它 SHALL 位于当前检出的项目根之外，按解析符号链接后的实际位置判断。Windows、macOS 与 Linux 采用同一规则，Windows 上与项目处于不同盘符即为项目外。命令 SHALL 在编译和目录检查都通过后才开始写入。导出以调用方保持目标目录及其上级路径稳定为前提，不保证抵御其他进程并发替换目录。

          成功时文本首行写明 `Expected Semantic Model — <change>`，下一行写 `directory: <绝对路径>`；JSON 的 `data` 为 `{change, directory}`，`directory` 同为绝对路径。只有命令成功才表示快照完整。

          JSON 以当前原文与期望全文表达改动，不内嵌 diff 文本。文本输出中的差异 SHALL 按字段与 Section 的原值比较，不在比较前裁剪或规范化空白：当前值与期望值不同（包括仅末尾空白不同）时出现对应的 `-`/`+` 行，期望值保留其末尾空白。命令帮助只说明调用方式与参数：`<change>`、`[identities...]`、`--all`、`--export` 与 `--json`；shell 补全 SHALL 对 `<change>` 位置参数补全活动 Change。
      - name: Edge Cases and Exception Handling
        body: |-
          Delta 记法、operation、identity 冲突、目标校验错误或 current Semantic Model 损坏时 SHALL 非零退出，按所选模式提供诊断，不输出期望内容或索引。Change 不存在或非活动时同样失败并给出可用 Change。identity、`--all` 与 `--export` 两两互斥。同时存在多种同名实体时在诊断的结构化字段中列出候选，要求 `<entity>:<identity>` 限定。当前与 Expected Semantic Model 均无该对象时指出 identity，并给出存在的相近 identity。这些选择错误均非零退出，不返回其他对象的部分结果。

          导出目录位于项目内、非空、不是目录或无法访问时 SHALL 非零退出，指出该目录和原因，不写入任何文件。发现导出路径已被替换时停止并报错。写入中途失败时非零退出，按本次创建的清单逐一移除文件和目录，不触及其他内容；未能移除的，在诊断中指出路径。进程被强制终止时可能留下不完整内容，不作为成功结果；该目录非空时不能直接再次用于导出。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 空基准的首个 Change

          - 已 setup、current Semantic Model 没有语义内容，活动 Change 含根 Kind 与唯一根
          - 命令输出该 Change 的索引；按 identity 读取时给出期望内容，全部操作为 ADDED

          #### 无效 Change

          - Delta 中同一 identity 同时 ADDED 与 REMOVED
          - 非零退出，默认 stderr 报告冲突且 stdout 为空；JSON 的 diagnostics 报告冲突，不含目标数据

          #### 索引不含正文

          - Change 修改 `arch-search` 的 definition，新增 `test-entity` 及其两个 Section，移除一条 Relationship
          - 索引列出 `arch-search` 的 Declaration MODIFIED（definition），`test-entity` ADDED 及 `+` 标记的两个 Section 标题，以及被移除 Relationship 的完整三元组；不出现任何 definition 或 Section 正文

          #### 空 Delta 的索引

          - Change 只有 `.delta-noop` 标记
          - 文本输出 `No change entries.`，`--json` 输出 `data.objects: []`，计数均为 0，均以零退出

          #### MODIFIED Section 的 diff

          - 某 Element 的 Business Logic 被修改一行，其余 Section 未改动
          - 输出中 Business Logic 标为 MODIFIED，仅该行以 `-`/`+` 成对出现，其余行只出现一次；其他 Section 给出全文并标明未改动

          #### 跨类型同名

          - `test-references` 同时是 Element 与 Relationship Kind 的 identity
          - 只给 `test-references` 时报告歧义并列出 `element:test-references` 与 `relationship-kind:test-references`，非零退出

          #### 仅末尾空白改变的字段

          - Change 只在某 Element 多行 definition 的末行、或某 Element title 末尾增加两个空格
          - 文本输出对该字段给出 `-` 当前行与 `+` 期望行，期望行保留两个末尾空格；JSON 中 `change` 的 `before` 与 `target` 中的期望值同样不同

          #### 只改 Section 的 Element

          - Change 只修改 `cli` 的一个 Section，Declaration 不变
          - 索引中 `cli` 为 `MODIFIED`，文本写 `declaration: unchanged` 并以 `~` 列出该 Section，没有 `parent` 行，`parentChanges` 为 0；JSON 的 `change.declaration` 为空列表，`change.sections` 只含该 Section

          #### 导航不是变化

          - Change 新增 `test-entity` 挂在 `cli` 下，并把 `cli` 的另一个子元素改挂到别处；`cli` 其余子元素未变
          - 读取 `cli` 时 `hierarchy.children` 列出期望中的全部子元素与被移出的子元素：`test-entity` 为 `membership: added`，被改挂的子元素为 `membership: removed`，其余为 `unchanged`；文本以 `(+)`、`(-)` 标出
          - 未变化的子元素不出现在 `change` 中

          #### --all 只列未改动 Section 的标题

          - 某 Element 有 15 个 Section，Change 只修改其中 1 个
          - `--all --json` 中该 Element 的 `target.sections` 含 15 项，14 个未改动项为 `included: false` 且无正文，被修改项有期望全文，`change.sections` 中该项带 `before`
          - 按该 identity 读取时 15 个 Section 均给出全文，每段正文只出现一次

          #### 父节点变化

          - Change 把 `change-sync` 从 `change-closure` 改挂到 `archive`，在 `decision-record-mechanism` 下新增 `decision-record`，移除 `collaboration-structure` 下的 `design-record`；其他 Element 的父节点不变
          - 索引在三者之下依次写出 `~ parent: change-closure -> archive`、`+ parent: decision-record-mechanism`、`- parent: collaboration-structure`，`parentChanges` 为 3
          - JSON 中三者的 `change.parent` 分别为 `{before: "change-closure", after: "archive"}`、`{after: "decision-record-mechanism"}`、`{before: "collaboration-structure"}`

          #### 导出包含未改动的内容

          - Change 只修改 `apply` 的一个 Section 并移除 `internal-agents`；`apply` 的其他 Section 和整个 `agent` 未改动
          - `xirang expected demo --export ../demo-model` 写出全部 Element、Kind 与 Relationship：`elements/agent.md` 和 `elements/apply.md` 都有完整正文，被修改的 Section 只有期望内容；没有 `elements/internal-agents.md`
          - 命令报告导出目录的绝对路径，项目内文件不变

          #### 拒绝项目内或非空的导出目录

          - 项目根为 `/work/app`，`/tmp/link` 是指向 `/work/app/docs` 的符号链接，`/tmp/used` 中已有一个文件
          - 分别导出到 `/work/app/out`、`/tmp/link/out` 和 `/tmp/used`，三次都非零退出；项目不变，原有文件保留，没有新增文件
          - Windows 上项目根为 `C:\work\app` 时，`C:\work\app\out` 被拒绝，不存在的 `D:\out` 可以导出

          #### 导出中途失败

          - 目录原本不存在，写出若干文件后磁盘空间不足
          - 命令非零退出并报告原因，已写出的文件和新建的目录都被移除，不报告导出成功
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
            - Explore 使用 `arch outline` 显式展开所需结构，必要时全部展开 Definitions、Relationships 与 Metamodel
            - 全部展开不是普通探索的默认入口

          在已初始化但没有语义内容的工作区，首次 Explore SHALL 接受普通模型查询返回的有效空结果，基于用户意图与授权项目证据识别拟建范围，按确认即记录，不要求先 Build。current Semantic Model 存在但无效时不得以空基准记录确认。
      - name: 一次一问并比较方案
        body: |-
          Explore 结合本次意图与适用项目要求完善设计，即使用户未重述既有要求。把抽象质量目标展开为相称的保障方案与可观察结果，主动识别影响行为的失败、边界、竞争事件与实现取舍，按共享决策分级处理。需要用户裁决的决策通过一次一问与方案比较推进，并由用户确认选择；Agent 给出推荐与可观察后果，不将推荐当作确认。可推导默认值由 Agent 自定，并在下一次回复中附依据呈现；事实先查证或实验。适用的关键验收结果随设计确认，完整制品留给 Propose。

          - **存在多个合理方案**

            - 不同方案具有不同权衡
            - Explore 比较方案并一次请求一个用户决策

          Agent 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口按上述决策分级澄清，先解决后续选择所依赖的术语分歧；询问时说明当前理解和疑点。用户已表达的偏好和要求（含最初请求）不重复询问，不采用固定问卷。

          Agent 在推荐或采纳方案前，独立判断方案的可行性及能否在约束下达成预期结果，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。决定改变时，按 [Decision Record 机制](element:decision-record-mechanism) 复核受影响的结论，最迟在再次使用或交接前完成。
      - name: 分段确认复杂变更设计
        body: |-
          对复杂变更，Explore SHALL 分段确认适用的行为、Element Contracts、implementation approach、data flow、technology、验收标准与风险。

          - **变更跨越多个设计维度**

            - 单次确认不足以审查设计
            - Explore 逐段呈现并确认适用维度
      - name: 确认窄变更最低设计集
        body: |-
          独立探索窄变更时，Explore SHALL 至少确认 问题、影响范围、方案与验收标准，包括如何判定目标达成。

          - **变更范围有限**

            - 完整复杂设计分段不适用
            - Explore 仍确认最低设计集
      - name: 不形成完整 Change
        body: |-
          Explore SHALL 在用户确认时通过 [Decision Record 机制](element:decision-record-mechanism) 记录适用范围和依据，完善设计，不提前编写完整 Change；整体设计接近完成后，由 Propose 组织并编写实际草稿。探索中后续发现可以使此前设计修订，记录按当前状态更新，避免每次反复都重写完整制品。Explore SHALL NOT 实现正式 Change。

          - 先确定的条件因后续发现改变：取得必要用户裁决后更新中间记录，未进入 Propose 时不展开完整 Delta、Plan。
      - name: 澄清 Element Definition 影响
        body: |-
          Explore SHALL 在概念内涵或范围变化时，澄清影响目标、范围或方案的重要选择，并在 Design Summary 中保留已确认的边界与 Definitions。Propose MAY 基于这些依据完成局部模型组织和完整目标 Definition；Explore 不以预先完成全部目标层级作为交接条件。

          用户确认的 Declaration 字段 SHALL 通过 Decision Record 机制写入结构部分，允许只含已确认字段；未确认字段不得标为已确认。仅改变规范行为时 SHALL NOT 制造 Declaration 变化。

          - **已确认意图足以支持组织**：目标、范围与方案已明确，尚需决定局部层级表达；Explore 可以交付已确认依据，由 Propose 完成具体组织。
          - **实质边界未决**：不同概念边界会改变目标、范围或方案；Explore 先取得用户选择，不把待裁决问题当作普通成文细节。
          - **部分确认的 Declaration**：用户已确认 parent 与 kind，definition 仍在讨论；立即记录已确认字段，后续按实际确认补充。
      - name: 形成不持久化的 Design Summary
        body: |-
          独立 Explore 在适用设计确认并完成边界、竞争与一致性自查后，只在会话中呈现 Design Summary。保留确认的条件、数值、例外、时序和关键验收结果，区分用户确认、Agent 推导、建议、未决事项和用户同意排除的范围。影响目标的实质性未决问题阻止交接，不能自行延期。依据确认意图和建模规则即可决定的局部组织不构成这类缺口。

          输出前按 [Decision Record 机制](element:decision-record-mechanism) 对照完整对话核实每项规范性确认。存在记录时，完整核对最新内容，调和冲突并复核受影响结论；部分记录不能证明后续确认均已覆盖。Design Summary 不复制记录、不携带内容指纹，也不另存为记录。用户明确豁免时说明豁免及理由；无规范性内容时声明该事实。不得创建空记录或以沉默代替声明。

          若只授权 Explore，呈现后停止，不主动提议实施。用户在 Explore 明确要求“实施”时，授权已达 Apply；呈现后告知转入 Propose 并继续，无需用户再次调用。
      - name: 解决已有设计问题
        body: Propose 或 Apply 需要探索方案、可行性或影响时，Explore 聚焦实际问题和后果，复用已确认决定与适用证据，按需扩大调查。证据或设计变化时重新判断 Change 的价值与范围，依 [Decision Record 机制](element:decision-record-mechanism) 识别、复核受影响的决定。需要用户裁决时按共享决策规则处理。问题和受影响的决定解决后继续已授权的工作，不把待决设计交下游猜测，无需另建清单、重走完整流程或交付独立 Design Summary。
      - name: 随确认维护决策依据
        body: |-
          发现相关记录、需保存影响设计的 pending 问题/假设、产生未豁免的设计确认、用户要求记录或修订、Summary 前发现记录缺口时，Explore SHALL 加载共享 Decision Record 机制的指导。按协议主动维护 pending 内容，用户确认后立即通过 `xirang record` 局部更新；不等待用户要求记录，不另行索要持久化授权。已呈现的推导默认值在用户回复未提出异议后，按 Agent 推导记录，不标为用户确认。修改已确认内容须用户允许，写入后只报告变化与概况。

          Explore SHALL 在入口运行 `xirang record list` 发现当前记录。首次接手、恢复或输出 Summary 前取得必要的完整当前记录；无法确认状态或发生相关 drift 时重新获取依据。普通讨论按需读取条目，复用当前内容，不在每次局部更新前机械重读；需要核对更新时检查 CLI 返回的差异。

          发生上下文压缩、session 切换、相关模型 drift 或无法确认当前状态时，SHALL 重新读取完整记录与状态，并重建受影响的模型或项目证据。记录变化使受影响设计与 Summary 需重查。输出 Summary 前仍须核对已确认意图完整写入记录或明确豁免，不核对记录条目在目标 Delta 中的编译覆盖，并落定已持久化记录、用户明确豁免或无 normative 内容声明之一；不创建空记录，不默认豁免。
      - name: 改进的价值与范围
        body: Explore SHALL 先核实问题，再独立判断是否值得改变及改到什么程度，随后评估方案。比较不改、利用现有能力和更小范围的结果，结合收益、实施与长期维护成本和风险说明推荐，包括不改或少改的建议。依据变化时重新判断。需要用户取舍时请其裁决；知悉代价后用户仍要求推进则尊重决定。重要依据随确认传递。
      - name: 委派可行性实验
        body: |-
          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委派 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委派，Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          必要的方案可行性实验 SHALL 在 Explore 完成，为 Propose 奠定设计基础。Explore 向专门 Experimenter 提供待回答问题、约束和决策背景；由 Experimenter 自主设计并执行最小实验，交付方法、结果、分析与限制。Explore 依据证据继续比较方案、请求用户确认，不把实验成功当作方案已获采纳。不得以统一只读能力禁令阻止实验编写与执行。

          实验使用当前工作区、临时目录、项目副本或 worktree 等，由 Agent 与 Experimenter 根据情况选择；框架不预设选择策略，也不把执行细节逐项交用户设计。实验产物不视为正式 Change 实现。

          - Propose 前必须确认某 API 能力：Explore 提供问题与约束，Experimenter 设计并运行最小验证，Explore 将可行性证据和限制用于设计确认。
          - 需要用户在 Chrome 中配置自动填充并观察窗口是否弹到屏幕：Agent 自行执行该实验，输出写入文件并只读取摘要，不经 Experimenter 中转。
  element:explore-brainstorming:
    declaration:
      identity: explore-brainstorming
      kind: element
      parent: design-exploration
      title: Explore Brainstorming
      definition: Explore Brainstorming 通过项目证据、一次一问、方案比较和分段确认判断改变的价值与范围，完善中间设计，按需委派可行性实验并维护决策记录。独立入口包含完整流程和 Design Summary，返回入口聚焦当前问题。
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
      - name: 2-3 方案对比
        body: |-
          存在需要选择的关键方案时，系统提出 2-3 个可行方案并对比权衡；每个方案包含方案描述、优势、劣势、适用场景，并推荐其中一个方案且说明理由。

          - **方案对比呈现**

            - 系统理解了需求且存在尚未确定的关键方案选择
            - 系统提出 2-3 个方案并对比权衡
            - 系统推荐其中一个方案并说明理由

          - **用户选择方案**

            - 用户选择了某个方案或提出修改
            - 系统基于选定方案继续设计

          - **方案对比时加入 ponytail 视角**

            - 系统呈现 2-3 个技术方案，且 ponytail ladder 判断某方案存在不必要的抽象、新依赖或已有平台能力可覆盖的实现
            - 系统用一行指出 ponytailladder 建议（如：「ponytail 说：这个抽象现在不需要，直接调 stdlib 够用。要换成这个吗？」）
            - 系统等待用户确认后才调整方案
            - 若无 ponytailladder 可简化项，系统自然跳过

          已确定的选择复用，不为满足数量制造替代方案。

          Agent 在推荐或采纳方案前，依据相关证据分别判断方案在预期使用场景下能否满足用户实际需要（Validation）、在适用约束下是否可行，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。决定改变时，按 [Decision Record 机制](element:decision-record-mechanism) 复核受影响的结论，最迟在再次使用或交接前完成。

          - **用户路线遇到反证**：依据问题重新比较可行路径，不因某条路线失败直接否定用户目标。
          - **Agent 路线失败**：先检查自身方案和技术假设，不无依据重开意图确认。
          - **明确约束冲突**：用户明确要求的路线无法同时满足目标时，呈现冲突及可调整选项，等待用户选择。
      - name: 分段设计呈现
        body: |-
          Explore SHALL 分段确认行为、职责边界和验收标准（Acceptance Criteria）。明确在哪些条件下应观察到什么结果、如何判定成功，以及影响设计的风险与必要证据。复杂变更还应涵盖适用的架构、核心组件、数据流、技术和取舍。窄变更可省去不适用的维度，仍须确认问题、影响范围、方案和验收标准。

          验收标准约束成果。Propose 负责完整 Contract（包括示例）和任务；Apply 根据实际实现与覆盖负责测试分析、设计和维护。Explore 保留明确的用户或项目要求及必要的方案可行性实验，不预排权威套件、测试增删改清单、持久与一次性测试分类，也不按示例数确定测试数量。

          - **用户要求修改**

            - 用户在某一段提出修改意见
            - 系统修改该段内容并复核依赖它的设计结论
            - 重新呈现受影响内容，等待确认
            - 确认后继续下一段

          - **单方案中发现过度规格化**

            - 系统在讨论单个设计决策（如数据模型、API 设计、组件层次），且 ponytailladder 发现该设计引入了不必要的抽象、新依赖或已有平台能力可覆盖的实现
            - 系统 SHALL 用一行指出简化方式
            - 系统在 ponytailladder 无特别发现时自然跳过，不强制输出
      - name: Design Summary 生成
        body: |-
          独立 Explore SHALL 在设计确认和机制自查后生成 conversation-only Design Summary。自查 SHALL 用适用的边界或竞争事件序列检验不变量、时序与失败行为，核对必要实验证据、验收标准、风险和语义影响覆盖；能依据已确认设计修正的表达或推导错误由 Agent 修正，需要新决策时按共享决策分级处理，属于用户裁决的询问用户。Summary SHALL 保留决策的条件、数值、例外、时序与关键验收结果，区分确认、推荐、未决与用户明确排除的范围；当前目标依赖的未决决策不得以 Agent 自行延期方式放行。复杂语义模型变更 SHALL 明确记录适用的 decisions；窄修改 SHALL 至少汇总问题、影响范围、方案与验收标准及其判定方式；natural-language prose SHALL 跟随用户语言，canonical tokens、paths 与 commands SHALL 保持 canonical。存在适用的 Decision Record 时，输出前 SHALL 完整重载并完成冲突裁决、受影响结论重查；未决冲突与过期检查不能放行 Summary。

          - **Semantic Model Design Summary**

            - 讨论涉及 Semantic Model structure
            - summary SHALL 使用 stable canonical terminology
            - SHALL 区分 authored semantic content、derived projections 与 implementation evidence
            - MUST NOT 发明独立持久化 IR

          - **Design Summary 存储**

            - summary 完成
            - SHALL 保留在 conversation
            - 仅授权 Explore 时，呈现后停止，SHALL 由用户显式触发 propose
            - 授权范围已越过 Explore 时，告知阶段转变并按计划继续进入 Propose

          - **复杂变更的 Design Summary 格式**

            - complex change 的适用设计段落已确认
            - summary SHALL 包含 architecture、components、data flow、technology、验收标准与风险 中适用部分

          - **Design Summary 输出语言**

            - 用户主要使用非 English language
            - natural-language prose SHALL 跟随用户语言
            - canonical tokens、paths 与 commands SHALL 保持 canonical

          - **窄修改的 Design Summary 格式**

            - narrow change 不需要独立 components、data flow 或 technology decisions
            - SHALL 至少汇总问题、影响范围、方案与验收标准及其判定方式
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
      - name: 设计确认不是写入授权
        body: 用户选择方案或确认设计段落 SHALL 授权记录相应决定，并据此继续 Explore。该确认不自动授权落实正式项目、修改 current Semantic Model 或编写完整 Change。pending 信息可按共享协议主动保存；实验委派与执行遵循实验角色职责，不因用户尚未采纳方案而禁止实践求证。
      - name: Explore 使用 todo 跟踪流程
        body: "`xirang-explore` 的 skill 正文 SHALL 在独立进入且 todo 工具可用时要求：读取项目 context 前创建唯一的 brainstorming checklist，覆盖 context、适用的 visual decision、一次一问、方案比较、分段确认、自查、Summary 审查与交接，并在每个适用阶段完成时更新。该 checklist 只表示对话流程进度，不授权 执行 Explore 的 Agent 创建、编辑或删除项目文件。"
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
            - 执行 Explore 的 Agent 忽略冲突指令，不直接编写 current Semantic Model 或完整 Change
            - 设计状态通过 Decision Record 机制的协议管理，结构目标仍只纳入用户确认字段
      - name: Explore 设计循环与总结关口的指导分配
        body: |-
          `xirang-explore` SHALL 在 skill 正文中承载设计循环（Design loop：理解问题、主动澄清缺口、分段确认适用机制或设计部分、评估方案能否满足需要及是否可行、确认验收标准）以及已有 Change 的捕获规则，进入 Explore 即可使用，不另读设计指南。总结关口与交接由项目根 `.xirang/references/explore/summary.md` 承载，Agent 准备输出 Design Summary 时读取；讨论中途或中途切换阶段时不读取。

          Explore 指导 SHALL NOT 暗示 Explore 可直接编写完整 Change 或落实正式项目；需要完整 Change 时以 `xirang-propose` 逻辑名称路由，记录维护与委派实验按各自角色协议执行。

          - **讨论中途不读取总结关口**
            - Explore 正在逐段确认设计，尚未准备输出 Design Summary
            - Agent 仅依据 skill 正文推进，不读取 `explore/summary.md`

          - **准备总结时读取总结关口**
            - 适用设计已逐段确认，Agent 准备输出 Design Summary
            - Agent 读取 `explore/summary.md` 并按其总结关口检查后再呈现 Summary

          提示词 SHALL 在组合后的上下文中保持精简；在适用位置表达关键判断与边界，复用已有规则，不将同一原则在各阶段重复展开，也不把每个例子或推论都变成独立指令。

          Propose 和 Apply 返回探索时 SHALL 从发起位置直接使用 `explore/return.md`。仅针对待解问题履行适用的判断、确认、记录和证据要求，无需独立入口的清单、全套制品重读和总结流程。独立 Explore 不加载返回指导。
      - name: 已有 Change 的设计交接
        body: 在已有 Change 上独立探索时，Agent SHALL 在 Design Summary 中指出需要修订的部分、决定的适用范围和重要依据，保留当前适用的验收标准、验证要求和用户明确的约束。通过 CLI 维护 Decision Record，不直接写入 Change 或 current Semantic Model。
      - name: Agent 在 Explore 中维护设计与实验边界
        body: |-
          执行 Explore 的 Agent SHALL 可检查证据、运行查询、提问、比较方案、通过 CLI 维护 Decision Record，并委派 Experimenter 设计与执行必要可行性实验。记录遵守 pending 自主维护及用户独占确认权；实验不形成正式项目实现。Agent 不直接编写完整 Change，不修改 current Semantic Model 或生成的 Agent 工作台。不得保留阻止实验的统一只读能力限制。

          获取影响面时 SHALL 先用 arch search 选择 focus identities，再用 identity-only arch impact 获取 refinement、Relationships 与 canonical paths，最后 batch arch query 读取判断所需的完整 Definitions 与 Contracts。实现证据由代码工具获取，不能从 Relationship adjacency 自动推断必须修改，也不能从 identity、title 或残余上下文猜测未读语义。

          生成的 Explore skill SHALL 明确记录维护、实验委派和正式实现之间的权限边界；需要完整 Change 时交 Propose。

          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委派 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委派，Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          - **局部实验成功**：仅某接口能力得到验证时，使用该事实判断相关部分，不宣称整套方案已通过验证。
  element:explore-role:
    declaration:
      identity: explore-role
      kind: element
      parent: agent
      title: Explore Role
      definition: Explore Role 是 Agent 借助 Semantic Model、CLI 与项目证据探索设计时承担的角色。它经 CLI 记录用户确认，交付独立探索的 Design Summary 或返回探索的问题结论，不修改 Change 制品或项目实现。
    sections:
      - name: 交付 Design Summary
        body: |-
          独立探索中，Agent 确认适用设计并核对完整的当前依据、解决影响交接的冲突后，在会话中呈现 Design Summary，供用户审阅和 Propose 复用。适用记录是依据，不能代替完整设计。无记录时遵循 [Decision Record 机制](element:decision-record-mechanism) 的交接条件。

          从其他阶段返回探索时，交回已解决的问题、关联影响和适用的决定依据，无需另作 Design Summary。
      - name: 不实现项目
        body: Explore Role SHALL NOT 落实正式项目改动。必要的可行性实验可由 Experimenter 编写并运行；实验结果用于设计判断，不作为正式 Change 已实现的交付。设计稳定后进入 Propose 成文。
      - name: 按需读取并恢复当前语义
        body: |-
          Explore Role SHALL 按当前设计问题渐进读取 Semantic Model：先定位候选与范围，再读取所选 identity 的完整 Declaration，并仅在需要判断规范承诺时读取完整 Contract。Explore SHALL 复用当前阶段内仍有效的读取结果；不得将普通讨论或每次局部记录更新变成完整读取仪式。

          当上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Explore SHALL 重新建立完整记录、状态与受影响模型语义依据。未重新读取的 Definition 或 Contract 不得从 identity、title、旧摘要、残余对话或实现证据推断。每次扩大读取须对应明确问题，且读取范围不得超过回答该问题所需的 identities。
      - name: 形成有依据的设计判断
        body: |-
          Agent 区分用户意图、候选方案、明确路线要求与技术事实。用户可只表达意图、只提出路线或混合表达。Agent 负责理解现状、问题、目标及约束，从适用的项目背景、当前 Hook、所引用的指导或其他项目依据识别相关要求，按各自作用域使用。对抽象要求，结合项目性质、行业惯例、技术约束与失败后果主动提出相称的保障与验证方式。

          影响问题定义、方案选择或结果判断的事实先查证；按已表达偏好和要求、已确认约束或常见做法可合理确定的默认值自行补全，在下一次回复中附依据呈现，可批量说明。实质取舍及超出依据的保障交用户裁决，说明疑点、后果与推荐，一次一问并等待。已表达的要求不重复询问，不采用固定问卷。

          Agent 根据目标和约束同等审视用户与自身提出的方案，区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。决定改变时，按 [Decision Record 机制](element:decision-record-mechanism) 复核受影响的结论，最迟在再次使用或交接前完成。

          可行性判断使用已有证据与推理能力，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，须在确认依赖设计前委派 Experimenter 设计并执行最小判别实验；需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          Agent 以明确的可观察验收结果衔接后续实现与反馈；实验不代替正式项目验收。

          Agent 独立评估改进是否值得及合适范围，指出维持现状或采用较小方案的取舍，并随证据变化修正建议。涉及价值偏好或改变意图时由用户决定。
      - name: 维护中间设计并委派实验
        body: |-
          Explore Role SHALL 通过 CLI 维护 Decision Record，传递决定的理由及适用范围，可自主保存 pending 问题、假设与建议；已呈现的可推导默认值在用户回复时未遭反对，可记为 accepted 并注明“Agent 推导、用户未反对”；其他 accepted、excluded 及已确认内容的实质修订由用户决定。必要可行性实验委派 Experimenter 同时设计和执行，提供问题、约束及背景，并消费其证据继续设计；需要反复尝试或会产生大量输出的实验 SHALL 委派，Agent 只取回结论与证据文件路径。需要用户实时参与的实验由 Explore 自行执行，输出写入文件并只读取所需摘要。

          Explore 不写完整 Change、不提升 current Semantic Model，也不落实正式项目改动；允许实验所需的编写、运行及记录维护。用户确认设计只授权相应记录变化，不自行推导为普通项目文件、生成的 Agent 工作台或 Change 制品的修改授权。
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
      - name: 工作区目录结构 SHALL 完整
        body: |-
          `.xirang/` SHALL 包含 current Semantic Model、change-local deltas、Agent references 和配置，并 MAY 按操作需要物化一个 active Candidate 与 durable history。

          - **标准工作区结构**

            - 初始化息壤项目
            - durable core SHALL 包含三分区模型、`changes/`、`references/` 和 `config.yaml`
            - Project Build MAY 物化 `.xirang/candidate/`
            - promotion 和 retired workspace cleanup MAY 物化 `.xirang/history/`
            - SHALL NOT 物化 active bootstrap 或 migration workspaces

          - **History 不是 fallback source**

            - CLI 读取 current Semantic Model
            - SHALL 只读取 `.xirang/model/`
            - SHALL NOT 从 `.xirang/history/` 自动恢复或补全 source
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
      - name: Package.json bin entry SHALL 为 xirang
        body: |-
          npm package 的 bin entry SHALL 为 `xirang`。

          - **npm 安装后可执行**

            - 用户通过 npm 安装框架
            - 系统 SHALL 在 PATH 中创建 `xirang` 可执行链接
            - SHALL NOT 创建其他框架命令链接
      - name: CLI 向后兼容边界
        body: |-
          息壤 CLI 的版本演进 MAY 直接改变既有用法，SHALL NOT 承诺旧版本用法在新版本中继续可用；不得仅因旧用法存在就要求 CLI 提供兼容层。升级后的适配由用户与 Agent 协作完成，CLI 不承担为旧用法提供兼容支持的义务。此边界不要求每次更新都破坏兼容性，也不撤销跨平台路径正确性和用户文件所有权保护。

          - **不兼容入口退役**：新版本不再提供旧入口时，用户与 Agent 处理既有工作区的适配；CLI 不必为该旧入口提供别名或自动迁移工具。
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
      - name: 联合声明与契约
        body: |-
          每个 Element SHALL 由 Element Declaration 与其至多一个 Element Contract 共同表达，且 Contract 是否必需 SHALL 由对应 Element Kind 决定。

          - **理解一个 Element**

            - Agent 读取一个 Element
            - Agent 联合其 Declaration 与 Contract 判断结构标识和规范行为
      - name: Containment 表达抽象精化
        body: |-
          非根 Element 的 parent SHALL 表达其高层抽象；`belongs_to`、`refines` 与 `abstracts` SHALL NOT 作为重复的持久化 Relationship edges。

          模型按项目需要逐层精化，层级语义不预设固定层数上限，也不保证极端深度下的可用性。满足适用 Metamodel 约束的正常多层结构 SHALL 通过 containment validation；层级查询按请求范围完整返回父子关系和各 Element 的深度。
      - name: Key Examples
        body: |-
          多层结构的校验与查询 SHALL 保持一致。

          #### 多层精化合法

          模型使用正常多层 single-parent nesting 且满足全部可选 Metamodel constraints，containment validation SHALL 通过。`xirang arch outline --json` SHALL 按先序返回各 Element 的 `parent` 与 `depth`，由先序位置与 `parent` 确定子元素，不重复列出 `children`；`xirang arch outline --definitions --definition-depth <n>` 在 n 不小于最大深度时 SHALL 在相同层级上完整展开各层 Element 的 Definition，文本以缩进呈现嵌套树。
  element:intent-first-path:
    declaration:
      identity: intent-first-path
      kind: element
      parent: change-formation
      title: Intent-first Path
      definition: Intent-first Path 从尚未实施的用户意图出发，由 Propose 根据充分的设计形成或修订完整 Change。需要系统澄清时由 Explore 解决设计问题。各阶段可在同一 Change 的授权范围内往返，开工要求完整 Change 和明确的实施授权。
    sections:
      - name: 从用户意图出发
        body: |-
          Intent-first Path SHALL 以尚待形成 Change 的用户意图为起点，并在项目实现前形成 Change。

          - **用户提出新意图**
            - 目标实现尚未发生
            - Agent 先进入 Formation
      - name: 再由 Propose 形成完整 Change
        body: Propose 依据充分的设计形成或修订完整的 Semantic Delta 和 Change Plan。适用的确认与证据都可复用，不以 Design Summary 为前提。用户可随时切换阶段，不要求先完成或接受上一阶段。同一 Change 按 Explore → Propose → Apply → Archive 的次序授权至指定阶段，范围内按需往返，超出范围须显式授权。用户限制、当前阶段的准备、确认、校验与独立操作授权仍适用。
      - name: Formation 后方可实现
        body: |-
          对于 Intent-first Path，Apply SHALL 只在用户明确授权实施、整个 Change 的目标相关决策已解决、Delta 与 Plan 完整，且满足 Apply 入口要求时开始或恢复实现。SHALL NOT 要求另行接受整份 Change，也不允许对当前 Change 局部开工。

          - **完整 Change 审阅后用户要求实施**
            - 用户未另行接受 Summary 或整份 Change，其他开工条件具备
            - 进入 Apply 并完成入口检查后开始实现。

          - **只有设计确认**
            - 还有影响目标的待决事项，或未获明确实施授权
            - 项目实现不得开始。
      - name: 按设计问题进入 Explore
        body: |-
          需要系统澄清设计时，通过 Explore 明确意图、范围与影响。独立探索在满足交接条件后形成会话内的 Design Summary。既有依据足够时可直接进入 Propose，无须先完成 Explore 或接受总结。

          成文或实施中返回 Explore 时，聚焦待决问题及其后果，解决后继续已授权的工作，无需另作完整 Design Summary。
  element:interaction-surfaces:
    declaration:
      identity: interaction-surfaces
      kind: element
      parent: collaboration-structure
      title: Interaction Surfaces
      definition: Interaction Surfaces 是 Realization 中供用户与 Agents 配置、理解和操作息壤的交互界面体系。它建立和维护息壤项目、项目配置与 Agent 工具集成，提供确定性操作，并呈现 Semantic Model 与 Change-derived information。
    sections:
      - name: 维护项目与工具集成
        body: |-
          Interaction Surfaces SHALL 建立和维护息壤项目、项目配置与 Agent 工具集成。

          - **配置项目**

            - 用户建立或更新息壤项目
            - 界面维护项目与所选 Agent 工具的配置
      - name: 提供确定性操作
        body: |-
          Interaction Surfaces SHALL 为 Realization 提供确定性操作。

          - **重复相同有效操作**

            - CLI 接收相同有效输入
            - 操作产生一致结果
      - name: 不构成语义来源
        body: |-
          Interaction Surfaces SHALL NOT 构成新的规范性语义来源。

          - **界面显示派生信息**

            - 界面组织或布局模型信息
            - 规范语义仍由 Semantic Model、Change 与用户决策决定
  element:post-propose-validation:
    declaration:
      identity: post-propose-validation
      kind: element
      parent: propose-workflow
      title: Propose Review
      definition: Propose Review 是 Propose 阶段对所形成或修订的 Change 的审查。它依据用户意图核对设计依据、计划与目标模型，按修订影响确定复核范围，并在最终制品上执行确定性校验。
    sections:
      - name: 计划一致性复核
        body: |-
          以全部适用的确认依据为准，新建和复杂修订审查整个 Change，普通修订审查改动和可能因此不准确或不完整的内容。核实 Change Plan 是否准确、完整地描述约定改进及其落实方式；核实 Expected Semantic Model 是否在各相关抽象层级准确表达意图，包括仍然生效的未修改内容。概念退役、改名或重新定义时，还须对照完整的 Expected Semantic Model 查找不再成立的内容，不限于本次改动的对象和 Section。检查遗漏、矛盾和无意放宽或收紧的要求，不能以文件间一致代替忠实性判断。

          检查方案能否实现每项改进，验收标准和证据能否揭示单项及组合失败，是否遗漏必要工作，包括声明 `## Goals: none` 时。按 [任务依据](element:tasks-document) 核对各未跳过目标的引用及 `Verify:` 是否与交付相符。单独核对跳过决定、剩余证据及已移除宿主的覆盖；历史引用只供追溯，不代表已落实。

          按已有依据修正错误，实质取舍说明影响并逐项请用户裁决。最终校验前按 [Decision Record 机制](element:decision-record-mechanism) 核对每份适用记录的完整最新内容。影响目标的未决问题阻止交接。无需逐件批准；Apply 核实就绪，不重复形成过程。
      - name: 完整机制自查
        body: |-
          针对相关边界、竞争事件和失败情形，判断方案能否满足验收标准，守住必要的不变量、时序和失败行为。完整审查还要结合各机制的相互作用，核实已识别风险是否得到处理。仅列场景名称或检查结构与引用不能证明机制正确。

          依据仍适用的证据评估关键假设，主动补充缺失依据，核实其可靠性与适用性，不限定来源。独立判断方案是否可行、在约束下能否达成预期结果，说明判断与关键理由。确认不能证明可行，方案失败也不证明意图有误或目标不可达。依据已确认设计修正表达或推导错误；先解决实质决策缺口，不让用户重述已清楚的意图。
      - name: 收尾确定性校验门禁
        body: |-
          审查并落实用户裁决后，对最终制品运行 `xirang check <name>`，校验完整目标、适用绑定记录的确认结构和任务。新建及复杂修订通过后再用 `xirang expected <name>` 只读审阅实际改动，不归档或写入当前模型。

          确定性校验或 Propose Review 的错误阻止就绪。修正错误并复检受影响的结果，重新核实相关语义判断。依据问题和证据决定是否继续，剩余错误必须报告并保持阻塞。格式修复只重述已有承诺，不引入限制或行为。

          两条路径都须对照目标语义、项目证据和用户决定逐项判断警告。警告本身不阻塞，妨碍承诺兑现的遗漏必须在交接前解决。说明新增或改变的影响，已审且影响未变的一般警告不重复说明。覆盖警告逐项核实；对每个无需实施的未引用 Section，审阅时列名并解释理由。
      - name: Key Examples
        body: |-
          依据实际输入和结果判断覆盖是否充分。

          #### 跳过与真实遗漏并存

          G1 取消导出，保留历史引用；S2 仍需实现且仅 G1 引用。按取消范围修订目标，为 S2 补齐实际负责的目标及引用，不能以跳过代替交付。若另有无需实施的 S3，审阅时列名说明理由。

          #### 只跳过部分验证

          用户只跳过一项验证，原业务承诺仍然有效。核对剩余依据，不能把跳过当成取消业务要求；对是否仍须交付存在实质歧义时请用户裁决。

          #### 遗漏与矛盾

          重试上限已从 3 次裁决为 2 次，记录和 Delta 均为 2 次，提案仍要求 3 次，修订提案；若只在历史背景中准确提及 3 次则无冲突。即使 Goals 声明为 none，仍需独立落实的验证目标被漏掉也阻塞就绪。

          #### 一致的遗漏

          用户明确要求断开连接后保留未提交内容，Plan 与目标模型却仅说明在线保存。即使两者一致且确定性校验成功，仍须补齐各自范围内遗漏的承诺并复核，不能把校验通过当作就绪。

          #### 校验依次揭示不同错误

          修正格式后复检才发现结构错误。若现有确认足以决定修法，可继续修复并复检；若需要用户裁决，说明剩余问题，保持交接阻塞。仅有已判断不影响承诺的警告时，不因警告本身阻塞。

          #### 未变的上层承诺

          用户取消预设的起草模式。若只在工作流层取消，而上层仍要求按固定模式起草，或改为必须一次成稿，均未忠实表达意图。

          #### 已采纳的方案遇到反证

          即使路线已获确认，项目证据否定关键假设时也要重新评估方案与假设，说明问题。能直接解决的按确认依据修订，涉及意图歧义或约束冲突时请用户裁决，需要探索时返回 Explore。
  element:project-config-management:
    declaration:
      identity: project-config-management
      kind: capability
      parent: project-tooling-configuration
      title: 配置管理
      definition: 配置管理是息壤对项目配置和全局工具配置的统一管理能力。它按作用域区分两类配置，提供发现、读取、校验、有效值与默认值，并管理项目配置的格式检查与内容保护；项目内的开发要求由项目配置表达，全局配置保存工具级设置，Agent 承担用户授权判断与语义执行。
    sections:
      - name: Scope and Non-goals
        body: 配置管理 SHALL 管理项目开发要求与全局工具设置的独立作用域，提供配置发现、有效值、校验和项目配置格式诊断。AGENTS.md 承载普遍约定，项目配置承载可解析操作策略和有明确消费范围的要求；项目偏好仅在当前项目持久化，不提供跨项目个人偏好或平行通用提示词系统。用户授权判断及自然语言要求的实际执行由 Agent 承担。
      - name: Business Logic
        body: |-
          配置管理 SHALL 联合提供作用域隔离、共享有效值与原件保护，使配置入口、说明和实际行为一致。

          #### 配置作用域与统一定义

          系统 SHALL 以当前项目 `.xirang/config.yaml` 或 `.yml` 保存项目配置，以平台用户配置目录保存全局工具设置，不把全局工具设置自动迁移为项目偏好。项目偏好使用受支持的对应字段。字段说明、合法取值、默认值、CLI 文档和 YAML 注释示例 SHALL 来自一致的配置定义；可选项以注释示例介绍，不为展示而启用。

          用户 SHALL 能从 setup 完成提示、顶层 help、config 说明及 YAML 文件发现配置能力。config 展示可配置内容，config project 返回当前有效值，config check 解释可用性、来源、忽略/回退项、作用阶段/制品/操作及修正建议；说明可使用英文。用户可直接编辑或请 Agent 修改配置。

          #### 有效读取与检查

          普通读取 SHALL 选择 `.yaml`，仅在其不存在时回退 `.yml`；同时存在时不合并。合法字段经共享归一化供 CLI、运行时与工作流消费，非法字段给出诊断并采用相应回退，不丢弃其他合法字段。每次 CLI 查询反映当前磁盘内容。全局读取按默认值合并有效设置，保留普通未知字段。

          只读 check SHALL 支持详细文本及 JSON，聚合所有可继续检查的独立问题，返回真实有效值、显式/默认来源和对应作用域；它不证明 Agent 已执行自然语言规则。`hooks["tasks.before"]` 仅约束 tasks.md 编写。检查说明采用的文件位置，同时存在的 `.yml` 须标明未采用。Windows、macOS、Linux 的定位和判断语义一致。

          #### 配置生命周期

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          项目 SHALL 以 context 表达共同背景，以 hooks 在 hook 表登记的点（阶段与其自查、Quality 子阶段、Subagent、制品编写及阶段完成后）追加指导，以 extensions 启用注入知识的扩展。每个点的内容只在该点生效，阶段离开后不继续作为后续阶段规则；没有内容无附加要求，Subagent 不继承阶段内容。项目可通过共同背景、相应作用点的 Hook 或它们引用的项目指导表达特殊验证要求，包括逐项核查。各项要求按既有作用域生效，不减免基本证据要求，也不自动改写模型承诺。项目 SHALL 通过 `correctionReview` 定制整轮修正后何时独立复审，通过 `optimizationReview` 定制优化后何时独立复审。两者分别指定独立指导，各自整份替换对应默认内容，可单独选择严格策略。Agent 在对应决策点读取并执行；这些选择不改变委派、交付或导入协议，也不使 CLI 成为流程裁决者。说明、有效查询与检查保持同一字段和作用域定义，用户确认的设计决定可正常交接。

          项目配置有问题时，错误和普通加载对应的警告 SHALL 各自指引 Agent 告知用户并询问尚未决定的处理方式，拼写与支持值可通过配置说明核实。回退不授权改写文件；可用字段与诊断均按所选输出模式交付。
      - name: Edge Cases and Exception Handling
        body: |-
          系统 SHALL 按下列条件交付诊断与结果，不以默认值冒充已验证配置。

          | 条件 | 结果 |
          |---|---|
          | 项目配置缺失、不可读或 YAML 损坏 | 仅真实缺失可取缺省，损坏或不可读不冒充空配置；check 定位原因并退出 1；查询、check、update 不创建、恢复或修理文件，由用户或经授权的 Agent 处理 |
          | 未初始化、未知嵌套字段、未知制品规则名、非法值或引用不可用 | check 给出原因与修正建议、说明存在的回退，退出 1；其余可检查部分继续 |
          | 输入属于明确忽略名单 | 项目/全局读取忽略 profile、workflows、delivery、propose、optimization 及子项；普通读取不写磁盘，前三者给出可操作警告，propose 静默忽略；check 逐项警告并建议删除，仅有此类问题时退出 0 |
          | 可选字段缺失 | 展示默认行为或无附加要求，无错误时退出 0 |
          | 文件含不兼容的历史配置 | 按格式错误报告，不改写、不采用旧键或猜测对应有效值 |
      - name: Key Examples
        body: |-
          #### 发现并使用项目配置

          setup 后，提示含配置路径及 config、config project、config check 三个入口；YAML 有字段说明与可选注释示例，`hooks["tasks.before"]` 的作用限于 tasks.md。

          #### 现行模板

          新项目无 configVersion，读取与检查不要求版本；setup、update 不将旧键变成新键。

          #### 严格检查与普通读取

          未知嵌套字段与合法语言配置同时存在：普通读取仍返回合法语言；check 报具体未知字段并退出 1，文件不变。仅有 optimization 输入问题时退出 0 并警告。

          #### 缺失与双扩展名

          配置缺失时 check 说明位置并退出 1，update 不重建；两种扩展名同时存在时只使用 .yaml 并列出 .yml 未采用。

          #### 阶段与制品要求分离

          只为 hooks["explore.before"] 配置讨论方法时，Explore 使用它，Propose/Apply 不作为自己的阶段规则执行；hooks["design.before"] 继续仅约束 design 制品，check 说明两个点的作用范围。

          #### 作用域独立

          仅配置 `correctionReview` 要求每次修正均复审，`optimizationReview` 仍采用默认值。另在 `reviewer.before` 要求逐项核查时，该要求只在对应角色生效，不成为新的复审触发条件。说明、有效查询和检查区分各自作用范围；项目设置不改变另一项目。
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
  element:project.root:
    declaration:
      identity: project.root
      kind: project
      parent: null
      title: 息壤（Xirang）
      definition: 面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。它包含表达项目应该是什么的 Semantic Model、承载新的演进意图的 Change，以及负责落实这些意图的 Realization；三者共同使 Agent 能够基于统一的项目认知探索需求、形成方案、实现代码、组织独立审查并按授权归档 Change。
    sections:
      - name: 以用户意图驱动项目演进
        body: |-
          息壤 SHALL 以 Semantic Model 表达用户意图，以 Change 承载新的演进意图，并通过 Realization 落实项目构建与变更。Agent 帮助用户澄清意图，将意图忠实地表达在模型与每个 Change 中，在授权范围内落实，并区分项目现状与用户期望。

          - **推进项目演进**
            - 用户表达项目目标或新的变更意图
            - Agent 依据相应 Semantic Model 或 Change 推进 Realization
      - name: 保留用户授权
        body: |-
          息壤 SHALL 由用户保留意图确认和无法由语义与项目证据确定之决策的授权权力。

          - **遇到未决语义**
            - 目标层级、契约或关系无法从权威依据确定
            - Agent 请求用户裁决而不自行猜测
      - name: 表达项目意图与范围
        body: |-
          息壤 SHALL 让用户表达项目行为、架构意图、所有权、边界与语义协作，构成 Agent 可在不发明重大决策的前提下编译的模型。Agent 结合适用项目要求完整表达用户意图，合理补全其成立所需的细节，使承诺的范围与强度有据可依。超出这些依据的能力作为建议交用户决定。

          - **Agent 编译一个 Change**
            - Agent 探索、提议、实现、验证、同步或归档一个 Change
            - 它 SHALL 将模型分区与 Element Contracts 视为同一个 Xirang Semantic Model 的组成来源
            - SHALL 只把实现代码用作当前证据
      - name: 保持稳定成功标准
        body: |-
          息壤 SHALL 提供确定的 CLI 入口与生成的 Agent 工作流。通常由 Agent 形成 Change、落实目标并依据可复现证据和独立评价判断实施结果。每项改进都须达成，共同解决约定的问题；落实结果须符合本次约定及项目的长期承诺。通过 Apply 完成实施时，除非用户明确要求跳过，须取得对完整 Change 的独立评价；Agent 负责解决已证实的偏差，确认必要验证成立。

          用户掌握归档授权。用户知悉未完成工作与审查情况后也可选择直接交付。交付在一次调用中校验并应用 Semantic Delta，归档 Change；放弃只归档，不应用 Delta。归档结果不证明实施或审查完成。CLI 的旧版本用法不保证在新版本中继续可用，允许用户与 Agent 协作完成升级适配。

          - **Change 达到稳态**
            - 一个 Change 完成
            - 项目持续承诺的外部可观察行为 SHALL 由 Element-owned Contracts 表达
            - 其架构意图 SHALL 由稳定 Elements、refinement containment 与类型化语义关系表达
            - validation SHALL 在提升前检测不完整或矛盾的 source
      - name: 维护全局语义不变量
        body: |-
          非空语义模型 SHALL 恰有一个 Project Root；每个非根 Element SHALL 恰有一个 parent；稳定 Element identity SHALL 独立于 containment path；每个 Element Contract SHALL 有一个显式 owner Element；contract required 的 Elements SHALL 具有真实契约。

          - **source 不完整**
            - 绑定、层级决策、契约、关系端点或必需策略无法从授权 source 确定
            - 息壤 SHALL 报告审查缺口
            - SHALL NOT 从文件名、imports、calls、source 布局、文本相似性或 catch-all owner 推断该决策
      - name: 独立产品与持久工作区
        body: |-
          息壤 SHALL 通过唯一 `xirang` CLI 与 `.xirang` workspace 独立运行。Setup、Project Build、Candidate、current Semantic Model 与 history SHALL 具有明确边界，且不得存在 migration 或 history fallback semantic stores。

          - **项目 setup 或 build**
            - 息壤创建 setup skeleton 或 Agent 构建 Candidate
            - generated workflows SHALL 使用当前 Xirang identity 和统一 Semantic Model
            - retired bootstrap/migration workspaces SHALL 仅归档为 history evidence
            - runtime SHALL NOT 消费这些 retired inputs
      - name: 证据门禁的源提升
        body: |-
          Candidate 模型与本次用户要求 SHALL 在 `.xirang/candidate/` 中保持隔离，直到记法、identities、policies、relationships、平台行为与 rollback path 通过 validation，且用户明确授权当前 `reviewDigest`。

          - **Candidate 有未解决缺口**
            - required validation 或 human decision 缺失
            - `.xirang/model/` SHALL 保持不变

          - **用户确认后 Candidate 改变**
            - `build.md` 或 Candidate source 在用户确认后发生变化
            - prior authorization SHALL 失效
            - promotion SHALL 要求新的 valid `reviewDigest`

          - **Promotion 成功**
            - confirmed digest 仍新鲜且原子转换完成
            - `.xirang/model/` SHALL 被完整替换
            - previous Semantic Model SHALL 保存在 `.xirang/history/`
      - name: CLI 与运行时 Agent 的分工
        body: |-
          息壤 SHALL 在设计和实现 CLI 能力时，先判断运行时 Agent 能否利用已有信息与工具完成任务，再根据可核实的可靠性或效率收益判断程序化实现是否值得维护。CLI 提供可复现的事实、权威信息的获取途径和必要操作，负责适用的标识、权限、有效性、并发与原子写入保障。运行时 Agent 在授权范围内取得上下文、判断意图、选择方法并验证结果。原意或历史依据无法可靠确定时，保留原件并请用户裁决。

          Agent SHALL 依据客观证据区分两种判断：Verification（验证）判断成果是否满足规定要求，包括 [Change Plan](element:change-plan) 对本次演进的约束及目标模型的全部适用规范；Validation（确认）判断用户意图是否在各自范围内得到忠实、完整的表达，在预期使用场景下能否或是否已经得到落实。Review（审查）系统分析和评价工作成果与相关证据，识别问题、风险与不足，可支持任一判断或两者。审查的目的与是否由独立角色执行分别确定。

          区分程序保证与协作结果，按各自的适用条件核实。验证投入与产品承诺分别确定。仅凭最终结果不能判定过程约束是否满足。交给 Agent 的判断以实际任务中能否取得所需信息、保留原意、完成任务或在依据不足时停下询问为准。评估效率时须计入工具调用、交互和返工。
  element:propose:
    declaration:
      identity: propose
      kind: element
      parent: intent-first-path
      title: Propose
      definition: Propose 是依据充分设计形成或修订完整 Change 的阶段。它将已确认意图编译为 Change Plan 与 Semantic Delta，处理直接取得及 Apply 转交的裁决，核实目标语义和实施安排，判断能否交给 Apply。它不实施项目、更新当前 Semantic Model 或归档 Change。
    sections:
      - name: 查缺补漏与决策确认
        body: |-
          Propose 在确定 Change 影响范围时，将受影响的 Semantic Model 与当前实现分别对照用户当前意图。两者均是判断依据，不能代替意图。即使字面上没有冲突，只要有依据认为既有规则、约束或设计决定可能妨碍目标，也须查明其原本解决的问题、理由今天是否成立，以及沿用或调整对当前结果的影响。已确认意图决定的关联修订随 Change 编入 Delta、同步计划并说明；仍需在沿用原承诺与采用当前方向之间作实质选择时，说明依据、后果与建议，请用户裁决。不扩大到无关历史问题。

          推荐方案或认定方案就绪前，复用仍适用的决定和证据，主动补足所缺依据，独立判断可靠性、适用性、可行性与能否达成目标，向用户说明判断和关键理由。不限定证据来源。用户确认不证明可行，方案失败不直接证明意图理解有误或目标不可达。

          Propose 在已确认范围和方案内组织模型与示例，补全合理细节，保留仍准确的用户措辞。呈现草稿前和局部修订后，对照已确认设计与适用项目要求，逐一核对受影响分支的条件、动作、时序和结果，包括默认处理、错误处理与限制。表达或推理错误直接修正；每项用户决定只在其确认范围内生效。披露推导依据，不把推导标为用户确认。

          实质性选择按公共决策规则处理。选项及后果明确时直接请用户裁决。需探索方案、可行性或影响时，返回 Explore 解决后继续。用户要求直接成文或不追问，不能代替缺失的决定；无法取得确认时报告阻碍，不写入依赖未决选择的内容。
      - name: 编写完整 Semantic Delta
        body: |-
          Propose SHALL 以 Semantic Delta 完整表达本次持久模型变化，没有模型变化时声明空差量。

          - **目标设计已明确**

            - Agent 编译目标状态
            - Delta 完整表达新增、修改或移除的语义

          首个 Change 的语义基准为空时，Propose SHALL 以空基准编译全部目标单元，建模时包含项目选定的 Kind、唯一根以及目标所需的其他单元。修改或移除已有 Section 时核对其 current Semantic Model 原文；新增 Element 或 Section 的目标来自已确认设计，不要求从 current Semantic Model 读到尚不存在的对象。只读审阅不写入 current Semantic Model；不得用空基准替代损坏的已有模型。
      - name: 编写完整 Change Plan
        body: Propose SHALL 以 [Change Plan](element:change-plan) 完整表达本次意图、价值、改进范围及影响、约定方案及理由、取舍、风险与验收标准与证据要求，并依据实际工作形成 Tasks。保留用户指定次序及方案所需的技术约束，避免预猜实施细节。修订时保留既有进度、修正、细化与用户处置；若跳过影响成果或必要约束，按用户裁决调和 Change。对已经实现的工作核对其结果，不虚构目标。
      - name: 完成 Formation 审查与确认
        body: |-
          新建或复杂修订时，Propose 对照全部适用的确认依据，审查完整 Change 的机制、制品一致性和适用的边界条件、竞争事件与失败结果。新决定和有依据的补充在计划和目标语义各自范围内落实。起草中可按需交流，遵守用户指定的协作方式。遇到实质缺口，说明选项、后果与建议，取得用户裁决；影响目标的未决问题阻止就绪。

          Propose 完成审查和确定性校验后，在同一次呈现中向用户说明实际成果、审查发现及就绪判断。说明全部结构变化、理由及语义影响，区分组织调整和改变或取消承诺。用户反馈不替代 Agent 对结构和语义完整性的判断，不设逐件审批或整单接受动作。已有实施授权且整个 Change 就绪时，呈现后继续 Apply，用户可随时叫停。仅授权形成时，不实施项目、不应用差量、不归档。
      - name: 遵循共享 Contract 语义
        body: Propose SHALL 以完整目标模型联合审视受影响 Elements 的 Declaration、Contract 和关系，覆盖承接或细化原有语义的 Elements。Contract 在宿主层级完整表达保证；按可独立演进的机制或规则体划分 Section，以 Section 为 Contract 的差量单位。示例写在 `Key Examples` 中，与规则共同明确承诺。保留必要的跨层承诺，同层不重复维护同一义务。
      - name: 编写完整 Definition 目标态
        body: |-
          Propose SHALL 为每个 ADDED 或 MODIFIED Element Declaration 编写完整目标态 Definition，SHALL NOT 以本次变化摘要、proposal 动机、design 实现方案或 Contract 义务代替 Definition；Contract-only Change SHALL NOT 为润色改写 Definition；过时或不完整的 Definition 按共享模型演进规则处理。

          - **已有确认边界**：复用 Design Summary 或记录中的确认依据，按建模规则完成完整目标 Definition。
          - **局部组织可确定**：有多个合适的表达或组织方案，但没有待用户裁决的实质选择；按本阶段的决策规则自主处理并提交审阅。
          - **存在实质决策缺口**：概念内涵、职责边界或结构选择会改变已确认承诺或构成重大权衡；按本阶段决策规则处理，不猜测目标语义。
      - name: 验证确认内容到目标语义的覆盖
        body: |-
          审查以全部适用的确认依据为准。新建和复杂修订检查整个 Change，普通修订检查改动与关联影响。核实 Change Plan 与 Expected Semantic Model 在各自范围内忠实、完整地表达意图，包括相关层级未修改的内容。已有语义满足要求时无需制造改动。CLI 校验结构，Propose 给出语义判断及未覆盖条目的标识，不以位置存在或校验通过证明语义完整，不另建证明。

          影响目标的待决事项先解决，其余说明不影响的理由。排除项仅保留必要依据，说明性材料按需进入计划或来源历史。补齐遗漏，涉及实质选择时请用户裁决。豁免或无规范性内容时声明无条目需覆盖。普通修订的局部范围不缩小交接前对完整最新记录的核对。
      - name: 审阅时披露自行补充与影响判断的信息
        body: |-
          分享草稿、呈现完整成果或普通修订时，主动指出自行推导的内容、依据及制品位置，与用户确认区分。包括编写中新补入、此前未讨论的细节。首次呈现完整 Change 时若无补充，简短说明一次。已讨论的内容只说明实质变化与影响。说明影响判断的风险、警告、证据缺口及适用性决定与理由。用户需要的信息在征求反馈前提供，不能只让用户自行查阅制品。披露不代替事先确认，不建立补充台账，不在规范正文写入来源或确认状态。

          完整成果包括改进、原因、创建或更新的制品、CLI 实际结果及错误和警告。另行说明是否就绪，依据语义和依赖检查的具体发现与制品位置，指出未决问题和缺失证据。不能以制品数量、合法引用或依赖声明代替检查。重大未决问题阻塞交接；有依据且已披露的细节无需逐项批准。每个判定无需实施的未引用 Section 仍须列名并说明理由。
      - name: 写明保证的适用边界
        body: Propose SHALL 按共享语义写作规则检查承诺的实际含义。不同的入口、输入来源、环境或其他条件会使合理读法产生实质不同的义务时，写清有依据的适用边界。持续约束由目标 Contract 表达，仅限本次的要求及方案取舍由计划表达。意图不明或需要改变已确认承诺时，先解决决策缺口。验收依据可区分的决策情形，不要求穷举自然语言措辞或格式组合。
      - name: 按影响修订已有 Change
        body: |-
          Propose 处理用户直接要求及 Apply 转交的修订，依据语义复杂度、不确定性及对承诺的实际影响决定深度，不按文件、Element 或 Section 数量评分。设计修订须获用户批准，同一裁决不重复询问。

          目标和后果明确时，直接修订，审查修改本身及所有可能因此不再准确或完整的内容，包括未改动部分。发现更广影响时按实际关联复核，复杂修订执行完整适用流程。每次修订均对整个 Change 做确定性校验并主动呈现结果；整个 Change 就绪后才继续已授权的实施。

          确认决定和合理补充影响目标、方案、工作、验收标准或证据要求时修订计划。仅当目标模型不能准确表达长期要求时，修订 Semantic Delta。
      - name: Key Examples
        body: |-
          Propose 对照当前意图、既有承诺和实际影响判断是否就绪，说明风险并按授权交接。

          #### 多个 Element 的普通修改

          用户已确认两个 Element 的同一超时时间由 30 秒改成 60 秒，确认无其他依赖。直接同步关联目标、验收与计划并校验，无需重审无关内容。

          #### 一个 Section 内的大量新增内容

          同一 Section 中加入并发状态、先后顺序和失败处理。即使只改一个 Section 也走完整的适用流程，检查边界及竞争序列。

          #### 裁决已经满足

          用户裁决与现有 Contract 和计划一致，但需要保留该裁决。Propose 更新 Record，核实已有承诺后交回，不制造语义差量。

          #### 已有设计与直接提议

          用户提供的完整设计即使没有 Design Summary，也可直接作为形成依据。用户仅说“加一个缓存”时，先查明要解决的问题以及缓存是否为明确约束，不据此直接确定目标。

          #### 约束没有字面冲突

          用户只要求提高审查效率，未点名“逐项验证全部保证”。项目证据表明这项约束可能造成重复审查。Propose 查明它曾用来防止漏掉其他入口，对照如今的遗漏风险和返工代价。用户尚未决定是否保留原承诺时，先说明各选项和建议，请用户选择；已确认按各项改进的实际结果与风险取证时，直接修订受影响的旧约束并说明。

          #### 整理表达与取消职责

          用户说明“细枝末节的内容点的话，我觉得可以放权”。局部组织有多种合规方案且无实质权衡，Propose 自行选择并附依据呈现。删除一个 Element 会取消已确认承诺时，先取得用户决定。

          #### 交互与已授权实施

          用户要求先看一处草稿时，先展示相关内容；这不替代最后的完整审查与呈现。用户在 Explore 时说“实施”并同意经过 Propose 与 Apply，或审阅后说“开始实现”，整个 Change 就绪后披露补充、依据、位置及警告，继续 Apply，不索要整单接受；仍有扩大范围的缺口时先请用户裁决。

          #### 形成结束

          完整意图先行 Change 已通过校验，Delta 与三份 Plan 文档分工明确。仅授权 Propose 时，报告就绪，项目实现和当前 Semantic Model 仍未按该 Change 修改，Change 保持活动。

          #### 漏归档会导致记录不可找回

          两份绑定记录应随 Change 归档，若只提交一份就清理工作树，用户将无法从归档找回另一份。Propose 在审阅时直接说明这项后果，在设计风险中说明记录移动与 Git 交付的风险及应对。

          #### 中间状态写入 Contract

          Build 复制了记录快照，确认前活动来源发生变化。Contract 写明快照可以留在 Candidate，但不能继续按原审阅版本提升。

          #### 环境相关的保证

          独立检出可复现自查依据，结果取决于 Git 配置与文件名编码。写明覆盖实际读取的已跟踪文件、未跟踪文件与目录内容；仓库本地 Git 配置覆盖与非 UTF-8 文件名是否排除仍需用户选择时，先取得决定。

          #### 超出依据的保障作为建议

          已确认的脱敏设计及适用项目要求均未涵盖刻意取与响应头相同值的 Cookie。认为值得扩大识别范围时，先请用户决定，不直接扩大 Contract。

          #### 损坏输入不推断

          已确认 `xirang update` 不改写无法解析的配置，`xirang config check` 对无法解析的配置只报告 `CONFIG_UNREADABLE`，对可解析配置报告不可读的引用。成文和局部修订后都保留这一区别，不要求从损坏输入中推断旧引用。

          #### 首次审阅与再次呈现

          Propose 给 Contract 补充超时边界时，指出补充的内容、依据和位置。若首次完整呈现没有补充，则简短说明。用户将超时从 30 秒改为 60 秒，边界案例的结果也改变，再审时说明这两处变化，不重列未变内容。已确认条目判定不适用时指出条目与理由，不逐条复述已落实的事项。
      - name: 建立形成依据
        body: |-
          Propose 核实已有对话、设计文档、适用记录及其他项目依据是否足以明确问题、预期结果、约束、范围、方案与验收标准，形成一致的 Change。按内容而不是是否执行过 Explore、是否提供 Design Summary 判断。使用已确认且仍有效的决定，解决影响目标的 Definition、Contract、模型结构及其他实质缺口。

          设计未就绪时可调查、讨论和维护 Decision Record，不创建 Change 或开始编写、修订制品。进入编写后出现新的局部决策缺口，只暂停依赖该决定的工作，继续不受影响的部分。
      - name: 使用决策依据
        body: |-
          入口读取 [Decision Record 机制](element:decision-record-mechanism) 的指导，运行 `xirang record list`。对照当前上下文核实每份适用记录完整、最新的内容，解决冲突和影响目标的待决事项。选用已绑定到目标 Change 的记录及适用的未绑定 Change 记录，不使用其他 Change 或 Build 的记录。目标确定后以 `xirang record bind <filename> --change "<name>"` 绑定选中的未绑定记录。绑定后记录保持活动。

          按共享协议维护待决问题、假设、建议和确认内容。复用 Explore 的记录；直接取得、Apply 转交、起草或审阅中新出现的裁决也须记录，在修改相应制品前绑定新适用的记录。若裁决已由现有语义和计划表达，可只更新记录。记录维护本身不要求返回 Explore。

          复用完整且仍有效的依据，局部问题可用 `xirang record show <filename> --entry <identity>`，更新时结合已知条目与本次差异。按需使用 `xirang record status` 和 `xirang record check`。上下文丢失、会话切换、相关模型漂移或记录状态不明时重建完整依据并调和，不猜测或覆盖。

          只编译已采纳且适用的规范内容，保留条件、数值、时序、例外和具体例子。确认的结构编入匹配的差量，目标已满足时不制造变化。记录不是完整差量。交接前核对完整最新依据及确认覆盖；无记录时须有用户明确豁免或无规范性确认的声明，不默认豁免或创建空记录。
      - name: 跨机制风险与用户影响
        body: |-
          核对不同机制共同作用时哪些要求可能落空，以及用户能否获得连续的结果。在征求反馈前说明相关要求及失守后果，新发现或实质变化的风险在下次征求反馈或报告就绪前说明。完整审查覆盖整个 Change，核实方案是否应对已识别的风险。`design.md` 说明实际风险及应对，不要求逐项列出所有机制。

          对跨越多步的要求，推演中断或部分成功时允许的状态、所需结果与必须拒绝的状态，分别落实到本次方案或长期要求。可独立验证的部分仍可作为同一 Change 的目标，不能仅因机制或目标多就建议拆分。
  element:propose-workflow:
    declaration:
      identity: propose-workflow
      kind: element
      parent: propose
      title: Propose Workflow
      definition: Propose Workflow 定义创建与修订 Change 的指导入口、语义准备、影响分析、制品编写与收尾。它依据决策和实际影响选择相应的探索、修订与审阅方式。
    sections:
      - name: 仅在 Propose 形成结构目标时应用拆分指导
        body: |-
          只有形成或重组层级时才读取 `decomposition` 指定的完整指导，结合框架约束、当前模型和确认意图组织结构。保留已确认的结构及字段，不因部分确认或存在多种合规选择而暂停。概念边界和层级可由已有依据确定时自行决定；会改变 Element 标识、范围或已确认承诺，或存在实质权衡时，先请用户裁决。

          仅调整 Contract 不引入结构重组。必要指导不可读时停止相关结构工作，不用其他方法或实现目录猜测。指导本身有歧义时按本阶段决策规则处理，不以笼统的逐层确认要求代替判断。
      - name: Propose 使用制品定义先行写作
        body: |-
          编写各制品前，先按该制品的定义确定内容归属，再使用相应指导和模板。复用共享制品定义，不在入口另设内容边界。依据影响分析确定 Semantic Delta 范围，按确认设计写完整目标内容。复用既有标识；修改或移除 Section 前，在当前模型核对标题及原文。示例写明条件与可观察结果，除非精确表示本身就是契约，否则不规定实现结构、排版、标题顺序、完整例句或测试拆分。

          新建或复杂修订完成联合校验后，用 `xirang expected <name>` 审阅改动索引和计数。出现非预期操作时修正来源，解决前不能宣告就绪。
      - name: 影响分析与目标编译
        body: |-
          Propose 随提案和设计分析完整意图，在形成差量前对照方案复核。把结构和契约视为同一模型的不同影响范围。从各层应承担的持续要求出发，读相关声明、契约与协作关系，包括父级自身承诺；检查现有结构是否足以表达职责，区分受到影响和自身须改的对象。按 [Decision Record 机制](element:decision-record-mechanism) 编译已确认结构及具体场景。

          按 [制品依赖](element:artifact-graph) 先写 `proposal.md`，再写 `design.md`，再统一形成结构与 Contract 的差量。执行 `xirang check "<name>"` 并修正 `delta` 与 `target` 两项的全部错误后，根据提案、设计与目标承诺编写 [Tasks](element:tasks-document)，逐份对照计划制品的定义与模板核实。设计说明验收标准与必要证据，实施目标保留相应验证方向。

          新建和修订期间，已有上下文不足以确定实际目标时通过 `model/expected.md` 按需读取。无需等待任务文件即可理解已形成的目标模型。
      - name: 设计就绪与 Change 选择
        body: |-
          先拟定短横线分隔的小写标识，运行 `xirang list`，核实相关制品、适用记录、模型和实现证据。新建与修订都以充分的设计依据为前提；修订还须结合已有制品与用户当前输入。判断问题、预期结果、约束、影响范围、方案和验收标准是否足以形成一致的 Change，识别影响 Definition、Contract 或结构的未决选择。不能按输入长度、技术关键词、子系统数量或是否有 Design Summary 分流。就绪判断与缺口只留在对话中。

          复用有效决定和证据，补足缺失依据并判断其可靠性与适用性。推荐或采用方案前独立核实可行性及预期效果，说明判断和理由。即使没有字面冲突，也要查证可能妨碍目标的旧规则及实现的原始目的、必要性和取舍。能按已确认意图确定的偏差直接修订并说明，等价的局部组织由 Agent 选择。实质取舍按公共决策规则一次请用户决定一项。选项与后果明确时直接询问；需要设计探索时读取 `.xirang/references/explore/return.md`，解决后继续。

          设计未就绪时说明缺口，继续调查、讨论并按需维护记录。即使用户要求直接生成，也不创建 Change 或开始编写、修订制品。就绪后按用户意图选择 Change：

          - 明确新建且标识未占用时执行 `xirang new change <name>`。标识已占用则停止并请用户换名，不覆盖或自动改名。
          - 明确修订时原地更新，保留已有工作和处置。意图不明且标识已占用时，请用户选择新建或更新；非交互时停止并报告需要选择。
          - 用 `xirang status <name>` 取得 `workflow`、`formation.applyRequires`、制品顺序、路径、依赖和 `blockers`，绑定适用记录。按依赖形成完整计划与语义差量。起草中新出现的决定只暂停依赖内容，不把未定事项写成定论。

          Propose 只写所选 Change 的制品及经 CLI 维护、绑定的适用记录。记录权限遵循共享协议，不授权实施、修改当前模型或写入其他项目文件。
      - name: 审查范围与成果呈现
        body: |-
          已有 Change 先读取 `.xirang/references/propose/revision.md`。普通修订审查改动及可能因此不准确或不完整的内容，包含未编辑的关联内容。新建或复杂修订准备通过后读取 `.xirang/references/propose/drafting.md`，制品齐全后读取 `.xirang/references/propose/closing.md`，审查整个 Change。复杂度按语义、不确定性和实际影响判断，不按数量或预设的交流模式决定。

          起草期间按需分享实际草稿，遵循用户指定的协作方式。征求反馈前检查跨机制要求及失守对用户的后果。新发现或实质变化的风险在下次反馈或报告就绪前说明。推演中断和部分成功，按适用范围表达所需结果。完整审查还要核实方案是否应对整个 Change 的风险，以及如何验证改进与组合结果。

          两条路径共用 [Propose Review](element:post-propose-validation) 的审查依据、记录交接与校验规则。普通修订后主动呈现结果。新建或复杂修订完成审查和校验后，以 `xirang status <name>` 核实状态，一次呈现完整成果和审查发现。报告改进及原因、结构影响、制品变化、检查结果、错误、警告和剩余缺口。以实际语义与依赖检查发现和制品位置说明能否交给 Apply。制品齐全或校验通过不能单独证明就绪。

          分享草稿和呈现结果时，主动说明推导、依据和位置，说明影响判断的风险、证据缺口及适用性决定的理由。已讨论内容只解释实质变化及影响。按实际需要报告阻碍，进度信息限于有助于理解或决策的新内容。已有实施授权且整个 Change 就绪时，呈现后继续 Apply，无需另行接受整单。
      - name: Key Examples
        body: |-
          #### 有设计文档但没有 Design Summary

          用户提供的设计文档已明确问题、预期结果、约束、范围、方案与验收标准。即使涉及多个子系统，核对依据和现有承诺后也可直接形成 Change，无需重复提问。若设计缺少决定数据归属的关键选择，单说“继续”不能补齐这个决定。

          #### 编写中出现局部问题

          用户要求核实旧入口已不可用，同时保留另一种调用方式。起草时新发现是否保留某个别名需要裁决，暂停依赖该决定的部分，继续其余内容。决定明确后在设计中说明两种入口的条件、预期结果和证据，任务指明目标及验证方向，由 Apply 判断具体测试和旧覆盖的去留。

          #### 局部修订与完整记录

          普通修订只修改一处超时，但另一处未改的示例因此失准，二者一并复核。即使未改动其他承诺，最终校验前仍须核实全部适用记录的最新内容。
  element:quality:
    declaration:
      identity: quality
      kind: element
      parent: change-implementation
      title: Quality
      definition: Quality 是 Change Implementation 中独立评估实现并按需改进实现的阶段。它协调整体 Review、发现处置、可选 Optimization 与适用复审，向 Agent 提供判断完成所需的独立意见和交付事实。项目修改历史由 Git 承载，交付或放弃由 Archive 负责。
    sections:
      - name: 活动 Change 的显式重新验证
        body: 用户明确要求对活动 Change 从头验证时，Agent SHALL 保留已有实现、提交和历史，安排独立的新评价。旧意见供追溯，不能充当本次结果。恢复已有工作时，结合 Git、任务、Quality 与 Exchange 核实已完成的工作和可复用的依据，避免与尚在执行的写入冲突。
      - name: 按阶段与证据缺口推进
        body: |-
          Agent 在受审工作已经提交、所需测试通过时，依据实现和适用证据组织独立 Review。核实各项改进与共同效果，检查本次约定及适用模型承诺，依据适用要求与风险决定取证范围和深度。与项目约定的核查范围一致时，可复用仍适用的客观证据。无论是否有待办，必要证据暂不可得时，只有用户明确同意先审后补，才可带着该缺口及仅因此未完成的工作发起整体 Review。登记缺口并继续调查和补证。

          Agent 在整轮评价的基础上查证发现与同机制影响，处理已证实的偏差。Agent 按项目的修正复审指导判断是否需要独立复审。采用分组审查时，并行各组构成一轮；处理该轮发现并完成修正与必要复审后，再独立评价当前提交的整体效果。整体 Review 处理后可委派 OPT。首次覆盖整个 Change，后续可缩小。Optimizer 独立验证并分项提交保留的改进，原有缺陷交 Agent 处理。中断续做保留原委派、范围和起点，按现场核实进展。Agent 依据实际交付决定后续投入，OPT 结束时按独立的优化后复审指导评估累计保留改动。两类复审均按实际影响、风险与证据判断。核实原结论的适用性。默认对重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据依赖的机制时也应独立复审。其他影响明确、低风险且证据充分的改动可依靠已有验证。复审覆盖改动及其实际影响。
      - name: 实施完成的判断
        body: |-
          每个通过 Apply 完成的 Change SHALL 至少取得一次覆盖改进目标和集成结果的独立整体 Review，只有用户明确要求跳过时可免去。提前局部审查不能代替整体评价。改进及共同效果已有可信依据、约定约束及模型规范已兑现、所有实施目标与 Required Corrections 已完成或由用户明确跳过、所请求的 Review 均已收回且发现得到解决、必要验证通过、证据齐备且仍适用时，Agent 依据实际工作判断实施完成。跟踪的工作被跳过时仍须满足改进目标和适用要求。

          OPT 可选。实际执行的工作交付原始结果，未执行时记录简短原因。Agent 判断独立意见是否仍适用、是否需要进一步工作及能否完成。归档授权由用户掌握。
      - name: 质量事实与历史
        body: Quality SHALL 在每个 Change 的单一 Git 跟踪 JSON 中互斥、原子地保留实施基线、按委派关联提交和范围的 Reviewer 原始评价、OPT 原始交付或未执行原因。正式历史按实际交付逐条保留，独立于本地 Exchange 的可用性。任务记录进度，Git 记录实现及恢复。CLI 核实操作依据，不根据意见内容、数量、编号或到达顺序宣告通过或规定下一步。
      - name: Key Examples
        body: |-
          以下结果由 Agent 依实际证据判断。

          #### 证据待补

          实现已提交，约定验证所需环境暂不可用。用户明确同意先审后补，Agent 在委派中登记缺口。Reviewer 已独立审查可得证据并交付整体评价，缺口仍在。Agent 继续处理其他发现，补齐必要证据前保持相应任务待办、实施未完成。

          #### 新的独立判断

          用户因旧证据不可信要求对同一提交重新整体审查。新委派交付后可分别读取两条评价，Agent 依据本次结果判断。
  element:quality-aware-instructions:
    declaration:
      identity: quality-aware-instructions
      kind: capability
      parent: deterministic-operations
      title: Change 进度与质量概况
      definition: Change 进度与质量概况是 status 汇集制品就绪情况、两组任务进度和质量事实的能力。它区分可继续处理的输入与需要补齐的形成制品，向 Agent 提供判断依据。实施完成和归档授权由参与者决定。
    sections:
      - name: Scope and Non-goals
        body: 推进状态 SHALL 反映完整 Change 的必需输入是否齐备。独立评估和质量活动的安排由 Agent 结合工作进度与证据判断。
      - name: Business Logic
        body: |-
          `state` SHALL 只有 `blocked` 与 `ready`。缺少必需制品、缺少合法目标声明、已有任务清单不合法或无法可靠读取时，返回 `blocked` 和具体缺口。其余为 `ready`，包括合法待办、合法跳过，以及显式无目标且修正组缺省或合法的 Change。

          默认查询 SHALL 同时提供已导入 Review 的类型、受审提交、目标范围及是否已导入整体评价，以及实际 OPT 交付或未执行原因的概况。既有待办和任务完成度不影响这些事实的可见性。Quality 缺失、内容或顺序均不决定 `state`。
      - name: Edge Cases and Exception Handling
        body: 状态 SHALL 不比较 HEAD 或工作区，不从历史意见顺序推断覆盖。读取不支持或损坏的 Quality 时明确诊断，不推定通过。
      - name: Key Examples
        body: |-
          以下组合 SHALL 验证推进状态与事实独立。

          #### 待办修正与历史意见并存

          G1 至 G3 已完成，R1 仍待办，同一提交上有两组目标评价、尚无整体评价。`state` 为 `ready`，仍显示 R1 待办与两组已导入事实。完成 R1 及必要复审后仍为 `ready`，此时仍无整体评价。对修正后提交的整体评价导入后，状态不变，各份意见分别显示实际受审提交。

          #### 只有两个修正

          其余制品齐全，`tasks.md` 以 `## Goals: none` 开头，只跟踪 R1 和 R2，二者均待办，状态 ready，Goals 为 0/0/0/0，修正的总数、完成、跳过、待办为 2/0/0/2。完成 R1、由用户跳过 R2 后保持 ready，修正进度为 2/1/1/0。缺少 R2 的 Skip 原因则 blocked。

          #### 跳过理由不完整

          目标完成 2、跳过 1，修正完成 1、跳过 1。合法跳过时默认查询与 `--no-quality` 均为 `ready`。删除父级必要的 Skip 后两者均为 `blocked`，已有独立评价不能弥补该缺口。
  element:quality-cli-gate:
    declaration:
      identity: quality-cli-gate
      kind: capability
      parent: quality
      title: Quality CLI
      definition: Quality CLI 是以实施基线、Git 与委派上下文为依据的确定性操作能力。它记录基线，核实交付所对应的项目状态，导入原始意见并查询实际进展。独立判断属于 Subagent，是否推进与如何处置由 Agent 决定。
    sections:
      - name: 统一输出与诊断结构
        body: '`xirang quality` 各子命令 SHALL 在默认模式将必要结果写入 stdout，警告和错误写入 stderr。无必要返回值且无诊断的成功写入默认静默，JSON 仅返回 `{"success":true}`。调用失败保留稳定 code，结构非法使用 `INPUT_INVALID` 并以 2 退出，关联不符或操作失败以 1 退出。字段诊断在适用时以 `scope` 指出字段位置，并给出 expected、actual 和 suggestion。`--json` 将请求结果放入 `data`，诊断和处置建议放入同一对象的 `diagnostics`。默认可直接取得基线与未提交路径、状态中的委派事实和显式请求的历史。成功查询如实呈现缺失的事实。'
      - name: 协议说明的单一来源与投影
        body: CLI 帮助与 Agent 工作台 SHALL 从实现使用的同一份命令和字段定义生成对应协议。命令帮助说明用法、选项、必填输入、最小合法示例、确定性关联、退出码和诊断。Agent 的 Quality CLI reference 提供命令和委派输入形状，Reviewer 与 Optimizer 各自取得适用的交付 schema。阶段和角色指导承载执行时机与处置。Archive 的指导只消费所需查询和归档结果。
      - name: Scope and Non-goals
        body: "`quality baseline`、`import`、`skip-opt` 和 `status` SHALL 围绕活动 Change 的单一 Quality 记录提供确定性操作；委派的建立、打开与改动路径查询由 [Assignment Commands](element:assignment-commands) 承担。CLI 校验当前操作涉及的格式、所属委派、检出与提交关联。任务处置、证据评价、是否进入下一活动或交付由 Agent 判断。"
      - name: Business Logic
        body: |-
          **实施基线**

          `xirang quality baseline <change>` SHALL 在首次记录时保存 `baseCommit`、`branchName` 和绝对 `checkoutRoot`。默认取当前 HEAD，指定 `--base <commit>` 时解析该提交并要求它是当前 HEAD 的 Git 祖先，适用于实现已提交的 Snack。CLI 不推断实现从何时开始。首次记录时列出并拒绝本 Change 目录与绑定 Record 以外的未提交改动，显式 `--include-dirty` 可纳入工作，文件保持原样。

          当当前 checkout 是尚无 Change 隔离记录的 linked worktree 时，`quality baseline` SHALL 要求 `--exchange-root <absolute-root>`，用它定位并初始化 Exchange；路径必须为同一 repository 的 Git checkout 根。隔离记录存在时，CLI 从记录定位 Exchange root；如果同时提供 `--exchange-root`，该路径 SHALL 与隔离记录一致。参数只决定 Exchange 所属项目根，不改变记录的 `checkoutRoot`。CLI SHALL 在创建 identity 或 owner 前完成路径核验。已有基线时只核对当前分支和检出根，一致则返回原基线，不因 HEAD 推进或未提交工作而改变。不同则报告两组值。

          **按委派导入**

          Agent 在记录的实施检出运行 `xirang quality import <change> --assignment <id>`，委派类型由该委派决定。CLI 从原始工作区定位相应 Exchange。首次导入时在写入锁内核对实际写入根和分支、所属仓库和基线、委派类型与工作位置，按上下文读取 `opinion.json`，只检查相应结构、必填内容和可确定的关联。由 CLI 绑定能从上下文或 Git 确定的事实，调用方只指定 Change 和委派编号。每份交付按委派原子写入，重复请求按原委派和交付内容核对，已记录的提交不随之后的 HEAD 重新绑定。

          **Review**

          首次导入 SHALL 在上下文指定的受审检出复核委派条件，要求该处 HEAD 仍是上下文中的受审提交。还 SHALL 核对上下文 UUID 与实施 Change 的 identity；提前局部 Review 另外核对 detached Review Change 的 identity。Context、owner 与各参与 Change identity 任一缺失或冲突时，发布、打开、接续或首次导入均失败，不写入正式 Quality 评价。仅实施检出可有本 Change 的 `.quality.json` 未提交。提前局部审查核对独立检出，实施分支在此期间可继续推进，但标识必须保持相同。评价文件自身不填受审提交。

          - `full/change` 评价提案中各项改进并交付整体结论，`full/group` 按非空的改进名称评价指定组，`early-partial` 评价指定的已完成实施目标。三者均交付非空 `targets`。每项有 `target`、`completeness`、`correctness`、`coherence`、`risk`、`evidence`、`recommendation`，可附 `notes`。
          - 承担整体评价时交付 `overall`，含 `conclusion` 和 `recommendation`。同一人一次负责目标与整体时两部分齐备。分组后另行委派的整体汇总只交付 `overall`，以引用定位相关分组及复审意见。这次汇总与所引用的评价各用独立编号，分别绑定各自的受审提交，引用不要求提交相同。
          - `reviewKind` 为 `follow-up` 的复审交付 `followUp`，含 `subject`、`conclusion` 和 `recommendation`。

          所需评价字段为非空自然语言。CLI 不要求结果标记、等级或发现清单，也不从文字推断覆盖或结论。

          **OPT**

          CLI SHALL 从 Opt Context 取得起点，从实施检出当前 HEAD 取得结果，核实结果可由起点沿 Git 历史到达。中断接续仍从原委派的起点计算。首次导入时只允许本 Change 的 `.quality.json` 未提交。无保留改动可以是同一提交，只读检查要求起点与结果相同。改进交付含 `changes`、`verification` 与 `recommendation`，保留的各项以 `commit` 注明自身提交，并说明收益依据、文件和行为影响，可附 `attempts`、`unresolved`。各项提交须可解析、各不相同，位于原起点之后且为结果提交或其祖先。CLI 只核对这些提交关系与字段，不解释收益或据此判定工作归属。只读交付含 `opportunities` 与 `recommendation`。没有保留改动或可取机会时允许相应集合为空，仍须说明实际结果与建议。交付文件不填起止提交。

          `xirang quality skip-opt <change> --reason <text>` 记录确未执行的非空简短理由，持久化取值为 `not-performed`。已经执行的只读检查和无改动工作按实际交付导入。创建或导入 OPT 不要求先有特定 Review 记录。

          **只读查询**

          `xirang quality status <change>` SHALL 联合本地委派与正式历史，按编号报告类型、范围、适用提交和状态，并给出基线、OPT 交付概况或未执行理由。有效上下文已发布为已创建，出现交付文件为已交付，正式记录已经保存为已导入。已交付只表示文件已到达，已导入以正式记录为准，不表示评价结论。`--history` 在摘要之后追加完整正式历史，不重复摘要。

          JSON 的 `data` 为 `{change, record, baseline, review, opt, assignments, outstanding, gaps}`：

          - `record` 为 `absent` 或 `present`。
          - `baseline.status` 为 `missing` 或 `recorded`，后者带基线提交与分支；尚未记录基线是正常初始状态，不作为错误，并提示下一步运行 `xirang quality baseline`。
          - `review.full` 为 `absent` 或 `imported`，表示是否已导入覆盖整个 Change 的评价，`review.latest` 给出最近一次导入的编号、范围与提交。
          - `opt.status` 为 `absent`、`delivered` 或 `not-performed`（带未执行理由）。
          - `assignments` 是唯一的委派列表，每项 `{id, role, kind?, scope?, commit, status}`，`status` 为 `created`、`delivered` 或 `imported`；不另设与之重复的评价列表，也不以与 `scope` 同名的布尔字段表达是否含整体评价。
          - `outstanding` 列出尚未导入的委派编号。
          - `gaps` 每项 `{code, message, assignmentId?}`。

          枚举一律为小写连字符形式。默认文本分行给出 Quality 记录与基线、review、opt、outstanding 与 gaps，不输出单行 JSON。
      - name: Edge Cases and Exception Handling
        body: |-
          首次建立基线时，非 Git、detached HEAD、指定提交不存在或祖先关系无法确认均 SHALL 失败，保留原件。linked worktree 尚无 Change 隔离记录而未提供 `--exchange-root`，路径不是绝对 checkout 根、属于另一 repository，或与既有隔离记录不一致时，CLI SHALL 在写入 identity、owner 或基线前失败。首次建立 legacy owner 时，只接受可确定的原始与实施根历史，以及空的可识别回执标记；任一根的历史未决、标记目录非空、或 Exchange 与 Change/Context identity 不一致均失败。提前 Review 在实施 identity 缺失或冲突时不发布、不打开、不导入，原始 opinion 与 Quality 记录保持不变。无可用上下文、缺交付文件、角色不符、必填字段为空、检出或提交不符均不得首次导入。读取到不支持的活动记录时明确报告版本错误。查询发现缺失或损坏的本地资料时，标出可确定的事实和具体缺口，不推测成功，也不消除已有正式记录。仅有空目录时保留占号，不视为有效委派。

          委派上下文和意见 SHALL 依当前协议对应的类型和字段核验，不接受旧复审类型、旧交付字段或与当前格式混用的交付。校验失败保留已有记录和交付原件，不推断已导入。
      - name: Key Examples
        body: |-
          以下案例 SHALL 以实际检出、记录与状态输出判定，Windows 和 POSIX 结果一致。

          #### 基线首次记录与恢复核对

          分支 `feat-x` 的 `/repo` 仅有 `.xirang/changes/feat-x/` 与其绑定 Record 未提交，首次记录当前 HEAD、`feat-x` 与 `/repo`。随后切到 `main` 再运行，失败并给出两者。切回并推进 HEAD 后重跑，原基线不变。

          #### linked worktree 尚无隔离记录的首次基线

          实施 checkout 为同 repository 的 linked worktree `/work/impl`，原始 Exchange 根为 `/repo`，Change 尚无 `.git-isolation.json`。`quality baseline demo --exchange-root /repo` 保存 `/work/impl` 的 `checkoutRoot`，但把 legacy UUID owner 放在 `/repo`；遗漏参数、传入相对路径、其他 repository 的 checkout，或隔离记录存在后传入不同根时，均在写入标识与基线前失败。

          #### 其他未提交改动需要确认

          首次运行 baseline 时另有未提交的 `src/a.ts`，拒绝并列出该路径。带 `--include-dirty` 重跑后记录基线，文件内容不变。

          #### Snack 指定实现前的提交

          A → B → C，B 和 C 已包含实现。首次以 `--base A` 记录时保存 A。另一首次记录指定不存在的提交或与 C 分叉的 D 均被拒绝。

          #### 同一提交的两组与整体评价

          实施检出 M 在 A 上，委派 1、2 分别评价提案中的“统一判定”和“改进更新提示”。先导入 2 留下未提交 `.quality.json`，仍能导入 1。单独的整体委派 3 引用两组，只有完整 `overall` 即可导入。三条记录都关联 A。若 1 缺少 `risk` 或 3 缺少 `conclusion`，对应导入失败。

          #### 跨提交引用与导入

          委派 1、2 对 C1 的意见均已导入。修正后在 C2 创建整体委派 3 并引用 1、2。首次导入 3 时受审检出仍在 C2，结果关联 C2，1、2 仍关联 C1；若首次导入前已推进到 C3，则拒绝导入 3，保留已有历史。

          #### 提前意见只写入实施检出

          独立 detached 检出仍在 A，实施检出 M 已前进到 B，A 尚未合入。从 M 的基线分支可导入并绑定 A。从独立检出、另一工作树或 M 的其他分支写入均失败。首次导入前若受审检出换到 C 或有未提交 Delta，则原记录不变。

          #### 提前 Review 的实施标识

          提前 Review 的 Context 与 detached checkout 记录 UUID A，实施 checkout 也记录 A，且 Exchange owner 为 A；允许实施 HEAD 前进后创建、打开和首次导入。若实施 identity 缺失或变为 B，则创建与打开失败，首次导入不写正式意见；恢复 A 后原 delivery 可正常导入。

          #### 复审及 OPT 交付

          修正复审提交非空 `subject`、`conclusion`、`recommendation` 组成的 `followUp` 即可导入。从 A 开始 OPT，两项改进依次提交 B、C，导入记录 A 至 C。切到与 A 分叉的 D 时首次导入失败。在 C 上只读检查未发现机会，导入 C 至 C 的实际交付，不能用未执行理由覆盖。

          #### 接续后的分项提交

          委派 7 的历史为 C0 → C1 → C2。中断前提交 A 为 C1，恢复后提交 B 为 C2。各项分别注明 C1、C2，导入一次，正式起止为 C0 与 C2。若两项填同一提交、某项填 C0 或不在这段历史上的提交、检出尚有未提交的实现改动，均拒绝首次导入，保留原文件和历史。

          #### 中断与状态

          委派 7 发布上下文后显示已创建。交付文件到达后为已交付，导入成功后为已导入。Exchange 丢失后仍能在 `--history` 中取得 7 号原始评价。

          #### 分类失败与成功导入

          结构非法的质量输入以 2 退出，JSON 结果 success 为 false，诊断保留 INPUT_INVALID 和适用字段信息。关联不符退出 1。正常导入且无额外结果或诊断时不回显意见，JSON 仅返回成功。

          #### 复审交付不接受旧字段

          当前复审上下文的 `reviewKind` 为 `follow-up`。交付 `reassessment` 对象，或在 `followUp` 中以 `assessment` 代替 `conclusion`，均拒绝导入。已经提供 `conclusion` 再附旧字段也拒绝。委派仍可追溯，原交付和已有历史不变。合法意见成功导入后即使丢失本地交付，仍能查到原结论、建议及受审提交。
  element:quality-orchestration:
    declaration:
      identity: quality-orchestration
      kind: element
      parent: quality
      title: Quality Orchestration
      definition: Quality Orchestration 是 Agent 安排独立审查、委派优化和质量交接的协作协议。它约束委派、等待、结果归属与后续判断；评价方法属于委派指定的角色，操作核验与历史存储属于 CLI。
    sections:
      - name: Subagent 超时和等待规则
        body: |-
          Subagent 的等待 SHALL 由 common 的回合与授权规则承担，quality 提示词不另行重复：等待会唤醒本会话的 Subagent 时结束回合，终止 Subagent 须先取得用户同意；记录一份有效意见不等同于整轮完成，缺失或无效意见不能充当独立评价。息壤不设 Subagent 默认等待预算；一次工具等待超时或仅经过一段时间，不构成失败，也不触发询问。有用户明确约定的提醒则遵守该约定。

          - **Subagent 未及时返回**

            - Subagent 在预期时间内没有返回
            - Agent 不得将这种情况视为失败
            - SHALL 继续等待
            - SHALL NOT 在收到结果前进入 payload 校验

          - **用户约定的提醒**

            - 用户明确要求「十分钟后告诉我」时，Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。
      - name: 语言一致性
        body: 质量指导 SHALL 使用与现有模板一致的语言，面向当前执行者用直接祈使或第二人称。Subagent 的指导明确区分接受委派的 Subagent 与发起委派的 Agent。阶段入口按当前行动和所需依据组织。
      - name: 评价处置与后续投入
        body: |-
          Agent SHALL 结合已导入的独立评价、用户意图、Change Plan、目标模型、实际实现、证据、风险和修正成本判断后续工作。无效委派或缺失的必要意见须处理，未取得实际依据时不推定问题解决。整轮查证并处理后按修正复审策略判断。独立整体评价处理后才启动可选的 OPT，导入实际交付并按其结果决定是否继续或停止。OPT 结束时单独判断累计保留改动的复审需要。

          恢复时依据 Git、任务、正式历史及当前 Exchange 对照实际工作和未竟委派。既有评价、修正及其证据仍适用时复用；已交付未导入的文件按原委派核验。Agent 在取得独立整体评价或用户明确要求跳过、已请求的审查全部收回、发现解决且必要验证充分有效后，按[实施完成条件](element:quality)核实改进及组合效果、约定要求与任务处置，结合用户授权判断完成。
      - name: Agent 的编排职责
        body: Agent SHALL 选择工作范围，确保受审实现已提交并通过所需测试，组织独立评价、查证整轮发现、安排修正和适用复审，判断优化投入与最终验证。Reviewer、Optimizer 各自取得 Change、目标语义、证据与角色规则，对委派工作独立负责。CLI 提供上下文、导入、事实查询与诊断。Agent 的判断和 Optimizer 的自测不能替代必要的独立评价。
      - name: 向 Subagent 明确委派任务
        body: |-
          Agent SHALL 在实际工作检出使用 CLI 创建委派，提供原始项目根、Change 名和 `assignmentId`。向 Reviewer 按需补充背景。新 OPT 委派只传上述三项；接续中断的 OPT 时，Agent 明示恢复并交代进展和下一步，沿用原编号、范围和起点。审查对象、是否兼任整体评价、参考意见、仓库外证据和已知缺口由 Review Context 提供；优化模式、范围和约束由 Opt Context 提供。Agent 核实交付的对象和范围，在实施检出逐份导入原件，按需取得完整依据。

          默认一位 Reviewer 评价改进目标与集成结果。大型 Change 按相对独立的改进分组时，Agent 用提案中的改进目标名称指定各组范围，同一目标不拆维度。各组意见随交付逐份导入，收齐后作为一轮处理。完成修正和必要复审后，另建引用相关意见的整体委派，由一位 Reviewer 对当前提交独立综合。提前审查允许继续实施；其他 Review 期间保持实施检出的受审状态，直到仍使用该检出的有效委派全部导入。需要复审时明确修正或优化对象与影响，依据复审目的选择续用或新的 Reviewer，每次独立编号。
  element:realization:
    declaration:
      identity: realization
      kind: perspective
      parent: project.root
      title: Realization
      definition: Realization 是将项目意图落实为项目状态的 Perspective。推进过程说明如何构建或重建 Semantic Model、形成、实施和归档 Change。协作结构说明参与者的职责、决策依据的维护、交互界面、扩展知识与本地交接空间。两个角度共同解释如何落实用户授权的工作，目标语义由 Semantic Model 与 Change 表达。
    sections:
      - name: 通过 Semantic Model Build 构建模型
        body: |-
          Realization SHALL 通过 Semantic Model Build 构建或重建 Semantic Model。

          - **项目需要建立模型**

            - 用户授权模型构建范围与依据
            - Realization 进入 Semantic Model Build
      - name: 通过 Change Realization 落实变更
        body: |-
          Realization SHALL 通过 Change Realization 将已授权 Change 落实为项目新状态并完成归档。

          - **Change 获得授权**

            - 完整 Change 可进入实现
            - Realization 推进 Change Implementation 与 Archive
      - name: Participants 承担协作职责
        body: |-
          Realization SHALL 由 Participants 承担授权、判断与编排。

          - **推进需要语义判断**

            - 确定性操作不足以完成决策
            - 适用 Participant 承担判断
      - name: Interaction Surfaces 提供操作支撑
        body: |-
          Realization SHALL 由 Interaction Surfaces 提供配置、呈现与确定性操作。

          - **推进需要模型操作**

            - Agent 需要查询、校验或状态转换
            - 它通过适用 Interaction Surface 完成操作
      - name: 以两个维度完整描述落实
        body: |-
          Realization SHALL 由推进过程完整描述 Activity 或 Stage 的入口、推进、约束与结果，并由协作结构完整描述 Participant 或 Agent role 的授权、责任、判断、操作、协调与交付。

          - **理解同一落实工作**

            - 用户或 Agent 查看一个 Realization 工作
            - 推进过程说明工作如何成立且协作结构说明主体承担什么职责
      - name: 允许跨维度语义覆盖
        body: |-
          推进过程与协作结构 MAY 在各自维度表达相互覆盖的规范语义，且任一维度 SHALL NOT 被表达为另一维度的差量。

          - **Role 承担 Activity**

            - Agent role 描述其承担 Activity 的相关职责
            - Activity 与 Role Contracts 分别保持各自维度的完整语义
      - name: Extensions 注入阶段知识
        body: |-
          Realization SHALL 允许 Extensions 在框架声明的 hook 点为阶段、Subagent 与制品编写追加知识。注入只增加指导，不改变推进过程的门禁、用户授权与协议格式；去掉某个扩展时推进过程仍按核心规则运行。

          - **项目关闭 Git 扩展**

            - 项目的 `extensions` 不含 `git`
            - Apply 在当前分支工作，归档后不合并、不清理，其余门禁不变
      - name: 在授权范围内协作
        body: Realization 中的 Agent SHALL 依据整体目标调查履职所需的上下文，在各自职责和授权内行动。有价值的职责外发现连同依据、影响和建议交给责任方，Agent 判断后续安排。只有受正确性、可行性或授权问题影响的工作暂停。
      - name: 共享本地交接资料
        body: 同一 Change 的 Agents SHALL 经原始工作区的 Exchange 跨检出、跨会话交接委派与工作资料。它只在本地留存，随交付或放弃独立归档。已导入的独立意见由 Change 的正式 Quality 记录保留。
      - name: 跨阶段的决策依据
        body: 构建模型与形成、修订 Change 时，参与者 SHALL 通过 [Decision Record 机制](element:decision-record-mechanism) 传递意图、决定、理由及适用范围。记录服务于确认与核对，不独立确定项目目标。
  element:references-home:
    declaration:
      identity: references-home
      kind: capability
      parent: agent-workbench-projection
      title: 共享 Reference 交付
      definition: 共享 Reference 交付是息壤完整专项指导的项目级交付契约。它按执行者当前的工作分组组织唯一内容来源，承载语义写作与质量协作等独立指导，维护项目根引用、文件唯一性、工具中立、按需加载和用户模板路由；公共基础与阶段流程由 skills 承担，物理同步由 [Agent 工作台投影与同步](element:agent-workbench-projection) 执行。
    sections:
      - name: Scope and Non-goals
        body: 共享 Reference 交付 SHALL 在项目级提供工具中立、按主题唯一维护的完整专项指导，并支持按需读取和用户模板路由。公共基础与阶段流程由 skill 承担，具体工作由 Agent 与 Subagent 按各自角色执行。
      - name: Business Logic
        body: |-
          三分区差量的 Definition、Guidance、Template 从 semantic-delta 制品的写作指导源文件投影到项目根 `.xirang/references/artifacts/semantic-delta.md`，文件名与 Agent 工作台入口一致，Windows、macOS、Linux 上均可按项目根定位。

          内置参考指导唯一物化于项目根 `.xirang/references/<组>/<名>.md`，源文件为安装包内 `guidance/references/<组>/<名>.md`，两者一一对应；各工具 Skill 目录不保存副本。内置文件按组放在对应子目录，目录名不证明其中每个文件都归 Xirang 管理，文件名不带 `xirang-` 前缀；名称与所在组及职责一致，而不是沿用旧文件名。reference 按执行者当前的工作组织：阶段专属内容按阶段分组，跨阶段内容按动作分组，共 38 份：

          | 组 | 参考指导 |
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

          入口标明文件相对于项目根。Skill、Subagent 制品、参考指导和共享片段以 POSIX 格式引用 `.xirang/references/<组>/<名>.md`。Windows、macOS 与 Linux 上交付相同子目录结构，按项目根和本地路径规则定位同一文件。内容与规范生成源一致，同一完整规则只维护一次。

          同步逐文件覆盖清单内的受管文件，按需创建组子目录，不做目录级删除；清理只作用于显式登记及受管依据可确认的对象，不按名称模式猜测所有权。用户修改的受管文件按源模板重新交付，自定义方法和模板使用独立文件，留在 `.xirang/references/` 顶层或用户自选位置。

          此前平铺交付的 31 个 `.xirang/references/xirang-*.md` 文件名逐一登记在清理清单中。执行 `xirang update` 时，清单内文件仅在带有 Xirang 托管标记或内容与已登记的已知版本一致时删除；清单外文件、不满足受管依据的同名文件以及 `.xirang/references/` 顶层的用户文件一律保留。

          完整专项指导覆盖模型导航、语义写作及业务规格、结构分解及方法编写、证据与测试质量、配置修改、Decision Record 机制、Quality 与恢复。Decision Record 机制的指导按动作分为三份：`records/use.md` 承载使用记录（读取、面向用户呈现、记录决定与 Summary 门禁），开始使用记录时以及 Propose、Build 进入时读取；`records/write.md` 承载写入记录（确认即记录、条目写入标准、写入协议），需要写入或修订记录时读取；`records/compile.md` 承载编译记录（Change 记录选择与绑定、写作规则），选择、绑定记录或把记录编入 Change 或 Candidate 时读取。Explore 不读取编译指导。把记录原名复制到 Candidate 的 `records/` 的规则仅 Build 使用，由 `build/review.md` 承载。共享语义写作指导规定当前状态、Declaration/Contract 边界、Section、示例与源意图忠实性；质量协作指导衔接独立取证、委派、评价处置、复审、优化和交付，恢复入口在 Apply。common 承载配置使用核心（context 读取与 hook 作用范围）；写制品才需要的配置规则由 `configuration/use.md` 承载，Agent 编写或修订受工作流管理的文档前读取；用户修改请求按需读取 `configuration/edit.md`。

          `apply/implementation.md` 提供实施、修正、验证与提前局部 Review 的判断依据。`quality/review.md` 承载各类 Review 的委派和委派前自查。`quality/review-findings.md` 承载整轮调查、同因问题处理、复发、修正及复审安排。`quality/optimization.md` 承载优化委派、结果处置和后续判断。Apply 依据当前检出和工作证据判断恢复位置。Optimizer 的角色描述说明委派输入和接续要求；`quality/cli.md` 提供对应命令、输入格式及只读模式。`apply/output.md` 承载实施完成判断、完成指导、报告与交接。各入口按决策需要获取指导，委派步骤不重复各类审查的进入条件。

          `model/expected.md` 统一承载目标语义读取协议，按当前问题选择范围最小的读取方式：以 `xirang expected <change>` 列出改动对象及其层级变化，按 identity 读取所选对象的目标内容，需要全部改动对象时用 `--all`，需要检索包括未改动内容在内的完整模型时用 `--export`。协议由使用方触发，与通用模型导航分开交付。

          `implementation/coding.md` 是 Apply、Reviewer 与 Optimizer 共享的 [实施与证据判断指导](element:agent-prompt-guidance) 的唯一交付来源，承载 Verification and Validation（含可信证据与测试质量）和 Code design（含可测试性）。按实施或评价成果及其证据的需要读取。代码设计优先删除、标准库、平台原生能力、已安装依赖和直接表达，保持职责与控制流清晰、改动易局部化、各部分内聚、依赖显式且最小，不强行拆开相互依赖的部分，只为当前实现的具体收益增加结构。

          `experiments/routing.md` 承载 Agent 的实验路由：需要用户实时参与的实验由 Agent 亲自执行，输出无论大小写入文件、只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 与 Apply 在需要实验时读取。

          `configuration/use.md` 承载写制品时的配置规则：proseLanguage 作用于新写或改写的自然语言并保留 canonical tokens、`Key Examples` 与 MODIFIED Section 的原标题；配置与指导不写入制品，除非它们独立描述目标的预期语义；复用已知的全局 context。制品 `.before` 内容由 `artifacts/<id>.md` 中的读取指令取得。

          默认结构分解指导交付为 `.xirang/references/model/decomposition.md`，可通过默认 decomposition 值解析读取，按领域概念、能力或用户目标按项目需要逐层精化结构，区分有语义边界的 Perspective，使用类型化 Relationships 表达跨视角联系，在 Kind 不足时扩展元模型；不限制 C4 或固定层数。用户显式项目方法优先，框架身份、父子精化、同层单一维度、按需精化与确认纪律由共享语义写作/工作流承担。本项目方法保留 semantic-objects/realization 及 realization-process/collaboration-structure 维度，项目专属划分不成为所有项目默认要求。

          `quality/review-after-corrections.md` 与 `quality/review-after-optimization.md` 作为两份独立的公共默认文件交付，未安装工具时同样可用。各项可用项目指定的文件整份替代。两份默认指导的标题分别为 Review after Corrections 和 Review after Optimization，承载修正和保留优化的复审策略，不因一处定制改变另一处。

          Windows、macOS 与 Linux 上，`xirang update` 以项目根为基准，按平台路径规则逐项定位以下显式登记的相对名并清理受管旧指导：`testing/test-quality.md`、`quality/reassessment.md`、`quality/opt-reassessment.md`、`implementation/external-systems.md`、`apply/partial-review.md`、`apply/repeated-failure.md`、`quality/correction-review.md`、`quality/optimization-failure.md`、`quality/recovery.md`、`quality/reach.md`、`quality/open-ended-reach.md`、`quality/seal.md`、`quality/wording-clarification.md`。以受管标记或已登记版本内容核实所有权；未确认归属的同名文件、同目录的用户材料及自定义指导原样保留。

          指导按实际工作需要读取，当前有效可用时复用，换项目、正文丢失或指导变化时重读；common 不预加载全部参考指导。探索或撰写目标项目的功能行为 Contract 前加载业务建模指导，单纯消费契约不触发该指导。

          框架不得交付提交说明模板。提交说明格式来自用户配置的 `git.commitGuide`；Git 隔离方法与归档后交付指导属于内置 Git 扩展，安装在 `.xirang/extensions/git/`，不属于参考指导。`xirang update` 按受管依据删除此前交付的 `apply/isolation-*.md`、`archive/git-handoff.md` 与 `archive/commit-*.md`，保留用户文件。

          调试与代码退役分别按实际任务提供指导，不是连续的必经步骤。两份参考指导由 Apply 和 Reviewer 共用，入口只说明何时读取；常规新功能开发、预期的红灯及常规审查不预读。新功能开发中若出现需要调查的意外故障，转为按需读取调试指导。

          `debugging/diagnosis.md` 指导诊断者检查完整错误、失败输入和相关输出，在编辑前选择能区分候选原因的检查；沿错误数据追到首次违反契约的职责。拟在报错调用方加保护条件、回退或特例时，先核对它是否负责容错；调用方有容错职责可在本地修，上游违约就修上游。单个调用方测试变绿不证明修对位置。偶发故障一次重跑通过只说明本次未复现；尽量保留失败输入、环境或事件时序，证据不足则说明缺口，不规定重试次数。

          `implementation/code-retirement.md` 以 Change Plan 和 Expected Semantic Model 为依据按职责而非整个文件判断去留。目标明确移除的承诺，其专用实现、入口和回退逻辑 随本次 Change 移除；不以迁移未完、未来退出条件或假想消费者保留旧行为。仍承担其他有效承诺的部分保留。内部旧路径无剩余职责且调用证据支持时可在范围内移除。已发布接口在仓库中无调用方，不证明外部无人依赖；当前 Change 已明确授权相应的不兼容变更则按授权执行，无须重复询问，否则先说明影响，由用户决定。读取条件为现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么。旧要求可能仍在差异未显示的位置被陈述：选择新旧要求会导致不同动作的场景，对按旧要求行事或按新要求行事的每个角色或组件，沿其实际入口追踪到它最终加载或运行的全部内容，对齐仍给出旧指令的位置，并验证该场景，而不只验证新路径。核查结论须以决定该场景结果的实际加载或运行内容为依据，未查到的部分作为证据缺口报告。

          移除功能承诺不授权迁移、覆盖或删除已有用户数据。Change 已明确约定数据处置的对象、范围与结果时按约定实现，无须重复询问；未约定就保持数据不动，只有因此无法实现目标时才提出缺口请用户裁决。

          `explore/return.md` 只由 Propose 或 Apply 需要设计探索的触发处直接加载。`propose/revision.md` 定义已有 Change 的修订策略。新装和更新都须从实际入口可达，按显式文件清单同步和清理受管指导，保护非受管文件。

          `cli/use.md` 集中说明 CLI 默认结果供直接阅读，程序处理时可考虑对支持的命令加 `--json`。由 Agent 工作台的公共指导提供按需入口，其他指导按各自任务给出具体调用，不重复维护完整规则。
      - name: Edge Cases and Exception Handling
        body: |-
          写入前 SHALL 校验全部 reference 文件名全局唯一及内容工具中立。文件名冲突须报告文件与来源且不写入；包含需专门转换的工具语法时报告 reference 与匹配内容，不写入该 reference。未登记用户文件保持原样，受管前缀本身不证明可删除。

          提交说明由 `git.commitGuide` 指定；未配置时没有附加格式要求，不可用时按项目配置读取规则告警并按未配置处理。配置选中的分解或复审指导无效或不可读时报告具体缺口，停止依赖该项的工作，不以另一份指导代替。
      - name: Key Examples
        body: |-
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

          #### Decision Record 机制的指导按用途载入

          Explore 按需读取使用和写入指导。Propose、Build 在需要选择或编译来源时读 `records/compile.md`。复制原名快照的规则只在 `build/review.md` 维护。

          #### 按组子目录交付

          至少配置一种 Agent 工具时，setup 或 update 交付表中全部 38 份分组 reference。Propose 从 `propose/drafting.md` 取得起草指导，三分区差量写作从 `artifacts/semantic-delta.md` 取得。`.xirang/references/` 顶层不生成平铺受管文件。Windows 与 POSIX 上得到相同的组目录与文件名，正文引用均为 POSIX 记法。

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

          项目的 `quality/seal.md` 有托管标记，`apply/partial-review.md` 由用户独立编写且无受管依据，另有 `quality/my-review.md` 作为项目复审指导。update 清除前者、保留后两者及项目选择。新的 Agent 工作台从实施指导得到提前审查条件，无需读取旧路径。

          #### 配置未指定提交格式

          项目未设置 `git.commitGuide`，Apply、Optimizer 与交付后的 Archive 均能按实际改动编写简洁说明。指导文件不可读时报告告警，不寻找内置模板。

          #### 指导退役与用户文件同在

          Windows 与 POSIX 项目中，`quality/reach.md` 与 `quality/open-ended-reach.md` 带托管标记，另有用户自定义 `docs/custom.md`。update 清理两个登记的受管文件，保留用户文件与配置原件；若其中一个同名文件缺少受管依据，则保留它。新装和更新后的 Agent 工作台均不交付或依赖这两份指导。

          #### 按文件名和归属更新

          Windows 的 `C:\work space\demo` 与 POSIX 的 `/work space/demo` 上更新已选工具，均能从使用处取得 `model/expected.md`；移除有托管依据的 `implementation/external-systems.md`。同名但无归属依据的用户文件和相邻自定义文件保留，不因路径相近而删除。

          #### 按精确相对名退役测试指导

          Windows 项目根 `C:\work\demo` 与 POSIX 项目根 `/work/demo` 下各有受管的 `.xirang/references/testing/test-quality.md`，同目录还有用户的 `custom.md`。更新后旧受管文件和读取它的入口消失，用户文件原样保留。再次更新不重建旧文件。若同名文件无受管标记也不匹配登记版本，则保留它；新安装不生成该文件。

          #### 复审文件更新的所有权边界

          旧项目有受管的 `quality/reassessment.md`，同目录的 `opt-reassessment.md` 已由用户自建，不含受管标记且不匹配登记版本。更新后两份新默认指导可用，仅清理前一份受管旧文件，用户文件保留，不因仍存在同名旧文件而改用它。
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

          目标模型 SHALL 表达演进后持续成立的项目要求。已有承诺满足要求时无需条目。没有模型变化时集合为空，目标即当前模型；空差量的完成标记不属于 Entries。分区按实际变化使用，仅有关系变化时不制造 Element 差量。
      - name: 与 Model 同构存储
        body: |-
          Semantic Delta SHALL 持久化于 `.xirang/changes/<change>/` 的三个模型分区，并在 Model 单元字段基础上为每个 Entry 携带 operation。

          - **加载 Change Delta**
            - CLI 读取一个活动 Change
            - CLI 从三分区联合加载全部 Entries 而不从 Plan 推断缺失语义

          - **创建结构 delta**
            - change 修改 Metamodel、elements、containment 或 semantic relationships
            - SHALL 在 `.xirang/changes/<name>/` 对应分区（`metamodel/`、`elements/` Declaration Entry、`relationships/`）写入 delta 单元
            - 使用与 Model 同构的单元记法并携带 operation 字段

          - **结构模块与 Contract 同属一个 delta**
            - change 同时修改结构与 Element Contracts
            - Metamodel、Element Declaration 与 Relationship operations SHALL 写入对应分区单元
            - Section operations SHALL 写入对应 change-local `elements/` 单元正文
            - 系统 SHALL 共同 materialize 一个 Target Semantic Model
      - name: 不污染目标状态
        body: |-
          Delta operation 与变更历史 SHALL 只属于 Change，SHALL NOT 成为 Expected Semantic Model 或同步后 Semantic Model 的组成。

          - **同步 Delta**
            - Semantic Delta 成功应用到 current Semantic Model
            - 结果只保留目标语义内容而不保留操作类型
      - name: 在 Entry 粒度表达 operation
        body: |-
          Delta 中的 Metamodel 与 Element Declaration Entry SHALL 在 frontmatter 携带 `operation`；Element Contract 的 Section Entries SHALL 通过 `## ADDED Sections`、`## MODIFIED Sections` 与 `## REMOVED Sections` 分节获得操作类型；Relationship entries SHALL 各自携带 operation（仅 ADDED 或 REMOVED，endpoint/kind 变化以 REMOVED 旧 tuple 与 ADDED 新 tuple 表达）。

          - **仅修改 Element Contract**
            - Delta 只改变一个 Element 的 Sections
            - Element frontmatter 只用于定位且不声明 Declaration operation
      - name: 支持 Element 单元内独立 Entries
        body: |-
          一个 Element Delta 单元 SHALL 能独立表达 Declaration Entry 与零到多个 Section Entries；仅修改 Declaration 时正文 SHALL 为空。

          - **同时修改声明和契约**
            - 一个 Element 的 parent 与多个 Sections 均需改变
            - 同一单元分别以 frontmatter operation 和 Sections 分节表达完整目标 Entries
      - name: 禁止冲突操作
        body: |-
          同一 identity 在一个 Semantic Delta 中 SHALL NOT 出现冲突操作；`ADDED` identity 已存在、`MODIFIED`/`REMOVED` identity 不存在、声明 MODIFIED 无有效变化 SHALL 被验证拒绝。

          - **检测标识前置条件**
            - `ADDED` identity 已存在于当前模型，或 `MODIFIED`/`REMOVED` identity 不存在
            - validation SHALL 返回包含 operation、identity 与 source location 的 error

          - **声明 MODIFIED 无有效变化**
            - `MODIFIED` payload 与当前模型聚合相同
            - validation SHALL 返回 operation reconciliation error

          - **Operation identity precondition**
            - `ADDED` identity 已存在，或 `MODIFIED`/`REMOVED` identity 不存在
            - SHALL 返回包含 operation、identity 与 source location 的 error

          - **Declared MODIFIED 无 effective change**
            - `MODIFIED` payload 与 current Semantic Model aggregate 相同
            - validation SHALL 返回 operation reconciliation error

          - **同一 identity operation 冲突**
            - 同一 identity 出现多个不构成合法 structural replacement 的 operations
            - validation SHALL 返回 conflict error
            - MUST NOT 依赖 source order 选择 operation
      - name: 联合验证 Kind 目标
        body: |-
          Metamodel Entry 以 Element Kinds 与 Relationship Kinds 的稳定 identity 识别对象；Kind 变化 SHALL 与 Expected Semantic Model 中的 Element Declarations 与 Relationships 联合理解。

          - **修改 Kind 约束**
            - delta `MODIFIED` element kind 或 relationship kind
            - payload SHALL 包含该 identity 的完整目标 constraints
            - Expected Model 中全部 elements 与 relationships SHALL 重新验证
      - name: 统一操作类型
        body: |-
          Semantic Delta 的操作类型 SHALL 只有 ADDED、MODIFIED 与 REMOVED；ADDED 与 MODIFIED 携带对应实体的完整目标内容，REMOVED 只声明需要移除实体的 identity。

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
  element:semantic-delta-entry:
    declaration:
      identity: semantic-delta-entry
      kind: element
      parent: semantic-delta
      title: Semantic Delta Entry
      definition: Semantic Delta Entry 是 Semantic Delta 的组成单位。每个 Entry 由 operation、entity type 和 identity 构成。operation 指定操作类型，entity type 和 identity 共同确定作用对象。可操作的对象包括 Element Declaration、Section、Relationship、Element Kind 和 Relationship Kind。
    sections:
      - name: 以实体粒度作用
        body: |-
          Entry SHALL 作用于 Element Declaration、Section、Relationship、Element Kind 或 Relationship Kind；同一 entity type 与 identity 在一个 Delta 中 SHALL NOT 存在冲突操作。

          - **检测冲突操作**

            - 同一实体在一个 Delta 中出现互相冲突的 Entries
            - CLI 拒绝该 Delta
      - name: 限制 Relationship 操作
        body: |-
          Relationship Entry SHALL 只使用 ADDED 或 REMOVED，因为其有向 source-kind-target 全部内容就是 identity。

          - **改变 Relationship**

            - 目标状态需要不同的 Relationship 三元组
            - Delta 移除旧三元组并新增新三元组
      - name: 保持 Relationship 三元组唯一
        body: |-
          Relationship identity SHALL 为 `(source elementId, relationship kind, target elementId)`，同一 tuple SHALL 最多存在一条 relationship；endpoint 或 kind 变化 SHALL 使用 `REMOVED + ADDED`。

          - **重复三元组被拒绝**

            - 同一 `{source, kind, target}` 在一个 Delta 中重复
            - validation SHALL 拒绝该重复并保持旧三元组不变
      - name: 省略的属性不得存在于目标态
        body: ADDED 与 MODIFIED SHALL 给出完整的框架目标属性，省略的可选语义属性在目标中不存在。Element Declaration 与 Element Kind 中的[用户元数据](element:semantic-model) 不参与语义比较，不通过 Delta 增删改；仅改变用户键不构成有效 MODIFIED。REMOVED 仍只声明受作用对象的标识。
      - name: 作用于 Element Contract 的 Entry 以 Section 为对象
        body: |-
          Element Contract Entry SHALL 以 Section 为粒度，而不是整份 Contract。

          - **修改 Contract 中一项语义**

            - Change 只改变一个 Section
            - Delta 只寻址该 Section 的 identity 与完整目标内容

          操作与 identity 在输入层判定；新增、修改映射到完整目标 Section 后 SHALL 按 current Semantic Model 的正文规则校验，不重查未改动 Section。删除只声明 identity，无目标正文；完整目标的结构与引用校验不因此缩小。
      - name: 统一操作类型
        body: |-
          Semantic Delta Entry SHALL 使用 ADDED、MODIFIED 或 REMOVED；ADDED 与 MODIFIED SHALL 携带对应实体的完整目标内容，REMOVED SHALL 只声明 entity type 与 identity。

          - **修改规范性实体**

            - 一个现有实体在目标状态中内容变化
            - MODIFIED Entry 直接声明其完整目标态而不叙述变化过程

          - **新增 element**
            - delta 在 `ADDED` 中声明 element
            - payload SHALL 包含 stable identity、kind、parent、title、definition 与完整的框架目标属性
            - identity SHALL 不存在于 current Semantic Model

          - **修改 parent**
            - `MODIFIED element` 的 target parent 与 current Semantic Model 不同
            - Target SHALL 保持 stable element identity
            - validation SHALL 重新检查 containment 与 Metamodel constraints
  element:semantic-model:
    declaration:
      identity: semantic-model
      kind: element
      parent: semantic-objects
      title: Semantic Model
      definition: Semantic Model 是项目用户意图的完整结构化规范表达，独立建模以统一声明项目是什么。它服务两个目标：让用户以更少的注意力在不同抽象层级理解、讨论和决策项目；让 Agent 据此导航、验证、实现和演进项目，使最终产品与模型保持一致。它包含 Metamodel、Hierarchical Elements 与 Relationships，不包含单次演进的 Semantic Delta、Change Plan 或落实这些意图的 Realization 过程。
    sections:
      - name: 完整表达项目语义
        body: |-
          Semantic Model SHALL 在可扩展 Metamodel 约束下，以按项目需要逐层精化的 Hierarchical Elements 与显式 Relationships 完整表达项目用户意图。用户与 Agent 无须猜测模型层级、契约与关系，在各自关注的抽象层级都能判断 Elements 如何关联、各自承担什么职责、在何种条件和约束下必须保证什么结果，包括影响判断的重要例外。完整性不要求穷举满足同一承诺的内部实现步骤。

          遵循明确的实现约束。保持目标语义的常规、稳定、低影响细节可按项目惯例推导并说明依据。合理选择会导致实质不同的用户可观察结果、用户义务、风险或架构取舍时，须先请用户裁决，将结论按性质落实到相应语义或设计制品。

          从模型整体看，各层局部内容的归属、详略与主次 SHALL 符合该层对整体的贡献。项目长期遵守的约束由模型表达；仅对一次演进有效的决定由 [Change Plan](element:change-plan) 承载。维护者在演进完成后可以改变而不违背持续意图的实现选择，本身不构成项目规范。
      - name: 使用稳定 identity
        body: |-
          Semantic Model SHALL 只以稳定 identity 引用语义对象，且文件路径、目录结构与语法位置 SHALL NOT 构成 identity 或层级语义。

          - **移动存储单元**

            - 一个语义实体的文件被移动但 identity 与内容不变
            - 模型语义保持不变
      - name: 使用 Element 存储单元
        body: |-
          `elements` 中每个 Markdown 单元 SHALL 表达一个 Element Declaration 及其至多一个 Element Contract。

          - **加载 Element 单元**

            - CLI 读取 `elements` 分区中的 Markdown 单元
            - 它联合 frontmatter Declaration 与正文 Contract 构建一个 Element
      - name: 使用 Metamodel 存储单元
        body: |-
          `metamodel` 中每个 Markdown 单元 SHALL 表达一个 Element Kind 或 Relationship Kind。

          - **加载 Kind 单元**

            - CLI 读取 `metamodel` 分区中的 Markdown 单元
            - 它依据 entity 加载一个 Kind
      - name: 使用 Relationship 列表容器
        body: |-
          `relationships` 文件 SHALL 仅作为任意多条 Relationship 的结构化列表容器。

          - **重组 Relationship 文件**

            - Relationship entries 在容器文件之间重新分组但三元组集合不变
            - 模型语义保持不变
      - name: 自声明实体类型
        body: |-
          除 Relationship 容器文件外，每个 Markdown 单元 SHALL 在 frontmatter 以 `entity` 声明自身类型；分区 SHALL NOT 决定 entity type，错置单元 SHALL 按自声明解析并产生 `UNIT_PARTITION_MISMATCH` warning。

          - **Element 单元位于错误分区**

            - 一个自声明 `element-declaration` 的单元出现在非 `elements` 分区
            - 加载器按 Element 解析、报告 warning，且不因该 warning 判定模型无效
      - name: 约束 Identity 语法
        body: |-
          持久 identity SHALL 匹配 `[A-Za-z0-9._-]+`，SHALL NOT 包含路径分隔符或文件系统保留字符。

          - **Identity 含路径分隔符**

            - 一个模型实体声明不合法 identity
            - CLI 拒绝该模型
      - name: 保持 Kind Identity 全局唯一
        body: |-
          Element Kind 与 Relationship Kind identities 在 Metamodel 内 SHALL 全局唯一。

          - **两类 Kind 使用相同 Identity**

            - Metamodel 声明重复 Kind identity
            - CLI 拒绝该模型
      - name: 不回写生成期结构
        body: |-
          生成期局部名与嵌套结构 SHALL NOT 回写 Semantic Model。

          - **派生局部名**

            - 生成器为当前输出分配局部名
            - 该名称不成为持久 identity
      - name: 只以 Identity 建立引用
        body: |-
          `parent`、Relationship endpoints、Kind 的 `parents`、`children`、`sourceKinds`、`targetKinds` SHALL 只引用对应语义对象的 identity。

          - **被引用单元改名**

            - 一个存储文件改名但其中实体 identity 不变
            - 全部语义引用仍解析到同一实体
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
      - name: 保持文件组织非规范
        body: |-
          目录内文件名与位置 SHALL 只作为组织约定；默认可使用 `elements/<identity>.md`、`metamodel/<kind identity>.md` 并按 Relationship Kind 分组容器，但偏离默认 SHALL NOT 改变模型语义。

          已初始化工作区按三个逻辑分区的语义内容读取。不存在的分区目录 SHALL 按该分区没有语义对象处理；整个 Semantic Model 目录不存在、分区全空或只剩 `.gitkeep` 时，都是可继续建模的有效空模型。占位文件不参与语义，Build 与 Change 不为保留空目录生成 `.gitkeep`，已有占位无需清理。受管路径不安全、内容不可读取或解析失败须报告实际错误，不得当作零对象。

          - **使用非默认文件名**

            - 有效单元使用不同文件名
            - 加载与模型比较依据 entity 和 identity 正常处理该单元

          - **Git 检出不要求空分区目录**

            - 已有合法根 Element 和 Kind，Git 检出后没有 `relationships/`：模型有效，读作零条关系，不必补目录。
            - 若实际存在一条指向不存在 Element 的关系，校验须报告端点错误；不能用空分区规则跳过该关系。
      - name: 保持 Section Name 唯一
        body: |-
          同一 Element Contract 内的 Section names SHALL 唯一。

          - **Contract 包含重名 Sections**

            - Validator 发现同一 Element Contract 中两个 Sections 使用相同 name
            - Validator 返回 `SECTION_NAME_DUPLICATE` error
      - name: 验证 Element Kind 引用
        body: |-
          每个 Element Declaration 的 `kind` SHALL 引用已声明的 Element Kind。

          - **Element 使用未声明 Kind**

            - Validator 无法在 Metamodel 中解析 Element 的 kind
            - Validator 返回 `ELEMENT_KIND_UNKNOWN` error
      - name: 验证 Relationship Kind 引用
        body: |-
          每个 Relationship 的 `kind` SHALL 引用已声明的 Relationship Kind。

          - **Relationship 使用未声明 Kind**

            - Validator 无法在 Metamodel 中解析 Relationship 的 kind
            - Validator 返回 `RELATIONSHIP_KIND_UNKNOWN` error
      - name: 验证 Kind Constraint 引用
        body: |-
          Element Kind 的 `parents`、`children` 与 Relationship Kind 的 `sourceKinds`、`targetKinds` SHALL 只引用已声明的 Element Kinds；该引用闭包 SHALL NOT 要求 `parents` 与 `children` 机械对称。

          - **Constraint 引用未声明 Kind**

            - Validator 在任一 Kind constraint 字段发现无法解析的 identity
            - Validator 返回 `KIND_REFERENCE_UNKNOWN` error
      - name: 保持 Identity 命名空间独立
        body: |-
          Semantic Model SHALL 将 identity 唯一性约束在各自的实体类型命名空间内：Element identity、Metamodel Kind identity（Element Kind 与 Relationship Kind 共用）SHALL 各自独立；不同命名空间使用相同 identity SHALL 合法，MUST NOT 被报告为冲突，且引用 SHALL 按字段的实体类型解析。

          - **Element 与 Element Kind 跨类型同名**

            - 模型同时包含 element-declaration `implementation` 与 element-kind `implementation`
            - CLI 加载该模型
            - 两个实体 SHALL 各自独立存在且 MUST NOT 产生冲突诊断
            - Element 的 `kind` 引用 SHALL 解析到 element-kind，引用 MUST NOT 因同名而解析到另一类型的实体
      - name: 正文中的 Element 引用
        body: |-
          复用另一 Element 的语义时，作者 SHALL 在 Definition 或 Section 正文（包括示例）中以 `[label](element:<identity>)` 表达引用，由上下文说明具体适用内容。仅提及概念可按阅读需要链接。引用只指向 Element，不指向 Section，不自动继承整个 Contract 或建立类型化关系。

          按 Markdown 链接目的地直接解析稳定 identity。标题不承载引用；文档路径、外部链接及代码或注释中的示范文本不参与。目标不必有 Contract，移动文件、拆分其 Section 或在 Change 中使用同一引用均不改变所指。
      - name: 用户元数据
        body: Element Declaration 与 Element Kind 的顶层 frontmatter 中，框架不认识的字段 SHALL 作为用户元数据保留在存储中，不构成模型语义。current Semantic Model、Candidate、Delta 的新增和修改均忽略其语义，不因有这些字段拒绝输入。框架已识别的字段仍按其定义、类型和适用限制处理。
      - name: 完整三分区持久化
        body: |-
          Semantic Model SHALL 完整持久化于 `.xirang/model/` 的 `metamodel`、`elements` 与 `relationships` 三个逻辑分区。只按存在的模型单元持久化语义，不要求为零对象的分区保留物理目录。`.xirang/model/` 中三个分区以外的目录与文件（包括早期版本的 `views/`）不属于 Semantic Model，CLI 不读取、不报错，也不删除。

          - **加载 current Semantic Model**

            - CLI 读取 `.xirang/model/`
            - CLI 联合三个分区构建完整模型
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
            - 同时呈现 Semantic Model 的组成（Metamodel、Hierarchical Elements、Relationships）与 Change 的组成（Semantic Delta、Change Plan）

          - **维度独立演进**

            - Change Plan 明确改进，Semantic Delta 表达相应的模型变化，可为空
            - Semantic Model 与 Change 各自作为独立语义对象演进
            - 语义对象的组织不引入新的规范性语义
  element:skill-generation:
    declaration:
      identity: skill-generation
      kind: capability
      parent: agent-workbench-projection
      title: 公共与阶段 Skill 交付
      definition: 公共与阶段 Skill 交付是息壤工作指导面向 Agent 的投影契约。它独立承载 common 与六个阶段的入口、内容分工、配置和语义读取、按需指导、阶段行为及合法 frontmatter；共享生成与同步由 [Agent 工作台投影与同步](element:agent-workbench-projection) 负责，Subagent 和专项 reference 的完整内容由各自交付能力承担。
    sections:
      - name: Scope and Non-goals
        body: 公共与阶段 Skill 交付 SHALL 提供 common 及六个用户阶段的合法 skill 制品、入口和工作指导，组织公共依赖、阶段行为及按需协议。Subagent 完整定义和专项 reference 内容由对应交付能力承担；共享同步与工具适配由 [Agent 工作台投影与同步](element:agent-workbench-projection) 负责。
      - name: Business Logic
        body: |-
          Propose、Snack 及共享差量写作入口以 `semantic-delta` 标识完整 Semantic Delta，读取项目根 `.xirang/references/artifacts/semantic-delta.md`；该文件固定交付 `semantic-delta.before` 读取指令。制品依赖及完成状态使用同一标识。

          Skill 交付联合组织公共入口、阶段动作和按需指导，使独立入口获得所需依据并保留适用工作边界。

          #### 入口、公共内容与复用

          common 由两部分组成：公共基础承载 Philosophy、Semantic foundation、Validation、Change goals、Process guidance、Load and reuse（含缺少必需 Skill 或参考指导即为具体阻碍）、Large output、配置使用核心（context 读取与 hook 作用范围）；Agent 部分承载阶段路由、用户权限与回合推进、阶段切换时的规则选择与根据所委派角色的 `description` 提供委派信息和适用的项目约束、写制品前读取 `.xirang/references/configuration/use.md` 的触发，以及配置修改与分解方法编写入口。Agent 的 common 交付两部分；Reviewer、Optimizer 制品在生成时内联公共基础，不含 Agent 部分，也不加载 common。common 只保留进入即需要的内容：按步骤或条件才需要的内容由参考指导承载并在阶段或步骤的触发处读取；已由阶段、共享片段或参考指导触发的入口不在 common 重复登记。

          common 以英文陈述四项 Philosophy：结构化表达人类意图，使用户用更少注意力理解和决策，Agent 能据此编译产品；[Change](element:change) 的 Plan 约束本次约定、Delta 和当前模型确定目标，两者共同忠实表达确认意图，实质冲突阻塞实施；完整模型在各抽象层级表达关联与适用条件下的保证；Agent 协助用户澄清意图，在 Semantic Model 和每个 Change 中忠实表达意图，在授权范围内落实，并区分项目现状与用户期望。此处不使用第二人称，不承载存储或阶段步骤，不受 proseLanguage 覆盖。

          Semantic foundation 明确现有实现是项目如何运作的证据，不能授权 Agent 覆盖已确认意图或 Semantic Model。评估既有实现和历史决定时，以当前意图和目标状态判断适用性。仍然适用的确认决定和约束继续有效。

          公共基础提供 Validation 的判断依据。对模型或 Change，按各自范围核实表达的准确性与完整性，识别遗漏、矛盾和非预期约束；对拟议方案或实际成果，依据适合该对象和判断的证据，评价能否或是否已经在预期使用场景下满足用户的实际需要。

          用户只加载 common 并表达阶段意图时，Agent 读取相应阶段 Skill；直接加载阶段时补齐缺失 common，保留已选阶段。用户调用阶段 Skill 即进入该阶段；Agent 自行加载阶段 Skill（按描述匹配自动加载或只为查看规则）不改变当前阶段。阶段正文保留职责、动作、输入权威、停止/确认条件及输出交接，完整规则仅在负责的公共入口或参考指导中维护，入口保留触发和必要提醒。common 的阶段路由只给出阶段到 Skill 的对应表、各阶段用途与定位规则，不以示例句列举意图说法；意图不能确定有后果的阶段选择时先澄清。

          Skill 与参考指导中读取或加载参考指导的指令，含义为具备其完整当前内容，而不是重读；各入口不重复复用限定。同一执行者在同一项目中可跨阶段复用仍有效且可用的指导；更换执行者、必要正文丢失或指导变化时，重新取得所需内容。Reviewer、Optimizer 的公共依据来自其制品内联的公共基础，按同一复用规则判断所需参考指导是否可用，保留委派指定的角色及权限，不选择用户阶段。Agent 已读不等于 Subagent 已读。缺少必需的 Skill 或参考指导时报告为具体阻碍，不在缺少其指导时继续。

          #### 目标、流程与大输出

          公共基础用 Change goals 区分 Proposal 的改进成果和 Tasks 中按需安排的实施工作。其后的 Process guidance 允许说明具体理由后调整推荐流程，但必须遵循确认意图、用户授权、角色写入权限、适用门禁与协议格式。

          common Agent 部分的 Decisions 小节定义 Decision tiers，所有阶段在让用户参与前先对每个待决事项分级；各阶段引用该分级，不另行维护判定标准或问法：

          1. 用户裁决：会改变用户已确认的意图（无论在 Semantic Model、Record 还是本次对话中），或第 2、3 类都无法确定。Agent 以用户熟悉的说法依次说明它涉及什么、为何出现、所涉现有约束为何被引入、当前状态（有助时举例）、各选项及后果与推荐，其中包含经工具、Subagent 或 Review 获知而用户尚未看到的信息、省略已说过的内容，一次只问一个聚焦问题；同一决定影响多项发现时一并说明；用户回答前不把该选择当作已定。
          2. 可推导默认值：能从用户已表达的内容（含最初请求）、已确认约束或常见做法明确得出。Agent 自行决定，并在推导出后的下一次回复中连同推导依据呈现；可多条一并呈现，存在下一个用户裁决问题时与其一起呈现，不为此单独停下等待，也不留到 Design Summary 统一说明。用户回复时未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。用户已表达的偏好与要求不再重复询问；已确认意图能确定答案时，不请用户修正 Agent 自身的错误。呈现不替代第 1 类所需的确认。
          3. 事实：项目证据或实验能得出，包括现有内容是什么，以及在决定依赖它时，它为何被引入、该理由是否仍成立。引入理由说明当时有什么需要，以及引入这项内容如何满足该需要。建议去留时须能指出支持当时需要及满足方式的证据；证据不足时说明缺哪项事实，不据此推荐。先查证或实验，仍无法确定时才询问用户，并指出缺少的事实。

          common 规定：预计命令输出很大时（如完整测试套件、日志、页面转储 或整个文件），先写入文件，再只读取所需部分（如失败项、汇总统计或相关片段）。该规则在公共基础中，适用于所有阶段及内联公共基础的 Reviewer、Optimizer；Experimenter 不加载 common，由其角色内容直接规定同一规则。


          #### 配置与模型读取

          common 公共基础包含配置使用核心和 `xirang config project --select context` 入口：加载后读取项目背景并原样遵循其含义、Markdown 与多行内容，同项目当前内容未变可复用，自行修改、换项目或上下文丢失后重读；不重新解析原始 YAML；hook 内容只在其点生效，每个点的位置给出自身读取指令，CLI 结果携带 hooks 内容时按该点的指导遵循，作为内置指导的附加要求。写制品才需要的 `proseLanguage` 适用范围、规范标记保留及配置与指导不写入制品的规则由 `.xirang/references/configuration/use.md` 承载；Agent 在编写或修订 Change 制品、Record、Candidate 单元或其他受工作流管理的文档前读取它，Propose、Snack、Build 在写作入口保留读取提醒。Apply、获委派实施改进的 Optimizer 与 Archive 在撰写提交说明前以 `xirang config project --read git.commitGuide` 取得指导；隔离与合并配置由 Git 扩展内容自行读取。生成指导中的 `xirang config project --select` 查询一律不带 `--json`；`xirang config project --read decomposition`、`xirang config project --read correctionReview`、`xirang config project --read optimizationReview` 与 `xirang config project --read git.commitGuide` 分别读取指向文件。

          用户请求修改配置时按需加载项目根 `.xirang/references/configuration/edit.md`，取得授权范围、长期/本次、字段选择、内容保留、重读校验与简短报告规则；此入口不授予只读角色写权限。

          模型导航用 `xirang arch search` 限定候选，用 `xirang arch outline` 了解层级，用 `xirang arch impact` 核实局部影响，再按标识用 `xirang arch query` 和 `xirang arch query --contract` 取得所需内容。读取仅涵盖当前决策需要的对象，完整 Declaration 和 Contract 不摘要、不截断，不从名称或代码猜测。不批量查询全部影响对象。完整快照仅用于必要的全局诊断，初次了解项目时默认不用。整体理解丢失时先恢复层级，具体语义缺失时按标识查询。各阶段与内联公共基础的角色在导航或解读 Semantic Model 前读取 `model/context.md`，由各自入口给出触发；Build 在概括已有模型与选择基线前同样读取。目标语义读取用 `model/expected.md` 的独立协议。Propose 在已有信息不足时按需取得，包括普通修订；Apply 实施准备、Reviewer 独立审查和 Optimizer 获取目标语义时固定触发。按需选读目标，不自行合并原文与差量。

          公共基础提供 `.xirang/references/cli/use.md` 的按需入口。面向 Agent 直接阅读的日常 CLI 示例省略 `--json`，保留 `--history` 等决定范围的参数；需要程序处理时可选支持的 JSON 模式，不假定两种呈现逐字段相同。扩大读取前说明具体问题。并发只用于独立小查询，不输出过量原始嵌套 JSON。

          #### 分解与阶段工作

          Build/Explore/Propose/Snack 仅在形成或重组层级 时，按 `xirang config project --read decomposition` 的输出取得有效方法；仅修改 Contract 时不加载它。框架父子精化、同层单一维度、按需精化和用户授权纪律由 semantic-authoring 承载，项目方法决定具体分解维度；不要求每层机械等待确认。

          创建或修改项目方法时，common 路由到 decomposition-authoring 指导；方法是项目维护的独立 Markdown，通过 decomposition 选择。日常使用方法不预加载编写指南，不修改受管默认文件替代自定义方法。

          Build 确定探索范围与权威依据，编写 `build.md` 和三分区 Candidate，使用 `xirang candidate check` 并经用户确认提升；不要求工具预装息壤提供的 Subagent 制品。Propose 对照当前意图审视已有承诺和实现，查清可能妨碍目标的约束及后果。Apply 按约定方案、目标模型及实际工作落实改进；有实施目标时依据其交付引用和 Verify 对齐，跳过项保留历史处置，修正按实际跟踪需要写入，具体测试工作由 Apply 决定。按需读取语义写作指导并复用有效内容。实施与证据评价的共享读取条件交付给 Apply、Reviewer 和 Optimizer；Explore、Propose、Build 和 Snack 不以形成、建模或核实意图为由加载实施方法。

          实验路由由 `.xirang/references/experiments/routing.md` 承载：Agent 亲自执行需要用户实时参与的实验，输出无论大小都写入文件，只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 在运行或委派实验前读取它，Apply 在可行性问题需要实验解决时读取它；common 不包含实验路由。

          Snack 明确从既有实现创建或更新 Change。证据涵盖对话、工作树、暂存、HEAD 与指定提交或范围。对照完整意图与模型按需调和 Plan 与 Delta，保留准确内容和既有任务处置。说明未完成工作；完成且无目标时明确无目标。形成后校验并审阅，交接继续开发、先审查或直接归档的选择，先审查时一并交接覆盖已有实现的基线起点。

          #### 用户权限与回合推进

          common Agent 部分以 `User authority and turn flow` 一节统一承载用户授权与行动规则，分为 Decisions、Authorization 与 Continuing and stopping 三个小节，各回答一个问题，不编号为顺序流程。阶段 Skill 与参考指导删除被其覆盖的授权句，只保留本阶段特有的门禁与动作处的必要提醒（如 Build 的替换询问与摘要确认）；Reviewer 也读取的参考指导中的授权句（代码退役的数据处置）保留在原处。

          Authorization 以原则判断，不逐条登记动作：超出用户授权范围的动作及独立授权动作——任何模式的归档、提升 Candidate——以及在当前工作内无法撤回或影响超出当前工作的动作——替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止 Subagent——须先取得用户的明确同意。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 Skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有确认保留（Build 提升前的摘要确认、交付缺口须获知情批准、放弃须用户明确选择）。Agent 自行加载阶段 Skill 不改变当前阶段。只为动作做准备、使其可行或提出它的情形不构成授权：确认设计、完成上一步、呈现选项。

          用户可随时以自然语言切换阶段，不要求当前阶段完成或产出被接受。遵循当前阶段的规则与职责。common 的 Stage entry 指导 Agent 依据整体目标调查履职所需情况，按当前阶段职责和权限行动，将有价值的职责外发现交相应阶段或按 Decisions 提请用户处理，继续不受影响的工作。common 的 Continuing and stopping 统一指导 Agent 在恢复工作或情况变化时，根据整体目标和当前证据决定复用、修订或重做哪些工作；请另一位 Subagent 接续委派时，说明进展和下一步。各阶段保留适用的触发、准备、确认、校验与授权门禁。Authorization 只规定授权范围与边界，设计修改的决定权由 Decisions 与相应阶段的确认规则规定。对于同一个 Change，按 Explore → Propose → Apply → Archive 的顺序授权至用户指定阶段。范围内按需自由往返，超出范围先取得明确授权。多阶段计划按用户指定顺序执行，满足中间审阅与开始实施的阶段授权。限制和撤回优先，不延伸到其他 Change、Build 或 Snack。阶段转变和 Apply 内转入实验随下一项工作告知，不为告知单独停顿。

          common 不设 Subagent 默认等待预算；没有明确提醒约定时，经过时间或一次等待读取超时不触发用户询问；明确约定时按约提醒。Continuing and stopping 适用于所有阶段：已授权工作做到其范围终点，包括完成该范围内用户要求的调整之后；进度只报告有助于用户理解工作或作出决定的新信息，随下一项动作说明，不单独发出只报进度的回复，没有工具调用的回复即结束回合；仅在需要用户裁决、门禁阻塞、等待会唤醒本会话的 Subagent，或已授权范围的输出完成时结束回合。

          #### 生成与验证

          Skill 的 name、description、license、compatibility、metadata 写为合法 YAML 字符串，解析后保持模板值。源模板、工具投影与行为验证一致；不以自然语言全文、标题顺序或字节快照代替关键协议、门禁和禁止操作的验证。

          上下文优化先取消无必要调用和读取，再删无用回执与重复内容，再缩小范围，最后选择紧凑表示。相同任务目的和场景比较 stdout/stderr、文件读取及累计开销，未运行 tokenizer 不报告 token 节省；不把同量内容从 CLI 搬到文件当收益。行为比较控制模型和设置，覆盖重复及不同场景，检查产物、加载、暂停、返工、耗时与可得 token；必要语义或确认缺失属于回归。

          #### hook 读取指令

          生成的 Agent 工作台在 hook 表登记的每个显式读取位置写入一行 `Follow the output of \`xirang hooks --read <point>\`.`；空点也保留指令，读取结果为空。阶段 `.before` 与角色 `.before` 位于各 Skill 与角色说明的入口位置；自查、Opt、主动读取的阶段 `.after` 与制品 `.before` 位于 hook 表登记的位置。仅因补齐 common 不重新选阶段，也不预读其他点的内容；同一点在同项目且内容仍可用未变时复用，读取失败报告，不伪称已加载。

          公共配置指导表述为：“Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes `guidance`, follow each entry as its point's guidance. Hook guidance adds to built-in guidance rather than replacing it.”
      - name: Edge Cases and Exception Handling
        body: |-
          指导 SHALL 对实际缺口采用下列边界：缺少 context 不制造要求，查询失败报告且不伪称成功，不引入监听；无法读取配置选中的分解方法时停止结构工作，不替换方法。阶段按 CLI 在当前入口报告的状态与可用来源行动。常驻指导不分阶段铺陈首建流程，不要求为判别首建额外运行检查或加载专项说明；已有对象按需读其 current Semantic Model 原文，新增对象的目标取自已确认设计和 Change，不向 current Semantic Model 索取不存在的原文。已有模型损坏时，只读探索可声明限制并使用部分证据，编译或写入语义的工作不得视为空基准。

          来源或目标变化、相关 drift、状态未知及上下文丢失 SHALL 触发所需当前依据重读；普通阶段复用不取消 Record、模型、配置、Git 或 Quality 检查。读取输出被截断时缩小或分批取得缺失内容，不能当作完整证据。缺少实质用户决策时停在适用确认点，已进入阶段不代表获得决定授权。生成 frontmatter 含特殊字符时必须仍可解析，不能以表面无引号文本假定正确。
      - name: Key Examples
        body: |-
          #### 委派任务的提醒由用户约定

          用户明确要求「十分钟后告诉我」时，Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。

          #### 双向入口不循环

          只加载 common 后说“进入 Explore”：加载 Explore。直接加载 Explore 且 common 缺失：补读 common 后继续 Explore，不重新路由或要求用户手动补调。

          #### 阶段复用与新 Agent

          同项目从 Explore 到 Propose，公共指导仍有效则只补新增需求；新委派的 Reviewer 从其制品内联的公共基础取得公共依据，不加载 common，保持只读角色。

          #### 配置按需消费

          进入 Explore 后读取 context，不无条件加载 Git 扩展内容、提交说明指导或 `configuration/use.md`；首次编写受工作流管理的文档前读取 `configuration/use.md`；用户请求修改配置才加载 edit reference。

          #### 分解方法与缺口

          Contract-only 修改不读分解方法；结构工作取得配置路径后文件不可读，则停止该工作；用户创建方法时加载编写指南并保存独立项目文件。

          #### 渐进模型读取

          impact 返回多个标识时，只 query 当前判断需要的完整语义；整体上下文丢失时恢复 outline，输出截断时取得缺失内容，不用旧摘要补猜。

          #### Snack 证据和条件调和

          仅有 staged 变更时也能定位影响；制品与实现、模型一致时不重写，缺失语义时形成 Delta；保留任务处置，工作已完成且没有目标时声明 `## Goals: none`。

          #### 合法 Frontmatter

          description 含 sync:、双引号或换行，在 setup/update 交付的 YAML 中可解析，字段值与原模板语义一致。

          #### 直接入口与跨阶段隔离

          `propose.before` 与 `apply.before` 有内容时，直接进入 Propose 读取 `propose.before`；从 Explore 切换 Apply 时读取 `apply.before`，不沿用 Explore 执行规则。common 的 context 可以复用，已确认的设计决定继续交接。Reviewer/Optimizer 保持委派指定的角色，不读取 `apply.before`。

          #### 随时切换阶段

          Propose 展示草稿后用户要求“开始实现”，进入 Apply 并执行入口核对。Apply 中用户明确批准取消优先于重试的修改后，转 Propose 更新记录和相关目标，随后恢复 Apply。用户对已呈现的读法作出裁决即已批准该修改。仅在 Explore 中确认“取消优先”不授权实施。

          #### 实施请求覆盖必要前序阶段

          Explore 中用户明确说“实施”，Agent 可先经 Propose 形成就绪的 Change，再进入 Apply，不再要求同意阶段计划。仍须披露默认超时的依据、位置和非阻塞警告，涉及扩大范围的决定仍要询问用户。

          #### 阶段转变告知随工作发出

          用户已点名“propose 然后 apply”，Propose 完成：Agent 告知进入 Apply，并在同一回复中发出 Apply 入口核对的工具调用；只有文字告知、没有后续工作而结束回合，不通过。

          Apply 中无头登录失败：Agent 告知转入方案实验并在同一回复中开始实验，不停下征求同意。实验表明需要重新设计、Agent 判断应回到 Explore 时，随探索工作告知转入 Explore，不另行征求切换许可。

          #### 决策分级

          一批待决事项中，“是否扩大到另一个子系统”属第 1 类，一次只问这一个问题并附推荐；“同时只开一个验证窗口”可从已确认约束推出，属第 2 类，Agent 自定并在该问题所在回复中附依据一并呈现，不单独停下；“某接口是否返回所需字段”可由查询或实验得出，属第 3 类，先查证而不询问。用户回答第 1 类问题而未对推导提出异议：该推导记录为 Agent 推导，不标为用户确认；用户之后推翻时按新意见修正。

          #### 成果不等于任务进度

          Agent 工作台区分改进与实施目标。两个改进对应三个实施目标，即使目标全部勾选，若一项改进未达成仍不能判断完成。

          #### 大输出写入文件

          运行完整测试套件时，Agent 将输出写入文件，只读取失败项与汇总统计；Reviewer 运行测试、Experimenter 保存页面 dump 时同样先写入文件，只读取相关片段，不把完整输出读入上下文。

          #### 读取指令不等于重读

          同一 Agent 在 Explore 已读取 `records/use.md`，切换到 Build 时遇到“MUST read”该文件的指令：内容仍完整可用则直接复用；上下文丢失或文件已更新则重新读取。

          #### Propose 渐进读取

          进入 Propose 时只读取 skill 与所需公共指导；准备阶段发现影响目标的决策缺口而停止时，未读取 `propose/drafting.md` 或 `propose/closing.md`。准备通过后读取起草 reference 写制品，制品全部完成后才读取收尾 reference 执行完整一致性检查与校验。

          #### Build 续做只读当前阶段

          新会话续做一个已写完 Candidate、尚未校验的 Build：Agent 先判断处于校验与审阅阶段，只读取 `build/review.md`，不读取 `build/authoring.md` 或 `build/promotion.md`；审阅发现问题回到编写时才读取 `build/authoring.md`。

          #### Apply 从完成判断续做

          恢复时已取得整体 Review，所有发现和优化均已处置。按实际检出、基线、目标、两组进度、Git、Quality、Exchange 及已有证据核实后，直接从 `apply/output.md` 判断是否完成。无需重读实施、委派或优化指导。必要证据失效时补证，不能提前执行完成指导。

          #### Apply 实施前读取实施指导

          进入实施步骤时，即使不需要修改代码也取得 `apply/implementation.md`，可判断是否值得提前审查，不预读委派、评价处置和复审策略。自查发现修正后同一保证再次失守时，在再次编辑前取得 `quality/review-findings.md` 的复发指导；委派时才读 `quality/review.md`。

          #### 首建指引不进入日常流程

          在一个刚完成 setup 的项目，Agent 从正常模型查询取得继续探索的依据，在用户确认后记录设计；Propose 相对空基准形成完整 Change。新会话中用户加载 Apply 恢复时，经 `xirang expected` 取得经校验的目标后继续实现，不要求先 Build 或额外查阅首建文档。在另一个已有有效非空模型的项目执行相同阶段，Agent 不为识别首建多跑检查，日常输出和所需的 Agent 工作台指导不增加首建教程。

          #### Reviewer 与 Optimizer 只从 common 取得公共基础

          setup 后的 Reviewer 与 Optimizer 制品包含 Philosophy、Change goals、Process guidance、Large output 与 context 读取，不含阶段路由与 `User authority and turn flow`，也不含加载 xirang-common 的指令；Agent 的 common 同时包含两部分。

          #### 迁出内容按需读取

          Agent 在 Explore 中只做讨论时不读取 `experiments/routing.md`、`configuration/use.md` 或 `implementation/coding.md`；需要委派可行性实验时先读取 `experiments/routing.md`；Apply 中可行性问题需要实验时同样读取该文件。同一会话中 Explore 与 Propose 先后需要仍然有效且已完整读取的共享语义写作指导时，直接复用。

          #### 授权按原则判断

          - 在 Explore 或 Propose 中，用户只说“设计没问题”，未请求进入 Apply，也没有已同意的 Apply 阶段计划：确认设计，不开始实现；Agent 自行加载 Apply skill 不改变阶段。
          - 整个 Change 已就绪，用户调用 Apply skill，或说“进入 Apply，设计没问题”：完成入口检查后直接实现并推进到实施完成总结，不再索要开工确认。
          - 用户调用 Apply skill，同时说“先看看状态”：本次只做只读检查，不改项目。
          - Apply 内发生设计变更，先取得用户确认；完成获准的调整后继续到实施完成总结。实施完成但用户未请求归档：提示 `xirang-archive-change` 与 Change 名，不开始归档。Snack 中 Agent 提出跳过独立审查直接交付的选项，用户选择前不执行归档。

          #### 配置查询不带 --json

          common 读取 context 使用不带 `--json` 的 `config project --select`；`--read decomposition`、`--read correctionReview`、`--read optimizationReview` 与 `--read git.commitGuide` 入口读取指向文件。

          #### 固定生成读取指令

          仅启用 Git 扩展且项目只配置 `apply.after` 时，update 后 Apply 入口有 `apply.before`，输出指导在判断完成后、总结前有一条 `apply.after` 读取指令。Explore 入口、`explore/summary.md`、Reviewer 说明与 `artifacts/design.md` 中各有本处指令，合法空点返回空。

          #### 判断旧约束去留前查清引入理由

          Reviewer 指出示例“超过设定的等待预算就询问用户”与 Agent 工作台不一致，是否保留它取决于它为何存在。Agent 先查到该规则由旧 Verify 提交 186485199 改写而来，来源是外部工具 `TaskOutput` 单次最多阻塞 10 分钟的读取上限，超时后任务仍可能正常运行，来源规则只要求终止任务须询问用户；然后才提出选择。第一次提问即区分并说明后果：单次等待读取超时不代表任务失败；终止委派任务须用户同意。未约定提醒时，首次提问可以省略另约提醒的选项。已有明确约定时按约提醒。用户无须追问“为什么要设置这个等待时间”。来历不影响去留判断的约束不追溯历史。

          #### 建议精简委派前核对原字段的引入场景

          审视历史协议时发现 Agent 两次漏传 Optimizer 的 `changeDir`。提出精简建议前，先查清工作树隔离为何需要这个字段，再核实仅有原始 `projectRoot`、Change 名和编号时，是否能从委派上下文定位实际实施目录。判断是否保留“测试须足够快”的门禁时同样先查清来历。

          #### 履职所需的调查与行动

          Apply 在处理导出缺陷时发现目标中两条承诺冲突。查实影响后，需裁决的取舍交用户，设计修订交 Propose。独立的导入修正仍可继续。Propose 返回时复核整个 Change，就绪后再恢复相关实施。

          #### 无实施目标的审查

          Snack 形成的 Change 明确无实施目标，用户选择先审查。通过计划与目标模型核实累计范围和实际改进后进入委派，无需起草虚构目标。直接从委派步骤恢复时也能取得共享的 Verification 与 Validation 指导。

          #### 恢复后仅评价证据

          仅调整指令的 Change 已完成编辑，重开会话后直接处理 Review 意见、核实 Opt 交付或判断能否完成。Agent 在作出依赖实现证据的判断前取得共享实施指导；无须先编辑代码。独立启动的 Reviewer、Optimizer 分别能从自己的入口取得同一依据。
      - name: 阶段指导渐进开放
        body: |-
          阶段指导按“何时需要”渐进开放，而不只看“终将读取”：只有进入该阶段即需要、且仅该阶段使用的内容并入阶段 Skill 正文，避免先读 Skill 再为必读正文另读一次；同一阶段中到后续步骤或满足特定条件时才需要的内容拆为参考指导，即使该步骤每次必经也如此，进入阶段时不读入当前步骤用不到的规则，Skill 在该步骤或条件的触发处说明读取哪份参考指导，处于前一步骤时不读取后续步骤的参考指导；多个阶段共用的内容保留为参考指导，不并入任何一个 Skill。规则长短或是否详细本身不决定拆分，同一完整规则不在 Skill 与参考指导两处维护。执行者所需的规则放在执行者实际读取的位置，不要求其翻阅其他阶段的写作指导推断自身职责；执行侧已有的规则不再复制。

          | 阶段 | Skill 正文 | 按步骤或条件读取的参考指导 |
          |---|---|---|
          | Explore | 入口与边界、设计循环（Design loop）、已有 Change 的捕获 | 准备输出 Design Summary 时读 `explore/summary.md`（总结关口与交接）；运行或委派实验前读 `experiments/routing.md` |
          | Propose | 读写权限、决策分流、准备和 Change 标识 | 信息不足时按 `model/expected.md` 读取目标。已有 Change 读取 `propose/revision.md`。新建或复杂修订在准备通过后读 `propose/drafting.md`，完整草稿完成后读 `propose/closing.md`。需要返回探索时读 `explore/return.md` |
          | Build | 准备：开头说明、设计输入、Guardrails，以及第 1–6 步（查找记录、检查已有 Candidate、选择探索范围、选择 Subagent 模型、初始化、写 build.md） | 编写读 `build/authoring.md`（第 7–10 步，含模型记法）；校验与审阅读 `build/review.md`（第 11–13 步，含复制记录到 Candidate）；用户确认后读 `build/promotion.md`（第 14–15 步） |
          | Snack | 确定 Change、核对实现与确认目标、结合模型判断影响 | 确定影响范围后读 `snack/reconcile.md`，调和制品、自检与交接 |
          | Apply | 准备与恢复、基线、实施和整体 Review 的进入条件及流程交接 | 需返回探索时读 `explore/return.md`。进入实施步骤时读 `apply/implementation.md`，由此取得提前局部审查的条件；使用任务文件时读 `artifacts/tasks.md`。实施或评价实施成果及其证据前按需读 `implementation/coding.md`，包括从审查、优化或完成步骤直接恢复时，实验前读 `experiments/routing.md`。实际委派读 `quality/review.md`，处理评价或自查发现同一保证再次失守时读 `quality/review-findings.md`。优化读 `quality/optimization.md`。处理评价和优化的步骤分别在判断修正或优化后复审时读取 `correctionReview` 或 `optimizationReview`。委派输入与导入操作按需读 `quality/cli.md`。判断完成、总结与交接读 `apply/output.md`。 |
          | Archive | 选择 Change 与模式、核对交付缺口和审查情况、取得知情授权、运行归档、按实际成功结果处理提交及报告 | 用户明确要求放弃时读 `archive/abandon.md` |

          Propose 准备阶段因决策缺口停止时不得读取起草或收尾参考指导。Build 常跨会话续做：续做时 Skill 先判断当前所处阶段，只读取该阶段的参考指导；审阅发现问题回到编写，等待用户确认前不读取提升参考指导。Apply 续做从首个尚未完成的适用步骤开始，可直接进入审查、处置、优化或完成判断，实际委派时由专项指导和角色描述提供角色及输入要求，Reviewer 与 Optimizer 分别独立取得 Change、目标语义、证据和规则，授权后推进至输出步骤由 common 的回合推进规则提供，使任一入口都具备这些规则；实施纪律只在实施循环中需要，不留在 Skill 正文。common 只保留进入即需要的公共内容，其余按步骤或条件迁出为参考指导；Reviewer、Optimizer、Experimenter 各自的 Subagent 制品保持完整，其中 Reviewer、Optimizer 内联公共基础，并按工作条件读取共享参考指导。

          Apply 在核对现有行为与计划和模型承诺后、选择实现方案前，在同一决策点分别判定诊断与代码退役的触发条件。只读取当前证据满足条件的指引；两项都不满足时不读，出现改变当前任务判断的新证据时重新判定。

          已有缺陷报告、观察到需调查的缺陷或出现意外操作失败才读取 `debugging/diagnosis.md`。为尚未实现的目标写出的预期红灯不触发诊断，包括验证 v1 应被拒绝的测试。若退役开始时没有诊断触发条件，则不读取诊断指引；途中出现意外故障时再读取。

          现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么时，在选择实现前读取 `implementation/code-retirement.md`。委派前按共享的 Verification 与 Validation 指导自查实际受审工作。Reviewer 有独立的退役指导入口。

          阶段转换处有明确的读取指引；Skill、Subagent 制品与参考指导中出现的每个 `.xirang/references/` 路径都指向交付集合中存在的文件，且每份交付参考指导至少被一处引用。可达性按每个阶段与 Subagent 入口分别判断：入口所需的参考指导须能从该入口自身的指导及其读取的参考指导到达，不以其他阶段的引用代替。
  element:subagent-generation:
    declaration:
      identity: subagent-generation
      kind: capability
      parent: agent-workbench-projection
      title: Subagent Generation
      definition: Subagent Generation 是为 Reviewer、Optimizer 与 Experimenter 生成工具原生制品的能力。它负责显式登记、按工具渲染、按角色配置权限、安装更新和保留用户模型设置。它不提供用户阶段入口，也不执行角色接受的任务。
    sections:
      - name: Scope and Non-goals
        body: Subagent 制品交付 SHALL 为 Reviewer、Optimizer、Experimenter 生成工具原生角色文件，维护角色内容、权限表达、安装路径及用户模型设置。Subagent 不注册为用户工作流，制品生成不执行其委派任务。
      - name: Business Logic
        body: |-
          共享清单显式登记 `xirang-reviewer`、`xirang-optimizer`、`xirang-experimenter`，不按目录、通配符或正则表达式推断成员。模板包含 `name`、`description`、`prompt`，可带 `tools`、`disallowedTools`、`model`、`mode`、`metadata`、`referenceFiles` 等语义字段，工具适配负责生成专属文件头。Experimenter 内容承担实验设计、执行、证据及范围边界。Reviewer 与 Optimizer 制品在生成时内联 common 公共基础，作为各自上下文的公共依据，不包含加载 xirang-common 的指令，也不包含仅 Agent 使用的阶段路由与用户权限规则；Experimenter 不内联公共基础，其角色内容直接包含所需规则。

          按 [工具安装位置与格式](element:tool-paths) 为 Claude Code、Pi 和 OpenCode 生成 Markdown，为 Codex 生成 TOML，正确转义 TOML 字符串。安装目录和文件名显式登记。Windows、macOS 和 Linux 上均在项目内对应工具的 `agents/` 子目录定位角色文件。

          `xirang setup` 和 `xirang update` 通过共享生成流程交付角色及阶段 Skill。模板的 `model` 仅在明确指定且不为 `inherit` 时输出；更新文件时，若用户的模型设置不为 `inherit`，按对应格式解析并将原值注入新生成内容，以重新解析后值相等为准，保留控制字符与美元符号的个数，其余受管内容按模板刷新。受管清理按显式名单及文件归属和受管文件头证据处理，同名不足以证明所有权。

          Reviewer 生成面不设专属工具白名单、Edit/Write 否决或只读沙箱：Claude/Pi 省略限定 tools，OpenCode 允许 edit，Codex 使用与可写 Agent 相同工作区沙箱；实际操作仍受角色约束，Reviewer 只写本次 Exchange 内的意见和自己的工作资料，不修改项目、Change、Quality 或 Git 历史。Optimizer 在改进委派内可改实现、测试并提交保留改进；只读委派仅写本次 Exchange 中的交付与工作资料。Experimenter 在实验范围内可写。Agent 按当前工具能力选择 Reviewer 的调用方式，可以后台调用；通用指导及 Pi 专属制品均不提示或规定 Pi Reviewer 的后台模式。Pi Optimizer 使用前台调用指导。

          三个角色共用 [Agent 工作台](element:agent-workbench-projection) 中的委派职责片段，明确 Agent 发起委派、当前角色作为 Subagent 接受任务：依据整体目标调查，行动限于委派指定的角色与范围，职责外有价值的发现交回 Agent 并继续不受影响的工作。各自取得本角色 hook，保留本角色交付协议。Reviewer 和 Optimizer 的角色描述列明新委派所需的原始项目根、Change 名及委派编号。Reviewer 描述还指明按需提供补充背景；Optimizer 的新委派只传这三项，接续中断的原委派时另明示恢复。两者各自在执行前通过 CLI 取得对应上下文，将原件写入本次 Exchange，返回位置和简短摘要。生成器分别投影与导入格式相符的 Review 或 OPT 交付 schema；工具专用调用方式不改变字段含义和权限。
      - name: Edge Cases and Exception Handling
        body: |-
          没有登记角色安装位置的工具不生成角色制品，但不阻塞 Project Build 的 Candidate 工作。既有设置或模板中的 `model` 为 `inherit` 时不输出此字段；首次生成未指定模型时省略该字段。用户同名非受管文件保留，不因名称匹配被清理或覆盖。跨平台定位不得依赖固定斜杠；角色工具可用不构成角色写入授权。

          有明确受管依据的旧版、仅剩受管头或正文截断的角色制品可恢复。Codex 末尾生成字段写入中断而前置设置可解析时，保留完整设置中的自选模型并恢复正文；前置用户设置损坏时普通和强制更新均拒绝猜测或覆盖该文件。
      - name: Key Examples
        body: |-
          #### 四种工具格式

          Claude Code、Pi 和 OpenCode 的三个角色使用 Markdown（`.md`），Codex 使用 TOML（`.toml`）。文件均在项目内对应工具的 `agents/` 目录，Windows 和 POSIX 平台定位同一逻辑目标。

          #### 保留用户模型

          现有 `xirang-reviewer` 的 Markdown 制品含用户指定的 `model`，`xirang update` 保留它；Codex 的 `xirang-reviewer.toml` 中 `model = "gpt-5"` 更新后仍为 `gpt-5`，其余受管内容刷新。

          #### inherit 与首次生成

          `model` 的值为 `inherit` 时不保留显式覆盖；首次生成时，若模板未指定模型，输出不含 `model`。

          #### 权限与受管边界

          Reviewer 可用环境工具但指导保持只读；用户创建同名且无受管标记的文件，`xirang setup` 和 `xirang update` 保留原样。

          #### 工具不支持 Subagent 制品

          当前工具没有登记角色安装位置，不生成角色文件；Build 仍可通过 Candidate 编写、校验、确认与提升完成。

          #### 角色制品自带公共基础

          四种工具格式生成的 xirang-reviewer 与 xirang-optimizer（含 Codex TOML）都包含公共基础正文且字符串转义正确，不出现加载 xirang-common 或 `../skills/xirang-common/SKILL.md` 的指令；xirang-experimenter 不包含公共基础。

          #### 四工具独立委派与接续

          在四种工具的新委派入口，Reviewer 与 Optimizer 分别只需原始项目根、demo 和委派编号。Reviewer 可另获与本次审查相关的背景，仍从 Review Context 取得审查对象并独立核实。Optimizer 从 Opt Context 取得授权。Agent 请另一位 Optimizer 接续未交付的 OPT 7，说明进展与下一步，接手者沿用 7 核实现场；相同现场不改变普通首次启动的条件。各角色交付形状与相应导入入口一致。

          #### 职责外发现仍有交接

          三个角色均可为履职追查共享依赖。Reviewer 可提示不影响正确性的结构问题，Optimizer 可报告原实现的缺陷，Experimenter 可说明更优方案的实验证据；三者均交给 Agent 决定后续，不据此改变获授权的任务。

          #### 工具允许写入不等于角色获准

          Subagent 能调用编辑和 Git 工具。Reviewer 可交付本次意见，不能修改任务；只读 Optimizer 交付检查结果而不改实现，接受改进委派时自行验证并按项目指导分项提交。

          #### 模型值的八种编码

          Codex TOML 的 `model = 'gpt-5'`、`model = "gpt-\u0035"`、`"model" = "gpt-\U00000035"` 以及下列首行以换行结束的多行基本字符串，刷新后均解码为 `gpt-5`：

          ```toml
          model = """
          gpt-5"""
          ```

          Codex 的 `model = "vendor/model$$$$preview"` 与 Pi 的 `model: "vendor/model$$$$preview"` 均保留四个美元符；Codex 的 `model = "vendor/model\b\u007f"`、Pi 的 `model: "vendor/model\b\u0000"` 分别保留退格与 DEL、退格与 NUL，不变成字面转义串。

          #### 生成中断与设置损坏

          Codex 受管文件前部模型设置完整，末尾生成字段在部分字段名、起始引号、部分 CRLF 正文或部分结束符处截断，更新恢复正文且保留已有模型，原本没有自选模型时不凭截断内容补出设置。若用户模型的引号本身未闭合，两种更新均失败，文件原样保留。
  element:validation-commands:
    declaration:
      identity: validation-commands
      kind: capability
      parent: deterministic-operations
      title: Check Command
      definition: Check Command 是顶层 check 的确定性校验能力。它支持单个活动 Change 与批量校验，批量全部校验时另包含 current Semantic Model。对 Change 联合校验完整目标模型、绑定记录的确认结构与任务结构，不呈现改动，不修改来源或生成持久审阅制品。
    sections:
      - name: Scope and Non-goals
        body: 顶层 `check` SHALL 只校验活动 Change，支持单项与批量；`--all` 另包含 current Semantic Model。单独校验 current Semantic Model 由 [Arch Check](element:arch-validate) 承担，改动由 [Expected Command](element:expected-command) 呈现。校验成功或失败均不写 current Semantic Model、Delta 或审阅制品；不提供 `--artifacts` 或制品级校验。它不解释 HTML 标签语义。
      - name: Business Logic
        body: |-
          Change 校验 SHALL 先识别三分区的记法、操作及 identity 前置条件，再在同一基线上物化完整目标：已初始化且无语义内容时使用有效空基准，分区目录缺失等同该分区没有对象；非空模型无有效唯一根、来源不安全或不可读时不得当作空基准，联合检查 Metamodel、层级、引用、Contract 与任务结构。不能将源文件作为附加模块复制。声明与 Section 可在同一单元共同生效；仅有 Contract 操作时不要求结构操作。Contract 与结构源分别诊断，合并判定。

          Section 输入只接受 ADDED、MODIFIED、REMOVED；按宿主与 trim 后区分大小写的标题映射。ADDED 要求该 Section 尚不存在（新 Element 可以新增 Section）；MODIFIED、REMOVED 要求它存在。映射后只检查本次 ADDED、MODIFIED 的完整目标 Section，不只检查修改行。REMOVED 没有目标正文；未改动的旧 Section 不因正文规则阻塞本次 Change。此范围不缩小完整目标的结构与引用校验。

          current Semantic Model、Delta、改动投影、校验与交付 SHALL 按同一 Markdown 边界区分操作、Section 和字面示例；结构标记须出现在可承载该结构的位置。Section 正文不能完全为空：去掉 HTML 注释后只剩空白的 Section 报 `SECTION_EMPTY`；段落、列表、表格、代码围栏、非注释的原始 HTML 块与小标题都算内容，不按规范关键词判定。LF、CRLF、CR 不改变判断。Markdown 认出的 HTML 块整体保留，不解释标签，也不跨节点追踪 script、template 或注释状态。校验不改变 current Semantic Model 或归档中的 Markdown 原文。

          单项与批量中的 Change 校验 SHALL 对同一份成功编译的 Expected Semantic Model 逐份核对本 Change 绑定记录的 `structure`。按 identity 定位 Element、Kind 或有向 Relationship。已声明存在的对象必须存在，只比较明确指定的字段，显式 `parent: null` 也须相符，`removed: true` 要求对象不存在。未提及对象和未指定字段不受记录约束。无绑定时跳过此项。记录不参与合成目标，current Semantic Model 的校验不读取 Change 记录。

          Section 的划分以可独立演进的机制为依据。单项与批量校验 SHALL 不因正文长度产生拆分建议或任何诊断；结构和正文规则仍独立适用。
      - name: Edge Cases and Exception Handling
        body: |-
          任一源模块失败，整体 SHALL 失败，报告出错模块和位置，其余可解析内容仍可用。Error、warning、info 指向源文件和结构化位置；错误给出可执行的修正指引（期望结构、示例标题和适用命令）。缺必要章节给出最小规范骨架并指向共享写作 reference。Section 为空时，说明该 Section 需要正文并给出合规示例。

          - 重复新增建议用 MODIFIED；修改不存在的 Section 报其名并建议 ADDED；宿主不存在时说明不能修改。删除不存在的 Section 报错。非法 RENAMED Sections 报 `DELTA_OPERATION_UNSUPPORTED`，提示先 REMOVED 旧标题再 ADDED 新标题。
          - 显式 Change 不存在或已归档时报告 unknown active change，不校验其他 Change。引用未知 Element 时指出 Delta 路径和语义错误，不改 current Semantic Model。
          - 三分区没有 Semantic Delta 源单元时，有 `.delta-noop` 才豁免无差量错误；无标记则报告 `No deltas found` 类错误并说明允许的 Section 操作。仅含导航占位的 Element 单元须与 current Semantic Model 声明一致；该单元可通过校验但不产生语义操作，无需 `.delta-noop`。

          已绑定记录无法安全读取、格式非法或结构不一致时，对应 Change SHALL 校验失败，诊断标明来源。结构冲突给出对象 identity、字段及预期与实际差异。无有效目标时不得以局部编译结果证明一致。不得写回来源或结果。
      - name: 任务目标校验
        body: |-
          存在 `tasks.md` 时，CLI SHALL 按 [Tasks](element:tasks-document) 的布局检查目标声明、引用、处置与验证方向。`## Goals` 后至少一个实施目标，或独立声明 `## Goals: none`。二者互斥。任一布局均可附加非空修正组；空 Goals、仅修正或缺少目标声明均不合法，不从形成路径推断。

          实施目标有具体描述、一项或多项交付对象引用、恰一条非空 Verify。Proposal、Design 与 Contract 可重复或组合。计划引用逐条检查非空，不解析提案或设计匹配名称；语义由 Agent 核实。Contract 使用 ``- Contract: `<identity>` / Section "<title>"``，未跳过项的每条 Contract 引用均须解析到目标或 current Semantic Model 的相应 Section。校验不要求文件、命令、案例锚点或逐项 Check，不从排列推断执行次序。

          CLI SHALL 按任务与处置规则校验整份文件的分组、编号、描述、字段、层级和状态，修正的引用和 Verify 分别可选，有引用时同样校验。跳过的目标和修正保留原字段和 Skip 原因，仍检查字段结构、必填性及引用语法，引用不查所指 Section 是否存在，也不用于覆盖。无编号的分类修正、过深嵌套、关闭父项含待办、缺非空 Skip 且不能继承均定位报错，不兼容、不跳过或迁移。父项跳过时子项可继承；CLI 不推断授权、实际完成或证据。合法待办不报格式错误。修正与子项不补足目标的覆盖义务。

          声明 `## Goals: none` 时仍独立检查修正，不产生未引用 Section 或被移除 Element 的覆盖警告。

          有实际实施目标时，校验 SHALL 以本 Change Semantic Delta 的 Section 条目与全部未跳过目标的 Contract 引用做显式比对。只有这些引用可用于目标覆盖：

          - ADDED、MODIFIED 或 REMOVED Section 缺少有效目标引用时，逐条报 warning，写明 Element identity 与 Section 标题。
          - Element Declaration 为 REMOVED、该 Element 在 current Semantic Model 中有 Contract，且没有有效目标引用其任一 当前 Semantic Model 中的 Section 时，只报一条 warning，写明该 Element；被移除 Element 没有 Contract 时不报。Delta 同时声明移除该 Element 的 Section 时，覆盖仍按整个 Element 判断，不额外报 Section warning。
          - Section 匹配沿用引用校验的宿主 identity 与 trim 后区分大小写的标题。

          没有 `tasks.md` 时不做任务校验，也不报这些 warning。警告 SHALL 指明没有未跳过的 Goal 提供所需引用，引导对照当前承诺和已记录的跳过决定核实是否遗漏工作，不断言从未被引用，不判断是否需要实现或授权是否成立；不使默认校验失败，也不阻止依赖 Change 校验的目标模型写回，仅在 `--strict` 下视为 error。

          单项与批量校验以及目标模型微调写回使用相同的布局与引用规则。微调时针对写回候选目标和 current Semantic Model 核对引用，错误阻止写回并保留原 Delta。
      - name: Key Examples
        body: |-
          以下用例 SHALL 以实际目标结构、诊断、读回内容及写入前后的状态为准。

          #### 注释不产生结构

          以下有效 Element Delta 只新增 Real rule；注释中的 Section 不进入模型结构；注释保留原文，不算作 Section 正文。
          ```markdown
          ## ADDED Sections

          ### Section: Real rule

          Root SHALL keep the record.

          <!--
          ### Section: Commented example
          Root SHALL NOT be installed.
          -->
          ```

          预览与交付后 current Semantic Model 回读均只有 Real rule；current Semantic Model 正文与归档的 Delta 保留注释原文。

          #### 块后真实操作

          以下 HTML 块里的反引号不是 Markdown 围栏；换成含反引号的 HTML 注释同理。随后的 RENAMED Sections 必须报 DELTA_OPERATION_UNSUPPORTED；预览与交付均应拒绝，不写 current Semantic Model、不移动活动目录。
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

          #### 空 Section 的判定

          ```markdown
          ### Section: Only comment

          <!-- 待补充 -->
          ```
          该 Section 去掉注释后只剩空白，报 `SECTION_EMPTY`。只含代码围栏、只含表格、只含 `<div>` 等非注释原始 HTML 块，或只有不含 SHALL、MUST 的普通段落的 Section 都通过。`<span title="<!--">保留记录。</span>` 中属性里的 `<!--` 不开启注释，该 Section 不为空。

          #### 只查本次目标正文

          旧 B 为空，只修改合法 A 时不因 B 失败。同时修改 B 则核对 B 的完整目标正文；B 若仍为空即拒绝。删除 B 只核对操作是否合法，不查已删除的正文。

          #### 验证入口与输出保持独立

          无交互且未选项时退出 1。仅有 warning 时默认不失败，严格模式失败。`--json` 不输出改动；`check sample --preview` 与 `check --change sample` 均按未知选项退出 1。

          #### 目标格式与无差量声明

          引用有效 Section 且有验证方向的目标不因没有文件或命令而失败；目标缺少验证方向时报错。三分区为空时有 .delta-noop 不报无差量，缺少该标记则报错。

          #### 一个目标引用多个 Section

          G1 有两条 Contract 行，分别指向存在的 `A` / Section "S1" 与 `B` / Section "S2"，并有一条验证方向：任务校验通过。把第二条改为不存在的 `B` / Section "Missing"：报错并指出这条引用。只有一条有效引用的目标仍然通过。

          #### 未被引用的 Delta Section 报警告

          Delta 对 `A` 新增 S1、修改 S2、移除 S3；tasks 只有 G1 引用 `A` / Section "S1"。默认校验退出 0，并有两条 warning，分别写明 `A` 的 S2 与 S3。为 G1 补引用 S2，并新增 G2 引用 S3（S3 仍在 当前 Semantic Model 中的 Contract 中）后，这两条 warning 不再出现。存在任一此类 warning 时，`--strict` 使校验失败。

          #### 移除整个 Element 只报一条

          Delta 只有 `B` 的 Declaration REMOVED，`B` 在 current Semantic Model 中有 S1、S2、S3；tasks 没有引用 `B`：只报一条写明 `B` 的 warning，不按 S1、S2、S3 各报一条。任一未跳过目标引用 `B` / Section "S2" 后不再报。若 Delta 同时列出 `B` 的 S1、S3 为 REMOVED，仍只报一条写明 `B` 的 warning；引用未显式列出的 S2 也不再报。被移除的 `C` 在 current Semantic Model 中没有 Contract：不报。

          #### 没有 tasks.md 不检查覆盖

          形成中的 Change 尚无 `tasks.md`，Delta 修改了 `A` 的 S1：校验不报未被引用的 warning。

          #### 无目标与独立修正

          修改 A 的 S1 并移除有 Contract 的 B，任务文件为 `## Goals: none` 加合法 R1、R2。无其他问题时 `--strict` 通过，无目标覆盖警告。删去声明、只留空修正标题、前置空 Goals 或为待办 R1 引用不存在的 Section，分别报错。改列 G1 时实际检查覆盖。

          #### 历史引用与当前覆盖

          用户取消配置导出，新增的「配置导出」Section 随修订撤掉。G2 为 `[-]`，保留原引用、Verify 与 Skip，仍合法。跳过的 R1 保留同一引用也合法。引用的 identity 语法非法，或 G2 缺少全部引用、Verify 或必要的原因，分别报错。改为待办或已完成并去掉 Skip，仍引用不存在的 Section，报引用错误。

          若另一项仍需交付的 S2 只被已跳过的 G2 引用，报告 S2 的覆盖警告；已移除且在当前 Semantic Model 中有 Contract 的 B 也仅被跳过目标引用时，仍对 B 报一次警告。另有未跳过的目标提供相应引用后，警告消失。

          #### 微调与任务引用

          当前 Delta 另有有效修改。编辑目标时撤掉仅由已跳过 G2 引用的新增 Section，其他内容均合法，写回成功，G2 的依据原样保留。同一初始内容中 G2 仍为待办或已完成时，写回因引用失效被拒绝，原 Delta 不变。换为明确无实施目标且跟踪合法 R1 的 Change，允许写回。

          #### 结构声明与目标不一致

          绑定记录确认 payment 的 parent 为 order，完整目标为 account，即使两种结构分别都合法，`xirang check <change>` 和批量校验中该 Change 均失败并指出记录、payment、parent、order 与 account。未确认的 title 不作比较。

          #### 多份来源和删除

          绑定两份记录，第一份已满足，第二份确认删除的 Kind 仍存在，校验失败。移除该对象且完整目标合法时通过。未绑定及其他 Change 的记录不施加结构约束。

          #### 不识别旧式修正

          `- [ ] [code_fix] 描述` 和 `- [ ] [artifact_fix] 描述` 各自触发指向 tasks.md 对应行的格式诊断，附简短提示和当前模板的获取方式。Agent 可据此读取原行。合法 R1 无 Contract 或 Verify 仍通过格式检查。

          #### 单项校验成功与大段正文

          合法业务规格的 Business Logic 超过 500 字符，其他结构、正文与案例均有效。单查与批量都不因长度输出 info 或拆分建议。普通单查退出 0 且两条流为空，JSON 单查返回 `success: true` 与 `data.valid: true`。仅将 Business Logic 改为自定标题仍通过；清空 Section 自身正文则报结构错误。

          #### 批量统计与发现失败

          100 项全部通过时 success 为 true，total/passed/failed 为 100/100/0；其中一项失败时为 false 和 100/99/1，诊断定位该项。已校验的 99 个 Change 全部通过、另一个 Change 目录不可读时为 false 和 99/99/0，诊断定位目录。成功的空批次为 true 和 0/0/0。

          #### 任务读取失败

          指定 `check sample --json`，Delta 可编译但 tasks.md 不可读。退出 1，success 为 false，`data.valid` 为 false，`checks.target` 为 `ok` 而 `checks.tasks` 为 `failed`，diagnostics 指出任务读取失败，不交付改动。

          #### 仅跳过目标引用

          只有已跳过的 G1 引用了目标 Section，另有一项 Required Correction 引用它。普通和严格模式均说明没有未跳过目标覆盖并指向承诺与跳过决定；仅此警告时普通模式退出 0，严格模式退出 1，JSON 的 success 分别为 true、false。

          #### 引用核对的职责

          G1 只引用 Proposal「消除重复判定」或只引用 Design「共享判定」，均有一条 Verify，格式通过。增加一条非空的另一方案名，即使写错也不做文本匹配；空白引用、只有 Verify、两条 Verify 或另附失效的当前 Contract 引用均失败。R1 可无字段、仅有引用、仅有一条 Verify 或两者都有。

          #### 目标不完整

          指定 `check sample --json`，Delta 中一个单元 REMOVED 了不存在的 Element，其余单元可编译。退出 1，`data.valid` 为 false、`checks.target` 为 `failed`，诊断指出该单元与 identity。

          #### 全部校验包含当前模型

          current Semantic Model 中一个既有 Section 的正文为空，两个活动 Change 均未触及它且其余校验通过。`check --changes --json` 退出 0，total/passed/failed 为 2/2/0；`check --all --json` 退出 1，计数为 3/2/1，`SECTION_EMPTY` 与 `arch check` 定位同一 Section。

          若改为 current Semantic Model 中 `root uses missing` 的目标不存在，两个 Change 的完整目标也继承该错误，则 `check --changes --json` 和 `check --all --json` 都退出 1，计数分别为 2/0/2 和 3/0/3。诊断分别归属相应 Change 或 current Semantic Model，定位 `relationships/uses.yaml` 并给出 Relationship 三元组。

          #### 无效的空操作块

          活动 Change 中声明了操作块却没有条目，`check <change>` 报告结构错误，提示省略空操作块。不把明确的 `.delta-noop` 无差量声明当作空操作块。

          #### Partial target 失败

          MODIFIED Element 缺少必填的完整目标字段时，`check <change>` 返回包含 identity、字段与来源位置的错误。

          #### Raw extend delta 被拒绝

          Delta 使用 raw LikeC4 `extend` 作为调和操作时，`check <change>` 返回不支持的 Delta 记法错误，不把追加合并当作目标替换。
      - name: 选择与输出
        body: |-
          `check` SHALL 在允许交互的终端无参数时提示选择一个活动 Change 或全部。JSON 模式、非 TTY、`--no-interactive` 或 `XIRANG_INTERACTIVE=0` 禁止交互；无选择时打印可用命令或 flags 并退出 1。位置参数是活动 Change 名；未知名称报告 not-found、给出可用的近似建议并退出 1。

          `check <change>` 校验一个活动 Change。`--changes` 批量检查全部活动 Change；`--all` 另将 current Semantic Model 作为一项一并校验，范围与 `arch check` 相同；均不包含 archive。`--change`、`--contracts`、`--type` 与 `--preview` 不是 `check` 的选项，按未知选项非零退出。批量有界并发（默认约 6）。非 JSON 模式无问题时两条流均为空，问题写 stderr。JSON 将各对象的 id、type、具体问题、可用位置和适用行动汇入 `diagnostics`，保持对象归属，不输出逐项通过回执或 durationMs。失败退出 1；非 strict 的 warning 不单独导致失败，显式 `--strict` 下所有 warning 均计为失败，不为授权跳过自动豁免。非交互不显示过程计数、当前项或 spinner。

          批量 JSON SHALL 在同一结果的 `data` 返回实际完成判定的对象数 `total`、按本次校验模式通过的 `passed` 和失败的 `failed`，各对象仅计一次，current Semantic Model 计为一项，total = passed + failed。空集合三项均为 0。发现来源失败时不虚构对象或把未检查者计为通过；能确定的统计照常交付，整体失败，具体诊断指明不完整的范围。单项校验作为检查类命令，JSON 在 `data` 返回结论 `{change, valid, checks}`，`checks` 分别给出 delta、target、tasks、records 的 `ok`、`failed` 或 `skipped`。发现问题时以 1 退出并仍返回 `valid: false` 与适用的 `checks`。

          `check` 不呈现改动；Change 的对象级改动及计数由 `xirang expected <change>` 呈现。`--json` 不返回完整 before/after。不创建 effective-change.md 等展示制品。
  identity:arch-check: null
  identity:change-progress-overview: null
  identity:check-command: null
  identity:failure-diagnosis-guidance: null
  identity:guidance: null
  identity:model-reading-guidance: null
  identity:propose-review: null
  identity:quality-cli: null
  identity:quality-collaboration-guidance: null
  identity:shared-references: null
  relationship-kind:constrains:
    identity: constrains
    body: ""
  relationship-kind:consumes:
    identity: consumes
    body: ""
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
    body: "`responsible-for` 从 Participant 或 Agent role 指向其承担职责的 Activity 或 Stage。该关系表示职责关联，不表示 source 独占或独自执行 target，也不转移用户、CLI 或其他 Participants 在该过程中的职责。"
  relationship-kind:validates:
    identity: validates
    body: ""
  "relationship:agent\0invokes\0deterministic-operations":
    source: agent
    kind: invokes
    target: deterministic-operations
  "relationship:archive\0invokes\0deterministic-operations":
    source: archive
    kind: invokes
    target: deterministic-operations
  "relationship:archive\0produces\0semantic-model":
    source: archive
    kind: produces
    target: semantic-model
  "relationship:change-formation\0consumes\0semantic-model":
    source: change-formation
    kind: consumes
    target: semantic-model
  "relationship:delivery-validation\0validates\0framework-identity":
    source: delivery-validation
    kind: validates
    target: framework-identity
  "relationship:design-exploration\0consumes\0decision-record":
    source: design-exploration
    kind: consumes
    target: decision-record
  "relationship:deterministic-operations\0consumes\0change":
    source: deterministic-operations
    kind: consumes
    target: change
  "relationship:deterministic-operations\0consumes\0decision-record":
    source: deterministic-operations
    kind: consumes
    target: decision-record
  "relationship:deterministic-operations\0consumes\0semantic-model":
    source: deterministic-operations
    kind: consumes
    target: semantic-model
  "relationship:deterministic-operations\0produces\0decision-record":
    source: deterministic-operations
    kind: produces
    target: decision-record
  "relationship:deterministic-operations\0validates\0semantic-delta":
    source: deterministic-operations
    kind: validates
    target: semantic-delta
  "relationship:deterministic-operations\0validates\0semantic-model":
    source: deterministic-operations
    kind: validates
    target: semantic-model
  "relationship:explore\0invokes\0decision-record-mechanism":
    source: explore
    kind: invokes
    target: decision-record-mechanism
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
  "relationship:metamodel\0constrains\0hierarchical-elements":
    source: metamodel
    kind: constrains
    target: hierarchical-elements
  "relationship:neovim\0consumes\0cli":
    source: neovim
    kind: consumes
    target: cli
  "relationship:post-propose-validation\0invokes\0deterministic-operations":
    source: post-propose-validation
    kind: invokes
    target: deterministic-operations
  "relationship:propose\0invokes\0deterministic-operations":
    source: propose
    kind: invokes
    target: deterministic-operations
  "relationship:quality\0validates\0change-implementation":
    source: quality
    kind: validates
    target: change-implementation
  "relationship:quality-cli-gate\0consumes\0agent-exchange":
    source: quality-cli-gate
    kind: consumes
    target: agent-exchange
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
  "relationship:validation-commands\0consumes\0decision-record":
    source: validation-commands
    kind: consumes
    target: decision-record
reached:
  element:agent-exchange:
    identity: daef7b1a1a9f0bce26688a5dd06f15e6d61baa10deed3357e27dc61b8820567a
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 957856217ae8325d4eaba8d64ef4988ed21a6c885ccbcb613b67b065ab8ed5a8
    definition: b05b7b3ab23aea22b44b4b40a7ee5f3b87e2b33d373e2ff8ea1232a745862334
    sections: 72b82b4559445cf9ca9f1273642129f5f21b0bde1381f88f8c61e5a02e529547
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
  element:assignment-commands:
    identity: 760cfabf9fb8885e13b176079a61ceea6dab17e0f5ccb007292fbb74c5d06630
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 6a592912ec71139918e886da1dad0938ffc5cd2111775287734a2d2ef57d65d1
    definition: d828440f1b8c8741c9c8142715bddf579066835a24b8789fdbe2b32216f88c56
    sections: eae9478035dbfb583b5773f1503989de8ccd5fec9dfd3a05ea179a99e544063d
  element:branch-isolation:
    identity: c4fc9fab1e60ffb12f2cce1f9a55870188e7bf76b7f5652540a4d2dd769b9229
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    title: cd3859ddddf26adf7871be51b76428c146a1ff51870e5d0339563b3e12231262
    definition: d1eeb4100802855c4f84346410b3bda6d0f32df895dc2eeb23586e2914ec502e
    sections: add083bf607d96c3ba80226cc6e8153e8f12633ddc1fa60e8d4cb52fdd313196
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
  element:element-contract:
    identity: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: 2023f07b148b9d0d3e896fca41c1a1780ac671efb8d89feeb11ae2031e72858c
    definition: 19489ee6f28f4ad60b9457477bb3f9b9fbf536a7b9489bbb0122088bd8c64545
    sections: a688aab8038dc1d2d7467d59ec6b9acaba66da46b77078befe6ac728cbb3d2af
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
  element:experimenter:
    identity: 3d2e597c3a9a9cf648fa7f1c77c6203f14fa60b2563fab5df8aad8f5705d5ff8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: d4f82eac168202819b862406f5aee199801adfb0206cdc41a2967f49ab3fe084
    definition: 6e55980c82496722f44caf8eb02dd7d38bc29cf98fdccdcb9107f8e0455a8579
    sections: 5759226587b8d7a3ffa7b676af4e972f0969f9e3486ef75798ad2c4c83918c61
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
  element:proposal-document:
    identity: eee93097cb25d87c8f39236f2e439064a1b0cbaa3223b40e1b6bf0e7476a50f3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 00c063f76f0bddf495f4301c3bf53e9825ce8a6378b7ca65f34ade1ecb3da71d
    definition: 54c3ec5c9c3722cbe9dfad983d6a7afe5d767d6aae0a8bbbe83f97a2cb14d195
    sections: bfad4a5cd1d7e1387369a12ab8a46dfdad94a6cddda4250507d184484a2b7bcc
  element:propose-role:
    identity: bdfb15a27b19f22203d2a994e42dc552c0b96a5a12092bcc7fa7f29f9569b285
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 370d07974fbc0308f49734f29e2754c8baea9e3fab81cc4caf4c4d5009d41371
    definition: 003c562794c4d76b116899085d3059ac0d52937a4a0caea3377566591b66179d
    sections: 3fd569f96c9ff8cc474554d7c8d4a48a0a81db860ed20b5ec04588ce1c86d8b6
  element:quality-execution-model:
    identity: 337ad23304834e246da6a6a82b51a160fd43918b8007df69a26a181df27180f0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: e12cdabd86213052a488f125050ecbc8fb8bd600ddc4066b333a8e06428e9fa1
    definition: efcc3aaaf0ba3b04fc5216477eb4dbc46f2297e4857c2acdcb53e4a54770e932
    sections: d97b387e5158aa4d55158fc9c49dde10fe98233383fd150627faac54fbda3774
  element:quality-writeback:
    identity: a818b47858a6ef29f08a6750fa8576b836fa26f70e2556153cc163ac97a93284
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: a4462a8712669318b61f0b3580dd6ac7633d4d3fb1278aa5c6280e9ab2310b30
    definition: 9f15a22dd88e65868c9e3beb22dbaf3487d6d61fcdfd24dddaa87d3e49504073
    sections: 2fc1108ca0614edda576e5a54d8e37b7914f2540ea2e98ce97c9a1b0188fee97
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
  element:review:
    identity: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 552e425de43e12fc97c2b0ca14848411831b4f0018b5f3b3437403c4e4172ef2
    definition: 62a7df17011e2f64cda83e27242a6393ff93e5b4841e6bc8036547638ecf604e
    sections: cb9bd4bb5a3c773e8a628373ceb85023ccf26fce20a850d34cd8f01600c9306f
  element:reviewer:
    identity: 02b93b284a355f07b100886c95994a31e0fe6600d5efcc80d96d4e74ffdba0a5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: 290ed313c738b007c0a615cd7e8c109dafb5a24a2a4da15eaf39ea8d2c2e761c
    definition: 96c2ea9f89cc6a09e7700171070138d081e7c1afdfae40f6e96feaea9256b1f3
    sections: d8d29c25028af76bb517e6007aba61c5e62685428b1392b33801430e8b13412c
  element:reviewer-protocol:
    identity: 11d94b3f45bddd6c8edb39971e51c4d7e9aa2ee5f512816d1f30b60cdb32544e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    title: 2ba1190a120287733ff42ecc9dc5b276eec0f559394c08c4a8d15a00225a420d
    definition: db89ed667c87bfce50f1ddc1b7a260e233e569d05ec0c6f4e843a3aa5cb5301b
    sections: c335b602126752bddf14463c86381edf5d65009b97d420294359d7b7e3d7ae91
  element:section:
    identity: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    title: dba6a7b56cf7083fa449cf5ebf367dc47556f7fc8e450685383e031fe19c3c26
    definition: 99b25d2abb4de2232e4b07aef1e467b4aa936a07f690657dcf39768b352d1fc0
    sections: f35e60134761055be6857f3d2ec53a8d019aa2b68a7d143738f9456a18749a92
  element:semantic-model-build:
    identity: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 4121ad1be5994d0d71d9225be0da6612115a05150e1bd8e263b30395ed147439
    definition: 1fe4fb4a596314e90579f5a0010251125691116b6cc27c92ef51cb797e23ecb4
    sections: 9c478747cbeb76152934696855d3ba77985a5bbfdbde64ada02fb7b4f20a763b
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
  relationship-kind:extends:
    identity: aadc5e04ec0e928d8a48193536aa1f90fd8502d49ffed06eac2f13f8e013a510
    body: df61beecbf6198400469022404d1b509c9431e0f8e5b08bebdf75d7573e62ed7
  "relationship:apply\0consumes\0change-plan": {}
  "relationship:apply\0consumes\0semantic-delta": {}
  "relationship:apply\0precedes\0review": {}
  "relationship:apply-role\0responsible-for\0apply": {}
  "relationship:archive\0consumes\0agent-exchange": {}
  "relationship:archive\0consumes\0semantic-delta": {}
  "relationship:archive-role\0responsible-for\0archive": {}
  "relationship:assignment-commands\0consumes\0agent-exchange": {}
  "relationship:change-formation\0precedes\0change-implementation": {}
  "relationship:change-formation\0produces\0change": {}
  "relationship:change-implementation\0consumes\0change": {}
  "relationship:change-implementation\0precedes\0archive": {}
  "relationship:change-plan\0constrains\0apply": {}
  "relationship:change-realization\0consumes\0change": {}
  "relationship:decision-record-mechanism\0produces\0decision-record": {}
  "relationship:git-adapter\0extends\0apply": {}
  "relationship:git-adapter\0extends\0archive": {}
  "relationship:metamodel\0constrains\0relationships": {}
  "relationship:optimization\0consumes\0agent-exchange": {}
  "relationship:optimization\0consumes\0change": {}
  "relationship:optimizer\0responsible-for\0optimization": {}
  "relationship:project-build-role\0responsible-for\0semantic-model-build": {}
  "relationship:propose\0consumes\0decision-record": {}
  "relationship:propose\0invokes\0decision-record-mechanism": {}
  "relationship:propose\0precedes\0apply": {}
  "relationship:propose-role\0responsible-for\0propose": {}
  "relationship:review\0consumes\0agent-exchange": {}
  "relationship:review\0consumes\0change": {}
  "relationship:review\0precedes\0optimization": {}
  "relationship:review\0validates\0change-implementation": {}
  "relationship:reviewer\0responsible-for\0review": {}
  "relationship:semantic-delta\0constrains\0apply": {}
  "relationship:semantic-model-build\0consumes\0decision-record": {}
  "relationship:semantic-model-build\0invokes\0decision-record-mechanism": {}
  "relationship:snack-role\0responsible-for\0snack": {}
  "relationship:user\0constrains\0agent": {}
  "relationship:workspace-init\0produces\0agent-exchange": {}
-->
