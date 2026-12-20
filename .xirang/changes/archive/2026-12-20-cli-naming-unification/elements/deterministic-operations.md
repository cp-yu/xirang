---
entity: element-declaration
identity: deterministic-operations
kind: element
parent: cli
title: Deterministic Operations
definition: Deterministic Operations 是 Realization 中提供可复现操作的 CLI 能力。它包含结构化查询、状态管理、程序化校验、验证证据持久化与原子状态转换，支持显式请求的差异和完整语义读取；静态工作指导由受管文件承载。它不替代用户意图裁决、Agent 语义判断或独立质量评估。
---

## ADDED Sections

### Section: 区分初始化来源与 current Semantic Model Comparison

Candidate validation SHALL 将 `candidate.yaml.baseline` 的初始化来源与当前 Semantic Model 的 comparison availability 分别表达。

- **Clean Candidate 面对现有 current Semantic Model**

  - Candidate 从 clean 初始化且当前 Semantic Model 存在
  - validation 仍以当前 Semantic Model 作为 comparison baseline

### Section: current Semantic Model 存在时生成 Promotion Diff

已初始化工作区的当前 Semantic Model 可安全读取且有效（包括没有语义对象）、调用方请求 Candidate comparison 详情时，Candidate validation SHALL 返回 comparison.baseline: current、comparison.diff: available、current Semantic Model fingerprint 与从 current Semantic Model 到 Candidate 的真实 semantic diff。diff entries SHALL 完整表达 promotion 的 ADDED、MODIFIED 与 REMOVED 语义；未请求详情时不回传该比较内容。

## MODIFIED Sections

### Section: 对模型和 Change 提供结构化操作

Deterministic Operations SHALL 支持 Semantic Model 与 Change 的查询、搜索、影响分析、差异、验证与派生呈现，并以 identity 而非文件位置寻址语义对象。发现型命令 SHALL 默认返回完成其职责所需的最小投影；current Semantic Model 的完整语义 SHALL 只在调用方显式提供 stable identity 后由 `arch query` 返回，完整 Contract SHALL 只在显式使用 `--contract` 时返回；活动 Change 的期望语义 SHALL 只在调用方显式提供 identity 或显式使用 `--all` 时由 `xirang expected` 返回：显式 identity 返回所选对象的完整期望内容，`--all` 返回全部改动对象的期望内容且未改动 Section 只列标题与未改动标记；默认只返回改动索引。CLI 不得以默认摘要、截断或改写替代完整 Definition 或 Contract。

首建状态 SHALL 由 CLI 在已有入口按当前工作区与 Semantic Model 来源判定，不要求调用方另行探测目录或执行首建预检。`arch search`、`arch outline` 等 current Semantic Model 查询仍只查询 current Semantic Model，不隐式选择活动 Change，也不为首次建模引入一套 `arch … --change` 查询。已 setup 且没有语义内容时，集合查询成功返回空结果，不虚构根；CLI 在当前入口随空模型状态指出可依据授权项目证据继续 Explore、记录用户确认，由 Propose 形成首个完整 Change，无须先 Build。请求明确 identity 时仍按该对象不存在处理。空结果不是写入授权。未 setup 时指出需要 setup；Semantic Model 来源存在但损坏时报告实际缺口，不给合法首建指引，不允许记录、编译或交付以空基准绕过缺陷。已有语义内容的有效模型沿用通常的查询结果，不输出首建说明。

- **渐进式模型读取**

  - Agent 尚不知道相关 identity
  - 使用 `xirang arch search <query> --limit <n>` 定位候选
  - 再按需使用 `arch outline` 或 `arch impact` 获取层级和关系范围，使用 `arch query` 获取选定 Declaration，最后使用 `arch query --contract` 获取选定完整 Contract

- **读取 Change 目标**

  - Agent 需要某个活动 Change 的目标语义
  - 使用 `xirang expected <change>` 取得改动索引，再以 `xirang expected <change> <identity...>` 取得所需对象的期望内容
  - 不打开 Delta 文件，也不把 `arch query` 返回的当前 Contract 与 Delta 自行合并

