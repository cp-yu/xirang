---
entity: decision-record
change: retire-openspec-terminology
semanticModelFingerprint: 9fc655d90075069bcce2c5455e2016c1f9e55af6b3e72dc798107d223f2500f6
---
schemaVersion: 4
context: change
relatedIdentities:
  - completion-command
  - proposal-document
  - tasks-document
  - decision-record
  - decision-record-operations
  - workspace-init-update
  - workspace-init
  - workspace-update
entries:
  - identity: powershell-xirang-names
    nature: normative
    decision: accepted
    content: |
      T8（M-73）：用户选择方案 A。PowerShell 补全统一使用 Xirang 产品名。生成脚本的函数定义和调用由 Get-OPSXChanges、Get-OPSXArchiveChanges、Get-OPSXContracts 分别改为 Get-XirangChanges、Get-XirangArchiveChanges、Get-XirangContracts，安装脚本名由 OPSXCompletion.ps1 改为 XirangCompletion.ps1，配置引用和卸载目标与新名称一致。保持 PowerShell 原生 Verb-Noun 命名方式，补全数据来源、命令参数和交互行为不变。
      补全脚本可重新生成，不为旧安装保留别名、识别、自动清理或迁移逻辑。已有用户需在切换前用旧版卸载补全，否则旧脚本和配置可能残留，重新安装可能同时加载两份脚本。此决定仅针对 PowerShell 补全。
  - identity: proposal-improvement-goals
    nature: normative
    decision: accepted
    content: |
      T8（Q-10）：用户确认将 Proposal 模板的 `## What Changes` 改为 `## Improvement Goals`，相应写作指导中的节名同步改为 `Improvement Goals`。保留 `## Why` 和 `## Impact`。模型、模板、指导与现行文档示例使用同一标题。
      标题直接指向术语表中的改进目标，便于后续设计、实施与审查引用。该节为每项改进提供清晰的名称和预期成果，界定范围及重要排除项，具体方案由 Design 承载，模型对象的实际变化由 Semantic Delta 表达。
  - identity: proposal-breaking-changes
    nature: normative
    decision: accepted
    content: |
      T8（Q-10）：用户确认在 Proposal 的 Improvement Goals 中保留 `**BREAKING**` 标记，同时要求逐项说明破坏性变化。标记用于让用户快速识别风险，说明让用户判断哪些既有用法将失效，以及受影响的用户需要采取什么行动（如有）。
      `guidance/references/artifacts/proposal.md` 的写作指导及模板注释保留原句并追加已讨论的要求：Mark breaking changes with **BREAKING**. For each breaking change, state what will no longer work and what affected users need to do, if anything.
  - identity: keep-proposal-reference
    nature: normative
    decision: accepted
    content: |
      T8（Q-25）：用户确认保留 Tasks 中的 `Proposal:` 引用字段，不改名。`Proposal:`、`Design:` 和 `Contract:` 统一按引用来源命名，`Proposal:` 的值仍是 Proposal 中的改进目标名称。`## Improvement Goals` 的标题调整不改变 Tasks 的引用格式及解析规则。
  - identity: retire-record-identity-fields
    nature: normative
    decision: accepted
    content: |
      T8（Q-9）：用户确认方案 A。Decision Record 仅以文件名为唯一标识，彻底删除已退役的 explorationId 和 slug 元数据字段及其专用校验、读写逻辑，不引入 recordId。更新、重命名、删除操作中实际传递文件名的 explorationId 参数改用 filename 或 currentFilename。新建记录已不生成这两个字段，保留其读写能力无实际业务用途。
      不兼容读取或自动迁移旧字段。遇到含任一旧字段的记录时给出指向现行完整记录模板 record.md 的格式诊断，保留原件。仅在本仓库的活动记录 formation-semantic-fidelity-20261101T121133Z-25852ace.md 中移除文件头的这两个字段，保留文件名、决策内容、确认状态和历史基准；归档记录及历史资料不改。
  - identity: retire-legacy-record-discovery
    nature: normative
    decision: accepted
    content: |
      T8（Q-9）：用户确认方案 A。取消 `xirang record list` 对 `.xirang/changes/.explore-*` 的检测。只从 `.xirang/records/` 发现 Decision Record，旧位置的文件或目录不触发警告或错误，也不读取、修改、迁移或删除它们。旧存储位置的遗留内容不应阻止列出现行记录。现行记录目录中的非法记录仍按现行格式规则报错。
  - identity: leave-openspec-artifacts-alone
    nature: normative
    decision: accepted
    content: |
      T8（Q-3）：用户选择方案 B。用户可以继续使用 OpenSpec，息壤不应借退役清理限制用户使用其他工具。移除针对 OpenSpec / OPSX 制品的清理逻辑、路径名单和专属摘要，不再以 opsx 或 openspec 生成者标记作为息壤有权清理文件的依据。清除的是息壤中的清理逻辑，不是用户已有的制品。`xirang setup` 与 `xirang update` 不因这些历史登记移除用户的 OpenSpec / OPSX 制品。
      继续维护 Xirang 自身版本之间的受管制品清理，保留明确登记及所有权核对，不扩大删除范围。
  - identity: acceptance-criteria
    nature: normative
    decision: accepted
    content: |
      用户确认本次 Change 为 retire-openspec-terminology，并确认以下验收标准和范围：
      1. PowerShell 补全的生成、安装及卸载均使用 Xirang 命名，补全功能不变，不提供旧安装迁移。
      2. 模型、生成指导、模板及现行文档示例统一使用 `Improvement Goals`。
      3. 保留 `**BREAKING**`，同时要求说明失效的用法及用户需要采取的行动（如有）。
      4. Tasks 的 `Proposal:`、`Design:`、`Contract:` 格式、解析及校验行为保持不变。
      5. Decision Record 不再接受或生成 explorationId、slug，非法输入指向正确模板，原件不自动改写。
      6. 本仓库唯一仍含旧字段的活动记录仅移除这两个字段，其他内容及历史基准保持不变。
      7. `.xirang/changes/.explore-*` 不影响现行记录操作，旧文件原样保留。
      8. 同一项目中同时存在 OpenSpec 与 Xirang 制品时，`xirang setup`、`xirang update`、`xirang update --force` 均不删除或改写 OpenSpec 制品。
      9. Xirang 自身退役制品仍按明确名单和所有权清理，用户自定义文件保持不变。
      已确定保留的历史术语不再讨论，其余正文中的 spec、workflow 等存量问题随 T10 处理，不修改历史归档。
  - identity: powershell-native-profile-parsing
    nature: normative
    decision: excluded
    content: |
      用户改选方案 B，撤销此前选择的方案 A（辨别已有配置时使用本机 PowerShell 原生解析器，只解析不执行，无法安全判断时拒绝修改）。原生解析能识别语法，但静态分析无法可靠推导任意配置表达式的执行结果，不再由息壤判定配置导入的归属或残留引用。
  - identity: powershell-script-only
    nature: normative
    decision: accepted
    content: |
      用户选择方案 B。PowerShell 补全只安装和卸载 XirangCompletion.ps1，取消自动修改 PowerShell 配置。用户按提示自行管理配置中的导入，安装后自行添加，卸载时自行移除。以此替代原先自动管理配置及依赖本机 PowerShell 解析既有配置的约定，避免误改用户内容或尝试穷尽动态导入。其他 shell 不受影响。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects:
  element-kind:capability:
    identity: capability
    contract: required
    body: |-
      `capability` 标识具有明确职责边界、处理机制和可观察结果的能力。每个实例在自身层级用 Contract 完整表达这些承诺，包括适用的边界条件与异常行为，按值得独立维护的机制组织内容。

      父能力在自身抽象层级可独立判断，子能力进一步精化。层级由语义精化关系决定，不按实现文件或固定深度划分。概念定义、Agent role 和规范指导不因具有 Contract 而成为能力。
  element-kind:element:
    identity: element
    contract: optional
    body: "`element` 标识 Semantic Model 中承载规范性语义的普通 Element。层级位置与细化关系由 parent/children 决定，不因 Element Kind 受限；任何 Element 都可以在任意抽象层级出现。"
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
      - name: Design 记录决策与策略
        body: "[Design](element:design-document) SHALL 说明解决方案、为何值得这样做、关键约束和每项改进及共同效果的验收标准。"
      - name: Tasks 安排待执行工作
        body: "[Tasks](element:tasks-document) SHALL 按实际工作安排实施目标、完成依据和验证方向，或明确无实施目标，并单独跟踪必要修正。两条形成路径均须具备三份计划制品。用户指定的次序必须保留，否则排列不构成约束。"
      - name: 本次演进的约束
        body: 已确定的范围、决策、实施及验证要求 SHALL 约束本次落实。背景、理由、备选或建议不自动产生实施义务。计划不参与目标模型推导；须持续成立的规范由目标模型完整表达。Decision Record 可用于核对，但不代替计划中遗漏的要求。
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
          CLI SHALL 管理工作区、项目配置与 Agent 工具集成，并为 Realization 提供结构化查询、状态管理、静态工作指导与模板的文件投影、程序化校验、验证证据持久化和原子状态转换。有效配置、Change 制品及推进状态、Quality 详情 SHALL 分别可由 config project、status 与 quality status 查询；CLI 以原始项目根定位共享 Exchange，支持在实际检出创建和读取委派、导入绑定提交的评价与交付，分开报告形成缺口、任务进度和质量事实。静态写作与推进指导 SHALL 由按需读取的 skill/reference 承载。

          Agent 需要查询、校验、同步、提升或归档时，CLI SHALL 对相同有效输入产生一致结果，并以明确失败语义拒绝无效操作。
      - name: 保持 Agent 与 CLI 职责分离
        body: |-
          CLI SHALL 负责可确定性复现的操作，SHALL NOT 替代用户授权或 Agent、Reviewer、Optimizer 的语义判断。

          - **操作需要目标语义决策**

            - 输入不足以唯一决定目标层级或行为
            - CLI 报告问题而不创作或规范化语义
      - name: 提供 Neovim Change 审阅投影
        body: |-
          `xirang show <change> --editor --json` SHALL 只读编译当前 Semantic Model 与指定活动 Change，返回供 Neovim 审阅的结构化投影。有效 Change 的投影 SHALL 包含该 Change 三分区中实际存在的全部 Delta 源文件；每个源文件 SHALL 恰有一份对应的完整当前模型文件文本与一份完整 Expected Semantic Model 文件文本，并保留该模型文件中未参与变化的内容。源文件条目 SHALL 保留 entity、identity 与 operation 信息；Relationship 条目以 `source`、`kind`、`target` 三元组表达，不使用控制字符或前缀拼接的标识串。投影 SHALL 包含 Change 中实际存在的 `proposal.md`、`design.md`、`tasks.md` 文本。模型两侧文本 SHALL 使用同一确定性序列化方式；Relationship Delta 文件对应完整关系容器。该模式 SHALL 返回有效性，警告与错误进入 `diagnostics`，且 SHALL NOT 写入模型、Change 或临时文件。`--editor` 是编辑器投影，只与 `--json` 一同使用；单独使用时 SHALL 非零退出并说明须同时指定 `--json`，不静默退回普通 Show。

          - **读取有效 Change 投影**

            - 用户或插件运行 `xirang show sample --editor --json`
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

            - 用户运行 `xirang show sample --json` 而未指定 `--editor`
            - CLI 返回普通 Show 的概况、对象级改动列表与 proposal，警告和错误遵循统一 JSON 诊断规则

          - **未带 JSON 的审阅请求**

            - 用户运行 `xirang show sample --editor`
            - 非零退出并说明 `--editor` 须与 `--json` 一同使用，stdout 不输出 proposal

          - **审阅投影不改变持久状态**

            - 用户或插件请求审阅投影
            - Semantic Model、Change 与 Plan 文件保持不变
            - CLI 不创建审阅 artifact 或临时文件
      - name: 写回 Neovim 的目标模型微调
        body: |-
          CLI SHALL 提供独立的结构化操作，将 Neovim 提交的完整 Expected Semantic Model 文件文本转换为对应 Change Delta。该操作 SHALL 只应用 Element Declaration 的 `definition` 与其 Contract Sections 的变化；其它 Declaration 字段及其它实体的编辑 SHALL 被忽略，并在结构化结果中逐项列出被忽略内容。CLI SHALL 保留同一 Delta 源文件中未受支持编辑影响的既有 entries，不得将模型投影原文直接覆盖 Delta 文件，也不得修改 current Semantic Model。

          写回 SHALL 在内存中生成候选 Delta 并编译、完整校验 Change；只有目标内容通过校验后才可原子替换对应 Delta 源文件。输入、解析、语义校验或写入失败时，原 Delta 文件 SHALL 保持不变，并返回结构化诊断。操作 SHALL 不执行并发版本冲突检查；多个成功写入以最后一次写入的受支持目标内容为准。

          - **写入 Element Definition**

            - Neovim 提交一个 Element 的 Expected 文件，且只改变 `definition`
            - CLI 写入携带完整目标 Declaration 的 `MODIFIED` Entry
            - 用户提交的 `identity`、`title`、`kind`、`parent` 等不支持字段 SHALL NOT 覆盖既有 Expected 值

          - **微调、增加或移除 Section**

            - Section 名称不变而正文（包括示例）改变，包括删除其中一部分内容
            - CLI 写入该 Section 的 `MODIFIED` Entry
            - 用户新增一个 Section
            - CLI 写入 `ADDED` Section Entry
            - 用户删除整个 Section
            - CLI 写入 `REMOVED` Section Entry
            - 用户修改 Section 标题
            - CLI 写入旧标题的 `REMOVED` 与新标题的完整 `ADDED` Section Entries

          - **忽略不支持字段并保留受支持编辑**

            - 同一次提交同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
            - CLI 只应用受支持的修改，并在 JSON 结果的 `ignored` 中逐项报告被忽略的字段；不支持字段对应的 Expected 值保持原样
            - 若没有受支持的语义变化，Delta 保持不变，结果为 `changed: false` 且仍报告被忽略内容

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

          写回成功 SHALL 以 0 退出。JSON 成功时 `data` 为 `{change, source, changed, ignored}`：`changed` 表示本次是否实际改写 Delta 源文件，`ignored` 为 `{scope, name, reason}` 列表，`scope` 取 `field`（被忽略的 Declaration 字段）或 `source`（整个非 Element 源文件的编辑），无忽略项时为空列表。默认文本在没有忽略项时静默，有忽略项时逐条列出。失败 SHALL 非零退出并通过相应模式交付诊断，原有原子写入及无效输入保护保持。
      - name: 统一结果与诊断通道
        body: |-
          一次性命令 SHALL 按单次调用交付结果，退出码 0 表示调用成功，非零表示调用失败，保留各命令的退出码分类。业务对象是否有效、就绪或本次已变更，按命令结果判断。默认模式以 stdout 提供请求数据和必要结果，以 stderr 提供诊断及必要引导；无结果、无诊断且无需引导时成功静默。默认输出 SHALL 足以直接完成对应工作流。

          **项目根。** 需要项目的命令 SHALL 以当前工作目录为项目根，不向上查找。当前目录没有 `.xirang/` 时 SHALL 报 `PROJECT_DIRECTORY_MISSING` 并非零退出，不以默认值或空结果继续；通过 Node.js `path` API 逐级向上找到最近的 `.xirang/` 时，诊断给出其所在目录作为提示，但不切换根。全局工具配置（`config path/list/get/set/unset/reset/edit`）、`setup`、`completion`、`--help` 与 `--version` 不受此检查。Windows、macOS 与 Linux 的判定与提示一致。`xirang update` 只刷新当前项目根；可省略路径或传入 `.` 等规范化后仍为当前根的路径。显式路径指向其他目录时 SHALL 在任何刷新前报 `ARGUMENT_INVALID`，提示切换到目标项目根后运行。

          **JSON 外层。** JSON 模式（支持的 `--json` 及等价 JSON 格式选项）SHALL 将整个 stdout 编码为单个可直接解析的对象，CLI 诊断不另写 stderr。命令行中出现 `--json` 即按 JSON 模式交付，包括它位于需要取值的选项之后、参数解析失败或提前失败的情形；选项缺少取值时报 `ARGUMENT_INVALID`，不把 `--json` 当作取值。对象为 `{success, data?, diagnostics?, guidance?}`，不含版本标识：

          - `success` 为布尔值，当且仅当退出码为 0 时为 true。
          - 有业务结果时以 `data` 承载所请求的完整范围与类型，包括数组、标量和有效空集合；无结果时省略。不能以通用回执替代实际数据。
          - 有诊断时以 `diagnostics` 一次交付，无诊断时省略。
          - 命令随成功结果附带的追加指导（如 hook 点内容）以 `guidance` 交付，每项注明所属点与各来源内容，不放入 `data`。
          - 检查类命令（`check`、`arch check`、`record check`、`extensions check`、`candidate check`）在 JSON 中 SHALL 按各自命令与模式在 `data` 中返回校验结论。批量 `check` 返回 `total`、`passed` 和 `failed`；其余校验返回 `valid`，并按各自协议提供检查范围、计数或分项结果。校验不通过时非零退出，仍返回相应的汇总或 `valid: false` 及适用结果。没有 `data` 只表示调用本身未能完成。

          **信息分层。** 结果中的每类信息 SHALL 放在固定位置，同一字段名在同一命令中只有一种含义：

          | 性质 | 位置 |
          |---|---|
          | 当前或目标状态与内容 | `data` 中按对象组织，每段正文只出现一次 |
          | 变化 | `change`，只描述变化了什么，只有变化部分带 `before` |
          | 导航（parent、children 等） | `hierarchy`，注明依据（如 `basis: "expected"`），不表示变化 |
          | 实际生效范围与截断 | `scope`，以及 `result: {total, returned, limit, truncated}` |
          | 流程中的阻塞项（blocked、漂移、待办） | `data.blockers`，每项 `{code, message, ids?, owner}`，`owner` 由 code 确定 |
          | 调用本身的问题或使 `data` 不可靠的情况 | `diagnostics` |

          **用词。** 输出 SHALL 沿用模型源文件的词汇：对象类型为 `entity`，标识为 `identity`，需消歧时写作 `<entity>:<identity>`；`kind` 只表示 Element Kind 或 Relationship Kind；Section 标题为 `title`，计数为 `counts`。Relationship 一律以 `{source, kind, target}` 表达，文本写作 `source --kind--> target`，箭头为真实方向；反向遍历写作 `target <--kind-- source`；不得以控制字符或前缀拼接标识串。Delta 操作保持 `ADDED`、`MODIFIED`、`REMOVED`（选中而未改动的对象为 `UNCHANGED`），其他状态枚举用小写连字符形式。

          **缺失、截断与部分结果。** 集合字段 SHALL 恒在，没有内容时为空列表。对象内可存在但本次未输出的内容 SHALL 以 `included: false` 显式标明，不以字段缺失表达；由命令选项控制的整块输出（如逐文件路径、`--inventory` 清单）在未带选项时省略。截断的片段 SHALL 标明 `truncated` 与原长。调用失败时 SHALL NOT 交付看似完整的数据；命令允许交付的可计算局部结果须显式标明不完整。给出待办或未完成项的汇总时 SHALL 同时给出这些项的 id。

          **诊断。** 每项诊断为 `{code, level, message, scope, affects?, suggestion?, cause?}`：

          - `code` SHALL 取自一张显式登记的注册表，按“领域 + 对象 + 状况”构成（如 `CONFIG_VALUE_INVALID`），不使用 `COMMAND_ERROR` 等泛化代码；无法归类的意外异常使用 `INTERNAL_ERROR`。
          - `code` 表示发生的事实，`level`（`error`、`warning` 或 `info`）表示它对本次调用的影响；同一事实在不同命令中可以有不同 `level`。
          - `scope` 为 `{kind, ref, file?, line?}`，定位诊断所指对象与可靠位置。
          - `affects` 列出受影响的 `data` 路径。
          - `suggestion` 是字符串，只在有针对该问题的具体处理时给出；不以与问题无关的通用建议填充。
          - 由同一根因引出的诊断以 `cause` 指向根因，不并列堆叠派生错误。
          - 修复模板路径与给 Agent 的修复提示在一次调用中只出现一次。

          **语言与写法。** 帮助、消息与诊断 SHALL 使用英文，并遵循 `docs/cli-conventions.md` 的文本、对外命名以及命令与选项命名约定：命令组名是对象、子命令是动作；同一动作词、同名选项在各命令中含义相同；效果相同的写法只保留一种；不提供只有一个取值或等同默认行为的选项；名称说明其作用。

          **文本呈现。** 默认文本与 JSON SHALL 是同一数据的两种呈现，标签与 JSON 字段逐字对应，任一方不多出或缺少信息。首行说明结果是什么，有结论时同时给出结论。多行值缩进成块，不内嵌 JSON，不出现 YAML 锚点。诊断影响 `data` 时，stdout 末尾 SHALL 加一行 `# <N> <level>(s) affect <path> (see stderr)`；追加指导以分隔行标明不属于命令结果。

          查询 SHALL 返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新标识、委派上下文与 Candidate reviewDigest SHALL 作为必要结果返回。完整 Contract、snapshot 与 review projection 的请求范围 SHALL 完整保留，不自动摘要或截断。导出位置与 completion script 等必要结果 SHALL 按命令的实际交付职责返回。

          CLI SHALL 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate reviewDigest 的精确内容绑定，不以输出精简移除这些机制。
      - name: 保持非交互输出简洁
        body: |-
          非交互调用 SHALL 不输出 spinner、加载进度、颜色装饰或成功装饰文本。真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留。显式请求详细信息时，输出 SHALL 仅展开该命令请求的范围，不因 --json 自动增加额外内容。

          JSON 模式 SHALL 在选择、确认、读取人工输入或启动交互式编辑器之前确定非交互策略，即使是 TTY 也不询问。缺少必要参数、确认或非交互输入时非零退出，指明缺项及取得授权后的合法重试方法，不执行待确认操作，不隐含同意或强制覆盖。命令约定的文件和管道负载不属于人工交互。默认模式按环境与命令选项决定是否交互。
      - name: 配置发现与只读检查
        body: |-
          CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

          只有 setup 创建项目配置。update 保留原文件，不按版本迁移或修复；不兼容输入须报告，不能静默当作未配置。必要配置引导不作为泛化成功装饰；默认在 stderr 提供，JSON 模式纳入 `diagnostics`。影响所请求数据的项目配置错误及普通加载警告 SHALL 在该条诊断中直接要求 Agent 在用户尚未决定时询问处理方式，不能以回退或检查结果代替授权；与本次请求无关的配置问题合并为一条 info 诊断，给出数量并指向 `xirang config check`。
      - name: 命令帮助
        body: |-
          CLI SHALL 统一通过目标命令的 `--help` 提供命令帮助：`xirang --help` 显示顶层命令，命令组的 `--help` 显示其子命令，具体命令的 `--help` 显示用法、选项与输入要求。顶层与各命令组 SHALL NOT 注册 `help` 子命令，也不提供 authoring 等专用帮助入口。

          命令帮助 SHALL 只说明如何调用命令及其接受的输入，包括 CLI 会校验的条件；SHALL NOT 包含 Agent 何时执行某项工作、如何处理用户裁定或失败后恢复等工作流程指导，这些由 skill 与 reference 交付。

          - 用户运行 `xirang help` 或 `xirang help authoring semantic-delta`：报告未知命令，非零退出。
          - 用户运行 `xirang arch --help`：列出 arch 的子命令，不含 `help` 子命令。
          - 用户运行 `xirang quality import --help`：显示用法、所需委派编号及导入条件。何时发起 Review、如何处理发现由工作指导说明。
      - name: 命令执行与使用隐私
        body: CLI SHALL 不提供命令使用遥测：不采集或发送使用事件（包括 PostHog 的 `command_executed`），不显示遥测提示，也不提供开启遥测的开关或可选集成。CLI 的运行与安装不依赖遥测模块或 PostHog SDK。该约束适用于全部命令，无论是否首次执行、是否在交互终端或是否设置环境变量。
      - name: Key Examples
        body: |-
          以下案例 SHALL 以命令本身的可观察结果判定输出、交互、使用隐私和格式诊断。

          #### 首次在交互终端投影

          用户全局配置不存在，未设置遥测退出选项，也非 CI。用户首次在交互终端对有效 Change 执行 `xirang expected`，得到正常投影；没有遥测提示，不生成匿名标识，不创建全局配置，不向 PostHog 发起 `command_executed` 请求。

          #### 定位与原文分开取得

          解析器只报告配置第 15 行附近出错时，CLI 保留该位置、原因、简短修复提示和模板获取方式。Agent 可按需查看第 10～20 行或完整文件。未闭合的 `hooks: [bad` 后的无关注释不充当错误来源。空文件或仅有空白时不虚构内容。Record 合并字段 decision 非法时不回显同一条目的无关 content。

          #### YAML 键的来源

          配置的 `context` 用 `&policy` 锚定两行正文 `PRIVATE` 和 `second line`，`hooks` 下写 `*policy : [one]`。文本和 JSON 均报告未知 hook，消息和 `repair.field` 均不包含所引正文。直接写 `bad.hook` 时保留该完整键段。Record 和模型中同类未知键遵循相同规则。

          #### 提交者保留写回输入

          Agent 提交 stdin 或 Neovim 发送写回草稿，非法字节导致解码失败时，诊断指明 stdin 和已有可靠位置，原有持久化数据不变。调用者可从所留副本或草稿修复后重试。一次性管道未留副本时由调用者重新生成输入。

          #### 无数据的写入

          保存合法配置或成功导入 Quality 意见，无警告且无需返回数据。默认两条流为空，JSON 的 stdout 仅为 `{"success":true}`，两者退出 0，均不重复已提交内容。

          #### 有效数据伴随配置警告

          配置只选 proseLanguage，值为中文，另有一个与之无关的不兼容字段。默认给出所选值，stderr 只有一条 info 指出另有 1 个配置问题并指向 `xirang config check`；JSON 一次交付 `success:true`、`data.proseLanguage` 为中文及该 info，退出 0。若 proseLanguage 自身取值非法而回退，则给出回退值、带 `affects: ["proseLanguage"]` 的 warning，stdout 末尾提示该警告影响 proseLanguage。

          #### 参数失败与连续调用

          命令带 --json 和未知选项，非零退出，stdout 只有一个 success 为 false、带具体错误与合法用法的对象。随后正常空查询成功，data 表示有效空集合，不带前一次诊断。

          #### 缺授权与合法输入

          在交互终端执行需要确认的 JSON 写入，未提供确认时不提示、不执行、返回失败。通过管道提交合法写回负载且授权齐备时正常处理，不等待人工输入。

          #### 带路径的诊断

          Windows 中含空格的项目路径与 Linux、macOS 对应路径上，制品格式错误均定位到实际来源和可用坐标，给出授权内修复与复检方向。路径经 JSON 解码后仍按命令约定可用。

          #### 在子目录运行

          项目根为 `/p`，用户在 `/p/src` 运行 `xirang config project --select proseLanguage`。命令非零退出，报 `PROJECT_DIRECTORY_MISSING` 并提示 `/p` 含有 `.xirang/`，不返回 `{}`。在 Windows 含空格路径下提示的目录同样正确。在任意目录运行 `xirang config path` 不受影响。

          #### 刷新限于当前项目

          项目 A 与 B 均已初始化。用户在 A 根执行 `xirang update` 或 `xirang update .` 时 SHALL 刷新 A；传入 B 的绝对或相对路径时 SHALL 非零退出，两个项目均不写入。Windows 含空格路径、macOS 和 Linux 遵循同一规则。`setup` 仍可显式指定目标。

          #### JSON 位于取值选项之后

          用户运行 `xirang config project --select --json`。stdout 为单个 `success: false` 对象，诊断为 `ARGUMENT_INVALID` 并指出 `--select` 缺少取值，不把 `--json` 当作字段路径。

          #### 检查类命令的 JSON 结论

          `xirang arch check --json` 在有效模型上返回 `success: true` 与 `data.valid: true`、检查范围及错误与警告计数；`xirang arch check --change demo` 按未知选项非零退出，Change 的校验由 `xirang check demo` 承担。

          #### 校验结果与入口名称

          对同一活动 Change，`xirang check demo --json` 返回校验结论，`xirang expected demo` 列出改动对象及计数；`check --change demo` 与 `check demo --preview` 按未知选项非零退出。顶层、`arch`、`candidate` 和 `record` 下的 `validate` 均按未知命令处理，不执行校验。`config check` 和 `extensions check` 仍各自校验原有范围。
      - name: 按现行格式诊断制品
        body: |-
          CLI SHALL 对其实际读取并解析的 Agent 编写制品、Record 和配置按当前格式处理，不转换旧格式、批量重写或推测意图。适用于 Change Plan、三分区 Delta、Semantic Model 与 Candidate 源、Decision Record、项目及工具配置的共享读取路径；单项、批量、状态、校验及写操作前置读取遇同一格式错误时同等交付。仅在解析或格式校验报错时，CLI SHALL 给出实际来源、原因、解析器已有的可靠位置、取得对应现行模板的方式及以下简短提示。诊断不内联完整模板，不另写 Expected 格式说明。

          项目配置按配置裁决规则处理。对其他可由 Agent 修复的制品，提示在授权内对照现行模板保留原意、修正并复检；意图无法可靠确定时先询问用户。

          CLI SHALL 保留已有的可靠行列、字段路径或字节偏移等定位信息。没有可靠位置时报告实际错误，不猜测字段或伪造位置。诊断无需推导或回显最小原文片段，不得泄露无关内容。YAML 诊断以解析器可确认的原始输入结构为界。直接书写的字段名保留原始键段。别名用作键时，消息和字段路径等只展示可核实的来源位置、别名或所属字段，不展开所引正文。受控写入附合法入口用法。文件原件按权限读取，受管 Record 提供受控原件读取。stdin 原文由提交者保留，CLI 无须回显、暂存或提供重取能力。解码失败不得用替换字符冒充原文，写入失败保持既有数据不变。

          CLI SHALL 统一维护与当前格式同源的模板，允许按需获取。无法可靠判定具体类型时，给出可选模板的获取途径，不声称已确定类型。未发生解析的纯列举不新增解析。成功、合法待办、单纯缺文件、权限、引用、上下文变化或业务门禁失败不附格式修复材料。CLI 生成的内部状态不属于 Agent 源制品，不开放对 Quality 等内部文件的手改权限。

          全局工具配置无法解析时，按所选模式明示问题、修复提示和全局 JSON 模板获取方式，读取时提供安全默认值，不把回退值写回损坏文件。项目 YAML 无法解析不返回伪造的有效值。
      - name: 诊断与下一步行动
        body: 每条警告或错误 SHALL 在诊断本身说明发生的问题与已知影响；存在针对该问题的可执行处理时在 `suggestion` 中给出，不以与问题无关的通用建议填充。默认文本与 JSON 表达相同处置边界。能确定的制品格式问题引导在授权内修复并复检；缺少前提指出如何满足；缺少授权指出由谁确认及确认后如何继续；项目配置问题指向用户决定。保留业务专用修复信息与可靠定位，不虚构事实、不泄露无关正文、不授权绕过保护。诊断为判断提供依据，不替用户裁决或代替 Agent 判断进度。
      - name: Semantic Delta 制品标识
        body: CLI SHALL 以 semantic-delta 统一标识内置 Change 制品定义中的三分区语义差量制品；状态、依赖与 hook 点名使用同一标识。`xirang hooks --read semantic-delta.before` SHALL 取得该点内容；只读查询不改写模型、Change 或配置。
  element:completion-command:
    declaration:
      identity: completion-command
      kind: capability
      parent: cli
      title: Completion Command
      definition: Completion Command 定义 `xirang completion` 为 Zsh、Bash、Fish 与 PowerShell 生成/安装/卸载 shell completion 的行为：native shell 行为集成、命令结构、shell 检测、基于运行时命令树的 completion 生成、动态 completion 与错误处理。
    sections:
      - name: Scope and Non-goals
        body: "`xirang completion` SHALL 为 Zsh、Bash、Fish 与 PowerShell 生成、安装及卸载补全。脚本使用各 shell 原生触发、展示、导航和转义方式，不接管用户交互。"
      - name: Business Logic
        body: |-
          `generate`、`install`、`uninstall` SHALL 支持指定 shell 或自动检测。未指定时从 SHELL 检测，Windows 可依据 PSModulePath 识别 PowerShell。命令树由运行时反射取得，覆盖当前命令、参数和描述，不暴露退役命令。动态建议区分普通活动 Change、current Semantic Model identity 和归档位置参数；保留 shell 使用的 `__complete` 默认协议。

          `generate` 默认 stdout 只交付完整脚本，JSON 在 `data.script` 交付。安装与卸载默认无必要结果、无诊断时静默；JSON 服从单对象契约，必要的重新加载指引和显式 `--verbose` 请求的安装详情随结果交付，真实警告和错误按模式提供。不输出成功装饰或重复创建回执，非交互不显示进度。
      - name: Edge Cases and Exception Handling
        body: 显式 shell 不受支持、无法检测、操作权限不足或卸载目标不存在时 SHALL 以 1 退出并指引合法选择或解决方式。缺少配置目录时按安装目标创建。项目外动态查询不输出项目建议，保留静态补全。默认交互卸载未确认则取消；JSON 缺少必要确认时非零退出，不询问、不修改。不以 JSON 模式代替 `--yes`。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### Zsh native completion

          - generating Zsh completion scripts
          - use Zsh completion system with `_arguments`, `_describe`, and `compadd`
          - completions SHALL trigger on single TAB (standard Zsh behavior)
          - display as an interactive menu that users navigate with TAB/arrow keys
          - support Oh My Zsh's enhanced menu styling automatically

          #### Bash native completion

          - generating Bash completion scripts
          - use Bash completion with `complete` builtin and `COMPREPLY` array
          - completions SHALL trigger on double TAB (standard Bash behavior)
          - display as space-separated list or column format
          - support both bash-completion v1 and v2 patterns

          #### Fish native completion

          - generating Fish completion scripts
          - use Fish's `complete` command with conditions
          - completions SHALL trigger on single TAB with auto-suggestion preview
          - display with Fish's native coloring and description alignment
          - leverage Fish's built-in caching automatically

          #### PowerShell native completion

          - generating PowerShell completion scripts
          - use `Register-ArgumentCompleter` with scriptblock
          - completions SHALL trigger on TAB with cycling behavior
          - display with PowerShell's native completion UI
          - support both Windows PowerShell 5.1 and PowerShell Core 7+

          #### No custom UX patterns

          - implementing completion for any shell
          - do NOT attempt to customize completion trigger behavior
          - do NOT override shell-specific navigation patterns
          - ensure completions feel native to experienced users of that shell

          #### Available subcommands

          - user executes `xirang completion --help`
          - display available subcommands:
          - `generate [shell]` - Generate completion script for a shell (outputs to stdout)
          - `install [shell]` - Install completion (auto-detects or requires explicit shell)
          - `uninstall [shell]` - Remove completion (auto-detects or requires explicit shell)

          #### Detecting Zsh from environment

          - no shell is explicitly specified
          - read the `$SHELL` environment variable and extract the shell name
          - validate the shell is one of: `zsh`, `bash`, `fish`, `powershell`
          - throw an error if the shell is not supported

          #### Detecting PowerShell from environment

          - `$PSModulePath` environment variable is present
          - detect shell as `powershell`

          #### Detecting Bash from environment

          - `$SHELL` contains `bash` in the path
          - detect shell as `bash`
          - proceed with bash-specific completion logic

          #### Unsupported shell detection

          - shell path indicates an unsupported shell
          - throw error: "Shell '<name>' is not supported. Supported shells: zsh, bash, fish, powershell"

          #### Detecting Fish from environment

          - `$SHELL` contains `fish` in the path
          - detect shell as `fish`
          - proceed with fish-specific completion logic

          #### 所有 shell 暴露当前 commands

          - 为 Zsh、Bash、Fish 或 PowerShell 生成 completion
          - output SHALL 包含 `setup`、`check`、`arch check` 和 `record check` 对应的命令层级
          - SHALL 包含 `candidate` 及其 `init`、`status`、`check`、`promote` subcommands
          - SHALL NOT 包含退役命令名
          - SHALL 包含每个 current command 的 flags 与 descriptions

          #### Generated script 保持 shell-native

          - 为任一 supported shell 生成 completion
          - SHALL 保持该 shell 的 native completion primitives、escaping 和 interaction behavior
          - SHALL 从 runtime command introspection 获取 command definitions

          #### Candidate subcommand completion

          - 用户输入 `xirang candidate <TAB>`
          - shell SHALL 建议 `init`、`status`、`check`、`promote`
          - `init` SHALL complete its starting-point options
          - `check` SHALL complete `--json`
          - `promote` SHALL complete `--digest`

          #### 普通 Change ID 与 当前 Semantic Model 中的 Element identity

          - 普通 Change ID SHALL 仅建议具有 `proposal.md` 的活动 Change，不包含归档目录或历史项
          - Element identity SHALL 来自 current Semantic Model，不从 Candidate 或历史推断

          #### 归档参数补全

          - `archive` 的位置参数 SHALL 建议合法的活动 Change（包括未编写 `proposal.md` 的活动目录）及交付与放弃历史中的稳定完成项，不建议保留名称 `archive`
          - 建议 SHALL 使用无日期的原 Change 名，去重；同名活动 Change 优先于已完成历史
          - 任一历史位置存在同名未完成标记时，归档参数补全 SHALL 不建议该名称，带日期的历史补全 SHALL 不建议其回执；其他名称不受影响。读取期间发现归档已撤回时，两个补全入口均不回退到同名旧回执

          #### Project 外 completion

          - 当前目录不是 Xirang project
          - 动态 provider SHALL 返回空 suggestions（`__complete` 静默失败）
          - shell 仅提供脚本内置的 static command 和 flag suggestions

          #### Shell-specific generators

          - implementing completion generators
          - 为每个 shell 创建 generator class，实现公共 `CompletionGenerator` 接口
          - 所有 generators 消费同一份来自 introspection function 的 `CommandDefinition[]`

          #### 命令树运行时反射

          - 补全系统需要命令定义
          - 通过运行时反射函数从 Commander.js `Command` 实例反射命令树
          - 通过集中式常量合并 `positionalType` 注解
          - 不存在独立的静态 `COMMAND_REGISTRY` 数组

          #### Shell-specific installers

          - implementing completion installers
          - create installer classes for each shell: `ZshInstaller`, `BashInstaller`, `FishInstaller`, `PowerShellInstaller`
          - implement a common `CompletionInstaller` interface with methods:
          - `install(script: string): Promise<InstallationResult>` - Installs completion script
          - `uninstall(): Promise<{ success: boolean; message: string }>` - Removes completion
          - each installer handles shell-specific paths, config files, and installation patterns

          #### Factory pattern for shell selection

          - selecting shell-specific implementation
          - use `CompletionFactory` class with static methods:
          - `createGenerator(shell: SupportedShell): CompletionGenerator`
          - `createInstaller(shell: SupportedShell): CompletionInstaller`
          - factory uses switch statements with TypeScript exhaustiveness checking
          - adding new shell requires updating `SupportedShell` type and factory cases

          #### Dynamic completion providers

          - implementing dynamic completions
          - create a `CompletionProvider` class that encapsulates project discovery logic
          - implement methods:
          - `getChangeIds(): Promise<string[]>` - Discovers active change IDs
          - `getContractElementIds(): Promise<string[]>` - Discovers Element identities whose Contract is non-empty（经 Element identity 索引）
          - implement caching with 2-second TTL using class properties

          #### Type-safe shell detection

          - implementing shell detection
          - define a `SupportedShell` type as literal type: `'zsh' | 'bash' | 'fish' | 'powershell'`
          - implement `detectShell()` function in `src/utils/shell-detection.ts`
          - 返回 `{ shell, detected }`；shell 解析或支持性错误由 `CompletionCommand` 层以支持的 shell 列表报出

          #### 权限错误

          - 安装因文件权限失败
          - 显示指明权限问题的清晰错误
          - 建议使用合适权限或替代安装方式
          - 以 exit code 1 退出

          #### 安装 Fish completion

          - 用户执行 `xirang completion install fish`
          - 创建 Fish completions 目录（如不存在）并写入 completion

          #### 安装 PowerShell completion

          - 用户执行 `xirang completion install powershell`
          - 通过 `$PROFILE` 或默认路径检测 PowerShell profile 并写入 completion

          #### 自动检测 shell 安装

          - 用户执行 `xirang completion install` 而不指定 shell
          - 使用 shell 检测逻辑检测当前 shell
          - 为检测到的 shell 安装 completion

          #### 重复安装与更新

          同一 shell 再次安装，目标脚本相同时跳过重写；内容不同时先备份再更新。两种情况都不为重装提示确认，安装不接受 `--yes`。

          #### Installing for Oh My Zsh

          - 用户执行 `xirang completion install zsh`
          - detect if Oh My Zsh is installed by checking for `$ZSH` environment variable or `~/.oh-my-zsh/` directory
          - create custom completions directory at `~/.oh-my-zsh/custom/completions/` if it doesn't exist
          - write completion script to `~/.oh-my-zsh/custom/completions/_xirang`
          - ensure `~/.oh-my-zsh/custom/completions` is in `$fpath` by updating `~/.zshrc` if needed
          - 仅交付使变更生效所必需的 `exec zsh` 或终端重启提示

          #### Installing for standard Zsh

          - user executes `xirang completion install zsh` and Oh My Zsh is not detected
          - create completions directory at `~/.zsh/completions/` if it doesn't exist
          - write completion script to `~/.zsh/completions/_xirang`
          - add `fpath=(~/.zsh/completions $fpath)` to `~/.zshrc` if not already present
          - add `autoload -Uz compinit && compinit` to `~/.zshrc` if not already present
          - 仅交付使变更生效所必需的 `exec zsh` 或终端重启提示

          #### Installing for Bash with bash-completion

          - user executes `xirang completion install bash`
          - detect if bash-completion is installed by checking `/usr/share/bash-completion`、`/usr/local/share/bash-completion`、`/opt/homebrew/etc/bash_completion.d`、`/usr/local/etc/bash_completion.d` 或 `/etc/bash_completion.d`
          - 写入 completion 到 `~/.local/share/bash-completion/completions/xirang`
          - 以 marker（`# Xirang:START`/`# Xirang:END`）在 `~/.bashrc` 中 source 该文件
          - 未检测到 bash-completion 时显示 warning 并建议 `brew install bash-completion@2`
          - 仅交付使变更生效所必需的 `exec bash` 或终端重启提示

          #### 未安装时报错

          - 尝试卸载未安装的 completion
          - 显示 completion 未安装的错误
          - 以 exit code 1 退出

          #### 自动检测 shell 卸载

          - 用户执行 `xirang completion uninstall` 而不指定 shell
          - 检测当前 shell 并卸载该 shell 的 completion

          #### Uninstalling Zsh completion

          - 默认交互模式执行 `xirang completion uninstall zsh`
          - prompt for confirmation before proceeding (unless `--yes` flag provided)
          - if user declines, cancel uninstall and display "Uninstall cancelled."
          - if user confirms, remove `~/.oh-my-zsh/custom/completions/_xirang` if Oh My Zsh is detected
          - remove `~/.zsh/completions/_xirang` if standard Zsh setup is detected
          - remove fpath modifications from `~/.zshrc` using marker-based removal
          - 成功无必要结果和诊断时默认静默

          #### Uninstalling Bash completion

          - 默认交互模式执行 `xirang completion uninstall bash`
          - prompt for confirmation (unless `--yes` flag provided)
          - if user confirms, remove completion file from bash-completion directory or `~/.bash_completion.d/`
          - remove sourcing lines from `~/.bashrc` using marker-based removal
          - 成功无必要结果和诊断时默认静默

          #### Uninstalling Fish completion

          - 默认交互模式执行 `xirang completion uninstall fish`
          - prompt for confirmation (unless `--yes` flag provided)
          - if user confirms, remove `~/.config/fish/completions/xirang.fish`
          - 成功无必要结果和诊断时默认静默（无需修改配置文件）

          #### Uninstalling PowerShell completion

          - 默认交互模式执行 `xirang completion uninstall powershell`
          - prompt for confirmation (unless `--yes` flag provided)
          - if user confirms, remove completion import from PowerShell profile using marker-based removal
          - remove completion script file
          - 成功无必要结果和诊断时默认静默

          #### Unsupported shell

          - user requests completion for unsupported shell
          - display error message listing supported shells
          - exit with code 1

          #### Shell not detected

          - `xirang completion install` cannot detect current shell
          - display error: "Could not auto-detect shell. Please specify shell explicitly."
          - exit with code 1

          #### 缺失 shell 配置目录

          - 期望的 shell 配置目录不存在
          - 自动创建该目录，不附普通创建回执
          - 继续安装

          #### Generator output verification

          - testing completion generators
          - 为每个 shell generator 创建测试套件
          - 验证生成脚本包含该 shell 的预期模式、命令注册与动态 completion 占位符

          #### Mock shell environment

          - writing tests for shell detection
          - allow overriding `$SHELL` and `$PSModulePath` environment variables
          - use dependency injection for file system operations
          - test detection for all four shells independently

          #### Installer simulation

          - testing installation logic
          - create test suite for each shell installer
          - use temporary test directories instead of actual home directories
          - verify file creation without modifying real shell configurations
          - test path resolution logic independently
          - mock file system operations to avoid side effects

          #### Cross-shell consistency

          - testing completion behavior
          - verify all shells support the same commands and flags
          - verify dynamic completions work consistently across shells
          - ensure error messages are consistent across shells

          #### 运行时反射取代静态注册表

          - `CompletionCommand` 被实例化
          - 构造函数 SHALL 接收 Commander.js `Command` 实例作为参数
          - 在 generate/install 操作中调用运行时反射函数
          - 不 import 或引用静态 command-registry 模块

          #### 生成脚本与非交互卸载

          `completion generate bash` 默认 stdout 可直接重定向为脚本，JSON 在 data.script 交付同一脚本。TTY 中卸载带 --json 但没有必要的 --yes 时不询问、不删文件，非零退出并给出确认指引；获得授权加 --yes 后才执行。

          #### Windows 配置路径

          Windows 的 PowerShell profile 位于带空格路径时，按平台路径规则定位配置和登记脚本。安装后 JSON 的详细结果保留实际路径；卸载只移除受管导入和脚本，用户其余配置保留。
      - name: 脚本与动态建议
        body: 每种 shell SHALL 使用专属生成器与安装器，通过统一接口与穷尽的工厂选择实现，注入 Commander.js 的 program 并合并显式登记的参数类型，不维护另一份静态命令表。动态来源按项目发现，使用 2 秒缓存；普通 Change 须有 proposal，归档位置参数还可包含尚无 proposal 的合法活动目录及稳定历史，以无日期名称去重、活动优先，排除保留名、未完成和已撤回项。Element identity 从当前 Semantic Model 读取。
      - name: 安装与卸载
        body: 安装 SHALL 按平台路径和各 shell 约定写入显式登记的脚本，按受管标记维护必要配置，不按名称模式删除用户文件。已安装且内容相同则跳过重写，不同则先备份再更新；安装不使用 `--yes`，不就重复安装询问。卸载仅在确认或显式 `--yes` 时移除相应脚本与受管配置，保留用户内容。物理路径按平台路径组件构造，Windows 和 POSIX 不假设相同分隔符。
      - name: 检测与安装的可验证性
        body: 四种 shell 的生成、检测和安装 SHALL 可分别验证，允许隔离环境变量与文件系统，使用临时目录而不修改真实 shell 配置，并能核对跨 shell 的命令、选项、动态建议和错误一致性。
  element:decision-record:
    declaration:
      identity: decision-record
      kind: element
      parent: decision-record-mechanism
      title: Decision Record
      definition: Decision Record 是由 [Decision Record 机制](element:decision-record-mechanism) 维护的独立决策依据。它以条目、已确认结构及相关模型基准表达当前意图、决定、依据与范围，支持脱离会话形成和核对 Change 或 Candidate。它不替代实施计划或 Semantic Delta。
    sections:
      - name: 以条目与结构两部分表达确认内容
        body: |-
          Decision Record 文件通过 frontmatter 中的 `entity: decision-record` 声明类型。文件头保留语义基准指纹及适用的 Change 绑定，正文用 `schemaVersion: 4` 标明结构版本。条目的决定状态相互独立，同一记录可以同时包含待定、采纳和排除的条目。

          记录 SHALL 包含条目与结构两部分。每个条目具有稳定标识 `identity`、nature（normative 或 informative）、decision（pending、accepted 或 excluded）及自由文本 content，可用多行文本保留条件、例外、具体例子和必要依据，不设 examples、counterexamples、timing 等固定细节子字段。nature 表达内容性质，decision 表达决策状态，不等同于用户亲自确认：可推导默认值已附依据呈现、用户回复时未反对的，允许标为 accepted，content 必须标明“Agent 推导、用户未反对”。尚未呈现或用户尚未回复的推导不因此成为 accepted。除这一例外，采纳或排除由用户决定。nature 与 decision 相互独立；有条目不等于已确认，更不等于实现义务。

          结构部分按 Semantic Model 的形状，以语义标识 表达 Element Declarations、Relationships、Element Kinds、Relationship Kinds；Relationship 使用 source、kind、target。纳入结构部分即表示用户已确认该对象及出现的字段，只保存已确认结构目标。未确认方案留在 pending 自由文本中，不要求先结构化，不引入第二套 identity，也不要求完整目标模型。Build 与 Change 形成共享格式，使用独立实例。

          - 只确认一个行为条件即可保存 accepted 条目，不要求先补全 hierarchy。
          - 待确认 Element parent 记入 pending 自由文本；用户确认后才纳入结构部分。
          - informative 实验依据不因实验成功成为 accepted normative 设计。

          采纳后约束项目或某次 Change 的要求 SHALL 用 `normative`，背景、理由及证据用 `informative`。在 `content` 中写清适用范围，同一条目可同时含本次演进与长期要求。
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
      - name: 保持标识稳定和内容最新
        body: |-
          Record SHALL 以文件名称作为唯一标识符，条目与结构对象保留各自的稳定语义标识。格式修复 SHALL 保留原有绑定、用户确认、决策状态与相关模型基准，不是重新确认或刷新基准；不可核实的内容由用户裁定。记录 SHALL 表达最新设计与决策状态，局部更新保留无关内容，不累积相互冲突的对话版本，不要求 revision history 或整体 readiness，不引入记录或条目修订号。

          重命名后使用新文件名，未变条目标识不变。获用户允许修订已采纳条目时保存最新内容，不并列保留冲突版本，也不通过降为 pending 绕过确认。
      - name: 保存相关 Semantic Model 基准快照
        body: |-
          记录 SHALL 保存相关 Semantic Model 的内容基准，以区分捕获时没有语义内容、已有语义内容及之后的相关变化。相关语义标识包括结构部分的对象及显式关联的 identity，SHALL NOT 以自然语言猜测完整依赖范围；CLI 比较能确定的上下文变化，其结果不是语义覆盖证明。

          - **首次 Build 或 Change 无 current Semantic Model**

            - 已初始化工作区内，首个 Change 或 Build 尚无 current Semantic Model
            - 基准记录为空，允许保存已确认设计；安全空目录的增减不构成语义变化。

          - **模型损坏不等于缺失**

            - current Semantic Model 存在但解析或校验失败
            - 返回错误，不以不存在的基准继续写入。

          - **上下文变化可见**

            - 记录捕获后关联的模型上下文发生变化
            - 报告变化与可用差异，消费者重查相关结论，不宣称自动判断语义冲突。
      - name: 仅作为形成来源与历史记录
        body: 记录 SHALL 为 Build 或 Propose 提供形成、修订与核对依据，不属于 Change Artifacts，也不替代遗漏的计划或规范。Change 的绑定记录可用于核对已确认结构，目标语义仅由 Semantic Model 与 Semantic Delta 决定。归档后的记录只作形成历史。Build 来源快照按原名和原始字节绑定审阅版本并进入 Build history，不进入 current Semantic Model。
      - name: 按 Change 绑定并归档
        body: |-
          Change-context Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定由 Propose 在开始处理目标 Change 时建立；Snack 不绑定 Record。绑定只确定归属，不表示接受或归档；绑定后 Record 仍是活动记录，Explore、Propose 可按确认规则继续更新，阶段切换不改变绑定或活动状态。除非用户明确授权通过 `record discard` 丢弃，绑定的 Record SHALL 保持活动直至其 Change 归档。丢弃会从活动集合移除该 Record，使其不再属于任何 Change，不形成归档副本。交付和放弃均随 Change 原样归档当时仍绑定且活动的 Record，不解绑或放回活动记录。Build Record 不绑定 Change；Build 将其原样复制为 Candidate 来源快照，活动 Record 仅在 Candidate 成功提升且其字节与已审快照完全一致时清理，提升失败或活动 Record 在复制后发生变化时保留。

          - **一个 Change 绑定两份记录**

            - Change C 先后绑定 r1 与 r2
            - 两份均属于 C；之后用户回到 Explore 修改 r1，r1 仍绑定 C 且保持活动。

          - **放弃时直接归档**

            - 绑定 r1 的 Change C 以 `--abandon` 归档
            - r1 随 C 原样归档，不再出现在活动记录中；之后重做需新建 Record。

          - **显式丢弃已绑定记录**

            - 用户明确授权丢弃已绑定的 r1，`record discard` 成功
            - r1 不再是活动记录或 C 的绑定记录；之后归档 C 不创建 r1 的归档副本。

          - **Build 复制后又修改**

            - Build 已复制 Record b 为 Candidate 来源快照，用户随后又修订 b
            - 提升成功后 b 与快照字节不同，b 保留为活动记录。
  element:decision-record-mechanism:
    declaration:
      identity: decision-record-mechanism
      kind: element
      parent: collaboration-structure
      title: Decision Record 机制
      definition: Decision Record 机制是在模型构建和项目演进中共同维护意图、决定、理由与适用范围的协作机制。它通过独立的 [Decision Record](element:decision-record) 传递确认依据。作出设计选择、划分模型层级及编写最终制品属于使用这些依据的活动。
    sections:
      - name: 确认即记录
        body: |-
          Explore 与 Propose 中的 Agent MAY 主动新增、维护待确认问题、假设和建议，明确标为 pending，避免遗忘后续提问。只有用户决定才能将设计标为 accepted 或 excluded，唯一例外是 Agent 已呈现的可推导默认值（共享决策分级第 2 类）：用户回复时未对其提出异议即可记为 accepted，条目内容 SHALL 标明它是 Agent 推导、用户未反对，SHALL NOT 写成用户确认。实验成功只构成事实依据，不代表用户采纳。已采纳或已排除内容的实质修改、删除、状态改变及已确认结构字段修改 SHALL 先获用户允许；不得先降为 pending 再自行改写。

          用户确认即授权记录该部分内容。Build、Explore、Propose SHALL 随确认通过 CLI 局部写入。Apply 取得的裁决交给 Propose 记录，同轮 Review 裁决统一处理，不再请求持久化确认，不在写入前展示完整拟保存内容。首次出现需保存的设计内容时可建立非空记录，空列表不构成确认内容免记的依据。写入后只报告本次写入的内容要点与决策状态变化；修改已确认内容须单独标出，不重贴未变化内容。无结果的成功更新以退出码确认，必要时显式请求差异；不要求 CLI 回传机械计数，不向用户播报这些计数。冲突先说明影响并由用户裁决，不默认以最新陈述覆盖先前确认。

          - 例如：已有 18 条，新增 1 条、修改 1 条后只报告新增与修改的内容要点，不重贴其余 17 条，也不播报“共 19 条”等机械计数。
          - Agent 推荐尚未获用户选择：可记 pending，不得记 accepted；实验验证推荐可行后仍不自动改为 accepted。
          - Agent 在回复中附依据呈现“同时只开一个验证窗口”的推导，用户回答同一回复中的另一个问题而未反对：可记 accepted，内容写明“Agent 推导、用户未反对”，不写“用户确认”；用户之后推翻时按新意见修订。
          - 用户新陈述与既有确认矛盾：先裁决，再按裁决局部更新。
      - name: 条目写入标准
        body: |-
          [Decision Record](element:decision-record) SHALL 让未参加对话的读者理解用户意图、决定、依据和每项决定的适用范围。待确认条目保留问题、假设或建议；重要的价值判断、方案取舍和实施约束随决定传递，保留条件、数值、例外、时序及原样正反例。用户明确要求保留的材料优先保存，不以 Agent 的重要性判断省略。理由与实验事实以 informative 保存，不升格为规范义务；已排除方案仅保留必要内容与理由。

          已确认的组件结构 SHALL 写入结构部分，未确认结构方案先以 pending 条目的自由文本表达，不提前结构化，不混入未确认字段。

          - 用户以“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行（缺少 C）”对齐规则：同时保留规则与例子原文，不能只记概括。
          - 用户确认新增 Element、parent 与 kind：写入结构部分；尚未确认的候选 parent 只记 pending。
          - 实验测得某方案可行：记录实验依据，方案是否采纳仍由用户决定。
      - name: 保持依赖设计一致
        body: |-
          Decision Record 变化时，使用方 SHALL 标识受影响的设计、Summary 与语义判断，要求消费者重载并重新检查；未受影响内容保持不变，不得复用已经失效的确认。

          - **记录修订使结论失效**

            - 一个已确认条件或结构位置被修订
            - 依赖旧条目的设计、Summary 与语义判断不再视为有效，重新核对后才能继续交接。
      - name: 在交接前落定记录决策
        body: |-
          Decision Record 机制 SHALL 在形成过程交接前落定恰好一个记录决策：已持久化记录、用户明确授予的豁免、或本次确认不含 normative 内容的声明。交接前 SHALL 对照确认对话检查各规范性确认均已记录或明确豁免；已有部分记录不覆盖后续遗漏的确认，缺失时先补录。存在 normative 确认而三者皆缺时 SHALL 停止交接。豁免 SHALL 由用户授予并将其理由记录于 Design Summary（Explore）或 `build.md`（Build）与 provenance。SHALL NOT 以静默跳过代替任何一态，SHALL NOT 为满足决策而创建空记录，并在后续新增 normative 确认时重新开启已豁免的决策。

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
      - name: 按写作规则编译细节
        body: |-
          消费者 SHALL 只把适用且已采纳的规范要求编成承诺。针对本次演进的目标、方案、实施和验证要求在 Change Plan 中完整表达；持续要求直接核对 Expected Semantic Model。Build 对照完整 Candidate。每项要求在所属位置保留确认的条件、数值、时序与例外。用于讨论的例子和确认的规范场景分开；持续有效的规范场景原样或等价具体地写成 `Key Examples` 中的示例。结构对象按标识编入相应目标，已有语义一致时无需差量。

          Propose 与 Build SHALL 直接对照适用的完整确认依据与实际成文结果。影响目标的 pending 问题先解决，不适用或无影响项说明理由；结构通过不代替语义核对，无需逐细节提交位置或摘录。
      - name: 载入记录时同步当前设计依据
        body: |-
          Build、Explore 与 Propose 的 Agent SHALL 经 CLI 操作 Record。首次接手、上下文丢失与交接前 SHALL 完整读取当前记录；已掌握且未发生相关变化的依据可以复用，普通局部补读 SHALL 按条目选择，不固定执行 show/status/check 三连。需要判断 drift、结构有效性或恢复失效结论时 SHALL 执行对应检查，不以减少调用跳过适用门禁。

          新对话首次完整载入，或缺少已展示且仍有效的基线时，Agent SHALL 以自然语言概述全部已确认内容与待决问题；不播报文件名、hash、成功状态或机械计数。同一对话的普通读取不重复展示全量基线；写入后只报告本次内容要点和决策状态变化，修改已确认内容单独标出。

          发现无效内容或相关 drift 时 SHALL 说明诊断并调和受影响结论，不复用失效依据。操作提示词 SHALL 不宣告允许 Agent 直接编辑文件或绕过 CLI。
      - name: Key Examples
        body: |-
          编译后的目标 SHALL 保留已确认场景、数值与结果。

          #### 具体标签不泛化

          记录确认“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行”，则验收区保留 A、C、ABC、ACD、AB 及各自结果，只写“一个事件覆盖全部当前标签，另一个只覆盖部分标签”不足以覆盖该场景。

          #### 默认上限不泛化

          记录确认每路候选上限 K 可配置、默认 32，则目标机制写明默认值 32，而不是“存在一个可配置上限”。

          #### 适用范围不同

          “本次改造不得引入新的第三方依赖”和“项目不得引入新的第三方依赖”都可为 accepted normative。前者落实到本次方案，后者须在目标模型中成立；后者已由当前模型完整表达时无需另写差量。
  element:decision-record-operations:
    declaration:
      identity: decision-record-operations
      kind: capability
      parent: deterministic-operations
      title: Decision Record Operations
      definition: Decision Record Operations 是管理决策记录的确定性 CLI 能力。它按文件名管理记录，支持完整与选择读取、局部更新、受控修复、结构与上下文校验及 Change 绑定；意图裁决、语义判断、正式归档与模型提升各有其责任方。
    sections:
      - name: Scope and Non-goals
        body: Record 操作 SHALL 以受管文件名管理 Change 和 Build 的独立非空记录，提供局部更新、确定性校验、绑定及受控格式修复，不作用户意图判断、语义覆盖、归档或提升。
      - name: Business Logic
        body: |-
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法且与目录中的名称完全一致（包括大小写）的文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          xirang record 的 create、list、show、status、check、update、rename、bind、repair 与 discard SHALL 使用 .xirang/records/ 内的文件名称作为记录唯一标识符，不再维护 explorationId 与 slug 的双重标识，也不引入记录修订号。CLI SHALL 保留格式化和结构化编辑能力；合法文件可由用户直接编写或编辑，读取时按当前内容校验，不依赖只有 CLI 才能更新的记录版本字段。CLI SHALL NOT 提供 consume、`record coverage` 或其兼容入口。Change 和 Build 均无需逐条提交原子细节的位置与摘录，不生成或核验 Record 覆盖文件、覆盖指纹或覆盖状态。

          Build 与 Change SHALL 使用独立的非空记录实例。条目 SHALL 显式包含 identity、nature、decision、content，结构只承载已确认目标；缺失状态不得默认 accepted，无法解析的格式须报错并保留文件，不自动迁移、删除或创建兼容副本。CLI SHALL 保留内部模型基准供 drift 检查，不将其作为普通命令回执。

          **相关范围。** 一份记录的相关上下文 SHALL 由记录显式声明的对象（`relatedIdentities` 与 `structure` 引用的对象）、这些对象的直接 parent 与所属 Kind，以及与这些对象直接相连的 Relationship 及其 Relationship Kind 组成，不沿 Relationship 继续向外递归。drift 判定只比较保存基准与当前模型在当前相关范围内的对象：范围内对象有变化为 `relevant`，阻止复用旧检查结论；范围内无变化而模型其他部分变化为 `unrelated`，照常报告但不阻塞；均无变化为 `none`。以较宽旧范围保存的基准中，当前范围以外的对象不参与 `relevant` 判定。

          CLI 对活动 Record 的写操作（包含归档移动与 Candidate 成功后的条件清理）SHALL 共用互斥保护，竞争操作不得覆盖已成功的绑定或修订；竞争无法取得写权限时报告冲突、保持现有记录。操作结束后释放锁失败 SHALL 单独报告清理警告，不替换成功结果或原操作失败诊断；未能清理的锁继续阻止新的 CLI 写操作，直到确认没有写入者后清理。并发保证只适用于 Xirang CLI 操作，不处理外部编辑器或其他非 CLI 进程并发原地写入。

          Record 命令 SHALL 遵循 CLI 的结果与诊断通道：查询返回所请求的数据，无必要结果且无诊断的成功操作默认静默，JSON 仅返回 `{"success":true}`。以下静默均指默认模式，JSON 将必要结果放入 `data`，诊断放入 `diagnostics`。普通输出 SHALL 不暴露内部内容指纹、重复摘要或完整 baseline。

          - list SHALL 返回以文件名为标识的索引，每项含 `context`（`build` 或 `change`）、`binding: {state, change?}`（`state` 为 `bound` 或 `unbound`，只有 `bound` 带 `change`）与按 decision 的条目计数 `entries: {accepted, excluded, pending}`；不返回条目正文或 baseline；空列表仍返回有效查询结果。文本每份记录一行，写明 context、绑定与条目计数。
          - create 在生成文件名时 SHALL 返回该名称；rename 的目标名称由调用方给出，成功无额外结果时静默。
          - show SHALL 返回请求范围的完整当前内容。
          - status SHALL 返回 `drift`（`none`、`unrelated` 或 `relevant`）、`blocking`（该漂移是否使 check 失败）与 `changed`：`changed.related` 列出相关范围内每个变化对象的 entity、identity（Relationship 为 `source`、`kind`、`target`）、`how`（`added`、`modified` 或 `removed`）及修改的字段；`changed.reached` 给出相关范围外变化对象的数量，`--reached` 时另列出这些对象。
          - check 是检查类命令：默认成功且无问题时静默；JSON 在 `data` 返回 `{filename, valid, checks}`，`checks` 分别给出 format、structure 与 drift 的结果；失败时非零退出，仍返回 `valid: false`、`checks` 与 `blockers`，不另加无信息的外层失败诊断。诊断以 `scope` 定位记录文件，`identity` 字段只用于模型对象。
          - update 默认成功静默；显式 --diff 返回本次差异。bind 与 discard 成功且无必要结果时静默。
          - 相关 drift SHALL 作为 check 的阻塞项报告，check 的相关门禁失败时非零退出；不回显整个记录。

          record update SHALL 接收本次变化：entries.upsert 的完整条目目标、entries.remove 的条目 identity、结构对象按语义 identity 的 upsert/withdraw 及 relatedIdentities 变化。未提及内容 SHALL 保持不变。结构 upsert SHALL 按字段合并：提供值替换，clear 中字段移除，未提供字段保留；parent: null 表示 Project Root。withdraw 表示撤回确认，removed: true 表示确认目标删除，两者不得混同。

          更新 SHALL 不要求 --source-version 或调用方记录修订号；CLI 校验当前输入、结构和上下文，Agent 按协议取得所需的用户确认与授权。默认模式成功且无诊断、没有显式请求结果时 SHALL 静默；--diff SHALL 返回本次条目和结构差异，不附整份记录或 baseline。

          record update --diff SHALL 返回确定性差异：条目按 identity 分为 added、modified（完整 before/after）、removed（完整旧内容）；nature 与 decision 的变化包含于相应内容。结构按语义 identity 分为 added、modified、withdrawn；modified 按字段区分已确认字段修改、新字段补充与字段清除，保留适用 before/after。

          --diff SHALL 同时提供相对当前模型的结构推导结果：新增、修改、删除或一致。record check --structure SHALL 按需提供这些结构比较，校验通过与失败时均提供；未请求时不提供。差异不代表自然语言冲突判断。

          create、update 与 check SHALL 对结构部分做确定性校验：Element Kind 与 Relationship Kind SHALL 存在于当前 Metamodel 或记录中未删除的 Kind；Element parent SHALL 解析到当前模型或记录中未删除的 Element，或按 Kind 规则为 Project Root；Relationship 两端 SHALL 解析到当前模型或记录中未删除的 Element；字段 SHALL 限于对应实体已声明的字段。已初始化工作区没有语义内容时，首次 Explore 可为首个 Change 创建、读取和更新 Decision Record，无须先 Build；与初始 Build 一样，结构引用只从记录自身解析。空基准可用于绑定；出现语义内容时须重判相关 drift，不能沿用旧依据。`record check` SHALL 同时报告格式、文件标识、显式上下文关联与模型变化，不推断自然语言冲突或完备性；相关上下文变化 SHALL 阻止复用旧检查结论。存在而损坏的模型 SHALL 报错。

          record show <filename> --entry <identity> SHALL 支持重复 --entry，返回文件名、`partial: true`、所选条目 identity 列表 `selected`、记录的条目总数 `totalEntries` 与每个所选条目的完整 identity、nature、decision、content，不附无关条目、完整 baseline 或内部指纹。未知条目 SHALL 报错，不静默省略；不提供 --entry 时 SHALL 返回完整当前设计条目、structure、context 与相关元信息，读取不修改文件。

          `xirang record bind <filename> --change "<name>"` SHALL 将一份 Change-context Record 绑定到显式指定的活动 Change，不从 cwd 猜测目标，也不读取或修改该 Change 的制品。一份 Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定 SHALL 只记录归属，保留其余文件字节（包含注释与换行），不复制、移动或归档 Record，不检查覆盖，Record 保持活动并可继续 update。成功且无必要结果时静默。

          **记录格式与模板。** 创建、完整读取和仅读取绑定信息时，以 [Decision Record](element:decision-record) 声明的文件类型为准。不将旧格式作为当前记录读取或自动转换。格式不符时，按 [CLI 的格式诊断规则](element:cli) 指出错误并保留原件。诊断对本次调用的影响由实际入口决定。模板由当前格式定义生成，按实际出错的输入选择：完整文件用 `record.md`，创建输入用 `record-create.yaml`，更新补丁用 `record-update.yaml`。经其他命令读取时，完整记录的错误仍指向完整文件模板。文本诊断给出模板路径，JSON 诊断的 `repair.templatePath` 指向同一文件。路径从实际安装位置解析，在 Windows、macOS 和 Linux 上均能直接定位对应模板。

          **格式修复。** 只对不能按当前格式读取的原记录提供 `xirang record repair <filename>`。格式失败时交付来源、原因、已有可靠位置、模板获取方式、简短修复提示及命令用法。此入口允许取得原件及其摘要，无法解码时可取得原始字节。通过 stdin 提交的候选由调用者保留。正常回执不附修复材料。Agent 按权限提交完整候选而非增量补丁。CLI SHALL 在共同写锁内核对自取得原文以来文件未变，验证文件标识、上下文、格式、非空、结构引用及可核实的绑定、原确认内容、决策和历史基准一致，校验通过才在同目录原子替换。修复不自动刷新基准或接受 drift，不绕过普通更新的确认授权。无法机械判定的原意由 Agent 对照原文与用户裁定核实。普通设计变动仍走 update。

          非空 pending 条目足以建档；条目与结构均空则拒绝。不以 .xirang/framing/ 发现记录或提供兼容别名。

          JSON 模式下，需要完整记录、补丁或修复输入时，SHALL 接受命令支持的文件或管道负载；没有可读负载且只连接交互终端时直接报告缺失，不等候人工填写，不创建或改写记录。

          对既有 Decision Record 的 `structure.elementKinds`，CLI SHALL 兼容读取并保留原 `contractFormat` 键值，新记录不写入。历史基准保留原始内容。比较上下文及确认结构时只忽略该退役字段，仍核对其他有效字段；其他未知结构字段仍按记录协议拒绝。
      - name: Edge Cases and Exception Handling
        body: 路径越界、名称不完全匹配、符号链接、未知操作、未知条目、无效结构、竞争或写入失败 SHALL 报错，不写目标或覆盖新内容。文件变化时据新内容重判；无法确定确认状态、绑定或历史基准时保留原件，交用户补足，不能以当前模型重建历史。未绑定可绑定，重复绑定同一 Change 幂等；另绑、非活动目标或 Build 绑定失败。合法记录仍可由用户编辑，Agent 仅用 CLI。改名保留内容标识与绑定，discard 后解除归属；绑定目标已失不阻止改名或丢弃。合法无模型可作空基准，损坏模型不可；锁清理失败的警告不取代操作结果。
      - name: Key Examples
        body: |-
          以下场景 SHALL 以 Decision Record Operations 的实际输入与结果判定。

          #### 保留绑定与历史

          绑定 C 的 r.md 中有 accepted 与 pending，基准为 M0，现模型 M1。格式损坏后完整候选恢复表达，仍绑定 C、状态不变且仍按 M0 判断变化；候选引用不存在的 Kind 时拒绝，文件不变。

          #### 陈旧候选

          读取坏文件后另一人改写同名记录，旧候选被拒绝；无法辨认原决定时不写 accepted，等待用户裁定。

          #### 跨平台隔离

          Windows、macOS、Linux 上同名大小写不符、受管祖先或文件为链接均不得跟随写入；合法 Windows 路径输出项目相对 POSIX 表示。

          #### 局部更新与绑定

          18 条中改一条再增一条，其他 17 条保持；D 仅补 definition 保留 parent、kind，--diff 表达补充。选择 A、C 只返回二者。首次绑定 C 成功，再绑定 C 不改内容，改绑 D 失败。

          #### 受管写入与额外诊断

          通过管道提交合法 update，无差异请求且无问题时 JSON 仅返回成功；显式 --diff 时 data 为本次差异。若成功写入后释放锁失败，保留成功与已有结果，诊断单独说明锁及安全处置。

          #### 保真与有效字段

          既有 Kind 结构含 `contractFormat`，读取、更新别的条目、绑定和校验成功，原值保留。仅此字段退役不报漂移；若 `contract` 也变化，仍报告真实漂移。Expected 与 Build Candidate 无此字段均不因此失败，其他确认字段冲突仍阻止通过。

          #### 相关范围与漂移

          记录 r.md 声明 `relatedIdentities: [a]`，a 的 parent 为 p，a 与 b 之间有一条 `consumes` 关系，b 与 c 之间另有一条关系。修改 a 的 definition 或 p 的 definition 时 `drift` 为 `relevant`、`blocking: true`，`changed.related` 列出该对象与 `definition` 字段；只修改 c 时为 `unrelated`、`blocking: false`，`changed.reached.count` 为 1，`record check` 通过。r.md 的旧基准按原先递归范围保存了 c，仍只按当前范围判定。

          #### 列表显式表达绑定

          r.md 绑定 C 且含 2 条 accepted、1 条 pending，s.md 未绑定。`record list --json` 中 r.md 为 `binding: {state: "bound", change: "C"}`、`entries: {accepted: 2, excluded: 0, pending: 1}`，s.md 为 `binding: {state: "unbound"}`。

          #### 读取的记录和提交的补丁格式不同

          已有记录的文件头是 `entity: confirmed-design-record`。在 Windows 上将 CLI 安装在含空格的目录中，运行 `xirang record show r.md` 或通过 Change 检查读取该文件头，均报告格式错误，原件不变。诊断给出的路径能打开该安装的 `record.md`，其中声明 `entity: decision-record`。即使提交了合法补丁，更新时读到上述错误的原件仍指向 `record.md`。若原记录合法而 `xirang record update r.md` 提交的补丁格式错误，则指向 `record-update.yaml`；`xirang record create new.md` 的创建输入格式错误则指向 `record-create.yaml`。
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
            - 使用 `xirang arch outline --definitions --definition-depth <n> --relationships --metamodel` 获取完整 Declaration、Relationships 和 Metamodel
            - 该输出不包含 Contract，普通探索不将其作为默认入口

          - **显式完整读取**

            - Agent 已确定需要判断某个 Element 的完整语义
            - `arch query <identity>` 返回完整 Declaration，`--contract` 额外返回该 identity 自有的完整 Contract
            - 不从 impact、outline、旧摘要或实现证据猜测缺失语义

          默认呈现 SHALL 交付下游操作需要的实际状态、选择范围与凭据；JSON 以 `data` 保留请求的业务结构，诊断按调用汇总。失败时能独立使用的部分按命令交付并标明缺口；整体读取失败不得拼成貌似有效的完整模型。
      - name: 原子提升 Candidate
        body: |-
          Candidate promotion SHALL 在用户确认精确版本后原子整体替换 current Semantic Model。

          - **Promotion 失败**

            - 原子替换无法完成
            - current Semantic Model 不进入部分提升状态
      - name: 在 Sync 前完整验证
        body: |-
          Delta sync SHALL 在应用前完整验证 Semantic Delta 与 Expected Semantic Model。

          - **Delta 无效**

            - Sync 准备阶段发现验证错误
            - current Semantic Model 保持不变

          current Semantic Model 没有语义内容时，首个 Change SHALL 从空基准验证全部 Entries 的合并目标。已有模型损坏不得使用该入口；目标无效或准备后语义内容变化或写入路径不安全时不交付。
      - name: 最小重写 Sync 单元
        body: |-
          Delta sync SHALL 只重写 Semantic Delta 实际影响的存储单元。

          - **Delta 只影响一个 Element**

            - Sync 应用该 Delta
            - 无关模型单元保持原字节不变
      - name: Sync 失败完整回滚
        body: CLI SHALL 在交付的同次调用中对模型写入与正式归档移动共同处理失败。正式移动失败时撤回本次模型写入并保留活动 Change。此保证不包括进程终止后的恢复。放弃只归档 Change 和绑定 Record，保持 current Semantic Model。正式归档成功后，原始工作区本次 Exchange 的独立移动或容量统计失败只产生警告。
      - name: 持久化验证证据
        body: Deterministic Operations SHALL 为委派建立本地上下文，核对工作区、实际提交与引用，按 Change 互斥、原子地保留实施基线与逐次委派的正式交付事实。查询区分形成缺口、任务进度、已交付文件和已导入记录。CLI 为 Agent 提供证据，不从评价或提交关系判定能否推进。
      - name: 序列化是 IR 的确定性函数
        body: 框架语义序列化 SHALL 是当前 IR 的确定性函数，相同 IR 产生相同语义输出。重写既有 Semantic Model 单元时还须独立保留该单元的[用户元数据](element:semantic-model)；语义指纹不替代写入所需的实际文件基准。
      - name: 固定 Frontmatter 键顺序
        body: |-
          模型序列化 SHALL 以固定键顺序输出 frontmatter。

          - **序列化 Markdown 单元**

            - 系统写入同类实体
            - frontmatter 字段顺序保持确定
      - name: 排序 Relationship Entries
        body: |-
          模型序列化 SHALL 按 `source`、`kind`、`target` 依次排序 Relationship entries。

          - **输入容器顺序不同**

            - IR 包含相同 Relationship 集合
            - 序列化列表顺序一致
      - name: 验证序列化往返属性
        body: |-
          测试层 SHALL 以属性测试验证 `parse(serialize(ir))` 与原 IR 相等，并覆盖转义、多行文本、空集合与缺省字段。

          - **序列化边界输入**

            - 属性测试生成有效边界 IR
            - 序列化后重新解析得到语义相等 IR
      - name: 规范化无权威顺序集合
        body: |-
          语义比较 SHALL 将 Elements、Relationships、Kinds 及 `parents`、`children`、`sourceKinds`、`targetKinds` 作为无序集合规范化后比较。

          - **仅集合排列变化**

            - 两个模型只在无权威顺序的排列上不同
            - diff 不报告语义变化
      - name: 保留 Contract 条目顺序
        body: |-
          Element Contract 内 Section 顺序 SHALL 保留并参与语义比较；Section 正文（包括示例）按原文比较。

          - **Section 顺序变化**

            - 同一 Contract 的 Sections 被重排
            - diff 报告语义变化
      - name: 规范化散文比较
        body: |-
          散文比较 SHALL 只规范化行尾与文件末尾空白后逐字比较。

          - **散文仅行尾不同**

            - 两份散文只存在行尾编码差异
            - diff 不报告语义变化
      - name: 排除非语义存储信息
        body: |-
          派生字段、文件路径与文件名 SHALL NOT 参与语义比较。

          - **单元只改变文件位置**

            - 实体内容与 identity 不变
            - diff 不报告语义变化
      - name: Comparison 不参与 Review Digest
        body: |-
          Candidate comparison availability 与 diff 输出 SHALL NOT 参与 review digest；digest SHALL 只绑定 Candidate 的审查内容。

          - **current Semantic Model 状态在 Candidate 不变时变化**

            - 相同 Candidate 针对不同 comparison availability 进行校验
            - Candidate review digest 保持不变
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
      - name: 拒绝 Legacy Declaration Summary
        body: |-
          Deterministic Operations SHALL 对当前 Semantic Model、Candidate 或活动 Change 中 Element Declaration 的 legacy `summary` 返回明确 error，SHALL NOT 将其作为 alias、fallback 或未知字段静默删除。

          - **Parser 遇到 Legacy Summary**

            - 当前输入的 `element-declaration` 包含 `summary`
            - 加载失败并指出应迁移为 `definition`
      - name: 隔离受控文件路径
        body: |-
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Archive 随 Change 移动绑定 Record 时 SHALL 遵循同一 containment 与 symlink 规则。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          - **Managed path 是 symlink**

            - 任一记录或 Build 快照路径是 symlink 或逃逸受控根目录
            - CLI 返回稳定路径错误，不跟随链接也不写入目标

          - **Windows 路径分隔符不同**

            - record 命令在 Windows project root 下构造 managed path
            - CLI 使用 Node.js path API 保持 `.xirang/records/` 与 Build 快照路径的 containment，并仅在 JSON presentation 中转换为 project-relative POSIX path
      - name: 通过 Show 与 List 呈现 Change 编译结果
        body: |-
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
      - name: 使用 Verb-first CLI 与 Element Contract 术语
        body: |-
          Deterministic Operations SHALL 仅通过顶层 verb-first commands 提供 Change 展示、列表与验证能力，并 SHALL 以 `contract` 作为 Element Contract 在 flags、type selectors、JSON discriminators、交互选项、completion 与 diagnostics 中的公开术语；CLI SHALL NOT 注册 deprecated `xirang change` command group，也 SHALL NOT 接受旧 `spec` forms 或 forwarding aliases。

          - **使用唯一 Change 操作入口**

            - 用户运行顶层 `xirang show <change>`、`xirang list` 或 `xirang check <change>`
            - CLI 提供对应有效能力，且 `xirang change ...` 不再是已注册 command group

          - **创建 Change 不受影响**

            - 用户运行 `xirang new change <name>`
            - CLI 继续通过 verb-first `new` group 创建 Change

          - **校验 Element Contract**

            - 用户需要校验 current Semantic Model 中的 Element Contract
            - 使用 `xirang arch check` 校验整个 current Semantic Model，诊断以 identity 指明所属 Element；`check --contracts` 与 `check <element> --type contract` 按未注册 option 非零退出

          - **拒绝旧公开形式**

            - 用户提供 `--specs`、`--type spec` 或 `xirang change ...`
            - CLI 将其视为未注册 option、type 或 command，而不静默转发到新形式
      - name: 返回记录校验与上下文变化
        body: |-
          Record validation SHALL 分别报告格式、文件标识、结构部分的 Kind / parent / Relationship 端点解析、显式上下文关联与模型变化的确定性诊断，不推断自然语言冲突或完备性。相关上下文变化 SHALL 阻止复用旧检查结论；意图判断由 Agent 完成并由用户裁决。已初始化工作区的首个 Change 和初始 Build 均可基于有效空模型，存在而损坏的模型必须报错。

          - **合法缺失与损坏分离**

            - 首个 Change 或首次 Build 没有 current Semantic Model，或已有模型损坏
            - 前者可创建合法记录，后者失败并保持源与目标不变。

          - **结构引用无法解析**

            - 结构对象的 kind、parent 或 Relationship 端点无法解析
            - 返回带对象与字段的稳定诊断，不写入。

          - **格式合法不等于意图完整**

            - 记录通过格式与结构校验但仍可能遗漏某个行为例外
            - CLI 只报告确定性有效性，不输出已完成语义覆盖的结论。
      - name: 提供稳定 Record JSON Contract
        body: Record JSON SHALL 以 `success` 表达本次调用结果，`data` 仅编码请求的数据或必要交付结果，警告与错误在同一对象的 `diagnostics` 中。无结果、无诊断的写操作成功仅返回 `{"success":true}`；`record check` 作为检查类命令在 JSON 中返回结论数据；失败非零退出。必要的创建文件名正常返回，普通回执不暴露内部来源或目标指纹；选择读取与完整读取各自保留所请求的全部内容。
      - name: 核对记录的已确认结构
        body: CLI SHALL 在顶层 Change 校验中将每份绑定 Record 的已确认结构与完整 Expected Semantic Model 比对，在 Candidate 校验中将 Build 来源快照的已确认结构与 Candidate 比对。只核对声明的对象和仍有语义的字段，兼容保留的旧格式元数据不参与比对，确认删除要求目标不存在。冲突须指出来源、对象和字段，阻止对应校验通过。无记录时跳过该项。自然语言的落实由 Agent 判断。核对为只读操作，不写证明文件或维护覆盖状态。绑定清单与 `record status` 的上下文变化判断独立可用。
      - name: 区分初始化来源与 current Semantic Model Comparison
        body: |-
          Candidate validation SHALL 将 `candidate.yaml.baseline` 的初始化来源与当前 Semantic Model 的 comparison availability 分别表达。

          - **Clean Candidate 面对现有 current Semantic Model**

            - Candidate 从 clean 初始化且当前 Semantic Model 存在
            - validation 仍以当前 Semantic Model 作为 comparison baseline
      - name: current Semantic Model 存在时生成 Promotion Diff
        body: "已初始化工作区的当前 Semantic Model 可安全读取且有效（包括没有语义对象）、调用方请求 Candidate comparison 详情时，Candidate validation SHALL 返回 comparison.baseline: current、comparison.diff: available、current Semantic Model fingerprint 与从 current Semantic Model 到 Candidate 的真实 semantic diff。diff entries SHALL 完整表达 promotion 的 ADDED、MODIFIED 与 REMOVED 语义；未请求详情时不回传该比较内容。"
      - name: 以 check 校验 Change、以 expected 呈现改动
        body: |-
          `xirang check <change>` SHALL 完整执行只读 Change 校验。默认模式只报告问题，成功且无问题时静默；JSON 在 `data` 返回 `{change, valid, checks}`，`checks` 分别给出 delta、target、tasks、records 各项结果，批量包含已校验、通过和失败数，未识别对象不计入。`check` 不呈现改动，不创建展示文件。

          Change 的对象级改动 SHALL 由 `xirang expected <change>` 呈现：改动索引 `objects` 及对象级 `counts`。系统 SHALL 使用同一 Change compiler 取得校验与改动，不注册独立 diff 命令，也不将改动列表持久化为 Change artifact。`xirang expected` 是期望状态投影命令而非 diff 命令，只在所投影对象的改动部分以 diff 呈现。改动为空也是有效查询结果。
      - name: 以实体标识输出差异
        body: |-
          差异输出 SHALL 以 entity type 与 identity 为键，SHALL NOT 携带存储分区信息。

          - **输出模型差异**

            - CLI 报告变化实体
            - 使用 entity type 与 identity 定位条目
      - name: 管理 Decision Record 生命周期
        body: |-
          record SHALL 通过文件名称管理非空 Decision Record，Build 与 Change 各用独立实例，保留完整/选择读取、CLI 局部更新和内部模型基准。不使用 explorationId/slug 双标识，不引入记录修订号，不要求调用方提供 sourceVersion。条目显式区分 nature 与 decision，结构只承载已确认目标，缺失状态不得默认确认。Change-context Record SHALL 可经 bind 绑定到唯一活动 Change，一个 Change 可绑定多份；除非用户明确授权 `record discard`，绑定 Record 保持活动；Archive 随 Change 归档 当时仍活动且绑定的 Record。经授权丢弃的 Record 不随 Change 归档。CLI SHALL NOT 提供 consume 操作。

          更新保留未提及内容与结构字段合并语义；默认成功静默，显式 --diff 返回本次差异。show 按请求返回完整内容，不回显内部 hash 或 baseline。实现 SHALL 支持用户直接编辑合法记录；Agent 工作台仍 SHALL 要求通过 CLI 操作，不提示绕过 CLI。格式失败时 SHALL 给出来源、原因、已有的可靠位置、简短提示、模板获取方式和修复用法。Agent 可通过受控入口读取损坏的持久化原件并提供完整候选。CLI 在原件未变、格式与结构有效且绑定、确认、决策及历史基准得到保护时才原子替换；失败保持原件。CLI 校验格式与确定性关系，不代用户确认设计。
  element:project-tooling-configuration:
    declaration:
      identity: project-tooling-configuration
      kind: capability
      parent: cli
      title: Project and Tooling Configuration
      definition: Project and Tooling Configuration 是 CLI 中建立和维护息壤项目及其工具环境的能力。它通过相应 CLI commands 初始化和更新息壤工作区，读取和管理项目配置，选择、安装、刷新与同步 Agent 工具集成，并维护息壤托管的 Agent 工作台及其 instructions、templates 与 references。
    sections:
      - name: Scope and Non-goals
        body: Project and Tooling Configuration SHALL 建立和维护工作区、配置及所选 Agent 工具集成，交付包含完整公共指导、阶段入口及所需专项指导的 Agent 工作台。它负责配置与交付的一致性，需要用户裁决的设计事项由用户决定，Candidate 语义编写及项目实现由 Agent 与受其委派的 Subagent 按各自职责和授权承担。
      - name: Business Logic
        body: |-
          系统 SHALL 通过 setup 建立新工作区并保留已有用户内容，不索取 Project Definition，不创建任何模型种子；current Semantic Model 由后续 Build 或首个 Change 建立。所选工具获得 common、六个阶段 skills、支持的 Subagent 制品及共享 references。

          Agent 工作台 SHALL 支持 common 的自然语言阶段入口与直接阶段入口。补齐缺少公共指导时保留已选阶段，不循环加载；公共基础、阶段流程、专项规则各有唯一来源，按需加载并在同项目有效上下文中复用。复用不取消模型、Record、配置、Git 或 Quality 状态检查。

          语义写作、Decision Record 和默认结构分解指导 SHALL 由框架单一来源交付，Build/Explore/Propose/Snack 按工作触发读取，不运行时依赖用户级 problem-framing skill。受管新增/更新/删除按明确名单定位，保留用户方法、skill 和未登记内容。物理路径通过平台 API 定位，Windows、macOS、Linux 等价。

          项目配置 SHALL 承载当前项目基础设置和作用域明确的偏好，AGENTS.md 承载普遍约定，全局工具设置单独管理。setup/help/config/YAML 使配置可发现；config project 返回有效值，config check 只读详细解释有效性、来源、范围与诊断；字段定义、说明和默认值一致。common 取得 context，修改协议按需加载，授权修改后重读验证，不自动保存模型建议。

          architecture.outline.definitionDepth SHALL 为非负整数，默认 2，共享默认值用于 setup、有效数据和 outline；显式 Definition projection 使用该默认，--definition-depth 仅覆盖当前调用，不裁剪层级树。

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          公共、阶段与 Subagent 制品 SHALL 按 hook 表交付各点的附加指导：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，各阶段与 Subagent 只取得自身点的内容，与共同 context 分离。没有内容时采用内置指导，Subagent 不继承阶段内容；hook 内容不自动形成模型内容，已确认设计正常交接。配置说明、查询、校验、生成面与 `.xirang/hooks.md` 使用同一张 hook 表。

          项目和工具配置命令 SHALL 在默认模式交付必要结果与可行动的诊断，在 JSON 模式一次交付且不交互。必要的工具选择、迁移或重置确认未满足时不得代选或实施待确认操作。项目配置错误及对应警告直接引导 Agent 询问用户尚未决定的处理方式。
      - name: Edge Cases and Exception Handling
        body: |-
          配置缺失/损坏时 SHALL 由用户或经授权的 Agent 处理，查询/check/update 不恢复。不兼容内容原样保留并明确诊断。

          非法 definitionDepth 的普通读取 SHALL 告警并回退 2，check 报错误；其他合法配置可用。指导不可用、状态已变或正文丢失时须重新取得，不能用静态复用绕过适用门禁。受管同步只更新明确对象，不覆盖用户专用指导。
      - name: Key Examples
        body: |-
          #### 项目与工具建立

          用户只选择工具即可建立配置和对应的 Agent 工作台，不产生 current Semantic Model，所有公共/阶段入口可达。

          #### 自然语言与直接入口

          只加载 common 后说“探索一下这个需求”时进入 Explore；直接加载 Explore 时补齐 common，已选阶段不变。

          #### 默认深度与覆盖

          配置 definitionDepth 为 4 时有效查询和未被参数覆盖的 Definitions 使用 4；缺失默认 2，非法值普通读取回退 2 且 check 报错，命令覆盖不改配置。

          #### 内容保护

          已有配置含自定义方法、注释和排版，刷新 Agent 工作台不改原文件，不能解析时同样保留。

          #### 跨平台受管交付

          Windows、macOS、Linux 同步后，语义写作/Decision Record/default refinement 引用指向可读同版本指导，用户文件不被覆盖。

          #### 阶段指导贯通

          项目关闭所有扩展，只配置 hooks["explore.before"]：update 后Explore 与 Apply 入口各有自己的读取指令，Apply 读取结果为空且不沿用 Explore 内容，配置查询与 check 显示正确作用范围。
  element:proposal-document:
    declaration:
      identity: proposal-document
      kind: element
      parent: change-plan
      title: Proposal Document
      definition: Proposal 是说明一次演进的价值、目标、边界及影响的计划文档，是用户判断是否符合意图、实施与审查识别改进目标的依据。
    sections:
      - name: Proposal 说明动机与范围
        body: |-
          `proposal.md` SHALL 让未参与讨论的用户仅阅读本文件即可判断提议是否符合其意图。

          - `## Why`：说明问题或机会，以及预期收益、为何选择该范围的重要取舍。
          - `## What Changes`：为每项改进提供可直接引用的清晰名称和预期成果，界定范围与重要排除项，用 **BREAKING** 标识破坏性变化。
          - `## Impact`：说明谁或什么受影响、影响如何。

          具体解决方案由 Design 承载，模型对象的实际变化由 Delta 表达。
  element:tasks-document:
    declaration:
      identity: tasks-document
      kind: element
      parent: change-plan
      title: Tasks Document
      definition: Tasks 是 Change Plan 中组织实施目标、完成依据与验证方向，跟踪工作、修正及处置的任务文档。实施目标是取得或验证成果所需的工作，区别于 Proposal 界定的改进目标，也区别于已取得的证据。
    sections:
      - name: Tasks 安排执行与验证
        body: |-
          每个完整 Change SHALL 有 `tasks.md`。从 Proposal 的改进目标出发，结合 Design 与适用目标模型确定尚需实施或独立验证的工作。实施目标可支撑多项改进，同一改进也可由多项目标完成。Delta 为空不表示没有工作，已有差量也不必然要求改实现。

          每个实施目标 SHALL 说明可核验结果，以下引用可组合且可重复，合计至少一条：

          - `Proposal: <改进目标名称>`
          - `Design: <方案、决定或约束>`
          - ``Contract: `<identity>` / Section "<title>"``

          引用须能定位实际交付的内容。每个实施目标另有且仅有一条 `Verify:`，指明如何判断该目标完成。按目标范围说明如何核实规定要求或预期使用效果，必要时兼顾两者，涵盖相应的组合效果、迁移或保持条件；引用已有判据，不重复或改写所引要求。没有合适的引用时先核实工作必要性及相应制品有无遗漏。Propose 不预排具体实施文件、测试操作、命令或普通技术次序。
      - name: 任务粒度对齐规范容器
        body: |-
          每个需要实施的 ADDED、MODIFIED 或 REMOVED Section SHALL 由实际交付它的未跳过目标以 Contract 引用。整 Element 移除需要实施且原有 Contract 时，至少引用一项 当前 Semantic Model 中的 Section。计划引用、修正、子项和跳过历史均不抵充该覆盖。一个目标可同时交付多个 Section；纯语义整理无需虚构工作。移除行为时 Verify 须说明如何确认该行为不再出现；责任迁移要核实保留的能力。

          Agent SHALL 核对遗漏，即使无实施目标或没有覆盖警告。覆盖计数不证明实施完成。
      - name: Checks 按可观察行为组织
        body: |-
          Propose SHALL 只起草目标级任务；修订时保留适用的修正、细化及用户处置，无实施目标时保留明确声明，不为修正补造 Goals。Apply 直接解决简单问题；需持续跟踪、跨步骤或可能跨会话的修正写入 Required Corrections。同一机制的多项发现可合并为一项修正。Apply 可在普通目标或修正任务下增加一层子任务，以跟踪值得单列的实施或验证工作，不写执行日志。可以提及说明工作必需的文件、命令和验证动作。不要求细化、穷举或补录其他已完成工作；需再细分时拆为原父下的同级子项，不提升为新目标。

          完成须有实现和适用验证证据，不能从子项全部处置反推。Apply 按当前行为选择复用、修改、新增、删除或一次性验证，测试边界取决于风险而非条款数；不新增逐项测试日志。Reviewer 按可复现证据独立判断，不信任勾选或摘要。
      - name: 任务与处置
        body: |-
          任务文件 SHALL 以 `## Goals` 及至少一项 `G<n>` 开始，无实施目标则以 `## Goals: none` 代替，二者互斥。任一布局后可接一个非空的 `## Required Corrections`，含至少一项 `R<n>`。两组顶层行均为 Markdown 复选框、组内唯一编号、冒号及非空具体描述，分别使用 `G<n>` 和 `R<n>`，n 为组内唯一的十进制数字编号，不允许前导零；两组可各自使用同一数字。修正的交付对象引用与单条 Verify 各自可选，提供时沿用目标的字段格式；缺少字段也须验证。修正不使用对象分类标签，单项可涉及实现和制品，不改变阶段写入权限。子项为父项下缩进的复选框和非空描述，无须编号或重复父项字段。

          任务与字段 SHALL 按 Markdown 列表节点和源码区间识别。只在实际列表项及普通正文中检查结构标记；正文中缩进错误的复选框、Proposal、Design、Contract、Verify 或 Skip 不得混入描述、验证内容或跳过原因。代码或注释内部的标记不产生任务、字段或缩进错误。

          [ ] 为待处理，[x] 为完成，[-] 仅适用于用户明确取消的工作，保留任务并在其下以 Skip: 记录非空简短原因。单独跳过子项也须有自身原因。取消整个父项时保留已完成子项，将待办子项同步标为 [-]，随父取消者继承父级原因；已做实现是否保留按调整后的目标判断。父项 [x] 或 [-] 时不得有待办子项；子项全部处置而父项仍待办合法。跳过不表示通过。若跳过会使改进或约束不能满足，须解决与用户意图的冲突，按裁决经 Propose 修订 Change；仅跳过不改变目标的验证或工具步骤时记录原因，仍按适用证据判断完成。

          跳过的任务保留原有各类引用、Verify 和 Skip 原因，字段格式及必填性不变。其引用仅用于追溯，不要求对应 Section 仍在当前或目标模型中，也不计入目标覆盖。待办和已完成项的 Contract 引用须能定位到当前或目标模型的 Section。单独跳过子项不改变父项引用的适用规则。
      - name: Key Examples
        body: |-
          两类任务 SHALL 适用以下处置。

          #### 数字编号与示例边界

          G1 和 R1 可并存，G01、R01 即使单独出现也不合法，同组重复 G1 或 R1 均不合法。跨行代码或 HTML 注释中的 `- [ ] 示例` 后接普通说明仍不产生待办或报错。空 Skip 后的 Verify 若过度缩进而被 Markdown 并入同一段落，不能当作原因通过校验。

          #### 整项跳过

          `- [-] G3: 执行 Windows CI 验证` 保留目标引用和 Verify，另附 `- Skip: 用户确认本次无需 Windows CI` 时合法；删掉原因则非法。

          #### 仅取消一次验证

          跨平台迁移 G1 下只列 `- [-] 执行 Windows CI 验证` 和 `Skip: 用户确认本次无需 Windows CI。`，无需补列 Linux 和实施工作。有充分其他证据时 G1 可为 [x]，否则仍 [ ]；不得宣称 Windows 验证通过或取消平台支持。

          #### 子项不是进度证明

          R1 的“检查其他迁移入口”拆为同级“检查导入入口”[x]、“检查恢复入口”[ ] 时 R1 仍待办；后者完成也不自动关闭 R1。

          #### 父目标取消

          G2 提供配置导出能力：实现配置序列化已完成，实现文件导出、验证导出结果待办。用户取消 G2，父项 [-] 附“用户决定本次不再提供配置导出能力。”，三项为 [x]、[-]、[-]，后两者不重复原因；任一仍 [ ] 均非法。Propose 从目标中撤掉尚未实现的配置导出承诺。若 G2 原本只引用本次拟新增的「配置导出」Section，该 Section 在 current Semantic Model 与修订后的目标中均不存在，保留原引用、Verify 和原因的 G2 仍合法。

          #### 修正跨对象

          `- [ ] R1: 统一配置迁移对空值的处理行为` 可同时涉及代码与制品。“修复配置迁移时特殊字符丢失的问题”可不附 Contract 或 Verify；缺一或两者皆缺均不免除实际验证。

          #### 已有实现只有修正待跟踪

          已完成的实现声明 `## Goals: none`。Review 后跟踪 R1「修正导出逻辑并验证其他共用入口」、R2「处理配置迁移中的数据丢失问题」，追加修正组，二者可分别细化、验证或由用户明确跳过。删去无目标声明只留修正不合法。

          #### 重构不改变模型

          四个入口原本都正确。G1 引用 Proposal「消除重复判定」与 Design「共享版本检测机制」，Verify 同时核实四处共用一套判定和原行为不变。只证明原 Contract 仍满足不足以完成 G1。

          #### 真正没有目标

          仅纠正模型概念且实现无须跟进时，`## Goals: none` 可为全部内容。若另有独立验证尚需完成，则列出相应目标。
      - name: 按可验证的实施目标组织工作
        body: |-
          `tasks.md` 的每个目标 SHALL 有可理解的完成边界和验证方向；多个实现面共同交付同一目标时 SHALL 作为一个目标呈现，不按文件、组件、Section 或示例数量机械拆分。任务仅在用户明确要求先后次序时 SHALL 按该顺序排列；该要求 SHALL 同时出现在 `proposal.md` 或 `design.md` 至少一处，若同时约束演进完成后持续成立的行为或数据状态，也 SHALL 进入相应 Contract。通常的技术实施顺序和依赖 SHALL 由 Apply 决定，不因任务排列被误认为用户要求。

          - **行为横跨多个实现面**
            - 同一目标需要 CLI、提示词、生成面及测试共同完成
            - tasks SHALL 将其作为一个目标；Apply 负责形成可验证的实施闭环

          - **用户明确要求先后次序**
            - 目标 A 须先于目标 B
            - tasks SHALL 将 A 排在 B 前面，Apply SHALL 遵守该约束

          - **无指定次序**
            - tasks 列出多个目标而用户未要求顺序
            - Apply MAY 根据代码和测试现状安排实施顺序
  element:workspace-init:
    declaration:
      identity: workspace-init
      kind: capability
      parent: workspace-init-update
      title: Workspace Init
      definition: Workspace Init 是 setup 建立或扩展息壤工作区的能力。它建立项目配置、活动与归档空间、本地 Exchange、references 和所选工具的 Agent 工作台，支持交互、非交互及跨平台安装。首次建模由后续 Build 或 Change 完成。
    sections:
      - name: Scope and Non-goals
        body: Workspace Init SHALL 通过 setup 创建可用工作区骨架、带说明的项目配置及所选工具的 Agent 工作台，并保留已有用户内容。安装成功只表示工作区就绪；setup 不收集项目定义，也不创建 current Semantic Model。
      - name: Business Logic
        body: |-
          新工作区 SHALL 建立项目配置、changes、changes/archive、references、内置扩展目录 `.xirang/extensions/git/`、由 hook 表生成的 `.xirang/hooks.md` 及所选工具的 Agent 工作台，不创建 `.xirang/model/`。交互和非交互安装都不询问或要求 Project Definition，不生成 `project.root` 或其他根、占位契约或任何 Kind，包括 `project`、`element`、`perspective`。首次项目语义由后续 Build 或 Change 写入。

          新安装和对已有工作区运行 setup 时 SHALL 建立 `.xirang/exchange/`，使该目录及其历史在本地保留并由 Git 忽略。已有资料和用户的忽略规则保持有效。

          setup SHALL 为显式选择的工具交付 common、六个阶段 skills 和适用 Subagent/共享 references。Project Build 使用 xirang-build，调用指导由工具适配按需提供，不在无必要结果的回执中重复整套 onboarding。所有路径使用平台 API，非交互场景要求显式合法 --tools。

          setup SHALL 按显式选择先核对共享登记及目标祖先目录，再做可能创建路径的权限探测。项目共享指导按批次交付一次；无工具时仅交付公共指导。显式选择的工具须完整交付适用入口。

          setup SHALL 创建带完整字段说明、功能性默认值和可选注释示例的项目配置，无 configVersion，definitionDepth 为 2，decomposition 为 .xirang/references/model/decomposition.md，extensions 为 [git]，git.isolation 为 ask；可选项不为介绍而启用。仅 setup 创建项目配置，其他命令不恢复缺失或损坏文件。

          已有工作区 SHALL 保留模型、配置及用户内容；有 .yml 时沿用，不另造 .yaml。保留用户明确 decomposition（包括 c4 或自定义路径），只在用户明确选择工具后刷新受管 Agent 工作台，不把重跑 setup 当隐式配置迁移。

          完成后 SHALL 给出简短配置引导：实际位置、文档语言、项目背景与 hooks、已启用扩展、分解指导、实现隔离、Git 合并策略与归档后分支保留、提交说明指导，以及 config/config project/config check 入口。项目不是 Git 仓库时 SHALL 提示 Apply、Quality 与交付归档需要 Git，安装照常完成。可用英文；必要引导、警告与错误默认写 stderr，无其他请求结果时默认 stdout 为空。JSON 模式在 `diagnostics` 中交付这些信息，不发起工具选择，不输出泛化成功装饰或全部生成路径。
      - name: Edge Cases and Exception Handling
        body: |-
          `setup` 不接受 `--force` 或 `--yes`；传入任一选项时，在写入工作区前按未知选项非零退出。

          非法或缺少必需的非交互 tools 选择 SHALL 给出可操作诊断，不能猜测安装对象。已有模型与用户文件不因初始化被覆盖；配置文件存在时保留原内容，损坏文件交由用户或经授权的 Agent 处理。`--project-definition` 不是可接受的安装参数；显式传入时 SHALL 在任何工作区写入前非零退出，提示移除参数即可安装、项目定义留给 Build 或 Change，不忽略输入继续安装或声称定义已保存。路径分隔符不改变这些边界。发现需要迁移的非活动 workspace 时遵循明确名单和用户确认边界，不未经确认删除或部分移动。

          登记冲突或共享目录祖先为链接时 SHALL 在写入前拒绝。用户对象挡住必需入口时，保留对象并报告未能完整安装的工具和路径；不得用其他工具的成功代替。
      - name: Key Examples
        body: |-
          #### 新项目骨架

          用户尚未确定如何表达项目，选择工具但未提供项目定义：完成安装，配置、changes/archive、references 和 Agent 工作台可用，`.xirang/model/` 不存在。用户即使已有定义，setup 也不是写入它的入口。

          #### 新配置与发现入口

          新 YAML 无 configVersion，含 definitionDepth 2、默认分解文件 .xirang/references/model/decomposition.md、extensions [git]、git.isolation ask 及完整说明，可选内容（含 hooks 与 git.commitGuide）为注释示例；`.xirang/extensions/git/` 与 `.xirang/hooks.md` 存在；完成提示含实际路径、代表性能力和三个配置入口。

          #### 保留已有配置

          已有 .yml 及 decomposition: c4 或 .pi/skills/xirang-project-decomposition/SKILL.md：原样保留，不另造 .yaml、不覆盖为默认方法。

          #### 工具选择与调用

          合法非交互 --tools 交付固定六阶段和 common，Build invocation 使用工具适配的 xirang-build；非法值有可操作错误。

          #### 跨平台及输出通道

          Windows、macOS、Linux 获得等价逻辑骨架与默认值。必要配置引导默认进入 stderr，无请求数据时 stdout 空；JSON 以成功对象和诊断交付，不混入成功装饰。TTY 上 `setup --json` 缺少必需的 --tools 时不选择、不安装，非零退出。

          #### 旧脚本携带项目定义

          在新项目或已有项目中显式传 `--project-definition`：退出码非零，提示移除参数并在 Build 或 Change 中定义项目；不创建工作区，也不修改已有模型、配置或工具文件。

          #### 本地交接资料不随 Git 提交

          对已存在工作区的 Windows、macOS 或 Linux 项目运行 setup，在 Exchange 中写入 `demo/1/context.json` 和本地归档资料。Git 均忽略这两处资料，再次 setup 保留原件和用户的忽略规则。

          #### 嵌套目标受阻

          对尚不存在的多层项目目标，登记中同名 reference 来自两个来源，setup 指出冲突且不因权限探测创建父目录。已有项目的共享分组目录是链接时拒绝写入，链接与指向内容不变。
  element:workspace-init-update:
    declaration:
      identity: workspace-init-update
      kind: capability
      parent: project-tooling-configuration
      title: 工作区初始化与更新
      definition: 工作区初始化与更新是 CLI 中初始化和更新息壤工作区的能力。它通过 `xirang setup` 与 `xirang update` 创建或保留 `.xirang` durable workspace、安装固定 Agent workflow 集合、刷新受管 Agent 工作台，并维护配置默认值与退役 workspace 的迁移。
    sections:
      - name: Scope and Non-goals
        body: 工作区初始化与更新 SHALL 建立并维护 durable workspace、项目配置及所选工具的受管 Agent 工作台，区分首次创建和已有工作区维护。它不从项目证据推断 Candidate 语义，也不将初始化声明为 Project Build 完成。
      - name: Business Logic
        body: |-
          setup SHALL 创建或保留 .xirang durable core、changes、references 和项目配置；在原始工作区建立 Git 忽略的本地 Exchange，保留已有资料。新配置含现行默认值及字段说明。首次安装不要求项目定义，不创建 current Semantic Model；已有模型、配置和用户内容保持，用户明确选择工具后刷新对应的 Agent 工作台。

          setup/update SHALL 交付固定六阶段 skills：propose、explore、apply、archive、build、snack，连同 common、适用 Subagent 及 references。工具检测和适配以显式元数据与受管 skills 为依据。非交互 setup 使用明确 supported --tools；跨平台操作使用路径 API。

          同一次 setup 或 update SHALL 按项目统一规划、校验并同步一份适用的共享指导，无工具时提供公共部分，有工具时完整交付；各工具分别刷新自己的 Agent 工作台。后续调用依据当前内容重新判断，普通更新能恢复缺失与同版本漂移。

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          受管 Agent 工作台按当前模板同步，默认将必要数据写 stdout，具体警告、错误和必要生效引导写 stderr，无结果和诊断的成功操作静默。JSON 模式不交互，以单个对象交付结果与诊断，缺少工具选择或必要确认时明确失败，不执行相应安装或迁移。受管清理按明确名单与所有权依据保留用户内容。对明确支持迁移的非活动 workspace，用户确认后完整移动到 .xirang/history/legacy-<timestamp>/ 并以 manifest 记录原始相对路径，运行时使用当前活动路径。
      - name: Edge Cases and Exception Handling
        body: |-
          无工作区的 update SHALL 失败并指引 setup，不创建部分 workspace。非交互 setup 缺少合法 tools 选择时报告可操作错误。项目配置缺失、损坏或不兼容时诊断，不自动恢复。用户拒绝非活动 workspace 迁移时 setup/update 失败，不删除或部分移动该目录。文件权限/写入错误须定位路径；用户文件不因名字相同而成为清理对象。

          登记冲突 SHALL 在写入前报告。共享交付受阻不得继续依赖它的刷新；逐工具失败须区分实际成功与失败，不能提前清理仍需保留的旧指导。解除阻碍后重跑可补齐受管内容。
      - name: Key Examples
        body: |-
          #### 首次与已有项目

          新项目 setup 创建配置、changes/references 和所选工具的 Agent 工作台，不创建 current Semantic Model；已有项目再次 setup 保留模型及用户配置，不推断项目 Elements 或 Contracts。

          #### 非交互与跨平台

          无 prompts 环境显式传 supported --tools 可完成初始化；无效工具值失败。Windows/POSIX 的逻辑目录与生成内容一致。

          #### 重复刷新

          含旧规则的 .yml 在重复 update 后字节不变，不生成 .yaml，不自动转换旧规则。

          #### 缺失配置与重复更新

          删除配置后 update 不创建文件；已有配置成功更新后再次 update 无重复清理或无意义成功回执。

          #### 非活动工作区确认

          支持迁移的 workspace 在用户确认后完整进入 history 且 manifest 记录原路径；用户拒绝时命令失败、原目录完整不变。
  element:workspace-update:
    declaration:
      identity: workspace-update
      kind: capability
      parent: workspace-init-update
      title: Workspace Update
      definition: Workspace Update 是 xirang update 对现有息壤工作区的维护能力。它刷新已配置工具的受管 Agent 工作台、保留已有项目配置并报告陈旧内容清理，处理固定工作流集合和受管历史；它不创建或修理缺失、损坏的项目配置，也不承担用户语义判断。
    sections:
      - name: Scope and Non-goals
        body: Workspace Update SHALL 维护已有工作区中受管 Agent 工作台，保留既有项目配置及用户内容并报告实际变化。它不创建缺失工作区或项目配置，不修复损坏配置，不改写根级 AGENTS stub。
      - name: Business Logic
        body: |-
          update SHALL 在已有工作区内维护受管 Agent 工作台，并按确认和所有权边界处理非活动内容。

          #### Agent 工作台维护

          update SHALL 要求 .xirang workspace，根据全局工具设置、显式元数据和已生成 skills 识别配置工具，为其刷新 common、固定六阶段及适用角色/references，并刷新静态 `.xirang/hooks.md`。update 不安装、刷新或验证扩展；Agent 工作台中的读取指令按框架登记位置固定生成，不取决于扩展的当前状态。精确 skill 集合为 xirang-propose、xirang-explore、xirang-apply-change、xirang-archive-change、xirang-build、xirang-snack，不使用全局 workflow-selection 设置选择子集。

          Agent 工作台 SHALL 由共享生成流程按当前模板同步；不属于固定集合的受管技能仅按明确清理名单及所有权依据处理，保留用户 skills。全局 profile、workflows、delivery 输入按明确名单清理保存，按所选模式报告实际字段。全局字段清理不承担缺失/损坏项目文件恢复。

          update SHALL 每次独立核对项目共享指导并按项目同步一次。普通更新对各已配置工具按登记逐文件核对 skill 和角色制品，只写缺失、版本或内容不符的受管文件。同一工具内已同步的文件不重写，无需其写权限。`--force` 刷新所有已配置工具的全部适用受管文件。工具所需发布完成且有文件写入时提示重启，后续清理失败仍保留提示；必要写入失败不将该工具报为已就绪。仅剩受管 common 时仍能识别并补齐 Agent 工作台；仅有同名用户对象不构成配置，也不触发反复刷新。没有工具时只同步公共指导。

          即使没有正文漂移，仍按已登记对象及所有权完成适用清理。工具本地清理以该工具交付状态为准。仅对已配置工具按显式历史路径清理工作流残留，历史目录与当前目录分别定位。批次中有工具交付失败时，不启动依赖整批成功的历史工作流及旧共享指导清理。

          工具已有 command 文件但无 skills 时，不据此认定已配置，不刷新或删除那些 command 文件。发现支持的工具目录但无受管 skills 时，报告并引导 setup，不静默安装。

          无精确 invocation 元数据的工具使用中性 skill 文案并标明 skillDirName；Codex 引导使用精确的 $xirang-propose、$xirang-explore、$xirang-apply-change、$xirang-archive-change、$xirang-build、$xirang-snack。必要重启提示说明 skills/workflow files 的生效，不使用 slash-command 语义。默认无必要结果及诊断的成功静默，实际修改、警告和必要生效提示默认经 stderr、JSON 模式经统一结果交付，后者不得交互索取迁移确认。

          #### 项目配置保护

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。 选择 .yaml 优先，缺失时用 .yml，不新建第二份。旧分解路径不作兼容别名，不为用户合并新旧键。不转换 Change、.apply-isolation.json 或原 Record。Windows、macOS、Linux 语义一致。

          #### 非活动工作区

          对明确支持迁移的非活动 workspace，setup/update SHALL 在用户确认后完整移动到 .xirang/history/legacy-<timestamp>/，manifest 记录原始相对路径；运行时使用当前活动目录。物理定位使用平台路径 API，不按目录名模式猜测清理对象。
      - name: Edge Cases and Exception Handling
        body: |-
          update SHALL 按以下情况保护原状态并给出具体诊断。

          | 条件 | 结果 |
          |---|---|
          | .xirang 不存在 | 非零退出并指引 setup，不创建部分 workspace |
          | 项目配置缺失、不可读或 YAML 损坏 | 报告并跳过配置修改，不创建或修复；可独立刷新受管 Agent 工作台 |
          | 不兼容旧字段 | 保留原文件并给出格式诊断，不转换或中转 |
          | 文件权限/写入失败 | 错误携带可定位路径；清理历史工作流残留中断时说明已发生的删除，不把残留报为已清理 |
          | 工具刷新中断或部分失败 | 报告失败工具，保留成功结果与仍需的旧指导；后续普通更新按实际状态补齐和清理 |
          | Agent 工具的用户配置文件不存在 | 不创建该用户配置文件，跳过对应更新 |
          | 用户拒绝非活动 workspace 迁移 | setup/update 失败，不删除或部分移动原目录 |
          | 同名但非受管的用户文件 | 不覆盖或清理 |
          | 配置可读但引用失效，decomposition 仍为 `xirang-semantic-refinement.md`，旧平铺文件已按受管依据清理 | 不保留旧文件或别名；结构工作因指导不可读而停止，config check 报告该引用不可用 |
          | 配置 YAML 解析或转换失败 | 不推断字段，不改写项目配置；旧平铺文件仍按受管所有权规则处理，config check 只报告配置不可读 |

          工作区使用已定义的默认目录布局，不由 update 推测自定义目录名。必要诊断不以工具列表、版本或无变化成功摘要替代。
      - name: Key Examples
        body: |-
          #### 缺失工作区或配置

          项目外运行 update 失败并提示 setup，不留下部分目录；工作区存在但项目配置被删除时不重建，可独立刷新受管 skills。

          #### 工具发现边界

          仅有 command 文件的工具不视为已配置；支持目录存在但无 managed skills 时，提示 setup，未静默安装或删 command 文件。

          #### 固定工作流与引导

          已配置 Codex 刷新六个精确 skill 名称，必要引导使用 $xirang-apply-change 等名称；未登记用户 skill 原样保留。

          #### 修复提示

          格式错误报告实际文件、原因、已有可靠位置、简短提示和当前模板获取方式。文件字节不变。

          #### Yml 内容保护

          只有 .yml 含自定义 context、hooks、方法与注释，重复 update 保留全部字节且不新增 .yaml。

          #### 非活动 workspace 确认

          确认后原目录完整迁入 history 并可由 manifest 找到原路径；拒绝时命令失败，原目录未部分移动。

          #### 损坏配置不迁移

          已有工作区中，项目配置 YAML 解析或转换失败且旧平铺参考具有受管所有权时，update 报告配置不可读、不迁移并保留原始字节；可按原有所有权规则清理旧参考，不保留旧名别名。随后 config check 报告配置不可读，不推断旧引用。

          #### 原路径不改

          旧 decomposition: xirang-semantic-refinement.md 不自动改为新路径，引用缺失由 check 报告。

          #### 不转换旧键

          旧 stageRules.explore、rules.design、apply.defaultIsolation: worktree 仍在原件，不合并到 hooks 或 git，不自动补 extensions。

          #### 混合刷新与重跑

          一项工具仅剩受管 common，另一项清单完整且内容已同步。普通更新补齐前者，不重写后者；强制更新刷新两者。随后在版本不变时改动一份受管正文，普通更新能修复，再次普通更新不重写，无其他必要诊断时静默成功。

          #### 同一工具内只有部分文件需要写入

          Pi 仅 Apply skill 正文漂移，角色文件均已同步且可读，角色目录不可写。普通更新修复 Apply，不重写 Reviewer 等已同步文件，成功并提示重启。若 Reviewer 正文也漂移且无法写入，普通更新报告 Pi 和受阻路径，非零退出，不提示该工具已就绪；恢复权限后重跑只补齐仍有漂移的文件并提示重启。

          #### 只剩清理与用户对象

          已配置工具受管正文已同步，但旧登记文件仍在，同名用户目录占据另一目标。普通更新保留该目录、完成适用清理；不重写已同步的 Agent 工作台，重跑不会因用户目录反复刷新。

          #### 历史路径及中途失败

          Claude、Cursor、Windsurf、Codex、Gemini、Continue、Cline 的受管旧入口按各自登记清理，Cline 当前 `.cline` 与历史 `.clinerules` 分开定位；未配置工具对应的旧入口保持。已删一项后因权限无法删除下一项时，报告已删数量与失败路径，未删项仍在，权限恢复后重跑完成清理。
  relationship-kind:constrains:
    identity: constrains
    body: ""
  relationship-kind:consumes:
    identity: consumes
    body: ""
  relationship-kind:produces:
    identity: produces
    body: ""
  "relationship:decision-record-mechanism\0produces\0decision-record":
    source: decision-record-mechanism
    kind: produces
    target: decision-record
  "relationship:design-exploration\0consumes\0decision-record":
    source: design-exploration
    kind: consumes
    target: decision-record
  "relationship:deterministic-operations\0consumes\0decision-record":
    source: deterministic-operations
    kind: consumes
    target: decision-record
  "relationship:deterministic-operations\0produces\0decision-record":
    source: deterministic-operations
    kind: produces
    target: decision-record
  "relationship:framework-identity\0constrains\0workspace-init-update":
    source: framework-identity
    kind: constrains
    target: workspace-init-update
  "relationship:propose\0consumes\0decision-record":
    source: propose
    kind: consumes
    target: decision-record
  "relationship:semantic-model-build\0consumes\0decision-record":
    source: semantic-model-build
    kind: consumes
    target: decision-record
  "relationship:validation-commands\0consumes\0decision-record":
    source: validation-commands
    kind: consumes
    target: decision-record
  "relationship:workspace-init\0produces\0agent-exchange":
    source: workspace-init
    kind: produces
    target: agent-exchange
