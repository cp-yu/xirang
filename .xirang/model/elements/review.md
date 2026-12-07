---
entity: element-declaration
identity: review
kind: element
parent: quality
title: Review
definition: Review 是 Quality 中由 Reviewer 独立于实现过程与主 Agent 结论评估实现正确性的活动，独立承载基于证据的结论与修正意见。每条 Review opinion 绑定一个已提交的 Git commit；Review 不修改项目、不管理代码恢复，也不替主 Agent 决定优化价值或最终验证范围。
---

## Specification

### Section: 在每次 Apply 修改后执行

普通 Apply 完成所有目标与 Required Corrections 后 SHALL 在 Opt 前执行 `full-change` Review；被审查实现 SHALL 先提交为 Git commit 且本次所需测试已由主 Agent 运行通过。在此之前，主 Agent 可对建立或影响关键路径保证的一组已完成目标发起可选的提前部分审查，以 `incremental` 委派并写入 Quality；它不替代本 Section 规定的任何 Review。full-change Review 不通过时，主 Agent SHALL 处理修正、形成新的修正 commit，先对修正执行 `incremental` Review，通过后再执行新的 full-change Review，直到 full-change Review 通过；修正流程以通过的 full-change Review 收口。Opt 后累计保留且尚未审查的变更 SHALL 在 Seal 前通过 full-change 或 incremental Review，主 Agent 按累计影响选择范围，可累计多批后审查或提前审查，不能以低风险免审；完整 Review 漏掉的既有 Change 缺陷经修复后 SHALL 执行针对缺陷修复及其影响的 `incremental` Review。

### Section: 读取完整评估依据

Review SHALL 读取 Semantic Model、Change、当前项目状态与项目证据。

- **Reviewer 形成判断**

  - Review 获取输入
  - 四类依据共同支持结论

### Section: 评估目标实现质量

Review SHALL 在受托质量维度内评估完整性、正确性、一致性、项目约束和必要清理。`full-change` 覆盖完整累计 Change；`incremental` 覆盖委托中指定的改动及其受影响行为，指定对象为 Opt 后的累计改动、完整 Review 漏掉的原有 Change 缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的一组已完成目标。审查失败 Review 后的修正时，incremental Review 确认每条所处理的 finding 已解决，修正代码及同一机制可达的其他代码没有类似问题，且修正未破坏受影响行为。按维度分工时，每位 `full-change` Reviewer 在自己的维度内仍审查完整 Change；委派覆盖不到完整 Change 时交回主 Agent 重新委派，不产生 FAIL opinion。主 Agent收齐维度结论后合并为一条意见，失败或未解决的必需维度不得合并为 PASS。

Review SHALL 按 Apply 与 Reviewer 共用的保证检查标准，审查受托范围内的全部保证；发现某一情况失守，不结束对该保证或其他保证的检查，并按失守机制完整报告该机制在保证覆盖范围内影响的情况；所有失守或缺少证据的情况都须报告。

Review SHALL 在受托范围核实补丁是否只是掩盖失守；单次未复现不是修复证据。移除行为或替换已有实现时，独立检查旧职责是否仍被实现及用户数据的处置是否超出授权，即使专用旧入口没有进入 diff。

### Section: 先证据后结论

Review SHALL 只以充分且适用于受审 commit 的可信证据判定通过；完成声明、任务勾选或主 Agent 的判断都不构成证据。Review 先判定关键路径保证，再判定边界情况。

Reviewer 能自行取得的证据由其独立取得，包括重跑无副作用的检查；有副作用的真实操作（如写入真实账号、触发外部验证）不由 Review 执行，Review 审查 Apply 提供的绑定 commit 的证据。证据沿用早先 commit 取得的结果时，Review 自行核对该 commit 到受审 commit 的差异：差异触及证据覆盖的路径或沿用判断不成立时，按证据缺失处理。依赖外部系统的关键路径保证缺少真实环境证据时，Review 判为证据缺口，不以夹具结果代替。

- **只有完成声明**

  - 当前状态缺少覆盖目标行为的证据
  - Review 不推测通过

### Section: 输出 Required Corrections 或证据缺口

证据缺失、证据矛盾或实现不符合目标时，Review SHALL 输出 Required Corrections 或明确证据缺口。

- **发现阻塞问题**

  - 当前实现未满足门禁
  - 问题返回 Apply

