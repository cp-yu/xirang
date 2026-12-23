---
entity: element-declaration
identity: propose
kind: element
parent: intent-first-path
definition: Propose 是依据充分设计形成或修订完整 Change 的阶段。它将已确认意图编译为 Change Plan 与 Semantic Delta，处理直接取得及 Apply 转交的裁决，核实目标语义和实施安排，判断能否交给 Apply。它不实施项目、更新当前 Semantic Model 或归档 Change。
---

## MODIFIED Sections

### Section: 使用决策依据

入口读取 [Decision Record 机制](element:decision-record-mechanism) 的指导，运行 `xirang record list`。对照当前上下文核实每份适用记录完整、最新的内容，解决冲突和影响目标的待决事项。选用已绑定到目标 Change 的记录及适用的未绑定 Change 记录，不使用其他 Change 或 Build 的记录。目标确定后以 `xirang record bind <name>.md --change "<change>"` 绑定选中的未绑定记录。绑定后记录保持活动。

按共享协议维护待决问题、假设、建议和确认内容。复用 Explore 的记录；直接取得、Apply 转交、起草或审阅中新出现的裁决也须记录，在修改相应制品前绑定新适用的记录。若裁决已由现有语义和计划表达，可只更新记录。记录维护本身不要求返回 Explore。

复用完整且仍有效的依据，局部问题可用 `xirang record show <name>.md --entry <identity>`，更新时结合已知条目与本次差异。按需使用 `xirang record status` 和 `xirang record check`。上下文丢失、会话切换、相关模型漂移或记录状态不明时重建完整依据并调和，不猜测或覆盖。

只编译已采纳且适用的规范内容，保留条件、数值、时序、例外和具体例子。确认的结构编入匹配的差量，目标已满足时不制造变化。记录不是完整差量。[Change Plan](element:change-plan) 直接引用记录时，核实记录绑定、引用内容与适用范围，确保与已采纳的决定和当前方案一致。记录改名、条目撤回或决定修订时，复核并按需修订受影响的引用和方案。交接前核对完整最新依据及确认覆盖；无记录时须有用户明确豁免或无规范性确认的声明，不默认豁免或创建空记录。
