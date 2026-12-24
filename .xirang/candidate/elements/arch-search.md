---
entity: element-declaration
identity: arch-search
kind: capability
parent: model-reading
definition: "arch search 是从 current Semantic Model 中按字面查找 Element 的能力。它用 identity、Definition 和 Section 标题中的命中证据帮助读者选择要读的 Element，不检索 Contract 正文，也不替读者判断语义是否相关。"
---

## Contract

### Section: 检索范围与排序

`xirang arch search <query>` 在 current Semantic Model 中做不区分大小写的字面子串匹配。只查稳定 identity、完整 Definition 和 Element 自己的 Contract 中的 Section 标题。检索遵循[模型读取的定位和只读限制](element:model-reading)。

同一个 Element 只列一次，保留各字段的命中证据，同一字段的同一命中不重复列出。按最优命中依次排列：

1. identity 精确匹配；
2. identity 部分匹配；
3. Definition 命中；
4. Section 标题命中。

同一优先级按稳定 identity 升序排列。只按字面判断，不推断同义词、不做语义检索或相似度评分，也不自动选定唯一的 Element。

### Section: 命中证据与结果上限

结果回显查询、匹配规则、检索字段，以及匹配总数、返回数、所用上限和是否截断。`--limit <n>` 只在全部匹配排好序后取前 n 项，不改变匹配或排序。

每项包含排名、identity、Kind、父级和各处命中证据。每处说明字段、匹配类型、命中文本片段、是否截取和原文长度。只有查询词与整个 identity 匹配时才算精确命中。其余都按子串报告，即使查询词等于整个 Definition 或 Section 标题。匹配类型与片段是否截取无关。文本中截取的片段也要注明原长。

结果只列命中证据，不附完整的声明、Definition、Contract 或 Section；选定 identity 后用 [arch query](element:arch-query) 读完整声明，需要 Contract 时加 `--contract`。

### Section: 区分没有命中与模型不可用

没有字面命中时查询成功，返回空集合，仍回显匹配规则。文本提示这是字面检索，可以换词或从[总览](element:arch-outline)浏览。

已初始化但没有语义内容时，同样成功返回空集合，另以 `info` 级诊断 `MODEL_EMPTY` 给出[空模型引导](element:model-reading)。已有来源损坏时报告错误，不给这种引导。

### Section: Key Examples

#### 部分标识与精确标识

查 `outline` 时，`arch-outline` 的 identity 部分匹配，排在只在 Definition 中出现该词的 Element 之前。改查 `arch-outline`，精确匹配的 Element 排到首位。

#### 一个 Element 命中多个字段

一个 Element 的 identity 精确匹配，187 字符的 Definition 中部和一个 Section 的标题也命中。结果只列这个 Element 一次，identity 只列一条精确命中，另列 Definition 和标题的子串命中。Definition 只显示命中附近的内容，这一处标明 `field: definition`、`match: substring`、`truncated: true`、`totalChars: 187`。标题命中不表示检索过正文。

#### 限制返回数

共匹配 5 个 Element，指定 `--limit 2`，得到完整排序中的前两项。文本说明 `2 of 5 shown`，JSON 同样给出总数 5、返回数和上限 2，并标明已截断。这与某一处命中只显示片段分别判断。

#### 只有根的 Kind

项目已初始化，只有根的 Kind `hello-project`，没有 Project Root。检索失败，报告模型缺陷，不提示按空模型继续 Explore。
