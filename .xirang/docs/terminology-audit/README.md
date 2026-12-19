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
- [ ] **T2 change-checks 的 5 个冲突点**：在另一个会话中讨论，见 [change-checks-crosscheck.md](change-checks-crosscheck.md)。结论需要同步到 T1。现状见该文件“当前状态”：第 1、3、4 点已解决，第 2、5 点部分解决（剩余 validate 残留、`Verify:` 行）。
- [ ] **T3 写作约定**：建议与 T1 放在一起，涵盖：
  - 规范性措辞体系（Model P3，CLI R7）
  - 模型格式（P8）
  - CLI 文案与对外命名（R1、R3–R6）
  - 提示词风格与元词汇（R7、R8）
- [ ] **T4 让 Agent 遵循 T1 和 T3**：在 `.xirang/config.yaml` 的 context 或根目录 `AGENTS.md` 中指向术语表和写作约定。（已完成 T1 部分：根目录 `AGENTS.md` 新增“术语”一节指向术语表；T3 完成后在同处补充。）

**按概念组收敛（每组一个 Change）**

- [ ] **T5 模型三态命名**：Formal / Candidate / Expected。涉及 Model A-1、A-2、B-4，CLI K-7、K-24、P-5，包括 `formal` 枚举值、`formalFingerprint` 等协议字段。
- [ ] **T6 定义层级与模型对齐术语表**：术语表已决定以 Section / Example 取代 Requirement / Scenario、以 Archive 取代 Change Closure、以 operation 取代“修改语”、identity 中文称“标识”。需要修订 `xirang-definition.md` 及相关模型元素（如 `change-closure`），清单见 `docs/glossary.md` 末尾的“与现有文本的差异”。涉及 Model A-4、A-6、B-3、B-6，CLI K-2、P-2、L-18。
- [ ] **T6a Acceptance Case → Example 改名**：单独的 Change，排在 change-checks 之后。范围：模型语法 `#### Acceptance Case:` → `#### Example:`（83 个文件、798 处），`Key Acceptance Cases` → `Key Examples`；解析器、序列化、校验、语义 diff；JSON `acceptanceCases`、diff 类型 `acceptance-case`、元素 identity `acceptance-case`；`guidance/` 写作指导。需要决定用户项目的兼容方式（过渡期新旧语法并存，或一次性迁移），并把 `#### Example:` 的识别限定在 `Key Examples` 中。
- [ ] **T7 一词多义的拆分**：「模型」「交付」「目标」「身份」「投影」「工作区」「source」「Agent」。涉及 Model P5 及 A-9、B-12、B-14、C-6、C-22。命名在 T1 中确定，正文修订按组进行。
- [ ] **T8 OpenSpec 遗留词**：涉及 Model J-1 至 J-12，CLI Q 组中标“遗留”的词条。
  - 无需讨论、可先用 Snack 处理的：PowerShell 补全函数的 `OPSX` 前缀（M-73）、`What Changes` / `**BREAKING**`（Q-10）。
  - 需要讨论的：capability 与 `-specification` Kind、`proposal.md` / `design.md` / `tasks.md`、`## Specification`、spec、workflow / schema。
- [ ] **T9 实现细节暴露的边界**：涉及 Model P7、J-13 至 J-23，CLI R10、Q 组中标“实现外泄”的词条。

**正文修订与收尾**

- [ ] **T10 按 T1 和 T3 修订正文**：以两份清单的词条为工作清单，每个词条按“现有写法”用 grep 全量检索后修改。规范性措辞和格式改动面大，宜在活动 Change 较少时集中处理。
- [ ] **T11 逐条修订用词不当**：生硬翻译、口语化、含糊、指代不清。涉及 Model H、I 组，CLI N 组。
- [x] **T12 清理 `docs/` 中的陈旧内容**：直接删除与现状不符的内容，包括 `concepts.md` 的旧 Glossary（由 T1 取代）。（已完成：删除 `issue-snack-spec-inference-inaccuracy.md`、`xirang-pbt-guarantees.md`；`concepts.md` 删除 OpenSpec 时期的 Philosophy 与 Progressive Rigor、修正 Delta 示例、旧 Glossary 改为链接；更正 `docLanguage`、setup 产物、技能清单缺 `xirang-common`、退出码 2、Architecture and Specs 等过时内容。用词层面的 Formal、sync 等留给 T10。）
- [ ] **T13 复查**：完成 T10、T11 后，用同样的分片和审查要求重新审查一次，对比发现数量和类型。
- [ ] **T14 调研退役**：T13 完成后，本目录只保留 `README.md` 作为历史记录，删除 `raw/` 和两份清单（或另行归档）。
