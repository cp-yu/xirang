---
change: record-interaction-and-fidelity
entity: decision-record
semanticModelFingerprint: f47145e7015d2ab1efc9e706b45752a5f094b3449fc249bdb5e5ab60994424c9
baseCommit: 7ea74be4573e6adbe255eac8cdeab4f5c3c2c51e
---
schemaVersion: 5
context: change
entries:
  - identity: confirmed-prompt-edit-boundary
    nature: normative
    decision: accepted
    content: |
      用户选择 B：逐处确认 Agent 或 Subagent 提示词修改时，确认的是行为意图和主体表达，包括详略程度，不只是行为意图，也不要求逐字冻结。Apply 可以做必要的衔接和适配，但不能自行增加实质性描述。即使行为目标不变，若发现确认稿不足、需要实质性扩写，先与用户讨论并取得确认。用户原话：“apply 遇到问题的时候，可以跟我继续讨论。”
  - identity: post-confirmation-expansion
    nature: informative
    decision: accepted
    content: |
      用户多次在归档后发现提示词比确认稿多出很多描述。案例：decision-record-scope 的首次实现保留了确认的三句，行为实验后 c041e866d 在同一文件的结构写入段落补了两句；change-verification-and-validation 在独立审查后由 bf11738dc 在共享基础补了一段。确认过的文字仍在，不等于最终表达的详略保持不变。
  - identity: general-protection-of-confirmed-expression
    nature: normative
    decision: accepted
    content: |
      用户选择 B：保护用户确认的具体表达是息壤框架的通用原则，不仅是本仓库的提示词修改要求。用户确认的是具体表达而不仅是行为意图时，主体表达及详略程度属于设计决定，可以做必要的衔接与适配，不得自行作实质性增改。适用对象包括提示词、产品界面文案、CLI 帮助与错误信息、用户指定的文档内容、Semantic Model 中逐句确认的内容。逐处讨论提示词的方式仍是息壤项目自身的要求，不强加给其他项目。
  - identity: prefer-confirmed-original-text
    nature: normative
    decision: accepted
    content: |
      用户选择 B，确认的方案原文：
      “扩大原文保留范围：用户确认的具体方案、规则和修改内容，均优先保留当时确认的原文，Agent 的解释和理由另行表达，不混入确认内容。”
  - identity: keep-record-format
    nature: normative
    decision: accepted
    content: |
      用户选择 A，方案原文：
      “保持现有数据结构，通过写作指导区分”
      “需要保留的理由和分析通过 `informative` 条目表达。”
  - identity: reference-record-from-propose
    nature: normative
    decision: accepted
    content: |
      关于 Propose 如何传递已确认内容，用户原话：
      “事实上， Record 内容，它是一个持久化存在的内容。Propose 中需要提到它的存在，然后说明直接引用其内容，这样我觉得是合理的”
  - identity: record-reference-granularity
    nature: normative
    decision: accepted
    content: |
      用户选择 C，方案原文：
      “按实际需要引用”
      “整体方案可引用整份记录，具体修改引用相应条目”
      “灵活，不要求机械地逐项建立映射”
      “引用的目的只是让实施者准确取得需要的确认依据，引用到什么程度，取决于是否能够无歧义地确定需要采用的内容。”
  - identity: natural-language-record-references
    nature: normative
    decision: accepted
    content: |
      用户选择 A，方案原文：
      “通过 Agent 的工作指导保证引用有效”
      “允许自然语言引用，不引入固定语法。”
      - Propose 确保引用存在、内容准确、适用范围明确。
      - Apply 在落实相关要求前读取引用内容。
      - Reviewer 依据引用的实际内容审查交付结果。
      - 引用失效、存在冲突或无法确定内容时，暂停受影响的工作，交由 Propose 处理。
  - identity: reference-authority-from-plan
    nature: normative
    decision: accepted
    content: |
      对“凡 Change Plan 明确要求采用的内容，被引用的部分就是本次实施与审查的依据”，用户指出：
      “实际上是在 Propose 引用之后，因为 Propose 本身，其所提供内容的职责而引用所自然所延伸到的”
  - identity: review-expression-across-locations
    nature: normative
    decision: accepted
    content: |
      用户确认：
      “是否需要再次确认，应该看是否实质改变了已确认的表达方案，而不取决于修改发生在哪个文件或哪段文字。”
  - identity: shared-confirmed-wording
    nature: normative
    decision: accepted
    content: |
      第 1 处，用户确认在 guidance/fragments.md 的 Semantic foundation 中，保留原段，在 “Changing them requires the user's authorization.” 后另起一段，新增原文：

      When the user confirms specific wording, the wording and its level of detail are part of the design. Necessary adaptations are allowed, but material changes to the overall expression require the user's approval, regardless of where they are made.
  - identity: record-confirmed-wording
    nature: normative
    decision: accepted
    content: |
      第 2 处，用户选择第二个版本。guidance/references/records/write.md 的 Entry writing standard 中，从 “Keep the Record concise.” 到 “understand the decisions.” 的确认稿原文：

      Keep the Record concise. Preserve confirmed decisions in full, using the original wording of confirmed proposals and rules whenever possible, and the exact wording of confirmed edits. Keep the Agent's explanations and rationale separate in `informative` entries. Limit supporting analysis and evidence to what the reader needs to understand the decisions.
  - identity: change-plan-direct-reference
    nature: normative
    decision: accepted
    content: |
      第 3 处，用户确认并删除 “instead of repeating its content”。guidance/references/records/compile.md 的 Writing rules 第一段之后新增原文：

      The Change Plan may reference a bound Decision Record directly. Identify the Record by filename and, when needed, the relevant entries by identity. Make clear what the reference applies to.
  - identity: read-referenced-record
    nature: normative
    decision: accepted
    content: |
      第 4 处，用户确认 guidance/fragments.md 的 Semantic foundation 第一段之后新增原文（按第 6 处的确认同步文件名占位符）：

      When the Change Plan references a Decision Record, read the referenced content with `xirang record show <name>.md`, optionally selecting entries with `--entry <identity>`.
  - identity: remove-duplicate-model-reading-reminder
    nature: normative
    decision: accepted
    content: |
      第 4 处补充调整，用户确认从 guidance/fragments.md 的 Semantic foundation 第一段删除整句：
      “Read the selected current semantic content when a decision needs it; do not guess from a name or an old summary.”
  - identity: project-prompt-review-hook
    nature: normative
    decision: accepted
    content: |
      第 5 处，用户确认从 .xirang/config.yaml 的 explore.before 中删除以下两句：
      “将确认的主体措辞和行为意图记入 Decision Record，由 Propose 带入 design.md，供 Apply 复用。 Apply 可按实现调整措辞、补齐新发现的关联位置；改变已确认的行为或扩大变更目标时，才需再次确认。”
      用户补充原话：“原文需要~ ~包裹会被修改、删除的内容。       这样更方便我查看。”
  - identity: project-prompt-review-hook-final
    nature: normative
    decision: accepted
    content: |
      第 5 处补充调整，用户确认 .xirang/config.yaml 中 explore.before 最终全文：

      变更涉及 Agent 或 Subagent 提示词时，在 Explore 整体框架、内容确定后逐处与用户讨论主要修改，每次只确认一处。指出源码位置，只贴相关片段，按「原文 / 改后 / 修改理由」呈现；原文用 `~~` 包裹将被替换或删除的内容，改后只加粗新增或替换的内容。
  - identity: expression-behavior-evaluation-model
    nature: normative
    decision: accepted
    content: |
      本次确认内容传递与落实的 Agent 行为验证使用 llmgw/gpt-6.3-astra。用户选择：“改为astra。”
  - identity: combined-delivery-and-partial-review
    nature: normative
    decision: accepted
    content: |
      确认内容的忠实传递与落实、Record CLI 交互改进合为一个 Change，安排实施顺序和提前局部审查。用户原话：“一个完成即可， 注意先后顺序，同时实现partial review .”
  - identity: expression-evaluation-criteria
    nature: normative
    decision: accepted
    content: |
      Agent 推导、用户未反对：按确认范围做行为对照，同一设计分别只确认行为、同时确认具体表达。对照确认对话、提交输入和持久记录，检查确认原文、理由分离和未确认内容。核对 Propose 引用的实际对象及适用范围、新会话 Apply 取得的依据、实际交付及 Review。实验发现问题或 Reviewer 提出建议时，需实质改变表达则先讨论，包括在其他段落或文件补充；必要适配不额外请求确认。不得仅凭原文仍在或 CLI 校验成功判断通过。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
