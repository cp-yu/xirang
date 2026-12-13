---
entity: element-declaration
identity: quality-cli-gate
operation: MODIFIED
kind: capability-specification
parent: quality
title: "Quality CLI Gate"
definition: "Quality CLI Gate 是对单一 Quality 记录的确定性操作能力。它核对 Review 上下文、提交关联、澄清、优化起点及 Seal 必要条件，提供状态与归档检查，不判定整轮审查或发现处置是否充分。"
---

## MODIFIED Sections

### Section: 统一输出与诊断结构

所有 xirang quality 子命令 SHALL 将请求的结果写入 stdout，将警告和错误写入 stderr。无必要结果的写入成功 SHALL 静默，不回显提交的完整 opinion、Opt 或 Seal，也不附 ok 或通用 allowedNextOperations。

门槛或关联不满足 SHALL 以 exit 1 退出；输入形状非法 SHALL 以 exit 2 退出并使用 INVALID_INPUT。失败诊断 SHALL 保留稳定 code；适用的字段诊断 SHALL 包含 path、expected、actual 与 fix。--json 时 stderr SHALL 使用结构化 JSON。成功状态查询的待办缺口 SHALL 作为所请求的状态数据返回；命令执行失败不得伪装成空成功。

缺少 Opt 后通过 Review、Git 祖先关联不满足、Seal 受审提交不匹配，以及 clarification 的基准、QUESTION、祖先、路径边界或 Opt 处置条件不满足时，SHALL 返回稳定的具体门禁诊断；不能判定 Git 关联时报告失败，不当作满足。字段输入、上下文或写入失败保留原件，不产生部分历史。

### Section: 协议说明的单一来源与投影

系统 SHALL 从实现使用的同一批协议常量和字段定义生成 Quality 命令帮助及 Apply 的 Quality 执行 references，覆盖 Review opinion、clarification、Opt disposition、Seal、commit 关联、最小合法 JSON 示例、Review Context、Opt Context 和失败诊断。不维护平行手写 schema 或旧方向指令；CLI 只校验上下文、JSON 结构、Git commit identity、声明的流程条件及关联，不运行测试或评分自然语言充分性。

Quality 命令帮助 SHALL 只说明调用方式与输入要求：子命令、选项、输入 JSON 形状及最小合法示例、CLI 校验的流程条件与 commit 关联、Review Context 和 Opt Context、退出码与诊断 code；SHALL NOT 包含 Agent 何时发起 Review、如何处理裁定、并发冲突或失败后恢复等工作指导。Apply 的 Quality 执行 references SHALL 同时交付上述调用说明与工作指导。

此帮助的内容限制 SHALL NOT 改写实际失败时已有的诊断。已有 Opt 处置而拒绝澄清时，运行时诊断保留不要重置 Opt 历史、回到适用 Review 路径的提示；`--help` 只说明拒绝条件，不复述该提示。

Reviewer 工作面 SHALL 只投影 Reviewer 可交付的 reviewKind 与意见形状，不包含 clarification 或 basedOn。

Archive 工作面 SHALL NOT 投影 Apply 专属的 Quality 执行或恢复 references。默认交付时，Archive SHALL 仅通过归档 CLI 消费已记录的有效 Seal；Seal 被拒绝时转达具体诊断并交回 Apply，不在 Archive 中执行或恢复 Quality。

协议源 SHALL 统一生成工作区检查、上下文复核、Opinion 输入与记录示例；Reviewer 仅返回受托字段。Review reference 独占逐条记录规则；修正、提前审查和 Seal 指导引用相应职责而不复制判断清单。

### Section: Scope and Non-goals

quality 的 baseline、review、opt、seal、status SHALL 共用每个 Change 的 Quality JSON。CLI 校验格式、工作区与任务送审条件、Git 提交和可确定的必要关联；不运行测试、不修改任务、不判断用户授权、整轮完成、问题解决、澄清语义或优化价值。

### Section: Business Logic

**事务。** CLI SHALL 互斥重读并原子更新，不接受 revision、recordedRevision 或 --version，不在上下文隐藏版本要求。独立意见可逐条追加，Review、clarification 或 Opt 处置写入清除当前 Seal；失败不产生部分结果。

