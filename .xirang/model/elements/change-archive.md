---
entity: element-declaration
identity: change-archive
kind: capability-specification
parent: change-closure
title: Change Archive
definition: Change Archive 是 CLI 结束活动 Change 的统一能力。交付在一次调用内同步模型并封存原始制品，放弃仅封存。正式封存后独立处理本次本地资料并报告实际结果。实施评价、用户授权判断及后续 Git 操作不属于此能力。
---

## Specification

### Section: Scope and Non-goals

`xirang archive <change>` SHALL 原样封存活动 Change 及其绑定 Record，结束活动状态。默认交付应用 Semantic Delta，显式 `--abandon` 只封存。两者均不以 Review、OPT 或质量记录为归档前提。已有的质量记录随 Change 原样封存，版本或内容不参与归档判定。CLI 不推断实施完成或生成验证证据、呈现制品。CLI 不暂存、不提交、不接收提交说明参数，不合并、切换或删除分支，不清理 worktree。

### Section: Business Logic

可直接指定 Change，也可在交互终端选择活动目录（排除归档）。JSON 模式即使在终端也不选择或询问。非交互调用 SHALL 显式指定 Change 名，需要确认时还须提供 `--yes`。交互确认默认不继续。缺少所需输入、拒绝或回车均不写模型或移动制品。`--yes` 只代替交互确认，保留警告和进度提示。

**交付（`default`）。** 在实际交付检出核实 Git 仓库，校验 Delta、完整目标模型和写入前基准。首个 Change 可从合法空基准交付完整目标，损坏的已有模型不是空起点。写入前检查未提交改动，只排除本 Change 目录及其绑定 Record；存在其他未提交路径时拒绝并列出路径。通过检查后在同一次调用中应用待写模型单元并将原始制品移至 `.xirang/changes/archive/YYYY-MM-DD-<change>/`。没有模型差异时只封存。Git index 和 HEAD 保持不变。

交付前 SHALL 按[任务文件](element:tasks-document)的实际声明与处置判断待办，明确无实施目标时仍核对修正：

| 任务状态 | 写入或移动之前的处理 |
| --- | --- |
| 文件不存在，或有效清单中两组均无待办 | 不触发任务确认。合法跳过不是完成，也不属待办。 |
| Goals 或 Required Corrections 有待办 | 分组提示实际待办数，合并询问是否继续；任一组单独有待办也须确认。 |
| 已有清单无效或不可读 | 报告问题和完成度无法可靠判断，询问是否继续；部分解析或零待办不能免除确认。 |

**放弃（`abandon`）。** 无需 Git，不检查制品完成度或 Delta 合法性，不应用 Delta、不回退或合并实现。任意进度均可封存。能核实普通目标已有勾选时，先提示 `tasks.md` 中已勾选目标数与目标总数，不据此推断 Apply 阶段或代码完成度。只询问一次是否放弃，不因任务状态或进度不可用追加交付确认。将活动目录原样移至 `.xirang/changes/archive/abandoned/YYYY-MM-DD-<change>/`，不补写状态文件，不进入交付后的 Git 流程。

**封存与回执。** 两种模式均 SHALL 将当时绑定的活动 Record 原样移入该 Change 的归档目录，未绑定的 Record 不变。只核对路由头和移动路径，不验证正文或落实情况。Windows、macOS、Linux 按路径组件构造目的目录，保留文件内容和链接类型，文本 Record 不区分 LF 与 CRLF；POSIX 还保留目录项及链接目标的原始字节和目录权限。

正式封存成功后，在同一次调用中按本次正式日期和 Change 名在原始工作区处理本次 Exchange 和独立容量提醒，先于归档后的 Git 操作。返回实际归档位置、模式、`archive.after` 内容及必要诊断，不含 Git 提交哈希。确实移动 Record 时默认回执列出本次移动的准确文件名，JSON 以 `data.movedRecords` 交付，无移动时省略。活动目录不存在且能定位已完成的归档时，只返回已有位置及已归档标识（JSON 为 `data.alreadyArchived:true`），不重复同步、处理 Exchange 或交付 Hook。

### Section: Edge Cases and Exception Handling

两种模式新归档均 SHALL 在任何写入前读取 `archive.after`。读取失败时报告错误，保留正式模型、活动 Change、绑定 Record 与 HEAD，修复或禁用扩展后可重试。仅新归档成功时交付预读内容。查询既有归档既不读取也不交付。

