---
operation: MODIFIED
entity: element-declaration
identity: change-archive
kind: capability-specification
parent: change-closure
title: Change Archive
definition: Change Archive 是 CLI 结束活动 Change 的统一能力。它按用户选择在一次调用中交付模型更新并留档，或只封存放弃的方案；它保留原始制品，交付时在同一次调用内只提交归档路径与 Record 移动；它不判断实现质量，也不执行合并、分支或 worktree 清理。
---

## MODIFIED Sections

### Section: Scope and Non-goals

`xirang archive <change>` SHALL 将活动 Change 原样封存并结束其活动状态；默认或 `--quick` 同时应用 Semantic Delta，`--abandon` 只封存。默认与 `--quick` 交付在同一次调用内提交本次归档路径与 Record 移动；CLI 不合并、不切换或删除分支、不清理 worktree，不生成展示制品或测试证据。

### Section: Business Logic

可直接指定 Change，也可在交互终端选择活动目录（排除归档）。非交互调用 SHALL 显式指定 Change 名；需要确认时还须提供 `--yes`。缺少所需输入时返回诊断，不写入模型或归档。CLI SHALL 区分三种模式：

- 默认与 `--quick` 交付需要 Git 仓库与 `--message-file <path>`。写入前 SHALL 检查归档路径以外的未提交改动：本 Change 目录与绑定到该 Change 的 Record 不计入；存在其他未提交改动时拒绝并列出这些路径，不写模型、不移动任何文件。
- 默认检查有效的 Quality Seal；`--quick` 仅豁免 Seal，明确报告跳过，绝不声称 Quality 已通过。两者均校验 Delta、完整目标模型和写入前基线，在同一次调用内应用待写模型单元并将 Change 原样移至 `.xirang/changes/archive/YYYY-MM-DD-<change>/`。首个 Change 可从合法空基准交付完整目标；已有模型损坏不是空起点。没有模型写入时仅封存。移动完成后，CLI SHALL 以 `--message-file` 的内容创建一个提交，只包含本次写入的模型文件、Change 的归档副本与活动路径删除，以及绑定 Record 的归档副本与活动路径删除；不包含其他路径，不使用调用前已暂存的无关内容。正常交付工作流对未完成制品列出警告并要求确认；任务有未勾选目标时提示继续，默认不继续，`--yes` 可显式继续。没有任务文件或全部完成时不触发未完成任务询问。
- `--abandon` 不需要 Git，不提交；不检查 Seal、制品完成度或 Delta 合法性，不应用 Delta，不回退或合并实现。对任意实现进度均可封存，包括有提交、任务已勾选或制品不完整。有目标已勾选时先提示 `tasks.md` 的 `## Goals` 中可核实的已勾选目标数/目标总数，不据此推断 Apply 阶段或代码完成度；没有可用进度仍须确认。放弃默认询问一次，拒绝或回车不作改动；`--yes` 跳过询问，不隐藏进度。将活动目录原样移至 `.xirang/changes/archive/abandoned/YYYY-MM-DD-<change>/`；不补写状态文件，不进入交付后的 Git 流程。
- 三种模式 SHALL 在移动 Change 的同一次调用内，将绑定到该 Change 的每份活动 Record 原样移入该 Change 的归档目录，使其不再出现在活动记录中；不检查这些 Record 的覆盖结果或落实情况，未绑定的 Record 保持不变。
- 返回实际归档位置、交付时的归档提交哈希和必要诊断；新交付与放弃成功时，输出附带 `archive.after` 的 hook 内容并注明归档模式。一次新归档确实移动 Record 时，JSON 结果 SHALL 在 `movedRecords` 给出准确文件名。无移动或只查询既有归档时不输出该字段。不输出虚构的验证结果。活动目录不存在且已有归档可定位时只返回该路径，不再次应用、不再次提交，也不附带 `archive.after` 内容。Windows、macOS、Linux 上按路径组件构造两个目的目录，保留文件内容和链接类型，文本 Record 不区分 LF 与 CRLF；在 POSIX 上还保留目录项和链接目标的原始字节以及目录权限。

