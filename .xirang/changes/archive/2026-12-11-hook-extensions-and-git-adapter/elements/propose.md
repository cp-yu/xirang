---
entity: element-declaration
identity: propose
kind: element
parent: intent-first-path
title: Propose
definition: Propose 是 Intent-first Path 的收成阶段。它承接 Explore 形成的 Design Summary，以及存在时的已确认设计记录，按 Design Record 的写作规则将规范性确认内容（含用户确认的例子、数值、时序与例外）编译为完整 Semantic Delta，并以 Change Plan 解释意图、决策与实现路径。它在开始处理目标 Change 时绑定适用记录，每次更新 Change 后完成记录到目标语义的原子细节覆盖检查并经 CLI 记录，并完成目标语义到任务的覆盖复核与必要审查，使 Change 可进入实现；它不实现项目、不更新正式模型，也不关闭 Change。
---

## MODIFIED Sections

### Section: Apply 中的定点修订

用户在 Apply 中要求或裁定的设计修改局限于其点名的 Section、无需新增 Element、改结构或新增目标时，Agent SHALL 以 Propose 职责完成定点修订，而不执行整份 Change 的形成流程与收尾门禁：读取 `propose.before`，合法空点无附加要求，不读取 `propose.self-review.before` 或 `propose.after`；只改写受影响措辞，未修改的现有 Contract Section 作为 MODIFIED 加入 Delta 并列入 proposal Behavior Source；核对同一 Element 的相关 Section、验收案例与引用该 Section 的 tasks 验证方向；运行 Change 校验；对绑定记录增量重新保存覆盖；只向用户报告本次改动，随后回到 Apply。修改 Change 制品前，Agent SHALL 先呈现简短设计变更摘要（改了什么、影响哪些 Section 或决策）并等待用户确认，该确认即授权本次修订与继续实施；用户对 Agent 已呈现读法（如 Review QUESTION）作出的裁定已授权相应修订，不再追问。同轮的裁定按合并后的范围一次修订、校验并重存覆盖；不能拆分裁定，以规避正常 Propose。定点修订只在 Apply 中触发；Propose 阶段内对已就绪 Change 的局部修订沿用局部修订后复查受影响机制的规则。核对发现冲突超出该 Element，或裁定需要新增 Element、改结构或新增目标时，告知用户并经用户同意后，对受影响部分转入正常 Propose。

- **局部裁定**
  - Apply 中用户对 QUESTION 裁定采用较窄读法，只涉及一个 Section
  - Agent 改写该 Section，同步修正仍按宽读法书写的验收案例，校验并重存覆盖，报告改动后继续 Apply，不重新展示整份草稿，也不再请求确认

- **用户直接提出设计修改**
  - Apply 中用户说“取消应优先于重试，按这个改”，只涉及一个 Section
  - Agent 先呈现改了什么、影响哪个 Section 的简短摘要并等待确认；确认后完成定点修订并继续 Apply

- **冲突超出 Element 时升级**
  - 改写后另一个 Element 的 Contract 仍按被替换的读法承诺
  - Agent 告知需转入正常 Propose，经用户同意后对受影响部分转入，不以定点修订处理