交付 SHALL 在写入前拒绝完全空的 Change，提示补充实际制品。完全空指 Change 目录树不存在用户创建的 Change 制品，仅有空目录或根层框架控制文件 `.change-instance-id`、`.git-isolation.json`、`.quality.json`，没有绑定 Record 且没有待写模型单元。仅缺少 Delta 或 `tasks.md` 不构成完全空；放弃可封存空目录。非 Git 仓库不能交付。独立 `xirang sync` 为未知命令；`--quick`、`--no-sync`、`--no-validate`、`--no-verify` 为未知选项，不提供兼容别名。

缺少工作区、找不到 Change、目标目录冲突或权限错误时给出具体诊断，不覆盖其他归档。某份活动 Record 的路由头不可解码为 UTF-8 或元数据无效时，文本与 JSON 调用均给出警告，按非本次绑定处理，保留该 Record 活动；此处理只适用于 archive，`record status` 等入口仍报错。绑定 Record 为符号链接、逃逸受控根目录或与归档目录中已有文件冲突时，拒绝并指出该 Record，不改动正式模型或活动制品。

同一工作区的交付和放弃 SHALL 互斥进入写入与补偿阶段；遇到另一次归档正在提交时拒绝写入并提示重试。调用方保持本次 Change、绑定 Record、归档路径及要写入的 Formal 文件由归档命令独占。CLI 不协调不遵守约束的外部写入。拒绝目标冲突，不把可识别的半成品当作成功归档。

同一进程内，正式写入、Change 或绑定 Record 移动失败时，撤回本次写入和已完成的移动，恢复活动原件，可重试。回滚自身失败时报告实际错误，不宣称恢复成功。进程被强杀或断电后不维护恢复日志，不承诺下次调用自动恢复、续跑或回滚；对照 Git diff、实际模型、Change 与活动记录核实现场，不整体覆盖无关改动。

正式封存成功后，私有副本或写锁清理失败只告警。没有本次 Exchange 不影响成功；无法核实原始根、目标已存在、移动或统计失败时保护原件并独立警告，不覆盖、不撤回正式结果、不阻止后续操作。文本与 JSON 调用均可取得已确定的容量提醒及警告。

### Section: Key Acceptance Cases

下列场景 SHALL 验证交付和放弃的确认、原件保护及失败边界。

#### Acceptance Case: 无质量记录的交付与模型校验

没有 `.quality.json`，Delta 合法且没有任务待办，其他交付条件齐备。交付成功，模式为 `default`，不补写质量记录。在相同初始条件下换成不合法的 Delta，即使带 `--yes` 也不写入或移动。用 `--quick` 调用时命令报告未知选项，活动目录、模型和本地资料不变。

#### Acceptance Case: 普通目标已处置而修正仍待办

G1 已完成，G2 有合法跳过理由，R1 待办。交付明确提示待办修正，拒绝或回车后模型、活动 Change 和绑定 Record 均不变。带 `--yes` 时保留该警告，其他条件满足则交付。把 G1 也改为待办时同时提示两组待办，合并确认。

#### Acceptance Case: 仅有两项修正

未提供任务文件时 CLI 不触发任务确认，不代表制品齐全。声明 `## Goals: none`，R1 完成、R2 待办，非交互不带 `--yes` 停止。用户明确跳过 R2 并附原因后不再触发任务确认。删除原因或只留下修正组均提示无效，不因旧形成标记豁免。

#### Acceptance Case: 未能可靠读取任务

存在 `tasks.md` 但内容无法按 UTF-8 解码。不以零待办继续交付。非交互无 `--yes` 时不写入；用户确认后，警告仍可见，原文件字节随目录封存。

#### Acceptance Case: 查询和本地留档

在实施检出新交付或放弃后，原始工作区另有同日期同名的 Exchange 归档。正式回执和本地冲突警告均可取得，原件未被覆盖。查询这次正式归档只返回既有位置，不再移动、统计或触发 `archive.after`。

#### Acceptance Case: 归档前读取失败

已启用扩展声明的 `archive.after` 文件缺失：交付与放弃均不归档，不移动绑定 Record 或提交。恢复文件后重试成功，再删去该文件并查询既有归档，仍返回归档位置，不交付 hook。

#### Acceptance Case: 完全空的 Change

Change 仅含空目录、根层框架控制文件 `.change-instance-id`、`.git-isolation.json` 或 `.quality.json`，没有绑定 Record 且没有模型写入：交付被拒绝，模型、活动目录、归档目录和 Git HEAD 不变，不添加归档标记；`--abandon --yes` 可原样封存。只有一份 proposal.md、没有 Delta 或 tasks.md 的 Change 不因本规则被拒绝。

