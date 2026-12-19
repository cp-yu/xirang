---
entity: element-declaration
identity: deterministic-operations
kind: element
parent: cli
title: Deterministic Operations
definition: Deterministic Operations 是 Realization 中提供可复现操作的 CLI 能力。它包含结构化查询、状态管理、程序化校验、验证证据持久化与原子状态转换，支持显式请求的差异和完整语义读取；静态工作指导由受管文件承载。它不替代用户意图裁决、Agent 语义判断或独立质量评估。
---

## MODIFIED Sections

### Section: 保留 Contract 条目顺序

Element Contract 内 Section 顺序 SHALL 保留并参与语义比较；Section 正文（包括示例）按原文比较。

- **Section 顺序变化**

  - 同一 Contract 的 Sections 被重排
  - diff 报告语义变化
