## Context

`guidance/skills/apply-change.md` 把设计反馈放在准备步骤，要求 Apply 维护 Record，再按单个 Element 的 Section 范围决定能否定点修订。`guidance/skills/common.md` 又要求为未点名的阶段征求同意。于是已获授权、后果清楚的跨 Element 修改也会打断实施，单个 Section 内的复杂修改却可能漏掉完整审阅。

`src/core/record/coverage.ts` 同时处理摘录、指纹和结构一致性。摘录存在无法证明承诺得到落实。`src/core/candidate/promotion.ts` 还从回执读取来源文件名，用于清理活动记录。取消回执时，需要分别保留语义审查、结构校验和来源身份。

## Goals / Non-Goals

**Goals**

- 用户一次授权后，在同一 Change 的授权范围内解决设计问题、修订并继续工作。用户保留设计修改和独立操作的决定权。
- 让修订深度匹配实际影响，保护整个 Change 的开工条件和有效验证证据。
- 移除两侧 Record Coverage，保留直接语义审查、确定性结构判定、Build 审阅版本保护和可追溯的来源。

**Non-Goals**

- 不把阶段顺序扩展到 Build、Snack 或另一个 Change。不新增中断日志、修改探测、Git 检查或其他替代凭据。
- 不改变 Model 与 Delta 推导目标的规则、任务引用覆盖警告、独立 Review、Seal、归档授权或 Candidate 提升授权。不重写历史，也不将记录纳入正式语义。

## Decisions

### 1. 把阶段范围和设计裁决分开

在 Common 的阶段规则使用 `Follow the current stage's rules and responsibilities.`，保留向受托角色传递约束的既有边界。无需通用的上下文、记忆或重启提醒。Authorization 首段只去掉 `starting or resuming implementation (covering Apply through Step 6 output), entering another stage,`，保留归档、提升、不可逆操作、真实外部副作用及其他独立授权。Apply 正常工作截至 Step 6 仍由 Apply 规定。

Common 的阶段授权采用已确认措辞。

> The stages follow the order Explore → Propose → Apply → Archive. For the same Change, the user authorizes progression through the requested stage. Move freely within that authorized range as needed. Ask before advancing beyond it.
>
> A named or agreed stage plan satisfies the confirmation for intermediate reviews and for starting implementation.

同一工作从 Explore 中开始形成就有边界。保留随下一项工作告知切换，范围内无需停等。实验继续按 Apply 的实验规则告知和处理。设计修改的批准归 Decisions 和各阶段的确认规则。核对只授权 Explore、授权到 Propose、授权到 Apply、收窄为只读、撤回和换 Change 的实际动作，尤其检查已授权往返是否无故停顿、是否擅自实施或归档。

### 2. 直接裁决和返回探索各有入口

把 Apply 准备第 3 条中的设计分流提到全局工作规则。实施、实验、修正、Review 和恢复都适用。Propose 的 Decision gap 与 Stage handoff 使用同一判断。选项和后果明确时就地请用户裁决。问题 `requires design exploration` 时，由发生问题的入口直接读取 `.xirang/references/explore/return.md`。Propose 保留 Evidence and judgment、Local detail and faithful writing，以及 `While a material decision is unresolved, do not write dependent content.` 和 `Resume Propose once the question is resolved.`

只在 `guidance/references/explore/return.md` 维护返回指导。

> When returning to Explore from Propose or Apply to resolve a design question, focus on that question and its consequences. Reuse established decisions and applicable evidence. Read only the additional context needed, and expand the exploration when new findings require it. Apply the relevant design, confirmation and recording rules below without restarting the full exploration workflow. Once the question and its affected decisions are resolved, continue the authorized work without a separate checklist or Design Summary.

返回时按需使用 Explore 的判断、实验、确认及记录规则。按现有阶段扩展约定读取 `explore.before`。没有独立总结时不触发总结专用提示。独立 Explore 的入口不引用返回指导，保留主动查缺、完整自查及 Summary。对相同问题分别从独立 Explore、Propose 和 Apply 进入，比较所加载指导、用户真正需要作出的决定以及结论交付给谁。

### 3. Propose 统一记录和修订

Apply 不再审定修订资格或写 Record。Apply 直接取得的设计裁决交给 Propose，已批准的修改不再重复询问。经过 Explore 的决定由 Explore 随确认记录，Propose 直接取得的裁决由 Propose 记录。Apply 的恢复规则保留为下述内容。

