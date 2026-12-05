---
entity: confirmed-design-record
semanticModelFingerprint: 21c67a5f1c309464b99253eabeeea6da6b658cc14a46f4ccb91c73f250a2eda0
---
schemaVersion: 4
context: change
relatedIdentities: []
entries:
  - identity: view-presets-for-rendering
    nature: normative
    decision: accepted
    content: |
      Element 渲染不要求它有 Kind。使用 .xirang/model/views/ 中的呈现预设，允许组合多个预设，冲突可覆盖；呈现不改变 Element 的语义身份或层级。预设的选择、覆盖顺序和粒度尚未决定。
  - identity: no-tag-gate-for-relationship-endpoints
    nature: normative
    decision: accepted
    content: |
      Xirang 不提供按 Element 分类或 tag 限定关系端点资格的框架硬规则。用户反例：「只有打了 `participant` 标签的 Element 才能发出 `responsible-for` 关系」不应成为判定模型合法性的规则。项目若有这种建模倾向，写入项目 config.yaml 作指导，而不把它变成框架的类型门禁。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects: {}
-->
