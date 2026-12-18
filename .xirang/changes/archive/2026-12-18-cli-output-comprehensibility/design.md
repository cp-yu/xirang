## Solution

### 总体结构

本次按一套统一输出约定重做查询类命令的结果形状。共享机制先行，各命令组随后接入：

1. **共享输出层**（`src/utils/output.ts`、`src/cli/index.ts`）
   - JSON 外层固定为 `{success, data?, diagnostics?, guidance?}`，不加 schema 版本字段。
   - 诊断结构为 `{code, level, message, scope, affects?, suggestion?, cause?}`。
   - 诊断 code 收入一张显式注册表常量。`level` 的默认值与具体建议都从注册表按 code 查找，不再按后缀或 switch 兜底。未登记的 code 在测试中失败；运行时意外异常使用 `INTERNAL_ERROR`。
   - 通用兜底建议删除：没有具体建议的诊断不输出 `suggestion`。`suggestion` 保持字符串类型，因为 nvim 会校验。
   - `--json` 的识别放在参数解析之前完成。即使 `--json` 出现在需要取值的选项之后，错误也以 JSON 交付；选项缺值时报 `INVALID_ARGUMENT`。
2. **项目根**
   - 需要项目的命令一律以 `process.cwd()` 为项目根。缺少 `.xirang/` 时报 `PROJECT_ROOT_NOT_FOUND` 并非零退出。
   - `update [path]` 用 Node.js `path.resolve` 与 `path.relative` 确认显式路径仍是当前根，实际只传当前根给刷新操作。其他目录在写入前拒绝；帮助与脚本文档说明先切换目录。`setup [path]` 不变。
   - 诊断提示用 `path.dirname` 逐级向上查找最近的 `.xirang/`，到 `path.parse(dir).root` 为止，只用于给出提示，不切换根。
   - 全局配置、`setup`、`completion`、`--help`、`--version` 不做该检查。需要项目的命令以显式名单常量登记，不按模式匹配。
3. **共享渲染与事实来源**
   - 变化索引渲染器：`src/core/change-diff-renderer.ts` 改为对象级，Section 并入宿主 Element。`expected`、`show`、`validate --preview` 共用它的文本与 JSON 结构。
   - 共享进度函数：`src/utils/task-progress.ts` 同时统计 Goals 与 Required Corrections 并给出 `pendingIds`。`status`、`list`、`archive --abandon` 的进度提示与交互选择菜单都使用它。
   - Relationship 一律表示为 `{source, kind, target}`。文本写 `a --kind--> b`，箭头为真实方向；反向遍历写 `a <--kind-- b`。对外不再出现 NUL 分隔或 `relationship:` 前缀。

### 信息分层与通用规则

信息按性质放在固定位置，同一词在同一命令中只有一种含义。这正是本次要消除的误读根源：原案例中，`expected` 把导航列表 `children` 与变化字段 `fields`、`sections` 并列。

| 性质 | 位置 |
|---|---|
| 状态与内容 | `data` 中按对象组织，每段正文只出现一次（`target`、声明、Contract） |
| 变化 | `change`，只给变化部分的 `before` |
| 导航 | `hierarchy`，带 `basis`；子项用 `membership` 表示归属变化，不复用对象级 `operation` |
| 范围与截断 | `scope`、`result:{total, returned, limit, truncated}` |
| 流程阻塞 | `data.blockers[]`，形如 `{code, message, ids?, owner}`；`owner` 由 code 确定 |
| 调用问题 | 顶层 `diagnostics` |
| 追加指导 | 顶层 `guidance[]`，按来源拆分 |

通用规则：

- **集合与缺失。** 集合字段恒在，没有内容时为 `[]`。对象内可存在但本次未输出的内容，显式写 `included:false`。由命令选项控制的整块输出（`preview`、`edges`/`paths`、`--details` 明细）在未带选项时省略。
- **截断。** 截断片段带 `truncated` 与原长。
- **失败结果。** 失败时不给看似完整的数据。可计算的局部结果须显式标记不完整，例如 `preview.complete:false`。
- **检查类命令。** `validate`、`arch validate`、`record validate`、`extensions check`、`candidate validate` 在 JSON 下成功时返回结论数据（范围、计数、`valid`）。发现问题时退出 1，仍返回 `data.valid:false` 与 `checks`。文本模式成功静默的规则保持不变。
- **文本与 JSON。** 两者是同一数据的两种呈现，标签逐字对应。文本首行说明"这是什么"与结论，多行值缩进，不内嵌 JSON，不出现 YAML 锚点。诊断影响数据时，stdout 末尾加一行 `# N warning(s) affect <path> (see stderr)`。

