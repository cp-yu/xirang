## Context

- 设计依据：Explore 已确认的 Design Summary 与绑定记录 `restrained-framework-and-mechanism-contracts.md`。
- 现状：148 个 Element 中 120 个使用非 4+N 的旧式 Contract，多为平级 `### Section: … SHALL …` 清单（如 `semantic-model` 23 条）。`section` 以「承诺能否独立演进」划分 Section；`acceptance-case` 要求 Case 具体化「宿主 Section」的承诺，而 4+N 中宿主 `Key Acceptance Cases` 只是容器；模型 `acceptance-case` 要求「至少给出一个标准正向成功流」，比生成指导（proportionate）更硬。
- 生成提示词源位于 `guidance/`，`.xirang/references/` 与各工具工作面由其生成。
- 框架取向（用户确认，不作为条款写入）：Xirang 以 Semantic Model 为中心，注意力投入在语义及其关联；编码由描述清楚的语义模型忠实翻译。语义模型侧的自查、结构支持与粒度增强可以做；规则按需添加，但目标是减少需要大量规则的情况。现有 Realization 的大量过程指引被视为 LLM 能力不足时期的补偿，后续逐步审视。

## Goals / Non-Goals

**Goals:**
- 承诺随机制表达，适用于全部 Element Contract；例子与 Acceptance Case 可推导且有信息增量。
- 模型规范、生成写作指导与 Build 独立语义审查使用同一组判据。
- 四个框架概念 Element 的 Contract 按新规范重写，作为迁移样板。
- Semantic Model 定义明确用户注意力效率与最终产品一致性两个目标。

**Non-Goals:**
- 不迁移其余旧式 Contract；不精简现有 Realization 过程指引。
- 不改变 CLI 结构校验；不为 Business Logic 子部分引入 identity（接受 Section 与 Delta 粒度变粗）。
- 不在 Philosophy 新增条目；不在 `.xirang/config.yaml` 的 `context` 写入框架取向。
- 不修改 `test/fixtures/legacy-reference-bodies/`（迁移测试用历史正文）与 `xirang-definition.md`（旧术语历史文档）。

## Decisions

### D1 Section 以独立机制划分，规则适用全部 Contract

划分依据从「单条承诺能否独立演进」改为「机制或规则体能否独立演进」，规则放在 `element-contract` / `section` 层，与 contractFormat 无关。
- 备选：只写入 business-specification 标准。否决理由：最大的一批平铺清单是概念类 Element，它们不会进入 4+N，问题会永久保留。
- 代价：Business Logic 等 Section 变粗，修改常表现为整节 MODIFIED；机制内部以无 identity 的子标题自顶向下组织，只有值得独立维护的机制提升为 +N。

### D2 例子与 Acceptance Case 的两条判据

可推导性（由所属 Contract 的机制推出，冲突即矛盾）与信息增量（用户确认的原样例子、歧义规则的一种读法、关键路径或边界值）。业务规格保留「至少 1 个非空 Acceptance Case」门禁，删除按类型的强制。写不出有信息增量的 Case 时依次判断：规格缺口（补全可观察结果）、Kind 错配（改用非业务规格 Kind）、粒度不当（并入父或兄弟 Element）；该诊断是指导信号，不是 CLI 规则。
- 备选：Key Acceptance Cases 允许为空并说明理由。否决理由：凑数主要来自类型强制而非数量门槛；保留门禁使业务行为总有 TDD 落点。

### D3 一致性判断的归属

CLI 只校验结构；可推导性与信息增量由撰写 Contract 的阶段（Build、Propose、Snack）自查，并由 Build 的独立语义审查复核。Reviewer 评估实现与 Expected Semantic Model 的一致性，不承担修正模型的职责。Propose 撰写普通 Contract 时不另设专门检查，由用户审阅承担。

### D4 已确认的提示词措辞（Apply 复用，可按实现调整措辞并补齐新发现的关联位置）

- `guidance/references/model/authoring.md`（Element Contract Semantics）
  - Section 边界条目整段替换为：`A Section SHALL express one independently evolvable mechanism or rule body with the commitments it implies, under a stable identity; state each commitment within the mechanism that produces it, not as a standalone SHALL item. Split only where a mechanism can be added, modified or removed on its own, not by sentence, \`SHALL\` count or individual commitment. Restating the Definition or sibling Sections does not form a Section, but independent invariants, ordering, atomicity, consistency and completion conditions must still be stated. For business-specification Contracts, follow project-root file \`.xirang/references/model/business-specification.md\`.`
  - 「State each rule once…」条目中 `acceptance uses concrete inputs and results to verify the commitment` 替换为 `examples and acceptance follow from the mechanism and add only what it leaves open: a user-confirmed example, one reading of an ambiguous rule, or a key path or boundary value.`
