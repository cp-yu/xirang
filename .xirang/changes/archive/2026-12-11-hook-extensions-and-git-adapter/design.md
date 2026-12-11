## Context

息壤目前的阶段衔接点只有两种：`stageRules.<阶段或角色>` 在入口经 `config project --select` 查询，`rules.<制品>` 经 `config project --artifact` 查询。没有阶段完成后或阶段内自查的注入点。Git 相关内容分散在三层：

- 指导：Apply 的隔离路由与三份隔离 reference、Reviewer 的检出资格脚本与路径/干净检查、Optimizer 从 `.apply-isolation.json` 读基线、Archive 的准备步骤与约 1 万字符的 `git-handoff.md`（边界提交、Record 正文 clone 核对、合并与清理）。
- CLI：只有 Quality 引擎调用 git（commit 存在、clarification 路径范围、祖先关系）；归档 CLI 自 `f16964406` 起不执行 Git 写操作。
- 模型：`branch-isolation` 挂在 Apply 下，`change-archive` 承载 Agent 的 Git 流程。

`archive-token-efficiency.md`（ATE）已确认一套归档简化（单一交付提交、交给 Git 做安全检查、`git.commitGuide`、按策略的合并说明），本 Change 将其并入，并按本次裁决调整（归档后由 Agent 单独提交）。

## Goals / Non-Goals

**Goals:**

- 以 `before` / `after` hook 重构阶段衔接点，并提供维护集中的 hook 表与面向用户的 `.xirang/hooks.md`。
- Git 作为前置条件留在核心；Git 工作流策略作为内置默认扩展，可关闭或替换。
- 把 Reviewer、Optimizer、Apply 恢复与归档中的确定性 Git 检查交给 CLI。
- 落实 ATE 的归档简化，提交说明格式由用户的 `git.commitGuide` 决定。

**Non-Goals:**

- 替换型定制（`context`、`decomposition`、`reach`）纳入扩展；它们保持为框架定制点。
- 第三方扩展提供 CLI 执行的程序；扩展只注入知识。
- 改写 Reviewer 从功能出发确定查看范围的现有指导。
- 内部角色与制品的 `.after` 点。

## Decisions

### D1 Git 前置条件与工作流策略的划分

划分标准：主 Agent 作出的质量判断与 Git 基础设施属于核心；代码如何隔离和交付属于扩展。核心保留 commit 绑定、Review/Seal、diff 导航、Opt 的 Git 保存与恢复、early partial Review 的 detached worktree、阶段提交。Git 扩展只承担 Apply 前隔离方式选择与归档后的合并、worktree 清理和分支删除。需要 Git 的 CLI 入口在非 Git 仓库明确报错；放弃归档不需要 Git。

否决：让主流程完全不依赖 Git（需要写入序号绑定、`state` 字段、Quality v6、模型自行回滚等兜底，且 Reviewer/Optimizer 的改动导航依赖 diff）；把 partial Review 归为 Git 扩展（核心 Reviewer 协议会引用扩展功能）。

### D2 hook 机制

- **形式**：只追加，词汇只有 `before` / `after`。点覆盖阶段（explore、propose、build、snack、apply、archive，含 Quality 子阶段 opt、seal）、阶段内收尾自查（`explore|propose|apply.self-review.before`）、内部角色（reviewer、optimizer、experimenter）与制品（proposal、design、tasks、semantic-delta）。阶段 `.after` 只设在有可靠完成触发点的阶段；不设 `review.before`（被 `apply.self-review.before` 覆盖）。替换语义不进入 hook：替换在 `before`/`after` 点上没有对象，且以后若需要再统一纳入扩展。
- **hook 表**：代码中的一张表登记每个点的名称、框架此时保证、送达方式与位置；生成、读取、文档与测试共用。新增点只改一行。
- **送达**：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关。读取时先验证启用扩展的声明及本点引用；失败非零退出，不输出部分指导，诊断指出 hook 点、扩展、相关路径与原因，并提示 Agent 告知用户。验证通过后按合并顺序输出，合法空点成功返回空。包括从空变为非空在内，任何内容变化都无需 update。`apply.after`、`build.after`、`archive.after` 随 `quality seal`、`candidate promote`、`archive` 的成功输出携带，使工作流只在 CLI 确认成功后自动交付。用户与 Agent 可随时主动预览任何点，按约定使用指导。
- **顺序**：同一点先按 `extensions:` 顺序拼接，再追加项目 `hooks:`；每段带来源标题 `**Additional guidance from \`<source>\`:**`。注入只增加指导，不能放宽 Philosophy 第 5 条列出的不可偏离项。
- **时机**：`.before` 内容从该点起适用；需要先完成的前置动作由注入内容自行写明，不设统一的「先完成」规则（`.before` 同时承载全程指导，统一规则会误读后者）。
- **更正**：取证发现 CLI 不注册 `instructions` 命令，制品 `.before` 改为与其他点相同，在 `.xirang/references/artifacts/<id>.md` 生成读取指令；`config project --artifact` 只为过滤 rules 存在，随 rules 迁出而移除。

