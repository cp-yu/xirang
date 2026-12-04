---
entity: element-declaration
identity: quality
kind: element
parent: change-implementation
title: Quality
definition: Quality 是 Change Implementation 中以 commit 绑定的 Review、Opt 交付与 Seal 声明协调实现判断并控制进入 Closure 的阶段。它承载独立基线审查、默认独立机会检查、授权改进及保留改动的累计独立审查；主 Agent 负责投入和声明，Reviewer 独立判断，CLI 校验意见顺序与提交关联。它不负责代码恢复或工作区新鲜度判定。
---

## MODIFIED Sections

### Section: Review 通过后建立 Baseline

Quality SHALL 在 Opt 或 Seal 前要求至少一条通过的 `full-change` Review。Review opinion 绑定已提交且在审查期间 HEAD 不变的 Git commit；完整 Review 失败后的修正形成不同 Git commit，先通过针对修正的 `incremental` Review，再取得新的通过的 full-change Review。通过的完整 Review 是后续 Opt 的基线，不证明 Opt 以后的改动经过独立审查；纯措辞裁定按 `apply-quality-integration` 写入 clarification 时，首次 Opt 基线移到其澄清提交，clarification 不构成独立审查；Quality 不为 commit 保存代码恢复状态。

### Section: 仅以最新成功状态完成

优化前实现 SHALL 通过独立 full-change Review。Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

协调者根据累计改动、行为保持依据与覆盖确定适用测试和范围并说明理由，Opt 自测不替代独立 Review；已确认的当前 Change 基线缺陷须修复并通过针对修复及影响的 incremental Review。只有所需验证全部通过、证据适用、交付完整且无未解决正确性或恢复问题，才可保存最终 successful checkpoint 并完成。

### Section: 收口后确认可进入 Change Closure

Quality SHALL 仅在基线 Review 与适用的累计独立 Review 均已通过、Seal 前已有真实 Opt 处置、且主 Agent 已记录有效 Seal 声明时认定 Quality 完成并取得默认交付归档的质量资格；quick 的豁免与放弃留档不表示 Quality 完成。已执行 Opt 的处置 SHALL 包含 opinion 及 `baseCommit`、`resultCommit`；未执行 Opt 的处置 SHALL 包含简短理由。Seal 声明 SHALL 绑定一个 Git commit，并由主 Agent 声明该版本可运行且预期通过适用测试。CLI 不执行测试、不保存测试输出、不要求工作区 clean、不要求 Seal commit 等于 HEAD 或工作区内容，也不要求在 Seal 或 Archive 前单独提交 Quality JSON。Archive 的 Quality 门禁只确认 Seal commit 对象仍存在。

存在变更 Opt 时，CLI SHALL 要求其后的 full-change 或 incremental PASS，受审 commit 等于最后一次变更 Opt 的结果或为其 Git 后继，Seal 绑定该受审 commit。只读交付不能抹去此前义务，其他类别 PASS 不能掩盖未解决 FAIL。

纯措辞裁定按 `apply-quality-integration` 写入 clarification 时，原 full-change PASS 仍关联 A，clarification 关联 A 与其澄清提交 B；clarification 不能满足任何 Review 门禁或 Opt 后补审，未完成的其他 Review 义务不得跳过。

### Section: 按阶段与证据缺口推进

通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。若 Apply 对 A 的 PASS+QUESTION 裁定按 `apply-quality-integration` 写入 clarification，默认 inspection 以其澄清提交 B 为基线。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

Review findings、WARNING、QUESTION 和 Required Corrections SHALL 由协调者处理，Quality 不自动修改 tasks.md。QUESTION SHALL 在修正、Opt 或 Seal 前交用户裁定。连续两轮失败 Review（不区分 full-change 与 incremental）的阻塞发现全部涉及关键路径保证以外的情况时，协调者 SHALL 停止自行修正，在一次交接中连同未裁定的 QUESTION，把缩小保证、更换方案与继续投入三个选项及推荐交用户裁定，用户裁定后才恢复修正。已确认的基线缺陷修复必须经针对修复及影响的 incremental Review；没有有效 Seal 不得执行默认交付归档；quick 与放弃不代表 Quality 完成。
