---
entity: element-declaration
identity: project-config-loading
kind: capability-specification
parent: project-config-management
title: 项目配置
definition: 项目配置是单个息壤项目的配置读取与使用契约。它独立承载项目配置文件选择、字段校验、安全回退、有效值与默认值、语言和规则作用域、引用解析及版本元数据，为 CLI、运行时和 Agent 提供一致的项目配置；用户意图授权与实际规则执行由对应 Agent 和操作承担。
---

## Specification

### Section: Scope and Non-goals

项目配置 SHALL 承担单个项目配置的文件选择、字段校验、归一化、默认值、引用解析和消费作用域，为 CLI、运行时与 Agent 提供一致数据。普通读取不修改文件；配置整体诊断、版本迁移、用户授权和实际执行由对应能力承担。

### Section: Business Logic

项目 hooks 的制品点 SHALL 使用当前 schema 的制品 ID。四分区差量的点为 `semantic-delta.before`，它作用于 semantic-delta 制品的完整内容；proposal、design、tasks 的点不混入该内容。

项目配置 SHALL 经文件选择、字段解析和归一化形成有效值，再按字段作用域供对应工作消费。

#### 文件与有效数据

读取 SHALL 优先 `.xirang/config.yaml`，缺失时选用 `.xirang/config.yml`，不合并；Windows、macOS、Linux 通过平台路径解析定位。每次 CLI 查询读取当前磁盘内容。字段独立校验，合法值经共享管线归一化，消费者不重解 raw YAML。解析层 schema 可省略；有效值为非空合法字符串。

新配置功能性默认值 SHALL 为 configVersion: 3、schema: semantic-model、decomposition: .xirang/references/model/decomposition.md、architecture.outline.definitionDepth: 2、extensions: [git]、git.isolation: ask、git.merge.strategy: no-ff、git.branch.deleteAfterArchive: false。可选 context、hooks、reach、语言覆盖和 git.commitGuide 以注释示例介绍。setup 使用这些默认值；适用版本迁移只补缺失的必要字段，并按精确旧值改写已失效的旧默认值，保留仍适用值、嵌套内容、注释和排版。

configVersion SHALL 是不小于 1 的整数，由 setup/update 管理，与 CLI 软件版本和工作流 schema 区分；普通解析保留真实合法值，不为无效或缺失值制造 1。git.isolation 未配置时采用 ask，已有 worktree 等合法值保持。

#### 只读配置校验

`xirang config check` SHALL 对可正常解析和转换的项目配置继续按现有规则校验字段、版本与引用，配置不能升级不取消校验。YAML 解析或转换失败时报告 `CONFIG_UNREADABLE`，不从损坏内容恢复有效字段或推断引用，不追加基于推断的 `CONFIG_REFERENCE_UNREADABLE`。校验不修改配置，也不生成修复方案。

项目配置读取与校验 SHALL 保留解析告警及各自适用的字段和引用诊断，JSON 模式下诊断经结构化 stderr 输出。YAML 转换成功时，不转发 YAML 库关于集合键转为字符串的提示，不为该提示拦截 Node 进程全局告警通道。

#### 语言、背景、扩展与 hooks

有效语言 SHALL 优先 proseLanguage；未配置时使用 docLanguage 的有效字符串读取别名，不改写磁盘。两者均未配置时不产生覆盖。新写或改写的自然语言标题、描述、理由、目标、风险及总结遵循有效语言；SHALL/MUST、结构及模板标题、IDs、schema keys、relation types、paths、commands 和代码标识保留原文。业务规格四个固定标题保持英文，MODIFIED Section 使用 exact title。英文项目术语可嵌入目标语言，普通句子不能被示例语言覆盖。