否决：按内容决定是否生成入口（内容变化会迫使用户重新运行 update）；生成时把内容直接写进工作面（修改内容必须 update，项目内容混入框架指导）；操作级注入（与 harness 自身 Hook 重复）；Adapter 状态操作 save/restore/view（现有行为本就由知识描述触发条件）。

### D3 扩展的声明与启用

`.xirang/config.yaml` 的 `extensions:` 列出启用的扩展：内置扩展按名称（`git`），项目扩展按目录路径。独立检查沿用相同的引用方式，启用前后均可通过目录检查项目扩展。扩展目录含 `extension.yaml`，声明 `name` 与 `hooks`（点 → 知识文件），配置顶层键直接使用 `name`，退役 `configNamespace`。扩展名必须不含点号 `.`。第三方扩展名须避开框架保留的配置根键（含退役根键）；声明检查须指出扩展名与冲突的前缀。内置 `git` 使用 `git.*`。单选 `git.isolation` 或与 `B.Demo` 一起选择时均返回内置隔离策略；`A.Demo`、`B.Demo` 可按各自扩展名查询。扩展配置路径首段精确匹配名称，后续段定位字段。扩展 A 和 B 各有 `Demo` 字段。`A.Demo: quick` 与 `B.Demo: strict` 应在完整投影同时呈现，分别选择时只返回对应扩展的值；交换启用顺序，归属与值保持一致。内置 Git 扩展随 CLI 包发布，由 setup 安装到 `.xirang/extensions/git/`。启用的扩展目录缺失或声明无效时，`config check` 报错，读取失败而不静默跳过。`setup` 新配置默认 `extensions: [git]`。普通加载、核心字段选择和 update 迁移只读取项目配置；扩展损坏不阻断核心查询或配置迁移。显式查询扩展字段、请求完整配置投影或运行 config check 时，按已启用扩展声明确认命名空间归属；未声明或已退役的字段不作为扩展配置返回。

`xirang extensions check [内置扩展名或项目扩展目录]` SHALL 只读验证扩展：指定对象时检查该扩展，无须先启用；不带参数时检查项目已启用的扩展。检查声明格式、hook 点名及所有声明的知识文件是否可读，不执行文件内容。通过退出 0；失败非零退出并指出扩展、相关路径和原因。 update 不调用该命令，也不检查或刷新扩展。

### D4 Change 基线

`xirang quality baseline "<change>"` 把基线写入现有 Quality JSON（v5 记录新增 `baseline` 对象，不升级版本，属于本次 breaking change 的一部分）：`baseCommit`、`branchName`、`checkoutRoot`。首次运行时检查未提交改动，本 Change 目录与 `xirang status` 列出的绑定 Record 视为 Change 本身；有其他改动时拒绝并列出路径，用户同意后以 `--include-dirty` 重跑。再次运行时只核对当前分支与 checkout 根目录，一致则原样返回，不一致报错并说明差异；不覆盖基线。准备通过后先进入实际工作的 checkout；worktree 在转移提交前记录基线，后续核心步骤重跑只核对。

否决：基线留在 Agent 手写的文件中（CLI 无法保证真实）；去掉基线（Contract 术语之外的误改、遗留物只能靠完整 diff 发现）；恢复核对由 Git 扩展让 Agent 执行（与确定性检查交给 CLI 的取向相反，且不隔离时同样需要）。

### D5 `xirang workspace` 命令组

命令组按操作对象命名（当前 checkout 相对本 Change 的状态），与 `arch`、`candidate`、`record` 的名词风格一致。

