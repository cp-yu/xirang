# 术语表

本文是息壤项目术语的唯一来源，规定每个概念的规范名、中文名、允许的简称和不再使用的写法。适用范围包括 Semantic Model、CLI 对外文本、Agent 提示词和项目文档。

> 状态：第一版，各节已讨论确定。

## 使用约定

- **专名保留英文。** 定义层级中的概念和本表收录的专名，在中英文正文中都写英文规范名。中文名用于首次出现时括注，以及口头讨论，例如“Change（变更）”。
- **简称。** 只能使用“简称”一栏列出的写法，并遵守该栏写明的条件。没有列出简称的，一律写全称。
- **不再使用。** “不再使用”一栏是修订正文时的检索依据。这些写法出现在正文中时，应改为规范名。
- **释义与定义。** 本表只给一句话释义。权威定义以 [`xirang-definition.md`](../xirang-definition.md) 为准；两者不一致时，以定义层级为准，并修正本表或定义层级中的错误一方。
- **标识符。** 命令名、identity、JSON 键、文件名等标识符只登记与术语的对应关系。标识符改名需要通过 Change 进行，在改名前保持原样。

## 1. 模型结构

| 规范名 | 中文名 | 简称 | 不再使用 | 释义 | 关联标识符 |
|---|---|---|---|---|---|
| Semantic Model | 语义模型 | 模型（不致歧义时） | Formal、Formal Semantic Model、Formal Model、正式模型、semantic directory、architecture（指 Semantic Model 时） | 项目用户意图的结构化语义表达 | `.xirang/model/` |
| current Semantic Model | 当前语义模型 | — | Formal 及其变体（同上） | 与 Expected Semantic Model、Candidate 对比时，指当前已生效的 Semantic Model | 状态取值 `current`（现为 `formal`）；字段 `semanticModelFingerprint`（现为 `formalFingerprint`）；改名随 CLI 命名统一实施 |
| Expected Semantic Model | 目标语义模型 | — | Target Semantic Model、Expected Model、目标模型、期望模型、目标态、目标状态、目标稳态 | 由当前 Semantic Model 与一个 Change 的 Semantic Delta 共同确定的目标模型状态 | `xirang expected`、`model/expected.md` |
| Candidate Semantic Model | 候选语义模型 | Candidate | 候选模型源、单用的“候选”；正文中小写的 candidate | Semantic Model Build 中由 Agent 编写、经校验后可提升为 Semantic Model 的完整模型 | `xirang candidate` |
| Metamodel | 元模型 | — | — | 定义 Semantic Model 的语义记法，声明 Element Kinds 与 Relationship Kinds | `metamodel/` |
| Element | 元素 | — | 单元、语义单元、实体、对象（作为 Element 的同义词时）；正文中小写的 element | 项目在某一抽象层级上可独立理解的语义单元 | `elements/` |
| Element Kind | 元素类型 | Kind（上下文明确时） | 单用的“类型”（指 Kind 时）、普通 Element | Metamodel 声明的 Element 种类，可定义其实例共享的语义 | frontmatter 字段 `kind` |
| Relationship Kind | 关系类型 | Kind（上下文明确时） | 单用的“类型”（指 Kind 时） | Metamodel 声明的 Relationship 种类 | `relationships/<kind>.yaml` |
| Element Declaration | 元素声明 | Declaration | Element Definition、Declaration Definition | 声明 Element 的 identity、Element Kind、概要与层级位置 | frontmatter；概要存于字段 `definition` |
| Element Contract | 元素契约 | Contract | 合约、合同；用 Specification、承诺指称 Contract 本身 | Element 在一个模型状态中、其自身抽象层级上的完整规范性语义 | 现行标题 `## Specification`，将改为 `## Contract`；Kind 字段 `contract` |
| Section | 规范节 | — | Requirement（定义层级旧名）、大点、区、章节 | Element Contract 中可独立演进的规范条目，也是 Semantic Delta 作用于 Contract 的单位 | `### Section: <标题>` |
| Example | 示例 | — | Acceptance Case、Scenario（定义层级旧名）、验收案例、验收场景、验收用例、单用的“案例”、用例 | 可选的补充内容：以具体条件、动作与结果证明或补足 Contract 中其他 Section 的规范，具有规范效力；不是每份 Contract 都必须提供。概念上对应 Specification by Example 中说明规则的关键示例 | 现行语法 `#### Acceptance Case: <名称>`，改名待实施 |
| Key Examples | 关键示例 | — | Key Acceptance Cases、关键验收案例 | 承载 Examples 的 Section | 现行语法 `### Section: Key Acceptance Cases`，改名待实施 |
| identity | 标识 | — | 身份、稳定身份（指 identity 时）；正文中的 elementId、element ID；未定义的 FQN | 引用语义对象的唯一依据，不由文件路径或语法位置决定 | frontmatter 字段 `identity` |
| Relationship | 关系 | — | 联系、relation；edge（图呈现以外的场景） | Elements 之间显式、类型化的语义联系，identity 由 source、Relationship Kind 与 target 共同确定 | — |
| View | 视图 | — | 视角（指 View 时） | Semantic Model 面向用户的呈现层，不引入规范性语义 | `views/` |
| Authored View | 声明视图 | — | — | 由用户显式声明并持久化的 View | — |
| Derived View | 派生视图 | — | — | 由 Semantic Model 或 Change 确定性派生的 View | — |
| Model View | 模型视图 | — | Full Model（指视图对象时）、原生视图 | 由当前 Semantic Model 派生的默认 View | identity `model`；界面标签与 `full-model` 待定 |
| Change-derived View | Change 派生视图 | — | — | 由当前 Semantic Model 与一个 Change 派生的 View | — |
| Project Root | 根元素 | — | root element、树根 | 表达项目意图的唯一最高层 Element | 文件系统根目录写作 project root directory / 项目根目录 |

