---
entity: element-declaration
identity: snack-workflow
operation: MODIFIED
kind: element
parent: snack
title: "Snack Workflow"
definition: "Snack Workflow 是实现先行的 Change 调和协议。它规定如何选择 Change、识别证据与影响、维护形成信息和适用制品、自检并交接用户选择。后续独立审查与归档各自遵循相应流程。"
---

## MODIFIED Sections

### Section: Snack 不生成 tasks

由 Snack 形成的 Change SHALL 在 Change 目录的 `.xirang.yaml` 中标明 `formation: implementation-first`。Snack 维护这一字段，保留已有无关字段。仅调和已有的意图先行 Change 时保持其原形成方式。标记已正确时不改写。元数据无法可靠读取或与已知形成方式冲突时，保留原件，查明并解决差异后再写。Snack 不生成 `tasks.md`；再次调和时保留已存在的任务及处置。

### Section: Snack 执行一次自检

Snack SHALL 运行 `xirang validate --change "<name>" --preview --json` 校验整个 Change。出现 ERROR 或 WARNING 时按制品指导修复一轮，复检一次。无 ERROR 时对照实现证据和已授权意图审阅实际语义差异。若出现依据不支持的操作，修正相应的提案、设计或差量来源，不编辑只读预览。

汇总实际 Contract 与结构操作，说明校验结果、代码推导和仍需确认的内容。影响目标的决定未解决或校验仍有错误时，报告缺口，不把调和当作已经完成。

## ADDED Sections

### Section: 已有实现的交接

调和完成后，Snack SHALL 询问是否跳过独立 Review 通过 `xirang-archive-change` 直接交付。用户明确选择此项即已要求跳过并授权归档；交付前仍须核实其他需确认的情况。也可选择先经 `xirang-apply-change` 取得整体 Review，或继续开发后再调和。

先审查时，Snack SHALL 依据实际实现范围确定起点并交给 Apply。首次记录基线在实际实施检出选定后、转移提交之前完成。已有提交包含实现时，使用 `xirang quality baseline "<change-name>" --base <commit>` 指向实现开始前的提交。只有未提交实现时，沿用提交前的 HEAD。在尚未写隔离记录的 linked worktree 中还须传入 `--exchange-root <sourceRoot>`，以便 Exchange owner 写入原始项目根，而 identity 保留在实施检出的 Change 目录。另有待纳入的未提交工作时须经用户同意，保留选定起点并使用 `--include-dirty`。无法确定实现起点时先查证，必要时请用户裁决。

送审的提交须包含适用制品及实际实现。由 Snack 形成时还须包含实现先行标记。Review 从该提交识别形成方式，无正式 Goal 时由 Reviewer 从提案、设计与差量识别各项改进。需要持续跟踪的修正由 Apply 按任务规则处理。

### Section: Key Acceptance Cases

以下场景 SHALL 区分实际形成方式、授权和实施范围。

#### Acceptance Case: 创建与再次调和

新建 `demo` 后由 Snack 写入 `formation: implementation-first`，形成提案、设计与差量，不创建任务文件。再次受托调和时，保留已有的 `created`、`schema` 和仅含 R1 的任务文件。相同目录只有 `created`、`schema` 而没有形成标记时，查询不能仅凭没有任务文件认定实现先行。若用户明确要求用 Snack 调和一个原由 Propose 形成的 Change，不为它改写形成方式或已有 Goals。

#### Acceptance Case: 选择直接交付

用户在 Snack 结束时选择跳过独立审查并直接归档。Archive 按已获授权继续，报告按用户要求跳过。若已有待办修正，仍须列明并就待办取得确认。用户只选继续开发时，不开始归档或委派 Review。

#### Acceptance Case: 已提交实现再转移

A → B → C，B 和 C 已包含实现，另有用户确认纳入的未提交修改。用户选择先审查并使用 worktree。实际工作树在 C 上，转移提交 D 前以 `--base A` 和 `--include-dirty` 记录基线。D 含标记、制品与转移的实现。转移后写入的隔离记录尚未提交时不能送审；该记录随 E 提交后，审查覆盖 A 到 E 的累计结果，不从 C 或 D 开始，也不把基线绑定到源检出。

#### Acceptance Case: 实现尚未提交

当前分支的 HEAD 为 A，全部实现尚未提交。用户选择先审查并同意纳入这些改动，基线记录 A。提交实现与带标记的 Change 后，Review 可覆盖这些改进，无须补写 Goals。用户选择停止时保留现场，不委派。
