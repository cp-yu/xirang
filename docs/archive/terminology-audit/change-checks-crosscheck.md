# change-checks 用词对照备注

本备注供讨论 `change-checks`（Change 检查用词收敛）时使用。它对照 [用词调研](README.md) 的结果，列出该 Change 已确认的方案与项目现有用词之间 5 个需要再讨论的冲突点。

- 依据：`.xirang/records/change-checks.md`（Confirmed Design Record，2026-12-19 16:10 版本）中已接受的条目，主要是 `terminology-across-change`、`core-terms`、`cli-check`、`terminology-in-use`、`cli-check-compatibility`、`design-acceptance-criteria`、`explore-acceptance-criteria`。
- 证据中的行号和计数取自 2026-12-19 的工作区，计数用 `grep -o` 统计，只表示量级。
- “调研词条”指 [semantic-model-terminology.md](semantic-model-terminology.md)（A–J 组）和 [cli-prompt-terminology.md](cli-prompt-terminology.md)（K–Q 组）中的词条编号。
- 本备注只列事实和可选方向，不替代用户决定。

## 当前状态（2026-12-19 更新）

change-checks 已交付归档，Record 现位于 `.xirang/changes/archive/2026-12-19-change-verification-and-validation/records/change-checks.md`。第 5 点的 `Verify:` 行最终保留。

change-checks Record 后续条目（`review-activity-names`、`review-contract-names`、`pre-review-self-review`、`change-terminology-scope`）与 [`docs/glossary.md`](../../../docs/glossary.md) 第 2、5 节的结论合起来，5 个冲突点的状态如下：

| # | 状态 | 结论 |
|---|---|---|
| 1 | 已解决（术语表） | 中文正文中 Validation 一律写英文，“确认”只表示用户确认；“确认记录”改称 Decision Record |
| 2 | 部分解决 | `post-propose-validation` 改称 Propose Review；其余 validate / validation 残留按 `change-terminology-scope` 只处理与 V&V 直接相关的部分，未处理的留给 T10 |
| 3 | 已解决（change-checks） | `reassessment` → `correctionReview`，`optReassessment` → `optimizationReview`，`assessment` → `conclusion`，`reviewKind` 值 → `follow-up` |
| 4 | 已解决（术语表） | 审查 = Review 活动；审阅 = 用户阅读呈现内容以作出决定（review digest、`--review`） |
| 5 | 大部分解决 | Acceptance Case 改名为 Example（T6a）；三者名称自然区分。`Verify:` 行是否改名仍待定 |

## 1. Validation 译作“确认”，与现有“确认”撞词

**Record 方案**

Validation（确认）通过客观证据判断工作成果在预期使用场景下是否满足用户的实际需要（`terminology-across-change`）。

**现状**

- 模型正文中“确认”约 571 处，大多指用户批准或认可：
  - 已确认 128、用户确认 86、确认后 31、设计确认 15、待确认 9 处。
- Record 类型本身就叫“确认记录”。例如：
  - `semantic-model-build.md:337`「复用确认记录形成 Candidate」
  - `candidate-commands.md:151`「带确认记录来源的 Candidate」
- 提示词中 confirm 一词约 161 处，主要分布在：
  - `guidance/references/records/write.md`（20 处）
  - `guidance/references/build/review.md`（15 处）
  - `guidance/skills/propose.md`（14 处）
- Record 自身的条目也大量使用“用户确认”。

**冲突**

Validation 的评价对象恰好是“已确认的意图”。`propose-validate-intent` 原文是 “faithfully … express the user's confirmed intent”，译成中文就成了“确认用户已确认的意图”，同一个词在一句话里指两件事。

**可选方向**

- (a) 保留“确认”作为 Validation 的译名，把用户批准类用法改为“批准 / 认可 / 决定”。改动面很大，会波及“确认记录”这个类型名。
- (b) 给 Validation 另选中文译名，或者中文语境不译，首次出现时括注说明。
- (c) 保持现状，在用词规范中写明两种用法的区分规则。

**调研词条**：D-78、E-11、I-55、I-27、D-65

## 2. validate / validation 在命令名以外的残留

**Record 方案**

