---
entity: element-declaration
identity: assignment-commands
kind: capability
parent: deterministic-operations
title: Assignment Commands
definition: Assignment Commands 是以 Change 实施基线和实际 Git 检出为依据的委派与改动查询能力。它在 Exchange 建立和复核 Review 与 OPT 委派，为 Subagent 指明工作位置，并提供改动路径导航。命令位于 `quality` 命令组；基线记录、意见导入与 Quality 状态查询由 [Quality CLI](element:quality-cli-gate) 承担。
---

## Contract

### Section: Scope and Non-goals

Assignment Commands SHALL 以活动 Change 的实施基线提供 `quality assign`、`quality open` 和 `quality changed-files`。创建委派只写本地 Exchange，打开与查询保持只读。审查充分性、工作授权和流程选择由 Agent 判断。

### Section: Business Logic

**位置与标识**

Agent 在实际受审或优化检出运行 `xirang quality assign <change> review --project-root <root>` 或 `xirang quality assign <change> opt --project-root <root>`，以标准输入提供一个 JSON 对象。`<root>` 是定位共享 Exchange 的原始项目绝对根。CLI SHALL 从当前 Git 状态取得实际 checkout、分支和 HEAD，核实它与原始工作区、该 Change 的基线及实施检出同属一个项目。路径按平台解析为实际目录，禁止用子目录冒充根。

普通 Review、复审和 OPT 使用基线所指实施根和分支。仅提前局部 Review 使用同仓库、独立且干净的 detached 检出，HEAD 须由基线派生，可尚未合入。创建委派、首次启动和通常复核时，HEAD 须与本次工作起点相符，检出须干净，只有实施检出允许本 Change 的 `.quality.json` 尚未提交。中断的 OPT 另按接续规则复核。

**Review 输入**

委派声明 `full`、`early-partial` 或 `follow-up`，以及适用的改进目标或实施目标、复审对象、是否负责整体评价、应参考的评价、仓库外证据与已知证据缺口。`full` 的 `change` 覆盖改进与整体，`group` 的 `goals` 为一个或多个 Proposal 改进目标名称，`overall` 独立评价分组后的整体效果。CLI 只检查各名称为非空文本，由 Reviewer 对照提案定位。`early-partial` 的 `goals` 指定非空的实施目标编号选集，CLI 须核实每项目标在受审提交中存在且为 `[x]`，否则拒绝委派。`follow-up` 指明要复核的修正或优化改动及相应依据。

CLI SHALL 以受审提交中的 Change 为准，检查整个任务文件的结构、引用、父子状态与跳过理由，核对早审所选实施目标存在。合法待办可以保留。缺文件、仅含修正或任务结构非法时拒绝委派。显式无目标不妨碍按改进名分组或整体评价。跳过项的历史引用仅核对格式，不作为当前目标的依据。已知缺口与证据分开登记。仓库外证据引用包含文件路径、取得时的提交和简短说明。路径为绝对路径或相对于原始项目根 `<root>` 的路径；CLI SHALL 以平台路径规则将其解析为实际文件，不以该 Change 的 Exchange、实施检出、当前目录或委派编号目录为相对基准。解析结果须是该 Change 的 Exchange 内的文件，经真实路径解析后仍在其中，取得时的提交须可解析，否则以 `EVIDENCE_INVALID` 拒绝。可信度与适用范围由 Reviewer 判断。被引用评价须可对应到本 Change 的实际委派，按各自受审提交定位，可以早于本次委派所审的提交。

**OPT 输入**

委派指明是否只读，可提供范围和约束。范围缺省为完整 Change。CLI 以实施检出的当前 HEAD 为优化起点。Subagent 可取得相关的既有优化交付，独立取得优化依据。Opt Context 的 `related` 只包含既有 OPT 交付，不包含 Review 评价。

**发布与复核**

CLI 按 Exchange 的统一编号分配规则发布上下文，返回 `assignmentId` 和委派位置。创建、打开与接续三种调用 SHALL 返回同一结构 `{operation, assignmentId, role, assignment, commit, paths: {context, delivery}, checks}`，OPT 委派另含 `related`：`operation` 为 `created`（本次新建了该编号）、`opened` 或 `resumed`，使创建的副作用在结果中可见；`checks` 给出 head、checkout、baseline 与 identity 的核对结果，接续时检出含未提交工作则为 `dirty-allowed` 并列出路径；不重复 Context 中已有的绝对路径。Context 保存原始证据登记；结果中的 `assignment` 与 Context 相同，只是每项 `evidence[].path` 为按上述规则解析的绝对路径，同一证据只给出一个路径。Review 委派的结果不含相关意见，Reviewer 从 [Quality CLI](element:quality-cli-gate) 的正式历史读取已有评价。Subagent 以原始项目根、Change 名和编号运行 `xirang quality open <change> --project-root <root> --assignment <id>` 打开委派；委派类型由委派本身决定。CLI SHALL 从所指实际检出复核标识、角色、基线、提交、适用范围和 Review 的登记证据；提前局部 Review 还核对 detached Review Change 与实施 Change 的 identity 和 Context 一致。实施 HEAD 可以前进，但标识必须相同。标识缺失或冲突时不得发布或读取可用委派。返回此次委派的工作位置、实施基线、目标提交、角色与模式、范围、相关资料和交付位置。打开委派不要求 Subagent 先知道实际检出。受审内容与委派目标取自同一提交。

