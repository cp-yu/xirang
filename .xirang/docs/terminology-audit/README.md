# 用词调研（2026-12）

本目录收录 2026-12-19 对项目用词所做的一次全面调研，包括两部分：

1. **Semantic Model 的用词**
2. **CLI 对外文本与 Agent 提示词的用词**

调研目标是把现有的矛盾和用词不当完整呈现出来，作为后续制定用词规范、统一措辞的依据。项目当时没有用词标准，所以本调研只呈现事实并列出待决事项，不裁定哪种写法正确。

## 目录结构

```text
terminology-audit/
├── README.md                          本文件：概览与索引
├── semantic-model-terminology.md      Semantic Model 用词问题清单（614 个词条）
├── cli-prompt-terminology.md          CLI 与提示词用词问题清单（432 个词条）
└── raw/                               中间结果
    ├── shards.md                      分片清单：分片 ID → 审查的文件、发现数、备注
    ├── reports/<分片ID>.md            44 份分片审查报告（原始发现，含证据）
    ├── topic-inputs/{model,cli}/      按主题分组后的发现（主题合并的输入）
    └── topic-merges/{model,cli}/      主题合并结果（含来源编号、剔除项、覆盖核对）
```

## 结论概览

两份清单反映出的共性问题：

1. **没有中英文用词策略。** Semantic Model 正文是中文，提示词是英文，CLI 以英文为主，另有约 18 处中文。三层文本之间没有固定的概念对照，同一概念各有译法或简称，例如：
   - Element Contract：契约 / 合约 / Contract / Specification
   - Change Closure：收束 / 收尾 / 结束
   - artifact / 制品
2. **术语没有唯一来源。** 模型文件、CLI 和提示词大量使用 `xirang-definition.md` 定义层级中没有的概念名，或者与层级名不一致。例如：
   - Formal / 正式模型；Expected Semantic Model 的 8 种以上写法
   - Section / Acceptance Case 对应定义层级的 Requirement / Scenario
   - Full Model / Model View；Opt；主 Agent；Experimenter
3. **一词多义。** 「模型」「交付」「目标」「身份」「投影」「工作区」「source」「Agent」等词各自承担多个含义。
4. **规范性措辞混用。** 模型中 SHALL 约 2370 处，同时有须、应、不得、必须、MUST 等写法，没有强度定义；提示词中 MUST、SHALL、must 等也是混用。
5. **格式不统一。** 大小写、引号、标点、Section 标题语言、错误消息模板、错误码和枚举的命名都有多种写法。
6. **遗留与暴露。** OpenSpec 时期的旧词仍在使用，如 proposal、capability、spec、`OPSX` 前缀；内部实现细节（路径、Node API、Git 内部概念、camelCase 键名）进入了模型语义或用户可见的文本。

## 待决事项索引

制定规范时建议先定策略，再定术语，最后统一格式。详细说明见两份清单的第 3 节。

| 编号 | 事项 | 所在文档 |
|---|---|---|
| P1 / R2 | 中英文策略；三层共用的概念对照表 | Model §3.1、CLI §3.1 |
| P2 | 术语唯一来源：以定义层级为准，补入或移除已在使用的概念 | Model §3.1 |
| P3 / R7 | 规范性措辞体系与强度定义（模型与提示词是否共用） | Model §3.1、CLI §3.1 |
| P4 | 简称规则（Delta、Plan、Contract、Exchange、OPT、Build） | Model §3.1 |
| P5 | 一词多义的拆分 | Model §3.1 |
| P6 / R9 | OpenSpec 遗留词处理 | Model §3.1、CLI §3.1 |
| P7 / R10 | 实现细节暴露的边界 | Model §3.1、CLI §3.1 |
| P8 | 模型格式规范（Section 标题、title、链接文本、引号、命令写法） | Model §3.1 |
| R1 | CLI 输出语言 | CLI §3.1 |
| R3 / R4 | 大小写规则；引用格式 | CLI §3.1 |
| R5 | 错误消息模板 | CLI §3.1 |
| R6 | 对外命名规范（字段、枚举、错误码、状态词） | CLI §3.1 |
| R8 | 提示词元词汇与 skill 引用格式 | CLI §3.1 |

