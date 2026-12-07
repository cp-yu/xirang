---
entity: element-declaration
identity: project-config-loading
kind: capability-specification
parent: project-config-management
title: 项目配置
definition: 项目配置是单个息壤项目的配置读取与使用契约。它独立承载项目配置文件选择、字段校验、安全回退、有效值与默认值、语言和规则作用域、引用解析及版本元数据，为 CLI、运行时和 Agent 提供一致的项目配置；用户意图授权与实际规则执行由对应 Agent 和操作承担。
---

## MODIFIED Sections

### Section: Business Logic

项目规则 SHALL 使用当前 schema 的制品 ID。四分区差量的规则键为 `rules.semantic-delta`，它作用于 semantic-delta 制品的完整内容；`--artifact semantic-delta` SHALL 选择该规则，proposal/design/tasks 查询不混入该规则。

项目配置 SHALL 经文件选择、字段解析和归一化形成有效值，再按字段作用域供对应工作消费。

#### 文件与有效数据

读取 SHALL 优先 `.xirang/config.yaml`，缺失时选用 `.xirang/config.yml`，不合并；Windows、macOS、Linux 通过平台路径解析定位。每次 CLI 查询读取当前磁盘内容。字段独立校验，合法值经共享管线归一化，消费者不重解 raw YAML。解析层 schema 可省略；有效值为非空合法字符串。

新配置功能性默认值 SHALL 为 configVersion: 2、schema: semantic-model、decomposition: .xirang/references/model/decomposition.md、architecture.outline.definitionDepth: 2、apply.defaultIsolation: ask、git.merge.strategy: no-ff、git.branch.deleteAfterArchive: false。可选 context、rules、reach、语言覆盖和 git.commitMessage 路径以注释示例介绍。setup 使用这些默认值；适用版本迁移只补缺失的必要字段，并按精确旧值改写已失效的旧默认值，保留仍适用值、嵌套内容、注释和排版。

configVersion SHALL 是不小于 1 的整数，由 setup/update 管理，与 CLI 软件版本和工作流 schema 区分；普通解析保留真实合法值，不为无效或缺失值制造 1。Apply 未配置隔离方式时采用 ask，已有 worktree 等合法值保持。

#### 只读配置校验

`xirang config check` SHALL 对可正常解析和转换的项目配置继续按现有规则校验字段、版本与引用，配置不能升级不取消校验。YAML 解析或转换失败时报告 `CONFIG_UNREADABLE`，不从损坏内容恢复有效字段或推断引用，不追加基于推断的 `CONFIG_REFERENCE_UNREADABLE`。校验不修改配置，也不生成修复方案。

项目配置读取与校验 SHALL 保留解析告警及各自适用的字段和引用诊断，JSON 模式下诊断经结构化 stderr 输出。YAML 转换成功时，不转发 YAML 库关于集合键转为字符串的提示，不为该提示拦截 Node 进程全局告警通道。

#### 语言、背景与规则

有效语言 SHALL 优先 proseLanguage；未配置时使用 docLanguage 的有效字符串读取别名，不改写磁盘。两者均未配置时不产生覆盖。新写或改写的自然语言标题、描述、理由、目标、风险及总结遵循有效语言；SHALL/MUST、结构及模板标题、IDs、schema keys、relation types、paths、commands 和代码标识保留原文。业务规格四个固定标题保持英文，MODIFIED Section 使用 exact title。英文项目术语可嵌入目标语言，普通句子不能被示例语言覆盖。

context SHALL 为不超过 50KB 的字符串，原样保留换行、Markdown、URL、<、>、& 和引号；JSON 转义不改变解码内容。Agent 加载 common（或内部角色读取其内联的公共基础）后通过 `xirang config project --select context` 获取并读取背景。同 Agent、同项目、内容仍可用且未变时复用；切换项目、上下文丢失或自行修改相关配置后重读。用户外部编辑不触发文件监听或 session 自动刷新。缺失 context 不生成背景义务，重新读取核对不证明自然语言规则已执行。

rules SHALL 为按制品名组织的非空字符串数组，内容、Markdown 与换行原样保留，多行规则不拆分。有效配置按当前 schema 合法 artifact IDs 校验键；每个未知 ID 单独告警并列出合法 IDs，同一进程同一警告只交付一次。`config project --artifact <id>` 只返回匹配规则，空、缺失或不匹配时返回空 rules；规则是内置 Definition、Guidance、Template 之外的附加要求，不替代它们。

proseLanguage/context 作用于所有适用制品；rules 仅作用于匹配制品，缺失 context 或空/不匹配规则不产生附加义务。Apply 按需读取 apply.defaultIsolation；Archive 按需读取 git.merge.strategy、git.branch.deleteAfterArchive 和 git.commitMessage.*。非结构工作不加载分解方法，不相关工作面不取得无关操作要求。context 读取与 stageRules 作用域由 common 公共基础交付，写制品时的配置规则由 `configuration/use.md` 按需提供，修改协议由 edit reference 按需提供；已知未变配置不逐制品重复查询，不要求逐制品英文散文扫描。查询交付数据，静态指导单独承载规则。

#### 指导与 Git 路径

decomposition 与 reach SHALL 各为指向指导文件的非空路径，只接受绝对路径（含 Windows 盘符路径）或项目根相对路径，不接受内联文本；不含路径分隔符的值也按项目根相对路径解析，不再映射到 `.xirang/references/` 下的裸名称。字段缺失时分别采用默认文件 `.xirang/references/model/decomposition.md` 与 `.xirang/references/quality/reach.md`。加载不维护方法名单、不解释文件内容、不检查文件存在性；`config project --read <字段>` 与 check 检查所指文件存在且可读。

git.merge.strategy 接受 no-ff、ff-only、squash；branch.deleteAfterArchive 为布尔值。commitMessage.boundary/archive/merge 为可选项目根相对 POSIX 路径，无默认覆盖值；Archive 按场景读取已配置用户模板，否则读取 references 中对应内置模板。路径字符串不改写，平台差异仅影响物理定位。

#### 阶段规则

stageRules SHALL 为独立于 context 和 rules 的名称到字符串数组映射，支持 explore、propose、apply、archive、build、snack 六个用户阶段键，以及 reviewer、optimizer、experimenter 三个内部角色键。每个阶段仅加载 stageRules.<当前阶段>，每个内部角色仅加载 stageRules.<自身角色>，作为内置指导之外的附加要求；缺失或空数组不增加义务。离开阶段后不将其作为后续阶段规则执行，不声称清除会话记忆；规则本身不自动成为 Semantic Model 或设计制品，期间用户确认的设计决定正常交接。内部角色不继承 stageRules.apply 或其他阶段规则，也不依赖协调者转交自身规则。

stageRules 与 rules 同样保留有效字符串的原文、Markdown 和换行，空数组有效。合法键来自已登记的六个阶段与三个内部角色，不按路径或名称模式推断。context 为共同背景，rules 只约束对应制品，不借 rules.design 承载 Explore 阶段指导。