#### Acceptance Case: 放弃 change-a

tasks.md 中已有 2/5 个目标勾选完成时，先提示 2/5，再询问一次「放弃 change-a 并将其归档？[y/N]」。选择 N 或直接回车，Change 继续活动；--abandon --yes 仍提示 2/5，然后直接封存，不再询问。

#### Acceptance Case: 没有任务文件也可放弃

无 tasks.md 且 Delta 无法解析，仍可在确认后放弃。不声称实现尚未开始，不修改模型、分支或工作树。

#### Acceptance Case: 移动失败与中断不同

交付在模型写入后移动失败：本次调用撤回模型写入，活动目录保持原样。若写入后进程被杀且留下同名未完成标记，即使活动目录仍在，交付和放弃均须拒绝继续，提示检查工作区，不自动恢复或更改模型。确认原进程已结束并检查 Git diff、Formal、活动目录与未完成归档后，可人工处理残留。若决定保留遗留模型写入及完整活动 Change，并人工清除未完成归档及其标记，再执行 `--abandon` 只封存活动 Change，不回退保留的模型写入。

#### Acceptance Case: 提交后的清理或回执失败

成功封存后，私有源副本或 Record 写锁清理失败只报告警告且仍返回本次回执，不撤回已封存的 Change 或已写入的模型。若未收到成功回执，而活动目录不存在且可定位已完成的归档，重试只返回已有位置，不再次应用 Delta。若目的目录仍被标记为未完成，不返回成功回执，提示核对工作区。

#### Acceptance Case: 同一工作区竞争交付

一个交付调用正在写入正式模型时，另一个归档调用（即使针对另一 Change，或对同一 Change 执行放弃）不得进入写入阶段；后者失败并可在前者完成后重试，不撤销前者的写入，也不创建第二个归档结果。

#### Acceptance Case: Windows 上按结果留档

从 Windows 项目路径归档同一份制品时，交付使用 archive 下的日期目录，abandon 使用 archive 下的 abandoned 子目录；两者均保留制品内容。

#### Acceptance Case: 绑定 Record 随 Change 封存

Change C 绑定 r1、r2，另有未绑定的 r3。以交付或放弃方式归档 C 后，r1、r2 原样位于 C 的归档目录且不再出现在 `xirang record list` 中；r3 仍为活动记录。归档不对记录内容执行目标结构比对。

#### Acceptance Case: Record 移动失败时一并撤回

默认交付已写入模型并移动 Change 后，移动 r1 失败：本次调用撤回模型写入与 Change 移动，C 与 r1 均保持活动，可重试。

#### Acceptance Case: 其他未提交改动阻止交付

默认交付 C 时，工作区除 C 的目录与绑定 Record 外还有未提交的 `src/util.ts`：CLI 拒绝并列出 `src/util.ts`，模型、C 与 Record 均不变。Agent 把它作为实现提交后重跑，交付成功。

#### Acceptance Case: CLI 成功不代表 Git 提交

交付成功返回归档位置与模式，确实移动记录时给出 movedRecords；调用前后的 HEAD、index 不变。CLI 不返回提交哈希，后续 Agent 提交被拒也不改变既有归档。查询该归档只返回已有位置。

#### Acceptance Case: 放弃不提交

`--abandon --yes` 封存 C：不创建提交，输出附带注明 abandon 的 `archive.after` 内容。

#### Acceptance Case: 非法跳过不能免除交付确认

`tasks.md` 只有 `- [-] G1: Windows CI`，具备 Contract 和 Verify 但缺少 Skip 理由。其余交付条件满足时，交付报告清单无效、完成度无法可靠判断。即使待办数为零，拒绝、直接回车或非交互未传 `--yes` 均不写模型、不移动 Change 或绑定记录。传入 `--yes` 时保留警告并继续。改为合法跳过后不询问。对同一无效清单执行 `--abandon` 只保留放弃确认。

#### Acceptance Case: 终端上的非交互放弃

在 TTY 调用 `xirang archive --abandon --json`，未给名称则不选择；给定名称而仍需确认时不询问。两者均失败，无移动或模型写入，分别指出缺项或要求询问用户、同意后用 --yes 重试。

#### Acceptance Case: 仅凭本次回执安排提交

Windows 或 POSIX 上交付 demo，绑定 a.md、b.md，另有未绑定 c.md。默认回执列出实际归档位置和 a.md、b.md，JSON 的 data.movedRecords 也只含这两个文件名。仅查询已有位置时 success 为 true 且 alreadyArchived 为 true，不报告新移动，不再次执行交付后的提交或合并。
