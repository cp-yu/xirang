---
entity: element-declaration
identity: snack-workflow
kind: element
parent: snack
title: "Snack Workflow"
definition: "Snack Workflow 是实现先行的 Change 调和协议。它规定如何选择 Change、识别证据与影响、维护形成信息和适用制品、自检并交接用户选择。后续独立审查与归档各自遵循相应流程。"
---

## MODIFIED Sections

### Section: Snack 条件式 reconcile artifacts

Snack SHALL 默认创建新的 Change，并 SHALL 仅在用户明确要求修改当前或已有 Change 时更新已有 Change。Snack SHALL 将 `proposal.md`、`design.md`、delta Contracts 与 Semantic Delta 分类为 missing、stale、inconsistent 或 current，仅修改 missing、stale 或 inconsistent 内容。

- **默认创建新 Change**

  - 用户调用 Snack 且未明确要求修改当前或已有 Change
  - Snack SHALL 从 implementation evidence 拟定新的 kebab-case Change ID
  - SHALL 使用 `xirang list` 确认该 ID 未被占用
  - SHALL 执行 `xirang new change "<name>"`
  - SHALL 只创建 evidence 需要的 artifacts

- **Implementation evidence 无法形成清晰 ID**

  - 用户未提供 Change ID 且 implementation evidence 无法形成清晰的新 ID
  - Snack SHALL 询问用户提供 Change ID
  - SHALL NOT 猜测 Change ID

- **明确更新已有 Change**

  - 用户明确要求修改指定的已有 Change
  - Snack SHALL 使用该 Change ID 进入更新模式
  - SHALL 先读取已有 artifacts
  - SHALL 保留 unrelated human-authored content

- **明确更新当前 Change 但未命名**

  - 用户明确要求修改当前 Change 但未提供 Change ID
  - Snack SHALL 使用 `xirang list` 解析唯一 active Change
  - active Change 为多个或不存在时 SHALL 询问目标 Change

- **新建 Change ID 已存在**

  - 默认新建模式拟定或接收的 Change ID 已存在且用户未明确要求更新
  - Snack SHALL 停止并要求不同的 Change ID
  - SHALL NOT 将已存在的 Change ID 本身解释为更新意图
  - SHALL NOT 更新该已有 Change
  - SHALL NOT 自动生成替代 ID

### Section: Snack 执行一次自检

Snack SHALL 运行 `xirang validate --change "<name>" --preview` 校验整个 Change。依据实现证据与用户决定判断警告的实际影响。确需修正且属于本职责的问题按制品指导修复一轮、复检一次。保留已有任务及处置；超出职责的问题报告给责任方，不为消除警告生成或修改任务。

无 ERROR 时对照实现证据和已授权意图审阅最终生效差异。若出现依据不支持的操作，修正相应的提案、设计或差量来源，不编辑只读预览。汇总实际 Contract 与结构操作，说明最终校验结果、代码推导和未解决问题。影响目标的决定未解决或校验仍有错误时，报告缺口，不把调和当作已经完成。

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

#### Acceptance Case: 调和已有的跳过目标

已有意图先行 Change 的某 Section 只被已跳过的 G1 引用。Snack 核对实现证据与用户决定，保留 G1 的处置，不为消除警告改写 tasks。若另有职责内的差量格式错误，修复一轮并复检，说明实际预览和剩余问题；目标仍未确定时不宣称完成。