**接续 OPT 原委派**

Agent 明示恢复时，Subagent 使用 `xirang quality open <change> --project-root <root> --assignment <id> --resume`。该选项只用于打开尚未交付的 OPT 原委派。CLI SHALL 复核原始项目、Change、实施基线、实际检出根和分支、角色与授权。改进委派允许 HEAD 为原优化起点或其后代，允许存在未提交工作。返回原上下文，并分开给出当前 HEAD 和未提交路径，覆盖暂存、未暂存及未跟踪的改动。只读委派仍要求原起点和通常的洁净状态。

恢复查询不写入状态，不换号或改变原优化起点、范围和约束。提交关系与现场差异供 Agent 核实归属，不证明改动来自本次委派。

**改动路径**

`xirang quality changed-files "<change>"` SHALL 返回基线 commit 到 HEAD 的已提交改动与当前未提交改动的并集（仓库相对路径、去重），不返回 diff 内容。每个文件标明状态：`M`（修改）、`A`（新增）、`D`（已删除）或 `?`（未跟踪），来源 `origin` 为 `committed` 或 `uncommitted`，类别 `category` 按显式路径前缀确定：`.xirang/changes/<change>/` 下为 `change`，`.xirang/model/` 下为 `model`，其余为 `project`。默认文本每行为状态与路径；JSON 的 `data` 为 `{baseCommit, head, files}`，`files` 每项为 `{path, status, origin, category}`，无改动时为空列表。路径集可能包含 Change 的 `.quality.json`；Optimizer SHALL 使用 Opt Context 的 `related` 取得既有优化交付，不打开混合 Review 与 OPT 历史的原始 `.quality.json`。上述命令均支持 `--json`；`quality assign` 的标准输入负载按输入契约读取。未取得必要输入不创建委派。

### Section: Edge Cases and Exception Handling

非 Git、活动 Change 或必要基线缺失、根或分支不符、基线提交无法解析、Git 调用失败时，CLI SHALL 报告对应原因。缺少基线时提示先记录基线。脏检出列出相关路径。非法选集、任务格式或缺失的引用定位到具体参数、任务或资料。上下文缺损、属于另一 Change 或角色、检出或 HEAD 不符合所选操作时拒绝复核。`--resume` 只用于打开 OPT 委派，不用于 Review 委派。OPT 已有交付文件、已导入或无法确认起点与当前 HEAD 的祖先关系时，均拒绝续做，保留现场。失败不得签发可用委派、改写原上下文或产生正式意见。失败原因以可区分的诊断 code 给出，至少区分 `CHECKOUT_HEAD_CHANGED`、`CHECKOUT_DIRTY`、`BASELINE_MISSING`、`EXCHANGE_MISSING`、`ASSIGNMENT_UNKNOWN` 与 `TASKS_CONTRACT_UNRESOLVED`（任务引用的 Contract 无法解析，须回到 Propose 调和），不以单一泛化 code 概括。

### Section: Key Examples

以下场景 SHALL 核对委派、证据及改动的实际来源。

#### 原始根与实施检出不同

原始根为 `/repo`，基线记录 `feat-x` 分支和 `/repo/.worktrees/feat-x`。在该实施检出仅有本 Change 的 `.quality.json` 未提交时，以 `/repo` 创建整体委派成功。Subagent 从原始根读取，获得实施检出和它的 HEAD。直接在 `/repo` 创建同一整体委派被拒绝。Windows 对 `C:\repo` 和 `C:\repo\.worktrees\feat-x` 做相同判断。

#### 提前审查与整体送审

G1、G2 已完成，G3 与 R1 等待外部证据，G4 合法跳过。独立 detached 检出可提前审查 G1、G2，选 G3、G4 或不存在的 G5 被拒绝。实施检出可带着证据缺口请求整体 Review。两次委派均保持 G3 与 R1 待办。若独立检出有未提交的 `.quality.json`，提前审查检查失败。

#### 任务与外部证据

已关闭的 G1 含未处置子项时，创建委派失败并定位任务。任务合法后，引用不存在的运行日志或不可解析的证据提交仍失败。补齐文件与有效提交后，上下文保留路径、提交、说明与其余缺口。

#### 证据路径以原始项目根为基准