- `review-check "<change>" --kind <full-change|incremental> [--early-partial] --project-root "<root>"`：校验活动 Change 与委派字段、启动目录的 checkout 根目录与 projectRoot（规范化路径，含 Windows）、工作区干净（仅实际实现 checkout 中本 Change 的 `.quality.json` 例外）、基线 commit 可解析、检出资格（普通审查要求分支与目录等于基线；`--early-partial` 要求 detached HEAD，且基线是 HEAD 祖先、HEAD 是实现分支最新 commit 的祖先）。通过时返回 `baseCommit` 与 `head`；Reviewer 开始与返回前各运行一次并比对 `head`。
- `changed-files "<change>"`：返回基线到 HEAD 已提交改动与未提交改动的路径并集，只返回路径。

Reviewer 的检出资格脚本、路径比对与干净检查从指导中删除，其测试由执行提示词代码改为 CLI 测试。否决：`subagent`（像在指挥子代理）、`quality changes`（与 Change 混淆）、`inspect`、`scope`。

### D6 归档后由 Agent 单独提交

默认、quick、abandon 新归档均 SHALL 在任何写入前读取 `archive.after`。失败则报错并保留正式模型、活动 Change、绑定 Record 与 HEAD；修复或禁用扩展后可重试。仅新归档成功时交付预读内容，查询既有归档既不读取也不交付。

完全空的 Change 不能形成可随 Git 检出的归档。交付前拒绝并提示补充实际制品，不生成占位文件；放弃不受此限制。

CLI SHALL 封存 Change 与绑定 Record，交付时同步模型，不暂存、不提交、不接收提交说明参数，回执不含 Git 提交哈希。

默认和 quick 的新归档成功后，Archive Agent SHALL 按 `git.commitGuide` 单独用 Git 提交本次模型同步、Change 与绑定 Record 的活动路径删除及归档副本；不混入无关暂存或工作区改动，不能区分时停止。提交成功后才继续交付后的合并与清理，使用 Agent 实际提交的哈希。提交失败报告“已归档、未提交”，保留归档，不重新运行 archive、不合并。

放弃不触发 Git 操作。已有归档查询只返回位置，不重新交付 hook。本 Change 不新增并发保护或 Windows 专项验证。

### D7 `git.commitGuide`

一个核心配置键，指向用户的提交说明指导文件（本仓库为 `~/.codex/skills/git-commit-reasons/SKILL.md`），接受项目根相对、`~/` 与绝对路径；`~/` 按各平台用户主目录展开；文件不存在或不可读时告警并按未配置处理，`config check` 只告警。适用于 Apply 期间主 Agent 的全部提交（阶段保存、修正、Opt 结果、反思）与归档提交；Agent 以 `xirang config project --read git.commitGuide` 读取。归档提交说明在 guide 要求逐文件列出时，归档目录与模型同步各作一项。`git.commitMessage.boundary|archive|merge` 与三份内置模板退役：沿用退役字段规则加载时告警并省略、check 建议删除，不迁移。

### D8 Git 扩展内容

- `apply.before`：未存在 `.git-isolation.json` 时按用户输入或 `git.isolation` 选择 branch、worktree 或当前分支（`ask` 询问）；工作区有本 Change 与绑定 Record 之外的未提交路径时另提供 worktree 选项；branch/worktree 读取对应 reference，准备阶段通过后执行；当前分支无额外步骤。
- branch：记录 `originalBranch`，创建或经确认切换 `<change-name>`，核对当前分支，写 `.git-isolation.json`（`method`、`originalBranch`）。
- worktree：按 ATE 原则简化——从 HEAD 创建 worktree；转移本 Change 目录、绑定 Record 与用户确认的未提交文件（混合文件由用户决定）；在新 worktree 先记录转移提交前的 HEAD 为基线，再提交转移文件并核对 `xirang status` 的绑定 Record 齐全；只清理源目录中被转移的文件；写 `.git-isolation.json`（`method`、`originalBranch`、`sourceRoot`）。删除已删除 Record 的归属识别、字节与临时检出核验、清理前逐项再核对。
- `archive.after`：放弃或归档中没有 `.git-isolation.json` 时不做任何事；否则读取 `git.merge.strategy`、`git.branch.deleteAfterArchive`、`git.commitGuide`，worktree 时确认 `sourceRoot` 在 `originalBranch`，以一次 `&&` 串联合并 `<change-name>` →（worktree）`git worktree remove`（不加 `--force`）→（配置要求且非 squash）`git branch -d`；冲突、脏 worktree、未合并分支由 Git 拒绝，失败即停，保留仍存在的 worktree 与分支。合并说明：no-ff 一行引用归档提交哈希；squash 按 guide 描述合并内容（归档目录与模型同步各一项），无可读 guide 时 `git commit -C <归档提交>`；ff-only 无说明。报告合并策略、完成或待办及原因、worktree 与分支去留。

