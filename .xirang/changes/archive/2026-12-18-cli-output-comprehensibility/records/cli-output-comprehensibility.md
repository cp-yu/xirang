---
entity: confirmed-design-record
change: cli-output-comprehensibility
semanticModelFingerprint: f522bc779b5b5af7f099c6924e627afc2c64871989a8e0c38c0b3df247e69283
---
schemaVersion: 4
context: change
relatedIdentities:
  - expected-command
  - deterministic-operations
  - status-command
  - list-command
  - show-command
entries:
  - identity: scope
    nature: normative
    decision: accepted
    content: |
      本次处理 Roadmap「P0 让 Agent 直接读懂 CLI 返回的目标模型和变化范围」，用户决定按范围 B「彻底」处理：
      审视全部查询类 CLI 的输出可理解性，而非只改 `xirang expected`。
      覆盖四组：变化范围与目标模型（expected、show、validate --preview、arch validate、list、delta writeback）；
      模型阅读（arch query/search/impact/outline/snapshot/plan-remove）；
      工作流状态（status、record list/show/status/validate、quality status、candidate status/validate、workspace review-check/opt-check/changed-files）；
      配置/指导/扩展（config project/check/path/list/get、hooks、extensions check）及跨命令统一输出协议。
      Roadmap 的验证要求保留：改动后既要减少试探字段、重复查询和自写核对脚本，也要验证 Agent 仍能识别真实遗漏。
  - identity: triggering-case
    nature: informative
    decision: accepted
    content: |
      原案例（.xirang/exchange/archive/2026-12-18-enduring-model-authoring/g11/hbP/evidence.jsonl）：
      Propose 自查时 Agent 运行 `expected W --all --json`，写断言 `not e['children']` 以为是"没有子元素被改动"；
      断言失败后再查 --all、再单查一个 Element，才发现 children 是期望状态下的完整子元素导航列表。
      多出约 3 轮，每轮携带约 10 万 Token 上下文。模型与业务均无错误，属框架使用成本。
      根因：同一 entry 混放变化（fields、operation）、完整内容（详情模式 sections 含 UNCHANGED 全文）与导航（children），字段名不自描述。
  - identity: delivery-unit
    nature: normative
    decision: accepted
    content: |
      用户决定以一个 Change 完成全部内容：统一输出约定、四组命令的输出重构，以及已发现的独立缺陷修复，不拆分为多个 Change。
      Agent 曾推荐拆成四个 Change（先修独立缺陷 → 统一约定+变化范围组 → 模型阅读组 → 工作流状态与配置组），用户未采纳。
  - identity: compatibility-strategy
    nature: normative
    decision: accepted
    content: |
      新输出结构直接替换旧结构，不保留旧字段过渡期，也不在结果中加入 schema 版本标识。
      依据：已知消费者均在仓库内且可同步修改——integrations/nvim、test/、guidance/（生成面经 xirang update 刷新）。
      "直接替换"是 Agent 推论、用户未提出异议；"不加 schema 版本标识"是用户在确认统一输出约定时的明确决定：这些命令的消费者是 Agent，Agent 不依赖版本描述。
  - identity: success-output-policy
    nature: normative
    decision: accepted
    content: |
      Agent 推论，用户未提出异议（非用户显式确认）：
      文本模式沿用用户 2026-12-15 已确认的原则：成功且无问题、无请求结果时静默，退出码 0 即成功。
      JSON 模式下，检查类命令（arch validate、record validate、extensions check 等）成功时在 data 中回显"检查了什么"（范围、对象计数、valid），
      把用户对 `validate --all` 已选的 B 方案（data 返回 total/passed/failed，使"没有对象被校验"与"全部通过"可区分）推广到同类检查命令。
      动机：`arch validate --change nochange` 现返回 {"success":true}，无法区分"未校验"与"通过"。
      delta writeback 的 JSON 成功结果增加 changed 布尔值，使"未写入"与"已写入"可区分。
  - identity: cli-judgment-boundary
    nature: normative
    decision: accepted
    content: |
      Agent 推论，用户未提出异议（非用户显式确认）：CLI 只输出可确定性计算的事实与门禁（valid、blocked、pendingIds、跳过理由、未导入的 assignment 等），
      不输出依赖用户意图或授权的流程判断（例如"可以交付"）。依据：Xirang 中 CLI 是确定性操作，意图与授权由 Agent 与用户承担；
      现行 Archive 允许在向用户汇报未完成项后经批准交付。
  - identity: internal-ordering
    nature: informative
    decision: accepted
    content: |
      Agent 建议，用户未提出异议：单个 Change 内按目标顺序实施以控制风险——统一输出约定与共享渲染/诊断注册表 → 独立缺陷修复 → 变化范围组 → 模型阅读组 → 工作流状态组 → 配置组；
      每组完成即可分组 Review。
  - identity: project-root-resolution
    nature: normative
    decision: accepted
    content: |
      用户选择 B：所有命令仍以当前工作目录为项目根，不向上查找。
      当前目录没有 `.xirang/` 时，所有命令报 `PROJECT_ROOT_NOT_FOUND` 并非零退出；若上层能找到 `.xirang/`，在诊断中给出其路径作为提示。
      动机：现状在 `src/` 子目录运行 `config project --select proseLanguage` 返回 `{}` 且退出 0，Agent 会静默按默认语言写制品。
      排除 A（像 git 向上查找）：嵌套项目中会静默使用父项目的模型与配置；排除 C（向上查找止于 git 边界）：规则复杂且组合式 repo 共用 git 仓库时仍越界。
      B 不预先决定 Roadmap 中"嵌套/组合 repo 适配"的方案，后续可在此基础上显式扩展。
  - identity: show-output
    nature: normative
    decision: accepted
    content: |
      用户选择 C：`xirang show <change>` 文本先输出概况（标题、是否有效、对象级改动列表），再接 proposal.md 原文；
      JSON 输出同样内容，并新增 `proposal` 字段，使文本与 JSON 为同一数据的两种呈现。
      背景：现状文本只输出 proposal 原文、JSON 只输出编译后的改动列表，两种模式说的是不同对象；guidance/ 中没有 Agent 指导使用 `xirang show`，读者主要是用户与 nvim（仅用 `--review --json`）。
      排除 A（维持现状）：违反"文本与 JSON 同一数据"的统一约定；排除 B（仅概况、proposal 需 `--plan`）：用户查看 proposal 要多加参数。
      不论方案均同步：改动列表与 `expected` 共用同一渲染；`--review` 不带 `--json` 时报错（现为静默忽略）；`--review` 中 Relationship 标识不再使用 NUL 分隔。
  - identity: expected-unchanged-sections
    nature: normative
    decision: accepted
    content: |
      用户选择 B：`xirang expected <change> <identity...>` 仍给出所选对象全部 Section 的全文（未改动的标明未改动）；
      `--all` 时未改动 Section 只列标题与未改动标记，不输出正文。需修改 expected-command Contract 中"`--all` 等价于依次给出索引中的全部对象"。
      无论方案均做：JSON 中正文只出现一次——target 放期望全文，change 只给变化部分的 before；不再为未改动 Section 同时输出 before 与 after。
      依据：实测只改 1 个 Section 时 `expected <c> <id> --json` 为 43KB，其中 98.8% 是未改动 Section 的重复全文。
      原案例中 Agent 用 `--all` 核对"计划外 Section 均未改动"，标题与 operation 即足够；需核对的旧 Acceptance Case 位于被修改的 Section 中，仍有完整对照。
      排除 A（维持全文）：`--all` 依然很大；排除 C（都省略、`--full` 展开）：读目标状态总需多加参数，Apply 中易漏读。
  - identity: minor-derived-defaults
    nature: normative
    decision: accepted
    content: |
      Agent 推论，用户未提出异议（非用户显式确认）：
      1. `arch impact --depth` 保持单参数，但在输出中回显实际生效的关系跳数与后代层数（以及祖先全量）；不拆分为两个参数。依据：最小改动即可消除"不知道 depth 控制了什么"的误读，符合统一约定的"回显实际生效参数"。
      2. info 级诊断在文本模式仍写入 stderr，维持现状。
      3. 完整 `config project` 输出中的 `hooks` 保留（它是项目配置值），当输出包含 `hooks` 时附一条 info 诊断，说明其只含项目内联追加内容、各点的完整有效指导用 `xirang hooks --read <point>` 读取。依据：子 Agent 实测 `--select hooks.apply.before` 只返回项目内联 2 条，而 `hooks --read apply.before` 还含 git 扩展的隔离指导，Agent 易漏读。
  - identity: snapshot-as-outline-preset
    nature: normative
    decision: accepted
    content: |
      用户选择 B：保留 `xirang arch snapshot` 命令名，改为 `outline` 全展开的简写，输出与 `outline --definitions（全深度）--relationships --metamodel` 完全一致（文本含 title 与定义加载信息，关系一行一条，元模型分块不内嵌 JSON）。
      背景：现状 snapshot 文本节点行无 title（JSON 有），关系以分号拼成单行（最长 745 字符），元模型内嵌 JSON；与全展开 outline 内容几乎相同但格式不同。本仓库模型 snapshot 文本 62KB、JSON 77KB。
      指导（model/context.md、propose.md）中"仅在 outline 加选择性读取不足时才用 snapshot"的用法不变。
      排除 A（两条命令各自修正）：两套格式会再次分叉；排除 C（删除 snapshot）：需同步指导与测试，Agent 需记长参数串。
  - identity: assignment-command-surface
    nature: normative
    decision: accepted
    content: |
      用户选择 A：保留 `workspace review-check` / `opt-check` 的现有命令面（`--assign -` 创建、`--assignment <id>` 只读取回、`--resume` 恢复），不拆分创建命令。
      每次输出带 `operation: created | opened | resumed`，创建时写明本次新建的编号；统一三种结果的结构，并细分错误码（如 HEAD 已变、检出不干净、缺 baseline、缺 Exchange、assignment 不存在、tasks 的 Contract 引用无法解析）。
      背景：子 Agent 实测连续三次 `--assign -` 得到编号 1、2、3；但未发现实际误建案例，且创建需经 stdin 提供 Context，不易被随手重复执行。
      排除 B（新增 review-assign / opt-assign）：需同步 quality/cli.md 生成片段、Reviewer 与 Optimizer 指导、Contract 与测试，而问题尚未实际发生。
  - identity: record-drift-scope
    nature: normative
    decision: accepted
    content: |
      用户选择 B：record 漂移同时改进输出并收窄相关范围。
      输出：`record status` 的 changed 拆为"直接相关"（给出字段级变化：新增/修改/删除及变化字段）与"间接带入"（仅数量）；Relationship 以 {source, kind, target} 对象表示，不用 NUL 分隔。
      相关范围（Agent 提出的具体口径，用户采纳 B 时可再调整）：记录显式声明的对象（relatedIdentities 与 structure 中的对象），加上它们的直接 parent、所属 Kind，以及与它们直接相连的 Relationship。
      更远处的变化记为 unrelated-drift，照常报告但不阻塞 `record validate`。
      背景（实测）：仓库 6 份旧记录中 5 份为 relevant-drift，变化对象 45～78 个；root-agents-guidance.md 只声明 6 个相关对象，直接相关且变化的仅 5 个。
      原因：src/core/record/baseline.ts 的 captureRelevantBaseline 从显式对象出发沿 Relationship 两端与 Kind 递归扩展，几乎覆盖大半个模型，门禁几乎总失败，Agent 易习惯性忽略。
      传递扩展的来由未查到设计依据（代码来自 wip 提交）；design-record-operations Contract 字面为"显式上下文关联与模型变化"。
      已接受风险：两跳以外却确实影响决策的变化不再阻塞，但仍会被报告，由 Agent 或用户判断。
      排除 A（只改输出）：门禁仍几乎总失败；排除 C（收窄另立 Change）：门禁失效问题延后。
  - identity: contract-aligned-defaults
    nature: normative
    decision: accepted
    content: |
      Agent 推论，用户未提出异议（非用户显式确认），均以现行 Contract 为依据：
      1. `config check` 不新增精简模式（Contract：不提供精简模式或专用筛选，Agent 可自行处理 JSON）。只做去重（删除与 fields 重复的 effective、与 diagnostics 重复的 runtimeWarnings）、结论前置、文本不出现 YAML 锚点；Contract 要求的报告内容保留。
      2. `config project` 合法但未配置的可选字段继续省略（Contract 明文且有验收案例）。原担心的"{} 有歧义"由项目根决定（PROJECT_ROOT_NOT_FOUND）与拼错路径报错共同消除；剩余的"回退值与显式值无法区分"由诊断的 affects 指向该字段解决。
      3. `arch search` 继续返回有限 match evidence（Contract 允许），但截断片段必须带结构化截断标记与原长；Contract 禁止的是把截断片段当完整语义。子 Agent 报告的"Contract 与实现冲突"据此更正为"截断未标记"。
      4. `list` 的改动计数按 Contract 采用编译器的有效差异口径，并与 expected/show 统一为对象级计数（Section 并入宿主 Element），字段名表明口径。
      5. 各命令退出码分类保持不变（统一协议 Contract：保留各命令的退出码分类）；只统一诊断 code 命名并建立注册表。
      6. 不发布 JSON Schema 导出命令（YAGNI）；字段含义靠自描述命名，并在 guidance 中给出字段图例。
  - identity: unified-output-convention
    nature: normative
    decision: accepted
    content: |
      用户确认的统一输出约定（适用于全部命令；用户删除了 Agent 提议的 schema 版本字段）：
      1. JSON 外层：`{success, data?, diagnostics?, guidance?}`。success 当且仅当退出码为 0。检查类命令发现问题时退出 1 但仍返回 data（含 valid:false 与 checks）；没有 data 表示调用本身失败。
         archive 与 candidate promote 附带的 hooks 追加指导从 data.hooks 移到外层 guidance[]，按来源拆分；文本模式以分隔行标明"以下是追加指导，不属于命令结果"。
      2. 信息分层，每类信息只放固定位置：状态/内容在 data 中按对象组织、每段正文只出现一次；变化在 change，只描述变了什么，只有变化部分带 before；
         导航在 hierarchy 并注明依据（如 basis:"expected"），不表示变化；实际生效范围与截断在 scope、result:{total, returned, limit, truncated}；
         流程中的阻塞项（blocked、drift、待办）在 data.blockers[]，格式 {code, message, ids?, owner}；diagnostics[] 只放调用本身的问题或使 data 不可靠的情况。
      3. 统一用词，沿用模型源文件词汇：entity 表示对象类型，identity 表示身份，需消歧时写 entity:identity；kind 只表示 Element Kind 或 Relationship Kind；
         Relationship 统一为 {source, kind, target}，文本写 `a --kind--> b` 且箭头为真实方向，反向遍历写 `a <--kind-- b`，不再用 NUL 或 relationship: 前缀字符串；
         Section 标题叫 title，计数叫 counts；Delta 操作保持 ADDED/MODIFIED/REMOVED，其他状态枚举用小写加连字符；同一词在同一命令中只有一种含义。
      4. 缺失、截断、部分结果：集合字段恒在、空则 []；未请求的内容显式 included:false，不靠字段缺失；截断片段带 truncated 与原长；失败不返回看似完整的数据；汇总"N 项待办"旁附具体 id。
      5. 诊断：{code, level, message, scope:{kind, ref, file?, line?}, affects?, suggestion?, cause?}。code 由注册表管理，不再使用 COMMAND_ERROR，意外内部错误用 INTERNAL_ERROR；
         code 表示事实、level 表示对本次调用的影响；affects 指向受影响的 data 路径；无具体建议时不输出 suggestion（保持字符串类型，nvim 校验）；同一根因引出的诊断以 cause 指向根因。
      6. 文本：与 JSON 是同一数据的两种呈现，标签逐字对应、信息不多不少；首行说明"这是什么"及结论；多行值缩进成块，不内嵌 JSON、不出现 YAML 锚点；
         stdout 只放数据、诊断写 stderr，诊断影响数据时 stdout 末尾加一行提示（如 `# 1 warning affects git.isolation (see stderr)`）；成功且无需返回结果时文本静默。
      7. 项目根：以当前目录为准，见 project-root-resolution。
  - identity: defect-fixes
    nature: normative
    decision: accepted
    content: |
      用户确认的独立缺陷修复（行为错误，与格式调整分开）：
      1. `arch validate --change <未知或非活动>` 现返回成功 → 与 `validate --change` 一致报 UNKNOWN_CHANGE、非零退出并列出可用 Change。
      2. `arch plan-remove x --change <未知或非活动>` 现报"需处理 0 项" → 同上。
      3. `arch impact --paths` 文本箭头与真实关系方向相反（如 `deterministic-operations --invokes [incoming]--> agent`，真实为 agent --invokes--> deterministic-operations）→ 按真实方向书写，反向遍历写 `a <--kind-- b`。
      4. `validate --preview` 失败时仍返回看似完整的 summary/entries → 返回 preview:{complete:false, reason, counts, objects}：给出可计算的对象并显式标明不完整，文本首行写 `preview incomplete: <原因>`；仅 tasks 校验失败而编译成功时给完整预览并以 checks.tasks:"failed" 标明。（Propose 中发现与现行 validation-commands Contract"显式 --preview 可呈现确实可计算的部分，不声称目标完整"冲突，用户选择 A：保留可计算部分并显式标记，替代原定"不给改动列表"。）
      5. Goals 全完成但 Required Corrections 未完成时 `list` 仍显示 ✓ Complete / resolved → 共享进度函数同时统计 Goals 与 Required Corrections，status、list、archive --abandon 进度提示、交互选择菜单共用，并附未完成项 id。
      6. `workspace changed-files` 列出已删除文件且无标记 → 每个文件标状态 M/A/D/?。
      7. `extensions check` 只报第一个错误 → 一次报全部，与 config check 复用同一检查逻辑。
      8. `config project --select --json`、`hooks --read --json` 把 --json 当选项值并以文本报错 → 命令行出现 --json 即按 JSON 输出；选项缺值时报 INVALID_ARGUMENT。
      9. 扩展中另一个 hook 点非法时 `hooks --read <合法点>` 把责任算到被请求的点 → 诊断指明真正出错的扩展、文件与 hook 点。
      10. `show --review` 不带 --json 被静默忽略 → 报错。
      11. `list --sort` 非法值静默按 recent → 报 INVALID_ARGUMENT。
      12. `list` 超过 30 天的日期按系统区域显示（如 2026/11/8）→ ISO 格式 2026-11-08。
      13. `record validate --details` 仅在通过时给详情 → 失败时也给结构比较。
      14. `quality status` 无 baseline 时报 `Error: Missing Change instance identity: /绝对路径` → 作为正常初始状态：baseline.status:"missing"，提示下一步 `quality baseline`。
      15. 无 Candidate 时 `candidate validate` 由同一原因报 3 条错误 → 只报根因 NO_ACTIVE_CANDIDATE 并建议 `candidate init`，派生诊断不报或以 cause 指回根因。
      1、2、3 已由 Agent 在仓库亲自复现，其余来自子 Agent 实测。项目根在子目录被静默读错由 project-root-resolution 解决。
  - identity: change-scope-group
    nature: normative
    decision: accepted
    content: |
      用户确认的变化范围组输出设计：
      expected 改动列表（无 identity）：文本首行 `Expected changes — <change>` 加图例（+ added ~ modified - removed; no bodies），每个对象一块，Element 下分行列出 `declaration: <改动字段或 unchanged>` 与带标记的 Section；Relationship 写 `a --kind--> b`。
        JSON：{change, objects:[{entity, identity, operation, change:{declaration:[字段], sections:[{title, operation}]}}]}；Relationship 条目为 {entity:"relationship", operation, source, kind, target}。
        Element 只改 Section 时 operation 仍为 MODIFIED，以 change.declaration:[] 明示声明未变；不变量：MODIFIED ⇒ change 非空。改动列表不输出正文、不给计数（沿用 Contract）；无改动时文本 `No change entries.`、JSON objects:[]。
      expected 详情（identity 或 --all）：在改动列表基础上增加，同名字段含义不变——
        target：期望状态的声明与全部 Section，正文只出现一次；--all 时未改动 Section 为 {title, operation:"UNCHANGED", included:false}，按 identity 读取时给全文；
        change.sections[].before：只有 MODIFIED 与 REMOVED 的 Section 带旧全文；
        hierarchy：{basis:"expected", parent, children:[{identity, membership:"added"|"removed"|"unchanged"}]}，membership 表示是否属于该父节点的变化（被移出该节点的子元素为 removed），不使用对象级 operation（经自查由用户确认修订）；文本 `hierarchy (expected model; not changes): parent=…; children=a, b(+), c(-)`。
        文本中 MODIFIED 字段与 Section 以 unified diff 呈现，每个 Section 只有一行标题（去掉重复的 `### Section:`）。Element Kind 与 Authored View 用 target + change.fields。选中而未改动的对象 operation 为 UNCHANGED。未知 identity 给相近 identity；歧义在结构化字段中列候选。
      show：文本 `Change <c> — <title>   valid`，接与 expected 相同的改动列表，再接 `--- proposal.md ---` 与原文。JSON data：{change, title, valid, counts:{objects, ADDED, MODIFIED, REMOVED}, objects, proposal}，objects 与 expected 改动列表同结构，counts 按对象计。
        `--review --json` 是编辑器投影，保持按源文件组织；Relationship 用三元组，条目沿用 {entity, identity, operation}；nvim 插件在本 Change 同步修改。
      validate --change：JSON data {change, valid, checks:{delta, target, tasks, records}, preview?:{complete, counts, objects}}，preview 仅 --preview 时出现。文本通过且未请求预览时静默；请求预览时先 `Change <c>: valid` 再输出与 expected 相同的改动列表。--all/--changes/--contracts 继续返回 total/passed/failed。
      arch validate [--change]：JSON 成功返回 {scope:{model:"formal"|"expected", change?}, valid:true, counts:{errors, warnings}}；文本成功静默；诊断统一用 identity 字段（现为 element）。
      list：JSON 每项 {name, title, status, goals:{total, done, skipped, pending}, corrections:{total, done, skipped, pending}, changedObjects, quality, lastModified(ISO)}；文本与 JSON 同一状态枚举与计数；--long 显示改动对象数与 Goal/Correction 完成情况，无标题时不输出 `name: name` 重复；某 Change 编译失败时该项 valid:false、changedObjects:null 并附诊断。
      delta writeback：JSON 成功返回 {change, source, changed, ignored:[{scope:"field"|"source", name, reason}]}；文本无忽略项时静默、有则逐条列出；nvim 同步改读 ignored。
  - identity: model-reading-group
    nature: normative
    decision: accepted
    content: |
      用户确认的模型阅读组输出设计：
      arch query：文本 `# element <id>` 后列 kind、parent、title、definition（多行缩进块）、`contract: required, present, N sections (not included; add --contract)`、`not included: hierarchy, relationships, references → xirang arch impact`。
        JSON：{elements:{<id>:{entity, identity, kind, parent, title, definition, contract:{required, present, sectionCount, included}}}, notIncluded:[...]}；--contract 时 included:true 并给 contract.sections:[{title, body, acceptanceCases:[{title, body}]}]，文本按 `### Section:` / `#### Acceptance Case:` 呈现。
        区分"必须有 Contract / 实际有 / 本次是否输出"；Section 标题字段 name 改为 title；elements 仍以 identity 为键（沿用 Contract）；找不到时 ELEMENT_NOT_FOUND，附相近 identity 并建议 arch search。
      arch search：文本首行回显查询与匹配规则（literal, case-insensitive; 检索字段），第二行 `N of M shown (--limit n)`，每个结果 `rank. identity [kind] "title" parent=…` 后列命中字段、命中类型、是否截断与原长。
        JSON：{query, matching, result:{total, returned, limit, truncated}, matches:[{rank, identity, kind, title, parent, hits:[{field, match:"exact"|"substring", excerpt, truncated, totalChars}]}]}。
        删除可推导的 matchedFields、恒空的 data.diagnostics、data.guidance（空模型改报 info 诊断 MODEL_EMPTY）；去掉重复 title 命中；补 kind；无命中时回显匹配规则并提示换词或用 outline 浏览。
      arch impact：文本首行 focus 与 scope（relation hops、descendant levels、ancestors=all），第二行 `note: adjacency only — not a must-change / must-verify conclusion`，再分三块：containment（层级，非关系）、relationships（focus 与相关元素之间的边，不含祖先/后代的关系；edges 计数、按 kind 分布、related 带 hops）、referenced by（Markdown 链接，与 depth 无关）。
        JSON：{focus, scope, containment:[{focus, ancestors, descendants:[{identity, level}]}], relationships:{counts, related:[{identity, hops}], edges?, paths?}, referencedBy:[{target, source, at:{in:"definition"|"section", title?}}]}。
        删除混合三类邻居的 elements 与 elementCount；edges、paths 仅 --paths 时出现且按真实方向书写。
      arch outline / snapshot：文本首行回显元素数、definition 实际加载深度与数量、relationships 与 metamodel 是否选中；树行 `- identity [kind] "title"`，多行 definition 缩进成块，未加载时注明原因（如 depth 3 > 2）；Relationship 一行一条 `a --kind--> b`；元模型按 Kind 分块，不内嵌 JSON。
        JSON：elements 按树先序排列，保留 parent 与 depth，definition 为 {state:"loaded"|"not-loaded", text?}；删除 children 字段（可由 parent 推出，且正是 children 误读引发本次问题）；statistics 改 counts。
        snapshot 即 outline 全展开的输出，格式一致。空模型时两者都报 info 诊断 MODEL_EMPTY 并返回全 0 的 counts。
      arch plan-remove：文本首行 `plan-remove <id>   analysis: formal-only (no --change)` 或 against-change，随后 unresolved 总数及按类型分组（relationships 三元组、references、descendants 完整 identity 列表），`handled: not analysed (no --change)`，`context (not a dependency): parent=…`。
        JSON：{subject:{identity, title}, analysis:{mode:"formal-only"|"against-change", change?}, unresolved:{count, relationships:[{source, kind, target}], references:[{source, at}], descendants:[identity]}, handled, parent}；无 --change 时 handled 为 null。
        后代不折叠、每个仍列 identity，满足 Contract"每个 dependency 包含 type 与 canonical identity"；id 统一为 identity；依赖不再用 element: 等前缀字符串。
  - identity: workflow-status-group
    nature: normative
    decision: accepted
    content: |
      用户确认的工作流状态组输出设计（遵循 cli-judgment-boundary 与 assignment-command-surface）：
      status：文本首行 `<change> [<workflow>]`，随后分行 formation、implementation（goals、corrections 含跳过理由与 pending id）、quality、records、blockers、artifacts（各制品用 done/ready/blocked 字样，semantic-delta 给分区文件数）。
        JSON：{change, workflow, formation:{status:"ready"|"blocked", applyRequires, artifacts:[{id, status}]}, implementation:{status, goals, corrections, skipped:[{id, reason}]}, quality:{status, …}, records, blockers}。
        implementation.status 取 not-started|in-progress|resolved|complete|invalid，由 Goals 与 Required Corrections 共同判定，goals/corrections 带 pendingIds。
        quality.status 取 skipped（--no-quality）|absent|present|unreadable（另附诊断），不再以字段缺失表达。删除 isComplete，state 改为 formation.status。
        阻塞项只写在 blockers（{code, path?, line?, message, owner}，owner 由 code 确定，如 tasks 结构问题为 propose），不再在文本 stderr、gaps、diagnostics 三处重复。
        不使用与任务勾选冲突的 [x]/[-]；semantic-delta 逐文件路径只在 --details；tasks.md 非法时 implementation.status 为 invalid、不给半解析计数；blocked 时退出码仍为 0。
      record list：JSON {records:[{filename, context:"build"|"change", binding:{state:"bound"|"unbound", change?}, entries:{accepted, excluded, pending}}]}；文本每份一行（如 `formation-….md  change  bound:W  accepted 6, pending 5`）。
      record show：无参数时完整返回不变；--entry 时返回 {filename, partial:true, selected, totalEntries, entries}。
      record status：JSON {filename, drift:"none"|"unrelated"|"relevant", blocking, changed:{related:[{entity, identity 或 source/kind/target, how:"added"|"modified"|"removed", fields?}], reached:{count}}}；reached 明细仅 --details 展开；枚举由 fresh/unrelated-drift/relevant-drift 改为 none/unrelated/relevant。
      record validate：文本成功静默；JSON {filename, valid, checks:{format, structure, drift}}，失败另带 blockers；去掉无信息的外层 INVALID_RECORD 与重复的 severity；文件名放 scope，不占 identity 字段。
      quality status：文本分行（quality record/baseline、review、opt、outstanding）。JSON {change, record, baseline:{status:"missing"|"recorded", …}, review:{full:"absent"|"imported", latest?}, opt:{status:"absent"|"delivered"|"not-performed"}, assignments:[{id, role, kind?, scope?, commit, status:"created"|"delivered"|"imported"}], outstanding:[id], gaps:[{code, message, assignmentId?}]}。
        reviews 并入 assignments；删除与 scope:"overall" 同名异义的 overall 布尔值；枚举小写连字符；--history 只追加历史不重复摘要。
        不增加 Review commit 与当前 HEAD 的关系（Agent 推论：Archive 流程已核对，现行 Contract 有意不让该状态路径读 Git）。
      candidate status：JSON {active, baseline, completeness:{status:"complete"|"incomplete", missing:[]}, counts:{elements, metamodel, relationships, views}, validation:"not-run"}；默认不列全部文件、不输出重复的 resume/restart 文案，--details 才列文件；candidate.yaml 缺失时为 incomplete。
      candidate validate：文本 `valid` 与 `reviewDigest <hash>` 两行；JSON 默认带 valid；失败给 {valid:false, counts:{candidate, formal}}，诊断只报根因。
      workspace changed-files：文本 `M  path`；JSON {baseCommit, head, files:[{path, status, origin:"committed"|"uncommitted", category}]}；category（Agent 推论）：change = .xirang/changes/<c>/**（含 .quality.json），model = .xirang/model/**，project = 其余。
      workspace review-check / opt-check：结果统一为 {operation:"created"|"opened"|"resumed", assignmentId, role, assignment, commit, paths:{context, delivery}, checks:{head, checkout, baseline, identity}, related}；去掉与 context 重复的绝对路径；错误码细分为 HEAD_CHANGED、CHECKOUT_DIRTY、BASELINE_MISSING、EXCHANGE_MISSING、ASSIGNMENT_NOT_FOUND、TASKS_CONTRACT_UNRESOLVED。
  - identity: config-guidance-extension-group
    nature: normative
    decision: accepted
    content: |
      用户确认的配置、指导与扩展组输出设计：
      config project：非法值回退为默认值时，stdout 末尾加 `# 1 warning affects <path> (see stderr)`，stderr 为 `warning[CONFIG_VALUE_INVALID] <path> (<file>:<line>): …; using default '<v>'`，JSON 诊断带 affects:[<path>]。
        使用 --select 时只输出影响所选字段的诊断，其他配置问题合并为一条 info `N other configuration issues; run xirang config check`（现状 --select proseLanguage 也附带无关 apply.x 警告并触发"必须询问用户"）。
        完整输出含 hooks 时附 info（见 minor-derived-defaults）；选择路径非法时诊断以结构化字段列出合法字段路径；--read 行为保持 Contract（不与 --select/--json 混用，未配置的 git.commitGuide 输出为空），只是带 --json 时错误以 JSON 输出；修复模板路径与给 Agent 的修复提示在一次调用中只出现一次（现状每条诊断重复，9 条约 4.4KB）。
      config check：首行给结论与未采用的配置文件（ignoredPaths 改名 unusedFiles）；删除与 fields 重复的 effective、与 diagnostics 重复的 runtimeWarnings、文本 YAML 锚点；Contract 要求的来源、作用阶段、原因、修正建议全部保留，不做精简模式；
        source 取值写明含义（explicit、default、absent、fallback、ignored，旧字段名以 alias:docLanguage 表示）；YAML 无法解析时 fields:[] 且 checkable:false，不伪造 13 个 absent 字段；.xirang/ 存在但缺 config.yaml 时报 CONFIG_FILE_MISSING 而非 ENOENT；project 与 check 对同一问题用同一 code、level 可不同。
      config path / list / get / set：path 的 JSON 为 {path, exists}，文本仍只输出路径；get 区分 CONFIG_KEY_UNKNOWN 与 CONFIG_KEY_UNSET（后者给默认值），诊断列出合法键；set 校验失败用注册表 code，message 不带 `Error:` 前缀。
      hooks 列表：文本带表头 POINT / WHEN / CONSUMER / DELIVERY / ADDITIONS；字段改名 location→consumer、guarantee→when、sources→additions；补 delivery 列；无追加内容写 `none (built-in only)`；仍列出全部 hook 点、不新增过滤选项；某扩展损坏时仍输出其他扩展的点并附该扩展诊断、非零退出。
      hooks --read：文本保持原样，仅去掉扩展正文中的 `<!-- Generated by Xirang -->` 注释；JSON {point, delivery, sections:[{source, kind:"extension"|"inline", content}]}，空点 sections:[]；未知点 HOOK_POINT_UNKNOWN（结构化列出合法点），扩展问题 HOOK_EXTENSION_INVALID（scope 指明扩展、文件与真正出错的点）；message 末尾 "Inform the user." 移到 suggestion。
      extensions check：文本成功静默；JSON 成功 {checked:[{name, kind:"builtin"|"project", dir, hooks, files}]}，未启用任何扩展时 checked:[] 并附 info NO_EXTENSIONS_ENABLED；一次报全部问题；code 为 EXTENSION_MANIFEST_INVALID、EXTENSION_HOOK_UNKNOWN、EXTENSION_KNOWLEDGE_UNREADABLE、EXTENSION_IDENTITY_CONFLICT。
  - identity: verification-and-sync
    nature: normative
    decision: accepted
    content: |
      用户确认的验证方案与同步范围：
      持久测试（遵循 testing/test-quality.md：行为坏时失败、措辞排版调整时仍通过）：
      - 各命令：改现有命令测试为断言 JSON 结构与字段语义，不锁文本措辞。
      - 文本与 JSON 一致：每个共享渲染器一个测试，断言 data 中关键事实（截断信息、hierarchy 依据、included:false、回退提示）在文本中可见。
      - defect-fixes 15 项各一个回归测试；箭头方向是正确性问题，单独断言该行文本。
      - 诊断码注册表：输出路径不出现未注册 code 与 COMMAND_ERROR。
      - 共享进度函数：Goals 全完成但 R1 未完成 → in-progress 且 pendingIds:["R1"]；status、list、archive --abandon 各断言一次一致。
      - record 漂移范围：直接相关对象及其 parent/Kind 变化 → relevant；两跳外变化 → unrelated，照常报告不阻塞。
      - 项目根：子目录执行报 PROJECT_ROOT_NOT_FOUND 并附上层 .xirang/ 路径。
      - nvim：更新 integrations/nvim/tests/run.lua，覆盖 --review 新标识与 ignored。
      - 失效测试同 Change 改写或删除：断言旧字段/旧文本的测试（如 `Element identities:`、isComplete、relevant-drift），以及 output.test.ts:97 把"无关警告也输出"固定为预期的用例。
      - 权威验证集：pnpm test、pnpm lint、pnpm build 与 nvim 测试脚本。
      一次性 Agent 行为验证（子 Agent 在隔离副本中运行，结果作一次性证据，不转为持久测试）：
      1. 重放原案例：沿用 g11/hbP 场景（同一 Change 的 Propose 收尾自查）换新版 CLI，观察是否仍试探字段含义、为同一信息重复查询或自写脚本核对；对照基线 hbP 多花的约 3 轮。
      2. 埋入真实遗漏：同一场景中制造"计划要改的某 Section 在 Delta 中漏改"与"计划外 Section 被改"两处错误，要求 Agent 用 expected 找出两处。
      3. 恢复 Apply 时有待办修正：Goals 全完成而 R1 未勾选，观察 Agent 能否通过 status 发现并向用户报告。
      同步范围：
      - Contract：cli（统一结果与诊断通道、Neovim 审阅投影与写回）、deterministic-operations 相关 Section、expected-command、show-command、list-command、validation-commands、arch-validate、arch-query、arch-search、arch-impact、arch-outline、arch-snapshot、arch-plan-remove、status-command、design-record-operations、quality-cli-gate、candidate-commands、workspace-commands、config-command、extension-mechanism，以及 artifact-workflow-commands；具体 Section 由 Propose 依影响分析确定。Propose 核对后移除 project-tooling-configuration（无输出格式条款）与 artifact-graph（isComplete 为内部函数名），项目根规则写入 cli 的统一输出 Section。
      - 指导（以 guidance/ 为源，经 xirang update 重新生成）：references/cli/use.md（统一约定要点与字段说明）、references/model/expected.md（change/target/hierarchy 含义）、references/model/context.md（outline 与 impact 新输出）、skills/explore.md（impact 自带邻接声明后精简）、skills/apply-change.md、skills/archive-change.md、skills/propose.md（读 status 新字段）、references/records/use.md、references/quality/cli.md、agents/reviewer.md、agents/optimizer.md、references/build/*、fragments.md（"结果含 hooks 部分"改为外层 guidance）。
      - 文档：docs/cli.md、docs/commands.md 对应部分。
  - identity: self-review-clarifications
    nature: normative
    decision: accepted
    content: |
      Explore 自查发现、由已确认设计推出的表述澄清（Agent 推论，用户已表示没有问题）：
      1. "未请求的内容显式 included:false"适用于对象内可存在的内容（如 Contract Section、Section 正文）；由显式选项控制的整块输出（validate 的 preview、impact 的 edges/paths、各 --details 明细）在未带选项时省略，这与第 3、4 节已确认的 preview?、edges?、paths? 一致。
      2. PROJECT_ROOT_NOT_FOUND 只适用于需要项目的命令；全局配置（config path/list/get/set/unset/reset/edit）、setup、completion、--help、--version 不受影响。
      3. record 漂移范围收窄后，比较只在当前计算出的收窄范围内进行；旧记录基准中范围外的对象不参与阻塞判定（否则所有旧记录会因"范围外对象消失"被误判为 relevant）。范围外变化通过整体指纹归入 unrelated。
      4. 同步范围补充 artifact-workflow-commands（其 Contract 列出将被删除的 isComplete 等 status JSON 字段）。Propose 核对后确认 artifact-graph 中的 isComplete 是内部函数名而非 CLI 输出，不纳入。
  - identity: hierarchy-membership-field
    nature: normative
    decision: accepted
    content: |
      自查发现，用户已确认（修订已确认的 change-scope-group）：
      expected 详情 hierarchy.children 中原定的 operation 表示"是否属于该父节点"的变化（被移出该节点的子元素标 REMOVED），
      而对象级 operation 表示 Delta 操作；被改挂到别处的子元素对象级是 MODIFIED，在旧父节点的 hierarchy 中却会是 REMOVED。
      这违反已确认的"同一词在同一命令中只有一种含义"，且正是本次要消除的误读类型。
      建议改为 children:[{identity, membership:"added"|"removed"|"unchanged"}]，文本标记 (+)/(-) 不变。
  - identity: prior-contract-overrides
    nature: informative
    decision: accepted
    content: |-
      自查披露：第 3 节已确认的 `validate --change` JSON 成功返回 {change, valid, checks}，会替换 2026-12-15（unify-cli-output-contract）已确认 Contract 中
      "validate --change 成功且无问题时静默，JSON 模式同样适用"；文本模式静默保持不变。expected `--all` 省略未改动 Section 正文同样修改该 Change 后的现行 Contract（已在 expected-unchanged-sections 记录）。

      用户已知悉并同意上述替换。
  - identity: prompt-cli-use
    nature: normative
    decision: accepted
    content: |
      用户确认的提示词修改（guidance/references/cli/use.md，所有阶段读取 CLI 结果的公共说明）。
      行为意图：用一句规则告诉 Agent 每类信息位于哪个字段，避免靠试探确认字段含义；只陈述规则，不举例，不提旧字段。
      确认的主体措辞——第二段末句改为：
      "A failed call can still supply usable data; it is marked incomplete when it is."
      新增第三段：
      "Results place each kind of information in a fixed field: `change` describes only what changed, `hierarchy` gives navigation context rather than changes, `included: false` marks content that exists but was not returned, `result.truncated` marks a cut list, `data.blockers` lists workflow blockers, and `guidance` carries additional guidance to follow."
      Apply 可按实现调整措辞或补齐关联位置；改变上述行为意图需再次确认。
  - identity: prompt-model-expected
    nature: normative
    decision: accepted
    content: |
      用户确认的提示词修改（guidance/references/model/expected.md，Propose 与 Apply 读取目标语义时使用）。
      行为意图：提醒 `--all` 只给未改动 Section 的标题，需要正文时按 identity 读取；说明 expected 特有的 target、change、hierarchy 三块，明确 hierarchy 不表示子元素发生了变化（对应原案例误读）。与 cli/use.md 的公共字段说明不重复。
      确认的主体措辞——第二段末尾追加：
      "`--all` lists unchanged Sections by title only; read their identity when you need their text."
      新增第三段：
      "In each object, `target` is the expected content, `change` lists only what this Change modifies, and `hierarchy` shows the expected parent and children with their membership changes; `hierarchy` does not mean those children changed."
      Apply 可按实现调整措辞或补齐关联位置；改变上述行为意图需再次确认。
  - identity: prompt-common-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认的提示词修改（guidance/fragments.md 的 Configuration use 段，生成到 xirang-common；skill-generation Contract 逐字规定该句，Delta 已同步）。
      行为意图：追加指导已从 data.hooks 移到结果顶层 guidance 且按点与来源分项，Agent 须按项遵循，避免寻找已不存在的 hooks 部分而漏读归档后指导。
      确认的措辞："When a CLI result includes `guidance`, follow each entry as its point's guidance."（替换 "When a CLI result includes a `hooks` section, follow it as that point's guidance."）
      其余指导改动属机械同步、不改变行为意图，在 Apply 中完成：model/context.md 的 impact、outline 新输出名称，各阶段 skill 改读 status 新字段，Optimizer 指导中 changed-files 的说明，docs/。
  - identity: update-current-project
    nature: normative
    decision: accepted
    content: |
      用户确认：项目根规则也适用于 update。保留 `xirang update` 和 `xirang update .`，显式目标只能指向当前项目根，拒绝其他项目路径，避免在项目 A 执行却实际刷新 B。同步帮助及文档；原先跨目录调用的脚本应先切换到目标项目根。此决定不改变 setup 的显式目标能力。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects:
  element-kind:capability-specification:
    identity: capability-specification
    contract: required
    contractFormat: business-specification
    body: |-
      `capability-specification` SHALL 标识具有明确职责边界、处理机制、适用的边界与异常行为和可观察结果的能力规格。每个实例 SHALL 在自身层级完整表达这些承诺，按值得独立维护的机制组织 Contract。

      父能力在自身抽象层级可独立判断，子能力进一步精化。层级由语义精化关系决定，不按实现文件或固定深度划分。概念定义、工作身份和规范指导不因具有 Contract 而适用此 Kind。
  element-kind:element:
    identity: element
    contract: optional
    body: "`element` 标识 Semantic Model 中承载规范性语义的普通 Element。层级位置与细化关系由 parent/children 决定，不因 Element Kind 受限；任何 Element 都可以在任意抽象层级出现。"
  element:cli:
    declaration:
      identity: cli
      kind: element
      parent: interaction-surfaces
      title: CLI
      definition: CLI 是息壤的配置与确定性操作界面。它建立和维护息壤工作区、项目配置与所选 Agent 工具集成，提供模型与 Change 查询、状态管理、程序化校验、验证证据持久化及原子状态转换，并投影供 Agent 按需读取的工作指导、模板与 references。它负责可复现的操作和明确的结果与诊断，不替代用户授权或 Agent 的语义判断。
    sections:
      - name: 提供一致可复现的操作
        body: |-
          CLI SHALL 管理工作区、项目配置与 Agent 工具集成，并为 Realization 提供结构化查询、状态管理、静态工作指导与模板的文件投影、程序化校验、验证证据持久化和原子状态转换。有效配置、Change 制品及推进状态、Quality 详情 SHALL 分别可由 config project、status --change 与 quality status 查询；CLI 以原始项目根定位共享 Exchange，支持在实际检出创建和读取委派、导入绑定提交的评价与交付，分开报告形成缺口、任务进度和质量事实。静态写作与推进指导 SHALL 由按需读取的 skill/reference 承载。

          Agent 需要查询、校验、同步、提升或归档时，CLI SHALL 对相同有效输入产生一致结果，并以明确失败语义拒绝无效操作。
        acceptanceCases: []
      - name: 保持 Agent 与 CLI 职责分离
        body: |-
          CLI SHALL 负责可确定性复现的操作，SHALL NOT 替代用户授权或 Agent、Reviewer、Optimizer 的语义判断。

          - **操作需要目标语义决策**

            - 输入不足以唯一决定目标层级或行为
            - CLI 报告问题而不创作或规范化语义
        acceptanceCases: []
      - name: 从已安装运行时启动嵌入式 LikeC4
        body: |-
          `xirang view` SHALL 在缺少 LikeC4 workspace 源码的部署安装中从随包发布的 LikeC4 dist 启动嵌入式浏览器服务，且 SHALL NOT 因缺少 workspace 源码或 tsx 而失败；在包含 LikeC4 workspace 源码的开发环境中，CLI SHALL 在任一 CLI runtime 包的源码新于其 dist 产物时以 tsx 从源码运行，否则 SHALL 使用 dist。

          - **生产安装后启动浏览器服务**

            - 用户通过 `scripts/build_and_install.sh` 全局安装 xirang 后运行 `xirang view`
            - CLI 从随包部署的 LikeC4 dist 启动嵌入式浏览器服务
            - 不因缺少 workspace 源码或 tsx 而失败

          - **开发环境 dist 陈旧回退源码**

            - 开发环境中任一 CLI runtime 包的源码新于其 dist 产物
            - CLI 以 tsx 从源码运行
            - 输出重建生产构建的提示

          - **开发环境 dist 同步使用构建产物**

            - 开发环境中所有 CLI runtime 包的 dist 产物均不陈旧
            - CLI 使用 dist 运行
        acceptanceCases: []
      - name: 配置 Web 监听地址
        body: |-
          `xirang view` SHALL 接受可选 `--listen <address>` 并将该地址传递给嵌入式 LikeC4 服务；未提供该参数时 SHALL 保持 LikeC4 的默认本地监听策略。

          - **从 Windows 访问 WSL 浏览服务**

            - 用户在 WSL 中运行 `xirang view --listen 0.0.0.0 --port 61000`
            - CLI 在启动前重新生成 LikeC4 缓存，并使服务监听 `0.0.0.0:61000` 以供 Windows 通过转发地址访问

          - **未显式开放网络接口**

            - 用户运行 `xirang view` 且未提供 `--listen`
            - CLI 不注入监听地址并保留 LikeC4 默认绑定行为

          - **自定义端口**

            - 用户运行 `xirang view --port 8080`
            - CLI 在端口 8080 启动浏览器服务
            - 输出服务器地址 `http://localhost:8080`
        acceptanceCases: []
      - name: 提供 Neovim Change 审阅投影
        body: |-
          `xirang show <change> --review --json` SHALL 只读编译当前 Semantic Model 与指定活动 Change，返回供 Neovim 审阅的结构化投影。有效 Change 的投影 SHALL 包含该 Change 四分区中实际存在的全部 Delta 源文件；每个源文件 SHALL 恰有一份对应的完整当前模型文件文本与一份完整 Expected Semantic Model 文件文本，并保留该模型文件中未参与变化的内容。源文件条目 SHALL 保留 entity、identity 与 operation 信息。投影 SHALL 包含 Change 中实际存在的 `proposal.md`、`design.md`、`tasks.md` 文本。模型两侧文本 SHALL 使用同一确定性序列化方式；Relationship Delta 文件对应完整关系容器。该模式 SHALL 返回有效性，警告与错误进入 `diagnostics`，且 SHALL NOT 写入模型、Change 或临时文件。

          - **读取有效 Change 投影**

            - 用户或插件运行 `xirang show sample --review --json`
            - JSON 的 `data` 按 Delta 源文件返回一组 source，每组包含该文件的 entries、单份完整 `before` 文本与单份完整 `after` 文本，以及存在的 Plan 文件内容、valid 状态；警告和错误进入 `diagnostics`
            - 同一 Delta 源文件中有多个 entries 时，仍只返回一份 `before` 与一份 `after`
            - 未变更的 Section 与其它文件内容继续包含在完整模型文件文本中
            - ADDED 对象在当前侧以空内容表示，REMOVED 对象在目标侧以空内容表示
            - 不存在的 Plan 文件不出现在 Plan 文件集合中

          - **Relationship Delta 文件含多条操作**

            - 一个 `relationships/<kind>.yaml` 包含同一关系容器中的多条 Delta 操作
            - 当前侧与目标侧分别返回完整关系容器内容，不只返回 Delta 中的关系条目

          - **Change 无效**

            - Change 编译不能形成有效 Expected Semantic Model
            - 以非零退出码和 `diagnostics` 报告无效，且 SHALL NOT 将部分模型内容作为可审阅的有效目标返回

          - **保持普通 Show 输出不变**

            - 用户运行 `xirang show sample --json` 而未指定 `--review`
            - CLI 保留普通 Show 的请求数据与含义，警告和错误遵循统一 JSON 诊断规则

          - **审阅投影不改变持久状态**

            - 用户或插件请求审阅投影
            - Semantic Model、Change 与 Plan 文件保持不变
            - CLI 不创建审阅 artifact 或临时文件
        acceptanceCases: []
      - name: 写回 Neovim 的目标模型微调
        body: |-
          CLI SHALL 提供独立的结构化操作，将 Neovim 提交的完整 Expected Semantic Model 文件文本转换为对应 Change Delta。该操作 SHALL 只应用 Element Declaration 的 `definition` 与其 Contract Sections 的变化；其它 Declaration 字段及其它实体的编辑 SHALL 被忽略，并在结构化结果中列出被忽略字段。CLI SHALL 保留同一 Delta 源文件中未受支持编辑影响的既有 entries，不得将模型投影原文直接覆盖 Delta 文件，也不得修改 Formal Semantic Model。

          写回 SHALL 在内存中生成候选 Delta 并编译、完整校验 Change；只有目标内容通过校验后才可原子替换对应 Delta 源文件。输入、解析、语义校验或写入失败时，原 Delta 文件 SHALL 保持不变，并返回结构化诊断。操作 SHALL 不执行并发版本冲突检查；多个成功写入以最后一次写入的受支持目标内容为准。

          - **写入 Element Definition**

            - Neovim 提交一个 Element 的 Expected 文件，且只改变 `definition`
            - CLI 写入携带完整目标 Declaration 的 `MODIFIED` Entry
            - 用户提交的 `identity`、`title`、`kind`、`parent` 等不支持字段 SHALL NOT 覆盖既有 Expected 值

          - **微调、增加或移除 Section**

            - Section 名称不变而正文或 Acceptance Cases 改变，包括删除其中一部分内容
            - CLI 写入该 Section 的 `MODIFIED` Entry
            - 用户新增一个 Section
            - CLI 写入 `ADDED` Section Entry
            - 用户删除整个 Section
            - CLI 写入 `REMOVED` Section Entry
            - 用户修改 Section 标题
            - CLI 写入旧标题的 `REMOVED` 与新标题的完整 `ADDED` Section Entries

          - **忽略不支持字段并保留受支持编辑**

            - 同一次提交同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
            - CLI 只应用受支持的修改，并在 JSON 结果中报告被忽略的字段；不支持字段对应的 Expected 值保持原样
            - 若没有受支持的语义变化，Delta 保持不变且结果仍报告被忽略内容

          - **拒绝无效目标**

            - 候选 Delta 无法形成完整有效的 Expected Semantic Model
            - CLI 返回错误诊断且原 Delta 文件逐字节保持不变

          - **避免部分写入**

            - 候选通过完整 Change 校验后执行 Delta 文件替换
            - 替换失败或过程中发生写入错误
            - 原 Delta 文件保持完整，且不留下可被解析为活动 Delta 的部分内容

          - **跨平台定位与写入源文件**

            - Neovim 回传审阅投影给出的 Delta 源文件标识
            - CLI 通过 Node.js path API 将其解析到指定 Change 目录下的受控源文件；Windows、macOS 与 Linux 均不得因路径分隔符差异改变 containment 或定位结果

          写回成功 SHALL 以 0 退出。无忽略项时无业务数据，有忽略项时返回 `ignoredChanges`。默认无数据、无诊断时静默；JSON 成功时分别交付 `{"success":true}` 或含 `data.ignoredChanges` 的成功对象。失败 SHALL 非零退出并通过相应模式交付诊断，原有原子写入及无效输入保护保持。
        acceptanceCases: []
      - name: 统一结果与诊断通道
        body: |-
          一次性命令 SHALL 按单次调用交付结果，退出码 0 表示调用成功，非零表示调用失败，保留各命令的退出码分类。业务对象是否有效、就绪或本次已变更，按命令结果判断。默认模式以 stdout 提供请求数据和必要结果，以 stderr 提供诊断及必要引导；无结果、无诊断且无需引导时成功静默。默认输出 SHALL 足以直接完成对应工作流，不要求照搬程序表示的全部字段。

          JSON 模式（支持的 `--json` 及等价 JSON 格式选项）SHALL 将整个 stdout 编码为单个可直接解析的对象，CLI 诊断不另写 stderr。正常返回、参数解析错误、缺少授权、提前失败和可捕获异常遵循同一协议：

          - `success` 为布尔值，当且仅当退出码为 0 时为 true。
          - 有业务结果时以 `data` 承载原结果的完整请求范围与类型，包括数组、标量和有效空集合；无结果时省略。不能以通用回执替代实际数据。
          - 无诊断时省略 `diagnostics`；有诊断时以该数组一次交付，保留各阶段可用的对象归属、代码、来源与定位。每项含 `level`（`error`、`warning` 或 `info`）、`code`、`message`，错误和警告含 `suggestion`。不得要求调用方从文本或 stderr 补全结果。无结果、无诊断的成功只返回 `{"success":true}`。
          - 调用失败仍交付该命令允许使用且已确定的结果，诊断说明失败及影响的范围；不得把不完整目标当作完整结果，或把没执行的操作报作完成。要求整体有效的查询、提升凭据或审阅投影不因存在局部数据而放宽条件。

          查询 SHALL 返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新身份、委派上下文与 Candidate reviewDigest SHALL 作为必要结果返回。完整 Contract、snapshot 与 review projection 的请求范围 SHALL 完整保留，不自动摘要或截断。导出位置与 completion script 等必要结果 SHALL 按命令的实际交付职责返回。

          CLI SHALL 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate reviewDigest 的精确内容绑定，不以输出精简移除这些机制。

          长驻的 `xirang view` 不适用一次性结果封装；在服务就绪时立即交付实际地址，JSON 直接返回 `{urls}`，运行时诊断实时送往 stderr，不等进程结束，不追加一次性回执。
        acceptanceCases: []
      - name: 保持非交互输出简洁
        body: |-
          非交互调用 SHALL 不输出 spinner、加载进度、颜色装饰或成功装饰文本。真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留。显式请求详细信息时，输出 SHALL 仅展开该命令请求的范围，不因 --json 自动增加额外内容。

          JSON 模式 SHALL 在选择、确认、读取人工输入或启动交互式编辑器之前确定非交互策略，即使是 TTY 也不询问。缺少必要参数、确认或非交互输入时非零退出，指明缺项及取得授权后的合法重试方法，不执行待确认操作，不隐含同意或强制覆盖。命令约定的文件和管道负载不属于人工交互。默认模式按环境与命令选项决定是否交互。
        acceptanceCases: []
      - name: 配置发现与只读检查
        body: |-
          CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

          只有 setup 创建项目配置。update 保留原文件，不按版本迁移或修复；不兼容输入须报告，不能静默当作未配置。必要配置引导不作为泛化成功装饰；默认在 stderr 提供，JSON 模式纳入 `diagnostics`。项目配置错误及普通加载时相应的警告 SHALL 在该条诊断中直接要求 Agent 在用户尚未决定时询问处理方式，不能以回退或检查结果代替授权。
        acceptanceCases: []
      - name: Semantic Delta 制品身份
        body: CLI SHALL 以 semantic-delta 统一标识内置 Change 制品定义中的四分区语义差量制品；状态、依赖与 hook 点名使用同一身份。`xirang hooks --read semantic-delta.before` SHALL 取得该点内容；只读查询不改写模型、Change 或配置。
        acceptanceCases: []
      - name: 命令帮助
        body: |-
          CLI SHALL 统一通过目标命令的 `--help` 提供命令帮助：`xirang --help` 显示顶层命令，命令组的 `--help` 显示其子命令，具体命令的 `--help` 显示用法、选项与输入要求。顶层与各命令组 SHALL NOT 注册 `help` 子命令，也不提供 authoring 等专用帮助入口。

          命令帮助 SHALL 只说明如何调用命令及其接受的输入，包括 CLI 会校验的条件；SHALL NOT 包含 Agent 何时执行某项工作、如何处理用户裁定或失败后恢复等工作流程指导，这些由 skill 与 reference 交付。

          - 用户运行 `xirang help` 或 `xirang help authoring semantic-delta`：报告未知命令，非零退出。
          - 用户运行 `xirang arch --help`：列出 arch 的子命令，不含 `help` 子命令。
          - 用户运行 `xirang quality review --help`：显示用法、所需委派编号及导入条件。何时发起 Review、如何处理发现由工作指导说明。
        acceptanceCases: []
      - name: 命令执行与使用隐私
        body: CLI SHALL 不提供命令使用遥测：不采集或发送使用事件（包括 PostHog 的 `command_executed`），不显示遥测提示，也不提供开启遥测的开关或可选集成。CLI 的运行与安装不依赖遥测模块或 PostHog SDK。该约束适用于全部命令，无论是否首次执行、是否在交互终端或是否设置环境变量。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 以命令本身的可观察结果判定输出、交互、使用隐私和格式诊断。
        acceptanceCases:
          - name: 首次在交互终端投影
            body: 用户全局配置不存在，未设置遥测退出选项，也非 CI。用户首次在交互终端对有效 Change 执行 `xirang expected`，得到正常投影；没有遥测提示，不生成匿名标识，不创建全局配置，不向 PostHog 发起 `command_executed` 请求。
          - name: 定位与原文分开取得
            body: "解析器只报告配置第 15 行附近出错时，CLI 保留该位置、原因、简短修复提示和模板获取方式。Agent 可按需查看第 10～20 行或完整文件。未闭合的 `hooks: [bad` 后的无关注释不充当错误来源。空文件或仅有空白时不虚构内容。Record 合并字段 decision 非法时不回显同一条目的无关 content。"
          - name: YAML 键的来源
            body: "配置的 `context` 用 `&policy` 锚定两行正文 `PRIVATE` 和 `second line`，`hooks` 下写 `*policy : [one]`。文本和 JSON 均报告未知 hook，消息和 `repair.field` 均不包含所引正文。直接写 `bad.hook` 时保留该完整键段。Record 和模型中同类未知键遵循相同规则。"
          - name: 提交者保留写回输入
            body: Agent 提交 stdin 或 Neovim 发送写回草稿，非法字节导致解码失败时，诊断指明 stdin 和已有可靠位置，原有持久化数据不变。调用者可从所留副本或草稿修复后重试。一次性管道未留副本时由调用者重新生成输入。
          - name: 无数据的写入
            body: 保存合法配置或成功导入 Quality 意见，无警告且无需返回数据。默认两条流为空，JSON 的 stdout 仅为 `{"success":true}`，两者退出 0，均不重复已提交内容。
          - name: 有效数据伴随配置警告
            body: 配置只选 proseLanguage，值为中文，另有不兼容字段。默认给出所选值与警告；JSON 一次交付 `success:true`、`data.proseLanguage` 为中文及带处理建议的 warning，退出 0。
          - name: 参数失败与连续调用
            body: 命令带 --json 和未知选项，非零退出，stdout 只有一个 success 为 false、带具体错误与合法用法的对象。随后正常空查询成功，data 表示有效空集合，不带前一次诊断。
          - name: 缺授权与合法输入
            body: 在交互终端执行需要确认的 JSON 写入，未提供确认时不提示、不执行、返回失败。通过管道提交合法写回负载且授权齐备时正常处理，不等待人工输入。
          - name: 带路径的诊断
            body: Windows 中含空格的项目路径与 Linux、macOS 对应路径上，制品格式错误均定位到实际来源和可用坐标，给出授权内修复与复检方向。路径经 JSON 解码后仍按命令约定可用。
      - name: 按现行格式诊断制品
        body: |-
          CLI SHALL 对其实际读取并解析的 Agent 编写制品、Record 和配置按当前格式处理，不转换旧格式、批量重写或推测意图。适用于 Change Plan、四分区 Delta、正式及候选模型源、设计记录、项目及工具配置的共享读取路径；单项、批量、状态、校验及写操作前置读取遇同一格式错误时同等交付。仅在解析或格式校验报错时，CLI SHALL 给出实际来源、原因、解析器已有的可靠位置、取得对应现行模板的方式及以下简短提示。诊断不内联完整模板，不另写 Expected 格式说明。

          项目配置按配置裁决规则处理。对其他可由 Agent 修复的制品，提示在授权内对照现行模板保留原意、修正并复检；意图无法可靠确定时先询问用户。

          CLI SHALL 保留已有的可靠行列、字段路径或字节偏移等定位信息。没有可靠位置时报告实际错误，不猜测字段或伪造位置。诊断无需推导或回显最小原文片段，不得泄露无关内容。YAML 诊断以解析器可确认的原始输入结构为界。直接书写的字段名保留原始键段。别名用作键时，消息和字段路径等只展示可核实的来源位置、别名或所属字段，不展开所引正文。受控写入附合法入口用法。文件原件按权限读取，受管 Record 提供受控原件读取。stdin 原文由提交者保留，CLI 无须回显、暂存或提供重取能力。解码失败不得用替换字符冒充原文，写入失败保持既有数据不变。

          CLI SHALL 统一维护与当前格式同源的模板，允许按需获取。无法可靠判定具体类型时，给出可选模板的获取途径，不声称已确定类型。未发生解析的纯列举不新增解析。成功、合法待办、单纯缺文件、权限、引用、上下文变化或业务门禁失败不附格式修复材料。CLI 生成的内部状态不属于 Agent 源制品，不开放对 Quality 等内部文件的手改权限。

          全局工具配置无法解析时，按所选模式明示问题、修复提示和全局 JSON 模板获取方式，读取时提供安全默认值，不把回退值写回损坏文件。项目 YAML 无法解析不返回伪造的有效值。
        acceptanceCases: []
      - name: 诊断与下一步行动
        body: 每条警告或错误 SHALL 在诊断本身说明发生的问题、已知影响与下一步可执行的处理，默认文本与 JSON 表达相同处置边界。能确定的制品格式问题引导在授权内修复并复检；缺少前提指出如何满足；缺少授权指出由谁确认及确认后如何继续；项目配置问题指向用户决定。保留业务专用修复信息与可靠定位，不虚构事实、不泄露无关正文、不授权绕过保护。诊断为判断提供依据，不替用户裁决或代替 Agent 判断进度。
        acceptanceCases: []
  element:deterministic-operations:
    declaration:
      identity: deterministic-operations
      kind: element
      parent: cli
      title: Deterministic Operations
      definition: Deterministic Operations 是 Realization 中提供可复现操作的 CLI 能力。它包含结构化查询、状态管理、程序化校验、验证证据持久化与原子状态转换，支持显式请求的差异和完整语义读取；静态工作指导由受管文件承载。它不替代用户意图裁决、Agent 语义判断或独立质量评估。
    sections:
      - name: 对模型和 Change 提供结构化操作
        body: |-
          Deterministic Operations SHALL 支持 Semantic Model 与 Change 的查询、搜索、影响分析、差异、验证与派生呈现，并以 identity 而非文件位置寻址语义对象。发现型命令 SHALL 默认返回完成其职责所需的最小投影；正式模型的完整语义 SHALL 只在调用方显式提供 stable identity 后由 `arch query` 返回，完整 Contract SHALL 只在显式使用 `--contract` 时返回；活动 Change 的期望完整语义 SHALL 只在调用方显式提供 identity 或显式使用 `--all` 时由 `xirang expected` 返回，默认只返回改动索引。CLI 不得以默认摘要、截断或改写替代完整 Definition 或 Contract。

          首建状态 SHALL 由 CLI 在已有入口按当前工作区与正式来源判定，不要求调用方另行探测目录或执行首建预检。`arch search`、`arch outline` 等 Formal 查询仍只查询正式模型，不隐式选择活动 Change，也不为首次建模引入一套 `arch … --change` 查询。已 setup 且没有语义内容时，集合查询成功返回空结果，不虚构根；CLI 在当前入口随空模型状态指出可依据授权项目证据继续 Explore、记录用户确认，由 Propose 形成首个完整 Change，无须先 Build。请求明确 identity 时仍按该对象不存在处理。空结果不是写入授权。未 setup 时指出需要 setup；正式来源存在但损坏时报告实际缺口，不给合法首建指引，不允许记录、编译或交付以空基准绕过缺陷。已有语义内容的有效模型沿用通常的查询结果，不输出首建说明。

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
        acceptanceCases: []
      - name: 原子提升 Candidate
        body: |-
          Candidate promotion SHALL 在用户确认精确版本后原子整体替换正式模型。

          - **Promotion 失败**

            - 原子替换无法完成
            - 正式模型不进入部分提升状态
        acceptanceCases: []
      - name: 在 Sync 前完整验证
        body: |-
          Delta sync SHALL 在应用前完整验证 Semantic Delta 与 Expected Semantic Model。

          - **Delta 无效**

            - Sync 准备阶段发现验证错误
            - 正式模型保持不变

          正式模型没有语义内容时，首个 Change SHALL 从空基准验证全部 Entries 的合并目标。已有模型损坏不得使用该入口；目标无效或准备后语义内容变化或写入路径不安全时不交付。
        acceptanceCases: []
      - name: 最小重写 Sync 单元
        body: |-
          Delta sync SHALL 只重写 Semantic Delta 实际影响的存储单元。

          - **Delta 只影响一个 Element**

            - Sync 应用该 Delta
            - 无关模型单元保持原字节不变
        acceptanceCases: []
      - name: Sync 失败完整回滚
        body: CLI SHALL 在交付的同次调用中对模型写入与正式归档移动共同处理失败。正式移动失败时撤回本次模型写入并保留活动 Change。此保证不包括进程终止后的恢复。放弃只封存 Change 和绑定 Record，保持正式模型。正式归档成功后，原始工作区本次 Exchange 的独立移动或容量统计失败只产生警告。
        acceptanceCases: []
      - name: 持久化验证证据
        body: Deterministic Operations SHALL 为委派建立本地上下文，核对工作区、实际提交与引用，按 Change 互斥、原子地保留实施基线与逐次委派的正式交付事实。查询区分形成缺口、任务进度、已交付文件和已导入记录。CLI 为 Agent 提供证据，不从评价或提交关系判定能否推进。
        acceptanceCases: []
      - name: 序列化是 IR 的确定性函数
        body: 框架语义序列化 SHALL 是当前 IR 的确定性函数，相同 IR 产生相同语义输出。重写既有正式单元时还须独立保留该单元的[用户元数据](element:semantic-model)；语义指纹不替代写入所需的实际文件基准。
        acceptanceCases: []
      - name: 固定 Frontmatter 键顺序
        body: |-
          模型序列化 SHALL 以固定键顺序输出 frontmatter。

          - **序列化 Markdown 单元**

            - 系统写入同类实体
            - frontmatter 字段顺序保持确定
        acceptanceCases: []
      - name: 排序 Relationship Entries
        body: |-
          模型序列化 SHALL 按 `source`、`kind`、`target` 依次排序 Relationship entries。

          - **输入容器顺序不同**

            - IR 包含相同 Relationship 集合
            - 序列化列表顺序一致
        acceptanceCases: []
      - name: 验证序列化往返属性
        body: |-
          测试层 SHALL 以属性测试验证 `parse(serialize(ir))` 与原 IR 相等，并覆盖转义、多行文本、空集合与缺省字段。

          - **序列化边界输入**

            - 属性测试生成有效边界 IR
            - 序列化后重新解析得到语义相等 IR
        acceptanceCases: []
      - name: 规范化无权威顺序集合
        body: |-
          语义比较 SHALL 将 Elements、Relationships、Kinds、Authored Views 及 `parents`、`children`、`sourceKinds`、`targetKinds`、`include`、`exclude` 作为无序集合规范化后比较。

          - **仅集合排列变化**

            - 两个模型只在无权威顺序的排列上不同
            - diff 不报告语义变化
        acceptanceCases: []
      - name: 保留 Contract 条目顺序
        body: |-
          Element Contract 内 Section 顺序与 Section 内 Acceptance Case 顺序 SHALL 保留并参与语义比较。

          - **Section 顺序变化**

            - 同一 Contract 的 Sections 被重排
            - diff 报告语义变化
        acceptanceCases: []
      - name: 规范化散文比较
        body: |-
          散文比较 SHALL 只规范化行尾与文件末尾空白后逐字比较。

          - **散文仅行尾不同**

            - 两份散文只存在行尾编码差异
            - diff 不报告语义变化
        acceptanceCases: []
      - name: 排除非语义存储信息
        body: |-
          派生字段、文件路径与文件名 SHALL NOT 参与语义比较。

          - **单元只改变文件位置**

            - 实体内容与 identity 不变
            - diff 不报告语义变化
        acceptanceCases: []
      - name: 以实体身份输出差异
        body: |-
          差异输出 SHALL 以 entity type 与 identity 为键，SHALL NOT 携带存储分区信息。

          - **输出模型差异**

            - CLI 报告变化实体
            - 使用 entity type 与 identity 定位条目
        acceptanceCases: []
      - name: 区分初始化来源与 Formal Comparison
        body: |-
          Candidate validation SHALL 将 `candidate.yaml.baseline` 的初始化来源与当前 Formal Semantic Model 的 comparison availability 分别表达。

          - **Clean Candidate 面对现有 Formal Model**

            - Candidate 从 clean 初始化且当前 Formal Model 存在
            - validation 仍以当前 Formal Model 作为 comparison baseline
        acceptanceCases: []
      - name: Formal 存在时生成 Promotion Diff
        body: "已初始化工作区的当前 Semantic Model 可安全读取且有效（包括没有语义对象）、调用方请求 Candidate comparison 详情时，Candidate validation SHALL 返回 comparison.baseline: formal、comparison.diff: available、Formal fingerprint 与从 Formal 到 Candidate 的真实 semantic diff。diff entries SHALL 完整表达 promotion 的 ADDED、MODIFIED 与 REMOVED 语义；未请求详情时不回传该比较内容。"
        acceptanceCases: []
      - name: Comparison 不参与 Review Digest
        body: |-
          Candidate comparison availability 与 diff 输出 SHALL NOT 参与 review digest；digest SHALL 只绑定 Candidate 的审查内容。

          - **Formal 状态在 Candidate 不变时变化**

            - 相同 Candidate 针对不同 comparison availability 进行校验
            - Candidate review digest 保持不变
        acceptanceCases: []
      - name: 通过 Validation 呈现 Change 差异
        body: |-
          xirang validate --change <name> SHALL 完整执行只读 Change 校验，默认只报告问题，成功且无问题时静默。JSON 按一次调用交付成败、可用结果及诊断，批量包含已校验、通过和失败数，未识别对象不计入。--preview SHALL 显式请求当前 Semantic Model 与 Expected Semantic Model 的差异预览，文本或 JSON 提供实体级 summary 与 concise entries，不创建展示文件。

          系统 SHALL 使用同一 Change compiler 取得校验与差异，不注册独立 diff 命令，也不将预览持久化为 Change artifact。`xirang expected` 是期望状态投影命令而非 diff 命令：它使用同一 compiler，只在所投影对象的改动部分以 diff 呈现，不替代 `--preview` 的实体级预览。显式预览返回空变化也是有效查询结果；不能因成功静默规则吞掉请求的预览。
        acceptanceCases: []
      - name: 完整处理 Element Definition
        body: |-
          Deterministic Operations SHALL 在 IR、解析、校验、序列化、Semantic Delta、semantic diff、fingerprint、Candidate、Sync、查询、搜索与影响分析中保留完整 Element Definition，并 SHALL NOT 以展示 excerpt 替代或截断该规范文本。发现型 projection MAY 省略 Definition，但不得返回伪造摘要；显式 `arch query` 与 `arch query --contract` SHALL 返回选定 identity 的完整 Declaration 与 Contract。

          - **发现与完整读取分离**

            - Agent 使用 search、outline 或 impact 定位范围
            - 这些发现 projection 可以只返回 identity、层级、匹配证据或关系摘要
            - Agent 对需要判断的 identity 使用 `arch query`，不得把发现结果当作完整语义

          - **完整目标语义保持原样**

            - ADDED 或 MODIFIED Declaration、query、fingerprint、Candidate validation 与 Sync 需要 Definition
            - 使用完整 Definition 确定目标语义，不做摘要、截断或语义改写
        acceptanceCases: []
      - name: 拒绝 Legacy Declaration Summary
        body: |-
          Deterministic Operations SHALL 对当前 Semantic Model、Candidate 或活动 Change 中 Element Declaration 的 legacy `summary` 返回明确 ERROR，SHALL NOT 将其作为 alias、fallback 或未知字段静默删除。

          - **Parser 遇到 Legacy Summary**

            - 当前输入的 `element-declaration` 包含 `summary`
            - 加载失败并指出应迁移为 `definition`
        acceptanceCases: []
      - name: 隔离受控文件路径
        body: |-
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Archive 随 Change 移动绑定 Record 时 SHALL 遵循同一 containment 与 symlink 规则。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          - **Managed path 是 symlink**

            - 任一记录或 Build 快照路径是 symlink 或逃逸受控根目录
            - CLI 返回稳定路径错误，不跟随链接也不写入目标

          - **Windows 路径分隔符不同**

            - record 命令在 Windows project root 下构造 managed path
            - CLI 使用 Node.js path API 保持 `.xirang/records/` 与 Build 快照路径的 containment，并仅在 JSON presentation 中转换为 project-relative POSIX path
        acceptanceCases: []
      - name: 通过 Show 与 List 呈现 Change 编译结果
        body: |-
          Deterministic Operations SHALL 从当前 Semantic Model 与 Change 的四分区 Semantic Delta 编译顶层 `show` JSON、顶层 `list` JSON 与 `--long` 文本结果，SHALL NOT 将 Change Plan 或 change-local `specs/` 作为 Semantic Delta 来源。

          - **获取 Change JSON**

            - 用户或 Agent 运行 `xirang show sample --json`
            - CLI 在 `data` 返回 `id`、`title`、`valid`、实体级 `summary`、以 entity kind 和稳定 identity 表达的 concise `entries`；compiler 警告与错误进入 `diagnostics`

          - **获取稳定 Change 列表 JSON**

            - 用户或 Agent 运行 `xirang list --json`
            - CLI 在 `data.changes` 返回列表，每项保留 `name`、task、last-modified、status 与 Quality 记录可用性，并增加 compiler-derived `title` 和 `deltaCount`

          - **获取详细 Change 文本列表**

            - 用户运行 `xirang list --long`
            - 每个活动 Change 的文本结果包含 title、实体级 Delta 数量与 task status

          - **列出 Change Delta 数量**

            - 用户或 Agent 请求包含 Delta 数量的 Change 列表
            - `deltaCount` 等于 compiler diff 的实体级 `summary.total`

          - **Change 编译失败**

            - 四分区 Semantic Delta 无法形成有效 Expected Semantic Model
            - `show` 非零退出并按所选模式返回诊断，且消费者不得将返回的 `entries` 视为有效目标状态

          - **忽略旧 Change 语义来源**

            - Change Plan 含有旧式 Delta 描述或 Change 目录含有 change-local `specs/`
            - Show 与 List 只使用四分区 Semantic Delta 和当前 Semantic Model 推导结果
        acceptanceCases: []
      - name: 使用 Verb-first CLI 与 Element Contract 术语
        body: |-
          Deterministic Operations SHALL 仅通过顶层 verb-first commands 提供 Change 展示、列表与验证能力，并 SHALL 以 `contract` 作为 Element Contract 在 flags、type selectors、JSON discriminators、交互选项、completion 与 diagnostics 中的公开术语；CLI SHALL NOT 注册 deprecated `xirang change` command group，也 SHALL NOT 接受旧 `spec` forms 或 forwarding aliases。

          - **使用唯一 Change 操作入口**

            - 用户运行顶层 `xirang show <change>`、`xirang list` 或 `xirang validate --change <change>`
            - CLI 提供对应有效能力，且 `xirang change ...` 不再是已注册 command group

          - **创建 Change 不受影响**

            - 用户运行 `xirang new change <name>`
            - CLI 继续通过 verb-first `new` group 创建 Change

          - **校验全部 Element Contracts**

            - 用户运行 `xirang validate --contracts --json`
            - CLI 校验 Formal Semantic Model 中携带 Contract 的 Elements，在 `data` 汇总已校验、通过和失败数，按对象报告的问题保留 `type: "contract"`，不逐项列出通过者

          - **按类型校验一个 Element Contract**

            - 用户运行 `xirang validate <element> --type contract`
            - CLI 以 Element identity 定位并校验其 Contract

          - **拒绝旧公开形式**

            - 用户提供 `--specs`、`--type spec` 或 `xirang change ...`
            - CLI 将其视为未注册 option、type 或 command，而不静默转发到新形式
        acceptanceCases: []
      - name: 管理统一确认记录生命周期
        body: |-
          record SHALL 通过文件名称管理非空确认记录，Build 与 Change 各用独立实例，保留完整/选择读取、CLI 局部更新和内部模型基准。不使用 explorationId/slug 双身份，不引入记录修订号，不要求调用方提供 sourceVersion。条目显式区分 nature 与 decision，结构只承载已确认目标，缺失状态不得默认确认。Change-context Record SHALL 可经 bind 绑定到唯一活动 Change，一个 Change 可绑定多份；除非用户明确授权 `record discard`，绑定 Record 保持活动；Archive 随 Change 封存当时仍活动且绑定的 Record。经授权丢弃的 Record 不随 Change 封存。CLI SHALL NOT 提供 consume 操作。

          更新保留未提及内容与结构字段合并语义；默认成功静默，显式 --diff 返回本次差异。show 按请求返回完整内容，不回显内部 hash 或 baseline。实现 SHALL 支持用户直接编辑合法记录；Agent 工作面仍 SHALL 要求通过 CLI 操作，不提示绕过 CLI。格式失败时 SHALL 给出来源、原因、已有的可靠位置、简短提示、模板获取方式和修复用法。Agent 可通过受控入口读取损坏的持久化原件并提供完整候选。CLI 在原件未变、格式与结构有效且绑定、确认、决策及历史基准得到保护时才原子替换；失败保持原件。CLI 校验格式与确定性关系，不代用户确认设计。
        acceptanceCases: []
      - name: 返回记录校验与上下文变化
        body: |-
          Record validation SHALL 分别报告格式、文件身份、结构部分的 Kind / parent / Relationship 端点解析、显式上下文关联与模型变化的确定性诊断，不推断自然语言冲突或完备性。相关上下文变化 SHALL 阻止复用旧检查结论；意图判断由 Agent 完成并由用户裁决。已初始化工作区的首个 Change 和初始 Build 均可基于有效空模型，存在而损坏的模型必须报错。

          - **合法缺失与损坏分离**

            - 首个 Change 或首次 Build 没有正式模型，或已有模型损坏
            - 前者可创建合法记录，后者失败并保持源与目标不变。

          - **结构引用无法解析**

            - 结构对象的 kind、parent 或 Relationship 端点无法解析
            - 返回带对象与字段的稳定诊断，不写入。

          - **格式合法不等于意图完整**

            - 记录通过格式与结构校验但仍可能遗漏某个行为例外
            - CLI 只报告确定性有效性，不输出已完成语义覆盖的结论。
        acceptanceCases: []
      - name: 提供稳定 Record JSON Contract
        body: Record JSON SHALL 以 `success` 表达本次调用结果，`data` 仅编码请求的数据或必要交付结果，警告与错误在同一对象的 `diagnostics` 中。无结果、无诊断的成功仅返回 `{"success":true}`，失败非零退出。必要的创建文件名正常返回，普通回执不暴露内部来源或目标指纹；选择读取与完整读取各自保留所请求的全部内容。
        acceptanceCases: []
      - name: 核对记录的已确认结构
        body: CLI SHALL 在顶层 Change 校验中将每份绑定 Record 的已确认结构与完整 Expected Semantic Model 比对，在 Candidate 校验中将 Build 来源快照的已确认结构与 Candidate 比对。只核对声明的对象和仍有语义的字段，兼容保留的旧格式元数据不参与比对，确认删除要求目标不存在。冲突须指出来源、对象和字段，阻止对应校验通过。无记录时跳过该项。自然语言的落实由 Agent 判断。核对为只读操作，不写证明文件或维护覆盖状态。绑定清单与 `record status` 的上下文变化判断独立可用。
        acceptanceCases: []
  element:expected-command:
    declaration:
      identity: expected-command
      kind: capability-specification
      parent: deterministic-operations
      title: Expected Command
      definition: Expected Command 定义 `xirang expected` 对活动 Change 的 Expected Semantic Model 的只读投影：默认只输出改动索引，按显式 identity 或显式 `--all` 输出期望状态内容，并以相对当前模型的 diff 呈现改动部分；它不写入项目文件、不修改模型或 Change、不持久化投影，也不替代 `validate --change` 的校验与预览。
    sections:
      - name: Scope and Non-goals
        body: "`xirang expected` SHALL 只读投影指定活动 Change 的期望状态，不修改项目、模型或 Change，不持久化结果，也不替代校验或实体级差异预览。"
        acceptanceCases: []
      - name: Business Logic
        body: |-
          `xirang expected <change> [identities...] [--all] [--json]` SHALL 使用与 `validate --change` 相同的编译器，对照 Formal 编译完整目标后投影。已初始化且无语义内容时使用有效空基准。

          未给 identity 且未带 `--all` 时，命令 SHALL 只输出改动索引，不输出任何 Declaration、Contract、Kind 或 View 正文：

          - 每个被改动对象一行，含 entity type、identity 与操作
          - Element 行另列 Declaration 被改动的字段名，以及被改动 Section 的标题与操作，ADDED、MODIFIED、REMOVED 分别以 `+`、`~`、`-` 标记
          - Relationship 行列出完整的 source、kind、target 与操作；Relationship 的 identity 即其全部内容，索引中已完整

          索引不输出条目计数；有无改动只以条目列表是否为空判断。Delta 为空（包括只有 `.delta-noop` 标记）时，索引 SHALL 不含任何条目并以零退出：文本输出说明没有改动条目，JSON 的 `data.entries` 为空数组。

          给出一个或多个 identity 时，命令 SHALL 只输出这些对象，按参数顺序呈现。参数可以是 Element、Element Kind、Relationship Kind 或 Authored View 的 identity；Relationship 不作为参数，其完整内容已在索引中。所选对象未被 Delta 改动时，输出其期望状态的完整内容并标明未改动。

          Element 的输出 SHALL 包含：

          - Declaration：kind、parent、title、definition 的期望值；被改动的字段以当前到期望的行级 diff 呈现；并列出期望状态下的 parent 与 children identities
          - Contract：按期望顺序列出全部 Section。ADDED Section 给出全文；MODIFIED Section 给出带完整上下文的 unified diff，未变行只出现一次，`-` 行为当前内容、`+` 行为期望内容；未改动 Section 给出全文并标明未改动；REMOVED Section 列在期望 Section 之后，以 `-` 行给出当前原文

          REMOVED Element SHALL 以 `-` 行给出其当前 Declaration 与 Contract。Element Kind 与 Authored View 给出期望内容，MODIFIED 部分以 diff 呈现，REMOVED 以 `-` 行给出当前内容。

          `--all` SHALL 输出全部被改动对象的上述内容，等价于依次给出索引中的全部对象；Relationship 仍以三元组与操作呈现。

          默认输出 SHALL 为供阅读的 Markdown 文本；`--json` SHALL 在 `data` 表达同一信息：entries（entity、identity、operation；Element 的 Declaration 字段与各 Section 的 title、operation 及当前与期望全文）。JSON 以当前与期望全文表达改动，不内嵌 diff 文本。文本输出中的差异 SHALL 按字段与 Section 的原值比较，不在比较前裁剪或规范化空白：当前值与期望值不同（包括仅末尾空白不同）时出现对应的 `-`/`+` 行，期望值保留其末尾空白。命令帮助只说明调用方式与参数：`<change>`、`[identities...]`、`--all` 与 `--json`；shell 补全 SHALL 对 `<change>` 位置参数补全活动 Change。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: Delta 记法、operation、identity 冲突、目标校验错误或正式模型损坏时 SHALL 非零退出，按所选模式提供诊断，不输出期望内容或索引。Change 不存在或非活动时同样失败并给出可用 Change。`--all` 与 identity 互斥。同时存在多种同名实体时列出候选，要求 `<entity>:<identity>` 限定。当前与期望模型均无该对象时指出 identity。这些选择错误均非零退出，不返回其他对象的部分结果。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、操作与可观察结果验收。
        acceptanceCases:
          - name: 空基准的首个 Change
            body: |-
              - 已 setup、正式模型没有语义内容，活动 Change 含根 Kind 与唯一根
              - 命令输出该 Change 的索引；按 identity 读取时给出期望内容，全部操作为 ADDED
          - name: 无效 Change
            body: |-
              - Delta 中同一 identity 同时 ADDED 与 REMOVED
              - 非零退出，默认 stderr 报告冲突且 stdout 为空；JSON 的 diagnostics 报告冲突，不含目标数据
          - name: 索引不含正文
            body: |-
              - Change 修改 `authored-views` 的 definition，新增 `test-entity` 及其两个 Section，移除一条 Relationship
              - 索引列出 `authored-views` 的 Declaration MODIFIED（definition），`test-entity` ADDED 及 `+` 标记的两个 Section 标题，以及被移除 Relationship 的完整三元组；不出现任何 definition 或 Section 正文
          - name: 空 Delta 的索引
            body: |-
              - Change 只有 `.delta-noop` 标记
              - 文本输出说明没有改动条目，`--json` 输出 `data.entries: []`，均以零退出，不输出计数
          - name: MODIFIED Section 的 diff
            body: |-
              - 某 Element 的 Business Logic 被修改一行，其余 Section 未改动
              - 输出中 Business Logic 标为 MODIFIED，仅该行以 `-`/`+` 成对出现，其余行只出现一次；其他 Section 给出全文并标明未改动
          - name: 跨类型同名
            body: |-
              - `test-references` 同时是 Element 与 Relationship Kind 的 identity
              - 只给 `test-references` 时报告歧义并列出 `element:test-references` 与 `relationship-kind:test-references`，非零退出
          - name: 仅末尾空白改变的字段
            body: |-
              - Change 只在某 Element 多行 definition 的末行、或某 Authored View title 末尾增加两个空格
              - 文本输出对该字段给出 `-` 当前行与 `+` 期望行，期望行保留两个末尾空格；JSON 的当前与期望值同样不同
  element:list-command:
    declaration:
      identity: list-command
      kind: capability-specification
      parent: deterministic-operations
      title: List Command
      definition: List Command 定义 `xirang list` 的行为：扫描活动 changes，统计任务完成度，并支持 `--json`（含 qualityStatus）、`--long` 与 `--sort` 输出；它只表达当前 active-change 表面，不提供 Contract 扫描或 Contract JSON listing。
    sections:
      - name: Scope and Non-goals
        body: list SHALL 仅扫描 .xirang/changes/ 活动目录，排除 archive/，默认与 --changes 等价，不扫描 Contract。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          默认表格 SHALL 展示名称与任务进度，--long 含标题、差量数量和任务状态。默认最近修改排序，--sort name 按名称，结果确定。沿用顶层 Goals 口径，不把修正或子项加入分母。totalTasks 包含跳过，completedTasks 仅统计 [x]，跳过单列 skippedTasks；有目标且无待办即处置完毕，不能声称跳过已完成；缺失任务文件仍为 No tasks。明确 `## Goals: none` 时无论有无修正均以无实施目标呈现，JSON 的 `status` 为 `no-goals`，不误报没有工作或已经完成。两组详情由 status 提供。

          JSON 的 `data.changes` 各项中的 `qualityStatus` SHALL 仅表示活动 Quality 记录是否存在且可读。缺记录为 `MISSING`，存在且有效为 `PRESENT`。不读取 Exchange，不以提交与工作区比较得出质量结论。记录版本不符或损坏时明确诊断，不能当作缺失。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 活动列表为空 SHALL 显示 No active changes found.；缺 changes 目录退出 1 并指引 setup。缺 tasks.md 仍列该 Change；格式错误明确诊断，不能按缺文件处理。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 以List Command 的实际输入与结果判定。
        acceptanceCases:
          - name: 目标进度和质量分离
            body: G1 完成、G2 合法跳过、有待办 R1，目标总数 2、完成 1、跳过 1；无 Quality 时 qualityStatus 为 MISSING，status 查询仍能看到待办修正。
          - name: 仅归档
            body: 只有 archive/ 时列表为空；缺 tasks.md 的活动项仍显示 No tasks。
          - name: 仅有修正
            body: "声明 `## Goals: none` 后只列待办 R1。列表显示没有普通目标，目标总数、已完成与已跳过均为零，任务格式合法；`status` 仍报告一项待办修正。"
          - name: 仅有实施基线
            body: "有合法基线且尚无独立评价，`list --json` 报 `qualityStatus: PRESENT`。导入评价、实施 HEAD 前进后仍为 `PRESENT`。记录损坏时报告具体问题。"
  element:show-command:
    declaration:
      identity: show-command
      kind: capability-specification
      parent: deterministic-operations
      title: Show Command
      definition: Show Command 是活动 Change 的只读展示入口。它支持在允许交互时选择活动 Change，文本呈现 proposal.md，JSON 呈现编译后的身份、概况和 entries，显式 review 模式交付完整审阅投影；诊断按调用模式交付。它不提供 Element 或 Contract 选择，也不将展示结果作为新的规范来源。
    sections:
      - name: Scope and Non-goals
        body: 顶层 `show` SHALL 只读展示单个活动 Change。它不提供 Element 或 Contract 选择，不写入投影或把展示作为语义来源。
        acceptanceCases: []
      - name: Business Logic
        body: 指定名称时直接展示。未指定时仅当允许交互且有活动 Change 时列出候选并展示选中项。默认文本 SHALL 输出所选 Change 的 `proposal.md`。`--json` 编译该 Change，在 `data` 返回 id、title、valid、实体级 summary 与以 entity kind 和稳定 identity 表达的 concise entries；显式 `--review --json` 返回完整模型对照、Plan 和有效性，编译诊断进入 `diagnostics`。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 无活动 Change、名称未知或已归档、非交互却未给名称时 SHALL 退出 1。分别提示无候选、未知项与可用的近似匹配、或提供名称的用法。JSON、非 TTY、`--no-interactive` 或 `XIRANG_INTERACTIVE=0` 不提示选择。编译失败非零退出，交付原因和处理建议，不把局部 entries 当作有效目标。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、操作与可观察结果验收。
        acceptanceCases:
          - name: 交互选择活动 Change
            body: |-
              - 执行 `xirang show` 而不带参数且 stdin 为 TTY
              - 列出活动 Changes 供用户选择，然后展示选中 Change
          - name: 无活动 Changes
            body: |-
              - 执行 `xirang show` 而不带参数
              - 不存在活动 Change
              - 显示 "No changes found." 并以 exit code 1 退出
          - name: 非交互不发起选择
            body: |-
              - 指定 --json（即使在 TTY）、stdin 不是 TTY 或提供了 `--no-interactive` 或设置了 `XIRANG_INTERACTIVE=0`
              - 执行 `xirang show` 而不带参数
              - 不提示并打印示例提示（`xirang show <change>`）
              - 以 exit code 1 退出
          - name: 展示活动 Change
            body: |-
              - 执行 `xirang show <change>` 且 `<change>` 是活动 Change
              - 展示该 Change
          - name: 未知或非活动 Change 被拒绝
            body: |-
              - `<change>` 不是活动 Change（不存在或已归档）
              - 打印 `Unknown item '<change>'` 错误
              - 给出最近匹配建议（如有）
              - 以 exit code 1 退出
          - name: 文本展示 proposal
            body: |-
              - 用户不带 `--json` 执行 `xirang show <change>`
              - CLI 读取 `.xirang/changes/<change>/proposal.md` 并输出其内容
          - name: 编译与审阅
            body: 活动 Change 可编译但有警告时，普通 --json 从 data 取得概况和 entries，diagnostics 含警告；显式 --review --json 才交付完整审阅投影。编译失败非零退出，不提供可审阅的有效目标。
  element:status-command:
    declaration:
      identity: status-command
      kind: capability-specification
      parent: deterministic-operations
      title: Status Command
      definition: Status Command 是活动 Change 的只读查询，展示制品状态、Goals 与 Required Corrections 分组进度、绑定记录和适用的质量概况，区分空结果、缺口和调用错误。
    sections:
      - name: Scope and Non-goals
        body: status SHALL 只读展示活动 Change 的制品、两组顶层任务、绑定记录与适用的质量概况，不修改任务或审查历史。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          文本和 JSON SHALL 分别给出 Goals（goals）、Required Corrections（requiredCorrections）的 total、completed [x]、skipped [-]、remaining [ ]，不重复任务正文。子项不独立计数，无修正时四项为零。结构非法时报告缺口，不将部分解析当成成功。文本逐项列出精确绑定文件名，JSON records 每项仅 filename，无绑定省略。`--no-records` 只跳过清单，清单不参与推进判定，隔离前后可据此核对。

          `status` SHALL 区分适用制品的就绪情况与质量进展。缺 `tasks.md` 为制品缺口。声明 `## Goals: none` 时 Goals 四项均为零，修正及其跳过按实际状态展示。即使任务待办或制品不齐，默认仍报告可确定的已导入 Review 与 OPT 事实及独立诊断，详情由 `quality status` 查询。`--no-quality` 保留制品、两组进度、非质量诊断及适用记录清单，跳过 Quality 读取及相关输出。两项查询开关均不改变 `blocked` 或 `ready` 的判定。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 未选目标且无活动 Change 时 SHALL 以 0 返回有效空查询，文本明确无活动 Change，不带创建指令或成功回执，JSON 的 data 为 {"changes":[]}。已有活动 Change 但未选时非零退出，诊断报告缺少必需的 --change 及可选项；显式不存在时报 Change '<name>' not found 并非零退出；JSON 失败以 success 为 false 和 diagnostics 表达，不冒充空查询。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 以Status Command 的实际输入与结果判定。
        acceptanceCases:
          - name: 双组分开
            body: G1 完成且子项已跳过，G2 待办；R1 完成，R2 整项合法跳过。文本和 JSON 两组按总、完成、跳过、待办分别为 2/1/0/1、2/1/1/0，不列正文。
          - name: 空与错误
            body: 无活动 Change 的空查询不是空 stdout；显式 --change missing 仍失败。
          - name: 独立选项
            body: Quality 损坏，绑定 r.md。--no-quality 仍显示 r.md 和两组进度，无质量诊断；再加 --no-records 才省略清单。
  relationship-kind:consumes:
    identity: consumes
    body: ""
  relationship-kind:invokes:
    identity: invokes
    body: ""
  relationship-kind:produces:
    identity: produces
    body: ""
  relationship-kind:validates:
    identity: validates
    body: ""
  "relationship:agent\0invokes\0deterministic-operations":
    source: agent
    kind: invokes
    target: deterministic-operations
  "relationship:change-closure\0invokes\0deterministic-operations":
    source: change-closure
    kind: invokes
    target: deterministic-operations
  "relationship:deterministic-operations\0consumes\0change":
    source: deterministic-operations
    kind: consumes
    target: change
  "relationship:deterministic-operations\0consumes\0confirmed-design-record":
    source: deterministic-operations
    kind: consumes
    target: confirmed-design-record
  "relationship:deterministic-operations\0consumes\0semantic-model":
    source: deterministic-operations
    kind: consumes
    target: semantic-model
  "relationship:deterministic-operations\0produces\0confirmed-design-record":
    source: deterministic-operations
    kind: produces
    target: confirmed-design-record
  "relationship:deterministic-operations\0validates\0semantic-delta":
    source: deterministic-operations
    kind: validates
    target: semantic-delta
  "relationship:deterministic-operations\0validates\0semantic-model":
    source: deterministic-operations
    kind: validates
    target: semantic-model
  "relationship:explore\0invokes\0deterministic-operations":
    source: explore
    kind: invokes
    target: deterministic-operations
  "relationship:post-propose-validation\0invokes\0deterministic-operations":
    source: post-propose-validation
    kind: invokes
    target: deterministic-operations
  "relationship:propose\0invokes\0deterministic-operations":
    source: propose
    kind: invokes
    target: deterministic-operations
  "relationship:snack\0invokes\0deterministic-operations":
    source: snack
    kind: invokes
    target: deterministic-operations
reached:
  element-kind:browser-specification:
    identity: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    body: 778efee11d836072811ea2c4c5aeca823cecaa44b6169350e7c47d7ee92071e5
  element-kind:perspective:
    identity: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    contract: 47d1d0b33374b93a697dddf5b4b1947f2247dccef58b3eab195e7678da749d52
    nodePresentation: ca39e84a6ef535696faae7ce459143ea6f6c7cb513418701620971a228cb27da
    body: 4022b943517b7dcc478da2029020d323c2574f1ec199cc8c09e11e555cd5bf0d
  element-kind:project:
    identity: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    root: b5bea41b6c623f7c09f1bf24dcae58ebab3c0cdd90ad966bc43a45b44867e12b
    body: 9228549fcba6fb49110cb0cfb820fecf9b01b5675dcd876916a078d285b93f53
  element:acceptance-case:
    identity: 587a1edfb925700c0bcf0a8822e2d6dcef04f8807ce3610167b075e50cc840d6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: b8d04e8098b69733a2253ba85a12df2213b0f665b6e356e4c060eef1e9ac13cd
    definition: 5febeb18cda3f9ac32300fb1502eb5ae4757cd937a3aa932c20855681e2b9d22
    sections: 07bbd8d5bbb78361cc3685de6ac3a443f7dabbd2a9773f9e9a822a559a8aa07a
  element:agent:
    identity: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: aa7e6ee1e235416d3a78563dacb10d0a1e28726e11174523a1b1c487e0387b5c
    definition: 25bb990244004f83f5e7fbf345d4bfd06829680c53675808f0b6038c2060e201
    sections: e5d802254dd46f4eb6b1595aadb0443cdfd25153e859235a8f834a5ffb7386c2
  element:agent-exchange:
    identity: daef7b1a1a9f0bce26688a5dd06f15e6d61baa10deed3357e27dc61b8820567a
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 957856217ae8325d4eaba8d64ef4988ed21a6c885ccbcb613b67b065ab8ed5a8
    definition: b05b7b3ab23aea22b44b4b40a7ee5f3b87e2b33d373e2ff8ea1232a745862334
    sections: 5c81fcd24c69cda01385b1a6bbae11d0e85e8a56a419f2356d3debf0386c302b
  element:agent-prompt-guidance:
    identity: 62bf6ecfb80ff56772e548c10b3b054310fd9c24bfea6ab9f867693bc6335d8c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 348f3748f8fd98ae9746067d1f911aaec1e0df75869c6cce8128b69c991ce3d3
    definition: 4876f5ec81143476ebd837e440a2bbe036b2d839f2238506f8e04b42bc6dae6d
    sections: a16c9a5fb6a20b9c18571bbdcbcbdc91f8f569a2a1825e6ba2cd262d661520bf
  element:agent-tool-integration:
    identity: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 67fa6993a637d1c89cdd72412962280d2f3a96b41376f612d5af38d86cdd3110
    definition: 2e657b49272cd433f90106d346a319cde5bc7c8f2ee15ddbb2f8c9610c3cee05
    sections: 33d6ace3d3d7a83b369f4f5be5cd241d462e71f5a96bd7f7b6338754d8df0527
  element:agent-workbench-projection:
    identity: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 4d014b54a3cd99e6ba969e68afeff21c76fb840b4f91d48a83f9528824f64b1f
    definition: 3035fc0a05cee29e5873439de14bc7120545bc5afc4f57f42a29be7936889bb9
    sections: bde175be28f9a87b997330e0a682e02b1eee23de9739704786aff8a2eead5edb
  element:agents:
    identity: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 21cf98a292e9401545813f9dce5eb1fb63e96c9701376b931f0bd7ed326b78d6
    definition: 80da8396b78f729e35a514911ddc37d9cad1cf4b6a557f81b9591bd1f0f0a73c
    sections: 1f8c08cac4c4e8607b562725a339840d3f2bf9549a0e91ed0f76ece93205d747
  element:apply:
    identity: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: 417cf9c08b0b8d6c7b661371dbe0bfc75445bb4b2a1ca626afd4e4ca1dcbd8d1
    definition: 874b6e5fbfab53a2e3bb9814430a1b07e58cc72a0254871ae5434a4fadb47c7b
    sections: a11f119a2ab7187fa7dd81a59a9fdaf95f1ba96f675b081cd096a776e893dba4
  element:apply-quality-integration:
    identity: 75da9390cee58efcd225244ebb7924de856e0ade9f0951590e0b9a0e375cfdb4
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: a1243c16f7896d658b258ad91c0c9265d17ef73a30082f5024bcc81472b25d28
    definition: cfb66bdc0402137797930867582b6dc46bbfdf787cc77c072d0415828d7e809b
    sections: b3fc0faca6d0f1ec447843aa334dc40e6312202fc1eceb8fc9385e44492c08f1
  element:apply-role:
    identity: fa9b7ee342cdaf2ceee230b7787c22057947d0861679566524853aa89bb470a8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 656c41de4a7abf365a6e9a3c33ab7fc12c26069a1cd0448442c20cb4f54e273a
    definition: 2e7d57d17f0f40bc6148885e4b29331cf3d0322ffcc3b0f4b3d6f9c311a54eba
    sections: a13a378e833a484389e0afcb39d0bd68e464fc7c34db07b0b96be813f7bdd8ed
  element:apply-workflow:
    identity: 5a356230cad55254a6d462284b700a018a86a15c779462718ca9fecd15906a57
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 53fe65fe9eb2970a85cf63355e262ee65c15e027393753872f5d5aac00f0132f
    definition: 7fbe024bda3f8bcdd2fe2467fb2e2c830d5c628aa0893dacb57efdb82be06f51
    sections: 46e280ae427c6aae1fe70e48cb857ec624b16b6241c1b8a712a573913dac94bb
  element:arch-export:
    identity: 6ddc34e10801dbf85ff964578642184882ef1ff91042c06f5fd73c87a3b25eeb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 38588e4038954651a388e56dbd8052008ae66f5c0e40168826340e9239a29bbc
    definition: 10b9efea5c3b05c1f2d5eecbcb3eca92894817d8866e9ed5be6f0d81a5bcf179
    sections: 6895b061c6bf5ff3c8b89f18a1a9d37482ffdd97b9d33984209d9bef95321184
  element:arch-impact:
    identity: 5b63302a46d9a58567fde98c524260ea77d74acadef1ec167c72914c87201496
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9400b14993bda271ba3e2197cf5ca102f7d3f312b6436cbe3f08dd02c3b66d83
    definition: 2e3078c527cc60196e5bca4b825868f5435c5d8f793c623e8d1e986e56c72241
    sections: 02507b32fe5955157c12ffb88a8101c1e53e2a55b8a7db62bafbe4421701c2d7
  element:arch-outline:
    identity: c83a1959fc5522b7d40adf551407a8fe5d1958c3e418e0c1fdbca9811399fe50
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 51650d2eb8e3668c45cb6cd5beda035bbbb7f9ba1ea9caa597dc88d85231e4e1
    definition: b52f06d7fd8653c4af7648179ff05e71a6b822328bc025ab758a9899ce0baf51
    sections: ec17cb234918cfd1e999cf436ad61abdc691ff57e8c2fcc1d9a53fcc42287336
  element:arch-plan-remove:
    identity: d04a55fa6e6f0960af581ad8030f3cbd422043006de1953668a4d44f1902b7f1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 73148aaf280cd51735652cfa818ba8488d03df08f74552a0ede9179b2b9f9354
    definition: 3f94e6b1a3136603d0c1bfb215fc7621aaeebc5291a3d44627dd8bf300f949ed
    sections: 5f56765537ea5069df06ef3bb8765c97df465a0409af1e86f7cc051afe6f6e7d
  element:arch-query:
    identity: eec4765ca7404ab5a2c492d29a001335fcb46bdf6643f96bfda0bc75c825be23
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 42fb0fd5426770c4c36ec20938d03e91996fe98609a277205f50ab9abfead92d
    definition: 6f76b7eb21abc07b2440396f623b97916267f10f8d07eaef255c8a4b2910b3cb
    sections: 26dc322f2e306072721ab60111c17c98b236efa048aa673e69b14a036137d6a0
  element:arch-search:
    identity: 4b2a55ac4d236471bc1ee565b81770e4b4b807e0dcc0d887b8560edf1fff989e
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a6076f1d0e38fab34102f669e76dee6dcca2fe8174aacd749a02160ebb79e92d
    definition: cbc92fae6d1b578f29b657beb227d6cf42f309190f484dba2d040c8108049709
    sections: 51de53de8cdfd56adc6158fd187c96bcdafc0f6604bc06daea4819eb2366880c
  element:arch-snapshot:
    identity: 45374da2bf0aafe1662b251a92815f2439480b26beeddc16ef77f61b80f7dfea
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e3a0da5ceb0c4f3bc0ce6c373cae8cde53cbc7261e87cff69a1d452a51eda55b
    definition: 2c439aad6774aa4ca943151893b2504548b07f807d80a07193e46d16b5707db2
    sections: 5db75926845a3e990ac0f409a1a634f7586230ba55a85056654fe09fe7c3cc9c
  element:arch-validate:
    identity: 8690888e4c79e9b6d9d393ef1df2997d0c78f210933edf6d7bfa52b061b943a1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: bd2b74dd377679c2d64d05bda5cf461ef6d8307d06e659628b031673790bf757
    definition: 64f60fc7104822493fec6d107ba5eb132c311f444b06f9986fa465a9476237a4
    sections: a40ab7e9eee38562796f0b36771429c2dc564b41cf876dd01e74d5e98fb4dd14
  element:archive-role:
    identity: 39b74c6f1eb26ed311ff58539d0b5d81cb051a006b6f6ce1051bdc4b8aa2eb20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 0d7a5516af65293799608363a561a803504ae319cb3bb19f24bbadf3d6eb0a98
    definition: ae46813545465754af16bb4b2e13260a1c4ca070055c1ee28179b9e4f4ab7950
    sections: bc486d44d82b7c6e473571419dc823bc5d642b48299ea1631326edf4ec95aedd
  element:artifact-authoring:
    identity: 4bda770104051cc314f8f6c8ccefceaa871ad3ba9c2e742cc894579a0983e0da
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 1169726e9ad4ab359bf8126c21f2991bb942e6486d8ca057aea3f0603596ed17
    definition: 726fff214ca05677a46efe9484e34ac64863b256f2a79909d3330c0a57027c46
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:artifact-graph:
    identity: ac1ce99542c6ad9d8dd1ff2c6c345d0f0c8ccc83b33cf5bf22b0fa8d0b13228e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a748f837965e21c52d207d5de10d69b49bb7abd94ca080d802d16f2bee654b99
    definition: 1931888e6b278ce211fa7e25b7e2b085004ff76aade5ced988c97abf08cd4463
    sections: 3f52e9454e7853e64a72d0123c3476f0f001edc6824975ee1476c17c26a6fbcd
  element:artifact-workflow-commands:
    identity: 3c6e9c3b9a0cf987a35a95536af838b96ed37d5ca03985768f87b1e46f851832
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 2d72472cbd876325da8d187e464b440a38b93f20d76fef2d80cb6d57732aadbc
    definition: 8d1fd7bf676e900b8644aa42c07fb269bccf67b1bb7c10ac3f4e80c9d477499f
    sections: 839b8978f7cd52c0953cacce85cc793d84c347d261a8c76a7a506589ad60e4aa
  element:authored-views:
    identity: 7f46fa7d7561a033f0af3fbe24fff04fe9d014cd26dec4439f4a7197caee38b0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f702f4cf234fec557e751397a92cfe850194212afbb449a03de2f4cb38bfd5ad
    title: d00b554826e6231ee3d52c77fac087c3c790c911216278818ff33d57391ef2b8
    definition: f3a9e1cfd0b209ca00e9a53f6aa5604a56b4974ba4eb477dce733cc3e49b4b0a
    sections: 6d334b17cf4b589ce0fb31de025f129213d9adadde79c3bb1ec01c8d169ea19f
  element:authoring-conventions:
    identity: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 3807562bebb9c6d8304f8b67c6a1091b533ab61a1b0543cec61869509493f446
    definition: 06c5b6594f3552aef7fda685323d2d441bb0bfd4620a173db3e3d86e3f49b4e1
    sections: f4a553d9f9d34f807d7887ce0cf96478ecd878700d449f34ff73d68973063793
  element:branch-isolation:
    identity: c4fc9fab1e60ffb12f2cce1f9a55870188e7bf76b7f5652540a4d2dd769b9229
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    title: cd3859ddddf26adf7871be51b76428c146a1ff51870e5d0339563b3e12231262
    definition: d1eeb4100802855c4f84346410b3bda6d0f32df895dc2eeb23586e2914ec502e
    sections: 887ff30db6049cfae66358b13c01dd1d9bf1568f9285eb0cd1815f5e0031c032
  element:business-specification-standard:
    identity: 152e246f6878c4e1e2246375a27cb37cdcecc27bbb142a6b4fdbbcdd623ae0ef
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    title: 8bf8876062341c0b51ae152a7bfa926b90fe4e1ae0ff08fa653afc0d8f34d082
    definition: d48512c2371fd1dba6a83d40e2a8aa465a2df143afd20a5b5b9d4f162e340f1f
    sections: 41e42fbf5eb68438ff35960e75309d31ad0c3330aaa680eb2023e3f7b899dc3f
  element:candidate:
    identity: 6201e275c993fded1b6a1b7b64f106686c702d9fdff8af32b560aad5d781015c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    title: db6efafb36497e3314b9535cfae8057d1ef7fa7ba0d12fe1bd8b0fb8d52cd9b7
    definition: ea6670cf89d4e94b91494b3afda7655fd026535f7f8297b93517371011c1a976
    sections: 0c8768adf608178d838fceb72eec5859bd140fc8c423956bbb107662c9b6d407
  element:candidate-commands:
    identity: c288d36aaac85a7f284d767439e902f9898e6fe7f749c6dc2924b7326f9dd8ba
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9d55959e9ace19b5a748dfa07b533f95d870b66191f97603fcd14de89284d32a
    definition: 2abb282dcb2d7e51d5960faa97babc46c7e8c0400e676ecc2ed029b80eeef933
    sections: 46b1b017d4b395cb055513fc3f645493e7ce281982564004be74febdf1b04c08
  element:change:
    identity: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: a6b1ba0f36034cb8a7bd6177d21ed52f6411741070965d34871e1f949c8458c7
    definition: a4d1dc4947b4be33d12d531cc8442e0ee456c23cc6bd819111872bf9c2c0ac67
    sections: 5384b0606806b5c03739e6fa3fe8783585193a71eb688b0c6c2b7632272ef5b3
  element:change-archive:
    identity: e636deff29a5f4c9736b06529f3637241bc7b4723d0ef9b4f5443359904d786c
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    title: eaceb283c9fa761daa75490628a22d2725095c9c6f4fa4c8c021e9cea662b6b0
    definition: a4f0f5b102042c80f08671411cb43433ee7ed7d508abed5ae3f4d6caafaf2a89
    sections: cac50d49c347ebd724c320492dafda91deb2aab37e8cc6d6e89c458001645094
  element:change-closure:
    identity: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 51e53fecae3107e402a3289a856656aba69599ac6f40a0e2c51ba8d6322fdaa5
    definition: 439ce667b2a5fdf3e6df2a4749f41eab56b9dd06e22e0c870bd09c7ecf0ac7f6
    sections: 0909e43e40e4e212be5955ad3d0ca4fa67fc3abe99b1c4c24366ea73f943bb41
  element:change-formation:
    identity: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 84cb0440d34dbaaea2cc3901a87cf8a7167bb48c5716d564a26b0387546874eb
    definition: f9eaabcddf0f3ff71d56e9c8f792f10cb04da7193bf73e7cc22c7d4588329530
    sections: c0edde57c4e899153679fbd29a415a0c1fc5f8ca08a2bd5f3eb71645043c9ba1
  element:change-implementation:
    identity: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 3596b1bb8b6585684d401d30f69ce92b5a9fac3a434aa4b55c5261e2bf19dce3
    definition: 61689edfb44f3bc7eb2c079f306c5cf578ddd15567e97e6bff1f927b96e4cbee
    sections: fa5fa65bae272c4140d749fcbc305068a223dbd0d73140518e73e58c6deb029c
  element:change-plan:
    identity: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 8f9db307efd65815895b439ec910cb2765e097c7d45b30177ce86b48900cdf44
    definition: 8f8067a1c7b95ec2371187ccb4d6fe4a8ead5523b412d15f5fbcc1c00d27d3d7
    sections: 29e29027eed6a711963f5cd58d79fd10abd990cf3689f2481e90b6c68b9c0e3a
  element:change-realization:
    identity: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 08be0bf45ab651b00bf2601bf363244735c649ee5f80e67cf30d6edc42afc3dc
    definition: 741edf678cc6ba819eef3091bd7c7e4ec6815c7a09b224ccde22cf0b3e25b93f
    sections: adc360552e126084864fea653887b0b8f42b53cb4e63ad4465d63c238ceaeee2
  element:change-sync:
    identity: 3bebd566e05278671b5a98ceeab2a79d67df9c7ca26733b1cd944da644ddddd2
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    title: 600dae25da404c60378eeaddd68133c2c5d3fd4c4646801eb7a590e2a99f990a
    definition: a9da209851e76accaf0c28ee220b3ef0ff5a40fce66b33a379a75e6054aa7af5
    sections: ec86c8a957653fe14a266773f5b83f11f055b911db3dab058a3f83cf4a5254c7
  element:collaboration-structure:
    identity: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 8edab7f0c381469c842fc0b70332aeed7ec2a8a7f847c100779425e07899d585
    definition: b2999aed10afd5ef869d1fcca6de2b80b7630618a510eb4d37da8a79b2298b03
    sections: 84310bd749da337805b49f58e2f2b16b5c53a46bd603487850076cefe529d739
  element:command-reference-consistency:
    identity: d8dd3d75e92234d7803b636a53ddf5880a896e7822d7c358fc01167a56bfdfa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: a2f78953ecba4e27f68ad2628167007d998b59a0fb0404eaeeb3643e6e81637f
    definition: f2af96cc4c09567defdd7e379c3ea681a12e36f707647bdfb501e3da2078f4de
    sections: 6a69ed0ed599d66b015503732fc2f126f1090618d7ae4f9914fc4c7c145e9adb
  element:completion-command:
    identity: 0c8e46fbf8cee3e7aac234711e0fdcf6f9e1f579d65449bf45693842704124d5
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: b6dacdc32542e12ce4883400da1f37570fc297c71dddbfe1d11eb8745ecf4599
    definition: 32afde3ddbd0b08cae24a64ffb57c1d8b3b15da842190e6686c556a84c7ce5fb
    sections: b1d0f8034c20940b1c2e2eaf50bef76fd370a582624d2ecefbd1b1b8df1ad2af
  element:completion-introspect:
    identity: 1374009876bb4122a0b95d9e89b58a3c59462bb7a9c571e01c0121300b9ff78c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ec008c1a8836b31f9e5230de7cd7d87992e254be18aa2574dd3ca3058b9e3510
    definition: e486977c94c363b476b46091dcec6d326f4fac10eb58a15c21f9cdd1d592e0ee
    sections: 41f7d89bacb36e9fd35c83764aaffadb20d62066f728bb276879d412b8c57928
  element:config-command:
    identity: 581fd96082a01af79f6e20d1701b7d02d9770dd75d34d1e996aa9c3222c3e71b
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ca3e4fb40a9be0c7c26cae50599d5e17b828ed8120690082207a0826e769cdb0
    definition: ec9e87548d39a16ee01dead6b4fc2a5476610db5af313373236d310148efb8fc
    sections: 4cab0cade95ad9c4ba77a7288c9c21b58213c8b4cd660293f4c57c70fe5c5035
  element:confirmed-design-record:
    identity: 24fd0ff9358f15a185383104c480adc9c3ca5b790cd2d733939117b7fe0740cb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2aad0bb9aa1aad5e04172ff95636b7dc399c29d162513ded67e00f7141ef97b8
    title: 4d9dbbcddd08d7863a3bf70b71f41df9024fc80e15a21ffbbb990e9791428d8b
    definition: b9fa0d7532680fc42736e48180ad6b6cb33642000f438e32649453c41fffb742
    sections: 15bb99cb6c8956b59501f2b3f6e6cdab071abbcec650fabf6122d9a7fb22e88c
  element:delivery-validation:
    identity: 810d042b7634474e842a6b24234b315e3394f1ad73231faf156e182b8f2f51be
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 180cee4c08f03db82675dba097fe019df72fed505cf40b838169727830e46d70
    definition: f348fd21913e503737f0892ea7f6c5c862cd6d46dafcfb410dada2854cb5a801
    sections: ebfced494e72b80e225df892fd1a98f30e5bb800bd5f2ac3dd25d8b7b36b6ff4
  element:design-document:
    identity: ff658c58487a68899650e236782e78c1aacb3d0f70cd4982795353772f07cb8d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: aa307100543212222e9be913caedf04e019606bd82c5f0b6ca636ea9bb798989
    definition: 1d7c6d1261c6a543720b62fce22c9c32d76d3daed76deb2701b934d837001781
    sections: 4ef897eb08b46047e5afdbc8cee07fc07713c180d46205bca5a1813f4963a35e
  element:design-exploration:
    identity: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    title: 4ea5956a9f840a6cf74eb2cd8bfc483fdc479049a7d61fa321c92dab3dbb1cfe
    definition: 9201e595bef5e208a0d29e94350ead5959be90bc04507038b55104f8f7d082bb
    sections: b768b5794970b1bf8c6342cbf6987894071ee371f1895c67acb1f4786c83c888
  element:design-record:
    identity: 2aad0bb9aa1aad5e04172ff95636b7dc399c29d162513ded67e00f7141ef97b8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: ec9e9ed66443d057047bfaab5efb937784e3302231c2f4d796a54a38d90d88a5
    definition: dfd4cd1bb2cb2e907f435af9eee925f9f0370bd33a02ab1418bfdad1b3bc9640
    sections: 4559a0c070e991ab559dd4b2652f7cbcdbb1c236c92287ff8f97e7f45dc6f841
  element:design-record-operations:
    identity: cfa940c1dd5001488530b8f6327aa421e770558b61d9c072965312e8d2c754ab
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: c2a7de81db2aab654838f9d80b225fa4f992bfbff727971a1fb4e9fbc164c8be
    definition: 5a426fb6f504e81fa429455a1d92b8bfe702a430de42a0eae31564226a545569
    sections: cb85396f71cd24e52a73a6590b2a6674fd4f6fb3fbbc3935306a212d9b5ba9f9
  element:diff-overview-navigation:
    identity: 9556f905c0f16a20a1c5ae93c7f7a9607d5ad29c29b829e669f79264594e9a65
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    title: dd15b5ec3220d5a89618b7a74b99de62a5a87406a5b5edd393a3ecd7ba59e5ae
    definition: 531d04039b1b088849eb3291038c139f7d0ab40924c82ee0da3fcdc4875bcf69
    sections: 1aa45d19a55af2b195b03a53b350d73057dd9bc9693367c51d2073da92c68347
  element:element-contract:
    identity: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: 2023f07b148b9d0d3e896fca41c1a1780ac671efb8d89feeb11ae2031e72858c
    definition: 19489ee6f28f4ad60b9457477bb3f9b9fbf536a7b9489bbb0122088bd8c64545
    sections: 69ae1e94e497d3aa0b5a80d0961cced85adacfb2910f2054eccf291acd607d8a
  element:element-declaration:
    identity: a1ed483286f16a4d2e913037dcd3c42fe5f79724834d406049b65f4fc975a0e7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: a0eb3962fc2b614abc1695f3089cc5d7b82822fb54da3467bac23466208d9a62
    definition: 2079f85dd73fb01f757c616d75cdf2665bd84e9e7e7628c6e0c1e1a53081f701
    sections: 4893612eb64c241867d65d872c149d0956035ac972be4ee18f4ebb16a3da9116
  element:element-kind:
    identity: ccfe1666d514746a8627e3b53265dc51db112520f15c6bff5fa3611941cbe614
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: 9595fd9d7c53792d1d3f90e857dc170d2b9b5411576f89753fc38ffee7ae5a77
    definition: 83ce1e44ba625103cc5e0d743105a136735c6cb54991db8c1f273d4f4c5886ca
    sections: d6b3da9a943f25c6a2066bf203c7a1ed1c37c81445eb36ad3d94766034e9a0b7
  element:experimenter:
    identity: 3d2e597c3a9a9cf648fa7f1c77c6203f14fa60b2563fab5df8aad8f5705d5ff8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: d4f82eac168202819b862406f5aee199801adfb0206cdc41a2967f49ab3fe084
    definition: 4984cab25a51d8db3e7a306a01493df7deedc9de2cb96c98274e566737fcbf3d
    sections: e3684fa6adb889e5b99f8c0ac977e2ce828cae3c4a07356d5ec43c9fbca48007
  element:explore:
    identity: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: e3abd89f854ecdf2057ff5efc6248d1047d33d11db8b2ccbec8aedd1c2c45cdc
    definition: 90ee5778307664cc0c79b5450ea360bc4e8655acfc75fcfeab2ade413d557f28
    sections: b672c751fe57b6b671e3a4f4949147cd563c9f17819c9861246aa557fb612e45
  element:explore-brainstorming:
    identity: 183bd0d2382233e40d4b0b3a64f8d6e788329a9b110ad5f6749bbc0be4726186
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    title: bafab4d00dd045c46dc85530df2b92c7300b77e6d5cdb5318a303fcb68da0339
    definition: 2bf10072456405ab3af3b85551ef70063ee253f1ab8d4c0ed1d01eeff0919322
    sections: d642367229d520e3c269542304bb26af0c219a9d53973e9dd9c64eb62de16c66
  element:explore-role:
    identity: 48aca3b2253a00feb85af263f2afdc140498a18b2398162197a08a420b4a5a87
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 1a7fa1b41f8ac15976bfd880124312c8c2719c9b0cccbbd64daf1e7f3fab3af7
    definition: 1d5d4c202c7fd77dba6d192a8b1102a8ca80123e9871129558e7e6c0a76039ae
    sections: a37d1af15a549a13343ee1802623dd1d90cf26fc6168bbb08017437e6eb33b15
  element:extension-mechanism:
    identity: 3eb4f2bd108dd63bfc8d4c7c58c847e932ffe913e4f54583bb7b0aafeffee303
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 61a8af7c9ddfd63b5250d51ff28c7083f75d8a3720ccb94bebadcfbc5e666922
    definition: e92a3fa50178e91d89b3a2c3ff31dcb6d8001c6e8cfb8c77136e8532c5971668
    sections: 22f38095a80f5f080e8279289c008913a1b57adf6098d9e862d1b1d1ed48919b
  element:extensions:
    identity: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: e2053fc07ecfd03162a4a046094f3cd2afbaf2a4633ebfc828099f474e7dc856
    definition: caf06f262d950435a31527d2cc39ae3e2b7e763f82890ed5f18c040f20beac2f
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:framework-identity:
    identity: 38657ce1b18267c82f5024c491729a5857c4bb7f0df4c99ac0362bd7f9cd1327
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: 9beb0010a496ed24db7195fc9c50e0d36fff7e0d7096e8da2baf2652bf3f6422
    definition: 5c564235eb0d8086a50190e0eede647b7cfa386807b58b52acd1806bcc40c576
    sections: b9e59aac9a00113e055faad5bd03189c9eb1057e1c79db7a841817cb30722521
  element:full-model-layout-selection:
    identity: c64f96b7c81f79a242f36a607063e50cc14745658b20130d79edadf7aec23b91
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    title: 043298b29e8b40bcc5ad5f468e1cb71d5add4529e4be49299aebbbb57be98926
    definition: abbddec49127a4f382ee4cb0c9fe52d93c98c2578e81ae7ddb63949cdda0d319
    sections: 0f3e6e68b812f9703f3ebe3d3c8d280c218e52e713301ee7ec319bf917ca83cf
  element:full-model-view:
    identity: 115016dc780b32e32552a624b82dbde92736746e1cd7aba07a5e0ac05d88cf85
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f702f4cf234fec557e751397a92cfe850194212afbb449a03de2f4cb38bfd5ad
    title: 63894cd814e765b4c8ab56b896a090996eac7d3b9e13eb701962c8de0f5b34cd
    definition: cc7482de3663da19b857e16ccb2bd2054171112a42ed1cc6d09f24c852166063
    sections: 64ed928a6f71db1a378faa31907868f07dae1a8ad9491906fb25a40768d3132b
  element:git-adapter:
    identity: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 64c8299555d5cb7ab864e128386f50321e04b488a77a876164a06351fb306899
    definition: 928911b6a102d09f0948967bcf22f4d76000aae6c0e2936740e305dc8d7c2336
    sections: 32b8a6ff4dfa597f7fe1ac90bf1f15172cd08c772f601c41df99e268e85118a8
  element:global-config:
    identity: e8a6a84d9db52d9aaef168c824ebe50ff87ff16d7e83af4ceec5cbf158cf5964
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: f30ec7d794f9f3c47465eea300066bbf525f422e02020bc036644d1e93fc5e68
    definition: e54f1a64ecc69dc7c1f4d8489244e836108f5445cc710490e85d16118fed6239
    sections: fe9c9f2cee8b5ce6e1796c34afb9a4609cd284d19787c01adda7e219541ae9cc
  element:hierarchical-elements:
    identity: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: e5db0a0edb17504e5d7672d4ee11d8c92121002eff63560bc2f5c139188be413
    definition: 3ddfcb7b91ec270a3d8751d793f8cee9f8a451606ef3aaa4940733720201ae48
    sections: a1ecbbf4e88fac54f6b45a34d96289d49587e328c18820eb0c264f7b572f766d
  element:implementation-first-path:
    identity: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 5b5fee6214f25bdc6919dab48ff3bb2edf0eecf2c7c45256d72980770d68eb75
    definition: de177f70080b652ef13bf4d792ab80214b7a3e8e1ddf56fbcaf38e925f1975f3
    sections: 6ec1110b107b928c80eec68ffdd1e614669087039b35d2e83a0d4eaf75fa90d5
  element:instruction-loader:
    identity: e8ef7763659d2ad1103f8f13214a3827382deda7c42b2e32c067f3f3af3f581f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: bef08875f2d5b572b5b77908d63b0e0b63fcb08e3da33f88fd474c88221dc32e
    definition: 54ec37569eccbf38e3959cd00e3080618f98bc4a4f61cd50613f9c9286966af9
    sections: f9a9e7e356d10c2aa6cafc6cf9df2ae4255cbb90771f8674c39606714aeedd41
  element:intent-first-path:
    identity: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 180571d4cd1a627485655c856bb3725628e0d15ef5bb3cc4c87a2af5280ddf6a
    definition: 0b0225f983bdcbf517cad1255695dbdfaafb1796a7b2c09d999affecda1d4167
    sections: 6c0480424bc791e527cc4d2215b143c76ee0db043c7b95b20c1a97c66d5f3da4
  element:interaction-surfaces:
    identity: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 4c1dce8c4bdc98e513ae54c5abf04de1a310b195db1c5fb80b04f178cd201d95
    definition: 1c03f86b9eca417f47702256be1b500a32813981e8c2418f31e1254dc9eea0f6
    sections: c88002ced29a1fd27e210d02fb96cdb80aa63dfdd703211038207c278ebf4326
  element:internal-agents:
    identity: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: a10561b19237b58efd1f04d0349d44311df43b6e4852799120aeb31ce83d8b61
    definition: 9a50da6920144f42d0e505d0a6bfed0298266e5740943fd3e3b5caf45e9cfe08
    sections: b913d6dec6442592d4a53255854e87f23edc5d901d3b6b64d61e33371fb7d4fa
  element:internal-subagent-generation:
    identity: a978330f85400344ff868c6762ea8ee789cd83ec750297620c4fd5e2f9e2a530
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 46a5dbed75c6c78e6fb2028adc3cc2a13439759f539f691d40a2ca79dfad9795
    definition: e5e2e9bde242879da995e41927d411c749ba340058fb9d51b1b0b25eaf8f282f
    sections: 6814652ee802cd7c1e300f1c2e1029ddb6ce5df3396b7374a9d6e2036fb8db09
  element:mechanism-expression-authoring:
    identity: b93127e33add47fc0994f0bc428b8ba90b70347bc192054838a815343ff1f035
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: 81842e479140a9ec42c99f6e6b953da2b0bf0bf41eef31597506009511f30f29
    definition: f32942624448484f6e0171d869d7c19977a687592e70bd02345ca91bfdc293f9
    sections: dd37c499344cd75a42df0d8ccb968ff7f6da5e40e9851c2bcc70b6a523a4bf97
  element:metamodel:
    identity: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 1e7f0570a1c76d18977e022d8ff4d689eb27c9974ac9d270d039c689abce150b
    definition: 6cbea66c4488bf956bbe55cd7773b1ae30dee2b5988d068da463d7b49e708d16
    sections: 388c258beb7e6ec73e7a49c83c49693df5a4734be667e5b81b225f1256411edd
  element:neovim:
    identity: 10ed681bd09542730d9acfe62a1a4e440228273d64bfec911d1227078f60d925
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 3f143896d4a685691679b936d622d0a8473ba7c75e176dd02272830f862c1235
    definition: b4a473fd89ec9d478a1ce192d0e6119df9037aa9ed9f3aef669a9e4fe44bd06c
    sections: b51f26e1f2644ce9ad4dd10ee290b743996c77cd91abf5df463ab03cba60a317
  element:nested-container-presentation:
    identity: 8898fae9be837cdafdb97c508da2b5eff7507716012bb2785ef1a8f89832ff56
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    title: c7e1de8d3ae1233731b2f4c09f94edf4c77bc70a6a4083278e7281c2ccbb4a3f
    definition: 64e2006ff8495dff2e627b72bb610189dcd76cfdaa854eb1cdd7259fd81f534e
    sections: 0f36633c461e5b6f7462efa41ea844b2b6de63ea1b3253edbf99ce6c402023cc
  element:optimization:
    identity: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 7822a13c86af94a328998e5d55ea508af0d6f87e7c337d8ebbac02fa9d952f9e
    definition: c8b96999a30f9b097a132c169abaabab837f88310216e2405e9389ed8b9350fc
    sections: 331b1741918b715df8e7378f90d88cf7c59db79f660d94ebae7077f11ae206f7
  element:optimization-execution:
    identity: b61746a667cd2a7d2e6876da6e7cde79f6ba6a78873e4774a33c833b0d1c1a20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: c630d9512aaa63817bb8c75191c8a06c9873cc897166836c52a8143b3d8c60c1
    definition: a42ecec73295d1579501f6d33a44f80150c70e794da409c61ecbb35728c03ea8
    sections: 7eec0fa0165d6c5613a4c06b7f747cf2945300407f5a9e9ebf54a7ca799acca2
  element:optimizer:
    identity: ec3070a22a384ffbf681f211b09160ce00d6ea014adeb6621565a8b9b392eaa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: 0cf7e95b1dd25eda5eabdb6d4b8298070df4245e506c4d490bbffb4476318524
    definition: 442bf734fc6e0b14f61d41d7c11c383688c4e1b4ceeb5f71a1cc585a05b18ed2
    sections: c5ad5b425f29d5c37feb8ac1693b8d4c129e89532aab52b41ef154edd0d312b2
  element:optimizer-findings:
    identity: 7f4c82aa510eba4735afc393ee7efead54a4788349d323f3921d5e6cc00bbdc7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 359ef1e5427700070bedcc2588cded3f517f968fa0f0d5cb1584b33df4873f2b
    definition: 2a5b39129428499b926ffca2c300bf8c4c161a604c3ec808a139dc26d81176f3
    sections: 8d11b05a767dd991fe49c3e9df50fd750ee2010c50eb5982a0b74d4c3a2e33be
  element:optimizer-protocol:
    identity: 80b7f64bd3a88746456715ae8fafd8c570e72564d196e9feaa0b11027748cd9a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 85e3e20442ca2f809f9f0ffa1b9775470cac2f563afa0b833dbbd58fc14c7147
    definition: fa2f8eb49a4c2087942d53f1a3e167ba97d40eb5cd06cd2a6f803ff2bb2fdb7f
    sections: 45c3b6d161ed6b6e19f6df78c505938453eede33f34ab310d21c64b13a2a7299
  element:optimizer-smells:
    identity: e16250db14760d53dba894fa70e9624dfbb833a66a57c9b6cc5763e765199b7a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 9a448a779d102293f3c36ac659fa999c8fc05ece5aee288cb5a20a93a0fa5172
    definition: 1bce3b1da560f368d6404334310248c89e64a4c43b74cef9a5f311a3b3d124a4
    sections: 73f5aa8d2eecd0e64d70dd9ce251aa450ffc70e31c1be0c5b170811a4b169b19
  element:participants:
    identity: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: df7357f6075de61f97ca0bf7d0b33f59eee1e431c85e2a02da41aa1a9dfa57dd
    definition: 32c3a2b5d51ac9204165969f3a8ee0237196d855e2d3499e0186431b865e3016
    sections: 6f990cb6e54e9de308232f3dd5d8b2740f9500542fdfee5d97365b68766a4aad
  element:post-propose-validation:
    identity: bc06a1d2bb8565fd989e0e7dd6bf2e82812d50264ead707f276c89143a71153c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 1ca6e5ddb6399cf45a39f4342b775c425bc1aed115a02491469dad8a735500ad
    definition: 956b7b264e099542595e8a9ecada351a1a19b7a4510c4da5ef2cc9d6c9c8d18d
    sections: c66736fb17823c92e4ad4ac4365df4dafcf474bc408b53b8b27520348eb38b12
  element:project-build-role:
    identity: a83cf71f743b26e362a1750f00d5e09a6d395070f34b9700dc0e3eecfa4cb423
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 210a9ee9fd800181be408285acbed8791006e5edc9139b2b4443b7a06473e997
    definition: a69f1f7fa8a863922ae87352c2d2135e3acff4c7c41dd352979fef8f2e94e82a
    sections: b4575c199ba7bc11083333836685b4778857b2f60817fcc3661de53e6607bdca
  element:project-config-loading:
    identity: 12a918bd793ae4076a2bf33387ec81b04ff67c7c37d5db77f0f8d282d98c0e8d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: 21f4ff0974fb77299d7675de0e7f2e5221205a7bcfe1ff136d9c0e61f6ce87d3
    definition: 98936f0c592a7d6c202450f02a4975fe2c2260141ae7d908e968a2d17119e6dd
    sections: 7d3ccf4f4de8a9570008a680c8b8c84b2f1f858af7e4e3ee7aa51120a7f16bec
  element:project-config-management:
    identity: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 747b4a31bd3c8089ac987f65138b02462469da474d517e0866e6ae05356c3dee
    definition: 415dd80417b50536d7beb29af3b16282388d06658e30a34d20f66732bfe4bb68
    sections: 17a587fd5bd1dae8dcaecab931084fa9285ac2cac8d470d2d65724e12559f857
  element:project-tooling-configuration:
    identity: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: 7bcd0ffbe5077b3e545ff81124a3ed1992eda09d18a11ac7c55d92a797bdff40
    definition: c117207e16e4c8cbb80e946f647245f9dc6e0e3f9ffe81bf6051004e5889c727
    sections: d489ca640c80a7f7544fb8f852ca087b64b78993e61713794fa15eaf229ee5e1
  element:project.root:
    identity: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    kind: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    parent: 74234e98afe7498fb5daf1f36ac2d78acc339464f950703b8c019892f982b90b
    title: 3d275a760b7854fcfa8506d12261693b8490cec12e3e38d155781db83888e7de
    definition: 0cf6ee9e76a10df62518af09db9330ca6c839c15b31b076683851940773aea3f
    sections: f0e7fcb3b5aa35e5972a43a5536bf5d2ea334a37b4ceba96e17b77834f39e938
  element:proposal-document:
    identity: eee93097cb25d87c8f39236f2e439064a1b0cbaa3223b40e1b6bf0e7476a50f3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 00c063f76f0bddf495f4301c3bf53e9825ce8a6378b7ca65f34ade1ecb3da71d
    definition: 54c3ec5c9c3722cbe9dfad983d6a7afe5d767d6aae0a8bbbe83f97a2cb14d195
    sections: b7af6dea9b355ba91f95d809579aff2cc28d480273a67924568566b8d0b22367
  element:propose:
    identity: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: b52be7b2543459b0b82084b6b7b9c91e0e77bab1af9fb64ec1e5a67ae30ca46f
    definition: c088252221e5ae993e6a698a0cc9c209de5b678f03e802c55a41fc05f845c92b
    sections: c8c700c470bfe67704a2f3034a79d10e89842f5c58ea1b03548f661e5ca69a65
  element:propose-role:
    identity: bdfb15a27b19f22203d2a994e42dc552c0b96a5a12092bcc7fa7f29f9569b285
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 370d07974fbc0308f49734f29e2754c8baea9e3fab81cc4caf4c4d5009d41371
    definition: 1e2984df3fff1a421d6ff33ec071991d72a25198b895d21a46d68ea2f99c325c
    sections: 338ea0e388380e2058996676becf4dece2307c162d2f390a78791b84bc34dc95
  element:propose-workflow:
    identity: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    title: e88408199703a497abfd691c279a7338245375440a416880ab31838d322f4c5b
    definition: 8df984a790565e8f6dc98987c077a0ec639f8f5e38930cc0bc9ca7401ad27dee
    sections: c8c399c36a74dc278f1dc7a9a9530f55f54c0dddee8b18ff9c51202c99f5194a
  element:quality:
    identity: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: bfeb28708d3d10ce90b88d45a0793885f315c9cb1e4cfb2b6fe3b0a870aecb96
    definition: 19b7b1d6cf873aecfefba10bef3af5ff4070d84b51d955856ad1cb2f5e548608
    sections: 45c72f38a93b79acefc0b58415fdc77798f63478a2ca835cae79296536504aa3
  element:quality-aware-instructions:
    identity: 27d7950bff7f15288825d8208119746baef0336ff1e86a5010451ef0c7eb034d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e64914166be4581f8247b3065a5d0f68023ad8cb877fa1b417d13cce272fb53f
    definition: 830c7f1c911b0f1c7e15dfd256995f875ced65e3d773a4a2bc09945ef60db737
    sections: da3ba54c2cbfcb430d0d4aaaf6afa0635e4faa73e5ee96152d8cbae3ee08fcce
  element:quality-cli-gate:
    identity: 04b097505cda97bb6aa3ff2b36e83faaa1ea2d33408d6be5e11c27575026ee0d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 28812498c8cf3c2d6e33a67b36b735e49dc45dafc50468d85c3412fc45141a11
    definition: 43dfc5710ec9ab24b198213fa4475fb677431e1be84848d4ac3cf66e52b7c393
    sections: 5178eee30078c365440f5de2b03197a6d841d4adc4da02c1629c4b62518f3d33
  element:quality-execution-model:
    identity: 337ad23304834e246da6a6a82b51a160fd43918b8007df69a26a181df27180f0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: e12cdabd86213052a488f125050ecbc8fb8bd600ddc4066b333a8e06428e9fa1
    definition: 0852278dbab175459d854653650c4d19d51176fa5d9ac17a7f92e83745e68b3f
    sections: 0849241f6b6bf8095b6548d0d1b8a2beb019b5e50c8965aeaad319f9633511b8
  element:quality-orchestration:
    identity: 5189a47ae101effef39301bc8f25880c726b7cd0f9771d3af27bf77101590d51
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: eba95ec2f43d9e0374ff0c7f358a2dbef653835567b3f162ec388df4701139cd
    definition: 1453e5aca49b1db0fbd0dbcb7e53c027297bb792b29e61bac85c7123856fc7e3
    sections: de50d2bbbab32197814f10b50320afcc3a2b4120bee900ed1ec174350932f8b4
  element:quality-writeback:
    identity: a818b47858a6ef29f08a6750fa8576b836fa26f70e2556153cc163ac97a93284
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: a4462a8712669318b61f0b3580dd6ac7633d4d3fb1278aa5c6280e9ab2310b30
    definition: 9f15a22dd88e65868c9e3beb22dbaf3487d6d61fcdfd24dddaa87d3e49504073
    sections: 4b721461f0bf32d5bd9a8ada1639dc15c9c4ee2e10cf8c6ef0f291af1df5a610
  element:realization:
    identity: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: e5ec28c57ff60eae560321c3fabf785de38dc252908cc1a067721ca51fd1e966
    definition: 59f3851bf2a4ebe6c3368fc3ed29b087eb699c15dce6bfb3d7cd223ad348ab0c
    sections: 75b6fde8b87f1e3fd898f405d72cba6b3e7a48567ddb82ef2016bd8ec02d191c
  element:realization-process:
    identity: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 3df6ae8d312b66369e8fc0ff1b46bdc39252d389d0bc158406b28fe0e252c628
    definition: 4f5dffce9c76910f18e92bbd836656f71f7cf04083355c1f98b3c151b8a7dfe6
    sections: 42f8468cedf1217d35da9c03208681091f06782dd898a3672977ea2aad21864b
  element:recovery-protocol:
    identity: 314d6a2218afe0bae40aa0de7e1500c09b7b62cbdbd794502ba8c0a7b75906a9
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 5cf0717ee17672fff4ca81bc8f62f767b6f93e9e860b2bcb022a6ec2aece93c1
    definition: 38679204d4b2e5e7142705d5468c20e6e9952b6f12dca08b61d8c93e840ff7e1
    sections: c7e64ff9336fc91b52b768d3db04196f1e41129b55f7f1627cb257b1d4be2631
  element:references-home:
    identity: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: d0fa4578bfa36d254f0af7a10dab55622afd341368f3e30d60fc60d18f8706b6
    definition: af948ddaaaf30ae85f1944f1508d8d0baad856ed6b631f2c8f3fce645e9b2eb3
    sections: 12692e742c8f2f0928db6b62831c65889720b04e59d4b2c513247509bf31f680
  element:relationship-kind:
    identity: 89ebae5e1dc8a3c5d3d818b674a9518913e45c7122ccad7262b399fb3d45d90f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: bf3643edc17cf5a6afe238606f0799781252f4cb8cdd0450ba34ed73201740bd
    definition: 3b1c32c5c7e68e938e6b29986067a2616c3b428c6cfcb7654a1c338ffe97024b
    sections: 3e12371449ba8e20af43e8eaa9e17b7b8c3558a92cbe14b74412d61de847d824
  element:relationship-semantics:
    identity: d773987b10841f16c711473887117717bd4ea0b3704264488558fd0537801412
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    title: 62d38c742f1bf689fad449d8813600ab37c2a8a4b933f00eadb356a29c5da10a
    definition: f1cb30a5b8eb22841a3eb9e914f010600b17f47f899b8ae9766dba75ae161cc8
    sections: 232d98c4a6cf3a29a7477b41f75c3a191974ff8447af436cc96267d01ca4814f
  element:relationships:
    identity: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: eea2e4c7bedec689e7b9d2769837cb769252ba373f33b4bb55dbf045542bbd84
    definition: b83aba49568c0ac6d01de59d7bfcb72814ff3d403caecbce046b4c64d663e559
    sections: 80111ddf24dc1f3fce1db9b74324d25946d0a731e7d6e4f6d6b88810263764c5
  element:review:
    identity: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 552e425de43e12fc97c2b0ca14848411831b4f0018b5f3b3437403c4e4172ef2
    definition: c1a12a6a93cc6bee6620e70353b1f1853e7eadf709b22c012bb92db9a4aa08e9
    sections: 67870a3ae7fa3cae15657e4c759b329ad8ac375ecae714263494f80f6c8a6647
  element:reviewer:
    identity: 02b93b284a355f07b100886c95994a31e0fe6600d5efcc80d96d4e74ffdba0a5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: 290ed313c738b007c0a615cd7e8c109dafb5a24a2a4da15eaf39ea8d2c2e761c
    definition: c6dbbff6cf354ca032a595e128c618bf56994da8318e3a11eee3f988377219f7
    sections: cf0c9d42c43df724812bdde3ceffbe8e096f0297c1e3490a3760881ff30a7d3e
  element:reviewer-protocol:
    identity: 11d94b3f45bddd6c8edb39971e51c4d7e9aa2ee5f512816d1f30b60cdb32544e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    title: 2ba1190a120287733ff42ecc9dc5b276eec0f559394c08c4a8d15a00225a420d
    definition: db89ed667c87bfce50f1ddc1b7a260e233e569d05ec0c6f4e843a3aa5cb5301b
    sections: a75b8a74d37fc4f81302908750fe241fe32ba8be143ae6cd9ea73704827550e0
  element:section:
    identity: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    title: dba6a7b56cf7083fa449cf5ebf367dc47556f7fc8e450685383e031fe19c3c26
    definition: 436f73b5ef83035469d0ce29b8a2b484733ef93322112c8c691dc1e7df17d502
    sections: 8b641dc8df39b16dc1ab198a318ca8cc15a023ff4ce222f76b1cda434627ecae
  element:semantic-browser:
    identity: 354d37cb472c47293f87dba3572e44c9142c31809514bd5cc1cf368014243cb3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: ac94f092a2db89f4e34000de046f5f10f454b7a2b323b6851c24c439ec826a92
    definition: 09fd07460768b1a3270fdb11eb767aa8742c5c0d82722a1693fa85bb34bb8f02
    sections: 67e0dbba1ef77737724829f8ca9bd62ec881b67f3536180df0fe662eb65a5747
  element:semantic-delta:
    identity: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 99e73477a0f8549856185d6c9cdfe31c82c15c331eb424e289dd655dd04382f8
    definition: 27c180fcd3d99796f254c7eaf47288aa5e43ec5067f117ff906f89f0e06e6ba6
    sections: 9313c84c23359dcd7f4bba5b911c8e51e9546095e1238d01f2d9d79be90ff627
  element:semantic-delta-entry:
    identity: 9f4aba02561b618b97c3ebe9026736a1e8f022e04a9a728a5d0fbf6cb486c840
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    title: d88ab7e14968b638a122375f37457616dc061e762c920b40454315236ca2466a
    definition: 7dab2785bc8d06912a5be44de233832f570ccefd0df880b57cd7fed3727c9cf4
    sections: 91debfff188c15f6f8f20eacafc256d83c0fd45573aeefb3b7af1fb18faf9c70
  element:semantic-model:
    identity: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: 96062cf864f95fc786b1ebf3df4c1aff15d1fae59e46225b76299295303fe17b
    definition: 920d88283203a967a7e6eb1f5c74ad655244da4e6ff1732e36cd9a48c3f0a706
    sections: c4e7195bf49f25b103ba92b190552d917ed19161cec0970b411c519c205e3f1d
  element:semantic-model-build:
    identity: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 4121ad1be5994d0d71d9225be0da6612115a05150e1bd8e263b30395ed147439
    definition: 1fe4fb4a596314e90579f5a0010251125691116b6cc27c92ef51cb797e23ecb4
    sections: 5facc1e89a011c674ac31259159656e8a8b3f2f42383ca30d81637e91d97b6d8
  element:semantic-objects:
    identity: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: fe96cbb3d4460d2f411b1c182b44bde3a890f3e77aca5ecf2981fb0a8ec464e0
    definition: 711945614491d5666d8887f20263303cf09ef1008642e7a9bd44822aa368c39d
    sections: 29a458d5c0f8c3f10ca169f796b81e7ac0881f8c47ba6154d3e70bf81efe619d
  element:semantic-validation:
    identity: 0f92578bf8c1a00a99b9e39d2418831cb7faf3cb2c2a0c95cd5a555e8965289f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 0abdf819752fc80d8ad8fbdc0ecbf19d4a5430c8add6ddffd6d7ae5ee7ca6529
    definition: 1464022db75f077649d8ba18267bc17089792c741673dfc154836a31ec5ad368
    sections: 05fdcd697ddfc94440c909c2c99d6a3e38465ecc71117a9f1b94795d62e06c23
  element:skill-generation:
    identity: 11fed5e462d14e623b46679a4bb84eac5851be35352138a58a60c48ad636a2d8
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 658d49995ff7e0e11a29cd309ee07ee9fe9d1786ba98d8aedb6ff0dc7d96c923
    definition: a85c8bbbad2f4f13c3700b9d344a8d5c9cb1a349eba3bfd340c41a145ef02f7f
    sections: 787952942ca7895125899dbf0937271766ffd28c7e8dacd14abe5a8b2b82bc4b
  element:snack:
    identity: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    title: 89bdc73ad29e6901b6576207b8831bc6f9ca9fcbb318de62fae7054625fed79e
    definition: 250e962bfd3406b94d530524a79d3831f2a5da2c9488ef1e5bfb5b6484e9136c
    sections: c6cb513644a74156bb9291cb8791f9b9466eff7c8d0bc4bbd5269f4c03ae6951
  element:snack-role:
    identity: 02a3f94a6bac58e2d2e436165b903792f53d1dc71217084be8350fe538ee31f1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: b04071cbe1c1b533e80347c25012742aced6a7f282d42b847d1ee9e37d10affc
    definition: 640b93048591ac345e043e2fad252fcef7cc6915c67c9b503e793b224fd0d66e
    sections: a3cfc44366296a3767d596e40fdfc1f850358327a22c0b7f129cbc0f81c2ffb2
  element:snack-workflow:
    identity: 301e19f2187381838253cefad8dd02ca81fa0f8e1ffcdc215c6e8fcb3314bd1f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    title: f777e78628762f79b25cacf21e612731a495f965d0dee14c44e9f4fc1b71ac2a
    definition: 89f6beee31a7a91a32e562ac118f2d0793d42f462e164476f958e73b55669778
    sections: aa292fb1dba16d959ff38b04ef681853d14e60060e2477d37846bf8aaf176291
  element:subagent-self-read:
    identity: 90a3be9d76b1362ef33dad0ef6afaeb2252f84657778d421f42dd6c74539753b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: f48f6a15fb824c79821ec79213d31d2269e84e641acb20145766d2cb97a5c5ab
    definition: 076ca92330bb9a39f101fcdeacd311c41f96a835e9031e9507536db67bc53c61
    sections: 3b316d3d209cbf89145036505375a9c837752eb056e8c7b9515504a2acbe0787
  element:task-decomposition:
    identity: af4c7845e2e0d4c272b6e05635b813b3684cc24103fd58d5377edb88126b9c3a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 61014f38edb0fb219c2901ef3c87b296c17d760fdf4b94c182d14294f2bd1815
    definition: 365d817c942e6b857b062a73a91828ca2c349f45ff9ff914a0798091e66c1f3e
    sections: 071d4adc17889ecee23f4f651db22826065a13c7319fa47fa7ef4df50fc62fb6
  element:tasks-document:
    identity: 9a2bd4973f992690db946a2667ab6fd548b8fe710170f4e071461cfe61eb52ec
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 624b598f19ddf234489891174b73af316b76e198ed8b9ef9fc3d25881ec85cd1
    definition: ec442466ab57d573fcd70a8761348fad24a6bcfdf39a24783fd9576ecbcf9a83
    sections: add1603fba4b0f19d6eea6dc557c8374d962e3fb04dc17b09666522c9a0efc19
  element:tdd-checkpoints:
    identity: 9ea8d5390e86cd053ac253310181203ea084d8cb8b06a18f38a0685fceb38a87
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 6c238db7f345d338de7607681417e064cd7c0d0b25111c2bf35b57ae0a2b7cb1
    definition: 976f33cccfffab5cb41140a6bd419f2944cf86984d53f6e409df1e145225570a
    sections: ede1631f3a2e3141e1f8a1ed94a6784d1425568dafdd478c6f234fa1f4d03b7e
  element:text-diff-presentation:
    identity: 0e2fa4d72c9e51994b56b221b9ba8e2ce4b8f8830dbef9f8b4b8abf0edadc029
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    title: f65b50434dba8c89711336e3e8cebb706344b1542ae9c9d66bb5cc348a3f0eb2
    definition: 90660fd8ccd2a8f21684e0a285fc7984274a2f55aa2ae08471da57be8b7a0e39
    sections: c042deea9e097403ebdbbe72490191817a0a02c7cda1f92c40ea7dce84ddf00f
  element:text-presentation:
    identity: db645a3226b0a6530898f0b7f7675d08cfd4a50e69c8fb0cd0d5fc0ad3586f55
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 34d229ce38e1dd2f62ca8ea86e241fac9a46543e8015cf9e248140374cca5d3f
    title: 5d3e50cdda61fd7c785928fa0a091811e0c5b077aaef9e5118fe42afdc4b4923
    definition: 18ebf19c9b7040d68d7befc8376d282cb3921d39f9ea1ed0a6476ddfc9b89d7b
    sections: d91d823c594e723a42dc569c7447f1008a27c4dc8ff8b572ff459fae8760cae7
  element:tool-invocation-references:
    identity: 1f4db3f1da4f92b4539d190dcfb5d85ca955edddb88946f90a2ba6f0c6129745
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 7f00aa69d6aba75bf0b4833bbd9d2630f3d801c9ae0bb79d67a3730bc052cded
    definition: f49210256cf4b9849eb19390b03afb9b59312bcb13012ee5d71c09d397e27aeb
    sections: 0bab5efb63e81905348d3fd632f38cd80b77a706bbf61e8cd93068122ce0ce53
  element:tool-paths:
    identity: dd81b99e2b85f789ad68f6e07ac514c19a050a01c239d9657c00040f7ff97ce8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 3472c2450b6f7b0240eba0573e473f13f8970dd20a68ad1857dad069502f0600
    definition: cdc409faf9f6ae74d07a1f543a15ff4f6638c21502ad74672c7e0695477fe4c6
    sections: fce0bee92901185df89a29264131d532ba5ccd3c1580c0c0f9cf8cb8f71d4854
  element:user:
    identity: 3190d261d186aeead3a8deec202737c7775af5c8d455a9e5ba958c48b5fd3f59
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 3ff564cde918a018d17ffe15357b04fcfd8ae7d238e011ea841b43535546a20f
    definition: ede867d61480df716a2ce23b1ad8042dc9d44c7092d726bce628f49840872c13
    sections: f4de73285978f39e9453f04223e22d8a8c0433589e1e7672021fa006dff0a193
  element:validation-commands:
    identity: da5309333ed02fdba9c20c7f4f9f7fcfac87878c5299adfa155e9c896427ce52
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: b6c266919db1ae4e1658c8f1388caeb500c03744d2daa0bf03d3819012689135
    definition: 80901f39869dece2b557cfe6b83e9bf20b561aad917e644c66ab862c443e8cbc
    sections: 043effdd97f2aa4a7ae137a15e0a6fb929f81cbb3b306f7cd98c65f96fa5ec5c
  element:view-composition:
    identity: f702f4cf234fec557e751397a92cfe850194212afbb449a03de2f4cb38bfd5ad
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: f51ad48275128167febf6df5118a91cb43b2080462177f4cf12c4c8232092dba
    title: 3f99d570aa8051134e7e0b5dd9f97e7cd13f3109fcfa0912abe313c6b4041ed8
    definition: e4986d0224f4ede8c369323207e9af7577106426e0f0a168b9e2606dc7126741
    sections: 177a6372c7206d26854c31d09ac49aa8b5c057832a28384a3b0069b74be14134
  element:view-presentation:
    identity: 34d229ce38e1dd2f62ca8ea86e241fac9a46543e8015cf9e248140374cca5d3f
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: f51ad48275128167febf6df5118a91cb43b2080462177f4cf12c4c8232092dba
    title: ee51fac6846dd48170abcf49c118db1ba8911dc844270d70f96cbbb18507b761
    definition: bb4dd49022810150c6381f489193cd6e812eff83bad5aa97712d69f0ecb526e0
    sections: 94079dcc6a78d3769501a71620c705d9e58c985f0b3ef3f7bc5de7661e0ba6df
  element:views:
    identity: f51ad48275128167febf6df5118a91cb43b2080462177f4cf12c4c8232092dba
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: fb82f09f8ed3059e3b6ae88f711059d5027708fc741b62a73d9a74fa3c8ffaab
    definition: fefe8d75445ef22b17c9155b1dbdd1a9e478fa473ca9b15745aab2e71b14821f
    sections: 2bfb7d2af770e3f10bf23fbb2d1815ac897b817a416b0db20b8b31bda2c96d7a
  element:visual-presentation:
    identity: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: 34d229ce38e1dd2f62ca8ea86e241fac9a46543e8015cf9e248140374cca5d3f
    title: 3b6219f8633dcb41756f367890c941d6cbb94a76eaf76edf47ba3f7f43df69aa
    definition: 8e13507208dc12b5c3fbbcc68e785003db1f0dcae3e3e05a619bdc088c4aee40
    sections: 59e704347874d068860db7532f06ffa5250d090646a28f2397e17e745e776f60
  element:web:
    identity: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 6350f0c2ac05de0bb56b9e8a30a05a84d22ac153482c57b3ff129dbcfe8b2553
    definition: 61c21ebffb7ff23c7b13e7a400ea66f5a7d52ede4917d1fd58a7980d32b5ada1
    sections: 4f34143f019e0f24c762cb92eba998b991042085e98fe481375adc49da44061a
  element:workspace-commands:
    identity: f56f0926544d505a0c25c6ee3543b2cfd7c846be1eab05328491ca6ca9e370c9
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 696f3bea8a13586339060f3825905ff046a42f060100f9ddb3ff47259e3510e3
    definition: 274a3148fd131776636327cf624b32bb8d0ddecef5548216c513a8865acd629c
    sections: eb97ec05e519f9391898768370d9ee40440dc9e070011c9eba9cf63fe767a29b
  element:workspace-init:
    identity: 58480888b99ca6de2cf3d3811a9357e6af5338483b33188f9ae6da369b23d1c1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 1c83025d79cf22e8a80f36fe90e5a8413b125667dd2ba4941936b40b3f1a8bff
    definition: ad750849eaaff9d168b7b0e9892450cbf76197367974b14dd420f3a410563ad6
    sections: c3e41d433f99955de6c30a31225a8c96ac83f93964d87e232a696aa90346ec05
  element:workspace-init-update:
    identity: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: deeec319f70e9ad11895722fd6f78db49c3474feff408456d506982cee8db616
    definition: 25bac195e922489b596e21804dd4ceaf95c6639e3e4be5e9bf33c8e6c219a9df
    sections: 2e3b34d7a7044398c81cf06e4ef4ce383cc12e492c9a1839d782317ea51c5fc2
  element:workspace-update:
    identity: 567a407f54293dfe6e9a1d71ae85e574b3f25de5142433c540a8a4ddfbbdf350
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 2c1dd85420d4e9602fd305721eda76cfe48ae82b5b1b30384d60e46d83b27133
    definition: a2c8364c7e562eb555da6131d747d5cdfbd46d95b57d67dc135e2f6f94d12b97
    sections: 7974b5ceaa340d60027bb44727846463bfbde7d2b02e7ed4420982cefb6f6616
  element:xirang-contract-delivery:
    identity: 7ef6ddbeb334736272072f175d6f6fd7a777bdfee0bf7e61f1f70dc3a307de8e
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: 8b41fa568636d6349a1362a232a42d93513e3a14140196b04aa8bf74ca81f6d0
    definition: 5513844357ba303de43b95d37c08b7c958ed1a41ad786ccb60f293b272b260a0
    sections: a0a9f6770d036cc632a7706cb38d5c4771c0dfb4004814ba41c625129d3370ed
  element:xirang-diff-overlay:
    identity: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: fb47056045a8a5e44438348aacd4af7fd1073a5028f8b0f1139be691cd2496ab
    definition: f232cb61889b4a43990ec13d9f637dba014dbbf67ee52745e79a902f47523cf1
    sections: 2cdcee9121e8e76a952671e320e08a7032c217b0c0d93af781e5cd2025cdc8b2
  element:xirang-projection-service:
    identity: e0515796e4d39daee058f92491f6618827a3a3da7a77fbff6472820cad02d0e2
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: 0b53a3dc2135f1e68dc2eba007b156c3423a2576b71c0b9b9d6445f78e4f038b
    definition: 4902feb1a91c6a7269695c2cf1dfd4e52858eab41bea050ddd25f2cb55e7fd5c
    sections: 6f024edd4e2b3f540c0432c82746451fa26a5cd8bf6f92738baf2db9c023482e
  element:zoom-level-presentation:
    identity: cb8b7a901f126d1d62af1681181979e0d60d09c165cab290874a5d6dc7b33107
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    title: 0131cf4ef6c1c8b45b77439a6ae676d84e1185be68333f9ebfbe138551f9bf5d
    definition: f61f25cb44c73e9a84114c51ff36820557e3dc02de1572be3b93b3235c88b2d9
    sections: f00fd7511b91327b87ede72036ac0f0020047178937ea5b4f9e4559baa09a626
  relationship-kind:constrains:
    identity: 8d9b7f801636fda4cba967b73b900e0c927c2a1ad0f0f847cb7dd1b5e2f909eb
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:extends:
    identity: aadc5e04ec0e928d8a48193536aa1f90fd8502d49ffed06eac2f13f8e013a510
    body: df61beecbf6198400469022404d1b509c9431e0f8e5b08bebdf75d7573e62ed7
  relationship-kind:precedes:
    identity: c86196a0d5ffa587fa181c82838d980e9096d8411006e2edc196d2f29b49a951
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:responsible-for:
    identity: 780fce9f3468a6690b24d46cfdeec228be02457ff8358b137d843e1ea0709a8f
    body: 7b40b898c1f61c3a0fa4a25d8ac03c632c8a32481fd2035b4e3b2491c497868a
  relationship-kind:supports-presentation:
    identity: 6242e6212fb5ec8a29fc6d55de4bb0a6f66a6704f64c72bab1f4a79806fc1b2f
    body: a7b7e26ee71b9465819724f15b0c2c1353f179a2612a49be6047f408c33040cb
  "relationship:apply\0consumes\0change-plan": {}
  "relationship:apply\0consumes\0semantic-delta": {}
  "relationship:apply\0precedes\0review": {}
  "relationship:apply-role\0responsible-for\0apply": {}
  "relationship:archive-role\0responsible-for\0change-closure": {}
  "relationship:change-closure\0consumes\0agent-exchange": {}
  "relationship:change-closure\0consumes\0semantic-delta": {}
  "relationship:change-closure\0produces\0semantic-model": {}
  "relationship:change-formation\0consumes\0semantic-model": {}
  "relationship:change-formation\0precedes\0change-implementation": {}
  "relationship:change-formation\0produces\0change": {}
  "relationship:change-implementation\0consumes\0change": {}
  "relationship:change-implementation\0precedes\0change-closure": {}
  "relationship:change-plan\0constrains\0apply": {}
  "relationship:change-realization\0consumes\0change": {}
  "relationship:cli\0supports-presentation\0text-presentation": {}
  "relationship:delivery-validation\0validates\0framework-identity": {}
  "relationship:design-exploration\0consumes\0confirmed-design-record": {}
  "relationship:design-record\0produces\0confirmed-design-record": {}
  "relationship:explore\0invokes\0design-record": {}
  "relationship:explore\0precedes\0propose": {}
  "relationship:explore-role\0responsible-for\0explore": {}
  "relationship:framework-identity\0constrains\0workspace-init-update": {}
  "relationship:git-adapter\0extends\0apply": {}
  "relationship:git-adapter\0extends\0change-closure": {}
  "relationship:metamodel\0constrains\0hierarchical-elements": {}
  "relationship:metamodel\0constrains\0relationships": {}
  "relationship:neovim\0consumes\0cli": {}
  "relationship:neovim\0supports-presentation\0text-presentation": {}
  "relationship:optimization\0consumes\0agent-exchange": {}
  "relationship:optimization\0consumes\0change": {}
  "relationship:optimizer\0responsible-for\0optimization": {}
  "relationship:project-build-role\0responsible-for\0semantic-model-build": {}
  "relationship:propose\0consumes\0confirmed-design-record": {}
  "relationship:propose\0invokes\0design-record": {}
  "relationship:propose\0precedes\0apply": {}
  "relationship:propose-role\0responsible-for\0propose": {}
  "relationship:quality\0validates\0change-implementation": {}
  "relationship:quality-cli-gate\0consumes\0agent-exchange": {}
  "relationship:review\0consumes\0agent-exchange": {}
  "relationship:review\0consumes\0change": {}
  "relationship:review\0precedes\0optimization": {}
  "relationship:review\0validates\0change-implementation": {}
  "relationship:reviewer\0responsible-for\0review": {}
  "relationship:semantic-delta\0constrains\0apply": {}
  "relationship:semantic-model-build\0consumes\0confirmed-design-record": {}
  "relationship:semantic-model-build\0invokes\0design-record": {}
  "relationship:semantic-model-build\0produces\0semantic-model": {}
  "relationship:snack\0precedes\0quality": {}
  "relationship:snack-role\0responsible-for\0snack": {}
  "relationship:user\0constrains\0agent": {}
  "relationship:validation-commands\0consumes\0confirmed-design-record": {}
  "relationship:web\0supports-presentation\0visual-presentation": {}
  "relationship:workspace-commands\0consumes\0agent-exchange": {}
  "relationship:workspace-init\0produces\0agent-exchange": {}
  view:workflow:
    identity: 1688d51cb2decc79d2c2d21d78c57a76c7ed3e9bd2a2e245da0c35e213c857a9
    include: 1dd5d515256a683800cb48ec2ed27f8bfbe73b0bb7d8eea1aff168ee364d4a4d
    of: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 5fa5c70451b7823d34a7160c73497c84878d6e262570cc2ace863b0e95d467a2
-->