两份清单的 §3.2 各有一张核心术语表，列出影响面最大的概念及其现有写法。

## 清单索引

### Semantic Model（[semantic-model-terminology.md](semantic-model-terminology.md)）

| 组 | 主题 | 词条数 | 主题合并文件（`raw/topic-merges/model/`） |
|---|---|---|---|
| A | 模型结构概念 | 33 | `A_model_structure.md` |
| B | Change 与推进过程 | 50 | `B_change_process.md` |
| C | 参与者、质量与协作 | 39 | `C_participants_quality.md` |
| D | 通用词汇的同义多名 | 211 | `E1a_general_synonyms.md`、`E1b_…`、`E1c_…` |
| E | 规范性措辞 | 23 | `D1_normative.md` |
| F | 句式与格式模式 | 32 | `D2_patterns.md` |
| G | 格式与写法不一致 | 62 | `D3_format.md` |
| H | 生硬翻译与口语化 | 61 | `E2_translation_colloquial.md` |
| I | 含糊、指代不清与中英夹杂 | 80 | `E3_vague_mixed.md` |
| J | 遗留旧词与实现细节外泄 | 23 | `F_legacy_impl.md` |

### CLI 与提示词（[cli-prompt-terminology.md](cli-prompt-terminology.md)）

| 组 | 主题 | 词条数 | 主题合并文件（`raw/topic-merges/cli/`） |
|---|---|---|---|
| K | CLI 对外文本中的概念叫法 | 51 | `U1s_cli_conflicts.md` |
| L | 提示词中的概念用词 | 98 | `U1g_prompt_terms.md` |
| M | CLI 输出格式 | 90 | `U2_output_format.md` |
| N | CLI 用词不当 | 89 | `U1t_cli_wording.md` |
| O | 提示词风格 | 18 | `U3_prompt_style.md` |
| P | 字段、枚举、命令与选项命名 | 38 | `U4_fields_options.md` |
| Q | 遗留旧词与实现细节外泄 | 48 | `U5_legacy_impl.md` |

注意：清单中的组字母（A–Q）是成稿时重新编排的，与中间文件名的前缀（A–F、U1–U5）不是一一对应，请以上表为准。

### 分片报告

[raw/shards.md](raw/shards.md) 列出每个分片审查的文件、发现数，以及执行中出现的异常（续跑、超时、半成品）。

### 后续对照

- [change-checks-crosscheck.md](change-checks-crosscheck.md)：把 `change-checks`（Change 检查用词收敛为 Verification / Validation / Review、`validate` 改名为 `check`）与本调研对照，列出 5 个需要再讨论的冲突点。

## 追溯方法

从清单中的一个词条追到原始发现：

1. **词条 → 主题合并文件。** 按上面的索引表，由组字母找到合并文件，再用词条标题检索。
   - 清单中的编号是重新编排的，标题后缀“补充”的词条已并入父词条，所以清单编号与合并文件中的序号可能不同。
   - 合并文件中每个词条都有 `来源：[E01#40] …` 一行。
2. **来源编号 → 分组输入。** 来源编号的格式是 `[分片ID#序号]`。序号是分组时给的编号，不是在分片报告中的序号。
   - 在 `raw/topic-inputs/` 下的同名文件中检索 `[E01#40]`，即可看到这条发现的标题、类型、证据和说明。
   - 已核对：合并文件中的 3062 个来源编号都能在对应输入中找到，恰好覆盖全部发现。
   - 证据最多保留 4 条，说明截断为 300 字。
3. **分组输入 → 分片报告。** 用发现标题在 `raw/reports/<分片ID>.md` 中检索，可以看到完整证据和上下文。
4. **分片报告 → 源文件。** 按证据中的 `路径:行号` 和原文引述定位。行号对应调研当天的文件版本，文件改动后请以引述文字检索。

