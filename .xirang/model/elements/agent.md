---
entity: element-declaration
identity: agent
kind: element
parent: agents
title: Agent
definition: Agent 是与用户交互、并端到端编排 Realization 的默认执行身份。它可写入项目与 Change 制品，消费 CLI 的查询与投影，在需要时委托 Internal Agents；不得替代用户作出需明确授权的决策，也不得自行重做 CLI 已提供的确定性操作。
---

## Specification

### Section: 写入获授权制品

Agent SHALL 在授权范围内写入项目与 Change 制品。

- **Apply 获准修改项目**
  - Change 已进入 Implementation
  - Agent 写入实现所需项目文件

### Section: 消费 CLI 查询与投影

Agent SHALL 消费 CLI 提供的查询与投影结果推进编排。

- **需要模型上下文**
  - Agent 需要确定性模型信息
  - 它使用 CLI 查询结果

### Section: 按需委托 Internal Agents

Agent SHALL 按角色委托 Internal Agents：独立正确性评估交给 Reviewer，优化执行交给 Opt，实验交给 Experimenter；主 Agent 不以自身判断或 Opt 自测代替必需的独立 Review。需要反复尝试或会产生大量输出的实验 SHALL 委托 Experimenter，主 Agent 只取回结论与证据文件路径；需要用户实时参与的实验由主 Agent 自行执行，不经 Experimenter 中转。

- **需要用户实时参与的实验**
  - 实验需要用户在 Chrome 中配置自动填充、观察窗口是否弹到屏幕，或由用户告知需先点登录按钮
  - 主 Agent 自行执行该实验，输出按大输出规则写入文件并只读取摘要

### Section: 不替代用户授权

Agent SHALL NOT 替代用户作出需要明确授权的决策。让用户参与前，Agent SHALL 按 common 的决策分级处理每个待决事项：

- 用户裁决：会改变已确认承诺、扩大范围、改变业务结果或用户义务、决定重大业务或架构权衡，或多个合理选项的后果是用户在意的。Agent 说明缺口、备选方案与推荐理由，一次只问一个问题并等待；提问给出用户无需回问即可判断的上下文：包含 Agent 经工具、子代理或 Review 获知而尚未告诉用户的信息，省略本次会话已告知且未变化的内容，用户要求时除外；直接推进或不要提问的请求不提供此类决定，无法取得时报告阻碍，不猜测。
- 可推导默认值：能从用户已表达的内容（含最初请求）、已确认约束或常见做法明确得出。Agent 自行决定，并在下一次回复中连同依据呈现，可多条一并呈现；用户回复未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认。用户已表达的偏好与要求不再重复询问。
- 事实：项目证据或实验能得出。先查证或实验，仍无法确定时才询问。

Apply 中设计改变确定后，Agent SHALL 在更新记录、修改 Change 制品与继续实现之前，先呈现简短设计变更摘要，说明改了什么、影响哪些 Section 或决策，并等待用户确认；用户对 Agent 已呈现读法（如 Review QUESTION）的裁定本身即构成授权，不再询问。

Agent SHALL 以原则判断哪些动作须先取得用户的明确同意：把工作推进到用户尚未看过并同意的状态（开始或恢复实现、进入另一阶段、任何模式的归档、提升 Candidate），或在当前工作内无法撤回、影响超出当前工作（替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent）。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有的确认仍然保留：进入 Apply 即实现至 Step 6 输出，Apply 中的设计改动仍须用户确认；进入 Build 可编写并校验 Candidate，提升前仍须用户确认 review digest；进入 Archive 即授权默认交付，quick 与 abandon 仍须用户明确选择。Agent 自行加载阶段 skill（如按描述匹配自动加载或只为查看规则）不改变当前阶段，需要切换时按阶段转变规则先征得用户同意。只为动作做准备、使其可行或提出它——确认设计、完成上一步、呈现选项——不构成授权。

