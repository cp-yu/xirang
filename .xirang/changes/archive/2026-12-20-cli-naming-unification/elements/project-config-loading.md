---
entity: element-declaration
identity: project-config-loading
kind: capability-specification
parent: project-config-management
title: 项目配置
definition: 项目配置是单个息壤项目的配置读取与使用契约。它独立承载项目配置文件选择、字段校验、安全回退、有效值与默认值、语言和规则作用域、引用解析与格式诊断，为 CLI、运行时和 Agent 提供一致的项目配置；用户意图授权与实际规则执行由对应 Agent 和操作承担。
---

## MODIFIED Sections

### Section: Business Logic

项目 hooks 的制品点 SHALL 使用当前 schema 的制品 ID。三分区差量的点为 `semantic-delta.before`，它作用于 semantic-delta 制品的完整内容；proposal、design、tasks 的点不混入该内容。

项目配置 SHALL 经文件选择、字段解析和归一化形成有效值，再按字段作用域供对应工作消费。

#### 文件与有效数据

读取 SHALL 优先 `.xirang/config.yaml`，缺失时选用 `.xirang/config.yml`，不合并；Windows、macOS、Linux 通过平台路径解析定位。每次 CLI 查询读取当前磁盘内容。字段独立校验，合法值经共享管线归一化，消费者不重解 raw YAML。解析层 schema 可省略；有效值为非空合法字符串。

新配置功能性默认值 SHALL 为 schema: semantic-model、decomposition: .xirang/references/model/decomposition.md、architecture.outline.definitionDepth: 2、extensions: [git]、git.isolation: ask、git.merge.strategy: no-ff、git.branch.deleteAfterArchive: false。可选 context、hooks、correctionReview、optimizationReview、语言覆盖和 git.commitGuide 以注释示例介绍。setup 使用这些默认值。不按版本转换或改写配置。git.isolation 未配置时采用 ask，已有 worktree 等合法值保持。

#### 只读配置校验

`xirang config check` SHALL 对可正常解析和转换的项目配置继续按现有规则校验字段与引用。YAML 解析或转换失败时报告 `CONFIG_UNREADABLE`，不从损坏内容恢复有效字段或推断引用，不追加基于推断的 `CONFIG_REFERENCE_UNREADABLE`。校验不修改配置，格式错误随附简短修复提示和当前模板获取方式。

项目配置读取与校验 SHALL 保留解析告警及各自适用的字段和引用诊断，项目配置问题在错误及普通加载对应的警告中直接说明应向用户询问处理方式，已有决定时按决定处理。涉及字段拼写或支持值时指明如何查证。JSON 模式将诊断写入统一对象的 `diagnostics`。YAML 转换成功时，不转发 YAML 库关于集合键转为字符串的提示，不为该提示拦截 Node 进程全局告警通道。

#### 语言、背景、扩展与 hooks

有效语言 SHALL 优先 proseLanguage；未配置时使用 docLanguage 的有效字符串读取别名，不改写磁盘。两者均未配置时不产生覆盖。新写或改写的自然语言标题、描述、理由、目标、风险及总结遵循有效语言；结构及模板标题、IDs、schema keys、relation types、paths、commands 和代码标识保留原文。示例区约定标题 `Key Examples` 保持英文，MODIFIED Section 使用 exact title。英文项目术语可嵌入目标语言，普通句子不能被示例语言覆盖。

context SHALL 为不超过 50KB 的字符串，原样保留换行、Markdown、URL、<、>、& 和引号；JSON 转义不改变解码内容。Agent 加载 common（或内部角色读取其内联的公共基础）后通过 `xirang config project --select context` 获取并读取背景。同 Agent、同项目、内容仍可用且未变时复用；切换项目、上下文丢失或自行修改相关配置后重读。用户外部编辑不触发文件监听或 session 自动刷新。缺失 context 不生成背景义务，重新读取核对不证明自然语言规则已执行。

