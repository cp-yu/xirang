---
entity: element-declaration
identity: delegation
kind: capability
parent: apply
definition: "委派是 Agent 在 Apply 中把一项审查或优化工作指定给 Subagent 的安排。它把工作范围、依据和交付位置关联到活动 Change 的实施基线与实际提交，使双方能在不同检出中找到并核实同一次工作。它提供改动路径和接续依据，授权与流程选择由 Agent 判断，正式交付事实由质量记录保存。"
---

## Contract

### Section: 创建与打开委派

Agent 在实际受审或优化的检出运行下列命令之一，通过标准输入提供一个 JSON 对象。缺少必要输入时不创建委派。

- `xirang quality assign <change> review --project-root <root>`
- `xirang quality assign <change> opt --project-root <root>`

`<root>` 是定位共享 [Agent Exchange](element:agent-exchange) 的原始项目根绝对路径。创建时只写本地 Exchange，按其统一编号规则发布委派上下文，返回编号和位置。Agent 向 Subagent 提供原始项目根、Change 名与委派编号 `assignmentId`。

Subagent 用 `xirang quality open <change> --project-root <root> --assignment <id>` 打开委派。不用预先知道工作检出或指定委派类型。打开、接续和查询改动路径都是只读操作。以上命令都支持 `--json`。

CLI 以活动 Change 的[实施基线](element:quality-record)核实委派与提交的关联，不从评价或提交关系推断能否推进。工作是否获得授权、审查是否充分以及如何推进，由 Agent 判断。

### Section: 核对工作位置与提交

创建时从 Git 取得实际检出、分支与 HEAD。按[路径规则](element:results-and-diagnostics)核对实际目录，不接受以子目录代替根目录。原始工作区、实施基线、实施检出和本次工作检出须属于同一项目。

- 完整审查、复审与优化在基线记录的实施检出和分支进行。
- 只有提前局部审查使用同一仓库中独立、干净的 detached 检出。受审提交须从基线派生，可以尚未合入。实施分支可继续推进，但独立检出与实施检出中的 Change 标识须保持一致。

创建、首次启动和通常复核时，工作检出的 HEAD 须与委派起点相符，检出须干净。只有实施检出允许本 Change 的 `.quality.json` 未提交。中断后接续优化的例外见下文。

打开时，从上下文指向的实际检出复核标识、角色、基线、提交和适用范围，审查委派还复核登记的证据。发布、打开、接续与[首次导入](element:quality-record)均须通过 [Exchange 的归属核对](element:agent-exchange)。

### Section: 指定审查范围

审查委派用 `reviewKind` 指定审查类型，给出相应范围、是否负责整体审查、应参考的交付、仓库外证据和已知缺口。受审内容和本次委派要核实的改进目标或实施目标取自同一提交。

| 类型与范围 | 委派内容 |
|---|---|
| `full` 的 `change` | 评价提案的各项改进及整体效果。 |
| `full` 的 `group` | `goals` 列出一个或多个提案中的改进目标名称。CLI 只检查每个名称是非空文本，由 Reviewer 对照提案定位。 |
| `full` 的 `overall` | 分组后独立评价整体效果，须至少引用一份已导入的分组审查评价。 |
| `early-partial` | `goals` 列出一个或多个实施目标编号。CLI 逐项核实受审提交中有该实施目标，且已标为 `[x]`。 |
| `follow-up` | 用非空的 `subject` 和 `basis` 指明要复审的修正或优化改动及其依据。 |

CLI 依据受审提交中的 Change 校验整个[任务文件](element:tasks-document)的结构、引用、父子状态与跳过理由。跳过项的历史引用只校验格式，不作为当前实施目标的依据。合法待办可以保留；明确声明没有实施目标也可对完整 Change 送审、按改进目标名称分组或复审修正。缺少任务文件、文件中只剩修正、结构非法，或选集不符合对应条件时拒绝创建。命令接受待办，不代表 Agent 已满足[送审条件](element:review)。

审查委派的 `references` 可以按编号引用本 Change 已导入的任何审查或优化交付。各份交付按原委派关联的提交定位，可以早于本次受审提交。引用内容只供 Reviewer 参考，不替代其独立判断。

### Section: 登记与定位审查证据

已知缺口与证据分开登记。仓库外证据每项注明文件路径、取得时的提交和简短说明。

- 路径可以是绝对路径，也可以相对于原始项目根 `<root>`。相对路径不以 Change 的 Exchange、实施检出、当前目录或委派编号目录为基准。
- 路径须指向本 Change 的 Exchange 内的实际文件，解析真实路径后仍在其中。登记取得证据时的提交须用完整提交标识，格式错误按[输入错误](element:quality-record)处理。通过输入和上下文的结构校验后，创建或打开时核实文件不符合上述路径要求，或标识不能解析为相应提交，均以 `EVIDENCE_INVALID` 拒绝。
- 证据的可信度与适用范围由 [Reviewer](element:reviewer) 判断。

