## Solution

本 Change 统一 CLI 对外名称与文案，同时删除 Semantic Browser 及其附属能力。确认依据见 Decision Record `cli-naming-unification.md`，其中 `error-code-mapping` 条目是错误码新旧对照的唯一来源。

### 1. 删除 Semantic Browser、`arch export` 与 vendored LikeC4

Semantic Browser 会从本仓库拆离。拆离后的仓库以本 Change 实施开始时的 main 提交（Quality baseline 记录的 baseCommit，即删除 likec4 之前的最后一个 main 提交）为基础另建。本仓库不为它保留数据协议旧名或转换层，直接删除：

- **代码**：整个 `likec4/` 目录；`xirang view` 命令及 `src/core/view.ts`、`src/core/view-source-watcher.ts`；`xirang arch export` 及 `src/commands/arch/export.ts`、`src/commands/arch/runner.ts`；`src/core/likec4/`。`src/core/likec4/local-names.ts` 的 `deriveLocalNames` 仍被 `arch` 的元素查找（`src/commands/arch/element-lookup.ts`）使用，迁出 likec4 目录保留。补全脚本中 `view`、`arch export` 的条目一并删除。
- **构建与打包**：`build.js` 的 LikeC4 构建步骤；`package.json` 的 `files` 中 `likec4`、`likec4:*` 与 `test:likec4` 脚本、`likec4` 依赖、Playwright 依赖与 `test:e2e*` 脚本；`playwright.config.ts`；`scripts/test-packed-install.mjs` 中 likec4 的部署与校验。
- **测试**：删除 `test/e2e/`、`tests/e2e/`、`test/core/likec4/`、`view*` 测试与 `test/fixtures/contract-browser/`；`scripts/test-suite.mjs` 去掉相应条目，功能组 `architecture-view` 改名为 `architecture`（模型 `delivery-validation` 同步）；只部分涉及的测试（补全生成器、`arch-command`、`semantic-diff`、序列化等）删除相应用例。
- **CI**：删除 `.github/workflows/test-windows.yml` 与 `windows-semantic-browser.yml`；`windows.yml` 删除 Candidate View 与 Contract handler 步骤，保留 Neovim 与记录路径检查，并改为名副其实的名称；`xirang-v2-cross-platform.yml`、`release-assets.yml` 去掉 likec4 与 Playwright 步骤。只修改文件，不运行 CI。
- **项目技能**：删除 `.pi/skills/context2skill-created/xirang-browser-testing/`；`xirang-release` 技能删除 likec4 部署、`xirang view` 的 HTTP 检查与已删除 CI 的名称说明。
- 随 Browser 删除的诊断码见第 3 节。

活动 Change `test-change-derived-view` 依赖被删除的 Views 内容，按用户决定保持不动；本 Change 之后它无法通过校验，`check --all` 因它报错属于已接受的结果。

### 2. Semantic Model 移除 Views 与 Kind 呈现字段

Views（Authored View）与 Kind 呈现字段只为画图服务，唯一消费者是 Browser，一并删除：

- **格式**：`views` 不再是模型分区（`src/core/model/types.ts` 的 `PARTITIONS` 及其衍生使用）；`authored-view` 实体在解析、校验、Delta、diff、序列化、同步、写回、`show`、`expected` 中的处理全部删除；Element Kind 的 `nodePresentation` 与 Relationship Kind 的 `presentation` 的解析、校验与 `arch outline` 输出删除（含 `src/core/model/node-presentation.ts`）。Semantic Model 由三个分区组成，CLI 文本、指导与模型中的“四分区”同步改为三分区。
- **已有内容**：不迁移、不删除。CLI 本来就忽略模型目录下的非标准目录和 Kind 中的未知字段（Explore 实测：加入 `.xirang/model/notes/` 或 Kind 字段 `foo: bar` 后 `check --all` 仍通过），去掉 `views` 分区后，已有的 `views/` 文件同样被忽略；本仓库的 `.xirang/model/views/workflow.md` 与 `metamodel/perspective.md` 中的 `nodePresentation` 原样保留。Build 历史的 `promotion.yaml` 不再写 `previous.views`。本 Delta 以 MODIFIED 修订 Kind `perspective` 的正文且不携带 `nodePresentation`；归档时由新 CLI 把它作为未知顶层字段从当前模型带回，所以归档须使用分支 CLI（见第 9 节）。“不删除”指 CLI 自身不改动这些内容：读取、校验与 Change 归档都保留它们。Build 提升以用户确认 digest 的 Candidate 整体替换三个分区，是用户授权的替换：作者重写 Kind 时未带上的旧字段随提升消失，旧值保留在 Build History 中（Overall Review 后经用户确认）。
- **持久的模型承诺**：`semantic-model` 写明三个分区以外的目录与文件不属于 Semantic Model、CLI 不读取不报错也不删除；`metamodel` 写明 Kind 中未定义的字段被忽略。这两句是 Propose 依据已确认决定补写的 Contract 文本。
- 记录 `model-classification-and-presentation.md` 中 `view-presets-for-rendering`（使用 `views/` 呈现预设）因此失效。该记录不属于本 Change，不修改。