每个问题 SHALL 标明所违反的保证，并报告有证据的原因；未确定根因不妨碍报告已证实的故障。

Contract 或 design 决定的措辞存在多种合理读法时，Review SHALL 按明确承诺的读法判定，并把较宽读法作为范围问题与阻塞问题分开报告；保证的覆盖范围无边界时，同样作为范围问题报告并按有界读法判定。范围问题本身不构成 Required Correction，由主 Agent 交用户裁定。

### Section: 通过状态具备 Checkpoint 资格

基线 Review 通过后，项目状态 SHALL 具备 baseline checkpoint 资格。优化中的 Review 通过仅满足其实际范围内的独立验证要求，最终 successful checkpoint 仍以主 Agent 确定的全部验证通过且证据当前为条件。

### Section: 结论绑定被评估状态

Review opinion SHALL 关联实际审查 checkout 的 HEAD Git commit、`reviewKind`、`result`、`summary` 与 `findings`。Reviewer 从不可变 `baseCommit` 与 HEAD 的提交树差异定位累计 Change。审查所在 checkout SHALL 在委派时干净：`git status --porcelain` 为空，唯一例外是实际 checkout 中本 Change 的 `.quality.json`；Reviewer 读取的实现、运行的测试与 `xirang expected` 投影因此都对应所审提交。主 Agent 在审查期间还要继续修改项目时（Apply 中的提前部分审查），SHALL 让 Reviewer 在以所审提交新建的独立 detached 检出中审查；其他 Review 在实际 checkout 中进行，一轮全部意见返回前不修改该 checkout。送审前主 Agent SHALL 先提交被审工作及 Apply 准备时纳入基线的文件；仍有不属于本 Change 的未提交改动时停止并询问用户如何处理，不改用 detached 检出代替。主 Agent 记录意见前 SHALL 复核审查 checkout 的 HEAD 未变且仍然干净，否则该意见无效，须对干净状态重新审查。HEAD 在审查期间变化时停止并报告主 Agent，不返回意见；后续实现改变不得重绑旧意见。提前部分审查可在固定于本 Change 分支某一提交上的独立检出中进行，其 `incremental` 意见写入 Quality，但不满足 Opt 门禁或 Seal 的完整审查门禁。只有通过的 `full-change` Review 才允许进入 Opt 或满足 Seal 的完整审查门禁。

- **审查期间修改了 Delta**
  - 主 Agent 委派 full-change Review 后、意见返回前，在实际 checkout 中修改了本 Change 的 Delta 文件而未提交
  - 记录前复核发现 checkout 不干净，该意见不写入 Quality；主 Agent 处理改动后对干净状态重新委派

- **送审前出现无关改动**
  - 实现已提交，实际 checkout 中出现一个不属于本 Change、也未在准备时纳入基线的未提交文件
  - 主 Agent 不委派 Review，停止并询问用户如何处理该文件

### Section: 修改后重新 Review

失败的 full-change Review 修正 SHALL 形成不同 Git commit，先通过针对修正的 incremental Review，再通过新的 full-change Review；incremental Review 失败时继续修正并再次接受 incremental Review。Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

已确认的基线缺陷修复 SHALL 接受针对该修复及其影响的 incremental Review。incremental 意见只证明委托中指定的对象及其影响。Seal 前，写入顺序中最新一条 Review（不含 clarification）SHALL 为 PASS：较早的 incremental FAIL 由其后通过的 full-change Review 覆盖，full-change PASS 之后的 incremental FAIL 在出现新的 PASS 前阻塞 Seal。主 Agent SHALL 以覆盖该失败对象的 Review 解决 FAIL，不以针对其他对象的 incremental PASS 代替。后续意见绑定真实受审 commit。

### Section: 独立于实现结论评估

Review SHALL 由 Reviewer 独立执行，不依赖实现对话的结论或主 Agent 的判断。full-change Review 失败后对修正的 incremental Review 续用给出该失败意见的 Reviewer（每个失败维度各一），在其原上下文中进行；该 Reviewer SHALL 重新读取失败意见所审 commit 到当前 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆。其他 Review 由新的 Reviewer 执行；修正后的 full-change Review SHALL 由新的 Reviewer 执行，不续用此前的 Reviewer。

Review SHALL 独立判断当前受审状态。判断同一承诺是否再次失守时，以有关提交和当时契约为据，不将后来引入的回归误报为前轮遗漏。