**基线。** `xirang quality baseline "<change>"` SHALL 在当前 checkout 记录本 Change 的基线：`baseCommit`（当前 HEAD）、`branchName`（当前分支）与 `checkoutRoot`（checkout 根目录的绝对路径），作为 Quality JSON 的 `baseline` 对象写入；该写入沿用互斥原子写入，不清除 Seal。首次运行时检查当前 checkout 的未提交改动：本 Change 目录 `.xirang/changes/<name>/` 与绑定到本 Change 的 Record 视为 Change 本身，不计入；存在其他未提交改动时拒绝记录并列出这些路径，带 `--include-dirty` 时照常记录。基线已存在时再次运行 SHALL 只核对当前分支与 checkout 根目录是否与记录一致：一致则原样返回已记录基线；不一致则失败并给出记录值与当前值，不检查未提交改动，不覆盖基线。HEAD 为 detached 时拒绝记录。

**Review。** 主 Agent 从实施检出提交每条原始 Opinion。CLI SHALL 在写入锁内核对写入者的实际 Git 工作树根及当前分支与本 Change 基线的 checkoutRoot 和 branchName 一致，任一不符则拒绝追加，原记录不变。输入只有一个 reviewContext（Change、根、实施基线、审查提交、类型和适用目标范围），scope 保留分配维度及适用审查对象，另有 PASS/FAIL、非空 summary、findings 字符串数组。CLI 对 full-change 或 incremental 内部复用 workspace review-check，在上下文指向的实际检出重核目标、基线、同一 HEAD、分支或 detached 资格、洁净及任务状态。只以受审提交为准，提前审查不要求已合入；不另传原始委派，不跟踪令牌。意见自身合法不能证明对应某次委派；同一提交的不同范围可分别 PASS、FAIL。无效委派不记为 FAIL。不按历史 FAIL、出现顺序、完整审查是否发起或别的分支进度拒收有效意见。

**措辞澄清关联。** 同一命令 SHALL 接受主 Agent 写入的 `{reviewKind: "clarification", commit: B, basedOn: A, result: "PASS", summary, findings}`，表示 B 只是对已通过审查的 A 做措辞澄清。`basedOn` 只允许出现在 clarification 中且必须提供；clarification 的 result 只能为 PASS。写入时 CLI SHALL 逐条检查，任一条件不满足即拒绝写入：

1. A 存在 full-change PASS，且该意见有以 `QUESTION [` 开头的 finding；
2. A 是 B 的 Git 祖先，且 A 不等于 B；
3. A 到 B 的提交树差异只允许本 Change 的 `.xirang/changes/<name>/` 目录内的改动，以及 `.xirang/records/<filename>` 下绑定当前 Change 的正式 Record 的新增或更新；重命名按删除旧路径与新增新路径分别判定；
4. 当前记录尚无任何 Opt 处置（delivered 或 not_performed）。

同一 A 上 MAY 写入多条 clarification。按所选 A 与实际澄清提交对应，不因其他独立意见进场而改绑。clarification 不是独立审查：它不能满足任何 Review 门禁或 Opt 后补审，也不能解决任何类别的 FAIL。

**活动 Record 例外。** CLI SHALL 读取 A、B 的提交树，不使用工作区内容。B 中的例外路径必须是有效文件名、普通 Git 文件且内容为绑定当前 Change 的有效 Design Record；同路径在 A 中若存在也必须满足这些条件。删除 Record、改动其他 Change 或未绑定的 Record SHALL 被拒绝。

**路径边界判定。** 路径检查 SHALL 以 Git 报告的仓库相对路径为准：从项目目录取得当前 Change 的仓库相对前缀（POSIX `/` 分隔），对 A 到 B 的每个变化路径按完整路径段比较是否位于该前缀之下，不以子串包含判断。Windows 与 POSIX 上对同一提交差异得出相同结论；与 Change 目录同名前缀的其他目录（如 `<name>-old/`）不属于本 Change。