### 3. 错误码按约定统一

- **规则**：按 `docs/cli-conventions.md` 的“领域 + 对象 + 状况”构成，领域用具体对象（Element、Element Kind、Section、Assignment、Baseline、Record、Config 等），不加 `MODEL_`、`QUALITY_` 等大领域前缀。状况词：`MISSING` 表示必需的东西不存在；`UNKNOWN` 表示给出的名字找不到对应对象（原 `NOT_FOUND` 归入）；`INVALID` 表示值违反规则；`MALFORMED` 表示结构无法解析；其余沿用 `UNSUPPORTED`、`MISMATCH`、`CONFLICT`、`DUPLICATE`、`AMBIGUOUS`、`BUSY`、`FAILED`、`UNREADABLE`、`UNSAFE`、`ALREADY_EXISTS`、`REQUIRED` 等。这张状况词表补进 `docs/cli-conventions.md`，作为以后新增错误码的依据。
- **对照**：165 个改名（其中同义并存的合并，如 `UNDECLARED_ELEMENT_KIND` 与 `UNKNOWN_ELEMENT_KIND` 合为 `ELEMENT_KIND_UNKNOWN`；一码多义的拆分，如 `RECORD_NOT_FOUND` 按用途拆为 `RECORD_UNKNOWN` 与 `WORKSPACE_MISSING`，`INVALID_CONFIG` 拆为 `CONFIG_KEY_UNKNOWN` 与 `CONFIG_VALUE_INVALID`），106 个已符合约定的不变，18 个随 Browser、Views 与呈现字段删除。完整对照见 Decision Record 条目 `error-code-mapping`；Apply 中发现遗漏或用法与说明不符时按同一规则处理。由操作名拼接的码（`${operation}_IDENTITY_MISSING`）改为显式的 `DELTA_ADDED_TARGET_MISSING` 等。
- **Apply 补充**：实施中按同一规则处理了对照未覆盖或用法不符的码，以此处为准：
  - `tasks.md` 解析的小写码改为注册码：`malformed-goal` → `GOAL_MALFORMED`、`missing-goal-reference` → `GOAL_REFERENCE_MISSING`、`missing-goal-verification` → `GOAL_VERIFICATION_MISSING`、`missing-goals` → `TASKS_GOALS_MISSING`、`malformed-correction` → `CORRECTION_MALFORMED`、`invalid-disposition` → `TASK_DISPOSITION_INVALID`、`unsupported-task-format` → `TASKS_FORMAT_UNSUPPORTED`、`unknown-goal-contract` → `TASKS_CONTRACT_UNRESOLVED`、`unreferenced-delta-section` → `DELTA_SECTION_UNREFERENCED`、`unreferenced-removed-element` → `DELTA_REMOVED_ELEMENT_UNREFERENCED`；另有 `MISSING_ARTIFACT` → `ARTIFACT_MISSING`。
  - 一码多义按事实拆分：`INVALID_CHANGE` 按名称非法、Change 不存在、已有 Change 无效分为 `CHANGE_NAME_INVALID`、`CHANGE_UNKNOWN`、`CHANGE_INVALID`；Relationship 端点存在但不满足 Kind 约束用 `RELATIONSHIP_ENDPOINT_INVALID`，端点不存在用 `RELATIONSHIP_ENDPOINT_UNKNOWN`；Decision Record 中 Kind 不允许作为 Project Root（`parent: null`）用 `ELEMENT_PARENT_MISSING`，具名父 Element 查不到用 `ELEMENT_PARENT_UNKNOWN`；全局配置键路径语法无效用 `CONFIG_KEY_INVALID`，语法合法但未登记用 `CONFIG_KEY_UNKNOWN`，`config get` 与 `config set` 一致；交互式选择中 Element Contract 列表不完整用新码 `CONTRACT_DISCOVERY_FAILED`，`CHANGE_DISCOVERY_FAILED` 只用于 Change 发现失败。
  - 新增 `MODEL_TRANSACTION_VERSION_UNSUPPORTED`：见第 5 节的恢复文件版本。
