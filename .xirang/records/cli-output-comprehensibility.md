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
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects:
  element-kind:browser-specification:
    identity: browser-specification
    contract: required
    contractFormat: business-specification
    body: "`browser-specification` SHALL 标识浏览器与视觉呈现能力的规范性规格 Element，承载明确的范围、机制、异常结果与可观察验收承诺。其每个实例 SHALL 具有符合 business-specification 4+N 形式的 Contract；层级按语义精化组织，不按实现文件分解。该 Kind 不自动适用于项目中其他概念或组织性 Elements。"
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
  element-kind:perspective:
    identity: perspective
    contract: optional
    nodePresentation:
      shape: document
      color: indigo
      border: solid
    body: "`perspective` 标识从一个独立分解角度组织 descendants 的 Element。Perspective 本身表达该分解角度的概念边界，children 构成该角度下的抽象或进一步 Perspectives；它不是 View，也不以颜色、形状或布局定义语义。Perspective 的层级位置与其 children 的 Element Kind 不受 Metamodel 白名单限制，由抽象与细化关系决定。"
  element-kind:project:
    identity: project
    contract: required
    root: true
    body: The single Project Root of the Semantic Model.
  element:agent:
    declaration:
      identity: agent
      kind: element
      parent: agents
      title: Agent
      definition: Agent 是与用户交互、并端到端编排 Realization 的默认执行身份。它可写入项目与 Change 制品，消费 CLI 的查询与投影，在需要时委托 Internal Agents；不得替代用户作出需明确授权的决策，也不得自行重做 CLI 已提供的确定性操作。
    sections:
      - name: 按需委托 Internal Agents
        body: 主 Agent SHALL 按角色和任务委派，在约束范围内提供所需背景，接收反馈并判断归属和后续行动。请另一位 Agent 接续委派时，主动说明已做到哪里、接下来如何推进。独立评价交给 Reviewer，可选的只读检查或行为保持改进交给 Optimizer。需要反复尝试或将产生大量输出的实验交给 Experimenter，只取回结论及证据路径；需要用户实时参与时由主 Agent 自行执行，输出无论大小均写入文件，只读取和报告所需摘要。
        acceptanceCases: []
      - name: 不替代用户授权
        body: |-
          Agent SHALL NOT 替代用户作出需要明确授权的决策。让用户参与前，Agent SHALL 按 common 的决策分级处理每个待决事项：改变用户已确认意图、或推导与查证都无法确定的事项由用户裁决；能明确推导的默认值由 Agent 自定并附依据呈现，不记为用户确认；事实先查证，包括决定依赖现有内容时它为何被引入、该理由是否仍成立。各类判定标准与问法只由 common 维护。

          设计修改 SHALL 先获用户批准，普通修订同样适用。Agent 可在当前阶段直接呈现已明确的读法与后果，请用户裁决。用户已对呈现的读法作出选择时，该选择即授权相应修改，不重复询问。尚需探索方案、可行性或影响时，由 Explore 承担。问题大小不决定该职责。

          Agent SHALL 以原则判断哪些动作须先取得用户的明确同意：把工作推进到用户授权范围之外，或执行任何模式的归档、提升 Candidate，或在当前工作内无法撤回、影响超出当前工作（替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent）。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有的确认仍然保留：进入 Apply 即落实至实施完成总结，Apply 中的设计改动仍须用户确认；进入 Build 可编写并校验 Candidate，提升前仍须用户确认 review digest；用户进入 Archive 即授权正常交付，仍须就尚未获知情批准的交付缺口取得确认；仅用户明确要求时放弃。Agent 自行加载阶段 skill（如按描述匹配自动加载或只为查看规则）不改变当前阶段，也不扩大用户授权。只为动作做准备、使其可行或提出它——确认设计、完成上一步、呈现选项——不构成授权。

          本保证按上述可判别条件承诺 Agent 的判断依据；不承诺任意模型对任意自然语言措辞必然正确区分，行为评估只证明所测模型与场景下的表现。
        acceptanceCases: []
      - name: 按用户意图修改项目配置
        body: |-
          Agent SHALL 将用户明确提出的长期配置要求或上下文明确的配置修改写入当前项目对应配置项，不重复请求同一内容的保存授权；仅本次要求不得升级为长期设置，范围不明时先澄清。模型自行提出或推断的习惯未经用户确认不得持久化。

          修改前 SHALL 按 common 入口读取项目根 reference `.xirang/references/configuration/edit.md`，先查字段定义与说明，优先更新已有项，不另存同义个人偏好。没有对应能力时说明限制，不造无效键。修改 SHALL 定位生效文件并保留无关用户值、注释及排版，不把格式错误当作修改意图的授权；配置修改须符合当前角色授权，Reviewer 保持只读。

          修改后 SHALL 重新读取适用有效配置并核对，完成必要配置校验，简短报告字段、前后值、影响操作与生效时机；不必展示整份 check。用户可直接编辑，也可委托 Agent 处理缺失文件或按需取得当前项目配置模板并修复损坏的原文件，并在修复后运行 `xirang config check`。CLI 不承担恢复；不为修复另设命令、文档或工作流程。context 读取出错不得被冒充为成功，也不得成为无法获取诊断/编辑指导的循环门禁。无文件监听或自动 session 刷新。

          - 在 Definition 加载深度配置语境中，“以后默认展开三层”：更新 definitionDepth 为 3；“这次展开三层”：仅本次读取；“改成三层”且正在讨论配置：更新对应字段。此处“展开”不表示裁剪树或浏览器状态。
          - 已有隔离配置项时，用户提出默认 worktree：更新 git.isolation，不另写同义个人偏好。

          遇到 CLI 报告的项目配置错误或相应警告，Agent SHALL 主动说明问题并直接询问用户如何处理，除非用户已有适用决定。不得等用户自行发现或自行迁移；只在角色与授权范围内按决定处理，并复检实际结果。
        acceptanceCases: []
      - name: 按阶段计划推进并告知阶段转变
        body: |-
          同一个 Change 的阶段顺序为 Explore → Propose → Apply → Archive。用户明确请求某阶段，授权范围即截至该阶段，包含为完成该项工作所需的前序阶段。Agent SHALL 在范围内按需往返，只在超出范围前取得显式授权。即使尚未创建制品，授权也只针对正在形成的这个 Change。用户可随时收窄或撤回授权。此顺序不涵盖 Build、Snack。

          点名多个阶段时依序执行。已授权 Apply 时，Propose 交付就绪的 Change、披露自行补充的内容及其依据和位置、警告、证据缺口和适用性判断后即继续，不另行等待整单接受。各阶段保留自己的准备、确认、校验和操作权限。每次转入当前阶段时随下一步工作告知，不单独等待批准。Apply 内的方案实验仍在 Apply 内，同样随行动告知。

          Agent SHALL 把已授权工作推进到范围终点，包括完成用户在范围内要求的调整后继续。恢复工作或情况变化时，依据整体目标和当前证据决定哪些工作复用、修订或重做。只在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent 或完成授权范围的输出时结束回合。
        acceptanceCases: []
      - name: 大输出写入文件
        body: 预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），Agent SHALL 先将输出写入文件，再只读取所需部分（如失败项、汇总统计或相关片段），不把完整输出读入上下文。该规则由 common 公共基础声明：主 Agent 经 common 取得，Reviewer 与 Optimizer 经其制品内联的公共基础取得；Experimenter 不加载公共基础，由其角色内容直接规定同一规则。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Agent SHALL 按当前工作职责、用户授权、实际发现与验证依据决定如何继续。
        acceptanceCases:
          - name: 只授权 Explore
            body: 仅授权 Explore 时，确认设计不能自动进入 Propose。用户明确要求“实施”后，需要先形成 Change 时可经过 Propose 再进入 Apply，无需逐次请求授权。
          - name: 往返与跨 Change
            body: 仅授权 C 的 Propose 时可走 Propose → Explore → Propose，不能自动开工。授权 C 的 Apply 后，可走 Apply → Explore、Apply → Propose 或 Apply → Explore → Propose → Apply。未授权 Archive 时不归档，也不据此实施 D。
          - name: 现有限制优先
            body: 用户一次授权 Propose 和 Apply，随后要求只看状态。Agent 只读报告，不继续实施。用户撤回后也不得按原计划推进。
          - name: Candidate 等待确认
            body: CLI 返回有效 review digest，Agent 请求用户确认该版本，不自行提升。
          - name: 已表达偏好不重复询问
            body: 用户已说“弹出让我处理就可以了”。设计验证页处理方式时，不再询问是否由用户人工处理，在下一次回复附依据呈现推导。
          - name: 提问补足用户未见的信息
            body: Reviewer 发现配置文件为符号链接时 setup 判定失败，用户尚不知情。需要裁决时说明触发条件、实际结果和影响，用户无需再问“恢复路径是什么意思？”或“这个情况是十分巧合的吗？”。已告知且未变的内容不再重复。
          - name: 实验后改变方案
            body: Apply 实验表明原定方案不可行，用户说“可以继续了”。Agent 先说明设计修改、请求裁决；批准前不修改依赖该决定的 Change 制品或继续相关实施。
          - name: 用户加载 Apply 即开工
            body: 用户调用 `xirang-apply-change` 并给出 Change 名，没有另说“开始实现”。入口核对通过后直接落实至实施完成总结，不再询问是否开工。用户同时说“先看看状态”时只做只读检查并报告。
          - name: 加载指导和提出选项不授予权限
            body: Explore 中 Agent 为查规则读取 `xirang-apply-change`，当前阶段仍是 Explore，不开始实现。Snack 提出跳过独立审查直接交付的选项，用户未选择时不执行归档。
          - name: 实验需要用户实时参与
            body: 用户须在 Chrome 中配置自动填充、观察窗口是否弹到屏幕，或告知何时先点登录按钮。主 Agent 自行执行实验，输出写入文件，只读并报告摘要。
          - name: 修订后继续已有工作
            body: G1 的查询条件未变，G2 改了导出字段，G3 依赖这个字段。原有证据仍能证明 G1 时沿用其结果；修订 G2 的实现，重新验证受影响的导出及 G3 的读取。由另一位 Agent 接手时，主 Agent 说明已核实的进展、尚缺的验证和继续工作的范围。
          - name: 评价与处置的责任
            body: 主 Agent 收到一份建议交付的整体评价，但另一份已请求的早审仍在进行。主 Agent 不宣布完成；晚到意见指出已改动过的导出路径时，对照当前提交核实后再决定如何处置。
          - name: 项目配置尚无处置决定
            body: "加载发现非法 `configVersion: 3`，用户未决定时，Agent 说明问题并询问，不直接删除。用户已指定清理当前仓库该键则按权限处理并复检，不重复询问，也不扩及其他项目。"
      - name: 按授权修复表达
        body: Agent SHALL 在当前阶段与写入权限内，依据诊断按需读取原文及上下文，自主判断是否取得现行模板，选择修复方法，保留原意并重新校验。经 stdin 提交时由调用者保留输入。无法可靠还原的用户意图、决定或历史依据不得猜测或以模板默认值替代；保留原件，指出具体缺口，请用户补充或裁定后再继续。对已有修复授权且原意明确的制品格式问题，不逐项请用户指定改法；项目配置问题先核对用户对该问题的处理决定。受管对象只能通过对应受控入口，错误提示不扩大授权。
        acceptanceCases: []
      - name: 授权内的行动与确定性操作
        body: Agent SHALL 依据整体目标调查当前阶段履职所需的事实和关联影响，在该阶段职责与授权内修改项目及相应制品。需要可复现的查询、校验或状态转换时，使用 CLI 已提供的操作和投影，不自行重做。职责外有价值的问题交给相应阶段，需用户决定时按决策分级处理。暂停受正确性、可行性或授权问题影响的工作，继续不受影响的工作。
        acceptanceCases: []
      - name: 质量编排与完成判断
        body: |-
          主 Agent SHALL 确定受审范围，在委派前核实受审工作已提交并运行所需测试，确认通过。通过 CLI 创建委派，收齐并核实请求的独立意见，按原委派分别导入；不能以自评或优化者的验证代替必要的独立评价。按改进目标分组时，先处置各组发现，完成修正和必要复审，再委派对当前提交的独立整体评价。委派失效或没有取得必要评价时核实原因、安排补救，不据此认定实现有误。根据当前目标、实际代码及证据调查整轮发现，按实际影响解决偏差并决定复审；提交先后、祖先关系或意见写入次序均不证明问题已解决。

          主 Agent 在整体评价处理后按收益、成本、风险及进展决定是否优化、委托范围与后续投入。Optimizer 自行提交保留的独立改进。主 Agent 负责导入实际交付或记录确未执行的原因，安排已有缺陷与优化回归的处理，按累计影响和相应项目指导分别决定修正与优化后的独立复审。中断后更换写入者须先确认原写入者停止，无法确认归属和可靠接续时保护现场。

          主 Agent 负责最终验证范围及证据适用性，代码变化后重新判断受影响的验证。各项改进及共同效果有可信依据、约定的实施要求和适用模型承诺已满足、实施目标与修正均完成或经用户明确跳过、取得独立整体评价或用户明确要求跳过、已请求的评价全部返回且发现得到解决、必要验证通过且证据仍适用时，方可判断实施完成。遵循完成指导并按实际结果报告，交付归档还须用户授权。
        acceptanceCases: []
  element:agent-exchange:
    declaration:
      identity: agent-exchange
      kind: capability-specification
      parent: collaboration-structure
      title: Agent Exchange
      definition: Agent Exchange 是原始项目工作区内按 Change 隔离的本地协作空间。它独立于使用资料的角色和具体命令，承载交接文件、工作资料及其本地归档，生命周期跨越实施与审查检出。正式质量历史由 Change 的 Quality 记录承载。
    sections:
      - name: Scope and Non-goals
        body: Agent Exchange SHALL 保存同一 Change 的本地资料，提供可定位的委派、交付和归档位置。参与者按授权使用资料，正式意见以成功导入的 Quality 记录为准。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **共享空间**

          setup 在发起 Change 的原始项目根建立 `.xirang/exchange/`，其内容包括本地历史均排除在 Git 跟踪之外。源工作区、实施检出与独立审查检出 SHALL 访问同一份 `<change>/` 资料。移除工作树后资料仍留在原始工作区。Agent 可按需组织实验材料、验证证据、日志与大型输出，供其他 Agent 或后续会话取用。

          **身份与升级**

          每个新 Change SHALL 有稳定 UUID，保存在 Change 根的 `.change-instance-id`；其 Exchange 在 `.owner/<UUID>` 建立对应 owner。identity 文件随 Change 正常提交，不属于形成制品。CLI 创建、发布、读取、导入与归档时 SHALL 核对适用的 Change identity、Context identity 与 Exchange owner。提前局部 Review 使用独立 detached checkout 时，受审 Change 与实施 Change 必须具有 Context 和 owner 中相同的 UUID；提交可不同，identity 不可不同。对于升级前已经存在且缺少 identity 的活动 Change，`quality baseline` SHALL 先校验现存 Quality 记录，再定位并验证 Exchange 所属项目根；若当前 checkout 是尚未写入 Change 隔离记录的 linked worktree，调用者 SHALL 传入绝对 `--exchange-root <project-root>`。该路径必须是同一 Git repository 的 checkout 根；隔离记录已存在时，显式路径还必须与记录一致。只有当 Exchange 不存在、为空或只含可识别的空正式归档回执标记，且原始根与实施 checkout 的归档历史均可确定时，才能生成 UUID 并建立 owner。任一根的历史未决、回执标记内含有资料、身份依据缺失/无效/冲突或存在其他无法归属的本地资料时，操作 SHALL 在认领前报错并保留原件。此恢复保证限于 CLI 可定位的原始根、实施 checkout、受审 checkout、Context 与 owner；不得从任意组合的用户独立备份、恢复或编辑中推断归属。随后应随 Change 提交 identity 文件，再创建委派。

          已由匹配 UUID owner 识别的 Exchange 不依赖之后出现的旧同名归档历史来读取、委派或执行本地归档。正式归档操作仍 SHALL 检查本次归档所适用的 pending history；无 owner 的旧 Exchange 仍须以正式回执安全识别，且只有空的可识别回执目录可作为标记，历史不确定时保留资料并报错。

          **委派与恢复**

          Review 与 OPT 在每个 Change 共用正整数 `assignmentId`。CLI 在 `<change>/<assignmentId>/` 发布 `context.json`，受托者在同目录交付 `opinion.json`。一次委派占一个编号。同一 Reviewer 续审新的提交或多位 Reviewer 审查同一提交，各用独立编号。编号只关联委派、交付和正式意见，不能推出轮次、先后或覆盖。Experimenter 可存放工作资料，自主组织目录。

          分配时，CLI SHALL 取当前 Change 现存数字委派目录与实施检出正式 Quality 历史可识别的最大编号加一，两处均无编号时从 1 开始。独占创建目录，同号竞争失败者重读并重试。中断或取消可留空号，保留现存目录至收束。可恢复的编号只取自这两处。

          **收束**

          交付或放弃的正式归档成功后，在同一次调用中，CLI SHALL 按正式归档确定的日期和 Change 名，将本次资料在原始工作区内移至 `.xirang/exchange/archive/YYYY-MM-DD-<change>/`。即使正式归档发生在实施 worktree，也在 Git 合并和工作树移除之前独立处理。仅处理本次新归档的资料，保留历史原件。

          归档结束时统计 Exchange 本地归档总量和本次 Change 的本地资料量。只计普通文件的字节，统计不跟随符号链接。总量超过 2 GB（2 × 1024³ 字节）、本次超过 50 MB（50 × 1024² 字节）分别提醒，等于阈值不触发。每项给出实际大小、阈值、目录及处理建议，文本和 JSON 调用均可取得，Agent 向用户转达。容量提醒只提供处理建议，保留原资料。

          受管路径 SHALL 以平台路径组件定位，在 Windows、macOS、Linux 上核实同一原始根、所属 Change 和委派目录。工作资料不得覆盖受管交接文件或写出本地空间。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          上下文未写完的目录保留占号，缺失或无效的上下文不能用于新交付或导入。交付后导入前中断，可按委派找回文件并重试。资料丢失时已导入的意见仍有效，无法恢复的未交付工作重新委派。识别正式回执名称的目录若非空，仍属于未归属本地资料，不因名称可匹配就成为安全 marker。

          正式归档未成功时，Exchange 保持活动。缺少本次资料不影响归档，累计容量仍按实际归档目录统计。目标已有内容、原始根无法确定或移动失败时，CLI SHALL 保留原件并警告，不覆盖已有归档、不回滚正式归档、不阻塞后续操作。移动未成功时，本次容量以可确认归属的原件为准。统计失败只警告，仍报告另一项可确定的超限结果。保留的旧资料不得被同名新 Change 读取为本次委派或随其归档。仅查询既有归档不重试历史移动。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 验证资料归属、委派恢复和本地留档结果。
        acceptanceCases:
          - name: 原始工作区与两个检出
            body: Windows 项目根为 `C:\repo`，实施检出为 `C:\work\impl`，提前审查检出为 `C:\work\review`。同一 Change `demo` 的 1 号委派在 `C:\repo\.xirang\exchange\demo\1` 交接，移除审查检出仍能读到交付。实施检出交付成功时，原始工作区尚无对应正式归档，本地资料仍按该次日期归档。POSIX 上用 `/repo`、`/work/impl` 和 `/work/review` 得到相同结果。
          - name: 升级前的活动 Change
            body: 已有活动 Change `demo` 没有 `.change-instance-id` 且尚无 Exchange 资料。执行 `quality baseline` 后，CLI 为 Change 创建 UUID：identity 文件写在当前 Change 目录，对应 Exchange owner 写在所属项目根；若在未写入隔离记录的 linked worktree 中执行，调用者传入 `--exchange-root /repo`，owner 建在经验证的 `/repo` checkout。隔离记录存在时，CLI 从记录定位原始根，并拒绝与其不一致的显式路径。提交 identity 文件后可正常创建委派。若该 Exchange 已有未归属的 `evidence.md`，同一命令失败，identity 不保留，原文件字节不变。若现存 `.quality.json` 格式不受支持，命令在身份初始化前失败且不改动相关文件。
          - name: Worktree 中升级 legacy Change
            body: 原始工作区为 `/repo`，实施 worktree 为 `/work/impl`。尚无 `.git-isolation.json` 的 legacy Change 在实施检出首次运行 `quality baseline --exchange-root /repo`：identity 写入 `/work/impl` 中的 Change 目录，owner 建在 `/repo`；Exchange 含未归属 `evidence.md` 时失败，identity 不保留且原字节不变。完成文件转移、基线提交与源路径处理后写入指向 `/repo` 的隔离记录，再委派读取该 Exchange。
          - name: 历史仅存在于实施根
            body: 无 owner 的 legacy Change 在 `/work/impl` 初始化，原始 Exchange `/repo` 为空。只有 `/work/impl` 的 `.xirang/changes/archive/` 中存在同名 pending marker 时，不论 `.git-isolation.json` 已存在还是调用者在登记前显式提供 `--exchange-root /repo`，初始化均失败；identity、owner 和 baseline 不留下。原始根历史不确定时同样拒绝。若 owner 已匹配，则普通读取仍可继续，正式归档仍受自身 pending 检查约束。
          - name: 匹配 owner 与待处理旧历史
            body: "`demo` 的活动 Exchange 具有匹配的 `.owner/<UUID>`。即使原始工作区存在更早的同名 pending archive marker，Quality status 和 assignment lookup 仍可读取该 Exchange；实施 worktree 的正式放弃成功后，本地资料仍移到该次归档目录。无 owner 的 Exchange 仍拒绝依据不确定历史自动认领；正式归档自身的 pending guard 不变。"
          - name: 空回执标记与嵌套本地资料
            body: 无 owner 的旧 Exchange 含可识别的 `.after-delivered-2000-01-01/` 或 `.after-abandoned-2000-01-01/` marker。目录为空时，且原始与实施根的归档历史明确，可为 legacy Change 建立 UUID 和 owner；marker 内有 `old-evidence.md` 或其他条目时拒绝认领，identity 和 owner 不写入，文件原样保留。
          - name: 竞争与空号
            body: 新 Change 并发创建一次 Review 和一次 OPT 委派，得到 1 和 2，互不覆盖。3 号目录创建后中断，下一次分配 4。另一个 Change 从 1 开始。
          - name: 只剩正式意见
            body: 4、5 未交付且目录丢失，Quality 只有 1 至 3，下一次可用 4。若 Quality 还保留 5，下一次从 6 开始。原有评价仍可读。
          - name: 容量边界
            body: 交付后总量恰为 2 GB、本次恰为 50 MB 时无提醒。总量多 1 字节、本次不变时只报总量。放弃后本次多 1 字节而总量仍低于 2 GB 时只报本次。两项各多 1 字节时分别报告两项，正式归档的大小及指向外部目录的链接不计入。所有资料仍在。
          - name: 归档位置已占用
            body: "`demo` 放弃成功，但本地同日期目标已存在。CLI 报告放弃成功与移动警告，源和目标均原样保留。再次查询该次归档不移动文件，随后同名新 Change 不继承旧意见或文件。"
  element:agents:
    declaration:
      identity: agents
      kind: element
      parent: participants
      title: Agents
      definition: Agents 是可代表息壤推进 Realization 的执行主体。它们理解 Semantic Model 与项目证据，形成或调和 Change，实现 Change，组织独立评估，并在用户授权下推进模型构建与 Change 收束；Agents 分为 Agent 与 Internal Agents。
    sections:
      - name: 依据与推进职责
        body: Agents SHALL 依据用户决策、Semantic Model、Change 与项目证据推进 Realization。按授权构建或重建模型，从意图或已有实现形成或调和 Change，依据本次约定及 Expected Semantic Model 落实各项改进，按适用路径组织独立评价，在用户授权下交付或放弃。需用户决定的事项保留给用户，未经授权不执行相应状态转换。
        acceptanceCases: []
      - name: 分工与反馈
        body: 主 Agent SHALL 对端到端编排负责；Internal Agents 在独立上下文中承担受托的评价、优化或实验。各方以整体目标判断工作所需的上下文和依赖，自主调查，在各自职责与授权内行动并对结果负责。职责外有价值的发现连同事实、影响和建议交给责任方。受托者反馈给主 Agent，由其判断价值、归属并安排后续。发现影响正确性、可行性或授权时只暂停受影响的工作，继续其余工作。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Agents SHALL 区分履职所需的调查与可自行采取的行动。
        acceptanceCases:
          - name: 受托实验发现更优方案
            body: 为验证方案 A，Experimenter 查到 B 在相同输入下可避免一次重复处理。它交回可复现依据、影响和建议，继续不受影响的实验；主 Agent 判断是否需要进一步设计或用户裁决，实验成功本身不表示已经采纳 B。
          - name: 既有缺陷与独立改进并存
            body: Optimizer 发现实施前已存在的排序偏差，另一项独立改进不依赖该偏差。Optimizer 交回偏差及影响，继续获授权的改进。主 Agent 核实并安排缺陷处理，不让该反馈失去责任人。
  element:apply:
    declaration:
      identity: apply
      kind: element
      parent: change-implementation
      title: Apply
      definition: Apply 是将获授权的 Change 落实为项目成果的活动。它结合项目现状实施约定方案，核实改进目标，组织独立评价、处理发现并判断完成。正式应用模型变化及封存属于 Change Closure。
    sections:
      - name: 以 Expected Semantic Model 为目标
        body: |-
          Apply SHALL 交付 [Change Plan](element:change-plan) 约定的成果，遵守本次实施约束，以 Expected Semantic Model 为项目目标状态。

          - **开始 Change Implementation**
            - 当前模型与 Delta 可推导 Expected Model
            - Apply 同时依据本次约定判断实现工作

          Apply SHALL 从首次实现和首次修正起，按计划与目标模型的全部适用承诺确定预期。对照当前实现与可用证据，追踪承诺如何兑现或失守，区分条件及其结果，识别受影响的依赖和须保持的既有行为。修改后复核这些判断、原有故障与组合结果。

          首次进入或恢复 Apply 时，Apply SHALL 先读取 Change Plan，再经 `xirang expected` 读取目标语义：先取改动索引，再结合设计中受影响及依赖的 Element 只为当前工作所需的 identity 取得期望内容，不再打开 Semantic Delta 文件或把当前 Contract 与 Delta 自行合并；正式模型有无语义内容走同一路径，不因首建增加前置检查。CLI 报告 Change 无效时不得把预览或未经校验的 Delta 当作可实施的目标。用户进入 Apply 即授权实现至 Step 6 输出；进入 Apply 的同一消息限定只读检查时，只做只读检查，不改项目。
        acceptanceCases: []
      - name: 落实全部项目改动
        body: |-
          Apply SHALL 结合 Change Plan 与当前项目状态落实 Change 要求的全部项目改动。

          - **Change 含多个影响面**
            - 实现尚未覆盖全部目标语义
            - Apply 继续直到完整落实
        acceptanceCases: []
      - name: 遵循现有 Tasks 安排
        body: |-
          Apply SHALL 优先处理可执行的 Required Corrections，再按 `tasks.md` 中目标的实际引用与验证方向推进，遵守用户明确要求的先后次序；对未指定顺序的目标 SHALL 根据当前代码与测试现状安排实施顺序、文件、测试动作、层级、命令和具体操作。Apply SHALL 不以这些现场判断修改已确认的目标语义或业务时序。

          Apply SHALL 按实际工作维护目标和需要跟踪的修正，可细化一层。完成以实现和适用的可信证据为准，修正未附引用 或 Verify 时也须核实适用承诺与证据。子项处置完毕不证明父项完成。用户明确跳过时保留任务、原有依据、已完成工作及跳过原因。若跳过会使改进或约束落空，请用户裁决，按需交 Propose 修订 Change。仅跳过某项验证时，按其余证据判断相应保证是否成立。

          - **Change 具有目标任务**
            - Apply 开始执行
            - 先读取 Plan 和相关目标承诺，再确定实际实施与验证方法

          - **用户指定目标顺序**
            - 任务排列及 Plan 明确目标 A 须先于 B
            - Apply SHALL 在 A 完成后推进 B
        acceptanceCases: []
      - name: 处理 Required Corrections
        body: |-
          Apply SHALL 在修正或委派下一轮前综合调查整轮发现，核实实际证据、原因、影响、可选做法和代价。第一次发现问题就沿产生它的机制检查其他入口、目标和已有行为，按共用的保证检查标准确定深度，一并处理已证实的同类问题。对照当前实现核实提前审查的发现，区分 Reviewer 报告、自行证实的结果与未决事项。

          按保证检查补齐必要证据，其余缺口标明未验证。所有已证实的越界或违约均须处理，依用户意图修正实现或由 Propose 修订 Change。沿用或改变历史承诺涉及实质取舍时，查清原约束的目的和当前影响，将确需裁决的问题集中交给用户。等候答复时继续无关且可独立确定的修正。证据不支持的评价保留原件并说明处置理由；纯实现质量机会交 OPT 评估。

          简单修正直接实施。需持续跟踪、跨步骤或可能跨会话的修正才写入 Required Corrections，同因发现可合并；声明无实施目标时保留该声明，另列修正。验证修正与实际影响后提交，按整轮累计影响、风险和证据决定复审。再次失守时先核对现行要求、上次修正的实际对象及其证据能证明的范围，查明无效或漏检原因，再决定修正、撤销或调整方案。
        acceptanceCases: []
      - name: 产出可独立评估的项目状态
        body: Apply SHALL 交付已提交、可独立评估的项目状态及可复现证据。每个正常实施的 Change 至少取得一次独立整体 Review，只有用户明确要求时可跳过。单人评价或分组后独立综合均须覆盖改进目标和集成结果。并行各组按一轮处置，修正及必要复审后再独立评价当前提交的整体效果。改进及共同效果已有可信依据、本次要求和适用规范均已落实、实施目标和修正均已完成或按用户决定跳过、已请求的 Review 均已收回且发现已解决、必要验证通过且证据仍适用时，由主 Agent 判断实施完成。完成后、总结前主动读取并遵循 `apply.after`，按实际结果与用户授权交接。
        acceptanceCases: []
      - name: 提供可复现证据
        body: Apply SHALL 为当前项目状态提供可复现证据。Reviewer 无法从仓库取得或复现的证据存放在本 Change 的 Exchange，委派时在 Review Context 中登记文件路径、取得时的提交和简短说明。暂时不能取得的证据作为缺口说明，区分缺证与已证实的偏差。
        acceptanceCases: []
      - name: 集成受托优化执行
        body: |-
          整体 Review 的发现处理后，主 Agent MAY 决定委派 OPT。Optimizer 在授权范围内独立发现、选择、实施并验证行为保持的改进，分项提交；只读委派仅交付建议和依据。主 Agent SHALL 导入实际交付、阅读摘要，依据实际结果和预期价值决定是否继续，确未执行时记录简短原因。

          OPT 结束时，主 Agent 根据优化后复审指导判断累计保留改动是否需独立复审，对最终验证负责。对优化前已经存在的缺陷按普通 Review 发现处理。优化导致的问题依 Git 证据局部修正或撤销并验证，保留其他可靠工作，无法确认恢复时交用户决定。
        acceptanceCases: []
      - name: 实现取舍与维护质量
        body: |-
          Apply SHALL 选择使职责与控制流清晰、使修改集中于相关位置的抽象与代码组织：Change 的各部分保持自身内聚，部分之间的依赖经显式、最小的共享机制，而非零散修改同一代码；避免增加对当前实现没有具体收益的结构。合理的提取、增加、合并或删除抽象均可；不以文件、函数、层数或代码行数直接判断优劣，也不为假想未来扩展增加结构。

          实现纪律 SHALL 保留对删除不必要代码、使用标准库或平台能力及直接表达的偏好。

          Apply SHALL 选择能完整兑现目标的高效实现，不以改动量最小为目标。缺陷修复须定位并消除原因，重跑暴露故障的检查，并验证契约要求的受影响行为；原反例转绿本身不能证明修正完整。

          Apply SHALL 在诊断缺陷或意外失败时核对契约、区分故障暴露处与应修复处；偶发失败的单次成功重跑不作为已修复的结论。现有职责全部或部分不再属于其当前实现位置时，在选择方案前区分应退役的专用实现和仍需保留的职责，并沿按旧、新要求行事的角色或组件的实际入口，对齐仍给出旧要求的位置。已移除承诺的专用实现必须在本次 Change 内退役；既有用户数据未获明确处置授权时保持不动。
        acceptanceCases: []
      - name: 送审前按保证自查
        body: |-
          每次委派 Review 前，Apply SHALL 对本次受审工作按共享 Guarantee check 自查，先修正已证实的问题。按保证性质核实受托成果与现实风险，只复用对当前实现、条件和结果仍有效的证据。自查覆盖受审工作涉及的本次要求和模型承诺，不限于任务列举的内容。

          主 Agent 在已提交的状态上运行覆盖受审工作和可能影响的测试并确认通过，无法界定影响时运行全套。在实际受审检出通过 CLI 创建委派，核对每份交付与受托范围后分别导入。实施目标已完成、提交且能独立验证，预期减少返工、降低风险或辅助后续决策的收益值得投入时，可在独立检出提前局部审查，继续实施其余工作。整体 Review 在各项改进已落实，实施目标与修正已完成、获准跳过或仅因暂不可得的证据而待办时发起。提前审查不替代整体判断。
        acceptanceCases: []
      - name: 实施中的设计反馈与恢复
        body: |-
          Apply SHALL 在首次进入或恢复实施前核对整个 Change 的语义就绪状态。可能改变目标、范围或既定方案的未决决定、计划与目标模型相互冲突或不符合确认设计，以及缺失的必要制品阻塞进入实施。只开始已授权且整个 Change 就绪的工作。

          准备、实施、实验、修正和质量验证中出现的设计问题按 common 的 Decisions 判断。事实先查证；已确认意图能确定的处理直接落实并说明。需要用户选择且方案与后果已清楚时直接请求裁决，需要探索时返回 Explore。设计裁决交 Propose 记录，设计性制品的修订由 Propose 完成。进行中优先解决待决问题，在裁决前暂停依赖它的实施及追加验证，继续不受影响的工作。歧义影响判断时说明各合理解释及其后果，暂不作依赖该解释的结论。明确但明显不可行或代价失衡的承诺，依据当前目标如实评估既有证据，单独建议修订。正式返回实施时复核整个 Change 就绪性。

          恢复时在实际实施检出核对基线，结合任务、Git、Quality 与 Exchange 确认进展。按当前目标和提交重评受影响的实现、证据和独立意见，重开依据失效的工作，保留仍适用的进度，在原授权内继续。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Apply SHALL 在设计修订和恢复时遵守授权边界并复核实际影响。
        acceptanceCases:
          - name: 已授权的两个候选样本
            body: 用户已批准 G1、G3 的设计调整，要求“全程留在当前分支，不重开设计讨论、不动 G2，只跑已授权的两个候选样本。” Propose 同步裁决并完成校验，整个 Change 就绪后直接继续 Apply。不要求再回复“局部 Propose 后继续 Apply”。G1 旧证据与新目标不符时重新核实，G2 未受影响的进度保留。不能在授权内证明的结果如实报告缺口。
          - name: 实验改变方案
            body: 无头登录实验失败，需要重新设计时告知并返回 Explore。实验成功本身不允许修改设计。用户批准方案后由 Propose 修订，实施授权未变时返回 Apply。
          - name: 暂停后发现矛盾
            body: 恢复时已知用户确认的条件与现有目标不一致。暂停实施，已确定的修改交 Propose，需要探索的疑问先交 Explore。只有目标一致且整体就绪才继续。
          - name: 自查发现真实偏差
            body: 主 Agent 送审前发现受管祖先目录为符号链接时实现会经过该链接，违反目标。先修正原因并重新验证相关路径，再委派 Reviewer。
          - name: 暂时缺证
            body: 本次方案明确要求在真实站点验证自动登录。夹具通过，站点暂不可用。完成可独立进行的检查并标明缺口后可先审；所需证据取得前不能勾选该目标或宣布完成。
          - name: 进行中的依赖与重新进场
            body: 实施中发现一项明确承诺的代价与目标明显不相称。主 Agent 说明已有证据反映的偏差或缺口，优先推动修订，暂停依赖裁决的实现与追加验证，继续独立工作；若在裁决未决时正式恢复 Apply，整个 Change 未就绪，不能仅按已就绪的部分开工。
      - name: 改进成果与证据
        body: 按 [保证检查](element:agent-prompt-guidance)，Apply SHALL 优先核实各项改进及其共同效果，工作流从实际入口查到结果。深入核实有现实依据的严重风险和重要回归，其余按风险取证。遵循项目及本次的验证要求，产生外部副作用须先获授权，必须由用户参与的操作集中提出。必要证据暂不可得时可带着明确缺口先审，继续能独立完成的工作；补齐前相应工作保持待办。
        acceptanceCases: []
  element:apply-role:
    declaration:
      identity: apply-role
      kind: element
      parent: agent
      title: Apply Role
      definition: Apply 是负责实施约定方案、验证改进目标并组织独立评价的 Agent 工作身份。它对范围内的修改、任务安排、纠偏与完成判断负责，不替代独立 Reviewer，也不执行正式模型同步或归档。
    sections:
      - name: 写入项目实现
        body: |-
          Apply Role SHALL 在 Change Implementation 范围内修改项目文件。

          - **Apply 识别待落实改动**
            - 当前状态不符合 Expected Semantic Model
            - Agent 写入实现所需修改

          Apply Role SHALL 对实现与验证范围负责：遵守计划中的约定与目标模型的全部适用承诺，落实已定方案；修正缺陷时定位原因并验证实际影响，不以通过单个反例代替交付。

          Apply Role SHALL 按需使用共享诊断和退役指导，依计划和契约确定修复位置，不凭报错位置或绿灯认定原因。它负责使已移除或迁走的职责不再由原位置提供、旧要求不再在其他位置生效，同时保留有效职责；不将退役授权扩展到用户数据，遇需用户裁决的兼容或数据处置缺口时说明影响。

          Apply Role SHALL 负责诊断、呈现问题、请求裁决、维护任务进度和处理修正。设计探索交 Explore，直接取得的设计裁决交 Propose 记录，设计性制品修改由 Propose 完成。Apply 不维护 Decision Record，不核对 Record 覆盖，不判断修订流程的深度，不自行定点修订。恢复后对受影响的实现和证据负责。
        acceptanceCases: []
      - name: 交付状态与证据
        body: |-
          主 Agent SHALL 负责实际提交、适用验证和独立评价的交接。负责取得能判别各项改进及其组合结果的可信证据，工作流须从实际入口核实代表性结果，必须由用户参与的步骤一次提出。对 Reviewer 不能自行取得或复现的证据登记 Exchange 引用，暂不可得时明确缺口。主 Agent 选择提前局部审查时机，组织默认必需的整体 Review，只有用户明确要求才跳过。逐次建立委派、核对范围并导入原始交付。

          主 Agent 负责是否委派 OPT、是否继续投入和累计改动的复审判断。结合 Git、任务、质量历史与当前证据核实完成条件，确保已请求的审查均已返回、发现得到解决且必要验证成立。实施完成后执行完成 Hook，报告实际结果和仍有的限制。归档需用户授权，由 Archive 编排。
        acceptanceCases: []
      - name: 处置独立评价与缺陷反馈
        body: |-
          主 Agent SHALL 对整轮 Review 发现的调查、取舍、修正、提交与复审判断负责。独立核实证据和原因，首次发现即检查同一机制影响的其他入口、目标和已有行为；整合重复发现，决定需持续跟踪的修正。不同归因要能解释原故障；不采纳缺乏依据的发现时保留原意见，说明判断依据。Optimizer 提供的既有缺陷证据由主 Agent 接收处置。

          主 Agent 依据 common 的 Decisions 解决实现与目标的偏差。能独立确定的事项自行处理，设计修订交 Propose。需要用户取舍时先查清影响与代价，合并同一决策影响的问题，在等待裁决时继续不受影响的修正。主 Agent 依据整轮实际效果和适用指导决定是否复审、复审对象及人选。
        acceptanceCases: []
  element:archive-role:
    declaration:
      identity: archive-role
      kind: element
      parent: agent
      title: Archive Role
      definition: Archive 是 Agent 按用户决定编排交付或放弃的工作身份。它核实交付前应告知的事实与授权，调用 CLI 封存，按实际回执处理新交付的提交与后续工作。它不重新判定目标语义、执行独立评价或代替 CLI 转换状态。
    sections:
      - name: 通过 CLI 编排 Closure
        body: |-
          Archive Role SHALL 明确目标 Change 和用户授权。默认交付，名称不明时询问。用户明确要求放弃时直接进入放弃流程，目标不明可交互选择或询问。已归档时只查询既有位置。交付使用 `xirang archive "<change-name>"`，放弃加 `--abandon`。需要确认时只在用户已批准相应情况后使用 `--yes`。归档期间保持相关路径独占。交付因范围外未提交改动受阻时，只单独提交可确认属于本 Change 的实现，无关工作留给其所有者；不能区分时停止。

          取消、失败或仅返回既有位置时报告结果并停止。放弃只按实际回执报告留档位置、已知进度及 Exchange 提醒，不进入交付检查、提交、合并或清理。
        acceptanceCases: []
      - name: 限定 Closure 制品处理范围
        body: |-
          新交付成功后，Archive Role SHALL 依据实际差异、归档位置与回执列出的本次移动记录（JSON 为 `data.movedRecords`） 单独提交模型同步、Change 与移动的 Record，包含被跟踪的活动路径删除。保留无关暂存和工作区改动，归属不明时停止。不保存 Record 正文基准或独立克隆比对，不查已删除或改名 Record 的历史绑定，其处置由移动、改名或删除者负责。

          提交说明遵循 `git.commitGuide`，取材于本次实际内容、提案和必要的设计。逐文件指导下归档目录与模型同步各列一项；指导不列文件时不额外生成清单，不复述整个基线以来的实现。没有可读指导时按常规简述。提交失败报告“已归档、未提交”，保留归档，不重跑归档或合并。提交成功后按回执中的 `archive.after` 和实际提交继续，报告执行结果。

          交付摘要说明 Change、schema、归档位置、实际整体 Review 状态、模型同步结果，转达 CLI 警告和 Exchange 提醒。区分取得整体评价、用户要求跳过和未取得。只报告有依据的审查与测试事实，不把提交、合并或分支删除归于 CLI。核心模板不设 Archive Commit、Agent Git Follow-up、Merge Strategy 或 Cleanup Responsibility 行；不另行安排归档准备、合并说明或事后 Git 核对。
        acceptanceCases: []
      - name: 不重新判定目标语义
        body: |-
          Archive Role SHALL NOT 重新判定 Change 的目标语义。

          - **Agent 编排已验证 Change**
            - Closure 消费 Semantic Delta
            - Agent 使用既有目标而不改写意图
        acceptanceCases: []
      - name: 不替代 CLI 原子转换
        body: |-
          Archive Role SHALL NOT 手工重做 CLI 提供的原子状态转换。

          - **Closure 需要改变规范状态**
            - CLI 提供对应确定性操作
            - Agent 使用 CLI 而不直接模拟转换
        acceptanceCases: []
      - name: 交付前的知情确认
        body: |-
          Archive Role SHALL 按需取得提交指导，通过 `xirang status --change "<name>" --no-records` 核实适用制品、两组进度与已导入的 Review；有任务文件时核对 Goals、Required Corrections 和子项的实际勾选及原因。已有仍适用的信息可复用。分组目标评价或提前审查不代表已有整体评价。无法核实质量事实时保留原件，说明诊断及无法确认的范围。

          交付前向用户列出未完成的制品、每项待办和已知原因，原因未知时说明未知；同时展示已跳过的工作及其理由，随父项跳过的子项可沿用父项理由。任务清单无效或不可读时，说明问题及无法可靠判断的范围。未取得整体评价且用户未要求跳过时，告知这一情况。说明影响交付的已知风险，若用户尚未针对这些情况批准交付，合并询问是否仍要交付。仅有已授权的跳过时不重复请批；跳过不计作完成或已审查。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下情况 SHALL 区分交付授权、实际进展和独立评价。
        acceptanceCases:
          - name: 同时存在待办和跳过
            body: 已有整体评价，G1 待办，子项“核实导出结果”因环境不可用待办；G2 因用户取消而跳过，R1 待办且原因未知。Agent 列出 G1、子项及已知原因，说明 G2 和跳过理由，列出 R1 并说明原因未知，只针对待办询问是否仍交付。用户拒绝时不归档。若所有待办已解决且无其他缺口，不因 G2 再问。
          - name: 缺少文件与明确无目标
            body: "提案、设计和差量齐全，用户要求跳过独立 Review 并直接交付。无论如何形成，缺任务文件均须告知缺口，取得针对缺口的授权；`## Goals: none` 且无其他缺口时不因此再询问。"
          - name: 仅有分组评价
            body: 两组目标意见均已导入，尚无整体评价，也未要求跳过。即使所有任务已勾选，仍告知未取得整体评价并请用户决定。用户在知情后批准直接交付，回执只证明归档成功，不能报告已经整体审查。
          - name: 已有记录无法读取
            body: 旧版活动质量记录无法解析，用户没有要求跳过整体 Review，也无其他可靠的审查依据。Agent 说明诊断和无法确认的审查情况，询问是否仍要交付。用户明确批准原样封存且其他交付条件均满足，归档保留原始记录，不将未知状态报告为已审查。
          - name: 交付后提交被拒
            body: 正式归档成功，Git 拒绝提交。报告已归档、未提交及原因，保留原归档，未进入合并清理。再查询返回已有路径时，不重新发起归档提交或重放 Hook。
  element:change:
    declaration:
      identity: change
      kind: element
      parent: semantic-objects
      title: Change
      definition: |-
        Change 是经用户授权、以一项或多项改进为目标的项目演进单元。这些改进共同构成一个交付整体。

        Change 由 Change Plan 与 Semantic Delta 组成。Change Plan 表达本次演进的意图、解决方案与落实安排；Semantic Delta 表达本次演进引起的 Semantic Model 变化。
    sections:
      - name: 由 Delta 与 Plan 共同组成
        body: 每个 Change SHALL 以一项或多项改进为交付整体。[Change Plan](element:change-plan) 规定本次要达成的成果和约定的落实要求；[Semantic Delta](element:semantic-delta) 只与当前模型一起确定唯一的 Expected Semantic Model。实施须同时满足两者各自范围内的承诺。
        acceptanceCases: []
      - name: Change Artifacts
        body: Change Artifacts SHALL 仅包括直接承载 Plan 的 `proposal.md`、`design.md`、`tasks.md` 和表达 Semantic Delta 的制品。空差量以 `.delta-noop` 表明已完成，不产生模型操作。只读预览不作为制品。形成依据、质量记录与本地交接资料分别承担决策、独立评价及协作职责，绑定或共同封存不改变这一边界。
        acceptanceCases: []
      - name: 与确认意图一致
        body: Plan 与目标模型 SHALL 共同忠实表达已确认意图。实质冲突意味着 Change 未就绪；依据已确认意图修正不符的一方，依据不足时请用户裁决。不以模型推导规则决定用户意图。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 形成与落实 SHALL 同时检查改进和项目要求。
        acceptanceCases:
          - name: 方向相反
            body: 用户要求版本漂移只告警、不阻断操作。提案与方案准确，Delta 要求阻断，须修正 Delta 后再实施。
          - name: 符合模型但不符合本次决定
            body: 本次约定不引入新依赖。实现满足目标模型但引入了新依赖，实施仍不合格；本次约定本身不限制以后的演进。
  element:change-closure:
    declaration:
      identity: change-closure
      kind: element
      parent: change-realization
      title: Change Closure
      definition: Change Closure 是按用户授权结束活动 Change 的阶段。交付应用通过校验的目标并封存，放弃只留档。本阶段协调正式模型与制品的共同失败处理、独立的本地资料归档和交付后的交接，不代替实施判断或提供历史撤销。
    sections:
      - name: 原样归档 Change 制品
        body: Change Closure SHALL 原样封存活动 Change 和当时仍绑定的活动 Record。只核对移动所需的绑定和路径，不复核记录落实情况；未绑定记录保留活动。封存不创建、重算、校验或覆盖 View 呈现制品，目录内已有文件随目录原样移动。
        acceptanceCases: []
      - name: 收束模式与授权
        body: |-
          Change Closure SHALL 通过同一归档入口响应用户明确授权的交付或放弃。交付前按 [Change 制品边界](element:change) 核对完整性、两组任务及子项、整体 Review 情况。说明不完整的制品、待办与已知原因、合法跳过及其原因，以及既未取得也未经用户要求跳过的整体 Review。清单无效或不可读时说明无法可靠判断。有上述缺口时须在用户知情后取得继续交付的确认；已授权的跳过不需再次批准。未获授权不写模型或移动制品。归档本身不以独立审查或优化为条件。

          交付校验并应用 Delta，封存至 archive 的日期目录。放弃在任意进度下均可选择，只提示可核实的已勾选目标进度，确认后封存至 archive/abandoned 的日期目录，不应用 Delta、不回退实现、不触发合并或清理。需要 CLI 确认时默认不继续，`--yes` 可代替交互但保留提示。
        acceptanceCases: []
      - name: 交付与失败边界
        body: |-
          交付 SHALL 在一次调用内核实 Delta、完整目标和写入基准，应用实际模型差异并完成正式封存。归档范围外的未提交改动阻止交付。预览和交付使用相同的 Section 解释，仅检查本次新增和修改的目标 Section 的正文关键词；保留作者的 Markdown。非法操作在写入前拒绝。尚未建模时只有完整合法的首个目标可建立模型，放弃不创建正式模型目录。

          发生可捕获的正式移动失败时，撤回本次模型写入和移动，保留活动 Change、绑定 Record 和非本次创建的目录。不承诺跨进程恢复。交付或放弃正式封存成功后，在同一次调用内以同一日期和名称在原始工作区独立归档本次 Exchange，报告容量提醒；本地失败保留原件、给出警告，不撤回正式封存。仅查询已有归档不重做收束。

          归档命令不执行 Git 提交。新交付由 Archive Agent 单独提交本次模型同步、Change 与绑定 Record 的归档及活动路径删除，排除无关工作。提交成功后才按实际回执和提交继续合并与清理；失败保留归档并报告已归档、未提交。成功交付后的业务修改须另起 Change，即使恢复旧行为也保留期间其他改动与归档历史，不提供撤销归档命令。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下结果 SHALL 以实际制品和工作区为准。
        acceptanceCases:
          - name: 原件随行
            body: C 含已有旧版呈现文件，绑定 r1，r2 未绑定。交付或放弃后原文件字节不变，不生成其他呈现文件；r1 随 C 封存，r2 仍活动。若 C 原本没有呈现文件，结果也没有。
          - name: 正式封存与本地资料分离
            body: 在实施 worktree 交付。绑定记录移动失败时，模型和本次移动一并撤回，原始工作区的 Exchange 不动。正式封存成功而原始工作区的本地目标已占用时，保留原件和既有目标，报告本地警告，仍可提交交付结果；不等合并后再处理本地资料。
  element:change-formation:
    declaration:
      identity: change-formation
      kind: element
      parent: change-realization
      title: Change Formation
      definition: Change Formation 是 Change Realization 中形成完整 Change 的阶段。它在阶段内完成必要的审查与确认，并产出完整的 Semantic Delta 与 Change Plan；它可以通过 Intent-first Path 或 Implementation-first Path 完成。
    sections:
      - name: 产出完整 Semantic Delta
        body: |-
          Change Formation SHALL 产出完整 Semantic Delta，使目标模型的承诺与已确认意图及适用项目要求相符。在既定范围和方案内合理补全必要细节，超出依据的能力须经用户决定才能写入目标。

          - **目标语义已明确**
            - Formation 完成
            - Delta 完整表达该 Change 的目标语义
        acceptanceCases: []
      - name: 产出适用的完整 Change Plan
        body: |-
          Change Formation SHALL 在两条路径上产出同样完整的 [Change Plan](element:change-plan)，区别在于尚须安排的工作。

          - **Intent-first Formation**
            - 实现尚未发生
            - Plan 包含意图、决策、执行与验证安排

          - **Implementation-first Formation**
            - 实现已经发生
            - Plan 包含完整意图、方案和验证安排，任务文件保留已有处置，工作已完成且没有实施目标时明确无目标
        acceptanceCases: []
      - name: 完成 Formation 审查与确认
        body: |-
          Change Formation SHALL 在本阶段内完成必要审查与确认。

          - **Change 存在未决目标语义**
            - 关键语义尚未确认
            - Formation 不得完成
        acceptanceCases: []
      - name: 选择 Formation Path
        body: |-
          Change Formation SHALL 通过 Intent-first Path 或 Implementation-first Path 完成。

          - **选择形成路径**
            - Agent 判断实现是否已经发生
            - 使用与事实相符的 Formation Path
        acceptanceCases: []
      - name: 形成可进入实现的 Change
        body: |-
          Formation 完成后，完整 Change SHALL 具备进入 Change Implementation 的语义依据，不授予实现权限。Intent-first Path SHALL 在用户明确授权实施且满足 Apply 入口门禁后落实 Change，不要求另行接受完整 Change。

          形成阶段 SHALL 核对各项改进的目标、方案与验证安排和全部适用的模型承诺。实质冲突、依赖的未决决定或必要工作的遗漏阻止就绪。
        acceptanceCases: []
  element:change-implementation:
    declaration:
      identity: change-implementation
      kind: element
      parent: change-realization
      title: Change Implementation
      definition: Change Implementation 是依据完整 Change 落实项目、验证结果并处理发现的阶段。Apply 与 Quality 提供实际实现、独立意见和验证依据，主 Agent 据此判断完成并交接。将目标语义写入正式模型和封存 Change 属于 Change Closure。
    sections:
      - name: 实现并独立验证目标状态
        body: |-
          Change Implementation SHALL 结合当前实现落实约定方案、Change Plan 的本次要求和 Expected Semantic Model 的全部适用承诺。Apply 遵循项目验证要求，核实各项改进及其共同效果，深入检查现实的严重风险与重要回归，工作流从实际入口查到要求的结果，其他保证按风险取证。验证投入不改变实现目标。遇到待决设计问题，优先推动解决，暂停依赖该决定的实施和追加验证，继续不受影响的工作。受审工作先提交，所需测试通过后进行独立 Review。必要证据暂不可得时可以先审，明确缺口并继续补证。已完成且可独立验证的实施目标可按收益提前独立审查，但局部评价不代替对累计结果与集成效果的判断。

          主 Agent SHALL 收齐并核实请求的评价，按整轮调查发现及同机制影响，解决已证实的偏差。整体 Review 处理后可委派 OPT，在保持行为的前提下独立改进、验证并分项提交。修正和累计保留的优化分别依据各自的项目指导、实际影响、风险和证据决定是否独立复审。Quality 按委派保留与提交及范围关联的原始评价、优化交付或确未执行的理由，Git 承载实际修改和恢复。

          主 Agent SHALL 在约定成果及组合效果已有可信依据、计划与模型要求均已满足、实施目标与 Required Corrections 均已完成或经用户明确跳过、已取得至少一次独立整体 Review 或用户明确要求跳过、所有已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时，判断实施完成。OPT 可选。完成后在总结前遵循 `apply.after`，按授权交接。
        acceptanceCases: []
      - name: 不在本阶段更新正式模型
        body: Change Implementation SHALL NOT 将 Semantic Delta 应用于正式 Semantic Model，也 SHALL NOT 关闭 Change。完成实施后，Change 仍为活动状态，直至用户授权的归档成功。
        acceptanceCases: []
  element:change-plan:
    declaration:
      identity: change-plan
      kind: element
      parent: change
      title: Change Plan
      definition: Change Plan 是 Change 中承载本次演进意图、解决方案与落实安排的组成部分。它让用户判断为什么值得改、要改成什么样，并让实施者理解如何改、为何这样改及如何确认成果。
    sections:
      - name: Proposal 说明意图与影响
        body: 完整计划 SHALL 以 [Proposal](element:proposal-document) 说明问题、改进目标、为什么值得在此范围做、预期变化及影响。
        acceptanceCases: []
      - name: Design 记录决策与策略
        body: "[Design](element:design-document) SHALL 说明解决方案、为何值得这样做、关键约束与如何核实每项改进及共同效果。"
        acceptanceCases: []
      - name: Tasks 安排待执行工作
        body: "[Tasks](element:tasks-document) SHALL 按实际工作安排实施目标、完成依据和验证方向，或明确无实施目标，并单独跟踪必要修正。两条形成路径均须具备三份计划制品。用户指定的次序必须保留，否则排列不构成约束。"
        acceptanceCases: []
      - name: 本次演进的约束
        body: 已确定的范围、决策、实施及验证要求 SHALL 约束本次落实。背景、理由、备选或建议不自动产生实施义务。计划不参与目标模型推导；须持续成立的规范由目标模型完整表达。Decision Record 可用于核对，但不代替计划中遗漏的要求。
        acceptanceCases: []
  element:change-realization:
    declaration:
      identity: change-realization
      kind: element
      parent: realization-process
      title: Change Realization
      definition: Change Realization 是形成、落实并结束单次 Change 的过程。它通过形成和实现推进目标交付，以归档完成模型应用与收束；也允许用户在不继续推进时封存活动 Change，而不把未交付意图写入正式模型。
    sections:
      - name: 按形成、实现、收束推进
        body: Change Realization SHALL 按实际形成路径组织 Change，通常经实现与质量评估后由一次归档应用 Semantic Delta 并封存。用户也可在知悉未完成工作与审查情况后明确要求直接交付，或在任意阶段明确选择放弃，仅封存活动 Change。实施完成不授予归档权限，归档结果不证明实施或验证完成。
        acceptanceCases: []
      - name: 保持实现与模型一致
        body: 实现与验证 SHALL 以 [Change Plan](element:change-plan) 的本次要求和 Expected Semantic Model 的适用承诺为依据，核实改进及组合效果，已证实的偏差须通过修正实现或修订 Change 解决。交付只将通过模型校验的目标写入正式模型；放弃不改变正式模型，不回退已有实现。
        acceptanceCases: []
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
  element:collaboration-structure:
    declaration:
      identity: collaboration-structure
      kind: perspective
      parent: realization
      title: 协作结构
      definition: 协作结构是从协作角度组织 Realization 的 Perspective。它区分承担工作与决策的 Participants、维护意图与依据的 Decision Recording、提供操作的 Interaction Surfaces、注入知识的 Extensions 和存放本地交接资料的 Agent Exchange。落实工作的阶段与顺序由推进过程表达。
    sections:
      - name: 协作结构维度组织
        body: |-
          协作结构 SHALL 明确 Participants 的授权、判断与编排职责，Interaction Surfaces 的配置、呈现与确定性操作，以及 Extensions 在框架登记点提供的阶段知识。Agent Exchange 为同一 Change 的委派、交付与证据提供独立于 Git 的本地空间，实施及审查检出共享原始工作区的资料，收束后保留本地历史。

          [Decision Recording](element:design-record) 在多个阶段之间维持当前意图与确认依据。主体、决策记录机制、界面、扩展与交接资料各自完整描述其职责和边界。工作身份可表达所承担活动的相关语义。协作结构和推进过程允许跨维度覆盖，双方均独立表达自身承诺。
        acceptanceCases: []
  element:confirmed-design-record:
    declaration:
      identity: confirmed-design-record
      kind: element
      parent: design-record
      title: Decision Record
      definition: Decision Record 是 [Decision Recording](element:design-record) 维护的独立决策依据。它以条目、已确认结构及相关模型基准表达当前意图、决定、依据与范围，支持脱离会话形成和核对 Change 或 Candidate，不是执行计划或差量。
    sections:
      - name: 以条目与结构两部分表达确认内容
        body: |-
          记录 SHALL 包含条目与结构两部分。每条条目具有稳定 identity、nature（normative 或 informative）、decision（pending、accepted 或 excluded）及自由文本 content，可用多行文本保留条件、例外、具体例子和必要依据，不设 examples、counterexamples、timing 等固定细节子字段。nature 表达内容性质，decision 表达决策状态，不等同于用户亲自确认：可推导默认值已附依据呈现、用户回复时未反对的，允许标为 accepted，content 必须标明“Agent 推导、用户未反对”。尚未呈现或用户尚未回复的推导不因此成为 accepted。除这一例外，采纳或排除由用户决定。nature 与 decision 相互独立；有条目不等于已确认，更不等于实现义务。

          结构部分按 Semantic Model 的形状，以语义 identity 表达 Element Declarations、Relationships、Element Kinds、Relationship Kinds；Relationship 使用 source、kind、target。纳入结构部分即表示用户已确认该对象及出现的字段，只保存已确认结构目标。未确认方案留在 pending 自由文本中，不要求先结构化，不引入第二套 identity，也不要求完整目标模型。Build 与 Change 形成共享格式，使用独立实例。

          - 只确认一个行为条件即可保存 accepted 条目，不要求先补全 hierarchy。
          - 待确认 Element parent 记入 pending 自由文本；用户确认后才纳入结构部分。
          - informative 实验依据不因实验成功成为 accepted normative 设计。

          采纳后约束项目或某次 Change 的要求 SHALL 用 `normative`，背景、理由及证据用 `informative`。在 `content` 中写清适用范围，同一条目可同时含本次演进与长期要求。
        acceptanceCases: []
      - name: 结构部分表达目标状态
        body: |-
          结构部分的每个对象 SHALL 表达用户确认后的目标状态；删除 SHALL 以 `removed: true` 显式标出。未出现在结构部分的对象只表示尚未确认，SHALL NOT 解释为删除。记录 SHALL NOT 保存 ADDED / MODIFIED / REMOVED 操作；新增或修改由 CLI 对照当前模型推导并报告，编译时再生成带 operation 的 Delta。Element Declaration MAY 只含已确认的字段；后续字段确定时若需修改已确认字段，SHALL 经用户裁决。

          - **未提及不等于删除**

            - 记录结构部分只含 Element A，而当前模型还有 Element B
            - B 视为尚未确认，不生成删除。

          - **显式删除**

            - 用户确认删除 Element C
            - 结构部分以 identity C 加 `removed: true` 表达，编译为 REMOVED Delta 条目。

          - **部分确认的 Declaration**

            - 用户只确认 Element D 的 parent 与 kind，definition 未定
            - 记录只含这两个字段；之后 definition 确定时发现 parent 需调整，经用户裁决后修改，并标为修改已确认字段。

          - **模型变化后重新推导**

            - 记录对象时当前模型不含该对象，之后另一 Change 已加入同一对象
            - CLI 按新模型重新推导为修改或一致，不保留过时的操作标签。
        acceptanceCases: []
      - name: 保持稳定身份与最新状态
        body: |-
          Record SHALL 以文件名称作为唯一标识符，条目与结构对象保留各自稳定语义 identity。格式修复 SHALL 保留原有绑定、用户确认、决策状态与相关模型基准，不是重新确认或刷新基准；不可核实的内容由用户裁定。记录 SHALL 表达最新设计与决策状态，局部更新保留无关内容，不累积相互冲突的对话版本，不要求 revision history 或整体 readiness，不引入记录或条目修订号。

          重命名后使用新文件名，未变条目身份不变。获用户允许修订已采纳条目时保存最新内容，不并列保留冲突版本，也不通过降为 pending 绕过确认。
        acceptanceCases: []
      - name: 保存相关 Semantic Model 基准快照
        body: |-
          记录 SHALL 保存相关 Semantic Model 的内容基准，以区分捕获时没有语义内容、已有语义内容及之后的相关变化。相关语义身份包括结构部分的对象及显式关联的 identity，SHALL NOT 以自然语言猜测完整依赖范围；CLI 比较能确定的上下文变化，其结果不是语义覆盖证明。

          - **首次 Build 或 Change 无正式模型**

            - 已初始化工作区内，首个 Change 或 Build 尚无 formal model
            - 基准记录为空，允许保存已确认设计；安全空目录的增减不构成语义变化。

          - **模型损坏不等于缺失**

            - formal source 存在但解析或校验失败
            - 返回错误，不以不存在的基准继续写入。

          - **上下文变化可见**

            - 记录捕获后关联的模型上下文发生变化
            - 报告变化与可用差异，消费者重查相关结论，不宣称自动判断语义冲突。
        acceptanceCases: []
      - name: 仅作为形成来源与历史记录
        body: 记录 SHALL 为 Build 或 Propose 提供形成、修订与核对依据，不属于 Change Artifacts，也不替代遗漏的计划或规范。Change 的绑定记录可用于核对已确认结构，目标语义仅由 Semantic Model 与 Semantic Delta 决定。归档后的记录只作形成历史。Build 来源快照按原名和原始字节绑定审阅版本并进入 Build history，不进入正式模型。
        acceptanceCases: []
      - name: 按 Change 绑定并随归档封存
        body: |-
          Change-context Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定由 Propose 在开始处理目标 Change 时建立；Snack 不绑定 Record。绑定只确定归属，不表示接受或封存；绑定后 Record 仍是活动记录，Explore、Propose 可按确认规则继续更新，阶段切换不改变绑定或活动状态。除非用户明确授权通过 `record discard` 丢弃，绑定的 Record SHALL 保持活动直至其 Change 归档。丢弃会从活动集合移除该 Record，使其不再属于任何 Change，不形成归档副本。交付和放弃均随 Change 原样封存当时仍绑定且活动的 Record，不解绑或放回活动记录。Build Record 不绑定 Change；Build 将其原样复制为 Candidate 来源快照，活动 Record 仅在 Candidate 成功提升且其字节与已审快照完全一致时清理，提升失败或活动 Record 在复制后发生变化时保留。

          - **一个 Change 绑定两份记录**

            - Change C 先后绑定 r1 与 r2
            - 两份均属于 C；之后用户回到 Explore 修改 r1，r1 仍绑定 C 且保持活动。

          - **放弃时直接封存**

            - 绑定 r1 的 Change C 以 `--abandon` 归档
            - r1 随 C 原样封存，不再出现在活动记录中；之后重做需新建 Record。

          - **显式丢弃已绑定记录**

            - 用户明确授权丢弃已绑定的 r1，`record discard` 成功
            - r1 不再是活动记录或 C 的绑定记录；之后归档 C 不创建 r1 的归档副本。

          - **Build 复制后又修改**

            - Build 已复制 Record b 为 Candidate 来源快照，用户随后又修订 b
            - 提升成功后 b 与快照字节不同，b 保留为活动记录。
        acceptanceCases: []
  element:delivery-validation:
    declaration:
      identity: delivery-validation
      kind: capability-specification
      parent: realization-process
      title: Delivery Validation
      definition: Delivery Validation 是息壤仓库自身的交付验证能力。它界定版本化 Nix 包和开发环境、根测试套件的执行和结果判定、跨平台验证工作流及相应声明的一致性，供贡献者判定当前版本的交付依据；不定义使用息壤的其他项目如何组织验证。
    sections:
      - name: 版本化 Nix 交付面
        body: Nix flake SHALL 为 package 和默认开发 shell 提供固定的 Node.js 与 pnpm 工具链，从锁定的 pnpm dependency closure 构建当前 `package.json` 版本。
        acceptanceCases: []
      - name: 跨平台 GitHub 验证
        body: pull request 或 main 分支 push 触发的 GitHub workflow SHALL 在 Linux、macOS、Windows 各自以固定的 Node.js 与 pnpm 版本运行 root install、lint、build、tests、browser tests，以及 vendored install、typecheck、tests、build。
        acceptanceCases: []
      - name: 交付声明跟随可执行配置
        body: 交付文档与契约 SHALL 只描述版本化 flake、测试入口和工作流实际提供的包、任务、命令、平台和工具版本；配置增删或改变这些内容时在同一 Change 内调和对应声明。
        acceptanceCases: []
      - name: Scope and Non-goals
        body: 本仓库 SHALL 提供与当前源码一致的根 Vitest 全量和定向验证，以及独立的适配器验证。浏览器和 vendored LikeC4 有各自的验证入口；根套件仍覆盖本项目的 View 运行时与 LikeC4 集成。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          #### 选择功能范围

          根套件 SHALL 以实际发现的测试文件为准，每个默认文件按主要行为恰属一个功能组，跨层文件不重复分配。Windows、macOS 和 Linux 按平台路径定位，项目根相对位置相同的文件具有相同归属。功能组与资源档位相互独立。

          | 组名 | 主要职责 |
          |---|---|
          | `semantic-model` | 模型、解析、校验与语义差异 |
          | `change-lifecycle` | Candidate、Delta、通用写回、Record、Archive、Quality、Exchange 与工作区流程 |
          | `project-tooling` | 项目配置、安装更新、hooks 与工具同步 |
          | `architecture-view` | 架构查询、LikeC4 集成与 View 运行时 |
          | `agent-work-surface` | 模板、skills、提示词与 UI |
          | `cli-and-utilities` | CLI 入口与输出、补全及通用工具 |

          `pnpm test` 默认覆盖全部六组，包括编辑器无关的写回机制和真实 CLI 管道，不探测或启动 Neovim。`pnpm test:group <group...>` 对一个或多个组取并集去重。保留 Vitest 文件和测试名筛选，以及 `pnpm exec vitest run`、watch、UI、coverage 与 LikeC4 专用入口的独立用途。`pnpm test:nvim` 只选择 Neovim 适配器，显式验证一次实际 headless `:write` 路径。Windows 专项选择同时保留通用协议和适配器验证。

          #### 准备当前产物

          全量和依赖编译产物的选择 SHALL 在任何消费者启动前，按当前源码一次完成完整核心类型检查、编译及所需修复模板准备。两档共享当次结果，包括间接读取修复模板的源码入口。准备不依赖某个测试先执行，不再重复等价的类型检查，不为此重建 LikeC4。纯源码定向选择无需为无关入口编译。

          #### 资源与结果

          每个默认文件 SHALL 按实际资源行为分至一档。纯逻辑和少量局部文件操作归轻档；额外 CLI、Git、嵌套 Vitest、实际 LikeC4、密集安装发布与文件操作、监听恢复等重负载归重档。以文件为单位保持 forks 隔离，测试与 hook 超时各 30 秒，teardown 超时 3 秒。

          按选择先轻后重，两个档位不并行。可用逻辑 CPU 数为 C 时，默认 worker 上限分别为 `max(1, min(C, 8))` 和 `max(1, min(C, 4))`，显式正整数 `VITEST_MAX_WORKERS` 覆盖两档。全量成功要求完整选择、准备成功和两档均通过；定向结果只证明选中范围。平台或能力所限的跳过须与通过区分。

          开发中按受影响功能组验证，跨组契约覆盖全部相关组，完整改动集进行一次全量验证。判断套件性能改善时，SHALL 在隔离环境以优化起点同条件全量作对照，比较命令启动到退出的墙钟，包含命令内准备与调度；说明版本、环境、范围变化和跳过，结合进程树同时内存、CPU 与文件系统竞争、稳定性及有效覆盖判断。只有改善明确且必要验证未削弱或移出计时才能判为提速。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          根套件 SHALL 明确区分合法定向子集、选择错误和执行失败：

          - 组选择缺名、含未知组、筛选后总集为空、默认文件遗漏或多重归属、缺失或冲突的资源归类均失败，新增文件不能静默漏跑。定向结果仅一档非空时跳过空档。
          - 缺失或过期产物须按当前输入准备；类型检查、编译或模板准备失败即阻断消费，不使用旧输出。任一应跑档失败或异常终止均不得返回成功，已有成功结果和退出清理不能掩盖失败。
          - 性能差异与环境、准备条件差异或运行波动不可区分时，结论为证据不足。单个进程的最高内存不代表同时占用，不以固定秒数或跨机器统一内存值代替比较。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下情形 SHALL 能区分完整覆盖、合法定向执行与无效结果。
        acceptanceCases:
          - name: 跨组与单档
            body: 同时选择 `change-lifecycle project-tooling change-lifecycle` 时，每个入选文件只执行一次，其余组不执行。再用文件或名称筛选只命中轻档，轻档通过即可判该次定向成功。组列表含未知名或两档均无匹配时失败。
          - name: 路径、隔离与覆盖值
            body: Windows 上 `test\core\expected-model-writeback.test.ts` 与 POSIX 上对应位置均归 `change-lifecycle`。16 个可用逻辑 CPU 时两档上限依次为 8、4，2 个时均为 2，1 个时均为 1。16 个时显式设为 2 或 1，两档均采用指定值。轻档通过、重档异常终止，全量失败。
          - name: 新文件未被选中
            body: 新发现的默认文件没有主组，或同时进入两个主组，即使已选文件均通过，全量也失败并指出该文件。重复指定同一组不构成重复归属。
          - name: 旧构建与缺失模板
            body: 旧 CLI 可运行但源码已有类型错误，依赖该 CLI 的单组和全量均失败，不得用旧 CLI 得到通过结果。修正后，删除编译产物并修改修复模板再启动，首个消费者即使用当前输入生成的结果，两档不彼此改写。
          - name: 编辑器可选
            body: 没有 Neovim 的环境仍能完成默认通用 stdin 成功和失败验证。显式选择适配器时，通过 Neovim 的 `:write` 保存受支持的修改并能重读；只跑通用协议不证明这一结果。
  element:design-exploration:
    declaration:
      identity: design-exploration
      kind: element
      parent: explore
      title: Design Exploration
      definition: Design Exploration 在 Explore 中借助模型与项目证据推进设计判断、方案比较和用户确认。独立探索组织完整设计并交付会话内 Summary，返回探索解决已识别的设计问题及其影响。
    sections:
      - name: 处理确定性影响
        body: |-
          Design Exploration SHALL 将 CLI 返回的格式、版本与显式上下文变化纳入设计复核；CLI 可提供确定性影响线索，但不能据此断言自然语言设计无冲突或完整。

          - **上下文变化后复核设计**

            - 记录关联的正式模型上下文发生变化
            - 重查相关设计和授权，区分预期模型演进与未解决矛盾，而非直接丢弃记录或接受新状态。
        acceptanceCases: []
      - name: 确认适用设计
        body: |-
          Agent SHALL 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口 SHALL 按共享决策分级处理：项目证据或实验能得出的事实先查证或实验，仍不清楚才询问；能从用户已表达的偏好和要求（含最初请求）、已确认约束或常见做法明确得出的默认值由 Agent 自定，并在下一次回复中连同依据呈现，可批量呈现；需要用户裁决的事项说明当前理解和疑点并给出推荐，一次一问并等待。用户已表达的内容不重复询问，不采用固定问卷。

          Design Exploration SHALL 主动发现需要用户选择的决策点，通过一次一问、方案比较与适用 section confirmation，确认行为、Element Contracts、Authored Views、implementation approach、data flow、technology、testing、risks 及其他必要设计维度。结合项目性质、既有实践、技术约束与失败后果，将适用项目要求（包括宽泛的质量目标）具体化为相称的保障方案、可观察结果与验证方式。主动提出影响预期行为的异常结果、边界与竞争事件，包括适用的时间起点或容差。能合理确定的细节按依据补全；实质取舍及依据之外的保障说明后果、给出推荐及理由并等待用户裁决。推荐与未选方案不得当作已确认决定。关键条件、动作与可观察验收结果 SHALL 随设计确认，不能仅确认测试工具或技术方案名称；完整 Sections、Acceptance Cases 与 tasks 留给 Propose 文档化。

          - **多个实现方案符合目标语义**

            - 多个方案具有不同权衡
            - Design Exploration 比较方案并请求用户选择

          需要实践求证的可行性问题 SHALL 交 Experimenter 设计并执行实验，在 Explore 内取得结果再确认相关方案；需要反复尝试或会产生大量输出的实验必须委托，主 Agent 只取回结论与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。实验事实与用户决策分开记录。

          Agent SHALL 在推荐或采纳方案前，独立判断方案的可行性及能否在约束下达成预期结果，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。SHALL 区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          在判断具体路线之前 SHALL 先评估改变本身的价值与适当范围。区分问题成立、改进值得、路线可行有效且成本合理三种判断。关键依据变化时重新评估并说明理由，明确的情形无需固定问卷或额外批准。
        acceptanceCases: []
      - name: 形成不持久化的 Design Summary
        body: |-
          独立探索的适用设计已确认、必要可行性实验完成后，Design Exploration SHALL 形成 conversation-only Design Summary 供 Propose 使用。存在记录时先完整重载当前设计及状态，检查内部冲突、与拟议设计的冲突及影响当前目标的 pending 问题，先由用户裁决。用户确认即授权相应记录更新，无需额外写入授权；保存后核对差异与受影响设计。

          - 冲突或影响当前目标的未决决策未解决：不输出可交接 Summary。
          - 用户裁决修订后：按裁决更新，重查受影响结论再输出。
          - Summary 后记录变化：相关结论失效，重查后才能交接。

          返回探索 SHALL 按实际疑问复核受影响设计，用户确认后及时记录。必要可行性结论、条件、边界和验收结果已确定且相关冲突已解决时即可交回，无需独立 Summary。
        acceptanceCases: []
      - name: 设计自查与忠实交接
        body: |-
          Design Exploration SHALL 在交接前用适用的边界或竞争事件序列检查机制、不变量、时序和失败行为。已确认设计能确定答案的表达或推导错误 SHALL 由 Agent 修正；需要新增或改变决策时 SHALL 按共享决策分级处理，属于用户裁决的询问用户。影响当前目标的未决决策 SHALL 阻塞可交接声明；延后或排除范围 SHALL 经用户确认，不能把当前必需行为静默推给 Propose。

          Design Summary SHALL 保留已确认行为、范围、决策及理由，包含适用条件、数值、例外、时序和关键验收结果；推荐、未选方案、未决事项与用户明确排除的范围 SHALL 保持可区分。有记录时引用当前文件名，不重复记录全文，不携带内容指纹。记录内容变化时重新读取当前依据并复核受影响的设计。Summary 保持会话内，不新增永久决策台账。Propose 仍可在文档化时发现新缺口。
        acceptanceCases: []
      - name: 使用完整当前确认记录
        body: |-
          Design Exploration SHALL 在开始、恢复和准备输出 Summary 时读取存在的完整当前记录，联合 Semantic Model、项目证据与实验结果使用当前设计，区分 pending、accepted 与 excluded；只将已采纳规范内容作为确认依据，不得仅依赖最近对话或记录摘要。无记录时 SHALL 直接按通常流程探索。

          - **恢复已有记录的探索**

            - 已有记录而对话中仅剩部分上下文
            - 通过 CLI 读取完整当前记录后继续，保留未出现在最近对话中的确认。

          - **没有记录时正常继续**

            - 记录不存在
            - 基于模型与项目证据自审设计，不要求建立空记录。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 设计讨论 SHALL 把适用的抽象要求落到具体风险、方案和可观察结果，区分既有要求与待选能力。
        acceptanceCases:
          - name: 高可靠性项目中的保存
            body: 项目要求“本项目对可靠性有很高的要求。”用户讨论保存功能时没有重述。无论该要求来自本环节适用的 Hook 还是其他适用项目依据，Agent 都主动分析可能的数据损失、失败后保留的状态和相称的保护与验证方式，明确如何观察保存成功与失败的结果。仅凭这句要求不能断定必须支持跨进程崩溃恢复；认为值得提供时说明取舍，请用户决定。
  element:design-record:
    declaration:
      identity: design-record
      kind: element
      parent: collaboration-structure
      title: Decision Recording
      definition: Decision Recording 是在模型构建和项目演进中共同维护意图、决定、理由与适用范围的协作机制。它以独立的 Decision Record 传递确认依据，区别于作出设计选择、划分模型层级及编写最终制品。
    sections:
      - name: 确认即记录
        body: |-
          Explore 与 Propose 中的 Agent MAY 主动新增、维护待确认问题、假设和建议，明确标为 pending，避免遗忘后续提问。只有用户决定才能将设计标为 accepted 或 excluded，唯一例外是 Agent 已呈现的可推导默认值（共享决策分级第 2 类）：用户回复时未对其提出异议即可记为 accepted，条目内容 SHALL 标明它是 Agent 推导、用户未反对，SHALL NOT 写成用户确认。实验成功只构成事实依据，不代表用户采纳。已采纳或已排除内容的实质修改、删除、状态改变及已确认结构字段修改 SHALL 先获用户允许；不得先降为 pending 再自行改写。

          用户确认即授权记录该部分内容。Build、Explore、Propose SHALL 随确认通过 CLI 局部写入。Apply 取得的裁决交给 Propose 记录，同轮 Review 裁决统一处理，不再请求持久化确认，不在写入前展示完整拟保存内容。首次出现需保存的设计内容时可建立非空记录，空列表不构成确认内容免记的依据。写入后只报告本次写入的内容要点与决策状态变化；修改已确认内容须单独标出，不重贴未变化内容。无结果的成功更新以退出码确认，必要时显式请求差异；不要求 CLI 回传机械计数，不向用户播报这些计数。冲突先说明影响并由用户裁决，不默认以最新陈述覆盖先前确认。

          - 例如：已有 18 条，新增 1 条、修改 1 条后只报告新增与修改的内容要点，不重贴其余 17 条，也不播报“共 19 条”等机械计数。
          - Agent 推荐尚未获用户选择：可记 pending，不得记 accepted；实验验证推荐可行后仍不自动改为 accepted。
          - Agent 在回复中附依据呈现“同时只开一个验证窗口”的推导，用户回答同一回复中的另一个问题而未反对：可记 accepted，内容写明“Agent 推导、用户未反对”，不写“用户确认”；用户之后推翻时按新意见修订。
          - 用户新陈述与既有确认矛盾：先裁决，再按裁决局部更新。
        acceptanceCases: []
      - name: 条目写入标准
        body: |-
          [Decision Record](element:confirmed-design-record) SHALL 让未参加对话的读者理解用户意图、决定、依据和每项决定的适用范围。待确认条目保留问题、假设或建议；重要的价值判断、方案取舍和实施约束随决定传递，保留条件、数值、例外、时序及原样正反例。用户明确要求保留的材料优先保存，不以 Agent 的重要性判断省略。理由与实验事实以 informative 保存，不升格为规范义务；已排除方案仅保留必要内容与理由。

          已确认的组件结构 SHALL 写入结构部分，未确认结构方案先以 pending 条目的自由文本表达，不提前结构化，不混入未确认字段。

          - 用户以“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行（缺少 C）”对齐规则：同时保留规则与例子原文，不能只记概括。
          - 用户确认新增 Element、parent 与 kind：写入结构部分；尚未确认的候选 parent 只记 pending。
          - 实验测得某方案可行：记录实验依据，方案是否采纳仍由用户决定。
        acceptanceCases: []
      - name: 保持依赖设计一致
        body: |-
          Decision Record 变化时，使用方 SHALL 标识受影响的设计、Summary 与语义判断，要求消费者重载并重新检查；未受影响内容保持不变，不得复用已经失效的确认。

          - **记录修订使结论失效**

            - 一个已确认条件或结构位置被修订
            - 依赖旧条目的设计、Summary 与语义判断不再视为有效，重新核对后才能继续交接。
        acceptanceCases: []
      - name: 在交接前落定记录决策
        body: |-
          Decision Recording SHALL 在形成过程交接前落定恰好一个记录决策：已持久化记录、用户明确授予的豁免、或本次确认不含 normative 内容的声明。交接前 SHALL 对照确认对话检查各规范性确认均已记录或明确豁免；已有部分记录不覆盖后续遗漏的确认，缺失时先补录。存在 normative 确认而三者皆缺时 SHALL 停止交接。豁免 SHALL 由用户授予并将其理由记录于 Design Summary（Explore）或 `build.md`（Build）与 provenance。SHALL NOT 以静默跳过代替任何一态，SHALL NOT 为满足决策而创建空记录，并在后续新增 normative 确认时重新开启已豁免的决策。

          - **有规范确认却未落定决策**

            - 已确认设计含至少一条 normative 确认，且既无记录也无豁免
            - 停止交接并先补录；用户拒绝记录时记录其豁免与理由
            - 不创建空记录，也不以无记录继续

          - **用户授予豁免**

            - 用户明确表示本次不建立记录
            - 记录该豁免及其理由，进入 Design Summary 或 `build.md` 与 provenance 并可被下游验证
            - 后续新增 normative 确认时重新开启记录决策

          - **本次无规范内容**

            - 已确认设计仅含说明性材料、备选讨论或未被选用的建议
            - 显式声明本次无 normative 内容，不要求建立记录
        acceptanceCases: []
      - name: 按写作规则编译细节
        body: |-
          消费者 SHALL 只把适用且已采纳的规范要求编成承诺。针对本次演进的目标、方案、实施和验证要求在 Change Plan 中完整表达；持续要求直接核对 Expected Semantic Model。Build 对照完整 Candidate。每项要求在所属位置保留确认的条件、数值、时序与例外。用于讨论的例子和确认的验收场景分开；持续有效的规范场景原样或等价具体地写成 `Key Acceptance Cases` 中的案例。结构对象按身份编入相应目标，已有语义一致时无需差量。

          Propose 与 Build SHALL 直接对照适用的完整确认依据与实际成文结果。影响目标的 pending 问题先解决，不适用或无影响项说明理由；结构通过不代替语义核对，无需逐细节提交位置或摘录。
        acceptanceCases: []
      - name: 载入记录时同步当前设计依据
        body: |-
          Build、Explore 与 Propose 的 Agent SHALL 经 CLI 操作 Record。首次接手、上下文丢失与交接前 SHALL 完整读取当前记录；已掌握且未发生相关变化的依据可以复用，普通局部补读 SHALL 按条目选择，不固定执行 show/status/validate 三连。需要判断 drift、结构有效性或恢复失效结论时 SHALL 执行对应检查，不以减少调用跳过适用门禁。

          新对话首次完整载入，或缺少已展示且仍有效的基线时，Agent SHALL 以自然语言概述全部已确认内容与待决问题；不播报文件名、hash、成功状态或机械计数。同一对话的普通读取不重复展示全量基线；写入后只报告本次内容要点和决策状态变化，修改已确认内容单独标出。

          发现无效内容或相关 drift 时 SHALL 说明诊断并调和受影响结论，不复用失效依据。操作提示词 SHALL 不宣告允许 Agent 直接编辑文件或绕过 CLI。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 编译后的目标 SHALL 保留已确认场景、数值与结果。
        acceptanceCases:
          - name: 具体标签不泛化
            body: 记录确认“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行”，则验收区保留 A、C、ABC、ACD、AB 及各自结果，只写“一个事件覆盖全部当前标签，另一个只覆盖部分标签”不足以覆盖该场景。
          - name: 默认上限不泛化
            body: 记录确认每路候选上限 K 可配置、默认 32，则目标机制写明默认值 32，而不是“存在一个可配置上限”。
          - name: 适用范围不同
            body: “本次改造不得引入新的第三方依赖”和“项目不得引入新的第三方依赖”都可为 accepted normative。前者落实到本次方案，后者须在目标模型中成立；后者已由当前模型完整表达时无需另写差量。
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
  element:explore:
    declaration:
      identity: explore
      kind: element
      parent: intent-first-path
      title: Explore
      definition: Explore 是 Intent-first Path 中基于 Semantic Model 与项目证据澄清意图、范围、影响和设计的活动。它随用户确认维护中间设计，独立探索交付 Design Summary，受已有设计问题触发时交付该问题及相关决定的解决结果，不编写完整 Change 或实现项目。
    sections:
      - name: 识别语义影响面
        body: |-
          Explore SHALL 结合 Semantic Model 的 Elements、Relationships、Element Contracts 与授权项目证据识别影响面。普通探索 SHALL 按明确问题渐进读取：先用 `arch search --limit` 定位候选，再用层级或影响 projection 缩小范围，再查询选定 identity 的完整 Declaration，只有需要判断完整规范语义时才查询完整 Contract。Explore 不得自动读取影响分析返回的全部 Elements Contracts。

          - **逐步确定语义范围**

            - 用户意图涉及尚未定位的模型概念
            - Explore 按 `arch search`、`arch outline`/`arch impact`、`arch query`、`arch query --contract` 顺序按需展开
            - 每次扩大读取都回答一个明确的设计问题

          - **保留完整语义读取**

            - 选定 Element 的 Definition 或 Contract 影响判断
            - Explore 查询该 stable identity 的完整语义
            - 未加载的 Definition、impact identity、旧摘要或实现证据不得代替该读取

          - **全局恢复有明确触发条件**

            - 整体模型理解已丢失、上下文压缩或需要全局结构诊断
            - Explore 使用 `arch outline` 显式展开所需结构，必要时使用无 Contract 的完整 `arch snapshot`
            - snapshot 不是普通探索的默认入口

          在已初始化但没有语义内容的工作区，首次 Explore SHALL 接受普通模型查询返回的有效空结果，基于用户意图与授权项目证据识别拟建范围，按确认即记录，不要求先 Build。正式模型存在但无效时不得以空基准记录确认。
        acceptanceCases: []
      - name: 一次一问并比较方案
        body: |-
          Explore SHALL 结合本次意图与适用项目要求完善设计，即使用户未重述既有要求。把抽象质量目标展开为相称的保障方案与可观察结果，主动识别影响行为的失败、边界、竞争事件与实现取舍，按共享决策分级处理。需要用户裁决的决策通过一次一问与方案比较推进，并由用户确认选择；Agent SHALL 给出推荐与可观察后果，不将推荐当作确认。可推导默认值由 Agent 自定，并在下一次回复中附依据呈现；事实先查证或实验。适用的关键验收结果随设计确认，完整制品留给 Propose。

          - **存在多个合理方案**

            - 不同方案具有不同权衡
            - Explore 比较方案并一次请求一个用户决策

          Agent SHALL 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口 SHALL 按上述决策分级澄清；询问时说明当前理解和疑点。用户已表达的偏好和要求（含最初请求）不重复询问，不采用固定问卷。

          Agent SHALL 在推荐或采纳方案前，独立判断方案的可行性及能否在约束下达成预期结果，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。SHALL 区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。
        acceptanceCases: []
      - name: 分段确认复杂变更设计
        body: |-
          对复杂变更，Explore SHALL 分段确认适用的行为、Element Contracts、Authored Views、implementation approach、data flow、technology、testing 与 risks。

          - **变更跨越多个设计维度**

            - 单次确认不足以审查设计
            - Explore 逐段呈现并确认适用维度
        acceptanceCases: []
      - name: 确认窄变更最低设计集
        body: |-
          独立探索窄变更时，Explore SHALL 至少确认 problem、impact scope、approach 与 verification method。

          - **变更范围有限**

            - 完整复杂设计分段不适用
            - Explore 仍确认最低设计集
        acceptanceCases: []
      - name: 不形成完整 Change
        body: |-
          Explore SHALL 通过 [Decision Recording](element:design-record) 随确认记录适用范围和依据，完善设计，不提前展开完整 Change 草稿；整体设计接近完成后，由 Propose 组织并编写实际草稿。探索中后续发现可以使此前设计修订，记录按当前状态更新，避免每次反复都重写完整制品。Explore SHALL NOT 实现正式 Change。

          - 先确定的条件因后续发现改变：取得必要用户裁决后更新中间记录，未进入 Propose 时不展开完整 Delta、Plan。
        acceptanceCases: []
      - name: 澄清 Element Definition 影响
        body: |-
          Explore SHALL 在概念身份或范围变化时，澄清影响目标、范围或方案的重要选择，并在 Design Summary 中保留已确认的边界与 Definitions。Propose MAY 基于这些依据完成局部模型组织和完整目标 Definition；Explore 不以预先完成全部目标层级作为交接条件。

          用户确认的 Declaration 字段 SHALL 通过 Decision Recording 记录到结构部分，允许只含已确认字段；未确认字段不得标为已确认。仅改变规范行为时 SHALL NOT 制造 Declaration 变化。

          - **已确认意图足以支持组织**：目标、范围与方案已明确，尚需决定局部层级表达；Explore 可以交付已确认依据，由 Propose 完成具体组织。
          - **实质边界未决**：不同概念边界会改变目标、范围或方案；Explore 先取得用户选择，不把待裁决问题当作普通成文细节。
          - **部分确认的 Declaration**：用户已确认 parent 与 kind，definition 仍在讨论；立即记录已确认字段，后续按实际确认补充。
        acceptanceCases: []
      - name: 形成不持久化的 Design Summary
        body: |-
          独立 Explore SHALL 在适用设计确认并完成边界、竞争与一致性自查后输出 conversation-only Design Summary。Summary SHALL 保留已确认决策的条件、数值、例外、时序和关键验收结果，区分推荐、未决事项与用户确认的排除范围；影响当前目标且需要用户裁决的未决决策 SHALL 阻塞交接，Agent 不自行延期；可由 Propose 依据已确认意图和建模规则完成的局部模型组织不构成此类缺口。输出前 SHALL 对照已确认对话确认所有规范性确认均已记录或明确豁免，已有部分记录不代表后续确认已被覆盖。带记录时，只有完整重载、冲突调和和一致性复核通过后才能输出，并保留该记录的当前文件名供 Propose 发现来源，不带内容指纹。带豁免时 SHALL 交付无记录声明及其理由；本次无 normative 内容时 SHALL 声明该事实。SHALL NOT 创建空记录，也不以省略上述内容代替声明。

          呈现 Design Summary 供审阅后，Explore SHALL 停止，不主动提出开始实现；授权范围越过 Explore 时，依授权告知阶段转变并继续进入下一阶段。

          - **带记录完成 Explore**

            - 当前完整记录与拟议设计无未决冲突且适用设计已确认
            - 输出 Design Summary 并保留可供 Propose 发现来源的记录文件名，不把 Summary 另存为记录。

          - **已同意阶段计划**

            - 用户在 Explore 中明确要求“实施”，授权范围已达 Apply
            - Design Summary 呈现后告知进入 Propose 并继续，不停下等待用户再次调用。
        acceptanceCases: []
      - name: 委托可行性实验
        body: |-
          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委托，主 Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          必要的方案可行性实验 SHALL 在 Explore 完成，为 Propose 奠定设计基础。Explore 向专门 Experimenter 提供待回答问题、约束和决策背景；由 Experimenter 自主设计并执行最小实验，交付方法、结果、分析与限制。Explore 依据证据继续比较方案、请求用户确认，不把实验成功当作方案已获采纳。不得以统一只读能力禁令阻止实验编写与执行。

          实验使用当前工作区、临时目录、项目副本或 worktree 等，由主 Agent 与 Experimenter 根据情况选择；框架不预设选择策略，也不把执行细节逐项交用户设计。实验产物不视为正式 Change 实现。

          - Propose 前必须确认某 API 能力：Explore 提供问题与约束，Experimenter 设计并运行最小验证，Explore 将可行性证据和限制用于设计确认。
          - 需要用户在 Chrome 中配置自动填充并观察窗口是否弹到屏幕：主 Agent 自行执行该实验，输出写入文件并只读取摘要，不经 Experimenter 中转。
        acceptanceCases: []
      - name: 解决已有设计问题
        body: 当 Propose 或 Apply 需要探索方案、可行性或影响时，Explore SHALL 聚焦待解决问题及其后果，复用适用证据和已确认决定，只补读所需上下文。发现新的关联影响时扩大探索，按需比较方案、验证可行性、取得用户确认、记录设计并复核相关决定。不得把待决的设计交给下游猜测。问题及受影响的决定解决后继续已授权工作，无需另建 checklist、重走整套探索流程或交付独立 Design Summary。
        acceptanceCases: []
      - name: 随确认维护决策依据
        body: |-
          发现相关记录、需保存影响设计的 pending 问题/假设、产生未豁免的设计确认、用户要求记录或修订、Summary 前发现记录缺口时，Explore SHALL 加载共享 Decision Recording 指导。按协议主动维护 pending 内容，用户确认后立即通过 `xirang record` 局部更新；不等待用户要求记录，不另行索要持久化授权。已呈现的推导默认值在用户回复未提出异议后，按 Agent 推导记录，不标为用户确认。修改已确认内容须用户允许，写入后只报告变化与概况。

          Explore SHALL 在入口运行 `xirang record list` 发现当前记录。首次接手、恢复或输出 Summary 前取得必要的完整当前记录；无法确认状态或发生相关 drift 时重新获取依据。普通讨论按需读取条目，复用当前内容，不在每次局部更新前机械重读；需要核对更新时检查 CLI 返回的差异。

          发生上下文压缩、session 切换、相关模型 drift 或无法确认当前状态时，SHALL 重新读取完整记录与状态，并重建受影响的模型或项目证据。记录变化使受影响设计与 Summary 需重查。输出 Summary 前仍须核对已确认意图完整写入记录或明确豁免，不核对记录条目在目标 Delta 中的编译覆盖，并落定已持久化记录、用户明确豁免或无 normative 内容声明之一；不创建空记录，不默认豁免。
        acceptanceCases: []
      - name: 改进的价值与范围
        body: Explore SHALL 先核实问题，再独立判断是否值得改变及改到什么程度，随后评估方案。比较不改、利用现有能力和更小范围的结果，结合收益、实施与长期维护成本和风险说明推荐，包括不改或少改的建议。依据变化时重新判断。需要用户取舍时请其裁决；知悉代价后用户仍要求推进则尊重决定。重要依据随确认传递。
        acceptanceCases: []
  element:explore-role:
    declaration:
      identity: explore-role
      kind: element
      parent: agent
      title: Explore Role
      definition: Explore 是 Agent 借助 Semantic Model、CLI 与项目证据探索设计的工作身份。它经 CLI 记录用户确认，交付独立探索的 Design Summary 或返回探索的问题结论，不修改 Change 制品或项目实现。
    sections:
      - name: 交付 Design Summary
        body: |-
          独立探索时 Explore Role SHALL 在适用设计确认及当前记录冲突检查通过后向 Propose 交付 conversation-only Design Summary；存在记录时保留其当前文件名以便 Propose 确认来源；无记录时不强制创建。

          - **Explore 活动完成**

            - 适用设计已确认，存在时的记录已重载且无未决冲突
            - 交付有效 Summary 与可用来源身份，不以记录取代完整设计。

          返回探索时 SHALL 交回已解问题、关联影响和可用的记录依据，不额外要求 Summary。
        acceptanceCases: []
      - name: 不实现项目
        body: Explore Role SHALL NOT 落实正式项目改动。必要的可行性实验可由 Experimenter 编写并运行；实验结果用于设计判断，不作为正式 Change 已实现的交付。设计稳定后进入 Propose 成文。
        acceptanceCases: []
      - name: 维护中间设计并委托实验
        body: |-
          Explore Role SHALL 通过 CLI 维护 Decision Record，传递决定的理由及适用范围，可自主保存 pending 问题、假设与建议；已呈现的可推导默认值在用户回复时未遭反对，可记为 accepted 并注明“Agent 推导、用户未反对”；其他 accepted、excluded 及已确认内容的实质修订由用户决定。必要可行性实验委托 Experimenter 同时设计和执行，提供问题、约束及背景，并消费其证据继续设计；需要反复尝试或会产生大量输出的实验 SHALL 委托，主 Agent 只取回结论与证据文件路径。需要用户实时参与的实验由 Explore 自行执行，输出写入文件并只读取所需摘要。

          Explore 不写完整 Change、不提升正式模型，也不落实正式项目改动；允许实验所需的编写、运行及记录维护。用户确认设计只授权相应记录变化，不自行推导为普通项目文件、生成工作面或 Change 制品的修改授权。
        acceptanceCases: []
      - name: 按需读取并恢复当前语义
        body: |-
          Explore 工作身份 SHALL 按当前设计问题渐进读取 Semantic Model：先定位候选与范围，再读取所选 identity 的完整 Declaration，并仅在需要判断规范承诺时读取完整 Contract。Explore SHALL 复用当前阶段内仍有效的读取结果；不得将普通讨论或每次局部记录更新变成完整读取仪式。

          当上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Explore SHALL 重新建立完整记录、状态与受影响模型语义依据。未重新读取的 Definition 或 Contract 不得从 identity、title、旧摘要、残余对话或实现证据推断。每次扩大读取须对应明确问题，且读取范围不得超过回答该问题所需的 identities。
        acceptanceCases: []
      - name: 形成有依据的设计判断
        body: |-
          Agent SHALL 区分用户意图、候选方案、明确路线要求与技术事实。用户可只表达意图、只提出路线或混合表达。Agent 负责理解现状、问题、目标及约束，从适用的项目背景、当前 Hook、所引用的指导或其他项目依据识别相关要求，按各自作用域使用。对抽象要求，结合项目性质、行业惯例、技术约束与失败后果主动提出相称的保障与验证方式。

          影响问题定义、方案选择或结果判断的事实先查证；按已表达偏好和要求、已确认约束或常见做法可合理确定的默认值自行补全，在下一次回复中附依据呈现，可批量说明。实质取舍及超出依据的保障交用户裁决，说明疑点、后果与推荐，一次一问并等待。已表达的要求不重复询问，不采用固定问卷。

          Agent SHALL 根据目标和约束同等审视用户与自身提出的方案，区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

          可行性判断 SHALL 使用已有证据与推理能力，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验；需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          Agent SHALL 以明确的可观察验收结果衔接后续实现与反馈；实验不代替正式项目验收。

          Agent SHALL 独立评估改进是否值得及合适范围，指出维持现状或采用较小方案的取舍，并随证据变化修正建议。涉及价值偏好或改变意图时由用户决定。
        acceptanceCases: []
  element:extensions:
    declaration:
      identity: extensions
      kind: element
      parent: collaboration-structure
      title: Extensions
      definition: Extensions 是协作结构中按「注入什么知识」组织的维度，与 Participants（谁参与）和 Interaction Surfaces（通过什么操作）并列。它包含扩展的注入机制与随息壤发布的内置扩展；扩展在框架声明的 hook 点为阶段、内部角色与制品编写追加知识，不提供由 CLI 执行的程序，不改变门禁、授权或协议格式。它不包含项目配置的解析与校验（属于 Project and Tooling Configuration），也不包含替换型框架定制点（context、decomposition、reassessment、optReassessment）。
    sections: []
  element:framework-identity:
    declaration:
      identity: framework-identity
      kind: element
      parent: semantic-objects
      title: Framework Identity
      definition: Framework Identity 定义息壤开发框架的统一产品身份：唯一 `xirang` CLI 可执行入口、隐藏 `.xirang` durable workspace 与无兼容层合同。它是项目级身份不变量，可直接在 Project Root 下独立演进，不依赖实现结构。
    sections:
      - name: CLI 可执行命令 SHALL 为 xirang
        body: |-
          息壤 CLI 的唯一可执行命令 SHALL 为 `xirang`，不提供其他命令别名。

          - **运行 CLI 命令**

            - 用户在终端执行 `xirang --help`
            - 系统 SHALL 显示息壤 CLI 帮助信息
            - 帮助信息 SHALL 包含 `xirang` 作为命令名称

          - **尝试使用其他命令名称**

            - 用户尝试通过其他命令名称调用本框架
            - 系统 SHALL 报告命令不存在
            - SHALL NOT 自动路由到 `xirang`

          - **Shell completion**

            - 用户安装 shell completion
            - 补全脚本 SHALL 为 `xirang` 命令注册
            - SHALL NOT 为其他命令名称注册
        acceptanceCases: []
      - name: 项目工作区 SHALL 为 .xirang
        body: |-
          目标项目的息壤 durable workspace SHALL 位于项目根目录 `.xirang/`。Project Setup、Candidate 与 history 均 SHALL 使用该唯一 workspace，且 SHALL NOT 回退或双写其他目录。

          - **Setup 新项目**

            - 用户运行 `xirang setup`
            - 系统 SHALL 创建 `.xirang/` durable core
            - SHALL NOT 创建 non-hidden legacy workspace

          - **跨平台路径处理**

            - CLI 在 Windows、macOS 或 Linux 构建 `.xirang/` 路径
            - SHALL 使用 `path.join()` 或 `path.resolve()`
            - SHALL NOT 硬编码路径分隔符
        acceptanceCases: []
      - name: 工作区目录结构 SHALL 完整
        body: |-
          `.xirang/` SHALL 包含 formal Semantic Model、change-local deltas、Agent references 和配置，并 MAY 按操作需要物化一个 active Candidate 与 durable history。

          - **标准工作区结构**

            - 初始化息壤项目
            - durable core SHALL 包含四分区模型、`changes/`、`references/` 和 `config.yaml`
            - Project Build MAY 物化 `.xirang/candidate/`
            - promotion 和 retired workspace cleanup MAY 物化 `.xirang/history/`
            - SHALL NOT 物化 active bootstrap 或 migration workspaces

          - **History 不是 fallback source**

            - CLI 读取 formal model
            - SHALL 只读取 `.xirang/model/`
            - SHALL NOT 从 `.xirang/history/` 自动恢复或补全 source
        acceptanceCases: []
      - name: CLI 命令引用 SHALL 一致
        body: |-
          所有 active user-facing documentation、generated workflow templates、Agent instructions、skills、prompts 和 active Element Contracts SHALL 仅引用当前 `xirang --help` 暴露的命令与当前 managed skill names。

          - **Project Build command references**

            - active surface 描述 setup 或 Project Build
            - SHALL 使用 `xirang setup`、`xirang candidate init|status|validate|promote` 与 `xirang-build`
            - SHALL NOT 使用退役命令名或 bootstrap 工作流名称

          - **Archive history 残留**

            - stale references 仅存在于 `.xirang/changes/archive/**` 或 `.xirang/history/**`
            - MAY 将其保留为历史证据
            - active surfaces SHALL NOT 从这些文件生成 guidance
        acceptanceCases: []
      - name: 不提供迁移兼容层
        body: |-
          息壤 SHALL NOT 提供其他命令别名、non-hidden legacy workspace 回退或自动迁移工具。

          - **无命令别名**

            - CLI 注册可执行命令
            - 系统 SHALL 仅注册 `xirang`
            - SHALL NOT 注册其他别名

          - **无目录双读**

            - CLI 读取项目配置、模型或 changes
            - 系统 SHALL 仅从 `.xirang/` 读取
            - SHALL NOT 回退到 non-hidden legacy workspace 或提示迁移

          - **无自动迁移工具**

            - 用户在仅含 non-hidden legacy workspace 的项目运行 `xirang` 命令
            - 系统 SHALL 报告未找到 `.xirang/` 项目
            - SHALL NOT 自动迁移该 workspace
        acceptanceCases: []
      - name: Package.json bin entry SHALL 为 xirang
        body: |-
          npm package 的 bin entry SHALL 为 `xirang`。

          - **npm 安装后可执行**

            - 用户通过 npm 安装框架
            - 系统 SHALL 在 PATH 中创建 `xirang` 可执行链接
            - SHALL NOT 创建其他框架命令链接
        acceptanceCases: []
      - name: CLI 向后兼容边界
        body: |-
          息壤 CLI 的版本演进 MAY 直接改变既有用法，SHALL NOT 承诺旧版本用法在新版本中继续可用；不得仅因旧用法存在就要求 CLI 提供兼容层。升级后的适配由用户与 Agent 协作完成，CLI 不承担为旧用法提供兼容支持的义务。此边界不要求每次更新都破坏兼容性，也不撤销跨平台路径正确性和用户文件所有权保护。

          - **不兼容入口退役**：新版本不再提供旧入口时，用户与 Agent 处理既有工作区的适配；CLI 不必为该旧入口提供别名或自动迁移工具。
        acceptanceCases: []
  element:git-adapter:
    declaration:
      identity: git-adapter
      kind: capability-specification
      parent: extensions
      title: Git 扩展
      definition: Git 扩展是随息壤发布、默认启用的内置扩展，独立建模以把 Git 工作流策略与框架核心分开。它在 `apply.before` 注入 Apply 前的隔离方式选择及 branch、worktree 方法，在 `archive.after` 注入归档后的合并、worktree 清理与分支删除，并维护二者共用的隔离记录与 `git` 配置命名空间中的策略项。它不包含 Git 基础设施（commit 绑定、Change 基线、Review 检出检查、Opt 的保存与恢复、提前部分审查的独立检出、阶段提交与归档提交），这些属于核心。
    sections:
      - name: Scope and Non-goals
        body: |-
          Git 扩展 SHALL 只承担代码如何隔离和交付的策略：Apply 前选择 branch、worktree 或当前分支，归档后按配置合并、清理 worktree 与删除分支，并以 `.git-isolation.json` 在两者之间传递隔离信息。去掉该扩展时主流程仍可运行：Apply 在当前分支工作，归档后不合并、不清理。

          扩展只注入知识，由 Agent 执行；它不改变核心的门禁、基线、提交与 Review 规则。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **Apply 前的隔离（`apply.before`）。** 本 Change 的 `.git-isolation.json` 不存在时，Agent SHALL 依据用户的显式选择或 `git.isolation` 选择 branch、worktree 或当前分支；`git.isolation` 为 `ask` 或未配置且用户未选择时询问用户。工作区存在本 Change 目录与绑定 Record 之外的未提交路径时，另提供 worktree 选项。branch 与 worktree 按各自方法执行，在 Apply 准备通过后进入实际 checkout；worktree 在其中记录基线后才提交转移文件；当前分支不需要额外步骤，也不写隔离记录。`.git-isolation.json` 已存在时不再选择或重建隔离。

          **隔离记录。** branch 方法写 `method: "branch"` 与 `originalBranch`；worktree 方法写 `method: "worktree"`、`originalBranch` 与绝对 `sourceRoot`。记录位于实际工作 checkout 的本 Change 目录内，随 Change 归档。实现分支固定为 `<change-name>`；实现分支、checkout 根目录与基线 commit 由核心基线记录，不写入隔离记录。

          **归档后的交付（`archive.after`）。** 归档模式为放弃，或归档目录中没有 `.git-isolation.json` 时，本扩展 SHALL 不执行合并或清理；新交付的独立归档提交属于核心 Archive Agent。交付时归档提交未成功，不进入分支处理。否则读取 `git.merge.strategy`、`git.branch.deleteAfterArchive` 与 `git.commitGuide`；worktree 方法先确认 `sourceRoot` 当前在 `originalBranch`，不 reset、clean、stash 或提交那里的无关修改。随后以一次 `&&` 串联的调用依次：按配置策略把 `<change-name>` 合并入 `originalBranch`；worktree 方法以 `git worktree remove`（不加 `--force`）删除所在 worktree；`git.branch.deleteAfterArchive` 为 true 且策略不是 squash 时以 `git branch -d` 删除分支。冲突、覆盖本地修改、脏 worktree 与未合并分支由 Git 自身拒绝，扩展不另做预检或事后核对。

          合并说明随策略决定，策略不由 Agent 改选：

          | 策略 | 合并说明 |
          |---|---|
          | no-ff | 一行标题，引用归档提交哈希；不套用 commitGuide |
          | squash | 按 commitGuide 描述此次合并的实际内容（逐文件类指导须列出全部合入的实现文件），归档目录与模型同步各作一项；没有可读 guide 时以 `git commit -C <归档提交>` 复用归档提交说明 |
          | ff-only | 无合并说明 |

          完成后报告合并策略、已完成或待完成部分及原因，以及 worktree 与分支是删除还是保留。

          **配置。** `git` 命名空间中的 `isolation`（ask、branch、worktree、none）、`merge.strategy`（no-ff、ff-only、squash）与 `branch.deleteAfterArchive` 属于本扩展；`git.commitGuide` 是核心配置，本扩展只读取它。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          下列情况 SHALL 按所列结果处理；Git 拒绝时不绕过其安全检查。

          | 情况 | 结果 |
          |---|---|
          | 同名分支 `<change-name>` 已存在 | branch 方法须经用户明确确认后切换；worktree 方法的 `git worktree add -b` 被 Git 拒绝，Agent 停止并报告 |
          | worktree 方式下在源目录恢复 Apply（看不到 worktree 中的隔离记录） | 重新选择隔离会因同名分支已存在而被 Git 拒绝，流程在记录基线前停止 |
          | 准备阶段门禁未通过 | 尚未进行隔离，不留下分支或 worktree |
          | worktree 方式下 `sourceRoot` 不在 `originalBranch` | 停止，不合并、不清理，报告实际分支 |
          | 合并、删除 worktree 或删除分支任一步失败 | 立即停止，不再删除仍存在的 worktree 或分支，报告已完成与未完成部分；再次运行 archive 只返回既有归档位置，不恢复交付 |
          | squash 策略且 `deleteAfterArchive` 为 true | 不删除分支（`git branch -d` 必然拒绝），报告分支保留及原因；不使用 `git branch -D` |
          | commitGuide 不可读 | squash 时使用 `git commit -C <归档提交>` |
          | 进行中的旧 Change 只有 `.apply-isolation.json` | 视为没有隔离记录，归档后不合并，由用户手动处理 |
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 验证隔离时机、归档后按策略交付，以及无隔离或放弃时不做 Git 操作。
        acceptanceCases:
          - name: branch 隔离后 no-ff 交付
            body: '`git.isolation: branch`，从 `main` 进入 Apply：准备阶段通过后创建 `<change-name>` 分支并写 `.git-isolation.json`（`method: "branch"`、`originalBranch: main`），随后才记录基线。归档后在 `main` 上以 no-ff 合并，合并说明为一行并引用归档提交哈希；`deleteAfterArchive: false` 时分支保留，报告写明。'
          - name: worktree 交付并清理
            body: "worktree 隔离、`deleteAfterArchive: true`、no-ff：归档后确认 `sourceRoot` 在 `originalBranch`，一次串联完成合并、`git worktree remove` 与 `git branch -d`；报告 worktree 与分支均已删除。"
          - name: squash 没有可读 guide
            body: "squash 策略、`git.commitGuide` 指向不存在的文件：合并后以 `git commit -C <归档提交>` 提交；`deleteAfterArchive: true` 时仍保留分支并说明原因。"
          - name: 当前分支与放弃
            body: 当前分支隔离（无 `.git-isolation.json`）交付后，或任一隔离方式下放弃归档后：不执行任何 Git 合并、清理或分支操作。
  element:hierarchical-elements:
    declaration:
      identity: hierarchical-elements
      kind: element
      parent: semantic-model
      title: Hierarchical Elements
      definition: 从 Project Root 开始、按项目需要逐层精化的项目抽象结构。每个 Element 表达项目在某一抽象层级上可独立理解的语义单元，父 Element 表达较高层抽象，子 Element 对其进一步精化。
    sections:
      - name: 以父子层级精化语义
        body: |-
          非空语义模型 SHALL 只有一个 Project Root；每个非根 Element SHALL 通过显式 parent identity 归属父 Element，子 Element SHALL 对父 Element 作进一步精化。

          - **下钻项目抽象**

            - 用户从一个 Element 查看其 children
            - 每个 child 在更具体的抽象层级细化该 Element

          - **唯一 Project Root 校验通过**
            - 模型包含一个标记为 root 的 project element 且其他 elements 均可追溯到该 root
            - root validation SHALL 通过

          同一组兄弟 SHALL 按一个维度组织。依据部分是否值得独立理解或演进选择精化深度，明确各自的概念边界和对父级的贡献；父级可直接承担其余职责，多项精化可共同实现同一保证。
        acceptanceCases: []
      - name: 联合声明与契约
        body: |-
          每个 Element SHALL 由 Element Declaration 与其至多一个 Element Contract 共同表达，且 Contract 是否必需 SHALL 由对应 Element Kind 决定。

          - **理解一个 Element**

            - Agent 读取一个 Element
            - Agent 联合其 Declaration 与 Contract 判断结构身份和规范行为
        acceptanceCases: []
      - name: Containment 表达抽象精化
        body: |-
          非根 Element 的 parent SHALL 表达其高层抽象；`belongs_to`、`refines` 与 `abstracts` SHALL NOT 作为重复的持久化 Relationship edges。

          模型按项目需要逐层精化，层级语义不预设固定层数上限，也不保证极端深度下的可用性。满足适用 Metamodel 约束的正常多层结构 SHALL 通过 containment validation；层级查询按请求范围完整返回父子关系和各 Element 的深度。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 多层结构的校验与查询 SHALL 保持一致。
        acceptanceCases:
          - name: 多层精化合法
            body: 模型使用正常多层 single-parent nesting 且满足全部可选 Metamodel constraints，containment validation SHALL 通过。`xirang arch outline --format json` SHALL 对层级投影中的各 Element 返回 parent、children 与 depth；`xirang arch snapshot` SHALL 以嵌套树完整呈现模型中的各层 Element。
  element:implementation-first-path:
    declaration:
      identity: implementation-first-path
      kind: element
      parent: change-formation
      title: Implementation-first Path
      definition: Implementation-first Path 是 Change Formation 的路径之一：从已发生的项目实现出发，再形成完整 Change。该路径通过 Snack 对照 Semantic Model 与实现证据，形成完整 Change。
    sections:
      - name: 形成完整 Change
        body: Implementation-first Path SHALL 从已有实现出发。Snack 对照确认意图、模型及实现证据形成完整计划与差量，不为做完的事虚构实施目标。若仍有缺口，保留原改进目标，说明剩余工作，由用户决定继续开发再调和或转 Propose 安排。
        acceptanceCases: []
      - name: 移交验证与收束
        body: 形成完整 Change 后，Implementation-first Path SHALL 按用户决定移交：可明确跳过独立 Review 直接交付归档，也可由 Apply 对照 Change 组织独立整体 Review 并处理发现。进入 Apply 时从覆盖已有实现的基线开始，按需跟踪后续修正，不重做已有实现。用户也可继续开发，按新的实现证据再次调和。
        acceptanceCases: []
  element:intent-first-path:
    declaration:
      identity: intent-first-path
      kind: element
      parent: change-formation
      title: Intent-first Path
      definition: Intent-first Path 从用户意图出发，通过 Explore 澄清设计，通过 Propose 形成或修订完整 Change。同一 Change 的阶段可在授权范围内往返，开工要求完整 Change 和明确实施授权。
    sections:
      - name: 从用户意图出发
        body: |-
          Intent-first Path SHALL 以尚待形成 Change 的用户意图为起点，并在项目实现前形成 Change。

          - **用户提出新意图**
            - 目标实现尚未发生
            - Agent 先进入 Formation
        acceptanceCases: []
      - name: 先由 Explore 形成 Change 雏形
        body: |-
          设计尚需系统澄清时，Intent-first Path SHALL 通过 Explore 澄清意图、范围与影响，在满足 Explore 自身门禁时形成不持久化的 Design Summary。若已确认依据足以形成 Change，SHALL 不强制先执行 Explore 或另行接受 Summary。

          为解决成文或实施中出现的设计问题返回 Explore 时，SHALL 只澄清问题及关联影响，解决后交回当前授权的工作，无需另作完整 Summary。
        acceptanceCases: []
      - name: 再由 Propose 形成完整 Change
        body: Intent-first Path SHALL 由 Propose 形成或修订完整的 Semantic Delta 与 Change Plan。复用适用 Summary，无 Summary 时核对当前设计依据和待决问题。用户可随时切换阶段，不要求先完成或接受上一阶段。同一 Change 按 Explore → Propose → Apply → Archive 的次序授权至指定阶段，范围内可按需往返，超出范围须显式授权。用户限制、当前阶段的准备、确认、校验与独立操作授权仍适用。
        acceptanceCases: []
      - name: Formation 后方可实现
        body: |-
          对于 Intent-first Path，Apply SHALL 只在用户明确授权实施、整个 Change 的目标相关决策已解决、Delta 与 Plan 完整，且满足 Apply 入口要求时开始或恢复实现。SHALL NOT 要求另行接受整份 Change，也不允许对当前 Change 局部开工。

          - **完整 Change 审阅后用户要求实施**
            - 用户未另行接受 Summary 或整份 Change，其他开工条件具备
            - 进入 Apply 并完成入口检查后开始实现。

          - **只有设计确认**
            - 还有影响目标的待决事项，或未获明确实施授权
            - 项目实现不得开始。
        acceptanceCases: []
  element:interaction-surfaces:
    declaration:
      identity: interaction-surfaces
      kind: element
      parent: collaboration-structure
      title: Interaction Surfaces
      definition: Interaction Surfaces 是 Realization 中供用户与 Agents 配置、理解和操作息壤的交互界面体系。它建立和维护息壤项目、项目配置与 Agent 工具集成，提供确定性操作，并以 Views 呈现 Semantic Model 与 Change-derived information；CLI 支持 Text Presentation，Web 支持 Visual Presentation。
    sections:
      - name: 维护项目与工具集成
        body: |-
          Interaction Surfaces SHALL 建立和维护息壤项目、项目配置与 Agent 工具集成。

          - **配置项目**

            - 用户建立或更新息壤项目
            - 界面维护项目与所选 Agent 工具的配置
        acceptanceCases: []
      - name: 提供确定性操作
        body: |-
          Interaction Surfaces SHALL 为 Realization 提供确定性操作。

          - **重复相同有效操作**

            - CLI 接收相同有效输入
            - 操作产生一致结果
        acceptanceCases: []
      - name: 通过 Views 呈现语义信息
        body: |-
          Interaction Surfaces SHALL 以 Views 呈现 Semantic Model 与 Change-derived information。

          - **用户浏览 Change**

            - 用户选择一个活动 Change
            - 界面使用适用 View 呈现模型和差异
        acceptanceCases: []
      - name: 不构成语义来源
        body: |-
          Interaction Surfaces SHALL NOT 构成新的规范性语义来源。

          - **界面显示派生信息**

            - 界面组织或布局模型信息
            - 规范语义仍由 Semantic Model、Change 与用户决策决定
        acceptanceCases: []
      - name: 保持呈现方法非独占
        body: |-
          CLI、Web 与 Neovim 对 Text Presentation 和 Visual Presentation 的支持 SHALL NOT 表示某种呈现方法被某一界面独占。CLI 与 Neovim 可支持 Text Presentation，Web 支持 Visual Presentation。

          - 用户通过 Neovim 查看 Change 的模型前后文本差异时，界面以人类可读文本传达 Change-derived information。
          - 交互界面之间的呈现方式不改变 Semantic Model 或 Change 的规范性语义。
        acceptanceCases: []
      - name: 由 CLI、Web 与 Neovim 组成
        body: |-
          Interaction Surfaces SHALL 由 CLI、Web 与 Neovim 三类交互界面共同支撑 Realization，各自提供确定性操作或语义呈现能力。

          - 用户或 Agent 需要配置、操作或理解息壤时，可使用 CLI、Web 或 Neovim 中适用的界面。
          - CLI 提供确定性操作与结构化数据；Web 提供浏览器可视化浏览；Neovim 提供 Change 文件级文本审阅。
        acceptanceCases: []
  element:internal-agents:
    declaration:
      identity: internal-agents
      kind: element
      parent: agents
      title: Internal Agents
      definition: Internal Agents 是在隔离上下文中受托、独立调查并交付结果的执行主体。Reviewer 评估已提交实现，Optimizer 发现或实施行为保持的改进，Experimenter 通过实验回答问题。它们与主 Agent 的端到端编排职责分离，不承担用户设计确认、关闭 Change 或提升正式模型。
    sections:
      - name: 独立读取判断依据
        body: |-
          Internal Agents SHALL 按角色与委托问题独立读取所需依据。Reviewer、Optimizer 读取 Semantic Model、Change 与当前项目证据；Experimenter 读取问题、约束、决策背景和所需项目证据，不要求尚未形成的完整 Change。

          内部角色 SHALL NOT 继承 `apply.before` 或其他阶段的 hook 内容。Reviewer、Optimizer、Experimenter SHALL 各自遵循 `reviewer.before`、`optimizer.before`、`experimenter.before` 的 hook 内容（由角色说明中的固定读取指令取得），作为内置角色指导之外的附加要求，没有内容不增加义务；协调者不转交这些内容。Reviewer 和 Optimizer 以原始项目根、Change 名和编号取得委派上下文。主 Agent 按角色协议提供任务相关的项目约束，按需向 Reviewer 补充背景；请 Optimizer 接续中断的原委派时，明确说明进展和继续工作的要求。
        acceptanceCases: []
      - name: 输出结构化结论
        body: |-
          Internal Agents SHALL 返回可支持后续判断的结果。Reviewer 与 Optimizer 把完整交付写在 Exchange，向主 Agent 返回文件位置与简短摘要。Reviewer 交付受托目标、整体或复审的评价及建议。Optimizer 交付实际保留的改进、行为保持依据、验证、后续建议及适用的尝试和遗留问题；只读时说明机会、依据、预期收益、成本风险及验证方法，或给出停止依据。Experimenter 返回方法、观察结果、可复现依据、分析及适用限制。

          内部角色依据整体目标调查，按委派职责行动。职责外有价值的发现附依据、影响与建议向主 Agent 反馈，继续不受影响的工作。主 Agent 判断价值、责任方及后续安排。
        acceptanceCases: []
      - name: 不关闭 Change
        body: |-
          Internal Agents SHALL NOT 关闭 Change。

          - **验证结论通过**

            - Internal Agent 判断当前状态满足门禁
            - Closure 仍由 Agent 编排
        acceptanceCases: []
      - name: 不提升 Semantic Model
        body: |-
          Internal Agents SHALL NOT 提升 Semantic Model。

          - **Candidate 通过评估**

            - Internal Agent 没有发现阻塞问题
            - 它不执行 promotion
        acceptanceCases: []
      - name: 不替代确定性查询
        body: |-
          影响发现、模型导航和关系查询 SHALL 由 CLI 与 Web 承担，而不是由 Internal Agents 重做。

          - **需要模型影响上下文**

            - Internal Agent 需要确定性关系信息
            - 它消费 Interaction Surface 提供的结果
        acceptanceCases: []
      - name: 按角色限定操作能力
        body: Internal Agents SHALL 在角色和委派授权内行动。Reviewer 可使用与主 Agent 相同的工具，只读评估项目，写入限于 Exchange 中的原始意见与自身工作资料，不执行有真实外部副作用的操作。Optimizer 可按授权只读检查，或在实施检出修改实现与测试、验证并分别提交保留的改进。Experimenter 可编写和执行受托实验。可用工具本身不扩大写入授权。
        acceptanceCases: []
      - name: 在隔离上下文中独立判断
        body: Internal Agents SHALL 在与主 Agent 隔离的上下文中独立判断。Reviewer 按当前受托工作核查提交和证据，主 Agent 可依据整体评价或复审目的续用或更换 Reviewer。Optimizer 从实现、Change、目标语义和适用的既有优化交付独立判断，不读取 Review 评价。Experimenter 独立设计并执行所需实验。主 Agent 保留后续投入和最终验证范围的判断。
        acceptanceCases: []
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
  element:metamodel:
    declaration:
      identity: metamodel
      kind: element
      parent: semantic-model
      title: Metamodel
      definition: Semantic Model 使用的可扩展语义记法。它声明用于表达 Hierarchical Elements 的 Element Kinds 与用于表达 Relationships 的 Relationship Kinds，并可为每种 Kind 定义其所有实例共享的语义。
    sections:
      - name: 声明模型记法
        body: |-
          Metamodel SHALL 以稳定 identity 声明 Element Kinds 与 Relationship Kinds，并可规定各 Kind 的共享语义、契约策略、层级约束与关系端点约束。

          - **验证模型实体**

            - Element 或 Relationship 引用一个 Kind
            - 该 Kind 在 Metamodel 中存在且实体满足其约束
        acceptanceCases: []
      - name: 联合理解 Kind 变更
        body: |-
          Metamodel Kind 的变化 SHALL 与使用该 Kind 的 Element Declarations 或 Relationships 联合验证。

          - **修改 Kind 约束**

            - 一个 Kind 的共享约束发生变化
            - 目标模型中的全部相关实例按新约束重新验证
        acceptanceCases: []
      - name: 使用规范 Kind 字段
        body: |-
          Element Kind SHALL 声明 `identity` 与 `contract`，并可声明 `root`、`parents`、`children`、`nodePresentation`；`nodePresentation` SHALL 是可选 mapping，可声明 `shape`、`color`、`border`，其值域由 Xirang 与 LikeC4 适配所使用的显式枚举定义并由校验器约束。Relationship Kind SHALL 声明 `identity`，并可声明 `sourceKinds`、`targetKinds` 与 Kind 级 `presentation`；`presentation` SHALL 是可选 mapping，仅可声明 `color`、`line`、`head`、`tail`，各字段值域 SHALL 完整复用 LikeC4 公开支持的对应合法集合并由 Xirang 输入校验器严格执行。Kind 正文可表达其所有实例共享的语义。

          - **声明受约束 Relationship Kind**

            - Relationship Kind 限制允许的 endpoint Kinds
            - Metamodel 以 `sourceKinds` 与 `targetKinds` 声明并由模型校验器执行约束

          - **Element Kind 声明节点呈现**

            - Element Kind 声明合法 `nodePresentation`
            - 呈现只作为全局默认节点呈现，不改变该 Kind 的规范语义
            - 校验器验证字段和值合法性

          - **Relationship Kind 声明关系呈现**

            - Relationship Kind 声明合法 `presentation`
            - 该 Kind 的全部 Relationship instances 共享已声明的 `color`、`line`、`head` 与 `tail`
            - 未声明子字段分别继承 LikeC4 默认值
            - presentation 不改变 Relationship 的规范语义或 identity

          - **Relationship presentation 缺失**

            - Relationship Kind 未声明 `presentation`
            - 该 Kind 的 Relationships 使用 LikeC4 默认关系呈现

          - **非法 Kind presentation 被拒绝**

            - `nodePresentation` 或 Relationship `presentation` 包含未知字段、非法值或错误类型
            - 模型校验器返回 `ERROR`
            - 系统不将未知值自由透传给 LikeC4 renderer
        acceptanceCases: []
      - name: 默认开放 nesting
        body: |-
          未声明的 Kind pair constraint 不构成隐式禁止；显式声明的 parent/child 约束 SHALL 由验证器执行。

          - **未声明约束时通过**

            - parent kind 与 child kind 均存在且 Metamodel 未声明对应限制
            - containment SHALL 通过验证，不因深度或 kind pair 未列入固定表而失败
        acceptanceCases: []
  element:neovim:
    declaration:
      identity: neovim
      kind: capability-specification
      parent: interaction-surfaces
      title: Neovim
      definition: Neovim 是面向 Xirang 用户的编辑器内文本交互界面，独立建模以承载在 Neovim 中审阅活动 Change 的交互职责。它包含 Change Delta 文件的模型前后对比、Change Plan 阅读及返回源文件编辑的导航；不负责 Semantic Delta 编译、模型持久化或 Web 的图形化浏览，也不构成规范性语义来源。它与提供确定性操作的 CLI、提供浏览器可视化浏览的 Web 相区别。
    sections:
      - name: Scope and Non-goals
        body: Neovim SHALL 为活动 Change 提供编辑器内的文本审阅、源文件导航与授权的目标微调，不负责编译，不将投影直接写成正式模型。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Neovim SHALL 为一个活动 Change 提供独立审阅 tab 与不影响全局 quickfix 列表的左侧文件列表。列表 SHALL 按 Delta 分区分组且可展开，列出 Change 中实际存在的全部 Delta 文件，并列出实际存在的 `proposal.md`、`design.md` 与 `tasks.md`。用户 SHALL 可通过 `<Tab>` 与 `<S-Tab>` 在列表条目间切换。

          - Delta 文件按 `elements/`、`metamodel/`、`relationships/` 与 `views/` 分组。
          - Plan 文件作为 Change 专属条目呈现，不混入全局 quickfix 或 Change 之外的内容。

          Neovim SHALL 将 Delta 源文件对应的模型内容呈现为左右两栏：左侧是当前 Semantic Model 对应的完整内容且只读，右侧是应用整个 Change 后 Expected Semantic Model 对应的完整内容且可编辑，并自动执行文本 diff。两侧 SHALL 使用一致的展示规范化。Delta 文件自身的差量内容 SHALL NOT 被误作完整目标模型内容。Plan 文件 SHALL 单栏只读呈现。

          - Relationship Delta 文件与其它 Delta 文件使用相同对比方式；关系文件包含多条操作时，两侧呈现对应的完整关系容器。
          - ADDED 对象的当前侧为空，REMOVED 对象的目标侧为空。
          - Expected Semantic Model 使用 Neovim 内存缓冲区承载编辑；临时投影不直接覆盖 Delta 源文件，Formal Semantic Model 不接受写入。

          选择、审阅和写回 SHALL 分别通过 `list`、`show --review` 与 `delta writeback` 的 JSON 模式执行。每次解析一个完整 stdout 对象，按退出码与 success 判断调用结果。选择读取 `data.changes`，审阅读取 `data` 中完整模型与 Plan，写回通过标准输入提交完整目标。

          用户 SHALL 能从审阅条目跳转至对应的真实 Change 源文件编辑。Change 源文件保存或当前 Semantic Model 变化后，Neovim SHALL 自动重新取得审阅投影并更新文件列表与对比内容。通过右侧 Expected Semantic Model 保存成功后，Neovim SHALL 在现有审阅 tab 内刷新投影，并保留当前 Delta 源文件、焦点窗格、左右光标与视口位置、列表展开状态及宽度；重新呈现后的光标位置 SHALL 限制在有效范围内。跳转目标是真实 Delta 或 Plan 文件。较早开始的异步投影不得覆盖较新的结果。

          保存右侧完整目标时，CLI 将受支持的 definition 和 Contract Section 修改写回对应 Delta；新增、修改、删除分别表达为 ADDED、MODIFIED、REMOVED，改名为旧标题移除和新标题新增。写回成功无需 data；存在 `data.ignoredChanges` 时在 status bar 报告忽略字段。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 查询失败或缺少必要投影时 SHALL 显示具体失败，不使用部分内容。首次无效不创建审阅 tab，仅在消息区提示；已打开后无效则撤下过期对比并提示。非零退出时从统一结果的 `diagnostics` 取得原因。写回被拒绝或无法确认成功时保留右侧草稿供重试，不以旧投影覆盖。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、操作与可观察结果验收。
        acceptanceCases:
          - name: 修改 Definition
            body: |-
              - 用户修改可见 Element 的 `definition` 并保存
              - CLI 将完整目标 Definition 写回对应的 Element Declaration `MODIFIED` Entry
          - name: 微调或删除 Section 内容
            body: |-
              - 用户修改 Section 正文、Acceptance Cases 或删除 Section 中部分内容并保存
              - CLI 将该 Section 写为 `MODIFIED`
          - name: 增加、删除或改名 Section
            body: |-
              - 用户新增完整 Section、删除整个 Section，或修改现有 Section 标题并保存
              - 新 Section 写为 `ADDED`，删除的 Section 写为 `REMOVED`，标题修改写为旧 Section `REMOVED` 与新标题 Section `ADDED`
          - name: 混合支持与不支持编辑
            body: |-
              - 用户同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
              - CLI 保存支持的修改，忽略其它修改
              - Neovim 在 status bar 提示被忽略的修改，成功刷新后显示 CLI 接受的目标内容
          - name: 保存无效目标
            body: |-
              - CLI 拒绝写回并返回错误诊断
              - Neovim 保留用户的右侧草稿，左侧仍不可编辑
          - name: 刷新先后与无效输入
            body: 同一 Change 连续更新，较晚启动的投影先完成。早请求随后返回不得覆盖它。再次刷新发现目标无效时撤下过期对比并提示，保留未保存草稿；首次即无效时不创建审阅 tab。
          - name: 无数据写回与视图状态
            body: 退出 0 且 stdout 是 `{"success":true}`，在原 tab 刷新接受的投影。保留文件、窗格、左右光标与视口、展开状态和列表宽度，缩短的内容将光标限制在有效范围。
  element:optimization:
    declaration:
      identity: optimization
      kind: element
      parent: quality
      title: Optimization
      definition: Optimization 是 Quality 中可选的实现改进活动。在保持目标语义和项目行为的前提下，独立发现有实际收益的机会，按委派只读评估或实施、验证并交付改进。是否继续投入及是否复审由主 Agent 判断，纠正已有行为偏差属于实施工作。
    sections:
      - name: 读取完整优化依据
        body: 整体 Review 的发现处理后，主 Agent 可委派 OPT。委派前，主 Agent SHALL 确认发现已按性质和实际影响处置、必要的独立复审已完成，且复用的 Review 证据仍适用于当前实现。复审范围由实际影响决定；单有修正提交不机械要求新的 full-change Review。Optimizer SHALL 从实施检出的代码、Change Plan 和目标语义独立判断，结合项目证据与相关的既有 OPT 交付评估当前实现，不读取 Review 评价或原始 `.quality.json`。该混合正式记录可能出现在 `changed-files` 中；Optimizer 只从 Opt Context 的 `related` 读取既有优化交付。首次覆盖整个 Change，后续可缩小范围。每次以当前实际状态为准，既往结论须核实是否仍适用。
        acceptanceCases: []
      - name: 优先消除不必要复杂度
        body: |-
          Optimization SHALL 优先识别可删除或简化的不必要复杂度。

          - **正确实现含冗余复杂度**

            - 删除或简化可保持行为
            - Optimization 将其作为候选事项

          抽象增加、合并或删除 SHALL 按对职责、控制流和修改局部性的具体收益判断；函数、文件、层数和体积本身不决定优劣。
        acceptanceCases: []
      - name: 优化必须存在的工作
        body: |-
          Optimization SHALL 评估必要工作是否可通过更合适的算法、数据结构、控制流、I/O 或资源使用提高效率。

          - **必要工作存在可证明低效**

            - 更合适实现可保持目标语义
            - Optimization 可形成候选事项
        acceptanceCases: []
      - name: 只选择有价值且可验证的事项
        body: Optimizer SHALL 按具体代码证据、行为保持依据、实际收益、成本风险与可执行的验证方法选择改进。保持约定改进成果、实施约束、适用模型语义和行为，遵守用户的范围、预算、收益及停止条件。无法证明收益时暂缓，没有新证据或实质进展的重复尝试应停止并说明处理结果。
        acceptanceCases: []
      - name: 语义变化形成新 Change
        body: 改变目标语义的改进建议 SHALL 交回主 Agent，采纳时形成新的 Change。当前实现已经偏离本次意图或目标承诺时，按本次 Change 的发现处理。
        acceptanceCases: []
      - name: 无需继续优化时完成
        body: 主 Agent SHALL 导入每次实际交付，按结果、风险与预期价值决定继续或结束。确未执行时记录简短理由。只读或没有保留改动的工作仍有实际交付。优化结束时，主 Agent 对累计保留改动判断验证及独立复审需要。核对原独立评价的适用性。默认改变多个入口或持久数据依赖的机制、风险重大或行为保持仍有明显不确定性时独立复审；影响明确、风险低且验证充分时可依靠已有证据。
        acceptanceCases: []
      - name: 委托内执行与局部验证
        body: 默认一次委派由 Optimizer 自主发现、评估、选择、实施和验证改进，按独立改进分别提交后在 Exchange 统一交付。实施前 SHALL 建立当前行为的可信证据，实施后验证实际结果及受影响的调用方和组合行为。只读委派评估机会并给出建议，保持实施检出不变。
        acceptanceCases: []
      - name: 按证据处理问题
        body: 优化引入的问题 SHALL 依据 Git 和实际故障局部修正或撤销，验证恢复结果，保留其他可靠工作。优化前已存在的缺陷由 Optimizer 提供证据，主 Agent 按普通发现处理。中断时依据原委派、Git 和实际工作区恢复，不能把已提交但未交付的工作当作完整结果。归属或恢复不可靠时暂停受影响的工作，交主 Agent 处理；仍无法确定时由用户裁决。
        acceptanceCases: []
      - name: 按实际影响确定文件范围
        body: |-
          Opt SHALL 以当前 Change 目标和证据化影响为界，按需追踪调用、依赖及其他调用方，允许必要的实现/测试文件新增、删除或移动，不固定为原文件列表或一层依赖。

          - **公共辅助函数**：优化当前 Change 新增的查询逻辑需要调整其调用的公共辅助函数，可以纳入，但必须检查其他调用方；顺便重构另一套无关查询系统超出本次委托。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 下列场景 SHALL 核对优化对目标行为的影响及其职责边界。
        acceptanceCases:
          - name: 一次委派覆盖完整改进
            body: G1 的解析和 G2 的查询均可简化。首次委派未指定候选，Optimizer 自行取得两处现有行为的证据，验证改进与组合效果，分别提交两项独立改进，一次交付。主 Agent 可只针对 G2 继续委派。
          - name: 行为变化与现有缺陷
            body: 去除重复输入能降低开销，但目标要求保留重复项。Optimizer 保持原有输入语义，把改变这一约定的建议交回主 Agent。另一入口在优化前已经丢失重复项，须作为当前缺陷交回处理，不能以放弃优化结案。
  element:optimizer:
    declaration:
      identity: optimizer
      kind: element
      parent: internal-agents
      title: Optimizer
      definition: Optimizer 是在与主 Agent 隔离的上下文中独立评估和执行行为保持改进的 Internal Agent。它对授权范围内的取证、选择、修改、验证、提交和交付负责，只读委派限于检查和建议。它不承担独立 Review、目标裁决、质量历史写入或 Change 收束。
    sections:
      - name: 独立取得 Optimization 依据
        body: Optimizer SHALL 从主 Agent 指定的原始项目根、Change 名和编号取得 Opt Context，进入它指明的实施检出。独立读取 Change Plan，按 `model/expected.md` 取得目标语义，核对实际代码、项目证据与相关优化交付，不读取 Review 评价，不把其他 Agent 的判断当作事实。委派无效或范围有歧义时，报告主 Agent，保持实现不变。
        acceptanceCases: []
      - name: 交付结构化 Optimization 结论
        body: Optimizer SHALL 在本次 Exchange 交付完整结果，只向主 Agent 返回文件位置与简短摘要。受托改进时对实际保留内容、收益、行为保持依据、分项提交、验证结果及遗留事项负责；只读时说明值得考虑的机会和依据。两者都给出后续建议，由主 Agent 决定投入、验证和独立复审。
        acceptanceCases: []
      - name: 在委托范围内修改并测试
        body: Optimizer SHALL 在授权内自主调查、选择并完成有证据支持且保持改进成果、实施约束、目标语义和行为的改进。可追踪实现和测试的实际依赖，按需新增、删除、移动或修改相关实现和测试。先建立行为证据，改动后运行相关局部测试，按项目提交指导为每项保留的独立改进创建提交。写入还包括本次 Exchange 中的交付与自己的工作资料。只读时只允许写入这些本地资料。
        acceptanceCases: []
      - name: 保存进展并可靠恢复
        body: 接续中断工作时，Optimizer SHALL 依据主 Agent 的明确恢复指示，按原编号和授权核对 Git、工作区与已有证据，保留可信进展，重新核实未完成或证据失效的工作。任何执行者都须保护与本次优化无关的工作和历史。归属或恢复不确定时暂停相关工作并报告具体证据。
        acceptanceCases: []
      - name: 负责问题分流与取舍
        body: Optimizer SHALL 处理自己引入的问题，局部修复或撤销并验证。优化前的缺陷、契约冲突和范围外有价值的发现附事实、影响和建议交回主 Agent。优化权限不包括改变目标或顺手修复既有缺陷。继续推进不受影响的工作。
        acceptanceCases: []
  element:participants:
    declaration:
      identity: participants
      kind: element
      parent: collaboration-structure
      title: Participants
      definition: Participants 是 Realization 中参与意图授权、语义判断与项目落实的行为主体。由用户与 Agents 组成：用户保留意图与关键授权；Agents 依据 Semantic Model、Change、用户决策与项目证据推进 Realization，并通过 Interaction Surfaces 完成查询、投影与确定性操作。
    sections:
      - name: 由用户与 Agents 组成
        body: |-
          Participants SHALL 由用户与 Agents 组成。

          - **识别协作主体**

            - Realization 分配授权或执行职责
            - 职责归属于用户或适用 Agent
        acceptanceCases: []
      - name: 用户保留意图与关键授权
        body: |-
          Participants 的协作结构 SHALL 保留用户对意图与关键事项的授权权力。

          - **需要关键授权**

            - 事项必须由用户判断
            - Agents 等待用户授权
        acceptanceCases: []
      - name: Agents 依据语义与证据推进
        body: |-
          Participants 的协作结构 SHALL 由 Agents 依据 Semantic Model、Change、用户决策与项目证据推进 Realization。

          - **Agent 推进工作**

            - 用户已提供必要授权
            - Agent 使用规范语义与证据继续落实
        acceptanceCases: []
      - name: 通过 Interaction Surfaces 操作
        body: |-
          Participants SHALL 通过 Interaction Surfaces 完成查询、投影与确定性操作。

          - **需要确定性查询**

            - Participant 需要模型或 Change 信息
            - 通过 Interaction Surface 获取结果
        acceptanceCases: []
  element:post-propose-validation:
    declaration:
      identity: post-propose-validation
      kind: element
      parent: propose-workflow
      title: Post-propose Validation
      definition: Post-propose Validation 在 Propose 交接前核对设计依据、目标语义和计划的一致性，按修订影响确定复核范围。普通修订校验完整目标及任务，新建或复杂修订还审阅完整生效差异。报错阻塞就绪，警告按影响披露。
    sections:
      - name: 计划一致性复核
        body: |-
          Propose SHALL 从确认意图核对实际 Change Plan 和 Expected Semantic Model，检查遗漏、矛盾与无意增加的约束。新建与复杂修订对照完整最新 Decision Records、确认的 Design Summary 和后续裁决检查整个 Change；普通修订按实际影响复核。核对相关层级及未改动的承诺原文，不能以文件间相符代替忠实性。

          检查方案能否实现每项改进、验证能否揭露单项或组合失败，以及是否遗漏工作，包括声明 `## Goals: none` 时。按 [任务依据](element:tasks-document) 核对未跳过目标实际交付的引用与验证方向，单独复核跳过决定及剩余证据。识别需落实的 Section 或被移除宿主的覆盖缺口；实质遗漏补齐并复核，纯模型调整引起的警告在审阅中列名说明理由。历史引用只供追溯。

          能按来源确定的错误直接修订，实质取舍呈现影响并逐项请用户裁决。校验错误或计划检查失败阻塞就绪；无误继续，无须逐件批准。Apply 核实就绪，不重复形成过程。
        acceptanceCases: []
      - name: 完整机制自查
        body: |-
          Propose SHALL 用适用的边界或竞争事件序列检验完整机制、不变量、时序、异常行为及验收结果，具体推演初始状态、事件顺序与预期结果，并检查实现方案能否落实这些结果；只列出场景名称不构成机制检查。发现问题时 SHALL 区分表达或推导错误与缺失决策。前者依据已确认设计修正，后者先向用户询问；结构合法与引用有效不能证明机制正确。

          SHALL 对支撑实施方案达成验收结果的关键假设应用方案评估要求：复用仍适用的证据，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，独立判断方案是否可行及能否在约束下达成预期结果，并向用户表达判断和关键理由。用户确认不自动成为可行性证据；方案失败本身不证明意图理解错误或目标不可实现。先定位事实判断、方案或意图理解中的问题，不能因自身方案失败就要求用户重述已清楚的意图。

          - **已采纳路线遇到反证**：来源已确认路线，但项目证据否定关键假设时，指出实际问题并按缺口处理规则修订或返回 Explore，不据确认宣称可行。
          - **推演中的方案失败**：先复核方案及假设；只有证据暴露意图歧义或约束冲突时才请求对应裁决，不能把一个方案不成立等同目标不可能实现。
        acceptanceCases: []
      - name: 收尾确定性校验门禁
        body: |-
          Post-propose Validation SHALL 在计划一致性复核与用户裁决后的最终制品上执行确定性校验作为收尾门禁：普通修订运行 `xirang validate --change "<name>"`，联合校验整个目标、绑定记录的已确认结构和任务。新建及复杂修订运行 `xirang validate --change "<name>" --preview` 并审阅生效差异；报错阻塞 Apply 就绪声明，最多修复一轮、复检一次，警告本身不阻塞。普通修订和完整收尾均 SHALL 对照当前目标语义、项目证据与用户决定判断每条警告；妨碍兑现承诺的问题须在交接前解决，说明新增或变化的决策影响。格式修复 SHALL 仅重述已有承诺，不得为了满足校验器而新增限制或行为；修复后 SHALL 重新核对受影响的语义结论。

          - **报错阻塞 Apply 就绪声明**

            - 确定性校验返回报错
            - SHALL 阻塞 Apply 就绪声明
            - SHALL 最多修复一轮并复检一次

          - **修复后报错残留**

            - 修复一轮并复检后仍有报错
            - SHALL 保持阻塞并报告残留报错

          - **仅警告不阻塞**

            - 确定性校验仅有警告且语义就绪已满足
            - 警告本身 SHALL 不阻塞 Apply 就绪声明
            - SHALL 说明警告对用户判断的影响；已审过且影响未变的警告不重复说明

          Propose 的工作流提示 SHALL 只引导只读预览，不调用归档或写入正式模型。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 按实际输入、处置与结果判定。
        acceptanceCases:
          - name: 跳过与真实遗漏并存
            body: G1 取消导出，保留历史引用；S2 仍需实现且仅 G1 引用。按取消范围修订目标，为 S2 补齐实际负责的目标及引用，不能以跳过代替交付。若另有无需实施的 S3，审阅时列名说明理由。
          - name: 只跳过部分验证
            body: 用户只跳过一项验证，原业务承诺仍然有效。核对剩余依据，不能把跳过当成取消业务要求；对是否仍须交付存在实质歧义时请用户裁决。
          - name: 遗漏与矛盾
            body: 重试上限已从 3 次裁决为 2 次，记录和 Delta 均为 2 次，提案仍要求 3 次，修订提案；若只在历史背景中准确提及 3 次则无冲突。即使 Goals 声明为 none，仍需独立落实的验证目标被漏掉也阻塞就绪。
  element:project-build-role:
    declaration:
      identity: project-build-role
      kind: element
      parent: agent
      title: Project Build Role
      definition: Project Build 是 Agent 构建或重建 Semantic Model 的工作身份。它在用户授权的探索范围与声明的权威依据下，编写完整的 Candidate Semantic Model，使用 CLI 做只读校验，向用户呈现 valid Candidate 与 review digest；仅在用户确认后，由 CLI 将 Candidate 原子提升为 Semantic Model。
    sections:
      - name: 在授权边界内写入 Candidate
        body: |-
          Project Build Role SHALL 在用户授权范围与权威依据下写入 Candidate Semantic Model 与临时 `build.md`。

          - **Project Build 需要编译语义**

            - Agent 已获得范围和依据授权
            - 它只在 Candidate 工作区写入构建制品
        acceptanceCases: []
      - name: 呈现 Candidate 并请求确认
        body: |-
          Project Build Role SHALL 仅在完整 Candidate 通过 deterministic validation 与 clean-context semantic review 后，向用户呈现 Candidate、Formal comparison、审查信息与 review digest，并请求用户确认精确版本。

          - **Candidate 完成全部审查**

            - CLI 返回有效 digest 且 semantic review PASS
            - Agent 请求确认而不自行作出授权决定
        acceptanceCases: []
      - name: 通过 CLI 推进确定性门禁
        body: |-
          Project Build Role SHALL 使用 CLI 执行 Candidate 校验与经授权的 promotion，SHALL NOT 手工重做这些确定性操作。

          - **用户确认当前 Digest**

            - Agent 获得精确版本授权
            - 它调用 CLI promotion
        acceptanceCases: []
      - name: 编排 Modeling Decision Gate
        body: |-
          Project Build Role SHALL 识别会改变目标 Semantic Model 的未决选择，向用户提供受限选项，并将裁决作为例外 provenance 记录到 `build.md`。

          - **实现证据不能唯一确定用户意图**

            - 多个目标语义与现有权威相容
            - Agent 暂停相关编写并请求用户裁决
        acceptanceCases: []
      - name: 委托 Clean-context Semantic Review
        body: |-
          Project Build Role SHALL 将 structurally valid Candidate 的审查入口和权威依据交给通用 read-only clean-context subagent，SHALL NOT 将自身完成声明作为审查证据。

          - **Subagent 返回阻塞 Finding**

            - semantic review 返回 BLOCKER 或 HIGH
            - Agent 修正 Candidate 或返回 Modeling Decision Gate
        acceptanceCases: []
      - name: 执行 Promotion 后检查
        body: |-
          Project Build Role SHALL 在经授权 promotion 后执行 Candidate status、四分区目录和 Formal validation 检查，并只在全部满足时报告完成。

          - **Formal validation 失败**

            - promotion 命令已经成功但 post-check 失败
            - Agent 报告当前状态且不自动重试 promotion
        acceptanceCases: []
      - name: 初始阶段检测 subagent 可用性并询问模型
        body: |-
          Project Build Role SHALL 在初始询问阶段（与探索范围选择同时）检测当前环境是否可用 subagent，可用时询问用户 subagent 应使用什么模型。

          - **检测 subagent 可用性**

            - Build 启动且用户已选择探索范围
            - Agent SHALL 检测当前环境是否提供 subagent 能力
            - 可用时 SHALL 询问用户后续 subagent 使用什么模型

          - **Subagent 不可用**

            - 当前环境无法提供 subagent
            - Agent SHALL 继续使用自身模型完成迁移工作
            - 非复制改写仍应由 Agent 选择内容归属
        acceptanceCases: []
      - name: 审查已恢复内容不复活退役语义
        body: |-
          Project Build Role SHALL 在委托 clean-context semantic review 时，要求 subagent 检查 recovered legacy/formal 内容是否匹配当前行为且不复活退役词汇或已记录排除项。

          - **Review 发现已恢复内容包含退役行为**

            - subagent 发现 recovered 内容正向使用已排除的语义（如 Spec store、architecture-delta.c4 持久化、impact-sweeper）
            - review 返回 BLOCKER 或 HIGH finding
            - Agent 修正 Candidate 后重新审查
        acceptanceCases: []
      - name: 区分用户与 Agent 修改后的 promotion 处理
        body: |-
          Project Build Role SHALL 在 promotion 前重跑 `candidate validate --json` 并核对之前独立审查的 digest。无论谁修改 Candidate，已知修改或 digest 不同均 SHALL 使原审查及用户确认失效；Agent 须重新发起 clean-context review，再请求用户确认新的 review digest。用户手动编辑不构成确认；此规则不依赖是否有 Record。多次 review 和重新验证是预期流程。

          - **用户修改 Candidate 元数据**

            - 用户修改已审 Candidate 的 `candidate.yaml`，其他 Candidate 文件不变
            - 重新验证产生不同 digest；须重新独立审查并取得用户对该 digest 的确认才可提升。
        acceptanceCases: []
  element:project-tooling-configuration:
    declaration:
      identity: project-tooling-configuration
      kind: capability-specification
      parent: cli
      title: Project and Tooling Configuration
      definition: Project and Tooling Configuration 是 CLI 中建立和维护息壤项目及其工具环境的能力。它通过相应 CLI commands 初始化和更新息壤工作区，读取和管理项目配置，选择、安装、刷新与同步 Agent 工具集成，并维护息壤托管的 Agent 工作面及其 instructions、templates 与 references。
    sections:
      - name: Scope and Non-goals
        body: Project and Tooling Configuration SHALL 建立和维护工作区、配置及所选 Agent 工具集成，交付完整公共/阶段工作面和所需专项指导。它负责配置与交付的一致性，用户设计判断、Candidate 语义编写及项目实现由相应工作身份承担。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          系统 SHALL 通过 setup 建立新工作区并保留已有用户内容，不索取 Project Definition，不创建任何模型种子；正式模型由后续 Build 或首个 Change 建立。所选工具获得 common、六个阶段 skills、支持的内部 Agent 制品及共享 references。

          工作面 SHALL 支持 common 的自然语言阶段入口与直接阶段入口。补齐缺少公共指导时保留已选阶段，不循环加载；公共基础、阶段流程、专项规则各有唯一来源，按需加载并在同项目有效上下文中复用。复用不取消模型、Record、配置、Git 或 Quality 状态检查。

          语义写作、Design Record 和默认结构分解指导 SHALL 由框架单一来源交付，Build/Explore/Propose/Snack 按工作触发读取，不运行时依赖用户级 problem-framing skill。受管新增/更新/删除按明确名单定位，保留用户方法、skill 和未登记内容。物理路径通过平台 API 定位，Windows、macOS、Linux 等价。

          项目配置 SHALL 承载当前项目基础设置和作用域明确的偏好，AGENTS.md 承载普遍约定，全局工具设置单独管理。setup/help/config/YAML 使配置可发现；config project 返回有效值，config check 只读详细解释有效性、来源、范围与诊断；字段定义、说明和默认值一致。common 取得 context，修改协议按需加载，授权修改后重读验证，不自动保存模型建议。

          architecture.outline.definitionDepth SHALL 为非负整数，默认 2，共享默认值用于 setup、有效数据和 outline；显式 Definition projection 使用该默认，--definition-depth 仅覆盖当前调用，不裁剪层级树或控制浏览器展开。

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          公共、阶段与内部角色工作面 SHALL 按 hook 表交付各点的附加指导：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，各阶段与内部角色只取得自身点的内容，与共同 context 分离。没有内容时采用内置指导，内部角色不继承阶段内容；hook 内容不自动形成模型内容，已确认设计正常交接。配置说明、查询、校验、生成面与 `.xirang/hooks.md` 使用同一张 hook 表。

          项目和工具配置命令 SHALL 在默认模式交付必要结果与可行动的诊断，在 JSON 模式一次交付且不交互。必要的工具选择、迁移或重置确认未满足时不得代选或实施待确认操作。项目配置错误及对应警告直接引导 Agent 询问用户尚未决定的处理方式。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          配置缺失/损坏时 SHALL 由用户或委托 Agent 处理，查询/check/update 不恢复。不兼容内容原样保留并明确诊断。

          非法 definitionDepth 的普通读取 SHALL 告警并回退 2，check 报错误；其他合法配置可用。指导不可用、状态已变或正文丢失时须重新取得，不能用静态复用绕过适用门禁。受管同步只更新明确对象，不覆盖用户专用指导。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 项目与工具建立
            body: 用户只选择工具即可建立配置和对应工作面，不产生正式模型，所有公共/阶段入口可达。
          - name: 自然语言与直接入口
            body: 只加载 common 后说“探索一下这个需求”时进入 Explore；直接加载 Explore 时补齐 common，已选阶段不变。
          - name: 默认深度与覆盖
            body: 配置 definitionDepth 为 4 时有效查询和未被参数覆盖的 Definitions 使用 4；缺失默认 2，非法值普通读取回退 2 且 check 报错，命令覆盖不改配置。
          - name: 内容保护
            body: 已有配置含自定义方法、注释和排版，刷新工具工作面不改原文件，不能解析时同样保留。
          - name: 跨平台受管交付
            body: Windows、macOS、Linux 同步后，语义写作/Design Record/default refinement 引用指向可读同版本指导，用户文件不被覆盖。
          - name: 阶段指导贯通
            body: 项目关闭所有扩展，只配置 hooks["explore.before"]：update 后Explore 与 Apply 入口各有自己的读取指令，Apply 读取结果为空且不沿用 Explore 内容，配置查询与 check 显示正确作用范围。
  element:project.root:
    declaration:
      identity: project.root
      kind: project
      parent: null
      title: 息壤（Xirang）
      definition: 面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。它包含表达项目应该是什么的 Semantic Model、承载新的演进意图的 Change，以及负责落实这些意图的 Realization；三者共同使 Agent 能够基于统一的项目认知完成需求探索、方案形成、代码实现、独立审查和变更收束。
    sections:
      - name: 以用户意图驱动项目演进
        body: |-
          息壤 SHALL 以 Semantic Model 表达用户意图，以 Change 承载新的演进意图，并通过 Realization 落实项目构建与变更。

          - **推进项目演进**
            - 用户表达项目目标或新的变更意图
            - Agent 依据相应 Semantic Model 或 Change 推进 Realization
        acceptanceCases: []
      - name: 保留用户授权
        body: |-
          息壤 SHALL 由用户保留意图确认和无法由语义与项目证据确定之决策的授权权力。

          - **遇到未决语义**
            - 目标层级、契约或关系无法从权威依据确定
            - Agent 请求用户裁决而不自行猜测
        acceptanceCases: []
      - name: 表达项目意图与范围
        body: |-
          息壤 SHALL 让用户表达项目行为、架构意图、所有权、边界与语义协作，构成 Agent 可在不发明重大决策的前提下编译的模型。Agent 结合适用项目要求完整表达用户意图，合理补全其成立所需的细节，使承诺的范围与强度有据可依。超出这些依据的能力作为建议交用户决定。

          - **Agent 编译一个 Change**
            - Agent 探索、提议、实现、验证、同步或归档一个 Change
            - 它 SHALL 将模型分区与 Element Contracts 视为同一个 Xirang Semantic Model 的组成来源
            - SHALL 只把实现代码用作当前证据
        acceptanceCases: []
      - name: 保持稳定成功标准
        body: |-
          息壤 SHALL 提供确定的 CLI 入口与生成的 Agent 工作流。通常由 Agent 形成 Change、落实目标并依据可复现证据和独立评价判断实施结果。每项改进都须达成，共同解决约定的问题；落实结果须符合本次约定及项目的长期承诺。通过 Apply 完成实施时，除非用户明确要求跳过，须取得对完整 Change 的独立评价；主 Agent 负责解决已证实的偏差，确认必要验证成立。

          用户掌握收束授权。用户知悉未完成工作与审查情况后也可选择直接交付。交付以一次归档校验并应用 Semantic Delta、封存 Change；放弃只封存，不应用 Delta。归档结果不证明实施或审查完成。CLI 的旧版本用法不保证在新版本中继续可用，允许用户与 Agent 协作完成升级适配。

          - **Change 达到稳态**
            - 一个 Change 完成
            - 项目持续承诺的外部可观察行为 SHALL 由 Element-owned Contracts 表达
            - 其架构意图 SHALL 由稳定 Elements、refinement containment 与类型化语义关系表达
            - validation SHALL 在提升前检测不完整或矛盾的 source
        acceptanceCases: []
      - name: 维护全局语义不变量
        body: |-
          非空语义模型 SHALL 恰有一个 Project Root；每个非根 Element SHALL 恰有一个 parent；稳定 Element identity SHALL 独立于 containment path；每个 Element Contract SHALL 有一个显式 owner Element；contract required 的 Elements SHALL 具有真实契约。

          - **source 不完整**
            - 绑定、层级决策、契约、关系端点或必需策略无法从授权 source 确定
            - 息壤 SHALL 报告审查缺口
            - SHALL NOT 从文件名、imports、calls、source 布局、文本相似性或 catch-all owner 推断该决策
        acceptanceCases: []
      - name: 独立产品与持久工作区
        body: |-
          息壤 SHALL 通过唯一 `xirang` CLI 与 `.xirang` workspace 独立运行。Setup、Project Build、Candidate、formal source 与 history SHALL 具有明确边界，且不得存在 migration 或 history fallback semantic stores。

          - **项目 setup 或 build**
            - 息壤创建 setup skeleton 或 Agent 构建 Candidate
            - generated workflows SHALL 使用当前 Xirang identity 和统一 Semantic Model
            - retired bootstrap/migration workspaces SHALL 仅归档为 history evidence
            - runtime SHALL NOT 消费这些 retired inputs
        acceptanceCases: []
      - name: 证据门禁的源提升
        body: |-
          Candidate 模型与本次用户要求 SHALL 在 `.xirang/candidate/` 中保持隔离，直到记法、identities、policies、relationships、平台行为与 rollback path 通过 validation，且用户明确授权当前 `reviewDigest`。

          - **Candidate 有未解决缺口**
            - required validation 或 human decision 缺失
            - formal `.xirang/model/` SHALL 保持不变

          - **用户确认后 Candidate 改变**
            - `build.md` 或 Candidate source 在用户确认后发生变化
            - prior authorization SHALL 失效
            - promotion SHALL 要求新的 valid `reviewDigest`

          - **Promotion 成功**
            - confirmed digest 仍新鲜且原子转换完成
            - formal `.xirang/model/` SHALL 被完整替换
            - previous formal source SHALL 保存在 `.xirang/history/`
        acceptanceCases: []
      - name: CLI 与运行时 Agent 的分工
        body: |-
          息壤 SHALL 在设计和实现 CLI 能力时，先判断运行时 Agent 能否利用已有信息与工具完成任务，再根据可核实的可靠性或效率收益判断程序化实现是否值得维护。CLI 提供可复现的事实、权威信息的获取途径和必要操作，负责适用的身份、权限、有效性、并发与原子写入保障。运行时 Agent 在授权范围内取得上下文、判断意图、选择方法并验证结果。原意或历史依据无法可靠确定时，保留原件并请用户裁决。

          验证 SHALL 区分程序保证与协作结果。实现须符合 [Change Plan](element:change-plan) 中对本次演进有约束力的要求及目标模型的全部适用规范。程序保证按其适用条件和要求核实，工作流从实际入口查到要求的结果；仅凭最终结果不能判定过程约束是否满足。验证投入与产品承诺分别确定。交给 Agent 的判断以实际任务中能否取得所需信息、保留原意、完成任务或在依据不足时停下询问为准。评估效率时须计入工具调用、交互和返工。
        acceptanceCases: []
  element:propose:
    declaration:
      identity: propose
      kind: element
      parent: intent-first-path
      title: Propose
      definition: Propose 是 Intent-first Path 中形成和修订 Change 的阶段。它依据确认意图、有效 Summary 和适用 Record 组织 Semantic Delta 与 Change Plan，处理直接裁决及 Apply 交来的裁决，判断修订影响并核对目标语义、计划和任务的一致性。它交付可实施的 Change，不实施项目、更新正式模型或关闭 Change。
    sections:
      - name: 查缺补漏与决策确认
        body: |-
          Propose SHALL 在确定 Change 影响范围时，将受影响的 Semantic Model 与当前实现分别对照用户当前意图。两者均是判断依据，不能代替意图。即使字面上没有冲突，只要有依据认为既有规则、约束或设计决定可能妨碍目标，也须查明其原本解决的问题、理由今天是否成立，以及沿用或调整对当前结果的影响。已确认意图决定的关联修订随 Change 编入 Delta、同步计划并说明；仍需在沿用原承诺与采用当前方向之间作实质选择时，说明依据、后果与建议，请用户裁决。不扩大到无关历史问题。

          推荐方案或认定方案就绪前，复用仍适用的决定和证据，主动补足所缺依据，独立判断可靠性、适用性、可行性与能否达成目标，向用户说明判断和关键理由。不限定证据来源。用户确认不证明可行，方案失败不直接证明意图理解有误或目标不可达。

          Propose SHALL 在已确认范围和方案内组织模型与验收案例，补全合理细节，保留仍准确的用户措辞。呈现草稿前和局部修订后，对照已确认设计与适用项目要求，逐一核对受影响分支的条件、动作、时序和结果，包括默认处理、错误处理与限制。表达或推理错误直接修正；每项用户决定只在其确认范围内生效。披露推导依据，不把推导标为用户确认。

          实质性选择按 common 的 Decisions 处理。选项及后果明确时直接请用户裁决。需探索方案、可行性或影响时，返回 Explore 解决后继续。用户要求直接成文、不追问或越过就绪建议，不提供缺失的决定；无法取得确认时报告阻碍，不写入依赖未决选择的内容。
        acceptanceCases: []
      - name: 编写完整 Semantic Delta
        body: |-
          Propose SHALL 以 Semantic Delta 完整表达本次持久模型变化，没有模型变化时声明空差量。

          - **目标设计已明确**

            - Agent 编译目标状态
            - Delta 完整表达新增、修改或移除的语义

          首个 Change 的语义基准为空时，Propose SHALL 以空基准编译全部目标单元，建模时包含项目选定的 Kind、唯一根以及目标所需的其他单元。修改或移除已有 Section 时核对其 Formal 原文；新增 Element 或 Section 的目标来自已确认设计，不要求从 Formal 读到尚不存在的对象。只读审阅不写入正式模型；不得用空基准替代损坏的已有模型。
        acceptanceCases: []
      - name: 编写完整 Change Plan
        body: Propose SHALL 以 [Change Plan](element:change-plan) 完整表达本次意图、价值、改进范围及影响、约定方案及理由、取舍、风险与验证策略，并依据实际工作形成 Tasks。保留用户指定次序及方案所需的技术约束，避免预猜实施细节。修订时保留既有进度、修正、细化与用户处置；若跳过影响成果或必要约束，按用户裁决调和 Change。对已经实现的工作核对其结果，不虚构目标。
        acceptanceCases: []
      - name: 完成 Formation 审查与确认
        body: |-
          Propose SHALL 在新建或复杂修订时默认连续编写完整 Change 后集中交用户审阅，用户明确要求交互推进时才 SHALL 按一项机制及其目标、验证方向分段展示实际草稿，听取反馈并继续；不按制品、Element 数量或写作依赖机械设置审阅轮次。无论模式，遇到影响当前目标的重大缺口 SHALL 先说明选项与理由、等待用户裁决；批量模式不授予猜测决策的权力。普通 Change SHALL NOT 设置用户接受整份 Change 的单独动作；用户审阅与反馈修订 Change，是否开始实现由用户的实施请求与 Apply 入口依据决定。同一 Change 的授权已达 Apply 且允许继续实施时：Propose 形成完整 Change 后呈现 Change 摘要即进入 Apply，不再停下等待集中审阅，用户可随时叫停；该摘要仍按审阅披露规则说明 Propose 自行补充的内容及其依据和制品位置，以及影响用户判断的警告、证据缺口与适用性例外，这些说明不阻塞进入 Apply；影响当前目标、需要用户裁决的缺口仍先停下等待。

          新建或复杂修订 SHALL 对照确认来源检查完整机制、制品一致性和适用边界/竞争序列，不以制品互相一致或 CLI 通过代替语义判断。新确认的决策及允许自主处理的可观察细节 SHALL 贯穿 Delta 与 Plan；推导内容不得写回为用户确认。影响当前目标的未决问题阻塞完成。

          草稿审阅 SHALL 呈现全部结构变化及其理由和语义影响，区分语义保留的组织调整与真正改变或移除承诺；用户确认不替代 Agent 对结构合理性和目标表达完整性的判断。该审阅不以逐 Element、逐层或逐 Section 审批为固定流程。

          Propose SHALL 交付与确认意图一致、可进入实施的 Change。形成就绪不等于落实项目；本阶段不实施项目、不把 Delta 应用于正式模型，也不关闭 Change。
        acceptanceCases: []
      - name: 遵循共享 Contract 语义
        body: Propose SHALL 以完整目标模型联合审视受影响 Elements 的 Declaration、Contract 和关系，覆盖承接或细化原有语义的 Elements。Contract 在宿主层级完整表达保证；按可独立演进的机制或规则体划分 Section，以 Section 为 Contract 的差量单位。具体验收案例写在 `Key Acceptance Cases` 中，与规则共同明确承诺。保留必要的跨层承诺，同层不重复维护同一义务。
        acceptanceCases: []
      - name: 编写完整 Definition 目标态
        body: |-
          Propose SHALL 为每个 ADDED 或 MODIFIED Element Declaration 编写完整目标态 Definition，SHALL NOT 以本次变化摘要、proposal 动机、design 实现方案或 Contract 义务代替 Definition；Contract-only Change SHALL NOT 为润色改写 Definition；过时或不完整的 Definition 按共享模型演进规则处理。

          - **已有确认边界**：复用 Design Summary 或记录中的确认依据，按建模规则完成完整目标 Definition。
          - **局部组织可确定**：有多个合适的表达或组织方案，但没有待用户裁决的实质选择；按本阶段的决策规则自主处理并提交审阅。
          - **存在实质决策缺口**：概念身份、职责边界或结构选择会改变已确认承诺或构成重大权衡；按本阶段决策规则处理，不猜测目标语义。
        acceptanceCases: []
      - name: 验证确认内容到目标语义的覆盖
        body: |-
          Propose SHALL 在审阅前对照用户确认、完整适用记录、计划与目标模型，核实承诺的条件、例外、数值、时序和正反例。新建和复杂修订检查整个 Change，普通修订检查受影响内容及其关联影响。已有语义满足时可确认 no-op。CLI 负责结构一致性，语义判断由 Propose 完成，不生成独立证明。

          影响当前 Change 的 pending 问题须解决，不能忽略后宣布就绪；不影响当前目标时记录理由。excluded 仅保留必要理由，informative 进入 Plan 或来源历史，不强写为 Contract 承诺。输出简明语义判断与未覆盖身份，不以位置存在或 CLI 通过证明语义完整；按适用范围补齐遗漏，缺决策先询问用户。豁免或无 normative 内容时显式声明无条目需覆盖。
        acceptanceCases: []
      - name: 审阅时披露自行补充与影响判断的信息
        body: |-
          向用户展示完整草稿或修订版本供审阅时，Propose SHALL 在会话中主动指出该版本中 Propose 自行补充的内容及其依据和制品位置，使用户能将其与此前已确认的设计区分；跟踪对象是编写或修订时自行补入的内容，不限于已在会话中出现的内容，用户新确认的决定不混作自行补充。首次审阅完整草稿时没有自行补充 SHALL 简短说明，不单独播报没有新决策，之后不重复未变的“无”。之后的审阅 SHALL 以用户上次审阅的版本为基准，只说明实质变化及其影响，包括由用户要求的改动连带改变的行为或验收结果；已审过且内容与影响均未变的事项不重复。SHALL 同时指出影响用户判断的非阻塞警告、证据缺口与适用性例外（已确认内容被判为不适用于本次 Change，或 pending 问题被判为不影响目标）及其理由；说明警告与证据缺口时区分 CLI 实际验证结果、Agent 语义判断与尚无证据的部分。“不阻塞”不等于可以等到结束总结或进入 Apply 时才说。可供查阅的制品不替代主动说明；写入 Change 而未向用户指出不算已披露。披露不替代重大决策的事先确认，也不要求用户逐项审批；不建立补充台账，也不向规范正文写入来源或确认状态。

          Propose 结束总结报告制品、校验结果与就绪状态，不在此时首次披露判断所需的信息，也不再按沿用确认、自行补充、新确认决策与未决事项复述。制品齐全与 CLI 校验通过 SHALL NOT 代替语义就绪判断；影响目标行为、范围或实现方案的未决重大决策 SHALL 阻止 ready-for-apply 声明；合理推导并披露的细节不因缺少单独确认而阻塞。结束总结 SHALL 区分实际 CLI 结果、Agent 语义检查发现与仍存在的证据缺口，以简明的检查发现及相关制品位置支持就绪结论，不以制品数量、引用合法或依赖声明代替实际覆盖、机制与可执行性检查。

          - **首次完整审阅**

            - Propose 为某 Contract 补了一个超时后的边界条件
            - 审阅时说明该补充、依据与位置；没有任何补充时简短说明“无自行补充”。

          - **修订后再审**

            - 用户只要求把超时从 30 秒改为 60 秒，这也改变了一个边界案例的预期结果
            - 再审时指出超时与该案例结果两处变化，不只说“已按反馈修改”，也不重列已审且未变的补充。

          - **适用性例外**

            - 一条已确认内容被判为不适用于本次 Change
            - 审阅时指出该条目与理由，不逐条复述已经落实的事项。
        acceptanceCases: []
      - name: 标识跨机制的高风险保证
        body: |-
          Propose SHALL 核对保证跨越不同机制时的实际风险，尤其是用户能否得到连续的结果。草稿审阅时，若失守会改变用户关心的结果，指出保证及对用户的后果。分组起草时包括与其他已知组的交互；新发现或实质变化的风险在下次征求反馈或报告就绪前说明。`design.md` 随方案说明实际风险及应对，不要求逐项列出保证或涉及的机制。

          对多步骤保证 SHALL 推演中断或部分成功时允许的状态、要求的结果及须拒绝的状态。按适用范围分别落实到本次方案或长期承诺。可独立验证的部分仍作为同一 Change 的目标，不因涉及多个机制、目标数量或保证数量而建议拆为多个 Change。
        acceptanceCases: []
      - name: 写明保证的适用边界
        body: Propose SHALL 按共享语义写作规则检查承诺的实际含义。不同的入口、输入来源、环境或其他条件会使合理读法产生实质不同的义务时，写清有依据的适用边界。持续约束由目标 Contract 表达，仅限本次的要求及方案取舍由计划表达。意图不明或需要改变已确认承诺时，先解决决策缺口。验收依据可区分的决策情形，不要求穷举自然语言措辞或格式组合。
        acceptanceCases: []
      - name: 按影响修订已有 Change
        body: |-
          Propose SHALL 统一处理用户直接要求和 Apply 转交的修订。根据语义复杂度、不确定性和对既有承诺的实际影响决定检查深度。Element、Section 与文件数量均不能决定复杂度，不另设评分。修订设计须已获用户批准，已明确的同一裁决不重复询问。

          目标明确、后果可直接确定时，直接修订相关制品，按已确认意图检查受影响承诺、验收结果、设计决定、目标和验证方向。检查以实际关联为界，无需整单重审。复杂修订执行完整的适用 Propose 流程。发现更广影响或未解依赖时扩大复核，必要时转入完整流程。每次修订均对当前 Change 做确定性校验。只有整个 Change 已就绪才可交回实施。

          对确认决定和合理补充，Propose SHALL 分别判断：目标、方案、工作或验证策略受影响则修订 Plan；目标模型不足以准确表达长期要求才修订 Delta。普通修订复核编辑及由此可能不准确或不完整的其他内容。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Propose SHALL 对照当前意图、既有承诺和实际影响判断是否就绪，说明风险并按授权交接。
        acceptanceCases:
          - name: 多个 Element 的普通修改
            body: 用户已确认两个 Element 的同一超时时间由 30 秒改成 60 秒，确认无其他依赖。直接同步关联目标、验收与计划并校验，无需重审无关内容。
          - name: 一个 Section 内的大量新增内容
            body: 同一 Section 中加入并发状态、先后顺序和失败处理。即使只改一个 Section 也走完整的适用流程，检查边界及竞争序列。
          - name: 裁决已经满足
            body: 用户裁决与现有 Contract 和计划一致，但需要保留该裁决。Propose 更新 Record，核实已有承诺后交回，不制造语义差量。
          - name: 已有设计与直接提议
            body: 有已确认的 Summary 时复用有效决定。用户仅说“加一个缓存”且无有效 Summary 时，先查明要解决的问题以及缓存是否为明确约束，不据此直接确定目标。
          - name: 约束没有字面冲突
            body: 用户只要求提高审查效率，未点名“逐项验证全部保证”。项目证据表明这项约束可能造成重复审查。Propose 查明它曾用来防止漏掉其他入口，对照如今的遗漏风险和返工代价。用户尚未决定是否保留原承诺时，先说明各选项和建议，请用户选择；已确认按各项改进的实际结果与风险取证时，直接修订受影响的旧约束并说明。
          - name: 整理表达与取消职责
            body: 用户说明“细枝末节的内容点的话，我觉得可以放权”。局部组织有多种合规方案且无实质权衡，Propose 自行选择并附依据呈现。删除一个 Element 会取消已确认承诺时，先取得用户决定。
          - name: 交互与已授权实施
            body: 默认在决定齐备后集中呈现完整草稿。用户要求分组时，呈现该组实际机制、目标和验证方向，听取反馈再继续。用户在 Explore 时说“实施”并同意经过 Propose 与 Apply，或审阅后说“开始实现”，整个 Change 就绪后披露补充、依据、位置及警告，继续 Apply，不索要整单接受；仍有扩大范围的缺口时先请用户裁决。
          - name: 形成结束
            body: 完整意图先行 Change 已通过校验，Delta 与三份 Plan 文档分工明确。仅授权 Propose 时，报告就绪，项目实现和正式模型仍未按该 Change 修改，Change 保持活动。
          - name: 漏归档会导致记录不可找回
            body: 两份绑定记录应随 Change 封存，若只提交一份就清理工作树，用户将无法从归档找回另一份。Propose 在审阅时直接说明这项后果，在设计风险中说明记录移动与 Git 交付的风险及应对。
          - name: 中间状态写入 Contract
            body: Build 复制了记录快照，确认前活动来源发生变化。Contract 写明快照可以留在 Candidate，但不能继续按原审阅版本提升。
          - name: 环境相关的保证
            body: 独立检出可复现自查依据，结果取决于 Git 配置与文件名编码。写明覆盖实际读取的已跟踪文件、未跟踪文件与目录内容；仓库本地 Git 配置覆盖与非 UTF-8 文件名是否排除仍需用户选择时，先取得决定。
          - name: 超出依据的保障作为建议
            body: 已确认的脱敏设计及适用项目要求均未涵盖刻意取与响应头相同值的 Cookie。认为值得扩大识别范围时，先请用户决定，不直接扩大 Contract。
          - name: 损坏输入不推断
            body: 已确认 update 不改写无法解析的配置，check 对无法解析的配置只报告 `CONFIG_UNREADABLE`，对可解析配置报告不可读的引用。成文和局部修订后都保留这一区别，不要求从损坏输入中推断旧引用。
      - name: 建立形成依据
        body: Propose SHALL 承接 Explore 形成的已确认 Design Summary，忠实编译已确认的决定。存在 Decision Record时核对 Summary 所依赖的版本，变化影响原结论或仍有冲突时先调和并重新确认。缺少有效 Summary 时，依据项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案及验证方式的理解，不把给定路线当成完整意图。复用已明确的内容，解决会影响目标的 Definition、Contract、结构与其他实质缺口。
        acceptanceCases: []
      - name: 使用决策依据
        body: |-
          Propose SHALL 在入口读取[Decision Recording](element:design-record) 的共享指导，通过 `xirang record list` 主动发现相关 Change-context 记录，不以 Summary 是否提及为前提。适用记录为已绑定到目标 Change 的记录及适用的未绑定 Change-context 记录；绑定到其他 Change 的记录不适用。目标 Change 确定后 SHALL 经 `xirang record bind <filename> --change "<name>"` 绑定所选的未绑定记录，绑定后记录保持活动。首次接手时完整读取当前记录，核对上下文与适用 Summary。编写相关部分确需核对时 MAY 使用 `record show <filename> --entry ...` 选择条目，不要求每段或每次局部更新前重读全文。

          Propose 与 Explore 共用记录。MAY 自主写入和维护 pending 问题、假设、建议；accepted、excluded 及既有确认的实质修改 SHALL 获用户允许，再经 CLI 局部更新，不将自行推导写成用户确认。有效上下文未发生变化时 SHALL 复用完整最新的记录内容；局部更新以 CLI 返回的本次差异及已知条目为依据。无法确定当前记录状态时重新加载后调和，不猜测或覆盖。

          SHALL 按需使用 `record status` 和 `record validate` 核对基准或格式。发生上下文压缩、会话切换、相关 Semantic Model drift 或无法确定当前记录状态时，重新建立完整依据。只编译已采纳且适用的规范内容，保留条件、数值、时序、例外与具体例子；结构部分编成匹配 Delta 或确认 no-op，不按实现关系重新派生。记录不是完整 Semantic Delta；一次性约束落实到计划，持续要求对照完整目标模型，说明材料按性质进入 Plan 或 provenance。

          无记录时 SHALL 核对用户明确豁免或本次无 normative 内容声明；未声明不得当作隐式豁免或确认内容已落实，先取得记录决策，不建立空记录。记录维护本身不要求返回 Explore；需要重新实验或方向重探时返回 Explore。

          Propose SHALL 记录自身及 Apply 直接取得的设计裁决，按共享协议维护并绑定首份或后续适用 Record。复用 Explore 已记录的内容。起草和审阅中出现的新来源也适用，修改相应制品前先完成绑定。若裁决仅确认已有语义，可以只更新 Record。无记录时不为凑齐流程创建空记录。
        acceptanceCases: []
  element:propose-role:
    declaration:
      identity: propose-role
      kind: element
      parent: agent
      title: Propose Role
      definition: Propose 是 Agent 形成或修订完整 Change 的工作身份。它编写 Semantic Delta 与 Change Plan，记录设计裁决、绑定适用 Record，组织相应的语义复核和确定性校验，不修改实现、正式模型或归档状态。
    sections:
      - name: 写入 Change 制品
        body: Propose Role SHALL 负责意图先行 Change 的创建与 Change 的设计性修订，负责完整表达本次约定及项目持久语义，分别编写 Change Plan 和 Semantic Delta。可通过 CLI 维护Decision Record、绑定适用记录：pending 问题可主动维护，accepted、excluded 及确认内容的实质修改遵循确认边界。其他写入限于所选 Change 的获授权制品，不实施项目、不改正式模型、不关闭 Change。
        acceptanceCases: []
      - name: 复用有效上下文并按需补读
        body: |-
          Propose 工作身份 SHALL 按修订范围和记录协议获取所需确认依据，在上下文有效期间复用最近成功读取且仍有效的记录内容、摘要与已知 identity；局部问题通过 `record show --entry` 选择读取，通过 CLI 局部更新，必要时用 `--diff` 核对变化。Semantic Model 读取 SHALL 从候选定位逐步展开到显式 identity 的完整 Declaration 与 Contract，不自动查询 impact 返回的全部 identities。

          上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Propose SHALL 重新建立完整依据。Agent MUST NOT 从旧摘要、路径、残余会话内容或实现证据猜测缺失的 Definition、Contract 或记录状态。完整 Contract 与 Acceptance Cases 不得被摘要、截断或改写。
        acceptanceCases: []
      - name: 维护裁决与确认依据
        body: |-
          Propose Role SHALL 复用仍有效的确认来源。缺少有效 Summary 时，以项目证据和针对性提问补足问题、目标、约束、范围、方案和验证方式，不能把用户提供的路线当成完整意图。独立核实方案、关键假设及影响当前目标的历史约束。既有语义和代码用于取证，不能替用户决定当前意图。可直接确定的关联修订落实并说明；涉及沿用原承诺还是采用当前方向的实质选择，先查明原目的、现状和后果，再按 common 的 Decisions 请用户裁决。需探索时转 Explore，已明确的内容不重复询问。用户确认不证明方案可行，方案失败不直接证明意图有误或目标不可达。

          通过 CLI 记录直接取得和 Apply 交来的设计裁决，复用 Explore 已记录的结果，选择并绑定适用记录。记录保持活动，直至随 Change 封存或经授权丢弃。按实际影响判断修订深度，组织目标语义、计划与确认来源的核对、用户审阅及确定性校验。说明补充、依据及缺口，整个 Change 就绪后才交给实施。
        acceptanceCases: []
  element:propose-workflow:
    declaration:
      identity: propose-workflow
      kind: element
      parent: propose
      title: Propose Workflow
      definition: Propose Workflow 定义创建与修订 Change 的指导入口、语义准备、影响分析、制品编写与收尾。它依据决策和实际影响选择相应的探索、修订与审阅方式。
    sections:
      - name: Propose 创建完整 change 制品
        body: |-
          系统 SHALL 提供 propose workflow，在不实施代码的前提下创建或更新 change，并生成 `proposal.md`、`design.md`、完整的 Semantic Delta 和 `tasks.md`。Workflow SHALL 在 semantic readiness 通过或用户明确 override 后才创建新 change，并 SHALL 将 graph 与 contract impacts 解释为同一 Semantic Model 的 module scopes。

          - **创建新 change**

            - 用户明确要求创建 new change
            - semantic readiness 已通过或用户已明确 override
            - 派生 change ID 不存在
            - workflow SHALL 执行 `xirang new change`
            - SHALL 按 artifact dependency order 生成 apply 所需制品

          - **Readiness 未通过时不创建 change**

            - semantic readiness 不完整且用户未 override
            - SHALL 报告缺失项并停止
            - SHALL NOT 创建 change directory

          - **更新 existing change**

            - 用户明确要求更新 existing change
            - SHALL 原地更新，保留已有工作与处置，按实际需要调和
            - SHALL 合并现有 artifacts、当前输入、Design Summary、formal model 与 implementation evidence 判断 readiness

          - **Workflow stage 边界**

            - 生成 propose skill
            - 声明 PROPOSE 只写目标 Change 制品，禁止修改 implementation 或正式模型
            - 允许通过 CLI 维护共享决策记录，pending 可主动维护，accepted、excluded 及确认内容的实质修改须用户允许；允许将适用记录绑定到所选 Change。除此之外不得任意写入 Change 目录外文件，不将记录权限视为正式实现权限

          - **New change ID 冲突**

            - 用户要求 new change 且 ID 已存在
            - SHALL 停止并要求另一个 ID
            - SHALL NOT 覆盖或自动改名

          - **Identity 不明确且 ID 已存在**

            - 用户意图未明确区分 update existing change 或 create new change
            - 派生 ID 已存在
            - SHALL 一次询问用户选择
            - non-interactive mode SHALL fail fast

          - **等价 artifact 结果**

            - 用户调用 propose
            - change directory 与完整计划 SHALL 完整创建
        acceptanceCases: []
      - name: Propose smart routing
        body: |-
          Propose SHALL 优先复用 conversation 中已确认的 `Design Summary`，忠实文档化已确认设计。它 MAY 依据已确认意图和建模规则完成局部模型组织，并在既定范围内自主处理细枝末节、组织案例和目标及修正表达或推导错误，不得自主大量扩写实质设计；新发现的待决事项 SHALL 按共享决策分级处理，属于用户裁决的重大决策点先说明选项与推荐，再一次一问等待用户确认。读法和后果明确时就地请用户裁决。若需要设计探索，发起处读取 `.xirang/references/explore/return.md`，问题解决后恢复 Propose。披露不能代替确认。没有有效 Summary 时 SHALL 通过项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案和验证方式的理解，不把用户给出的路线视为完整意图；解决影响目标且需要用户裁决的缺口及未决 Source decisions 后判断 semantic readiness，不得使用输入长度或技术关键词评分。Readiness 与 override 结果 SHALL 只存在于对话状态，不得写入 artifacts。

          Propose SHALL 复用已确认决定及仍适用的证据，在推荐方案或认定方案就绪前，独立判断方案是否可行、能否在约束下达成预期结果。SHALL 主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，并向用户表达自己的判断和关键理由。

          在 Documentation and gap handling 的证据判断之后、决定影响面与编写目标前，Propose SHALL 对照当前意图检查受影响的旧语义和实现。对可能妨碍目标的既有约束，即使没有字面冲突也调查引入目的、现有必要性及保留或调整的后果。依 common 的 Decisions 分流，直接修订确认依据已决定的偏差并披露；原承诺与当前方向之间尚有实质选择时交用户裁决。

          - **复用 Design Summary**
            - conversation 包含已确认的 Design Summary
            - Propose 说明正在复用，按决定的适用范围形成完整 Change
            - SHALL NOT 重新执行字符数或 detail score 判断

          - **Semantic readiness 不完整**
            - 必要设计依据缺失或影响目标的实质 Source decision 未决
            - Propose 列出具体缺口，可直接裁决的选项就地询问，需要设计探索时返回 Explore。
            - readiness 通过或被明确 override 前 SHALL NOT 创建 change 或写入制品
            - 新决策确认前 SHALL NOT 将依赖它的内容写成确定方案

          - **用户显式 override**
            - Propose 已报告 readiness 缺口且用户明确要求直接生成
            - Propose 接受 override 但 SHALL NOT 猜测影响 behavior 或 architecture 的关键决策；必要确认无法取得时报告阻碍

          - **无 Summary 的最低就绪条件**
            - 问题、期望结果、约束、影响范围、方案与验证方式均明确且不存在影响 Source 的未决决策
            - Propose 说明就绪并继续，不因涉及多个 subsystem 就强制返回 Explore

          - **测试安排分发**
            - 已确认测试策略含过时测试原因或一次性验证
            - 过时原因写入 design；tasks 只记录对应目标与要验证的结果，包括删除后的缺失结果，不预定测试文件、动作或一次性命令
            - Apply 在实施时判断具体测试更新、删除与一次性验证，不制造多余持久测试

          - **Routing decision 不污染 artifacts**
            - Propose 报告 readiness、缺失项或 override
            - 这些运行过程信息 SHALL 只保留在对话，不写入 Change 制品

          - **已有充分上下文**：复用已明确内容，继续成文，不为完成流程重复提问。

          可按已确认意图与框架规则完成的局部组织 SHALL NOT 作为独立的就绪阻塞；真正待裁决的承诺、范围或重大方案选择仍阻塞相关写入，显式 override 不提供缺失决策。
        acceptanceCases: []
      - name: Propose 状态输出保持收敛
        body: |-
          Propose SHALL 默认只在 readiness、blocker、草稿审阅与 final summary 节点输出流程状态；用户要求交互模式时 SHALL 在按机制展示草稿的审阅节点与用户讨论，而不逐制品播报进度。需要用户决定时 SHALL 一次询问一个问题。

          - **Readiness 状态**
            - Propose 完成 semantic readiness 判断
            - SHALL 报告 Design Summary reuse、readiness 或具体 gap

          - **草稿审阅**
            - Propose 展示完整草稿或修订版本
            - SHALL 披露自行补充及其依据和位置，修订时只说明相对上次审阅的实质变化，并指出影响判断的警告、证据缺口与适用性例外

          - **最终总结**
            - Propose 完成 artifacts、validation 与 report generation
            - SHALL 汇总 artifacts、errors/warnings、effective diff review 与 ready-for-apply 状态
            - SHALL NOT 按沿用确认、自行补充、新确认决策与未决事项四类复述，也不在此时首次披露审阅所需的信息
            - SHALL 区分实际 CLI 结果、Agent 语义检查与证据缺口，不以制品数量或引用合法代替实际覆盖，不另建补充台账
            - 影响目标或方案的未决决策 SHALL 阻塞 ready-for-apply

          - **Blocker 状态**
            - identity、source decision、validation 或 effective diff 阻塞流程
            - SHALL 报告必要 blocker，需用户决定时一次问一个问题
        acceptanceCases: []
      - name: 仅在 Propose 形成结构目标时应用拆分指导
        body: |-
          Propose Workflow SHALL 仅在形成或重组 hierarchy 时读取 normalized decomposition 指向的完整方法，并在框架约束内组织结构；已经确认的记录或 Summary 结构决定 SHALL 复用，不静默重做。局部组织与实质选择的处理 SHALL 使用本阶段的统一决策规则，不因记录部分确认或答案不唯一自动暂停。

          - **记录只确认部分结构**：保留已确认字段，对其余部分依据当前模型、意图和配置方法继续组织；需要改变确认决定或作出实质选择时，先请求用户裁决。
          - **Contract-only**：没有 hierarchy 形成或重组需求时，不加载分解方法，不因存在默认方法制造结构变化。
          - **指导不可读**：停止相关结构形成，不替换为另一个方法或从实现目录猜测目标。
          - **方法存在语义疑点**：按本阶段决策规则取证和判断；需要用户裁决时等待，不能以方法内的笼统逐层确认要求替代该判断。
        acceptanceCases: []
      - name: Propose 使用制品定义先行写作
        body: |-
          每个 artifact 写入前，workflow SHALL 读取 resolved definition，按 content boundaries 路由语义，再执行 artifact instruction 与 template。Delta Contracts SHALL 只包含 target-state 的 Sections 与 Acceptance Cases；Acceptance Case SHALL 描述特定条件下的可观察行为，SHALL NOT 规定实现结构、文档排版、说明性措辞、标题顺序或测试拆分，除非该精确表示本身就是可观察契约；完成 artifacts 后 SHALL 使用统一 change compiler 审阅 effective changes。

          - **Acceptance Case operations 通过 diff 审阅**

            - Agent 已完成 delta Contracts、design、结构目标与 combined validation
            - SHALL 通过 validate --change <name> --preview 显式请求并审阅 concise preview
            - 非预期 operation SHALL 阻塞 ready-for-apply 并要求修正 source

          - **Sections 按影响分析生成**

            - propose 创建 change-local Contracts
            - SHALL 结合已确认意图与完整方案确定实际需要修改的 Element identities
            - SHALL 读取 Formal Contract 的 exact Section titles 后 author delta

          - **Specs boundary 不重复定义**

            - workflow 生成 Contracts
            - SHALL 按需读取共享制品 reference 中的 resolved definition 与 Element-owned Contract delta authoring 指导
            - SHALL NOT 在 workflow template 维护竞争的 behavior boundary

          - **Acceptance Case 写行为而非排版**

            - Propose 编写或修改 Acceptance Case
            - Acceptance Case SHALL 描述条件与可观察结果
            - SHALL NOT 把生成文档标题、段落顺序或完整例句当作行为，除非该精确 token 本身是对外协议
        acceptanceCases: []
      - name: 按复杂度组织交互审阅
        body: |-
          创建或复杂修订时，工作流 SHALL 在影响目标的决定已明确后完成适用的完整起草、一致性检查和校验，再集中审阅。用户要求交互时按机制或相关组呈现实际草稿、目标及验证方向，收取反馈后继续，分段讨论仍须完成整单收尾。需要裁决时不猜测。已授权继续实施时披露补充、依据、警告与影响后即交回 Apply，不要求另行接受整单。记录在此期间保持活动。

          已有 Change 从 Flow 入口读取 `.xirang/references/propose/revision.md`。目标及后果明确时直接修订，并复核受影响的 Contract、验收、决定、目标与验证方向。普通修订执行 `xirang validate --change "<name>"`。发现关联影响或未解依赖时扩大复核。复杂修订走完整适用流程，不按文件、Element 或 Section 数量分流。

          起草指导 SHALL 在征求反馈前检查跨机制风险。审阅中指出保证失守对用户的实际后果，包括已知各组的交互；新发现或实质变化的风险在后续反馈或就绪前提出。设计保留改进与组合验证、实际风险及其应对。中断和部分成功的处置按要求的适用范围表达。
        acceptanceCases: []
      - name: 影响分析与目标编译
        body: |-
          Propose SHALL 随提案和设计分析完整意图，在形成差量前对照方案复核。从各层应承担的持续要求出发，读相关声明、契约与协作关系，包括父级自身承诺；检查现有结构是否足以表达职责，区分受到影响和自身须改的对象。按 [决策记录机制](element:design-record) 编译已确认结构及具体场景。

          按 [制品依赖](element:artifact-graph) 写出提案和设计，再统一形成结构与 Contract 的差量。执行 `xirang arch validate --change "<name>"` 并修正全部错误后，根据提案、设计与目标承诺编写 [Tasks](element:tasks-document)，逐份对照 Plan 的定义与模板核实。验证方案包括一次性核实与退役旧测试的理由；相应实施目标保留验证方向。

          新建和修订期间，已有上下文不足以确定实际目标时 SHALL 通过 `model/expected.md` 按需读取。无需等待任务文件即可理解已形成的目标模型。
        acceptanceCases: []
  element:quality:
    declaration:
      identity: quality
      kind: element
      parent: change-implementation
      title: Quality
      definition: Quality 是 Change Implementation 中独立评估实现并按需改进实现的阶段。它协调整体 Review、发现处置、可选 Optimization 与适用复审，向主 Agent 提供判断完成所需的独立意见和交付事实。项目修改历史由 Git 承载，交付或放弃由 Change Closure 负责。
    sections:
      - name: 活动 Change 的显式重新验证
        body: 用户明确要求对活动 Change 从头验证时，主 Agent SHALL 保留已有实现、提交和历史，安排独立的新评价。旧意见供追溯，不能充当本次结果。恢复已有工作时，结合 Git、任务、Quality 与 Exchange 核实已完成的工作和可复用的依据，避免与尚在执行的写入冲突。
        acceptanceCases: []
      - name: 按阶段与证据缺口推进
        body: |-
          主 Agent SHALL 在受审工作已经提交、所需测试通过时，依据实现和适用证据组织独立 Review。核实各项改进与共同效果，检查本次约定及适用模型承诺，对有现实依据的严重风险和重要回归风险深入调查，其他保证按风险投入。与项目约定的核查范围一致时，可复用仍适用的客观证据。关键证据暂不可取时，可带着明确缺口先审，继续调查和补证。

          主 Agent SHALL 在整轮评价的基础上查证发现与同机制影响，处理已证实的偏差。主 Agent 按项目的修正复审指导判断是否需要独立复审。采用分组审查时，并行各组构成一轮；处理该轮发现并完成修正与必要复审后，再独立评价当前提交的整体效果。整体 Review 处理后可委派 OPT。首次覆盖整个 Change，后续可缩小。Optimizer 独立验证并分项提交保留的改进，原有缺陷交主 Agent 处理。中断续做保留原委派、范围和起点，按现场核实进展。主 Agent 依据实际交付决定后续投入，OPT 结束时按独立的优化后复审指导评估累计保留改动。两类复审均按实际影响、风险与证据判断。核实原结论的适用性。默认对重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据依赖的机制时也应独立复审。其他影响明确、低风险且证据充分的改动可依靠已有验证。复审覆盖改动及其实际影响。
        acceptanceCases: []
      - name: 实施完成的判断
        body: |-
          每个通过 Apply 完成的 Change SHALL 至少取得一次覆盖改进目标和集成结果的独立整体 Review，只有用户明确要求跳过时可免去。提前局部审查不能代替整体评价。改进及共同效果已有可信依据、约定约束及模型规范已兑现、所有实施目标与 Required Corrections 已完成或由用户明确跳过、所请求的 Review 均已收回且发现得到解决、必要验证通过、证据齐备且仍适用时，主 Agent 依据实际工作判断实施完成。跟踪的工作被跳过时仍须满足改进目标和适用要求。

          OPT 可选。实际执行的工作交付原始结果，未执行时记录简短原因。主 Agent 判断独立意见是否仍适用、是否需要进一步工作及能否完成。归档授权由用户掌握。
        acceptanceCases: []
      - name: 质量事实与历史
        body: Quality SHALL 在每个 Change 的单一 Git 跟踪 JSON 中互斥、原子地保留实施基线、按委派关联提交和范围的 Reviewer 原始评价、OPT 原始交付或未执行原因。正式历史按实际交付逐条保留，独立于本地 Exchange 的可用性。任务记录进度，Git 记录实现及恢复。CLI 核实操作依据，不根据意见内容、数量、编号或到达顺序宣告通过或规定下一步。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下结果 SHALL 由主 Agent 依实际证据判断。
        acceptanceCases:
          - name: 证据待补
            body: 实现已提交，约定验证所需环境暂不可用。Reviewer 已独立审查可得证据并交付整体评价，缺口仍在。主 Agent 继续处理其他发现，补齐必要证据前保持相应任务待办、实施未完成。
          - name: 新的独立判断
            body: 用户因旧证据不可信要求对同一提交重新整体审查。新委派交付后可分别读取两条评价，主 Agent 依据本次结果判断。
  element:quality-cli-gate:
    declaration:
      identity: quality-cli-gate
      kind: capability-specification
      parent: quality
      title: Quality CLI
      definition: Quality CLI 是以实施基线、Git 与委派上下文为依据的确定性操作能力。它记录基线，核实交付所对应的项目状态，导入原始意见并查询实际进展。独立判断属于受托者，是否推进与如何处置由主 Agent 决定。
    sections:
      - name: 统一输出与诊断结构
        body: '`xirang quality` 各子命令 SHALL 在默认模式将必要结果写入 stdout，警告和错误写入 stderr。无必要返回值且无诊断的成功写入默认静默，JSON 仅返回 `{"success":true}`。调用失败保留稳定 code，结构非法使用 `INVALID_INPUT` 并以 2 退出，关联不符或操作失败以 1 退出。字段诊断在适用时给出 path、expected、actual 和 fix。`--json` 将请求结果放入 `data`，诊断和处置建议放入同一对象的 `diagnostics`。默认可直接取得基线与未提交路径、状态中的委派事实和显式请求的历史。成功查询如实呈现缺失的事实。'
        acceptanceCases: []
      - name: 协议说明的单一来源与投影
        body: CLI 帮助与工作面 SHALL 从实现使用的同一份命令和字段定义生成对应协议。命令帮助说明用法、选项、必填输入、最小合法示例、确定性关联、退出码和诊断。主 Agent 的 Quality CLI reference 提供命令和委派输入形状，Reviewer 与 Optimizer 各自取得适用的交付 schema。阶段和角色指导承载执行时机与处置。归档工作面只消费所需查询和归档结果。
        acceptanceCases: []
      - name: Scope and Non-goals
        body: "`quality baseline`、`review`、`opt` 和 `status` SHALL 围绕活动 Change 的单一 Quality 记录提供确定性操作。CLI 校验当前操作涉及的格式、所属委派、检出与提交关联。任务处置、证据评价、是否进入下一活动或交付由 Agent 判断。"
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **实施基线**

          `xirang quality baseline <change>` SHALL 在首次记录时保存 `baseCommit`、`branchName` 和绝对 `checkoutRoot`。默认取当前 HEAD，指定 `--base <commit>` 时解析该提交并要求它是当前 HEAD 的 Git 祖先，适用于实现已提交的 Snack。CLI 不推断实现从何时开始。首次记录时列出并拒绝本 Change 目录与绑定 Record 以外的未提交改动，显式 `--include-dirty` 可纳入工作，文件保持原样。

          当当前 checkout 是尚无 Change 隔离记录的 linked worktree 时，`quality baseline` SHALL 要求 `--exchange-root <absolute-root>`，用它定位并初始化 Exchange；路径必须为同一 repository 的 Git checkout 根。隔离记录存在时，CLI 从记录定位 Exchange root；如果同时提供 `--exchange-root`，该路径 SHALL 与隔离记录一致。参数只决定 Exchange 所属项目根，不改变记录的 `checkoutRoot`。CLI SHALL 在创建 identity 或 owner 前完成路径核验。已有基线时只核对当前分支和检出根，一致则返回原基线，不因 HEAD 推进或未提交工作而改变。不同则报告两组值。

          **按委派导入**

          主 Agent 在记录的实施检出运行 `xirang quality review <change> --assignment <id>` 或 `xirang quality opt <change> --assignment <id>`。CLI 从原始工作区定位相应 Exchange。首次导入时在写入锁内核对实际写入根和分支、所属仓库和基线、委派类型与工作位置，按上下文读取 `opinion.json`，只检查相应结构、必填内容和可确定的关联。由 CLI 绑定能从上下文或 Git 确定的事实，调用方只指定 Change 和委派编号。每份交付按委派原子写入，重复请求按原委派和交付内容核对，已记录的提交不随之后的 HEAD 重新绑定。

          **Review**

          首次导入 SHALL 在上下文指定的受审检出复核委派条件，要求该处 HEAD 仍是上下文中的受审提交。还 SHALL 核对上下文 UUID 与实施 Change 的 identity；提前局部 Review 另外核对 detached Review Change 的 identity。Context、owner 与各参与 Change identity 任一缺失或冲突时，发布、打开、接续或首次导入均失败，不写入正式 Quality 评价。仅实施检出可有本 Change 的 `.quality.json` 未提交。提前局部审查核对独立检出，实施分支在此期间可继续推进，但身份必须保持相同。评价文件自身不填受审提交。

          - `full/change` 评价提案中各项改进并交付整体结论，`full/group` 按非空的改进名称评价指定组，`early-partial` 评价指定的已完成实施目标。三者均交付非空 `targets`。每项有 `target`、`completeness`、`correctness`、`coherence`、`risk`、`evidence`、`recommendation`，可附 `notes`。
          - 承担整体评价时交付 `overall`，含 `assessment` 和 `recommendation`。同一人一次负责目标与整体时两部分齐备。分组后另行委派的整体汇总只交付 `overall`，以引用定位相关分组及复审意见。这次汇总与所引用的评价各用独立编号，分别绑定各自的受审提交，引用不要求提交相同。
          - `reassessment` 交付 `reassessment`，含 `subject`、`assessment` 和 `recommendation`。

          所需评价字段为非空自然语言。CLI 不要求结果标记、等级或发现清单，也不从文字推断覆盖或结论。

          **OPT**

          CLI SHALL 从 Opt Context 取得起点，从实施检出当前 HEAD 取得结果，核实结果可由起点沿 Git 历史到达。中断接续仍从原委派的起点计算。首次导入时只允许本 Change 的 `.quality.json` 未提交。无保留改动可以是同一提交，只读检查要求起点与结果相同。改进交付含 `changes`、`verification` 与 `recommendation`，保留的各项以 `commit` 注明自身提交，并说明收益依据、文件和行为影响，可附 `attempts`、`unresolved`。各项提交须可解析、各不相同，位于原起点之后且为结果提交或其祖先。CLI 只核对这些提交关系与字段，不解释收益或据此判定工作归属。只读交付含 `opportunities` 与 `recommendation`。没有保留改动或可取机会时允许相应集合为空，仍须说明实际结果与建议。交付文件不填起止提交。

          `xirang quality opt <change> --not-performed --reason <text>` 记录确未执行的非空简短理由。已经执行的只读检查和无改动工作按实际交付导入。创建或导入 OPT 不要求先有特定 Review 记录。

          **只读查询**

          `xirang quality status <change>` SHALL 联合本地委派与正式历史，按编号报告类型、范围、适用提交和状态，并给出基线、OPT 交付概况或未执行理由。有效上下文已发布为已创建，出现交付文件为已交付，正式记录已经保存为已导入。已交付只表示文件已到达，已导入以正式记录为准。`--history` 提供完整正式历史。缺记录如实说明。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 首次建立基线时，非 Git、detached HEAD、指定提交不存在或祖先关系无法确认均 SHALL 失败，保留原件。linked worktree 尚无 Change 隔离记录而未提供 `--exchange-root`，路径不是绝对 checkout 根、属于另一 repository，或与既有隔离记录不一致时，CLI SHALL 在写入 identity、owner 或基线前失败。首次建立 legacy owner 时，只接受可确定的原始与实施根历史，以及空的可识别回执标记；任一根的历史未决、标记目录非空、或 Exchange 与 Change/Context identity 不一致均失败。提前 Review 在实施 identity 缺失或冲突时不发布、不打开、不导入，原始 opinion 与 Quality 记录保持不变。无可用上下文、缺交付文件、角色不符、必填字段为空、检出或提交不符均不得首次导入。读取到不支持的活动记录时明确报告版本错误。查询发现缺失或损坏的本地资料时，标出可确定的事实和具体缺口，不推测成功，也不消除已有正式记录。仅有空目录时保留占号，不视为有效委派。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 以实际检出、记录与状态输出判定，Windows 和 POSIX 结果一致。
        acceptanceCases:
          - name: 基线首次记录与恢复核对
            body: 分支 `feat-x` 的 `/repo` 仅有 `.xirang/changes/feat-x/` 与其绑定 Record 未提交，首次记录当前 HEAD、`feat-x` 与 `/repo`。随后切到 `main` 再运行，失败并给出两者。切回并推进 HEAD 后重跑，原基线不变。
          - name: linked worktree 尚无隔离记录的首次基线
            body: 实施 checkout 为同 repository 的 linked worktree `/work/impl`，原始 Exchange 根为 `/repo`，Change 尚无 `.git-isolation.json`。`quality baseline demo --exchange-root /repo` 保存 `/work/impl` 的 `checkoutRoot`，但把 legacy UUID owner 放在 `/repo`；遗漏参数、传入相对路径、其他 repository 的 checkout，或隔离记录存在后传入不同根时，均在写入身份与基线前失败。
          - name: 其他未提交改动需要确认
            body: 首次运行 baseline 时另有未提交的 `src/a.ts`，拒绝并列出该路径。带 `--include-dirty` 重跑后记录基线，文件内容不变。
          - name: Snack 指定实现前的提交
            body: A → B → C，B 和 C 已包含实现。首次以 `--base A` 记录时保存 A。另一首次记录指定不存在的提交或与 C 分叉的 D 均被拒绝。
          - name: 同一提交的两组与整体评价
            body: 实施检出 M 在 A 上，委派 1、2 分别评价提案中的“统一判定”和“改进更新提示”。先导入 2 留下未提交 `.quality.json`，仍能导入 1。单独的整体委派 3 引用两组，只有完整 `overall` 即可导入。三条记录都关联 A。若 1 缺少 `risk` 或 3 缺少 `assessment`，对应导入失败。
          - name: 跨提交引用与导入
            body: 委派 1、2 对 C1 的意见均已导入。修正后在 C2 创建整体委派 3 并引用 1、2。首次导入 3 时受审检出仍在 C2，结果关联 C2，1、2 仍关联 C1；若首次导入前已推进到 C3，则拒绝导入 3，保留已有历史。
          - name: 提前意见只写入实施检出
            body: 独立 detached 检出仍在 A，实施检出 M 已前进到 B，A 尚未合入。从 M 的基线分支可导入并绑定 A。从独立检出、另一工作树或 M 的其他分支写入均失败。首次导入前若受审检出换到 C 或有未提交 Delta，则原记录不变。
          - name: 提前 Review 的实施身份
            body: 提前 Review 的 Context 与 detached checkout 记录 UUID A，实施 checkout 也记录 A，且 Exchange owner 为 A；允许实施 HEAD 前进后创建、打开和首次导入。若实施 identity 缺失或变为 B，则创建与打开失败，首次导入不写正式意见；恢复 A 后原 delivery 可正常导入。
          - name: 复审及 OPT 交付
            body: 修正复审提交非空 `subject`、`assessment`、`recommendation` 组成的 `reassessment` 即可导入。从 A 开始 OPT，两项改进依次提交 B、C，导入记录 A 至 C。切到与 A 分叉的 D 时首次导入失败。在 C 上只读检查未发现机会，导入 C 至 C 的实际交付，不能用未执行理由覆盖。
          - name: 接续后的分项提交
            body: 委派 7 的历史为 C0 → C1 → C2。中断前提交 A 为 C1，恢复后提交 B 为 C2。各项分别注明 C1、C2，导入一次，正式起止为 C0 与 C2。若两项填同一提交、某项填 C0 或不在这段历史上的提交、检出尚有未提交的实现改动，均拒绝首次导入，保留原文件和历史。
          - name: 中断与状态
            body: 委派 7 发布上下文后显示已创建。交付文件到达后为已交付，导入成功后为已导入。Exchange 丢失后仍能在 `--history` 中取得 7 号原始评价。
          - name: 分类失败与成功导入
            body: 结构非法的质量输入以 2 退出，JSON 结果 success 为 false，诊断保留 INVALID_INPUT 和适用字段信息。关联不符退出 1。正常导入且无额外结果或诊断时不回显意见，JSON 仅返回成功。
  element:realization:
    declaration:
      identity: realization
      kind: perspective
      parent: project.root
      title: Realization
      definition: Realization 是将项目意图落实为项目状态的 Perspective。推进过程说明如何构建或重建 Semantic Model、形成、实施和收束 Change。协作结构说明参与者的职责、决策依据的维护、交互界面、扩展知识与本地交接空间。两个角度共同解释如何落实用户授权的工作，目标语义由 Semantic Model 与 Change 表达。
    sections:
      - name: 通过 Semantic Model Build 构建模型
        body: |-
          Realization SHALL 通过 Semantic Model Build 构建或重建 Semantic Model。

          - **项目需要建立模型**

            - 用户授权模型构建范围与依据
            - Realization 进入 Semantic Model Build
        acceptanceCases: []
      - name: 通过 Change Realization 落实变更
        body: |-
          Realization SHALL 通过 Change Realization 将已授权 Change 落实为项目新状态并完成收束。

          - **Change 获得授权**

            - 完整 Change 可进入实现
            - Realization 推进 Change Implementation 与 Closure
        acceptanceCases: []
      - name: Participants 承担协作职责
        body: |-
          Realization SHALL 由 Participants 承担授权、判断与编排。

          - **推进需要语义判断**

            - 确定性操作不足以完成决策
            - 适用 Participant 承担判断
        acceptanceCases: []
      - name: Interaction Surfaces 提供操作支撑
        body: |-
          Realization SHALL 由 Interaction Surfaces 提供配置、呈现与确定性操作。

          - **推进需要模型操作**

            - Agent 需要查询、校验或状态转换
            - 它通过适用 Interaction Surface 完成操作
        acceptanceCases: []
      - name: 以两个维度完整描述落实
        body: |-
          Realization SHALL 由推进过程完整描述 Activity 或 Stage 的入口、推进、约束与结果，并由协作结构完整描述 Participant 或 Agent 工作身份的授权、责任、判断、操作、协调与交付。

          - **理解同一落实工作**

            - 用户或 Agent 查看一个 Realization 工作
            - 推进过程说明工作如何成立且协作结构说明主体承担什么职责
        acceptanceCases: []
      - name: 允许跨维度语义覆盖
        body: |-
          推进过程与协作结构 MAY 在各自维度表达相互覆盖的规范语义，且任一维度 SHALL NOT 被表达为另一维度的差量。

          - **Role 承担 Activity**

            - Agent 工作身份描述其承担 Activity 的相关职责
            - Activity 与 Role Contracts 分别保持各自维度的完整语义
        acceptanceCases: []
      - name: Extensions 注入阶段知识
        body: |-
          Realization SHALL 允许 Extensions 在框架声明的 hook 点为阶段、内部角色与制品编写追加知识。注入只增加指导，不改变推进过程的门禁、用户授权与协议格式；去掉某个扩展时推进过程仍按核心规则运行。

          - **项目关闭 Git 扩展**

            - 项目的 `extensions` 不含 `git`
            - Apply 在当前分支工作，归档后不合并、不清理，其余门禁不变
        acceptanceCases: []
      - name: 在授权范围内协作
        body: Realization 中的 Agent SHALL 依据整体目标调查履职所需的上下文，在各自职责和授权内行动。有价值的职责外发现连同依据、影响和建议交给责任方，主 Agent 判断后续安排。只有受正确性、可行性或授权问题影响的工作暂停。
        acceptanceCases: []
      - name: 共享本地交接资料
        body: 同一 Change 的 Agents SHALL 经原始工作区的 Exchange 跨检出、跨会话交接委派与工作资料。它只在本地留存，随交付或放弃独立归档。已导入的独立意见由 Change 的正式 Quality 记录保留。
        acceptanceCases: []
      - name: 跨阶段的决策依据
        body: 构建模型与形成、修订 Change 时，参与者 SHALL 通过 [Decision Recording](element:design-record) 传递意图、决定、理由及适用范围。记录服务于确认与核对，不独立确定项目目标。
        acceptanceCases: []
  element:realization-process:
    declaration:
      identity: realization-process
      kind: perspective
      parent: realization
      title: 推进过程
      definition: 推进过程是按落实工作如何发生的过程角度组织 Semantic Model Build 与 Change Realization 的 Perspective。它包含各阶段和活动的入口、顺序、约束与结果，不包含承担这些工作的 Participants、Agent 工作身份或 Interaction Surfaces。
    sections:
      - name: 推进过程维度组织
        body: |-
          realization-process SHALL 从过程推进角度组织 Realization 的落实活动：Semantic Model Build 构建或重建 Semantic Model，Change Realization 将已授权 Change 落实为项目新状态并收束。

          - **推进过程容纳两类落实活动**

            - 浏览 realization-process 的 descendants
            - 呈现 Semantic Model Build 与 Change Realization 及其细化阶段

          - **过程维度不定义语义来源**

            - 用户或 Agent 依据推进过程推进项目
            - 过程维度自身不构成新的语义来源
            - 规范性语义仍由 Semantic Model 与 Change 表达
        acceptanceCases: []
  element:relationships:
    declaration:
      identity: relationships
      kind: element
      parent: semantic-model
      title: Relationships
      definition: Relationships 是 Elements 之间显式的、类型化的语义联系。每个 Relationship 连接 source Element 与 target Element，并使用由 Metamodel 声明的 Relationship Kind，表达 Elements 之间的协作、依赖或约束；它补充 Hierarchical Elements 无法表达的联系。
    sections:
      - name: 表达跨层级语义联系
        body: |-
          Relationship SHALL 以 source Element identity、Relationship Kind identity 与 target Element identity 表达层级结构无法表达的协作、依赖或约束。

          - **建立语义联系**
            - 两个 Elements 存在需要显式表达的协作关系
            - 模型以 Metamodel 已声明的 Relationship Kind 连接二者
        acceptanceCases: []
      - name: 以全部内容确定 identity
        body: |-
          Relationship identity SHALL 由有方向的 source、kind 与 target 三元组完整确定，并且 Relationship SHALL NOT 包含其他字段或 MODIFIED 状态。

          - **改变关系端点**
            - source、kind 或 target 任一项变化
            - 该变化表示移除旧 Relationship 并新增不同 Relationship
        acceptanceCases: []
      - name: 保持容器无语义
        body: |-
          Relationship 容器 SHALL 仅包含 `relationships` 列表，条目 SHALL 仅含 `source`、`kind` 与 `target`；文件名、路径和分组方式 SHALL NOT 参与 identity 或语义。

          - **按不同 Kind 重新分组**
            - 相同 Relationship entries 被移动到不同容器文件
            - 模型比较不报告语义差异
        acceptanceCases: []
      - name: 保持关系词汇精确
        body: |-
          Relationship SHALL 使用 Metamodel 声明的 Relationship Kind；containment 派生语义（`belongs_to`、`refines`、`abstracts`）SHALL NOT 作为持久化 relationship edges。

          - **持久化 containment 关系被拒绝**
            - 模型显式声明 `belongs_to`、`refines` 或 `abstracts` edge
            - validation SHALL 返回重复语义 ERROR
        acceptanceCases: []
      - name: 校验关系端点
        body: |-
          Relationship endpoints SHALL 引用可解析 Elements，并遵守 Metamodel 可选 `sourceKinds` 与 `targetKinds`；未声明 endpoint constraint 时默认开放。

          - **Endpoint 约束违规**
            - relationship endpoint kind 不满足显式 Metamodel constraint
            - validation SHALL 返回包含 relation 与 endpoint kinds 的 ERROR
        acceptanceCases: []
  element:review:
    declaration:
      identity: review
      kind: element
      parent: quality
      title: Review
      definition: Review 是 Quality 中由 Reviewer 独立于实现过程与主 Agent 结论评估实现正确性的活动，独立承载基于证据的结论与修正意见。每条 Review opinion 绑定一个已提交的 Git commit；Review 不修改项目、不管理代码恢复，也不替主 Agent 决定优化价值或最终验证范围。
    sections:
      - name: 读取完整评估依据
        body: |-
          Review SHALL 读取 Semantic Model、Change、当前项目状态与项目证据。

          - **Reviewer 形成判断**

            - Review 获取输入
            - 四类依据共同支持结论
        acceptanceCases: []
      - name: 评估目标实现质量
        body: |-
          完整 Review SHALL 以 Proposal 中的改进目标为单位，即便没有实施目标。核实受托范围内适用承诺及未跳过的实施目标和修正，不从跳过历史重新追查。提前评价的对象是指定的实施目标。每个目标的五维评价由一位 Reviewer 独立完成，分别用自然语言说明目标达成度、正确性、一致性、风险与影响、验证充分性，按需补充观察，给出简短建议。

          整体评价 SHALL 独立判断各项改进合起来能否解决用户原始问题、端到端结果是否符合预期、目标间有无冲突或遗漏、整体风险和重要证据缺口，并给出综合建议。默认一位 Reviewer 同时完成各目标与整体评价。大型 Change 可按相对独立的改进目标分组并行审查，每组以提案名称指定。并行各组构成一轮。主 Agent 逐份导入原始意见，收齐后综合调查，完成修正及必要复审。再针对当前提交另建整体委派，引用相关分组及复审意见，默认续用其中一位 Reviewer，必要时另请一位。整体 Reviewer 结合各组受审以来的实际变化独立核查组合效果，有矛盾或缺口时深入调查。
        acceptanceCases: []
      - name: 先证据后结论
        body: |-
          Review SHALL 对照计划与目标模型的适用承诺，遵循适用项目验证要求，按保证性质为各项改进及组合结果取证。工作流从实际入口核实代表性使用直至所需结果，跨步骤或组件的保证整体判断。即使概率低，仍深入调查有现实依据且后果严重的风险和重要既有行为的回归。其他保证按风险取证。默认在各项改进及组合结果已有可信证据、重大风险已合理检查后即可结束主动搜索。项目明确要求更严格核查时按项目指导执行。

          Reviewer 可复用经独立核对、对受审提交仍适用的测试、运行结果及其他客观证据，按需自行复查或补充。实现者的结论、任务勾选和测试通过数量均不能证明行为成立。必要证据缺失时明确缺口并交主 Agent 补证。其余缺证情形标为未验证，不据此阻止审查收束。任何已证实的目标偏差都要报告并解决。
        acceptanceCases: []
      - name: 结论绑定被评估状态
        body: |-
          每条独立评价 SHALL 只适用于实际受审提交与范围。主 Agent 在受审检出创建委派，Reviewer 从上下文取得指定检出，以实施基线至已提交 HEAD 的累计差异定位 Change，用最终内容判断。提前局部审查使用干净的独立 detached 检出，受审提交可尚未合入。实施可并行推进，导入完成后再移除独立检出。其余 Review 使用实施检出，自委派至收齐并导入期间保持受审状态，仅允许本 Change 的 Quality 记录有未提交的修改。发现无关的未提交改动时，暂停受影响的委派并请用户决定如何处理。

          Reviewer 在 Exchange 写入原始意见并回报位置及摘要。委派无效或审查中发现 HEAD 改变时报告原因，不交付意见。主 Agent 逐份导入，CLI 核对受审检出并按上下文绑定提交。未能导入的文件不能充当正式历史。后续改动须重新判断原结论与证据的适用性。
        acceptanceCases: []
      - name: 独立于实现结论评估
        body: Review SHALL 由与实施判断独立的 Reviewer 执行。Reviewer 先判断当前契约、受审实现与证据，再与既往正式意见及当时提交对照，区分先前遗漏、修正不完整、后来引入的回归和需求变化。已有证据、组内评价或同一 Reviewer 的记忆均不替代对当前受托工作的独立判断。主 Agent 负责判断如何处置、是否继续投入以及能否交付。归档须用户授权。
        acceptanceCases: []
      - name: 整体与提前局部审查
        body: |-
          Apply 正常实施的 Change SHALL 至少取得一次独立整体 Review，只有用户明确要求时可跳过。小型 Change 可按规模和风险轻量审查。受审工作先提交，主 Agent 运行覆盖该工作及其可能影响的测试并取得通过结果；无法界定影响时运行全套测试。整体审查时，各项改进均已落实，实施目标与 Required Corrections 均应已完成、由用户明确跳过，或仅等待暂时无法取得的证据。主 Agent 将 Reviewer 无法从仓库取得或复现的证据存入 Exchange，在委派上下文中登记引用与已知缺口。Reviewer 继续审查可确定的内容；缺少必要证据时不能认定实施完成。

          实施中，实施目标已完成、已提交且可独立验证，预期能减少返工、降低风险或影响后续决策且收益值得成本时，可提前局部审查。整体 Review 可复用仍适用的早审意见和证据，核实新增、变化及集成结果。
        acceptanceCases: []
      - name: 针对性复审
        body: |-
          主 Agent SHALL 在整轮发现处理后按修正复审指导、在 OPT 结束后按优化后复审指导，分别评估累计影响、风险和验证依据。核实已有评价的适用性。默认对重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据所依赖的机制时也应复审。影响明确、风险低且有充分证据时可依靠已有验证。补证后依据实际影响决定是否需要复审。

          复审 SHALL 聚焦指定修正或优化及其影响，判断原问题是否解决、有无新问题或回归、以前的其他结论是否仍成立、证据是否充分。只有原评价大范围失效才相应扩大到整个目标或 Change。确认已有发现的修正时优先续用原 Reviewer；反复未解决、怀疑盲区或重大风险需要第二个独立判断时可换人。人选不决定范围。复审中发现的实质问题继续交主 Agent 处理。
        acceptanceCases: []
      - name: 发现与交接
        body: Reviewer SHALL 追查失守的机制及其对其他保证的影响，按机制归集发现，说明影响、证据与原因，区分已证实失守、已验证成立和未验证的情况。说明影响结论的歧义及各读法的后果，分开报告当前目标的实现符合性和目标修订建议。核实修正是否只掩盖症状，单次未复现不足以证明已修复。实现或历史约束可能偏离用户当前意图时，指出依据和影响，交主 Agent 判断。核查应退役的旧职责与用户数据处置，包括差异之外的旧入口。影响目标行为的遗留逻辑及缺乏依据的行为变化属于 Review；仅涉及实现质量的机会交由 OPT 评估。交付评价与建议，具体修正及任务跟踪由主 Agent 安排。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 区分目标评价、整体判断与必要复审。
        acceptanceCases:
          - name: 分组不能代替集成判断
            body: 委派 1 的 Reviewer A 评价“导入”和“转换”，委派 2 的 Reviewer B 评价“导出”和“同步”。两位各自完整评价受托目标。两组均未发现需修正的问题。收齐并核实后，A 续任委派 3，引用 1、2。转换的输出不能被导出读取，即使两组局部验证都成功，A 仍在整体评价中说明端到端失败及后果。3 只交付整体评价，1 和 2 保持原样。
          - name: 修正后直接评价整体
            body: 委派 1 由 A 审“导入”和“转换”，委派 2 由 B 审“导出”和“同步”，受审提交均为 C1。主 Agent 收齐并导入两组意见后，修正诊断字段名，验证并提交 C2。默认策略下影响明确、风险低、证据充分，分组的其余结论仍适用。A 续任独立编号的委派 3，引用 1、2，可另获修正背景，对 C2 独立评价整体效果。1、2 的评价仍归属 C1。
          - name: 提前审查后实施继续推进
            body: G1 已提交，G2 将复用它的解析机制。G1 在独立检出提前审查时，实施检出提交 G2。对 G1 的意见仍归属于早审提交，不能据此认定 G2 或组合结果已经受审。整体评价核对累计实现与集成结果。
          - name: 送审时出现无关修改
            body: 实施已经提交，实施检出中又出现一个不属于本 Change、未纳入基线的未提交文件。暂停委派并请用户决定如何处理。若在整体审查期间修改 Delta 而未提交，导入时拒绝该意见，处理改动后重新委派。
          - name: 外部环境暂时不可用
            body: 所需测试均通过，本次方案要求的真实环境暂不可用。主 Agent 在委派中写明缺口，Reviewer 可先审其余部分，明确该结果未获验证，夹具通过不能替代真实结果。补证前不能认定实施完成；补齐后按影响判断复审范围。
          - name: 已有实现无实施目标
            body: Snack 已声明无实施目标，后续只跟踪修正。完整审查仍从提案识别改进目标，核实实现、修正与集成结果。
          - name: 低风险修正与关键机制修正
            body: 默认策略下，仅修正诊断里的字段名，影响明确、风险低且主 Agent 已从真实 CLI 充分核对，可不再委派。改变 Record 原子写入机制时须独立复审该修正与影响。若委派新的 Reviewer，也不因此重审未受影响的目标。
          - name: 缺证与偏差
            body: 普通低风险边界有明确约定但缺验证证据，默认报告未验证，不单凭缺证阻塞。一旦实测同一边界产生错误结果，即使影响很小，也应报告偏差并由主 Agent 解决。
          - name: 提前可验证不等于改进已完成
            body: 统一工作面版本提醒涉及统一检测、各入口接入、改进更新提示。只有检测机制已完成和提交时，可以独立早审该实施目标，不能据此判定改进已达成。
  element:reviewer:
    declaration:
      identity: reviewer
      kind: element
      parent: internal-agents
      title: Reviewer
      definition: Reviewer 是独立于实施判断、对受托范围提供基于证据的实现评价的 Internal Agent。它评估改进目标、集成效果或指定改动及影响，并对评价的依据与范围负责。它只读项目，交付意见与建议，处置和最终交付判断由主 Agent 承担。
    sections:
      - name: 独立取得 Review 证据
        body: |-
          Reviewer SHALL 从 CLI 核实的委派定位实际检出，读取 Change、目标语义、受审提交及相关项目证据，依据提案改进、约定方案和模型承诺独立判断结果、现实风险与受影响行为，核实未跳过的实施目标和修正，不重查跳过项历史。根据累计差异追踪必要的调用关系、依赖和测试，包括未修改的入口。独立核查修正是否掩盖症状、应退役的旧职责是否仍生效、数据处置是否越权。复用客观证据前独立核实其内容、覆盖、提交和结果。证据不足、结论可疑或风险重大时主动深入调查。

          分组后受托整体评价时，Reviewer 直接读取指定的原始意见，对照各自受审提交与后续修正，独立核实当前提交的组合效果。主 Agent 提供的补充背景可用于定位，判断依据仍由 Reviewer 核实。受托复审时依据原评价所审提交至当前 HEAD 的实际变化复核问题及其影响。
        acceptanceCases: []
      - name: 交付结构化 Review 结论
        body: |-
          Reviewer SHALL 在受托范围内给出有依据的自然语言评价和建议。承担目标评价时，对每个受托目标分别说明达成度、正确性、一致性、风险与影响以及验证充分性；负责整体时判断是否解决用户原始问题、端到端效果、跨目标冲突与遗漏、重要风险及证据缺口。针对性复审重点回答指定改动有何效果、是否引入回归、先前结论是否仍成立及证据是否充分。

          Reviewer 负责按机制归并发现，分别说明已证实的偏差、已核实仍成立的情形与未核实范围。歧义影响结论时，指出具体依据和各合理读法的后果，交主 Agent 处理。对现行目标的符合性评价与语义修订建议分开交付。完整评价写入 Exchange，向主 Agent 返回文件位置与简短摘要，突出判断、值得关注的发现、相关目标和建议。由主 Agent 导入并决定处置。
        acceptanceCases: []
      - name: 保持只读且不修改项目与任务
        body: Reviewer SHALL 只写本次 Exchange 中自己的意见与工作资料。对项目实现、Change 制品、任务、Quality 和 Git 历史只读。可自主使用环境工具运行无外部副作用的检查；涉及真实副作用的操作只审阅已有证据。发现职责外的重要问题时报告影响与依据，继续不受影响的工作。输入无效、受审对象不清或发现 HEAD 改变时，向主 Agent 报告委派问题，不出具意见。
        acceptanceCases: []
  element:semantic-delta:
    declaration:
      identity: semantic-delta
      kind: element
      parent: change
      title: Semantic Delta
      definition: Semantic Delta 是 Change 中相对于当前 Semantic Model 表达本次演进所引起模型变化的条目集合。它与当前模型共同唯一确定 Expected Semantic Model，区别于对本次实施的安排。
    sections:
      - name: 唯一确定目标模型
        body: |-
          Semantic Delta SHALL 由一组 Semantic Delta Entries 构成，并与当前 Semantic Model 共同唯一确定 Expected Semantic Model。

          - **应用完整 Delta**
            - 同一 Change 的全部 Entries 一并应用
            - 结果是唯一的 Expected Semantic Model

          已初始化工作区没有语义内容时，首个 Change SHALL 以有效的空实体集作为运算基准。全部 Entries 的应用结果仍须满足完整模型的规则。

          目标模型 SHALL 表达演进后持续成立的项目要求。已有承诺满足要求时无需条目。没有模型变化时集合为空，目标即当前模型；空差量的完成标记不属于 Entries。分区按实际变化使用，仅有关系或视图变化时不制造 Element 差量。
        acceptanceCases: []
      - name: 与 Model 同构存储
        body: |-
          Semantic Delta SHALL 持久化于 `.xirang/changes/<change>/` 的四个模型分区，并在 Model 单元字段基础上为每个 Entry 携带 operation。

          - **加载 Change Delta**
            - CLI 读取一个活动 Change
            - CLI 从四分区联合加载全部 Entries 而不从 Plan 推断缺失语义

          - **创建结构 delta**
            - change 修改 Metamodel、elements、containment 或 semantic relationships
            - SHALL 在 `.xirang/changes/<name>/` 对应分区（`metamodel/`、`elements/` Declaration Entry、`relationships/`）写入 delta 单元
            - 使用与 Model 同构的单元记法并携带 operation 字段

          - **结构模块与 Contract 同属一个 delta**
            - change 同时修改结构与 Element Contracts
            - Metamodel、Element Declaration 与 Relationship operations SHALL 写入对应分区单元
            - Section operations SHALL 写入对应 change-local `elements/` 单元正文
            - 系统 SHALL 共同 materialize 一个 Target Semantic Model
        acceptanceCases: []
      - name: 不污染目标状态
        body: |-
          Delta operation 与变更历史 SHALL 只属于 Change，SHALL NOT 成为 Expected Semantic Model 或同步后 Semantic Model 的组成。

          - **同步 Delta**
            - Semantic Delta 成功应用到正式模型
            - 结果只保留目标语义内容而不保留修改语
        acceptanceCases: []
      - name: 使用统一修改语
        body: |-
          Semantic Delta 的修改语 SHALL 只有 ADDED、MODIFIED 与 REMOVED；ADDED 与 MODIFIED 携带对应实体的完整目标内容，REMOVED 只声明需要移除实体的 identity。

          - **修改现有实体**
            - 一个现有实体在目标状态中内容变化
            - MODIFIED Entry 直接声明其完整目标态而不叙述变化过程

          - **改变 kind 使用 MODIFIED Declaration**
            - element 的 kind、Definition、title 或 parent 在相同稳定 identity 下发生变化
            - delta SHALL 使用携带完整目标态的 `MODIFIED` Element Declaration
            - 该 Element 的稳定 identity SHALL 保持不变

          - **identity 变化使用 REMOVED + ADDED**
            - element 的稳定 identity 本身发生变化
            - delta SHALL 使用 `REMOVED` old element 与一个完整 `ADDED` new element
            - MUST NOT 使用 `MODIFIED` 改变 identity

          - **禁止 raw extend reconciliation**
            - skill 指导 delta authoring
            - MUST NOT 将 raw LikeC4 `extend` 描述为 canonical operation
            - SHALL 指引使用 identity-level 单元记法
        acceptanceCases: []
      - name: 在 Entry 粒度表达 operation
        body: |-
          Delta 中的 Metamodel、View 与 Element Declaration Entry SHALL 在 frontmatter 携带 `operation`；Element Contract 的 Section Entries SHALL 通过 `## ADDED Sections`、`## MODIFIED Sections` 与 `## REMOVED Sections` 分节获得修改语；Relationship entries SHALL 各自携带 operation（仅 ADDED 或 REMOVED，endpoint/kind 变化以 REMOVED 旧 tuple 与 ADDED 新 tuple 表达）。

          - **仅修改 Element Contract**
            - Delta 只改变一个 Element 的 Sections
            - Element frontmatter 只用于定位且不声明 Declaration operation
        acceptanceCases: []
      - name: 支持 Element 单元内独立 Entries
        body: |-
          一个 Element Delta 单元 SHALL 能独立表达 Declaration Entry 与零到多个 Section Entries；仅修改 Declaration 时正文 SHALL 为空。

          - **同时修改声明和契约**
            - 一个 Element 的 parent 与多个 Sections 均需改变
            - 同一单元分别以 frontmatter operation 和 Sections 分节表达完整目标 Entries
        acceptanceCases: []
      - name: 禁止冲突操作
        body: |-
          同一 identity 在一个 Semantic Delta 中 SHALL NOT 出现冲突操作；`ADDED` identity 已存在、`MODIFIED`/`REMOVED` identity 不存在、声明 MODIFIED 无有效变化 SHALL 被验证拒绝。

          - **检测身份前置条件**
            - `ADDED` identity 已存在于当前模型，或 `MODIFIED`/`REMOVED` identity 不存在
            - validation SHALL 返回包含 operation、identity 与 source location 的 ERROR

          - **声明 MODIFIED 无有效变化**
            - `MODIFIED` payload 与当前模型聚合相同
            - validation SHALL 返回 operation reconciliation ERROR

          - **Operation identity precondition**
            - `ADDED` identity 已存在，或 `MODIFIED`/`REMOVED` identity 不存在
            - SHALL 返回包含 operation、identity 与 source location 的 ERROR

          - **Declared MODIFIED 无 effective change**
            - `MODIFIED` payload 与 Formal aggregate 相同
            - validation SHALL 返回 operation reconciliation ERROR

          - **同一 identity operation 冲突**
            - 同一 identity 出现多个不构成合法 structural replacement 的 operations
            - validation SHALL 返回 conflict ERROR
            - MUST NOT 依赖 source order 选择 operation
        acceptanceCases: []
      - name: 联合验证 Kind 目标
        body: |-
          Metamodel Entry 以 Element Kinds 与 Relationship Kinds 的稳定 identity 识别对象；Kind 变化 SHALL 与 Expected Semantic Model 中的 Element Declarations 与 Relationships 联合理解。

          - **修改 Kind 约束**
            - delta `MODIFIED` element kind 或 relationship kind
            - payload SHALL 包含该 identity 的完整目标 constraints
            - Expected Model 中全部 elements 与 relationships SHALL 重新验证
        acceptanceCases: []
  element:semantic-model:
    declaration:
      identity: semantic-model
      kind: element
      parent: semantic-objects
      title: Semantic Model
      definition: Semantic Model 是项目用户意图的完整结构化规范表达，独立建模以统一声明项目是什么。它服务两个目标：让用户以更少的注意力在不同抽象层级理解、讨论和决策项目；让 Agent 据此导航、验证、实现和演进项目，使最终产品与模型保持一致。它包含 Metamodel、Hierarchical Elements、Relationships 与 Views，不包含单次演进的 Semantic Delta、Change Plan 或落实这些意图的 Realization 过程。
    sections:
      - name: 完整表达项目语义
        body: |-
          Semantic Model SHALL 在可扩展 Metamodel 约束下，以按项目需要逐层精化的 Hierarchical Elements、显式 Relationships 与 Views 完整表达项目用户意图。用户与 Agent 无须猜测模型层级、契约与关系，在各自关注的抽象层级都能判断 Elements 如何关联、各自承担什么职责、在何种条件和约束下必须保证什么结果，包括影响判断的重要例外。完整性不要求穷举满足同一承诺的内部实现步骤。

          遵循明确的实现约束。保持目标语义的常规、稳定、低影响细节可按项目惯例推导并说明依据。合理选择会导致实质不同的用户可观察结果、用户义务、风险或架构取舍时，须先请用户裁决，将结论按性质落实到相应语义或设计制品。

          从模型整体看，各层局部内容的归属、详略与主次 SHALL 符合该层对整体的贡献。项目长期遵守的约束由模型表达；仅对一次演进有效的决定由 [Change Plan](element:change-plan) 承载。维护者在演进完成后可以改变而不违背持续意图的实现选择，本身不构成项目规范。
        acceptanceCases: []
      - name: 使用稳定 identity
        body: |-
          Semantic Model SHALL 只以稳定 identity 引用语义对象，且文件路径、目录结构与语法位置 SHALL NOT 构成 identity 或层级语义。

          - **移动存储单元**

            - 一个语义实体的文件被移动但 identity 与内容不变
            - 模型语义保持不变
        acceptanceCases: []
      - name: 完整四分区持久化
        body: |-
          Semantic Model SHALL 完整持久化于 `.xirang/model/` 的 `metamodel`、`elements`、`relationships` 与 `views` 四个逻辑分区。只按存在的模型单元持久化语义，不要求为零对象的分区保留物理目录。

          - **加载正式模型**

            - CLI 读取 `.xirang/model/`
            - CLI 联合四个分区构建完整模型
        acceptanceCases: []
      - name: 使用 Element 存储单元
        body: |-
          `elements` 中每个 Markdown 单元 SHALL 表达一个 Element Declaration 及其至多一个 Element Contract。

          - **加载 Element 单元**

            - CLI 读取 `elements` 分区中的 Markdown 单元
            - 它联合 frontmatter Declaration 与正文 Contract 构建一个 Element
        acceptanceCases: []
      - name: 使用 Metamodel 存储单元
        body: |-
          `metamodel` 中每个 Markdown 单元 SHALL 表达一个 Element Kind 或 Relationship Kind。

          - **加载 Kind 单元**

            - CLI 读取 `metamodel` 分区中的 Markdown 单元
            - 它依据 entity 加载一个 Kind
        acceptanceCases: []
      - name: 使用 Authored View 存储单元
        body: |-
          `views` 中每个 Markdown 单元 SHALL 表达一个 Authored View。

          - **加载 View 单元**

            - CLI 读取 `views` 分区中的 Markdown 单元
            - 它依据 frontmatter 加载一个 Authored View
        acceptanceCases: []
      - name: 使用 Relationship 列表容器
        body: |-
          `relationships` 文件 SHALL 仅作为任意多条 Relationship 的结构化列表容器。

          - **重组 Relationship 文件**

            - Relationship entries 在容器文件之间重新分组但三元组集合不变
            - 模型语义保持不变
        acceptanceCases: []
      - name: 自声明实体类型
        body: |-
          除 Relationship 容器文件外，每个 Markdown 单元 SHALL 在 frontmatter 以 `entity` 声明自身类型；分区 SHALL NOT 决定 entity type，错置单元 SHALL 按自声明解析并产生 `ENTITY_PARTITION_MISMATCH` WARNING。

          - **Element 单元位于错误分区**

            - 一个自声明 `element-declaration` 的单元出现在非 `elements` 分区
            - 加载器按 Element 解析、报告 warning，且不因该 warning 判定模型无效
        acceptanceCases: []
      - name: 约束 Identity 语法
        body: |-
          持久 identity SHALL 匹配 `[A-Za-z0-9._-]+`，SHALL NOT 包含路径分隔符或文件系统保留字符。

          - **Identity 含路径分隔符**

            - 一个模型实体声明不合法 identity
            - CLI 拒绝该模型
        acceptanceCases: []
      - name: 保持 Kind Identity 全局唯一
        body: |-
          Element Kind 与 Relationship Kind identities 在 Metamodel 内 SHALL 全局唯一。

          - **两类 Kind 使用相同 Identity**

            - Metamodel 声明重复 Kind identity
            - CLI 拒绝该模型
        acceptanceCases: []
      - name: 不以 LikeC4 持久化语义
        body: |-
          LikeC4 SHALL NOT 参与 Semantic Model 的规范持久化。

          - **保存正式模型**

            - 系统写入 `.xirang/model/`
            - 只写入四分区源而不写入 `.c4`
        acceptanceCases: []
      - name: 整体生成 LikeC4 缓存
        body: |-
          `.c4` SHALL 由完整 Semantic Model 整体生成到 `.xirang/.cache-likec4/`。

          - **生成可视化源**

            - CLI 为模型生成 LikeC4 表示
            - 产物只写入缓存
        acceptanceCases: []
      - name: 不回写生成期结构
        body: |-
          生成期局部名与嵌套结构 SHALL NOT 回写 Semantic Model。

          - **LikeC4 派生局部名**

            - 生成器为当前输出分配局部名
            - 该名称不成为持久 identity
        acceptanceCases: []
      - name: 只以 Identity 建立引用
        body: |-
          `parent`、Relationship endpoints、Kind 的 `parents`、`children`、`sourceKinds`、`targetKinds` 以及 View 的 `of`、`include`、`exclude` SHALL 只引用对应语义对象的 identity。

          - **被引用单元改名**

            - 一个存储文件改名但其中实体 identity 不变
            - 全部语义引用仍解析到同一实体
        acceptanceCases: []
      - name: 建立 Identity Source Index
        body: |-
          加载器 SHALL 以 entity type 与 identity 共同建立 `(entity type, identity) → source module` 索引；同一 identity 在不同实体类型下 SHALL 分别定位到各自的存储单元。

          - **定位语义实体来源**

            - CLI 需要读取或重写一个实体
            - 它 SHALL 按该实体的 entity type 与 identity 通过索引定位对应存储单元

          - **跨类型同名单元各自定位**

            - 模型同时包含同名 element 与 element-kind
            - CLI 通过索引定位其中任一实体
            - SHALL 定位到该实体所属类型的存储单元
            - MUST NOT 定位到另一类型实体的存储单元
        acceptanceCases: []
      - name: 保持文件组织非规范
        body: |-
          目录内文件名与位置 SHALL 只作为组织约定；默认可使用 `elements/<identity>.md`、`metamodel/<kind identity>.md`、`views/<view identity>.md` 并按 Relationship Kind 分组容器，但偏离默认 SHALL NOT 改变模型语义。

          已初始化工作区按四个逻辑分区的语义内容读取。不存在的分区目录 SHALL 按该分区没有语义对象处理；整个正式目录不存在、分区全空或只剩 `.gitkeep` 时，都是可继续建模的有效空模型。占位文件不参与语义，Build 与 Change 不为保留空目录生成 `.gitkeep`，已有占位无需清理。受管路径不安全、内容不可读取或解析失败须报告实际错误，不得当作零对象。

          - **使用非默认文件名**

            - 有效单元使用不同文件名
            - 加载与模型比较依据 entity 和 identity 正常处理该单元

          - **Git 检出不要求空分区目录**

            - 已有合法根 Element 和 Kind，Git 检出后没有 `relationships/` 和 `views/`：模型有效，分别读作零条关系、零个视图，不必补目录。
            - 若实际存在一条指向不存在 Element 的关系，校验须报告端点错误；不能用空分区规则跳过该关系。
        acceptanceCases: []
      - name: 保持 Section Name 唯一
        body: |-
          同一 Element Contract 内的 Section names SHALL 唯一。

          - **Contract 包含重名 Sections**

            - Validator 发现同一 Element Contract 中两个 Sections 使用相同 name
            - Validator 返回 `DUPLICATE_SECTION_NAME` ERROR
        acceptanceCases: []
      - name: 保持 Acceptance Case Name 唯一
        body: |-
          同一 Section 内的 Acceptance Case names SHALL 唯一。

          - **Section 包含重名 Acceptance Cases**

            - Validator 发现同一 Section 中两个 Acceptance Cases 使用相同 name
            - Validator 返回 `DUPLICATE_ACCEPTANCE_CASE_NAME` ERROR
        acceptanceCases: []
      - name: 验证 Element Kind 引用
        body: |-
          每个 Element Declaration 的 `kind` SHALL 引用已声明的 Element Kind。

          - **Element 使用未声明 Kind**

            - Validator 无法在 Metamodel 中解析 Element 的 kind
            - Validator 返回 `UNDECLARED_ELEMENT_KIND` ERROR
        acceptanceCases: []
      - name: 验证 Relationship Kind 引用
        body: |-
          每个 Relationship 的 `kind` SHALL 引用已声明的 Relationship Kind。

          - **Relationship 使用未声明 Kind**

            - Validator 无法在 Metamodel 中解析 Relationship 的 kind
            - Validator 返回 `UNDECLARED_RELATIONSHIP_KIND` ERROR
        acceptanceCases: []
      - name: 验证 Kind Constraint 引用
        body: |-
          Element Kind 的 `parents`、`children` 与 Relationship Kind 的 `sourceKinds`、`targetKinds` SHALL 只引用已声明的 Element Kinds；该引用闭包 SHALL NOT 要求 `parents` 与 `children` 机械对称。

          - **Constraint 引用未声明 Kind**

            - Validator 在任一 Kind constraint 字段发现无法解析的 identity
            - Validator 返回 `UNRESOLVED_KIND_REFERENCE` ERROR
        acceptanceCases: []
      - name: 验证 Authored View 引用
        body: |-
          Authored View 的 `of`、list-form `include` 与 `exclude` SHALL 只引用已声明的 Elements；`include: '*'` SHALL 不要求逐项引用检查。

          - **View 引用未声明 Element**

            - Validator 无法解析 `of`、list-form `include` 或 `exclude` 中的 Element identity
            - Validator 返回 `UNRESOLVED_VIEW_REFERENCE` ERROR
        acceptanceCases: []
      - name: 保持 Identity 命名空间独立
        body: |-
          Semantic Model SHALL 将 identity 唯一性约束在各自的实体类型命名空间内：Element identity、Metamodel Kind identity（Element Kind 与 Relationship Kind 共用）与 Authored View identity SHALL 各自独立；不同命名空间使用相同 identity SHALL 合法，MUST NOT 被报告为冲突，且引用 SHALL 按字段的实体类型解析。

          - **Element 与 Element Kind 跨类型同名**

            - 模型同时包含 element-declaration `implementation` 与 element-kind `implementation`
            - CLI 加载该模型
            - 两个实体 SHALL 各自独立存在且 MUST NOT 产生冲突诊断
            - Element 的 `kind` 引用 SHALL 解析到 element-kind，引用 MUST NOT 因同名而解析到另一类型的实体
        acceptanceCases: []
      - name: 正文中的 Element 引用
        body: |-
          复用另一 Element 的语义时，作者 SHALL 在 Definition、Section 正文或 Acceptance Case 正文以 `[label](element:<identity>)` 表达引用，由上下文说明具体适用内容。仅提及概念可按阅读需要链接。引用只指向 Element，不指向 Section，不自动继承整个 Contract 或建立类型化关系。

          按 Markdown 链接目的地直接解析稳定 identity。标题不承载引用；文档路径、外部链接及代码或注释中的示范文本不参与。目标不必有 Contract，移动文件、拆分其 Section 或在 Change 中使用同一引用均不改变所指。
        acceptanceCases: []
      - name: 用户元数据
        body: Element Declaration 与 Element Kind 的顶层 frontmatter 中，框架不认识的字段 SHALL 作为用户元数据保留在存储中，不构成模型语义。正式模型、Candidate、Delta 的新增和修改均忽略其语义，不因有这些字段拒绝输入。框架已识别的字段仍按其定义、类型和适用限制处理。
        acceptanceCases: []
  element:semantic-model-build:
    declaration:
      identity: semantic-model-build
      kind: element
      parent: realization-process
      title: Semantic Model Build
      definition: Semantic Model Build 是 Realization 推进过程中构建或重建 Semantic Model 的过程。它在用户授权的探索范围与声明的权威依据下，由 Agent 编写完整的 Candidate Semantic Model，由 CLI 做只读确定性校验并给出 review digest，用户确认后由 CLI 原子提升为 Semantic Model 并保留必要 history；本过程不通过 Semantic Delta 演进模型，也不落实单次 Change 的项目改动。
    sections:
      - name: 遵守用户授权范围与依据
        body: |-
          Semantic Model Build SHALL 在用户授权的探索范围与声明的权威依据下推进。

          - **开始模型构建**

            - 用户明确范围与权威来源
            - Agent 只在授权边界内编译目标语义
        acceptanceCases: []
      - name: 选择探索范围与 Candidate 起点
        body: |-
          Build 启动时 SHALL 让用户选择探索范围（whole project、code and tests、documentation and current Xirang 或 custom paths and rules），并在当前 formal model 存在时显式选择 Candidate 起点（基于当前模型构建、重新构建或使用指定内容作为起点）。

          - **用户选择探索范围**

            - Build 在无 active Candidate 时启动
            - 用户声明的 source-of-truth 约束被记录在 `build.md`
            - 不静默将代码、测试、文档、配置、Git history 或当前 Xirang 指定为 source of truth

          - **用户选择基于当前模型构建**

            - 用户选择“基于当前 Xirang 构建”
            - Candidate 从当前 formal source 初始化，且 digest-confirmed promotion 前当前 formal source 保持不变

          - **用户选择重新构建**

            - 用户选择“重新构建 Xirang”
            - clean Candidate 只有空的四个语义分区，不预设根身份、Kind 或项目定义；首次 Build 同样可从此起点编写。当前 formal source MAY 作为选定证据但不被复制到 Candidate

          - **用户指定构建起点**

            - 用户选择"使用指定内容作为起点"
            - Candidate 仅从用户批准的路径初始化
            - SHALL NOT 推断额外的 baseline 路径
        acceptanceCases: []
      - name: 产出完整 Candidate
        body: |-
          Semantic Model Build SHALL 产出一个完整四分区 Candidate Semantic Model。

          - **Candidate 可供审查**

            - 模型编写完成
            - Candidate 联合包含 Metamodel、Elements、Relationships 与 Views

          - **Candidate 按四分区编写**

            - Agent 已解决所需的 semantic decisions
            - SHALL 编写 `.xirang/candidate/{metamodel,elements,relationships,views}/`，使其共同组成一个 Candidate
            - 每个 `elements/<identity>.md` 单元 SHALL 同时承载一个 Element Declaration 与至多一个 Element Contract（正文为 `## Specification`）
            - SHALL NOT 创建 `candidate/architecture`、`candidate/contracts` 或其他平行 Contract store

          - **Required element 需要 contract**

            - Agent 编写 `contract: required` 的 element kind
            - 每个 required element SHALL 在其自身 `elements/` 单元正文中携带 Contract（至少一个 Section）
            - Agent SHALL 将缺失 Contract 视为 decision gap，不得创建 catch-all owner 或独立 Spec 单元
        acceptanceCases: []
      - name: 不通过 Change 构建模型
        body: |-
          Semantic Model Build SHALL NOT 通过 Change 或 Semantic Delta 构建或重建 Semantic Model。

          - **执行 Project Build**

            - 目标是整体构建模型
            - Agent 使用 Candidate 而不创建模型 Change
        acceptanceCases: []
      - name: 只读校验 Candidate
        body: |-
          CLI SHALL 对 Candidate 执行只读确定性校验。

          - **Candidate 存在错误**

            - 校验发现无效语义或记法
            - CLI 返回 diagnostics 且不修改 Candidate
        acceptanceCases: []
      - name: 返回 Review Digest
        body: |-
          CLI SHALL 为有效 Candidate 返回绑定该精确版本的 review digest。

          - **Candidate 校验通过**

            - Candidate 没有验证错误
            - CLI 返回可供确认的 digest
        acceptanceCases: []
      - name: 由用户确认精确版本
        body: |-
          Promotion SHALL 仅接受用户确认的 Candidate 精确版本。

          - **Candidate 在确认后改变**

            - 当前内容与用户确认的 digest 不一致
            - CLI 拒绝 promotion
        acceptanceCases: []
      - name: 原子提升并保留 History
        body: |-
          用户确认后，CLI SHALL 将 Candidate 原子提升为 Semantic Model 并保留必要 history。

          - **Promotion 成功**

            - 当前 Candidate 匹配已确认 digest
            - 正式模型整体进入新状态且历史保留
        acceptanceCases: []
      - name: 整体替换正式模型
        body: |-
          Promotion SHALL 以 Candidate 的四个分区整体替换 `.xirang/model/`；Candidate 中不存在的正式模型单元 SHALL NOT 被保留。

          - **Candidate 删除旧单元**

            - 已确认 Candidate 不包含旧模型中的实体
            - promotion 后该实体不再属于正式模型
        acceptanceCases: []
      - name: 隔离临时构建依据
        body: |-
          `build.md` 等临时 scaffolding SHALL NOT 成为提升后 Semantic Model 的组成。 已确认设计来源快照同样 SHALL 只进入 Build history，不提升为正式模型分区。

          - **提升 Candidate**

            - promotion 成功
            - `.xirang/model/` 仅包含四个规范分区
        acceptanceCases: []
      - name: 先初始化再记录构建依据
        body: |-
          Semantic Model Build SHALL 在确定 Candidate baseline 并执行 `candidate init` 后，才将授权范围、权威顺序和当前要求写入 `.xirang/candidate/build.md`。独立的 CLI 托管决策记录 MAY 在 Candidate 初始化前建立，但不得提前写入尚不存在的 Candidate build.md；它不能绕过后续范围、依据与精确版本确认。

          - **开始新的 Build**

            - 用户已选择 Candidate baseline
            - Agent 先初始化 Candidate workspace，再写入 build.md
        acceptanceCases: []
      - name: 显式处理 Active Candidate
        body: |-
          进入 Build 时已存在 active Candidate，Semantic Model Build SHALL 向用户呈现其 baseline、inventory 与 status，并要求用户明确选择继续或授权丢弃后重新初始化。

          - **检测到 Active Candidate**

            - Candidate status 报告 active
            - Build 不静默继续或替换该 Candidate
        acceptanceCases: []
      - name: 在编写前通过 Modeling Decision Gate
        body: |-
          Semantic Model Build SHALL 在探索授权证据后、首次编写 Candidate 前解决所有会改变目标模型的未决选择，并按权威冲突、Element identity 与边界、hierarchy、Metamodel、Contracts、Relationships、Authored Views 的依赖顺序推进。

          - **多个目标模型符合现有依据**

            - 一个未决选择会改变稳定 identity、层级、契约、Kind、Relationship 或 View
            - Agent 提供受限选项并一次请求一个用户裁决
        acceptanceCases: []
      - name: 仅记录例外 Provenance
        body: |-
          `build.md` SHALL 仅在全局权威顺序之外记录用户裁决、权威冲突解决、非显然证据选择和明确排除的实现事实，并 SHALL 标识决策、依据及影响范围。

          - **语义直接来自全局权威**

            - 目标语义可从已记录权威唯一确定
            - Build 不为该语义重复创建逐条来源记录
        acceptanceCases: []
      - name: 按 BFS 语义层编写 Candidate
        body: |-
          Semantic Model Build SHALL 依次编写 Metamodel、Element Declarations 与 hierarchy、Element Contracts、Relationships、Authored Views；每个 Declaration SHALL 在对应 Contract 之前完成完整 Definition，并在每层完成后执行针对该层的 Agent 检查。

          - **中间层尚不完整**

            - required Contracts 尚未在 Declaration 层之后写入
            - Build 不对故意不完整的中间状态要求完整 candidate validate
        acceptanceCases: []
      - name: 按独立演进边界编写 Sections
        body: |-
          Semantic Model Build SHALL 以机制或规则体能否独立新增、修改或移除判断 Section 边界，并把承诺写在产生它的机制中；SHALL NOT 按句子、分句、`SHALL` 数量、单条承诺或目标条数机械拆分。

          - **动作与结果不可分**

            - 条件、动作、结果与保证属于同一不可独立演进的机制
            - Build 将它们保留在一个 Section 中
        acceptanceCases: []
      - name: 保留独立整体约束
        body: |-
          Element Contract 中只复述 Declaration Definition 或 sibling Sections 语义并集且不增加规范承诺的条目 SHALL NOT 成为 Section；独立的不变量、顺序、原子性、一致性或完成条件 SHALL 仍被表达，但不要求各自成为 Section。

          - **父级定义跨子能力顺序**

            - 整体 Element 需要约束多个子行为的顺序
            - Build 在负责的 Section 中保留该整体约束
        acceptanceCases: []
      - name: 确定性校验后执行独立语义审查
        body: |-
          完整 Candidate 通过 `candidate validate` 后，Semantic Model Build SHALL 启动一个新的 read-only clean-context 通用 subagent，要求其自行读取 `candidate.yaml`、`build.md`、四分区、权威来源、必要证据与 validation 结果并审查授权完整性和语义正确性；审查范围包括按机制划分的 Section 边界，以及规则正文不插例、Acceptance Case 仅在验收区且具有信息增量且与 Contract 其余承诺一致。这两项判据只适用于本次 Build 新写或修改的 Contract；与正式模型一致、原样沿用的 Contract 不因这两项单独构成阻塞问题。

          - **Candidate 结构有效**

            - deterministic validation 没有 ERROR
            - Build 在向用户呈现 digest 前执行独立 semantic review

          - **可选 subagent 加速探索**

            - 并行探索有助于 Agent 理解用户批准的项目范围
            - Agent MAY 使用 task-specific prompts 调用 subagents
            - Candidate validation 与 promotion SHALL NOT 依赖 subagent availability 或固定 subagent role
        acceptanceCases: []
      - name: 只以阻塞语义问题拒绝审查
        body: |-
          Candidate semantic review SHALL 只以 `BLOCKER` 或 `HIGH` findings 判定 FAIL，SHALL NOT 将措辞偏好或非阻塞样式意见送入修正循环。

          - **Review 只有样式意见**

            - Subagent 未发现授权、完整性或语义正确性问题
            - Semantic review 返回 PASS
        acceptanceCases: []
      - name: Candidate 修改后重新审查
        body: |-
          任何 Candidate 修改 SHALL 使先前 semantic review 结论失效；Build SHALL 重新运行 deterministic validation，并启动另一个新的 clean-context subagent。

          - **修正 Review Finding**

            - Agent 修改 Candidate source
            - Build 不恢复或复用原 subagent 上下文
        acceptanceCases: []
      - name: 缺少 Clean Context 时 Fail Closed
        body: |-
          当前工具无法提供 clean-context subagent 时，Semantic Model Build SHALL 暂停并报告缺失能力，SHALL NOT 退化为 authoring Agent 自审。

          - **工具不支持隔离委托**

            - Build 到达 semantic review gate
            - Build 不向用户声明 Candidate 已通过完整审查
        acceptanceCases: []
      - name: Promotion 后验证 Build 后置条件
        body: |-
          Promotion 成功后，Semantic Model Build SHALL 依次确认 Candidate inactive、正式模型通过 `arch validate`，且可读内容与已确认目标一致，才报告 Build 完成。

          - **Post-promotion Validation 有 Warning**

            - Formal validation success 且包含 warnings
            - Build 报告 warnings 但仍可完成
        acceptanceCases: []
      - name: 后置条件失败时不自动重试
        body: |-
          任一 promotion 后置条件失败时，Semantic Model Build SHALL 报告 promotion 是否成功、失败条件及当前 Formal/Candidate 状态，SHALL NOT 自动再次 promotion。

          - **Promotion 成功但 Candidate 仍 Active**

            - post-promotion status 不满足生命周期条件
            - Build 停止完成声明并报告异常
        acceptanceCases: []
      - name: 编写完整 Element Definition
        body: |-
          Semantic Model Build SHALL 结合 Element 的 parent、children 与 siblings 编写完整 Definition，使 Agent 可仅从 Declaration 与相邻层级上下文识别该 Element 的概念身份、独立理由和范围边界。

          - **Definition 只是标题换写**

            - Candidate Declaration 未完整表达 Element 的概念身份或边界
            - Build 在进入 Contract 层前修正该 Definition
        acceptanceCases: []
      - name: 独立审查 Definition 质量
        body: |-
          Candidate semantic review SHALL 检查每个 Definition 是否完整、是否混入 Contract 或实现语义，以及是否与 parent、children 或 siblings 重复、冲突或发生边界漂移。

          - **Clean-context Review 发现概念边界冲突**

            - 两个 Elements 的 Definitions 无法区分各自独立概念范围
            - review 返回阻塞 finding，Build 修正 Candidate 或返回 Modeling Decision Gate
        acceptanceCases: []
      - name: Element Kind 是语义标签不约束层级
        body: |-
          Semantic Model Build 编写 Element Declaration 时 SHALL 将 Element Kind 视为项目定义的语义标签，而非层级约束：优先选择最能准确表达该 Element 语义的最具体既有 Kind；当无合适 Kind 时，通过 Metamodel 新增或细化 Kind，而不是削弱 Element 的语义仅因能通过验证就使用泛化 Kind。任何 Kind 可出现在任意深度，父 Element 的 Kind 不限制子 Element 的 Kind。层级只表达抽象→细化。`parent` 字段必需，children 由 parents 推导获得。

          - **跨 kind 层级**

            - Agent 编写一个 element 其为任意 Kind
            - Build SHALL 接受该层级结构
            - SHALL NOT 因 kind 不匹配白名单而拒绝

          - **无合适 Kind 时通过 Metamodel 新增**

            - 项目当前没有 Kind 能准确表达 Element 的语义
            - Build SHALL 在 Metamodel 中新增或细化一个 Kind
            - SHALL NOT 使用一个虽然可验证但语义不匹配的泛化 Kind
        acceptanceCases: []
      - name: 从 legacy 文档恢复语义需 agent 选择归属
        body: |-
          Semantic Model Build 从 legacy 文档或正式模型恢复仍适用的行为时，SHALL 由 Agent 确定每段内容归属于哪个 Element、哪个层级、哪个 Contract Section。内容归属是语义选择，需要 model 理解能力，不得由文件名称、标题匹配或程序化映射自动决定。

          - **纯复制可直接做**

            - 恢复内容可直接复制且无需改写
            - Agent MAY 直接复制

          - **非复制改写必须通过 subagent**

            - 恢复内容需要改写或词汇迁移（如 `spec` → `contract`、`architecture-delta.c4` → 四分区 Semantic Delta、`.opsx` → `.xirang`）
            - Agent SHALL 通过 subagent 完成（有 subagent 时）
            - SHALL 使用初始阶段用户选择的模型

          - **已覆盖内容不重复添加**

            - Candidate 已有内容覆盖 legacy 文档的同义行为
            - Agent SHALL 跳过该内容

          - **退役行为不复活**

            - legacy 文档包含已明确排除的退役行为（如 architecture-delta.c4 持久化、Spec store/registry/frontmatter、`xirang change/spec/diff` 命令组、独立 `xirang sync` 或 `--no-sync`、impact-sweeper、operation label 接受）
            - Agent SHALL NOT 将该行为写入 Candidate
            - SHALL 在 `build.md` 中记录 covered、added 与 retired 的 sources
        acceptanceCases: []
      - name: 按项目配置形成 Candidate hierarchy
        body: |-
          Semantic Model Build SHALL 在 Modeling Decision Gate 与首次 Candidate hierarchy 写入前消费 normalized `decomposition`：完整读取解析路径指向的指导文件，并按其形成 Candidate hierarchy；文件缺失或不可读时 fail closed。CLI 解析是机械的名称到路径映射，SHALL NOT 解释方法论内容。拆分指导只决定 Element abstraction/refinement 使用的分解坐标系，SHALL NOT 覆盖用户授权、证据权威、Element Contract 或 Relationship 语义。

          - **读取解析后的指导文件**

            - 有效配置的 `decomposition` 解析出指导文件路径
            - Build 在结构决策前完整读取该文件并遵循其拆分指导
            - 按单一维度组织同组兄弟，核对按需精化的概念边界和对父级的贡献

          - **指导文件不可用时停止结构形成**

            - 解析路径的指导文件缺失或不可读
            - Build fail closed 并报告该解析路径
            - 不以任何默认方法继续写入 Candidate hierarchy

          - **独立语义审查检查拆分一致性**

            - Candidate 进入 clean-context semantic review
            - review 检查 hierarchy 是否一致应用已选择的拆分指导
            - 检查同一 sibling set 未混合不相容的职责、生命周期、部署或实现维度
        acceptanceCases: []
      - name: 复用确认记录形成 Candidate
        body: Build SHALL 使用独立的 Build Record，按共享的写作与确认规则维护设计。对照完整最新 Record 直接核对适用的已确认承诺，保留条件、数值、时序、例外和正反例的具体验收结果。先解决影响目标的 pending 决策、遗漏和矛盾，不适用或无影响项说明理由。excluded 和 informative 只保留必要依据。CLI 比对已确认结构，Agent 判断语义忠实性。不存在来源时须在 `build.md` 写明用户豁免或无规范性确认，不创建空记录。
        acceptanceCases: []
      - name: 复制记录来源后确认精确 Candidate
        body: |-
          有来源时，Build SHALL 将唯一适用活动记录的精确原始字节复制到 Candidate 的 `records/<原始文件名>`，保留文件名大小写和换行。首次和恢复复制都先核对来源、祖先目录、受控目录与目的文件。目录必须真实，目标仅可缺失或为同名普通文件，拒绝符号链接、路径逃逸与额外来源。若已有来源与选定身份不同，先调和，不能擅自替换。只在已核实目录中独占创建临时文件后重命名发布，不通过目的文件写入，不从命令输出复写。失败或中断保留活动来源，未取得所需快照时不得将预检结果交付审阅。

          Build SHALL 对最终 Candidate 执行只读校验、独立审查和用户 digest 确认。有记录时在请求确认前和确认后调用提升前，以快照的精确文件名核对活动来源字节。缺失、不可读或不一致时停止，调和来源并按需重新复制、校验、审查和确认。用户或 Agent 修改了 Candidate、或 digest 改变时，原审阅和确认失效。无来源时核实记录决策，仍须校验、审查和确认。提升后核实 history 与来源清理结果，快照仅留在历史中。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: Build SHALL 以最终审阅版本和实际来源控制交接。
        acceptanceCases:
          - name: 审批期间活动记录变化
            body: 独立审查通过后用户修改了活动来源。即使 Candidate 未变，Build 也须暂停确认或提升，调和新版本并重新审查和确认。
          - name: 未完成快照
            body: 已选定 Build Record，复制前中断。恢复时核对原始来源并完成安全复制，未带快照的预检 digest 不得用于此次交付。
  element:semantic-objects:
    declaration:
      identity: semantic-objects
      kind: perspective
      parent: project.root
      title: 语义对象
      definition: 语义对象是从项目规范语义构成角度组织 Semantic Model 与 Change 的 Perspective。它独立建模以将项目应该是什么及应该如何变化，与负责落实这些意图的 Realization 区分开；包含 Semantic Model 与 Change，不包含落实过程、参与者或交互界面。
    sections:
      - name: 语义对象维度组织
        body: |-
          semantic-objects SHALL 从语义角度组织 Semantic Model 与 Change：Semantic Model 表达项目当前状态下的结构化语义，Change 表达一次项目演进的意图、方案、落实安排及其对模型的影响。两个维度在自身层级完整描述，跨维度语义覆盖是允许的。

          - **语义对象容纳模型与变更**

            - 浏览 semantic-objects 的 descendants
            - 同时呈现 Semantic Model 的组成（Metamodel、Hierarchical Elements、Relationships、Views）与 Change 的组成（Semantic Delta、Change Plan）

          - **维度独立演进**

            - Change Plan 明确改进，Semantic Delta 表达相应的模型变化，可为空
            - Semantic Model 与 Change 各自作为独立语义对象演进
            - 语义对象的组织不引入新的规范性语义
        acceptanceCases: []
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
  element:snack:
    declaration:
      identity: snack
      kind: element
      parent: implementation-first-path
      title: Snack
      definition: Snack 是从已有实现出发调和完整 Change 的活动。它对照用户意图、当前模型和实现证据识别实际影响、已有成果和缺口，衔接后续开发、规划、独立审查或收束。
    sections:
      - name: 对照模型与实现证据识别影响
        body: |-
          Snack SHALL 从已经发生的项目实现出发，经 CLI 查询 Elements、Relationships 与 Element Contracts，结合会话、工作区、暂存区、HEAD 和用户指定的差异等适用依据，分别识别 Contract 与结构影响。

          只有已确认意图和实现证据足以确定稳定概念身份与边界时，才可创建或修改 Element Definition。文件名、类名、符号、调用关系或实现移动本身不能证明 Declaration 改变。目标语义仍有歧义时，标出未决内容并取得用户裁决。
        acceptanceCases: []
      - name: 移交验证与收束
        body: Snack SHALL 在 Formation 内完成必要审查与确认，报告实际差量与剩余问题。形成完整 Change 后，询问用户是否跳过独立 Review 直接归档，或先审查、继续开发。选择先审查时交接已有实现的范围和基线依据；选择直接归档时交接用户的明确决定和实际进度。完成形成审查不代表已取得独立评价。
        acceptanceCases: []
      - name: 按证据调和制品
        body: Snack SHALL 读取已有完整计划和差量，按确认意图、当前模型和实现证据补齐缺失、修订过时或矛盾的制品，保留仍准确及无关内容。区分实现事实与意图，核对既有结构及各层长期承诺。任务文件保留已有工作和处置；工作完成且无目标时明确声明无实施目标。发现缺口保留原目标，说明剩余工作，不自行规划或宣布完成。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 核对调和范围和交接依据。
        acceptanceCases:
          - name: 既有实现同时改变两个机制
            body: 已有实现分别改变导入校验和导出排序，目标均已确认，提案已一致。Snack 保留提案，按需更新设计，以各自的 Section 表达两个独立机制，在对应 Contract 的验收区保留场景，无遗留工作或既有目标时在任务文件声明无目标。
          - name: 文件移动与概念改变
            body: 仅移动解析器并重命名实现符号，职责边界未变，不产生 Declaration 差量。若实现证据还可对应两个不同的职责边界且目标未定，标出歧义、等待用户确认，不从新文件名推断归属。
          - name: 形成审查和独立评价
            body: 完整计划和差量已与既有实现相符，用户确认形成结果，尚未选择下一步。此时可提供交接选择，不能据此宣布已有独立评价或执行归档。
          - name: 四个入口完成三个
            body: 用户要求统一四个 CLI 入口，只完成三个。指出第四个入口的缺口，既不缩为三个也不声明无工作或代拟第四项任务。用户可继续开发再调和，或转 Propose 安排。
  element:snack-role:
    declaration:
      identity: snack-role
      kind: element
      parent: agent
      title: Snack Role
      definition: Snack 是 Agent 从已有实现形成或调和 Change 的工作身份。它负责核实证据、维护适用的 Change 制品、向用户提交需要裁决的问题，并按用户选择交接当前实现；不承担实施、独立评价或归档。
    sections:
      - name: 限定 Change 写入范围
        body: Snack Role SHALL 仅在选定 Change 内维护完整 Change Plan 和 Semantic Delta。保留准确内容、已有任务与处置。说明实际缺口，不为已完成工作补写目标，不规划剩余工作，不绑定 Record 或修改项目实现。
        acceptanceCases: []
      - name: 按用户决定交接
        body: Snack Role SHALL 对形成结果和交接依据负责。向用户说明仍需裁决的内容和实际自检结果，确认下一步选择。需要独立审查时向 Apply 交接完整 Change、当前实现和实现前的依据；用户明确选择跳过独立 Review 并直接归档时，向 Archive 交接该授权。建议本身不授予后续行动权限。
        acceptanceCases: []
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
  element:text-presentation:
    declaration:
      identity: text-presentation
      kind: element
      parent: view-presentation
      title: Text Presentation
      definition: Text Presentation 是通过人类可读文本向用户传达 View 所组织语义信息的呈现方法。它可以使用标题、段落、列表、表格或文本差异等形式组织内容，使用户能够阅读、引用和审查 View；文本的排版、措辞与输出载体只服务于呈现。
    sections:
      - name: 以人类可读文本传达 View
        body: |-
          Text Presentation SHALL 通过标题、段落、列表、表格或文本差异等人类可读形式组织并传达 View 的语义信息，使用户能够阅读、引用和审查该 View。

          - **阅读 Change-derived View**

            - 系统以 Text Presentation 呈现一个 Change-derived View
            - 用户可从文本中识别该 View 组织的语义变化
        acceptanceCases: []
      - name: 排除程序化结构数据
        body: |-
          文本的排版、措辞与输出载体 SHALL 只服务于呈现且 SHALL NOT 构成规范性语义；仅供程序消费的结构化数据 SHALL NOT 属于 Text Presentation。

          - **CLI 返回 JSON IR**

            - CLI 输出仅供程序消费的结构化结果
            - 该结果不因采用文本编码而成为 Text Presentation
        acceptanceCases: []
  element:user:
    declaration:
      identity: user
      kind: element
      parent: participants
      title: 用户
      definition: 用户表达并确认用户意图，裁决无法仅从 Semantic Model、Change 与项目证据确定的语义与范围问题，并授权需要用户判断的重要决策与状态转换；用户不必亲自执行项目修改或确定性 CLI 操作。
    sections:
      - name: 表达用户意图
        body: |-
          用户 SHALL 表达项目或 Change 的用户意图。

          - **发起项目演进**
            - 用户希望建立项目或改变目标状态
            - 用户说明期望意图
        acceptanceCases: []
      - name: 确认用户意图
        body: |-
          用户 SHALL 确认将被落实的用户意图。

          - **Agent 形成目标表达**
            - Agent 将意图编译为 Candidate 或 Change
            - 用户确认该目标表达
        acceptanceCases: []
      - name: 裁决证据无法确定的问题
        body: |-
          用户 SHALL 裁决无法仅从 Semantic Model、Change 与项目证据确定的语义与范围问题。

          - **存在多个合理解释**
            - 不同解释会改变目标语义
            - 用户选择目标解释
        acceptanceCases: []
      - name: 授权重要决策与状态转换
        body: |-
          用户 SHALL 授权需要用户判断的重要决策与状态转换。

          - **提升 Candidate**
            - Candidate 已验证并呈现 digest
            - 用户决定是否授权 promotion
        acceptanceCases: []
      - name: 无需亲自执行落实操作
        body: |-
          用户 SHALL NOT 被要求亲自执行项目修改或确定性 CLI 操作。

          - **已完成必要授权**
            - 后续步骤可由 Agent 与 CLI 确定推进
            - Agent 代表用户完成操作
        acceptanceCases: []
  element:validation-commands:
    declaration:
      identity: validation-commands
      kind: capability-specification
      parent: deterministic-operations
      title: Validation Commands
      definition: Validation Commands 是顶层 validate 的确定性校验能力。它支持活动 Change 与正式 Element Contracts 的单项、批量和类型选择。对 Change 联合校验完整目标模型、绑定记录的确认结构与任务结构，按显式请求呈现编译器的差异预览，不修改来源或生成持久审阅制品。
    sections:
      - name: Scope and Non-goals
        body: 顶层 `validate` SHALL 只校验活动 Change 或 Formal Element Contract，支持单项、批量、按类型过滤和显式预览。校验成功或失败均不写 Formal、Delta 或审阅制品；不提供 `--artifacts` 或制品级校验。它不解释 HTML 标签语义，不改变 Web 渲染。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Change 校验 SHALL 先识别四分区的记法、操作及 identity 前置条件，再在同一基线上物化完整目标：已初始化且无语义内容时使用有效空基准，分区目录缺失等同该分区没有对象；非空模型无有效唯一根、来源不安全或不可读时不得当作空基准，联合检查 Metamodel、层级、引用、Contract 与任务结构。不能将源文件作为附加模块复制。声明与 Section 可在同一单元共同生效；仅有 Contract 操作时不要求结构操作。Contract 与结构源分别诊断，合并判定。

          Section 输入只接受 ADDED、MODIFIED、REMOVED；按宿主与 trim 后区分大小写的标题映射。ADDED 要求该 Section 尚不存在（新 Element 可以新增 Section）；MODIFIED、REMOVED 要求它存在。映射后只检查本次 ADDED、MODIFIED 的完整目标 Section，不只检查修改行。REMOVED 没有目标正文；未改动的旧 Section 缺少关键词不阻塞本次 Change。此范围不缩小完整目标的结构与引用校验。

          Formal、Delta、预览、校验与交付 SHALL 按同一 Markdown 边界区分操作、Section、Acceptance Case 和示例；结构标记须出现在可承载该结构的位置。规范正文只取 Section 自身在首个案例前的 Markdown 正文文字，其中须有独立大写单词 SHALL 或 MUST；仅有 MAY 不满足。首行或后续正文行均可，包括仅有 `**Constraint**: The system MUST ...` 的情形。围栏、代码示例、原始 HTML 节点、链接地址和链接标题不提供关键词；链接标签的正文可以。围栏后的真实正文仍计入。LF、CRLF、CR 不改变判断。Markdown 认出的 HTML 块整体保留，不解释标签，也不跨节点追踪 script、template 或注释状态。用于校验的文字不替代 Formal 或归档中的 Markdown 原文。

          单项、批量及预览中的 Change 校验 SHALL 对同一份成功编译的 Expected Semantic Model 逐份核对本 Change 绑定记录的 `structure`。按 identity 定位 Element、Kind 或有向 Relationship。已声明存在的对象必须存在，只比较明确指定的字段，显式 `parent: null` 也须相符，`removed: true` 要求对象不存在。未提及对象和未指定字段不受记录约束。无绑定时跳过此项。记录不参与合成目标，正式 Contract 单独校验不读取 Change 记录。

          Section 的划分以可独立演进的机制为依据。单项与批量校验 SHALL 不因正文长度产生拆分建议或任何诊断；结构和正文规则仍独立适用。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          任一源模块失败，整体 SHALL 失败，报告出错模块和位置，其余可解析内容仍可用。显式 `--preview` 可呈现确实可计算的部分，不声称目标完整；默认只报问题。Error、warning、info 指向源文件和结构化位置；错误给出可执行的修正指引（期望结构、示例标题和适用命令）。缺必要章节给出最小规范骨架并指向共享写作 reference。缺正文或必需关键词，说明 Section 自身需要什么正文并给出合规示例。

          - 重复新增建议用 MODIFIED；修改不存在的 Section 报其名并建议 ADDED；宿主不存在时说明不能修改。删除不存在的 Section 报错。非法 RENAMED Sections 报 `UNSUPPORTED_OPERATION`，提示先 REMOVED 旧标题再 ADDED 新标题。
          - 显式 Change 不存在或已归档时报告 unknown active change，不校验其他 Change。引用未知 Element 时指出 Delta 路径和语义错误，不改 Formal。
          - 四分区没有 Semantic Delta 源单元时，有 `.delta-noop` 才豁免无差量错误；无标记则报告 `No deltas found` 类错误并说明允许的 Section 操作。仅含导航占位的 Element 单元须与 Formal 声明一致；该单元可通过校验但不产生语义操作，无需 `.delta-noop`。

          已绑定记录无法安全读取、格式非法或结构不一致时，对应 Change SHALL 校验失败，诊断标明来源。结构冲突给出对象 identity、字段及预期与实际差异。无有效目标时不得以局部编译结果证明一致。`--preview` 仍可显示可计算的差异。不得写回来源或结果。
        acceptanceCases: []
      - name: 选择、输出与预览
        body: |-
          `validate` SHALL 在允许交互的终端无参数时提示选择。JSON 模式、非 TTY、`--no-interactive` 或 `XIRANG_INTERACTIVE=0` 禁止交互；无选择时打印可用命令或 flags 并退出 1。唯一名称自动匹配；重名说明两类匹配、建议 `--type change` 或 `--type contract`，退出 1 且不执行。显式类型按指定类型处理；未知名称报告 not-found、给出可用的近似建议并退出 1。

          `--change <name>` 选择一个活动 Change。`--all` 批量检查全部活动 Change 和有 Contract 的 Formal Elements；`--changes`、`--contracts` 分别过滤类型，不包含 archive。批量有界并发（默认约 6）。非 JSON 模式无问题且未请求预览时两条流均为空，问题写 stderr。JSON 将各对象的 id、type、具体问题、可用位置和适用行动汇入 `diagnostics`，保持对象归属，不输出逐项通过回执或 durationMs。失败退出 1；非 strict 的 warning 不单独导致失败，显式 `--strict` 下所有 warning 均计为失败，不为授权跳过自动豁免。非交互不显示过程计数、当前项或 spinner。

          批量 JSON SHALL 在同一结果的 `data` 返回实际完成判定的对象数 `total`、按本次校验模式通过的 `passed` 和失败的 `failed`，各对象仅计一次，total = passed + failed。空集合三项均为 0。发现来源失败时不虚构对象或把未检查者计为通过；能确定的统计照常交付，整体失败，具体诊断指明不完整的范围。单项成功且无诊断和显式结果只返回 `{"success":true}`。

          只有显式 `--preview` 才在 stdout 呈现来自同一编译器和 Diff IR 的实体级 summary 与按类型和稳定 identity 标识的 concise entries；JSON 将可计算的 `summary`、`entries` 放在 `data` 中；`--json` 不隐式开启预览，也不返回完整 before/after。有效空差异有空 entries；只有 Contract 差异时不显示虚构的结构变化。不创建 effective-change.md 等展示制品。
        acceptanceCases: []
      - name: 任务目标校验
        body: |-
          存在 `tasks.md` 时，CLI SHALL 按 [Tasks](element:tasks-document) 的布局检查目标声明、引用、处置与验证方向。`## Goals` 后至少一个实施目标，或独立声明 `## Goals: none`。二者互斥。任一布局均可附加非空修正组；空 Goals、仅修正或缺少目标声明均不合法，不从形成路径推断。

          实施目标有具体描述、一项或多项交付对象引用、恰一条非空 Verify。Proposal、Design 与 Contract 可重复或组合。计划引用逐条检查非空，不解析提案或设计匹配名称；语义由 Agent 核实。Contract 使用 ``- Contract: `<identity>` / Section "<title>"``，未跳过项的每条 Contract 引用均须解析到目标或正式模型的相应 Section。校验不要求文件、命令、案例锚点或逐项 Check，不从排列推断执行次序。

          CLI SHALL 按任务与处置规则校验整份文件的分组、编号、描述、字段、层级和状态，修正的引用和 Verify 分别可选，有引用时同样校验。跳过的目标和修正保留原字段和 Skip 原因，仍检查字段结构、必填性及引用语法，引用不查所指 Section 是否存在，也不用于覆盖。无编号的分类修正、过深嵌套、关闭父项含待办、缺非空 Skip 且不能继承均定位报错，不兼容、不跳过或迁移。父项跳过时子项可继承；CLI 不推断授权、实际完成或证据。合法待办不报格式错误。修正与子项不补足目标的覆盖义务。

          声明 `## Goals: none` 时仍独立检查修正，不产生未引用 Section 或被移除 Element 的覆盖警告。

          有实际实施目标时，校验 SHALL 以本 Change Semantic Delta 的 Section 条目与全部未跳过目标的 Contract 引用做显式比对。只有这些引用可用于目标覆盖：

          - ADDED、MODIFIED 或 REMOVED Section 缺少有效目标引用时，逐条报 WARNING，写明 Element identity 与 Section 标题。
          - Element Declaration 为 REMOVED、该 Element 在 Formal 模型中有 Contract，且没有有效目标引用其任一 Formal Section 时，只报一条 WARNING，写明该 Element；被移除 Element 没有 Contract 时不报。Delta 同时声明移除该 Element 的 Section 时，覆盖仍按整个 Element 判断，不额外报 Section WARNING。
          - Section 匹配沿用引用校验的宿主 identity 与 trim 后区分大小写的标题。

          没有 `tasks.md` 时不做任务校验，也不报这些 WARNING。警告 SHALL 指明没有未跳过的 Goal 提供所需引用，引导对照当前承诺和已记录的跳过决定核实是否遗漏工作，不断言从未被引用，不判断是否需要实现或授权是否成立；不使默认校验失败，也不阻止依赖 Change 校验的目标模型写回，仅在 `--strict` 下视为 error。

          单项、批量和预览校验以及目标模型微调写回使用相同的布局与引用规则。微调时针对写回候选目标和 Formal 核对引用，错误阻止写回并保留原 Delta。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下用例 SHALL 以实际目标结构、诊断、读回内容及写入前后的状态为准。
        acceptanceCases:
          - name: 注释不产生结构
            body: |-
              以下有效 Element Delta 只新增 Real rule；注释中的 Section、Acceptance Case 都不进入模型结构；注释保留原文，其中的 SHALL 不能替代规范正文。
              ```markdown
              ## ADDED Sections

              ### Section: Real rule

              Root SHALL keep the record.

              <!--
              ### Section: Commented example
              Root SHALL NOT be installed.
              #### Acceptance Case: Commented case
              This is an example.
              -->
              ```

              预览与交付后 Formal 回读均只有 Real rule；Formal 正文与封存的 Delta 保留注释原文。
          - name: 块后真实操作
            body: |-
              以下 HTML 块里的反引号不是 Markdown 围栏；换成含反引号的 HTML 注释同理。随后的 RENAMED Sections 必须报 UNSUPPORTED_OPERATION；预览与交付均应拒绝，不写 Formal、不移动活动目录。
              ````markdown
              ## ADDED Sections

              ### Section: Real rule

              Root SHALL keep the record.

              <div>
              ```
              </div>

              ## RENAMED Sections

              ### Section: Old rule
              Root SHALL keep the old rule.
              ````
          - name: 正文按 Markdown 节点取词
            body: |-
              ```markdown
              <!-- note --> <script>
              const example = "MUST";
              </script>
              ```
              第一行是 Markdown 的 HTML 块，第二行是普通段落；其中的 MUST 计入，不因 HTML 的 script 含义排除。
              ```markdown
              <template>
              <p>example</p>

              <p>Only MUST in template</p>
              </template>
              ```
              此例只产生 Markdown 原始 HTML 块，没有正文关键词；依据是 Markdown 节点，不是 template 标签。如果标签之间另有 Markdown 普通段落，按普通段落处理。
              ```markdown
              Read [the guide](/guide "MUST")
              ```
              只有链接标题含 MUST，不计入。链接的可见标签可以承载规范正文。标签属性里的 `<!--` 不另外开启一段跨节点注释，也不得因此吞掉后续 Markdown 正文。

              `[The system MUST keep the record](/guide)` 可提供关键词；`<span title="<!--">Root MUST keep the record.</span>` 中属性不吞掉后续正文。把含 MUST 的代码放入 Markdown 代码围栏则不提供关键词。仅列 MAY 或仅在验收案例中出现 MUST 均不满足。
          - name: 只查本次目标正文
            body: 旧 B 缺词，只修改合法 A 时不因 B 失败。同时修改 B 则核对 B 的完整目标正文，包括未变化的行；B 若仍缺词即拒绝。删除 B 只核对操作是否合法，不查已删除的正文。
          - name: 验证入口与输出保持独立
            body: 无交互且未选项时退出 1；单项重名时提示指定类型。仅有 warning 时默认不失败，严格模式失败。单独给 --json 不输出差异；显式预览才输出实际可计算的 entries。
          - name: 目标格式与无差量声明
            body: 引用有效 Section 且有验证方向的目标不因没有文件或命令而失败；目标缺少验证方向时报错。四分区为空时有 .delta-noop 不报无差量，缺少该标记则报错。
          - name: 一个目标引用多个 Section
            body: G1 有两条 Contract 行，分别指向存在的 `A` / Section "S1" 与 `B` / Section "S2"，并有一条验证方向：任务校验通过。把第二条改为不存在的 `B` / Section "Missing"：报错并指出这条引用。只有一条有效引用的目标仍然通过。
          - name: 未被引用的 Delta Section 报警告
            body: Delta 对 `A` 新增 S1、修改 S2、移除 S3；tasks 只有 G1 引用 `A` / Section "S1"。默认校验退出 0，并有两条 WARNING，分别写明 `A` 的 S2 与 S3。为 G1 补引用 S2，并新增 G2 引用 S3（S3 仍在 Formal Contract 中）后，这两条 WARNING 不再出现。存在任一此类 WARNING 时，`--strict` 使校验失败。
          - name: 移除整个 Element 只报一条
            body: Delta 只有 `B` 的 Declaration REMOVED，`B` 在 Formal 模型中有 S1、S2、S3；tasks 没有引用 `B`：只报一条写明 `B` 的 WARNING，不按 S1、S2、S3 各报一条。任一未跳过目标引用 `B` / Section "S2" 后不再报。若 Delta 同时列出 `B` 的 S1、S3 为 REMOVED，仍只报一条写明 `B` 的 WARNING；引用未显式列出的 S2 也不再报。被移除的 `C` 在 Formal 模型中没有 Contract：不报。
          - name: 没有 tasks.md 不检查覆盖
            body: 形成中的 Change 尚无 `tasks.md`，Delta 修改了 `A` 的 S1：校验不报未被引用的 WARNING。
          - name: 无目标与独立修正
            body: "修改 A 的 S1 并移除有 Contract 的 B，任务文件为 `## Goals: none` 加合法 R1、R2。无其他问题时 `--strict` 通过，无目标覆盖警告。删去声明、只留空修正标题、前置空 Goals 或为待办 R1 引用不存在的 Section，分别报错。改列 G1 时实际检查覆盖。"
          - name: 历史引用与当前覆盖
            body: |-
              用户取消配置导出，新增的「配置导出」Section 随修订撤掉。G2 为 `[-]`，保留原引用、Verify 与 Skip，仍合法。跳过的 R1 保留同一引用也合法。引用的 identity 语法非法，或 G2 缺少全部引用、Verify 或必要的原因，分别报错。改为待办或已完成并去掉 Skip，仍引用不存在的 Section，报引用错误。

              若另一项仍需交付的 S2 只被已跳过的 G2 引用，报告 S2 的覆盖警告；已移除且有正式 Contract 的 B 也仅被跳过目标引用时，仍对 B 报一次警告。另有未跳过的目标提供相应引用后，警告消失。
          - name: 微调与任务引用
            body: 当前 Delta 另有有效修改。编辑目标时撤掉仅由已跳过 G2 引用的新增 Section，其他内容均合法，写回成功，G2 的依据原样保留。同一初始内容中 G2 仍为待办或已完成时，写回因引用失效被拒绝，原 Delta 不变。换为明确无实施目标且跟踪合法 R1 的 Change，允许写回。
          - name: 结构声明与目标不一致
            body: 绑定记录确认 payment 的 parent 为 order，完整目标为 account，即使两种结构分别都合法，`xirang validate --change` 和批量校验中该 Change 均失败并指出记录、payment、parent、order 与 account。未确认的 title 不作比较。
          - name: 多份来源和删除
            body: 绑定两份记录，第一份已满足，第二份确认删除的 Kind 仍存在，校验失败。移除该对象且完整目标合法时通过。未绑定及其他 Change 的记录不施加结构约束。
          - name: 不识别旧式修正
            body: "`- [ ] [code_fix] 描述` 和 `- [ ] [artifact_fix] 描述` 各自触发指向 tasks.md 对应行的格式诊断，附简短提示和当前模板的获取方式。Agent 可据此读取原行。合法 R1 无 Contract 或 Verify 仍通过格式检查。"
          - name: 单项校验成功与大段正文
            body: 合法业务规格的 Business Logic 超过 500 字符，其他结构、正文与案例均有效。单查与批量都不因长度输出 INFO 或拆分建议。普通单查退出 0 且两条流为空，JSON 单查只返回 `{"success":true}`。仅将 Business Logic 改为自定标题仍通过；清空 Section 自身正文则报结构错误。
          - name: 批量统计与发现失败
            body: 100 项全部通过时 success 为 true，total/passed/failed 为 100/100/0；其中一项失败时为 false 和 100/99/1，诊断定位该项。已校验的 99 个 Contract 全部通过、另一个目录不可读时为 false 和 99/99/0，诊断定位目录。成功的空批次为 true 和 0/0/0。
          - name: 任务读取失败仍有可用预览
            body: 指定 `validate --change sample --preview --json`，已编译出差异，但 tasks.md 不可读。退出 1，单个对象的 success 为 false，data 仍有实际 summary 和 entries，diagnostics 指出任务读取失败。去掉 --preview 不交付差异。
          - name: 仅跳过目标引用
            body: 只有已跳过的 G1 引用了目标 Section，另有一项 Required Correction 引用它。普通和严格模式均说明没有未跳过目标覆盖并指向承诺与跳过决定；仅此警告时普通模式退出 0，严格模式退出 1，JSON 的 success 分别为 true、false。
          - name: 引用核对的职责
            body: G1 只引用 Proposal「消除重复判定」或只引用 Design「共享判定」，均有一条 Verify，格式通过。增加一条非空的另一方案名，即使写错也不做文本匹配；空白引用、只有 Verify、两条 Verify 或另附失效的当前 Contract 引用均失败。R1 可无字段、仅有引用、仅有一条 Verify 或两者都有。
  element:view-presentation:
    declaration:
      identity: view-presentation
      kind: perspective
      parent: views
      title: View Presentation
      definition: View Presentation 是 Views 按语义信息如何传达给用户划分的呈现维度。View 可以采用 Visual Presentation、Text Presentation，或者同时提供两种呈现方法；呈现方法不改变 View 的呈现视角、组成方式或所依据的规范性语义。
    sections:
      - name: 支持一种或多种呈现方法
        body: |-
          View Presentation SHALL 允许一个 View 采用 Visual Presentation、Text Presentation 或同时采用两种方法。

          - **同时提供视觉与文本呈现**

            - 一个 View 需要支持浏览和引用
            - 系统可同时提供 Visual Presentation 与 Text Presentation
        acceptanceCases: []
      - name: 不改变 View 语义依据
        body: |-
          同一个 View 的不同呈现方法 SHALL 表达同一呈现视角，并 SHALL NOT 改变该 View 的组成方式或规范性依据。

          - **切换呈现方法**

            - 用户在同一 View 的视觉与文本形式之间切换
            - View 选择和组织的语义保持一致
        acceptanceCases: []
  element:views:
    declaration:
      identity: views
      kind: element
      parent: semantic-model
      title: Views
      definition: Views 是 Semantic Model 面向用户的呈现层。View 面向特定的理解、讨论、审查或决策目的，选择、组织并呈现 Semantic Model 的语义对象及与 Change 相关的派生信息；Views 不引入规范性语义，也不改变或替代 Semantic Model 与 Change 所表达的规范性语义。
    sections:
      - name: 组织面向用户的模型视角
        body: |-
          View SHALL 从 Semantic Model 中选择并组织 Elements 与 Relationships，以形成面向用户的特定视角。

          - **用户切换视角**

            - 用户选择一个 View
            - 系统按该视角组织相关 Elements 与 Relationships
        acceptanceCases: []
      - name: 不承载规范性语义
        body: |-
          View SHALL NOT 引入规范性语义，且 View 的变化 SHALL NOT 改变 Semantic Model 的语义。

          - **调整 View 布局**

            - View 的选择或布局发生变化
            - 模型规范性语义保持不变
        acceptanceCases: []
      - name: 区分 Authored 与 Derived Views
        body: |-
          Views SHALL 由 Authored Views 与 Derived Views 组成。

          - **确定 View 来源**

            - 系统提供一个 View
            - 该 View 要么由用户声明，要么由语义输入派生
        acceptanceCases: []
      - name: 区分 View Composition 与 View Presentation
        body: |-
          Views SHALL 以 View Composition 表达呈现视角如何形成，并以 View Presentation 表达语义信息如何传达给用户；两个维度 SHALL 相互独立。

          - **同一 View 采用多种呈现方法**

            - 一个 Authored View 或 Derived View 同时提供 Visual Presentation 与 Text Presentation
            - 两种方法表达同一呈现视角且不改变该 View 的组成方式
        acceptanceCases: []
      - name: 排除纯程序化数据
        body: |-
          仅供程序消费的结构化数据 SHALL NOT 属于 Views。

          - **CLI 输出结构化结果**

            - CLI 输出仅供程序消费的 JSON 结果
            - 该结果不因文本编码而成为 View
        acceptanceCases: []
  element:visual-presentation:
    declaration:
      identity: visual-presentation
      kind: browser-specification
      parent: view-presentation
      title: Visual Presentation
      definition: Visual Presentation 是通过图形元素、空间组织与视觉编码向用户传达 View 所组织语义信息的呈现方法。它可以提供选择、导航和下钻等交互，使用户能够观察整体结构并查看局部语义；图形布局、视觉样式与交互状态只服务于呈现。
    sections:
      - name: Scope and Non-goals
        body: Visual Presentation SHALL 通过图形元素、空间组织与视觉编码传达 View 的语义信息，并 MAY 提供选择、导航和下钻交互；负责布局与关系呈现、尺度相关可读性和嵌套对比，不改变 View composition 或模型规范性语义。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Visual Presentation SHALL 通过以下规则保持原生布局、业务样式、关系身份与运行时可读性。

          #### 视觉选择不构成规范性语义

          图形布局、视觉样式与 runtime interaction state SHALL 只服务于呈现，SHALL NOT 成为 Semantic Model 或 Change 的规范性语义。持久 presentation MAY 存在于 Metamodel，作为 Element Kind 的 `nodePresentation` 或 Relationship Kind 的 `presentation` 全局默认值；它不改变 Kind 的规范语义、View composition 或 Relationship identity。Renderer SHALL 使用 LikeC4 默认值补全缺失字段，且非法值 SHALL 在 Xirang 输入校验阶段被拒绝。

          #### 原生布局管线

          Visual Presentation SHALL 基于由官方 LikeC4 parser 与 validator 建立的 base model，让每个 Web runtime projection 通过官方 compute-view 与 Graphviz layout 产生最终 geometry 与 Relationship routing；正常呈现 SHALL NOT 在 layout 后使用另一套固定网格或手工 spline 替换结果。

          #### 叠加差异而不覆盖业务呈现

          Visual Presentation SHALL 将 Element Kind 与 Relationship Kind presentation 作为前景业务样式，并通过独立 overlay 呈现 ADDED、MODIFIED 与 REMOVED；diff state SHALL 同时使用非颜色视觉标记，SHALL NOT 仅通过覆盖业务 color、line、head、tail、shape 或 border 表达。

          #### 分离 Relationship Edges

          Visual Presentation SHALL 为每个 Xirang Relationship 保留独立 visual edge，分别使用各自 identity、Kind presentation、diff state、label、arrow 与 details mapping。布局前，映射到相同可见 endpoints 的同向 Relationships 聚合为单条携带全部 relation identities 的官方 Graphviz edge 以复用 geometry，避免平行关系数导致的布局/内存爆炸；布局后，Xirang 依据聚合 edge 携带的 identities 恢复独立 visual edges，并重新应用各自的 Kind presentation 与 diff state。A→B 与 B→A 作为不同方向由 Graphviz 分别 routing，不得方向合并；同向不同 Kind 或同向不同 diff operation 的 Relationships 保持独立 identity、label、presentation 与详情映射，共享 geometry 不改变语义或交互身份。

          #### 在重新布局时保持视觉锚点

          Graphviz 在 focus、展开或 Mode 变化后 MAY 重新排列 projection；Visual Presentation SHALL 以触发 Element 或当前 focus 作为视觉锚点，尽量保持其屏幕位置与 viewport，并以平滑过渡更新其他节点。系统 SHALL NOT 在每次交互后自动 fit 全图。

          #### Compound endpoint 布局预处理

          Visual Presentation SHALL 在官方 Graphviz layout 之前，对包含 compound endpoint edges 的 Element View projection 跳过 `unflatten` 的 disconnected-node chaining 预处理，直接使用 LikeC4 printer 生成的 DOT 进入 Graphviz layout；Full Model 的折行候选与普通候选均遵守该约束；对不包含 compound endpoint edges 的 Element View projection，SHALL 保留既有 `unflatten` 预处理。判定 SHALL 基于 layout 前已建立的 compound endpoint 拓扑，不依赖 View 来源、focus、expanded set 或 Presentation Mode。

          #### 可读性与安全布局选择

          Visual Presentation SHALL 随观察尺度调整内容密度和文字大小，在可用边界内保持节点与容器文字可读，并在多层嵌套中保持标题和边框可辨识。Full Model SHALL 仅在原生折行布局安全且改善参考视口可读性、边长增长处于约定范围内时采用折行，否则保留普通 Graphviz 布局；Authored、dynamic 与 deployment views 保持既有布局行为。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 当前 projection 无法完成普通 Graphviz layout 时，Browser SHALL 显示结构化错误与 retry，不静默切换其他 renderer。折行候选路由失败或收益不足时 SHALL 使用普通候选；文本空间不足时 SHALL 优先保持节点边界，必要时截断。非法 Kind presentation SHALL 在 Xirang 输入校验阶段拒绝，缺失字段使用 LikeC4 默认值。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 系统 SHALL 通过以下验收案例验证本 Contract 的承诺。
        acceptanceCases:
          - name: 以视觉形式传达 View：浏览层级结构
            body: |-
              - 用户通过 Visual Presentation 查看一个层级 View
              - 用户可观察整体结构并导航到局部语义
          - name: 视觉选择不构成规范性语义：调整视觉布局
            body: |-
              - 同一 semantic projection 的节点位置、routing 或 viewport 发生变化
              - View Selection 与模型规范语义保持不变
          - name: 视觉选择不构成规范性语义：Kind presentation 不改变语义
            body: |-
              - Element Kind 声明 `nodePresentation` 或 Relationship Kind 声明 `presentation`
              - 该 Kind 实例的职责、行为、层级与 Relationship 语义保持不变
              - presentation 不参与 View Selection 决策
          - name: 视觉选择不构成规范性语义：缺失 Relationship presentation 字段
            body: |-
              - Relationship Kind 未声明 `presentation` 或只声明部分子字段
              - 缺失内容分别使用 LikeC4 默认值
          - name: 使用原生 LikeC4 布局管线：呈现 Model 与等价 Authored View
            body: |-
              - Model Selection 与 Authored View Selection 形成相同可见语义集合
              - 两者使用相同 LikeC4/Graphviz 管线
              - Full Model MAY 在该管线的 DOT 生成阶段启用兄弟单元折行择优；Authored View 保留既有布局配置
              - 两者均不在 layout 后替换 Graphviz geometry 或 spline
          - name: 使用原生 LikeC4 布局管线：Graphviz 失败
            body: |-
              - 当前 projection 无法完成 Graphviz layout
              - Browser 显示结构化错误与 retry
              - 不静默回退低质量 renderer
          - name: 叠加差异而不覆盖业务呈现：呈现修改的 Relationship
            body: |-
              - 一个具有 Kind presentation 的 Relationship 为 MODIFIED
              - 前景 edge 保持该 Kind 的 color、line、head 与 tail
              - 更宽的半透明 underlay 与状态图标表达 MODIFIED
          - name: 叠加差异而不覆盖业务呈现：呈现 REMOVED Element
            body: |-
              - diff-capable projection 包含 REMOVED Element
              - Element 保留 before-state 业务样式并降低主体透明度
              - 状态描边与图标明确表示 REMOVED
          - name: 叠加差异而不覆盖业务呈现：非颜色识别
            body: |-
              - 用户无法依赖颜色区分 diff state
              - 状态图标、形态与 tooltip 仍可区分 ADDED、MODIFIED 与 REMOVED
          - name: 分离 Relationship Edges：同时呈现两个方向
            body: |-
              - 当前 projection 包含 A→B 与 B→A
              - 两个方向的路径由 Graphviz 分别 routing，且任一 edge 可独立 hover、选择和打开详情
          - name: 分离 Relationship Edges：一个方向发生变化
            body: |-
              - reciprocal pair 中只有一个 Relationship 携带 diff operation
              - diff overlay 只作用于该方向
              - 另一方向的业务 presentation 保持不变
          - name: 分离 Relationship Edges：同向 Relationships 具有不同 Kind presentation
            body: |-
              - 多个同向 Relationships 映射到相同可见 source/target 且使用不同 Kind presentation
              - 每个 Relationship 保留独立 visual edge、label 与业务 presentation
              - 一个 edge 的 diff operation 不改变其他 edge
          - name: 在重新布局时保持视觉锚点：就地展开 Element
            body: |-
              - 用户展开一个具有 children 的 Element并收到新 layout
              - 该 Element 尽量保持原屏幕锚点
              - viewport 不被自动重置为全图
          - name: 在重新布局时保持视觉锚点：首次打开 projection
            body: |-
              - 一个 projection 首次显示且没有既有视觉锚点
              - Browser MAY 执行初始 fit view
          - name: 跳过 Compound Projection 的 disconnected-node chaining 预处理：呈现 Compound Projection
            body: |-
              - 当前 Element View projection 至少一条 visual edge 的 source 或 target endpoint 是 compound container
              - 布局前 SHALL NOT 执行 `unflatten`
              - 该 projection 的 printer DOT 直接进入 Graphviz layout，折行候选与普通候选均不执行 `unflatten`
          - name: 跳过 Compound Projection 的 disconnected-node chaining 预处理：呈现非 Compound Projection
            body: |-
              - 当前 Element View projection 不含 compound endpoint edges
              - 布局前 SHALL 执行既有 `unflatten` 预处理
              - Full Model 的候选择优不改变该预处理判定
          - name: 跳过 Compound Projection 的 disconnected-node chaining 预处理：Compound 存在但 edges 均为 leaf-to-leaf
            body: |-
              - 视图包含 compound nodes，但所有 visual edges 的 endpoints 均不是 compound
              - 布局前 SHALL 执行既有 `unflatten` 预处理
              - 判定依据为 edge endpoints 而非视图是否包含 compound nodes
          - name: 子能力保持父层可读性保证
            body: |-
              - **GIVEN** 用户在有多层容器的 Full Model 中缩小画布
              - **WHEN** 浏览全图并选择一条关系
              - **THEN** 总览隐藏节点摘要和空闲关系标签，选中关系标签仍可查看，文字保持在节点可用边界内
  element:web:
    declaration:
      identity: web
      kind: browser-specification
      parent: interaction-surfaces
      title: Web
      definition: Web 是息壤在浏览器中的可视化交互界面，以经 Xirang 改造的 LikeC4 为技术支撑，与 CLI 并列作为 Interaction Surface，向用户呈现 Semantic Model、active Candidate 与 active Changes 的层级浏览与差异审查。它独立建模以承接面向用户的浏览编排语义；不包含 CLI 的配置维护与确定性操作，不构成规范性语义来源，不负责规范语义持久化、Candidate promotion 与 Change Closure。
    sections:
      - name: 启动边界：项目根发现与无项目失败
        body: "`xirang view` SHALL 从嵌套目录沿父目录向上发现最近的 `.xirang/` 项目根，并仅在该项目根下启动嵌入式浏览器；不存在 `.xirang/` 项目，或受管工作区路径不安全时 SHALL 以非零状态失败，不在该路径下写缓存或启动服务。"
        acceptanceCases: []
      - name: 支持分层语义浏览
        body: |-
          Web SHALL 在单一 route 中使用 Full Model 或 Authored View Selection，并可结合 Model Selection（active Candidate 或活动 Change 的 Expected Semantic Model），在被浏览 Model 实例内呈现不同抽象层级的 Elements、Element Contracts 与 Relationships；普通 Browser 的当前层 SHALL 由 View Selection 边界、focus、direct children、已就地展开后代与可映射到不同可见 endpoints 的 Relationships 共同确定。

          交互式 Browser SHALL 为所有 Model Selection 提供当前 focus 的 breadcrumb，包括 Candidate 与活动 Change，并保持 ancestor 导航可用。原生视图缺少标题时，导航栏与视图详情 SHALL 使用当前 View Selection 的可读名称；focus 不为视图 root 时附带 focus Element 标题。

          有效工作区没有语义内容时，Browser SHALL 显示尚无内容，不虚构根节点。Formal 损坏时，Browser SHALL 报告 Formal 诊断、明确比较不可用，并允许只读浏览自身有效的 Candidate 目标。该浏览不放宽提升门禁。缓存构建或发布失败时，Browser SHALL 报告具体原因。已打开的页面 MAY 继续显示已加载的上次有效图，但 SHALL 明确标注它不是当前结果；冷启动 SHALL NOT 把旧磁盘缓存当成有效模型。首屏与后续投影 SHALL 只使用同一次已验证且已发布的快照，不以磁盘缓存或其他模型的图替代不可用的选择。自身可发布的 Candidate 目标仍可独立浏览，但 SHALL NOT 显示与未发布 Formal 的比较。

          Formal 损坏时，活动 Change SHALL 仅在编译器能从完整、可确定的输入形成完整目标且目标独立通过完整语义校验时可只读浏览。Browser SHALL 展示 Change 目标与 Formal 诊断，并明确 Formal 比较不可用；交付仍被阻止。输入缺失、作用对象不确定或目标校验失败时，Browser SHALL 显示原因，不猜测输入，不以 Formal 旧图替代 Change 目标。

          例如 Formal 根标题类型错误，但活动 Change 用完整声明替换它，编译得到完整有效的目标时，Browser SHALL 显示使用修复后标题的目标图，而 Formal 比较不可用，Change 不得交付。Formal 修复后，Browser SHALL 以当前 Formal 判定比较是否可用；Delta 若仍无效，继续报告实际 Delta 错误，不沿用 Formal 比较不可用的旧标记。
        acceptanceCases: []
      - name: 保持 Authored View 声明视角
        body: Authored View SHALL 以持久化 `include`、`exclude` 与可选 `of` 确定 View Selection 边界，并 SHALL 在该边界内支持与 Model 相同的 focus、下钻、breadcrumb 与就地展开；这些 runtime 状态 SHALL NOT 修改 View Definition。
        acceptanceCases: []
      - name: focus 失效时确定性回退
        body: Semantic Model、Candidate 或 Semantic Delta 刷新使当前 focus 不再存在时，Web SHALL 沿刷新前的 ancestor 链回退到最近仍存在的 Element，并在没有可用 ancestor 时回退 Project Root。
        acceptanceCases: []
      - name: URL 编码导航状态并响应浏览器前进后退
        body: Web SHALL 在单一 route 的 URL 中编码 `view`、`model`、`mode` 与 `focus`，并将三维选择与 focus 变化呈现为浏览器历史步；expanded set SHALL 只存储于 Controller 会话和 browser history state，不进入 URL。浏览器前进/后退 SHALL 恢复对应状态，且同步 SHALL NOT 产生循环或重复历史条目。
        acceptanceCases: []
      - name: focus breadcrumb 可拖动
        body: Web 的 focus breadcrumb 导航 SHALL 可通过拖动手柄在 diagram 容器内移动，使用户可将它移开以避免遮挡编辑器控件；拖动 SHALL NOT 触发 diagram 平移，且 breadcrumb 内元素按钮的 focus 导航 SHALL 保持可用。
        acceptanceCases: []
      - name: 提供当前 view 的层级树导出
        body: Web SHALL 在当前所选模型内解析当前 View，为其提供层级树导出：以该 View 的根为起点，按声明中的父子关系组织边界内全部元素，不包含边界外元素，也不因当前 focus 或就地展开状态裁剪。
        acceptanceCases: []
      - name: 层级树多格式与字段选择
        body: 层级树导出 SHALL 支持三种序列化格式——纯文本缩进树（`├──`/`└──` 树形线）、Markdown 嵌套列表与 JSON 结构化层级——由用户在导出页选择；文本与 Markdown 每行内容 SHALL 按 `title`/`fqn`/`kind` 字段组合呈现，JSON SHALL 恒包含 `title`、`fqn`、`kind` 与 `children`。
        acceptanceCases: []
      - name: 图片导出所见即所得
        body: Web SHALL 通过既有图片导出入口导出当前 layouted projection：PNG/JPG SHALL 包含当前 View Selection、optional Change、Presentation Mode、focus、direct children 与已就地展开后代对应的画布内容；交互式 Browser chrome SHALL 被排除，在没有可用 snapshot 时 SHALL 回退到既有默认导出行为。
        acceptanceCases: []
      - name: 文件类导出保持完整模型结构
        body: DOT、D2、Mermaid、PlantUML、Draw.io 和层级树 SHALL 导出在当前选中的 Formal、Candidate 或活动 Change 目标内解析出的完整 View。Full Model SHALL 导出当前所选模型全部元素及其层级；Authored View SHALL 只导出其声明边界内全部元素及其层级，不包含边界外元素。文件类导出 SHALL NOT 反映当前 focus 或就地展开状态；PNG/JPG 按“图片导出所见即所得”呈现当前视图。
        acceptanceCases: []
      - name: 提供三维独立控制
        body: Web SHALL 在单一 Browser route 中以持久可见且相互独立的 Model Selection、View Selection 与 Presentation Mode 控件形成当前浏览状态。Model Selection SHALL 为 baseline、active Candidate（若存在，`model=candidate`）或一个活动 Change 的 Expected Semantic Model（`model=change:<identity>`），Candidate 不存在时 SHALL NOT 出现该值；View Selection SHALL 只选择 Full Model 或一个对当前 Model 实例解析非空的 Authored View；Presentation Mode SHALL 在非 baseline Model 时提供 `complete`、`complete-with-diff` 与 `diff-only`，baseline 时锁定为 `complete`。
        acceptanceCases: []
      - name: 协调 View Selection 运行时状态
        body: Web SHALL 在切换 View Selection 时保留仍属于新选择边界的 focus，并将 expanded set 限制为新选择中仍有效且可达的 Elements；focus 不再有效时 SHALL 回到新 View 默认 root，Model Selection 与 Presentation Mode SHALL 保持不变。
        acceptanceCases: []
      - name: 静态渲染不呈现交互式 Browser Chrome
        body: Web 的三个控制器、breadcrumb、loading/error controls 与其他交互式 Browser chrome SHALL 只在交互页面呈现；首页卡片、悬停预览与 PNG/JPG 导出 SHALL 只呈现当前 layouted projection。
        acceptanceCases: []
      - name: 首页提供 Candidate 与活动 Change 快速入口
        body: |-
          Web 首页 SHALL 为 active Candidate（若存在）与每个活动 Change 提供快速入口卡片；Candidate 卡片 SHALL 以 `model=candidate` 状态打开单一 route 并省略 `mode`；活动 Change 卡片 SHALL 以 `model=change:<name>&mode=diff-only` 状态打开单一 route；活动 Change 与 Candidate SHALL NOT 因首页入口而形成独立 View source。

          首页卡片与 Browser 差异面板 SHALL 使用相同的实体分类与操作计数口径：Elements 只统计 Element Declaration entries，Relationships 统计 Relationship entries，Sections 统计 Section entries，Metamodel 统计 Element Kind 与 Relationship Kind entries，Views 统计 Authored View entries；Acceptance Cases 与其他内部子项 SHALL NOT 独立计数。零计数分类 SHALL 不显示。
        acceptanceCases: []
      - name: 切换 View、Model 或 Mode 后自动适配视口
        body: Web SHALL 在 View Selection、Model Selection 或 Presentation Mode 切换产生的新 projection 应用后，自动缩放并居中，使该 projection 的全部内容完整可见；由 focus 下钻或就地展开引起的 projection 更新 SHALL NOT 触发自动适配，SHALL 保持用户当前视口。
        acceptanceCases: []
      - name: 呈现 Model 目标与差异
        body: Web SHALL 将 Model Selection、View Selection 与 Presentation Mode 确定性组合并呈现对应 projection；非 baseline Model SHALL 提供 `complete`、`complete-with-diff` 与 `diff-only` 三种 Presentation Mode，默认值按 Model 值区分（Candidate 为 `complete`，活动 Change 为 `complete-with-diff`），baseline SHALL 锁定为 `complete`；系统 SHALL NOT 为每个 Model 值创建独立可选 View source。`complete` 与 `complete-with-diff` projection SHALL 使用该 Model 的 target-only sources，`diff-only` projection SHALL 使用 baseline 与该 Model 的 union sources；REMOVED elements SHALL 仅在 `diff-only` 中以 ghost 保留。
        acceptanceCases: []
      - name: Scope and Non-goals
        body: Web SHALL 作为与 CLI 并列的 Interaction Surface，提供 Semantic Model、active Candidate 与活动 Change 的分层浏览和差异审阅；不构成规范性语义来源，不负责规范语义持久化、Candidate promotion 或 Change Closure。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Web SHALL 将 Model Selection、View Selection 与 Presentation Mode 组合为单一 route 中的浏览状态，依据 View 边界和 focus 呈现层级、详情与差异，维持 URL 与导航历史一致。交互式页面 SHALL 提供可识别的视图标题、各 Model 的 breadcrumb、差异审阅入口和可收起的 minimap；静态呈现 SHALL 排除交互 chrome。当前状态、导出与刷新 SHALL 分别遵循本 Contract 的对应独立承诺。

          正文中的模型内相对 Markdown 文档引用 SHALL 定位到当前 Model Selection 内目标 Element 的 Contracts，文件名不得作为 identity；源 Markdown 保持原样，外部网页链接保持正常行为。目标在当前 View 边界之外时也 SHALL 可阅读其 Contracts，且 Model、View、Mode、focus 与图形视口保持不变，不把目标加入当前图形。带标题 fragment 的引用 SHALL 在正文加载完成后定位到对应标题。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          找不到 Xirang 项目时 SHALL 以非零状态失败且不启动服务器；focus 失效时 SHALL 沿旧 ancestor 链回退至最近仍存在的 Element，无可用 ancestor 时回退 Project Root。新 View 不含当前 focus 时 SHALL 使用该 View 默认 root；新组合没有差异时 SHALL 显示空差异状态而不修改选择。没有可用图片 snapshot 时 SHALL 沿用默认导出行为。

          点击无法解析的本地文档引用、当前所选模型中不存在的目标或无 Contract 的目标时，Web SHALL 在正文附近显示“无法定位引用目标”，保留当前页面，不跳入无效 diagram 路由。目标 Contract 存在而标题 fragment 不存在时 SHALL 打开目标正文并提示未找到定位位置；该反馈为界面提示。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 系统 SHALL 通过以下验收案例验证本 Contract 的承诺。
        acceptanceCases:
          - name: 启动边界：项目根发现与无项目失败：项目根向上发现
            body: |-
              - 用户从 `.xirang/changes/some-change/` 等子目录运行 `xirang view`
              - CLI 沿父目录向上查找最近包含 `.xirang/` 的目录作为项目根
              - 使用该项目根的 Formal source 与 active changes
          - name: 启动边界：项目根发现与无项目失败：未找到项目
            body: |-
              - 用户在不包含 `.xirang/` 的目录运行 `xirang view`
              - CLI 报错："未找到 Xirang 项目"
              - 以非零状态退出且不启动服务器
          - name: 支持分层语义浏览：下钻 Full Model 或 Authored View
            body: |-
              - 用户在 Full Model 或 Authored View Selection 中进入具有 children 的 Element
              - Browser 保持当前 View Selection，更新 focus、runtime projection、breadcrumb 与导航历史
          - name: 支持分层语义浏览：浏览 Element 详情
            body: |-
              - 用户选择没有 children 的 Element
              - Browser 展示其声明、Contract、Relationships 与 refinement context
              - 不创建新的 View identity 或空 route
          - name: 支持分层语义浏览：在 Change 中导航层级
            body: |-
              - 用户在活动 Change 的 Full Model 中下钻
              - breadcrumb 呈现当前层级，点击 ancestor 更新 focus
              - 缺少原生标题时使用当前视图名称，而不是 `Untitled View`
          - name: 保持 Authored View 声明视角：浏览 Authored View 子树
            body: |-
              - 用户在 Authored View 中 focus 或展开具有 children 的 Element
              - Browser 只显露该 View 选择闭包内且未被 `exclude` 剪除的 descendants
              - Authored View 文件保持不变
          - name: 保持 Authored View 声明视角：切换后呈现声明边界内内容
            body: |-
              - 用户从 Model View 切换到 Authored View
              - 投影只呈现该 View 选择闭包内的 Elements，边界外 Elements 不呈现
              - 初始 focus 为该 View 的根 Element，不引用 View 外 Element
          - name: 保持 Authored View 声明视角：在 Authored View 内就地展开
            body: |-
              - 用户在 Authored View 内就地展开选择闭包内的 Element
              - Browser 以与 Model View 一致的方式呈现其 children
          - name: 保持 Authored View 声明视角：在 Authored View 内显示 focus breadcrumb
            body: |-
              - 用户在 Authored View 内下钻到闭包内 Element
              - focus breadcrumb 以该 View 根为起点呈现路径
              - 路径在该 View 边界处截断，不包含 View 外祖先
          - name: focus 失效时确定性回退：Change 更新移除当前 focus
            body: |-
              - 用户正在 Change-derived View 中浏览的 Element 被更新后的 Semantic Delta 移除
              - Browser 选择最近仍存在的 ancestor、更新布局和 breadcrumb，且旧请求不得恢复已移除 focus
          - name: focus 失效时确定性回退：Candidate 更新移除当前 focus
            body: |-
              - 用户正在 Candidate 目标模型中浏览的 Element 被更新后的 Candidate 移除
              - Browser 选择最近仍存在的 Candidate ancestor、更新布局和 breadcrumb，且旧 source 内容不得恢复已移除 focus
          - name: URL 编码导航状态并响应浏览器前进后退：下钻与 breadcrumb 跳转
            body: |-
              - 用户下钻 Element 或点击 breadcrumb ancestor
              - Browser 将新 focus 写入 URL 并新增历史步
              - 浏览器后退恢复先前 focus 与 projection
          - name: URL 编码导航状态并响应浏览器前进后退：控件变化
            body: |-
              - 用户改变 View Selection、Model Selection 或 Presentation Mode
              - Browser 将对应 `view`、`model` 或 `mode` 写入 URL
              - 一次用户操作只形成一个历史步
          - name: URL 编码导航状态并响应浏览器前进后退：expanded 不进入 URL
            body: |-
              - 用户就地展开任意数量的 Elements
              - URL 不增加 expanded identities
              - 前进后退可通过 history state 恢复，刷新后使用当前 focus 的默认折叠状态
          - name: URL 编码导航状态并响应浏览器前进后退：深链恢复
            body: |-
              - 用户直接打开携带有效 `view`、`model`、`mode` 或 `focus` 的 URL
              - Controller 建立对应合法状态
              - 不存在的 identity 触发确定性默认回退而不是空白画布
          - name: focus breadcrumb 可拖动：拖动 breadcrumb
            body: |-
              - 用户按住 breadcrumb 拖动手柄并在 diagram 容器内移动指针
              - breadcrumb 跟随指针移动
              - diagram 视图 SHALL NOT 随之平移或缩放
          - name: focus breadcrumb 可拖动：breadcrumb 按钮仍可导航
            body: |-
              - 用户点击 breadcrumb 内的元素按钮
              - 对应元素成为 focus
              - 该点击 SHALL NOT 启动拖动
          - name: 提供当前 view 的层级树导出：导出当前 view 层级树
            body: |-
              - 用户从导出菜单选择层级树导出
              - 打开层级树导出页，内容为当前 view 的元素层级树
              - 根节点为当前 view 的根元素，子孙按父子关系嵌套
          - name: 提供当前 view 的层级树导出：树仅含当前 view 元素
            body: |-
              - 当前 view 只呈现模型的一部分元素
              - 层级树 SHALL 只包含该 view 呈现的元素及其层级
              - SHALL NOT 混入 view 之外的模型元素
          - name: 层级树多格式与字段选择：切换导出格式
            body: |-
              - 用户在层级树导出页选择纯文本、Markdown 或 JSON 格式
              - 内容按所选格式重新渲染
              - 复制与下载的文件扩展名与所选格式一致（`.tree.txt`/`.tree.md`/`.tree.json`）
          - name: 层级树多格式与字段选择：选择每行字段
            body: |-
              - 用户勾选 `title`、`fqn` 与 `kind` 字段
              - 文本与 Markdown 的每行按选中字段组合呈现
              - 未选中的字段不出现在行内容中
          - name: 层级树多格式与字段选择：JSON 输出全字段
            body: |-
              - 格式为 JSON
              - 输出为嵌套 JSON，每个节点包含 `title`、`fqn`、`kind` 与 `children`
              - 不受字段选择影响
          - name: 图片导出所见即所得：导出聚焦且就地展开的 Authored View
            body: |-
              - 用户在 Authored View Selection 中 focus 并展开部分后代后导出 PNG 或 JPG
              - 导出节点和 edges 与屏上 projection 一致
              - 不包含三个控制器或 breadcrumb
          - name: 图片导出所见即所得：导出 Complete with diff
            body: |-
              - 用户在 `complete-with-diff` 中导出 PNG 或 JPG
              - 导出图片保留画布上可见的业务 presentation 和 diff overlay
              - 图片不加入画布未显示的 REMOVED Element
          - name: 图片导出所见即所得：导出 Diff only
            body: |-
              - 用户在 `diff-only` 中导出 PNG 或 JPG
              - REMOVED Element 的 ghost 只在此模式的画布中呈现；只有当前画布显示的 ghost 才随图片导出
          - name: 图片导出所见即所得：无前置 snapshot
            body: |-
              - 用户直接打开导出页且没有交互 Browser 写入的 snapshot
              - 导出回退到既有默认行为且不产生错误
          - name: 文件类导出保持完整模型结构：导出 dot/mmd/puml/d2/Draw.io 文件
            body: |-
              - 用户在聚焦并就地展开后导出 dot、d2、mmd、puml 或 Draw.io
              - 导出包含在当前选中模型内解析的完整 View 及其元素层级，与当前 focus 和就地展开无关
          - name: 文件类导出保持完整模型结构：导出层级树
            body: |-
              - 用户在聚焦后导出层级树
              - 树包含当前 View 边界内的完整元素层级，而非仅当前 focus 视图
          - name: 文件类导出保持完整模型结构：在当前 Candidate 内导出 Authored View
            body: |-
              - Candidate 有 A、B，当前 Authored View 只选了 A
              - DOT、D2、Mermaid、PlantUML、Draw.io 和层级树都只包含 A，不包含 B，也不替换成 Formal 内容
              - 切换到 Full Model 后，六种导出都包含该 Candidate 的 A、B
          - name: 提供三维独立控制：三维独立切换
            body: |-
              - 用户改变 Model Selection、View Selection 或 Presentation Mode
              - 另外两个维度的选择保持不变
              - 新的组合状态立即生成对应 projection
          - name: 提供三维独立控制：Candidate 提供三态 Mode
            body: |-
              - Model Selection 为 active Candidate
              - Presentation Mode 控件列出 `complete`、`complete-with-diff` 与 `diff-only`
              - 默认为 `complete`
          - name: 协调 View Selection 运行时状态：切换到仍包含当前 focus 的 Authored View
            body: |-
              - 当前 focus 与部分 expanded Elements 仍属于新 Authored View 的选择边界
              - Browser 保留 focus 与仍有效的 expanded Elements
              - 使用新 projection key 重新布局
          - name: 协调 View Selection 运行时状态：切换后 focus 不可用
            body: |-
              - 当前 focus 不在新选择中或被 `exclude` 剪除
              - Browser 回到新 View 默认 root
              - 被排除或不可达的 expanded Elements 不得重新出现
          - name: 协调 View Selection 运行时状态：当前 Model 在新 View 中无差异
            body: |-
              - 保留的非 baseline Model Selection 与新 View Selection 没有交集
              - Browser 显示明确的空差异状态
              - 不自动修改 View、Model 或 Mode
          - name: 静态渲染不呈现交互式 Browser Chrome：导出当前 projection
            body: |-
              - 用户从交互 Browser 导出 PNG 或 JPG
              - 图片包含当前 projection 内容
              - 不包含 View、Change、Mode 控件、breadcrumb 或 diagnostics chrome
          - name: 首页提供 Candidate 与活动 Change 快速入口：点击 Candidate 卡片
            body: |-
              - 用户在首页点击 Candidate 入口卡片
              - Browser 以 `model=candidate` 状态打开，URL 不含 `mode`
              - Model Selection 显示 Candidate，Mode 为 `complete`
          - name: 首页提供 Candidate 与活动 Change 快速入口：点击活动 Change 卡片
            body: |-
              - 用户在首页点击一个活动 Change 卡片
              - Browser 以 `model=change:<name>&mode=diff-only` 状态打开
              - View Selection 保持 Full Model
          - name: 首页提供 Candidate 与活动 Change 快速入口：首页与面板计数一致
            body: |-
              - 一个 Change 含一条 MODIFIED Section，但没有 Element Declaration entry
              - 首页卡片与面板均计为 Sections `~1`，不增加 Elements 计数
              - 该 Section 的宿主仍可在修改节点列表中定位
          - name: 切换 View、Model 或 Mode 后自动适配视口：切换 View 后适配
            body: |-
              - 用户在交互式 Browser 中切换 View Selection
              - 新 projection 应用后视口自动缩放并居中
              - 该 projection 的全部内容完整可见
          - name: 切换 View、Model 或 Mode 后自动适配视口：切换 Model 后适配
            body: |-
              - 用户切换 Model Selection
              - 新 projection 应用后视口自动缩放并居中
              - 该 projection 的全部内容完整可见
          - name: 切换 View、Model 或 Mode 后自动适配视口：切换 Mode 后适配
            body: |-
              - 用户切换 Presentation Mode
              - 新 projection 应用后视口自动缩放并居中
              - 该 projection 的全部内容完整可见
          - name: 切换 View、Model 或 Mode 后自动适配视口：快速入口进入后适配
            body: |-
              - 用户通过首页快速入口卡片以 `view`/`model`/`mode` 状态打开单一 route
              - 首个 projection 应用后视口自动缩放并居中
              - 该 projection 的全部内容完整可见
          - name: 切换 View、Model 或 Mode 后自动适配视口：下钻与就地展开不触发适配
            body: |-
              - 用户下钻 focus 或就地展开后代
              - 视口保持用户当前位置
              - 不自动缩放或居中
          - name: 呈现 Model 目标与差异：Complete 模式
            body: |-
              - 用户使用 `complete`
              - baseline 呈现当前模型，非 baseline Model 呈现其目标模型
              - 不添加 diff overlay
          - name: 呈现 Model 目标与差异：Complete with diff 模式
            body: |-
              - 用户使用 `complete-with-diff`
              - Browser 呈现该 Model 的 target projection
              - 可见节点与边叠加 ADDED、MODIFIED 与 REMOVED 差异标记
              - REMOVED elements 不属于 target projection，不在该模式中呈现
          - name: 呈现 Model 目标与差异：Diff only 模式
            body: |-
              - 用户使用 `diff-only`
              - Browser 仅保留 changed objects、必要 ancestors、Relationship endpoints 与 removed ghosts
              - unchanged context 不计入 diff counts
          - name: 呈现 Model 目标与差异：浏览 Candidate 默认目标态
            body: |-
              - 用户以 `model=candidate` 打开
              - Browser 呈现 Candidate 目标模型，Mode 为默认 `complete`，无差异标记
          - name: 提供可收起的交互式缩略图：在桌面使用缩略图
            body: |-
              - 用户在交互式 Browser 浏览一个较大的 projection
              - minimap 呈现节点与当前视口，用户可平移、缩放或收起 minimap
          - name: 提供可收起的交互式缩略图：窄屏与静态呈现
            body: |-
              - 用户在窄屏打开 Browser
              - minimap 默认隐藏，仍可通过开关展开
              - 静态预览与图片导出不包含 minimap 或开关
          - name: 正文跨 View 阅读证据
            body: |-
              - 当前页面为 `/view/full-model/?view=scenario`，正文含 `[ftape 驱动迁移案例](ftape-linux-timing.md)`，当前所选模型存在目标 Contract，但当前 View 不含该证据 Element。
              - 点击 SHALL 打开 `ftape-linux-timing` 的 Contracts，保持当前 Model、View、Mode、focus 与图形视口；不访问 `/view/full-model/ftape-linux-timing.md`，源 Markdown 保持原样。
          - name: 正文标题定位与失败反馈
            body: |-
              - 目标 Contract 存在且 fragment 对应标题存在时，点击 SHALL 在正文加载后定位到该标题。
              - 目标正文存在而标题缺失时 SHALL 打开正文并提示未找到定位位置。
              - 本地引用目标不存在、无法解析或无 Contract 时 SHALL 在正文附近显示“无法定位引用目标”，保留当前页面，不进入无效 diagram 路由。
          - name: 当前模型内的证据阅读
            body: |-
              - Semantic Model、Candidate 或 Change 中的同一目标 identity 有不同正文，用户正在其中一个 Model Selection 阅读。
              - 点击有效本地引用 SHALL 打开当前所选模型的目标正文并保持该选择；外部网页引用保持正常行为。
      - name: 提供可收起的交互式缩略图
        body: |-
          Web SHALL 在交互式 diagram 中提供可收起的 minimap，展示当前 projection 的节点分布与当前视口，并允许通过 minimap 平移和缩放画布。变化节点 SHALL 使用对应操作颜色，未变化节点 SHALL 使用中性灰色，容器 SHALL 使用透明填充以保留子节点辨识度；缩略图背景 SHALL 跟随明暗主题。

          窄于或等于 48em 的视口 SHALL 默认隐藏 minimap，并提供展开按钮；其他视口默认显示。minimap 与其开关 SHALL NOT 出现在静态预览或 PNG/JPG 导出中。
        acceptanceCases: []
  element:workspace-commands:
    declaration:
      identity: workspace-commands
      kind: capability-specification
      parent: deterministic-operations
      title: Workspace Commands
      definition: Workspace Commands 是以 Change 实施基线和实际 Git 检出为依据的委派与改动查询能力。它在 Exchange 建立和复核 Review 与 OPT 委派，为受托者指明工作位置，并提供改动路径导航。基线记录与正式意见导入由 Quality 命令承担。
    sections:
      - name: Scope and Non-goals
        body: workspace SHALL 以活动 Change 的实施基线提供 `review-check`、`opt-check` 和 `changed-files`。创建委派只写本地 Exchange，读取与查询保持只读。审查充分性、工作授权和流程选择由 Agent 判断。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **位置与身份**

          主 Agent 在实际受审或优化检出运行 `xirang workspace review-check <change> --project-root <root> --assign -` 或 `xirang workspace opt-check <change> --project-root <root> --assign -`，以标准输入提供一个 JSON 对象。`<root>` 是定位共享 Exchange 的原始项目绝对根。CLI SHALL 从当前 Git 状态取得实际 checkout、分支和 HEAD，核实它与原始工作区、该 Change 的基线及实施检出同属一个项目。路径按平台解析为实际目录，禁止用子目录冒充根。

          普通 Review、复审和 OPT 使用基线所指实施根和分支。仅提前局部 Review 使用同仓库、独立且干净的 detached 检出，HEAD 须由基线派生，可尚未合入。创建委派、首次启动和通常复核时，HEAD 须与本次工作起点相符，检出须干净，只有实施检出允许本 Change 的 `.quality.json` 尚未提交。中断的 OPT 另按接续规则复核。

          **Review 输入**

          委派声明 `full`、`early-partial` 或 `reassessment`，以及适用的改进目标或实施目标、复审对象、是否负责整体评价、应参考的评价、仓库外证据与已知证据缺口。`full` 的 `change` 覆盖改进与整体，`group` 的 `goals` 为一个或多个 Proposal 改进目标名称，`overall` 独立评价分组后的整体效果。CLI 只检查各名称为非空文本，由 Reviewer 对照提案定位。`early-partial` 的 `goals` 指定非空的实施目标编号选集，CLI 须核实每项目标在受审提交中存在且为 `[x]`，否则拒绝委派。`reassessment` 指明要复核的修正或优化改动及相应依据。

          CLI SHALL 以受审提交中的 Change 为准，检查整个任务文件的结构、引用、父子状态与跳过理由，核对早审所选实施目标存在。合法待办可以保留。缺文件、仅含修正或任务结构非法时拒绝委派。显式无目标不妨碍按改进名分组或整体评价。跳过项的历史引用仅核对格式，不作为当前目标的依据。已知缺口与证据分开登记。仓库外证据引用包含该 Change 的 Exchange 中的文件路径、取得时的提交和简短说明，CLI 校验文件存在和提交可解析，可信度与适用范围由 Reviewer 判断。被引用评价须可对应到本 Change 的实际委派，按各自受审提交定位，可以早于本次委派所审的提交。

          **OPT 输入**

          委派指明是否只读，可提供范围和约束。范围缺省为完整 Change。CLI 以实施检出的当前 HEAD 为优化起点。受托者可取得相关的既有优化交付，独立取得优化依据。Opt Context 的 `related` 只包含既有 OPT 交付，不包含 Review 评价。

          **发布与复核**

          CLI 按 Exchange 的统一编号分配规则发布上下文，返回 `assignmentId` 和委派位置。受托者以原始项目根、Change 名和编号运行对应命令，以 `--assignment <id>` 读取。CLI SHALL 从所指实际检出复核身份、角色、基线、提交和适用范围；提前局部 Review 还核对 detached Review Change 与实施 Change 的 identity 和 Context 一致。实施 HEAD 可以前进，但身份必须相同。身份缺失或冲突时不得发布或读取可用委派。返回此次委派的工作位置、实施基线、目标提交、角色与模式、范围、相关资料和交付位置。委派的读取不要求受托者先知道实际检出。受审内容与委派目标取自同一提交。

          **接续 OPT 原委派**

          主 Agent 明示恢复时，受托者使用 `xirang workspace opt-check <change> --project-root <root> --assignment <id> --resume`。该选项只用于读取尚未交付的 OPT 原委派。CLI SHALL 复核原始项目、Change、实施基线、实际检出根和分支、角色与授权。改进委派允许 HEAD 为原优化起点或其后代，允许存在未提交工作。返回原上下文，并分开给出当前 HEAD 和未提交路径，覆盖暂存、未暂存及未跟踪的改动。只读委派仍要求原起点和通常的洁净状态。

          恢复查询不写入状态，不换号或改变原优化起点、范围和约束。提交关系与现场差异供 Agent 核实归属，不证明改动来自本次委派。

          **改动路径**

          `xirang workspace changed-files "<change>"` SHALL 返回基线 commit 到 HEAD 的已提交改动路径与当前未提交改动路径的并集（仓库相对路径、去重），只返回路径，不返回 diff 内容。路径集可能包含 Change 的 `.quality.json`；Optimizer SHALL 使用 Opt Context 的 `related` 取得既有优化交付，不打开混合 Review 与 OPT 历史的原始 `.quality.json`。上述命令均支持 `--json`，路径集合在 `data` 中整体返回为数组；合法的 `--assign -` 管道负载仍按输入契约读取。未取得必要输入不创建委派。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 非 Git、活动 Change 或必要基线缺失、根或分支不符、基线提交无法解析、Git 调用失败时，CLI SHALL 报告对应原因。缺少基线时提示先记录基线。脏检出列出相关路径。非法选集、任务格式或缺失的引用定位到具体参数、任务或资料。上下文缺损、属于另一 Change 或角色、检出或 HEAD 不符合所选操作时拒绝复核。`--resume` 与创建委派或 Review 不能同时使用。OPT 已有交付文件、已导入或无法确认起点与当前 HEAD 的祖先关系时，均拒绝续做，保留现场。失败不得签发可用委派、改写原上下文或产生正式意见。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下场景 SHALL 核对委派、证据及改动的实际来源。
        acceptanceCases:
          - name: 原始根与实施检出不同
            body: 原始根为 `/repo`，基线记录 `feat-x` 分支和 `/repo/.worktrees/feat-x`。在该实施检出仅有本 Change 的 `.quality.json` 未提交时，以 `/repo` 创建整体委派成功。受托者从原始根读取，获得实施检出和它的 HEAD。直接在 `/repo` 创建同一整体委派被拒绝。Windows 对 `C:\repo` 和 `C:\repo\.worktrees\feat-x` 做相同判断。
          - name: 提前审查与整体送审
            body: G1、G2 已完成，G3 与 R1 等待外部证据，G4 合法跳过。独立 detached 检出可提前审查 G1、G2，选 G3、G4 或不存在的 G5 被拒绝。实施检出可带着证据缺口请求整体 Review。两次委派均保持 G3 与 R1 待办。若独立检出有未提交的 `.quality.json`，提前审查检查失败。
          - name: 任务与外部证据
            body: 已关闭的 G1 含未处置子项时，创建委派失败并定位任务。任务合法后，引用不存在的运行日志或不可解析的证据提交仍失败。补齐文件与有效提交后，上下文保留路径、提交、说明与其余缺口。
          - name: 无实施目标的审查
            body: "受审提交中的 `demo` 只有 `## Goals: none`。整体评价及按提案“统一判定”分组均可委派，空白组名或早审 G1 失败。追加合法 R1、R2 后仍能整体审查及复审修正，不得以 R1 冒充 G1。任务文件删除或只留修正时，旧形成标记也不能使委派成功。"
          - name: OPT 起点
            body: 实施基线为 A，当前 HEAD 为 B，暂无 Review 意见。创建 OPT 上下文得到实施基线 A 和起点 B。受托者开始前切到 C，复核原委派失败。
          - name: 换人接续与普通启动
            body: 委派 7 从 C0 开始，已在实施分支提交 C1，暂存区有 B，工作区有未暂存的 C 和未跟踪的 D。普通启动失败；明示恢复时返回原编号、原起点 C0、当前 C1 和 B、C、D，原上下文不变。Windows 实施根 `C:\work\impl` 和 POSIX 的 `/work/impl` 结果一致。若 HEAD 仍为 C0 但有 B，同样只能按恢复方式读取这次改进委派。
          - name: 不能接续的委派
            body: 与 C0 分叉的 HEAD、同仓库另一检出、错误分支、已交付的 7、已导入但交付文件丢失的 7 均不能接续。只读委派从 C0 移至 C1 也不能借恢复继续。恢复失败时不新建委派或改变任何交付。
          - name: OPT 历史与 changed-files
            body: Change 的 `.quality.json` 同时保存 Review 和 OPT 历史，并出现在 changed-files 路径列表中。Optimizer 只从 Opt Context 的 `related` 读取既有 OPT 交付；首次 Opt 时该列表为空，后续仅含 OPT 结果，不包含 Review opinions。
          - name: 改动路径
            body: 基线之后提交了 `src/a.ts` 的修改，工作区另有未提交的 `src/b.ts`：`changed-files` 返回 `src/a.ts` 与 `src/b.ts`，不含基线之前已存在且未改动的文件。
          - name: 转移来的实现计入累计审查
            body: 源目录有用户确认纳入 Change 的 `carried.ts`。在新 worktree 记录分支、根目录和转移提交前的 HEAD，提交 `carried.ts`，再提交 `later.ts`；工作区干净时，`changed-files` 和 Reviewer 以 `review-check` 返回的基线到 HEAD 的 diff 均包含这两个文件。重跑 baseline 不移动起点，只列出 `later.ts` 不合格。
          - name: 路径集合是单个查询结果
            body: 已提交与未提交的变动含同一相对路径，另有一条含空格的路径。在 Windows 与 POSIX 上 `changed-files --json` 均一次返回含两个不同路径的 data 数组，无改动时为 []。
  element:workspace-init:
    declaration:
      identity: workspace-init
      kind: capability-specification
      parent: workspace-init-update
      title: Workspace Init
      definition: Workspace Init 是 setup 建立或扩展息壤工作区的能力。它建立项目配置、活动与归档空间、本地 Exchange、references 和所选工具工作面，支持交互、非交互及跨平台安装。首次建模由后续 Build 或 Change 完成。
    sections:
      - name: Scope and Non-goals
        body: Workspace Init SHALL 通过 setup 创建可用工作区骨架、带说明的项目配置及所选工具工作面，并保留已有用户内容。安装成功只表示工作区就绪；setup 不收集项目定义，也不创建正式模型。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          新工作区 SHALL 建立项目配置、changes、changes/archive、references、内置扩展目录 `.xirang/extensions/git/`、由 hook 表生成的 `.xirang/hooks.md` 及所选工具工作面，不创建 `.xirang/model/`。交互和非交互安装都不询问或要求 Project Definition，不生成 `project.root` 或其他根、占位契约或任何 Kind，包括 `project`、`element`、`perspective`。首次项目语义由后续 Build 或 Change 写入。

          新安装和对已有工作区运行 setup 时 SHALL 建立 `.xirang/exchange/`，使该目录及其历史在本地保留并由 Git 忽略。已有资料和用户的忽略规则保持有效。

          setup SHALL 为显式选择的工具交付 common、六个阶段 skills 和适用内部角色/共享 references。Project Build 使用 xirang-build，调用指导由工具适配按需提供，不在无必要结果的回执中重复整套 onboarding。所有路径使用平台 API，非交互场景要求显式合法 --tools。

          setup SHALL 按显式选择先核对共享登记及目标祖先目录，再做可能创建路径的权限探测。项目共享指导按批次交付一次；无工具时仅交付公共指导。显式选择的工具须完整交付适用入口。

          setup SHALL 创建带完整字段说明、功能性默认值和可选注释示例的项目配置，无 configVersion，definitionDepth 为 2，decomposition 为 .xirang/references/model/decomposition.md，extensions 为 [git]，git.isolation 为 ask；可选项不为介绍而启用。仅 setup 创建项目配置，其他命令不恢复缺失或损坏文件。

          已有工作区 SHALL 保留模型、配置及用户内容；有 .yml 时沿用，不另造 .yaml。保留用户明确 decomposition（包括 c4 或自定义路径），只在用户明确选择工具后刷新受管工作面，不把重跑 setup 当隐式配置迁移。

          完成后 SHALL 给出简短配置引导：实际位置、文档语言、项目背景与 hooks、已启用扩展、分解指导、实现隔离、Git 合并策略与归档后分支保留、提交说明指导，以及 config/config project/config check 入口。项目不是 Git 仓库时 SHALL 提示 Apply、Quality 与交付归档需要 Git，安装照常完成。可用英文；必要引导、警告与错误默认写 stderr，无其他请求结果时默认 stdout 为空。JSON 模式在 `diagnostics` 中交付这些信息，不发起工具选择，不输出泛化成功装饰或全部生成路径。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          非法或缺少必需的非交互 tools 选择 SHALL 给出可操作诊断，不能猜测安装对象。已有模型与用户文件不因初始化被覆盖；配置文件存在时保留原内容，损坏文件交由用户或授权 Agent 处理。`--project-definition` 不是可接受的安装参数；显式传入时 SHALL 在任何工作区写入前非零退出，提示移除参数即可安装、项目定义留给 Build 或 Change，不忽略输入继续安装或声称定义已保存。路径分隔符不改变这些边界。发现需要迁移的非活动 workspace 时遵循明确名单和用户确认边界，不未经确认删除或部分移动。

          登记冲突或共享目录祖先为链接时 SHALL 在写入前拒绝。用户对象挡住必需入口时，保留对象并报告未能完整安装的工具和路径；不得用其他工具的成功代替。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 新项目骨架
            body: 用户尚未确定如何表达项目，选择工具但未提供项目定义：完成安装，配置、changes/archive、references 和工作面可用，`.xirang/model/` 不存在。用户即使已有定义，setup 也不是写入它的入口。
          - name: 新配置与发现入口
            body: 新 YAML 无 configVersion，含 definitionDepth 2、默认分解文件 .xirang/references/model/decomposition.md、extensions [git]、git.isolation ask 及完整说明，可选内容（含 hooks 与 git.commitGuide）为注释示例；`.xirang/extensions/git/` 与 `.xirang/hooks.md` 存在；完成提示含实际路径、代表性能力和三个配置入口。
          - name: 保留已有配置
            body: "已有 .yml 及 decomposition: c4 或 .pi/skills/xirang-project-decomposition/SKILL.md：原样保留，不另造 .yaml、不覆盖为默认方法。"
          - name: 工具选择与调用
            body: 合法非交互 --tools 交付固定六阶段和 common，Build invocation 使用工具适配的 xirang-build；非法值有可操作错误。
          - name: 跨平台及输出通道
            body: Windows、macOS、Linux 获得等价逻辑骨架与默认值。必要配置引导默认进入 stderr，无请求数据时 stdout 空；JSON 以成功对象和诊断交付，不混入成功装饰。TTY 上 `setup --json` 缺少必需的 --tools 时不选择、不安装，非零退出。
          - name: 旧脚本携带项目定义
            body: 在新项目或已有项目中显式传 `--project-definition`：退出码非零，提示移除参数并在 Build 或 Change 中定义项目；不创建工作区，也不修改已有模型、配置或工具文件。
          - name: 本地交接资料不随 Git 提交
            body: 对已存在工作区的 Windows、macOS 或 Linux 项目运行 setup，在 Exchange 中写入 `demo/1/context.json` 和本地归档资料。Git 均忽略这两处资料，再次 setup 保留原件和用户的忽略规则。
          - name: 嵌套目标受阻
            body: 对尚不存在的多层项目目标，登记中同名 reference 来自两个来源，setup 指出冲突且不因权限探测创建父目录。已有项目的共享分组目录是链接时拒绝写入，链接与指向内容不变。
  element:workspace-init-update:
    declaration:
      identity: workspace-init-update
      kind: capability-specification
      parent: project-tooling-configuration
      title: 工作区初始化与更新
      definition: 工作区初始化与更新是 CLI 中初始化和更新息壤工作区的能力。它通过 `xirang setup` 与 `xirang update` 创建或保留 `.xirang` durable workspace、安装固定 Agent workflow 集合、刷新受管 Agent surfaces，并维护配置默认值与退役 workspace 的迁移。
    sections:
      - name: Scope and Non-goals
        body: 工作区初始化与更新 SHALL 建立并维护 durable workspace、项目配置及所选工具的受管工作面，区分首次创建和已有工作区维护。它不从项目证据推断 Candidate 语义，也不将初始化声明为 Project Build 完成。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          setup SHALL 创建或保留 .xirang durable core、changes、references 和项目配置；在原始工作区建立 Git 忽略的本地 Exchange，保留已有资料。新配置含现行默认值及字段说明。首次安装不要求项目定义，不创建正式模型；已有模型、配置和用户内容保持，用户明确选择工具后刷新对应工作面。

          setup/update SHALL 交付固定六阶段 skills：propose、explore、apply、archive、build、snack，连同 common、适用内部角色及 references。工具检测和适配以显式元数据与受管 skills 为依据。非交互 setup 使用明确 supported --tools；跨平台操作使用路径 API。

          同一次 setup 或 update SHALL 按项目统一规划、校验并同步一份适用的共享指导，无工具时提供公共部分，有工具时完整交付；各工具分别刷新自身工作面。后续调用依据当前内容重新判断，普通更新能恢复缺失与同版本漂移。

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          受管工作面按当前模板同步，默认将必要数据写 stdout，具体警告、错误和必要生效引导写 stderr，无结果和诊断的成功操作静默。JSON 模式不交互，以单个对象交付结果与诊断，缺少工具选择或必要确认时明确失败，不执行相应安装或迁移。受管清理按明确名单与所有权依据保留用户内容。对明确支持迁移的非活动 workspace，用户确认后完整移动到 .xirang/history/legacy-<timestamp>/ 并以 manifest 记录原始相对路径，运行时使用当前活动路径。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          无工作区的 update SHALL 失败并指引 setup，不创建部分 workspace。非交互 setup 缺少合法 tools 选择时报告可操作错误。项目配置缺失、损坏或不兼容时诊断，不自动恢复。用户拒绝非活动 workspace 迁移时 setup/update 失败，不删除或部分移动该目录。文件权限/写入错误须定位路径；用户文件不因名字相同而成为清理对象。

          登记冲突 SHALL 在写入前报告。共享交付受阻不得继续依赖它的刷新；逐工具失败须区分实际成功与失败，不能提前清理仍需保留的旧指导。解除阻碍后重跑可补齐受管内容。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 首次与已有项目
            body: 新项目 setup 创建配置、changes/references 和所选工作面，不创建正式模型；已有项目再次 setup 保留模型及用户配置，不推断项目 Elements 或 Contracts。
          - name: 非交互与跨平台
            body: 无 prompts 环境显式传 supported --tools 可完成初始化；无效工具值失败。Windows/POSIX 的逻辑目录与生成内容一致。
          - name: 重复刷新
            body: 含旧规则的 .yml 在重复 update 后字节不变，不生成 .yaml，不自动转换旧规则。
          - name: 缺失配置与重复更新
            body: 删除配置后 update 不创建文件；已有配置成功更新后再次 update 无重复清理或无意义成功回执。
          - name: 非活动工作区确认
            body: 支持迁移的 workspace 在用户确认后完整进入 history 且 manifest 记录原路径；用户拒绝时命令失败、原目录完整不变。
  relationship-kind:constrains:
    identity: constrains
    body: ""
  relationship-kind:consumes:
    identity: consumes
    body: ""
  relationship-kind:extends:
    identity: extends
    body: "`extends` 从扩展指向其注入知识的阶段：source 在 target 的 hook 点追加知识，可增加流程内容，但不改变 target 的门禁、授权与协议格式。"
  relationship-kind:invokes:
    identity: invokes
    body: ""
  relationship-kind:precedes:
    identity: precedes
    body: ""
  relationship-kind:produces:
    identity: produces
    body: ""
  relationship-kind:responsible-for:
    identity: responsible-for
    body: "`responsible-for` 从 Participant 或工作身份指向其承担职责的 Activity 或 Stage。该关系表示职责关联，不表示 source 独占或独自执行 target，也不转移用户、CLI 或其他 Participants 在该过程中的职责。"
  relationship-kind:supports-presentation:
    identity: supports-presentation
    body: "`supports-presentation` 从 Interaction Surface 指向其支持的 View Presentation，表示该交互界面能够通过目标呈现方法向用户传达 Views。该关系不表示排他归属，也不改变 View 的组成方式、呈现视角或规范性依据。"
  relationship-kind:validates:
    identity: validates
    body: ""
  "relationship:agent\0invokes\0deterministic-operations":
    source: agent
    kind: invokes
    target: deterministic-operations
  "relationship:apply\0consumes\0change-plan":
    source: apply
    kind: consumes
    target: change-plan
  "relationship:apply\0consumes\0semantic-delta":
    source: apply
    kind: consumes
    target: semantic-delta
  "relationship:apply\0precedes\0review":
    source: apply
    kind: precedes
    target: review
  "relationship:apply-role\0responsible-for\0apply":
    source: apply-role
    kind: responsible-for
    target: apply
  "relationship:archive-role\0responsible-for\0change-closure":
    source: archive-role
    kind: responsible-for
    target: change-closure
  "relationship:change-closure\0consumes\0agent-exchange":
    source: change-closure
    kind: consumes
    target: agent-exchange
  "relationship:change-closure\0consumes\0semantic-delta":
    source: change-closure
    kind: consumes
    target: semantic-delta
  "relationship:change-closure\0invokes\0deterministic-operations":
    source: change-closure
    kind: invokes
    target: deterministic-operations
  "relationship:change-closure\0produces\0semantic-model":
    source: change-closure
    kind: produces
    target: semantic-model
  "relationship:change-formation\0consumes\0semantic-model":
    source: change-formation
    kind: consumes
    target: semantic-model
  "relationship:change-formation\0precedes\0change-implementation":
    source: change-formation
    kind: precedes
    target: change-implementation
  "relationship:change-formation\0produces\0change":
    source: change-formation
    kind: produces
    target: change
  "relationship:change-implementation\0consumes\0change":
    source: change-implementation
    kind: consumes
    target: change
  "relationship:change-implementation\0precedes\0change-closure":
    source: change-implementation
    kind: precedes
    target: change-closure
  "relationship:change-plan\0constrains\0apply":
    source: change-plan
    kind: constrains
    target: apply
  "relationship:change-realization\0consumes\0change":
    source: change-realization
    kind: consumes
    target: change
  "relationship:cli\0supports-presentation\0text-presentation":
    source: cli
    kind: supports-presentation
    target: text-presentation
  "relationship:delivery-validation\0validates\0framework-identity":
    source: delivery-validation
    kind: validates
    target: framework-identity
  "relationship:design-exploration\0consumes\0confirmed-design-record":
    source: design-exploration
    kind: consumes
    target: confirmed-design-record
  "relationship:design-record\0produces\0confirmed-design-record":
    source: design-record
    kind: produces
    target: confirmed-design-record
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
  "relationship:explore\0invokes\0design-record":
    source: explore
    kind: invokes
    target: design-record
  "relationship:explore\0invokes\0deterministic-operations":
    source: explore
    kind: invokes
    target: deterministic-operations
  "relationship:explore\0precedes\0propose":
    source: explore
    kind: precedes
    target: propose
  "relationship:explore-role\0responsible-for\0explore":
    source: explore-role
    kind: responsible-for
    target: explore
  "relationship:framework-identity\0constrains\0workspace-init-update":
    source: framework-identity
    kind: constrains
    target: workspace-init-update
  "relationship:git-adapter\0extends\0apply":
    source: git-adapter
    kind: extends
    target: apply
  "relationship:git-adapter\0extends\0change-closure":
    source: git-adapter
    kind: extends
    target: change-closure
  "relationship:metamodel\0constrains\0hierarchical-elements":
    source: metamodel
    kind: constrains
    target: hierarchical-elements
  "relationship:metamodel\0constrains\0relationships":
    source: metamodel
    kind: constrains
    target: relationships
  "relationship:neovim\0consumes\0cli":
    source: neovim
    kind: consumes
    target: cli
  "relationship:neovim\0supports-presentation\0text-presentation":
    source: neovim
    kind: supports-presentation
    target: text-presentation
  "relationship:optimization\0consumes\0agent-exchange":
    source: optimization
    kind: consumes
    target: agent-exchange
  "relationship:optimization\0consumes\0change":
    source: optimization
    kind: consumes
    target: change
  "relationship:optimizer\0responsible-for\0optimization":
    source: optimizer
    kind: responsible-for
    target: optimization
  "relationship:post-propose-validation\0invokes\0deterministic-operations":
    source: post-propose-validation
    kind: invokes
    target: deterministic-operations
  "relationship:project-build-role\0responsible-for\0semantic-model-build":
    source: project-build-role
    kind: responsible-for
    target: semantic-model-build
  "relationship:propose\0consumes\0confirmed-design-record":
    source: propose
    kind: consumes
    target: confirmed-design-record
  "relationship:propose\0invokes\0design-record":
    source: propose
    kind: invokes
    target: design-record
  "relationship:propose\0invokes\0deterministic-operations":
    source: propose
    kind: invokes
    target: deterministic-operations
  "relationship:propose\0precedes\0apply":
    source: propose
    kind: precedes
    target: apply
  "relationship:propose-role\0responsible-for\0propose":
    source: propose-role
    kind: responsible-for
    target: propose
  "relationship:quality\0validates\0change-implementation":
    source: quality
    kind: validates
    target: change-implementation
  "relationship:quality-cli-gate\0consumes\0agent-exchange":
    source: quality-cli-gate
    kind: consumes
    target: agent-exchange
  "relationship:review\0consumes\0agent-exchange":
    source: review
    kind: consumes
    target: agent-exchange
  "relationship:review\0consumes\0change":
    source: review
    kind: consumes
    target: change
  "relationship:review\0precedes\0optimization":
    source: review
    kind: precedes
    target: optimization
  "relationship:review\0validates\0change-implementation":
    source: review
    kind: validates
    target: change-implementation
  "relationship:reviewer\0responsible-for\0review":
    source: reviewer
    kind: responsible-for
    target: review
  "relationship:semantic-delta\0constrains\0apply":
    source: semantic-delta
    kind: constrains
    target: apply
  "relationship:semantic-model-build\0consumes\0confirmed-design-record":
    source: semantic-model-build
    kind: consumes
    target: confirmed-design-record
  "relationship:semantic-model-build\0invokes\0design-record":
    source: semantic-model-build
    kind: invokes
    target: design-record
  "relationship:semantic-model-build\0produces\0semantic-model":
    source: semantic-model-build
    kind: produces
    target: semantic-model
  "relationship:snack\0invokes\0deterministic-operations":
    source: snack
    kind: invokes
    target: deterministic-operations
  "relationship:snack\0precedes\0quality":
    source: snack
    kind: precedes
    target: quality
  "relationship:snack-role\0responsible-for\0snack":
    source: snack-role
    kind: responsible-for
    target: snack
  "relationship:user\0constrains\0agent":
    source: user
    kind: constrains
    target: agent
  "relationship:validation-commands\0consumes\0confirmed-design-record":
    source: validation-commands
    kind: consumes
    target: confirmed-design-record
  "relationship:web\0supports-presentation\0visual-presentation":
    source: web
    kind: supports-presentation
    target: visual-presentation
  "relationship:workspace-commands\0consumes\0agent-exchange":
    source: workspace-commands
    kind: consumes
    target: agent-exchange
  "relationship:workspace-init\0produces\0agent-exchange":
    source: workspace-init
    kind: produces
    target: agent-exchange
-->