原始根为 `/repo`，Change `demo` 的 Exchange 为 `/repo/.xirang/exchange/demo`，实施检出为关联 worktree `/repo/.worktrees/feat-x`。证据 `/repo/.xirang/exchange/demo/apply/a.log` 登记为该绝对路径或 `.xirang/exchange/demo/apply/a.log` 时均创建成功，Context 保留原登记。Reviewer 在关联 worktree 中打开委派，`assignment.evidence[0].path` 为 `/repo/.xirang/exchange/demo/apply/a.log`，可直接读取。登记为 `apply/a.log` 时解析为 `/repo/apply/a.log`，不在 Exchange 内，创建失败并报 `EVIDENCE_INVALID`。创建成功后文件被移走，打开该委派同样报 `EVIDENCE_INVALID`。Windows 原始根 `C:\repo` 下登记 `.xirang\exchange\demo\apply\a.log` 或 `.xirang/exchange/demo/apply/a.log`，均解析为 `C:\repo\.xirang\exchange\demo\apply\a.log`。

#### Review 结果不含相关意见

分组委派 3 已导入，Agent 创建引用 3 的整体评价委派 4。创建与打开 4 的结果不含 `related`，`assignment.references` 为 `[3]`；Reviewer 用 `xirang quality status demo --history` 读取 3 的意见。引用未导入的编号或整体评价不引用分组评价时仍拒绝创建。同一 Change 的 OPT 委派结果照常返回只含既有 OPT 交付的 `related`。

#### 无实施目标的审查

受审提交中的 `demo` 只有 `## Goals: none`。整体评价及按提案“统一判定”分组均可委派，空白组名或早审 G1 失败。追加合法 R1、R2 后仍能整体审查及复审修正，不得以 R1 冒充 G1。任务文件删除或只留修正时，旧形成标记也不能使委派成功。

#### OPT 起点

实施基线为 A，当前 HEAD 为 B，暂无 Review 意见。创建 OPT 上下文得到实施基线 A 和起点 B。Subagent 开始前切到 C，复核原委派失败。

#### 换人接续与普通启动

委派 7 从 C0 开始，已在实施分支提交 C1，暂存区有 B，工作区有未暂存的 C 和未跟踪的 D。普通启动失败；明示恢复时返回原编号、原起点 C0、当前 C1 和 B、C、D，原上下文不变。Windows 实施根 `C:\work\impl` 和 POSIX 的 `/work/impl` 结果一致。若 HEAD 仍为 C0 但有 B，同样只能按恢复方式读取这次改进委派。

#### 不能接续的委派

与 C0 分叉的 HEAD、同仓库另一检出、错误分支、已交付的 7、已导入但交付文件丢失的 7 均不能接续。只读委派从 C0 移至 C1 也不能借恢复继续。恢复失败时不新建委派或改变任何交付。

#### OPT 历史与 changed-files

Change 的 `.quality.json` 同时保存 Review 和 OPT 历史，并出现在 changed-files 路径列表中。Optimizer 只从 Opt Context 的 `related` 读取既有 OPT 交付；首次 Opt 时该列表为空，后续仅含 OPT 结果，不包含 Review opinions。

#### 改动路径

基线之后提交了 `src/a.ts` 的修改，工作区另有未提交的 `src/b.ts`，并删除了已提交的 `src/c.ts`：`changed-files` 返回 `M src/a.ts`（committed）、`M src/b.ts`（uncommitted）与 `D src/c.ts`，不含基线之前已存在且未改动的文件。本 Change 的 `.quality.json` 出现时类别为 `change`。

#### 转移来的实现计入累计审查

源目录有用户确认纳入 Change 的 `carried.ts`。在新 worktree 记录分支、根目录和转移提交前的 HEAD，提交 `carried.ts`，再提交 `later.ts`；工作区干净时，`changed-files` 和 Reviewer 以 `quality open` 返回的基线到 HEAD 的 diff 均包含这两个文件。重跑 baseline 不移动起点，只列出 `later.ts` 不合格。

#### 路径集合是单个查询结果

已提交与未提交的变动含同一相对路径，另有一条含空格的路径。在 Windows 与 POSIX 上 `changed-files --json` 均一次返回含两个不同路径的 `data.files`，路径为仓库相对的 POSIX 表示，无改动时 `data.files` 为 []。

#### 创建副作用可见

Agent 以 `quality assign demo opt` 连续两次创建 OPT 委派，两次结果分别为 `operation: created`、`assignmentId` 1 与 2。Optimizer 以 `quality open demo --assignment 2` 打开时为 `operation: opened`，结构与创建时相同；接续时为 `resumed` 并在 `checks.checkout` 中列出未提交路径。HEAD 已变时打开 Review 委派失败，诊断为 `CHECKOUT_HEAD_CHANGED`。

#### 复审委派的类型与内容

在符合委派条件的实施检出中，`reviewKind: follow-up` 指定非空 `subject` 与 `basis`，按复审创建委派。旧值 `reassessment`、把交付字段 `followUp` 当作类型或未指定依据时拒绝创建，不发布无效上下文。
