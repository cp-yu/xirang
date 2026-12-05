---
entity: element-declaration
identity: explore
kind: element
parent: intent-first-path
title: Explore
definition: Explore 是 Intent-first Path 的起始阶段。它通过 Design Exploration，基于 Semantic Model 与项目证据澄清用户意图、范围、影响和设计；在探索过程中通过 Design Record 随用户确认记录关键设计，用户的设计确认即授权记录该部分内容。它在适用设计已确认且记录冲突已解决后形成不持久化的 Design Summary，交由 Propose 收成完整 Change；它不写入完整 Change，也不实现项目。
---

## MODIFIED Sections

### Section: 识别语义影响面

Explore SHALL 结合 Semantic Model 的 Elements、Relationships、Element Contracts 与授权项目证据识别影响面。普通探索 SHALL 按明确问题渐进读取：先用 `arch search --limit` 定位候选，再用层级或影响 projection 缩小范围，再查询选定 identity 的完整 Declaration，只有需要判断完整规范语义时才查询完整 Contract。Explore 不得自动读取影响分析返回的全部 Elements Contracts。

- **逐步确定语义范围**

  - 用户意图涉及尚未定位的模型概念
  - Explore 按 `arch search`、`arch outline`/`arch impact`、`arch query`、`arch query --contract` 顺序按需展开
  - 每次扩大读取都回答一个明确的设计问题

- **保留完整语义读取**

  - 选定 Element 的 Definition 或 Contract 影响判断
  - Explore 查询该 stable identity 的完整语义
  - 未加载的 Definition、impact identity、旧摘要或实现证据不得代替该读取

- **全局恢复有明确触发条件**

  - 整体模型理解已丢失、上下文压缩或需要全局结构诊断
  - Explore 使用 `arch outline` 显式展开所需结构，必要时使用无 Contract 的完整 `arch snapshot`
  - snapshot 不是普通探索的默认入口

在已初始化但尚无正式模型的工作区，首次 Explore SHALL 按普通模型查询给出的未建模诊断，基于用户意图与授权项目证据识别拟建范围，按确认即记录，不要求先 Build，也不把空查询说成有效模型。正式模型存在但无效时不得以空基准记录确认。