## 2. Change 与推进过程

| 规范名 | 中文名 | 简称 | 不再使用 | 释义 | 关联标识符 |
|---|---|---|---|---|---|
| Change | 变更 | — | 用“制品”“Change 制品”指称 Change 本身 | 经用户授权的项目演进单元，由 Semantic Delta 与 Change Plan 组成 | `.xirang/changes/<name>/` |
| active Change | 活动 Change | — | — | 已创建、尚未归档的 Change | — |
| Semantic Delta | 语义差量 | Delta（同一文档中首次写全称后） | 单用的“差量”、差异、Change Delta、semantic difference | 相对当前 Semantic Model 声明的一组 Entries，与其共同确定 Expected Semantic Model | `xirang delta`、`.delta-noop` |
| Semantic Delta Entry | 语义差量条目 | Entry | 操作、节点（指 Entry 时） | Semantic Delta 的组成单位，由 operation、entity type 与 identity 构成 | — |
| operation | 操作类型 | — | 修改语 | Entry 的应用方式，取值为 ADDED、MODIFIED、REMOVED | — |
| Change Plan | 变更计划 | Plan | 约定、提案（指 Plan 时）；用 proposal 指称整个 Change | 记录 Change 的意图、决策与执行安排，不独立定义目标语义 | `proposal.md`、`design.md`、`tasks.md` |
| Realization | 落实 | — | 落实过程维；把“落实过程”当专名用 | 将用户意图落实为项目状态的维度，由推进过程与协作结构共同描述 | — |
| Semantic Model Build | 语义模型构建 | Build（上下文明确时） | 首建、初始 Build、首次 Build | 构建或重建 Semantic Model 的过程：编写 Candidate，经校验和用户确认后提升 | `xirang candidate`；skill `xirang-build` |
| promotion | 提升 | — | 模型提升；把“原子提升”当名称用（“原子”作描述可以保留） | CLI 以 Candidate 原子替换 Semantic Model 的动作 | `xirang candidate promote` |
| Change Realization | 变更落实 | — | — | 落实单个 Change 的过程，包括 Change Formation、Change Implementation 与 Archive | — |
| Change Formation | 变更形成 | Formation | — | 形成完整 Change 的阶段 | — |
| Intent-first Path | 意图优先路径 | — | — | 从用户意图出发，经 Explore、Propose 先形成 Change 再实现的路径 | — |
| Implementation-first Path | 实现优先路径 | — | — | 从已发生的实现出发，经 Snack 形成 Change 的路径 | — |
| Explore | 探索 | — | — | 澄清用户意图、范围、影响和设计的阶段；也是对应的 Agent role | skill `xirang-explore` |
| Design Exploration | 设计探索 | — | — | Explore 中澄清和确认设计的阶段 | — |
| Design Summary | 设计摘要 | — | 单用的 Summary | Design Exploration 形成、不持久化的已确认设计 | — |
| Change draft | Change 草案 | — | Change 雏形 | Explore 交给 Propose 的成果，即 Design Summary | — |
| Propose | 提案 | — | — | 把 Change draft 形成完整 Change 的阶段；也是对应的 Agent role | skill `xirang-propose` |
| Snack | —（首次出现时括注“实现先行形成 Change”） | — | — | 从已发生的实现出发、对照 Semantic Model 形成或调和 Change 的阶段；也是对应的 Agent role | skill `xirang-snack` |
| Change Implementation | 变更实施 | Implementation | — | 依据完整 Change 落实项目、验证结果并处理发现的阶段 | — |
| Apply | 实施 | — | 用“实现”“落实”指 Apply 阶段时 | 以 Expected Semantic Model 为目标实施改动、组织审查并判断完成；也是对应的 Agent role。“应用”专指把 Delta 应用到 Semantic Model | skill `xirang-apply-change` |
| Quality | 质量 | — | — | 通过独立 Review、发现处置与可选 Optimization 提供实施判断依据 | `.quality.json`、`xirang quality` |
| Verification | 验证 | — | Guarantee check、保证检查 | 以客观证据判断工作成果是否满足规定的要求 | — |
| Validation | 确认 | — | 用中文“确认”指 Validation | 以客观证据判断工作成果在预期使用场景下是否满足用户的实际需要。中文正文一律写英文，“确认”只表示用户确认 | — |
| Review | 审查 | — | Assessment（指审查活动时）、单用的“评估” | 系统地分析和评价工作成果及相关证据，识别问题、风险和不足，形成有依据的判断；可服务于 Verification、Validation 或两者 | `xirang quality review` |
| Self-review | 自查 | — | 送审前自检 | 委派 Review 前，主 Agent 对受审范围内工作成果的审视 | — |
| Overall Review | 整体审查 | — | Overall Assessment | 对当前提交的独立整体评价 | — |
| Follow-up Review | 复审 | — | Reassessment | 修正或优化后针对其实际影响的独立审查 | `reviewKind: follow-up`；对象 `followUp` |
| Review after Corrections | 修正后复审 | — | Reassessment after Corrections | 针对修正的 Follow-up Review | 配置键 `correctionReview` |
| Review after Optimization | 优化后复审 | — | Reassessment after Opt | 针对优化的 Follow-up Review | 配置键 `optimizationReview` |
| Propose Review | Propose 审查 | — | Post-propose Validation、Readiness | Propose 后对完整 Change 计划与目标模型的审查 | 元素 identity `post-propose-validation` |
| conclusion | 审查结论 | — | assessment（指审查结论时） | Review 意见中与 recommendation 并列的结论 | JSON `conclusion` |
| check | 校验 | — | validate、validation（指 CLI 确定性校验时） | CLI 依确定性规则进行的校验；通过只表示满足本次执行覆盖的规则，不等于完成 Verification 或 Validation | `xirang check`、`arch check`、`candidate check`、`record check` |
| Acceptance Criteria | 验收标准 | — | Testing Strategy、`## Verification`（design.md） | 说明每项改进及 Change 整体成功的条件、可观察结果与所需证据 | `design.md` `## Acceptance Criteria` |
| Optimization | 优化 | — | OPT、正文中的 Opt | 整体 Review 发现处理后按需开展的行为保持改进 | 标识符 `opt`（如 `xirang quality opt`） |
| Archive | 归档 | — | Change Closure、Closure、收束、收尾、封存、留档 | 应用 Semantic Delta 并归档 Change 的阶段，或在放弃时不应用 Delta、只归档；也是对应的 Agent role | `xirang archive`、`changes/archive/`、`--abandon` |

