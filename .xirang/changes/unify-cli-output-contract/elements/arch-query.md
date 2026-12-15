---
entity: element-declaration
identity: arch-query
operation: MODIFIED
kind: capability-specification
parent: deterministic-operations
title: "Arch Query"
definition: "Arch Query 定义 `xirang arch query` 的显式语义读取行为：它接受一个或多个稳定 Element identities，确定性返回这些显式请求对象的完整 Element Declarations，并仅在调用方指定 `--contract` 时附加同一批对象的完整 Element Contracts；它不发现影响范围、不展开 children/refinement 或 semantic relationship adjacency，也不接受派生 FQN。"
---

## ADDED Sections

### Section: Scope and Non-goals

`arch query` SHALL 只读取得显式指定的 Formal Element 的完整声明及按需请求的自身契约，不发现邻接范围，不根据路径或 FQN 猜测身份。

### Section: Business Logic

`xirang arch query <element-ids...>` SHALL 接受一个或多个稳定 Element identities，去重并按稳定 identity 确定性排序后读取 Formal Semantic Model。

`arch query` SHALL 只为命令行显式请求的稳定 identities 返回完整语义。每个结果 SHALL 包含完整 Element Declaration 的 `identity`、`kind`、`title`、`definition` 与 `parent`，并 SHALL 包含 Element Kind 派生的 contract policy 与 `hasContract`；`parent` 是规范 Declaration 字段，MUST NOT 作为导航扩展被移除。

声明有 `contractFormat` 时，默认与 JSON 均 SHALL 明示其值。`--contract` 只从各请求对象自身单元返回实际存在的全部 Sections 及 Acceptance Cases；未指定不返回正文。两种呈现取自同一结果，JSON 使用以稳定 identity 为键的 `data.elements`，不展开 children、refinement、relatedElements、relations 或未请求对象。

### Section: Edge Cases and Exception Handling

任一 identity 不存在或只匹配派生 FQN 时 SHALL 拒绝整个请求，非零退出并指明未知项或要求使用稳定 identity，不返回其他对象的部分结果。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 通过稳定 identity 查询

- 用户传入一个存在的稳定 identity
- SHALL 输出该 Element 的 identity、kind、title、完整 definition、parent、contract policy 与 hasContract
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
- 每个 entry SHALL 包含完整 Declaration fields、contract policy、hasContract 与适用的 sections

#### Acceptance Case: JSON 不包含导航 projection

- 用户运行任意 JSON query
- result SHALL NOT 包含 `refinement`、`relatedElements`、`relations` 或 `children`
- SHALL NOT 包含未显式请求 identity 的语义内容

#### Acceptance Case: Element 不存在

- 运行 `xirang arch query missing.element`
- SHALL 输出 `Element not found: missing.element`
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
- query SHALL 返回 contract policy 与 `hasContract`
- SHALL NOT 返回 Sections 或 Acceptance Cases

#### Acceptance Case: 直接选择适用的写作规则

查询 Kind 声明 `contractFormat: business-specification` 的 Element，不带 --contract。默认输出可直接辨认该格式，`data.elements` 相应项也保留该值；两种模式都不附带正文。

## REMOVED Sections

### Section: arch query 命令 SHALL 查询 Element 详情

### Section: arch query SHALL 支持 --json 输出

### Section: arch query SHALL 处理不存在的 element

### Section: arch query SHALL 限定显式读取边界