每个主题合并文件末尾都有“剔除项”（被判定为误报或非用词问题的发现及理由）和“覆盖核对”（输入条数、归入条数、剔除条数）。

## 方法与过程

| 阶段 | 内容 | 规模 |
|---|---|---|
| 1. 分片审查 | 按约 45KB（源码约 80KB）切分文件，由子代理逐片审查，产出带证据的发现 | 44 份报告，3062 条发现（Model 2201、CLI 与提示词 861） |
| 2. 解析分组 | 用脚本解析报告，按关键词规则把发现分到各主题组 | Model 12 组、CLI 7 组 |
| 3. 主题合并 | 由子代理把各组发现合并为词条，要求每条发现必须归入某个词条或写明剔除理由 | 1046 个词条，剔除 30 条 |
| 4. 成稿 | 组装清单，撰写概览与待决事项，抽查证据 | 抽查 16 条证据全部与原文一致 |

- 审查和合并全部使用 `kfc-claude/claude-haiku-5-5`。
- 执行过程中遇到的问题：
  - 首轮 24 个任务并发时，接口大面积返回 504，之后降为 4 个并发。
  - 子代理一次写出整份报告超过输出上限，改为边审边分块写入。
  - 合并阶段在思考上耗尽输出上限，改为分段处理。

审查范围：

- **Semantic Model**：`.xirang/model/` 全部 172 个文件，以及仓库根目录的 `xirang-definition.md`、`xirang-contract.md`、`AGENTS.md`。
- **CLI 与提示词**：`src/` 全部 198 个 TypeScript 文件中的对外文本、`guidance/` 全部 55 个文件，以及 `definitions/change-artifacts.yaml`。
- **不在范围内**：`.xirang/changes/archive/`、安装到 `.xirang/references/` 和 `.pi/` 的投影副本、`docs/`、测试代码。

## 局限

- 发现由较小的模型产出。个别发现可能是误报或分类不准，使用前请对照原文确认。
- 主题分组按关键词规则进行，个别发现可能被分到不太贴切的组。跨组的少量重复没有合并。
- “现有写法”后的数字是审查发现中引用该写法的行数，只表示量级。需要精确计数时，请对源文件重新 grep。
- 少数分片有执行异常（见 `raw/shards.md` 备注）：C10 的术语表为空，S05 超时但报告已完整，M00 是第一轮的半成品。

## 后续 TODO

以下是本调研可以支撑的后续工作，按依赖顺序排列。每项完成后在此勾选，并注明结果所在的位置（文档或 Change 名）。

**术语与约定（先定规则）**

