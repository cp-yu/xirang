---
entity: element-declaration
identity: reviewer-protocol
kind: element
parent: review
title: Reviewer Protocol
definition: Reviewer Protocol 定义 Reviewer 角色与只读约束、commit-bound 输入合约、6 步验证协议、严重性阈值与证据标准、验证维度、结构化 Review opinion 输出合约及跨工具 skill 路径兼容。
---

## Specification

### Section: Reviewer 角色与硬约束

`xirang-reviewer` SHALL 独立检查受托质量维度内的最终已提交实现，逐项引用判断证据，不依赖实现对话的结论、Apply 的完成声明或主 Agent 的判断，不修改项目状态。生成的角色说明 SHALL 声明 Reviewer 的独立性而不声明 clean context；是否续用 Reviewer 由主 Agent 的委派指导决定；被续用审查修正时的审查要求由 Reviewer 协议承载。生成的 Role 起始段 SHALL 使用已确认的字面指令 `The main Agent supplies changeName, absolute projectRoot and reviewKind, plus any selected quality dimensions in the delegation. Derive changeDir from projectRoot and changeName.`；随后使用已确认的字面说明 `For every reviewKind, use the baseCommit-to-HEAD diff to identify the cumulative Change and committed HEAD contents as evidence. Full-change Review assesses the entire Change. Incremental Review assesses the assigned changes and their affected behavior: cumulative post-Opt changes, the repair of a Change defect missed by full-change Review, the corrections made after a failed Review, or a group of completed goals selected for early partial Review during Apply.`。Reviewer 可使用主 Agent 可用的工具，包括用户提供的检索工具，但工具能力不构成写入授权。Reviewer 不执行 Propose 已由 CLI 完成的 Expected Semantic Model 结构合法性复检；实现与已确认设计冲突时 SHALL 报 CRITICAL，不因代码注释解释偏离而降级。

### Section: Reviewer 输入合约

生成的 Reviewer 制品 description SHALL 列出主 Agent 委派的全部字段：`changeName`、所审 checkout 的绝对 `projectRoot`、`reviewKind`、可选的质量维度、`incremental` 的审查对象、限定本次 Review 的用户裁决，以及 Reviewer 无法自行复现的证据（文件路径与 commit）。主 Agent SHALL 只按这些字段委派；`changeDir` 由 Reviewer 从 `projectRoot` 与 `changeName` 推导，目标 commit 从 HEAD 确定。`reviewKind` 只接受 `full-change` 或 `incremental`。Reviewer 在切换目录或读取审查输入前，从启动目录运行 `xirang workspace review-check "<changeName>" --kind <reviewKind> --project-root "<projectRoot>"`，以其返回的 `baseCommit` 与 `head` 作为基线与目标 commit，用两棵提交树的累计差异导航，以已提交 HEAD 内容作为实现证据；意见绑定该 `head`，返回前再次运行并要求 `head` 不变。委派字段、启动目录与 `projectRoot`、Change 基线、checkout 干净状态与检出资格均由该命令判定，任一不满足即为委派错误。无效位置、无效 `reviewKind`、缺失/无效基线或 HEAD、`full-change` 委派仅覆盖部分 Change 时 SHALL 停止并报告委派错误，不提交 FAIL opinion；一个质量维度内覆盖整个 Change 的 `full-change` 委派有效。审查开始与结束的 HEAD 不同也 SHALL 停止并报告，由主 Agent 对新 HEAD 重新委派。除本 Change 的 `.quality.json` 外存在任何未提交改动（包括正式模型、Change 制品、实现或测试）时，报告委派错误，不返回意见。

Apply 中途提前部分审查的 `incremental` 委派 SHALL 指明需审查的目标并标明为提前部分审查。此时 Reviewer 以 `--early-partial` 运行该检查，接受 HEAD 为基线 `baseCommit` 的后代、且为基线 `branchName` 最新 commit 祖先的 detached 独立检出；不满足时报告委派错误。其他委派不带 `--early-partial`，只接受分支与目录均与基线一致的 checkout。Reviewer 审查指定目标及其影响的行为，以相同结构返回 `reviewKind` 为 `incremental` 的意见。启动目录与 `projectRoot` 一致、审查 checkout 干净、审查期间 HEAD 不变等其他输入规则同样适用。

