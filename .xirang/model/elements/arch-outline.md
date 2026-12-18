---
entity: element-declaration
identity: arch-outline
kind: capability-specification
parent: deterministic-operations
title: Arch Outline
definition: Arch Outline 定义 `xirang arch outline` 的确定性模型结构总览能力：它为 Agent 的整体语义认知与遗忘恢复投影全部 Element identities 和 hierarchy、全部 persisted Relationships 及完整 Metamodel Kinds，并只在配置深度内携带完整 Element Definition；它不返回 Authored Views、Element Contracts、实现证据或 Agent 判断，也不维护跨调用状态。
---

## Specification

### Section: Scope and Non-goals

Arch Outline SHALL 只读投影当前 Formal Semantic Model 的完整层级及显式选择的语义展开，供导航与认知恢复。它不返回 Authored Views、Contracts、Sections 或 Acceptance Cases，不读取活动 Change、实现代码或 Git 证据。

### Section: Business Logic

默认输出 SHALL 包含全部 Elements 的 identity、kind、title、parent、depth 与规模计数，不返回 Relationships、Metamodel 或 Definitions。显式选择关系或元模型时返回全部持久 Relationships 及完整 Element/Relationship Kind 声明；关系保持 canonical source、kind、target。任何 projection 选择都不裁剪 hierarchy，展开的规范内容不摘要或截断。

Definition projection SHALL 使用有效 architecture.outline.definitionDepth，默认 2；Project Root depth 为 0。显式 --definition-depth 为当前调用选择并覆盖深度，不改项目配置。深度内返回完整 definition，深处标明未加载。该配置不控制浏览器展开。

每次输出 SHALL 先回显本次选择：元素数、Definitions 是否选择及实际加载深度与已加载数量、Relationships 与 Metamodel 是否选择。JSON 的 `data` 为 `{selection, elements, relationships?, metamodel?, counts}`：

- `elements` 按层级先序排列，每项含 `identity`、`kind`、`title`、`parent` 与 `depth`；不含 `children`，子元素由 `parent` 与先序位置确定。
- 选择 Definitions 时每项含 `definition: {state, text?}`，`state` 取 `loaded` 或 `not-loaded`，只有 `loaded` 带 `text`。
- `relationships` 每项为 `{source, kind, target}`；`metamodel` 含完整 Element Kinds 与 Relationship Kinds。

文本与 markdown 以 `- <identity> [<kind>] "<title>"` 逐层缩进呈现树；已加载的 definition 作为缩进块紧随节点，多行内容保持在块内，不破坏树结构；未加载时注明原因（如所在深度超过加载深度）。Relationships 一行一条 `source --kind--> target`；Metamodel 按 Kind 分块列出字段与正文，不内嵌 JSON。

--format SHALL 支持 text、markdown、json，默认为 text；三者从同一 canonical result 生成；`--format json`、`--format=json` 与 `--json` 在 `data` 提供相同投影。模型、配置和参数不变时集合与顺序确定。每次调用重新读取当前模型和配置，不创建 cache、fingerprint、session state、report 或项目文件；Windows、macOS、Linux 的身份及排序语义一致。

### Section: Edge Cases and Exception Handling

非法 --definition-depth（负数或非整数）SHALL 非零退出并说明合法值，不静默替换为默认。配置字段非法时按项目配置普通读取规则告警并回退 2。已初始化且无语义内容时 SHALL 成功返回空层级与零计数，并以 info 诊断 `MODEL_EMPTY` 说明模型为空；无工作区、来源不安全、不可读或内容无效时 SHALL 非零退出并报告实际错误。depth 0 是合法值，仅加载 Project Root Definition，全部 descendants 仍可发现，其他展开按各自选项返回。

### Section: Key Acceptance Cases

以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

#### Acceptance Case: 默认完整导航

运行 outline --format json，与 --format=json、--json 相同，在同一个成功结果的 data 中按先序返回全部元素的 identity、kind、title、parent、depth 与计数，`selection` 表明未选择 Definitions、Relationships 与 Metamodel；不含 `children`，Contracts 和 Views 不出现。文本首行同样回显这些选择。

#### Acceptance Case: 默认与显式深度

选择 Definitions 且无命令覆盖时，默认加载 depth 0、1、2，深于 2 的节点仍存在但 `definition.state` 为 `not-loaded`；首行回显加载深度 2 与已加载数量。配置值 4 时采用 4；显式 --definition-depth 1 时仅加载 0、1，后续调用默认不变。

#### Acceptance Case: 零深度

显式深度 0 只加载 Project Root；全部 descendants 保持导航可见，所选 Relationships/Metamodel 完整返回。

#### Acceptance Case: 非法深度、空模型与读取失败

命令深度 -1 或非整数时失败；已 setup 的空模型返回空层级；现存来源读取失败则报告错误，不返回伪造的空层级。

#### Acceptance Case: 确定性与跨平台只读

相同模型、配置、选项重复执行，在 text/markdown/json 中保持相同规范内容及确定顺序；Windows/POSIX 定位差异不改变 logical identities，工作区无新文件。

#### Acceptance Case: 多段 definition 不打断树

`change` 的 definition 有两段。选择 Definitions 时，文本与 markdown 中两段都缩进在 `change` 节点之下，第二段不顶格出现，也不被读作独立节点。