**Opt。** 调用方明确所选 reviewedCommit，须存在该提交的 full-change PASS。首批实际 baseCommit 为该提交或其适用澄清；同一依据已经澄清则从对应的澄清提交起步，多次连续澄清取该链的最终提交。后续承接真实交付的 resultCommit 或对其及后继取得通过审查的承接提交；同批逐条衔接。CLI 校验 opinionId 唯一、baseCommit 与 resultCommit 对象存在，保留 summary 与 findings。实际检查或实施均至少一条 delivered，等提交仅表示未改变交付；区分无机会与决定不做并记录理由。仅未运行可 not_performed 且理由非空，不能覆盖 delivered。选择与证据是否充分由主 Agent 负责。

**Seal。** 必须有 full-change PASS、明确 Opt 处置、合法存在的 commit，canRun 与 testsExpectedToPass 均 true、testScope 与 assessment 非空。若有变更 Opt，累计交付链最后一个改变状态的 resultCommit 须有非提前 full-change 或 incremental PASS 关联：受审提交等于该结果或是其 Git 后继，Seal 绑定该受审提交。只读或无变更交付不新增也不冲销义务。无变更 Opt 时 CLI 不额外约束声明提交。仅检查必要关联，祖先关系不能证明发现已解决或受审范围充分。无需 Quality 单独提交，Seal 不比较 HEAD、工作区或运行测试。

**状态。** 只读报告基线、各意见的提交、范围与结论概况、澄清关联、Opt 处置、必要门禁缺口及 Seal；--history 提供完整记录。缺记录如实报告。缺完整 PASS 或上述变更 Opt 的必要审查关联为 needs_review；否则缺有效处置或 Seal 为 needs_optimize；满足确定性条件且 Seal 提交有效为 all_done。不得按最后意见推定审查通过、FAIL 解除或整轮进度；status 不替代主 Agent 判断。

### Section: Edge Cases and Exception Handling

输入、锁、上下文、Git 或业务检查失败 SHALL 拒绝且保留原文件。不得替代无法解析的完整 Git 对象 ID、猜测未知祖先关系或差异。不支持格式报 UNSUPPORTED_QUALITY_VERSION；不可解析记录及 supplemental 意见拒绝，不迁移。不以 .apply-isolation.json 推断基线。独立审查必须带唯一上下文；clarification 是主 Agent 关联，不接受 FAIL 或缺失 basedOn，其他类型不得带 basedOn。澄清的路径、QUESTION、祖先或 Opt 前提不成立时报告具体条件。实施基线不可在 detached、非 Git 或不同分支或 checkout 重建。

### Section: Key Acceptance Cases

以下案例 SHALL 按实际 Git 提交、上下文及业务关系判断，Windows 与 POSIX 结果一致。

#### Acceptance Case: 变更 Opt 缺少后审时拒绝 Seal

Review①→Opt 修改②：缺少后审，拒绝 Seal。Review①→Opt 修改②→Review 通过③且提交关联正确：其他门禁满足时允许 Seal。

#### Acceptance Case: 顺序不判覆盖

同一 A 的完整性维度 PASS 和正确性 FAIL 分别保存。再写另一 PASS 不足以解决正确性问题；主 Agent 不能进入 Opt。CLI 不以最后一条结果充当整轮结论。

#### Acceptance Case: Opt 之间穿插 incremental 不影响 Opt 门禁

full-change(A) PASS→Opt 交付 A→B→incremental(B) PASS→Opt 以 B 为 baseCommit 交付 B→C：被接受。

#### Acceptance Case: 只读交付不新增也不抹去后审义务

Review①→Opt 只读检查②：不新增后审义务。Review①→Opt 修改②→Opt 只读检查③：仍须审查②。

#### Acceptance Case: 修正后的关联

A 完整通过，优化交付 B，B 失败，修正 C 通过且覆盖该问题。C 为 B 后继，其他条件满足可 Seal(C)。晚到的 A 不能作为 B 的后审依据；与 B 无祖先关系的 C 也不行。

#### Acceptance Case: Seal 必须绑定后审提交

Review(C) 通过后声明 Seal(D)：即使 D 存在，也不满足本次后审提交匹配，拒绝 Seal。仅 Quality 记录推进 HEAD 不要求把 Seal 改绑到新 HEAD。

#### Acceptance Case: 措辞澄清后从澄清提交开始首次 Opt

