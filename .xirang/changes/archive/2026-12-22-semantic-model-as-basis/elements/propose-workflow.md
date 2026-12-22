---
entity: element-declaration
identity: propose-workflow
kind: element
parent: propose
definition: Propose Workflow 定义创建与修订 Change 的指导入口、语义准备、影响分析、制品编写与收尾。它依据决策和实际影响选择相应的探索、修订与审阅方式。
---

## MODIFIED Sections

### Section: 审查范围与成果呈现

已有 Change 先读取 `.xirang/references/propose/revision.md`。普通修订审查改动及可能因此不准确或不完整的内容，包含未编辑的关联内容。新建或复杂修订准备通过后读取 `.xirang/references/propose/drafting.md`，制品齐全后读取 `.xirang/references/propose/closing.md`，审查整个 Change。复杂度按语义、不确定性和实际影响判断，不按数量或预设的交流模式决定。

起草期间按需分享实际草稿，遵循用户指定的协作方式。征求反馈前检查跨机制要求及失守对用户的后果。新发现或实质变化的风险在下次反馈或报告就绪前说明。推演中断和部分成功，按适用范围表达所需结果。完整审查还要核实方案是否应对整个 Change 的风险，以及如何验证改进与组合结果。

两条路径共用 [Propose Review](element:propose-review) 的审查依据、记录交接与校验规则。普通修订后主动呈现结果。新建或复杂修订完成审查和校验后，以 `xirang status <name>` 核实状态，一次呈现完整成果和审查发现。报告改进及原因、结构影响、制品变化、检查结果、错误、警告和剩余缺口。以实际语义与依赖检查发现和制品位置说明能否交给 Apply。制品齐全或校验通过不能单独证明就绪。

分享草稿和呈现结果时，主动说明推导、依据和位置，说明影响判断的风险、证据缺口及适用性决定的理由。已讨论内容只解释实质变化及影响。按实际需要报告阻碍，进度信息限于有助于理解或决策的新内容。已有实施授权且整个 Change 就绪时，呈现后继续 Apply，无需另行接受整单。
