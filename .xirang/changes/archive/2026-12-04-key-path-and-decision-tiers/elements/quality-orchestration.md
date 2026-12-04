---
entity: element-declaration
identity: quality-orchestration
kind: element
parent: quality
title: Quality Orchestration
definition: Quality Orchestration 是 Quality 的 Review、Opt 检查与授权实施及 Seal 提示协议，独立承载协调者的范围、等待、后续投入、Git 恢复、提交与最终声明编排。它区分实现、独立审查和确定性记录责任，供 Apply 与 Archive 共用；不替 Reviewer 作结论，不让 CLI 自主选择优化工作。
---

## MODIFIED Sections

### Section: 显式 subagent delegation 指令

主 Agent SHALL 给 Reviewer 提供 `changeName`、实际 checkout 的绝对 `projectRoot`、`reviewKind`，并以自然语言指定必要的质量维度或受影响行为；不传 `reviewId`、单独的 `changeDir` 或目标 commit。`incremental` 委派 SHALL 写明审查对象：Opt 后的累计工作、基线缺陷的修复，或失败 Review 后的修正。主 Agent SHALL 指明 Reviewer 无法自行复现的绑定 commit 证据的存放位置及其 commit，不附带主 Agent 对该证据的结论。可并行委派多个维度，但同轮委派 SHALL 分工不冲突、每个 `full-change` 维度覆盖整个累计 Change；收齐有效结果后由主 Agent 合并为一条 Review opinion，保留重要结论与修正，任一必需维度失败或未解决时不能 PASS。Pi Reviewer 在后台运行以获取环境扩展工具，主 Agent 等待完整结果；错误委派或 HEAD 变化交回重新委派，不写 FAIL opinion。Opt 委派仍由其原有范围与 `baseCommit`/`resultCommit` 交付规则约束。

### Section: Git recovery 与 Seal 顺序

通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

失败 Review 的修正 SHALL 形成新 Git commit，并按修正审查流程复审；基线缺陷修复必须经针对修复及影响的 incremental Review。通常 Seal 绑定符合意见顺序及提交关联的受审 commit。纯措辞裁定满足 `apply-quality-integration` 定义的条件时，协调 Agent 提交 B 并写入 `basedOn` 为 A 的 clarification，再以 B 为首次 Opt 基线默认 inspection；原 full-change PASS 仍绑定 A，clarification 不计作独立审查。恢复或直接进入 Opt、Seal 时，以已记录的 clarification 与 Git 中的 B 及当前证据为据，不以理由文字或受审 A 替代；无法确定 B 或证据不适用时返回核验或审查，不写 Seal。CLI 不比较 HEAD/工作区或执行测试，Archive 只检查有效记录的 Seal commit 存在。

## ADDED Sections

### Section: 失败 full-change Review 后的修正审查

full-change Review 失败、修正已提交且所需测试已运行后，主 Agent SHALL 先取得针对修正的 incremental Review，再取得 full-change Review：

1. 续用给出失败意见的 Reviewer（每个失败维度各一）做 incremental Review，不新建 Reviewer。续用消息给出 `reviewKind` `incremental`、所处理的 findings 与该 Review 所审的 commit，并要求 Reviewer 重新读取该 commit 到 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆。该 Review 确认每条 finding 已解决，修正代码及同一机制可达的其他代码没有类似问题，且修正未破坏受影响行为。
2. 合并后的意见以 `incremental` 记录在实际受审 commit 上。意见为 FAIL 时，修正后再次续用同一 Reviewer。
3. incremental Review 通过后，委派新的 Reviewer 做 full-change Review，SHALL NOT 续用此前的 Reviewer。Seal 仍要求最新 full-change Review 通过。
4. 该 full-change Review 失败时，从第 1 步重复；每次修正前先执行边界发现的收敛检查。

### Section: 边界发现的收敛检查

连续两轮失败 Review（不区分 full-change 与 incremental）的阻塞发现全部涉及关键路径保证以外的情况时，主 Agent SHALL 停止自行修正，在一次交接中连同未裁定的 QUESTION，把缩小保证、更换方案与继续投入三个选项及推荐交用户裁定，用户裁定后才恢复修正。该检查按阻塞发现的类型触发，不按失败次数触发。