### Section: 指定优化工作

优化委派指明是否只读，可以指定范围和约束。范围默认为完整 Change。CLI 以实施检出当前 HEAD 为优化起点。创建委派和[导入优化交付](element:quality-record)都不要求已有特定审查记录。Agent 仍按 [Optimization 的投入条件](element:optimization)判断何时可以优化。

优化委派返回的 `related` 只含既有优化交付，不含审查评价。[Optimizer](element:optimizer) 按独立调查的要求使用它。

### Section: 让双方取得同一份工作依据

创建、打开与接续返回同样结构的结果，区分本次是新建编号、打开已有委派，还是接续原委派。结果给出：

- 委派编号、角色、模式、工作位置、实施基线、目标提交、工作范围、相关资料，以及上下文与交付文件的位置。
- HEAD、检出、基线和标识各自的核对结果。允许接续未提交工作时，标明这一点并列出路径。

上下文保留证据的原始登记。返回的委派内容与上下文相同，但将每项证据路径换成解析后的绝对路径。同一证据只给出一个路径，不重复上下文已有的绝对路径。

只有优化委派另附既有优化交付。审查委派只返回引用编号，不附所引用的内容。Reviewer 从[质量记录的正式历史](element:quality-record)读取相应交付。

### Section: 接续中断的优化

Agent 明示恢复时，Subagent 用 `xirang quality open <change> --project-root <root> --assignment <id> --resume` 接续尚未交付的优化原委派。审查委派不能接续。已有交付文件或已导入时，即使其中一份资料丢失也不能接续。

CLI 复核原始项目、Change、实施基线、实际检出根和分支、角色及原委派载明的只读或改进权限。是否获准接续仍由 Agent 判断。

- 实施改进的委派允许 HEAD 为原起点或其后代，允许有未提交工作。提交关系无法核实时拒绝接续。
- 只读委派仍要求 HEAD 为原起点，且符合通常的洁净要求。

返回原上下文，另外列出当前 HEAD 和未提交路径，包括已暂存、未暂存和未跟踪的改动。接续不写入状态，不更换编号，不改变原起点、范围或约束。提交关系和现场差异供 Agent 核实归属，本身不证明改动来自该委派。接续失败时保留现场，不新建委派或改动任何交付。

### Section: 查询累计改动路径

`xirang quality changed-files <change>` 返回从实施基线到 HEAD 的已提交改动与当前未提交改动的并集。路径相对于仓库，去重，不含差异正文。没有改动时返回空列表。

默认给出各文件的状态和路径。JSON 结果给出基线提交、HEAD 与文件列表。每个文件标明路径、状态、来自已提交还是未提交的改动，以及按路径前缀判定的类别：

- 状态分为修改（`M`）、新增（`A`）、删除（`D`）和未跟踪（`?`）。
- `.xirang/changes/<change>/` 下归入 `change`，包括本 Change 的 `.quality.json`；`.xirang/model/` 下归入 `model`；其余归入 `project`。

### Section: 委派依据不成立时的诊断

非 Git 环境、活动 Change 或必要基线缺失、根目录或分支不符、基线提交不可解析、Git 操作失败时，报告对应原因。上下文缺损、属于另一 Change 或角色、检出或 HEAD 不符合当前操作要求时，拒绝复核。失败不签发可用委派，不改写原上下文或产生正式意见。

诊断区分至少以下情形：

| 原因 | 诊断与后续 |
|---|---|
| 工作提交变化 | `CHECKOUT_HEAD_CHANGED` |
| 不允许的未提交改动 | `CHECKOUT_DIRTY`，列出相关路径 |
| 缺少基线 | `BASELINE_MISSING`，提示先记录基线 |
| 缺少 Exchange | `EXCHANGE_MISSING` |
| 未知委派 | `ASSIGNMENT_UNKNOWN` |
| 任务引用的 Contract 无法解析 | `TASKS_CONTRACT_UNRESOLVED`，回到 [Propose](element:propose) 调和 |

选集非法、任务格式不符或引用缺失时，定位到具体参数、任务或资料。

### Section: Key Examples

#### 原始项目根与实施检出不同

原始项目根为 `/repo`，基线记录 `feat-x` 分支和 `/repo/.worktrees/feat-x`。直接在 `/repo` 创建完整审查委派会被拒绝。Agent 改在实施检出创建，仍以 `/repo` 为 `--project-root`。实施检出中仅有本 Change 的 `.quality.json` 未提交，创建成功。Subagent 从 `/repo` 打开，得到实施检出和它的 HEAD。在 Windows 上，`C:\repo` 和 `C:\repo\.worktrees\demo` 分别用作原始项目根和实施检出，判断相同。

