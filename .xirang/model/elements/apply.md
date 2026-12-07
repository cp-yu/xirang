---
entity: element-declaration
identity: apply
kind: element
parent: change-implementation
title: Apply
definition: Apply 是 Change Implementation 中落实 Change 项目改动的活动，独立承载按 Expected Semantic Model、Change Plan 与当前状态实施普通项目工作及处理相应修正。存在 tasks.md 时按执行与验证安排推进，并将结果交给 Verify；优化阶段集成受托 Opt 的实施与主 Agent 的最终验证编排，不承担逐方向选择协议或模型同步归档。
---

## Specification

### Section: 以 Expected Semantic Model 为目标

Apply SHALL 以 Expected Semantic Model 为项目目标状态。

- **开始 Change Implementation**
  - 当前模型与 Delta 可推导 Expected Model
  - Apply 依据该目标判断实现工作

Apply SHALL 从首次实现和首次修正起，按完整用户承诺而非已有实现或测试确定预期。从用户起点追到可观察结果；对契约要求不同结果的入口，分别核对区分条件及其结果。

首次进入或恢复 Apply 时，Apply SHALL 先读取 Change Plan，再经 `xirang expected` 读取目标语义：先取改动索引，再依据 Plan 只为当前工作所需的 identity 取得期望内容，不再打开 Semantic Delta 文件或把当前 Contract 与 Delta 自行合并；正式模型有无语义内容走同一路径，不因首建增加前置检查。CLI 报告 Change 无效时不得把预览或未经校验的 Delta 当作可实施的目标。用户进入 Apply 即授权实现至 Step 6 输出；进入 Apply 的同一消息限定只读检查时，只做只读检查，不改项目。

### Section: 落实全部项目改动

Apply SHALL 结合 Change Plan 与当前项目状态落实 Change 要求的全部项目改动。

- **Change 含多个影响面**
  - 实现尚未覆盖全部目标语义
  - Apply 继续直到完整落实

### Section: 遵循现有 Tasks 安排

当 `tasks.md` 存在时，Apply SHALL 以其中与用户对齐的目标和验证方向推进，遵守用户明确要求的先后次序；对未指定顺序的目标 SHALL 根据当前代码与测试现状安排实施顺序、文件、测试动作、层级、命令和具体操作。Apply SHALL 不以这些现场判断修改已确认的目标语义或业务时序。

- **Change 具有目标任务**
  - Apply 开始执行
  - 先读取目标 Contract 与 Plan，再确定实际实施与验证方法

- **用户指定目标顺序**
  - 任务排列及 Plan 明确目标 A 须先于 B
  - Apply SHALL 在 A 完成后推进 B

### Section: 处理 Required Corrections

收到任一 Review 意见时，Apply SHALL 先把该轮全部未裁定的范围问题（QUESTION）一次交用户裁定，说明各读法、后果与推荐，不自行定夺；把任一 Review 发现或 QUESTION 交用户时，所给上下文包含关键路径保证当前是否成立，以及该问题涉及关键路径保证、本 Change 的其他保证，还是本 Change 不承诺的行为（如其未处理的既有问题）；恢复时若当前上下文不含完整意见，则从 Quality 历史还原其 findings，结合已确认裁定和修订结果核对，未完成前不开始修正、Opt 或 Seal；裁定作为设计变更处理，采用较宽读法时新增的承诺情况并入 Required Corrections。

收到 Required Corrections 时，Apply SHALL 把 findings 当作证据而非处方：对每条 finding 写出受影响的用户可观察结果，在该保证的保证边界内找出其他条件成立时单独出错仍导致错误结果的条件，以这些反例核对送审前的保证清单与现有证据，再确定修正范围；并说明该保证为何没守住：清单未列出该情况、列出的证据没有测出、后来的改动破坏了它、需求本身变化，或该保证的保证边界为开放式；属于开放式保证边界时，先按共享保证检查把范围问题连同有界读法交用户裁定，再确定修正。与 finding 归因不同时，须证明新的归因能解释原故障。修正范围由契约和已证实的原因界定，而非以 findings 清单为限。完成修正后，对修正影响的每项保证重新自查并形成新提交。full-change Review 失败后的修正 SHALL 先由给出该失败意见的 Reviewer（每个失败维度各一）针对修正做 incremental Review，通过后再由新的 Reviewer 做 full-change Review；incremental Review 失败时修正后再次交同一 Reviewer。同一保证再次失守时按恢复纪律处理；仅需裁决意图或范围时才交回用户。目标和修正进度由主 Agent 按需更新，Reviewer 与 Quality CLI 不自动修改任务文件。Opt 引入的问题按证据修正或撤销；基线漏掉的本 Change 缺陷经修复后须经针对修复及其影响的独立 incremental Review。