### D9 配置迁移与本仓库配置

`xirang update` 以 configVersion 3 迁移：`stageRules.<键>` → `hooks["<键>.before"]`，`rules.<制品>` → `hooks["<制品>.before"]`，`apply.defaultIsolation` → `git.isolation`；保留原文、注释与排版；旧键不保留为别名。setup 新配置含 `configVersion: 3`、`extensions: [git]`、`git.isolation: ask`。本仓库 `.xirang/config.yaml` 在本 Change 中手动调整：反思规则移到 `hooks["apply.after"]`（措辞见下），其余 stageRules 由迁移处理，配置 `git.commitGuide`。

配置错误与迁移失败统一提示 Agent 按当前 CLI 格式修复；保留原始诊断，不设新旧键并存专用策略。

### D10 指导措辞

29 处提示词措辞已在 Explore 逐处确认，原文、改后与理由保存在 `framework-extensions-and-git-adapter.md` 的 `wording-*` 条目，Apply 直接复用；Apply 可按实现调整措辞、补齐新发现的关联位置，改变已确认行为时再次确认。要点：

- Apply：Flow 第 2 步改为基线步骤（`xirang quality baseline`，CLI 列出未提交路径时询问纳入或停止，`--include-dirty` 仅按用户选择）；删除准备第 7、8 步与恢复小节首句；准备第 2 步不再读隔离配置；skill 正文新增「Write every commit message in Apply by the guide from `xirang config project --read git.commitGuide`.」；`output.md` 删除「Archive owns branch return and isolation cleanup」。
- Reviewer：「Input and snapshot validation」只保留 `workspace review-check` 条、增量审查对象定位条与 `git diff <baseCommit> HEAD --name-only` 导航条；Role 起始段已确认的字面说明不变。
- Optimizer：第 41 行改为输入 → mode 门禁 → 从 `workspace changed-files` 起步；写入边界移到 Role 小节（「Edit only implementation and tests; do not create or rewrite Git history.」）；第 43 行整段删除。
- Archive：调用 archive 不传提交说明；只有新交付成功后单独执行归档提交，再按扩展指导处理分支。
- Quality：`seal.md` 删除「include it in the normal Git handoff」。
- 共享：`Configuration use` 的 stageRules 句改为 hook 作用范围并说明 CLI 输出携带的 `hooks` 部分；`design-revision.md` 固定生成 `propose.before` 读取指令。
- 本仓库 `apply.after`：「回顾本次 Change，将值得 Xirang 自优化的点连同证据记入 `docs/reflection/` 并单独提交；没有则说明。」

#### 实施用措辞索引

- `wording-03`：Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes a `hooks` section, follow it as that point's guidance. Hook guidance adds to built-in guidance rather than replacing it.
- `wording-05`：2. Step 2: Baseline — run `xirang quality baseline "<name>" --json`. If it lists uncommitted paths, ask the user whether to include them in the baseline or stop; rerun with `--include-dirty` only on the user's choice. Never alter those files.
- `wording-07`：2. Run `xirang status --change "<name>" --json`, `xirang config project --select proseLanguage`. Read the effective `proseLanguage`. Query `xirang quality status "<name>" --json` when current conclusions or missing Quality gates are needed. …（其余不变）
- `wording-08`：用户确认措辞（`guidance/skills/apply-change.md` 恢复小节）：标题「### Resume after Preparation and isolation」改为「### Resume」；删除整句「Do not enter a later step or read its reference until Preparation and any required isolation are complete.」，其余不变。skill 头部 `references:` 列表删除三份 `apply/isolation-*.md`（生成清单同步）。
- `wording-09`：- Before changing directories or reading Review inputs, run `xirang workspace review-check "<changeName>" --kind <reviewKind> --project-root "<projectRoot>"` from the launch working directory. Add `--early-partial` only for an incremental assignment explicitly identified as early partial Review during Apply and naming the selected goals. Use the returned baseCommit and head, and bind your opinion to that head. Run it again before returning and require the same head. A failed check is a delegation error: report it to the main Agent and return no Review opinion.
  - 增量审查对象定位条（原文不变）。
  - Use git diff <baseCommit> HEAD --name-only to navigate. Review committed HEAD contents.（原文不变）