- 4 个命令改名为 `check`，中文称“校验”，不保留 `validate` 别名（`cli-check`、`cli-check-compatibility`）。
- 同步命令、帮助、补全、文档和生成工作面；不更改现有协议字段（`terminology-in-use`）。
- Record 的 `structure` 部分只移除了 `tdd-checkpoints`，没有其他 Element 改名。

**未明确是否在范围内的残留**

1. **Semantic Model 的 Element 名**。按新定义，前四个都属于确定性 check；第五个是仓库发布前的验证，更接近 Verification：

   | identity | title |
   |---|---|
   | `arch-validate` | Arch Validate |
   | `validation-commands` | Validation Commands，定义为“顶层 validate 的确定性校验能力” |
   | `post-propose-validation` | Post-propose Validation |
   | `semantic-validation` | Semantic Validation，“语义验证器” |
   | `delivery-validation` | Delivery Validation，“交付验证能力” |

2. **CLI 说明与消息**。粗略统计，`src/` 中约 76 处字符串含 validat，例如：
   - `src/cli/index.ts:185`「Enable strict validation mode」，`:188`「Max concurrent validations」
   - `src/commands/arch/index.ts:36`「Query, search, analyze, validate, and export the Semantic Model」
   - `src/commands/config.ts:180`「Read-only detailed project configuration validation …」，属于保留下来的 `config check`
   - `src/commands/candidate.ts:106`「Validate the complete Candidate and compute its review digest」
   - `src/commands/validate.ts:122`「What would you like to validate?」，`:156`「Nothing to validate.」
   - `src/core/model/transaction.ts:171,303,440`「… changed after validation」；`src/core/change-sync.ts:107`
   - `src/core/candidate/promotion.ts:64`「Candidate validation failed」，`:301`「Post-write validation failed」
3. **提示词**：
   - `guidance/fragments.md:88` 共享片段名 `propose-validation-outcome`，`:89`「deterministic validation」
   - `guidance/skills/archive-change.md:38`「validates and applies the Delta」
   - `guidance/agents/reviewer.md:24`「## Input and snapshot validation」
   - `guidance/references/build/promotion.md:7–9`「validation fail…」
4. **中文正文**：模型中“校验”约 238 处、“验证”约 467 处，其中“验证”多数泛指一般检查。“check = 校验”与“Verification = 验证”的区分，是否也要落实到模型正文中？

**可选方向**

先明确本 Change 的改名范围，再把不在范围内的内容登记为已知遗留：

- (1) 只改命令名；
- (2) 命令名加全部对外文案和提示词；
- (3) 再加上 Element 的 identity 和 title。

**调研词条**：D-1、D-76、D-139、D-145、C-38、I-18、L-56、P-8、M-56

## 3. 保留的协议字段与新用词并存

**Record 方案**

- Check 与 Reassessment 不再单列为工程活动概念，修正或优化后的独立复审归入 Review（`core-terms`、`terminology-across-change`）。
- Guarantee check 改为 Verification and Validation guidance。
- 不更改现有协议字段。

**并存的旧名**

- **guarantee**：
  - hook 注册表字段 `guarantee`：`src/core/hooks/registry.ts:9`；
  - 对外 JSON 输出中映射为 `when`：`src/core/hooks/load.ts:100`；
  - 表格列：`src/core/hooks/workspace.ts:35`。
  
  这个字段的含义是“触发时的保证状态”，与 Guarantee check 不是一回事，但用的是同一个词。另外，模型和提示词中“Guarantee check”约 20 处、“保证检查”约 9 处，需要确认是否都已纳入 Delta。
- **reassessment**：
  - 配置键 `reassessment` / `optReassessment`：`src/core/project-config-schema.ts:7,11,12,74,75`，`src/core/config-fields.ts:18–19`；
  - 指导文件 `references/quality/reassessment.md`、`opt-reassessment.md`，在 `guidance/skills/apply-change.md:18–19` 和 `guidance/skills/common.md:25–26` 中列为读取入口；
  - 模型中约 10 个元素提及 reassessment 或“复审”，包括 `quality-orchestration`、`optimizer`、`optimization`、`apply-quality-integration`、`quality-cli-gate`、`change-implementation`。

**可选方向**

- (a) 保留，在用词规范中登记为兼容名并说明含义；
- (b) 本 Change 只调整文件说明和正文措辞，保留键名和文件名；
- (c) 另起 Change 迁移键名，这涉及用户项目配置的兼容性。