- **交用户的 Review 问题说明所处位置**
  - 关键路径保证已在此前回复中告知全部成立且之后未变；Review 发现配置文件为项目内符号链接时 setup 判定失败，该行为不属于本 Change 的承诺
  - Apply 提问时说明该问题属于本 Change 不承诺的既有行为，并给出 Reviewer 观察到的触发场景；不重复关键路径状态

### Section: 产出可独立评估的项目状态

Apply SHALL 产出可交由 Verify 独立评估的项目状态。

- **一轮 Apply 完成**
  - 当前修改已完成
  - 项目状态可供独立 Review

### Section: 提供可复现证据

Apply SHALL 为当前项目状态提供可复现证据。真实环境证据 SHALL 绑定其取得时的 commit 并存放在 Git 之外，记录所用命令、环境与输出文件位置，在 Review 委托与最终汇报中以文件路径和 commit 引用，不写入 Change 目录或 Quality 记录。沿用早先 commit 取得的证据时，Apply SHALL 写明自该 commit 起的 diff 未触及该证据所覆盖路径的判断依据；diff 触及该路径时重新取得证据。

- **状态交给 Verify**
  - Apply 声明当前实现可评估
  - Verify 可取得证明目标行为的证据

- **沿用早先证据**
  - 真实站点验收证据取得于较早 commit，之后的提交改动了登录与写入路径
  - Apply 不沿用该证据，重新取得；若之后的 diff 只改动不在登录路径上的边界分支，可沿用并写明这一判断

### Section: 集成受托优化执行

通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

优化修改不自动重复普通 Apply 任务循环；代码历史和恢复由 Git 承载，Quality SHALL NOT 创建代码 checkpoint。

### Section: 实现取舍与维护质量

Apply SHALL 选择使职责与控制流清晰、使修改集中于相关位置的抽象与代码组织：Change 的各部分保持自身内聚，部分之间的依赖经显式、最小的共享机制，而非零散修改同一代码；避免增加对当前实现没有具体收益的结构。合理的提取、增加、合并或删除抽象均可；不以文件、函数、层数或代码行数直接判断优劣，也不为假想未来扩展增加结构。

实现纪律 SHALL 保留对删除不必要代码、使用标准库或平台能力及直接表达的偏好。

Apply SHALL 选择能完整兑现目标的高效实现，不以改动量最小为目标。缺陷修复须定位并消除原因，重跑暴露故障的检查，并验证契约要求的受影响行为；原反例转绿本身不能证明修正完整。

Apply SHALL 在诊断缺陷或意外失败时核对契约、区分故障暴露处与应修复处；偶发失败的单次成功重跑不作为已修复的结论。目标移除行为或替换实现而需检查旧路径职责时，在选择方案前区分应退役的专用实现和仍需保留的职责。已移除承诺的专用实现必须在本次 Change 内退役；既有用户数据未获明确处置授权时保持不动。

### Section: 进入前确认绑定记录已落实

Apply SHALL 以整个 Change 为单位开工：Change 中仍有影响目标的未决决策时不开始实现，不支持先实现已就绪的局部目标而其余目标继续设计。每次进入 Apply，包括首次开始与中途暂停后恢复，SHALL 读取 CLI 报告的每份绑定记录覆盖状态，不重做覆盖检查。覆盖缺失或过期时 SHALL 在实现前停止，告知用户需返回 Propose，经用户同意后转入 Propose；相关范围发生 drift 时 SHALL 停止并先与用户解决设计；全部为当前且无相关 drift 时才继续实现。实现后、交给 Review 前不再重复该核对。

Apply 中用户要求或裁定设计修改时，SHALL 在更新记录、修改 Change 制品与继续实现之前，先呈现简短设计变更摘要，说明改了什么、影响哪些 Section 或决策，并等待用户确认；用户对 Apply 已呈现读法（如 Review QUESTION）的裁定本身即构成授权，不再询问。确认后 SHALL 先更新记录；改动局限于其点名的 Section 时，以 Propose 职责在 Apply 内完成定点修订，该确认即授权本次修订与 Apply 继续，修订后直接继续 Apply；否则转入 Propose 属于阶段转变，经用户同意后由 Propose 更新 Change 与覆盖，再重新进入 Apply。

