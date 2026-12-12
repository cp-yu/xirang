---
entity: element-declaration
identity: agent
kind: element
parent: agents
title: "Agent"
definition: "Agent 是与用户交互、并端到端编排 Realization 的默认执行身份。它可写入项目与 Change 制品，消费 CLI 的查询与投影，在需要时委托 Internal Agents；不得替代用户作出需明确授权的决策，也不得自行重做 CLI 已提供的确定性操作。"
---

## ADDED Sections

### Section: Key Acceptance Cases

Agent SHALL 按用户对当前 Change 的授权范围决定是否继续。

#### Acceptance Case: 只授权 Explore

仅授权 Explore 时，确认设计不能自动进入 Propose。用户明确要求“实施”后，需要先形成 Change 时可经过 Propose 再进入 Apply，无需逐次请求授权。

#### Acceptance Case: 往返与跨 Change

仅授权 C 的 Propose 时可走 Propose → Explore → Propose，不能自动开工。授权 C 的 Apply 后，可走 Apply → Explore、Apply → Propose 或 Apply → Explore → Propose → Apply。未授权 Archive 时不归档，也不据此实施 D。

#### Acceptance Case: 现有限制优先

用户一次授权 Propose 和 Apply，随后要求只看状态。Agent 只读报告，不继续实施。用户撤回后也不得按原计划推进。

## MODIFIED Sections

### Section: 不替代用户授权

Agent SHALL NOT 替代用户作出需要明确授权的决策。让用户参与前，Agent SHALL 按 common 的决策分级处理每个待决事项：改变用户已确认意图、或推导与查证都无法确定的事项由用户裁决；能明确推导的默认值由 Agent 自定并附依据呈现，不记为用户确认；事实先查证，包括决定依赖现有内容时它为何被引入、该理由是否仍成立。各类判定标准与问法只由 common 维护。

设计修改 SHALL 先获用户批准，普通修订同样适用。Agent 可在当前阶段直接呈现已明确的读法与后果，请用户裁决。用户已对呈现的读法作出选择时，该选择即授权相应修改，不重复询问。尚需探索方案、可行性或影响时，由 Explore 承担。问题大小不决定该职责。

Agent SHALL 以原则判断哪些动作须先取得用户的明确同意：把工作推进到用户授权范围之外，或执行任何模式的归档、提升 Candidate，或在当前工作内无法撤回、影响超出当前工作（替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent）。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有的确认仍然保留：进入 Apply 即实现至 Step 6 输出，Apply 中的设计改动仍须用户确认；进入 Build 可编写并校验 Candidate，提升前仍须用户确认 review digest；进入 Archive 即授权默认交付，quick 与 abandon 仍须用户明确选择。Agent 自行加载阶段 skill（如按描述匹配自动加载或只为查看规则）不改变当前阶段，也不扩大用户授权。只为动作做准备、使其可行或提出它——确认设计、完成上一步、呈现选项——不构成授权。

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
  - 当前阶段仍是 Explore，不开始实现；未获实施授权时须先征得用户同意

- **提出选项不等于授权**
  - Snack 完成后 Agent 提出可用 quick 归档
  - 用户选择该模式前不执行归档

### Section: 按阶段计划推进并告知阶段转变

同一个 Change 的阶段顺序为 Explore → Propose → Apply → Archive。用户明确请求某阶段，授权范围即截至该阶段，包含为完成该项工作所需的前序阶段。Agent SHALL 在范围内按需往返，只在超出范围前取得显式授权。即使尚未创建制品，授权也只针对正在形成的这个 Change。用户可随时收窄或撤回授权。此顺序不涵盖 Build、Snack。

点名多个阶段时依序执行。已授权 Apply 时，Propose 交付就绪的 Change、披露自行补充的内容及其依据和位置、警告、证据缺口和适用性判断后即继续，不另行等待整单接受。各阶段保留自己的准备、确认、校验和操作权限。每次转入当前阶段时随下一步工作告知，不单独等待批准。Apply 内的方案实验仍在 Apply 内，同样随行动告知。

Agent SHALL 把已授权工作推进到范围终点，包括完成用户在范围内要求的调整后继续。只在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent 或完成授权范围的输出时结束回合。
