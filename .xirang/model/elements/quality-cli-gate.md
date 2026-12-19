---
entity: element-declaration
identity: quality-cli-gate
kind: capability-specification
parent: quality
title: Quality CLI
definition: Quality CLI 是以实施基线、Git 与委派上下文为依据的确定性操作能力。它记录基线，核实交付所对应的项目状态，导入原始意见并查询实际进展。独立判断属于受托者，是否推进与如何处置由主 Agent 决定。
---

## Specification

### Section: 统一输出与诊断结构

`xirang quality` 各子命令 SHALL 在默认模式将必要结果写入 stdout，警告和错误写入 stderr。无必要返回值且无诊断的成功写入默认静默，JSON 仅返回 `{"success":true}`。调用失败保留稳定 code，结构非法使用 `INVALID_INPUT` 并以 2 退出，关联不符或操作失败以 1 退出。字段诊断在适用时给出 path、expected、actual 和 fix。`--json` 将请求结果放入 `data`，诊断和处置建议放入同一对象的 `diagnostics`。默认可直接取得基线与未提交路径、状态中的委派事实和显式请求的历史。成功查询如实呈现缺失的事实。

### Section: 协议说明的单一来源与投影

CLI 帮助与工作面 SHALL 从实现使用的同一份命令和字段定义生成对应协议。命令帮助说明用法、选项、必填输入、最小合法示例、确定性关联、退出码和诊断。主 Agent 的 Quality CLI reference 提供命令和委派输入形状，Reviewer 与 Optimizer 各自取得适用的交付 schema。阶段和角色指导承载执行时机与处置。归档工作面只消费所需查询和归档结果。

### Section: Scope and Non-goals

`quality baseline`、`review`、`opt` 和 `status` SHALL 围绕活动 Change 的单一 Quality 记录提供确定性操作。CLI 校验当前操作涉及的格式、所属委派、检出与提交关联。任务处置、证据评价、是否进入下一活动或交付由 Agent 判断。

### Section: Business Logic

**实施基线**

`xirang quality baseline <change>` SHALL 在首次记录时保存 `baseCommit`、`branchName` 和绝对 `checkoutRoot`。默认取当前 HEAD，指定 `--base <commit>` 时解析该提交并要求它是当前 HEAD 的 Git 祖先，适用于实现已提交的 Snack。CLI 不推断实现从何时开始。首次记录时列出并拒绝本 Change 目录与绑定 Record 以外的未提交改动，显式 `--include-dirty` 可纳入工作，文件保持原样。

当当前 checkout 是尚无 Change 隔离记录的 linked worktree 时，`quality baseline` SHALL 要求 `--exchange-root <absolute-root>`，用它定位并初始化 Exchange；路径必须为同一 repository 的 Git checkout 根。隔离记录存在时，CLI 从记录定位 Exchange root；如果同时提供 `--exchange-root`，该路径 SHALL 与隔离记录一致。参数只决定 Exchange 所属项目根，不改变记录的 `checkoutRoot`。CLI SHALL 在创建 identity 或 owner 前完成路径核验。已有基线时只核对当前分支和检出根，一致则返回原基线，不因 HEAD 推进或未提交工作而改变。不同则报告两组值。

**按委派导入**

主 Agent 在记录的实施检出运行 `xirang quality review <change> --assignment <id>` 或 `xirang quality opt <change> --assignment <id>`。CLI 从原始工作区定位相应 Exchange。首次导入时在写入锁内核对实际写入根和分支、所属仓库和基线、委派类型与工作位置，按上下文读取 `opinion.json`，只检查相应结构、必填内容和可确定的关联。由 CLI 绑定能从上下文或 Git 确定的事实，调用方只指定 Change 和委派编号。每份交付按委派原子写入，重复请求按原委派和交付内容核对，已记录的提交不随之后的 HEAD 重新绑定。

**Review**

首次导入 SHALL 在上下文指定的受审检出复核委派条件，要求该处 HEAD 仍是上下文中的受审提交。还 SHALL 核对上下文 UUID 与实施 Change 的 identity；提前局部 Review 另外核对 detached Review Change 的 identity。Context、owner 与各参与 Change identity 任一缺失或冲突时，发布、打开、接续或首次导入均失败，不写入正式 Quality 评价。仅实施检出可有本 Change 的 `.quality.json` 未提交。提前局部审查核对独立检出，实施分支在此期间可继续推进，但身份必须保持相同。评价文件自身不填受审提交。

