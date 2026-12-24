---
entity: element-declaration
identity: quality-record
kind: capability
parent: apply
definition: "质量记录是一个 Change 的实施基线与逐次审查、优化结果的正式历史。它把每份原始交付关联到实际委派、范围与提交，使本地资料丢失后仍能追溯独立意见。任务进度由任务文件记录，实现历史与恢复由 Git 承担，怎样评价证据和推进工作由 Agent 判断。"
---

## Contract

### Section: 正式历史记录什么

每个活动 Change 至多有一份正式质量记录，仅通过 CLI 维护在 Git 跟踪的 `.xirang/changes/<change>/.quality.json` 中。记录格式为 `schemaVersion: 8`，保留 Change 标识、实施基线，以及：

- 每次导入的 [Reviewer](element:reviewer) 独立评价和 [Optimizer](element:optimizer) 按委派检查或改进的交付原文，包括晚到的意见、不同判断和交付中记载的放弃尝试。每份保留委派编号、类型与实际范围。审查绑定受审提交，优化绑定起止提交。
- 确实没有执行优化时的简短理由。

[委派](element:delegation)的建立、打开和改动路径查询不写正式历史。[任务文件](element:tasks-document)记录进度，Git 保存实现历史并用于恢复。原始测试输出可以留在 Exchange。质量记录不另存代码快照、恢复用的文件清单、任务进度、原始测试输出、执行日志、Agent 的逐轮综合判断或完成声明，也不另设平行日志。保留历史归档和既有忽略规则。项目中已有的 `.quality-state.json`、`.quality-log.jsonl`、`.quality-lock` 和 `.quality-evidence/` 原样保留，记录操作不读取、改写、迁移或清理它们。

`xirang quality` 校验当前操作涉及的格式、委派、检出和提交关联。CLI 不根据意见的内容、数量、编号、到达顺序或提交关系判定通过或规定下一步。任务处置、证据评价、能否推进或交付由 [Apply 中的 Agent](element:apply) 判断。

### Section: 记录和核对实施基线

按 [Apply 对首次记录和恢复核对位置的要求](element:apply)运行 `xirang quality baseline <change>`。首次记录时，在 `.quality.json` 中保存起点提交 `baseCommit`、分支名 `branchName` 和实际实施检出的绝对根目录 `checkoutRoot`，返回所记基线。

- 默认起点是当前 HEAD。交接时已指定实现起点，用 `--base <commit>` 保留该起点。指定的提交必须可解析，且能核实是当前 HEAD 的 Git 祖先。CLI 不推断实现从何时开始。非 Git 环境、detached HEAD 或指定提交不符合条件时，拒绝记录并保留原件。
- 从 [Snack（实现先行形成 Change）](element:snack) 交接时，若已有提交包含实现，用 `--base` 指定实现开始前的提交。只有未提交的实现时，沿用提交前的 HEAD。
- 本 Change 目录和绑定的 Decision Record 以外若有未提交改动，列出路径并拒绝记录。经[用户同意纳入](element:apply)后，保持选定起点并指定 `--include-dirty`。原文件内容保持不变。
- 在没有 Change 隔离记录的 linked worktree 中，须用 `--exchange-root <absolute-root>` 指定 [Agent Exchange](element:agent-exchange) 所属检出的绝对根目录，且属于同一仓库。已有隔离记录时，从中定位 Exchange；同时给出参数时，两者须一致。该参数只决定在哪里定位并初始化 Exchange，不改变 `checkoutRoot`。Exchange 归属标记位于原始项目根下，Change 标识保存在实施检出的 Change 目录中。

先核验路径，缺少必需参数或路径不符时，不写入 Change 标识、Exchange 归属标记或基线。首次为缺少标识的活动 Change 建立归属时，还须满足 [Exchange 的首次认领条件](element:agent-exchange)。

上述 Exchange 归属核验也适用于已有基线。核验通过后，已有基线只核对当前分支和检出根。一致就返回原基线，不因 HEAD 推进或未提交工作改变。不同则失败，给出记录与实际两组值。

### Section: 按委派导入原件

Agent 逐份导入交付原件，在基线记录的实施检出运行 `xirang quality import <change> --assignment <id>`。调用方只指定 Change 和委派编号。CLI 从原始项目根定位相应 Exchange，按委派确定类型，由上下文和 Git 确定对应的提交。

首次导入时，在本次写入的互斥保护内核对写入的检出根与分支、所属仓库和基线、委派类型、工作位置与提交，按上下文读取 `opinion.json`。上下文与交付按当前委派类型和字段校验，只核实结构、必填内容和可确定的关联。没有可用上下文、缺少交付文件、角色不符、必填字段为空或关联不符时，拒绝导入。

首次导入也须符合 [Exchange 的归属条件](element:agent-exchange)。校验失败时保留交付原件与已有历史，未能导入的文件不算正式历史。

### Section: 核实审查评价