`incremental` 委派 SHALL 指明审查对象：所选的累计 Opt 工作、所审修复对应的基线缺陷、失败 Review 后的修正，或提前部分审查所选的目标。主 Agent 用已有标识或简短行为描述区分同一 HEAD 上的不同对象；Reviewer 自行定位提交中的实现并追踪影响。审查失败 Review 后的修正时，主 Agent 续用给出该失败意见的 Reviewer，审查对象为所处理的 findings 及其所在 commit；Reviewer 重新读取该 commit 到 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆，确认每条 finding 已解决且修正未破坏受影响行为。定向委派缺少对象或所指不清时，报告委派错误，请主 Agent 澄清，暂不返回意见。

- **同一提交含两项基线缺陷的修复**
  - 同一 HEAD 修复 A、B 两项缺陷，主 Agent 仅指定 A 的修复作 incremental 审查
  - Reviewer 从该 HEAD 独立审查 A 的修复及其影响；只给出审查类别和质量维度而无法区分 A、B 时，请主 Agent 澄清

- **Windows 上的独立审查检出**
  - 在 Windows 上以 `git worktree add --detach` 建立提前部分审查检出
  - `projectRoot` 使用该检出在本平台上的原生绝对路径，`xirang workspace review-check` 以规范化路径比较启动目录与 `projectRoot`

- **委派时 checkout 不干净**
  - 实际 checkout 的 HEAD 与委派一致，但本 Change 的 `elements/` 下有未提交改动
  - Reviewer 报告委派错误并指出未提交路径，不运行 `xirang expected` 作为目标依据，也不返回 Review opinion

- **只有 Quality 记录未提交**
  - 上一轮意见写入后，`.quality.json` 是唯一未提交文件
  - Reviewer 正常审查

生成的输入检查只含以下 CLI 指令、增量对象定位与 `git diff <baseCommit> HEAD --name-only` 导航；不再交付检出资格脚本、路径比对或另一份 kind 检查。

Before changing directories or reading Review inputs, run `xirang workspace review-check "<changeName>" --kind <reviewKind> --project-root "<projectRoot>"` from the launch working directory. Add `--early-partial` only for an incremental assignment explicitly identified as early partial Review during Apply and naming the selected goals. Use the returned baseCommit and head, and bind your opinion to that head. Run it again before returning and require the same head. A failed check is a delegation error: report it to the main Agent and return no Review opinion.

### Section: 6 步验证协议

Reviewer SHALL 对 `full-change` 中每个 Delta Section、`incremental` 中受托对象（含提前部分审查所选目标）与受影响行为执行 Locate → Read → Analyze → Cite → Judge → Explain。`full-change` 的质量维度可分工，但每个受托维度均覆盖完整累计 Change。Reviewer SHALL 依累计差异、Semantic Model 关系、仓库搜索和 Section 关键词主动发现关联的实现与测试文件，在正面或负面判断前读取每个相关文件，包括未修改的调用方；不要求遍历全仓库所有文件。PASS 需要明确的可引用的最终状态证据；文件内容判断引用文件位置，缺失性判断引用搜索与空结果，不以 diff hunk 单独证明行为。

Reviewer SHALL 先依据当前契约、受审提交及行为证据独立检查，形成当前判断后再核对相关历史意见及对应提交。`Recurs:` 仅引用 Quality 已记录的 Review 意见。某条 finding 涉及的保证在此前意见中失守过时，SHALL 在该 finding 中加入 `Recurs: <此前 commit>`，并说明证据支持的原因：修正不完整、此前已可见的遗漏、后来引入的回归或需求变化；不以历史意见充当检查清单或当前证据。Reviewer SHALL 在判断证据前取得项目的证据与测试质量指导；在本角色上下文已加载且仍现行时复用。

### Section: 严重性阈值与证据标准

Reviewer SHALL 从受托范围内的目标 Contract 及其 Acceptance Cases 独立确定当前提交的承诺，不以上游列项为界。分别报告已观察到的违约与证据不足；不另行交付一份保证清单。

