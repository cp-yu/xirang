---
entity: element-declaration
identity: project-config-management
kind: capability-specification
parent: project-tooling-configuration
title: 配置管理
definition: 配置管理是息壤对项目配置和全局工具配置的统一管理能力。它按作用域区分两类配置，提供发现、读取、校验、有效值与默认值，并管理项目配置的格式检查与内容保护；项目内的开发要求由项目配置表达，全局配置保存工具级设置，Agent 承担用户授权判断与语义执行。
---

## Specification

### Section: Scope and Non-goals

配置管理 SHALL 管理项目开发要求与全局工具设置的独立作用域，提供配置发现、有效值、校验和项目配置格式诊断。AGENTS.md 承载普遍约定，项目配置承载可解析操作策略和有明确消费范围的要求；项目偏好仅在当前项目持久化，不提供跨项目个人偏好或平行通用提示词系统。用户授权判断及自然语言要求的实际执行由 Agent 承担。

### Section: Business Logic

配置管理 SHALL 联合提供作用域隔离、共享有效值与原件保护，使配置入口、说明和实际行为一致。

#### 配置作用域与统一定义

系统 SHALL 以当前项目 `.xirang/config.yaml` 或 `.yml` 保存项目配置，以平台用户配置目录保存全局工具设置，不把全局工具设置自动迁移为项目偏好。项目偏好使用受支持的对应字段。字段说明、合法取值、默认值、CLI 文档和 YAML 注释示例 SHALL 来自一致的配置定义；可选项以注释示例介绍，不为展示而启用。

用户 SHALL 能从 setup 完成提示、顶层 help、config 说明及 YAML 文件发现配置能力。config 展示可配置内容，config project 返回当前有效值，config check 解释可用性、来源、忽略/回退项、作用阶段/制品/操作及修正建议；说明可使用英文。用户可直接编辑或委托 Agent 修改配置。

#### 有效读取与检查

普通读取 SHALL 选择 `.yaml`，仅在其不存在时回退 `.yml`；同时存在时不合并。合法字段经共享归一化供 CLI、运行时与工作流消费，非法字段给出诊断并采用相应回退，不丢弃其他合法字段。每次 CLI 查询反映当前磁盘内容。全局读取按默认值合并有效设置，保留普通未知字段。

只读 check SHALL 支持详细文本及 JSON，聚合所有可继续检查的独立问题，返回真实有效值、显式/默认来源和对应作用域；它不证明 Agent 已执行自然语言规则。`hooks["tasks.before"]` 仅约束 tasks.md 编写。检查说明采用的文件位置，同时存在的 `.yml` 须标明未采用。Windows、macOS、Linux 的定位和判断语义一致。

#### 配置生命周期

只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

项目 SHALL 以 context 表达共同背景，以 hooks 在 hook 表登记的点（阶段与其自查、Quality 子阶段、内部角色、制品编写及阶段完成后）追加指导，以 extensions 启用注入知识的扩展。每个点的内容只在该点生效，阶段离开后不继续作为后续阶段规则；没有内容无附加要求，内部角色不继承阶段内容。项目可通过共同背景、相应作用点的 Hook 或它们引用的项目指导表达特殊验证要求，包括逐项核查。各项要求按既有作用域生效，不减免基本证据要求，也不自动改写模型承诺。项目 SHALL 通过 `correctionReview` 定制整轮修正后何时独立复审，通过 `optimizationReview` 定制优化后何时独立复审。两者分别指定独立指导，各自整份替换对应默认内容，可单独选择严格策略。Agent 在对应决策点读取并执行；这些选择不改变委派、交付或导入协议，也不使 CLI 成为流程裁决者。说明、有效查询与检查保持同一字段和作用域定义，用户确认的设计决定可正常交接。

项目配置有问题时，错误和普通加载对应的警告 SHALL 各自指引 Agent 告知用户并询问尚未决定的处理方式，拼写与支持值可通过配置说明核实。回退不授权改写文件；可用字段与诊断均按所选输出模式交付。

### Section: Edge Cases and Exception Handling

系统 SHALL 按下列条件交付诊断与结果，不以默认值冒充已验证配置。

| 条件 | 结果 |
|---|---|
| 项目配置缺失、不可读或 YAML 损坏 | 仅真实缺失可取缺省，损坏或不可读不冒充空配置；check 定位原因并退出 1；查询、check、update 不创建、恢复或修理文件，由用户或委托 Agent 处理 |
| 未初始化、未知嵌套字段、未知制品规则名、非法值或引用不可用 | check 给出原因与修正建议、说明存在的回退，退出 1；其余可检查部分继续 |
| 输入属于明确忽略名单 | 项目/全局读取忽略 profile、workflows、delivery、propose、optimization 及子项；普通读取不写磁盘，前三者给出可操作警告，propose 静默忽略；check 逐项警告并建议删除，仅有此类问题时退出 0 |
| 可选字段缺失 | 展示默认行为或无附加要求，无错误时退出 0 |
| 文件含不兼容的历史配置 | 按格式错误报告，不改写、不采用旧键或猜测对应有效值 |

### Section: Key Acceptance Cases

以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

#### Acceptance Case: 发现并使用项目配置

setup 后，提示含配置路径及 config、config project、config check 三个入口；YAML 有字段说明与可选注释示例，`hooks["tasks.before"]` 的作用限于 tasks.md。

#### Acceptance Case: 现行模板

新项目无 configVersion，读取与检查不要求版本；setup、update 不将旧键变成新键。

#### Acceptance Case: 严格检查与普通读取

未知嵌套字段与合法语言配置同时存在：普通读取仍返回合法语言；check 报具体未知字段并退出 1，文件不变。仅有 optimization 输入问题时退出 0 并警告。

#### Acceptance Case: 缺失与双扩展名

配置缺失时 check 说明位置并退出 1，update 不重建；两种扩展名同时存在时只使用 .yaml 并列出 .yml 未采用。

#### Acceptance Case: 阶段与制品要求分离

只为 hooks["explore.before"] 配置讨论方法时，Explore 使用它，Propose/Apply 不作为自己的阶段规则执行；hooks["design.before"] 继续仅约束 design 制品，check 说明两个点的作用范围。

#### Acceptance Case: 作用域独立

仅配置 `correctionReview` 要求每次修正均复审，`optimizationReview` 仍采用默认值。另在 `reviewer.before` 要求逐项核查时，该要求只在对应角色生效，不成为新的复审触发条件。说明、有效查询和检查区分各自作用范围；项目设置不改变另一项目。