- `wording-11`：Derive changeDir from the checkout's absolute projectRoot and changeName. If mode is missing or invalid, do not implement; report the delegation gap. Start from the files listed by `xirang workspace changed-files "<changeName>"`, follow their callers and dependencies as the work requires, and assess final file contents, not diff hunks alone.
- `wording-12`：You are Xirang's delegated Optimizer. The main Agent owns scope, result commits, further investment, independent Review scope and Seal. Edit only implementation and tests; do not create or rewrite Git history.
- `wording-13`：用户确认：删除 `guidance/agents/optimizer.md` 第 43 行整段（「Keep inspection read-only…」至「…independent incremental Review.」）。依据：各句与第 19、23、27、49、53、55 行重复；「Do not automatically inherit stageRules.apply or enter a user stage」源自 477a5c464 的 stageRules 作用域隔离，目的已由 role-rules 片段「Do not inherit other stage or role guidance」覆盖，无独立作用。
- `wording-14`：用户确认（修订先前「移入 Git archive.before」的提议）：删除 `guidance/skills/archive-change.md` 第 3 步「Prepare delivery」整步，不移入 Git 内容。依据：识别已删除 Record 已按 ATE open-deterministic-git-prep 与 record-handling-on-archive 取消；读取隔离记录移到 Git `archive.after`（归档后从归档目录读取）；未提交改动由 CLI 在移动前检查。Git 扩展不在 `archive.before` 注入内容。
- `wording-15`：回顾本次 Change，将值得 Xirang 自优化的点连同证据记入 `docs/reflection/` 并单独提交；没有则说明。
- `wording-16`、`wording-17`：按 D6 先调用 CLI，再按 guide 单独执行 Git 提交。
- `wording-18`：用户确认：删除 `guidance/skills/archive-change.md` 第 5–6 步「Git handoff and agent git flow」整步，后续编号前移。合并、清理与分支处理由 Git 扩展 `archive.after` 内容随 `xirang archive` 成功输出送达；Git 配置由 Git 内容读取；`git.commitMessage.*` 退役；非 Git 仓库由 CLI 入口报错。
- `wording-19`：用户确认措辞（`guidance/skills/archive-change.md`；经用户修订：不新增 archive commit）：
- `wording-20`：用户确认：`guidance/skills/archive-change.md` 第 1 步末尾删除「; do not resume Git handoff」。已归档时 CLI 只返回 alreadyArchived，不携带 `archive.after` 内容。
- `wording-21`：Write every commit message in Apply by the guide from `xirang config project --read git.commitGuide`.
- `wording-22`：Unless `changeDir/.git-isolation.json` exists, select branch, worktree or current-branch isolation from explicit user input or `git.isolation`; only `ask` prompts when no method was selected. When the workspace has uncommitted paths besides this Change and its bound Records, also offer worktree isolation. For branch or worktree, read the one matching reference and follow it after Preparation; record the baseline on the selected checkout before any transfer commit:
  - branch: `.xirang/extensions/git/isolation-branch.md`
  - worktree: `.xirang/extensions/git/isolation-worktree.md`
  Current-branch isolation needs no further step.
- `wording-23`：# Git Branch Isolation
  1. Record the current branch as `originalBranch` before switching.
  2. Check `git show-ref --verify --quiet refs/heads/<change-name>`. If the branch exists, require explicit confirmation before `git switch <change-name>`; otherwise create it with `git switch -c <change-name>`.
  3. After switching, verify `git branch --show-current` equals `<change-name>`. Stop on mismatch.
  4. Persist `path.join(changeDir, '.git-isolation.json')` with `method: "branch"` and `originalBranch`.
