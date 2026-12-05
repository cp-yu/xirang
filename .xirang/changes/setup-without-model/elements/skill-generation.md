---
entity: element-declaration
identity: skill-generation
kind: capability-specification
parent: agent-workbench-projection
title: 公共与阶段 Skill 交付
definition: 公共与阶段 Skill 交付是息壤工作指导面向用户 Agent 的投影契约。它独立承载 common 与六个阶段的入口、内容分工、配置和语义读取、按需指导、阶段行为及合法 frontmatter；共享生成与同步由工作面整体负责，内部角色和专项 reference 的完整内容由各自交付能力承担。
---

## MODIFIED Sections

### Section: Edge Cases and Exception Handling

指导 SHALL 对实际缺口采用下列边界：缺少 context 不制造要求，查询失败报告且不伪称成功，不引入监听；无法读取配置选中的分解方法时停止结构工作，不替换方法。阶段按 CLI 在当前入口报告的状态与可用来源行动。常驻指导不分阶段铺陈首建流程，不要求为判别首建额外运行检查或加载专项说明；已有对象按需读其 Formal 原文，新增对象的目标取自已确认设计和 Change，不向 Formal 索取不存在的原文。已有模型损坏时，只读探索可声明限制并使用部分证据，编译或写入语义的工作不得视为空基准。

来源或目标变化、相关 drift、状态未知及上下文丢失 SHALL 触发所需当前依据重读；普通阶段复用不取消 Record、模型、配置、Git 或 Quality 检查。读取输出被截断时缩小或分批取得缺失内容，不能当作完整证据。缺少实质用户决策时停在适用确认点，已进入阶段不代表获得决定授权。生成 frontmatter 含特殊字符时必须仍可解析，不能以表面无引号文本假定正确。

### Section: Key Acceptance Cases

以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

#### Acceptance Case: 双向入口不循环

只加载 common 后说“进入 Explore”：加载 Explore。直接加载 Explore 且 common 缺失：补读 common 后继续 Explore，不重新路由或要求用户手动补调。

#### Acceptance Case: 阶段复用与新 Agent

同项目从 Explore 到 Propose，公共指导仍有效则只补新增需求；新委派的 Reviewer 独立取得自己的公共依据，保持只读角色。

#### Acceptance Case: 配置按需消费

进入 Explore 后读取 context，不无条件加载 Apply 隔离或 Archive Git；用户请求修改配置才加载 edit reference。

#### Acceptance Case: 分解方法与缺口

Contract-only 修改不读分解方法；结构工作取得配置路径后文件不可读，则停止该工作；用户创建方法时加载编写指南并保存独立项目文件。

#### Acceptance Case: 渐进模型读取

impact 返回多个身份时，只 query 当前判断需要的完整语义；整体上下文丢失时恢复 outline，输出截断时取得缺失内容，不用旧摘要补猜。

#### Acceptance Case: Snack 证据和条件调和

仅有 staged 变更时也能定位影响；制品与实现、模型一致时不重写，缺失语义时形成 Delta；任一情形都不生成 tasks.md。

#### Acceptance Case: 合法 Frontmatter

description 含 sync:、双引号或换行，在 setup/update 交付的 YAML 中可解析，字段值与原模板语义一致。

#### Acceptance Case: 直接入口与跨阶段隔离

直接进入 Propose 时加载 stageRules.propose；从 Explore 切换 Apply 时取得 stageRules.apply，不沿用 Explore 执行规则。common 的 context 可以复用，已确认的设计决定继续交接。内部 Reviewer/Optimizer 保持受托角色，不自动加载 stageRules.apply。

#### Acceptance Case: 随时切换阶段

Propose 展示修订版本后用户说“开始实现”：直接进入 Apply 并执行其入口核对，不追问是否接受整份 Change。Apply 中用户说“取消应优先于重试，按这个改”：Agent 先呈现简短设计变更摘要（改了什么、影响哪些 Section 或决策）并等待用户确认，确认后依序更新记录、由 Propose 更新 Change 与覆盖、再回到 Apply，不要求用户逐个调用阶段。Apply 中用户对 Agent 已呈现的 Review QUESTION 读法作出裁定：该裁定即授权相应修订，不再请求确认。用户只说“取消优先”：只记录设计确认，不自动开始实现。

#### Acceptance Case: 隐含跨阶段先确认阶段计划

在 Explore 中用户说“实施”：Agent 先告知将经过 Propose 与 Apply 并征求同意，同意前不写 Change 制品，也不开始实现。用户同意后，Propose 完成时呈现 Change 摘要并直接进入 Apply，不再停下等待整体审阅或另行请求开工授权；摘要仍指出 Propose 自行补充的一个默认超时及其依据与位置和一条非阻塞警告，但不因此停下；Propose 中发现会扩大范围的缺口时仍停下请用户裁决。用户说“propose 然后 apply”：不再确认阶段计划，进入 Propose 与 Apply 时分别告知。

