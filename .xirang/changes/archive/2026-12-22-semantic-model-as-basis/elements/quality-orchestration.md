---
entity: element-declaration
identity: quality-orchestration
kind: element
parent: quality
definition: Quality Orchestration 是 Agent 安排独立审查、委派优化和质量交接的协作协议。它约束委派、等待、结果归属与后续判断；评价方法属于委派指定的角色，操作核验与历史存储属于 CLI。
---

## ADDED Sections

### Section: Key Examples

#### Subagent 未及时返回

- Subagent 在预期时间内没有返回
- Agent 不得将这种情况视为失败
- SHALL 继续等待
- SHALL NOT 在收到结果前进入 payload 校验

#### 用户约定的提醒

- 用户明确要求「十分钟后告诉我」时，Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。

## MODIFIED Sections

### Section: Subagent 超时和等待规则

等待、提醒与终止委派遵循 [Agent](element:agent) 的推进与授权规则，质量指导不另行维护。未收到交付时 SHALL 继续等待，不提前校验交付。记录一份有效意见不等同于整轮完成，缺失或无效意见不能充当独立评价。

## REMOVED Sections

### Section: 语言一致性
