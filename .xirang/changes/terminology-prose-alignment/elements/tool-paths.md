---
entity: element-declaration
identity: tool-paths
kind: element
parent: agent-tool-integration
title: Tool Paths
definition: Tool Paths 定义各工具在项目内安装 Skill 和原生 Subagent 制品的位置、适用格式及跨平台定位规则。
operation: MODIFIED
---

## ADDED Sections

### Section: 项目内的 Skill 安装位置

支持 Agent Skills 的工具须登记项目内的基础目录。Skill 安装在对应基础目录的 `skills/` 下。Claude Code、Cursor、Windsurf 和 Codex 的基础目录分别为 `.claude`、`.cursor`、`.windsurf` 和 `.codex`。无法确定所选工具的 Skill 目录时，该工具的 Skill 生成失败并说明问题，不回退到全局目录。

阶段入口仅通过 Skill 交付。工具元数据不将基于适配器的命令生成列为可用能力。未声明时不通过回退、注册表查找或模式匹配推断命令支持。Codex 与其他工具遵循相同规则，不为它设置命令生成分支。

### Section: 原生 Subagent 的位置与格式

支持原生 Subagent 的工具须登记安装位置和文件格式。角色文件位于项目根下对应基础目录的 `agents/<name>.<ext>`。Claude Code、Pi 和 OpenCode 分别使用 `.claude`、`.pi` 和 `.opencode` 下的 Markdown 文件（`.md`）；Codex 使用 `.codex` 下的 TOML 文件（`.toml`）。未登记角色安装位置的工具跳过此项，不写角色制品，不因此报错。

### Section: Key Examples

#### 区分 Skill 与角色

Claude Code 将 Skill 安装到 `<projectRoot>/.claude/skills/`，Reviewer 则写入 `<projectRoot>/.claude/agents/xirang-reviewer.md`，不写入 `.claude/skills/xirang-reviewer/`。

#### Windows 与其他平台的 Codex 安装

Windows 上即使项目根使用反斜杠，Skill 仍位于该项目的 `.codex/skills/`，Reviewer 和 Optimizer 分别位于 `.codex/agents/xirang-reviewer.toml` 和 `.codex/agents/xirang-optimizer.toml`。macOS 和 Linux 上相对位置及格式相同。

## MODIFIED Sections

### Section: 跨平台路径处理

在 Windows、macOS 和 Linux 上按各平台的路径规则将登记位置解析到同一项目内的对应目录。实际路径不依赖固定分隔符。Codex 的 Skill 与角色均只安装在本项目，不指向全局提示词或角色目录。

## REMOVED Sections

### Section: AIToolOption skillsDir field

### Section: Path configuration for supported tools

### Section: AIToolOption agentsDir 与 agentFormat 字段

### Section: 显式的 command-generation 支持元数据

### Section: Codex skill 路径保持项目本地化