full-change 对 A 为 PASS，findings 含 `QUESTION [quality / Business Logic: "交互调用"]`。B 是 A 的子提交，只改动 `.xirang/changes/demo/elements/quality.md` 与绑定 `demo` 的有效 `.xirang/records/demo.md`。写入 `{reviewKind: "clarification", commit: B, basedOn: A, result: "PASS"}` 被接受；随后 baseCommit 为 A 的首条 Opt 被拒绝，baseCommit 与 resultCommit 均为 B 的无改动交付被接受；Seal(B) 在其他门禁满足时被接受，不要求对 B 另做 full-change Review。

#### Acceptance Case: 多次澄清以最新澄清提交为起点

A 的 full-change PASS 含 QUESTION。依次写入 clarification(B, basedOn A) 与 clarification(C, basedOn A)，C 是 B 的后代且 A 到 C 只改动本 Change 目录。首条 Opt 以 B 为 baseCommit 被拒绝，以 C 为 baseCommit 被接受。

#### Acceptance Case: 澄清拒绝

缺 QUESTION、修改 src/core/quality/engine.ts 或 demo-old/tasks.md、B 等于 A 或非后代、已有 Opt 任一情形均拒绝，不改变记录。

#### Acceptance Case: 只接受提交树中绑定当前 Change 的 Record

对 Change `demo`，B 新增绑定 `demo` 的有效 Record，或更新 A 中已绑定 `demo` 的 Record，其他改动只在本 Change 目录内时可以写入澄清。若 B 改动了另一个 Change 的 Record、未绑定 Record、删除了 Record，或把 A 中属于他处的 Record 改绑为 `demo`，则拒绝且不写入；即使工作区另有同名且正确绑定的文件，结果仍不变。

#### Acceptance Case: 选定依据

B 基于 A 澄清，另有 D 的完整 PASS。选 D 时核对 D；选择 A 时核实 B，不因 D 的写入次序改选。

#### Acceptance Case: 澄清不能替代 Opt 后补审

clarification(B, basedOn A) 后，Opt 交付 B→C 且 C 不等于 B。只有 clarification 时 Seal(C) 被拒绝；对 C 取得 incremental 或 full-change PASS 后，Seal(C) 在其他门禁满足时被接受。

#### Acceptance Case: 不同平台对 Change 目录边界判定一致

Change 名为 `demo`。在 Windows 上 Change 目录为 `.xirang\changes\demo`，Git 报告变化路径 `.xirang/changes/demo/tasks.md`：判定为本 Change 内；报告 `.xirang/changes/demo-old/tasks.md`：判定为本 Change 外。POSIX 上对同一提交差异得出相同结论。

#### Acceptance Case: 查询缺口

A 完整通过，变更 Opt 交付 B。仅有旧 A 的 PASS 时 needs_review；B 的实际适用复审通过，缺 Seal 时 needs_optimize。--history 可读取各原始意见。

#### Acceptance Case: 记录前复查

受审快照 A 在返回后已移动到 B 或出现未提交 Delta，意见仍指 A，追加失败且历史不变。仅实施检出推进而独立 A 仍有效则可追加。

#### Acceptance Case: 原始意见只写入实施工作树

M 为实施工作树。尚未合入的 B1 在独立 detached 工作树完成提前审查。从 M 的基线分支可追加 B1 的有效意见。从 B1、持有同一基线副本的其他工作树或 M 切换到的其他分支提交时，CLI 拒绝写入，原记录不变。

#### Acceptance Case: 旧版本记录保持原样

Change 目录中存在 schemaVersion 为 4 的 Quality JSON：任一 quality 子命令返回 UNSUPPORTED_QUALITY_VERSION，文件内容逐字节不变。

#### Acceptance Case: 基线首次记录与恢复核对

在分支 `feat-x` 的 checkout `/repo` 中，工作区只有 `.xirang/changes/feat-x/` 与其绑定 Record 未提交：baseline 记录当前 HEAD、`feat-x` 与 `/repo`。随后切到 `main` 再运行：失败并给出 `feat-x` 与 `main`，基线不变；回到 `feat-x` 再运行：原样返回同一基线。

#### Acceptance Case: 其他未提交改动需要确认

首次运行 baseline 时另有未提交的 `src/a.ts`：拒绝并列出 `src/a.ts`；带 `--include-dirty` 重跑后记录基线，`src/a.ts` 内容不变。