### Section: Edge Cases and Exception Handling

默认、quick、abandon 新归档均 SHALL 在任何写入前读取 `archive.after`。失败则报错并保留正式模型、活动 Change、绑定 Record 与 HEAD；修复或禁用扩展后可重试。仅新归档成功时交付预读内容，查询既有归档既不读取也不交付。

默认交付和 `--quick` SHALL 在写入前拒绝完全空的 Change，并提示补充实际制品。完全空指 Change 目录树没有任何文件、没有绑定 Record，且没有待写模型单元。仅缺少 Delta 或 tasks.md 不构成完全空；`--abandon` 仍可封存空目录，不需要 Git 提交。

CLI SHALL 在任何写入前拒绝同时指定 `--quick` 和 `--abandon`。独立 `xirang sync` 为未知命令；`--no-sync`、`--no-validate`、`--no-verify` 为未知选项，不提供兼容别名。缺少工作区、找不到 Change、目标目录冲突或权限错误时给出具体诊断，不覆盖其他归档。读取某份活动 Record 的路由头失败（不可解码为 UTF-8 或元数据无效）时，视为该 Record 不属于本次归档：只在文本与 JSON 结果中给出 warning，不阻断归档，该 Record 保持活动；这一处理仅限 archive，`record status`、`record coverage` 等入口仍报错。绑定 Record 路径为 symlink、逃逸受控根目录或与归档目录中已有文件冲突时，SHALL 拒绝并报告该 Record，不改动正式模型或活动制品。只验证路由头，不验证正文或覆盖。默认或 quick 交付在非 Git 仓库中、缺少 `--message-file` 或该文件不可读时，在任何写入前拒绝。

同一工作区的 Xirang 归档调用（含默认、quick 和 abandon）SHALL 互斥进入写入与补偿阶段；发现其他调用正在提交时拒绝写入并提示重试。归档运行期间，调用方 SHALL 让当前归档命令独占使用相关 Change、绑定 Record、归档路径及交付要写入的 Formal 文件；其他归档调用遵守同一互斥约束。CLI 不检测或协调不遵守这一约束的外部文件操作。CLI 仍 SHALL 拒绝已有目标冲突，且不将可识别的半成品视为成功归档。

同一进程内，模型已写入、Change 或绑定 Record 移动失败，或移动后的归档提交失败（例如被 Git 钩子拒绝）时，撤回本次写入、已完成的移动与暂存，恢复到调用前状态，原 Change 与绑定 Record 仍活动，可重试；不留下已归档但未提交的状态。出现 I/O 回滚错误时报告实际失败，不声称恢复成功。进程被强杀或断电后不维护恢复日志，不承诺下次调用自动恢复、续跑或回滚；需要时由用户或 Agent 对照 Git diff、模型、Change 目录与活动记录处理，不整体覆盖无关未提交修改。

### Section: Key Acceptance Cases

以下用例 SHALL 区分交付、放弃以及可捕获失败的结果。

#### Acceptance Case: 免 Seal 不是免校验

缺少 Seal、Delta 合法且有未完成目标时，quick 提示是否继续；拒绝不写模型、不移动目录。即使指定 --yes，Delta 非法也不交付。

#### Acceptance Case: 归档前读取失败

已启用扩展声明的 `archive.after` 文件缺失：默认、quick 与 abandon 均不归档，不移动绑定 Record 或提交。恢复文件后重试成功，再删去该文件并查询既有归档，仍返回归档位置，不交付 hook。

#### Acceptance Case: 完全空的 Change

Change 仅含空目录、没有绑定 Record 且没有模型写入：默认交付与 `--quick` 拒绝，模型、活动目录、归档目录和 Git HEAD 不变，不添加归档标记；`--abandon --yes` 可原样封存。只有一份 proposal.md、没有 Delta 或 tasks.md 的 Change 不因本规则被拒绝。

#### Acceptance Case: 放弃 change-a