- `wording-24`：# Git Worktree Isolation
  1. Record the current branch as `originalBranch` and create a clean worktree from `HEAD`, normally with `git worktree add .worktrees/<change-name> -b <change-name> HEAD`.
  2. Transfer this Change's files under `.xirang/changes/<name>/`, every Record that `xirang status --change "<name>" --json` lists as bound, and the uncommitted paths the user confirms. If a file mixes this Change with unrelated edits, ask the user to include the entire file, split it manually and retry, or abandon worktree isolation. Copy each path's final state into the worktree, reproducing deletions.
  3. In the new worktree, record the Change baseline before committing any transferred paths. Commit the transferred paths and confirm that `xirang status --change "<name>" --json` reports the same bound Records. Stop on any mismatch before touching the source.
  4. In the source checkout, restore the transferred tracked paths with `git restore --source=HEAD --staged --worktree -- <paths>` and remove transferred untracked files. Touch no other path.
  5. Persist worktree `changeDir/.git-isolation.json` with `method: "worktree"`, `originalBranch` and absolute `sourceRoot`.
- `wording-25`：# Git Delivery
  After an abandon, or when the reported archive has no `.git-isolation.json`, do nothing. Otherwise read `git.merge.strategy`, `git.branch.deleteAfterArchive` and `git.commitGuide` with `xirang config project --select git`.
  For worktree isolation, confirm that `sourceRoot` is on `originalBranch`; do not reset, clean, stash or commit unrelated changes there. Then, in one `&&`-chained call, merge `<change-name>` into `originalBranch` with the configured strategy; for worktree isolation, remove this worktree with `git worktree remove` without `--force`; and when `deleteAfterArchive` is true and the strategy is not squash, delete the branch with `git branch -d`. Let Git refuse conflicts, dirty worktrees and unmerged branches. On any failure, stop, keep the worktree and branch, and report what completed.
  Merge message: for no-ff, one title line referencing the archive commit hash; for squash, a message by the guide for the squashed content, listing the archived Change and the model sync as one entry each, or `git commit -C <archive commit>` when no guide is readable; for ff-only, none.
  Report the merge strategy, what completed or remains pending with the reason, and whether the worktree and branch were removed or kept.
- `wording-26`：用户确认：`guidance/references/quality/seal.md` 第 12 行删除「; include it in the normal Git handoff」。Quality JSON 位于 Change 目录，随 Change 移入归档并由 Agent 的归档提交带上。
- `wording-27`：用户确认：`guidance/references/apply/output.md` 第 8 行删除「; Archive owns branch return and isolation cleanup」，保留「Apply MUST NOT switch branches or remove the worktree」（Agent 在实现 checkout 归档提交，`archive.after` 在该 worktree 合并与清理）。
- `wording-28`：- `<stage>.before` / `<role>.before`：各 skill 与角色说明中原 `{{stage-rule-entry}}` 位置；
  - `explore.self-review.before`：`references/explore/summary.md`「Before a ready Summary:」之前；
  - `explore.after`：同文件末尾，交接 Propose 时；
  - `propose.self-review.before`：`references/propose/closing.md` 第 10 步开头；
  - `propose.after`：同文件第 12 步之后；
  - `snack.after`：`skills/snack.md` 结束总结之前；
  - `apply.self-review.before`：`references/apply/implementation.md` 第 23 行委派前保证检查开头；
  - `opt.before`：`references/quality/optimization.md` 标题之后；
  - `seal.before`：`references/quality/seal.md` 标题之后。
- `wording-29`：Follow the output of `xirang hooks --read <point>`.

### D11 模型位置

协作结构下新增 `extensions`，与 Participants、Interaction Surfaces 并列（谁参与 / 通过什么操作 / 注入什么知识），下设 `extension-mechanism` 与 `git-adapter`；`branch-isolation` 改挂到 `git-adapter`。新增 Relationship Kind `extends`（扩展在目标阶段的 hook 点追加知识，不改变目标的门禁）：现有 `constrains` 只表示限制，Git 扩展还会增加流程内容。`workspace-commands` 位于 Deterministic Operations 下。`AGENTS.md` 的 Project Definition 同步增加 Extensions。

### 关键路径保证与验证