- **不改**：来自 `yaml` 库、原样透传的码（`BAD_COLLECTION_TYPE`、`BAD_DIRECTIVE`、`KEY_OVER_1024_CHARS`、`NON_STRING_KEY`、`TAG_RESOLVE_FAILED`）。
- **范围**：`src/utils/diagnostic-registry.ts` 与全部产生、匹配这些码的代码；测试；写作指导、项目文档与模型中按字面引用的码。不保留旧码别名。

### 4. 模型三态改名与 “Formal” 概念名

- **取值与字段**：状态取值 `formal` → `current`（如 `arch check --json` 的 `scope.model`、诊断 `source`、Candidate 的 `comparison.baseline` 与 `counts`），`formal-only` → `current-only`，`formal-model-invalid` → `current-model-invalid`；字段 `formalFingerprint` → `semanticModelFingerprint`。
- **内部名称**：`formalRoot`、`formalDiagnostics`、`readFormalBaseline`、`formalBaselineDiagnostics`、`src/core/model/formal-state.ts` 等以 formal 指代当前 Semantic Model 的内部名称在同一 Change 内一并改名，改名方式由 Apply 决定。
- **文本**：CLI 文本、写作指导、项目文档与 Semantic Model 正文中的 “Formal”（含 formal model、formal source、正式模型等变体）按 `docs/glossary.md` 改为 current Semantic Model，不致歧义时写 Semantic Model。模型部分由脚本做精确替换生成 Delta（见第 8 节）。术语表中“现为 `formal`”一类过渡说明随之更新。

### 5. 持久化格式

持久化文件中需要改名的只有两处，其余（Decision Record、配置、`.git-isolation.json`、`candidate.yaml`、Delta 与模型 frontmatter）已符合约定：

- Change 的 `.quality.json`：`opt.disposition` 取值 `not_performed` → `not-performed`（`status` 输出已用 `not-performed`）。CLI 只回读活动 Change 的质量记录。
- `.xirang/history/builds/*/promotion.yaml`：`previousFormalFingerprint` → `previousSemanticModelFingerprint`。CLI 只写不读，旧文件不受影响。

Candidate 提升中断时用于恢复的临时文件 `semantic-transaction.json` 属于内部实现，不算持久格式，字段随内部名称一起改为 `semanticModelFingerprint`、`currentModelRootAbsent`（Apply 时补充）。旧版 CLI 中断留下的恢复文件要先用旧版 CLI 完成恢复，再升级。恢复文件的 `schemaVersion` 升为 2；新 CLI 遇到其他版本时，在任何恢复或清理之前以 `MODEL_TRANSACTION_VERSION_UNSUPPORTED` 停止并原样保留恢复文件、暂存区、备份与历史，不读取旧格式（Review 补充：旧恢复文件按新格式恢复会删掉旧备份中的 `views/`）。

用户项目不提供迁移工具，也不针对旧值给专门诊断：changeset 写明手动把活动 Change `.quality.json` 中的 `"not_performed"` 改为 `"not-performed"`。受影响的只有记录过不执行 Opt 的活动 Change，范围极小，与 `contract-syntax-simplification` 的处理一致。

### 6. 诊断与文案

