---
entity: element-declaration
identity: deterministic-operations
kind: element
parent: cli
definition: Deterministic Operations 是 Realization 中提供可复现操作的 CLI 能力。它包含结构化查询、状态管理、程序化校验、验证证据持久化与原子状态转换，支持显式请求的差异和完整语义读取；静态工作指导由受管文件承载。它不替代用户意图裁决、Agent 语义判断或独立质量评估。
---

## MODIFIED Sections

### Section: 返回记录校验与上下文变化

CLI 分别校验记录格式、文件标识和结构引用，报告模型自记录基准以来是否变化。变化本身不使校验失败。确认结构与目标的比对独立生效。具体判断和写入由 [Decision Record Operations](element:decision-record-operations) 承担；自然语言冲突和完整性由 Agent 核对，未决意图由用户裁决。

- 首个 Change 和初始 Build 可使用有效空模型。已有模型损坏时报告错误，源与目标不变。
- 结构中的 `kind`、`parent` 或 Relationship 端点无法解析时，返回带对象和字段的稳定诊断，不写入。
- 格式和结构校验通过不证明行为例外均已覆盖。
