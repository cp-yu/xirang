---
entity: element-declaration
identity: internal-subagent-generation
kind: capability-specification
parent: agent-workbench-projection
title: Internal Subagent Generation
definition: Internal Subagent Generation 是框架内部 Agent 的工具原生制品投影能力，独立承载显式注册、按工具渲染、按角色配置权限、安装更新及用户模型设置保留；覆盖 Reviewer、Optimizer 与 Experimenter，不形成用户工作流，也不承担各角色的任务执行。
---

## Specification

### Section: Scope and Non-goals

内部 Agent 制品交付 SHALL 为 Reviewer、Optimizer、Experimenter 生成工具原生角色文件，维护角色内容、权限表达、安装路径及用户模型设置。内部角色不注册为用户工作流，制品生成不执行其受托任务。

### Section: Business Logic

共享注册 SHALL 显式包含 xirang-reviewer、xirang-optimizer、xirang-experimenter，不按目录/glob/regex 推断成员。模板包含 name、description、prompt，可带 tools、disallowedTools、model、mode、metadata、referenceFiles 等语义字段，工具专属 frontmatter 由适配负责。Experimenter 内容承担实验设计、执行、证据及范围边界。Reviewer 与 Optimizer 制品 SHALL 在生成时内联 common 公共基础，作为各自上下文的公共依据，不包含加载 xirang-common 的指令，也不包含仅主 Agent 使用的阶段路由与用户权限规则；Experimenter 不内联公共基础，其角色内容直接包含所需规则。

工具元数据通过 agentsDir 与 agentFormat 声明支持：Claude、Pi、OpenCode 使用 Markdown，Codex 使用 TOML。制品位于项目根下工具 agentsDir 的 agents/<name>.<ext>，目录/文件名称显式登记，使用平台路径解析；Markdown 扩展名 .md，Codex 为 .toml，TOML 字符串正确转义。

setup/update SHALL 通过共享生成流程交付角色及 workflow skills。模板 model 仅明确且非 inherit 时输出；更新文件有用户非 inherit model 时，按对应格式解析并将原值注入新生成内容，以重新解析后值相等为准，保留控制字符与美元符号的个数，其余受管内容按模板刷新。受管清理按显式名单及文件 ownership/header 证据处理，同名不足以证明所有权。

Reviewer 生成面 SHALL 不设专属工具白名单、Edit/Write 否决或只读沙箱：Claude/Pi 省略限定 tools，OpenCode 允许 edit，Codex 使用与可写 Agent 相同工作区沙箱；实际操作仍受角色约束，Reviewer 只写本次 Exchange 内的意见和自己的工作资料，不修改项目、Change、Quality 或 Git 历史。Optimizer 在改进委派内可改实现、测试并提交保留改进；只读委派仅写本次 Exchange 中的交付与工作资料。Experimenter 在实验范围内可写。主 Agent 按当前工具能力选择 Reviewer 的调用方式，可以后台调用；通用指导及 Pi 专属制品均不提示或规定 Pi Reviewer 的后台模式。Pi Optimizer 使用前台调用指导。

三种角色 SHALL 共用受托职责片段：依据整体目标调查，行动限于受托角色与范围，职责外有价值的发现交回主 Agent 并继续不受影响的工作。各自取得本角色 hook，保留本角色交付协议。Reviewer 和 Optimizer 的角色描述列明新委派所需的原始项目根、Change 名及委派编号。Reviewer 描述还指明按需提供补充背景；Optimizer 的新委派只传这三项，接续中断的原委派时另明示恢复。两者各自在执行前通过 CLI 取得对应上下文，将原件写入本次 Exchange，返回位置和简短摘要。生成器分别投影与导入格式相符的 Review 或 OPT 交付 schema；工具专用调用方式不改变字段含义和权限。

### Section: Edge Cases and Exception Handling

未声明 agentsDir 的工具 SHALL 不生成角色制品，但不阻塞 Project Build 的 Candidate 工作。既有或模板 model 为 inherit 时不作为显式模型字段输出；首次生成未指定 model 时省略。用户同名非受管文件 SHALL 保留，不因名称匹配被清理或覆盖。跨平台定位不得依赖固定斜杠；角色工具可用不构成角色写入授权。