### 各命令组

完整的目标行为写在 Semantic Delta 的各 Contract 中，此处只说明组织方式与关键取舍。

- **变化范围。**
  - `expected-command`：分为改动列表与详情两级。详情由 `change`、`target`、`hierarchy` 三部分组成，`--all` 时未改动的 Section 只列标题。
  - `show-command`：先输出概况与改动列表，再接 proposal 原文；JSON 增加 `proposal` 字段。
  - `validation-commands`、`arch-validate`：返回 `valid` 与 `checks`。`--preview` 失败时保留可计算部分并标记 `complete:false`。`arch validate` 与 `arch plan-remove` 对未知或非活动 Change 报 `UNKNOWN_CHANGE`。
  - `list-command`：Goals 与 Corrections 分别计数，`changedObjects` 取编译器的对象级口径，日期为 ISO 格式。
  - `cli` 中的写回 Section：结果为 `changed` 与 `ignored`。
- **模型阅读。**
  - `arch-query`：`contract` 改为 `{required, present, sectionCount, included}`。
  - `arch-search`：返回匹配规则、`result`，命中片段带截断标记。
  - `arch-impact`：拆为 containment、relationships、referencedBy 三块，并声明"仅邻接"。
  - `arch-outline`：回显所选内容，JSON 先序排列并删除 `children`。
  - `arch-snapshot`：即 outline 全展开。
  - `arch-plan-remove`：标明分析模式，依赖按类型分组并保留每个 identity。
- **工作流状态。**
  - `status-command`、`artifact-workflow-commands`：分为 formation、implementation、quality、blockers 四块，删除 `isComplete`。
  - `design-record-operations`：显式给出 `binding`；漂移分为"直接相关"与"间接带入"，并收窄阻塞判定范围。
  - `quality-cli-gate`：assignments 合一，删除 `overall` 布尔值，枚举改为小写加连字符。
  - `candidate-commands`：用 `completeness` 与 `valid` 表达状态。
  - `workspace-commands`：文件带状态与类别，`*-check` 带 `operation` 并细分错误码。
- **配置与扩展。**
  - `config-command`：回退值可见；带 `--select` 时只报与所选字段相关的诊断；`check` 去重并把结论前置。
  - `extension-mechanism`：`hooks` 列表的字段改名；`--read --json` 按来源拆分；`extensions check` 一次报出全部问题；随成功输出附带的追加指导改放顶层 `guidance`。
- **父级。** `cli` 的"统一结果与诊断通道"承载上述通用约定与项目根规则。`deterministic-operations` 中的相关 Section 同步更新。

### record 漂移范围

当前实现：`src/core/record/baseline.ts` 的 `captureRelevantBaseline` 沿 Relationship 两端与 Kind 递归扩展。实测仓库 6 份旧记录中有 5 份被判为 relevant，变化对象 45～78 个，门禁几乎总是失败。

新的相关范围为：

- 记录显式声明的对象（`relatedIdentities` 与 `structure`）；
- 这些对象的直接 parent 与所属 Kind；
- 与它们直接相连的 Relationship 及其 Relationship Kind。

比较规则：

- 只在当前计算出的范围内比较保存的基准。
- 旧基准中范围外的对象不参与阻塞判定，否则所有旧记录都会因"范围外对象消失"被误判。
- 范围外的变化通过整体模型指纹判为 unrelated，照常报告，不阻塞。
- 已接受的风险：两跳以外但确实影响决策的变化不再阻塞，由 Agent 或用户依据报告判断。

### 关键取舍

