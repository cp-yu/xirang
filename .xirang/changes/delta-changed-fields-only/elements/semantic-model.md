---
entity: element-declaration
identity: semantic-model
---

## MODIFIED Sections

### Section: 用户元数据

Element Declaration 与 Element Kind 的顶层 frontmatter 中，框架不认识的字段属于用户元数据，不构成模型语义。读取 current Semantic Model 与 Candidate 时 SHALL 忽略这些字段，不因此拒绝输入。CLI 不维护用户元数据，也不承诺保留，重写所在单元时可以丢弃。Semantic Delta 不接受用户元数据。框架已识别的字段仍按其定义、类型和适用限制处理。