## 3. 协作结构

| 规范名 | 中文名 | 简称 | 不再使用 | 释义 | 关联标识符 |
|---|---|---|---|---|---|
| Participants | 参与者 | — | 行为主体 | 参与意图授权、语义判断与项目落实的用户与 Agents | — |
| User | 用户 | — | — | 表达并确认用户意图、作出关键授权的参与者 | — |
| Agent | Agent（不译） | — | 代理、智能体 | 代表息壤推进 Realization 的执行者，泛指时使用 | — |
| main Agent | 主 Agent | — | 协调者、Coordinator、Master Agent、默认执行身份 | 与用户交互、端到端编排 Realization 并委派 Internal Agents 的 Agent；与 Internal Agents 对比时使用 | — |
| Agent role | Agent 角色 | role | 工作身份、执行身份、执行主体 | main Agent 在不同阶段承担的职责身份：Project Build、Explore、Propose、Snack、Apply、Archive | 元素 identity `*-role` |
| Project Build | 项目构建 | Build（上下文明确时） | — | 构建或重建 Semantic Model 的 Agent role | `project-build-role` |
| Internal Agents | 内部 Agent | — | 内部角色、子 Agent；正文中的 subagent、受托者 | 在独立上下文中受托调查并交付结果的 Agent | — |
| Reviewer | 审查角色 | — | — | 独立评价受审提交的 Internal Agent | `reviewer` |
| Optimizer | 优化角色 | — | — | 受托进行行为保持优化的 Internal Agent | `optimizer` |
| Experimenter | 实验角色 | — | — | 受托通过实验回答方案可行性问题的 Internal Agent | `experimenter` |
| delegation | 委派 | — | 委托、受托、交给 | main Agent 把调查、评价、优化或实验交给 Internal Agent | CLI 标识符 `assignment` |
| Agent Exchange | 本地协作空间 | Exchange | 本地交接空间 | 原始项目根下由 Git 忽略的本地目录，供委派交接上下文与原始交付 | `.xirang/exchange/` |
| Interaction Surfaces | 交互界面 | — | 命令面、单用的“界面”、surface | 供用户与 Agents 配置、理解和操作息壤的界面，包括 CLI 与 Semantic Browser | — |
| CLI | 命令行界面 | — | — | 息壤的配置与确定性操作界面 | `xirang` |
| Semantic Browser | 语义浏览器 | — | 作为产品名的 Web、单用的 Browser、浏览器 | 在浏览器中以 Views 呈现 Semantic Model 与 Change 的可视化界面 | 元素 identity `web` |

