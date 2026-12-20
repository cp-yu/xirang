---
change: cli-command-option-names
entity: confirmed-design-record
semanticModelFingerprint: c03834ad0fffccd71060e5b018093f13cec4d95ec0583ece63692388299a263f
---
schemaVersion: 4
context: change
relatedIdentities:
  - cli
entries:
  - identity: scope-rules-first
    nature: normative
    decision: accepted
    content: |
      本 Change 统一 CLI 的命令名与选项名，并一并完成 T17（提示词中指代工作指导的元词汇统一）。
      做法：先在 docs/cli-conventions.md 补一节命令与选项的命名规则，再按规则处理盘点出的全部条目（下列 1–7），并同步修改指导、文档与测试中的写法。允许直接破坏兼容，不保留旧命令或旧选项别名（沿用 docs/cli-conventions.md：这些名称没有固定的外部消费者）。
      用户于 2026-12-20 选择此方案（选项 A），而非只处理调研原列的 1–4。理由：这些改动修改同一批指导和文档，一次改完只需同步一遍；没有规则时 5–7 这类问题会再出现。
  - identity: inventory-2026-12-20
    nature: informative
    decision: accepted
    content: |
      2026-12-20 从当前 CLI 帮助重新盘点的问题（调研条目 P-8、P-28、P-29 等的现状）：
      1. 同一对象两个校验入口：`check --change X` 校验整个 Change（delta、target、tasks、records）；`arch check --change X` 只校验目标模型，二者共用 compileChange，后者是前者的子集。`check --contracts` 与无参数的 `arch check` 也重叠。
      2. 委派的创建与读取：`workspace review-check` / `opt-check` 实为创建或读取委派，名称中的 check 不符；动作词有 `--assign <source>`、`--assignment <id>`、结果 `created` / `opened` / `resumed`。
      3. 两个“预览”：`check --preview` 预览实际生效的语义变化；`show --review` 输出供 Neovim 使用的只读编辑投影。
      4. `--details` 在 5 个命令中含义各异（如 `record status` 列出范围外的变更对象，`record check` 附带结构比较；另有 `candidate status/check`、`status`）。
      5. `--from` 多义：`record create/update/repair` 中为文件路径；`candidate init` 中为起点类型（`current` 等），另有 `--from-path`。
      6. 选择 Change 的方式不一：`status --change <id>`、`check --change <name>`、`arch check --change`，其余命令用位置参数。
      7. 残留：`list --changes` 是唯一选项且为默认；`config --scope` 只接受 `global`；`config reset --all` 为必填；`arch outline` 同时有 `--format json` 与 `--json`。
      已失效：P-26 `--history` 的说明已改为 “Include the complete Quality record.”；P-9 `view` 已随 Browser 删除。
      T17 现状（guidance/ 中）：多数命中为合法用法（commit guide、工程意义上的 method）。需改的约十余处：“Explore design guide”、decomposition 称 method、“Decision Recording is the shared method”、“guidance file”、两处 `../xirang-common/SKILL.md` 路径写法、一处 `[[skill:`。
  - identity: naming-rules
    nature: normative
    decision: accepted
    content: |
      docs/cli-conventions.md 新增“命令与选项命名”一节，用户于 2026-12-20 确认以下规则（第 4 条另见 naming-rule-4）：
      1. 形式：命令名与选项名用小写 kebab-case。命令组名是对象（名词），子命令是动作（动词），如 `record create`、`candidate check`。
      2. 动作词一词一义：同一个动作词在所有命令中含义相同。`check` 只读校验并报告问题，不创建、不修改；`show` 读取一个对象，`list` 列出多个对象，`status` 报告进展或状态。
      3. 同名选项一词一义：同名选项在所有命令中含义和取值类型都相同，如 `--change <name>` 总是选择一个活动 Change，`--json` 总是输出 JSON。
      5. 不留空选项：只有一个可用取值、或等同默认行为的选项不提供。
      6. 开关写法：布尔开关用肯定形式；关闭默认开启的行为用 `--no-<x>`，如 `--no-quality`。
  - identity: naming-rule-4
    nature: normative
    decision: accepted
    content: |
      4. 一种效果一个选项：两个选项产生完全相同的结果时只保留一个。例如 `arch outline --format json` 与 `arch outline --json` 输出同样的 JSON，只保留 `--json`，`--format` 只用于选择 `text` 或 `markdown`（`arch snapshot` 同理）。
      用户先认为原写法（“一种信息一种写法……不同时提供 `--format json` 与 `--json` 这类等价写法”）模糊、要求举例，于 2026-12-20 确认此写法。保留 `--json` 的理由：它是全部命令通用的 JSON 开关，`--format` 只在 `arch outline`、`arch snapshot` 两个命令上。
  - identity: item1-check-split
    nature: normative
    decision: accepted
    content: |
      第 1 项（两个校验入口），用户于 2026-12-20 选择按对象分工（选项 A）：
      - `check` 只校验 Change；`arch check` 只校验 current Semantic Model。
      - 删除 `arch check --change`（已被 `check --change` 覆盖：二者共用 compileChange，前者只是目标模型部分）。
      - 删除 `check --contracts`、`--type` 以及按 Element 名单独校验 Contract 的用法，由 `arch check` 覆盖；`arch check` 的诊断已标明所属 Element，单独校验一个 Contract 的需求不大。
      - `check --all` 改为所有活动 Change 加 current Semantic Model，保留为整体检查入口。
      - 指导中 `propose/drafting.md` 的 `xirang arch check --change "<name>"` 改用 `check --change`。
      未选：B 合并为单一 `check` 并删除 `arch check`（`arch` 是查询与校验模型的命令组，失去 check 不合适）；C 只删 `arch check --change`（`check --contracts` 与 `arch check` 的重叠仍在）。
  - identity: item2-quality-assignments
    nature: normative
    decision: accepted
    content: |
      第 2 项（委派的创建与读取），用户于 2026-12-20 选择选项 A：委派的整个过程放进 `quality` 组，删除 `workspace` 组。
      - `quality assign <change> review|opt --project-root <root>`：从标准输入创建委派，结果 `created`（取代 `workspace review-check|opt-check … --assign -`）。
      - `quality open <change> --assignment <id> --project-root <root> [--resume]`：打开已有委派，结果 `opened` / `resumed`；类型由委派本身决定，不再分 review/opt 两个命令。
      - `quality import <change> --assignment <id>`：导入 Review 意见或 Opt 交付，类型由委派决定（取代 `quality review` / `quality opt --assignment`）。
      - `quality skip-opt <change> --reason <text>`：记录不执行 Opt；持久化取值仍为 `not-performed`（取代 `quality opt --not-performed`）。
      - `quality changed-files <change>`：自 `workspace` 移入。`quality baseline`、`quality status` 不变。
      理由：`review-check`/`opt-check` 会创建委派，违反“check 不创建”；术语表中 workspace 指 `.xirang/` 目录，与这组命令处理检出和委派不符；`quality review` 读作“做 Review”，实为导入。
      未选：B 保留 `workspace` 组只改名（workspace 冲突与 `quality review` 的问题仍在）。
  - identity: item3-preview-review
    nature: normative
    decision: accepted
    content: |
      第 3 项（两个“预览”），用户于 2026-12-20 选择选项 A：
      - 删除 `check --preview`，`check` 只校验。
      - `expected <change>`（不给 identity）的列表加上计数；列出 Change 的变化对象是它的职责（原本已列出同一批对象，只是无计数）。
      - `show --review` 改名为 `show --editor`（输出给编辑器集成的投影，Neovim 集成同步）。
      - 指导中 `propose/closing.md`、`snack/reconcile.md` 的 `check --change "<name>" --preview` 改为先 `check --change` 再 `expected <change>`。
      代价（用户接受）：Change 无效时不再能看到 `check --preview` 给出的“部分列表”；`expected` 遇到无效 Change 报错，实际流程中先修错误再看列表。
      用户理由：名称要与作用挂钩，让人看名字就知道作用，而不是另外记住它的作用。
      未选：B 只改 `show --review`，保留 `check --preview`（两处列表重叠仍在）。
  - identity: principle-name-matches-effect
    nature: normative
    decision: accepted
    content: |
      用户在第 3 项中表达的原则（2026-12-20）：命令与选项的名称要与其作用挂钩，看名字即知作用，而不是需要单独记住它的作用。后续条目按此判断。
  - identity: item4-details
    nature: normative
    decision: accepted
    content: |
      第 4 项（`--details` 多义），用户于 2026-12-20 选择按加入的内容分别命名（选项 A），不保留 `--details`：
      - `candidate status --details` → `--inventory`（清单、Build 历史统计、下一步）
      - `candidate check --details` → `--comparison`（与 current Semantic Model 的比较、差异、清单）
      - `record status --details` → `--reached`（间接受影响的变化对象，与 JSON 的 `reached` 同名）
      - `record check --details` → `--structure`（记录结构与当前模型的对照）
      - `status --details` → `--files`（列出每个 Semantic Delta 文件）
      指导中约 4 处同步。
      用户理由：这些选项不是“更详细”，而是加入新的内容，保留 `--details` 是错误的做法。
      未选：B 保留 `--details` 并统一定义为“加入默认不显示的内容”。
  - identity: item5-from
    nature: normative
    decision: accepted
    content: |
      第 5 项（`--from` 多义），用户于 2026-12-20 选择选项 A：`--from <path>` 在所有命令中都表示“从这个路径读取”。
      - `record create/update/repair` 的 `--from <path>` 不变。
      - `candidate init` 的起点改为三选一：`--current`（从 current Semantic Model 开始）、`--clean`（从空模型开始）、`--from <path>`（从目录复制，取代 `--from-path`）。`build.md` 中 3 行同步。
      - 保留 `--clean` 而不用更直接的 `--empty`：模型和指导多处使用 “clean Candidate” 术语，改名需连带术语，留待以后。
      未选：B 将 `record` 的选项改名为 `--input`（`--from` 与 `--from-path` 名近义异仍在）。
  - identity: item6-change-argument
    nature: normative
    decision: accepted
    content: |
      第 6 项（指定 Change 的方式），用户于 2026-12-20 选择选项 A：Change 是命令的操作对象时用位置参数；只作为上下文时用 `--change <name>`。
      - 位置参数：`status <change>`、`check <change>`、`show`、`expected`、`archive`、`quality … <change>`；删除 `check --change` 与 `status --change`（`check` 原本两种写法等效，违反规则 4）。
      - 保留 `--change`：`record bind <file> --change <name>`、`arch plan-remove <element> --change <name>`（主对象是 Record 或 Element，Change 只说明是哪一个）。
      - 指导中约 15 处同步（`status --change` 6、`check --change` 8）。
      未选：B 一律使用 `--change <name>`（改动面更大，以 Change 为唯一参数的命令变冗长）。
  - identity: item7-leftovers
    nature: normative
    decision: accepted
    content: |
      第 7 项（残留选项）按已确认规则处理（Agent 依规则推导、用户未提出异议，2026-12-20）：
      - 删除 `list --changes`（唯一选项且为默认行为，规则 5）。
      - 删除 `config --scope`（只接受 `global`，规则 5）。
      - 删除 `config reset --all`（必填，不改变行为；`config reset` 总是重置全部，仍需确认，规则 5）。
      - `arch outline` 的 `--format` 只保留 `text`、`markdown`，JSON 一律用 `--json`（规则 4）。
      - 复查新发现：`setup --force`（不询问直接归档退役文件）与 `update --force`（强制更新）同名异义（规则 3）。`setup` 的改为 `--yes`，与 `archive`、`config reset`、`completion uninstall` 的 `--yes`（跳过确认）同义；`update --force` 保留。
  - identity: item7-snapshot
    nature: normative
    decision: accepted
    content: |
      复查新发现：`arch snapshot --format json` 与 `arch outline --definitions --definition-depth 99 --relationships --metamodel --json` 内容相同（仅 `selection` 中记录的深度数字不同），指导中从未使用 `snapshot`。
      用户于 2026-12-20 选择删除 `arch snapshot`（规则 4：效果相同只保留一个），模型中的 Element `arch-snapshot` 一并删除。
      未选：保留为便捷命令并在约定中写明规则 4 的例外。
  - identity: t17-term-edits
    nature: normative
    decision: accepted
    content: |
      T17 的用词替换按术语表第 4 节机械执行（Agent 推导、用户未提出异议，2026-12-20）：
      - `skills/explore.md` 标题 `# Explore design guide` → `# Explore design`；同文件 “Decision Recording entry points”“the Decision Recording protocol” → Decision Record …。
      - `references/records/use.md` 标题 `# Decision Recording Protocol` → `# Decision Record Protocol`；“Decision Recording is the shared method for preserving …” → “The Decision Record mechanism preserves …”。`references/explore/summary.md` 的 “the Decision Recording protocol” 同改。
      - `skills/snack.md`、`propose/drafting.md` 的 “configured decomposition method” → “configured decomposition guidance”；`model/authoring.md` 的 “Project methods select …” → “Project decomposition guidance selects …”；`model/decomposition.md` 的 “this default method” → “this default guidance”、“A project-specific guidance file …” → “Project-specific guidance …”；`model/decomposition-authoring.md` 的 “clarify the method” → “clarify the guidance”。
      - `skills/apply-change.md` 的 `[[skill:propose]]` → `xirang-propose`。
      - CLI 文案：`src/core/hooks` 的 “guidance file” → hook guidance，`config-fields.ts` 的 “decomposition guidance file” → decomposition guidance；错误码 `EXTENSION_KNOWLEDGE_UNREADABLE` → `EXTENSION_GUIDANCE_UNREADABLE`。
      保留的合法用法：commit guide（`git.commitGuide`）；Experimenter 的 “Choose the method yourself” 与 isolation method 等工程意义的 method；instruction / template 指 CLI 投影的 instructions 与 templates；日常意义的 “user instruction”。
  - identity: t17-skill-fallback-path
    nature: normative
    decision: accepted
    content: |
      T17：删除定位 skill 文件的兜底路径，只依赖 Agent 工具自带的 skill 发现。用户于 2026-12-20 选择此方案（选项 B），并确认以下措辞（只删路径，其余不变）：
      1. `guidance/fragments.md` 阶段 skill 开头：
         原文：Before doing stage work, load the xirang-common skill from this tool's discovered skills or from ../xirang-common/SKILL.md relative to this skill file, unless its required guidance is already available and current in this Agent's project context. …
         改后：Before doing stage work, load the xirang-common skill from this tool's discovered skills, unless its required guidance is already available and current in this Agent's project context. …
      2. `guidance/skills/common.md` 阶段表下方（用户确认“按同样形式修改”）：
         原文：Locate the skill using this tool's discovered skill location, or the explicit skill name as a sibling directory of this skill: ../<skill-name>/SKILL.md. Use the declared mapping; do not derive names from titles or invent tool command syntax.
         改后：Locate the skill using this tool's discovered skill location. Use the declared mapping; do not derive names from titles or invent tool command syntax.
      背景：该路径随提交 `1827ec2a0`（2026-11 引入公共入口 xirang-common）加入，作为工具不能按名称加载 skill 或 skill 未登记进发现清单时的兜底。
      已知代价（用户接受）：依赖各个受支持的 Agent 工具都能可靠地按名称加载 skill，这一点 Explore 时未确认。
      未选：A 保留路径并在 T17 规则中写明“定位兜底路径不属于引用 skill”。
  - identity: assignment-commands-rename
    nature: normative
    decision: accepted
    content: |
      Element `workspace-commands`（委派的建立、复核与改动路径查询）概念边界不变，改名为 `assignment-commands`（标题 “Assignment Commands”），父节点不变，Definition 中的命令写法同步。
      依据：`workspace` 命令组删除；术语表中 workspace 指 `.xirang/` 目录；用户确认的“名称与作用挂钩”原则。
      Agent 推导，用户审阅 Design Summary 时未提出异议（2026-12-20）。
  - identity: acceptance-criteria
    nature: normative
    decision: accepted
    content: |
      用户于 2026-12-20 审阅 Design Summary 后确认：
      1. `docs/cli-conventions.md` 含 6 条命令与选项命名规则。
      2. 新命令与选项按决定工作；旧写法作为未知命令或选项被拒绝（如 `workspace`、`arch snapshot`、`check --change`、`status --change`、`--details`、`--preview`、`--review`、`--from-path`、`list --changes`、`config --scope`）。
      3. `check --all` 的结果包含 current Semantic Model 的校验。
      4. `guidance/`、`docs/`、README、生成副本、Neovim 集成与命令补全中检索不到旧写法；测试改用新写法。
      5. 指导中不再有 Decision Recording、指代工作指导的 guide、`[[skill:`、`../xirang-common/SKILL.md`。
      6. `check <change>` 通过；归档后 `arch check` 通过；`update --force` 后无生成差异。
  - identity: risks
    nature: informative
    decision: accepted
    content: |
      - 自举：本 Change 改的是工作流程自身使用的命令（`status`、`check`、quality 委派）。实施期间流程命令一律用分支 CLI `node bin/xirang.js`；Review 使用分支 CLI 与分支生成的提示词；合并后重装全局 CLI。Exchange 的 `context.json` 与 `.quality.json` 不保存命令字符串，已有委派不受影响（Explore 核实）。
      - 删除兜底路径后，依赖所有受支持的 Agent 工具能按名称加载 skill（用户已接受，未验证）。
      - 用户脚本中的旧命令直接失效；changeset 逐项写出新旧对照。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects:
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
      - name: 保持 Agent 与 CLI 职责分离
        body: |-
          CLI SHALL 负责可确定性复现的操作，SHALL NOT 替代用户授权或 Agent、Reviewer、Optimizer 的语义判断。

          - **操作需要目标语义决策**

            - 输入不足以唯一决定目标层级或行为
            - CLI 报告问题而不创作或规范化语义
      - name: 提供 Neovim Change 审阅投影
        body: |-
          `xirang show <change> --review --json` SHALL 只读编译当前 Semantic Model 与指定活动 Change，返回供 Neovim 审阅的结构化投影。有效 Change 的投影 SHALL 包含该 Change 三分区中实际存在的全部 Delta 源文件；每个源文件 SHALL 恰有一份对应的完整当前模型文件文本与一份完整 Expected Semantic Model 文件文本，并保留该模型文件中未参与变化的内容。源文件条目 SHALL 保留 entity、identity 与 operation 信息；Relationship 条目以 `source`、`kind`、`target` 三元组表达，不使用控制字符或前缀拼接的身份串。投影 SHALL 包含 Change 中实际存在的 `proposal.md`、`design.md`、`tasks.md` 文本。模型两侧文本 SHALL 使用同一确定性序列化方式；Relationship Delta 文件对应完整关系容器。该模式 SHALL 返回有效性，警告与错误进入 `diagnostics`，且 SHALL NOT 写入模型、Change 或临时文件。`--review` 是编辑器投影，只与 `--json` 一同使用；单独使用时 SHALL 非零退出并说明须同时指定 `--json`，不静默退回普通 Show。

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
            - CLI 返回普通 Show 的概况、对象级改动列表与 proposal，警告和错误遵循统一 JSON 诊断规则

          - **未带 JSON 的审阅请求**

            - 用户运行 `xirang show sample --review`
            - 非零退出并说明 `--review` 须与 `--json` 一同使用，stdout 不输出 proposal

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

          **用词。** 输出 SHALL 沿用模型源文件的词汇：对象类型为 `entity`，身份为 `identity`，需消歧时写作 `<entity>:<identity>`；`kind` 只表示 Element Kind 或 Relationship Kind；Section 标题为 `title`，计数为 `counts`。Relationship 一律以 `{source, kind, target}` 表达，文本写作 `source --kind--> target`，箭头为真实方向；反向遍历写作 `target <--kind-- source`；不得以控制字符或前缀拼接身份串。Delta 操作保持 `ADDED`、`MODIFIED`、`REMOVED`（选中而未改动的对象为 `UNCHANGED`），其他状态枚举用小写连字符形式。

          **缺失、截断与部分结果。** 集合字段 SHALL 恒在，没有内容时为空列表。对象内可存在但本次未输出的内容 SHALL 以 `included: false` 显式标明，不以字段缺失表达；由命令选项控制的整块输出（如预览、路径、`--details` 明细）在未带选项时省略。截断的片段 SHALL 标明 `truncated` 与原长。调用失败时 SHALL NOT 交付看似完整的数据；命令允许交付的可计算局部结果须显式标明不完整。给出待办或未完成项的汇总时 SHALL 同时给出这些项的 id。

          **诊断。** 每项诊断为 `{code, level, message, scope, affects?, suggestion?, cause?}`：

          - `code` SHALL 取自一张显式登记的注册表，按“领域 + 对象 + 状况”构成（如 `CONFIG_VALUE_INVALID`），不使用 `COMMAND_ERROR` 等泛化代码；无法归类的意外异常使用 `INTERNAL_ERROR`。
          - `code` 表示发生的事实，`level`（`error`、`warning` 或 `info`）表示它对本次调用的影响；同一事实在不同命令中可以有不同 `level`。
          - `scope` 为 `{kind, ref, file?, line?}`，定位诊断所指对象与可靠位置。
          - `affects` 列出受影响的 `data` 路径。
          - `suggestion` 是字符串，只在有针对该问题的具体处理时给出；不以与问题无关的通用建议填充。
          - 由同一根因引出的诊断以 `cause` 指向根因，不并列堆叠派生错误。
          - 修复模板路径与给 Agent 的修复提示在一次调用中只出现一次。

          **语言与写法。** 帮助、消息与诊断 SHALL 使用英文，并遵循 `docs/cli-conventions.md` 的文本与对外命名约定。

          **文本呈现。** 默认文本与 JSON SHALL 是同一数据的两种呈现，标签与 JSON 字段逐字对应，任一方不多出或缺少信息。首行说明结果是什么，有结论时同时给出结论。多行值缩进成块，不内嵌 JSON，不出现 YAML 锚点。诊断影响 `data` 时，stdout 末尾 SHALL 加一行 `# <N> <level>(s) affect <path> (see stderr)`；追加指导以分隔行标明不属于命令结果。

          查询 SHALL 返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新身份、委派上下文与 Candidate reviewDigest SHALL 作为必要结果返回。完整 Contract、snapshot 与 review projection 的请求范围 SHALL 完整保留，不自动摘要或截断。导出位置与 completion script 等必要结果 SHALL 按命令的实际交付职责返回。

          CLI SHALL 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate reviewDigest 的精确内容绑定，不以输出精简移除这些机制。
      - name: 保持非交互输出简洁
        body: |-
          非交互调用 SHALL 不输出 spinner、加载进度、颜色装饰或成功装饰文本。真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留。显式请求详细信息时，输出 SHALL 仅展开该命令请求的范围，不因 --json 自动增加额外内容。

          JSON 模式 SHALL 在选择、确认、读取人工输入或启动交互式编辑器之前确定非交互策略，即使是 TTY 也不询问。缺少必要参数、确认或非交互输入时非零退出，指明缺项及取得授权后的合法重试方法，不执行待确认操作，不隐含同意或强制覆盖。命令约定的文件和管道负载不属于人工交互。默认模式按环境与命令选项决定是否交互。
      - name: 配置发现与只读检查
        body: |-
          CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

          只有 setup 创建项目配置。update 保留原文件，不按版本迁移或修复；不兼容输入须报告，不能静默当作未配置。必要配置引导不作为泛化成功装饰；默认在 stderr 提供，JSON 模式纳入 `diagnostics`。影响所请求数据的项目配置错误及普通加载警告 SHALL 在该条诊断中直接要求 Agent 在用户尚未决定时询问处理方式，不能以回退或检查结果代替授权；与本次请求无关的配置问题合并为一条 info 诊断，给出数量并指向 `xirang config check`。
      - name: Semantic Delta 制品身份
        body: CLI SHALL 以 semantic-delta 统一标识内置 Change 制品定义中的三分区语义差量制品；状态、依赖与 hook 点名使用同一身份。`xirang hooks --read semantic-delta.before` SHALL 取得该点内容；只读查询不改写模型、Change 或配置。
      - name: 命令帮助
        body: |-
          CLI SHALL 统一通过目标命令的 `--help` 提供命令帮助：`xirang --help` 显示顶层命令，命令组的 `--help` 显示其子命令，具体命令的 `--help` 显示用法、选项与输入要求。顶层与各命令组 SHALL NOT 注册 `help` 子命令，也不提供 authoring 等专用帮助入口。

          命令帮助 SHALL 只说明如何调用命令及其接受的输入，包括 CLI 会校验的条件；SHALL NOT 包含 Agent 何时执行某项工作、如何处理用户裁定或失败后恢复等工作流程指导，这些由 skill 与 reference 交付。

          - 用户运行 `xirang help` 或 `xirang help authoring semantic-delta`：报告未知命令，非零退出。
          - 用户运行 `xirang arch --help`：列出 arch 的子命令，不含 `help` 子命令。
          - 用户运行 `xirang quality review --help`：显示用法、所需委派编号及导入条件。何时发起 Review、如何处理发现由工作指导说明。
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

          `xirang arch check --json` 在有效模型上返回 `success: true` 与 `data.valid: true`、检查范围及错误与警告计数；`xirang arch check --change nochange --json` 因 Change 不存在非零退出，诊断为 `CHANGE_UNKNOWN` 并列出可用 Change，不返回 `valid: true`。

          #### 校验结果与入口名称

          对同一活动 Change，`xirang check --change demo --preview --json` 返回校验结论并在可计算时提供预览；有校验错误时即使能预览也非零退出。顶层、`arch`、`candidate` 和 `record` 下的 `validate` 均按未知命令处理，不执行校验。`config check` 和 `extensions check` 仍各自校验原有范围。
      - name: 按现行格式诊断制品
        body: |-
          CLI SHALL 对其实际读取并解析的 Agent 编写制品、Record 和配置按当前格式处理，不转换旧格式、批量重写或推测意图。适用于 Change Plan、三分区 Delta、Semantic Model 与 Candidate 源、设计记录、项目及工具配置的共享读取路径；单项、批量、状态、校验及写操作前置读取遇同一格式错误时同等交付。仅在解析或格式校验报错时，CLI SHALL 给出实际来源、原因、解析器已有的可靠位置、取得对应现行模板的方式及以下简短提示。诊断不内联完整模板，不另写 Expected 格式说明。

          项目配置按配置裁决规则处理。对其他可由 Agent 修复的制品，提示在授权内对照现行模板保留原意、修正并复检；意图无法可靠确定时先询问用户。

          CLI SHALL 保留已有的可靠行列、字段路径或字节偏移等定位信息。没有可靠位置时报告实际错误，不猜测字段或伪造位置。诊断无需推导或回显最小原文片段，不得泄露无关内容。YAML 诊断以解析器可确认的原始输入结构为界。直接书写的字段名保留原始键段。别名用作键时，消息和字段路径等只展示可核实的来源位置、别名或所属字段，不展开所引正文。受控写入附合法入口用法。文件原件按权限读取，受管 Record 提供受控原件读取。stdin 原文由提交者保留，CLI 无须回显、暂存或提供重取能力。解码失败不得用替换字符冒充原文，写入失败保持既有数据不变。

          CLI SHALL 统一维护与当前格式同源的模板，允许按需获取。无法可靠判定具体类型时，给出可选模板的获取途径，不声称已确定类型。未发生解析的纯列举不新增解析。成功、合法待办、单纯缺文件、权限、引用、上下文变化或业务门禁失败不附格式修复材料。CLI 生成的内部状态不属于 Agent 源制品，不开放对 Quality 等内部文件的手改权限。

          全局工具配置无法解析时，按所选模式明示问题、修复提示和全局 JSON 模板获取方式，读取时提供安全默认值，不把回退值写回损坏文件。项目 YAML 无法解析不返回伪造的有效值。
      - name: 诊断与下一步行动
        body: 每条警告或错误 SHALL 在诊断本身说明发生的问题与已知影响；存在针对该问题的可执行处理时在 `suggestion` 中给出，不以与问题无关的通用建议填充。默认文本与 JSON 表达相同处置边界。能确定的制品格式问题引导在授权内修复并复检；缺少前提指出如何满足；缺少授权指出由谁确认及确认后如何继续；项目配置问题指向用户决定。保留业务专用修复信息与可靠定位，不虚构事实、不泄露无关正文、不授权绕过保护。诊断为判断提供依据，不替用户裁决或代替 Agent 判断进度。
  element:interaction-surfaces:
    declaration:
      identity: interaction-surfaces
      kind: element
      parent: collaboration-structure
      title: Interaction Surfaces
      definition: Interaction Surfaces 是 Realization 中供用户与 Agents 配置、理解和操作息壤的交互界面体系。它建立和维护息壤项目、项目配置与 Agent 工具集成，提供确定性操作，并呈现 Semantic Model 与 Change-derived information。
    sections:
      - name: 维护项目与工具集成
        body: |-
          Interaction Surfaces SHALL 建立和维护息壤项目、项目配置与 Agent 工具集成。

          - **配置项目**

            - 用户建立或更新息壤项目
            - 界面维护项目与所选 Agent 工具的配置
      - name: 提供确定性操作
        body: |-
          Interaction Surfaces SHALL 为 Realization 提供确定性操作。

          - **重复相同有效操作**

            - CLI 接收相同有效输入
            - 操作产生一致结果
      - name: 不构成语义来源
        body: |-
          Interaction Surfaces SHALL NOT 构成新的规范性语义来源。

          - **界面显示派生信息**

            - 界面组织或布局模型信息
            - 规范语义仍由 Semantic Model、Change 与用户决策决定
  relationship-kind:consumes:
    identity: consumes
    body: ""
  "relationship:neovim\0consumes\0cli":
    source: neovim
    kind: consumes
    target: cli