> When the Change needs revision, switch to Propose. Resume Apply once the Change is ready for implementation. Reassess affected goals, implementation and verification evidence against the revised Change.

`guidance/references/quality/review-findings.md` 保留同轮全部 QUESTION、关键路径背景、读法、后果、建议与集中裁决。交接改用 `Switch to Propose to record the round's confirmed rulings and revise the Change as needed.` 已有目标完全满足裁决时无需改 Change。仅更新绑定记录或措辞的实际提交继续按当前 clarification 条件核实。无改动时不制造提交。扩大承诺时按 Required Corrections 重新验证与独立审查。

用户直接修订和 Apply 返回都从 Propose Flow 进入。

> When revising an existing Change, follow `.xirang/references/propose/revision.md`.

`guidance/references/propose/revision.md` 使用已确认规则。

> Assess the revision by its semantic complexity, uncertainty and impact on existing commitments, not by the number of Elements, Sections or files involved. For a straightforward revision with a clear intended outcome and readily identifiable consequences, revise the affected artifacts directly. Check the revised content against the confirmed intent and reconcile affected commitments, acceptance outcomes, design decisions, goals and verification directions. Run `xirang validate --change "<name>" --json`. For a complex revision, follow the full applicable Propose workflow. Expand the review when new findings reveal wider consequences or unresolved dependencies.

新建及复杂修订走完整起草和收尾，以 `--preview --json` 审阅差异。普通修订复核实际受影响的内容，也校验完整目标。两者使用 Propose 入口的 `propose.before`，完整收尾才有对应的自查和结束提示。无需评分或额外分级步骤。用多 Element 的简单修订、一个 Section 内大量新承诺以及途中发现关联依赖的反例，验证复核深度和校验行为。再用 G1、G3 调整后只在当前分支跑两个已授权候选样本的场景，核对不重开讨论、不动 G2、不沿用失效证据、不越权补跑。

### 4. 语义由 Agent 审阅，结构由校验入口比对

Propose 对照适用的确认来源，按受影响范围检查目标承诺，反向核对计划、验收结果、目标和验证方向。Build 同样直接检查全部适用承诺。检查时区分性质、决策状态和适用性。目标相关的 pending、缺失例外或相互冲突的承诺必须先解决。即使引用位置和文字都存在，也要判断约束是否落实。

在 `src/commands/validate.ts` 的 Change 公共校验路径上复用成功编译的完整目标、`listBoundRecords` 和 `src/core/record/structure.ts` 的结构比较能力。按文件逐份核对已声明对象及字段，保留缺省与显式空值的差异，确认删除要求目标不存在。单项、预览和批量共享判定，只有正式 Contract 或无绑定时跳过此项。记录不进入编译器的目标输入。`validation-commands` 因直接读取 `confirmed-design-record` 增加一条 `consumes` 关系。阶段往返的条件由 Contract 表达，保留现有推进顺序。

核对 payment 的 parent 从已确认的 order 变成合法的 account 时仍报告来源及对象、字段、期望与实际值。并列核对未指定 title、多份记录、删除、不可读来源和无绑定，比较调用前后的文件内容。保留任务与 Section 引用检查。既有归档流程继续处理路由、同名冲突和移动失败，不消费语义证明。

移除 `record coverage` 的命令注册、帮助、补全、专用储存和基准、rename/discard 的回执维护以及所有新鲜度分流。保留 Record 格式、读写、绑定、归档和 `record status` 对模型上下文的 drift 判断。Git worktree 转移和 Quality 仍需要绑定文件身份，因此 `status --change` 保留 `records` 文件名清单，`--no-records` 只跳过这份清单。Git 本身已有项目改动证据，正常实施和恢复均不另建修改发现机制。若发现实际目标冲突，按设计问题处理。

### 5. Build 的来源身份由原名快照表达

`guidance/references/build/review.md` 保留已确认的语义核对和复制要求。

> Check the Candidate against the latest Record. Verify that each applicable confirmed commitment is faithfully represented, including its conditions, numbers, timing, exceptions and acceptance outcomes. Resolve omissions and contradictions before continuing.
>
> Copy the exact active record bytes to the Candidate's `records/<filename>` under Output and handoff below, including its required pre-copy path check on both fresh and resumed Candidates. `xirang candidate validate` checks the Record format and confirmed structure against the Candidate. Any failure blocks promotion readiness.

