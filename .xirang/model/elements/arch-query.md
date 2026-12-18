---
entity: element-declaration
identity: arch-query
kind: capability-specification
parent: deterministic-operations
title: Arch Query
definition: Arch Query 定义 `xirang arch query` 的显式语义读取行为：它接受一个或多个稳定 Element identities，确定性返回这些显式请求对象的完整 Element Declarations，并仅在调用方指定 `--contract` 时附加同一批对象的完整 Element Contracts；它不发现影响范围、不展开 children/refinement 或 semantic relationship adjacency，也不接受派生 FQN。
---

## Specification

### Section: Scope and Non-goals

`arch query` SHALL 只读取得显式指定的 Formal Element 的完整声明及按需请求的自身契约，不发现邻接范围，不根据路径或 FQN 猜测身份。

### Section: Business Logic

`xirang arch query <element-ids...>` SHALL 接受一个或多个稳定 Element identities，去重并按稳定 identity 确定性排序后读取 Formal Semantic Model。

`arch query` SHALL 只为命令行显式请求的稳定 identities 返回完整语义。每个结果 SHALL 包含 `entity: "element"` 与完整 Element Declaration 的 `identity`、`kind`、`title`、`definition` 与 `parent`，以及 `contract` 对象：`required`（Element Kind 是否要求 Contract）、`present`（该 Element 是否实际携带 Contract）、`sectionCount` 与 `included`（本次是否输出 Contract 正文）。`parent` 是规范 Declaration 字段，MUST NOT 作为导航扩展被移除。

两种输出 SHALL 只投影框架语义，不把 `contractFormat` 等用户元数据作为契约属性。`--contract` 时 `included` 为 true，并以 `contract.sections` 从各请求对象自身单元返回实际存在的全部 Sections 及 Acceptance Cases，每项为 `{title, body, acceptanceCases: [{title, body}]}`；未指定时 `included` 为 false，不返回正文。两种呈现取自同一结果，JSON 使用以稳定 identity 为键的 `data.elements`，并以 `data.notIncluded` 列出本命令不返回的 `hierarchy`、`relationships` 与 `references`；不展开 children、refinement、relatedElements、relations 或未请求对象。

文本每个对象以 `# element <identity>` 开头，逐行给出 kind、parent、title 与 definition，多行 definition 缩进成块；`contract:` 一行写明是否要求、是否存在、Section 数与是否已输出（未输出时提示加 `--contract`）；`not included:` 一行指出层级、关系与引用须由 `xirang arch impact` 取得。`--contract` 时以 `### Section:` 与 `#### Acceptance Case:` 呈现正文，与 Contract 源文件写法一致。

### Section: Edge Cases and Exception Handling

任一 identity 不存在或只匹配派生 FQN 时 SHALL 拒绝整个请求，非零退出并指明未知项或要求使用稳定 identity，不返回其他对象的部分结果。不存在时诊断为 `ELEMENT_NOT_FOUND`，以 `scope` 指明该 identity，给出存在的相近 identity，并建议使用 `xirang arch search`。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 通过稳定 identity 查询

- 用户传入一个存在的稳定 identity
- SHALL 输出该 Element 的 identity、kind、title、完整 definition、parent 与 `contract` 的 required、present、sectionCount、included
- canonical output identity SHALL 与输入对应的稳定 identity 一致

#### Acceptance Case: 批量查询稳定排序

- 用户传入多个 identities 且包含重复值
- query SHALL 在一个结果中返回去重后的全部显式 Elements
- collection 与 text blocks SHALL 按稳定 identity 确定性排序

#### Acceptance Case: 输出 element-owned Contract

- 显式请求的 Element 在其单元中携带 Contract 且用户传入 `--contract`
- query SHALL 从该 Element 自身单元返回完整 Sections 与 Acceptance Cases
- MUST NOT 从 metadata、path pattern 或相关 Element 推测 Contract

#### Acceptance Case: 派生 FQN 被拒绝

- 输入匹配当前生成的 FQN 但不是稳定 identity
- 命令 SHALL 非零退出
- SHALL 指示调用方使用 stable identity

#### Acceptance Case: JSON 格式输出

- 用户运行 `xirang arch query element-a element-b --contract --json`
- 输出 SHALL 为有效 JSON，且 `data.elements` SHALL 只包含 `element-a` 与 `element-b`
- 每个 entry SHALL 包含完整 Declaration fields 与 `contract` 对象，`contract.included` 为 true 且 `contract.sections` 含全部 Sections

#### Acceptance Case: JSON 不包含导航 projection

- 用户运行任意 JSON query
- result SHALL NOT 包含 `refinement`、`relatedElements`、`relations` 或 `children`
- SHALL NOT 包含未显式请求 identity 的语义内容

#### Acceptance Case: Element 不存在

- 运行 `xirang arch query missing.element`
- SHALL 报告 `ELEMENT_NOT_FOUND`，指明 `missing.element` 并建议 `xirang arch search`
- exit code SHALL 非零

#### Acceptance Case: 批量请求包含未知 identity

- 批量请求同时包含存在与不存在的 identities
- 整个 command SHALL 非零退出并报告未知 identity
- SHALL NOT 输出看似完整的部分 `elements` result

#### Acceptance Case: 不自动返回导航对象

- 显式请求的 Element 具有 parent、children、refinement descendants 或 semantic Relationships
- query SHALL 只返回该显式 Element 及其规范 `parent` 字段
- SHALL NOT 返回 `children`、`refinement`、`relatedElements`、Relationship adjacency 或未请求 Element 的 Definition

#### Acceptance Case: Contract 只作用于显式 identities

- 用户为多个 identities 传入 `--contract`
- query SHALL 只为这些显式 identities 中携带 Contract 的 Elements 返回完整 Sections 与 Acceptance Cases
- SHALL NOT 向 parent、children、refinement 或 related Elements 广播 Contract

#### Acceptance Case: 未请求 Contract 时只返回存在状态

- 用户省略 `--contract`
- query SHALL 返回 `contract.required`、`contract.present`、`contract.sectionCount` 与 `contract.included: false`
- SHALL NOT 返回 Sections 或 Acceptance Cases；文本提示加 `--contract` 取得正文

#### Acceptance Case: 查询契约策略

Kind 含 `contractFormat: business-specification`，默认与 JSON 都显示契约策略，不显示格式字段；不带 --contract 时均不返回正文。

#### Acceptance Case: 有 Contract 但未请求

某 Element 的 Kind 要求 Contract，且其单元有 4 个 Section。不带 `--contract` 查询时 `contract` 为 `{required: true, present: true, sectionCount: 4, included: false}`，不会被读作没有 Contract。Kind 要求 Contract 但单元尚未编写时为 `present: false`、`sectionCount: 0`。