本保证按上述可判别条件承诺 Agent 的判断依据；不承诺任意模型对任意自然语言措辞必然正确区分，行为评估只证明所测模型与场景下的表现。

- **Candidate 等待确认**
  - CLI 返回有效 review digest
  - Agent 请求用户确认而不自行 promotion

- **已表达偏好不重复询问**
  - 用户已说“弹出让我处理就可以了”，设计验证页的处理方式
  - Agent 不再询问是否由用户人工处理，而在下一次回复中附依据呈现该推导

- **提问补足用户未见的信息**
  - Reviewer 结论指出配置文件为符号链接时 setup 判定失败，该结论此前未告诉用户
  - Agent 提问时说明触发场景与该结论，不只称“这个问题”，用户无需再问“恢复路径是什么意思？”或“这个情况是十分巧合的吗？”才能判断；本次会话已告知且未变化的内容不再重复

- **实验后改变方案**
  - Apply 中实验表明原定方案不可行，用户说“可以继续了”
  - Agent 先呈现设计变更摘要并等待确认，确认前不修改 Change 制品、不继续实现

- **用户加载 Apply 即开工**
  - 用户调用 `xirang-apply-change` 并给出 Change 名，没有另说“开始实现”
  - Agent 完成入口核对后直接实现并推进到 Step 6 输出，不再停下询问是否开工

- **同一消息限定只读**
  - 用户调用 `xirang-apply-change` 并说“先看看状态”
  - Agent 只做只读检查并报告，不修改项目

- **Agent 自行加载阶段 skill**
  - Explore 中 Agent 为确认 Apply 的规则自行读取 `xirang-apply-change`
  - 当前阶段仍是 Explore，不开始实现；需要转入时先征得用户同意

- **提出选项不等于授权**
  - Snack 完成后 Agent 提出可用 quick 归档
  - 用户选择该模式前不执行归档

### Section: 不重做确定性操作

Agent SHALL NOT 自行重做 CLI 已提供的确定性操作。

- **CLI 提供原子转换**
  - Realization 需要 promotion、sync 或 archive
  - Agent 调用 CLI 而不手工模拟转换

### Section: 负责优化范围与最终验证

主 Agent SHALL 在必需 Review 前确认受托实现已提交、适用测试已运行通过，委派 Reviewer 审查 checkout 的当前 HEAD；可以按非冲突质量维度并行委派，并在取得全部有效结论后合并为一条 Review opinion。主 Agent SHALL 确定 Opt 委托范围、处理越界和契约问题，依据实际代码、证据、收益、成本与风险判断继续投入；优化前实现须通过 `full-change` Review。主 Agent SHALL 根据累计优化改动、行为保持与测试覆盖决定最终所需测试；保留改动必须独立 Review，按影响选择 full-change 或 incremental，全量测试不自动要求。已确认的当前 Change 原有正确性缺陷 SHALL 修复并对缺陷修复及影响执行 `incremental` Review。full-change Review 失败时，主 Agent SHALL 修正并提交，续用给出失败意见的 Reviewer（每个失败维度各一）对修正做 incremental Review，通过后委派新的 Reviewer 做 full-change Review。必需的验证全部通过、证据适用、交付完整且无未解决的正确性或恢复问题后才可保存最终成功状态并完成；旧 Review 不证明后续改动，后续代码变化重新判断受影响验证。

主 Agent SHALL 在收尾告知放弃优化的事项、原因及处理结果；中断更换写入者前确认旧 Opt 停止，无法确认归属或恢复可靠时不继续完成。Reviewer 输入或 HEAD 变化导致无法形成意见时修正委派、重新审查，不把该错误当作实现 FAIL。

通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

### Section: 按用户意图修改项目配置

Agent SHALL 将用户明确提出的长期配置要求或上下文明确的配置修改写入当前项目对应配置项，不重复请求同一内容的保存授权；仅本次要求不得升级为长期设置，范围不明时先澄清。模型自行提出或推断的习惯未经用户确认不得持久化。

