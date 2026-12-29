---
identity: element-retrieval
operation: ADDED
parent: model-reading
definition: Element 检索与读取是从已知文字或标签发现相关 Element，再按标识取得其完整语义的能力。命中行用于定位，Declaration 和 Contract 共同给出该 Element 的完整内容。
---

## ADDED Sections

### Section: 按标识读取完整内容

`xirang model get-elements <identities...>` 接受一个或多个 Element 标识，去重后按 identity 升序返回。按[所选模型](element:model-reading)给出每项完整的 [Declaration](element:element-declaration)（包括实际提供的辅助字段）、Section 数和按原顺序排列的全部 Section 标题与正文，包括示例。文本沿用 Contract 的 Section 标题写法。不返回未知用户元数据，不展开父级、子级、关联关系或引用方。两种输出都标明对象类别和读取范围。

### Section: 关键词与标签筛选

`xirang model search-elements [query] [--tag <tag>]` 至少提供关键词和标签之一。`--tag` 按完整标签值不区分大小写筛选 Element，不是限制关键词匹配的字段。单独按标签查时，每个符合条件的 Element 一行，按标识升序给出 identity 和匹配的标签。

关键词按不区分大小写的非空字面子串检索，不做正则匹配、同义词推断或相似度评分，不自动选定唯一的 Element。与标签同用时只在符合标签条件的 Element 中搜索。按以下命中字段的优先级排列：identity 精确匹配、identity 部分匹配、Definition、Section 标题、`tags`、Contract 正文、`note`。只有匹配整个 identity 才是精确命中。同档按 identity 升序，同一 Element 的同类命中按内容顺序给出。

按命中行返回，每行独立标明 Element 标识、字段、适用的 Section 标题及完整命中行。一个字段或 Section 可以有多行，同一行多次命中只列一次。保留全部命中，不截断长行，不附整份 Contract。不搜索 Relationship 或 Relationship Kind 定义。

### Section: 结果范围与未命中

默认不限行数。`--limit <n>` 只接受正整数，所有命中排序后取前 n 行。回显查询、适用的匹配规则和字段，说明匹配总数、返回数、所用上限及是否截断。没有命中时成功返回空集合；文本提示可以换词或从[总览](element:model-outline)浏览。只有合法空模型另给 `info` 级的 `MODEL_EMPTY` 引导。

### Section: Key Examples

#### 完整标签与关键词不是一回事

`xirang model search-elements --tag CLI` 匹配 `[CLI]` 和 `[CLI, 查询]`，不匹配 `[CLI工具]`，也不匹配只有 `[查询]` 但 Definition 提到 CLI 的 Element。`--tag cli` 结果相同。`xirang model search-elements cli --tag 查询` 要求标签中有「查询」，关键词仍可命中标签之外的字段。不带 `--tag` 搜 `cli` 则包括后两种文本命中。

#### 限制的是行，不是 Element

搜 `outline`，同名标识排在 `model-outline` 前，后者又排在仅 Definition 命中的项前。一个 Element 的标识、187 字符长的单行 Definition 和一个 Section 标题都命中时，各给一行，Definition 不裁剪。共命中 5 行，`--limit 2` 给排序后的前 2 行，标明总数 5、返回 2、已截断。

#### 保留可二次检索的命中

某个 Element 的 `Key Examples` 有两行提到 `--all`，只有第二行同时提到 `--relationships`。`xirang model search-elements -- --all` 返回这两行，可经管道找到第二行。

#### 批量查询不向相邻的 Element 扩展

批量请求 `element-b`、`element-a`、`element-b`，其中 `element-a` 还有未请求的父级和子级。加 `--json` 也只取得两个 Element 的声明与各自的全部 Section，按稳定 identity 排序，每个只列一次。`element-a` 的声明包含父级标识，但既不附父级的 Definition，也不列子级。

如果在同一请求中再加一个不存在的 `missing.element`，命令以非零退出，`ELEMENT_UNKNOWN` 指出 `missing.element` 并建议使用 `xirang model search-elements`。已找到的 Element 也不输出。

#### 普通标识和预期内容

标识为 `relationships` 和 `metamodel` 的两个 Element 都存在时，`xirang model get-elements relationships metamodel` 读取这两个 Element，不切换查询方式。活动 Change `demo` 新增 `test-entity`，`xirang model get-elements test-entity --change demo` 取得其声明和 Contract；在 current Semantic Model 中仍然找不到它。
