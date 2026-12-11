---
entity: element-declaration
identity: apply-workflow
kind: element
parent: apply
title: Apply Workflow
definition: Apply Workflow 定义 `xirang-apply-change` 如何处理 Apply 的任务执行状态、任务级行为证据与 Quality 阶段门禁。它包含 pending Checks 的证据处理、`needs_review` 与 `needs_optimize` 状态分支，以及全部任务完成后的独立 Review 入口；它不定义 Phase 0 的执行主体、任务编排方式或临时实现材料。
---

## Specification

### Section: Apply 模板 SHALL 处理中间验证状态

`xirang-apply-change` 技能模板 SHALL 对 `needs_review` 和 `needs_optimize` 状态提供正确分支，无缝进入相应 Quality 阶段。

- **needs_review 状态进入 Review**

  - `status --change <name>` 返回 `state: 'needs_review'`
  - 模板 SHALL 指示 Agent 按 Review 指导委托 Reviewer 并保存 commit-bound opinion：full-change Review 由新的 Reviewer 执行，full-change Review 失败后的修正按 `.xirang/references/quality/correction-review.md` 送审
  - SHALL NOT 中断流程或要求用户手动触发

- **needs_optimize 状态进入 Opt 处置与 Seal**

  - `status --change <name>` 返回 `state: 'needs_optimize'`
  - 协调者 SHALL 默认委托独立只读 Opt 发现机会，再决定授权实施或停止，记录真实交付并在满足累计独立 Review 后完成 Seal
  - SHALL NOT 强制 Opt 产生改动，也 SHALL NOT 中断流程或要求用户手动触发

- **Dashboard 分类标签不声称完成**

  - Dashboard 展示 task 全部完成的 change
  - 分类标签 SHALL 显示为 "Tasks Done" 而非 "Completed Changes"

### Section: Apply Phase 0 SHALL 执行 pending Checks

每个目标或 Required Correction 均 SHALL 先对照适用 Contract 检查当前行为和已有证据，再依据目标级验证方向、代码和现有证据选择具体动作。行为或代码改变时，可以在修改前进行行为检查；采用改前检查时，实施后重跑同一检查。改前检查不是必需步骤。实施后 SHALL 回到同一用户入口取得各情况的可信证据。修正缺陷时，除重跑触发检查，还须按契约验证受影响行为。只通过原检查不能作为完成依据。

工作流按行为风险选择复用、修改、增加、删除或一次性验证，证据是否可信与是否新增持久测试按证据与测试质量指导（`.xirang/references/testing/test-quality.md`）判定。配置、schema、模板与指令改动从其运行时或生成面消费者取得证据。适用验证通过后才更新目标或 Required Correction 的 checkbox，不把文件清单、命令和执行输出写回任务。

### Section: Apply 完成时输出 archive 指引

Apply 在所有目标及 Required Corrections 完成、Seal 有效且仅获 Apply 授权时，SHALL 在回复末句提示调用 `xirang-archive-change` skill 并标出实际 Change 名，两者顺序不限。指引以句子形式由 `.xirang/references/apply/output.md` 交付，不使用交接决策表，不列工具专属快捷命令，不自行启动 Archive。用户已授权归档时按 Archive 的门禁进入，不重复询问；没有有效 Seal 时不宣布默认归档就绪，也不进入默认 Archive。

### Section: Apply 完成全部 Tasks 后统一进入 Change 级 Review

`xirang-apply-change` workflow SHALL 将每个目标作为实施与验证闭环；单个目标完成 SHALL NOT 触发 Change-level Review、Optimization 或 workflow handoff。一组已完成目标满足提前部分审查条件时，主 Agent 可发起可选的提前部分审查，其意见以 `incremental` 写入 Quality；它不是 Change-level Review，不切换阶段，也不替代全部完成后的 Change-level Review。全部未完成目标与 Required Corrections 完成、且关键路径保证已在用户实际入口取得证据后 SHALL 进入 Change-level Review。普通实现在该闭环后接受 Change-level Review；full-change Review 失败后的修正 SHALL 按 `.xirang/references/quality/correction-review.md` 先接受针对修正的 incremental Review，通过后再由新的 Reviewer 接受 full-change Review，Seal 仍要求最新 full-change Review 通过；其他修正在 recovery 完成后重新接受 Change-level Review。Optimization 的累计保留改动 SHALL 在 Seal 前独立 Review，按影响选择全量或增量，允许累计多批后审查；Seal 证据缺口须补齐，基线缺陷修复必须经针对性的独立 incremental Review，不强制每项优化重做整 Change Review。

- **普通目标完成不提前切换阶段**
  - 一个目标的实际验证已通过并勾选
  - Apply SHALL 保持 Phase 0，直到全部目标与 Required Corrections 完成

- **提前部分审查不改变阶段**
  - 一组建立关键路径保证的目标完成并提交，主 Agent 在独立检出上发起提前部分审查
  - Apply SHALL 继续其余目标并保持 Phase 0；意见以 incremental 写入 Quality，不满足 Change-level Review

- **全部完成后统一 Review**
  - 所有目标与 Required Corrections 已完成，关键路径保证已在用户实际入口取得证据
  - Apply SHALL 进入一次 Change-level Review

