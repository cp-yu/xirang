# CLI 与提示词用词问题清单

本文记录 CLI 对外文本和 Agent 提示词中现有的用词与格式问题，供后续制定用词规范、统一措辞时参考。概念名的问题与 Semantic Model 密切相关，请与 [Semantic Model 用词问题清单](semantic-model-terminology.md) 对照阅读。

项目目前**没有用词标准**。本文只呈现现状、矛盾和需要决定的选择，不认定哪种写法正确。各词条中的“待决”是需要人来决定的事项；附带的候选只是参考，不是结论。

## 1. 范围与方法

**审查范围**

- **CLI 对外文本**：`src/` 下全部 198 个 TypeScript 文件，只看面向用户或 Agent 的文本，包括：
  - commander 的 description / option / help；
  - 控制台输出、错误与诊断消息、交互提示；
  - 生成的 instructions 与模板字符串；
  - JSON 输出中的字段名和枚举值。
  
  不看变量名和内部注释。
- **Agent 提示词**：`guidance/` 下全部 55 个文件（skills、references、agents、fragments、extensions），以及 `definitions/change-artifacts.yaml`。
- **不在范围内**：
  - 安装到 `.xirang/references/`、`.pi/skills/` 等位置的投影副本；
  - `docs/` 用户文档；
  - 测试代码。

**方法**

1. 把上述文件分成 16 个分片，由子代理逐片审查，每条发现都附 `路径:行号` 和原文引述。审查时以 `xirang-definition.md` 的概念层级为参照，识别与 Semantic Model 定义不一致的用词。
2. 共得到 861 条原始发现，按主题分成 7 组，合并成 432 个词条。合并时剔除了 12 条误报或非用词问题。
3. 跨组的少量重复没有再次合并。标题中带“补充”字样的词条，是对同组另一词条的补充。
4. 中间结果都保存在 `raw/` 下：分片报告、主题分组输入、主题合并结果。本文删去了词条的来源编号，需要追溯到原始发现时，请按 [README](README.md) 中的“追溯方法”查找。

**阅读约定**

- 证据路径中以 `guidance/`、`src/` 开头的是仓库相对路径。裸 `.ts` 文件名指 `src/` 下的文件，可用文件名检索定位。
- “现有写法”括号中的数字是审查发现中引用该写法的行数，只表示量级。
- 行号对应审查时（2026-12-19）的文件版本，请以原文引述为准重新定位。

## 2. 主要问题概览

1. **三层文本使用三种语言，概念名缺少固定对译。**
   - Semantic Model 正文是中文，`guidance/` 提示词几乎全是英文，CLI 输出以英文为主。
   - CLI 中有约 18 处中文文本：`delta` 命令说明、Expected Semantic Model 写回的错误、`view` 与 `update` 的“未找到 Xirang 项目”（M-32、M-46）。
   - 同一概念在三层中各有叫法，比如：archive / deliver / 封存 / 交付（K-23）；artifact / 制品（M-47）；Candidate / 候选（M-35）。
2. **与 Semantic Model 定义用词脱节。** CLI 和提示词沿用了大量定义层级中没有的名称：
   - Delta / semantic difference（K-1）；
   - Section / Acceptance Case，而定义层级是 Requirement / Scenario（K-2、P-2、L-18）；
   - Contract / Specification（K-4）；Formal / formal（K-7、L-7、P-5）；
   - Full Model / Model View / full-model（K-8）；
   - Opt / opt（K-9、L-4、P-6）；Build 的各种指称（K-14、N-13）；
   - expected / target / 目标模型（K-24、L-2）。
3. **大小写与专名不统一。** Change / change、Candidate / candidate、Element / element、Record / record 在同一文件内混用。定义术语何时首字母大写没有规则（M-2、O-9、O-13）。
4. **CLI 消息格式不统一。**
   - 引用命令、选项和标识符时，单引号、双引号、反引号、不加引号并存，还有弯引号（M-1、M-63）。
   - 错误前缀有 `Error:`、`✗`、无前缀几种（M-18）；失败句式有 Could not / Unable to / Cannot / Failed to 几种（K-28、M-23）。
   - 句首大小写和句末标点不一（M-4、M-5、M-19、M-60）；有的失败消息附修复建议，有的不附（M-24、M-53）。
   - 错误码被重复写进消息正文（M-22）；面向 Agent 的指令嵌在用户看到的错误消息里（M-69、Q-21）。
5. **对外命名不统一。**
   - 错误码与警告码的构成规则不一（M-7）；诊断级别的键名和取值大小写不一（M-3）。
   - 状态枚举有 done / ready / blocked / complete，“未执行”有 not-performed / not-run / skipped 等（P-15、P-16）。
   - 同一个选项在不同子命令中含义不同（P-28）；选项名与说明对不上（P-26）。
6. **提示词风格不统一。**
   - 禁止式措辞有 MUST NOT / Do not / Do NOT / Never（O-1）；强度词有 MUST / SHALL / must（O-3、K-3）。
   - 引用 skill 的格式不一（O-14）；元词汇 guidance / guide / instruction / method / template 混用（O-6）。
   - 标题层级和命名不一（O-4）；长句里堆叠多个条件（L-10）。
7. **提示词中存在未定义的专名和直译复合词。** 例如 Guarantee check（L-8）、common（L-12）、Evidence 等大写专名（L-29），以及 checked-goal progress、generated-surface consumers 等（L 组后段）。
8. **OpenSpec 时期遗留。**
   - `proposal.md` / proposal（Q-1）、artifact（Q-2）、spec / Specification（Q-4）、workflow / schema（Q-5、Q-6）、capability（Q-28）；
   - PowerShell 补全函数名仍以 `OPSX` 为前缀（M-73、Q-3）。
9. **实现细节暴露给用户或 Agent。** 例如：
   - manifest / marker / writer / owner 等内部机制词（Q-11）；
   - camelCase 内部键名直接出现在人读文本中（Q-12）；YAML 解析器术语（Q-13）；
   - 原始对象经 `JSON.stringify` 拼进消息（Q-18）；Git 内部术语（Q-17）；内部诊断码直接输出（Q-34）。

## 3. 待决事项汇总

### 3.1 策略层面

| 编号 | 待决事项 | 相关词条 |
|---|---|---|
| R1 | CLI 输出语言：统一英文、统一中文，还是按场景区分（例如 Agent 消费的输出用英文，人读提示跟随 locale）；现有中文文本如何处理 | M-32、M-46 |
| R2 | 概念名与 Semantic Model 对齐：CLI 与提示词是否一律使用定义层级名，简称规则是否与 Semantic Model 文档中的 P4 一致；是否维护一份中英对照表，供三层共用 | K 组、L 组，以及 Model 文档的 P1、P2、P4 |
| R3 | 大小写规则：定义术语是否首字母大写（Change、Element、Candidate、Record），小写形式是否只用于普通名词或标识符 | M-2、O-9、O-13 |
| R4 | 引用格式：命令、选项、路径、标识符、枚举值在纯文本输出和 Markdown 提示词中分别采用什么引用形式；是否禁用弯引号 | M-1、M-63、O-14、O-16 |
| R5 | 错误消息模板：前缀、首词（Invalid / Unknown / Unsupported / Cannot…）、句首大小写、句末标点、错误码的位置、是否必须附修复建议和可选值、是否允许嵌入面向 Agent 的指令 | K-28、M-4、M-18、M-22、M-23、M-24、M-48、M-69、M-70 |
| R6 | 对外命名规范：JSON 字段名的大小写风格、枚举值写法（kebab / snake / 大写）、错误码构成规则（域前缀 + 语义）、状态枚举的统一词表 | M-3、M-6、M-7、P 组 |
| R7 | 提示词写作风格：对 Agent 的称呼、强度词体系（与 Model 文档 P3 是否统一）、禁止式措辞、步骤编号与标题层级、句长与条件拆分 | O-1、O-3、O-4、L-10 |
| R8 | 提示词元词汇：skill / reference / guidance / instructions / template 的定义，以及 skill 的引用格式 | O-6、O-14、L-12 |
| R9 | 遗留词处理：`proposal.md`、artifact、spec / Specification、workflow、schema、capability、`OPSX` 前缀，逐个决定保留并定义、替换还是删除（与 Model 文档的 P6 联动） | Q 组中标“遗留”的词条、M-73 |
| R10 | 实现细节暴露边界：哪些内部词（manifest、marker、partition、FQN、camelCase 键、Git 术语）可以出现在用户或 Agent 文本中 | Q 组中标“实现外泄”的词条 |

### 3.2 核心术语（CLI / 提示词侧）

| 概念 | CLI / 提示词中的写法（节选） | 词条 |
|---|---|---|
| Semantic Delta | Delta、delta、semantic difference、entries、index | K-1、L-9 |
| Requirement / Scenario | Section、Acceptance Case、acceptance scenario | K-2、L-15、L-18、P-2 |
| Element Contract | contract、Contract、Specification | K-4、M-8 |
| 已生效的 Semantic Model | Formal、formal、model、semantic directory、architecture | K-7、L-7、P-5 |
| Model View | Full Model、full-model | K-8、N-38 |
| Optimization | Opt、opt、Optimizer、optimizer | K-9、L-4、P-6 |
| Expected Semantic Model | expected、target、target semantics、目标模型 | K-24、L-2、M-67 |
| Agent Exchange | Exchange、isolation record、checkout、worktree | K-12、L-3、N-45 |
| Agent 工具集成 | AI tool、tool、workflow、skill | K-13 |
| Record | Record、record、Build Record、bound Record | K-15、O-2 |
| 归档 / 交付 | archive、deliver、delivery | K-23、N-18、L-14 |
| 工作区 / 项目根 | workspace、Project Root、Xirang 项目、checkout | K-5、L-21 |

## 4. 如何使用本文

- **制定规范**：先与 Semantic Model 文档一起决定共用的术语和对照表（R2），再按第 3 节的其余事项决定 CLI 与提示词各自的格式规范。
- **修订文本**：按代表证据定位原文。每个词条只保留不超过 4 条代表证据；修订前请用 grep 全量检索，避免遗漏。CLI 文本改动可能影响测试断言和 JSON 消费方，改名前需要评估兼容性。
- **评审新改动**：新增 CLI 文案或提示词时，对照本文检查是否引入了新的写法变体。

## 5. 详细清单

### K. CLI 对外文本中的概念叫法

CLI 输出、报错、帮助文本中同一概念的不同叫法，以及与 Semantic Model 定义用词的差异。

#### K-1 Semantic Delta / Delta（及其他简称）

- 现有写法：Semantic Delta（全称，约 4 处/3 分片）；Delta / delta（约 12 处/6 分片，如 `Delta 源文件`、`change must have at least one delta`）；Element Delta、Relationship Delta、`${entity} Delta`、delta unit（自造组合）；DeltaPlan；semantic difference（`--preview` 文案）
- 代表证据：`src/core/model/delta.ts:249`「${outcome.entity} delta unit requires an operation」；`src/commands/delta.ts:8`「写回 Delta 源文件」；`src/cli/index.ts:187`「Show the Change semantic difference」；`src/core/validation/constants.ts:11`「CHANGE_NO_DELTAS: 'Change must have at least one delta'」
- 问题：定义层级中该概念名为 Semantic Delta（`xirang-definition.md:27`「2. Semantic Delta」）。输出与代码以 Delta、delta、semantic difference、delta unit 等指代同一对象，全称与简称并用，无统一名。
- 待决：统一为 Semantic Delta（全称）；或 Semantic Delta 首次全称、之后短名 Delta 并在词表定义；`semantic difference` 是否改为 Semantic Delta。

#### K-2 Section / Acceptance Case 与定义层级 Requirement / Scenario

- 现有写法：Section（约 15 处/6 分片）；Acceptance Case（约 6 处/4 分片）；JSON 字段 `sections` / `acceptanceCases`；`name` 与 `title` 对同一字段混用（`parser.ts:151`）；定义层级仅有 Requirement / Scenario。
- 代表证据：`src/commands/arch/query.ts:110`「### Section: ${section.title}」；`src/core/validation/constants.ts:10`「Element Contract must have at least one Section」；`change-compiler.ts:230`「would change its Section or Acceptance Case boundaries」；`xirang-definition.md:14`「└── 4. Requirement」
- 问题：定义层级中 Element Contract 下的条目为 Requirement，其下为 Scenario（`xirang-definition.md:14–15`，并见 :125「Scenario 是 Requirement 的规范性组成」）。输出、错误与 JSON 字段一律使用 Section / Acceptance Case，与定义不对应，且未在分片内说明对应关系。
- 待决：对外统一为 Requirement / Scenario；或保留 Section / Acceptance Case 并在词表声明为定义名的别名；JSON 字段是否随之改名。

#### K-3 规范性措辞（SHALL / MUST / must / requires / 必须 / Use / cannot）

- 现有写法：`SHALL NOT`（1 处，`validator.ts:174`）；must（约 30 处）；requires / Requires（约 12 处）；`must not`、`do not support`、`is not delivered`、`cannot`、`may only`、`Never`、`Do not`；祈使句 `Use` / `Supply` / `Provide` / `Select`；`Expected a non-empty`；中文「必须」（`expected-model-writeback.ts:64`）
- 代表证据：`src/core/candidate/validator.ts:174`「Candidate source SHALL NOT contain symlinks.」；`src/core/model/delta.ts:131`「must declare an operation」；`src/core/quality/input.ts:22`「--assignment requires a positive integer.」；`src/commands/workspace.ts:51`「Use --assign - or --assignment <id> [--resume].」
- 问题：同类约束用语强度与形式不统一，同一文件内同时出现 SHALL NOT、must、requires、祈使句；中文用「必须」，英文无统一强度词。`section-text.ts:73` 的规范检测只识别 SHALL/MUST，与提示词中的规范词集合不一致。
- 待决：定义统一的规范强度词表（如 SHALL/MUST/SHOULD/MAY 及中文对照）并决定用户文本是否大写；或分场景约定（用户文本 / 代码注释）。

#### K-4 Element Contract 的别名（contract / Specification / Contracts）

- 现有写法：Element Contract（全称，约 2 处）；contract / Contract / Contracts（子串约 55 处，含标识符）；`## Specification`（语法标题）；`## ... Sections` / `### Section:`（生成的 Markdown）；contract-id；Contract-bearing Element；ContractElement（标识符）
- 代表证据：`src/commands/validate.ts:126`「All Element Contracts」；`src/core/model/parser.ts:286`「Element kind ${identityLabel(identity)} has no explicit contract」；`src/core/completions/templates/zsh-templates.ts:25`「# Use xirang __complete to get available Element Contracts」；`src/core/completions/types.ts:66`「'contract-id': Complete with Contract-bearing Element IDs」
- 问题：定义层级概念名为 Element Contract（`xirang-definition.md:13`「3. Element Contract」）。输出与代码用 contract、Specification、Sections 等指代同一对象；其中 `parser.ts:286` 的 contract 指 kind 的策略字段，与对象概念不同名同词。
- 待决：对外统一 Element Contract（全称首次出现后可用 Contract 短名，并在词表声明）；`## Specification` 是否保留为语法名；kind 的 contract 策略字段是否改名。

#### K-5 工作区 / project root（workspace、Project Root、Xirang 项目）

- 现有写法：工作区（定义，`xirang-definition.md:71`）；Xirang 项目；workspace（约 10 处）；project root；original project root；Project Root（语义根，大写）；changes directory；setup/candidate 的 `.xirang/candidate` workspace
- 代表证据：`update.ts:67`「未找到 Xirang 项目。」；`src/cli/index.ts:94`「Remove it to set up the workspace」；`src/cli/index.ts:127`「The update path must resolve to the current project root.」；`src/core/record/structure.ts:265`「does not allow Project Root」
- 问题：同一 `.xirang` 所在目录在 setup 中叫 workspace、在 update 中叫 project root、在用户文案中叫「项目」。`Project Root` 在语义模型（语义根，`xirang-definition.md:105`「从 Project Root 开始」）与文件系统根（`assignments.ts:147`「Expected original project root」）中指不同对象。`workspace` 还指 candidate 目录（`workspace.ts:139`）。
- 待决：统一为「工作区」（定义用语）或 project root；`Project Root` 是否仅保留为语义根专名，文件系统根改用 original project root 等；candidate 目录的 workspace 是否改名。

#### K-6 identity / ID（标识符）

- 现有写法：identity（`exchange.ts:198`「A valid Change instance identity is required」）；ID / IDs（`promotion-paths.ts:15`「Invalid Candidate history ID.」）；instance id（`.change-instance-id`）；identity file / isolation record（`protocol.ts:56`）；artifact ID（`definition.ts:92`）；identity 亦指任务编号 G1/R1 与 `element#section` 组合
- 代表证据：`src/core/quality/protocol.ts:56`「Commit the generated identity file before delegation.」；`change-instance.ts:6`「'.change-instance-id'」；`src/core/parsers/task-structure.ts:179`「Duplicate task identity ${id}.」；`xirang-definition.md:95`「identity 是引用语义对象的唯一依据」
- 问题：定义中 identity 指语义对象的稳定身份（`xirang-definition.md:95`），代码中同一词还指任务编号与引用组合键，ID、identity、instance id 混用。 中四种叫法（隔离记录、identity 文件、Exchange identity、instance identity）是否指同一机制，分片未核实，需核对实现。 指出 Change 同时有 name 与 identity，两者关系未说明。
- 待决：统一为 identity（定义用语）或 ID；区分「语义对象身份」与「任务/文件编号」；核实  所列四种叫法是否为同一机制。

#### K-7 Semantic Model 的别名（Formal / model / semantic directory / architecture）

- 现有写法：Semantic Model（定义，`xirang-definition.md:9`）；Formal / Formal model / Formal units / Formal staging / Formal source；semantic directory；model（「Expected and Formal model」）；architecture / architecture validation；Architecture and Specs（欢迎屏）
- 代表证据：`src/core/model/formal-state.ts:38`「Semantic Model unavailable: run xirang setup first.」；`src/core/model/parser.ts:554`「Could not inspect or list semantic directory」；`change-utils.ts:97`「the existing Formal model is not a valid baseline」；`change-sync.ts:65`「Formal units do not reconstruct the Expected Semantic Model」
- 问题：定义只承认 Semantic Model（`xirang-definition.md:9`），层级中没有 Formal。同一对象在输出中分别称 Semantic Model、Formal model、semantic directory、model、architecture；同一句中 Semantic Model 与 Formal 并存（`change-sync.ts:125`）。
- 待决：对外统一为 Semantic Model；Formal 是否保留为内部状态词（如 formal baseline）并定义；architecture 是否与 Semantic Model 区分（见 、）。

#### K-8 Full Model / Model View / full-model（默认整模型视图）

- 现有写法：Full Model（UI label，`view.ts:101`）；full-model（id，`view.ts:100`；保留 identity）；Model View（定义，`xirang-definition.md:165`）；model（定义中的 identity）；semantic-model（source 枚举，`view.ts:272`）；Model Selection（`runtime-projection.ts:37`）
- 代表证据：`src/core/view.ts:101`「label: 'Full Model'」；`src/core/model/delta.ts:202`「Authored View identity full-model is reserved for the default Full Model」；`xirang-definition.md:165`「Model View 是由当前 Semantic Model 确定性派生的默认 View，稳定 identity 为 `model`」；`src/core/view.ts:272`「source: 'semantic-model'」
- 问题：定义中默认视图为 Model View，identity 为 `model`（`xirang-definition.md:165`；层级第 21 行「5. Model View」）。代码与 UI 使用 Full Model / full-model，并将 full-model 作为保留 identity；同一对象另有 semantic-model 与 Model Selection 叫法。
- 待决：统一为 Model View（定义名）或 Full Model（UI 名）；`full-model` 与定义 identity `model` 是否对齐，若不对齐需定义迁移或别名。

#### K-9 Review / Opt / Reviewer / Optimizer（阶段与内部角色）

- 现有写法：Opt（CLI 缩写，如 `quality.ts:52`「Review and Opt history」）；Optimization（定义 `xirang-definition.md:50`、`:309`）；Optimizer（定义 `:66`）；角色名 `review` / `opt`（`workspace.ts:28`）；optimizer.before / reviewer.before（hook id）；Review（阶段，也指一次委派）
- 代表证据：`diagnostic-registry.ts:28`「Only an undelivered Opt assignment can be resumed」；`src/commands/quality.ts:52`「Review and Opt history」；`src/commands/workspace.ts:28`「for (const role of ['review', 'opt'] as const)」；`src/core/hooks/registry.ts:44`「'Optimizer assignment accepted'」
- 问题：定义层级中为 Quality 下的 Review 与 Optimization，Internal Agents 下为 Reviewer 与 Optimizer。CLI 与 hook 中用缩写 Opt / opt，同一 CLI 内 Opt 与 Optimizer 并存；hook 文案「Before checks for any Review assignment」中 Review 既指阶段又指委派，且 Review 与 Reviewer 不对齐。
- 待决：Opt / opt 是否作为对外正式名（或仅作内部 ID）；对外统一为 Optimization / Optimizer 或保留缩写并入词表；Review 指阶段还是委派需区分。

#### K-10 tasks / Goal / corrections（任务清单与目标）

- 现有写法：tasks / tasks.md / tasks file；goals / corrections（进度行与 JSON 字段，`artifact-workflow.ts:197`）；Goal（代码高频英文名，`task-structure.ts:224`）；实施目标 / 适用目标（定义，`xirang-definition.md:223`、`:301`）；INCOMPLETE_GOALS / INVALID_TASKS；checklist
- 代表证据：`src/commands/artifact-workflow.ts:197`「progressLine('goals', implementation.goals)」；`src/core/parsers/task-structure.ts:224`「Expected ## Goals or ## Goals: none before any task content.」；`task-progress.ts:66`「a Change that has no tasks file」；`archive.ts:349`「Warning: tasks.md: ${formatTaskCounts(progress)}.」
- 问题：同一清单（tasks.md）在制品 id、进度行、错误码、JSON 字段中分别称 tasks、goals、corrections、INCOMPLETE_GOALS、checklist。定义层级文本中无 Goal 一词（grep 计数为 0），而是用「实施目标」「适用目标」「Required Corrections」（`xirang-definition.md:223`、`:301`）。
- 待决：统一为 tasks（文件）加「目标 / Goal」与「修正 / Correction」的固定对应；或将 Goal 作为英文专名写入定义；INCOMPLETE_GOALS 等错误码是否改名。

#### K-11 Internal Agents / Agent 层级（main Agent / subagent / Experimenter）

- 现有写法：Internal Agents（定义 `xirang-definition.md:64`）；Agent / Agents；main Agent（诊断文案）；subagent / SubagentTemplate / agentsDir；experimenter / Experimenter（代码角色，`INTERNAL_ROLE_KEYS`）；managed agent file
- 代表证据：`diagnostic-registry.ts:30`「Report the damaged assignment to the main Agent」；`src/core/templates/manifest/registry.ts:23`「INTERNAL_ROLE_KEYS = ['reviewer', 'optimizer', 'experimenter']」；`src/core/templates/workflows/experimenter.ts:4`「export function getExperimenterSubagentTemplate」；`src/core/templates/tool-profile/types.ts:11`「agentsDir?: string;」
- 问题：定义层级仅有 Agent 与 Internal Agents（Reviewer、Optimizer），`xirang-definition.md:57`「4. Agent」、`:64`「4. Internal Agents」。代码中出现定义未列的 main Agent 与 Experimenter 角色，subagent / agent / Internal Agents 在模板层并存。
- 待决：是否在定义中为 Experimenter 与 main Agent（委派方）立名；对外统一 Internal Agents；subagent 是否仅作内部实现术语。

#### K-12 Exchange / Agent Exchange / checkout / worktree（隔离检出）

- 现有写法：Exchange（裸名，约 8 处）；Agent Exchange（定义，`xirang-definition.md:67`）；Exchange checkout / implementation checkout（`assignments.ts:19`「Cannot parse the Exchange checkout isolation record.」）；worktree（`protocol.ts:5`「when the worktree isolation record has not yet been written」）；isolation record / identity file（`protocol.ts:56`）
- 代表证据：`diagnostic-registry.ts:107`「inside the Change's Exchange」；`src/core/quality/assignments.ts:19`「Cannot parse the Exchange checkout isolation record.」；`src/core/quality/protocol.ts:5`「when the worktree isolation record has not yet been written」；`xirang-definition.md:67`「2. Agent Exchange」
- 问题：定义层级名为 Agent Exchange，CLI 与诊断中为裸 Exchange（、 称诊断中共 8 次只写 Exchange）。同一隔离检出在代码与帮助中分别称 checkout、worktree，定义文件统一用「检出」（输入称）。
- 待决：对外统一 Agent Exchange 或允许 Exchange 短名并在词表声明；checkout 与 worktree 二选一或定义区分；隔离记录的名称是否统一。

#### K-13 Agent 集成单位（AI tool / tool / workflow / skill）

- 现有写法：AI tool（`config.ts:10` `aiTools: string[];`，`config.ts:24` `AI_TOOLS`）；tool / tools（`setup.ts:225`「Select tools to set up」）；workflow / workflows（`update.ts:131`「extra workflows installed outside the standard set」）；skill / skillDirName（`registry.ts:44`「skillDirName: 'xirang-apply-change'」）；workflowId（`registry.ts:43`「workflowId: 'apply'」）；slash commands（`types.ts:2`）；Agent 工具集成（定义层级文字，`xirang-definition.md` 第 1–78 行附近，见其「5. Agent 工具集成选择与维护」）
- 代表证据：`src/core/config.ts:10`「aiTools: string[];」；`src/commands/setup.ts:225`「Select tools to set up」；`src/core/templates/manifest/registry.ts:44`「skillDirName: 'xirang-apply-change',」；`src/core/templates/tool-profile/registry.ts:5`「Skills-only workflow surface: command adapter metadata is no longer tracked.」
- 问题：同一组 Agent 集成在 setup 中叫 tools、在 update 中叫 workflows、在 config 中叫 AI tool、在模板中叫 skill。定义称「Agent 工具集成」，代码称 AI tool。`types.ts:2` 注释称 skills and slash commands，`registry.ts:5` 注释称 Skills-only，同目录叙述不一。`workflowId` 为 apply，`skillDirName` 为 apply-change，两者不一致（Apply、Archive 同样）。
- 待决：统一为「Agent 工具集成」或 AI tool；区分 workflow 与 skill 的概念边界；决定是否仍保留 slash command 叙述。

#### K-14 Build（Project Build / Semantic Model Build / build）

- 现有写法：Build（裸用，`src/cli/index.ts:94`「then define the project in Build or the first Change」）；Project Build（定义 `xirang-definition.md:58` 与 `:365`，指 Agent 工作身份）；Semantic Model Build（定义 `xirang-definition.md:35`，指过程）；Project Build Candidate（`src/commands/candidate.ts:81`）；build（`registry.ts:59` workflowId，`xirang-build` 目录名）
- 代表证据：`src/cli/index.ts:94`「then define the project in Build or the first Change」；`src/commands/arch/reader.ts:41`「Propose can form the first Change without running Build」；`src/commands/candidate.ts:81`「Manage the active Project Build Candidate」；`xirang-definition.md:367`「Project Build 是 Agent 构建或重建 Semantic Model 的工作身份」
- 问题：定义中 Project Build 指 Agent 身份而非候选物，Semantic Model Build 指过程；CLI 中 Build 裸用，既不指过程也不指身份；Project Build Candidate 将身份名用作候选物名；build 同时作为 workflow 标识与目录名。
- 待决：CLI 对外用 Project Build 还是 Semantic Model Build；候选物的正式名（如 Candidate Semantic Model）；build 标识是否改名。

#### K-15 Record（决策 Record / Build Record / Archive Record / bound Record）

- 现有写法：Record（裸，`record.ts:39`「Supply the Record using --from <path>」）；Decision Record（`document.ts:157`「A Decision Record must contain at least one entry」）；Build Record（`candidate.ts:144`「no active Build Record was removed」）；Archive Record（`archive.ts:61`「Archive Record destination is not a regular directory」）；bound Record（`archive.ts:159`「Could not restore bound Record files」）；confirmed-design-record（`document.ts:12`，RECORD_ENTITY 常量）；Moved Record（`archive.ts:222`）；「the design」（所指）
- 代表证据：`src/core/record/document.ts:12`「const RECORD_ENTITY = 'confirmed-design-record';」；`src/commands/candidate.ts:144`「no active Build Record was removed」；`archive.ts:61`「Archive Record destination is not a regular directory」；`archive.ts:159`「Could not restore bound Record files」
- 问题：定义只使用 Record（输入称 `xirang-definition.md` 无 Decision Record），代码与输出在同一文件内用 Record 与 Build Record、Archive Record 与 bound Record 交替；`record.ts` 中 entries 指决策条目。
- 待决：统一为「Record」加固定修饰语（如决策 / 构建 / 归档）或固定一种全称；`confirmed-design-record` 是否改为用户可见名。

#### K-16 配置（config / configuration / settings / 全局作用域）

- 现有写法：configuration（`project-config.ts:251`「Project configuration file not found」，`setup.ts:399`「Project configuration:」）；config（`project-config.ts:343`「with xirang config」，`config.ts:69`「Show config file location」）；settings（`config.ts:55`「global tool settings」，`config-fields.ts:48`「Global tool settings: config path/list/get/set/unset/reset/edit (--scope global).」）；global configuration（`config.ts:287`「Resetting global configuration requires confirmation.」）；global management（`config.ts:61`）；Project and Tooling Configuration / 项目配置管理（定义，`xirang-definition.md:329` 与层级第 1–78 行）
- 代表证据：`src/core/config-fields.ts:46`「'Project configuration: .xirang/config.yaml (.yml fallback; .yaml takes precedence).'」；`src/commands/config.ts:287`「Resetting global configuration requires confirmation.」；`src/commands/config.ts:61`「Global management supports only --scope global.」；`update.ts:142`「Removed obsolete global config fields」
- 问题：同一配置概念在 configuration、config、settings、tool settings、management 间切换，全局作用域同时称 global tool settings、global management、global configuration；定义层级使用「项目配置管理」「Project and Tooling Configuration」，代码未与之对应。
- 待决：统一「配置」的对外全称与短名（config 命令名与文案）；全局作用域的统一称谓；与定义的「项目配置管理」对齐。

#### K-17 Change Plan 与 proposal / design / tasks / plan

- 现有写法：Change Plan（定义，`xirang-definition.md:29` 「└── 2. Change Plan」）；proposal / design / tasks（`definition.ts:47`「proposal: [],」、`definition.ts:48`「design: ['proposal'],」，`item-discovery.ts:17`「'proposal.md'」）；plan（诊断 source，`change-plan.ts:52`「source: 'plan'」）；tasks file / tasks.md / checklist（`task-progress.ts:66`、`:78`、`:36`）
- 代表证据：`definition.ts:47`「proposal: [],」；`change-plan.ts:52`「source: 'plan'」；`task-progress.ts:66`「a Change that has no tasks file」；`xirang-definition.md:29`「└── 2. Change Plan」
- 问题：定义层级中 Change Plan 包含 proposal、design、tasks（`xirang-definition.md:223`）；代码以 proposal / design / tasks 作为文件名与 artifact id，以 plan 作为诊断 source。Hook 点 `proposal`、`design`、`semantic-delta`、`tasks` 并列，使 Semantic Delta 与 proposal 处于同级。
- 待决：对外统一 Change Plan；文件名保留 proposal / design 或改名（需考虑迁移）；hook 中 semantic-delta 的层级位置。

#### K-18 artifact / file / object / reference（被清理或保留的磁盘对象）

- 现有写法：artifact（`update.ts:182`「Cannot remove retired artifact」；`update.ts:208`「Removed … retired workflow artifact(s).」）；file（`update.ts:73`「Updated … shared reference file(s).」；`sync-engine.ts:286`「Preserved user-owned file」）；skill directory（`update.ts:194`「Cannot remove retired skill directory」）；object（`sync-engine.ts:347`「move the user-owned object before refreshing this workspace」）；reference（built-in / managed / tool-local / project reference，`sync-engine.ts:147`、`:315`、`:446`）
- 代表证据：`update.ts:182`「Cannot remove retired artifact」；`update.ts:194`「Cannot remove retired skill directory」；`src/core/templates/sync-engine.ts:286`「Preserved user-owned file: ${file}」；`src/core/templates/sync-engine.ts:347`「move the user-owned object before refreshing this workspace」
- 问题：同一文件内对被删除或被保留的磁盘对象分别称 artifact、file、object、skill directory；artifact 在 Change 文档单元、LikeC4 生成文件与缓存产物间另有不同含义（：`definition.ts:55`、`generator.ts:65`、`artifact-cache.ts:34`）。
- 待决：区分「制品（Change 文档单元）」与「磁盘文件」两个词；统一清理与保留对象的称谓；reference 的分类名（built-in / managed / tool-local）是否定义。

#### K-19 改动条目的实体名（entity / object / element-kind / authored-view / declaration）

- 现有写法：change entries（`expected.ts:215`「No change entries.」）；objects（`expected.ts:192`「read selected objects」）；entity（`expected.ts:168`「## ${mark} ${detail.entity} ${detail.identity}」）；element-kind / relationship-kind / authored-view（`expected.ts:47`）；element（`change-diff-renderer.ts:163-164`「element ${object.identity}」）；declaration / hierarchy（`expected.ts:169`、`:173`）；Element / entity（`diagnostic-registry.ts:106` 与 `:101`）
- 代表证据：`src/commands/expected.ts:47`「['element-kind', model.elementKinds], ['relationship-kind', model.relationshipKinds], ['authored-view', model.views]」；`src/commands/expected.ts:168`「## ${mark} ${detail.entity} ${detail.identity}」；`change-diff-renderer.ts:51`「'element-declaration': 'element'」；`xirang-definition.md:207`「Semantic Delta Entry 是 Semantic Delta 的组成单位」
- 问题：对外实体名为小写连字符单数（element-kind、authored-view），定义层级为 Element Kinds、Relationship Kinds、Authored Views（`xirang-definition.md:99`、`:153`），大小写与单复数不一致；字段 `model.views` 与 Authored View 对不上；`element` 指 Element Declaration，与定义中 Element 与 Element Declaration 为不同层级不一致；change entries 与 Semantic Delta Entry 不对应。
- 待决：对外是否采用定义层级名（大小写与单复数）；entity 与 kind 的统一字段名；objects / entries / entity 的通用词。

#### K-20 「列出合法值」的引导语（Available values / Valid X）

- 现有写法：Available values（`setup.ts:167`「Available values: all, none,」，`setup.ts:286`「Available values: ${availableList}」）；Valid tools（`setup.ts:307`）；Tools with skill generation support（`setup.ts:314`）；Valid fields（`config.ts:156`「Valid fields: ${candidates.join(', ')}」）；Valid keys（`config.ts:215`）；available keys（`config.ts:237`「Use "xirang config list" to see available keys.」）
- 代表证据：`src/commands/setup.ts:167`「Available values: all, none,」；`src/commands/setup.ts:307`「Valid tools:」；`src/commands/config.ts:156`「Valid fields: ${candidates.join(', ')}」；`src/commands/config.ts:215`「Valid keys: ${candidates.join(', ')}」
- 问题：同一种「列出合法值」句式使用 Available values、Valid tools、Valid fields、Valid keys、available keys 五种引导语；同一文件（config.ts）内 field 与 key 并用。
- 待决：统一引导语句式（如 Valid X: / Available values:）；field 与 key 二选一。

#### K-21 symlink / symbolic link / link（符号链接）

- 现有写法：symlink（`src/core/candidate/workspace.ts:57`「Candidate source contains a symlink」；`record.ts:37`「Input must be a non-symlink regular file」）；symlinks（`validator.ts:174`「SHALL NOT contain symlinks.」，大写 RFC 2119 词）；symbolic link（`formal-state.ts:18`「must be a directory, not a file or symbolic link.」；`archive-paths.ts:30`）；link / link type（`parser.ts:579`「not a link or special file」；`archive.ts:44`「Cannot determine Windows link type」）
- 代表证据：`src/core/candidate/validator.ts:174`「Candidate source SHALL NOT contain symlinks.」；`src/core/candidate/workspace.ts:57`「Candidate source contains a symlink」；`src/core/model/formal-state.ts:18`「must be a directory, not a file or symbolic link.」；`src/commands/record.ts:37`「Input must be a non-symlink regular file」
- 问题：同一检查在不同文件与错误中写作 symlink、symbolic link、link、non-symlink，无统一名；仅 validator.ts:174 用大写 SHALL NOT，其余用 must 或陈述句。
- 待决：统一对外名（symbolic link 或 symlink）；是否统一为 RFC 2119 大写或小写 must。

#### K-22 Relationship / relation / edge 与层级深度（containment / hops / level）

- 现有写法：Relationship（`validator.ts:234`「Relationship ${label} references undeclared Relationship Kind」）；relation（`validator.ts:225`「Duplicate relation: ${label}」；`impact.ts:277`「scope: relation hops=」）；edge / edges / edge list（`impact.ts:296`「  edges: 」，`impact.ts:300`）；containment (hierarchy, not relationships)（`impact.ts:280`）；depth / hops / level / levels（`impact.ts:297`「(${item.hops} hops)」，`impact.ts:287`「(level ${descendant.level})」）
- 代表证据：`src/core/model/validator.ts:225`「Duplicate relation: ${label}」；`src/core/model/validator.ts:234`「Relationship ${label} references undeclared Relationship Kind」；`src/commands/arch/impact.ts:280`「'containment (hierarchy, not relationships):'」；`src/commands/arch/impact.ts:297`「(${item.hops} hops)」
- 问题：定义层级概念名为 Relationship，同一 validator 与同一 impact 输出中同时出现 relation、Relationship、edge；层级关系称 containment / hierarchy，定义称 Hierarchical Elements（`xirang-definition.md:103`）；深度用 depth、hops、level、levels 四种。
- 待决：统一 relation 与 Relationship，edge 是否保留为展示词；区分「包含层级」（Hierarchical Elements）与「关系」（Relationship）；深度统一为 level 或 hops。

#### K-23 archive / deliver / 封存与交付

- 现有写法：archive（命令与动词：`src/cli/index.ts:167`「Apply and archive a change, or archive an abandoned change」）；archive（`index.ts:96` 指移出旧托管文件）；deliver / delivery（`archive.ts:340`「Cannot deliver a completely empty Change. Add an actual artifact before delivery or use --abandon.」）；delivery archive（`setup.ts:401`）；remove or archive（`candidate/workspace.ts:274`「Explicitly remove or archive .xirang/candidate」）
- 代表证据：`src/cli/index.ts:96`「Archive retired managed files without prompting」；`src/cli/index.ts:167`「Apply and archive a change, or archive an abandoned change」；`archive.ts:340`「Cannot deliver a completely empty Change. Add an actual artifact before delivery or use --abandon.」；`archive.ts:335`「Abandon '${changeName}' and archive it without applying its Semantic Delta?」
- 问题：「archive」一词在 setup --force 中指移出旧文件，在 archive 命令中指 Change 收束，在 candidate 中指移除；同一动作在用户文本中同时称 archive 与 deliver / delivery；定义 Change Closure 中使用「交付」（`xirang-definition.md:317`）。
- 待决：区分「归档 Change」与「交付」的英文名；setup 中移出旧文件是否改用其他动词（如 remove）；`delivery archive` 的对外名。

#### K-24 Expected Semantic Model / 目标模型 / target / expected

- 现有写法：Expected Semantic Model（英文专名，`src/commands/delta.ts:8`）；目标模型 / 完整目标模型文本（`delta.ts:13`）；目标（`expected-model-writeback.ts:180`「目标文本无法解析。」，`:221`「提交的目标内容」）；target（`view.ts:104` `targetUnavailable`，`view.ts:390` `target-only`）；expected（小写形容词「the expected value was kept」，`expected-model-writeback.ts:42`；错误前缀「Expected UTF-8 at line」，`global-config.ts:104`）
- 代表证据：`src/commands/delta.ts:8`「将 stdin 中支持的 Expected Semantic Model 微调写回」；`src/commands/delta.ts:13`「请从 stdin 提交完整目标模型文本。」；`expected-model-writeback.ts:180`「目标文本无法解析。」；`view.ts:104`「targetUnavailable?: boolean;」
- 问题：同一对象（期望的完整模型）在中文输出称「目标模型」「目标」，在英文输出称 Expected Semantic Model 与 target；「目标」在 `expected-model-writeback.ts:180` 指输入文本，在 `:221` 指期望内容；expected 同时作形容词、概念名与错误前缀（`exchange.ts:33`「Expected a regular file」）。
- 待决：统一为 Expected Semantic Model（定义层级名，`xirang-definition.md:293` 使用）并给出中文对应词；`target` 是否保留为 UI 字段名；expected 作为错误前缀与概念名的分界。

#### K-25 rollback / restore / refresh / sync / promotion（写入、撤销与刷新动作）

- 现有写法：rollback（`archive.ts:176`「Archive installation failed and rollback was incomplete」；`transaction.ts:323`「Semantic sync failed and rollback was incomplete」）；restore（`archive.ts:159`「Could not restore bound Record files」）；sync（`transaction.ts:171`「Prepared sync is stale」；`sync-writer.ts:82`「Sync target path collision」）；promotion（`promotion.ts:294`「Promotion history does not match the complete formal preimage.」）；refresh / refreshing / refreshed（`sync-engine.ts:286`「before refreshing this surface.」）
- 代表证据：`src/core/model/transaction.ts:323`「Semantic sync failed and rollback was incomplete」；`src/core/candidate/promotion.ts:294`「Promotion history does not match the complete formal preimage.」；`src/commands/archive.ts:159`「Could not restore bound Record files」；`src/core/templates/sync-engine.ts:286`「before refreshing this surface.」
- 问题：定义层级将 Candidate 到 Semantic Model 的动作称为「提升」（promotion），`xirang-definition.md:265` 使用 sync 却未定义；代码中 Delta 应用亦称 sync；撤销动作 rollback 与 restore 混用；sync-engine 中「重新生成写入」同时称 refresh 与 sync。
- 待决：定义 promotion 与 sync 的关系（同义或两步）；撤销统一 rollback 或 restore；refresh 与 sync 的边界。

#### K-26 baseline / baseCommit（基线与基准）

- 现有写法：baseline（Change 实施基线，`assignments.ts:26`「Missing Change baseline.」；Semantic Model 快照，`document.ts:250`「Missing Semantic Model baseline block」；比较基线，`validator.ts:46`「baseline: 'formal'」）；baseCommit（`command-schema.ts:10`「baseCommit: commitId」；`state.ts:52` 派工起点）；commit（`assignment-result.ts:16`，同一派工起点的另一名）；基准快照（定义，`xirang-definition.md:263`）；legacy baseline（`record.ts:94`）
- 代表证据：`src/core/quality/command-schema.ts:10`「baseCommit: commitId」；`src/core/quality/assignments.ts:26`「Missing Change baseline.」；`src/core/record/document.ts:250`「Missing Semantic Model baseline block」；`src/core/candidate/validator.ts:46`「baseline: 'formal'」
- 问题：同一词 baseline 在 Change 实施基线（commit、branch、checkoutRoot 组合）、Record 内语义模型快照、比较基线（current / formal）三义并用；字段 baseCommit 在 Change 基线与派工起点中指不同值，派工起点在别处称 commit；定义称「基准快照」，与 baseline 未对齐。
- 待决：统一「基线」与 baseline 的对应，并区分实施基线（implementation baseline）与模型基线（model baseline）；baseCommit 与 commit 字段名对齐。

#### K-27 归档状态词（complete / pending / archived / receipt）

- 现有写法：complete（`archive-paths.ts:100`「if (state === 'complete') receipts.push(location);」；`record.ts:94`「(complete: false; legacy baseline)」；`record.ts:240`「Select complete entries (repeatable)」）；pending（`archive-paths.ts:99`「if (state === 'pending') return { pending: location };」；`record.ts:121`「pending ${entries.pending}」；`archive-paths.ts:48`「`.archive-${key}.pending`」）；archived（`archive-paths.ts:133`「choices.set(name, 'archived')」）；receipt(s)（`archive-paths.ts:93`）
- 代表证据：`src/core/archive-paths.ts:99`「if (state === 'pending') return { pending: location };」；`src/commands/record.ts:121`「accepted ${entries.accepted}, excluded ..., pending ...」；`src/core/archive-paths.ts:48`「`.archive-${key}.pending`」；`src/core/archive-paths.ts:133`「else if (result.receipts?.length) choices.set(name, 'archived');」
- 问题：complete 在 Record 输出中表示「全部」或「扫描不完整」，在 archive 中表示「归档完成」，语义相反共用一词；pending 在 Record 中指待决条目，在 archive 中指未完成的归档尝试，并直接进入磁盘文件名；同一完成态在标签、判断与返回字段中分别为 archived、complete、receipts。
- 待决：为 archive 的状态与 Record 条目的状态使用不同词；complete 的语义限定；磁盘标记文件名是否改名。

#### K-28 失败句式（Could not / Unable to / Cannot）

- 现有写法：Could not（`exchange.ts:262`「Could not measure Exchange at」；`write-claim.ts:84`「Could not release ${operation} lock」；`parser.ts:554`「Could not inspect or list semantic directory」）；Unable to（`view.ts:433`「Unable to compile active change」；`view.ts:495`「Unable to build Candidate sources」；`bash-installer.ts:147`「Unable to configure .bashrc for completions:」）；Warning: Could not（`powershell-installer.ts:217`「Warning: Could not configure ${profilePath}:」）；Skipping（同文件 PowerShell 安装器）；Cannot（`archive.ts:340` 等）
- 代表证据：`src/core/exchange.ts:262`「Could not measure Exchange at」；`src/core/view.ts:433`「Unable to compile active change」；`src/core/completions/installers/bash-installer.ts:147`「Unable to configure .bashrc for completions:」；`src/core/completions/installers/powershell-installer.ts:217`「Warning: Could not configure ${profilePath}:」
- 问题：同类失败描述以 Could not、Unable to 或 Cannot 开头；PowerShell 安装器内 Could not 与 Skipping 并存，bash / zsh 使用 Unable to。
- 待决：统一失败句式（Could not / Unable to / Cannot 择一）；是否统一 Warning: 前缀的使用范围。

#### K-29 Candidate（候选语义模型 / 候选项 / change 结果）

- 现有写法：Candidate（`candidate.ts:106`「Validate the complete Candidate」）；Project Build Candidate（`candidate.ts:81`）；Candidate sources（`view.ts:495`）；Candidates（`expected.ts:236`「Candidates: ${error.candidates.join(', ')}」，指可选项列表）；change: 'candidate'（`validator.ts:406`，JSON 字段值）
- 代表证据：`src/commands/expected.ts:236`「Candidates: ${error.candidates.join(', ')}」；`src/commands/candidate.ts:106`「Validate the complete Candidate」；`src/core/candidate/validator.ts:406`「change: 'candidate'」；`src/core/candidate/validator.ts:409`「changeFingerprint: reviewDigest」
- 问题：同一 CLI 中 Candidates 在 expected.ts 指可选项、在 candidate.ts 指候选语义模型；JSON 的 change 字段取值 candidate，与 Change（演进单元）同形。
- 待决：区分通用「候选项」与 Candidate Semantic Model；JSON 字段 change 的取值是否改名。

#### K-30 changes（git 改动）与 Change（演进单元）

- 现有写法：changes（小写，`diagnostic-registry.ts:90`「include the listed changes with --include-dirty」，`diagnostic-registry.ts:37`「before relying on changed files」）；Change（大写，`delta.ts:324`「Keep only one operation for this identity in the Change.」）；All changes（`validate.ts:125`）；change（JSON 键与值，`validator.ts:406`）
- 代表证据：`diagnostic-registry.ts:90`「include the listed changes with --include-dirty」；`src/commands/validate.ts:125`「All changes」；`src/core/model/delta.ts:324`「Keep only one operation for this identity in the Change.」；`src/core/candidate/validator.ts:406`「change: 'candidate'」
- 问题：小写 changes 指工作区中的 git 改动，大写 Change 指演进单元，只靠大小写区分；`validate.ts` 的同一选择列表中 All Element Contracts 与 All changes 写法与大小写不一致。
- 待决：git 改动是否改称 working-tree changes / modified files；Change 与 change 的大小写规范。

#### K-31 范围与派生词（relevant / related / reached / derived）

- 现有写法：relevant（`record.ts:77`「blocking: drift.status === 'relevant'」）；related（`record.ts:79`「related: drift.related,」，`record.ts:147`「Objects in the Record’s related scope changed since it was saved」）；reached（`record.ts:80`「reached: {」，指 related 之外的集合）；derived（`record.ts:134`「if (data.derived) lines.push(yamlText({ derived: data.derived }));」，`record.ts:262`）；Derived Views（定义，`xirang-definition.md:161`）
- 代表证据：`src/commands/record.ts:77`「blocking: drift.status === 'relevant'」；`src/commands/record.ts:80`「reached: {」；`src/commands/record.ts:147`「Objects in the Record’s related scope changed since it was saved」；`xirang-definition.md:161`「Derived View 不作为 Semantic Model 或 Change 的 durable artifact 持久化」
- 问题：范围内以 relevant 与 related 表示，范围外以 reached 表示，reached 无法从字面推出「范围外」，输出中 relevant 与 related 同时出现；record 中的 derived 指结构比对结果，定义中的 Derived Views 指视图派生，同词不同义。
- 待决：统一范围词（如 in-scope / out-of-scope）；derived 字段是否改名。

#### K-32 未执行 / 跳过 / 处置状态词（skip / not performed / disposed / resolved / done）

- 现有写法：skip / skipped（`task-progress.ts:14`「skipped: number;」；`quality.ts:62` 的 `flags.skip` 与 `skipOpt` 导入）；not performed（`quality.ts:62`「Record that Opt did not run」「Required with --not-performed」）；disposed（`task-progress.ts:13`「Disposed [-] items; they count in `total`.」）；resolved / complete / done（`task-progress.ts:63`「? 'resolved' : 'complete'」，`task-progress.ts:28`「'completed' ? 'done' : 'skipped'」）；跳过（定义，`xirang-definition.md:301`）
- 代表证据：`task-progress.ts:13`「Disposed [-] items; they count in `total`.」；`task-progress.ts:63`「return goals.skipped + corrections.skipped ? 'resolved' : 'complete';」；`src/commands/quality.ts:62`「Record that Opt did not run」；`src/commands/quality.ts:79`「--reason requires --not-performed.」
- 问题：同一「已处置但未执行」的状态在注释、字段、枚举值与提示中分别称 disposed、skipped、resolved、complete、done、not performed、跳过，定义中用「跳过」。
- 待决：统一状态名（枚举与文案）；是否区分 skipped 与 not performed 两种语义。

#### K-33 派工动作（read / open / check / assign / delegation）

- 现有写法：read by id（`protocol.ts:42`「Read by id from the original project root」）；opened / created / resumed（`assignment-result.ts:3`「'created' | 'opened' | 'resumed'」）；check（`protocol.ts:36`「`xirang workspace ${role}-check <change>`」）；assign / assignment（`workspace.ts:51`「--assign -」）；delegation（`protocol.ts:56`「before delegation」）
- 代表证据：`src/core/quality/assignment-result.ts:3`「'created' | 'opened' | 'resumed'」；`src/core/quality/protocol.ts:36`「`xirang workspace ${role}-check <change>`」；`src/core/quality/protocol.ts:42`「Read by id from the original project root」；`src/core/quality/protocol.ts:56`「before delegation」
- 问题：按 id 读取已派工单在帮助、JSON 操作枚举和命令名中分别称 read、opened、check；派工本身有 assign、assignment、delegation 三种叫法。
- 待决：统一「派工」的动作动词集与名词（assignment 或 delegation）。

#### K-34 锁与标记（marker / lock / writer）

- 现有写法：marker（`write-claim.ts:70`「If this marker is stale, confirm no ${operation} writer is running」）；lock（`write-claim.ts:84`「Could not release ${operation} lock ${claim}」）；writer（占用者，同上）
- 代表证据：`write-claim.ts:70`「If this marker is stale, confirm no ${operation} writer is running」；`write-claim.ts:84`「Could not release ${operation} lock ${claim}」
- 问题：同一锁目录在同一文件的用户文案中既称 marker，又称 lock，占用者称 writer。
- 待决：统一为 lock 或 marker；占用者名称。

#### K-35 Semantic Browser / Browser / architecture / Specs（定义层级名与代码名）

- 现有写法：Semantic Browser（定义，`xirang-definition.md:77`「3. Semantic Browser」）；browser / Browser（`likec4/definition.ts:5`「BrowserElementDeclaration」，`presentation-adapter.ts:54`「post-layout browser overlay values」）；architecture（`config-fields.ts:21`「'architecture.outline.definitionDepth'」，`config-projection.ts:13`「architecture: {」）；arch（`config-fields.ts:21` 的 scope「arch outline」，`architecture-validator.ts:21`）；Browse Architecture and Specs（`welcome-screen.ts:29`）
- 代表证据：`xirang-definition.md:77`「3. Semantic Browser」；`src/core/likec4/definition.ts:5`「export interface BrowserElementDeclaration {」；`src/core/config-fields.ts:21`「'architecture.outline.definitionDepth'」；`src/ui/welcome-screen.ts:29`「Browse Architecture and Specs」
- 问题：定义层级用完整名 Semantic Browser，代码只用 Browser / browser；architecture 与 arch 在配置键与 scope 文案中不同；Architecture 与 Specs 为 OpenSpec 时期词，定义层级中无此概念。
- 待决：对外是否缩写为 Browser；architecture 与 arch 的对外名；欢迎屏文案是否沿用 Specs。

#### K-36 Definition（概要文本）与 Definition Framing（阶段名）

- 现有写法：Definition（CLI 中的概要文本，`arch/index.ts:74`「Load Element Definitions according to project configuration」，`arch/index.ts:95`「Outline with every Definition, Relationship and the Metamodel (no Contracts)」）；definition 字段（`arch/query.ts:63`「definition: declaration.definition,」）；Definition Framing（定义，阶段名，`xirang-definition.md:40`）；Element Declaration（定义，`xirang-definition.md:91`「Element Declaration 定义其身份、类型、概要及层级位置」）
- 代表证据：`src/commands/arch/index.ts:95`「Outline with every Definition, Relationship and the Metamodel (no Contracts)」；`src/commands/arch/query.ts:63`「definition: declaration.definition,」；`xirang-definition.md:91`「Element Declaration 定义其身份、类型、概要及层级位置」
- 问题：CLI 中 Definition 指 Element 的作者概要文本（JSON 字段 definition），定义层级中该概要归属 Element Declaration，而 Definition 作为词在定义中出现于阶段名 Definition Framing；同词不同义。
- 待决：概要文本的对外名（如 summary / definition）；是否保留 Definition 作为 JSON 字段名。

#### K-37 Unit（语义单元文件）

- 现有写法：Unit（`parser.ts:226`「Unit does not declare a known entity type」，`frontmatter.ts:115`「Unit is missing its frontmatter opening delimiter」）；semantic unit（`parser.ts:600`「Could not read semantic unit」）；Formal source（`parser.ts:579`「Formal source must be a regular file or directory」）；Candidate source entry（`validator.ts:179`「Hidden Candidate entries cannot represent semantic units.」）；delta unit（`delta.ts:249`「${outcome.entity} delta unit requires an operation」）
- 代表证据：`src/core/model/parser.ts:226`「Unit does not declare a known entity type」；`src/core/model/frontmatter.ts:115`「Unit is missing its frontmatter opening delimiter」；`src/core/model/parser.ts:579`「Formal source must be a regular file or directory」；`src/core/candidate/validator.ts:179`「Hidden Candidate entries cannot represent semantic units.」
- 问题：同一类 Markdown / YAML 语义文件在用户文本中称 Unit、semantic unit、Formal source、Candidate source entry、delta unit，无统一名；定义层级中无 Unit 概念。
- 待决：语义文件的对外名（如 Element 文件 / Semantic Unit）；是否写入定义。

#### K-38 补全脚本 / 补全文件（completion script / completion file / completions）

- 现有写法：completion script（`fish-installer.ts:66`「Completion script is already installed (up to date)」，`bash-installer.ts:233`）；completion file（`fish-installer.ts:73`「Unable to read existing completion file at」，`bash-installer.ts:245`）；shell completion（`completion.ts:224`「Uninstalling shell completion requires confirmation.」）；completions（`completion.ts:149`「Restart your ${shell} shell to activate completions.」）；change-or-contract-id / items（`bash-generator.ts:171`，`zsh-generator.ts:245`，`fish-generator.ts:167`）
- 代表证据：`src/core/completions/installers/fish-installer.ts:66`「Completion script is already installed (up to date)」；`src/core/completions/installers/fish-installer.ts:73`「Unable to read existing completion file at」；`src/commands/completion.ts:149`「Restart your ${shell} shell to activate completions.」；`src/core/completions/generators/bash-generator.ts:171`「case 'change-or-contract-id':」
- 问题：同一安装对象在同一 installer 中既称 completion script 又称 completion file；功能名在 completion、completions 与 shell completion 间切换；`change-or-contract-id` 类型在各 shell 函数中名为 items，与类型名无对应。
- 待决：统一对象名（补全脚本 / 补全文件）与功能名；补全类型名与函数名的对应规则。

#### K-39 shell 配置文件（config file / configuration / .bashrc / .bash_profile）

- 现有写法：config file（`completion.ts:171`「const configPath = configPaths[shell] || 'config file';」）；configuration（`completion.ts:238`「`${shell} configuration`」，`completion.ts:241`「Remove Xirang configuration from ${configPath}?」）；Fish configuration（`completion.ts:235`）；~/.bashrc（`bash-installer.ts:319`「To enable completions, add the following to your ~/.bashrc file:」）；~/.bash_profile（`bash-installer.ts:274`「Then add to your ~/.bash_profile:」）
- 代表证据：`src/commands/completion.ts:171`「const configPath = configPaths[shell] || 'config file';」；`src/core/completions/installers/bash-installer.ts:319`「To enable completions, add the following to your ~/.bashrc file:」；`src/core/completions/installers/bash-installer.ts:274`「Then add to your ~/.bash_profile:」；`src/commands/completion.ts:241`「Remove Xirang configuration from ${configPath}?」
- 问题：同一 shell 配置文件在输出中称 config file、configuration、Fish configuration；bash 安装指引中 .bashrc 与 .bash_profile 同时出现，输入称其中一条指引仅在 macOS 警告分支出现（未指明是哪一条），未说明选择规则。
- 待决：统一对象名；bash 配置文件的选择规则，或在文案中说明。

#### K-40 extension / hook point / guidance / knowledge file（扩展与指引文件）

- 现有写法：extension / extensions（`hooks.ts:12`「Inspect extensions」，`hooks.ts:20`「No extensions are enabled.」）；hook point / point（`hooks.ts:25`「List hook points and effective guidance sources」，`config.ts:172`「Read the complete guidance of a point」）；guidance（`hooks.ts:26`「Read guidance for this point」，`candidate.ts:49` 的 `nextSteps: status.guidance`）；knowledge file（`manifest.ts:40`「a hooks map from hook point to knowledge file」，`load.ts:57`「Cannot read knowledge file ${knowledge}」）；guidance file（`config-check.ts:59`「provide a readable guidance file」）
- 代表证据：`src/commands/hooks.ts:25`「List hook points and effective guidance sources」；`src/core/hooks/load.ts:57`「Cannot read knowledge file ${knowledge}」；`src/core/config-check.ts:59`「provide a readable guidance file」；`src/commands/candidate.ts:49`「nextSteps: status.guidance」
- 问题：extension.yaml 中 hooks 指向的同一文件在错误信息中称 knowledge file，在配置检查中称 guidance file；对外 JSON 键 nextSteps 与内部 guidance 对应同一内容，名称不一；extension、hook point、point 并存。
- 待决：统一为 guidance file 或 knowledge file；对外 nextSteps 与 guidance 的对应是否写入词表。

#### K-41 收束阶段（closing / completion / closure）

- 现有写法：closing（`registry.ts:38`「read('propose.after', 'Closing status reported'」，`registry.ts:39`「'Before the closing summary'」）；completion（`registry.ts:45`「Implementation complete, before the completion summary」）；Closure（`workspace.ts:41`「Closure: apply.after when implementation is complete.」）；Change Closure（定义，`xirang-definition.md:315`「## 3. Change Closure」）
- 代表证据：`src/core/hooks/registry.ts:39`「'Before the closing summary'」；`src/core/hooks/registry.ts:45`「'Implementation complete, before the completion summary'」；`src/core/hooks/workspace.ts:41`「Closure: apply.after when implementation is complete.」；`xirang-definition.md:315`「## 3. Change Closure」
- 问题：同一收束阶段在 guarantee 文案中称 closing 与 completion，在 hook 说明中称 Closure，定义中为 Change Closure。
- 待决：统一对外名为 Closure（对齐定义）或保留多词并定义。

#### K-42 诊断条目（issue / problem / diagnostic）

- 现有写法：issue / issues（`config-check.ts:59`「issues.push({ severity: field.path === 'git.commitGuide' ? 'warning' : 'error'」）；problem / problems（`manifest.ts:20`「export interface ExtensionProblem {」，`load.ts:38`「const problems = [...errors, ...warnings];」）；diagnostic（`load.ts:74`「reportDiagnostic(extensionDiagnostic(warning));」）
- 代表证据：`src/core/config-check.ts:59`「issues.push({ severity: ...」；`src/core/hooks/manifest.ts:20`「export interface ExtensionProblem {」；`src/core/hooks/load.ts:38`「const problems = [...errors, ...warnings];」；`src/core/hooks/load.ts:74`「reportDiagnostic(extensionDiagnostic(warning));」
- 问题：同一类诊断条目在 config-check 中称 issue，在 hooks 中称 problem，报告函数称 diagnostic；同一流程（config check）中 issues 与 problems 并存（`config-check.ts:62-63`）。
- 待决：统一诊断条目的名词（issue / problem / diagnostic 择一）。

#### K-43 内置扩展与 kind 字段（kind / builtin / Built-in）

- 现有写法：kind: 'extension' | 'inline'（`load.ts:8`）；kind: 'builtin' | 'project'（`load.ts:60`）；Built-in（`manifest.ts:91`「Built-in extension name mismatch」）
- 代表证据：`src/core/hooks/load.ts:8`「kind: 'extension' | 'inline'」；`src/core/hooks/load.ts:60`「kind: isBuiltInExtension(root, directory) ? 'builtin' as const : 'project' as const」；`src/core/hooks/manifest.ts:91`「Built-in extension name mismatch」
- 问题：同名字段 kind 在同一模块中取两组不同的取值集合；取值 builtin 与人读文案 Built-in 的写法不一致。
- 待决：kind 的取值集合与命名；人读文案是否统一为 Built-in 或 builtin。

#### K-44 partition（Semantic Model 分区）

- 现有写法：partition（`candidate.ts:87`「carrying the four Semantic Model partitions」）；partitions / partition（`artifact-workflow.ts:32`「partitions?: Array<{ partition: string; files: number }>」，`artifact-workflow.ts:213`「`${partition} ${files}`」）
- 代表证据：`src/commands/candidate.ts:87`「carrying the four Semantic Model partitions」；`src/commands/artifact-workflow.ts:32`「partitions?: Array<{ partition: string; files: number }>」；`src/commands/artifact-workflow.ts:213`「`${partition} ${files}`」
- 问题：partition 在对外 help 与 JSON 中出现，定义层级（第 1–78 行）中无此概念；四个 partition 与定义层级中 Semantic Model 的组成之间的对应关系未在输入中说明。
- 待决：是否在定义中引入 partition，或改用已有名称。

#### K-45 前置依赖字段（missingDeps / requires / applyRequires）

- 现有写法：missingDeps（`artifact-workflow.ts:28`「missingDeps: string[];」）；requires（`artifact-workflow.ts:211`「(requires: ${artifact.missingDeps.join(', ')})」）；applyRequires（`artifact-workflow.ts:58`「applyRequires: string[]」，`artifact-workflow.ts:120`「applyRequires: ['tasks']」）
- 代表证据：`src/commands/artifact-workflow.ts:28`「missingDeps: string[];」；`src/commands/artifact-workflow.ts:211`「(requires: ${artifact.missingDeps.join(', ')})」；`src/commands/artifact-workflow.ts:58`「applyRequires: string[]」
- 问题：同一文件中同指前置依赖，JSON 键为 missingDeps，人读输出为 requires，formation 字段为 applyRequires。
- 待决：统一键名与人读词（如 requires / dependencies）。

#### K-46 标准输入（stdin / a pipe）

- 现有写法：stdin（`workspace.ts:20`「Provide one JSON assignment on stdin.」，`record.ts:230`「defaults to stdin」）；a pipe（`record.ts:39`「Supply the Record using --from <path> or a pipe.」）；stdin (-)（`workspace.ts:31`「Create from stdin (-) at the current checkout」）
- 代表证据：`src/commands/record.ts:39`「Supply the Record using --from <path> or a pipe.」；`src/commands/record.ts:230`「defaults to stdin」；`src/commands/workspace.ts:20`「Provide one JSON assignment on stdin.」；`src/commands/workspace.ts:31`「Create from stdin (-) at the current checkout」
- 问题：同一输入通道在 record 中既称 a pipe 又称 stdin，在 workspace 中只称 stdin。
- 待决：统一为 stdin（或 pipe）；`-` 的写法是否在文案中说明。

#### K-47 生成给 Agent 的动词（run / invoke）

- 现有写法：run（`builtin-transforms.ts:27`，带前缀工具生成「run `${invocation}`」）；invoke（`builtin-transforms.ts:30`，无前缀工具生成「invoke ${skill}」）
- 代表证据：`src/core/templates/transforms/builtin-transforms.ts:27`「return action === 'invoke' ? `run `${invocation}」；`src/core/templates/transforms/builtin-transforms.ts:30`「return action === 'invoke' ? `invoke ${skill}」
- 问题：同一 `[[invoke:...]]` 标记，按工具是否带前缀生成不同动词（run / invoke），给 Agent 的指令动词不统一。
- 待决：统一生成动词，或说明差异的依据。

#### K-48 退役配置键与同名有效概念（delivery / propose / profile / workflows）

- 现有写法：delivery（退役键，`config-schema.ts:16`、`global-config.ts:140`「(profile/workflows/delivery)」；有效概念「delivery archive」，`setup.ts:401`）；propose（退役键，`config-schema.ts:16`、`config-schema.ts:41`；有效阶段名，`registry.ts:35` `stage('propose')`）
- 代表证据：`src/core/config-schema.ts:16`「({ propose: _retiredPropose, optimization: _retiredOptimization, profile: _profile, workflows: _workflows, delivery: _delivery, ...config })」；`src/commands/setup.ts:401`「Apply, Quality and delivery archive require a Git checkout.」；`src/core/hooks/registry.ts:35`「stage('propose'),」
- 问题：delivery 与 propose 在配置退役键列表中是旧字段，同时在提示与 hook 中作为有效概念（delivery archive、Propose 阶段）使用，同词两种地位。
- 待决：是否为有效概念改用非退役词；退役键提示的统一文案。

#### K-49 proseLanguage（document language / prose language）

- 现有写法：document language（`setup.ts:366`「Xirang document language (optional, e.g. en, zh-CN, pt-BR)」）；prose language（`setup.ts:399`「Configure prose language」，`project-config-schema.ts:66`「Language for natural-language prose in Xirang artifacts」）；Deprecated alias for proseLanguage（`project-config-schema.ts:71`）
- 代表证据：`src/commands/setup.ts:366`「Xirang document language (optional, e.g. en, zh-CN, pt-BR)」；`src/commands/setup.ts:399`「Configure prose language」；`src/core/project-config-schema.ts:66`「Language for natural-language prose in Xirang artifacts」
- 问题：同一配置键 proseLanguage 在交互提示中称 document language，在摘要与 schema 描述中称 prose language。
- 待决：统一为 document language 或 prose language。

#### K-50 Section 正文（text / body / prose）

- 现有写法：Section text（`change-compiler.ts:252`「is missing Section text」）；prose（`change-compiler.ts:246`「prose[index]」，`change-compiler.ts:245`「extractContractProse(rendered)」，标识符）；bodies（`change-diff-renderer.ts:58`「no bodies」，图例）
- 代表证据：`change-compiler.ts:252`「is missing Section text」；`change-diff-renderer.ts:58`「no bodies」；`change-compiler.ts:245`「extractContractProse(rendered)」
- 问题：同一内容在用户可见错误中称 text，在图例中称 bodies，标识符称 prose。
- 待决：统一对外为 text 或 body；prose 是否仅限代码标识符。

#### K-51 Delta 操作关键字集合（ADDED / MODIFIED / REMOVED / RENAMED）

- 现有写法：ADDED|MODIFIED|REMOVED|RENAMED（Setext 操作识别，`section-blocks.ts:26`）；added / modified / removed（`DeltaPlan` 的类型，`section-blocks.ts:159`「(['added', 'modified', 'removed'] as const)」）
- 代表证据：`src/core/parsers/section-blocks.ts:26`「(?:ADDED|MODIFIED|REMOVED|RENAMED)[ \t]+Sections」；`src/core/parsers/section-blocks.ts:159`「(['added', 'modified', 'removed'] as const)」（grep 核对：`src/` 中 RENAMED 仅出现于 `section-blocks.ts:26` 一处）
- 问题：Setext 识别的关键字包含 RENAMED，而 DeltaPlan 只归类 added / modified / removed，RENAMED 被识别却无归类去向；这是解析行为与关键字集合不一致的问题，已作为用词词条记录。
- 待决：RENAMED 是否为合法操作（若是，需纳入类型与文档；若否，需从识别中移除）。

### L. 提示词中的概念用词

`guidance/` 下 skill、reference、agent 提示词中的概念用词：同义多名与用词不当。

#### L-1 ruling（用户裁定）

- 现有写法：`ruling`（fragments.md:86，1处；定义层级 0 处）
- 代表证据：`guidance/fragments.md:86`「for substantive decisions present the findings and request one user ruling at a time」
- 问题：ruling 为法律式直译用词；同段 source-determined errors 亦生硬；定义层级未用该词。
- 待决：候选「用户决定」或「用户裁定」，并与 decision 统一（见补充）；由人定。

- 补充（decision / ruling / 确认结果）：
  - 现有写法：`rulings`（revision.md:6「Record rulings obtained here」）；`decisions`（revision.md:6「a Review round's decisions」；closing.md:8「the user's decisions during Propose」）；`user rulings`（closing.md:14）；`the record decision`（use.md:6）；`decision`（write.md:12「`decision` (`pending`, `accepted`, or `excluded`)」）；`undeclared`（use.md:41）
  - 代表证据：`guidance/references/propose/revision.md:6`「Record rulings obtained here or handed over from Apply」；`guidance/references/propose/closing.md:14`「after applying any user rulings」；`guidance/references/records/use.md:6`「the record decision」；`guidance/references/records/write.md:12`「`decision` (`pending`, `accepted`, or `excluded`)」
  - 问题：指用户确认结果时 ruling 与 decision 交替使用，无统一定义；decision 又是条目字段（pending/accepted/excluded）、Agent 动作（record decision）与用户确认三义并存。
  - 待决：统一“用户确认”的名称并区分字段值与动作；由人定。

- 补充（ruling / decision）：
  - 现有写法：`User ruling`（common.md:51「1. User ruling: it changes intent the user has confirmed」）；`design rulings`（apply-change.md:38「For design rulings obtained directly」）；`user decision`（propose.md:60「Apply each user decision within its confirmed scope.」）
  - 代表证据：`common.md:51`「1. User ruling: it changes intent the user has confirmed」；`apply-change.md:38`「For design rulings obtained directly, switch to [[skill:propose]] to record them.」；`propose.md:60`「Apply each user decision within its confirmed scope.」
  - 问题：ruling 为直译式裁决用词，与 decision 指同类对象并用。
  - 待决：同第 1 条。

#### L-2 目标模型（Expected Semantic Model）的称谓

- 现有写法：`Expected Semantic Model`（reviewer.md:54、:67；定义层级 9 处）；`target semantics`（optimizer.md:29、reviewer.md:40，2处）
- 代表证据：`guidance/agents/optimizer.md:29`「to read the target semantics」；`guidance/agents/reviewer.md:54`「the Change Plan and the Expected Semantic Model」；`guidance/agents/reviewer.md:67`「For the Expected Semantic Model, give the object's identity」
- 问题：同一份 `references/model/expected.md` 在 reviewer.md 内既叫 target semantics 又叫 Expected Semantic Model。定义层级正式名为 Expected Semantic Model（xirang-definition.md:191 等），target semantics 未入层级。
- 待决：统一为 Expected Semantic Model（与定义一致）；或保留 target semantics 作阅读说明并定义边界。

- 补充（目标模型与现行模型的称谓）：
  - 现有写法：`Expected Semantic Model`、`expected model`、`formal model`、`Formal`（约 15 处，G02 1 分片）
  - 代表证据：`artifacts/tasks.md:15`「the applicable commitments of the Expected Semantic Model」；`artifacts/tasks.md:61`「must resolve their `Contract:` references in the formal or expected model」；`build/authoring.md:35`「the formal model contain still-current behavior」；`build/review.md:12`「the actual Formal comparison and diff」
  - 问题：同一对象在同一分片内大小写与修饰词不稳定，目标模型与现行模型的名称未成对。
  - 待决：统一为「Expected Semantic Model（目标）」与「Semantic Model（现行）」两名；由人定。

- 补充（目标语义的称谓）：
  - 现有写法：`target semantics`（apply-change.md:58；propose.md:75「## Target semantics」）；`target content`（propose.md:77）；`Expected Semantic Model`（propose.md:67；apply-change.md:59）；`expected`（文件名 expected.md，"expected" 一词）
  - 代表证据：`apply-change.md:58`「follow `.xirang/references/model/expected.md` to read the target semantics」；`propose.md:77`「to read the relevant target content」；`propose.md:67`「if the Expected Semantic Model would otherwise fail to express」
  - 问题：文件名为 expected.md，正文小节与句子交替使用 target semantics 与 target content；定义层级正式名为 Expected Semantic Model。“expected” 易被读作“未确定”（输入 指出，但定义层级已采用此名，仅作提示，不建议单独改动）。
  - 待决：同第 4 条。

#### L-3 Agent Exchange 与 Exchange（简称）

- 现有写法：`Agent Exchange`（定义层级 :67、:345）；`Exchange`（reviewer.md:14；isolation-worktree.md:4）；`--exchange-root`（CLI 参数）
- 代表证据：`xirang-definition.md:345`「## 2. Agent Exchange」；`guidance/agents/reviewer.md:14`「under the Exchange」；`guidance/extensions/git/isolation-worktree.md:4`「Keep Exchange at the original project root」
- 问题：定义层级正式名为 Agent Exchange，guidance 直接简称 Exchange，未声明二者等同；参数名又为 exchange-root。
- 待决：统一为 Agent Exchange（首次）+ Exchange（简称）并在术语表声明；或全用全称。

- 补充（Exchange 的指称）：
  - 现有写法：`Exchange`（cli.md:6「identify the Exchange checkout」）；`.xirang/exchange/`（cli.md:6）；`Exchange`（review.md:14「in this Change's Exchange」）；`Exchange`（指 owner / 空 Exchange）
  - 代表证据：`guidance/references/quality/cli.md:6`「identify the Exchange checkout」；`guidance/references/quality/review.md:14`「in this Change's Exchange」
  - 问题：Exchange 既指 .xirang/exchange 目录，又指 Exchange checkout（Git 检出）与 owner；定义层级为 2. Agent Exchange（:67、:345）。
  - 待决：区分目录路径、检出与 Agent Exchange 概念的用词；由人定。

- 补充（Exchange 的指称）：
  - 现有写法：`Exchange`（apply-change.md:63「this Change's Exchange」；archive-change.md:46「any Exchange notices」；archive-change.md:57「**Exchange:** <notices, if any>」）；`--exchange-root <sourceRoot>`（reconcile.md:34）
  - 代表证据：`apply-change.md:63`「establish where the work stands from tasks.md, Git, the Quality status and this Change's Exchange」；`archive-change.md:46`「any Exchange notices or other warnings that affect the user's decisions」；`reconcile.md:34`「`--exchange-root <sourceRoot>`」
  - 问题：定义层级名为 Agent Exchange（:345）；提示词把 Exchange 当作已知概念直接使用，对用户不清楚指哪类信息。
  - 待决：同第 7 条。

#### L-4 Opt / Optimization / Optimizer（阶段与角色缩写）

- 现有写法：`Opt`（optimizer.md:29「Opt deliveries」；apply-change 等，缩写）；`Optimization`（定义层级 :50、:309）；`Optimizer`（定义层级 :66、:401）
- 代表证据：`guidance/agents/optimizer.md:29`「Read relevant prior Opt deliveries only from the `related` array」；`xirang-definition.md:309`「#### 5. Optimization」；`xirang-definition.md:401`「##### 5. Optimizer」
- 问题：定义层级用 Optimization（阶段）与 Optimizer（Agent），guidance 首次出现即用未展开的缩写 Opt；同一对象三种写法并存。
- 待决：统一为 Optimization / Optimizer，缩写 Opt 仅限已展开后使用；由人定。

- 补充（Opt / Optimization / Optimizer）：
  - 现有写法：`Opt`（quality/optimization.md:6「Opt is optional.」；quality/cli.md:6「Opt did not run」）；`Optimization`（optimization.md:4 标题）；`Optimizer`（optimization.md:8）
  - 代表证据：`guidance/references/quality/optimization.md:6`「Opt is optional.」；`guidance/references/quality/cli.md:10`「imported Review and Opt facts」；`guidance/references/quality/optimization.md:8`「The Optimizer finds, selects, implements」
  - 问题：xirang-definition.md 用 5. Optimization（:50、:309）与 5. Optimizer（:66、:401）；分片内以缩写 Opt 作阶段名，首次出现未展开。
  - 待决：同第 10 条。

- 补充（Opt / Optimization）：
  - 现有写法：`Optimization`（apply-change.md:48「5. Optimization」）；`Opt`（apply-change.md:63「an interrupted Opt assignment」；:67「## Review and Opt subagents」）；`xirang-optimizer`（apply-change.md:69）
  - 代表证据：`apply-change.md:48`「5. Optimization — read .xirang/references/quality/optimization.md.」；`apply-change.md:67`「## Review and Opt subagents」；`apply-change.md:69`「`xirang-reviewer` and `xirang-optimizer`」
  - 问题：定义层级用 Optimization（:50、:309）与 Optimizer（:66、:401）；apply-change 中同时出现未展开的缩写 Opt（2 次）与 xirang-optimizer 这一名称。
  - 待决：同第 10 条。

#### L-5 Definition（概念定义 / Element Definition / 展开深度）

- 现有写法：`Element Definition` / `Element Definitions`（model/authoring.md:36；build/review.md:49）；`Definition`（model/authoring.md:44，build/review.md:16）；`Definition loading depth`（configuration/edit.md:9）
- 代表证据：`model/authoring.md:36`「## Element Definition」；`build/review.md:49`「Element Definitions, Element Contracts」；`configuration/edit.md:9`「This is Definition loading depth, not browser expansion or tree cropping」；`build/authoring.md:17`「The concept's identity and boundaries belong to the Declaration's `definition`」
- 问题：定义层级只有 Element Declaration 与 Element Contract（xirang-definition.md:12–13），正文却把 Declaration 的 `definition` 字段称 Element Definition / Definition；configuration 中 Definition 又指展开深度，与层级中 Definition Framing 同词。
- 待决：统一为 Element Declaration 的 `definition` 字段名；展开深度改用其他词；由人定。

- 补充（Element 正文称谓的补充：Declaration 与 Definition 混用）：
  - 现有写法：`Declaration`（context.md:5「query its Declaration」；context.md:11「the complete Declaration of a selected identity」）；`Definitions` / `Definition`（context.md:9、:10；business-specification.md:8）
  - 代表证据：`guidance/references/model/context.md:5`「query its Declaration」；`guidance/references/model/context.md:10`「impact never returns Element Definitions or Contracts」；`guidance/references/model/context.md:9`「expand Definitions, Relationships or Metamodel」
  - 问题：定义层级中 Element 正文为「Element Declaration」（xirang-definition.md:12），context.md 在 :5、:11 用 Declaration，在 :9、:10 用 Definition，且 :10 将 Definitions 与 Contracts 并列。
  - 待决：同第 13 条。

- 补充（Definition 一词两义）：
  - 现有写法：`Definition`（apply-change.md:32「reading Definition before Guidance and Template」）；`file definition`（archive-change.md:18「read the resolved file definition」）；`Declaration/Definition`（explore.md:38「Assess Declaration/Definition impact」）；`complete confirmed target Definition`（explore.md:38）
  - 代表证据：`apply-change.md:32`「reading Definition before Guidance and Template」；`archive-change.md:18`「read the resolved file definition before its instruction and template」；`explore.md:38`「carry the complete confirmed target Definition into the Summary」
  - 问题：apply / archive 中 Definition 指“工件定义文件”，explore 中指概念层级的 Definition（如定义层级 0. Project Definition、6. Definition Framing）。
  - 待决：区分“工件定义”与“概念定义”的用词；由人定。

#### L-6 承诺类词（guarantee / commitment / requirement / rule / Contract obligations）

- 现有写法：`guarantee`（coding.md:6「For each applicable guarantee」）；`commitment`（coding.md:12）；`requirement`（model/authoring.md:58；code-retirement.md:16「The old requirement」）；`normative content`（见补充）；`rule`（model/authoring.md:80「Rules and Acceptance Cases」）
- 代表证据：`implementation/coding.md:6`「For each applicable guarantee」；`implementation/coding.md:12`「When a commitment is ambiguous」；`implementation/code-retirement.md:16`「The old requirement may still be stated」
- 问题：同一类“必须成立的规范内容”在 Contract 语境中同时称 guarantee、commitment、requirement、rule、Contract obligations；其中 Requirement 在定义层级是专名（xirang-definition.md:14、:123）。
- 待决：统一为 Requirement（层级专名）并定义通称，或区分使用边界；由人定。

- 补充（承诺类词与 requirement）：
  - 现有写法：`commitments`（records/compile.md:8「into commitments」）；`Contract obligations`（compile.md:12）；`normative content`（compile.md:8）；`requirements`（records/write.md:16「Use `normative` for requirements」）；`requirement`（records/use.md:8、:11）
  - 代表证据：`guidance/references/records/compile.md:8`「Compile only accepted normative content ... into commitments」；`guidance/references/records/compile.md:12`「do not invent Contract obligations for them」；`guidance/references/records/use.md:11`「requirements that must continue to hold afterward」
  - 问题：同一规范性内容分别称 normative content、commitments、Contract obligations、requirements；requirement 在定义层级为专名（xirang-definition.md:14、:123），records 中为泛称；Contract 与 Element Contract 同词不同指。
  - 待决：同第 16 条。

- 补充（requirement / requirements 一词两义）：
  - 现有写法：`Current user requirements`（build.md:44）；`enduring requirements`（propose.md:67）；`applicable project requirements`（explore.md:61）
  - 代表证据：`build.md:44`「Current user requirements have highest priority.」；`propose.md:67`「the project's enduring requirements」；`explore.md:61`「applicable project requirements」
  - 问题：定义层级 Requirement 为 Contract 级专名（xirang-definition.md:14、:123）；提示词中小写 requirements 泛指用户需求与项目需求，二者重叠。
  - 待决：同第 16 条。

#### L-7 Formal model（现行模型）

- 现有写法：`Formal model`（semantic-delta.md:18，1处）；`Semantic Model`（fragments.md:20、reviewer.md:14）
- 代表证据：`guidance/references/artifacts/semantic-delta.md:18`「MUST NOT be applied to the Formal model」；`guidance/fragments.md:20`「A complete Semantic Model makes clear」
- 问题：定义层级无 Formal 一词（grep 0 处）；同一对象在其他位置统一写 Semantic Model；Formal 为未定义修饰语。
- 待决：统一为 Semantic Model（或「现行 Semantic Model」）；或将 Formal 立为术语并定义。

- 补充（Formal 的名实）：
  - 现有写法：`Formal`（大写名词）；`Formal comparison`（build/review.md:49）；`Formal/Candidate state`（build/promotion.md:17）
  - 代表证据：`build/review.md:12`「Retain the actual Formal comparison and diff」；`build/promotion.md:17`「current Formal/Candidate state」
  - 问题：Formal 大写作名词，定义层级无此词（grep 0 处），读者无法确定其含义；候选替换「当前模型（现行 Semantic Model）」。
  - 待决：同第 19 条。

- 补充（Formal 作为可用性条件）：
  - 现有写法：`When Formal is available`（context.md:5）
  - 代表证据：`guidance/references/model/context.md:5`「When Formal is available, locate the unique Project Root Element」
  - 问题：Formal 为未解释的专有名，Agent 无法判断其指工具、后端还是模式；定义层级无此词（grep 0 处）。
  - 待决：补充其指代（工具、模式或存储位置）或改用定义层级词；由人定。

#### L-8 Guarantee check（未定义专名）

- 现有写法：`Guarantee check`（首字母大写，optimizer.md:45、reviewer.md:42，2处）
- 代表证据：`guidance/agents/optimizer.md:45`「use the Guarantee check to verify affected outcomes」；`guidance/agents/reviewer.md:42`「Use the Guarantee check to independently identify」
- 问题：该专有检查名在本分片与 xirang-definition.md 中均无定义（grep 0 处），读者无法得知其步骤与对象。
- 待决：定义该检查的步骤与对象并入术语表，或改为普通描述；由人定。

- 补充（Guarantee check / Evidence）：
  - 现有写法：`Guarantee check`（review.md:8「with the Guarantee check」；review-findings.md:10）；`Required Corrections`（review-findings.md:16）；`guarantee`（小写）
  - 代表证据：`guidance/references/quality/review.md:8`「with the Guarantee check」；`guidance/references/quality/review-findings.md:10`「Obtain any missing evidence required by the Guarantee check」；`guidance/references/quality/review-findings.md:16`「Track Required Corrections in tasks.md」
  - 问题：大写专名在分片内无定义，与小写 guarantee、corrections 并存；Required Corrections 在定义层级出现（xirang-definition.md:301）。
  - 待决：Guarantee check 定义或改为小写；Required Corrections 与定义层级一致即可；由人定。

- 补充（Guarantee check）：
  - 现有写法：`Guarantee check`（test-quality.md:8「when the Guarantee check requires it」）
  - 代表证据：`test-quality.md:8`「Missing evidence blocks completion when the Guarantee check requires it.」
  - 问题：同第 22 条，在本分片与定义层级均未定义。
  - 待决：同第 22 条。

#### L-9 Semantic Delta 组成单位的称谓（index / entries / Semantic Delta Entry）

- 现有写法：`index`（reviewer.md:40，1处）；`entries`（reviewer.md:40）；`Semantic Delta Entry`（定义层级 :207、:209）
- 代表证据：`guidance/agents/reviewer.md:40`「only an index with no entries means the Change has no Semantic Delta」；`xirang-definition.md:207`「Semantic Delta Entry 是 Semantic Delta 的组成单位」
- 问题：定义层级的组成单位为 Semantic Delta Entry，reviewer 称 index 并用 entries 指代。输入证据行号写作 205，核对后为 207。
- 待决：统一为 Semantic Delta Entry；或区分 index（索引）与 Entry 并定义边界。

- 补充（Semantic Delta 组成单位的称谓）：
  - 现有写法：`Delta Section`（artifacts/tasks.md:39）；`Semantic Delta Entry`（定义层级 :207）；`Semantic Delta`（model/authoring.md:6）
  - 代表证据：`artifacts/tasks.md:39`「Every ADDED, MODIFIED or REMOVED Delta Section」；`xirang-definition.md:207`「Semantic Delta Entry 是 Semantic Delta 的组成单位」；`model/authoring.md:6`「When authoring a Semantic Delta」
  - 问题：定义层级组成单位为 Semantic Delta Entry（其 entity type 覆盖 Element Declaration、Requirement 等，:209）；tasks.md 把 Contract 级变更单位称 Delta Section，层级中无此名。
  - 待决：统一为 Semantic Delta Entry，或在术语中定义 Delta Section；由人定。

- 补充（Delta 的称谓）：
  - 现有写法：`Semantic Delta`（propose.md:43）；`Delta`（archive-change.md:5「its Delta」；archive-change.md:38「validates and applies the Delta」）；`delta`（build.md:32「shared user-facing delta report」）；`units`（propose.md:43「four-partition Semantic Delta units」）
  - 代表证据：`propose.md:43`「four-partition Semantic Delta units」；`archive-change.md:38`「validates and applies the Delta before moving the Change」；`build.md:32`「follow the shared user-facing delta report」；`explore.md:73`「the active Change's Plan and Delta」
  - 问题：同一概念有 Semantic Delta、Delta、delta、units 四种写法；定义层级组成单位为 Semantic Delta Entry（:207），units 在 propose 中指代不明。
  - 待决：统一为 Semantic Delta（Entry）；由人定。

#### L-10 长句与多条件堆叠（句式）

- 现有写法：单句约 470 字符（apply-before.md:1）；单段约 670 字符（isolation-worktree.md:4）；单段约 800 字符（fragments.md:89）
- 代表证据：`guidance/extensions/git/apply-before.md:1`「For branch or worktree, read the one matching reference and follow it after Preparation; record the baseline on the selected checkout before any transfer commit」；`guidance/fragments.md:89`「Errors from deterministic validation or the Change Plan checks block ready-for-apply.」
- 问题：单句或单段堆叠多个条件、操作与理由，执行 Agent 难以逐条核对。非单词问题，但与用词可读性相关。
- 待决：是否规定“每句一个条件、步骤编号化”的写作规则；由人定。

- 补充（长句与多条件堆叠）：
  - 现有写法：单条 bullet 约 1000 字以上（build/review.md:16）；单段 `Run ... after copying. Retain ... Do not reuse a pre-copy digest.`（build/review.md:12）
  - 代表证据：`build/review.md:16`「Review authorization coverage, unauthorized durable semantics, hierarchy, Kinds, Definitions, Definition boundaries against parent/children/siblings, Contracts, mechanism-based Section boundaries, ...」
  - 问题：单条 bullet 承载 20 余项检查，读者难以逐项核对。
  - 待决：同第 28 条。

- 补充（长句与冗余）：
  - 现有写法：三句同义重复（common.md:69）；单句约 400 字符（common.md:57）；同一规则两种措辞（apply-change.md:32 与 archive-change.md:18）
  - 代表证据：`common.md:69`「There is no default waiting budget for a delegated task. A wait timing out is not a task failure. Keep waiting without prompting just because time has passed」；`apply-change.md:32`「Do not copy guidance, configuration or reasoning into artifacts」；`archive-change.md:18`「MUST NOT copy definitions, config projections, or reasoning into artifacts」
  - 问题：common.md:69 三句表达同一“不因等待超时而放弃”；common.md:57 单句承担授权范围、例外与保留三项；同一规则在两处措辞不同。
  - 待决：是否拆分与统一表述；由人定。

#### L-11 Change Plan / Proposal / proposal.md 的称谓

- 现有写法：`Change Plan`（定义层级 :223）；`Proposal`（artifacts/tasks.md:6）；`proposal.md`（artifacts/tasks.md:15）；`Change Plan`（implementation/code-retirement.md:10）
- 代表证据：`artifacts/tasks.md:6`「Implementation goals, Proposal, Design and Contract references」；`artifacts/tasks.md:15`「Start with the improvement goals in `proposal.md`」；`implementation/code-retirement.md:10`「Use the Change Plan and the Expected Semantic Model」
- 问题：定义层级中 Change Plan 承载意图，proposal.md 是其组成（xirang-definition.md:223）；tasks.md 把 proposal.md 与 Design、Contract 并列称 Proposal，且与阶段名 Propose 同形。
- 待决：区分「Change Plan（整体）」与「proposal.md（文件）」并在引用中统一；由人定。

- 补充（Plan / Change Plan / build.md / provenance）：
  - 现有写法：`Change Plan`（records/use.md:10）；`Plan`（records/compile.md:12「retain necessary reasons ... in Plan」）；`build.md`（use.md:35；compile.md:12）；`provenance`（compile.md:12）
  - 代表证据：`guidance/references/records/use.md:10`「The Change Plan captures requirements specific to this Change」；`guidance/references/records/compile.md:12`「retain necessary reasons or evidence in Plan, `build.md`, or provenance」
  - 问题：同一制品在 use.md 称 Change Plan，在 compile.md 简称 Plan；build.md 与 provenance 的归属在本分片未定义，与 Change Plan 的关系不清。
  - 待决：统一为 Change Plan；定义 build.md 与 provenance 的位置；由人定。

- 补充（Plan / plan）：
  - 现有写法：`Plan files`（apply-change.md:57「Read the Plan files among the Change artifact paths」）；`stage plan`（common.md:59「A named or agreed stage plan satisfies the confirmation」）；`planning`（reconcile.md:19「Leave planning any remaining work to Propose」）
  - 代表证据：`apply-change.md:57`「Read the Plan files among the Change artifact paths returned by status」；`common.md:59`「A named or agreed stage plan satisfies the confirmation」；`reconcile.md:19`「Leave planning any remaining work to Propose」
  - 问题：Plan（Change Plan 文件组）与 plan（阶段计划、规划）并存；大小写是唯一区分手段。
  - 待决：统一 Plan（文件组）与 plan（动作或计划）的用词；由人定。

#### L-12 common（共享协议 / 决策规则的 skill 名）

- 现有写法：`common's decision tiers`（explore/return.md:16；explore/summary.md:7）
- 代表证据：`explore/return.md:16`「Use common’s decision tiers」；`explore/summary.md:7`「apply common's decision tiers」；`explore/return.md:14`「Use `.xirang/references/model/context.md` for model questions」
- 问题：“common”在本分片未定义，指代某个共享协议或 skill 名，与 Decision Recording protocol 等称谓无对应。
- 待决：统一为 xirang-common（skill 全名）或具体文件路径；由人定。

- 补充（common 未定义）：
  - 现有写法：`common's Decisions`（review-findings.md:12）；`common's decision tiers`（records/use.md:39；records/write.md:6）
  - 代表证据：`guidance/references/quality/review-findings.md:12`「under common's Decisions」；`guidance/references/records/use.md:39`「Apply common's decision tiers to the findings」；`guidance/references/records/write.md:6`「presented under common's decision tiers」
  - 问题：common 未定义（疑为共享文件或 skill 名）；Agent 无法定位所指决策来源。
  - 待决：写明具体文件路径或章节名；由人定。

- 补充（common）：
  - 现有写法：`common's decision tiers`（propose.md:52「Sort open decisions by common's decision tiers」）；`common's Decisions`（apply-change.md:38「under common's Decisions」）；`common practice`（common.md:52「or from common practice」）
  - 代表证据：`propose.md:52`「Sort open decisions by common's decision tiers」；`apply-change.md:38`「Settle design questions that arise during Apply under common's Decisions」；`common.md:52`「it follows clearly from what the user has already expressed, ... or from common practice」
  - 问题：`common` 既是 skill 名（xirang-common），又是普通词 common practice；common.md 内部与引用处易混淆。
  - 待决：同第 34 条。

#### L-13 Summary 的称谓（补充：Design Summary）

- 现有写法：`ready Summary`（explore/summary.md:6）；`Summary`（explore/summary.md:7）；`Design Summary`（定义层级 :275，仅定义层级）
- 代表证据：`explore/summary.md:6`「Before a ready Summary:」；`explore/summary.md:7`「Correct expression or reasoning errors when the confirmed design determines the answer.」；`xirang-definition.md:275`「它承接 Explore 形成的 Design Summary」
- 问题：guidance 用 Summary，定义层级用 Design Summary（:275）；ready Summary 与 Correct expression 为中文式直译，“表述”指什么需猜测。
- 待决：统一为 Design Summary（与定义一致）或 Summary；候选「在 Summary 可以呈现前：」「修正表述或推理错误」；由人定。

- 补充（Summary / Design Summary）：
  - 现有写法：`Summary`（records/use.md:17「conversation or Summary」；use.md:37「return from Explore without a Summary」；use.md:41「the Summary MUST carry `filename`」）；`Design Summary`（use.md:35「the Design Summary when applicable」）
  - 代表证据：`guidance/references/records/use.md:35`「the Design Summary when applicable」；`guidance/references/records/use.md:41`「the Summary MUST carry `filename`」
  - 问题：定义层级（xirang-definition.md:275）为 Design Summary；records 多数位置省略为 Summary，指代范围未说明是否同一对象。
  - 待决：同第 37 条。

- 补充（Summary 与 Design Summary）：
  - 现有写法：`Design Summary`（propose.md:91，带反引号；explore.md:69「the conversation-only Design Summary」）；`Summary`（propose.md:86「each complete latest record, Summary, and current context」；explore.md:44「the Summary gate」；explore.md:18「Summary review and handoff」）
  - 代表证据：`propose.md:91`「Reuse a confirmed, still-current `Design Summary`」；`propose.md:86`「each complete latest record, Summary, and current context」；`explore.md:44`「the Summary gate」
  - 问题：同一份设计摘要在 Propose 与 Explore 中既叫 Summary 又叫 Design Summary；反引号只在 propose.md:91 出现；定义层级为 Design Summary（:275）。
  - 待决：统一为 Design Summary（与定义一致）；由人定。

#### L-14 delivery（交付物 / 交付步骤）

- 现有写法：`delivery`（约6处，G01 与 G03 两分片）；`opinion`（reviewer.md:26，1处）；`Delivery`（标题与小标题：archive-after.md:1、abandon.md:4「without delivery」）
- 代表证据：`guidance/agents/optimizer.md:51`「Write your delivery, matching the generated Opt delivery schema below」；`guidance/agents/reviewer.md:26`「`paths.delivery` for the opinion」；`guidance/extensions/git/archive-after.md:1`「# Git Delivery」
- 问题：Agent 交付文件在 optimizer 称 delivery，在 reviewer 称 opinion，字段名仍是 delivery；“delivery”另指 Git 归档后的交付步骤。定义层级用「独立意见」（xirang-definition.md:289）、「原始交付」（:347）、「优化交付」（:297），未用 delivery 作名称。
- 待决：统一为「交付」系列并区分交付文件与交付步骤；或统一为「独立意见」；需人定边界。

- 补充（delivery / opinion / finding / reported）：
  - 现有写法：`delivery`（quality/review.md:14「matching each delivery to its assignment」）；`opinion`（quality/review.md:18「Import each returned opinion」；review-findings.md:4「# Handling Review Opinions」）；`Distinguish what was reported`（review-findings.md:10）；`delivered` / `imported`（cli.md:10）
  - 代表证据：`guidance/references/quality/review.md:14`「Run imports in the implementation checkout after matching each delivery to its assignment」；`guidance/references/quality/review.md:18`「Import each returned opinion with the CLI as it arrives」；`guidance/references/quality/review-findings.md:4`「# Handling Review Opinions」
  - 问题：同指 Reviewer / Optimizer 的返回结果，分别称 opinion、delivery、finding、reported 项；文件名用 findings、标题用 Opinions。
  - 待决：同第 40 条。

#### L-15 验收用例的称谓（Acceptance Case / acceptance scenarios / outcomes / examples）

- 现有写法：`Acceptance Case`（model/authoring.md:80、86）；`acceptance scenarios`（model/authoring.md:32）；`acceptance outcomes`（explore/return.md:14；explore/summary.md:11）；`examples`（model/authoring.md:78、82）
- 代表证据：`model/authoring.md:32`「including their conditions, numbers, exceptions, timing, and confirmed acceptance scenarios」；`model/authoring.md:80`「Rules and Acceptance Cases together define the Contract's commitments」；`model/authoring.md:82`「Preserve confirmed examples and select additional cases」
- 问题：同一文件内 Acceptance Cases（:80）与 acceptance scenarios（:32）并用；定义层级 Scenario 为 Requirement 的专名（xirang-definition.md:125），Acceptance Case 未入层级（grep 0 处）。
- 待决：统一为 Acceptance Case，并说明其与定义层级 Scenario 的关系；由人定。

- 补充（Scenario / Acceptance Case 的称谓）：
  - 现有写法：`Acceptance Case`（business-specification.md:24「each Acceptance Case contribute」）；`scenarios`（business-specification.md:14「Reason through concrete business scenarios」）；层级 `Scenario`（xirang-definition.md:15、:125–127）
  - 代表证据：`guidance/references/model/business-specification.md:24`「What information does each Acceptance Case contribute to the Contract?」；`guidance/references/model/business-specification.md:14`「Reason through concrete business scenarios」；`xirang-definition.md:127`「Scenario 是 Requirement 的规范性组成」
  - 问题：定义层级中 Contract 下的验收单元是 Scenario；business-specification 称 Acceptance Case，且 records/compile.md:10 亦作正式名出现；二者关系在分片中未说明。
  - 待决：统一为 Scenario 或 Acceptance Case，并定义两者关系；由人定。

- 补充（cases）：
  - 现有写法：`cases`（review-findings.md:24「other relevant cases that exercise the same mechanism」）
  - 代表证据：`guidance/references/quality/review-findings.md:24`「other relevant cases that exercise the same mechanism」
  - 问题：cases 泛指验证用例，与 Acceptance Case 同词不同层级。
  - 待决：统一为 Acceptance Case 或 test case；由人定。

#### L-16 阶段名 / 角色名与普通动词同形（Apply / Explore / Propose）

- 现有写法：`Apply`（角色：tasks.md:19；debugging/diagnosis.md:6）；`Apply`（动词：configuration/use.md:6；explore/return.md:6）；`Explore`（句首动词：build/authoring.md:24）；`Propose`（作主语：tasks.md:19）
- 代表证据：`artifacts/tasks.md:19`「Propose drafts goals, leaving concrete files, test actions, commands and ordinary technical ordering to Apply.」；`configuration/use.md:6`「Apply `proseLanguage` to newly authored or rewritten natural-language prose」；`build/authoring.md:24`「7. Explore the authorized scope in any useful order.」
- 问题：Apply / Explore / Propose 同时是阶段名、Agent 角色名（定义层级 4./5. Apply、5. Explore、5. Propose）与普通动词，句首大写时无法区分。
- 待决：动词统一小写，阶段/角色名保留大写并在术语表声明；由人定。

- 补充（阶段名作执行主体）：
  - 现有写法：`Have Propose capture confirmed scope`（review-findings.md:14）；`have Propose revise the Change`（review-findings.md:12）
  - 代表证据：`guidance/references/quality/review-findings.md:12`「or have Propose revise the Change」；`guidance/references/quality/review-findings.md:14`「Have Propose capture confirmed scope」
  - 问题：Propose 为阶段名，此处作为执行主体，与 Agent 角色混用，读者可能误解为独立角色。
  - 待决：候选「交由 Propose 阶段修订」；由人定。

#### L-17 Review 整体范围的称谓

- 现有写法：`change` scope（reviewer.md:18）；overall result（同句）；full Review（reviewer.md:18）；overall assessment（reviewer.md:79）
- 代表证据：`guidance/agents/reviewer.md:18`「The `change` scope covers all improvement goals and the overall result.」；`guidance/agents/reviewer.md:18`「A full Review assesses」；`guidance/agents/reviewer.md:79`「When assigned the overall assessment」
- 问题：同一文件对同一整体评审用 4 种叫法，且 `change` 带代码格式而其余不带。定义层级用「整体 Review」（xirang-definition.md:311），第 317 行用「独立整体审查」。
- 待决：统一为「整体 Review」（与定义一致）或 full-change Review；需人定。

- 补充（Review 的局部与整体称谓）：
  - 现有写法：`full Review`（apply-change.md:47）；`group-only opinions`（archive-change.md:33）；`independent Review`（reconcile.md:33）；`independent opinions`（apply-change.md:40）
  - 代表证据：`apply-change.md:47`「request the full Review when all improvements have been implemented」；`archive-change.md:33`「Distinguish a full Review from group-only opinions」；`reconcile.md:33`「to skip independent Review」；`apply-change.md:40`「Recheck affected independent opinions」
  - 问题：完整审查、独立审查、群组意见、opinions 指代“完整 Review”与“局部审查意见”，边界靠上下文推断；group-only 不是可解释的术语。定义层级用「整体 Review」（:311）与「独立整体审查」（:317）。
  - 待决：统一 full Review、独立审查、分组意见三者的名称；由人定。

#### L-18 Element Contract 条目的层级名（Requirement / Scenario 对 Section / Acceptance Case）

- 现有写法：`Requirement` / `Scenario`（定义层级 :14–15）；`Section` / `## Specification` / `Acceptance Case`（semantic-delta.md:31、:64、:67）
- 代表证据：`xirang-definition.md:14`「4. Requirement」；`guidance/references/artifacts/semantic-delta.md:64`「### Section: <name>」；`guidance/references/artifacts/semantic-delta.md:67`「#### Acceptance Case: <name>」
- 问题：定义层级称契约条目为 Requirement、场景为 Scenario（:14–15、:123、:127）；guidance 改用 Section / Acceptance Case，标题仍写 Specification。semantic-delta.md:22–25 的 entity type 清单未列 Requirement 与 Relationship，而定义 :209 列出六类。
- 待决：统一为定义层级名并在 guidance 中映射，或统一为 Section / Acceptance Case 并修订定义；需人定。

- 补充（Requirement / Scenario 与 Section / Acceptance Case）：
  - 现有写法：`Requirement` / `Scenario`（定义层级）；`Section` / `Acceptance Case`（build/authoring.md:17；model/authoring.md:72）；小写 `requirement`（tasks.md:63；model/authoring.md:58；code-retirement.md:16）
  - 代表证据：`xirang-definition.md:14`「4. Requirement」；`build/authoring.md:17`「`### Section: <name>` items, each with a free body and optionally `#### Acceptance Case: <name>` blocks」；`model/authoring.md:72`「`### Section:` headers are the only structural unit inside `## Specification`」
  - 问题：本分片统一写 Section / Acceptance Case，层级中为 Requirement / Scenario；小写 requirement 出现于多处却未作层级名。
  - 待决：同第 49 条。

#### L-19 archive-after 中 squash / ff-only 的消息措辞

- 现有写法：`for squash, a message by the guide for the squashed content`（1处）；`for ff-only, none.`（1处）
- 代表证据：`guidance/extensions/git/archive-after.md:4`「for squash, a message by the guide for the squashed content」；`guidance/extensions/git/archive-after.md:4`「for ff-only, none.」
- 问题：直译痕迹明显；“the guide” 指 git.commitGuide 未说明；none 可解为无消息、无提交或无操作。
- 待决：候选「squash 时按 commitGuide 为合并内容撰写消息」「ff-only 时无消息」；由人定含义。

- 补充（by the guide）：
  - 现有写法：`by the guide from`（apply-change.md:34「Write every commit message in Apply by the guide from `xirang config project --read git.commitGuide`.」）；`with ...` 与 `by the same guide`（archive-change.md:31、:40，输入所述）
  - 代表证据：`apply-change.md:34`「Write every commit message in Apply by the guide from `xirang config project --read git.commitGuide`.」
  - 问题：by the guide from 介词搭配不自然；同分片 archive-change 内句式不一。候选「按 git.commitGuide 的规定撰写每条提交信息」。
  - 待决：统一表述；由人定。

#### L-20 独立审查子 Agent 与 Reviewer 的称谓

- 现有写法：`generic read-only subagent with a clean context`（build/review.md:13）；`clean-context subagent`（build/review.md:43）；`fresh reviewer`（build/promotion.md:7）；`xirang-reviewer`（build/review.md:44）；`Review`（debugging/diagnosis.md:16）；`Reviewer`（debugging/diagnosis.md:6；code-retirement.md:22）
- 代表证据：`build/review.md:13`「delegate one complete semantic review to a generic read-only subagent with a clean context」；`build/promotion.md:7`「repeat Step 12 with a fresh reviewer before asking for confirmation」；`build/review.md:44`「Do not substitute author self-review or use `xirang-reviewer`」；`debugging/diagnosis.md:6`「Reviewer diagnoses and reports evidence but does not modify the implementation」
- 问题：同一“干净上下文的独立审查子代理”至少 5 种写法；xirang-reviewer 作为被禁止的名称出现，与层级名 5. Reviewer 并存；同一文件内 Review 与 Reviewer 交替。
- 待决：统一为层级名 Reviewer 并定义“干净上下文子代理”的术语；由人定。

- 补充（被委派 Agent 的称谓）：
  - 现有写法：`subagents`（build.md:39）；`delegated role`（common.md:42）；`delegated child`（common.md:67）；`delegated task`（common.md:69）；`another Agent`（分片内其它处）
  - 代表证据：`build.md:39`「Detect whether subagents are available in the current environment」；`common.md:42`「Pass project constraints only where the delegated role accepts them」；`common.md:67`「you are waiting for a delegated child that will resume this session」；`common.md:69`「There is no default waiting budget for a delegated task.」
  - 问题：同一类“被委派执行工作的 Agent”在一个分片内有六种写法；subagent 与 Agent 大小写不同。
  - 待决：统一为 subagent 或“委派的 Agent”一词；由人定。

#### L-21 原始项目根 / 检出目录的称谓（sourceRoot / original project root / source checkout）

- 现有写法：`sourceRoot`（isolation-worktree.md:4；archive-after.md:3）；`original project root`（isolation-worktree.md:4）；`source checkout`（isolation-worktree.md:5）
- 代表证据：`guidance/extensions/git/isolation-worktree.md:4`「--exchange-root "<sourceRoot>"」；`guidance/extensions/git/isolation-worktree.md:4`「this absolute original project root」；`guidance/extensions/git/isolation-worktree.md:5`「In the source checkout」
- 问题：同一原始项目目录在同一文件内分别称 sourceRoot、original project root、source checkout。定义层级用「原始项目根」（xirang-definition.md:347、399）。
- 待决：统一为「原始项目根」，sourceRoot 仅作 CLI 参数名并说明对应；source checkout 是否等同需人定。

- 补充（checkout / worktree / root）：
  - 现有写法：`checkout`（cli.md:6「keep the detached Review checkout」）；`worktree`（cli.md:6「in a linked Git worktree」）；`root`（cli.md:6「--exchange-root <absolute-project-root>」）
  - 代表证据：`guidance/references/quality/cli.md:6`「keep the detached Review checkout, implementation checkout」；`guidance/references/quality/cli.md:6`「in a linked Git worktree」；`guidance/references/quality/review.md:12`「git worktree add --detach <path> <commit>」
  - 问题：同一类检出目录分别称 checkout、worktree、root；root 与 Project Root 同形。
  - 待决：统一检出目录名称；由人定。

#### L-22 改进目标的单位名（goal / item / improvement）

- 现有写法：`improvement goals`（fragments.md:29）；`improvement`（proposal.md:27「Name each improvement」）；`goal`（reviewer.md:58「end each goal」）；`items`（reviewer.md:44「skipped items」）
- 代表证据：`guidance/fragments.md:29`「`proposal.md` defines one or more improvement goals」；`guidance/references/artifacts/proposal.md:27`「Name each improvement and describe its intended outcome」；`guidance/agents/reviewer.md:58`「end each goal with a brief recommendation」
- 问题：proposal 层的同一单位在 fragments 与 proposal 模板中分别叫 improvement goal 与 improvement，reviewer 又叫 goal、items。定义层级用「改进意图」类表述（xirang-definition.md:223 “proposal.md 说明为何发起 Change”），未给出单位名。
- 待决：统一为 improvement goal（或 goal）并定义单位；由人定。

- 补充（改进目标的称谓）：
  - 现有写法：`improvement goals`（apply-change.md:26）；`implementation goals` / `Goal` / `Required Correction`（apply-change.md:47、:54）；`Goals: none`（reconcile.md:21）；`intended improvements`（仅见于输入说明，无 path:line 证据）
  - 代表证据：`apply-change.md:26`「verify that it achieves the improvement goals in `proposal.md`」；`apply-change.md:47`「Every implementation goal and Required Correction must be complete」；`apply-change.md:54`「pending Goal and Required Correction IDs」；`reconcile.md:21`「write `## Goals: none` in `tasks.md`」
  - 问题：同一改进目标在 Apply、Snack、Propose 中分别叫 improvement goals、implementation goals、Goal、improvements，大小写不一；定义层级未用 improvement goal，而用「改进意图」类表述（xirang-definition.md:223）。
  - 待决：统一为 improvement goal 或 Goal 一词并定义；由人定。

#### L-23 Change 与 change（专名与普通名词）

- 现有写法：`Change`（专名，定义层级与多数分片）；`change`（小写：explore/return.md:16、cli/use.md:10、artifacts/tasks.md:41）；`changes`（explore/summary.md:13「User changes」）
- 代表证据：`explore/return.md:16`「Reassess the value and scope of the change if the evidence or design has changed」；`cli/use.md:10`「`change` describes only what changed」；`artifacts/tasks.md:41`「When the Change removes behavior」
- 问题：小写 change 有时指 Change 对象（return.md:16），有时是普通名词（summary.md:13），cli 中 change 又是 JSON 字段名；与专名 Change 的边界未区分。
- 待决：区分“Change（专名）”与普通名词 change，或限定 change 仅作字段名；由人定。

- 补充（change / changes）：
  - 现有写法：`changes change`（quality/opt-reassessment.md:8）
  - 代表证据：`guidance/references/quality/opt-reassessment.md:8`「when the changes change a mechanism that several entries or stored data rely on」
  - 问题：同句中 change 作名词与动词重复，读起来啰嗦；候选「when the changes alter a shared mechanism」。
  - 待决：由人定是否改写；注意 Change 与 change 的区分。

#### L-24 验证类词（Verify / verification / 验收 / 证据）

- 现有写法：`Verify:`（tasks.md:35、:49）；`verification requirements`（coding.md:8）；`verify`（tasks.md:49）
- 代表证据：`artifacts/tasks.md:35`「Include exactly one `Verify:` line stating what to check」；`implementation/coding.md:8`「Follow applicable project verification requirements」；`artifacts/tasks.md:49`「Verify the applicable behavior even when these fields are absent」
- 问题：Verify 字段名与 verification 名词未统一；“验证方向”“验证要求”“证据”在同类语境交替使用。低优先级。
- 待决：统一字段名与名词形式（Verify 字段 / verification 名词）；由人定。

- 补充（验证方向 / 验证策略）：
  - 现有写法：`verification directions`（propose/drafting.md:6、:36）；`verification strategy`（drafting.md:32）；`verify`（drafting.md:36「`Verify:` field」）
  - 代表证据：`guidance/references/propose/drafting.md:6`「their goals and verification directions」；`guidance/references/propose/drafting.md:32`「Preserve the verification strategy in `design.md`」；`guidance/references/propose/drafting.md:36`「Reflect the relevant verification directions in each implementation goal's `Verify:` field」
  - 问题：同一概念在同一文件中分别称 verification direction 与 verification strategy；Verify 字段与 verification 名词的关系未在本文件说明。
  - 待决：统一为 verification strategy（或 direction）一词；由人定。

#### L-25 disposition（直译）

- 现有写法：`data disposition`（code-retirement.md:18，标题）；`Keep data disposition separate`（code-retirement.md:18）
- 代表证据：`implementation/code-retirement.md:18`「## Keep data disposition separate」；`implementation/code-retirement.md:20`「Removing a feature does not itself authorize migrating, overwriting, or deleting existing user data.」
- 问题：disposition 直译为“处置”，标题抽象；正文已用具体动词。
- 待决：候选「用户数据的处理单独判断」；由人定。

- 补充（disposition）：
  - 现有写法：`dispositions`（reconcile.md:19「Preserve existing tasks and their dispositions.」）
  - 代表证据：`reconcile.md:19`「Preserve existing tasks and their dispositions.」
  - 问题：disposition 作“状态或处理方式”的意思生僻，读者难以确定指什么；候选「保留现有任务及其既有状态」。
  - 待决：由人定。

#### L-26 阶段术语 stage / phase / handoff / gate（阶段检查点名）

- 现有写法：`phase`（records/use.md:18「During a phase」）；`stage-handoff`（write.md:61）；`handoff and gate`（use.md:33「## Record decision and handoff gate」）；`Output and handoff`（compile.md:14）；`Record handoff gate`（见 propose 补充）
- 代表证据：`guidance/references/records/use.md:18`「During a phase, read only needed entries」；`guidance/references/records/write.md:61`「For a design gap in Propose, follow `xirang-propose#stage-handoff`」；`guidance/references/records/use.md:33`「## Record decision and handoff gate」
- 问题：阶段一词在 use.md 用 phase，在 write.md 用 stage（stage-handoff）；handoff 与 gate 组合标题，检查点名称未统一。
- 待决：统一阶段用词（stage 或 phase）及检查点名称（handoff gate / stage-handoff）；由人定。

- 补充（stage / phase）：
  - 现有写法：`stage`（common.md:30「## Stage entry」；common.md:32「Select the matching stage below」）；`phase`（build.md:46「On resume, determine the current phase first」）
  - 代表证据：`build.md:46`「On resume, determine the current phase first」；`common.md:30`「## Stage entry」；`common.md:32`「Select the matching stage below」
  - 问题：全分片阶段一词多用 stage，build.md:46 单次用 phase 指同一概念。
  - 待决：统一为 stage 或 phase；由人定。

#### L-27 Candidate / candidate 同形（Build 侧对象名）

- 现有写法：`Candidate`（records/compile.md:8「or the complete Candidate」；compile.md:16「active Candidate」；write.md:57「before Candidate init」）；`candidate`（compile.md:10「the confirmed per-source candidate limit K」，普通词）
- 代表证据：`guidance/references/records/compile.md:8`「or the complete Candidate」；`guidance/references/records/compile.md:10`「the confirmed per-source candidate limit K」；`guidance/references/records/write.md:57`「including before Candidate init」
- 问题：Candidate 作 Build 侧对象名，定义层级中存在 “Candidate Semantic Model” 与 Semantic Model Build 的表述（xirang-definition.md:235、:367），但未将 Candidate 立为层级名；同形的 candidate 在 compile.md:10 为普通词（候选条数）。
- 待决：确认 Candidate 是否为正式术语并入层级；区分 Candidate 对象与普通词 candidate；由人定。

- 补充（Candidate unit 与 Candidate）：
  - 现有写法：`Candidate unit`（common.md:73「Record, Candidate unit or other workflow-managed document」）；`Candidate`（build.md:37「If a Candidate is active」；common.md:57「promoting a Candidate」）
  - 代表证据：`common.md:73`「Record, Candidate unit or other workflow-managed document」；`build.md:37`「If a Candidate is active」
  - 问题：Candidate unit 与 Record、workflow-managed document 并列，而 build.md 中同一对象称 Candidate；unit 未在 build 中出现，二者是否同义无法判断。
  - 待决：统一为 Candidate 并定义 unit；由人定。

#### L-28 material 系用词（material decisions / materially / substantive）

- 现有写法：`material decisions`（decomposition.md:13；propose/closing.md:17）；`materially changed`（closing.md:13）；`material changes`（drafting.md:10）；`substantive additions`（drafting.md:42）
- 代表证据：`guidance/references/model/decomposition.md:13`「unresolved material decisions」；`guidance/references/propose/closing.md:13`「raise any newly identified or materially changed risk」；`guidance/references/propose/drafting.md:42`「discuss substantive additions before settling them」
- 问题：同一“足以影响结论、需用户决定”的概念分别用 material、materially、substantive、significant 等，无统一标准；material 为直译“实质性”。
- 待决：统一为一种表述（如“影响目标的决策”）并定义判定标准；由人定。

#### L-29 大写专名未定义（Evidence / Documentation and gap handling / Decisions）

- 现有写法：`Evidence`（closing.md:12「Apply Evidence and judgment」）；`Documentation and gap handling`（closing.md:12；drafting.md:40）；`Decisions`（revision.md:6「under Decisions」）；`Required Corrections`（review-findings.md:16，）
- 代表证据：`guidance/references/propose/closing.md:12`「Apply Evidence and judgment to the assumptions」；`guidance/references/propose/drafting.md:40`「applying Documentation and gap handling」；`guidance/references/propose/revision.md:6`「Confirm the intended change under Decisions.」
- 问题：Evidence、Documentation、Decisions 作为类别或章节名首字母大写，但分片内未定义，读者无法定位对应章节；与小写 evidence、decisions 并存。
- 待决：定义这些大写专名的章节位置，或改为小写普通词；由人定。

#### L-30 写入正式模型的动作称谓（model sync / promote）

- 现有写法：`model sync`（archive-after.md:4，1处）；`promote the Semantic Model`（experimenter.md:33，1处）；`model`（abandon.md:5「Leave the model and implementation unchanged」）
- 代表证据：`guidance/extensions/git/archive-after.md:4`「listing the archived Change and the model sync as one entry each」；`guidance/agents/experimenter.md:33`「promote the Semantic Model」
- 问题：定义层级对应动作为「将 Candidate 原子提升为 Semantic Model」（xirang-definition.md:235）与「应用 Semantic Delta」（:317）；model sync 未入层级，promote 的含义（合入/发布）不明。
- 待决：统一为定义层级动词（提升 / 应用 Semantic Delta）；或将 model sync 立为归档条目名并定义。

#### L-31 句首未定义的主语 / 首字母大写名（Project methods / Scope / Decisions）

- 现有写法：`Project methods`（model/authoring.md:22）；`Scope`（model/authoring.md:54，作句首主语）
- 代表证据：`model/authoring.md:22`「Project methods select concrete dimensions and refinement depth within these constraints.」；`model/authoring.md:54`「Scope states this Element's responsibilities and necessary exclusions.」
- 问题：主语 Project methods 不指向本分片或定义层级中的任何名称；Scope 是否为节名未定义，句子像在描述不存在的实体。
- 待决：候选「分解方法（见 Structural Decomposition Guidance）」；Scope 若为节名需明示；由人定。

#### L-32 Element 正文与文件单元的称谓（Element Contract / Specification / Section / unit / partition / entry）

- 现有写法：`Element unit`（context.md:8）；`unit` / `partition` / `entry`（context.md:5、:18）；`## Specification`（context.md:8）；`Section`（business-specification.md:12）
- 代表证据：`guidance/references/model/context.md:8`「An Element Contract is the body of its Element unit」；`guidance/references/model/context.md:5`「not a recursive read of all partitions」；`guidance/references/model/context.md:18`「every entry declares its own `entity` and `identity`」；`guidance/references/model/business-specification.md:12`「Give them a separate Section only when they warrant independent maintenance」
- 问题：同指 `.xirang/model/` 下的文件，分别称 unit、partition、entry；“Element unit” 中的 unit 与文件 unit 同词不同义；Element Contract 与 `## Specification` 为同一对象的两种称呼，Section 的层级未定义。
- 待决：统一文件单元名（如 Element 文件 / 分区 / 条目）；定义 Element Contract 与 Specification 的关系；由人定。

#### L-33 正文内容的指称（target content / text / target / object）

- 现有写法：`target content`（expected.md:8）；`text`（expected.md:8「when you need their text」）；`changed target`（expected.md:8）；`target`（expected.md:10「`target` is the expected content」）；`objects`（expected.md:6）
- 代表证据：`guidance/references/model/expected.md:8`「read the target content the current question needs」；`guidance/references/model/expected.md:8`「read their Element by identity when you need their text」；`guidance/references/model/expected.md:10`「In each object, `target` is the expected content」；`guidance/references/model/expected.md:6`「to list the objects it changes」
- 问题：同一文件内同一对象分别称 target content、text、changed target、object；`target` 既是字段名又是普通词；定义层级用 Element Declaration / Element Contract 等专名。
- 待决：统一为 Element 与其 Contract 的专名，并区分字段名与普通词；由人定。

#### L-34 分组与 unit 的称谓（group draft / interim group / mechanism draft / review units）

- 现有写法：`group draft`（drafting.md:16）；`interim group`（drafting.md:44）；`mechanism draft`（drafting.md:44）；`review units`（drafting.md:8、:28）；`unit`（drafting.md:6 未定义）
- 代表证据：`guidance/references/propose/drafting.md:16`「For a group draft, include interactions with other known groups」；`guidance/references/propose/drafting.md:44`「An interim group is not a completed Change」；`guidance/references/propose/drafting.md:8`「Preserve artifact dependency order while using these review units」
- 问题：同一草案分组在同段内分别称 group draft、interim group、mechanism draft；“these review units”所指（mechanism / Element / group）不明；与 context.md 的 unit 同词异义。
- 待决：统一草案分组名并定义 review unit；由人定。

#### L-35 identity（语义对象标识 / Change 实例标识 / 记录标识）

- 现有写法：`identity`（model/context.md:6「the only way to reference a semantic object」）；`identity`（cli.md:6「initializes identity only when the Exchange is empty」）；`Change UUID`（cli.md:6）；`filename`（records/write.md:57「the filename is the record identity」）；`identity`（records/write.md:12「Each entry has stable `identity`」）
- 代表证据：`guidance/references/model/context.md:6`「Use `identity` as the only way to reference a semantic object」；`guidance/references/quality/cli.md:6`「initializes identity only when the Exchange is empty」；`guidance/references/records/write.md:57`「the filename is the record identity」
- 问题：identity 在 context.md 专指语义对象引用标识，在 quality/cli.md 指 Change 实例 ID，在 records 中又指条目与 record 的标识；同一词多义。定义层级中 identity 指稳定标识（xirang-definition.md:123、:217）。
- 待决：区分“语义 identity”“实例 ID”“记录 filename”的用词；由人定。

#### L-36 承诺/要求类词（commitment / requirement / scope boundary）

- 现有写法：`commitment`（reviewer.md:46，1处）；`requirement`（reviewer.md:64、:69）；`scope boundary`（reviewer.md:64）
- 代表证据：`guidance/agents/reviewer.md:46`「For each commitment in scope」；`guidance/agents/reviewer.md:64`「cite the relevant requirement or scope boundary」；`guidance/agents/reviewer.md:69`「compliance with its current requirements」
- 问题：同一审查对象在同一文件分别叫 commitment、requirement、scope boundary，未说明是否同一概念。定义层级中 Requirement 为专名（xirang-definition.md:14、:123，指 Element Contract 中有稳定 identity 的规范性条目）；commitment 全文未出现（grep 0 处）。
- 待决：统一为 Requirement（限定为层级专名）并另立通称；或区分使用并定义边界。

#### L-37 subject（评审对象 / 被分配条目）

- 现有写法：`subject`（reviewer.md:28，1处）
- 代表证据：`guidance/agents/reviewer.md:28`「If the check fails or the subject is missing or ambiguous」
- 问题：subject 既可指 Change，也可指 goal 条目；同段 “For a group, match each assigned name” 未说明对象。
- 待决：候选「评审对象」或「被分配的目标条目」；由人定。

#### L-38 Preparation / handoff / transfer commit（阶段与交接名）

- 现有写法：`Preparation`（apply-before.md:1）；`handoff`（isolation-worktree.md:4）；`transfer commit`（apply-before.md:1）
- 代表证据：`guidance/extensions/git/apply-before.md:1`「follow it after Preparation」；`guidance/extensions/git/isolation-worktree.md:4`「keep any `--base <commit>` from the handoff」；`guidance/extensions/git/apply-before.md:1`「before any transfer commit」
- 问题：Preparation、handoff、transfer commit 在定义层级与本分片均未定义（grep 0 处），读者无法确定其来源或阶段。
- 待决：补充定义，或改用定义层级已有名称（如 Change Implementation、Apply）；由人定。

#### L-39 smell / patchwork redundancy（工程行话）

- 现有写法：`smell`（optimizer.md:43）；`patchwork redundancy`（optimizer.md:43）
- 代表证据：`guidance/agents/optimizer.md:43`「A smell, function/file/layer count, program size or rearrangement alone is not a benefit」
- 问题：工程行话未定义，直接作为判断标准使用。
- 待决：候选「代码坏味道」「零散拼凑式的重复」；由人定。

#### L-40 implementation conversation conclusions（直译堆叠）

- 现有写法：`implementation conversation conclusions`（reviewer.md:14，1处）
- 代表证据：`guidance/agents/reviewer.md:14`「Never rely on implementation conversation conclusions or the main Agent's assessment」
- 问题：名词堆叠的直译，意指“实施过程中的对话结论”；定义层级用 conversation context（xirang-definition.md:285）。
- 待决：候选「实施过程中的对话结论」或沿用「conversation context」；由人定。

#### L-41 prose（测试语境中的 prose）

- 现有写法：`prose`（optimizer.md:45，1处）
- 代表证据：`guidance/agents/optimizer.md:45`「Keep tests coupled to behavior, not prose or internal structure」
- 问题：prose 指测试中的文案，还是自然语言描述，未说明。
- 待决：候选「不耦合于文案或内部结构」；由人定。

#### L-42 reported archive（归档来源不明）

- 现有写法：`reported archive`（archive-after.md:2，1处）
- 代表证据：`guidance/extensions/git/archive-after.md:2`「when the reported archive has no `.git-isolation.json`」
- 问题：reported 未说明由谁报告（上一步 CLI 输出还是用户）。
- 待决：明确“报告”的来源并写出；由人定。

#### L-43 factor operation into / complete concept identity（semantic-delta 用语）

- 现有写法：`factor operation into`（semantic-delta.md:31）；`complete concept identity`（semantic-delta.md:39）
- 代表证据：`guidance/references/artifacts/semantic-delta.md:31`「Delta Section entries factor operation into」；`guidance/references/artifacts/semantic-delta.md:39`「complete concept identity and scope prose belongs only in `definition`」
- 问题：factor 为直译（意为“拆分到”）；concept identity 与 identity 的区别未说明（定义层级 identity 指稳定标识，如 :123、:217）。
- 待决：候选「按操作拆分到 `## ADDED/MODIFIED/REMOVED Sections`」；区分 concept identity 与 identity；由人定。

#### L-44 Kind（缩写，指两类对象）

- 现有写法：`Kind`（semantic-delta.md:30，缩写）；`element-kind`（semantic-delta.md:23）；`relationship-kind`（semantic-delta.md:24）
- 代表证据：`guidance/references/artifacts/semantic-delta.md:30`「Declaration, Kind, and View entries add `operation: ADDED|MODIFIED|REMOVED`」；`guidance/references/artifacts/semantic-delta.md:23`「element-kind: identity, contract」
- 问题：Kind 同时指 Element Kind 与 Relationship Kind，此处未区分；定义层级两者均有全称（xirang-definition.md:217、263）。
- 待决：统一用 Element Kind / Relationship Kind 全称；或定义 Kind 为统称；由人定。

#### L-45 读取指引的动词（read / load / open / reread）

- 现有写法：`load`（fragments.md:5「load the xirang-common skill」）；`read`（reviewer.md:40「Read the Change Plan, then follow」）；`open`（implementation.md:14「Open only the references whose conditions are met」）；`reread`（fragments.md:39「not rereading it」）
- 代表证据：`guidance/fragments.md:5`「load the xirang-common skill」；`guidance/references/apply/implementation.md:14`「Open only the references whose conditions are met」；`guidance/fragments.md:39`「means having its complete current content available, not rereading it」
- 问题：同为“取得一份指引或文件内容”，分别用 load、read、open、reread，未区分语义；fragments.md:39 还用 receipt 指“已读记录”（见 24 号）。
- 待决：统一为一个动词（如 read / load），或定义各自语义（加载 skill / 读取文件 / 打开引用）；由人定。

#### L-46 隐喻技术词：receipt / ledger / route back

- 现有写法：`receipt`（fragments.md:39「An old “already read” receipt」）；`ledger`（fragments.md:39「No persistent load ledger」）；`route back`（fragments.md:5「do not route back or load this stage again」）
- 代表证据：`guidance/fragments.md:39`「An old “already read” receipt without the needed content is insufficient」；`guidance/fragments.md:39`「No persistent load ledger or cross-Agent shared-context assumption is required」；`guidance/fragments.md:5`「do not route back or load this stage again」
- 问题：三词均为借用的隐喻，对 Agent 指“已读记录”和“回退路由”，未定义；定义层级无对应概念。
- 待决：候选「已读记录」「回到此阶段」；由人定。

#### L-47 generated-surface consumers（未定义复合词）

- 现有写法：`generated-surface consumers`（implementation.md:20，1处）
- 代表证据：`guidance/references/apply/implementation.md:20`「take evidence from their runtime or generated-surface consumers」
- 问题：generated-surface 未定义，读者不知指生成物的哪些使用方；定义层级中 Interaction Surfaces 为近似概念（定义层级 2. Interaction Surfaces 为近似概念，但未对应），但未对应。
- 待决：候选「从其运行时或生成产物的实际使用方取证」；由人定。

#### L-48 checked-goal progress（直译复合形容词）

- 现有写法：`checked-goal progress`（abandon.md:5，1处）
- 代表证据：`guidance/references/archive/abandon.md:5`「Present any checked-goal progress without inferring implementation state」
- 问题：checked-goal 为直译复合词，意指“已勾选目标的进度”；未在 tasks 语境之外解释。
- 待决：候选「已完成目标的进度」；由人定。

#### L-49 typed Relationships（类型限定不明）

- 现有写法：`typed Relationships`（fragments.md:80，1处）
- 代表证据：`guidance/fragments.md:80`「Inspect the relevant typed Relationships」
- 问题：typed 未说明是按 Relationship Kind 分类，还是指类型标注；定义层级用 Relationship Kinds（xirang-definition.md:217）。
- 待决：候选「按 Relationship Kind 划分的 Relationships」；由人定。

#### L-50 Restoring behavior（标签与正文不符）

- 现有写法：`Restoring behavior:`（implementation.md:15，1处）
- 代表证据：`guidance/references/apply/implementation.md:15`「**Restoring behavior:** You have a reported or observed defect to diagnose」
- 问题：标签强调“恢复行为”，正文条件实为“诊断已报告或观察到的缺陷”；同列的 Feasibility experiment、Retiring behavior 命名模式不一。
- 待决：标签与正文二选一对齐（如改为“缺陷诊断”）；由人定。

#### L-51 Touch（口语动词）与 normally（含糊副词）

- 现有写法：`Touch no other path.`（isolation-worktree.md:5）；`normally with git worktree add`（isolation-worktree.md:2）
- 代表证据：`guidance/extensions/git/isolation-worktree.md:5`「Touch no other path.」；`guidance/extensions/git/isolation-worktree.md:2`「normally with `git worktree add`」
- 问题：Touch 为口语化动词；normally 未说明与何种情况相对。
- 待决：候选「不改动其他路径」「通常使用」；由人定。

#### L-52 Build 阶段名（Build / Semantic Model Build / Project Build）

- 现有写法：`Build`（build/promotion.md:4「# Build: Promotion」；build/review.md:4「Build: Validation and review」）；`Semantic Model Build`（定义层级 :35）；`Project Build`（定义层级 :58、:365）
- 代表证据：`build/promotion.md:4`「# Build: Promotion」；`build/promotion.md:17`「Report Build complete only after all checks pass」；`xirang-definition.md:35`「2. Semantic Model Build」
- 问题：定义层级用完整名；本分片标题与结论只写 Build，阶段与 Agent 角色不区分。
- 待决：统一为 Semantic Model Build / Project Build，或保留 Build 作简称并定义；由人定。

#### L-53 已提交状态的称谓（submitted / committed）

- 现有写法：`submitted state`（implementation/code-retirement.md:6）；`committed implementation`（code-retirement.md:22）；`committed state`（debugging/diagnosis.md:16）
- 代表证据：`implementation/code-retirement.md:6`「independently assess the submitted state」；`implementation/code-retirement.md:22`「examine the committed implementation」；`debugging/diagnosis.md:16`「from the assigned committed state」
- 问题：三种说法指同一审查对象（已提交的实现）；定义层级用「已提交实现」（xirang-definition.md:289）。
- 待决：统一为「已提交实现」；由人定。

#### L-54 cancel / skip 对应同一状态 `[-]`

- 现有写法：`cancelled`（tasks.md:43「If the user cancelled a goal」）；`cancelling`（tasks.md:59「When cancelling a parent」）；`skip` / `skipped` / `Skip work`（tasks.md:43、:59、:61）
- 代表证据：`artifacts/tasks.md:43`「If the user cancelled a goal, reconcile the target with that decision」；`artifacts/tasks.md:59`「Skip work only on the user's explicit decision. Mark it `[-]`」；`artifacts/tasks.md:43`「if they skipped only verification」
- 问题：cancel 与 skip 共用 `[-]`，cancel 只用于 goal/parent，skip 用于 work/subtask/verification，边界仅靠上下文判断。
- 待决：统一为一个动词，或为 `[-]` 状态定义两种取消原因；由人定。

#### L-55 条目的统称（goal / task / item / subtask / correction）

- 现有写法：`goal`（tasks.md:43「If the user cancelled a goal」）；`task`（tasks.md:61「non-skipped tasks」）；`items`（tasks.md:61「skipped items」）；`subtask`（tasks.md:57）；`correction`（tasks.md:47「`- [ ] R<n>: <correction>` entries」）
- 代表证据：`artifacts/tasks.md:61`「Keep the original references and `Verify:` fields on skipped items as history」；`artifacts/tasks.md:61`「only non-skipped tasks must resolve their `Contract:` references」；`artifacts/tasks.md:57`「Resolve all pending subtasks before marking the parent complete」；`artifacts/tasks.md:47`「one or more `- [ ] R<n>: <correction>` entries」
- 问题：同一句中 skipped items 与 non-skipped tasks 指同一类检查对象；goal、correction 也都是带 checkbox 的任务条目，无统一上位名。
- 待决：确定 tasks.md 中条目的统称（如 task），并定义 goal / subtask / correction 与之的关系；由人定。

#### L-56 校验命令的称谓（validate / arch validate / candidate validate）

- 现有写法：`xirang validate --change <name>`（artifacts/tasks.md:11）；`xirang arch validate`（build/promotion.md:14）；`xirang candidate validate --details`（build/review.md:12）；`candidate validate`（build/promotion.md:6）
- 代表证据：`artifacts/tasks.md:11`「xirang validate --change <name>」；`build/promotion.md:14`「Run `xirang arch validate` and require success」；`build/review.md:12`「Run `xirang candidate validate --details` after copying」
- 问题：同为“校验”，命令名分别为 validate --change、arch validate、candidate validate，命名层级不一致；tasks.md 的 frontmatter 命令不属同一命令族。
- 待决：以 CLI 实际命令名为准统一引用；由人核对 CLI 定义后定；本条未对照 src/ 源码。

#### L-57 Record 副本的称谓（copy / snapshot / copied）

- 现有写法：`copy`（build/review.md:11）；`snapshot`（build/promotion.md:9；build/review.md:55）；`copied Build Record`（build/promotion.md:15）
- 代表证据：`build/review.md:11`「Copy the exact active record bytes to the Candidate's `records/<filename>`」；`build/promotion.md:9`「Keep the reviewed snapshot’s exact filename」；`build/promotion.md:15`「For a copied Build Record, verify its sole `records/<filename>` snapshot」
- 问题：同一对象（Candidate 内的 `records/<filename>` 副本）在 review 中称 copy，在 promotion 中称 snapshot 与 copied。
- 待决：统一为 snapshot 或 copy 其一；由人定。

#### L-58 carrier（直译）

- 现有写法：`carrier`（model/authoring.md:72，1处）
- 代表证据：`model/authoring.md:72`「or any other carrier that expresses the item completely」
- 问题：carrier 直译为“载体”，此处指表述形式。
- 待决：候选「表述形式」；由人定。

#### L-59 take back / cut list（口语或直译）

- 现有写法：`take back`（experiments/routing.md:6）；`cut list`（cli/use.md:10）
- 代表证据：`experiments/routing.md:6`「take back the conclusion and evidence paths, not the full output」；`cli/use.md:10`「`result.truncated` marks a cut list」
- 问题：take back 在 Agent 语境易被读作“撤回”；cut list 指被截断的列表，不够通顺。
- 待决：候选「只取回结论和证据路径」「被截断的列表」；由人定。

#### L-60 their format（指代不清）

- 现有写法：`Check their format`（artifacts/tasks.md:61，1处）
- 代表证据：`artifacts/tasks.md:61`「Check their format; only non-skipped tasks must resolve their `Contract:` references」
- 问题：their format 未指明何种格式（应指 Contract 引用格式），与 skipped / non-skipped 同句，易误读。
- 待决：候选「检查其引用格式」；由人定。

#### L-61 中英夹杂（示例与模板）

- 现有写法：正文英文，示例为中文（configuration/edit.md:9「“以后默认展开三层” or “改成三层”」；artifacts/tasks.md:72「Section "选择、输出与预览"」）
- 代表证据：`configuration/edit.md:9`「“这次展开三层”」；`artifacts/tasks.md:72`「Contract: `validation-commands` / Section "选择、输出与预览"」
- 问题：示例数据（用户话语、章节名）为中文，正文为英文；未说明这些示例语言是否应随 proseLanguage 改变。
- 待决：示例语言是否跟随 proseLanguage；由人定。

#### L-62 门禁条款在两文件中重复（Step 12 / Step 13）

- 现有写法：`repeat Step 12 with a fresh reviewer ... through Step 13`（build/promotion.md:7）；`repeat Step 12 with a fresh reviewer before requesting confirmation`（build/review.md:46）；`blocks promotion` / `invalidates the review`（promotion.md:8；review.md:48）
- 代表证据：`build/promotion.md:7`「repeat Step 12 with a fresh reviewer before asking for confirmation through Step 13」；`build/review.md:46`「repeat Step 12 with a fresh reviewer before requesting confirmation」；`build/promotion.md:8`「A missing, unreadable, or different source blocks promotion」；`build/review.md:48`「A missing, unreadable, or different source invalidates the review」
- 问题：两文件对同一门禁各写一遍，措辞略异（blocks / invalidates、Step 13 有无），后续修改易漂移。
- 待决：只保留一处定义，另一处引用；由人定。

#### L-63 分解方法的称谓（Semantic Refinement / decomposition）

- 现有写法：`Semantic Refinement`（decomposition.md:4 标题）；`decomposition`（decomposition.md:6、:8）；`Custom Decomposition Guidance`（decomposition-authoring.md:4 标题）
- 代表证据：`guidance/references/model/decomposition.md:4`「# Semantic Refinement」；`guidance/references/model/decomposition.md:6`「normalized `decomposition` configuration」；`guidance/references/model/decomposition-authoring.md:4`「# Custom Decomposition Guidance」
- 问题：同一方法在标题叫 Semantic Refinement，在配置键、正文和作者指南中叫 decomposition；定义层级中无对应概念（Structural Decomposition Guidance 等名称亦未入层级）。
- 待决：统一为 decomposition（与配置键一致）或 Semantic Refinement，并在标题与配置之间对齐；由人定。

#### L-64 project 一词多义（Project Root / Project Definition / project 种类）

- 现有写法：`Project Root`（context.md:5）；`Project Root Element`（context.md:5）；`project`（decomposition.md:9，分解种类名）；`Project Definition`（定义层级 :6、:80）
- 代表证据：`guidance/references/model/context.md:5`「Resolve the absolute Project Root」；`guidance/references/model/context.md:5`「the unique Project Root Element (`parent: null`)」；`guidance/references/model/decomposition.md:9`「through `project`, `element`, and `perspective`」；`xirang-definition.md:6`「0. Project Definition」
- 问题：project 既指文件系统中的项目根，也指 Semantic Model 中的根 Element，又是 decomposition 的种类名；定义层级 0. Project Definition 指另一层含义。
- 待决：区分“项目根（文件系统）”“根 Element”与分解种类名；由人定。

#### L-65 artifacts 与 generation artifacts（生成产物 / 语义制品）

- 现有写法：`generation artifacts`（context.md:6）；`artifacts`（context.md:16「Before authoring or revising artifacts」）
- 代表证据：`guidance/references/model/context.md:6`「derived local names are generation artifacts and never appear in a persistent source」；`guidance/references/model/context.md:16`「Before authoring or revising artifacts」
- 问题：同词两指：前者指派生的生成物，后者指语义制品（Element、Contract 等）。
- 待决：候选区分“生成产物”与“语义文件”；由人定。

#### L-66 FQN（未展开缩写）

- 现有写法：`FQN`（context.md:6，1处）
- 代表证据：`guidance/references/model/context.md:6`「FQN, syntax position, and derived local names」
- 问题：缩写未在本分片或定义层级展开（全限定名），Agent 需猜测。
- 待决：首次出现处展开或加入术语表；由人定。

#### L-67 baseline（快照 / 基线 / 必需状态）

- 现有写法：`baseline`（context.md:15「the full Declaration/Relationship/Metamodel baseline」；context.md:20「stop on an invalid required baseline」）
- 代表证据：`guidance/references/model/context.md:15`「the full Declaration/Relationship/Metamodel baseline」；`guidance/references/model/context.md:20`「stop on an invalid required baseline」
- 问题：baseline 在两处含义不同（完整模型快照 / 有效的必需状态），未界定。
- 待决：候选「完整模型快照」「有效的必需模型状态」；由人定。

#### L-68 C4（外部模型名未解释）

- 现有写法：`C4`（decomposition.md:11「C4's fixed technical levels」）
- 代表证据：`guidance/references/model/decomposition.md:11`「C4's fixed technical levels」
- 问题：C4 为外部架构模型，未解释，Agent 可能无法理解被否定的对象。
- 待决：补一句说明（外部架构模型名）；由人定。

#### L-69 the current workflow（接收方不明）

- 现有写法：`the current workflow`（decomposition.md:13，1处）
- 代表证据：`guidance/references/model/decomposition.md:13`「Return the resulting model design and unresolved material decisions to the current workflow.」
- 问题：未说明 workflow 是哪一阶段或技能，Agent 无法定位接收方。
- 待决：写明接收方（如 Explore / Propose）；由人定。

#### L-70 framework（指代不清）

- 现有写法：`framework constraints`（decomposition-authoring.md:6）；`framework-generated default guidance`（decomposition-authoring.md:10）
- 代表证据：`guidance/references/model/decomposition-authoring.md:6`「follow its framework constraints」；`guidance/references/model/decomposition-authoring.md:10`「rather than editing the framework-generated default guidance」
- 问题：framework 未指明是息壤框架、框架生成的文件还是外部框架。
- 待决：候选「Xirang 的框架约束」「框架生成的默认指南」；由人定。

#### L-71 source（来源 与 目标源）

- 现有写法：`CLI-reported source`（context.md:5）；`target source`（context.md:20）
- 代表证据：`guidance/references/model/context.md:5`「Use the CLI-reported source for the current semantic state」；`guidance/references/model/context.md:20`「use only the evidence or target source it identifies as available」
- 问题：source 在两处分别指数据来源与目标源，未界定。
- 待决：区分“来源”与“目标”的用词；由人定。

#### L-72 三类区分：CLI 结果 / 语义判断 / 证据缺口（称谓不一）

- 现有写法：`observed CLI results` / `Agent semantic findings` / `remaining evidence gaps`（propose/closing.md:18）；`observed CLI results` / `Agent semantic judgments` / `still-missing evidence`（propose/drafting.md:12）；`CLI results` / `semantic judgments` / `missing evidence`（propose/revision.md:22）
- 代表证据：`guidance/references/propose/closing.md:18`「Separate observed CLI results, Agent semantic findings and remaining evidence gaps」；`guidance/references/propose/drafting.md:12`「distinguish observed CLI results, Agent semantic judgments and still-missing evidence」；`guidance/references/propose/revision.md:22`「Distinguish CLI results from semantic judgments and missing evidence」
- 问题：同一组分类在三处用 findings / judgments、remaining / still-missing / missing 等不同措辞。
- 待决：统一三类名称并在 Propose 共享规则中定义一次；由人定。

#### L-73 删除与撤回动词（remove / withdraw / discard / removed）

- 现有写法：`removed`（write.md:22「`removed: true` states a confirmed deletion」）；`removed`（write.md:22「derives added, modified, removed, or unchanged」）；`withdraw`（write.md:64「`structure.withdraw.<type>`」）；`entries.remove`（write.md:64）
- 代表证据：`guidance/references/records/write.md:22`「`removed: true` states a confirmed deletion」；`guidance/references/records/write.md:22`「derives added, modified, removed, or unchanged」；`guidance/references/records/write.md:64`「`structure.withdraw.<type>` (object returns to unconfirmed」
- 问题：removed 既是字段（确认删除）又是派生状态（CLI 计算结果）；withdraw 表示撤回确认；remove 与 discard 的区别未在一处说明。
- 待决：区分字段名、派生状态与撤回动作的用词；由人定。

#### L-74 ready / completion / completeness（一词多义）

- 现有写法：`ready artifacts`（drafting.md:28）；`ready mechanism draft`（drafting.md:44）；`ready-for-apply`（closing.md:17）；`semantic readiness`（closing.md:17；drafting.md:8）；`artifact completeness`（drafting.md:8）；`artifact completion`（closing.md:17）
- 代表证据：`guidance/references/propose/drafting.md:28`「Generate ready artifacts in dependency order」；`guidance/references/propose/closing.md:17`「block ready-for-apply」；`guidance/references/propose/drafting.md:8`「artifact completeness and CLI success do not establish semantic readiness」
- 问题：ready 既指“可生成的制品”，又指“可进入 Apply 的状态”；completion 与 completeness 在同句式中并用，指代同一判断。
- 待决：ready（可生成）与 ready-for-apply（可进入）分开定义；completion/completeness 统一一词；由人定。

#### L-75 Semantic Delta 与 effective-diff / Diff（称谓不一）

- 现有写法：`Semantic Delta`（drafting.md:34）；`The Delta`（drafting.md:34「The Delta may be empty」）；`effective-diff entries`（closing.md:14）；`Diff command`（closing.md:17「run a separate Diff command」）
- 代表证据：`guidance/references/propose/drafting.md:34`「write the Semantic Delta」；`guidance/references/propose/closing.md:14`「inspect the returned effective-diff entries」；`guidance/references/propose/closing.md:17`「run a separate Diff command」
- 问题：定义层级为 Semantic Delta / Semantic Delta Entry（xirang-definition.md:195、207）；closing 以 effective-diff entries 与 Diff command 指代同类对象；drafting 同段先全称后简称 Delta。
- 待决：统一为 Semantic Delta（Entry）；命令名以 CLI 为准；由人定。

#### L-76 Definition（制品的定义规范）

- 现有写法：`its Definition and Template`（propose/drafting.md:38）；`missing Definition or Contract semantics`（model/context.md:17）
- 代表证据：`guidance/references/propose/drafting.md:38`「Check each Change Plan artifact against its Definition and Template」；`guidance/references/model/context.md:17`「missing Definition or Contract semantics」
- 问题：Definition 在 propose 中指制品的定义规范，在 model 中指 Element 的 Declaration 层内容，同一词指不同对象（参见第 13 条）。
- 待决：区分“制品定义”与“概念定义”的用词；由人定。

#### L-77 review 一词多义（用户评审 / 一致性审查 / 阶段名 / 复核）

- 现有写法：`plan consistency review`（closing.md:6）；`for user review`（drafting.md:6）；`During review`（revision.md:22）；`a Review round's decisions`（revision.md:6）
- 代表证据：`guidance/references/propose/closing.md:6`「first the plan consistency review」；`guidance/references/propose/drafting.md:6`「present its concrete differences ... for user review」；`guidance/references/propose/revision.md:22`「During review, explain applicability exceptions」
- 问题：review 既指用户评审、Agent 一致性审查，又作阶段名 Review（大写）与 review units；语境切换时无标记。
- 待决：区分“用户评审”“Agent 审查”“Review 阶段”的用词；由人定。

#### L-78 mechanism（未定义的审查单位）

- 现有写法：`mechanism`（closing.md:12「the complete mechanism」；drafting.md:6「by mechanism or related Elements」；drafting.md:16「across mechanisms」；drafting.md:44「each ready mechanism draft」）
- 代表证据：`guidance/references/propose/closing.md:12`「Challenge the complete mechanism and its acceptance outcomes」；`guidance/references/propose/drafting.md:6`「review the actual draft by mechanism or related Elements」；`guidance/references/propose/drafting.md:16`「if a guarantee fails across mechanisms」
- 问题：mechanism 在本分片中既指机制单元，又与 Element 并列作为审查单位；定义层级中未出现该词（grep 0 处）。
- 待决：定义 mechanism 或改用定义层级词（如 Element、Change Realization）；由人定。

#### L-79 共享规则的称谓（shared protocol / Writing rules / selection and binding rules / Record handoff gate）

- 现有写法：`shared Writing rules`（drafting.md:26）；`shared selection and binding rules`（closing.md:7）；`shared protocol`（revision.md:6）；`shared Record handoff gate`（closing.md:8）
- 代表证据：`guidance/references/propose/drafting.md:26`「through the shared Writing rules」；`guidance/references/propose/closing.md:7`「apply the shared selection and binding rules」；`guidance/references/propose/revision.md:6`「through the shared protocol」
- 问题：指向同一共享规范时使用 rules、protocol、gate、handoff gate 等不同称谓；handoff gate 与 stage-handoff指同类检查但形式不同。
- 待决：统一共享规范的名称（如 protocol 或 rules）；由人定。

#### L-80 presentation artifact（展示物）

- 现有写法：`presentation artifact`（closing.md:17「Do NOT generate a presentation artifact」）
- 代表证据：`guidance/references/propose/closing.md:17`「Do NOT generate a presentation artifact」
- 问题：presentation 在定义层级对应 View Presentation（Visual / Text，xirang-definition.md 相关行），此处未说明是否指其中之一；与 artifact（Change 制品）同词异义（与 artifact 同词异义）。
- 待决：候选「不生成 View Presentation 产物」；由人定。

#### L-81 委派动作的称谓（delegation / assignment / delegate / 委派）

- 现有写法：`delegation`（quality/cli.md:6「before creating a delegation」）；`delegating`（review.md:8「Before delegating」）；`assign`（review.md:16「you may assign each group to a separate Reviewer」）；`assignment`（review.md:20「Assign it to one of the group Reviewers」）
- 代表证据：`guidance/references/quality/cli.md:6`「before creating a delegation」；`guidance/references/quality/review.md:8`「Before delegating, check the work under review」；`guidance/references/quality/review.md:16`「you may assign each group to a separate Reviewer in parallel」
- 问题：同一动作在 cli.md 与 review.md 中分别用 delegation、delegating、assign、assignment；assignment 与 delegation 的关系未说明。
- 待决：统一为“委派”一组词并定义 assignment 与 delegation 的关系；由人定。

#### L-82 历史与交付状态词（outstanding / delivered / imported / formal history / archive histories）

- 现有写法：`delivered`（cli.md:10）；`imported`（cli.md:10）；`formal history`（cli.md:10）；`archive histories`（cli.md:6）；`Pending history`（cli.md:6）
- 代表证据：`guidance/references/quality/cli.md:10`「`delivered` means the file has arrived, while `imported` means it is in the formal history」；`guidance/references/quality/cli.md:6`「both original and implementation checkout archive histories are determinate」；`guidance/references/quality/cli.md:6`「Pending history on either root」
- 问题：“正式历史”在 :10 称 formal history，在 :6 称 archive histories / history；delivered/imported 的状态枚举与自然语言 delivery 有重合。
- 待决：统一“正式历史”与状态枚举的名称；由人定。

#### L-83 生硬直译：expected value / reliable restoration / reconcile

- 现有写法：`expected value`（optimization.md:10）；`reliable restoration`（optimization.md:14）；`reconcile`（review-findings.md:8）
- 代表证据：`guidance/references/quality/optimization.md:10`「Decide from the actual result and the expected value」；`guidance/references/quality/optimization.md:14`「when you cannot establish a reliable restoration」；`guidance/references/quality/review-findings.md:8`「reconcile the whole round before correcting or delegating again」
- 问题：expected value 指预期收益，reliable restoration 指可靠回退，reconcile 指汇总对齐；用语偏直译或抽象。
- 待决：候选「预期收益」「能确认可靠回退」「汇总本轮意见」；由人定。

#### L-84 entries（指代不明）

- 现有写法：`several entries`（opt-reassessment.md:8）；`other entries`（review-findings.md:10「check other entries, goals and existing behavior」）
- 代表证据：`guidance/references/quality/opt-reassessment.md:8`「when the changes change a mechanism that several entries or stored data rely on」；`guidance/references/quality/review-findings.md:10`「check other entries, goals and existing behavior that rely on the same mechanism」
- 问题：entries 在 Semantic Delta 语境中为 Entry 专名，此处泛指 Element 或修改项。
- 待决：候选「其他依赖该机制的 Element 或改动」；由人定。

#### L-85 人称与视角（your / the）

- 现有写法：`your verification`（quality/reassessment.md:10）；`the verification`（quality/opt-reassessment.md:10）
- 代表证据：`guidance/references/quality/reassessment.md:10`「your verification establishes the result」；`guidance/references/quality/opt-reassessment.md:10`「the verification establishes that behavior is preserved」
- 问题：两份平行文件中一处用第二人称 your，另一处用中性 the，语气与视角不统一。
- 待决：统一人称写法（第二人称或中性）；由人定。

#### L-86 mechanical（机械输出）

- 现有写法：`mechanical counts`（records/use.md:26；write.md:8）；`mechanical CLI receipts`（use.md:29）
- 代表证据：`guidance/references/records/use.md:29`「Do not emit mechanical CLI receipts」；`guidance/references/records/write.md:8`「announce mechanical counts」
- 问题：mechanical 指 CLI 的机械输出（计数、状态、回执），对 Agent 含义清楚，但对用户是内部细节；receipt 为隐喻词。
- 待决：候选「CLI 计数与状态回执」「机械性输出」；由人定。

#### L-87 drift / changed.reached / re-review gate（生硬或含糊）

- 现有写法：`changed.reached`（use.md:19）；`changed.related`（use.md:19）；`drift`（use.md:19「Reconcile relevant drift」；use.md:20「Treat relevant drift as a re-review gate」）；`re-review gate`（use.md:20）
- 代表证据：`guidance/references/records/use.md:19`「distinguish blocking `changed.related` changes from indirect `changed.reached` changes」；`guidance/references/records/use.md:20`「Treat relevant drift as a re-review gate」
- 问题：drift 为未定义的隐喻词，re-review gate 中 gate 亦为借用词；reached 与 related 的区别需读 CLI 说明才能理解。
- 待决：候选「偏差」「需重新评审的检查点」；由人定。

#### L-88 present-tense assertions（直译）

- 现有写法：`present-tense assertions`（records/write.md:69）；`stale dependent status text`（未引用）
- 代表证据：`guidance/references/records/write.md:69`「inspect known related entries for present-tense assertions about the changed decision」
- 问题：present-tense assertions 指现行状态描述，英文亦非常规搭配。
- 待决：候选「描述当前状态的陈述」；由人定。

#### L-89 importance filter / bare version（非常规搭配）

- 现有写法：`importance filter`（records/write.md:20）；`bare version`（records/use.md:28「Do not stay silent or present a bare version」）
- 代表证据：`guidance/references/records/write.md:20`「takes precedence over the Agent's importance filter」；`guidance/references/records/use.md:28`「Do not stay silent or present a bare version」
- 问题：importance filter 指 Agent 的取舍标准，bare version 指未附说明的结果，均为非常规搭配。
- 待决：候选「Agent 的取舍标准」「未附说明的结果」；由人定。

#### L-90 takeover（口语）

- 现有写法：`takeover`（records/use.md:17「At first takeover and after context loss」）
- 代表证据：`guidance/references/records/use.md:17`「At first takeover and after context loss」
- 问题：takeover 为口语式接管用语，指 Agent 首次接手。
- 待决：候选「首次接手或上下文丢失后」；由人定。

#### L-91 consumers（调用方不明）

- 现有写法：`Consumers`（records/compile.md:16「Consumers explicitly select the named Change or active Candidate」）
- 代表证据：`guidance/references/records/compile.md:16`「Consumers explicitly select the named Change or active Candidate」
- 问题：consumers 未定义，是指调用 CLI 的 Agent、Propose 还是 Build。
- 待决：写明调用方；由人定。

#### L-92 provenance（补充 L-32）

- 现有写法：`provenance`（records/compile.md:12「retain necessary reasons or evidence in Plan, `build.md`, or provenance」）
- 代表证据：`guidance/references/records/compile.md:12`「retain necessary reasons or evidence in Plan, `build.md`, or provenance」
- 问题：provenance 为直译偏硬的抽象名词，与 Plan、build.md 并列作存放位置，指代不清；候选「来源记录」。
- 待决：由人定。

#### L-93 reading（已读取的内容）

- 现有写法：`reading`（records/use.md:37「Reuse a complete, still-current reading」）
- 代表证据：`guidance/references/records/use.md:37`「Reuse a complete, still-current reading」
- 问题：reading 指 Agent 上次读取的 record 内容，词义偏离常用。
- 待决：候选「已读取且仍有效的 record 内容」；由人定。

#### L-94 Archive 阶段的描述与层级名（Deliver or abandon / Change Closure）

- 现有写法：`Archive`（阶段名：common.md:59）；`Deliver or abandon a Change`（archive-change.md:3、:14）；`archive-change`（skill 名）；`Change Closure`（定义层级 :51、:315）；`xirang archive`（定义层级 :317）
- 代表证据：`archive-change.md:3`「Deliver or abandon a Change in the Xirang change workflow」；`common.md:59`「The stages follow the order Explore → Propose → Apply → Archive.」
- 问题：提示词自述 Archive 阶段为 "Deliver or abandon"，定义层级的 Change 级名称为 Change Closure（:51）；Archive 在定义层级同时是 Agent 名（:63、:389）；阶段名、动词、skill 名三者不统一。
- 待决：统一过程名（Change Closure）、Agent 名（Archive）与动作描述；由人定。

#### L-95 artifact 一词多义（Change 制品 / 展示产物）

- 现有写法：`artifact writes`（apply-change.md:32「For workflow-managed artifact writes」）；`required artifacts`（apply-change.md:57）；`presentation artifact`（reconcile.md:27「Do NOT generate a presentation artifact」）；`Artifact generation`（propose.md:42）
- 代表证据：`reconcile.md:27`「Do NOT generate a presentation artifact or run a separate Diff command」；`apply-change.md:32`「For workflow-managed artifact writes」；`propose.md:42`「`PROPOSE` - Artifact generation (no implementation)」
- 问题：artifact 在 Change 语境指 workflow 管理的 Change 文件，在 Snack 中指展示物；定义层级中展示物为 View presentation artifact（:317），与 Change 文件是不同对象。
- 待决：区分“Change 制品”与“展示产物”的术语；由人定。

#### L-96 finite candidates 与 bounded model search（不一致）

- 现有写法：`finite candidates`（propose.md:88「For existing model objects, search finite candidates」）；`bounded model search`（explore.md:36「start with bounded model search」）
- 代表证据：`propose.md:88`「For existing model objects, search finite candidates」；`explore.md:36`「start with bounded model search」
- 问题：同一检索限定在两个阶段分别用 finite 与 bounded；finite 作检索限定词不常见。
- 待决：统一为 bounded（与 explore 一致）；由人定。

#### L-97 canonical（标准形式的范围不明）

- 现有写法：`canonical`（snack.md:62「Preserve canonical headings, IDs, schema keys, paths, commands, and code identifiers.」；build.md:55「Preserve canonical identities, paths, commands, and schema keys.」）；`non-canonical section labels`（explore.md:48「prose and non-canonical section labels」）
- 代表证据：`snack.md:62`「Preserve canonical headings, IDs, schema keys, paths, commands, and code identifiers.」；`build.md:55`「Preserve canonical identities, paths, commands, and schema keys.」；`explore.md:48`「prose and non-canonical section labels」
- 问题：canonical 表示“原样保留的标准形式”，但未定义何为标准形式；explore 允许非标准章节名（可翻译），与 snack/build 的保留要求边界不清。
- 待决：定义 canonical 的范围（哪些必须原样保留）；由人定。

#### L-98 Snack 的名称与职能（名实提示）

- 现有写法：`Snack`（阶段名；snack.md:3「Create or update a Change from an existing implementation.」）；`reconcile`（snack/reconcile.md:8–11，按依赖顺序重校验四类工件）
- 代表证据：`snack.md:3`「description: Create or update a Change from an existing implementation.」；`reconcile.md:8`「1. `proposal.md`」（按依赖顺序完整收束，同段另有 design.md、Semantic Delta、tasks.md）
- 问题：snack 字面为“小吃、零食”，给人轻量印象，而该流程要求按依赖顺序重校验四类工件并完成 validate；定义层级已采用 Snack（:285），仅作提示。
- 待决：是否调整阶段名属于 Change 阶段体系决定；由人定。

### M. CLI 输出格式

引用方式、大小写、标点、诊断级别、错误码、标签与分隔符等输出格式。

#### M-1 命令、选项、参数与标识符的引用方式

- 现有写法：单引号 `'xirang setup'`、`'${change}'`；双引号 `"xirang setup"`、`"<change>"`、`"${targetPath}"`；反引号 `xirang record repair <filename>` `pnpm build` ；裸写 `xirang setup`、`--assignment`、`--exchange-root`；同一文件 update.ts 内单双引号并存（4个分片 C08、C10、C11、S01；处数未逐一统计）
- 代表证据：`update.ts:67`「运行 'xirang setup' 进行设置。」；`update.ts:82`「Run "xirang setup" to set up tools.」；`document.ts:195`「read `xirang record repair <filename>`」；`project-config.ts:252`「Use xirang setup to create the project configuration.」
- 问题：同一命令在同一文件内引用样式不同；反引号、单引号、双引号、裸写四种形式并存，无统一规则。
- 待决：统一为一种形式（如反引号 / 单引号 / 双引号 / 裸写），或区分"命令、标识符、整句内嵌"三类各自的形式。

- 补充（命令、键名与枚举值的引用方式）：
  - 现有写法：双引号 `"${key}"`（config.ts:211「Configuration key "${key}" is not set」）；单引号 `'${key}'`（config.ts:156「Invalid effective configuration field '${key}'」）；无引号 `${key}`（config.ts:252「Invalid value for ${key}:」）；裸参数名 `query`（search.ts:96）与选项 `--limit`（search.ts:98）；枚举 `"current" or "clean"`（candidate.ts:30）与裸 `<current|clean>`（candidate.ts:26）（1个分片 S02）
  - 代表证据：`config.ts:211`「Configuration key "${key}" is not set」；`config.ts:156`「Invalid effective configuration field '${key}'」；`config.ts:252`「Invalid value for ${key}:」；`candidate.ts:30`「--from must be "current" or "clean".」
  - 问题：错误信息中引用配置键有双引号、单引号、无引号三种；同一文件内枚举值一处双引号、一处裸用；参数名以裸名与选项两种方式出现。
  - 待决：参数、键名、枚举值各自的引用形式；错误中选项名是否带 "--"。

- 补充（对象名的引号风格）：
  - 现有写法：外层双引号、内层单引号 `"Unknown item '" + itemName + "'"`（show.ts:55）；双引号 `Delta Section "${identity}"`（validate.ts:33）；单引号 `Ambiguous item '${...}'`（validate.ts:186）、`Invalid change name '${changeName}'`（shared.ts:87）（1个分片 S03）
  - 代表证据：`src/commands/show.ts:55`「"Unknown item '" + itemName + "'"」；`src/commands/validate.ts:33`「Delta Section "${identity}"」；`src/commands/validate.ts:186`「Ambiguous item '${...}'」
  - 问题：同类消息中对象名的引用有单引号、双引号、不加引号三种形式。
  - 待决：对象名引号规则（见 #1）。

- 补充（扩展与错误中的扩展名引号）：
  - 现有写法：无引号 `Extension ${ext.name} declares unknown hook point`（load.ts:49）、`of extension ${ext.name}`（load.ts:57）；单引号 `expected 'git', found '${manifest.name}'`（manifest.ts:91）、`Extension '${manifest.name}' conflicts`（manifest.ts:94）；前缀 Extension 与 extension 混用（1个分片 S06）
  - 代表证据：`src/core/hooks/load.ts:49`「Extension ${ext.name} declares unknown hook point」；`src/core/hooks/manifest.ts:91`「expected 'git', found '${manifest.name}'」；`src/core/hooks/manifest.ts:94`「Extension '${manifest.name}' conflicts」
  - 问题：同类错误中扩展名有的加单引号、有的不加；"Extension" 与 "extension" 的首字母大小写在同类句中混用。
  - 待决：扩展名的引用形式（见 #1）；扩展名引用前缀的大小写。

- 补充（引用格式：单引号 / 双引号 / 反引号 / 无引号）：
  - 现有写法：单引号 `'${point}'`（load.ts:28）；双引号键名 `"${rootKey}"`（config-schema.ts:45）；反引号命令 `xirang hooks --read <point>` （workspace.ts:37）、`xirang extensions check` （workspace.ts:44）；无引号命令 `xirang config: documentation;`（config-fields.ts:47）、`config path/list/get/set/unset/reset/edit`（config-fields.ts:48）（1个分片 S06）
  - 代表证据：`src/core/hooks/workspace.ts:37`「`xirang hooks --read <point>`」；`src/core/config-fields.ts:48`「config path/list/get/set/unset/reset/edit」；`src/core/config-schema.ts:45`「Unknown top-level key "${rootKey}"」
  - 问题：同一分片内命令用反引号与裸写并存，键名与值用单引号与双引号并存，与 #1 所列现象一致。
  - 待决：同 #1。

- 补充（错误中路径与标识的引号）：
  - 现有写法：无引号 `Guidance source is outside its directory: ${sourcePath}`（guidance-source.ts:13）、`Cannot inspect skill ${skillFilePath}:`（tool-detection.ts:95）；单引号 `Cannot read guidance source '${sourcePath}'`（guidance-source.ts:23）、`Duplicate '${parts[i]}' fragment in '${sourcePath}'`（guidance-templates.ts:15）（1个分片 S07）
  - 代表证据：`src/core/templates/guidance-source.ts:13`「Guidance source is outside its directory: ${sourcePath}」；`guidance-source.ts:23`「Cannot read guidance source '${sourcePath}'」；`src/core/shared/tool-detection.ts:95`「Cannot inspect skill ${skillFilePath}:」
  - 问题：路径与标识符有的加单引号、有的不加；同为 "Cannot …" 句式，句内引用方式不同。
  - 待决：同 #1（引用形式统一）。

- 补充（config-schema 错误的键名引号与句末标点）：
  - 现有写法：双引号键名 `Unknown top-level key "${rootKey}"`（config-schema.ts:45）、`"${rootKey}" does not support nested keys`（config-schema.ts:56）；无引号 `'featureFlags values are booleans and do not support nested keys'`（config-schema.ts:50）、`'Key path must not be empty'`（config-schema.ts:37，无句号）；suggestion 带句号 `config-check.ts:59`（1个分片 S06）
  - 代表证据：`src/core/config-schema.ts:45`「`Unknown top-level key "${rootKey}"`」；`src/core/config-schema.ts:56`「`"${rootKey}" does not support nested keys`」；`src/core/config-schema.ts:37`「'Key path must not be empty'」；`src/core/config-schema.ts:50`「'featureFlags values are booleans and do not support nested keys'」
  - 问题：同类错误中键名有的用双引号包裹、有的不加引号；句末标点也不统一（config-schema.ts:37 无句号，而 config-check.ts:59 的 suggestion 带句号）。
  - 待决：键名引用形式（见 #1）；message 句号规则（见 #15）。

#### M-2 定义术语的首字母大小写（Change / Element Kind / Build Record 等）

- 现有写法：Change：「只能写回活动 Change。」（C08 expected-model-writeback.ts:130）与 change：「Unable to compile active change」（view.ts:433）；Element Kind：「Element kind must be one Element Kind identity」（parser.ts:239）同句混用；Relationship Kind：parser.ts:95 `Relationship kind` 与 validator.ts:234 `Relationship Kind`；Build Record：`Build Record`（validator.ts:191、:217）与 `Build record`（validator.ts:308）；Authored View：`Authored view`（parser.ts:329）与 `Authored View`（validator.ts:50）；Definition：`(Definition)`（plan-remove.ts:174）与 `(definition not loaded …)`（outline.ts:199）；element kinds 小写（outline.ts:187）（约14处/3个分片 C08、C09、S01）
- 代表证据：`parser.ts:239`「Element kind must be one Element Kind identity」；`parser.ts:329`「Authored view ${identityLabel(identity)} must not carry a body」；`validator.ts:50`「Authored View identity full-model is reserved for the default Full Model」；`plan-remove.ts:174`「'Definition'」
- 问题：同一定义术语在同一句（parser.ts:239）或同一文件（parser.ts、validator.ts）中大小写不一；输出括注与摘要行的同词大小写也不一。
- 待决：定义术语统一首字母大写或小写；或仅句首大写；Build Record 与 Build record 是否统一；范围是否包括 view manifest 等非定义词。

- 补充（Change 的大小写（同一文件））：
  - 现有写法：`Change created; Exchange ownership`（artifact-workflow.ts:233，大写）；`Other Change facts are still available.`（artifact-workflow.ts:138，大写）；`No active changes.`（artifact-workflow.ts:152，小写复数）；`Create a new change directory (experimental)`（artifact-workflow.ts:255，小写）（1个分片 S02）
  - 代表证据：`artifact-workflow.ts:233`「Change created; Exchange ownership」；`artifact-workflow.ts:138`「Other Change facts are still available.」；`artifact-workflow.ts:152`「No active changes.」；`artifact-workflow.ts:255`「Create a new change directory (experimental)」
  - 问题：同一文件内 Change 大写与 change(s) 小写并存，输入称同一句内亦如此。
  - 待决：同 #7（定义术语大小写）。

- 补充（Change 的大小写）：
  - 现有写法：`Invalid Change name.`（workspace.ts:16）、`Uncommitted paths outside this Change:`（archive-git.ts:18）、`Invalid change name '${changeName}'`（shared.ts:87）、`Pick a change`（show.ts:48）（1个分片 S03）
  - 代表证据：`src/commands/workspace.ts:16`「Invalid Change name.」；`src/core/archive-git.ts:18`「Uncommitted paths outside this Change: 」；`src/commands/workflow/shared.ts:87`「Invalid change name '${changeName}'」
  - 问题：同类「Invalid … name」报错中 Change 一处大写、一处小写；show.ts 内部同样大小写混用。
  - 待决：同 #7（定义术语大小写）。

- 补充（Change 的大小写（archive））：
  - 现有写法：`A Change name is required for non-interactive archive.`（archive.ts:206）；`Select a change to archive`（archive.ts:207）；`No change selected. Aborting.`（archive.ts:209）；`No Xirang changes directory found.`（archive.ts:202）（1个分片 S04）
  - 代表证据：`archive.ts:206`「A Change name is required for non-interactive archive.」；`archive.ts:207`「Select a change to archive」；`archive.ts:209`「No change selected. Aborting.」
  - 问题：同一概念在句首或专有位置用 Change，在普通名词位置用 change，同一文件内没有统一规则（用户可见文本中至少 5 处，输入未逐条列全）。
  - 待决：同 #7（定义术语大小写）。

- 补充（术语在注释与说明中的大小写：Change / Element）：
  - 现有写法：`Complete with active change IDs`（types.ts:64）、`Complete with active and finished Change IDs`（types.ts:65）、`Complete with both Changes and Contract-bearing Elements`（types.ts:67）；zsh 注释 `# Get both changes and Element Contracts`（zsh-templates.ts:34）、`available Element Contracts`（zsh-templates.ts:25）；`Contract-bearing Element IDs`（types.ts:66）与 `Contract-bearing Elements`（types.ts:67）、`Accept stable Semantic Model element IDs`（types.ts:71）（1个分片 S06）
  - 代表证据：`src/core/completions/types.ts:64`「Complete with active change IDs」；`types.ts:65`「Complete with active and finished Change IDs」；`types.ts:71`「Accept stable Semantic Model element IDs」；`templates/zsh-templates.ts:34`「# Get both changes and Element Contracts」
  - 问题：同一注释块内 change / Change / Changes 大小写交替；Element 作术语时有的大写（Element）、有的小写（element）。
  - 待决：同 #7（术语大小写）；注释与用户文本是否同一规则。

- 补充（Semantic Model 在欢迎语中的写法）：
  - 现有写法：`A lightweight semantic-model-driven framework`（welcome-screen.ts:21，小写连字符）；概念名与其他位置为 Semantic Model / Semantic Delta（首字母大写）（1个分片 S08）
  - 代表证据：`src/ui/welcome-screen.ts:21`「A lightweight semantic-model-driven framework」
  - 问题：欢迎语中为小写连字符形式，与概念名的大写写法不一致。（与 的 "semantic-model-driven development" 描述同类。）
  - 待决：同 #7（定义术语大小写）；欢迎语是否沿用 CLI 描述的写法。

- 补充（标点、大小写与规范性词）：
  - 现有写法：括号 `(CLI)`（config.ts:31）与 `Cli`（config.ts:32）；hook 文案句首大写 `Before Design Summary checks`（registry.ts:33）与小写标识符开头 `featureFlags values`（config-schema.ts:50）；scope 首字母大小写见 #119；规范性词仅见小写 `must not` / `do not support` / `is not delivered`（config-schema.ts:37、:50；load.ts:14），大写 MUST / SHALL 仅出现在 section-text.ts:71、:73（检测逻辑）（1个分片 S06）
  - 代表证据：`src/core/config.ts:32`「successLabel: 'Continue (VS Code / JetBrains / Cli)'」；`src/core/hooks/registry.ts:33`「Before Design Summary checks」；`src/core/config-schema.ts:37`「Key path must not be empty」；`section-text.ts:71`（大写 MUST / SHALL 检测）
  - 问题：标点与大小写规则未统一；规范性词大小写仅在检测逻辑中出现，正文为小写。
  - 待决：同 #7、#71、#74。

#### M-3 诊断级别的字段名与取值大小写

- 现有写法：字段名 `level`（semantic-diff.ts:39、view.ts:421、list.ts:127）与 `severity`（project-config.ts:154）并存；取值大写 `'ERROR'`/`'WARNING'`（约5处，如 reader.ts:15、architecture-validator.ts:23、change-utils.ts:94）；取值小写 `'error'`/`'warning'`/`'info'`（约7处，如 project-config.ts:154、diagnostic-registry.ts:3、failure.ts:6）（约12处/3个分片 C08、C11、S01）
- 代表证据：`reader.ts:15`「if (issue.level === 'WARNING')」；`project-config.ts:154`「severity: 'error' | 'warning';」；`output.ts:114`「const level = (issue.level ?? severity)?.toLowerCase」；`architecture-validator.ts:23`「item.level === 'ERROR'」
- 问题：同一诊断级别在不同结构中键名 level/severity 并存，取值 WARNING 与 warning 并存；输出层又做了 toLowerCase 归一，内外不一致。
- 待决：统一键名；统一取值大小写；或区分"内部比较值"与"对外输出值"并写明边界。

- 补充（诊断级别字面量）：
  - 现有写法：小写 `level: 'error'`（record.ts:165）、`level: 'warning'`（validate.ts:143）；大写 `level: 'WARNING'`（validate.ts:39）、`level: 'ERROR'`（validate.ts:331，同文件的 issues 用全大写）（1个分片 S03）
  - 代表证据：`src/commands/record.ts:165`「level: 'error'」；`src/commands/validate.ts:143`「level: 'warning'」；`src/commands/validate.ts:39`「level: 'WARNING'」；`src/commands/validate.ts:331`「level: 'ERROR'」
  - 问题：同一套诊断的严重级别在不同调用处既有 'error' 也有 'ERROR'，既有 'warning' 也有 'WARNING'；输入与输出之间需要转换。
  - 待决：同 #13（统一取值大小写，并区分内部值与对外值）。

#### M-4 句末标点与 message 句式（Expected … 等）

- 现有写法：`Expected a regular file: ${file}`（无句号，冒号；exchange.ts:33）与 `Expected a regular file at ${file}.`（有句号，at；project-config-path.ts:22）；`Expected a real directory at ${directory}.`（有句号；project-config-path.ts:14）；`Unknown change '${change}'`（无句号；active-change.ts:23）；`Element not found: ${identity}`（无句号；element-lookup.ts:51）；`setup no longer accepts --project-definition.`（有句号；cli/index.ts:94）（约8处/2个分片 C08、S01）
- 代表证据：`exchange.ts:33`「Expected a regular file: ${file}」；`project-config-path.ts:22`「Expected a regular file at ${file}.」；`active-change.ts:23`「Unknown change '${change}'」；`cli/index.ts:94`「setup no longer accepts --project-definition.」
- 问题：同一句式 Expected a regular file 的冒号与 at、句号有无不一；message 多无句号而 suggestion 多有句号；命令 description 则一律无句号。
- 待决：规定 message 是否统一句末句号；规定错误句式模板（如 `X not found: Y` / `Unknown X 'Y'` / `Expected … at Y.`）。

#### M-5 句首大小写（message 与选项说明）

- 现有写法：`Missing Change baseline.`（assignments.ts:26，大写）与 `Missing assignment ${assignmentId}.`（assignments.ts:75）、`Missing delivery file:`（import.ts:16，名词后小写）；`setup no longer accepts`（cli/index.ts:94，小写句首）与 `Path "…" is not a directory`（cli/index.ts:103，大写）；选项说明 `'output directory'`（arch/index.ts:121，小写）、`'List active changes'`（cli/index.ts:144，动词句）、`'IP address to listen on'`（cli/index.ts:157，名词短语）（约8处/2个分片 C10、S01）
- 代表证据：`assignments.ts:26`「Missing Change baseline.」；`assignments.ts:75`「Missing assignment ${assignmentId}.」；`arch/index.ts:121`「'output directory'」；`cli/index.ts:144`「'List active changes'」
- 问题：同一句首词 Missing 之后的名词大小写不一（Change 大写，assignment、delivery、baseline 小写）；选项说明混用动词句、名词短语与小写短语。
- 待决：句首是否一律大写；名词在句中是否按定义术语大写（与 #7 一并决定）；选项说明统一为动词原形还是名词短语。

- 补充（句首大小写（人读输出））：
  - 现有写法：句首大写 `Candidate:`、`Baseline for`、`Project configuration`、`Change created`、`Missing required artifact`；句首小写 `formation:`、`quality:`、`records:`（artifact-workflow.ts:202）、`valid`（candidate.ts:115）、`ignored `（delta.ts:18）、`hooks holds …`（config.ts:171）、`no active Build Record`（candidate.ts:144）、`restart your`（completion.ts:201）（约8处/1个分片 S02）
  - 代表证据：`candidate.ts:144`「no active Build Record was removed.」；`config.ts:171`「hooks holds …」；`artifact-workflow.ts:202`「records:」；`candidate.ts:115`「valid」
  - 问题：同一人读输出中字段标签与句子的首字母大小写不一；小写句首既用于标签（formation:）也用于句子（no active Build Record…）。
  - 待决：标签与句子是否统一首字母规则；定义术语（Build Record）在小写句中是否仍大写（与 #7 一并决定）。

#### M-6 枚举值、标签与键名的书写形式

- 现有写法：枚举 `early-partial`（command-schema.ts:27）；报错写作 "early partial"（assignments.ts:150，无连字符）；输出标签 `element-kind`（outline.ts:234，kebab）、字段 `nodePresentation` / `sourceKinds`（outline.ts:239、:244，camelCase）、标题 `[relationships]`（outline.ts:260，方括号）、markdown `## Relationships`（outline.ts:264）；枚举 `formal-only`、`against-change`（plan-remove.ts:157）（约8处/2个分片 C10、S01）
- 代表证据：`command-schema.ts:27`「reviewKind: z.literal('early-partial')」；`assignments.ts:150`「Only early partial Review requires an independent detached HEAD.」；`outline.ts:234`「renderKindBlock('element-kind', ...」；`outline.ts:239`「['nodePresentation', ...]」
- 问题：同一枚举在值与文案中形式不同（early-partial / early partial）；text 输出的标签形式（kebab、camelCase、方括号）与 markdown 标题各不相同。
- 待决：枚举值在文案中是否保留连字符；输出标签统一为 kebab 还是 camelCase；text 与 markdown 标题是否统一格式。

- 补充（人读输出的标签与分隔符）：
  - 现有写法：冒号加空格 `Candidate: `（candidate.ts:100）、`Record ${filename}: ${status}`（candidate.ts:140）；标签式 `Installed to: ${path}`（completion.ts:156）、过去分词 `Backup created: ${backupPath}`（completion.ts:158）、被动句 `${configPath} configured automatically`（completion.ts:172）；破折号 `search "…" — `（search.ts:158）；空格 `valid\nreviewDigest`（candidate.ts:115）（1个分片 S02）
  - 代表证据：`completion.ts:156`「Installed to: ${result.installedPath}」；`completion.ts:172`「${configPath} configured automatically」；`candidate.ts:140`「Record ${result.record.filename}: ${result.record.status}」；`search.ts:158`「search "…" — 」
  - 问题：标签与值的分隔有冒号、空格、破折号三种；同一安装输出中标签式、过去分词与被动句并存，且均无句号。
  - 待决：人读输出的统一分隔符与句式模板；破折号是否保留。

- 补充（枚举值大小写：ADDED 与 added）：
  - 现有写法：全大写 `'ADDED'`（expected.ts:74）、`'UNCHANGED'`（expected.ts:92）；全小写 `'added' | 'removed' | 'unchanged'`（expected.ts:16）、`'added'`（expected.ts:104）（1个分片 S02）
  - 代表证据：`expected.ts:74`「if (operation === 'ADDED') return undefined;」；`expected.ts:16`「type Membership = 'added' | 'removed' | 'unchanged';」；`expected.ts:92`「changed?.operation ?? 'UNCHANGED'」
  - 问题：operation 用全大写，membership 用全小写，二者同属对外 JSON 字段，大小写规则不统一。
  - 待决：对外枚举值统一为全大写或全小写。

- 补充（人读输出的键值格式）：
  - 现有写法：冒号加空格 `formation: `（artifact-workflow.ts:194）、`Extensions: `（hooks.ts:52）；等号 `parent=`（search.ts:165）与 `parent=…; children=…`（expected.ts:173）；破折号 `Expected changes — `（expected.ts:215）；对象头部 `Change ${itemName}  valid`（show.ts:106，无冒号）、`Change ${id}: valid`（validate.ts:255）、`${data.filename}: valid`（record.ts:132，无 Change 字样）（约8处/2个分片 S02、S03）
  - 代表证据：`expected.ts:173`「parent=…; children=…」；`expected.ts:215`「Expected changes — 」；`show.ts:106`「`Change ${itemName}${...}  valid`」；`record.ts:132`「`${data.filename}: ${data.valid ? 'valid' : 'invalid'}`」
  - 问题：标签与值的分隔有冒号、等号、破折号、空格四种；同为"对象：有效性"的头部行，三处分隔符与是否带 Change 字样都不同。
  - 待决：人读输出的统一分隔符；对象头部行的固定格式。

- 补充（字段名与枚举值风格（对外））：
  - 现有写法：字段 camelCase `reviewDigest`（candidate.ts:115）、`assignmentId`（artifact-workflow.ts:175）、`nextSteps`（candidate.ts:49）、`acceptanceCases`（candidate.ts:59）；枚举连字符 `element-kind`、`relationship-kind`、`authored-view`（expected.ts:47）、`archive-changes`（completion.ts:295）、`report-to-user`（config.ts:130）；枚举全大写 `ADDED`、`UNCHANGED`；枚举全小写 `added`、`done` / `ready` / `blocked`（artifact-workflow.ts:27）、`complete` / `incomplete`（candidate.ts:45）（1个分片 S02）
  - 代表证据：`candidate.ts:115`「reviewDigest」；`expected.ts:47`「authored-view」；`expected.ts:74`「if (operation === 'ADDED') return undefined;」；`artifact-workflow.ts:27`「done / ready / blocked」
  - 问题：对外字段名为 camelCase，而枚举值有 kebab、全大写、全小写三种形式并存。
  - 待决：枚举值的统一形式（kebab / 全小写 / 全大写）；是否在规范中区分字段名与枚举值。

- 补充（「Change 头部行」的格式）：
  - 现有写法：`Change ${itemName}  valid`（show.ts:106，无冒号、两个空格）；`Change ${id}: valid`（validate.ts:255，冒号）；`${data.filename}: valid`（record.ts:132，无 Change 字样）（1个分片 S03）
  - 代表证据：`src/commands/show.ts:106`「`Change ${itemName}${...}  valid`」；`src/commands/validate.ts:255`「`Change ${id}: ${valid ? 'valid' : 'invalid'}`」；`src/commands/record.ts:132`「`${data.filename}: ${data.valid ? 'valid' : 'invalid'}`」
  - 问题：同样表示"对象：有效性"，三处的分隔符与是否带 Change 字样都不同（与 #21 同源，此处为 S03 单独证据）。
  - 待决：同 #21。

- 补充（操作名大小写：ADDED / MODIFIED / REMOVED 与 added）：
  - 现有写法：图例小写 `'+ added, ~ modified, - removed; no bodies'`（change-diff-renderer.ts:58，给用户看）；计数行全大写 `ADDED=${...} MODIFIED=${...}`（change-diff-renderer.ts:149）；`'unchanged'`（change-diff-renderer.ts:153，与 UNCHANGED 枚举大小写不同）（1个分片 S04）
  - 代表证据：`change-diff-renderer.ts:58`「'+ added, ~ modified, - removed; no bodies'」；`change-diff-renderer.ts:149`「`counts: objects=${...} ADDED=${...} MODIFIED=${...}`」；`change-diff-renderer.ts:153`「'unchanged'」
  - 问题：同一操作在图例中为小写、在计数行中为全大写，UNCHANGED 与 unchanged 亦并存。
  - 待决：同 #20（对外枚举值统一大小写）。

#### M-7 错误码与警告码的命名

- 现有写法：配置校验 `CONFIG_VALUE_INVALID`（project-config.ts:327）与 `INVALID_CONFIG`（project-config.ts:357）；配置警告 `GLOBAL_CONFIG_WARNING`（global-config.ts:138）与 `CONFIG_WARNING`（project-config.ts:273）；写入冲突 `RECORD_WRITE_BUSY`（workspace.ts:129）与 `QUALITY_RECORD_LOCKED`（diagnostics.ts:11）（约6处/2个分片 C08、C10）
- 代表证据：`project-config.ts:327`「code = 'CONFIG_VALUE_INVALID'」；`project-config.ts:357`「'INVALID_CONFIG'」；`global-config.ts:138`「'GLOBAL_CONFIG_WARNING'」；`workspace.ts:129`「RECORD_WRITE_BUSY」
- 问题：同类情形（配置无效、配置警告、写入冲突）的码名前缀/后缀规则不一；同一文件 project-config.ts 内 CONFIG_ 前缀与 INVALID_ 前缀并存。
- 待决：定义码名构成规则（域前缀 + 语义后缀），或保留现状并列出例外；写入冲突的 BUSY 与 LOCKED 是否统一。

- 补充（错误码命名风格）：
  - 现有写法：UPPER_SNAKE `INVALID_INPUT_PATH`（record.ts:35）、`UNKNOWN_ITEM`（validate.ts:476）；kebab-case `unreferenced-delta-section`（validate.ts:40，作为 code）与 `unreferenced-removed-element`（validate.ts:40）；validate.ts:33 中同名 kebab 码亦作消息前缀（1个分片 S03）
  - 代表证据：`src/commands/record.ts:35`「code: 'INVALID_INPUT_PATH'」；`src/commands/validate.ts:476`「code: 'UNKNOWN_ITEM'」；`src/commands/validate.ts:40`「code: entity === 'section' ? 'unreferenced-delta-section' : 'unreferenced-removed-element'」
  - 问题：大多数错误码为 UPPER_SNAKE，但 validate 的 tasks 覆盖警告使用 kebab-case 码，且同一码同时作为消息前缀出现。
  - 待决：错误码是否统一为 UPPER_SNAKE；警告码是否适用同一规则。

- 补充（诊断码的 task / goal / correction 命名）：
  - 现有写法：`'unsupported-task-format' | 'missing-goals' | 'malformed-goal' | 'malformed-correction'`（task-structure.ts:7）；`'missing-goal-reference' | 'unknown-goal-contract' | 'missing-goal-verification' | 'invalid-disposition'`（task-structure.ts:8）（1个分片 S07）
  - 代表证据：`src/core/parsers/task-structure.ts:7`「'unsupported-task-format' | 'missing-goals' | 'malformed-goal' | 'malformed-correction'」；`task-structure.ts:8`「'missing-goal-reference' | 'unknown-goal-contract' | 'missing-goal-verification' | 'invalid-disposition'」
  - 问题：同一对象既以 task（前缀）也以 goal / correction（后缀）命名；missing-goals 与 missing-goal-reference 的复数形式不统一；码名为 kebab-case，与 #25 中的 UPPER_SNAKE 并存。
  - 待决：同 #25（码名规则）；kebab 与 UPPER_SNAKE 是否统一。

#### M-8 Contract 的指代（Element Contract / contract / Contract）

- 现有写法：`Contract requires YAML frontmatter …`（parser.ts:511，主语为 Contract，对象为 Element 单元）；`Validate all Element Contracts`（cli/index.ts:182）；`--type` 枚举值 `contract`（cli/index.ts:184，描述写 "change|contract"）；`Element Contracts` 复数（cli/index.ts:179）（约4处/2个分片 C09、S01）
- 代表证据：`parser.ts:511`「Contract requires YAML frontmatter starting and ending with --- on its own line.」；`src/cli/index.ts:182`「Validate all Element Contracts」；`src/cli/index.ts:184`「Specify item type when ambiguous: change|contract」
- 问题：parser.ts:511 报错的主语是 Contract，实际约束的是 Element 单元（名实不符）；CLI 中 Element Contract（描述）与 contract（枚举值）并存。
- 待决：统一为 Element Contract 全称还是 Contract 简称，并定义使用边界；修正 parser.ts:511 报错主语（输入候选：「An Element unit with ## Specification requires YAML frontmatter …」）。

#### M-9 「未执行」的状态写法（not performed 系）

- 现有写法：文案 `did not run`（protocol.ts:7）；枚举 `not_performed`（engine.ts:44，下划线）；状态输出 `'not-performed'`（state.ts:114，连字符）；参数 `--not-performed`（protocol.ts:57）；另 S01 中否定状态 `not selected`（outline.ts:186）、`not loaded`（outline.ts:199）、`not-loaded`（outline.ts:22）、`not included`（query.ts:94）、`not analysed`（plan-remove.ts:193）、`(none)`（多处）（约10处/2个分片 C10、S01）
- 代表证据：`engine.ts:44`「disposition: z.literal('not_performed')」；`state.ts:114`「status: 'not-performed'」；`protocol.ts:57`「--not-performed」；`outline.ts:22`「not-loaded」（枚举值）
- 问题：同一「未执行 / 未包含」语义在文案、枚举（下划线与连字符）、命令行参数中写法不同；同一文件 outline.ts 内 not loaded 与 not-loaded 并存。
- 待决：统一文案结构（not X / did not X）；统一枚举形式（下划线或连字符）；规定「未执行」的标准说法。

#### M-10 Element 标识的称呼（identity / Element identity / element-ids）

- 现有写法：`Unknown identity: ${identity}`（generator.ts:30，无 element）；`Unknown element identity: ${identity}`（local-names.ts:67）；`At least one focus Element is required`（impact.ts:105）；`At least one Element identity is required`（query.ts:45）；`explicit Element identities`（arch/index.ts:38）（约5处/2个分片 C11、S01）
- 代表证据：`generator.ts:30`「Unknown identity: ${identity}」；`local-names.ts:67`「Unknown element identity: ${identity}」；`impact.ts:105`「At least one focus Element is required」；`query.ts:45`「At least one Element identity is required」
- 问题：同一类「未知标识」错误一处带 element、一处不带；同一参数在三处分别称 focus Element、Element identity、explicit Element identities，其中 focus 为 impact 专用角色词。
- 待决：错误句式是否统一带 element；参数概念统一用 Element identity 还是 Element ID；focus Element 是否保留为专用术语并在定义中说明。

#### M-11 「语义模型」及其层级的称呼

- 现有写法：`is not in the Metamodel or record`（structure.ts:261）；`is not in the current model or record`（structure.ts:267）；`Missing Semantic Model baseline block`（document.ts:250）；category 枚举 `'change' | 'model' | 'project'`（changed-files.ts:13）；S01 中 `Expected Semantic Model of an active change`（arch/index.ts:103）（约5处/2个分片 C10、S01）
- 代表证据：`structure.ts:261`「is not in the Metamodel or record」；`structure.ts:267`「is not in the current model or record」；`document.ts:250`「Missing Semantic Model baseline block」；`changed-files.ts:13`「category: 'change' | 'model' | 'project';」
- 问题：同一语义模型在报错中分别称 Metamodel、current model、Semantic Model；category 枚举又用 model；定义中 Metamodel 是其下层级，报错中的用法与之不对应。
- 待决：报错中统一用 Semantic Model 还是 Metamodel；枚举 model 是否改为 semantic-model；Metamodel 的使用边界。

#### M-12 成功 / 卸载 / 更新消息的句式

- 现有写法：`Completion script installed successfully for Fish`（fish-installer.ts:93）、`… for Bash`（bash-installer.ts:288）、`Completion script installed and .bashrc configured successfully`（bash-installer.ts:287）；卸载 `Completion script uninstalled successfully`（fish-installer.ts:136、bash-installer.ts:361、powershell-installer.ts:412）；zsh 卸载 `Completion script removed from …` + `Removed Xirang configuration from ~/.zshrc`，以 `messages.join('. ')` 拼接、末尾无句号（zsh-installer.ts:437、:440、:445）；更新 `updated successfully (previous version backed up)`（约 3 处同构）（1个分片 S05）
- 代表证据：`src/core/completions/installers/fish-installer.ts:93`「Completion script installed successfully for Fish」；`bash-installer.ts:287`「Completion script installed and .bashrc configured successfully」；`fish-installer.ts:136`「Completion script uninstalled successfully」；`zsh-installer.ts:445`「messages.join('. ')」
- 问题：安装成功句在 Fish / Bash 中带 for <Shell>，bash 的 .bashrc 变体与卸载、更新句不带；卸载 zsh 用 removed from 并以 ". " 拼接多句，动词 uninstall / remove 并存；"successfully" 的位置也不统一。
- 待决：成功句的固定模板（是否带 for <Shell>、successfully 位置）；卸载动词统一为 uninstall 或 remove。

#### M-13 「重启 shell / 执行命令」指引的句式

- 现有写法：`Restart your shell to ensure changes take effect.`（zsh-installer.ts:361，有句号）；`Restart your shell or run: exec zsh`（zsh-installer.ts:375）；`Then restart your shell or run: exec bash`（bash-installer.ts:328，无句号）；`Then restart PowerShell or run: . $PROFILE`（powershell-installer.ts:379）；`If completions are not working, try: exec bash`（bash-installer.ts:236）；`… try restarting PowerShell or run: . $PROFILE`（powershell-installer.ts:306）（1个分片 S05）
- 代表证据：`zsh-installer.ts:361`「Restart your shell to ensure changes take effect.」；`bash-installer.ts:328`「Then restart your shell or run: exec bash」；`powershell-installer.ts:379`「Then restart PowerShell or run: . $PROFILE」；`bash-installer.ts:236`「If completions are not working, try: exec bash」
- 问题：同一"重启 + 执行命令"意图在四处出现三种句式（try: / or run: / 句号式说明）；主语 your shell 与 PowerShell 不统一；句末有无句号混用。
- 待决：重启指引的固定模板；shell 名的写法（your shell 或具体 shell）；句末是否统一。

#### M-14 产品名与 AI / Agent 指代

- 现有写法：产品名 `Xirang`（描述正文，cli/index.ts:90、:216）与 `xirang`（建议语与命令引用，cli/index.ts:128；命令名 `.name('xirang')` 为 index.ts:68）；工具描述 "AI tools"（cli/index.ts:86）；程序自述 "AI-native system"（cli/index.ts:69）；定义层级为「Agent 工具」（xirang-definition.md:73）（约6处/1个分片 S01）
- 代表证据：`src/cli/index.ts:90`「Set up Xirang in your project」；`src/cli/index.ts:128`「run xirang update there」；`src/cli/index.ts:86`「Configure AI tools non-interactively」；`xirang-definition.md:73`「Agent 工具集成选择与维护」
- 问题：描述正文与命令引用按位置区分大小写，无规则；CLI 用 AI 作修饰语，定义文件用 Agent，程序自述与定义第 0 节「面向 Agent」的表述不同。
- 待决：产品名大小写规则（正文 / 命令 / 代码标识）；CLI 与定义统一用 Agent 还是 AI；程序自述是否与定义对齐。

- 补充（产品名大小写）：
  - 现有写法：`Xirang`（completion.ts:241「Remove Xirang configuration」，用户文本中唯一一处大写）；`xirang` 作命令前缀（config.ts:62、:132；search.ts:162；completion.ts:68）（1个分片 S02）
  - 代表证据：`completion.ts:241`「Remove Xirang configuration from ${configPath}?」；`config.ts:62`「Use xirang config project…」
  - 问题：用户文本中产品名在正文为 Xirang，在命令前缀中为 xirang；与 所记"描述正文写 Xirang、命令写 xirang"的规律一致，但此处正文只有一处大写。
  - 待决：同 #34（产品名的大小写规则）。

- 补充（产品名 Xirang / xirang）：
  - 现有写法：`The Xirang version to embed in the file`（skill-generation.ts:74，注释）；`Requires xirang CLI.`（skill-generation.ts:90，面向用户的 compatibility 文案）；`author: ... || 'xirang'`（skill-generation.ts:92，默认值）（1个分片 S07）
  - 代表证据：`src/core/shared/skill-generation.ts:90`「Requires xirang CLI.」；`skill-generation.ts:74`「The Xirang version to embed in the file」；`skill-generation.ts:92`「author: ... || 'xirang'」
  - 问题：面向用户的 compatibility 文案与 author 默认值用小写 xirang，注释用 Xirang；定义文件中为「息壤（Xirang）」。
  - 待决：同 #34（产品名大小写规则）。

#### M-15 选项与参数占位符的单复数与命名

- 现有写法：`--contract`（arch/index.ts:39，单数）与 `--contracts`（cli/index.ts:182，复数）；占位符 `element-ids`（arch/index.ts:37，`query <element-ids...>`）与 `identities`（cli/index.ts:195，`expected <change> [identities...]`）；`--change <name>` 描述 "explicit change"（cli/index.ts:183）与 "active change"（arch/index.ts:103）（约5处/1个分片 S01）
- 代表证据：`arch/index.ts:39`「--contract」「Inline complete Element Contracts for the requested identities」；`cli/index.ts:182`「--contracts」「Validate all Element Contracts」；`arch/index.ts:37`「arch.command('query <element-ids...>')」；`cli/index.ts:195`「expected <change> [identities...]」
- 问题：同名选项在不同子命令中单复数不一；同一对象的占位符分别为 element-ids 与 identities；--change 的描述语义不同。
- 待决：选项名单复数规则；占位符统一名称；--change 描述统一为 active 或 explicit。

#### M-16 英式 / 美式拼写与缩写

- 现有写法：`analysed`（plan-remove.ts:193，英式）与 `Analyze`（arch/index.ts:36、plan-remove.ts:203，美式）并存；缩写 `Max`、`env`（cli/index.ts:188）、`FQN`（element-lookup.ts:41）、`IP`（cli/index.ts:157）（约6处/1个分片 S01）
- 代表证据：`plan-remove.ts:193`「handled: not analysed (no --change)」；`plan-remove.ts:203`「.option('--change <name>', 'Analyze a selected active change target')」；`cli/index.ts:188`「(defaults to env XIRANG_CONCURRENCY or 6)」；`element-lookup.ts:41`「FQN」
- 问题：同一子命令内英式与美式拼写并存；缩写是否需在首次出现时展开未明确。
- 待决：统一英式或美式拼写；缩写的使用范围与展开规则。

#### M-17 定义之外的自创用词（Explore 作动词、Refinement、must-change）

- 现有写法：`Continue Explore using authorized project evidence`（reader.ts:41，阶段名 Explore 作动词，整句英文）；`Refinement parent not found`（impact.ts:213）与 `Refinement cycle detected at`（impact.ts:215），定义层级用 Hierarchical Elements / parent-children；`must-change / must-verify`（impact.ts:278）（约4处/1个分片 S01）
- 代表证据：`src/commands/arch/reader.ts:41`「Continue Explore using authorized project evidence」；`src/commands/arch/impact.ts:213`「Refinement parent not found: ${current.parent}」；`src/commands/arch/impact.ts:278`「must-change / must-verify」
- 问题：流程阶段名直接当动词用；Refinement 未出现在定义层级的对应术语中，错误信息却以其指代父层级。
- 待决：阶段名是否可作动词（改为 with Explore）；Refinement 是否保留并入定义，或改为 Parent Element / Hierarchy；must-change 是否改为非规范词形。

#### M-18 错误与诊断的前缀（Error: / ✗ / 无前缀）

- 现有写法：`Error: `（`completion.ts:61`、`:74`）；`✗ `（`completion.ts:207`、`:211`、`:259`、`:263`）；无前缀（多数，如 `quality.ts:47`、`completion.ts:67`、`completion.ts:224`）（约3处形态/1个分片 S02）
- 代表证据：`src/commands/completion.ts:61`「Error: Shell '${detectionResult.detected}' is not supported yet.」；`src/commands/completion.ts:207`「✗ ${result.message}」；`src/commands/completion.ts:67`「Could not auto-detect shell. Please specify shell explicitly.」；`src/commands/completion.ts:224`「Uninstalling shell completion requires confirmation.」
- 问题：同一文件 completion.ts 内错误诊断分别以 Error:、✗ 与无前缀三种形式出现，且 ✗ 只用于部分分支。
- 待决：错误前缀统一（有 / 无；Error: 或 ✗ 或其他）；前缀是否按严重级别或分支区分。

#### M-19 句末标点：半角 / 全角 / 无；确认提示用问号

- 现有写法：半角句号 `Choose --assignment or --not-performed, not both.`（quality.ts:76）、`--reason requires --not-performed.`（quality.ts:79）；全角句号「请从 stdin 提交完整目标模型文本。」（delta.ts:13）；无句号 `Invalid change name '${change}': ${validation.error}`（quality.ts:47）、`Search query must not be empty`（search.ts:96）；确认提示用问号 `Reset all configuration to defaults?`（config.ts:296）（约8处/2个分片 S02）
- 代表证据：`src/commands/quality.ts:76`「Choose --assignment or --not-performed, not both.」；`src/commands/delta.ts:13`「请从 stdin 提交完整目标模型文本。」；`src/commands/quality.ts:47`「Invalid change name '${change}': ${validation.error}」；`src/commands/config.ts:296`「Reset all configuration to defaults?」
- 问题：同一 CLI 错误文本句末标点有无，且全角与半角混用；与 #15 的 message 句号规则相互印证但未统一。
- 待决：CLI 句号规则（有 / 无；半角 / 全角）；确认提示是否统一用问号。

#### M-20 约束与选项说明的句式（名词短语 / 祈使 / 陈述）

- 现有写法：名词短语 `Required with --not-performed`（quality.ts:62）、`Positive assignment number to import`（quality.ts:61）；祈使 `Choose --assignment or --not-performed, not both.`（quality.ts:76）；陈述 `--reason requires --not-performed.`（quality.ts:79）；suggestion 中祈使 `Run xirang config edit…`（config.ts:324）与陈述 `Other Change facts are still available.`（artifact-workflow.ts:138）（1个分片 S02）
- 代表证据：`quality.ts:62`「Required with --not-performed」；`quality.ts:76`「Choose --assignment or --not-performed, not both.」；`quality.ts:79`「--reason requires --not-performed.」；`config.ts:324`「Run xirang config edit…」
- 问题：同类依赖 / 互斥约束在选项说明与错误中分别用名词短语、祈使、陈述三种句式；suggestion 的读者（用户或 Agent）也不统一（config.ts:281 为对 Agent 的指令）。
- 待决：约束类文案的句式模板；suggestion 的读者与句式。

- 补充（祈使与陈述、Please 的使用（指引句））：
  - 现有写法：祈使 `Install it with:`（bash-installer.ts:271）、`Verify that …`（zsh-installer.ts:358）、`Check if these lines already exist …`（zsh-installer.ts:394）；陈述 `The completion script requires bash-completion to function.`（bash-installer.ts:270）、`File is encoded as UTF-16 BE which is not supported.`（powershell-installer.ts:39）；礼貌式 `Please re-save …`（powershell-installer.ts:40，全分片唯一）（1个分片 S05）
  - 代表证据：`bash-installer.ts:271`「Install it with:」；`zsh-installer.ts:394`「Check if these lines already exist …」；`bash-installer.ts:270`「The completion script requires bash-completion to function.」；`powershell-installer.ts:40`「Please re-save as UTF-8 or UTF-16 LE, then retry.」
  - 问题：同一分片指引句中祈使、陈述、条件式混用，主语缺省；Please 仅一处使用。
  - 待决：指引句的语气统一（祈使为主或陈述为主）；是否允许 Please。

#### M-21 实验性标注（experimental）

- 现有写法：英文括注 `(experimental)`，见 `artifact-workflow.ts:243`「Display artifact completion status for a change (experimental)」与 `artifact-workflow.ts:255`「Create a new change directory (experimental)」；全文件 3 处标注；中文 description（delta.ts:6、:8）无对应标注（1个分片 S02）
- 代表证据：`artifact-workflow.ts:243`；`artifact-workflow.ts:255`；`delta.ts:6`「管理 Semantic Delta 内容」（无标注，对照）
- 问题：实验性标注以英文括注附于 description 末尾；中文描述无此标注亦无说明，标注形式与覆盖范围未统一。
- 待决：是否统一实验性标注的形式与位置；是否定义"实验性"判定规则。

#### M-22 格式前缀与冗余：错误码重复写入消息

- 现有写法：`INVALID_CHANGE_DIRECTORY: ${directory} must be a directory, not a file or symbolic link.` （change-plan.ts:17，码写入消息正文）；同文件其他 CliError 不写码（如 archive.ts:202 "No Xirang changes directory found. Run 'xirang setup' first."）（1个分片 S04）
- 代表证据：`change-plan.ts:17`「`INVALID_CHANGE_DIRECTORY: ${directory} must be a directory…`」；`archive.ts:202`「"No Xirang changes directory found. Run 'xirang setup' first."」
- 问题：错误码已作为 CliError 第一参数传入，change-plan.ts:17 又在消息中重复写出，呈现方式与同分片其他错误不一。（与 #100 同类，此处补充 S04 证据。）
- 待决：同 #100（消息是否带码前缀）；冗余码是否删除。

#### M-23 失败 / 诊断 / 警告的前缀（Failed to / Unable to / Warning / Could not）

- 现有写法：`Failed to install completion script:`（bash-installer.ts:303、fish-installer.ts:105、zsh-installer.ts:344）；`Failed to uninstall completion script:`（每个 installer 一处）；`Unable to configure .bashrc for completions:`（bash-installer.ts:147）；`Unable to remove .bashrc configuration:`（bash-installer.ts:203）；`⚠️  Warning: bash-completion package not detected`（bash-installer.ts:268，emoji 后两个空格，本分片唯一带 emoji 的消息）；其他 `Warning:` 无 emoji（powershell-installer.ts:192/217/249/264/278）；`Could not …` 3 处（输入统计）（1个分片 S05）
- 代表证据：`src/core/completions/installers/bash-installer.ts:303`「Failed to install completion script:」；`bash-installer.ts:147`「Unable to configure .bashrc for completions:」；`bash-installer.ts:268`「⚠️  Warning: bash-completion package not detected」
- 问题：失败句以 Failed to 开头，诊断句以 Unable to / Could not 开头，警告用 Warning: 且有 emoji 与双空格；前缀并存，没有统一的错误格式。
- 待决：错误与警告的统一前缀（词与是否带 emoji）；是否统一 Failed / Unable / Could not 的使用边界。

- 补充（警告 emoji 与前缀）：
  - 现有写法：`⚠️  Warning: bash-completion package not detected`（bash-installer.ts:268，emoji 后两个空格）为本分片唯一带 emoji 的消息；其他 `Warning:` 诊断无 emoji、无双空格（powershell-installer.ts:192 / 217 / 249 / 264 / 278）（1个分片 S05）
  - 代表证据：`src/core/completions/installers/bash-installer.ts:268`「⚠️  Warning: bash-completion package not detected」；`powershell-installer.ts:192`（`Warning:` 诊断，无 emoji）
  - 问题：同为 Warning: 前缀，bash 一处带 emoji 与双空格，PowerShell 各处均无。
  - 待决：警告前缀是否带 emoji；是否统一空格形式。

#### M-24 失败消息是否附修复建议

- 现有写法：`Failed to install completion script: ${msg}`（多数只拼接底层 error 文本）；`File is encoded as UTF-16 BE which is not supported.`（powershell-installer.ts:39）与同文件 `Please re-save as UTF-8 or UTF-16 LE, then retry.`（powershell-installer.ts:40，给出修复动作，全分片仅此一处使用 Please）（1个分片 S05）
- 代表证据：`fish-installer.ts:105`「Failed to install completion script:」；`powershell-installer.ts:39`「File is encoded as UTF-16 BE which is not supported.」；`powershell-installer.ts:40`「Please re-save as UTF-8 or UTF-16 LE, then retry.」
- 问题：多数失败句只给底层错误文本，不给用户可执行的下一步；PowerShell 的 UTF-16 BE 报错是例外。
- 待决：失败消息是否强制附修复建议；候选「Failed to install completion script: <原因>. <修复建议>」。

#### M-25 补全菜单的描述与分组标签

- 现有写法：zsh 顶层分组 `_describe "xirang command" commands`（zsh-generator.ts:67，带产品名）、子命令分组 `_describe "subcommand" subcommands`（zsh-generator.ts:119）；PowerShell 对 change / contract 值附类别前缀 `"Change: $_"`（powershell-generator.ts:188）、`"Contract: $_"`（:194）、`"Shell: $_"`（:206），而 change-or-contract-id 分支为 `"ParameterValue", $_`（:200，无前缀）（1个分片 S05）
- 代表证据：`src/core/completions/generators/zsh-generator.ts:67`「_describe "xirang command" commands」；`zsh-generator.ts:119`「_describe "subcommand" subcommands」；`powershell-generator.ts:188`「"Change: $_"」；`powershell-generator.ts:200`「"ParameterValue", $_)」
- 问题：zsh 顶层分组带产品名、子命令分组不带，用户在补全菜单中看到的分组名格式不统一；PowerShell 同一补全中类别前缀有无不一。
- 待决：补全分组标签的统一格式；类别前缀是否统一附加。

#### M-26 配置块标记与「勿手改」注释的用语

- 现有写法：`# Xirang shell completions configuration`（bash-installer.ts:107、powershell-installer.ts:155）；`# Xirang:START - Xirang completion (managed block, do not edit manually)`（powershell-installer.ts:206，标记行附说明）；`start: '# Xirang:START',`（bash-installer.ts:19，BASHRC_MARKERS 常量，无附加说明）；脚本头 `# Auto-generated - do not edit manually`（bash-generator.ts:35、fish-generator.ts:44）（1个分片 S05）
- 代表证据：`src/core/completions/installers/powershell-installer.ts:206`「# Xirang:START - Xirang completion (managed block, do not edit manually)」；`bash-installer.ts:19`「start: '# Xirang:START',」；`bash-generator.ts:35`「# Auto-generated - do not edit manually」
- 问题：三个 shell 的配置块首行文字相同，但 PowerShell 的 START 标记行附加了说明；同一"勿手改"语义在 profile 块用 managed block，在脚本头用 Auto-generated；"completions" 与 "completion" 在注释中混用。
- 待决：标记行是否允许附加说明（标记文本一致性）；"勿手改"语义的统一表述。

#### M-27 固定句与脚本头的一致性（非问题，供规范参考）

- 现有写法：`Completion script is already installed (up to date)` 在 fish / bash / zsh / powershell 四个 installer 中完全一致（4 处）；`Completion script is not installed` 同样四处一致；脚本头 `# <Shell> completion script for Xirang CLI` + `# Auto-generated - do not edit manually` 在 bash / fish / zsh / powershell 四个 generator 中同构（1个分片 S05）
- 代表证据：`src/core/completions/installers/fish-installer.ts:66`「Completion script is already installed (up to date)」；`bash-installer.ts:349`「Completion script is not installed」；`bash-generator.ts:34–35`（脚本头）
- 问题：输入判断此类固定句与头注释结构完全一致，本身不是错误；与 #32、#46 中不一致的成功 / 失败句形成对照。
- 待决：是否将这些固定句作为模板纳入规范。

#### M-28 AI 工具名称的括注与大小写（config.ts）

- 现有写法：`name: 'CodeBuddy Code (CLI)'` 与 `successLabel: 'CodeBuddy Code'`（config.ts:31，同行括注与否不同）；`successLabel: 'Continue (VS Code / JetBrains / Cli)'`（config.ts:32，同行 CLI 与 Cli 并存）；`successLabel: 'your AGENTS.md-compatible assistant'`（config.ts:49）；`name: 'AGENTS.md (works with Amp, VS Code, …)'`（config.ts:49，非 ASCII 省略号 …）（1个分片 S06）
- 代表证据：`src/core/config.ts:31`「name: 'CodeBuddy Code (CLI)'」；`config.ts:32`「successLabel: 'Continue (VS Code / JetBrains / Cli)'」；`config.ts:49`「name: 'AGENTS.md (works with Amp, VS Code, …)'」
- 问题：同类字段有的带括号说明、有的不带；同一行内 CLI 与 Cli 大小写不一；省略号用非 ASCII 字符。
- 待决：工具名称与括注的书写规则；省略号形式（… 或 ...）。

#### M-29 默认值与可选提示的句末标点（配置说明）

- 现有写法：`Default: ${JSON.stringify(fallback)}.`（config-prompts.ts:24，有句号）；`Default: ${JSON.stringify(value)}`（config-fields.ts:53，无句号）；`Optional; no additional requirement when absent.`（config-prompts.ts:24）；`Optional; example: ${JSON.stringify(field.example)}`（config-fields.ts:53）（1个分片 S06）
- 代表证据：`src/core/config-prompts.ts:24`「Default: ${JSON.stringify(fallback)}.」；`src/core/config-fields.ts:53`「Default: ${JSON.stringify(value)}」；`config-prompts.ts:24`「Optional; no additional requirement when absent.」
- 问题：同一份配置说明的两个生成函数中，同一字段的默认值片段句末标点不一致（有句号 / 无句号），可选提示的措辞也不同。
- 待决：字段说明片段的句末标点规则；两处生成函数是否共用模板。

#### M-30 错误消息的收尾方式（冒号接值 / 完整句）

- 现有写法：冒号接值、无句末标点 `'Not a managed directory: ' + blocked`（workspace.ts:10）、`Cannot read extension ${position}: ${error.message}`（manifest.ts:134）；无句末标点的完整句 `Key path must not be empty`（config-schema.ts:37）；有句号的完整句并给修复建议 `Correct the reference or provide a readable guidance file.`（config-check.ts:59）、`Inform the user; hook guidance is not delivered until the extension is repaired.`（load.ts:14）；`Unknown hook point '${point}'. Valid points: ...`（load.ts:28，句号位于中间）（1个分片 S06）
- 代表证据：`src/core/hooks/workspace.ts:10`「'Not a managed directory: ' + blocked」；`src/core/hooks/manifest.ts:134`「Cannot read extension ${position}: ${error.message}」；`src/core/hooks/load.ts:28`「Unknown hook point '${point}'. Valid points: ${hookNames.join(', ')}」
- 问题：错误消息存在冒号接值、完整句有句号、完整句无句号三种收尾方式，且同一模块内并存；有无修复建议也不统一。
- 待决：错误消息的收尾方式模板；是否统一带句号。

#### M-31 交互快捷键与 Enter 动作词（select / confirm）

- 现有写法：`Press Enter to select tools...`（welcome-screen.ts:31，省略号 ...）；`${chalk.cyan('Enter')} confirm`（searchable-multi-select.ts:155）；快捷键提示 `navigate • Space toggle • Backspace remove • Enter confirm`（searchable-multi-select.ts:155，全英文）（1个分片 S08）
- 代表证据：`src/ui/welcome-screen.ts:31`「Press Enter to select tools...」；`src/prompts/searchable-multi-select.ts:155`「${chalk.cyan('Enter')} confirm」
- 问题：同一 Enter 键动作在欢迎屏称 select，在选择器称 confirm；快捷键提示与状态标签全为英文，省略号写法（...）与其他提示不统一。
- 待决：交互动作词统一（select / confirm）；交互文案的语言策略。

#### M-32 「未初始化」/「未找到项目」提示语

- 现有写法：中文带句号「运行 'xirang setup' 进行设置。」（1处）；中文无句号「未找到 Xirang 项目」（1处）；英文「Run 'xirang setup' first.」（1处）（约3处/1个分片 C08）
- 代表证据：`update.ts:67`「运行 'xirang setup' 进行设置。」；`view.ts:638`「未找到 Xirang 项目」；`list.ts:93`「Run 'xirang setup' first.」
- 问题：同一「未初始化」情形在一个分片内用三种表述，语言、句号与引号均不同。
- 待决：统一语言（中文 / 英文 / 按命令语境区分）；统一句末标点；若统一，定标准句式。

#### M-33 JSON 版本字段的键名与类型

- 现有写法：`schemaVersion: '1'`（字符串，键名 schemaVersion）（1处）；`version: 5`（数字，键名 version）（1处）（2处/1个分片 C08）
- 代表证据：`semantic-diff.ts:67`「schemaVersion: '1';」；`view.ts:177`「version: 5;」
- 问题：同类结构的版本号在键名与值类型上都不一致。
- 待决：统一键名（schemaVersion / version）与类型（字符串 / 数字）；或区分用途并定义边界。

#### M-34 「写回」及 writeback / written back

- 现有写法：中文「写回」（expected-model-writeback.ts:130）；命令词 `writeback`（expected-model-writeback.ts:23）；英文被动句 `written back`（expected-model-writeback.ts:42、:155）（约4处/1个分片 C08）
- 代表证据：`expected-model-writeback.ts:130`「只能写回活动 Change。」；`expected-model-writeback.ts:23`「via xirang delta writeback <change>」；`expected-model-writeback.ts:42`「are written back」；`expected-model-writeback.ts:155`「Only Element edits are written back.」
- 问题：同一动作在中文「写回」、命令词 writeback、英文 written back 之间切换，没有对译约定。
- 待决：中文统一为「写回」或其他译名；英文以命令词 writeback 为准还是以动词短语 write back 为准；命令名与错误码是否保留英文原样。

- 补充（writeback 在命令、描述与错误码中）：
  - 现有写法：命令 `command('writeback <change>')`（delta.ts:7）；描述「写回 Delta 源文件」（delta.ts:8）、「输出结构化写回结果」（delta.ts:10）；错误码 `'WRITEBACK_FAILED'`（delta.ts:21）（1个分片 S02）
  - 代表证据：`delta.ts:7`「command('writeback <change>')」；`delta.ts:8`「写回 Delta 源文件」；`delta.ts:10`「输出结构化写回结果」；`delta.ts:21`「'WRITEBACK_FAILED'」
  - 问题：命令名与错误码用英文 writeback / WRITEBACK，描述用中文「写回」，同一动作无统一对译（与 #58 同源）。输入第 2 条证据行另含一个残片 `src/commands/arch/search.ts:0`，属粘贴错误，未采用。
  - 待决：同 #58（中文对译与英文词形）。

#### M-35 「候选」与 Candidate

- 现有写法：中文句内「候选 Delta」（expected-model-writeback.ts:221）；英文消息「A Candidate write」（write-claim.ts:69）、「Invalid Candidate history ID.」（promotion-paths.ts:15）；UI 标签 `label: 'Candidate'`（view.ts:147）（约4处/1个分片 C08）
- 代表证据：`expected-model-writeback.ts:221`「候选 Delta 不能完整表达提交的目标内容。」；`write-claim.ts:69`「A Candidate write」；`promotion-paths.ts:15`「Invalid Candidate history ID.」；`view.ts:147`「label: 'Candidate'」
- 问题：同一概念在中文句中译作「候选」，在英文消息与 UI 中保留 Candidate；定义正文与层级树对此词的处理也不一致（据输入原述）。
- 待决：统一为「候选」或保留 Candidate；英文输出是否保留该专有名；中英是否可在同一句内混用。

- 补充（Candidate 大小写与命令名）：
  - 现有写法：消息 `Candidate init requires --from <current|clean> or --from-path <path>.`（candidate.ts:31，命令名 init 小写、Candidate 大写）（1个分片 S02）
  - 代表证据：`candidate.ts:31`「Candidate init requires --from <current|clean> or --from-path <path>.」
  - 问题：同一句中 Candidate 首字母大写，而其他位置命令名与子命令为小写。
  - 待决：同 #60（「候选」与 Candidate 的对译及大小写）。

#### M-36 `changes` 字段与「改进提交」

- 现有写法：字段名 `changes`（列出 Opt 交付的提交列表，import.ts:29）；报错用 "improvement commits"（import.ts:33）（2处/1个分片 C10）
- 代表证据：`src/core/quality/import.ts:29`「if ('changes' in opinion) {」；`src/core/quality/import.ts:33`「Expected distinct improvement commits after the start」
- 问题：字段名 changes 与术语 Change 同形，但实际指 improvement commits，容易与 Change 混淆。
- 待决：字段更名（如 commits / improvements），或明确 changes 与 Change 无关；报错统一用 improvement commits 还是字段名。

#### M-37 record 的名词 / 动词多义

- 现有写法：名词 `Quality record`（diagnostics.ts:6，指 .quality.json）；名词 `Record`（document.ts:213「Record must be valid UTF-8」，首字母大写）与 `record`（document.ts:148「Unsupported record format」，小写，同一对象）；动词 `or record why Opt did not run`（protocol.ts:7）（4处/1个分片 C10）
- 代表证据：`src/core/quality/diagnostics.ts:6`「Quality record must be a regular file.」；`src/core/record/document.ts:213`「Record must be valid UTF-8」；`src/core/record/document.ts:148`「Unsupported record format」；`src/core/quality/protocol.ts:7`「or record why Opt did not run」
- 问题：名词 record 指两种文件（.quality.json 与设计记录），动词 record 指写入；同一设计记录在 document.ts 内大小写不一。
- 待决：区分 Quality record 与 Record（设计记录）的边界；动词是否改用 write / log 等；首字母统一规则。

- 补充（「Decision Record」与 Record 的称呼）：
  - 现有写法：命令描述 `Manage Decision Records by filename`（record.ts:229）；其余用户文本 `Read an unreadable Record and its digest`（record.ts:265）、`Supply the Record using --from <path>`（record.ts:39）；空结果小写 `no records`（record.ts:118）（1个分片 S03）
  - 代表证据：`src/commands/record.ts:229`「Manage Decision Records by filename」；`src/commands/record.ts:39`「Supply the Record using --from <path>」；`src/commands/record.ts:118`「no records」
  - 问题：命令描述用全称 Decision Records，其余用户文本只用 Record；空结果用小写 records。输入称 Record 首字母大写，而 Decision Record 为另一概念的全称，二者关系未在文中说明。
  - 待决：Decision Record 与 Record 的全称 / 简称边界；空结果句的大小写。

#### M-38 「不存在」的状态值与错误码后缀

- 现有写法：状态值 `absent`（state.ts:108）与 `missing`（state.ts:109）；错误码后缀 `BASELINE_MISSING`（assignments.ts:26）、`ASSIGNMENT_NOT_FOUND`（assignments.ts:75），输入另列 UNKNOWN 后缀（约4处/1个分片 C10）
- 代表证据：`state.ts:108`「record ? 'present' : 'absent'」；`state.ts:109`「{ status: 'missing', next: ... }」；`assignments.ts:26`「'BASELINE_MISSING'」；`assignments.ts:75`「'ASSIGNMENT_NOT_FOUND'」
- 问题：同样表示「不存在」，状态值用 absent 与 missing 两个词，错误码用 MISSING、NOT_FOUND、UNKNOWN 三种后缀。
- 待决：统一状态词（absent 或 missing）；统一码名后缀（_MISSING 或 _NOT_FOUND）；或分别定义语义（如 absent 指无记录，missing 指缺文件）。

- 补充（「名称不存在」的措辞）：
  - 现有写法：`Unknown item '`（show.ts:55，码 UNKNOWN_ITEM；validate.ts:179，码 UNKNOWN_ITEM）；`Unknown change '`（validate.ts:199，码 UNKNOWN_CHANGE）；`Change '${changeName}' not found.`（workflow/shared.ts:98，码 UNKNOWN_CHANGE）（1个分片 S03）
  - 代表证据：`show.ts:55`「"Unknown item '" + itemName + "'"」；`validate.ts:199`「Unknown change '」；`workflow/shared.ts:98`「Change '${changeName}' not found.」
  - 问题：同为"名字在工作区中找不到"，有 Unknown item / Unknown change / not found（及 #65 的 Element not found）四种措辞；同一对象的错误码 UNKNOWN_ITEM 与 UNKNOWN_CHANGE 并存。
  - 待决：统一「不存在」措辞；同一对象是否只用一个错误码。

#### M-39 Required Correction 与 corrections 标签

- 现有写法：输出标签与字段 `corrections`（task-progress.ts:51、:120）；注释与枚举源 `Required Correction`（task-progress.ts:39）；注释 `Required Corrections`（task-progress.ts:57）；另有 `goals` 标签（同文件）（约4处/1个分片 C11）
- 代表证据：`task-progress.ts:39`「Every disposed Goal and Required Correction with its stated reason」；`task-progress.ts:51`「corrections: taskProgress(tasks.requiredCorrections),」；`task-progress.ts:120`「group('corrections', corrections)」
- 问题：对外标签与字段写 corrections，注释与枚举源写 Required Correction(s)；goals 标签与 Goal 概念对应，二者处理方式不同。
- 待决：对外标签是否改为 Required Corrections 或保持 corrections；字段与定义术语的对应关系是否明文化。

#### M-40 Semantic Delta 的写法（定义 / ID / 诊断码）

- 现有写法：定义层级 `Semantic Delta`（xirang-definition.md:27，「2. Semantic Delta」）；ID `'semantic-delta'`（definition.ts:49，kebab）；诊断码缩写 `DELTA_CHANGED`（diagnostic-registry.ts:88）与 `'unreferenced-delta-section'`（diagnostic-registry.ts:315）（约4处/1个分片 C11）
- 代表证据：`xirang-definition.md:27`「2. Semantic Delta」；`definition.ts:49`「'semantic-delta': ['design'],」；`diagnostic-registry.ts:88`「DELTA_CHANGED: error,」；`diagnostic-registry.ts:315`「'unreferenced-delta-section': warning,」
- 问题：同一概念在正文、ID 与诊断码中分别为 Semantic Delta、semantic-delta、DELTA，三种形式并存（ID 与码属机器标识，与正文用词是否需一致待定）。
- 待决：正文与机器标识的对应规则（是否允许缩写 DELTA）；诊断码是否统一以全称或缩写为前缀。

#### M-41 Relation 与 Relationship 缩写

- 现有写法：`INVALID_RELATION_ENDPOINT`（diagnostic-registry.ts:171）、`DUPLICATE_RELATION`（diagnostic-registry.ts:96）与 `INVALID_RELATIONSHIP_PRESENTATION`（diagnostic-registry.ts:170）、`UNRESOLVED_RELATIONSHIP_ENDPOINT`（diagnostic-registry.ts:283）；定义层级用复数 Relationships（约4处/1个分片 C11）
- 代表证据：`diagnostic-registry.ts:171`「INVALID_RELATION_ENDPOINT: error,」；`diagnostic-registry.ts:96`「DUPLICATE_RELATION: error,」；`diagnostic-registry.ts:170`「INVALID_RELATIONSHIP_PRESENTATION: error,」
- 问题：诊断码中 RELATION 与 RELATIONSHIP 两种写法并存（2 对 2），与定义层级的 Relationships 不统一。
- 待决：码名统一为 RELATION 还是 RELATIONSHIP；是否需要在定义中写明缩写规则。

#### M-42 构建命令名（pnpm build / likec4:build）与 LikeC4 大小写

- 现有写法：`pnpm build`（或 `pnpm --dir likec4 build`）（runner.ts:90）；`pnpm likec4:build`（runner.ts:95）；大写 `LikeC4` 与小写 `likec4` 同文件并存（runner.ts:89、:90）（约3处/1个分片 S01）
- 代表证据：`src/commands/arch/runner.ts:90`「Run `pnpm build` (or `pnpm --dir likec4 build`) to compile the production build.」；`src/commands/arch/runner.ts:95`「run `pnpm likec4:build` first.」；`src/commands/arch/runner.ts:89`「warning: LikeC4 sources are newer than dist」
- 问题：同一构建动作在两条提示中写法不同；LikeC4 与 likec4 大小写混用。
- 待决：同一构建动作的标准命令名；LikeC4 与 likec4 的统一写法（产品名或包名）。

#### M-43 规范性与状态措辞（must / required / optional）

- 现有写法：`must resolve to`（cli/index.ts:127，陈述要求）；`must-change / must-verify`（impact.ts:278，非规范用法）；`required / optional` 作状态词（query.ts:88 contractSummary；plan-remove.ts:202「reconciliation required before …」）（约4处/1个分片 S01）
- 代表证据：`src/cli/index.ts:127`「must resolve to」；`src/commands/arch/impact.ts:278`「must-change / must-verify」；`src/commands/arch/query.ts:88`（contractSummary 中的 required / optional）；`plan-remove.ts:202`「reconciliation required before …」
- 问题：本分片未见 SHALL / MUST / 须 / 必须 / 应 / 禁止 等规范性用法；must 同时出现为要求语与标签词，二者形式相近。
- 待决：CLI 文案是否需要规范性强度词表；must 作为要求语与作为标签词是否区分；本输入仅为 CLI 分片，G 分片的规范性用词另行核对。

- 补充（约束措辞：must / requires / is required / Required with）：
  - 现有写法：`Search query must not be empty`（search.ts:96）；`--from must be "current" or "clean".`（candidate.ts:30）；`Uninstalling shell completion requires confirmation.`（completion.ts:224）；`--all flag is required for reset`（config.ts:281）；`Required with --not-performed`（quality.ts:62）；`Use either --from … or --from-path …`（candidate.ts:26）（1个分片 S02）
  - 代表证据：`search.ts:96`「Search query must not be empty」；`candidate.ts:30`「--from must be "current" or "clean".」；`completion.ts:224`「Uninstalling shell completion requires confirmation.」；`config.ts:281`「--all flag is required for reset」
  - 问题：表达前置条件与必选约束时同时使用 must、requires、is required、Required with、Use either 等，强度与句式无统一规则。
  - 待决：约束类措辞表（如 must / requires / is required 择一）；区分"参数要求"与"操作前提"。

- 补充（规范性与时效措辞、旧词与 archive 对译）：
  - 现有写法：强度词小写 `must`（search.ts:96、candidate.ts:30）、`requires`（completion.ts:224、config.ts:287）、`is required`（config.ts:281）、`Required with`（quality.ts:62）；时效 `currently`（config.ts:57）、`yet`（completion.ts:74）；`archived change`（completion.ts:305）与定义层级的「封存」（输入称 `xirang archive` 命令一致）（1个分片 S02）
  - 代表证据：`search.ts:96`「Search query must not be empty」；`completion.ts:224`「Uninstalling shell completion requires confirmation.」；`completion.ts:305`「archived change」
  - 问题：CLI 中未见大写 SHALL / MUST；输入另称未见 OpenSpec / openspec / opsx / spec(s) / capability / proposal 等旧词；archive 在定义正文为「封存」，CLI 输出为 archived change，中英对译未定。
  - 待决：同 #71（规范性措辞）；「archive」的中文对译（封存 / 归档）与英文输出用词。

- 补充（规范性措辞：SHALL / MUST 与中文「必须 / 不得」）：
  - 现有写法：校验消息 `'must contain SHALL or MUST'`（change-compiler.ts:252，英文）；检测 `containsShallOrMust(text)`（change-compiler.ts:247，仅识别 SHALL / MUST）；定义正文 `是否必须具有 Element Contract`（xirang-definition.md:119）、`该内容必…`（xirang-definition.md:201，中文「必须」）；输入称定义全文 SHALL / MUST 计 0 次（1个分片 S04）
  - 代表证据：`change-compiler.ts:252`「'must contain SHALL or MUST'」；`change-compiler.ts:247`「containsShallOrMust(text)」；`xirang-definition.md:119`「是否必须具有 Element Contract」
  - 问题：项目定义以中文「必须」「不得」表达规范性，而校验消息与检测逻辑只认英文 SHALL / MUST，两套措辞并存；检测不识别中文。
  - 待决：规范性强度词以中文还是英文为准；检测逻辑是否需同时覆盖两种。

#### M-44 选项说明措辞（如 Output as JSON）

- 现有写法：布尔开关多以 Enable / Disable / Skip / Show / Include / Output / Encode / Force 开头（cli/index.ts:185「Enable strict validation mode」、cli/index.ts:189「Disable interactive prompts」）；输出格式选项有 "Output as JSON"（3处）、"Encode … as JSON"（2处）、"Output canonical JSON"（4处，arch）、"Output structured JSON"（1处，plan-remove.ts:204）（约10处/1个分片 S01）
- 代表证据：`src/cli/index.ts:185`「Enable strict validation mode」；`src/cli/index.ts:189`「Disable interactive prompts」；`src/commands/arch/plan-remove.ts:204`「Output structured JSON」；`src/cli/index.ts:188`「(defaults to env XIRANG_CONCURRENCY or 6)」
- 问题：同一输出格式选项的说明出现 Output as / Encode … as / Output canonical / Output structured 等多种写法；带默认值的说明与参数默认值分开书写。
- 待决：为输出格式选项规定固定说明句式；默认值是否统一写入说明。

- 补充（`--json` 选项说明）：
  - 现有写法：「Output as JSON」（config.ts:70，另 :81、:96、:181、:201 同；artifact-workflow.ts:248 同）；「Output structured JSON」（candidate.ts:95，另 :107、:131 同）；「Output JSON」（quality.ts:56）；「Output structured check results」（hooks.ts:14）、「Output structured hook data」（hooks.ts:26）；另有中文 1 处、英文定制句 2 处（输入未给位置）（1个分片 S02）
  - 代表证据：`config.ts:70`「Output as JSON」；`candidate.ts:95`「Output structured JSON」；`quality.ts:56`「Output JSON」；`hooks.ts:14`「Output structured check results」
  - 问题：输入称同一 `--json` 选项说明共 13 处、5 种说法，语言与长短不统一（与 所列 Output as / Encode … as JSON 等同类）。
  - 待决：`--json` 说明的固定句式；是否统一为一种。

#### M-45 命令 description 的句式与句号

- 现有写法：动词原形开头为主（cli/index.ts:121「Update Xirang instruction files in the current project」；cli/index.ts:179「Validate changes and Element Contracts」；arch/index.ts:38「Read complete Declarations and optional Contracts …」）；名词短语（cli/index.ts:69「AI-native system for semantic-model-driven development」）；动词列表（arch/index.ts:36「Query, search, analyze, validate, and export …」）；句末均无句号（1个分片 S01）
- 代表证据：`src/cli/index.ts:121`「Update Xirang instruction files in the current project」；`src/cli/index.ts:69`「AI-native system for semantic-model-driven development」；`src/commands/arch/index.ts:36`「Query, search, analyze, validate, and export」
- 问题：description 的首词形态有动词原形与名词短语两种；句末无句号是统一的，但与 message 的句号规则（见 #15）不同。
- 待决：description 是否统一为动词原形开头；句末无句号是否作为正式规则保留。

- 补充（命令 description 的动词与语言）：
  - 现有写法：查看类 Show（config.ts:69、:80、:95）、Print（config.ts:98）、Display（artifact-workflow.ts:243）、Report（candidate.ts:94、artifact-workflow.ts:245）、Get（config.ts:200）、List（hooks.ts:25）；管理类 Manage（quality.ts:52、candidate.ts:81）、管理（delta.ts:6）、Inspect（hooks.ts:12）；创建类 Create（candidate.ts:85、artifact-workflow.ts:251、:255）（约16处/1个分片 S02）
  - 代表证据：`config.ts:69`「Show config file location」；`hooks.ts:12`「Inspect extensions」；`quality.ts:52`「Manage the implementation baseline and imported Review and Opt history」；`delta.ts:6`「管理 Semantic Delta 内容」
  - 问题：同为查看或管理类动作，动词各异（Show / Print / Display / Report / Get / List；Inspect / Manage / 管理）；description 中英混用（见 #81）。
  - 待决：description 动词表（查看类、管理类、创建类）；是否收敛到固定动词。

- 补充（工作流描述的句末与语气）：
  - 现有写法：祈使无句号 `'Form the complete Change from the confirmed design'`（registry.ts:30）、`'Deliver or abandon a Change'`（registry.ts:54）；动名词有句号 `'Implementing an Xirang Change.'`（registry.ts:46）；祈使有句号 `'Create or update a Change from an existing implementation.'`（registry.ts:70）（1个分片 S07）
  - 代表证据：`src/core/templates/manifest/registry.ts:30`「'Form the complete Change from the confirmed design'」；`registry.ts:46`「'Implementing an Xirang Change.'」；`registry.ts:70`「'Create or update a Change from an existing implementation.'」
  - 问题：6 条工作流描述中仅 2 条带句号，语气祈使与动名词混用；这些描述会被写入 workflow-stages 表格（guidance-templates.ts:47）。
  - 待决：工作流描述的语气与句末规则。

#### M-46 输出语言（英文 / 中文）

- 现有写法：S01 分片的面向用户文本全部为英文，`src/cli/index.ts` 与 12 个分片文件中无中文字符（经 grep 验证，据输入原述）；标点上双引号（cli/index.ts:103）与单引号（active-change.ts:23）并存；破折号 "—" 仅见于 impact.ts:278（1个分片 S01）
- 代表证据：`src/cli/index.ts:103`「Path "${targetPath}" is not a directory」；`src/commands/arch/active-change.ts:23`「Unknown change '${change}'」；`src/commands/arch/impact.ts:278`「must-change / must-verify」
- 问题：本段分片内语言为纯英文，但另一分片的 CLI 输出出现中文文本（见 的补充条目），语言规则需跨分片核对。
- 待决：CLI 面向用户文本统一英文还是中文，或按命令分工（见补充条目）；破折号与引号规则。

- 补充（输出语言：中英文按文件分裂）：
  - 现有写法：英文为主：`hooks.ts:12`「Inspect extensions」、`quality.ts:52`「Manage the implementation baseline and imported Review and Opt history」、`artifact-workflow.ts:152`「No active changes.」；中文：`delta.ts:6`「管理 Semantic Delta 内容」、`delta.ts:8`「写回 Delta 源文件」、`delta.ts:13`「请从 stdin 提交完整目标模型文本。」；中英混合：`delta.ts:18`「ignored ${item.scope} ${item.name}: ${item.reason}」（英文小写句，无前缀）（约7处/2个分片 S02、S01）
  - 代表证据：`src/commands/hooks.ts:12`「Inspect extensions」；`src/commands/delta.ts:6`「管理 Semantic Delta 内容」；`src/commands/artifact-workflow.ts:152`「No active changes.」；`src/commands/delta.ts:18`「ignored ${item.scope} ${item.name}: ${item.reason}」
  - 问题：同一 CLI 中 delta.ts 以中文为主、其余文件以英文为主；delta.ts:18 在中文文件中输出英文句，语言规则按文件而非按语义分裂。称其所列文件无中文，结论仅限 S01 范围。
  - 待决：CLI 面向用户文本统一英文还是中文；若按命令分工，划定边界并定义；delta.ts 等中文文件是否迁移。

- 补充（输出标签的英文化与中文化）：
  - 现有写法：英文标签 `Baseline for ${change}`（quality.ts:71）；定义层级中文「实施基线」（xirang-definition.md:297）；英文 key=value 与 excerpt：`parent=${match.parent ?? '(none)'}`（search.ts:165）、`excerpt of ${hit.totalChars} chars`（search.ts:167）；进度行 `${label}: ${total} total, ${done} done, ${skipped} skipped, ${pending} pending`（artifact-workflow.ts:162）（约5处/2个分片 S02）
  - 代表证据：`src/commands/quality.ts:71`「Baseline for ${change}」；`src/commands/arch/search.ts:165`「parent=${match.parent ?? '(none)'}」；`src/commands/arch/search.ts:167`「excerpt of ${hit.totalChars} chars」；`src/commands/artifact-workflow.ts:162`「${label}: ${total} total, ${done} done, ${skipped} skipped, ${pending} pending」
  - 问题：定义中文术语「实施基线」在 CLI 中被英文标签化；人读输出中英文 key 与中文说明混用，中文环境下不自然。
  - 待决：人读输出标签用中文还是英文；key=value 形式是否保留。输入给出候选：「实施基线 (${change})」「上级：…」「摘录（共 N 字符）」「${label}：共 ${total}，完成 ${done}，跳过 ${skipped}，待办 ${pending}」。

- 补充（CLI 输出语言：补全安装指引全部为英文）：
  - 现有写法：`Note: Oh My Zsh typically auto-loads completions from custom/completions.`（zsh-installer.ts:357）；`To enable completions, add the following to your ~/.bashrc file:`（bash-installer.ts:319）；`Completion script installed successfully for PowerShell`（powershell-installer.ts:342）；9 个文件未发现中文字符（输入 grep 结果）（1个分片 S05）
  - 代表证据：`src/core/completions/installers/zsh-installer.ts:357`「Note: Oh My Zsh typically auto-loads completions from custom/completions.」；`bash-installer.ts:319`「To enable completions, add the following to your ~/.bashrc file:」
  - 问题：本分片所有面向用户的文本均为英文，与中文文档语境不一致；输入称"本身不是错误，但应在规范中明确 CLI 输出语言"。
  - 待决：同 #80（CLI 输出语言策略）。

- 补充（校验消息的语言与提示策略）：
  - 现有写法：`SECTION_EMPTY: 'Section text cannot be empty'`（constants.ts:8），全英文、无前缀、无修复指引（1个分片 S08）
  - 代表证据：`src/core/validation/constants.ts:8`「SECTION_EMPTY: 'Section text cannot be empty'」
  - 问题：校验消息全为英文，与中文定义语境并存，无统一语言策略。
  - 待决：同 #80（输出语言策略）。

#### M-47 「制品」与 artifact 的对译

- 现有写法：定义层级中文「尚未完成的制品与工作」（xirang-definition.md:317）；CLI 固定英文 `Missing required artifact: ${id}`（artifact-workflow.ts:108）与 `artifacts:`（artifact-workflow.ts:209）（约3处/2个分片 S02、定义文件）
- 代表证据：`xirang-definition.md:317`「尚未完成的制品与工作」；`src/commands/artifact-workflow.ts:108`「Missing required artifact: ${id}」；`src/commands/artifact-workflow.ts:209`「artifacts:」
- 问题：定义正文用「制品」，CLI 固定英文 artifact，尚无对应规则。
- 待决：「制品」与 artifact 的对译是否固定；CLI 输出是否译为中文。

- 补充（「制品」与 artifact）：
  - 现有写法：`Cannot load guidance for artifact '${artifact.id}'`（artifact-references.ts:29，代码 artifact 为唯一叫法）；注释 `Subagent artifacts are tool-native agent files`（subagent-generation.ts:4，仅作对照）；定义 `尚未完成的制品与工作`（xirang-definition.md:317）、`durable artifact`（xirang-definition.md:161）（1个分片 S07 及定义文件）
  - 代表证据：`src/core/templates/fragments/artifact-references.ts:29`「Cannot load guidance for artifact '${artifact.id}'」；`xirang-definition.md:317`「尚未完成的制品与工作」；`xirang-definition.md:161`「durable artifact」
  - 问题：定义中同一概念既用「制品」也用英文 artifact；代码中 artifact 为唯一叫法，面向用户的中文文案尚未统一。
  - 待决：同 #85（制品与 artifact 的对译）。

#### M-48 错误信息的首词模式（Invalid / Unknown / Unsupported 等）

- 现有写法：`Invalid …`（quality.ts:47、config.ts:156、config.ts:236、config.ts:252）；`Unknown …`（expected.ts:62）；`Ambiguous …`（expected.ts:59）；`Missing …`（artifact-workflow.ts:108、:225）；`Unsupported …`（completion.ts:310）；`Cannot read …`（config.ts:127、:134）；`Not a regular file`（config.ts:119）（约12处/1个分片 S02）
- 代表证据：`src/commands/quality.ts:47`「Invalid change name '${change}': ${validation.error}」；`src/commands/expected.ts:62`「Unknown …」；`src/commands/completion.ts:310`「Unsupported …」；`src/commands/config.ts:127`「Cannot read …」
- 问题：模式总体一致，但对同类「值不在可选集中」的情形分别使用 Invalid、Unknown、Unsupported 三词。
- 待决：错误首词模板（如仅用 Invalid 表示值不合法，Unknown 表示未知标识）；Unsupported 与 Invalid 的边界。

- 补充（兜底与空泛提示（Invalid））：
  - 现有写法：`setError(typeof result === 'string' ? result : 'Invalid')`（searchable-multi-select.ts:77）（1个分片 S08）
  - 代表证据：`src/prompts/searchable-multi-select.ts:77`「setError(typeof result === 'string' ? result : 'Invalid')」
  - 问题：兜底提示仅一词，无说明也无修复指引。输入候选：「输入无效，请重试」。
  - 待决：兜底提示的最低要求（是否须带原因与动作）。

#### M-49 可选值列表的前缀

- 现有写法：`Available changes: ${…}`（expected.ts:200）；`Candidates: ${…}`（expected.ts:236）；`Valid fields: ${…}`（config.ts:156）；`Valid keys: ${…}`（config.ts:215）（1个分片 S02）
- 代表证据：`expected.ts:200`「Available changes: ${active.join(', ')}」；`expected.ts:236`「Candidates: ${...}」；`config.ts:156`「Valid fields: ${candidates.join(', ')}」；`config.ts:215`「Valid keys: ${candidates.join(', ')}」
- 问题：同类「可选值列表」提示使用 Available / Candidates / Valid fields / Valid keys 四种前缀；field 与 key 同指配置项却用不同词。
- 待决：统一前缀（如 Valid X: / Available X:）；字段与键是否统一用词。

#### M-50 「重启 shell」类指引的措辞

- 现有写法：`Restart your ${shell} shell to activate completions.`（completion.ts:149）；`restart your ${shell} shell`（completion.ts:201，小写接入句）；`Restart your shell or run: ${reloadCmd}`（completion.ts:203）（1个分片 S02）
- 代表证据：`completion.ts:149`「Restart your ${shell} shell to activate completions.」；`completion.ts:201`「restart your ${shell} shell」；`completion.ts:203`「Restart your shell or run: ${reloadCmd}」
- 问题：同一提示在三处以不同主语（your / 无）、大小写与动词（activate / restart / run）表达。
- 待决：重启指引的固定句式（是否带 your；是否带 or run 命令）。

#### M-51 变更名占位符写法

- 现有写法：`<change-name>`（quality.ts:55）；`<change>`（delta.ts:7）；`<id>`（artifact-workflow.ts:244，`--change <id>`）；`<name>`（artifact-workflow.ts:254、:225，`change <name>`、`Missing required argument <name>`）（1个分片 S02）
- 代表证据：`quality.ts:55`「`${name} <change-name>`」；`delta.ts:7`「command('writeback <change>')」；`artifact-workflow.ts:244`「--change <id>」；`artifact-workflow.ts:225`「Missing required argument <name>」
- 问题：指代同一变更名的占位符有 `<change-name>`、`<change>`、`<id>`、`<name>` 四种。
- 待决：统一变更名占位符（如统一为 `<change>`）；选项占位符与位置参数占位符是否区分。

- 补充（变更名占位符）：
  - 现有写法：`<change>`（show.ts:29 `${itemName ?? '<change>'}`、delta.ts:7）；`<change-name>`（workspace.ts:29 `${role}-check <change-name>`、quality.ts:55）；`<name>`（record.ts:283 `--change <name>`）；`<item-name>`（validate.ts:157）；另有驼峰 `<reviewDigest>`（candidate.ts:130）、复合 `<entity>:<identity>`（expected.ts:59）、`<key>`（config.ts:199）、`<path>`（candidate.ts:87）（约8处/2个分片 S02、S03）
  - 代表证据：`show.ts:29`「${itemName ?? '<change>'}」；`workspace.ts:29`「`${role}-check <change-name>`」；`record.ts:283`「requiredOption('--change <name>'」；`validate.ts:157`「xirang validate <item-name>」
  - 问题：指代同一「变更名」的占位符在四处为 `<change>`、`<change-name>`、`<name>`、`<item-name>`；占位符既有驼峰也有连字符（`<reviewDigest>` 与 `<change-name>`）。输入称 S03 为"五种写法"，实际列出四种，另有 `<id>`、`<identity>`、`<sha256>`。
  - 待决：统一变更名占位符；占位符命名采用 kebab 还是 camel；选项占位符与位置参数占位符是否区分。

#### M-52 project-level 与 project（配置相关）

- 现有写法：`Show normalized project-level configuration`（config.ts:95）；`for project configuration`（config.ts:62）；`Read-only detailed project configuration validation`（config.ts:180）；`Project configuration ${file.path}`（config.ts:189）（1个分片 S02）
- 代表证据：`config.ts:95`「Show normalized project-level configuration」；`config.ts:62`「for project configuration」；`config.ts:189`「Project configuration ${file.path}」
- 问题：同一概念前缀在 project-level 与 project 之间切换，首字母也不统一（Project configuration 与 project configuration 并存）。
- 待决：project-level 与 project 的使用边界；标题首字母规则。

#### M-53 确认类提示是否附修复动作（是否附修复建议）

- 现有写法：`Uninstalling shell completion requires confirmation.`（completion.ts:224），只说明需要确认，未提示如何确认（1个分片 S02）
- 代表证据：`completion.ts:224`「Uninstalling shell completion requires confirmation.」
- 问题：确认类提示只陈述需要确认，没有给出用户可执行的下一步。
- 待决：确认类提示是否统一附修复动作；输入候选「卸载需要确认；如需跳过确认，请使用 --yes。」

- 补充（错误消息是否附修复建议）：
  - 现有写法：退役键 `The ${rootKey} configuration has been retired`（config-schema.ts:42，未告知替代方式）；兜底 `'Unknown validation error'`（config-schema.ts:201，未说明原因）；对照：manifest.ts:40–44 的 suggestion 全部为祈使句并以句号结尾（1个分片 S06）
  - 代表证据：`src/core/config-schema.ts:42`「`The ${rootKey} configuration has been retired`」；`src/core/config-schema.ts:201`「'Unknown validation error'」；`manifest.ts:40–44`（带 suggestion 的做法）
  - 问题：退役键提示未告知替代方式，兜底提示未说明原因；与 load.ts / manifest.ts 中带 suggestion 的做法不一致。
  - 待决：是否统一要求错误消息附替代方式或修复建议。

#### M-54 人称与称谓（you / 无人称 / Please / Agent / user）

- 现有写法：第二人称 `Restart your ${shell} shell`（completion.ts:149）、`Restart your shell`（completion.ts:203）；无人称 `Could not auto-detect shell.`（completion.ts:67）、`No editor configured`（config.ts:331）；礼貌词 `Please specify shell explicitly.`（completion.ts:67）；Agent 与用户称谓 `Agent actions:`（config.ts:134）、`Confirm the reset scope with the user`（config.ts:281）（1个分片 S02）
- 代表证据：`completion.ts:67`「Could not auto-detect shell. Please specify shell explicitly.」；`completion.ts:149`「Restart your ${shell} shell to activate completions.」；`config.ts:134`「Agent actions:」；`config.ts:281`「Confirm the reset scope with the user」
- 问题：同一文件中第二人称、无人称、礼貌词 Please 与对 Agent / 用户的指令并存，读者对象不统一。
- 待决：面向用户与面向 Agent 的称谓规则（如 Agent / user / you 的使用）；是否允许 Please。

#### M-55 空结果句式与空值写法

- 现有写法：`No change entries.`（expected.ts:215、:245）、`No active changes.`（artifact-workflow.ts:152）、`No matches.`（search.ts:162）、`No extensions are enabled.`（hooks.ts:20）、`No editor configured`（config.ts:331，无句号）；空值 `none`（artifact-workflow.ts:202-203，小写）、`(none)`（search.ts:165）、`-`（hooks.ts:50）（约8处/1个分片 S02）
- 代表证据：`expected.ts:215`「No change entries.」；`artifact-workflow.ts:152`「No active changes.」；`config.ts:331`「No editor configured」；`hooks.ts:50`（空值 `-`）
- 问题：空结果句末标点有无不一；空值占位 none / (none) / - 三种并存。（另见同类空状态写法，已在 S08 中记录。）
- 待决：空结果句式模板（如 No X found. 或 No X.）及句号；空值占位统一为一种。

- 补充（「空状态」写法）：
  - 现有写法：`chalk.dim('(none selected)')`（searchable-multi-select.ts:145）、`chalk.cyan(names || '(none)')`（:132）、`chalk.yellow('  No matches')`（:160）（1个分片 S08）
  - 代表证据：`src/prompts/searchable-multi-select.ts:145`「chalk.dim('(none selected)')」；`searchable-multi-select.ts:132`「chalk.cyan(names || '(none)')」；`searchable-multi-select.ts:160`「chalk.yellow('  No matches')」
  - 问题：同一组件中空状态分别写作 (none selected)、(none)、No matches，括注与句式不一。
  - 待决：同 #97（空结果句式与空值占位）。

#### M-56 检查结果的状态值与检查项名（record validate 与 validate）

- 现有写法：`record validate` 的 `structure: 'passed' | 'failed' | 'not-run'`（record.ts:127）、`format: 'passed' | 'failed'`（record.ts:127）；`validate` 的 `type CheckStatus = 'ok' | 'failed' | 'skipped';`（validate.ts:47）、`tasks: … 'skipped' : … 'ok'`（validate.ts:316）；检查项名 record 为 format / structure / drift，validate 为 delta / target / tasks / records（validate.ts:48）（1个分片 S03）
- 代表证据：`src/commands/record.ts:127`「checks: { format: 'passed' | 'failed'; structure: 'passed' | 'failed' | 'not-run'; drift: ... | 'not-run' }」；`src/commands/validate.ts:47`「type CheckStatus = 'ok' | 'failed' | 'skipped';」；`src/commands/validate.ts:48`「interface ChangeChecks { delta: CheckStatus; target: CheckStatus; tasks: CheckStatus; records: CheckStatus }」
- 问题：两命令都输出"检查项 + 结果"，但结果值一个用 passed / not-run，一个用 ok / skipped；检查项名也完全不同。
- 待决：统一检查状态词表（如 passed / failed / skipped 或 ok / failed / skipped）；检查项名是否按对象统一。

#### M-57 错误消息是否以错误码为前缀

- 现有写法：带码前缀 `INVALID_ARCHIVE_HISTORY_DIRECTORY: ${directory} must be ...`（archive-paths.ts:30）、`UNREADABLE_TASKS: Expected a readable tasks.md file. ...`（validate.ts:331）；无码前缀 `Invalid change name '${changeName}': ...`（shared.ts:87）、`Cannot read Record input: ...`（record.ts:35）（1个分片 S03）
- 代表证据：`src/core/archive-paths.ts:30`「INVALID_ARCHIVE_HISTORY_DIRECTORY: ${directory} must be ...」；`src/commands/validate.ts:331`「UNREADABLE_TASKS: Expected a readable tasks.md file. ...」；`src/commands/workflow/shared.ts:87`「Invalid change name '${changeName}': ...」；`src/commands/record.ts:35`「Cannot read Record input: ...」
- 问题：同类诊断消息有的以码开头、有的不带码，读者无法从格式判断消息是否为机器可读码。
- 待决：消息是否统一带码前缀；若统一，码与消息的分隔格式。

#### M-58 错误对象的构造形式

- 现有写法：`throw new CliError('CHANGE_REQUIRED', ...)`（workflow/shared.ts:79）；`throw Object.assign(new Error(\`Cannot read Record input: ...\`), { code: 'INVALID_INPUT_PATH', ... })`（record.ts:35）；`throw new Error('Uncommitted paths outside this Change: ' + JSON.stringify(outside));`（archive-git.ts:18）（1个分片 S03）
- 代表证据：`src/commands/workflow/shared.ts:79`「throw new CliError('CHANGE_REQUIRED', ...)」；`src/commands/record.ts:35`「throw Object.assign(new Error(...), { code: 'INVALID_INPUT_PATH' ... })」；`src/core/archive-git.ts:18`「throw new Error('Uncommitted paths outside this Change: ' + JSON.stringify(outside));」
- 问题：同层错误有三种构造形式；裸 Error 没有错误码，archive-git 的消息还直接拼接 JSON 数组文本，影响输出的一致性。
- 待决：统一使用的错误类型与是否必带码；消息中是否允许嵌入原始 JSON。

#### M-59 对象标识的 JSON 字段名（identity / change / filename / id）

- 现有写法：`change: id`（validate.ts:217，Change 结果）；`identity: isContractId(id) ? id : null`（validate.ts:229、:236，Contract 结果）；`filename, drift: drift.status`（record.ts:77，Record 结果）（1个分片 S03）
- 代表证据：`src/commands/validate.ts:217`「change: id, valid: result.report.valid, checks: result.checks,」；`src/commands/validate.ts:229`「resultData({ identity: isContractId(id) ? id : null, valid: false })」；`src/commands/record.ts:77`「filename, drift: drift.status」
- 问题：同为"被校验对象"，Change 用 change 键，Contract 用 identity 键，Record 用 filename 键，没有统一键名。
- 待决：被校验对象的统一键名（如统一为 name / id / identity）。

#### M-60 句末标点与首字母（错误与提示）

- 现有写法：有句号 `'--project-root must be absolute.'`（workspace.ts:38）；无句号 `--project-root does not exist: ...` （workspace.ts:40）、`'Input must be a non-symlink regular file'`（record.ts:37）、`Record structure has ... invalid references` （record.ts:158）（1个分片 S03）
- 代表证据：`src/commands/workspace.ts:38`「'--project-root must be absolute.'」；`src/commands/workspace.ts:40`「`--project-root does not exist: ...`」；`src/commands/record.ts:37`「'Input must be a non-symlink regular file'」；`src/commands/record.ts:158`「`Record structure has ... invalid references`」
- 问题：同类诊断的句号与首字母没有统一，有的以句号结尾，有的不加，有的首字母小写。（与 #15 同类，此处补充 S03 证据。）
- 待决：同 #15（message 句号规则）。

#### M-61 错误码 CHANGE_DISCOVERY_FAILED 的一词多义

- 现有写法：同一码用于「Contract 列表不完整」的警告 `code: 'CHANGE_DISCOVERY_FAILED', level: 'warning', message: 'The Contract list is incomplete.'`（validate.ts:143）与「Change 发现失败」的建议 `suggestion: 'Check the changes directory and proposal access.'`（validate.ts:372）（1个分片 S03）
- 代表证据：`src/commands/validate.ts:143`「code: 'CHANGE_DISCOVERY_FAILED', level: 'warning', message: 'The Contract list is incomplete.」」；`src/commands/validate.ts:372`「suggestion: 'Check the changes directory and proposal access.'」
- 问题：同一码对应两种情形，且消息形式不同；suggestion 中的 proposal 是旧词，与定义层级不一致（输入称本分片未见 OpenSpec 等旧词，此处 proposal 为例外，需人核对）。
- 待决：错误码与情形一一对应；suggestion 中的 proposal 是否改为 Change 相关术语。

#### M-62 错误码 CHANGE_REQUIRED 的多义

- 现有写法：`diagnostic('No changes found.', 'CHANGE_REQUIRED')`（show.ts:42）；`code: 'CHANGE_REQUIRED', message: 'Nothing to show.'`（show.ts:116）；`throw new CliError('CHANGE_REQUIRED', available.length …)`（workflow/shared.ts:79，缺少 --change 选项）（1个分片 S03）
- 代表证据：`src/commands/show.ts:42`「diagnostic('No changes found.', 'CHANGE_REQUIRED')」；`src/commands/show.ts:116`「code: 'CHANGE_REQUIRED', message: 'Nothing to show.'」；`src/commands/workflow/shared.ts:79`「throw new CliError('CHANGE_REQUIRED', available.length」
- 问题：同一码对应「没有 Change」「未给出 Change 参数」「缺少 --change 选项」三种情形。
- 待决：错误码与情形的一一对应；是否拆分码名。

#### M-63 弯引号与直引号并存

- 现有写法：弯引号 `Record’s`（record.ts:147）、`update’s`（record.ts:256）；同文件其余字符串为直引号，如 `'Input must be a non-symlink regular file'`（record.ts:37）（1个分片 S03）
- 代表证据：`src/commands/record.ts:147`「'Objects in the Record’s related scope changed since it was saved'」；`src/commands/record.ts:256`「'Return this update’s differences'」
- 问题：同一文件中两处弯引号（’）与其余直引号（'）并存；输入判断为输入或复制造成的不一致。
- 待决：统一使用直引号还是弯引号（可交由工具链规则统一）。

#### M-64 中止 / 取消的动作词与共用错误码

- 现有写法：`No change selected. Aborting.`（archive.ts:209）；`Archive cancelled.`（archive.ts:320）；两者错误码均为 `'ARCHIVE_CANCELLED'`（archive.ts:209 与 :320）（1个分片 S04）
- 代表证据：`archive.ts:209`「No change selected. Aborting.」；`archive.ts:320`「Archive cancelled.」
- 问题：同一类"未确认或未选择、终止归档"的结果，句中动词分别为 Aborting 与 cancelled，但共用同一码。
- 待决：中止类动词统一（Aborting / cancelled / aborted）；未选择与用户取消是否需区分错误码。

#### M-65 abandon 的三种形式（mode 值、目录名、选项）

- 现有写法：`mode` 值 `'abandon'`（archive.ts:217）；归档子目录名 `'abandoned'`（archive.ts:243）；选项 `--abandon`（archive.ts:340，用户选项）（1个分片 S04）
- 代表证据：`archive.ts:217`「options.abandon ? 'abandon' : 'default'」；`archive.ts:243`「path.join(archiveDir, 'abandoned')」；`archive.ts:340`「or use --abandon」
- 问题：对外 mode 值为动词原形，目录名为过去分词，选项为动词原形；三者形式不统一。
- 待决：mode 值与目录名统一为一种形式（abandon / abandoned）；说明是否可区分"动作 / 结果状态"。

#### M-66 诊断 source 枚举值（formal / delta / plan / candidate）

- 现有写法：`source: 'formal'`（change-sync.ts:63）、`'delta'`（change-sync.ts:75）、`source: 'plan'`（change-plan.ts:52）、`source?: ChangeDiagnostic['source'] | 'candidate'`（artifact-repair.ts:49）（1个分片 S04）
- 代表证据：`change-sync.ts:63`「source: 'formal'」；`change-plan.ts:52`「source: 'plan'」；`artifact-repair.ts:49`「source?: ChangeDiagnostic['source'] | 'candidate'」
- 问题：对外 source 取值为 formal / delta / plan / candidate，分别对应 Formal、Delta、Change Plan、Candidate，未与定义层级名称对齐（"candidate" 与 "Candidate" 对译未定，见 #60）。
- 待决：source 取值与定义术语的对应规则；是否统一为小写。

#### M-67 「Expected Semantic Model」与「target / prepared target」

- 现有写法：`do not reconstruct the Expected Semantic Model`（change-sync.ts:65）；`does not match the prepared target`（change-sync.ts:125）；代码标识 `target: ... ? null : applied.expected`（change-compiler.ts:499）（1个分片 S04）
- 代表证据：`change-sync.ts:65`「do not reconstruct the Expected Semantic Model」；`change-sync.ts:125`「does not match the prepared target」；`change-compiler.ts:499`「target: ... ? null : applied.expected」
- 问题：同一对象在用户可见错误中一次叫 Expected Semantic Model，一次叫 prepared target；代码中 target 与 expected 并存。
- 待决：用户可见文本统一用 Expected Semantic Model 还是 target；是否在定义中说明二者等同。

#### M-68 恢复建议的句式（如何重试）

- 现有写法：`inspect the workspace before retrying.`（archive.ts:33）；`verify and retry.`（archive.ts:224，有句号）；`verify the Change and retry`（change-sync.ts:107，无句号）；`verify the model paths and retry`（change-sync.ts:125，无句号）（1个分片 S04）
- 代表证据：`archive.ts:33`「inspect the workspace before retrying.」；`archive.ts:224`「verify and retry.」；`change-sync.ts:107`「verify the Change and retry」
- 问题：同类恢复提示在动词对象、句号、主语上各不相同，无固定模板。
- 待决：恢复提示的固定模板（动词 + 对象 + 句号）；是否统一句号。

#### M-69 面向 Agent 的指令嵌入用户错误消息

- 现有写法：`${message} Ask the user for approval before retrying with --yes.`（archive.ts:315）；输入候选（仅示例）「Requires confirmation; re-run with --yes after the user approves.」（1个分片 S04）
- 代表证据：`src/commands/archive.ts:315`「`${message} Ask the user for approval before retrying with --yes.`」
- 问题：该消息既面向用户，又指示 Agent 行为，语气为祈使；与 #96（Agent 与用户称谓）同类。
- 待决：错误消息的读者（用户 / Agent）是否分开；指令性文本放在哪一层；候选需与 CONFIRMATION_REQUIRED 的使用方共同确定。

#### M-70 枚举类错误是否列出可选值（Unsupported shell）

- 现有写法：`Unsupported shell: ${shell}`（completions/factory.ts:62），同文本在 factory.ts:84 重复一次；`SUPPORTED_SHELLS`（factory.ts:42）已存在，但消息未列出（1个分片 S04）
- 代表证据：`src/core/completions/factory.ts:62`「`Unsupported shell: ${shell}`」；`src/core/completions/factory.ts:84`「`Unsupported shell: ${shell}`（同文本重复）」
- 问题：消息只说明不支持，不列出可选值；同一文本重复出现。输入候选「Unsupported shell: ${shell}. Supported: zsh, bash, fish, powershell.」。
- 待决：枚举类错误是否统一列出可选值（与 #89 同类）；候选文本是否采用。

#### M-71 Shell 名大小写与命令引用

- 现有写法：消息中 `for Bash` / `for Fish` / `for PowerShell` / `for Zsh`（首字母大写）；命令示例 `exec bash` / `exec zsh`（小写）；shell 枚举值 `zsh bash fish powershell`（bash-generator.ts:175、fish-generator.ts:170、zsh-generator.ts:249、powershell-generator.ts:204）；命令引用 bash / zsh 为裸文本，PowerShell 用 `run: . $PROFILE`，未统一用反引号或引号（1个分片 S05）
- 代表证据：`bash-installer.ts:288`「… for Bash」；`zsh-installer.ts:375`「exec zsh」；`bash-generator.ts:175`（shell 枚举）；`powershell-installer.ts:379`「run: . $PROFILE」
- 问题：同一 shell 名在消息句中大写、在命令与枚举中小写；命令引用方式在 bash / zsh 与 PowerShell 之间不一致。
- 待决：shell 名在句中是否大写（Bash）还是按命令小写（bash）；命令引用统一用反引号 / 裸写。

#### M-72 缩进与段落分隔（指引数组）

- 现有写法：数组首项空字符串 `''` 作段落分隔（bash-installer.ts:318、zsh-installer.ts:382、powershell-installer.ts:371）；代码块缩进：bash 2 空格（bash-installer.ts:321）、bash 4 空格（bash-installer.ts:323 `    for f`）、zsh 2 空格（zsh-installer.ts:385）、PowerShell 6 空格（powershell-installer.ts:376）（1个分片 S05）
- 代表证据：`src/core/completions/installers/bash-installer.ts:318`（数组首项 `''`）；`bash-installer.ts:323`「    for f」；`powershell-installer.ts:376`「      . 」
- 问题：代码块缩进层级在三个 shell 之间不统一（2 / 4 / 6 空格）。
- 待决：指引代码块的缩进规则（纯格式，可由工具统一）。

#### M-73 PowerShell 补全函数名前缀（OPSX 与 xirang）

- 现有写法：`Get-OPSXArchiveChanges` / `Get-OPSXChanges`（powershell-generator.ts:186）；`Get-OPSXContracts`（powershell-generator.ts:193）；bash/zsh/fish 的对应函数为 `_xirang_complete_items`（bash-generator.ts:172）、`_xirang_complete_changes`（bash-generator.ts:163）、`__fish_xirang_changes`（fish-generator.ts:158）（1个分片 S05）
- 代表证据：`src/core/completions/generators/powershell-generator.ts:186`「? 'Get-OPSXArchiveChanges' : 'Get-OPSXChanges'」；`powershell-generator.ts:193`「Get-OPSXContracts | Where-Object」；`bash-generator.ts:163`「_xirang_complete_changes」
- 问题：同一补全数据源（changes / contracts）在 PowerShell 中用 Get-OPSX* 前缀，在其他 shell 中用 *_xirang_* 前缀，前缀体系不一致；输入未说明 OPSX 前缀的来源，是否为旧词残留需人核对。
- 待决：补全函数名的统一前缀（xirang 或 OPSX）；OPSX 前缀是否需替换。

#### M-74 「profile」与 `$PROFILE` 的指代

- 现有写法：`add the following to your PowerShell profile (${profilePath}):`（powershell-installer.ts:372）；`Then restart PowerShell or run: . $PROFILE`（powershell-installer.ts:379）（1个分片 S05）
- 代表证据：`src/core/completions/installers/powershell-installer.ts:372`「add the following to your PowerShell profile (${profilePath}):」；`powershell-installer.ts:379`「Then restart PowerShell or run: . $PROFILE」
- 问题："profile" 在同一指引中指用户的 profile 文件，而 `$PROFILE` 是 PowerShell 变量名，两者未区分；执行指令要求用户知道变量名。
- 待决：是否在指引中给出 profile 文件路径代替变量名；profile 一词的使用说明。

#### M-75 命令路径的分隔形式（空格 / 点）

- 现有写法：`Subcommands (e.g., "quality review")`（types.ts:53，空格分隔）；`Format: dot-notation path (e.g., 'validate', 'quality.review')`（positional-types.ts:9，点分隔）（1个分片 S06）
- 代表证据：`src/core/completions/types.ts:53`「Subcommands (e.g., "quality review")」；`src/core/completions/positional-types.ts:9`「Format: dot-notation path (e.g., 'validate', 'quality.review')」
- 问题：同一子命令在类型注释中写作空格分隔，在映射表说明中写作点分隔。
- 待决：子命令路径的表示形式（空格或点）；是否区分展示用与内部键用。

#### M-76 配置字段 scope 值的大小写

- 现有写法：`scope: 'artifact workflow'`（config-fields.ts:14）、`scope: 'arch outline'`（config-fields.ts:21）、`scope: 'Git extension'`（config-fields.ts:22）、`scope: 'Archive'`（config-fields.ts:24）（1个分片 S06）
- 代表证据：`src/core/config-fields.ts:22`「scope: 'Git extension'」；`src/core/config-fields.ts:24`「scope: 'Archive'」；`config-fields.ts:14`「scope: 'artifact workflow'」
- 问题：scope 值首字母有的大写（Git extension、Archive），有的小写（arch outline、artifact workflow）。
- 待决：scope 值的大小写规则；是否与子命令名一致。

#### M-77 路径描述的措辞（project-root relative / project-relative）

- 现有写法：`project-root relative`（config-fields.ts:17、:18、:19）与 `project-relative`（config-fields.ts:23）；说明中非 ASCII 符号 `—`（config-fields.ts:53）、`→`（workspace.ts:39–42）（1个分片 S06）
- 代表证据：`src/core/config-fields.ts:17`（project-root relative）；`config-fields.ts:23`（project-relative）；`src/core/hooks/workspace.ts:39`「→」
- 问题：同为"相对项目的路径"，有 project-root relative 与 project-relative 两种措辞。
- 待决：路径相对基准的固定措辞。

#### M-78 reassessment 示例与 Opt 的指称

- 现有写法：`Copy .xirang/references/quality/opt-reassessment.md`（config-fields.ts:19，文件名连字符）；`example: 'docs/opt review.md'`（config-fields.ts:19，示例含空格）；`after Opt`（config-fields.ts:19）（1个分片 S06）
- 代表证据：`src/core/config-fields.ts:19`「Copy .xirang/references/quality/opt-reassessment.md」；`config-fields.ts:19`「example: 'docs/opt review.md'」；`config-fields.ts:19`「after Opt」
- 问题：同一字段说明中文件名用连字符（opt-reassessment）、示例用空格（opt review）；"Opt" 与定义层级中的 Optimization 不一致（与 optimizer / opt 缩写不一的问题同类，见 所在条目）。
- 待决：示例文件名的命名规则；Opt 的全称与简称。

#### M-79 hook 阶段 skill 名的后缀（-change）

- 现有写法：`stage('propose')`（registry.ts:35）、`stage('apply', 'apply-change')`（registry.ts:40）、`stage('archive', 'archive-change')`（registry.ts:46）、`stage('snack')`（registry.ts:39）；生成的 location 文案为「xirang-apply-change skill」（1个分片 S06）
- 代表证据：`src/core/hooks/registry.ts:40`「stage('apply', 'apply-change'),」；`registry.ts:46`「stage('archive', 'archive-change')」；`registry.ts:35`「stage('propose'),」；`registry.ts:39`「stage('snack')」
- 问题：apply 与 archive 的阶段 skill 名带 -change 后缀，explore / propose / snack / build 不带，后缀规则不统一。
- 待决：阶段 skill 名是否统一加 -change 后缀；名称规则是否写入规范。

#### M-80 驼峰键名与词组在句中的写法（featureFlags / feature flag）

- 现有写法：驼峰键名入句 `'featureFlags values are booleans`（config-schema.ts:50）、代码字符串 `featureFlags.${flag}` （config-schema.ts:64）；词组 `the known top-level keys and each stored feature flag`（config-schema.ts:62）（1个分片 S06）
- 代表证据：`src/core/config-schema.ts:50`「'featureFlags values are booleans」；`src/core/config-schema.ts:62`「the known top-level keys and each stored feature flag」；`src/core/config-schema.ts:64`「`featureFlags.${flag}`」
- 问题：同一概念在提示句中有时写成驼峰键名 featureFlags，有时写成词组 feature flag，无统一写法。
- 待决：用户可见句中是否允许驼峰键名；词组与键名的对应规则。

#### M-81 内部隐喻词：knowledge file / guidance file

- 现有写法：`Cannot read knowledge file ${knowledge} for hook ${name} of extension ${ext.name}`（load.ts:57）；`Restore the knowledge file or correct its path in extension.yaml.`（manifest.ts:42）；config-fields 中为 guidance file（输入称，见 config-fields 相关条目）（1个分片 S06）
- 代表证据：`src/core/hooks/load.ts:57`「Cannot read knowledge file ${knowledge} for hook ${name} of extension ${ext.name}」；`src/core/hooks/manifest.ts:42`「Restore the knowledge file or correct its path in extension.yaml.」
- 问题：knowledge file 为内部隐喻，指扩展为某 hook 点提供的指导文件，与 guidance file 不统一，用户可见文本中含糊。输入候选替换：guidance file（需与 S07 所列 guidance 用词一并统一）。
- 待决：统一为 guidance file 或保留 knowledge file；是否在定义中列出可见用词。

#### M-82 「验证方向」的三种写法

- 现有写法：字段 `Verify`（task-structure.ts:43，`VERIFY_FIELD = /^\s+-\s+Verify:`）；诊断 `Goal ${id} must state a verification direction.`（task-structure.ts:211）；定义 `验证方向`（xirang-definition.md:223）（1个分片 S07）
- 代表证据：`src/core/parsers/task-structure.ts:43`「const VERIFY_FIELD = /^\s+-\s+Verify:」；`task-structure.ts:211`「Goal ${id} must state a verification direction.」；`xirang-definition.md:223`「验证方向」
- 问题：字段名 Verify、诊断中的 verification direction、定义中的 验证方向 三者并存，中英对译未定。
- 待决：字段名与定义术语的对应；诊断中的英文说法是否与定义一致。

#### M-83 诊断消息的主语形式

- 现有写法：`${id}: Invalid or duplicate field or empty subtask.`（task-structure.ts:207）；`Goal ${id} must include a Proposal, Design or Contract reference.`（task-structure.ts:210）；`Task on line ${start.line}: Misindented task or field in a paragraph.`（task-structure.ts:99）；`Use a checkbox with ${prefix}<n>: ...`（task-structure.ts:172，无 id 前缀，动词开头）（1个分片 S07）
- 代表证据：`task-structure.ts:207`「${id}: Invalid or duplicate field or empty subtask.」；`task-structure.ts:210`「Goal ${id} must include a Proposal, Design or Contract reference.」；`task-structure.ts:99`「Task on line ${start.line}: Misindented task or field in a paragraph.」；`task-structure.ts:172`「Use a checkbox with ${prefix}<n>: ...」
- 问题：诊断的主语有 `${id}:`、`Goal ${id} must`、`Task on line N:` 三种写法，部分诊断无主语。
- 待决：诊断主语的统一模板；是否统一带对象标识。

#### M-84 角色名与缩写：review / reviewer，opt / optimizer

- 现有写法：角色集合 `['reviewer', 'optimizer', 'experimenter']`（manifest/registry.ts:23）；占位符键 `'quality-review-inputs':  => workspaceHelp('review')`（guidance-templates.ts:50）、`'quality-opt-inputs':  => workspaceHelp('opt')`（guidance-templates.ts:51）、`'reviewer-opinion-schema':  => renderOpinionSchemas('review')`（guidance-templates.ts:52）（1个分片 S07）
- 代表证据：`src/core/templates/manifest/registry.ts:23`「['reviewer', 'optimizer', 'experimenter']」；`guidance-templates.ts:50`「'quality-review-inputs':  => workspaceHelp('review')」；`guidance-templates.ts:51`「'quality-opt-inputs':  => workspaceHelp('opt')」；`guidance-templates.ts:52`「'reviewer-opinion-schema':  => renderOpinionSchemas('review')」
- 问题：同一角色在角色集合中为 reviewer / optimizer，在占位符键名与函数参数中为 review / opt；opt 为缩写，与 optimizer 并存。（与 #121 的 Opt 全称 / 简称问题同类。）
- 待决：角色的全称与简称规则；键名与角色集合是否统一。

#### M-85 模板片段键名的后缀

- 现有写法：`'decomposition-entry'`（guidance-templates.ts:28）、`'business-specification-standard-root'`（guidance-templates.ts:33）、`'change-impact-analysis'`（guidance-templates.ts:36）、`'propose-plan-check'`（guidance-templates.ts:37）（1个分片 S07）
- 代表证据：`src/core/templates/guidance-templates.ts:28`「'decomposition-entry': fragment('decomposition-entry')」；`guidance-templates.ts:33`「'business-specification-standard-root'」；`guidance-templates.ts:37`「'propose-plan-check'」
- 问题：片段键名以 -entry、-root、-check、-analysis、-contract 等不同后缀收尾，或无后缀，无统一规则（输入称 14 个键中 entry 后缀 6 个）。
- 待决：片段键名的后缀规则（是否按片段类型统一）。

#### M-86 生成文件的元数据键与产品名前缀

- 现有写法：子代理文件 `metadata:\n  generatedBy: … \n  xirangAgent:`（subagent-generation.ts:158）；技能文件 `generatedBy: ${…}`（skill-generation.ts:94，无 xirangAgent）；头注释 `# Generated by Xirang: ${template.name} ${generatedByVersion}`（subagent-generation.ts:155，Codex 头注释）（1个分片 S07）
- 代表证据：`src/core/shared/subagent-generation.ts:158`「metadata:\n  generatedBy: … \n  xirangAgent:」；`skill-generation.ts:94`「  generatedBy: ${escapeYamlString(generatedByVersion)}」；`subagent-generation.ts:155`「# Generated by Xirang: ${template.name} ${generatedByVersion}」
- 问题：同为生成元数据，子代理文件额外写入含产品名前缀的 xirangAgent 键，技能文件无对应字段；头注释使用 Generated by Xirang 句式。
- 待决：生成元数据键的统一集合；是否统一带产品名前缀。

#### M-87 Agent 设置在消息与代码中的叫法

- 现有写法：消息 `Check the agent settings with the owner`（sync-engine.ts:579）、`Invalid UTF-8 in managed agent file`（sync-engine.ts:612）、`No tool profile or skillsDir for`（sync-engine.ts:718）；代码错误码 `INVALID_TOOL_SETTINGS`（输入称，tool 为码名）（1个分片 S08）
- 代表证据：`sync-engine.ts:579`「Check the agent settings with the owner」；`sync-engine.ts:612`「Invalid UTF-8 in managed agent file」；`sync-engine.ts:718`「No tool profile or skillsDir for」
- 问题：代码错误码用 tool，消息文本用 agent settings；同一概念又称 tool profile / tool artifact。
- 待决：同一对象（Agent 设置）的统一叫法；码名与消息用词是否一致。

#### M-88 「Tip:」与「keyword」的口语与指代

- 现有写法：`Tip: run "xirang validate --change <change-id> --preview" to inspect the Semantic Delta.`（constants.ts:15）；`SECTION_NO_SHALL: 'Section must contain SHALL or MUST keyword'`（constants.ts:9）（1个分片 S08）
- 代表证据：`src/core/validation/constants.ts:15`「Tip: run "xirang validate --change <change-id> --preview" to inspect the Semantic Delta.」；`src/core/validation/constants.ts:9`「SECTION_NO_SHALL: 'Section must contain SHALL or MUST keyword'」
- 问题：Tip: 为口语式引导；keyword 未说明是规范性关键词，对 Agent 指代不清。输入候选：「须包含规范性关键词 SHALL 或 MUST」。
- 待决：提示前缀（Tip: 与其他提示格式）是否统一；keyword 的说明方式（同 #71、#74）。

#### M-89 「surface」的内部术语用法

- 现有写法：`before refreshing this surface.`（sync-engine.ts:286）（1个分片 S08）
- 代表证据：`src/core/templates/sync-engine.ts:286`「before refreshing this surface.」
- 问题：surface 指代不清，与定义层级的 Interaction Surfaces 含义不同，用户无法理解。输入候选：「before refreshing these generated files」。
- 待决：是否保留 surface（需在定义中界定）或替换为具体说明。

#### M-90 Transform 生成的动作词与调用前缀

- 现有写法：`run \`${invocation}\（builtin-transforms.ts:27）、`the \`${name}\` skill`（:29）、`invoke ${skill}${args ? …}`（:30）（1个分片 S08）
- 代表证据：`src/core/templates/transforms/builtin-transforms.ts:27`「run `${invocation}」；`builtin-transforms.ts:29`「the `${name}` skill」；`builtin-transforms.ts:30`「invoke ${skill}…」
- 问题：生成给 Agent 的固定句式中，the … skill 与 run … 混用；invocation 前缀（$、/、/skill:）暴露宿主实现细节。
- 待决：Agent 侧动作词统一（run / invoke）；是否隐藏宿主前缀。

### N. CLI 用词不当

CLI 对外文本中含糊、冗余、内部词直出等用词问题。

#### N-1 item（泛称：Change 或 Contract）

- 出现情况：`new items`（1处）；`Pick an item`（1处）；`<item-name>`（1处）；`_xirang_complete_items` / `__fish_xirang_items`（补全函数名，2处）
- 代表证据：`src/commands/artifact-workflow.ts:251`「Create new items (experimental)」；`src/commands/validate.ts:151`「'Pick an item'」；`src/core/completions/generators/bash-generator.ts:172`「_xirang_complete_items」
- 问题：item 泛指 Change 与 Element Contract 的合集，但命令组 new 仅含 change 子命令；同一选择列表中既说 change or contract，最终提示又说 item。
- 待决：候选「Pick a change or Element Contract」；补全函数名候选 change-or-contract-ids；或定义统一的泛称。

#### N-2 guidance（指导 / 指导文件 / 提示词）

- 出现情况：`Guidance source`（1处）；`Missing Guidance`（1处，同时指章节）；`## Guidance`（章节标题，1处）；`generated guidance`（指 agent 文件，1处）；`Use .xirang/references/model/authoring.md.`（指引句，1处）；`hook guidance`（1处）
- 代表证据：`src/core/templates/guidance-source.ts:13`「Guidance source is outside its directory」；`src/core/templates/fragments/artifact-references.ts:22`「Missing Guidance in '${source.sourcePath}'」；`src/core/validation/constants.ts:3`「export const CONTRACT_STRUCTURE_GUIDANCE = 'Use .xirang/references/model/authoring.md.';」；`src/core/hooks/load.ts:14`「hook guidance is not delivered until the extension is repaired」
- 问题：guidance 同时指文件、章节、正文和 agent 文件，指代不清；指引句缺少说明为何参考。
- 待决：统一为「指导文件 / 指导正文」；候选指引句补充「详见 ……」。

#### N-3 managed（Xirang 管理的文件）

- 出现情况：`managed files`（1处）；`managed agent file`（1处）；`Not a managed directory`（1处）；`user-owned`（1处）
- 代表证据：`src/cli/index.ts:96`「Archive retired managed files without prompting」；`src/core/hooks/workspace.ts:10`「'Not a managed directory: '」；`src/core/hooks/workspace.ts:21`「'Cannot replace user-owned file: '」；`src/core/templates/sync-engine.ts:612`「Invalid UTF-8 in managed agent file; original preserved.」
- 问题：managed 指哪些文件（框架生成并可覆盖）未在用户文案中交代，需从「Generated by Xirang」标记推断。
- 待决：候选「Xirang-generated files」「Not a Xirang-generated directory」；或在定义中界定 managed 与 user-owned 的边界。

#### N-4 Change / change（动词与小写撞词）

- 出现情况：句首 `Change` 作动词（1处）；小写 `change` 指一次配置修改（1处）；内部标志 `changed`（2处）
- 代表证据：`src/cli/index.ts:128`「Change to the target project root and run xirang update there.」；`src/commands/config.ts:324`「use config set for a specific authorized change」；`src/core/archive-paths.ts:93`「Promise<{ pending?: string; receipts?: string[]; changed?: true }>」
- 问题：与项目概念 Change 同形，读者易误读；内部标志名 changed 的语义（归档历史在检查中变化）不在名字中体现。
- 待决：句首候选「Switch to the target project root」；小写 change 候选「for a single user-authorized edit」；标志名候选 unstable / raced（需与代码语义对齐）。

#### N-5 goal / Goals / commitments（目标与修正的字段词）

- 出现情况：`Goals and Required Corrections`（字段名，1处）；`goals`（progressLine 键，1处）；`goal` / `commitments` / `skips`（1处）
- 代表证据：`src/cli/index.ts:148`「Show title, changed objects, Goals and Required Corrections」；`src/commands/artifact-workflow.ts:197`「progressLine('goals', …)」；`src/commands/validate.ts:33`「No non-skipped goal references Delta Section」；`src/commands/validate.ts:41`「Check the current commitments and any recorded skips」
- 问题：定义层级称 tasks.md 记录「实施目标」与「需要跟踪的修正」（xirang-definition.md:223）；CLI 用 Goals / goal / commitments / skips 等未定义词，三者关系未说明。
- 待决：统一为定义中的名称（如「目标」「修正」）；或在 CLI 中给出一次性说明。

#### N-6 explicit / explicitly（显式）（补充 N-51）

- 出现情况：`Plan explicit reconciliation`（1处）；`Explicit active Change`（1处）；`specify it explicitly`（1处）；`explicit starting point` 与 `Explicitly remove`（见词条50、词条51）
- 代表证据：`src/commands/arch/plan-remove.ts:202`「Plan explicit reconciliation required before removing an Element」；`src/commands/record.ts:283`「requiredOption('--change <name>', 'Explicit active Change')」；`src/commands/completion.ts:67`「Could not auto-detect shell. Please specify shell explicitly.」
- 问题：explicit 修饰的对象不清（用户显式指定，还是绑定关系显式）；reconciliation 未说明。
- 待决：候选「The active Change to bind to」「Specify the shell (选项名待核实；completion.ts 中未检索到 --shell)」「列出删除前需先处理的依赖」；需人决定 explicit 的统一用法。

#### N-7 Opt（Optimization 缩写）

- 出现情况：`Opt`（缩写，裸用，3处）；`Entering Opt`（guarantee 文案，1处）；`opt`（命令选项，1处，`opt-check`）；`Opt history`（1处）
- 代表证据：`src/commands/quality.ts:52`「Review and Opt history」；`src/commands/workspace.ts:35`「'Resume the original undelivered Opt assignment'」；`src/core/hooks/registry.ts:43`「'Entering Opt'」
- 问题：Opt 为未定义缩写（定义层级为 Optimization），帮助文本未展开；与 Review 并列时意义难以理解。
- 待决：候选「Review 与 Optimization 的历史记录」；或首次出现时展开全称。

#### N-8 冗余或重复的描述

- 出现情况：`hooks` 描述中 extension 重复 3 次（1处）；`none (built-in only)`（括注冗余，1处）；`config` 根命令列出 7 个子命令（1处）；`Expected changes — …` 破折号与双空格（1处）；`Run xirang validate` 重复 4 次（1处）
- 代表证据：`src/commands/hooks.ts:13`「Check a built-in extension by name, a project extension by directory, or all enabled extensions」；`src/commands/hooks.ts:50`「'none (built-in only)'」；`src/commands/config.ts:55`「Project configuration documentation (config), effective values (project), validation (check); global tool settings via path/list/get/set/unset/reset/edit」；`src/commands/expected.ts:215`「Expected changes — ${change}  (${CHANGE_LEGEND})」；`src/commands/validate.ts:157`「Run xirang validate --all, xirang validate --changes, xirang validate --contracts or xirang validate <item-name>.」
- 问题：同一词在一句内重复多次，或括注与正文语义重叠，读者需多次扫描。
- 待决：拆分为参数说明，或压缩为「Run `xirang validate` with --all, --changes, --contracts, or a name」等短语。

#### N-9 错误与提示文案缺少对象或可选值

- 出现情况：`Unsupported completion type.`（未列可选值，1处）；`Not a regular file`（缺路径，1处）；`No valid guidance path in project configuration`（缺字段，1处）；`Invalid Change name.`（缺具体值，1处，对照 shared 版本带值）
- 代表证据：`src/commands/completion.ts:310`「Unsupported completion type.」；`src/commands/config.ts:119`「Not a regular file」；`src/commands/config.ts:117`「No valid guidance path in project configuration」；`src/commands/workspace.ts:16`「invalid('Invalid Change name.')」
- 问题：用户无法定位是哪一个对象、哪一个字段，或应使用哪些取值；同类错误的完整度不一致。
- 待决：候选「Unsupported completion type "${type}". Supported: changes, contracts, archive-changes, archived-changes.」「${target} is not a regular file」「Invalid change name '${changeName}': ...」（与 shared 版本对齐）。

#### N-10 point（hook point）

- 出现情况：`point`（选项说明，1处）；`hook point`（列表说明，1处）；`point name`（文档指引，1处）；`Each point applies only to its own consumer`（1处）
- 代表证据：`src/commands/hooks.ts:26`「Read guidance for this point」；`src/commands/hooks.ts:25`「List hook points and effective guidance sources」；`src/core/config-fields.ts:27`「Each point applies only to its own consumer」；`src/core/hooks/workspace.ts:37`「using the point name in the first column」
- 问题：`--read <point>` 的 point 与 hook point 是同一概念，但选项说明未点明，point 与 hook point 混用；句中「consumer」指代不明。
- 待决：候选「Show guidance for the given hook point」；统一为「hook point」全称。

#### N-11 active（活动中 / 当前）（补充 N-52）

- 出现情况：`active Changes`（ID 列表，1处，`getActiveChangeIds`）；`isolated active Candidate workspace`（1处）；`Report active Candidate state`（1处）；`no active Build Record was removed`（1处）
- 代表证据：`src/utils/item-discovery.ts:9`「getActiveChangeIds」；`src/commands/candidate.ts:85`「Create the isolated active Candidate workspace」；`src/commands/candidate.ts:94`「Report active Candidate state without writing files」；`src/commands/candidate.ts:144`「Candidate promotion failed; no active Build Record was removed.」
- 问题：同一词在不同处指「活动中的工作区」「候选状态」「内部记录」，且 active 的判定依据（目录内存在 proposal.md 且非 archive）未在名称中体现。
- 待决：候选「A Candidate is already in progress」「提升失败，未删除任何已有构建记录」；或定义 active 的语义并统一使用。

#### N-12 facts / bound（内部词直出）

- 出现情况：`Change facts`（1处）；`bound Record`（1处）；`bound Record files`（1处）
- 代表证据：`src/commands/artifact-workflow.ts:138`「Other Change facts are still available.」；`src/commands/artifact-workflow.ts:246`「Skip the bound Record list」；`src/core/archive.ts:159`「Could not restore bound Record files」
- 问题：facts 为内部「事实」数据的泛称，bound 为内部绑定关系，用户难以理解其范围与对象。
- 待决：候选「其他 Change 信息仍然可用」「不列出绑定到当前 Change 的 Record」「Could not restore moved Record files」（需核对与 Moved Record 的对应）。

#### N-13 Build（单独裸用，指代不清）

- 出现情况：`Build`（裸用，3处）；`Semantic Model Build` / `Project Build`（定义层级，2处）
- 代表证据：`src/utils/change-utils.ts:97`「or switching to Build」；`src/cli/index.ts:94`「define the project in Build or the first Change」；`src/commands/arch/reader.ts:41`「Propose can form the first Change without running Build」
- 问题：定义层级中有 Semantic Model Build 与 Project Build 两个不同概念，CLI 文案中的 Build 是 Agent 身份/过程名，无法对应到可执行动作；与 Change 的动作（切换）等混在一起。
- 待决：候选「Semantic Model Build」或「Project Build」；或在用户侧文案中写明「由 Agent 执行的 Project Build 阶段」。

#### N-14 assignment（派工 / 分派编号）

- 出现情况：`Positive assignment number`（1处）；`assignment by number`（1处）；`--assignment <id>`（1处，id 叫法不一）
- 代表证据：`src/commands/quality.ts:61`「Positive assignment number to import」；`src/commands/workspace.ts:32`「'Read an existing assignment by number'」
- 问题：「Positive」修饰 number 不自然；assignment 为内部分派概念，未加解释；number 与 id 叫法不一致。
- 待决：候选「Assignment number to import (positive integer)」；统一为「number」或「id」。

#### N-15 promote / 提升

- 出现情况：`promote`（动词，1处）；`Candidate promoted successfully`（guarantee，1处）；`Promote the exact user-confirmed Candidate version`（1处）
- 代表证据：`src/commands/candidate.ts:129`「Promote the exact user-confirmed Candidate version」；`src/core/hooks/registry.ts:47`「'Candidate promoted successfully'」
- 问题：定义层级用「原子提升」（xirang-definition.md:235），此处 exact、user-confirmed 修饰堆叠；guarantee 文案的句式与其他条目不统一。
- 待决：候选「提升用户已确认的 Candidate 版本」；统一 promote 的中文译法。

#### N-16 suggestion 的对象（Agent / 用户）

- 出现情况：`with the user`（对 Agent，1处）；`Run xirang config edit …`（对用户，1处）；`Inform the user`（对 Agent，1处）
- 代表证据：`src/commands/config.ts:281`「Confirm the reset scope with the user before running xirang config reset --all.」；`src/commands/config.ts:324`「Run xirang config edit without --json, or use config set for a specific authorized change.」；`src/core/hooks/load.ts:14`「Inform the user; hook guidance is not delivered until the extension is repaired.」
- 问题：同类 suggestion 有的对 Agent 说话、有的对用户命令式说话，读者对象不统一。
- 待决：统一 suggestion 的读者约定（如全部用祈使句面向用户，或明确标注 Agent 指令）；候选「for a single user-authorized edit」。

#### N-17 Element Contract 与 Element 的名称

- 出现情况：`Element not found`（用于查找 Contract，1处）；`Contract-bearing Element`（2处）；`change-or-contract-id`（类型名，1处）
- 代表证据：`src/commands/validate.ts:476`「`Element not found: ${contractLabel(parsed, identity)}`」；`src/core/completions/types.ts:66`「Complete with Contract-bearing Element IDs」；`src/core/completions/types.ts:67`「Complete with both Changes and Contract-bearing Elements」
- 问题：查找的是 Element Contract，消息却写 Element；「Contract-bearing Element」为临时拼接说法。
- 待决：候选「Element Contract not found: ...」；统一为「Element Contract」。

#### N-18 deliver / delivery 与 archive（归档）（补充 N-50）

- 出现情况：`Cannot deliver a completely empty Change`（1处）；`Add an actual artifact before delivery`（1处）；`delivery`（列名，见 hooks，1处）
- 代表证据：`src/core/archive.ts:340`「Cannot deliver a completely empty Change. Add an actual artifact before delivery or use --abandon.」；`src/core/hooks/workspace.ts:36`「'Point | Guarantee | Delivery', '--- | --- | ---'」
- 问题：同一命令中 deliver 与 archive 的用语混用；completely 与 empty 语义重复；「actual artifact」中 artifact 为未本地化英文词。
- 待决：候选「Cannot archive an empty Change. Add at least one artifact file, or use --abandon.」（deliver 与 archive 的统一规则需先定）。

#### N-19 real / regular（非符号链接）

- 出现情况：`real Change directory`（2处）；`real directory`（1处）；`regular file`（与 real 并列，1处）
- 代表证据：`src/core/change-plan.ts:39`「Expected a regular file inside a real Change directory, not a symbolic link.」；`src/core/templates/sync-engine.ts:315`「is not a real directory」
- 问题：real 指「非链接的真实目录」，字面不清；与 regular 并列，读者难以区分。
- 待决：候选「inside a Change directory that is not a symbolic link」。

#### N-20 inspect（检查 / 读取 / 解析）（补充 N-46）

- 出现情况：`Cannot inspect skill`（1处）；`Cannot inspect generated guidance`（1处）；`Inspect the Exchange files`（见 词条71，1处）；`inspect it`（见 词条46，1处）
- 代表证据：`src/core/shared/tool-detection.ts:95`「Cannot inspect skill ${skillFilePath}: ...」；`src/core/templates/sync-engine.ts:658`「Cannot inspect generated guidance at」
- 问题：inspect 未说明是读取、校验还是解析；对用户不具体。
- 待决：候选「无法读取技能文件」；与 check / verify 的用语统一。

#### N-21 artifact（制品）

- 出现情况：`artifact tool`（名实不符，1处）；`applyRequires: ['tasks']`（制品 id，1处）；`actual artifact`（见词条18，1处）
- 代表证据：`src/core/shared/subagent-generation.ts:156`「Unsupported subagent artifact tool: ${toolId}」；`src/commands/artifact-workflow.ts:120`「applyRequires: ['tasks']」
- 问题：artifact tool 读作「制品工具」，实际指子代理文件格式目标；tasks 作制品名与 goals/corrections 分计，三者关系未说明。
- 待决：候选「不支持的子代理文件格式目标：${toolId}」；在 status 说明中注明 tasks.md 的内容。

#### N-22 Record 子命令描述（format-only / digest / drift / relevant / Decision Record）

- 出现情况：`format-only repair`（1处）；`drift` / `blocking` / `relevant`（状态值，3处，含 `RELEVANT_DRIFT` 错误码）；`Manage Decision Records by filename`（1处）
- 代表证据：`src/commands/record.ts:265`「'Read an unreadable Record and its digest, or replace it with a complete format-only repair'」；`src/commands/record.ts:90`「`${data.filename}: drift: ${data.drift}, blocking: ${data.blocking}`」；`src/commands/record.ts:147`「code: 'RELEVANT_DRIFT'」；`src/commands/record.ts:229`「Manage Decision Records by filename」
- 问题：一句话包含读取、替换、完整性、format-only 四组概念；drift / relevant 是隐喻式状态词；「by filename」未说明是定位方式还是键。
- 待决：拆分 repair 描述；候选状态词「stale: yes/no」或「changed-since-record」（需与定义对齐）；候选「Manage Decision Records, identified by filename」。

#### N-23 archive-paths 内部返回词（undiscovered / changed / missing / abandoned）

- 出现情况：`undiscovered Changes`（用户可见提示，1处）；`changed`（标志，见 Change / change 词条）；`'missing'`（返回值，2处含义不同）；`abandoned`（磁盘目录名，1处）
- 代表证据：`src/commands/validate.ts:372`「Counts exclude undiscovered Changes.」；`src/core/archive-paths.ts:161`「if (!before?.isDirectory) return 'missing';」；`src/core/archive-paths.ts:164`「? 'complete' : 'missing';」；`src/core/archive-paths.ts:62`「const abandonedDir = path.join(archiveDir, 'abandoned');」
- 问题：missing 同时表示「不存在」与「目录身份被替换」，名字看不出后者；undiscovered 指扫描未发现还是无法读取不清；abandoned 与 pending、orphan 的关系未说明。
- 待决：候选「Counts exclude Changes that could not be read」；候选返回值「replaced」或拆分；abandoned 的语义需先定义。

#### N-24 剩余 Section / Specification / Acceptance Case（语法块名）（补充 N-29）

- 出现情况：`Section`（语法标记 `### Section:` 与 Markdown 章节同词，1处）；`Acceptance Case`（语法块名，1处）；`Specification`（语法标题与整体概念，1处）；`Contract` / `Scenario`（定义层级用 Scenario，1处）
- 代表证据：`src/core/parsers/section-blocks.ts:23`「/^ {0,3}###[ \t]+Section:(.*)$/s」；`src/core/parsers/section-text.ts:5`「/^ {0,3}####[ \t]+Acceptance Case:(.*)$/s」；`src/core/parsers/section-blocks.ts:15`「// empty when the Specification is absent」；`src/core/parsers/section-text.ts:9`「Undefined means no case heading」
- 问题：定义层级中无 Section 与 Acceptance Case，而用 Scenario；注释中 Specification 既指标题又指整个文件；同一对象在注释中又称 case。
- 待决：候选「Scenario」替代 Acceptance Case；候选「Requirement 块」替代 Section 块（或另行定义）；Specification 统一为 Element Contract 对应标题名。

#### N-25 refresh（刷新）与状态括注

- 出现情况：`refresh`（动词，1处）；`retry the refresh`（1处）；`refreshed skills`（1处）；`(refresh)` / `(configured)` / `(detected)` / `(selected)`（状态标签，4处）
- 代表证据：`src/core/templates/sync-engine.ts:579`「Check the agent settings with the owner, correct the syntax or UTF-8 encoding, then retry the refresh.」；`src/core/templates/sync-engine.ts:753`「Restart your IDE or current session for refreshed skills to take effect.」；`src/prompts/searchable-multi-select.ts:187`「' (refresh)' : ' (selected)'」
- 问题：refresh 作状态标签时含义（将重新写入）未说明；三个括注并列却不互斥；「current session」未说明宿主。
- 待决：候选「重启 IDE 或当前 Agent 会话后，新生成的 skill 方可生效」；状态标签需定义互斥关系。

#### N-26 coerce / raw / required（参数与标志说明）

- 出现情况：`auto-coerce types`（1处）；`raw, scriptable`（1处）；`(required)`（1处）
- 代表证据：`src/commands/config.ts:228`「Set a value (auto-coerce types)」；`src/commands/config.ts:200`「Get a specific value (raw, scriptable)」；`src/commands/config.ts:277`「Reset all configuration (required)」
- 问题：coerce 为实现词；raw、scriptable 指输出格式未说明；(required) 未说明是需带上标志才能重置。
- 待决：候选「the type is inferred automatically」「Print one value without formatting, for scripts」「must be given to reset」。

#### N-27 配置文件名（project.yaml / config.yaml / active configuration file）

- 出现情况：`project.yaml`（修复指引，1处）；`config.yaml` / `config.yml`（实际候选文件名，2处）；`active configuration file`（2处，未给文件名）
- 代表证据：`src/core/project-config.ts:215`「artifactRepair('project.yaml', …」；`src/core/project-config-path.ts:31`「'config.yaml'」；`src/core/project-config-path.ts:32`「'config.yml'」；`src/core/project-config.ts:261`「Check the active configuration file.」
- 问题：修复指引写的文件名与实际选中的 config.yaml / config.yml 不符；active 未说明指哪一个文件。
- 待决：修复指引统一为 `config.yaml`，或按实际选中的文件名动态填入；「active configuration file」候选替换为「selected project configuration file」。

#### N-28 Element kind（kind 字段表述与 contract 策略字段）

- 出现情况：`Element kind must be one Element Kind identity`（1处）；`Element kind … has no explicit contract`（1处）
- 代表证据：`src/core/model/parser.ts:239`「Element kind must be one Element Kind identity」；`src/core/model/parser.ts:286`「Element kind ${identityLabel(identity)} has no explicit contract」
- 问题：同句大小写混用，「one … identity」表达不清；「explicit contract」未点明缺的是哪个策略字段（required / optional）。
- 待决：候选「`kind` must be a single Element Kind identity」「must declare contract: required or optional」。

#### N-29 Section（### Section: 块）与 Specification / Contract 的关系

- 出现情况：`Section host element`（1处）；`Duplicate Formal Sections`（1处）；`### Section:` 语法块与「Contract content」同句（1处）
- 代表证据：`src/core/model/delta.ts:400`「Section host element does not exist: ${host}」；`src/core/model/delta.ts:405`「Duplicate Formal Sections for ${entry.identity}」；`src/core/model/parser.ts:191`「Place Contract content inside a ### Section: block under ## Specification.」
- 问题：host 为未定义的隐喻；Duplicate 未说明重复发生于哪里；同句中 Contract、Section、Specification 指代不清。
- 待决：候选「Element ${host} does not exist」「Section ${identity} is declared more than once」「Put the Element's contract content inside a `### Section:` block under `## Specification`」。

#### N-30 投影（projection / Project 作动词）（补充 N-42）

- 出现情况：`projection`（直译，1处）；`Project` 作动词（2处）
- 代表证据：`src/cli/index.ts:206`「Output the read-only editor review projection」；`src/commands/arch/index.ts:60`「Project Semantic Model context around focus Elements」；`src/commands/arch/index.ts:73`「Project complete Element hierarchy with explicitly selected semantic expansions」
- 问题：「Project」作动词（投影）与 Project Definition、Project Build 同形；projection 为直译技术词，「editor」对象未说明。
- 待决：候选「Output a read-only review view of the Change for editors」「Show the context of focus Elements」「Show the full Element hierarchy, with selected expansions」；或统一「投影」「视图」的用法。

#### N-31 impact / snapshot（子命令名与描述不符）

- 出现情况：`impact`（子命令名，指影响分析；描述为投影上下文）；`snapshot`（子命令名，指快照；描述为 outline 全量版）
- 代表证据：`src/commands/arch/index.ts:60`「Project Semantic Model context around focus Elements」；`src/commands/arch/query.ts:115`「(read them with xirang arch impact)」；`src/commands/arch/index.ts:95`「Outline with every Definition, Relationship and the Metamodel (no Contracts)」
- 问题：impact 的描述与 query 中的提示用途不一致；snapshot 与 outline 的关系未说明。
- 待决：按子命令实际功能重写描述；或说明 snapshot 与 outline 的差别。

#### N-32 definition（作者概要）与 not loaded 文案

- 出现情况：`definitions: ${definitions}`（摘要行，1处）；`definition not loaded`（1处）；`'Definition'`（1处）；`(definition not loaded: depth … > …)`（符号 > 表达，1处）
- 代表证据：`src/commands/arch/outline.ts:187`「definitions: ${definitions}」；`src/commands/arch/outline.ts:199`「(definition not loaded: depth ${element.depth} > ${loadedDepth})」；`src/commands/arch/plan-remove.ts:174`「'Definition'」
- 问题：同一概念（作者概要文本）在不同位置以不同大小写和数形出现；「>」的含义（超出已加载深度）需读者推断。
- 待决：候选「(definition not loaded: depth ${depth} is beyond loaded depth ${loadedDepth})」；统一 Definition 的大小写与数形。

#### N-33 delta 命令说明（管理 / 目标模型 / 提交）

- 出现情况：「管理 Semantic Delta 内容」（父命令描述，1处）；「完整目标模型文本」「提交」（stdin 说明，1处）
- 代表证据：`src/commands/delta.ts:6`「管理 Semantic Delta 内容」；`src/commands/delta.ts:13`「请从 stdin 提交完整目标模型文本。」
- 问题：「目标模型」未对应 Expected Semantic Model；「管理内容」范围空泛（仅有 writeback 子命令）；「提交」不是 CLI 中的动作。
- 待决：候选「请通过 stdin 提供完整的 Expected Semantic Model 文本」；父命令候选「Semantic Delta 相关操作」。

#### N-34 yet / currently（时效性措辞）

- 出现情况：`is not supported yet`（1处）；`only "global" supported currently`（1处）
- 代表证据：`src/commands/completion.ts:74`「is not supported yet. Currently supported:」；`src/commands/config.ts:57`「Config scope (only "global" supported currently)」
- 问题：yet、currently 暗示未来会支持，属承诺性措辞，与「当前能力说明」的定位不一致。
- 待决：候选「is not supported. Supported shells: ...」；候选「Config scope; only "global" is supported」。

#### N-35 qualify（限定）与 current（当前模型）

- 出现情况：`qualify it as`（1处）；`current or expected model`（1处）
- 代表证据：`src/commands/expected.ts:59`「Ambiguous identity '${id}'; qualify it as <entity>:<identity>.」；`src/commands/expected.ts:62`「Unknown identity '${id}' in the current or expected model.」
- 问题：qualify 直译「限定」，在错误提示中不自然；current 与 expected 并列，未说明 current 指正式模型还是当前项目状态。
- 待决：候选「标识符 '${id}' 有歧义，请使用 <entity>:<identity> 形式指定」「在正式模型或期望模型中不存在标识符」。

#### N-36 口语与弱指令措辞（补充 N-72）

- 出现情况：`try: exec bash`（1处）；`restart your shell or run: exec bash`（1处）；`Please specify`（1处）；`typically` / `may`（1处）；`If not found`（省略主语，1处）
- 代表证据：`src/core/completions/installers/bash-installer.ts:236`「If completions are not working, try: exec bash」；`src/core/completions/installers/zsh-installer.ts:357`「Note: Oh My Zsh typically auto-loads completions from custom/completions.」；`src/core/completions/installers/zsh-installer.ts:361`「If not found, completions may not work.」
- 问题：同一命令 exec bash 的两条指引动词与语气不一；typically / may 对用户无可执行结论。
- 待决：统一为「Run `exec bash`」；候选「若 fpath 中未包含该目录，补全可能不生效」。

#### N-37 object / preserved / user-owned（保留的对象）

- 出现情况：`object`（泛指文件或目录，2处）；`preserved`（2处）；`original preserved`（1处）；`user-owned object preserved`（1处）
- 代表证据：`src/core/templates/sync-engine.ts:640`「user-owned object preserved.」；`src/core/templates/sync-engine.ts:631`「existing object preserved.」；`src/core/templates/sync-engine.ts:612`「Invalid UTF-8 in managed agent file; original preserved.」
- 问题：object 泛指文件或目录，属代码语义直译；original 指未修改的原文件，未说明。
- 待决：统一 object 的指称（文件 / 目录 / 对象）与 preserved 的用法，需人决定。

#### N-38 Full Model（UI 标签）

- 出现情况：`Full Model`（label，2处）；对应 id `full-model`（1处）
- 代表证据：`src/core/view.ts:101`「label: 'Full Model'」；`src/core/view.ts:100`「id: 'full-model'」；`src/core/view.ts:271`「label: 'Full Model'」（grep 核对新增出现位置）
- 问题：定义层级中为 Semantic Model；「Full」修饰语在定义中无对应。
- 待决：统一为 `Semantic Model`；或保留 Full 并在定义中说明它与 Semantic Model 的关系。

#### N-39 workflow schema（配置键 schema 的描述）

- 出现情况：`The built-in workflow schema to use`（描述，1处）；键取值 `z.enum(['semantic-model'])`（1处）
- 代表证据：`src/core/project-config-schema.ts:59`「The built-in workflow schema to use」；`src/core/project-config-schema.ts:5`「z.enum(['semantic-model'])」
- 问题：键的取值是 Semantic Model 的内建 schema，描述却称 workflow，定义中无此概念。
- 待决：描述候选替换为「The built-in Semantic Model schema to use」；或在定义中明确 schema 与 workflow 的关系。

- 补充（schema）：
  - 出现情况：`schema: 'semantic-model'`（配置输出，1处）；`Built-in workflow schema.`（字段描述，1处）
  - 代表证据：`src/core/config-fields.ts:14`「{ path: 'schema', description: 'Built-in workflow schema.'」；`src/core/config-projection.ts:57`「return { schema: 'semantic-model', architecture, extensions, hooks, git };」
  - 问题：配置键 schema 指内建工作流模式，与 Semantic Model 的关系用户无从判断。
  - 待决：与 词条39 一并决定 schema 与 Semantic Model 的对应表述。

#### N-40 writeback 说明中的指称（definition / Contract Sections / expected value）

- 出现情况：`definition`、`Contract Sections`、`expected value`（同句，1处）
- 代表证据：`src/core/expected-model-writeback.ts:42`「Only the definition and Contract Sections are written back; the expected value was kept.」
- 问题：三个指称分别对应 Element Declaration、Element Contract 的 Section 与 Expected Semantic Model 的字段值，读者需推断。
- 待决：统一指称，并在句中标明对象（如「仅写回 Element Declaration 与 Element Contract 的 Section」）；候选写法需先确定术语。

#### N-41 微调（编辑说法）

- 出现情况：「微调」（1处）
- 代表证据：`src/core/expected-model-writeback.ts:212`「微调后的完整 Change 校验失败。」
- 问题：「微调」是口语化的小幅修补说法，与实际按完整目标模型写回的行为不符。
- 待决：候选替换「修改后的完整 Change 校验失败」；或与写回动词统一后再定。

- 补充（微调）：
  - 出现情况：「微调」（delta writeback 的描述，1处）
  - 代表证据：`src/commands/delta.ts:8`「将 stdin 中支持的 Expected Semantic Model 微调写回 Delta 源文件」
  - 问题：「微调」暗示小幅修补，实际是按完整目标模型写回，与命令行为不符。
  - 待决：候选「将 stdin 中支持的 Expected Semantic Model 变更写回 Delta 源文件」。

#### N-42 projection（审阅投影 / 投影）

- 出现情况：「审阅投影」（1处，直译 review projection）
- 代表证据：`src/core/expected-model-writeback.ts:141`「请选择审阅投影中的 Delta 源文件。」
- 问题：直译的技术词，与 Views（View）的术语体系不一致，读者无法确认「投影」与 View 的关系。
- 待决：候选替换「审阅视图」；或先定义 projection 与 View 的边界，再选词。

#### N-43 config 子命令说明的句式（for documentation 等）

- 出现情况：「Run xirang config for documentation, …」（1处，三条子命令说明并列）
- 代表证据：`src/core/setup.ts:399`「Run xirang config for documentation, xirang config project for effective values, and xirang config check for read-only validation.」；`src/core/project-config.ts:452`「Run xirang config check to list them.」
- 问题：「for documentation」含糊；同类提示的句式与 `src/core/project-config.ts:452` 不一致。
- 待决：统一子命令说明句式（例如「Run … to …」），并确定各子命令的标准描述。

#### N-44 isolation record（隔离记录）

- 出现情况：`isolation record`（2处）
- 代表证据：`src/core/exchange.ts:38`「Invalid isolation record: ${file}」；`src/core/exchange.ts:63`「does not match the Change isolation record」
- 问题：指 `.git-isolation.json` 文件，但文案未说明其用途与修复方式。
- 待决：首次出现时说明文件名与用途；或改用文件名指代（如「.git-isolation.json」）。

#### N-45 Exchange（Agent Exchange 的省略写法）

- 出现情况：`Exchange not archived`（错误消息，1处）
- 代表证据：`src/core/exchange.ts:296`「'Exchange not archived: ' + describeError(error)」
- 问题：只陈述结果，未给出处置指引；同文件其他错误给出「Inspect it before reuse」类指引，前后不一致。
- 待决：补充处置指引；另决定是否用 Agent Exchange 作为对外全称。

- 补充（Exchange（Agent Exchange 全称））：
  - 出现情况：`Could not locate Exchange`（1处）；定义概念为 Agent Exchange
  - 代表证据：`src/core/archive.ts:309`「'Could not locate Exchange: ' + describeError(source.error)」
  - 问题：定义中概念为 Agent Exchange，用户消息仅写 Exchange。
  - 待决：候选「Could not locate the Agent Exchange」；或统一对外全称。

#### N-46 inspect 与 it 的指代（检查 / 查看）

- 出现情况：`inspect it and ${closed}`（1处）
- 代表证据：`src/core/exchange.ts:202`「Previous Exchange remains at ${active}; inspect it and ${closed} before reuse.」
- 问题：「it」指向 `${active}` 还是 `${closed}` 不明确。
- 待决：拆为两句，分别指明检查对象；或统一写成「inspect ${active} and ${closed}」。

- 补充（Inspect the Exchange files（同一建议文案重复））：
  - 出现情况：同一句在 3 处重复（`EXCHANGE_ARCHIVE_SIZE` / `EXCHANGE_CHANGE_SIZE` / `EXCHANGE_SIZE_FAILED`）；另 `EXCHANGE_UNUSABLE` 为相近句式
  - 代表证据：`src/utils/diagnostic-registry.ts:109`「Inspect the Exchange files and retain any pending delivery or required evidence before cleanup.」；`src/utils/diagnostic-registry.ts:110`、`src/utils/diagnostic-registry.ts:114`（同文）；`src/utils/diagnostic-registry.ts:115`「Inspect the Exchange files and owner marker before delegation; existing files are preserved.」
  - 问题：同一句原样重复 3 次，文件中已有共享常量做法（如 askConfig），此处未复用；与 EXCHANGE_UNUSABLE 句式不统一。
  - 待决：抽为共享常量；或保留重复但统一措辞（需人决定）。

#### N-47 workspace（工作区）与 Semantic Model unavailable

- 出现情况：`Semantic Model unavailable`（错误消息，1处）；`MISSING_WORKSPACE`（错误码，1处）
- 代表证据：`src/core/model/formal-state.ts:38`「Semantic Model unavailable: run xirang setup first.」；`src/core/model/formal-state.ts:39`「code: 'MISSING_WORKSPACE'」
- 问题：错误码指缺少 .xirang 工作区或配置，消息却写 Semantic Model unavailable，名实不符。
- 待决：候选「Workspace is not set up: run `xirang setup` first.」；或先明确 workspace 的定义范围（与 candidate 目录区分）。

- 补充（workspace 与 project root（同句混用））：
  - 出现情况：`project root`（3处）；`workspace`（1处，与 project root 同句）
  - 代表证据：`src/utils/diagnostic-registry.ts:250`「Check the project root and run xirang setup there if the workspace is not initialized.」；`src/utils/diagnostic-registry.ts:204`「Check the project root and run xirang setup there if the workspace is not initialized.」；`src/utils/diagnostic-registry.ts:222`「Run from a project root containing .xirang」
  - 问题：同一句既说 project root 又说 workspace，workspace 仅在定义层级的「工作区」中出现，二者关系未说明。
  - 待决：统一为 project root；或在定义中明确 workspace 与 project root 的关系。

#### N-48 Formal（非定义词，大小写混用）

- 出现情况：`Formal`（大写，用于消息，3处）；`formal`（小写，1处）
- 代表证据：`src/core/model/delta.ts:405`「Duplicate Formal Sections for」；`src/core/model/transaction.ts:331`「Could not clean Formal staging」；`src/core/model/parser.ts:579`「Formal source must be a regular file or directory」；`src/core/candidate/promotion.ts:294`「does not match the complete formal preimage」
- 问题：Formal 不在定义层级中，且同一词大小写不统一。
- 待决：候选「已持久化的 Semantic Model」；或将 Formal 纳入定义并统一大小写。

- 补充（Formal）：
  - 出现情况：`Formal Contract`（1处）；定义层级中无 Formal Contract 与 Formal 概念
  - 代表证据：`src/core/parsers/task-structure.ts:140`「does not exist in the Expected or Formal Contract.」
  - 问题：Expected 与 Formal 之分未被定义，用户难以判断查找范围。
  - 待决：与 词条48 一并决定 Formal 的去向（定义或替换）。

#### N-49 non-root / root kind（Element Kind 是否为根）

- 出现情况：`Non-root element`（错误消息，1处）
- 代表证据：`src/core/model/validator.ts:155`「Non-root element ${identityLabel(declaration.identity)} has no parent」
- 问题：判定依据是 Element Kind 未声明为 root，而非元素不是 Project Root；文案的 non-root 易被理解为与 Project Root 对应。
- 待决：候选「Element ${id} has kind ${kind}, which is not a root kind, but no parent」。

#### N-50 archive（归档）用于移除 candidate

- 出现情况：`archive`（指移除 .xirang/candidate，1处）
- 代表证据：`src/core/candidate/workspace.ts:274`「Explicitly remove or archive .xirang/candidate, then run "xirang candidate init" again.」
- 问题：定义中 `xirang archive` 指 Change 封存，此处同词异义；「Explicitly」冗余。
- 待决：候选「Remove or rename .xirang/candidate」；或限定 archive 仅用于 Change 封存。

#### N-51 explicit / explicitly（显式）

- 出现情况：`explicit starting point`（1处）；`Explicitly`（见词条50，1处）
- 代表证据：`src/core/candidate/workspace.ts:227`「Run "xirang candidate init" with an explicit starting point.」
- 问题：未命名可选的起点（clean / current / path），用户无法据此选择。
- 待决：候选「with a baseline: clean, current, or a path」。

#### N-52 active（活动中，指 candidate 工作区）

- 出现情况：`An active .xirang/candidate workspace`（1处）；`the active .xirang/candidate workspace`（1处）
- 代表证据：`src/core/candidate/workspace.ts:139`「An active .xirang/candidate workspace already exists.」；`src/core/candidate/workspace.ts:273`「Continue editing the active .xirang/candidate workspace.」
- 问题：同一短语中 workspace 指 candidate 目录，而 active 的含义（已存在 / 进行中 / 当前）未统一定义。
- 待决：候选「A Candidate is already in progress at .xirang/candidate」；或定义 active 的含义后统一使用。

#### N-53 provenance（来源记录）

- 出现情况：`provenance`（2处）
- 代表证据：`src/core/candidate/validator.ts:184`「Candidate Record provenance must be a regular file.」；`src/core/candidate/validator.ts:308`「Candidate provenance requires a Build record.」
- 问题：抽象术语，用户难以理解指的是哪条记录；与 Build record 的对应关系不清。
- 待决：候选「The Candidate's Build Record must be a regular file」。

#### N-54 canonical（规范 / 精确）

- 出现情况：`canonical`（2处）
- 代表证据：`src/core/candidate/validator.ts:231`「Expected canonical Candidate file」；`src/core/candidate/validator.ts:293`「Expected canonical schemaVersion 1」
- 问题：未定义为「精确格式」还是「规范」，读者难以判断要求的强度。
- 待决：候选「Expected Candidate file … (exact form)」；或在术语说明中定义 canonical 的含义。

- 补充（canonical）：
  - 出现情况：`Output canonical JSON`（arch 子命令 4 处）；`canonical shortest paths`（1处）
  - 代表证据：`src/commands/arch/index.ts:40`「Output canonical JSON」；`src/commands/arch/index.ts:62`「canonical shortest paths」
  - 问题：读者无法判断 canonical 指稳定排序、规范格式还是规范性语义。
  - 待决：候选「stable」或直接删去；或在术语说明中定义。

#### N-55 replacement bytes（替代字符）

- 出现情况：`replacement bytes`（1处）
- 代表证据：`src/core/candidate/validator.ts:105`「Expected valid UTF-8 text without replacement bytes.」
- 问题：未说明即 U+FFFD 替代字符，属直译，用户难以理解。
- 待决：候选「Expected valid UTF-8 text with no U+FFFD replacement characters」。

#### N-56 container（关系容器）

- 出现情况：`Relationship container`（1处）；`Container`（省略限定词，1处）
- 代表证据：`src/core/model/parser.ts:393`「Relationship container must be a mapping」；`src/core/model/parser.ts:397`「Container has no relationships list」
- 问题：397 行省略限定词，单独看不知所指。
- 待决：候选「Relationship container has no relationships list」。

#### N-57 semantic unit（语义单元）

- 出现情况：`semantic units`（1处）
- 代表证据：`src/core/candidate/validator.ts:179`「Hidden Candidate entries cannot represent semantic units.」
- 问题：未定义；与 unit 的其他用法（分片标注 3.15）混用。
- 待决：为 unit 给出定义，或换用定义层级中已有的术语。

#### N-58 检出副本与项目根（actual checkout / project checkout root / original project root）

- 出现情况：`actual checkout`（1处）；`project checkout root`（1处）；`original project root`（1处）
- 代表证据：`src/core/quality/protocol.ts:42`「Assign from the actual checkout with one JSON object on stdin. Read by id from the original project root or a project checkout root.」
- 问题：「actual」与「project checkout root」未定义，与「original project root」的区别不清。
- 待决：候选「从实施检出（implementation checkout）派工」「原始项目根或其检出副本的根」；或先统一为一组术语。

#### N-59 unowned local material（未归属的本地资料）

- 出现情况：`unowned local material`（2处）
- 代表证据：`src/core/quality/protocol.ts:5`「has no unowned local material」；`src/core/quality/protocol.ts:56`「only when no unowned local material exists」
- 问题：指 Exchange 中无归属的本地资料，属生硬直译，对 Agent 不直观。
- 待决：候选「Exchange 中没有未归属的本地文件」；或定义该术语的边界。

#### N-60 association（关联）

- 出现情况：`association failure`（1处）
- 代表证据：`src/core/quality/protocol.ts:20`「Exit 1: operation or association failure.」
- 问题：未说明「关联」指 Change 绑定、Exchange 关联还是 Record 绑定。
- 待决：候选「操作失败或关联校验失败（说明具体对象）」。

#### N-61 design（指 Record 的内容与基线）

- 出现情况：`design changes`（1处）；`the design and history`（1处）
- 代表证据：`src/core/record/workspace.ts:268`「${filename} is readable; design changes require record update」；`src/core/record/workspace.ts:281`「Cannot verify the design and history of a non-UTF-8 Record」
- 问题：此处 design 指 Record 的内容与基线，并非设计本身，读者易误解。
- 待决：候选「Record 内容变化须通过 record update 修改」「无法核验 Record 的内容与基线」。

#### N-62 outstanding / gaps（状态分类的内部词）

- 出现情况：`outstanding`（1处，指未导入的派工）；`gaps`（1处，指状态异常）
- 代表证据：`src/core/quality/state.ts:117`「outstanding: listed.filter(item => item.status !== 'imported')」；`src/core/quality/state.ts:62`「const gaps: QualityGap[] = [];」
- 问题：二者是内部分类名，需读代码才能理解。
- 待决：候选 `pending`（未导入派工）、`issues`（状态问题）；或保留并在输出中加说明。

#### N-63 Provide ${expected}（fix 建议占位）

- 出现情况：`Provide ${expected} for ${target}.`（1处）
- 代表证据：`src/core/quality/input.ts:50`「fix: `Provide ${expected} for ${target}.`」
- 问题：expected 的默认值为「a value matching the command payload schema」，修复建议只说明须匹配 schema，没有可操作信息。
- 待决：为 expected 给出具体字段或格式提示；或保留占位但补充字段名。

#### N-64 partial / early-partial（审查类型）

- 出现情况：`early-partial`（reviewKind 取值，1处）；`Early-partial assignments require`（1处）
- 代表证据：`src/core/quality/command-schema.ts:27`「reviewKind: z.literal('early-partial')」；`src/core/quality/protocol.ts:58`「Early-partial assignments require」
- 问题：partial 未说明是「部分目标的早期审查」，与 full、reassessment 并列时含义不清。
- 待决：候选「按目标的早期审查」；命名调整需与 schema 同步。

#### N-65 writer（写入进程）与 Absent model（无语义模型）

- 出现情况：`writer`（1处）；`Absent model`（1处，指 modelState 为 absent）
- 代表证据：`src/core/record/workspace.ts:129`「remove it only after verifying no writer is active」；`src/core/record/document.ts:180`「Absent model cannot contain baseline objects」
- 问题：writer 指进行中的写入进程；Absent model 指无语义模型状态，二者都需读代码才能理解。
- 待决：候选「没有进行中的写入进程」「无语义模型（modelState: absent）时」。

#### N-66 summary（Element 概要）与 excerpt（定义摘录）

- 出现情况：`summary`（字段名，1处）；`definitionExcerpt`（函数名，1处）；`LEGACY_ELEMENT_SUMMARY`（错误码，1处）
- 代表证据：`likec4/definition.ts:6`「summary: string;」；`likec4/definition.ts:14`「export function definitionExcerpt(definition: string): string」；`xirang-definition.md:109`「Element Declaration 定义其……作者定义的概要」；`src/utils/diagnostic-registry.ts:184`「LEGACY_ELEMENT_SUMMARY: error,」
- 问题：定义层级要求的是作者定义的概要；代码中的 summary 实为 definition 首段截断的结果（excerpt），且错误码仍用 SUMMARY。
- 待决：候选 excerpt（摘录）；或保留 summary 但在定义中区分“概要”与“摘录”。

#### N-67 Expected model（期望模型，无定义）

- 出现情况：`the Expected and Formal model`（1处）
- 代表证据：`src/utils/diagnostic-registry.ts:256`「…reconcile the tasks.md Contract references with the Expected and Formal model.」（grep 核对：同一条文案，与 为同一行）
- 问题：Expected model 在定义层级与代码此处均未交代，读者无法判断指哪个模型。
- 待决：统一为「Expected Semantic Model」并在定义中给出；或在文案中说明。

#### N-68 full 与 formal archive（未解释的修饰语；formal archive 部分补充 N-48）

- 出现情况：`formal archive`（2处）；`full, resolvable commit`（1处）
- 代表证据：`src/utils/diagnostic-registry.ts:108`「do not repeat the formal archive」；`src/utils/diagnostic-registry.ts:107`「give a full, resolvable commit」
- 问题：formal archive 含义不明，且与 Formal（词条48）同词不同义；full 未说明是完整哈希还是其他要求。
- 待决：需人确认 formal archive 指何种对象（与 Formal 的关系）；full 的具体要求（完整哈希或其他）需人确认后再写入文案。

#### N-69 resolved（ImplementationStatus 状态值）

- 出现情况：`'resolved'`（状态值，2处）
- 代表证据：`src/utils/task-progress.ts:33`「'not-started' | 'in-progress' | 'resolved' | 'complete' | 'invalid'」；`src/utils/task-progress.ts:63`「? 'resolved' : 'complete';」
- 问题：resolved 表示全部完成但有已处置（跳过）项，字面上易被理解为「问题已解决」。
- 待决：候选 `complete-with-skips`；或保留并在状态说明中定义。

#### N-70 口语化的建议句式（reserves a number / stop here / Recheck）

- 出现情况：`reserves a number`（1处）；`stop here`（1处）；`Recheck Candidate status`（1处）
- 代表证据：`src/utils/diagnostic-registry.ts:33`「an empty directory only reserves a number」；`src/utils/change-utils.ts:97`「Report the problem and stop here」；`src/utils/diagnostic-registry.ts:223`「Recheck Candidate status」
- 问题：口语化表达，与其他建议中 Check / Run / Verify 的祈使句风格不一致。
- 待决：统一为祈使句动词规范（如 Check / Run / Verify）；按句改写。

#### N-71 dirty / detached（git 术语未解释）

- 出现情况：`--include-dirty`（选项，1处，对应 dirty）；`detached checkout`（1处）
- 代表证据：`src/utils/diagnostic-registry.ts:90`「include the listed changes with --include-dirty or stop」；`src/utils/diagnostic-registry.ts:62`「an independent detached checkout」
- 问题：git 术语未在建议中解释，用户需自行理解。
- 待决：候选「未提交改动」「分离 HEAD 的检出副本」；或保留术语并附说明。

#### N-72 Review / Propose（阶段名与动词同形）

- 出现情况：`Return to Propose`（阶段名，1处）；`imported group Review`（记录名，1处）；`Review the preserved file`（动词，1处）
- 代表证据：`src/utils/diagnostic-registry.ts:256`「Return to Propose to reconcile」；`src/utils/diagnostic-registry.ts:244`「Reference at least one imported group Review in an overall assessment.」；`src/utils/diagnostic-registry.ts:274`「Review the preserved file with its owner」
- 问题：Review 既是动词又是阶段名或记录名；Propose 作返回目标时无「阶段」限定词。
- 待决：候选「return to the Propose stage」；Review 记录名首字母大写与动词区分，或另起名。

#### N-73 authorized scope（授权范围，无定义）

- 出现情况：`authorized scope of delivery`（2处，文案完全相同）
- 代表证据：`src/utils/diagnostic-registry.ts:134`「Check the reported tasks against the authorized scope of delivery.」；`src/utils/diagnostic-registry.ts:176`「Check the reported tasks against the authorized scope of delivery.」
- 问题：authorized scope 未定义，且 INCOMPLETE_GOALS 与 INVALID_TASKS 两条诊断文案完全相同。
- 待决：为 authorized scope 给出定义，或改为定义中已有的术语；两条诊断是否共用同一文案由人决定。

#### N-74 arch（命令组名）与 analyze 描述

- 出现情况：命令组 `arch`（缩写，1处）；描述中 `analyze`（1处，对象为 Semantic Model）
- 代表证据：`src/commands/arch/index.ts:36`「program.command('arch').description('Query, search, analyze, validate, and export the Semantic Model')」；`src/commands/arch/element-lookup.ts:42`「with xirang arch search.」
- 问题：命令组以 architecture 缩写命名，对象却是 Semantic Model；描述中的 analyze 与子命令 impact 的名称不对应。
- 待决：候选命令组名与描述统一用 model，或保留 arch 但描述去掉 analyze；需人决定。

#### N-75 unresolved / handled（内部分类词）

- 出现情况：`unresolved`（1处）；`handled`（1处）；`parent=`（英文键值，1处）
- 代表证据：`src/commands/arch/plan-remove.ts:190`「unresolved: ${plan.unresolved.count}」；`src/commands/arch/plan-remove.ts:193`「handled: not analysed (no --change)」；`src/commands/arch/plan-remove.ts:195`「context (not a dependency): parent=」
- 问题：unresolved / handled 未在定义层级中出现，读者无法从字面判断含义；输出中混用英文键值。
- 待决：候选「未经 Change 处理的依赖 / 已由 Change 处理的依赖」；或统一为定义中的词。

#### N-76 adjacency / must-change / must-verify（图论术语与临时造词）

- 出现情况：`adjacency only`（1处）；`must-change / must-verify`（1处）
- 代表证据：`src/commands/arch/impact.ts:278`「'note: adjacency only — not a must-change / must-verify conclusion'」
- 问题：adjacency 为图论术语，must-change / must-verify 为临时造词，读者难以理解。
- 待决：候选「this lists neighbouring Elements only; it does not decide what must change or be verified」。

#### N-77 bodies / objects（图例与计数）

- 出现情况：`no bodies`（图例，1处）；`counts: objects=`（计数行，1处）
- 代表证据：`src/core/change-diff-renderer.ts:58`「'+ added, ~ modified, - removed; no bodies'」
- 问题：bodies 未在项目术语中定义（实际指 Section 正文）；objects 是泛称。
- 待决：候选「no Section text」或「without Section content」。

#### N-78 生硬直译的错误句（Misindented / Expected valid UTF-8）

- 出现情况：`Misindented`（非标准词，1处）；`Expected valid UTF-8.`（句式缺主语，1处）
- 代表证据：`src/core/parsers/task-structure.ts:95`「Misindented task or field in a paragraph.」；`src/core/parsers/task-structure.ts:79`「Expected valid UTF-8.」
- 问题：Misindented 非标准词；Expected 句式缺主语，与同类「Expected …」句式不一致。
- 待决：候选「缩进错误：任务或字段嵌在段落中」「文件不是有效的 UTF-8」。

#### N-79 shared prerequisite（共享前置技能）

- 出现情况：`shared prerequisite`（注释与消息，1处）；`COMMON_SKILL_NAME`（代码常量，仅作对照）
- 代表证据：`src/core/shared/skill-generation.ts:52`「Installed skills include the explicitly registered shared prerequisite.」
- 问题：同一概念在代码中为 COMMON_SKILL_NAME、注释中为 shared prerequisite，命名未统一；输出文案含糊。
- 待决：统一命名；候选在输出中以定义层级中的术语表述。证据为代码注释而非 CLI 对外文本，是否纳入本主题待定。

#### N-80 business-specification-standard-root（配置键名）

- 出现情况：`business-specification-standard-root`（键名，1处）
- 代表证据：`src/core/templates/guidance-templates.ts:33`「'business-specification-standard-root': fragment('business-specification-standard-root'),」
- 问题：定义层级中无 business specification 或 standard 相关概念，与 Semantic Model / Metamodel 无对应；需确认所指。
- 待决：确认该键的所指后决定是否改名或补充定义。

#### N-81 Candidate（术语大写）

- 出现情况：`Candidate` 作术语（1处，定义层级无此词）；`one reviewed Candidate`（1处）
- 代表证据：`src/core/templates/manifest/registry.ts:62`「'Build or rebuild the Semantic Model as one reviewed Candidate'」
- 问题：Candidate 首字母大写作术语，但定义中仅有 Expected Semantic Model 等概念，无 Candidate。
- 待决：候选「经审查的完整 Semantic Model 候选」；或将 Candidate 纳入定义。

#### N-82 Explore（阶段描述）

- 出现情况：`Investigate a problem before implementation`（1处，与定义层级不完全对应）
- 代表证据：`src/core/templates/manifest/registry.ts:38`「'Investigate a problem before implementation'」；`xirang-definition.md:251`「Explore 是 Intent-first Path 的起始阶段」
- 问题：定义中 Explore 的对象是用户意图、范围与设计，「problem / investigate」描述的是问题调查，二者不完全对应。
- 待决：候选「Clarify intent, scope and design before implementation」。

#### N-83 Tool-specific syntax（工具特定语法）

- 出现情况：`Tool-specific syntax in skill reference file`（1处）
- 代表证据：`src/core/templates/sync-engine.ts:147`「Tool-specific syntax in skill reference file:」
- 问题：未说明具体指 `[[skill:]]`、`/xirang:` 还是 `$xirang-` 等，Agent 无法据此修复。
- 待决：列出被检出的具体语法形式。

#### N-84 durable workspace / Agent Skills（欢迎语）

- 出现情况：`durable workspace`（1处）；`Agent Skills for AI tools`（1处）
- 代表证据：`src/ui/welcome-screen.ts:25`「The .xirang durable workspace」；`src/ui/welcome-screen.ts:24`「Agent Skills for AI tools」
- 问题：durable 未说明与什么相对；Agent Skills 与 skill 叫法一致，但未说明安装位置。
- 待决：候选补充说明（具体写法需人确认）。

#### N-85 hierarchy 行与英文键（expected 输出）

- 出现情况：`hierarchy (expected model; not changes): parent=…; children=…`（1处）
- 代表证据：`src/commands/expected.ts:173`「hierarchy (expected model; not changes): parent=…; children=…」
- 问题：「not changes」未说明是否属于变更；parent= / children= 为英文键值，与中文提示混排。
- 待决：候选「层级（取自期望模型，不属于变更）：上级=…；下级=…」。

#### N-86 Xirang configuration（Fish 配置删除提示）

- 出现情况：`Fish configuration`（1处）；`Remove Xirang configuration from ${configPath}?`（1处）
- 代表证据：`src/commands/completion.ts:235`「fish: 'Fish configuration'」；`src/commands/completion.ts:241`「Remove Xirang configuration from ${configPath}?」
- 问题：configPath 为 Fish 时输出「from Fish configuration」，实际删除的是补全脚本，「configuration」一词重复且指代不清。
- 待决：候选「Remove Xirang completion script from ${configPath}?」。

#### N-87 finished / archived（归档 Change 的修饰语）

- 出现情况：`active and finished Change IDs`（1处）
- 代表证据：`src/core/completions/types.ts:65`「'archive-change-id': Complete with active and finished Change IDs」
- 问题：finished 未定义，与 Archive 概念对不上。
- 待决：候选「active and archived Change IDs」。

#### N-88 fallback（多义）

- 出现情况：`fallback`（配置文件扩展名备用，1处）；`fallback`（check 输出的 source 状态，1处）
- 代表证据：`src/core/config-fields.ts:46`「(.yml fallback; .yaml takes precedence)」；`src/core/config-check.ts:38`「source = value !== undefined && fallback !== undefined ? 'fallback' : 'ignored';」
- 问题：同一词表达「备用文件」与「字段值无效时回退为默认值」两种概念。
- 待决：分别命名（如「alternate file」「default-used」）。

#### N-89 retired（旧配置键）

- 出现情况：`has been retired`（1处）
- 代表证据：`src/core/config-schema.ts:42`「has been retired」
- 问题：未说明是「已移除且不再读取」还是「已废弃」，读者无法判断旧键的处理。
- 待决：需人决定统一为「已移除且不再读取」还是「已废弃」，并给出对应文案。

### O. 提示词风格

对 Agent 的称呼、祈使与陈述、强度词与大写强调、步骤编号、标题层级、元词汇。

#### O-1 禁止式措辞 MUST NOT / Do not / Do NOT / Never / block

- 现有写法：MUST NOT；Do not；Do NOT；never / Never；block / do not block。grep 全 guidance/：Do not 50、do not 50、Do NOT 3、Never/never 20、MUST NOT 10。
- 代表证据：`build/promotion.md:17`「MUST NOT retry promotion automatically」；`build/review.md:44`「Do not substitute author self-review」；`build/review.md:55`「Never write through the destination」；`guidance/references/propose/closing.md:14`「Do NOT archive the Change or write the formal model」
- 问题：同一类禁止要求分别用 MUST NOT、Do not、Do NOT、Never、never；同一文件 build/review.md 内 Do not 与 Never / never 并存；Do NOT 全大写与 Do not 首字母大写并存。
- 待决：统一为 MUST NOT（强制）加 Do not（建议），或只用一种；是否保留 Never；Do NOT 全大写是否废止。

- 补充（禁止式措辞 MUST NOT / Do not / Do NOT / Never / block）：
  - 现有写法（新增）：MUST NOT（`archive-change.md:18`「and MUST NOT copy definitions, config projections, or reasoning into artifacts」）；Do not（`apply-change.md:32`「Do not copy guidance, configuration or reasoning into artifacts」）；Do NOT（`reconcile.md:27`「Do NOT generate a presentation artifact」）；Never、Forbidden 各 1 次（输入计数，位置未给出）。
  - 代表证据：`archive-change.md:18`「and MUST NOT copy definitions, config projections, or reasoning into artifacts」；`apply-change.md:32`「Do not copy guidance, configuration or reasoning into artifacts」；`build.md:37`「Build MUST NOT silently continue, discard, or replace an active Candidate」；`reconcile.md:27`「Do NOT generate a presentation artifact」
  - 问题：同一规则（不复制到工件）在 archive 用 MUST NOT、在 apply 用 Do not；本分片计数 MUST NOT 4 次、Do NOT 1 次、Do not 14 次、Never 1 次、Forbidden 1 次。
  - 待决：同本词条主待决（统一为 MUST NOT / Do not 的分工，或只保留一种）。

#### O-2 Record / record / Decision Record 系列

- 现有写法：Record（专名式，Build Record、Decision Record、no-Record）；record（小写，如 formal record、no record）；Records；`xirang record`（CLI 子命令，与概念名同形）。
- 代表证据：`build/review.md:9`「the selected active Build Record」；`guidance/agents/optimizer.md:31`「skip that formal record」；`guidance/references/records/use.md:6`「use a Decision Record to maintain that basis」；`guidance/references/records/write.md:20`「The Record must enable a reader」
- 问题：同一对象在同一段内 Record / record 混用；Build Record 与 Decision Record 是否为同一对象不清；大写 Record 与子命令 `xirang record` 同形。
- 待决：统一为 Record 专名加修饰（Decision Record / Build Record）并定义；或区分普通词 record；是否为子命令改名以避免混淆。

#### O-3 规范强度词 MUST / SHALL / must

- 现有写法：MUST（大写）；SHALL（大写）；must（小写）；must not / MUST NOT。grep 全 guidance/：MUST 21（其中 MUST NOT 10）、SHALL 7、小写 must 33。
- 代表证据：`model/authoring.md:18`「every sibling set SHALL use one decomposition dimension」；`artifacts/tasks.md:27`「Each goal MUST include one or more nested references」；`guidance/references/artifacts/semantic-delta.md:33`「must contain the uppercase keyword `SHALL` or `MUST`」
- 问题：同一强度的硬性要求在 model/ 下用 SHALL，在 artifacts/ 与 build/ 下用 MUST；小写 must 与大写 MUST 的语义边界未说明；semantic-delta.md 要求用大写关键字，但其自身用小写 must 表达要求，规则自指矛盾。
- 待决：统一为 MUST / 统一为 SHALL；或约定大写=强制、小写=描述并定义边界；是否将全部小写 must 改为大写。

- 补充（规范强度词 MUST / SHALL / must）：
  - 现有写法（新增）：MUST（`guidance/references/records/use.md:41`「the Summary MUST carry `filename`」）；SHALL（`guidance/references/records/use.md:24`「Build, Explore, and Propose SHALL apply these presentation rules」）；must（`guidance/references/records/write.md:6`「Agent derivations must not be labeled as user confirmations」）；must not / MUST NOT / never 并存。
  - 代表证据：`guidance/references/records/use.md:6`「Normative confirmations MUST reach the record before handoff」；`guidance/references/records/use.md:24`「Build, Explore, and Propose SHALL apply these presentation rules」；`guidance/references/records/use.md:41`「the Summary MUST carry `filename`」；`guidance/references/records/write.md:6`「Agent derivations must not be labeled as user confirmations」
  - 问题：同一层强制要求同时出现 MUST、SHALL、must、must not、MUST NOT、never 等形式，无统一强度词；records 组内 SHALL 仅出现一次（输入称）。
  - 待决：同本词条主待决。

#### O-4 标题层级与标题命名（## / ### 与名称）

- 现有写法：`## Goals` / `## Required Corrections` 为规定标题；`### Implementation goals` 与 `### Required Corrections and subtasks` 为文件内小节（tasks.md 自身）；`# Git Delivery`；`# Reassessment after Opt`；`# Reassessment after Corrections`；review-findings.md 中 `Reassessment` 为二级标题。
- 代表证据：`artifacts/tasks.md:23`「### Implementation goals」；`artifacts/tasks.md:25`「Start with `## Goals`」；`guidance/extensions/git/archive-after.md:1`「# Git Delivery」；`quality/opt-reassessment.md:4`「# Reassessment after Opt」
- 问题：tasks.md 正文规定的标题（## Goals、## Required Corrections）与其自身的小节标题（### Implementation goals、### Required Corrections and subtasks）层级与名称不一；Git Delivery 标题与正文内容（归档/abandon 后的合并、清理、报告）不符；reassessment 节在不同文件中层级不一致。
- 待决：标题层级与名称以规定为准，或修订规定；“Git Delivery”改名（候选：Git 收尾 / Git 归档后操作）；reassessment 节统一为一级还是二级标题。

#### O-5 占位符命名与书写（<change-name> / <name> / <identity> / <title> / <type>）

- 现有写法：`<change-name>`；`<name>`，带引号 `"<name>"`；`"<change>"`；`<identity>`、`<kind identity>`、`<element-kind identity>`；`<title>`、`<name>`；`<type>`。
- 代表证据：`guidance/extensions/git/isolation-branch.md:3`「refs/heads/<change-name>」；`guidance/extensions/git/isolation-worktree.md:3`「`xirang status --change "<name>"`」；`guidance/references/artifacts/semantic-delta.md:56`「kind: <element-kind identity>」；`guidance/references/records/write.md:64`「`structure.upsert.<type>`」
- 问题：isolation-worktree.md 同一文件内 `<change-name>` 与 `<name>` 并存；同为 identity 占位符有 4 种写法；Section 标识在规则中写 `<title>`，在模板标题中写 `<name>`；引号包裹与否不统一。
- 待决：建立占位符表（如统一 `<change>`、`<name>`、`<identity>`、`<title>`）并统一引号规则；或在各文件内说明占位符含义。

#### O-6 文件类元词汇：guidance / guide / instruction / method / template / 自定义指南

- 现有写法：guidance（如 current guidance across stages、Evidence and Test Quality Guidance）；guide（如 design guide、commit guide）；instruction（如 its instruction and template）；method（如 default method）；project-maintained Markdown file / project-specific guidance file（指项目侧文件）；default guidance / framework-generated default guidance。
- 代表证据：`apply-change.md:32`「reading Definition before Guidance and Template」；`archive-change.md:18`「before its instruction and template」；`guidance/references/model/decomposition.md:6`「Use this default method only when」；`guidance/references/model/decomposition-authoring.md:10`「Store the guidance in a project-maintained Markdown file」
- 问题：同一类“给 Agent 读的说明文档”在不同文件中称 Guidance、guide、instruction、design guide、method，无统一称谓；decomposition 文件自称 method，作者指南称 guidance；项目侧文件的修饰语 project-maintained / project-specific 不一；路径写作小写 project-root（decomposition-authoring.md:10），概念名写作 Project Root（context.md:5）。
- 待决：统一称谓（如 guidance 或 instruction）并定义边界；“默认方法”与“默认指南”的名称；项目侧文件统一用 project-specific 或 project-maintained。

#### O-7 CLI 参数与配置键写法（--read / --select / 键名）

- 现有写法：`config project --read <key>`（git.commitGuide、decomposition、reassessment、optReassessment）；`config project --select <prefix>`（git、context、proseLanguage）。
- 代表证据：`guidance/agents/optimizer.md:19`「`xirang config project --read git.commitGuide`」；`guidance/extensions/git/archive-after.md:2`「with `xirang config project --select git`」；`guidance/references/quality/optimization.md:12`「Follow `xirang config project --read optReassessment`」；`guidance/references/quality/review-findings.md:28`「follow `xirang config project --read reassessment`」
- 问题：同为读取配置，一处用 `--read` 指定键，一处用 `--select` 指定前缀，且 fragments.md:49 与 configuration/use.md:6 另有 `--select` 指定单键的用法；`optReassessment` 与 `reassessment` 两个键名并存，二者关系未说明。
- 待决：统一读取参数为 `--read` 或 `--select`，或定义二者边界；键名以 CLI 实际键为准（src/ 下未核对，待核）。

#### O-8 角色称谓与主 Agent 称谓（Optimizer / Opt / opt / main Agent / Main-Agent）

- 现有写法：Optimizer（角色全称）；Opt（正文简称，如 "Refer ... to Opt"）；opt（命令缩写 `opt-check`，对照 `review-check`）；main Agent；Main-Agent。
- 代表证据：`guidance/agents/optimizer.md:19`「You are Xirang's delegated Optimizer.」；`guidance/agents/reviewer.md:60`「Refer independent improvement opportunities to Opt.」；`guidance/agents/optimizer.md:29`「`xirang workspace opt-check "<change>"`」（reviewer.md:26 为 `review-check`）；`experiments/routing.md:6`「As main Agent, run experiments」
- 问题：同一角色在角色名（Optimizer）、正文简称（Opt）、命令缩写（opt-check）之间不对称；主 Agent 写作 main Agent 与 Main-Agent 两种。
- 待决：角色统一全称 Optimizer / Reviewer，或允许 Opt 作简称并定义；主 Agent 统一为 main Agent、Main Agent 或其他写法。命令名 `opt-check` 的取名属 CLI 主题，此处仅提示。

#### O-9 Change / change（概念名与普通词）

- 现有写法：Change（概念，如 the active Change's Plan and Delta）；change（普通词，如 reuse the single active change）；`change`（字段名，如 `xirang expected <change>`、`change` lists only ...）；`<change-name>` 目录写法（`.xirang/changes/<name>/`）。
- 代表证据：`guidance/references/model/expected.md:10`「`change` lists only what this Change modifies」；`guidance/references/model/context.md:18`「a change reuses these names under `.xirang/changes/<name>/`」；`apply-change.md:53`「Select the change.」；`apply-change.md:59`「Check that the Change Plan and the Expected Semantic Model」
- 问题：同一句中字段名 `change` 与概念 Change 并列；同一文件 apply-change.md 内 the change 与 the Change Plan 并存；snack.md 用小写 change 指活跃变更单元，explore.md 用大写 Change。
- 待决：概念名统一大写 Change，普通词保持小写；字段名 `change` 是否改为其他名以避免同形；或区分“变更单元”与普通词。

#### O-10 Formal / formal（正式语义模型）

- 现有写法：Formal（大写，如 Formal files、Formal text、Formal `.xirang/model/`）；formal（小写，如 formal model、formal source、formal `.xirang/model/`）；“Formal”未出现在 xirang-definition.md / xirang-contract.md 中（grep 核对：无）。
- 代表证据：`guidance/references/propose/drafting.md:34`「check the Formal text」；`guidance/references/propose/closing.md:14`「write the formal model」；`archive-change.md:38`「MUST NOT write Formal manually」；`build.md:53`「Do not modify formal `.xirang/model/` before digest-confirmed promotion」
- 问题：同指“持久化的正式模型”，首字母大写与小写并存；该名未在定义文件中出现，属未定义专名（另见 Formation 大小写分裂，`propose.md:86`「block Formation」与 `apply-change.md:57`「gaps in formation artifacts」）。
- 待决：统一为 Formal（专名）或 formal（普通词）；或在定义中给出正式名称；Formation 与 formation 是否同样处理。

#### O-11 frontmatter 字段与产品名（description / compatibility / Xirang vs xirang）

- 现有写法：description 写能力（"Design and execute a minimal experiment to answer"）或调用说明（"Send the project root, Change name and assignmentId"）；compatibility 写 "Requires Xirang CLI"（common.md）、"Requires xirang CLI."（apply-change.md）、"Requires xirang CLI with candidate commands."（build.md）。
- 代表证据：`guidance/agents/experimenter.md:3`「Design and execute a minimal experiment to answer」；`guidance/agents/reviewer.md:4`「Send the project root, Change name and assignmentId」；`common.md:7`「compatibility: Requires Xirang CLI and the installed Xirang stage skills.」；`apply-change.md:5`「compatibility: Requires xirang CLI.」
- 问题：description 字段在 experimenter 中描述能力、在 optimizer / reviewer 中写调用输入，语义不一；产品名与 CLI 名在同一字段中大小写不一（Xirang 与 xirang）。
- 待决：description 的语义统一为能力描述或调用说明；产品名与 CLI 名的大小写约定（Xirang 指产品，xirang 指命令）。

#### O-12 未定义或泛称的词：commitments / Guarantee check / ready-for-apply

- 现有写法：commitments（泛称，如 For commitments in the Expected Semantic Model；impact on existing commitments；affected commitments）；Guarantee check（大写专名，quality/review.md:8）；a guarantee（小写普通词，drafting.md:16）；ready-for-apply（连字符状态名）与 ready（形容词，drafting.md:28「Generate ready artifacts」）。
- 代表证据：`guidance/references/propose/closing.md:9`「For commitments in the Expected Semantic Model」；`guidance/references/quality/review.md:8`「with the Guarantee check」；`guidance/references/propose/closing.md:17`「block ready-for-apply」；`guidance/references/propose/drafting.md:28`「Generate ready artifacts」
- 问题：commitments 在定义层级中对应 Contract 的规范性语义，此处泛称未界定；Guarantee check 为未定义专名，且 xirang-definition.md / xirang-contract.md 中未检出 Guarantee（grep 核对）；ready-for-apply 不在定义枚举中，ready 与之关系不清。
- 待决：commitments 统一为 Contract 中的规范性语义或 Requirement；Guarantee check 是否定义并大写；ready-for-apply 是否作为正式状态名。

#### O-13 Element / element（元素与关系名称大小写）

- 现有写法：Element（大写，如 the complete Element hierarchy）；elements（小写，如 promote them to elements or relationships）；element-kind（连字符）；Element Kind（大写短语）；Definitions / Relationships / Metamodel（大写）。
- 代表证据：`guidance/references/model/context.md:9`「the complete Element hierarchy」；`guidance/references/model/context.md:19`「promote them to elements or relationships without declared model intent」；`guidance/references/model/context.md:7`「Do not assume a fixed element-kind hierarchy」
- 问题：同一文件 context.md 内同一概念既写 Element 又写 elements，连字符形式 element-kind 与 Element Kind 并存。
- 待决：统一大小写（专名 Element，普通词小写 element），连字符形式是否保留。

#### O-14 Skill 引用格式（[[skill:…]] / 反引号 xirang-* / 裸名 / ../<skill-name>/SKILL.md）

- 现有写法：`[[skill:propose]]`（模板语法）；`xirang-archive-change` `xirang-apply-change` （反引号 skill 名）；裸名 Propose、Explore 等（如 "switch to Propose"）；`../<skill-name>/SKILL.md`（common.md 中的路径规则）。
- 代表证据：`apply-change.md:38`「switch to [[skill:propose]] to record them」；`reconcile.md:34`「Hand that commit to `xirang-apply-change`」；`apply-change.md:40`「When the Change needs revision, switch to Propose.」；`common.md:38`「../<skill-name>/SKILL.md」
- 问题：同一文件内引用 skill 同时用模板语法 `[[skill:…]]`、裸阶段名与反引号 skill 名；前两者与 common.md 规定的 `../<skill-name>/SKILL.md` 路径规则并不一致。
- 待决：统一为反引号 skill 名、`[[skill:…]]` 模板，或 `../<skill-name>/SKILL.md` 链接；裸阶段名（Propose）是否允许。

#### O-15 Acceptance Case(s)（验收用例）

- 现有写法：Acceptance Cases（首字母大写，test-quality.md、explore.md 中的 Complete Contracts, Acceptance Cases）；acceptance cases（小写，propose.md）；acceptance outcomes（explore.md，指类似对象）；`Key Acceptance Cases`（作为模板标题保留英文）。
- 代表证据：`test-quality.md:16`「One test may cover several Acceptance Cases」；`explore.md:63`「Complete Contracts, Acceptance Cases and tasks belong to Propose.」；`propose.md:56`「organize the model and acceptance cases」；`explore.md:61`「behavior and acceptance outcomes」
- 问题：同一概念在 test-quality / explore 中大写、在 propose 中小写；explore.md:61 的 acceptance outcomes 与 Acceptance Cases 的边界未说明。
- 待决：统一大写为专名；acceptance outcomes 是否等同于 Acceptance Case，或作为其他概念保留。

#### O-16 弯引号与直引号（所属格撇号）

- 现有写法：弯引号 ’（如 the parent’s obligations、Explore’s scope、common’s decision tiers）；直引号 '（如 the parent's reason、the user's decision、the user's explicit decision）。grep 核对：含弯引号的 guidance/ 文件共 11 个。
- 代表证据：`artifacts/tasks.md:61`「Skipping a subtask leaves the parent’s obligations intact.」；`artifacts/tasks.md:59`「Skip work only on the user's explicit decision.」；`explore/return.md:14`「Work within Explore’s scope」；`explore/summary.md:7`「apply common's decision tiers」
- 问题：同一文件 tasks.md 内弯直引号并存（:59 为直、:61 为弯）；explore/return.md 用弯、explore/summary.md 用直。
- 待决：统一为直引号或弯引号；或仅规定所属格的写法（如 X 的 Y 改为 "Y of X"）。

#### O-17 生硬直译式表达（per-unit / free body / any carrier）

- 现有写法：per-unit shape reference（"the returned template as a per-unit shape reference"）；free body（"a free body"）；body is free — any carrier, any sub-headings。
- 代表证据：`guidance/references/artifacts/semantic-delta.md:18`「Treat the returned template as a per-unit shape reference」；`guidance/references/artifacts/semantic-delta.md:32`「contain the complete target Section with a canonical `### Section:` header and a free body」；`guidance/references/artifacts/semantic-delta.md:65`「body is free — any carrier, any sub-headings」
- 问题：三处均为未定义或直译式表达，读者需推断含义（“每单元的结构示例”“正文不限格式”之类）。
- 待决：是否改为平实中文或通用英文表达，并给出定义；候选替换：「每个单元的结构示例」、「正文不限格式」。

#### O-18 持久化路径写法（JS 表达式 vs 字面路径）

- 现有写法：`path.join(changeDir, '.git-isolation.json')`（JS 表达式）；`changeDir/.git-isolation.json`（字面路径）；`changeDir/.git-isolation.json` 在 apply-before 中以字面形式出现。
- 代表证据：`guidance/extensions/git/isolation-branch.md:5`「Persist `path.join(changeDir, '.git-isolation.json')`」；`guidance/extensions/git/isolation-worktree.md:6`「Persist worktree `changeDir/.git-isolation.json`」；`guidance/extensions/git/apply-before.md:1`「Unless `changeDir/.git-isolation.json` exists」
- 问题：同一路径在 isolation-branch.md 中写成 JS 表达式，在 isolation-worktree.md 与 apply-before.md 中写成字面路径。
- 待决：统一路径写法（字面路径或表达式），并约定 `changeDir` 占位符的写法。

### P. 字段、枚举、命令与选项命名

JSON 字段名、枚举值、错误码、命令名与选项名的命名风格。

#### P-1 输出类选项说明的动词（同一 `--json` 选项）

- 现有写法：Output as JSON（cli/index.ts 3 处 + record.ts 10 处，约 13 处，2 个分片）；Encode … as JSON（cli/index.ts 2 处）；Output canonical JSON（arch 子命令 4 处）；Print as JSON / Print … as JSON（workspace.ts 2 处）；Return this update's differences（record.ts 1 处，说明选项的动词）
- 代表证据：`src/cli/index.ts:147`「Output as JSON (for programmatic use)」；`src/cli/index.ts:186`「Encode diagnostics and requested results as JSON」；`src/commands/arch/index.ts:40`「Output canonical JSON」；`src/commands/workspace.ts:33`「'Print as JSON'」
- 问题：同一 `--json` 选项的描述动词不一（Output / Encode / Print / canonical），顶层与 arch 子命令用语不同；选项说明中另有 Return 用法。
- 待决：统一为一种动词与句式（如 "Output as JSON"）/ 区分使用（如 canonical 仅限 arch 子命令）并定义边界；Return 是否改为 Output / Show 类动词。

#### P-2 Requirement / Scenario 在对外字段与输出中的称谓（Section / Acceptance Case / acceptanceCases / section）

- 现有写法：定义层级 Requirement / Scenario；代码提示与结构用 Section、Acceptance Case；对外字段 acceptanceCases、section（约 4 处，2 个分片）
- 代表证据：`xirang-definition.md:121`「#### 4. Requirement」；`src/core/model/delta.ts:155`「Section "${name}" is outside an ADDED, MODIFIED or REMOVED Sections block」；`src/core/model/parser.ts:151`「has an untitled Acceptance Case at line」；`src/commands/candidate.ts:59`「acceptanceCases: acceptanceCases.map(item => ({ title: item.name, body: item.body }))」
- 问题：定义文件的 Requirement / Scenario 在用户文本和对外字段中全部替换为 Section / Acceptance Case / section / acceptanceCases，且未声明对应关系；定义层级中无 section 概念。
- 待决：统一对外名为 Requirement / Scenario（与定义一致）/ 保留 Section / Acceptance Case 并在定义中声明对应关系 / 区分内部与对外命名后定义边界。

#### P-3 修复建议与严重度的字段名（fix / next / repair / suggestion / guidance；level / severity）

- 现有写法：fix（诊断字段，约 2 处）；next（状态输出，1 处）；repair、suggestion、fix 三个字段并存（output.ts）；guidance（输出段）；严重度 level 与 severity 两个入参（output.ts，约 2 处）
- 代表证据：`src/core/quality/input.ts:40`「fix: `Remove the ${key} field.`」；`src/core/quality/state.ts:109`「next: `xirang quality baseline ${change}`」；`output.ts:12`「level?: string;」；`output.ts:13`「severity?: string;」
- 问题：同为"下一步建议"，诊断用 fix、状态输出用 next，输出结构又有 repair / suggestion / guidance；同一严重度概念有 level 与 severity 两名。
- 待决：统一修复建议字段名（如 fix 或 next 或 repair）与严重度字段名（level 或 severity）/ 区分"下一步操作"与"修复指引"并定义边界。

#### P-4 交付文件 opinion.json 与 delivery（及说明中的"意见"）

- 现有写法：opinion.json（文件名，约 3 处）；delivery（约 3 处，含 "Missing delivery file"、"Local delivery"）；意见（分片说明中提及，输入中无对应证据行）
- 代表证据：`src/core/quality/assignments.ts:51`「deliveryPath: path.join(location, 'opinion.json')」；`src/core/quality/import.ts:16`「Missing delivery file: ${deliveryPath}」；`src/core/quality/protocol.ts:6`「Import opinion.json by assignment ID」；`src/core/quality/protocol.ts:8`「Local delivery does not imply import.」
- 问题：deliveryPath 指向 opinion.json，报错与状态文案称 delivery，帮助文本称 opinion.json；文件名与 delivery、assignment 的对应关系未说明，读者无法从名字判断用途。
- 待决：统一为文件名 opinion.json 或概念名 delivery / 区分"文件"与"交付物"并在文档中定义两者关系。

#### P-5 Semantic Model 基线的取值与字段名（formal / semantic-model / model）

- 现有写法：`'semantic-model'`（JSON source 值，约 1 处）；`'formal'`（JSON source 值与 `source?: 'formal' | 'delta' | 'plan'`，约 2 处）；`model: 'formal'` / `model: 'expected'`（arch 子命令 scope，约 2 处）；`{ kind: 'model', ref: 'formal' }`（reader，1 处）
- 代表证据：`view.ts:272`「source: 'semantic-model'」；`view.ts:406`「source: 'formal' as const」；`src/commands/arch/index.ts:111`「scope: options.change !== undefined ? { model: 'expected', change: options.change } : { model: 'formal' }」；`src/commands/arch/index.ts:102`「Validate .xirang/model/, or the Expected Semantic Model of an active change」
- 问题：同一 Semantic Model 基线在同一诊断结构中既为 formal 又为 semantic-model；model 字段取值 formal / expected 与描述中的 "Semantic Model" 和 `.xirang/model/` 不对应，形成三套叫法。
- 待决：统一取值（如 semantic-model 或 formal 二选一）并统一 model 字段；或区分"数据来源值"与"展示名"并定义边界。

#### P-6 Opt（Optimization）的命名

- 现有写法：Opt / opt（代码与命令，约 6 处）；Optimization（定义文件，1 处）；OPT（定义文件，1 处）；Optimizer、Opt Context（定义文件内，输入未列证据行）；`quality.opt` / `workspace.opt-check`（补全类型表，各 1 处）
- 代表证据：`src/core/quality/protocol.ts:7`「Import the Opt delivery from its assigned start」；`src/core/quality/protocol.ts:57`「xirang quality opt demo --not-performed」；`xirang-definition.md:311`「Optimization 是整体 Review 发现处理后按需开展的行为保持改进」；`src/core/completions/positional-types.ts:55`「'workspace.opt-check': 'change-id'」
- 问题：定义文件内同一概念有 Optimization、Optimizer、OPT、Opt Context 四种写法；代码统一用 Opt / opt，未采用定义中的全称 Optimization，命令名中 opt 与 opt-check 也不一致；同条发现另指 workspace.review-check、delta 的命令名与定义层级名（Review、Semantic Delta）不一致。
- 待决：统一为 Optimization（全称）或 Opt（缩写）/ 区分全称用于定义、缩写用于命令与字段，并定义边界 / 定义文件内部统一为一种写法。

#### P-7 Element 概要字段（summary / definition / 概要）

- 现有写法：definition（parser 必填字段，约 1 处；structure 字段，1 处）；summary（legacy 字段，1 处）；概要（定义文件，1 处）
- 代表证据：`src/core/model/parser.ts:251`「Legacy Element Declaration field "summary" is not supported; migrate it to "definition".」；`src/core/model/parser.ts:259`「must declare a non-empty definition」；`xirang-definition.md:109`「作者定义的概要」；`guidance/references/records/write.md:22`「`elements` (`kind`, `parent`, `title`, `definition`)」
- 问题：定义中 Element Declaration 的"概要"在代码中是字段 definition，summary 被标为 legacy；同时 Definition 又是 Element 正文的另一称谓（定义 2.1），字段名与概念层级难以对应。
- 待决：统一为 definition 并在定义中注明其与"概要"的对应 / 统一为"概要"（summary）并迁移字段 / 区分 Element 概要与 Definition 正文并定义边界。

#### P-8 Change 校验与对比预览的命令名和选项名（validate / arch validate；--preview / --review）

- 现有写法：`xirang validate --change "<name>" --preview`（guidance 1 处）；`xirang validate --change "<name>"`（guidance 1 处）；`xirang arch validate --change "<name>"`（guidance 1 处）；`--review`（show，1 处）；`--preview`（validate，约 3 处）
- 代表证据：`guidance/references/propose/closing.md:14`「`xirang validate --change "<name>" --preview`」；`guidance/references/propose/drafting.md:36`「Validate the Expected Semantic Model with `xirang arch validate --change "<name>"`」；`src/commands/show.ts:28`「--review is an editor projection and must be used together with --json.」；`src/commands/validate.ts:254`「`preview incomplete: ${preview.reason}`」
- 问题：同为对 Change 的校验，guidance 分别写作 `xirang validate` 与 `xirang arch validate`，仅 closing 带 --preview，未说明二者区别；--review（show，输出投影）与 --preview（validate，输出差异）同为"对比/预览"却选项名不同。
- 待决：统一校验命令入口（validate 或 arch validate）并统一 guidance 写法 / 统一对比类选项名（--review 或 --preview）/ 区分并定义两者边界。

#### P-9 Semantic Browser 的称谓（view / web viewer / Semantic Browser / browser）

- 现有写法：`view`（命令名，1 处）；"web viewer"（命令描述，1 处）；Semantic Browser（定义文件，1 处）；"browser"（配置说明，1 处）
- 代表证据：`src/cli/index.ts:155`「program.command('view')」；`src/cli/index.ts:156`「Browse the Semantic Model in the embedded web viewer」；`xirang-definition.md:77`「3. Semantic Browser」；`src/core/config-fields.ts:21`「does not crop the tree or control browser expansion」
- 问题：定义层级中界面名为 Semantic Browser，CLI 命令为 view，描述为 web viewer，配置说明中的 browser 未定义是否指向该界面，四种叫法并存。
- 待决：统一为 Semantic Browser（与定义一致）/ 命令名 view 保留并在定义中说明对应关系 / 区分命令名与界面名并定义边界。

#### P-10 expected（命令名与描述中的 "expected content" / "changed objects"）

- 现有写法：`expected`（命令名，补全类型表 1 处、CLI 命令 1 处）；"expected content"（命令描述，1 处）；"changed objects"（命令描述，2 处）；`expected` 亦作 model 取值（见词条 5）
- 代表证据：`src/cli/index.ts:196`「List changed objects or read selected expected content」；`src/cli/index.ts:197`「Read all changed objects」；`src/core/completions/positional-types.ts:16`「'expected': 'change-id',」
- 问题：命令名 expected 与描述中的 "expected content" 均未在定义层级中出现，读者无法判断其指代 Element Contract 还是 Semantic Delta；"changed objects" 亦未定义，命令名从名称上无法看出用途。
- 待决：命令改名或保留并在定义中说明 expected 指代的对象 / 统一描述用词（changed objects 是否定义或替换）/ 区分命令名与概念名。

#### P-11 Semantic Model 指纹字段（formalFingerprint / semanticModelFingerprint / modelFingerprint）

- 现有写法：formalFingerprint（1 处）；semanticModelFingerprint（1 处）；modelFingerprint（2 处，值取自 sourceFingerprint）。约 4 处 / 1 个分片
- 代表证据：`semantic-diff.ts:70`「formalFingerprint: string;」；`view.ts:387`「semanticModelFingerprint: compiled.formalFingerprint,」；`view.ts:181`「modelFingerprint: string;」；`view.ts:538`「modelFingerprint: freshModel.sourceFingerprint,」
- 问题：同一"Semantic Model 指纹"在 JSON 中有三个字段名；modelFingerprint 的值取自 sourceFingerprint，字段名与来源字段名不一致；formal 与 semanticModel 的混用同见词条 5。
- 待决：统一为一个字段名（如 semanticModelFingerprint 或 modelFingerprint）/ 区分 Semantic Model 指纹与 sourceFingerprint 并定义边界。

#### P-12 已退役配置字段的称谓（retired / obsolete / incompatible）

- 现有写法：retired（"Retired field, ignored" 1 处；"is retired and ignored" 1 处）；obsolete（"obsolete config fields detected" 1 处；"Removed obsolete global config fields" 1 处）；incompatible（分片说明中提及，输入中无对应证据行）。约 4 处 / 1 个分片
- 代表证据：`global-config.ts:138`「optimization is retired and ignored」；`global-config.ts:140`「obsolete config fields detected」；`update.ts:142`「Removed obsolete global config fields」；`project-config.ts:320`「Retired field, ignored」
- 问题：同属已退役字段，分别称 retired、obsolete（及说明中的 incompatible），同一类字段在不同文件中用语不一。
- 待决：统一为 retired 或 obsolete / 区分“已退役，代码忽略”与“已过时，需迁移删除”并定义边界。

#### P-13 全局配置文件名（config.json / global.json）

- 现有写法：config.json（常量值，1 处）；global.json（修复指引参数，1 处）
- 代表证据：`global-config.ts:11`「export const GLOBAL_CONFIG_FILE_NAME = 'config.json';」（grep 核实实际位于 src/core/global-config.ts）；`global-config.ts:98`「artifactRepair('global.json', …」
- 问题：修复指引给出的文件名 global.json 与实际常量 config.json 不符（grep 核实），会误导用户与 Agent。
- 待决：统一为 config.json（输入中的候选替换）并修正修复指引 / 若 global.json 为其他对象则在文档中区分并定义。

#### P-14 Quality 文件与记录的称谓（.quality.json / Quality record / Quality file）

- 现有写法：`.quality.json`（1 处）；Quality record（1 处）；Quality file（2 处）。约 4 处 / 1 个分片
- 代表证据：`guidance/references/quality/cli.md:6`「`.quality.json` keeps this Change's baseline」；`guidance/references/quality/cli.md:6`「validates the current Quality record first」；`guidance/references/quality/cli.md:20`「Leave unsupported Quality files intact」；`guidance/references/quality/review.md:10`「Only this Change's Quality file may remain pending」
- 问题：同一文件在同一指引中分别称 .quality.json、Quality record、Quality file，三者是否为同一对象未说明。
- 待决：统一为一种称谓（文件名 .quality.json 或概念名 Quality record）/ 区分“文件”与“记录”并定义边界。

#### P-15 完成度状态枚举（done / ready / blocked / complete / incomplete / present / missing）

- 现有写法：done / ready / blocked（制品，1 处；ready / blocked 另 1 处）；complete / incomplete（候选，1 处）；present / missing（1 处）
- 代表证据：`src/commands/artifact-workflow.ts:27`「status: 'done' | 'ready' | 'blocked'」；`src/commands/candidate.ts:45`「status: missing.length ? 'incomplete' : 'complete'」；`src/commands/artifact-workflow.ts:58`「status: 'ready' | 'blocked'」；`src/commands/artifact-workflow.ts:215`「'present' : 'missing'」
- 问题：同为完成度状态，制品用 done / ready / blocked，候选用 complete / incomplete，formation 又用 ready / blocked，词表互不一致。
- 待决：统一为一套完成度状态词表（如 complete / incomplete）/ 区分"就绪状态"与"完成状态"并定义边界。

#### P-16 "未运行 / 跳过"状态枚举（not-performed / not-run / skipped / did not run）

- 现有写法：not-performed（JSON 枚举，1 处；`--not-performed` 选项，1 处）；not-run（JSON 枚举，1 处）；skipped（JSON 枚举，1 处）；did not run（选项说明，1 处）。约 5 处 / 1 个分片
- 代表证据：`src/commands/artifact-workflow.ts:52`「disposition: 'not-performed'」；`src/commands/candidate.ts:47`「validation: 'not-run'」；`src/commands/artifact-workflow.ts:47`「{ status: 'skipped' | 'absent' | 'unreadable' }」；`src/commands/quality.ts:62`「Record that Opt did not run」
- 问题：同指"Opt / 校验未运行"的状态，JSON 枚举分别写作 not-performed、not-run、skipped；人读说明与选项名又用 did not run / --not-performed。
- 待决：统一为一个状态词（not-performed、not-run 或 skipped 之一）并同步选项名 / 区分"未启动"与"主动跳过"并定义边界。

#### P-17 completion 类型枚举（contracts / archive-changes / archived-changes）

- 现有写法：`contracts`（类型值，1 处，描述为 Element Contract）；`archive-changes`（类型值，1 处）；`archived-changes`（类型值，1 处）。约 3 处 / 1 个分片
- 代表证据：`src/commands/completion.ts:288`「case 'contracts':」；`src/commands/completion.ts:291`「add(`${id}\tElement Contract`)」；`src/commands/completion.ts:295`「case 'archive-changes':」；`src/commands/completion.ts:302`「case 'archived-changes':」
- 问题：对外枚举值 contracts 与描述 Element Contract 不对应；archive-changes 与 archived-changes 仅差一字却语义不同（前者含各状态 change），极易混淆。
- 待决：统一枚举值与描述用词（contracts 与 Element Contract 对应）/ archive-changes 与 archived-changes 改名以区分语义并定义边界。

#### P-18 `--read` 选项的参数与说明动词（field / point；Print / Read）

- 现有写法：`--read <field>`（config project，1 处）+ "Print source path and complete guidance file"（1 处）；`--read <point>`（hooks，1 处）+ "Read guidance for this point"（1 处）；`xirang hooks --read <point>`（用法示例，1 处）。约 5 处 / 1 个分片
- 代表证据：`src/commands/config.ts:98`「--read <field>」「Print source path and complete guidance file」；`src/commands/hooks.ts:26`「--read <point>」「Read guidance for this point」；`src/commands/config.ts:172`「xirang hooks --read <point>」
- 问题：同名选项 --read 在两个命令中参数分别为 field 与 point，说明动词分别为 Print 与 Read。
- 待决：统一参数占位名（field 与 point 是否统一）/ 统一说明动词（Print 或 Read）/ 区分两命令的对象并定义边界。

#### P-19 配置路径的占位与称谓（key / field / configuration key / effective）

- 现有写法：`get <key>`（1 处）；`--select <key>`（1 处，说明为 "Select an effective config field"）；"Invalid effective configuration field"（1 处）；"Configuration key ... is not a valid key"（1 处）；hooks 说明中 "effective guidance"（1 处，见 ）。约 5 处 / 1 个分片
- 代表证据：`src/commands/config.ts:199`「get <key>」；`src/commands/config.ts:97`「--select <key>」「Select an effective config field (repeatable)」；`src/commands/config.ts:156`「Invalid effective configuration field '${key}'」；`src/commands/config.ts:215`「Configuration key "${key}" is not a valid key」
- 问题：同一组配置路径在占位符中为 key、说明中为 field 或 configuration key，且 effective（生效配置）与普通配置键未区分；hooks 说明中以字段名 hooks 作主语、用 effective guidance 指生效指导（config.ts:171），用语与其他处不一致。
- 待决：统一为 key 或 field 一种称谓 / 区分"配置键"与"生效配置字段"并定义 effective 的含义 / 调整 hooks 说明的主语与用语。

#### P-20 `--base` 选项说明（Implementation starting revision）

- 现有写法：`--base`（quality 选项，1 处）；说明 "Implementation starting revision"（1 处）
- 代表证据：`src/commands/quality.ts:58`「Implementation starting revision」
- 问题：未说明 revision 指 Git 修订，也未说明与"基线（baseline）"等用语的关系，读者无法确定取值形式。
- 待决：候选替换「Git revision the implementation starts from」（输入提出）/ 统一 revision 与 baseline 的用语关系。

#### P-21 `goals` 字段的值域（改进目标名称 / G 编号）

- 现有写法：goals 为名称数组（full / group，1 处）；goals 为 G 编号（early-partial，1 处，正则 `^G(?:0|[1-9]\d*)$`）；帮助示例为名称（1 处）；"completed implementation goal IDs"（1 处）。约 4 处 / 1 个分片
- 代表证据：`src/core/quality/command-schema.ts:24`「goals: z.array(text).min(1)」；`src/core/quality/command-schema.ts:27`「goals: implementationGoalIds」；`src/core/quality/protocol.ts:16`「Reliable imports」；`src/core/quality/protocol.ts:45`「completed implementation goal IDs from tasks.md」
- 问题：同一字段名 goals 在不同 Review 形式中取值分别为名称与 G 编号，帮助文本分别说明两种值域。
- 待决：统一为一种值域（名称或编号）/ 区分字段名（如按值域分别命名）并定义边界。

#### P-22 `scope` 字段（枚举与自由文本并存）

- 现有写法：Review 的 `scope: z.literal('change')`（full 形式，1 处；输入称 Review 的 scope 为 change / group / overall 三选一）；Opt 的 `scope: text.optional`（1 处）；派工输出 `scope: assignment.scope`（1 处）。约 3 处 / 1 个分片
- 代表证据：`src/core/quality/command-schema.ts:23`「full.extend({ scope: z.literal('change') })」；`src/core/quality/command-schema.ts:30`「scope: text.optional」；`src/core/quality/state.ts:23`「...(assignment.scope && { scope: assignment.scope })」
- 问题：同名 scope 在 Review 中为受限取值，在 Opt 中为任意文本，两者约束不同。
- 待决：统一取值域（枚举或自由文本）/ 区分字段名（Review 与 Opt 各自命名）并定义边界。

#### P-23 `context` 字段（派工上下文 / Record 载荷）

- 现有写法：派工的 context.json 上下文（2 处，"Invalid assignment context" / "Assignment context mismatch"）；Record 的 `context: build|change`（2 处）。约 4 处 / 1 个分片
- 代表证据：`src/core/quality/assignments.ts:87`「Invalid assignment context.」；`src/core/quality/assignments.ts:92`「Assignment context mismatch: ${paths.contextPath}」；`src/core/record/document.ts:150`「context must be build or change」；`src/core/record/document.ts:260`「Only Change records can be bound」（以 context 字段判定）
- 问题：派工的 context.json 与 Record 的 `context: build|change` 共用一词，判断条件不同，读者易混淆两者对象。
- 待决：区分名称（如派工上下文与 Record 的 context 字段分别命名）/ 保留同名并在字段说明中定义边界。

#### P-24 `kind` 字段（inspect / improve 与 Element Kind 同名）

- 现有写法：派工结果 `kind: assignment.readOnly ? 'inspect' : 'improve'`（1 处）；Record 的 "Element Kind ${item.kind}"（1 处）。约 2 处 / 1 个分片
- 代表证据：`src/core/quality/state.ts:23`「kind: assignment.readOnly ? 'inspect' : 'improve'」；`src/core/record/structure.ts:261`「Element Kind ${item.kind} is not in the Metamodel」
- 问题：JSON 的 kind 在派工结果中取 inspect / improve，在 Record 中取 Element Kind 名，同名不同义；输入注明影响较小。
- 待决：区分命名（派工侧与 Element Kind 不同名）/ 保留并在文档中说明两处 kind 的含义。

#### P-25 `--change <name>` 选项的描述（explicit / active / selected active change target）

- 现有写法：「Validate an explicit change」（1 处）；「Validate the Expected Semantic Model of an active change」（1 处）；「Analyze a selected active change target」（1 处）。约 3 处 / 1 个分片
- 代表证据：`src/cli/index.ts:183`「Validate an explicit change」；`src/commands/arch/index.ts:103`「Validate the Expected Semantic Model of an active change」；`src/commands/arch/plan-remove.ts:203`「Analyze a selected active change target」
- 问题：同名选项 `--change <name>` 在三处分别被描述为 explicit change、active change、selected active change target；target 与 change 指同一对象，用词不统一。
- 待决：统一为一种描述（如 active change 或 change）/ 区分 "active change" 与 "change target" 并定义边界。

#### P-26 `--history` 选项名与说明不对应

- 现有写法：`--history`（选项名，1 处）；"Include the complete formal record"（说明，1 处）。约 2 处 / 1 个分片
- 代表证据：`src/commands/quality.ts:60`「Include the complete formal record」
- 问题：选项名为 history，说明却指 formal record，二者指代不同。
- 待决：候选「Include the complete history of formal records」（输入提出）/ 统一选项名与说明所指对象。

#### P-27 `--from` 选项说明（payload / patch / Markdown；defaults to / otherwise）

- 现有写法：create 子命令「Read complete payload; defaults to stdin」；update 子命令「Read patch; defaults to stdin」；repair 子命令「Read complete Markdown with --digest, otherwise stdin is used for replacement」。约 3 处 / 1 个分片
- 代表证据：`src/commands/record.ts:230`「'Read complete payload; defaults to stdin'」；`src/commands/record.ts:256`「'Read patch; defaults to stdin'」；`src/commands/record.ts:267`「'Read complete Markdown with --digest, otherwise stdin is used for replacement'」
- 问题：三个子命令的 --from 含义相同，说明却分别用 payload、patch、complete Markdown 描述；"defaults to" 与 "otherwise … is used" 两种句式并存。
- 待决：统一 --from 的对象称谓 / 统一句式 / 区分各子命令取值对象并定义边界。

#### P-28 `--details` 选项在两个子命令中含义不同（status / validate）

- 现有写法：`--details`（status，1 处）「List the changed objects outside the related scope」；`--details`（validate，1 处）「Include structure comparison」。约 2 处 / 1 个分片
- 代表证据：`src/commands/record.ts:246`「'List the changed objects outside the related scope'」；`src/commands/record.ts:253`「'Include structure comparison'」
- 问题：同一选项名 --details 在 status 中列出范围外的变更对象，在 validate 中包含结构比对，对象和动作都不相同。
- 待决：区分选项名（按功能分别命名）/ 统一为同一含义 / 保留并在各子命令说明中定义。

#### P-29 "创建 assignment"动作的用词（--assign / Create / created / opened / resumed）

- 现有写法：`--assign`（选项名）；"Create from stdin (-)"（说明）；"Use --assign - or --assignment <id> [--resume]."（说明）；`created`（结果状态）；`opened` / `resumed`（结果状态）。约 5 处 / 1 个分片
- 代表证据：`src/commands/workspace.ts:31`「'Create from stdin (-) at the current checkout'」；`src/commands/workspace.ts:51`「'Use --assign - or --assignment <id> [--resume].'」；`src/commands/workspace.ts:48`「present(resume ? 'resumed' : 'opened', ...)」；`src/commands/workspace.ts:55`「present('created', await assign(...))」
- 问题：同一动作在选项名（--assign）、帮助文本（Create）、结果状态（created）与打开态（opened / resumed）中用了四种词。
- 待决：统一动作词（assign 或 create）与结果状态词（created 或 opened）/ 区分"新建"与"打开已有"并定义边界。

#### P-30 hook 说明字段名（guarantee / when / Guarantee）

- 现有写法：`guarantee`（内部字段，1 处）；`when`（对外 JSON 键，1 处）；`Guarantee`（hooks.md 表头，1 处）。约 3 处 / 1 个分片
- 代表证据：`src/core/hooks/registry.ts:9`「guarantee: string;」；`src/core/hooks/load.ts:100`「point: name, when: guarantee, consumer: location, delivery,」；`src/core/hooks/workspace.ts:36`「'Point | Guarantee | Delivery'」
- 问题：同一字段内部为 guarantee，对外 JSON 键为 when，hooks.md 表头为 Guarantee。
- 待决：统一为 guarantee 或 when（对外键与内部名一致）/ 区分对外键与内部字段并定义边界。

#### P-31 hook 适用对象字段（location / consumer）

- 现有写法：`location`（内部字段，1 处）；`consumer`（对外 JSON 键，1 处）；"applies only to its own consumer"（配置说明，1 处）。约 3 处 / 1 个分片
- 代表证据：`src/core/hooks/registry.ts:10`「location: string;」；`src/core/hooks/load.ts:100`「consumer: location」；`src/core/config-fields.ts:27`「applies only to its own consumer」
- 问题：同一字段内部称 location，对外 JSON 键与配置说明称 consumer。
- 待决：统一为 consumer 或 location / 区分内部字段与对外键并定义边界。

#### P-32 hook 输出键 `additions`（指导来源列表）

- 现有写法：`additions`（对外 JSON 键，1 处）
- 代表证据：`src/core/hooks/load.ts:101`「additions: (sections.get(name) ?? []).filter(...).map(s => s.source),」
- 问题：该键列出的是各 hook 点的指导来源（extension 名或 "project hooks"），"additions" 未说明其为来源列表，名称含义不直观。
- 待决：候选替换「sources」（输入提出）/ 保留 additions 并在文档说明其含义。

#### P-33 guidance 与 reference（错误码与用户文案的称谓）

- 现有写法：`CONFIG_REFERENCE_UNREADABLE`（错误码，1 处）；"Correct the reference or provide a readable guidance file."（建议文案，1 处）；"decomposition guidance file" / "commit guidance file"（配置说明，2 处）。约 4 处 / 1 个分片
- 代表证据：`src/core/config-check.ts:59`「code: 'CONFIG_REFERENCE_UNREADABLE'」；`src/core/config-check.ts:59`「suggestion: 'Correct the reference or provide a readable guidance file.'」；`src/core/config-fields.ts:17`「to the decomposition guidance file」；`src/core/config-fields.ts:23`「commit guidance file」
- 问题：同一类字段在错误码中叫 reference，在用户文案中叫 guidance file，"guidance" 指代不明。
- 待决：统一为 reference 或 guidance / 区分"引用路径"与"指导文件"并定义边界。

#### P-34 配置字段说明过简或空泛（Implementation checkout selection / Merge strategy / documentation）

- 现有写法：「Implementation checkout selection.」（1 处）；「Merge strategy.」（1 处）；"xirang config: documentation;"（1 处）
- 代表证据：`src/core/config-fields.ts:22`「description: 'Implementation checkout selection.'」；`src/core/config-fields.ts:24`「description: 'Merge strategy.'」；`src/core/config-fields.ts:47`「xirang config: documentation;」
- 问题：前两处未列出可选值或作用，含糊；第三处 documentation 指代不清。
- 待决：补充可选值与作用说明 / 统一说明格式并明确 documentation 的指代。

#### P-35 选项说明中的缩写（Max / env）

- 现有写法：「Max concurrent validations (defaults to env XIRANG_CONCURRENCY or 6)」（缩写 Max、env，1 处）。同文件其他选项写作完整形式（如 "Enable strict validation mode"，输入举例）
- 代表证据：`src/cli/index.ts:188`「Max concurrent validations (defaults to env XIRANG_CONCURRENCY or 6)」
- 问题：说明文字中缩写 Max、env 与同文件其他选项的完整写法不一致。
- 待决：展开缩写（输入未给候选）/ 保留缩写并在文档中统一缩写规则。

#### P-36 变更提示语中的枚举大小写与提示句式（ADDED / added；flag / Continue?）

- 现有写法：枚举名大写作句首主语（`${entry.operation} "${name}" ...`，输出如 `MODIFIED "x" is missing Section text`，1 处）；CHANGE_LEGEND 中为小写 added / modified（输入说明）；"Continuing due to --yes flag."（1 处）；"Continue?"（1 处）；"Abandon ... and archive it without applying its Semantic Delta?"（1 处）
- 代表证据：`change-compiler.ts:252`「`${entry.operation} "${name}" ${...}`」（输出示例 `MODIFIED "x" is missing Section text`）；`archive.ts:350`「`${message} Continuing due to --yes flag.`」；`archive.ts:351`「`${message} Continue?`」；`archive.ts:335`「'Abandon ... and archive it without applying its Semantic Delta?'」
- 问题：枚举名 ADDED / MODIFIED 大写作句首主语，与 CHANGE_LEGEND 的小写 added / modified 不一致；提示中 flag 指命令行选项（全文其他处用 option / --yes 语境），且 "Continuing due to" 说明与 "Continue?" 问句在同一提示中并存。
- 待决：统一枚举在输出文案中的大小写 / 统一 --yes 的称谓（flag 或 option）与提示句式（候选「Continuing because --yes was given.」，输入提出）。

#### P-37 版本字段（version / generatedBy）

- 现有写法：`version`（技能模板版本，默认值 '1.0'，1 处）；`generatedBy`（息壤发布版本，1 处）。约 2 处 / 1 个分片
- 代表证据：`src/core/shared/skill-generation.ts:93`「version: ${escapeYamlString(template.metadata?.version || '1.0')}」；`src/core/shared/skill-generation.ts:94`「generatedBy: ${escapeYamlString(generatedByVersion)}」
- 问题：frontmatter 中两个"版本"字段指不同对象（模板版本与发布版本），generatedBy 的命名未体现其为版本号。
- 待决：统一版本字段命名并区分模板版本与发布版本 / 保留并在 frontmatter 文档中定义两者。

#### P-38 内部枚举 artifactType / TransformScope 残留 `command`（低优先级）

- 现有写法：`artifactType: 'skill' | 'command';`（1 处）；`TransformScope = 'skill' | 'command' | 'both'`（1 处）；注释 "Skills-only workflow surface: command adapter metadata is no longer tracked."（1 处，与枚举相矛盾）。约 3 处 / 1 个分片
- 代表证据：`src/core/templates/transforms/types.ts:12`「artifactType: 'skill' | 'command';」；`src/core/templates/transforms/types.ts:15`「export type TransformScope = 'skill' | 'command' | 'both';」；`src/core/templates/tool-profile/types.ts:4`「Skills-only workflow surface: command adapter metadata is no longer tracked.」
- 问题：枚举值仍保留 command，而同目录注释称已为 Skills-only；该枚举是否外泄需后续确认。
- 待决：保留 command 或移除 / 确认该枚举是否对外可见，再决定是否纳入用词规范。

### Q. 遗留旧词与实现细节外泄

OpenSpec 时期遗留的旧词；内部实现细节暴露给用户或 Agent。

#### Q-1 ［遗留］proposal（Change Plan 文件名 `proposal.md`，及“整个 Change”的指称）

- 现有写法：`proposal.md` 作文件名（列 3 处：list.ts:120、view.ts:139 注释、xirang-definition.md:223 正文）；`proposal.md` 作引用
- 代表证据：`list.ts:120`「['proposal.md']」；`view.ts:139`（注释）「Change plan files (design.md, proposal.md, tasks.md …)」；`protocol.ts:45`「goals are improvement goal names from proposal.md」；`xirang-definition.md:223`「`proposal.md` 说明为何发起 Change」
- 问题：定义层以 `proposal.md` 作 Change Plan 组成文件名（xirang-definition.md:223、285 均如此），并非错误；但 OpenSpec 中 proposal 指整个变更提案，文件名是否沿用需定。
- 待决：文件名保留 `proposal.md`，或改名（需定义层裁决）；“proposal”是否仅限文件名，整体概念统一用 Change / Change Plan。

- 补充（补充）：
  - 新增证据：`guidance/references/propose/drafting.md:32`「Write `proposal.md` and `design.md` first」（，propose 段仅作文件名使用）
  - 新增写法：`Generate proposal, design, tasks …`（指代一个工件，`guidance/skills/propose.md:43`）；`proposal` 作 reconcile 工件名（`guidance/references/snack/reconcile.md:8`）；`verify … in proposal.md`（`guidance/skills/apply-change.md:26`）
  - 问题：Agent 指令中 proposal 指代文件或工件，与 Change 整体概念并存（输入判定为遗留，待定义层裁决）。

- 补充（补充）：
  - 新增写法：`(proposal.md not found)` 直接写入 stdout（`src/commands/show.ts:112`）；`Change plan … proposal.md` 段落（`change-plan.ts:10`（输入为裸文件名）解析 `# Change:` 前缀）
  - 代表证据：`src/commands/show.ts:112`「'(proposal.md not found)\n'」；`change-plan.ts:10`「/^#\s+(?:Change:\s+)?(.+)$/im」
  - 问题：未找到文件以普通输出而非报错呈现；“# Change:”前缀是否为旧格式，待解析器分片确认。
  - 待决：文件名决定同 一-1；缺失文件的呈现方式。

- 补充（hook 名）：
  - 新增写法：`proposal.before`（hook 点名，示例）
  - 代表证据：`src/core/config-fields.ts:27`「example: { 'proposal.before': ['State the verification method'] }」
  - 问题：OpenSpec 时期指代整个 Change 的旧词，需与 hook 点注册表核对。
  - 待决：对应定义层级中的 Change 相关钩子名（需核对 hooks/registry.ts）。

#### Q-2 ［遗留］artifact（OpenSpec 时期的“工件”概念）

- 现有写法：`artifact` / `artifacts`（约 3 处；约 3 处）
- 代表证据：`definition.ts:55`「Unexpected built-in artifact」；`project-config-schema.ts:82`「Project context injected into all artifact instructions」；`graph.ts:16`「Gets a single artifact by ID.」；`change-context.ts:17`「Set of completed artifact IDs」
- 问题：xirang-definition.md 前 78 行无 artifact 一词（已 grep 核对），用户与 Agent 可见文案仍沿用 OpenSpec 叫法；与 Change Plan / Semantic Delta 的映射不明。
- 待决：逐处映射为 Change Plan、Semantic Delta、Semantic Model 等具体概念；或定义一个统称（统称需先在定义层级确立）。

- 补充（补充）：
  - 新增写法：`Missing required artifact: ${id}`（输出裸内部 id，如 tasks、semantic-delta）
  - 代表证据：`src/commands/artifact-workflow.ts:108`「Missing required artifact: ${id}」
  - 问题：用户需自行对照内部标识；候选输出路径。
  - 待决：同 一-2。

- 补充（scope 与 hook 文案）：
  - 新增写法：`scope: 'artifact workflow'`；`scope: 'all applicable artifacts'`（`config-fields.ts:15–20`）；`Before writing this artifact`（`src/core/hooks/registry.ts:36`）；`propose.before → artifact hooks as needed`（`src/core/hooks/workspace.ts:39`）
  - 代表证据：`src/core/config-fields.ts:15`「scope: 'all applicable artifacts'」；`src/core/hooks/registry.ts:36`「'Before writing this artifact'」
  - 问题：用户可见的 scope 与阶段产物名仍用 artifact，定义层级无此概念。
  - 待决：指向 Semantic Model / Change Plan / Semantic Delta 等具体概念。

#### Q-3 ［遗留］opsx / OPSX（OpenSpec 时期命令与文件前缀）

- 现有写法：`opsx-new-change`、`opsx-onboard`（命令 slug，）
- 代表证据：`update.ts:151`「'opsx-new-change'」；`update.ts:157`「'opsx-onboard'」；`update.ts:160`「['new', 'continue', 'ff', 'verify', 'sync', 'bulk-archive', 'onboard']」
- 问题：OpenSpec 时期的命令名只用于清理列表，用户文案未暴露（输入判定），但仍是遗留词。
- 待决：清理列表中的旧名保留为迁移兼容（并在规范中说明），或随迁移移除。

- 补充（.opsx 迁移旧词）：
  - 现有写法：`.opsx`（迁移说明）
  - 代表证据：`build/authoring.md:35`「vocabulary migration: `spec` → `contract`, `architecture-delta.c4` → four-partition Semantic Delta, `.opsx` → `.xirang`」
  - 问题：迁移旧词属于有意保留，但会进入 Agent 上下文；迁移完成后应移出或限定用途。
  - 待决：迁移说明是否常驻 Agent 上下文；完成后移出或限定为迁移阶段读取。

- 补充（补充）：
  - 新增写法：`Get-OPSXChanges`、`Get-OPSXArchiveChanges`（PowerShell 生成器调用，`src/core/completions/generators/powershell-generator.ts:186` 已 grep 核对）；`OPSXCompletion.ps1`（段 3 的 ）
  - 代表证据：`src/core/completions/templates/powershell-templates.ts:8`「function Get-OPSXChanges {」；`src/core/completions/installers/powershell-installer.ts:124`「'OPSXCompletion.ps1'」
  - 问题：同 一-3。
  - 待决：同 一-3。

- 补充（旧前缀并存）：
  - 新增写法：`opsx-implementer`、`opsx-impact-sweeper`（与 `xirang-reviewer`、`xirang-impact-sweeper` 同列表）
  - 代表证据：`src/core/shared/skill-generation.ts:13`「'opsx-implementer',」；`src/core/shared/skill-generation.ts:14`「'xirang-reviewer',」
  - 问题：同一列表中 opsx- 与 xirang- 并存（7 项中 opsx- 3 项、xirang- 4 项）。
  - 待决：清理列表的兼容性说明（列表注释称为待清理的旧目录名）。

- 补充（bootstrap-opsx 重复命名）：
  - 新增写法：`opsx-bootstrap-opsx`（opsx 出现两次）
  - 代表证据：`src/core/shared/skill-generation.ts:18`「'opsx-bootstrap-opsx',」
  - 问题：重复式命名；功能性遗留，不建议直接改名。
  - 待决：在规范中单独说明清理列表的旧名。

#### Q-4 ［遗留］spec / Specification / Specs（OpenSpec「规范」称呼）

- 现有写法：`## Specification`（生成的 Markdown 标题，2 处；1 处）
- 代表证据：`contract-links.ts:74`「'## Specification\n\n'」；`expected-model-writeback.ts:107`「.replace('## Specification\n\n', '')」；`guidance/references/artifacts/semantic-delta.md:31`「Element Contract target content is `## Specification`」
- 问题：定义层级使用 Element Contract；Agent 读取的生成标题仍是 `## Specification`。grep 补充：`src/core/model/serializer.ts:19`、`parser.ts:191` 同样生成/解析该标题（不在输入中，已核对）。
- 待决：标题统一为 `## Contract`（候选）或与定义一致的 Element Contract 标题（候选）；需决定既有文件与解析器的迁移方式。

- 补充（spec 迁移说明）：
  - 现有写法：`spec` 命令组（`xirang change/spec/diff`）
  - 代表证据：`build/authoring.md:35`「Spec store/registry/frontmatter, `xirang change/spec/diff` command groups」
  - 问题：迁移说明中列出 OpenSpec 时期的 spec 存储与命令组，同样进入 Agent 上下文。
  - 待决：同 一-3 补充（迁移说明去留）。

- 补充（欢迎界面 Specs）：
  - 新增写法：`Browse Architecture and Specs`（欢迎界面）
  - 代表证据：`src/ui/welcome-screen.ts:29`「Browse Architecture and Specs」
  - 问题：Specs 对应 OpenSpec 的 spec 概念；息壤的概念为 Semantic Model。
  - 待决：候选「Browse the Semantic Model」（输入候选）。

#### Q-5 ［遗留］workflow（OpenSpec 时期的 schema / workflow 概念）

- 现有写法：`retired workflow artifact(s)`（，update.ts:208）
- 代表证据：`update.ts:208`「Removed … retired workflow artifact(s).」
- 问题：定义层级未出现 workflow（已 grep 核对）；该词来自 OpenSpec 的工作流体系，用户可见文案中的指代不明。
- 待决：删除该词，或改用定义层级中已有的称谓（输入候选：Change Formation / Realization 相关称谓）。

- 补充（补充）：
  - 新增写法：`${status.change} [${status.workflow}]`（workflow 取自 schemaName）
  - 代表证据：`src/commands/artifact-workflow.ts:193`「${status.change} [${status.workflow}]」
  - 问题：OpenSpec 时期 schema 概念换名，定义层级无此词。
  - 待决：删除该标签，或改为定义层级已有称谓。

- 补充（workflow surface / workflowId）：
  - 新增写法：`Skills-only workflow surface.`；`workflowId: string;`；`workflow ID`（JSDoc）
  - 代表证据：`src/core/shared/skill-generation.ts:5`「Shared utilities for generating skill files. Skills-only workflow surface.」
  - 问题：workflow surface、workflowId、workflow ID 三种写法；定义中 Interaction Surfaces 为不同概念。证据位于 JSDoc，仅作术语对照。
  - 待决：统一为定义中的称谓（Interaction Surfaces 等）。

#### Q-6 ［遗留］schema（OpenSpec 概念；字段名与注释不符）

- 现有写法：`schema`（字段与注释）；`schema name`（JSDoc）
- 代表证据：`change-context.ts:19`「/** Schema name being used */」；`change-context.ts:34`「This field reports the effective project value; it does not choose a graph.」；`change-context.ts:35`「readProjectConfig(projectRoot)?.schema ?? 'semantic-model'」
- 问题：字段名称为“being used”，注释却称其不选择 graph（图实际固定），名称与语义不符；`schema` 是 OpenSpec 概念。
- 待决：删除该字段，或改名为表示“项目配置的模型名”（输入候选）。

- 补充（schemaVersion）：
  - 新增写法：`schemaVersion 4`（`build.md:32`，与 Decision Record 并用）
  - 代表证据：`build.md:32`「Build uses its own instance of the shared schemaVersion 4 Decision Record」
  - 问题：内部版本字段进入 Agent 指令。
  - 待决：是否保留版本字段名。

#### Q-7 ［遗留］legacy（旧版 / 遗留标记）与 Change Structural Definition 对照

- 现有写法：`Change Structural Definition`（定义正式名）；`Legacy structural records`（代码用语）；`legacy identity`（指导文本）
- 代表证据：`xirang-definition.md:253`「Change Structural Definition 存在时」；`src/core/record/document.ts:162`「Legacy structural records are unsupported」；`src/core/record/workspace.ts:197`「Legacy structural records require explicit user handling」；`guidance/extensions/git/isolation-worktree.md:4`「initializes legacy identity where Exchange remains」
- 问题：定义正式名为 Change Structural Definition，代码却向用户称 Legacy structural records（以 entity 值 `change-structural-definition` 识别）；“legacy”对执行 Agent 不可理解。
- 待决：统一为定义中的 Change Structural Definition；“legacy”是否仅用于迁移提示，还是保留在用户与 Agent 文案中；候选：「在旧版 Exchange 仍存在处初始化标识」或删去该从句。

- 补充（补充）：
  - 新增写法：`(complete: false; legacy baseline)`（状态输出）
  - 代表证据：`src/commands/record.ts:94`「(complete: false; legacy baseline)」
  - 问题：用户无从判断含义与后果。
  - 待决：改写为实际影响（输入候选：「记录创建于旧版本，无法判定完整范围」）。

#### Q-8 ［遗留］退役字段 / 标记名（仅用于迁移提示）

- 现有写法：`profile/workflows/delivery`、`optimization`（退役配置字段）；`'propose'`（配置字段名）
- 代表证据：`global-config.ts:140`「obsolete config fields detected (profile/workflows/delivery)」；`global-config.ts:138`「optimization is retired and ignored」；`project-config-schema.ts:127`「'propose'」
- 问题：迁移用的退役名出现在用户可见警告中，输入认为必要，但规范未说明其使用边界。
- 待决：规范明确退役名仅限迁移提示、不进入其他文案；并核对 `'propose'` 是否在退役项内（xirang-definition.md:253 中 Propose 为现行阶段名）。

- 补充（读取兼容用语（alias））：
  - 新增写法：`'Read alias used only when proseLanguage is absent.'`；`'alias:docLanguage'`（对外 source 枚举值）
  - 代表证据：`src/core/config-fields.ts:16`「'Read alias used only when proseLanguage is absent.'」；`src/core/config-check.ts:10`「'alias:docLanguage'」
  - 问题：“read alias”直接描述内部兼容机制。
  - 待决：候选「兼容旧键；仅在未设置 proseLanguage 时读取」。

- 补充（classification 与退役标记）：
  - 新增写法：`Correction classifications are not supported.`；`RETIRED_CLASSIFICATION = /^\[(?:code_fix|artifact_fix)\]/`
  - 代表证据：`src/core/parsers/task-structure.ts:177`「Correction classifications are not supported.」；`src/core/parsers/task-structure.ts:39`「RETIRED_CLASSIFICATION = /^\[(?:code_fix|artifact_fix)\]/」
  - 问题：classifications 未在定义中出现；code_fix / artifact_fix 为已退役名。
  - 待决：候选「修正项不再支持 [code_fix] / [artifact_fix] 标记」。

#### Q-9 ［遗留］explorationId / exploration identity（名实不符）

- 现有写法：`explorationId`（字段名）；`exploration identity`（错误文案）；`.explore-` 前缀（目录约定）
- 代表证据：`src/core/record/document.ts:163`「'explorationId'」；`src/core/record/paths.ts:15`「Invalid exploration identity」；`src/core/record/workspace.ts:196`「name.startsWith('.explore-')」
- 问题：该字段标识的是设计记录（Record），而非 Explore 过程；定义中 Explore 为 Agent 工作身份，名称易误导。
- 待决：改为 `recordId` / “Record 标识”（输入候选）；`.explore-` 前缀是否保留。

#### Q-10 ［遗留］What Changes / **BREAKING**（OpenSpec 变更提案模板词）

- 现有写法：`## What Changes`；`**BREAKING**`
- 代表证据：`guidance/references/artifacts/proposal.md:25`「## What Changes」；`guidance/references/artifacts/proposal.md:16`「Mark breaking changes with **BREAKING**.」
- 问题：沿用 OpenSpec 提案模板；本节实际列的是 improvement goals，与 Change 概念名不符。
- 待决：节标题改名（待定，与 improvement goals 对应）；是否保留 BREAKING 标记。

#### Q-11 ［实现外泄］manifest / publication / marker / writer / owner / receipt（发布、锁与回执机制词）

- 现有写法：`manifest`、`publication`（约 3 处）；`marker`、`writer`、`owner marker`、`receipt marker`（约 3 处）；`preimage`、`journal`、`snapshot`、`rollback`、`marker`（约 4 处）
- 代表证据：`view.ts:711`「View manifest publication failed」；`view.ts:69`「'--xirang-change-manifest'」；`write-claim.ts:70`「If this marker is stale, confirm no ${operation} writer is running and inspect the workspace before removing it.」；`src/core/model/transaction.ts:110`「Invalid semantic transaction journal」
- 问题：内部发布、锁与事务词直接作为用户可见错误；要求用户手动删除内部 marker，缺少结果性描述。
- 待决：改为结果性描述（输入候选：「View 数据更新失败」「未修改；已回退到写入前状态」）；是否保留“删除 marker”类操作指引及其措辞。

#### Q-12 ［实现外泄］camelCase 内部键名出现在人读文本（段 1 部分）

- 现有写法：`changedObjects`（约 1 处）
- 代表证据：`list.ts:149`「`changedObjects ${change.valid ? change.changedObjects : 'unavailable'}`」
- 问题：驼峰内部 JSON 键直接出现在终端输出中。
- 待决：人读输出改为自然语言或中文标签（输入候选：「changed objects」或中文等价词）；需统一语言。

- 补充（补充）：
  - 新增写法：`assignmentId`、`reviewKind`、`commit`、`baseCommit`、`resultCommit`、`readOnly`（人读输出）；`Print baseCommit, head and the changed files as JSON`（帮助文本）
  - 代表证据：`src/commands/artifact-workflow.ts:175`「assignmentId: ${review.assignmentId}, reviewKind: ${review.reviewKind}, commit: ${review.commit}」；`src/commands/workspace.ts:58`「'Print baseCommit, head and the changed files as JSON'」
  - 问题：驼峰 JSON 键直接进入人读输出与帮助文本。
  - 待决：中文标签或自然语言（输入候选：「分派号」「只读」）；JSON 键保留与否另定。

- 补充（hook 错误建议中的 candidates）：
  - 新增写法：`Rename the hook point to one of the candidates or remove the entry.`（`src/core/hooks/manifest.ts:41`）
  - 代表证据：`src/core/hooks/manifest.ts:41`「'Rename the hook point to one of the candidates or remove the entry.'」
  - 问题：`candidates` 为 JSON 字段名，直接出现在人读建议中。
  - 待决：候选「one of the valid hook points」。

- 补充（tool profile / skillsDir）：
  - 新增写法：`No tool profile or skillsDir for`（`src/core/templates/sync-engine.ts:718`）
  - 代表证据：`src/core/templates/sync-engine.ts:718`「No tool profile or skillsDir for」
  - 问题：内部对象字段直接给用户或 Agent，无修复指引。
  - 待决：候选「工具 ${toolId} 不受支持，或未声明 skills 目录」（输入候选，仅供参考）。

#### Q-13 ［实现外泄］YAML / 解析器术语（段 1 部分）

- 现有写法：`sequence`、`mapping`、`alias`、`projecting`
- 代表证据：`project-config.ts:340`「sequence (${node.items.length} items)」；`project-config.ts:341`「mapping (${node.items.length} entries)」；`project-config.ts:132`「Circular YAML alias prevents projecting this extension configuration.」
- 问题：YAML 与库内部术语暴露给配置作者；`projecting` 在定义外无对应。
- 待决：统一为面向配置作者的用语（如「配置项」「列表」「映射」），或保留并说明；是否沿用“alias”。

- 补充（Markdown 解析术语（Markdown links、nodes、HTML tags））：
  - 现有写法：`Markdown links`（输出文案）；`raw HTML nodes`、`HTML tags`（Agent 指令）
  - 代表证据：`src/commands/arch/impact.ts:312`「'referenced by (Markdown links to the focus; independent of depth):'」；`model/authoring.md:74`「link addresses, link titles, and raw HTML nodes cannot」
  - 问题：读者关心“哪些 Element 或 Section 引用了焦点”，而非 Markdown 语法；nodes 与 HTML tags 为解析器用语。
  - 待决：候选「mentions of the focus in Definitions or Contracts; not limited by depth」；Agent 指令中的解析术语是否保留。

#### Q-14 ［实现外泄］skill generation（Agent 工具集成的实现步骤词）

- 现有写法：`skill generation`（约 2 处）
- 代表证据：`setup.ts:173`「No tools available for skill generation.」；`setup.ts:314`「Tool '${toolId}' does not support skill generation.」
- 问题：用户选择工具时面向的是定义中的「Agent 工具集成选择与维护」（xirang-definition.md:73），文案却用实现步骤词。
- 待决：候选「没有可用于 Agent 工具集成的工具」（需统一语言）；是否统一“Agent 工具集成”为用户侧称谓。

#### Q-15 ［实现外泄］内部 entity 枚举值插值 / unit / 第三方工具名与路径（段 1 部分）

- 现有写法：`${entity} unit`（`element-declaration`、`relationship` 等枚举值插值）；`unit`（内部存储词）；`LikeC4`（cache、diagnostic）；绝对路径 `${definitionPath}`
- 代表证据：`src/core/model/parser.ts:230`「${entity} unit has no identity」；`src/core/model/delta.ts:439`「${entry.operation} ${entry.entity} does not exist」；`definition.ts:79`「Cannot load Change artifacts definition '${definitionPath}'」；`artifact-cache.ts:85`「LikeC4 cache publication and rollback failed」
- 问题：文案插值的是内部枚举名，与同一代码中的显示名不一致；错误文案含绝对路径、第三方工具名与内部存储词 unit、partition。
- 待决：插值前映射为显示名（如 Element Declaration / Relationship Kind）；是否允许第三方工具名与路径进入用户 code/message。

- 补充（第三方工具名）：
  - 新增写法：`LikeC4 artifacts`、`export them as images`（实际含 PDF，`src/commands/arch/index.ts:119`）；`LikeC4 dist is stale and tsx is unavailable; run pnpm likec4:build first`（`src/commands/arch/runner.ts:95`）；`CodeGraph or ACE`（`guidance/references/model/context.md:19`）
  - 问题：第三方工具名与构建脚本名进入用户/Agent 文案；“images”与 PDF 不一致；“artifacts”译法未统一。
  - 待决：是否允许第三方工具名出现在用户文案；“artifacts”统一译法（制品 / 产物）。

- 补充（枚举值 basis）：
  - 新增写法：`basis: 'both-endpoints-in-focus-or-related'`（JSON 枚举值，描述计算口径）
  - 代表证据：`src/commands/arch/impact.ts:250`「basis: 'both-endpoints-in-focus-or-related'」
  - 问题：过长的内部口径描述作为对外 JSON 值。
  - 待决：枚举值改为短名（输入候选：`induced`）并在文档中说明。

- 补充（补充）：
  - 新增写法：`'report-to-user'`、`'stop-dependent-work'`（动作码，`src/commands/config.ts:130`）；`dist` 模板路径（`src/commands/…` 相关，`artifact-repair.ts:34`「'../../dist/repair-templates/' + name」）
  - 代表证据：`src/commands/config.ts:134`「Agent actions: ${actions.join(', ')}」；`artifact-repair.ts:34`「'../../dist/repair-templates/' + name」
  - 问题：内部动作码与构建产物路径进入 Agent/用户文案。
  - 待决：动作码在规范中定义，或映射为自然语言；构建路径是否暴露。

#### Q-16 ［实现外泄］Exchange / isolation record（内部交换区与工作树隔离记录）

- 现有写法：`Exchange owner marker`、`Exchange receipt marker`；`isolation record`；`Exchange ownership`（段 2 补充）
- 代表证据：`exchange.ts:106`「Invalid Exchange owner marker」；`src/core/quality/protocol.ts:5`「Use --exchange-root when the worktree isolation record has not yet been written」；`src/core/quality/assignments.ts:19`「Cannot parse the Exchange checkout isolation record.」
- 问题：内部存储文件与所有权机制直接暴露给用户与 Agent。
- 待决：改为描述所需动作（输入候选：「Exchange 尚未初始化时使用 --exchange-root」）；“Exchange”是否作为对外术语保留。

- 补充（Exchange 诊断文案与 isolation record）：
  - 新增写法：`Exchange ownership could not be established`；`Project root that owns the Exchange when no isolation record exists yet`（，`src/commands/quality.ts:59`）
  - 代表证据：`src/commands/artifact-workflow.ts:233`「Change created; Exchange ownership could not be established: ${message}」
  - 问题：“ownership”暴露所有权机制；“established”为直译；与“created”并存。
  - 待决：候选「Change 已创建，但未能初始化 Exchange：${message}」。

#### Q-17 ［实现外泄］Git 术语外泄（checkout、detached HEAD、ancestor、regular file）

- 现有写法：`Git checkout query failed`（checkout）；`detached HEAD`；`committed regular file`；`ancestor`
- 代表证据：`src/core/quality/baseline.ts:29`「'Git checkout query failed: ' + (cause as Error).message」；`src/core/quality/assignments.ts:150`「Only early partial Review requires an independent detached HEAD.」；`src/core/quality/review-tasks.ts:25`「Expected a committed regular file: ${file}」；`src/core/quality/baseline.ts:62`「Cannot verify ${base} as an ancestor of ${result}.」
- 问题：暴露 Git 内部概念与底层错误，用户理解取决于 Git 知识。
- 待决：统一 working copy / 工作副本 与 checkout 的关系（另见段 3 的 checkout 补充）；候选「分离检出（detached checkout）」「Expected a committed file」；是否直出 Git 错误文本。

- 补充（补充）：
  - 新增写法：`Query a checkout or create and verify assignments`；`Create from stdin (-) at the current checkout`
  - 代表证据：`src/commands/workspace.ts:27`「'Query a checkout or create and verify assignments'」；`src/commands/workspace.ts:31`「'Create from stdin (-) at the current checkout'」
  - 问题：checkout 为 Git 实现词；用户理解取决于 Git 知识。
  - 待决：统一为工作副本 / working copy 或保留并定义（输入引用 “2.30” 不在本文件，无法核对）。

#### Q-18 ［实现外泄］原始对象 / 数组经 JSON.stringify 拼入人读消息

- 现有写法：`JSON.stringify(saved)`、`JSON.stringify(checkout)`、`JSON.stringify(other)`、`JSON.stringify(outside)`（与模板字符串写法并存）
- 代表证据：`src/core/quality/baseline.ts:71`「'Expected checkout ' + JSON.stringify(saved) + '; actual ' + JSON.stringify(checkout)」；`src/core/quality/baseline.ts:85`「'Uncommitted paths outside this Change: ' + JSON.stringify(other)」；`src/core/quality/assignments.ts:170`「'Checkout has uncommitted paths: ' + JSON.stringify(outside)」
- 问题：整个对象或数组序列化进报错，列表格式与其他输出不一致。
- 待决：列出具体字段或逗号分隔路径（输入候选）；统一为一种拼接写法。

- 补充（补充）：
  - 新增写法：`'Uncommitted paths outside this Change: ' + JSON.stringify(outside)`（`src/core/archive-git.ts:18`）
  - 代表证据：`src/core/archive-git.ts:18`「throw new Error('Uncommitted paths outside this Change: ' + JSON.stringify(outside));」
  - 问题：用户看到 JSON 数组字符串（如 ["a","b"]），与其他列表输出格式不同。
  - 待决：统一为逗号分隔路径列表（输入候选）。

#### Q-19 ［实现外泄］partition / unit（内部存储分区与单元）

- 现有写法：`partition`（`item.partition`、`semantic partition file`）；`unit`（`unit has no identity`）
- 代表证据：`src/core/candidate/validator.ts:217`「or a semantic partition file」；`src/core/model/parser.ts:541`「is stored in ${item.partition} instead of」；`src/commands/candidate.ts:87`「Use an explicit source directory carrying the four Semantic Model partitions」
- 问题：定义层级未出现 partition；用户看到的应是目录（elements/、metamodel/、relationships/、views/）。
- 待决：统一用目录名描述（输入候选：「a file under elements/, metamodel/, relationships/ or views/」），或在定义中确立“分区”术语。

- 补充（补充）：
  - 新增写法：`the four Semantic Model partitions`（`src/commands/candidate.ts:87`）
  - 问题：partition 未在定义中出现；“carrying” 为直译。
  - 待决：候选「使用包含 Semantic Model 全部四类内容的显式源目录」。

#### Q-20 ［实现外泄］managed（由 CLI 维护的文件）

- 现有写法：`managed` / `managed files`（1 处）
- 代表证据：`src/core/record/document.ts:197`「Never substitute template values or edit managed files directly.」
- 问题：含义未说明，Agent 难以判断范围。
- 待决：改为「由 CLI 维护的文件」（输入候选），或在规范中定义 managed。

#### Q-21 ［实现外泄］错误文案中嵌入 Agent 指令（一条错误四句）

- 现有写法：英文长句（事实 + 禁止项 + 授权要求）
- 代表证据：`change-utils.ts:97`「Report the problem and stop here. Do not bypass this check by creating Change files manually, editing or removing the Formal model, or switching to Build. Model repair requires separate user authorization.」
- 问题：与其他诊断中“message + suggestion”的分工不一致；内含 formal 术语（见段 2 的 formal 词条）。
- 待决：拆分为 message 与 suggestion；是否在用户文案中保留流程禁止语句。

#### Q-22 ［实现外泄］Opt（Optimization 缩写）与 .quality.json

- 现有写法：`Opt`（缩写）；`Review and Opt history`
- 代表证据：`guidance/agents/optimizer.md:29`「it mixes Review and Opt history and may appear in the changed-files list」
- 问题：定义层级为 Optimization；缩写 Opt 进入 Agent 指令；同条暴露内部记录文件 `.quality.json` 的结构。
- 待决：缩写的处理（全称 / 统一缩写规则）；是否保留对 `.quality.json` 结构的说明。

- 补充（Opt 在 Agent 输出指令中）：
  - 现有写法：`the Opt result`、`why Opt did not run`、`offer the xirang-archive-change skill`（内部 skill 名）
  - 代表证据：`guidance/references/apply/output.md:14`「the Opt result or why Opt did not run」；`guidance/references/apply/output.md:16`「offer the `xirang-archive-change` skill for the actual Change name」
  - 问题：面向用户的总结使用内部角色缩写 Opt 与 skill 名。
  - 待决：候选「优化（Optimization）结果或未执行原因」「提供归档 Change 的入口」。

#### Q-23 ［实现外泄］identity / FQN（内部标识与派生名）

- 现有写法：`identity`（定义中为正式术语，xirang-definition.md:215；用户文案中作字段名）；`legacy identity`；`changeInstanceId`
- 代表证据：`src/core/quality/assignment-result.ts:22`「identity: { status: 'matches', changeInstanceId: context.changeInstanceId }」；`guidance/extensions/git/isolation-worktree.md:4`「initializes legacy identity where Exchange remains」
- 问题：`identity` 在定义中是正式术语，但对用户的字段名 `identity` 只包装一个值，名实不完全对应；“legacy identity”对执行 Agent 不可理解。
- 待决：用户文案中用 name / ID（需与定义命名统一）；是否保留 `identity` 字段名。

- 补充（FQN 与 identity 文案）：
  - 新增写法：`Element must use stable identity, not FQN: ${identity}`（FQN 为未解释的派生名）
  - 代表证据：`src/commands/arch/element-lookup.ts:41`「Element must use stable identity, not FQN: ${identity}」
  - 问题：FQN 为实现侧概念，用户无上下文；定义中无此术语。
  - 待决：替换为「Element 必须使用稳定 identity 引用，不能使用由层级派生的名称」（输入候选）。

- 补充（补充）：
  - 新增写法：`Check the identity and active Changes in this workspace.`；`Record entry not found: ${identity}`；`--entry <identity>`
  - 代表证据：`src/commands/show.ts:56`「'Check the identity and active Changes in this workspace.'」；`src/commands/record.ts:222`「`Record entry not found: ${identity}`」
  - 问题：identity 为内部标识概念，面向用户应为 name 或 ID。
  - 待决：候选 name（需与定义命名统一）。

#### Q-24 ［实现外泄］文档锚点 / 字段路径 / JS 调用写入 Agent 指令

- 现有写法：`xirang-propose#stage-handoff`（锚点）；`definition.validation`（字段路径）；`path.join(changeDir, '.git-isolation.json')`（JS 调用）
- 代表证据：`guidance/references/artifacts/design.md:20`「follow `xirang-propose#stage-handoff`」；`guidance/references/artifacts/semantic-delta.md:46`「Validate with the commands from `definition.validation`」；`guidance/extensions/git/isolation-branch.md:5`「Persist `path.join(changeDir, '.git-isolation.json')`」
- 问题：内部实现引用直接作为 Agent 操作指令。
- 待决：保留为可执行引用（需说明）还是改写为自然语言步骤。

#### Q-25 ［遗留］Proposal（字段关键字：改进目标引用）

- 现有写法：`Proposal: <improvement goal>`（tasks 引用字段）；`Proposal: Interactive validation progress`（同字段的实例）
- 代表证据：`artifacts/tasks.md:29`「`Proposal: <improvement goal>`」；`artifacts/tasks.md:70`「  - Proposal: Interactive validation progress」
- 问题：OpenSpec 中 proposal 指整个变更提案；此处只指改进目标引用，名实不符。
- 待决：字段改为 Change Plan 中的改进目标（输入候选：「Change Plan 中的改进目标：…」或「Improvement: …」）；与一-1 的文件名称一并决定。

- 补充（补充）：
  - 新增写法：`projectChangePlan(...['proposal.md'])` 与 JSON 键 `proposal`（`src/commands/show.ts:102`；`show.ts:62`）
  - 代表证据：`src/commands/show.ts:110`「'--- proposal.md ---'」；`src/commands/show.ts:102`「resultData({ ..., proposal })」
  - 问题：同一文件函数名叫 ChangePlan，用户可见文本与 JSON 键叫 proposal；定义中只有 Change Plan。
  - 待决：文本与 JSON 键改名（JSON 键为对外契约，需另定）。

- 补充（Proposal / Design 字段关键字）：
  - 新增写法：`const PLAN_FIELD = /^\s+-\s+(Proposal|Design):/`；`Expected a non-empty ${plan[1]} reference.`
  - 代表证据：`src/core/parsers/task-structure.ts:41`「const PLAN_FIELD = /^\s+-\s+(Proposal|Design):/」；`src/core/parsers/task-structure.ts:199`「Expected a non-empty ${plan[1]} reference.」
  - 问题：与 OpenSpec 时期产物名同形，用户易误解为整个 Change。
  - 待决：候选「Change Plan 引用：proposal.md / design.md」。

#### Q-26 ［遗留］architecture（作为通用词与配置键 / CLI 命名空间）

- 现有写法：`architecture`（通用“设计结构”用语）；`architecture.outline.definitionDepth`（配置键）；`xirang arch validate`（命名空间 arch）
- 代表证据：`configuration/edit.md:9`「updates `architecture.outline.definitionDepth`」；`explore/summary.md:11`「with applicable architecture, technology, testing and risks」；`build/promotion.md:14`「Run `xirang arch validate`」；`artifacts/tasks.md:8`「New observable behavior, architecture semantics」
- 问题：输入称 architecture 在定义层级第 1–78 行未出现（本段未另行核对）；通用语境与配置键、命令名并用。
- 待决：通用语境改为「结构设计」或「设计（architecture）」；配置键与 `arch` 命令名是否保留。

#### Q-27 ［实现外泄］projection / work surfaces（投影、工作面、视图）

- 现有写法：`projections`；`审阅投影`；`generated work surfaces`
- 代表证据：`guidance/references/model/context.md:5`「use the CLI projections below to load needed context」；`src/commands/delta.ts:9`「审阅投影返回的 Delta 源文件路径」；`explore/summary.md:13`「update formal model/generated work surfaces」
- 问题：同一词用于 CLI 输出视图、审阅视图与 Agent 工作面投影，未定义；定义层级称 Interaction Surfaces（输入称）。
- 待决：统一为「CLI 输出视图」或「Interaction Surfaces」；或区分并定义边界。

- 补充（补充）：
  - 新增写法：`an editor projection`（`--review`）
  - 代表证据：`src/commands/show.ts:28`「'--review is an editor projection and must be used together with --json.'」
  - 问题：与定义中 Agent 工作面投影含义不同；用户无法理解此选项用途。
  - 待决：候选「--review is for editor integration and requires --json.」

#### Q-28 ［遗留］capability / capabilities（OpenSpec 能力概念）

- 现有写法：`capabilities`（通用名词）；`capability`（Element kind 示例值）
- 代表证据：`guidance/references/model/decomposition.md:8`「Identify the current abstraction from domain concepts, capabilities, or user goals」；`guidance/references/records/write.md:50`「kind: capability」；`explore.md:56`「whether existing capabilities or a smaller change would suffice」
- 问题：capability 是 OpenSpec 主要概念词，息壤定义中无对应；作示例 kind 值与 Element Kind 不符，Agent 可能照抄。
- 待决：通用语境改为「业务功能 / 现有实现」（输入候选：「domain concepts, business functions, or user goals」「现有实现」「已有功能」）；示例值替换为项目现有 Element Kind。

#### Q-29 ［遗留］Diff（旧命令名，待核）

- 现有写法：`Diff command`（1 处）
- 代表证据：`guidance/references/propose/closing.md:17`「Do NOT generate a presentation artifact or run a separate Diff command」
- 问题：本分片其他位置只列 validate、status、record list、arch validate，Diff 未被引用，可能为旧命令残留（输入待核；本段未 grep 核对）。
- 待决：与 CLI 命令表核对；若无对应命令，删除该禁令或改写。

#### Q-30 ［实现外泄］normalized（内部规范化步骤）

- 现有写法：`normalized decomposition configuration`；`Show normalized project-level configuration`
- 代表证据：`guidance/references/model/decomposition.md:6`「only when the normalized `decomposition` configuration resolves to this file」；`src/commands/config.ts:95`「Show normalized project-level configuration」
- 问题：normalized 对应内部归一化步骤，用户与 Agent 无法理解其含义。
- 待决：候选「the effective `decomposition` setting」「Show the project configuration with defaults applied」。

- 补充（补充）：
  - 新增写法：`Show normalized project-level configuration`（`src/commands/config.ts:95`）
  - 问题：与 normalizeProjectConfig 内部步骤对应，用户无法理解。
  - 待决：候选「Show the project configuration with defaults applied」。

#### Q-31 ［实现外泄］运行机制用语（stdin、cwd、invocation、init、SKILL.md、dispatch、digest、snapshot、schemaVersion、占位符）

- 现有写法：`stdin`（write.md 2 处、common.md 1 处）；`cwd`；`one invocation`；`Candidate init`；`SKILL.md`；`dispatch`；`digest-confirmed`；`schemaVersion 4`；`<sourceRoot>`（驼峰占位符，与其他占位符风格不同）
- 代表证据：`guidance/references/records/write.md:63`「Create with the complete first content on stdin」；`guidance/references/records/compile.md:16`「never infer a target from cwd」；`guidance/references/propose/drafting.md:8`「do not optimize for completing one invocation without interaction」；`common.md:38`「…as a sibling directory of this skill: ../<skill-name>/SKILL.md.」
- 问题：shell 与运行机制词对 Agent 有操作含义，但在指令中生硬，占位符风格不统一。
- 待决：保留为运行规程（需说明）或改写（输入候选：「通过标准输入提供」「当前工作目录」「一次会话」）；`<sourceRoot>` 统一占位符风格。

- 补充（Pi 与内部参数名）：
  - 新增写法：`' Pi callers: run foreground and omit timeoutMs/maxRuntimeMs.'`
  - 代表证据：`src/core/shared/subagent-generation.ts:36`「' Pi callers: run foreground and omit timeoutMs/maxRuntimeMs.'」
  - 问题：timeoutMs、maxRuntimeMs 为内部参数名；Pi callers 为口语化主语。
  - 待决：候选「在 Pi 中以前台运行，省略超时参数」。

#### Q-32 ［实现外泄］formal（内部状态词）

- 现有写法：`Formal units`、`Installed Formal model`（change-sync）；`ref: 'formal'`（arch reader）
- 代表证据：`change-sync.ts:65`「Formal units do not reconstruct the Expected Semantic Model; verify the Delta and its Section boundaries.」；`src/commands/arch/reader.ts:42`「scope: { kind: 'model', ref: 'formal' }」
- 问题：Formal（正式态）为内部分层词；reconstruct 与 prepared target 为实现语；`formal` 作 ref 值进入 JSON 与人读输出。
- 待决：统一为用户侧词（如「已写入的 Semantic Model」）；`scope.ref` 改为对应路径或 `semantic-model`（输入候选）。

- 补充（补充）：
  - 新增写法：`Installed Formal model`（写入后校验失败文案）
  - 代表证据：`change-sync.ts:125`「Installed Formal model does not match the prepared target; verify the model paths and retry」
  - 问题：内部状态词进入用户文案；`prepared target` 为实现语。
  - 待决：同 二-18。

#### Q-33 ［实现外泄］hidden 命令说明含 internal use

- 现有写法：`(internal use)`（hidden 命令说明）
- 代表证据：`src/cli/index.ts:247`「Output completion data in machine-readable format (internal use)」
- 问题：仅直接调用时可见，但含 internal use 字样。
- 待决：保留或改为中性说明。

#### Q-34 ［实现外泄］内部诊断码直接输出（ROUNDTRIP、COMPLETION、rejected 错误码）

- 现有写法：`${rejected[0].code}`（人读 reason 中插入错误码）；`'and N more errors'`（与 diagnostics 混用）
- 代表证据：`src/commands/arch/plan-remove.ts:152`「Not all Semantic Delta operations were applied (${rejected[0].code}${... 'and N more errors'})」
- 问题：内部错误码直接拼入人读原因，统计词 errors 与同文件输出的 diagnostics 不一。
- 待决：是否展示错误码；统一计数词（errors 或 diagnostics）。

- 补充（补充）：
  - 新增写法：`COMPLETION_WARNING`（所有 installer 的第二参数，`bash-installer.ts:147`）；`CONTRACT_ROUNDTRIP_MISMATCH`（`change-compiler.ts:227`）
  - 问题：分类码是否进入用户可见输出，需核对 utils/output.ts（本分片未核）。
  - 待决：确认 diagnostic 是否输出分类码；保留或映射为显示名。

#### Q-35 ［实现外泄］匹配模式词（literal、exact、case-insensitive）

- 现有写法：`literal, case-insensitive`；`identity (exact)`；`literal search`
- 代表证据：`src/commands/arch/search.ts:152`「`${matching.mode}, case-${...}; fields: ${fields}`」；`src/commands/arch/search.ts:162`「No matches. This is a literal search: try other words or browse with xirang arch outline.」
- 问题：内部匹配模式枚举直接输出；空结果提示为英文，与同 CLI 其他输出语言不一。
- 待决：候选「按原文匹配（不区分大小写）；字段：…」；空结果提示统一语言。

#### Q-36 ［遗留］状态词汇不统一（done / ready / blocked 与 ok / failed / skipped、passed / not-run）

- 现有写法：`done / ready / blocked`（artifact 工作流状态，`getStatusLabel`）；`ok / failed / skipped`、`passed / not-run`（其他命令，输入引用）
- 代表证据：`src/commands/workflow/shared.ts:44`「export function getStatusLabel(status: 'done' | 'ready' | 'blocked'): string {」；`src/commands/workflow/shared.ts:45`「return getStatusColor(status)(status);」
- 问题：状态词来自 OpenSpec 时期的 artifact 工作流，与本分片其他命令词汇不属同一套。
- 待决：统一状态词表；或限定 done/ready/blocked 的使用范围。

#### Q-37 ［实现外泄］payload / patch（Record 输入的内部数据结构名）

- 现有写法：`payload`、`patch`（帮助文本中 `--from`）
- 代表证据：`src/commands/record.ts:230`「'Read complete payload; defaults to stdin'」；`src/commands/record.ts:256`「'Read patch; defaults to stdin'」
- 问题：DesignRecordPayload 与补丁的内部称呼，用户需理解这些词才能使用 `--from`。
- 待决：候选「Read the Record content」「Read the update content」（需另定）。

#### Q-38 ［实现外泄］文件系统 / 符号链接实现词（non-symlink、lstat、exclusively created）

- 现有写法：`non-symlink regular file`（用户错误文案）；`lstat`、`exclusively created temporary file`（Agent 指令）
- 代表证据：`src/commands/record.ts:37`「'Input must be a non-symlink regular file'」；`build/review.md:53`「Verify both directory chains with `lstat` before copying」；`build/review.md:55`「via an exclusively created temporary file in the verified destination directory and rename it into place」
- 问题：构造式复合词与系统调用名直接进入用户文案与 Agent 指令，属实现词。
- 待决：用户文案候选「Input must be a regular file, not a symbolic link.」；Agent 指令中系统调用细节是否保留。

#### Q-39 ［实现外泄］owner（阻塞项归属，值为内部阶段名 explore）

- 现有写法：`owner: typeof BLOCKER_OWNER`；`owner: BLOCKER_OWNER`（值 `'explore'`）
- 代表证据：`src/commands/record.ts:22`「owner: typeof BLOCKER_OWNER」；`src/commands/record.ts:147`「..., owner: BLOCKER_OWNER }」
- 问题：输出到 YAML 与 JSON 中，易被误读为责任人。
- 待决：说明阻塞项的修复阶段，或删除该字段。

#### Q-40 ［实现外泄］staging / installation / captured 路径（归档事务过程词）

- 现有写法：`Could not clean archive staging ${sourceRoot}`；`Archive installation failed`；`Original source retained at ${captured}`
- 代表证据：`archive.ts:181`「Could not clean archive staging ${sourceRoot}」；`archive.ts:176`「Archive installation failed and rollback was incomplete」；`archive.ts:163`「Original source retained at ${captured}」
- 问题：staging、installation 为内部事务术语；181 行把临时目录路径直接输出给用户，captured 同理。
- 待决：改为结果性描述（如「归档未完成，已回退」）；临时路径是否输出给用户。

#### Q-41 ［实现外泄］lookup / structure marker / Markdown block（解析写回过程词）

- 现有写法：`changed during lookup`；`before the next structure marker`；`Close any open Markdown block`
- 代表证据：`change-compiler.ts:230`「Writing the Contract for "${host}" would change its Section or Acceptance Case boundaries. Close any open Markdown block before the next structure marker.」；`archive.ts:224`「changed during lookup; verify and retry.」
- 问题：structure marker、lookup 为解析器内部概念，用户无法据此定位问题。
- 待决：候选「Element "${host}" would change its Section boundaries; close any unclosed Markdown code block and retry.」（示例，待定）。

#### Q-42 ［实现外泄］生成脚本注释中的 shell 实现词

- 现有写法：`_init_completion`、`COMP_WORDS`、`-n :` 选项注释
- 代表证据：`src/core/completions/generators/bash-generator.ts:40`「# Use _init_completion if available (from bash-completion package)」
- 问题：生成到用户磁盘的补全脚本含实现注释（生成物，低优先级）。
- 待决：生成物注释是否纳入用词规范。

#### Q-43 ［实现外泄］解析过程词（block、nesting、Markdown 结构）

- 现有写法：`Unexpected block under a task or field.`；`Unexpected nesting under a field.`；`Unexpected content outside a task list.`
- 代表证据：`src/core/parsers/task-structure.ts:127`「Unexpected block under a task or field.」；`src/core/parsers/task-structure.ts:208`「Unexpected nesting under a field.」
- 问题：block、nesting 为 AST / 解析术语，用户指代不清。
- 待决：候选「任务或字段下只允许列表项」。

#### Q-44 ［实现外泄］frontmatter（YAML 元数据头）

- 现有写法：`frontmatter`（无 YAML 前缀）；`YAML frontmatter`；`Missing YAML frontmatter`
- 代表证据：`src/core/templates/fragments/artifact-references.ts:13`「Invalid frontmatter in '${source.sourcePath}'」；`src/core/templates/guidance-source.ts:18`「Missing YAML frontmatter」；`src/core/templates/guidance-templates.ts:79`「Invalid frontmatter in '${source.sourcePath}': ${parsed.error.message}」
- 问题：三处同义错误中写法不一；对编写者是实现词。
- 待决：统一为「缺少或无效的 YAML 元数据头」（输入候选）或保留 frontmatter 并定义。

#### Q-45 ［实现外泄］占位符与 guidance 机制词（placeholder、cyclic）

- 现有写法：`Cyclic guidance placeholder '${name}'`；`Unknown guidance placeholder '${name}'`
- 代表证据：`src/core/templates/guidance-source.ts:34`「Cyclic guidance placeholder '${name}' in '${sourcePath}'」；`src/core/templates/guidance-source.ts:33`「Unknown guidance placeholder '${name}' in '${sourcePath}'」
- 问题：cyclic 为直译式技术词；guidance、placeholder 为内部机制词。
- 待决：候选「占位符 '${name}' 循环引用（位于 ${sourcePath}）」。

#### Q-46 ［实现外泄］直译式表达补充（cyclic、carrying、established、reconstruct）

- 现有写法：`carrying`、`established`、`reconstruct`、`Cyclic`（直译式英文）
- 代表证据：`src/commands/candidate.ts:87`「Use an explicit source directory carrying the four Semantic Model partitions」；`src/commands/artifact-workflow.ts:233`「Change created; Exchange ownership could not be established: ${message}」
- 问题：直译式表达影响可读性。
- 待决：统一改写为自然表述（见各词条候选）。

#### Q-47 ［遗留］slash command（OpenSpec 时期的交互形式）

- 现有写法：`skills and slash commands`（类型说明）
- 代表证据：`src/core/templates/types.ts:2`「Core template types for skills and slash commands.」
- 问题：OpenSpec 时期的 slash command 概念仍保留在对外类型说明中。
- 待决：删除或改为 skill（待定）。

#### Q-48 ［遗留］ADDED / MODIFIED / REMOVED（Delta 修改语与 `## ` 标题格式）

- 现有写法：`## ADDED/MODIFIED/REMOVED Sections`（标题格式）；`ADDED、MODIFIED 与 REMOVED`（定义中的修改语）
- 代表证据：`src/core/validation/constants.ts:15`「Element Contract entries use ## ADDED/MODIFIED/REMOVED Sections.」；`xirang-definition.md:199`「Semantic Delta 使用的修改语为 ADDED、MODIFIED 与 REMOVED。」
- 问题：修改语在定义中是现行术语；但 `## ` 标题格式源自 OpenSpec 的 `## ADDED Requirements` 语法，两者并存。
- 待决：确认 `## ADDED/MODIFIED/REMOVED` 标题是否为息壤正式格式（定义未规定标题形式）；若保留，在规范中定义；若改，需另定 delta 标题语法。


1. 一-1 proposal — 7 个分片 / 7 条
2. 二-5 内部 entity 枚举值插值 / unit / 第三方工具名与路径 — 6 个分片 / 8 条
3. 二-2 camelCase 内部键名出现在人读文本 — 5 个分片 / 5 条
4. 一-2 artifact — 4 个分片 / 5 条
5. 一-3 opsx / OPSX — 4 个分片 / 5 条
6. 二-13 identity / FQN — 4 个分片 / 4 条
7. 二-15 projection / work surfaces — 4 个分片 / 4 条
8. 二-6 Exchange / isolation record — 3 个分片 / 4 条
9. 二-17 运行机制用语 — 3 个分片 / 4 条
10. 一-4 spec / Specification / Specs — 3 个分片 / 3 条
11. 一-5 workflow — 3 个分片 / 3 条
12. 一-7 legacy — 3 个分片 / 3 条
13. 一-8 退役字段 / 标记名 — 3 个分片 / 3 条
14. 二-3 YAML / 解析器术语 — 3 个分片 / 3 条
15. 二-9 partition / unit — 3 个分片 / 3 条
16. 一-11 Proposal — 3 个分片 / 3 条
17. 二-20 内部诊断码直接输出 — 3 个分片 / 3 条
18. 二-1 manifest / publication / marker / writer / owner / receipt — 2 个分片 / 3 条
19. 二-7 Git 术语外泄 — 2 个分片 / 3 条
20. 一-13 capability / capabilities — 2 个分片 / 3 条
21. 二-18 formal — 2 个分片 / 3 条
22. 二-31 直译式表达补充 — 2 个分片 / 3 条
23. 一-6 schema — 2 个分片 / 2 条
24. 二-8 原始对象 / 数组经 JSON.stringify 拼入人读消息 — 2 个分片 / 2 条
25. 二-16 normalized — 2 个分片 / 2 条
26. 二-23 文件系统 / 符号链接实现词 — 2 个分片 / 2 条
27. 二-29 frontmatter — 2 个分片 / 2 条
28. 二-21 匹配模式词 — 1 个分片 / 2 条
29. 二-25 staging / installation / captured 路径 — 1 个分片 / 2 条
30. 一-9 explorationId / exploration identity — 1 个分片 / 1 条
31. 一-10 What Changes / **BREAKING** — 1 个分片 / 1 条
32. 二-4 skill generation — 1 个分片 / 1 条
33. 二-10 managed — 1 个分片 / 1 条
34. 二-11 错误文案中嵌入 Agent 指令 — 1 个分片 / 1 条
35. 二-12 Opt — 1 个分片 / 1 条
36. 二-14 文档锚点 / 字段路径 / JS 调用写入 Agent 指令 — 1 个分片 / 1 条
37. 一-12 architecture — 1 个分片 / 1 条
38. 一-14 Diff — 1 个分片 / 1 条
39. 二-19 hidden 命令说明含 internal use — 1 个分片 / 1 条
40. 一-15 状态词汇不统一 — 1 个分片 / 1 条
41. 二-22 payload / patch — 1 个分片 / 1 条
42. 二-24 owner — 1 个分片 / 1 条
43. 二-26 lookup / structure marker / Markdown block — 1 个分片 / 1 条
44. 二-27 生成脚本注释中的 shell 实现词 — 1 个分片 / 1 条
45. 二-28 解析过程词 — 1 个分片 / 1 条
46. 二-30 占位符与 guidance 机制词 — 1 个分片 / 1 条
47. 一-16 slash command — 1 个分片 / 1 条
48. 一-17 ADDED / MODIFIED / REMOVED — 1 个分片 / 1 条