#### 提前局部审查选集与整个任务文件

G1、G2 已完成，G3 与 R1 等待外部证据，G4 合法跳过。独立 detached 检出可提前审查 G1、G2，选择 G3、G4 或不存在的 G5 都被拒绝。独立检出中有未提交的 `.quality.json` 也会失败。若 G1 下仍有未处置子项，即使已勾选 G1，创建仍失败并指出该任务。

任务合法且[允许先审后补](element:review)时，在实施检出可以带着缺口请求完整审查。两次委派都不改变 G3 和 R1 的待办状态。

#### 只有无实施目标声明

受审提交中的 `tasks.md` 只有 `## Goals: none`。可以委派一位 Reviewer 审查完整 Change，也可按提案中的“统一判定”分组。空白组名或提前局部审查 G1 都会失败。追加合法 R1、R2 后仍可发起完整审查，也可对修正进行复审，但不能以 R1 冒充 G1。删除任务文件或只留下修正时，先前就绪的状态也不能使委派成功。

#### 从关联工作树读取原始项目根下的证据

`demo` 的原始项目根为 `/repo`，实施检出为 `/repo/.worktrees/feat-x`。运行日志登记为 `/repo/.xirang/exchange/demo/apply/a.log` 或 `.xirang/exchange/demo/apply/a.log`，文件存在且提交可解析时都能创建。上下文保留原路径、提交、说明及另列的缺口。Reviewer 在工作树中打开，两种登记都得到可直接读取的绝对路径 `/repo/.xirang/exchange/demo/apply/a.log`。

登记为 `apply/a.log` 会解析为 `/repo/apply/a.log`，不在 Exchange 内。路径越界、日志不存在或提交无法解析时均拒绝创建。创建后移走文件，打开时也报 `EVIDENCE_INVALID`。

在 `C:\repo` 下，`.xirang\exchange\demo\apply\a.log` 和 `.xirang/exchange/demo/apply/a.log` 都解析为 `C:\repo\.xirang\exchange\demo\apply\a.log`。

#### 引用交付与返回历史是两件事

分组评价 3 已导入。创建引用它的整体审查委派 4，创建和打开结果中 `assignment.references` 为 `[3]`，不含 `related`。Reviewer 用 `xirang quality status demo --history` 读取 3。若 3 尚未导入或没有引用分组评价，创建失败。

首次优化的 `related` 为空，后续仅含已有优化交付，不含 3 或 4 的评价。若已导入优化委派 7 的交付，优化后复审可以引用 7，但仅引用 7 不能满足分组后整体审查的引用要求。

#### 创建两次与再次打开

实施基线是 A，当前 HEAD 是 B，尚无审查评价。连续两次创建优化委派，结果均为 `created`，编号分别是 1 和 2，基线是 A，起点是 B。打开 2 得到 `opened`，不会创建第三个编号。若首次启动前已经切到 C，普通打开失败。

#### 换人接续与首次启动

委派 7 从 C0 开始，已提交 C1，另有暂存的 B、未暂存的 C 和未跟踪的 D。普通启动失败。明确恢复改进委派时，结果为 `resumed`，保留编号 7 和起点 C0，另给出当前 HEAD C1。`checks.checkout` 标明 `dirty-allowed`，并列出 B、C、D。即使 HEAD 仍是 C0，只有暂存的 B，也只能按恢复方式打开。

若 HEAD 与 C0 分叉、使用同仓库另一检出或错误分支，均不能接续。已导入的 7 丢了交付文件也不能接续。只读委派从 C0 推进到 C1，即使检出干净也不能接续。

#### 转移来的实现计入累计改动

用户决定把源目录的 `carried.ts` 纳入 Change。在新工作树记录转移前的基线，提交 `carried.ts`，再提交 `later.ts`。工作树干净时，`changed-files` 和 Reviewer 从委派基线到 HEAD 读取的差异都包含两个文件。重跑基线命令也不会只剩 `later.ts`。

#### 同一路径既有已提交又有未提交的改动

已提交与未提交的改动涉及同一路径，另有一条含空格的路径。`changed-files --json` 一次返回两个不同的仓库相对路径。若已提交 `src/a.ts` 的修改，另有未提交的 `src/b.ts` 修改和 `src/c.ts` 删除，则分别得到已提交的 `M src/a.ts`、未提交的 `M src/b.ts` 与 `D src/c.ts`，不含基线以来未改动的文件。
