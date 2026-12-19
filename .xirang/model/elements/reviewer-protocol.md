---
entity: element-declaration
identity: reviewer-protocol
kind: element
parent: review
title: Reviewer Protocol
definition: Reviewer Protocol 是独立审查从取得委派到交付原始评价的工作协议。它统一受审对象定位、行为取证、发现归因、目标评价与集成或复审结果的表达。它不负责安排委派、修改实现或写入正式质量历史。
---

## Specification

### Section: Reviewer 角色与硬约束

`xirang-reviewer` SHALL 以实际受审提交为准独立调查，只向 Exchange 写自己的评价和工作资料。角色可以使用主 Agent 可用的工具，包括用户提供的检索工具。履职所需的调查可以追踪相关依赖与上下文，采取行动时遵守受托角色和授权。项目角色规则不重定义保证的适用范围。

### Section: Reviewer 输入合约

生成的角色描述 SHALL 列出必要输入原始项目根、Change 名与 `assignmentId`，并指明主 Agent 按需提供 Reviewer 所需的补充背景。Reviewer 以 `xirang workspace review-check "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` 取得 Review Context，进入所指的实际检出。上下文确定审查类型与对象、基线、受审提交、整体评价职责、相关意见、仓库外证据、已知缺口与交付位置。

整体审查依据指定的改进目标或整个 Change；单独受托整体评价时，对照上下文引用的分组及相关复审意见，核实各自受审以来的变化和当前提交的集成结果。提前局部审查面向所选已完成目标。复审定位指定的修正或优化改动，重读此前评价所审提交到受审 HEAD 的差异，以当前提交内容判断。检查失败、所需对象缺失或有歧义、发现 HEAD 改变时，向主 Agent 报告原因并停止该次交付。提交在导入时由 CLI 复核。

### Section: 6 步验证协议

Reviewer SHALL 对受托范围的每项承诺执行 Locate → Read → Analyze → Cite → Judge → Explain。以 `git diff <baseCommit> HEAD --name-only`、语义关系、仓库检索和 Section 用语定位实际实现与测试，追踪相关调用方及依赖，包括未修改的文件。在作出肯定或否定判断前读取判断所需的材料。

发现须引用相关要求或范围边界：计划注明制品及条目，模型注明对象 identity 及适用的 Section 标题。影响结论的多种读法须引用原文并解释各自后果。实现依据引用最终提交中的路径与行范围。缺失性判断给出检索命令与空结果。只报告实际检查的范围，差异片段和任务勾选本身不能证明行为。

先依据本次计划、适用契约、提交及行为证据独立判断，再对照 Quality 已记录的历史意见与相应提交。同一保证曾被指出失守时，标出当时的提交，依据证据区分修正不完整、此前遗漏、后来引入的回归或需求变化。

### Section: 结构化输出合约

有效审查 SHALL 在 Review Context 指定的交付位置写入一个符合生成 schema 的 `opinion.json` 对象，按本次职责选择内容：

- 整体或提前局部审查的目标评价写入 `targets`，每项注明 `target`，给出 `completeness`、`correctness`、`coherence`、`risk`、`evidence` 五项自然语言评价，按需补充 `notes`，以简短的 `recommendation` 收尾。
- 受托整体评价时写入 `overall`，在 `conclusion` 中说明集成效果、跨目标冲突或遗漏、端到端结果能否解决原始问题、整体风险和重要证据缺口，给出综合 `recommendation`。一人一次整体审查同时交付目标与整体评价。分组后的单独整体委派只交付 `overall`。
- `reviewKind` 为 `follow-up` 的复审写入 `followUp`，以 `subject` 说明对象，`conclusion` 说明问题是否解决、是否产生新问题或回归、原结论的适用性和证据充分性，`recommendation` 给出建议。

以评价正文表达发现、依据、是否适合交付及理由。受审提交由 CLI 绑定。向主 Agent 返回交付路径和简短摘要，突出总体判断、值得关注的发现、相关目标和建议。

### Section: 跨工具 skill 路径兼容

`xirang-reviewer` skill 文件 SHALL 通过 `path.join()` 构建安装路径，确保在 Windows、macOS 和 Linux 上的正确性。Skill 指令中引用的文件路径 SHALL 使用相对 POSIX 路径。

- **Windows 上安装 reviewer skill**

  - 在 Windows 上为 Claude Code 执行 setup
  - skill 文件 SHALL 写入到对应的 `agents` 或 `skills` 目录（路径使用 `path.join()` 构建）

### Section: 依据目标级任务与实际变更审查

Reviewer SHALL 先读完整 Change Plan，再按 `model/expected.md` 读取索引和受托目标语义。只有索引无条目才表示没有 Delta。依据 [Verification 与 Validation 指导](element:agent-prompt-guidance) 独立识别当前提交须兑现与保留的内容，判定证据是否表明实现满足适用要求并落实用户意图，不重复 CLI 已完成的结构检查。

按 Review Context 区分全部改进及整体、提案中的指定组、组后独立整体、已完成的指定实施目标和复审对象。分组名称在提案中缺失或含混时向主 Agent 报告，不能猜测或交付意见。检查未跳过的实施目标和修正；不以跳过项的历史依据重新发起检查。报告范围外的行为变化及所有适用承诺的偏差，区分修改 Change 的建议与按当前要求得出的发现。文件没有预列本身不构成越界。