context SHALL 为不超过 50KB 的字符串，原样保留换行、Markdown、URL、<、>、& 和引号；JSON 转义不改变解码内容。Agent 加载 common（或内部角色读取其内联的公共基础）后通过 `xirang config project --select context` 获取并读取背景。同 Agent、同项目、内容仍可用且未变时复用；切换项目、上下文丢失或自行修改相关配置后重读。用户外部编辑不触发文件监听或 session 自动刷新。缺失 context 不生成背景义务，重新读取核对不证明自然语言规则已执行。

extensions SHALL 为有序列表，每项是内置扩展名或指向扩展目录的绝对路径或项目根相对路径；顺序决定同一 hook 点的拼接顺序。加载不读取扩展目录内容；扩展名、目录与 `extension.yaml` 的有效性由 check 与 hook 读取检查。普通加载、核心字段选择和 update 迁移 SHALL 只读取项目配置；扩展损坏不阻断核心查询或配置迁移。显式查询扩展字段、请求完整配置投影或运行 config check 时，SHALL 按已启用扩展声明确认命名空间归属；未声明或已退役的字段不作为扩展配置返回。以扩展声明的 `name` 为顶层键，内置 Git 沿用 `git.isolation` 等路径。

hooks SHALL 为 hook 点名到非空字符串数组的映射，内容、Markdown 与换行原样保留，多行内容不拆分。合法键来自 hook 表，不按路径或名称模式推断；每个未知键单独告警并列出合法点，同一进程同一警告只交付一次。hooks 内容是内置指导之外的附加要求，不替代它们，排在已启用扩展的内容之后。

proseLanguage/context 作用于所有适用制品；hooks 内容只在其 hook 点生效，缺失 context 或没有内容的点不产生附加义务。Git 扩展按需读取 git.isolation、git.merge.strategy 与 git.branch.deleteAfterArchive；Apply 与 Archive 撰写提交说明时读取 git.commitGuide。非结构工作不加载分解方法，不相关工作面不取得无关操作要求。context 读取与 hook 作用范围由 common 公共基础交付，写制品时的配置规则由 `configuration/use.md` 按需提供，修改协议由 edit reference 按需提供；已知未变配置不逐制品重复查询，不要求逐制品英文散文扫描。查询交付数据，静态指导单独承载规则。

#### 指导与 Git 配置

decomposition 与 reach SHALL 各为指向指导文件的非空路径，只接受绝对路径（含 Windows 盘符路径）或项目根相对路径，不接受内联文本；不含路径分隔符的值也按项目根相对路径解析，不再映射到 `.xirang/references/` 下的裸名称。字段缺失时分别采用默认文件 `.xirang/references/model/decomposition.md` 与 `.xirang/references/quality/reach.md`。加载不维护方法名单、不解释文件内容、不检查文件存在性；`config project --read <字段>` 与 check 检查所指文件存在且可读。

git.isolation 接受 ask、branch、worktree、none；git.merge.strategy 接受 no-ff、ff-only、squash；branch.deleteAfterArchive 为布尔值。git.commitGuide 为可选的提交说明指导文件路径，接受项目根相对路径、`~/` 开头的路径与绝对路径，`~/` 按各平台用户主目录展开；没有内置默认文件，未配置时不读取任何模板。`config project --read git.commitGuide` 输出所指文件全文，文件不存在或不可读时告警并按未配置处理；指导引用的附带文件（如 `references/commit-template.md`）由 Agent 按需读取。定位使用平台用户主目录与路径解析（`os.homedir`、`path.resolve`）。路径字符串不改写，平台差异仅影响物理定位。

#### hook 作用范围

每个 hook 点的内容只在该点生效，作为内置指导之外的附加要求；空数组有效且不增加义务。阶段 `.before` 内容在离开该阶段后不作为后续阶段规则执行，不声称清除会话记忆；hook 内容不自动成为 Semantic Model 或设计制品，期间用户确认的设计决定正常交接。内部角色不继承任何阶段的 hook 内容，也不依赖协调者转交自身内容。context 为共同背景，制品点只约束对应制品，不借 `design.before` 承载 Explore 阶段指导。

