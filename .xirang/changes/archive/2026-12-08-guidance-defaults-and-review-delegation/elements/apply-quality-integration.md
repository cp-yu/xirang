---
entity: element-declaration
identity: apply-quality-integration
kind: capability-specification
parent: apply
title: Apply Quality Integration
definition: Apply Quality Integration 是 Apply 编排实现质量确认的能力，从已提交实现的独立审查，到修正、受托优化、验证恢复和 Seal 交接。它负责将实际受审状态与有效意见对应起来，不替代独立评估或用户的范围裁决。
---

## MODIFIED Sections

### Section: Business Logic

**基线审查。** 每次必要 Review 前，主 Agent SHALL 完成送审前的保证自查并在对话中展示清单，提交实现并确认所需测试已通过。委派 Reviewer 时只按其制品 description 所列字段，其中以“文件路径 + commit”指明 Reviewer 无法自行复现的绑定 commit 证据，不传递自查清单或主 Agent 对该证据的结论；这类证据存放在 Git 之外，不写入 Change 目录或 Quality 记录。同一提交的必需维度均已取得有效意见：主 Agent 按 Quality CLI 提供的 schema 合并 findings 和简明摘要，通过 `xirang quality review` 只记录一条包含 `reviewKind`、`commit`、`result`、`summary`、`findings` 的 v5 full-change opinion。仅当全部通过才记 PASS，否则记 FAIL。

**范围问题。** Reviewer 对存在多种合理读法的措辞以 QUESTION 报告；只有 QUESTION 的意见可以 PASS。主 Agent SHALL 在修正、Opt 或 Seal 前把一轮意见的全部 QUESTION 一次交用户裁定，说明各读法、后果与推荐，不自行定夺；提前部分审查的意见同样适用。恢复时若上下文中没有完整的正式意见，主 Agent 从 Quality 历史取回 findings，与既有裁定和当前修订证据核对；不得用 PASS 或刷新意见替代裁定。裁定写进规范原文：本 Change 的 Delta Section 或 design 决定直接改写，未修改的现有 Contract Section 作为 MODIFIED 加入 Delta。同轮裁定一次修订，不逐条改写和重新提交覆盖；以合并后的改动判定是否适用定点修订。改动局限于点名 Section 时，主 Agent 以 Propose 职责完成定点修订后继续 Apply，用户的裁定即授权本次修订与继续实施；否则转入正常 Propose 属于阶段转变，先取得用户同意。采用较宽读法时，新增承诺情况按 Required Corrections 修正并重新审查；采用 Reviewer 已据以判定的较窄读法且只改写措辞时，不强制重新 Review，一致性核对若改变验收结果、验证方向或其他承诺，不能采用措辞澄清路径，首次 Opt 前须对修订提交取得 full-change PASS。

**提前部分审查。** 提前部分审查是可选的，只在以下三点同时成立时由主 Agent 发起：一组已完成并提交的目标建立或影响关键路径保证（`design.md` Decisions 写明者为准，否则按 common 的 Key path 定义）；这组目标的行为不依赖其余目标即可在该提交上验证；仍有大量目标未完成，尤其是将复用同一机制的目标。仅属风险高、但不在关键路径上的保证不单独触发提前部分审查；只剩最后一部分工作时直接进入 full-change Review。发起前先完成这组目标的保证自查；随后以 `git worktree add --detach` 在该提交上建立独立检出，委派 Reviewer 以 `reviewKind=incremental` 审查指定目标及其影响的行为并标明为提前部分审查，主 Agent 在原 checkout 继续其余目标。有效意见由主 Agent 通过 `xirang quality review` 以 `incremental` 记录在实际受审提交上；它不满足 Opt 门禁或 Seal 的完整审查门禁，较早的 FAIL 由其后通过的 full-change Review 覆盖。记录会修改 Git 跟踪的 Quality JSON；下一次提前部分审查的受审提交 SHALL 包含该更新，否则派发前两处检出的正式意见历史不一致，此次审查延后。full-change Review 已派发后才返回的提前部分审查意见不记录。意见返回后删除该检出；若委派结束且没有有效意见，主 Agent 在重试不再需要该检出时删除它。后续 Reviewer 可对已记录的提前部分审查意见标注 `Recurs:`。提前部分审查发现的问题在实施循环内核实、修正并重新验证，修正后可再发起，但不强制；全部目标完成后的 full-change Review 照常必需。不设目标数量阈值。