- **诊断结构**：输出层已经统一为小写 `level` 与 `suggestion`。内部仍写作 `'ERROR'`、`'WARNING'`、`severity`、`fix` 的地方改为 `level: 'error'` 等与 `suggestion`，并删除 `src/utils/output.ts` 中对这些旧写法的兼容转换。
- **hooks**：对外键 `when`、`consumer` 不变，内部字段 `guarantee`、`location` 改为同名。
- **文案**：帮助、消息与诊断全部使用英文（约 18 条中文消息，位于 `delta.ts`、`expected-model-writeback.ts`、`update.ts` 等），并按 `docs/cli-conventions.md` 修订句式（一句话、无前缀、`Cannot …`）、字面值反引号、`suggestion` 与枚举可选值。工作清单为术语调研 `.xirang/docs/terminology-audit/cli-prompt-terminology.md` 的 K、M、N、P 组。`cli` 的 Contract 写明这一要求并引用约定文档，不复述细则。
- **不改的名称**：命令名与选项名（只修订说明文字）；用途不同的同名键（Review 与 Opt 的 `scope`——后者写入质量记录，改名会增加持久化改名；派工 context 与 Record `context`；派工 `kind` 与 Element Kind）；含义不同的状态取值（`done` / `ready` / `blocked` 与 `complete` / `incomplete`；`not-performed` / `not-run` / `skipped`）；`version` / `generatedBy` 与补全内部枚举。

### 7. 写作指导与生成副本

修改 `guidance/` 源文件，生成副本（`.xirang/references/`、`.pi/skills/`、`.pi/agents/`）由仓库内 CLI 的 `node bin/xirang.js update --force` 重新生成：

- **Views 删除**：
  - `build/authoring.md`：删除 `authored-view` 表格行、`include` / `exclude` / `of` 说明、“A `views/` unit has no body.”、默认命名中的 `views/<view identity>.md`，以及决策与编写顺序中的 Authored View(s)。第一处经用户逐处确认。
  - `model/decomposition.md`：第 2 条纯删除末句 “when grouping merely presents the same set of concepts, use a View instead of duplicating Elements or Contracts.”（用户确认，不补指向 Relationships 的替代说法）；第 3 条 “cross-view” 改为 “cross-perspective”。
  - `model/context.md` 的分区路径与默认命名、`artifacts/semantic-delta.md` 的描述、分区列举、字段行、单元说明与模板块、`build/promotion.md` 的目录检查：删除 `views` 相关内容。
  - 项目分解技能 `.pi/skills/xirang-project-decomposition/SKILL.md`：“它不是 View/呈现投影层”改为“它不是呈现投影层”。
  - CLI 内置的 Delta / Candidate 模板与 `definitions/change-artifacts.yaml` 的 generates glob 中同类内容一并删除。
  - 确认的措辞见 Decision Record 条目 `guidance-build-authoring-views`、`guidance-decomposition-view` 与 `guidance-views-mechanical`。
- **Formal、错误码、诊断级别**：按第 3、4、6 节机械替换（如 `skills/propose.md` 的 four-partition 改为 three-partition）。
- 用户说明：随已确认决定产生的机械修改不逐处询问；`explore.before` 钩子的逐处确认只针对提示词的主要修改。

### 8. 息壤自身模型的 Semantic Delta

Delta 由脚本生成：先按逐元素的精确编辑删除 Browser、Views、`arch export` 与呈现字段的描述，再全局替换旧错误码、“Formal”变体、“四分区”与诊断级别大写写法；Section 标题因替换改变时表达为 REMOVED 旧标题与 ADDED 新标题。

