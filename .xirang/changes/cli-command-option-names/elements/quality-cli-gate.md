---
entity: element-declaration
identity: quality-cli-gate
kind: capability-specification
parent: quality
title: Quality CLI
definition: Quality CLI 是以实施基线、Git 与委派上下文为依据的确定性操作能力。它记录基线，核实交付所对应的项目状态，导入原始意见并查询实际进展。独立判断属于受托者，是否推进与如何处置由主 Agent 决定。
---

## MODIFIED Sections

### Section: Scope and Non-goals

`quality baseline`、`import`、`skip-opt` 和 `status` SHALL 围绕活动 Change 的单一 Quality 记录提供确定性操作；委派的建立、打开与改动路径查询由 [Assignment Commands](element:assignment-commands) 承担。CLI 校验当前操作涉及的格式、所属委派、检出与提交关联。任务处置、证据评价、是否进入下一活动或交付由 Agent 判断。

### Section: Business Logic

**实施基线**

`xirang quality baseline <change>` SHALL 在首次记录时保存 `baseCommit`、`branchName` 和绝对 `checkoutRoot`。默认取当前 HEAD，指定 `--base <commit>` 时解析该提交并要求它是当前 HEAD 的 Git 祖先，适用于实现已提交的 Snack。CLI 不推断实现从何时开始。首次记录时列出并拒绝本 Change 目录与绑定 Record 以外的未提交改动，显式 `--include-dirty` 可纳入工作，文件保持原样。

当当前 checkout 是尚无 Change 隔离记录的 linked worktree 时，`quality baseline` SHALL 要求 `--exchange-root <absolute-root>`，用它定位并初始化 Exchange；路径必须为同一 repository 的 Git checkout 根。隔离记录存在时，CLI 从记录定位 Exchange root；如果同时提供 `--exchange-root`，该路径 SHALL 与隔离记录一致。参数只决定 Exchange 所属项目根，不改变记录的 `checkoutRoot`。CLI SHALL 在创建 identity 或 owner 前完成路径核验。已有基线时只核对当前分支和检出根，一致则返回原基线，不因 HEAD 推进或未提交工作而改变。不同则报告两组值。

**按委派导入**

主 Agent 在记录的实施检出运行 `xirang quality import <change> --assignment <id>`，委派类型由该委派决定。CLI 从原始工作区定位相应 Exchange。首次导入时在写入锁内核对实际写入根和分支、所属仓库和基线、委派类型与工作位置，按上下文读取 `opinion.json`，只检查相应结构、必填内容和可确定的关联。由 CLI 绑定能从上下文或 Git 确定的事实，调用方只指定 Change 和委派编号。每份交付按委派原子写入，重复请求按原委派和交付内容核对，已记录的提交不随之后的 HEAD 重新绑定。

**Review**

首次导入 SHALL 在上下文指定的受审检出复核委派条件，要求该处 HEAD 仍是上下文中的受审提交。还 SHALL 核对上下文 UUID 与实施 Change 的 identity；提前局部 Review 另外核对 detached Review Change 的 identity。Context、owner 与各参与 Change identity 任一缺失或冲突时，发布、打开、接续或首次导入均失败，不写入正式 Quality 评价。仅实施检出可有本 Change 的 `.quality.json` 未提交。提前局部审查核对独立检出，实施分支在此期间可继续推进，但身份必须保持相同。评价文件自身不填受审提交。

- `full/change` 评价提案中各项改进并交付整体结论，`full/group` 按非空的改进名称评价指定组，`early-partial` 评价指定的已完成实施目标。三者均交付非空 `targets`。每项有 `target`、`completeness`、`correctness`、`coherence`、`risk`、`evidence`、`recommendation`，可附 `notes`。
- 承担整体评价时交付 `overall`，含 `conclusion` 和 `recommendation`。同一人一次负责目标与整体时两部分齐备。分组后另行委派的整体汇总只交付 `overall`，以引用定位相关分组及复审意见。这次汇总与所引用的评价各用独立编号，分别绑定各自的受审提交，引用不要求提交相同。
- `reviewKind` 为 `follow-up` 的复审交付 `followUp`，含 `subject`、`conclusion` 和 `recommendation`。

所需评价字段为非空自然语言。CLI 不要求结果标记、等级或发现清单，也不从文字推断覆盖或结论。

**OPT**

CLI SHALL 从 Opt Context 取得起点，从实施检出当前 HEAD 取得结果，核实结果可由起点沿 Git 历史到达。中断接续仍从原委派的起点计算。首次导入时只允许本 Change 的 `.quality.json` 未提交。无保留改动可以是同一提交，只读检查要求起点与结果相同。改进交付含 `changes`、`verification` 与 `recommendation`，保留的各项以 `commit` 注明自身提交，并说明收益依据、文件和行为影响，可附 `attempts`、`unresolved`。各项提交须可解析、各不相同，位于原起点之后且为结果提交或其祖先。CLI 只核对这些提交关系与字段，不解释收益或据此判定工作归属。只读交付含 `opportunities` 与 `recommendation`。没有保留改动或可取机会时允许相应集合为空，仍须说明实际结果与建议。交付文件不填起止提交。

`xirang quality skip-opt <change> --reason <text>` 记录确未执行的非空简短理由，持久化取值为 `not-performed`。已经执行的只读检查和无改动工作按实际交付导入。创建或导入 OPT 不要求先有特定 Review 记录。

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
