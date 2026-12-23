---
entity: decision-record
semanticModelFingerprint: 1e18f7061da641f85b6871e579c72babbc2e217c08a287a23da9d7b80d1641a3
---
schemaVersion: 5
context: change
entries:
  - identity: reusable-behavior-evaluation-method
    nature: normative
    decision: accepted
    content: 扩展现有项目级 `.pi/skills/context2skill-created/harness-optimization-methodology/SKILL.md`，加入可复用的模型行为评估方法；不建设自动化 runner 或仓库级评估框架。该方法用于评估 Agent harness（包括 skill、prompt、tools、context、workflow/orchestration）变化带来的预期模型行为差异，并以可观察任务结果与过程证据作判断。
  - identity: apply-stage-evaluation-entry
    nature: normative
    decision: accepted
    content: 在 `stageRules.apply` 中加入入口：当 Apply 变更的预期结果依赖 Agent/model 行为变化、需要行为评估时，加载并使用上述 harness optimization methodology Skill。评估方法由 Skill 承载，stage rule 承担按需触发。
  - identity: historical-scenario-rerun-policy
    nature: normative
    decision: pending
    content: 待决定：历史评估场景组是否只在特定评估节点完整重跑，还是每轮候选迭代都运行；如何保留历史场景作为回归证据，同时控制重复运行成本。当前建议是迭代期间按本轮假设和失败机制选择有区分力的历史场景，阶段性决策时再补充多样/未见场景；尚未确认。
  - identity: assess-a-revision-against-its-goal
    nature: normative
    decision: accepted
    content: |
      这套评估原则用于判断一次具体修改是否达到该次修改的目标。对照对象是同一框架的修改前版本与修改后版本；要说明观察到的差异与该目标是什么关系，而不只是列出两版有哪些不同。
      用户举例：“我在修改 Aegis 的时候，或者我在修改 C 网的时候，可以有这一套原则去评估我修改前后的差异是否能够达到目标”。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