- **全局结构诊断**

  - Agent 需要恢复全局结构，或整体模型认知在上下文压缩、长会话或切换后丢失
  - 使用 `xirang arch snapshot` 获取完整 Declaration、Relationships 和 Metamodel
  - snapshot 不包含 Contract，普通探索不将其作为默认入口

- **显式完整读取**

  - Agent 已确定需要判断某个 Element 的完整语义
  - `arch query <identity>` 返回完整 Declaration，`--contract` 额外返回该 identity 自有的完整 Contract
  - 不从 impact、outline、旧摘要或实现证据猜测缺失语义

默认呈现 SHALL 交付下游操作需要的实际状态、选择范围与凭据；JSON 以 `data` 保留请求的业务结构，诊断按调用汇总。失败时能独立使用的部分按命令交付并标明缺口；整体读取失败不得拼成貌似有效的完整模型。

### Section: 原子提升 Candidate

Candidate promotion SHALL 在用户确认精确版本后原子整体替换 current Semantic Model。

- **Promotion 失败**

  - 原子替换无法完成
  - current Semantic Model 不进入部分提升状态

### Section: 在 Sync 前完整验证

Delta sync SHALL 在应用前完整验证 Semantic Delta 与 Expected Semantic Model。

- **Delta 无效**

  - Sync 准备阶段发现验证错误
  - current Semantic Model 保持不变

current Semantic Model 没有语义内容时，首个 Change SHALL 从空基准验证全部 Entries 的合并目标。已有模型损坏不得使用该入口；目标无效或准备后语义内容变化或写入路径不安全时不交付。

### Section: Sync 失败完整回滚

CLI SHALL 在交付的同次调用中对模型写入与正式归档移动共同处理失败。正式移动失败时撤回本次模型写入并保留活动 Change。此保证不包括进程终止后的恢复。放弃只封存 Change 和绑定 Record，保持 current Semantic Model。正式归档成功后，原始工作区本次 Exchange 的独立移动或容量统计失败只产生警告。

### Section: 序列化是 IR 的确定性函数

框架语义序列化 SHALL 是当前 IR 的确定性函数，相同 IR 产生相同语义输出。重写既有 Semantic Model 单元时还须独立保留该单元的[用户元数据](element:semantic-model)；语义指纹不替代写入所需的实际文件基准。

### Section: 规范化无权威顺序集合

语义比较 SHALL 将 Elements、Relationships、Kinds 及 `parents`、`children`、`sourceKinds`、`targetKinds` 作为无序集合规范化后比较。

- **仅集合排列变化**

  - 两个模型只在无权威顺序的排列上不同
  - diff 不报告语义变化

### Section: Comparison 不参与 Review Digest

Candidate comparison availability 与 diff 输出 SHALL NOT 参与 review digest；digest SHALL 只绑定 Candidate 的审查内容。

- **current Semantic Model 状态在 Candidate 不变时变化**

  - 相同 Candidate 针对不同 comparison availability 进行校验
  - Candidate review digest 保持不变

### Section: 拒绝 Legacy Declaration Summary

Deterministic Operations SHALL 对当前 Semantic Model、Candidate 或活动 Change 中 Element Declaration 的 legacy `summary` 返回明确 error，SHALL NOT 将其作为 alias、fallback 或未知字段静默删除。

- **Parser 遇到 Legacy Summary**

  - 当前输入的 `element-declaration` 包含 `summary`
  - 加载失败并指出应迁移为 `definition`

### Section: 通过 Show 与 List 呈现 Change 编译结果

Deterministic Operations SHALL 从当前 Semantic Model 与 Change 的三分区 Semantic Delta 编译顶层 `show` 结果、顶层 `list` JSON 与 `--long` 文本结果，SHALL NOT 将 Change Plan 或 change-local `specs/` 作为 Semantic Delta 来源。改动计数 SHALL 以对象为单位：Section 变化归入其宿主 Element，与 `xirang expected` 改动索引一致。

- **获取 Change JSON**

  - 用户或 Agent 运行 `xirang show sample --json`
  - CLI 在 `data` 返回 `change`、`title`、`valid`、对象级 `counts`、与 `xirang expected` 改动索引同形的 `objects`，以及 `proposal` 原文；compiler 警告与错误进入 `diagnostics`

