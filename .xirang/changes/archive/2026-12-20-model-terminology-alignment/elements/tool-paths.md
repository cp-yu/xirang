---
operation: MODIFIED
entity: element-declaration
identity: tool-paths
kind: element
parent: agent-tool-integration
title: Tool Paths
definition: Tool Paths 定义 Agent 工具路径元数据：`AIToolOption` 的 `skillsDir`、`agentsDir` 与 `agentFormat` 字段，skill 与 Subagent 制品的写入路径规则与跨平台路径处理。
---

## MODIFIED Sections

### Section: AIToolOption agentsDir 与 agentFormat 字段

`AIToolOption` 接口 SHALL 包含可选字段 `agentsDir` 与 `agentFormat`，用于声明该工具是否支持原生 Subagent 制品及其格式。Subagent 制品写入路径 SHALL 为 `path.join(projectRoot, agentsDir, 'agents', '<name>.<ext>')`。

- **Claude Code 声明 Markdown 格式的 Subagent 制品**

  - 查找 `claude` 工具
  - `agentsDir` SHALL 为 `.claude`
  - `agentFormat` SHALL 为 `'markdown'`

- **Codex 声明 TOML 格式的 Subagent 制品**

  - 查找 `codex` 工具
  - `agentsDir` SHALL 为 `.codex`
  - `agentFormat` SHALL 为 `'toml'`

- **未声明 agentsDir 的工具不生成 Subagent 制品**

  - 某工具未声明 `agentsDir`
  - Subagent 制品生成 SHALL 跳过该工具
  - SHALL NOT 抛出异常

- **接口包含 agentsDir 与 agentFormat 字段**
  - 某工具 entry 在 `AI_TOOLS` 中声明支持原生 Subagent 制品
  - 该 entry SHALL 包含 `agentsDir` 字段，指定项目本地基础目录（如 `.claude`）
  - SHALL 包含 `agentFormat` 字段，取值为 `'markdown'` 或 `'toml'`

- **Codex Subagent 制品路径遵循工具原生规范**
  - 为 Codex 生成 `xirang-reviewer` Subagent 制品
  - 系统 SHALL 将其写入 `<projectRoot>/.codex/agents/xirang-reviewer.toml`
  - SHALL NOT 指向任何全局 Codex 的角色目录
  - 路径构造 SHALL 使用 `path.join()`

- **Pi 与 OpenCode 声明 Markdown 格式的 Subagent 制品**
  - 查找 `pi` 与 `opencode` 工具
  - `pi` 的 `agentsDir` SHALL 为 `.pi`，`agentFormat` SHALL 为 `'markdown'`
  - `opencode` 的 `agentsDir` SHALL 为 `.opencode`，`agentFormat` SHALL 为 `'markdown'`

- **Claude Subagent 制品路径写入 agents 子目录**
  - 为 Claude Code 生成 `xirang-reviewer` Subagent 制品
  - 系统 SHALL 将其写入 `<projectRoot>/.claude/agents/xirang-reviewer.md`
  - SHALL NOT 写入 `<projectRoot>/.claude/skills/xirang-reviewer/`

- **未声明 agentsDir 的工具不生成 Subagent 制品（subagent-generation）**
  - 某 `AIToolOption` 未声明 `agentsDir`
  - `ArtifactSyncEngine` SHALL NOT 为该工具写入任何 Subagent 制品
  - SHALL NOT 抛出异常

### Section: 跨平台路径处理

系统 SHALL 在所有支持平台上使用 `path.join()` 或 `path.resolve()` 构造路径，不硬编码路径分隔符。

- **Path construction on Windows**

  - 在 Windows 上构造 skills 或 agents 路径
  - 系统 SHALL 使用 `path.join()`
  - SHALL NOT hardcode forward slashes

- **Path construction on Unix**
  - constructing skill paths on macOS or Linux
  - the system SHALL use `path.join()` for consistency

- **Windows 路径构造一致**
  - 在 Windows 上构造 Subagent 制品路径
  - `agentsDir` 为 `.codex`，`agentFormat` 为 `toml`，`name` 为 `xirang-optimizer`
  - 路径 SHALL 为 `path.join(projectRoot, '.codex', 'agents', 'xirang-optimizer.toml')`
  - SHALL 使用 `path.join()` 而非硬编码正斜杠
