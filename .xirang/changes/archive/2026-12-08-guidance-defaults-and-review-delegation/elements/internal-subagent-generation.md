---
entity: element-declaration
identity: internal-subagent-generation
kind: capability-specification
parent: agent-workbench-projection
title: Internal Subagent Generation
definition: Internal Subagent Generation 是框架内部 Agent 的工具原生制品投影能力，独立承载显式注册、按工具渲染、按角色配置权限、安装更新及用户模型设置保留；覆盖 Reviewer、Optimizer 与 Experimenter，不形成用户工作流，也不承担各角色的任务执行。
---

## MODIFIED Sections

### Section: Business Logic

共享注册 SHALL 显式包含 xirang-reviewer、xirang-optimizer、xirang-experimenter，不按目录/glob/regex 推断成员。模板包含 name、description、prompt，可带 tools、disallowedTools、model、mode、metadata、referenceFiles 等语义字段，工具专属 frontmatter 由适配负责。Experimenter 内容承担实验设计、执行、证据及范围边界。Reviewer 与 Optimizer 制品 SHALL 在生成时内联 common 公共基础，作为各自上下文的公共依据，不包含加载 xirang-common 的指令，也不包含仅主 Agent 使用的阶段路由与用户权限规则；Experimenter 不内联公共基础，其角色内容直接包含所需规则。

工具元数据通过 agentsDir 与 agentFormat 声明支持：Claude、Pi、OpenCode 使用 Markdown，Codex 使用 TOML。制品位于项目根下工具 agentsDir 的 agents/<name>.<ext>，目录/文件名称显式登记，使用平台路径解析；Markdown 扩展名 .md，Codex 为 .toml，TOML 字符串正确转义。

setup/update SHALL 通过共享生成流程交付角色及 workflow skills。模板 model 仅明确且非 inherit 时输出；更新文件有用户非 inherit model 时保留并注入新生成内容，其余受管内容按模板刷新。受管清理按显式名单及文件 ownership/header 证据处理，同名不足以证明所有权。

Reviewer 生成面 SHALL 不设专属工具白名单、Edit/Write 否决或只读沙箱：Claude/Pi 省略限定 tools，OpenCode 允许 edit，Codex 使用与可写 Agent 相同工作区沙箱；实际操作仍受只读角色约束，不得修改项目、Change、Quality、checkpoint 或 Git history。Optimizer/Experimenter 在委托范围内可写。主 Agent 按当前工具能力选择 Reviewer 的调用方式，可以后台调用；通用指导及 Pi 专属制品均不提示或规定 Pi Reviewer 的后台模式。Pi Optimizer 使用前台调用指导。