| 保证 | 验证方式 |
|---|---|
| K1 hook 内容只在其点送达：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关；`--read` 按扩展顺序再项目 `hooks:` 合并并带来源；`apply.after`、`build.after`、`archive.after` 只在对应 CLI 成功时随输出出现 | 生成器与 CLI 持久测试；核对登记位置、不同扩展配置下生成结果相同、空点与读取失败的区别 |
| K2 基线真实且稳定：首次只在无其他未提交改动（或用户确认）时记录实际 checkout 的 HEAD、分支与根目录；再次调用不覆盖、在错误分支或目录报错 | CLI 持久测试覆盖首次、拒绝、`--include-dirty`、重跑一致与不一致 |
| K3 Reviewer 不在错误状态上审查：`review-check` 对错误 checkout、脏工作区、不合格检出与缺少基线均拒绝，通过时返回待审 `head` | CLI 持久测试，含 early partial detached checkout 与 Windows 路径规范化 |
| K4 CLI 封存不修改 HEAD 或 index，Agent 提交失败仍保留归档，不重跑或合并 | CLI 回执与 Git 状态对照，阅读 Archive 工作面并验证提交失败路径 |
| K5 Git 扩展的隔离与交付：实际 checkout 中先记录基线、再提交转移文件；`archive.after` 按策略合并与清理，无隔离记录时不做任何事 | 一次性真实运行：在临时仓库按 branch 与 worktree 各走一遍 Apply 入口与归档后流程，证据存放在仓库外 |
| K6 配置迁移保留用户意图：stageRules、rules、apply.defaultIsolation 的内容迁到新键且原文不变 | update 迁移持久测试 |

按已确认安排，机制、Quality 与 CLI 目标（G1–G5）完成并提交后，对这些目标发起一次 early partial Review；它不替代整个 Change 的 full-change Review。

### 测试策略

持久测试只覆盖确定性行为：CLI 命令的正常、拒绝与重跑路径，配置解析、check、迁移与 commitGuide 路径处理，生成器的读取指令位置、hook 表完整性、`.xirang/hooks.md` 与 reference 清单。提示词含义与措辞由主 Agent 与 Reviewer 阅读生成后的工作面一次性评估，不写措辞断言；受影响测试中已有的措辞断言随改动删除。Reviewer 检出资格脚本的测试（执行提示词中的代码）随脚本删除。

## Risks / Trade-offs

- [转移提交成为基线会漏掉转移来的实现] → 已裁决纳入。临时 Git 实验中，转移 `carried.ts` 再提交 `later.ts`，转移前的基线能列出两者，转移后的基线只列出后者；K2、K3、K5 联合验证前者。

- [进行中的旧 Change 只有 `.apply-isolation.json`，归档后不会自动合并] → proposal 标为 BREAKING；归档后由用户手动合并。
- [归档与 Git 提交分步] → 区分 CLI 封存结果与 Agent 提交结果，不把已归档误报为已提交。
- [用户主动验证成功后文件仍可能被删除] → 读取时验证当前状态，错误不伪装为空；新归档预读，历史查询不受影响。
- [worktree 转移不再做字节与临时检出核验] → 与 ATE 放弃的归档防护同属假设风险，交由 Git 拒绝与 `xirang status` 绑定集合核对。
- [基线、`review-check` 与 Git 扩展跨 Apply、Reviewer、归档三个机制：基线若记录在错误目录，Reviewer 与归档合并都会出错] → 在实现 checkout 中、转移提交前记录基线，基线重跑核对分支与目录，`review-check` 以基线校验检出资格。
- [hook 内容由用户负责，可能写出与门禁冲突的指导] → 注入只追加，Philosophy 第 5 条的不可偏离项不因注入改变。

## Migration Plan

1. 发布后 `xirang update` 把配置升到 configVersion 3，迁移 stageRules、rules、apply.defaultIsolation，删除旧隔离、交接与提交模板 reference，生成静态 `.xirang/hooks.md` 与读取指令。已有项目若启用 `git` 而尚未安装该扩展，通过 setup 安装。
2. 退役键 `git.commitMessage.*` 加载告警，`config check` 建议删除并提示改用 `git.commitGuide`。
3. 进行中的 Change 不迁移 `.apply-isolation.json`；需要继续时重新进入 Apply 并记录基线，归档后手动合并。
4. 回退：恢复上一版本 CLI 并还原配置文件。

配置迁移与检查：框架生成的 YAML 说明 SHALL 放在对应键上方的独立注释行。迁移受影响键的行尾注释时，保留文字并移为独立注释行；未修改字段保持原布局。不能安全迁移时保留原文件和版本并报告原因。`config check` SHALL 汇总所有可独立检查的问题：两个已启用扩展均缺声明时报告两条路径，同一合法声明中两个知识文件均缺失时报告两个文件。`hooks --read` 失败仍不输出部分指导。
