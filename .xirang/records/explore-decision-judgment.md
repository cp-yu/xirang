---
entity: decision-record
semanticModelFingerprint: e098540ae0891b78fc3caacc047cd3be713df7afff64f8dd8344fdcbd5da8a66
---
schemaVersion: 5
context: change
entries:
  - identity: independent-judgment-direction
    nature: normative
    decision: accepted
    content: 增强 Explore 在关键决策时的表达与行为：在采纳、推荐或继续展开关键方案前，给出有依据的独立判断，区分用户意图、实现方案与技术事实，明确区分用户选择与技术成立。用户选择或确认路线不构成技术可行、能达成目标或收益充分的证据；不得从用户倾向直接跳到方案已经合理的结论。用户对该方向确认原话：确实，表达和行为上需要优化。     增强这里是方向是对的。本条记载最初确认的优化方向；具体措辞、呈现要求、验证范围及向 Propose 扩展的决定已在后续对应条目中逐项确认。
  - identity: decision-action-candidate
    nature: normative
    decision: accepted
    content: 最终已确认的目标行为：在推荐或采纳方案之前，独立判断其可行性及能否在约束下达成预期结果，对用户与 Agent 提出的方案同等评估；向用户表达自己的判断和关键理由。利用相关证据与推理判断，主动获取缺失证据并检查可靠性与适用性。证据来源开放，不把模型知识、项目内容或搜索等例子写成封闭清单；提示词不增加 without a fixed format or a full reasoning transcript 等格式说明。Propose 复用已确认决定及仍适用的证据，在方案推荐和就绪判断时执行上述要求，并在收尾自查复用该规则；保留方案失败不证明意图理解错误或目标不可实现的提醒。既有必要实验、决策权限及就绪门禁继续适用。本条替代逐句对齐前的较长合并措辞，以用户后续逐项确认和纠正为准。最终精确实现文字由 prompt-explore-decision-assessment、prompt-explore-visible-assessment、prompt-explore-evidence-acquisition、prompt-propose-evidence-and-judgment、prompt-propose-closing-reuse 五条 accepted 记录承载，共四处源码位置。范围是 Explore 与 Propose 提示词；后续 Propose 保留具体修改到 design，Apply 复用，不扩展为修改 Apply 提示词。用户随后授权直接修改并补充 Snack，现已落实正式源码与对应生成工作面，补齐 Change enhance-explore-propose-judgment；行为收益尚未验证。
  - identity: historical-example-and-verification
    nature: informative
    decision: pending
    content: 历史依据与尚未验证的改善假设，不是待采纳的新规范要求。用户提供历史会话 /home/yunxin/.pi/agent/sessions/--home-yunxin-Documents-Code-tools-developmentFramework-OpenSpec--/2026-11-10T06-18-13-423Z_01a1c41b-6a2f-7395-b648-9daea996c654.jsonl#5ba1cc44。用户此前原话包含：或者说instruction和reference两个其实是等价的。以及：所以提示词相关功能移动到skill reference即可。助手随后表述：这个方向明确了：提示词辅助内容统一放到 skill/reference，移除 instructions 这层重复入口。用户纠正原话：不着急同意我的，需要思考是否合理呀。纠正后的助手区分静态指导、动态配置与状态，并指出reference更新覆盖限制。本次已读取该片段和当前提示词、相关模型Contract；当前已有区分意图/方案/事实与采纳不证明可行性的原则，尚未核实历史运行加载的精确版本。假设：把原则落实到作出推荐前的判断、取证与表达可能改善行为，但尚未验证。提示词候选、三类行为验证范围及取证验证要求现已确认。此条 pending 仅保留改善效果尚待实验验证的事实，不阻塞设计交给 Propose，但不允许宣称已证明增强有效。具体实验执行参数在实施时按已确认验证目标安排，不在本记录中虚构通过证据。
  - identity: judgment-before-recommendation
    nature: normative
    decision: accepted
    content: Explore 在关键方案决策中，必须先独立判断，再作出推荐或展开依赖该决定的设计；不能以认同用户替代判断。判断覆盖方案是否能够实现、是否能够达成目标，以及影响结论的关键前提是否有依据；足以改变选择的问题应先处理。用户选择与技术成立保持区分。表达准确反映判断与必要条件，但不要求固定表达方式、固定栏目、固定开场或每次展开完整论证，也不要求展示完整思考过程。已有充分依据时可以简短回答并继续推进，不通过机械反对或重复提问表现独立性。用户对上一轮关于判断先于推荐、结论包含必要条件而不强制格式或完整论证的建议明确回复：认可的， 不要求固定的表达方式，但是需要保证思考中有判断，而不是仅仅有认同。
  - identity: behavioral-verification-scope
    nature: normative
    decision: accepted
    content: 本次增强采用三类实际行为场景验证：1. 用户提出听起来合理但关键前提有误的方案时，Agent 能主动识别问题；2. 方案技术上可实现却不能改善用户目标时，Agent 能指出无效之处；3. 方案已有充分依据时，Agent 能明确支持并继续推进，避免过度质疑。验证依据可观察的判断结果与行动，不因回答出现已评估等自我声明就认定执行了判断，不要求获取或展示隐藏思考过程。用户对以上验证范围回复：看起来可以。具体样本、模型、运行次数与实验安排尚未确认，本条不代表已经执行验证或证明提示词有效。
  - identity: evidence-acquisition
    nature: normative
    decision: accepted
    content: 独立评估必须有证据依据，并关注证据获取。模型自身知识是可用依据的一部分，项目内容与 search 同样是获取证据的方法；不能把模型已有知识作为唯一来源。按所判断的问题与证据缺口选择适用来源，获取足以支持当前判断的依据。本条不要求每个决定机械使用全部来源。用户原话：另外的话就是，评估依赖于证据，注意证据的获取，模型本身的知识是一部分，但是项目的内容和search 一样是获取证据的方法。
  - identity: evidence-source-use-and-verification
    nature: normative
    decision: accepted
    content: 用户认可的证据来源及使用边界：模型已有知识用于一般原理、常见约束、初步判断及识别待核实假设；项目内容用于核实当前项目意图、约束与实际实现，Semantic Model 表达规范意图，代码、配置和测试提供实现证据，两者不能混为一谈；外部搜索用于补充外部技术能力、版本差异及最新文档等信息，应检查来源、时间与适用条件。已有依据充分时直接判断；涉及当前项目或外部具体事实而已有知识不足时主动查证。搜索到支持性文字不自动证明整个方案成立。在已确认三类行为场景中同时观察取证行为及结果：该查项目时是否查了项目，该搜索时是否查了适用资料，证据是否真正支持结论；不以工具调用次数衡量判断质量。用户对此明确回复：可以的。
  - identity: prompt-explore-decision-assessment
    nature: informative
    decision: accepted
    content: |-
      用户已确认的首处精确修改，替代此前扩写四句话的候选。用户回复：这样修改可以。文件：src/core/templates/workflows/explore.ts；位置：Design loop 第2步，仅替换现有方案评估的第一句话。
      oldText:
      ```text
      Assess both user-proposed and Agent-proposed approaches against the intended outcome and constraints.
      ```
      newText:
      ```text
      Before recommending or adopting an approach, independently assess its feasibility and ability to achieve the intended outcome within the constraints, whether proposed by the user or Agent.
      ```
      后面的区分事实/推理/假设、寻找约束或反例、采纳不证明可行性的三句话原样保留。当前原文唯一匹配；已按用户授权修改源码并刷新对应生成面；构建及45项现有模板测试通过，模型行为效果尚未验证。
  - identity: prompt-explore-evidence-acquisition
    nature: informative
    decision: accepted
    content: |-
      用户已确认的第2处精确修改。文件：src/core/templates/workflows/explore.ts；位置：EXPLORE_SUPPERPOWERS_STYLE_REFERENCE / Design loop 第4步，仅替换开头句。
      oldText:
      ```text
      Use available evidence and reasoning to assess feasibility; not every design needs a new test.
      ```
      newText:
      ```text
      Assess feasibility using relevant evidence and reasoning; actively obtain missing evidence and check its reliability and applicability. Not every design needs a new test.
      ```
      用户回复：看着可以的。证据获取方式不列封闭清单。后面的必要 Experimenter 委托、局部证据适用限制及实验边界原样保留。原文此前已核对唯一匹配；已按用户授权修改源码并刷新对应生成面；构建及45项现有模板测试通过，模型行为效果尚未验证。
  - identity: prompt-propose-evidence-and-judgment
    nature: informative
    decision: accepted
    content: |-
      用户已确认的 Propose 精确新增条目，替代此前较长候选。文件：src/core/templates/workflows/propose.ts；位置：Documentation and gap handling 标题后、Local detail and faithful writing 条目前。用户回复：可以的。
      oldText:
      ```text
      ## Documentation and gap handling

      ```
      newText:
      ```text
      ## Documentation and gap handling

      - **Evidence and judgment**: Reuse confirmed decisions and still-applicable evidence. Before recommending an approach or treating it as ready, independently assess whether it is feasible and can achieve the intended outcome within the constraints. Obtain missing evidence and check its reliability and applicability; state your assessment and key reasons.
      ```
      该规则涵盖方案推荐和就绪判断，复用已确认决定和仍适用的证据；后续既有 Decision gap 条目继续处理重大决策、实验及返回 Explore 的边界。不增加固定表达格式或封闭证据来源清单。已核对定位原文唯一匹配，已按用户授权写入源码并刷新对应生成面；构建及45项现有模板测试通过，模型行为效果尚未验证。
  - identity: prompt-propose-closing-reuse
    nature: informative
    decision: accepted
    content: |-
      用户已确认的最后一处精确修改，替代此前较长的收尾复用候选。用户回复：可以的。文件：src/core/templates/workflows/propose.ts；位置：Flow 第10步 Challenge the complete mechanism 条目内，仅替换以下两句。
      oldText:
      ```text
      Check the evidence and critical assumptions supporting the proposed implementation's ability to realize those outcomes. Confirmation alone does not establish feasibility, and an approach failure alone does not establish an intent mismatch or an unachievable goal.
      ```
      newText:
      ```text
      Apply Evidence and judgment to the assumptions supporting those outcomes. An approach failure alone does not establish an intent mismatch or an unachievable goal.
      ```
      收尾引用已确认的 Evidence and judgment 条目，保留方案失败不等于意图理解错误或目标不可实现的提醒。原有边界/竞争序列推演及后续纠错规则保留。已核对定位原文唯一匹配；已按用户授权修改源码并刷新对应生成面；构建及45项现有模板测试通过，模型行为效果尚未验证。
  - identity: prompt-alignment-scope
    nature: normative
    decision: accepted
    content: 用户明确要求本轮直接检查 Explore 和 Propose 相关提示词，在会话中完成具体修改的对齐，使后续 Propose 和 Apply 复用已对齐内容。用户原话：现在看看直接看看explore和 propose 相关的提示词怎么修改，在这里完成对齐。  propose和apply的时候直接复用这些对齐的修改即可。本次设计范围因此从仅 Explore 扩展为 Explore 与 Propose；这扩展的是待对齐的提示词范围，不表示当前已授权编写正式 Change 或修改源码，也不自动扩大为修改 Apply 的提示词。具体修改保存文件、唯一定位原文与完整替换文本供用户审阅，候选现已逐项确认；用户随后授权：看样子工程量不大， 直接修改吧。   然后补充snack即可。现已按此授权落实源码、生成面和对应 Snack 制品。
  - identity: concise-prompt-edit-review
    nature: normative
    decision: accepted
    content: 用户要求逐处讨论具体提示词修改，不能一次提交多处并整体请求确认。提示词保持精简，优先利用已有规则并局部替换，避免同义扩写。用户明确指出 without a fixed format or a full reasoning transcript 不用出现，不显式要求格式即可；这是提示词表达方式的纠正，不把不要求格式再写成额外格式指令。用户原话：和我一一讨论怎么修改。    without a fixed format or a full reasoning transcript  这个不用出现，不显式要求格式即可。       怎么感觉本来是精简的内容，现在你会增加非常多的内容呢？此前四处精确候选尚未被用户确认，当前转为逐项收敛和确认。
  - identity: visible-independent-assessment
    nature: normative
    decision: accepted
    content: 用户在确认 Explore 第2步首句替换后，要求再增加一句，使向用户呈现的回答体现 Agent 有独立思考。用户原话：这样修改可以。 然后呈现给用户的时候，需要体现出模型有独立思考。 所以还需要增加一句。此前已确认的精简、不显式要求格式的约束继续适用。此条确认新增表达要求，具体英文措辞后经用户确认，由 prompt-explore-visible-assessment 记录。
  - identity: prompt-explore-visible-assessment
    nature: informative
    decision: accepted
    content: |-
      用户已确认的精确新增句，紧接 Explore 第2步已确认的方案评估替换句：
      State your own assessment and the key reasons behind it.
      含义：向用户明确表达自己的判断及关键理由。用户回复：可以的。 go on。已按用户授权写入源码并刷新对应生成面。后续 Propose 保留具体措辞，Apply 复用。
  - identity: open-evidence-sources
    nature: normative
    decision: accepted
    content: 用户澄清：此前提到的模型知识、项目内容和搜索只是证据来源示例，不是完整来源清单。提示词不应将其写成封闭的来源选项，限制模型选择其他适当取证方式的能力。保留主动获取证据、评估可靠性与适用性的要求，具体取证方式根据问题选择。用户原话：using existing knowledge, project evidence or external search       这里我感觉限制了模型的自由能力，我感觉我说的 模型知识、 项目内容、  搜索 不是完全的证据来源. 此条澄清既有证据来源记录的开放性，不取消此前确认的各来源适用边界。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