#### Acceptance Case: 阶段转变告知随工作发出

用户已点名“propose 然后 apply”，Propose 完成：Agent 告知进入 Apply，并在同一回复中发出 Apply 入口核对的工具调用；只有文字告知、没有后续工作而结束回合，不通过。

Apply 中无头登录失败：Agent 告知转入方案实验并在同一回复中开始实验，不停下征求同意。实验表明需要重新设计、Agent 判断应回到 Explore 时，先告知将经过的阶段并取得用户同意，同意前不转入。

#### Acceptance Case: 决策分级

一批待决事项中，“是否扩大到另一个子系统”属第 1 类，一次只问这一个问题并附推荐；“同时只开一个验证窗口”可从已确认约束推出，属第 2 类，Agent 自定并在该问题所在回复中附依据一并呈现，不单独停下；“某接口是否返回所需字段”可由查询或实验得出，属第 3 类，先查证而不询问。用户回答第 1 类问题而未对推导提出异议：该推导记录为 Agent 推导，不标为用户确认；用户之后推翻时按新意见修正。用户说“直接写，不要问我”而第 1 类问题仍未决：报告阻碍，不猜测。

#### Acceptance Case: 关键路径定义

一个 Change 包含两组改进：承载每组改进的保证都是关键路径保证，其中任一失守即判定 Change 未达成目的。common 只给出该定义；阶段义务从各阶段指导读取，common 不列举。

#### Acceptance Case: 大输出写入文件

运行完整测试套件时，主 Agent 将输出写入文件，只读取失败项与汇总统计；Reviewer 运行测试、Experimenter 保存页面 dump 时同样先写入文件，只读取相关片段，不把完整输出读入上下文。

#### Acceptance Case: 外部系统按需入口

设计依赖第三方网站登录流程时，Agent 经 common 按需指导表读取 `.xirang/references/implementation/external-systems.md`；只涉及本地逻辑的工作不读取。Explore skill 与 `apply/implementation.md` 中没有该 reference 的另设触发句。

#### Acceptance Case: 读取指令不等于重读

同一 Agent 在 Explore 已读取 `records/use.md`，切换到 Build 时遇到“MUST read”该文件的指令：内容仍完整可用则直接复用；上下文丢失或文件已更新则重新读取。

#### Acceptance Case: Propose 渐进读取

进入 Propose 时只读取 skill 与所需公共指导；准备阶段发现影响目标的决策缺口而停止时，未读取 `propose/drafting.md` 或 `propose/closing.md`。准备通过后读取起草 reference 写制品，制品全部完成后才读取收尾 reference 执行一致性门禁与覆盖。

#### Acceptance Case: Build 续做只读当前阶段

新会话续做一个已写完 Candidate、尚未校验的 Build：Agent 先判断处于校验与审阅阶段，只读取 `build/review.md`，不读取 `build/authoring.md` 或 `build/promotion.md`；审阅发现问题回到编写时才读取 `build/authoring.md`。

#### Acceptance Case: Apply 从 Seal 续做

Apply 恢复时 Review 与 Opt 已完成、尚无 Seal：Agent 先完成当前 Change、Record 覆盖、制品、语义就绪、隔离和证据适用性检查，再读取 `quality/seal.md`。允许读取准备所需的公共指导及当前步骤需要的依赖（例如 Quality CLI schema）；Seal 成功后读取输出指引。期间仍具备 skill 中 Quality Coordinator 的共用规则与授权后推进至输出步骤的规则，不读取 `quality/review.md` 或 `apply/implementation.md`，也不读取 `quality/optimization.md`。若有影响交付的改动未经验证，不能用旧证据直接 Seal。

#### Acceptance Case: Apply 实施前读取实施指导

新进入 Apply 并获准实施一个目标：Agent 完成准备后、首次编辑前读取 `apply/implementation.md`；同一会话中后续修正复用已读内容，不重复读取。实施中自查发现同一保证在修正后再次失守时，Agent 在再次编辑前读取 `apply/repeated-failure.md`；未出现再次失守的实施不读取该文件。

#### Acceptance Case: 首建指引不进入日常流程

在一个刚完成 setup 的项目，Agent 从正常模型查询取得继续探索的依据，在用户确认后记录设计；Propose 相对空基准形成完整 Change。新会话恢复 Apply 时，从 status 给出的读源取得经校验的目标，不要求先 Build 或额外查阅首建文档，未获实施授权不开工。在另一个已有有效非空模型的项目执行相同阶段，Agent 不为识别首建多跑检查，日常输出和必读工作面不增加首建教程。