**调研词条**：C-28、D-101、M-78、P-30、D-2、D-168、C-31、L-8、O-12

## 4. Review 一词多义

**Record 方案**

Review（审查）是系统地分析和评价工作成果及证据的工程活动；新增 Self-review 和 Independent Review（`terminology-across-change`、`pre-review-self-review`）。

**review 现有的其他含义**

- **编辑器审阅投影**：
  - `src/cli/index.ts:206`「--review … Output the read-only editor review projection」
  - `src/commands/delta.ts:9`「审阅投影返回的 Delta 源文件路径」
  - 模型中“审阅投影”多处出现（neovim 等）
- **用户审核 Candidate 的摘要**：
  - `src/commands/candidate.ts:106`「compute its review digest」
  - `reviewDigest` 约 41 处，“review digest”约 16 处
  - Build 的 Candidate 审阅流程：`guidance/references/build/review.md`
- **用户审阅设计或 Change**：模型中“审阅”约 93 处。Record 的 `change-design-scope` 本身也写着“用户审阅并确认”。
- **其他相关名称**：Review 阶段与委派、Review Context（约 17 处）、review units、quality review 命令组。

**冲突**

- 中文“审查”和“审阅”的分工没有定义。
- 英文 review 同时指工程活动、用户审核、编辑器投影和 Build 审阅。

**可选方向**

- 中文规定：“审查”专指工程活动 Review，“审阅”专指用户阅读和批准。
- 英文侧：用户审核和编辑器投影改用其他词，或者在用词规范中登记限定用法。

**调研词条**：C-1、C-16、C-28、G-33、D-60、D-128、H-21、L-17、L-77、N-64、N-72、K-9

## 5. Acceptance Criteria、Acceptance Case、Test Case 与 `Verify:` 的关系

**Record 方案**

- `design.md` 中的 `## Verification` 改为 `## Acceptance Criteria`（验收标准），涵盖 Verification 和 Validation 所需的判定依据。
- Explore 明确 Acceptance Criteria，Propose 用 Acceptance Case 表达规范，Apply 设计 Test Case，三者不要求一一对应（`design-acceptance-criteria`、`explore-acceptance-criteria`）。

**现状**

- Acceptance Case 在模型中约 976 处。它的中文名尚未统一：验收案例 18、验收场景 5、验收用例 1、验收条件 1 处。“验收标准”目前没有出现过。
- `tasks.md` 要求每个目标恰好有一行 `Verify:`，说明“what to check to establish the goal”（`guidance/references/artifacts/tasks.md:35,41`）。模型中把它称为“验证方向”，约 19 处，主要在 `validation-commands.md`；`validation-commands` 会解析这一行。

**冲突**

1. 新增的“验收标准”与“验收案例 / 验收条件”字面相近，容易混淆。
2. `Verify:` 和“验证方向”字面上只对应 Verification，但目标是否达成同时需要 Validation 的证据（`implementation-validation`），名称可能比内容窄。
3. Test Case 是新引入的第三个层次，它和前两者的中文名需要一起确定。

**可选方向**

- 确定 Acceptance Case 的中文名，同时写明 Acceptance Criteria、Acceptance Case、Test Case、`Verify:` 四者的关系。
- `Verify:` 属于协议字段，改名会影响 `tasks.md` 的解析。可以选择保留字段名、只调整说明使其覆盖 V&V，也可以随本 Change 改名。

**调研词条**：A-4、A-6、F-7、F-11、G-13、G-14、L-15、O-15、D-154、M-82、J-7

**术语表已有结论（2026-12-19）**

[`docs/glossary.md`](../../../docs/glossary.md) 已决定把 Acceptance Case 改名为 **Example（示例）**，所在的 Section 改为 **Key Examples（关键示例）**。新含义是：可选的补充内容，用具体案例证明或补足 Contract 中其他 Section 的规范，具有规范效力。语法和协议改名通过单独的 Change 实施，排在 change-checks 之后。讨论本点时建议：

- 新措辞避免再围绕 “Acceptance Case” 展开，例如 Propose 写的是 Section 规则，必要时附 Example；
- Acceptance Criteria（验收标准）、Example（示例）、Test Case（测试用例）的名称因此自然区分开，冲突 1 和冲突 3 基本消解，只剩下冲突 2（`Verify:`）需要讨论。