- **full-change Review 失败后的修正**
  - 普通实现的 full-change Review 失败产生 Required Corrections，修正已提交并运行所需测试
  - 修正 SHALL 先接受针对修正的 incremental Review；通过后修改后的 Change 状态再由新的 Reviewer 接受 full-change Review

- **Seal 失败后的修正**
  - Seal 失败产生 Required Corrections
  - recovery 完成
  - 修改后的 Change 状态 SHALL 重新接受 Change-level Review

### Section: Apply 准备阶段按覆盖状态分流

`xirang-apply-change` 的准备步骤 SHALL 在每次进入时（含恢复）从 `xirang status --change "<name>" --json` 读取每份绑定记录的覆盖状态，并在任何实现编辑前分流：覆盖为 missing 或 stale 时停止实现，告知用户需返回 Propose，经同意后转入；报告相关 drift 时停止并先与用户解决设计；全部为 current 且无相关 drift 时继续。用户在 Apply 中要求或裁定设计修改时，模板 SHALL 指示先呈现简短设计变更摘要，说明改了什么、影响哪些 Section 或决策，并等待用户确认后才更新记录、修改 Change 制品或继续实现；对已呈现读法（如 Review QUESTION）的裁定本身即构成授权，不再询问。随后先更新记录；改动局限于其点名的 Section 时，按 `.xirang/references/apply/design-revision.md` reference 完成定点修订后继续 Apply，否则经用户同意转入 Propose 更新 Change 与覆盖，然后重新进入 Apply。模板 SHALL NOT 在入口核对中自行重做覆盖检查，也 SHALL NOT 在交给 Review 前追加该核对；定点修订按 Propose 职责重新保存覆盖，不属于入口核对。

- **恢复时覆盖过期**

  - 恢复 Apply，status 报告某绑定记录为 stale
  - 模板停止在实现前，指示告知用户需回到 Propose，经同意后转入

- **覆盖均为当前**

  - status 报告全部绑定记录为 current 且无相关 drift
  - 模板继续既有准备与实现流程

- **局部裁定走定点修订**

  - Apply 中用户对一个 QUESTION 裁定采用较窄读法，修改只涉及一个 Section
  - 模板记录裁定，不再另行请求确认，按定点修订 reference 改写该 Section 并重新保存覆盖，随后继续 Apply，不进入 Propose 整份流程

- **用户提出的设计修改先确认摘要**

  - Apply 中用户要求改用一种未作为读法呈现过的方案，修改只涉及一个 Section
  - 模板先呈现设计变更摘要并等待确认；确认后记录并按定点修订 reference 改写该 Section，随后继续 Apply

### Section: 记录 Change 基线

Apply SHALL 在准备阶段之后、实施循环之前运行 `xirang quality baseline "<name>" --json`；基线取自实际工作的 checkout；已在该 checkout 记录时只核对，不因 HEAD 推进而覆盖。CLI 列出未提交路径时，Agent 询问用户把它们纳入基线或停止 Apply，只在用户选择纳入后以 `--include-dirty` 重新运行，且不改动这些文件。恢复时再次运行同一命令：返回已记录基线则继续；报告当前分支或 checkout 与基线不符时停止，在基线记录的 checkout 中恢复，不重新记录或改写基线。自查与送审前需要本 Change 的改动范围时，以 `xirang workspace changed-files "<name>"` 取得基线到 HEAD 的已提交改动与未提交改动。

- **首次进入且只有 Change 文件未提交**
  - 工作区只有 `.xirang/changes/<name>/` 与本 Change 的绑定 Record 未提交
  - 基线直接记录，不询问用户
- **恢复时位于错误目录**
  - worktree 隔离的 Change 在源目录恢复
  - 基线命令报错并指出记录的 checkout，Apply 不进入实施循环

核心准备保留 status、proseLanguage 与按需 Quality 查询，不查询隔离配置；`### Resume` 不重复准备或隔离门禁，头部不列隔离 reference。基线步骤的工作面表述为：

2. Step 2: Baseline — run `xirang quality baseline "<name>" --json`. If it lists uncommitted paths, ask the user whether to include them in the baseline or stop; rerun with `--include-dirty` only on the user's choice. Never alter those files.

准备阶段配置读取的指令为：2. Run `xirang status --change "<name>" --json`, `xirang config project --select proseLanguage`. Read the effective `proseLanguage`. Query `xirang quality status "<name>" --json` when current conclusions or missing Quality gates are needed.

### Section: 提交说明按用户指导

Apply 期间主 Agent 的每次提交（目标组保存、Required Corrections 修正、Opt 结果、完成后反思等）SHALL 按 `xirang config project --read git.commitGuide` 输出的指导编写提交说明；该配置未设置或文件不可读时按常规约定撰写简洁说明。框架不规定提交说明的格式。

Apply skill 正文在 workflow-managed writes 指导后包含：Write every commit message in Apply by the guide from `xirang config project --read git.commitGuide`. Seal 不另行要求将 Quality JSON 交 Git handoff；Apply 输出仍禁止切换分支或删除 worktree，不分派 Archive 的 Git 职责。
