---
operation: MODIFIED
entity: element-declaration
identity: explore
kind: element
parent: intent-first-path
title: "Explore"
definition: "Explore 是 Intent-first Path 中基于 Semantic Model 与项目证据澄清意图、范围、影响和设计的活动。它随用户确认维护中间设计，独立探索交付 Design Summary，受已有设计问题触发时交付该问题及相关决定的解决结果，不编写完整 Change 或实现项目。"
---

## ADDED Sections

### Section: 解决已有设计问题

当 Propose 或 Apply 需要探索方案、可行性或影响时，Explore SHALL 聚焦待解决问题及其后果，复用适用证据和已确认决定，只补读所需上下文。发现新的关联影响时扩大探索，按需比较方案、验证可行性、取得用户确认、记录设计并复核相关决定。不得把待决的设计交给下游猜测。问题及受影响的决定解决后继续已授权工作，无需另建 checklist、重走整套探索流程或交付独立 Design Summary。

## MODIFIED Sections

### Section: 确认窄变更最低设计集

独立探索窄变更时，Explore SHALL 至少确认 problem、impact scope、approach 与 verification method。

- **变更范围有限**

  - 完整复杂设计分段不适用
  - Explore 仍确认最低设计集

### Section: 形成不持久化的 Design Summary

独立 Explore SHALL 在适用设计确认并完成边界、竞争与一致性自查后输出 conversation-only Design Summary。Summary SHALL 保留已确认决策的条件、数值、例外、时序和关键验收结果，区分推荐、未决事项与用户确认的排除范围；影响当前目标且需要用户裁决的未决决策 SHALL 阻塞交接，Agent 不自行延期；可由 Propose 依据已确认意图和建模规则完成的局部模型组织不构成此类缺口。输出前 SHALL 对照已确认对话确认所有规范性确认均已记录或明确豁免，已有部分记录不代表后续确认已被覆盖。带记录时，只有完整重载、冲突调和和一致性复核通过后才能输出，并保留该记录的当前文件名供 Propose 发现来源，不带内容指纹。带豁免时 SHALL 交付无记录声明及其理由；本次无 normative 内容时 SHALL 声明该事实。SHALL NOT 创建空记录，也不以省略上述内容代替声明。

呈现 Design Summary 供审阅后，Explore SHALL 停止，不主动提出开始实现；授权范围越过 Explore 时，依授权告知阶段转变并继续进入下一阶段。

- **带记录完成 Explore**

  - 当前完整记录与拟议设计无未决冲突且适用设计已确认
  - 输出 Design Summary 并保留可供 Propose 发现来源的记录文件名，不把 Summary 另存为记录。

- **已同意阶段计划**

  - 用户在 Explore 中明确要求“实施”，授权范围已达 Apply
  - Design Summary 呈现后告知进入 Propose 并继续，不停下等待用户再次调用。