首次导入时，CLI 在上下文指定的受审检出复核[审查委派的成立条件](element:delegation)，包括检出与提交、任务与选集、引用的交付和登记的证据。该处 HEAD 必须仍是受审提交。提前局部审查核对的是独立检出，实施分支可以前进。评价文件不填写受审提交。

| 委派范围 | 必需的交付内容 |
|---|---|
| `full/change` | 提案各项改进的 `targets` 及整体审查意见 `overall` |
| `full/group` | 按非空改进目标名称指定的这组 `targets` |
| `early-partial` | 指定的已完成实施目标的 `targets` |
| `full/overall` | 仅 `overall`，由委派引用定位相关分组和复审评价 |
| `follow-up` | `followUp`，含 `subject`、`conclusion` 和 `recommendation` |

`targets` 不能为空，每项包含 `target`、`completeness`、`correctness`、`coherence`、`risk`、`evidence` 和 `recommendation`，可附 `notes`。`overall` 包含 `conclusion` 和 `recommendation`。必填的评价文字为非空自然语言。CLI 不要求结果标记、等级或发现清单，也不从文字推断覆盖或结论。

分组后的整体审查与所引用的交付各有独立编号，保留各自关联的提交，不要求提交相同。

### Section: 核实优化交付与未执行原因

Optimizer 对交付内容负责。引用证据时按[路径规则](element:results-and-diagnostics)定位，Windows 下使用反斜杠输入仍关联同一份证据，无须手工生成哈希。

首次导入时，CLI 以委派上下文中的原优化起点和实施检出当前 HEAD 分别作为起止提交。接续后仍从原起点计算，交付文件不填写起止提交。只允许本 Change 的 `.quality.json` 未提交。结果提交须从原起点沿 Git 历史可达。起止提交相同不证明期间没有尝试修改。

- **实施改进**：交付包含 `changes`、`verification` 和 `recommendation`，可附 `attempts`、`unresolved`。每项保留的改进说明收益依据、文件和行为影响，以 `commit` 注明自身提交。各项提交须可解析、互不相同，在原起点之后，且为结果提交或其祖先。CLI 核对这些字段和提交关系，不解释收益或据此判定工作归属。没有保留改动时，起止提交可以相同。
- **只读检查**：交付包含 `opportunities` 和 `recommendation`，起止提交必须相同。

没有保留改动或可取机会时，相应集合可以为空，仍须说明实际结果和建议，按实际交付导入。[优化委派对审查记录的要求](element:delegation)同样适用于导入。

确实没有执行时，用 `xirang quality skip-opt <change> --reason <text>` 记录非空的简短理由，记录为 `not-performed`。这项声明不能覆盖已有优化交付。

### Section: 并发写入、重试与原件保护

每次写入按 Change 互斥，在互斥保护下重新读取、复核，原子地发布结果。每份交付分别追加。发生写入冲突、复核不符或替换失败时，原记录不变，重试以重新取得互斥保护后读到的内容为准。并发成功的写入互不丢失。

按 Change 与委派上下文中的 `assignmentId`（委派编号）识别同一次交付。重试时核对原委派和交付内容：

- 关联和内容相同，保留原条目，已有提交不随以后的 HEAD 重新绑定。关联或内容不同则报告冲突。
- 比较 JSON 内容时忽略对象键顺序和排版，保留数组顺序和评价原文。
- 不同委派即使提交与内容都相同，也各自保留。

缺少 `.quality.json` 表示没有正式记录。活动记录的版本不受支持时，读取或尝试写入都报告 `QUALITY_RECORD_VERSION_UNSUPPORTED`；文件损坏或 Change 标识错误时，报告对应原因。保留原始字节，由用户决定如何处理。

### Section: 查询交付状态与历史

`xirang quality status <change>` 只读查询本地委派和正式历史，给出 Change、记录是否存在、基线、审查与优化概况、委派列表、尚未导入的编号和资料缺口。制品与任务进度用 [xirang status](element:change-lifecycle) 查询，当前有效配置用 [xirang config project](element:config-command) 查询。

- 基线已记录时给出起点提交和分支。尚未记录是正常初始状态，查询成功并提示运行 `xirang quality baseline`。
- 分别指出是否已导入整体审查意见、最近一次导入的审查编号、范围与提交，以及优化尚无结果、已有交付或确未执行。单独导入分组评价不算已有整体审查。已有优化交付时给出概况，未执行时给出理由。
- 只列一份委派列表，每个编号只列一次，给出角色、审查类型或优化模式、适用范围、提交和状态。有效上下文已发布为已创建，交付文件到达为已交付，正式历史已保存为已导入。文件到达不证明已导入，导入不表示审查通过。
- 本地资料缺失或损坏时，保留能确定的事实，列出具体缺口、诊断码和适用的委派编号。只有空目录时保留占号，不算有效委派。仅丢失 Exchange 文件不影响已导入的历史。

`--history` 在摘要后追加完整正式历史，不重复摘要。上述事实、显式请求的历史以及记录基线时的未提交路径，默认模式都可直接取得。

