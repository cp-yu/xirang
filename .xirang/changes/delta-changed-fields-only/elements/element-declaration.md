---
entity: element-declaration
identity: element-declaration
---

## MODIFIED Sections

### Section: 声明层级位置

完整的 Element Declaration 以 `parent` 表达层级位置。非根 Element 必须通过 `parent` 引用直接父级的 identity；Project Root 的 `parent` 为 `null`。新增 Project Root 时可省略 `parent`，与显式写 `parent: null` 等价。

### Section: 以 Definition 承担名称

Element Declaration SHALL 只以 identity 与 Definition 说明 Element 的名称，不另设 `title` 字段。残留的 `title` 按[用户元数据](element:semantic-model)处理。