## 4. 工作制品、CLI 与工具

| 规范名 | 中文名 | 简称 | 不再使用 | 释义 | 关联标识符 |
|---|---|---|---|---|---|
| Decision Record | 决策记录 | Record | Decision Recording、设计记录、确认记录 | 独立保存用户决策依据的记录，按上下文绑定 Change 或 Build；维护它的机制称为“Decision Record 机制” | entity `confirmed-design-record`；元素 identity `design-record`、`confirmed-design-record`；`.xirang/records/`；`xirang record` |
| improvement goal | 改进目标 | — | 单用的“目标”（指改进目标时） | Change 要达成的改进，在 `proposal.md` 中说明 | — |
| implementation goal | 实施目标 | Goal | 单用的“目标”（指实施目标时） | `tasks.md` 中 `## Goals` 下的任务 | `## Goals`；JSON `goals` |
| Required Corrections | 必要修正 | — | 修正组、待办修正（作名称时） | `tasks.md` 中需要跟踪的修正 | `## Required Corrections`；JSON `corrections` |
| artifact | 制品 | — | 工件、产物（指 Change 文件时） | Change 中各文件的统称，包括 Change Plan 文件与 Semantic Delta 文件；不指 Change 本身 | `definitions/change-artifacts.yaml` |
| guidance | 工作指导 | — | guide、knowledge file | 息壤生成给 Agent 的指导内容的统称，包括 skill、reference 与 Internal Agent 提示词 | `guidance/` |
| skill | Skill（技能） | — | 旧 command 文件 | 安装到 Agent 工具中的阶段入口指导 | `xirang-*` |
| reference | Reference（参考指导） | — | guidance file（指单个文件时） | 按需读取的专项指导文件 | `.xirang/references/` |
| Hook | Hook（挂接） | — | — | 项目在指定位置向工作指导追加要求的扩展机制 | `.xirang/hooks.md` |
| hook point | 挂接点 | — | hook 点、注入点 | Hook 可以追加内容的具名位置 | 如 `apply.before`；字段 `guarantee`（对外输出为 `when`） |
| Agent tool | Agent 工具 | — | AI tool、单用的 tool | Claude Code、Codex 等承载 Agent 的工具 | — |
| Agent workbench | Agent 工作台 | — | 工作面、Agent 工作面、工具表面、工具工作面 | 息壤为所选 Agent 工具生成并同步的 skills、references、agents 等文件 | 元素 identity `agent-workbench-projection` |
| workspace | 工作区 | — | Xirang 项目（指 `.xirang/` 时）、changes directory | 项目中的 `.xirang/` 目录及其内容 | `.xirang/` |
| project root directory | 项目根目录 | — | 单用的“项目根”“root” | 项目仓库的根目录 | — |
| original project root | 原始项目根 | — | 原始根、源工作区 | 隔离检出前的项目根目录，Agent Exchange 位于其下 | `sourceRoot` |
| project configuration | 项目配置 | config | 项目文件、单用的“配置文件” | 项目级配置 | `.xirang/config.yaml`；`xirang config` |
| global configuration | 全局配置 | — | 全局工具设置、全局工具配置、全局设置 | 用户级的工具配置 | — |
| diagnostics | 诊断 | — | 报错、问题（指结构化诊断时） | CLI 输出的结构化错误、警告与提示 | JSON `diagnostics` |

