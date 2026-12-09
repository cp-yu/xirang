---
entity: element-declaration
identity: authoring-conventions
kind: element
parent: references-home
title: 共享语义写作指导
definition: 共享语义写作指导是息壤 Declaration、Contract、Change 与相关交互表达的写作契约。它独立承载抽象层级完整性、目标状态表达、Section 身份与自由载体、规范标记、制品职责分工及精简规则，并由业务规格标准进一步细化专用格式；生成路径与加载入口由共享 Reference 交付负责。
---

## MODIFIED Sections

### Section: 模型演进中的目标表达

模型发生变化时，Agent SHALL 在目标模型上下文中联合审视受影响 Elements 的 Declaration 与 Contract，按需修订，使语义一致，并在各自抽象层级表达完整、合适的语义，避免重复。该要求覆盖持续开发中的增长、精化、重构和精简，不仅适用于新增功能，也不以有限场景清单限制适用范围。

内容 MAY 在适当的抽象层级间迁移、改写，Sections MAY 调整、拆分、合并或消失；原文、Section 数量或位置保持不变不是语义保持的判据。增加子 Element 本身不减少父级职责：父 Contract 仍须独立表达本层完整承诺，子级进一步精化，不要求逐项复制子级细节。声明、Contract 和关系须在同一目标模型中联合判断。

Element 或 Section 消失时 SHALL 判断其承载的语义是被适当位置保留，还是确实移除；实现重构或文件删除不自动授权取消业务承诺。真正改变已确认承诺时遵循当前工作流的用户决策规则。

变更迁移、收归、替换或删除一项要求时，Agent SHALL 借助 Relationships 与可用的搜索工具查找当前仍陈述旧要求的 Contract，并一并修订。变更新增或修改的 Contract 建立或取消与另一 Element 的联系时，SHALL 增加或移除对应 Relationship。

Agent SHALL 在变更触及之处保持模型最新：其 Declaration、Contract 与 Relationship 可能已随项目演进而过时或不完整。已确认意图能确定修正方式的直接修正，并在审阅时披露；其余交用户决定本次纳入或延后，不静默修改，也不静默忽略。

- **增长后形成父子**：起初一个 Element 足以讲清楚的内容，随开发需要父子 Elements 表达；细节可以移入子级，父级原 Section 可以改写或重新组织，但父级仍独立表达其本层保证。
- **重构后精简**：重构后某些 Element 或 Section 不再存在，内容更精简；仍有效的承诺由目标模型中的适当位置完整承载，不能仅因节点消失就认定承诺已取消。
- **去重时保留精化**：父级表达整体保证、子级表达具体条件与实现该保证的行为；两层必要语义均保留，同层没有换措辞重复同一条规则。
- **无关内容**：调整一个 Element 的内容归属时，仅检查和修改其实际影响范围，不顺带润色其他 Elements。

### Section: Key Acceptance Cases

撰写者 SHALL 区分实现取舍与规范承诺，保留可判定的行为。

#### Acceptance Case: 实现方案排除的归属

pi-native-markdown-preview 的“自研 HTTP 预览服务”是实现方案排除，应放 design.md，放入该 Element Contract 的 Scope and Non-goals 属于错误路由。

#### Acceptance Case: 精简不得丢失可观察结果

“系统 MUST 对提交的来源版本进行严格校验，以确保更新始终基于最新记录，避免过期操作对现有内容造成覆盖。”可精简为“来源版本过期时，MUST 拒绝更新，记录保持不变。”

#### Acceptance Case: 迁移职责后查找仍陈述旧要求的 Contract

失败后的增量复审改由 Reviewer 自行重读失败提交到 HEAD 的差异。起草时，Agent 除修改 `quality-orchestration` 中该流程的 Section 外，还查到 `agent-prompt-guidance` 未改动的 Section「修正审查 reference」与 `references-home` 的 Business Logic 仍要求协调者在续用消息里交代检查方法，一并修订为：协调者只发送失败 findings 与所在提交，Reviewer 自行重读差异并判断修正结果。首次送审前，目标模型中不再同时存在两份相反的要求。