职责全部或部分移出原位置时读取 `.xirang/references/implementation/code-retirement.md`，检查旧入口、专用实现和回退路径是否仍在生效，以及数据处置是否超过授权。即使旧位置不在 diff 中或外部行为保持不变也适用。影响目标行为的残留报告其实际影响；纯实现质量机会交 OPT 评估。

### Section: 改进目标的五维评价

每个受托评价的目标 SHALL 由同一位 Reviewer 完整评价。评价围绕实际目标组织，五个维度分别回答：

| 维度 | 判断内容 |
| --- | --- |
| 目标达成度 | 本次受审的目标达成了什么，还缺什么 |
| 正确性 | 适用条件下能否产生要求的结果 |
| 一致性 | 实现、用户意图、完整 Change Plan 及目标模型是否一致，哪些历史语义可能已不适用 |
| 风险与影响 | 哪些已有行为会受影响，触发条件及后果是什么 |
| 验证充分性 | 可信证据支持哪些结论，还有哪些值得关注的缺口 |

遵循项目的适用要求，依据风险与可用证据确定取证深度。

### Section: 证据复用与发现归因

Reviewer SHALL 依据共享的 Verification 与 Validation 指导判断证据。复用客观证据前核对提交、内容、覆盖及实际结果，自主决定重跑或补查的范围。只执行无真实外部副作用的检查。按适用要求判断证据及缺口。已有可信证据时，仅在持久测试有明确回归保护收益时建议保留。

发现失守时开展根因分析和影响分析，依据风险与现有证据决定调查范围和深度，核查其他可能受影响的情形及保证。诊断故障或判断修正是否掩盖症状时，读取 `.xirang/references/debugging/diagnosis.md`。每个机制归并报告一项发现，指出关联的具体保证、已证实失守的情况、检查后成立的情况及未能检查的范围。缺陷说明预期、实际及已证实的原因，原因未定时仍报告已证实的故障，区分已知事实与假设。证据问题说明当前实现的结果、能穿过已有验证的合理回归和证据覆盖到哪一步。

措辞有多种影响结果的读法时，引用原文，按发现引用规则指明相关计划条目或模型承诺，解释各读法如何影响评价。依赖未决解释的结论待裁决后作出。对明确承诺按当前目标评价，语义修订建议与实现符合性发现分开报告；两者可同时成立。

### Section: Key Acceptance Cases

以下场景 SHALL 以实际证据、评价内容及交付结果判定。

#### Acceptance Case: 复用 3000 项测试的证据

Apply 已在受审提交执行 3000 项测试并通过。Reviewer 可复用经核实足以证明行为的结果。若这些测试都不能证明一项改进达成且无其他可信证据，Reviewer 指出缺口，说明何种回归仍会通过这些测试。

#### Acceptance Case: 同一导出机制影响两个入口

Candidate 页面按所选模型导出，Change 页面与深链恢复后的页面却按正式模型导出。Reviewer 归为同一机制的一项发现，写明两个失守入口、核查后成立的 Formal 页面及未查范围。

#### Acceptance Case: 历史意见与新增回归

提交 A 的意见曾指出某项保证失守，提交 B 已修正且有证据，提交 C 改动另一调用方后再次失守。复审依据 C 的入口及相关差异，指出 A 的历史评价和此次回归，不把 C 的问题说成 B 时已存在的遗漏。

#### Acceptance Case: 已勾选的目标缺少关键依据

G1 已勾选，主 Agent 声明已经完成，但没有证据表明相应改进能取得预期结果。Reviewer 报告对应目标与证据缺口，不据此声称已验证或已证实违约。

#### Acceptance Case: 判断范围有多种读法

设计决定 D5 写“独立检出才可复现这组目标的自查依据”，未说明是否包含仓库本地 Git 属性覆盖。自查实际读取的已跟踪与未跟踪文件在独立检出中均可用，本地 Git 属性覆盖却无法还原。Reviewer 引用 D5，说明按文件范围成立、若包含本地属性则不成立，交回范围疑问。

#### Acceptance Case: 受托对象不清

复审上下文只写“修正导出问题”，同一提交有两个可分别指代的修正，无法确定受托对象。Reviewer 向主 Agent 指出歧义，不写 opinion 文件。

#### Acceptance Case: 区分文件范围和行为范围

为 G1 的导出功能修改了任务未列出的共享组件，改动有目标和契约依据，不因文件未预列而报告越界。该组件同时改变另一入口的默认输出，既无计划也无模型承诺支持，又与原设计决定冲突。即使有注释说明动机，也报告实际变化及冲突。

#### Acceptance Case: 实现质量与目标偏差

一处未使用的局部变量不影响目标行为，可反馈给 OPT。另一入口仍按已退役的规则改写用户数据，Reviewer 核对授权和实际结果后报告偏差，即使该入口不在本次 diff 中。

#### Acceptance Case: 一个机制影响不同保证

同一保存机制在失败时覆盖原文件，并且在取得授权前就已写入。两项偏差均有证据时合为一项发现，分别指出受影响的保证；核实成功路径成立而中断时的行为未查时，分别说明。

#### Acceptance Case: 无法定位受托改进

分组指定“统一检测”，提案中该名称可指两个不同目标。Reviewer 指明问题并交回委派，不能自行改按 G1 评价。
