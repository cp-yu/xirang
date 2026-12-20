---
"xirang": patch
---

**BREAKING**：简化 Contract 的写法与校验。

- Contract 容器标题改为 `## Contract`。旧的 `## Specification` 会报 `ELEMENT_CONTRACT_CONTENT_UNSUPPORTED`。迁移方法：把各 Element 单元中的 `## Specification` 标题行替换为 `## Contract`，不要改动代码块中的演示文本。
- 示例不再是结构单元。`#### Acceptance Case:` 不再被解析，作为 Section 的普通正文。`arch query` 与 `candidate` JSON 的 `acceptanceCases` 字段、语义 diff 的 `acceptance-case` 条目类型已移除，Section 的 `body` 包含完整正文。推荐在 `### Section: Key Examples` 下用按情境命名的四级标题书写示例。
- 取消规范关键词校验。Section 不再需要包含 SHALL 或 MUST。诊断码 `SECTION_NO_NORMATIVE_KEYWORD`、`MALFORMED_ACCEPTANCE_CASE_HEADER`、`DUPLICATE_ACCEPTANCE_CASE_NAME` 已退役；`SECTION_NO_PROSE` 改名为 `SECTION_EMPTY`，只在 Section 去掉 HTML 注释后为空时报告，代码块、表格与原始 HTML 都算内容。