reached:
  element-kind:capability-specification:
    identity: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    body: 6e8fb97b9ef99b80689ec160aabb64add4cbb4819007783663dda50b2f22603f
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
    definition: 25bb990244004f83f5e7fbf345d4bfd06829680c53675808f0b6038c2060e201
    sections: 1517d37ceaa63d0783979f7c6aaf7cc34ec059007483708b04944afca49e67fc
  element:agent-exchange:
    identity: daef7b1a1a9f0bce26688a5dd06f15e6d61baa10deed3357e27dc61b8820567a
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 957856217ae8325d4eaba8d64ef4988ed21a6c885ccbcb613b67b065ab8ed5a8
    definition: b05b7b3ab23aea22b44b4b40a7ee5f3b87e2b33d373e2ff8ea1232a745862334
    sections: 3314172b467a80b594daec5e954a695354b74e69f0bc949bcc89f921c2cf1d1e
  element:agent-prompt-guidance:
    identity: 62bf6ecfb80ff56772e548c10b3b054310fd9c24bfea6ab9f867693bc6335d8c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 348f3748f8fd98ae9746067d1f911aaec1e0df75869c6cce8128b69c991ce3d3
    definition: 230d9f1062ec355174ef200bb06be1868152ede06d6409c1eebeb176777cf1e6
    sections: f4413478bf1da211a9734b65c3f9d16f63da713b6c2f9c61ba4fe0f7075e9ef6
  element:agent-tool-integration:
    identity: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 67fa6993a637d1c89cdd72412962280d2f3a96b41376f612d5af38d86cdd3110
    definition: 2e657b49272cd433f90106d346a319cde5bc7c8f2ee15ddbb2f8c9610c3cee05
    sections: 5dc04e9cecc23b95f533e910fccb0a3bb72ae1b65800c5960262459e22b07874
  element:agent-workbench-projection:
    identity: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 4d014b54a3cd99e6ba969e68afeff21c76fb840b4f91d48a83f9528824f64b1f
    definition: 3035fc0a05cee29e5873439de14bc7120545bc5afc4f57f42a29be7936889bb9
    sections: acfb0916ef0e8db75e37872129c9881e378c5d537d89856ee9d7972ad30c275a
  element:agents:
    identity: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 21cf98a292e9401545813f9dce5eb1fb63e96c9701376b931f0bd7ed326b78d6
    definition: 80da8396b78f729e35a514911ddc37d9cad1cf4b6a557f81b9591bd1f0f0a73c
    sections: 9be7fbb0b396f807e9b57b091465714359dee8a41601a6643969c1dc8da2db3e
  element:apply:
    identity: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: 417cf9c08b0b8d6c7b661371dbe0bfc75445bb4b2a1ca626afd4e4ca1dcbd8d1
    definition: 874b6e5fbfab53a2e3bb9814430a1b07e58cc72a0254871ae5434a4fadb47c7b
    sections: 70a5c701d44fdf4c3b9b049b0a8e34a3e342fb290302e14e8e6a423962a73783
  element:apply-quality-integration:
    identity: 75da9390cee58efcd225244ebb7924de856e0ade9f0951590e0b9a0e375cfdb4
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: a1243c16f7896d658b258ad91c0c9265d17ef73a30082f5024bcc81472b25d28
    definition: cfb66bdc0402137797930867582b6dc46bbfdf787cc77c072d0415828d7e809b
    sections: 91a0dac9869ba6ef9c3a206aa39abb44504a958ec76aedd07173b8f4dc3c59a3
  element:apply-role:
    identity: fa9b7ee342cdaf2ceee230b7787c22057947d0861679566524853aa89bb470a8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 656c41de4a7abf365a6e9a3c33ab7fc12c26069a1cd0448442c20cb4f54e273a
    definition: 011a59f3f31549605d83cffd62179bf68f69b23a6f7fb4d77209e069b9236ef8
    sections: c0ef8d06d3be7872226b30cee47b3c7c8cdd5b13b306ac282c7536ca407d12f8
  element:apply-workflow:
    identity: 5a356230cad55254a6d462284b700a018a86a15c779462718ca9fecd15906a57
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 53fe65fe9eb2970a85cf63355e262ee65c15e027393753872f5d5aac00f0132f
    definition: 7fbe024bda3f8bcdd2fe2467fb2e2c830d5c628aa0893dacb57efdb82be06f51
    sections: 6296429ea151647f138ecfdacc4735b568e04abfe8e259a72fca1bd47c134061
  element:arch-impact:
    identity: 5b63302a46d9a58567fde98c524260ea77d74acadef1ec167c72914c87201496
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9400b14993bda271ba3e2197cf5ca102f7d3f312b6436cbe3f08dd02c3b66d83
    definition: f51bcb1a6fc94c2ad65ee9af00052a77cf97feb61e3c3d4aad467ed84e619c71
    sections: 03c5e1cc234034f4f3ccc9d0843d20a6b5be4765b5d1d1b2b407b461e17749bb
  element:arch-outline:
    identity: c83a1959fc5522b7d40adf551407a8fe5d1958c3e418e0c1fdbca9811399fe50
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 51650d2eb8e3668c45cb6cd5beda035bbbb7f9ba1ea9caa597dc88d85231e4e1
    definition: 02bd8163291bb5174ff092a23a6795fee15b42ee445066b9c0c5db1dbdb6afbb
    sections: ee0a56cd1c1d1c4b47812e9856dcf2c789ca6095e36f4f3a1b99c648ab518df9
  element:arch-plan-remove:
    identity: d04a55fa6e6f0960af581ad8030f3cbd422043006de1953668a4d44f1902b7f1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 73148aaf280cd51735652cfa818ba8488d03df08f74552a0ede9179b2b9f9354
    definition: 3f94e6b1a3136603d0c1bfb215fc7621aaeebc5291a3d44627dd8bf300f949ed
    sections: 1f706d8f1f82ccec1f31dc68c976e7eed114fde27a94e4faf4cc429ea9d85ea9
  element:arch-query:
    identity: eec4765ca7404ab5a2c492d29a001335fcb46bdf6643f96bfda0bc75c825be23
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 42fb0fd5426770c4c36ec20938d03e91996fe98609a277205f50ab9abfead92d
    definition: 6f76b7eb21abc07b2440396f623b97916267f10f8d07eaef255c8a4b2910b3cb
    sections: b9a9ee3f9db1796e6fce1d2b8186a47705f61c66fa64484a87183f0b9ced8cd3
  element:arch-search:
    identity: 4b2a55ac4d236471bc1ee565b81770e4b4b807e0dcc0d887b8560edf1fff989e
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a6076f1d0e38fab34102f669e76dee6dcca2fe8174aacd749a02160ebb79e92d
    definition: 133a45428649bb49c3924b85449184b2e49ff2668ec1d82413ffb59bb22b3f37
    sections: 48e1a157417c6673e57d9cc0ccfaeec0fde0eb25cb8ec85700217c0a2fc56ad1
  element:arch-snapshot:
    identity: 45374da2bf0aafe1662b251a92815f2439480b26beeddc16ef77f61b80f7dfea
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e3a0da5ceb0c4f3bc0ce6c373cae8cde53cbc7261e87cff69a1d452a51eda55b
    definition: 2cf64c9290fc55c11b5194aa8416748dd45ad251baff13f85d7d8920bb45ff65
    sections: c90b5189ea667a83e4bb5784e70c4c0dedaed4c8c8f28c03689173b5ba30f6b0
  element:arch-validate:
    identity: 8690888e4c79e9b6d9d393ef1df2997d0c78f210933edf6d7bfa52b061b943a1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 8793ac3d384dc3b43032fc1eb5e2ad1f915930f025af951d4c6e5e2ea8150e85
    definition: 3c926199afbf72a9802bb6ea1be5cf902307a842f859bb816714b09dbf4ae847
    sections: 6352fb155d24cebc02e291f0f4a0fb033338d97db8a00c7256c4b901f18d4ee2
  element:archive-role:
    identity: 39b74c6f1eb26ed311ff58539d0b5d81cb051a006b6f6ce1051bdc4b8aa2eb20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 0d7a5516af65293799608363a561a803504ae319cb3bb19f24bbadf3d6eb0a98
    definition: ae46813545465754af16bb4b2e13260a1c4ca070055c1ee28179b9e4f4ab7950
    sections: c92aded4591b81e7ccb13113a31bab2cc93e5ff4f93c0825525cc077f964a695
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
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 2d72472cbd876325da8d187e464b440a38b93f20d76fef2d80cb6d57732aadbc
    definition: 8d1fd7bf676e900b8644aa42c07fb269bccf67b1bb7c10ac3f4e80c9d477499f
    sections: bd8a086aa57d53050aaea52ce7446dcef5f68523e05c88ddceb84b384b490941
  element:authoring-conventions:
    identity: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 3807562bebb9c6d8304f8b67c6a1091b533ab61a1b0543cec61869509493f446
    definition: 06c5b6594f3552aef7fda685323d2d441bb0bfd4620a173db3e3d86e3f49b4e1
    sections: 15a8bf0d02fa168b0486896e67285767932bf5fbeff3bf040133372f7bfe05e0
  element:branch-isolation:
    identity: c4fc9fab1e60ffb12f2cce1f9a55870188e7bf76b7f5652540a4d2dd769b9229
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    title: cd3859ddddf26adf7871be51b76428c146a1ff51870e5d0339563b3e12231262
    definition: d1eeb4100802855c4f84346410b3bda6d0f32df895dc2eeb23586e2914ec502e
    sections: ea762a4e64ce03c880348f0c9b2fbf882ac8e6633ad7113cada465399b3faf87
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
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9d55959e9ace19b5a748dfa07b533f95d870b66191f97603fcd14de89284d32a
    definition: b6ed7703666296baeece3c497e867b1abd17c809e5bc6c96ca131772a2c0d162
    sections: 3d95569b05cdd4df251897bade570256be2a4d69542e53dd75aaa72ab70cc35c
  element:change:
    identity: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: a6b1ba0f36034cb8a7bd6177d21ed52f6411741070965d34871e1f949c8458c7
    definition: a4d1dc4947b4be33d12d531cc8442e0ee456c23cc6bd819111872bf9c2c0ac67
    sections: 73c612035329a353c40ba6a8c7b16ff2414aebc5ce6e8fcd22383acc2650f4a7
  element:change-archive:
    identity: e636deff29a5f4c9736b06529f3637241bc7b4723d0ef9b4f5443359904d786c
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    title: eaceb283c9fa761daa75490628a22d2725095c9c6f4fa4c8c021e9cea662b6b0
    definition: a4f0f5b102042c80f08671411cb43433ee7ed7d508abed5ae3f4d6caafaf2a89
    sections: b0b6127ecaa32b58d6c0e2d979eb59dbc3e9dc7be3c08a81586d4485ca292625
  element:change-closure:
    identity: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 51e53fecae3107e402a3289a856656aba69599ac6f40a0e2c51ba8d6322fdaa5
    definition: 5a49e1ceca4607263ed7c002a1b2049943ccabc71d94eae1caccde989161018e
    sections: 54121f0742ee288175611e7a7eddb4ce3521504d75f37cd4c59354050825a9af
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
    definition: dd0c1b935664fc0927ff72e7056280cd987e6228bda305348ecda2e6d152a965
    sections: 68ee15f429ffec7a0642452ff3cff377aec17b4de1252ab09f1debec2e4e5b90
  element:change-plan:
    identity: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 8f9db307efd65815895b439ec910cb2765e097c7d45b30177ce86b48900cdf44
    definition: 8f8067a1c7b95ec2371187ccb4d6fe4a8ead5523b412d15f5fbcc1c00d27d3d7
    sections: 4991ba7e0543300194a57db2c06b8c438ef6ec3faecab06dfbb45b3c0782ebf6
  element:change-realization:
    identity: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 08be0bf45ab651b00bf2601bf363244735c649ee5f80e67cf30d6edc42afc3dc
    definition: 163ff24522b0a0aca417a39bb798d030b183920621b2bcea1e31694dd6e0c4b1
    sections: 035553ab2a44c142b51d00e02dcddb62bdcc18712f6c16efaad5f7ad8a01cae4
  element:change-sync:
    identity: 3bebd566e05278671b5a98ceeab2a79d67df9c7ca26733b1cd944da644ddddd2
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    title: 600dae25da404c60378eeaddd68133c2c5d3fd4c4646801eb7a590e2a99f990a
    definition: 436cd4e7b7c9c864c5dd97fd61b1b30f128624fec652e571d9673b80efb6cc3b
    sections: 8f42e86fc05192d115d6d81e14b8bc7eec41b901033ed169972cd05d05b42ecd
  element:collaboration-structure:
    identity: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 8edab7f0c381469c842fc0b70332aeed7ec2a8a7f847c100779425e07899d585
    definition: b2999aed10afd5ef869d1fcca6de2b80b7630618a510eb4d37da8a79b2298b03
    sections: b028f2a891076732c330cd8bc7fd8f16de93fdf1a4c7c47aa0cabd8f89f5718d
  element:command-reference-consistency:
    identity: d8dd3d75e92234d7803b636a53ddf5880a896e7822d7c358fc01167a56bfdfa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: a2f78953ecba4e27f68ad2628167007d998b59a0fb0404eaeeb3643e6e81637f
    definition: f2af96cc4c09567defdd7e379c3ea681a12e36f707647bdfb501e3da2078f4de
    sections: 37e344a1d9ffa6f522e71fa5b85b042748a8b9b166772a2682b80e342766079a
  element:completion-command:
    identity: 0c8e46fbf8cee3e7aac234711e0fdcf6f9e1f579d65449bf45693842704124d5
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: b6dacdc32542e12ce4883400da1f37570fc297c71dddbfe1d11eb8745ecf4599
    definition: 32afde3ddbd0b08cae24a64ffb57c1d8b3b15da842190e6686c556a84c7ce5fb
    sections: 0cc8a73bb63e377b8e1d601393aa3241d9ceb74ee6f55e820137c3fc037306a1
  element:completion-introspect:
    identity: 1374009876bb4122a0b95d9e89b58a3c59462bb7a9c571e01c0121300b9ff78c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ec008c1a8836b31f9e5230de7cd7d87992e254be18aa2574dd3ca3058b9e3510
    definition: e486977c94c363b476b46091dcec6d326f4fac10eb58a15c21f9cdd1d592e0ee
    sections: eee69ce62082d24aeb04ceb54af099366934e99138fd4b3bc48d9e039f7c4d27
  element:config-command:
    identity: 581fd96082a01af79f6e20d1701b7d02d9770dd75d34d1e996aa9c3222c3e71b
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ca3e4fb40a9be0c7c26cae50599d5e17b828ed8120690082207a0826e769cdb0
    definition: ec9e87548d39a16ee01dead6b4fc2a5476610db5af313373236d310148efb8fc
    sections: 97883b8d314343fce4a5dc19291503f166a1f76dbd85b9c436e51a65d5993858
  element:confirmed-design-record:
    identity: 24fd0ff9358f15a185383104c480adc9c3ca5b790cd2d733939117b7fe0740cb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2aad0bb9aa1aad5e04172ff95636b7dc399c29d162513ded67e00f7141ef97b8
    title: 4d9dbbcddd08d7863a3bf70b71f41df9024fc80e15a21ffbbb990e9791428d8b
    definition: b9fa0d7532680fc42736e48180ad6b6cb33642000f438e32649453c41fffb742
    sections: 4e723e1f09dc027b601448f4074cb1af29a2c9644e2eedd5411cfc63edb43e9f
  element:delivery-validation:
    identity: 810d042b7634474e842a6b24234b315e3394f1ad73231faf156e182b8f2f51be
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 180cee4c08f03db82675dba097fe019df72fed505cf40b838169727830e46d70
    definition: f348fd21913e503737f0892ea7f6c5c862cd6d46dafcfb410dada2854cb5a801
    sections: eb89f19fd8d9f87cde74aa0db7dfe3d278fde55cc0bf35873be7478e7ca57541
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
    sections: 96a30429d870402cc60516e44ce8a74190db0a03cb3213921d5d77722c2464af
  element:design-record:
    identity: 2aad0bb9aa1aad5e04172ff95636b7dc399c29d162513ded67e00f7141ef97b8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: ec9e9ed66443d057047bfaab5efb937784e3302231c2f4d796a54a38d90d88a5
    definition: dfd4cd1bb2cb2e907f435af9eee925f9f0370bd33a02ab1418bfdad1b3bc9640
    sections: 1e818e8ead7901dc90bdb683539133ef3f19d9e1970629fcbb7079509fc1a4c3
  element:design-record-operations:
    identity: cfa940c1dd5001488530b8f6327aa421e770558b61d9c072965312e8d2c754ab
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: c2a7de81db2aab654838f9d80b225fa4f992bfbff727971a1fb4e9fbc164c8be
    definition: 5a426fb6f504e81fa429455a1d92b8bfe702a430de42a0eae31564226a545569
    sections: 48683da07113f4302a54c788abb85484afd3fd119e462b65be4450559948ef41
  element:deterministic-operations:
    identity: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: a7adb063c8258acbcd408b30054dcfcd3edb31a4990ed54c7b269298e61275c3
    definition: 89c1f49bda7a0566cb3a2250caa262e5a614c4fbe6c378ff90491035f2cd99a5
    sections: 07dd1ca39f6140652ea10f29f048d33970d56f1523137c59410940781ee53d97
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
    definition: 2079f85dd73fb01f757c616d75cdf2665bd84e9e7e7628c6e0c1e1a53081f701
    sections: 827c5827b3d2275fe8f278c1a1a75f580a577aef56824cf83d2288851af21e71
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
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 0e55e3c2a43171041f1a16d9f2539df73acb7feef86e31223638585bd5ed57b1
    definition: 674637d08a3f00a9011786a6d1ddaf5066df055860b6904eec32c65e3881a780
    sections: 11a4c03a6b1d6ffd7f584b412778cef02f46f53ccea908a415f7086f4f0f0dea
  element:experimenter:
    identity: 3d2e597c3a9a9cf648fa7f1c77c6203f14fa60b2563fab5df8aad8f5705d5ff8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: d4f82eac168202819b862406f5aee199801adfb0206cdc41a2967f49ab3fe084
    definition: 4984cab25a51d8db3e7a306a01493df7deedc9de2cb96c98274e566737fcbf3d
    sections: 0024b7b3fe3b20d477d6a42c2f610d041d1427662ed903c2196c147c4b37f2dd
  element:explore:
    identity: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: e3abd89f854ecdf2057ff5efc6248d1047d33d11db8b2ccbec8aedd1c2c45cdc
    definition: 90ee5778307664cc0c79b5450ea360bc4e8655acfc75fcfeab2ade413d557f28
    sections: 77fd5de255ce19c91726df6a15e5e571b54c73e57cbac55e47840bc55b7dc76c
  element:explore-brainstorming:
    identity: 183bd0d2382233e40d4b0b3a64f8d6e788329a9b110ad5f6749bbc0be4726186
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    title: bafab4d00dd045c46dc85530df2b92c7300b77e6d5cdb5318a303fcb68da0339
    definition: 2bf10072456405ab3af3b85551ef70063ee253f1ab8d4c0ed1d01eeff0919322
    sections: 23b2e8b4d558f0d730831db836aac773085d516afac3375f264f2562a0ead519
  element:explore-role:
    identity: 48aca3b2253a00feb85af263f2afdc140498a18b2398162197a08a420b4a5a87
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 1a7fa1b41f8ac15976bfd880124312c8c2719c9b0cccbbd64daf1e7f3fab3af7
    definition: 1d5d4c202c7fd77dba6d192a8b1102a8ca80123e9871129558e7e6c0a76039ae
    sections: 2079d027ff8a855220c9f3ee6a83a889552d1ae83b9091ef7e3ca1d50415b402
  element:extension-mechanism:
    identity: 3eb4f2bd108dd63bfc8d4c7c58c847e932ffe913e4f54583bb7b0aafeffee303
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 61a8af7c9ddfd63b5250d51ff28c7083f75d8a3720ccb94bebadcfbc5e666922
    definition: e92a3fa50178e91d89b3a2c3ff31dcb6d8001c6e8cfb8c77136e8532c5971668
    sections: 1c4c7a524db0497a52e234b3e2c11371484bba09e3b7f4af48ae06f99e6044f1
  element:extensions:
    identity: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: e2053fc07ecfd03162a4a046094f3cd2afbaf2a4633ebfc828099f474e7dc856
    definition: b8d3b8b7a398068079d74e1845e67c23d0054810b1658b2a1948c754572409f0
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
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 64c8299555d5cb7ab864e128386f50321e04b488a77a876164a06351fb306899
    definition: 928911b6a102d09f0948967bcf22f4d76000aae6c0e2936740e305dc8d7c2336
    sections: 8a7245dc5afd6e8f7f22a9b58702656cae5fb65950864907cdf9446f0e6dc842
  element:global-config:
    identity: e8a6a84d9db52d9aaef168c824ebe50ff87ff16d7e83af4ceec5cbf158cf5964
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: f30ec7d794f9f3c47465eea300066bbf525f422e02020bc036644d1e93fc5e68
    definition: e54f1a64ecc69dc7c1f4d8489244e836108f5445cc710490e85d16118fed6239
    sections: 8a4cbc3f4f2d8a5de809b1176315aa24d201e7797c12ab47101b85750851110d
  element:hierarchical-elements:
    identity: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: e5db0a0edb17504e5d7672d4ee11d8c92121002eff63560bc2f5c139188be413
    definition: 3ddfcb7b91ec270a3d8751d793f8cee9f8a451606ef3aaa4940733720201ae48
    sections: 6479a509749e43e564aa8a3b86c7ce7b066daff9da4a14d7f90aafcdec5a2b11
  element:implementation-first-path:
    identity: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 5b5fee6214f25bdc6919dab48ff3bb2edf0eecf2c7c45256d72980770d68eb75
    definition: de177f70080b652ef13bf4d792ab80214b7a3e8e1ddf56fbcaf38e925f1975f3
    sections: 0290652840618ed377640ed2e91af64696e6b9ba5bde39bf6d43ee3839ca962d
  element:instruction-loader:
    identity: e8ef7763659d2ad1103f8f13214a3827382deda7c42b2e32c067f3f3af3f581f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: bef08875f2d5b572b5b77908d63b0e0b63fcb08e3da33f88fd474c88221dc32e
    definition: 54ec37569eccbf38e3959cd00e3080618f98bc4a4f61cd50613f9c9286966af9
    sections: 77ac631547c087a7cba11ca1dfe99f4cc54388f2e2c9ae42eb99f88d1643478f
  element:intent-first-path:
    identity: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 180571d4cd1a627485655c856bb3725628e0d15ef5bb3cc4c87a2af5280ddf6a
    definition: 0b0225f983bdcbf517cad1255695dbdfaafb1796a7b2c09d999affecda1d4167
    sections: f754a255c43500f5fd659840f52e251fa299dc61ecef7ec09d326495fabc8c0b
  element:internal-agents:
    identity: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: a10561b19237b58efd1f04d0349d44311df43b6e4852799120aeb31ce83d8b61
    definition: 6a8317c3231c52d15e297d003917eefefd8c2586c7d757f2cc0363e436a1b9e4
    sections: 6bbf95b5b9dd2070c5e8886680042489dcce2e9730c9304224e3803a6e450024
  element:internal-subagent-generation:
    identity: a978330f85400344ff868c6762ea8ee789cd83ec750297620c4fd5e2f9e2a530
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 46a5dbed75c6c78e6fb2028adc3cc2a13439759f539f691d40a2ca79dfad9795
    definition: e5e2e9bde242879da995e41927d411c749ba340058fb9d51b1b0b25eaf8f282f
    sections: 03e53168fc73c5bc0d06ee2eb54de805ce7b3842793416dba617f7b773caecc2
  element:list-command:
    identity: bf2e58a4f76d7d4d7a10ee50991aabe7ad499caf637fea7da7af2f3d296b258a
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9e0c77cb31ada4c07667c8e9d302bff3f9b3b346bfab6e9c84a31d4af0709e60
    definition: f98f5a9cb00a3fbb877af4757ff02bc7fa45a9048ac113cf3f99a4f850d76762
    sections: afea193a498cf702b8b94868516b89ac701dafc81bfdfddbee60a42341ef0234
  element:mechanism-expression-authoring:
    identity: b93127e33add47fc0994f0bc428b8ba90b70347bc192054838a815343ff1f035
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: 81842e479140a9ec42c99f6e6b953da2b0bf0bf41eef31597506009511f30f29
    definition: f32942624448484f6e0171d869d7c19977a687592e70bd02345ca91bfdc293f9
    sections: 593e8dd0b2e5cabe9e9d7a2b7090792944dcaabdcbd422cb1e33efec072f5383
  element:metamodel:
    identity: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 1e7f0570a1c76d18977e022d8ff4d689eb27c9974ac9d270d039c689abce150b
    definition: 6cbea66c4488bf956bbe55cd7773b1ae30dee2b5988d068da463d7b49e708d16
    sections: d4e8cf9433ed797179da49560727ac5d467973bc45a2d4a26f3ef53ab1e2b4f4
  element:neovim:
    identity: 10ed681bd09542730d9acfe62a1a4e440228273d64bfec911d1227078f60d925
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 3f143896d4a685691679b936d622d0a8473ba7c75e176dd02272830f862c1235
    definition: b028cd4a415a790a4534c16c76c8f869bae77548deeac74fbdc322068f2b595b
    sections: 859e637bfd9580611680c44d6fb9e4c8c21dacddd24f39bfff2cb4fa1c114ee0
  element:optimization:
    identity: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 7822a13c86af94a328998e5d55ea508af0d6f87e7c337d8ebbac02fa9d952f9e
    definition: c8b96999a30f9b097a132c169abaabab837f88310216e2405e9389ed8b9350fc
    sections: 402798de3ee1c7e85acba07840e20699bbc7a36fe070b54feb26229d04db8fed
  element:optimization-execution:
    identity: b61746a667cd2a7d2e6876da6e7cde79f6ba6a78873e4774a33c833b0d1c1a20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: c630d9512aaa63817bb8c75191c8a06c9873cc897166836c52a8143b3d8c60c1
    definition: a42ecec73295d1579501f6d33a44f80150c70e794da409c61ecbb35728c03ea8
    sections: a61f3d6e785cbf9d78e78cb6a229ce5423abc6faafad86918eb19eead900703f
  element:optimizer:
    identity: ec3070a22a384ffbf681f211b09160ce00d6ea014adeb6621565a8b9b392eaa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: 0cf7e95b1dd25eda5eabdb6d4b8298070df4245e506c4d490bbffb4476318524
    definition: 442bf734fc6e0b14f61d41d7c11c383688c4e1b4ceeb5f71a1cc585a05b18ed2
    sections: 4391c74515b249d510a7bb7af64a89b664905a0b8b0f44a37cd4b661b76c0590
  element:optimizer-findings:
    identity: 7f4c82aa510eba4735afc393ee7efead54a4788349d323f3921d5e6cc00bbdc7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 359ef1e5427700070bedcc2588cded3f517f968fa0f0d5cb1584b33df4873f2b
    definition: 2a5b39129428499b926ffca2c300bf8c4c161a604c3ec808a139dc26d81176f3
    sections: 2746f28ee234d631796048f56b7fa74ee044cf3032d62e860f8a84934febcfe6
  element:optimizer-protocol:
    identity: 80b7f64bd3a88746456715ae8fafd8c570e72564d196e9feaa0b11027748cd9a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 85e3e20442ca2f809f9f0ffa1b9775470cac2f563afa0b833dbbd58fc14c7147
    definition: fa2f8eb49a4c2087942d53f1a3e167ba97d40eb5cd06cd2a6f803ff2bb2fdb7f
    sections: e4384169af722d924d61bd46b2e3e19083b85da0a1125e8d7489771a55814329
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
    sections: 05e3801db90b82b532a3bfdd7c771cb53d6b2553c32f6af2385443f669808037
  element:post-propose-validation:
    identity: bc06a1d2bb8565fd989e0e7dd6bf2e82812d50264ead707f276c89143a71153c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 28648d23325cd9c9917c6d262b939e51f3e67ce37ab3707fb72c12877efa1a3b
    definition: dbe1dbc13ff41438bd6861a2a862d52719613e3a4f6c621a3758f1edb2d70617
    sections: d6af6ed79969dcfdc3fcabfafada703e2a436ef43772fdc62afb1846195c65ea
  element:project-build-role:
    identity: a83cf71f743b26e362a1750f00d5e09a6d395070f34b9700dc0e3eecfa4cb423
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 210a9ee9fd800181be408285acbed8791006e5edc9139b2b4443b7a06473e997
    definition: a69f1f7fa8a863922ae87352c2d2135e3acff4c7c41dd352979fef8f2e94e82a
    sections: 5a4138083e43e759bcb28e8c2ba7b8357d94a84e31ffe70928db43f0c7cb78b5
  element:project-config-loading:
    identity: 12a918bd793ae4076a2bf33387ec81b04ff67c7c37d5db77f0f8d282d98c0e8d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: 21f4ff0974fb77299d7675de0e7f2e5221205a7bcfe1ff136d9c0e61f6ce87d3
    definition: 98936f0c592a7d6c202450f02a4975fe2c2260141ae7d908e968a2d17119e6dd
    sections: c037b4ac9ea476c602a0549cdfb80cbc9784ddad4707374b30111f2447908efa
  element:project-config-management:
    identity: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 747b4a31bd3c8089ac987f65138b02462469da474d517e0866e6ae05356c3dee
    definition: 415dd80417b50536d7beb29af3b16282388d06658e30a34d20f66732bfe4bb68
    sections: 8d75636251156c75b9fc43818d02167f1e59e185c6499a84a6798706d420d60c
  element:project-tooling-configuration:
    identity: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: 7bcd0ffbe5077b3e545ff81124a3ed1992eda09d18a11ac7c55d92a797bdff40
    definition: c117207e16e4c8cbb80e946f647245f9dc6e0e3f9ffe81bf6051004e5889c727
    sections: aab60000cbfc776bae0145721118a563f5241839e0e1b1757fbc2e625507b125
  element:project.root:
    identity: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    kind: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    parent: 74234e98afe7498fb5daf1f36ac2d78acc339464f950703b8c019892f982b90b
    title: 3d275a760b7854fcfa8506d12261693b8490cec12e3e38d155781db83888e7de
    definition: 0cf6ee9e76a10df62518af09db9330ca6c839c15b31b076683851940773aea3f
    sections: b276443a09a9672aee36686d50307266046fd2174d09967882d379374cf20dc9
  element:proposal-document:
    identity: eee93097cb25d87c8f39236f2e439064a1b0cbaa3223b40e1b6bf0e7476a50f3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 00c063f76f0bddf495f4301c3bf53e9825ce8a6378b7ca65f34ade1ecb3da71d
    definition: 54c3ec5c9c3722cbe9dfad983d6a7afe5d767d6aae0a8bbbe83f97a2cb14d195
    sections: 27eb901366e85753659d7e1065265126b7f7f750f5aff4bdd1ca703b47c15a4d
  element:propose:
    identity: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: b52be7b2543459b0b82084b6b7b9c91e0e77bab1af9fb64ec1e5a67ae30ca46f
    definition: df303502ea6e82b62c0699efa2568804e1ad8827730e7a6021a3dc64137287c2
    sections: a2486dcd3c52964399fc27f2e2bde8fb470a4f9c9092e6c029eddf977bb17a17
  element:propose-role:
    identity: bdfb15a27b19f22203d2a994e42dc552c0b96a5a12092bcc7fa7f29f9569b285
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 370d07974fbc0308f49734f29e2754c8baea9e3fab81cc4caf4c4d5009d41371
    definition: 12251a5884646d363bd7ae2ab5abc9b5dcf84543b91e7d554b302ab2369d7288
    sections: 8d2550b96a6399c525ac20ebdfa462ff052f82a20aec3d001fb2d72ca454c2a5
  element:propose-workflow:
    identity: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    title: e88408199703a497abfd691c279a7338245375440a416880ab31838d322f4c5b
    definition: 8df984a790565e8f6dc98987c077a0ec639f8f5e38930cc0bc9ca7401ad27dee
    sections: 9b35c7dcbab708039fa8d126c4f2d78f382466161d2abfa2ab9271ef0d3957c6
  element:quality:
    identity: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: bfeb28708d3d10ce90b88d45a0793885f315c9cb1e4cfb2b6fe3b0a870aecb96
    definition: 19b7b1d6cf873aecfefba10bef3af5ff4070d84b51d955856ad1cb2f5e548608
    sections: 2494d4c59e3759a898422c0d72409202bc7e3ee77b05564d957b77c6b6c19947
  element:quality-aware-instructions:
    identity: 27d7950bff7f15288825d8208119746baef0336ff1e86a5010451ef0c7eb034d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e64914166be4581f8247b3065a5d0f68023ad8cb877fa1b417d13cce272fb53f
    definition: 830c7f1c911b0f1c7e15dfd256995f875ced65e3d773a4a2bc09945ef60db737
    sections: 58cfd4457f1530359fbf486ef315a8824b70fdba447ddaa3103e35e660d69929
  element:quality-cli-gate:
    identity: 04b097505cda97bb6aa3ff2b36e83faaa1ea2d33408d6be5e11c27575026ee0d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 28812498c8cf3c2d6e33a67b36b735e49dc45dafc50468d85c3412fc45141a11
    definition: 43dfc5710ec9ab24b198213fa4475fb677431e1be84848d4ac3cf66e52b7c393
    sections: 266b5fad08ce7b4a5ad8ffaddd8ae486c75a36ccf203248dd7829eaf9997711e
  element:quality-execution-model:
    identity: 337ad23304834e246da6a6a82b51a160fd43918b8007df69a26a181df27180f0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: e12cdabd86213052a488f125050ecbc8fb8bd600ddc4066b333a8e06428e9fa1
    definition: 0852278dbab175459d854653650c4d19d51176fa5d9ac17a7f92e83745e68b3f
    sections: d8fcf9d2404e4477826c5bb11474c58d1a11356c3a81efbb25012ac29334475d
  element:quality-orchestration:
    identity: 5189a47ae101effef39301bc8f25880c726b7cd0f9771d3af27bf77101590d51
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: eba95ec2f43d9e0374ff0c7f358a2dbef653835567b3f162ec388df4701139cd
    definition: 1453e5aca49b1db0fbd0dbcb7e53c027297bb792b29e61bac85c7123856fc7e3
    sections: 062043583290717acc289f58426d22729f1a4559c6ee85a4af970da98629f223
  element:quality-writeback:
    identity: a818b47858a6ef29f08a6750fa8576b836fa26f70e2556153cc163ac97a93284
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: a4462a8712669318b61f0b3580dd6ac7633d4d3fb1278aa5c6280e9ab2310b30
    definition: 9f15a22dd88e65868c9e3beb22dbaf3487d6d61fcdfd24dddaa87d3e49504073
    sections: ed142f575015a8c1f3be08e8fc5f95296871048c2c52f9093842ced91586f733
  element:realization:
    identity: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: e5ec28c57ff60eae560321c3fabf785de38dc252908cc1a067721ca51fd1e966
    definition: 59f3851bf2a4ebe6c3368fc3ed29b087eb699c15dce6bfb3d7cd223ad348ab0c
    sections: 503e9c83652449097e2e8635462d8ec078312d5d89deb6142a6a5133aff42456
  element:realization-process:
    identity: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 3df6ae8d312b66369e8fc0ff1b46bdc39252d389d0bc158406b28fe0e252c628
    definition: 4f5dffce9c76910f18e92bbd836656f71f7cf04083355c1f98b3c151b8a7dfe6
    sections: bf7a0118149720de4a6af63c50aed01f073db4190bb2f62c9b65b59b63d11846
  element:recovery-protocol:
    identity: 314d6a2218afe0bae40aa0de7e1500c09b7b62cbdbd794502ba8c0a7b75906a9
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 5cf0717ee17672fff4ca81bc8f62f767b6f93e9e860b2bcb022a6ec2aece93c1
    definition: 38679204d4b2e5e7142705d5468c20e6e9952b6f12dca08b61d8c93e840ff7e1
    sections: ddb02877ece5ce98bb615fd7662cfe25135fb2a6c7e2c97547c1e8398615b931
  element:references-home:
    identity: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: d0fa4578bfa36d254f0af7a10dab55622afd341368f3e30d60fc60d18f8706b6
    definition: af948ddaaaf30ae85f1944f1508d8d0baad856ed6b631f2c8f3fce645e9b2eb3
    sections: fc75d4b47e04e99e853a35bd092b0596375e86831b0c9c48ad2a59e598297380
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
    definition: c1a12a6a93cc6bee6620e70353b1f1853e7eadf709b22c012bb92db9a4aa08e9
    sections: 4c252774eb451ba2ef4aef564e255abfb410706cc4dfe1c8c0d2e44aefe923a5
  element:reviewer:
    identity: 02b93b284a355f07b100886c95994a31e0fe6600d5efcc80d96d4e74ffdba0a5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: 290ed313c738b007c0a615cd7e8c109dafb5a24a2a4da15eaf39ea8d2c2e761c
    definition: c6dbbff6cf354ca032a595e128c618bf56994da8318e3a11eee3f988377219f7
    sections: e34f864fd4b8fdc1b8d196a244eebca06275db2ad6264ad21f42e1f5ca177477
  element:reviewer-protocol:
    identity: 11d94b3f45bddd6c8edb39971e51c4d7e9aa2ee5f512816d1f30b60cdb32544e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    title: 2ba1190a120287733ff42ecc9dc5b276eec0f559394c08c4a8d15a00225a420d
    definition: db89ed667c87bfce50f1ddc1b7a260e233e569d05ec0c6f4e843a3aa5cb5301b
    sections: 2b2b18b59c66e850267aafdd5b4998412cfcd74bc09537a4abcd723a27d5362b
  element:section:
    identity: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    title: dba6a7b56cf7083fa449cf5ebf367dc47556f7fc8e450685383e031fe19c3c26
    definition: 436f73b5ef83035469d0ce29b8a2b484733ef93322112c8c691dc1e7df17d502
    sections: efca2ad0cb08bc5142019d19075c0c8885e562ee14a2a9bd989699f60af84d38
  element:semantic-delta:
    identity: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 99e73477a0f8549856185d6c9cdfe31c82c15c331eb424e289dd655dd04382f8
    definition: 27c180fcd3d99796f254c7eaf47288aa5e43ec5067f117ff906f89f0e06e6ba6
    sections: 5723b8162d52d5361e8e2c0a47c8db6dc112da36a1bd96c1921f6058fca56031
  element:semantic-delta-entry:
    identity: 9f4aba02561b618b97c3ebe9026736a1e8f022e04a9a728a5d0fbf6cb486c840
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    title: d88ab7e14968b638a122375f37457616dc061e762c920b40454315236ca2466a
    definition: e604afbd5de60a102d9f898acec5d87ffc3b86fa57fddb430f811b6ad0abd8ed
    sections: 805358e9c974827b0bc65fb50152f94cff47b1fe8496e611da107beed4bc4012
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
    sections: 860ce6eb4a049f41cd29b63b1d7c6fdd99c2edf95f9f36925b112b4adb78862c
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
    sections: 31507fefb95e57bd0d056034ea963b4ec6d1920b9a0f239293a2578b283ad929
  element:show-command:
    identity: bb0f88698ec56d5bcd5f8cc69bcd626f1f45033e01ae9303ac6a3c867cdd8c51
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 13a253033e4d147636f295cb394e07003af00b3d3aa417a06130914619c99dfe
    definition: 1078230a747ead0d02027866bb105908908fce9b8dd000fe13e22ca4bae44ec0
    sections: e076db239d802e916924481f29763a8aeb1664394c0016668e30f19d9caf2270
  element:skill-generation:
    identity: 11fed5e462d14e623b46679a4bb84eac5851be35352138a58a60c48ad636a2d8
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 658d49995ff7e0e11a29cd309ee07ee9fe9d1786ba98d8aedb6ff0dc7d96c923
    definition: a85c8bbbad2f4f13c3700b9d344a8d5c9cb1a349eba3bfd340c41a145ef02f7f
    sections: d506dd320450acfeea94e3792de56cc5533b0e47e38782e728f8f7557c658707
  element:snack:
    identity: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    title: 89bdc73ad29e6901b6576207b8831bc6f9ca9fcbb318de62fae7054625fed79e
    definition: 250e962bfd3406b94d530524a79d3831f2a5da2c9488ef1e5bfb5b6484e9136c
    sections: 3b640f3a2a35c078a07379ac97de25a02cf89f4cf4e60339a1736bd8a2b8656c
  element:snack-role:
    identity: 02a3f94a6bac58e2d2e436165b903792f53d1dc71217084be8350fe538ee31f1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: b04071cbe1c1b533e80347c25012742aced6a7f282d42b847d1ee9e37d10affc
    definition: 640b93048591ac345e043e2fad252fcef7cc6915c67c9b503e793b224fd0d66e
    sections: 73c126af51a159708ede6f390a5dfedf5f0cf72f5c1d3b48627751f6c80d2d94
  element:snack-workflow:
    identity: 301e19f2187381838253cefad8dd02ca81fa0f8e1ffcdc215c6e8fcb3314bd1f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    title: f777e78628762f79b25cacf21e612731a495f965d0dee14c44e9f4fc1b71ac2a
    definition: 89f6beee31a7a91a32e562ac118f2d0793d42f462e164476f958e73b55669778
    sections: cc1b029638b79ed8097a6f2ebf95520582f3c41b6244740ec70106a268326ddb
  element:status-command:
    identity: d28ed6e50ff60282496f2a27f28fd5c9512c6ed968936da36cf8a7550cb4cdcf
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e4d1860e4a7c519451132166357ad4f19a381b623e8cdb341a1b65bc1f7dc84b
    definition: e7a72a132ae604f5da145829e5fff9753c3ceffaabf0f1c2ee6fcbbd34e7265a
    sections: 452f06862da4b75eb82d3552820436d393f810861e50d7161efbdf01bfeeb5a0
  element:subagent-self-read:
    identity: 90a3be9d76b1362ef33dad0ef6afaeb2252f84657778d421f42dd6c74539753b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: f48f6a15fb824c79821ec79213d31d2269e84e641acb20145766d2cb97a5c5ab
    definition: 076ca92330bb9a39f101fcdeacd311c41f96a835e9031e9507536db67bc53c61
    sections: 55270cc9ccbf71813b2355434b3a4d00c3b13d9fe0b09180dc91af3811426249
  element:task-decomposition:
    identity: af4c7845e2e0d4c272b6e05635b813b3684cc24103fd58d5377edb88126b9c3a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 61014f38edb0fb219c2901ef3c87b296c17d760fdf4b94c182d14294f2bd1815
    definition: 365d817c942e6b857b062a73a91828ca2c349f45ff9ff914a0798091e66c1f3e
    sections: a8123fd0453b90dab96f8e317d608f5fe66e3802027c83d55ec034edb9ebe08b
  element:tasks-document:
    identity: 9a2bd4973f992690db946a2667ab6fd548b8fe710170f4e071461cfe61eb52ec
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 624b598f19ddf234489891174b73af316b76e198ed8b9ef9fc3d25881ec85cd1
    definition: ec442466ab57d573fcd70a8761348fad24a6bcfdf39a24783fd9576ecbcf9a83
    sections: d7fc08d8bdcaec6676b80e655d58a24e7237013245a488c24e9fb840946cfeb7
  element:tool-invocation-references:
    identity: 1f4db3f1da4f92b4539d190dcfb5d85ca955edddb88946f90a2ba6f0c6129745
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 7f00aa69d6aba75bf0b4833bbd9d2630f3d801c9ae0bb79d67a3730bc052cded
    definition: f49210256cf4b9849eb19390b03afb9b59312bcb13012ee5d71c09d397e27aeb
    sections: 1e4cb29550c379451876e72bd3316257ca0da25169d8fb0e1df0c347016bddab
  element:tool-paths:
    identity: dd81b99e2b85f789ad68f6e07ac514c19a050a01c239d9657c00040f7ff97ce8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 3472c2450b6f7b0240eba0573e473f13f8970dd20a68ad1857dad069502f0600
    definition: cdc409faf9f6ae74d07a1f543a15ff4f6638c21502ad74672c7e0695477fe4c6
    sections: eac3f9b4b27f6e211a29aa330e680395a17d006a2befb8ba4ab47efdd7461b40
  element:user:
    identity: 3190d261d186aeead3a8deec202737c7775af5c8d455a9e5ba958c48b5fd3f59
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 3ff564cde918a018d17ffe15357b04fcfd8ae7d238e011ea841b43535546a20f
    definition: ede867d61480df716a2ce23b1ad8042dc9d44c7092d726bce628f49840872c13
    sections: 24ab519c4c94700ebcee9148890e9002c1f048dc3372207869c52ee6710de9dd
  element:validation-commands:
    identity: da5309333ed02fdba9c20c7f4f9f7fcfac87878c5299adfa155e9c896427ce52
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 4cb55e180d5f75c18b1790be95009ef2473f78fe4b3a2a4e99ddc997ba90019c
    definition: 078d12b3d36953c6d558f1d4e0313c4bd9784454c491503164bbf06a4150e164
    sections: cebd7e3c3617748fbd0801693f89e0fdfe613b1163e765fc2f4b4fd383bd83ab
  element:workspace-commands:
    identity: f56f0926544d505a0c25c6ee3543b2cfd7c846be1eab05328491ca6ca9e370c9
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 696f3bea8a13586339060f3825905ff046a42f060100f9ddb3ff47259e3510e3
    definition: 274a3148fd131776636327cf624b32bb8d0ddecef5548216c513a8865acd629c
    sections: f69837a4b543943e997c21ab80b5b76ff5c8cb497b39601b775ff0ffb11dff6a
  element:workspace-init:
    identity: 58480888b99ca6de2cf3d3811a9357e6af5338483b33188f9ae6da369b23d1c1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 1c83025d79cf22e8a80f36fe90e5a8413b125667dd2ba4941936b40b3f1a8bff
    definition: ad750849eaaff9d168b7b0e9892450cbf76197367974b14dd420f3a410563ad6
    sections: d40050691cfe44751a1d006e54d7efd8716f032475cddb18e876ffc8fb5987f4
  element:workspace-init-update:
    identity: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: deeec319f70e9ad11895722fd6f78db49c3474feff408456d506982cee8db616
    definition: 25bac195e922489b596e21804dd4ceaf95c6639e3e4be5e9bf33c8e6c219a9df
    sections: ffeb40050bb6393514d6fb184d9672d9c13ef62000424cdc2f884daa746ad155
  element:workspace-update:
    identity: 567a407f54293dfe6e9a1d71ae85e574b3f25de5142433c540a8a4ddfbbdf350
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 2c1dd85420d4e9602fd305721eda76cfe48ae82b5b1b30384d60e46d83b27133
    definition: a2c8364c7e562eb555da6131d747d5cdfbd46d95b57d67dc135e2f6f94d12b97
    sections: 938146e597dac040b54ff737a4581735581f6581a21d9384bc71aed1e7c0a85a
  relationship-kind:constrains:
    identity: 8d9b7f801636fda4cba967b73b900e0c927c2a1ad0f0f847cb7dd1b5e2f909eb
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:extends:
    identity: aadc5e04ec0e928d8a48193536aa1f90fd8502d49ffed06eac2f13f8e013a510
    body: df61beecbf6198400469022404d1b509c9431e0f8e5b08bebdf75d7573e62ed7
  relationship-kind:invokes:
    identity: 72887034afc431ffb213370e6584ee4ca573791072eec808d07cfe9f48c52c30
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:precedes:
    identity: c86196a0d5ffa587fa181c82838d980e9096d8411006e2edc196d2f29b49a951
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:produces:
    identity: a5819895c05400faf7253f8fc1a2feb4f06554cf7cb084ee7f4f356625ebbacd
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:responsible-for:
    identity: 780fce9f3468a6690b24d46cfdeec228be02457ff8358b137d843e1ea0709a8f
    body: 7b40b898c1f61c3a0fa4a25d8ac03c632c8a32481fd2035b4e3b2491c497868a
  relationship-kind:validates:
    identity: d9429084e2d9f3264efc764dedf56e5db8a39f72db3230610f92d1d950cc7076
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  "relationship:agent\0invokes\0deterministic-operations": {}
  "relationship:apply\0consumes\0change-plan": {}
  "relationship:apply\0consumes\0semantic-delta": {}
  "relationship:apply\0precedes\0review": {}
  "relationship:apply-role\0responsible-for\0apply": {}
  "relationship:archive-role\0responsible-for\0change-closure": {}
  "relationship:change-closure\0consumes\0agent-exchange": {}
  "relationship:change-closure\0consumes\0semantic-delta": {}
  "relationship:change-closure\0invokes\0deterministic-operations": {}
  "relationship:change-closure\0produces\0semantic-model": {}
  "relationship:change-formation\0consumes\0semantic-model": {}
  "relationship:change-formation\0precedes\0change-implementation": {}
  "relationship:change-formation\0produces\0change": {}
  "relationship:change-implementation\0consumes\0change": {}
  "relationship:change-implementation\0precedes\0change-closure": {}
  "relationship:change-plan\0constrains\0apply": {}
  "relationship:change-realization\0consumes\0change": {}
  "relationship:delivery-validation\0validates\0framework-identity": {}
  "relationship:design-exploration\0consumes\0confirmed-design-record": {}
  "relationship:design-record\0produces\0confirmed-design-record": {}
  "relationship:deterministic-operations\0consumes\0change": {}
  "relationship:deterministic-operations\0consumes\0confirmed-design-record": {}
  "relationship:deterministic-operations\0consumes\0semantic-model": {}
  "relationship:deterministic-operations\0produces\0confirmed-design-record": {}
  "relationship:deterministic-operations\0validates\0semantic-delta": {}
  "relationship:deterministic-operations\0validates\0semantic-model": {}
  "relationship:explore\0invokes\0design-record": {}
  "relationship:explore\0invokes\0deterministic-operations": {}
  "relationship:explore\0precedes\0propose": {}
  "relationship:explore-role\0responsible-for\0explore": {}
  "relationship:framework-identity\0constrains\0workspace-init-update": {}
  "relationship:git-adapter\0extends\0apply": {}
  "relationship:git-adapter\0extends\0change-closure": {}
  "relationship:metamodel\0constrains\0hierarchical-elements": {}
  "relationship:metamodel\0constrains\0relationships": {}
  "relationship:optimization\0consumes\0agent-exchange": {}
  "relationship:optimization\0consumes\0change": {}
  "relationship:optimizer\0responsible-for\0optimization": {}
  "relationship:post-propose-validation\0invokes\0deterministic-operations": {}
  "relationship:project-build-role\0responsible-for\0semantic-model-build": {}
  "relationship:propose\0consumes\0confirmed-design-record": {}
  "relationship:propose\0invokes\0design-record": {}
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
  "relationship:semantic-model-build\0consumes\0confirmed-design-record": {}
  "relationship:semantic-model-build\0invokes\0design-record": {}
  "relationship:semantic-model-build\0produces\0semantic-model": {}
  "relationship:snack\0invokes\0deterministic-operations": {}
  "relationship:snack\0precedes\0quality": {}
  "relationship:snack-role\0responsible-for\0snack": {}
  "relationship:user\0constrains\0agent": {}
  "relationship:validation-commands\0consumes\0confirmed-design-record": {}
  "relationship:workspace-commands\0consumes\0agent-exchange": {}
  "relationship:workspace-init\0produces\0agent-exchange": {}
-->