- [ ] **T1 术语表（中英对照 + 项目术语）**：[`docs/glossary.md`](../../../docs/glossary.md)，作为项目术语的唯一来源，并取代 `docs/concepts.md` 末尾的旧 Glossary。依据：两份清单的 §3.2 核心术语表，以及 Model P1、P2、P4、P5 和 CLI R2。需要为 change-checks 的结论预留位置。（第一版已完成：5 节全部确定，Acceptance Case 改名见 T6a；待 T4、T12 接入）
- [x] **T2 change-checks 的 5 个冲突点**：在另一个会话中讨论，见 [change-checks-crosscheck.md](change-checks-crosscheck.md)。结论需要同步到 T1。现状见该文件“当前状态”：第 1、3、4 点已解决，第 2、5 点部分解决（剩余 validate 残留、`Verify:` 行）。（已完成：change-checks 已于 2026-12-19 交付归档（`changes/archive/2026-12-19-change-verification-and-validation/`）。第 1、3、4 点已解决；第 5 点 `Verify:` 行保留，change-checks 仅适配了样例中的命令；第 2 点按 `change-terminology-scope` 只处理了与 V&V 直接相关的部分，其余 validate / validation 残留在 CLI 文本中的归入 T16，在提示词中的归入 T17，在模型正文中的归入 T10，需逐处区分 zod 校验等合法用法。）
- [x] **T3 写作约定**：建议与 T1 放在一起，涵盖：（已完成：一般约定写入 `.xirang/config.yaml` 的 context，CLI 约定见 `docs/cli-conventions.md`；存量修订见 T15、T16、T17、T10。）
  - 规范性措辞体系（Model P3，CLI R7）：Contract 部分转入 T15；提示词强度词（R7）仍在 T3 讨论
  - 模型格式（P8）
  - CLI 文案与对外命名（R1、R3–R6）
  - 提示词风格与元词汇（R7、R8）
  - **已定（待全部讨论完后写入 `.xirang/config.yaml` 的 context；内容过长时改为单独文件并由 context 指向）**：
    - 写作约定只管息壤项目自身的写作；一般约定写入 context，CLI 约定单独成文件 `docs/cli-conventions.md`，由 context 指向；产品写作规则（元素 `authoring-conventions`、`guidance/references/model/authoring.md`）是息壤指导用户项目的内容，不在此处。
    - 语言：模型正文中文，`guidance/` 提示词英文，CLI 帮助、消息、诊断全部英文，`docs/` 用户文档英文，标识符与结构 token 英文。
    - Contract 规范措辞转入 T15。
    - CLI 文本与对外命名（R1、R3–R6）已写入 `docs/cli-conventions.md`，存量修订见 T16。
    - 提示词元词汇（R8）以术语表为准，存量统一见 T17，不另写规则。
    - 提示词不用大写强调：MUST / MUST NOT / SHALL / Do NOT 改为普通大小写的 must / must not / do not 或祈使句（现有 31 处，随 T10 修订）。
    - 中英混排（模型中文正文）：中英之间加空格（现有 8 处未加）；中文句中英文专名用单数原形，专名本身为复数的除外（Participants、Internal Agents 等）；中文句中只保留专名、标识符与结构 token，其余英文普通词译成中文（G-22、E-16、H 组）。
    - Section 标题：不另定规则，按 `proseLanguage` 自然书写（中文为主，必要时可含英文）；仅产品固定要求的名称保持原样（Section 名中只有 `Key Acceptance Cases`，将随 T6a 改为 `Key Examples`）。现有英文标题（含旧模板 Scope and Non-goals / Business Logic / Edge Cases and Exception Handling）不专门迁移，修改相关 Element 时顺手处理。
    - 模型格式只定一条：正文中的 CLI 命令写完整形式并加反引号，如 `xirang arch query`。frontmatter `title`、链接文本、引号、全角 / 半角标点不定规则。
- [x] **T4 让 Agent 遵循 T1 和 T3**：在 `.xirang/config.yaml` 的 context 或根目录 `AGENTS.md` 中指向术语表和写作约定。（已完成：context 中指向 `docs/glossary.md` 与 `docs/cli-conventions.md`。）

**按概念组收敛（每组一个 Change）**

