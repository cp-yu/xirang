## Why

Semantic Model 表达已确认的项目意图，但目前主要在被修改时才起作用。Explore 中，Agent 常常没有读到已有承诺，就提出方案或向用户提问。例如，`framework-identity` 已规定不必仅因旧用法存在就提供兼容层，Agent 却从未读到它，仍提议兼容旧数据并请用户裁决。

原因有三个：

- **读不到**：`xirang arch outline` 默认只列名称，展开 Definition 后又过长，Agent 会过滤输出，只读到一部分上层 Definition。现行指导也只在遇到新的或不熟悉的概念时才要求查阅模型。
- **看不准**：Element 的 `title` 掩盖了 identity 与概念不符的问题，部分 Definition 开头也没有说明它是什么，读者难以判断应当展开哪个分支。
- **不在模型里**：提示词写作原则等约束产品的长期要求写在项目配置中；指导内容、Agent 行为规则与文件生成规则混在同一批交付 Element 里，同一承诺在多处维护。

只改其中一项效果有限：先让 Agent 可靠地读到模型，把长期要求移入模型才不会使原本必读的规则变得读不到。因此这些改进作为一个整体交付。

## Improvement Goals

### 让模型成为 Explore 的依据

Agent 在 Explore 中先了解项目整体，再沿相关分支和主题检索找到负责的承诺，据此形成和判断方案。方案会改变既有承诺时，指明是哪一条并由用户决定。使用中发现模型缺失、过时或不清楚时说明问题；该 Element 本来就要修改的随之改善，否则由用户决定是否纳入。

### 让模型总览简短可读

`xirang arch outline` 默认只呈现前三层 Element 的 identity 与 Definition，并标明隐藏的后代数量，可按 identity 展开分支，也可显式请求完整层级。

**BREAKING**：

- 默认输出不再包含全部层级，JSON 同样如此。需要完整层级的调用方改用 `--all`。需要 kind 时加 `--metamodel`。JSON 的 `definition` 直接返回正文，不再包含 `state` 和 `text`；调用方改读正文，用 `hiddenDescendants` 判断是否还有后代未显示。
- `--definitions` 与 `--definition-depth` 移除。Definition 默认随输出提供，深度用 `--depth` 指定。

### 让 identity 与 Definition 足以说明 Element

删除 Element Declaration 的 `title` 字段，名称由 Definition 开头写明。息壤自身 7 个名不副实的 identity 一并改名，3 个开头没有写明名称的 Definition 一并补齐。

**BREAKING**：CLI 不再读取或输出 Element 的 `title`。已有文件中的 `title` 原样保留，不影响使用。Definition 开头没有写明名称的项目，可自行补写。`xirang arch search` 的候选和排序也会改变，依赖前几项的调用方须核对结果。

### 让长期设计意图由模型表达

Semantic Model 的定义包含设计原则等需要持续遵守的上层意图。息壤为 LLM 上下文设计内容的原则由 `project.root` 表达。约束产品的要求从项目配置移入模型，配置只保留约束工作过程的要求。

### 理清工作指导、行为规则与交付的归属

新增 `guidance`，负责工作指导传达什么知识、如何组织、何时取得。Agent 的决策、授权与推进规则统一由 `agent` 规定。各交付 Element 只负责生成、安装、更新与校验。

### 范围之外

- 息壤 Semantic Model 顶层维度的重新拆分留给后续 Change。
- 不为其他项目提供 `title` 的迁移步骤或专门诊断。
- 不改变角色权限、交付文件及其路径。工作指导的行为变化只限于 Explore 使用模型、通用的模型读取方法和模型写作要求。

## Impact

- **使用息壤的 Agent**：Explore 中会多读一些模型内容。已有实验中，单次探索的累计 token 明显高于现行方式，换来的是在提出建议前读到相关承诺。
- **程序调用方**：依赖 `arch outline --json` 取得完整层级，或读取 `title` 字段的程序需要调整。
- **使用息壤的项目**：更新后 CLI 不再显示 `title`。Definition 开头没有写明名称的 Element，在输出中只能看到 identity 与 Definition 正文。
- **息壤自身**：Semantic Model、CLI、Agent 工作台、项目配置、文档与测试均受影响。
