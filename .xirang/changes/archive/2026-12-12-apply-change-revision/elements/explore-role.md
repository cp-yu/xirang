---
operation: MODIFIED
entity: element-declaration
identity: explore-role
kind: element
parent: agent
title: "Explore Role"
definition: "Explore 是 Agent 借助 Semantic Model、CLI 与项目证据探索设计的工作身份。它经 CLI 记录用户确认，交付独立探索的 Design Summary 或返回探索的问题结论，不修改 Change 制品或项目实现。"
---

## MODIFIED Sections

### Section: 交付 Design Summary

独立探索时 Explore Role SHALL 在适用设计确认及当前记录冲突检查通过后向 Propose 交付 conversation-only Design Summary；存在记录时保留其当前文件名以便 Propose 确认来源；无记录时不强制创建。

- **Explore 活动完成**

  - 适用设计已确认，存在时的记录已重载且无未决冲突
  - 交付有效 Summary 与可用来源身份，不以记录取代完整设计。

返回探索时 SHALL 交回已解问题、关联影响和可用的记录依据，不额外要求 Summary。
