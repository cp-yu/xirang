---
entity: element-declaration
identity: guidance
---

## MODIFIED Sections

### Section: 按执行者和需要的时机组织

工作指导遵循[上下文内容设计原则](element:context-design-principles)。[Agent 工作台](element:agent-workbench)负责生成、安装、更新和校验。静态的写作与推进指导由 skill 和 reference 按需提供。

- 进入就需要的共同知识放在公共基础中。Agent 的公共入口 `xirang-common`（下称 common）还包含只有 Agent 需要的部分。
- 进入某个阶段就需要、且仅该阶段使用的内容，直接写在相应的 stage skill 正文中，不让 Agent 读完入口再另读一份必读正文。阶段指导说明职责、动作、依据、停止与确认条件、输出和交接。对公共规则只保留读取时机、本阶段特有的限制和行动时必要的提醒，如 Build 中询问是否替换、请用户确认摘要。
- 后续步骤、特定条件或多个阶段共用的知识写在专项指导中。在需要处说明何时读取，前一步不预读，即使下一步每次必经。规则的长短和详略不决定是否分开。common 不重复列出由阶段、共享内容或专项指导引出的读取入口。
- 几个阶段的工作中随时要用、没有明确读取时机的判断标准，以同一份共享片段写进各自的正文，如 Explore 和 Propose [求证方案的标准](element:change-lifecycle)。
- 每个阶段和每个 Subagent 都能从自己的入口和它指向的指导取得全部所需内容。省去别处已有的要求前，核实执行者在作出相应判断时确实能取得它。转换阶段时明确指明该读什么。执行者不必从其他阶段的写作指导推断自己的职责。

同一完整规则只在一处维护。模型写作、分解方法及其编写、动态维护、模型读取、实施与证据评价、故障诊断、代码退役、写作配置、配置修改、实验方法与分工、Decision Record 和质量协作各有自己的指导。Reviewer 也要读的[代码退役指导](element:evidence-and-diagnosis)中保留处置用户数据的授权要求。

### Section: 使用命令结果与项目配置

公共基础给出按需读取[命令使用指导](element:shared-references)的入口。其他指导只列当前任务所需的调用。日常示例省略 `--json`，保留 `--history` 等决定信息范围的参数；需要程序处理时可选命令支持的 [JSON 模式](element:results-and-diagnostics)。生成的指导中，`xirang config project --select` 一律不带 `--json`。

普通查询项目配置时，直接遵循 common 的公共基础：用 `xirang config project` 选取当前所需字段的有效值，不重新解析原始 YAML。用 `xirang config project --read <字段>` 分别读取[配置命令支持的指导文件](element:config-command)。Change 的制品状态和 Quality 状态分别用 `xirang status` 和 `xirang quality status` 查询。

公共基础指引 Agent、Reviewer 和 Optimizer 用 `xirang config project --select context` 读取[共同背景](element:project-config)，按原意遵循，包括 Markdown 和多行内容。背景的缺失、读取失败、复用与重读按该字段的规则处理。

公共基础对 [Hook](element:extensions) 使用以下表述：

> Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes `guidance`, follow each entry as its point's guidance. Hook guidance adds to built-in guidance rather than replacing it.

### Section: 写作、配置与记录的读取入口

- 编写或修订 Change 制品、Decision Record、Candidate 内容或其他受管文档前，读取 `.xirang/references/configuration/use.md`，取得[写作语言、标记、原题和成稿边界](element:writing)的要求。Propose、Snack 和 Build 在写作入口提醒。
- 设计或编写 Semantic Model 的任何部分前，读取 `.xirang/references/model/authoring.md`，取得[模型写作](element:model-authoring)的共同要求。仅修改 Relationship 或 Metamodel 时也适用；单纯查阅模型不触发。
- 形成或重组层级前取得分解指导。判断具体 Change 对已有模型的改动范围前，按[动态维护](element:model-maintenance)的要求，一并取得分解指导和维护指导。两个入口分开，独立 Build 只适用前者。
- 用户要求修改配置时才从 common 转到项目根目录下的 `.xirang/references/configuration/edit.md`。它说明授权范围、长期或仅本次生效、字段选择、内容保留、重读校验和简短报告。该入口不授予只读角色写权限。
- Apply、受委派实施改进的 Optimizer 和 Archive 在撰写提交说明前，用 `xirang config project --read git.commitGuide` 取得项目指导。隔离与合并配置由 Agent 按 [Git 扩展](element:git-extension)的指导读取。

[Decision Record](element:decision-record) 的指导按动作分为三份：

1. 为形成或修订设计开始使用记录时，以及进入 Propose 或 Build 时，取得共用的记录使用指导。它说明读取、向用户呈现、记录决定与呈现 Design Summary 的前提。
2. 写入或修订前取得写入指导。它说明确认即记录、条目写入标准和写入协议。
3. 选择、绑定记录，或把记录编入 Change 或 Candidate 时取得编译指导。Explore 不读这份指导。把记录按原名复制到 Candidate 的规则只写在 Build 的审查指导中。

### Section: 复用与读取失败

指令中的“读取”或“加载”指具备完整的当前内容。同一执行者在同一项目中可跨阶段复用仍有效且完整可用的指导，包括同一挂接点的内容。各入口不重复这项限定。补齐公共内容后继续原阶段，不重新选择或重复加载该阶段，也不预读其他挂接点。

换执行者、指导变化或所需正文不再完整可用时，重新取得所需内容。仅有“已读”记录不能代替正文。Agent 已读不等于 Subagent 已读。复用不取消对模型、Record、配置、Git 或 Quality 的适用状态检查。来源或目标变化、有相关偏移、状态未知或丢失上下文时，重新取得当前依据。

读取失败如实报告。输出截断时缩小范围或分批取回缺失部分，不能当作完整证据。缺少必需的 skill 或专项指导，报告具体阻碍，不继续依赖它的工作。项目选定的分解、动态维护或复审指导无效或不可读时，同样停止相关工作，不拿其他指导替代。
