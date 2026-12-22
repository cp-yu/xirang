---
operation: MODIFIED
entity: element-declaration
identity: project-config-management
kind: capability
parent: project-tooling-configuration
definition: 配置管理是息壤对项目配置和全局工具配置的统一管理能力。它按作用域区分两类配置，提供发现、读取、校验、有效值与默认值，并管理项目配置的格式检查与内容保护；项目配置表达项目背景、操作策略与约束工作过程的要求，约束产品的长期要求由 Semantic Model 表达；全局配置保存工具级设置，Agent 承担用户授权判断与语义执行。
---

## MODIFIED Sections

### Section: Scope and Non-goals

配置管理 SHALL 管理项目配置与全局工具设置的独立作用域，提供配置发现、有效值、校验和项目配置格式诊断。AGENTS.md 承载普遍约定，项目配置承载可解析操作策略和有明确消费范围的工作过程要求，约束产品的长期要求归 [Semantic Model](element:semantic-model)；项目偏好仅在当前项目持久化，不提供跨项目个人偏好或平行通用提示词系统。用户授权判断及自然语言要求的实际执行由 Agent 承担。