- `guidance/references/model/business-specification.md`
  - Key Acceptance Cases 段落改为：`**Key Acceptance Cases** — use named Acceptance Cases with concrete inputs, conditions, actions and observable outcomes. Preserve the user's confirmed positive and negative examples and exact numbers, exceptions, and timing. These are the contract basis for TDD; Agent-written tests must verify these outcomes rather than define new ones, and test count need not equal case count. If no informative case can be written, check in order whether the mechanism lacks an observable outcome, the Element is a concept or guidance rather than business behavior, or it has no observable behavior at its own level; then complete the outcome, change the Kind, or merge it into its parent or a sibling.`
  - Self-check 第 5 条改为：`5. Do mandatory Acceptance Cases state confirmed observable outcomes sufficient to guide TDD, each following from Business Logic and adding information?`
- `guidance/references/build/review.md` 第 12 步审查清单中 `Contracts, Section boundaries, Acceptance Case confinement` 改为 `Contracts, mechanism-based Section boundaries, whether examples and Acceptance Cases follow from their mechanism and add information, Acceptance Case confinement`，并在该句清单结束后（`When a record source exists` 之前）加入 `Apply the mechanism and example criteria only to Contracts this Build writes or revises; a Contract carried over unchanged from the Formal model is not a finding under those criteria alone.`；BLOCKER/HIGH 门禁不变。

### D5 仓库配置与文档

- `.xirang/config.yaml` 的 `rules.proposal` 第一条适用范围扩展到「仍为平铺 SHALL 清单的 Contract」：Propose 触及这类 Contract 时说明范围并询问是否局部重构，避免自行整份重写；通用概念、组织性 Element 与规范指导不因未采用 4+N 被判为陈旧，但平铺清单写法同样适用该询问。
- `AGENTS.md` 中 Semantic Model（第 1 节）、Section 与 Acceptance Case 的定义段落与目标模型对齐。

### D6 四个样板 Element 的重写方式

按机制合并原 Sections：已符合机制划分的 Section 保持不变（如 `section#作为 Contract 的差量单位`、`acceptance-case#仅在关键验收案例大点内使用`），其余按机制合并或改名，原有承诺在新 Section 中完整保留。概念类 Contract 的具体例子以所在 Section 内的行内例子表达，不使用 `#### Acceptance Case:` 标题；只复述规则、没有信息增量的旧案例随重写删除（如 `element-contract` 原有六个案例、`business-specification-standard#适用范围显式声明` 的「通用概念与业务承诺并存」），有信息增量的保留为行内例子（AirwayManagementDevice）。合并而移除的旧 Sections 不需要单独实现，其承诺由新 Sections 承载。

### Key-path guarantees 与验证

- K1 Agent 按新指导撰写 Contract 时，承诺写在机制中而非平铺 SHALL 清单（含非业务规格 Contract）。
- K2 例子与 Acceptance Case 均由机制推出且具有信息增量，无凑数、无冲突；业务规格结构门禁与 CLI 校验结果不变。
- K3 模型规范、生成写作指导与 Build 审查清单表达同一组判据。

验证：
- 静态：重新生成工作面后新措辞落地；`xirang validate --change mechanism-embedded-contracts` 与 Expected 模型校验通过；现有测试通过；按项目规则不为说明性文字新增精确文本测试。
- 一次性行为对照（`.pi/skills/harness-optimization-methodology`）：模型固定为 `llmgw/gpt-6.2-sol`，改动前后两版指导执行相同场景，每场景每版各 2 次。场景一：将 `framework-identity` 重写为新式 Contract（检验非业务规格 Contract）；场景二：依据含用户确认例子的简短设计记录从零撰写一个小业务能力（检验信息增量与例子保留）。判定：承诺是否写在机制中；Case 是否可推导、有信息增量；回归项为 4+N 结构、CLI 校验、用户确认例子与数值保留。

## Risks / Trade-offs

- [跨机制保证 K3：模型规范、生成指导与 Build 审查三处任一未同步] → Agent 会收到相互矛盾的写作标准，审查也会按旧标准放行或误判。缓解：同一 Change 内同步三处，静态检查逐处核对。
- [迁移完成前对整个模型运行 Build] → 审查输出只有 BLOCKER/HIGH 两级，任何发现都会使审查 FAIL。缓解（用户裁决）：两项新判据只适用于本次 Build 新写或修改的 Contract，原样沿用的旧式 Contract 不因这两项单独构成阻塞；全量重写的 Build 即一次全量更新，照常按新判据审查。
- [Propose 修改旧式 Contract 的个别 Section 时形成混合风格] → 由 `rules.proposal` 扩展规则先询问是否局部重构。
- [Section 变粗导致 Delta 与差异呈现粒度变粗] → 用户已接受；机制内部用子标题组织以保持可读性。
- [行为对照每场景每版仅 2 个样本] → 只能说明是否有明显行为变化，不证明稳定改善；结论按样本范围表述。

## Migration Plan

其余旧式 Contract 在后续 Changes 中逐步迁移：Propose 触及时按 `rules.proposal` 询问用户；本次重写的四个 Element 作为参照样板。
