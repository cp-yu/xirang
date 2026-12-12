---
entity: element-declaration
identity: apply
kind: element
parent: change-implementation
title: "Apply"
definition: "Apply 是 Change Implementation 中落实 Change 项目改动的活动，独立承载按 Expected Semantic Model、Change Plan 与当前状态实施普通项目工作及处理相应修正。存在 tasks.md 时按执行与验证安排推进，并将结果交给 Verify；优化阶段集成受托 Opt 的实施与主 Agent 的最终验证编排，不承担逐方向选择协议或模型同步归档。"
---

## ADDED Sections

### Section: 实施中的设计反馈与恢复

Apply SHALL 在首次或恢复实施前核对整个 Change 的语义就绪状态。未解决的目标决策、实际模型冲突和缺失的必要制品阻塞实施。只允许操作已授权的目标。不得在其他目标仍待设计时先实现局部。无需为发现 Record 或 Delta 修改另设检测、指纹或 Git 门禁。

从准备、实施、实验到修正与质量验证，Apply 均可直接请求用户裁决已明确的选项。需要设计探索时转 Explore。Apply 取得的裁决由 Propose 记录，Change 的设计修订统一交 Propose。设计修改须先获用户批准，明确批准的同一修改不重问。目标就绪后在原授权范围内恢复。依据当前目标重新判断受影响的目标、实现、验证证据和审查结论，证据已失效的完成项重新处理，保留仍然适用的进度。

### Section: Key Acceptance Cases

Apply SHALL 在设计修订和恢复时遵守授权边界并复核实际影响。

#### Acceptance Case: 已授权的两个候选样本

用户已批准 G1、G3 的设计调整，要求“全程留在当前分支，不重开设计讨论、不动 G2，只跑已授权的两个候选样本。” Propose 同步裁决并完成校验，整个 Change 就绪后直接继续 Apply。不要求再回复“局部 Propose 后继续 Apply”。G1 旧证据与新目标不符时重新核实，G2 未受影响的进度保留。不能在授权内证明的结果如实报告缺口。

#### Acceptance Case: 实验改变方案

无头登录实验失败，需要重新设计时告知并返回 Explore。实验成功本身不允许修改设计。用户批准方案后由 Propose 修订，实施授权未变时返回 Apply。

#### Acceptance Case: 暂停后发现矛盾

恢复时已知用户确认的条件与现有目标不一致。暂停实施，已确定的修改交 Propose，需要探索的疑问先交 Explore。只有目标一致且整体就绪才继续。

## MODIFIED Sections

### Section: 处理 Required Corrections

收到任一 Review 意见时，Apply SHALL 先把该轮全部未裁定的范围问题（QUESTION）一次交用户裁定，说明各读法、后果与推荐，不自行定夺；把任一 Review 发现或 QUESTION 交用户时，所给上下文包含关键路径保证当前是否成立，以及该问题涉及关键路径保证、本 Change 的其他保证，还是本 Change 不承诺的行为（如其未处理的既有问题）；恢复时若当前上下文不含完整意见，则从 Quality 历史还原其 findings，结合已确认裁定和修订结果核对，未完成前不开始修正、Opt 或 Seal；同轮裁定交由 Propose 统一记录并按需修订 Change，采用较宽读法时新增的承诺情况并入 Required Corrections。

收到 Required Corrections 时，Apply SHALL 把 findings 当作证据而非处方：对每条 finding 写出受影响的用户可观察结果，在该保证的保证边界内找出其他条件成立时单独出错仍导致错误结果的条件，以这些反例核对送审前的保证清单与现有证据，再确定修正范围；并说明该保证为何没守住：清单未列出该情况、列出的证据没有测出、后来的改动破坏了它、需求本身变化，或该保证的保证边界为开放式；属于开放式保证边界时，先按共享保证检查把范围问题连同有界读法交用户裁定，再确定修正。与 finding 归因不同时，须证明新的归因能解释原故障。修正范围由契约和已证实的原因界定，而非以 findings 清单为限。完成修正后，对修正影响的每项保证重新自查并形成新提交。full-change Review 失败后的修正 SHALL 先由给出该失败意见的 Reviewer（每个失败维度各一）针对修正做 incremental Review，通过后再由新的 Reviewer 做 full-change Review；incremental Review 失败时修正后再次交同一 Reviewer。同一保证再次失守时按恢复纪律处理；仅需裁决意图或范围时才交回用户。目标和修正进度由主 Agent 按需更新，Reviewer 与 Quality CLI 不自动修改任务文件。Opt 引入的问题按证据修正或撤销；基线漏掉的本 Change 缺陷经修复后须经针对修复及其影响的独立 incremental Review。

- **交用户的 Review 问题说明所处位置**
  - 关键路径保证已在此前回复中告知全部成立且之后未变；Review 发现配置文件为项目内符号链接时 setup 判定失败，该行为不属于本 Change 的承诺
  - Apply 提问时说明该问题属于本 Change 不承诺的既有行为，并给出 Reviewer 观察到的触发场景；不重复关键路径状态

## REMOVED Sections

### Section: 进入前确认绑定记录已落实