- `full/change` 评价提案中各项改进并交付整体结论，`full/group` 按非空的改进名称评价指定组，`early-partial` 评价指定的已完成实施目标。三者均交付非空 `targets`。每项有 `target`、`completeness`、`correctness`、`coherence`、`risk`、`evidence`、`recommendation`，可附 `notes`。
- 承担整体评价时交付 `overall`，含 `conclusion` 和 `recommendation`。同一人一次负责目标与整体时两部分齐备。分组后另行委派的整体汇总只交付 `overall`，以引用定位相关分组及复审意见。这次汇总与所引用的评价各用独立编号，分别绑定各自的受审提交，引用不要求提交相同。
- `reviewKind` 为 `follow-up` 的复审交付 `followUp`，含 `subject`、`conclusion` 和 `recommendation`。

所需评价字段为非空自然语言。CLI 不要求结果标记、等级或发现清单，也不从文字推断覆盖或结论。

**OPT**

CLI SHALL 从 Opt Context 取得起点，从实施检出当前 HEAD 取得结果，核实结果可由起点沿 Git 历史到达。中断接续仍从原委派的起点计算。首次导入时只允许本 Change 的 `.quality.json` 未提交。无保留改动可以是同一提交，只读检查要求起点与结果相同。改进交付含 `changes`、`verification` 与 `recommendation`，保留的各项以 `commit` 注明自身提交，并说明收益依据、文件和行为影响，可附 `attempts`、`unresolved`。各项提交须可解析、各不相同，位于原起点之后且为结果提交或其祖先。CLI 只核对这些提交关系与字段，不解释收益或据此判定工作归属。只读交付含 `opportunities` 与 `recommendation`。没有保留改动或可取机会时允许相应集合为空，仍须说明实际结果与建议。交付文件不填起止提交。

`xirang quality opt <change> --not-performed --reason <text>` 记录确未执行的非空简短理由。已经执行的只读检查和无改动工作按实际交付导入。创建或导入 OPT 不要求先有特定 Review 记录。

**只读查询**

`xirang quality status <change>` SHALL 联合本地委派与正式历史，按编号报告类型、范围、适用提交和状态，并给出基线、OPT 交付概况或未执行理由。有效上下文已发布为已创建，出现交付文件为已交付，正式记录已经保存为已导入。已交付只表示文件已到达，已导入以正式记录为准，不表示评价结论。`--history` 在摘要之后追加完整正式历史，不重复摘要。

JSON 的 `data` 为 `{change, record, baseline, review, opt, assignments, outstanding, gaps}`：

- `record` 为 `absent` 或 `present`。
- `baseline.status` 为 `missing` 或 `recorded`，后者带基线提交与分支；尚未记录基线是正常初始状态，不作为错误，并提示下一步运行 `xirang quality baseline`。
- `review.full` 为 `absent` 或 `imported`，表示是否已导入覆盖整个 Change 的评价，`review.latest` 给出最近一次导入的编号、范围与提交。
- `opt.status` 为 `absent`、`delivered` 或 `not-performed`（带未执行理由）。
- `assignments` 是唯一的委派列表，每项 `{id, role, kind?, scope?, commit, status}`，`status` 为 `created`、`delivered` 或 `imported`；不另设与之重复的评价列表，也不以与 `scope` 同名的布尔字段表达是否含整体评价。
- `outstanding` 列出尚未导入的委派编号。
- `gaps` 每项 `{code, message, assignmentId?}`。

枚举一律为小写连字符形式。默认文本分行给出 Quality 记录与基线、review、opt、outstanding 与 gaps，不输出单行 JSON。

### Section: Edge Cases and Exception Handling

首次建立基线时，非 Git、detached HEAD、指定提交不存在或祖先关系无法确认均 SHALL 失败，保留原件。linked worktree 尚无 Change 隔离记录而未提供 `--exchange-root`，路径不是绝对 checkout 根、属于另一 repository，或与既有隔离记录不一致时，CLI SHALL 在写入 identity、owner 或基线前失败。首次建立 legacy owner 时，只接受可确定的原始与实施根历史，以及空的可识别回执标记；任一根的历史未决、标记目录非空、或 Exchange 与 Change/Context identity 不一致均失败。提前 Review 在实施 identity 缺失或冲突时不发布、不打开、不导入，原始 opinion 与 Quality 记录保持不变。无可用上下文、缺交付文件、角色不符、必填字段为空、检出或提交不符均不得首次导入。读取到不支持的活动记录时明确报告版本错误。查询发现缺失或损坏的本地资料时，标出可确定的事实和具体缺口，不推测成功，也不消除已有正式记录。仅有空目录时保留占号，不视为有效委派。

委派上下文和意见 SHALL 依当前协议对应的类型和字段核验，不接受旧复审类型、旧交付字段或与当前格式混用的交付。校验失败保留已有记录和交付原件，不推断已导入。

### Section: Key Acceptance Cases