| 决定 | 理由 | 排除的方案 |
|---|---|---|
| 一个 Change 覆盖全部查询命令 | 用户决定，避免约定在各命令间再次分叉 | 拆成四个 Change |
| 直接替换旧结构，不加版本字段 | 已知消费者都在仓库内：nvim、测试、`guidance/`；输出的读者是 Agent，不依赖版本描述 | 保留旧字段过渡；在结果中加 `schema` |
| 项目根以当前目录为准 | 不在嵌套项目中静默读取父项目配置 | 向上查找；查找到 git 边界为止 |
| CLI 只给可确定计算的事实与门禁 | 意图判断与授权归 Agent 和用户；Archive 允许在汇报未完成项后经用户批准交付 | 输出"能否交付"一类判断 |
| `review-check` / `opt-check` 不拆分 | 未发现误建 assignment 的案例；用 `operation` 字段让副作用可见 | 新增 `review-assign` / `opt-assign` |
| 保留 `snapshot` 命令名，作为 outline 全展开 | 只维护一套格式，指导文档无须改动 | 两条命令各自修正；删除 `snapshot` |
| `config check` 不做精简模式；未配置字段继续省略 | 现行 Contract 明文规定 | — |

### 迁移

- **一次性切换。** 同一 Change 内同步修改：
  - nvim 集成：`integrations/nvim/lua/xirang/review.lua` 的 `--review` 标识与写回字段 `ignored`，以及 `tests/run.lua`；
  - `guidance/` 源文件（生成面经 `xirang update` 刷新）；
  - `docs/cli.md`、`docs/commands.md`。
- **guidance 修改范围：**
  - `references/cli/use.md`：统一约定要点与字段说明；
  - `references/model/expected.md`：`change`、`target`、`hierarchy` 的含义；
  - `references/model/context.md`；
  - `skills/explore.md`、`apply-change.md`、`archive-change.md`、`propose.md`；
  - `references/records/use.md`、`references/quality/cli.md`；
  - `agents/reviewer.md`、`agents/optimizer.md`；
  - `references/build/*`、`fragments.md`。
- **guidance 写法要求。** 每条完整规则只在负责的 skill 或 reference 中维护；不写为纠正旧行为而加的反向强调。
- **record 漂移。** 已有记录的判定结果随范围收窄自然改变，不迁移记录文件。

### 已确认的提示词修改

以下三处是主要修改，措辞已经用户逐处确认。Apply 可以按实现调整措辞或补齐关联位置，但改变行为意图需要再次确认。

1. **`guidance/references/cli/use.md`**
   - 意图：用一句规则告诉 Agent 每类信息位于哪个字段，避免靠试探确认字段含义。
   - 第二段末句改为："A failed call can still supply usable data; it is marked incomplete when it is."
   - 新增第三段："Results place each kind of information in a fixed field: `change` describes only what changed, `hierarchy` gives navigation context rather than changes, `included: false` marks content that exists but was not returned, `result.truncated` marks a cut list, `data.blockers` lists workflow blockers, and `guidance` carries additional guidance to follow."
2. **`guidance/references/model/expected.md`**
   - 意图：说明 `--all` 只列未改动 Section 的标题，并说明 `expected` 特有的三块内容；明确 `hierarchy` 不表示子元素发生了变化。
   - 第二段末尾追加："`--all` lists unchanged Sections by title only; read their identity when you need their text."
   - 新增第三段："In each object, `target` is the expected content, `change` lists only what this Change modifies, and `hierarchy` shows the expected parent and children with their membership changes; `hierarchy` does not mean those children changed."
3. **`guidance/fragments.md` 的 Configuration use 段**（生成到 `xirang-common`，与 `skill-generation` 的 Contract 一致）
   - 意图：追加指导已从 `data.hooks` 移到结果顶层的 `guidance`，并按点和来源分项。
   - 原句 "When a CLI result includes a `hooks` section, follow it as that point's guidance." 替换为 "When a CLI result includes `guidance`, follow each entry as its point's guidance."

其余指导改动是机械同步，不改变行为意图：

- `model/context.md` 中 impact、outline 的新输出名称；
- 各阶段 skill 改读 `status` 的新字段；
- Optimizer 指导中 changed-files 的说明；
- `docs/`。

