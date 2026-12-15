---
entity: element-declaration
identity: agent-exchange
operation: ADDED
kind: capability-specification
parent: collaboration-structure
title: "Agent Exchange"
definition: "Agent Exchange 是原始项目工作区内按 Change 隔离的本地协作空间。它独立于使用资料的角色和具体命令，承载交接文件、工作资料及其本地归档，生命周期跨越实施与审查检出。正式质量历史由 Change 的 Quality 记录承载。"
---

## ADDED Sections

### Section: Scope and Non-goals

Agent Exchange SHALL 保存同一 Change 的本地资料，提供可定位的委派、交付和归档位置。参与者按授权使用资料，正式意见以成功导入的 Quality 记录为准。

### Section: Business Logic

**共享空间**

setup 在发起 Change 的原始项目根建立 `.xirang/exchange/`，其内容包括本地历史均排除在 Git 跟踪之外。源工作区、实施检出与独立审查检出 SHALL 访问同一份 `<change>/` 资料。移除工作树后资料仍留在原始工作区。Agent 可按需组织实验材料、验证证据、日志与大型输出，供其他 Agent 或后续会话取用。

**身份与升级**

每个新 Change SHALL 有稳定 UUID，保存在 Change 根的 `.change-instance-id`；其 Exchange 在 `.owner/<UUID>` 建立对应 owner。identity 文件随 Change 正常提交，不属于形成制品。CLI 创建、发布、读取、导入与归档时 SHALL 核对适用的 Change identity、Context identity 与 Exchange owner。提前局部 Review 使用独立 detached checkout 时，受审 Change 与实施 Change 必须具有 Context 和 owner 中相同的 UUID；提交可不同，identity 不可不同。对于升级前已经存在且缺少 identity 的活动 Change，`quality baseline` SHALL 先校验现存 Quality 记录，再定位并验证 Exchange 所属项目根；若当前 checkout 是尚未写入 Change 隔离记录的 linked worktree，调用者 SHALL 传入绝对 `--exchange-root <project-root>`。该路径必须是同一 Git repository 的 checkout 根；隔离记录已存在时，显式路径还必须与记录一致。只有当 Exchange 不存在、为空或只含可识别的空正式归档回执标记，且原始根与实施 checkout 的归档历史均可确定时，才能生成 UUID 并建立 owner。任一根的历史未决、回执标记内含有资料、身份依据缺失/无效/冲突或存在其他无法归属的本地资料时，操作 SHALL 在认领前报错并保留原件。此恢复保证限于 CLI 可定位的原始根、实施 checkout、受审 checkout、Context 与 owner；不得从任意组合的用户独立备份、恢复或编辑中推断归属。随后应随 Change 提交 identity 文件，再创建委派。

已由匹配 UUID owner 识别的 Exchange 不依赖之后出现的旧同名归档历史来读取、委派或执行本地归档。正式归档操作仍 SHALL 检查本次归档所适用的 pending history；无 owner 的旧 Exchange 仍须以正式回执安全识别，且只有空的可识别回执目录可作为标记，历史不确定时保留资料并报错。

**委派与恢复**

Review 与 OPT 在每个 Change 共用正整数 `assignmentId`。CLI 在 `<change>/<assignmentId>/` 发布 `context.json`，受托者在同目录交付 `opinion.json`。一次委派占一个编号。同一 Reviewer 续审新的提交或多位 Reviewer 审查同一提交，各用独立编号。编号只关联委派、交付和正式意见，不能推出轮次、先后或覆盖。Experimenter 可存放工作资料，自主组织目录。

分配时，CLI SHALL 取当前 Change 现存数字委派目录与实施检出正式 Quality 历史可识别的最大编号加一，两处均无编号时从 1 开始。独占创建目录，同号竞争失败者重读并重试。中断或取消可留空号，保留现存目录至收束。可恢复的编号只取自这两处。

**收束**

交付或放弃的正式归档成功后，在同一次调用中，CLI SHALL 按正式归档确定的日期和 Change 名，将本次资料在原始工作区内移至 `.xirang/exchange/archive/YYYY-MM-DD-<change>/`。即使正式归档发生在实施 worktree，也在 Git 合并和工作树移除之前独立处理。仅处理本次新归档的资料，保留历史原件。

归档结束时统计 Exchange 本地归档总量和本次 Change 的本地资料量。只计普通文件的字节，统计不跟随符号链接。总量超过 2 GB（2 × 1024³ 字节）、本次超过 50 MB（50 × 1024² 字节）分别提醒，等于阈值不触发。每项给出实际大小、阈值、目录及处理建议，文本和 JSON 调用均可取得，Agent 向用户转达。容量提醒只提供处理建议，保留原资料。

受管路径 SHALL 以平台路径组件定位，在 Windows、macOS、Linux 上核实同一原始根、所属 Change 和委派目录。工作资料不得覆盖受管交接文件或写出本地空间。

### Section: Edge Cases and Exception Handling

上下文未写完的目录保留占号，缺失或无效的上下文不能用于新交付或导入。交付后导入前中断，可按委派找回文件并重试。资料丢失时已导入的意见仍有效，无法恢复的未交付工作重新委派。识别正式回执名称的目录若非空，仍属于未归属本地资料，不因名称可匹配就成为安全 marker。