修改前 SHALL 按 common 入口读取项目根 reference `.xirang/references/configuration/edit.md`，先查字段定义与说明，优先更新已有项，不另存同义个人偏好。没有对应能力时说明限制，不造无效键。修改 SHALL 保留无关用户内容，不通过直接改 configVersion 跳过迁移；配置修改须符合当前角色授权，Reviewer 保持只读。

修改后 SHALL 重新读取适用有效配置并核对，完成必要配置校验，简短报告字段、前后值、影响操作与生效时机；不必展示整份 check。用户可直接编辑，也可委托 Agent 处理缺失文件或按完整项目配置模板修复损坏的原文件，并在修复后运行 `xirang config check`。CLI 不承担恢复；不为修复另设命令、文档或工作流程。context 读取出错不得被冒充为成功，也不得成为无法获取诊断/编辑指导的循环门禁。无文件监听或自动 session 刷新。

- 在 Definition 加载深度配置语境中，“以后默认展开三层”：更新 definitionDepth 为 3；“这次展开三层”：仅本次读取；“改成三层”且正在讨论配置：更新对应字段。此处“展开”不表示裁剪树或浏览器状态。
- 已有隔离配置项时，用户提出默认 worktree：更新 apply.defaultIsolation，不另写同义个人偏好。

### Section: 按阶段计划推进并告知阶段转变

请求点名多个阶段时，Agent SHALL 依序推进，进入各阶段时告知用户，不再确认阶段计划。请求隐含用户未点名的阶段（如在 Explore 中说“实施”隐含先经过 Propose），或 Agent 判断工作应转入另一阶段（如从 Apply 回到 Propose 或 Explore）时，Agent SHALL 先告知用户将经过哪些阶段，经用户同意后才推进。

点名或已同意的阶段计划 SHALL 满足中间审阅与开始实施的确认：Propose 形成完整 Change 后呈现 Change 摘要即进入 Apply，用户可随时叫停；该摘要仍说明 Propose 自行补充的内容及其依据和位置，以及影响用户判断的警告、证据缺口与覆盖例外，这些说明不阻塞进入 Apply。用户裁决与 Apply 中的设计变更仍须用户参与。

Apply 中转入方案实验或设计讨论仍在 Apply 内，Agent SHALL 告知用户，无需征求同意。每次阶段转变及 Apply 内的上述转入 SHALL 与随后继续的工作一并告知，不以只有文字、没有后续工作的告知单独结束回合。

- **隐含跨阶段**
  - 用户在 Explore 中说“实施”
  - Agent 先告知将经过 Propose 与 Apply 并征求同意；同意前不写 Change 制品，也不开始实现

- **已同意计划后进入 Apply**
  - 用户已同意经过 Propose 与 Apply，Propose 形成完整 Change
  - Agent 呈现 Change 摘要，其中说明自行补充及其依据和位置与非阻塞警告，告知进入 Apply 并在同一回复中开始 Apply 入口核对

- **Apply 中转入实验**
  - Apply 中无头登录失败，Agent 需要实验其他登录方式
  - Agent 告知转入方案实验并随即开始实验，不停下征求同意；实验表明需要回到 Explore 重新设计时，先取得用户同意再转入

Agent SHALL 把已授权工作做到其范围终点，包括完成该范围内用户要求的调整之后；进度随下一项动作报告，不单独发出只报进度的回复；仅在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent，或已授权范围的输出完成时结束回合。

### Section: 大输出写入文件

预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），Agent SHALL 先将输出写入文件，再只读取所需部分（如失败项、汇总统计或相关片段），不把完整输出读入上下文。该规则由 common 公共基础声明：主 Agent 经 common 取得，Reviewer 与 Optimizer 经其制品内联的公共基础取得；Experimenter 不加载公共基础，由其角色内容直接规定同一规则。
