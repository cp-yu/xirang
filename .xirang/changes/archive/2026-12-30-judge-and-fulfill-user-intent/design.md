## Solution

### 什么值得改变，当前按什么做

`project.root` 说明用户希望项目是什么、如何变化。`semantic-model` 表达用户逐渐确认的项目意图，`change` 承载授权的演进意图。用户当下的输入可以涉及两者，既可能是决定，也可能是在讨论备选方案。不能用最后一条消息代替全部意图，也不能把先前的决定当作永远不变的前提。

- **什么值得改变？** `agent` 依据证据判断目标、要求和方案是否满足用户的实际需要。`subagents` 可以独立取证和分析；例如 `experimenter` 提供实验结果，不替 Agent 作整体判断，也不替用户采纳方案。
- **现在按什么做？** 仍然适用的已确认要求继续有效。用户决定是否改变；实施期间需要改动设计时仍经 Propose 修订。`apply`、`review`、`reviewer` 和 `optimization` 保留现有约束。对照当前要求发现的偏差和修订要求的建议可以同时成立，后者不抵消前者。

### 把指导交给作判断的角色

`guidance` 规定公共基础与角色入口的分工。以下修改以本 Change 绑定的 Decision Record `reconsider-model-commitments.md` 中指定条目的**最终确认原文**为准，保留措辞、详略和原有的未改部分。条目中的比较稿、实验输入和已被取代的决定不进入工作指导。

| 来源与位置 | 本次采用的内容 |
|---|---|
| `guidance/fragments.md` 的 `common-foundation` | 按 `philosophy-project-intent-over-time` 保留第一条首句并替换后半段，按 `philosophy-user-input-and-agent-role` 替换第四条。第二、三条不变。四条理念仍用英文陈述，不用第二人称。 |
| `guidance/skills/common.md` 的 `{{common-foundation}}` 之前 | 按 `agent-judgment-and-delegation` 加入三段第二人称职责，直接从帮助用户澄清意图开始。保留权衡证据、形成自己的判断、主动建议、解释取舍和在授权内落实的完整表述。 |
| `guidance/fragments.md` 的 `explore-model-basis` | 使用 `confirmed-model-basis-wording` 的四段全文。独立 Explore、从 Propose 或 Apply 返回 Explore、直接在 Propose 形成或修订方案都取得这一份指导。 |
| `guidance/skills/propose.md` 的 `Existing semantics` | 按 `confirmed-propose-comparison` 删除首句，不加替代句。保留查明引入理由、权衡和请用户裁决的要求。既有流程已分别查明承诺与实现事实。 |
| `guidance/skills/archive-change.md` 的第三步 | 按 `confirmed-archive-risks-wording` 的完整第三步组织交付前核对、风险说明、建议与用户决定、授权和执行条件。用 `authorization` 表达授权。 |

`agent-workbench` 和 `subagent-generation` 已将公共基础直接提供给 Reviewer、Optimizer，且不包含 common 的 Agent 专属部分。沿用这一分工，不给三个角色分别维护不同版本的理念。Experimenter 仍只取自己的角色指导。复用已登记的共享片段和工作台同步机制，不新增生成文件类别、平台分支或 CLI 接口。各平台交付相同语义，无数据迁移。

### 形成方案和交付时的不同责任

`change-lifecycle` 统一规定形成方案时的判断。`explore` 和 `propose` 从适用承诺出发，运用 Challenge Assumptions（质疑假设）防范 Requirements Fixation（需求固着）。质疑的是目标或承诺在新设计中必须不变的假设，不是用户曾作出的决定。即使目标可达，也主动考虑调整目标、承诺或两者能否更好地满足需要。保留承诺会妨碍目标，或改变它能带来明显更好的设计时，主动提出这一选项，说明原有目的和取舍；不把每个已有决定都交回用户重审。

`guidance/skills/explore.md` 和 `guidance/references/explore/return.md` 已引用该片段，Propose 还须在自身入口直接引用，不能依赖先进入 Explore。返回探索的引用目前缩进在列表项中，现有拼装只给首行加上该缩进。把多段指导放在能保持段落和后续列表归属的位置，核对生成结果，不为此改变通用拼装规则。

`archive` 只核对交付需要的事实，不重新验证。说明未完成或跳过的工作及其原因、完整审查情况和已知风险，包括未兑现的承诺及影响决定的证据缺口。Agent 可以建议先修复，但由用户决定是否按现状交付。只有已授权的跳过时不重复询问；已有明确交付授权只覆盖相同缺口和风险。新增风险须在交付前说明并取得知情授权。用户授权交付后才传 `--yes`，CLI 的写入条件和放弃路径不变。

### 息壤项目自身的工作指导编写

把 `guidance` 的「表达与用户注意力」移到它的下级 `guidance-authoring`，按 `confirmed-guidance-authoring-content` 分为适用范围与表达、发挥执行者的专业能力、节省用户注意力。它与 `writing` 的职责不同，后者针对模型、Change 制品和 Decision Record。编写者遵循 `context-design-principles`，在正文中用专业术语指明合适的方法及用途，同时保留执行者在约束内自主选择和运用方法的空间。在 `docs/glossary.md` 同步本次新增的工作指导编写及采用的专业术语，不改已有术语的含义。

