---
entity: confirmed-design-record
change: hook-extensions-and-git-adapter
semanticModelFingerprint: aa5a255ffb259e2a119dd05090873ab70f8b0aff91592e56732eb2bdc8bd298c
---
schemaVersion: 4
context: change
relatedIdentities:
  - branch-isolation
  - change-archive
  - archive-quality-gate
  - quality
  - quality-cli-gate
  - quality-writeback
  - review
  - reviewer-protocol
  - optimization-execution
  - quality-orchestration
  - project-config-loading
  - skill-generation
entries:
  - identity: change-goal
    nature: normative
    decision: accepted
    content: |
      用户确认的 Change 目标（经 git-prerequisite-reframe 修订）：为息壤框架提供扩展支持。Git 是框架明确声明的前置条件（基础设施）；Git 工作流策略改为一级、默认启用的示例扩展，主流程不依赖这些策略。
      用户原话要点：「归档其实对于系统框架本身来说的话呢，就是移动文件而已」；「其他的一些内容就可以通过这一个拓展的形式注入到我的框架中，并且不影响我的一个主流程」。
  - identity: hook-style-injection-points
    nature: normative
    decision: accepted
    content: |
      用户确认：扩展在框架声明的时机注入，学习现有 Hook 体系「具名事件 + 契约」的定义，时机不限于阶段前后。具体时机见 hook-table（经后续确认：阶段提交属于核心；Git 只在 `apply.before` 注入隔离、在 `archive.after` 注入合并与清理）。
  - identity: extension-capability-layered
    nature: normative
    decision: accepted
    content: |
      扩展能力（经 git-prerequisite-reframe 修订）：扩展在声明的时机注入知识并声明自己的配置命名空间，不提供 CLI 执行的程序；内置与第三方扩展能力相同。
  - identity: existing-rules-are-extensions
    nature: normative
    decision: accepted
    content: |
      用户确认：现有项目配置中的 `stageRules`（按阶段或内部角色注入规则）与 `rules`（按制品注入写作规则）本身也是扩展，即在「进入某阶段 / 角色工作」与「编写某制品」时机注入知识的形式。
  - identity: existing-rules-migration-form
    nature: normative
    decision: accepted
    content: |
      用户选择方案 B：项目配置统一为 `hooks:` 键，按时机写注入内容（如 `apply.before`、`apply.after`、`design.before`），由 `xirang update` 按 `configVersion` 自动迁移：`stageRules.<阶段或角色>` 迁为 `hooks["<阶段或角色>.before"]`，`rules.<制品>` 迁为 `hooks["<制品>.before"]`；旧键不再保留，也不作为只读别名。
      被否决：A 原样保留旧键（内联写不了 `.after`）；C 同 B 并保留旧键别名（两种写法需定义优先级并长期维护）。
  - identity: git-coupling-evidence
    nature: informative
    decision: accepted
    content: |
      Explore 核对的现状：指导层由 Agent 执行 git 的内容有隔离三方法、partial Review 的 detached worktree、Opt 检查点与恢复、Review 派发前核对 HEAD、归档后的边界/归档提交与合并。CLI 代码中只有 `src/core/quality/engine.ts` 调用 git（`rev-parse --verify` 校验 commit、clarification 的提交路径范围、`merge-base --is-ancestor` 校验 Opt 后审查的继承关系）；配置有 `git.merge.strategy`、`git.branch.deleteAfterArchive`、`git.commitMessage.*`。正式模型中 `branch-isolation` 是 Apply 子 Element，`change-archive` 含 git handoff 条款，`quality`、`review`、`quality-cli-gate`、`quality-writeback` 把审查绑定到 commit，Project Definition 写有「恢复历史由 Git 承载」。归档 CLI 本身只移动文件并应用 Delta，不调用 git。
  - identity: injection-granularity
    nature: normative
    decision: accepted
    content: |
      用户选择方案 B：注入时机为「阶段边界 + 框架声明的具名点」，每个点有契约（框架此时保证什么）。经 hooks-and-state-operations 与 propose/apply-self-review-hook 细化：只用 `before` / `after` 两个词，作用于阶段（含 Quality 子阶段 `opt`、`seal`）、阶段内自查子步骤（`<stage>.self-review.before`）、内部角色与制品编写。
      被否决：A 只在阶段边界；C 操作级注入（与 Agent harness 自身的 Hook 重复）。
  - identity: injection-delivered-by-runtime-query
    nature: normative
    decision: accepted
    content: 显式读取点固定调用 xirang hooks --read <point>，运行时读取，不内嵌正文。成功状态转换随 CLI 输出携带的点不生成读取指令。
  - identity: stage-after-hooks
    nature: normative
    decision: accepted
    content: |
      用户确认需要阶段完成后的注入时机。例：Apply 完成后（Seal 成功后）注入「反思当前 Change 实现」的自优化（见 reflection-at-apply-after）。
      Agent 推导（已报告，用户未反对）：完成后时机适用于有可靠完成触发点的阶段（见 hook-table）；内部角色与制品不设 `.after`。
  - identity: hooks-and-state-operations
    nature: normative
    decision: accepted
    content: |
      用户确认的扩展形式：取消先前「Adapter 状态操作 save / restore / view」一类，理由（用户原话）：「现在的话也完全就是通过知识触发条件」。扩展只有 hook 一种形式：在 hook 表登记的点追加知识，只用 `before` / `after` 两个词。`stageRules`、`rules`、Apply 完成后的反思都落在 hook 上。经 git-prerequisite-reframe：commit 绑定、Opt 的 Git 保存与恢复、partial Review 的 detached worktree 属于核心 Git 基础设施，不经扩展。
  - identity: partial-review-is-git-feature
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A（修订先前「partial Review 是 Git 扩展功能」的确认）：early partial Review 回到核心，由 Apply 与 Quality 负责；detached worktree 是使用前置条件 Git，Reviewer 协议不变。
      划分标准：主 Agent 作出的质量判断属于核心；代码如何隔离和交付属于扩展。
      `git-adapter` 内容收为：Apply 前隔离方式选择、阶段提交节奏、归档后的提交/合并/清理、提交模板与合并策略。
      被否决：B 仍作为 Git 扩展策略（核心 Reviewer 协议将引用扩展功能）。
  - identity: extension-packaging-and-enablement
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A：配置显式启用，扩展是一个目录。
      - `.xirang/config.yaml` 的 `extensions:` 列出启用的扩展：内置扩展按名称引用（如 `git`），项目扩展按路径引用一个目录。
      - 扩展目录中的声明文件写明「哪个时机注入哪份知识文件」以及该扩展的配置命名空间。
      - 多个扩展在同一时机注入时，按 `extensions:` 列表顺序拼接。
      被否决：B 约定目录自动启用（启用与顺序不直观，误放目录即改变行为）；C 扩展即配置片段（长篇知识放不进配置，难以分发）。
  - identity: git-enabled-by-default
    nature: normative
    decision: accepted
    content: |
      Agent 推导（已报告，用户未反对；经 git-prerequisite-reframe 修订）：`xirang setup` 生成的配置默认在 `extensions:` 中启用 `git`。
  - identity: git-config-namespace
    nature: normative
    decision: accepted
    content: |
      Agent 推导（已报告，用户未反对）：框架核心配置不再含 Git 专属键。`apply.defaultIsolation`（ask / branch / worktree / none）迁入 Git 扩展的配置命名空间 `git`（如 `git.isolation`）；现有 `git.merge.strategy`、`git.branch.deleteAfterArchive`、`git.commitMessage.*` 已在该命名空间内保持不变。迁移同样由 `xirang update` 自动完成。
  - identity: injection-order-and-additivity
    nature: normative
    decision: accepted
    content: |
      Agent 推导（已报告，用户未反对；经 extension-depth-cost-benefit 修订为只追加）：同一 hook 点的内容按 `extensions:` 列表顺序拼接，最后拼接项目配置 `hooks:` 中的内联内容。注入只增加指导，不替换内置指导；注入内容的效力受 Philosophy 第 5 条约束：已确认意图、用户授权、门禁、协议格式、角色写入边界与关键路径保证的可信证据不是可偏离的默认。
  - identity: change-scope-and-sequencing
    nature: normative
    decision: accepted
    content: |
      用户选择方案 C：一个 Change 完成全部内容（含并入的 archive-token-efficiency.md），tasks 按依赖拆分目标，机制与 Quality / CLI 相关改动完成后做一次 early partial Review。
      当前范围：hook 机制（`extensions:` 与 `hooks:` 配置、扩展目录声明、hook 表、`xirang hooks` 与 `--read`、生成读取指令、CLI 输出携带、`.xirang/hooks.md`）；Git 工作流策略迁入内置 Git 扩展（`apply.before` 隔离、`archive.after` 合并与清理、`.git-isolation.json`）；核心 CLI 新增 `xirang quality baseline`、`xirang workspace review-check` / `changed-files`，`xirang archive` 移动前检查并封存，Agent 随后单独提交；`git.commitGuide`；配置迁移；核心指导逐处调整（见 wording-* 条目）；正式模型与 Project Definition 调整。
      被否决：A 同范围但不安排提前审查；B 拆成两个 Change。
  - identity: model-placement
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A：在协作结构（collaboration-structure）下新增 `extensions`（扩展），与 Participants、Interaction Surfaces 并列；其下设 `extension-mechanism`（hook 表、扩展声明、启用与顺序）与 `git-adapter`（内置默认 Git 扩展）。`branch-isolation` 从 Apply 改挂到 `git-adapter` 下；Archive 中的 Git 交接条款移入 `git-adapter`；Quality 中的 commit 绑定属于 Git 基础设施，留在核心（经 git-prerequisite-reframe 修订）。推进过程中的 Element 只描述框架行为（例如「在 `apply.before` 查询并遵循注入内容」）。协作结构的定义由「Participants 与 Interaction Surfaces」扩为三项，Project Definition 的协作结构相应增加一项。
      三者分工：Participants 是谁参与，Interaction Surfaces 是通过什么操作，Extensions 是注入什么知识。
      被否决：B 全部放在 CLI / Project and Tooling Configuration 下；C 机制放 CLI 下、git-adapter 放协作结构下。
  - identity: relationship-kind-extends
    nature: normative
    decision: accepted
    content: |
      Agent 推导（已报告，用户未反对）：推进过程中的阶段与扩展之间新增关系类型 `extends` 连接（如 `git-adapter` extends `apply`），表示 source 在 target 的时机注入知识，不改变 target 的门禁。现有 `constrains`、`invokes`、`consumes` 都不能表达这一含义：`constrains` 只表示限制，而 Git 扩展还会增加 partial Review 等功能。
  - identity: git-prerequisite-reframe
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A（修订先前「框架主流程不依赖 Git」的设计）。用户原话要点：「我太想让 Git 所有功能都作为一个拓展出现，但实际上好像做不到这一点，因为 Reviewer 和 Optimizer 所使用的设计改动范围，其实挺依赖的」；「强制要求 Git 其实好像也是完全能够理解的，很多的工具它们本身都会要求一个前置的东西存在。如果说有人不想要使用 Git，那可以修改我的一个版本」；「Apply 前的一个策略等的，这些完全也可以作为拓展本身存在」。
      - Git 基础设施（前置条件，留在核心）：commit 作为状态标识、Review 与 Seal 绑定 commit、Quality CLI 直接调用 git 校验、Reviewer 与 Optimizer 以 diff 作为改动起点、Opt 以 Git 保存与恢复。
      - Git 工作流策略（扩展 `git-adapter`）：Apply 前隔离方式、阶段提交节奏、early partial Review、归档后的提交/合并/清理、提交信息模板与合并策略。去掉该扩展主流程仍可运行（在当前分支直接开发、不做 partial Review、归档后不提交与合并）。
      - 不是 Git 仓库时，CLI 在需要 Git 的入口明确报错，不静默跳过。
      撤销的已确认设计：没有 Git 时的全部兜底（写入序号绑定、`changed` 声明、措辞澄清靠 Agent 自觉）、`commit` 改名 `state` 与 Quality v6、CLI 状态标识校验接口、第三方状态标识、Opt 模型自行回滚兜底、扩展能力分层中「内置 Adapter 提供 CLI 校验」部分。
  - identity: reviewer-scope-by-function
    nature: normative
    decision: accepted
    content: |
      Agent 核对（待用户不反对）：现有 `guidance/agents/reviewer.md` 已满足用户「Reviewer 从功能判断查看范围」的要求——先依据目标 Contract 与 Acceptance Cases 独立判断当前 commit 必须交付什么（即使 Propose 或 Apply 没有列出）；候选文件来自累计 diff、语义关系、仓库检索与 Section 术语，并沿调用方与依赖追踪（含未修改文件）；`git diff --name-only` 仅用于导航。本 Change 不修改该部分。
  - identity: config-customization-as-extensions
    nature: normative
    decision: accepted
    content: |
      经 extension-depth-cost-benefit 与 context-stays-config 修订：`stageRules`、`rules` 迁入 `hooks:` 的对应 `before` 点（由 `xirang update` 按 `configVersion` 自动迁移）。`context`、`decomposition`、`reach` 保持现有配置项，作为框架定制点。配置还保留 CLI 运行参数（`schema`、`configVersion`、`proseLanguage`/`docLanguage`、`architecture.outline.definitionDepth`）与扩展自身的配置命名空间（如 `git.*`）。
  - identity: hook-append-or-replace
    nature: normative
    decision: accepted
    content: |
      经 extension-depth-cost-benefit 修订：hook 只做追加，不提供替换。先前用户选择「每条注入内容自选追加或替换」被撤销；替换型自定义暂作为框架定制点保留，以后需要时再考虑纳入扩展。
  - identity: extension-depth-cost-benefit
    nature: normative
    decision: accepted
    content: |
      用户选择方案 B（中等深度），并说明：「后续如果有需要，再考虑将所有的替换作为拓展功能的一部分」。
      - 一张中心 hook 表维护所有 hook 点：每行为「时机名 → 触发方式」，触发方式为携带该时机内容的 CLI 命令或 skill 中的显式查询步骤。生成 skill 时按表生成查询步骤，测试校验表中每个点都有触发方式；新增一个点只改表中一行。
      - hook 只做 `before` / `after` 追加：`stageRules`、`rules`、`context` 迁入；`apply.after` 自优化在此；Git 的隔离与交付策略作为内置默认扩展以追加注入。
      - `decomposition`、`reach` 保持现有配置项，模型中归为「框架定制点」，不称为扩展。
      被否决：A 完整 hook 体系（含替换点，改动最大、局部替换语义别扭）；C 不建扩展机制（Git 仍与核心指导写在一起）。
      本决定修订 hook-append-or-replace、config-customization-as-extensions 与 hook 触发方式。
  - identity: hook-table
    nature: normative
    decision: accepted
    content: |
      用户确认的 hook 表（时机 → 框架此时保证 → 送达方式 → Git 扩展注入）。送达方式见 hook-reference-files：「生成读取指令」指 update 在每个显式读取点的登记位置（见 wording-28-hook-positions）生成「Follow the output of `xirang hooks --read <point>`.」。
      - `explore` / `propose` / `build` / `snack` / `apply` / `archive` `.before`：阶段已选定尚未开始；生成读取指令；Git 只在 `apply.before` 注入隔离方式选择（见 wording-22-git-apply-before）。
      - `explore.self-review.before` / `propose.self-review.before`：即将进行收尾自查；生成读取指令。
      - `apply.self-review.before`：即将委派任一 Review（full-change、partial、Opt 后 incremental、修正复审）前的保证检查；生成读取指令。
      - `opt` / `seal` `.before`：该 Quality 子阶段前置条件已满足；生成读取指令。
      - `reviewer` / `optimizer` / `experimenter` `.before`：内部角色已接受委派；生成读取指令。
      - `proposal` / `design` / `tasks` / `semantic-delta` `.before`：即将编写该制品；在制品 reference 中生成读取指令。
      - `apply.after`：Seal 已成功写入；`xirang quality seal` 成功输出携带（本仓库注入反思）。
      - `build.after`：Candidate 已提升；`xirang candidate promote` 成功输出携带。
      - `archive.after`：归档成功，输出注明模式；`xirang archive` 成功输出携带；Git 注入合并与清理（见 wording-25-git-archive-after），放弃或无 `.git-isolation.json` 时不做任何事。
      - `explore` / `propose` / `snack` `.after`：阶段到完成点（Explore 交接、Propose 第 12 步之后、Snack 结束总结前）；生成读取指令。
      不设 `review.before`（被 `apply.self-review.before` 覆盖）；内部角色与制品不设 `.after`（目前没有需求，且没有可靠的完成触发点）；`archive.after` 在所有归档模式下触发并注明模式。
  - identity: propose-self-review-hook
    nature: normative
    decision: accepted
    content: |
      用户选择方案 B：为各阶段自查加 hook 点，命名沿用 before 并把自查视为阶段内子步骤：`explore.self-review.before`（`references/explore/summary.md` 中 Design Summary 呈现前的自查开头显式查询）、`propose.self-review.before`（`references/propose/closing.md` 第 10 步 closing consistency gate 开头显式查询）。Apply 的自查点见 apply-self-review-hook。
      用户理由：为用户可能有用的场景提供支持。用途举例（用户原话要点）：Explore 自查时用户可以自己接入一个 subagent 完成具体检查；Propose 自查可以追加项目特有的检查要求。
      被否决：A 只加 `propose.self-review.before`。
  - identity: apply-self-review-hook
    nature: normative
    decision: accepted
    content: |
      用户选择方案 B：保留 `apply.self-review.before`，删除 hook 表中的 `review.before`。
      `apply.self-review.before` 在每次委派 Review 前的保证检查（`references/quality/review.md` 与 `apply/implementation.md` 的委派前保证检查）开头显式查询，覆盖 full-change、partial、Opt 后 incremental 与 FAIL 后修正复审全部送审情况。用途举例：送审前让 `exploratory-tester` 从用户入口做端到端探索，或要求完整 typecheck 与 lint。`opt.before`、`seal.before` 不变。
      被否决：A 两点都保留（`review.before` 只在进入 Review 步骤时触发一次，与自查点几乎同时触发、难以选择）。
  - identity: context-stays-config
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A（修订 config-customization-as-extensions 中「context 迁为所有制品开始前的 hook」）：`context` 保留为配置项，与 `decomposition`、`reach` 同为框架定制点，读取方式不变。理由：`fragments.md` 要求所有阶段与角色（含 Explore、Apply、Reviewer）读取 context 作为项目背景并在会话中复用，它是随时适用的背景而不是在某时机追加的指导。
      被否决：B 迁为每个阶段与角色的 `.before` hook（需复制十多处或新增通配点）。
  - identity: extension-format-and-cli
    nature: normative
    decision: accepted
    content: |
      Agent 推导（已报告，用户未反对；经 hook-reference-files 修订）：
      - 扩展目录含 `extension.yaml`，声明 `name`、`hooks`（时机 → 知识文件）与配置命名空间；内置 Git 扩展随 CLI 包发布，由 setup 安装到 `.xirang/extensions/git/`。
      - 项目内联 `hooks:` 格式同现有 `stageRules`：时机 → 字符串数组。
      - `xirang hooks --read <point>` 按处理顺序输出该点内容并带来源标题；`xirang hooks`（无参数）列出 hook 表、已启用扩展与各点生效来源，静态点表与 `.xirang/hooks.md` 一致。
      - 时机名不存在时报错并列出有效时机；启用的扩展目录不存在或声明无效时 `config check` 报错，读取也失败，不静默跳过。
      - `quality seal`、`candidate promote`、`archive` 的输出加入 `hooks` 部分（文本与 JSON）。
  - identity: baseline-record-ownership
    nature: normative
    decision: accepted
    content: |
      用户确认（break change，不迁移旧数据）：
      - 基线写入 Quality JSON，由新增的 `xirang quality baseline "<change>"` 由 CLI 自行读取当前 HEAD 写入并校验；Reviewer 等通过 `xirang quality status` 读取基线。
      - 顺序：准备通过、选定分支或进入新 worktree 后，在实际工作的 checkout 中记录基线；worktree 中必须先记录、后提交转移文件。
      - Git 扩展把隔离方式、分支名、原分支与 worktree 路径写入新文件 `.git-isolation.json`，供归档后的合并与清理读取；`.apply-isolation.json` 不再使用，旧 Change 中的该文件不迁移。
      - 去掉 Git 扩展时，Apply 在当前分支工作，只记录基线。
      用户原话要点：「本次直接就 break change，不用考虑之前内容的迁移问题。那其实可以做得更干净一些」；「Branch 之类的一个记录，应该是一个新的文件存在」。
      被否决：B 基线单独放在核心文件 `.apply-baseline.json` 由 Agent 写入。
      更正 Agent 先前说法：Quality CLI 的代码原本不读取 `.apply-isolation.json`；读取其 baseCommit 的是 Reviewer、Apply / Archive skill 与隔离指导。
  - identity: baseline-kept-in-core
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A：保留 Apply 基线（Apply 开始时的 commit）作为核心记录。
      作用：Reviewer 以 `git diff <基线> HEAD --name-only` 得到本 Change 改动过的全部文件作为导航起点之一，并以 `merge-base --is-ancestor <基线> HEAD` 确认 checkout 在正确历史线上；Apply 的验证范围为基线到 HEAD 的 diff 加未提交改动。保留理由：不在任何 Contract 术语范围内的改动（误改的无关文件、遗留调试代码、未清理的旧引用、被删除的文件）只能靠完整 diff 发现，Cleanliness 维度依赖它。
      被否决：B 去掉基线，Reviewer 只从 Contract 与仓库检索出发。
  - identity: config-migration-under-break-change
    nature: normative
    decision: accepted
    content: |
      用户选择方案 B：配置仍由 `xirang update` 按 `configVersion` 自动迁移（`stageRules`/`rules` → `hooks:`，`apply.defaultIsolation` → `git.*`）；只有 Change 数据（如 `.apply-isolation.json`）不迁移。理由：配置中的规则是用户写下的意图，旧键被忽略会使规则悄悄失效，而迁移只需几行映射。
      被否决：A 配置也不迁移，旧键由 `config check` 报错后用户手改。
  - identity: prompt-wording-scope
    nature: normative
    decision: accepted
    content: |
      Agent 推导（待用户不反对）：依 stageRules.explore，本 Change 涉及的提示词措辞在 Explore 逐处确认。从核心指导原样移入 Git 扩展知识文件的文本只改变位置、不改措辞，不逐处确认；新写或改写的措辞逐处确认，包括：hook 查询片段、Apply 基线记录步骤、Reviewer 读取基线的方式、各显式 hook 点的查询位置、本仓库 `apply.after` 自优化内容，以及因 Git 内容移出而需要改写的核心衔接句。
  - identity: hook-refactor-framing
    nature: normative
    decision: accepted
    content: |
      用户确认的 Change 目标改述（用户原话：「现在的 before after 等，其实可以作为 hook 机制重构，那么原来的 git 相关的内容很多会被重构，但是其他的内容依然是保留在原来的地方。同时考虑到作为 hook 被重构，所以保留的内容需要做对应的调整。」）：以 `before` / `after` hook 机制重构息壤的阶段衔接点；Git 工作流策略重构为经 hook 注入的内置默认内容；其他内容保留原处，只做与 hook 衔接所需的调整。已确认的机制细节不变。
      划分：
      1. 重构为 Git hook 内容（原样搬迁、措辞不变）：`references/apply/isolation-branch.md`、`isolation-worktree.md`、`isolation-current-branch.md`（注入 `apply.before`）；`references/archive/git-handoff.md`（注入 `archive.after`）；Apply 入口的隔离方式选择与 `apply.defaultIsolation` 读取。
      2. 原处保留并调整：共享片段 `stage-rules` / `role-rules` 与配置说明中的 stageRules 句改为 `xirang hooks <点>`；`apply/design-revision.md` 改查 `propose.before`；Apply 准备步骤改为查询 `apply.before`、执行注入内容后 `xirang quality baseline`，入口核对基线；Reviewer 与 Optimizer 改从 `quality status` 读基线并查询各自 `.before`；Archive skill 核心只保留运行 CLI 并执行输出携带的 `archive.after` 内容，Git 字段由注入内容报告；Explore Summary 自查、Propose 第 10 步、Apply 送审前保证检查、Opt 与 Seal reference 各加查询点；模型 `references-home` 等随之更新。
      3. 不动：Quality 的 commit 绑定、HEAD 捕获、partial Review 与 Opt 的 Git 用法；`context`、`decomposition`、`reach`；Reviewer 从功能出发确定查看范围的指导。
  - identity: reviewer-branch-check-via-hook
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A（撤销先前「分支校验由 Git 扩展注入 `reviewer.before`」的推导）：`xirang quality baseline` 首次运行时由 CLI 读取当前 HEAD、当前分支与 checkout 根目录一并写入基线；因基线在进入实际工作的 checkout 后、任何转移提交前记录，三者即实现 commit 起点、实现分支与实现目录（branch 隔离为新分支，worktree 隔离为 worktree，不隔离为当前分支）。Reviewer 检出资格脚本全部改读 `xirang quality status` 中的这三项，不依赖扩展；Git 扩展不再向 `reviewer.before` 注入内容。`.git-isolation.json` 只保留归档所需的 `method`、`originalBranch` 与 worktree 的 `sourceRoot`。
      理由：early partial Review 属于核心，其 detached 检出校验需要实现分支名；Reviewer 协议保持自洽；「不在错误 checkout 上审查」的防护在有无扩展时都成立。
      被否决：B 维持 Git 注入分支校验（去掉扩展后 partial Review 无法校验，核心协议依赖扩展字段）。
  - identity: wording-01-stage-rules-fragment
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/fragments.md` 片段 `stage-rules`，用于阶段入口、自查、opt、seal 与各 `.after` 显式查询点）：
      原文：Read this stage's additional guidance with `xirang config project --select stageRules.<key>`. Apply only this stage's rules under common's configuration scope.
      改后：Read this point's additional guidance with `xirang hooks <point>`. Apply only this point's guidance under common's configuration scope.
      理由：查询来源从 stageRules 配置改为 hook 表；片段不再只用于阶段入口。
  - identity: wording-02-role-rules-fragment
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/fragments.md` 片段 `role-rules`，用于 Reviewer、Optimizer、Experimenter 说明开头）：
      原文：Read your additional project rules with `xirang config project --select stageRules.<key>`. Do not inherit other stage or role rules.
      改后：Read your additional project guidance with `xirang hooks <role>.before`. Do not inherit other stage or role guidance.
      理由：查询来源改为 hook 表；注入内容包括扩展内容，不只是项目规则；用词与 stage-rules 片段一致。
  - identity: wording-03-configuration-use-hooks
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/fragments.md`「Configuration use」中描述作用范围的句子）：
      原文：`stageRules` apply only to the matching user stage or delegated role; each stage or role skill names its own query, and you query only that one. Rules add to built-in guidance rather than replacing it.
      改后：Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes a `hooks` section, follow it as that point's guidance. Hook guidance adds to built-in guidance rather than replacing it.
      理由：作用范围改为 hook 点，查询位置不限于 skill 入口；新增句说明随命令输出携带的触发方式（制品 `.before`、`apply.after`、`build.after`、`archive.after`）；保留「追加而非替换」。
  - identity: wording-04-design-revision-propose-hook
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/references/apply/design-revision.md` 第 6 行中句）：
      原文：You act under Propose's responsibility for Change artifacts; run `xirang config project --select stageRules.propose` and follow the effective rules.
      改后：You act under Propose's responsibility for Change artifacts; run `xirang hooks propose.before` and follow the effective guidance.
      理由：查询来源改为 hook 表；Apply 中途修订相当于临时进入 Propose，适用进入时的追加内容；该路径没有 Propose 收尾自查与完成点，不触发 `propose.self-review.before` 或 `propose.after`。
  - identity: moved-git-text-field-adjustments
    nature: normative
    decision: accepted
    content: |
      Agent 推导（已报告，用户未反对）：搬入 Git hook 内容的隔离与归档交接文本中，凡涉及 `.apply-isolation.json`、`baseCommit` 记录与读取的句子改为 `.git-isolation.json`（不含基线）与核心基线，这些句子逐处确认措辞；其余逐字搬迁。`optimizationBaselineCommit` 为孤儿引用，随改写删除。
  - identity: wording-05-apply-baseline-step
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/skills/apply-change.md` Flow Outline 第 2 步；准备阶段第 7、8 步删除）：
      原文：2. Step 2: Isolation router — skip this step when Preparation validated existing isolation; otherwise read the one method reference selected by Step 1. Do not load mutually exclusive methods.
      改后：2. Step 2: Baseline — run `xirang quality baseline "<name>" --json`. If it lists uncommitted paths, ask the user whether to include them in the baseline or stop; rerun with `--include-dirty` only on the user's choice. Never alter those files.
      用户要求：该步不假设 `apply.before` 的内容；`.before` 内容先执行由共享 hook 说明统一指导。worktree 中执行由 Git 内容自身要求。
  - identity: quality-baseline-command
    nature: normative
    decision: accepted
    content: |
      用户确认的 `xirang quality baseline "<change>"` 行为（经用户裁决修订再次调用）：
      - 首次运行：检查当前 checkout 的未提交改动；本 Change 目录 `.xirang/changes/<name>/` 与 `xirang status` 列出的本 Change 绑定 Record 视为 Change 本身，不计入、不列出、不阻止记录。没有其他未提交改动时记录 HEAD（baseCommit）、当前分支（branchName）与 checkout 根目录（checkoutRoot）；有则拒绝记录并列出这些路径，用户同意纳入基线后以 `--include-dirty` 重新运行。
      - 再次运行：核对当前分支与 checkout 根目录是否与记录一致；一致则原样返回已记录基线，不一致则报错并说明差异（例如应在记录的 worktree 中工作）。不再检查未提交改动，不覆盖基线。
      用户选择方案 A：恢复时「是否在正确分支/目录工作」的确定性核对由 CLI 负责，有无 Git 扩展都成立；被否决：B 由 Git `apply.before` 内容让 Agent 核对。
  - identity: before-timing-stated-by-content
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A：不在共享 hook 说明中增加「先完成 `.before` 内容」的统一规则。`.before` 只表示内容在该点送达并从该点起适用；需要先完成的前置动作由注入内容自身写明（例如 Git 的 `apply.before` 写明「Complete this isolation before continuing Apply」，该句在逐处确认 Git 内容时提出）。已确认的第 3 处措辞不变。
      理由：`.before` 同时承载前置动作与全程适用的指导（如「一次只讨论一个问题」「每完成一组已验证目标就提交」），统一的「先完成」规则会使后者被误读。
      用户认为 B（另设阶段内全程时机）语义更合适，但在当前机制下选择 A。被否决：B 另设全程时机（打破只用 before/after 两词，现有 stageRules 多为全程指导需搬迁）；C 统一条件句（仍需 Agent 判断何为前置动作）。
  - identity: wording-07-apply-prep-config-read
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/skills/apply-change.md` 准备第 2 步）：删除 `--select apply` 与「and `apply.defaultIsolation`」。改后：2. Run `xirang status --change "<name>" --json`, `xirang config project --select proseLanguage`. Read the effective `proseLanguage`. Query `xirang quality status "<name>" --json` when current conclusions or missing Quality gates are needed. …（其余不变）
  - identity: wording-08-apply-resume-section
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/skills/apply-change.md` 恢复小节）：标题「### Resume after Preparation and isolation」改为「### Resume」；删除整句「Do not enter a later step or read its reference until Preparation and any required isolation are complete.」，其余不变。skill 头部 `references:` 列表删除三份 `apply/isolation-*.md`（生成清单同步）。
      理由：准备门禁已由准备第 3 步「On every entry, including resumption」保证；分支/worktree 核对移入 Git `apply.before`；基线由幂等 CLI 与「next applicable step」规则覆盖；「read its reference」与 common「Load and reuse」重复。
  - identity: baseline-field-names
    nature: normative
    decision: accepted
    content: |
      Agent 推导（待用户不反对）：Quality JSON 基线字段沿用指导中的现有名称 `baseCommit`、`branchName`，另加 `checkoutRoot`（CLI 记录的 Git checkout 根目录绝对路径）。这样 Reviewer Role 起始段已确认的字面说明「use the baseCommit-to-HEAD diff…」与「Use git diff <baseCommit> HEAD --name-only to navigate」不需改动。
  - identity: quality-review-check-command
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A：新增 CLI 命令（`xirang workspace review-check "<change>" --kind <full-change|incremental> [--early-partial]`），在当前 checkout 中完成 Reviewer 现有的全部确定性检查：启动目录的 checkout 根目录与 projectRoot 一致（规范化路径，含 Windows）、工作区干净（仅允许实际实现 checkout 中本 Change 的 `.quality.json` 有改动）、baseCommit 可解析、检出资格（普通审查要求当前分支与基线 branchName、checkout 根目录与基线 checkoutRoot 一致；early partial Review 要求 detached HEAD，且基线是 HEAD 的祖先、HEAD 是实现分支最新 commit 的祖先）、reviewKind 合法。通过时返回 `baseCommit` 与待审 `head`，不通过时返回委派错误及原因。Reviewer 开始时运行一次、返回意见前再运行一次并比对两次 `head`。意见绑定命令返回的 `head`。
      指导中的检出资格脚本（`reviewer-checkout-eligibility`、`reviewer-kind-check` 片段）、路径比对与 git status 描述删除；其测试由执行提示词代码改为 CLI 测试。
      被否决：B 新增命令只返回信息，检查仍由 Reviewer 按脚本执行。
  - identity: review-check-project-root-flag
    nature: normative
    decision: accepted
    content: |
      Agent 推导（待用户不反对）：`review-check` 接收 `--project-root "<projectRoot>"`，由 CLI 在启动目录取得 checkout 根目录并与之做规范化比对，Reviewer 在切换目录前从启动工作目录运行它。
  - identity: wording-09-reviewer-input-validation
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/agents/reviewer.md`「Input and snapshot validation」整节）：节内只保留三条——
      - Before changing directories or reading Review inputs, run `xirang workspace review-check "<changeName>" --kind <reviewKind> --project-root "<projectRoot>"` from the launch working directory. Add `--early-partial` only for an incremental assignment explicitly identified as early partial Review during Apply and naming the selected goals. Use the returned baseCommit and head, and bind your opinion to that head. Run it again before returning and require the same head. A failed check is a delegation error: report it to the main Agent and return no Review opinion.
      - 增量审查对象定位条（原文不变）。
      - Use git diff <baseCommit> HEAD --name-only to navigate. Review committed HEAD contents.（原文不变）
      删除：首条「Validate changeName, absolute projectRoot, the derived changeDir and reviewKind.」（CLI 校验活动 Change 存在、projectRoot 为绝对路径且是 checkout 根目录、changeDir 存在、reviewKind 合法；缺参即报错，按委派错误处理）、启动目录比对、Windows 路径条、git status 检查、从 `.apply-isolation.json` 读 baseCommit 与目标 commit 条、检出资格说明与脚本、「Capture HEAD…」条。Role 起始段「Derive changeDir from projectRoot and changeName.」保留。
  - identity: subagent-command-group
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A：Reviewer 与 Optimizer 使用的只读查询放在一级命令组 `xirang workspace` 下：`xirang workspace review-check "<change>" --kind <full-change|incremental> [--early-partial] --project-root "<projectRoot>"` 与 `xirang workspace changed-files "<change>"`。命名按操作对象（当前 checkout 相对本 Change 的状态），与 `arch`、`candidate`、`record`、`delta` 的名词风格一致。`xirang quality baseline` 写 Quality JSON，仍留在 `quality` 下。已确认的 Reviewer 与 Optimizer 措辞中的命令名随之替换，其余措辞不变。
      被否决：`subagent`（用户：像在指挥子代理做事，而不是声明使用者）；`quality changes`（与 Change 概念冲突）；B `inspect`（动词，与名词风格不一致）；C `scope`（review-check 不是范围）。
  - identity: wording-11-optimizer-scope
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/agents/optimizer.md` 第 41 行整段，命令组按 subagent-command-group 为 `workspace`）：
      Derive changeDir from the checkout's absolute projectRoot and changeName. If mode is missing or invalid, do not implement; report the delegation gap. Start from the files listed by `xirang workspace changed-files "<changeName>"`, follow their callers and dependencies as the work requires, and assess final file contents, not diff hunks alone.
      删除：笼统输入校验句、读取清单（含 `.apply-isolation.json`）、「Require a resolvable immutable scope baseCommit…」、「Never infer scope from originalBranch…」、「Preserve the Expected Semantic Model…」（与第 25、47 行重复）。写入边界句移至 Role 小节（另行确认）。
      用户要求：Optimizer 后续改写按此模板（输入 → 门禁 → 起点，去除重复与笼统句）。
  - identity: changed-files-command
    nature: normative
    decision: accepted
    content: |
      用户确认的 CLI 能力：`changed-files "<change>"` 返回本 Change 的改动文件清单（基线到 HEAD 已提交改动 ∪ 未提交改动），只返回路径，不返回 diff 内容。命令为 `xirang workspace changed-files "<change>"`。
  - identity: wording-12-optimizer-write-boundary
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/agents/optimizer.md` 第 19 行；第 41 行末写入边界句随第 11 处删除）：
      改后：You are Xirang's delegated Optimizer. The main Agent owns scope, result commits, further investment, independent Review scope and Seal. Edit only implementation and tests; do not create or rewrite Git history.
      理由：「只改实现与测试」已排除正式模型、Delta、Change Plan、Quality JSON；Seal 已归主 Agent；Archive 是用户阶段；Sync 为无对应操作的旧术语；写入边界与主 Agent 职责同处 Role 小节。
  - identity: wording-13-optimizer-line43-removed
    nature: normative
    decision: accepted
    content: |
      用户确认：删除 `guidance/agents/optimizer.md` 第 43 行整段（「Keep inspection read-only…」至「…independent incremental Review.」）。依据：各句与第 19、23、27、49、53、55 行重复；「Do not automatically inherit stageRules.apply or enter a user stage」源自 477a5c464 的 stageRules 作用域隔离，目的已由 role-rules 片段「Do not inherit other stage or role guidance」覆盖，无独立作用。
  - identity: git-delivery-by-cli
    nature: normative
    decision: accepted
    content: CLI 仅校验、同步模型、封存 Change 与绑定 Record；不暂存、不提交，不接受提交说明参数或返回 Git 哈希。默认和 quick 新交付成功后，Agent 按 git.commitGuide 单独用 Git 提交本次归档涉及的路径，保留无关暂存内容。提交失败报告“已归档、未提交”，不重跑归档、不合并；abandon 不提交。
  - identity: git-delivery-messages
    nature: normative
    decision: accepted
    content: |
      用户确认：提交格式采用 ATE 的 `git.commitGuide`（用户配置，指向用户的提交说明指导文件，如本仓库 `~/.codex/skills/git-commit-reasons/SKILL.md`；接受项目相对、`~/` 与绝对路径；不存在或不可读时告警并按未配置处理；无内置模板；`git.commitMessage.boundary|archive|merge` 退役）。适用范围扩大：不仅归档提交，Apply 中的阶段性保存提交也使用同一 commitGuide。
      用户原话：「我之前一直想说的就是 commit guide，那这个 commit guide 它不仅仅在归档的时候提交能够有作用，在 apply 的时候阶段性的一个保存也是使用这一个 commit guide」。
      Agent 推导（待用户不反对）：Apply 期间主 Agent 的全部提交（阶段保存、Required Corrections 修正提交、Opt 结果提交）都使用 commitGuide；合并提交仍按 ATE merge-strategy-dependent-message（no-ff 一行引用、squash 按 guide 或 `-C`、ff-only 无说明）。`git.commitGuide` 为核心配置（Git 是前置条件），由核心 Apply 与 Archive 指导读取。
  - identity: archive-token-efficiency-overlap
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A：既有 Record `archive-token-efficiency.md`（ATE）并入本 Change，两份 Record 都绑定到本 Change；ATE 的归档 Git 流程成为 Git 扩展 `archive.after` 的内容；两份记录的冲突逐项由用户裁决后在各自记录中更新。已识别的重叠与冲突：
      1. 提交格式：ATE `git.commitGuide`（只用于交付提交，无内置模板，三个旧键退役）与本记录提交格式讨论待调和（git-delivery-messages）。
      2. 谁做交付提交：Agent 在 CLI 归档成功后单独提交。
      3. ATE 分支处理与合并说明规则作为 `archive.after` Git 内容。
      4. ATE reflection-stage-rule 与本仓库 `apply.after` 自优化待调和。
      5. ATE 的 base 来源与归档前单次查询随本记录的基线与 hook 调整。
      被否决：B 分开处理（`archive.after` 内容被连续改写两次，交付提交归属冲突仍需先定）。
  - identity: archive-commit-by-cli
    nature: normative
    decision: accepted
    content: CLI 仅校验、同步模型、封存 Change 与绑定 Record；不暂存、不提交，不接受提交说明参数或返回 Git 哈希。默认和 quick 新交付成功后，Agent 按 git.commitGuide 单独用 Git 提交本次归档涉及的路径，保留无关暂存内容。提交失败报告“已归档、未提交”，不重跑归档、不合并；abandon 不提交。
  - identity: reflection-at-apply-after
    nature: normative
    decision: accepted
    content: |
      用户裁决（冲突 4，方案 A）：本仓库的反思规则从 `stageRules.archive` 移到项目 `hooks:` 的 `apply.after`，Seal 成功后立即反思（随 `xirang quality seal` 成功输出送达，Apply 过程中不进入上下文）。反思提交留在 Change 分支上，随后续合并进入主分支。本仓库 `.xirang/config.yaml` 在本 Change 中手动调整，不依赖自动迁移（自动迁移会把它移到语义不符的 `archive.before`）。
      理由：实现上下文在 Seal 后最完整；归档常在新会话进行，届时缺乏实现证据。ATE reflection-stage-rule 当时的顾虑（apply 规则过早进入上下文）已由 `apply.after` 消除。
      被否决：B 放到 `archive.after`。
  - identity: ate-adjustments-derived
    nature: normative
    decision: accepted
    content: |
      Agent 推导（待用户不反对）：ATE 中依赖旧结构的内容随本记录调整——交付说明所需的 base 取自 Quality 基线（`xirang quality status`）而非 `.apply-isolation.json`；ATE pre-archive-single-query 的一次查询改为：`xirang hooks archive.before`、git 有效配置（strategy、deleteAfterArchive、commitGuide）、`xirang status` 制品检查、`git status`；`.git-isolation.json` 与 worktree 时 sourceRoot 当前分支的查看移入 Git 扩展 `archive.after` 内容（归档后从归档目录读取）。
  - identity: wording-15-reflection-hook
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（本仓库 `.xirang/config.yaml` 项目 `hooks:` 的 `apply.after`，原 `stageRules.archive`）：
      原文：交付归档且 Git 交接完成后，回顾本次 Change，将值得 Xirang 自优化的点连同证据记入 `docs/reflection/` 并单独提交；没有则说明。
      改后：回顾本次 Change，将值得 Xirang 自优化的点连同证据记入 `docs/reflection/` 并单独提交；没有则说明。
      理由：时机由 `apply.after` 决定；「单独提交」保留，提交信息按 commitGuide。
  - identity: wording-14-archive-prepare-removed
    nature: normative
    decision: accepted
    content: |
      用户确认（修订先前「移入 Git archive.before」的提议）：删除 `guidance/skills/archive-change.md` 第 3 步「Prepare delivery」整步，不移入 Git 内容。依据：识别已删除 Record 已按 ATE open-deterministic-git-prep 与 record-handling-on-archive 取消；读取隔离记录移到 Git `archive.after`（归档后从归档目录读取）；未提交改动由 CLI 在移动前检查。Git 扩展不在 `archive.before` 注入内容。
  - identity: wording-16-archive-commit-message
    nature: normative
    decision: accepted
    content: Agent 归档后按 git.commitGuide 写自己的 Git 提交说明；要求逐文件列出时归档目录和模型同步各列一项。CLI 不接收说明。
  - identity: wording-17-archive-run-cli
    nature: normative
    decision: accepted
    content: 默认运行 xirang archive <change> --json，quick 加 --quick；两者均不传提交说明。新交付成功后由 Agent 单独用 Git 提交。提交失败报告已归档、未提交，不重跑归档。
  - identity: wording-18-archive-git-handoff-removed
    nature: normative
    decision: accepted
    content: |
      用户确认：删除 `guidance/skills/archive-change.md` 第 5–6 步「Git handoff and agent git flow」整步，后续编号前移。合并、清理与分支处理由 Git 扩展 `archive.after` 内容随 `xirang archive` 成功输出送达；Git 配置由 Git 内容读取；`git.commitMessage.*` 退役；非 Git 仓库由 CLI 入口报错。
      随之：`references/archive/git-handoff.md` 按 ATE 简化流程重写为 Git 扩展 `archive.after` 内容（核心改完后逐处确认）；删除 `commit-boundary.md`、`commit-archive.md`、`commit-merge-summary.md`；skill 头部 `references:` 同步删除。
  - identity: wording-19-archive-summary-output
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/skills/archive-change.md`；经用户修订：不新增 archive commit）：
      - 原第 7 步改为：Include change, schema, archive location, quality gate result and Semantic Model sync result. …（中间句不变）… Disclose known abandoned optimization attempts and remaining warnings. 删除「agent-owned git follow-up status, Merge Strategy and cleanup responsibility」与「Do not report that CLI created an archive commit, performed a merge or deleted a feature branch.」
      - 输出模板删除 Agent Git Follow-up、Merge Strategy、Cleanup Responsibility 三行；不新增 Archive Commit 行（Agent 推导：与第 7 步一致，待用户不反对）。
      - Guardrails 删除「or make Git commits」。
      合并、后续处理与清理结果由 Git 扩展 `archive.after` 内容自行报告。
  - identity: wording-20-archive-step1
    nature: normative
    decision: accepted
    content: |
      用户确认：`guidance/skills/archive-change.md` 第 1 步末尾删除「; do not resume Git handoff」。已归档时 CLI 只返回 alreadyArchived，不携带 `archive.after` 内容。
  - identity: wording-21-apply-commit-guide
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`guidance/skills/apply-change.md` 第 43 行「For workflow-managed artifact writes…」之后新增）：
      Write every commit message in Apply by the guide from `xirang config project --read git.commitGuide`.
      放在 skill 正文而非 `implementation.md`：恢复时可能直接进入 Opt 而不读 implementation.md。
  - identity: stage-commit-is-core
    nature: normative
    decision: accepted
    content: |
      Agent 更正（已报告，用户未反对）：hook 表中「Git 在 `apply.before` 注入每组目标完成后提交」有误。阶段提交属于核心（Flow 第 3 步「When a group is committed」、partial Review 与送审都依赖提交，属 Git 基础设施）；Git 扩展的 `apply.before` 只负责隔离方式选择及其方法。
  - identity: wording-22-git-apply-before
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（Git 扩展 `apply.before` 内容；经自查修订时机）：
      Unless `changeDir/.git-isolation.json` exists, select branch, worktree or current-branch isolation from explicit user input or `git.isolation`; only `ask` prompts when no method was selected. When the workspace has uncommitted paths besides this Change and its bound Records, also offer worktree isolation. For branch or worktree, read the one matching reference and follow it after Preparation; record the baseline on the selected checkout before any transfer commit:
      - branch: `.xirang/extensions/git/isolation-branch.md`
      - worktree: `.xirang/extensions/git/isolation-worktree.md`
      Current-branch isolation needs no further step.
      自查修订理由：原「complete it before continuing Apply」会使隔离先于准备门禁，门禁拦下时留下分支/worktree（worktree 方式下 Change 与 Record 已转移）；用户选择方案 A。被否决：C 维持原句接受残留；B 核心第 2 步前加通用说明。
      Agent 推导（已报告，用户未反对）：内置扩展文件由 setup 安装到 `.xirang/extensions/git/`，隔离方法 reference 移入该目录；`isolation-current-branch.md` 删除，归档时缺少 `.git-isolation.json` 按不隔离处理、不合并。
  - identity: wording-23-git-isolation-branch
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`.xirang/extensions/git/isolation-branch.md`；经用户修订删除开头句）：
      # Git Branch Isolation
      1. Record the current branch as `originalBranch` before switching.
      2. Check `git show-ref --verify --quiet refs/heads/<change-name>`. If the branch exists, require explicit confirmation before `git switch <change-name>`; otherwise create it with `git switch -c <change-name>`.
      3. After switching, verify `git branch --show-current` equals `<change-name>`. Stop on mismatch.
      4. Persist `path.join(changeDir, '.git-isolation.json')` with `method: "branch"` and `originalBranch`.
      删除：开头「Use this reference only after branch isolation is selected.」、原第 1 步、baseCommit 记录、branchName 字段、原第 6 步验证范围。
  - identity: worktree-isolation-simplified
    nature: normative
    decision: accepted
    content: |
      用户选择方案 B：`isolation-worktree.md` 按 ATE 原则（record-handling-on-archive、open-record-verification）简化。保留核心流程：记录 originalBranch 并从 HEAD 创建 worktree；转移本 Change 目录、绑定 Record 与用户确认的未提交文件（混合无关改动的文件仍由用户决定）；在 worktree 记录转移前 HEAD 后提交转移文件并以 `xirang status` 核对覆盖与 drift；只清理源目录中被转移的文件；写入 `.git-isolation.json`。删除：已删除 Record 的归属识别、逐字节与临时检出核验、清理前逐项再核对；这些保证交由 Git 自身拒绝行为与 `xirang status` 承担。
      被否决：A 只改涉及基线与记录文件的句子。
  - identity: wording-24-git-isolation-worktree
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（`.xirang/extensions/git/isolation-worktree.md`）：
      # Git Worktree Isolation
      1. Record the current branch as `originalBranch` and create a clean worktree from `HEAD`, normally with `git worktree add .worktrees/<change-name> -b <change-name> HEAD`.
      2. Transfer this Change's files under `.xirang/changes/<name>/`, every Record that `xirang status --change "<name>" --json` lists as bound, and the uncommitted paths the user confirms. If a file mixes this Change with unrelated edits, ask the user to include the entire file, split it manually and retry, or abandon worktree isolation. Copy each path's final state into the worktree, reproducing deletions.
      3. In the new worktree, record the Change baseline before committing any transferred paths. Commit the transferred paths and confirm that `xirang status --change "<name>" --json` reports the same bound Records. Stop on any mismatch before touching the source.
      4. In the source checkout, restore the transferred tracked paths with `git restore --source=HEAD --staged --worktree -- <paths>` and remove transferred untracked files. Touch no other path.
      5. Persist worktree `changeDir/.git-isolation.json` with `method: "worktree"`, `originalBranch` and absolute `sourceRoot`.
      删除：开头说明句；第 3 步覆盖与 drift 核对；第 5 步「run every remaining Apply step in the worktree」（CLI baseline 再次调用核对 checkoutRoot）。`.git-isolation.json` 保留：`archive.after` 需要 originalBranch（不可推导）、sourceRoot、method；`apply.before` 以它判断已隔离。
  - identity: wording-25-git-archive-after
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（Git 扩展 `archive.after` 内容，新文件，替代 `references/archive/git-handoff.md`）：
      # Git Delivery
      After an abandon, or when the reported archive has no `.git-isolation.json`, do nothing. Otherwise read `git.merge.strategy`, `git.branch.deleteAfterArchive` and `git.commitGuide` with `xirang config project --select git`.
      For worktree isolation, confirm that `sourceRoot` is on `originalBranch`; do not reset, clean, stash or commit unrelated changes there. Then, in one `&&`-chained call, merge `<change-name>` into `originalBranch` with the configured strategy; for worktree isolation, remove this worktree with `git worktree remove` without `--force`; and when `deleteAfterArchive` is true and the strategy is not squash, delete the branch with `git branch -d`. Let Git refuse conflicts, dirty worktrees and unmerged branches. On any failure, stop, keep the worktree and branch, and report what completed.
      Merge message: for no-ff, one title line referencing the archive commit hash; for squash, a message by the guide for the squashed content, listing the archived Change and the model sync as one entry each, or `git commit -C <archive commit>` when no guide is readable; for ff-only, none.
      Report the merge strategy, what completed or remains pending with the reason, and whether the worktree and branch were removed or kept.
      依据：ATE branch-handling-via-git-safety、merge-strategy-dependent-message、merge-commit-no-file-listing、derived-defaults-self-review。
      Agent 撤回先前推导「`xirang archive` 成功输出附带基线」：合并分支即 `<change-name>`，worktree 即归档时所在 checkout，不需要基线。`xirang archive` 成功输出不含提交哈希，合并说明引用 Agent 随后独立完成的归档提交。
  - identity: wording-26-seal-quality-json
    nature: normative
    decision: accepted
    content: |
      用户确认：`guidance/references/quality/seal.md` 第 12 行删除「; include it in the normal Git handoff」。Quality JSON 位于 Change 目录，随 Change 移入归档并由 Agent 的归档提交带上。
  - identity: wording-27-apply-output-archive
    nature: normative
    decision: accepted
    content: |
      用户确认：`guidance/references/apply/output.md` 第 8 行删除「; Archive owns branch return and isolation cleanup」，保留「Apply MUST NOT switch branches or remove the worktree」（Agent 在实现 checkout 归档提交，`archive.after` 在该 worktree 合并与清理）。
  - identity: wording-01-02-inline-source-heading
    nature: normative
    decision: accepted
    content: |
      用户确认（修订第 1、2 处，原查询片段被取代）：运行时输出 hook 内容时按来源分段，每段前加标题，合法空点不输出正文：
      **Additional guidance from `<source>`:**
      <content>
      `<source>` 为扩展名（如 `git`）或 `project hooks`。原「只适用于本点」「不继承其他阶段或角色」不再需要（内容只出现在其位置）。
  - identity: hooks-user-doc
    nature: normative
    decision: accepted
    content: |
      用户选择方案 A：`xirang setup` / `update` 由代码中的 hook 表生成 `.xirang/hooks.md`，包含：按流程顺序的总表（点名、框架此时保证、写入位置或随哪个命令送达）、一段文字流程图（各点先后关系，如 `explore.before → explore.self-review.before → explore.after → propose.before → …`）、`hooks:` 与 `extension.yaml` 的写法示例。本项目当前生效来源经 `xirang hooks` 运行时查看。`config` 说明与 `setup` 引导提及该文档。
      被否决：B 框架仓库手写 `docs/hooks.md`（会过期）；C 只有 `xirang hooks` 命令输出（发现成本高）。
  - identity: hook-reference-files
    nature: normative
    decision: accepted
    content: 在每个登记的显式读取位置固定生成 Follow the output of `xirang hooks --read <point>`.，不读取扩展来决定是否生成。不复制正文。读取时先验证，按 extensions 顺序读取并标注来源，最后追加项目 hooks。合法点无内容成功返回空；已启用扩展的声明无效或该点声明的文件不可读时，读取失败，错误指出点、扩展及原因，提示 Agent 告知用户，不输出部分内容。新增、修改或清空内容在下一次读取生效，不需要 update。
  - identity: wording-29-hook-read-line
    nature: normative
    decision: accepted
    content: |
      用户确认措辞（生成器在每个登记的显式读取点写入）：Follow the output of `xirang hooks --read <point>`.
      句式同 decomposition 入口；取代第 1、2 处的查询片段与直接写入方案（来源标题由 CLI 输出携带）。第 4 处 `design-revision.md` 改为：固定生成该句（`<point>` 为 `propose.before`）。第 3 处「Configuration use」措辞不变。
  - identity: wording-28-hook-positions
    nature: normative
    decision: accepted
    content: |
      用户确认的 hook 读取指令插入位置（在每个登记位置固定生成「Follow the output of `xirang hooks --read <point>`.」）：
      - `<stage>.before` / `<role>.before`：各 skill 与角色说明中原 `{{stage-rule-entry}}` 位置；
      - `explore.self-review.before`：`references/explore/summary.md`「Before a ready Summary:」之前；
      - `explore.after`：同文件末尾，交接 Propose 时；
      - `propose.self-review.before`：`references/propose/closing.md` 第 10 步开头；
      - `propose.after`：同文件第 12 步之后；
      - `snack.after`：`skills/snack.md` 结束总结之前；
      - `apply.self-review.before`：`references/apply/implementation.md` 第 23 行委派前保证检查开头；
      - `opt.before`：`references/quality/optimization.md` 标题之后；
      - `seal.before`：`references/quality/seal.md` 标题之后。
  - identity: artifact-before-delivery-correction
    nature: normative
    decision: accepted
    content: |
      Agent 更正（Propose 取证发现，待用户不反对）：hook-table 与 hook-reference-files 中「制品 `.before` 由 `xirang instructions <制品>` 输出携带」不成立——CLI 不注册 instructions 命令（artifact-workflow-commands「以文件指导与查询协同推进」），现有 rules 由 `xirang config project --artifact <id> --select rules` 读取。更正：`proposal` / `design` / `tasks` / `semantic-delta` `.before` 与其他显式点相同，由框架固定在 `.xirang/references/artifacts/<id>.md`（编写该制品前读取）生成「Follow the output of `xirang hooks --read <id>.before`.」。`rules` 迁出后 `config project --artifact` 只过滤 rules，随之移除；drafting 等处「Query `xirang config project --artifact <id> --select rules`」随之删除。随 CLI 输出携带的点为 `apply.after`、`build.after`、`archive.after`。
  - identity: worktree-transfer-in-review-scope
    nature: normative
    decision: accepted
    content: 用户确认：纳入本 Change 并带入新 worktree 的未提交实现属于累计审查范围。基线记录新 worktree 的分支、根目录及转移提交前的 HEAD；不在源目录记录，不在转移提交后重定基线。若转移提交含 carried.ts，后续实现才修改 later.ts，在干净工作区，Reviewer 的基线到 HEAD 差异和 workspace changed-files 均应列出两个文件；只列出 later.ts 不合格。
  - identity: config-error-agent-repair
    nature: normative
    decision: accepted
    content: |-
      检查配置失败时，CLI SHALL 保留原文件，先报告实际文件、可定位的字段与具体原因，再提示可请 Agent 修复或迁移，并附可直接使用的提示词。
      提示词要求 Agent 读取生效配置，以 `xirang config` 核对当前版本格式，保留项目规则、注释与无关设置，仅修复报错部分；意图冲突先询问用户，完成后运行 `xirang config check` 并说明改动与结果。
      迁移无法安全完成时，update SHALL 保留原配置及版本，报告实际路径、可定位的字段与原因，并采用 config check 的 Agent 修复提示与提示词。CLI 不为同时出现的新旧键自动决定合并、去重或覆盖。
      配置含非法值时，check 退出 1，错误仍指出实际文件、字段和原因，随后提供 Agent 修复提示与提示词，文件字节不变。
      迁移因配置错误无法完成时，用户看到实际文件、失败原因及可直接交给 Agent 的修复提示词；原文件字节和版本不变。
  - identity: empty-change-delivery
    nature: normative
    decision: accepted
    content: |-
      默认交付和 `--quick` SHALL 在写入前拒绝完全空的 Change，并提示补充实际制品。完全空指 Change 目录树没有任何文件、没有绑定 Record，且没有待写模型单元。仅缺少 Delta 或 tasks.md 不构成完全空；`--abandon` 仍可封存空目录，不需要 Git 提交。
      Change 仅含空目录、没有绑定 Record 且没有模型写入：默认交付与 `--quick` 拒绝，模型、活动目录、归档目录和 Git HEAD 不变，不添加归档标记；`--abandon --yes` 可原样封存。只有一份 proposal.md、没有 Delta 或 tasks.md 的 Change 不因本规则被拒绝。
  - identity: archive-after-preflight
    nature: normative
    decision: accepted
    content: |
      默认、quick、abandon 三种新归档均在任何写入前读取 archive.after。已启用扩展的该点文件不可读时，报告扩展及路径并停止，不写正式模型、不移动 Change 或绑定 Record、不提交；修复或禁用扩展后可重试。预读成功也只在归档成功后交付指导。仅查询既有归档不读取或交付该点内容。
  - identity: extension-validation-before-update
    nature: normative
    decision: excluded
    content: 否决将扩展验证作为 update 的前置条件。独立验证命令保留，读取 hook 时仍须验证。
  - identity: standalone-extension-validation
    nature: normative
    decision: accepted
    content: 保留独立验证指令，读取 hook 和 update 无需先执行它，update 不调用它。用户选择 A：extensions check 的参数沿用配置的引用方式，内置扩展用名称（git），项目扩展一律用目录，启用前后相同。项目目录 ./vendor/checks 声明 Audit 时通过 ./vendor/checks 检查；Audit 不作为该目录的查询别名。
  - identity: migration-comment-lines
    nature: normative
    decision: accepted
    content: 框架生成的 YAML 说明放在对应键上方的独立注释行。迁移受影响键时，将其行尾注释保留为独立注释行；未修改字段布局不变。无法安全迁移时报告原因并保留原文件及版本。
  - identity: config-check-independent-errors
    nature: normative
    decision: accepted
    content: config check 汇总所有独立可检查的问题：两个扩展均缺少声明时报告两条路径，同一合法声明的两个知识文件缺失时报告两个文件。hook 实际读取失败仍不输出部分内容。
  - identity: review-scope-exclusions
    nature: informative
    decision: accepted
    content: 本次不处理并发问题及 Windows 专项修改或专项验证；保留旧审查意见。
  - identity: hook-preview
    nature: normative
    decision: accepted
    content: 允许用户和 Agent 随时用 hooks --read 预览已登记点的指导，包括 Seal、Candidate 提升、归档之前读取 apply.after、build.after、archive.after。主动读取只显示指导。工作流在约定时机自动交付；用户与 Agent 按约定使用内容，预览不执行操作或证明操作已完成。
  - identity: extension-namespace-projection
    nature: normative
    decision: accepted
    content: 用户选择 A。普通配置加载、选取核心字段和 update 迁移不打开扩展目录。config project 显式选取扩展字段或请求完整投影时，以及 config check 时，读取已启用扩展的声明确认字段归属。扩展损坏不阻断核心字段查询或配置迁移。未声明的字段不能以扩展值返回；退役配置不能因此恢复。
  - identity: extension-qualified-fields
    nature: normative
    decision: accepted
    content: 用户确认以 extension.yaml 的 name 作为扩展配置顶层键，退役独立 configNamespace 声明。A 扩展和 B 扩展都有 Demo 字段时，分别以 A.Demo 和 B.Demo 配置、投影和查询；二者各有自己的值且不依赖启用顺序。内置 Git 沿用 git.isolation 等路径。
  - identity: reserved-extension-prefix
    nature: normative
    decision: accepted
    content: 第三方扩展名不能占用 git、hooks、configVersion 等框架保留字段（含退役根键），声明检查指出冲突；内置 git 拥有 git.*。git.isolation 在单选及与 B.Demo 一起选择时均为内置隔离策略。A.Demo、B.Demo 独立。
  - identity: exact-extension-name-selection
    nature: normative
    decision: accepted
    content: 扩展名不能包含点号（.）。声明 acme.quality 无效，声明 acme 有效。扩展配置选择以点分隔，首段与已启用的完整扩展名精确匹配，其余段是字段路径；acme.quality.mode 选择 acme 下的 quality.mode，A.Demo 同理。无需显式方括号语法。
structure:
  elements:
    - identity: extensions
      parent: collaboration-structure
    - identity: extension-mechanism
      parent: extensions
    - identity: git-adapter
      parent: extensions
    - identity: branch-isolation
      parent: git-adapter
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
      `capability-specification` SHALL 标识具有明确职责边界、处理机制、异常结果和可观察验收承诺的能力规格。每个实例 SHALL 具有完整的 4+N Contract，包含 Scope and Non-goals、Business Logic、Edge Cases and Exception Handling、Key Acceptance Cases 四个固定 Section，以及有独立维护价值时的附加 Section；关键验收 Section SHALL 包含非空 Acceptance Case。

      父能力 SHALL 在自身抽象层级独立表达完整承诺，子能力进一步精化。层级由语义精化关系决定，不按实现文件或固定深度划分。概念定义、工作身份和规范指导不因具有 Contract 而适用此 Kind。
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
      - name: 写入获授权制品
        body: |-
          Agent SHALL 在授权范围内写入项目与 Change 制品。

          - **Apply 获准修改项目**
            - Change 已进入 Implementation
            - Agent 写入实现所需项目文件
        acceptanceCases: []
      - name: 消费 CLI 查询与投影
        body: |-
          Agent SHALL 消费 CLI 提供的查询与投影结果推进编排。

          - **需要模型上下文**
            - Agent 需要确定性模型信息
            - 它使用 CLI 查询结果
        acceptanceCases: []
      - name: 按需委托 Internal Agents
        body: |-
          Agent SHALL 按角色委托 Internal Agents：独立正确性评估交给 Reviewer，优化执行交给 Opt，实验交给 Experimenter；主 Agent 不以自身判断或 Opt 自测代替必需的独立 Review。需要反复尝试或会产生大量输出的实验 SHALL 委托 Experimenter，主 Agent 只取回结论与证据文件路径；需要用户实时参与的实验由主 Agent 自行执行，不经 Experimenter 中转。

          - **需要用户实时参与的实验**
            - 实验需要用户在 Chrome 中配置自动填充、观察窗口是否弹到屏幕，或由用户告知需先点登录按钮
            - 主 Agent 自行执行该实验，输出按大输出规则写入文件并只读取摘要
        acceptanceCases: []
      - name: 不替代用户授权
        body: |-
          Agent SHALL NOT 替代用户作出需要明确授权的决策。让用户参与前，Agent SHALL 按 common 的决策分级处理每个待决事项：改变用户已确认意图、或推导与查证都无法确定的事项由用户裁决；能明确推导的默认值由 Agent 自定并附依据呈现，不记为用户确认；事实先查证，包括决定依赖现有内容时它为何被引入、该理由是否仍成立。各类判定标准与问法只由 common 维护。

          Apply 中设计改变确定后，Agent SHALL 在更新记录、修改 Change 制品与继续实现之前，先呈现简短设计变更摘要，说明改了什么、影响哪些 Section 或决策，并等待用户确认；用户对 Agent 已呈现读法（如 Review QUESTION）的裁定本身即构成授权，不再询问。

          Agent SHALL 以原则判断哪些动作须先取得用户的明确同意：把工作推进到用户尚未看过并同意的状态（开始或恢复实现、进入另一阶段、任何模式的归档、提升 Candidate），或在当前工作内无法撤回、影响超出当前工作（替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent）。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有的确认仍然保留：进入 Apply 即实现至 Step 6 输出，Apply 中的设计改动仍须用户确认；进入 Build 可编写并校验 Candidate，提升前仍须用户确认 review digest；进入 Archive 即授权默认交付，quick 与 abandon 仍须用户明确选择。Agent 自行加载阶段 skill（如按描述匹配自动加载或只为查看规则）不改变当前阶段，需要切换时按阶段转变规则先征得用户同意。只为动作做准备、使其可行或提出它——确认设计、完成上一步、呈现选项——不构成授权。

          本保证按上述可判别条件承诺 Agent 的判断依据；不承诺任意模型对任意自然语言措辞必然正确区分，行为评估只证明所测模型与场景下的表现。

          - **Candidate 等待确认**
            - CLI 返回有效 review digest
            - Agent 请求用户确认而不自行 promotion

          - **已表达偏好不重复询问**
            - 用户已说“弹出让我处理就可以了”，设计验证页的处理方式
            - Agent 不再询问是否由用户人工处理，而在下一次回复中附依据呈现该推导

          - **提问补足用户未见的信息**
            - Reviewer 结论指出配置文件为符号链接时 setup 判定失败，该结论此前未告诉用户
            - Agent 提问时说明触发场景与该结论，不只称“这个问题”，用户无需再问“恢复路径是什么意思？”或“这个情况是十分巧合的吗？”才能判断；本次会话已告知且未变化的内容不再重复

          - **实验后改变方案**
            - Apply 中实验表明原定方案不可行，用户说“可以继续了”
            - Agent 先呈现设计变更摘要并等待确认，确认前不修改 Change 制品、不继续实现

          - **用户加载 Apply 即开工**
            - 用户调用 `xirang-apply-change` 并给出 Change 名，没有另说“开始实现”
            - Agent 完成入口核对后直接实现并推进到 Step 6 输出，不再停下询问是否开工

          - **同一消息限定只读**
            - 用户调用 `xirang-apply-change` 并说“先看看状态”
            - Agent 只做只读检查并报告，不修改项目

          - **Agent 自行加载阶段 skill**
            - Explore 中 Agent 为确认 Apply 的规则自行读取 `xirang-apply-change`
            - 当前阶段仍是 Explore，不开始实现；需要转入时先征得用户同意

          - **提出选项不等于授权**
            - Snack 完成后 Agent 提出可用 quick 归档
            - 用户选择该模式前不执行归档
        acceptanceCases: []
      - name: 不重做确定性操作
        body: |-
          Agent SHALL NOT 自行重做 CLI 已提供的确定性操作。

          - **CLI 提供原子转换**
            - Realization 需要 promotion、sync 或 archive
            - Agent 调用 CLI 而不手工模拟转换
        acceptanceCases: []
      - name: 负责优化范围与最终验证
        body: |-
          主 Agent SHALL 在必需 Review 前确认受托实现已提交、适用测试已运行通过，委派 Reviewer 审查 checkout 的当前 HEAD；可以按非冲突质量维度并行委派，并在取得全部有效结论后合并为一条 Review opinion。主 Agent SHALL 确定 Opt 委托范围、处理越界和契约问题，依据实际代码、证据、收益、成本与风险判断继续投入；优化前实现须通过 `full-change` Review。主 Agent SHALL 根据累计优化改动、行为保持与测试覆盖决定最终所需测试；保留改动必须独立 Review，按影响选择 full-change 或 incremental，全量测试不自动要求。已确认的当前 Change 原有正确性缺陷 SHALL 修复并对缺陷修复及影响执行 `incremental` Review。full-change Review 失败时，主 Agent SHALL 修正并提交，续用给出失败意见的 Reviewer（每个失败维度各一）对修正做 incremental Review，通过后委派新的 Reviewer 做 full-change Review。必需的验证全部通过、证据适用、交付完整且无未解决的正确性或恢复问题后才可保存最终成功状态并完成；旧 Review 不证明后续改动，后续代码变化重新判断受影响验证。

          主 Agent SHALL 在收尾告知放弃优化的事项、原因及处理结果；中断更换写入者前确认旧 Opt 停止，无法确认归属或恢复可靠时不继续完成。Reviewer 输入或 HEAD 变化导致无法形成意见时修正委派、重新审查，不把该错误当作实现 FAIL。

          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。
        acceptanceCases: []
      - name: 按用户意图修改项目配置
        body: |-
          Agent SHALL 将用户明确提出的长期配置要求或上下文明确的配置修改写入当前项目对应配置项，不重复请求同一内容的保存授权；仅本次要求不得升级为长期设置，范围不明时先澄清。模型自行提出或推断的习惯未经用户确认不得持久化。

          修改前 SHALL 按 common 入口读取项目根 reference `.xirang/references/configuration/edit.md`，先查字段定义与说明，优先更新已有项，不另存同义个人偏好。没有对应能力时说明限制，不造无效键。修改 SHALL 保留无关用户内容，不通过直接改 configVersion 跳过迁移；配置修改须符合当前角色授权，Reviewer 保持只读。

          修改后 SHALL 重新读取适用有效配置并核对，完成必要配置校验，简短报告字段、前后值、影响操作与生效时机；不必展示整份 check。用户可直接编辑，也可委托 Agent 处理缺失文件或按完整项目配置模板修复损坏的原文件，并在修复后运行 `xirang config check`。CLI 不承担恢复；不为修复另设命令、文档或工作流程。context 读取出错不得被冒充为成功，也不得成为无法获取诊断/编辑指导的循环门禁。无文件监听或自动 session 刷新。

          - 在 Definition 加载深度配置语境中，“以后默认展开三层”：更新 definitionDepth 为 3；“这次展开三层”：仅本次读取；“改成三层”且正在讨论配置：更新对应字段。此处“展开”不表示裁剪树或浏览器状态。
          - 已有隔离配置项时，用户提出默认 worktree：更新 apply.defaultIsolation，不另写同义个人偏好。
        acceptanceCases: []
      - name: 按阶段计划推进并告知阶段转变
        body: |-
          请求点名多个阶段时，Agent SHALL 依序推进，进入各阶段时告知用户，不再确认阶段计划。请求隐含用户未点名的阶段（如在 Explore 中说“实施”隐含先经过 Propose），或 Agent 判断工作应转入另一阶段（如从 Apply 回到 Propose 或 Explore）时，Agent SHALL 先告知用户将经过哪些阶段，经用户同意后才推进。

          点名或已同意的阶段计划 SHALL 满足中间审阅与开始实施的确认：Propose 形成完整 Change 后呈现 Change 摘要即进入 Apply，用户可随时叫停；该摘要仍说明 Propose 自行补充的内容及其依据和位置，以及影响用户判断的警告、证据缺口与覆盖例外，这些说明不阻塞进入 Apply。用户裁决与 Apply 中的设计变更仍须用户参与。

          Apply 中转入方案实验或设计讨论仍在 Apply 内，Agent SHALL 告知用户，无需征求同意。每次阶段转变及 Apply 内的上述转入 SHALL 与随后继续的工作一并告知，不以只有文字、没有后续工作的告知单独结束回合。

          - **隐含跨阶段**
            - 用户在 Explore 中说“实施”
            - Agent 先告知将经过 Propose 与 Apply 并征求同意；同意前不写 Change 制品，也不开始实现

          - **已同意计划后进入 Apply**
            - 用户已同意经过 Propose 与 Apply，Propose 形成完整 Change
            - Agent 呈现 Change 摘要，其中说明自行补充及其依据和位置与非阻塞警告，告知进入 Apply 并在同一回复中开始 Apply 入口核对

          - **Apply 中转入实验**
            - Apply 中无头登录失败，Agent 需要实验其他登录方式
            - Agent 告知转入方案实验并随即开始实验，不停下征求同意；实验表明需要回到 Explore 重新设计时，先取得用户同意再转入

          Agent SHALL 把已授权工作做到其范围终点，包括完成该范围内用户要求的调整之后；进度随下一项动作报告，不单独发出只报进度的回复；仅在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent，或已授权范围的输出完成时结束回合。
        acceptanceCases: []
      - name: 大输出写入文件
        body: 预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），Agent SHALL 先将输出写入文件，再只读取所需部分（如失败项、汇总统计或相关片段），不把完整输出读入上下文。该规则由 common 公共基础声明：主 Agent 经 common 取得，Reviewer 与 Optimizer 经其制品内联的公共基础取得；Experimenter 不加载公共基础，由其角色内容直接规定同一规则。
        acceptanceCases: []
  element:agent-workbench-projection:
    declaration:
      identity: agent-workbench-projection
      kind: capability-specification
      parent: project-tooling-configuration
      title: Agent 工作面投影与同步
      definition: Agent 工作面投影与同步是息壤按工具能力交付可用工作指导的能力。它按交付对象区分公共与阶段 skills、内部 Agent 制品和共享 references，并承担跨对象的登记、工具适配、确定性生成、受管同步与一致性验证；具体角色执行和用户语义决策由对应 Agent 承担。
    sections:
      - name: Scope and Non-goals
        body: Agent 工作面投影与同步 SHALL 按 tools 能力交付公共/阶段 skills、内部 Agent 制品和共享 references，并承担跨制品的登记、确定性生成、受管同步及一致性验证。具体角色执行、用户设计判断和项目实现由对应 Agent 承担。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          工作面 SHALL 从统一登记按工具能力生成各类指导，并在同步中保持内容一致性、用户边界及文件长度约束。

          #### 统一登记与交付

          setup/update SHALL 使用同一清单和共享生成流程交付 common、六个阶段 skills、适用内部 Agent 制品及 references。阶段 ID 与 skill 名称/目录对应为 propose→xirang-propose、explore→xirang-explore、apply→xirang-apply-change、archive→xirang-archive-change、build→xirang-build、snack→xirang-snack，每个阶段登记一次。common 是公共入口，Reviewer/Optimizer/Experimenter 是内部角色，不形成额外阶段；成员不由 profile 选子集，不生成平行 command 工作面。

          受管新增、覆盖、替换和删除 SHALL 按显式登记名称及受管依据定位，保留用户文件，不按前缀、glob 或名称模式猜所有权。工具能力、安装路径和格式由显式元数据提供；跨平台通过路径 API 定位逻辑等价的文件。

          工具特有改写 SHALL 在共享管线按制品类型、适用条件、阶段和优先级确定性执行。支持 skills 的工具直接生成 skills，skill 变换不调用 command adapter；生成入口不独立实现隐式改写。

          #### 内容分工与一致性

          common SHALL 由公共基础与主 Agent 部分组成：公共基础提供 Philosophy、统一语义依据、identity 基本约束、关键路径定义、加载复用、大输出处理、配置使用核心、context 查询及外部系统按需入口；主 Agent 部分提供阶段选择、用户权限与回合推进（决策分级、授权原则、阶段计划确认、推进与停止）、写制品前的配置规则入口及配置修改入口。主 Agent 读取完整 common；Reviewer、Optimizer 制品在生成时内联公共基础，不加载 common。用户可从 common 选择阶段，也可直接进入阶段并补齐 common；保留已选阶段，不循环加载。阶段 skills 承担各自入口和推进，内部角色制品承担完整角色定义，references 承担完整专项指导。

          内置 references SHALL 唯一交付于项目根 `.xirang/references/<组>/<名>.md`，各工具目录不复制内容。配置 Agent 工具的工作面使 Apply 与适用的 Reviewer 制品按工作条件指向同一项目根的诊断和代码退役 reference；设计、实现或验证依赖外部系统的行为时，各阶段与内联公共基础的 Reviewer、Optimizer 经公共基础的按需入口取得同一项目根的外部系统 reference。受管交付不表示在阶段或角色入口预读。语义写作、默认分解方法、方法编写、证据与测试质量、编码共享规则、开放式保证边界判据、外部系统、制品写作配置规则、配置修改、实验路由、Design Record 和 Quality 指导各有唯一来源。动态数据分别通过 config project、status --change、quality status 查询；静态复用不取消模型、Record、配置、Git 或 Quality 的适用状态检查。

          同 Agent、同项目、当前仍有效可用的指导可复用，新 Agent、上下文丢失或指导变化时重读，不无条件预加载全部指导。配置修改 reference 为 `.xirang/references/configuration/edit.md`，common 在用户修改请求时引导加载。更新保留项目方法、用户文件及显式 decomposition 与 reach 值。

          同一规范内容的工具投影 SHALL 行为等价，源模板与生成面同步。验证检查工作流登记、目录、导出、入口、公共依赖、读取路由、停止条件、权限和交接；普通散文或标题顺序不替代行为依据。

          #### 文件长度

          生成的每个 workflow SKILL.md SHALL 不超过 20,000 个字符，每个 reference 不超过 12,500 个字符。字符按 Unicode 码点计数，逐文件计算、覆盖所有已定义工具变体。超限诊断按文件与变体报告实际字符数、限值和超出量，按字符数降序；同文件同长度变体合并，不同长度分别列出。拆分/精简保持协议及可达入口，长度通过不证明行为改善。

          公共、阶段和内部角色工作面 SHALL 从同一键登记交付 stageRules 的作用域与查询入口；阶段只查询本阶段，Reviewer、Optimizer、Experimenter 制品只查询自身角色键，不把规则复制进模型。受管生成继续按显式名称登记替换，在 Windows、macOS、Linux 上保持相同阶段规则语义。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 生成与同步 SHALL 对工具配置和能力定义不匹配给出可操作错误。未支持内部 Agent 制品的工具不生成该类型，但仍交付支持的 skills/references，Project Build 不因缺少 subagent 制品受阻。未登记或缺少受管依据的用户文件不得删除或覆盖；同名不构成所有权。不可用或失效指导不能凭已加载的历史记录替代，应重新取得所需内容。超限文件须明确报告，不能以目录总字符数掩盖单文件问题。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 统一固定工作面
            body: 对同一工具配置执行 setup/update，得到 common 和六个精确 skill 名称，包括 xirang-apply-change、xirang-archive-change；支持内部 Agent 的工具另有三个角色，入口均可解析。
          - name: 工具变换与用户文件
            body: 同输入及工具定义生成同内容；匹配变换不影响其他工具。目录中同名非受管用户文件保持原样，自定义 decomposition 值不变。
          - name: Reference 唯一与按需加载
            body: 普通读取配置直接使用 common；用户要求修改时加载项目根 edit reference。各工具均定位同一个可读 reference，不产生目录内副本。
          - name: 独立文件限值
            body: skill 为 20,000 个字符，reference 为一行 12,500 个字符时均通过；在该 reference 末尾再加一个字符，只报告 reference 超限 1 个字符，不把两文件相加。
          - name: 变体分组
            body: Explore 的 default/claude/codex 均为 20,341 个字符时合并报告，超限 341 个字符；Propose 的 claude/codex 为 20,404、default 为 20,380 个字符时分别报告超限 404 与 380 个字符。
          - name: 不支持内部 Agent 的工具
            body: 工具只支持 skills：仍交付公共和阶段指导，Build 可通过 Candidate 编写、校验、确认与提升推进。
          - name: 跨平台阶段规则入口
            body: Windows 与 POSIX 的工具目录分隔符不同，但生成的六个阶段均查询各自 stageRules.<阶段>；工作面按平台路径 API 定位，用户自定义未登记文件不受修改。
          - name: 公共基础内联到内部角色
            body: 对支持内部 Agent 的工具执行 setup/update：xirang-reviewer 与 xirang-optimizer 制品包含与 common 公共基础相同的规则内容，不含加载 xirang-common 的指令，也不含阶段路由或用户权限与回合推进；修改公共基础源后 update，common 与两个角色制品同步变化。Experimenter 制品不含公共基础。
      - name: 指导源文件与组装
        body: |-
          息壤交付的静态指导正文 SHALL 以随安装包发布的 Markdown + YAML frontmatter 源文件维护，代码只负责读取与组装，不内嵌正文。源文件位于安装包 `guidance/` 下：`skills/<skill>.md` 对应 common 与各阶段 SKILL.md，`agents/<agent>.md` 对应内部 Agent 制品，`references/<组>/<名>.md` 一一对应交付的 `.xirang/references/<组>/<名>.md`（含 `artifacts/` 下各制品写作指导），`fragments.md` 集中多处复用的短片段并按名称区分。一份交付文件对应一份源文件；只用一次的内容直接写入使用它的源文件；frontmatter 承载名称、描述等结构化信息。

          正文 SHALL 以单独成行的命名占位（如 `{{model-context-entry}}`）引入共享片段或程序生成内容，名称经代码中的显式清单解析为 `fragments.md` 中的片段或生成函数；不使用 HTML 注释或路径 include 表示引用。必须与代码保持一致的内容（如 Quality 命令的参数与输入形状、阶段表）SHALL 由程序生成，不另建源文件。common 公共基础作为 `fragments.md` 中的共享片段维护，由 common 源与 Reviewer、Optimizer 源以占位引入，同一内容只维护一份；跨角色共用的较长规则（如编码共享规则、开放式保证边界判据）交付为 reference，由片段给出一行读取触发，而不是把正文内联进多个制品。源文件 SHALL 以 Node.js path API 相对安装包根定位，在 Windows、macOS、Linux 上一致。

          - 源文件引用清单中不存在的占位名：生成失败，报告源文件与占位名，不交付含未解析占位的内容。
          - 清单中某条目未被任何源文件使用：一致性验证报告该条目。
          - 交付正文引用的 `.xirang/references/` 路径不在交付集合中，或某份交付 reference 未被任何 skill、内部 Agent 制品或 reference 引用：一致性验证报告该路径或 reference。
          - 源文件缺失或不可读：报告该源文件路径，不以空内容代替。
          - `fragments.md` 中只有显式清单登记的片段名构成片段分隔；片段正文中的其他标题（包括形如片段名的小写二级标题）原样属于该片段，不截断片段。登记的片段缺失或同名片段重复时生成失败并报告片段名。

          - **片段内部标题不截断内容**
            - 公共基础片段内有一个未登记为片段名的二级标题 `## reuse`，其后还有大输出、context 查询与外部系统入口规则
            - common、Reviewer 与 Optimizer 制品都完整包含该标题及其后的全部规则
        acceptanceCases: []
  element:agents:
    declaration:
      identity: agents
      kind: element
      parent: participants
      title: Agents
      definition: Agents 是可代表息壤推进 Realization 的执行主体。它们理解 Semantic Model 与项目证据，形成或调和 Change，实现 Change，组织独立评估，并在用户授权下推进模型构建与 Change 收束；Agents 分为 Agent 与 Internal Agents。
    sections:
      - name: 理解语义与项目证据
        body: |-
          Agents SHALL 理解 Semantic Model、Change、用户决策与项目证据，并以其作为推进依据。

          - **判断下一步行动**
            - Agent 接手 Realization
            - 它先读取适用语义与证据
        acceptanceCases: []
      - name: 形成或调和 Change
        body: |-
          Agents SHALL 按适用 Formation Path 形成或调和 Change。

          - **Change 尚未形成**
            - 用户意图或已有实现需要规范化
            - Agent 使用 Intent-first 或 Implementation-first Path
        acceptanceCases: []
      - name: 实现 Change
        body: |-
          Agents SHALL 将已形成 Change 落实到项目。

          - **Change 进入 Implementation**
            - Change 已完成 Formation
            - Agent 依据 Expected Semantic Model 修改项目
        acceptanceCases: []
      - name: 组织独立评估
        body: |-
          Agents SHALL 组织对项目结果的独立评估。

          - **Apply 产生项目状态**
            - 当前实现可供验证
            - Agent 委托适用 Internal Agent 评估
        acceptanceCases: []
      - name: 经授权推进构建与收束
        body: |-
          Agents SHALL 仅在用户授权下推进 Semantic Model Build 与需要授权的 Change 收束事项。

          - **授权尚未获得**
            - 下一状态转换需要用户确认
            - Agent 暂停推进并请求授权
        acceptanceCases: []
      - name: 分为两类协作身份
        body: |-
          Agents SHALL 分为 Agent 与 Internal Agents。

          - **分配执行与判断**
            - Realization 同时需要编排和独立评估
            - 分别由 Agent 与 Internal Agent 承担
        acceptanceCases: []
  element:apply:
    declaration:
      identity: apply
      kind: element
      parent: change-implementation
      title: Apply
      definition: Apply 是 Change Implementation 中落实 Change 项目改动的活动，独立承载按 Expected Semantic Model、Change Plan 与当前状态实施普通项目工作及处理相应修正。存在 tasks.md 时按执行与验证安排推进，并将结果交给 Verify；优化阶段集成受托 Opt 的实施与主 Agent 的最终验证编排，不承担逐方向选择协议或模型同步归档。
    sections:
      - name: 以 Expected Semantic Model 为目标
        body: |-
          Apply SHALL 以 Expected Semantic Model 为项目目标状态。

          - **开始 Change Implementation**
            - 当前模型与 Delta 可推导 Expected Model
            - Apply 依据该目标判断实现工作

          Apply SHALL 从首次实现和首次修正起，按完整用户承诺而非已有实现或测试确定预期。从用户起点追到可观察结果；对契约要求不同结果的入口，分别核对区分条件及其结果。

          首次进入或恢复 Apply 时，Apply SHALL 先读取 Change Plan，再经 `xirang expected` 读取目标语义：先取改动索引，再依据 Plan 只为当前工作所需的 identity 取得期望内容，不再打开 Semantic Delta 文件或把当前 Contract 与 Delta 自行合并；正式模型有无语义内容走同一路径，不因首建增加前置检查。CLI 报告 Change 无效时不得把预览或未经校验的 Delta 当作可实施的目标。用户进入 Apply 即授权实现至 Step 6 输出；进入 Apply 的同一消息限定只读检查时，只做只读检查，不改项目。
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
          当 `tasks.md` 存在时，Apply SHALL 以其中与用户对齐的目标和验证方向推进，遵守用户明确要求的先后次序；对未指定顺序的目标 SHALL 根据当前代码与测试现状安排实施顺序、文件、测试动作、层级、命令和具体操作。Apply SHALL 不以这些现场判断修改已确认的目标语义或业务时序。

          - **Change 具有目标任务**
            - Apply 开始执行
            - 先读取目标 Contract 与 Plan，再确定实际实施与验证方法

          - **用户指定目标顺序**
            - 任务排列及 Plan 明确目标 A 须先于 B
            - Apply SHALL 在 A 完成后推进 B
        acceptanceCases: []
      - name: 处理 Required Corrections
        body: |-
          收到任一 Review 意见时，Apply SHALL 先把该轮全部未裁定的范围问题（QUESTION）一次交用户裁定，说明各读法、后果与推荐，不自行定夺；把任一 Review 发现或 QUESTION 交用户时，所给上下文包含关键路径保证当前是否成立，以及该问题涉及关键路径保证、本 Change 的其他保证，还是本 Change 不承诺的行为（如其未处理的既有问题）；恢复时若当前上下文不含完整意见，则从 Quality 历史还原其 findings，结合已确认裁定和修订结果核对，未完成前不开始修正、Opt 或 Seal；裁定作为设计变更处理，采用较宽读法时新增的承诺情况并入 Required Corrections。

          收到 Required Corrections 时，Apply SHALL 把 findings 当作证据而非处方：对每条 finding 写出受影响的用户可观察结果，在该保证的保证边界内找出其他条件成立时单独出错仍导致错误结果的条件，以这些反例核对送审前的保证清单与现有证据，再确定修正范围；并说明该保证为何没守住：清单未列出该情况、列出的证据没有测出、后来的改动破坏了它、需求本身变化，或该保证的保证边界为开放式；属于开放式保证边界时，先按共享保证检查把范围问题连同有界读法交用户裁定，再确定修正。与 finding 归因不同时，须证明新的归因能解释原故障。修正范围由契约和已证实的原因界定，而非以 findings 清单为限。完成修正后，对修正影响的每项保证重新自查并形成新提交。full-change Review 失败后的修正 SHALL 先由给出该失败意见的 Reviewer（每个失败维度各一）针对修正做 incremental Review，通过后再由新的 Reviewer 做 full-change Review；incremental Review 失败时修正后再次交同一 Reviewer。同一保证再次失守时按恢复纪律处理；仅需裁决意图或范围时才交回用户。目标和修正进度由主 Agent 按需更新，Reviewer 与 Quality CLI 不自动修改任务文件。Opt 引入的问题按证据修正或撤销；基线漏掉的本 Change 缺陷经修复后须经针对修复及其影响的独立 incremental Review。

          - **交用户的 Review 问题说明所处位置**
            - 关键路径保证已在此前回复中告知全部成立且之后未变；Review 发现配置文件为项目内符号链接时 setup 判定失败，该行为不属于本 Change 的承诺
            - Apply 提问时说明该问题属于本 Change 不承诺的既有行为，并给出 Reviewer 观察到的触发场景；不重复关键路径状态
        acceptanceCases: []
      - name: 产出可独立评估的项目状态
        body: |-
          Apply SHALL 产出可交由 Verify 独立评估的项目状态。

          - **一轮 Apply 完成**
            - 当前修改已完成
            - 项目状态可供独立 Review
        acceptanceCases: []
      - name: 提供可复现证据
        body: |-
          Apply SHALL 为当前项目状态提供可复现证据。真实环境证据 SHALL 绑定其取得时的 commit 并存放在 Git 之外，记录所用命令、环境与输出文件位置，在 Review 委托与最终汇报中以文件路径和 commit 引用，不写入 Change 目录或 Quality 记录。

          - **状态交给 Verify**
            - Apply 声明当前实现可评估
            - Verify 可取得证明目标行为的证据
        acceptanceCases: []
      - name: 集成受托优化执行
        body: |-
          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

          Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

          优化修改不自动重复普通 Apply 任务循环；代码历史和恢复由 Git 承载，Quality SHALL NOT 创建代码 checkpoint。
        acceptanceCases: []
      - name: 实现取舍与维护质量
        body: |-
          Apply SHALL 选择使职责与控制流清晰、使修改集中于相关位置的抽象与代码组织：Change 的各部分保持自身内聚，部分之间的依赖经显式、最小的共享机制，而非零散修改同一代码；避免增加对当前实现没有具体收益的结构。合理的提取、增加、合并或删除抽象均可；不以文件、函数、层数或代码行数直接判断优劣，也不为假想未来扩展增加结构。

          实现纪律 SHALL 保留对删除不必要代码、使用标准库或平台能力及直接表达的偏好。

          Apply SHALL 选择能完整兑现目标的高效实现，不以改动量最小为目标。缺陷修复须定位并消除原因，重跑暴露故障的检查，并验证契约要求的受影响行为；原反例转绿本身不能证明修正完整。

          Apply SHALL 在诊断缺陷或意外失败时核对契约、区分故障暴露处与应修复处；偶发失败的单次成功重跑不作为已修复的结论。现有职责全部或部分不再属于其当前实现位置时，在选择方案前区分应退役的专用实现和仍需保留的职责，并沿按旧、新要求行事的角色或组件的实际入口，对齐仍给出旧要求的位置。送审前自查按同一条件读取退役指导，核对实际入口，包括只检查已提交实现而不再编辑的情况。只有能指出从各实际入口查到哪些加载或运行的内容决定该场景结果，才能报告该项已验证；链路未查完时指出尚未核查的部分。已移除承诺的专用实现必须在本次 Change 内退役；既有用户数据未获明确处置授权时保持不动。
        acceptanceCases: []
      - name: 进入前确认绑定记录已落实
        body: |-
          Apply SHALL 以整个 Change 为单位开工：Change 中仍有影响目标的未决决策时不开始实现，不支持先实现已就绪的局部目标而其余目标继续设计。每次进入 Apply，包括首次开始与中途暂停后恢复，SHALL 读取 CLI 报告的每份绑定记录覆盖状态，不重做覆盖检查。覆盖缺失或过期时 SHALL 在实现前停止，告知用户需返回 Propose，经用户同意后转入 Propose；相关范围发生 drift 时 SHALL 停止并先与用户解决设计；全部为当前且无相关 drift 时才继续实现。实现后、交给 Review 前不再重复该核对。

          Apply 中用户要求或裁定设计修改时，SHALL 在更新记录、修改 Change 制品与继续实现之前，先呈现简短设计变更摘要，说明改了什么、影响哪些 Section 或决策，并等待用户确认；用户对 Apply 已呈现读法（如 Review QUESTION）的裁定本身即构成授权，不再询问。确认后 SHALL 先更新记录；改动局限于其点名的 Section 时，以 Propose 职责在 Apply 内完成定点修订，该确认即授权本次修订与 Apply 继续，修订后直接继续 Apply；否则转入 Propose 属于阶段转变，经用户同意后由 Propose 更新 Change 与覆盖，再重新进入 Apply。

          - **记录在暂停期间被修订**

            - Apply 暂停后用户在 Explore 修订了绑定记录 r1，恢复 Apply
            - status 报告 r1 过期，Apply 不继续实现，告知需回到 Propose 更新 Change 并重新记录覆盖，经用户同意后转入 Propose。

          - **无关归档不阻塞**

            - 暂停期间另一个 Change 归档，只修改了与 r1 相关范围无关的 Element
            - 恢复时 r1 仍为当前，Apply 继续。

          - **相关范围被修改**

            - 暂停期间另一个 Change 归档修改了 r1 覆盖位置所在的 Section
            - Apply 停止并先与用户确认设计前提是否仍成立。

          - **没有绑定记录**

            - Change 没有绑定记录
            - 入口核对不阻塞，按既有准备流程继续。

          - **实验后改变方案**

            - Apply 中途实验表明原定的无头登录不可行，用户回复“既然当前方法可行，那就使用当前方法”，随后说“可以继续了”
            - Apply 先呈现设计变更摘要（改用的方法、受影响的 Section 与设计决定）并等待确认；确认前不更新记录、不修改 Change 制品、不继续实现。

          - **裁定已呈现的读法**

            - Apply 把一个 Review QUESTION 的两种读法交用户，用户选择较窄读法
            - 该裁定已授权修订，Apply 不再另行呈现摘要请求确认，更新记录后按定点修订继续。
        acceptanceCases: []
      - name: 送审前按保证自查
        body: |-
          首次进场时，Apply SHALL 从目标 Contract 及其 Acceptance Cases 独立列出本次 Change 的承诺，包括未被 Goal 或修正项点名的承诺。每项写明条件、入口及预期可观察结果；实现可满足一个结果却违反另一个时分别列出。主题名可用于分组，但不能充当承诺。恢复时对照当前目标核对同一清单，只补遗漏或更新已变化的项。关联已有证据；缺证据时写明应检查的入口与结果，不据此断言缺陷。

          动手前独立识别可能遗漏的情况；修后用原先暴露问题的案例验证修复，并检查原行为应保持的相邻情况。追踪依赖同一承诺的其他入口、调用方和工作流；不同实现路径分别验证，已有证据只有覆盖同一路径和结果才可复用。分别说明发现的问题与已验证的修复。交审前回看目标 Contract 查漏，再按清单核对累计实现。

          每次请求 Review（包括可选的提前部分审查）前，Apply SHALL 按共享的保证检查标准分析实现机制，在对话中展示受审工作建立或影响的每项保证、Contract、design 决定和项目声明的支持环境所覆盖的失败情况及其证据；每项证据应能检出该情况失守，范围外情况不列、不要求逐项说明理由。清单只出现在对话中，不写入 `tasks.md`、`design.md` 或其他文件；不规定表格等呈现格式。自查发现确有问题的情况时，Apply SHALL 先自行修补并再次自查，直到自己看不到问题才送审，不依赖 Reviewer 逐轮发现。

          - **自查发现问题先修补**
            - 清单中“受管祖先目录是符号链接”这一情况没有能失败的证据，补测后确认实现会经过该链接
            - Apply 修复并重新自查，验证范围内的情况均有能检出失守的证据才送审
        acceptanceCases: []
      - name: 关键路径证据先行
        body: |-
          Apply SHALL 在送审前的保证清单中标出关键路径保证：design.md 写明关键路径保证时以其为准；design.md 未点名时，按 common 的 Key path 定义识别承载每项改进的保证，不得把未点名视为零项。

          Apply SHALL 先在用户实际入口为关键路径保证取得证据，再加固其他情况，并在 change-level Review 之前完成。关键路径保证依赖外部系统（网站、第三方 API、浏览器或设备等夹具只能模拟的行为）时，SHALL 在真实环境验证，夹具结果不替代真实环境证据；纯本地逻辑以现有测试跑通用户实际入口即可。只有需要用户本人身份、凭证或亲自在场的操作才请用户配合，所需操作一次提出，其余验证由 Apply 自行运行；取不到真实环境证据时明确报告证据缺口，不以夹具结果代替。

          - **合成环境通过而真实入口未跑通**
            - 自动登录 Change 的关键路径保证依赖第三方登录页；合成页面与夹具测试全部通过，真实站点尚未从用户实际入口跑通
            - Apply 不把夹具结果当作关键路径证据，不先处理导出期间挑战、排队刷新等边界情况，也不进入 change-level Review；先在真实站点取得证据，只有需要用户本人在场的验证步骤一次请用户配合，取不到时报告证据缺口

          - **没有 design.md**
            - Change 未撰写 design.md
            - Apply 按 common 的 Key path 定义从保证清单中识别关键路径保证，照常先取得其证据
        acceptanceCases: []
  element:apply-role:
    declaration:
      identity: apply-role
      kind: element
      parent: agent
      title: Apply Role
      definition: Apply 是 Agent 落实 Change 所描述项目改动的工作身份，独立表达写入普通实现、遵循任务安排与处理修正的责任。它以 Expected Semantic Model 为目标，结合 Change Plan 和当前状态推进；在优化集成中由主 Agent 委托 Opt 执行、判断后续投入与最终验证，不替代独立 Reviewer 或执行模型同步归档。
    sections:
      - name: 写入项目实现
        body: |-
          Apply Role SHALL 在 Change Implementation 范围内修改项目文件。

          - **Apply 识别待落实改动**
            - 当前状态不符合 Expected Semantic Model
            - Agent 写入实现所需修改

          Apply Role SHALL 对实现与验证范围负责：采用能兑现完整目标的高效方案；修正缺陷时定位原因并验证实际影响，不以通过单个反例代替交付。

          Apply Role SHALL 按需使用共享诊断和退役指导，依契约确定修复位置，不凭报错位置或绿灯认定原因。它负责使已移除或迁走的职责不再由原位置提供、旧要求不再在其他位置生效，同时保留有效职责；不将退役授权扩展到用户数据，遇需用户裁决的兼容或数据处置缺口时说明影响。
        acceptanceCases: []
      - name: 接收 Verify 返回事项
        body: |-
          Apply Role SHALL 接收普通实现 Required Corrections 并再次执行 Apply。full-change Review 失败后，主 Agent 修正并提交后先安排给出该失败意见的 Reviewer（每个失败维度各一）针对修正做 incremental Review，通过后再安排新的 Reviewer 做 full-change Review。优化中由主 Agent 安排范围和修正，Opt 受托执行优化与局部验证；主 Agent 可委托 Opt 或自行修复当前 Change 基线缺陷，修复后安排针对问题及其影响的独立 Review。

          主 Agent SHALL 对归因、修法、验证范围和提交负责；可以不同意 Reviewer 的归因，但须以证据解释原故障，不能自行推翻 FAIL。意图或范围需要裁决时交回用户，单纯更换实现方案由主 Agent 决定。
        acceptanceCases: []
      - name: 交付状态与证据
        body: Apply Role SHALL 将普通实现及可复现证据交付独立 Review；交付前先在用户实际入口取得关键路径保证的证据，只有需要用户本人身份、凭证或亲自在场的操作才一次请用户配合，其余验证自行运行，取不到证据时报告证据缺口。通过后默认委托干净上下文 Opt 只读发现，再决定授权组实施、重新独立检查或停止。协调者检查每批实际结果并提交保留改动，记录真实交付；累计未审改动必须独立 Review，按影响选择全量或增量，风险不免审。所需验证通过且证据适用后才完成 Seal。
        acceptanceCases: []
  element:archive-quality-gate:
    declaration:
      identity: archive-quality-gate
      kind: capability-specification
      parent: change-closure
      title: Archive Quality Gate
      definition: Archive Quality Gate 是默认交付归档消费 Quality Seal 的能力。它判定记录和绑定提交能否作为入口依据，并区分显式豁免和放弃留档；它不执行测试或代替 Apply 评估实现。
    sections:
      - name: Scope and Non-goals
        body: 归档的质量门禁 SHALL 只消费 Quality 证据，不伪造 Review、Opt 或 Seal，不在归档阶段补做独立审查。
        acceptanceCases: []
      - name: Business Logic
        body: 默认交付 SHALL 检查 Quality JSON 中存在有效 Seal 且绑定的 Git commit 可解析，不比较 HEAD 或工作区、不要求 clean、不要求提前单独提交 Quality JSON。Review、Opt 与最终验证由 Apply/Quality 负责。显式 quick 不要求 Seal，结果为跳过而非通过；放弃留档不消费 Quality 证据。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: 默认模式下缺失、无效或不可解析的 Seal SHALL 阻止写入，给出诊断并交回 Apply；不读取为有效或迁移不支持的旧记录，不从中断的 Opt 推断 skip，不因 HEAD 变化重跑测试。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 下列结果 SHALL 不随工作区是否 clean 而变化。
        acceptanceCases:
          - name: 缺少 Seal
            body: 相同 Change 无 Seal：默认阻止；quick 继续模型与任务门禁但不写 Quality JSON；abandon 进入放弃确认。
          - name: 绑定提交存在
            body: 有效 Seal 的 commit 存在且不等于 HEAD：默认质量门禁通过，不声称本次执行过测试。
  element:archive-role:
    declaration:
      identity: archive-role
      kind: element
      parent: agent
      title: Archive Role
      definition: Archive 是 Agent 按用户决定编排 Change 交付或放弃留档的工作身份。它协调 CLI 消费门禁并执行状态转换，按实际结果报告；它不重判目标语义或替 CLI 写模型。
    sections:
      - name: 通过 CLI 编排 Closure
        body: Archive Role SHALL 在用户选择的模式下调用一次 archive，由 CLI 完成对应状态转换。交付前通过 `xirang status --no-quality` 查询制品，不提前读取或评估 Quality；默认 Seal 只由 Archive CLI 校验，quick 不声称 Quality 已通过。放弃时不因质量、制品或实现进度阻塞，提示实际文件进度并遵守确认；未指定目标时若有交互终端，由 Archive CLI 选择，否则向用户询问确切名称。不得手动写模型。
        acceptanceCases: []
      - name: 限定 Closure 制品处理范围
        body: Archive Role SHALL 原样保留被选 Change 及其已有证据。放弃后只报告留档位置与已知进度，不进入交付后的 Git 提交、合并或清理；已交付后的业务修改走新 Change。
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
  element:branch-isolation:
    declaration:
      identity: branch-isolation
      kind: element
      parent: apply
      title: Branch Isolation
      definition: Branch Isolation 定义 Apply 在正常连续执行路径中选择 Git 隔离方式、保护初始工作区状态、迁移 worktree 改动文件集并持久化证据基线的行为。它支持 branch、worktree 与 current-branch 三种方法，并将后续导航、merge 与 cleanup 交给 Archive。
    sections:
      - name: Apply SHALL 路由到唯一隔离方法
        body: |-
          Apply SHALL 在实现前读取当前分支、`HEAD` 和 `git status --short`，并依据用户显式选择或 `apply.defaultIsolation` 选择 `branch`、`worktree` 或 `none`。`ask` SHALL 在方法未确定时要求用户选择。

          - **配置直接选择隔离方法**

            - `apply.defaultIsolation` 为 `branch`、`worktree` 或 `none`
            - 用户未显式覆盖
            - Apply SHALL 选择对应方法
            - SHALL 不要求额外选择

          - **ask 配置要求选择**

            - `apply.defaultIsolation` 为 `ask` 或未配置
            - 用户未显式选择隔离方法
            - Apply SHALL 要求用户在 branch、worktree 和 current branch 中选择

          - **隔离文档互斥读取**

            - 用户或配置选择 worktree
            - pre-flight scan 已完成
            - Agent SHALL 只读取对应方法的 reference
            - MUST NOT 读取另外两个互斥方法 reference
        acceptanceCases: []
      - name: 非 worktree 初始 dirty state SHALL 经过 router 门禁
        body: |-
          首次选择隔离且 provisional method 为 branch 或 current branch 时，Isolation router SHALL 将 `.xirang/changes/<name>/` 内文件和 `xirang status --change "<name>" --json` 列出的本次 Change 已绑定 Record 直接纳入本次 baseline 范围，不对此请求确认。Record 归属以 CLI 返回的绑定清单为准，不因其位于 Change 目录外或未被 Git 跟踪而改变；比较路径时使用平台路径规则，Windows 不依赖固定斜杠。

          初始 `git status --short` 在排除上述路径后仍有剩余路径时，router SHALL 只针对剩余路径等待用户选择：改用 worktree、明确把剩余改动纳入本次 baseline，或停止 Apply。没有剩余路径时 SHALL 不发起该询问。Apply MUST NOT 自动 stash、commit、reset、clean 或丢弃已有修改；worktree 仍使用其独立的迁移流程。

          - **只存在本次 Change 的文件**：新分支或当前分支的工作区只有 `.xirang/changes/<name>/` 文件和 `.xirang/records/` 下本次已绑定、但未纳入 Git 的 Record 时，二者直接纳入 baseline，无需确认，也不因此改用 worktree。在 Windows 上以平台路径表示同一组文件，决定不变。
          - **混有本次 Change 之外的修改**：若还有未绑定、绑定到其他 Change 的 Record 或其他剩余路径，Apply 只针对剩余路径提供三个选项。门禁解决前，不读取 branch / current-branch reference，也不创建分支。
          - **门禁改选 worktree**：用户改选 worktree 时，router 最终选择 worktree，Agent 只读取该方法的 reference，并按其既有规则迁移。
        acceptanceCases: []
      - name: Branch isolation SHALL 使用原生 Git
        body: |-
          Branch 方法 SHALL 在任何 branch 检测、创建或切换操作前记录进入隔离时的分支为 `originalBranch`，并把当时的 `HEAD` SHA 记录为 `baseCommit`。随后 SHALL 使用原生 Git 检测目标 branch；目标不存在时以 `git switch -c <change-name>` 创建，已存在时经用户明确确认后切换。该方法 SHALL NOT 创建 worktree。

          - **创建 change branch**

            - branch 方法已通过 dirty-state 门禁
            - Apply SHALL 先记录 `originalBranch` 与 `baseCommit`
            - SHALL 使用原生 Git 创建 change branch
            - SHALL 验证当前分支为记录的 `branchName`
            - 不匹配时 SHALL 停止

          - **分支已存在**

            - 目标 change branch 已存在
            - Apply SHALL 在切换前已记录 `originalBranch` 与 `baseCommit`
            - SHALL 要求用户确认是否切换到已有分支
            - SHALL NOT 静默覆盖或重建该分支
        acceptanceCases: []
      - name: Worktree isolation SHALL 迁移改动文件集
        body: |-
          Worktree 方法 SHALL 从当前 `HEAD` 创建干净 worktree，不隐式携带源工作区 dirty files。Apply SHALL 从以下显式来源构建"改动文件集"：change 目录、task Files 路径、Check 引用路径、未完成 Required Corrections 路径与用户明确确认的路径。Apply SHALL 在目标 worktree 重现改动文件集的最终文件状态；集合外 dirty files SHALL 留在源工作区。

          - **从 HEAD 创建干净 worktree**

            - 用户选择 worktree
            - Apply SHALL 使用原生 `git worktree add` 从当前 `HEAD` 创建 change worktree
            - SHALL NOT 调用或检测外部 worktree skill

          - **迁移最终文件状态**

            - 改动文件集包含修改、新增和删除路径
            - Apply SHALL 在 worktree 中重现每个路径的最终状态
            - SHALL 不要求保留源工作区的暂存状态分类

          - **集合外修改保持原状**

            - 源工作区包含不在改动文件集中的 dirty path
            - Apply SHALL NOT 复制、清理或更改该路径
        acceptanceCases: []
      - name: Worktree 迁移 SHALL 验证后清理源状态
        body: |-
          迁移后 Apply SHALL 比较每个路径的文件状态；对存在的文件 SHALL 比较 SHA-256，对删除的最终状态 SHALL 记录 `sourceState: "deleted"` 与 `sourceHash: null`，不得为不存在的字节伪造 hash。只有全部验证通过后，Apply 才能清理源工作区中已迁移且状态未变化的修改。

          - **Hash 或 validation 不匹配**

            - 任一目标状态、SHA-256 或 targeted validation 不匹配
            - Apply SHALL 停止迁移
            - SHALL NOT 清理源工作区对应状态

          - **验证后清理已迁移状态**

            - 全部迁移检查通过
            - 源路径状态与迁移时一致
            - Apply SHALL 只清理已迁移路径的源工作区修改状态
            - SHALL 不触碰改动文件集之外的路径

          - **迁移期间源文件变化**

            - 清理前发现源文件状态或 hash 已变化
            - Apply SHALL 停止清理该状态并报告冲突
        acceptanceCases: []
      - name: 源工作区清理 SHALL 区分 tracked 与 untracked 状态
        body: |-
          迁移验证通过后，Apply 清理源工作区中已迁移且状态未变化的修改时 SHALL 区分文件类型：tracked 修改与删除 SHALL 恢复到源工作区 `HEAD` 状态；untracked 文件 SHALL 仅在其 hash 仍与迁移时一致时删除。

          - **Tracked 修改与删除恢复到 HEAD**

            - 迁移验证通过且源路径为 tracked 修改或删除
            - Apply SHALL 将该路径恢复到源工作区 `HEAD` 状态
            - SHALL NOT 保留未提交的中间状态

          - **Untracked 文件仅在 hash 匹配时删除**

            - 源工作区存在已迁移的 untracked 文件
            - Apply SHALL 仅在该文件 hash 仍与迁移时一致时删除
            - hash 已变化时 SHALL 停止清理该状态并报告冲突
        acceptanceCases: []
      - name: 迁移成功后 Apply 在 worktree 内执行全部阶段
        body: |-
          迁移验证通过后，Phase 0–3 SHALL 只在 worktree 中执行。Apply SHALL 在 worktree 中重新运行 status、apply instructions 及受影响 Check 声明的 targeted validation，确认迁移后的工作区状态可用于继续实现。

          - **Phase 0–3 只在 worktree 中执行**

            - worktree 迁移与验证成功
            - Phase 0–3 SHALL 只在 worktree 中执行
            - SHALL NOT 在源工作区继续执行 Apply 阶段

          - **迁移后重跑 status 与 targeted validation**

            - 迁移验证通过且 Apply 准备继续实现
            - Apply SHALL 在 worktree 中重新运行 status、apply instructions 及受影响 Check 声明的 targeted validation
            - 任一检查失败 SHALL 停止并报告冲突
        acceptanceCases: []
      - name: 混合修改文件 SHALL 由用户决定
        body: |-
          当同一文件疑似同时包含当前 change 与无关修改时，Apply SHALL NOT 自动推测或拆分 hunks。Agent SHALL 要求用户选择整文件纳入、先手动拆分再重试，或放弃 worktree 方法。二进制文件 SHALL 始终按整文件处理。

          - **文本文件包含混合修改**

            - Apply 无法确认一个文件的全部修改都属于当前 change
            - SHALL 等待用户选择整文件纳入、手动拆分或放弃 worktree
            - SHALL NOT 自动执行 hunk 级迁移

          - **二进制文件迁移**

            - 改动文件集包含二进制文件
            - Apply SHALL 将其作为不可拆分的整文件单位
        acceptanceCases: []
      - name: 隔离元数据 SHALL 分离导航与证据基线
        body: |-
          成功选择方法后，Apply SHALL 在 change 目录写入 `.apply-isolation.json`。元数据至少包含 `method`、`branchName`、`originalBranch` 和 `baseCommit`；worktree 方法还 SHALL 包含绝对 `worktreePath`、绝对 `sourceRoot` 与带相对路径和源 hash 的 `transferredFiles`。`originalBranch` SHALL 只用于导航、返回与 archive cleanup；`baseCommit` SHALL 为不可变 Git SHA。

          - **持久化 branch 隔离状态**

            - branch 方法完成
            - `.apply-isolation.json` SHALL 包含 `method: "branch"`、`branchName`、`originalBranch` 和 `baseCommit`

          - **持久化 worktree 迁移清单**

            - worktree 迁移验证完成
            - `.apply-isolation.json` SHALL 包含 `worktreePath`、`sourceRoot` 和 `transferredFiles`
            - 每个 transferred entry SHALL 包含项目相对路径、源状态与源 hash
            - deleted entry 的源 hash SHALL 为 `null`
        acceptanceCases: []
      - name: 未提交路径 SHALL 补充到证据 scope
        body: |-
          `baseCommit` 用于 reviewer、optimizer 与 diff scope 时，Apply SHALL 将 `git status --short` 报告的未提交路径补充到该 scope，使证据基线同时覆盖未提交实现。

          - **git status --short 补充未提交路径**

            - reviewer、optimizer 或 diff scope 从 `baseCommit` 构建
            - 未提交路径 SHALL 通过 `git status --short` 补充到 scope
            - scope SHALL 同时覆盖已提交与未提交的当前 change 路径
        acceptanceCases: []
      - name: Apply SHALL 将 cleanup 交给 Archive
        body: |-
          Apply 完成 seal 后 SHALL 从同一 workspace 交接 Archive。Apply MUST NOT 切换回原分支，也 MUST NOT 删除 worktree；Archive workflow SHALL 在 CLI 移动 active change 前保留 `.apply-isolation.json`，并据此处理后续返回、merge 与 cleanup。

          - **Worktree Apply 完成**

            - Phase 3 seal 在 worktree 中通过
            - Apply SHALL 从该 worktree 输出 archive-ready handoff
            - SHALL NOT 返回源工作区或删除 worktree
            - Archive SHALL 在 worktree 内完成归档 commits，从 `sourceRoot` 的 `originalBranch` 合并 `branchName`
            - Archive SHALL 在成功合并且 worktree clean 后删除 worktree
        acceptanceCases: []
      - name: 路径处理 SHALL 跨平台
        body: |-
          Worktree 路径和元数据路径 SHALL 使用 Node.js path API 构建，持久化的项目内文件路径 SHALL 使用相对 POSIX 形式。

          - **构建 worktree 路径**

            - Apply 构建 `.worktrees/<change-name>` 路径
            - SHALL 使用 Node.js path API
            - SHALL NOT 硬编码平台特定分隔符
        acceptanceCases: []
  element:change:
    declaration:
      identity: change
      kind: element
      parent: semantic-objects
      title: Change
      definition: Change 是经用户授权、作为一个整体交付或放弃的项目演进单元。它以一项或多项改进为目的，每项改进由各自的 key-path 保证承载。Semantic Delta 规定目标语义，Change Plan 说明意图与路径。
    sections:
      - name: 由 Delta 与 Plan 共同组成
        body: |-
          每个 Change SHALL 包含规范性的 Semantic Delta 与解释意图和路径的 Change Plan；Semantic Delta SHALL 与当前 Semantic Model 共同唯一确定 Expected Semantic Model。

          - **编译 Change**

            - Agent 或 CLI 评估一个活动 Change
            - 系统从当前模型和 Semantic Delta 推导唯一目标状态，并用 Change Plan 辅助执行
        acceptanceCases: []
      - name: 以 Delta 为规范依据
        body: |-
          当 Change Plan 与 Semantic Delta 冲突时，系统 SHALL 以 Semantic Delta 为目标语义依据。

          - **Plan 与 Delta 不一致**

            - Change Plan 描述的目标与 Semantic Delta 不同
            - Agent 与 CLI 以 Semantic Delta 为目标语义且不使用 Plan 覆盖 Delta
        acceptanceCases: []
  element:change-archive:
    declaration:
      identity: change-archive
      kind: capability-specification
      parent: change-closure
      title: Change Archive
      definition: Change Archive 是 CLI 结束活动 Change 的统一能力。它按用户选择在一次调用中交付模型更新并留档，或只封存放弃的方案；它保留原始制品，不判断实现质量、不执行 Git 写操作。
    sections:
      - name: Agent 在归档后继续 git 流程
        body: |-
          本节仅适用于本次成功交付的默认或 quick 归档。

          Archive CLI 完成交付并返回新归档位置后，Agent SHALL 无条件继续归档后的 git 流程：先提交残余实现 diff（如有），再无条件创建 semantic boundary commit，然后提交归档制品。

          - **无条件创建 semantic boundary commit**

            - archive CLI 完成 sync 与 mv
            - 残余实现 diff 已提交或不存在
            - agent SHALL 创建 `--allow-empty` 的 semantic boundary commit
            - boundary commit SHALL 发生在归档制品提交之前
            - boundary commit 的 subject SHALL 使用真实语义类型而非 `meta`

          - **boundary commit message 承载完整 change 总结**

            - agent 生成 semantic boundary commit message
            - message body SHALL 包含 `## Why` 章节（来自 proposal 与 design）
            - SHALL 包含 `## Changes` 章节（按文件清单逐文件描述改动原因）
            - SHALL 以 `Implementation: <base>..<head> (carried by <commits>)` footer 记录 effective diff 范围
        acceptanceCases: []
      - name: Boundary commit SHALL 覆盖完整 diff 清单与承载 commits
        body: |-
          Boundary commit message 的 `## Changes` 章节 SHALL 如实列出 diff 清单中存在但归档制品未提及的文件；`Implementation:` footer SHALL 记录 effective diff 范围，并列出承载该 diff 的 commits（含 `wip: opt-*` checkpoint commits 与刚创建的普通 implementation commit）。

          - **diff 清单中归档制品未提及的文件如实列出**

            - agent 生成 semantic boundary commit message
            - `git diff --name-only <base>..<head>` 包含归档制品未提及的文件
            - `## Changes` 章节 SHALL 如实列出这些文件并描述改动原因
            - SHALL NOT 省略或隐藏未提及文件

          - **Implementation footer 列出承载 commits**

            - agent 生成 semantic boundary commit message
            - `Implementation:` footer SHALL 记录 `Implementation: <base>..<head> (carried by <commits>)` effective diff 范围
            - 承载 commits 列表 SHALL 包含 `wip: opt-*` checkpoint commits 与刚创建的普通 implementation commit

          - **非 git 仓库时只报告归档结果**

            - 项目根目录不是 git 仓库
            - archive skill SHALL 报告 archive CLI 已完成的归档结果
            - SHALL NOT 尝试执行 git 提交、合并或分支清理

          - **agent 继续 git 流程**

            - archive CLI 完成 sync 与 mv
            - archive skill SHALL 由 agent 继续处理 git 提交流程
            - agent SHALL 按顺序处理：残余实现 diff 提交（如有）、semantic boundary commit、Xirang/docs 归档制品提交
            - agent SHALL 在生成归档制品 commit message 前读取 `git.commitMessage.archive` 指向的用户模板，未配置时读取 `.xirang/references/archive/commit-archive.md`

          - **存在未提交实现变更**

            - archive CLI 完成 sync 与 mv
            - 工作区仍存在未提交的真实项目实现变更
            - agent SHALL 先创建普通 implementation commit
            - 该 commit SHALL 只承载尚未提交的真实项目实现变更
            - agent SHALL 在该 commit 之后继续创建 semantic boundary commit
        acceptanceCases: []
      - name: Archive 消费 Apply isolation metadata
        body: |-
          本节仅适用于本次成功交付的默认或 quick 归档。

          Archive skill SHALL 在调用 archive CLI 前读取并保留 active change 的 `.apply-isolation.json`；归档 commits 完成后，Archive SHALL 按 `method` 执行后续导航、merge 与 cleanup；CLI 本身 SHALL NOT 执行这些 Git 操作。

          - **Branch isolation 返回原分支合并**

            - retained metadata 的 `method` 为 `branch`
            - Archive SHALL 在归档 commits 完成后切换到 `originalBranch`
            - SHALL 按投影的 merge strategy 合并 `branchName`

          - **Worktree isolation 从 sourceRoot 合并并清理**

            - retained metadata 的 `method` 为 `worktree`
            - Archive SHALL 在 `worktreePath` 中完成归档 commits
            - SHALL 验证 `sourceRoot` 当前分支为 `originalBranch`
            - SHALL 使用 `git -C <sourceRoot>` 按投影策略合并 `branchName`
            - 成功合并且 Apply worktree clean 后 SHALL 执行 `git worktree remove <worktreePath>`
            - 配置要求删除 branch 时 SHALL 在 worktree 删除后确认 merged 再删除 `branchName`

          - **Source workspace 的无关修改受保护**

            - worktree archive 访问 `sourceRoot`
            - Archive MUST NOT reset、clean、stash 或 commit 无关 source-workspace 修改
            - metadata 与当前状态不匹配时 SHALL 停止并报告，不得猜测

          - **Current branch 不执行隔离 cleanup**

            - retained metadata 的 `method` 为 `none`
            - Archive SHALL NOT 切换或合并当前 branch
            - SHALL NOT 删除 worktree 或当前 branch
        acceptanceCases: []
      - name: Scope and Non-goals
        body: "`xirang archive <change>` SHALL 将活动 Change 原样封存并结束其活动状态；默认或 `--quick` 同时应用 Semantic Delta，`--abandon` 只封存。CLI 不提交、合并或清理 Git，不生成展示制品或测试证据。"
        acceptanceCases: []
      - name: Business Logic
        body: |-
          可直接指定 Change，也可在交互终端选择活动目录（排除归档）。非交互调用 SHALL 显式指定 Change 名；需要确认时还须提供 `--yes`。缺少所需输入时返回诊断，不写入模型或归档。CLI SHALL 区分三种模式：

          - 默认检查有效的 Quality Seal；`--quick` 仅豁免 Seal，明确报告跳过，绝不声称 Quality 已通过。两者均校验 Delta、完整目标模型和写入前基线，在同一次调用内应用待写模型单元并将 Change 原样移至 `.xirang/changes/archive/YYYY-MM-DD-<change>/`。首个 Change 可从合法空基准交付完整目标；已有模型损坏不是空起点。没有模型写入时仅封存。正常交付工作流对未完成制品列出警告并要求确认；任务有未勾选目标时提示继续，默认不继续，`--yes` 可显式继续。没有任务文件或全部完成时不触发未完成任务询问。
          - `--abandon` 不检查 Seal、制品完成度或 Delta 合法性，不应用 Delta，不回退或合并实现。对任意实现进度均可封存，包括有提交、任务已勾选或制品不完整。有目标已勾选时先提示 `tasks.md` 的 `## Goals` 中可核实的已勾选目标数/目标总数，不据此推断 Apply 阶段或代码完成度；没有可用进度仍须确认。放弃默认询问一次，拒绝或回车不作改动；`--yes` 跳过询问，不隐藏进度。将活动目录原样移至 `.xirang/changes/archive/abandoned/YYYY-MM-DD-<change>/`；不补写状态文件，不进入交付后的 Git 流程。
          - 三种模式 SHALL 在移动 Change 的同一次调用内，将绑定到该 Change 的每份活动 Record 原样移入该 Change 的归档目录，使其不再出现在活动记录中；不检查这些 Record 的覆盖结果或落实情况，未绑定的 Record 保持不变。
          - 返回实际归档位置和必要诊断；一次新归档确实移动 Record 时，JSON 结果 SHALL 在 `movedRecords` 给出准确文件名。无移动或只查询既有归档时不输出该字段。不输出虚构的验证结果。活动目录不存在且已有归档可定位时只返回该路径，不再次应用、不再次触发 Git 交接。Windows、macOS、Linux 上按路径组件构造两个目的目录，保留文件内容和链接类型，文本 Record 不区分 LF 与 CRLF；在 POSIX 上还保留目录项和链接目标的原始字节以及目录权限。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          CLI SHALL 在任何写入前拒绝同时指定 `--quick` 和 `--abandon`。独立 `xirang sync` 为未知命令；`--no-sync`、`--no-validate`、`--no-verify` 为未知选项，不提供兼容别名。缺少工作区、找不到 Change、目标目录冲突或权限错误时给出具体诊断，不覆盖其他归档。Record 路由头不可解码为 UTF-8 或元数据无效、绑定 Record 路径为 symlink、逃逸受控根目录或与归档目录中已有文件冲突时，SHALL 拒绝并报告该 Record，不改动正式模型或活动制品。只验证路由头，不验证正文或覆盖。

          同一工作区的 Xirang 归档调用（含默认、quick 和 abandon）SHALL 互斥进入写入与补偿阶段；发现其他调用正在提交时拒绝写入并提示重试。归档运行期间，调用方 SHALL 让当前归档命令独占使用相关 Change、绑定 Record、归档路径及交付要写入的 Formal 文件；其他归档调用遵守同一互斥约束。CLI 不检测或协调不遵守这一约束的外部文件操作。CLI 仍 SHALL 拒绝已有目标冲突，且不将可识别的半成品视为成功归档。

          同一进程内，模型已写入、Change 或绑定 Record 移动失败时撤回本次写入与已完成的移动，恢复到调用前状态，原 Change 与绑定 Record 仍活动，可重试。出现 I/O 回滚错误时报告实际失败，不声称恢复成功。进程被强杀或断电后不维护恢复日志，不承诺下次调用自动恢复、续跑或回滚；需要时由用户或 Agent 对照 Git diff、模型、Change 目录与活动记录处理，不整体覆盖无关未提交修改。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下用例 SHALL 区分交付、放弃以及可捕获失败的结果。
        acceptanceCases:
          - name: 免 Seal 不是免校验
            body: 缺少 Seal、Delta 合法且有未完成目标时，quick 提示是否继续；拒绝不写模型、不移动目录。即使指定 --yes，Delta 非法也不交付。
          - name: 放弃 change-a
            body: tasks.md 中已有 2/5 个目标勾选完成时，先提示 2/5，再询问一次「放弃 change-a 并将其归档？[y/N]」。选择 N 或直接回车，Change 继续活动；--abandon --yes 仍提示 2/5，然后直接封存，不再询问。
          - name: 没有任务文件也可放弃
            body: 无 tasks.md、无 Seal 且 Delta 无法解析，仍可在确认后放弃。不声称实现尚未开始，不修改模型、分支或工作树。
          - name: 移动失败与中断不同
            body: 默认或 quick 在模型写入后移动失败：本次调用撤回模型写入，活动目录保持原样。若写入后进程被杀且留下同名未完成标记，即使活动目录仍在，默认、quick 和 abandon 均 SHALL 拒绝继续，提示检查工作区，不自动恢复或更改模型。确认原进程已结束并检查 Git diff、Formal、活动目录与未完成归档后，可人工处理残留。若决定保留遗留模型写入及完整活动 Change，并人工清除未完成归档及其标记，再执行 `--abandon` 只封存活动 Change，不回退保留的模型写入。
          - name: 提交后的清理或回执失败
            body: 成功封存后，私有源副本或 Record 写锁清理失败只报告警告且仍返回本次回执，不撤回已封存的 Change 或已写入的模型。若未收到成功回执，而活动目录不存在且可定位已完成的归档，重试只返回已有位置，不再次应用 Delta。若目的目录仍被标记为未完成，不返回成功回执，提示核对工作区。
          - name: 同一工作区竞争交付
            body: 一个交付调用正在写入正式模型时，另一个归档调用（即使针对另一 Change，或对同一 Change 执行放弃）不得进入写入阶段；后者失败并可在前者完成后重试，不撤销前者的写入，也不创建第二个归档结果。
          - name: Windows 上按结果留档
            body: 从 Windows 项目路径归档同一份制品时，默认和 quick 使用 archive 下的日期目录，abandon 使用 archive 下的 abandoned 子目录；两者均保留制品内容。
          - name: 绑定 Record 随 Change 封存
            body: Change C 绑定 r1、r2，r2 的覆盖已过期，另有未绑定的 r3。默认、--quick 或 --abandon 归档 C 后，r1、r2 原样位于 C 的归档目录且不再出现在 `xirang record list` 中；r3 仍为活动记录。归档不因 r2 覆盖过期而拒绝或提示。
          - name: Record 移动失败时一并撤回
            body: 默认交付已写入模型并移动 Change 后，移动 r1 失败：本次调用撤回模型写入与 Change 移动，C 与 r1 均保持活动，可重试。
      - name: 归档提交保留 Record 移动结果
        body: |-
          默认或 quick 新交付中的 Record 移动 SHALL 作为归档制品而非实现或 semantic boundary 的一部分提交。Archive 工作面 SHALL 用 CLI 的 `movedRecords` 定位归档副本与各自活动路径：同一归档提交包含原样归档副本与 Git 跟踪的对应活动路径删除；并包含交付前工作区已删除、可由最后跟踪的路由头证明属于本 Change 的活动路径（例如隔离后改名的旧路径）。不纳入其它活动 Record，不通过名称猜测归属。已暂存的相关 Record 删除 SHALL 留在归档提交；残余实现提交限定实现路径，semantic boundary 不使用已有暂存内容。归档提交前发现暂存区还有无关内容时停止，不擅自清掉或一并提交。文本 Record 的原样封存指归档正确版本的完整内容，并从活动目录移走。仅 LF/CRLF 不同不算失败，不为此修改 Git 属性或核对 blob 字节。Archive 工作面 SHALL 在 CLI 成功移动 Record 后立即留存完整正文作为基准，早于后续暂存、提交及其钩子。归档提交在合并前 SHALL 使用不继承发送方 Git 配置及属性覆盖的独立检出，与该基准核对正文；若接收提交不同于归档提交，SHALL 对接收提交执行同样核对。验证使用提交内的项目属性，并核对接收提交和工作区的对应活动路径。无法检出、内容缺失或改变、活动副本仍存在时，不声称交付完成，不清理交付 Worktree 或分支。放弃与查询已有归档均不进入 Git 交接。

          - **Worktree 交付跟踪的绑定 Record**

            - 原分支跟踪 `r.md`，交付 Worktree 中 r 与 Change 已封存，另有与本次无关的活动 Record
            - Agent 将 r 的归档副本与活动路径删除纳入同一归档提交；合并后原分支只保留 r 的归档副本，无关记录保持活动；删除干净的 Worktree 不需要强制清理。


          - **隔离后改名并按项目换行规则交付**

            - Worktree 隔离后将已跟踪的绑定 `old.md` 改名为 `new.md`；来源为有效 CRLF Record，Git 对普通文本启用 LF 规范化，另有不属于该 Change 的活动记录删除
            - Archive 回执只列出实际移动的 `new.md`；Agent 另从交付前的 Git 归属证据确认已删除的 `old.md`。归档提交保存 `new.md` 的完整文本及 `old.md` 的删除，但不纳入不相关删除；合并后活动列表没有这两个名称。
        acceptanceCases: []
      - name: Archive 通过有效配置消费 git 配置
        body: |-
          本节仅适用于本次成功交付的默认或 quick 归档。

          archive 流程 SHALL 通过 `xirang config project` 返回的归一化有效配置消费 `git` 配置节点，而非直接读取 raw YAML 键。

          - **有效配置被 archive 消费**

            - archive 需要决定归档后 git 流程的 commit message 模板与 merge 策略
            - archive SHALL 从有效配置读取 `git.commitMessage.*`、`git.merge.strategy` 与 `git.branch.deleteAfterArchive`
            - SHALL NOT 在模板正文里直接解析 config.yaml
            - 项目配置不存在或未声明相应 Git 策略时，`xirang config project --select git --json` SHALL 返回有效默认值：`git.merge.strategy: no-ff` 与 `git.branch.deleteAfterArchive: false`；已显式声明的有效值优先
            - 有效配置未指定 commit message 模板路径时 SHALL 使用内置模板

          - **退役字段不再出现**

            - archive 查询有效配置
            - 结果 SHALL NOT 含 `git.autoCommit` 等退役字段

          - **Archive guidance 遵循共享配置使用规则**

            - the skill explains model application during delivery or Required Corrections handling
            - prose guidance SHALL 遵循 common 的配置使用规则
            - SHALL preserve canonical structure and normative tokens unchanged
        acceptanceCases: []
  element:change-closure:
    declaration:
      identity: change-closure
      kind: element
      parent: change-realization
      title: Change Closure
      definition: Change Closure 是结束活动 Change 的阶段：默认验证或显式免 Seal 的交付将 Delta 应用到正式模型并封存，放弃则保留未交付方案而不应用 Delta。它协调同一次调用的失败回滚，不替代质量评估或提供历史撤销。
    sections:
      - name: 原样归档 Change 制品
        body: |-
          Archive SHALL 在适用门禁通过后原样移动 active Change directory，SHALL NOT 创建、重算、校验或覆盖任何 View presentation artifact。绑定到该 Change 的 Record SHALL 在默认交付、`--quick` 与 `--abandon` 中随 Change 一起原样封存并离开活动记录；Archive SHALL NOT 检查这些 Record 的覆盖或落实情况，Record 落实由 Formation 与 Apply 入口保证。

          - **Change 不含持久化呈现结果**

            - 一个通过归档门禁的 active Change 不含 View presentation artifact
            - Archive 成功移动该 Change 且不创建额外呈现文件

          - **Change 含已有 legacy 文件**

            - 一个通过归档门禁的 active Change 含已有 legacy presentation file
            - Archive 随目录移动该文件并保持其内容字节不变

          - **绑定 Record 随 Change 封存**

            - Change 绑定 r1，r1 的覆盖结果已过期
            - 任一归档模式都将 r1 随 Change 原样封存，不因覆盖过期而拒绝或提示
        acceptanceCases: []
      - name: 收束模式与授权
        body: Change Closure SHALL 通过同一个 archive 入口结束活动 Change。默认交付要求有效 Seal；显式 quick 仅豁免 Seal，不被报告为 Quality 通过。两种交付均完整校验 Delta、目标模型与写入基线，保留未完成任务的继续确认；放弃则在任何进度下均可确认留档，只提示文件证明的已勾选进度，默认确认一次；回车或拒绝保持活动，--yes 代替交互而不隐藏提示。放弃不应用 Delta，也不触发实现回退、合并或清理。交付位于 archive 日期目录，放弃位于 archive/abandoned 日期目录，均原样保存，无需改写制品标记结果。
        acceptanceCases: []
      - name: 交付与失败边界
        body: |-
          默认交付和显式 `--quick` 交付（仅豁免 Quality Seal）SHALL 在同一次调用内应用 Delta 并原样归档，模型写入后移动失败则撤回本次写入，使 Change 保持活动。不维护跨进程恢复日志；强杀后的重试不保证修复此前遗留的改动。已成功交付后，后续修改从当前正式模型发起新的 Change；即使恢复旧行为，也以新差量保留期间其他 Change 的修改及归档历史。用户侧不提供撤销归档命令。

          两种交付 SHALL 与只读预览使用相同的 Section 解释，只对本次新增和修改的目标 Section 检查正文关键词；非法操作在写入前拒绝，不改 Formal、不移动活动目录。成功后 Formal 正文保留作者的 Markdown，归档仍原样保留 Delta。

          尚未建模时，交付 SHALL 仅在首个 Change 的完整目标满足正式模型规则时建立该模型；可捕获的归档移动失败须撤回本次的模型写入，保留活动 Change 及非本次创建的目录。放弃只封存，不因缺少模型而创建目录。
        acceptanceCases: []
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
          Change Formation SHALL 产出完整 Semantic Delta。

          - **目标语义已明确**
            - Formation 完成
            - Delta 完整表达该 Change 的目标语义
        acceptanceCases: []
      - name: 产出适用的完整 Change Plan
        body: |-
          Change Formation SHALL 产出对所选形成路径完整且适用的 Change Plan。

          - **Intent-first Formation**
            - 实现尚未发生
            - Plan 包含意图、决策、执行与验证安排

          - **Implementation-first Formation**
            - 实现已经发生
            - Plan 包含意图与决策说明且不虚构 tasks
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
        body: Formation 完成后，完整 Change SHALL 具备进入 Change Implementation 的语义依据，不授予实现权限。Intent-first Path SHALL 在用户明确授权实施且满足 Apply 入口门禁后落实 Change，不要求另行接受完整 Change。
        acceptanceCases: []
  element:change-implementation:
    declaration:
      identity: change-implementation
      kind: element
      parent: change-realization
      title: Change Implementation
      definition: Change Implementation 是 Change Realization 中落实 Change 并确认其结果的阶段。Agent 依据 Semantic Model、Semantic Delta 与 Change Plan 实施项目，并以独立 Review、Opt 机会检查及获授权的改进、主 Agent 的 Seal 声明形成进入 Closure 的质量依据。本阶段负责实现与验证，不更新正式 Semantic Model 或关闭 Change。
    sections:
      - name: 实现并独立验证目标状态
        body: |-
          Change Implementation SHALL 由 Apply 依据 Expected Semantic Model 落实项目，并由 Verify 使用独立判断与可复现项目证据确认完整性、正确性和一致性。Apply 先在用户实际入口取得关键路径保证的证据，再加固其他情况并进入 change-level Review。普通实现完成后取得绑定已提交代码的独立 full-change Review；full-change Review 失败时，修正先经针对修正的 incremental Review，通过后再取得新的 full-change Review。full-change Review 通过后默认由独立干净上下文 Opt 只读发现机会，协调者再授权行为保持的改进或停止；纯措辞裁定按 Quality 写入 clarification 后，以澄清提交为首次 Opt 基线并照常默认检查。每批保留改动由协调者提交并记录真实交付；无改动检查也记录 delivered，not_performed 只用于确未运行。Seal 前，累计保留的 Opt 改动须通过独立全量或增量 Review，风险只决定范围；通过后继续改动须重新审查，既有缺陷修复仍须针对性 Review。

          Quality SHALL 使用共享写入序号与 commit 关联检查 Opt 后 Review；允许受审提交为最后一次变更 Opt 的结果或其 Git 后继，Seal 绑定该通过审查的提交。clarification 只关联已通过审查的原提交与其措辞澄清提交，不构成独立 Review；基线 Review 仍关联原受审提交。主 Agent 声明 Seal 所绑定的版本可运行且预期通过适用测试。Quality 不保存代码快照、测试输出或工作区 fingerprint，不要求 Seal commit 匹配 HEAD 或工作区。只有基线 Review、适用后续 Review、明确 Opt 处置和 Seal 均满足时才具备默认交付归档的质量资格；quick 免 Seal 而不豁免模型与任务门禁。放弃留档不以完成实现为条件。
        acceptanceCases: []
      - name: 不在本阶段更新正式模型
        body: |-
          Change Implementation SHALL NOT 将 Semantic Delta 应用于正式 Semantic Model，也 SHALL NOT 关闭 Change。

          - **Verify 完成**：基线及累计改动所需独立 Review 已通过，Opt 已记录真实交付或确未运行的理由，Seal 已记录主 Agent 对按 Quality 规则确定的提交的声明；Change 获得进入 Closure 的资格，尚未同步或归档。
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
        body: Change Realization SHALL 在正常交付时推进形成、实现与质量评估，由一次归档完成同步与收束。显式 quick 免除交付的 Seal 门禁；任意阶段用户可放弃活动 Change，仅留档，不以此宣称实现或验证完成。
        acceptanceCases: []
      - name: 保持实现与模型一致
        body: 正常交付 SHALL 使语义模型表达已验证实现的目标状态。quick 应用通过模型校验的目标但不证明实现已验证；放弃不改变正式模型、不回退已有实现。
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
          CLI SHALL 管理工作区、项目配置与 Agent 工具集成，并为 Realization 提供结构化查询、状态管理、静态工作指导与模板的文件投影、程序化校验、验证证据持久化和原子状态转换。有效配置、Change 制品及推进状态、Quality 详情 SHALL 分别可由 config project、status --change 与 quality status 查询；静态写作与推进指导 SHALL 由按需读取的 skill/reference 承载。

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
          `xirang show <change> --review --json` SHALL 只读编译当前 Semantic Model 与指定活动 Change，返回供 Neovim 审阅的结构化投影。有效 Change 的投影 SHALL 包含该 Change 四分区中实际存在的全部 Delta 源文件；每个源文件 SHALL 恰有一份对应的完整当前模型文件文本与一份完整 Expected Semantic Model 文件文本，并保留该模型文件中未参与变化的内容。源文件条目 SHALL 保留 entity、identity 与 operation 信息。投影 SHALL 包含 Change 中实际存在的 `proposal.md`、`design.md`、`tasks.md` 文本。模型两侧文本 SHALL 使用同一确定性序列化方式；Relationship Delta 文件对应完整关系容器。该模式 SHALL 返回有效性，警告与错误进入 stderr，且 SHALL NOT 写入模型、Change 或临时文件。

          - **读取有效 Change 投影**

            - 用户或插件运行 `xirang show sample --review --json`
            - JSON 按 Delta 源文件返回一组 source，每组包含该文件的 entries、单份完整 `before` 文本与单份完整 `after` 文本，以及存在的 Plan 文件内容、valid 状态；警告和错误进入 stderr
            - 同一 Delta 源文件中有多个 entries 时，仍只返回一份 `before` 与一份 `after`
            - 未变更的 Section 与其它文件内容继续包含在完整模型文件文本中
            - ADDED 对象在当前侧以空内容表示，REMOVED 对象在目标侧以空内容表示
            - 不存在的 Plan 文件不出现在 Plan 文件集合中

          - **Relationship Delta 文件含多条操作**

            - 一个 `relationships/<kind>.yaml` 包含同一关系容器中的多条 Delta 操作
            - 当前侧与目标侧分别返回完整关系容器内容，不只返回 Delta 中的关系条目

          - **Change 无效**

            - Change 编译不能形成有效 Expected Semantic Model
            - 以非零退出码和 stderr 诊断报告无效，且 SHALL NOT 将部分模型内容作为可审阅的有效目标返回

          - **保持普通 Show 输出不变**

            - 用户运行 `xirang show sample --json` 而未指定 `--review`
            - CLI 保留普通 Show 的请求数据与含义，警告和错误遵循统一 stderr 通道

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

          写回成功且没有被忽略内容时，stdout SHALL 为空，退出码为 0；有被忽略内容时 stdout SHALL 返回 {"ignoredChanges":[...]}，不附 ok、changed 或空 diagnostics。失败 SHALL 非零退出并将结构化诊断写入 stderr，原有原子写入及无效输入保护保持。
        acceptanceCases: []
      - name: 统一结果与诊断通道
        body: |-
          整个 CLI SHALL 将 stdout 限于请求的数据或必须交付的结果，将警告与错误写入 stderr；成功以退出码 0 表达，失败以非零退出码及具体诊断表达。无返回数据且无警告的成功操作 SHALL 使 stdout 与 stderr 均为空，默认和 --json 模式均不得输出仅为确认成功的消息、{"ok":true} 或 {}。--json SHALL 决定有数据时的编码，诊断也 SHALL 使用结构化 JSON，不重复输出成功/失败 envelope。

          查询 SHALL 返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新身份、Quality revision 与 Candidate reviewDigest SHALL 作为必要结果返回。完整 Contract、snapshot 与 review projection 的请求范围 SHALL 完整保留，不自动摘要或截断。导出位置、completion script、反馈提交 URL 及必要的手工提交材料 SHALL 按其实际交付职责返回。

          CLI SHALL 保留 Semantic Model 的 identity 引用语义、Quality revision 的 CAS 语义及 Candidate reviewDigest 的精确内容绑定，不以输出精简移除这些机制。

          - 一次配置写入成功且无警告：文件完成写入，默认与 --json 的两条输出流均为空，退出码 0。
          - 查询没有活动 Change：返回可识别的空集合，退出码 0，不以空 stdout 代替查询结果。
          - 查询返回有效配置但发现被忽略的非法配置项：stdout 返回配置，stderr 返回对应警告，退出码仍为 0。
          - 写入输入非法：退出码非零，stderr 包含具体原因及适用定位；不在 stdout 再输出错误对象。
          - Quality 写入成功：返回新 revision，不回显刚提交的完整 opinion 或 success envelope。
        acceptanceCases: []
      - name: 保持非交互输出简洁
        body: 非交互调用 SHALL 不输出 spinner、加载进度、颜色装饰或成功装饰文本。真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留。显式请求详细信息时，输出 SHALL 仅展开该命令请求的范围，不因 --json 自动增加额外内容。
        acceptanceCases: []
      - name: 配置发现与只读检查
        body: |-
          CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

          只有 setup 创建项目配置。update SHALL 按有版本的完整迁移链演进已有文件，最近 10 次迁移操作支持范围外提示旧 CLI 分段迁移；缺失/损坏/非法版本或迁移失败不修复、猜测或部分写回。成功迁移原子提交内容与版本，明确清单清理陈旧项并提示，保留仍适用用户内容。必要配置引导与迁移改动提示属于使用结果，不作为泛化成功装饰；stdout SHALL 交付请求数据，stderr SHALL 交付警告、错误及必要引导。
        acceptanceCases: []
      - name: Semantic Delta 制品身份
        body: CLI SHALL 以 semantic-delta 统一标识内置 Change 制品定义中的四分区语义差量制品；状态、依赖与项目规则选择使用同一身份。config project --artifact semantic-delta SHALL 取得 rules.semantic-delta；只读查询不改写模型、Change 或配置。
        acceptanceCases: []
      - name: 命令帮助
        body: |-
          CLI SHALL 统一通过目标命令的 `--help` 提供命令帮助：`xirang --help` 显示顶层命令，命令组的 `--help` 显示其子命令，具体命令的 `--help` 显示用法、选项与输入要求。顶层与各命令组 SHALL NOT 注册 `help` 子命令，也不提供 authoring 等专用帮助入口。

          命令帮助 SHALL 只说明如何调用命令及其接受的输入，包括 CLI 会校验的条件；SHALL NOT 包含 Agent 何时执行某项工作、如何处理用户裁定或失败后恢复等工作流程指导，这些由 skill 与 reference 交付。

          - 用户运行 `xirang help` 或 `xirang help authoring semantic-delta`：报告未知命令，非零退出。
          - 用户运行 `xirang arch --help`：列出 arch 的子命令，不含 `help` 子命令。
          - 用户运行 `xirang quality review --help`：显示用法、选项与输入 JSON 要求，不含何时发起 Review 或如何处理 QUESTION 的指导。
        acceptanceCases: []
      - name: 命令执行与使用隐私
        body: CLI SHALL 不提供命令使用遥测：不采集或发送使用事件（包括 PostHog 的 `command_executed`），不显示遥测提示，也不提供开启遥测的开关或可选集成。CLI 的运行与安装不依赖遥测模块或 PostHog SDK。该约束适用于全部命令，无论是否首次执行、是否在交互终端或是否设置环境变量。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下案例 SHALL 以命令本身的可观察结果判定使用隐私。
        acceptanceCases:
          - name: 首次在交互终端投影
            body: 用户全局配置不存在，未设置遥测退出选项，也非 CI。用户首次在交互终端对有效 Change 执行 `xirang expected`，得到正常投影；没有遥测提示，不生成匿名标识，不创建全局配置，不向 PostHog 发起 `command_executed` 请求。
  element:collaboration-structure:
    declaration:
      identity: collaboration-structure
      kind: perspective
      parent: realization
      title: 协作结构
      definition: 协作结构是按谁授权、判断、编排和操作的协作角度组织 Participants 与 Interaction Surfaces 的 Perspective。它包含用户、Agents 及其使用的界面结构，不包含落实工作的阶段顺序、入口或过程结果。
    sections:
      - name: 协作结构维度组织
        body: |-
          collaboration-structure SHALL 从协作角度组织 Realization 的主体与界面：Participants 承担授权、判断与编排，Interaction Surfaces 提供配置、呈现与确定性操作。两个维度在自身层级完整描述，跨维度语义覆盖是允许的。

          - **协作结构容纳主体与界面**

            - 浏览 collaboration-structure 的 descendants
            - 呈现 Participants（用户、Agents 与 Internal Agents）与 Interaction Surfaces（CLI、Web）

          - **工作身份描述所承担活动**

            - Agent 工作身份描述其所承担 Activity 的相关语义
            - 该跨维度语义覆盖是允许的
            - 推进过程与协作结构两个维度都不作为另一个维度的差量表达
        acceptanceCases: []
  element:confirmed-design-record:
    declaration:
      identity: confirmed-design-record
      kind: element
      parent: design-record
      title: 中间设计记录
      definition: 中间设计记录是 Design Record 维护的当前设计制品，独立承载形成过程所需的设计状态与依据。它包含具有内容性质和决策状态的自由文本条目、已确认结构目标及相关模型基准；不等同于完整模型、Semantic Delta 或执行计划，也不独立确定 Expected Semantic Model。
    sections:
      - name: 以条目与结构两部分表达确认内容
        body: |-
          记录 SHALL 包含条目与结构两部分。每条条目具有稳定 identity、nature（normative 或 informative）、decision（pending、accepted 或 excluded）及自由文本 content，可用多行文本保留条件、例外、具体例子和必要依据，不设 examples、counterexamples、timing 等固定细节子字段。nature 表达内容性质，decision 表达决策状态，不等同于用户亲自确认：可推导默认值已附依据呈现、用户回复时未反对的，允许标为 accepted，content 必须标明“Agent 推导、用户未反对”。尚未呈现或用户尚未回复的推导不因此成为 accepted。除这一例外，采纳或排除由用户决定。nature 与 decision 相互独立；有条目不等于已确认，更不等于实现义务。

          结构部分按 Semantic Model 的形状，以语义 identity 表达 Element Declarations、Relationships、Element Kinds、Relationship Kinds；Relationship 使用 source、kind、target。纳入结构部分即表示用户已确认该对象及出现的字段，只保存已确认结构目标。未确认方案留在 pending 自由文本中，不要求先结构化，不引入第二套 identity，也不要求完整目标模型。Build 与 Change 形成共享格式，使用独立实例。

          - 只确认一个行为条件即可保存 accepted 条目，不要求先补全 hierarchy。
          - 待确认 Element parent 记入 pending 自由文本；用户确认后才纳入结构部分。
          - informative 实验依据不因实验成功成为 accepted normative 设计。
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
          Record SHALL 以文件名称作为唯一标识符，条目与结构对象保留各自稳定语义 identity。记录 SHALL 表达最新设计与决策状态，局部更新保留无关内容，不累积相互冲突的对话版本，不要求 revision history 或整体 readiness，不引入记录或条目修订号。

          重命名后使用新文件名，未变条目身份不变。获用户允许修订已采纳条目时保存最新内容，不并列保留冲突版本，也不通过降为 pending 绕过确认。记录内容指纹 SHALL 由 coverage 与覆盖状态核对内部计算并校验，不要求用户或 Agent 抄传。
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
        body: |-
          记录 SHALL 为 Build 或 Propose 提供形成依据，形成历史仅便于后续审计。Change 的绑定 Record 与覆盖结果 SHALL NOT 参与 Expected Semantic Model、sync 或 Closure 的规范语义计算；归档后随 Change 保存为形成历史。Candidate 的来源快照与覆盖结果可绑定 review digest 并进入 Build history，但 SHALL NOT 提升进 formal partitions。

          - **Change 记录随归档留存**

            - 绑定 Record 的 Change 被交付或放弃
            - Record 与覆盖结果随 Change 留存为形成历史，目标语义仍仅由 Semantic Model 与 Semantic Delta 决定。

          - **Build 来源保留而不提升**

            - 带来源快照与覆盖结果的 Candidate 被确认并成功提升
            - 二者进入 Build history，不进入正式模型四分区。
        acceptanceCases: []
      - name: 按 Change 绑定并随归档封存
        body: |-
          Change-context Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定由 Propose 在开始处理目标 Change 时建立；Snack 不绑定 Record，也不承担其覆盖检查。绑定只确定归属，不表示接受、覆盖完成或封存；绑定后 Record 仍是活动记录，Explore、Propose 可按确认规则继续更新，阶段切换不改变绑定或活动状态。除非用户明确授权通过 `record discard` 丢弃，绑定的 Record SHALL 保持活动直至其 Change 归档。丢弃会从活动集合移除该 Record，使其不再属于任何 Change，不形成归档副本。默认交付、`--quick` 与 `--abandon` 均随 Change 原样封存当时仍绑定且活动的 Record，不检查覆盖，也不解绑或放回活动记录。Build Record 不绑定 Change；Build 将其原样复制为 Candidate 来源快照，活动 Record 仅在 Candidate 成功提升且其字节与已审快照完全一致时清理，提升失败或活动 Record 在复制后发生变化时保留。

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
      kind: element
      parent: realization-process
      title: Delivery Validation
      definition: Delivery Validation 定义仓库当前维护的可执行交付面：Nix 打包/开发环境与 GitHub 跨平台验证工作流。它是项目自身的交付契约，作为 Project Root 的细化 Element 独立演进。
    sections:
      - name: 版本化 Nix 交付面
        body: |-
          Nix flake SHALL 声明用于构建息壤和进入其开发 shell 的 Node.js 与 pnpm 包。

          - **Nix 包或开发 shell 被求值**

            - 贡献者求值 package 或进入默认开发 shell
            - flake SHALL 提供其固定的 Node.js 与 pnpm 工具链
            - SHALL 从锁定的 pnpm dependency closure 构建当前 package.json 版本
        acceptanceCases: []
      - name: 跨平台 GitHub 验证
        body: |-
          GitHub workflow SHALL 在 Linux、macOS 与 Windows 上、以其固定的 Node.js 与 pnpm 版本运行声明的 root 与 vendored 验证命令。

          - **跨平台工作流运行**

            - pull request 或 main-branch push 触发验证
            - root install、identity audit、lint、build、tests 与 browser tests SHALL 在每个声明的操作系统上运行
            - vendored install、typecheck、tests 与 build SHALL 在每个声明的操作系统上运行
        acceptanceCases: []
      - name: 交付声明跟随可执行配置
        body: |-
          交付文档与契约 SHALL 只描述 versioned flake 或 workflow 配置中存在的 job、命令、操作系统与工具版本。

          - **交付配置变化**

            - Nix package、workflow job、命令、操作系统或固定工具版本被增删或改变
            - 相应交付契约 SHALL 在同一 Change 中调和
        acceptanceCases: []
  element:design-exploration:
    declaration:
      identity: design-exploration
      kind: element
      parent: explore
      title: Design Exploration
      definition: Design Exploration 是 Explore 中澄清和确认设计的阶段。它基于 Semantic Model 与项目证据，通过一次一问和方案比较推进设计；复杂变更分段确认适用的行为、Element Contracts、Authored Views、implementation approach、data flow、technology、testing 与 risks，窄变更至少确认 problem、impact scope、approach 与 verification method，最终形成不持久化的 Design Summary。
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

          Design Exploration SHALL 主动发现需要用户选择的决策点，通过一次一问、方案比较与适用 section confirmation，确认行为、Element Contracts、Authored Views、implementation approach、data flow、technology、testing、risks 及其他必要设计维度。Agent SHALL 在 `xirang config project --read reach` 输出的保证边界内主动暴露适用的异常结果、竞争事件与时间起点或容差，不留给 Propose 编造；保证边界外的情况仅在用户要求更严格的保证时提出，并按上述决策分级分流；需要用户裁决的解释后果、给出推荐及理由并等待用户确认。推荐与未选方案不得当作已确认决定。关键条件、动作与可观察验收结果 SHALL 随设计确认，不能仅确认测试工具或技术方案名称；完整 Sections、Acceptance Cases 与 tasks 留给 Propose 文档化。

          - **多个实现方案符合目标语义**

            - 多个方案具有不同权衡
            - Design Exploration 比较方案并请求用户选择

          需要实践求证的可行性问题 SHALL 交 Experimenter 设计并执行实验，在 Explore 内取得结果再确认相关方案；需要反复尝试或会产生大量输出的实验必须委托，主 Agent 只取回结论与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。实验事实与用户决策分开记录。

          Agent SHALL 在推荐或采纳方案前，独立判断方案的可行性及能否在约束下达成预期结果，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。SHALL 区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。
        acceptanceCases: []
      - name: 形成不持久化的 Design Summary
        body: |-
          适用设计已确认、必要可行性实验完成后，Design Exploration SHALL 形成 conversation-only Design Summary 供 Propose 使用。存在记录时先完整重载当前设计及状态，检查内部冲突、与拟议设计的冲突及影响当前目标的 pending 问题，先由用户裁决。用户确认即授权相应记录更新，无需额外写入授权；保存后核对差异与受影响设计。

          - 冲突或影响当前目标的未决决策未解决：不输出可交接 Summary。
          - 用户裁决修订后：按裁决更新，重查受影响结论再输出。
          - Summary 后记录变化：相关结论失效，重查后才能交接。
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
  element:design-record:
    declaration:
      identity: design-record
      kind: element
      parent: explore
      title: Design Record
      definition: Design Record 是形成过程中维护当前设计及确认依据的方法。它独立建模以支持 Build、Explore 与 Propose 的记录维护、冲突调和、编译和覆盖检查；包含待确认内容捕获、用户确认、局部更新与交接，不负责结构分解、完整 Change 编写或项目实现。
    sections:
      - name: 确认即记录
        body: |-
          Explore 与 Propose 中的 Agent MAY 主动新增、维护待确认问题、假设和建议，明确标为 pending，避免遗忘后续提问。只有用户决定才能将设计标为 accepted 或 excluded，唯一例外是 Agent 已呈现的可推导默认值（共享决策分级第 2 类）：用户回复时未对其提出异议即可记为 accepted，条目内容 SHALL 标明它是 Agent 推导、用户未反对，SHALL NOT 写成用户确认。实验成功只构成事实依据，不代表用户采纳。已采纳或已排除内容的实质修改、删除、状态改变及已确认结构字段修改 SHALL 先获用户允许；不得先降为 pending 再自行改写。

          用户确认即授权记录该部分内容。Agent SHALL 立即通过 CLI 局部写入，不再请求持久化确认，不在写入前展示完整拟保存内容。首次出现需保存的设计内容时可建立非空记录，空列表不构成确认内容免记的依据。写入后只报告本次写入的内容要点与决策状态变化；修改已确认内容须单独标出，不重贴未变化内容。无结果的成功更新以退出码确认，必要时显式请求差异；不要求 CLI 回传机械计数，不向用户播报这些计数。冲突先说明影响并由用户裁决，不默认以最新陈述覆盖先前确认。

          - 例如：已有 18 条，新增 1 条、修改 1 条后只报告新增与修改的内容要点，不重贴其余 17 条，也不播报“共 19 条”等机械计数。
          - Agent 推荐尚未获用户选择：可记 pending，不得记 accepted；实验验证推荐可行后仍不自动改为 accepted。
          - Agent 在回复中附依据呈现“同时只开一个验证窗口”的推导，用户回答同一回复中的另一个问题而未反对：可记 accepted，内容写明“Agent 推导、用户未反对”，不写“用户确认”；用户之后推翻时按新意见修订。
          - 用户新陈述与既有确认矛盾：先裁决，再按裁决局部更新。
        acceptanceCases: []
      - name: 条目写入标准
        body: |-
          记录 SHALL 表达当前设计、决策状态及影响设计的必要依据，不保存完整讨论流水。待确认条目保留问题、假设或建议；已采纳的规范条目须让下游不看会话也能写出 Contract 与验收内容，保留条件、数值、例外、时序及原样正反例。用户明确要求保留的材料优先保存，不以 Agent 的重要性判断省略。理由与实验事实以 informative 保存，不升格为规范义务；已排除方案仅保留必要内容与理由。

          已确认的组件结构 SHALL 写入结构部分，未确认结构方案先以 pending 条目的自由文本表达，不提前结构化，不混入未确认字段。

          - 用户以“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行（缺少 C）”对齐规则：同时保留规则与例子原文，不能只记概括。
          - 用户确认新增 Element、parent 与 kind：写入结构部分；尚未确认的候选 parent 只记 pending。
          - 实验测得某方案可行：记录实验依据，方案是否采纳仍由用户决定。
        acceptanceCases: []
      - name: 保持依赖设计一致
        body: |-
          已确认设计记录变化时，Design Record SHALL 标识受影响的设计、Summary 与覆盖结论，要求消费者重载并重新检查；未受影响内容保持不变，不得复用已经失效的确认。

          - **记录修订使结论失效**

            - 一个已确认条件或结构位置被修订
            - 依赖旧条目的设计、Summary 与覆盖结论不再视为有效，重新核对后才能继续交接。
        acceptanceCases: []
      - name: 在交接前落定记录决策
        body: |-
          Design Record SHALL 在形成过程交接前落定恰好一个记录决策：已持久化记录、用户明确授予的豁免、或本次确认不含 normative 内容的声明。交接前 SHALL 对照确认对话检查各规范性确认均已记录或明确豁免；已有部分记录不覆盖后续遗漏的确认，缺失时先补录。存在 normative 确认而三者皆缺时 SHALL 停止交接。豁免 SHALL 由用户授予并将其理由记录于 Design Summary（Explore）或 `build.md`（Build）与 provenance。SHALL NOT 以静默跳过代替任何一态，SHALL NOT 为满足决策而创建空记录，并在后续新增 normative 确认时重新开启已豁免的决策。

          - **有规范确认却未落定决策**

            - 已确认设计含至少一条 normative 确认，且既无记录也无豁免
            - 停止交接并先补录；用户拒绝记录时记录其豁免与理由
            - 不创建空记录，也不以无记录继续

          - **用户授予豁免**

            - 用户明确表示本次不建立记录
            - 记录该豁免及其理由，进入 Design Summary 或 `build.md` 与 provenance 并可被下游验证
            - 后续新增 normative 确认时重新开启记录决策

          - **本次无规范内容**

            - 已确认设计仅含说明性材料、备选讨论或实施计划
            - 显式声明本次无 normative 内容，不要求建立记录
        acceptanceCases: []
      - name: 按原子细节检查覆盖
        body: |-
          Propose SHALL 在每次更新 Change 后、向用户展示该版本前，对每份受影响的绑定 Record 完整重载并检查覆盖；Build SHALL 在复制 Record 来源快照前完成覆盖检查。检查按 nature、decision 与对当前目标的适用性进行。accepted 且适用的 normative 条目须拆成条件、数值、例子、反例、时序、例外等原子细节，各给出目标模型中的具体位置及当前位置的原文摘录；未覆盖项阻塞就绪。非当前目标的条目须说明不适用依据，不得靠不适用声明绕过已确认承诺。pending 条目须判断是否影响当前目标，影响则先解决，不能忽略后声明就绪；确实不影响时记录理由。excluded 及 informative 不强制编成 Contract，仅保留必要设计依据。

          目标为 Expected Semantic Model 或 active Candidate；位置精确到 Element Declaration、Section、Acceptance Case、Relationship、Element Kind、Relationship Kind 或 Authored View。现有正式语义已满足的细节可用 no-op 位置，不制造 Delta。摘录 SHALL 取自当前文件，不凭记忆改写。结构部分由 CLI 逐字段比对，不拆原子细节。CLI 内部绑定并校验来源内容、目标指纹、位置和摘录，不替代语义判断。Change 的覆盖结果仅在 Record、本 Change 的 Semantic Delta 或相关范围的正式模型内容变化时失效；相关范围为 Record 关联的语义对象与覆盖结果指向的位置，其他 Change 归档带来的无关正式模型变化不使其失效。Candidate 的覆盖结果在 Record 或 Candidate 模型变化时失效。

          - 条目含规则与“A、C 时 ABC、ACD 可以，AB 不行”，只落实规则而没有具体例子：例子未覆盖，阻塞就绪，直到落入验收内容。
          - 将该例子指向只写“一个事件覆盖全部当前标签，另一个只覆盖部分”的泛化案例：仍未覆盖，不能用泛化摘录代替具体输入与结果。
          - 仅声明“已逐项核对”而没有逐项细节及位置：CLI 拒绝。
          - 用户已明确排除某实现方案：保留必要理由，不把排除方案强写成宿主 Contract 义务。
          - Record 内容落在 `retry-policy`：另一个 Change 归档只改日志格式时覆盖仍有效；另一个 Change 归档修改了 `retry-policy` 的重试上限时覆盖失效。
        acceptanceCases: []
      - name: 按写作规则编译细节
        body: 从记录编译目标语义时，仅将已采纳、适用的规范内容编成目标承诺，不能将待确认建议或实验事实当作用户决定。编译时 SHALL 区分用于讨论的例子和已确认、适用的规范验收场景。后者不分 Contract 类型，统一写成 `Key Acceptance Cases` 内的 Acceptance Case，原样或以等价的具体形式出现，SHALL NOT 抽象为概括性描述；已确认的数值、时序与例外 SHALL 写进宿主 Contract 的业务机制或例外处理内容，SHALL NOT 换成泛化描述。记录的结构对象 SHALL 编成对应的 Delta 条目，或在正式模型已一致时作为 no-op。
        acceptanceCases: []
      - name: 载入记录时同步当前设计依据
        body: |-
          Build、Explore 与 Propose 的 Agent SHALL 经 CLI 操作 Record。首次接手、上下文丢失与交接前 SHALL 完整读取当前记录；已掌握且未发生相关变化的依据可以复用，普通局部补读 SHALL 按条目选择，不固定执行 show/status/validate 三连。需要判断 drift、结构有效性或恢复失效结论时 SHALL 执行对应检查，不以减少调用跳过适用门禁。

          新对话首次完整载入，或缺少已展示且仍有效的基线时，Agent SHALL 以自然语言概述全部已确认内容与待决问题；不播报文件名、hash、成功状态或机械计数。同一对话的普通读取不重复展示全量基线；写入后只报告本次内容要点和决策状态变化，修改已确认内容单独标出。

          发现无效内容或相关 drift 时 SHALL 说明诊断并调和受影响结论，不复用失效依据。来源与目标的新鲜度由 coverage 与覆盖状态核对内部指纹检查，Agent 不抄传 sourceVersion。操作提示词 SHALL 不宣告允许 Agent 直接编辑文件或绕过 CLI。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 编译后的目标 SHALL 保留已确认场景、数值与结果。
        acceptanceCases:
          - name: 具体标签不泛化
            body: 记录确认“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行”，则验收区保留 A、C、ABC、ACD、AB 及各自结果，只写“一个事件覆盖全部当前标签，另一个只覆盖部分标签”不足以覆盖该场景。
          - name: 默认上限不泛化
            body: 记录确认每路候选上限 K 可配置、默认 32，则目标机制写明默认值 32，而不是“存在一个可配置上限”。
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
            - 使用 `xirang arch search <query> --limit <n> --json` 定位候选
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
            - `arch query <identity> --json` 返回完整 Declaration，`--contract` 额外返回该 identity 自有的完整 Contract
            - 不从 impact、outline、旧摘要或实现证据猜测缺失语义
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
        body: CLI SHALL 在默认或 quick 交付的同次调用中对模型写入与归档移动共同处理失败。移动失败时撤回本次模型写入并保留活动 Change。此保证不包括进程终止后的恢复；放弃只移动 Change，不应用或回退模型。
        acceptanceCases: []
      - name: 持久化验证证据
        body: |-
          Deterministic Operations SHALL 持久化 Verify 与 Change Closure 使用的可复现验证证据。

          - **Closure 检查验证入口**

            - Change 请求进入 Closure
            - CLI 提供已持久化证据供入口判断
        acceptanceCases: []
      - name: 序列化是 IR 的确定性函数
        body: |-
          模型序列化 SHALL 是当前 IR 的确定性函数，相同 IR SHALL 产生逐字节相同输出。

          - **重复序列化相同 IR**

            - 系统两次序列化相同 IR
            - 两次输出逐字节一致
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
          xirang validate --change <name> SHALL 完整执行只读 Change 校验，默认只报告问题；成功且无问题时静默，JSON 模式同样适用。--preview SHALL 显式请求当前 Semantic Model 与 Expected Semantic Model 的差异预览，文本或 JSON 提供实体级 summary 与 concise entries，不创建展示文件。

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
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。覆盖结果 SHALL 仅写入显式 named Change 或 active Candidate 的受控位置；Archive 随 Change 移动绑定 Record 时 SHALL 遵循同一 containment 与 symlink 规则。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          - **Managed path 是 symlink**

            - 任一记录或覆盖结果路径是 symlink 或逃逸受控根目录
            - CLI 返回稳定路径错误，不跟随链接也不写入目标

          - **Windows 路径分隔符不同**

            - record 命令在 Windows project root 下构造 managed path
            - CLI 使用 Node.js path API 保持 `.xirang/records/` 与明确目标的 containment，并仅在 JSON presentation 中转换为 project-relative POSIX path
        acceptanceCases: []
      - name: 通过 Show 与 List 呈现 Change 编译结果
        body: |-
          Deterministic Operations SHALL 从当前 Semantic Model 与 Change 的四分区 Semantic Delta 编译顶层 `show` JSON、顶层 `list` JSON 与 `--long` 文本结果，SHALL NOT 将 Change Plan 或 change-local `specs/` 作为 Semantic Delta 来源。

          - **获取 Change JSON**

            - 用户或 Agent 运行 `xirang show sample --json`
            - CLI 返回 `id`、`title`、`valid`、实体级 `summary`、以 entity kind 和稳定 identity 表达的 concise `entries` ；compiler 警告与错误进入 stderr

          - **获取稳定 Change 列表 JSON**

            - 用户或 Agent 运行 `xirang list --json`
            - CLI 返回 `{ changes: [...] }` envelope，每项保留 `name`、task、last-modified、status 与 freshness information，并增加 compiler-derived `title` 和 `deltaCount`

          - **获取详细 Change 文本列表**

            - 用户运行 `xirang list --long`
            - 每个活动 Change 的文本结果包含 title、实体级 Delta 数量与 task status

          - **列出 Change Delta 数量**

            - 用户或 Agent 请求包含 Delta 数量的 Change 列表
            - `deltaCount` 等于 compiler diff 的实体级 `summary.total`

          - **Change 编译失败**

            - 四分区 Semantic Delta 无法形成有效 Expected Semantic Model
            - `show` 非零退出并向 stderr 返回结构化诊断，且消费者不得将返回的 `entries` 视为有效目标状态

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
            - CLI 校验 Formal Semantic Model 中携带 Contract 的 Elements，并以 `type: "contract"` 返回每项结果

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

          更新保留未提及内容与结构字段合并语义；默认成功静默，显式 --diff 返回本次差异。show 按请求返回完整内容，不回显内部 hash 或 baseline。实现 SHALL 支持用户直接编辑合法记录；Agent 工作面仍 SHALL 要求通过 CLI 操作，不提示绕过 CLI。CLI 校验格式与确定性关系，不代用户确认设计。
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
        body: Record JSON SHALL 只编码请求的数据或必要交付结果，不输出通用成功/失败 envelope；无结果成功保持 stdout 为空。警告与错误 SHALL 写入 stderr，--json 时为结构化 JSON，失败退出码非零。必要的创建文件名正常返回，普通回执不暴露内部来源/目标指纹；选择读取与完整读取保留各自请求范围的完整内容。
        acceptanceCases: []
      - name: 确定性记录覆盖与状态核对
        body: |-
          record coverage SHALL 按性质、决策与适用性记录覆盖检查；需落实的 accepted normative 内容须有原子细节、真实目标位置及适用原文摘录。影响目标的 pending 问题阻塞；不适用或不影响的声明须有理由；excluded/informative 不强制生成目标承诺。CLI 校验结果、位置、摘录及结构，不判断自然语言覆盖或用户授权。

          named Change 的覆盖结果 SHALL 按绑定 Record 分别保存，内部绑定 Record 内容 hash、本 Change Semantic Delta 指纹及相关范围（Record 关联对象与覆盖位置）在正式模型中的内容；active Candidate 的覆盖结果绑定 Record 内容 hash 与 Candidate 四分区单元精确路径及字节的指纹。coverage 保留活动 Record，不要求调用方提供 hash 或修订号。CLI SHALL 只读判定每份绑定 Record 的覆盖为 current、stale 或 missing，并单独报告相关范围的 drift；相关范围外的正式模型变化不影响判定。Candidate 来源快照的覆盖新鲜度与结构一致性由 candidate validate 检查。覆盖结果与来源快照仅为形成历史，不进入后续规范语义计算。
        acceptanceCases: []
  element:explore:
    declaration:
      identity: explore
      kind: element
      parent: intent-first-path
      title: Explore
      definition: Explore 是 Intent-first Path 的起始阶段。它通过 Design Exploration，基于 Semantic Model 与项目证据澄清用户意图、范围、影响和设计；在探索过程中通过 Design Record 随用户确认记录关键设计，用户的设计确认即授权记录该部分内容。它在适用设计已确认且记录冲突已解决后形成不持久化的 Design Summary，交由 Propose 收成完整 Change；它不写入完整 Change，也不实现项目。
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
          Explore SHALL 主动识别行为、失败、边界、竞争事件与实现方案中的决策点，不留给 Propose 编造；识别后按共享决策分级分流，不一律询问用户。需要用户裁决的决策通过一次一问与方案比较推进，并由用户确认选择；Agent SHALL 给出推荐与可观察后果，不将推荐当作确认。可推导默认值由 Agent 自定，并在下一次回复中附依据呈现；事实先查证或实验。适用的关键验收结果随设计确认，完整制品留给 Propose。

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
          对窄变更，Explore SHALL 至少确认 problem、impact scope、approach 与 verification method。

          - **变更范围有限**

            - 完整复杂设计分段不适用
            - Explore 仍确认最低设计集
        acceptanceCases: []
      - name: 不形成完整 Change
        body: |-
          Explore SHALL 使用中间设计记录完善设计，不提前展开完整 Change 草稿；整体设计接近完成后，由 Propose 组织并编写实际草稿。探索中后续发现可以使此前设计修订，记录按当前状态更新，避免每次反复都重写完整制品。Explore SHALL NOT 实现正式 Change。

          - 先确定的条件因后续发现改变：取得必要用户裁决后更新中间记录，未进入 Propose 时不展开完整 Delta、Plan。
        acceptanceCases: []
      - name: 澄清 Element Definition 影响
        body: |-
          Explore SHALL 在概念身份或范围变化时，澄清影响目标、范围或方案的重要选择，并在 Design Summary 中保留已确认的边界与 Definitions。Propose MAY 基于这些依据完成局部模型组织和完整目标 Definition；Explore 不以预先完成全部目标层级作为交接条件。

          用户确认的 Declaration 字段 SHALL 通过 Design Record 记录到结构部分，允许只含已确认字段；未确认字段不得标为已确认。仅改变规范行为时 SHALL NOT 制造 Declaration 变化。

          - **已确认意图足以支持组织**：目标、范围与方案已明确，尚需决定局部层级表达；Explore 可以交付已确认依据，由 Propose 完成具体组织。
          - **实质边界未决**：不同概念边界会改变目标、范围或方案；Explore 先取得用户选择，不把待裁决问题当作普通成文细节。
          - **部分确认的 Declaration**：用户已确认 parent 与 kind，definition 仍在讨论；立即记录已确认字段，后续按实际确认补充。
        acceptanceCases: []
      - name: 形成不持久化的 Design Summary
        body: |-
          Explore SHALL 在适用设计确认并完成边界、竞争与一致性自查后输出 conversation-only Design Summary。Summary SHALL 保留已确认决策的条件、数值、例外、时序和关键验收结果，区分推荐、未决事项与用户确认的排除范围；影响当前目标且需要用户裁决的未决决策 SHALL 阻塞交接，Agent 不自行延期；可由 Propose 依据已确认意图和建模规则完成的局部模型组织不构成此类缺口。输出前 SHALL 对照已确认对话确认所有规范性确认均已记录或明确豁免，已有部分记录不代表后续确认已被覆盖。带记录时，只有完整重载、冲突调和和一致性复核通过后才能输出，并保留该记录的当前文件名供 Propose 发现来源，不带内容指纹。带豁免时 SHALL 交付无记录声明及其理由；本次无 normative 内容时 SHALL 声明该事实。SHALL NOT 创建空记录，也不以省略上述内容代替声明。

          呈现 Design Summary 供审阅后，Explore SHALL 停止，不主动提出开始实现；用户已同意越过 Explore 的阶段计划时，按该计划告知阶段转变并继续进入下一阶段。

          - **带记录完成 Explore**

            - 当前完整记录与拟议设计无未决冲突且适用设计已确认
            - 输出 Design Summary 并保留可供 Propose 发现来源的记录文件名，不把 Summary 另存为记录。

          - **已同意阶段计划**

            - 用户在 Explore 中说“实施”，并同意经过 Propose 与 Apply
            - Design Summary 呈现后告知进入 Propose 并继续，不停下等待用户再次调用。
        acceptanceCases: []
      - name: 按确认即记录使用 Design Record
        body: |-
          发现相关记录、需保存影响设计的 pending 问题/假设、产生未豁免的设计确认、用户要求记录或修订、Summary 前发现记录缺口时，Explore SHALL 加载共享 Design Record reference。按协议主动维护 pending 内容，用户确认后立即通过 `xirang record` 局部更新；不等待用户要求记录，不另行索要持久化授权。已呈现的推导默认值在用户回复未提出异议后，按 Agent 推导记录，不标为用户确认。修改已确认内容须用户允许，写入后只报告变化与概况。

          Explore SHALL 在入口运行 `xirang record list --json` 发现当前记录。首次接手、恢复或输出 Summary 前取得必要的完整当前记录；无法确认状态或发生相关 drift 时重新获取依据。普通讨论按需读取条目，复用当前内容，不在每次局部更新前机械重读；需要核对更新时检查 CLI 返回的差异。

          发生上下文压缩、session 切换、相关模型 drift 或无法确认当前状态时，SHALL 重新读取完整记录与状态，并重建受影响的模型或项目证据。记录变化使受影响设计与 Summary 需重查。输出 Summary 前仍须核对已确认意图完整写入记录或明确豁免，不核对记录条目在目标 Delta 中的编译覆盖，并落定已持久化记录、用户明确豁免或无 normative 内容声明之一；不创建空记录，不默认豁免。
        acceptanceCases: []
      - name: 委托可行性实验
        body: |-
          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委托，主 Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          必要的方案可行性实验 SHALL 在 Explore 完成，为 Propose 奠定设计基础。Explore 向专门 Experimenter 提供待回答问题、约束和决策背景；由 Experimenter 自主设计并执行最小实验，交付方法、结果、分析与限制。Explore 依据证据继续比较方案、请求用户确认，不把实验成功当作方案已获采纳。不得以统一只读能力禁令阻止实验编写与执行。

          实验使用当前工作区、临时目录、项目副本或 worktree 等，由主 Agent 与 Experimenter 根据情况选择；框架不预设选择策略，也不把执行细节逐项交用户设计。实验产物不视为正式 Change 实现。

          - Propose 前必须确认某 API 能力：Explore 提供问题与约束，Experimenter 设计并运行最小验证，Explore 将可行性证据和限制用于设计确认。
          - 需要用户在 Chrome 中配置自动填充并观察窗口是否弹到屏幕：主 Agent 自行执行该实验，输出写入文件并只读取摘要，不经 Experimenter 中转。
        acceptanceCases: []
  element:explore-role:
    declaration:
      identity: explore-role
      kind: element
      parent: agent
      title: Explore Role
      definition: Explore 是 Agent 在 Intent-first Path 中澄清用户意图、范围、影响和设计的工作身份。它结合 Semantic Model、CLI 查询与项目证据推进 Design Exploration，并在用户确认设计后通过 Design Record 经 CLI 立即记录该部分已确认内容；在适用设计确认和记录冲突调和后，交付 conversation-only Design Summary 与可用的记录身份，不编写完整 Change，也不实现项目。
    sections:
      - name: 交付 Design Summary
        body: |-
          Explore Role SHALL 在适用设计确认及当前记录冲突检查通过后向 Propose 交付 conversation-only Design Summary；存在记录时保留其当前文件名以便 Propose 确认来源；无记录时不强制创建。

          - **Explore 活动完成**

            - 适用设计已确认，存在时的记录已重载且无未决冲突
            - 交付有效 Summary 与可用来源身份，不以记录取代完整设计。
        acceptanceCases: []
      - name: 不实现项目
        body: Explore Role SHALL NOT 落实正式项目改动。必要的可行性实验可由 Experimenter 编写并运行；实验结果用于设计判断，不作为正式 Change 已实现的交付。设计稳定后进入 Propose 成文。
        acceptanceCases: []
      - name: 维护中间设计并委托实验
        body: |-
          Explore Role SHALL 通过 CLI 维护当前设计记录，可自主保存 pending 问题、假设与建议；已呈现的可推导默认值在用户回复时未遭反对，可记为 accepted 并注明“Agent 推导、用户未反对”；其他 accepted、excluded 及已确认内容的实质修订由用户决定。必要可行性实验委托 Experimenter 同时设计和执行，提供问题、约束及背景，并消费其证据继续设计；需要反复尝试或会产生大量输出的实验 SHALL 委托，主 Agent 只取回结论与证据文件路径。需要用户实时参与的实验由 Explore 自行执行，输出写入文件并只读取所需摘要。

          Explore 不写完整 Change、不提升正式模型，也不落实正式项目改动；允许实验所需的编写、运行及记录维护。用户确认设计只授权相应记录变化，不自行推导为普通项目文件、生成工作面或 Change 制品的修改授权。
        acceptanceCases: []
      - name: 按需读取并恢复当前语义
        body: |-
          Explore 工作身份 SHALL 按当前设计问题渐进读取 Semantic Model：先定位候选与范围，再读取所选 identity 的完整 Declaration，并仅在需要判断规范承诺时读取完整 Contract。Explore SHALL 复用当前阶段内仍有效的读取结果；不得将普通讨论或每次局部记录更新变成完整读取仪式。

          当上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Explore SHALL 重新建立完整记录、状态与受影响模型语义依据。未重新读取的 Definition 或 Contract 不得从 identity、title、旧摘要、残余对话或实现证据推断。每次扩大读取须对应明确问题，且读取范围不得超过回答该问题所需的 identities。
        acceptanceCases: []
      - name: 形成有依据的设计判断
        body: |-
          Agent SHALL 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口 SHALL 按共享决策分级处理：项目证据或实验能得出的事实先查证或实验，仍不清楚才询问；能从用户已表达的偏好和要求（含最初请求）、已确认约束或常见做法明确得出的默认值由 Agent 自定，并在下一次回复中连同依据呈现，可批量呈现；需要用户裁决的事项说明当前理解和疑点并给出推荐，一次一问并等待。用户已表达的内容不重复询问，不采用固定问卷。

          Agent SHALL 根据目标和约束同等审视用户与自身提出的方案，区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

          可行性判断 SHALL 使用已有证据与推理能力，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验；需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          Agent SHALL 以明确的可观察验收结果衔接后续实现与反馈；实验不代替正式项目验收。
        acceptanceCases: []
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
  element:hierarchical-elements:
    declaration:
      identity: hierarchical-elements
      kind: element
      parent: semantic-model
      title: Hierarchical Elements
      definition: 从 Project Root 开始、可任意深入的项目抽象结构。每个 Element 表达项目在某一抽象层级上可独立理解的语义单元，父 Element 表达较高层抽象，子 Element 对其进一步精化。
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

          - **多层精化合法**

            - 模型使用任意深度的 single-parent nesting 且满足全部可选 Metamodel constraints
            - containment validation SHALL 通过，query SHALL 返回 parent、children 与 depth
        acceptanceCases: []
  element:implementation-first-path:
    declaration:
      identity: implementation-first-path
      kind: element
      parent: change-formation
      title: Implementation-first Path
      definition: Implementation-first Path 是 Change Formation 的路径之一：从已发生的项目实现出发，再形成完整 Change。该路径通过 Snack 对照 Semantic Model 与实现证据，形成完整 Change。
    sections:
      - name: 从已发生实现出发
        body: |-
          Implementation-first Path SHALL 以已经发生的项目实现为形成 Change 的起点。

          - **实现先于 Change**
            - 项目改动已经存在
            - Agent 不重做标准 Apply
        acceptanceCases: []
      - name: 通过 Snack 对照模型与证据
        body: |-
          Implementation-first Path SHALL 通过 Snack 对照 Semantic Model 与实现证据。

          - **识别语义影响**
            - Snack 检查已有实现
            - 它结合模型与证据识别影响面
        acceptanceCases: []
      - name: 形成完整 Change
        body: |-
          Implementation-first Path SHALL 通过 Snack 形成完整 Change。

          - **Snack Formation 完成**
            - Delta 与适用 Plan 已完整并确认
            - 已有实现获得对应的完整 Change
        acceptanceCases: []
      - name: 不生成执行任务清单
        body: |-
          Implementation-first Path SHALL 因实现已经完成而不生成 `tasks.md`。

          - **编写 Change Plan**
            - Snack 记录已有实现的意图与决策
            - Plan 不包含执行任务清单
        acceptanceCases: []
      - name: 移交验证与收束
        body: |-
          Implementation-first Path 形成完整 Change 后 SHALL 进入后续验证与 Change Closure。

          - **已有实现完成调和**
            - Formation 审查与确认通过
            - 当前实现交由 Verify 独立评估
        acceptanceCases: []
  element:intent-first-path:
    declaration:
      identity: intent-first-path
      kind: element
      parent: change-formation
      title: Intent-first Path
      definition: Intent-first Path 是 Change Formation 的路径之一：从用户意图出发，先形成 Change，再进入实现。Explore 澄清需要讨论的设计，Propose 基于充分确认的意图形成完整 Change；用户可在 Explore、Propose 与 Apply 之间切换，但开工要求完整 Change 及明确实施授权。
    sections:
      - name: 从用户意图出发
        body: |-
          Intent-first Path SHALL 以尚待形成 Change 的用户意图为起点，并在项目实现前形成 Change。

          - **用户提出新意图**
            - 目标实现尚未发生
            - Agent 先进入 Formation
        acceptanceCases: []
      - name: 先由 Explore 形成 Change 雏形
        body: 设计尚需系统澄清时，Intent-first Path SHALL 通过 Explore 澄清意图、范围与影响，在满足 Explore 自身门禁时形成不持久化的 Design Summary。若已确认依据足以形成 Change，SHALL 不强制先执行 Explore 或另行接受 Summary。
        acceptanceCases: []
      - name: 再由 Propose 形成完整 Change
        body: Intent-first Path SHALL 通过 Propose 将已确认意图收成包含 Semantic Delta 与 Change Plan 的完整 Change；已有适用 Summary 时复用，没有 Summary 时直接核对当前设计依据与待确认决策。用户可随时切换或返回 Explore、Propose 或 Apply，无需上一阶段宣布完成；用户明确进入某阶段，即授权该阶段的正常工作；已同意的阶段计划同样授权其点名的阶段。该授权不免除阶段的准备、校验或阶段内另行规定的确认。同一请求中的范围限制优先。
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
      definition: Internal Agents 是在与主 Agent 隔离的上下文中接受委托、独立取得依据并交付结果的执行主体，独立区分于端到端编排身份。它们包含只读 Reviewer、按检查或实施模式受托的 Optimizer 与 Experimenter，各角色按职责执行审查、优化或实验；不承担用户设计确认、Change 关闭或 Semantic Model 提升。
    sections:
      - name: 独立读取判断依据
        body: |-
          Internal Agents SHALL 按角色与委托问题独立读取所需依据。Reviewer、Optimizer 读取 Semantic Model、Change 与当前项目证据；Experimenter 读取问题、约束、决策背景和所需项目证据，不要求尚未形成的完整 Change。

          内部角色 SHALL NOT 继承 stageRules.apply 或其他阶段规则。Reviewer、Optimizer、Experimenter SHALL 各自读取 stageRules.reviewer、stageRules.optimizer、stageRules.experimenter 作为内置角色指导之外的附加要求，缺失或为空不增加义务；协调者不转交这些规则，仍可在委派中传入其他任务相关项目约束。
        acceptanceCases: []
      - name: 输出结构化结论
        body: Internal Agents SHALL 向主 Agent 返回足以支持后续编排的证据与结果。Reviewer 返回所评估范围的独立结论与修正事项；Opt 在 inspection 返回证据化机会及预期收益、成本风险和验证方法或停止依据，在 implementation 返回实际保留改动、行为保持依据、测试与证据、放弃及遗留问题、后续建议；Experimenter 返回方法、观察结果与限制。Opt 的交付不决定整个 Optimization 完成，其自测不作为独立 Review；主 Agent 决定后续投入与最终验证，不替用户确认设计。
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
        body: Reviewer SHALL 只读判断，不修改项目、Change、Quality、Checkpoint 或 Git history，也不执行有副作用的真实操作；其工具可用范围与主 Agent 相同，不以工具白名单、编辑否决或硬只读沙箱代替行为约束。Optimizer SHALL 在 inspection 模式只读检查，在 implementation 模式仅于授权组范围修改相关实现与测试、执行局部验证，缺少当前行为的证据时先按证据与测试质量指导建立证据再修改；结果提交由协调者负责；Experimenter MAY 编写并执行受托实验。三者均不承担用户确认、正式模型提升或 Change 关闭，最终验证范围由主 Agent 决定。
        acceptanceCases: []
      - name: 在隔离上下文中独立判断
        body: Internal Agents SHALL 在与主 Agent 隔离的上下文中接受委托并独立工作。Reviewer 独立评估，不依赖实现对话的结论或主 Agent 的判断；full-change Review 失败后对修正的 incremental Review 续用给出该失败意见的 Reviewer，其他 Review 由新的 Reviewer 执行。新的 Optimization 探索由 fresh-context Opt 独立读取并执行，中断恢复可在旧执行者停止后由原 Opt 或接手者继续同一委托；Experimenter 独立设计与执行所委托实验。
        acceptanceCases: []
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
      kind: element
      parent: interaction-surfaces
      title: Neovim
      definition: Neovim 是面向 Xirang 用户的编辑器内文本交互界面，独立建模以承载在 Neovim 中审阅活动 Change 的交互职责。它包含 Change Delta 文件的模型前后对比、Change Plan 阅读及返回源文件编辑的导航；不负责 Semantic Delta 编译、模型持久化或 Web 的图形化浏览，也不构成规范性语义来源。它与提供确定性操作的 CLI、提供浏览器可视化浏览的 Web 相区别。
    sections:
      - name: 浏览 Change 内容
        body: |-
          Neovim SHALL 为一个活动 Change 提供独立审阅 tab 与不影响全局 quickfix 列表的左侧文件列表。列表 SHALL 按 Delta 分区分组且可展开，列出 Change 中实际存在的全部 Delta 文件，并列出实际存在的 `proposal.md`、`design.md` 与 `tasks.md`。用户 SHALL 可通过 `<Tab>` 与 `<S-Tab>` 在列表条目间切换。

          - Delta 文件按 `elements/`、`metamodel/`、`relationships/` 与 `views/` 分组。
          - Plan 文件作为 Change 专属条目呈现，不混入全局 quickfix 或 Change 之外的内容。
        acceptanceCases: []
      - name: 对比 Semantic Delta 对应的完整模型内容
        body: |-
          Neovim SHALL 将 Delta 源文件对应的模型内容呈现为左右两栏：左侧是当前 Semantic Model 对应的完整内容且只读，右侧是应用整个 Change 后 Expected Semantic Model 对应的完整内容且可编辑，并自动执行文本 diff。两侧 SHALL 使用一致的展示规范化。Delta 文件自身的差量内容 SHALL NOT 被误作完整目标模型内容。Plan 文件 SHALL 单栏只读呈现。

          - Relationship Delta 文件与其它 Delta 文件使用相同对比方式；关系文件包含多条操作时，两侧呈现对应的完整关系容器。
          - ADDED 对象的当前侧为空，REMOVED 对象的目标侧为空。
          - Expected Semantic Model 使用 Neovim 内存缓冲区承载编辑；临时投影不直接覆盖 Delta 源文件，Formal Semantic Model 不接受写入。
        acceptanceCases: []
      - name: 定位源文件并刷新审阅
        body: |-
          用户 SHALL 能从审阅条目跳转至对应的真实 Change 源文件编辑。Change 源文件保存或当前 Semantic Model 变化后，Neovim SHALL 自动重新取得审阅投影并更新文件列表与对比内容。通过右侧 Expected Semantic Model 保存成功后，Neovim SHALL 在现有审阅 tab 内刷新投影，并保留当前 Delta 源文件、焦点窗格、左右光标与视口位置、列表展开状态及宽度；重新呈现后的光标位置 SHALL 限制在有效范围内。首次打开时 Change 无效，Neovim SHALL 不创建审阅 tab，仅在消息区域提示无效；已打开的审阅在重新计算发现无效时 SHALL 撤下旧对比并提示无效，不得继续显示过期结果。

          - 跳转编辑的目标是 Change 中对应的真实 Delta 或 Plan 文件，而非临时展示内容。
          - 当前 Change 或模型发生变化后，较早开始的异步投影结果 SHALL NOT 覆盖更新的结果。
          - 写回失败时，Neovim 保留右侧编辑草稿，不以旧投影覆盖它。

          Change 选择 SHALL 从成功的 list 查询解析完整 changes 数据，审阅 SHALL 从成功的 show --review 查询读取完整模型与 Plan 数据；命令失败时从 stderr 读取诊断，不把缺失或部分结果当作有效查询。通道调整 SHALL 保留现有刷新、异步顺序及视图状态保证。
        acceptanceCases: []
      - name: 保存 Expected Semantic Model 微调
        body: |-
          用户 SHALL 能通过保存右侧完整 Expected Semantic Model 文本请求 CLI 写回当前 Delta 源文件。Neovim SHALL 只允许编辑右侧目标模型，左侧当前模型与 Plan 保持只读。CLI 报告被忽略的不支持字段时，Neovim SHALL 在 status bar 提示用户；受支持的 `definition` 与 Contract Section 修改仍 SHALL 正常保存。写回失败时 SHALL 保留草稿供继续编辑或重试。

          - **修改 Definition**

            - 用户修改可见 Element 的 `definition` 并保存
            - CLI 将完整目标 Definition 写回对应的 Element Declaration `MODIFIED` Entry

          - **微调或删除 Section 内容**

            - 用户修改 Section 正文、Acceptance Cases 或删除 Section 中部分内容并保存
            - CLI 将该 Section 写为 `MODIFIED`

          - **增加、删除或改名 Section**

            - 用户新增完整 Section、删除整个 Section，或修改现有 Section 标题并保存
            - 新 Section 写为 `ADDED`，删除的 Section 写为 `REMOVED`，标题修改写为旧 Section `REMOVED` 与新标题 Section `ADDED`

          - **混合支持与不支持编辑**

            - 用户同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
            - CLI 保存支持的修改，忽略其它修改
            - Neovim 在 status bar 提示被忽略的修改，成功刷新后显示 CLI 接受的目标内容

          - **保存无效目标**

            - CLI 拒绝写回并返回错误诊断
            - Neovim 保留用户的右侧草稿，左侧仍不可编辑

          Neovim SHALL 根据 CLI 退出码判断保存结果：退出码 0 且 stdout 为空时仍视为保存成功，并在现有 tab 刷新 accepted projection；stdout 有 ignoredChanges 时继续在 status bar 展示被忽略字段。非零退出码时 SHALL 读取 stderr 中的结构化诊断、呈现具体失败并保留未保存草稿。stdout 为空不得被当作 JSON 解码失败或保存失败。
        acceptanceCases: []
  element:optimization:
    declaration:
      identity: optimization
      kind: element
      parent: quality
      title: Optimization
      definition: Optimization 是 Quality 中保持目标语义与行为的实现改进活动，独立承载只读机会发现、授权组实施、局部验证和结果交付。它从独立基线 Review 后的干净上下文检查开始，协调者选择实施范围、后续投入和验证范围，Reviewer 评估累计保留改动。代码历史与恢复由 Git 承载，不由 Quality 复制。
    sections:
      - name: 读取完整优化依据
        body: |-
          Optimization SHALL 读取 Semantic Model、Change、当前代码、通过的基线 Review 及其 commit、Opt 委托范围、项目证据与既有 Opt opinions。后续委托基于累计改动后的实际状态，不能假定基线 Review 审查过这些改动；代码恢复依据从 Git history 取得，不依赖 Quality checkpoint。

          每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。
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
        body: |-
          选中的优化 SHALL 有可说明的实际收益、充分代码证据、目标语义与行为保持约束、相称的成本风险和可执行验证。Opt 与主 Agent 根据证据及委托约束判断价值，不要求固定收益等级或 CLI 门槛。用户给出的收益、范围、预算与停止条件 SHALL 遵守；没有新证据或实质进展的重复尝试 SHALL 停止，并在交付 Opt opinion 时记录处理结果。

          - **收益无法证明**：仅重排代码而无效果或收益依赖未知条件时，不声称已证明收益；获得适用证据后再判断是否实施。
        acceptanceCases: []
      - name: 语义变化形成新 Change
        body: |-
          改变 Expected Semantic Model 的建议 SHALL 形成新的 Change。

          - **建议会改变目标行为**

            - 候选方向不是行为保持优化
            - 它不在当前 Optimization 中实施
        acceptanceCases: []
      - name: 无需继续优化时完成
        body: |-
          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

          Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

          Opt opinion SHALL 按模式报告机会、实际保留结果、验证、失败或放弃事项及继续建议，不要求证明不存在更多机会。适用测试在实施过程中运行，Quality 不保存原始测试输出或判断其客观成功。
        acceptanceCases: []
      - name: 在独立审查基线后开始
        body: Optimization SHALL 在实现通过独立 full-change Review 后默认启动干净上下文的只读检查；协调者不以自己的无需优化判断替代这次独立发现。实施只在明确授权后开始。后续 Opt 可基于累计优化状态，不强制每批取得新基线 Review。实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。
        acceptanceCases: []
      - name: 委托内执行与局部验证
        body: |-
          inspection SHALL 独立只读评估当前实现，动态选择可读性、可维护性、认知与结构复杂度、性能、资源、健壮性、封装、类型安全、扩展性等适用维度，允许评估未列出的相关维度。返回具有具体代码证据的机会、预期收益、成本、风险和验证方法，或说明无需继续。结构信号本身不能证明修改价值，程序体积小不能作为无需维护质量评估的依据。

          implementation SHALL 仅实施获授权的一组相关改进并验证行为，保持目标语义和项目行为；可在组内连续修改、合并与局部验证后统一交付，不要求每个函数修改后交回。范围外机会只报告、不自行实施。既有发现和尝试是结合当前实现重新评估的证据，不是必须保留的结论；没有改动是合法结果，不为证明任务价值制造工作。

          实施前 SHALL 检查对应行为证据，行为覆盖缺失时按证据与测试质量指导先建立当前行为的可信证据；实施后运行局部验证，低风险不免除验证。协调者判断最终验证范围，自测不代替独立 Review。
        acceptanceCases: []
      - name: 按证据处理问题
        body: Opt SHALL 区分优化引入的问题、优化前已存在且被基线 Review 漏掉的当前 Change 正确性缺陷、无关历史问题及需求契约冲突。优化问题可依据 Git 中实际代码状态局部修正或撤销；基线缺陷的证据 SHALL 交给主 Agent 判断并安排修复，可继续委托 Opt 或由主 Agent 处理，修正必须形成不同 Git commit，并经针对问题及影响的独立 Review 后才能作为已处理。无关历史问题记录在 Opt opinion 并告知，不自动扩大范围；需求契约冲突交给主 Agent 澄清，需要用户决策时询问用户，不擅改目标语义。无法确认恢复可靠时停止并交回主 Agent，不以未解决状态完成。
        acceptanceCases: []
      - name: 按实际影响确定文件范围
        body: |-
          Opt SHALL 以当前 Change 目标和证据化影响为界，按需追踪调用、依赖及其他调用方，允许必要的实现/测试文件新增、删除或移动，不固定为原文件列表或一层依赖。

          - **公共辅助函数**：优化当前 Change 新增的查询逻辑需要调整其调用的公共辅助函数，可以纳入，但必须检查其他调用方；顺便重构另一套无关查询系统超出本次委托。
        acceptanceCases: []
  element:optimization-execution:
    declaration:
      identity: optimization-execution
      kind: element
      parent: quality
      title: Optimization Execution
      definition: Optimization Execution 是 Quality 的 Opt 检查、授权实施、交付与验证收口执行协议，独立承载基线、批次推进、Git 恢复及 Seal 衔接。它允许组内连续实施与局部验证，由协调者提交结果并安排累计独立审查；Quality 不保存执行进度或代码 checkpoint。报告内容由 Optimizer Findings 定义，机械关联由 Quality CLI Gate 定义。
    sections:
      - name: 最优性检验执行
        body: |-
          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。
        acceptanceCases: []
      - name: Checkpoint 与回滚
        body: |-
          优化前 SHALL 保存可恢复基线；Opt 按需保存中间状态，主 Agent 所需验证通过后保存最终 successful checkpoint；不强制每方向提交或 Review。优化引入的问题 SHALL 依据实际证据局部修正或撤销并验证，保留其他可靠优化，不因测试或 Review 失败固定整批回滚。合并后无法直接定位时 MAY 拆分、二分或采用更合适方法；各部分单测通过但组合失败时 SHALL 检查组合影响。无法确认局部恢复可靠时 SHALL 恢复到可确认基线；仍无法确认时停止并交回主 Agent，不以未解决状态完成。

          既有代码、commits/checkpoints、质量记录和历史 SHALL 保留。恢复不可靠时停止，不能将本来已有的当前 Change 缺陷当可选优化撤销后遗留。
        acceptanceCases: []
      - name: 优化结果持久化
        body: 开始修改前 SHALL 保存委托起点（范围、起始代码状态、基线 Review、恢复位置）；放弃已尝试优化时 SHALL 立即保存事项、原因与处理结果；交付、主动暂停或交回主 Agent 时 SHALL 保存进度、实际测试结果及遗留问题；完成时 SHALL 保存主 Agent 最终验证结论。其余进度按实际恢复和交接需要保存，例如工作较长、较大调整前或上下文将耗尽时，不要求每个小动作登记或每次保存 commit。
        acceptanceCases: []
      - name: 模型判断继续与停止
        body: Opt 与主 Agent SHALL 按收益、成本、风险、实际进展及明确委托约束判断继续、放弃或停止，无固定方向数量、失败次数或收益分级门槛。没有新证据或实质进展的重复尝试 SHALL 停止；已完成或放弃的尝试及处理结果在交付时写入 Opt opinion。是否继续 Opt 由主 Agent 决定，CLI 不选择下一项工作。
        acceptanceCases: []
      - name: 核对现场继续原委托
        body: |-
          中断后主 Agent SHALL 先确认旧 Opt 停止；原 Opt 或接手者读取原委托、最近进度和磁盘差异，检查未记录、未验证或证据过期的改动，再继续、修正或撤销。更换执行者不新建委托，主 Agent 主动新探索才建立新委托；意外中断不得假设退出前必有完整报告。

          - **A 已完成、B 未记录**：记录显示 A 已完成，磁盘另有改到一半的 B；接手者检查 B 后决定处理，不把 B 当完成，也不自动丢弃 A 和 B。无法辨明归属或恢复可靠时交回主 Agent。
          - **中断本身**：不固定整批回滚、再执行 Review 或重新发现全部候选，根据实际证据判断恢复和验证。
        acceptanceCases: []
      - name: 失败尝试与正确性缺陷分流
        body: |-
          Opt SHALL 区分优化引入的问题、优化前已存在且被基线 Review 漏掉的当前 Change 正确性缺陷、无关历史问题及需求契约冲突。优化问题可修正或撤销；基线缺陷的证据 SHALL 交给主 Agent 判断并安排修复，可继续委托 Opt 或由主 Agent 处理，确认缺陷解决并完成针对问题及影响的独立 Review 前不得收尾，不得把真实缺陷作为可放弃优化。无关历史问题记录并告知，不自动扩大范围；需求契约冲突交给主 Agent 澄清，需要用户决策时询问用户，不擅改目标语义。可修复缺陷不造成永久 unsafe 锁定或要求用户手工重启。

          可选优化无法修好时 MAY 放弃；Opt SHALL 撤销问题改动、保留可靠结果，并交付原因和恢复后的测试证据。放弃记录当时保存，最终告知用户，未完成优化不阻塞正确且满足验证要求的 Change。收尾汇报 SHALL 一并列出已报告但未实施的机会及其预期收益与不实施理由；未执行 Opt 时说明原因。
        acceptanceCases: []
      - name: 主 Agent 决定最终验证
        body: |-
          Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

          协调者 SHALL 判断适用测试范围、运行所需验证，处理已确认缺陷及针对其修复与影响的 incremental Review；Opt 局部验证不能替代独立审查。只有基线与适用后续 Review、真实 Opt 处置和 commit 关联均满足时才记录 Seal 的 canRun、testsExpectedToPass、testScope 与 assessment；CLI 不执行测试或评分自然语言依据。
        acceptanceCases: []
      - name: Git 管理优化代码状态与恢复
        body: 代码修改、提交历史与恢复 SHALL 由 Git 承载，Quality 不保存 baseline/intermediate/successful checkpoint、代码 manifest 或恢复位置。协调者 SHALL 核对并提交保留的交付结果；按恢复需要保存中间状态，不要求每个方向 commit。失败优化 SHALL 依据 Git 中的实际代码状态局部修正或撤销并验证，保留可靠工作；合并问题无法定位时 MAY 拆分或使用更合适方法。恢复无法确认时停止并交回主 Agent，不以未解决状态完成。
        acceptanceCases: []
      - name: 仅持久化已交付意见
        body: Quality SHALL 只持久化 Review opinions、Opt opinions/明确不做 Opt 的处置及当前 Seal，不保存 Opt 开始、进度、暂停、恢复或完整测试输出。Opt opinion SHALL 在完成交付时写入，并关联起始与结果 commit；被中断且未交付的 Opt 不视为已完成 opinion。后续恢复依据 Git history 与工作区状态，由主 Agent 负责编排。
        acceptanceCases: []
      - name: 中断后依据 Git 继续
        body: Opt 中断后，主 Agent SHALL 先确认旧写入者及 pending writes 已停止，再检查 Git history、工作区差异和现存文件；不得将未交付状态推断为完整 Opt opinion。记录与磁盘存在差异时，依据 Git 证据检查、继续、修正或撤销，保留可信工作；归属或恢复可靠性不明时停止并交回主 Agent。
        acceptanceCases: []
  element:optimizer:
    declaration:
      identity: optimizer
      kind: element
      parent: internal-agents
      title: Optimizer
      definition: Optimizer 是受协调 Agent 委托、独立读取证据并评估或实施行为保持改进的 Internal Agent。它以 inspection 承担只读机会检查，以 implementation 承担授权组内修改与局部验证，交付发现、保留结果、证据与限制。提交结果、后续投入、独立 Review 编排和 Change 收尾由协调者负责；它不替代 Reviewer 或决定目标语义。
    sections:
      - name: 独立取得 Optimization 依据
        body: Optimizer SHALL 独立读取 Semantic Model、Change、当前代码、已通过的基线 Review 及其 commit、委托范围、项目证据和既有 Opt opinions。新探索使用 fresh context；恢复时主 Agent 确认旧写入者已停止后，由原 Opt 或接手者检查 Git history 与当前状态。Optimizer 不把主 Agent 的实现判断当作事实，也不依赖 Quality checkpoint。
        acceptanceCases: []
      - name: 交付结构化 Optimization 结论
        body: |-
          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

          inspection SHALL 报告机会、依据与预期收益、成本、风险、验证方案或停止依据；implementation 报告实际保留改动、收益及影响、行为保持依据、实际验证结果和证据位置、放弃与撤销原因、遗留问题及后续建议。每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

          CLI 分配意见写入 revision；交付不代表 Change 完成，协调者负责后续投入及必需独立 Review。
        acceptanceCases: []
      - name: 在委托范围内修改并测试
        body: |-
          inspection SHALL 独立只读评估当前实现，动态选择可读性、可维护性、认知与结构复杂度、性能、资源、健壮性、封装、类型安全、扩展性等适用维度，允许评估未列出的相关维度。返回具有具体代码证据的机会、预期收益、成本、风险和验证方法，或说明无需继续。结构信号本身不能证明修改价值，程序体积小不能作为无需维护质量评估的依据。

          implementation SHALL 仅实施获授权的一组相关改进并验证行为，保持目标语义和项目行为；可在组内连续修改、合并与局部验证后统一交付，不要求每个函数修改后交回。范围外机会只报告、不自行实施。既有发现和尝试是结合当前实现重新评估的证据，不是必须保留的结论；没有改动是合法结果，不为证明任务价值制造工作。

          实施模式 SHALL 先检查现有行为证据；行为覆盖缺失时，在改实现前按证据与测试质量指导建立当前行为的可信证据，再修改实现，运行相关局部测试并如实报告。按影响追踪依赖、检查并验证公共调用方与组合行为，可新增、删除或移动必要实现与测试；不自行扩大授权范围。
        acceptanceCases: []
      - name: 保存进展并可靠恢复
        body: Git SHALL 承载协调者核对并提交的优化结果与恢复历史；Quality 不保存委托开始、暂停、进度或中间恢复位置。已交付 Opt opinion SHALL 关联起始 `baseCommit` 与交付 `resultCommit`。中断工作没有完成 opinion，主 Agent SHALL 在确认旧写入者停止后依据 Git history、working-tree status 和当前代码决定继续、修正或撤销；不得把未提交或未交付改动认定为已交付 Opt opinion。恢复不可靠时停止并交回主 Agent。
        acceptanceCases: []
      - name: 负责问题分流与取舍
        body: Opt SHALL 区分优化引入的问题、优化前已存在且被基线 Review 漏掉的当前 Change 正确性缺陷、无关历史问题及需求契约冲突。优化问题可修正或撤销并在 Opt opinion 中如实记录；基线缺陷的证据 SHALL 交给主 Agent 判断并安排修复，修正形成不同 Git commit 后须通过针对问题及影响的独立 Review。无关历史问题记录并告知，不自动扩大范围；需求契约冲突交给主 Agent 澄清，需要用户决策时询问用户，不擅改目标语义。恢复失败时按 Git 状态报告不确定性，不以未解决状态完成。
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
      definition: Post-propose Validation 定义 Propose 收尾的一致性验证门禁：先执行计划一致性复核，对照 change-local Contracts、design.md 与 Semantic Delta 检测 tasks.md 的语义矛盾，发现矛盾时自行修正制品，仅当矛盾反映与用户意图或已确认决策不对齐时呈现给用户裁决；随后在最终制品上执行确定性校验作为收尾门禁，对完整 change 执行联合验证、生效差异审阅与任务结构校验，由确定性操作承担，报错阻塞 Apply 就绪声明，最多修复一轮、复检一次，警告只披露。
    sections:
      - name: 计划一致性复核
        body: |-
          Post-propose Validation SHALL 在确定性校验前将 change-local Contracts、`proposal.md`、`design.md`、Semantic Delta 与 `tasks.md` 联合对照 Explore 及 Propose 内的用户确认；不得仅以制品互相一致代替来源忠实性。复核 SHALL 检查修订决定在目标态中的每一处出现，包括 Delta 未改动的 Contract 文字；只有 Plan 保留准确的历史描述。已确认来源能确定修正方式时 SHALL 自行修正；属于共享决策分级中的用户裁决时 SHALL 呈现全部发现，一次请求一个决策并等待确认。既定范围内细节 MAY 在完成时披露，但不得借此大量扩写设计。新确认的行为及推导补充的可观察保证 SHALL 贯穿 Delta 与 Plan，不只藏于 design 或 tasks。复核 SHALL 确认 design.md 写明关键路径保证及各自的验证方式，缺失时补写。

          复核 SHALL 检查两段覆盖：已采纳且适用的记录内容到目标语义，以及需实施的目标语义到 `tasks.md` 的目标归属。第一段 SHALL 按性质、决策状态与适用性筛选规范内容，逐项定位条件、数值、例子、反例、时序与例外的目标位置及摘录，并经 `xirang record coverage` 记录；影响目标的 pending 决策先解决，excluded 与 informative 不强造 Contract。第二段 SHALL 检查本 Change Semantic Delta 中需要实现的每个 Section 都由交付它的目标引用，且每条 Verify 与所引 Contract 一致，不比它更窄、更宽或与之矛盾；不逐项假设单个结果出错再要求 Verify 单独判出，也不提前要求文件、命令、测试动作或逐项 executable Check。确定性校验报出未被引用的 Delta Section 或被移除 Element 时，SHALL 视为 tasks 覆盖缺口：按 tasks 的写作要求补齐引用，或在审阅中向用户说明该 Section 为何无需实现。引用存在不证明归属正确或 Verify 一致；双方共同遗漏的确认细节仍阻塞完成。缺失行为先补 Contract，再调整 Plan；未决意图交由用户裁决。

          - **检测到矛盾时自行修正**
            - 任务目标或 Verify 与 change-local 目标语义冲突，或比所引 Contract 更窄、更宽
            - 来源能确定修正方式时 SHALL 修正后继续复核，否则询问用户

          - **矛盾反映用户意图不对齐**
            - 已确认来源不足以裁决
            - SHALL 呈现发现并等待用户决定，不自行新增目标行为

          - **复核干净时无声继续**
            - 未发现矛盾或覆盖缺口
            - SHALL 进入确定性校验，不要求用户确认每一个制品

          - **复核由 Propose 完成**
            - Apply 启动实施
            - Apply SHALL NOT 重新执行 Formation 的计划一致性复核

          - **引用落在不交付该 Section 的目标上**
            - Section 被引用，但引用它的目标并不交付该 Section
            - SHALL 改由交付它的目标引用，不能以引用存在宣称已覆盖

          - **目标到任务存在遗漏**
            - 需要实现的 Section 没有交付它的目标
            - SHALL 新增或调整目标并引用该 Section，不在任务内另造规范语义

          - **未被引用的 Delta Section**
            - 确定性校验报出某个 MODIFIED Section 未被任何目标引用
            - 该 Section 需要实现时，SHALL 由交付它的目标引用，没有这样的目标时新增目标；只澄清措辞时，SHALL 在审阅中说明无需实现的原因
        acceptanceCases: []
      - name: 完整机制自查
        body: |-
          Propose SHALL 在保证边界内用适用的边界或竞争事件序列检验机制、不变量、时序及验收结果，具体推演初始状态、事件顺序与预期结果，并检查实现方案能否落实这些结果；只列出场景名称不构成机制检查。发现问题时 SHALL 区分表达或推导错误与缺失决策。前者依据已确认设计修正，后者先向用户询问；结构合法与引用有效不能证明机制正确。

          SHALL 对支撑实施方案达成验收结果的关键假设应用方案评估要求：复用仍适用的证据，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，独立判断方案是否可行及能否在约束下达成预期结果，并向用户表达判断和关键理由。用户确认不自动成为可行性证据；方案失败本身不证明意图理解错误或目标不可实现。先定位事实判断、方案或意图理解中的问题，不能因自身方案失败就要求用户重述已清楚的意图。

          - **已采纳路线遇到反证**：来源已确认路线，但项目证据否定关键假设时，指出实际问题并按缺口处理规则修订或返回 Explore，不据确认宣称可行。
          - **推演中的方案失败**：先复核方案及假设；只有证据暴露意图歧义或约束冲突时才请求对应裁决，不能把一个方案不成立等同目标不可能实现。
        acceptanceCases: []
      - name: 收尾确定性校验门禁
        body: |-
          Post-propose Validation SHALL 在计划一致性复核与用户裁决后的最终制品上执行确定性校验作为收尾门禁：对完整 change 执行联合验证、生效差异审阅与任务结构校验，由确定性操作承担；报错阻塞 Apply 就绪声明，最多修复一轮、复检一次，警告本身不阻塞。格式修复 SHALL 仅重述已有承诺，不得为了满足校验器而新增限制或行为；修复后 SHALL 重新核对受影响的语义结论。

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
  element:project-config-loading:
    declaration:
      identity: project-config-loading
      kind: capability-specification
      parent: project-config-management
      title: 项目配置
      definition: 项目配置是单个息壤项目的配置读取与使用契约。它独立承载项目配置文件选择、字段校验、安全回退、有效值与默认值、语言和规则作用域、引用解析及版本元数据，为 CLI、运行时和 Agent 提供一致的项目配置；用户意图授权与实际规则执行由对应 Agent 和操作承担。
    sections:
      - name: Scope and Non-goals
        body: 项目配置 SHALL 承担单个项目配置的文件选择、字段校验、归一化、默认值、引用解析和消费作用域，为 CLI、运行时与 Agent 提供一致数据。普通读取不修改文件；配置整体诊断、版本迁移、用户授权和实际执行由对应能力承担。
        acceptanceCases: []
      - name: Business Logic
        body: |-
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
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          字段解析 SHALL 保留其他合法值，并将可定位诊断交付 stderr；check 对相同非法输入按其错误规则处理。

          | 条件 | 普通读取结果 |
          |---|---|
          | 文件不存在 | 空读取/安全默认，不创建 |
          | YAML 无法解析 | 警告并安全回退，不修复 |
          | schema 为数字或空串，context/语言为错误类型 | 警告并省略对应字段；schema 缺失在解析层不告警 |
          | context 大于 50KB | 报实际大小与限值并省略；恰好 50KB 接受 |
          | 某制品 rules 不是数组 | 告警该项，保留其他制品规则 |
          | rules 数组含非字符串或空字符串 | 告警并只保留有效非空字符串 |
          | 未知 artifact ID | 对每项告警，不阻断其他合法规则；显式 --artifact 参数非法则拒绝查询 |
          | decomposition 或 reach 非字符串、空串，或项目根相对路径含反斜杠或 .. 穿越 | 告警并省略，不回退默认文件；其他字段可用 |
          | git 路径为绝对路径、.. 上溯、反斜杠或非字符串 | 告警并省略该覆盖，采用内置模板路由 |
          | merge.strategy 非法或 branch.deleteAfterArchive 非布尔 | 分别告警并回退 no-ff 或 false |
          | definitionDepth 负数或非整数 | 告警并回退 2；其他合法字段可用 |
          | configVersion 缺失或非法 | 不伪造版本，不阻断其他合法字段；迁移另行拒绝 |
          | context 查询失败 | 报告失败，不声称已加载，也不阻断获取诊断或编辑指导 |

          加载 SHALL 忽略 profile、workflows、delivery、propose、optimization 及其子项；前三者给出可操作警告，propose 静默忽略。git.autoCommit、git.archive.commitMessage.convention、git.merge.commitMessage.convention 告警并省略；git.merge.messageFrom 不进入有效值。普通读取不改写磁盘，check 对明确忽略名单逐项警告并建议删除，仅有此类问题且其他配置合法时退出 0。

          stageRules SHALL 沿用字段独立校验：非映射值告警并省略该字段；未知阶段键逐项告警并省略，其他合法阶段保留；某阶段非数组则告警并省略该项，数组内非字符串或空字符串告警并过滤。空数组合法且无附加义务。config check 将未知键或非法值按既有错误规则退出 1；不修改配置。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 独立解析字段与规则
            body: schema 为 semantic-model、context 为 123、rules.semantic-delta 为 ["Valid"]：返回 schema 和 semantic-delta 规则并对 context 告警。rules.proposal 为 "not an array" 时不影响 semantic-delta；为 ["Valid rule",123,""] 时仅保留 Valid rule。
          - name: 语言优先与规范标记
            body: "proseLanguage: 中文 与 docLanguage: zh-CN 同时存在时使用中文；仅 docLanguage: zh-CN 时有效语言为 zh-CN。中文 prose 可写“生成 artifact 的 workflow 调用 propose”；普通英文说明不符合覆盖，canonical 标记及四个业务规格标题不翻译。"
          - name: Context 大小与原文
            body: 1KB 及恰好 50KB 的 context 均保留；51KB 被省略并报告大小/限值。包含 Markdown、URL、<、>、&、引号及多行内容时，JSON 解码后内容相同。
          - name: 背景复用与自行修改
            body: common 后进入 Explore 取得 context；切换 Apply 且背景未变、仍可用时复用，并按需读取隔离配置。Agent 修改 context 后重新查询新值；外部修改不触发自动刷新。
          - name: 规则匹配与附加性
            body: proposal 有 Rule 1、Rule 2 时，proposal 查询完整保留两条，design 查询不接收它们。proposal 规则要求 rollback plan 时，与内置要求同时执行，不改变 design；无匹配规则返回空 rules。
          - name: 默认值与用户值
            body: 新配置含 configVersion 2、decomposition .xirang/references/model/decomposition.md、definitionDepth 2、apply.defaultIsolation ask 和 Git 默认值。已有隔离值 worktree、自定义 decomposition 及注释时，适用迁移保留它们，不恢复缺失配置文件。
          - name: 分解路径解析
            body: decomposition 为 .pi/skills/xirang-project-decomposition/SKILL.md 时原样保留项目根相对路径；为 /opt/methods/c4.md 或 C:\methods\c4.md 时按绝对路径保留；为 c4 时按项目根相对路径 c4 解析，不再映射到 .xirang/references/c4.md。
          - name: 非法分解路径
            body: decomposition 为含 .. 穿越的项目根相对路径时告警并省略，不隐式注入默认文件；缺失字段则使用默认文件；reach 缺失时使用 .xirang/references/quality/reach.md。
          - name: Git 混合默认与非法值
            body: '只配置 merge.strategy: ff-only 时保留 ff-only，分支保留值为 false，commitMessage 无覆盖。rebase 或字符串 "true" 分别回退 no-ff、false；非法模板路径被省略。'
          - name: 可读与损坏配置的校验边界
            body: '配置可读、`configVersion: "1"` 且 decomposition 指向不存在的 `xirang-semantic-refinement.md` 时，config check 报告版本无效和 `CONFIG_REFERENCE_UNREADABLE`。相同旧值出现在无法解析或转换的 YAML 中时（包括根层显式值、别名和合并源），config check 只报告 `CONFIG_UNREADABLE`，不返回有效配置，不改动原始字节。'
          - name: 集合键转换提示与有效诊断
            body: "`optimization` 下的复合键 `? [a, b]` 可成功转换，独立的 decomposition 引用缺失时，`config project` 保留有效字段，`config check` 报告退役字段和 `CONFIG_REFERENCE_UNREADABLE`；两者均不发出集合键转换提示。"
          - name: 版本与忽略输入
            body: 'configVersion: 1 保留真实整数；字符串 "1"、0 或缺失不变成 1。optimization 输入不进入有效值，仅有此问题时 check 警告并退出 0，文件不变。'
          - name: 阶段规则隔离与交接
            body: stageRules.explore 为 ["每次只讨论一个问题"]，stageRules.apply 为 ["优先遵循本项目实现边界"]：Explore 仅取得前者，Apply 仅取得后者；Explore 中已确认的设计可交接，Explore 的执行规则不继续约束 Apply，内部 Optimizer 不自动继承 Apply 规则。
          - name: 空规则及非法阶段
            body: stageRules.explore 为 [] 时沿用内置指导；stageRules.planner 为 ["自动规划"] 是未知键，普通读取告警并省略、check 退出 1；合法 apply 规则仍保留；stageRules.optimizer 为 ["保留回归测试"] 合法，只由 Optimizer 读取。数组 ["保留原文",123,""] 仅保留第一项并报告无效成员。
  element:project-config-management:
    declaration:
      identity: project-config-management
      kind: capability-specification
      parent: project-tooling-configuration
      title: 配置管理
      definition: 配置管理是息壤对项目配置和全局工具配置的统一管理能力。它按作用域区分两类配置，提供发现、读取、校验、有效值与默认值，并管理项目配置的有界版本演进；项目内的开发要求由项目配置表达，全局配置保存工具级设置，Agent 承担用户授权判断与语义执行。
    sections:
      - name: Scope and Non-goals
        body: 配置管理 SHALL 管理项目开发要求与全局工具设置的独立作用域，提供配置发现、有效值、校验和项目配置版本演进。AGENTS.md 承载普遍约定，项目配置承载可解析操作策略和有明确消费范围的要求；项目偏好仅在当前项目持久化，不提供跨项目个人偏好或平行通用提示词系统。用户授权判断及自然语言要求的实际执行由 Agent 承担。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          配置管理 SHALL 联合提供作用域隔离、共享有效值与可靠版本演进，使配置入口、说明和实际行为一致。

          #### 配置作用域与统一定义

          系统 SHALL 以当前项目 `.xirang/config.yaml` 或 `.yml` 保存项目配置，以平台用户配置目录保存全局工具设置，不把全局工具设置自动迁移为项目偏好。项目偏好使用受支持的对应字段。字段说明、合法取值、默认值、CLI 文档和 YAML 注释示例 SHALL 来自一致的配置定义；可选项以注释示例介绍，不为展示而启用。

          用户 SHALL 能从 setup 完成提示、顶层 help、config 说明及 YAML 文件发现配置能力。config 展示可配置内容，config project 返回当前有效值，config check 解释可用性、来源、忽略/回退项、作用阶段/制品/操作及修正建议；说明可使用英文。用户可直接编辑或委托 Agent 修改配置。

          #### 有效读取与检查

          普通读取 SHALL 选择 `.yaml`，仅在其不存在时回退 `.yml`；同时存在时不合并。合法字段经共享归一化供 CLI、运行时与工作流消费，非法字段给出诊断并采用相应回退，不丢弃其他合法字段。每次 CLI 查询反映当前磁盘内容。全局读取按默认值合并有效设置，保留普通未知字段。

          只读 check SHALL 支持详细文本及 JSON，聚合所有可继续检查的独立问题，返回真实有效值、显式/默认来源和对应作用域；它不证明 Agent 已执行自然语言规则。`rules.tasks` 仅约束 tasks.md 编写。检查说明采用的文件位置，同时存在的 `.yml` 须标明未采用。Windows、macOS、Linux 的定位和判断语义一致。

          #### 配置生命周期与版本演进

          只有 setup SHALL 创建项目配置。项目配置使用与软件发布号及工作流 schema 独立的整数 configVersion，基线为 1，由 setup/update 管理。update 只演进已有、可解析且版本合法的配置。CLI SHALL 保留最近 10 次迁移操作，容量按操作数计，不按发布次数或含当前版本的配置版本数计。

          update SHALL 在执行前验证完整所需迁移链。全部步骤和最终校验成功后，一次原子写回内容与新版本；按明确字段和受管说明清单补必要结构/说明及清理陈旧内容，报告实际修改，保留仍适用用户值、注释与排版，不按模式猜测所有权。已是目标版本时不重复迁移，重复 update 不重复插入、清理或报告。

          超窗口须给出项目当前版本、目标版本及 CLI 最低支持起始版本，用户先安装合适旧 CLI 完成前段迁移，再用最新版继续；跨多个窗口可重复分段迁移。CLI 不自动安装或运行旧 CLI，不跳过缺失步骤。

          项目 SHALL 以 context 表达共同背景、rules 表达制品附加要求、stageRules 表达 explore/propose/apply/archive/build/snack 对应阶段及 reviewer/optimizer/experimenter 内部角色的附加指导。阶段与内部角色仅加载自身规则，阶段离开后不继续作为后续阶段规则；未配置或为空无附加要求，内部角色不继承阶段规则。项目可通过 reach 选择保证边界指导文件，整份替换默认文件；审查协议不可配置。说明、有效查询与检查保持同一字段和作用域定义，用户确认的设计决定可正常交接。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          系统 SHALL 按下列条件交付诊断与结果，不以默认值冒充已验证配置。

          | 条件 | 结果 |
          |---|---|
          | 项目配置缺失、不可读或 YAML 损坏 | 普通读取安全回退；check 定位原因并退出 1；查询、check、update 不创建、恢复或修理文件，由用户或委托 Agent 处理 |
          | 未初始化、未知嵌套字段、未知制品规则名、非法值或引用不可用 | check 给出原因与修正建议、说明存在的回退，退出 1；其余可检查部分继续 |
          | 输入属于明确忽略名单 | 项目/全局读取忽略 profile、workflows、delivery、propose、optimization 及子项；普通读取不写磁盘，前三者给出可操作警告，propose 静默忽略；check 逐项警告并建议删除，仅有此类问题时退出 0 |
          | 可选字段缺失 | 展示默认行为或无附加要求，无错误时退出 0 |
          | configVersion 缺失、非整数或小于 1 | 拒绝迁移，原文件不变，不猜测版本或自动填 1 |
          | 项目版本高于 CLI 目标 | 原文件不变，不降级或删除较新字段，提示使用支持该版本的新 CLI |
          | 所需链不完整或超窗口 | 原文件不变，不先执行可用部分，报告版本范围及旧 CLI 中转方式 |
          | 任一步、最终校验或写入失败 | 原内容与原版本保持完整，不保留部分结果 |
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 发现并使用项目配置
            body: setup 后，提示含配置路径及 config、config project、config check 三个入口；YAML 有字段说明与可选注释示例，rules.tasks 的作用限于 tasks.md。
          - name: 完整的十次迁移
            body: 目标 15，CLI 保留 5→6 至 14→15 共 10 次迁移。项目版本 5 的全部步骤及校验成功后，内容与版本一次提交为 15。
          - name: 超窗口不部分迁移
            body: 同一目标和窗口下，项目版本 3 保持原样；诊断含当前 3、目标 15、最低起始 5，并提示旧 CLI 中转。版本 15 不重复迁移。
          - name: 迁移失败保持原文件
            body: 合法配置迁移第二步失败或最终校验失败：内容及 configVersion 与迁移前一致，不出现半迁移状态。
          - name: 严格检查与普通读取
            body: 未知嵌套字段与合法语言配置同时存在：普通读取仍返回合法语言；check 报具体未知字段并退出 1，文件不变。仅有 optimization 输入问题时退出 0 并警告。
          - name: 缺失与双扩展名
            body: 配置缺失时 check 说明位置并退出 1，update 不重建；两种扩展名同时存在时只使用 .yaml 并列出 .yml 未采用。
          - name: 阶段与制品要求分离
            body: 只为 stageRules.explore 配置讨论方法时，Explore 使用它，Propose/Apply 不作为自己的阶段规则执行；rules.design 继续仅约束 design 制品，check 说明两种作用域。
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

          只有 setup SHALL 创建项目配置；update 对已有合法版本配置先验证完整链，仅保留最近 10 次迁移操作，全部成功后原子写回内容与版本。按明确清单补说明/结构、清理陈旧内容并报告，保护仍适用用户值、注释和排版，重复执行不重复修改。

          公共、阶段与内部角色工作面 SHALL 支持独立的 stageRules，覆盖 explore、propose、apply、archive、build、snack 六个阶段与 reviewer、optimizer、experimenter 三个内部角色；各阶段与内部角色仅读取自身附加指导，与共同 context、制品 rules 分离。未配置或为空采用内置指导，内部角色不继承阶段规则；规则不自动形成模型内容，已确认设计正常交接。配置说明、查询、校验和生成面保持一致。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          配置缺失/损坏时 SHALL 由用户或委托 Agent 处理，查询/check/update 不恢复。版本缺失、非法、较新、链不完整或执行失败时原文件不变，不猜测或填 1；超窗口报告当前/目标/最低起始版本并提示旧 CLI 中转，不自动安装或跳步骤。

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
          - name: 版本演进与内容保护
            body: 已有合法版本配置升级成功后原子提交内容/版本，用户方法、注释、排版保留；缺链或步骤失败不改变原文件。
          - name: 跨平台受管交付
            body: Windows、macOS、Linux 同步后，语义写作/Design Record/default refinement 引用指向可读同版本指导，用户文件不被覆盖。
          - name: 阶段指导贯通
            body: 项目只配置 stageRules.explore，setup/update 生成的 Explore 入口读取该项；Apply 入口读取自己的阶段项，不沿用 Explore 规则，配置查询与 check 显示正确作用域。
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
          息壤 SHALL 让用户表达项目行为、架构意图、所有权、边界与语义协作，构成 Agent 可在不发明重大决策的前提下编译的模型。

          - **Agent 编译一个 Change**
            - Agent 探索、提议、实现、验证、同步或归档一个 Change
            - 它 SHALL 将模型分区与 Element Contracts 视为同一个 Xirang Semantic Model 的组成来源
            - SHALL 只把实现代码用作当前证据
        acceptanceCases: []
      - name: 保持稳定成功标准
        body: |-
          息壤 SHALL 提供确定的 CLI 入口与生成的 Agent 工作流表面，在正常交付路径上经形成、实现与 Quality 后，以一次归档应用通过校验的 Delta 并封存 Change。显式 quick 只免 Seal；放弃留档不应用 Delta，也不表示完成验证。CLI 的旧版本用法不保证在新版本中继续可用，允许用户与 Agent 协作完成升级适配。

          - **Change 达到稳态**
            - 一个 Change 完成
            - 其外部可观察行为 SHALL 由 Element-owned Contracts 表达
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
  element:propose:
    declaration:
      identity: propose
      kind: element
      parent: intent-first-path
      title: Propose
      definition: Propose 是 Intent-first Path 的收成阶段。它承接 Explore 形成的 Design Summary，以及存在时的已确认设计记录，按 Design Record 的写作规则将规范性确认内容（含用户确认的例子、数值、时序与例外）编译为完整 Semantic Delta，并以 Change Plan 解释意图、决策与实现路径。它在开始处理目标 Change 时绑定适用记录，每次更新 Change 后完成记录到目标语义的原子细节覆盖检查并经 CLI 记录，并完成目标语义到任务的覆盖复核与必要审查，使 Change 可进入实现；它不实现项目、不更新正式模型，也不关闭 Change。
    sections:
      - name: 复用已确认 Design Summary
        body: |-
          Propose SHALL 承接并复用 Explore 形成的已确认 Design Summary，以完整文档化为主要职责，不静默重做设计。 存在确认记录时 SHALL 核对 Summary 所依赖的记录版本；受影响内容变化或冲突未决时，先调和和重新确认，不能直接沿用旧 Summary。

          - **Design Summary 已存在**

            - Propose 接收完整 Summary
            - Agent 忠实编译已确认决策
        acceptanceCases: []
      - name: 补足最低语义就绪条件
        body: |-
          缺少有效 Design Summary 时，Propose SHALL 通过项目证据与针对性提问主动建立对问题、期望结果、约束、影响范围、方案及验证方式的理解，不把用户提供的路线当成完整意图。SHALL 解决影响目标的重大缺口，包括 Definition、Contract 与结构范围上的未决 Semantic Delta 决策；已明确内容直接复用，不使用固定问卷。

          - **用户直接进入 Propose**：对话中没有完整 Summary，用户只说“加一个缓存。”时，先理解要解决的问题及路线是否为明确约束，再判断语义就绪，不直接猜定目标。
        acceptanceCases: []
      - name: 查缺补漏与决策确认
        body: |-
          Propose SHALL 思考并与用户交互，组织实际 Change 草稿，提出想法并讨论成文时发现的问题。

          Propose SHALL 复用已确认决定及仍适用的证据，在推荐方案或认定方案就绪前，独立判断方案是否可行、能否在约束下达成预期结果。SHALL 主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，并向用户表达自己的判断和关键理由。MAY 依据已确认意图和建模规则自主完成局部模型组织，并处理既定范围和方案内的细枝末节、案例组织与表达或推导修正；不得以合理补充为名自主大量扩写或替用户形成实质设计。补出的分支、默认值、错误结果及限制 SHALL 对照确认来源，不能静默改变承诺。

          成文中发现的待决事项 SHALL 按共享决策分级处理。改变用户已确认的意图或结构决定，或推导与查证都无法确定的选择，属于用户裁决：按共享问法说明后一次一问等待确认。能从用户已表达的内容、已确认约束或常见做法明确推出的默认值由 Agent 自定，附依据呈现且不标为用户确认；已确认设计能确定答案的写作错误由 Agent 修正，不请用户修正。项目证据能得出的事实先查证。小范围内容或方案调整可在 Propose 内讨论确认并继续，不因任何设计讨论或记录修订都切回 Explore。需要设计实验重新判断可行性、重选方向或大幅重做设计时，SHALL 告知用户需返回 Explore，经用户同意后返回 Explore 完成实验与设计调整，再继续 Propose。

          用户说“细枝末节的内容点的话，我觉得可以放权”时，Agent 可处理局部细节，但不能自行写很多实质内容；允许交互不等于无需确认。直接要求 Propose、不追问或 override 就绪建议都不提供缺失决策，无法确认时报告阻碍。

          - **局部组织存在多个合理方案**：方案均符合确认意图与框架约束，差异不构成实质权衡；Agent 比较后作出有依据的组织选择并提交审阅，不因答案不唯一或新增/重组层级自动暂停。
          - **变更取消职责**：移除某个 Element 同时意味着取消已确认承诺；Agent 在编写依赖该决定的目标内容前询问用户，不能以结构精简代替授权。
        acceptanceCases: []
      - name: 编写完整 Semantic Delta
        body: |-
          Propose SHALL 以 Semantic Delta 表达 Change 的完整目标语义。

          - **目标设计已明确**

            - Agent 编译目标状态
            - Delta 完整表达新增、修改或移除的语义

          首个 Change 的语义基准为空时，Propose SHALL 以空基准编译全部目标单元，建模时包含项目选定的 Kind、唯一根以及目标所需的其他单元。修改或移除已有 Section 时核对其 Formal 原文；新增 Element 或 Section 的目标来自已确认设计，不要求从 Formal 读到尚不存在的对象。只读审阅不写入正式模型；不得用空基准替代损坏的已有模型。
        acceptanceCases: []
      - name: 编写完整 Change Plan
        body: |-
          Propose SHALL 以 Change Plan 分别解释意图与范围、关键方案决策、待完成目标及验证方向，而不以任务重新定义目标语义。`proposal.md` SHALL 表达动机、范围和语义来源影响；`design.md` SHALL 表达关键决策、理由和取舍，可保留用户确认的技术落点；`tasks.md` SHALL 用于与用户对齐实施目标和应验证的行为、边界及可观察结果。Propose SHALL NOT 预先猜测具体待修改的代码或测试文件、执行命令与一般技术实施顺序；用户明确要求的次序 SHALL 保留在 Plan 中。

          - **Change 需要审查与执行**
            - Agent 形成 Plan
            - Plan 提供职责清晰且不重复维护目标语义的三份文档
        acceptanceCases: []
      - name: 完成 Formation 审查与确认
        body: |-
          Propose SHALL 默认连续编写完整 Change 后集中交用户审阅，用户明确要求交互推进时才 SHALL 按一项机制及其目标、验证方向分段展示实际草稿，听取反馈并继续；不按制品、Element 数量或写作依赖机械设置审阅轮次。无论模式，遇到影响当前目标的重大缺口 SHALL 先说明选项与理由、等待用户裁决；批量模式不授予猜测决策的权力。普通 Change SHALL NOT 设置用户接受整份 Change 的单独动作；用户审阅与反馈修订 Change，是否开始实现由用户的实施请求与 Apply 入口依据决定。用户已点名或已同意包含 Apply 的阶段计划时，该计划即构成实施请求：Propose 形成完整 Change 后呈现 Change 摘要即进入 Apply，不再停下等待集中审阅，用户可随时叫停；该摘要仍按审阅披露规则说明 Propose 自行补充的内容及其依据和制品位置，以及影响用户判断的警告、证据缺口与覆盖例外，这些说明不阻塞进入 Apply；影响当前目标、需要用户裁决的缺口仍先停下等待。

          Formation 内 SHALL 对照确认来源检查完整机制、制品一致性和适用边界/竞争序列，不以制品互相一致或 CLI 通过代替语义判断。新确认的决策及允许自主处理的可观察细节 SHALL 贯穿 Delta 与 Plan；推导内容不得写回为用户确认。影响当前目标的未决问题阻塞完成。

          - **默认批量**
            - 用户未要求分段交互
            - Propose SHALL 在决策齐备时形成完整 Change 再集中审阅

          - **用户要求交互**
            - 用户明确希望边写边审
            - Propose SHALL 按机制展示包含对应目标与验证方向的实际草稿，反馈后再推进

          - **用户审阅后直接要求实施**
            - 用户看过修订版本后说“开始实现”
            - Propose 不再追问是否接受整份 Change；进入 Apply 由其入口核对决定

          - **阶段计划已同意**
            - 用户在 Explore 中说“实施”，并同意经过 Propose 与 Apply
            - Propose 形成完整 Change 后呈现 Change 摘要，其中指出自行补充及其依据和位置与非阻塞警告，告知进入 Apply 并继续；成文中发现会扩大范围的缺口时仍停下询问

          Propose SHALL 检查支持实现预期结果的证据及关键假设；用户确认本身不证明可行性，方案失败本身不证明意图理解错误或目标不可实现。SHALL 区分事实判断、方案缺陷与意图理解缺口，按已确认依据修正可确定的错误，重大方案调整或目标与约束冲突按决策确认规则处理。

          草稿审阅 SHALL 呈现全部结构变化及其理由和语义影响，区分语义保留的组织调整与真正改变或移除承诺；用户确认不替代 Agent 对结构合理性和目标表达完整性的判断。该审阅不以逐 Element、逐层或逐 Section 审批为固定流程。
        acceptanceCases: []
      - name: 不实现项目
        body: |-
          Propose SHALL NOT 实现项目。

          - **Change 已完整形成**

            - Propose 到达出口
            - 项目实现仍由后续 Apply 落实
        acceptanceCases: []
      - name: 不更新或关闭 Change 状态
        body: |-
          Propose SHALL NOT 将 Semantic Delta 同步到 Semantic Model，也 SHALL NOT 关闭 Change。

          - **Delta 校验通过**

            - 完整 Change 可进入 Change Implementation
            - 正式模型与活动 Change 状态保持未收束
        acceptanceCases: []
      - name: 遵循共享 Contract 语义
        body: |-
          Propose SHALL 按共享 Element Contract、Section 与 Acceptance Case 语义编写 Contract Delta，并以 Section 的独立演进边界确定 Entries。

          - **编写多个 Section 义务**

            - 已确认设计包含可独立变化的规范承诺
            - Propose 将其表达为独立 Section Entries，并仅以 Acceptance Cases 具体化各自宿主 Section

          Propose SHALL 在完整目标模型上下文中联合审视受影响 Elements 的 Declaration、Contract 与关系，并按共享写作规则调整表达。影响范围包含承接或细化原有语义的 Elements，不限于新增或删除的节点；不因此改写无关内容。
        acceptanceCases: []
      - name: 编写完整 Definition 目标态
        body: |-
          Propose SHALL 为每个 ADDED 或 MODIFIED Element Declaration 编写完整目标态 Definition，SHALL NOT 以本次变化摘要、proposal 动机、design 实现方案或 Contract 义务代替 Definition；Contract-only Change SHALL NOT 为润色改写 Definition；过时或不完整的 Definition 按共享模型演进规则处理。

          - **已有确认边界**：复用 Design Summary 或记录中的确认依据，按建模规则完成完整目标 Definition。
          - **局部组织可确定**：有多个合适的表达或组织方案，但没有待用户裁决的实质选择；按本阶段的决策规则自主处理并提交审阅。
          - **存在实质决策缺口**：概念身份、职责边界或结构选择会改变已确认承诺或构成重大权衡；按本阶段决策规则处理，不猜测目标语义。
        acceptanceCases: []
      - name: 处理已确认设计记录
        body: |-
          Propose SHALL 在入口读取共享 Design Record reference，通过 `xirang record list --json` 主动发现相关 Change-context 记录，不以 Summary 是否提及为前提。适用记录为已绑定到目标 Change 的记录及适用的未绑定 Change-context 记录；绑定到其他 Change 的记录不适用。目标 Change 确定后 SHALL 经 `xirang record bind <filename> --change "<name>"` 绑定所选的未绑定记录，绑定后记录保持活动。开始 Formation 时按共享 **Inputs and authority** 完整读取最新记录、状态与校验结果，核对上下文与 Summary；覆盖检查前再次完整读取。编写相关部分确需核对时 MAY 使用 `record show <filename> --entry ... --json` 选择条目，不要求每段或每次局部更新前重读全文。

          Propose 与 Explore 共用记录。MAY 自主写入和维护 pending 问题、假设、建议；accepted、excluded 及既有确认的实质修改 SHALL 获用户允许，再经 CLI 局部更新，不将自行推导写成用户确认。有效上下文未发生变化时 SHALL 复用完整最新的记录内容；局部更新以 CLI 返回的本次差异及已知条目为依据。无法确定当前记录状态时重新加载后调和，不猜测或覆盖。

          完整 `record show/status/validate` SHALL 只用于阶段入口、恢复入口与覆盖检查门禁。发生上下文压缩、会话切换、相关 Semantic Model drift 或无法确定当前记录状态时，重新建立完整依据。只编译已采纳且适用的规范内容，保留条件、数值、时序、例外与具体例子；结构部分编成匹配 Delta 或确认 no-op，不按实现关系重新派生。记录不是完整 Semantic Delta；说明材料按性质进入 Plan 或 provenance。

          无记录时 SHALL 核对用户明确豁免或本次无 normative 内容声明；未声明不得当作隐式豁免或默认已覆盖，先取得记录决策，不建立空记录。记录维护本身不要求返回 Explore；需要重新实验或方向重探时返回 Explore。
        acceptanceCases: []
      - name: 验证确认内容到目标语义的覆盖
        body: |-
          Propose 每次更新完整 Change 后、展示该完整版本供审阅前，SHALL 完整读取每份受影响的绑定记录，按内容性质、决策状态及当前 Change 适用性执行共享覆盖检查。已采纳且需落实的规范内容逐项保留条件、例外、数值、时序及正反例，并给出具体位置与当前位置摘录；无落位或摘录只含泛化规则仍算未覆盖。既有语义满足可确认 no-op，不制造 Delta。

          影响当前 Change 的 pending 问题须解决，不能忽略后宣布就绪；不影响当前目标时记录理由。excluded 仅保留必要理由，informative 进入 Plan 或来源历史，不强写为 Contract 承诺。输出简明语义判断与未覆盖身份，不以位置存在或 CLI 通过证明语义完整；缺义务先补 Contract，缺决策先询问用户。豁免或无 normative 内容时显式声明无条目需覆盖。
        acceptanceCases: []
      - name: 审阅时披露自行补充与影响判断的信息
        body: |-
          向用户展示完整草稿或修订版本供审阅时，Propose SHALL 在会话中主动指出该版本中 Propose 自行补充的内容及其依据和制品位置，使用户能将其与此前已确认的设计区分；跟踪对象是编写或修订时自行补入的内容，不限于已在会话中出现的内容，用户新确认的决定不混作自行补充。首次审阅完整草稿时没有自行补充 SHALL 简短说明，不单独播报没有新决策，之后不重复未变的“无”。之后的审阅 SHALL 以用户上次审阅的版本为基准，只说明实质变化及其影响，包括由用户要求的改动连带改变的行为或验收结果；已审过且内容与影响均未变的事项不重复。SHALL 同时指出影响用户判断的非阻塞警告、证据缺口与覆盖例外（已确认内容被判为不适用于本次 Change，或 pending 问题被判为不影响目标）及其理由；说明警告与证据缺口时区分 CLI 实际验证结果、Agent 语义判断与尚无证据的部分。“不阻塞”不等于可以等到结束总结或进入 Apply 时才说。可供查阅的制品不替代主动说明；写入 Change 而未向用户指出不算已披露。披露不替代重大决策的事先确认，也不要求用户逐项审批；不建立补充台账，也不向规范正文写入来源或确认状态。

          Propose 结束总结报告制品、校验结果与就绪状态，不在此时首次披露判断所需的信息，也不再按沿用确认、自行补充、新确认决策与未决事项复述。制品齐全与 CLI 校验通过 SHALL NOT 代替语义就绪判断；影响目标行为、范围或实现方案的未决重大决策 SHALL 阻止 ready-for-apply 声明；合理推导并披露的细节不因缺少单独确认而阻塞。结束总结 SHALL 区分实际 CLI 结果、Agent 语义检查发现与仍存在的证据缺口，以简明的检查发现及相关制品位置支持就绪结论，不以制品数量、引用合法或依赖声明代替实际覆盖、机制与可执行性检查。

          - **首次完整审阅**

            - Propose 为某 Contract 补了一个超时后的边界条件
            - 审阅时说明该补充、依据与位置；没有任何补充时简短说明“无自行补充”。

          - **修订后再审**

            - 用户只要求把超时从 30 秒改为 60 秒，这也改变了一个边界案例的预期结果
            - 再审时指出超时与该案例结果两处变化，不只说“已按反馈修改”，也不重列已审且未变的补充。

          - **覆盖例外**

            - 覆盖结果把一条已确认内容判为不适用于本次 Change
            - 审阅时指出该条目与理由，不仅说“覆盖通过”，也不逐条复述正常覆盖项。
        acceptanceCases: []
      - name: 保持绑定记录覆盖为当前版本
        body: |-
          目标 Change 选定后，整理或审阅期间新产生的适用 Record（含本次首份）SHALL 立即按规则绑定。完整版本的收尾检查须重新发现适用来源，不沿用已失效的无 Record 判断。存在绑定记录时，Propose SHALL 在完整 Change 通过确定性 validation 后，为每份绑定记录经 `xirang record coverage <filename> --change "<name>"` 记录覆盖结果；绑定记录或本 Change 的 Semantic Delta 变化后，SHALL 在展示该完整版本供审阅前重新检查并记录受影响记录的覆盖。CLI 拒绝时 SHALL 先把缺失细节补进目标 Contract 或 Delta，再重新检查并记录，不得以笼统描述代替逐项结果。记录始终保持活动，Propose SHALL NOT 复制、冻结或移走记录；记录随 Change 在 Archive 时封存。Apply 中用户要求修改设计时，Agent 先呈现简短设计变更摘要（改了什么、影响哪些 Section 或决策）并等待用户确认；用户对 Agent 已呈现读法（如 Review QUESTION）的裁定已构成该确认。确认后先更新记录，再由 Propose 更新受影响的 Change 并重新取得覆盖，然后才能继续 Apply；确认后的定点修订可由 Agent 连续完成，需要转入正常 Propose 时先取得用户同意。定点修订重新取得覆盖时，SHALL 以现有覆盖凭据为基础，重判位置落在被改 Section 内的全部条目和新增的裁定条目，其余条目沿用；CLI 只核对引文仍在原位，不能代替对被改 Section 内条目的语义重判。豁免或无记录时 SHALL 跳过覆盖记录，同时保留已声明的记录决策，不建立空记录。覆盖结果不参与 Expected Semantic Model。

          - **审阅期间再次修改**

            - 已记录覆盖，用户审阅时确认补充，Record 与 Delta 改变
            - 重新校验并对受影响记录重新记录覆盖，再展示修订版本。

          - **覆盖检查被拒绝**

            - `xirang record coverage` 报告某条目的例子没有落位，或记录结构与目标不一致
            - 补齐目标并重新检查、记录覆盖后再提交用户审阅。

          - **Apply 中修改设计**

            - 用户在 Apply 中说“取消应优先于重试，按这个改”
            - Agent 先呈现改了什么、影响哪些 Section 或决策的简短摘要并等待确认；用户确认后，Agent 更新记录，Propose 更新相关 Contract、验收案例与目标并重新记录覆盖，然后回到 Apply。

          - **豁免时跳过覆盖但保留决策**

            - 来源已声明豁免
            - 跳过覆盖记录，保留该记录决策于 Formation 证据中，不建立空记录。

          - **首次记录产生于起草或审阅中**

            - 进入 Propose 时不存在适用记录；目标选定后，用户确认了需要记录的新规范内容
            - 不论默认还是交互起草，立即保存并绑定新 Record。重新发现并编译来源，完整版本完成确定性校验与覆盖后才展示。
        acceptanceCases: []
      - name: 标识跨机制的高风险保证
        body: |-
          Propose SHALL 在挑战完整机制时，识别需要在多种不同实现机制上同时成立的保证，例如同时涉及文件系统路径、Git 暂存区与工作区、解析与编码或中断恢复；不以保证或目标的数量阈值触发。仅当失守会改变用户关心的结果时才提示风险；涉及多个机制本身不是风险。对这类保证，Propose SHALL：

          - 审阅草稿时作为影响判断的警告告知用户。
          - 在 `design.md` 的 Risks 中列出该保证及其涉及的机制；Risks 不建议提前部分审查的目标，也不穷举实现状态，实现状态由 Apply 送审前的保证自查列出。
          - 保证涉及多步骤操作时，在 Contract 中写明中途中断或部分完成时允许的中间状态及各自结果，以及必须拒绝的中间状态；不把它留给 Apply 或 Reviewer 推断。

          Propose SHALL NOT 因此建议把一个 Change 拆分为多个 Change；可分别验证的部分仍是同一 Change 中的目标。

          - **漏归档会导致记录不可找回**
            - 两份绑定记录应随 Change 封存；若只提交一份就清理 Worktree，用户将无法从归档找回另一份
            - `design.md` Risks 列出漏归档风险及其涉及的记录移动和 Git 交付，审阅时向用户提示该风险

          - **中间状态写入 Contract**
            - Build 先记录覆盖凭据、后复制来源快照
            - Contract 写明“只有凭据、尚无快照”是允许的中间状态，但不能取得 review digest 或执行提升
        acceptanceCases: []
      - name: 写明保证的适用边界
        body: |-
          对本 Change 新增或修改的保证，Propose SHALL 依据 `xirang config project --read reach` 输出的保证边界指导确定其保证边界；保证边界取决于入口、输入来源或环境时，在其 Contract 或 design 决定中写明覆盖与排除的部分，使 Apply 与 Review 无需推测其范围；不要求每项保证都附边界说明。偏离保证边界指导的保证边界须以已确认设计为依据，否则作为决策缺口询问用户。Propose SHALL NOT 写出保证边界为开放式的保证，判定使用与 Apply、Reviewer 保证检查相同的开放式判据：自行将其约束为有界范围；约束会改变已确认承诺或用户意图不明时，作为决策缺口询问用户。验收 SHALL 检查可区分的决策场景中的实际行为：已确认意图足以确定边界时自行写明有界保证；用户意图不明或划界会改变已确认承诺时先询问，不自行定稿。验收不要求穷举任意自然语言措辞或外部格式特性组合。

          - **环境相关的保证**
            - 保证为“partial 独立检出可复现自查依据”，其结果取决于 Git 配置与文件名编码
            - Propose 写明覆盖本组自查实际读取的已跟踪文件、未跟踪文件与目录内容，以及是否排除仓库本地 Git 配置覆盖与非 UTF-8 文件名；是否排除由用户决定

          - **偏离默认保证边界须有依据**
            - 默认保证边界不覆盖刻意构造的输入；已确认设计未要求脱敏识别刻意取与响应头相同值的 Cookie
            - Propose 不自行在 Contract 中写入该覆盖；认为需要时作为决策缺口询问用户

          - **损坏输入不推断**
            - 已确认设计为“update 不改写无法解析的配置；check 报告引用不可读”
            - Propose 将 check 的引用诊断限定于可解析的配置，损坏配置只报告不可读；不写“损坏时仍推断可确定的旧引用”
        acceptanceCases: []
      - name: Apply 中的定点修订
        body: |-
          用户在 Apply 中要求或裁定的设计修改局限于其点名的 Section、无需新增 Element、改结构或新增目标时，Agent SHALL 以 Propose 职责完成定点修订，而不执行整份 Change 的形成流程与收尾门禁：读取 `stageRules.propose`；只改写受影响措辞，未修改的现有 Contract Section 作为 MODIFIED 加入 Delta 并列入 proposal Behavior Source；核对同一 Element 的相关 Section、验收案例与引用该 Section 的 tasks 验证方向；运行 Change 校验；对绑定记录增量重新保存覆盖；只向用户报告本次改动，随后回到 Apply。修改 Change 制品前，Agent SHALL 先呈现简短设计变更摘要（改了什么、影响哪些 Section 或决策）并等待用户确认，该确认即授权本次修订与继续实施；用户对 Agent 已呈现读法（如 Review QUESTION）作出的裁定已授权相应修订，不再追问。同轮的裁定按合并后的范围一次修订、校验并重存覆盖；不能拆分裁定，以规避正常 Propose。定点修订只在 Apply 中触发；Propose 阶段内对已就绪 Change 的局部修订沿用局部修订后复查受影响机制的规则。核对发现冲突超出该 Element，或裁定需要新增 Element、改结构或新增目标时，告知用户并经用户同意后，对受影响部分转入正常 Propose。

          - **局部裁定**
            - Apply 中用户对 QUESTION 裁定采用较窄读法，只涉及一个 Section
            - Agent 改写该 Section，同步修正仍按宽读法书写的验收案例，校验并重存覆盖，报告改动后继续 Apply，不重新展示整份草稿，也不再请求确认

          - **用户直接提出设计修改**
            - Apply 中用户说“取消应优先于重试，按这个改”，只涉及一个 Section
            - Agent 先呈现改了什么、影响哪个 Section 的简短摘要并等待确认；确认后完成定点修订并继续 Apply

          - **冲突超出 Element 时升级**
            - 改写后另一个 Element 的 Contract 仍按被替换的读法承诺
            - Agent 告知需转入正常 Propose，经用户同意后对受影响部分转入，不以定点修订处理
        acceptanceCases: []
  element:propose-role:
    declaration:
      identity: propose-role
      kind: element
      parent: agent
      title: Propose Role
      definition: Propose 是 Agent 将 Change 雏形收成完整 Change 的工作身份。它复用已确认设计与有效 Design Summary，绑定并使用可用的已确认设计记录，按写作规则编写完整 Semantic Delta 与 Change Plan，并编排原子细节覆盖检查及其 CLI 记录与确定性校验；它交付可进入实现的 Change，不修改项目实现、不更新正式模型，也不关闭 Change。
    sections:
      - name: 写入 Change 制品
        body: |-
          Propose Role SHALL 组织并写入完整 Semantic Delta 与 Change Plan，按复杂度与用户审阅；可讨论并确认小范围调整、自主处理细枝末节，不自行大量扩写设计。需要重新实验判断方案时返回 Explore。

          可通过 CLI 维护与 Explore 共用的设计记录：pending 内容可主动维护，accepted、excluded 与已确认内容实质修改遵循用户确认边界。除此之外不任意写入 Change 目录外项目文件，不实现项目或更新正式模型。

          Propose Role SHALL 复用有效的已确认理解；缺少有效 Summary 时，主动取证并通过针对性提问理解问题、目标、约束、方案及验证方式，不将候选路线当成完整意图。成文时检查方案及关键假设的证据；确认不证明可行，方案失败不自动证明意图误解或目标不可达。已有依据能确定的错误自行修正；涉及已确认承诺或重大取舍时说明选项并请求裁决，不重复询问已明确内容。
        acceptanceCases: []
      - name: 交付可进入实现的 Change
        body: |-
          Propose Role SHALL 将 Propose 完成的完整 Change 交付给 Change Implementation。

          - **Propose 活动完成**

            - Delta、Plan、审查与确认均完整
            - Agent 报告该 Change 可进入 Change Implementation
        acceptanceCases: []
      - name: 不修改项目或正式模型
        body: |-
          Propose Role SHALL NOT 修改项目实现，也 SHALL NOT 将 Delta 应用于 Semantic Model。

          - **Change 已形成**

            - Propose 到达出口
            - 项目实现与正式模型保持未落实该 Change 的状态
        acceptanceCases: []
      - name: 复用有效上下文并按需补读
        body: |-
          Propose 工作身份 SHALL 在阶段入口与收尾执行完整 Design Record 门禁，在上下文有效期间复用最近成功读取且仍有效的记录内容、摘要与已知 identity；局部问题通过 `record show --entry` 选择读取，通过 CLI 局部更新，必要时用 `--diff` 核对变化。Semantic Model 读取 SHALL 从候选定位逐步展开到显式 identity 的完整 Declaration 与 Contract，不自动查询 impact 返回的全部 identities。

          上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Propose SHALL 重新建立完整依据。Agent MUST NOT 从旧摘要、路径、残余会话内容或实现证据猜测缺失的 Definition、Contract 或记录状态。完整 Contract 与 Acceptance Cases 不得被摘要、截断或改写。
        acceptanceCases: []
      - name: 编排记录绑定与覆盖
        body: |-
          Propose Role SHALL 在目标 Change 确定后经 `xirang record bind` 绑定所选的适用记录，并在完整 Change 通过 validation 后、以及之后每次更新 Change 时，经 `xirang record coverage` 为受影响的绑定记录记录原子细节覆盖检查结果；目标语义到任务的覆盖复核同样通过后才报告可进入实现。记录保持活动，Propose Role SHALL NOT 冻结、复制或移走记录，也不请求用户对整份 Change 作单独接受。没有记录时直接按普通 Propose 路径交付，不执行空覆盖记录。

          - **带记录交付 Change**

            - 记录已绑定，覆盖结果对应当前记录与 Delta，最终校验通过
            - 报告 Change 可进入实现，记录仍为活动状态。

          - **修订后覆盖过期**

            - 绑定记录或 Delta 在覆盖记录后改变
            - 先重新检查并记录受影响记录的覆盖，再展示该版本或报告就绪。

          - **无记录交付 Change**

            - 完整 Change 仅由已确认设计与模型形成
            - 不调用 `xirang record bind` 或 `xirang record coverage`，不为流程创建空记录。
        acceptanceCases: []
  element:propose-workflow:
    declaration:
      identity: propose-workflow
      kind: element
      parent: propose
      title: Propose Workflow
      definition: Propose Workflow 定义 propose workflow 创建 change、分离 behavior/architecture source impact、生成完整制品并执行轻量验证的行为：semantic readiness 门禁、Design Summary 复用、制品定义先行写作、架构范围 reconcile、post-propose validation 一致性验证门禁与状态输出收敛。
    sections:
      - name: Propose 创建完整 change 制品
        body: |-
          系统 SHALL 提供 propose workflow，在不实施代码的前提下创建或更新 change，并生成 `proposal.md`、delta Contracts、`design.md`、`tasks.md` 与架构变化所需的结构目标制品。Workflow SHALL 在 semantic readiness 通过或用户明确 override 后才创建新 change，并 SHALL 将 graph 与 contract impacts 解释为同一 Semantic Model 的 module scopes。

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
            - SHALL 原地更新
            - SHALL 合并现有 artifacts、当前输入、Design Summary、formal model 与 implementation evidence 判断 readiness

          - **Workflow stage 边界**

            - 生成 propose skill
            - 声明 PROPOSE 只写目标 Change 制品，禁止修改 implementation 或正式模型
            - 允许通过 CLI 维护共享设计记录，pending 可主动维护，accepted、excluded 及确认内容的实质修改须用户允许；允许将适用记录绑定到所选 Change 并经 record coverage 记录覆盖结果。除此之外不得任意写入 Change 目录外文件，不将记录权限视为正式实现权限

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
            - change directory 与 planning artifact set SHALL 完整创建
        acceptanceCases: []
      - name: Propose smart routing
        body: |-
          Propose SHALL 优先复用 conversation 中已确认的 `Design Summary`，忠实文档化已确认设计。它 MAY 依据已确认意图和建模规则完成局部模型组织，并在既定范围内自主处理细枝末节、组织案例和目标及修正表达或推导错误，不得自主大量扩写实质设计；新发现的待决事项 SHALL 按共享决策分级处理，属于用户裁决的重大决策点先说明选项与推荐，再一次一问等待用户确认。小范围内容与方案调整可在 Propose 内交互确认并维护记录；需要重新设计实验判断可行性或大幅重做设计时，告知用户并经同意后返回 Explore；完成披露不能代替决策前确认。没有有效 Summary 时 SHALL 通过项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案和验证方式的理解，不把用户给出的路线视为完整意图；解决影响目标且需要用户裁决的缺口及未决 Source decisions 后判断 semantic readiness，不得使用输入长度或技术关键词评分。Readiness 与 override 结果 SHALL 只存在于对话状态，不得写入 artifacts。

          Propose SHALL 复用已确认决定及仍适用的证据，在推荐方案或认定方案就绪前，独立判断方案是否可行、能否在约束下达成预期结果。SHALL 主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，并向用户表达自己的判断和关键理由。

          - **复用 Design Summary**
            - conversation 包含已确认的 Design Summary
            - Propose 说明正在复用，向 proposal、Delta、design 与 tasks 分发适用的确认内容
            - SHALL NOT 重新执行字符数或 detail score 判断

          - **Semantic readiness 不完整**
            - 必要设计依据缺失或影响目标的实质 Source decision 未决
            - Propose 在对话中列出具体缺口；孤立决策可就地询问，大幅设计工作建议 Explore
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
      - name: Proposal 分离 behavior 与 architecture source impact
        body: |-
          Proposal SHALL 保留 canonical `## Source Impact` 兼容结构，并分别声明 behavior source scope 与 architecture source scope。两部分 SHALL 明确属于同一个 Semantic Model；Element 的 Contract 由该 Element 的稳定 identity 定位（Section 全局寻址为 `<element identity>#<Section name>`），不存在独立 Spec ID 或 Contract 绑定 registry。

          - **Contract scope 使用 Element identity**

            - Element Contract behavior 或 guarantee 变化
            - Behavior Source SHALL 使用受影响 Element 的稳定 identity
            - change-local delta SHALL 只为这些 Elements 在 change `elements/` 分区创建或修改对应单元

          - **Graph scope 使用 elementId**

            - Metamodel、element、containment、definition、relationship 或 view 变化
            - Architecture Source SHALL 使用稳定 identity 或明确的新 element identity
            - exact graph operations SHALL 定义在四分区 Semantic Delta 中

          - **Source module 不变化**

            - 某 module scope 确认不变
            - 对应 section SHALL 写 `None`
            - unresolved impact MUST NOT 表示为 `None`

          - **Proposal 分离 source impact**

            - Agent 获取 proposal definition
            - Behavior Source SHALL 使用 Element 稳定 identity
            - Architecture Source SHALL 使用 stable element identities

          - **Optional contract 缺失不创建 Spec**

            - optional element 没有 Contract
            - propose MUST NOT 仅凭该状态创建 Contract 单元
            - required element 缺失 contract SHALL 作为 source completeness gap 处理
        acceptanceCases: []
      - name: Propose 在架构 delta 前 reconcile architecture scope
        body: |-
          Contracts 与 `design.md` 完成后，propose SHALL 重新读取 proposal graph scope、design decisions、formal Semantic Model 与 implementation evidence，再生成结构目标。Workflow SHALL 在完整 Target Semantic Model 上联合检查 Element Declarations、Relationships 与 Element Contracts。

          - **Design 改变 graph scope**

            - 已确认决定或允许自主完成的局部模型组织使结构影响及相关 Contract 归属与 proposal 初稿不同；写入 design 本身不构成确认
            - SHALL 更新 proposal 中受影响的源范围，并同步调和 Delta 与 Plan
            - exact target graph SHALL 写入 Semantic Delta

          - **Contract 建立或取消联系**

            - 新增或修改的 Contract 建立或取消与另一 Element 的联系
            - SHALL 在 Architecture Source 声明相关 identity，并在 `relationships/` 写入对应 ADDED 或 REMOVED Relationship
            - 推出的 Relationship 作为 Propose 自行补充的内容在审阅时披露

          - **无 graph change**

            - Declaration、Relationship、Kind 与 View 均无变化，包括新增或修改的 Contract 没有建立或取消联系
            - Architecture Source 为 `None`
            - SHALL 省略结构目标

          - **指导生成 Semantic Delta**

            - change 影响 Architecture semantics
            - skill SHALL 指导在对应分区创建顶层 ADDED、MODIFIED、REMOVED sections
            - SHALL 要求 MODIFIED entity 使用完整 target payload

          - **Binding 指向同一 delta 新 element**

            - Contract 的宿主 Element 只存在于同一 delta 中新增
            - propose SHALL 在 Target Semantic Model 上联合验证
            - MUST NOT 将其误报为 formal model missing element

          - **Graph no-op**

            - Architecture Source 为 None
            - SHALL 省略 `metamodel/`、`relationships/` 与 `views/` delta 单元
            - SHALL NOT 创建空 model 单元
        acceptanceCases: []
      - name: Propose 状态输出保持收敛
        body: |-
          Propose SHALL 默认只在 readiness、blocker、草稿审阅与 final summary 节点输出流程状态；用户要求交互模式时 SHALL 在按机制展示草稿的审阅节点与用户讨论，而不逐制品播报进度。需要用户决定时 SHALL 一次询问一个问题。

          - **Readiness 状态**
            - Propose 完成 semantic readiness 判断
            - SHALL 报告 Design Summary reuse、readiness 或具体 gap

          - **草稿审阅**
            - Propose 展示完整草稿或修订版本
            - SHALL 披露自行补充及其依据和位置，修订时只说明相对上次审阅的实质变化，并指出影响判断的警告、证据缺口与覆盖例外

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
          Propose Workflow SHALL 仅在形成或重组 hierarchy 时读取 normalized decomposition 指向的完整方法，并在框架约束内组织结构；已经确认的记录或 Summary 结构决定 SHALL 复用，不静默重做。局部组织与实质选择的处理 SHALL 使用本阶段的统一决策规则，不因记录部分确认、答案不唯一或 BF 逐层推进自动暂停。

          - **记录只确认部分结构**：保留已确认字段，对其余部分依据当前模型、意图和配置方法继续组织；需要改变确认决定或作出实质选择时，先请求用户裁决。
          - **Contract-only**：没有 hierarchy 形成或重组需求时，不加载分解方法，不因存在默认方法制造结构变化。
          - **指导不可读**：停止相关结构形成，不替换为另一个方法或从实现目录猜测目标。
          - **方法存在语义疑点**：按本阶段决策规则取证和判断；需要用户裁决时等待，不能以方法内的笼统逐层确认要求替代该判断。
        acceptanceCases: []
      - name: Propose 按 TDD 闭环划分 Tasks
        body: |-
          Propose 生成 `tasks.md` 时 SHALL 按用户能审阅的目标行为而非代码文件、组件或规范条目数量组织任务。编写目标前，Propose SHALL 从本 Change Semantic Delta 确定每个需要实现的 Section 由哪个目标交付；每个目标 SHALL 引用它交付的 Contract Section（可为多条），并按 Tasks Document 的定位写一条 Verify，而不复制完整规范或提前选择测试边界、动作、文件与命令。相关提示词、受管生成面及实现由 Apply 在同一目标下形成可验证闭环。Propose SHALL 对照已确认来源和目标 Contract 检查 Section 归属与 Verify 的一致性，不能仅核对引用存在；缺少目标行为时先修正 Contract。只有用户指定的实施次序 SHALL 排列为任务先后并在 design 或 proposal 至少一处说明；普通技术依赖由 Apply 在现场判断。

          - **跨组件目标**
            - 多个实现面交付同一行为
            - Propose SHALL 作为同一目标与验证方向呈现，不按文件类型拆分

          - **用户指定先后次序**
            - 用户要求 A 完成后才能推进 B
            - tasks SHALL 把 A 放在 B 前，design 或 proposal 至少一处说明依据；业务时序或数据状态约束 SHALL 由 Delta Contract 表达

          - **就绪复核**
            - 目标语义已确定，Propose 准备声明可实施
            - SHALL 检查每个待实现目标有可理解的任务与验证方向，未规定普通任务必须预先达成独立 GREEN 或列出全部实际依赖
        acceptanceCases: []
      - name: Propose 使用制品定义先行写作
        body: |-
          每个 artifact 写入前，workflow SHALL 读取 resolved definition，按 content boundaries 路由语义，再执行 artifact instruction 与 template。Delta Contracts SHALL 只包含 target-state 的 Sections 与 Acceptance Cases；Acceptance Case SHALL 描述特定条件下的可观察行为，SHALL NOT 规定实现结构、文档排版、说明性措辞、标题顺序或测试拆分，除非该精确表示本身就是可观察契约；完成 artifacts 后 SHALL 使用统一 change compiler 审阅 effective changes。

          - **Acceptance Case operations 通过 diff 审阅**

            - Agent 已完成 delta Contracts、design、结构目标与 combined validation
            - SHALL 通过 validate --change <name> --preview 显式请求并审阅 concise preview
            - 非预期 operation SHALL 阻塞 ready-for-apply 并要求修正 source

          - **Sections 按 Behavior Source 生成**

            - propose 创建 change-local Contracts
            - SHALL 只消费 proposal Behavior Source 中的 Element identities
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
          Workflow SHALL 默认引导 Propose 在材料决策齐备时连续编写完整 Change 后集中审阅；只有用户明确要求交互推进时 SHALL 按一项机制或一组相关 Elements 的实际草稿及其目标、验证方向分段审阅，取得该组反馈后才继续下一组；分组讨论不代替整单收尾校验与覆盖。简单变更可只有一组，不按 Element 数量或 artifact 写作顺序机械停顿。两种模式下，新发现的重大缺口都 SHALL 及时提出并等待裁决，批量模式不授予 Agent 猜测未确认决策的权力。用户已点名或已同意包含 Apply 的阶段计划时，完整 Change 完成收尾校验与覆盖后呈现 Change 摘要即进入 Apply，不再等待集中审阅，用户可随时叫停；摘要仍说明 Propose 自行补充的内容及其依据和位置，以及影响用户判断的警告、证据缺口与覆盖例外，这些说明不阻塞进入 Apply。

          Workflow SHALL 在最终校验后为每份绑定记录运行 `record coverage`，并在绑定记录或 Delta 变化后、展示修订后的完整版本前重新记录受影响记录的覆盖；记录在审阅与修订期间保持活动。Workflow SHALL NOT 请求用户接受整份 Change，也 SHALL NOT 冻结或移走记录；CLI 通过不视为用户确认。
        acceptanceCases: []
  element:quality:
    declaration:
      identity: quality
      kind: element
      parent: change-implementation
      title: Quality
      definition: Quality 是 Change Implementation 中以 commit 绑定的 Review、Opt 交付与 Seal 声明协调实现判断并控制进入 Closure 的阶段。它承载独立基线审查、默认独立机会检查、授权改进及保留改动的累计独立审查；主 Agent 负责投入和声明，Reviewer 独立判断，CLI 校验意见顺序与提交关联。它不负责代码恢复或工作区新鲜度判定。
    sections:
      - name: Review 通过后建立 Baseline
        body: Quality SHALL 在 Opt 或 Seal 前要求至少一条通过的 `full-change` Review。Review opinion 绑定已提交且在审查期间 HEAD 不变的 Git commit；完整 Review 失败后的修正形成不同 Git commit，先通过针对修正的 `incremental` Review，再取得新的通过的 full-change Review。通过的完整 Review 是后续 Opt 的基线，不证明 Opt 以后的改动经过独立审查；纯措辞裁定按 `apply-quality-integration` 写入 clarification 时，首次 Opt 基线移到其澄清提交，clarification 不构成独立审查；Quality 不为 commit 保存代码恢复状态。
        acceptanceCases: []
      - name: 成功优化推进 Checkpoint
        body: 最终状态完成主 Agent 判断所需的全部验证且证据仍适用时，Quality SHALL 保存最终 successful checkpoint。优化中的中间状态按恢复需要保存；局部测试通过不自动构成最终成功，也不要求每个方向 commit 或 Review。
        acceptanceCases: []
      - name: 失败优化恢复 Checkpoint
        body: 优化引入的问题 SHALL 依据实际证据局部修正或撤销并验证，保留其他可靠优化，不因测试或 Review 失败固定整批回滚。合并后无法直接定位时 MAY 拆分、二分或采用更合适方法；各部分单测通过但组合失败时 SHALL 检查组合影响。无法确认局部恢复可靠时 SHALL 恢复到可确认基线；仍无法确认时停止并交回主 Agent，不以未解决状态完成。
        acceptanceCases: []
      - name: 保留失败方向与优化历史
        body: Quality SHALL 在唯一质量 JSON 中保留 Review opinion 历史及 Opt opinions，包含已放弃方向、原因和处理结果，以供主 Agent 后续判断并避免重复尝试。该记录保存意见，不保存代码快照、测试输出或恢复事件；Git 承载代码修改和恢复历史。
        acceptanceCases: []
      - name: 仅以最新成功状态完成
        body: |-
          优化前实现 SHALL 通过独立 full-change Review。Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

          协调者根据累计改动、行为保持依据与覆盖确定适用测试和范围并说明理由，Opt 自测不替代独立 Review；已确认的当前 Change 基线缺陷须修复并通过针对修复及影响的 incremental Review。只有所需验证全部通过、证据适用、交付完整且无未解决正确性或恢复问题，才可保存最终 successful checkpoint 并完成。
        acceptanceCases: []
      - name: 收口后确认可进入 Change Closure
        body: |-
          Quality SHALL 仅在基线 Review 与适用的累计独立 Review 均已通过、Seal 前已有真实 Opt 处置、且主 Agent 已记录有效 Seal 声明时认定 Quality 完成并取得默认交付归档的质量资格；quick 的豁免与放弃留档不表示 Quality 完成。已执行 Opt 的处置 SHALL 包含 opinion 及 `baseCommit`、`resultCommit`；未执行 Opt 的处置 SHALL 包含简短理由。Seal 声明 SHALL 绑定一个 Git commit，并由主 Agent 声明该版本可运行且预期通过适用测试。CLI 不执行测试、不保存测试输出、不要求工作区 clean、不要求 Seal commit 等于 HEAD 或工作区内容，也不要求在 Seal 或 Archive 前单独提交 Quality JSON。Archive 的 Quality 门禁只确认 Seal commit 对象仍存在。

          存在变更 Opt 时，CLI SHALL 要求其后的 full-change 或 incremental PASS，受审 commit 等于最后一次变更 Opt 的结果或为其 Git 后继，Seal 绑定该受审 commit。只读交付不能抹去此前义务。Seal 时写入顺序中最新一条 Review（不含 clarification）SHALL 为 PASS；较早的 incremental FAIL 由其后通过的 full-change Review 覆盖。

          纯措辞裁定按 `apply-quality-integration` 写入 clarification 时，原 full-change PASS 仍关联 A，clarification 关联 A 与其澄清提交 B；clarification 不能满足任何 Review 门禁或 Opt 后补审，未完成的其他 Review 义务不得跳过。
        acceptanceCases: []
      - name: 活动 Change 的显式重新验证
        body: |-
          用户明确要求活动 Change 从头重新验证时，Quality SHALL 在原流程已停止、无旧执行者或待处理写入与恢复后，在同一 Change 保留原代码、commits/checkpoints、旧记录和失败原因，并建立新的验证依据。新基线 SHALL 由 fresh-context Reviewer 重新审查，旧 PASS 只作历史参考；不修改历史冒充新结果。普通修正、局部撤销和中断续跑 SHALL 继续原委托，不自动变为从头重验。

          - **同代码重审**：用户因旧证据不可信要求从头 Review/Optimization，即使代码相同也取得新的独立 Review，保留旧历史。
          - **旧执行者未结束**：Reviewer 或 Opt 仍在运行时，不开启并行重验或更换写入者。
          - **旧格式记录**：不支持的旧记录给出诊断并原样保留，如何继续由主 Agent 与用户判断，不自动转换成新完成结论。
        acceptanceCases: []
      - name: 按阶段与证据缺口推进
        body: |-
          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。若 Apply 对 A 的 PASS+QUESTION 裁定按 `apply-quality-integration` 写入 clarification，默认 inspection 以其澄清提交 B 为基线。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

          Review findings、WARNING、QUESTION 和 Required Corrections SHALL 由协调者处理，Quality 不自动修改 tasks.md。QUESTION SHALL 在修正、Opt 或 Seal 前交用户裁定。已确认的基线缺陷修复必须经针对修复及影响的 incremental Review；没有有效 Seal 不得执行默认交付归档；quick 与放弃不代表 Quality 完成。
        acceptanceCases: []
      - name: 单一 Quality Record 承载意见与 Seal
        body: |-
          Quality SHALL 仅将 Review opinions、措辞澄清关联（clarification）、Opt opinions 或明确不做 Opt 的处置及当前 Seal 声明持久化在每个 Change 的一个 Git-tracked JSON 文档中。代码状态、执行过程、测试输出与恢复状态不复制进该文档；CLI 对更新执行原子写入与 revision compare-and-swap。

          Review、clarification 与 Opt opinions SHALL 保存 CLI 分配的写入 revision，复用同一个 CAS revision，不新增时间戳或第二套计数器。schemaVersion 为 5；旧版本明确拒绝并保持原样，不迁移、不补造历史顺序。
        acceptanceCases: []
  element:quality-cli-gate:
    declaration:
      identity: quality-cli-gate
      kind: capability-specification
      parent: quality
      title: Quality CLI Gate
      definition: Quality CLI Gate 是 Quality 的确定性接口与门禁能力，独立负责单一记录中的 Review 意见、措辞澄清关联、Opt 处置及 Seal，校验 commit identity、共享写入序号、首次 Opt 起点、变更交付后的审查关联和失败状态。它提供状态诊断与 Archive Seal commit 检查；不执行测试、不比较工作区、不修改任务、不判断澄清是否只改措辞、不评价优化价值或选择 Review 范围。
    sections:
      - name: 统一输出与诊断结构
        body: |-
          所有 xirang quality 子命令 SHALL 将请求的结果写入 stdout，将警告和错误写入 stderr。写入成功 SHALL 只返回供后续 CAS 使用的新 revision，不回显提交的完整 opinion、Opt 或 Seal，也不附 ok 或通用 allowedNextOperations。

          门槛或关联不满足 SHALL 以 exit 1 退出；输入形状非法 SHALL 以 exit 2 退出并使用 INVALID_INPUT。失败诊断 SHALL 保留稳定 code；适用的字段诊断 SHALL 包含 path、expected、actual 与 fix。--json 时 stderr SHALL 使用结构化 JSON。成功状态查询的待办缺口 SHALL 作为所请求的状态数据返回；命令执行失败不得伪装成空成功。

          缺少 Opt 后通过 Review、写入顺序不满足、Git 祖先关联不满足、Seal 受审提交不匹配，以及 clarification 的基准、QUESTION、祖先、路径边界或 Opt 处置条件不满足时，SHALL 返回稳定的具体门禁诊断；不能判定 Git 关联时报告失败，不当作满足。字段输入、CAS 或写入失败不推进 revision，不产生部分历史。
        acceptanceCases: []
      - name: 协议说明的单一来源与投影
        body: |-
          系统 SHALL 从实现使用的同一批协议常量和字段定义生成 Quality 命令帮助及 Apply 的 Quality 执行 references，覆盖 Review opinion、clarification、Opt disposition、Seal、commit 关联、最小合法 JSON 示例、CAS revision 和失败诊断。不维护平行手写 schema 或旧方向指令；CLI 只校验 JSON 结构、Git commit identity、声明的流程条件及关联，不运行测试或评分自然语言充分性。

          Quality 命令帮助 SHALL 只说明调用方式与输入要求：子命令、选项、输入 JSON 形状及最小合法示例、CLI 校验的流程条件与 commit 关联、CAS revision、退出码与诊断 code；SHALL NOT 包含 Agent 何时发起 Review、如何处理裁定、并发冲突或失败后恢复等工作指导。Apply 的 Quality 执行 references SHALL 同时交付上述调用说明与工作指导。

          此帮助的内容限制 SHALL NOT 改写实际失败时已有的诊断。例如已有 Opt 处置而拒绝澄清时，运行时诊断保留不要重置 Opt 历史、回到适用 Review 路径的提示；`--help` 只说明拒绝条件，不复述该提示。

          Reviewer 工作面 SHALL 只投影 Reviewer 可交付的 reviewKind 与意见形状，不包含 clarification 或 basedOn。

          Archive 工作面 SHALL NOT 投影 Apply 专属的 Quality 执行或恢复 references。默认交付时，Archive SHALL 仅通过归档 CLI 消费已记录的有效 Seal；Seal 被拒绝时转达具体诊断并交回 Apply，不在 Archive 中执行或恢复 Quality。
        acceptanceCases: []
      - name: Scope and Non-goals
        body: |-
          `xirang quality` 的 review、opt、seal、status 子命令 SHALL 以每个 Change 唯一的 v5 Quality JSON 记录 Review 意见、措辞澄清关联（clarification）、Opt 处置与 Seal，并对 commit identity、写入顺序、Git 祖先关联、路径边界和失败状态执行确定性门禁。

          CLI 不执行测试、不比较 HEAD 或工作区、不修改 tasks、不保存进度、恢复位置或原始测试输出，不评价 findings 充分性、跳过理由或优化价值，不替代协调者合并质量维度，也不选择 Review 范围。CLI 不判断 Change 制品的改动是否只是措辞、是否改变承诺；这项判断由主 Agent 负责。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          **写入事务。** 每次写入 SHALL 以调用方提供的 CAS revision 比对当前记录；成功时 revision 加一，并把新 revision 写入本次每条意见的 `recordedRevision`，调用方不提供 recordedRevision。同一次提交的多条 Opt 意见共享 revision 并保持数组顺序；Review 与 Opt 不共享 revision，不另设计数器或时间戳。写入 Review（含 clarification）或 Opt 处置时清除现有 Seal。字段非法、CAS 冲突或门禁失败时不推进 revision，原 JSON 保持不变，不写入部分意见。

          **Review 意见。** `xirang quality review` SHALL 接受 reviewKind 为 `full-change` 或 `incremental` 的 Reviewer 意见：真实 Git commit、PASS/FAIL、非空 summary 与 findings。`incremental` 覆盖 Opt 后的累计改动、基线漏检缺陷的修复、失败 Review 后的修正与 Apply 中途提前部分审查的目标等委托指定的对象，CLI 不区分也不核对审查的实际对象。结果只适用于实际受审 commit 及范围，不保存 reviewId/scope，不自动修改 tasks。同类 FAIL 之后的同类 PASS 必须绑定不同 commit；FAIL 是否仍阻塞 Seal 按下述 Seal 规则以写入顺序判定；无效委派和 HEAD 变化不记录为 FAIL。

          **措辞澄清关联。** 同一命令 SHALL 接受主 Agent 写入的 `{reviewKind: "clarification", commit: B, basedOn: A, result: "PASS", summary, findings}`，表示 B 只是对已通过审查的 A 做措辞澄清。`basedOn` 只允许出现在 clarification 中且必须提供；clarification 的 result 只能为 PASS。写入时 CLI SHALL 逐条检查，任一条件不满足即拒绝写入：

          1. `basedOn` 等于写入顺序中最新一条 full-change 意见的 commit，该意见为 PASS，且其 findings 中至少一条以 `QUESTION [` 开头；
          2. A 是 B 的 Git 祖先，且 A 不等于 B；
          3. A 到 B 的提交树差异只允许本 Change 的 `.xirang/changes/<name>/` 目录内的改动，以及 `.xirang/records/<filename>` 下绑定当前 Change 的正式 Record 的新增或更新；重命名按删除旧路径与新增新路径分别判定；
          4. 当前记录尚无任何 Opt 处置（delivered 或 not_performed）。

          同一 A 上 MAY 写入多条 clarification。recordedRevision 大于最新 full-change 的 clarification 为有效 clarification；记录新的 full-change 后，此前的 clarification 全部失效。clarification 不是独立审查：它不能满足任何 Review 门禁或 Opt 后补审，也不能解决任何类别的 FAIL。

          **活动 Record 例外。** CLI SHALL 读取 A、B 的提交树，不使用工作区内容。B 中的例外路径必须是有效文件名、普通 Git 文件且内容为绑定当前 Change 的有效 Design Record；同路径在 A 中若存在也必须满足这些条件。删除 Record、改动其他 Change 或未绑定的 Record SHALL 被拒绝。

          **路径边界判定。** 路径检查 SHALL 以 Git 报告的仓库相对路径为准：从项目目录取得当前 Change 的仓库相对前缀（POSIX `/` 分隔），对 A 到 B 的每个变化路径按完整路径段比较是否位于该前缀之下，不以子串包含判断。Windows 与 POSIX 上对同一提交差异得出相同结论；与 Change 目录同名前缀的其他目录（如 `<name>-old/`）不属于本 Change。

          **Opt 处置与起点。** `xirang quality opt` SHALL 在最新 full-change 为 PASS 时，记录至少一条真实 delivered opinion，或确未运行时带简短非空理由的 not_performed。每条 opinion 保留 opinionId、baseCommit、resultCommit、summary、findings，CLI 校验 opinionId 唯一与 commit 对象存在。实际完成的只读检查或无改动工作 SHALL 使用 delivered；not_performed 仅表示 Opt 确实未运行。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由。已有 delivered 历史 SHALL NOT 被 not_performed 替换；无变更意见继续追加而不覆盖历史。

          baseCommit SHALL 按以下规则承接：

          | 状态 | 期望的 baseCommit |
          |---|---|
          | 无既有交付，存在有效 clarification | 最新一条有效 clarification 的 commit；以 A 为起点被拒绝 |
          | 无既有交付，无有效 clarification | 最新 full-change PASS 的 commit |
          | 有既有交付 | 最近交付的 resultCommit；该交付之后若有基于其结果或后继提交的通过 Review，可承接该最新受审提交 |
          | 同批多条意见 | 逐条承接前一条的 resultCommit |

          承接后续受审提交仅确定起点。结果提交由协调者核对并提交；相等提交不代表过程只读，不同提交形成新交付状态，无需 readonly 字段或提交树比较。

          **Seal。** `xirang quality seal` SHALL 要求最新 full-change 为 PASS、写入顺序中最新一条非 clarification Review 为 PASS、已有 Opt 处置及合法 Seal 声明：commit 存在，canRun 与 testsExpectedToPass 为 true，testScope 与 assessment 非空。存在 baseCommit 不等于 resultCommit 的 Opt 时，取写入顺序中最后一条此类交付 O（同事务按数组顺序）；必须存在当前通过的 full-change 或 incremental 意见 R，满足 R.recordedRevision > O.recordedRevision，且 R.commit 等于 O.resultCommit 或 O.resultCommit 是 R.commit 的 Git 祖先，Seal.commit 必须等于 R.commit。clarification 不能满足这项后审义务。

          没有变更 Opt 时不新增后审义务，之后的无变更意见不改变 O；此时 CLI 不限制 Seal 绑定哪个存在的 commit，由主 Agent 判断。后续变更交付使旧 PASS 不再满足顺序条件；较早的 incremental FAIL 由其后通过的 full-change 覆盖，full-change PASS 之后的 incremental FAIL 在出现新的 PASS 前阻塞 Seal。CLI 记录主 Agent 对最终验证范围的声明及其与实际必需 Review 的 reviewKind 和 commit 关联，不决定风险范围，不存储或评分测试输出与自然语言依据。主 Agent 可认为未受后续改动影响的原测试证据仍适用，但不能把它冒充新测试或 Reviewer PASS；失败、缺失或已确认受影响却未验证的证据不能支撑正向 Seal 声明。CLI 不要求 Quality JSON 单独提交。

          **Status。** `xirang quality status` SHALL 只读解析 v5 Quality JSON，按 reviewKind 报告当前结论与 commit 关联（仅展示当前有效的 clarification，同时报告 basedOn）、未解决 FAIL、Opt 处置、累计审查缺口与 Seal。最新 full-change 缺失或不是 PASS、写入顺序中最新一条非 clarification Review 不是 PASS，或最后一次变更 Opt 缺少满足写入顺序及祖先关联的 full-change/incremental PASS 时为 needs_review；Review 门禁满足但缺少 Opt 处置或 Seal 时为 needs_optimize；所有门禁满足且 Seal 的提交关联及 commit 对象有效时为 all_done。只读 Opt 不单独造成 needs_review；clarification 不改变状态判定。默认输出当前 revision、门禁与具体缺口，不展开历史正文；`--history` 返回完整记录，包括意见 recordedRevision。缺少记录时报告缺失与 revision 0。

          含 `supplemental` 的 v5 记录不符合当前格式；CLI 拒绝读取，不改写文件。新写入的 Reviewer 意见只接受 `full-change` 与 `incremental`。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          下列异常 SHALL 按所列结果处理；门禁失败不推进 revision，原记录保持不变。

          | 情况 | 结果 |
          |---|---|
          | clarification 的 basedOn 不是最新 full-change 的 commit、该 full-change 不是 PASS 或没有 `QUESTION [` 开头的 finding | 拒绝写入，返回对应的稳定诊断，记录不变 |
          | B 不是 A 的后代，或 A 等于 B | 拒绝写入 |
          | A 到 B 有任一变化路径既不位于本 Change 目录内，也不符合活动 Record 例外 | 拒绝写入 |
          | 已记录 delivered 或 not_performed 后再写 clarification | 拒绝写入；主 Agent 改走对 B 的 full-change Review |
          | clarification 带 result FAIL、缺少 basedOn，或其他 reviewKind 带 basedOn | 输入形状非法 |
          | 写入 reviewKind 为 `supplemental` 的意见 | 输入形状非法，记录不变 |
          | 已有 v5 记录的历史中含 `supplemental` 意见 | 格式非法，拒绝读取，不改写文件 |
          | 存在有效 clarification 时首条 Opt 以 A 或更早的 clarification 为 baseCommit | 以提交顺序不合法拒绝 |
          | 无法判定 Git 祖先关系或提交差异 | 报告失败，不当作满足 |
          | commit 不是完整 Git object ID 或不存在 | 拒绝写入 |
          | B 经历史重写变为与原交付无祖先关系的 C | 该 Review 不能沿用原交付关联；拒绝 Seal，不自动补造 Opt 或迁移历史 |
          | 已按旧纯措辞例外记录 not_performed 并 Seal 的 v5 记录 | 保持有效，不迁移，不要求补写 clarification |
          | 记录不可解析、序号非法 | status 非零退出并诊断，原记录保持不变 |
          | v4 及更早的 Quality JSON | 返回 UNSUPPORTED_QUALITY_VERSION 并保留原文件；不迁移、不补造意见顺序、不重写或删除；历史 snapshot、event log、evidence 不解释为新协议结果，不提供活动旧 Change 的升级路径或历史顺序恢复，既有忽略规则和归档保持原样 |
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 下列案例 SHALL 以真实 Git 提交与 Quality JSON 写入顺序判定，并在 Windows 与 POSIX 上得出相同结果。
        acceptanceCases:
          - name: 变更 Opt 缺少后审时拒绝 Seal
            body: Review①→Opt 修改②：缺少后审，拒绝 Seal。Review①→Opt 修改②→Review 通过③且提交关联正确：其他门禁满足时允许 Seal。
          - name: 较早的 incremental FAIL 由其后的 full-change PASS 覆盖
            body: incremental(C1) FAIL→full-change(C3) PASS→Opt not_performed：其他门禁满足时允许 Seal，status 不因 C1 的 FAIL 报告 needs_review。full-change(A) PASS→Opt 修改为 B→incremental(B) FAIL：拒绝 Seal，status 为 needs_review；随后对修正 C 取得 incremental PASS 且提交关联满足时允许 Seal(C)。full-change(A) PASS→Opt 只读交付 A→incremental(D) FAIL：拒绝 Seal。
          - name: Opt 之间穿插 incremental 不影响 Opt 门禁
            body: full-change(A) PASS→Opt 交付 A→B→incremental(B) PASS→Opt 以 B 为 baseCommit 交付 B→C：被接受。
          - name: 只读交付不新增也不抹去后审义务
            body: Review①→Opt 只读检查②：不新增后审义务。Review①→Opt 修改②→Opt 只读检查③：仍须审查②。
          - name: 后审失败修正后 Seal 修正提交
            body: 基线 Review(A) 通过→Opt 交付 B→Review(B) 失败→协调者提交修正 C→Review(C) 通过：B 是 C 的祖先、同类 FAIL 已解决且其他门禁满足，允许 Seal(C)。晚写的旧 A 的 Review 不能覆盖 B。B 经重写历史变为与 B 无祖先关系的 C 时，该 Review 不能沿用 B 的关联，拒绝 Seal。
          - name: Seal 必须绑定后审提交
            body: Review(C) 通过后声明 Seal(D)：即使 D 存在，也不满足本次后审提交匹配，拒绝 Seal。仅 Quality 记录推进 HEAD 不要求把 Seal 改绑到新 HEAD。
          - name: 措辞澄清后从澄清提交开始首次 Opt
            body: 'full-change 对 A 为 PASS，findings 含 `QUESTION [quality / Business Logic: "交互调用"]`。B 是 A 的子提交，只改动 `.xirang/changes/demo/elements/quality.md` 与 `.xirang/changes/demo/records/demo.coverage.json`。写入 `{reviewKind: "clarification", commit: B, basedOn: A, result: "PASS"}` 被接受；随后 baseCommit 为 A 的首条 Opt 被拒绝，baseCommit 与 resultCommit 均为 B 的无改动交付被接受；Seal(B) 在其他门禁满足时被接受，不要求对 B 另做 full-change Review。'
          - name: 多次澄清以最新澄清提交为起点
            body: A 的 full-change PASS 含 QUESTION。依次写入 clarification(B, basedOn A) 与 clarification(C, basedOn A)，C 是 B 的后代且 A 到 C 只改动本 Change 目录。首条 Opt 以 B 为 baseCommit 被拒绝，以 C 为 baseCommit 被接受。
          - name: 不满足条件的澄清被拒绝
            body: 以下每种情况单独发生时，clarification 写入都被拒绝且 revision 不变：A 的 full-change PASS 没有 QUESTION；B 改动了 `src/core/quality/engine.ts`；B 改动了 `.xirang/changes/demo-old/tasks.md`；B 等于 A；B 不是 A 的后代；已记录 not_performed；A 之后又记录了对 D 的 full-change，而 basedOn 仍为 A。
          - name: 只接受提交树中绑定当前 Change 的 Record
            body: 对 Change `demo`，B 新增绑定 `demo` 的有效 Record，或更新 A 中已绑定 `demo` 的 Record，其他改动只在本 Change 目录内时可以写入澄清。若 B 改动了另一个 Change 的 Record、未绑定 Record、删除了 Record，或把 A 中属于他处的 Record 改绑为 `demo`，则拒绝且不写入；即使工作区另有同名且正确绑定的文件，结果仍不变。
          - name: 新的完整审查使旧澄清失效
            body: clarification(B, basedOn A) 已记录，之后对 D 记录 full-change PASS。首条 Opt 必须以 D 为 baseCommit；以 B 为 baseCommit 被拒绝。
          - name: 澄清不能替代 Opt 后补审
            body: clarification(B, basedOn A) 后，Opt 交付 B→C 且 C 不等于 B。只有 clarification 时 Seal(C) 被拒绝；对 C 取得 incremental 或 full-change PASS 后，Seal(C) 在其他门禁满足时被接受。
          - name: 不同平台对 Change 目录边界判定一致
            body: Change 名为 `demo`。在 Windows 上 Change 目录为 `.xirang\changes\demo`，Git 报告变化路径 `.xirang/changes/demo/tasks.md`：判定为本 Change 内；报告 `.xirang/changes/demo-old/tasks.md`：判定为本 Change 外。POSIX 上对同一提交差异得出相同结论。
          - name: Status 报告门禁与历史
            body: 基线 PASS、变更 Opt、无后审：needs_review。后审顺序有效但审查的是旧基线提交：仍为 needs_review。只读 Opt 且基线有效、Seal 缺失：needs_optimize。clarification(B, basedOn A) 已记录、无 Opt：仍为 needs_optimize，并报告 clarification 的 commit 与 basedOn。默认查询只给当前概况，`--history` 返回全部历史意见和写入序号。
          - name: 合并后的 reviewKind
            body: 对失败 full-change 后的修正提交写入 reviewKind 为 `incremental` 的意见被接受；同一意见以 `supplemental` 写入时以输入形状非法拒绝，revision 不变。含 `supplemental` 的 v5 记录不符合当前格式；CLI 拒绝读取，不改写文件。
          - name: 旧版本记录保持原样
            body: Change 目录中存在 schemaVersion 为 4 的 Quality JSON：任一 quality 子命令返回 UNSUPPORTED_QUALITY_VERSION，文件内容逐字节不变。
  element:quality-orchestration:
    declaration:
      identity: quality-orchestration
      kind: element
      parent: quality
      title: Quality Orchestration
      definition: Quality Orchestration 是 Quality 的 Review、Opt 检查与授权实施及 Seal 提示协议，独立承载协调者的范围、等待、后续投入、Git 恢复、提交与最终声明编排。它区分实现、独立审查和确定性记录责任，供 Apply 与 Archive 共用；不替 Reviewer 作结论，不让 CLI 自主选择优化工作。
    sections:
      - name: Coordinator 角色声明
        body: |-
          Quality 提示词 SHALL 区分主 Agent、Optimizer、Reviewer 与 CLI：主 Agent 在委派前确保待审实现已提交且受托工作所需测试已运行通过，选择 `reviewKind` 与非冲突质量维度、处理输入错误和修正、等待并合并 Reviewer 结论、决定 Opt 和最终 Seal；Reviewer 与 Optimizer 是携带完整息壤协议的 Xirang 子代理，自行取得所需的 Change、目标语义、证据与规则，其行为由各自协议规定，主 Agent 只按其制品 description 所列字段委派；CLI 只负责 v5 opinion、Opt disposition、Seal 的确定性记录和门禁。主 Agent 和 Opt 的判断不能代替必需独立 Review。每次 Review 前所需测试指覆盖被审改动及其可能影响范围的测试；无法界定该影响时运行全量测试。

          面向当前执行者的提示词 SHALL 使用直接祈使或 you，不用 The main Agent 含混自指；内部角色指向另一协调角色时保留明确角色区别，不机械全局替换。
        acceptanceCases: []
      - name: 阶段模式标签
        body: |-
          quality 工作流提示词 SHALL 使用 mode label 标记主要阶段切换，以提示认知上下文切换。Mode label SHALL NOT 应用于 checkpoint 子状态；这些只是单一 `[Mode: Checkpoint]` 认知模式内的实现分支。

          - **主要阶段切换带有 mode label**

            - 工作流从证据准备切换到 reviewer 委派
            - step header SHALL 包含 `[Mode: Delegate Review]`
            - mode label SHALL 作为 step number 的前缀

          - **Checkpoint 子状态不单独使用 mode label**

            - 工作流处于 checkpoint 管理阶段
            - 单个 checkpoint 状态 SHALL NOT 获得独立 mode label
            - SHALL 在 `[Mode: Checkpoint]` section 内描述
        acceptanceCases: []
      - name: 显式 subagent delegation 指令
        body: 主 Agent SHALL 只按 Reviewer、Optimizer 制品 description 所列字段委派，字段即委派的全部内容；保证清单、字段之外的审查或优化指示，以及主 Agent 对证据的结论不进入委派。`incremental` 委派的审查对象为 Opt 后的累计工作、基线缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的已完成目标。可并行委派多个维度，但同轮委派 SHALL 分工不冲突、每个 `full-change` 维度覆盖整个累计 Change；收齐有效结果后由主 Agent 合并为一条 Review opinion，保留重要结论与修正，任一必需维度失败或未解决时不能 PASS。错误委派或 HEAD 变化交回重新委派，不写 FAIL opinion。
        acceptanceCases: []
      - name: Subagent 超时和等待规则
        body: |-
          受托子代理的等待 SHALL 由 common 的回合与授权规则承担，quality 提示词不另行重复：等待会唤醒本会话的受托子代理时结束回合，终止受托子代理须先取得用户同意；Review 一轮在收齐各必需维度的有效意见前不记录，缺失或无效意见既不算 PASS 也不算 FAIL。息壤不设子代理默认等待预算；一次工具等待超时或仅经过一段时间，不构成失败，也不触发询问。有用户明确约定的提醒则遵守该约定。

          - **Subagent 未及时返回**

            - subagent 在预期时间内没有返回
            - coordinator SHALL NOT 将其视为失败
            - SHALL 继续等待
            - SHALL NOT 在收到结果前进入 payload 校验

          - **用户约定的提醒**

            - 用户明确要求「十分钟后告诉我」时，主 Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。
        acceptanceCases: []
      - name: Checkpoint 协议使用有序执行步骤
        body: 共享 reference SHALL 说明优化前独立 Review 和可恢复基线、按需中间保存、所需验证全部通过后的最终成功状态。失败可局部修正或撤销并保留可靠工作，不要求每方向 commit 或失败整批 reset/clean。恢复 SHALL 保留代码、commits/checkpoints、当前记录及全部历史；不能确认局部恢复则恢复可确认基线，再不能确认则停止。优化中断后 SHALL 在主 Agent 确认旧写入者已停止后核对原委托、最近进度与磁盘差异，默认继续同一委托；意外中断可能没有最终保存。记录 A 已完成而磁盘有半成品 B 时，检查 B 和相互影响后继续、修正或撤销，不直接判 B 完成或自动丢弃 A/B。未记录、未验证或过期证据需补查；归属或恢复可靠性不明时停止并交回主 Agent。只有主 Agent 主动开始新探索才建新委托。
        acceptanceCases: []
      - name: 语言一致性
        body: |-
          quality 工作流中新增或修改的 prompt text SHALL 使用与现有模板一致的语言。Mode label SHALL 使用 `[Mode: ...]` 形式。

          - **Mode label 使用固定形式**

            - quality prompt 被组装
            - 所有 mode label SHALL 以 `[Mode: <Label>]` 形式出现
        acceptanceCases: []
      - name: Git recovery 与 Seal 顺序
        body: |-
          通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

          实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

          每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

          Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

          失败 Review 的修正 SHALL 形成新 Git commit，并按修正审查流程复审；基线缺陷修复必须经针对修复及影响的 incremental Review。通常 Seal 绑定符合意见顺序及提交关联的受审 commit。纯措辞裁定满足 `apply-quality-integration` 定义的条件时，协调 Agent 提交 B 并写入 `basedOn` 为 A 的 clarification，再以 B 为首次 Opt 基线默认 inspection；原 full-change PASS 仍绑定 A，clarification 不计作独立审查。恢复或直接进入 Opt、Seal 时，以已记录的 clarification 与 Git 中的 B 及当前证据为据，不以理由文字或受审 A 替代；无法确定 B 或证据不适用时返回核验或审查，不写 Seal。CLI 不比较 HEAD/工作区或执行测试，Archive 只检查有效记录的 Seal commit 存在。
        acceptanceCases: []
      - name: 失败 full-change Review 后的修正审查
        body: |-
          full-change Review 失败、修正已提交且所需测试已运行后，主 Agent SHALL 先取得针对修正的 incremental Review，再取得 full-change Review：

          1. 续用给出失败意见的 Reviewer（每个失败维度各一）做 incremental Review，不新建 Reviewer，按其制品 description 所列字段委派，审查对象为所处理的 findings 及其所在 commit。Reviewer 按自身协议重读该 commit 到 HEAD 的差异，确认每条 finding 已解决且修正未破坏受影响行为；同一机制可达的其他情况按共享保证检查判断。
          2. 合并后的意见以 `incremental` 记录在实际受审 commit 上。意见为 FAIL 时，修正后再次续用同一 Reviewer。
          3. incremental Review 通过后，委派新的 Reviewer 做 full-change Review，SHALL NOT 续用此前的 Reviewer。Seal 仍要求最新 full-change Review 通过。
          4. 该 full-change Review 失败时，从第 1 步重复。
        acceptanceCases: []
  element:quality-writeback:
    declaration:
      identity: quality-writeback
      kind: element
      parent: quality
      title: Quality Writeback
      definition: Quality Writeback 是 Quality opinion 与 Seal 声明的唯一持久化能力，负责单一 Git-tracked JSON record 的原子更新、CAS revision 与 Review/Opt 历史保留。它不修改 `tasks.md`、不保存代码快照或测试输出、不维护额外 log/evidence 文件；修正与任务状态由主 Agent 处理。
    sections:
      - name: CRITICAL 不一致触发回写
        body: 当 Review 发现 CRITICAL 级 spec-code 不一致时，Reviewer SHALL 在 Review opinion 中报告证据与 Required Corrections。Quality/CLI SHALL NOT 自动取消 `tasks.md` 中的 `[x]` 或写入修正清单；主 Agent 判断问题后自行处理代码、任务状态及所需制品更新，并为修正提交新 Git commit 后重新 Review。
        acceptanceCases: []
      - name: Required Corrections 清单生成
        body: Review opinion SHALL 保留结构化 findings 与 Required Corrections，供主 Agent 判断和处理。主 Agent SHALL 决定是否将修正加入或更新 `tasks.md`，并负责修复及其提交；Quality/CLI 不根据 severity 推断任务是否完成，不自动追加 task checkbox，也不替代主 Agent 判断 `artifact_fix` 或 `code_fix` 的实际处理。
        acceptanceCases: []
      - name: 状态快照持久化
        body: |-
          每个 Change SHALL 仅以 .xirang/changes/<change>/.quality.json 持久化 Quality。记录包含 schemaVersion: 5、Change identity、单调递增 revision、Review opinions、Opt 处置/意见及当前 Seal；每条 Review/Opt opinion 有正整数 recordedRevision，等于写入它的成功事务 revision，不大于记录 revision。每次成功写入全局 revision 增加一，失败不增加；CLI 在同一锁、CAS、原子事务内分配并保存序号，调用方不传意见序号。多条 Opt 在同事务共享 recordedRevision，按数组保留顺序；跨事务先后用 revision，不新增时间戳或独立计数器。

          CLI SHALL 校验意见序号与记录 revision 的一致性及各历史数组的顺序，不接受缺失、非法或越界序号。使用 Node.js path API 定位、同目录临时文件与原子 rename 写入；CAS 冲突保留原文件。Windows、macOS、Linux 同样保留历史和事务原子性。v4 及更早格式保持原字节并明确拒绝，不转换为 v5。
        acceptanceCases: []
      - name: append-only 历史日志
        body: |-
          Review opinion 与已记录的 Opt opinions SHALL 按追加历史保留在同一 JSON 中，不另建 append-only event log 或重复全量 snapshot。新 opinion 不得覆盖既有 opinion；当前 Seal 是单一声明字段。提交旧 revision 时 SHALL 拒绝更新，不得静默覆盖并发写入。

          已交付 Opt 历史 SHALL NOT 通过改写 not_performed 清除；无变更交付追加真实意见，也保留此前累计审查义务。
        acceptanceCases: []
      - name: 质量记录的受控轮换
        body: 新协议 SHALL NOT 提供旧记录迁移或轮换：不读取、不转换、不重写、不删除 `.quality-state.json`、`.quality-log.jsonl`、`.quality-lock`、`.quality-evidence/` 或历史归档。既有 `.gitignore` 规则与旧文件保持原样。没有 `.quality.json` 时按新协议记录缺失处理，不把旧 Review、Opt、测试或 Checkpoint 记录解释为新协议证据。
        acceptanceCases: []
      - name: 必要持久化边界
        body: Quality JSON SHALL 仅持久化 Review opinions 历史、Opt opinions 或明确不做 Opt 的理由，以及当前 Seal 声明和 CAS revision。Review 与 Opt opinions 按其确认的 Git commit 关联；Seal 记录主 Agent 声明的 commit、`canRun`、`testsExpectedToPass`、测试范围和 assessment。CLI 不持久化委托进度、代码 manifest、恢复位置、测试输出、重复状态快照或泛化操作日志；代码修改、失败尝试和恢复由 Git 承载。
        acceptanceCases: []
  element:realization:
    declaration:
      identity: realization
      kind: perspective
      parent: project.root
      title: Realization
      definition: Realization 是将项目意图落实为项目状态的 Perspective，独立建模以从推进过程与协作结构两个互补角度组织 Semantic Model 构建和 Change 演进。在推进过程上，它通过 Semantic Model Build 构建或重建 Semantic Model，通过 Change Realization 将已授权 Change 落实为项目新状态并收束；在协作结构上，由 Participants 承担授权、判断与编排，由 Interaction Surfaces 提供配置、呈现与确定性操作。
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
      - name: 在每次 Apply 修改后执行
        body: 普通 Apply 完成所有目标与 Required Corrections 后 SHALL 在 Opt 前执行 `full-change` Review；被审查实现 SHALL 先提交为 Git commit 且本次所需测试已由主 Agent 运行通过。在此之前，主 Agent 可对建立或影响关键路径保证的一组已完成目标发起可选的提前部分审查，以 `incremental` 委派并写入 Quality；它不替代本 Section 规定的任何 Review。full-change Review 不通过时，主 Agent SHALL 处理修正、形成新的修正 commit，先对修正执行 `incremental` Review，通过后再执行新的 full-change Review，直到 full-change Review 通过；修正流程以通过的 full-change Review 收口。Opt 后累计保留且尚未审查的变更 SHALL 在 Seal 前通过 full-change 或 incremental Review，主 Agent 按累计影响选择范围，可累计多批后审查或提前审查，不能以低风险免审；完整 Review 漏掉的既有 Change 缺陷经修复后 SHALL 执行针对缺陷修复及其影响的 `incremental` Review。
        acceptanceCases: []
      - name: 读取完整评估依据
        body: |-
          Review SHALL 读取 Semantic Model、Change、当前项目状态与项目证据。

          - **Reviewer 形成判断**

            - Review 获取输入
            - 四类依据共同支持结论
        acceptanceCases: []
      - name: 评估目标实现质量
        body: |-
          Review SHALL 在受托质量维度内评估完整性、正确性、一致性、项目约束和必要清理。`full-change` 覆盖完整累计 Change；`incremental` 覆盖委托中指定的改动及其受影响行为，指定对象为 Opt 后的累计改动、完整 Review 漏掉的原有 Change 缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的一组已完成目标。审查失败 Review 后的修正时，incremental Review 确认每条所处理的 finding 已解决，修正代码及同一机制可达的其他代码没有类似问题，且修正未破坏受影响行为。按维度分工时，每位 `full-change` Reviewer 在自己的维度内仍审查完整 Change；委派覆盖不到完整 Change 时交回主 Agent 重新委派，不产生 FAIL opinion。主 Agent收齐维度结论后合并为一条意见，失败或未解决的必需维度不得合并为 PASS。

          Review SHALL 按 Apply 与 Reviewer 共用的保证检查标准，审查受托范围内的全部保证；发现某一情况失守，不结束对该保证或其他保证的检查，并按失守机制完整报告该机制在保证覆盖范围内影响的情况；所有失守或缺少证据的情况都须报告。

          Review SHALL 在受托范围核实补丁是否只是掩盖失守；单次未复现不是修复证据。移除行为或替换已有实现时，独立检查旧职责是否仍被实现及用户数据的处置是否超出授权，即使专用旧入口没有进入 diff。
        acceptanceCases: []
      - name: 先证据后结论
        body: |-
          Review SHALL 只以充分且适用于受审 commit 的可信证据判定通过；完成声明、任务勾选或主 Agent 的判断都不构成证据。Review 先判定关键路径保证，再判定边界情况。

          Reviewer 能自行取得的证据由其独立取得，包括重跑无副作用的检查；有副作用的真实操作（如写入真实账号、触发外部验证）不由 Review 执行，Review 审查 Apply 提供的绑定 commit 的证据。依赖外部系统的关键路径保证缺少真实环境证据时，Review 判为证据缺口，不以夹具结果代替。

          - **只有完成声明**

            - 当前状态缺少覆盖目标行为的证据
            - Review 不推测通过
        acceptanceCases: []
      - name: 输出 Required Corrections 或证据缺口
        body: |-
          证据缺失、证据矛盾或实现不符合目标时，Review SHALL 输出 Required Corrections 或明确证据缺口。

          - **发现阻塞问题**

            - 当前实现未满足门禁
            - 问题返回 Apply

          每个问题 SHALL 标明所违反的保证，并报告有证据的原因；未确定根因不妨碍报告已证实的故障。

          Contract 或 design 决定的措辞存在多种合理读法时，Review SHALL 按明确承诺的读法判定，并把较宽读法作为范围问题与阻塞问题分开报告；保证的覆盖范围无边界时，同样作为范围问题报告并按有界读法判定。范围问题本身不构成 Required Correction，由主 Agent 交用户裁定。
        acceptanceCases: []
      - name: 通过状态具备 Checkpoint 资格
        body: 基线 Review 通过后，项目状态 SHALL 具备 baseline checkpoint 资格。优化中的 Review 通过仅满足其实际范围内的独立验证要求，最终 successful checkpoint 仍以主 Agent 确定的全部验证通过且证据当前为条件。
        acceptanceCases: []
      - name: 结论绑定被评估状态
        body: |-
          Review opinion SHALL 关联实际审查 checkout 的 HEAD Git commit、`reviewKind`、`result`、`summary` 与 `findings`。Reviewer 从不可变 `baseCommit` 与 HEAD 的提交树差异定位累计 Change。审查所在 checkout SHALL 在委派时干净：`git status --porcelain` 为空，唯一例外是实际 checkout 中本 Change 的 `.quality.json`；Reviewer 读取的实现、运行的测试与 `xirang expected` 投影因此都对应所审提交。主 Agent 在审查期间还要继续修改项目时（Apply 中的提前部分审查），SHALL 让 Reviewer 在以所审提交新建的独立 detached 检出中审查；其他 Review 在实际 checkout 中进行，一轮全部意见返回前不修改该 checkout。送审前主 Agent SHALL 先提交被审工作及 Apply 准备时纳入基线的文件；仍有不属于本 Change 的未提交改动时停止并询问用户如何处理，不改用 detached 检出代替。主 Agent 记录意见前 SHALL 复核审查 checkout 的 HEAD 未变且仍然干净，否则该意见无效，须对干净状态重新审查。HEAD 在审查期间变化时停止并报告主 Agent，不返回意见；后续实现改变不得重绑旧意见。提前部分审查可在固定于本 Change 分支某一提交上的独立检出中进行，其 `incremental` 意见写入 Quality，但不满足 Opt 门禁或 Seal 的完整审查门禁。只有通过的 `full-change` Review 才允许进入 Opt 或满足 Seal 的完整审查门禁。

          - **审查期间修改了 Delta**
            - 主 Agent 委派 full-change Review 后、意见返回前，在实际 checkout 中修改了本 Change 的 Delta 文件而未提交
            - 记录前复核发现 checkout 不干净，该意见不写入 Quality；主 Agent 处理改动后对干净状态重新委派

          - **送审前出现无关改动**
            - 实现已提交，实际 checkout 中出现一个不属于本 Change、也未在准备时纳入基线的未提交文件
            - 主 Agent 不委派 Review，停止并询问用户如何处理该文件
        acceptanceCases: []
      - name: 修改后重新 Review
        body: |-
          失败的 full-change Review 修正 SHALL 形成不同 Git commit，先通过针对修正的 incremental Review，再通过新的 full-change Review；incremental Review 失败时继续修正并再次接受 incremental Review。Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

          已确认的基线缺陷修复 SHALL 接受针对该修复及其影响的 incremental Review。incremental 意见只证明委托中指定的对象及其影响。Seal 前，写入顺序中最新一条 Review（不含 clarification）SHALL 为 PASS：较早的 incremental FAIL 由其后通过的 full-change Review 覆盖，full-change PASS 之后的 incremental FAIL 在出现新的 PASS 前阻塞 Seal。主 Agent SHALL 以覆盖该失败对象的 Review 解决 FAIL，不以针对其他对象的 incremental PASS 代替。后续意见绑定真实受审 commit。
        acceptanceCases: []
      - name: 独立于实现结论评估
        body: |-
          Review SHALL 由 Reviewer 独立执行，不依赖实现对话的结论或主 Agent 的判断。full-change Review 失败后对修正的 incremental Review 续用给出该失败意见的 Reviewer（每个失败维度各一），在其原上下文中进行；该 Reviewer SHALL 重新读取失败意见所审 commit 到当前 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆。其他 Review 由新的 Reviewer 执行；修正后的 full-change Review SHALL 由新的 Reviewer 执行，不续用此前的 Reviewer。

          Review SHALL 独立判断当前受审状态。判断同一承诺是否再次失守时，以有关提交和当时契约为据，不将后来引入的回归误报为前轮遗漏。
        acceptanceCases: []
  element:reviewer:
    declaration:
      identity: reviewer
      kind: element
      parent: internal-agents
      title: Reviewer
      definition: Reviewer 是从受托 checkout 的 HEAD 独立取得已提交证据、判断项目实现是否符合 Expected Semantic Model 的只读 Internal Agent，独立于实现者与主 Agent 的风险决策。它按 full-change 或 incremental 委托（含 Apply 中途的提前部分审查）评估实际相关工作并交付绑定所审查 commit 的 opinion、Required Corrections 或证据缺口；不修改项目或任务，也不决定优化价值与最终验证范围。
    sections:
      - name: 独立取得 Review 证据
        body: |-
          Reviewer SHALL 从主 Agent 提供的 `changeName`、绝对 `projectRoot`、`reviewKind` 与选定的质量维度独立取证；`incremental` 指明委托的审查对象：选定的累计 Opt 工作、基线缺陷的修复、失败 Review 后的修正及其所处理的 findings，或 Apply 中途提前部分审查所选的一组目标。`projectRoot` 指向实际被审查的 checkout：通常为 Change 隔离元数据记录的 checkout，提前部分审查时也可以是固定在本 Change 分支某一提交上的独立检出。`changeDir` 从该目录与 `changeName` 得出。Reviewer 从该 checkout 的 HEAD 读取审查 commit，从 Change 的隔离元数据读取 `baseCommit`，以 `git diff <baseCommit> HEAD --name-only` 定位累计 Change，以 HEAD 的已提交内容及必要的 Semantic Model、Change 与项目证据判断，不以未提交工作区内容、实现对话的结论或主 Agent 的判断替代证据。Reviewer SHALL 根据累计差异、相关 Semantic Model 关系、仓库搜索和 Section 关键词主动识别并读取相关实现与测试文件，包括未修改文件；每个判定相关的文件均在判断前读取。

          Reviewer 被续用于审查失败 Review 后的修正时，SHALL 重新读取失败意见所审 commit 到当前 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆。

          Reviewer SHALL 在返回前核对 HEAD 是否仍为开始时取得的 commit。审查 checkout 除本 Change 的 `.quality.json` 外存在未提交改动时，委派无效。输入、Git 基线或委派无效，或者审查期间 HEAD 变化时，停止并向主 Agent 报告原因，不生成 opinion；有效审查的结论仅适用于实际审查的 commit 和受托工作。

          Reviewer SHALL 独立核实当前契约覆盖的连续行为，对结论所依据的受审状态负责，不用历史意见替代当前证据。

          Reviewer SHALL 在诊断失败或检查修复是否只掩盖症状时读取 `.xirang/references/debugging/diagnosis.md`，即使测试已变绿；同一机制的受影响案例仍须独立核查并报告。核对 Change 与 Expected Semantic Model 后，若现有职责全部或部分不再属于其当前实现位置，读取 `.xirang/references/implementation/code-retirement.md`。即使提交没有触及应退役的旧位置，或对外行为不变，也适用。可达性和剩余职责是核查结果而非读取条件。Reviewer 独立核查旧职责是否退役、旧要求是否仍在 diff 之外的位置生效、数据处置是否越权；只报告证据，不修改实现。
        acceptanceCases: []
      - name: 交付结构化 Review 结论
        body: |-
          Reviewer SHALL 向主 Agent 交付包含 `reviewKind`、所审查 HEAD 的 `commit`、`result`、自然语言 `summary` 与 `findings` 的 Review opinion。`full-change` 在受托质量维度内审查完整累计 Change；`incremental` 审查委托中指定的改动及受影响行为，指定对象为累计 Opt 改动、完整 Change Review 漏掉的原有 Change 缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的一组目标。多个质量维度由主 Agent 汇总为一条意见；Reviewer 不把自身或 Opt 的测试结果当作其他维度已审查的证明。阻塞问题和证据缺口交由主 Agent 处理。

          Reviewer SHALL 对意见的证据范围负责：先判定关键路径保证，再判定边界情况；审完受托范围内的全部保证，按失守机制报告所有失守或缺少证据的情况，写明每个机制确认失守、检查后成立与未能检查的部分；每个问题标明所违反的保证，说明预期、实际结果与可证明的原因，同一保证此前失守过时予以注明；根因未定时明确区分已证实的故障和待验证的假设。要求的行为缺少可信证据时报告 CRITICAL；仅缺持久测试不构成 CRITICAL，行为已有可信证据且持久测试明显能防止回归时报告 WARNING。措辞存在多种合理读法或保证边界为开放式时，以范围问题单独报告，交主 Agent 转用户裁定，不计为失守。证据类问题写明当前实现产生的结果、能穿过现有验证的合理回归及现有证据覆盖到哪一步。
        acceptanceCases: []
      - name: 保持只读且不修改项目与任务
        body: Reviewer SHALL 只读审查，不修改项目、Change 制品、`tasks.md`、Quality JSON、Checkpoint 或 Git history，也不创建或恢复代码状态。Reviewer SHALL NOT 执行有副作用的真实操作，如写入真实账号或触发外部验证；它审查主 Agent 提供的证据，只重跑无副作用的检查。可用工具不限制上述职责；发现问题只返回评估结果，后续修正与任务状态由主 Agent 负责。
        acceptanceCases: []
  element:reviewer-protocol:
    declaration:
      identity: reviewer-protocol
      kind: element
      parent: review
      title: Reviewer Protocol
      definition: Reviewer Protocol 定义 Reviewer 角色与只读约束、commit-bound 输入合约、6 步验证协议、严重性阈值与证据标准、验证维度、结构化 Review opinion 输出合约及跨工具 skill 路径兼容。
    sections:
      - name: Reviewer 角色与硬约束
        body: "`xirang-reviewer` SHALL 独立检查受托质量维度内的最终已提交实现，逐项引用判断证据，不依赖实现对话的结论、Apply 的完成声明或主 Agent 的判断，不修改项目状态。生成的角色说明 SHALL 声明 Reviewer 的独立性而不声明 clean context；是否续用 Reviewer 由主 Agent 的委派指导决定；被续用审查修正时的审查要求由 Reviewer 协议承载。生成的 Role 起始段 SHALL 使用已确认的字面指令 `The main Agent supplies changeName, absolute projectRoot and reviewKind, plus any selected quality dimensions in the delegation. Derive changeDir from projectRoot and changeName.`；随后使用已确认的字面说明 `For every reviewKind, use the baseCommit-to-HEAD diff to identify the cumulative Change and committed HEAD contents as evidence. Full-change Review assesses the entire Change. Incremental Review assesses the assigned changes and their affected behavior: cumulative post-Opt changes, the repair of a Change defect missed by full-change Review, the corrections made after a failed Review, or a group of completed goals selected for early partial Review during Apply.`。Reviewer 可使用主 Agent 可用的工具，包括用户提供的检索工具，但工具能力不构成写入授权。Reviewer 不执行 Propose 已由 CLI 完成的 Expected Semantic Model 结构合法性复检；实现与已确认设计冲突时 SHALL 报 CRITICAL，不因代码注释解释偏离而降级。"
        acceptanceCases: []
      - name: Reviewer 输入合约
        body: |-
          生成的 Reviewer 制品 description SHALL 列出主 Agent 委派的全部字段：`changeName`、所审 checkout 的绝对 `projectRoot`、`reviewKind`、可选的质量维度、`incremental` 的审查对象、限定本次 Review 的用户裁决，以及 Reviewer 无法自行复现的证据（文件路径与 commit）。主 Agent SHALL 只按这些字段委派；`changeDir` 由 Reviewer 从 `projectRoot` 与 `changeName` 推导，目标 commit 从 HEAD 确定。`reviewKind` 只接受 `full-change` 或 `incremental`。Reviewer 从 HEAD 确定目标 commit，从隔离元数据取得 `baseCommit`，用两棵提交树的累计差异导航，以已提交 HEAD 内容作为实现证据。无效位置、无效 `reviewKind`、缺失/无效基线或 HEAD、`full-change` 委派仅覆盖部分 Change 时 SHALL 停止并报告委派错误，不提交 FAIL opinion；一个质量维度内覆盖整个 Change 的 `full-change` 委派有效。审查开始与结束的 HEAD 不同也 SHALL 停止并报告，由主 Agent 对新 HEAD 重新委派。Reviewer 开始审查时 SHALL 以 `git status --short` 确认审查 checkout 干净；除本 Change 的 `.quality.json` 外存在任何未提交改动（包括正式模型、Change 制品、实现或测试）时，报告委派错误，不返回意见。

          Apply 中途提前部分审查的 `incremental` 委派 SHALL 指明需审查的目标并标明为提前部分审查。此时 Reviewer 除接受与隔离元数据一致的 checkout 外，也接受 HEAD 为 `baseCommit` 的后代且为隔离元数据所记 `branchName` 祖先的独立检出；不满足时报告委派错误。其他 `incremental` 委派不接受该独立检出。Reviewer 审查指定目标及其影响的行为，以相同结构返回 `reviewKind` 为 `incremental` 的意见。启动目录与 `projectRoot` 一致、审查 checkout 干净、审查期间 HEAD 不变等其他输入规则同样适用。

          `incremental` 委派 SHALL 指明审查对象：所选的累计 Opt 工作、所审修复对应的基线缺陷、失败 Review 后的修正，或提前部分审查所选的目标。主 Agent 用已有标识或简短行为描述区分同一 HEAD 上的不同对象；Reviewer 自行定位提交中的实现并追踪影响。审查失败 Review 后的修正时，主 Agent 续用给出该失败意见的 Reviewer，审查对象为所处理的 findings 及其所在 commit；Reviewer 重新读取该 commit 到 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆，确认每条 finding 已解决且修正未破坏受影响行为。定向委派缺少对象或所指不清时，报告委派错误，请主 Agent 澄清，暂不返回意见。

          - **同一提交含两项基线缺陷的修复**
            - 同一 HEAD 修复 A、B 两项缺陷，主 Agent 仅指定 A 的修复作 incremental 审查
            - Reviewer 从该 HEAD 独立审查 A 的修复及其影响；只给出审查类别和质量维度而无法区分 A、B 时，请主 Agent 澄清

          - **Windows 上的独立审查检出**
            - 在 Windows 上以 `git worktree add --detach` 建立提前部分审查检出
            - `projectRoot` 使用该检出在本平台上的原生绝对路径，Reviewer 以规范化路径比较启动目录与 `projectRoot`

          - **委派时 checkout 不干净**
            - 实际 checkout 的 HEAD 与委派一致，但本 Change 的 `elements/` 下有未提交改动
            - Reviewer 报告委派错误并指出未提交路径，不运行 `xirang expected` 作为目标依据，也不返回 Review opinion

          - **只有 Quality 记录未提交**
            - 上一轮意见写入后，`.quality.json` 是唯一未提交文件
            - Reviewer 正常审查
        acceptanceCases: []
      - name: 6 步验证协议
        body: |-
          Reviewer SHALL 对 `full-change` 中每个 Delta Section、`incremental` 中受托对象（含提前部分审查所选目标）与受影响行为执行 Locate → Read → Analyze → Cite → Judge → Explain。`full-change` 的质量维度可分工，但每个受托维度均覆盖完整累计 Change。Reviewer SHALL 依累计差异、Semantic Model 关系、仓库搜索和 Section 关键词主动发现关联的实现与测试文件，在正面或负面判断前读取每个相关文件，包括未修改的调用方；不要求遍历全仓库所有文件。PASS 需要明确的可引用的最终状态证据；文件内容判断引用文件位置，缺失性判断引用搜索与空结果，不以 diff hunk 单独证明行为。

          Reviewer SHALL 先依据当前契约、受审提交及行为证据独立检查，形成当前判断后再核对相关历史意见及对应提交。`Recurs:` 仅引用 Quality 已记录的 Review 意见。某条 finding 涉及的保证在此前意见中失守过时，SHALL 在该 finding 中加入 `Recurs: <此前 commit>`，并说明证据支持的原因：修正不完整、此前已可见的遗漏、后来引入的回归或需求变化；不以历史意见充当检查清单或当前证据。Reviewer SHALL 在判断证据前取得项目的证据与测试质量指导；在本角色上下文已加载且仍现行时复用。
        acceptanceCases: []
      - name: 严重性阈值与证据标准
        body: |-
          Reviewer SHALL 从受托范围内的目标 Contract 及其 Acceptance Cases 独立确定当前提交的承诺，不以上游列项为界。分别报告已观察到的违约与证据不足；不另行交付一份保证清单。

          Reviewer SHALL 按证据与测试质量指导，以可观察行为与可信证据判断，而不以 Acceptance Case 与测试文件一一对应。要求的行为没有可信证据时报告 CRITICAL，意见为 FAIL；结果在显然的行为突变下仍不变的测试或检查不构成可信证据。仅缺少持久测试不构成 CRITICAL：行为已有可信证据且持久测试明显能防止回归时，在 `findings` 中报告 WARNING，允许意见为 PASS，并交主 Agent 和用户判断是否补测试。实现与目标行为矛盾、设计决定被违背或存在未由 goal、Delta Section、design 决定覆盖的 Change 行为改动时报告 CRITICAL。Reviewer SHALL 判断证据能否发现行为回归，而不以测试通过本身或目标复选框代替充分证据。证据类 finding SHALL 写明当前实现产生的结果、能穿过现有验证的合理回归，以及现有证据覆盖到哪一步。

          Reviewer SHALL 先判定关键路径保证（承载 Change 所交付改进的保证），再判定边界情况。保证边界外的情况不作为阻塞问题；顺带注意到时至多在 `findings` 中报告 WARNING。Reviewer SHALL NOT 执行有副作用的真实操作，如写入真实账号、触发短信验证或弹出打扰用户的窗口；它审查 Apply 提供的证据，只重跑无副作用的检查。依赖外部系统的关键路径保证缺少真实环境证据时报告证据缺口，不以夹具结果代替。

          措辞存在多种合理读法时，Reviewer SHALL 按明确承诺的读法判定，并把较宽读法以 QUESTION 报告；只有 QUESTION 时意见可为 PASS。明确承诺的情况缺少可信证据或被违反时仍为 CRITICAL，不得以 QUESTION 降级。保证边界按共享保证检查判定为开放式时，即使 Contract 或 design 决定明确承诺了该覆盖，Reviewer SHALL 以 QUESTION 提出有界读法并按其判定，不把有界读法之外的组合实例逐条报告为 CRITICAL；有界读法内的情况失守仍为 CRITICAL。

          Reviewer SHALL 对受托范围内的每项保证执行与 Apply 相同的保证检查；某一情况失守不结束对该保证或其他保证的检查。发现失守时，Reviewer SHALL 先找出使其失守的机制，在报告前检查该保证的保证边界内同一机制可能到达的其他情况；每个机制报告一条 finding，列出确认失守的情况、检查后成立的情况与未能检查的覆盖部分，不在复现第一个实例后停止。所有失守或缺少证据的机制都须报告。Reviewer 不取得 Apply 的自查清单，独立列出各项情况。对已确认偏差，Reviewer SHALL 说明契约要求、实际行为及证据支持的根因；原因不明时区分已知与未知，故障成立不要求根因已证实。

          - **同一机制的多个实例一次报告**
            - 导出只在 Candidate 页面按所选模型取数，Change 页面与深链恢复后的页面仍按正式模型导出
            - Reviewer 以一条 finding 列出这两种失守情况、检查后成立的 Formal 页面导出，以及未能检查的部分；不在本轮只报 Change 页面、留待下一轮再报深链
        acceptanceCases: []
      - name: 三个验证维度
        body: |-
          `xirang-reviewer` SHALL 依据受托工作检查 Completeness、Correctness、Coherence、Cleanliness 与最终项目状态对适用 Expected Semantic Model 语义的落实。`full-change` 检查所有目标级 goal 和 Required Correction；`incremental` 检查受托对象影响的目标、修正与语义；对象为失败 Review 后的修正时，确认每条所处理的 finding 已解决，修正代码及同一机制可达的其他代码没有类似问题，且修正未破坏受影响行为。仅有 tasks、没有 Delta Contracts 和 design 的 Change，完整 Review 检查目标完成情况并解释其他维度为何不适用。

          Correctness SHALL 比较目标行为、边界和可观察结果与最终实现、测试及其他可信证据；一项测试可覆盖多个 Acceptance Case，明确归为一次性验证的证据仍有效。需要删除时搜索符号、路径及引用，以搜索命令和空结果支持不存在判断；发现残留为 CRITICAL。行为保持目标 SHALL 检查相关测试能否发现行为回归，并在需要替换旧形态时核对旧形态已消失；新旧实现违背目标而并存是 CRITICAL。Coherence SHALL 检查 `design.md` 的决策与实现一致。Cleanliness SHALL 依本次受托工作及其影响检查必要清理。对齐检查 SHALL 将最终项目状态与 Contracts、Declarations、Relationships、Metamodel、Views 中适用的 Expected Semantic Model 语义对照，不重做层级循环等确定性结构校验。
        acceptanceCases: []
      - name: 结构化输出合约
        body: |-
          有效审查 SHALL 返回一条符合生成的 Review opinion schema 的 JSON 对象，仅含 `reviewKind`、实际审查的 `commit`、`result`（`PASS` 或 `FAIL`）、`summary` 字符串和 `findings` 字符串数组；模型对齐结论使用自然语言字段，不新增 `xirangAlignment`、`evidenceFiles` 或 `reviewId`。生成的 Output Contract SHALL 使用已确认的字面指令 `Return one JSON object matching the generated Review opinion schema below. Bind the opinion to the commit actually inspected and report any changes observed during assessment.`，在 schema 后说明 `Use result=PASS only when evidence supports the assigned work; otherwise use FAIL and state concrete findings.`；不重复其他章节已有的只读、引用与编排规则。只有受托工作有充分证据才可 PASS；否则 FAIL 并说明具体问题。输入或审查快照失效时向主 Agent 报告错误，不伪造有效意见或写入 Quality。

          每条 finding SHALL 以严重性和所违反的保证开头：`<严重性> [<Element identity> / <Section>: <具体保证>] — …`；保证来自 Change 的 `design.md` 决定时写作 `[design D<n>: <具体保证>]`。证据缺失或证据过弱的 finding 标注该证据应保护的保证。范围问题 SHALL 写作 `QUESTION [<Element identity> / <Section>: <原文摘录>] — …` 或 `QUESTION [design D<n>: <原文摘录>] — …`，写出各读法及按明确读法判定的结果。findings 以 CRITICAL、WARNING 或 QUESTION 开头。summary 不要求列出已检查的保证。

          - **按保证标注**
            - 快照路径经过符号链接
            - finding 写作 `CRITICAL [candidate-commands / Business Logic: provenance never passes through a symlink] — …`

          - **报告范围问题**
            - design D5 写“独立检出才可复现这组目标的自查依据”，未说明是否包含仓库本地 Git 属性覆盖
            - finding 写作 `QUESTION [design D5: 独立检出才可复现这组目标的自查依据] — 读法一：只含本组自查实际读取的已跟踪与未跟踪文件；读法二：还含仓库本地 Git 属性覆盖；按读法一已满足`，意见不因此 FAIL
        acceptanceCases: []
      - name: 跨工具 skill 路径兼容
        body: |-
          `xirang-reviewer` skill 文件 SHALL 通过 `path.join()` 构建安装路径，确保在 Windows、macOS 和 Linux 上的正确性。Skill 指令中引用的文件路径 SHALL 使用相对 POSIX 路径。

          - **Windows 上安装 reviewer skill**

            - 在 Windows 上为 Claude Code 执行 setup
            - skill 文件 SHALL 写入到对应的 `agents` 或 `skills` 目录（路径使用 `path.join()` 构建）
        acceptanceCases: []
      - name: 依据目标级任务与实际变更审查
        body: |-
          Reviewer SHALL 依据经 `xirang expected` 读取的目标语义、目标级 `tasks.md`、实际 commit 差异和可复现行为证据判断 Change 的实现范围与完成度：先取改动索引，再按受托范围取得所需对象的期望内容；只有索引报告零条目时才可判定 Change 没有语义 Delta。Reviewer 不依赖旧式 `Files`、`Verifies:`、`Preserves:` 或 nested `Checks`。Reviewer SHALL 自主定位相关实现与测试；不得仅因某个实际变更文件未在任务中预列而判定越界或未完成。目标 checkbox 不替代行为证据，目标未达到时 SHALL 给出基于 Contract 和项目证据的 Required Correction。

          - **实现文件未预列**
            - 某个实现文件未在目标级 tasks 中列出，但 commit 变更涉及该文件
            - Reviewer SHALL 对照 Change 目标、Contract 与证据判断是否相关，不因缺少旧式 Files 声明单独报错

          - **目标尚未实现**
            - 任务 checkbox 已完成，但目标语义缺少可信实现或验证证据
            - Reviewer SHALL 判定未通过并指出目标与证据缺口
        acceptanceCases: []
  element:semantic-delta:
    declaration:
      identity: semantic-delta
      kind: element
      parent: change
      title: Semantic Delta
      definition: Semantic Delta 是 Change 的规范性组成，由一组相对于当前 Semantic Model 声明的 Semantic Delta Entries 构成。它与当前 Semantic Model 共同唯一确定 Expected Semantic Model；持久化于 `.xirang/changes/<change>/` 的四分区，其修改语为 ADDED、MODIFIED 与 REMOVED。
    sections:
      - name: 唯一确定目标模型
        body: |-
          Semantic Delta SHALL 由一组 Semantic Delta Entries 构成，并与当前 Semantic Model 共同唯一确定 Expected Semantic Model。

          - **应用完整 Delta**
            - 同一 Change 的全部 Entries 一并应用
            - 结果是唯一的 Expected Semantic Model

          已初始化工作区没有语义内容时，首个 Change SHALL 以有效的空实体集作为运算基准。全部 Entries 的应用结果仍须满足完整模型的规则。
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
          Semantic Model SHALL 在可扩展 Metamodel 约束下，以任意深度的 Hierarchical Elements、显式 Relationships 与 Views 完整表达项目用户意图。

          - **Agent 理解项目**

            - Agent 导航或验证项目
            - Agent 可从模型获得所需层级、契约和关系而无需猜测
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
          Semantic Model Build SHALL 在确定 Candidate baseline 并执行 `candidate init` 后，才将授权范围、权威顺序和当前要求写入 `.xirang/candidate/build.md`。 独立的 CLI-managed 已确认设计记录 MAY 在 Candidate 初始化前建立，但不得提前写入尚不存在的 Candidate build.md；它不能绕过后续范围、依据与精确版本确认。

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
          完整 Candidate 通过 `candidate validate` 后，Semantic Model Build SHALL 启动一个新的 read-only clean-context 通用 subagent，要求其自行读取 `candidate.yaml`、`build.md`、四分区、权威来源、必要证据与 validation 结果并审查授权完整性和语义正确性；审查范围包括按机制划分的 Section 边界，以及规则正文不插例、Acceptance Case 仅在验收区且由适用机制推出并具有信息增量。这两项判据只适用于本次 Build 新写或修改的 Contract；与正式模型一致、原样沿用的 Contract 不因这两项单独构成阻塞问题。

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
          Promotion 成功后，Semantic Model Build SHALL 依次确认 Candidate inactive、正式模型通过 `arch validate --json`，且可读内容与已确认目标一致，才报告 Build 完成。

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
            - 对每个 sibling set 执行单维度、MECE 与 BFS 检查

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
        body: |-
          Semantic Model Build SHALL 使用统一中间设计记录格式及共享写作、确认权和覆盖规则，实例与 Change 记录隔离。用户确认即授权记录，只报告局部变更；记录容纳当前设计及显式决策状态，不将旧格式或 pending 当作确认。

          存在记录时重载、调和冲突，仅将已采纳且适用的规范内容编写为 Candidate；拆出条件、数值、例外、时序与原样正反例的原子细节，给出 Candidate 中的位置与摘录，经 xirang record coverage --candidate 记录。影响目标的 pending 问题先解决，不适用项说明理由；excluded 与 informative 保留必要依据，不强造义务。结构部分与 Candidate 逐字段比对。用户例子写为具体验收内容，不能泛化。

          无记录时 build.md 的授权范围须声明用户豁免或本次无 normative 内容，未声明阻塞 promotion readiness，不创建空记录。沿用 Candidate review、digest、promotion 与 history，不增加 Design Summary 门禁；覆盖记录后才复制记录来源。
        acceptanceCases: []
      - name: 复制记录来源后确认精确 Candidate
        body: |-
          Build SHALL 在覆盖结果经 CLI 记录后，将活动记录的精确字节复制为 active Candidate 的 `record-source.md`，不通过专门的 CLI 交接命令。无论首次复制或恢复已有 Candidate，复制前 SHALL 验证 Candidate 路径经过的目录真实存在且不是链接，目的文件缺失或为非链接的普通文件；不符即停止，既不改路径，也不写入链接目标。复制不直接写入已有目标文件；合法的 UTF-8 来源使用 CRLF 时也原样复制；再以 `xirang candidate validate` 校验覆盖结果与该快照及 Candidate 对应、结构逐字段一致，并对带来源的最终 Candidate 执行既有独立审查与用户 digest 确认。请求最终确认前及确认后、调用提升前，Build SHALL 以覆盖中的文件名将当前活动 Record 与来源快照逐字节比较；缺失、不可读或不一致 SHALL 阻止提升，按当前来源重新取得适用覆盖、复制、确定性校验、独立审查与确认。复制后活动记录再变化时 SHALL 重新检查覆盖并重新复制。用户或 Agent 对 Candidate 的修订均使之前的独立审查和摘要确认失效；无 Record 时也适用，用户编辑不替代确认。源或目标变化使受影响覆盖与确认失效。活动记录在复制时保留；仅当 Candidate 成功提升且活动记录与已提升快照字节一致时清理，否则保留，Build 在提升后报告实际结果。豁免或无记录时 SHALL 跳过覆盖与复制并在 promotion readiness 前核对已声明的记录决策，SHALL NOT 跳过确定性校验或独立语义审查本身。来源快照与覆盖结果 SHALL 进入 history 而不进入正式模型。

          - **确认最终带来源版本**

            - 覆盖已记录，活动记录被复制为来源快照
            - candidate validate 通过后以带来源的最终 Candidate digest 完成审查与确认

          - **复制后记录又被修订**

            - 用户在复制后修订活动记录
            - 重新检查覆盖并重新复制，旧 digest 与审查不再有效

          - **来源校验失败**

            - candidate validate 报告覆盖过期或结构不一致
            - 阻塞 promotion readiness，活动记录保持不变

          - **豁免时跳过复制但不跳过校验**

            - 来源已声明豁免或无记录
            - 跳过覆盖与复制并在 promotion readiness 前核对 `build.md` 上的记录决策
            - 确定性校验与独立语义审查仍照常执行
        acceptanceCases: []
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
          semantic-objects SHALL 从语义角度组织 Semantic Model 与 Change：Semantic Model 表达项目当前状态下的结构化语义，Change 表达针对该模型的一次演进意图。两个维度在自身层级完整描述，跨维度语义覆盖是允许的。

          - **语义对象容纳模型与变更**

            - 浏览 semantic-objects 的 descendants
            - 同时呈现 Semantic Model 的组成（Metamodel、Hierarchical Elements、Relationships、Views）与 Change 的组成（Semantic Delta、Change Plan）

          - **维度独立演进**

            - Change 以 Semantic Delta 表达针对 Semantic Model 的演进意图
            - Semantic Model 与 Change 各自作为独立语义对象演进
            - 语义对象的组织不引入新的规范性语义
        acceptanceCases: []
  element:skill-generation:
    declaration:
      identity: skill-generation
      kind: capability-specification
      parent: agent-workbench-projection
      title: 公共与阶段 Skill 交付
      definition: 公共与阶段 Skill 交付是息壤工作指导面向用户 Agent 的投影契约。它独立承载 common 与六个阶段的入口、内容分工、配置和语义读取、按需指导、阶段行为及合法 frontmatter；共享生成与同步由工作面整体负责，内部角色和专项 reference 的完整内容由各自交付能力承担。
    sections:
      - name: Scope and Non-goals
        body: 公共与阶段 Skill 交付 SHALL 提供 common 及六个用户阶段的合法 skill 制品、入口和工作指导，组织公共依赖、阶段行为及按需协议。内部角色完整定义和专项 reference 内容由对应交付能力承担；共享同步与工具适配由工作面整体负责。
        acceptanceCases: []
      - name: Business Logic
        body: |-
          Propose、Snack 及共享差量写作入口 SHALL 以 `semantic-delta` 标识完整 Semantic Delta，读取项目根 `.xirang/references/artifacts/semantic-delta.md`，并通过 `config project --artifact semantic-delta` 取得适用规则。制品依赖及完成状态使用同一身份。

          Skill 交付 SHALL 联合组织公共入口、阶段动作和按需指导，使独立入口获得所需依据并保留适用工作边界。

          #### 入口、公共内容与复用

          common SHALL 由两部分组成：公共基础承载 Philosophy、Semantic foundation、Key path、Load and reuse（含缺少必需 skill 或 reference 即为具体阻碍）、Large output、配置使用核心（context 读取与 stageRules 作用域）及外部系统按需入口；主 Agent 部分承载阶段路由、用户权限与回合推进、阶段切换时的规则选择与按受托角色输入传递适用的项目约束（Reviewer、Optimizer 的委派限于其 description 字段）、写制品前读取 `.xirang/references/configuration/use.md` 的触发，以及配置修改与分解方法编写入口。主 Agent 的 common 交付两部分；Reviewer、Optimizer 制品在生成时内联公共基础，不含主 Agent 部分，也不加载 common。common 只保留进入即需要的内容：按步骤或条件才需要的内容由 reference 承载并在阶段或步骤的触发处读取；已由阶段、共享片段或 reference 触发的入口不在 common 重复登记。

          common SHALL 交付英文 Philosophy，依次表达：Xirang 是结构化的人类意图，其根本出发点是让用户以更少的注意力理解和决策项目，并让 Agent 将其编译为与意图一致的产品；Change 的 Semantic Delta 应用于当前 Semantic Model 确定 Expected Semantic Model，`proposal.md`、`design.md` 与 `tasks.md` 解释原因与做法、不定义目标语义，冲突时以 Delta 为准；Agent 无需猜测任何影响层级、Contract 或 Relationship 的决定时模型才完整；Agent 忠实将已授权意图落实到项目，现有代码是实现证据，不得悄悄覆盖已确认意图或 Semantic Model；流程指导给出默认值，能陈述具体理由时可以偏离并写明理由，已确认意图、用户授权、门禁、协议格式、角色写入边界与关键路径保证的可信证据不是默认值。该定义片段不承载存储分区、真实编译器管线、语法细则或阶段执行步骤，不受制品 proseLanguage 覆盖。

          用户只加载 common 并表达阶段意图时，Agent SHALL 读取相应阶段 skill；直接加载阶段时补齐缺失 common，保留已选阶段。用户调用阶段 skill 即进入该阶段；Agent 自行加载阶段 skill（按描述匹配自动加载或只为查看规则）不改变当前阶段。阶段正文保留职责、动作、输入权威、停止/确认条件及输出交接，完整规则仅在负责的 common/reference 维护，入口保留触发和必要提醒。common 的阶段路由只给出阶段到 skill 的对应表、各阶段用途与定位规则，不以示例句列举意图说法；意图不能确定有后果的阶段选择时先澄清。

          skill 与 reference 中读取或加载 reference 的指令，含义为具备其完整当前内容，而不是重读；各入口不重复复用限定。同 Agent、同项目且指导仍有效可用时跨阶段复用；新 Agent、必要正文丢失或指导变化时取得所需内容。Reviewer、Optimizer 的公共依据来自其制品内联的公共基础，按同一复用规则判断所需 reference 是否可用，保留受托角色及权限，不选择用户阶段。主 Agent 已读不等于子 Agent 已读。缺少必需的 skill 或 reference 时报告为具体阻碍，不在缺少其指导时继续。

          #### 关键路径与大输出

          common SHALL 定义 Key path：Change 作出一项或多项改进，其关键路径保证是承载这些改进、构成该 Change 主要交付内容的保证；任一关键路径保证失守，Change 即未达成目的；每项改进均由关键路径保证承载。common 只给出该定义，不列举各阶段义务；各阶段对关键路径保证的命名、取证与审查规则写在各自 skill 或 reference 中并引用该定义。

          common 主 Agent 部分的 Decisions 小节 SHALL 定义 Decision tiers，所有阶段在让用户参与前先对每个待决事项分级；各阶段引用该分级，不另行维护判定标准或问法：

          1. 用户裁决：会改变用户已确认的意图（无论在 Semantic Model、Record 还是本次对话中），或第 2、3 类都无法确定。Agent 以用户熟悉的说法依次说明它涉及什么、为何出现、所涉现有约束为何被引入、当前状态（有助时举例）、各选项及后果与推荐，其中包含经工具、子代理或 Review 获知而用户尚未看到的信息、省略已说过的内容，然后只问一个聚焦问题；用户回答前不把该选择当作已定。
          2. 可推导默认值：能从用户已表达的内容（含最初请求）、已确认约束或常见做法明确得出。Agent 自行决定，并在推导出后的下一次回复中连同推导依据呈现；可多条一并呈现，存在下一个用户裁决问题时与其一起呈现，不为此单独停下等待，也不留到 Design Summary 统一说明。用户回复时未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。用户已表达的偏好与要求不再重复询问；已确认意图能确定答案时，不请用户修正 Agent 自身的错误。呈现不替代第 1 类所需的确认。
          3. 事实：项目证据或实验能得出，包括现有内容是什么，以及在决定依赖它时，它为何被引入、该理由是否仍成立。引入理由说明当时有什么需要，以及引入这项内容如何满足该需要。建议去留时须能指出支持当时需要及满足方式的证据；证据不足时说明缺哪项事实，不据此推荐。先查证或实验，仍无法确定时才询问用户，并指出缺少的事实。

          common SHALL 规定：预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），先写入文件，再只读取所需部分（如失败项、汇总统计或相关片段）。该规则在公共基础中，适用于所有阶段及内联公共基础的 Reviewer、Optimizer；Experimenter 不加载 common，由其角色内容直接规定同一规则。

          common 公共基础的按需入口 SHALL 登记：设计、实现或验证依赖外部系统的行为时，读取项目根 `.xirang/references/implementation/external-systems.md`。该入口只在公共基础登记，各阶段与内联公共基础的 Reviewer、Optimizer 经此取得；阶段 skill 与 Apply 实施指导不另设触发句。

          #### 配置与模型读取

          common 公共基础 SHALL 包含配置使用核心和 `xirang config project --select context` 入口：加载后读取项目背景并原样遵循其含义、Markdown 与多行内容，同项目当前内容未变可复用，自行修改、换项目或上下文丢失后重读；不重解 raw YAML；stageRules 只对匹配的阶段或角色生效，由各阶段或角色入口给出自身查询，作为内置指导的附加要求。写制品才需要的 proseLanguage 与 canonical tokens、附加且匹配的 rules[artifactId]、配置与指导不写入制品及 `--artifact` 查询由 `.xirang/references/configuration/use.md` 承载；主 Agent 在编写或修订 Change 制品、Record、Candidate 单元或其他受工作流管理的文档前读取它，Propose、Snack、Build 在写作入口保留读取提醒。Apply 在准备时读取 apply.defaultIsolation；Archive 在使用合并与提交配置前查询 git.merge.strategy、git.branch.deleteAfterArchive 与 git.commitMessage.*。生成指导中的 `xirang config project --select` 查询一律不带 `--json`；`--read reach` 与 `--read decomposition` 不变。

          用户请求修改配置时 SHALL 按需加载项目根 `.xirang/references/configuration/edit.md`，取得授权范围、长期/本次、字段选择、内容保留、重读校验与简短报告规则；此入口不授予只读角色写权限。

          模型导航 SHALL 按有限 search 候选、outline 整体层级、impact 局部影响和显式 identities 的 query/query --contract 展开。读取仅涵盖当前决策需要的对象，完整 Declaration/Contract 不摘要、不截断、不从名字或代码猜测。不批量 query 全部 impact 结果；snapshot 保留给必要全局诊断，默认 onboarding 不使用它。整体理解丢失时先恢复 outline，具体语义缺失时查询其 identity。各阶段与内联公共基础的角色在导航或解读 Semantic Model 前读取 `model/context.md`，由各自入口给出触发；Build 在概括已有模型与选择基线前同样读取。以 `xirang expected` 读取 Change 目标语义时，先取得改动索引，再读取当前问题所需对象，只在需要全部改动目标时使用 `--all`；该用法只在 `model/context.md` 维护，且不以“存在活动 Change”为选用条件。选用它的只有 Apply、Reviewer、Optimizer，由各自触发句决定，不分别读取 Delta 文件与当前 Contract 再自行合并；Explore、Propose、Snack 保持各自读取 Change 制品的方式。

          Agent 阅读优先请求范围完整且紧凑的文本，程序需精确字段时使用 JSON，不假定两者信息等价。扩大读取前说明具体问题，代码/测试先定位拥有行为的符号或用例，再读必要范围。并发只用于独立小查询，不输出过量原始嵌套 JSON。

          #### 分解与阶段工作

          Build/Explore/Propose/Snack 仅在形成或重组 hierarchy 时，按 `config project --read decomposition` 的输出取得有效方法；普通 Contract-only 工作不加载它。框架父子精化、同级 MECE、广度优先和用户授权纪律由 semantic-authoring 承载，项目方法决定具体分解维度；不要求每层机械等待确认。

          创建或修改项目方法时，common SHALL 路由到 decomposition-authoring 指导；方法是项目维护的独立 Markdown，通过 decomposition 选择。日常使用方法不预加载编写指南，不修改受管默认文件替代自定义方法。

          Build SHALL 确定探索范围与权威依据，编写 build.md 和四分区 Candidate，使用 candidate validate 并经用户确认提升；不依赖内部 Agent 可用性。Apply 按目标模型、任务与当前代码实施；Propose/Apply 的 tasks 以 Goals、Contract、Verify 对齐，具体测试工作由 Apply 决定。适用工作身份按需读取测试质量和语义写作指导，复用有效内容。

          实验路由 SHALL 由 `.xirang/references/experiments/routing.md` 承载：主 Agent 亲自执行需要用户实时参与的实验，输出无论大小都写入文件，只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 在运行或委派实验前读取它，Apply 在可行性问题需要实验解决时读取它；common 不包含实验路由。

          Snack SHALL 明确适用于已发生代码变化，可接收显式 Change 名或检测活动 Change。证据包括 conversation context、working-tree、staged、HEAD 及用户指定 commit/range；对照模型识别影响和 Contract 覆盖，按缺失、陈旧、不一致或已一致状态有条件地调和 proposal、design、Semantic Delta，不生成 tasks.md，已一致内容不重写。描述与正文均须表达此边界。

          #### 用户权限与回合推进

          common 主 Agent 部分 SHALL 以 `User authority and turn flow` 一节统一承载用户授权与行动规则，分为 Decisions、Authorization 与 Continuing and stopping 三个小节，各回答一个问题，不编号为顺序流程。阶段 skill 与 reference 删除被其覆盖的授权句，只保留本阶段特有的门禁与动作处的必要提醒（如 Build 的替换询问与 digest 确认）；Reviewer 也读取的 reference 中的授权句（代码退役的数据处置、外部系统的真实操作）保留在原处。

          Authorization SHALL 以原则判断，不逐条登记动作：会把工作推进到用户尚未看过并同意的状态的动作——开始或恢复实现（覆盖 Apply 至 Step 6 输出）、进入另一阶段、任何模式的归档、提升 Candidate——以及在当前工作内无法撤回或影响超出当前工作的动作——替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent——须先取得用户的明确同意。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有确认保留（Apply 中的设计改动、Build 提升前的 digest 确认、Archive 的 quick 与 abandon 须用户明确选择）。Agent 自行加载阶段 skill 不改变当前阶段。只为动作做准备、使其可行或提出它的情形不构成授权：确认设计、完成上一步、呈现选项。修改已确认内容按 Decisions 的用户裁决处理。

          用户 SHALL 可随时以自然语言切换到任一阶段，切换不要求当前阶段完成或其产出被接受；所选阶段保留自身准备、确认、校验与授权门禁。请求点名多个阶段时依序完成，不要求用户逐个调用 skill。请求隐含用户未点名的阶段（如在 Explore 中说“实施”隐含先经过 Propose），或 Agent 判断工作应转入另一阶段时，SHALL 先告知用户将经过哪些阶段，经用户同意后才推进；用户已点名全部阶段（如“propose 然后 apply”）时不再确认。点名或已同意的阶段计划即满足中间审阅与开始实施的确认：Propose 完成后呈现 Change 摘要即继续进入 Apply，用户可随时叫停；该摘要仍说明 Propose 自行补充的内容及其依据和位置，以及影响用户判断的警告、证据缺口与覆盖例外，这些说明不阻塞进入 Apply；第 1 类用户裁决与 Apply 中的设计变更仍须用户确认。每次阶段转变 SHALL 告知用户；Apply 中途转入方案实验或设计讨论仍在 Apply 内，同样告知但无需征求同意，而 Agent 判断需从 Apply 转入 Explore 或 Propose 时按上述规则先取得同意。告知 SHALL 与随后继续的工作一并发出。

          common 不设受托子代理默认等待预算；没有明确提醒约定时，经过时间或一次等待读取超时不触发用户询问；明确约定时按约提醒。Continuing and stopping SHALL 适用于所有阶段：已授权工作做到其范围终点，包括完成该范围内用户要求的调整之后；进度随下一项动作报告，不单独发出只报进度的回复，没有工具调用的回复即结束回合；仅在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent，或已授权范围的输出完成时结束回合。

          #### 生成与验证

          skill 的 name、description、license、compatibility、metadata SHALL 写为合法 YAML 字符串，解析后保持模板值。源模板、工具投影与行为验证一致；不以自然语言全文、标题顺序或字节快照代替关键协议、门禁和禁止操作的验证。

          上下文优化 SHALL 先取消无必要调用和读取，再删无用回执与重复内容，再缩小范围，最后选择紧凑表示。相同任务目的和场景比较 stdout/stderr、文件读取及累计开销，未运行 tokenizer 不报告 token 节省；不把同量内容从 CLI 搬到文件当收益。行为比较控制模型和设置，覆盖重复及不同场景，检查产物、加载、暂停、返工、耗时与可得 token；必要语义或确认缺失属于回归。

          #### 阶段指导加载

          stageRules SHALL 为独立于 context 和 rules 的名称到字符串数组映射，支持 explore、propose、apply、archive、build、snack 六个用户阶段键，以及 reviewer、optimizer、experimenter 三个内部角色键。每个阶段仅加载 stageRules.<当前阶段>，每个内部角色仅加载 stageRules.<自身角色>，作为内置指导之外的附加要求；缺失或空数组不增加义务。离开阶段后不将其作为后续阶段规则执行，不声称清除会话记忆；规则本身不自动成为 Semantic Model 或设计制品，期间用户确认的设计决定正常交接。内部角色不继承 stageRules.apply 或其他阶段规则，也不依赖协调者转交自身规则。

          每个阶段入口 SHALL 在选定阶段后通过 `config project --select stageRules.<阶段>` 获取有效数据，内部角色入口通过 `config project --select stageRules.<角色>` 获取，common 统一解释作用域；直接入口与 common 路由均遵守。仅因补齐 common 不重新选阶段，也不批量预读其他阶段规则。跨阶段切换重新选择当前阶段数据；同阶段、同项目且内容仍可用未变时复用，查询失败报告，不伪称已加载。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          指导 SHALL 对实际缺口采用下列边界：缺少 context 不制造要求，查询失败报告且不伪称成功，不引入监听；无法读取配置选中的分解方法时停止结构工作，不替换方法。阶段按 CLI 在当前入口报告的状态与可用来源行动。常驻指导不分阶段铺陈首建流程，不要求为判别首建额外运行检查或加载专项说明；已有对象按需读其 Formal 原文，新增对象的目标取自已确认设计和 Change，不向 Formal 索取不存在的原文。已有模型损坏时，只读探索可声明限制并使用部分证据，编译或写入语义的工作不得视为空基准。

          来源或目标变化、相关 drift、状态未知及上下文丢失 SHALL 触发所需当前依据重读；普通阶段复用不取消 Record、模型、配置、Git 或 Quality 检查。读取输出被截断时缩小或分批取得缺失内容，不能当作完整证据。缺少实质用户决策时停在适用确认点，已进入阶段不代表获得决定授权。生成 frontmatter 含特殊字符时必须仍可解析，不能以表面无引号文本假定正确。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 受托任务的提醒由用户约定
            body: 用户明确要求「十分钟后告诉我」时，主 Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。
          - name: 双向入口不循环
            body: 只加载 common 后说“进入 Explore”：加载 Explore。直接加载 Explore 且 common 缺失：补读 common 后继续 Explore，不重新路由或要求用户手动补调。
          - name: 阶段复用与新 Agent
            body: 同项目从 Explore 到 Propose，公共指导仍有效则只补新增需求；新委派的 Reviewer 从其制品内联的公共基础取得公共依据，不加载 common，保持只读角色。
          - name: 配置按需消费
            body: 进入 Explore 后读取 context，不无条件加载 Apply 隔离、Archive Git 或 `configuration/use.md`；首次编写受工作流管理的文档前读取 `configuration/use.md`；用户请求修改配置才加载 edit reference。
          - name: 分解方法与缺口
            body: Contract-only 修改不读分解方法；结构工作取得配置路径后文件不可读，则停止该工作；用户创建方法时加载编写指南并保存独立项目文件。
          - name: 渐进模型读取
            body: impact 返回多个身份时，只 query 当前判断需要的完整语义；整体上下文丢失时恢复 outline，输出截断时取得缺失内容，不用旧摘要补猜。
          - name: Snack 证据和条件调和
            body: 仅有 staged 变更时也能定位影响；制品与实现、模型一致时不重写，缺失语义时形成 Delta；任一情形都不生成 tasks.md。
          - name: 合法 Frontmatter
            body: description 含 sync:、双引号或换行，在 setup/update 交付的 YAML 中可解析，字段值与原模板语义一致。
          - name: 直接入口与跨阶段隔离
            body: 直接进入 Propose 时加载 stageRules.propose；从 Explore 切换 Apply 时取得 stageRules.apply，不沿用 Explore 执行规则。common 的 context 可以复用，已确认的设计决定继续交接。内部 Reviewer/Optimizer 保持受托角色，不自动加载 stageRules.apply。
          - name: 随时切换阶段
            body: Propose 展示修订版本后用户说“开始实现”：直接进入 Apply 并执行其入口核对，不追问是否接受整份 Change。Apply 中用户说“取消应优先于重试，按这个改”：Agent 先呈现简短设计变更摘要（改了什么、影响哪些 Section 或决策）并等待用户确认，确认后依序更新记录、由 Propose 更新 Change 与覆盖、再回到 Apply，不要求用户逐个调用阶段。Apply 中用户对 Agent 已呈现的 Review QUESTION 读法作出裁定：该裁定即授权相应修订，不再请求确认。用户只说“取消优先”：只记录设计确认，不自动开始实现。
          - name: 隐含跨阶段先确认阶段计划
            body: 在 Explore 中用户说“实施”：Agent 先告知将经过 Propose 与 Apply 并征求同意，同意前不写 Change 制品，也不开始实现。用户同意后，Propose 完成时呈现 Change 摘要并直接进入 Apply，不再停下等待整体审阅或另行请求开工授权；摘要仍指出 Propose 自行补充的一个默认超时及其依据与位置和一条非阻塞警告，但不因此停下；Propose 中发现会扩大范围的缺口时仍停下请用户裁决。用户说“propose 然后 apply”：不再确认阶段计划，进入 Propose 与 Apply 时分别告知。
          - name: 阶段转变告知随工作发出
            body: |-
              用户已点名“propose 然后 apply”，Propose 完成：Agent 告知进入 Apply，并在同一回复中发出 Apply 入口核对的工具调用；只有文字告知、没有后续工作而结束回合，不通过。

              Apply 中无头登录失败：Agent 告知转入方案实验并在同一回复中开始实验，不停下征求同意。实验表明需要重新设计、Agent 判断应回到 Explore 时，先告知将经过的阶段并取得用户同意，同意前不转入。
          - name: 决策分级
            body: 一批待决事项中，“是否扩大到另一个子系统”属第 1 类，一次只问这一个问题并附推荐；“同时只开一个验证窗口”可从已确认约束推出，属第 2 类，Agent 自定并在该问题所在回复中附依据一并呈现，不单独停下；“某接口是否返回所需字段”可由查询或实验得出，属第 3 类，先查证而不询问。用户回答第 1 类问题而未对推导提出异议：该推导记录为 Agent 推导，不标为用户确认；用户之后推翻时按新意见修正。
          - name: 关键路径定义
            body: 一个 Change 包含两组改进：承载每组改进的保证都是关键路径保证，其中任一失守即判定 Change 未达成目的。common 只给出该定义；阶段义务从各阶段指导读取，common 不列举。
          - name: 大输出写入文件
            body: 运行完整测试套件时，主 Agent 将输出写入文件，只读取失败项与汇总统计；Reviewer 运行测试、Experimenter 保存页面 dump 时同样先写入文件，只读取相关片段，不把完整输出读入上下文。
          - name: 外部系统按需入口
            body: 设计依赖第三方网站登录流程时，Agent 经 common 公共基础的按需入口读取 `.xirang/references/implementation/external-systems.md`；只涉及本地逻辑的工作不读取。Explore skill 与 `apply/implementation.md` 中没有该 reference 的另设触发句。
          - name: 读取指令不等于重读
            body: 同一 Agent 在 Explore 已读取 `records/use.md`，切换到 Build 时遇到“MUST read”该文件的指令：内容仍完整可用则直接复用；上下文丢失或文件已更新则重新读取。
          - name: Propose 渐进读取
            body: 进入 Propose 时只读取 skill 与所需公共指导；准备阶段发现影响目标的决策缺口而停止时，未读取 `propose/drafting.md` 或 `propose/closing.md`。准备通过后读取起草 reference 写制品，制品全部完成后才读取收尾 reference 执行一致性门禁与覆盖。
          - name: Build 续做只读当前阶段
            body: 新会话续做一个已写完 Candidate、尚未校验的 Build：Agent 先判断处于校验与审阅阶段，只读取 `build/review.md`，不读取 `build/authoring.md` 或 `build/promotion.md`；审阅发现问题回到编写时才读取 `build/authoring.md`。
          - name: Apply 从 Seal 续做
            body: Apply 恢复时 Review 与 Opt 已完成、尚无 Seal：Agent 先完成当前 Change、Record 覆盖、制品、语义就绪、隔离和证据适用性检查，再读取 `quality/seal.md`。允许读取准备所需的公共指导及当前步骤需要的依赖（例如 Quality CLI schema）；Seal 成功后读取输出指引。期间仍具备 skill 中 Review and Opt subagents 的委派规则与 common 的回合推进规则，不读取 `quality/review.md` 或 `apply/implementation.md`，也不读取 `quality/optimization.md`。若有影响交付的改动未经验证，不能用旧证据直接 Seal。
          - name: Apply 实施前读取实施指导
            body: 新进入 Apply 并获准实施一个目标：Agent 完成准备后、首次编辑前读取 `apply/implementation.md`；同一会话中后续修正复用已读内容，不重复读取。实施中自查发现同一保证在修正后再次失守时，Agent 在再次编辑前读取 `apply/repeated-failure.md`；未出现再次失守的实施不读取该文件。
          - name: 首建指引不进入日常流程
            body: 在一个刚完成 setup 的项目，Agent 从正常模型查询取得继续探索的依据，在用户确认后记录设计；Propose 相对空基准形成完整 Change。新会话中用户加载 Apply 恢复时，经 `xirang expected` 取得经校验的目标后继续实现，不要求先 Build 或额外查阅首建文档。在另一个已有有效非空模型的项目执行相同阶段，Agent 不为识别首建多跑检查，日常输出和必读工作面不增加首建教程。
          - name: 内部角色只取公共基础
            body: setup 后的 Reviewer 与 Optimizer 制品包含 Philosophy、Key path、Large output、context 读取与外部系统按需入口，不含阶段路由与 `User authority and turn flow`，也不含加载 xirang-common 的指令；主 Agent 的 common 同时包含两部分。
          - name: 迁出内容按需读取
            body: 主 Agent 在 Explore 中只做讨论时不读取 `experiments/routing.md`、`configuration/use.md` 或 `implementation/coding.md`；需要委派可行性实验时先读取 `experiments/routing.md`；Apply 中可行性问题需要实验时同样读取该文件。同一会话中 Propose 与 Apply 先后需要开放式保证边界判据时，只读取一次 `quality/open-ended-reach.md` 并复用。
          - name: 授权按原则判断
            body: |-
              - 在 Explore 或 Propose 中，用户只说“设计没问题”，未请求进入 Apply，也没有已同意的 Apply 阶段计划：确认设计，不开始实现；Agent 自行加载 Apply skill 不改变阶段。
              - 整个 Change 已就绪，用户调用 Apply skill，或说“进入 Apply，设计没问题”：完成入口检查后直接实现并推进到 Step 6，不再索要开工确认。
              - 用户调用 Apply skill，同时说“先看看状态”：本次只做只读检查，不改项目。
              - Apply 内发生设计变更，先取得用户确认；完成获准的调整后继续到 Step 6。Apply 输出时 Seal 有效但用户未请求归档：提示 `xirang-archive-change` 与 Change 名，不开始归档。Snack 中 Agent 提出 quick 归档选项，用户选择前不执行归档。
          - name: 配置查询不带 --json
            body: 生成的阶段与角色入口读取 stageRules、common 读取 context 都使用不带 `--json` 的 `config project --select`；`--read reach` 与 `--read decomposition` 入口不变。
          - name: 判断旧约束去留前查清引入理由
            body: Reviewer 指出验收案例“超过设定的等待预算就询问用户”与工作面不一致，是否保留它取决于它为何存在。Agent 先查到该规则由旧 Verify 提交 186485199 改写而来，来源是外部工具 `TaskOutput` 单次最多阻塞 10 分钟的读取上限，超时后任务仍可能正常运行，来源规则只要求终止任务须询问用户；然后才提出选择。第一次提问即区分并说明后果：单次等待读取超时不代表任务失败；终止受托任务须用户同意。未约定提醒时，首次提问可以省略另约提醒的选项。已有明确约定时按约提醒。用户无须追问“为什么要设置这个等待时间”。来历不影响去留判断的约束不追溯历史。
          - name: 建议删除字段前核对其引入场景
            body: Reviewer 指出主 Agent 两次漏传 Optimizer 的 `changeDir`，Agent 考虑删除这个委派字段。提出建议前，Agent 先查清该字段为何被引入（与 worktree 隔离有关），并核对 worktree 隔离下改由 `projectRoot` 推导是否仍能得到正确的 Change 目录，再据此给出建议；不先建议删除、待用户提醒后才查来历。判断是否保留“测试须足够快”的门禁时同样先查到其来历，再提出建议。
      - name: 阶段指导渐进开放
        body: |-
          阶段指导 SHALL 按“何时需要”渐进开放，而不只看“终将读取”：只有进入该阶段即需要、且仅该阶段使用的内容并入阶段 skill 正文，避免先读 skill 再为必读正文另读一次；同一阶段内后续步骤（包括每次必经的固定线性步骤）或特定条件才需要的内容拆为 reference，进入阶段时不读入当前步骤用不到的规则，skill 在该步骤或条件的触发处说明读取哪份 reference，处于前一步骤时不读取后续步骤的 reference；多个阶段共用的内容保留为 reference，不并入任何一个 skill。规则长短或是否详细本身不决定拆分，同一完整规则不在 skill 与 reference 两处维护。执行者所需的规则放在执行者实际读取的位置，不要求其翻阅其他阶段的写作指导推断自身职责；执行侧已有的规则不再复制。

          | 阶段 | skill 正文 | 按步骤或条件读取的 reference |
          |---|---|---|
          | Explore | 入口与边界、设计循环（Design loop）、已有 Change 的捕获 | 准备输出 Design Summary 时读 `explore/summary.md`（总结关口与交接）；运行或委派实验前读 `experiments/routing.md` |
          | Propose | 准备：开头说明、Readiness boundary、入口提示片段、阶段权限表、设计输入、Documentation and gap handling，以及 Flow 第 1–4 步（确定 ID、收集证据、判断写作条件、确定 Change） | 准备通过后读 `propose/drafting.md`（Drafting and user review、Draft review risk check、第 5–9 步）；制品全部完成后读 `propose/closing.md`（第 10–12 步） |
          | Build | 准备：开头说明、设计输入、Guardrails，以及第 1–6 步（查找记录、检查已有 Candidate、选择探索范围、选择子 Agent 模型、初始化、写 build.md） | 编写读 `build/authoring.md`（第 7–10 步，含模型记法）；校验与审阅读 `build/review.md`（第 11–13 步，含复制记录到 Candidate）；用户确认后读 `build/promotion.md`（第 14–15 步） |
          | Snack | 分析：开头说明、输入与第 1–7 步（确定 Change 与模式、收集代码证据、对应到模型、判断 Contract 与结构影响） | 确定影响范围后读 `snack/reconcile.md`（第 8–14 步与 Output Hints） |
          | Apply | 准备（每次进入含续做）、Review and Opt subagents（Reviewer、Optimizer 是携带完整息壤协议的 Xirang 子代理，主 Agent 只按其制品 description 所列字段委派；各步骤流程只在其 reference 中维护） | 只读所选隔离方式的一份 `apply/isolation-*.md`；实施循环首次编辑或修正前读 `apply/implementation.md`（实施纪律）；实现、修正或送审前保证检查前读 `implementation/coding.md`（保证检查与代码设计）；可行性问题需要实验时读 `experiments/routing.md`；自查发现同一保证在修正后再次失守时，再次编辑前读 `apply/repeated-failure.md`；处理此类 Review findings 时，在决定修正或向用户提出覆盖范围裁定前按条件读取同一指引；诊断缺陷或意外失败时读 `debugging/diagnosis.md`；选择实现前及送审前自查时，现有职责全部或部分不再属于其当前实现位置、需判断旧位置还剩什么时读 `implementation/code-retirement.md`；提前 partial Review 条件成立时读 `apply/partial-review.md`；Review 读 `quality/review.md`；处理 QUESTION 关口或 FAIL 时读 `quality/review-findings.md`；full-change Review 失败后、复审修正前读 `quality/correction-review.md`；Opt 读 `quality/optimization.md`，存在措辞裁定时读 `quality/wording-clarification.md`；Seal 读 `quality/seal.md`；输出读 `apply/output.md`（含 Archive 交接规则） |
          | Archive | 选择 Change 与模式（第 1 步）、交付（第 3–4 步）、汇总（第 7 步与输出模板）、Guardrails | 用户明确要求放弃时读 `archive/abandon.md`（第 2 步）；在 Git 仓库中且 CLI 确实完成新交付后读 `archive/git-handoff.md`（第 5–6 步），其中生成提交前按需读取 commit message 模板 |

          Propose 准备阶段因决策缺口停止时 SHALL NOT 读取起草或收尾 reference。Build 常跨会话续做：续做时 skill SHALL 先判断当前所处阶段，只读取该阶段的 reference；审阅发现问题回到编写，等待用户确认前不读取提升 reference。Apply 续做可直接从 Opt 或 Seal 开始，Review and Opt subagents 因 Review 与 Opt 共用而留在 skill 正文，授权后推进至输出步骤由 common 的回合推进规则提供，使任一入口都具备这些规则；实施纪律只在实施循环中需要，不留在 skill 正文。common 只保留进入即需要的公共内容，其余按步骤或条件迁出为 reference；Reviewer、Optimizer、Experimenter 内部 Agent 制品各保持整份，其中 Reviewer、Optimizer 内联公共基础，并按工作条件读取共享 reference。

          Apply 在核对现有行为与目标 Contract 后、选择实现方案前，在同一决策点分别判定诊断与代码退役的触发条件。只读取当前证据满足条件的指引；两项都不满足时不读，出现改变当前任务判断的新证据时重新判定。

          已有缺陷报告、观察到需调查的缺陷或出现意外操作失败才读取诊断指引。为尚未实现的目标写出的预期红灯不触发诊断，包括验证 v1 应被拒绝的测试。若退役开始时没有诊断触发条件，则不读取诊断指引；途中出现意外故障时再读取。

          现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么时，才读取退役指引。选择实现前和送审前自查时均按此条件读取；只核查已提交实现、不再编辑时也适用。

          阶段转换处 SHALL 有明确的读取指引；skill、内部 Agent 制品与 reference 中出现的每个 `.xirang/references/` 路径都指向交付集合中存在的文件，且每份交付 reference 至少被一处引用。可达性按每个阶段与内部角色入口分别判断：入口所需的 reference 须能从该入口自身的指导及其读取的 reference 到达，不以其他阶段的引用代替。
        acceptanceCases: []
  element:snack:
    declaration:
      identity: snack
      kind: element
      parent: implementation-first-path
      title: Snack
      definition: Snack 是 Implementation-first Path 的形成阶段。它从已发生的项目实现出发，对照 Semantic Model 形成完整 Change：通过 CLI 查询 Elements、Relationships 与 Element Contracts，并结合 conversation context、working-tree / staged / HEAD 与用户指定 diff 等实现证据识别影响面；再按证据与 Semantic Model 写出或更新 Semantic Delta 以及 `proposal.md` 与 `design.md`，不生成 `tasks.md`。
    sections:
      - name: 从已发生实现开始 Formation
        body: |-
          Snack SHALL 以已经发生的项目实现作为 Change Formation 输入。

          - **实现先于 Change**

            - 项目改动已经存在
            - Snack 对该状态进行语义调和
        acceptanceCases: []
      - name: 对照模型与实现证据识别影响
        body: |-
          Snack SHALL 结合 Semantic Model 查询以及 conversation context、working tree、staged、HEAD 与用户指定 diff 等适用证据识别影响面。

          - **收集已有实现证据**

            - Snack 开始
            - 它读取可用证据并与模型对照
        acceptanceCases: []
      - name: 形成或更新 Semantic Delta
        body: |-
          Snack SHALL 按实现证据与 Semantic Model 写出或更新 Semantic Delta。

          - **实现改变规范行为**

            - 当前模型未表达已实现目标状态
            - Snack 形成对应 Delta Entries
        acceptanceCases: []
      - name: 形成或更新意图与决策说明
        body: |-
          Snack SHALL 写出或更新 `proposal.md` 与 `design.md`。

          - **解释已有实现**

            - Change 需要记录原因与关键决策
            - Snack 调和 proposal 与 design
        acceptanceCases: []
      - name: 保持已一致内容不变
        body: |-
          Snack SHALL 保持已经与实现证据和 Semantic Model 一致的 Change 内容不变。

          - **现有 Entry 已匹配实现**

            - 某项语义无需调整
            - Snack 不改写该内容
        acceptanceCases: []
      - name: 不生成 Tasks
        body: |-
          Snack SHALL NOT 生成 `tasks.md`。

          - **实现已经完成**

            - Snack 形成 Change Plan
            - Plan 不包含虚构的执行任务
        acceptanceCases: []
      - name: 完成 Formation 审查与确认
        body: |-
          Snack SHALL 在 Change Formation 内完成必要审查与确认。

          - **实现意图存在歧义**

            - 证据不能唯一确定目标语义
            - Snack 等待用户确认
        acceptanceCases: []
      - name: 移交验证与收束
        body: |-
          Snack 完成后，已有实现 SHALL 对照完整 Change 进入后续验证与 Change Closure。

          - **Snack Formation 完成**

            - Change 已完整且确认
            - 当前实现进入 Verify
        acceptanceCases: []
      - name: 遵循共享 Contract 语义
        body: |-
          Snack SHALL 按共享 Element Contract、Section 与 Acceptance Case 语义调和 Contract Delta，并以 Section 的独立演进边界确定 Entries。

          - **已有实现影响多个规范承诺**

            - 实现证据分别改变可独立演进的语义
            - Snack 将变化调和为独立 Section Entries，并保持 Acceptance Cases 从属于各自宿主 Section
        acceptanceCases: []
      - name: 仅从充分证据调和 Definition
        body: |-
          Snack SHALL 只有在已确认用户意图与实现证据足以确定稳定概念身份和边界时才创建或修改 Element Definition；文件名、类名、符号、调用关系或实现移动 SHALL NOT 单独证明 Declaration 变化。

          - **代码结构不足以确定概念边界**

            - 多个 Definition 均与当前实现证据相容
            - Snack 标记未决内容并等待用户确认，不从代码结构自动生成 Definition

          - **实现重构不改变概念**

            - 已发生修改只移动代码或重命名实现符号且 Element 概念边界不变
            - Snack 不产生 Declaration Delta
        acceptanceCases: []
  element:snack-role:
    declaration:
      identity: snack-role
      kind: element
      parent: agent
      title: Snack Role
      definition: Snack 是 Agent 在 Implementation-first Path 中、从已发生实现出发形成或调和 Change 的工作身份。它对照 Semantic Model 与实现证据写出或更新 Semantic Delta 以及 Plan 中的意图与决策说明；因实现已完成，不生成执行任务清单。
    sections:
      - name: 限定 Change 写入范围
        body: |-
          Snack Role MAY 写入或更新 Semantic Delta、`proposal.md` 与 `design.md`，SHALL NOT 生成 `tasks.md`。

          - **Snack 需要调和制品**
            - 活动识别出不一致或缺失内容
            - Agent 只写入适用的 Change 制品
        acceptanceCases: []
      - name: 保留一致制品内容
        body: |-
          Snack Role SHALL 避免改写已被 Snack 判定与模型和实现证据一致的内容。

          - **某项 Change 内容已一致**
            - Agent 执行制品更新
            - 该内容保持不变
        acceptanceCases: []
      - name: 交付当前实现供独立验证
        body: |-
          Snack Role SHALL 将完整 Change 与当前项目状态交付给 Verify。

          - **Snack 活动完成**
            - Formation 审查与确认通过
            - Agent 组织后续独立评估
        acceptanceCases: []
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
          setup SHALL 创建或保留 .xirang durable core、changes、references 和项目配置；新配置含 configVersion 基线及字段说明。首次安装不要求项目定义，不创建正式模型；已有模型、配置和用户内容保持，用户明确选择工具后刷新对应工作面。

          setup/update SHALL 交付固定六阶段 skills：propose、explore、apply、archive、build、snack，连同 common、适用内部角色及 references。工具检测和适配以显式元数据与受管 skills 为依据。非交互 setup 使用明确 supported --tools；跨平台操作使用路径 API。

          只有 setup SHALL 创建项目配置。update 只处理已有、可解析且版本合法的 .yaml 或 .yml，优先 .yaml；完整迁移链预检后执行最近 10 次操作支持范围内的迁移，全部成功后原子写回内容和版本。按明确清单补必要结构/说明及清理内容，保护用户值、注释、排版，报告实际修改，重复 update 不重复修改或报告。

          受管工作面按当前模板同步，必要数据写 stdout，具体警告/错误和必要生效引导写 stderr，无必要结果的成功操作保持静默。受管清理按明确名单与所有权依据保留用户内容。对明确支持迁移的非活动 workspace，用户确认后完整移动到 .xirang/history/legacy-<timestamp>/ 并以 manifest 记录原始相对路径，运行时使用当前活动路径。
        acceptanceCases: []
      - name: Edge Cases and Exception Handling
        body: |-
          无工作区的 update SHALL 失败并指引 setup，不创建部分 workspace。非交互 setup 缺少合法 tools 选择时报告可操作错误。项目配置缺失、损坏或版本不可用时诊断并保留，不恢复或猜测版本；链不全、超窗口或执行失败不保留部分迁移。

          超窗口 SHALL 报告当前、目标及最低起始版本，由用户先用旧 CLI 分段中转。用户拒绝非活动 workspace 迁移时 setup/update 失败，不删除或部分移动该目录。文件权限/写入错误须定位路径；用户文件不因名字相同而成为清理对象。
        acceptanceCases: []
      - name: Key Acceptance Cases
        body: 以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。
        acceptanceCases:
          - name: 首次与已有项目
            body: 新项目 setup 创建配置、changes/references 和所选工作面，不创建正式模型；已有项目再次 setup 保留模型及用户配置，不推断项目 Elements 或 Contracts。
          - name: 非交互与跨平台
            body: 无 prompts 环境显式传 supported --tools 可完成初始化；无效工具值失败。Windows/POSIX 的逻辑目录与生成内容一致。
          - name: 十步迁移边界
            body: 目标 15、保留 5→6 至 14→15 时，版本 5 可成功升至 15；版本 3 保持原样并提示旧 CLI 中转；版本 15 不重复迁移。
          - name: 缺失配置与重复更新
            body: 删除配置后 update 不创建文件；已有配置成功更新后再次 update 无重复清理或无意义成功回执。
          - name: 非活动工作区确认
            body: 支持迁移的 workspace 在用户确认后完整进入 history 且 manifest 记录原路径；用户拒绝时命令失败、原目录完整不变。
  identity:extension-mechanism: null
  identity:extensions: null
  identity:git-adapter: null
  relationship-kind:constrains:
    identity: constrains
    body: ""
  relationship-kind:consumes:
    identity: consumes
    body: ""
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
  "relationship:web\0supports-presentation\0visual-presentation":
    source: web
    kind: supports-presentation
    target: visual-presentation
-->
