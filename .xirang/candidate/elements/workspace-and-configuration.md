---
entity: element-declaration
identity: workspace-and-configuration
kind: capability
parent: project.root
definition: "工作区与配置是息壤建立和维护项目及工具环境的能力。工作区保存项目内容，项目配置表达本项目的设置和偏好，全局配置与命令补全服务于用户的工具环境。所选 Agent 工具通过 Agent 工作台取得适用于本项目的工作指导。环境就绪与项目是否已经建模是两件事。"
---

## Contract

### Section: 建立可用的项目环境

用户通过 `xirang setup` 建立[工作区](element:workspace)。只需选择工具，就能取得项目配置和相应的 [Agent 工作台](element:agent-workbench)。安装保留已有的用户内容，不要求用户定义项目，也不生成任何模型内容。安装后，可以通过 [Build](element:semantic-model-build) 或交付 [Change](element:change) 建立 current Semantic Model。

CLI 负责使工作环境与配置一致。需要裁决的设计事项由[用户](element:user)决定，编写 Candidate 和实现项目由 Agent 与它委派的 Subagent 按各自的职责和授权承担。

### Section: 区分配置的作用域

`AGENTS.md` 承载普遍约定，[项目配置](element:project-config)承载当前项目的基础设置和作用范围明确的偏好。用户的工具设置由[全局配置](element:global-config)单独管理。

从安装引导、命令帮助、`xirang config` 和项目的 YAML 都能了解可配置的内容。[项目配置的命令](element:config-command)中，`xirang config project` 返回有效值，`xirang config check` 只读校验并详细说明有效性、取值来源、适用范围和发现的问题。

字段的定义、说明和默认值在安装、查询与实际使用时一致。例如，`architecture.outline.definitionDepth` 是非负整数，决定[模型总览](element:arch-outline)的默认深度。总览的 `--depth` 只覆盖本次调用，不改变项目配置或以后查询到的有效值。

### Section: 让工作指导与配置一致

所选工具都能使用公共入口 `xirang-common`（下称 `common`）、六个 stage skill、工具支持的 Subagent 制品和适用的[共享 Reference](element:shared-references)。从 `common` 用自然语言选择阶段和直接进入阶段，都能按[工作指导](element:guidance)补齐和复用所需内容。同步只增删改明确登记的受管内容，保留用户自己的分解方法、skill 和未登记的内容。

框架为模型写作、Decision Record 和默认分解方法提供[工作指导](element:guidance)，每条完整规则只有一个来源。同步后，各工具的引用都指向同一版本的可读正文。Build、Explore、Propose 和 Snack 按工作需要读取，不依赖用户级的 `problem-framing` skill。

Agent 按 `common` 的指引取得项目共同背景 `context`。配置说明、查询、校验、Agent 工作台和 `.xirang/hooks.md` 共用同一张[挂接点表](element:extensions)。[Agent 工作台](element:agent-workbench)在各显式读取位置提供指令。共同背景和[各挂接点的追加指导](element:project-config)分别生效。挂接点没有内容时仍使用内置指导。

### Section: 修改配置的授权与保护

Agent 在需要修改配置时才读取修改指导，不自动保存 LLM 的建议。经用户授权修改后，重新读取并核实结果。

只有 [`xirang setup`](element:workspace) 创建项目配置。单纯刷新 Agent 工作台不改写已有配置。查询、校验和更新都不恢复缺失的项目配置，也不修复损坏的文件。项目配置不能解析或含有不兼容字段时，原样保留并按[格式诊断](element:results-and-diagnostics)说明如何处理，不静默改用默认值。项目配置的错误和相应警告直接引导 Agent 就未决定的处理方式询问用户，由用户或经授权的 Agent 处理。

缺少必要的工具选择、迁移确认或重置确认时，不替用户选择，也不执行相应操作。

### Section: Key Examples

#### 查询与总览采用同一个深度

`architecture.outline.definitionDepth` 设为 4，查询得到 4，总览也默认显示到深度 4。缺少该字段时，两者都用 2。值非法时，普通读取告警并回退到 2，其他合法配置仍可用；`xirang config check` 则报告错误。

#### 关闭扩展后仍可按阶段取得项目要求

项目关闭所有扩展，只配置了 `hooks["explore.before"]`。运行 `xirang update` 后，Explore 和 Apply 入口各有自己的读取指令。Explore 取得该要求，Apply 读到空结果，按内置指导工作，不沿用 Explore 的要求。配置查询和校验都表明该要求只适用于 `explore.before`。
