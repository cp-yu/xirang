---
entity: decision-record
semanticModelFingerprint: f22928edeed4e1bb1d0807eb5834708c6066ec0357e0de5a1303a7a32c61cb5c
baseCommit: bf4daef97e99056e95481017b52795a41ae7c3d2
---
schemaVersion: 5
context: change
entries:
  - identity: affects-definition
    nature: normative
    decision: accepted
    content: |
      为「按请求范围报告问题」补上定义：某个问题使所选字段的返回值被省略、回退或改变，才算影响该字段。
      用户原话：「增加这个定义可以的。」
      讨论时用的例子：启用扩展 A、B，B 的 extension.yaml 写坏。查询 extensions 仍得到 [A, B]，值没有变，不算影响，合为一条 info。
  - identity: definition-placement
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户未提出异议：定义写在 config-command，不放到 results-and-diagnostics。只有 xirang config project 按是否影响所选字段决定逐条报告还是合并；xirang list 和 Change 状态查询只用 affects 标出受影响的数据。
  - identity: definition-rationale
    nature: informative
    decision: accepted
    content: |
      现有要求没有说明什么算「影响所选数据」，有两种读法。apply-correction-guidance 的实验中，同一 LLM 只看要求和输出，40 次都没有以诊断范围为由判错误做法不符合；补上定义后 10 次都判为不符合。只试了一个 LLM 和一个例子。
  - identity: code-alignment
    nature: normative
    decision: accepted
    content: |
      同一 Change 中一并修正与定义不一致的两处代码及相应测试。用户原话：「看着ok」。
      1. 扩展声明损坏，导致查询该扩展的字段失败时，直接指出哪个扩展文件读不了，不再计入「不影响所选字段」。文件坏到连扩展名都读不出来时，说明它可能是原因，不断言有关或无关。
      2. 扩展声明只有无害的警告、所选值照常返回时，不再逐条警告，并入「另有 N 个问题」的 info，相应修改 test/integration/hooks-command.test.ts。
  - identity: unknown-tag-on-selected-field
    nature: normative
    decision: pending
    content: |
      Agent 推导，待用户审阅：所选字段自身的值带有无法识别的 YAML 标签（如 context: !foo hello）时，返回值丢掉了标签，算作「改变」，继续逐条警告，不改现有行为。
      扩展声明中的标签警告不同：它不在所选值上，所选值照常返回，按 code-alignment 第 2 项合并。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