有明确受管依据的旧版、仅剩受管头或正文截断的角色制品 SHALL 可恢复。Codex 末尾生成字段写入中断而前置设置可解析时，保留完整设置中的自选模型并恢复正文；前置用户设置损坏时普通和强制更新均拒绝猜测或覆盖该文件。

### Section: Key Acceptance Cases

以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

#### Acceptance Case: 四种工具格式

Claude/Pi/OpenCode 的三个角色为 Markdown .md；Codex 对应为 TOML .toml，路径均在各自项目工具 agents 目录，Windows/POSIX 定位同一逻辑目标。

#### Acceptance Case: 保留用户模型

既有 xirang-reviewer Markdown 含用户 model，update 保留它；Codex xirang-reviewer.toml 中 model = "gpt-5" 更新后仍为 gpt-5，其余受管内容刷新。

#### Acceptance Case: inherit 与首次生成

model 为 inherit 的覆盖不保留为显式字段；首次生成模板无 model 时输出不含 model。

#### Acceptance Case: 权限与受管边界

Reviewer 可用环境工具但指导保持只读；用户创建同名且无受管标记的文件，setup/update 保留原样。

#### Acceptance Case: 无内部 Agent 支持

当前工具没有 agentsDir，不生成角色文件；Build 仍可通过 Candidate 编写、校验、确认与提升完成。

#### Acceptance Case: 角色制品自带公共基础

四种工具格式生成的 xirang-reviewer 与 xirang-optimizer（含 Codex TOML）都包含公共基础正文且字符串转义正确，不出现加载 xirang-common 或 `../skills/xirang-common/SKILL.md` 的指令；xirang-experimenter 不包含公共基础。

#### Acceptance Case: 四工具独立委派与接续

在四种工具的新委派入口，Reviewer 与 Optimizer 分别只需原始项目根、demo 和委派编号。Reviewer 可另获与本次审查相关的背景，仍从 Review Context 取得审查对象并独立核实。Optimizer 从 Opt Context 取得授权。主 Agent 请另一位 Optimizer 接续未交付的 OPT 7，说明进展与下一步，接手者沿用 7 核实现场；相同现场不改变普通首次启动的条件。各角色交付形状与相应导入入口一致。

#### Acceptance Case: 职责外发现仍有交接

三个角色均可为履职追查共享依赖。Reviewer 可提示不影响正确性的结构问题，Optimizer 可报告原实现的缺陷，Experimenter 可说明更优方案的实验证据；三者均交给主 Agent 决定后续，不据此改变获授权的任务。

#### Acceptance Case: 工具允许写入不等于角色获准

受托者能调用编辑和 Git 工具。Reviewer 可交付本次意见，不能修改任务；只读 Optimizer 交付检查结果而不改实现，受托改进时自行验证并按项目指导分项提交。

#### Acceptance Case: 模型值的八种编码

Codex TOML 的 `model = 'gpt-5'`、`model = "gpt-\u0035"`、`"model" = "gpt-\U00000035"` 以及下列首行以换行结束的多行基本字符串，刷新后均解码为 `gpt-5`：

```toml
model = """
gpt-5"""
```

Codex 的 `model = "vendor/model$$$$preview"` 与 Pi 的 `model: "vendor/model$$$$preview"` 均保留四个美元符；Codex 的 `model = "vendor/model\b\u007f"`、Pi 的 `model: "vendor/model\b\u0000"` 分别保留退格与 DEL、退格与 NUL，不变成字面转义串。

#### Acceptance Case: 生成中断与设置损坏

Codex 受管文件前部模型设置完整，末尾生成字段在部分字段名、起始引号、部分 CRLF 正文或部分结束符处截断，更新恢复正文且保留已有模型，原本没有自选模型时不凭截断内容补出设置。若用户模型的引号本身未闭合，两种更新均失败，文件原样保留。
