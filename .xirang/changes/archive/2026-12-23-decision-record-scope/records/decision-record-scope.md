---
entity: decision-record
change: decision-record-scope
semanticModelFingerprint: e2fa8656b3c5b25687a38e17078216dd4e0a1d5debc2754d157738c8a079363c
baseCommit: c041e866da082df892f0658af0248e638ea7b27d
---
schemaVersion: 5
context: change
entries:
  - identity: key-design-content
    nature: normative
    decision: accepted
    content: |
      Explore 的 Decision Record 记录关键设计内容，包括用户明确同意的 Agent 推导。记录应便于人阅读；要求覆盖全部设计内容会使 Explore 提前承担 Propose 的工作。
  - identity: confirmed-edits
    nature: normative
    decision: accepted
    content: |
      对 Semantic Model 的已确认修改，以及息壤项目中对提示词的已确认修改，修改内容本身就是关键设计内容，应完整保留。
  - identity: explore-decision-boundary
    nature: normative
    decision: accepted
    content: |
      Explore 负责完成设计决策，Propose 负责将决策展开为 Semantic Model 的具体修改。用户要求或决策本身需要时（如正在讨论某个 Element 的具体内容），Explore 才展开相应修改；逐个讨论 Contract 会给用户造成不必要的负担。确认设计方向只记录该方向，确认具体修改才完整保留该修改。
  - identity: model-change-notice
    nature: normative
    decision: accepted
    content: |
      Record 只需提示决策依据可能变化。CLI 判断 Semantic Model 是否变化，提供 Git 提交标识供追溯；Agent 结合当前模型与记录判断对决策的实际影响。无需为逐对象、逐字段检查保存模型快照或由 CLI 据此阻塞。
  - identity: keep-yaml
    nature: normative
    decision: accepted
    content: |
      本次保留 Record 的 YAML 组织形式，通过去掉模型快照、收敛记录内容和篇幅改善可读性。是否改为面向人阅读的 Markdown 正文，留待有实际需求时再讨论。
  - identity: agent-derivations
    nature: normative
    decision: accepted
    content: |
      保留 guidance/skills/common.md 的推导记录规则：用户明确同意的推导要记录；按决策分级呈现并说明依据的可推导默认值，用户回复未反对时采纳并记为 Agent 推导，不写成用户确认。样本中这部分篇幅有限，不另设重要性筛选。
  - identity: breaking-format-change
    nature: normative
    decision: accepted
    content: |
      Record 格式做不兼容变更，旧格式的迁移由 Agent 负责，CLI 不保留旧格式兼容读取和渐进迁移逻辑。
  - identity: after-semantic-model-as-basis
    nature: normative
    decision: accepted
    content: 用户要求现在在独立工作区进行 Propose。实施仍在 semantic-model-as-basis 交付后进行，先按其实际交付的模型和工作指导复核本次 Change。
  - identity: remove-related-identities
    nature: normative
    decision: accepted
    content: 取消精确变化检测后移除 relatedIdentities。决策涉及的 Element 可在正文或已确认的 structure 中引用，不另维护关联清单。
  - identity: explore-model-edits-prompt
    nature: normative
    decision: accepted
    content: |
      guidance/skills/explore.md：原 Assess Declaration/Definition impact… 一句替换为以下单句，只说明何时讨论具体模型修改，不重复阶段职责：
      Discuss specific model edits during Explore when the user requests them or when resolving a design decision requires it.
  - identity: concise-record-prompt
    nature: normative
    decision: accepted
    content: |
      guidance/references/records/write.md 的 Entry writing standard 中，在 “where each decision applies.” 后加入以下三句。完整保留确认的决定与具体修改措辞，精简支撑分析和证据：
      Keep the Record concise. Preserve confirmed decisions in full, including the exact wording of confirmed edits. Limit supporting analysis and evidence to what the reader needs to understand the decisions.
  - identity: model-change-check-prompt
    nature: normative
    decision: accepted
    content: |
      guidance/references/records/use.md 的 Inputs and authority 中，替换区分 changed.related 与 changed.reached 的句子，同步清理依赖旧检测机制的表述。CLI 提示变化，Agent 自行核实、处理影响并显式刷新基准：
      Use `record status` to check whether the Semantic Model has changed. If it has, assess whether the changes affect recorded decisions before relying on them. After resolving any impact, refresh the baseline with `xirang record update <filename> --refresh-baseline`, with or without a patch. Use `record check` when format or references are uncertain.
  - identity: explicit-baseline-refresh
    nature: normative
    decision: accepted
    content: |
      模型变化后，Agent 复核对已有决策的影响，再显式刷新 Record 的模型指纹和可用的 Git 提交标识。普通更新保留原基准，避免追加无关决策时清除尚未复核的变化提醒。
  - identity: baseline-refresh-option
    nature: normative
    decision: accepted
    content: |
      复用 `xirang record update <filename> --refresh-baseline`。无补丁时只刷新基准，有补丁时同时更新内容和基准；不带此选项只更新内容。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