### 平台

- 项目根提示、`changed-files` 路径与 record 文件定位都通过 Node.js `path` API 处理。输出为项目相对 POSIX 表示，Windows 含空格路径与 POSIX 结果一致。
- 测试中的期望路径用 `path.join` 构造。

### 风险

- **规模大。** 约 22 个 Contract、数十个测试文件。按"共享输出层 → 缺陷修复 → 变化范围 → 模型阅读 → 工作流状态 → 配置"的顺序实施，每组完成后可分组 Review。
- **已安装环境。** 旧生成指导与新版 CLI 不一致时，Agent 会按旧字段读取而出错。升级后需运行 `xirang update` 刷新工作面。
- **漂移收窄的漏报。** 见上文"record 漂移范围"。

## Verification

**持久测试。** 遵循 `.xirang/references/testing/test-quality.md`：行为坏时失败，措辞与排版调整时仍通过。

- **各命令结构。**
  - 改写现有命令测试，断言 JSON 结构与字段语义，不锁文本措辞。
  - 涉及：`test/commands/{expected,show,validate,arch-*,artifact-workflow,record,record-json,quality,candidate*,config,output}.test.ts`、`test/core/list.test.ts`、`test/integration/{hooks-command,workspace-baseline,arch-command,validate-command}.test.ts`。
- **文本与 JSON 一致。** 每个共享渲染器一个测试，断言 `data` 中的关键事实在文本中可见，包括截断信息、`hierarchy` 依据、`included:false`、回退提示。
- **缺陷修复。**
  - 15 项缺陷各一个回归测试。
  - 箭头方向是正确性问题，单独断言该行文本。
  - `validate --preview` 编译失败时：`complete:false` 并带可计算对象；仅 tasks 失败时：`complete:true` 且 `checks.tasks:"failed"`。
- **诊断注册表。** 输出路径中不出现未登记的 code，也不出现 `COMMAND_ERROR`。
- **共享进度。** Goals 全部完成而 R1 未完成时，结果为 `in-progress` 且 `pendingIds:["R1"]`；`status`、`list`、`archive --abandon` 各断言一次结果一致。
- **漂移范围。** 覆盖四种情况：
  - 直接相关对象变化 → `relevant`；
  - 其 parent 或 Kind 变化 → `relevant`；
  - 两跳外变化 → `unrelated`，照常报告、不阻塞；
  - 旧的宽基准记录不因范围外对象被误判。
- **项目根。**
  - 子目录执行报 `PROJECT_ROOT_NOT_FOUND` 并附上层 `.xirang/` 路径；全局配置命令不受影响。
  - 期望路径用 `path.join` 构造。
- **nvim。** `tests/run.lua` 覆盖 `--review` 新标识与 `ignored`。
- **失效测试。** 同一 Change 内改写或删除：
  - 断言 `Element identities:`、`isComplete`、`relevant-drift`、`qualityStatus`、`totalMatches`、`refinementContext` 等旧字段或旧文本的测试；
  - `test/commands/output.test.ts` 中把"无关配置警告随 `--select` 输出"固定为预期的用例；
  - 依赖通用兜底建议文本的断言。
- **权威验证集：** `pnpm test`、`pnpm lint`、`pnpm build` 与 nvim 测试脚本。

**一次性 Agent 行为验证。** 由子 Agent 在隔离副本中运行，结果作为一次性证据，不转为持久测试：

1. **重放原案例。** 沿用 `.xirang/exchange/archive/2026-12-18-enduring-model-authoring/g11/hbP` 的场景（同一 Change 的 Propose 收尾自查），换新版 CLI。观察 Agent 是否仍试探字段含义、为同一信息重复查询或自写脚本核对，对照基线多花的约 3 轮。
2. **埋入真实遗漏。** 同一场景中制造两处错误："计划要改的某 Section 在 Delta 中漏改"与"计划外的 Section 被改"。要求 Agent 用 `expected` 找出两处。
3. **恢复 Apply 时有待办修正。** Goals 全部完成而 R1 未勾选，观察 Agent 能否通过 `status` 发现并向用户报告。