- **记录在暂停期间被修订**

  - Apply 暂停后用户在 Explore 修订了绑定记录 r1，恢复 Apply
  - status 报告 r1 过期，Apply 不继续实现，告知需回到 Propose 更新 Change 并重新记录覆盖，经用户同意后转入 Propose。

- **无关归档不阻塞**

  - 暂停期间另一个 Change 归档，只修改了与 r1 相关范围无关的 Element
  - 恢复时 r1 仍为当前，Apply 继续。

- **相关范围被修改**

  - 暂停期间另一个 Change 归档修改了 r1 覆盖位置所在的 Section
  - Apply 停止并先与用户确认设计前提是否仍成立。

- **没有绑定记录**

  - Change 没有绑定记录
  - 入口核对不阻塞，按既有准备流程继续。

- **实验后改变方案**

  - Apply 中途实验表明原定的无头登录不可行，用户回复“既然当前方法可行，那就使用当前方法”，随后说“可以继续了”
  - Apply 先呈现设计变更摘要（改用的方法、受影响的 Section 与设计决定）并等待确认；确认前不更新记录、不修改 Change 制品、不继续实现。

- **裁定已呈现的读法**

  - Apply 把一个 Review QUESTION 的两种读法交用户，用户选择较窄读法
  - 该裁定已授权修订，Apply 不再另行呈现摘要请求确认，更新记录后按定点修订继续。

### Section: 送审前按保证自查

首次进场时，Apply SHALL 从目标 Contract 及其 Acceptance Cases 独立列出本次 Change 的承诺，包括未被 Goal 或修正项点名的承诺。每项写明条件、入口及预期可观察结果；实现可满足一个结果却违反另一个时分别列出。主题名可用于分组，但不能充当承诺。恢复时对照当前目标核对同一清单，只补遗漏或更新已变化的项。关联已有证据；缺证据时写明应检查的入口与结果，不据此断言缺陷。

动手前独立识别可能遗漏的情况；修后用原先暴露问题的案例验证修复，并检查原行为应保持的相邻情况。追踪依赖同一承诺的其他入口、调用方和工作流；不同实现路径分别验证，已有证据只有覆盖同一路径和结果才可复用。分别说明发现的问题与已验证的修复。交审前回看目标 Contract 查漏，再按清单核对累计实现。

每次请求 Review（包括可选的提前部分审查）前，Apply SHALL 按共享的保证检查标准分析实现机制，在对话中展示受审工作建立或影响的每项保证、Contract、design 决定和项目声明的支持环境所覆盖的失败情况及其证据；每项证据应能检出该情况失守，范围外情况不列、不要求逐项说明理由。清单只出现在对话中，不写入 `tasks.md`、`design.md` 或其他文件；不规定表格等呈现格式。自查发现确有问题的情况时，Apply SHALL 先自行修补并再次自查，直到自己看不到问题才送审，不依赖 Reviewer 逐轮发现。

- **自查发现问题先修补**
  - 清单中“受管祖先目录是符号链接”这一情况没有能失败的证据，补测后确认实现会经过该链接
  - Apply 修复并重新自查，验证范围内的情况均有能检出失守的证据才送审

### Section: 关键路径证据先行

Apply SHALL 在送审前的保证清单中标出关键路径保证：design.md 写明关键路径保证时以其为准；design.md 未点名时，按 common 的 Key path 定义识别承载每项改进的保证，不得把未点名视为零项。

Apply SHALL 先在用户实际入口为关键路径保证取得证据，再加固其他情况，并在 change-level Review 之前完成。关键路径保证依赖外部系统（网站、第三方 API、浏览器或设备等夹具只能模拟的行为）时，SHALL 在真实环境验证，夹具结果不替代真实环境证据；纯本地逻辑以现有测试跑通用户实际入口即可。只有需要用户本人身份、凭证或亲自在场的操作才请用户配合，所需操作一次提出，其余验证由 Apply 自行运行；取不到真实环境证据时明确报告证据缺口，不以夹具结果代替。

- **合成环境通过而真实入口未跑通**
  - 自动登录 Change 的关键路径保证依赖第三方登录页；合成页面与夹具测试全部通过，真实站点尚未从用户实际入口跑通
  - Apply 不把夹具结果当作关键路径证据，不先处理导出期间挑战、排队刷新等边界情况，也不进入 change-level Review；先在真实站点取得证据，只有需要用户本人在场的验证步骤一次请用户配合，取不到时报告证据缺口

- **没有 design.md**
  - Change 未撰写 design.md
  - Apply 按 common 的 Key path 定义从保证清单中识别关键路径保证，照常先取得其证据
