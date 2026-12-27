---
entity: element-declaration
identity: snack
---

## MODIFIED Sections

### Section: 辨别行为和结构的变化

判断已有模型的改动范围前，先取得[动态维护](element:model-maintenance)所需的两份指导。从实现证据定位受影响的 Element。通过 [CLI 查询模型](element:model-reading)，结合 Project Root、相关 Element 的声明和 Contract、层级与 Relationship 确定原有职责。按 [Change 写作](element:change-authoring)逐层核对持续生效的要求，包括父级自身的承诺，判断哪些 Contract 和结构确实发生了语义变化。只有行为改变时，不虚构结构变化；只有实现改变时，Semantic Delta 可以为空。

代码查询工具只提供实现证据。文件名、类名、符号、导出、导入、调用或实现位置的改变，本身不能证明 Declaration 改变，也不产生 Element、上下级或 Relationship。不能确定对应的 identity 或 Contract 归属时，按 [Agent 的决策分级](element:agent)解决疑问后再写入依赖该决定的内容，不按文件名或固定层级猜测。

只有已确认的意图和实现证据足以确定稳定的概念内涵与边界时，才创建或修改 Definition。结合会话上下文、current Semantic Model 与实现证据判断是否需要新增 Element 或重组层级，按[模型写作](element:model-authoring)组织同级 Element。identity 和边界仍由 current Semantic Model 及用户意图决定。

分解建议超出已有实现或用户授权时，不写入该结构，指出需要用户确认的部分，不借机重排 current Semantic Model。

### Section: 按证据调和制品

Agent 只在选定的 Change 内维护完整的 Plan 和 Delta，不绑定 [Decision Record](element:decision-record)，不修改项目实现。

更新前，先读完已有的 Plan 和 Delta。对照已确认的意图、current Semantic Model 和实现证据，按 [Change 写作](element:change-authoring)规定的次序和修订要求调和，保留无关的用户自编内容和仍然准确适用的表达。除修订过时或不一致的内容外，也落实按维护策略纳入的模型改进。

按[任务文件的要求](element:tasks-document)保留已有实施目标、Required Corrections 及其处置。工作已经完成且原来没有实施目标时，写 `## Goals: none`。

### Section: Key Examples

#### 只有暂存区有改动

`git diff` 没有输出，暂存区却有改动。Agent 从暂存区的证据定位影响。制品与实现、模型一致且没有纳入其他改善时不重写；尚缺长期要求时写入 Delta。保留已有任务处置，工作已经完成且没有实施目标时声明 `## Goals: none`。

#### 移动文件能否说明职责变化

只移动解析器并重命名实现符号。判断模型是否需要调整前，仍先取得分解指导和动态维护指导。职责边界未变，也没有其他需要纳入的改善时，保留已有结构，不写 Declaration 的 Delta，Semantic Delta 可以为空。若证据仍可对应两种职责边界且意图未定，向用户指出歧义，等用户确认，不从新文件名推断归属。

#### 两项改进，提案已经准确

已有实现同时改变导入校验和导出排序，两项改进目标均已确认。Agent 保留准确的提案，按需更新设计，用各自的 Section 表达两个独立机制，在相应 Contract 的 `Key Examples` 中保留场景。没有剩余工作且原来没有实施目标时，声明没有实施目标。

#### 四个入口只完成三个

用户要求统一四个 CLI 入口，只完成三个。Agent 指出第四个入口的缺口，不把范围缩为三个，不声明没有工作，也不代拟第四项任务。用户可以继续开发后再调和，或转入 Propose 安排。

#### 再次调和已有的任务

`demo` 已完成，没有待安排的工作。首次形成完整 Plan 与相应的 Delta 时，声明没有实施目标。再次调和时若已有 R1，保留 R1 及其处置，也保留目录内无关的文件。调和原由 Propose 形成的 Change 时，保留已有实施目标。

若某个 Section 只有已跳过的 G1 引用，Agent 核对实现证据与用户决定，保留 G1 的处置。另有职责内的 Delta 格式错误时，修正并复检，报告实际预览和剩余问题。改进目标尚未确定时不宣布完成。

#### 是否已经授权交付

完整 Plan 和 Delta 已与实现相符，用户确认了调和结果，但未选择下一步。Agent 可以给出选项，不能据此宣称已取得独立评价或开始归档。

用户明确选择跳过完整审查并直接归档后，Archive 按授权继续，说明按用户要求跳过。若仍有待办的修正，须列明并就待办取得用户确认。

#### 已提交的实现和待转移的改动

提交历史为 A → B → C，B 和 C 已含实现，用户还同意纳入未提交的修改。用户选择先审查并使用 worktree。Agent 在 Apply 中选定的工作树位于 C，转移提交 D 前，用 `--base A` 和 `--include-dirty` 记录基线。

D 包含制品和转移的实现。转移后写入的隔离记录尚未提交时不能送审。该记录随 E 提交后，审查覆盖 A 到 E 的累计结果，不从 C 或 D 开始，基线也不绑定到源检出。

#### 实现全部尚未提交

当前分支的 HEAD 为 A。用户选择先审查并同意纳入这些未提交的实现，Agent 在 Apply 中将 A 记为基线。提交实现和完整 Change 后，审查可以覆盖这些改进，无须虚构实施目标。用户若选择停止，保留现场，不委派审查。