### Section: Edge Cases and Exception Handling

字段解析 SHALL 保留其他合法值，并将可定位诊断交付 stderr；check 对相同非法输入按其错误规则处理。

| 条件 | 普通读取结果 |
|---|---|
| 文件不存在 | 空读取/安全默认，不创建 |
| YAML 无法解析 | 警告并安全回退，不修复 |
| schema 为数字或空串，context/语言为错误类型 | 警告并省略对应字段；schema 缺失在解析层不告警 |
| context 大于 50KB | 报实际大小与限值并省略；恰好 50KB 接受 |
| hooks 不是映射，或某点的值不是数组 | 告警并省略该字段或该点，保留其他合法点 |
| hooks 数组含非字符串或空字符串 | 告警并只保留有效非空字符串 |
| hooks 含 hook 表之外的键 | 对每项告警并省略，不阻断其他合法点 |
| extensions 不是列表或某项不是非空字符串 | 告警并省略该项，保留其他扩展 |
| decomposition 或 reach 非字符串、空串，或项目根相对路径含反斜杠或 .. 穿越 | 告警并省略，不回退默认文件；其他字段可用 |
| git.commitGuide 为空串或非字符串 | 告警并省略，按未配置处理 |
| git.isolation 非法 | 告警并回退 ask |
| merge.strategy 非法或 branch.deleteAfterArchive 非布尔 | 分别告警并回退 no-ff 或 false |
| definitionDepth 负数或非整数 | 告警并回退 2；其他合法字段可用 |
| configVersion 缺失或非法 | 不伪造版本，不阻断其他合法字段；迁移另行拒绝 |
| context 查询失败 | 报告失败，不声称已加载，也不阻断获取诊断或编辑指导 |

加载 SHALL 忽略 profile、workflows、delivery、propose、optimization 及其子项；前三者给出可操作警告，propose 静默忽略。git.autoCommit、git.archive.commitMessage.convention、git.merge.commitMessage.convention、git.commitMessage.boundary、git.commitMessage.archive、git.commitMessage.merge 告警并省略，提示改用 git.commitGuide；stageRules、rules 与 apply.defaultIsolation 不进入有效值，告警并提示运行 `xirang update` 迁移；git.merge.messageFrom 不进入有效值。普通读取不改写磁盘，check 对明确忽略名单逐项警告并建议删除，仅有此类问题且其他配置合法时退出 0。

hooks SHALL 沿用字段独立校验：空数组合法且无附加义务。config check 将未知 hook 点或非法值按既有错误规则退出 1；不修改配置。

### Section: Key Acceptance Cases

以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

#### Acceptance Case: 独立解析字段与 hooks

schema 为 semantic-model、context 为 123、hooks["semantic-delta.before"] 为 ["Valid"]：返回 schema 和该点内容并对 context 告警。hooks["proposal.before"] 为 "not an array" 时不影响 semantic-delta；为 ["Valid rule",123,""] 时仅保留 Valid rule。

#### Acceptance Case: 语言优先与规范标记

proseLanguage: 中文 与 docLanguage: zh-CN 同时存在时使用中文；仅 docLanguage: zh-CN 时有效语言为 zh-CN。中文 prose 可写“生成 artifact 的 workflow 调用 propose”；普通英文说明不符合覆盖，canonical 标记及四个业务规格标题不翻译。

#### Acceptance Case: Context 大小与原文

1KB 及恰好 50KB 的 context 均保留；51KB 被省略并报告大小/限值。包含 Markdown、URL、<、>、&、引号及多行内容时，JSON 解码后内容相同。

#### Acceptance Case: 背景复用与自行修改

common 后进入 Explore 取得 context；切换 Apply 且背景未变、仍可用时复用，Git 扩展按需读取隔离配置。Agent 修改 context 后重新查询新值；外部修改不触发自动刷新。