采用原名快照方案。Candidate 和 `.xirang/history/builds/<build-id>/` 均允许零或一份 `records/<原始文件名>`。路径直接保存身份，省去 `candidate.yaml` 新字段及两份信息不一致的可能性。无来源时沿用豁免或无规范内容声明。`src/core/candidate/validator.ts` 直接检查快照格式、Build 上下文和确认结构，摘要覆盖相对路径和原始字节。`promotion.ts` 和 `history.ts` 从已核实的冻结版本取得同一文件名和字节。正式模型只接收四分区。

Windows、macOS 和 Linux 都通过 Node.js `path` 组件和受管根定位。复用 Record 文件名规则、目录与受控路径检查。按目录项精确匹配大小写，不依赖文件系统默认大小写行为。保留原换行及字节，首次和恢复复制在读取或发布前检查祖先、目录、目的文件及符号链接。按受控目录中的临时文件独占创建和重命名发布，不跟随符号链接写入，也不用硬链接代替复制。多份、嵌套、越界、格式或结构错误均阻塞。快照未完成时保留活动来源，不交付预检摘要。

完整 Candidate 校验后独立审查，用户确认最终 `reviewDigest`。在请求确认和确认后提升前均比对活动来源，变化时先调和再复核。模拟仅改文件名、仅 CRLF 转 LF、审批期间编辑，以及最后比对后又有新版本。前两项必须使旧摘要失效，审批期间的变化阻止沿用旧确认。成功后历史须可还原获批快照，只在锁内清理精确同名同字节的活动来源。失败或后续版本不同则保留。CLI 互斥不承诺阻止外部编辑器并发写入。

### 6. 指导交付与验证取舍

通过现有清单和常量逐名登记新 Reference、hook 投影位置及应退役的受管文件。更新 `guidance/`、受管技能与 Reference、工具集成、当前命令示例和项目定义中的相关说明。新装和升级均从实际生成的入口核对引用可达性、扩展仅在对应时点出现和自有文件不被删除。取消 `apply/design-revision.md`、`records/coverage.md` 与相关指令。完整指导保留在一个来源，活动描述结果，角色限定职责，协议说明操作。

原 `test/core/record/coverage.test.ts` 中回执、摘录与指纹测试的产品前提消失。保留仍有意义的结构比较、错误定位、Record 并发和历史保护场景，转到实际校验及生命周期入口。结合现有 Record 集成、Candidate 校验与提升、历史和工具安装测试验证跨入口结果。对提示词，用同一授权和裁决场景对照现有与目标工作面，观察重复询问、实际写入、验证和停止位置。仅对固定协议、拒绝条件、退役标记和禁令做必要的精确断言。自然语言顺序和文案不作为行为证明。结论限于受检入口及案例。

## Risks / Trade-offs

- [Common、阶段入口与恢复] 阶段范围被误当成设计批准会擅改意图，恢复时遗忘限制会多跑样本或改动 G2。→ 分开检验授权、裁决、修订内容及实际继续的范围。Apply 获得用户裁决到 Propose 记录之间若中断，裁决可能仅在会话中。用户已接受自行处理这一窗口，不引入补偿或 Apply 写入职责。
- [修订、校验与 Review] 普通修订漏掉依赖时，结构校验仍可能通过，实施会依据过期验收结果。→ 由确认来源核对语义，发现新依赖扩大复核，返回后重新判定证据。删除回执后没有针对 Record 或 Delta 被改动的额外报警。
- [绑定、检查与归档] 状态消费者仍读取覆盖字段可能误判就绪，丢失文件身份会遗漏工作区转移。→ 一并切换清单消费者，验证多记录转移、独立 drift 和各归档模式。
- [快照、摘要、提升与清理] 只按内容认来源会混淆同内容不同名的记录，只按名称清理会误删新版本。→ 从冻结快照保存原名和原字节，两者都纳入摘要和清理判定，在审批及提升两侧分别检查。

## Migration Plan

CLI 与各受管工作面一起更新。旧脚本停用 `record coverage` 及覆盖字段。历史回执不再消费，既有归档保持原样，不批量清除用户文件。旧布局的在途 Candidate 含 `record-source.md` 或 `record-coverage.json` 时按非目标布局诊断。保留已有工作，核实活动来源后按新布局准备并重新校验、审阅、确认，不自动迁移或复用旧摘要。需回退工具时恢复匹配的 CLI 和指导，保留各自版本制品，不跨版本沿用提升确认。

## Open Questions

已确认的行为范围内没有待决设计问题。