Reviewer SHALL 按证据与测试质量指导，以可观察行为与可信证据判断，而不以 Acceptance Case 与测试文件一一对应。要求的行为没有可信证据时报告 CRITICAL，意见为 FAIL；结果在显然的行为突变下仍不变的测试或检查不构成可信证据。仅缺少持久测试不构成 CRITICAL：行为已有可信证据且持久测试明显能防止回归时，在 `findings` 中报告 WARNING，允许意见为 PASS，并交主 Agent 和用户判断是否补测试。实现与目标行为矛盾、设计决定被违背或存在未由 goal、Delta Section、design 决定覆盖的 Change 行为改动时报告 CRITICAL。Reviewer SHALL 判断证据能否发现行为回归，而不以测试通过本身或目标复选框代替充分证据。证据类 finding SHALL 写明当前实现产生的结果、能穿过现有验证的合理回归，以及现有证据覆盖到哪一步。

Reviewer SHALL 先判定关键路径保证（承载 Change 所交付改进的保证），再判定边界情况。保证边界外的情况不作为阻塞问题；顺带注意到时至多在 `findings` 中报告 WARNING。Reviewer SHALL NOT 执行有副作用的真实操作，如写入真实账号、触发短信验证或弹出打扰用户的窗口；它审查 Apply 提供的证据，只重跑无副作用的检查。依赖外部系统的关键路径保证缺少真实环境证据时报告证据缺口，不以夹具结果代替。

措辞存在多种合理读法时，Reviewer SHALL 按明确承诺的读法判定，并把较宽读法以 QUESTION 报告；只有 QUESTION 时意见可为 PASS。明确承诺的情况缺少可信证据或被违反时仍为 CRITICAL，不得以 QUESTION 降级。保证边界按共享保证检查判定为开放式时，即使 Contract 或 design 决定明确承诺了该覆盖，Reviewer SHALL 以 QUESTION 提出有界读法并按其判定，不把有界读法之外的组合实例逐条报告为 CRITICAL；有界读法内的情况失守仍为 CRITICAL。

Reviewer SHALL 对受托范围内的每项保证执行与 Apply 相同的保证检查；某一情况失守不结束对该保证或其他保证的检查。发现失守时，Reviewer SHALL 先找出使其失守的机制，在报告前检查该保证的保证边界内同一机制可能到达的其他情况；每个机制报告一条 finding，列出确认失守的情况、检查后成立的情况与未能检查的覆盖部分，不在复现第一个实例后停止。所有失守或缺少证据的机制都须报告。Reviewer 不取得 Apply 的自查清单，独立列出各项情况。对已确认偏差，Reviewer SHALL 说明契约要求、实际行为及证据支持的根因；原因不明时区分已知与未知，故障成立不要求根因已证实。

- **同一机制的多个实例一次报告**
  - 导出只在 Candidate 页面按所选模型取数，Change 页面与深链恢复后的页面仍按正式模型导出
  - Reviewer 以一条 finding 列出这两种失守情况、检查后成立的 Formal 页面导出，以及未能检查的部分；不在本轮只报 Change 页面、留待下一轮再报深链

### Section: 三个验证维度

`xirang-reviewer` SHALL 依据受托工作检查 Completeness、Correctness、Coherence、Cleanliness 与最终项目状态对适用 Expected Semantic Model 语义的落实。`full-change` 检查所有目标级 goal 和 Required Correction；`incremental` 检查受托对象影响的目标、修正与语义；对象为失败 Review 后的修正时，确认每条所处理的 finding 已解决，修正代码及同一机制可达的其他代码没有类似问题，且修正未破坏受影响行为。仅有 tasks、没有 Delta Contracts 和 design 的 Change，完整 Review 检查目标完成情况并解释其他维度为何不适用。

Correctness SHALL 比较目标行为、边界和可观察结果与最终实现、测试及其他可信证据；一项测试可覆盖多个 Acceptance Case，明确归为一次性验证的证据仍有效。需要删除时搜索符号、路径及引用，以搜索命令和空结果支持不存在判断；发现残留为 CRITICAL。行为保持目标 SHALL 检查相关测试能否发现行为回归，并在需要替换旧形态时核对旧形态已消失；新旧实现违背目标而并存是 CRITICAL。Coherence SHALL 检查 `design.md` 的决策与实现一致。Cleanliness SHALL 依本次受托工作及其影响检查必要清理。对齐检查 SHALL 将最终项目状态与 Contracts、Declarations、Relationships、Metamodel、Views 中适用的 Expected Semantic Model 语义对照，不重做层级循环等确定性结构校验。

