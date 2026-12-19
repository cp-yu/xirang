---
entity: element-declaration
identity: arch-search
kind: capability-specification
parent: deterministic-operations
title: Arch Search
definition: Arch Search 定义 `xirang arch search` 的确定性文本检索行为：只读 Formal Semantic Model，在 Element identity、title、definition 与其单一 Contract 的 Section 标题中执行确定性检索，使用稳定匹配优先级并返回可解释的统一结果。
---

## MODIFIED Sections

### Section: Key Examples

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### 检索 Element declaration 与 owned Contract

- query 出现在某 Element title 和 owned Contract 的 Section 标题中
- 结果 SHALL 返回该 Element 一次
- SHALL 分别记录 title 与 Section 标题的 match evidence

#### 不读取 Change 或代码

- 项目同时存在 active Change 与实现文件
- `arch search` SHALL 仅从 Formal Semantic Model 构建结果
- SHALL NOT 返回 Change、文件 symbol、import 或 call evidence

#### exact identity 优先于文本命中

- 一个 Element 的 identity exact match query，另一个 Element 仅在 definition 中包含 query
- exact identity match SHALL 排在 definition match 之前

#### 同级结果稳定排序

- 多个 Elements 以相同字段等级命中 query
- 结果 SHALL 按稳定 identity 升序排列
- repeated execution SHALL 返回相同顺序

#### Section 标题命中

- query 出现在某 Element 的 owned Contract Section 标题中（而非 title、definition）
- 结果 SHALL 返回该宿主 Element 一次
- match evidence SHALL 标记 `section` 字段并包含命中文本
- 该命中 SHALL 排在 definition 命中之后、按稳定 identity 排序

#### CLI 不推断同义词

- query 与模型文本没有字面匹配但可能具有相近含义
- 命令 SHALL 返回空 `matches`
- SHALL NOT 生成 semantic similarity score

#### JSON 输出保留有限 match evidence

- 用户执行 `xirang arch search "Impact" --json`
- stdout SHALL 为可解析 JSON
- 每个结果 SHALL 返回 rank、identity、kind、title、parent 与 hits，`data.result` 给出 total、returned、limit、truncated
- 默认结果 SHALL NOT 携带完整 Definition 或 Sections

#### limit 在排序后生效

- 完整结果包含 5 个已排序 matches 且用户传入 `--limit 2`
- 命令 SHALL 返回完整排序结果的前两项
- 文本写明 `2 of 5 shown`，JSON 的 `result` 为 `{total: 5, returned: 2, limit: 2, truncated: true}`
- SHALL NOT 改变匹配分数或排序规则

#### 无匹配正常返回

- 有效 Formal 中没有任何 Element 字段或宿主 Element 的 Contract 文本命中 query
- 命令 SHALL exit code `0`
- JSON 输出 SHALL 包含空 `data.matches` 数组

#### 按候选 identity 获取完整语义

- 用户从 search 结果选定一个 identity
- `arch query <identity> --json` 返回其完整 Declaration
- 需要 Contract 时使用 `--contract` 返回完整 Contract

#### 空起点与损坏来源

- 已 setup 且尚无语义内容：搜索 SHALL 成功返回空 `matches`，并指出可从授权项目证据继续 Explore，无须先 Build。若只有根 Kind `hello-project` 而无根 Element，则报告模型缺陷，不给首建途径。

#### 搜索不产生项目文件

- `arch search` 成功或返回空结果
- 项目工作区 SHALL 不新增或修改任何文件

#### Windows 上命中 Contract Section 标题

- 在 Windows 上搜索命中某 Element 的 owned Contract Section 标题
- CLI SHALL 从模型 IR 返回该 Element 的稳定 identity 与字段级 evidence
- 不构造或依赖文件路径，输出 SHALL 与 Unix 平台一致

#### 派生名称不是检索字段

输入只等于派生 FQN，未命中稳定 identity、标题、定义或 Section 标题。查询成功，`data.matches` 为空。

#### 截取的定义片段

查询命中一个 187 字符 definition 的中部，返回的片段只含命中附近内容：该 hit 为 `field: definition`、`match: substring`、`truncated: true`、`totalChars: 187`，文本注明这是片段及原长。title 同时精确命中时只出现一条 `match: exact` 的 title 命中。