extensions SHALL 为有序列表，每项是内置扩展名或指向扩展目录的绝对路径或项目根相对路径；顺序决定同一 hook 点的拼接顺序。扩展名、目录与 `extension.yaml` 的完整有效性由 check 与 hook 读取按各自范围检查。普通加载、核心字段选择和 update 的项目配置检查 SHALL 只读取项目配置；扩展损坏不阻断核心查询。显式查询扩展字段、请求完整配置投影或运行 config check 时，SHALL 依据同一有序发现结果确认命名空间归属。只有已启用集合中合法且唯一确认的声明名才能拥有相应非保留配置根。无效、未知或重复身份不能提供扩展值，不影响其他可独立确认的合法字段。以扩展声明的 `name` 为顶层键，内置 Git 沿用 `git.isolation` 等路径。

hooks SHALL 为 hook 点名到非空字符串数组的映射，内容、Markdown 与换行原样保留，多行内容不拆分。合法键来自 hook 表，不按路径或名称模式推断；每个未知键单独告警并列出合法点，同一进程同一警告只交付一次。hooks 内容是内置指导之外的附加要求，不替代它们，排在已启用扩展的内容之后。

proseLanguage/context 作用于所有适用制品；hooks 内容只在其 hook 点生效，缺失 context 或没有内容的点不产生附加义务。Git 扩展按需读取 git.isolation、git.merge.strategy 与 git.branch.deleteAfterArchive；Apply、受托提交改进的 Optimizer 与 Archive 撰写提交说明时读取 git.commitGuide。非结构工作不加载分解方法，不相关工作面不取得无关操作要求。context 读取与 hook 作用范围由 common 公共基础交付，写制品时的配置规则由 `configuration/use.md` 按需提供，修改协议由 edit reference 按需提供；已知未变配置不逐制品重复查询，不要求逐制品英文散文扫描。查询交付数据，静态指导单独承载规则。

#### 指导与 Git 配置

decomposition、correctionReview 与 optimizationReview SHALL 各为指向指导文件的非空路径，只接受绝对路径（含 Windows 盘符路径）或项目根相对路径，不接受内联文本；不含路径分隔符的值也按项目根相对路径解析，不再映射到 `.xirang/references/` 下的裸名称。单个字段缺失时使用该字段的默认文件：

| 字段 | 默认路径 | 使用位置 |
|---|---|---|
| `decomposition` | `.xirang/references/model/decomposition.md` | 形成或重组层级 |
| `correctionReview` | `.xirang/references/quality/review-after-corrections.md` | 主 Agent 判断整轮修正后的复审 |
| `optimizationReview` | `.xirang/references/quality/review-after-optimization.md` | 主 Agent 判断累计保留优化的复审 |

指导路径原样交付。项目根相对路径用 POSIX 记法；在当前平台按项目根及路径 API 定位。各自选择的文件完整替代该项默认指导，不合并其他项。加载不维护方法名单、不解释文件内容、不检查文件存在性；`config project --read <字段>` 与 check 检查所指文件存在且可读。

git.isolation 接受 ask、branch、worktree、none；git.merge.strategy 接受 no-ff、ff-only、squash；branch.deleteAfterArchive 为布尔值。git.commitGuide 为可选的提交说明指导文件路径，接受项目根相对路径、`~/` 开头的路径与绝对路径，`~/` 按各平台用户主目录展开；没有内置默认文件，未配置时不读取任何模板。`config project --read git.commitGuide` 输出所指文件全文，文件不存在或不可读时告警并按未配置处理；指导引用的附带文件（如 `references/commit-template.md`）由 Agent 按需读取。定位使用平台用户主目录与路径解析（`os.homedir`、`path.resolve`）。路径字符串不改写，平台差异仅影响物理定位。

#### hook 作用范围

每个 hook 点的内容只在该点生效，作为内置指导之外的附加要求；空数组有效且不增加义务。阶段 `.before` 内容在离开该阶段后不作为后续阶段规则执行，不声称清除会话记忆；hook 内容不自动成为 Semantic Model 或设计制品，期间用户确认的设计决定正常交接。内部角色不继承任何阶段的 hook 内容，也不依赖协调者转交自身内容。context 为共同背景，制品点只约束对应制品，不借 `design.before` 承载 Explore 阶段指导。