### Section: 命令说明与错误分类

各项 `xirang quality` 命令遵循共同的[结果与诊断](element:results-and-diagnostics)规则。失败时保留稳定的诊断码。输入结构非法时报告 `INPUT_INVALID` 并以 2 退出；关联不符或操作失败时以 1 退出。涉及具体字段时，给出字段位置、预期、实际值和处理建议。

命令帮助、Agent 工作台与 CLI 使用同一份命令和字段定义。帮助列出用法、选项、必填输入、最小合法示例、可确定的关联、退出码与诊断。Agent 从 Quality 命令指导取得命令和委派输入格式，Reviewer 与 Optimizer 分别取得自己的交付格式。执行时机和处置见[工作指导](element:guidance)。Archive 的指导只使用需要的查询和归档结果。

### Section: Key Examples

#### 恢复时核对分支而非移动起点

`/repo` 中 `feat-x` 分支只有 `.xirang/changes/feat-x/` 与绑定的 Decision Record 未提交。首次记录当前 HEAD、`feat-x` 与 `/repo`。切到 `main` 再运行，失败并给出两个分支。切回并推进 HEAD 后重跑，原基线不变。

#### 两个根目录分别用于什么

同一仓库中，实施检出是 linked worktree `/work/impl`，原始项目根是 `/repo`，Change 尚无 `.git-isolation.json`。执行 `xirang quality baseline demo --exchange-root /repo`，基线保存 `/work/impl`，需建立的 Exchange 归属标记位于 `/repo` 下。遗漏参数、传相对路径、传另一仓库的检出，或有隔离记录后传不同根目录，都在写入标识和基线之前失败。

#### 已提交实现与尚未提交的文件

Snack 接到 A → B → C，B 和 C 已包含实现。首次指定 `--base A`，另有未提交的 `src/a.ts`，命令列出路径并拒绝。用户同意纳入后，保留 `--base A` 并带 `--include-dirty` 重试，起点是 A，文件内容不变。指定不存在的提交或与 C 分叉的 D 不能建立基线。

#### 同一提交上的两组意见和整体审查意见

实施检出在 A。委派 1、2 分别评价“统一判定”和“改进更新提示”。先导入 2 留下未提交的 `.quality.json`，仍可导入 1。整体审查委派 3 引用两组，只需完整的 `overall`。三条记录都关联 A。若 1 缺少 `risk`，或 3 缺少 `conclusion`，相应导入失败。

#### 跨提交引用与首次导入

委派 1、2 的意见都已导入，受审提交是 C1。修正后在 C2 创建整体审查委派 3 并引用两者。首次导入时仍在 C2，3 关联 C2，1、2 仍关联 C1。若首次导入前已推进到 C3，则拒绝导入 3，保留已有历史。

#### 提前审查允许哪一处前进

独立 detached 检出在 A，实施检出 M 已推进到 B，A 尚未合入。上下文、归属标记与两处 Change 的 UUID 相同。实施分支的推进不妨碍创建和打开这份提前审查委派。在 M 的基线分支可导入绑定 A 的意见；在独立检出、另一工作树或 M 的其他分支写入都失败。首次导入前若受审检出换到 C 或有未提交的 Semantic Delta，也拒绝导入。

实施检出的标识缺失或改变时，创建和打开都会失败，首次导入也不写正式意见。恢复相同标识且其余条件仍符合时，原件可正常导入。

#### 接续后一次导入多个提交

委派 7 从 C0 开始，中断前提交第一项改进 C1，恢复后提交第二项 C2。分别注明 C1 和 C2，一次导入，记录 C0 至 C2。两项填同一提交、某项填 C0 或历史以外的提交、HEAD 与 C0 分叉或实现改动未提交时，都拒绝首次导入，保留原件和历史。

在 C2 上另做只读检查，未发现机会，导入 C2 至 C2 的实际交付，不能以未执行理由覆盖。

#### 两个写入者与同一委派的重试

两位写入者竞争时，冲突方重读后可追加另一份有效意见。委派 1、2 逆序导入后两条原文都在。重试导入 1，只改对象键顺序仍是两条；改动一句建议就报冲突，记录逐字节不变。另一委派 3 交付与 1 相同的评价，导入后共三条。

#### 文件到达后中断

发布委派 4 的上下文后，状态为已创建。写完 `opinion.json` 后为已交付。首次导入时原子替换失败，记录中没有这条意见，原文件仍可重试。成功后状态为已导入。随后丢失 Exchange，仍可用 `--history` 取得原始结论、建议和受审提交。

#### 已有记录的版本不受支持

活动 Change 的 `.quality.json` 为版本 7，无论只有基线还是已有审查意见，读取和尝试写入都报告 `QUALITY_RECORD_VERSION_UNSUPPORTED`，原件不变。版本 6 同样处理。没有记录的新 Change 建立基线时写入版本 8，历史归档不受影响。