**受托优化。** 主 Agent 在实际首次 Opt 基线提交上取得 full-change PASS 后，或按下述措辞澄清写入有效 clarification 后，默认先委托干净上下文的 Optimizer 只读 inspection，无需预先指定改法。主 Agent 根据目标、约束、证据、预期收益、成本和风险决定授权一组改进或说明停止理由。Optimizer 只在 implementation 委托范围内修改、验证和报告；缺少当前行为的证据时先按证据与测试质量指导建立证据再修改，结果由主 Agent 核验并提交。每批交付后按实际进展与价值选择继续当前委托、启动新上下文检查或停止，不要求逐方向重启、每次编辑都提交、固定轮数或逐方向台账。

**措辞澄清。** 若 full-change Review 对 A 为 PASS 并含 QUESTION，用户裁定采用 Reviewer 已据以判定的读法，B 相对 A 只澄清相应 Change 制品措辞并更新必要的 Record/coverage，不改变实现、测试、验证方向或其他语义承诺，没有未裁定 QUESTION 或其他尚待满足的 Review 义务，且尚未记录 Opt 处置，则主 Agent 在制品校验和覆盖完成后将该批改动提交为 B，核实 B 的差异与当前验证证据，再通过 `xirang quality review` 写入 `basedOn` 为 A 的 clarification，不因 B 本身重新 Review。此后按普通流程以 B 为首次 Opt 基线默认 inspection；决定不运行 Opt 时如实记录 `not_performed` 及理由，Seal 绑定 B 依据该 clarification。CLI 只确定性保证 A 到 B 的差异限于本 Change 目录及绑定当前 Change 的正式 Record 新增或更新；是否只改措辞由主 Agent 判断。B 改变了实现、测试、验证方向、验收结果或其他承诺时 SHALL NOT 写入 clarification，而须对 B 取得 full-change PASS 后以 B 为普通首次 Opt 基线。已运行的 Opt 不得记为未运行。恢复时以 Quality 中已记录的 clarification 与 Git 中的 B 为准；尚未写入时重新核实 B 后再写入；不能确定核验对象时不改绑 A，回到验证或审查门禁。

**交付与 Seal。** 实际运行的检查或实施均以 delivered 记录真实 opinion 和 `baseCommit`、`resultCommit`；`not_performed` 仅指确实没有运行，并附理由。无值得实施的机会和发现机会但决定不实施分别报告。没有保留改动时复用原提交，不造空提交；相同 commit 仅表示交付状态不变，不证明过程只读。不同提交产生后续审查义务，不以内容等价豁免。Seal 前所有尚未独立审查的累计保留改动须通过 full-change 或 incremental Review；按累计影响选择范围，允许多批一起审或提前审，风险不免审。后续改动须重新审查，无改动交付不新增、也不抹除既有义务。基线漏掉的本 Change 缺陷修复须形成新提交并接受针对修复及影响的 incremental Review。

**恢复与证据。** Apply 读取现有 Quality JSON 的 Review、clarification、Opt 处置及意见、Seal 和具体诊断判断下一步。共享优化指导要求修改前保有可恢复基线，按需保存中间提交；最终 successful checkpoint 仅在主 Agent 所需验证通过后成立。Reviewer 不写项目、不创建或恢复 checkpoint。恢复以 Git 中可复现的代码、提交和测试/检查结果为据，当前与历史记录保持可用。Quality JSON 仅存 Review/Opt 意见、clarification、Opt 处置和 Seal，不存测试输出、manifest 或恢复快照；CLI 不运行测试、不比较工作区。CLI 的 commit 关联、JSON 原子 CAS 与门禁有持久测试保护；路径使用 Node.js path API，覆盖 Windows 与 POSIX。