tasks.md 中已有 2/5 个目标勾选完成时，先提示 2/5，再询问一次「放弃 change-a 并将其归档？[y/N]」。选择 N 或直接回车，Change 继续活动；--abandon --yes 仍提示 2/5，然后直接封存，不再询问。

#### Acceptance Case: 没有任务文件也可放弃

无 tasks.md、无 Seal 且 Delta 无法解析，仍可在确认后放弃。不声称实现尚未开始，不修改模型、分支或工作树。

#### Acceptance Case: 移动失败与中断不同

默认或 quick 在模型写入后移动失败：本次调用撤回模型写入，活动目录保持原样。若写入后进程被杀且留下同名未完成标记，即使活动目录仍在，默认、quick 和 abandon 均 SHALL 拒绝继续，提示检查工作区，不自动恢复或更改模型。确认原进程已结束并检查 Git diff、Formal、活动目录与未完成归档后，可人工处理残留。若决定保留遗留模型写入及完整活动 Change，并人工清除未完成归档及其标记，再执行 `--abandon` 只封存活动 Change，不回退保留的模型写入。

#### Acceptance Case: 提交后的清理或回执失败

成功封存后，私有源副本或 Record 写锁清理失败只报告警告且仍返回本次回执，不撤回已封存的 Change 或已写入的模型。若未收到成功回执，而活动目录不存在且可定位已完成的归档，重试只返回已有位置，不再次应用 Delta。若目的目录仍被标记为未完成，不返回成功回执，提示核对工作区。

#### Acceptance Case: 同一工作区竞争交付

一个交付调用正在写入正式模型时，另一个归档调用（即使针对另一 Change，或对同一 Change 执行放弃）不得进入写入阶段；后者失败并可在前者完成后重试，不撤销前者的写入，也不创建第二个归档结果。

#### Acceptance Case: Windows 上按结果留档

从 Windows 项目路径归档同一份制品时，默认和 quick 使用 archive 下的日期目录，abandon 使用 archive 下的 abandoned 子目录；两者均保留制品内容。

#### Acceptance Case: 绑定 Record 随 Change 封存

Change C 绑定 r1、r2，r2 的覆盖已过期，另有未绑定的 r3。默认、--quick 或 --abandon 归档 C 后，r1、r2 原样位于 C 的归档目录且不再出现在 `xirang record list` 中；r3 仍为活动记录。归档不因 r2 覆盖过期而拒绝或提示。

#### Acceptance Case: Record 移动失败时一并撤回

默认交付已写入模型并移动 Change 后，移动 r1 失败：本次调用撤回模型写入与 Change 移动，C 与 r1 均保持活动，可重试。

#### Acceptance Case: 其他未提交改动阻止交付

默认交付 C 时，工作区除 C 的目录与绑定 Record 外还有未提交的 `src/util.ts`：CLI 拒绝并列出 `src/util.ts`，模型、C 与 Record 均不变。Agent 把它作为实现提交后重跑，交付成功。

#### Acceptance Case: 一个归档提交

默认交付 C 成功：HEAD 新增一个提交，说明取自 `--message-file`，只包含本次模型写入、C 的归档副本与活动目录删除、绑定 Record 的归档副本与活动路径删除；若调用前已有无关文件暂存，则在移动前拒绝，而不是创建该提交。输出给出提交哈希与 `archive.after` 内容。

#### Acceptance Case: 提交被拒绝时撤回

归档提交被 pre-commit 钩子拒绝：模型写入、C 与 Record 的移动全部撤回，C 与 Record 仍活动，输出不含 `archive.after` 内容。

#### Acceptance Case: 放弃不提交

`--abandon --yes` 封存 C：不需要 `--message-file`，不创建提交，输出附带注明 abandon 的 `archive.after` 内容。

## REMOVED Sections

### Section: Agent 在归档后继续 git 流程

### Section: Boundary commit SHALL 覆盖完整 diff 清单与承载 commits

### Section: Archive 消费 Apply isolation metadata

### Section: 归档提交保留 Record 移动结果

### Section: Archive 通过有效配置消费 git 配置