- [x] **T5 模型三态命名**：Formal / Candidate / Expected。涉及 Model A-1、A-2、B-4，CLI K-7、K-24、P-5，包括 `formal` 枚举值、`formalFingerprint` 等协议字段。（已定，并入 T16 一同实施、直接破坏兼容：状态取值 `formal` → `current`，与 `expected`、`candidate` 构成三态；`formal-only` → `current-only`，`formal-model-invalid` → `current-model-invalid`；字段 `formalFingerprint` → `semanticModelFingerprint`（与 Decision Record frontmatter 同名字段对齐）；CLI 文案对比时写 current Semantic Model，不致歧义时写 Semantic Model；内部变量名（`formalRoot`、`formalDiagnostics` 等）同一 Change 内一并改名。）（已完成：Change `cli-naming-unification`，归档于 2026-12-20；命令名与选项名未改，留待以后处理。）
- [ ] **T6 定义层级与模型对齐术语表**：术语表已决定以 Section / Example 取代 Requirement / Scenario、以 Archive 取代 Change Closure、以 operation 取代“修改语”、identity 中文称“标识”。需要修订 `xirang-definition.md` 及相关模型元素（如 `change-closure`），清单见 `docs/glossary.md` 末尾的“与现有文本的差异”。涉及 Model A-4、A-6、B-3、B-6，CLI K-2、P-2、L-18。
- [x] **T6a Acceptance Case → Example 改名**：单独的 Change，change-checks 已合入，可以开始。范围：模型语法 `#### Acceptance Case:` → `#### Example:`（83 个文件、798 处），`Key Acceptance Cases` → `Key Examples`；解析器、序列化、校验、语义 diff；JSON `acceptanceCases`、diff 类型 `acceptance-case`、元素 identity `acceptance-case`；`guidance/` 写作指导。需要决定用户项目的兼容方式（过渡期新旧语法并存，或一次性迁移），并把 `#### Example:` 的识别限定在 `Key Examples` 中。建议与 T15 合并为同一个 Change。（已完成：与 T15 合并为 Change `contract-syntax-simplification`，2026-12-19 归档。实际方案与此处原设想不同：示例不设 `#### Example:` 语法，作为 `Key Examples` 中按情境命名的四级标题普通正文，解析器不识别；一次性切换，不设过渡期。）
- [ ] **T7 一词多义的拆分**：「模型」「交付」「目标」「身份」「投影」「工作区」「source」「Agent」。涉及 Model P5 及 A-9、B-12、B-14、C-6、C-22。命名在 T1 中确定，正文修订按组进行。（已定：交付、目标、模型、身份、工作区已在术语表处理；投影各用法同义，不拆分，术语表第 5 节补“投影（projection）”定义；source 由上下文区分，不处理。正文存量随 T10。）
- [ ] **T8 OpenSpec 遗留词**：涉及 Model J-1 至 J-12，CLI Q 组中标“遗留”的词条。（逐项结论：`schema: semantic-model` 配置字段保留；`proposal.md` / `design.md` / `tasks.md` 文件名保留，术语表已登记为 Change Plan 的组成文件；workflow 只作普通词表示阶段内部的执行流程（中文“工作流程”），不指代阶段、skill 或 Change 生命周期，已写入术语表第 5 节，存量随 T10。）
  - 无需讨论、可先用 Snack 处理的：PowerShell 补全函数的 `OPSX` 前缀（M-73）、`What Changes` / `**BREAKING**`（Q-10）。
  - 需要讨论的：capability 与 `-specification` Kind、`proposal.md` / `design.md` / `tasks.md`、`## Specification`、spec、workflow / schema。
- [ ] **T9 实现细节暴露的边界**：涉及 Model P7、J-13 至 J-23，CLI R10、Q 组中标“实现外泄”的词条。（已定：不新增项目规则，沿用产品指导 `authoring.md` 现有标准——对外接口（命令、选项、输出字段、持久化文件路径与格式、配置键、错误码、Git 层面行为）可写入负责它的 Element，内部实现（函数 / 类名、平台 API、内部数据结构）不写入模型；补充“抽象层级”规则写入 `authoring.md`，见 T15。现有模型的违例源于该标准新近加入、旧内容未随之更新，随 T10 修订：内部实现词删除或改写为概念，散落在上层或无关 Element 中的具体接口值改为概念名或 Element 链接。提示词与 CLI 文本（R10）同理。）

**正文修订与收尾**

