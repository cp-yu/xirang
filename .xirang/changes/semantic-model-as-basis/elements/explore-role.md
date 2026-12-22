---
entity: element-declaration
identity: explore-role
kind: element
parent: agent
definition: Explore Role 是 Agent 借助 Semantic Model、CLI 与项目证据探索设计时承担的角色。它经 CLI 记录用户确认，交付独立探索的 Design Summary 或返回探索的问题结论，不修改 Change 制品或项目实现。
---

## MODIFIED Sections

### Section: 按需读取并恢复当前语义

Explore Role SHALL 按 [Explore](element:explore) 的要求以 Semantic Model 为设计依据，围绕当前设计问题渐进读取：先了解整体，再找到负责的 Element，需要判断规范承诺时读取其完整 Contract。Explore SHALL 复用当前阶段内仍有效的读取结果；不得将普通讨论或每次局部记录更新变成完整读取仪式。

当上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Explore SHALL 重新建立完整记录、状态与受影响模型语义依据。未重新读取的 Definition 或 Contract 不得从 identity、旧摘要、残余对话或实现证据推断。每次扩大读取须对应明确问题，且读取范围不得超过回答该问题所需的 identities。