### Section: 结构化输出合约

有效审查 SHALL 返回一条符合生成的 Review opinion schema 的 JSON 对象，仅含 `reviewKind`、实际审查的 `commit`、`result`（`PASS` 或 `FAIL`）、`summary` 字符串和 `findings` 字符串数组；模型对齐结论使用自然语言字段，不新增 `xirangAlignment`、`evidenceFiles` 或 `reviewId`。生成的 Output Contract SHALL 使用已确认的字面指令 `Return one JSON object matching the generated Review opinion schema below. Bind the opinion to the commit actually inspected and report any changes observed during assessment.`，在 schema 后说明 `Use result=PASS only when evidence supports the assigned work; otherwise use FAIL and state concrete findings.`；不重复其他章节已有的只读、引用与编排规则。只有受托工作有充分证据才可 PASS；否则 FAIL 并说明具体问题。输入或审查快照失效时向主 Agent 报告错误，不伪造有效意见或写入 Quality。

每条 finding SHALL 以严重性和所违反的保证开头：`<严重性> [<Element identity> / <Section>: <具体保证>] — …`；保证来自 Change 的 `design.md` 决定时写作 `[design D<n>: <具体保证>]`。证据缺失或证据过弱的 finding 标注该证据应保护的保证。范围问题 SHALL 写作 `QUESTION [<Element identity> / <Section>: <原文摘录>] — …` 或 `QUESTION [design D<n>: <原文摘录>] — …`，写出各读法及按明确读法判定的结果。findings 以 CRITICAL、WARNING 或 QUESTION 开头。summary 不要求列出已检查的保证。

- **按保证标注**
  - 快照路径经过符号链接
  - finding 写作 `CRITICAL [candidate-commands / Business Logic: provenance never passes through a symlink] — …`

- **报告范围问题**
  - design D5 写“独立检出才可复现这组目标的自查依据”，未说明是否包含仓库本地 Git 属性覆盖
  - finding 写作 `QUESTION [design D5: 独立检出才可复现这组目标的自查依据] — 读法一：只含本组自查实际读取的已跟踪与未跟踪文件；读法二：还含仓库本地 Git 属性覆盖；按读法一已满足`，意见不因此 FAIL

### Section: 跨工具 skill 路径兼容

`xirang-reviewer` skill 文件 SHALL 通过 `path.join()` 构建安装路径，确保在 Windows、macOS 和 Linux 上的正确性。Skill 指令中引用的文件路径 SHALL 使用相对 POSIX 路径。

- **Windows 上安装 reviewer skill**

  - 在 Windows 上为 Claude Code 执行 setup
  - skill 文件 SHALL 写入到对应的 `agents` 或 `skills` 目录（路径使用 `path.join()` 构建）

### Section: 依据目标级任务与实际变更审查

Reviewer SHALL 依据经 `xirang expected` 读取的目标语义、目标级 `tasks.md`、实际 commit 差异和可复现行为证据判断 Change 的实现范围与完成度：先取改动索引，再按受托范围取得所需对象的期望内容；只有索引报告零条目时才可判定 Change 没有语义 Delta。Reviewer 不依赖旧式 `Files`、`Verifies:`、`Preserves:` 或 nested `Checks`。Reviewer SHALL 自主定位相关实现与测试；不得仅因某个实际变更文件未在任务中预列而判定越界或未完成。目标 checkbox 不替代行为证据，目标未达到时 SHALL 给出基于 Contract 和项目证据的 Required Correction。

- **实现文件未预列**
  - 某个实现文件未在目标级 tasks 中列出，但 commit 变更涉及该文件
  - Reviewer SHALL 对照 Change 目标、Contract 与证据判断是否相关，不因缺少旧式 Files 声明单独报错

- **目标尚未实现**
  - 任务 checkbox 已完成，但目标语义缺少可信实现或验证证据
  - Reviewer SHALL 判定未通过并指出目标与证据缺口
