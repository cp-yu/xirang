---
operation: MODIFIED
entity: element-declaration
identity: arch-outline
kind: capability-specification
parent: deterministic-operations
title: Arch Outline
definition: Arch Outline 定义 `xirang arch outline` 的确定性模型结构总览能力：它为 Agent 的整体语义认知与遗忘恢复投影全部 Element identities 和 hierarchy、全部 persisted Relationships 及完整 Metamodel Kinds，并只在配置深度内携带完整 Element Definition；它不返回 Element Contracts、实现证据或 Agent 判断，也不维护跨调用状态。
---

## MODIFIED Sections

### Section: Scope and Non-goals

Arch Outline SHALL 只读投影当前 Semantic Model 的完整层级及显式选择的语义展开，供导航与认知恢复。它不返回 Contracts 或 Sections，不读取活动 Change、实现代码或 Git 证据。

### Section: Key Examples

以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

#### 默认完整导航

运行 outline --format json，与 --format=json、--json 相同，在同一个成功结果的 data 中按先序返回全部元素的 identity、kind、title、parent、depth 与计数，`selection` 表明未选择 Definitions、Relationships 与 Metamodel；不含 `children`，Contracts 不出现。文本首行同样回显这些选择。

#### 默认与显式深度

选择 Definitions 且无命令覆盖时，默认加载 depth 0、1、2，深于 2 的节点仍存在但 `definition.state` 为 `not-loaded`；首行回显加载深度 2 与已加载数量。配置值 4 时采用 4；显式 --definition-depth 1 时仅加载 0、1，后续调用默认不变。

#### 零深度

显式深度 0 只加载 Project Root；全部 descendants 保持导航可见，所选 Relationships/Metamodel 完整返回。

#### 非法深度、空模型与读取失败

命令深度 -1 或非整数时失败；已 setup 的空模型返回空层级；现存来源读取失败则报告错误，不返回伪造的空层级。

#### 确定性与跨平台只读

相同模型、配置、选项重复执行，在 text/markdown/json 中保持相同规范内容及确定顺序；Windows/POSIX 定位差异不改变 logical identities，工作区无新文件。

#### 多段 definition 不打断树

`change` 的 definition 有两段。选择 Definitions 时，文本与 markdown 中两段都缩进在 `change` 节点之下，第二段不顶格出现，也不被读作独立节点。