#### Acceptance Case: 制品点匹配与附加性

hooks["proposal.before"] 有 Rule 1、Rule 2 时，proposal 点完整保留两条，design 点不接收它们。proposal 点要求 rollback plan 时，与内置要求同时执行，不改变 design；没有内容的点不增加义务。

#### Acceptance Case: 默认值与用户值

新配置含 configVersion 3、decomposition .xirang/references/model/decomposition.md、definitionDepth 2、extensions [git]、git.isolation ask 和 Git 默认值。已有隔离值 worktree、自定义 decomposition 及注释时，适用迁移保留它们，不恢复缺失配置文件。

#### Acceptance Case: 分解路径解析

decomposition 为 .pi/skills/xirang-project-decomposition/SKILL.md 时原样保留项目根相对路径；为 /opt/methods/c4.md 或 C:\methods\c4.md 时按绝对路径保留；为 c4 时按项目根相对路径 c4 解析，不再映射到 .xirang/references/c4.md。

#### Acceptance Case: 非法分解路径

decomposition 为含 .. 穿越的项目根相对路径时告警并省略，不隐式注入默认文件；缺失字段则使用默认文件；reach 缺失时使用 .xirang/references/quality/reach.md。

#### Acceptance Case: Git 混合默认与非法值

只配置 merge.strategy: ff-only 时保留 ff-only，分支保留值为 false，isolation 为 ask，commitGuide 未配置。rebase 或字符串 "true" 分别回退 no-ff、false；git.commitMessage.archive 被告警并省略，提示改用 git.commitGuide。git.commitGuide 为 `~/.codex/skills/git-commit-reasons/SKILL.md` 时按当前平台的用户主目录定位；所指文件不存在时 `--read` 告警并按未配置处理。

#### Acceptance Case: 可读与损坏配置的校验边界

配置可读、`configVersion: "1"` 且 decomposition 指向不存在的 `xirang-semantic-refinement.md` 时，config check 报告版本无效和 `CONFIG_REFERENCE_UNREADABLE`。相同旧值出现在无法解析或转换的 YAML 中时（包括根层显式值、别名和合并源），config check 只报告 `CONFIG_UNREADABLE`，不返回有效配置，不改动原始字节。

#### Acceptance Case: 集合键转换提示与有效诊断

`optimization` 下的复合键 `? [a, b]` 可成功转换，独立的 decomposition 引用缺失时，`config project` 保留有效字段，`config check` 报告退役字段和 `CONFIG_REFERENCE_UNREADABLE`；两者均不发出集合键转换提示。

#### Acceptance Case: 版本与忽略输入

configVersion: 1 保留真实整数；字符串 "1"、0 或缺失不变成 1。optimization 输入不进入有效值，仅有此问题时 check 警告并退出 0，文件不变。

#### Acceptance Case: 阶段 hook 隔离与交接

hooks["explore.before"] 为 ["每次只讨论一个问题"]，hooks["apply.before"] 为 ["优先遵循本项目实现边界"]：Explore 仅取得前者，Apply 仅取得后者；Explore 中已确认的设计可交接，Explore 的执行规则不继续约束 Apply，内部 Optimizer 不自动继承 Apply 内容。

#### Acceptance Case: 空点与非法点

hooks["explore.before"] 为 [] 时沿用内置指导；hooks["planner.before"] 为 ["自动规划"] 是未知点，普通读取告警并省略、check 退出 1；合法 apply 点仍保留；hooks["optimizer.before"] 为 ["保留回归测试"] 合法，只由 Optimizer 取得。数组 ["保留原文",123,""] 仅保留第一项并报告无效成员。

#### Acceptance Case: 未迁移的旧键

configVersion 2 的配置仍含 stageRules.apply 与 apply.defaultIsolation：普通读取不把它们作为有效值，告警并提示运行 `xirang update`；运行后它们分别成为 hooks["apply.before"] 与 git.isolation。
