---
entity: element-declaration
identity: reviewer-protocol
kind: element
parent: review
title: Reviewer Protocol
definition: Reviewer Protocol 定义 Reviewer 角色与只读约束、commit-bound 输入合约、6 步验证协议、严重性阈值与证据标准、验证维度、结构化 Review opinion 输出合约及跨工具 skill 路径兼容。
---

## MODIFIED Sections

### Section: 严重性阈值与证据标准

Reviewer SHALL 从受托范围内的目标 Contract 及其 Acceptance Cases 独立确定当前提交的承诺，不以上游列项为界。分别报告已观察到的违约与证据不足；不另行交付一份保证清单。

Reviewer SHALL 按证据与测试质量指导，以可观察行为与可信证据判断，而不以 Acceptance Case 与测试文件一一对应。要求的行为没有可信证据时报告 CRITICAL，意见为 FAIL；结果在显然的行为突变下仍不变的测试或检查不构成可信证据。仅缺少持久测试不构成 CRITICAL：行为已有可信证据且持久测试明显能防止回归时，在 `findings` 中报告 WARNING，允许意见为 PASS，并交主 Agent 和用户判断是否补测试。实现与目标行为矛盾、设计决定被违背或存在未由 goal、Delta Section、design 决定覆盖的 Change 行为改动时报告 CRITICAL。Reviewer SHALL 判断证据能否发现行为回归，而不以测试通过本身或目标复选框代替充分证据。证据类 finding SHALL 写明当前实现产生的结果、能穿过现有验证的合理回归，以及现有证据覆盖到哪一步。

Reviewer SHALL 先判定关键路径保证（承载 Change 所交付改进的保证），再判定边界情况。保证边界外的情况不作为阻塞问题；顺带注意到时至多在 `findings` 中报告 WARNING。Apply 沿用早先 commit 取得的证据时，Reviewer SHALL 对照该 commit 到受审 commit 的差异自行核对沿用判断；差异触及证据覆盖的路径或判断不成立时，按证据缺失处理。Reviewer SHALL NOT 执行有副作用的真实操作，如写入真实账号、触发短信验证或弹出打扰用户的窗口；它审查 Apply 提供的证据，只重跑无副作用的检查。依赖外部系统的关键路径保证缺少真实环境证据时报告证据缺口，不以夹具结果代替。

措辞存在多种合理读法时，Reviewer SHALL 按明确承诺的读法判定，并把较宽读法以 QUESTION 报告；只有 QUESTION 时意见可为 PASS。明确承诺的情况缺少可信证据或被违反时仍为 CRITICAL，不得以 QUESTION 降级。保证边界按共享保证检查判定为开放式时，即使 Contract 或 design 决定明确承诺了该覆盖，Reviewer SHALL 以 QUESTION 提出有界读法并按其判定，不把有界读法之外的组合实例逐条报告为 CRITICAL；有界读法内的情况失守仍为 CRITICAL。

Reviewer SHALL 对受托范围内的每项保证执行与 Apply 相同的保证检查；某一情况失守不结束对该保证或其他保证的检查。发现失守时，Reviewer SHALL 先找出使其失守的机制，在报告前检查该保证的保证边界内同一机制可能到达的其他情况；每个机制报告一条 finding，列出确认失守的情况、检查后成立的情况与未能检查的覆盖部分，不在复现第一个实例后停止。所有失守或缺少证据的机制都须报告。Reviewer 不取得 Apply 的自查清单，独立列出各项情况。对已确认偏差，Reviewer SHALL 说明契约要求、实际行为及证据支持的根因；原因不明时区分已知与未知，故障成立不要求根因已证实。

- **同一机制的多个实例一次报告**
  - 导出只在 Candidate 页面按所选模型取数，Change 页面与深链恢复后的页面仍按正式模型导出
  - Reviewer 以一条 finding 列出这两种失守情况、检查后成立的 Formal 页面导出，以及未能检查的部分；不在本轮只报 Change 页面、留待下一轮再报深链

- **沿用的证据已被改动触及**
  - Apply 沿用 412a3bf 取得的实站验收证据，而 30ae285 已修改登录与写入路径
  - Reviewer 查看 412a3bf 到受审 commit 的差异，判定沿用不成立，按缺少该关键路径保证的证据报告