- [ ] **T10 按 T1 和 T3 修订正文**：以两份清单的词条为工作清单，每个词条按“现有写法”用 grep 全量检索后修改。规范性措辞和格式改动面大，宜在活动 Change 较少时集中处理。
- [ ] **T11 逐条修订用词不当**：生硬翻译、口语化、含糊、指代不清。涉及 Model H、I 组，CLI N 组。
- [x] **T12 清理 `docs/` 中的陈旧内容**：直接删除与现状不符的内容，包括 `concepts.md` 的旧 Glossary（由 T1 取代）。（已完成：删除 `issue-snack-spec-inference-inaccuracy.md`、`xirang-pbt-guarantees.md`；`concepts.md` 删除 OpenSpec 时期的 Philosophy 与 Progressive Rigor、修正 Delta 示例、旧 Glossary 改为链接；更正 `docLanguage`、setup 产物、技能清单缺 `xirang-common`、退出码 2、Architecture and Specs 等过时内容。用词层面的 Formal、sync 等留给 T10。）
- [x] **T15 取消 Section 必须含 SHALL / MUST 的校验，重定 Contract 规范措辞**：作为一个 Change 完成，建议与 T6a 合并。已决定取消该校验：它来自 OpenSpec 时期（2025-08 `cb0d6f318`），Contract 按定义即规范性语义，无须关键词激活；现有模型中 83 个 Key Acceptance Cases 导语是为过校验而写的套话（如“以下场景 SHALL 按实际输入、操作与可观察结果验收。”），805 个 Section 中 462 个恰含一个 SHALL。放宽对用户现有模型兼容。Change 中待讨论：（已完成：见 T6a 同一 Change；`SECTION_NO_PROSE` 改为 `SECTION_EMPTY`，只含空白或 HTML 注释的 Section 报错；容器标题改为 `## Contract`；存量 SHALL 与套话导语保留，随 T10 修订。）
  - 校验移除范围：`section-text.ts:73` `containsShallOrMust`、`validator.ts:101` `SECTION_NO_NORMATIVE_KEYWORD`、`change-compiler.ts:252`、`SECTION_PROSE_EXAMPLE` 与 `SECTION_NO_SHALL` 消息；退役诊断码对 JSON 消费者的影响。
  - `SECTION_NO_PROSE`（Section 正文不能为空）是否保留；Key Examples Section 只有示例、没有导语时是否豁免（与 T6a 联动）。
  - Contract 如何表达强度：默认陈述句即具规范效力；可选、禁止、建议是否保留 RFC 2119 关键词（MAY / SHALL NOT 等）或改用中文词；产品指导（面向用户项目）与息壤自身模型正文（写入 `.xirang/config.yaml` 写作约定）分别如何规定。原 T3 Q3 的数据：SHALL 2370、应 363、须 251、不得 143、必须 58、MUST 57、SHALL 不 48、禁止 17；“应”有必须 / 建议 / 应用三种读法。
  - 产品指导与文档同步：`guidance/references/model/authoring.md:74`、元素 `authoring-conventions`（“紧跟 SHALL 或 MUST 语句”）、相关 reference、`docs/concepts.md` 的 RFC 2119 说明与示例、`docs/getting-started.md`。
  - 息壤自身模型的存量处理：只删除套话导语，还是连同 SHALL 全量改写（后者属 T10）；用户项目的现有模型不受影响、不迁移。
  - **Contract 容器标题 `## Specification` → `## Contract`（已决定）**：Contract 来自 2026-07-22 `unify-opsx-semantic-model` 的 Typed Element Contracts，原为 Element Kind 声明的承担内容、Spec 为承载文件；两层合并后标题未改。与 SDD 的 spec（按功能 / 变更的需求文档）相比，Contract（Element 对外承担的义务与保证）更贴合按 Element、长期有效、逐层细化的规范，保留 Contract 并改标题。按 `framework-identity` 的无兼容层合同直接切换：解析器只认 `## Contract`，遇到 `## Specification` 报明确诊断（如 “use `## Contract`”）；不做双读、不提供迁移脚本，本仓库与用户项目均由 Agent 按诊断全局替换该标题行；发布说明标注破坏性变更。Change 中需确认 `changes/archive/` 下的旧文件是否仍被解析（View、diff 等）。
  - **`authoring.md` 补充“抽象层级”规则（已决定，T9）**：命令、路径、字段名等具体接口细节只写在负责该接口的 Element 中；其他 Element 提到时写概念名，必要时用 Element 链接指向负责者，不重复具体值。判断依据是“谁负责”而非层级高低（如 `framework-identity` 负责 `xirang` 与 `.xirang` 名称）；Example 可用具体值；`design.md`、`tasks.md` 不受约束。依据：本层用概念写完整承诺，不把子层细节上提（补足现有 `authoring.md:50-52` 的本层完整性与子层细化）；接口改动只影响负责者；上层易读；Element 链接使 `xirang arch impact` 能追踪依赖。实例：`.quality.json` 现出现在 7 个 Element，负责者仅 `quality-writeback`、`quality-cli-gate`；`xirang-definition.md:297,347` 在定义层级写出具体路径。
  - 测试：校验相关测试与提示词中涉及该规则的断言。