- **删除**：18 个 Element——`web` 子树（`web`、`semantic-browser`、`xirang-contract-delivery`、`xirang-diff-overlay`、`diff-overview-navigation`、`text-diff-presentation`、`xirang-projection-service`）、`views` 子树（`views`、`view-composition`、`authored-views`、`full-model-view`、`view-presentation`、`text-presentation`、`visual-presentation`、`full-model-layout-selection`、`nested-container-presentation`、`zoom-level-presentation`）与 `arch-export`；Element Kind `browser-specification`；Relationship Kind `supports-presentation` 及其 3 条关系。Kind `perspective` 的正文删除“它不是 View”。
- **修改**：71 个 Element。定义层面的修改包括 `semantic-model`、`interaction-surfaces`、`semantic-delta-entry`、`semantic-validation`、`arch-outline` 等；`interaction-surfaces` 删除“通过 Views 呈现语义信息”“保持呈现方法非独占”“由 CLI、Web 与 Neovim 组成”三个 Section，`cli` 删除 `xirang view` 的两个 Section。
- **Propose 补充**：`cli` 的“统一结果与诊断通道”补写错误码构成与“帮助、消息与诊断使用英文并遵循 `docs/cli-conventions.md`”；`semantic-model`、`metamodel` 补写忽略非标准文件与未知 Kind 字段；`arch-plan-remove`、`expected-command` 的示例原用 `authored-views` 作为示例 identity，改为仍存在的 `arch-search`；`delivery-validation` 的功能组改名 `architecture`，跨平台 GitHub 验证不再列 browser tests 与 vendored 步骤；`explore-brainstorming` 的 “derived views” 改为 “derived projections”。`arch-validate`、`semantic-delta` 中拒绝旧 LikeC4 `extend` 记法的示例描述的是输入拒绝，保留。
- 现有正文中与本次无关的其他旧写法不在本次范围（T10）。

### 9. 自举与实施安排

本 Change 改的是 CLI 输出与少量持久化取值，不改模型语法，所以全局 CLI（来自 main）在实施期间仍能读写本分支的模型与 Change 文件。安排如下：

- 本 Change 自身 `.quality.json` 写入新取值之后（即记录 Opt 时），本 Change 的流程命令统一使用分支 CLI（`node bin/xirang.js`）。
- Review 配对使用分支 CLI 与分支生成的提示词，不混用新提示词与旧输出。
- 合并到 main 后重装全局 CLI；基于旧 main 的其他 worktree 在变基后同样受影响。
- 不新增或运行 CI 任务。

### 风险与缓解

- **改动面大**：删除约 7400 个文件，几百处改名。按目标分组实施与 Review，每组以检索旧名称与全量测试确认。
- **遗漏旧名称**：以 Acceptance Criteria 3 的检索作为门禁，覆盖 `src/`、`guidance/`、`docs/`、`test/`、`scripts/` 与生成副本。
- **Windows 平台**：删除和修改的 CI 不在本次运行，跨平台行为由现有本地测试与后续发布流程覆盖。
- **用户项目升级**：`xirang view`、`arch export` 消失，旧错误码与 `formal` 取值的消费者需要更新；changeset 逐项写明 BREAKING 项与手动迁移方法。

## Acceptance Criteria

1. **Browser 与 LikeC4 已删除**：仓库中没有 `likec4/`；`pnpm build`、`pnpm test`、`pnpm lint` 与 `scripts/test-packed-install.mjs` 在没有 likec4 的情况下通过；`xirang view`、`xirang arch export` 不再是可用命令，补全中也不出现。
2. **Views 与呈现字段被忽略**：含 `.xirang/model/views/` 与 Kind `nodePresentation` / `presentation` 的项目，`check --all`、`arch check` 通过且没有相关诊断，这些文件和字段保持原样；新写的 `promotion.yaml` 不含 `previous.views`。
3. **旧名称不再出现**：在 `src/`、`guidance/`、`docs/`、`test/`、`scripts/`、生成副本与 README 中检索，找不到 `error-code-mapping` 中的旧错误码、诊断级别 `'ERROR'` / `'WARNING'`、取值 `formal`、`formal-only`、`formal-model-invalid`、字段 `formalFingerprint` / `previousFormalFingerprint`、`not_performed`，以及作为概念名使用的 “Formal”（术语表“不推荐写法”一栏除外）。如实记录历史的材料（`docs/reflection/`、旧版样本 fixture）和验证旧值被拒绝的测试不在检索范围内（Apply 时补充）。
4. **持久化取值**：记录不执行 Opt 后 `.quality.json` 写入 `not-performed`；含 `not_performed` 的旧记录读取失败（不做兼容），changeset 写明手动迁移方法。
5. **文案**：CLI 帮助、消息与诊断全部为英文并符合 `docs/cli-conventions.md`；`docs/cli-conventions.md` 含状况词表。
6. **模型与工作面**：`node bin/xirang.js check --change cli-naming-unification` 通过；归档后 `check --all` 除 `test-change-derived-view` 这一已知失败外全部通过；`node bin/xirang.js update --force` 后没有生成差异。
