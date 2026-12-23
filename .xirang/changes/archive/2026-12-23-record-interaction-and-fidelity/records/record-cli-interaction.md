---
change: record-interaction-and-fidelity
entity: decision-record
semanticModelFingerprint: f47145e7015d2ab1efc9e706b45752a5f094b3449fc249bdb5e5ab60994424c9
baseCommit: 7ea74be4573e6adbe255eac8cdeab4f5c3c2c51e
---
schemaVersion: 5
context: change
entries:
  - identity: record-cli-interaction-scope
    nature: normative
    decision: accepted
    content: |
      用户选择方案 B：本次系统检查 Decision Record 各命令中调用者需要知道、但命令帮助和诊断未充分说明的输入约束，完善相应交互。不限于修正创建时的文件名提示，也不扩大到整个 CLI。
  - identity: record-cli-interaction-evidence
    nature: informative
    decision: accepted
    content: |
      在异馆还书和维修站实验的 14 个会话中，13 个在首次创建前已查询创建帮助，14 个首次都将目标文件命名为 .yaml，共有 61 次失败调用。目标记录文件名与提交的 YAML 输入未被清晰区分。文件名校验由多个记录命令共用。
  - identity: concise-filename-help-specific-diagnostics
    nature: normative
    decision: accepted
    content: |
      用户选择 A，方案原文：
      “简明帮助，精确诊断。帮助展示 .md 要求和合法示例，其他限制在实际违反时说明。”
  - identity: combined-implementation-order
    nature: normative
    decision: accepted
    content: |
      Agent 推导、用户未反对：同一 Change 先完成 Record CLI 交互改进，验证通过并提交后在独立检出提前局部审查，期间可并行开展确认内容传递与落实的工作。提示词对照使用相同版本的 CLI；局部审查导致相关行为变化时，重核受影响的实验依据。最终完整 Review 覆盖两个改进目标及其组合效果。
  - identity: record-command-markdown-placeholder
    nature: normative
    decision: accepted
    content: |
      第 6 处，用户确认 guidance/references/records/write.md 的 Write protocol 采用以下原文（第 2 项其余补丁说明不变）：
      1. Create with the complete first content on stdin: `xirang record create <name>.md`.
      2. Update with only this write's changes on stdin: `xirang record update <name>.md`.
      “与之关联的 Record 命令示例也统一使用 `<name>.md`，包括我们刚才确认的第 4 处新增内容。”
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