正式归档未成功时，Exchange 保持活动。缺少本次资料不影响归档，累计容量仍按实际归档目录统计。目标已有内容、原始根无法确定或移动失败时，CLI SHALL 保留原件并警告，不覆盖已有归档、不回滚正式归档、不阻塞后续操作。移动未成功时，本次容量以可确认归属的原件为准。统计失败只警告，仍报告另一项可确定的超限结果。保留的旧资料不得被同名新 Change 读取为本次委派或随其归档。仅查询既有归档不重试历史移动。

### Section: Key Acceptance Cases

以下场景 SHALL 验证资料归属、委派恢复和本地留档结果。

#### Acceptance Case: 原始工作区与两个检出

Windows 项目根为 `C:\repo`，实施检出为 `C:\work\impl`，提前审查检出为 `C:\work\review`。同一 Change `demo` 的 1 号委派在 `C:\repo\.xirang\exchange\demo\1` 交接，移除审查检出仍能读到交付。实施检出交付成功时，原始工作区尚无对应正式归档，本地资料仍按该次日期归档。POSIX 上用 `/repo`、`/work/impl` 和 `/work/review` 得到相同结果。

#### Acceptance Case: 升级前的活动 Change

已有活动 Change `demo` 没有 `.change-instance-id` 且尚无 Exchange 资料。执行 `quality baseline` 后，CLI 为 Change 创建 UUID：identity 文件写在当前 Change 目录，对应 Exchange owner 写在所属项目根；若在未写入隔离记录的 linked worktree 中执行，调用者传入 `--exchange-root /repo`，owner 建在经验证的 `/repo` checkout。隔离记录存在时，CLI 从记录定位原始根，并拒绝与其不一致的显式路径。提交 identity 文件后可正常创建委派。若该 Exchange 已有未归属的 `evidence.md`，同一命令失败，identity 不保留，原文件字节不变。若现存 `.quality.json` 格式不受支持，命令在身份初始化前失败且不改动相关文件。

#### Acceptance Case: Worktree 中升级 legacy Change

原始工作区为 `/repo`，实施 worktree 为 `/work/impl`。尚无 `.git-isolation.json` 的 legacy Change 在实施检出首次运行 `quality baseline --exchange-root /repo`：identity 写入 `/work/impl` 中的 Change 目录，owner 建在 `/repo`；Exchange 含未归属 `evidence.md` 时失败，identity 不保留且原字节不变。完成文件转移、基线提交与源路径处理后写入指向 `/repo` 的隔离记录，再委派读取该 Exchange。

#### Acceptance Case: 历史仅存在于实施根

无 owner 的 legacy Change 在 `/work/impl` 初始化，原始 Exchange `/repo` 为空。只有 `/work/impl` 的 `.xirang/changes/archive/` 中存在同名 pending marker 时，不论 `.git-isolation.json` 已存在还是调用者在登记前显式提供 `--exchange-root /repo`，初始化均失败；identity、owner 和 baseline 不留下。原始根历史不确定时同样拒绝。若 owner 已匹配，则普通读取仍可继续，正式归档仍受自身 pending 检查约束。

#### Acceptance Case: 匹配 owner 与待处理旧历史

`demo` 的活动 Exchange 具有匹配的 `.owner/<UUID>`。即使原始工作区存在更早的同名 pending archive marker，Quality status 和 assignment lookup 仍可读取该 Exchange；实施 worktree 的正式放弃成功后，本地资料仍移到该次归档目录。无 owner 的 Exchange 仍拒绝依据不确定历史自动认领；正式归档自身的 pending guard 不变。

#### Acceptance Case: 空回执标记与嵌套本地资料

无 owner 的旧 Exchange 含可识别的 `.after-delivered-2000-01-01/` 或 `.after-abandoned-2000-01-01/` marker。目录为空时，且原始与实施根的归档历史明确，可为 legacy Change 建立 UUID 和 owner；marker 内有 `old-evidence.md` 或其他条目时拒绝认领，identity 和 owner 不写入，文件原样保留。

#### Acceptance Case: 竞争与空号

新 Change 并发创建一次 Review 和一次 OPT 委派，得到 1 和 2，互不覆盖。3 号目录创建后中断，下一次分配 4。另一个 Change 从 1 开始。

#### Acceptance Case: 只剩正式意见

4、5 未交付且目录丢失，Quality 只有 1 至 3，下一次可用 4。若 Quality 还保留 5，下一次从 6 开始。原有评价仍可读。

#### Acceptance Case: 容量边界

交付后总量恰为 2 GB、本次恰为 50 MB 时无提醒。总量多 1 字节、本次不变时只报总量。放弃后本次多 1 字节而总量仍低于 2 GB 时只报本次。两项各多 1 字节时分别报告两项，正式归档的大小及指向外部目录的链接不计入。所有资料仍在。

#### Acceptance Case: 归档位置已占用

`demo` 放弃成功，但本地同日期目标已存在。CLI 报告放弃成功与移动警告，源和目标均原样保留。再次查询该次归档不移动文件，随后同名新 Change 不继承旧意见或文件。