- **获取稳定 Change 列表 JSON**

  - 用户或 Agent 运行 `xirang list --json`
  - CLI 在 `data.changes` 返回列表，每项保留 `name`、`title`、`valid`、`status`、Goals 与 Required Corrections 的分组计数、`changedObjects`、Quality 记录可用性与 ISO 8601 的 `lastModified`

- **获取详细 Change 文本列表**

  - 用户运行 `xirang list --long`
  - 每个活动 Change 的文本结果包含 title、改动对象数与 Goals、Required Corrections 的完成情况

- **列出 Change 改动对象数**

  - 用户或 Agent 请求包含改动数量的 Change 列表
  - `changedObjects` 等于该 Change 编译结果的对象级改动数，与 `show` 的 `counts.objects` 一致

- **Change 编译失败**

  - 三分区 Semantic Delta 无法形成有效 Expected Semantic Model
  - `show` 非零退出并按所选模式返回诊断，不返回 `objects`；`list` 中该项为 `valid: false`、`changedObjects: null` 并附诊断

- **忽略旧 Change 语义来源**

  - Change Plan 含有旧式 Delta 描述或 Change 目录含有 change-local `specs/`
  - Show 与 List 只使用三分区 Semantic Delta 和当前 Semantic Model 推导结果

### Section: 使用 Verb-first CLI 与 Element Contract 术语

Deterministic Operations SHALL 仅通过顶层 verb-first commands 提供 Change 展示、列表与验证能力，并 SHALL 以 `contract` 作为 Element Contract 在 flags、type selectors、JSON discriminators、交互选项、completion 与 diagnostics 中的公开术语；CLI SHALL NOT 注册 deprecated `xirang change` command group，也 SHALL NOT 接受旧 `spec` forms 或 forwarding aliases。

- **使用唯一 Change 操作入口**

  - 用户运行顶层 `xirang show <change>`、`xirang list` 或 `xirang check --change <change>`
  - CLI 提供对应有效能力，且 `xirang change ...` 不再是已注册 command group

- **创建 Change 不受影响**

  - 用户运行 `xirang new change <name>`
  - CLI 继续通过 verb-first `new` group 创建 Change

- **校验全部 Element Contracts**

  - 用户运行 `xirang check --contracts --json`
  - CLI 校验 current Semantic Model 中携带 Contract 的 Elements，在 `data` 汇总已校验、通过和失败数，按对象报告的问题保留 `type: "contract"`，不逐项列出通过者

- **按类型校验一个 Element Contract**

  - 用户运行 `xirang check <element> --type contract`
  - CLI 以 Element identity 定位并校验其 Contract

- **拒绝旧公开形式**

  - 用户提供 `--specs`、`--type spec` 或 `xirang change ...`
  - CLI 将其视为未注册 option、type 或 command，而不静默转发到新形式

### Section: 返回记录校验与上下文变化

Record validation SHALL 分别报告格式、文件身份、结构部分的 Kind / parent / Relationship 端点解析、显式上下文关联与模型变化的确定性诊断，不推断自然语言冲突或完备性。相关上下文变化 SHALL 阻止复用旧检查结论；意图判断由 Agent 完成并由用户裁决。已初始化工作区的首个 Change 和初始 Build 均可基于有效空模型，存在而损坏的模型必须报错。

- **合法缺失与损坏分离**

  - 首个 Change 或首次 Build 没有 current Semantic Model，或已有模型损坏
  - 前者可创建合法记录，后者失败并保持源与目标不变。

- **结构引用无法解析**

  - 结构对象的 kind、parent 或 Relationship 端点无法解析
  - 返回带对象与字段的稳定诊断，不写入。

- **格式合法不等于意图完整**

  - 记录通过格式与结构校验但仍可能遗漏某个行为例外
  - CLI 只报告确定性有效性，不输出已完成语义覆盖的结论。

## REMOVED Sections

### Section: 区分初始化来源与 Formal Comparison
### Section: Formal 存在时生成 Promotion Diff
