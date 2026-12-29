---
entity: decision-record
semanticModelFingerprint: a5bdfd87aa03c99b4b6ccb054991f03202df400a1b11cde7767b183a5df6014e
baseCommit: 15bc26c7ab850d36b4b3ab6d1e880a48f3b6335f
---
schemaVersion: 5
context: change
entries:
  - identity: independent-test-expectations
    nature: normative
    decision: accepted
    content: |
      用户同意把「验证 Apply 能否更早发现同一机制的组合缺陷」的研究重点从「如何让 Agent 更全面地测试」提升到「如何让 Agent 从 Semantic Model 独立推导正确的预期，并据此设计有效的验证」。
      后续验证 Agent 能否依据 Change Plan 和 Expected Semantic Model 独立于实现、已有测试和审查意见推导预期，在承诺存在歧义时主动提出；能否识别同一机制下相互作用的条件，选择真正揭示错误的可观察结果。关注首次实施或修正时的实质漏检、复审新增发现和验证成本，不要求穷举所有组合或增加固定审查轮次。这是后续验证方向，不预设修改指导。
  - identity: original-cases
    nature: informative
    decision: accepted
    content: |
      用户提供的原例：单选启用列表、单选扩展字段均正确，混选却展开无关声明错误；文件刷新也曾在多个读取阶段重复报告同一 YAML 告警。
      用户提供的实验背景：最后两次都试了混选，却把多余的警告当成正确结果，其中一次还写进了测试。单轮实验中，先逐项列出新行为并引用原文，3 次都对，还没有在完整任务中试过。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
