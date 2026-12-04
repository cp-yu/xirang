---
operation: MODIFIED
entity: element-declaration
identity: review
kind: element
parent: quality
title: Review
definition: Review 是 Quality 中由 Reviewer 独立于实现过程与主 Agent 结论评估实现正确性的活动，独立承载基于证据的结论与修正意见。每条 Review opinion 绑定一个已提交的 Git commit；Review 不修改项目、不管理代码恢复，也不替主 Agent 决定优化价值或最终验证范围。
---

## MODIFIED Sections

### Section: 在每次 Apply 修改后执行

普通 Apply 完成所有目标与 Required Corrections 后 SHALL 在 Opt 前执行 `full-change` Review；被审查实现 SHALL 先提交为 Git commit 且本次所需测试已由主 Agent 运行通过。在此之前，主 Agent 可对一组已完成目标发起可选的 `partial` 提前审查；partial 意见只作提示，不替代本 Section 规定的任何 Review。full-change Review 不通过时，主 Agent SHALL 处理修正、形成新的修正 commit，先对修正执行 `incremental` Review，通过后再执行新的 full-change Review，直到 full-change Review 通过；修正流程以通过的 full-change Review 收口。Opt 后累计保留且尚未审查的变更 SHALL 在 Seal 前通过 full-change 或 incremental Review，主 Agent 按累计影响选择范围，可累计多批后审查或提前审查，不能以低风险免审；完整 Review 漏掉的既有 Change 缺陷经修复后 SHALL 执行针对缺陷修复及其影响的 `incremental` Review。

### Section: 评估目标实现质量

Review SHALL 在受托质量维度内评估完整性、正确性、一致性、项目约束和必要清理。`full-change` 覆盖完整累计 Change；`incremental` 覆盖委托中指定的改动及其受影响行为，指定对象为 Opt 后的累计改动、完整 Review 漏掉的原有 Change 缺陷的修复，或失败 Review 后的修正；`partial` 覆盖主 Agent 指定的一组目标及其影响的行为。审查失败 Review 后的修正时，incremental Review 确认每条所处理的 finding 已解决，修正代码及同一机制可达的其他代码没有类似问题，且修正未破坏受影响行为。按维度分工时，每位 `full-change` Reviewer 在自己的维度内仍审查完整 Change；委派覆盖不到完整 Change 时交回主 Agent 重新委派，不产生 FAIL opinion。主 Agent收齐维度结论后合并为一条意见，失败或未解决的必需维度不得合并为 PASS。

Review SHALL 按 Apply 与 Reviewer 共用的保证检查标准，审查受托范围内的全部保证；发现某一情况失守，不结束对该保证或其他保证的检查，并按失守机制完整报告该机制在保证覆盖范围内影响的情况；所有失守或缺少证据的情况都须报告。

Review SHALL 在受托范围核实补丁是否只是掩盖失守；单次未复现不是修复证据。移除行为或替换已有实现时，独立检查旧职责是否仍被实现及用户数据的处置是否超出授权，即使专用旧入口没有进入 diff。

### Section: 先证据后结论

Review SHALL 只以充分且适用于受审 commit 的可信证据判定通过；完成声明、任务勾选或主 Agent 的判断都不构成证据。Review 先判定关键路径保证，再判定边界情况。

Reviewer 能自行取得的证据由其独立取得，包括重跑无副作用的检查；有副作用的真实操作（如写入真实账号、触发外部验证）不由 Review 执行，Review 审查 Apply 提供的绑定 commit 的证据。证据沿用早先 commit 取得的结果时，Review 自行核对该 commit 到受审 commit 的差异：差异触及证据覆盖的路径或沿用判断不成立时，按证据缺失处理。依赖外部系统的关键路径保证缺少真实环境证据时，Review 判为证据缺口，不以夹具结果代替。

- **只有完成声明**

  - 当前状态缺少覆盖目标行为的证据
  - Review 不推测通过

### Section: 修改后重新 Review

失败的 full-change Review 修正 SHALL 形成不同 Git commit，先通过针对修正的 incremental Review，再通过新的 full-change Review；incremental Review 失败时继续修正并再次接受 incremental Review。Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

已确认的基线缺陷修复 SHALL 接受针对该修复及其影响的 incremental Review。incremental 意见只证明委托中指定的对象及其影响。任何类别未解决的 FAIL 不能被其他类别意见掩盖，后续意见绑定真实受审 commit。

## REMOVED Sections

### Section: 在 Clean Context 中独立评估

## ADDED Sections

### Section: 独立于实现结论评估

Review SHALL 由 Reviewer 独立执行，不依赖实现对话的结论或主 Agent 的判断。full-change Review 失败后对修正的 incremental Review 续用给出该失败意见的 Reviewer（每个失败维度各一），在其原上下文中进行；该 Reviewer SHALL 重新读取失败意见所审 commit 到当前 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆。其他 Review 由新的 Reviewer 执行；修正后的 full-change Review SHALL 由新的 Reviewer 执行，不续用此前的 Reviewer。

Review SHALL 独立判断当前受审状态。判断同一承诺是否再次失守时，以有关提交和当时契约为据，不将后来引入的回归误报为前轮遗漏。