reached:
  element-kind:perspective:
    identity: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    contract: 47d1d0b33374b93a697dddf5b4b1947f2247dccef58b3eab195e7678da749d52
    body: 059cac01e872cc50ad3c01c6d4af9eada8811851e4a5376dff58a17fb37cedac
  element-kind:project:
    identity: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    root: b5bea41b6c623f7c09f1bf24dcae58ebab3c0cdd90ad966bc43a45b44867e12b
    body: 9228549fcba6fb49110cb0cfb820fecf9b01b5675dcd876916a078d285b93f53
  element:agent:
    identity: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: aa7e6ee1e235416d3a78563dacb10d0a1e28726e11174523a1b1c487e0387b5c
    definition: a6bd51e8b66b330e2eb14d17ed99121c203c9727096baaf8cf92b873909f3a82
    sections: 61f801f8c51fecd6be1ddb63e59b4880cdcd1dd7808599febe55f20e657f312d
  element:agent-exchange:
    identity: daef7b1a1a9f0bce26688a5dd06f15e6d61baa10deed3357e27dc61b8820567a
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 957856217ae8325d4eaba8d64ef4988ed21a6c885ccbcb613b67b065ab8ed5a8
    definition: b05b7b3ab23aea22b44b4b40a7ee5f3b87e2b33d373e2ff8ea1232a745862334
    sections: 72b82b4559445cf9ca9f1273642129f5f21b0bde1381f88f8c61e5a02e529547
  element:agent-prompt-guidance:
    identity: 62bf6ecfb80ff56772e548c10b3b054310fd9c24bfea6ab9f867693bc6335d8c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 348f3748f8fd98ae9746067d1f911aaec1e0df75869c6cce8128b69c991ce3d3
    definition: 230d9f1062ec355174ef200bb06be1868152ede06d6409c1eebeb176777cf1e6
    sections: 52cf386c3976e84cfe13540d3cdb8c873c3d423655399355d750cd0dfcd8b3f8
  element:agent-tool-integration:
    identity: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 67fa6993a637d1c89cdd72412962280d2f3a96b41376f612d5af38d86cdd3110
    definition: 392af3652ea3f3e052294f762fb316d976d0f09db10aa8dd6031802428e5bb6c
    sections: 0d5bb1aeccf256b30409fdf8e28b21f5725de06cfc845b17ea61f85ce8119a70
  element:agent-workbench-projection:
    identity: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 849e91410ac1eabe5b11aa25327f097717b754ea567b118c341041964945f010
    definition: 759a050fe899a321849e48e815da4107772a84d957ac5b422e30f97f93ba5192
    sections: 5858fe3bf3c1c3447d954c7ddf6caff5b0e0cf4c0b9ed19207be145679223747
  element:agents:
    identity: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 21cf98a292e9401545813f9dce5eb1fb63e96c9701376b931f0bd7ed326b78d6
    definition: b3388ae31590f10af4fa03a934c986a5899cf38fad972c74afb8b251e7ed2ad3
    sections: 9a90019b985b3bcb84cf50d18f895905d0bbf2c3a0f672c0a9b4f602ee0924a6
  element:apply:
    identity: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: 417cf9c08b0b8d6c7b661371dbe0bfc75445bb4b2a1ca626afd4e4ca1dcbd8d1
    definition: 165db618a8351358f8db6b0fac12901ab827c4ccece797258c28c041393f6f58
    sections: ceb7a1da2a080a3fc17fd63565e7a515e5e2f1f4b309d7b003e1739e052aa6c5
  element:apply-quality-integration:
    identity: 75da9390cee58efcd225244ebb7924de856e0ade9f0951590e0b9a0e375cfdb4
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: a1243c16f7896d658b258ad91c0c9265d17ef73a30082f5024bcc81472b25d28
    definition: 4a1a7a03c17ee74c01c051f7294098049a5a5053cf42f36adf5356f97d330bb2
    sections: 31cd98a5905ec63858ca033bdb60fa4774fbccea9182455cca0673b5dc9a2c2a
  element:apply-role:
    identity: fa9b7ee342cdaf2ceee230b7787c22057947d0861679566524853aa89bb470a8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 656c41de4a7abf365a6e9a3c33ab7fc12c26069a1cd0448442c20cb4f54e273a
    definition: a226ea768fd96d9769b95ae98f38133caf205029f35dd4c29ae40116c9fd8787
    sections: ebaa97a49897e3354d00c9ae2f3147c6029ea1e9807bc6919a8e8d87b93e89fd
  element:apply-workflow:
    identity: 5a356230cad55254a6d462284b700a018a86a15c779462718ca9fecd15906a57
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 53fe65fe9eb2970a85cf63355e262ee65c15e027393753872f5d5aac00f0132f
    definition: 9720305003edcdd15069078c32ac61719703cc5076acc256e6ac53a9487f3d16
    sections: d17d488793a79008548f2c3d6e2b1321e7af64d3cdafdca046f2d0169dd7ddad
  element:arch-impact:
    identity: 5b63302a46d9a58567fde98c524260ea77d74acadef1ec167c72914c87201496
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9400b14993bda271ba3e2197cf5ca102f7d3f312b6436cbe3f08dd02c3b66d83
    definition: 88229ea6262ce96c6a191a41a80ea5d2b238bb651de9d9031d63564470c06446
    sections: 4d6c74ef74391e7d96d71365dad72522cf7a28c95c0552126f13cfc784b01507
  element:arch-outline:
    identity: c83a1959fc5522b7d40adf551407a8fe5d1958c3e418e0c1fdbca9811399fe50
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 51650d2eb8e3668c45cb6cd5beda035bbbb7f9ba1ea9caa597dc88d85231e4e1
    definition: 02bd8163291bb5174ff092a23a6795fee15b42ee445066b9c0c5db1dbdb6afbb
    sections: 752428a9af0ce9cfc7c60582ff1f1d2e5a0ee391b345474360e7012f03f9a5d9
  element:arch-plan-remove:
    identity: d04a55fa6e6f0960af581ad8030f3cbd422043006de1953668a4d44f1902b7f1
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 73148aaf280cd51735652cfa818ba8488d03df08f74552a0ede9179b2b9f9354
    definition: 3f94e6b1a3136603d0c1bfb215fc7621aaeebc5291a3d44627dd8bf300f949ed
    sections: 3cc16c9ae7fc1fb5ff30565535a40b2ef96666c4ac1d15f26613be44f676909f
  element:arch-query:
    identity: eec4765ca7404ab5a2c492d29a001335fcb46bdf6643f96bfda0bc75c825be23
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 42fb0fd5426770c4c36ec20938d03e91996fe98609a277205f50ab9abfead92d
    definition: 6f76b7eb21abc07b2440396f623b97916267f10f8d07eaef255c8a4b2910b3cb
    sections: 104b7114ef9b292e9db61b8fa0c80f34db69fd885e89f89c470295a8a8a2195d
  element:arch-search:
    identity: 4b2a55ac4d236471bc1ee565b81770e4b4b807e0dcc0d887b8560edf1fff989e
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a6076f1d0e38fab34102f669e76dee6dcca2fe8174aacd749a02160ebb79e92d
    definition: 133a45428649bb49c3924b85449184b2e49ff2668ec1d82413ffb59bb22b3f37
    sections: 48e1a157417c6673e57d9cc0ccfaeec0fde0eb25cb8ec85700217c0a2fc56ad1
  element:arch-validate:
    identity: 8690888e4c79e9b6d9d393ef1df2997d0c78f210933edf6d7bfa52b061b943a1
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 8793ac3d384dc3b43032fc1eb5e2ad1f915930f025af951d4c6e5e2ea8150e85
    definition: f778a34f23c84cff0070b30ad670a30b224ee8e39db5e2f4af36829fdee7167f
    sections: eacf99fd90464bbaf9955c3d440e5435b181917bb60f0dcf91fc0e285a873574
  element:archive:
    identity: d32d6d5eeb28879723113a09a04aac8ec79466cce4e534ee3cf9a29cbf43da24
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 5183923a757424d69bc936ace0da156fbd6bff2a62f8b3b73d16c70fdff958c6
    definition: 55ec4d5e73179cc9da22b88199e3f0407701b8aab622596b7031da2a3e4d8736
    sections: 56b3f5cd30aa96eab8260f5e99f20ed41aacc232c84de4252a53e11035602ba8
  element:archive-role:
    identity: 39b74c6f1eb26ed311ff58539d0b5d81cb051a006b6f6ce1051bdc4b8aa2eb20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 0d7a5516af65293799608363a561a803504ae319cb3bb19f24bbadf3d6eb0a98
    definition: e1882c2f8290ddbc9c7c69cfd811cd6dff1e2559d23a3e3a4413e7c5c6ca38d8
    sections: 98d3ab226ba0f5cf2bd7d3b5daaa0a7bde26fc14f50d856d349b4e1d24783e61
  element:artifact-authoring:
    identity: 4bda770104051cc314f8f6c8ccefceaa871ad3ba9c2e742cc894579a0983e0da
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 1169726e9ad4ab359bf8126c21f2991bb942e6486d8ca057aea3f0603596ed17
    definition: 5242a0918ada363a410292ddbb36b353b625f1aae6bbdf8e8e8d134e7ac4be02
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:artifact-graph:
    identity: ac1ce99542c6ad9d8dd1ff2c6c345d0f0c8ccc83b33cf5bf22b0fa8d0b13228e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a748f837965e21c52d207d5de10d69b49bb7abd94ca080d802d16f2bee654b99
    definition: 1931888e6b278ce211fa7e25b7e2b085004ff76aade5ced988c97abf08cd4463
    sections: 2c63fe86c7968933a2706a3e22fdece8faa5bb7bf252e8f8c888c40c0b348ca8
  element:artifact-workflow-commands:
    identity: 3c6e9c3b9a0cf987a35a95536af838b96ed37d5ca03985768f87b1e46f851832
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 2d72472cbd876325da8d187e464b440a38b93f20d76fef2d80cb6d57732aadbc
    definition: 8d1fd7bf676e900b8644aa42c07fb269bccf67b1bb7c10ac3f4e80c9d477499f
    sections: 2a0855e07479360930db37ed40cb35358d5c0da6c996102455bcc3a4a2bb8dcb
  element:assignment-commands:
    identity: 760cfabf9fb8885e13b176079a61ceea6dab17e0f5ccb007292fbb74c5d06630
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 6a592912ec71139918e886da1dad0938ffc5cd2111775287734a2d2ef57d65d1
    definition: d828440f1b8c8741c9c8142715bddf579066835a24b8789fdbe2b32216f88c56
    sections: bb664c25540ef4162eb15b6c7fe01d3a48e283333a03a42c85a7d4b90cef6c32
  element:authoring-conventions:
    identity: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 3807562bebb9c6d8304f8b67c6a1091b533ab61a1b0543cec61869509493f446
    definition: 8832a0b9767c0ed483a3e2c6a31c14f9c21bac63ca548f54bc9940e50391709e
    sections: 6093ddd90d92addcc9565915020aa23f4311a4bf06b71c8589f7732ea30b0b91
  element:branch-isolation:
    identity: c4fc9fab1e60ffb12f2cce1f9a55870188e7bf76b7f5652540a4d2dd769b9229
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    title: cd3859ddddf26adf7871be51b76428c146a1ff51870e5d0339563b3e12231262
    definition: d1eeb4100802855c4f84346410b3bda6d0f32df895dc2eeb23586e2914ec502e
    sections: add083bf607d96c3ba80226cc6e8153e8f12633ddc1fa60e8d4cb52fdd313196
  element:business-specification-standard:
    identity: 152e246f6878c4e1e2246375a27cb37cdcecc27bbb142a6b4fdbbcdd623ae0ef
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    title: 8bf8876062341c0b51ae152a7bfa926b90fe4e1ae0ff08fa653afc0d8f34d082
    definition: d48512c2371fd1dba6a83d40e2a8aa465a2df143afd20a5b5b9d4f162e340f1f
    sections: 8942101cffb00ca408e4b0e39fc38f45c25d53d47b2b807df6de8bbc5ff59462
  element:candidate:
    identity: 6201e275c993fded1b6a1b7b64f106686c702d9fdff8af32b560aad5d781015c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    title: db6efafb36497e3314b9535cfae8057d1ef7fa7ba0d12fe1bd8b0fb8d52cd9b7
    definition: ea6670cf89d4e94b91494b3afda7655fd026535f7f8297b93517371011c1a976
    sections: a4528f1812d40ad81c4b013db29b4ab9b209ccc87789b917dbec7addda92df20
  element:candidate-commands:
    identity: c288d36aaac85a7f284d767439e902f9898e6fe7f749c6dc2924b7326f9dd8ba
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9d55959e9ace19b5a748dfa07b533f95d870b66191f97603fcd14de89284d32a
    definition: b6ed7703666296baeece3c497e867b1abd17c809e5bc6c96ca131772a2c0d162
    sections: 38f96b595afa5dd8b632a4abcddadbdd56e409bebee6d89083769f4f64207d08
  element:change:
    identity: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: a6b1ba0f36034cb8a7bd6177d21ed52f6411741070965d34871e1f949c8458c7
    definition: a4d1dc4947b4be33d12d531cc8442e0ee456c23cc6bd819111872bf9c2c0ac67
    sections: 6cdaa029d2f8f8f8416874a9907a50be4132762f5c166086d827f0f234d26bf5
  element:change-archive:
    identity: e636deff29a5f4c9736b06529f3637241bc7b4723d0ef9b4f5443359904d786c
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: d32d6d5eeb28879723113a09a04aac8ec79466cce4e534ee3cf9a29cbf43da24
    title: eaceb283c9fa761daa75490628a22d2725095c9c6f4fa4c8c021e9cea662b6b0
    definition: 55b21e45a6907df2c2282d3ec20fccc5d76d0da3a1509a20e9fb8f7ae72c1e4f
    sections: ced2c7c7107a3361bbe18ccf59fb6619586615891bd841ce2433057fbd83d575
  element:change-formation:
    identity: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 84cb0440d34dbaaea2cc3901a87cf8a7167bb48c5716d564a26b0387546874eb
    definition: f9eaabcddf0f3ff71d56e9c8f792f10cb04da7193bf73e7cc22c7d4588329530
    sections: c0f2b97880e82c1b12ca1791c88d451419638a6ef354125c34f7a9840c132771
  element:change-implementation:
    identity: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 3596b1bb8b6585684d401d30f69ce92b5a9fac3a434aa4b55c5261e2bf19dce3
    definition: 26d89a468dc2f1da68e6e9cf7ad4258524388989fcd52f6b516f9410cdc38b43
    sections: 1d65928ecbed2b9a394596da111af1babf626f335fd3a8aafa43d8ee970337e8
  element:change-realization:
    identity: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 08be0bf45ab651b00bf2601bf363244735c649ee5f80e67cf30d6edc42afc3dc
    definition: 3081780601347659eed7e852b35a567f8615d0ab34b117f3ce5629c684b564ef
    sections: 4c7319fad3067ff72ef8cd1feb133ba61affc4a763ed4af2554abdc7410be43a
  element:change-sync:
    identity: 3bebd566e05278671b5a98ceeab2a79d67df9c7ca26733b1cd944da644ddddd2
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: d32d6d5eeb28879723113a09a04aac8ec79466cce4e534ee3cf9a29cbf43da24
    title: 600dae25da404c60378eeaddd68133c2c5d3fd4c4646801eb7a590e2a99f990a
    definition: 08eaf83c904f9ded783aa5546ace0ef13e8357821fab25920e65e985c4c48e76
    sections: 07914263fc10131a2493ea23e78f7b661cfcd1292384ef26c6af40086049da31
  element:collaboration-structure:
    identity: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 8edab7f0c381469c842fc0b70332aeed7ec2a8a7f847c100779425e07899d585
    definition: 904198ae58e244e0f662a7ab371a1e2c407bd4ad6f8f130a2f531080adfa62ab
    sections: 0f2a9fc04ba74cfdcb1bbe58622cb528e7bea771097ddb5ccf2fa9cb292a2b68
  element:command-reference-consistency:
    identity: d8dd3d75e92234d7803b636a53ddf5880a896e7822d7c358fc01167a56bfdfa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: a2f78953ecba4e27f68ad2628167007d998b59a0fb0404eaeeb3643e6e81637f
    definition: f2af96cc4c09567defdd7e379c3ea681a12e36f707647bdfb501e3da2078f4de
    sections: d14ba48c7626f189ad83a935e33dc5b59f3dd64e2ec2b6aff2ab40300b866e25
  element:completion-introspect:
    identity: 1374009876bb4122a0b95d9e89b58a3c59462bb7a9c571e01c0121300b9ff78c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ec008c1a8836b31f9e5230de7cd7d87992e254be18aa2574dd3ca3058b9e3510
    definition: e486977c94c363b476b46091dcec6d326f4fac10eb58a15c21f9cdd1d592e0ee
    sections: 81950513eac92b09f39ffc470eddb7edabcc7122c59dc80ba04f636aa99b1b69
  element:config-command:
    identity: 581fd96082a01af79f6e20d1701b7d02d9770dd75d34d1e996aa9c3222c3e71b
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ca3e4fb40a9be0c7c26cae50599d5e17b828ed8120690082207a0826e769cdb0
    definition: ec9e87548d39a16ee01dead6b4fc2a5476610db5af313373236d310148efb8fc
    sections: ef98fb550d4a0652c8b4b1e412d82de9e70fc3d03ae5abc169da21dd2a458a70
  element:delivery-validation:
    identity: 810d042b7634474e842a6b24234b315e3394f1ad73231faf156e182b8f2f51be
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 180cee4c08f03db82675dba097fe019df72fed505cf40b838169727830e46d70
    definition: f348fd21913e503737f0892ea7f6c5c862cd6d46dafcfb410dada2854cb5a801
    sections: acf488e9f4cf20aa7b9a6b37d124a2a37243790e2d9fd02281069eceb661071f
  element:design-document:
    identity: ff658c58487a68899650e236782e78c1aacb3d0f70cd4982795353772f07cb8d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: aa307100543212222e9be913caedf04e019606bd82c5f0b6ca636ea9bb798989
    definition: 1d7c6d1261c6a543720b62fce22c9c32d76d3daed76deb2701b934d837001781
    sections: fe1d083bb191a6bc20dc33406b0ed1d347b1ae3101ebf7f87c30e98ff8759605
  element:design-exploration:
    identity: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    title: 4ea5956a9f840a6cf74eb2cd8bfc483fdc479049a7d61fa321c92dab3dbb1cfe
    definition: 9201e595bef5e208a0d29e94350ead5959be90bc04507038b55104f8f7d082bb
    sections: 6af6acda10cf38a86eb91807513246733fba38b4b0ea469e7bf3afac1bd2c434
  element:element-contract:
    identity: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: 2023f07b148b9d0d3e896fca41c1a1780ac671efb8d89feeb11ae2031e72858c
    definition: 19489ee6f28f4ad60b9457477bb3f9b9fbf536a7b9489bbb0122088bd8c64545
    sections: a688aab8038dc1d2d7467d59ec6b9acaba66da46b77078befe6ac728cbb3d2af
  element:element-declaration:
    identity: a1ed483286f16a4d2e913037dcd3c42fe5f79724834d406049b65f4fc975a0e7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: a0eb3962fc2b614abc1695f3089cc5d7b82822fb54da3467bac23466208d9a62
    definition: e9cf6dd723567df9145ffa75251873ef1b5918989a18bd248b0732b192990508
    sections: 6fa0cda5168a7cc1f261eb82ac8c698922b95ef03f84137547cfbfbccc053233
  element:element-kind:
    identity: ccfe1666d514746a8627e3b53265dc51db112520f15c6bff5fa3611941cbe614
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: 9595fd9d7c53792d1d3f90e857dc170d2b9b5411576f89753fc38ffee7ae5a77
    definition: 83ce1e44ba625103cc5e0d743105a136735c6cb54991db8c1f273d4f4c5886ca
    sections: 88a4555fbebda7f58fe4fc632164bb427f2bc3ec7213723d7363966524d3ffa0
  element:example:
    identity: 2e23250164957d519115f2dd253384e487806e87cb3557eb1372b937dff93959
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: c6b2ce7837f7d3f4dc09849711ca94ef7d83fdc6d39014a5607305c55b33bea4
    definition: 9c74cbe9697d9725ad73ae176860c343d69ab5fa204d67b8ef153ec89f8cf212
    sections: 33c4760dcb3a5b10be431ae4f01f6e65814654e25ac5d5baf47f65d8fadfedc8
  element:expected-command:
    identity: d745dc19e17bf0aff97e023515dbd1759b8b3995739e01304ae17b79316c8625
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 0e55e3c2a43171041f1a16d9f2539df73acb7feef86e31223638585bd5ed57b1
    definition: d281a5923bb0ef8920351c29bf00ca1f4c5a9e660ba47fb97d4f987e8407a5d6
    sections: 5f9bf362a4c89c68d8dcd7e4667f79ca8dcad92a89363ec55003215f0ce1673b
  element:experimenter:
    identity: 3d2e597c3a9a9cf648fa7f1c77c6203f14fa60b2563fab5df8aad8f5705d5ff8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: d4f82eac168202819b862406f5aee199801adfb0206cdc41a2967f49ab3fe084
    definition: 6e55980c82496722f44caf8eb02dd7d38bc29cf98fdccdcb9107f8e0455a8579
    sections: 5759226587b8d7a3ffa7b676af4e972f0969f9e3486ef75798ad2c4c83918c61
  element:explore:
    identity: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: e3abd89f854ecdf2057ff5efc6248d1047d33d11db8b2ccbec8aedd1c2c45cdc
    definition: 90ee5778307664cc0c79b5450ea360bc4e8655acfc75fcfeab2ade413d557f28
    sections: 18e68ff7f6041fc0f86a8e40f329f24cbd709dc1504601abbb930e30d920eff2
  element:explore-brainstorming:
    identity: 183bd0d2382233e40d4b0b3a64f8d6e788329a9b110ad5f6749bbc0be4726186
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    title: bafab4d00dd045c46dc85530df2b92c7300b77e6d5cdb5318a303fcb68da0339
    definition: 16f6e552dcfaa9b94380b131547b2ddb62d353854f574cc72f2f9ed10e1b5db0
    sections: 8a0a1de3b94f439d46bfe7bf770f0469c6d997d1e8960adf2e28a238210df865
  element:explore-role:
    identity: 48aca3b2253a00feb85af263f2afdc140498a18b2398162197a08a420b4a5a87
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 1a7fa1b41f8ac15976bfd880124312c8c2719c9b0cccbbd64daf1e7f3fab3af7
    definition: 6f9fd23a1472667c5b769a02202bfcf015d1fb2cd154e90a80f212e43fe77dec
    sections: fda677df0347f3f479dc391aedd0c4da601c1de1f32a1478270d1354ff73585e
  element:extension-mechanism:
    identity: 3eb4f2bd108dd63bfc8d4c7c58c847e932ffe913e4f54583bb7b0aafeffee303
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 61a8af7c9ddfd63b5250d51ff28c7083f75d8a3720ccb94bebadcfbc5e666922
    definition: ea03ab6b949f38fb437f5e6beca96a4b9da52c4a589275bdf597b33903c5d71f
    sections: 300fe180bad2e7515d5f6fea4e626fb8c6ab98b772865c890345255503546afe
  element:extensions:
    identity: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: e2053fc07ecfd03162a4a046094f3cd2afbaf2a4633ebfc828099f474e7dc856
    definition: 24f22e66f5e1a17baef909aa0870d284b98e2712cf61a9f593441f021413b3e5
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:framework-identity:
    identity: 38657ce1b18267c82f5024c491729a5857c4bb7f0df4c99ac0362bd7f9cd1327
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: 9beb0010a496ed24db7195fc9c50e0d36fff7e0d7096e8da2baf2652bf3f6422
    definition: 5c564235eb0d8086a50190e0eede647b7cfa386807b58b52acd1806bcc40c576
    sections: 717bd5f96bc4647744b30400aa24f02355fafeaedd1d18e94f43cb97a3167567
  element:git-adapter:
    identity: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 64c8299555d5cb7ab864e128386f50321e04b488a77a876164a06351fb306899
    definition: 928911b6a102d09f0948967bcf22f4d76000aae6c0e2936740e305dc8d7c2336
    sections: 39af4a34b6f93e385589fa4bbd94656965c09f0dcbc2fd07af27190eecd6306f
  element:global-config:
    identity: e8a6a84d9db52d9aaef168c824ebe50ff87ff16d7e83af4ceec5cbf158cf5964
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: f30ec7d794f9f3c47465eea300066bbf525f422e02020bc036644d1e93fc5e68
    definition: e54f1a64ecc69dc7c1f4d8489244e836108f5445cc710490e85d16118fed6239
    sections: 56e73f4e4921dbfe6cf0b060a66991ba34baa8c8d65a96bb15e885defcef6956
  element:hierarchical-elements:
    identity: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: e5db0a0edb17504e5d7672d4ee11d8c92121002eff63560bc2f5c139188be413
    definition: 3ddfcb7b91ec270a3d8751d793f8cee9f8a451606ef3aaa4940733720201ae48
    sections: 2bf16e991052394752cea8c173eaa1f5c2fe5a141a91e991bb939473bb3ff6dd
  element:implementation-first-path:
    identity: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 5b5fee6214f25bdc6919dab48ff3bb2edf0eecf2c7c45256d72980770d68eb75
    definition: de177f70080b652ef13bf4d792ab80214b7a3e8e1ddf56fbcaf38e925f1975f3
    sections: c512f07ae1eeeba8b8f7b0217e393cb4f7c662eb7bb9dbefab8c21f1f1152a81
  element:instruction-loader:
    identity: e8ef7763659d2ad1103f8f13214a3827382deda7c42b2e32c067f3f3af3f581f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: bef08875f2d5b572b5b77908d63b0e0b63fcb08e3da33f88fd474c88221dc32e
    definition: 1be44064ac70b5452b92ec2f8de0522e5b607ffdc3034536a813e394649b7a45
    sections: e4712664b31655eb160f77dc09d50f4b2adf3ac7dfda83ae99b5ca457ee4c9fb
  element:intent-first-path:
    identity: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 180571d4cd1a627485655c856bb3725628e0d15ef5bb3cc4c87a2af5280ddf6a
    definition: 0b0225f983bdcbf517cad1255695dbdfaafb1796a7b2c09d999affecda1d4167
    sections: 767770787d6147f3d396889776467b42b041cfcc8712cab99c624f0dac65f773
  element:interaction-surfaces:
    identity: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 4c1dce8c4bdc98e513ae54c5abf04de1a310b195db1c5fb80b04f178cd201d95
    definition: 1790cbb73c86733c8a3e63119ded62d538444b829cdccf392aad3b39f2262592
    sections: bf63aac974f5eb86ad9d3495468ca34b600a6d8e2745a7545871c2cf08674f44
  element:list-command:
    identity: bf2e58a4f76d7d4d7a10ee50991aabe7ad499caf637fea7da7af2f3d296b258a
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9e0c77cb31ada4c07667c8e9d302bff3f9b3b346bfab6e9c84a31d4af0709e60
    definition: f98f5a9cb00a3fbb877af4757ff02bc7fa45a9048ac113cf3f99a4f850d76762
    sections: a9242fd257259e7ab32e980c630caec072d8e6a65d31c88ba7860afeab89be09
  element:mechanism-expression-authoring:
    identity: b93127e33add47fc0994f0bc428b8ba90b70347bc192054838a815343ff1f035
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: 81842e479140a9ec42c99f6e6b953da2b0bf0bf41eef31597506009511f30f29
    definition: f32942624448484f6e0171d869d7c19977a687592e70bd02345ca91bfdc293f9
    sections: e6f135489390f9247e8cff9d73f97bfe8ec7d7267cd1673a6e9141d8a8973164
  element:metamodel:
    identity: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 1e7f0570a1c76d18977e022d8ff4d689eb27c9974ac9d270d039c689abce150b
    definition: 6cbea66c4488bf956bbe55cd7773b1ae30dee2b5988d068da463d7b49e708d16
    sections: d4e8cf9433ed797179da49560727ac5d467973bc45a2d4a26f3ef53ab1e2b4f4
  element:neovim:
    identity: 10ed681bd09542730d9acfe62a1a4e440228273d64bfec911d1227078f60d925
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 3f143896d4a685691679b936d622d0a8473ba7c75e176dd02272830f862c1235
    definition: b028cd4a415a790a4534c16c76c8f869bae77548deeac74fbdc322068f2b595b
    sections: aa6b80e8cab58cfedc76f3c928905f4133695a7eb1c8043c3cf33118787d40a5
  element:optimization:
    identity: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 7822a13c86af94a328998e5d55ea508af0d6f87e7c337d8ebbac02fa9d952f9e
    definition: 18a8c2a96f5d9131bb2d676eb7495c8c9c7ac6ff3b78e69d31f99c4845fafff6
    sections: 6d0147e184837a97e40362cdc8db0615b5218fdd67f3b0339b7355486bf95a0b
  element:optimization-execution:
    identity: b61746a667cd2a7d2e6876da6e7cde79f6ba6a78873e4774a33c833b0d1c1a20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: c630d9512aaa63817bb8c75191c8a06c9873cc897166836c52a8143b3d8c60c1
    definition: 9da80c8f7faf1e3a01a29d66ed82c2f2e303a10228066d1e75b729e03af843cd
    sections: 218607e1394469a2fb323fbbd97b95976697898ee87ac60e7a731cf650eb1c30
  element:optimizer:
    identity: ec3070a22a384ffbf681f211b09160ce00d6ea014adeb6621565a8b9b392eaa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: 0cf7e95b1dd25eda5eabdb6d4b8298070df4245e506c4d490bbffb4476318524
    definition: 411a7e2a888f7e630ac4b59171696a94aec4c0fffe095c433a52bd606a4cbd1f
    sections: 5039db6ef91a2d1b98f7d99a87026340853db6fe5de938ce655345475e663460
  element:optimizer-findings:
    identity: 7f4c82aa510eba4735afc393ee7efead54a4788349d323f3921d5e6cc00bbdc7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 359ef1e5427700070bedcc2588cded3f517f968fa0f0d5cb1584b33df4873f2b
    definition: ee8017bf1a88eb5ded594eb6ad60a53bfdcc1455fecba55562f56fd7d82ce97d
    sections: c3652715623eb2aa8f89e516169f12be1ab661a827dc7b1c948bcd3ff973e938
  element:optimizer-protocol:
    identity: 80b7f64bd3a88746456715ae8fafd8c570e72564d196e9feaa0b11027748cd9a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 85e3e20442ca2f809f9f0ffa1b9775470cac2f563afa0b833dbbd58fc14c7147
    definition: a2580842ca94fa2f87dd5b1d5fd857ca88d36362dac4d1261ea98368cded4b12
    sections: 2b0f1c01a649315cad6a8e67e30ffe955896f6d7290fe4b0bd20b7aabfcd7772
  element:optimizer-smells:
    identity: e16250db14760d53dba894fa70e9624dfbb833a66a57c9b6cc5763e765199b7a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 9a448a779d102293f3c36ac659fa999c8fc05ece5aee288cb5a20a93a0fa5172
    definition: 1bce3b1da560f368d6404334310248c89e64a4c43b74cef9a5f311a3b3d124a4
    sections: 3bebb6d4aa97e3cbe534f6b1df62c186bd6280a072ad765ef852bb1afe7f5ee0
  element:participants:
    identity: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: df7357f6075de61f97ca0bf7d0b33f59eee1e431c85e2a02da41aa1a9dfa57dd
    definition: 32c3a2b5d51ac9204165969f3a8ee0237196d855e2d3499e0186431b865e3016
    sections: 3e58a2caade6651aea0bcc39023ab139a706afbc3f73af0d157dda4caf8f7813
  element:post-propose-validation:
    identity: bc06a1d2bb8565fd989e0e7dd6bf2e82812d50264ead707f276c89143a71153c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 28648d23325cd9c9917c6d262b939e51f3e67ce37ab3707fb72c12877efa1a3b
    definition: dbe1dbc13ff41438bd6861a2a862d52719613e3a4f6c621a3758f1edb2d70617
    sections: 70347b714842d5199c6c50c031b07ca4569818cc41c3bddfebff1bdc1c102b24
  element:project-build-role:
    identity: a83cf71f743b26e362a1750f00d5e09a6d395070f34b9700dc0e3eecfa4cb423
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 210a9ee9fd800181be408285acbed8791006e5edc9139b2b4443b7a06473e997
    definition: d9281199e493307ae66ce92136a8f30a169c329f6cf8e6133096e496af14dd6d
    sections: 2dd45c446df18469f8681e016ac0c03874abbb28c937625b548bc11a44dc9ced
  element:project-config-loading:
    identity: 12a918bd793ae4076a2bf33387ec81b04ff67c7c37d5db77f0f8d282d98c0e8d
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: 21f4ff0974fb77299d7675de0e7f2e5221205a7bcfe1ff136d9c0e61f6ce87d3
    definition: 39e748d84b1706787dc067400a4ef684bb9b462c6dac03af317025ed92a2be30
    sections: 0f840a378df1b3a5a531c6519dca014ae5bb5b233be9f82ccf33fd60c3fdce0c
  element:project-config-management:
    identity: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 747b4a31bd3c8089ac987f65138b02462469da474d517e0866e6ae05356c3dee
    definition: 415dd80417b50536d7beb29af3b16282388d06658e30a34d20f66732bfe4bb68
    sections: 27d4e62f0342771ec5a843fb12fd4232158b9323f46cca97726a4d45a60a0085
  element:project.root:
    identity: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    kind: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    parent: 74234e98afe7498fb5daf1f36ac2d78acc339464f950703b8c019892f982b90b
    title: 3d275a760b7854fcfa8506d12261693b8490cec12e3e38d155781db83888e7de
    definition: 57575347debfc35c0b6ec8d63c949f76bf7ad2ff5a722151a36e1fc3ba70b912
    sections: cffa0df7594818098bbecc6907440c5268ccf52ac5c59f4e3937d215b979d9f1
  element:propose:
    identity: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: b52be7b2543459b0b82084b6b7b9c91e0e77bab1af9fb64ec1e5a67ae30ca46f
    definition: 716209792f5d1e94311c6a1744e3fac97ca2d8be3cf1888f50c315c23516c3a0
    sections: f9e7b51a74bad9e658a3a87a84a5b9987ad29ebae36008a61cecf11181c2d527
  element:propose-role:
    identity: bdfb15a27b19f22203d2a994e42dc552c0b96a5a12092bcc7fa7f29f9569b285
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 370d07974fbc0308f49734f29e2754c8baea9e3fab81cc4caf4c4d5009d41371
    definition: 003c562794c4d76b116899085d3059ac0d52937a4a0caea3377566591b66179d
    sections: 06fe140c0483fa1606752c9bd57b2699898127d5a515a1efe3b319d1d90c487b
  element:propose-workflow:
    identity: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    title: e88408199703a497abfd691c279a7338245375440a416880ab31838d322f4c5b
    definition: 8df984a790565e8f6dc98987c077a0ec639f8f5e38930cc0bc9ca7401ad27dee
    sections: 2ae77045c50b83bc88db073ddfa972b0eb1b929137733d8f623fb3a19c63d2af
  element:quality:
    identity: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: bfeb28708d3d10ce90b88d45a0793885f315c9cb1e4cfb2b6fe3b0a870aecb96
    definition: 57ac0c1346504296e12dacd2c957ddb92427c9982060b57a40bddebcacb1833b
    sections: 4177eab9f7b24c0ce07bf4c4ad7b03527f1d2ecdd06576452c373d406ae89dbc
  element:quality-aware-instructions:
    identity: 27d7950bff7f15288825d8208119746baef0336ff1e86a5010451ef0c7eb034d
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e64914166be4581f8247b3065a5d0f68023ad8cb877fa1b417d13cce272fb53f
    definition: 830c7f1c911b0f1c7e15dfd256995f875ced65e3d773a4a2bc09945ef60db737
    sections: 58cfd4457f1530359fbf486ef315a8824b70fdba447ddaa3103e35e660d69929
  element:quality-cli-gate:
    identity: 04b097505cda97bb6aa3ff2b36e83faaa1ea2d33408d6be5e11c27575026ee0d
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 28812498c8cf3c2d6e33a67b36b735e49dc45dafc50468d85c3412fc45141a11
    definition: 8301e5fd5973274ea8819768b71f83078bc716ecfba2eeb05206b8759592c1e9
    sections: 23d020143278b8bb1612f6443eb735773bf9aedb71984332124402f0d8e5d170
  element:quality-execution-model:
    identity: 337ad23304834e246da6a6a82b51a160fd43918b8007df69a26a181df27180f0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: e12cdabd86213052a488f125050ecbc8fb8bd600ddc4066b333a8e06428e9fa1
    definition: efcc3aaaf0ba3b04fc5216477eb4dbc46f2297e4857c2acdcb53e4a54770e932
    sections: d97b387e5158aa4d55158fc9c49dde10fe98233383fd150627faac54fbda3774
  element:quality-orchestration:
    identity: 5189a47ae101effef39301bc8f25880c726b7cd0f9771d3af27bf77101590d51
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: eba95ec2f43d9e0374ff0c7f358a2dbef653835567b3f162ec388df4701139cd
    definition: 1ad9cc91afbcf83de900b979400fbfd96e263377be083b77f46d96394886ce67
    sections: 3721af8a2b15d41911e7f60eddbb1ed6079540302e76cadc4585c329206b3c11
  element:quality-writeback:
    identity: a818b47858a6ef29f08a6750fa8576b836fa26f70e2556153cc163ac97a93284
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: a4462a8712669318b61f0b3580dd6ac7633d4d3fb1278aa5c6280e9ab2310b30
    definition: 9f15a22dd88e65868c9e3beb22dbaf3487d6d61fcdfd24dddaa87d3e49504073
    sections: 2fc1108ca0614edda576e5a54d8e37b7914f2540ea2e98ce97c9a1b0188fee97
  element:realization:
    identity: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: e5ec28c57ff60eae560321c3fabf785de38dc252908cc1a067721ca51fd1e966
    definition: d5075d167f4cd64111d7258df288a1c94aaae6a5f461a6e2c67173f98239969d
    sections: fb49dd2c8f60cf741d7e47a39ece7eb9d22eb86faf271cb6f33c52ed37bf4ed9
  element:realization-process:
    identity: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 3df6ae8d312b66369e8fc0ff1b46bdc39252d389d0bc158406b28fe0e252c628
    definition: 90615054d0d9d032a27148092fa6acfa7afd23dde2d3ae7f63bb5975ae2d0d34
    sections: 5b5feef7113ed5115b57b062f8ed4381cdf2b4e9507ce7c916043f92a01a7292
  element:recovery-protocol:
    identity: 314d6a2218afe0bae40aa0de7e1500c09b7b62cbdbd794502ba8c0a7b75906a9
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 5cf0717ee17672fff4ca81bc8f62f767b6f93e9e860b2bcb022a6ec2aece93c1
    definition: 38679204d4b2e5e7142705d5468c20e6e9952b6f12dca08b61d8c93e840ff7e1
    sections: 91a9a5425add4427af61c202d89969b4053c5c1af3cf38bd5458561ae17b9b6a
  element:references-home:
    identity: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: d0fa4578bfa36d254f0af7a10dab55622afd341368f3e30d60fc60d18f8706b6
    definition: ef5271e11fca5797a2cdfa8847984c28c92c622157cf27daa181321e764007a2
    sections: 97dcab2a9d695d6e4f4229fa889c4acc92160fdf2d55670a10f74dd4a676e413
  element:relationship-kind:
    identity: 89ebae5e1dc8a3c5d3d818b674a9518913e45c7122ccad7262b399fb3d45d90f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: bf3643edc17cf5a6afe238606f0799781252f4cb8cdd0450ba34ed73201740bd
    definition: 3b1c32c5c7e68e938e6b29986067a2616c3b428c6cfcb7654a1c338ffe97024b
    sections: 7678be1f2f46f5ddfc0052f82cefa2f46291d39d81df9944fc158c6b3538625c
  element:relationship-semantics:
    identity: d773987b10841f16c711473887117717bd4ea0b3704264488558fd0537801412
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    title: 62d38c742f1bf689fad449d8813600ab37c2a8a4b933f00eadb356a29c5da10a
    definition: f1cb30a5b8eb22841a3eb9e914f010600b17f47f899b8ae9766dba75ae161cc8
    sections: 773c45a657677a9d7643003c866bd65cee56d0f58dcc12514718384c5bc2d64b
  element:relationships:
    identity: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: eea2e4c7bedec689e7b9d2769837cb769252ba373f33b4bb55dbf045542bbd84
    definition: b83aba49568c0ac6d01de59d7bfcb72814ff3d403caecbce046b4c64d663e559
    sections: 4a8e50fd89c16fbb4c6002a2ba9e6bb56e4b517449696c29af9e0dd8a885141b
  element:review:
    identity: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 552e425de43e12fc97c2b0ca14848411831b4f0018b5f3b3437403c4e4172ef2
    definition: 62a7df17011e2f64cda83e27242a6393ff93e5b4841e6bc8036547638ecf604e
    sections: 3401f0f45b5e2bdb2e121fb47fdbe68dc2e13c6d6f4b78c608c15e83fd6a048c
  element:reviewer:
    identity: 02b93b284a355f07b100886c95994a31e0fe6600d5efcc80d96d4e74ffdba0a5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: 290ed313c738b007c0a615cd7e8c109dafb5a24a2a4da15eaf39ea8d2c2e761c
    definition: 96c2ea9f89cc6a09e7700171070138d081e7c1afdfae40f6e96feaea9256b1f3
    sections: d8d29c25028af76bb517e6007aba61c5e62685428b1392b33801430e8b13412c
  element:reviewer-protocol:
    identity: 11d94b3f45bddd6c8edb39971e51c4d7e9aa2ee5f512816d1f30b60cdb32544e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    title: 2ba1190a120287733ff42ecc9dc5b276eec0f559394c08c4a8d15a00225a420d
    definition: db89ed667c87bfce50f1ddc1b7a260e233e569d05ec0c6f4e843a3aa5cb5301b
    sections: 81799bc7adb3221435b3e347c4caa6a334f86e0b25f11c1a50ac4354ec298896
  element:section:
    identity: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    title: dba6a7b56cf7083fa449cf5ebf367dc47556f7fc8e450685383e031fe19c3c26
    definition: 99b25d2abb4de2232e4b07aef1e467b4aa936a07f690657dcf39768b352d1fc0
    sections: f35e60134761055be6857f3d2ec53a8d019aa2b68a7d143738f9456a18749a92
  element:semantic-delta:
    identity: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 99e73477a0f8549856185d6c9cdfe31c82c15c331eb424e289dd655dd04382f8
    definition: 27c180fcd3d99796f254c7eaf47288aa5e43ec5067f117ff906f89f0e06e6ba6
    sections: fb2781672e1b0d8afcd3d1b84217d8914259fc98ba8e348913dafdc236a9b7e0
  element:semantic-delta-entry:
    identity: 9f4aba02561b618b97c3ebe9026736a1e8f022e04a9a728a5d0fbf6cb486c840
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    title: d88ab7e14968b638a122375f37457616dc061e762c920b40454315236ca2466a
    definition: dd2f79dbe7a43d5cee6afacaffb650789a5e0b4d3f27e9f81358417dfef5dba8
    sections: 311ada2d48bd4d530fdad13e07e29b785fc1305b723a7c21242801285c9eb5a9
  element:semantic-model:
    identity: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: 96062cf864f95fc786b1ebf3df4c1aff15d1fae59e46225b76299295303fe17b
    definition: 7d1035bc5991712ef2f71738cb75d0d0d3c0577b4cc7211b1ab5afcbb4bf015d
    sections: eb7d6db92722f4684ce8c7ced0d7317825d1f2c5e0d5bc99178a289cd4614d20
  element:semantic-model-build:
    identity: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 4121ad1be5994d0d71d9225be0da6612115a05150e1bd8e263b30395ed147439
    definition: 1fe4fb4a596314e90579f5a0010251125691116b6cc27c92ef51cb797e23ecb4
    sections: 53c030e53e9a58846f2488268f27cbcbddfedebde3d80377701997e7da2c19f4
  element:semantic-objects:
    identity: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: fe96cbb3d4460d2f411b1c182b44bde3a890f3e77aca5ecf2981fb0a8ec464e0
    definition: 711945614491d5666d8887f20263303cf09ef1008642e7a9bd44822aa368c39d
    sections: 6474915e70ceccbbc84c0d66bba6dda4d9b2e599b21646056b6d48e01aa37e43
  element:semantic-validation:
    identity: 0f92578bf8c1a00a99b9e39d2418831cb7faf3cb2c2a0c95cd5a555e8965289f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 0abdf819752fc80d8ad8fbdc0ecbf19d4a5430c8add6ddffd6d7ae5ee7ca6529
    definition: 16b949ad3b9eced5daf7b7b5cdd042a6fedaf7d6614a1bf8a68de92fb34a1e63
    sections: 14c37fc6328976091a594b436404a6d50d6b0945b004dc44464ce6c803ed7f73
  element:show-command:
    identity: bb0f88698ec56d5bcd5f8cc69bcd626f1f45033e01ae9303ac6a3c867cdd8c51
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 13a253033e4d147636f295cb394e07003af00b3d3aa417a06130914619c99dfe
    definition: 178651dceebed714d5a345e498a484235486b0cb2f975940295e7c0d1dae41d9
    sections: a81e7717f9d5707952f949748219ba6ddb3d2fbc65f54df2c8c4ab98ffa281e1
  element:skill-generation:
    identity: 11fed5e462d14e623b46679a4bb84eac5851be35352138a58a60c48ad636a2d8
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 658d49995ff7e0e11a29cd309ee07ee9fe9d1786ba98d8aedb6ff0dc7d96c923
    definition: 635931e874b4b79c5d7176d048dc3dfadab1fe8a950af6d0f1fc1316db97412b
    sections: 99c71719d52ab9d38f6c63150ee58e0a3d080627b52ab80dbf3e29d0a3239930
  element:snack:
    identity: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    title: 89bdc73ad29e6901b6576207b8831bc6f9ca9fcbb318de62fae7054625fed79e
    definition: 1e2e9fb23dfd80f878309f6a9626835289fd30adfdce35bb9720b1319ef82e71
    sections: f84cc1d95c02e44afeb5b4cddc6706c3a191087b8393035a4141c38a2601da6e
  element:snack-role:
    identity: 02a3f94a6bac58e2d2e436165b903792f53d1dc71217084be8350fe538ee31f1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: b04071cbe1c1b533e80347c25012742aced6a7f282d42b847d1ee9e37d10affc
    definition: c0327a8079e495f47dc00a5f7a07097aabe7789ed5457f6a7626a2966a82792e
    sections: 73c126af51a159708ede6f390a5dfedf5f0cf72f5c1d3b48627751f6c80d2d94
  element:snack-workflow:
    identity: 301e19f2187381838253cefad8dd02ca81fa0f8e1ffcdc215c6e8fcb3314bd1f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    title: f777e78628762f79b25cacf21e612731a495f965d0dee14c44e9f4fc1b71ac2a
    definition: 89f6beee31a7a91a32e562ac118f2d0793d42f462e164476f958e73b55669778
    sections: d6c016f04457f54616ecb24d9ceb6e3b610066d92095c326ef97eefeebb4e3ab
  element:status-command:
    identity: d28ed6e50ff60282496f2a27f28fd5c9512c6ed968936da36cf8a7550cb4cdcf
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e4d1860e4a7c519451132166357ad4f19a381b623e8cdb341a1b65bc1f7dc84b
    definition: e7a72a132ae604f5da145829e5fff9753c3ceffaabf0f1c2ee6fcbbd34e7265a
    sections: c925e32c8585dfcf97a94cd1522045477388ad8dbef18a6f0432cb97b7a7341e
  element:subagent-generation:
    identity: d19dcb4ac6330c0eae394dc8a43a76c2488eb43eadda99b1e10df572be1076db
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 55f2f003af53e724ad8905277ec7d8483ffcf701f61ec798358b99bf399010d4
    definition: 57f73fcd6108783380cb473b9f645374d0f9b94bdf7d708c35672c58a4bfd327
    sections: 675d501ffdb025c324d0e004eb64ae57530ff4d78168320a59dff4570e5af057
  element:subagent-self-read:
    identity: 90a3be9d76b1362ef33dad0ef6afaeb2252f84657778d421f42dd6c74539753b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: f48f6a15fb824c79821ec79213d31d2269e84e641acb20145766d2cb97a5c5ab
    definition: 4036f9d5f81438f3cd8b3f8270e8d154a9dac3af615c14c5c9e6907e53a19aeb
    sections: 3a1f21c8f91488bca102948f71aacbe36c2a1095f0a268775a70971eb188c1f6
  element:subagents:
    identity: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: 40b770b5e2d8888cf9f44e3aad0b4a441a3458bf5e4f24865abe38413b4d566d
    definition: 3feb5ba585bdb60bb3ef4099172e8751d27cb16929ec35b373a08139b5b6b6d7
    sections: 2e9bc81d833a3e20d14a07331e635c8c87cf54f1e75f0f5b774857c7e88bb21d
  element:task-decomposition:
    identity: af4c7845e2e0d4c272b6e05635b813b3684cc24103fd58d5377edb88126b9c3a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 61014f38edb0fb219c2901ef3c87b296c17d760fdf4b94c182d14294f2bd1815
    definition: 365d817c942e6b857b062a73a91828ca2c349f45ff9ff914a0798091e66c1f3e
    sections: d101eaa2503a8e07af1a986e19da0538a8c40674776ca2c014e5672e9e621c29
  element:tool-invocation-references:
    identity: 1f4db3f1da4f92b4539d190dcfb5d85ca955edddb88946f90a2ba6f0c6129745
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 7f00aa69d6aba75bf0b4833bbd9d2630f3d801c9ae0bb79d67a3730bc052cded
    definition: 38993afd4cf0d3496daa98d4586f7934382f543603108ee53dca513bd3dad077
    sections: 92491dd93d1f0d7c0d129000dc625926c124bda78395822b506aad8c7ea1f5e1
  element:tool-paths:
    identity: dd81b99e2b85f789ad68f6e07ac514c19a050a01c239d9657c00040f7ff97ce8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 3472c2450b6f7b0240eba0573e473f13f8970dd20a68ad1857dad069502f0600
    definition: 280460bd1602bd056621b3045ff3aa84f2b3374e0f72fd6abad9ddd3b6ac77b8
    sections: 94f46efd9339878755a5cd11ec6a67766c636b713d9aa7c9d1117ac9d69aeac7
  element:user:
    identity: 3190d261d186aeead3a8deec202737c7775af5c8d455a9e5ba958c48b5fd3f59
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 3ff564cde918a018d17ffe15357b04fcfd8ae7d238e011ea841b43535546a20f
    definition: ede867d61480df716a2ce23b1ad8042dc9d44c7092d726bce628f49840872c13
    sections: 24ab519c4c94700ebcee9148890e9002c1f048dc3372207869c52ee6710de9dd
  element:validation-commands:
    identity: da5309333ed02fdba9c20c7f4f9f7fcfac87878c5299adfa155e9c896427ce52
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 4cb55e180d5f75c18b1790be95009ef2473f78fe4b3a2a4e99ddc997ba90019c
    definition: bba9473047c7c7bdc65fde87306012a33fb7b1c2563cecbf8cc827f4548ca220
    sections: 44c37f81d83258db94be158275e47cb7c4f0305472b02bb0712fca1ce3659e31
  relationship-kind:extends:
    identity: aadc5e04ec0e928d8a48193536aa1f90fd8502d49ffed06eac2f13f8e013a510
    body: df61beecbf6198400469022404d1b509c9431e0f8e5b08bebdf75d7573e62ed7
  relationship-kind:invokes:
    identity: 72887034afc431ffb213370e6584ee4ca573791072eec808d07cfe9f48c52c30
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:precedes:
    identity: c86196a0d5ffa587fa181c82838d980e9096d8411006e2edc196d2f29b49a951
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:responsible-for:
    identity: 780fce9f3468a6690b24d46cfdeec228be02457ff8358b137d843e1ea0709a8f
    body: fdafed1b243be9f2e3b49e17ececea176de1e3730f5a342e7e9de7c4f2a812df
  relationship-kind:validates:
    identity: d9429084e2d9f3264efc764dedf56e5db8a39f72db3230610f92d1d950cc7076
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  "relationship:agent\0invokes\0deterministic-operations": {}
  "relationship:apply\0consumes\0change-plan": {}
  "relationship:apply\0consumes\0semantic-delta": {}
  "relationship:apply\0precedes\0review": {}
  "relationship:apply-role\0responsible-for\0apply": {}
  "relationship:archive\0consumes\0agent-exchange": {}
  "relationship:archive\0consumes\0semantic-delta": {}
  "relationship:archive\0invokes\0deterministic-operations": {}
  "relationship:archive\0produces\0semantic-model": {}
  "relationship:archive-role\0responsible-for\0archive": {}
  "relationship:assignment-commands\0consumes\0agent-exchange": {}
  "relationship:change-formation\0consumes\0semantic-model": {}
  "relationship:change-formation\0precedes\0change-implementation": {}
  "relationship:change-formation\0produces\0change": {}
  "relationship:change-implementation\0consumes\0change": {}
  "relationship:change-implementation\0precedes\0archive": {}
  "relationship:change-plan\0constrains\0apply": {}
  "relationship:change-realization\0consumes\0change": {}
  "relationship:delivery-validation\0validates\0framework-identity": {}
  "relationship:deterministic-operations\0consumes\0change": {}
  "relationship:deterministic-operations\0consumes\0semantic-model": {}
  "relationship:deterministic-operations\0validates\0semantic-delta": {}
  "relationship:deterministic-operations\0validates\0semantic-model": {}
  "relationship:explore\0invokes\0decision-record-mechanism": {}
  "relationship:explore\0invokes\0deterministic-operations": {}
  "relationship:explore\0precedes\0propose": {}
  "relationship:explore-role\0responsible-for\0explore": {}
  "relationship:git-adapter\0extends\0apply": {}
  "relationship:git-adapter\0extends\0archive": {}
  "relationship:metamodel\0constrains\0hierarchical-elements": {}
  "relationship:metamodel\0constrains\0relationships": {}
  "relationship:neovim\0consumes\0cli": {}
  "relationship:optimization\0consumes\0agent-exchange": {}
  "relationship:optimization\0consumes\0change": {}
  "relationship:optimizer\0responsible-for\0optimization": {}
  "relationship:post-propose-validation\0invokes\0deterministic-operations": {}
  "relationship:project-build-role\0responsible-for\0semantic-model-build": {}
  "relationship:propose\0invokes\0decision-record-mechanism": {}
  "relationship:propose\0invokes\0deterministic-operations": {}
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
  "relationship:semantic-model-build\0invokes\0decision-record-mechanism": {}
  "relationship:semantic-model-build\0produces\0semantic-model": {}
  "relationship:snack\0invokes\0deterministic-operations": {}
  "relationship:snack\0precedes\0quality": {}
  "relationship:snack-role\0responsible-for\0snack": {}
  "relationship:user\0constrains\0agent": {}
-->
