---
entity: element-declaration
identity: propose
---

## MODIFIED Sections

### Section: 核实既有承诺和方案

Agent 复用仍适用的决定和证据，查证缺少的项目事实，必要时围绕实际疑点提问。以 current Semantic Model 为基准，按[模型读取](element:model-reading)的指导查明 Change 依赖或会影响的承诺，按需取得预期内容。新建与修订都在判断已有模型的改动范围前取得[动态维护](element:model-maintenance)所需的指导。

将受影响的 Semantic Model 与当前实现分别对照用户当前的意图。两者都是依据，都不代替用户决定。即使没有字面冲突，只要有依据认为旧规则、约束、设计决定或现有实现可能妨碍改进，就查明它原本解决什么问题，理由今天是否仍成立，沿用或调整各会怎样影响结果。不扩大到无关的历史问题。

在推荐、采用方案或判断方案就绪前，按 [Change Lifecycle 对拟议方案的判断要求](element:change-lifecycle)核实方案并向用户说明。

### Section: 把设计写入制品

按[写作](element:writing)要求保留仍准确的用户措辞。在已确认的范围和方案内，按[模型写作](element:model-authoring)组织语义与示例，补足有依据的细节。按 [Change 写作](element:change-authoring)分析影响、确定归属，依次编写并核对各份制品。

- 决定和有依据的补充影响改进目标、方案、工作、验收标准或证据要求时，修订 [Change Plan](element:change-plan)。
- 决定和有依据的补充要求改变 [Expected Semantic Model](element:expected-semantic-model) 的内容或组织时，修订 [Semantic Delta](element:semantic-delta)。关联修订分别落实到计划和模型。记录制品已表达的裁决，本身不要求修改制品。
- 记录不是完整的 Delta。按 [Decision Record 的成文要求](element:decision-record)编入适用且已采纳的规范性内容、已确认的规范场景与结构。排除项只保留必要依据，说明性材料按需进入计划或来源历史。

新建或复杂修订时，在编写 [Tasks](element:tasks-document) 前运行 `xirang check "<name>"`，修正 Semantic Delta 和完整 Expected Semantic Model 的全部校验错误，再依据提案、设计与目标语义编写任务。