- [x] **T16 CLI 文本与对外命名统一**：作为一个 Change 完成，允许直接破坏兼容（这些名称没有固定的外部消费者）。规则见 [`docs/cli-conventions.md`](../../../docs/cli-conventions.md)（语言、大小写、字面值引用、错误消息、对外命名）。范围：现有约 18 条中文 CLI 文本改为英文（`delta.ts`、`expected-model-writeback.ts`、`view.ts:638`、`update.ts:67`）；全部帮助、消息、诊断按规则修订；JSON 键、枚举值、诊断级别（`level` / `severity`、`ERROR` / `error`）与错误码（如 `CONFIG_VALUE_INVALID` / `INVALID_CONFIG`、`RECORD_WRITE_BUSY` / `QUALITY_RECORD_LOCKED`）按规则改名；可一并处理 `OPSX` 补全函数前缀（M-73、T8）。工作清单：CLI 清单 K、M、N、P 组。需同步 `docs/cli.md` 与依赖这些名称的提示词和测试。并入 T5 的模型三态标识符改名。（已完成：Change `cli-naming-unification`，归档于 2026-12-20；命令名与选项名未改，留待以后处理。）
- [ ] **T17 提示词元词汇统一**：作为一个 Change 完成（R8，O-6、O-14、L-12、M-81）。按术语表第 4 节统一指代息壤工作指导的词：统称 guidance，单个文件 skill / reference；instruction、template 只指 CLI 投影的 instructions 与 templates；guide、method、knowledge file、guidance file 不再用于指代工作指导。引用 skill 统一为反引号加 skill 名（如 `xirang-propose`），取代 `[[skill:…]]`、裸名与 `../<skill-name>/SKILL.md` 路径写法。起点计数（`grep -i`，`guidance/` / `src/`）：guide 13 / 25，instruction(s) 6 / 75，template(s) 12 / 287，method(s) 15 / 4，knowledge file 0 / 3，guidance file 1 / 4，`[[skill:` 1 / 0，`SKILL.md` 2 / 7。注意 `src/` 计数含代码标识符，且不少是合法用法：commit guide（`git.commitGuide`）、verification method、decomposition method（`decomposition` 配置）、“Choose the method yourself”（工程方法，change-checks 有意采用），只替换指代工作指导的用法，需逐处判断，不能盲目全局替换。
- [ ] **T18 息壤自身 Metamodel 的 Kind 整理**：作为一个 Change 讨论并完成（可与 T6 合并）。现状：`element` 90、`capability-specification` 41、`browser-specification` 9、`perspective` 6、`project` 1。待讨论：`-specification` 后缀（OpenSpec 叫法，描述文档形式而非 Element 是什么）是否去掉、`capability-specification` 是否改名为 `capability`；`browser-specification` 与前者仅领域不同（9 个实例均在 `web` 下，层级已表达），是否合并；两个 Kind 仍带已退役的 `contractFormat: business-specification`，`browser-specification` 定义仍要求已不再规定的 “4+N 形式”，需删除。改动涉及 Kind 文件与约 50 个 Element 的 `kind` 字段。（`cli-naming-unification` 已删除 `browser-specification`，现只剩 `capability-specification` 一个带后缀的 Kind。）
- [ ] **T13 复查**：完成 T10、T11 后，用同样的分片和审查要求重新审查一次，对比发现数量和类型。
- [ ] **T14 调研退役**：T13 完成后，本目录只保留 `README.md` 作为历史记录，删除 `raw/` 和两份清单（或另行归档）。