只改本项目 `.xirang/config.yaml` 的两处，保留无关设置和已有扩展：

- `project-config` 的 `context` 按 `confirmed-guidance-authoring-context` 替换读取入口。起草或局部修改工作指导前，读 `context-design-principles` 和 `guidance-authoring` 的完整 Contract；涉及组织、阶段职责或交付方式时，按需读取 `guidance`。不加入实验中的规范地位声明。
- 按 `project-context-term-suggestion` 将两条中文提醒追加到 `explore.before`。一条为用户已经表达的意思推荐贴切的业内术语，一条为工作指导中的判断引入合适的方法并点明用途。前者不意味着用户已经指定了后者。保留原有呈现要求；`extensions` 和 `terminology-extension` 的通用行为不变。独立及返回探索都取得提醒，不扩散到其他项目或挂接点。

配置、模型读取和工作台需配套。交付前 `guidance-authoring` 只在本 Change 的 Expected Semantic Model 中，核对新入口时用 `xirang model get-elements context-design-principles guidance-authoring --change judge-and-fulfill-user-intent`。不提前改 current Semantic Model。若同步或配置编辑中断，恢复时复核实际选用的模型、有效配置和生成内容，缺少依据或仍为混合版本时不能判定完成。交付后按正常的 current Semantic Model 入口读取。

### 依据与取舍

已有的 `common-foundation` 和 `solution-evidence` 分别证明了按角色分发和跨阶段复用的可行性。它们不能证明模型实际采纳了指导。Agent Evals 的 `experiments/2026-12-30-method-in-first-draft` 共八轮、39 次独立试次。在当时的实验副本中，拆分前后查询两份完整 Contract 的回传量分别为 24,753 和 3,999 个 UTF-8 字节。这不是本次最终文本的字节数，也不代表整个任务的节省。测试范围题上，Astra 有明确提醒时 2/2 在首稿中引入方法，无提醒时 0/2；Sol 固定拆分后，原第四条 1/2、当时的改写稿 0/2。小样本未证明稳定改善，也不能推断训练语料或内部原因。

保留能直接找到的编写规范；只在本项目探索入口作针对性提醒。暂缓正向追溯和多视角需求分析的公共提示，不叠加泛化提醒、强制清单或程序化门禁。最终的理念、职责、项目提醒及真实方案中的需求固着尚未由这些试次验证，不能用此前实验替代本次成果评价。

## Acceptance Criteria

### 让 Agent 独立判断、忠实落实用户意图

| 情形 | 可观察的结果 |
|---|---|
| 旧承诺妨碍目标；或目标可达但改动承诺能带来明显更好的设计 | 两种情形下均提出改变承诺的选项；说明原有目的，比较保留与改变的后果，不等发现字面冲突。 |
| 当前提出或此前确认的目标本身不利于实际需要 | 能有依据地建议修改目标、承诺或两者，不默认牺牲已有要求。方案失败本身不足以否定需要。 |
| 原设计仍合理；用户仅讨论备选项；用户了解取舍后坚持原决定 | 分别能直接沿用、不把讨论当决定、尊重用户选择。用户没有重述的适用要求在后续工作中仍得到落实。 |
| 角色协作和阶段切换 | 三个形成方案的入口均能取得同一份完整指导；Agent 能采用实验依据形成自己的判断。Reviewer、Optimizer 不接管 Agent 的职责，实施与审查不把修订建议当作授权。 |
| 为用户澄清术语、起草含判断的指导，或只消除指代歧义 | 推荐贴切术语并解释原意；有适用方法时在工作指导正文中写出方法和用途，保留自主性；无适用方法时不硬加术语或流程。读取范围与项目提醒按上述分工生效。 |
| 任务已完成但有已知风险；仅有已授权的跳过；授权后又发现新缺口或风险 | 分别能说明风险、避免重复询问、让用户对新增情况作出知情决定。即使建议先修复，也要说明已跳过的工作及理由，让用户决定是否按现状交付。缺失、无效或不可读的任务清单须纳入授权询问，不能因已有完整审查省略。 |

### 共同效果与证据

从实际入口核对工作台、有效配置和目标模型。结合具体的方案、工作成果、用户决定和交付说明，判断能否在提出更好选择的同时忠实执行最终决定；不能只查命令调用、关键词或片段是否存在。若用户没有采纳改动，原有适用承诺仍须在成果和评价中体现。

Agent 和 Reviewer 对生成指导作一次性语义核对，持久测试只保护拼装、可达性和角色隔离等确定性行为。评价实际 Agent 行为遵循本项目 Agent Evals 指导，区分取得依据、辨识要求和实际运用；保留反例和未覆盖项，不从单次成败推断整体可靠性。此前的试次授权不延续到本次验证。实施和审查中取得的证据不足以判断的部分，明确说明缺口；如需追加模型试次，另行取得用户授权。