以下案例 SHALL 以实际检出、记录与状态输出判定，Windows 和 POSIX 结果一致。

#### Acceptance Case: 基线首次记录与恢复核对

分支 `feat-x` 的 `/repo` 仅有 `.xirang/changes/feat-x/` 与其绑定 Record 未提交，首次记录当前 HEAD、`feat-x` 与 `/repo`。随后切到 `main` 再运行，失败并给出两者。切回并推进 HEAD 后重跑，原基线不变。

#### Acceptance Case: linked worktree 尚无隔离记录的首次基线

实施 checkout 为同 repository 的 linked worktree `/work/impl`，原始 Exchange 根为 `/repo`，Change 尚无 `.git-isolation.json`。`quality baseline demo --exchange-root /repo` 保存 `/work/impl` 的 `checkoutRoot`，但把 legacy UUID owner 放在 `/repo`；遗漏参数、传入相对路径、其他 repository 的 checkout，或隔离记录存在后传入不同根时，均在写入身份与基线前失败。

#### Acceptance Case: 其他未提交改动需要确认

首次运行 baseline 时另有未提交的 `src/a.ts`，拒绝并列出该路径。带 `--include-dirty` 重跑后记录基线，文件内容不变。

#### Acceptance Case: Snack 指定实现前的提交

A → B → C，B 和 C 已包含实现。首次以 `--base A` 记录时保存 A。另一首次记录指定不存在的提交或与 C 分叉的 D 均被拒绝。

#### Acceptance Case: 同一提交的两组与整体评价

实施检出 M 在 A 上，委派 1、2 分别评价提案中的“统一判定”和“改进更新提示”。先导入 2 留下未提交 `.quality.json`，仍能导入 1。单独的整体委派 3 引用两组，只有完整 `overall` 即可导入。三条记录都关联 A。若 1 缺少 `risk` 或 3 缺少 `conclusion`，对应导入失败。

#### Acceptance Case: 跨提交引用与导入

委派 1、2 对 C1 的意见均已导入。修正后在 C2 创建整体委派 3 并引用 1、2。首次导入 3 时受审检出仍在 C2，结果关联 C2，1、2 仍关联 C1；若首次导入前已推进到 C3，则拒绝导入 3，保留已有历史。

#### Acceptance Case: 提前意见只写入实施检出

独立 detached 检出仍在 A，实施检出 M 已前进到 B，A 尚未合入。从 M 的基线分支可导入并绑定 A。从独立检出、另一工作树或 M 的其他分支写入均失败。首次导入前若受审检出换到 C 或有未提交 Delta，则原记录不变。

#### Acceptance Case: 提前 Review 的实施身份

提前 Review 的 Context 与 detached checkout 记录 UUID A，实施 checkout 也记录 A，且 Exchange owner 为 A；允许实施 HEAD 前进后创建、打开和首次导入。若实施 identity 缺失或变为 B，则创建与打开失败，首次导入不写正式意见；恢复 A 后原 delivery 可正常导入。

#### Acceptance Case: 复审及 OPT 交付

修正复审提交非空 `subject`、`conclusion`、`recommendation` 组成的 `followUp` 即可导入。从 A 开始 OPT，两项改进依次提交 B、C，导入记录 A 至 C。切到与 A 分叉的 D 时首次导入失败。在 C 上只读检查未发现机会，导入 C 至 C 的实际交付，不能用未执行理由覆盖。

#### Acceptance Case: 接续后的分项提交

委派 7 的历史为 C0 → C1 → C2。中断前提交 A 为 C1，恢复后提交 B 为 C2。各项分别注明 C1、C2，导入一次，正式起止为 C0 与 C2。若两项填同一提交、某项填 C0 或不在这段历史上的提交、检出尚有未提交的实现改动，均拒绝首次导入，保留原文件和历史。

#### Acceptance Case: 中断与状态

委派 7 发布上下文后显示已创建。交付文件到达后为已交付，导入成功后为已导入。Exchange 丢失后仍能在 `--history` 中取得 7 号原始评价。

#### Acceptance Case: 分类失败与成功导入

结构非法的质量输入以 2 退出，JSON 结果 success 为 false，诊断保留 INVALID_INPUT 和适用字段信息。关联不符退出 1。正常导入且无额外结果或诊断时不回显意见，JSON 仅返回成功。

#### Acceptance Case: 复审交付不接受旧字段

当前复审上下文的 `reviewKind` 为 `follow-up`。交付 `reassessment` 对象，或在 `followUp` 中以 `assessment` 代替 `conclusion`，均拒绝导入。已经提供 `conclusion` 再附旧字段也拒绝。委派仍可追溯，原交付和已有历史不变。合法意见成功导入后即使丢失本地交付，仍能查到原结论、建议及受审提交。
