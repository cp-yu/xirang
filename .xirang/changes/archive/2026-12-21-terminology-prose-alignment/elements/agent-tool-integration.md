---
entity: element-declaration
identity: agent-tool-integration
kind: element
parent: project-tooling-configuration
title: Agent 工具集成选择与维护
definition: Agent 工具集成选择与维护是 CLI 为所选工具安装、刷新与同步生成制品提供元数据的能力。它维护各工具的 Skill 与 Subagent 制品的安装位置、文件格式及阶段调用语法，使生成与更新行为在支持的平台上保持一致。
operation: MODIFIED
---

## MODIFIED Sections

### Section: 声明工具路径元数据

按工具标识取得 [安装位置和格式](element:tool-paths)。支持 Skill 的工具声明项目内的安装位置，支持原生 Subagent 的工具还须声明角色制品的安装位置和格式。不猜测缺失的配置：无法确定 Skill 目录时，报告无法确定该工具的安装目录；不支持 Subagent 的工具跳过角色生成。

### Section: 跨平台路径处理

Windows、macOS 和 Linux 按项目根与工具登记的相对位置定位制品。即使 Windows 与其他平台的路径分隔符不同，生成的目录层级和文件归属也一致。

### Section: 使用显式的工具调用语法

阶段调用提示只介绍全新安装后实际提供的 Skill。按阶段标识从同一条登记信息取得 Skill 名称，不从标题或阶段名猜测。按 [工具调用规则](element:tool-invocation-references) 保留 Codex、Claude Code 和 Pi 的原生语法；包括 OpenCode 在内，没有已确认快捷语法的工具使用具名 Skill。调用语法不代表安装了独立命令文件，也不依赖旧安装留下的文件。

通用文档使用实际 Skill 名称或自然语言请求。安装说明列出实际交付路径，不把旧命令目录列作目标。