## 5. 通用用词约定

本节约定容易混用的普通用词。表中“不再使用”的写法在修订正文时替换。

| 用词 | 用法 | 不再使用 / 替换 |
|---|---|---|
| 验证 | 中文正文可作 Verification 的中文名，普通用法也应与其含义一致 | — |
| 确认（confirm） | 只表示用户认可某项内容准确表达了自己的意图，如确认设计、Candidate、措辞 | 用“确认”指 Validation；“确认记录” |
| 授权（authorize） | 用户允许 Agent 执行某个动作或状态转换，如实施、写入、归档 | 批准、approval（按意思改为“确认”或“授权”） |
| 审查 | Review 活动，由 Agent 进行；中文正文可作 Review 的中文名 | — |
| 审阅 | 用户阅读呈现内容以作出决定，如审阅摘要（review digest）、审阅投影（`--review`）。英文正文中首字母大写的 Review 只指审查活动；用户审阅除固定标识符外写 inspect 或 read | 用“审查”指用户审阅 |
| 校验 | 只指 CLI 确定性校验（check） | 用“校验”指 Agent 或用户的判断 |
| 核实 / 核对 / 检查 | 普通词。核实：查证事实；核对：对照依据逐项比对；检查：一般查看 | 用它们代替 Verification、Review 或校验 |
| 交付 | 两种用法：Change 的交付，即 Archive 中不放弃的路径，与放弃（abandon）相对；Internal Agent 把结果交回 Exchange | 泛指“提供 / 输出”的用法，改为提供、输出或返回 |
| 失守 | — | 不再使用，改为“未满足要求”或“已证实的问题”（confirmed failure） |
| 落实 / 实施 / 应用 / 实现 | 落实：Realization；实施：Apply；应用：把 Semantic Delta 应用到 Semantic Model；实现：项目的代码与行为 | 用“实现”“落实”指 Apply 阶段 |
| 委派 | main Agent 把工作交给 Internal Agent | 委托、受托 |
| 阶段（stage） | Change Realization 中的 Explore、Propose、Snack、Apply、Archive 及 Semantic Model Build 等推进步骤 | 用 workflow、工作流指代阶段 |
| 工作流程（workflow） | 某个阶段内部的执行流程，如 Apply 的工作流程。整个 Change 生命周期写 Change Realization；skill 就写 skill（如 stage skill） | 工作流；用 workflow 指代阶段、skill 或 Change 生命周期（如 managed workflow skills、change workflow）。元素 identity（如 `apply-workflow`）与代码模块名不改 |
| 投影（projection） | 由权威来源派生的呈现或输出，本身不作为语义来源，如 Agent 工作台投影、instructions / templates 投影、审阅投影 | — |
| 目标 | 单用时只作普通词；概念写全称：目标语义模型、改进目标、实施目标 | 用单用的“目标”指上述概念 |
| 模型 | 单用时指 Semantic Model（不致歧义时）；指大语言模型时写 LLM | 用单用的“模型”指 LLM |

## 已退役的术语

以下概念已不再存在，正文中不应再使用。仍出现在现有文本中的，记入“与现有文本的差异”。

| 术语 | 说明 |
|---|---|
| Definition Framing、Definition Framing Operations | 原 Explore 中先确认结构定义的阶段及其 CLI 操作，现已移除 |
| Change Structural Definition | 原 Definition Framing 持久化的结构目标；CLI 遇到旧格式记录时报错，要求用户显式处理 |
| Requirement、Scenario | 由 Section、Example 取代 |
| Acceptance Case、Key Acceptance Cases | 由 Example、Key Examples 取代；语法与协议改名通过单独的 Change 实施，完成前现行语法保持不变 |
| Change Closure | 由 Archive 取代 |
| Guarantee check、Overall Assessment、Reassessment、Post-propose Validation | 由 Verification and Validation guidance、Overall Review、Follow-up Review、Propose Review 取代 |

## 与现有文本的差异

本表已确定、但现有定义层级或模型尚未对齐的项。对齐工作按 [用词调研 TODO](../.xirang/docs/terminology-audit/README.md#后续-todo) 进行。

| 本表 | 现有写法 | 位置 |
|---|---|---|
| Section / Example | Requirement / Scenario | `xirang-definition.md` 定义层级第 4、5 层及正文 |
| Example（示例），可选的补充内容 | Acceptance Case；“验收场景……是验收与验证的规范依据” | 元素 `acceptance-case` 的定义与 Contract |
| `#### Example:`、`### Section: Key Examples` | `#### Acceptance Case:`（83 个模型文件、798 处）、`### Section: Key Acceptance Cases` | 模型语法；解析器 `src/core/parsers/section-text.ts`、序列化、校验、语义 diff；`guidance/` 写作指导；用户项目的现有模型 |
| Example 相关协议名（待定） | JSON 字段 `acceptanceCases`、diff 类型 `acceptance-case`、元素 identity `acceptance-case` | `arch query`、`candidate` 输出；`src/core/semantic-diff.ts` |
| Archive | Change Closure | `xirang-definition.md` 定义层级；元素 `change-closure` |
| operation（操作类型） | 修改语 | `xirang-definition.md` §Semantic Delta、§Semantic Delta Entry |
| identity（标识） | 稳定身份 | `xirang-definition.md` 多处 |
| current Semantic Model | Formal、正式模型 | 模型元素、CLI、提示词多处 |
| Agent role（Agent 角色） | 工作身份、执行身份 | `xirang-definition.md` §Realization、§Agent 等 |
| main Agent | 定义层级中的 Agent 节点；正文中的“主 Agent”无定义 | `xirang-definition.md` 定义层级 |
| Experimenter | 未列入 Internal Agents | `xirang-definition.md` 定义层级 |
| Change draft（Change 草案） | Change 雏形 | `xirang-definition.md` §Intent-first Path、§Explore、§Propose |
| 已退役：Definition Framing、Change Structural Definition | 仍列在定义层级中，并有专门章节 | `xirang-definition.md` 定义层级、§Explore、§Definition Framing、§Change Structural Definition、§Deterministic Operations |
| Decision Record（机制同名） | Decision Recording | 元素 `design-record` 的 title 及引用它的链接文本 |
| Agent workbench（Agent 工作台） | 工作面、Agent 工作面 | `xirang-definition.md` §Project and Tooling Configuration；模型元素多处 |
| Agent tool（Agent 工具） | AI tool | CLI 帮助与提示文本 |
| 第 5 节用词约定 | 交付（泛指提供，约 340 处）、失守（29 处）、批准（21 处）、审阅与审查混用 | 模型元素多处，按 T10、T11 修订 |
| `## Contract` | `## Specification`（Contract 容器标题） | 模型语法、解析器、序列化与写作指导；用户项目的现有模型（直接切换，按诊断替换） |
