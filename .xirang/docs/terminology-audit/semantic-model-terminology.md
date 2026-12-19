# Semantic Model 用词问题清单

本文记录 Semantic Model 现有用词中的矛盾和不当之处。它是后续制定用词规范、统一模型措辞的依据。

项目目前**没有用词标准**。本文只呈现现状、矛盾和需要决定的选择，不认定哪种写法正确。各词条中的“待决”是需要人来决定的事项；附带的候选只是参考，不是结论。

## 1. 范围与方法

**审查范围**

- `.xirang/model/` 全部文件，共 172 个：elements 148 个，metamodel 14 个，relationships 9 个，views 1 个。
- 仓库根目录的 `xirang-definition.md`、`xirang-contract.md`、`AGENTS.md`。
- 不含：`.xirang/changes/archive/`，以及 `.xirang/references/`、`.pi/` 等投影副本。

**方法**

1. 把上述文件切成 28 个分片，每片约 45KB，由子代理逐片审查。审查时以 `xirang-definition.md` 的概念层级作为识别概念名的参照，但不把它当作判断对错的标准。每条发现都附 `路径:行号` 和原文引述。
2. 共得到 2201 条原始发现。按主题分成 10 组，逐组合并成 614 个词条。合并时剔除了 18 条误报或非用词问题；其余发现都已归入某个词条。
3. 跨组的少量重复没有再次合并，D 组段与段之间也可能有重复（标题带“补充”字样的词条就是对前文的补充）。
4. 中间结果都保存在 `raw/` 下：分片报告、主题分组输入、主题合并结果。本文删去了词条的来源编号，需要追溯到原始发现时，请按 [README](README.md) 中的“追溯方法”查找。

**阅读约定**

- 证据路径中的裸文件名（如 `authoring-conventions.md:26`）指 `.xirang/model/elements/` 下的文件。`xirang-definition.md`、`xirang-contract.md`、`AGENTS.md` 在仓库根目录。
- “现有写法”中写法后括号里的数字，是审查发现里引用该写法的行数，只表示量级，不是源文件中的精确出现次数。
- “定义层级”指 `xirang-definition.md` 开头的 Definition Hierarchy。
- 行号对应审查时（2026-12-19）的文件版本，文件改动后可能偏移，请以原文引述为准重新定位。

## 2. 主要问题概览

以下是从全部词条中归纳出的系统性问题，括号内为代表词条。

1. **缺少中英文用词策略。** 概念名多数保留英文（Element、Contract、Change、Review），但英文专名的中文译法各自为政。
   - 例如：契约 / 合约 / 合同（A-3）；验收案例 / 验收场景 / 用例（A-4）；收束 / 收尾 / 结束（B-3）；封存 / 归档（B-6）。
   - 大量英文单词、复数形式和短语未经定义就直接进入中文句子（C-4、I-22）。
2. **定义层级与元素文件脱节。** 元素文件大量使用定义层级里没有的概念名，或者与层级名不一致：
   - Formal / 正式模型（A-2）；Expected Semantic Model 有 8 种以上写法（A-1）；Semantic Browser / Browser / Web（A-5）。
   - 定义层级的 Requirement / Scenario，在 Contract 中实际写成 Section / Acceptance Case（A-6）。
   - Project Root / Project Definition（A-7）；Experimenter 未列入 Internal Agents（C-12）；“主 Agent”“Stage / Activity”没有定义。
3. **一词多义。** 同一个词在不同上下文中指不同对象：
   - 「模型」：Semantic Model / LLM 模型 / `model/` 目录（A-9）；Contract（A-13）；「交付」（B-14）；「目标」（B-12）。
   - 「身份」：identity 与 Agent 角色（C-6、C-13）；Agent：工具 / 角色 / 会话（C-22）。
   - 「投影」「工作区」「source」「检出」（D 组多条）。
4. **规范性措辞混用。** 正文中 SHALL 约 2370 处，同时有须 251、应 363、不得 143、必须 58、MUST 57、MAY 48、“SHALL 不”48 处等。这些词常在同段甚至同句中并用，没有强度定义。`xirang-definition.md` 和 `AGENTS.md` 完全不用 SHALL（E 组）。
5. **同一类动作使用多个动词。**
   - 校验 / 核验 / 验证 / 检查 / 核实 / 核对 / 取证（D-1、D-27、D-120）
   - 刷新 / 更新 / 同步 / 安装（D-17）
   - 委派 / 委托 / 受托（C-15）
   - 决定 / 确认 / 裁决 / 拍板（D-78）
6. **格式与句式不统一。**
   - `### Section:` 标题中英混用；frontmatter `title` 风格和 `kind` 取值不一。
   - 链接文本与目标 title 不对应；引号、括号、中英文之间的空格不统一。
   - CLI 命令的书写形式不统一（F、G 组）。
7. **OpenSpec 时期遗留词。** 例如：
   - capability 和 `-specification` 后缀的 Kind 名（J-1、J-9）
   - `proposal.md` / `design.md` / `tasks.md`（J-3）
   - spec / Specification 节标题（J-4、J-6）
   - delta 操作词（J-8）
8. **实现细节进入模型语义。** 包括存储路径、文件名、CLI 参数、Node.js API、Git 内部概念、第三方库名、前端实现词等（J-13 至 J-23）。
9. **生硬翻译和口语化。**
   - 直译：收束、检出、投影、宿主、工作面、雏形（H 组、C-10）
   - 口语：吞掉、拦住、失守、一次一问（H-1、H-9、H-13）
10. **含糊和指代不清。** 例如：其 / 该 / 两者 / 系统作主语（I-1）；「能力」「common」「普通」「两组」（I 组）。

## 3. 待决事项汇总

后续制定规范时，建议按“先定策略、再定术语、最后改格式”的顺序决定。下表列出关键决策；详细的现状和候选见对应词条。

### 3.1 策略层面

| 编号 | 待决事项 | 相关词条 |
|---|---|---|
| P1 | 中英文策略：概念名保留英文、统一中文译名，还是首次出现时中英对照、之后固定用其中一种；英文词在中文句中是否允许复数和小写变体；中英文之间是否加空格 | A-3、A-4、A-14、C-4、F-12、F-13、I-22 |
| P2 | 术语的唯一来源：是否以定义层级为术语表的唯一来源。若是，需要补入元素文件中已在使用的概念（Formal / Candidate / Expected 三态、Section、Acceptance Case、Experimenter、主 Agent、Stage / Activity 等），或者从元素文件中移除这些概念 | A-1、A-2、A-6、A-7、C-12、C-14 |
| P3 | 规范性措辞体系：全英文（SHALL / MUST / MAY）、全中文（须 / 不得 / 可），还是按条款类型区分；每个词的强度定义；描述性的“须 / 必须”是否改用其他词 | E-1、E-2 及 E 组 |
| P4 | 简称规则：Semantic Delta → Delta、Change Plan → Plan、Element Contract → Contract、Agent Exchange → Exchange、Optimization → OPT / Opt、各类 Build 是否允许简称，以及首次出现时是否必须写全称 | B-1、B-2、B-15、C-2、C-3 |
| P5 | 一词多义的拆分：「模型」「交付」「目标」「身份」「投影」「工作区」「source」「Agent」各自的专名划分 | A-9、B-12、B-14、C-6、C-22，以及 D 组相关词条 |
| P6 | 遗留词处理：capability、`-specification` Kind、`proposal.md` / `design.md` / `tasks.md`、`## Specification`、spec、workflow 命名，逐个决定保留并定义、替换还是删除 | J-1 至 J-12 |
| P7 | 实现细节边界：路径、文件名、CLI 参数、平台 API、Git 内部概念、第三方工具名，哪些可以出现在模型中、以什么形式出现 | J-13 至 J-23 |
| P8 | 格式规范：`### Section:` 标题语言、frontmatter `title` 风格、Acceptance Case 标题、链接文本与目标 title 的关系、引号与括注、CLI 命令的书写形式 | F 组、G 组 |

### 3.2 核心术语

下列概念影响面最大（涉及分片最多），建议优先决定统一写法。

| 概念 | 现有写法（节选） | 词条 |
|---|---|---|
| Expected Semantic Model | Expected Semantic Model、目标模型、期望模型、Target Semantic Model、目标语义、目标态 | A-1 |
| 已生效的 Semantic Model | Formal、Formal Semantic Model、Formal Model、正式模型 | A-2 |
| Element Contract | Contract、契约、合约、合同、承诺 | A-3、A-13 |
| Acceptance Case | 验收案例、验收场景、案例、验收用例、验收区 | A-4 |
| Semantic Browser | Browser、Web、浏览器 | A-5 |
| Contract 内部结构 | Section、大点、区、章节，以及定义层级中的 Requirement / Scenario | A-6 |
| identity | identity、身份、稳定身份、elementId、FQN | A-10、C-6 |
| 层级分解 | 精化、细化、containment、nesting、层级 | A-11、A-12 |
| Semantic Delta | Delta、差量、语义差量、delta | B-1 |
| Change Plan | Plan、计划、约定、提案 | B-2、B-11 |
| Change Closure | 收束、收尾、结束、关闭 | B-3 |
| Candidate / 提升 | Candidate、候选、候选模型；提升、promotion | B-4、B-13 |
| 实施动作 | 实现、实施、落实、执行、应用 | B-5 |
| 归档动作 | 封存、归档、留档、Archive | B-6 |
| Review | Review、整体审查、独立评价、评估、复审 | C-1、C-16 |
| Agent Exchange | Exchange、本地协作空间、本地交接空间 | C-2 |
| Optimization | OPT、Opt、Optimizer、优化、改进 | C-3 |
| Agent 角色 | 工作身份、执行身份、执行主体、角色、Role | C-13 |
| 编排角色 | 主 Agent、协调者、Coordinator | C-14 |
| 检查类动作 | 校验、核验、验证、检查、核实、核对 | D-1、D-27、D-76 |

## 4. 如何使用本文

- **制定规范**：先按第 3 节逐项决策，再把结论写成术语表和写作约定（不在本文中维护）。
- **修订模型**：按词条中的代表证据定位原文。每个词条只保留不超过 4 条代表证据；修订前请用 grep 按“现有写法”全量检索，避免遗漏。
- **评审新改动**：撰写或评审 Change 时，可对照本文检查是否引入了新的同义写法。

## 5. 详细清单

### A. 模型结构概念

Semantic Model 的组成对象：模型状态、Element、Contract、Section、Acceptance Case、Relationship、View、Kind、identity 等。

#### A-1 Expected Semantic Model（目标/期望模型）

- 现有写法：Expected Semantic Model（36）；目标模型（46）；期望模型；期望状态；期望语义；Expected Model；Target Semantic Model；目标语义；目标态；目标状态；目标稳态；`model/expected.md`（文件路径）
- 代表证据：`xirang-definition.md:195`「它与当前 Semantic Model 共同唯一确定 Expected Semantic Model」；`apply-role.md:20`「遵守计划中的约定与目标模型的全部适用承诺」；`arch-validate.md:7`「活动 Change 的期望模型进行只读记法与语义校验」；`full-model-view.md:76`「查看 Model 目标态」
- 问题：定义文件中 Expected Semantic Model 出现 9 行，「目标模型」「期望模型」为 0 行；同一对象在 15 个分片中有 8 种以上写法，同一文件内常并列（如 `semantic-delta.md` 同时出现 Expected Semantic Model、Target Semantic Model、Expected Model、目标模型）。「目标语义」与「目标模型」是否同指未说明。
- 待决：统一为 Expected Semantic Model 全称，并选定中文译名与简称；或区分「目标语义（内容）」与 Expected Semantic Model（完整模型）并写明边界。另需决定 `expected` 命令名与 `model/expected.md` 文件名是否沿用。`full-model-view.md:76` 与 `cli.md:107` 的标题「目标模型微调」与正文增删 Section 不符，候选「目标模型回写」。

#### A-2 Formal / 正式模型（已生效的 Semantic Model）

- 现有写法：Formal（77）；Formal Semantic Model；Formal Model；formal model；formal source；正式模型（54）；正式四分区；「当前 Xirang」（指 source of truth）；Formal Element Contract(s)
- 代表证据：`arch-search.md:7`「只读 Formal Semantic Model」；`deterministic-operations.md:163`「当前 Formal Model 存在」；`web.md:22`「Formal 损坏时，Browser SHALL 报告 Formal 诊断」；`workspace-init-update.md:18`「不创建正式模型」
- 问题：定义文件中 Formal 为 0 行，「正式模型」为 2 行，层级名只有 Semantic Model；同一文件内 Formal 与「正式模型」混用（如 `xirang-projection-service.md:133` 同段并用）；Formal 单用时无定义（`snack-workflow.md:103`「不借机重排 Formal 模型」）。
- 待决：统一为 Semantic Model（与定义层级一致）；或保留 Formal 作为「已生效模型」的定义性别名并写入词表；或区分 Formal / Candidate / Expected 三态并定义。

#### A-3 Element Contract 的中文译名（契约 / 合约 / 合同 / 承诺 / Contract）

- 现有写法：Element Contract（英文句内）；Contract（英文，145）；契约（56）；合约；合同；承诺（34）；契约与 contract 同形（如「存储与访问契约」）
- 代表证据：`authoring-conventions.md:26`「Element Contracts SHALL 使用一致、可解析的结构」；`reviewer-protocol.md:28`「依据本次计划、适用契约、提交及行为证据」；`project.root.md:54`「绑定、层级决策、契约、关系端点或必需策略无法从授权 source 确定」；`cli.md:109`「其 Contract Sections 的变化」
- 问题：同一对象在英文句用 Contract，在中文句用「契约」「合约」「合同」；`reviewer-protocol.md` 同一文件内「合约」「契约」并用；「契约」也泛指其他 contract（`global-config.md:7`「工具级设置的存储与访问契约」），与 Element Contract 词根相同。
- 待决：统一中文译名（契约 / 合约 / 合同 / 保留 Element Contract）；是否区分「契约」（泛指）与「Element Contract」（定义层级对象）；`Contract` 单独出现时指 Element Contract 还是本规格。

#### A-4 Acceptance Case（验收案例）的称呼

- 现有写法：Acceptance Case（88，标题固定用法）；验收案例（32）；验收场景（14）；案例（44）；验收用例；验收区；验收条件；验收行为；用例；规格句子；结果；有名案例；Key Acceptance Cases / 关键验收案例大点
- 代表证据：`acceptance-case.md:12`「仅在关键验收案例大点内使用」；`authoring-conventions.md:31`「承载关键验收用例时，SHALL 使用 `#### Acceptance Case: <名称>` 表达该用例」；`element-declaration.md:59`「SHALL NOT 包含规范义务、Acceptance Case、验收条件」；`quality.md:34`「以下结果 SHALL 由主 Agent 依实际证据判断」
- 问题：同一结构在英文标题（固定）与中文正文之间称呼不一，同一文件内并用「验收案例」「案例」「场景」；「验收区」「结果」「用例」无定义；Declaration 中的「验收条件」与 Contract 中的「验收场景」未区分。
- 待决：统一中文名（「验收案例」或保留英文）；决定「验收区」是否为 Key Acceptance Cases 的中文名；或保留英文 Acceptance Case 为唯一标识、中文仅作说明。

#### A-5 交互界面称呼（Semantic Browser / Browser / Web / 浏览器）

- 现有写法：Semantic Browser（32）；Browser（64）；Web（37）；浏览器（11）；`web`（frontmatter `parent`）；Browser route / Web route；交互式 Browser；网页；服务端；系统（主语）；Controller
- 代表证据：`xirang-definition.md:77`「└── 3. Semantic Browser」；`web.md:7`「Web 是息壤在浏览器中的可视化交互界面」；`xirang-contract-delivery.md:73`「Browser 不提供 `source` 参数」；`authored-views.md:23`「不要求生成独立 Browser route」
- 问题：定义文件中界面名为 Semantic Browser，Web 为 0 行；同一文件内 Web 与 Browser 交替作主语（`web.md` 约 18 次 Web、4 次 Browser）；`semantic-browser.md` 的 `parent: web` 与定义层级中 Interaction Surfaces 之下的 Semantic Browser 不对应；`interaction-surfaces.md` 写「CLI、Web 与 Neovim」，定义层级仅列 CLI 与 Semantic Browser。
- 待决：统一对外名为 Semantic Browser，并定义 Web 是否仅作技术承载；或保留 Web 作界面名并修改定义层级；「Browser」能否作简称。

#### A-6 Element Contract 内部结构名（Section / 大点 / 区 / 章节）与定义层级 Requirement / Scenario

- 现有写法：Section（94，标题 `### Section:`）；Section Name；大点；区；章节；验收区；Key Acceptance Cases；Requirement（定义层级）；Scenario（定义层级）；GIVEN/WHEN/THEN（个别验收）；Architecture（`candidate.md:7`，定义层级无此词）
- 代表证据：`xirang-definition.md:121`「#### 4. Requirement」；`acceptance-case.md:12`「### Section: 仅在关键验收案例大点内使用」；`acceptance-case.md:20`「现有验收大点增加案例时」；`validation-commands.md:22`「按同一 Markdown 边界区分操作、Section、Acceptance Case 和示例」
- 问题：定义层级第 4、5 层为 Requirement / Scenario，元素文件统一用 Section / Acceptance Case，定义文件中 Section 与 Acceptance Case 均为 0 行；`acceptance-case.md` 同文件内 Section 被称为「Section」「大点」「区」，「区」无定义；`candidate.md:7` 的 Architecture 与定义层级不对应。
- 待决：统一为定义层级的 Requirement / Scenario，或在定义层级补入 Section / Acceptance Case 并给出对应；决定 Section 的中文名（小节 / 大点 / 章节）；决定「验收区」是否为 Key Acceptance Cases 的正式中文名；是否统一 GIVEN/WHEN/THEN 格式。

#### A-7 Project Root / root / 项目根 / Project Definition / 根元素

- 现有写法：Project Root（38；定义文件 1 行）；Project Definition（定义文件 2 行，层级 0）；root / root element；project element；根元素；树根；根 Kind（`semantic-validation.md:17`「仅声明根 Kind `hello-project`」）；项目根（14 行）；原始项目根；项目根目录
- 代表证据：`xirang-contract.md:89`「`parent` 为 null 时表示 Project Root」；`xirang-definition.md:347`「是原始项目根 `.xirang/exchange/` 下」；`hierarchical-elements.md:22`「模型包含一个标记为 root 的 project element」；`delivery-validation.md:32`「项目根相对位置相同的文件具有相同归属」
- 问题：模型层的 Project Root、定义层级 0 的 Project Definition、协作层的「项目根」（检出根目录）三者同名或近名，`xirang-definition.md:105` 与 `:347` 中英并存；`hierarchical-elements.md:22-23` 同段并用 root 与 project element；「根 Kind」中的「根」指 Kind，与 Project Root 指实例不同。
- 待决：区分 Project Root（模型根）、Project Definition（定义层级 0）与「项目根」（目录）并分别命名；或统一英文 Project Root 为模型根唯一名称；root 与 project element 是否废用；「根元素」「树根」是否保留。

#### A-8 Semantic Model（整体模型）的中文名与简称

- 现有写法：Semantic Model（定义层级名）；语义模型（全分片仅 `explore-brainstorming.md:163` 1 处）；正式模型；模型（泛指）；模型承诺 / 模型规范（指模型条款）；Semantic Model Build（构建流程名）；当前 Semantic Model；Formal Semantic Model
- 代表证据：`explore-brainstorming.md:163`「复杂语义模型变更 SHALL 明确记录适用的 decisions」；`AGENTS.md:7`「使最终产品与模型保持一致」；`xirang-contract.md:184`「判定两个模型状态是否存在语义差异」；`artifact-authoring.md:7`「不负责执行项目改动或写入正式模型」
- 问题：定义层级名为 Semantic Model，正文同一文件内交替写作 Semantic Model、模型、正式模型、语义模型；`AGENTS.md:7` 同段先写 Semantic Model 再裸写「模型」，指代需读者推断；`project-build-role.md` 同时用 Semantic Model 与 Formal。
- 待决：统一对外名为 Semantic Model（中文译名选「语义模型」或不译）；规定何时可省略为「模型」（并与相关词条的 LLM 模型区分）；「模型承诺」「模型规范」是否指 Semantic Model 中的 Contract 条款。

#### A-9 「模型」单字的多义（Semantic Model / LLM 模型 / 契约条款 / 目录 model）

- 现有写法：模型（215，多义）；Model（单用，指 Semantic Model 或 Model Selection 取值）；model（LLM 参数，或 `model/` 目录）；模型承诺；模型规范；模型判断；模型散文；用户模型设置 / 自选模型 / 用户非 inherit model
- 代表证据：`agent-prompt-guidance.md:94`「模型要求只能在用户授权后写入文件」；`optimizer-protocol.md:14`「角色模板不声明默认 model，保留用户工具配置的 model」；`post-propose-validation.md:16`「纯模型调整引起的警告」；`project-build-role.md:68`「询问用户 subagent 应使用什么模型」
- 问题：同一「模型」在 Semantic Model、契约条款和 LLM 模型之间切换（如 `post-propose-validation.md:16` 指 Semantic Model，`project-build-role.md:68` 指 LLM 模型）；英文 model 同时指 LLM 参数与 `model/` 目录（`optimizer.md:14`「按 `model/expected.md`」）。
- 待决：为 LLM 模型指定专名（如「AI 模型」「语言模型」）并保留「模型」专指 Semantic Model，或在词表中限定「模型」所指；`model/` 目录名与 `model` 参数是否改名；「模型承诺」「模型规范」是否归入契约术语。

#### A-10 identity（身份标识）及其变体（稳定身份 / elementId / FQN）

- 现有写法：identity（75，多为英文保留）；稳定身份；稳定 identity；stable identity；logical identities；Element identity；elementId；element ID；FQN；canonical identity；身份（loading 中）；`cap.` 前缀示例
- 代表证据：`arch-impact.md:30`「集合按稳定身份确定性排序」；`semantic-validation.md:79`「**重复 elementId**」；`project.root.md:51`「稳定 Element identity SHALL 独立于 containment path」；`xirang-contract.md:99`「identity 不应编码 parent 路径或层级位置」
- 问题：同一概念中文译作「稳定身份」「身份」，英文保留 identity / stable identity；`semantic-validation.md:79-84` 对同一条件（多个元素声明相同 identity）分别称「重复 identity」（DUPLICATE_IDENTITY）与「重复 elementId」（DUPLICATE_ELEMENT_ID）；`xirang-contract.md:108` 的示例 `cap.architecture.likec4-reader` 含层级段，与 :99 的规则不一致。
- 待决：统一为 identity（英文）或「身份」；elementId、FQN 是否为 identity 的别名或实现字段名；`cap.` 前缀与层级段示例是否修订。（`#` 全局寻址记号未列入，见剔除项。）

#### A-11 子层级称呼（children / child / 子元素 / 子 Element / 子级 / 后代 / descendants）

- 现有写法：children（32，英文保留）；child；descendants（18 行）；direct child / direct children；子元素（13）；子 Element；子级；子项；后代；直接子元素；子树；父节点 / parent
- 代表证据：`.xirang/model/metamodel/perspective.md:11`「从一个独立分解角度组织 descendants 的 Element」；`element-contract.md:24`「用户或 Agent 无需读取 children Contracts」；`arch-impact.md:110`「`descendants` SHALL 包含 direct child identities」；`hierarchical-elements.md:19`「每个 child 在更具体的抽象层级细化该 Element」
- 问题：同一子层关系在同一文件内交替使用 children、子元素、子 Element、子级、后代（如 `arch-impact.md` 同时用 descendants、direct child、直接子元素）；`children` 既是输出字段名又是泛指词；`full-model-view.md` 约 9 处 children 未译。
- 待决：统一中文名（子 Element / 子元素）或保留英文字段名；区分「直接子」（children）与「后代」（descendants）并定义；输出字段名是否与正文用词一致。

#### A-12 层级分解关系称呼（精化 / 细化 / 抽象 / containment / nesting / hierarchy / 层级）

- 现有写法：精化（13）；细化（11）；精化关系；细化关系；抽象与细化；containment（18）；nesting / single-parent nesting；hierarchy（10）；层级（175）；包含；「正常多层」结构；「深层」「第一层」
- 代表证据：`.xirang/model/metamodel/capability-specification.md:10`「层级由语义精化关系决定」；`.xirang/model/metamodel/element.md:7`「层级位置与细化关系由 parent/children 决定」；`arch-validate.md:18`「校验覆盖唯一根、非根唯一父节点、无环包含」；`hierarchical-elements.md:48`「模型使用正常多层 single-parent nesting」
- 问题：同一分解关系在 capability-specification / browser-specification 中写「精化」，在 element / perspective 中写「细化」；英文 containment、nesting、hierarchy 与「包含」「层级」混用；「正常」「深层」无定义（`nested-container-presentation.md:37`「深层容器位于第五层或更深层」）。
- 待决：二选一「精化」或「细化」并定义；containment / nesting 是否译为「包含」「嵌套」；「抽象层级」与「层级」是否同义。

#### A-13 Contract 一词多义（Element Contract / 本规格自指 / 契约策略 / contract 字段）

- 现有写法：Contract（指 Element Contract）；「本 Contract」（指本元素文件自身，如 `nested-container-presentation.md:26`「验证本 Contract 的承诺」）；contract（字段名，`metamodel.md:32`「声明 `identity` 与 `contract`」）；契约策略（`metamodel.md:14`、`arch-query.md:102`）；contractFormat（字段）；契约格式；Record JSON Contract（`deterministic-operations.md:313`）；contract required
- 代表证据：`arch-query.md:102`「默认与 JSON 都显示契约策略，不显示格式字段」；`metamodel.md:14`「可规定各 Kind 的共享语义、契约策略、层级约束与关系端点约束」；`list-command.md:7`「不提供 Contract 扫描或 Contract JSON listing」；`references-home.md:7`「是息壤完整专项指导的项目级交付契约」
- 问题：「Contract」同时指 Element Contract、本规格文件自身（`internal-subagent-generation.md:36`、`references-home.md:91`）、JSON 结构契约与字段名 `contract`；`arch-query.md:102` 把 `contractFormat`（格式）称为「契约策略」，同句又说不显示格式字段，自相矛盾。
- 待决：区分 Element Contract（定义对象）、契约策略（Kind 字段）、契约格式（contractFormat）三者的名称；「本 Contract」指代是否改为「本文件」「本规格」；字段名 `contract` 是否改名。

#### A-14 Element 的中文译名（元素 / 单元 / 语义单元 / 实体 / 对象 / element）

- 现有写法：Element（189，多数保留英文）；element（小写，如 `relationship-semantics.md:44`）；元素（47，多为「全体元素」「派生的局部名」）；单元（如「Element 单元」「语义单元」）；实体；对象；节点（图节点）；图形元素（`xirang-definition.md:179`，指视觉元素）
- 代表证据：`xirang-definition.md:105`「每个 Element 表达项目在某一抽象层级上可独立理解的语义单元」；`xirang-contract.md:132`「生成期为元素派生的局部名与嵌套结构」；`authored-views.md:110`「`include: '*'` SHALL 选择该实例的全体元素」；`change-sync.md:71`「只写有差异的单元；不同实体类型的同名 identity 分开路由」
- 问题：定义层级与 Element 文件统一用 Element，但分片内「元素」「单元」「语义单元」「实体」「对象」与 Element 交替指同一对象；同名「图形元素」（`xirang-definition.md:179`）与 Element 的中文译名冲突；`xirang-contract.md:132` 单独译作「元素」。
- 待决：统一保留英文 Element，或统一中文「元素」并处理「图形元素」冲突；「单元」「实体」「对象」是否废用；小写 element 与大写 Element 是否统一。

#### A-15 Element Declaration 的称谓（Declaration / Element Definition / 声明 / 定义）

- 现有写法：Element Declaration（定义层级名，21）；Declaration（39）；Element Definition（6）；Declaration Definition；definition（frontmatter 字段）；声明（如「关于现有代码…的所有声明」）；Declaration 的 `definition` 字段；Element Contract 与 Declaration 并称「Declaration/Contract」
- 代表证据：`element-contract.md:18`「Element 的完整描述性概念语义由 Declaration Definition 承载」；`snack.md:16`「才可创建或修改 Element Definition」；`xirang-definition.md:91`「每个 Element 由 Element Declaration 与 Element Contract 共同表达」；`explore.md:77`「用户确认的 Declaration 字段 SHALL 通过 Decision Recording 记录」
- 问题：定义层级与 Declaration 文件本身用 Element Declaration，`element-contract.md:18` 与 `snack.md:16` 分别写 Declaration Definition、Element Definition；同一文件内 Element Declaration 与 Declaration 交替（`validation-commands.md:61` 与 `:157`）；`declaration` 字段名 `definition` 与概念名 Definition 同形；「声明」一词在 `explore-brainstorming.md:20` 指陈述，与 Declaration 对象混用。
- 待决：统一为 Element Declaration（全称）与 Declaration（简称）之一；「Element Definition」「Declaration Definition」是否废用；「声明」一词的通用用法是否与 Declaration 区分。

#### A-16 Relationship 的中文译名（关系 / 联系）与别名（relation / edge）

- 现有写法：Relationship（36）；关系（70）；联系（8）；语义联系；类型化关系；relation；relationship endpoint kind；edge（13）；visual edge；关系边；关系呈现；Relationship presentation；精化关系（通用，非 Kind）；聚合 / 合并呈现；关系词汇；containment 派生语义
- 代表证据：`relationships.md:7`「Relationships 是 Elements 之间显式的、类型化的语义联系」；`relationship-kind.md:19`「定义其表达的联系类别（协作、依赖或约束）」；`relationships.md:37`「模型显式声明 `belongs_to`、`refines` 或 `abstracts` edge」；`metamodel.md:52`「**Relationship presentation 缺失**」
- 问题：同一 Relationship 在同一分片内译作「联系」与「关系」交替（`relationship-kind.md` 两处分别用）；实例又称 edge、relation；「关系」在 Relationship Kind 实例与通用「精化关系」（`.xirang/model/metamodel/capability-specification.md:10`）之间切换；「关系呈现」与英文 presentation 并存于同一文件。
- 待决：统一中译（关系 / 联系）；edge 是否限定于图实现层；「关系」是否保留为通用词（精化关系），或为 Relationship 专用；「聚合」与「合并呈现」是否同指。

#### A-17 View Composition / 视角 / 视图 / 形成方式 / 组成方式（View 的分类维度）

- 现有写法：View Composition（定义文件 4 行）；形成方式；组成方式；视角；呈现视角；视图；View；Authored View / Authored projections；Derived View；Model View；Change-derived Views；语义输入；被浏览 Model 实例；View Selection（集合）；视角选择
- 代表证据：`view-composition.md:7`「View Composition 是 Views 按形成方式划分的组成维度」；`view-composition.md:21`「### Section: 组成方式独立于呈现方法」；`views.md:14`「以形成面向用户的特定视角」；`visual-presentation.md:149`「视图包含 compound nodes」
- 问题：同一分类维度在同一文件内分别称「形成方式」与「组成方式」（`view-composition.md:7` 与 `:21`）；View 在 views.md 称「视角」，在 visual-presentation.md 称「视图」；派生来源在三处写法不同（`views.md:37`「语义输入」、`view-composition.md:14`「被浏览 Model 实例」、定义文件「Semantic Model 或 Change」）。
- 待决：统一维度名称（形成方式 / 组成方式）；「视角」「视图」二选一；派生来源的表述是否统一并列出 Change。

#### A-18 Kind 命名（Element Kind / kind 字段 / entity type / 类型 / 普通 Element）

- 现有写法：Element Kind（定义文件 11 行）；kind 字段；entity type（英文夹在中文句）；类型（「Element Declaration 定义其身份、类型、概要」）；Element Kind 未在定义层级中定义（`hierarchical-elements.md:29`）；普通 Element（`.xirang/model/metamodel/element.md:7`）；能力（`validation-commands.md:7`）；子能力；project Kind；Kind
- 代表证据：`xirang-definition.md:91`「Element Declaration 定义其身份、类型、概要及层级位置」；`xirang-definition.md:109`「它声明 Element 的稳定身份、Element Kind、作者定义的概要」；`xirang-contract.md:81`「| entity type | 字段 |」；`xirang-contract.md:109`「kind: capability」
- 问题：同一字段在定义文件 :91 称「类型」、:109 称「Element Kind」；`kind`（字段）、Element Kind（元类）、entity type（记录类别）、「实体」四者近似；`kind` 与 `entity` 同在一个 frontmatter 中；「普通 Element」「能力」（`visual-presentation.md:153`「子能力」）用于层级对象时名实不符。
- 待决：确定「类型 / Element Kind / entity type」三者的名称与边界；kind 字段是否与 Element Kind 同名；「普通」「能力」是否保留。

#### A-19 Presentation Mode / mode / 模式 / View Presentation（呈现维度与状态）

- 现有写法：Presentation Mode（17）；mode（英文）；模式；呈现模式；Mode（如 `web.md:78`「切换 View、Model 或 Mode 后自动适配视口」）；View Presentation（定义层级维度名，定义文件 4 行）；Visual Presentation / Text Presentation；呈现状态；三维正交组合呈现状态
- 代表证据：`diff-overview-navigation.md:14`「不修改差异条目、View 声明或 Presentation Mode」；`diff-overview-navigation.md:57`「收到当前模式隐藏目标的说明」；`xirang-definition.md:173`「View Presentation 是 Views 按语义信息如何传达给用户划分的呈现维度」；`semantic-browser.md:14`「Presentation Mode SHALL 在 Model 为 baseline 时锁定为 `complete`」
- 问题：定义层级中 Presentation 指 Visual/Text 两种呈现方式（View Presentation），而元素文件中的 Presentation Mode 指 complete / complete-with-diff / diff-only 三态，名称重叠而含义不同（`web.md:62` 与 `:238`）；同一控件在标题、正文、URL 参数中分别写作 Presentation Mode、Mode、模式。
- 待决：区分「View Presentation（维度）」与「Presentation Mode（状态）」并分别定名；统一 mode / 模式 / Mode 的写法；Text Presentation 的中文译名（「文本呈现」或「文本形式」）。

#### A-20 英文界面词与英文结构词嵌入中文句（breadcrumb / details / Element Details / viewport containment / surviving / listing）

- 现有写法：breadcrumb；details；Element Details；focus；children；included content；viewport containment；fingerprint；requests；surviving descendants；cascade delete；change-local；Elements / Contracts（未译）；Contract JSON listing；`Loading`（英文状态名）
- 代表证据：`full-model-view.md:37`「breadcrumb 与前进后退 SHALL 只改变 focus」；`authored-views.md:85`「显示 Element Details」；`xirang-contract-delivery.md:20`「在桌面和移动视口中保持 viewport containment，无溢出、无重叠」；`change-sync.md:38`「无 surviving descendants」
- 问题：界面与结构词在中文句中直接使用英文，无中文对应；同一概念中文「面包屑」「详情」「视口」「列表」与英文并存（如 `full-model-view.md:47`「Browser 打开 details 或 Contract」）；`workspace-init-update.md:40`「不推断项目 Elements 或 Contracts」中英混排。
- 待决：为界面词定中文译名（面包屑 / 详情 / 视口 / 焦点）或统一保留英文；是否在词表中列出保留英文的术语清单。

#### A-21 Model View / Full Model / 原生视图（默认全量视图）

- 现有写法：Model View（定义层级 5 层，定义文件 4 行）；Full Model（18）；Full Model 选项；全局浏览视角；原生视图；Model（单用，指 Semantic Model 或其视图）；Model 实例；Model Selection；Model 值；full-model（URL/identity）；`model` identity（定义层级）
- 代表证据：`xirang-definition.md:165`「Model View 是由当前 Semantic Model 确定性派生的默认 View，稳定 identity 为 `model`」；`full-model-view.md:7`「作为 Semantic Browser 默认 View Selection 的唯一全局浏览视角」；`web.md:20`「原生视图缺少标题时，导航栏与视图详情 SHALL 使用当前 View Selection 的可读名称」；`xirang-contract-delivery.md:72`「用户在 Full Model 中打开一个 Element 的 Contract tab」
- 问题：同一默认视图在定义层级为 Model View（稳定 identity 为 `model`），在元素文件中为 Full Model、原生视图、全局浏览视角，其 identity 又写作 `full-model`（`full-model-view.md:14`、`xirang-contract-delivery.md:232`）；「Model」单用时既指 Semantic Model，又指 Model Selection 的取值。
- 待决：统一对象名（Model View 或 Full Model）及其 identity；「原生视图」是否废用；Model Selection 的取值名（`baseline`、`Candidate`、`complete`）如何定名。

#### A-22 生硬直译与自造词（有界 / 扩集 / 实例外 / 空解析 / 一层 / 同因 / 原件 / 单对象契约）

- 现有写法：有界（直译 bounded）；精化；扩集；实例外 identity；空解析；关系端点映射（endpoint 映射）；可细化一层；同因发现；保留原件；单对象契约；保留失败依据
- 代表证据：`arch-impact.md:14`「在 Formal 模型上发现有界关系影响、独立精化上下文与直接反向引用」；`authored-views.md:112`「全量 include 在 Candidate 上扩集」；`apply.md:36`「Apply SHALL 按实际工作维护目标和需要跟踪的修正，可细化一层」；`completion-command.md:20`「JSON 服从单对象契约」
- 问题：直译或自造词，读者需对照英文才能理解；「一层」「同因」「原件」的范围不清；「单对象契约」为 contract 的直译，实指输出只含一个对象。
- 待决：各项给出中文释义（候选见分片证据，如「深度受限」「扩展为包含新增元素」「不在该实例中的 identity」「解析结果为空」）；是否统一改写。

#### A-23 「正式」修饰词（正式模型 / 正式意见 / 正式归档 / 正式移动失败）

- 现有写法：正式（87，修饰模型、移动、意见、归档、项目、Change、实现、回执、质量历史等）；正式模型；正式意见；正式归档；正式归档回执标记；正式移动失败；formal（英文）；legacy/formal
- 代表证据：`xirang-definition.md:289`「将目标语义写入正式模型和封存 Change」；`xirang-definition.md:317`「可捕获的正式移动失败撤回本次模型写入」；`agent-exchange.md:14`「正式意见以成功导入的 Quality 记录为准」；`explore-brainstorming.md:212`「不自动授权落实正式项目、修改正式模型或编写完整 Change」
- 问题：「正式」修饰多类对象且无定义，`agent-exchange.md` 同文件内 19 行修饰层级不统一；「可捕获的」为程序用语直译；`project-build-role.md:84`「recovered legacy/formal 内容」中英混写。
- 待决：保留「正式」作为统一限定词并定义其边界；或删去修饰词，改用「归档」「已提交」「已生效」等状态词；「可捕获的正式移动失败」的候选替换。

#### A-24 流程与阶段名（形成路径 / 工作流 / 推进过程 / Setup / setup / Project Build）

- 现有写法：形成路径（两条）；Intent-first Path / Implementation-first Path（定义层级）；工作流；推进过程；bootstrap 工作流；Setup 新项目；setup；工作区初始化与更新；Project Setup；Project Build
- 代表证据：`artifact-workflow-commands.md:20`「空壳和两条形成路径均要求 proposal、design、semantic-delta 和 tasks」；`command-reference-consistency.md:20`「bootstrap 工作流名称」；`framework-identity.md:38`「**Setup 新项目**」；`workspace-init-update.md:14`「工作区初始化与更新 SHALL 建立并维护」
- 问题：定义层级分别称 Intent-first Path、Implementation-first Path 与「推进过程」，分片统一写作「形成路径」且未给出两条路径名称（`artifact-workflow-commands.md:46`）；「工作流」在定义层级无对应（`cli.md:156`）；Setup 在标题、正文与命令中分别写作 Setup、setup、Project Setup（`framework-identity.md:36/38/75`）。
- 待决：统一「形成路径」「工作流」「推进过程」的层级归属；Setup 的中文名（设置 / 初始化）与命令名 `setup` 的对应关系。

#### A-25 呈现产物名（projection / 投影 / 画布 / 图 / diagram / 节点 / edge / 差异表达）

- 现有写法：projection（约 46 行）；投影；投影视图；画布；图；diagram；layouted projection；节点；nodes；图节点；edge；visual edge；关系边；边；差异视觉表达；diff；差异标记；差异审阅
- 代表证据：`xirang-projection-service.md:14`「其余 nodes 与 edges SHALL 继续构成 projection」；`web.md:190`「而不是空白画布」；`xirang-projection-service.md:82`「用户悬停投影视图中的关系边」；`xirang-diff-overlay.md:34`「呈现语义差异视觉表达：Change complete-with-diff」
- 问题：同一渲染结果在同一段内分别称 projection、投影、画布、图、diagram、视图；`projection` 在定义层级「投影」指 Agent 工作面同步（`xirang-definition.md:74`），与渲染结果异义；edge 与边、关系边、visual edge 不统一。
- 待决：确定渲染结果的中文名（投影 / 画布 / 视图）与英文保留范围；`projection` 与定义层级「投影」是否区分；diff 类词统一为「差异」或 diff。

#### A-26 Kind 英文原词与 Metamodel 术语（Metamodel / Kind pair / 全局默认节点呈现 / 记法 / 默认模型）

- 现有写法：Metamodel（如 `metamodel.md:23`「Metamodel Kind 的变化 SHALL」）；Kind pair constraint；Kind 约束；constraints；全局默认节点呈现（nodePresentation 的译名）；语义记法；声明模型记法；默认模型（指默认 Relationship Kind 集合）
- 代表证据：`metamodel.md:65`「未声明的 Kind pair constraint 不构成隐式禁止」；`metamodel.md:42`「呈现只作为全局默认节点呈现，不改变该 Kind 的规范语义」；`metamodel.md:12`「### Section: 声明模型记法」；`relationship-semantics.md:32`「默认模型 SHALL 提供 `invokes`、`produces`……」
- 问题：Metamodel、Kind pair 等英文原词嵌入中文规范句，无中文名；「记法」一词指 Metamodel 却无对应说明；「默认模型」名实不符（所列为默认 Relationship Kind 集合，应属 Metamodel）；「Kind 约束」与 constraints 并用（`semantic-delta.md:119` 与 `:121`）。
- 待决：确定 Metamodel 的中文名（元模型 / 保留英文）；Kind pair constraint 的中文译名；「默认模型」改为「默认 Metamodel」。

#### A-27 口语化与比喻用语（重贴 / 播报 / 重载 / 顶替 / 冒充 / 最小仪式 / 模型种子 / 生成面 / 门禁）

- 现有写法：重贴；播报；重载；顶替；冒充；取缺省；路线；最小仪式；模型种子；生成面；门禁；插例；信息增量；验收区
- 代表证据：`design-record.md:18`「不重贴其余 17 条，也不播报“共 19 条”等机械计数」；`project-config-management.md:42`「不以默认值冒充已验证配置」；`project-tooling-configuration.md:18`「不创建任何模型种子」；`authoring-conventions.md:18`「authors 使用简洁、behavior-first Sections，最小仪式」
- 问题：口语或内部比喻词用于规范条文，意义不直观；「模型种子」「生成面」「门禁」在用户文档中未定义。
- 待决：候选替换（重复展示 / 向用户汇报 / 重新读取；替代 / 视为；初始模型内容 / 生成的工作面文件 / 适用检查；形式负担）是否采用。

#### A-28 宿主（host）Element / 宿主 Section

- 现有写法：宿主 Element（如 `arch-search.md:67`「结果 SHALL 返回该宿主 Element 一次」）；宿主 Section；宿主节点；宿主 identity；所属 / 所在（未作区分）
- 代表证据：`arch-search.md:67`「结果 SHALL 返回该宿主 Element 一次」；`element-contract.md:20`「由宿主 Element identity 与 Section 标题共同确定」；`xirang-contract-delivery.md:247`「使用其宿主 Section 的来源」；`xirang-contract-delivery.md:16`「成功显示完整正文与宿主 identity」
- 问题：「宿主」在分片内未定义，指拥有该 Contract 或 Section 的上层对象，属直译式用语；Element 与 Section 两种语境共用一词。
- 待决：统一为「本 Element」「所属 Element」或保留「宿主」并定义；是否区分 Element 与 Section 的宿主用词。

#### A-29 「四分区」（Formal 的分区结构）

- 现有写法：四分区（12）；四分区模型；四分区 Semantic Delta；四分区 operation；Formal 四分区；修改语三类（定义层级）
- 代表证据：`arch-validate.md:18`「无选择时 SHALL 校验 Formal 四分区的记法与语义」；`change-sync.md:7`「将四分区 Semantic Delta 应用于正式模型」；`framework-identity.md:57`「durable core SHALL 包含四分区模型、`changes/`、`references/` 和 `config.yaml`」
- 问题：「四分区」未在定义层级说明具体四类（`arch-validate.md:14` 同样未列）；定义文件中 Semantic Delta 的修改语为 ADDED、MODIFIED、REMOVED 三类（`xirang-definition.md:199`），与「四分区」的关系未说明；`framework-identity.md:57` 的「四分区模型」与 `change-sync.md:7` 的「四分区」所指可能不同。
- 待决：列明四分区的名称；区分「Semantic Model 四分区」与「Semantic Delta 四分区」并分别命名。

#### A-30 Contract 状态与缺失（Loading / Success / Error / 缺失 / 不存在 / not found / 无 Contract）

- 现有写法：Loading（英文状态名）；加载中；Success；Error；Contract state；Contract 异步加载状态；缺失 Contract；Contract 不存在；无 Contract；Contract not found
- 代表证据：`xirang-contract-delivery.md:14`「为 Contract 加载呈现 Loading、Success 与 Error 三种状态」；`xirang-contract-delivery.md:60`「有效 identity 的缺失 Contract 作为无 Contract 处理」；`xirang-contract-delivery.md:87`「endpoint 对有效 project、element 与可选 source 返回 Contract not found」
- 问题：同一状态在标题中译为「加载中」，正文保留英文 Loading；同一结果（该元素无 Contract）分别称缺失、不存在、not found、无 Contract。
- 待决：状态名统一为英文或中文；「缺失 / 不存在 / 无 Contract」选定一种作为正式名称。

#### A-31 配置层级名（Project and Tooling Configuration 与 parent 字段）

- 现有写法：Project and Tooling Configuration（定义层级 4）；project-config-management（`global-config.md:5` 的 parent 值）；全局工具配置；用户环境工具级设置；物理路径；平台路径
- 代表证据：`global-config.md:5`「parent: project-config-management」；`extensions.md:7`「（属于 Project and Tooling Configuration）」；`xirang-definition.md:70`「4. Project and Tooling Configuration」；`global-config.md:18`「物理路径通过平台路径解析」
- 问题：parent 字段用 kebab-case 的 `project-config-management`，正文与层级用 Project and Tooling Configuration，名称格式不一致；「物理路径」与「平台路径」并列，区别未说明。
- 待决：parent 字段的命名约定（kebab-case 或与标题一致）；「物理路径」与「平台路径」是否同指。

#### A-32 ArtifactGraph 的称呼（Artifact Graph / ArtifactGraph / graph / 制品图 / 制品依赖图模型）

- 现有写法：Artifact Graph（标题）；ArtifactGraph（代码名）；graph；artifacts；制品图；Semantic Model 制品图；制品依赖图模型
- 代表证据：`artifact-graph.md:6`「title: Artifact Graph」；`artifact-graph.md:119`「返回含全部制品与依赖的 ArtifactGraph」；`artifact-graph.md:74`「确定 graph 中全部 artifacts 何时完成」；`artifact-graph.md:100`「### Section: Semantic Model 制品图」
- 问题：同一对象在标题、代码名、正文、小节名中用五种写法，中英混用。
- 待决：统一中文或英文名称；代码标识（ArtifactGraph）与文档名（Artifact Graph）是否保持一致。

#### A-33 source（关系起点 / 源文件分组 / scope 取值）

- 现有写法：source（关系端点，如 `cli.md:70`「以 `source`、`kind`、`target` 三元组表达」）；源文件（`cli.md:75`「返回一组 source，每组包含该文件的 entries」）；scope 取值 `source`（`cli.md:152`）
- 代表证据：`cli.md:70`「以 `source`、`kind`、`target` 三元组表达」；`cli.md:75`「返回一组 source，每组包含该文件的 entries」；`cli.md:152`「`scope` 取 `field`…或 `source`（整个非 Element 源文件的编辑）」；`cli.md:179`「`source --kind--> target`」
- 问题：同一 `source` 在 cli.md 中既表示关系起点，也表示 Delta 源文件分组与 scope 值，三种含义未区分。
- 待决：为关系起点、源文件、scope 取值分别命名（如 `from`、`file`、`file-scope`）或在文档中明确区分。

### B. Change 与推进过程

Change、Semantic Delta、Change Plan、各阶段与动作（形成、实施、收束、归档、提升）、记录与任务。

#### B-1 Semantic Delta 的简称与译名（Delta / 差量 / delta）（18分片/22条）

- 现有写法：Semantic Delta（定义层级全称）；Delta（裸用简称，多数未声明）；差量、语义差量（中文）；差异（个别）；delta、`.delta-noop` 等小写标识；Change Delta（个别）。
- 代表证据：`xirang-definition.md:191`「每个 Change 由 Semantic Delta 与 Change Plan 组成」；`cli.md:109`「转换为对应 Change Delta」；`change.md:18`「空差量以 `.delta-noop` 表明已完成」；`arch-validate.md:24`「不接受独立 Delta 路径选项」
- 问题：定义层级称 Semantic Delta，正文多处简写为 Delta、差量、小写 delta，简称多未声明，同一段内全称与简称交替。
- 待决：统一为 Semantic Delta 并声明是否允许简称 Delta；或统一中文名为「语义差量」；或区分使用（叙述用中文、标识符保留 `delta`）并定义边界。

#### B-2 Change Plan 的称呼（计划 / Plan / 约定 / 提案）（12分片/17条）

- 现有写法：Change Plan（定义层级名）；Plan（裸用）；计划、完整计划；约定、约定方案；提案（指同一对象）；Plan 文件、计划文档、执行计划（个别）。
- 代表证据：`.xirang/model/elements/change-plan.md:14`「完整计划 SHALL 以」；`.xirang/model/elements/reviewer.md:14`「依据提案改进、约定方案和模型承诺独立判断结果」；`.xirang/model/elements/apply-role.md:20`「遵守计划中的约定」；`neovim.md:21`「Plan 文件作为 Change 专属条目呈现」
- 问题：定义层级中是单一概念 Change Plan，正文同一对象在同段内分别称计划、Plan、提案、约定方案；Change Plan 与 Plan 文件、proposal.md 的对应多处未说明。
- 待决：统一规范名 Change Plan，并声明是否允许简称 Plan 或「计划」；「提案」是否保留（与“Proposal / 提案”词条的关系需同时决定）；“约定 / 承诺 / 决定”是否作为 Plan 内容的统称。

#### B-3 Change Closure 的中文译名（收束 / 收尾 / 结束 / 关闭）（11分片/14条）

- 现有写法：收束；收尾；结束；关闭 Change；直接交付（指结束 Change）；Change Closure（定义层级名）；Closure（英文单用）。
- 代表证据：`xirang-definition.md:51`「3. Change Closure」；`xirang-definition.md:84`「完成需求探索、方案形成、代码实现、独立审查和变更收束」；`agent-exchange.md:34`「**收束**」；`internal-agents.md:26`「Internal Agents SHALL NOT 关闭 Change。」
- 问题：层级名为 Change Closure，正文以「收束」「收尾」「关闭」「结束」「直接交付」指同一阶段；「收束」直译感较强，且与「收敛」（复审判断）形近义异。
- 待决：统一中文名为「收束」「收尾」「结束」之一并给出定义，或保留 Change Closure 不译；“直接交付”是否改称为收束动作；“收束”与“收敛”的区分需另定。输入中的候选为「收尾」「结束」。

#### B-4 Candidate（候选模型）的译名与英文夹杂（11分片/14条）

- 现有写法：Candidate（英文专名，全文多处不译）；候选、候选模型源（中文，同一概念的译法）；active Candidate、valid Candidate（英文修饰语）；Candidate 根、Candidate 起点、Candidate 语义（搭配）；Formal / formal model（与 Candidate 并列的英文）。
- 代表证据：`candidate.md:7`「用户确认后由 CLI 原子提升为 Semantic Model」；`candidate-commands.md:18`「current formal model、clean skeleton 或用户指定路径」；`cli.md:289`「正式及候选模型源」；`project.root.md:70`「Candidate 模型与本次用户要求 SHALL 在 `.xirang/candidate/` 中保持隔离」
- 问题：Candidate 在定义层级未收录，正文中文句多直接嵌入英文；同一概念（待审查的完整目标模型）在部分分片译作「候选」；“Candidate 根 / 起点 / 语义”的指代不清。
- 待决：确定中文名（保留 Candidate，或译为候选模型等）并补入定义层级；“正式”与“Formal”、“候选”与“Candidate”是否成对使用。

#### B-5 实现 / 实施 / 落实（Change Implementation 阶段与动作）（10分片/13条）

- 现有写法：实现（阶段名译法，如“实现并独立验证”）；实施（如“判断实施完成”）；落实（如“落实为项目新状态”“落实约定方案”）；执行（个别）；应用（Delta 合并动作，与 Apply 阶段名邻近）；Apply、Change Implementation（英文）。
- 代表证据：`.xirang/model/elements/change-implementation.md:12`「### Section: 实现并独立验证目标状态」；`.xirang/model/elements/change-implementation.md:18`「判断实施完成」；`xirang-definition.md:227`「通过 Change Realization 将已授权 Change 落实为项目新状态」；`.xirang/model/elements/review.md:7`「独立于实现过程与主 Agent 结论」
- 问题：同一阶段（Change Implementation）在同一文件中分别译作“实现”“实施”，“把 Change 变为项目改动”这一动作又称“落实”；“应用”既指 Delta 合并，又与 Apply 阶段相邻，中英混读易混淆。
- 待决：阶段名与动作名各定一个中文名（如阶段用“实施”、动作用“落实”，或反之）；“应用”是否专指 Delta 合并；“落实”的宽泛用法（“体现”“完成”）是否收窄。

#### B-6 封存 / 归档（正式写入存档的动作）（10分片/10条）

- 现有写法：封存；归档（含“归档移动”“归档成功”“归档 Change”）；留档；正式移动；Archive（英文，`archive` 命令）；本地归档 / 本地留档（指 Exchange 目录内移存，与正式归档不同义）。
- 代表证据：`change-archive.md:14`「`xirang archive <change>` SHALL 原样封存活动 Change 及其绑定 Record」；`archive-role.md:16`「按实际回执报告留档位置」；`agent-exchange.md:7`「承载交接文件、工作资料及其本地归档」；`.xirang/model/elements/change-closure.md:26`「正式移动失败」
- 问题：同一 CLI 动作（把 Change 移入 archive 存档）在同一文件与跨文件分别称封存、归档、留档、移动；“本地归档”与正式归档同形不同义。
- 待决：统一正式动作名为「封存」或「归档」并与 `archive` 命令、`changes/archive/` 目录对应；Exchange 内的本地移存是否另起名（输入未给候选）。

#### B-7 Record / 记录（绑定的 Change 或 Build 记录）（9分片/13条）

- 现有写法：Record（英文裸用）；记录（中文）；活动 Record / 活动记录 / 活动 Build Record；绑定 Record / 绑定记录；隔离记录 / 隔离信息（git 隔离文件）；Change-context Record、Build Record（英文复合）；确认记录；活动来源。
- 代表证据：`change-archive.md:32`「将当时绑定的活动 Record 原样移入」；`candidate-commands.md:156`「活动 Build Record 与已提升快照字节完全一致」；`confirmed-design-record.md:79`「绑定后 Record 仍是活动记录」；`git-adapter.md:14`「以 `.git-isolation.json` 在两者之间传递隔离信息」
- 问题：同一对象在同一句内交替称 Record 与记录；定义层级未收录 Record；Build Record、Change-context Record、隔离记录的类型区分未说明。
- 待决：统一为中文「记录」，或保留 Record 作专名并定义；Change 绑定记录与 Build 记录是否同一类型；CLI 子命令 `record` 与中文称呼的对应。

#### B-8 baseline / 基准 / 基线（模型比较基准与 Git 基线同词）（8分片/9条）

- 现有写法：baseline（英文，如“非 baseline Model”）；基准（如“基准快照”“内部模型基准”“空基准”）；基线（如“正式基线”“实施基线”）；base model、差异基准（个别）。
- 代表证据：`xirang-definition.md:263`「保存用于识别 Semantic Model 相关变化的基准快照」；`xirang-definition.md:297`「按委派保存实施基线」；`diff-overview-navigation.md:67`「窄屏打开一个有 9 条变化对象的非 baseline Model」；`web.md:62`「Model Selection SHALL 为 baseline、active Candidate」
- 问题：同一“比较参照的模型状态”在同文件内分别称基准、基线、baseline、base model；“基线”在模型语境与 Git 语境（实施基线）同词异义。
- 待决：模型比较基准统一为「基准模型」或英文 baseline；区分“基准”（模型）与“基线”（Git 提交）的边界；“空基准”是否为正式概念。

#### B-9 决策记录机制（Decision Record / Decision Recording / design-record）（8分片/9条）

- 现有写法：Decision Recording（英文，作机制名）；Decision Record（英文，作记录名）；决策记录、决策记录机制（中文）；设计记录（个别）；链接文本 Decision Recording 与目标 id `design-record` 并用。
- 代表证据：`design-record.md:7`「Decision Recording 是在模型构建和项目演进中共同维护…的协作机制」；`explore-brainstorming.md:272`「通过 CLI 维护 Decision Record」；`propose-role.md:14`「可通过 CLI 维护Decision Record」；`propose.md:166`「Propose SHALL 在入口读取[Decision Recording](element:design-record) 的共享指导」
- 问题：协作机制（Decision Recording）、记录（Decision Record）与链接目标 id `design-record` 三者混用；`design-record.md:44` 以 Decision Recording 作 SHALL 主语，机制与制品边界不清；定义层级未收录该名。
- 待决：区分机制名与记录名并分别定名；链接文本与目标元素 title 统一；英文或中文写法保留哪一套。

#### B-10 Change 的中英指称与状态词（活动 Change / active Change / 制品 / C 代号）（8分片/9条）

- 现有写法：Change（英文，定义层级名）；变更、Change 制品、制品、文件、呈现制品（中文，指同一对象的不同层面）；活动 Change / active Change / 查看中的 Change（状态词，中英并用）；已归档 / archive；字母代号 C、C1、C2（指 Change 或提交状态，同一字母两义）；Change 名 / Change ID / `<change-name>`。
- 代表证据：`full-model-view.md:28`「active Candidate 或活动 Change 的 Expected Semantic Model」；`validation-commands.md:33`「报告 unknown active change」；`.xirang/model/elements/apply-quality-integration.md:70`「两组并行审查 C1」；`.xirang/model/elements/change-closure.md:36`「C 含已有旧版呈现文件」
- 问题：同一状态概念在同一句内混用“active”与“活动”；字母 C 在 agent.md 指 Change、在 apply-quality-integration 指提交或受审状态，同一字母两义；制品与文件、呈现制品的边界未定义。
- 待决：确定“活动 Change”与 active Change 的中英对应；字母代号 C 是否禁用或另定；“制品”“文件”“呈现制品”各自的适用范围。

#### B-11 Propose / Proposal / 提案（阶段名与制品名）（7分片/9条）

- 现有写法：Propose（阶段名，英文，大写 PROPOSE 亦见）；Proposal（制品名，如 `proposal-document`）；proposal.md（文件名）；提案、提议（中文，指同一或相近对象）；Propose Workflow / Workflow（阶段内的执行主体）。
- 代表证据：`xirang-definition.md:275`「Propose 是 Intent-first Path 的收成阶段」；`proposal-document.md:7`「Proposal 是说明一次演进的价值、目标、边界及影响的计划文档」；`proposal-document.md:14`「`proposal.md` SHALL 让未参与讨论的用户仅阅读本文件即可判断提议是否符合其意图」；`propose-workflow.md:39`「声明 PROPOSE 只写目标 Change 制品」
- 问题：同一词“Proposal”分别指制品文件、制品元素与“计划文档”，“Propose”与“Proposal”同形近义；定义层级未收录 Proposal 概念，“提案”与 Change Plan 的包含关系未说明；Propose 的产出超出“提案”（完整 Semantic Delta 与 Change Plan）。
- 待决：阶段名（Propose）、制品名（Proposal / proposal.md）与“提案”三者是否各定一义；“提案”与 Change Plan 的关系；Propose 产出的名称。

#### B-12 目标（Goals / 改进目标 / 实施目标）一词多义（7分片/8条）

- 现有写法：目标（指改进目标、实施目标或目标模型，同文件多义）；改进目标；实施目标；Goals（英文标题与组名，如 `## Goals`）；目标语义；实现目标（同指实施目标，1 处）。
- 代表证据：`.xirang/model/elements/apply-quality-integration.md:22`「按提案中相对独立的改进目标名称分组」；`.xirang/model/elements/change-formation.md:30`「没有实施目标时明确无目标」；`validation-commands.md:50`「`## Goals` 后至少一个实施目标」；`post-propose-validation.md:16`「声明 `## Goals: none` 时」
- 问题：同一个“目标”在同一文件内分别指改进目标（提案中的一项改进）、实施目标（Goals 中的任务目标）与目标模型，且中英文 Goals 与“目标”并用，读者需依赖上下文区分。
- 待决：为“改进目标”“实施目标”“目标模型”各定专名；`Goals` 标题是否保留；“实现目标”与“实施目标”是否合并。

#### B-13 提升 / promotion（Candidate 替换正式模型的动作）（7分片/9条）

- 现有写法：提升（如“原子提升”“提升正式模型”）；promotion / Promotion（英文，正文与标题混用）；promote（命令名）；模型提升（个别）；Candidate 原子提升（标题）。
- 代表证据：`candidate.md:21`「- **Candidate 原子提升**」；`cli.md:16`「Agent 需要查询、校验、同步、提升或归档时」；`deterministic-operations.md:46`「Candidate promotion SHALL 在用户确认精确版本后原子整体替换正式模型」；`internal-agents.md:7`「提升正式模型」
- 问题：同一动作在同一文件内标题写“提升”、正文写 promotion；“提升”一词未定义，且与“替换为正式模型”的实际动作对应较弱。
- 待决：统一为「提升」或 promotion，或统一为「替换为正式模型」等描述；命令名 `promote` 与中文描述的对应；“原子”修饰是否保留。

#### B-14 交付（一词多义）（7分片/7条）

- 现有写法：交付（动词与名词并用）；义项包括：成果单元（“交付整体”）、收束动作（“交付或放弃”）、受托者交回成果（“交付 `opinion.json`”）、输出结果（“交付警告”“交付可定位诊断”）、模式名（`交付（default）`）、分发文件（“交付于 references”）。
- 代表证据：`.xirang/model/elements/change.md:14`「以一项或多项改进为交付整体」；`agent-exchange.md:30`「受托者在同目录交付 `opinion.json`」；`global-config.md:40`「非法 JSON 时返回默认值并交付警告」；`change-archive.md:20`「**交付（`default`）。**」
- 问题：同一动词分别指成果单元、收束动作、交回成果、分发、输出，读者需靠上下文判断；与“交接”“归档”的边界也不清。
- 待决：为各义项选定专名并定义，或保留“交付”但限定某一义项；“交付整体”等名词用法是否保留。

#### B-15 Build（Semantic Model Build / Project Build 的简称）（6分片/7条）

- 现有写法：Build（裸用，指过程、阶段或 Agent 身份）；Project Build（定义层级名）；Semantic Model Build（定义层级名）；首建、初始 Build、首次 Build（指首次建模）；Build invocation、xirang-build（工具适配名）；选项“基于当前模型构建”“重新构建”。
- 代表证据：`agent-workbench-projection.md:80`「Build 可通过 Candidate 编写、校验、确认与提升推进」；`xirang-definition.md:58`「5. Project Build」；`.xirang/model/elements/agent.md:22`「进入 Build 可编写并校验 Candidate」；`workspace-init.md:22`「Project Build 使用 xirang-build」
- 问题：定义层级有 Semantic Model Build 与 Project Build 两个名，正文多处裸用 Build，读者无法判断指哪一个；同一文件内 Build 与 Project Build 交替。
- 待决：规定裸用 Build 时必须写全称，或允许简称并定义；“首建 / 初始 Build / 首次 Build”是否统一；Build 选项名（“基于当前模型构建”与“基于当前 Xirang 构建”）是否统一。

#### B-16 条目 / Entry / 操作（变化项的称呼）（6分片/6条）

- 现有写法：Entry / Entries（英文，如 Semantic Delta Entry）；条目（中文）；操作（如“多条操作”）；entries（英文小写，如 diff entries）；修改语（ADDED / MODIFIED / REMOVED 的类别名）；节点、对象（同指变化项，个别）。
- 代表证据：`xirang-contract.md:158`「一个文件可以承载多个属于不同 entity type 的 Entry」；`diff-overview-navigation.md:22`「将 diff entries 按 Elements、Relationships」；`neovim.md:25`「关系文件包含多条操作时」；`.xirang/model/elements/semantic-delta.md:22`「空差量的完成标记不属于 Entries」
- 问题：同一组变化项在同一文件中分别称 Entry、条目、操作、节点；ADDED/MODIFIED/REMOVED 的类别名在“修改语”与“操作”之间切换。
- 待决：统一为“条目”或保留 Entry 作专名；“修改语”与“操作”是否二选一；单复数与大小写的写法。

#### B-17 生硬直译与拗口短语（单条，各不相同）（6分片/8条）

- 现有写法：雏形（“Change 雏形”）；生成面（“Reviewer 生成面”）；父级必要的 Skip（生造短语）；导入每次实际交付；降为 / 降级（格式转换用语，与“降级”投影用语同词）；完整计划与差量（译名）；编成匹配 Delta、以位置存在（拗口动宾）；推定通过（口语化）。
- 代表证据：`xirang-definition.md:247`「先通过 Explore 澄清意图、范围与影响并形成 Change 雏形」；`implementation-first-path.md:14`「Snack 对照确认意图、模型及实现证据形成完整计划与差量」；`internal-subagent-generation.md:24`「Reviewer 生成面 SHALL」；`quality-aware-instructions.md:40`「删除父级必要的 Skip 后两者均为 `blocked`」
- 问题：各条的生硬或拗口点互不相同，替换候选也各异，无法合并为一个用词决策；“降级”同时用于格式转换与投影失败。
- 待决：逐条确定替换词（输入候选如“草稿”“交付格式”“缺少父级所需的跳过记录”“不视为通过”），或由术语表统一规定。

#### B-18 Design / Design Summary（设计与设计摘要）（5分片/6条）

- 现有写法：Design Summary（全称，标题用）；Summary（裸用简称）；设计、设计依据（中文）；design / Design（制品名，如 `design.md`，与 ID 同形）；记录摘要（个别）。
- 代表证据：`design-exploration.md:40`「形成不持久化的 Design Summary」；`design-exploration.md:58`「不得仅依赖最近对话或记录摘要」；`post-propose-validation.md:14`「确认的 Design Summary」；`artifact-graph.md:111`「只有 `proposal.md` 时，design 可推进而 semantic-delta 仍被 design 阻塞」
- 问题：同一对象在标题写 Design Summary、正文写 Summary、其他处写“设计依据”；“记录摘要”与 Design Summary 的所指未界定；`design` 同时是制品 ID 与文件名。
- 待决：统一 Design Summary 的全称与简称；“设计依据”是否与之同指；制品 ID（design）与文件（design.md）的写法是否区分。

#### B-19 Required Corrections / 修正 / 修正组（5分片/6条）

- 现有写法：Required Corrections（英文，标题与正文夹用）；修正（中文，同段多次）；修正组；待办修正；corrections（JSON 键名，个别）。
- 代表证据：`change-archive.md:27`「Goals 或 Required Corrections 有待办」；`list-command.md:20`「Goals 沿用顶层口径，不把修正或子项加入分母」；`tasks-document.md:54`「可接一个非空的 `## Required Corrections`」；`review.md:45`「实施目标与 Required Corrections 均应已完成」
- 问题：同一对象在定义句用英文全称，在规则句用中文“修正”，在 JSON 键名用 corrections，同段内未统一；中文句中直接嵌入英文专名。
- 待决：统一为 Required Corrections 或「修正」之一（并定义修正组的单位）；JSON 键名 corrections 是否随之统一。

#### B-20 Tasks / tasks.md / 任务文件（5分片/5条）

- 现有写法：Tasks（英文，链接文本与标题）；tasks.md（文件名）；任务文件（中文）；任务、清单（个别）；tasks-document（链接目标 identity）。
- 代表证据：`apply.md:32`「### Section: 遵循现有 Tasks 安排」；`change-archive.md:30`「先提示 `tasks.md` 中已勾选目标数与目标总数」；`.xirang/model/elements/change-plan.md:20`「### Section: Tasks 安排待执行工作」；`snack-workflow.md:113`「依次调和 `proposal.md`」（同段并列 `tasks.md`）
- 问题：同一制品在同一文件的同一段内分别称 Tasks、tasks.md、任务文件、清单；链接的 identity（tasks-document）与中文译名未对应；“Change Plan 的组成”是否包括 Tasks 未统一说明。
- 待决：确定中文译名（任务文件 / Tasks）并与文件名 tasks.md 对应；“清单”是否作为同义词保留。

#### B-21 Realization（落实过程）及“维”的称呼（5分片/5条）

- 现有写法：Realization（英文，定义层级名，标题用）；落实过程 / 落实过程维（中文，定义层级括注与“维”）；落实维度；realization-process（identity 父引用）；Perspective（元素定义句用语）。
- 代表证据：`xirang-definition.md:227`「Realization 是息壤的落实过程维」；`AGENTS.md:10`「## Realization（如何落实用户意图）」；`delivery-validation.md:5`「parent: realization-process」；`realization.md:7`「Realization 是将项目意图落实为项目状态的 Perspective」
- 问题：同一概念在定义层级括注为“落实过程”，在项目说明（AGENTS.md）括注为“如何落实用户意图”；元素定义句用 Perspective，定义层级中未出现该词；“落实过程维”读来不顺。
- 待决：统一中文释义（“落实过程”或“如何落实”）；“维”与“视角（Perspective）”保留哪一个；identity 父引用 realization-process 与中文名的对应。

#### B-22 含糊或口语化的单条用语（5分片/6条）

- 现有写法：同机制影响（“查证整轮发现和同机制影响”）；只读预览（“只读预览不作为制品”）；混合正式记录（“该混合正式记录”）；绑定（“绑定、层级决策…无法从授权 source 确定”，个别）；普通（`--json` 的“普通”模式）；调用模式（“诊断按调用模式交付”）。
- 代表证据：`xirang-definition.md:299`「查证整轮发现和同机制影响」；`.xirang/model/elements/change.md:18`「只读预览不作为制品」；`optimization.md:14`「该混合正式记录可能出现在 `changed-files` 中」；`.xirang/model/elements/show-command.md:70`「普通 --json 从 data 取得概况」
- 问题：上述用语各自指代不清（如“混合正式记录”不知指哪种记录，“普通”与“调用模式”无定义），读者需推断其所指；各条替换词各不相同。
- 待决：逐条明确所指并改写；输入候选如“同一根因的影响”“合并了质量评价与优化交付的记录”“不带 --review 的 --json”。

#### B-23 实施基线 / 起点 / 工作起点（Git 提交基准）（4分片/4条）

- 现有写法：实施基线（如“以实施基线……区分下列情况”）；起点、原委派起点、原优化起点（同指基准提交）；工作起点、优化起点；实施 HEAD、起止提交（个别）；Candidate 起点（模型初始化，与 Git 起点同词异义）。
- 代表证据：`optimization-execution.md:20`「以实施基线、Git、Quality 和本次 Exchange 区分下列情况」；`optimizer-protocol.md:44`「在原委派起点之上提交」；`.xirang/model/elements/semantic-model-build.md:21`「选择探索范围与 Candidate 起点」；`workspace-commands.md:74`「实施基线为 A，当前 HEAD 为 B」
- 问题：同一 Git 基准提交在多处分别称实施基线、起点、优化起点、工作起点、HEAD；“Candidate 起点”与该概念同词异义。
- 待决：统一 Git 基准提交的名称（如“实施基线”）并定义；“Candidate 起点”是否改称；“HEAD”是否在规范中保留为专名。

#### B-24 变更 / 变化 / 改动（动作与结果）（4分片/4条）

- 现有写法：变更（如“变更叙述”“本次已变更”“变更收束”）；变化（如“变化对象”“变化项”）；改动（如“对象级改动列表”“改动有目标”）；修改、修正（同段同指）；演进（指 Change 的目的）；Change 与“变更”并用。
- 代表证据：`xirang-definition.md:113`「不包含相对于其他模型状态的新增、修改、删除等变更叙述」；`cli.md:94`「对象级改动列表」；`project.root.md:7`「承载新的演进意图的 Change」；`.xirang/model/elements/reviewer-protocol.md:20`「复审定位指定的修正或优化改动」
- 问题：同一种“模型或代码的改变”在不同段落分别称变更、变化、改动、修改、修正；“变更”与作为单元的 Change 同形相邻，易混淆。
- 待决：统一“改变”一义的用词（如“变更”或“改动”）；“演进”与 Change 的关系；“变更”与 Change 的区分。

#### B-25 产出 / 输出 / 送达 等动词（4分片/4条）

- 现有写法：生产（如“生产与执行 Semantic Delta”）；交付（如“独立探索交付 Design Summary”）；生成、输出、写出、编写（制品生成）；送达（指导内容到达 Agent）；呈现、展示、返回、显示、打印（CLI 结果输出）。
- 代表证据：`xirang-definition.md:223`「帮助 Agent 生产与执行 Semantic Delta」；`explore.md:7`「独立探索交付 Design Summary」；`extension-mechanism.md:22`「送达方式与位置」；`.xirang/model/elements/show-command.md:7`「以文本或 JSON 同样呈现编译后的概况」
- 问题：同一“生成或交出一项成果”的动作在不同位置分别用生产、生成、输出、交付、送达、呈现；“生产”为直译感较强的写法。
- 待决：区分“Agent 产出制品”“CLI 输出结果”“送达 Agent 的指导内容”三类动词并各定一词；或统一为一词。

#### B-26 中文句中直接嵌入的英文词（4分片/4条）

- 现有写法：entity type、identity（未译）；payload（未译）；Stage entry、decision tiers（英文结构词）；Section、Propose、Explore（阶段或结构名，首次出现未说明）；ready / blocked（英文状态词）；valid Candidate、structurally valid Candidate（英文修饰）。
- 代表证据：`.xirang/model/elements/semantic-delta-entry.md:7`「由修改语、entity type 与 identity 构成」；`skill-generation.md:73`「common 的 Stage entry SHALL」；`post-propose-validation.md:16`「识别需落实的 Section 或被移除宿主的覆盖缺口」；`artifact-graph.md:7`「完成状态检测、ready/blocked 查询与完成检查」
- 问题：英文术语直接入中文规范句，读者需对照英文才能理解；“Section”在正文中指定义元素结构，首次出现未说明，且其他分片中同形词含义可能不同。
- 待决：对每个嵌入英文词决定译名，或保留并首次注释；或建立“英文术语保留规则”。

#### B-27 Explore / 探索（阶段名）（3分片/3条）

- 现有写法：Explore（英文阶段名，标题与正文）；探索、独立探索（中文）；设计探索（与 Design Exploration 的中文称呼）；探索入口（个别）；“探索”与 Explore 同段并用。
- 代表证据：`arch-search.md:35`「可从获授权的项目证据继续探索，无需先 Build」；`propose-workflow.md:75`「需要设计探索时返回 Explore」；`tool-invocation-references.md:42`「#### Acceptance Case: 返回探索不新增权限」
- 问题：同一阶段名在同一句或同一 Acceptance Case 内分别写作“探索”与 Explore；“设计探索”与 Explore 是同一阶段还是子层概念未区分。
- 待决：阶段名统一为 Explore 或“探索”；“设计探索”是否与 Explore 同指。

#### B-28 阶段 / 工作流 / Stage / Activity / Snack（层级名）（3分片/4条）

- 现有写法：阶段（中文，如“六个阶段 skills”）；工作流 / workflow（如“处理固定工作流集合”）；Stage、Activity（英文，定义层级 1–78 行未出现）；推荐阶段、形成阶段（修饰语）；Snack（阶段名，全文无释义）。
- 代表证据：`xirang-definition.md:229`「推进过程中的 Activity 或 Stage 在自身层级完整描述」；`.xirang/model/metamodel/responsible-for.md:6`「指向其承担职责的 Activity 或 Stage」；`xirang-definition.md:285`「Snack 是 Implementation-first Path 的形成阶段」；`workspace-update.md:7`「处理固定工作流集合」
- 问题：同一组固定 skill 在 init 中称“阶段”、在 update 中称“工作流”；Activity、Stage 未入层级；Snack 的命名理由未给出。
- 待决：确定“阶段”“工作流”“Stage”“Activity”的关系与对应层级；Snack 是否补释义。

#### B-29 目标模型 / Expected Semantic Model（3分片/3条）

- 现有写法：Expected Semantic Model（全称）；Expected（简称，如“Expected 与 Build Candidate 无此字段”）；目标模型；目标语义；目标状态；Candidate 目标模型（个别）；target sources（英文，个别）。
- 代表证据：`apply.md:14`「以 Expected Semantic Model 为项目目标状态」；`design-record.md:65`「持续要求直接核对 Expected Semantic Model」；`web.md:378`「Browser 呈现 Candidate 目标模型」
- 问题：同一目标状态在不同分片分别称 Expected Semantic Model、Expected、目标模型、目标语义、Candidate 目标模型，中英并用，全称与简称未声明。
- 待决：统一全称与中文名，并声明简称 Expected 是否允许；“目标语义”与“目标模型”是否同指。

#### B-30 修订 / 修正（动词，设计级与实现级）（3分片/3条）

- 现有写法：修订（设计级，须经 Propose）；修订（实现级，如“修订 G2 的实现”）；修正（直接处理的小改动，如“简单修正直接处理”）；修正不符的一方；语义修订建议。
- 代表证据：`.xirang/model/elements/apply-quality-integration.md:29`「已确认意图足以确定的修订经 Propose 落实并说明」；`.xirang/model/elements/agent.md:97`「修订 G2 的实现，重新验证受影响的导出及 G3 的读取」；`.xirang/model/elements/change.md:22`「依据已确认意图修正不符的一方」；`.xirang/model/elements/reviewer.md:22`「对现行目标的符合性评价与语义修订建议分开交付」
- 问题：“修订”在设计级与实现级含义不同；“修正”与“修订”的界限不清，同词可指不同层级的改动。
- 待决：区分“修订”（设计级）与“修正”（实现级）并定义边界；或统一为一词。

#### B-31 Formation / 形成（阶段名与动作）（3分片/3条）

- 现有写法：Formation（英文阶段名，如“Intent-first Formation”）；形成（动词，与阶段名同段并用）；形成路径、Formation Path（路径名）；formation（status 中的小写键名）。
- 代表证据：`.xirang/model/elements/change-formation.md:24`「**Intent-first Formation**」；`intent-first-path.md:16`「Agent 先进入 Formation」；`.xirang/model/elements/snack.md:20`「在 Formation 内完成必要审查与确认」；`.xirang/model/elements/status-command.md:20`「**formation**」
- 问题：同一阶段在同段内既写 Formation 又写“形成”；路径名同时称 Path、Formation、形成路径；status 中的键名为小写 formation。
- 待决：阶段名保留英文或统一中文；路径名（Path / Formation Path）是否统一；“形成”作动词与阶段名的区分。

#### B-32 视图与派生视图名（Full Model / Element View / Authored View / overlay）（3分片/5条）

- 现有写法：Full Model（派生视图名，定义层级未收录）；Model View、Change-derived Views（定义层级名）；Element View（候选视图）；Authored View（旧独立 route）；diff overlay 与“叠加”（同一概念两写）；非 baseline Model（个别）。
- 代表证据：`.xirang/model/elements/view-composition.md:14`「由被浏览 Model 实例确定性派生的 Full Model」；`full-model-layout-selection.md:29`「其他 Element View 候选 SHALL 保留既有 `unflatten`」；`authored-views.md:101`「旧独立 Authored View route SHALL NOT 作为另一种呈现入口继续存在」；`full-model-view.md:80`「不添加 diff overlay」
- 问题：派生视图名未与定义层级（Model View / Change-derived Views）对应；“旧 route 继续存在”以变化过程写法描述规范，与定义层级中“Element Contract 不得叙述变化过程”的约束不一致（`xirang-definition.md:117`）；overlay 在同一文件中英文与“叠加”并存。
- 待决：派生视图统一名称；diff overlay 的译名；“旧……继续存在”的规范写法（输入候选：不存在独立的 Authored View 路由）。

#### B-33 跳过 / 取消 / Skip（3分片/3条）

- 现有写法：跳过（如“用户只跳过一项验证”“跳过决定”）；取消（如“G1 取消导出”“仅取消一次验证”）；[-] 状态；Skip、Skip 原因（英文标签与字段）；已跳过（状态描述）。
- 代表证据：`.xirang/model/elements/post-propose-validation.md:58`「G1 取消导出」；`.xirang/model/elements/tasks-document.md:58`「[-] 仅适用于用户明确取消的工作」；`validation-commands.md:54`「保留原字段和 Skip 原因」；`validation-commands.md:64`「对照当前承诺和已记录的跳过决定」
- 问题：同一“不做某项工作”的状态在正文分别称取消、跳过；Skip 字段与“跳过决定”并用；“取消”与“跳过”在 `[-]` 状态下的语义界限未说明。
- 待决：统一为“跳过”（标签 Skip）或“取消”；或区分适用（如用户取消的工作用“取消”，依据某项理由不做的用“跳过”）。

#### B-34 检出 / checkout（实施工作副本）（2分片/3条）

- 现有写法：实施检出（中文）；实施 checkout、checkout（英文，同段并用）；独立检出、干净的独立 detached 检出（个别）；受审检出（本分片造词）；linked worktree（同指，英文）。
- 代表证据：`agent-exchange.md:20`「实施检出与独立审查检出」；`agent-exchange.md:24`「若当前 checkout 是尚未写入 Change 隔离记录的 linked worktree」；`review.md:35`「使用干净的独立 detached 检出」；`review.md:35`「主 Agent 在受审检出创建委派」
- 问题：同一 Git 工作副本在同段内分别称检出、checkout、worktree；“受审检出”“实施检出”为本分片造词，与“工作区 / 工作树”等 Git 术语未对应。
- 待决：统一“检出”与 checkout 的对应；“受审检出”等造词是否保留；detached、HEAD 等 Git 术语是否在规范中出现。

#### B-35 Reference / 参考文件 / 指导 / 指引（2分片/2条）

- 现有写法：references（内置参考文件目录）；reference、参考文件（英文与中文）；指导（如“完整静态指导”“修正复审指导”）；指引（如“交付一致的静态指引”）；静态提示词（个别）。
- 代表证据：`agent-workbench-projection.md:34`「内置 references SHALL 唯一交付于项目根 `.xirang/references/<组>/<名>.md`」；`instruction-loader.md:7`「静态提示词的指令响应」；`instruction-loader.md:56`「静态交付 SHALL 不嵌入」；`instruction-loader.md:72`「交付一致的静态指引」
- 问题：同一交付文件（references 下的 md）在同一分片内分别称 reference、参考文件、指导、指引、静态提示词；“交付”也用于分发该文件。
- 待决：统一名称（参考文件 / 指导 / 指引 之一）；reference 是否作为专名保留。

#### B-36 Change Structural Definition（结构定义 / 结构内容 / 结构目标）（2分片/2条）

- 现有写法：Change Structural Definition（英文，定义层级名）；结构定义；结构内容；结构目标；change-structural-definition.md（文件名）。
- 代表证据：`xirang-definition.md:251`「用户选择先处理 Change 的结构定义时」；`xirang-definition.md:253`「以其中已确认的结构内容为依据推进设计」；`xirang-definition.md:263`「持久化表达用户已确认的当前完整结构目标」；`xirang-definition.md:265`「Change Structural Definition 以受 CLI 管理的隐藏文件持久化」
- 问题：同一对象在同一定义文件的相邻段落中分别称结构定义、结构内容、结构目标，且与正式名 Change Structural Definition 不同步。
- 待决：统一为正式名或中文名；“结构目标”是否与“目标模型”区分。

#### B-37 Element Declaration / Declaration / 单元（2分片/2条）

- 现有写法：Element Declaration（定义层级名）；Declaration（简称）；Declaration Definition（把 Declaration 与 Definition 合为一名）；Declaration Entry；单元（指 Element 源文件）；Element（小写 element 对象）。
- 代表证据：`.xirang/model/elements/section.md:24`「只复述 Declaration Definition 或 sibling Sections」；`xirang-contract-delivery.md:30`「`.xirang/model/elements/` 单元构建 identity→content 索引」
- 问题：同一对象在不同分片分别称 Element Declaration、Declaration、Declaration Entry、单元；“Declaration Definition”把两个概念合为一名；“单元”与 Element 源文件的对应未说明。
- 待决：确定 Element Declaration 的规范名与简称；“单元”是否作为 Element 源文件的中文名。

#### B-38 交接（Handover）（2分片/2条）

- 现有写法：交接（如“交接继续开发”“交接条件”）；交接文件、受管交接文件；交接（指移交下一阶段）；交付（同指交出成果，另见“交付”条目）。
- 代表证据：`agent-exchange.md:40`「工作资料不得覆盖受管交接文件」；`explore.md:85`「影响当前目标且需要用户裁决的未决决策 SHALL 阻塞交接」；`explore-brainstorming.md:254`「总结关口与交接由项目根 `.xirang/references/explore/summary.md` 承载」
- 问题：“交接”指向下游阶段的移交，与“交付”的成果交回义交叉；“交接”在文中未定义。
- 待决：交接与交付的边界及各自定义；“交接文件”是否改称。

#### B-39 候选 / 机会 / 建议（非 Candidate 义的待评估线索）（2分片/2条）

- 现有写法：候选（如“候选信号”“列为候选”）；机会（`opportunities`）；推荐（`recommendation`）；建议（补全结果，如“动态建议”）；suggestions（英文，代码语境）。
- 代表证据：`optimizer-findings.md:21`「只读交付使用 `opportunities` 和 `recommendation`」；`optimizer-smells.md:16`「视为候选信号」；`completion-command.md:18`「动态建议区分普通活动 Change」；`completion-command.md:142`「动态 provider SHALL 返回空 suggestions」
- 问题：同一类“待评估的线索”在不同文件分别称机会、候选、候选信号、建议；英文 suggestions 与中文“建议”并用；“候选”与 Candidate 同形，易混淆。
- 待决：统一为“机会”“候选”“建议”之一；或限定“候选”不用于非 Candidate 义。

#### B-40 校验 / 核实 / 核对 / 复核 / 审阅（检查类动词）（2分片/2条）

- 现有写法：校验（如“交付应用通过校验的目标”）；核实（如“交付 SHALL 在一次调用内核实 Delta”）；核对（如“按 ... 核对完整性”）；复核（如“计划一致性复核”）；审阅（如“审阅生效差异”）；检查（个别）。
- 代表证据：`.xirang/model/elements/change-closure.md:24`「交付 SHALL 在一次调用内核实 Delta」；`.xirang/model/elements/change-closure.md:18`「按 ... 核对完整性」；`post-propose-validation.md:12`「### Section: 计划一致性复核」；`post-propose-validation.md:31`「审阅生效差异」
- 问题：同类检查动作在同段或相邻句中分别称校验、核实、核对、复核、审阅，未区分语义差别。
- 待决：约定检查动作的基本用词及区分（如机器校验与人或 Agent 复核）并定义。

#### B-41 阶段切换动词（交 / 转 / 经 / 返回 / 进入）（2分片/2条）

- 现有写法：交 Propose（如“交 Propose 记录”）；转 Explore（如“转 Explore”）；经 Propose 落实；返回 Explore；进入阶段（个别）。
- 代表证据：`.xirang/model/elements/apply-role.md:24`「直接取得的设计裁决交 Propose 记录」；`.xirang/model/elements/apply-quality-integration.md:36`「选项清楚时直接请用户裁决，需要探索时转 Explore」；`propose-role.md:24`「需探索时转 Explore，已明确的内容不重复询问」
- 问题：同一“进入另一阶段”的动作有交、转、经、返回、进入等写法；动词与阶段名组合不统一，且是否已完成该阶段工作不清。
- 待决：统一为一组固定动词（如“转入”）；是否区分“移交记录”与“转入阶段”。

#### B-42 无差量标记 `.delta-noop`（2分片/2条）

- 现有写法：`.delta-noop`（标识符）；无差量标记；空标记；完成标记；无差量声明；无差量（分区为空时的说法）。
- 代表证据：`artifact-workflow-commands.md:22`「任一分区的差量或 `.delta-noop` 可满足」；`artifact-graph.md:104`「无语义差量时的完成标记为 .delta-noop」；`arch-validate.md:71`「不把明确的 `.delta-noop` 无差量声明当作空操作块」；`validation-commands.md:143`「#### Acceptance Case: 目标格式与无差量声明」
- 问题：同一标记在不同文件分别称标记、空标记、完成标记、无差量声明；“无差量”与 `.delta-noop` 的对应未说明。
- 待决：统一标记的称呼（如“无差量标记 `.delta-noop`”）；“无差量”与“空 Delta”是否同义。

#### B-43 Selection / Mode（视图选择状态与展示模式）（1分片/2条）

- 现有写法：View Selection、Model Selection、Change Selection（英文后缀式）；Change selections（小写 s，同文件）；Presentation Mode、mode（展示模式，大小写不一）；expected model fingerprint（英文）。
- 代表证据：`xirang-projection-service.md:110`「SHALL NOT 依赖 Change Selection 的 reserved identifier」；`xirang-projection-service.md:177`「普通 Browser 的 View 与 Change selections 保持不变」；`xirang-projection-service.md:110`「根据 View Selection、Model Selection、Presentation Mode、focus、expanded set 与 expected model fingerprint 确定当前可见 projection」
- 问题：一组选择状态以“Selection”后缀命名，同时又用 Mode / mode 表示展示模式；Change 选择一处单复数不一（Change Selection / Change selections）。
- 待决：统一选择状态的命名方式；“Presentation Mode”与“mode”的简称是否允许。

#### B-44 旧 Change（升级前 / legacy）与 Change 存放位置（1分片/2条）

- 现有写法：升级前已经存在的活动 Change；旧同名归档历史；legacy Change（英文）；Change 根（存放 `.change-instance-id` 的位置）；当前 Change 目录；Change 目录（同指 Change 存放位置）。
- 代表证据：`agent-exchange.md:24`「对于升级前已经存在且缺少 identity 的活动 Change」；`agent-exchange.md:62`「尚无 `.git-isolation.json` 的 legacy Change」；`agent-exchange.md:24`「保存在 Change 根的 `.change-instance-id`」；`agent-exchange.md:58`「identity 文件写在当前 Change 目录」
- 问题：同一批升级前遗留的 Change 在同一文件中分别称升级前已存在、旧、legacy；同一存放位置分别称 Change 根、当前 Change 目录、Change 目录。
- 待决：确定“遗留 Change”的规范名；确定 Change 存放位置的规范名。

#### B-45 验收条目与配置条目的称呼（键 / 字段；Acceptance Case 层级）（1分片/2条）

- 现有写法：未知键（如“不是合法键时报 `CONFIG_KEY_UNKNOWN`”）；未知字段（如“无扩展归属的普通未知顶层字段”）；键、字段；Key Acceptance Cases（标题）；Acceptance Case（验收单位，全文统一）。
- 代表证据：`config-command.md:56`「不是合法键时报 `CONFIG_KEY_UNKNOWN`」；`config-command.md:73`「无扩展归属的普通未知顶层字段」；`completion-command.md:26`「### Section: Key Acceptance Cases」；`config-command.md:93`「以下 Acceptance Cases SHALL 验证本 Contract 的机制」
- 问题：同一类“不认识的配置条目”在同一文件中既称未知键又称未知字段，区别未说明；验收单位的层级名与定义层级（Requirement / Scenario）不对应。
- 待决：区分或统一“键”与“字段”；验收层级是否按定义层级命名。

#### B-46 放弃 / abandon（归档模式名）（1分片/1条）

- 现有写法：放弃（如“归档模式为放弃”）；abandon（英文模式值，extension-mechanism 表）；当前分支与放弃（标题）。
- 代表证据：`git-adapter.md:24`「归档模式为放弃」；`git-adapter.md:69`「当前分支与放弃」；`extension-mechanism.md:63`「注明模式为 abandon」
- 问题：同一归档模式在 git-adapter 称“放弃”，在 extension-mechanism 称英文 abandon，两处未对齐；“放弃”与“丢弃”（`deterministic-operations.md:290`「经授权丢弃的 Record」，该发现已归入 Build 词条）是否同义未说明。
- 待决：统一模式名的中英写法；“放弃”与“丢弃”是否区分。

#### B-47 处置 / 重评 / 收敛（书面评审动词）（1分片/1条）

- 现有写法：处置（如“整轮意见处置”）；重评（如“重评共同机制和方案的适用性”）；收敛（如“判断收敛”）。
- 代表证据：`.xirang/model/elements/apply-quality-integration.md:14`「主 Agent 对受审工作、自查、委派范围、整轮意见处置、后续投入和最终验证负责」；`.xirang/model/elements/apply-quality-integration.md:38`「依据每轮实际进展、问题、风险和继续投入的价值判断收敛」；`.xirang/model/elements/apply-quality-integration.md:52`「重评共同机制和方案的适用性」
- 问题：书面化的评审动词直译感强，读者需回读理解；“收敛”与“收束”形近义异。
- 待决：替换为较常用的词（如“处理”“重新评估”“判断是否收尾”）或保留并定义。

#### B-48 否定规范词（SHALL NOT / 不得 / do NOT）（1分片/1条）

- 现有写法：SHALL NOT（英文规范词）；do NOT（英文，验收条目句首）；不得（中文）；不（中文，如“不覆盖”）。
- 代表证据：`completion-command.md:65`「- do NOT attempt to customize completion trigger behavior」；`completion-command.md:66`「- do NOT override shell-specific navigation patterns」
- 问题：同一文件中否定规范以英文 do NOT 与 SHALL NOT 出现，验收条目中又混入中文；否定词未统一。
- 待决：统一否定规范词（SHALL NOT 或 不得）及大小写。

#### B-49 manifest（迁移清单 / 内容索引）（1分片/1条）

- 现有写法：manifest（指迁移记录，即 history 迁移清单）；manifest（指内容索引，即 identity→content 索引）。
- 代表证据：`workspace-update.md:40`「manifest 记录原始相对路径」；`xirang-contract-delivery.md:30`「identity→content 索引（manifest）」；`xirang-contract-delivery.md:212`「将全部 Element Contract 内容序列化进 manifest」
- 问题：同一英文词在两处分别指迁移清单与内容索引，无统一定义。
- 待决：区分两个 manifest 的名称或定义。

#### B-50 Change Sync / 同步 / sync（1分片/1条）

- 现有写法：Change Sync（元素名，定义句）；同步（中文，如“同步 SHALL 仅作为交付归档的内部操作”）；sync（英文，如“SHALL 阻止 sync”）。
- 代表证据：`change-sync.md:7`「Change Sync 是交付归档内部」；`change-sync.md:62`「SHALL 阻止 sync」；`change-sync.md:67`「同步 SHALL 仅作为交付归档的内部操作」
- 问题：同一元素在定义句、条款与正文分别称 Change Sync、sync、同步。
- 待决：统一元素名的中英与中文译名。

### C. 参与者、质量与协作

Agent 与角色、Internal Agents、Review / Optimization / Quality、Agent Exchange、交互界面与扩展机制。

#### C-1 独立审查活动（Review）的称谓

- 现有写法：Review（英文裸用，如 `review.md:45`）；整体 Review / 整体审查 / 整体评价；独立审查 / 独立评价 / 独立 Review；评估（`apply-quality-integration.md:34`）；审查 / 复审；已审查（`archive-role.md:66`）；Review 评价 vs 独立评价（`optimization.md:14`、`optimization.md:46`）。
- 代表证据：`xirang-definition.md:301`「已取得独立整体 Review 或用户明确要求跳过」；`xirang-definition.md:305`「再另行委派对当前提交的独立整体评价」；`review.md:35`「提前局部审查使用干净的独立 detached 检出」；`archive-role.md:66`「不将未知状态报告为已审查」。
- 问题：同一“独立判断”活动在定义与正文中有 Review、审查、评价、评估、复审等多种叫法，同段内交替出现；Review 另作阶段名（`xirang-definition.md:303`）并与角色词根 Reviewer 并存。
- 待决：统一为一种叫法（例：固定“Review（审查）”首次注释后只用 Review，或全文用“审查”）；或区分“阶段名”与“活动名”并定义边界；“整体 Review”与“整体审查”是否同义需定。

#### C-2 Agent Exchange（Exchange）的称呼与中文释义

- 现有写法：Agent Exchange（定义层级正式名，`xirang-definition.md:67`）；Exchange（正文单用，涉及多个分片）；本地协作空间（`xirang-definition.md:347`，`agent-exchange.md:7`）；本地交接空间（`AGENTS.md:15`，`realization.md:7`）；本地资料 / 本地交接资料（`change-closure.md:7`，`workspace-init.md:66`）；交接资料（`collaboration-structure.md:7`）；本地空间（`agent-exchange.md:40`）。
- 代表证据：`AGENTS.md:15`「扩展知识与本地交接空间」；`xirang-definition.md:347`「Agent Exchange 是原始项目根 `.xirang/exchange/` 下由 Git 忽略的本地协作空间」；`agent-exchange.md:40`「工作资料不得覆盖受管交接文件或写出本地空间」；`change-closure.md:7`「独立的本地资料归档」。
- 问题：定义层级名为 Agent Exchange，正文多省作 Exchange；中文释义在“协作空间／交接空间／交接资料／本地资料／本地空间”间交替，层级中未列“本地资料”。
- 待决：统一正式名与中文释义（例：正文统一用“Agent Exchange（本地协作空间）”后只用其一，或全文只用 Exchange）；或区分“空间”（目录）与“资料”（其中文件）并定义边界。候选：本地协作空间 / 本地交接空间。

#### C-3 Optimization 的称呼（OPT / Optimizer / 优化 / 改进）

- 现有写法：OPT（缩写，未展开，13 个分片）；Optimizer（角色名）；Optimization（阶段名，层级 `xirang-definition.md:50`）；优化 / 优化后复审；改进 / 行为保持改进（`optimization.md:7`）；受托优化（`quality-orchestration.md:7`）；优化者（`agent.md:117`）；Opt（`skill-generation.md:85`）。本词条涉及 14 个分片、18 条发现。
- 代表证据：`apply-quality-integration.md:34`「交由 OPT 评估」；`xirang-definition.md:50`「5. Optimization」与 `xirang-definition.md:66`「5. Optimizer」；`optimization.md:7`「Optimization 是 Quality 中可选的实现改进活动」；`agent.md:117`「不能以自评或优化者的验证代替必要的独立评价」。
- 问题：阶段名 Optimization 与角色名 Optimizer 在层级中并列；正文以未展开的 OPT 作缩写，又与“优化”“改进”“Opt”并用；定义文件中 OPT 仅出现在 `xirang-definition.md:347`，未展开（已 grep 核对）。“改进”与“优化”是否指同一活动，文中未区分。
- 待决：(a) OPT 是否保留为缩写、首次是否展开；(b) 阶段与角色统一用 Optimization / Optimizer 之一，或区分并定义；(c) “优化”与“改进”是否同义。候选：“Optimizer（OPT）”首次展开后统一用一种。

#### C-4 英文术语直接嵌入中文句（未译 / 未首次释义）

- 现有写法：Review、Quality、Exchange 等英文裸词（`apply-quality-integration.md:44`「结合任务、Git、Quality、Exchange 和当前目标确认工作进度」）；Closure / Goals / Required Corrections / Hook（`archive-role.md:44`「核对 Goals、Required Corrections 和子项的实际勾选及原因」）；hunks（`branch-isolation.md:20`「不推测或拆分 hunks」）；guard / fallback / mock / diff（`references-home.md:73`「拟在报错调用方加 guard、fallback 或特例时」）；subagent delegation / workflow skills（`quality-orchestration.md:16`）。本词条涉及 11 个分片、14 条发现。
- 代表证据：`apply-quality-integration.md:44`「结合任务、Git、Quality、Exchange 和当前目标确认工作进度」；`archive-role.md:44`「核对 Goals、Required Corrections 和子项的实际勾选及原因」；`branch-isolation.md:20`「不推测或拆分 hunks」；`participants.md:7`「并通过 Interaction Surfaces 完成查询、投影与确定性操作」。
- 问题：中文规范句中直接嵌入未译英文术语或实现词，部分未在任何定义中解释（如 guard、transform、reconciliation、authoring、occurrences）；同一概念有时英文、有时中文；实现词（hunk、mock、diff）外泄到规范正文。
- 待决：对每类词逐一决定“保留英文并首次注释”或“统一中文译名”；候选：guard→守卫，hunk→变更块，surface→命令界面（需先定与“交互界面”的关系）。

#### C-5 Quality 阶段 / 记录的指称

- 现有写法：Quality（阶段名，`quality.md:7`）；Quality 记录 / 活动 Quality 记录（`list-command.md:24`）；正式记录 / 正式历史 / 正式质量历史（`quality-writeback.md:18`，`quality-writeback.md:7`）；质量评估（`change-implementation.md:16`）；质量记录（`change.md:18`）；`.quality.json`（`xirang-definition.md:297`）。本词条涉及 10 个分片、13 条发现。
- 代表证据：`quality.md:7`「Quality 是 Change Implementation 中独立评估实现…的阶段」；`quality.md:14`「结合 Git、任务、Quality 与 Exchange 核实已完成的工作和可复用的依据」；`quality-writeback.md:18`「正式记录的格式为 `schemaVersion: 7`」；`workspace-commands.md:7`「基线记录与正式意见导入由 Quality 命令承担」。
- 问题：Quality 与“质量”在同一文件或同一句内并用；同一名称 Quality 在同一文件内既指阶段（`quality.md:7`），又指数据来源“记录”（`quality.md:14`），还被用作命令组名（`workspace-commands.md:7`，层级中为阶段名 `xirang-definition.md:295`）；同一对象又称正式记录、正式历史、正式质量历史、质量记录、.quality.json。
- 待决：阶段、数据记录、命令组三者是否分开命名；统一记录的称呼（Quality 记录 / 质量记录 / 正式质量记录 择一）；Quality 与“质量”统一为一种（候选替换：质量、跳过、审阅，）。

#### C-6 identity 与“身份”（稳定标识）

- 现有写法：identity（英文，`xirang-definition.md:95`、`semantic-delta-entry.md:23`）；身份（中文，`xirang-definition.md:109`「稳定身份」）；标识（`candidate.md:32` 作动词）；`identity` 字段名；element-id（introspect 类型值，见 说明）。
- 代表证据：`xirang-definition.md:95`「identity 是引用语义对象的唯一依据」；`xirang-definition.md:109`「它声明 Element 的稳定身份」；`confirmed-design-record.md:48`「保持稳定身份与最新状态」；`arch-validate.md:18`「诊断以 `identity` 字段指明所涉对象」。
- 问题：同一“稳定标识”在中文叙述中写作“身份”，在英文或字段名中写作 identity，同句或同文件内并用；“身份”另指 Agent 角色与扩展名，同词多义（见“身份”一词多义词条）。
- 待决：统一为 identity（英文保留并首次注释），或统一为“身份”（字段名仍为 identity），或区分叙述用“身份”与字段用 identity 并定义边界。候选替换：稳定标识。

#### C-7 hook 点 / hook 内容 / 附加指导（扩展注入机制）

- 现有写法：hook 点（`extends.md:6`「source 在 target 的 hook 点追加知识」）；hook（英文裸用，多分片）；hook 内容（`instruction-loader.md:56`）；附加要求 / 附加义务 / 附加指导 / 追加指导（`project-config-loading.md:42`）；知识 / 指导 / 内容（`extension-mechanism.md:7`「扩展向息壤注入知识的统一机制」）；有效 hook 点 / 合法点（`extension-mechanism.md:57`）；点名 / 点路径（`config-command.md:26`）。本词条涉及 8 个分片、11 条发现。
- 代表证据：`extends.md:6`「source 在 target 的 hook 点追加知识」；`extension-mechanism.md:14`「hook 只追加知识」；`instruction-loader.md:56`「hook 内容」；`project-config-loading.md:42`「hooks 内容是内置指导之外的附加要求」。
- 问题：同一注入机制在“知识／指导／内容／附加要求／附加义务／附加指导”间交替；“点”一词既指 hook 点又指点路径分段（`config-command.md:26` 与 `:28`）；hook 点名（seal、planner、self-review、proposal）与层级概念名（Change Closure、Propose 等）的对应未说明（`config-command.md:165`）。
- 待决：统一注入物称谓（知识 / 指导 / 附加要求 择一）；统一挂接点称谓（hook 点 / 挂接点 / 注入点）；“点”是否仅限 hook 点、点路径另用他词；hook 点名是否与层级名对齐。候选替换：挂接点 / 注入点；附加指导。

#### C-8 角色与阶段的名称对应（Role 后缀 / Archive / Change Closure / Build）

- 现有写法：Explore（活动 / 角色 / workflow，`explore.md:7`，`explore-role.md:7`，`explore-brainstorming.md:18`）；Project Build Role（`project-build-role.md:6`，title）；Propose Role（`propose-role.md:6`，title）；Archive Agent（`git-adapter.md:24`）；Archive（层级 `xirang-definition.md:63`）；Change Closure（层级 `xirang-definition.md:315`）；Build（`business-specification-standard.md:26`）；Project Build（层级 `xirang-definition.md:58`）。本词条涉及 7 个分片、10 条发现。
- 代表证据：`xirang-definition.md:63`「└── 5. Archive」；`xirang-definition.md:315`「## 3. Change Closure」；`project-build-role.md:6`「title: Project Build Role」；`semantic-model-build.md:73`「执行 Project Build」。
- 问题：Explore 在层级中既为活动（`xirang-definition.md:39`）又为角色（`:59`）；层级中 Agent 工作身份与阶段多同名（Explore、Propose、Snack、Apply），但 Archive 对应 Change Closure、Project Build 对应 Semantic Model Build，命名规则不一；title 与规范主语用 Role 后缀，正文又省作单名；`semantic-model-build.md:73` 把角色名 Project Build 当作过程名使用。
- 待决：统一角色名与阶段名的命名规则（是否统一加 Role 后缀；Archive 与 Change Closure 是否为同一对象）。候选：以层级名为准。

#### C-9 口语与省略式表达（只留档 / 穿过 / 深链 / 完成三个 / 换人接续 等）

- 现有写法：只留档（`change-closure.md:7`「放弃只留档」）；穿过（`reviewer-protocol.md:75`「能穿过已有验证的合理回归和证据覆盖到哪一步」）；深链（`reviewer-protocol.md:89`「深链恢复后的页面」）；完成三个（`snack.md:42`「#### Acceptance Case: 四个入口完成三个」）；换人接续（`workspace-commands.md:76`「#### Acceptance Case: 换人接续与普通启动」）；查到要求的结果（`change-implementation.md:14`）；平行日志（`quality-writeback.md:14`「或平行日志」）；按需（`references-home.md:7`「按需加载」）；判断…需要（`optimization.md:46`，语句不通）。本词条涉及 7 个分片、9 条发现。
- 代表证据：`change-closure.md:7`「放弃只留档」；`reviewer-protocol.md:75`「能穿过已有验证的合理回归和证据覆盖到哪一步」；`snack.md:42`「#### Acceptance Case: 四个入口完成三个」；`optimization.md:46`「优化结束时，主 Agent 对累计保留改动判断验证及独立复审需要」。
- 问题：口语或非规范书面说法替代规范用语，词义需靠上下文推断；“按需”在一个文件中多次出现，多数可省略或改为具体判据（`references-home.md`，输入称 10 次以上，已 grep 核对为 10 次）；`optimization.md:46` 句子缺少宾语，读者难以判断主语要判断什么。
- 待决：逐条替换为规范用语，候选：只留档→仅保存记录，穿过→绕过，深链→直接链接打开，完成三个→只完成其中三个，判断…需要→判断累计保留改动是否需要验证与独立复审。

#### C-10 工作面 / 工具表面 / 工具工作面（Agent 集成产物的交付表面）

- 现有写法：工作面（如 `references-home.md:7`「物理同步由工作面整体执行」）；Agent 工作面（`xirang-definition.md:329`）；工具表面（`agent-tool-integration.md:26`）；所选工具工作面 / 受管工具工作面（`workspace-init.md:7`，`workspace-update.md:14`）；工具能力（`tool-invocation-references.md:14`）。本词条涉及 7 个分片、7 条发现。
- 代表证据：`xirang-definition.md:329`「维护息壤托管的 Agent 工作面及其 instructions、templates 与 references」；`agent-tool-integration.md:26`「使用显式工具表面调用语法」；`workspace-init.md:7`「所选工具工作面」；`skill-generation.md:7`「共享生成与同步由工作面整体负责」。
- 问题：定义层级只列“Agent 工作面投影与同步”（`xirang-definition.md:73-74`），未界定所指；正文中“工作面”“工具表面”“工具工作面”“工具能力”交替指向同一交付对象，同一文件内亦如此（`tool-invocation-references.md`）。
- 待决：统一名称（工作面 / 工具表面 / 工具工作面 择一）；与“交互界面”词条的关系需定义（同一对象还是两类）。候选替换：Agent 集成产物。

#### C-11 Interaction Surfaces（交互界面 / 界面 / 命令面 / surface）

- 现有写法：Interaction Surfaces（定义层级名，`xirang-definition.md:68`，正文英文单复数并用）；交互界面（`xirang-definition.md:321`「交互界面体系」）；界面（`cli.md:7`「确定性操作界面」）；命令面（`artifact-workflow-commands.md:14`）；CLI surface / surface（`command-reference-consistency.md:12`）；CLI 能力（`artifact-workflow-commands.md:7`）。本词条涉及 7 个分片、7 条发现。
- 代表证据：`supports-presentation.md:6`「从 Interaction Surface 指向其支持的 View Presentation，表示该交互界面能够…」；`artifact-workflow-commands.md:14`「命令面 SHALL 负责创建 Change」；`collaboration-structure.md:7`「提供操作的 Interaction Surfaces」；`command-reference-consistency.md:7`「与当前 CLI surface 的一致性契约」。
- 问题：同一句或同一段内 Interaction Surface、交互界面、界面、命令面、CLI、surface 并用；定义层级将 CLI 置于 Interaction Surfaces 之下（`xirang-definition.md:68-69`），而“命令面”与“CLI 能力”未对齐到该层级。另，差异已核对属实：`interaction-surfaces.md:7` 将 Text Presentation 支持方列为 CLI 与 Web，`:50` 则列为 CLI 与 Neovim。
- 待决：统一中文译名（交互界面 / 界面 / 命令面）或全部保留英文；“命令面”与 CLI 是否属同一层、是否与 Interaction Surfaces 为同一层级，需定义。候选替换：命令界面（surface）。

#### C-12 Experimenter（内部角色）未入定义层级

- 现有写法：Experimenter（英文裸用，多分片）；实验角色（`explore-brainstorming.md:212`「实验角色职责」）；内部角色 / 内部 Agent（`internal-agents.md:7`）。定义层级 Internal Agents 下仅列 Reviewer、Optimizer（`xirang-definition.md:64-66`）。本词条涉及 7 个分片、7 条发现。
- 代表证据：`agent.md:14`「需要反复尝试或将产生大量输出的实验交给 Experimenter」；`design-exploration.md:36`「SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验」；`explore-role.md:25`「必要的可行性实验可由 Experimenter 编写并运行」；`experimenter.md:5`「parent: internal-agents」。
- 问题：正文与元素文件把 Experimenter 当作内部 Agent 委派对象，但定义层级（`xirang-definition.md:64-66`）只列 Reviewer、Optimizer；`xirang-definition.md` 中 Experimenter 出现 0 次（已 grep 核对）。
- 待决：是否将 Experimenter 列入定义层级 Internal Agents；若列入，中文称谓是否统一（保留英文，或译名并首次注释英文）。

#### C-13 Agent 角色称谓（工作身份 / 角色 / 执行主体 / Role）

- 现有写法：工作身份（`project-build-role.md:7`「的工作身份」）；默认执行身份（`agent.md:7`）；执行主体（`agents.md:7`）；Agent 工作身份（`apply-role.md:7`）；Role / Role Contracts（`realization.md:61`）；Project Build Role（`project-build-role.md:14`）。本词条涉及 6 个分片、7 条发现。
- 代表证据：`agent.md:7`「是…的默认执行身份」；`agents.md:7`「是可代表息壤推进 Realization 的执行主体」；`apply-role.md:7`「的 Agent 工作身份」；`realization.md:61`「Role 承担 Activity」。
- 问题：同一类“Agent 角色/职责”实体在定义、标题与正文中分别称身份、角色、执行主体、Role；“身份”另指 identity 与扩展名（见 identity 词条、“身份”一词多义词条）；`agent.md:7` 的“默认执行身份”与“主 Agent”的关系未定义（见“主 Agent”词条）。
- 待决：统一为“角色”或“身份”（或“Agent 角色”）之一并定义；若保留“身份”，需与 identity 的“身份”区分。候选替换：角色 / 工作角色 / 承担职责的角色。

#### C-14 编排角色称谓（主 Agent / 协调者 / Coordinator / Master Agent）

- 现有写法：主 Agent（`xirang-definition.md:293`「主 Agent 在实际实施检出确定基线」，全文 11 次，已 grep 核对）；协调者（`internal-agents.md:16`「协调者不转交这些内容」）；Coordinator / coordinator（`quality-orchestration.md:12`「### Section: Coordinator 角色声明」）；Master Agent（`tdd-checkpoints.md:33`，全文 13 次）；Apply 主 Agent（`tdd-checkpoints.md:20`）。本词条涉及 6 个分片、7 条发现。
- 代表证据：`xirang-definition.md:293`「主 Agent 在实际实施检出确定基线」；`internal-agents.md:16`「协调者不转交这些内容」；`quality-orchestration.md:12`「### Section: Coordinator 角色声明」；`tdd-checkpoints.md:33`「Master Agent 编写的测试直接调用私有方法」。
- 问题：定义层级树只有 Agent，“主 Agent”未进入层级，其与 Agent 的关系未定义；同段内“主 Agent”与“协调者”并用（`internal-agents.md:16`）；英文 Coordinator、Master Agent 亦并存。
- 待决：统一编排角色称谓（主 Agent / 协调者 / Coordinator 择一）；明确“主 Agent”是否为 Agent 的实例，并决定是否在层级中定义。

#### C-15 委派 / 委托 / 交给 / 受托（“交出工作”的动作词）

- 现有写法：委派（多分片，最常用，如 `xirang-definition.md:297`「按委派保存实施基线」）；委托（`xirang-definition.md:363`「在需要时委托 Internal Agents」）；受托（`xirang-definition.md:311`「Optimizer 可受托只读检查」）；交给（`agent.md:14`「独立评价交给 Reviewer」）；委派 / 委托并用于同一文件（`optimization.md`）。本词条涉及 6 个分片、6 条发现。
- 代表证据：`xirang-definition.md:297`「按委派保存实施基线」；`xirang-definition.md:363`「在需要时委托 Internal Agents」；`optimization.md:48`「### Section: 委托内执行与局部验证」；`agent.md:14`「独立评价交给 Reviewer」。
- 问题：主 Agent 把工作交给 Internal Agents 的同一关系，在定义与正文中分别用委派、委托、受托、交给；`optimization.md` 内“委派”与“委托”并用（输入称委派约 9 处、委托约 2 处）。
- 待决：统一为“委派”或“委托”一种；或区分“委派（分配任务）”与“委托（授权代办）”并定义边界。

#### C-16 Review 产出物的称谓（意见 / 评价 / 交付 / 发现 / opinion）

- 现有写法：Review opinion（`review.md:7`「每条 Review opinion 绑定一个已提交的 Git commit」）；原始意见（`review.md:37`「Reviewer 在 Exchange 写入原始意见」）；正式意见（`review.md:41`「既往正式意见」）；独立意见（`quality.md:26`）；评价 / 原始评价（`quality.md:30`「按委派关联提交和范围的 Reviewer 原始评价」）；交付（`apply-quality-integration.md:22`「每份交付到达时核对委派与实际范围」）；发现（`review.md:53`）；opinion（`quality-cli-gate.md:34`「按上下文读取 `opinion.json`」）。本词条涉及 5 个分片、5 条发现。
- 代表证据：`review.md:7`「每条 Review opinion 绑定一个已提交的 Git commit」；`quality.md:30`「按委派关联提交和范围的 Reviewer 原始评价」；`apply-quality-integration.md:70`「先到的意见指出 Record 写入缺陷」；`internal-agents.md:57`「不读取 Review 评价」。
- 问题：同一 Reviewer 产出物在不同段落分别称意见、评价、原始评价、交付、发现、opinion，并与 Quality 记录（见“Quality 阶段 / 记录的指称”词条）相互指称；同段内亦交替（`apply-quality-integration.md:74`「不能仅凭已取得整体意见完成」）。
- 待决：统一为一种称谓，并区分“原始产出”与“导入后的正式记录”；英文 opinion 是否保留。

#### C-17 workflow / skill / command 名称（工作流与技能的英文制品名）

- 现有写法：具名 skill（`agent-tool-integration.md:30`「提示使用具名 skill，不依赖旧安装留下的 command 文件」）；managed skill names（`framework-identity.md:70`「当前 managed skill names」）；workflow skills（`internal-subagent-generation.md:22`「交付角色及 workflow skills」）；工作流（`optimizer-protocol.md:56`「工作流从实际入口核实代表性结果」）；运行时依赖 problem-framing skill（`project-tooling-configuration.md:22`「不运行时依赖用户级 problem-framing skill」）。本词条涉及 5 个分片、5 条发现。
- 代表证据：`agent-tool-integration.md:30`「提示使用具名 skill，不依赖旧安装留下的 command 文件」；`framework-identity.md:70`「当前 managed skill names」；`internal-subagent-generation.md:22`「交付角色及 workflow skills」；`project-tooling-configuration.md:22`「不运行时依赖用户级 problem-framing skill」。
- 问题：skill、workflow、command 等英文制品名与中文“技能／工作流”混用；“具名”“managed”非常用说法，指代不清；“工作流”在 `optimizer-protocol.md:56` 中指代不明（流程？工作流程？Workflow 对象？）。
- 待决：制品名保留英文或统一译名；候选：技能（skill）/ 工作流（workflow）；“具名”改为“按名称调用”。

#### C-18 内部 Agent（内部角色）的称呼与角色制品

- 现有写法：内部 Agent（`agent-workbench-projection.md:14`「内部 Agent 制品」）；内部角色（`agent-workbench-projection.md:22`「Reviewer/Optimizer/Experimenter 是内部角色」）；subagent 制品 / subagent artifact（`agent-tool-integration.md:14`）；角色模板 / 角色描述 / 角色制品（`optimizer-protocol.md:14`、`:18`、`:46`）；Internal Subagent（`internal-subagent-generation.md:6`，title）。本词条涉及 4 个分片、7 条发现。
- 代表证据：`agent-workbench-projection.md:22`「Reviewer/Optimizer/Experimenter 是内部角色」；`agent-tool-integration.md:14`「为每个受支持工具声明 skills 生成路径、subagent artifact 路径与格式等元数据」；`optimizer-protocol.md:18`「角色描述 SHALL 指明新委派只需」；`optimizer.md:7`「是在与主 Agent 隔离的上下文中独立评估和执行行为保持改进的 Internal Agent」。
- 问题：同一组制品与角色在同一文件内分别称内部 Agent 制品、内部角色、subagent 制品、角色模板、角色描述、角色制品；定义层级用复数 Internal Agents 作分组名，正文用单数作角色类型（`optimizer.md:7`，影响较小）；“内部角色”的操作规程又称“角色说明 / 角色协议 / 角色指导”（`internal-agents.md:16`）。
- 待决：统一内部角色的称呼（内部 Agent / 内部角色 / Internal Agent 择一）；统一制品名（角色制品 / subagent 制品 / 角色模板 择一）；单复数是否统一。

#### C-19 提前局部审查（早审 / 提前审查 / 提前意见 / early-partial）

- 现有写法：提前局部审查（`review.md:43`「### Section: 整体与提前局部审查」）；早审（`apply-quality-integration.md:18`「选择早审」）；提前审查（`apply-quality-integration.md:22`）；提前意见（`apply-quality-integration.md:24`「提前意见对照当前工作核实」）；提前部分审查（`git-adapter.md:7`）；提前局部 Review（`agent-exchange.md:24`）；early-partial（`workspace-commands.md:26`）。本词条涉及 4 个分片、5 条发现。
- 代表证据：`apply-quality-integration.md:18`「选择早审」；`apply-quality-integration.md:24`「提前意见对照当前工作核实」；`review.md:43`「### Section: 整体与提前局部审查」；`workspace-commands.md:26`「委派声明 `full`、`early-partial` 或 `reassessment`」。
- 问题：同一种“对已完成且已提交的实施目标提前审查”的机制及其意见，在同一文件内“早审”与“提前审查”并存，“早审”为口语简称（`review.md:97`「可以独立早审该实施目标」）；英文 early-partial 为委派声明值。
- 待决：统一为“提前局部审查”或“早审”之一，并首次定义；英文 early-partial 是否保留为委派声明值。

#### C-20 入口 / 途径 / 续用（含糊的“入口”一词）

- 现有写法：入口（`extension-mechanism.md:24`「读取指令：各阶段 skill 入口」；`authoring-conventions.md:104`「若某入口的回退条件改变」；`references-home.md:107`「配置修改按需入口」；`workspace-init.md:46`「新配置与发现入口」）；途径（`authoring-conventions.md:120`「判断某个途径能否在 Change 完成后换用」）；续用（`authoring-conventions.md:96`「在续用消息里交代检查方法」）。本词条涉及 4 个分片、5 条发现。
- 代表证据：`extension-mechanism.md:24`「读取指令：各阶段 skill 入口」；`authoring-conventions.md:104`「若某入口的回退条件改变，则维护该入口自己的承诺」；`authoring-conventions.md:120`「判断某个途径能否在 Change 完成后换用」；`workspace-init.md:46`「#### Acceptance Case: 新配置与发现入口」。
- 问题：“入口”指 skill 文件、角色说明文件、阶段操作、配置操作、发现机制等多种对象，同一文件内亦指代不一（`references-home.md` 中至少指 Propose、Apply 与配置三类）；“途径”“续用”为非常规用法，指代不明。
- 待决：统一为具体名词（交互入口 / 实现方式 / 后续消息 等）或按对象分别命名；“续用”与“续任”（见“审阅 / 导入”词条）是否统一。候选替换：交互入口、实现方式、后续消息。

#### C-21 受托方的称呼（子 Agent / 受托者 / Internal Agents / 子代理）

- 现有写法：受托子 Agent（`agent.md:45`「等待会唤醒本会话的受托子 Agent」）；Internal Agents（`agents.md:18`「Internal Agents 在独立上下文中承担受托的评价、优化或实验」）；子 Agent（`skill-generation.md:30`「主 Agent 已读不等于子 Agent 已读」）；受托子代理（`skill-generation.md:75`「不设受托子代理默认等待预算」）；受托者（`internal-subagent-generation.md:72`）；subagent / 子代理（`quality-orchestration.md:16`「显式 subagent delegation 指令」）。本词条涉及 4 个分片、4 条发现。
- 代表证据：`agent.md:45`「等待会唤醒本会话的受托子 Agent」；`agents.md:18`「Internal Agents 在独立上下文中承担受托的评价、优化或实验」；`skill-generation.md:30`「主 Agent 已读不等于子 Agent 已读」；`quality-orchestration.md:16`「显式 subagent delegation 指令」。
- 问题：同一受托方在同一文件内以“子 Agent”“受托子 Agent”“受托子代理”“Internal Agents”“受托者”“subagent”等指称（`skill-generation.md:71` 与 `:75` 相邻出现两种说法）；定义层级只有 Internal Agents，“子 Agent”未在层级中出现。
- 待决：统一受托方称谓（以 Internal Agents 为总称、子 Agent 为通称；或统一为“受托者”）；中英 subagent 是否统一译名。候选：受托子 Agent。

#### C-22 Agent 一词多义，及“系统 / 用户 Agent”等主语

- 现有写法：Agent 指工具（`agent-tool-integration.md:7`「为所选 Agent 工具选择、安装、刷新与同步生成制品」）；Agent 指参与者（`agent-workbench-projection.md:7`「具体角色执行和用户语义决策由对应 Agent 承担」）；Agent 指会话（`agent-workbench-projection.md:36`「新 Agent、上下文丢失或指导变化时重读」）；系统（`explore-brainstorming.md:19`「系统按当前缺口推进适用设计工作」，该文件“系统”计 42 次，已 grep 核对）；系统（`text-presentation.md:18`「系统以 Text Presentation 呈现一个 Change-derived View」）；用户 Agent（`skill-generation.md:7`）。本词条涉及 4 个分片、4 条发现。
- 代表证据：`agent-tool-integration.md:7`「为所选 Agent 工具选择、安装、刷新与同步生成制品」；`agent-workbench-projection.md:36`「新 Agent、上下文丢失或指导变化时重读」；`explore-brainstorming.md:19`「系统按当前缺口推进适用设计工作」；`skill-generation.md:7`「是息壤工作指导面向用户 Agent 的投影契约」。
- 问题：“Agent”一词同时指工具、角色参与者与单次会话，需靠上下文判断；“系统”无定义，在 Explore 文件中多数实指 Agent，与息壤系统本身、工具系统可能混淆；“用户 Agent”未说明与“主 Agent”“子 Agent”的关系。
- 待决：区分 Agent 的工具 / 角色 / 会话义项（或分别定词）；“系统”作主语时统一为 Agent 或 CLI；“用户 Agent”是否保留。候选替换：将“系统”改写为 Agent。

#### C-23 工作副本与工作区（检出 / checkout / worktree / 原始工作区 / 源工作区 / 原始项目根）

- 现有写法：检出 / checkout / detached checkout（`agent-exchange.md:20`「实施检出与独立审查检出」）；worktree / linked worktree / 工作树（`agent-exchange.md:24`「尚未写入 Change 隔离记录的 linked worktree」）；实施根（`agent-exchange.md:36`）；原始工作区（`change-archive.md:34`）；源工作区（`branch-isolation.md:20`）；原始项目根 / 原始根（`xirang-definition.md:347`，`change-archive.md:48`）。本词条涉及 4 个分片、4 条发现。
- 代表证据：`agent-exchange.md:20`「实施检出与独立审查检出」；`agent-exchange.md:24`「尚未写入 Change 隔离记录的 linked worktree」；`change-archive.md:34`「在原始工作区处理本次 Exchange 和独立容量提醒」；`quality-cli-gate.md:38`「提前局部 Review 另外核对 detached Review Change 的 identity」。
- 问题：同一类隔离工作副本在“检出／checkout／worktree／工作树／实施根”间并用，而“检出”在 Git 语境中与 worktree 并非同一概念；项目根称谓“原始项目根”“原始工作区”“源工作区”“原始根”未统一；“Review Change”未定义，且与 Change 定义易混。
- 待决：统一工作副本术语（检出 / worktree 择一，或分别定义）；统一“原始”根的称谓；“Review Change”是否另立名称。候选替换：独立审查检出。

#### C-24 “身份”的多义（工作角色 / 标识 / 扩展名 / 声明）

- 现有写法：身份指 Agent 工作角色（`explore-role.md:35`「Explore 工作身份 SHALL 按当前设计问题渐进读取」；`propose-role.md:7`「Propose 是 Agent 形成或修订完整 Change 的工作身份」）；身份指 identity（`explore.md:75`「Explore SHALL 在概念身份或范围变化时」；`skill-generation.md:121`「impact 返回多个身份时」）；身份指扩展名（`project-config-loading.md:40`「无效、未知或重复身份不能提供扩展值」）；声明（`project-config-loading.md:40`「以扩展声明的 `name` 为顶层键」）。本词条涉及 3 个分片、5 条发现。
- 代表证据：`explore-role.md:35`「Explore 工作身份 SHALL 按当前设计问题渐进读取」；`explore.md:75`「Explore SHALL 在概念身份或范围变化时」；`project-config-loading.md:40`「无效、未知或重复身份不能提供扩展值」；`skill-generation.md:61`「适用工作身份通过共享片段取得」。
- 问题：“身份”在角色、标识、扩展名三义间切换，同一文件（`skill-generation.md`）内既指 Agent 工作身份（:61），又指 identity（:121）；扩展的声明名被称为“身份”（`project-config-loading.md:40`），与 identity 概念冲突。
- 待决：为“身份”限定义项（角色 / 标识 / 扩展名）或改用其他词；扩展名称候选：扩展声明名。角色义项与“Agent 角色称谓”词条是否统一。

#### C-25 上下文 / 依据名称（Review Context / Opt Context / 委派上下文）

- 现有写法：Review Context（`apply-quality-integration.md:20`「在 Review Context 中登记路径、提交、简述及另列的已知缺口」）；委派上下文（`apply-quality-integration.md:18`「缺口在委派上下文说明」）；Opt Context（`optimizer.md:14`「取得 Opt Context，进入它指明的实施检出」）；Optimization 依据 / 优化依据（`optimizer.md:12`「### Section: 独立取得 Optimization 依据」）；复审上下文（`reviewer-protocol.md:105`）。本词条涉及 3 个分片、4 条发现。
- 代表证据：`apply-quality-integration.md:18`「缺口在委派上下文说明」；`apply-quality-integration.md:20`「在 Review Context 中登记路径、提交、简述及另列的已知缺口」；`optimizer.md:14`「取得 Opt Context，进入它指明的实施检出」；`optimizer.md:12`「### Section: 独立取得 Optimization 依据」。
- 问题：同一委派背景材料在同一文件内分别称“委派上下文”（`apply-quality-integration.md:18`）与 Review Context（同文件 :20）；Opt Context 与“优化依据”指代同一输入却未对应；`reviewer-protocol.md:105` 将 Review Context 译作“复审上下文”，与其他处不一致；交付写入 Exchange 还是 Opt Context 指定位置，文中亦不一致（`optimizer-findings.md:25`，`optimizer-protocol.md:46`）。
- 待决：统一为 Review Context / Opt Context 的中文译名或保留英文；“委派上下文”与 Review Context 是否同一对象；交付位置的表述统一。

#### C-26 Participants 的中文称谓（行为主体 / 协作主体 / 主体 / 参与者）

- 现有写法：行为主体（`xirang-definition.md:351`「参与意图授权、语义判断与项目落实的行为主体」）；协作主体（`participants.md:16`「- **识别协作主体**」）；主体（`collaboration-structure.md:16`「主体、决策记录机制、界面、扩展与交接资料」）；参与者（`collaboration-structure.md:7`，承担工作与决策的 Participants）；Participant（单数，`participants.md:45`）；适用 Agent（`participants.md:19`「职责归属于用户或适用 Agent」）。本词条涉及 3 个分片、4 条发现。
- 代表证据：`xirang-definition.md:351`「参与意图授权、语义判断与项目落实的行为主体」；`participants.md:16`「- **识别协作主体**」；`collaboration-structure.md:16`「主体、决策记录机制、界面、扩展与交接资料各自完整描述其职责和边界」；`participants.md:19`「职责归属于用户或适用 Agent」。
- 问题：同一 Participants 在定义中叫行为主体，在小节标题叫协作主体，在同段内又与“主体”交替（`collaboration-structure.md:16`）；Participant 单复数并用；“适用 Agent”未说明按何条件适用。
- 待决：统一 Participants 的中文译名（行为主体 / 协作主体 / 参与者 择一）；统一单复数；“适用 Agent”改为具体条件。候选替换：具备相应权限的 Agent。

#### C-27 委派编号（assignmentId / 编号 / 委派 N / OPT N）

- 现有写法：assignmentId（`agent-exchange.md:30`「共用正整数 `assignmentId`」）；编号（`agent-exchange.md:32`「可恢复的编号只取自这两处」）；N 号委派（`agent-exchange.md:54`「同一 Change `demo` 的 1 号委派」）；委派 7 / OPT 7（`optimization-execution.md:55`「原委派 7 一次交付 A 与 B」，`internal-subagent-generation.md:64`「接续未交付的 OPT 7」）；原编号（`optimizer.md:26`「按原编号和授权核对 Git」）。本词条涉及 3 个分片、3 条发现。
- 代表证据：`agent-exchange.md:30`「Review 与 OPT 在每个 Change 共用正整数 `assignmentId`」；`agent-exchange.md:54`「同一 Change `demo` 的 1 号委派」；`optimization-execution.md:55`「原委派 7 一次交付 A 与 B」；`optimizer.md:26`「按原编号和授权核对 Git」。
- 问题：同一标识在代码字段名（assignmentId）与正文的“编号”“原编号”“N 号委派”“委派 N”“OPT N”间并用，未建立对应；`optimizer-protocol.md:18` 与 `:68` 对同一输入也分别称 assignmentId 与编号。
- 待决：统一为一种称呼（委派编号 / assignmentId）；决定正文是否直接使用字段名；“OPT N”前缀写法是否保留。

#### C-28 复审相关名称（reassessment / optReassessment / 修正复审 / 优化后复审）

- 现有写法：reassessment（配置键，`agent-prompt-guidance.md:44`「取得修正复审指导」）；optReassessment（`optimization-execution.md:39`「`xirang config project --read optReassessment`」）；修正复审指导 / 普通修正与优化后复审指导（`agent-workbench-projection.md:34`）；修正指导（`agent-workbench-projection.md:92`）；复审指导 / 独立复审 / 优化接受复审 / 优化后复审（`config-command.md:36`，`config-command.md:155`）。本词条涉及 3 个分片、3 条发现。
- 代表证据：`agent-prompt-guidance.md:44`「从 `xirang config project --read reassessment` 取得修正复审指导」；`agent-workbench-projection.md:92`「修正指导能通过 `--read reassessment` 取得默认文件」；`optimization-execution.md:34`「按项目的 `reassessment` 决定是否复审」；`config-command.md:157`「`--read optReassessment` 单独返回 `# optReassessment: .xirang/references/quality/opt-reassessment.md`」。
- 问题：同一配置键 reassessment 在不同段落分别称“修正复审指导”“修正指导”“普通修正与优化后复审指导”；`config-command.md` 内“复审指导”“独立复审”“优化接受复审”“优化后复审”并存；英文字段名与中文名之间无对应声明。
- 待决：统一中文名（修正复审指导 / 修正指导 / 复审指导 择一），并分别为 reassessment 与 optReassessment 定中文名；是否保留英文字段名作标识。

#### C-29 审阅 / 复核 / 核对 / 导入（检查与交接类动词）

- 现有写法：审阅（`propose.md:39`「后集中交用户审阅」）；复核（`propose.md:102`「普通修订复核编辑」；`quality-cli-gate.md:38`「复核委派条件」）；核对（`quality-cli-gate.md:38`「核对上下文指定的受审检出」）；导入 / 收齐（`review.md:25`「主 Agent 逐份导入原始意见，收齐后综合调查」）；续任 / 续用（`review.md:65`「A 续任委派 3，引用 1、2」）。本词条涉及 3 个分片、3 条发现。
- 代表证据：`propose.md:39`「后集中交用户审阅」；`quality-cli-gate.md:38`「首次导入 SHALL 在上下文指定的受审检出复核委派条件」；`review.md:25`「主 Agent 逐份导入原始意见，收齐后综合调查」；`review.md:65`「A 续任委派 3，引用 1、2」。
- 问题：对草稿与交付的检查动词在同一文件内审阅与审查、复核与核对、导入与续用混用；“审阅”（用户对草稿）与 Review（独立审查）的区别未说明；`quality-cli-gate.md:38` 中“复核…条件”的宾语不清。
- 待决：统一检查类动词；区分“用户审阅”与“独立审查”；“续任”与“续用”统一为一种。候选替换：核对委派条件。

#### C-30 生硬直译（不变量 / 编译 / 工作身份）

- 现有写法：身份不变量（`framework-identity.md:7`「它是项目级身份不变量，可直接在 Project Root 下独立演进」）；编译（`project.root.md:30`「构成 Agent 可在不发明重大决策的前提下编译的模型」；`project.root.md:32`「Agent 编译一个 Change」）；工作身份（`project-build-role.md:7`「Project Build 是 Agent 构建或重建 Semantic Model 的工作身份」）。本词条涉及 3 个分片、3 条发现。
- 代表证据：`framework-identity.md:7`「它是项目级身份不变量，可直接在 Project Root 下独立演进」；`project.root.md:30`「构成 Agent 可在不发明重大决策的前提下编译的模型」；`project-build-role.md:7`「Project Build 是 Agent 构建或重建 Semantic Model 的工作身份」。
- 问题：invariant、compile、identity 的直译“不变量”“编译”“工作身份”语义不直观；“编译”实指 Agent 落实或执行 Change，与“实施”一词混用；“不变量”与“独立演进”语义冲突。
- 待决：统一为意译（候选：项目级不随实现变化的身份约束；落实或实施；承担职责的角色）。

#### C-31 共享准则名称（共享证据标准 / 共享测试质量指导 / 共享测试品质 / Guarantee check）

- 现有写法：共享证据标准（`subagent-self-read.md:20`「依据共享证据标准独立核实已有结果是否适用」）；共享测试质量指导（`task-decomposition.md:30`「依共享测试质量指导处置受影响的测试」）；共享测试品质（`tdd-checkpoints.md:7`「测试质量检查点：共享测试品质」）；Guarantee check（`optimizer-protocol.md:56`「按共享 Guarantee check 核实受影响的改进成果」）；证据与测试质量指导（`agent-prompt-guidance.md:26`）。本词条涉及 2 个分片、3 条发现。
- 代表证据：`subagent-self-read.md:20`「依据共享证据标准独立核实已有结果是否适用」；`task-decomposition.md:30`「依共享测试质量指导处置受影响的测试」；`tdd-checkpoints.md:7`「测试质量检查点：共享测试品质」；`optimizer-protocol.md:56`「按共享 Guarantee check 核实受影响的改进成果」。
- 问题：同一组共享准则在不同分片分别以共享证据标准、共享测试质量指导、共享测试品质、Guarantee check、证据与测试质量指导等指称；同句内“质量”与“品质”并用（`tdd-checkpoints.md:7`）；本分片未定义，是否为同一对象需后续核实。
- 待决：统一准则名称，或分别定义各准则的边界；“质量”与“品质”统一为一种。

#### C-32 Reviewer（审查角色）的称谓

- 现有写法：Reviewer（英文，层级 `xirang-definition.md:65`「5. Reviewer」）；reviewer（小写，skill 安装条目 `reviewer-protocol.md:44`）；xirang-reviewer（skill 名，`reviewer-protocol.md:14`）；审查者（`semantic-validation.md:131`「由作者与审查者负责」）。本词条涉及 2 个分片、2 条发现。
- 代表证据：`reviewer.md:7`「Reviewer 是独立于实施判断……的 Internal Agent」；`reviewer-protocol.md:14`「`xirang-reviewer` SHALL 以实际受审提交为准独立调查」；`reviewer-protocol.md:44`「Windows 上安装 reviewer skill」；`semantic-validation.md:131`「由作者与审查者负责」。
- 问题：同一角色在角色定义中为 Reviewer，在 skill 名中为 xirang-reviewer，在安装条目中为小写 reviewer skill，在验证文件中译作“审查者”；未说明角色名与 skill 名的对应关系。
- 待决：角色名与 skill 名是否统一（需明确 xirang-reviewer 是否为 Reviewer 的 skill 名）；中文称谓（审查者 / 审查角色 / 保留 Reviewer）择一。

#### C-33 目标（改进目标 / 实施目标 / 质量目标）

- 现有写法：改进目标（`review.md:23`「以 Proposal 中的改进目标为单位，即便没有实施目标」）；实施目标（`review.md:23`「未跳过的实施目标和修正」；`review.md:85`「Snack 已声明无实施目标」）；抽象质量目标（`explore.md:38`「把抽象质量目标展开为相称的保障方案与可观察结果」）；抽象要求（`explore-role.md:41`「对抽象要求，结合项目性质……主动提出相称的保障与验证方式」）。本词条涉及 2 个分片、2 条发现。
- 代表证据：`review.md:23`「以 Proposal 中的改进目标为单位，即便没有实施目标」；`review.md:85`「Snack 已声明无实施目标」；`explore.md:38`「把抽象质量目标展开为相称的保障方案与可观察结果」；`explore-role.md:41`「对抽象要求，结合项目性质、行业惯例、技术约束与失败后果主动提出相称的保障与验证方式」。
- 问题：“改进目标”“实施目标”“目标”三者在同一句内交替，上下位关系未固定，“即便没有实施目标”指代不清；“抽象”在此指“未具体化”，与代码抽象层（`explore.md` 其他处）同词不同义，“相称”含糊。
- 待决：固定“改进目标”与“实施目标”的上下位关系；“抽象质量目标”改称；“相称”改为可判定的表述。候选替换：未量化的质量目标，与风险相称的保障。

#### C-34 撰写者的称谓（作者 / authors / 撰写者 / 审查者）

- 现有写法：作者（`authoring-conventions.md:7`「它面向建模与演进中的作者」；`semantic-validation.md:131`「由作者与审查者负责」）；authors（`authoring-conventions.md:18`「- authors 使用简洁、behavior-first Sections」）；撰写者（`authoring-conventions.md:88`「撰写者 SHALL 区分实现取舍与规范承诺」）。本词条涉及 2 个分片、2 条发现。
- 代表证据：`authoring-conventions.md:7`「它面向建模与演进中的作者」；`authoring-conventions.md:18`「- authors 使用简洁、behavior-first Sections」；`authoring-conventions.md:88`「撰写者 SHALL 区分实现取舍与规范承诺」；`semantic-validation.md:131`「由作者与审查者负责」。
- 问题：同一角色在同一文件（`authoring-conventions.md`）中分别称作者、authors、撰写者；与 Agent 角色的对应关系未说明（`semantic-model.md:236` 亦称“作者”）。
- 待决：统一撰写者的称谓（作者 / 撰写者 / Author 择一）；说明其与 Agent 角色的对应。

#### C-35 Optimizer 的子元素名（Optimizer Findings / Smells / Protocol / Execution）

- 现有写法：Optimizer Findings（`optimizer-findings.md:7`「执行与恢复由 Optimization Execution 负责」）；Optimizer Smells（`optimizer-smells.md:7`「Optimizer Smells 是 Optimization 发现机会时使用的」）；Optimizer Protocol（`optimizer-protocol.md:7`「Optimizer Protocol 是 Optimizer 从接收委派到交付的工作约束」）；候选信号 / 观察线索 / 结构信号 / 开放信号（`optimizer-smells.md:7`、`:14`、`:26`）。本词条涉及 1 个分片、3 条发现。
- 代表证据：`optimizer-findings.md:7`「执行与恢复由 Optimization Execution 负责」；`optimizer-smells.md:14`「结构信号本身不能证明修改价值」；`optimizer-smells.md:26`「#### Acceptance Case: 重复实现与开放信号」；`optimizer-smells.md:14`「可读性、可维护性、认知与结构复杂度、性能、资源使用、健壮性、封装、类型安全、扩展性」。
- 问题：Optimizer Findings / Smells / Protocol / Execution 未出现在定义层级（`xirang-definition.md:64-66` 仅列 Optimizer），且 Optimization Execution 在本分片被引用但仅见于元素文件；同一组候选线索在 smells 中分别称信号、线索、维度、开放信号；评估维度在 `optimizer-smells.md:7` 与 `:14` 的名称不一致（如“维护性／可维护性”“资源／资源使用”“类型／类型安全”）。
- 待决：是否将这些子元素纳入层级；统一候选线索的称呼（信号 / 线索 / 维度）；统一维度名称。

#### C-36 Skip 与“跳过”的中英对译

- 现有写法：Skip（`quality-aware-instructions.md:36`「缺少 R2 的 Skip 原因则 blocked」）；跳过（`quality-aware-instructions.md:38`「#### Acceptance Case: 跳过理由不完整」）。本词条涉及 1 个分片、2 条发现。
- 代表证据：`quality-aware-instructions.md:36`「缺少 R2 的 Skip 原因则 blocked」；`quality-aware-instructions.md:38`「#### Acceptance Case: 跳过理由不完整」；`quality-aware-instructions.md:20`「已导入 Review 的类型」（同文件内 Review 与中文并用）。
- 问题：同一文件中标题用“跳过”、正文用 Skip，且英文 Review 与中文“评价 / 审阅”在同段并用。
- 待决：统一为“跳过”或“Skip”；与“Quality / 质量”（见“Quality 阶段 / 记录的指称”词条）一并统一为同一套译名。

#### C-37 完成判定相关（完成判断 / 完成 Hook / 完成指导 / apply.after）

- 现有写法：完成 Hook（`apply-role.md:30`「实施完成后执行完成 Hook」）；完成指导（`agent.md:121`「遵循完成指导并按实际结果报告」）；apply.after（`apply-workflow.md:14`「随后在总结前主动读取并遵循 `xirang hooks --read apply.after`」）；实施完成 / 完成判断（`agent.md:121`「方可判断实施完成」）。本词条涉及 1 个分片、2 条发现。
- 代表证据：`apply-role.md:30`「实施完成后执行完成 Hook，报告实际结果和仍有的限制」；`agent.md:121`「方可判断实施完成。遵循完成指导并按实际结果报告」；`apply-workflow.md:14`「随后在总结前主动读取并遵循 `xirang hooks --read apply.after`」。
- 问题：同一“完成后读取指导”的动作在完成 Hook、完成指导、apply.after、archive 指引间称谓不同（`apply-quality-integration.md:42` 亦用 apply.after）；“实施完成”“完成判断”“完成 Hook”指不同层次，邻近出现时读者需自行区分。
- 待决：统一名称（完成 Hook 或完成指导）及与 apply.after 的对应关系；区分“实施完成判定”与“完成指导读取”。

#### C-38 校验 / 验证器（Validator）

- 现有写法：校验（`semantic-model-build.md:80`「CLI SHALL 对 Candidate 执行只读确定性校验」）；deterministic validation（`semantic-model-build.md:201`「deterministic validation 没有 ERROR」）；语义审查 / semantic review（`semantic-model-build.md:212`「Candidate semantic review SHALL 只以 `BLOCKER` 或 `HIGH` findings 判定 FAIL」）；Validator（`semantic-model.md:175`「Validator 发现同一 Element Contract 中两个 Sections」）；语义验证器 / 验证器（`semantic-validation.md:12`「语义验证器 SHALL 检查 ownership cardinality」）。本词条涉及 1 个分片、2 条发现。
- 代表证据：`semantic-model-build.md:80`「CLI SHALL 对 Candidate 执行只读确定性校验」；`semantic-model.md:175`「Validator 发现同一 Element Contract 中两个 Sections」；`semantic-validation.md:12`「### Section: 语义验证器 SHALL 检查 ownership cardinality」；`semantic-validation.md:41`「### Section: 验证器 SHALL 检测 precedes cycle」。
- 问题：同一执行校验的角色在 `semantic-model.md` 中称 Validator（约 12 处，已 grep 核对），在 `semantic-validation.md` 中称“语义验证器 / 验证器”（约 10 处，已 grep 核对），后者文件内 Validator 出现 0 次；结构校验与语义审查分别用“校验”“验证”“审查”等多词指称。
- 待决：统一校验角色称谓（Validator / 验证器）；区分“确定性校验”与“语义审查”的称谓。

#### C-39 “模型”的歧义（Semantic Model / LLM 模型）

- 现有写法：模型（`participants.md:45`「Participant 需要模型或 Change 信息」，指 Semantic Model）。本词条涉及 1 个分片、1 条发现。
- 代表证据：`participants.md:45`「Participant 需要模型或 Change 信息」。
- 问题：“模型”未写全称，与 LLM 模型义项冲突，读者需靠上下文区分；同一句中“模型”与“Change 信息”并列，所指不清。
- 待决：是否限定为 Semantic Model；候选替换：Semantic Model。

### D. 通用词汇的同义多名

不属于上述核心概念的通用动词与名词，如校验 / 核验 / 验证、刷新 / 更新 / 同步。按审查分片分三段汇总，段与段之间可能有少量重复。

#### D-1 校验 / 核验 / 验证 / 检查（validate / validation / verification）

- 现有写法：校验（D01、E04、E05、E07）；核验（D01）；验证（D01、E04、E07）；检查（E04）；validation（D01、E05、E07）；validate（E04 命令名、E05）；verification（E07）；重验 / revalidation（E05）。
- 代表证据：`xirang-definition.md:235`「由 CLI 对 Candidate 做只读确定性校验」；`xirang-definition.md:297`「CLI 提供确定性核验和事实查询」；`arch-validate.md:14`「只读检查正式模型或指定活动 Change」；`candidate-commands.md:30`「重新执行 validation」
- 问题：同指 CLI 的只读机械检查，文中校验、核验、验证、检查、validation、validate、verification、重验等写法并存；`xirang-definition.md:239`「实现并验证」中的“验证”另指 Agent 活动；指出 validate 与 verify 均译作“验证”或“校验”。
- 待决：统一 CLI 检查为「校验」或「验证」之一（英文对应 validate/validation）；或区分“CLI 机械校验”与“Agent 验证”并定义边界；verification 是否保留。

#### D-2 Guarantee check / 保证检查 / 保证自查 / 保证 / 承诺

- 现有写法：Guarantee check（英文，E01、E02）；保证检查（E01、E02、E03）；保证自查（E03，apply.md:78 标题）；保证（E02，apply-quality-integration.md:52）；承诺（E02 所引 agent.md:24 同句）。
- 代表证据：`agent-prompt-guidance.md:14`「使用同一 Guarantee check」；`agent-prompt-guidance.md:7`「承载共享的保证检查」；`apply.md:78`「### Section: 送审前按保证自查」；`apply-quality-integration.md:24`「按保证检查的深度核查它影响的其他入口」
- 问题：同一共享标准在同一文件内英文与中文并用，且标题写「保证自查」、正文写「保证检查」与 Guarantee check，未标注中英对应；另注其 reference 路径为英文文件名 `coding.md`。
- 待决：统一为中文「保证检查」（首次括注 Guarantee check）或统一英文；「保证」「保证自查」「承诺」是否与「保证检查」区分。

#### D-3 息壤（Xirang）项目定义句

- 现有写法：「息壤（Xirang）是面向 Agent 的项目开发框架」（xirang-definition.md:82）；「Xirang 是面向 Agent 软件开发的人类意图编程框架」（xirang-definition.md:84，前有引导语「还有一个挺好的描述：」）；「息壤是面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架」（AGENTS.md:3）。
- 代表证据：`xirang-definition.md:82`「息壤（Xirang）是面向 Agent 的项目开发框架」；`xirang-definition.md:84`「Xirang 是面向 Agent 软件开发的人类意图编程框架」；`AGENTS.md:3`「息壤是面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架」
- 问题：同一项目定义三种措辞（“项目开发框架”“人类意图编程框架”“开发框架”），项目名分别写作「息壤（Xirang）」「Xirang」「息壤」；84 行与 82 行的关系未说明。
- 待决：确定唯一定义句及项目名写法（息壤 / Xirang / 息壤（Xirang））；84 行是否保留为并列描述。

#### D-4 告警 / 警告 / 报错 / 报告 / warning（不合规或异常反馈）

- 现有写法：报错（xirang-contract.md:93「校验报错」）；报告（xirang-contract.md:118「报告组织约定不符」）；告警（config-command.md 3 次，如 :34「stderr 告警」）；警告（config-command.md 11 次，如 :44「警告/错误写 stderr」）；warning（config-command.md:30、completion-command.md:243）。
- 代表证据：`xirang-contract.md:93`「正文出现 `## Requirements` 以外的内容时校验报错」；`xirang-contract.md:118`「加载仍按其自身声明解析，并报告组织约定不符」；`config-command.md:34`「stderr 告警、stdout 为空」；`config-command.md:30`「以 `CONFIG_VALUE_INVALID` warning 指明文件、行、原值」
- 问题：对不合规输入的反馈动词不一（报错/报告），严重程度（告警/警告/warning）是否不同未在用词上区分；同一文件内三种写法并存。
- 待决：统一反馈级别词（如 error→报错、warning→警告 或 告警）并定义；「报告」是否仅用于非错误输出。

#### D-5 scope（字段名 / 作用域 / 作用范围）

- 现有写法：`scope`（英文字段名，arch-impact、arch-query）；作用域（config-command 同文件 4 次）；作用范围（config-command 3 次）；scope（config-command 英文 2 次）。
- 代表证据：`arch-impact.md:20`「以 `scope: {relationHops, descendantLevels, ancestors: "all"}` 回显实际生效的范围」；`arch-query.md:28`「以 `scope` 指明该 identity」；`config-command.md:14`「明确各入口作用域」；`config-command.md:24`「及作用范围」
- 问题：同名 JSON 字段 scope 在 arch-impact 中是生效范围对象，在 arch-query 中是出错的 identity；中文「作用域」与「作用范围」在 config-command 中并用。
- 待决：字段名 scope 的含义统一或更名（如按 impact / query 各自定义）；中文统一为「作用域」或「作用范围」。

#### D-6 canonical / 规范（标准化表示）

- 现有写法：canonical（英文，arch-impact、arch-outline、candidate-commands）；规范（中文，arch-plan-remove、candidate-commands）；规范表示（candidate-commands）；canonical representation rule（candidate-commands）。
- 代表证据：`arch-impact.md:28`「返回一条 canonical shortest path」；`arch-plan-remove.md:22`「按规定输出规范项目相对路径」；`candidate-commands.md:20`「元数据只保存规范的项目相对路径」；`candidate-commands.md:66`「只保存 canonical project-relative path representation」
- 问题：同一修饰词在中文句用「规范」、英文句用 canonical；同一文件内「规范表示」与「规范」所指层次不同，未定义。
- 待决：统一为「规范」或 canonical（或首次中英对照）；「规范表示」与「规范」是否为同一概念。

#### D-7 artifact / 制品 / Artifact

- 现有写法：制品（cli.md 多处，输入注 10 次）；artifact（cli.md:105，1 次）；artifact(s)（artifact-graph.md 多处）；artifacts（command-reference-consistency.md:51）；Artifact Graph（标题与代码名）；Change 制品（artifact-graph.md:7）。
- 代表证据：`artifact-graph.md:14`「系统 SHALL 计算 artifacts 的合法拓扑构建顺序」；`artifact-graph.md:7`「Change 制品推进使用的制品依赖图模型」；`cli.md:105`「不创建审阅 artifact 或临时文件」；`cli.md:289`「Agent 编写制品、Record 和配置」
- 问题：同一实体在同一文件内既写英文 artifact(s) 又写「制品」；cli.md 中「制品」与 artifact 并存。
- 待决：统一为「制品」（正文）+ artifact（标识符）并约定对照，或统一英文；Artifact Graph 是否保留英文专名。

#### D-8 就绪 / 阻塞（ready / blocked / 可创建 / 可推进 / 等待 / 未就绪）

- 现有写法：ready/blocked（artifact-graph.md:7）；已可创建（:58）；被阻塞（:86）；可推进、等待（:106）；未就绪（change.md:22）；阻止就绪（change-formation.md:52）。
- 代表证据：`artifact-graph.md:58`「系统 SHALL 识别哪些 artifacts 已可创建」；`artifact-graph.md:86`「系统 SHALL 识别哪些 artifacts 被阻塞」；`change.md:22`「实质冲突意味着 Change 未就绪」；`change-formation.md:52`「实质冲突、依赖的未决决定或必要工作的遗漏阻止就绪」
- 问题：同一“可开始/不可开始”状态在英文 ready/blocked 与中文可创建、可推进、等待、阻塞、未就绪、阻止就绪之间交替；「实质冲突」一处写“意味着未就绪”、一处写“阻止就绪”，主语与动词不统一。
- 待决：确定就绪与阻塞的术语集（如 ready/blocked ↔ 就绪/阻塞）；「阻止就绪」与「未就绪」是否视为同一状态的两种表述。

#### D-9 撤回 / 回滚 / 回退 / 撤销 / 补偿（恢复写入前状态或取消已完成动作）

- 现有写法：撤回（change-closure.md:26「撤回本次模型写入和移动」；change-archive.md:46）；回滚（change-archive.md:46）；回退（change-archive.md:92、change-closure.md:20「不回退实现」）；撤销（change-closure.md:28）；补偿（change-archive.md:44）。
- 代表证据：`change-archive.md:46`「撤回本次写入和已完成的移动」；`change-archive.md:46`「回滚自身失败时报告实际错误」；`change-archive.md:92`「不回退保留的模型写入」；`change-closure.md:28`「不提供撤销归档命令」
- 问题：同指恢复写入前状态，同一文件内分别用补偿、撤回、回滚、回退；“撤销归档”与“撤回”的对象边界不清；“回退实现”与“回退模型写入”是否同义未说明。
- 待决：统一为「撤回」或「回滚」（二者是否区分需定义）；或按对象区分（模型写入 / 代码实现 / 归档）各定一词。

#### D-10 退役 / 过时（stale / retired / 残留 / 已移除）

- 现有写法：stale（command-reference-consistency.md:7，同文件输入计 9 次）；退役（:20「SHALL NOT 引用退役命令名」，completion-command.md:18「不暴露退役命令」）；retired（:36「retired references 仅位于」）；残留（:7「按类别报告残留」）；已移除（config-command.md:77「已移除的 --artifact」）。
- 代表证据：`command-reference-consistency.md:7`「stale 引用清理须在生成源头进行，并按类别报告残留」；`command-reference-consistency.md:36`「retired references 仅位于」；`command-reference-consistency.md:20`「SHALL NOT 引用退役命令名」；`config-command.md:77`「或使用已移除的 --artifact」
- 问题：同一类“过时或已不再有效的命令引用”，同一文件的定义与正文交替用 stale、退役、retired、残留；“已移除”与“退役”是否同义未说明。completion-command 另用“撤回、撤销、放弃”指已不再有效的对象。
- 待决：统一为「退役」（对象）与 stale（清理标记）的对应；定义「移除」「退役」「撤回」「放弃」各自含义或合并。

#### D-11 命令 / 操作 / commands / operations（CLI 指令）

- 现有写法：CLI commands（xirang-definition.md:329）；command（:337）；CLI operations（:339）；操作（:325「配置与确定性操作界面」）；Definition Framing Operations（:76 树名）。
- 代表证据：`xirang-definition.md:329`「通过相应 CLI commands 初始化和更新息壤工作区」；`xirang-definition.md:337`「不注册独立 Diff command」；`xirang-definition.md:339`「Definition Framing 相关 CLI operations 管理 Change Structural Definition 的持久化」；`xirang-definition.md:76`「└── 5. Definition Framing Operations」
- 问题：同指 CLI 指令，同一文件中并用 commands / command / operations / 操作；树节点名 Definition Framing Operations 在正文无对应标题，仅以“相关 CLI operations”出现。
- 待决：统一为「命令」（CLI command）或「操作」（operations）；确定 Definition Framing Operations 的正式名称并与正文对齐。

#### D-12 影响面 / impact scope / 影响（Change 范围）

- 现有写法：影响面（xirang-definition.md:223「及其范围与影响面」；:285「识别影响面」）；impact scope（:269、:275 确认项列表）。
- 代表证据：`xirang-definition.md:223`「及其范围与影响面」；`xirang-definition.md:269`「problem、impact scope、approach 与 verification method」；`xirang-definition.md:285`「识别影响面」
- 问题：同一段内中文用“影响面”，确认项列表用英文 impact scope，未对译。
- 待决：统一为「影响面」或 impact scope；确认项列表是否保留英文字段名。

#### D-13 持久源 / source module / 存储单元 / 文件（语义单元的持久化载体）

- 现有写法：持久源（xirang-contract.md:122「持久源中一律以 identity 引用语义对象」，同文件 3 次）；source module（:53「identity → source module 索引」；:112「读取 Semantic Model source modules」）；存储单元（:53「据此定位条目所在的存储单元」；:68「存储单元是可被独立重写的最小文件边界」，同文件 3 次）；文件（同段落）。
- 代表证据：`xirang-contract.md:122`「持久源中一律以 identity 引用语义对象」；`xirang-contract.md:53`「加载时建立 `identity → source module` 索引」；`xirang-contract.md:68`「存储单元是可被独立重写的最小文件边界」
- 问题：同指持久化的语义单元载体，同一文件内用持久源、source module、存储单元、文件四种叫法。
- 待决：统一为「持久源」或「存储单元」（与英文 source module 对照）；“文件”与单元是否区分。

#### D-14 原始根（Change 所在的原始 Git 项目根）

- 现有写法：原始工作区（输入计 6 处）；原始根（6 处）；项目根（7 处）；原始项目根（1 处）；所属项目根（2 处）；源工作区（1 处）。
- 代表证据：`agent-exchange.md:20`「源工作区、实施检出与独立审查检出 SHALL 访问同一份」；`agent-exchange.md:20`「在发起 Change 的原始项目根建立」；`agent-exchange.md:46`「原始根无法确定或移动失败时」；`agent-exchange.md:20`「移除工作树后资料仍留在原始工作区」
- 问题：同指 Change 所在的原始 Git 项目根，同一文件内有 6 种叫法；“项目根”与 arch-impact.md:24 所用 Project Root 之间是否区分未说明。
- 待决：统一为一个指代（原始根 / 原始工作区 / 原始项目根）并定义；是否与 Project Root 区分。

#### D-15 意见 / 评价 / 评价处置 / 意见处置（受托者的审查结果）

- 现有写法：意见（agent-exchange.md:14「正式意见以成功导入的 Quality 记录为准」）；评价（agent-exchange.md:82「原有评价仍可读」）；评价处置（agent-prompt-guidance.md:7）；意见处置（agent-prompt-guidance.md:38）。
- 代表证据：`agent-exchange.md:14`「正式意见以成功导入的 Quality 记录为准」；`agent-exchange.md:82`「原有评价仍可读」；`agent-prompt-guidance.md:7`「衔接委派、评价处置、优化」；`agent-prompt-guidance.md:38`「实施、委派、意见处置、优化和完成」
- 问题：同指受托者交付的审查结果；agent-prompt-guidance.md 同一段内“评价处置”与“意见处置”并用。
- 待决：统一为「意见」或「评价」，并确定「处置」的对象词。

#### D-16 一般规则 / 通则 / 普通时间规则 / 其余规则（Business Logic 通用规则）

- 现有写法：一般规则（acceptance-case.md:7）；通则（acceptance-case.md:44）；普通时间规则（acceptance-case.md:40）；其余规则（acceptance-case.md:48）。
- 代表证据：`acceptance-case.md:7`「它与一般规则共同界定合格行为」；`acceptance-case.md:40`「若普通时间规则允许取消，而异常规则规定备货后不得取消」；`acceptance-case.md:44`「通则仅写「每位用户每天最多领取一次奖励」」；`acceptance-case.md:48`「不要求其已由其余规则唯一确定」
- 问题：同指 Business Logic 中的通用规则，分别称一般规则、普通时间规则、通则、其余规则；“普通时间规则”是否为“一般规则”的一类未说明。
- 待决：统一为「一般规则」或「通则」；“普通时间规则”等限定词是否保留并定义与异常规则的边界。

#### D-17 刷新 / 更新 / 同步 / 安装（`update` 命令所做的动作）

- 现有写法：刷新（agent-tool-integration.md:7「选择、安装、刷新与同步」；agent-prompt-guidance.md:86「承诺刷新全部 24 种已配置工具」）；更新（agent-workbench-projection.md:100「普通更新、强制更新」）；同步（agent-tool-integration.md:7）；安装（agent-workbench-projection.md:100「依次安装」）。
- 代表证据：`agent-tool-integration.md:7`「为所选 Agent 工具选择、安装、刷新与同步生成制品」；`agent-prompt-guidance.md:86`「`update` 承诺刷新全部 24 种已配置工具的受管工作面」；`agent-workbench-projection.md:100`「依次安装、普通更新、强制更新」
- 问题：命令 `update` 在文中被称刷新、更新、同步；“安装”与“更新”是否为同一命令的不同阶段未说明。
- 待决：统一为与命令名对应的「更新」，或明确“安装/同步/刷新”为其子步骤并定义。

#### D-18 清单 / 登记 / 交付清单（工具与片段的注册表）

- 现有写法：登记（agent-workbench-projection.md:20「统一登记与交付」）；清单（:22「同一清单和共享生成流程」、:108「显式清单」、:110「引用清单中不存在的占位名」）；交付清单（输入注，同文件）。
- 代表证据：`agent-workbench-projection.md:20`「#### 统一登记与交付」；`agent-workbench-projection.md:22`「setup/update SHALL 使用同一清单和共享生成流程交付」；`agent-workbench-projection.md:108`「名称经代码中的显式清单解析为 `fragments.md` 中的片段」
- 问题：同一份注册表在同一文件内分别称登记、清单、交付清单。
- 待决：统一为「清单」或「登记」；标题与正文是否用同一词。

#### D-19 源模板 / 源文件（片段的 Markdown + frontmatter 源）

- 现有写法：源模板（agent-workbench-projection.md:38「源模板与生成面同步」）；源文件（:106「以随安装包发布的 Markdown + YAML frontmatter 源文件维护」、:110「源文件引用清单中不存在的占位名」）。
- 代表证据：`agent-workbench-projection.md:38`「源模板与生成面同步」；`agent-workbench-projection.md:106`「以随安装包发布的 Markdown + YAML frontmatter 源文件维护」
- 问题：同一 Markdown 源在同一文件内既称源模板又称源文件，未说明二者是否有区别。
- 待决：统一为「源文件」或「源模板」；若二者区分，定义边界。

#### D-20 调用语法 / 调用方式（工具调用 skill 的写法）

- 现有写法：调用语法（agent-workbench-projection.md:24「使用其调用语法与角色格式」）；调用方式（agent-workbench-projection.md:102「中性调用方式」）；`skillDirName`（agent-tool-integration.md:28，指 skill 名）。
- 代表证据：`agent-workbench-projection.md:24`「各工具按显式元数据使用其调用语法与角色格式」；`agent-workbench-projection.md:102`「分别得到 `/`、`/skill:`、`$`、中性和中性调用方式」；`agent-tool-integration.md:28`「从同一条目显式读取 `skillDirName`」
- 问题：同指各工具调用 skill 的写法，分别称调用语法与调用方式；tool 文件以 skillDirName 指代 skill 名，与“调用”词族的对应未说明。
- 待决：统一为「调用语法」或「调用方式」；确定 skillDirName 的中文称呼。

#### D-21 重新克隆 / 重新检出 / 重复克隆（同一 Git 操作）

- 现有写法：重新克隆（agent-prompt-guidance.md:110「原有两条重新克隆流程仍通过」）；重新检出（:110「当重新检出没有额外的持续回归价值」）；重复克隆（:110「不因旧流程能通过就长期重复克隆」）。
- 代表证据：`agent-prompt-guidance.md:110`「原有两条重新克隆流程仍通过」；`agent-prompt-guidance.md:110`「当重新检出没有额外的持续回归价值」；`agent-prompt-guidance.md:110`「不因旧流程能通过就长期重复克隆」
- 问题：同一段内“重新克隆”“重新检出”“重复克隆”交替指同一 Git 操作。
- 待决：统一为「重新检出」或「重新克隆」之一；与「检出」条的一词多义一并决定。

#### D-22 占号 / 留空号 / 空号（被跳过的 Exchange 编号）

- 现有写法：留空号（agent-exchange.md:32「中断或取消可留空号」）；占号（:44「上下文未写完的目录保留占号」）；空号（:76「#### Acceptance Case: 竞争与空号」）。
- 代表证据：`agent-exchange.md:32`「中断或取消可留空号」；`agent-exchange.md:44`「上下文未写完的目录保留占号」；`agent-exchange.md:76`「#### Acceptance Case: 竞争与空号」
- 问题：同一被跳过的编号在同一文件内分别称留空号、占号、空号。
- 待决：统一为一个术语（如占号 / 留空号），定义其状态。

#### D-23 Context / 上下文（Exchange 的 Context 对象）

- 现有写法：Context identity（agent-exchange.md:24，英文键名）；上下文（:44「缺失或无效的上下文」，同文件“上下文未写完的目录”）。
- 代表证据：`agent-exchange.md:24`「Context identity」；`agent-exchange.md:44`「缺失或无效的上下文」
- 问题：同指 Context 对象，同文件并用英文与中文；“上下文”在同文件另指目录内容。
- 待决：统一为 Context 或「上下文」；括注对照；是否区分对象与目录。

#### D-24 通过 / 符合 / 判定（审查结论与检查结果的“通过”）

- 现有写法：判定符合（agent-prompt-guidance.md:78「未经修订，不能按建议判定符合」）；判定通过（:102「不能据此判定通过」）；检查通过（:106「即使检查通过」）；流程通过（:110「原有两条重新克隆流程仍通过」）。
- 代表证据：`agent-prompt-guidance.md:78`「未经修订，不能按建议判定符合」；`agent-prompt-guidance.md:102`「不能据此判定通过」；`agent-prompt-guidance.md:106`「即使检查通过，也没有旧版本拒绝的证据」；`agent-prompt-guidance.md:110`「原有两条重新克隆流程仍通过」
- 问题：同一“通过”既作审查结论，又作检查或流程的执行结果；与“符合”“符合性”并存，判定标准不清。
- 待决：区分“结论通过/符合”与“检查/流程通过”的用词，或统一为一种。

#### D-25 检出（Git checkout 义 vs 发现问题义）

- 现有写法：检出（作“发现/查出”义）（agent-prompt-guidance.md:31「判断当前还能检出什么问题」）；检出（Git 义）（:66「独立检出可复现自查依据」，:110「当重新检出没有额外的持续回归价值」，见条目 18）。
- 代表证据：`agent-prompt-guidance.md:31`「判断当前还能检出什么问题」；`agent-prompt-guidance.md:66`「独立检出可复现自查依据」
- 问题：同一词在同一文件分别表示发现问题与 Git checkout，易混淆。
- 待决：为“发现问题”选用独立词（如“查出”），保留“检出”专指 Git 工作树；或区分但写明。

#### D-26 已配置工具 / 支持的工具（工具集合）

- 现有写法：已配置工具（agent-prompt-guidance.md:86「刷新全部 24 种已配置工具的受管工作面」）；支持工具（agent-tool-integration.md:14「为每个受支持工具声明」）；全部支持工具（agent-workbench-projection.md:100「对全部支持工具依次安装」）。
- 代表证据：`agent-prompt-guidance.md:86`「`update` 承诺刷新全部 24 种已配置工具的受管工作面」；`agent-tool-integration.md:14`「Agent 工具集成 SHALL 为每个受支持工具声明」；`agent-workbench-projection.md:100`「Windows 与 POSIX 上对全部支持工具依次安装」
- 问题：“已配置”与“支持”是否指同一集合未说明，且分片内两种写法并用。
- 待决：确认两词所指集合是否相同；统一为其中一个（或定义“已配置”为用户选择的子集）。

#### D-27 核实 / 检查 / 取证 / 验证 / 观察（Agent 的审查动作）

- 现有写法：验证（输入计 16 次）；核实（输入计 9 次）；检查（输入计 22 次）；取证（输入计 4 次）；观察（输入计 5 次）。
- 代表证据：`agent-prompt-guidance.md:18`「其他保证按风险取证」；`agent-prompt-guidance.md:26`「证据与测试质量指导」；`agent-prompt-guidance.md:54`「须用实际生成的配置作为检查输入并观察通过」；`agent-prompt-guidance.md:58`「沿同一选择机制检查其他受影响入口」
- 问题：同一类“对实现做证据核对”的动作在 prompt 中用五种动词，动词间的强度与对象差异未界定（与「校验」条的 CLI 校验用词有重叠）。
- 待决：定义动词分级（如取证、核实、检查、验证各指什么）或统一为少数几个词。

#### D-28 会话 / session

- 现有写法：会话（agent.md:45「等待会唤醒本会话的受托子 Agent」）；session（agent.md:32「无文件监听或自动 session 刷新」）。
- 代表证据：`.xirang/model/elements/agent.md:32`「无文件监听或自动 session 刷新」；`.xirang/model/elements/agent.md:45`「等待会唤醒本会话的受托子 Agent」
- 问题：同一句式在相邻段落一处用英文 session、一处用中文「会话」。
- 待决：统一为「会话」或 session（首次括注）。

#### D-29 缺陷 / 问题 / 发现（需修补的实现错误）

- 现有写法：缺陷（`apply-quality-integration.md:28`「已证实的实现缺陷」；`apply-role.md:20`「修正缺陷时定位原因」）；发现（`agents.md:18`「发现影响正确性、可行性或授权时」；`apply-quality-integration.md:54` 中「普通发现」）；问题（输入中仅见于标题，未附原文证据，待核）。
- 代表证据：`.xirang/model/elements/apply-quality-integration.md:28`「已证实的实现缺陷」；`.xirang/model/elements/agents.md:18`「发现影响正确性、可行性或授权时只暂停受影响的工作」；`.xirang/model/elements/apply-quality-integration.md:54`「OPT 报告的原有缺陷按普通发现处理」
- 问题：同一类“需修补的实现错误”在文中称缺陷、发现，未约定分界。
- 待决：确定“缺陷”为错误本体、“发现”为报告动作等分工，或统一为一词。

#### D-30 祖先 / 父级 / parent / ancestors（层级链）

- 现有写法：祖先（arch-impact.md:20「祖先链始终完整返回」）；ancestors（arch-impact.md:24「`ancestors` 为从 parent 到唯一 Project Root 的完整 identity 链」）；ancestor chain（arch-impact.md:96 验收标题）；父级（arch-plan-remove.md:18「父级上下文」）；parent context（同条）。
- 代表证据：`arch-impact.md:20`「祖先链始终完整返回」；`arch-impact.md:24`「`ancestors` 为从 parent 到唯一 Project Root 的完整 identity 链」；`arch-plan-remove.md:18`「读取其后代、关联关系、父级上下文与其他显式引用」
- 问题：同一层级关系在 arch-impact 中用祖先、ancestors、ancestor chain、parent，在 arch-plan-remove 中用父级，中英混用。
- 待决：统一中文「祖先」或「父级」（字段名 ancestors / parent 的对应）。

#### D-31 依赖的处理状态（handled / unresolved / 已处理 / 未处理 / 依赖）

- 现有写法：已处理 / handled / 已显式解决（arch-plan-remove.md:20、:22）；未处理 / unresolved / 仍存在 / 未解决（:20、:22、:71）；依赖 / dependencies（:71 `element 有 unresolved dependencies`）。
- 代表证据：`arch-plan-remove.md:20`「将依赖按 change 已显式处理与仍未处理进行分类」；`arch-plan-remove.md:22`「目标中仍存在的依赖列为 unresolved，Formal 中已显式解决的列为 handled」；`arch-plan-remove.md:71`「element 有 unresolved dependencies」
- 问题：同一对分类在同一文件中以中文与英文轮换，同一文件内也出现“依赖”与 dependencies 两种写法。
- 待决：统一为一对术语（已处理 / 未处理 或 handled / unresolved），与英文字段名对应。

#### D-32 删除 / 移除 / 声明删除 / REMOVED（remove 动作）

- 现有写法：删除（arch-plan-remove.md:7「严格非级联删除一个 Element」；:98「声明删除后仍有引用」）；移除（:28「不得将移除声明解释为自动处理引用」；:52「已移除一条 incident relationship」）；REMOVED（输入注明同文件）。
- 代表证据：`arch-plan-remove.md:7`「分析严格非级联删除一个 Element 所需显式处理的 containment」；`arch-plan-remove.md:28`「不得将移除声明解释为自动处理引用」；`arch-plan-remove.md:52`「selected change 已移除一条 incident relationship」；`arch-plan-remove.md:98`「#### Acceptance Case: 声明删除后仍有引用」
- 问题：同一 remove 动作在同一文件中写作删除、移除、声明删除、REMOVED 四种形式。
- 待决：统一为「删除」或「移除」（区分“声明”与“执行”需定义）；REMOVED 是否保留为字段/标记名。

#### D-33 直接引用方 / referencedBy / references / referenced by（引用字段）

- 现有写法：referencedBy（arch-impact.md:26，JSON 键）；直接引用方（arch-impact.md:26）；referenced by（arch-impact.md:30 文本标题）；references（arch-plan-remove.md:22「`references` 每项为 `{source, at}`」；arch-query.md:22「`references`」）。
- 代表证据：`arch-impact.md:26`「**referencedBy**：每个 focus 的直接引用方」；`arch-impact.md:30`「`containment`、`relationships`、`referenced by` 三个标题分块」；`arch-plan-remove.md:22`「`references` 每项为 `{source, at}`」
- 问题：同一概念在 impact 中 JSON 键为 referencedBy、文本为 referenced by，在 plan-remove 与 query 中为 references，字段名不统一；每项结构也不同（`{target, source, at}` 与 `{source, at}`）。
- 待决：统一字段名（referencedBy / references）及中文称呼；每项结构是否统一。

#### D-34 target（关系终点 / 被引用的 focus）

- 现有写法：`target`（arch-impact.md:25 关系三元组 `{source, kind, target}` 中的终点）；`target`（arch-impact.md:26 `{target, source, at}` 中的被引用 focus）。
- 代表证据：`arch-impact.md:25`「完整 depth-bounded canonical Relationship subgraph，每条 `{source, kind, target}` 保持原方向」；`arch-impact.md:26`「每项 `{target, source, at}`」
- 问题：同名字段 target 在关系三元组中指关系终点，在 referencedBy 中指被引用的 focus Element，含义不同。
- 待决：为两处的 target 区分名称，或统一定义其含义。

#### D-35 单元 / 宿主单元 / 结构单元（承载 Contract 或 Section 的容器）

- 现有写法：单元（arch-query.md:22「从各请求对象自身单元返回实际存在的全部 Sections」；arch-query.md:104「且其单元有 4 个 Section」）；宿主单元（arch-plan-remove.md:7「随宿主单元一并删除」）；结构单元（arch-plan-remove.md:65「没有结构单元 delta」）。
- 代表证据：`arch-query.md:22`「从各请求对象自身单元返回实际存在的全部 Sections」；`arch-plan-remove.md:7`「Element 的 Contract 随宿主单元一并删除」；`arch-plan-remove.md:65`「selected active change 没有结构单元 delta」
- 问题：「单元」在 query 中指 Element 自身承载 Contract 的容器，在 plan-remove 中同时指宿主单元与结构单元，所指不同且无定义。
- 待决：定义各“单元”的范围，并为不同层级分别取名。

#### D-36 目标（Change 目标 / 目标状态 / 目标任务）

- 现有写法：目标状态（apply.md:14「以 Expected Semantic Model 为项目目标状态」）；目标任务（apply.md:38「Change 具有目标任务」）；实施目标（apply.md:82「实施目标已完成」）；当前目标（apply.md:90「按当前目标和提交重评」）；change target（arch-plan-remove，输入注）。
- 代表证据：`apply.md:14`「以 Expected Semantic Model 为项目目标状态」；`apply.md:38`「- **Change 具有目标任务**」；`apply.md:82`「实施目标已完成、提交且能独立验证」；`apply.md:90`「按当前目标和提交重评受影响的实现」
- 问题：“目标”在 apply 中分别指模型终态、任务项、实施目标，与 plan-remove 的 change target 同词多义。
- 待决：为模型终态、任务、实施单元各定名，或区分限定语。

#### D-37 重复执行 / repeated execution（同输入多次运行）

- 现有写法：重复执行（arch-outline.md:58「相同模型、配置、选项重复执行」）；repeated execution（arch-impact.md:89「repeated execution 返回同一路径」；:129「repeated execution SHALL NOT 依赖此前返回过的 identities」）。
- 代表证据：`arch-outline.md:58`「相同模型、配置、选项重复执行」；`arch-impact.md:89`「repeated execution 返回同一路径」
- 问题：同一概念在 outline 中用中文，在 impact 中用英文。
- 待决：统一为「重复执行」或 repeated execution（首次括注）。

#### D-38 初始化 / setup（工作区初始化状态）

- 现有写法：已初始化（arch-outline.md:34「已初始化且无语义内容时 SHALL 成功返回空层级」）；已 setup（arch-outline.md:54「已 setup 的空模型返回空层级」）。
- 代表证据：`arch-outline.md:34`「已初始化且无语义内容时 SHALL 成功返回空层级」；`arch-outline.md:54`「已 setup 的空模型返回空层级」
- 问题：同一文件中“已初始化”与“已 setup”指同一状态，中英两种写法并存。
- 待决：统一为「已初始化」或「已 setup」（命令名 setup 是否保留英文）。

#### D-39 depth / 深度 / 配置深度（展开层数）

- 现有写法：depth（arch-impact.md:20「默认 depth SHALL 为 `2`」；arch-outline.md:34「depth 0 是合法值」）；深度（arch-impact.md:34「深度 0 不展开关系」）；配置深度（arch-outline.md:7「只在配置深度内携带完整 Element Definition」）；`--depth` 与 `--definition-depth`（输入注）。
- 代表证据：`arch-impact.md:20`「默认 depth SHALL 为 `2`」；`arch-impact.md:34`「深度 0 不展开关系」；`arch-outline.md:7`「只在配置深度内携带完整 Element Definition」；`arch-outline.md:34`「depth 0 是合法值，仅加载 Project Root Definition」
- 问题：同一概念在正文中既写英文 depth，也写中文「深度」「配置深度」，未建立对应规则。
- 待决：统一为 depth 或「深度」；“配置深度”与 `--definition-depth` 的对应是否需定义。

#### D-40 搜索 / 检索 / 查询（`arch search` 命令动作）

- 现有写法：检索（arch-search.md:7「的确定性文本检索行为」）；搜索（arch-search.md:31「搜索 SHALL 在 Formal Semantic Model IR 上执行」）；查询（arch-search.md:120「查询成功，`data.matches` 为空」）；“检索字段”（arch-search.md:118 标题）与“搜索”并存。
- 代表证据：`arch-search.md:7`「的确定性文本检索行为」；`arch-search.md:31`「搜索 SHALL 在 Formal Semantic Model IR 上执行」；`arch-search.md:120`「查询成功，`data.matches` 为空」；`arch-search.md:118`「#### Acceptance Case: 派生名称不是检索字段」
- 问题：同一命令在正文、标题与验收句中分别称检索、搜索、查询，并存“检索字段”与“搜索”两种说法。
- 待决：统一为「搜索」或「检索」，并决定“字段”一词的对应（搜索字段 / 检索字段）。

#### D-41 report / 报告（生成的项目文件）

- 现有写法：报告（arch-snapshot.md:14「不生成报告、缓存和其他项目文件」）；report（arch-snapshot.md:86「命令 SHALL NOT 创建 report、cache 或其他项目文件」）。
- 代表证据：`arch-snapshot.md:14`「不生成报告、缓存和其他项目文件」；`arch-snapshot.md:86`「命令 SHALL NOT 创建 report、cache 或其他项目文件」
- 问题：同一被禁止的对象在第 14 行写作中文「报告、缓存」，在第 86 行写作英文 report、cache；与「告警 / 警告 / 报错 / 报告」条中作为动词的「报告」为同形异义。
- 待决：统一为中文「报告」或 report（首次括注）。

#### D-42 退出码 / exit code / 退出 0

- 现有写法：退出码（arch-validate.md:35「退出码 SHALL 为 0」）；exit code（arch-validate.md:67「validation 成功时 exit code SHALL 为 0」）；退出 0（arch-validate.md:18「正常无诊断时退出 0」）。
- 代表证据：`arch-validate.md:35`「退出码 SHALL 为 0」；`arch-validate.md:67`「validation 成功时 exit code SHALL 为 0」；`arch-validate.md:18`「正常无诊断时退出 0」
- 问题：同一结构的验收句在第 35 行用「退出码」、第 67 行用 exit code，正文又用「退出 0」。
- 待决：统一为「退出码」（中文）+ exit code（英文对照）的句式，并统一「退出 0」与「退出码为 0」写法。

#### D-43 完成状态（completed / 完成 / 未完成）

- 现有写法：completed（artifact-graph.md:34「被标记为 completed」）；完成（artifact-graph.md:107「按输出存在性判为完成」）；未完成（artifact-graph.md:46「标记为未完成（空状态）」）；completed set（artifact-graph.md:77）；not completed（artifact-graph.md:81）。
- 代表证据：`artifact-graph.md:34`「artifact 被标记为 completed」；`artifact-graph.md:46`「全部 artifacts 标记为未完成（空状态）」；`artifact-graph.md:77`「graph 中全部 artifacts 在 completed set」；`artifact-graph.md:81`「some artifacts in the graph are not completed」
- 问题：同一状态在不同条目分别写作 completed、完成、未完成，同一句内中英并用（如 :81 与 :77）。
- 待决：统一为 completed（标识符）+「完成」（叙述）的对照，或全部中文 / 全部英文。

#### D-44 完成标记（`.delta-noop` 文件 vs `completionMarker` 字段）

- 现有写法：完成标记（artifact-graph.md:104「无语义差量时的完成标记为 .delta-noop」）；可选完成标记 `completionMarker`（artifact-graph.md:115）；`completionMarker`（artifact-graph.md:41「glob artifact 声明 `completionMarker` 且该文件存在」）。
- 代表证据：`artifact-graph.md:104`「无语义差量时的完成标记为 .delta-noop」；`artifact-graph.md:115`「可选完成标记 `completionMarker`」；`artifact-graph.md:41`「glob artifact 声明 `completionMarker` 且该文件存在」
- 问题：同一“完成标记”在第 104 行指 .delta-noop 文件，在第 115 行指 completionMarker 字段，两者未区分。
- 待决：区分“标记文件”与“标记字段”的名称（如 完成标记文件 / completionMarker 字段）。

#### D-45 产出位置 / 输出 / generates

- 现有写法：产出位置 `generates`（artifact-graph.md:115「产出位置 `generates`」）；输出（artifact-graph.md:104「输出匹配 `{elements,metamodel,relationships,views}/**/*`」；:107「按输出存在性判为完成」）。
- 代表证据：`artifact-graph.md:115`「产出位置 `generates`」；`artifact-graph.md:104`「输出匹配 `{elements,metamodel,relationships,views}/**/*`」；`artifact-graph.md:107`「按输出存在性判为完成」
- 问题：同一字段在定义处称产出位置与 generates，在正文处称输出。
- 待决：统一为「产出」或「输出」，并保留 generates 作为字段名对照。

#### D-46 次序 / 顺序（依赖的先后关系）

- 现有写法：次序（artifact-authoring.md:7「依赖次序形成完整 Change」）；顺序（artifact-graph.md:7「构建顺序计算」；:14「合法拓扑构建顺序」）。
- 代表证据：`artifact-authoring.md:7`「依赖次序形成完整 Change」；`artifact-graph.md:7`「构建顺序计算」；`artifact-graph.md:14`「合法拓扑构建顺序」
- 问题：同指依赖 / 构建先后关系，在两个文件中分别用“次序”和“顺序”。
- 待决：统一为「顺序」或「次序」。

#### D-47 缺口 / blockers / 阻塞项 / gaps（未满足的前置项）

- 现有写法：缺口（artifact-workflow-commands.md:22「缺口作为 blockers 给出」；:26「根据具体缺口返回 Propose 调和输入」）；blockers（:22）；阻塞项（:24「具体阻塞项」）；gaps（:22「不提供 `isComplete`、`state` 或 `gaps`」）。
- 代表证据：`artifact-workflow-commands.md:22`「缺口作为 blockers 给出，不嵌入正文」；`artifact-workflow-commands.md:22`「不提供 `isComplete`、`state` 或 `gaps`」；`artifact-workflow-commands.md:24`「具体阻塞项」；`artifact-workflow-commands.md:26`「根据具体缺口返回 Propose 调和输入」
- 问题：同一段内缺口、blockers、阻塞项、gaps 指同一数据；JSON 中不提供 gaps 字段，正文仍以“缺口”指代同一数据。
- 待决：统一中文称呼（缺口 或 阻塞项）与字段名 blockers 的对应；是否沿用 gaps 作中文说明词。

#### D-48 工作树 / worktree / 工作区 / workspace（Change 隔离的 Git 工作目录）

- 现有写法：worktree（branch-isolation.md:7「干净 worktree」、:16 标题「Worktree 方法」）；工作树（branch-isolation.md:22「绑定工作树的实际分支」）；工作区（branch-isolation.md:20「源工作区」）；workspace（candidate-commands.md:7「创建隔离 workspace」）。
- 代表证据：`branch-isolation.md:7`「把本 Change 的文件转移到干净 worktree」；`branch-isolation.md:22`「绑定工作树的实际分支和根目录」；`candidate-commands.md:7`「`init` 创建隔离 workspace」
- 问题：同一概念在同一文件标题与正文中既叫 worktree 又叫工作树；「工作区」与 workspace 分别用于 Branch Isolation 与 Candidate。
- 待决：统一为「工作树」或保留 worktree；workspace 是否译为「工作区」并与 Candidate 对齐。

#### D-49 隔离方式 / 隔离方法 / 分支方式（branch 与 worktree 两种选项）

- 现有写法：隔离方法（branch-isolation.md:7「执行 branch 与 worktree 两种隔离方法的行为」）；隔离方式（:7「隔离方式的选择时机」）；分支方式（:7「当前分支方式不需要隔离步骤」）；标题「Branch 方法」（:12）。
- 代表证据：`branch-isolation.md:7`「执行 branch 与 worktree 两种隔离方法的行为」；`branch-isolation.md:7`「当前分支方式不需要隔离步骤」；`branch-isolation.md:7`「隔离方式的选择时机」；`branch-isolation.md:12`「### Section: Branch 方法」
- 问题：同一段内对 branch / worktree 选项分别称隔离方法、隔离方式、分支方式，标题又写「方法」。
- 待决：统一为「隔离方式」或「隔离方法」，并约定「分支方式」是否为其子称呼。

#### D-50 git-adapter / Git 扩展（Git 相关元素的称呼）

- 现有写法：git-adapter（branch-isolation.md:5「parent: git-adapter」）；Git 扩展（branch-isolation.md:7「Branch Isolation 定义 Git 扩展在 Apply 前执行」；「（属于 Git 扩展）」）。
- 代表证据：`branch-isolation.md:5`「parent: git-adapter」；`branch-isolation.md:7`「Branch Isolation 定义 Git 扩展在 Apply 前执行」
- 问题：frontmatter 的 parent 为 git-adapter，正文称 Git 扩展，二者是否同一元素在本分片未说明。
- 待决：确认 git-adapter 元素的正式中文称呼，并在正文统一。

#### D-51 业务规格标准（Business Specification Standard）的名称

- 现有写法：Business Specification Standard（business-specification-standard.md:6，title）；业务行为建模指导（business-specification-standard.md:7，定义句）；business-specification（business-specification-standard.md:26 引用路径 `.xirang/references/model/business-specification.md`）；业务行为的推演由专用指导细化（authoring-conventions.md:7）。
- 代表证据：`business-specification-standard.md:6`「title: Business Specification Standard」；`business-specification-standard.md:7`「业务行为建模指导帮助作者」；`business-specification-standard.md:26`「取得 `.xirang/references/model/business-specification.md`」；`authoring-conventions.md:7`「业务行为的推演由专用指导细化」
- 问题：同一元素在 title、定义句、引用路径、他文件中四种叫法，路径名与元素 identity（standard 后缀）不一致。
- 待决：统一为一种名称（title / identity / 路径），并确定中文译名。

#### D-52 starting point / 起点（candidate 构建的起始基线）

- 现有写法：起点（candidate-commands.md:14「管理隔离的 Build 起点」；:18「根据一个明确的起点创建」）；starting point（:46「command 使用 clean starting point」；:52「command 使用 current model starting point」）。
- 代表证据：`candidate-commands.md:14`「管理隔离的 Build 起点」；`candidate-commands.md:18`「根据一个明确的起点创建」；`candidate-commands.md:46`「command 使用 clean starting point」；`candidate-commands.md:52`「command 使用 current model starting point」
- 问题：正文用“起点”，验收案例用 starting point；clean / current 作为取值直接嵌入中文句，未译名。
- 待决：统一为「起点」或 starting point；clean / current 的中文称呼。

#### D-53 digest / 摘要（Candidate 的内容摘要）

- 现有写法：摘要（candidate-commands.md:14「经确认摘要约束的原子提升」；:171「不改变摘要」）；digest（:30「supplied digest 与新计算 digest 完全一致」；:167「同时报告 digest 不符」）。
- 代表证据：`candidate-commands.md:14`「经确认摘要约束的原子提升」；`candidate-commands.md:167`「使用旧摘要请求提升时，同时报告 digest 不符」；`candidate-commands.md:30`「supplied digest 与新计算 digest 完全一致」
- 问题：同一对象在同一行既写摘要又写 digest；输入另注 review digest / reviewDigest 写法不一（原分片 2.13，未在本输入中展开）。
- 待决：统一为「摘要」或 digest，并区分叙述词与字段名。

#### D-54 快照 / snapshot（Candidate 的不可变副本）

- 现有写法：快照（candidate-commands.md:24「仅有一份 `records/<原始文件名>`」，同段「来源快照」；:32「原名快照」）；snapshot（:30「创建 immutable Candidate snapshot」）；已提升快照（输入注）。
- 代表证据：`candidate-commands.md:30`「创建 immutable Candidate snapshot」；`candidate-commands.md:32`「存在时的原名快照 `records/<原始文件名>`」；`candidate-commands.md:24`「同段「来源快照」」
- 问题：同一概念在中文句用快照，在英文句用 snapshot；同段另有“来源快照”“原名快照”“已提升快照”等修饰词，未定义。
- 待决：统一为「快照」或 snapshot；修饰词（来源 / 原名 / 已提升）是否为固定术语。

#### D-55 previous model（前一模型）的多种写法

- 现有写法：previous model（candidate-commands.md:32「完整 previous model」）；previous formal source（:125「包含完整 previous formal source」）；previous formal model（:139「恢复 previous formal model」）；formal model（:89「Candidate、formal model 与 history 下的 bytes」）。
- 代表证据：`candidate-commands.md:32`「完整 previous model」；`candidate-commands.md:125`「包含完整 previous formal source」；`candidate-commands.md:139`「恢复 previous formal model」；`candidate-commands.md:89`「Candidate、formal model 与 history 下的 bytes」
- 问题：同一对象在 Candidate 文件中有 previous model、previous formal source、previous formal model、formal model 四种写法。
- 待决：统一为一个术语，并定义其与 formal model（当前正式模型）的关系。

#### D-56 diagnostics / 诊断（结构化错误与提示）

- 现有写法：diagnostics（candidate-commands.md:77「`--json` 时进入 `diagnostics`」）；failure diagnostic（:83「返回包含 file、location、violated rule 与 expected representation 的 failure diagnostic」）；诊断（change-archive.md:42「给出具体诊断」）。
- 代表证据：`candidate-commands.md:77`「`--json` 时进入 `diagnostics`」；`candidate-commands.md:83`「返回包含 file、location、violated rule 与 expected representation 的 failure diagnostic」；`change-archive.md:42`「给出具体诊断」
- 问题：同一概念在 Candidate 写作 diagnostics 与 failure diagnostic，在 Change Archive 写作「诊断」。
- 待决：统一为「诊断」或 diagnostic（首次括注），并确定 failure diagnostic 是否为子类。

#### D-57 bytes / 字节（文件内容的字节序列）

- 现有写法：bytes（candidate-commands.md:54「SHALL 保留 source bytes 和稳定 identities」；:78「对未变化 bytes 重复 validation」；:89「下的 bytes」）；字节（change-archive.md:68「原文件字节随目录封存」）。
- 代表证据：`candidate-commands.md:54`「SHALL 保留 source bytes 和稳定 identities」；`candidate-commands.md:78`「对未变化 bytes 重复 validation」；`change-archive.md:68`「原文件字节随目录封存」
- 问题：同一概念在英文句写作 bytes，在中文句写作「字节」。
- 待决：统一为「字节」或 bytes。

#### D-58 共同效果 / 组合效果（多项改进的整体结果）

- 现有写法：共同效果（change-plan.md:18「每项改进及共同效果」；change-implementation.md:14「核实各项改进及其共同效果」）；组合效果（change-implementation.md:18「组合效果已有可信依据」；change-realization.md:18「核实改进及组合效果」）。
- 代表证据：`.xirang/model/elements/change-plan.md:18`「每项改进及共同效果」；`.xirang/model/elements/change-implementation.md:18`「组合效果已有可信依据」；`.xirang/model/elements/change-realization.md:18`「核实改进及组合效果」
- 问题：同一概念（多项改进的整体结果）在 4 处分别叫「共同效果」（2 处）与「组合效果」（2 处）。
- 待决：统一为「共同效果」或「组合效果」。

#### D-59 未决 / 待决（尚未确定的事项）

- 现有写法：待决（change-implementation.md:14「遇到待决设计问题」）；未决（change-formation.md:52「依赖的未决决定」；:36「存在未决目标语义」）。
- 代表证据：`.xirang/model/elements/change-implementation.md:14`「遇到待决设计问题」；`.xirang/model/elements/change-formation.md:52`「依赖的未决决定」；`.xirang/model/elements/change-formation.md:36`「存在未决目标语义」
- 问题：同指尚未决定的事项，implementation 用「待决」，formation 用「未决」。
- 待决：统一为「未决」或「待决」。

#### D-60 review / 审阅（Neovim 审阅投影 vs quality review 活动）

- 现有写法：`--review`（cli.md:70「`xirang show <change> --review --json`」，服务 Neovim 审阅）；审阅（cli.md:70「Neovim 审阅的结构化投影」；:105「不创建审阅 artifact」）；`quality review`（cli.md:225「`xirang quality review --help`」，Reviewer 活动）；`review`（command-reference-consistency.md:31「`xirang quality baseline|review|opt|status`」）。
- 代表证据：`cli.md:70`「`xirang show <change> --review --json`」；`cli.md:225`「`xirang quality review --help`」；`command-reference-consistency.md:31`「`xirang quality baseline|review|opt|status`」
- 问题：同一英文词 review 既指编辑器中人工审阅的投影，也指 Reviewer 的代码质量验证活动；“审阅”在 cli.md 中仅用于前者。
- 待决：区分“审阅”（人工编辑器）与“审查/review”（Agent 质量活动）的中英对应，或为命令名保留 review。

#### D-61 投影（projection）的多种所指

- 现有写法：投影（cli.md:7「投影供 Agent 按需读取的工作指导、模板与 references」，文件投影）；审阅结构化投影（cli.md:70「返回供 Neovim 审阅的结构化投影」）；模型投影原文（cli.md:109「不得将模型投影原文直接覆盖 Delta 文件」）；得到正常投影（cli.md:237「得到正常投影」，命令输出）。
- 代表证据：`cli.md:7`「投影供 Agent 按需读取的工作指导、模板与 references」；`cli.md:70`「返回供 Neovim 审阅的结构化投影」；`cli.md:109`「不得将模型投影原文直接覆盖 Delta 文件」；`cli.md:237`「得到正常投影」
- 问题：同一词在同一文件中分别指文件投影、审阅投影、模型投影原文与命令输出，未区分。
- 待决：为各类“投影”定名，或限定修饰语。

#### D-62 维度 / 角度（Perspective 的组织方式）

- 现有写法：Perspective（collaboration-structure.md:7「是从协作角度组织 Realization 的 Perspective」）；协作角度（:7）；协作结构维度组织（:12「### Section: 协作结构维度组织」）；维度（:16「协作结构和推进过程允许跨维度覆盖」）。
- 代表证据：`collaboration-structure.md:7`「是从协作角度组织 Realization 的 Perspective」；`collaboration-structure.md:12`「### Section: 协作结构维度组织」；`collaboration-structure.md:16`「协作结构和推进过程允许跨维度覆盖」
- 问题：同一概念（Realization 的 Perspective）在本分片中分别叫“协作角度”“维度”“Perspective”。
- 待决：统一为「维度」或「角度」，并与 Perspective 对应。

#### D-63 既有 / 已有（已经存在的）

- 现有写法：既有（cli.md:109「既有 entries」；:117「覆盖既有 Expected 值」；:117「不支持字段对应的 Expected 值」）；已有（cli.md:249「已有可靠位置」；:293「保留已有的可靠行列」）。
- 代表证据：`cli.md:109`「保留同一 Delta 源文件中未受支持编辑影响的既有 entries」；`cli.md:117`「覆盖既有 Expected 值」；`cli.md:249`「诊断指明 stdin 和已有可靠位置」；`cli.md:293`「CLI SHALL 保留已有的可靠行列、字段路径或字节偏移」
- 问题：“既有”（3 次）与“已有”（3 次）表示同一含义，相邻段落交替使用。
- 待决：统一为「既有」或「已有」。

#### D-64 现行 / 当前（当前有效的格式或模板）

- 现有写法：现行（cli.md:287「按现行格式诊断制品」；:291「对照现行模板保留原意」）；当前（cli.md:289「按当前格式处理，不转换旧格式」；:295「统一维护与当前格式同源的模板」）。
- 代表证据：`cli.md:287`「### Section: 按现行格式诊断制品」；`cli.md:289`「按当前格式处理，不转换旧格式」；`cli.md:291`「对照现行模板保留原意」；`cli.md:295`「统一维护与当前格式同源的模板」
- 问题：同一小节内“现行”与“当前”交替指“当前有效格式/模板”，而“当前”在同文件另有“当前侧”“当前工作目录”等不同含义。
- 待决：统一为「现行」或「当前」；限定“当前”的其他含义。

#### D-65 裁决 / 裁定 / 决定（用户的人工决策）

- 现有写法：用户裁定（cli.md:221「如何处理用户裁定或失败后恢复」）；裁决（cli.md:301「不替用户裁决」；:291「按配置裁决规则处理」）；决定（cli.md:211「在用户尚未决定时询问处理方式」）。
- 代表证据：`cli.md:221`「如何处理用户裁定或失败后恢复」；`cli.md:301`「不替用户裁决或代替 Agent 判断进度」；`cli.md:211`「在用户尚未决定时询问处理方式」；`cli.md:291`「项目配置按配置裁决规则处理」
- 问题：“用户裁定”“用户裁决”“用户决定”指同一类人工决策，三种写法并存；“配置裁决规则”为另一含义（配置选择规则）。
- 待决：统一为「裁定」「裁决」或「决定」之一；区分“配置裁决规则”的用词。

#### D-66 调用者 / 调用方 / 提交者（发起命令的一方）

- 现有写法：调用方（cli.md:195「调用方需要继续引用的新身份」）；调用者（cli.md:249「调用者可从所留副本或草稿修复后重试」）；提交者（cli.md:247 小节标题「提交者保留写回输入」；:293「stdin 原文由提交者保留」）。
- 代表证据：`cli.md:195`「调用方需要继续引用的新身份」；`cli.md:249`「调用者可从所留副本或草稿修复后重试」；`cli.md:247`「提交者保留写回输入」
- 问题：同一对象（发起命令的 Agent 或编辑器）在三个小节中分别称调用者、调用方、提交者。
- 待决：统一为一个称呼，或定义“提交者”与“调用者”的区别。

#### D-67 指导 / 引导 / guidance（静态文档、JSON 字段、stderr 提示）

- 现有写法：工作指导（cli.md:7「按需读取的工作指导、模板与 references」）；guidance（cli.md:165「以 `guidance` 交付」）；引导（cli.md:156「以 stderr 提供…必要引导」；workspace-init.md:30「必要引导」）；工作流程指导（cli.md:221）。
- 代表证据：`cli.md:7`「按需读取的工作指导、模板与 references」；`cli.md:165`「命令随成功结果附带的追加指导（如 hook 点内容）以 `guidance` 交付」；`cli.md:156`「默认模式以 stdout 提供请求数据和必要结果，以 stderr 提供诊断及必要引导」；`cli.md:221`「等工作流程指导」
- 问题：“指导”同时指 skill 静态文档、JSON 追加字段与工作流程说明，“引导”指 stderr 提示，三者边界未定义。
- 待决：为 guidance 字段、静态指导、stderr 提示分别定名。

#### D-68 build（Project Build / 生产构建 / 构建产物 / xirang-build）

- 现有写法：Project Build（command-reference-consistency.md:18）；生产构建（cli.md:41「输出重建生产构建的提示」）；构建产物（cli.md:43「同步使用构建产物」）；xirang-build（command-reference-consistency.md:19 命令名）。
- 代表证据：`command-reference-consistency.md:18`「描述项目 setup、Project Build、Candidate validation 或 promotion」；`cli.md:41`「输出重建生产构建的提示」；`cli.md:43`「同步使用构建产物」；`command-reference-consistency.md:19`「`xirang-build`」
- 问题：Project Build（Agent 层概念）、生产构建（dist 产物）、构建产物与 `xirang-build` 命令共用 build 词根，指代层级不同。
- 待决：区分“项目构建”（概念）与“产物”（输出）用词，并约定命令名的中文对应。

#### D-69 completion / 补全（shell 补全功能）

- 现有写法：completion（completion-command.md 约 105 次，如标题 :133「Acceptance Case: 归档参数补全」、:139「Project 外 completion」）；补全（completion-command.md 约 11 次，如 :24「项目外动态查询不输出项目建议，保留静态补全」）。
- 代表证据：`completion-command.md:133`「#### Acceptance Case: 归档参数补全」；`completion-command.md:139`「#### Acceptance Case: Project 外 completion」；`completion-command.md:176`「#### Acceptance Case: Dynamic completion providers」；`completion-command.md:24`「项目外动态查询不输出项目建议，保留静态补全」
- 问题：同一概念在标题与正文中交替出现，同一文件中「补全」与 completion 并存。
- 待决：统一为「补全」或 completion（标题与正文一致）。

#### D-70 回执（命令输出提示 vs 归档历史记录）

- 现有写法：回执（completion-command.md:20「不输出成功装饰或重复创建回执」；:305「不附普通创建回执」；:137「带日期的历史补全 SHALL 不建议其回执」；:137「不回退到同名旧回执」）。
- 代表证据：`completion-command.md:20`「不输出成功装饰或重复创建回执」；`completion-command.md:305`「不附普通创建回执」；`completion-command.md:137`「带日期的历史补全 SHALL 不建议其回执」
- 问题：同一文件中，“回执”在 :20、:305 指命令执行后的输出提示，在 :137 指归档目录中的历史完成记录，两种所指不同。
- 待决：区分“输出回执”与“归档记录”的用词。

#### D-71 受管标记 / marker（shell 配置的受管区块标记）

- 现有写法：marker（completion-command.md:242「以 marker（`# Xirang:START`/`# Xirang:END`）在 `~/.bashrc` 中 source 该文件」；:264「using marker-based removal」）；受管标记（输入注 :358「按受管标记维护必要配置」）；受管（:350「卸载只移除受管导入和脚本」）。
- 代表证据：`completion-command.md:242`「以 marker（`# Xirang:START`/`# Xirang:END`）在 `~/.bashrc` 中 source 该文件」；`completion-command.md:264`「using marker-based removal」；`completion-command.md:350`「卸载只移除受管导入和脚本」；`completion-command.md:358`「按受管标记维护必要配置」
- 问题：同一机制在同一文件中以英文 marker / marker-based 与中文「受管标记」「受管」并存，未统一译名。
- 待决：统一为「受管标记」（或 marker）及「受管」的用法。

#### D-72 2 秒缓存 / 2-second TTL（动态补全缓存时长）

- 现有写法：2-second TTL（completion-command.md:183「implement caching with 2-second TTL using class properties」）；2 秒缓存（completion-command.md:354「使用 2 秒缓存」）。
- 代表证据：`completion-command.md:183`「implement caching with 2-second TTL using class properties」；`completion-command.md:354`「使用 2 秒缓存」
- 问题：同一缓存时长在英文验收条目写作 2-second TTL（TTL 未解释），在中文小节写作「2 秒缓存」。
- 待决：统一为「2 秒缓存」或 2-second TTL，并首次解释 TTL。

#### D-73 introspection / 反射（Commander.js 命令树读取函数）

- 现有写法：`introspectCommands(program)`（completion-introspect.md:14「提供 `introspectCommands(program)` 函数」）；反射（completion-introspect.md:12「从 Commander.js 命令树反射生成」）；introspection function（completion-command.md:149「来自 introspection function 的 `CommandDefinition[]`」）；运行时反射函数（completion-command.md:154「通过运行时反射函数从 Commander.js `Command` 实例反射命令树」）。
- 代表证据：`completion-introspect.md:14`「系统 SHALL 提供 `introspectCommands(program)` 函数」；`completion-command.md:149`「来自 introspection function 的 `CommandDefinition[]`」；`completion-command.md:154`「通过运行时反射函数从 Commander.js `Command` 实例反射命令树」
- 问题：同一函数在 completion-introspect 写作 introspectCommands 与“反射”，在 completion-command 写作 introspection function 与“运行时反射函数”，中英与函数名混用。
- 待决：统一以函数名 introspectCommands 或中文“反射函数”指称，并确定英文对照。

#### D-74 注册表（command registry / 诊断 code 表）

- 现有写法：注册表（completion-command.md:337「运行时反射取代静态注册表」）；static command-registry 模块（completion-command.md:342）；静态命令表（completion-command.md:354，输入注）；注册表 code（config-command.md:81）。
- 代表证据：`completion-command.md:337`「运行时反射取代静态注册表」；`completion-command.md:342`「不 import 或引用静态 command-registry 模块」；`config-command.md:81`「诊断使用注册表 code 且消息不带 `Error:` 前缀」
- 问题：同一词在 completion-command 指命令的静态登记结构，在 config-command 指诊断代码登记表，同词两义。
- 待决：按对象区分并定名（命令登记 / 诊断代码表）；是否与「清单 / 登记」统一为同一术语。

#### D-75 全局配置 / 全局工具设置 / 全局工具配置 / 全局文件

- 现有写法：全局工具设置（config-command.md:7「保留全局工具设置的 path、list、get、set、unset、reset、edit」）；全局工具配置（config-command.md:7「它区分项目配置和全局工具配置」）；全局配置（config-command.md:54「返回全局配置绝对路径，退出 0」）；全局文件（config-command.md:89「全局 edit 创建全局文件」）。
- 代表证据：`config-command.md:7`「保留全局工具设置的 path、list、get、set、unset、reset、edit」；`config-command.md:7`「它区分项目配置和全局工具配置」；`config-command.md:54`「返回全局配置绝对路径，退出 0」；`config-command.md:89`「全局 edit 创建全局文件」
- 问题：config-command.md:7 同一句中「全局工具设置」与「全局工具配置」指同一对象；正文又称「全局配置」「全局文件」。
- 待决：统一为「全局工具配置」或「全局配置」，并定义“全局文件”指代的对象。

#### D-76 验证 / 校验 / 检查 / Validation（同一类检查动作）

- 现有写法：验证（4处/2个分片，含 E12 的“独立验证”小节标题）；校验（3处/2个分片）；检查（2处/1个分片）；Validation（1处/1个分片，英文）
- 代表证据：`deterministic-operations.md:7`「程序化校验、验证证据持久化」；`deterministic-operations.md:179`「通过 Validation 呈现 Change 差异」；`extension-mechanism.md:40`「共用引用解析、声明校验与身份归属判定」；`extension-mechanism.md:44`「读取时先验证启用扩展的声明及本点引用」
- 问题：同一类检查在同一文件内分别称校验、验证、检查、Validation；「验证」又指“验证证据”这一持久化产物，词义边界不清。
- 待决：统一为「校验」或「验证」之一 / 区分使用（如「校验」指程序化检查、「验证」指取得证据的完整检查）并定义边界 / Validation 是否保留为英文专名。候选：校验、验证、检查、Validation。

- 补充（验证 / 校验 / 检查 / Validation）：
  - 现有写法：校验（2处，中文，hierarchical-elements 内）；validation（2处，英文，同小节内）
  - 代表证据：`hierarchical-elements.md:21`「唯一 Project Root 校验通过」；`hierarchical-elements.md:23`「root validation SHALL 通过」；`hierarchical-elements.md:40`「SHALL 通过 containment validation」；`hierarchical-elements.md:44`「多层结构的校验与查询 SHALL 保持一致」
  - 问题：同一类检查在中文句中写「校验」，在英文短语中写 validation，同一小节内两种写法并存。
  - 待决：同第 1 条（统一为「校验」或「验证」，并定义 validation 的中文对应）。

- 补充（校验器 / 验证器（同一执行主体））：
  - 现有写法：校验器（2处，「Xirang 输入校验器」「模型校验器」）；验证器（1处，「由验证器执行」）；「校验器验证字段和值合法性」（同段，两词同句并用）
  - 代表证据：`metamodel.md:32`「由 Xirang 输入校验器严格执行」；`metamodel.md:37`「由模型校验器执行约束」；`metamodel.md:43`「校验器验证字段和值合法性」；`metamodel.md:65`「显式声明的 parent/child 约束 SHALL 由验证器执行」
  - 问题：同一执行主体在同一文件中既称校验器，又称验证器，且有时带修饰语；`metamodel.md:43` 同句中两词并用。
  - 待决：统一为「校验器」或「验证器」之一 / 区分“输入校验器”与“模型验证器”并定义。候选：校验器、验证器。

- 补充（校验 / validation / 检查 / 报错 / 错误）：
  - 现有写法：校验（1处，「校验错误或计划检查失败阻塞就绪」）；确定性校验（1处，「确定性校验返回报错」）；validation（1处，英文，「通过 deterministic validation」）；Formal validation 检查（1处）；报错 / 错误（2处）
  - 代表证据：`post-propose-validation.md:18`「校验错误或计划检查失败阻塞就绪」；`post-propose-validation.md:35`「确定性校验返回报错」；`project-build-role.md:23`「通过 deterministic validation」；`project-build-role.md:59`「Formal validation 检查」
  - 问题：确定性检查在同一域内分别称“校验”“validation”“检查”，问题分别称“报错”“错误”“校验错误”。
  - 待决：同第 1 条（统一检查动作的中文术语）；另统一“报错”“错误”“校验错误”的使用边界。候选：校验、validation、检查；报错、错误。

- 补充（validation / 校验 / 验证）：
  - 现有写法：validation（2处，英文，同文件内 :47 与 :70）；验证（1处，「验证 SHALL 区分程序保证与协作结果」）；校验（1处，「组织相应的语义复核和确定性校验」）
  - 代表证据：`project.root.md:47`「validation SHALL 在提升前检测不完整或矛盾的 source」；`project.root.md:90`「验证 SHALL 区分程序保证与协作结果」；`propose-role.md:7`「组织相应的语义复核和确定性校验」；`project.root.md:70`「通过 validation，且用户明确授权」
  - 问题：同一检查动作（validation）在 root 中既写英文 validation，又写「验证」「校验」；`project.root.md:47` 与 `:70` 同文件内英文并用。
  - 待决：同第 1 条。

#### D-77 系统 / CLI / Agent 作为行为主体

- 现有写法：系统（自述 42 次；证据 1 处）；CLI（证据 1 处）；Agent（自述 16 次）；主 Agent、Explore main agent、main explore agent、主 Explore Agent、主代理（自述共 7 种写法）
- 代表证据：`explore-brainstorming.md:31`「系统 SHALL 主动发现用户尚未考虑的决策点」；`explore-brainstorming.md:60`「Agent SHALL 区分用户意图、实现方案与技术事实」；`explore-brainstorming.md:216`「不授权 main explore agent 创建、编辑或删除项目文件」；`deterministic-operations.md:185`「系统 SHALL 使用同一 Change compiler 取得校验与差异」
- 问题：同一章节内同一主体分别称「CLI」与「系统」（DO:14 与 DO:185）；explore-brainstorming 中「系统」可能被误读为息壤系统本身，且与 Agent 系列混用。
- 待决：统一为一种行为主体称谓（如「Agent」「主 Agent」或「CLI」）/ 将「系统」限定为息壤产品本身 / 区分使用并定义边界。候选：系统、CLI、Agent、主 Agent、Explore main agent、主代理。

#### D-78 用户拍板动作（决定 / 确认 / 裁决 / 授权）

- 现有写法：决定（1处）；确认（3处，动词与名词并用：design-record:16、:21「既有确认」、design-exploration:42）；裁决（1处）；授权（隐含于“确认即授权”，2处）
- 代表证据：`design-record.md:14`「只有用户决定才能将设计标为 accepted 或 excluded」；`design-record.md:16`「用户确认即授权记录该部分内容」；`design-record.md:21`「用户新陈述与既有确认矛盾：先裁决，再按裁决局部更新」；`design-exploration.md:42`「用户确认即授权相应记录更新」
- 问题：同一“用户同意并授权落盘”的动作在相邻段落分别称决定、确认、裁决；「确认」兼作动词与名词，指代不稳定。
- 待决：统一为「确认」、「裁决」或「决定」之一 / 区分使用（如「裁决」限于冲突时的判定，「确认」限于同意授权）并定义边界。候选：决定、确认、裁决。

- 补充（接受 / 设计确认（用户批准 Summary 或 Change））：
  - 现有写法：接受（2处，动词，如「另行接受 Summary」）；设计确认（2处，名词与动词，如「只有设计确认」「不承担用户设计确认」）
  - 代表证据：`intent-first-path.md:22`「或另行接受 Summary」；`intent-first-path.md:38`「**只有设计确认**」；`internal-agents.md:7`「不承担用户设计确认」
  - 问题：用户批准 Summary 与 Change 的动作有时叫「接受」，有时叫「设计确认」，文件未说明二者区别。
  - 待决：统一为其一 / 区分「接受」（批准 Summary）与「设计确认」（批准设计）并定义边界。候选：接受、设计确认。

- 补充（用户拍板动作）：
  - 现有写法：裁决（3处，含 post-propose 两处与 project-build 一处 provenance 记录）；确认（1处，「请求用户确认精确版本」）；授权、决定（说明中提及，证据行未列）
  - 代表证据：`post-propose-validation.md:18`「逐项请用户裁决」；`post-propose-validation.md:31`「用户裁决后的最终制品」；`project-build-role.md:41`「并将裁决作为例外 provenance 记录到 `build.md`」；`project-build-role.md:23`「请求用户确认精确版本」
  - 问题：用户的同类决断在 post-propose 中称“裁决”，在 project-build 中同时称“裁决”“确认”“授权”“决定”；“精确版本授权”与“确认”的边界未说明。
  - 待决：同第 3 条（候选：裁决、确认、授权、决定）；另定义“精确版本授权”与“确认”的边界。

- 补充（决策 / 裁决 / 决定 / Decisions（用户决断））：
  - 现有写法：决策（1处，「无法由语义与项目证据确定之决策的授权权力」）；裁决（1处，「请求用户裁决而不自行猜测」）；决定（2处，「已有决定时按决定处理」「用户确认的设计决定」）；层级决策（1处，指另一概念，project.root.md:54）；Decisions（1处，英文，common 的 Decisions）
  - 代表证据：`project.root.md:22`「无法由语义与项目证据确定之决策的授权权力」；`project.root.md:26`「Agent 请求用户裁决而不自行猜测」；`project-config-loading.md:32`「已有决定时按决定处理」；`project-config-management.md:36`「用户确认的设计决定可正常交接」
  - 问题：同一种用户裁决行为在分片内同时用“决策”“裁决”“决定”“Decisions”四种叫法；“层级决策”又指另一概念，形成一词多义。
  - 待决：同第 3 条与第 4 条（统一用户裁决的称谓；区分“层级决策”与用户裁决）。候选：决策、裁决、决定、Decisions、层级决策。

- 补充（用户拍板动作）：
  - 现有写法：须用户允许（1处）；裁决（1处，「属于用户裁决的重大决策点」）；询问（1处，「可直接裁决的选项就地询问」）；选择（1处，「一次询问用户选择」）
  - 代表证据：`propose-workflow.md:40`「须用户允许」；`propose-workflow.md:62`「属于用户裁决的重大决策点」；`propose-workflow.md:75`「可直接裁决的选项就地询问」；`propose-workflow.md:52`「SHALL 一次询问用户选择」
  - 问题：同一种“等待用户作出决定”的动作在同一文件内有允许、裁决、询问、选择等多种说法，未区分是否为不同层次的动作。
  - 待决：同第 3 条；另区分“允许”“询问”“裁决”三类动作并定义。候选：允许、裁决、询问、选择、决定。

#### D-79 决策 / 决定 / decision（多义）

- 现有写法：decision（英文字段值，1处）；决策（指制品「决策记录」及能力「管理决策记录」，2处）；决定（指用户裁决，1处）；记录决策（动词短语，1处）
- 代表证据：`confirmed-design-record.md:14`「decision（pending、accepted 或 excluded）」；`design-record.md:44`「Decision Recording SHALL 在形成过程交接前落定恰好一个记录决策」；`design-record-operations.md:7`「管理决策记录的确定性 CLI 能力」；`design-record.md:14`「只有用户决定才能将设计标为 accepted 或 excluded」
- 问题：同一词根「决策 / decision」承载四种含义：字段值、“对是否记录的决策”、制品「决策记录」、用户裁决「决定」。
- 待决：区分使用并定义边界（字段值 decision / 制品「决策记录」/ 用户裁决「决定」）/ 统一为单一词。候选：决策、决定、decision、Decision Recording。

#### D-80 决策状态：英文原词与中文译名并存

- 现有写法：pending、accepted、excluded（英文，正文 2 处以上）；待确认、已采纳、已排除（中文译名，各 1 处）
- 代表证据：`design-record.md:14`「明确标为 pending」；`design-record.md:14`「已采纳或已排除内容的实质修改」；`design-record.md:25`「待确认条目保留问题、假设或建议」；`design-record.md:19`「可记 pending，不得记 accepted」
- 问题：同组状态值在同一文件中既用英文原词，又译作“已采纳 / 已排除 / 待确认”，没有固定对应。
- 待决：统一为英文状态值 / 统一为中文译名 / 中英对照一次定义后固定使用。候选对应：pending↔待确认；accepted↔已采纳；excluded↔已排除。

#### D-81 制品 / artifact

- 现有写法：制品（2处，中文）；artifact（1处，英文，同句中与「制品」并用）
- 代表证据：`extension-mechanism.md:30`「该制品的 artifact reference」；`extensions.md:7`「为阶段、内部角色与制品编写追加知识」
- 问题：同一句内既写「制品」又写英文 artifact，且 artifact reference 未译。
- 待决：统一为「制品」（artifact 仅作括注）/ 统一为 artifact / 保留英文作为 artifact reference 等专名、正文用「制品」。候选：制品、artifact。

- 补充（制品 / artifact）：
  - 现有写法：制品（1处，中文）；artifact（2处，英文单数，正文与 status 说明）；artifacts（1处，英文复数）
  - 代表证据：`instruction-loader.md:33`「部分 artifacts 完成」；`instruction-loader.md:46`「each artifact shows its output path pattern」；`instruction-loader.md:50`「status --change 的 artifact 数据」；`instruction-loader.md:50`「制品状态加载 SHALL」
  - 问题：同一概念在同一文件内既用「制品」又用 artifact / artifacts，且英文单复数并存。
  - 待决：同第 6 条。

- 补充（制品 / artifact）：
  - 现有写法：制品（1处，「创建完整 change 制品」）；artifact（1处，英文，「artifact dependency order」）；artifact instruction（1处，英文，「artifact instruction 与 template」）；artifacts（1处，英文复数，「Propose 完成 artifacts」）
  - 代表证据：`propose-workflow.md:22`「按 artifact dependency order 生成 apply 所需制品」；`propose-workflow.md:113`「Propose 完成 artifacts、validation 与 report generation」；`propose-workflow.md:134`「执行 artifact instruction 与 template」；`propose-workflow.md:12`「创建完整 change 制品」
  - 问题：同一对象在同一文件中既叫“制品”又叫 artifact / artifacts（英文复数与单数并存）。
  - 待决：同第 6 条与第 37 条（统一为“制品”或 artifact；英文复数与单数并存需定）。

#### D-82 改动 / 变化 / 差异 / diff（已改动内容）

- 现有写法：改动（1处）；变化（1处）；差异（1处）；diff（1处，英文）
- 代表证据：`expected-command.md:7`「以相对当前模型的 diff 呈现改动部分」；`expected-command.md:36`「文本输出中的差异 SHALL 按字段与 Section 的原值比较」；`diff-overview-navigation.md:26`「只有 Sections 变化的宿主」；`deterministic-operations.md:185`「不注册独立 diff 命令」
- 问题：同一「已改动内容」在不同文件、甚至同一文件内分别称改动、变化、差异与 diff，无统一对应。
- 待决：统一为「差异」（diff 作括注）/ 统一为「改动」/ 区分使用（如 diff 指比较产物、改动指被修改对象）并定义边界。候选：改动、变化、差异、diff。

#### D-83 语义对象 / 语义实体 / entity / 实体

- 现有写法：语义对象（定义文件，1处以上）；语义实体（1处）；entity（英文，1处）；实体（1处，如“实体级差异预览”）
- 代表证据：`xirang-definition.md:95`「引用语义对象的唯一依据」；`diff-overview-navigation.md:42`「#### Acceptance Case: 区分语义实体与宿主节点」；`expected-command.md:22`「首行为操作标记、entity 与 identity」；`expected-command.md:14`「实体级差异预览」
- 问题：同一概念在定义文件称语义对象，在 diff 文件称语义实体，在 expected-command 称 entity 或实体，三种以上叫法并存。
- 待决：统一为「语义对象」（entity 仅作括注）/ 统一为「语义实体」/ 区分二者并定义边界；若 entity 为输出字段名，需与字段名保持一致。候选：语义对象、语义实体、entity、实体。

#### D-84 指纹 / fingerprint / digest / 摘要 / summary / excerpt

- 现有写法：指纹（1处）；fingerprint（1处，英文）；digest（1处，英文）；摘要（1处）；summary（1处，英文，指 legacy 字段）；excerpt（1处，英文）
- 代表证据：`deterministic-operations.md:83`「语义指纹不替代写入所需的实际文件基准」；`deterministic-operations.md:168`「Formal fingerprint」；`deterministic-operations.md:172`「Candidate review digest」；`deterministic-operations.md:189`「以展示 excerpt 替代或截断该规范文本」
- 问题：同一文件中“派生标识”与“压缩文本”分别称指纹、fingerprint、digest、摘要、summary、excerpt；digest 与 fingerprint 的区别未说明。
- 待决：统一为中文「指纹」（派生标识）与「摘要」（压缩文本）并定义区分 / 统一为英文术语 / 保留 summary 等作字段名、正文另译。候选：指纹、fingerprint、digest、摘要、summary、excerpt。

#### D-85 Definition 字段的称呼（作者表述 / 作者定义 / 作者概念表述）

- 现有写法：作者表述（1处，Section 标题）；作者定义（1处）；作者概念表述（1处）；字段名 `definition`（同文件多处）
- 代表证据：`element-declaration.md:39`「### Section: 声明作者表述」；`element-declaration.md:41`「声明 `title` 与作者定义的非空 `definition`」；`element-declaration.md:68`「只以 `definition` 持久化作者概念表述」
- 问题：同一字段（definition）在同一文件内分别称作者表述、作者定义、作者概念表述三种叫法。
- 待决：统一为一个中文称谓，并规定它与字段名 `definition` 的对应 / 以字段名 `definition` 为唯一指称。候选：作者表述、作者定义、作者概念表述、definition。

#### D-86 compiler / 编译器

- 现有写法：Change compiler（1处，DO:185）；compiler（2处，英文，DO:185 同句简称与 DO:232）；编译器（1处，expected-command:18，已 grep 核对）
- 代表证据：`deterministic-operations.md:185`「系统 SHALL 使用同一 Change compiler 取得校验与差异」；`deterministic-operations.md:232`「compiler 警告与错误进入 `diagnostics`」；`expected-command.md:18`「使用与 `validate --change` 相同的编译器」
- 问题：同一组件在 DO 文件中同时写作 Change compiler 与 compiler，expected-command 写作「编译器」；输入 所引 DO:185 原文为「使用同一 compiler」，与实际原文「使用同一 Change compiler」不一致（已 grep 核对，以实际原文为准）。
- 待决：统一为「编译器」（compiler 作括注）/ 统一为英文 compiler / 保留 Change compiler 作为专名。候选：编译器、compiler、Change compiler。

#### D-87 窄 / 复杂 变更（narrow change / 窄修改 / 复杂变更）

- 现有写法：窄变更（1处，标题）；窄修改（1处，标题）；narrow change（1处，英文）；复杂变更（1处，标题）
- 代表证据：`explore.md:58`「确认窄变更最低设计集」；`explore-brainstorming.md:190`「窄修改的 Design Summary 格式」；`explore-brainstorming.md:192`「narrow change 不需要独立 components」；`explore-brainstorming.md:179`「复杂变更的 Design Summary 格式」
- 问题：「窄变更 / 窄修改 / narrow change」与「复杂变更」在两个文件中交替指代同一类变更，「窄变更」与「窄修改」是否同一对象未说明。
- 待决：统一为「窄变更」与「复杂变更」（narrow change 作括注）/ 区分「窄修改」与「窄变更」并定义边界。候选：窄变更、窄修改、narrow change；复杂变更。

#### D-88 未决 / 待决 / pending（尚未确认的事项）

- 现有写法：pending（1处，英文）；待决（1处）；未决事项（1处）；未决（1处，如“未决冲突”）
- 代表证据：`explore.md:116`「需保存影响设计的 pending 问题/假设」；`explore.md:112`「不得把待决的设计交给下游猜测」；`explore.md:85`「区分推荐、未决事项与用户确认的排除范围」；`explore-brainstorming.md:163`「未决冲突与过期检查不能放行 Summary」
- 问题：指同一类“尚未确认、待处理”的内容，英文 pending 与中文「未决 / 待决 / 未决事项」混用。
- 待决：统一为「待决」（pending 作括注）/ 统一为「未决」/ 区分「未决事项」（待用户裁决）与 pending（待保存的假设或问题）并定义。候选：未决、待决、未决事项、pending。

- 补充（未决 / 待决 / pending / Source decision）：
  - 现有写法：pending（2处，英文，propose-workflow.md:40 等）；待决事项（1处，propose-workflow.md:62）；未决（2处，propose-workflow.md:74 与 :84）；未决决策（1处，propose-workflow.md:84）；Source decision（1处，英文，propose-workflow.md:74）
  - 代表证据：`propose-workflow.md:40`「pending 可主动维护」；`propose-workflow.md:62`「新发现的待决事项」；`propose-workflow.md:74`「影响目标的实质 Source decision 未决」；`propose-workflow.md:84`「不存在影响 Source 的未决决策」
  - 问题：“仍未确定的决策”在同一文件中有 pending、待决事项、未决、Source decision、未决决策五种写法，且 Source 与 source decision 的大小写亦不统一。
  - 待决：同第 13 条；另统一 Source 大小写与“决策”“事项”的搭配。候选：pending、待决、未决、未决事项、Source decision。

#### D-89 session / 会话

- 现有写法：session（1处，英文，explore.md:120）；会话（1处，explore-role.md:37；同类句中另有「会话切换」）；drift（英文，两文件一致未译）
- 代表证据：`explore.md:120`「发生上下文压缩、session 切换、相关模型 drift 或无法确认当前状态时」；`explore-role.md:37`「当上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时」
- 问题：同一条触发条件在两个文件中一为 session 切换、一为会话切换；drift 仍为英文未译。
- 待决：统一为「会话」（session 作括注）/ 统一为 session / 决定 drift 是否译出。候选：会话、session；drift 是否译出需人定。

- 补充（session / 会话）：
  - 现有写法：session（1处，英文，project-config-loading.md:38）；会话（2处，中文，project-config-loading.md:62「会话记忆」与 propose-role.md:20「会话切换」）
  - 代表证据：`project-config-loading.md:38`「用户外部编辑不触发文件监听或 session 自动刷新」；`project-config-loading.md:62`「不声称清除会话记忆」；`propose-role.md:20`「会话切换」「残余会话内容」
  - 问题：同一概念在 loading 同文件内既写 session 又写「会话」。
  - 待决：同第 14 条。

#### D-90 拆解 / 拆分 / decomposition

- 现有写法：拆解建议（1处，标题）；拆分（1处，正文）；拆分指导（1处，标题）；decomposition（1处，英文，配置名）
- 代表证据：`explore-brainstorming.md:195`「范围检查和拆解建议」；`explore-brainstorming.md:197`「如果过大则建议拆分」；`explore-brainstorming.md:218`「仅在结构设计中应用项目拆分指导」；`explore-brainstorming.md:220`「消费 normalized `decomposition`」
- 问题：同一机制在标题中为「拆解建议 / 拆分指导」，正文为「拆分」，并以 decomposition 作配置名，未统一。
- 待决：统一为「拆分」或「拆解」/ 区分「拆解」（建议动作）与「拆分」（结果）并定义 / decomposition 保留为配置键名并注明中文对应。候选：拆解、拆分、decomposition。

#### D-91 checklist / 清单 / 任务清单

- 现有写法：checklist（2处，英文，标题与正文）；清单（1处，正文）；任务清单（1处，正文）
- 代表证据：`explore-brainstorming.md:12`「必须执行 brainstorming checklist」；`explore.md:112`「无需另建 checklist」；`explore-brainstorming.md:268`「无需独立入口的清单」；`explore-brainstorming.md:105`「全部 Acceptance Cases 或任务清单」
- 问题：同类执行清单在两文件中有 checklist 与「清单」两种叫法，「任务清单」又出现在同一文件；文本未说明三者是否同一对象。
- 待决：统一为「清单」（checklist 作括注）/ 统一为 checklist / 区分「任务清单」与 checklist 并定义。候选：checklist、清单、任务清单。

#### D-92 未初始化 / setup（未建立项目状态）

- 现有写法：未初始化（2处，中文，config-command.md:24、:73）；setup（2处，英文动词，config-command.md:89、:97；其中 :89 同句中夹英文动词名）
- 代表证据：`config-command.md:24`「未初始化也可查看，不创建文件」；`config-command.md:73`「check 未初始化、配置缺失/不可读」；`config-command.md:89`「全局 edit 创建全局文件不改变 setup 独占项目配置创建的边界」；`config-command.md:97`「未 setup 的目录运行 config」
- 问题：同一状态在 :24、:73 写作「未初始化」，在 :89、:97 写作英文「setup」。
- 待决：统一为中文「未初始化」与「初始化」（setup 作命令名）/ 统一为 setup 命令名 / 区分“状态”与“命令”并定义。候选：未初始化、未 setup、setup。

#### D-93 项目配置解析（归属与范围）

- 现有写法：「解析与迁移规则」（extension-mechanism.md:7）；「解析与校验」（extensions.md:7）；指向层级名 Project and Tooling Configuration（extensions.md:7）
- 代表证据：`extension-mechanism.md:7`「也不包含项目配置字段的解析与迁移规则」；`extensions.md:7`「它不包含项目配置的解析与校验（属于 Project and Tooling Configuration）」
- 问题：两文件都声明本文件不负责项目配置解析，但一处写“解析与迁移规则”、一处写“解析与校验”，且只有后者指向层级中的 Project and Tooling Configuration，前者未指向。
- 待决：统一为同一表述并统一指向同一层级名 / 明确“解析”“迁移”“校验”各自归属并定义。候选：解析与迁移规则、解析与校验。

#### D-94 点名与 before / after（hook 点名）

- 现有写法：规范句称「点只用 `before` / `after` 两个词」（1处）；表中 `explore.self-review.before` 等中段写法（多处）；`opt.before` 等不带阶段前缀写法（1处以上）
- 代表证据：`extension-mechanism.md:20`「点只用 `before` / `after` 两个词」；`extension-mechanism.md:25`「`explore.self-review.before`」；`extension-mechanism.md:28`「`opt.before`」（输入未列，已 grep 核对原文）
- 问题：点名规则称只用 before / after 两词，但表中同时出现中段 `self-review` 与不带阶段前缀的 `opt.before` 等写法，规则与示例不对应。
- 待决：统一为规则允许的形式（并修订示例）/ 明确中段名（self-review、opt）是否属于点名的一部分并写入规则 / 区分两类点名。候选：`<阶段>.before`、`<阶段>.self-review.before`、`opt.before`。

#### D-95 第三方扩展 / 项目扩展（非内置扩展）

- 现有写法：第三方扩展（2处，extension-mechanism.md:38、:107）；项目扩展（1处，extension-mechanism.md:38）
- 代表证据：`extension-mechanism.md:38`「第三方扩展名须避开框架保留的配置根键」；`extension-mechanism.md:38`「项目扩展按目录路径引用」；`extension-mechanism.md:107`「第三方扩展声明 `name: optReassessment`」
- 问题：同一段内既称“第三方扩展”又称“项目扩展”，未说明二者是否同一类对象。
- 待决：统一为其一 / 区分二者并定义（如按来源或按引用方式划分）。候选：第三方扩展、项目扩展。

#### D-96 工作区 / workspace / durable workspace / durable core（`.xirang/` 目录）

- 现有写法：durable workspace（2处，英文）；durable core（2处，英文）；`.xirang/`（指目录名，同段多次出现）
- 代表证据：`framework-identity.md:7`「隐藏 `.xirang` durable workspace」；`framework-identity.md:41`「系统 SHALL 创建 `.xirang/` durable core」；`framework-identity.md:57`「durable core SHALL 包含四分区模型」；`framework-identity.md:36`「息壤 durable workspace SHALL 位于项目根目录」
- 问题：同一 `.xirang/` 目录在同一文件内既称 durable workspace 又称 durable core，且 durable 一词在输入的层级定义中未见定义。
- 待决：统一为一个称谓（工作区 / workspace / core）并定义 / 保留英文为专名并给出中文对应 / 确认 durable 是否为受控术语。候选：durable workspace、durable core、工作区、`.xirang/`。

- 补充（工作区 / workspace）：
  - 现有写法：工作区（2处，中文，project-tooling-configuration.md:18 与 project.root.md:58 标题同段）；workspace（2处，英文，project.root.md:60「`.xirang` workspace」等）
  - 代表证据：`project.root.md:58`「独立产品与持久工作区」（标题）；`project.root.md:60`「通过唯一 `xirang` CLI 与 `.xirang` workspace 独立运行」；`project-tooling-configuration.md:18`「建立新工作区并保留已有用户内容」
  - 问题：同一工作区概念在 root 同段内既写「工作区」又写 workspace，tooling 只写「工作区」。
  - 待决：同第 21 条（统一为工作区 / workspace / durable 系列的称谓）。

#### D-97 formal model / 正式模型 / formal Semantic Model

- 现有写法：formal Semantic Model（1处，英文中夹中文专名）；formal model（1处，英文）；正式模型（1处，中文）
- 代表证据：`framework-identity.md:52`「`.xirang/` SHALL 包含 formal Semantic Model」；`framework-identity.md:64`「CLI 读取 formal model」；`extension-mechanism.md:33`「Candidate 已提升为正式模型」
- 问题：同一概念在同一文件中既写 formal Semantic Model 又写 formal model，跨文件又以「正式模型」指代；Semantic Model 的中英并用未统一。
- 待决：统一为「正式模型」（英文括注）/ 统一为 formal Semantic Model / 区分 Semantic Model（概念）与 formal model（已提升的状态）并定义。候选：formal Semantic Model、formal model、正式模型。

#### D-98 废弃旧物的称呼（legacy / retired / 退役 / 旧）

- 现有写法：legacy（1处，英文，non-hidden legacy workspace）；retired（1处，英文，retired workspace cleanup）；退役（2处，中文，命令名与入口）；「旧」（仅见于输入说明，证据行未列）
- 代表证据：`framework-identity.md:42`「SHALL NOT 创建 non-hidden legacy workspace」；`framework-identity.md:59`「promotion 和 retired workspace cleanup MAY 物化」；`framework-identity.md:76`「SHALL NOT 使用退役命令名或 bootstrap 工作流名称」；`framework-identity.md:120`「**不兼容入口退役**」
- 问题：同指“已废弃的旧工作区、旧命令、旧入口”，在同一文件中分别称 legacy、retired、退役，无统一定义。
- 待决：统一为「退役」（legacy/retired 作括注）/ 统一为英文 legacy / 区分“旧工作区”（legacy）与“退役”（已宣布废弃）并定义。候选：legacy、retired、退役、旧。

- 补充（版本字段 / 旧键 / 退役字段（配置版本与历史键））：
  - 现有写法：版本字段（1处）；版本号（1处）；退役字段（1处）；历史字段（说明中提及）；旧键（说明中提及）；历史配置（说明中提及）；不兼容输入（说明中提及）；configVersion（字段名，按未知字段规则诊断）
  - 代表证据：`project-config-loading.md:86`「configVersion 不是配置字段，按未知字段规则诊断」；`project-config-loading.md:116`「新配置不含版本字段」；`project-config-loading.md:140`「无版本号合法」；`project-config-loading.md:136`「报告退役字段和 `CONFIG_REFERENCE_UNREADABLE`」
  - 问题：同一类（configVersion、旧键、stageRules 等）在分片内有“版本字段”“版本号”“退役字段”“历史字段”“旧键”“历史配置”“不兼容输入”等至少 7 种叫法；与第 23 条的 legacy / retired / 退役 有交叠。
  - 待决：统一为一组称谓并定义各自边界（如“版本字段”与“退役字段”区分）/ 确认是否与第 23 条合并为同一术语。候选：版本字段、版本号、退役字段、历史字段、旧键、历史配置、不兼容输入。

#### D-99 产品与框架自称（息壤 / 框架 / 本框架 / 息壤 CLI）

- 现有写法：息壤 CLI（1处）；框架（多处，指产品整体；另 extensions.md:7 指“框架声明的 hook 点”）；本框架（1处）；息壤（多处，自称）
- 代表证据：`framework-identity.md:14`「息壤 CLI 的唯一可执行命令」；`framework-identity.md:24`「用户尝试通过其他命令名称调用本框架」；`framework-identity.md:112`「用户通过 npm 安装框架」；`extensions.md:7`（「框架声明的 hook 点」，同词指不同对象）
- 问题：同一产品在同一文件中既称“息壤 CLI”又称“本框架”“框架”；“框架”在 extensions.md:7 又指 hook 点，指代随语境变化。
- 待决：统一为“息壤”指产品、“息壤 CLI”指命令行、“框架”限于某一义 / 区分使用并定义 / 对“框架”在 hook 语境下改用其他词。候选：息壤、息壤 CLI、本框架、框架。

#### D-100 promote / 提升 / promotion（候选提升为正式模型）

- 现有写法：promotion（1处，英文名词）；提升（1处，中文，extension-mechanism.md:33「已提升为正式模型」）；promote（1处，英文，命令 `candidate promote`）
- 代表证据：`framework-identity.md:59`「promotion 和 retired workspace cleanup MAY 物化」；`extension-mechanism.md:33`「Candidate 已提升为正式模型」；`extension-mechanism.md:62`「`candidate promote` 或 `archive` 失败」
- 问题：同一动作在名词形式为英文 promotion，动词形式在中文为“提升”，在命令中为英文 promote，无统一译名。
- 待决：统一为「提升」（英文括注）/ 统一为 promote（命令与名词同形）/ 命令名保留 promote、正文统一为「提升」并定义。候选：提升、promote、promotion。

#### D-101 替换型定制 / 框架定制点（context、decomposition、reassessment、optReassessment）

- 现有写法：替换型框架定制点（1处，extensions.md:7）；替换型定制（1处，extension-mechanism.md:16）；框架定制点（1处，同句）
- 代表证据：`extensions.md:7`「也不包含替换型框架定制点（context、decomposition、reassessment、optReassessment）」；`extension-mechanism.md:16`「不包含替换型定制：`context`、`decomposition`、`reassessment`、`optReassessment` 保持为框架定制点」
- 问题：同一组框架定制点，前者称“替换型框架定制点”，后者称“替换型定制”并同时称“框架定制点”，修饰语与中心词的对应未说明。
- 待决：统一为「框架定制点」（替换型作修饰）/ 统一为「替换型定制」/ 区分二者并定义。候选：替换型框架定制点、替换型定制、框架定制点。

#### D-102 检出 / checkout（工作区检出）

- 现有写法：检出（2处，中文，定义句）；checkout（3处，英文，正文；其中 :22 同段内中英并用）
- 代表证据：`git-adapter.md:7`「Review 检出检查」；`git-adapter.md:20`「进入实际 checkout」；`git-adapter.md:22`「实际工作 checkout 的本 Change 目录内」；`git-adapter.md:22`「checkout 根目录」
- 问题：同一动作在定义句用“检出”，在正文用英文 checkout，同一段（:22）内也中英并用。
- 待决：统一为「检出」（checkout 作括注）/ 统一为 checkout / 区分“检出”（动作）与“checkout”（工作副本）并定义。候选：检出、checkout。

#### D-103 隔离方式的称呼（方法 / 方式）

- 现有写法：方法（2处，git-adapter.md:20、:44，如“branch 方法”）；方式（2处，git-adapter.md:45、:47，如“worktree 方式”）
- 代表证据：`git-adapter.md:20`「branch 与 worktree 按各自方法执行」；`git-adapter.md:44`「branch 方法须经用户明确确认后切换」；`git-adapter.md:45`「worktree 方式下在源目录恢复 Apply」；`git-adapter.md:47`「worktree 方式下 `sourceRoot` 不在 `originalBranch`」
- 问题：同一隔离选项在同一文件中既称方法又称方式。
- 待决：统一为「方式」或「方法」之一，并与配置值 `isolation` 的命名保持一致。候选：方法、方式。

#### D-104 「当前分支」与配置值 none（隔离）

- 现有写法：当前分支（2处，正文与标题）；none（1处，配置枚举值）；枚举为 ask、branch、worktree、none
- 代表证据：`git-adapter.md:20`「当前分支不需要额外步骤，也不写隔离记录」；`git-adapter.md:36`「`isolation`（ask、branch、worktree、none）」；`git-adapter.md:71`「当前分支隔离（无 `.git-isolation.json`）」
- 问题：配置枚举值写作 none，正文与标题写作「当前分支」，读者无法从配置名直接对应到该行为。
- 待决：统一配置值与正文称谓（如 none 与「当前分支」对应）/ 保留 none 并在正文注明对应 / 分别定义。候选：none、当前分支。

#### D-105 guide / commitGuide / 指导

- 现有写法：guide（2处，英文）；commitGuide（2处，英文配置键）；指导（中文，输入说明提及，证据行未列）
- 代表证据：`git-adapter.md:31`「没有可读 guide 时」；`git-adapter.md:36`「`git.commitGuide` 是核心配置」；`git-adapter.md:50`「commitGuide 不可读」；`git-adapter.md:65`「squash 没有可读 guide」（标题）
- 问题：同一对象在表格、配置、标题中分别写作 guide 与 commitGuide；「指导」与 extension-mechanism 中 guidance 概念同形不同义，未说明。
- 待决：统一为配置键 commitGuide 或正文「提交指导」之一 / guide 作泛称并区分 / 「指导」与 guidance 的关系需定义。候选：guide、commitGuide、指导、guidance。

#### D-106 全局工具配置 / 全局配置 / 全局设置

- 现有写法：全局工具配置（1处，标题）；全局配置（1处）；全局设置（1处）；全局读取（1处）
- 代表证据：`global-config.md:6`「title: 全局工具配置」；`global-config.md:18`「全局配置 SHALL 使用平台规范目录」；`global-config.md:14`「全局设置不决定项目工作流成员」；`global-config.md:28`「全局读取 SHALL 在文件缺失时返回默认值」
- 问题：标题为「全局工具配置」，正文分别用「全局配置」「全局设置」「全局读取」指同一元素。
- 待决：统一为「全局配置」（与标题同步）/ 统一为「全局工具配置」/ 区分「配置」（内容）与「设置」（值）并定义。候选：全局工具配置、全局配置、全局设置。

#### D-107 平台目录的称呼

- 现有写法：平台配置目录（1处）；平台路径（1处）；平台规范目录（1处）
- 代表证据：`global-config.md:7`「平台配置目录」；`global-config.md:14`「提供平台路径」；`global-config.md:18`「全局配置 SHALL 使用平台规范目录」
- 问题：同一目录在定义句、范围句、规范句中分别称「平台配置目录」「平台路径」「平台规范目录」。
- 待决：统一为「平台配置目录」（定义处）或「平台规范目录」/ 明确「路径」与「目录」的区别。候选：平台配置目录、平台路径、平台规范目录。

#### D-108 无效 JSON 的描述（无法解析 / 损坏 / 非法 JSON）

- 现有写法：JSON 无法解析（1处）；缺失与损坏（1处，标题）；非法 JSON（1处）；有效 JSON（1处，对照）
- 代表证据：`global-config.md:28`「JSON 无法解析时」；`global-config.md:38`「#### Acceptance Case: 缺失与损坏」；`global-config.md:40`「非法 JSON 时返回默认值并交付警告」；`global-config.md:20`「有效 JSON」（输入所引，原文未逐字核对）
- 问题：同一情况分别称「无法解析」「损坏」「非法 JSON」，与前文「有效 JSON」形成对照但未定义三者的边界。
- 待决：统一为一种表述（如「非法 JSON」）并定义其包含的情形 / 区分「损坏」（内容）与「无法解析」（语法）。候选：无法解析、损坏、非法 JSON。

#### D-109 投影 / projection

- 现有写法：投影（2处，中文）；projection（2处，英文，如「Full Model runtime projections」「projection key」）
- 代表证据：`global-config.md:48`「在交互终端首次及再次运行只读投影」；`extension-mechanism.md:40`「配置投影、校验和 hook 加载」；`full-model-layout-selection.md:14`「Full Model runtime projections」；`full-model-view.md:33`「相同 projection key」
- 问题：「投影」与英文 projection 在多个文件中并存，无统一写法。
- 待决：统一为「投影」（projection 作括注）/ 统一为 projection / 区分 projection（技术键或对象）与「投影」（动作）并定义。候选：投影、projection。

#### D-110 约束 / constraints

- 现有写法：约束（1处，中文）；constraints（1处，英文）
- 代表证据：`hierarchical-elements.md:40`「适用 Metamodel 约束的正常多层结构」；`hierarchical-elements.md:48`「满足全部可选 Metamodel constraints」
- 问题：同一概念在同一小节的规范句与验收句中分别写作「约束」与 constraints。
- 待决：统一为「约束」（constraints 作括注）/ 统一为 constraints / 区分 constraint 与 constraints 的单复数用法。候选：约束、constraint(s)。

#### D-111 受管标记的称呼（受管依据 / 受管头 / 受管标记 / header / ownership）

- 现有写法：ownership/header（1处，英文并列）；受管头（1处）；受管标记（1处）
- 代表证据：`internal-subagent-generation.md:22`「文件 ownership/header 证据处理，同名不足以证明所有权」；`internal-subagent-generation.md:32`「仅剩受管头」；`internal-subagent-generation.md:52`「无受管标记的文件」
- 问题：判断“是否由工具管理”的依据分别以 ownership/header、受管头、受管标记、受管依据表述，未定义它们是否同一对象。
- 待决：统一为一个中文称谓（并给出英文对应）/ 区分“头部标记”（header）与“所有权依据”（ownership）并定义。候选：受管标记、受管头、受管依据、header、ownership。

#### D-112 接替中断角色的动作（接续 / 恢复 / 接手 / 续用 / 交接 / 换人）

- 现有写法：接续（2处，internal-subagent-generation.md:26、:64；optimization-execution.md:24「可以接续后」）；恢复（2处，「另明示恢复」「恢复原委派」）；接手（2处，「接手者」）；续用（1处，optimization-execution.md:16）；交接（1处，optimization-execution.md:7）；换人（1处，optimization-execution.md:16「或换一位独立判断」）
- 代表证据：`internal-subagent-generation.md:64`「主 Agent 请另一位 Optimizer 接续未交付的 OPT 7」；`optimization-execution.md:16`「决定停止、续用原 Optimizer 或换一位独立判断」；`optimization-execution.md:24`「向原 Optimizer 或接手者说明恢复原委派」；`optimization-execution.md:7`「衔接优化委派、交接、恢复」
- 问题：接替中断角色继续工作的同一动作，在两文件中用接续、恢复、接手、续用、交接、换人多种词指称，定义句与正文未统一。
- 待决：统一为一个动词（如“接续”或“交接”）/ 区分“续用原角色”“接手他人”“恢复原委派”并定义各自边界。候选：接续、恢复、接手、续用、交接、换人。

#### D-113 机制表达形式（载体 / 形态 / 形式）

- 现有写法：形态（1处，「常见形态的提示」）；载体（1处，标题「载体不受封闭枚举限制」）；形式（2处，「不被限定为固定几种形式」「更贴合语义的形式表达机制」）
- 代表证据：`mechanism-expression-authoring.md:7`「是常见形态的提示而非强制」；`mechanism-expression-authoring.md:12`「### Section: 载体不受封闭枚举限制」；`mechanism-expression-authoring.md:14`「不被限定为固定几种形式」；`mechanism-expression-authoring.md:20`「以状态机、时序图、矩阵或结构化数据等更贴合语义的形式表达机制」
- 问题：同一“机制的表达形式”在一个文件内分别称载体、形态、形式，三者关系未定义。
- 待决：统一为一个词（如“形式”）/ 区分“形态”（常见类型）、“载体”（承载物）与“形式”（具体表达）并定义。候选：载体、形态、形式。

#### D-114 实体 / 实例 / instances（Element 与 Relationship 的具体对象）

- 现有写法：实体（1处，「验证模型实体」）；实例（1处，「全部相关实例」）；Relationship instances（1处，英文）；「满足其约束的实体」（同文件 1处，与 Kind 相连）
- 代表证据：`metamodel.md:16`「**验证模型实体**」；`metamodel.md:19`「该 Kind 在 Metamodel 中存在且实体满足其约束」；`metamodel.md:28`「目标模型中的全部相关实例按新约束重新验证」；`metamodel.md:48`「该 Kind 的全部 Relationship instances 共享已声明的」
- 问题：Element 与 Relationship 的具体对象，在同一文件中分别称实体、实例与英文 instances；与第 8 条中「实体」的用法有词形重叠，但指代的对象不同（本条指 Kind 的具体对象）。
- 待决：统一为「实例」或「实体」之一（instance 作括注）/ 区分“实体”（Element）与“实例”（Relationship）并定义。候选：实体、实例、instances。

#### D-115 端点 / endpoint

- 现有写法：端点（1处，中文）；endpoint（1处，英文，「endpoint Kinds」）；sourceKinds / targetKinds（配置字段，未用端点一词）
- 代表证据：`metamodel.md:14`「与关系端点约束」；`metamodel.md:36`「Relationship Kind 限制允许的 endpoint Kinds」；`metamodel.md:37`「Metamodel 以 `sourceKinds` 与 `targetKinds` 声明」
- 问题：同一关系两端的概念，在声明句用中文「端点」，在约束句用英文 endpoint。
- 待决：统一为「端点」（endpoint 作括注）/ 统一为 endpoint / 确认 sourceKinds、targetKinds 是否为专名。候选：端点、endpoint。

- 补充（端点）：
  - 现有写法：端点（2处，中文，节标题与正文）；endpoint（2处，英文）
  - 代表证据：`.xirang/model/elements/relationships.md:22`「改变关系端点」；`.xirang/model/elements/relationships.md:40`「### Section: 校验关系端点」；`.xirang/model/elements/relationships.md:41`「Relationship endpoints SHALL 引用可解析 Elements」；`.xirang/model/elements/relationships.md:44`「relationship endpoint kind 不满足显式 Metamodel constraint」
  - 问题：同一节标题用「端点」，正文用英文 endpoint，且 endpoint 与 constraint 在同段中英混杂。
  - 待决：同第 44 条。

#### D-116 左侧 / 右侧 与 当前侧 / 目标侧（对比的两侧）

- 现有写法：左侧（1处）；右侧完整目标（1处）；当前侧（1处）；目标侧（1处）
- 代表证据：`neovim.md:23`「左侧是当前 Semantic Model 对应的完整内容」；`neovim.md:26`「ADDED 对象的当前侧为空，REMOVED 对象的目标侧为空」；`neovim.md:33`「保存右侧完整目标时」
- 问题：同一左右对比在同一文件中同时用方位词与“当前 / 目标”两套名称，未说明对应关系。
- 待决：统一为其一（如“当前侧 / 目标侧”）并定义 / 说明“左侧 = 当前侧”“右侧 = 目标侧”的对应。候选：左侧/右侧、当前侧/目标侧。

#### D-117 提示区域（status bar / 消息区）

- 现有写法：status bar（2处，英文）；消息区（1处，中文）
- 代表证据：`neovim.md:33`「非空时在 status bar 逐项报告」；`neovim.md:37`「仅在消息区提示」；`neovim.md:62`「Neovim 在 status bar 提示被忽略的修改」
- 问题：提示被忽略字段与首次无效提示使用两种区域名，未说明二者是否为同一位置。
- 待决：统一为其一 / 若为不同区域则分别定义 / 统一中英文写法。候选：status bar、消息区。

#### D-118 填充透明度 / 填充不透明度（同一属性）

- 现有写法：填充透明度（2处，「包含容器填充透明度」「具有填充透明度的容器」）；填充不透明度（2处，「将填充不透明度分别限制为 20%…」「第一层容器填充不透明度为 10%」）
- 代表证据：`nested-container-presentation.md:7`「包含容器填充透明度、边框保持及标题视觉样式」；`nested-container-presentation.md:18`「将填充不透明度分别限制为 20%、14%、10%、7%、5%」；`nested-container-presentation.md:36`「第一层容器填充不透明度为 10%」
- 问题：同一属性在同一文件中既称透明度又称不透明度，且 :18 同段内并用，读者易将数值方向理解反。
- 待决：统一为「不透明度」或「透明度」之一并定义数值方向 / 注明 opacity 对应关系。候选：填充透明度、填充不透明度。

#### D-119 明暗主题 / 浅色和深色主题

- 现有写法：明暗主题（1处）；浅色和深色主题（1处）
- 代表证据：`nested-container-presentation.md:18`「随明暗主题变化的高对比度文字」；`nested-container-presentation.md:32`「在浅色和深色主题中均具有相应的高对比度文字」
- 问题：同一组主题在同一文件中分别以“明暗主题”与“浅色和深色主题”指称，未统一。
- 待决：统一为其一 / 确认二者是否完全等价。候选：明暗主题、浅色和深色主题。

#### D-120 核验 / 核实 / 核对 / 检查 / 对照（检验现状的动作）

- 现有写法：核验（2处，「确定性核验由 CLI 承担」「不逐项重做 Optimizer 的核验」）；核实（1处，「核实原件与对应的实际结果」）；核对（1处，「核对实际提交、暂存和工作区改动」）；检查、对照（输入说明提及，证据行未列）
- 代表证据：`optimization-execution.md:7`「确定性核验由 CLI 承担」；`optimization-execution.md:16`「主 Agent 不逐项重做 Optimizer 的核验」；`optimization-execution.md:23`「核实原件与对应的实际结果」；`optimization-execution.md:24`「核对实际提交、暂存和工作区改动」
- 问题：同为检验现状的动作，全文交替使用核验、核实、核对、对照、检查，多数未区分强度或对象。
- 待决：统一为其一 / 区分“核验”（确定性、由 CLI 执行）与“核对”（逐项比对）等并定义。候选：核验、核实、核对、检查、对照。

- 补充（核实 / 核对 / 核验 / 复核 / 查证）：
  - 现有写法：复核（2处，quality-cli-gate.md:38「复核委派条件」、recovery-protocol.md:20「用原故障…复核」）；核验（1处，quality-orchestration.md:7「操作核验与历史存储」）；查证（1处，quality.md:20）；核实（1处，quality-cli-gate.md:48，输入说明提及）
  - 代表证据：`quality-cli-gate.md:38`「复核委派条件」；`quality-orchestration.md:7`「操作核验与历史存储属于 CLI」；`quality.md:20`「主 Agent SHALL 在整轮评价的基础上查证发现与同机制影响」；`recovery-protocol.md:20`「修正后用原故障和涉及同一机制的其他相关情况复核」
  - 问题：“核实、核对、核验、复核、查证”五个近义动词在同类“检查是否成立”的语义上未统一；quality-cli-gate.md 内“复核”（:38）与“核实”（:48）并用。
  - 待决：同第 49 条（统一检验动作词，区分强度与对象）。

#### D-121 缺陷 / 问题 / 既有缺陷（优化前已存在的问题）

- 现有写法：缺陷（2处，「优化前已存在的缺陷」「当前缺陷交回处理」）；既有缺陷（1处，「顺手修复既有缺陷」）；优化前的缺陷（1处）；问题（1处，「处理自己引入的问题」）
- 代表证据：`optimization.md:54`「优化前已存在的缺陷」；`optimization.md:72`「须作为当前缺陷交回处理」；`optimizer.md:30`「优化前的缺陷、契约冲突和范围外有价值的发现」；`optimizer.md:30`「处理自己引入的问题」
- 问题：指“优化前已有的缺陷”时同一文件使用“缺陷”“既有缺陷”“优化前的缺陷”三种写法，且与“问题”的边界未定义。
- 待决：统一为其一 / 定义“既有缺陷”与“自己引入的问题”的边界。候选：缺陷、既有缺陷、问题。

#### D-122 归属不可靠 / 归属不确定（触发暂停的条件）

- 现有写法：归属或恢复不可靠（1处）；归属或恢复不确定（1处）；受影响的工作（1处）；相关工作（1处）
- 代表证据：`optimization.md:54`「归属或恢复不可靠时暂停受影响的工作」；`optimizer.md:26`「归属或恢复不确定时暂停相关工作并报告具体证据」
- 问题：同一触发条件在两文件中分别用“不可靠 / 不确定”“受影响的工作 / 相关工作”表述，未说明是否为同一规则。
- 待决：统一为同一表述 / 确认两处规则是否等价并统一。候选：不可靠、不确定；受影响的工作、相关工作。

#### D-123 局部验证 / 局部测试（改动后的局部检查）

- 现有写法：局部验证（1处，标题「委托内执行与局部验证」）；局部测试（1处，正文「运行相关局部测试」）
- 代表证据：`optimization.md:48`「### Section: 委托内执行与局部验证」；`optimizer.md:22`「改动后运行相关局部测试」
- 问题：同一做法（改动后运行局部检查）在标题与正文中分别称“验证”与“测试”。
- 待决：统一为其一并定义（“验证”与“测试”是否同义）。候选：局部验证、局部测试。

#### D-124 目标语义（Semantic Model 的期望内容）

- 现有写法：目标语义（2处，「取得目标语义」「提供目标语义」）；适用模型语义（1处）；目标承诺（1处）；本次意图（1处）；`model/expected.md` 与 `xirang expected`（指称方式，见 optimizer.md:14、optimizer-protocol.md:20）
- 代表证据：`optimizer.md:14`「按 `model/expected.md` 取得目标语义」；`optimization.md:38`「保持约定改进成果、实施约束、适用模型语义和行为」；`optimizer-protocol.md:20`「`xirang expected` 按需提供目标语义」；`optimization.md:42`「偏离本次意图或目标承诺」
- 问题：Semantic Model 的目标语义在四处分别称“目标语义”“适用模型语义”“目标承诺”“本次意图”，且 `model/expected.md`、`xirang expected` 为另两种指称方式。
- 待决：统一为其一并定义 / 区分“目标语义”（内容）与“目标承诺”（约定）并定义。候选：目标语义、适用模型语义、目标承诺、本次意图。

#### D-125 不必要复杂度 / 冗余复杂度 / 冗余实现

- 现有写法：不必要复杂度（1处）；冗余复杂度（1处）；不必要的复杂度（1处，optimizer-protocol.md:24）；冗余实现（1处，optimizer-smells.md:16，与“死代码”并列）
- 代表证据：`optimization.md:18`「优先识别可删除或简化的不必要复杂度」；`optimization.md:20`「正确实现含冗余复杂度」；`optimizer-protocol.md:24`「优先消除不必要的复杂度」；`optimizer-smells.md:16`「补丁式冗余实现与死代码」
- 问题：同一概念在 optimization、protocol、smells 中分别写作“不必要复杂度”“冗余复杂度”“不必要的复杂度”“冗余实现”。
- 待决：统一为其一并定义 / 区分“复杂度”（性质）与“冗余实现”（具体形式）。候选：不必要复杂度、冗余复杂度、冗余实现。

#### D-126 未解决事项（遗留问题 / 尚未解决的问题 / 遗留事项 / 未竟尝试）

- 现有写法：遗留问题（1处，optimizer-findings.md:7）；尚未解决的问题（1处，optimizer-findings.md:19）；遗留事项（1处，optimizer.md:18）；未竟尝试（1处，optimizer-protocol.md:50）
- 代表证据：`optimizer-findings.md:7`「遗留问题」；`optimizer-findings.md:19`「尚未解决的问题」；`optimizer.md:18`「遗留事项」；`optimizer-protocol.md:50`「未竟尝试」
- 问题：指同一类“尚未完成或未解决的项”，在四处分别称遗留问题、尚未解决的问题、遗留事项、未竟尝试。
- 待决：统一为其一并定义 / 区分“问题”（缺陷）、“事项”（待办）与“尝试”（过程）。候选：遗留问题、遗留事项、未竟尝试。

#### D-127 post-check / 后检查（Promotion 之后的检查）

- 现有写法：后检查（1处，标题「执行 Promotion 后检查」）；post-check（1处，英文，正文「但 post-check 失败」）
- 代表证据：`project-build-role.md:57`「执行 Promotion 后检查」；`project-build-role.md:63`「但 post-check 失败」
- 问题：同一“promotion 之后的检查”，标题写中文“后检查”，正文写英文 post-check。
- 待决：统一为「后检查」（post-check 作括注）/ 统一为 post-check。候选：后检查、post-check。

#### D-128 clean-context review（审查方式的称呼）

- 现有写法：clean-context semantic review（1处，英文）；Clean-context Semantic Review（1处，标题，首字母大写）；clean-context subagent（1处，英文，指执行主体）；clean-context review（1处，英文）；独立审查（1处，中文）
- 代表证据：`project-build-role.md:23`「clean-context semantic review」；`project-build-role.md:48`「### Section: 委托 Clean-context Semantic Review」；`project-build-role.md:50`「通用 read-only clean-context subagent」；`project-build-role.md:94`「须重新发起 clean-context review」
- 问题：同一审查方式在标题写作 Clean-context Semantic Review，正文有 clean-context semantic review、clean-context review、独立审查等写法，并与 clean-context subagent（执行主体）混指。
- 待决：统一为一个英文术语或中文译名并定义 / 统一大小写 / 区分审查方式与执行主体。候选：clean-context semantic review、clean-context review、独立审查（中文译名输入未给出，需人定）。

#### D-129 context / 背景 / 上下文（配置键与会话语境）

- 现有写法：context（配置键，1处以上）；共同背景（1处）；背景（1处，「背景未变」）；上下文（1处，propose-role 中指会话语境）
- 代表证据：`project-config-loading.md:38`「context 为不超过 50KB 的字符串」；`project-config-loading.md:62`「context 为共同背景」；`project-config-loading.md:108`「切换 Apply 且背景未变、仍可用时复用」；`propose-role.md:18`「在上下文有效期间复用」
- 问题：配置键 context 与「背景」「共同背景」「上下文」交替指代；propose-role 的「上下文」指会话语境，与 context 字段是否同一概念未说明。
- 待决：统一为「context」（配置键）并固定中文译名 / 区分配置字段 context 与会话上下文并定义边界。候选：context、背景、共同背景、上下文。

#### D-130 common（公共基础文件）的称呼

- 现有写法：common（英文，多处）；公共基础（1处）；公共指导（1处）；公共工作面（1处）
- 代表证据：`project-tooling-configuration.md:18`「所选工具获得 common」；`project-tooling-configuration.md:20`「公共基础、阶段流程、专项规则各有唯一来源」；`project-tooling-configuration.md:14`「交付完整公共/阶段工作面」；`project-config-loading.md:38`「common（或内部角色读取其内联的公共基础）」
- 问题：同一公共基础文件有 common、公共基础、公共指导、公共工作面四种写法；tooling:20 同段内「公共基础」与「公共指导」并列，未说明是否同一对象。
- 待决：统一为「common」或「公共基础」之一 / 定义“公共指导”与“公共基础”是否同一对象。候选：common、公共基础、公共指导、公共工作面。

#### D-131 普通读取 / 普通加载 / 「普通」（一词多义）

- 现有写法：普通读取（2处，模式名）；普通加载（2处，模式名）；普通（形容词，指一般字段，2处，如「普通未知字段」「普通非框架字段」）；普通读取结果（1处，表头）
- 代表证据：`project-config-loading.md:14`「普通读取不修改文件」；`project-config-management.md:38`「错误和普通加载对应的警告 SHALL」；`project-config-management.md:28`「保留普通未知字段」；`project-config-loading.md:172`「按普通非框架字段处理」
- 问题：同一查询模式（非 check）在同文件内交替称“普通读取”“普通加载”；“普通”在模式名与形容词（一般字段）两种用法间混用，易混淆。
- 待决：统一为「普通读取」或「普通加载」之一并定义 / 模式名与形容词区分（如模式名改用其他词）。候选：普通读取、普通加载；普通（模式）、普通（一般）。

#### D-132 输出模式名称（详细文本 / 默认模式 / 所选输出模式 / JSON 模式）

- 现有写法：详细文本（1处）；默认模式（1处）；所选输出模式（1处）；JSON 模式（1处，同文件内与 JSON 并列）；JSON（输出形式）
- 代表证据：`project-config-management.md:30`「只读 check SHALL 支持详细文本及 JSON」；`project-tooling-configuration.md:32`「在默认模式交付… 在 JSON 模式一次交付」；`project-config-loading.md:32`「JSON 模式将诊断写入统一对象的 `diagnostics`」；`project-config-management.md:38`「均按所选输出模式交付」
- 问题：「详细文本」「默认模式」「所选输出模式」「JSON 模式」指同一组输出选项，名称不统一，且“默认模式”与“详细文本”是否同一对象未说明。
- 待决：统一为一组模式名（如“文本模式 / JSON 模式”）并定义 / 说明“默认模式”与“详细文本”的对应。候选：详细文本、默认模式、所选输出模式、JSON 模式。

#### D-133 runtime / 运行时

- 现有写法：runtime（英文，1处，project.root.md:66）；运行时（2处，中文，project.root.md:88 与 project-config-management.md:28）
- 代表证据：`project.root.md:66`「runtime SHALL NOT 消费这些 retired inputs」；`project.root.md:88`「先判断运行时 Agent 能否利用已有信息与工具完成任务」；`project-config-management.md:28`「供 CLI、运行时与工作流消费」
- 问题：同一概念在 root:66 用英文 runtime，同文件其他处与 mgmt 用「运行时」，未统一。
- 待决：统一为「运行时」（runtime 作括注）/ 统一为 runtime。候选：运行时、runtime。

#### D-134 阻塞 / 阻碍 / blocker / 缺失项 / 缺口 / gap（阻止继续的问题与缺失内容）

- 现有写法：阻碍（1处，「报告阻碍」）；阻塞（1处，「仍阻塞相关写入」）；blocker（1处，英文，「报告必要 blocker」）；缺失项（1处，「报告缺失项并停止」）；缺口（说明中提及，证据行未列）；gap（说明中提及，证据行未列）
- 代表证据：`propose-workflow.md:81`「必要确认无法取得时报告阻碍」；`propose-workflow.md:98`「仍阻塞相关写入」；`propose-workflow.md:121`「SHALL 报告必要 blocker」；`propose-workflow.md:27`「SHALL 报告缺失项并停止」
- 问题：同一“阻止继续的问题”与“缺失的内容”分别有阻塞、阻碍、blocker 与缺失项、缺口、gap 多种叫法，未统一。
- 待决：统一为「阻塞」（blocker 作括注）与「缺失项」各一个词并定义两者区别。候选：阻塞、阻碍、blocker；缺失项、缺口、gap。

#### D-135 一次性验证 / 一次性命令 / 一次性核实 / 过时测试 / 退役旧测试

- 现有写法：一次性验证（1处）；一次性命令（1处）；一次性核实（1处）；过时测试（1处）；退役旧测试（1处）
- 代表证据：`propose-workflow.md:88`「过时测试原因或一次性验证」；`propose-workflow.md:89`「不预定测试文件、动作或一次性命令」；`propose-workflow.md:172`「验证方案包括一次性核实与退役旧测试的理由」
- 问题：同一类“只跑一次的验证”在 88/89/172 行分别称一次性验证、一次性命令、一次性核实；“过时测试”与“退役旧测试”亦不统一。
- 待决：统一为“一次性验证”或“一次性核实”之一并定义 / 统一“过时测试”与“退役旧测试”的称谓（与第 23、64 条的退役用语协调）。候选：一次性验证、一次性命令、一次性核实；过时测试、退役旧测试。

#### D-136 共享指导文档的指称（共享规则 / 共享协议 / common 的 Decisions）

- 现有写法：共享语义写作规则（1处）；共享模型演进规则（1处）；共享协议（1处）；common 的 Decisions（1处）；共享决策分级、统一决策规则、建模规则、框架规则（输入说明提及，证据行未列）
- 代表证据：`propose.md:94`「按共享语义写作规则检查承诺的实际含义」；`propose.md:53`「过时或不完整的 Definition 按共享模型演进规则处理」；`propose.md:174`「按共享协议维护并绑定」；`propose.md:20`「实质性选择按 common 的 Decisions 处理」
- 问题：指向同一类“共享指导”的表述有多种名称，无统一名称。
- 待决：统一为一个共享指导名称并定义其指向的文件 / 区分各类规则并给出固定名称。候选：共享语义写作规则、共享模型演进规则、共享协议、common 的 Decisions、共享决策分级。

#### D-137 来源历史 / provenance / informative / normative（去向与性质标记）

- 现有写法：来源历史（1处，propose.md:63）；provenance（1处，英文，propose.md:170）；informative（1处，英文，propose.md:63）；normative（2处，英文，propose.md:63 与 :172）
- 代表证据：`propose.md:63`「informative 进入 Plan 或来源历史」；`propose.md:170`「说明材料按性质进入 Plan 或 provenance」；`propose.md:172`「本次无 normative 内容声明」；`propose.md:63`「豁免或无 normative 内容时显式声明无条目需覆盖」
- 问题：同一去向在 63 行写作“来源历史”，在 170 行写作 provenance；normative 在同文件两处出现，且未在本文件定义。
- 待决：统一为“来源历史”或 provenance 之一 / 英文 normative、informative 是否保留并在本文件定义。候选：来源历史、provenance；informative、normative。

#### D-138 Source / 来源（决策依据来源）

- 现有写法：Source（英文大写，propose-workflow.md:74、:84）；source（英文小写，propose-workflow.md:140）；来源（中文，propose.md:146、:174）
- 代表证据：`propose-workflow.md:74`「影响目标的实质 Source decision 未决」；`propose.md:146`「确认前活动来源发生变化」；`propose.md:174`「起草和审阅中出现的新来源也适用」；`propose-workflow.md:140`「要求修正 source」
- 问题：“Source”（决策依据来源）、“来源”（中文）与“source”（小写英文）在同一语义场中混用；Source 与元素来源（provenance）是否为同一概念未说明。
- 待决：统一为其一并定义 / 区分“决策依据来源”与“元素来源”并定义。候选：Source、source、来源。

#### D-139 验证 / 校验 / validation / 核对（CLI 确定性检查，补充 D-76）

- 现有写法：校验（1处，「CLI 校验通过」）；验证（1处，「CLI 实际验证结果」）；validation（1处，英文，propose-workflow.md:113）；“验证策略 / 方式 / 方向”（输入说明提及，证据行未列）
- 代表证据：`propose.md:69`「制品齐全与 CLI 校验通过 SHALL NOT 代替语义就绪判断」；`propose.md:67`「区分 CLI 实际验证结果、Agent 语义判断与尚无证据的部分」；`propose-workflow.md:113`「Propose 完成 artifacts、validation 与 report generation」；`propose.md:61`「CLI 负责结构一致性，语义判断由 Propose 完成」
- 问题：同一 CLI 校验动作在 propose.md 称校验与验证，在 propose-workflow.md 称 validation。
- 待决：同第 1 条。

#### D-140 交互 / 批量 模式名称

- 现有写法：交互推进（1处）；交互模式（1处）；批量模式（1处）；non-interactive mode（1处，英文）
- 代表证据：`propose.md:39`「用户明确要求交互推进时才 SHALL 按一项机制」；`propose.md:39`「批量模式不授予猜测决策的权力」；`propose-workflow.md:102`「用户要求交互模式时」；`propose-workflow.md:53`「non-interactive mode SHALL fail fast」
- 问题：同一对立的两种模式在中英文中分别称交互推进、交互模式，以及批量模式、non-interactive mode，未统一。
- 待决：统一为“交互模式 / 批量模式”或英文 interactive / non-interactive 之一，并定义。候选：交互推进、交互模式、批量模式、non-interactive mode。

#### D-141 元素链接文本的中英混用（`[文本](element:…)`）

- 现有写法：英文链接文本（Change Plan、Decision Recording、Tasks）；中文链接文本（决策记录机制、制品依赖）
- 代表证据：`propose.md:35`「以 [Change Plan](element:change-plan)」；`propose.md:166`「[Decision Recording](element:design-record)」；`propose-workflow.md:170`「按 [决策记录机制](element:design-record)」；`propose-workflow.md:172`「按 [制品依赖](element:artifact-graph)」
- 问题：同一元素（design-record）分别以英文 Decision Recording 与中文「决策记录机制」作链接文本；中英文在同一句内混排。链接目标的 title 不在本分片，无法核对文本与 title 是否一致。
- 待决：统一链接文本为中文或英文 / 以元素 title 为准或以正文用语为准。候选：Change Plan、Decision Recording、Tasks、决策记录机制、制品依赖。

#### D-142 角度 / 维度（Perspective）

- 现有写法：角度（2处，realization.md:7、realization-process.md:7）；维度（2处，realization.md:48、:57）
- 代表证据：`realization.md:7`「两个角度共同解释如何落实用户授权的工作」；`realization-process.md:7`「按落实工作如何发生的过程角度组织」；`realization.md:48`「### Section: 以两个维度完整描述落实」；`realization.md:57`「### Section: 允许跨维度语义覆盖」
- 问题：同一对象（Perspective）在定义句称“角度”，在小节标题与规范句称“维度”，同一文件内两者并用。
- 待决：统一为“角度”或“维度”之一并定义 / 区分二者。候选：角度、维度。

#### D-143 整体效果（共同效果 / 组合效果 / 集成结果）

- 现有写法：共同效果（2处，quality.md:18、:24）；组合效果（1处，quality-orchestration.md:45）；集成结果（1处，quality.md:24）
- 代表证据：`quality.md:18`「核实各项改进与共同效果」；`quality.md:24`「改进及共同效果已有可信依据」；`quality-orchestration.md:45`「按[实施完成条件](element:quality)核实改进及组合效果」；`quality.md:24`「覆盖改进目标和集成结果」
- 问题：同一“各改进合在一起的整体效果”在 quality.md 中作“共同效果”，在 quality-orchestration.md:45 作“组合效果”，同一文件内又作“集成结果”。
- 待决：统一为其一并定义 / 若三者不同则分别定义。候选：共同效果、组合效果、集成结果。

#### D-144 参考 / 指导 / reference（交付物称呼）

- 现有写法：reference（英文，frontmatter 与正文，如 `references-home.md:20`）；指导（输入自述约 42 次，证据行含 :47）；参考（1处，:129）
- 代表证据：`.xirang/model/elements/references-home.md:20`「内置 reference SHALL 唯一物化于项目根」；`.xirang/model/elements/references-home.md:47`「完整专项指导 SHALL 覆盖模型导航」；`.xirang/model/elements/references-home.md:129`「交付 18 份公共参考」
- 问题：同一交付物在 frontmatter、正文与数量句中分别叫 reference、指导、参考，且“指导”在本文件中用量很大。
- 待决：统一为“参考”或“指导”之一并定义 / reference 作为 frontmatter 字段名保留并注明中文对应。候选：reference、指导、参考。

#### D-145 验证 / 校验 / 检查 / validation / Validator（同一检查动作）

- 现有写法：「验证」（semantic-validation.md 内约16次）；「校验」（semantic-validation.md 内约3次；validation-commands.md 内约35次）；「validation」（semantic-validation.md 内约7次）；「Validator」（semantic-model.md 内约12次）；「检查」（validation-commands.md 内约13次）；「联合理解」与「联合验证」并用（1处，见 ）。
- 代表证据：`.xirang/model/elements/semantic-model.md:175`「Validator 发现同一 Element Contract 中两个 Sections」；`.xirang/model/elements/semantic-model.md:167`「校验须报告端点错误」；`.xirang/model/elements/semantic-validation.md:106`「运行完整 validation」；`.xirang/model/elements/semantic-validation.md:109`「验证通过时无 errors」
- 问题：同一检查动作在同一文件中混用“验证/校验/validation”，跨文件又分别用 Validator、校验、检查；validation 与验证在同段内交替。
- 待决：统一为“校验”或“验证”之一（及 Validator/validation 的对应）；或区分“确定性校验”与“语义验证”等并定义边界。

- 补充（校验 / 验证 / 检查 / validation）：
  - 现有写法：「校验」（semantic-validation.md 内约3次；validation-commands.md 内约35次）；「验证」（validation-commands.md 内约6次）；「检查」（validation-commands.md 内约13次，并作命令类别“检查类”）；「validation」（semantic-validation.md 内约7次）。
  - 代表证据：`.xirang/model/elements/semantic-validation.md:14`「语义内容为空时校验通过」；`.xirang/model/elements/semantic-validation.md:38`「validation SHALL 返回 ERROR」；`.xirang/model/elements/validation-commands.md:44`「单项校验作为检查类命令」；`.xirang/model/elements/validation-commands.md:139`「#### Acceptance Case: 验证入口与输出保持独立」
  - 问题：同一文件内“校验”“检查”“验证”“validation”交替指代同一动作，“检查”又作为命令类别名。
  - 待决：统一为“校验”或“验证”；另定义“检查类命令”与“校验”动作的关系；或区分确定性校验与语义验证并定义边界。

#### D-146 projection / 投影（及展示版本、展示数据）

- 现有写法：「投影」（约2处/1个分片）；「projection」（约4处，含 last-known-good projection）；「展示版本」「展示数据」（约2处）。约8处/2个分片。
- 代表证据：`.xirang/model/elements/semantic-browser.md:7`「不负责投影计算与差异视觉表达」；`.xirang/model/elements/semantic-browser.md:40`「清除来自该 Model projection 的 expanded set」；`.xirang/model/elements/xirang-contract-delivery.md:36`「last-known-good projection」；`.xirang/model/elements/xirang-contract-delivery.md:48`「只作用于展示数据」
- 问题：同一生成的展示用投影数据，中文“投影”与英文 projection 在同一文件内交替，并另称展示版本、展示数据。
- 待决：统一为“投影”或 projection；或定义“投影”为对象、“展示版本”为状态。

#### D-147 setup / update 与 安装、新装、初始化、更新

- 现有写法：英文命令名「setup」「update」（约6处/2个分片）；「新装」「更新」（约3处/1个分片）；「安装」「初始化」（约4处/1个分片）；「Workspace Init」（元素名，1处）。
- 代表证据：`.xirang/model/elements/references-home.md:79`「新装和更新都须从实际入口可达」；`.xirang/model/elements/references-home.md:127`「setup 或 update 交付表中全部 39 份」；`.xirang/model/elements/workspace-init.md:14`「安装成功只表示工作区就绪」；`.xirang/model/elements/workspace-init.md:34`「已有模型与用户文件不因初始化被覆盖」
- 问题：同一动作在同一文件内既用英文命令名又用中文动词，「安装 / 新装 / 初始化」与 setup、update 的对应关系未声明。
- 待决：统一为英文命令名；或统一中文动词并声明与命令的对应；或区分使用并定义边界（如“安装”仅指首次 setup）。

- 补充（新工作区 / 新安装 / 新项目）：
  - 现有写法：「新工作区」（1处）；「新安装」（1处）；「新项目」（1处，标题「新项目骨架」「新项目或已有项目」）；与「已有工作区」「已有项目」成对使用（约2处）。约5处/1个分片。
  - 代表证据：`workspace-init.md:18`「新工作区 SHALL 建立项目配置」；`workspace-init.md:20`「新安装和对已有工作区运行 setup 时」；`workspace-init.md:42`「#### Acceptance Case: 新项目骨架」；`workspace-init.md:64`「在新项目或已有项目中显式传 `--project-definition`」
  - 问题：同一情形（尚无工作区）在四处分别称“新工作区”“新安装”“新项目”，并与“已有工作区”“已有项目”成对使用。
  - 待决：统一为“新工作区”或“新安装”；“项目”与“工作区”是否等同需人决定。

#### D-148 评价 / 意见 / opinion（Review 结果）

- 现有写法：「意见」（约2处/1个分片）；「评价」（1处）；「opinion」「opinion 文件」（未译，约2处）；「原始意见」「原评价」「原结论」「先前结论」（约4处）。约9处/1个分片。
- 代表证据：`.xirang/model/elements/reviewer.md:16`「Reviewer 直接读取指定的原始意见」；`.xirang/model/elements/reviewer-protocol.md:32`「写入一个符合生成 schema 的 `opinion.json` 对象」；`.xirang/model/elements/reviewer-protocol.md:105`「不写 opinion 文件」；`.xirang/model/elements/reviewer-protocol.md:7`「从取得委派到交付原始评价」
- 问题：同一交付物（opinion.json 所承载的审查结果）在不同句中称意见、评价、opinion，并有“原始/原/先前”修饰；reviewer.md:16 同段内「原始意见」与「原评价」并用。
- 待决：统一为一个中文名（意见或评价）并定义 opinion 为其文件名；或区分“结果”与“文件”两个词。

- 补充（Review 结果的称呼）：
  - 现有写法：「正式意见」（1处）；「Review 评价」（1处）；「Review 意见」（1处）；「Review opinions」（英文，1处）；「独立意见」（定义层级，1处）。约5处/1个分片。
  - 代表证据：`workspace-commands.md:7`「基线记录与正式意见导入由 Quality 命令承担」；`workspace-commands.md:32`「不包含 Review 评价」；`workspace-commands.md:74`「暂无 Review 意见」；`workspace-commands.md:86`「不包含 Review opinions」
  - 问题：同一份 Review 结果在 commands 中分别称正式意见、Review 评价、Review 意见、Review opinions。
  - 待决：统一为一个名称（如“Review 意见”）；或区分“正式意见”（已导入）与“评价”（未导入）并定义。

#### D-149 源（来源 / 源文件 / 源模块 / 源单元）

- 现有写法：「来源」（约2处）；「源文件」（约1处）；「源模块」（约1处）；「源单元」（约1处，「Semantic Delta 源单元」）。约5处/1个分片。
- 代表证据：`validation-commands.md:18`「来源不安全或不可读」「源文件作为附加模块复制」；`validation-commands.md:30`「任一源模块失败」；`validation-commands.md:34`「Semantic Delta 源单元」；`validation-commands.md:36`「不得写回来源或结果」
- 问题：同指“参与编译的输入单位”，同一文件内分别称源文件、源模块、源单元、来源，且“模块”“单元”与“分区”并存。
- 待决：统一为一个称呼并定义粒度；或分别定义“源文件”（文件）与“源模块”（编译单位）。

- 补充（source（“source”的多重含义））：
  - 现有写法：「source reference」（1处）；「source」（英文，约3处，含参数 `source=candidate`）；「来源」（约2处，「正式模型来源」「Delta 来源」）；「source path」（1处）；Relationship 端点 `source|kind|target`（1处）；「权威语义来源文本」（1处）。约9处/1个分片（E25）。
  - 代表证据：`xirang-contract-delivery.md:44`「统一 source reference 提供单一 Contract」；`xirang-contract-delivery.md:50`「Change 合成正文中继承的 Section 使用正式模型来源」；`xirang-projection-service.md:83`「按 Xirang 关系三元组（`source|kind|target`）」；`xirang-projection-service.md:165`「watcher 在 Windows、macOS 或 Linux 返回 source path」
  - 问题：同一概念在同段内写作 “source”“source reference”与“来源”，且 “source” 同时用作模型文件来源（:14、:165）、关系起点端点（:83）和参数名（`source=candidate`）。
  - 待决：区分使用（如“来源”指文件来源、“端点”指关系起点），并约定 source 作为代码标识是否保留英文。

#### D-150 恢复 与 Resume（接续）

- 现有写法：「恢复入口」（1处）；「Resume 指导」（1处）；「接续」（1处，同句）。约3处/1个分片。
- 代表证据：`.xirang/model/elements/references-home.md:47`「恢复入口在 Apply」；`.xirang/model/elements/references-home.md:51`「由 Apply 的 Resume 指导接续」
- 问题：同一入口分别以中文「恢复」与英文 Resume 指称，同句又用「接续」。
- 待决：统一为中文或英文名；或定义「恢复」（动作）与「Resume」（指导名）的区别。

- 补充（恢复 / 接续 / 续做 / resume）：
  - 现有写法：「接续」（1处，「接续 OPT 原委派」）；「明示恢复」（1处）；「续做」（1处）；「恢复查询」（说明中）；「--resume」（1处）；「换人接续」（1处）。约6处/1个分片。
  - 代表证据：`workspace-commands.md:38`「**接续 OPT 原委派**」；`workspace-commands.md:40`「主 Agent 明示恢复时，受托者使用」；`workspace-commands.md:50`「……均拒绝续做」；`workspace-commands.md:76`「换人接续与普通启动」
  - 问题：同一种恢复式读取在文中称接续、明示恢复、续做、恢复查询、`--resume`，并与“普通启动”并列。
  - 待决：统一为一个动作名；并确定 `--resume` 对应的中文名。

#### D-151 拆分指导 / 分解坐标系 / decomposition（拆分指导的称呼）

- 现有写法：「拆分指导」（约3处/1个分片）；「分解坐标系」（1处）；「decomposition」（配置键，见补充）。
- 代表证据：`.xirang/model/elements/semantic-model-build.md:317`「拆分指导只决定 Element abstraction/refinement 使用的分解坐标系」；`.xirang/model/elements/semantic-model-build.md:322`「并遵循其拆分指导」；`.xirang/model/elements/semantic-model-build.md:334`「review 检查 hierarchy 是否一致应用已选择的拆分指导」
- 问题：指导文件、配置键与概念分别称为 decomposition、拆分指导、分解坐标系，未建立对应关系。
- 待决：统一为一个称呼，并声明配置键、文件名与中文概念的对应。

- 补充（decomposition 配置键的写法）：
  - 现有写法：「decomposition」（无反引号，1处）；「`xirang-semantic-refinement.md`」所指 decomposition（有反引号，1处）；「分解指导」（1处）；「decomposition」（同段，1处）。约4处/2个分片（E20、E25）。
  - 代表证据：`workspace-init.md:26`「decomposition 为 .xirang/references/model/decomposition.md」（无反引号）；`workspace-init.md:30`「分解指导」；`workspace-init.md:28`「保留用户明确 decomposition（包括 c4 或自定义路径）」；`workspace-update.md:56`（表格）「decomposition 仍为 `xirang-semantic-refinement.md`」（有反引号）
  - 问题：配置键 decomposition 在正文中有时加反引号、有时不加；指导语境下又译作“分解”，同一概念两种写法并存。
  - 待决：统一代码格式（反引号与否）与中文译名（“分解指导”或“拆分指导”）；与第 12 条合并决定。

#### D-152 公共指导的称呼（common / xirang-common / 公共基础 / 公共内容 / 公共指导 / 共享指导）

- 现有写法：「common」（约1处）；「xirang-common」（约1处）；「公共基础」（约1处）；「公共内容」（约1处）。约4处/1个分片。
- 代表证据：`skill-generation.md:14`「common 及六个用户阶段」；`skill-generation.md:187`「加载 xirang-common 的指令」；`skill-generation.md:24`「公共基础承载 Philosophy」；`skill-generation.md:22`「#### 入口、公共内容与复用」
- 问题：同一组指导在 common、xirang-common、公共基础、公共内容之间切换；本分片未说明“xirang-common”是否为 common 的 skill 名。
- 待决：统一为一个名称（如 common）；或声明 skill 名、目录名与中文称呼的对应。

- 补充（common 的公共 / 共享指导称呼）：
  - 现有写法：「common」（1处）；「公共指导」（1处，「无工具时仅交付公共指导」）；「共享指导」（1处，「项目共享指导按批次交付一次」）；「项目共享指导」（同句）；「受管 common」（1处）。约5处/1个分片（E25）。
  - 代表证据：`workspace-init.md:22`「交付 common、六个阶段 skills」；`workspace-init.md:24`「项目共享指导按批次交付一次；无工具时仅交付公共指导」；`workspace-update.md:26`「仅剩受管 common 时仍能识别并补齐工作面」；`workspace-update.md:26`「没有工具时只同步公共指导」
  - 问题：同一份文件（common）在同一文件内称为“common”“公共指导”“共享指导”“项目共享指导”，且 update 同段内“共享指导”与“公共指导”并列。
  - 待决：统一为“common”或“公共指导”之一；或定义“共享指导”与“公共指导”的关系。

#### D-153 目标（一词多义：实施目标 / 改进目标 / 变更目标 / 链接目标）

- 现有写法：「目标」指实施目标（约2处，task-decomposition.md）；「改进目标」（1处，Optimizer 语境）；「目标」指 Change 目标模型（1处）；「target」/「目标」指链接目标（1处）；「没有实施目标」「无目标声明」（否定形式，约2处）。约8处/2个分片（E22、E25）。
- 代表证据：`.xirang/model/elements/task-decomposition.md:28`「每个未跳过的目标以所引承诺及 Verify 确定完成边界」；`.xirang/model/elements/task-decomposition.md:34`「实际修正和已有实现的改进目标分开判断」；`.xirang/model/elements/xirang-contract-delivery.md:7`「活动 Change 目标中的 Element Contract」；`.xirang/model/elements/xirang-contract-delivery.md:62`「无法定位引用目标」
- 问题：“目标”同时指实施目标、改进目标、Change 目标模型与链接指向的元素，同一句内还与 target 混用，未区分。
- 待决：区分使用并定义边界（如“实施目标”“改进目标”“目标模型”各用一词）；或保留“目标”并在首次出现时定义。

#### D-154 Verify / 验证方向（必填字段）

- 现有写法：英文字段名「Verify」（约4处，含 task-decomposition 与 validation-commands）；中文「验证方向」（约2处，validation-commands 内）；中文「验证」（指验证动作，约2处，task-decomposition 内）。约8处/2个分片。
- 代表证据：`.xirang/model/elements/task-decomposition.md:28`「以所引承诺及 Verify 确定完成边界」；`.xirang/model/elements/task-decomposition.md:14`「验证失败或缺少必要证据时」；`.xirang/model/elements/validation-commands.md:50`「检查目标声明、引用、处置与验证方向」；`.xirang/model/elements/validation-commands.md:52`「恰一条非空 Verify」
- 问题：同一必填字段在同一文件内既称英文字段名 Verify，又称中文“验证方向”，而“验证方向”未给出字段定义；“验证”（动作）与字段名也同形。
- 待决：统一为“Verify”字段名或“验证方向”；并定义字段与“验证”动作的关系。

#### D-155 diff / 差异（文本差异呈现）

- 现有写法：「文本差异」（定义句，1处）；「diff」（约3处，含标题「查看新增 Section 的合并 diff」）；「Diff tab」（1处）。约5处/1个分片。
- 代表证据：`.xirang/model/elements/text-diff-presentation.md:7`「文本差异呈现是 Xirang Diff Overlay 中将对象 before/after 内容组织为可读文本差异」；`.xirang/model/elements/text-diff-presentation.md:18`「Diff tab」；`.xirang/model/elements/text-diff-presentation.md:42`「#### Acceptance Case: 查看新增 Section 的合并 diff」；`.xirang/model/elements/text-diff-presentation.md:38`「diff 只呈现 after 一栏」
- 问题：同一概念在定义句用“文本差异”，在标题与正文用 diff、Diff tab，未统一。
- 待决：统一为“差异”或 diff；并定义“文本差异”与 diff 是否为同一对象，以及 Diff tab 是否为固定界面名。

- 补充（diff 与 差异）：
  - 现有写法：「差异」（1处，「不负责 projection 计算与差异视觉表达」）；「diff」（1处，「Candidate 的 Contract diff」）；「diagnostics」（同句，未译）。约3处/1个分片（E25）。
  - 代表证据：`xirang-contract-delivery.md:40`「不负责 projection 计算与差异视觉表达」；`xirang-contract-delivery.md:44`「Candidate 的 Contract diff 与 diagnostics 呈现逻辑」；`xirang-contract-delivery.md:36`「显示 diagnostics」；`workspace-init.md:34`「可操作诊断」（对照用例）
  - 问题：同一文件内“差异”与 diff 并存；“diagnostics”未译，与其他 spec 文件中的“诊断”不一致。
  - 待决：统一为“差异”或 diff；并决定 diagnostics 译为“诊断”与否（与第 57 条合并决定）。

#### D-156 迁移 / 移动 / 迁入（整目录搬入 history；另指配置升级）

- 现有写法：「迁移」（指配置升级，1处；指整目录进入 history，1处）；「移动」（1处，「完整移动到 .xirang/history/legacy-<timestamp>/」）；「迁入」（见补充）。约4处/1个分片。
- 代表证据：`workspace-init-update.md:24`「update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写」；`workspace-init-update.md:26`「用户确认后完整移动到 .xirang/history/legacy-<timestamp>/」；`workspace-init-update.md:7`「并维护配置默认值与退役 workspace 的迁移」
- 问题：同一“迁移”既指配置/键的升级，又指把非活动 workspace 整体移入 history；正文另用“移动”表述同一动作。
- 待决：区分使用（如“迁移”仅指配置升级，目录搬迁用“归档”或“移入”）并定义。

- 补充（迁入 / 迁移 / 移动）：
  - 现有写法：「迁移」（指配置升级，1处；指整目录进入 history，1处）；「移动」（1处）；「迁入」（1处）。约4处/1个分片（E25）。
  - 代表证据：`workspace-update.md:36`「不自动迁移、补键或改写」；`workspace-update.md:40`「在用户确认后完整移动到 .xirang/history/legacy-<timestamp>/」；`workspace-update.md:54`（表格）「用户拒绝非活动 workspace 迁移」；`workspace-update.md:87`「确认后原目录完整迁入 history」
  - 问题：同一个“整目录搬入 history”动作在同一文件中分别称“迁移”“移动”“迁入”；其中 :36 的“迁移”指配置自动转换，含义不同。
  - 待决：同第 20 条：区分“迁移”（配置升级）与目录搬入动作，并统一搬入动作的用词。

#### D-157 链接（symlink 与 超链接；引用 / 证据链接）

- 现有写法：「链接」指符号链接（约2处，workspace-init.md）；「链接」指 Markdown 超链接（约2处，xirang-contract-delivery.md）；「symlink」（英文，1处）；「引用」「证据链接」「链接映射」「引用映射」（约4处）。约9处/1个分片（E25）。
- 代表证据：`workspace-init.md:36`「共享目录祖先为链接时 SHALL 在写入前拒绝」；`workspace-init.md:72`「共享分组目录是链接时拒绝写入」；`xirang-contract-delivery.md:64`「链接不带 fragment 时不要求标题定位」；`xirang-contract-delivery.md:228`（标题）「正文证据链接打开目标 Contract」
- 问题：同一中文词“链接”在两份文件中分别指 symlink 与 Markdown 超链接；“引用”“链接”“证据链接”“链接映射”与“引用映射”并存。
- 待决：区分使用（如“符号链接”与“超链接”）并定义；“引用”与“链接”是否同指需人决定。

#### D-158 版本标识：快照 / 版本 hash / fingerprint / version / 清单 / manifest / 缓存

- 现有写法：「快照」（约2处）；「版本 hash」（1处）；「fingerprint」（英文，1处）；「version」（`version: 5`，1处）；「清单」（约2处）；「manifest」（英文，约2处）；「磁盘缓存」「完整缓存」（约3处）；「.cache-likec4」（路径）。约13处/1个分片（E25，跨两文件）。
- 代表证据：`xirang-projection-service.md:135`「HTML、清单及单独加载的语义内容 SHALL 标识同一快照的版本 hash」；`xirang-projection-service.md:7`「runtime manifest 与 fingerprint 失效」；`xirang-projection-service.md:131`「依据显式生成文件清单生成基础 `.cache-likec4`」；`xirang-projection-service.md:142`「服务端发布完整缓存与新 manifest」
- 问题：同一种“当前完整状态的标识”分别称快照、版本 hash、fingerprint、version，同一发布物又称磁盘缓存、完整缓存、清单、manifest，各条 Requirement 之间未统一。
- 待决：统一为一个主称呼（如“快照”或“清单”）；并定义 manifest、fingerprint、version 的关系。

#### D-159 平台称谓（Windows / macOS / Linux / POSIX）

- 现有写法：「Windows、macOS、Linux」（1处）；「Windows/POSIX」（1处）；「Windows 与 POSIX」（1处）；「POSIX」概括两类平台（说明中1处）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/references-home.md:18`「Windows、macOS、Linux 上均可按项目根定位」；`.xirang/model/elements/references-home.md:119`「Windows/POSIX 均能按项目根定位同一 reference」；`.xirang/model/elements/references-home.md:127`「Windows 与 POSIX 上得到相同的组目录」
- 问题：同一文件既列三平台，又以 POSIX 概括其中两类，平台并列写法不统一。
- 待决：统一为全列三平台；或统一以 POSIX 概括并定义其范围（是否包含 macOS）。

#### D-160 托管标记 / 受管 / 归属依据（文件判定依据）

- 现有写法：「受管文件」（1处）；「托管标记」（1处）；「受管依据」（1处）；「托管依据」（说明中1处）；「归属依据」（1处）。约5处/1个分片。
- 代表证据：`.xirang/model/elements/references-home.md:43`「逐文件覆盖清单内的受管文件」；`.xirang/model/elements/references-home.md:133`「无托管标记但内容与已登记的已知版本一致」；`.xirang/model/elements/references-home.md:167`「无受管依据」；`.xirang/model/elements/references-home.md:179`「同名但无归属依据的用户文件」
- 问题：同一判定依据在同一文件中分别称托管标记、受管依据、托管依据、归属依据，且「受管文件」与「托管标记」并用。
- 待决：统一为一个名称；或定义“托管标记”为依据、“受管文件”为结果，并声明“归属依据”是否同义。

#### D-161 业务规格 / 业务建模 / business-specification

- 现有写法：文件 ID「business-specification」（1处）；正文「业务规格」（「语义写作及业务规格」，1处）；加载句「业务建模指导」（1处）。约3处/1个分片。
- 代表证据：`.xirang/model/elements/references-home.md:25`「`model/` | context、expected、authoring、business-specification」；`.xirang/model/elements/references-home.md:47`「语义写作及业务规格」；`.xirang/model/elements/references-home.md:67`「探索或撰写目标项目的功能行为 Contract 前加载业务建模指导」
- 问题：同一指导的文件 ID、正文称呼与加载句分别使用三种名称。
- 待决：统一为单一称呼；或明确英文文件 ID 与中文称呼的对应关系并入术语表。

#### D-162 模板（一词多义）

- 现有写法：「用户模板」（1处）；「源模板」（1处）；「提交说明模板」（1处）；「同名 reference 模板」（即「两个模板声明同名 reference」，1处）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/references-home.md:7`「用户模板路由」；`.xirang/model/elements/references-home.md:43`「按源模板重新交付」；`.xirang/model/elements/references-home.md:69`「框架 SHALL NOT 交付提交说明模板」；`.xirang/model/elements/references-home.md:111`「两个模板声明同名 reference」
- 问题：「模板」在同一文件中分别指用户模板、源模板、提交说明模板与 reference 模板，正文未区分。
- 待决：区分使用并定义边界（按对象加限定词，如“源模板”“用户模板”）；或保留「模板」并在首次出现处定义。

#### D-163 按动作 / 按用途（分组依据）

- 现有写法：「按动作」（2处）；「按用途」（1处）。约3处/1个分片。
- 代表证据：`.xirang/model/elements/references-home.md:20`「reference 按 Agent 当下正在做的事组织」；`.xirang/model/elements/references-home.md:47`「Decision Recording 指导 SHALL 按动作分为三份」；`.xirang/model/elements/references-home.md:121`「Decision Recording 指导按用途载入」
- 问题：同一分组依据在正文称「按动作」，在 Acceptance Case 标题称「按用途」。
- 待决：统一为一个称呼；或确认两者为不同维度并各自定义。

#### D-164 完整目标（目标状态 / 目标态 / 目标内容）

- 现有写法：「目标状态」（约3处/1个分片）；「目标态」（1处）；「目标内容」（1处）。约5处/1个分片。
- 代表证据：`.xirang/model/elements/semantic-delta-entry.md:18`「一个现有实体在目标状态中内容变化」；`.xirang/model/elements/semantic-delta-entry.md:19`「MODIFIED Entry 直接声明其完整目标态而不叙述变化过程」；`.xirang/model/elements/semantic-delta-entry.md:14`「ADDED 与 MODIFIED SHALL 携带对应实体的完整目标内容」；`.xirang/model/elements/section.md:16`「目标状态只改变一个 Section 时」
- 问题：同一件事（完整目标）在 semantic-delta-entry.md 内即混用三种写法。
- 待决：统一为「目标状态」或「目标内容」之一；或区分“整体状态”与“内容”并定义。

#### D-165 修改语 / operation / 操作

- 现有写法：「修改语」（1处）；「操作」（1处）；「operation」（英文字段名，2处，含标题）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/semantic-delta-entry.md:7`「由修改语、entity type 与 identity 构成」；`.xirang/model/elements/semantic-delta-entry.md:33`「同一 entity type 与 identity 在一个 Delta 中 SHALL NOT 存在冲突操作」；`.xirang/model/elements/semantic-delta.md:76`「在 frontmatter 携带 `operation`」；`.xirang/model/elements/semantic-delta.md:96`「返回包含 operation、identity 与 source location 的 ERROR」
- 问题：同一概念分别称“修改语”“操作”“operation”；semantic-delta.md 标题「在 Entry 粒度表达 operation」与正文「修改语」并存。
- 待决：统一为「operation」（字段名）加中文释义；或统一中文名并保留字段名对照。

#### D-166 偏差 / 失守 / 违约 / 缺陷（与承诺不符）

- 现有写法：「偏差」（1处）；「失守」（1处）；「违约」（1处）；「缺陷」（1处）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/reviewer.md:22`「分别说明已证实的偏差、已核实仍成立的情形」；`.xirang/model/elements/reviewer-protocol.md:28`「同一保证曾被指出失守时」；`.xirang/model/elements/reviewer-protocol.md:97`「不据此声称已验证或已证实违约」；`.xirang/model/elements/reviewer-protocol.md:75`「缺陷说明预期、实际及已证实的原因」
- 问题：指“与承诺不符”的同一判断，在 reviewer-protocol.md 内分别称失守、违约、缺陷，reviewer.md 称偏差。
- 待决：统一为一个词（如“偏差”）；或区分“失守”（保证）与“违约”（承诺）并定义。

#### D-167 机制（一词多义：规则单元 / 故障根因）

- 现有写法：「机制」作规则单元（约2处/1个分片，含标题「以独立机制划定 Section」）；「机制」作故障根因（约2处，同分片）。
- 代表证据：`.xirang/model/elements/section.md:19`「### Section: 以独立机制划定 Section」；`.xirang/model/elements/section.md:7`「一个可独立演进的机制或规则体及其蕴含的承诺」；`.xirang/model/elements/reviewer-protocol.md:75`「发现失守时定位产生问题的机制」；`.xirang/model/elements/reviewer.md:22`「Reviewer 负责按机制归并发现」
- 问题：同一词在 section.md 指规则单元，在 reviewer 文件指故障原因，读者可能混淆。
- 待决：区分使用并定义边界（如“规则单元”与“故障根因”各用一词）；或保留一词并在上下文中注明。

#### D-168 Guarantee check / 保证检查

- 现有写法：链接文字「保证检查」（约1处）；英文「Guarantee check」（约3处，同文件）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/reviewer-protocol.md:51`「依据 [保证检查](element:agent-prompt-guidance) 独立识别当前提交须兑现的计划要求」；`.xirang/model/elements/reviewer-protocol.md:69`「由共享的 Guarantee check 和项目适用的范围指导决定」；`.xirang/model/elements/reviewer-protocol.md:75`「依 Guarantee check 确定调查深度」
- 问题：同一检查在同一文件中既以链接文字“保证检查”出现，又以英文“Guarantee check”出现；链接目标名与正文英文名未对齐。
- 待决：统一为中文名或英文名；若保留双名，需在术语中定义对应关系。

#### D-169 被浏览模型的称呼（Model 实例 / Model 值 / Model projection / source）

- 现有写法：「Model 实例」（1处）；「Model 值」（1处）；「Model projection」（1处）；「source」（`candidate` source，1处）；另 `model=candidate` 编码（同文件）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/semantic-browser.md:7`「选择当前被浏览的 Model 实例」；`.xirang/model/elements/semantic-browser.md:40`「当前选中的 Model 值消失」；`.xirang/model/elements/semantic-browser.md:40`「清除来自该 Model projection 的 expanded set」；`.xirang/model/elements/semantic-browser.md:44`「不含 `candidate` source」
- 问题：同一个“被浏览的模型”在 SB 中有四种称呼，且与 `model=candidate` 编码口径不统一。
- 待决：统一为一个称呼（如 Model 或 Expected Semantic Model）；或定义各称呼的适用语境。

#### D-170 active / 活动（中英对译不一）

- 现有写法：「active Candidate」（约2处）；「活动 Change」（约2处，中文）；「一个活动 Change」（同段）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/semantic-browser.md:7`「唯一 active Candidate（若存在）或某一活动 Change 的 Expected Semantic Model」；`.xirang/model/elements/semantic-browser.md:18`「用户在 Model Selection 选中 active Candidate」；`.xirang/model/elements/semantic-browser.md:24`「用户在 Model Selection 选中一个活动 Change 的 Expected Semantic Model」
- 问题：同一状态“活动”在 Change 前译作“活动”，在 Candidate 前保留 active，同一句内中英混用。
- 待决：统一为“活动”或保留 active；或统一为“active”并在术语中说明。

#### D-171 待审提交的指称（受审提交 / 最终提交 / 当前提交 / HEAD）

- 现有写法：「受审提交」（约2处）；「最终提交」（1处）；「受审 HEAD」（1处）；「当前提交」（约2处）；「当前 HEAD」（1处）。约7处/1个分片。
- 代表证据：`.xirang/model/elements/reviewer-protocol.md:26`「实现依据引用最终提交中的路径与行范围」；`.xirang/model/elements/reviewer.md:16`「对照各自受审提交与后续修正，独立核实当前提交的组合效果」；`.xirang/model/elements/reviewer-protocol.md:20`「重读此前评价所审提交到受审 HEAD 的差异」；`.xirang/model/elements/reviewer.md:16`「依据原评价所审提交至当前 HEAD 的实际变化」
- 问题：同一概念（待审的 Git 提交）在 reviewer-protocol 中写“受审提交”“最终提交”“受审 HEAD”，在 reviewer.md 中写“当前提交”“当前 HEAD”；提交与 HEAD 混用。
- 待决：统一为“提交”或“HEAD”之一，并定义“受审”与“当前”的指代范围；或区分“受审提交”（历史）与“当前提交”（最新）。

#### D-172 集成效果 / 组合效果 / 集成结果

- 现有写法：「集成效果」（约1处）；「组合效果」（约1处）；「集成结果」（约1处）。约3处/1个分片（跨两文件）。
- 代表证据：`.xirang/model/elements/reviewer.md:7`「评估改进目标、集成效果或指定改动及影响」；`.xirang/model/elements/reviewer.md:16`「独立核实当前提交的组合效果」；`.xirang/model/elements/reviewer-protocol.md:20`「核实各自受审以来的变化和当前提交的集成结果」
- 问题：同一检查对象（多目标合并后的整体效果）在 reviewer.md 内分别写作“集成效果”与“组合效果”。
- 待决：统一为一个词；或定义“集成效果”（检查对象）与“组合效果”（检查方法）的区别。

#### D-173 整体评价的委派称呼（分组后整体 / 单独整体 / 整体评价 / 组后独立整体）

- 现有写法：「分组后受托整体评价时」（1处）；「单独受托整体评价时」（1处）；「分组后的单独整体委派」（1处）；「组后独立整体」（1处）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/reviewer.md:16`「分组后受托整体评价时」；`.xirang/model/elements/reviewer-protocol.md:20`「单独受托整体评价时」；`.xirang/model/elements/reviewer-protocol.md:35`「分组后的单独整体委派只交付 `overall`」；`.xirang/model/elements/reviewer-protocol.md:53`「组后独立整体」
- 问题：指同一种委派（分组后单独的整体评价），四处四种叫法。
- 待决：统一为一个委派名（如“整体评价委派”）并在定义处给出唯一称呼。

#### D-174 现行目标 / 当前目标

- 现有写法：「现行目标」（1处）；「当前目标」（1处）。约2处/1个分片（跨两文件）。
- 代表证据：`.xirang/model/elements/reviewer.md:22`「对现行目标的符合性评价与语义修订建议分开交付」；`.xirang/model/elements/reviewer-protocol.md:77`「对明确承诺按当前目标评价」
- 问题：指“现在生效的目标”，两文件分别用“现行”与“当前”。
- 待决：统一为“现行”或“当前”之一。

#### D-175 未核实的检查范围（未核实范围 / 未能检查的范围 / 未查范围）

- 现有写法：「未核实范围」（1处）；「未能检查的范围」（1处）；「未查范围」（1处）。约3处/1个分片。
- 代表证据：`.xirang/model/elements/reviewer.md:22`「未核实范围」；`.xirang/model/elements/reviewer-protocol.md:75`「及未能检查的范围」；`.xirang/model/elements/reviewer-protocol.md:89`「及未查范围」
- 问题：三处表达同一“未覆盖的检查范围”，写法各不相同。
- 待决：统一为一个名称（如“未核实范围”）。

#### D-176 原位置 / 旧位置（同段）

- 现有写法：「原位置」（1处）；「旧位置」（1处，同段）。约2处/1个分片。
- 代表证据：`.xirang/model/elements/reviewer-protocol.md:55`「职责全部或部分移出原位置时读取」；`.xirang/model/elements/reviewer-protocol.md:55`「即使旧位置不在 diff 中或外部行为保持不变也适用」
- 问题：同一段内指同一个“职责迁出前的位置”，一处称原位置、一处称旧位置。
- 待决：统一为一个词。

#### D-177 权威（权威依据 / 权威来源 / 权威顺序 / 全局权威顺序）

- 现有写法：「权威依据」（1处）；「权威来源」（1处）；「权威顺序」（1处）；「全局权威顺序」（1处）；「权威」（单独使用，约11处，全文统计）。
- 代表证据：`.xirang/model/elements/semantic-model-build.md:14`「声明的权威依据下推进」；`.xirang/model/elements/semantic-model-build.md:18`「用户明确范围与权威来源」；`.xirang/model/elements/semantic-model-build.md:134`「才将授权范围、权威顺序和当前要求写入」；`.xirang/model/elements/semantic-model-build.md:161`「在全局权威顺序之外记录用户裁决」
- 问题：同一类概念以四种复合词出现，未定义其相互关系。
- 待决：统一为一个主称呼并定义子概念；或保持并在首次出现处给出定义。

#### D-178 review digest / 预检 digest（确认摘要）

- 现有写法：「review digest」（1处）；「digest」（1处）；「预检 digest」（1处）。约3处/1个分片。
- 代表证据：`.xirang/model/elements/semantic-model-build.md:89`「返回绑定该精确版本的 review digest」；`.xirang/model/elements/semantic-model-build.md:94`「CLI 返回可供确认的 digest」；`.xirang/model/elements/semantic-model-build.md:357`「未带快照的预检 digest 不得用于此次交付」
- 问题：同一确认摘要在 :89、:94 称 review digest/digest，在 :357 称“预检 digest”。
- 待决：统一为一个名称；或定义“预检 digest”与“review digest”是否为同一对象。

#### D-179 语义实体的称呼（语义对象 / 语义实体 / 模型实体 / 实体）

- 现有写法：「语义对象」（约1处）；「语义实体」（约1处）；「模型实体」（约1处）；「实体」（约1处，与 entity type 并用）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/semantic-model.md:22`「只以稳定 identity 引用语义对象」；`.xirang/model/elements/semantic-model.md:26`「一个语义实体的文件被移动」；`.xirang/model/elements/semantic-model.md:89`「一个模型实体声明不合法 identity」；`.xirang/model/elements/semantic-model.md:151`「MUST NOT 定位到另一类型实体的存储单元」
- 问题：同一被引用对象在同一文件中有四种称呼，与 entity type 的关系未定义。
- 待决：统一为一个称呼（如语义对象或实体）并定义与 entity type 的关系。

#### D-180 四分区 / 四个逻辑分区

- 现有写法：「四个逻辑分区」（1处）；「四分区源」（1处）；「按四个逻辑分区」（1处）；（说明中另提 build 文件使用「四分区 Candidate」）。约3处/1个分片。
- 代表证据：`.xirang/model/elements/semantic-model.md:31`「完整持久化于 `.xirang/model/` 的 `metamodel`、`elements`、`relationships` 与 `views` 四个逻辑分区」；`.xirang/model/elements/semantic-model.md:108`「只写入四分区源」；`.xirang/model/elements/semantic-model.md:157`「已初始化工作区按四个逻辑分区的语义内容读取」
- 问题：同一组四个目录在同一文件中分别称“四个逻辑分区”与“四分区”。
- 待决：统一为一种写法（如“四个逻辑分区”）。

#### D-181 警告 / warning（诊断级别）

- 现有写法：「警告」（约1处）；「WARNING」（约1处，`ENTITY_PARTITION_MISMATCH` 的级别）；「warnings」（英文，约1处）；「Warning」（约1处，标题式）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/show-command.md:70`「活动 Change 可编译但有警告时」；`.xirang/model/elements/semantic-model.md:76`「产生 `ENTITY_PARTITION_MISMATCH` WARNING」；`.xirang/model/elements/semantic-model-build.md:243`「Formal validation success 且包含 warnings」；`.xirang/model/elements/semantic-model-build.md:241`「**Post-promotion Validation 有 Warning**」
- 问题：同一诊断级别在多份文件中写作“警告”“WARNING”“warnings”“Warning”，大小写与中英形式不统一。
- 待决：统一为中文“警告”或英文“WARNING”；或约定正文用中文、代码标识保留英文并声明对应。

#### D-182 退出结果（退出 1 / exit code 1 / 非零退出）

- 现有写法：「退出 1」（1处，「SHALL 退出 1」）；「exit code 1」（1处）；「非零退出」（1处）。约3处/1个分片。
- 代表证据：`.xirang/model/elements/show-command.md:26`「SHALL 退出 1」；`.xirang/model/elements/show-command.md:41`「以 exit code 1 退出」；`.xirang/model/elements/show-command.md:70`「编译失败非零退出」
- 问题：同一种退出状态在同一文件中分别写作“退出 1”“exit code 1”“非零退出”。
- 待决：统一为一种写法（如“退出码 1”）；需明确“非零”是泛称还是特指码 1。

#### D-183 改动列表 / 改动索引

- 现有写法：「改动列表」（约2处）；「改动索引」（约2处）；「同形」表述（1处，指 `objects` 与改动索引）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/show-command.md:20`「与 `xirang expected` 改动索引相同的改动列表」；`.xirang/model/elements/show-command.md:20`「`objects` 与 `xirang expected` 改动索引同形」；`.xirang/model/elements/show-command.md:65`「再输出与 `xirang expected <change>` 相同的改动列表」
- 问题：同一对象在同一段内既称“改动列表”，又称“改动索引”。
- 待决：统一为一个名称。

#### D-184 维度 / Perspective（语义对象类别）

- 现有写法：「Perspective」（约2处，含 `kind: perspective`）；「维度」（约2处，正文）；「两个维度」（1处，指两类对象）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/semantic-objects.md:7`「是从项目规范语义构成角度组织 Semantic Model 与 Change 的 Perspective」；`.xirang/model/elements/semantic-objects.md:14`「两个维度在自身层级完整描述」；`.xirang/model/elements/semantic-objects.md:4`「kind: perspective」
- 问题：同一语义对象在 frontmatter 与定义句中称 Perspective，正文称“维度”，而“维度”同时用来分类两个对象。
- 待决：统一为 Perspective 或“维度”；若保留两者，需定义“维度”是对象还是分类。

#### D-185 工作树（一词多义：working tree 与 worktree/检出位置）

- 现有写法：「工作树」指未提交改动（1处，英文对应 working-tree diff，1处）；「工作树」指检出位置（1处）；「linked worktree」（1处）；「worktree」（同类，1处）。约4处/1个分片。
- 代表证据：`skill-generation.md:65`「证据涵盖对话、工作树、暂存、HEAD」；`snack-workflow.md:53`「working-tree diff」；`snack-workflow.md:137`「实际工作树在 C 上」；`snack-workflow.md:119`「在尚未写隔离记录的 linked worktree 中」
- 问题：中文「工作树」同时指 git 未提交改动（working tree）与检出位置（worktree），英文又用 worktree、linked worktree 指后者。
- 待决：区分使用（“未提交改动”与“检出”各用一词并定义）；或统一用英文 working tree / worktree。
- 注：证据路径为裸文件名，按输入约定指 `.xirang/model/elements/` 下文件。

#### D-186 无目标 / 无实施目标（五种说法）

- 现有写法：「无目标」（1处）；「没有目标」（1处）；「未记录实施目标」（说明中提及）；「声明无目标」（1处）；「无实施目标」（1处）；固定标记「## Goals: none」（2处，仅此为固定格式）。约6处/1个分片。
- 代表证据：`skill-generation.md:65`「完成且无目标时明确无目标」；`skill-generation.md:125`「工作已完成且没有目标时声明 `## Goals: none`」；`snack-workflow.md:121`「任务文件声明无实施目标」；`snack-workflow.md:129`「在任务文件声明无目标」
- 问题：同一状态有多种中文写法，仅 `## Goals: none` 为固定标记，其余表述不统一。
- 待决：统一为一种中文表述，并以 `## Goals: none` 作为唯一规范标记；或保留自然语言表述但指明标记。

#### D-187 reconcile / 调和 / reconciliation（动作名）

- 现有写法：「调和」（约2处）；「reconcile」（约1处，标题式）；「reconciliation」（1处）。约4处/1个分片。
- 代表证据：`snack-workflow.md:7`「实现先行的调和协议」；`snack-workflow.md:12`「### Section: Snack 条件式 reconcile artifacts」；`snack-workflow.md:83`「仅对已授权结构 reconciliation 应用拆分指导」；`skill-generation.md:65`「按需调和 Plan 与 Delta」
- 问题：同一动作在中文“调和”、英文 reconcile、reconciliation 之间切换；snack-workflow.md:12 标题中英并列。
- 待决：统一为中文“调和”或英文 reconcile；若双写，需在术语表中给出对应。

#### D-188 参数分组与选项的称呼（开关 / 选项 / 两组 / 独立选项）

- 现有写法：「开关」（1处，「两项查询开关」）；「可选项」（1处）；「选项」（1处，「#### Acceptance Case: 独立选项」）；「两组顶层任务」（指 Goals 与 Required Corrections，1处）。约4处/1个分片。
- 代表证据：`.xirang/model/elements/status-command.md:14`「两组顶层任务」；`.xirang/model/elements/status-command.md:28`「两项查询开关均不改变」；`.xirang/model/elements/status-command.md:32`「缺少必需的 --change 及可选项」；`.xirang/model/elements/status-command.md:46`「#### Acceptance Case: 独立选项」
- 问题：同一组 `--no-quality` / `--no-records` 参数在同一文件中分别称“开关”“可选项”“选项”，且“两组”指 Goals 与 Required Corrections 两类任务，与参数无关。
- 待决：统一为一个称呼（如“选项”或“开关”）；并避免“两组”与“两项”同词异指。

#### D-189 次序 / 顺序

- 现有写法：「顺序」（约1处，「安排文件、顺序与实际验证」）；「次序」（约2处，「用户未指定次序」「没有指定次序时」）。约3处/1个分片。
- 代表证据：`.xirang/model/elements/task-decomposition.md:28`「安排文件、顺序与实际验证」；`.xirang/model/elements/task-decomposition.md:42`「#### Acceptance Case: 用户未指定次序」；`.xirang/model/elements/task-decomposition.md:44`「没有指定次序时可先做 G3」
- 问题：同一概念（执行先后）在同一文件中既写“顺序”又写“次序”。
- 待决：统一为“顺序”或“次序”。

#### D-190 交接 / 移交

- 现有写法：「移交」（标题式，1处）；「交接」（约2处，正文）。约3处/2个分片。
- 代表证据：`.xirang/model/elements/snack.md:18`「### Section: 移交验证与收束」；`.xirang/model/elements/snack.md:20`「选择先审查时交接已有实现的范围和基线依据」；`.xirang/model/elements/tool-invocation-references.md:22`「Apply 归档交接只在」
- 问题：同一种“把控制权或信息交给下一步”的动作，snack 标题用“移交”、正文用“交接”，另一文件也用“交接”。
- 待决：统一为“交接”或“移交”。

#### D-191 严格模式 / --strict

- 现有写法：「--strict」（参数名，约1处）；「严格模式」（约2处，模式名）；「严格模式退出 1」（同小节）。约3处/1个分片。
- 代表证据：`validation-commands.md:42`「显式 `--strict` 下所有 warning 均计为失败」；`validation-commands.md:141`「严格模式失败」；`validation-commands.md:203`「严格模式退出 1」
- 问题：同一开关同时以参数名与中文模式名称呼，两者在同一文件内交替使用。
- 待决：统一为参数名或模式名；或约定“严格模式”指模式、“--strict”指开关，并在定义处对照。

#### D-192 诊断 / 错误 / 报错 / 问题 / diagnostics（校验发现的问题）

- 现有写法：「诊断」（约8处）；「错误」（约2处）；「报错」（约1处）；「问题」（约1处）；「diagnostics」（英文，约1处）。约12处/1个分片。
- 代表证据：`validation-commands.md:30`「报告出错模块和位置」；`validation-commands.md:34`「报告 `No deltas found` 类错误」；`validation-commands.md:36`「诊断标明来源」；`validation-commands.md:42`「将各对象的 id、type、具体问题、可用位置和适用行动汇入 `diagnostics`」
- 问题：同指“校验发现的问题”，同一文件内称错误、报错、诊断、问题与 diagnostics，各称呼之间无定义。
- 待决：统一为一个称呼（如“诊断”）；或区分“错误”（级别）与“诊断”（条目）并定义。

#### D-193 聚焦 / focus

- 现有写法：「聚焦」（1处，「导出聚焦且就地展开的 Authored View」）；「focus」（英文，约2处，含 focus Element、focus 下钻）。约3处/1个分片。
- 代表证据：`web.md:20`「focus 不为视图 root 时附带 focus Element 标题」；`web.md:234`「图片导出所见即所得：导出聚焦且就地展开的 Authored View」；`web.md:352`「用户下钻 focus 或就地展开后代」
- 问题：同一概念在 web.md:234 写作“聚焦”，在其他两处写作 focus，未统一。
- 待决：统一为“聚焦”或 focus；或约定 focus 为字段/参数名、“聚焦”为界面用语。

#### D-194 expanded set / 就地展开

- 现有写法：「expanded set」（约2处）；「expanded identities」（1处）；「就地展开」（约2处，「已就地展开后代」）。约4处/1个分片。
- 代表证据：`web.md:38`「expanded set SHALL 只存储于 Controller 会话和 browser history state」；`web.md:54`「已就地展开后代对应的画布内容」；`web.md:66`「将 expanded set 限制为新选择中仍有效且可达的 Elements」；`web.md:183`「URL 不增加 expanded identities」
- 问题：同一状态集合同时以 expanded set、expanded identities、就地展开出现。
- 待决：统一为英文名或中文名；并定义“就地展开”是动作还是状态集合。

#### D-195 工作区（一词多义：项目根 / `.xirang` 工作区）

- 现有写法：「原始工作区」（指原始项目根，1处）；「工作区」（指 `.xirang` 持久化工作区，约2处）。约3处/1个分片。
- 代表证据：`workspace-commands.md:20`「与原始工作区、该 Change 的基线及实施检出同属一个项目」；`workspace-init-update.md:7`「创建或保留 `.xirang` durable workspace」；`web.md:14`「受管工作区路径不安全时」
- 问题：commands 文件的“原始工作区”指原始项目根，init 与 web 的“工作区”指 `.xirang` 持久化工作区，同词两义。
- 待决：区分使用（如“项目根”与“`.xirang` 工作区”）并在术语中定义。

#### D-196 干净 / 洁净 / 脏 / dirty（无未提交改动）

- 现有写法：「干净」（1处）；「洁净」（1处）；「脏检出」（1处）；「dirty」（英文，1处）；「dirty-allowed」（代码标识，1处）。约5处/1个分片。
- 代表证据：`workspace-commands.md:22`「同仓库、独立且干净的 detached 检出」；`workspace-commands.md:40`「原起点和通常的洁净状态」；`workspace-commands.md:50`「脏检出列出相关路径」；`workspace-commands.md:36`「检出含未提交工作则为 `dirty-allowed`」
- 问题：同一“无未提交改动”状态写作干净、洁净，反向写作脏、dirty，且 dirty 在代码标识中出现而正文用中文。
- 待决：统一为“干净/脏”或 clean/dirty；并约定 `dirty-allowed` 等代码标识是否保留英文。

#### D-197 退役 / 非活动 workspace（非活动工作区）

- 现有写法：「退役 workspace」（1处）；「非活动 workspace」（1处）；「非活动工作区」（标题，1处）；「支持迁移的 workspace」（1处）。约4处/1个分片。
- 代表证据：`workspace-init-update.md:7`「退役 workspace 的迁移」；`workspace-init-update.md:26`「对明确支持迁移的非活动 workspace」；`workspace-init-update.md:54`「#### Acceptance Case: 非活动工作区确认」；`workspace-init-update.md:56`「支持迁移的 workspace 在用户确认后完整进入 history」
- 问题：同一对象在 definition 写作“退役”，正文写作“非活动 workspace”，标题写作“非活动工作区”，且 workspace 与“工作区”中英交替。
- 待决：统一为一个称呼（如“非活动工作区”）；并统一 workspace 与“工作区”的写法。

#### D-198 首次写入项目语义（建模 / 项目语义 / 项目定义）

- 现有写法：「首次建模」（1处）；「首次项目语义」（1处）；「项目定义」（1处）；动词「写入」（1处）、「定义」（1处）。约5处/1个分片。
- 代表证据：`workspace-init.md:7`「首次建模由后续 Build 或 Change 完成」；`workspace-init.md:18`「首次项目语义由后续 Build 或 Change 写入」；`workspace-init.md:34`「项目定义留给 Build 或 Change」
- 问题：同一件事（Build 或 Change 首次产生项目模型语义）分别称“建模”“项目语义”“项目定义”，且后续动作在 :18 为“写入”、在 :44 为“定义”。
- 待决：统一为一个名称与一个动词。

#### D-199 修理 / 修复 / 恢复（对损坏项目配置的处理）

- 现有写法：「修理」（1处，「不创建或修理缺失、损坏的项目配置」）；「修复」（约2处，「不修复损坏配置」「不创建或修复」）；「恢复」（1处，「不承担缺失/损坏项目文件恢复」）。约4处/1个分片。
- 代表证据：`workspace-update.md:7`「它不创建或修理缺失、损坏的项目配置」；`workspace-update.md:14`「不修复损坏配置」；`workspace-update.md:24`「全局字段清理不承担缺失/损坏项目文件恢复」；`workspace-update.md:49`（表格）「不创建或修复」
- 问题：同一动作（不创建、不修复损坏的项目配置）分别称“修理”“修复”“恢复”；“缺失、损坏”与“缺失/损坏”写法也不统一。
- 待决：统一为“修复”或“修理”之一；“恢复”是否保留以区分其他语境需人决定。

#### D-200 用户对象 / 用户文件 / 用户目录 / 用户内容（非受管的用户所有物）

- 现有写法：「用户对象」（1处）；「同名用户对象」（1处）；「同名但非受管的用户文件」（表格，1处）；「同名用户目录」（标题下，1处）；「用户 skill」「用户内容」（见说明，约各1处）。约5处/1个分片。
- 代表证据：`workspace-init.md:36`「用户对象挡住必需入口时」；`workspace-update.md:26`「仅有同名用户对象不构成配置」；`workspace-update.md:55`（表格）「同名但非受管的用户文件」；`workspace-update.md:111`（标题下）「同名用户目录占据另一目标」
- 问题：同一类对象（与受管项不重名、不登记的用户所有物）分别称“用户对象”“用户文件”“用户目录”“用户 skill”“用户内容”，未给出统一名。
- 待决：统一为一个上位名称，并按类型加限定词；或声明各称呼的适用对象。

#### D-201 引导 / 指导 / 提示（面向用户的提示信息）

- 现有写法：「指导」（1处，「调用指导由工具适配按需提供」）；「引导」（约2处，「简短配置引导」「报告并引导 setup」）；「提示」（1处，「提示 setup」）。约4处/1个分片。
- 代表证据：`workspace-init.md:22`「调用指导由工具适配按需提供」；`workspace-init.md:30`「完成后 SHALL 给出简短配置引导」；`workspace-update.md:30`「报告并引导 setup」；`workspace-update.md:71`「提示 setup」
- 问题：“指导”多指内容文档（共享指导），“引导”与“提示”均指一次性输出；同一种对 setup 的建议在两处分别用“引导”与“提示”。
- 待决：统一为“引导”或“提示”；并区分“指导”（文档）与一次性输出的用词。

#### D-202 扩展（动词扩充工作区 / 名词扩展机制）

- 现有写法：「扩展」（动词，1处，「setup 建立或扩展息壤工作区的能力」）；「扩展目录」「extensions」「已启用扩展」（名词，约3处）。约4处/1个分片。
- 代表证据：`workspace-init.md:7`「setup 建立或扩展息壤工作区的能力」；`workspace-init.md:18`「内置扩展目录 `.xirang/extensions/git/`」；`workspace-init.md:26`「extensions 为 [git]」；`workspace-init.md:30`「已启用扩展」
- 问题：:7 的“扩展”是动词（扩充工作区），其余为“扩展机制/extensions”名词；同一词在一句话内可能被误读。
- 待决：区分使用（动词与名词各用不同词），或保留并在首次出现处定义。

#### D-203 项目配置 / 项目文件 / 配置文件（同一 YAML 配置）

- 现有写法：「项目配置」（约2处）；「项目文件」（约2处，含 update 同段）；「配置文件」（约1处）；「项目定义」（配置的另一层义）。约5处/1个分片。
- 代表证据：`workspace-update.md:14`「不创建缺失工作区或项目配置」；`workspace-update.md:36`「update 保留已有项目文件、值、注释和排版」；`workspace-update.md:24`「不承担缺失/损坏项目文件恢复」；`workspace-init.md:34`「配置文件存在时保留原内容」
- 问题：同一份 YAML 配置在四处分别称“项目配置”“项目文件”“配置文件”，其中 update:24 与 :36 同段内混用。
- 待决：统一为一个名称（如“项目配置”）并定义其对应文件路径。

#### D-204 stale / 过期 / 旧 / 半更新（陈旧或未完成内容）

- 现有写法：「stale content」（英文，1处）；「过期内容」（1处）；「旧正文」（说明中，1处）；「半更新正文」（1处）；「旧请求」（1处）。约5处/1个分片。
- 代表证据：`xirang-contract-delivery.md:14`「旧请求不得显示 stale content」；`xirang-contract-delivery.md:121`「SHALL NOT 显示过期内容」；`xirang-contract-delivery.md:139`「SHALL NOT 短暂显示 A 的内容」；`xirang-contract-delivery.md:36`「不展示半更新正文」
- 问题：“stale content”“过期内容”“旧正文”“半更新正文”指同一类陈旧或未完成内容，四种叫法分散在不同 Requirement 与 Acceptance Case 中。
- 待决：统一为一个名称（如“过期内容”）；并决定英文 stale 是否保留。

#### D-205 保留值（reserved）

- 现有写法：「reserved identifier」（1处）；「reserved 编码」（1处）；「保留值」（说明中，未用于正文）。约2处/1个分片（E25，跨两文件）。
- 代表证据：`xirang-projection-service.md:110`「SHALL NOT 依赖 Change Selection 的 reserved identifier」；`xirang-contract-delivery.md:44`「不得使用 `source=change:candidate` reserved 编码」
- 问题：同一“保留值”概念在两文件中均保留英文 reserved，未在中文中给出对译。
- 待决：统一为中文“保留值”或英文 reserved；或声明为代码标识保留英文。

#### D-206 文字空间 / 文本空间 / 文字大小 / 字号（节点内文字区域与字号）

- 现有写法：「文本空间」（1处，「节点形状与内边距限定的文本空间内测量」）；「文字空间」（1处，「文字空间不足时」）；「文字大小」（1处）；「字号」（1处，「趋向 13px」所指）。约4处/1个分片。
- 代表证据：`zoom-level-presentation.md:7`「调节内容密度与文字大小的呈现能力」；`zoom-level-presentation.md:18`「在节点形状与内边距限定的文本空间内测量」；`zoom-level-presentation.md:24`「文字空间不足时 SHALL 以节点边界约束为准」；`zoom-level-presentation.md:20`「容器标题 SHALL 随缩放趋向 13px」
- 问题：同一概念（节点内可供文字使用的区域）在 :18 写作“文本空间”，在 :24 写作“文字空间”；“文字大小”与“字号”也并用。
- 待决：统一“文本空间”或“文字空间”；“文字大小”与“字号”是否同指需人决定。

#### D-207 zoom / 缩放（画布缩放）

- 现有写法：「zoom」（英文，约2处，含「画布 zoom」）；「缩放」（中文，约2处，「随缩放趋向」「缩放值」）。约4处/1个分片（E25，跨两文件）。
- 代表证据：`zoom-level-presentation.md:14`「随画布 zoom 调节节点名称」；`zoom-level-presentation.md:20`「容器标题 SHALL 随缩放趋向 13px」；`zoom-level-presentation.md:18`「根据量化后的画布 zoom 分级呈现节点文本」；`xirang-diff-overlay.md:112`「其中 zoom 为量化后的缩放值」
- 问题：同一概念在同一文件中既写英文 zoom，又写中文“缩放”；diff-overlay:112 在同一公式中写作“缩放值”并保留 zoom 变量名。
- 待决：统一为“缩放”或 zoom；或约定 zoom 为变量名、“缩放”为概念名并在术语中定义。

#### D-208 outline / 描边 与 badge / 徽章（diff 视觉标记）

- 现有写法：「outline」（英文，约2处）；「描边」（约2处，「描边颜色」「绿色 dotted 描边」）；「badge」（英文，1处）；「徽章」（约2处，「`+` 徽章」）。约8处/1个分片（E25，单分片内）。
- 代表证据：`xirang-diff-overlay.md:18`「以 outline 颜色、diff badge 与 dim 透明度标记」；`xirang-diff-overlay.md:110`「节点 ADDED、MODIFIED、REMOVED 描边颜色 SHALL 分别为」；`xirang-diff-overlay.md:66`「节点具有绿色 dotted 描边、独立 `+` 徽章」；`xirang-diff-overlay.md:38`「可见节点与边以 outline 与 badge 标记其 operation」
- 问题：同一视觉元素在 :18、:38 写作 outline / badge，在 :66、:110 写作描边 / 徽章，未统一对译。
- 待决：统一为英文或中文；或声明 outline 与“描边”、badge 与“徽章”的对应。

#### D-209 dim / 淡化 / 透明度 / ghost（降低可见度的视觉手段）

- 现有写法：「dim 透明度」（1处）；「主体淡化」（1处）；「REMOVED ghost」（英文，2处）；「ghost」未译（与中文“幽灵”无对应）。约4处/1个分片（E25，单分片内）。
- 代表证据：`xirang-diff-overlay.md:18`「与 dim 透明度标记可见节点」；`xirang-diff-overlay.md:112`「启用主体淡化」；`xirang-diff-overlay.md:76`「diff-only 中同时存在未变化叶子节点和 REMOVED ghost」；`xirang-diff-overlay.md:112`「REMOVED ghost 为 45%」
- 问题：同一降低透明度的视觉手段在 :18 称“dim 透明度”，在 :112 称“主体淡化”；ghost 未译。
- 待决：统一为“淡化”或 dim；并确定 ghost 是否译名或保留英文。

#### D-210 Definition Excerpt / excerpt / 摘要 / summary

- 现有写法：「Definition Excerpt」（大写，1处）；「Definition excerpt」（句首，1处）；「excerpt」（1处）；「summary」（LikeC4 字段，1处）；「摘要」（1处，zoom-level 文件）；「可用摘要」（同句）。约6处/1个分片（E25，跨两文件）。
- 代表证据：`xirang-projection-service.md:44`「确定性派生 Definition Excerpt」；`xirang-projection-service.md:46`「Definition excerpt SHALL 对 trim 后文本取空行前第一段」；`xirang-projection-service.md:37`「只供 Browser 紧凑展示的确定性 excerpt 映射为 LikeC4 `summary`」；`zoom-level-presentation.md:18`「呈现名称与可用摘要」
- 问题：同一派生文本分别称“Definition Excerpt”（大小写不一）、excerpt、summary，同一概念的中文“摘要”又出现在 zoom-level-presentation.md，与 excerpt 的 Requirement 未建立对应。
- 待决：统一为“Definition Excerpt”或“摘要”；并约定 LikeC4 `summary` 字段与其的对应。

#### D-211 watcher / 监听 / 变化事件（文件系统监视）

- 现有写法：「watcher」（英文，约2处，「watcher 事件」「watcher 在 …返回」）；「被监听的 live 目录」（1处）；「事件」（1处）；「watcher 事件」（1处）；「监听」（说明中，1处）。约5处/1个分片（E25，单分片内）。
- 代表证据：`xirang-projection-service.md:131`「不整体替换被监听的 live 目录」；`xirang-projection-service.md:165`「watcher 在 Windows、macOS 或 Linux 返回 source path」；`xirang-projection-service.md:187`「将活动 Change 目录自身事件……视为重建 manifest 的信号」；`xirang-projection-service.md:189`「缺少 filename 的 watcher 事件」
- 问题：文件系统监视器在 :131 写作“被监听的目录”，其事件在 :165、:189 写作 watcher 事件，在 :187 写作“事件”。
- 待决：统一为“watcher”或“监听”；并约定“事件”是否指 watcher 事件。

### E. 规范性措辞

SHALL / MUST / 须 / 必须 / 应 / 不得 等义务词的分布与混用。

#### 规范性措辞全局分布

口径（grep -o -F 实测，非输入计数）：`.xirang/model/elements/` 148 个 + `metamodel/` 14 个 + `xirang-definition.md`、`xirang-contract.md`、`AGENTS.md`，共 165 个 .md。`须` 计数含「必须」「无须」，`应` 计数含「应当」「应该」「应用」等非规范用法（未逐条区分）。

| 词 | 出现次数 / 文件数 | 典型用法 |
|---|---|---|
| SHALL（含 SHALL NOT、SHALL 不） | 2370 / 148 | 句中助动词，多为「主语 SHALL 谓语」，如「Agent SHALL 主动说明问题」 |
| SHALL NOT | 265 / 72 | 「SHALL NOT 包含 …」「SHALL NOT 创建 …」 |
| SHALL 不 | 48 / 32 | 「SHALL 不生成角色制品」「Web SHALL 不提供 …」 |
| MUST（含 MUST NOT） | 57 / 20 | 集中在 validation-commands（11）、tdd-checkpoints（10）；其余文件 1–4 处 |
| MUST NOT | 28 / 14 | 「MUST NOT 读取 active Change」 |
| MAY | 48 / 25 | 「Agent MAY 主动新增」「MAY 使用 green」 |
| 须 | 251 / 80 | 「须经用户决定」「须先取得…同意」 |
| 必须 | 58 / 34 | 「用户指定的次序必须保留」 |
| 应 | 363 / 93 | 「应停止并说明」「应向用户询问」，亦含「应用」等非规范用法 |
| 应当 / 应该 / 不应 | 3 / 7 / 7 | 「载体应当去除语法噪音」 |
| 不得 | 143 / 54 | 「不得替代」「不得当作零对象」 |
| 禁止 | 17 / 14 | 「禁止修改 implementation 或正式模型」 |
| 不能 / 不允许 / 不可 / 只能 | 162 / 64；6 / 6；116 / 56；5 / 5 | 「不能擅自替换」「不允许记录…」「不可…」「只能…」 |
| 可以 / 允许 | 67 / 39；93 / 52 | 「可以交付」「允许相应集合为空」 |
| 无须 / 无需 / 不要求 | 17 / 14；54 / 40；66 | 「无须重复询问」「无需读取旧路径」「不要求另行接受」 |

输入层面（各分片发现所引用的文本，统计于 108 条发现）：「不得」「须」「SHALL」相关发现覆盖全部 27 个分片。root 文档分布：`xirang-definition.md` 中 SHALL、MUST、应当、禁止均为 0，「须」独立 3 处（另「必须」5 处）、应 25、不得 4、可以 13；`xirang-contract.md` 中 SHALL、MUST、须、应当、禁止均为 0（「必须」1 处，其中「须」字计数 1 来自「必须」）、不得 5、应 4；`AGENTS.md` 中仅「应」2 次。`guidance/`（54 个 .md）中 SHALL 7、MUST 21，须/应/不得为 0。

#### E-1 义务规范词在同段或同文件内混用（SHALL / 须 / 必须 / 应 / 不得 / MUST）

- 现有写法：SHALL（不含否定形式约2057处，27个分片）；须（约251处，含必须、无须，27个分片）；必须（约58处，22个分片）；不得（约143处，27个分片）；应（约363处，15个分片，含非规范用法）；MUST（约57处，15个分片）
- 代表证据：`agent-prompt-guidance.md:28`「每项“某情况成立”的判断 MUST 有可信证据」；`change-formation.md:14`「超出依据的能力须经用户决定」；`apply.md:76`「已移除承诺的专用实现必须在本次 Change 内退役」；`xirang-definition.md:313`「整体 Review 的发现须先依其性质和实际影响处理」
- 问题：同一文件、同一段，甚至同一句内 SHALL、MUST、须、必须、不得 并用，同类义务的强度与词形无统一映射；`xirang-definition.md`、`AGENTS.md` 无 SHALL/MUST，全部以中文表达。
- 待决：统一为一套规范词（全英文 / 全中文），或区分使用并定义边界（如英文用于结构化条款、中文用于叙述条款）；确定后给出每个词的强度表。

#### E-2 中文义务词强度层级（须 / 必须 / 应 / 应当）及描述性用法

- 现有写法：须（约251处）；必须（约58处）；应（约363处，含「应用」「应该」等非规范用法）；应当 3 处、应该 7 处、不应 7 处；「必须」「须」另有描述性用法，如「必须修改的 Element」、「须保持的行为」
- 代表证据：`change-plan.md:22`「两条形成路径均须具备三份计划制品」，同行「用户指定的次序必须保留」；`review.md:45`「实施目标与 Required Corrections 均应已完成」；`deterministic-operations.md:296`「存在而损坏的模型必须报错」；`authoring-conventions.md:82`「必须修改的 Element」（描述用法）
- 问题：须、必须、应 没有各自的强度定义，同一句内可并存；描述性用法与规范性用法同形（如 `task-decomposition.md:30`「识别依赖、须保持的行为」）。
- 待决：三档强度（须 / 必须 / 应）分别定义，或收敛为一个词；描述性用法是否改用「需要」「需」等其他词。

#### E-3 不得（中文禁止词）

- 现有写法：不得（模型及根文档 grep 约143处/54文件；输入涉及27个分片）；与「SHALL NOT」「禁止」「不能」并列出现于同一文件
- 代表证据：`change-formation.md:38`「Formation 不得完成」；`semantic-model.md:157`「不得当作零对象」；`validation-commands.md:18`「非空模型无有效唯一根…时不得当作空基准」；`xirang-contract.md:97`「不得包含路径分隔符或其他文件系统保留字符」
- 问题：同为禁止，同一文件中「不得」与「SHALL NOT」并存（如 `change-implementation.md:22` 用 SHALL NOT、`change-formation.md:38` 用不得）；`xirang-contract.md:97` 与 `xirang-definition.md` 的禁止句以不得为主。
- 待决：「不得」保留为唯一中文禁止词并与 SHALL NOT 做映射，或全部改为 SHALL NOT；需定是否允许「不得」进入英文 Requirement。

#### E-4 SHALL NOT / SHALL 不（英文否定句式）

- 现有写法：SHALL NOT（模型及根文档 grep 约265处/72文件）；SHALL 不（约48处/32文件，如「SHALL 不展开」「SHALL 不生成」）；MUST NOT / 不得 / 禁止 同义并用
- 代表证据：`arch-impact.md:62`「输出 SHALL NOT 包含 `edges` 或 `paths`」；`arch-impact.md:76`「`--depth 0` SHALL 不展开 related Elements」；`xirang-contract-delivery.md:40`「Web SHALL 不提供 Contract 编辑或保存功能」；`xirang-contract-delivery.md:108`「详情 SHALL NOT 显示 `Contracts` tab」
- 问题：同一文件中否定义务分别写作 SHALL NOT 与 SHALL 不（arch-impact 中 SHALL NOT 约 11 次、SHALL 不 2 次）；`xirang-contract-delivery.md` 同时用 SHALL 不、SHALL NOT、不得、禁止四种。
- 待决：统一为「SHALL NOT」或「SHALL 不」之一，或改用中文「不得」并定义映射；需人决定是否同时保留 SHALL NOT 与 MUST NOT。

#### E-5 MAY 与「可以」「可」「允许」「才可」（许可义务）

- 现有写法：MAY（模型及根文档 grep 约48处/25文件）；可以（约67处/39文件）；允许（约93处/52文件）；可（如「可记 pending」）；「才可提升」「才可跳过」
- 代表证据：`design-record.md:14`「Agent MAY 主动新增、维护待确认问题」；`design-record.md:71`「已掌握且未发生相关变化的依据可以复用」；`quality-orchestration.md:20`「提前审查允许继续实施」；`realization.md:68`「Realization SHALL 允许 Extensions 在框架声明的 hook 点为阶段…编写追加知识」
- 问题：同一文件（design-record.md）内 MAY、可以、可 并存；realization.md:68 的 SHALL 与「允许」同句；「允许」在 `explore.md:116` 指需用户授权，在 `quality-orchestration.md:20` 指可继续，语义与「可以」有重叠。
- 待决：统一为 MAY 或「可以」；区分「许可（可以/MAY）」与「授权（允许/须用户允许）」并定义；是否保留「才可」句式。

#### E-6 MUST / MUST NOT（英文）与 SHALL 并用

- 现有写法：MUST（模型及根文档 grep 约57处/20文件，含 MUST NOT 28处/14文件）；SHALL（同文件并用）；须、必须 亦在同段出现
- 代表证据：`relationship-semantics.md:14`「Runtime validation、authoring guidance、query 与 view MUST 使用同一投影」；`semantic-validation.md:99`「MUST NOT 报缺失 contract warning」；`mechanism-expression-authoring.md:43`「Xirang 验证 MUST NOT 强制验证伪代码」；`change-sync.md:45`「MUST NOT 级联删除该 Element 单元」
- 问题：MUST 与 SHALL 同文件同段并用（relationship-semantics.md 的 MUST 与 SHALL 并存，`change-sync.md` 的 MUST NOT 与「不得」「必须」并存）；`tdd-checkpoints.md` 对同一 Apply 主体的约束在 SHALL 与 MUST 之间切换（如 `tdd-checkpoints.md:34`「Agent MUST 重写测试」、`:50`「SHALL NOT 仅为对应每句话而拆分 `it`」）。
- 待决：统一为 SHALL 与 SHALL NOT（与多数文件一致）、或统一为 MUST / MUST NOT，或保留并定义 MUST 的特定语义；需人决定。

#### E-7 SHALL 的规范主语与句式

- 现有写法：「Agent SHALL」「Agents SHALL」「主 Agent SHALL」「Apply SHALL」「Apply Role SHALL」「系统 SHALL」「CLI SHALL」「元素名 SHALL」（如 Section、Semantic Delta、Neovim、Metamodel）「以下场景 SHALL」「交付 SHALL」；无主语（`设计修改 SHALL 先获用户批准`）；英文 SHALL 句首写作「完整计划 SHALL」（模型及根文档 SHALL 共约2370处）
- 代表证据：`agent.md:20`「设计修改 SHALL 先获用户批准」（无主语）；`agent.md:37`「Agent SHALL 主动说明问题」；`apply-role.md:14`「Apply Role SHALL 在 Change Implementation 范围内修改项目文件」；`quality-orchestration.md:39`「质量指导 SHALL 使用与现有模板一致的语言」
- 问题：同一「规范要求」的主语在角色、组件、元素、文档、命令之间切换，难以判断责任主体；`post-propose-validation.md:24`「SHALL 对支撑实施方案达成验收结果的关键假设应用方案评估要求」无主语；`workspace-commands.md:14`「workspace SHALL 以活动 Change 的实施基线提供…」中 workspace 指代不清。
- 待决：规定 Requirement 句的主语层级（角色 / 组件 / 元素 / 文档 / 命令）及禁止无主语句；或保留多种主语并注明选择标准。

#### E-8 应（强制义务 / 建议 / 应用 三种读法并存）

- 现有写法：应（模型及根文档 grep 约363处/93文件，含非规范用法）；应当（3处）；应该（7处）；不应（7处）；英文 SHALL 与「应」在同段并存
- 代表证据：`review.md:45`「实施目标与 Required Corrections 均应已完成」；`optimization.md:38`「没有新证据或实质进展的重复尝试应停止并说明处理结果」；`project-build-role.md:80`「非复制改写仍应由 Agent 选择内容归属」；`project-config-loading.md:32`「项目配置问题在错误及普通加载对应的警告中直接说明应向用户询问处理方式」
- 问题：「应」在规范句中兼作强制（应停止）与建议（应向用户询问）；同一文件 `review.md` 中「须」「应」「SHALL」三者对同类义务并用（:37 须、:45 应、:51 应）；`project-config-management.md:38` 对同一规则用 SHALL 指引，强制性不同。
- 待决：规定「应」是否表示强制义务；若是，统一为 SHALL 或「须」；若否，列出建议义务的专用词。

#### E-9 禁止 / 拒绝（禁止性动作的用词）

- 现有写法：禁止（模型及根文档 grep 约17处/14文件）；拒绝；「禁止…」句式与「不得」「SHALL NOT」在同一条款中并存
- 代表证据：`tdd-checkpoints.md:75`「禁止 mock 内部类、模块或项目控制的协作者」；`tdd-checkpoints.md:86`「Agent MUST 拒绝 mock」；`propose-workflow.md:39`「禁止修改 implementation 或正式模型」；`workspace-commands.md:20`「禁止用子目录冒充根」
- 问题：同一禁止约束在总则称「禁止」，在示例/小标题称「拒绝」（`tdd-checkpoints.md:83` 原文为 `- **内部模块 mock 拒绝**`，输入引文写作「### 内部模块 mock 拒绝」，与原文标记不一致，已核对）；「禁止」在句首、句中、标题三种位置均出现。
- 待决：统一禁止动作用词（禁止 / 不得 / 拒绝 之一），并规定「拒绝」是否可作为 Agent 动作词保留。

#### E-10 否定需要的写法（无须 / 无需 / 不要求）

- 现有写法：无须（模型及根文档 grep 约17处/14文件）；无需（约54处/40文件）；不要求（约66处）；「无须」与义务词「须」同形
- 代表证据：`references-home.md:75`「无须重复询问」；`references-home.md:167`「无需读取旧路径」；`design-record-operations.md:46`「创建、读取和更新确认记录，无须先 Build」；`extension-mechanism.md:44`「无须 update」
- 问题：同一文件（references-home.md）内「无须」「无需」并用；「无须」与「须」（义务）形近，阅读时易混。
- 待决：统一为「无需」或「无须」；或统一用「不要求」；是否保留「无须」以区别于义务词「须」。

#### E-11 用户授权动作词（批准 / 同意 / 确认 / 接受 / 裁决 / 允许 / 决定）

- 现有写法：批准（输入2个分片）；同意（2）；确认（10）；接受（3）；裁决（5）；「须用户允许」「由用户决定」「用户独占确认权」「须经用户决定」「须先取得…同意」「不另行等待整单接受」
- 代表证据：`agent.md:20`「设计修改 SHALL 先获用户批准」；`agent.md:22`「须先取得用户的明确同意」；`explore.md:116`「修改已确认内容须用户允许」；`explore-role.md:29`「其他 accepted、excluded 及已确认内容的实质修订由用户决定」
- 问题：同一“用户授权”概念在批准、同意、确认、接受、裁决、允许、决定、独占确认权之间切换，主语与强度不同（`explore-brainstorming.md:242`「用户独占确认权」）。
- 待决：统一为一个授权动作词，或区分“同意 / 确认 / 批准 / 裁决”的含义并定义边界；是否需要区分“修改已确认内容”与“新增决定”。

#### E-12 规范性概念的名称（规范性语义 / 规范性依据 / 规范义务 / 规范性承诺 / 规范表达）

- 现有写法：规范性语义（约12处/4分片，为主流写法）；规范性依据（1处，`view-presentation.md:23`）；规范义务（`element-declaration.md:59`）；规范性承诺（`element-declaration.md:64`）；规范表达（AGENTS.md:7）；不具规范性（`xirang-contract.md:55`）；编写指引（`xirang-contract.md:99`）
- 代表证据：`view-presentation.md:7`「不改变 View 的呈现视角、组成方式或所依据的规范性语义」；`view-presentation.md:23`「SHALL NOT 改变该 View 的组成方式或规范性依据」；`element-declaration.md:59`「SHALL NOT 包含规范义务、Acceptance Case、验收条件」；`AGENTS.md:7`「Semantic Model 是项目用户意图的完整结构化规范表达」
- 问题：同一“规范内容”在同一文件（view-presentation.md）内称「规范性语义」与「规范性依据」，并在其他文件称「规范义务」「规范性承诺」；AGENTS 的「规范表达」与契约的「规范性」是否同义未说明。
- 待决：选定一个名称作为“规范内容”的统一指称并在定义层给出定义；说明「规范表达」与「规范性」的关系。

#### E-13 禁止替代 / 不能判定类表述（不得替代、不替代、不能替代、不代用、不改用）

- 现有写法：不得替代（模型文件内 3 处）；不替代（约22处，输入2个分片）；不能替代；不能据此判定通过 / 不能按建议判定符合；不改用其他指导（config-command.md:34/79/145）；不代用其他策略（config-command.md:161）
- 代表证据：`agent.md:7`「不得替代用户作出需明确授权的决策」；`apply-role.md:7`「不替代独立 Reviewer」；`apply-quality-integration.md:14`「主 Agent 自查和 Optimizer 自测均不能替代必要的独立评价」；`agent-prompt-guidance.md:102`「不能据此判定通过」
- 问题：同一「禁止替代」规则以不得、不替代、不能、不代用、不改用表达；同一对象的指称在「指导」与「策略」间切换（config-command.md:34 与 :161）。`agent.md` 的定义句与正文（:18「Agent SHALL NOT 替代…」）语义重复。
- 待决：统一禁替代用词；先定义“指导”与“策略”是否指同一对象；定义句与正文是否保留两处。

#### E-14 长句与重复 SHALL（单句承载多条规则）

- 现有写法：单行 618 字符（`cli.md:70`「`xirang show <change> --review --json` SHALL 只读编译……」）；单行 421 字符（`cli.md:158`「**项目根。** 需要项目的命令 SHALL 以当前工作目录为项目根……」）；同主语重复（`arch-search.md:14`「`xirang arch search <query>` SHALL 只读取……，并 SHALL 在…」）；`metamodel.md:32`「Element Kind SHALL 声明 `identity` 与 `contract`，并可声明 `root`、`parents`、`children`、`nodePresentation`；…」
- 代表证据：`cli.md:70`「`xirang show <change> --review --json` SHALL 只读编译……」（单行 618 字符）；`cli.md:158`「**项目根。** 需要项目的命令 SHALL 以当前工作目录为项目根……」（单行 421 字符）；`arch-search.md:14`「`xirang arch search <query>` SHALL 只读取 Formal Semantic Model，并 SHALL 在…」；`metamodel.md:32`「Element Kind SHALL 声明 `identity` 与 `contract`，并可声明 `root`、`parents`、`children`、`nodePresentation`；…」
- 问题：单句承载多义务与例外，同一主语的 SHALL 重复出现，约束难以定位。
- 待决：是否规定“一句一规则”或最长句长；是否将并列字段改为列表（候选，不裁定）。

#### E-15 无规范词的规则句（陈述句承担规范义务）

- 现有写法：无助动词的陈述句，如「Apply 不维护 Decision Record，不核对 Record 覆盖」（`apply-role.md:24`）；「框架不规定提交说明的格式」（`apply-workflow.md:24`）；「依据不足时请用户裁决」（所指，输入未给行号）；「需要 CLI 确认时默认不继续」（`change-closure.md:20`）
- 代表证据：`apply-role.md:24`「Apply 不维护 Decision Record，不核对 Record 覆盖」；`apply-workflow.md:24`「框架不规定提交说明的格式」；`change-closure.md:20`「需要 CLI 确认时默认不继续」
- 问题：部分约束以陈述句表达，不带 SHALL、须等规范词，读者难以判断其是规范要求还是事实描述；同一文件中相邻条款又带规范词。
- 待决：约定规则句是否必须带规范词；若是，统一改写；若否，定义陈述句的规范效力。

#### E-16 中英混排规范句（英文名或助动词嵌入中文句）

- 现有写法：「英文名 SHALL 中文谓语」（如「息壤 conventions SHALL 默认保持轻量」`authoring-conventions.md:14`；「Element Contracts SHALL 使用一致」`:26`；「Section 标题 SHALL 作为」`:38`；「`xirang archive <change>` SHALL 原样封存」`change-archive.md:14`）；英文主语句（「validation SHALL」`semantic-delta-entry.md:29`；「Reviewer SHALL 先读完整 Change Plan」`reviewer-protocol.md:51`）
- 代表证据：`authoring-conventions.md:14`「息壤 conventions SHALL 默认保持轻量」；`authoring-conventions.md:38`「Section 标题 SHALL 作为」；`semantic-delta-entry.md:29`「validation SHALL」；`reviewer-protocol.md:51`「Reviewer SHALL 先读完整 Change Plan」
- 问题：SHALL 使规范句在中英之间切换，而非统一为中文规范词；英文名与中文名作主语混用。
- 待决：统一为中文规范句或保留英文助动词并定义语法位置；是否统一主语为中文或英文名。

#### E-17 「询问 / 告知用户」类规范措辞

- 现有写法：「应向用户询问处理方式」（`project-config-loading.md:32`）；「SHALL 指引 Agent 告知用户并询问」（`project-config-management.md:38`）；「直接引导 Agent 询问用户」（`project-tooling-configuration.md:32`）；「提示 … 主动询问」（`project-config-loading.md:168`）；「Agent 须告知用户、停止依赖它的工作」（`config-command.md:34`）
- 代表证据：`project-config-loading.md:32`「项目配置问题在错误及普通加载对应的警告中直接说明应向用户询问处理方式」；`project-config-management.md:38`「错误和普通加载对应的警告 SHALL 各自指引 Agent 告知用户并询问尚未决定的处理方式」；`project-tooling-configuration.md:32`「项目配置错误及对应警告直接引导 Agent 询问用户尚未决定的处理方式」；`config-command.md:34`「Agent 须告知用户、停止依赖它的工作」
- 问题：同一规则（配置问题后告知并询问用户）在 应向 / SHALL 指引 / 直接引导 / 提示主动询问 / 须告知 之间切换，强制力不一。
- 待决：统一为一种规范句式与动作（告知、询问）及其必达程度；或保留多句式并定义差异。

#### E-18 口语化与直译用词（索取、null）

- 现有写法：「索取」（`workspace-update.md:32`「后者不得交互索取迁移确认」，口语化，与「要求 / 请求」意思接近）；直接嵌入规范句的英文「null」（`tdd-checkpoints.md:71`「SHALL NOT 仅断言对象不为 null 或文本包含某句说明性措辞」）
- 代表证据：`workspace-update.md:32`「后者不得交互索取迁移确认」；`tdd-checkpoints.md:71`「SHALL NOT 仅断言对象不为 null 或文本包含某句说明性措辞」
- 问题：「索取」口语化，且与同句「请求」类词不统一；「null」为英文直嵌于中文规范句。
- 待决：「索取」替换候选：「以交互方式请求」「要求」；「null」替换候选：「空值」或加代码格式 `null`（低优先级）。

#### E-19 跳过条件的表述（「只有用户明确要求才可跳过」等）

- 现有写法：「只有用户明确要求才可跳过」（`apply-quality-integration.md:18`）；「只有用户明确要求才跳过」（`apply-role.md:28`）；「经用户跳过」（`apply-workflow.md:42`）；「经用户明确跳过」（`apply-workflow.md:14`）
- 代表证据：`apply-quality-integration.md:18`「只有用户明确要求才可跳过」；`apply-role.md:28`「只有用户明确要求才跳过」；`apply-workflow.md:42`「经用户跳过」；`apply-workflow.md:14`「经用户明确跳过」
- 问题：同一跳过条件有四种写法，「才可跳过」与「才跳过」并存，且与「用户授权动作词」条（“明确要求”“跳过”与“授权”）不统一。
- 待决：统一为一种句式（候选：「仅在用户明确要求时跳过」）；确定“跳过”的授权动作词。

#### E-20 标题中的规范词（Section 标题含 SHALL 与否）

- 现有写法：标题含 SHALL：`semantic-validation.md:12`「### Section: 语义验证器 SHALL 检查 ownership cardinality」、`:58`「### Section: 验证器 SHALL 检查 metadata 完整性」（输入另称 :41、:101 同样）；标题不含规范词：`:113`「### Section: 完整目标中的引用闭包」、`:129`「### Section: 通用契约结构」
- 代表证据：`semantic-validation.md:12`「### Section: 语义验证器 SHALL 检查 ownership cardinality」；`:58`「### Section: 验证器 SHALL 检查 metadata 完整性」；`:113`「### Section: 完整目标中的引用闭包」；`:129`「### Section: 通用契约结构」（:12、:58、:113、:129 已核对）
- 问题：同一文件内表达规则的 Section 标题，有的带 SHALL，有的不带，标题与正文的规范词用法不统一。
- 待决：标题是否允许带规范词；统一为“标题不带规范词、规则放正文”或其相反；需人决定。

#### E-21 Semantic Delta 的「修改语」与「操作」命名

- 现有写法：修改语（`semantic-delta.md:53`「Semantic Delta 的修改语 SHALL 只有 ADDED、MODIFIED 与 REMOVED」；`xirang-definition.md:199`「Semantic Delta 使用的修改语为 ADDED、MODIFIED 与 REMOVED」）；操作 / 操作块 / operations（分片建议的候选写法；模型文件内「操作块」4 处、「修改语」16 处）
- 代表证据：`xirang-definition.md:199`「Semantic Delta 使用的修改语为 ADDED、MODIFIED 与 REMOVED」；`semantic-delta.md:53`「Semantic Delta 的修改语 SHALL 只有 ADDED、MODIFIED 与 REMOVED」；`xirang-definition.md:203`「不保留修改语、操作记录或变…」（同文件同时用「修改语」与「操作记录」）
- 问题：同一概念在定义层称“修改语”，在其他段落或分片建议中称“操作 / 操作块 / operations”，名称不统一。
- 待决：统一为「修改语」或「操作」之一；若沿用 ADDED / MODIFIED / REMOVED，需确定是否另立名称。

#### E-22 引用的规则名未在分片或定义中出现（「缺口处理规则」）

- 现有写法：「按缺口处理规则修订或返回 Explore」（`post-propose-validation.md:26`）；「缺口处理规则」在输入分片与定义层级中均未出现（输入说明）
- 代表证据：`post-propose-validation.md:26`「按缺口处理规则修订或返回 Explore」；`post-propose-validation.md:24`「SHALL 对支撑实施方案达成验收结果的关键假设应用方案评估要求」（SHALL 无主语）
- 问题：引用的规则名在本分片与定义层级中无对应定义，且同段 SHALL 句无主语。
- 待决：确认「缺口处理规则」的权威位置并统一名称；或改为具体引用。

#### E-23 frontmatter 字段取值 `contract`（英文小写）与正文中文并置

- 现有写法：`contract: required`（`.xirang/model/metamodel/browser-specification.md:4`、`capability-specification.md:4`、`project.md:4`）；`contract: optional`（`element.md:4`、`perspective.md:4`）
- 代表证据：`.xirang/model/metamodel/browser-specification.md:4`「contract: required」；`.xirang/model/metamodel/element.md:4`「contract: optional」
- 问题：字段取值为英文小写 required / optional，紧接的正文为中文规范句，中英两种语言在同一 frontmatter 之后相邻；与规范词体系的关系未说明。
- 待决：字段取值是否保留英文；若保留，是否需在定义中说明 required / optional 与 SHALL、须 的对应关系。

### F. 句式与格式模式

重复出现的写法模式及其变体（definition 句式、Section 标题、Acceptance Case 标题、链接文本、引号、空格等）。

#### F-1 definition 句式（frontmatter definition 与正文定义句的谓词）

- 现有写法：「X 是……」为主（约 11 个分片，输入称 D01 段首约 41 段）；「X 定义……」（`arch-search.md:7`「Arch Search 定义 `xirang arch search` 的确定性文本检索行为」；`list-command.md:7`「List Command 定义 `xirang list` 的行为」）；「X 规定……」（authoring-conventions）；「X 由……形成/构成」「X 根据……」「X 负责……」「X 按……编排」；无动词直接以名称开头（`metamodel.md:7`「Semantic Model 使用的可扩展语义记法」、`business-specification-standard.md:7`「业务行为建模指导帮助…」）。
- 代表证据：`archive-role.md:7`「Archive 是 Agent 按用户决定编排交付或放弃的工作身份」；`change-sync.md:7`「Change Sync 是交付归档内部将四分区 Semantic Delta 应用于正式模型的能力」；`arch-search.md:7`「Arch Search 定义 `xirang arch search` 的确定性文本检索行为」；`xirang-definition.md:367`–`:403`（角色条目开头：「X 是」「Apply 负责」「Archive 按…编排」「Reviewer 根据」同层级四种）。
- 问题：同为 definition 句，谓词在「是 / 定义 / 规定 / 无动词」间不统一；根文档同一层级（Agent 角色）条目亦用四种开头。
- 待决：统一为「X 是……」、统一为「X 定义……」，或按 element 与 capability 区分；角色条目是否统一开头模板。候选：「X 是」为唯一谓词。

#### F-2 Section 标题语言（`### Section:` 之后的标题）

- 现有写法：英文模板四件套（Scope and Non-goals / Business Logic / Edge Cases and Exception Handling / Key Acceptance Cases）；纯中文描述（`agent-tool-integration.md:12`「声明工具路径元数据」、`review.md:12`「读取完整评估依据」）；中英混合（`change-plan.md:12`「Proposal 说明意图与影响」、`artifact-graph.md:100`「Semantic Model 制品图」）。同一文件内并存（`change.md:12` 中文 vs `change.md:16` 英文「Change Artifacts」）。前缀统一为 `### Section:`（半角冒号）。
- 代表证据：`change.md:12`「由 Delta 与 Plan 共同组成」；`change.md:16`「Change Artifacts」；`agent-exchange.md:12`「Scope and Non-goals」；`acceptance-case.md:26`「Key Acceptance Cases」夹在中文节之间。grep 核对：含 `### Section: Key Acceptance Cases` 的元素文件共 83 个。
- 问题：同类节（模板节与内容节）语言在文件间与文件内均不统一；英文模板名与中文内容名并存。
- 待决：统一为中文描述；统一为英文固定模板名；或区分模板节（英文固定名）与内容节（中文描述）。候选：区分使用并定义边界。

#### F-3 代码格式（反引号）的使用范围

- 现有写法：文件名、CLI、字段、元数据键多数加反引号（`proposal.md`、`xirang archive`、`responsible-for`）；未加者：`list-command.md:18`「--long 另含标题」、`instruction-loader.md:71`「FileDefinition SHALL 明确 purpose、compilationRole」；状态词有时带有时不带（`semantic-delta-entry.md:22`「`ADDED`」vs `:14`「ADDED、MODIFIED 或 REMOVED」）；字段名 `operation` 带而 `kind`、`title` 不带（`semantic-delta.md:76` vs `:60`）；`status` 同文件带与不带；代码字面量引号（：`apply.after` 带反引号而「完成 Hook」不带）。
- 代表证据：`semantic-delta-entry.md:22`「delta 在 `ADDED` 中声明 element」；`semantic-delta-entry.md:14`「使用 ADDED、MODIFIED 或 REMOVED」；`list-command.md:18`「--long 另含标题」；`xirang-definition.md:231`「`responsible-for`」。
- 问题：同类标识（CLI 参数、字段名、状态词、路径）在同一文件或跨文件是否加反引号不一致；认为文件名、CLI、元数据键“一律”加反引号，与其他分片观察不符。
- 待决：统一为“所有代码标识（含字段名、状态词）加反引号”，或“仅 CLI、路径加”；需明确状态词（ADDED/MODIFIED/REMOVED）与 Section 名是否属代码格式。

#### F-4 frontmatter `kind` 取值

- 现有写法：`element`（多数文件）；`capability-specification`（多个分片可见，如 `change-sync.md:4`、`arch-search.md:4`、`candidate-commands.md:4`）；`browser-specification`（`text-diff-presentation.md:4`、`nested-container-presentation.md:4`）；`references-home.md` 为 `capability-specification`。
- 代表证据：`change-sync.md:4`「kind: capability-specification」（已核对）；`nested-container-presentation.md:4`「kind: browser-specification」；`apply-quality-integration.md:4`「capability-specification」，而其 `:7` 定义称「能力」；`list-command.md:4`「kind: capability-specification」。
- 问题：同一字段取两种以上值，分界依据（元素性质还是定义措辞）不明；有 kind 与定义名词不对应的个例；`parent` 字段也有个例（`parent: web` 与定义层级不一致，）。
- 待决：确定 kind 取值集合及判定标准（仅 element，或保留 capability-specification / browser-specification）；定义名词（能力、单元、阶段、过程）是否应与 kind 对应。

#### F-5 frontmatter `title` 风格

- 现有写法：英文 Title Case（多数，如 `workflow.md:7`「title: Workflow」、`Archive Role`）；中文（`agent-prompt-guidance.md:6`「质量协作指导」、`nested-container-presentation.md:6`「嵌套容器呈现」、`authoring-conventions.md:6`「共享语义写作指导」）；中英混合（`agent-tool-integration.md:6`「Agent 工具集成选择与维护」）。E05 分片：中文 1 个、英文 5 个。
- 代表证据：`agent-prompt-guidance.md:6`「质量协作指导」；`agent-tool-integration.md:6`「Agent 工具集成选择与维护」；`workflow.md:7`「title: Workflow」；`archive-role.md:6`「Archive Role」。
- 问题：title 语言在文件间不统一，且 title 与 definition 主语、identity 的对应关系不一致（见词条 9）。
- 待决：统一为英文 Title Case、统一为中文，或定义双语规则（如英文专名 + 中文说明）。

#### F-6 标点与括注（全角/半角括号、冒号、句末标点）

- 现有写法：全角括注「息壤（Xirang）」（`xirang-definition.md:1`）、示例「（如 `build.md`）」；全角「（baseline）」（`semantic-browser.md:7`）与半角「(source elementId, …)」（`semantic-delta-entry.md:51`）并存；正文冒号全角「：」（`references-home.md:20`「组织：阶段专属内容」，约 17 处），标题冒号半角「:」；英文提示语后接全角分号「No active changes found.；」（`list-command.md:28`）；粗体内句号（`apply-quality-integration.md:42`「**优化与完成。**」）。半角括号仅见于链接语法 `](element:…)`。
- 代表证据：`semantic-browser.md:7`「（baseline）」；`semantic-delta-entry.md:51`「(source elementId, …)」；`list-command.md:28`「No active changes found.；」；`references-home.md:20`「组织：阶段专属内容」。
- 问题：全角与半角括号、冒号并存；英文句尾与中文标点直接结合（「.；」）。
- 待决：统一全角括号与冒号（中文语境）；英文原文句尾标点的处理（保留/去掉）；代码与语法内的半角是否例外。

#### F-7 Acceptance Case 标题的名称风格（`#### Acceptance Case: <名称>`）

- 现有写法：前缀统一为英文 `#### Acceptance Case:`；名称为中文名词短语（约 28 个，如 `authoring-conventions.md:90`「实现方案排除的归属」）、中英混合（约 23 个，如 `candidate-commands.md:62`「Windows Candidate path」）、纯英文（1 个）；完整陈述句（`agent-prompt-guidance.md:52`「默认配置须连续可用」）；判断句（`review.md:63`「分组不能代替集成判断」）。
- 代表证据：`agent-exchange.md:52`「原始工作区与两个检出」；`agent-prompt-guidance.md:52`「默认配置须连续可用」；`candidate-commands.md:86`「Validate 不修改文件」；`references-home.md:101`「默认和用户分解方法」。
- 问题：同一标题位置既有主题名词短语又有结论句，读者须靠标题判断是主题还是断言；中英混用比例文件间差异大。
- 待决：统一为主题名词短语、统一为结论句，或区分两类并定义边界；中英混用是否允许（候选：中文为主，英文仅限专有名词）。

#### F-8 引号（「」、“”、直引号、反引号）

- 现有写法：「」（`acceptance-case.md:32`「输入一段文字后输出下一个文字」）；“”（`acceptance-case.md:44`「每位用户每天最多领取一次奖励」，同文件与「」并用）；直双引号（`arch-validate.md:49`「"Precedes cycle detected: A → B → C → A"」）；`artifact-graph.md:49` 为 `"proposal.md"`、`:111` 为 `proposal.md`，同文件并存；`propose.md:134`「“实施”」。根文档：`xirang-contract.md:158` 仅 1 次「」，单引号仅 1 次（`'*'`，置于反引号内）。
- 代表证据：`acceptance-case.md:32`「输入一段文字后输出下一个文字」；`acceptance-case.md:44`「每位用户每天最多领取一次奖励」；`arch-validate.md:49`「"Precedes cycle detected: A → B → C → A"」；`artifact-graph.md:49`「"proposal.md"」。
- 问题：同一文件内「」与“”并用，直引号与反引号并存；引述与代码字面量的分工未定。
- 待决：统一引述符号（「」或“”）；代码字面量统一为反引号而非直引号。候选：「」用于引述 + 反引号用于代码。

#### F-9 identity ↔ title ↔ definition 主语 ↔ 层级名 的对应

- 现有写法：多数一一对应（kebab identity ↔ Title Case，如 `workflow` ↔ `Workflow`；中 6 个文件对应）；不对应：`agent-prompt-guidance.md:3`「identity: agent-prompt-guidance」对应 `:6`「质量协作指导」（原稿称 identity 为 Prompt Guidance，grep 核对文件实为 agent-prompt-guidance，以文件为准）；`authoring-conventions`（identity 英文、title 中文「共享语义写作指导」，）；`apply-role.md:7`「Apply 是负责…的 Agent 工作身份」，主语省略 title 中的「Role」（`Apply Role`，）；`archive-role.md:6`「Archive Role」对应定义层级名「Archive」（`xirang-definition.md:391`，/#70）；`references-home` 的 identity 为复数形式，title「共享 Reference 交付」为中文且为单数。
- 代表证据：`agent-prompt-guidance.md:3`「identity: agent-prompt-guidance」；`archive-role.md:6`「Archive Role」；`apply-role.md:7`「Apply 是负责实施约定方案…的 Agent 工作身份」；`reviewer-protocol.md` title「Reviewer Protocol」在正文无对应中文译名。
- 问题：identity、title、definition 主语与定义层级名在若干元素上不一一对应，读者难从 identity 推出 title。
- 待决：规定 title 与 identity 的对应规则（kebab ↔ Title Case 全称）；definition 主语是否须与 title 全称一致；是否允许中文译名或简称。

#### F-10 元素链接 `[文本](element:id)` 的链接文本

- 现有写法：英文 title（`authoring-conventions.md:82`「[Relationships](element:relationships)」）；中文译名（`authoring-conventions.md:120`「[验收案例](element:acceptance-case)」、`change-archive.md:22`「[任务文件](element:tasks-document)」）；描述性短语（`authoring-conventions.md:114`「[模型的引用记法](element:semantic-model)」）；同一目标不同文本（`design-record`：`propose.md:166`「[Decision Recording]」vs `propose-workflow.md:170`「[决策记录机制]」）。文本与 title 不符：`change-closure.md:18`「[Change 制品边界](element:change)」。各分片自报计数：E04 4 处、E05 5 处、E06 9 处、E16 5 处、E19 2 处（合计约 25 处）；、报告未出现链接。
- 代表证据：`authoring-conventions.md:82`「[Relationships](element:relationships)」；`artifact-workflow-commands.md:20`「[制品图](element:artifact-graph)」；`change-closure.md:18`「[Change 制品边界](element:change)」；`propose-workflow.md:170`「[决策记录机制](element:design-record)」。
- 问题：链接文本在英文 title、中文译名、描述三种形式间切换，同一目标文本不一，个别文本与目标 title 不符。
- 待决：链接文本是否须等于目标 title（统一英文或中文）；或允许描述性文本，并定义规则。

#### F-11 Acceptance Case 的承载结构与场景语言（含 Key 段导语）

- 现有写法：`#### Acceptance Case:` 标题 + 段落叙述（`change-archive.md:56`）；条目式（`candidate-commands.md:59`「initialization SHALL 失败且不得覆盖该 workspace」）；动作—结果列表（`neovim.md:45`「用户修改可见 Element 的 `definition` 并保存」）；三段式 `**GIVEN**/**WHEN**/**THEN**`（`nested-container-presentation.md:36`）；无 AC 标题，改用 `- **场景名**` 列表（`artifact-graph.md`，约 23 处）；契约用 `#### Scenario:`（`xirang-contract.md:93`）。场景标题语言混杂（`artifact-graph.md:16`「Linear dependency chain」、`artifact-graph.md:117`「合法定义被加载」）。导语主语：「Agent SHALL 按…」（`agent.md:53`）、「以下场景 SHALL」（`apply-workflow.md:48`）、「系统 SHALL 通过以下验收案例」（`text-diff-presentation.md:28`）、「调用引用 SHALL」（`tool-invocation-references.md:30`）。
- 代表证据：`nested-container-presentation.md:36`「**GIVEN** 第一层容器填充不透明度为 10%」；`artifact-graph.md:16`「Linear dependency chain」；`xirang-contract.md:93`「`#### Scenario: <name>`」；`text-diff-presentation.md:28`「系统 SHALL 通过以下验收案例验证本 Contract 的承诺」。
- 问题：验收用例的承载形式（标题式、列表式、三段式、场景列表）与场景标题语言在文件间各异；导语主语不统一。
- 待决：统一承载形式（是否唯一采用 `#### Acceptance Case:`，Scenario 与 Acceptance Case 是否为同一概念）；场景标题与正文语言；导语固定句式。

#### F-12 概念名的中英写法（Semantic Model、Change Plan、模型、标识）

- 现有写法：`Semantic Model`（`xirang-definition.md` 中 46 次，grep 核对；「语义模型」0 次）；中文说法「模型」「正式模型」「目标模型」「期望模型」（`arch-validate.md:7`「正式模型」，`arch-search.md:7`「Formal Semantic Model」）；`Expected Semantic Model` 与「目标语义」「目标内容」（，`xirang-definition.md:195`）；`Change Plan` 与「计划」「提案」（说明；「Change 计划」在仓库 .md 中 0 次，grep 核对）；`identity` 原样保留（`xirang-contract.md:53`「它们不表达 identity、层级位置」）与「标识」动词并存；Tasks 与 Tasks Document（`tasks-document.md:7` 主语「Tasks」，title「Tasks Document」）。注：输入 称 Semantic Model「约 14 次」，与 grep 结果 46 次口径不同。
- 代表证据：`xirang-definition.md:195`「Expected Semantic Model」；`arch-validate.md:7`「正式模型」；`xirang-contract.md:53`「它们不表达 identity」；`tasks-document.md:7`「Tasks 是 Change Plan 中…」。
- 问题：同一概念在中英文间切换（英文原词与中文说法并用），个别概念中文译名缺少统一来源。
- 待决：确定术语表（英文原词唯一称呼 / 首次对照后用中文 / 中英并列）；identity 是否译为「标识」。

#### F-13 中英文之间的空格

- 现有写法：多数加半角空格（「主 Agent」约 47 处，；「内置 Change 制品定义」`instruction-loader.md:26`；「Relationship Kind 是」）；缺空格：`list-command.md:32`「以List Command 的实际输入与结果判定」、`status-command.md:36`「以Status Command 的实际输入与结果判定」、`propose.md:162`「存在 Decision Record时」；`references-home.md:59` 中「`Key Acceptance Cases`与 MODIFIED Section 的」反引号与「与」之间缺空格（，grep 核对）。统计：`propose-workflow.md` 有空格约 153 处 / 无空格 17 处；`propose.md` 172 / 19；`quality-aware-instructions.md` 26 / 1。
- 代表证据：`list-command.md:32`「以List Command」；`status-command.md:36`「以Status Command」；`propose.md:162`「存在 Decision Record时」；`agent.md:22`「进入 Build 可编写」。
- 问题：中英之间个别位置缺空格，比例数据显示多数已加空格。
- 待决：统一为「中英之间加半角空格」（需定义是否包括反引号、括号、数字）；或不纳入规范。

#### F-14 段内小标题（粗体段首、粗体列表项、bullet 小标题）

- 现有写法：句号放入粗体独立段首（`agent-prompt-guidance.md:16`「**实现义务。**」；`apply-quality-integration.md:18`「**从实施进入审查。**」等 8 段）；无句号独立行（`agent-exchange.md:18`「**共享空间**」）；列表粗体（`agent-tool-integration.md:16`「- **查询工具元数据**」；`apply-role.md:16`「- **Apply 识别待落实改动**」）；`- **标题**` 下接两级缩进子项（`propose-workflow.md` 26 个，`semantic-delta-entry.md:16`「**修改规范性实体**」）；英文小标题（`semantic-delta.md:102`「**Operation identity precondition**」）。
- 代表证据：`agent-prompt-guidance.md:16`「**实现义务。**」；`agent-exchange.md:18`「**共享空间**」；`agent-tool-integration.md:16`「- **查询工具元数据**」；`semantic-delta.md:102`「**Operation identity precondition**」。
- 问题：段内小标题的标记（句号有无、列表与否、独立行与段首）与标题语言（中/英）不统一；同一类“小标题”在 prompt 与 exchange 中写法不同。
- 待决：统一小标题形式（独立行粗体 / 列表粗体 / 段首粗体带句号）；小标题语言；是否允许 `- **标题**` 带子项结构。

#### F-15 规范情态词（SHALL / 须 / 不得 / 禁止 / MUST / 允许）

- 现有写法：SHALL 为主流（`propose-workflow.md` 57 次、SHALL NOT 11 次；`propose.md` 39 / 4；`quality-aware-instructions.md` 5 / 0；`tool-paths.md` SHALL NOT 10 次）；中文「须」（`tasks-document.md` 10 次、`propose.md` 4 次）、「不得」（`tasks-document.md` 3 次、`propose-workflow.md` 4 次）、「禁止」（`propose-workflow.md` 1 次）、「不能」「不要求」并存；MAY（`propose-workflow.md` 1 次）；「允许」（`tdd-checkpoints.md` 8 次，描述性许可）。同一文件内 SHALL、须、不得并用（`tasks-document.md`）。
- 代表证据：`propose-workflow.md:14`「系统 SHALL 提供 propose workflow」；`propose-workflow.md:39`「禁止修改 implementation 或正式模型」；`propose.md:172`「未声明不得当作隐式豁免」；`propose.md:24`「Propose SHALL 以 Semantic Delta 完整表达」。
- 问题：规范情态词在 SHALL、须、不得、禁止、MUST NOT、允许之间混用，且「允许」「不要求」等描述性用法与规范用法边界不清。
- 待决：统一规范词（仅 SHALL / SHALL NOT，或中文「须 / 不得」）；是否允许 MUST 与 SHALL 并存；「允许」类描述性用词是否另立规则。

#### F-16 英文词形（大小写、单复数、连字符）

- 现有写法：`Change` 正文大写（`arch-search.md:14`「active Change」）vs 路径/参数小写（`artifact-graph.md:45`「change 目录」、`artifact-workflow-commands.md:38`「new change add-feature」）；`Section` 与 `section` 同句并存（`authoring-conventions.md:41`「REMOVED section」「完整目标 Section」）；`Formal Element` 与 `formal Element`（`change-sync.md:14`、`:22`）；`Sections` 与 `Section`（`change-sync.md:14`）；英文复数嵌入中文句（`Elements`、`Relationships`、`Views`，）与单数 `Element Contract` 并存；`Entry`/`Entries` 并存；连字符 `Verb–Noun`（en dash，`authoring-conventions.md:72`）与 `behavior-first`（hyphen）并存；`Change-derived Views`。
- 代表证据：`authoring-conventions.md:41`「REMOVED section」「完整目标 Section」；`artifact-graph.md:45`「change 目录」；`change-sync.md:14`「Formal Element」「Sections」；`authoring-conventions.md:72`「Verb–Noun CLI Command Structure」。
- 问题：同一英文词在同文件内大小写、单复数、连字符形态不一；en dash 与 hyphen 并存。
- 待决：是否制定英文术语的大小写与单复数规则（如概念名首字母大写、正文用单数）；连字符与 en dash 统一。

#### F-17 固定搭配与高频句式（模板化重复）

- 现有写法：「通过 X 形成……，通过 Y……，再通过 Z……」三段式（`xirang-definition.md:227`、`:239`、`:247`，仅总述段）；「X 与 Y 共同表达」（`xirang-definition.md` grep 核对 4 处）；「完整 X」固定搭配（`change-formation.md:7`「完整的 Semantic Delta 与 Change Plan」，`change-sync.md` 同类约 10 次）；高频词「承载」（约 20 次）、「独立」（约 32 次）、「只」（约 27 次）、「按需」（约 12 次）、「默认」（约 22 次，）；Requirement 句「X SHALL 动词」占绝大多数；`tdd-checkpoints.md` 13 个规则块均以「Master Agent 编写的测试……」开头。
- 代表证据：`xirang-definition.md:227`「通过…形成……，通过……」；`xirang-definition.md:91`「与……共同表达」；`change-formation.md:7`「完整的 Semantic Delta 与 Change Plan」；`tdd-checkpoints.md:33`「Master Agent 编写的测试……」。
- 问题：固定句式与高频词大量重复，是否构成用词问题需人判断（偏风格）；「完整」等泛化修饰语出现频率高。
- 待决：是否建立句式模板（定义句、三段式、规则块）；高频词（承载、独立、完整）是否限定用法；或不纳入用词规范。

#### F-18 长句、括号与破折号

- 现有写法：单句超 200 字（`agent.md:22`，含「——」插入语与「（替换或丢弃已有成果、…）」括注）；`apply-quality-integration.md:42` 完成判断整句；单段约 500 字（`propose-workflow.md:62`，实测 502 字符）；`references-home.md:47`、`:75` 单句超 500 字，用「；」连接职责（「X 承载 A、B、C；Y 承载 D」）；`change-closure.md:18`、`change-sync.md:83` 为超长单行段。
- 代表证据：`agent.md:22`「用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点」；`propose-workflow.md:62`（502 字符）；`references-home.md:75`「X 承载 A、B、C；Y 承载 D」模式。
- 问题：部分条目单句超长，破折号与括注嵌套增加阅读负担；各文件句长与标点习惯差异大。
- 待决：是否设定句长或插入语规则（如破折号仅用于插入语、长句须拆分）；或属风格问题，不纳入用词规范。

#### F-19 同一元素的多种称呼

- 现有写法：Browser：`Semantic Browser`（`xirang-definition.md:77`）、`web`（输入路径 `supports-presentation.yaml:8`，仓库 metamodel 下未找到 .yaml，未核实）、`browser-specification`（Kind）；Realization：「如何落实用户意图」（`AGENTS.md:10`）vs「落实过程」（`xirang-definition.md:31`）；Agent Exchange 有「Agent Exchange」「本地协作空间」「本地空间」「Exchange」；Quality：「Quality 记录」「正式质量历史」「Quality 指导」；Authored View 单数与复数；Project Root vs Project Definition；Element identity vs `elementId`（`arch-search.md:14`、`:31`，）；同文件中英成对重复：`semantic-delta.md:94`「检测身份前置条件」与 `:102`「Operation identity precondition」，`:98`「声明 MODIFIED 无有效变化」与 `:106`「Declared MODIFIED 无 effective change」。
- 代表证据：`xirang-definition.md:77`「Semantic Browser」；`AGENTS.md:10`「如何落实用户意图」；`xirang-definition.md:31`「落实过程」；`semantic-delta.md:94`「检测身份前置条件」。
- 问题：同一元素在不同文件、同一文件内称呼不一，并存在中英成对的重复条目。
- 待决：为每个元素确定规范称呼并列出别名表；是否允许中英对照形式；`web` 等 identity 是否与 Kind 名对齐。

#### F-20 CLI 命令与路径的前缀写法

- 现有写法：带 `xirang` 前缀：`xirang arch search <query>`（`arch-search.md:14`）；省略前缀：`arch snapshot`（`arch-snapshot.md:14`）、`arch validate`（`arch-validate.md:14`）、`new change`（`artifact-workflow-commands.md:18`）；同文件内并存（`arch-snapshot.md:14` 与 `:18`）；路径：`model/expected.md`（无 `.xirang/` 前缀，`reviewer-protocol.md:51`）与 `.xirang/references/...`（`reviewer-protocol.md:55`、`:75`）并存；`--change "<name>"`（`branch-isolation.md:20`）与 `--change <name>`。
- 代表证据：`arch-search.md:14`「`xirang arch search <query>`」；`arch-snapshot.md:14`「`arch snapshot`」；`reviewer-protocol.md:51`「按 `model/expected.md` 读取」；`reviewer-protocol.md:55`「`.xirang/references/…`」。
- 问题：同一 CLI 在同文件内有无 `xirang` 前缀；路径有无 `.xirang/` 前缀不一。
- 待决：CLI 统一写完整命令（含 `xirang`）或允许子命令简称；路径统一为项目相对完整路径（含 `.xirang/`）。

#### F-21 数字与计数写法（中文数字 / 阿拉伯数字 / 计量单位）

- 现有写法：中文数字用于概念或自然计数（「六个阶段 skills」`agent-workbench-projection.md:22`；「三层」`agent.md:34`；「两组」「两处根目录」；「三维」「四分区」「五维」，）；阿拉伯数字（「全部 24 种已配置工具」`agent-prompt-guidance.md:86`；「1 号委派」`agent-exchange.md:54`；「第 14 轮」`apply-quality-integration.md:90`；「6 步」`reviewer-protocol.md:22`；「3000 项」`reviewer-protocol.md:85`）；代号 R1 / G1 / C1；斜杠计数「Goals 为 0/0/0/0」（`quality-aware-instructions.md:36`）与中文「两个修正」并存；计量单位个 / 种 / 条 / 号不统一。
- 代表证据：`agent-workbench-projection.md:22`「六个阶段 skills」；`agent-prompt-guidance.md:86`「全部 24 种已配置工具」；`reviewer-protocol.md:22`「6 步」；`quality-aware-instructions.md:36`「Goals 为 0/0/0/0」。
- 问题：同一文件中中文数字与阿拉伯数字并用，计量单位不统一；概念名中的数字（三维、四分区）与计数用法混用。
- 待决：统一数量词规则（如 1–10 用中文，其余阿拉伯；或全部阿拉伯）；概念名中的数字是否改写；计量单位是否统一。

#### F-22 并列连接词（与 / 和 / 及 / 、 / /）

- 现有写法：「与」（`change.md:7`「意图、解决方案与落实安排」；`references-home.md:47`「证据与测试质量」）；「和」（`change-formation.md:30`「意图、方案和验证安排」；`review.md:23`「未跳过的实施目标和修正」）；「及」（`review.md:29`「保证性质……及组合结果」；`change-implementation.md:14`「各项改进及其共同效果」）；「、」（`relationships.md:34`「`belongs_to`、`refines`、`abstracts`」）；同句混用（`review.md:45`「实施目标与 Required Corrections」）；斜杠（`instruction-loader.md:58`「生成 Propose/Snack 工作面」）与「、」并存。
- 代表证据：`change.md:7`「意图、解决方案与落实安排」；`change-formation.md:30`「意图、方案和验证安排」；`review.md:29`「保证性质……及组合结果」；`instruction-loader.md:58`「Propose/Snack」。
- 问题：同类并列在「与 / 和 / 及 / 、 / /」之间交替，同一句内亦混用。
- 待决：统一并列连接词（如仅用「、」加末项「与」）；或不作规范。

#### F-23 一致性对照（已统一，供规范参考，无需改动）

- 现有写法（一致项）：Section 前缀统一 `### Section:`（半角冒号，、）；Acceptance Case 前缀统一 `#### Acceptance Case:`；元素 frontmatter `entity: element-declaration` 全部一致（8/8，6/6，6/6）；definition 在 E19 六个文件均为「X 是……」；阶段流转符号统一为 `→`，无 `->` 或「至」；中英空格「主 Agent」约 47 处统一；`Key Acceptance Cases` 段名统一（见词条 2）。
- 代表证据：`agent.md:41`「Explore → Propose → Apply → Archive」；`agent-exchange.md:52`「#### Acceptance Case: 原始工作区与两个检出」；`agent-exchange.md:7`「Agent Exchange 是」（frontmatter 句式）。
- 问题：无不一致；列出是为防止规范误改已统一的写法。
- 待决：无需决定；可作为既定基线（`→`、`### Section:`、`#### Acceptance Case:`、`entity: element-declaration`）。

#### F-24 空行、换行与缩进

- 现有写法：文件末尾无换行：`.xirang/model/metamodel/perspective.md:11`（输入称其余 25 个文件均以换行结尾）；`### Section` 前空行缺失或多余（`tool-paths.md` 连续三次；`relationship-semantics.md:29` 后直接接 `:30`）；bullet 与子项之间有无空行并存（`relationship-kind.md:16`–`:18` 插空行，其余文件紧贴，）；子项缩进两空格（多数）与四空格（`tool-paths.md:18`、`:20`）并存；同一文件内 bullet 有无空行并存；`tdd-checkpoints.md` 等的渲染节奏差异。
- 代表证据：`.xirang/model/metamodel/perspective.md:11`（末尾无换行）；`relationship-semantics.md:29`；`relationship-kind.md:16`；`tool-paths.md:18`、`:20`。
- 问题：只影响 Markdown 渲染与可读性，但同一文件内多处不一致。
- 待决：是否纳入规范（文件末尾换行、Section 前后空行、缩进宽度）；或归入格式检查工具处理。

#### F-25 边界声明与否定套话

- 现有写法：「不构成新的规范性语义」（`xirang-definition.md` grep 核对 2 处，输入称 4 次）；「只服务于呈现」（2 处）；「不改变……的规范性语义」（grep 核对 4 处）；「它不形成……，也不实现项目」（`xirang-definition.md:373`）、「它不实现项目，也不以……更新」（`xirang-definition.md:379`）；「不替代独立 Reviewer，也不执行正式模型同步或归档」（`apply-role.md:7`）；「不承载规范性语义，不持久化呈现状态，不负责投影计算」（`semantic-browser.md:7`）；「它不负责安排委派、修改实现或写入正式质量历史」（`reviewer-protocol.md:7`）。
- 代表证据：`xirang-definition.md:373`「它不形成……，也不实现项目」；`semantic-browser.md:7`「不承载规范性语义，不持久化呈现状态，不负责投影计算与差异视觉表达」；`reviewer-protocol.md:7`「它不负责安排委派、修改实现或写入正式质量历史」；`reviewer.md:7`「处置和最终交付判断由主 Agent 承担」（肯定式对照）。
- 问题：边界声明句式高度模板化，多个元素以「不…，也不…」收尾；部分句子偏长，且 grep 核对次数与输入计数不一致。
- 待决：是否保留固定边界句作为模板；若统一，选用否定单句，还是「只……」正向表述。

#### F-26 表格与字段列表

- 现有写法：表头中文 `| 分区 | 单元 | 形态 |`（`xirang-contract.md:70`）；`| 分区 | ADDED | MODIFIED | REMOVED |`（`xirang-contract.md:162`）；英文 `| entity type | 字段 |`（`xirang-contract.md:81`），同一文件三张表表头语言分别为中、英、混合；字段列表顿号连接并以「可选」前缀标注（`xirang-contract.md:84`「`identity`、`contract`，可选 `root`、`parents`、`children`」）；表格使用极少：`apply-quality-integration.md:26`–`:34` 为唯一表格（「| 核实结果 | 处置 |」），`change-archive.md:24`–`:28`「任务状态 | 写入或移动之前的处理」。
- 代表证据：`xirang-contract.md:70`「| 分区 | 单元 | 形态 |」；`xirang-contract.md:81`「| entity type | 字段 |」；`xirang-contract.md:84`「可选 `root`、`parents`、`children`」；`change-archive.md:24`「任务状态 | 写入或移动之前的处理」。
- 问题：同一文件内表头语言不一；表格使用本身稀少，多数处置规则以段落或列表表达。
- 待决：统一表头语言；是否约定何时使用表格；字段列表的「可选」标注写法。

#### F-27 Requirement 句的主语与条件句位置

- 现有写法：主语有英文角色（Snack、Reviewer、Apply、Agent）、中文（用户、系统、文本差异呈现）、小写英文 token（`candidate-commands.md:59`「initialization SHALL 失败」、`:113`「promotion SHALL 以 digest mismatch 失败」）、句首 SHALL（`candidate-commands.md:53`「SHALL 按四个逻辑分区从当前模型初始化」）；条件句先条件后动作（`propose-workflow.md:14`「…通过或用户明确 override 后才创建」）与先动作后条件（`propose.md:39`「用户明确要求交互推进时才 SHALL 按一项机制」）并存；`status` 在同文件中 14 行无反引号、18 行带反引号。
- 代表证据：`candidate-commands.md:59`「initialization SHALL 失败且不得覆盖该 workspace」；`candidate-commands.md:53`「SHALL 按四个逻辑分区从当前模型初始化」；`propose-workflow.md:14`「…后才创建」；`propose.md:39`「用户明确要求交互推进时才 SHALL」。
- 问题：Requirement 句的主语形式（英文小写、中文、角色名、句首 SHALL）与条件句位置不统一。
- 待决：统一主语形式（如固定「系统 SHALL」、固定元素名、或允许无主语）；条件句统一为「条件，主语 SHALL 动作」或允许两种。

#### F-28 占位符写法

- 现有写法：同指 Change 名：`<change-name>`（`branch-isolation.md:14`、`:18`）、`<name>`（`branch-isolation.md:20`、`:22`）、`<change>`（`semantic-delta.md:26`）与 `<name>`（`semantic-delta.md:34`）同文件并存；驼峰 `<sourceRoot>`（`branch-isolation.md:22`）；`<build-id>`、`<digest>`（`candidate-commands.md:32`、`:28`）；中文占位 `<原始文件名>`（`candidate-commands.md:24`）、`<标题>`（`authoring-conventions.md:28`）、`<名称>`（`authoring-conventions.md:31`）；`<element identity>#<title>`（`section.md:14`）、`<assignmentId>`（`reviewer-protocol.md:18`）；`"<name>"` 带引号（`branch-isolation.md:20`）；`<filename>`、`...`。
- 代表证据：`branch-isolation.md:14`「<change-name>」；`semantic-delta.md:26`「<change>」与 `:34`「<name>」；`authoring-conventions.md:28`「<标题>」；`section.md:14`「<element identity>#<title>」。
- 问题：同指 Change 名的占位符有 `<change-name>`、`<change>`、`<name>` 三种；中英文、驼峰、空格形式混用。
- 待决：统一占位符命名（英文 kebab / 中文描述）与大小写规则；同一概念是否固定名称。

#### F-29 根文档与契约的标题语言

- 现有写法：`xirang-definition.md` 正文标题以英文为主（`## 1. Semantic Model`、`## 2. Change Plan`），中文仅 `### 3. 用户`（:353）；树叶子节点中英混排（`xirang-definition.md:70`–`:77`：70 行英文父节点，71–74 行中文子节点，仅 Agent 为英文，75–77 行英文）；`xirang-contract.md` 二级标题 9 个中有 4 个含英文（`## entity 自声明`:101、`## LikeC4 边界`:126、`## Semantic Delta 记法`:134、`## Sync 保证`:172），且 `entity` 小写、`Sync` 首字母大写。
- 代表证据：`xirang-definition.md:353`「### 3. 用户」；`xirang-definition.md:70`–`:77`（树）；`xirang-contract.md:101`「## entity 自声明」；`xirang-contract.md:172`「## Sync 保证」。
- 问题：根文档与契约的标题语言（全英、中英混合、中文）不统一，英文标题大小写亦不一致。
- 待决：标题语言策略（中文标题加英文术语，或纯英文术语名）；英文标题大小写规则。

#### F-30 其他代码字面量（内联对象、字面值引号）

- 现有写法：内联对象无引号无空格（`arch-search.md:20`「`{query, matching, result, matches}`」）；带引号（`arch-validate.md:34`「`{model: "formal"}`」）；JS 风格带空格（`artifact-workflow-commands.md:48`「`{ valid: true }`」、`artifact-graph.md:90`「`{ C: ['B'] }`」）；字面值单引号与否不一（`tool-paths.md:55`、`:61`、`:135` 中 'markdown' 与 toml 的写法；`xirang-contract.md:89`「`'*'`」仅 1 处单引号）。
- 代表证据：`arch-search.md:20`「`{query, matching, result, matches}`」；`artifact-workflow-commands.md:48`「`{ valid: true }`」；`xirang-contract.md:89`「`'*'`」。
- 问题：内联对象与字面值的空格和引号规则不统一。
- 待决：是否制定内联 JSON / 字面量格式；或视为实现细节，不纳入用词规范。

#### F-31 Kind 文件的定义句式与 identity 命名

- 现有写法：定义句四种：「`X` 标识……」（`element.md:7`、`perspective.md:11`）；「`X` 从……指向……」（`extends.md:6`、`responsible-for.md:6`、`supports-presentation.md:6`）；「`X` SHALL 标识……」（`browser-specification.md:8`、`capability-specification.md:8`）；英文名词短语（`project.md:8`「The single Project Root of the Semantic Model.」）。同目录 Element Kind 文件 1 个用英文、其余中文。identity 命名：`*-role` 后缀 6 个，无后缀 `optimizer`、`reviewer`；人/界面类 `user`、`agent`、`cli`、`web`、`neovim` 为单词。
- 代表证据：`element.md:7`「`element` 标识……」；`extends.md:6`「从……指向……」；`browser-specification.md:8`「SHALL 标识」；`project.md:8`「The single Project Root of the Semantic Model.」。
- 问题：同一批 Kind 文件的定义谓词（标识 / 从…指向 / SHALL 标识 / 英文句）不统一；identity 的角色后缀不统一。
- 待决：统一 Kind 定义句模板（如「`X` 标识…」）；identity 是否统一 `-role` 后缀或按类别定命名规则。

#### F-32 完成条件与跳过条件的判定句式

- 现有写法：完成条件：「取得独立整体评价或用户明确要求跳过」（`agent.md:121`）、「已有独立整体评价或用户明确要求跳过」（`apply-quality-integration.md:42`）、「已取得独立整体 Review 或用户明确要求跳过」（`apply-workflow.md:14`）；「必要验证通过且证据仍适用」（`apply-workflow.md:14`、`agent.md:121`）与「所需验证通过、必要证据充分并仍适用」（`apply-quality-integration.md:42`）并存。跳过条件：「只有用户明确要求才可跳过」（`apply-quality-integration.md:18`）、「只有用户明确要求才跳过」（`apply-role.md:28`）、「经用户明确跳过」（`apply-workflow.md:14`）、「经用户跳过」（`apply-workflow.md:42`）、「用户明确要求跳过时尊重该决定」（`apply-workflow.md:42`）。
- 代表证据：`agent.md:121`「取得独立整体评价或用户明确要求跳过」；`apply-quality-integration.md:42`「已有独立整体评价或用户明确要求跳过」；`apply-workflow.md:14`「已取得独立整体 Review 或用户明确要求跳过」；`apply-role.md:28`「只有用户明确要求才跳过」。
- 问题：同一判定条件在多处改写，「整体评价」与「整体 Review」并存，「可」「明确」字有无不一，语序亦不同。
- 待决：在一处规定完成/跳过条件的标准表述，其余处引用；选用「评价」或「Review」。

### G. 格式与写法不一致

具体的格式不一致：大小写、单复数、标题语言、frontmatter 取值、命令书写形式等。

#### G-1 小节标题（`### Section:`）的语言

- 现有写法：全中文；全英文（`Scope and Non-goals`、`Business Logic`、`Edge Cases and Exception Handling`）；中英混合（`Section: 以 Expected Semantic Model 为目标`）；同文件内切换（如 completion-command.md 英文 4 个、中文 3 个）（19条/17分片）
- 代表证据：`acceptance-case.md:12`「### Section: 仅在关键验收案例大点内使用」；`arch-impact.md:12`「### Section: Scope and Non-goals」；`apply.md:12`「### Section: 以 Expected Semantic Model 为目标」；`framework-identity.md:12`「### Section: CLI 可执行命令 SHALL 为 xirang」
- 问题：同一结构标题在文件间与文件内语言不统一，通用章节（Scope/Business Logic）与业务章节混用。
- 待决：统一为中文 / 统一为英文 / 通用章节保留英文、业务章节用中文 / 区分使用并定义边界。

#### G-2 identity / title / 层级名 不对应

- 现有写法：identity 为英文 kebab-case；title 为英文、中文或中英混合；定义层级名为中文或英文；三者词根常不对应（11条/10分片）
- 代表证据：`agent-workbench-projection.md:3`「identity: agent-workbench-projection」与 `:6`「title: Agent 工作面投影与同步」；`design-record.md:3`「identity: design-record」与 `:6`「title: Decision Recording」；`explore-role.md:6`「title: Explore Role」与 `xirang-definition.md:59`「5. Explore」；`workspace-init.md:6`「title: Workspace Init」
- 问题：同一对象在 identity、title、层级名中名称不同（如 Decision Recording / Decision Record），无对应规则。
- 待决：统一为 title 与层级名逐字对应 / 允许 identity 与 title 不同但须注明对应 / 以层级名为准。

#### G-3 frontmatter `kind` 取值

- 现有写法：`element`；`capability-specification`（含 OpenSpec 遗留词 capability）；`browser-specification`；`perspective`。同为 element-declaration（`entity` 均相同）的文件取值不同（9条/9分片）
- 代表证据：`apply-quality-integration.md:4`「kind: capability-specification」；`apply-role.md:4`「kind: element」；`full-model-layout-selection.md:4`「kind: browser-specification」；`view-composition.md:4`「kind: perspective」
- 问题：kind 取值无统一定义，`capability-specification`、`browser-specification`、`perspective` 的判定依据不在层级中。
- 待决：统一为 `element`，或为各 kind 值定义允许集合与判定标准；决定 `capability-specification` 是否保留。

#### G-4 frontmatter `title` 的语言与风格

- 现有写法：英文 Title Case（`Instruction Loader`）；纯中文（`嵌套容器呈现`）；中英混排（`共享 Reference 交付`、`Full Model 布局择优`）（7条/7分片）
- 代表证据：`instruction-loader.md:6`「title: Instruction Loader」；`nested-container-presentation.md:6`「title: 嵌套容器呈现」；`references-home.md:6`「title: 共享 Reference 交付」；`full-model-layout-selection.md:6`「title: Full Model 布局择优」
- 问题：title 的语言与大小写风格无统一规则，同一分片内亦混用。
- 待决：统一为英文 Title Case / 中文 / 中英双语（如中文加英文括注）。

#### G-5 句式：指代不清 / 含糊 / 生硬直译

- 现有写法：规范句主语或对象不明；口语化判据；直译式小节标题（8条/6分片）
- 代表证据：`xirang-contract.md:158`「仅修改 Contract 时 frontmatter 不声明 `operation`，只用于定位」；`change-archive.md:44`「调用方保持本次 Change、绑定 Record、归档路径及要写入的 Formal 文件由归档命令独占」；`optimizer-protocol.md:34`「### Section: 依据影响追踪执行范围」；`review.md:29`「即使概率低，仍深入调查有现实依据且后果严重的风险」
- 问题：主语、判据或对象需要读者推断（如 `references-home.md:57`「输出无论大小写入文件」疑似错字）。
- 待决：逐条改写（输入给出候选句式）；是否纳入用词规范由人决定。

#### G-6 冗余 / 标题或句子过长

- 现有写法：同一规则以中英两套小标题重复；Acceptance Case 标题重复前缀；单句堆叠 5 个以上分句（6条/6分片）
- 代表证据：`semantic-delta.md:94`「- **检测身份前置条件**」与 `:102`「- **Operation identity precondition**」；`visual-presentation.md:61`「#### Acceptance Case: 视觉选择不构成规范性语义：调整视觉布局」；`zoom-level-presentation.md:7`「它独立建模以维护总览和细节阅读之间的切换边界」；`quality-aware-instructions.md:32`（state 与未导入整体评价重复描述）
- 问题：重复或过长使检索与阅读负担增加，且同一规则出现两套表述有不一致风险。
- 待决：删去重复的一套 / 拆分长句 / 保留（以上为表述质量，是否纳入规范由人决定）。

#### G-7 Contract 的称呼（Contract / Element Contract / contract / 契约）

- 现有写法：`Element Contract`（复数亦写作 `Elements Contracts`）；`Contract`（单独使用）；`contract`（小写，如 contract policy）；中文「契约」「正式 Contract」；`formal Contracts`（约 7条/6分片）
- 代表证据：`xirang-contract.md:1`「# 息壤（Xirang）契约」；`.xirang/model/metamodel/capability-specification.md:8`「按值得独立维护的机制组织 Contract」；`xirang-definition.md:115`「Children Contracts 进一步精化这些承诺如何实现」；`snack.md:14`「经 CLI 查询 Elements、Relationships 与 Element Contracts」
- 问题：同一概念在标题、正文、frontmatter 键和中文译名中大小写与单复数不一，`Elements Contracts` 为误合并写法。
- 待决：统一为 `Element Contract` / `Contract` 的使用边界（单独出现是否允许），以及是否保留中文「契约」作为译名。

#### G-8 引号与反引号（括引与代码标记）

- 现有写法：直双引号 `"proposal.md"`；中文弯引号 “…”；中文直角引号 「…」；反引号 `proposal.md` ；单引号 `'toml'`；同文件内混用（约 7条/6分片）
- 代表证据：`acceptance-case.md:44`「通则仅写“每位用户每天最多领取一次奖励”」；`artifact-graph.md:49`「artifact 生成 "proposal.md" 且该文件不存在」；`skill-generation.md:101`「用户明确要求「十分钟后告诉我」时」；`tasks-document.md:92`「R1「修正导出逻辑并验证其他共用入口」」
- 问题：同一文件内引号类型多种并存，文件名、字面值、Section 名的括引符没有统一规则。
- 待决：统一中文语境用「」或“”；代码标识与字面值统一用反引号 / 区分使用并定义边界。

#### G-9 CLI 命令的书写形式（前缀、反引号、占位符）

- 现有写法：完整形式 `xirang quality baseline <change>`；省略前缀 `quality baseline`、`validate --change <name>`；无反引号 `config project、status --change`；占位符 `<name>`、`"<name>"`、`<change-name>`、`...`（6条/5分片）
- 代表证据：`cli.md:14`「config project、status --change 与 quality status」；`propose-workflow.md:139`「通过 validate --change <name> --preview 显式请求」；`propose-workflow.md:164`「普通修订执行 `xirang validate --change "<name>"`」；`branch-isolation.md:20`「`.xirang/changes/<name>/`」
- 问题：同一命令在同文件或跨文件有无 `xirang` 前缀、有无反引号、占位符写法不一；`validate` 与 `arch validate` 并存且区别未说明。
- 待决：统一为完整形式（含 `xirang`）或允许省略（需约定）；统一占位符与引号写法；命令名加反引号。

#### G-10 Change 的大小写与指称（change / Change / active change / 活动 Change）

- 现有写法：`Change`（作实体名）；`change`（小写，如 `change context`、`change-local`）；`active change`、`活动 Change`、`活动 changes`；`Change 名称` 与 kebab-case 名（7条/6分片）
- 代表证据：`arch-outline.md:14`「不读取活动 Change」；`propose-workflow.md:12`「Propose 创建完整 change 制品」；`propose-workflow.md:40`「不得任意写入 Change 目录外文件」；`show-command.md:35`「列出活动 Changes 供用户选择」
- 问题：同一项目概念在句中时而大写 Change、时而小写 change、时而写作活动 Change，缺少大小写与中英对应规则。
- 待决：统一为「Change（实体）/ change（仅用于复合词与代码标识）」等规则；或区分并定义边界。

#### G-11 名实不符（标题与正文不对应）

- 现有写法：标题与正文描述的场景或对象不一致（7条/5分片）
- 代表证据：`artifact-graph.md:52`「**Glob pattern empty**」对应正文 `:53`「all four delta partition directories are empty or missing」；`completion-command.md:77`「#### Acceptance Case: Detecting Zsh from environment」对应正文 `:81`「validate the shell is one of: `zsh`, `bash`, `fish`, `powershell`」；`completion-command.md:344`「#### Acceptance Case: 生成脚本与非交互卸载」对应正文 `:346`「TTY 中卸载…」；`extension-mechanism.md:40`「**有序发现。**」
- 问题：标题的用词与正文实际内容不符（如 Zsh 标题对应通用 shell 检测；“非交互”标题对应 TTY 场景），读者易误解。
- 待决：按正文改标题（候选见各条）；或确认是否语义相反须修正正文。

#### G-12 Element Declaration 与 definition / Definition（字段与概念）

- 现有写法：`Element Declaration`、`Element declaration`、`Declaration`；字段 `definition`（代码形式）；概念 `Definition`（首字母大写）；`Element Definition`；中文「概要」（约 6条/5分片）
- 代表证据：`arch-search.md:41`「#### Acceptance Case: 检索 Element declaration 与 owned Contract」；`element-declaration.md:7`「以 identity、kind、parent、title 和 definition 声明该 Element」；`xirang-definition.md:109`「作者定义的概要」；`xirang-projection-service.md:35`「### Section: 分层呈现 Element Definition」
- 问题：同一概念用 Declaration、Definition、definition、概要、Element Definition 多种名称；层级中无 `Element Definition` 概念。
- 待决：统一 Element Declaration 的大小写与简称；统一 `definition` 字段与 Definition 概念的写法；`Element Definition` 是否保留。

#### G-13 验收案例的称呼与导语（Key Acceptance Cases / Acceptance Case(s) / 验收案例）

- 现有写法：`Key Acceptance Cases` 作小节名（有时反引号引用、有时纯文本）；`Acceptance Case(s)`；中文「验收案例」「验收」；导语「以下场景」「以下验收案例」「以下 Acceptance Cases」（5条/5分片）
- 代表证据：`design-record.md:65`「写成 `Key Acceptance Cases` 中的案例」；`propose.md:49`「具体验收案例写在 `Key Acceptance Cases` 中」；`internal-subagent-generation.md:36`「以下 Acceptance Cases SHALL」；`nested-container-presentation.md:26`「通过以下验收案例」
- 问题：同一章节与对象在正文中称呼不同；`section.md:37` 的「Key Acceptance Cases」小节下只有一条寻址规则（，名实不符）。
- 待决：统一小节名与引用格式；统一导语用词（中文或英文）；`Key Acceptance Cases` 下无案例时的处理。

#### G-14 Acceptance Case 标题的语言与中英混排

- 现有写法：纯英文（`Acceptance Case: unknown focus Element 失败`）；纯中文（`Acceptance Case: 已授权的两个候选样本`）；中英混排（`Acceptance Case: 所有 shell 暴露当前 commands`）；标题内嵌套冒号（`启动边界：项目根发现与无项目失败：…`）（6条/4分片）
- 代表证据：`agent-workbench-projection.md:66`「#### Acceptance Case: Reference 唯一与按需加载」；`arch-impact.md:46`「#### Acceptance Case: unknown focus Element 失败」；`completion-command.md:106`「#### Acceptance Case: 所有 shell 暴露当前 commands」；`web.md:106`「#### Acceptance Case: 启动边界：项目根发现与无项目失败：项目根向上发现」
- 问题：同一结构标题的语言、大小写、前缀嵌套没有统一规则；英文词（Element、commands）大小写不一。
- 待决：统一为中文标题、英文仅留标识符 / 允许中英混排并规定大小写 / 禁止 Section 名与 Case 名嵌套。

#### G-15 专名的首字母大小写（标题大写、正文小写）

- 现有写法：`Virtual Projection Root` / `virtual root`；`Sync` / `sync`；`Mock` / `mock`；`Runtime Manifest` / `runtime manifest` / `Manifest` / `manifest`（5条/4分片）
- 代表证据：`authored-views.md:83`「### Section: 使用 Virtual Projection Root」与 `:85`「使用仅供 projection、layout 与 breadcrumb 的非语义 virtual root」；`deterministic-operations.md:53`「### Section: 在 Sync 前完整验证」与 `:55`「Delta sync SHALL 在应用前完整验证」；`tdd-checkpoints.md:75`「### Section: Mock 边界约束强制」与 `:14`「以内部 mock 或结构耦合断言掩盖问题」；`xirang-projection-service.md:86`「### Section: 使用分区 Runtime Manifest」与 `:88`「Web runtime manifest SHALL 使用 `version: 5`」
- 问题：标题与正文对同一术语的首字母大小写不一，且修饰词（Delta、Web）有无不一。
- 待决：统一为标题与正文一致的大小写规则（专名大写 / 代码标识小写）。

#### G-16 Element / element / identity 的大小写

- 现有写法：`Element`（作概念）、`element`（小写，如 `element kind`）；`identity`（小写字段）、`Identity`（如 `Identity 语法`）；`element-kind`、`Element Kind`；`Element Identity`（约 6条/4分片）
- 代表证据：`element-declaration.md:21`「### Section: 声明稳定 Element Identity」与 `:23`「声明稳定 `identity`」；`semantic-model.md:20`「### Section: 使用稳定 identity」与 `:83`「### Section: 约束 Identity 语法」；`snack-workflow.md:69`「MUST NOT 直接创建 element、containment 或 relationship」与 `:85`「直接提升为 Element 或 containment」；`xirang-contract.md:89`「`exclude` 为 element identity 列表」与 `:122`「`parent` 引用 Element identity」
- 问题：同一概念在同一文件内大小写混用；`element-kind` 与 `Element Kind` 指同一实体类型但写法不同。
- 待决：统一概念名首字母大写、代码字段小写（反引号）；或定义 `element` 与 `Element` 的边界。

#### G-17 Optimization 角色与简称（Optimizer / Opt / OPT / Optimization）

- 现有写法：`Optimizer`（角色名）；`Opt`、`OPT`（简称，同一文件内并存）；`Optimization`（阶段名，有时作执行主语）；`Opt Context`；`xirang-optimizer`（代码标识）（6条/4分片）
- 代表证据：`optimization.md:14`「主 Agent 可委派 OPT」；`optimization.md:58`「Opt SHALL 以当前 Change 目标和证据化影响为界」；`optimizer-protocol.md:14`「`xirang-optimizer` SHALL 按 Opt Context 的授权行动」；`extension-mechanism.md:99`「即使没有 OPT」
- 问题：同一角色或阶段在同一文件中以四种写法出现；`Optimization` 为阶段名却作为执行主语；`OPT` 在 xirang-definition.md 中未定义。
- 待决：统一角色名与简称（如 Optimizer 与 OPT 二选一）；区分阶段名（Optimization）与角色名（Optimizer）并定义边界。

#### G-18 Subagent / subagent 与 clean-context 的写法

- 现有写法：`Subagent`（标题与列表首词）；`subagent`（正文）；`Clean Context` / `clean-context` / `fail closed` / `Fail Closed`（约 4条/4分片）
- 代表证据：`project-build-role.md:52`「- **Subagent 返回阻塞 Finding**」；`quality-orchestration.md:28`「subagent 在预期时间内没有返回」；`semantic-model-build.md:230`「当前工具无法提供 clean-context subagent 时」；`subagent-self-read.md:12`「### Section: Subagent 工具权限定义」
- 问题：同一角色类型在标题与正文首字母大小写不一；同一列表条目内亦混用。
- 待决：统一为 `Subagent`（概念）与 `subagent`（代码/复合词）的区分规则；`fail closed` 是否译为中文。

#### G-19 Agent 与角色群体的称呼（Agent / Internal Agents / 内部角色 / Explore Role）

- 现有写法：`Agent`；`Internal Agents`（复数）、`Internal Agent`（单数）、`内部角色`；`Explore 工作身份`；`Explore Role`（title）；`agent`（小写）（4条/4分片）
- 代表证据：`internal-agents.md:14`「Internal Agents SHALL 按角色与委托问题独立读取所需依据」；`internal-agents.md:16`「内部角色 SHALL NOT 继承 `apply.before`」；`explore-role.md:7`「Explore 是 Agent 借助 Semantic Model、CLI 与项目证据探索设计的工作身份」；`semantic-model-build.md:289`「### Section: 从 legacy 文档恢复语义需 agent 选择归属」
- 问题：同一群体的英文复数、中文与英文单数交替；定义句用「身份」，title 用「Role」，二者不对应。
- 待决：统一群体名（Internal Agents / 内部角色）与单复数；「工作身份」与「Role」统一为其一。

#### G-20 frontmatter 字段名与大小写（`entity` / `contractFormat` / `frontmatter` / 属性）

- 现有写法：字段名 `contractFormat`、`nodePresentation`；表中未列字段；`frontmatter`（英文）与「前置设置」「前置用户设置」（中文）；`Frontmatter`（标题）与 `frontmatter`（正文）；「属性 / 字段 / 键」并用（约 5条/4分片）
- 代表证据：`browser-specification.md:5`「contractFormat: business-specification」；`element-contract.md:2`「entity: element-declaration」；`element-declaration.md:12`「### Section: 由 Frontmatter 承载」与 `:14`「由 Element Markdown 单元的 frontmatter 承载」；`internal-subagent-generation.md:32`「前置设置可解析时」
- 问题：同一 YAML 头在不同位置以英文、中文和大小写不同的名称指称；字段表与实际使用的字段不一致。
- 待决：统一 frontmatter 的称呼；补全字段表或收敛字段集合；`entity` 与 identity 的对应关系需确认。

#### G-21 链接文本与目标 title 不一致

- 现有写法：链接文本「制品图」「Change 制品边界」「用户元数据」「正文引用」与目标 title（Artifact Graph、Change、Semantic Model）不同（4条/4分片）
- 代表证据：`artifact-workflow-commands.md:20`「统一的[制品图](element:artifact-graph)」（目标 title 为 Artifact Graph，见 `artifact-graph.md:6`）；`change-closure.md:18`「按 [Change 制品边界](element:change) 核对」（目标 `change.md:6`「title: Change」）；`element-kind.md:27`「`contractFormat` 属于[用户元数据](element:semantic-model)」；`semantic-validation.md:115`「验证器 SHALL 按 [正文引用](element:semantic-model) 的承载位置和身份检查」
- 问题：链接文本与目标名称不对应，`正文引用` 指向的整个模型而非该机制所在小节。
- 待决：链接文本统一为目标 title；或保留语义化链接文本并约定格式。

#### G-22 中英夹杂（英文机制词进入中文句与标题）

- 现有写法：中文句内嵌入 `instruction`、`token`、`prose`、`reference`、`fallback source`、`Shell completion`、`paths defined` 等；英文小标题与中文正文并存；同一行 `SHALL 为` / `SHALL be` 混用（6条/3分片）
- 代表证据：`authoring-conventions.md:55`「### Section: semantic-model instruction 区分结构 token 和填充 prose」；`candidate-commands.md:75`「具有一个 Project Root、合法 identity 与 containment、合法 kind policies、完整 required contracts、合法 Sections 与合法 semantic relations」；`framework-identity.md:62`「**History 不是 fallback source**」；`tool-paths.md:30`「- **Claude Code paths defined**」
- 问题：单句堆叠多个英文术语，标题不易检索，英文词与中文词对应关系未定义。
- 待决：逐项译为中文并保留代码标识（候选见各条）；或定义允许的英文术语清单。

#### G-23 阶段名与归档 / 形成 / 收束（Apply / Propose / Archive / 形成结束）

- 现有写法：`Apply`（阶段）与 `Apply Role`（角色）；`Propose` 与小写 `propose`；`archive 指引`、`归档`、`交付归档`、`Archive`；`形成结束`（对应层级 Change Formation / Closure 之一）（5条/3分片）
- 代表证据：`apply-role.md:7`「Apply 是负责实施约定方案…的 Agent 工作身份」；`apply-workflow.md:12`「### Section: Apply 完成时输出 archive 指引」；`explore-brainstorming.md:176`「SHALL 由用户显式触发 propose」；`propose.md:136`「#### Acceptance Case: 形成结束」
- 问题：同一词在阶段、角色、命令中的含义与大小写不区分；`形成结束` 标题未对应任何层级名。
- 待决：统一阶段名首字母大写；区分阶段名与角色名；归档统一用 Archive 或「归档」之一。

#### G-24 状态与级别词大小写（Unresolved / active / ERROR / WARNING）

- 现有写法：`Unresolved` / `unresolved` / `Unresolved` ；`active` / `Active`；`ERROR` / `error`；`WARNING` / `warning` / `INFO` / `info`（4条/3分片）
- 代表证据：`arch-plan-remove.md:50`「#### Acceptance Case: 区分 Handled 与 Unresolved」与 `:54`「SHALL 在 unresolved 的 descendants 中列出 child」；`semantic-model-build.md:147`「Candidate status 报告 active」与 `:250`「Promotion 成功但 Candidate 仍 Active」；`semantic-validation.md:18`「SHALL 返回 `MISSING_PROJECT_ROOT` ERROR」与 `:103`「区分 errors 与 warnings」；`validation-commands.md:60`「逐条报 WARNING」与 `:42`「非 strict 的 warning 不单独导致失败」
- 问题：同一状态或级别词在标题、正文、代码标识之间大小写不一。
- 待决：统一为代码值大写（`ERROR`）与自然语言小写的规则；或统一首字母大写。

#### G-25 Section 名的单复数与 heading / header、section / Section

- 现有写法：`heading`（标题）与 `header`（同一 `### Section:` 行）并用；`section` 与 `Section` 同句并存；`Sections` / `Section`；`Section names` / `Section Name`（3条/3分片）
- 代表证据：`authoring-conventions.md:28`「使用 level-3 heading 格式 `### Section: <标题>`」；`authoring-conventions.md:40`「使用 normalized exact `### Section: <标题>` header 匹配」；`change-sync.md:49`「formal Element 仍有剩余 Section」；`semantic-model.md:171`「同一 Element Contract 内的 Section names SHALL 唯一」
- 问题：同一结构标记在同一句内叫 heading 与 header；Section 单复数及 name 复数写法无规则。
- 待决：统一为 `Section`（专名）与「标题」（中文）；统一 names / name 的复数规则。

#### G-26 Scenario 标题与正文的语言与格式

- 现有写法：`**Glob pattern empty**`（英文标题）；`**用户未声明 View**`（中文）；`**exclude 包含未知 identity**`（中英混排）；正文 When/Then 英文与中文交替（6条/3分片）
- 代表证据：`artifact-graph.md:52`「**Glob pattern empty**」与 `:53`「all four delta partition directories are empty or missing」；`authored-views.md:54`「**exclude 包含未知 identity**」；`instruction-loader.md:16`「**Load context for existing change**」与 `:64`「**加载制品写作指导**」；`xirang-projection-service.md:39`「- **查看图节点与 Element 详情**」
- 问题：同一文件内 Scenario 标题与正文语言交替，且英文 `Element` 与中文「元素」并用；部分文件以加粗项目符号代替 `#### Acceptance Case:`。
- 待决：统一 Scenario 标题语言；或以 Acceptance Case 格式统一所有场景标题。

#### G-27 Delta 与 Semantic Delta Entry 的大小写及称呼

- 现有写法：`delta` / `Delta`（同一文件并存）；`Semantic Delta Entry` / `entries` / `条目`；`REMOVED Sections` 与 `ADDED/MODIFIED/REMOVED`（斜杠连写）；`MODIFIED` Entry 与 `MODIFIED` Element Declaration（3条/3分片）
- 代表证据：`semantic-delta-entry.md:22`「delta 在 `ADDED` 中声明 element」与 `:33`「在一个 Delta 中 SHALL NOT 存在冲突操作」；`cli.md:116`「携带完整目标 Declaration 的 `MODIFIED` Entry」与 `:76`「同一 Delta 源文件中有多个 entries 时」；`change-sync.md:14`「change-local `REMOVED Sections`」与 `:73`「应用 ADDED/MODIFIED/REMOVED」
- 问题：同一概念在同一文件内 delta / Delta、Entry / entries / 条目 混用；修改语标记的格式（反引号、斜杠）不统一。
- 待决：统一 `Delta` 与 `Semantic Delta Entry` 的大小写与中文译名；统一操作关键字的标记形式。

#### G-28 view / View / 视图 与 View Composition

- 现有写法：`View`（实体）；`view`（小写，如 `当前 view`、`view identity`）；`视图`（中文）；`View Composition` 与小写 `composition`；`View identity`（定义句）与 `view identity`（规范句）（3条/3分片）
- 代表证据：`full-model-layout-selection.md:7`「不定义 Authored View 布局、运行时 focus 或 View identity」；`full-model-layout-selection.md:33`「记录含 view identity 与原因的 warning」；`visual-presentation.md:14`「不改变 View composition 或模型规范性语义」；`views.md:41`「以 View Composition 表达呈现视角如何形成」
- 问题：同一概念在定义句与规范句中大小写不同；`composition` 小写与 title `View Composition` 不一致。
- 待决：统一 `View` 为概念名首字母大写、字段与标识小写；`视图` 与 `View` 的使用边界。

#### G-29 Relationship / Relationship Kind 及 containment 的写法

- 现有写法：`Relationship Kind`、`Relationship Kinds`、`relationship kinds`（小写）、`关系 Kind`；`Relationship 条目`、`关系容器`、`Relationship Delta 文件`；`responsible-for`（kebab）、`belongs_to`（snake）、`sourceKinds`（camel）（4条/2分片）
- 代表证据：`relationship-kind.md:14`「Metamodel SHALL 声明用于表达 Elements 之间关系的 Relationship Kinds」；`relationship-semantics.md:18`「surface SHALL 包含 model 声明的 relationship kinds」；`relationship-semantics.md:32`「`belongs_to`、`refines` 与 `abstracts`」；`cli.md:81`「**Relationship Delta 文件含多条操作**」
- 问题：同一对象在一文件内有容器、条目、文件三种称呼；relation token 三种命名格式并存。
- 待决：统一 Relationship 的称呼体系（容器 / 条目 / 文件）；token 命名规则（kebab / snake / camel 的适用范围）。

#### G-30 Formal / formal 与 Target 修饰词（正式模型、Target compiler）

- 现有写法：`Formal Element` / `formal Element`；`Formal model`；`正式模型`；`Target compiler` / `Target Semantic Model` / `target`（小写）（2条/1分片）
- 代表证据：`change-sync.md:14`「一个 Formal Element 的全部 Sections」；`change-sync.md:22`「formal Element 的 Kind contract policy」；`change-sync.md:12`「### Section: Target compiler 清空 Contract 时保留 Element Declaration」；`arch-validate.md:81`「command SHALL NOT 写入 Formal model、Contracts 或 change artifacts」
- 问题：同一层级概念在同一文件内 Formal / formal 与「正式」并用；Target 在标题、正文、条款中全称与小写不一。
- 待决：统一 `Formal` 为概念名首字母大写并约定中文译名；`Target` 同理。

#### G-31 Authored View 的单复数与 View Definition

- 现有写法：`Authored View`（单数，正文与契约树）；`Authored Views`（复数，定义层级与 title）；`View Definition`、`View Definition File`、「文件」（2条/1分片）
- 代表证据：`xirang-contract.md:19`「└── Authored View」；`xirang-definition.md:19`「4. Authored Views」；`authored-views.md:6`「title: Authored Views」与 `:14`「Authored View SHALL 由用户显式声明」；`authored-views.md:27`「CLI 读取一个 View Definition File」
- 问题：定义层级、契约树与正文对同一概念的单复数不一；`View Definition` 与 `View Definition File` 的边界未定义。
- 待决：统一单复数（概念名用单数，集合用复数）；统一 View Definition File 的称呼。

#### G-32 证据与测试质量指导（agent-prompt-guidance 相关 reference 的名称）

- 现有写法：`证据与测试质量指导`（reference 名）；`证据与测试质量`（workbench 中截短）；`Evidence and Test Quality Guidance`（英文标题）；`Quality 指导`（与前者并列）（2条/2分片）
- 代表证据：`agent-prompt-guidance.md:26`「证据与测试质量指导（Evidence and Test Quality Guidance，交付于 `.xirang/references/testing/test-quality.md`）」；`agent-workbench-projection.md:34`「证据与测试质量、编码共享规则、制品写作配置规则、配置修改、实验路由、Decision Recording 和 Quality 指导各有唯一来源」；`references-home.md:49`「以 Evidence and Test Quality Guidance 为标题」
- 问题：同一 reference 在 prompt、workbench、references-home 三处的名称不同（中文截短、英文全称、Quality 指导），且 `references-home.md:47` 的中文名与被要求的英文标题不对应。
- 待决：确定唯一权威名（中文或英文）及其在各文件中的引用形式。

#### G-33 Review 与 复审 / 审查 的称呼

- 现有写法：`Review`（英文，作名词，如 `整体 Review`、`full-change Review`）；`独立审查`、`独立复审`、`独立评估`、`独立读取`（中文）；`独立 Review`（中英混排）（2条/2分片）
- 代表证据：`change-implementation.md:14`「进行独立 Review」；`change-implementation.md:14`「可按收益提前独立审查」；`optimization.md:14`「整体 Review 的发现处理后」；`optimization.md:46`「默认改变多个入口或持久数据依赖的机制…时独立复审」
- 问题：同一动作在同一段内既写 Review 又写「独立审查」，名词与动词形式不统一。
- 待决：统一为「Review（名词）/ 审查（动作）」或全部中文；明确 Review 为专有阶段名。

#### G-34 Context / context / 上下文（委派背景）

- 现有写法：`Context`（UUID 所在字段）；`context`（小写，`context 查询`）；`上下文`（中文）；`Review Context` / `Opt Context`；`委派上下文`（2条/2分片）
- 代表证据：`agent-exchange.md:24`「受审 Change 与实施 Change 必须具有 Context 和 owner 中相同的 UUID」；`agent-workbench-projection.md:32`「配置使用核心、context 查询」；`quality-orchestration.md:18`「审查对象…由 Review Context 提供；优化模式、范围和约束由 Opt Context 提供」；`quality-execution-model.md:14`「CLI 提供委派上下文」
- 问题：同一「委派背景」概念在英文大写、小写与中文「上下文」「委派上下文」之间切换，`Context` 同时作字段名与概念名。
- 待决：统一为 `Context`（概念）与 `context`（字段/命令）的区分规则；中文译名是否采用「上下文」。

#### G-35 Presentation Mode / mode 与 Full Model / model 的大小写

- 现有写法：`Presentation Mode`（定义句）与 `mode`（场景句）；`Full Model`（title 与 View Selection 名）与 `full-model`（identity 前缀）；`model`（小写，指 LikeC4 自身模型）与 `Model`（指息壤模型实例）（4条/2分片）
- 代表证据：`full-model-view.md:7`「Model Selection 与 Presentation Mode 的编排语义」；`full-model-view.md:32`「Model Selection 与 mode 重建 projection」；`full-model-view.md:74`「Full Model SHALL 作为 View Selection 与任意 Model Selection 值组合」；`xirang-projection-service.md:14`「降为原生 LikeC4 model 内容」
- 问题：同一概念在同一文件内首字母大小写不一；小写 `model` 与大写 `Model` 指代不同对象，且有时未标明。
- 待决：统一 Presentation Mode 与 mode 的称呼；区分 LikeC4 model 与息壤 Model 的写法并定义边界。

#### G-36 Finding / 发现 / BLOCKER 与 阻塞

- 现有写法：`Finding`（标题）、`finding`（正文）、`发现`（中文同义）、`BLOCKER` / `HIGH` 与「阻塞」（2条/1分片）
- 代表证据：`project-build-role.md:52`「- **Subagent 返回阻塞 Finding**」；`project-build-role.md:54`「semantic review 返回 BLOCKER 或 HIGH」；`optimizer-smells.md:16`「不要求固定分类或生成 finding」；`optimizer-protocol.md:46`「突出影响后续判断的发现」
- 问题：同一结果概念在标题写「阻塞 Finding」、正文写 BLOCKER/HIGH、小写 finding 与「发现」并用，严重度词与 finding 的关系未定义。
- 待决：统一 finding 的称呼（英文或中文）；明确 BLOCKER/HIGH 是 finding 的严重度分级还是独立术语。

#### G-37 Promotion 与 提升

- 现有写法：`Promotion`（句首与小节名，约 16 次）；`提升`（如「原子提升为 Semantic Model」，约 9 次）；`promotion`（小写句中）；`Promotion 成功`（标题）（2条/2分片）
- 代表证据：`semantic-model-build.md:98`「Promotion SHALL 仅接受用户确认的 Candidate 精确版本」；`semantic-model-build.md:107`「CLI SHALL 将 Candidate 原子提升为 Semantic Model」；`semantic-model-build.md:103`「CLI 拒绝 promotion」；`candidate-commands.md:122`「#### Acceptance Case: Promotion 成功」
- 问题：同一动作在同一文件内 Promotion 与「提升」并用，大小写也不一。
- 待决：统一为 Promotion（英文）或「提升」（中文）；或定义二者为同义并只用其一。

#### G-38 Design Summary 的称呼

- 现有写法：`Design Summary`（完整写法）；`Summary`（裸词）；`summary`（小写，约 3 处）；`总结关口` / `总结流程` / `摘要`（2条/2分片）
- 代表证据：`explore-brainstorming.md:168`「summary SHALL 使用 stable canonical terminology」；`explore-brainstorming.md:174`「summary 完成」；`explore-role.md:19`「交付有效 Summary 与可用来源身份」；`propose-workflow.md:62`「优先复用 conversation 中已确认的 `Design Summary`」
- 问题：同一对象在不同文件和同一文件内以完整名、裸词、小写、中文摘要等混用；反引号格式亦不一（`propose-workflow.md:68` 为裸写）。
- 待决：统一为 `Design Summary` 完整名；是否允许 Summary 单独使用。

#### G-39 Record / record / 记录

- 现有写法：`Record`（句首或概念，如 `Record lifecycle`）；`record`（句中小写，作命令或对象）；`记录`（中文，如「旧版活动质量记录」）；`确认记录`（deterministic-operations.md:290）（2条/2分片）
- 代表证据：`archive-role.md:20`「与移动的 Record」；`archive-role.md:66`「旧版活动质量记录无法解析」；`deterministic-operations.md:213`「Record lifecycle SHALL 仅操作 canonical `.xirang/records/`」；`deterministic-operations.md:290`「record SHALL 通过文件名称管理非空确认记录」
- 问题：同一对象在同一文件内以英文 Record、小写 record、中文「记录」混用，且 `record` 也用作 CLI 子命令名。
- 待决：统一 Record 为概念名（英文）或中文；区分 CLI 子命令 `record` 与对象 Record。

#### G-40 digest 的大小写与写法（review digest / reviewDigest）

- 现有写法：`review digest`（正文空格分词）；`reviewDigest`（代码/CLI 标识）；`digest`（小写，正文）；`Digest`（小节标题）；`supplied digest`（英文句）（2条/2分片）
- 代表证据：`candidate.md:7`「经 CLI 只读确定性校验给出 review digest」；`candidate-commands.md:7`「确定性只读校验并生成 reviewDigest」；`project-build-role.md:34`「- **用户确认当前 Digest**」；`project-build-role.md:94`「已知修改或 digest 不同」
- 问题：同一制品在正文、代码标识和小节标题中写法不同，且没有约定何时用哪种。
- 待决：规定正文用 review digest、代码标识用 reviewDigest 的边界；小节标题是否统一首字母大写。

#### G-41 其它 / 其他 用字

- 现有写法：`其它`（4 处）；`其他`（3 处）；同一文件内两者并存（cli.md）（2条/2分片）
- 代表证据：`cli.md:77`「与其它文件内容继续包含在完整模型文件文本中」；`cli.md:109`「其它 Declaration 字段及其它实体的编辑」；`cli.md:158`「显式路径指向其他目录时」；`internal-agents.md:16`「或其他阶段的 hook 内容」
- 问题：同一虚词在同一文件（cli.md）内「它」「他」并用，无统一用字。
- 待决：统一为「其他」或「其它」之一。

#### G-42 无实施目标 的写法

- 现有写法：「明确无目标」与「明确无实施目标」（1条/1分片，需两文件对照）
- 代表证据：`change-formation.md:30`「没有实施目标时明确无目标」；`change-plan.md:22`「或明确无实施目标」
- 问题：同一判定在两文件中写法不同，「无目标」是否指「无实施目标」未说明。
- 待决：统一为「无实施目标」或「无目标」。

#### G-43 私有副本 与 私有源副本、告警 与 报告警告

- 现有写法：「私有副本」（change-archive.md:48）；「私有源副本」（change-archive.md:96）；「告警」与「报告警告」对应同一行为（1条/1分片）
- 代表证据：`change-archive.md:48`「私有副本或写锁清理失败只告警」；`change-archive.md:96`「私有源副本或 Record 写锁清理失败只报告警告」
- 问题：同一对象在同一文件的两处一有「源」一无；两种警告说法对应同一行为。
- 待决：统一对象名与警告用语。

#### G-44 中英之间空格与句末标点

- 现有写法：`以Artifact Workflow Commands` 中英相连无空格；`extensions.md:7` 定义句末缺「。」（同类文件有）（2条/2分片）
- 代表证据：`artifact-workflow-commands.md:34`「以Artifact Workflow Commands 的实际输入与结果判定」；`extensions.md:7`「…reassessment、optReassessment）」（行末无「。」）
- 问题：排版细节不统一，与其他文件写法不一致。
- 待决：是否在规范中规定中英间距与句末标点（属排版规范，由人决定是否纳入用词规范）。

#### G-45 边（edge）的中英写法

- 现有写法：`edge` / `edges`（Graphviz 语境）；`约束边`、`丢边`（中文）；`invisible edges`；`edge 数`（9 处以上）（1条/1分片）
- 代表证据：`full-model-layout-selection.md:23`「输出 edge 数不少于输入，每条输出 edge 至少有两个路径点」；`full-model-layout-selection.md:42`「输出中不包含 invisible 约束边」；`full-model-layout-selection.md:51`「Graphviz routing 告警、丢边」
- 问题：同一段落内 edge 与「边」交替，`invisible` 与「约束边」的对应未定义。
- 待决：统一为英文 edge 或中文「边」；或定义中英对照。

#### G-46 Hook / hook 的大小写

- 现有写法：`Hook`（正文句中大写）；`hook`（小写，标题中亦有）（1条/1分片）
- 代表证据：`agent-prompt-guidance.md:18`「相应作用点的 Hook 或它们引用的指导」；`agent-workbench-projection.md:82`「#### Acceptance Case: 跨平台 hook 读取指令」
- 问题：同一概念在同一分片内首字母大小写不一，标题中为小写。
- 待决：统一为 `Hook`（概念名）或 `hook`（代码/标题）。

#### G-47 平台名称的写法与枚举顺序

- 现有写法：`Windows、macOS、Linux`（Windows 居首）；`macOS、Linux、Windows`（Windows 居末）；`Windows 与 POSIX`；`POSIX` / `Unix`（同指类 Unix 平台）（2条/1分片）
- 代表证据：`agent-exchange.md:40`「在 Windows、macOS、Linux 上核实同一原始根」；`agent-exchange.md:54`「POSIX 上用 `/repo`、`/work/impl` 和 `/work/review` 得到相同结果」；`agent-prompt-guidance.md:66`「项目只声明 macOS、Linux、Windows」；`agent-workbench-projection.md:84`「Windows 与 POSIX 的工具目录分隔符不同」
- 问题：同一平台集合的枚举顺序、并列词（「、」与「与」）及类别名（POSIX / Unix）不统一。
- 待决：统一平台枚举顺序与类别名；是否定义 POSIX 的含义。

#### G-48 设计维度清单的写法

- 现有写法：`architecture、core components、data flow、technology stack、testing strategy 与 risks/trade-offs`；`架构方案、核心组件、数据流、技术栈、测试策略、风险和权衡`；`architecture、components、data flow、technology、testing 与 risks`（同组维度四种写法）（1条/1分片）
- 代表证据：`explore-brainstorming.md:99`「architecture、core components、data flow、technology stack、testing strategy 与 risks/trade-offs」；`explore-brainstorming.md:104`「架构方案、核心组件、数据流、技术栈、测试策略、风险和权衡」；`explore-brainstorming.md:182`「architecture、components、data flow、technology、testing 与 risks」
- 问题：同一组设计维度在同一文件内以不同长短、中英组合书写。
- 待决：确定唯一的维度清单名称及其中英写法。

#### G-49 ponytail ladder 的拼写

- 现有写法：`ponytail ladder`（有空格，1 处）；`ponytailladder`（无空格，3 处）（1条/1分片）
- 代表证据：`explore-brainstorming.md:84`「ponytail ladder 判断某方案存在不必要的抽象」；`explore-brainstorming.md:85`「用一行指出 ponytailladder 建议」
- 问题：同一名称在同一文件内有无空格并存。
- 待决：统一拼写。

#### G-50 Containment / Kind pair 的首字母大小写

- 现有写法：`Containment`（标题）与 `containment`（正文）；`Kind pair constraint`（句首）与 `kind pair`（句中）；`parent kind` / `child kind`（小写）（3条/3分片）
- 代表证据：`hierarchical-elements.md:36`「### Section: Containment 表达抽象精化」与 `:40`「SHALL 通过 containment validation」；`metamodel.md:65`「未声明的 Kind pair constraint 不构成隐式禁止」；`relationship-semantics.md:7`「containment 派生语义不作为持久化 edges」
- 问题：同一术语在标题、句首与句中大小写不一。
- 待决：统一首字母大写规则（概念名大写、代码标识小写）。

#### G-51 占位符写法（`<change-name>` / `<name>` / `"<name>"`）

- 现有写法：`<change-name>`（branch-isolation.md:14、:18）；`<name>`（:20）；`"<name>"`（:22，带双引号）（1条/1分片，同文件并存）
- 代表证据：`branch-isolation.md:14`「`refs/heads/<change-name>`」；`branch-isolation.md:20`「`.xirang/changes/<name>/`」；`branch-isolation.md:22`「`xirang quality baseline "<name>"`」
- 问题：同指 Change 名的占位符在同一文件中名称与是否加引号不同。
- 待决：统一占位符名称与引号规则。

#### G-52 [单点合并] 实施检出 / checkout / worktree / Extensions 等单点名称

- 现有写法：`实施检出`（quality-cli-gate.md 多处）；`实施 checkout`；`linked worktree`；`工作区`（realization.md:81）；`扩展知识`（中文）；`Extensions`（标题与正文）；`extensions`（代码键）（2条/1分片）
- 代表证据：`quality-cli-gate.md:30`「当当前 checkout 是尚无 Change 隔离记录的 linked worktree 时」；`quality-cli-gate.md:34`「在记录的实施检出运行」；`realization.md:66`「### Section: Extensions 注入阶段知识」；`realization.md:7`「扩展知识与本地交接空间」
- 问题：同一对象（实施检出）在同一文件内以中文、英文 checkout、linked worktree 并用；Extensions 与「扩展知识」对应未说明。
- 待决：统一「实施检出」或英文术语；统一 Extensions 的中文译名。

#### G-53 [单点合并，待人拆分] 工作区 / skill / YAML / Contracts tab / 定位标识 等单点名称

- 现有写法：`workspace` / `工作区`（workspace-update.md 内「工作区」9 次、「workspace」7 次）；`.yml` / `.yaml` / `YAML` / `Yml`；`skill` / `skills` / `技能`；`Contracts tab` / `Contract tab` / `标签` / `selector`；`标识规则` / `定位标识` / `锚点` / `定位位置`
- 代表证据：`workspace-update.md:22`「update SHALL 要求 .xirang workspace」；`workspace-init.md:28`「有 .yml 时沿用，不另造 .yaml」；`xirang-contract-delivery.md:46`「显示 `Contracts` tab」；`xirang-contract-delivery.md:56`「不得覆盖用户随后选择的 Element、模型或锚点」
- 问题：同一对象在同一文件内以中英两种名称交替；扩展名与协议名（YAML）写法不一；`锚点` 与「标识」含义相近但未区分。
- 待决：分别为 workspace、skill、YAML 规定统一中文或英文名称；定义标题定位点的唯一称呼。

#### G-54 Change-derived 派生信息 的称呼

- 现有写法：`Change-derived Views`（首字母大写，169 行）；`Change-derived information`（英文）；`与 Change 相关的派生信息`（中文）（1条/1分片）
- 代表证据：`xirang-definition.md:169`「Change-derived Views」；`xirang-definition.md:321`「以 Views 呈现 Semantic Model 与 Change-derived information」；`xirang-definition.md:139`「与 Change 相关的派生信息」
- 问题：同一概念在同一文件内以 View 名、英文 information、中文「派生信息」三种形式出现。
- 待决：统一为英文名或中文名，并约定 Change-derived 与 derived 的关系。

#### G-55 角色 identity 的 `-role` 后缀与 metamodel 正文语言

- 现有写法：角色 identity 带 `-role`（apply-role、archive-role、project-build-role 等 6 个）；`optimizer`、`reviewer` 不带；`project.md` 正文为英文，同目录其他 metamodel 正文为中文（2条/1分片）
- 代表证据：`.xirang/model/relationships/responsible-for.yaml:2`「source: apply-role」；`.xirang/model/relationships/responsible-for.yaml:11`「source: optimizer」；`.xirang/model/metamodel/project.md:8`「The single Project Root of the Semantic Model.」；`.xirang/model/metamodel/element.md:7`「`element` 标识 Semantic Model 中承载规范性语义的普通 Element」
- 问题：角色标识符的后缀规则不一致；同目录 metamodel 文件正文语言不统一。
- 待决：统一角色 identity 是否带 `-role`；metamodel 正文语言统一为中文或英文。

#### G-56 [单点合并，待人拆分] 概要定义、浏览器服务、退出码、校验、改名、默认输出

- 现有写法：「规范表达 / 语义表达」（AGENTS.md:7 vs xirang-definition.md:89）；「解决方案与落实安排 / 决策与执行安排」（AGENTS.md:8 vs xirang-definition.md:191）；`浏览器服务` / `浏览服务`；`以 1 退出` / `exit code 1` / `退出 1`；`校验` / `检查` / `check`；`默认表格` / `文本`；`改名` / `标题修改`
- 代表证据：`AGENTS.md:7`「Semantic Model 是项目用户意图的完整结构化规范表达」；`xirang-definition.md:89`「Semantic Model 是项目用户意图的结构化语义表达」；`cli.md:52`「从 Windows 访问 WSL 浏览服务」；`completion-command.md:197`「以 exit code 1 退出」
- 问题：同一概念的概要定义在 AGENTS.md 与 definition 之间措辞不一；同一动作（退出、校验、检查）在同一文件内多种写法；`浏览服务` 与 Semantic Browser 的对应未说明。
- 待决：确定概要定义的标准措辞（以 AGENTS.md 或 xirang-definition.md 为准）；统一退出码、校验动词与服务名称。

#### G-57 层级名与正文的中英并用（定义树、标题）

- 现有写法：纯中文层级名（`语义对象`、`用户`、`工作区初始化与更新`）；纯英文层级名（`Participants`、`Agents`）；中英括注（`Realization（落实过程）`）（1条/1分片）
- 代表证据：`xirang-definition.md:8`「语义对象」（树根，无英文对应）；`xirang-definition.md:31`「Realization（落实过程）」；`xirang-definition.md:55`「用户」与 `:353`「### 3. 用户」
- 问题：同一层级的名称在树中与标题中中英交替，英文层级无中文对译，中文层级无英文名。
- 待决：统一层级名为中文、英文，或中英双名并定义对照表。

#### G-58 Participant(s) 与 Interaction Surface(s) 的单复数

- 现有写法：`Participant`（单数，指参与者）与 `Participants`（复数）；`Interaction Surfaces`（复数，定义层级）与 `Interaction Surface`（单数）；中文「参与者」（2条/2分片）
- 代表证据：`.xirang/model/metamodel/responsible-for.md:6`「从 Participant 或工作身份指向其承担职责的 Activity 或 Stage」；`participants.md:41`「Participants SHALL 通过 Interaction Surfaces 完成查询」；`participants.md:46`「通过 Interaction Surface 获取结果」
- 问题：同一句内单复数并用，同一文件内 Interaction Surfaces 复数与单数交替。
- 待决：统一单复数规则（概念名用复数还是单数）；「参与者」与 Participant 的译名对应。

#### G-59 规范对象 / 语义对象（Semantic Model 的称呼）

- 现有写法：「语义对象」（层级树根，`xirang-definition.md:8`）；「规范对象」（`xirang-contract.md:5` 标题「规范对象结构」）；`Semantic Model`（英文，标题与正文）（1条/1分片）
- 代表证据：`xirang-contract.md:5`「## 规范对象结构」；`xirang-definition.md:8`「语义对象」；`AGENTS.md:15`「参与者的职责」（同类中文概念词）
- 问题：标题「规范对象」未在本分片定义，实际展示的是 Semantic Model 结构；「语义对象」与「规范对象」二词的关系未说明。
- 待决：统一为「Semantic Model 结构」或保留「规范对象」并定义；定义 语义对象 与 Semantic Model 的对应。

#### G-60 证据 / evidence / 探索 / Explore 的中英对译

- 现有写法：`证据`（中文）与 `evidence`（英文，如 `字段级 evidence`）；`探索`（中文）与 `Explore`（同文件并存）；`match evidence`（英文）（1条/1分片）
- 代表证据：`arch-search.md:27`「保留各字段证据」；`arch-search.md:115`「字段级 evidence」；`arch-search.md:35`「可从获授权的项目证据继续探索」
- 问题：同一文件内同一概念中英对译不稳定，且「证据」与 evidence 混用于同一句的前后。
- 待决：统一为中文（证据）或英文（evidence）；约定中英对照表。

#### G-61 标题（Section 标题）与 title（frontmatter 字段）的一词多义

- 现有写法：中文「标题」与英文 `title`（同文件并存）；`<title>` 指 Section 标题（`element-contract.md:20`）；`title` 指 frontmatter 字段（`element-declaration.md:7`）（2条/2分片）
- 代表证据：`arch-search.md:14`「Element identity、title、definition、其单一 Contract 的 Section 标题」；`arch-search.md:120`「未命中稳定 identity、标题、定义或 Section 标题」；`element-contract.md:20`「跨模型全局寻址使用 `<element identity>#<title>`」；`element-declaration.md:7`「以 identity、kind、parent、title 和 definition 声明该 Element 是什么」
- 问题：同一词在 Section 标题与 frontmatter 字段两义，`<title>` 占位符语义依赖上下文。
- 待决：区分「Section 标题」与 `title` 字段的称呼；或在 `<title>` 占位符处显式写明含义。

#### G-62 基础标题 / 总览标题 / 容器标题（字号口径）

- 现有写法：`基础标题`（既作阈值基准 19.2px，又作节点名）；`总览标题`；`容器标题`（同段交替出现）（1条/1分片）
- 代表证据：`zoom-level-presentation.md:18`「当基础标题的屏幕字号小于 11px 时使用总览级」；`zoom-level-presentation.md:18`「总览标题 SHALL 以 14px 屏幕字号为目标」；`zoom-level-presentation.md:20`「以 19.2px 基础标题计算的总览级隐藏」
- 问题：「基础标题」同时作为阈值基准与节点名，含义未区分；与「总览标题」「容器标题」的关系未定义。
- 待决：区分阈值基准名与节点名；统一为字号口径的单一术语。

### H. 生硬翻译与口语化

直译词、口语化表达、冗余与重复。

#### H-1 口语化动作动词（吞掉 / 广播 / 先审 / 拦住 / 撤掉 等）

- 出现情况：主动搜索；吞掉、广播、先审、拦住、撤掉、撤下、挡住、冒充(, 2处)、借机、漏传、顺便/顺手(, 2处)、只反馈、抢/放过/强杀、擅定、手改、外层、去掉；共 14 条发现、12 个分片。
- 代表证据：`arch-plan-remove.md:22`「警告不吞掉可用计划」；`arch-query.md:92`「SHALL NOT 向 parent、children、refinement 或 related Elements 广播 Contract」；`agent-prompt-guidance.md:78`「静态测试拦住提示词的任意同义改写」；`optimization.md:60`「顺便重构另一套无关查询系统超出本次委托」
- 问题：口语或比喻式动词进入规范句，语义需读者推断；多数可由书面动词替代。
- 待决：逐词替换或保留并补充定义。候选替换（来自输入）：吞掉→不影响/不省略；广播→分发；先审→提前审查；拦住→拦截；撤掉→移除；挡住→占用；冒充→替代；顺便/顺手→超出授权范围地；只反馈→仅报告。

#### H-2 口语化形容词 / 名词（大段正文 / 半更新 / 脏 worktree / 红灯 等）

- 出现情况：大段正文、收益不足/微调、半更新、原件、双写/双读、脏 worktree、全展开、邻居/自然丢弃、防漏、换词、一人一次、双组分开、红灯/绿灯/门禁、一块/挂/改挂；共 14 条发现、9 个分片。
- 代表证据：`validation-commands.md:189`「#### Acceptance Case: 单项校验成功与大段正文」；`xirang-contract-delivery.md:36`「不展示半更新正文」；`git-adapter.md:24`「脏 worktree 与未合并分支由 Git 自身拒绝」；`references-home.md:71`「开发、预期的红灯及常规审查不预读」
- 问题：口语或行话词用于规范条文与验收标题，语体与其他书面表述不一致。
- 待决：逐词替换或保留。候选替换（来自输入）：大段正文→超长正文；半更新→部分更新的正文；脏 worktree→存在未提交修改的 worktree；红灯→预期失败；防漏→完整性测试；全展开→全量展开；双组分开→两组分别统计。

#### H-3 中英夹杂 / 未译英文术语（scaffolding、durable、shadowing、trim、pair 等）

- 出现情况：scaffolding、durable、history；onboarding；AGENTS stub；shadowing、schema、Node.js path API；trim、case-sensitive equality；geometry；pair、relations；descendants、Elements、active changes；edges；raw YAML；identities/policies/relationships；OK；共 12 条发现、8 个分片。
- 代表证据：`candidate.md:27`「**临时 scaffolding 不定义 durable 语义**」；`authoring-conventions.md:40`「normalization SHALL 为 trim 后 case-sensitive equality」；`artifact-graph.md:115`「项目目录与用户数据目录 SHALL NOT 参与查找、覆盖或 shadowing」；`relationship-semantics.md:49`「两条 relations SHALL 通过」
- 问题：英文术语未译或与中文并列，中文读者需查证；relation 与 relationship 在同类语境中混用。
- 待决：统一为中文译名（首次括注英文）或保留英文并在术语表定义。输入中的候选译法：scaffolding→临时脚手架；durable→持久；shadowing→遮蔽；trim 后 case-sensitive equality→去除首尾空白后区分大小写的完全相等；relations→Relationship（统一单复数写法待定）。

#### H-4 超长单句 / 多重并列（句式）

- 出现情况：约 8 条发现、6 个分片（E01、E03、E10、E16、E18、E21）；单句含 6–10 个并列条件（如 含六七个并列条件）；约 800 字的段落；破折号嵌套。
- 代表证据：`agent-exchange.md:24`（约 849 字符，一段内含 SHALL/必须/应/须等 6 处规范词）；`apply.md:56`「改进及共同效果已有可信依据、本次要求和适用规范均已落实……时，由主 Agent 判断实施完成」；`arch-plan-remove.md:22`（约 400 字，同段规定分析模式、JSON 结构、文本布局）；`skill-generation.md:71`「……——任何模式的归档、提升 Candidate——以及……——须先取得用户的明确同意」
- 问题：单句承载过多条件、例外与并列，逐条核对与审读成本高。
- 待决：拆为条目或分段。输入中的候选：按条件分列（前提、失败处理、恢复路径）；按 JSON 结构与文本布局分段。

#### H-5 检出（checkout 直译；工作树 / 工作区 / 工作副本 并用）

- 出现情况：「检出」在输入中称约 15 处；grep 核对：`.xirang/model/elements/` 与 `xirang-definition.md` 中含「检出」共 81 行（输入列出的为其中若干处）；句中作名词、动词、形容词用；与「工作树」「工作区」「linked worktree」「detached 检出」「实施检出」「受审检出」并用；共 6 条发现、6 个分片（D01、E02、E03、E05、E07、E13）。
- 代表证据：`xirang-definition.md:293`「主 Agent 在实际实施检出确定基线」；`apply-quality-integration.md:22`「在独立、干净、固定于受审提交的 detached 检出进行」；`apply-workflow.md:20`「在没有 Change 隔离记录的 linked worktree 中」；`change-archive.md:20`「在实际交付检出核实 Git 仓库」
- 问题：checkout 直译为「检出」，读者需 Git 语境才能理解；同一概念在「检出」「工作树」「工作区」间切换，英文术语首次出现时未注释。
- 待决：统一为一种写法，或区分“检出（动作）”与“工作树（位置）”并定义边界。输入中的候选：「工作副本」「受审副本」「签出」；若保留 Git 术语，需首次出现时注明。

#### H-6 同一规则多处重复表述（不同步复制）

- 出现情况：约 6 条发现、6 个分片（E02、E09、E11、E15、E16、E19）：完成判定的 6–7 条条件在 3 个文件中各自改写；回执规则在同一文件两处几乎逐字重复；explore 系三文件同一段规则各写一遍；整段与整句重复；证据判断与旧约束检查两段近乎重复；整体评价的判断维度重复列举。
- 代表证据：`agent.md:121`「各项改进及共同效果有可信依据、约定的实施要求和适用模型承诺已满足……时，方可判断实施完成」；`design-record.md:16`「写入后只报告本次写入的内容要点与决策状态变化」；`explore.md:45`「Agent SHALL 区分用户意图、实现方案与技术事实」；`propose.md:14`「即使字面上没有冲突，只要有依据认为既有规则、约束或设计决定可能妨碍目标」
- 问题：同一规则多处手工复制且措辞略有出入，修改一处时易漏改其他处。
- 待决：每条规则保留一处为定义，其余引用；或保留复制但建立同步检查。输入中的候选：去重后以引用替代。

#### H-7 复合修饰语直译（英文直译的复合词）

- 出现情况：「一体编写」；「逐文件类指导」；「生成面」「具名」；「结果确定」；「证据化影响」；「竞争事件序列」；「非复制改写」；「分流」；共 9 条、5 个分片（E05、E12、E13、E14、E22）。
- 代表证据：`git-adapter.md:31`「逐文件类指导须列出全部合入的实现文件」；`tool-invocation-references.md:20`「使用所在工具发现的位置或生成面明确给出的路径」；`optimization.md:58`「以当前 Change 目标和证据化影响为界」；`post-propose-validation.md:22`「用适用的边界或竞争事件序列检验完整机制」
- 问题：由英文直译或堆叠修饰语构成，读者需反推含义。
- 待决：逐词替换。输入中的候选：逐文件类指导→按文件列出的指导；生成面→生成产物；具名→名为…的；结果确定→输出确定；证据化影响→有证据支持的影响；竞争事件序列→竞态事件序列；非复制改写→改写而非照搬；分流→归属与取舍。

#### H-8 词语重复（使使用 / 中性和中性 / 完整…完整 / 是是否 等）

- 出现情况：「使使用」、「中性和中性调用方式」、「完整…完整」、「是是否」、「持久化」「明确」「完整」叠用、「负责…负责」；共 6 条、5 个分片。
- 代表证据：`agent-workbench-projection.md:46`「公共入口 SHALL 使使用 CLI 的 Agent 能按需取得同一份命令使用指导」；`agent-workbench-projection.md:102`「分别得到 `/`、`/skill:`、`$`、中性和中性调用方式」；`xirang-contract.md:196`「划分依据是是否存在权威顺序」；`propose-workflow.md:58`「change directory 与完整计划 SHALL 完整创建」
- 问题：明显的字词重复，疑为笔误或修辞堆叠，影响规范的精确性。
- 待决：删除重复字词。输入中的候选：使使用→使；中性和中性→中性；是是否→是否；完整…完整→一并（或删去一处）。「中性调用方式」未定义，另待决是否补充定义。

#### H-9 口语化句式 / 定义语（要改成什么样 / 那属于 / 一次一问 / 叫停 等）

- 出现情况：约 6 条、5 个分片（D01、E06、E12、E16、E20）：「挺好的描述」草稿语、「一次一问」、「要改成什么样」「为什么值得在此范围做」、「那属于」、「叫停」「索要」「授予权力」「查缺补漏」、「标题换写」「控制交接」「复写」。
- 代表证据：`xirang-definition.md:84`「还有一个挺好的描述：   Xirang 是面向 Agent 软件开发的人类意图编程框架」；`change-plan.md:7`「要改成什么样」；`full-model-view.md:7`「那属于 Semantic Browser 的职责」；`propose.md:39`「用户可随时叫停」
- 问题：对话式或口语化句式出现在定义与规范语句中，与书面规范语体不一致；另含草稿痕迹（句前多个空格）。
- 待决：替换为书面句式。输入中的候选：要改成什么样→应达到的状态；为什么值得在此范围做→在此范围内的必要性；那属于→该职责归；叫停→中止；索要→要求；一次一问→逐项提问；挺好的描述→删除或并入正文。

#### H-10 投影（projection 直译）

- 出现情况：「投影」「投影原文」「layouted projection」等；（3 处）、、、（4 处）、；共 5 条、5 个分片。
- 代表证据：`xirang-definition.md:74`「Agent 工作面投影与同步」；`neovim.md:27`「临时投影不直接覆盖 Delta 源文件」；`neovim.md:31`「Neovim SHALL 自动重新取得审阅投影」；`cli.md:109`「不得将模型投影原文直接覆盖 Delta 文件」
- 问题：同一译词在同一文件内既指 CLI 返回的派生数据，又指临时内容或呈现结果，读者需依赖上下文推断。
- 待决：统一译名并定义边界，或保留 projection 并首次注明。输入中的候选：生成 / 渲染 / 审阅视图（待定）。

#### H-11 静默 / 回执 / 播报（成功时的输出表述）

- 出现情况：「静默」「成功静默」(, 2 处；)、「无意义成功回执」、「回执」、「播报计数」「播报」「机械计数」(, ，同文件 3 处)；共 6 条、4 个分片（E09、E10、E24、E25）。
- 代表证据：`deterministic-operations.md:181`「成功且无问题、未请求预览时静默」；`workspace-update.md:32`「默认无必要结果及诊断的成功静默」；`workspace-init.md:22`「不在无必要结果的回执中重复整套 onboarding」；`design-record.md:18`「也不播报“共 19 条”等机械计数」
- 问题：同一“成功时不输出”的要求用了「静默」「成功静默」「无意义成功回执」「播报」等多种说法；「播报」「回执」为口语或直译。
- 待决：统一为一种表述（如“成功时不输出”）。输入中的候选：静默→不输出；成功静默→成功时不输出；回执→输出/反馈；播报→向用户展示；机械计数→数量统计。

#### H-12 导入（import 直译）

- 出现情况：「导入」指采纳委派产出或 Exchange 交接：（2 处）、、（「导入」与「导出」并用）；「导入协议」；共 4 条、4 个分片。
- 代表证据：`xirang-definition.md:299`「主 Agent 逐份导入交付，查证整轮发现和同机制影响」；`apply.md:82`「核对每份交付与受托范围后分别导入」；`reviewer-protocol.md:20`「提交在导入时由 CLI 复核」；`reviewer.md:22`「由主 Agent 导入并决定处置」
- 问题：「导入」易被读作数据导入；E19 分片内「导出」未定义，「导入协议」仅出现一次。
- 待决：统一为「采纳」「接收」或保留并在首次出现时定义。输入中的候选：采纳；接收并核对；导出→生成。

#### H-13 失守（比喻：保证未被满足）

- 出现情况：「失守」（2 处）、（2 处）、（4 处）；「违约」「失守」；共 4 条、4 个分片。
- 代表证据：`recovery-protocol.md:16`「### Section: 修正后承诺再次失守」；`recovery-protocol.md:34`「第二个入口仍然失守，第一次修正的测试仍通过」；`apply.md:20`「追踪承诺如何兑现或失守」；`task-decomposition.md:30`「以能暴露行为失守的结果判断是否达成」
- 问题：比喻用法，在规范句中含义为“保证未被满足／再次违反”，与「偏差」「缺陷」「违约」等并用，语义不统一。
- 待决：替换为明确动词或补充定义。输入中的候选：保证再次不成立／再次违反／未得到满足；「违约」→「已证实的违反约束」。

#### H-14 基线 / 基准（baseline；空基线 / 运算基准 / 确定基线）

- 出现情况：「确定基线」、「基线」恢复时核对、「有效空基准」「空基准」、「有效的空实体集作为运算基准」；共 4 条、4 个分片。输入同时出现「基线」「基准」两词。
- 代表证据：`xirang-definition.md:293`「主 Agent 在实际实施检出确定基线」；`expected-command.md:18`「已初始化且无语义内容时使用有效空基准」；`expected-command.md:46`「### Acceptance Case: 空基准的首个 Change」；`semantic-delta.md:20`「首个 Change SHALL 以有效的空实体集作为运算基准」
- 问题：同一概念（起点模型或基准状态）在「基线」「基准」「运算基准」「空实体集」间切换，「有效空基准」为直译式复合词。
- 待决：统一为一个词，或区分“基线（已确定的状态）”与“基准（比较起点）”并定义边界。输入中的候选：空模型基线；起始模型。

#### H-15 工程与直译小词（管线 / raw / 原子 / 新鲜度 / 零退出 / 所见即所得）

- 出现情况：「管线」「raw YAML」、「原子」「新鲜度」「半成品」(，3 处)、「零退出」「非零退出」(，2 处)、「所见即所得」(，标题与正文)；共 4 条、4 个分片（E10、E15、E24、E25）。
- 代表证据：`project-config-loading.md:24`「合法值经共享管线归一化」；`xirang-projection-service.md:133`「Browser SHALL 原子接受完整的新快照」；`expected-command.md:64`「均以零退出」；`web.md:52`「### Section: 图片导出所见即所得」
- 问题：pipeline、atomic、freshness、exit code、WYSIWYG 等直译或俗语，读者需推断。
- 待决：替换。输入中的候选：管线→共享归一化流程；raw YAML→原始 YAML；原子→一次性；新鲜度→有效性；零退出→退出码为 0；所见即所得→图片导出与屏上呈现一致。

#### H-16 调和 / reconcile（reconciliation / 调和输入 / 显式 reconcile）

- 出现情况：「调和」「调和协议」「调和输入」；英文 reconcile、reconciliation；共 4 条、3 个分片（E03、E04、E21）。
- 代表证据：`snack-workflow.md:7`「实现先行的调和协议」；`artifact-workflow-commands.md:26`「Apply 根据具体缺口返回 Propose 调和输入」；`arch-plan-remove.md:59`「旧 element 的 relationship 或 descendants 未被显式 reconcile」；`arch-validate.md:85`「作为 reconciliation operation」
- 问题：中文「调和」为 reconcile 的直译，读者难以判断动作含义；「调和输入」所指不明；同一概念中英并存。
- 待决：统一为具体动词或中英首次对照。输入中的候选：调和→对齐、同步、使一致；调和输入→返回 Propose 所需的修正依据；显式 reconcile→显式对齐或显式处理。

#### H-17 视觉表现译名（反向辉光 / 缩放分级 / 主体淡化 / renderer 等）

- 出现情况：「反向辉光」「缩放分级」「差异操作颜色」、「原生」「renderer」(，4 条证据行)、「主体不透明度」「主体淡化」「反向缩放系数」、「趋向」「以……为准」；共 3 条、3 个分片（E13、E23、E25）。
- 代表证据：`nested-container-presentation.md:18`「粗体及反向辉光」；`visual-presentation.md:88`「不静默回退低质量 renderer」；`visual-presentation.md:77`「#### Acceptance Case: 使用原生 LikeC4 布局管线」；`xirang-diff-overlay.md:112`「`min(4, max(1, 0.667 / zoom))` 的反向缩放系数」
- 问题：视觉术语多为直译或无解释的拼接；「原生」实指官方 LikeC4/Graphviz 布局，「renderer」未译。
- 待决：替换为中文译名并首次注明。输入中的候选：renderer→渲染器；原生→官方布局；反向辉光→（待定义）；主体淡化→节点主体淡化；反向缩放系数→随缩放反向调整的系数；趋向→逐步接近。

#### H-18 宿主（host，直译）

- 出现情况：「宿主 Element」(, 2 处)、「宿主节点」「宿主」(, 3 处)、「被移除宿主」；共 3 条、3 个分片。
- 代表证据：`xirang-contract.md:93`「Requirement 的 identity 由宿主 Element 的 identity 与 `<name>` 共同确定」；`diff-overview-navigation.md:62`「一个宿主 Element 有两个 MODIFIED Sections」；`post-propose-validation.md:16`「识别需落实的 Section 或被移除宿主的覆盖缺口」
- 问题：host 直译，且契约中已有 parent 等概念，「宿主」为新词，前文未定义。
- 待决：替换或补充定义。输入中的候选：所属 Element / parent Element / 父 Element / 承载元素。

#### H-19 大点 / 组内（Section 的口语单位词）

- 出现情况：「大点」「同一大点的不同方面」「仅在关键验收案例大点内使用」(, 3 处)、「大点」、「顶层大点」「组内」；共 3 条、3 个分片。
- 代表证据：`acceptance-case.md:12`「### Section: 仅在关键验收案例大点内使用」；`mechanism-expression-authoring.md:37`「同一大点的不同方面」；`section.md:7`「它是 Contract 的顶层大点：组内以自由形式完整表达该机制」；`acceptance-case.md:14`「无案例时省略此区」
- 问题：「大点」为口语，与 Section 的术语不对应；「组内」与 reviewer-protocol 中“分组”的“组”同字异义；「此区」同为口语。
- 待决：替换为 Section 相关用语。输入中的候选：大点→Section／顶层单元；组内→Section 内；此区→此 Section。

#### H-20 漂移（drift 直译）

- 出现情况：「版本漂移」、「漂移」、「正文漂移」「即使没有正文漂移」(, 4 处)；共 3 条、3 个分片。
- 代表证据：`change.md:30`「用户要求版本漂移只告警、不阻断操作」；`cli.md:176`「流程中的阻塞项（blocked、漂移、待办）」；`workspace-update.md:28`「即使没有正文漂移」
- 问题：drift 直译为「漂移」，中文读者难以直接理解；与「不一致」「偏离」的语义边界不清。
- 待决：替换为普通用语。输入中的候选：版本偏离；不一致；正文与当前模板不一致。

#### H-21 送审 / 早审（审查的口语简称）

- 出现情况：「送审」、「早审」「早审尚未收回」、「早审所选实施目标」「整体送审」(，2 处)；共 3 条、3 个分片（D01、E12、E24）。
- 代表证据：`xirang-definition.md:293`「暂不可得的关键证据可带着明确缺口先送审」；`extension-mechanism.md:99`「目标都已勾选但早审尚未收回」；`workspace-commands.md:28`「核对早审所选实施目标存在」；`workspace-commands.md:60`「#### Acceptance Case: 提前审查与整体送审」
- 问题：口语简称与同文件中的完整术语（提前审查、提前局部 Review、整体 Review）并用；「收回」用于审查结果也不自然。
- 待决：统一为完整术语。输入中的候选：早审→提前审查；送审→提交审查；早审尚未收回→提前审查结果尚未返回。

#### H-22 记法（notation 直译；语义记法类别）

- 出现情况：「语义记法类别」、「记法」；指出 xirang-definition.md:99 亦用「语义记法」；共 3 条、3 个分片（E10、E15、E18）。
- 代表证据：`element-kind.md:7`「Element Kind 是 Metamodel 中声明用于表达 Hierarchical Elements 的语义记法类别」；`relationship-kind.md:7`「是 Metamodel 中声明用于表达 Elements 之间关系的语义记法类别」；`project.root.md:70`「直到记法、identities、policies、relationships、平台行为与 rollback path 通过 validation」
- 问题：notation 直译为「记法」，并与「类别」叠加，且同句保留英文词，译名与原词不对应；全库已有「语义记法」一词。
- 待决：统一译名。输入中的候选：语义记法类别→语义分类；记法→表示法（notation），或直接用英文。

#### H-23 制品 / 产物（artifact 直译；受管路径 / 设计制品）

- 出现情况：「制品」「按登记逐文件核对 skill 和角色制品」、「设计制品」、「制品格式错误」；另「发布完成」「补键」「中转」同条；共 3 条、3 个分片（E07、E20、E25）。
- 代表证据：`workspace-update.md:26`「按登记逐文件核对 skill 和角色制品」；`semantic-model.md:16`「须先请用户裁决，将结论按性质落实到相应语义或设计制品」；`cli.md:269`「制品格式错误均定位到实际来源和可用坐标」；`workspace-update.md:50`「不转换或中转」
- 问题：artifact 译为「制品」，与「文件」「产物」并用，读者需推断；「受管路径」为内部说法。
- 待决：统一为「文件」或「产物」。输入中的候选：制品→文件／设计产物；受管路径→受管理路径；补键→补充缺失字段；中转→转换或转交；发布完成→工具已就绪。

#### H-24 绑定 / 改绑（bind 直译）

- 出现情况：「绑定」、「改绑原编号」「不得臆造原交付或改绑原编号」、「独立 binding」(「调和 / reconcile」)；共 3 条、3 个分片。
- 代表证据：`optimizer-findings.md:25`「起点与结果提交由 CLI 从 Opt Context 和实施检出绑定到正式记录」；`optimization-execution.md:25`「不得臆造原交付或改绑原编号」；`optimizer-protocol.md:30` 中的“关联”（对照用，见 ）
- 问题：bind 直译为「绑定」「改绑」，同一文件中又用「关联」，动作含义不一致。
- 待决：统一为“关联”或“对应”。输入中的候选：绑定到正式记录→关联到正式记录；改绑原编号→改为其他编号。

#### H-25 同形多义词（同一写法指不同对象）

- 出现情况：「组」（分组 / Section 内 组内，）；「自主」（Section 中指作者可自定，与 reviewer 中指 Agent 自行决定，共 3 处）；「框架目标属性」「框架」（，与 Framework 概念并存）；「协作结构」（层级名 与 Participants 本身，，2 处）；共 4 条、2 个分片（E14、E19）。
- 代表证据：`section.md:26`「可自主命名时，标题 SHALL 以细节演进后仍适用的机制或规则体为名」；`reviewer.md:26`「可自主使用环境工具运行无外部副作用的检查」；`semantic-delta-entry.md:23`「完整的框架目标属性」；`participants.md:23`「Participants 的协作结构 SHALL 保留用户对意图与关键事项的授权权力」
- 问题：同一字词在不同文件或段落中指代不同对象或层级，读者易误解。
- 待决：区分用词并定义，或替换。输入中的候选：可自主命名时→作者可自行命名时；可自主使用→可自行决定是否使用；框架目标属性→声明属性（frontmatter 字段）；Participants 的协作结构→Participants 的协作结构（去掉修饰）或直接“Participants”。

#### H-26 载体（表示形式）

- 出现情况：「载体」「不受载体、结构或子标题形式限制」、「载体不受封闭枚举限制」、「组内允许混合载体」；共 3 条、2 个分片（E10、E13）。
- 代表证据：`element-contract.md:18`「Section 正文内部不受载体、结构或子标题形式限制」；`mechanism-expression-authoring.md:12`「### Section: 载体不受封闭枚举限制」；`mechanism-expression-authoring.md:37`「### Section: 组内允许混合载体」
- 问题：「载体」指表示形式，为非常规用词；与「形式」「表示」并存。
- 待决：替换。输入中的候选：表示形式；载体→表示形式（统一）。

#### H-27 标识与位置直译（点名 / 坐标 / 可靠位置）

- 出现情况：「点名」、「坐标」、「可用坐标」、「可靠位置」；共 3 条、2 个分片（E05、E07）。
- 代表证据：`cli.md:215`「状态、依赖与 hook 点名使用同一身份」；`cli.md:269`「制品格式错误均定位到实际来源和可用坐标」；`candidate-commands.md:38`「违反规范表示时报告来源、可靠位置、规则和期望表示」
- 问题：identifier、location 直译，「点名」易被读作“点名调用”，「可靠位置」搭配不通。
- 待决：替换。输入中的候选：点名→标识；坐标→位置；可靠位置→可定位的位置。

#### H-28 读法（对规范的解释 / 口语化）

- 出现情况：「读法」「合理读法」「多种……读法」「滚动 24 小时的读法」「读法和后果明确时」，共 4 处；与 两分片。
- 代表证据：`agent-prompt-guidance.md:20`「说明合理读法及其后果」；`agent-prompt-guidance.md:66`「若“可复现”有多种影响判断的读法，提出范围疑问」；`acceptance-case.md:44`「该结果排除滚动 24 小时的读法」；`propose-workflow.md:62`「读法和后果明确时就地请用户裁决」
- 问题：「读法」为口语，与「解释」「理解」「解读」并存，指同一概念的用词不统一。
- 待决：统一为“解释”或“理解方式”。输入中的候选：读法→解释。

#### H-29 收束 / 收成 / 结案（收尾用语）

- 出现情况：「收成」（，4 处）、「收束」「结束」「结案」（，同文件小节间不一致）；共 2 条、2 个分片（D01、E14）。
- 代表证据：`xirang-definition.md:247`「再通过 Propose 将雏形收成完整 Change」；`xirang-definition.md:275`「Propose 是 Intent-first Path 的收成阶段」；`optimization.md:72`「不能以放弃优化结案」
- 问题：consolidate 的直译式口语「收成」，与「收束」「结束」「结案」并用；「结案」偏行话，与同文件其他小节用语不一致。
- 待决：统一为一组收尾动词。输入中的候选：收成→定稿／形成；结案→结束。「收束」是否保留需人定。

#### H-30 实践求证（practice verification 直译）

- 出现情况：「实践求证」(，2 处；，1 处)；与「实验」「验证」并存；共 2 条、2 个分片（E10、E11）。
- 代表证据：`experimenter.md:7`「承载实验方法选择、实践求证与证据交付」；`experimenter.md:24`「是实践求证材料」；`explore-brainstorming.md:212`「不因用户尚未采纳方案而禁止实践求证」
- 问题：直译式书面语，与「实验」含义重叠。
- 待决：替换或保留。输入中的候选：实践求证→实证／验证／动手验证。

#### H-31 遗忘恢复 / 认知恢复 / 认知加载（上下文丢失后的理解）

- 出现情况：「遗忘恢复」「认知恢复」(，2 处)、「默认模型认知加载职责」；共 2 条、2 个分片。
- 代表证据：`arch-outline.md:7`「为 Agent 的整体语义认知与遗忘恢复投影全部 Element identities」；`arch-outline.md:14`「供导航与认知恢复」；`arch-snapshot.md:7`「不承担 Agent workflow 的默认模型认知加载职责」
- 问题：forgetting recovery、cognitive loading 直译，中文读者难以理解；「workflow」未译。
- 待决：替换为描述性短语。输入中的候选：遗忘恢复→上下文丢失后的重新理解；认知恢复→重建模型认知；认知加载职责→不作为 Agent 了解项目的默认入口。

#### H-32 端到端（end-to-end 直译）

- 出现情况：「端到端编排」、「端到端效果」「端到端结果」(，两种说法)；共 2 条、2 个分片。
- 代表证据：`agent.md:7`「是与用户交互、并端到端编排 Realization 的默认执行身份」；`agents.md:18`「主 Agent SHALL 对端到端编排负责」；`reviewer.md:20`「端到端效果」；`reviewer-protocol.md:35`「端到端结果能否解决原始问题」
- 问题：直译自 end-to-end，语义可接受但偏生硬；同一判断维度两处用语不同（效果／结果）。
- 待决：统一为一种说法。输入中的候选：统筹整个 Realization；端到端效果／端到端结果（二选一）。

#### H-33 canonical（规范的 / 标准的）

- 出现情况：「canonical result object」、「canonical 路径」；共 2 条、2 个分片。
- 代表证据：`arch-search.md:20`「命令 SHALL 从一个 canonical result object 投影 human-readable 与 `--json` 输出」；`instruction-loader.md:50`「已有输出只提供 canonical 路径」
- 问题：英文术语嵌入中文句，未解释；与「标准」「规范」等中文词混用可能。
- 待决：替换或首次注明。输入中的候选：标准路径／规范路径；规范结果对象。

#### H-34 闭包 / 选择闭包（closure 直译）

- 出现情况：「完整语义闭包」、「选择闭包」(，2 处)，并与「声明边界」「View 边界」并用；另「命令面」；共 2 条、2 个分片。
- 代表证据：`candidate-commands.md:24`「四分区的规范表示与完整语义闭包」；`web.md:138`「Browser 只显露该 View 选择闭包内且未被 `exclude` 剪除的 descendants」；`candidate-commands.md:7`「`xirang candidate` 命令面的生命周期行为」
- 问题：数学直译词，与同段的「边界」并存，读者难以判断是否同一概念。
- 待决：替换为边界用语。输入中的候选：语义闭合；该 View 边界内；命令面→命令界面。

#### H-35 分区 / 运算基准 / effective change（模型子目录与比较起点）

- 出现情况：「分区」（「分区警告」；「分区按实际变化使用」）；「无 effective change」（，semantic-delta.md:106 小标题）；共 2 条、2 个分片（E03、E19）。
- 代表证据：`arch-plan-remove.md:96`「且 Formal 有分区警告时非零退出」；`semantic-delta.md:22`「分区按实际变化使用，仅有关系或视图变化时不制造 Element 差量」；`semantic-delta.md:106`「- **Declared MODIFIED 无 effective change**」
- 问题：「分区」指四个模型子目录，但与 Partition 概念未定义，读者易误解；「无 effective change」为中英夹杂。
- 待决：替换为模型子目录或定义。输入中的候选：分区→模型子目录；无 effective change→无实际变化。

#### H-36 夹具（fixture 直译）

- 出现情况：「夹具通过」「夹具」(，1 处)、「夹具通过，站点暂不可用」；共 2 条、2 个分片。
- 代表证据：`review.md:81`「夹具通过不能替代真实结果」；`apply.md:114`「夹具通过，站点暂不可用」
- 问题：fixture 直译为「夹具」，非常规术语，读者理解成本高。
- 待决：替换。输入中的候选：测试样例／测试替身（待定）。

#### H-37 确未执行（“确”作副词修饰“未执行”）

- 出现情况：「确未执行时记录简短理由」、「记录确未执行的非空简短理由」、「确未执行的声明」「确未执行的简短原因」(，2 处)；共 2 条、2 个分片（E14、E17）。
- 代表证据：`optimization.md:46`「确未执行时记录简短理由」；`quality-cli-gate.md:50`「记录确未执行的非空简短理由」；`quality-writeback.md:24`「确未执行的声明不得覆盖已有 OPT 交付」
- 问题：副词「确」与「未执行」组合生硬，读者需推断是“确实”还是“确认”。
- 待决：替换。输入中的候选：未执行时／实际未执行的；确认未执行的。

#### H-38 进场 / 重新进场（re-entry 口语）

- 出现情况：「进场（含恢复）」、「重新进场」(，标题「进行中的依赖与重新进场」见 apply.md:116)；共 2 条、2 个分片（D01、E03）。
- 代表证据：`xirang-definition.md:387`「每次进场（含恢复）核对整个 Change 的语义就绪状态」；`apply.md:116`「#### Acceptance Case: 进行中的依赖与重新进场」
- 问题：口语化说法，读者需推断为“开始/恢复工作”；同条另有「存续」「分区」等。
- 待决：替换。输入中的候选：每次开始（含恢复）时；重新进场→重新恢复。

#### H-39 机械（mechanical 直译）

- 出现情况：「机械关联」「机械要求」(，2 处)、「机械计数」；共 2 条、2 个分片（E09、E14）。
- 代表证据：`optimizer-findings.md:23`「### Section: 证据分工与机械关联」；`optimization.md:14`「单有修正提交不机械要求新的 full-change Review」；`design-record.md:18`「也不播报“共 19 条”等机械计数」
- 问题：“机械”直译 mechanical，字面易被读作“死板”，实指由 CLI 自动完成。
- 待决：替换。输入中的候选：机械关联→自动关联；机械要求→自动要求（或删去）；机械计数→数量统计。

#### H-40 提交指导 / 分项提交 / 分别提交（commit guide 与逐项提交）

- 出现情况：「提交说明遵循 `git.commitGuide`」「按需取得提交指导」；「分项提交」(，2 处)；「分别提交」(，1 处)；「独立克隆比对」同条；共 2 条、2 个分片（E04、E13）。
- 代表证据：`archive-role.md:22`「提交说明遵循 `git.commitGuide`」；`archive-role.md:44`「按需取得提交指导」；`optimization-execution.md:45`「Git SHALL 承载实现、分项提交与恢复历史」；`internal-agents.md:53`「验证后分别提交保留的改进」
- 问题：同一 commit guide 概念写作“提交说明”“提交指导”；“逐项单独提交”的动作写作“分项提交”“分别提交”。
- 待决：统一为一个词。输入中的候选：提交说明／提交指导（二选一）；分项提交→逐项提交。

#### H-41 口径 / 结果确定（统计与确定性用语）

- 出现情况：「口径」「未变化上下文」、「顶层口径」「子项」「结果确定」(，2 处)；共 2 条、2 个分片（E10、E13）。
- 代表证据：`diff-overview-navigation.md:22`「面板与首页卡片 SHALL 共享该口径，未变化上下文 SHALL 不计入」；`list-command.md:18`「结果确定」；`list-command.md:20`「Goals 沿用顶层口径，不把修正或子项加入分母」
- 问题：「口径」为统计行话；「未变化上下文」指向不明；「结果确定」为 deterministic 直译，「子项」未在本文件定义。
- 待决：替换或补充定义。输入中的候选：口径→统计规则；未变化上下文→未改动的节点；结果确定→输出确定。

#### H-42 可操作 / 可行动（actionable 直译）

- 出现情况：「可操作警告」「可操作诊断」「可操作错误」(、，共 3 处)；「可行动的诊断」；共 2 条、2 个分片（E15、E25）。
- 代表证据：`project-config-loading.md:86`「前三者给出可操作警告」；`project-tooling-configuration.md:32`「在默认模式交付必要结果与可行动的诊断」；`workspace-init.md:34`「SHALL 给出可操作诊断」；`workspace-init.md:56`「非法值有可操作错误」
- 问题：actionable 直译，两处用词不一（可操作 / 可行动），中文读者不易理解。
- 待决：统一译名。输入中的候选：带修正建议的警告／诊断；可执行修正的诊断；给出可据以修正的诊断。

#### H-43 合同 / 合约 / 契约（contract 译名）

- 出现情况：「合同」(，1 处)、「合约」(，2 处)；另 Element Contract 保留英文；「契约」见输入候选；共 2 条、2 个分片（E12、E19）。
- 代表证据：`framework-identity.md:7`「与无兼容层合同」；`framework-identity.md:70`「active Element Contracts SHALL 仅引用」；`reviewer-protocol.md:16`「### Section: Reviewer 输入合约」；`reviewer-protocol.md:30`「### Section: 结构化输出合约」
- 问题：中文「合同」「合约」偏商务用语，与 Element Contract 的软件契约含义不符；同一概念译名不统一。
- 待决：统一译名。输入中的候选：契约（与 Element Contract 统一）；输入约定；结构化输出约定。

#### H-44 物化（materialize 直译）

- 出现情况：「物化」(，4 处)、「唯一物化于项目根」；共 2 条、2 个分片（E12、E18）。
- 代表证据：`framework-identity.md:52`「并 MAY 按操作需要物化一个 active Candidate」；`framework-identity.md:60`「SHALL NOT 物化 active bootstrap 或 migration workspaces」；`references-home.md:20`「内置 reference SHALL 唯一物化于项目根」
- 问题：materialize 直译为「物化」，读者需推断为“生成／写入／落盘”。
- 待决：替换。输入中的候选：生成；创建；唯一写入项目根。

#### H-45 续跑 / 续做（中断后继续）

- 出现情况：「续做」「核实现场再继续」、「续跑」「调用自动恢复、续跑或回滚」；共 2 条、2 个分片（D01、E05）。
- 代表证据：`xirang-definition.md:311`「中断续做保留原委派、范围和起点，核实现场再继续」；`change-archive.md:46`「进程被强杀或断电后不维护（同句「调用自动恢复、续跑或回滚」）」
- 问题：口语词，与「恢复」「续行」「继续」并存；「现场」指当前工作区状态，为口语。
- 待决：替换。输入中的候选：续做→中断后继续；续跑→续行；现场→当前工作区状态。

#### H-46 遮蔽 / 归属（shadow 直译；ownership 译法）

- 出现情况：「遮蔽」、「shadowing」「覆盖或 shadowing」、「归属」(，2 处，与「来源」概念相关)；共 2 条、2 个分片（E04、E08）。
- 代表证据：`config-command.md:149`「内置隔离策略均不被遮蔽」；`config-command.md:149`「归属与值保持一致」；`artifact-graph.md:115`「项目目录与用户数据目录 SHALL NOT 参与查找、覆盖或 shadowing」
- 问题：shadow 直译为「遮蔽」，同段「归属」为 ownership 的非常规译法；与「覆盖」并用。
- 待决：统一。输入中的候选：遮蔽→覆盖；shadowing→覆盖或遮蔽；归属→来源。

#### H-47 测试行话（红灯 / 绿灯 / 存活性 / 变异思考实验）

- 出现情况：「预期的红灯」「偶发绿灯」「测试变绿」(，3 处)、「Summary 门禁」、「重构存活性检查」「变异思考实验」(，3 处)；共 2 条、2 个分片（E18、E22）。
- 代表证据：`references-home.md:71`「开发、预期的红灯及常规审查不预读」；`references-home.md:73`「单个调用方测试变绿不证明修对位置」；`tdd-checkpoints.md:52`「- **重构存活性检查**」；`tdd-checkpoints.md:67`「- **变异思考实验失败则重写**」
- 问题：TDD／流水线行话直接进入规范正文，读者需先了解术语来源。
- 待决：替换或首次注明。输入中的候选：红灯→预期失败；变绿→测试通过；存活性检查→重构后保持有效的测试检查；变异思考实验→变异测试；门禁→放行条件。

#### H-48 直译动词搭配（编成承诺 / 降为 pending / 据确认宣称 等）

- 出现情况：「编成承诺」「持续有效的规范场景原样或等价具体地写成」、「不得先降为 pending 再自行改写」「放回活动记录」(，2 处)、「不据确认宣称可行」；共 2 条、2 个分片（E09、E14）。
- 代表证据：`design-record.md:65`「消费者 SHALL 只把适用且已采纳的规范要求编成承诺」；`design-record.md:14`「不得先降为 pending 再自行改写」；`confirmed-design-record.md:79`「不解绑或放回活动记录」；`post-propose-validation.md:26`「不据确认宣称可行」
- 问题：动词与宾语搭配为直译或生造，读者需反复推断；「降为」「放回」含义不明。
- 待决：替换。输入中的候选：编成承诺→转写为可检验的要求；降为 pending→改回 pending；放回活动记录→恢复为活动记录；重判→重新判定；据确认宣称可行→不以用户确认为依据宣称可行。

#### H-49 测试与验证直译搭配（脱敏识别 / 隔离重复 / 只因……失败 / 推定）

- 出现情况：「脱敏识别刻意取与响应头相同值的 Cookie」、「测试可隔离重复」、「只因一个原因失败」、「不推定必须逐项验证」；共 3 条、1 个分片（E01，agent-prompt-guidance.md）。
- 代表证据：`agent-prompt-guidance.md:74`「Contract 明确要求脱敏识别刻意取与响应头相同值的 Cookie」；`agent-prompt-guidance.md:32`「测试可隔离重复，不依赖执行顺序或外部可变来源」；`agent-prompt-guidance.md:32`「只因一个原因失败，一个测试可覆盖共享同一行为与失败原因的多个 Acceptance Case」；`agent-prompt-guidance.md:66`「不推定必须逐项验证」
- 问题：搭配非常规，「刻意取」无宾语，「隔离重复」「只因一个原因失败」需两次阅读才能理解；「推定」为法律／逻辑用语。
- 待决：替换为通顺表述。输入中的候选：测试彼此独立、可重复运行；仅因同一原因失败；识别并脱敏与响应头值相同的刻意输入 Cookie；不要求逐项验证。

#### H-50 投递 / 消歧 / 本端 / fragment（Contract Delivery 的直译与行话）

- 出现情况：「Contract 投递」「投递」(，2 处)、「本端」、「对重复标题消歧」「仅 fragment 引用」(，2 处)；共 3 条、1 个分片（E25）。
- 代表证据：`xirang-contract-delivery.md:7`「Xirang Contract Delivery 是 Web 对 LikeC4 的 Contract 投递改造」；`xirang-contract-delivery.md:207`「读取仅发生在本端 manifest 构建阶段对受管单元目录」；`xirang-contract-delivery.md:56`「并对重复标题消歧」；`xirang-contract-delivery.md:263`「仅 fragment 引用 SHALL 定位当前正文中相应标题」
- 问题：delivery 直译为「投递」（中文多指快递）；「本端」为 local side 直译；「消歧」「fragment」为未解释的术语。
- 待决：替换。输入中的候选：投递→交付／提供；本端→服务端或本地；消歧→区分重复标题；仅 fragment 引用→只含 `#` 锚点的引用。

#### H-51 枚举 / 值域（closed enumeration、显式枚举）

- 出现情况：「封闭枚举」(，2 处)、「显式枚举」「值域」；共 2 条、1 个分片（E13）。
- 代表证据：`mechanism-expression-authoring.md:7`「载体不受封闭枚举限制」；`metamodel.md:32`「其值域由 Xirang 与 LikeC4 适配所使用的显式枚举定义并由校验器约束」
- 问题：closed enumeration 直译，“值域”与“显式枚举”叠用，读者需额外理解 LikeC4 适配层。
- 待决：替换。输入中的候选：载体不限于固定列表；允许取值。

#### H-52 围栏 / 回读 / 载体（Markdown 与写入的直译）

- 出现情况：「围栏」、「回读」、「载体」；共 2 条、1 个分片（E10）。注：「载体」另见第 26 条「载体（表示形式）」。
- 代表证据：`element-contract.md:20`「注释、围栏等字面示例不产生结构」；`element-contract.md:20`「写入后回读的结构与预览一致」；`element-contract.md:18`「Section 正文内部不受载体、结构或子标题形式限制」
- 问题：「围栏」为 fenced code block 直译，非通行术语；「回读」为 read-back 直译，口语化。
- 待决：替换。输入中的候选：围栏→代码块；回读→写入后读回；载体→表示形式。

#### H-53 修改语（operation 关键字的直译）

- 出现情况：「修改语」「以修改语分节表达」「为其下所有 Requirement 提供修改语」、「语法因式分解」；共 2 条、1 个分片（D02）。
- 代表证据：`xirang-contract.md:160`「正文中的 Requirement Entry 以修改语分节表达，`## ADDED Requirements`、`## MODIFIED Requirements`、`## REMOVED Requirements` 分节头为其下所有 Requirement 提供修改语」；`xirang-contract.md:160`「它与 `operation` 字段是同一 Entry 概念在两种介质下的语法因式分解」
- 问题：「修改语」为对 operation 关键字的直译；「语法因式分解」为数学比喻，含义需推断。
- 待决：替换。输入中的候选：操作关键字；变更标记；同一概念在 frontmatter 与正文中的两种写法。

#### H-54 通则 / 一般规则（同一概念两叫法）

- 出现情况：「通则」(，acceptance-case.md:44)、「一般规则」(，acceptance-case.md:7)；共 1 条发现、1 个分片（同条内两处用词）。
- 代表证据：`acceptance-case.md:44`「已确认按自然日领取，通则仅写“每位用户每天最多领取一次奖励”」；`acceptance-case.md:7`「它与一般规则共同界定合格行为」
- 问题：同一概念（适用于全部案例的一般性规则）在同一文件两处用两个名称，且「通则」偏口语。
- 待决：统一为一个名称。输入中的候选：统一为「一般规则」。

#### H-55 成文 / 落定 / 读取仪式（比喻与书面口语）

- 出现情况：「读取仪式」(explore-role.md:35)、「进入 Propose 成文」(explore-role.md:25)、「普通成文细节」(explore.md:80)、「并落定」(explore.md:120)；共 4 处、1 个分片（E11）。
- 代表证据：`explore-role.md:35`「不得将普通讨论或每次局部记录更新变成完整读取仪式」；`explore-role.md:25`「设计稳定后进入 Propose 成文」；`explore.md:80`「不把待裁决问题当作普通成文细节」；`explore.md:120`「并落定已持久化记录、用户明确豁免或无 normative 内容声明之一」
- 问题：「仪式」为比喻，「成文」「落定」为口语化书面词，含义需读者补全。
- 待决：替换。输入中的候选：读取仪式→完整读取流程；成文→形成文本或定稿；落定→确定或完成。

#### H-56 文言定语「之」与「附加要求」

- 出现情况：「由……之决策」「内置指导之外的附加要求」(，证据行共 3 处)；共 1 条、1 个分片（E15）。
- 代表证据：`project.root.md:22`「由用户保留意图确认和无法由语义与项目证据确定之决策的授权权力」；`project-config-loading.md:42`「hooks 内容是内置指导之外的附加要求」；`project-config-loading.md:62`「内置指导之外的附加要求」
- 问题：文言定语「之」在句中约 35 字，阅读负担重。
- 待决：替换。输入中的候选：无法由语义与项目证据确定的决策。

#### H-57 口语「重跑」（再次执行）

- 出现情况：「重跑 setup」「重跑」「混合刷新与重跑」「重跑只补齐」「重跑不会」（共 5 处）；共 1 条、1 个分片（E25）。
- 代表证据：`workspace-init.md:28`「不把重跑 setup 当隐式配置迁移」；`workspace-update.md:101`「混合刷新与重跑」；`workspace-update.md:111`「重跑不会因用户目录反复刷新」
- 问题：口语词，与其他规范语体不一致。
- 待决：替换。输入中的候选：再次执行。

#### H-58 程度修饰语（重大风险 / 较大不确定性 / 实质问题）

- 出现情况：「重大风险」「较大不确定性」、「实质问题」；共 1 条、1 个分片（E18）。
- 代表证据：`review.md:51`「默认对重大风险或仍有较大不确定性的改动独立复审」；`review.md:53`「复审中发现的实质问题」
- 问题：程度修饰语叠加，程度标准未界定，读者无法判定是否触发。
- 待决：删除修饰词或给出判据。输入中的候选：删除修饰词；给出判据。

#### H-59 套语「独立建模以……边界」

- 出现情况：「它独立建模以隔离投影机制与差异呈现、Contract 投递及浏览编排的边界」；共 1 条、1 个分片（E25）。
- 代表证据：`xirang-projection-service.md:7`「它独立建模以隔离投影机制与差异呈现、Contract 投递及浏览编排的边界」
- 问题：套语式句式，与范围排除说明重复。
- 待决：删除套语句式。输入中的候选：删去「它独立建模以……边界」句式。

#### H-60 生产（produce 直译）

- 出现情况：「生产与执行 Semantic Delta」；共 1 条、1 个分片（D01）。
- 代表证据：`xirang-definition.md:223`「帮助 Agent 生产与执行 Semantic Delta」
- 问题：produce 直译，与“执行”并列修饰 Delta 搭配不自然。
- 待决：替换。输入中的候选：编写与维护。

#### H-61 持久源（非标准缩写）

- 出现情况：「持久源」「持久源中一律以 identity 引用语义对象」「不进入持久源」「不得回写持久源」（共 3 处）；与英文 source module 并用；共 1 条、1 个分片（D02）。
- 代表证据：`xirang-contract.md:122`「持久源中一律以 identity 引用语义对象」；`xirang-contract.md:124`「FQN、语法位置与派生局部名不进入持久源」；`xirang-contract.md:132`「也不得回写持久源」
- 问题：「持久源」既非通行术语也未定义，与英文 source module 并用。
- 待决：补充定义或替换。输入中的候选：持久化存储；持久化的模型文件。

### I. 含糊、指代不清与中英夹杂

含义不明的用词、指代不清的主语、中文句中未译的英文词。

#### I-1 指代不清（其/该/两者/前三者/后者/这两项/部分/系统）

- 出现情况：「两者」「前三者」「后者」「这两项」「该模式」「其字节」「部分」「同样不同」等指代词，所指对象需回溯上文才能确定（11 条，10 个分片）。
- 代表证据：`cli.md:70`「该模式 SHALL 返回有效性」；`design-record.md:65`「结构对象按身份编入相应目标」；`global-config.md:24`「前三者给出可操作警告，propose 静默忽略」；`skill-generation.md:26`「两者共同忠实表达确认意图」
- 问题：代词或指代词的先行词不明，同一句内可有多个候选对象。
- 待决：逐处改写为显式名词（如「两者」→「Plan 与 Delta」，「前三者」→直接列 profile、workflows、delivery）；或在规范中约定代词使用边界。需人决定。

#### I-2 identity（英文）与身份/标识

- 出现情况：identity 直接入中文句，并与「身份」「标识」「view identity」「source identity」「无法解析的 identity」并存（8 条，8 个分片）。
- 代表证据：`xirang-definition.md:207`「由修改语、entity type 与 identity 构成」；`agent-exchange.md:24`「identity 文件随 Change 正常提交，不属于形成制品」；`arch-validate.md:76`「SHALL 返回包含 identity、field 与 source location 的 ERROR」；`full-model-layout-selection.md:33`「记录含 view identity 与原因的 warning」
- 问题：中文句内保留英文 identity，与中文写法并存；view identity、source identity 的 identity 语义未定义。
- 待决：统一为「身份」或「标识」，或保留 identity 作术语并定义。需人决定。

#### I-3 形成（动词与修饰语）

- 出现情况：「方案形成」「形成制品」「形成缺口」「形成过程」「形成 conversation-only Design Summary」「形成完整目标」「形成路径」（7 条，7 个分片）。
- 代表证据：`xirang-definition.md:84`「完成需求探索、方案形成、代码实现」；`cli.md:14`「分开报告形成缺口、任务进度和质量事实」；`post-propose-validation.md:18`「Apply 核实就绪，不重复形成过程」；`design-exploration.md:42`「形成 conversation-only Design Summary」
- 问题：「形成」既作动词（形成 Summary）又作修饰语（形成缺口、形成制品），所指阶段与产物未统一定义。
- 待决：按对象分别定名（如「Change 形成阶段」「形成产物」「形成缺口」），并在定义中界定。需人决定。

#### I-4 Decision（英文决策术语）

- 出现情况：Decision Record、Decision Gate、Decisions、nature 与 decision 等英文术语直接入中文句，与「决策」「决策分级」并存（7 条，6 个分片）。
- 代表证据：`propose-role.md:14`「可通过 CLI 维护Decision Record」；`project-build-role.md:39`「### Section: 编排 Modeling Decision Gate」；`apply.md:88`「按 common 的 Decisions 判断」；`deterministic-operations.md:290`「条目显式区分 nature 与 decision」
- 问题：同一概念有时指 Decision Record，有时指 common 的章节；中文与英文并存，「维护Decision」中英间缺少空格。
- 待决：统一为「决策」「决策记录」「决策门」，或保留英文并在术语表定义。需人决定。

#### I-5 能力（多义）

- 出现情况：「能力」指规格的职责描述、配置职责承担方、可发现功能、Agent 可做的动作、CLI 功能；「tools 能力」为英文复数与中文混用（6 条，6 个分片）。
- 代表证据：`capability-specification.md:8`「具有明确职责边界、处理机制、适用的边界与异常行为和可观察结果的能力规格」；`project-config-loading.md:14`「配置整体诊断、用户授权和实际执行由对应能力承担」；`project.root.md:30`「超出这些依据的能力作为建议交用户决定」；`workspace-commands.md:7`「是以 Change 实施基线和实际 Git 检出为依据的委派与改动查询能力」
- 问题：同一「能力」在不同语境指代不同层面，无统一定义。
- 待决：按语境替换为「职责」「功能」「行为」（候选，需人决定）；「tools 能力」统一为「工具能力」。

#### I-6 上下文 / context

- 出现情况：Context、context 与「上下文」「Clean Context」「自定义 context」「残余上下文」并存（6 条，5 个分片）。
- 代表证据：`agent-exchange.md:24`「受审 Change 与实施 Change 必须具有 Context 和 owner 中相同的 UUID」；`agent-workbench-projection.md:32`「配置使用核心、context 查询」；`semantic-model-build.md:228`「### Section: 缺少 Clean Context 时 Fail Closed」；`workspace-update.md:83`「只有 .yml 含自定义 context、hooks、方法与注释」
- 问题：Context 在定义层级中未出现，与「上下文」并存；大小写两种写法。
- 待决：候选替换「上下文」，首次出现时定义；或保留 Context 作术语。需人决定。

#### I-7 承诺 / 保证

- 出现情况：「承诺」指 Agent 保证、Change 计划约定、目标交付、业务要求等（5 条，5 个分片）；「保证」用于「保证性质」「其他保证」（同条内并列）。
- 代表证据：`agent.md:24`「本保证按上述可判别条件承诺 Agent 的判断依据」；`apply-role.md:20`「遵守计划中的约定与目标模型的全部适用承诺」；`post-propose-validation.md:31`「妨碍兑现承诺的问题」；`review.md:29`「其他保证按风险取证」
- 问题：同一「承诺」在保证、约定、要求三义间切换，「本保证…承诺」同句并用。
- 待决：区分「保证（guarantee）」与「约定 / 要求」并各自定义；或保留一词并在定义层级说明。需人决定。

#### I-8 common（裸词）

- 出现情况：作为裸英文词出现，输入中共约 30 次（5 条，5 个分片）。
- 代表证据：`agent.md:18`「按 common 的决策分级处理每个待决事项」；`propose-role.md:24`「再按 common 的 Decisions 请用户裁决」；`quality-orchestration.md:24`「受托子代理的等待 SHALL 由 common 的回合与授权规则承担」；`references-home.md:47`「common 承载配置使用核心」
- 问题：未定义 common 是文件、章节、阶段还是公共入口，且与「决策分级」「Decisions」并存。
- 待决：首次出现处写明全称与所指（如「共享基础指导（common）」），或统一为具体文件名。需人决定。

#### I-9 历史 / 本地资料 / 原件

- 出现情况：「历史原件」「本地历史」「history」「受管历史」「history evidence」等并存（5 条，5 个分片）。
- 代表证据：`xirang-definition.md:347`「交付或放弃成功后按正式归档名移动本次资料，保留历史原件」；`agent-exchange.md:20`「其内容包括本地历史均排除在 Git 跟踪之外」；`candidate-commands.md:147`「formal readers SHALL NOT 将 history 用作 runtime fallback semantic source」；`workspace-update.md:7`「处理固定工作流集合和受管历史」
- 问题：「资料」「原件」「历史」「意见」四者边界未界定，与产物用词重叠；同一概念中英并用。
- 待决：统一为一个中文词并定义对象范围（如「历史原件」「本地历史」各指什么）；或保留 history 作术语并定义。需人决定。

#### I-10 英文专名未在定义层级或本分片定义

- 出现情况：domain-map、Required Corrections、review digest、Record、Opt Context、Philosophy、project-root file、digest 等英文专名直接入中文句（5 条，5 个分片）。
- 代表证据：`xirang-definition.md:301`「适用目标与 Required Corrections 都已完成」；`extension-mechanism.md:42`「Philosophy 中不属于默认值的事项」；`references-home.md:41`「生成入口标明 project-root file」；`skill-generation.md:71`「Build 提升前的 digest 确认」
- 问题：这些英文名在定义层级与所在分片均未定义，读者无法判断其含义或所在文件。
- 待决：补充定义、改为中文名（如「必需修正」），或列入术语表。需人决定。

#### I-11 名实不符（功能、产物与对象名）

- 出现情况：「功能开关及输入过滤」「语义字段」「三元组」「opinion.json」「编译语义」「Workspace Commands」「demo」「边长（折线长度）」（8 条，4 个分片）。
- 代表证据：`global-config.md:7`「它独立承载平台配置目录、JSON 读取与保存、功能开关、默认合并及输入过滤」；`internal-subagent-generation.md:18`「可带 tools、disallowedTools、model、mode、metadata、referenceFiles 等语义字段」；`optimizer-findings.md:14`「在指定位置写入一份 `opinion.json`」；`project-build-role.md:16`「Project Build 需要编译语义」
- 问题：名称与所指内容不符：「语义字段」实为模板配置字段，「编译语义」标题所指是构建，「输入过滤」正文只描述忽略与保留。
- 待决：候选「模板字段」「构建语义」「忽略与保留规则」；`opinion.json` 等文件名是否改名需人决定。

#### I-12 名实不符（数值、操作、拼写）

- 出现情况：「必要后续凭据」「未显式开放网络接口」「泛化代码」「代码（错误码）」「选择错误」「isolaton」（6 条，4 个分片）。
- 代表证据：`cli.md:203`「真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留」；`cli.md:57`「**未显式开放网络接口**」；`cli.md:185`「不使用 `COMMAND_ERROR` 等泛化代码」；`config-command.md:117`「git.isolaton 与 hooks["unknown.before"] 同时存在」
- 问题：「凭据」实指后续调用所需标识；「网络接口」实指监听地址；「代码」指错误码；isolaton 为拼写错误（同文件其他处写 isolation）。
- 待决：候选「后续必需标识」「未显式指定监听地址」「错误码」「git.isolation」。需人决定。

#### I-13 projection / 投影

- 出现情况：projection 英文与「投影」「当前可见投影」「有效 projection」并存（5 条，4 个分片）。
- 代表证据：`diff-overview-navigation.md:34`「新 projection 未能呈现待定位节点」；`full-model-layout-selection.md:14`「Full Model runtime projections」；`xirang-projection-service.md:18`「生成当前可见投影」；`xirang-diff-overlay.md:14`「不计算 projection 的语义选择边界」
- 问题：同一对象中英两写；「有效 projection」的「有效」指与 fingerprint 一致，语义不清。
- 待决：统一为「投影」，并定义「有效」判据（候选「与当前 fingerprint 一致的投影」）。需人决定。

#### I-14 source / 源

- 出现情况：source 英文与「源」「源工作区」「源 .gitignore」「按 source 分块」并存（5 条，4 个分片）。
- 代表证据：`arch-snapshot.md:41`「每条 SHALL 保留 canonical `source`、`kind`、`target`」；`branch-isolation.md:27`「绑定 Record `r.md` 已被源 `.gitignore` 忽略」；`semantic-delta.md:113`「MUST NOT 依赖 source order 选择 operation」；`xirang-projection-service.md:171`「以 source identity、partition fingerprint 与 model fingerprint 区分」
- 问题：「源」单字省略「工作区」，与「源工作区」并存；source 在不同处指不同对象。
- 待决：候选「源工作区的 `.gitignore`」；source 译为「来源」或保留并定义。需人决定。

#### I-15 目标（多义）

- 出现情况：「目标」指 Contract 修订对象、目标状态、Expected Semantic Model、实施目标条目、目标提交等（4 条，4 个分片；同词在  等处亦多义）。
- 代表证据：`agent-prompt-guidance.md:20`「在目标修订前仍依据现行承诺评估已有实现及证据」；`instruction-loader.md:7`「也不承担目标语义创作」；`recovery-protocol.md:42`「主 Agent 给出修改目标为损坏时只报告不可读」；`web.md:82`「### Section: 呈现 Model 目标与差异」
- 问题：同一「目标」在不同句中所指不同，「修订」与「修改」对同一动作交替使用。
- 待决：按所指分别定名（如「承诺修订」「目标状态」「期望模型」「实施目标」）。需人决定。

#### I-16 两组（两组任务 / 两组进度 / 两组目标）

- 出现情况：「两组任务」「两组进度」「两组目标评价」指未命名的两类（分组目标与 Required Corrections）（4 条，4 个分片）。
- 代表证据：`xirang-definition.md:391`「核实适用制品、两组任务与审查事实并说明缺口」；`artifact-workflow-commands.md:24`「适用制品、依赖与 applyRequires、状态、两组进度和具体阻塞项」；`change-closure.md:18`「核对完整性、两组任务及子项」；`quality-aware-instructions.md:7`「两组任务进度和质量事实」
- 问题：「两组」未点明是哪两组，定义层级无对应名称；「任务」与「进度」在同一概念上交替。
- 待决：统一命名（候选「目标组」「修正组」），并在定义处给出；计数处统一写法（如「目标组完成 2、跳过 1」）。需人决定。

#### I-17 focus / 焦点

- 出现情况：标题写「焦点」，正文与定义句写 focus，同一概念混用（4 条，4 个分片）。
- 代表证据：`arch-snapshot.md:40`「不按 focus 裁剪」；`diff-overview-navigation.md:28`「先将 focus 切换到该父」；`full-model-view.md:37`「以 Project Root 作为默认 focus」；`visual-presentation.md:38`「在 focus、展开或 Mode 变化后」
- 问题：同一运行时状态在标题与正文中以中英两种写法出现，`xirang-definition.md:165` 将 focus 列为呈现状态概念。
- 待决：统一为「焦点」并首次注释 focus，或保留 focus 作为术语。需人决定。

#### I-18 validation / ERROR（英文校验与错误等级）

- 出现情况：「validation SHALL」「返回…ERROR」在中文规范句中直接出现（4 条，4 个分片）；同文件内「错误」「诊断」亦出现。
- 代表证据：`arch-validate.md:67`「validation 成功时 exit code SHALL 为 0」；`element-declaration.md:73`「CLI 返回明确的 legacy field ERROR」；`relationships.md:38`「validation SHALL 返回重复语义 ERROR」；`semantic-delta.md:96`「返回包含 operation、identity 与 source location 的 ERROR」
- 问题：英文动词与错误等级词嵌入中文句；「重复语义」指 containment 与 relation 重复，表意不明。
- 待决：统一为「校验」「错误」，或保留 ERROR 作为错误等级标识并在定义处说明。需人决定。

#### I-19 CLI 英文术语（next、Show、completion、native、deprecated 等）

- 出现情况：「next 命令」「普通 Show」「completion script」「native shell」「deprecated command group」等直接入中文句（4 条，4 个分片）。
- 代表证据：`artifact-workflow-commands.md:14`「不生成写作指导或独立 next 命令」；`cli.md:70`「不静默退回普通 Show」；`completion-command.md:7`「native shell 行为集成」；`deterministic-operations.md:261`「CLI SHALL NOT 注册 deprecated `xirang change` command group」
- 问题：同一概念时而译时而不译（如 completion 与「补全」并存）；命令名与普通词混排。
- 待决：区分保留（命令名、标识符）与译为中文（如「普通 show 输出」「补全脚本」「原生 shell 行为」）。需人决定。

#### I-20 setup（命令名与动作名混用）

- 出现情况：「setup」作命令名（`xirang setup`）、动作（「通过 setup 创建」）与主语（「setup SHALL」）交替；输入中共约 21 处（4 条，4 个分片）；「首建」与 setup 并用。
- 代表证据：`expected-command.md:48`「已 setup、正式模型没有语义内容」；`reviewer-protocol.md:46`「在 Windows 上为 Claude Code 执行 setup」；`skill-generation.md:91`「常驻指导不分阶段铺陈首建流程」；`workspace-update.md:36`「只有 setup SHALL 创建项目配置」
- 问题：同一命令在文中既是名词又是动词，且与「首建」「已初始化」并存，未说明二者关系。
- 待决：统一为「setup 命令」或「初始化」，并定义「首建」与 setup 的关系。需人决定。

#### I-21 Model / Mode（多义）

- 出现情况：「Model」指 Semantic Model 实例与 Model Selection 的选择值（baseline / 非 baseline）；「mode」「Mode」「Presentation Mode」指呈现模式（4 条，4 个分片）。
- 代表证据：`full-model-view.md:7`「被浏览 Model 实例全体元素」；`full-model-view.md:78`「用户选择 Full Model、一个非 baseline Model 与 `complete`」；`diff-overview-navigation.md:34`「在当前 mode 隐藏」；`visual-presentation.md:38`「在 focus、展开或 Mode 变化后」
- 问题：同词多义；「mode」小写与「Mode」大写并存。
- 待决：「Model」区分「模型实例」与「选择值」；「mode」统一为「呈现模式」。需人决定。

#### I-22 英文复数直接入句（artifacts、dependencies、children、entries 等）

- 出现情况：artifacts、dependencies、children、entries、descendants 等英文复数直接入中文句（4 条，4 个分片）。
- 代表证据：`instruction-loader.md:33`「部分 artifacts 完成」；`instruction-loader.md:38`「status 显示哪些 dependencies 缺失」；`show-command.md:26`「不把局部 entries 当作有效目标」；`xirang-definition.md:115`「无需读取 children Contracts」
- 问题：中文句内直接保留英文复数形式，中文中无对应说法。
- 待决：候选「制品」「依赖」「条目」「下级元素」「子级」。需人决定。

#### I-23 关系类英文短语（endpoints、self/ancestor-chain、reciprocal、list-form）

- 出现情况：Relationship endpoints、list-form、Kind constraint、self、ancestor-chain、reciprocal 等直接入中文规范句（4 条，4 个分片）。
- 代表证据：`arch-plan-remove.md:53`「output SHALL 在 handled 的 relationships 中列出已移除 relationship」；`semantic-model.md:130`「`parent`、Relationship endpoints、Kind 的 `parents`」；`xirang-projection-service.md:14`「self 与 ancestor-chain Relationships」；`xirang-projection-service.md:67`「存在 reciprocal Relationships」
- 问题：关系类英文词未译，中文读者需对照。
- 待决：候选「自环关系」「祖先链关系」「互逆关系」「端点」；或保留为标识符。需人决定。

#### I-24 状态词（pending、excluded、blockers、state、待办）

- 出现情况：pending、accepted、excluded、blockers、state 与「推进状态」「阻塞项」「待办」「待处理」并存（6 条，3 个分片）。
- 代表证据：`propose-role.md:14`「pending 问题可主动维护，accepted、excluded 及确认内容的实质修改遵循确认边界」；`quality-aware-instructions.md:18`「`state` SHALL 只有 `blocked` 与 `ready`」；`status-command.md:21`「并在 blockers 中报告」；`tasks-document.md:58`「[ ] 为待处理，[x] 为完成」
- 问题：同一状态概念在英文与中文间切换，且「status」「state」用语不一。
- 待决：统一为中文（待办/待处理、阻塞项），或保留英文字段名并以反引号标为代码字面量。需人决定。

#### I-25 工具 / 界面英文词（dump、worktree、unified diff、editor、tab）

- 出现情况：「页面 dump」「worktree」「unified diff」「editor 操作」「独立审阅 tab」等未译（5 条，3 个分片）。
- 代表证据：`experimenter.md:20`「如反复尝试的日志、页面 dump 或完整测试输出」；`experimenter.md:14`「当前工作区、临时目录、项目副本或 worktree 均可采用」；`expected-command.md:34`「以带完整上下文的 unified diff 呈现」；`neovim.md:18`「独立审阅 tab 与不影响全局 quickfix 列表的左侧文件列表」
- 问题：同类选项中其余项均为中文，此处保留英文；`unified diff` 为通用技术名，是否属于用词问题需人判断。
- 待决：译为中文（页面结构转储、工作树、统一差异格式、编辑器操作），或保留并列为工具专有术语。需人决定。

#### I-26 呈现层英文（presentation、overlay、diff badge、outline、ghost、dim）

- 出现情况：presentation、Overlay、diff badge、outline、ghost、dim、业务样式、业务 presentation 等并存（5 条，3 个分片）。
- 代表证据：`visual-presentation.md:30`「作为前景业务样式」；`xirang-diff-overlay.md:18`「以 outline 颜色、diff badge 与 dim 透明度标记可见节点与边」；`xirang-diff-overlay.md:7`「Xirang Diff Overlay 是 Web 对非 baseline Model 语义差异的呈现与审阅层」；`xirang-diff-overlay.md:20`「文本审阅 SHALL 突出变化字段与片段」
- 问题：同一呈现概念中英混写；Overlay 名称仅覆盖画布标记，而定义中还包含文本审阅。
- 待决：候选「描边颜色、差异角标、降低不透明度、已删除的虚影」；Overlay 是否改名需人决定。

#### I-27 核对 / 核实 / 复核 / 验证 / 确认 / 检查

- 出现情况：「验证方向」与验证性动作在多个近义动词间切换，未区分强度与对象（4 条，3 个分片）。
- 代表证据：`change-plan.md:18`「如何核实每项改进」；`optimizer-protocol.md:18`「复核失败、角色或授权不明、范围有歧义时报告主 Agent」；`workspace-commands.md:36`「CLI SHALL 从所指实际检出复核身份、角色、基线」
- 问题：同类动作用多个动词，读者无法判断是否有差异。
- 待决：统一为「验证」，或分别定义各动词的对象与强度。需人决定。

#### I-28 边界（适用 / 切换 / 选择）

- 出现情况：「适用的边界」「适用边界/竞争序列」「切换边界」「语义选择边界」，「边界」指代范围、切换条件与选择规则（4 条，3 个分片）。
- 代表证据：`capability-specification.md:8`「适用的边界与异常行为」；`propose.md:41`「适用边界/竞争序列」；`zoom-level-presentation.md:7`「以维护总览和细节阅读之间的切换边界」；`xirang-diff-overlay.md:14`「不计算 projection 的语义选择边界」
- 问题：同一「边界」指代三类不同对象，读者需回溯上下文。
- 待决：分别定名（候选「适用范围」「切换条件」「选择规则」）。需人决定。

#### I-29 扩展 / 普通 / 核心

- 出现情况：「扩展」「扩展处理」「Git 扩展」「扩展损坏」，「普通未知字段」「核心查询」（4 条，3 个分片）。
- 代表证据：`xirang-definition.md:391`「再依扩展处理合并与清理」；`extension-mechanism.md:75`「及 Git 扩展的隔离内容」；`global-config.md:20`「普通未知字段保留」；`project-config-loading.md:40`「扩展损坏不阻断核心查询」
- 问题：「扩展」未定义是否指 Agent 工具扩展；「普通」「核心」未定义判定。
- 待决：「扩展」补充定义；「普通未知字段」候选「非保留字段」；「核心」候选「内置字段查询」。需人决定。

#### I-30 确定性（deterministic 译文）

- 出现情况：deterministic 译作「确定性」，输入统计约 13 次；「确定性 inventory」「确定性校验」「确定性校验门禁」并存（4 条，3 个分片）。
- 代表证据：`xirang-definition.md:159`「由 Semantic Model 或 Change 确定性派生的 Views」；`candidate-commands.md:28`「另交付确定性 inventory 和 Formal 比较及差异」；`post-propose-validation.md:46`「确定性校验仅有警告且语义就绪已满足」；`post-propose-validation.md:29`「收尾确定性校验门禁」
- 问题：「确定性」易读作“确定无疑”，实指“同输入同输出、可复现”。
- 待决：候选「可复现」「同输入同结果」。需人决定。

#### I-31 覆盖（重复表达 / 替代 / 叠加）

- 出现情况：「跨维度覆盖」「相互覆盖」「跨维度语义覆盖」指两个对象对同一语义的表达关系（3 条，3 个分片）。
- 代表证据：`collaboration-structure.md:16`「协作结构和推进过程允许跨维度覆盖，双方均独立表达自身承诺」；`element-contract.md:24`「父子 Elements 在各自层级相互覆盖是允许的」；`semantic-objects.md:14`「跨维度语义覆盖是允许的」
- 问题：「覆盖」可读作替代、重叠或冲突，三处语境下实为“各自表达、互不替代”，但未定义。
- 待决：候选替换「在各自层级重复表达」「互相引用对方语义」；或在定义中给出关系类型。需人决定。

#### I-32 工作流（工作流成员 / 工作流提示 / workflow-selection）

- 出现情况：「工作流成员」「工作流提示」「全局 workflow-selection 设置」指不同层面的对象（3 条，3 个分片）。
- 代表证据：`global-config.md:7`「不决定项目工作流成员或 Agent 的优化取舍」；`post-propose-validation.md:50`「Propose 的工作流提示 SHALL 只引导只读预览」；`workspace-update.md:22`「不使用全局 workflow-selection 设置选择子集」
- 问题：「工作流成员」未定义，应指参与者、阶段还是流程；「工作流提示」指代不清。
- 待决：分别定名（如「参与者」「阶段」「工作流设置」）。需人决定。

#### I-33 单元（文件 / 元素 / 节点 / 宿主单元）

- 出现情况：「宿主单元」「Element Markdown 单元」「兄弟单元」「直接子单元」等（3 条，3 个分片），并与「节点」「子节点」混用。
- 代表证据：`arch-plan-remove.md:7`「（Element 的 Contract 随宿主单元一并删除）」；`element-declaration.md:14`「由 Element Markdown 单元的 frontmatter 承载」；`full-model-layout-selection.md:7`「兄弟单元折行的适用范围」
- 问题：「单元」既可指文件、模型元素，也可指图形节点；「宿主单元」未在分片或层级中定义。
- 待决：候选替换「所属 Element」「Element 文件」「节点」，按所指选用。需人决定。

#### I-34 drift（英文名词作“漂移”）

- 出现情况：「drift 判定」「相关 drift」「模型 drift」「相关 Semantic Model drift」直接作名词使用（3 条，3 个分片），同一文件亦用「漂移」。
- 代表证据：`design-record-operations.md:24`「drift 判定只比较保存基准」；`explore.md:120`「发生上下文压缩、session 切换、相关模型 drift 或无法确认当前状态时」；`propose.md:170`「相关 Semantic Model drift」
- 问题：中英两种写法在同一文件中并存，英文词未给中文释义。
- 待决：统一为「漂移」并首次注释英文；或保留 drift 作术语并列入术语表。需人决定。

#### I-35 展开 / expanded set / 显露

- 出现情况：「展开集合」「expanded set」「就地展开」「显露」「展开状态」交替（3 条，3 个分片）。
- 代表证据：`authored-views.md:70`「就地展开能够逐层显露闭包内内容」；`full-model-view.md:32`「expanded set」；`semantic-browser.md:40`「清除来自该 Model projection 的 expanded set 与失效 focus」
- 问题：「展开集合」与 expanded set 为同一对象；「展开」「显露」「就地展开」区分不清。
- 待决：统一为「展开集合」，并定义「显露」与「展开」的区别。需人决定。

#### I-36 四分区

- 出现情况：「四分区」「四分区 Semantic Delta」「四分区目录」「四分区范围」作既定概念使用，四个分区的组成在所涉分片内均未列出（3 条，3 个分片）。
- 代表证据：`artifact-workflow-commands.md:22`「semantic-delta 表达四分区范围及各分区文件数」；`deterministic-operations.md:227`「从当前 Semantic Model 与 Change 的四分区 Semantic Delta 编译」；`project-build-role.md:59`「执行 Candidate status、四分区目录和 Formal validation 检查」；`arch-validate.md:18`「校验 Formal 四分区的记法与语义」
- 问题：读者无法从所在分片核对“四分区”的构成；本分片中也找不到定义处。
- 待决：在定义层级或首次出现处列出四个分区名称；或改写为具体名称。需人决定。

#### I-37 可用 / 失效 / 缺失 / 不可用（引用与对象状态）

- 出现情况：同一「引用指向不存在的对象」写作「失效」「缺失」「不可用」；「诊断可用性」「父不可用」中的「可用」指代不同（3 条，3 个分片）。
- 代表证据：`config-command.md:7`「以 check 只读诊断可用性和作用范围」；`diff-overview-navigation.md:34`「目标在当前 mode 隐藏、父不可用或超出当前 View 边界时」；`workspace-update.md:56`（表格）「引用失效」；`workspace-update.md:95`「引用缺失由 check 报告」
- 问题：「不可用」未界定是隐藏、不存在还是无权限；同一情况在同一文件内有三种称呼。
- 待决：统一为「缺失」或「失效」，并定义「不可用」的判定；「诊断可用性」候选「诊断有效性与引用可读性」。需人决定。

#### I-38 授权（获授权 / 授权的目标微调 / 精确版本授权）

- 出现情况：「获授权的项目证据」「授权的目标微调」「精确版本授权」等未说明授权主体与范围（3 条，3 个分片）。
- 代表证据：`arch-search.md:35`「可从获授权的项目证据继续探索」；`neovim.md:14`「提供编辑器内的文本审阅、源文件导航与授权的目标微调」；`arch-search.md:105`「授权项目证据」（同一分片用法不同）
- 问题：「获授权」未说明由谁授权、授权什么；同一概念在同分片内写法不一。
- 待决：候选沿用 Definition 中的「用户授权的项目证据」（需用户确认）；或补充授权范围定义。需人决定。

#### I-39 英文动词（format、reorder、Locate → Read 等）

- 出现情况：禁止性或步骤性动词以英文原形出现在中文句中（3 条，3 个分片）。
- 代表证据：`candidate-commands.md:84`「SHALL NOT 自动 format、reorder、normalize 或 rewrite Candidate」；`git-adapter.md:24`「不 reset、clean、stash 或提交那里的无关修改」；`reviewer-protocol.md:24`「对受托范围的每项承诺执行 Locate → Read → Analyze → Cite → Judge → Explain」
- 问题：同一禁止行为在验收案例中用英文，在规范段中用中文（`candidate-commands.md:38`「校验不自动格式化、排序或重写」）；步骤名与下文中文动词不对应。
- 待决：统一为中文动词；或保留英文命令名并在首次出现时对照。需人决定。

#### I-40 独立（多义）

- 出现情况：「独立 Explore」「独立评估」「独立授权动作」「独立入口」「独立建模」「独立承载」等，同词表示单独可用、另行授权、独立审查、独立建模（3 条，3 个分片）。
- 代表证据：`nested-container-presentation.md:7`「它独立建模以约束多层填充叠加和主题下的标题对比」；`quality-aware-instructions.md:14`「独立评估和质量活动的安排由 Agent 结合工作进度与证据判断」；`skill-generation.md:20`「使独立入口获得所需依据」；`skill-generation.md:71`「独立授权动作」
- 问题：同一词在不同文件指代不同语义，读者无法统一理解。
- 待决：按语义分别用词（如「单独」「另行」「独立审查」）。需人决定。

#### I-41 基准 / 骨架 / 内容指纹（检查对象指代）

- 出现情况：「完整骨架」「基准」「保存基准」「空基准」「内容指纹」「已存内容」指代模型结构或检查对象，不具体（3 条，3 个分片）。
- 代表证据：`arch-snapshot.md:14`「只读输出 Formal 完整骨架」；`arch-snapshot.md:90`「未初始化工作区、来源不安全或已存内容校验失败」；`design-record-operations.md:24`「drift 判定只比较保存基准」；`explore.md:85`「不带内容指纹」
- 问题：读者无法判断检查对象。
- 待决：候选「模型结构」「无法读取模型」「模型文件损坏」（需作者确认）。需人决定。

#### I-42 normative / provenance / informative

- 出现情况：normative、provenance、informative 直接入中文句，未给中文释义（3 条，3 个分片）。
- 代表证据：`explore.md:85`「本次无 normative 内容时 SHALL 声明该事实」；`propose.md:63`「excluded 仅保留必要理由，informative 进入 Plan」；`design-record.md:44`「并将其理由记录于 Design Summary（Explore）或 `build.md`（Build）与 provenance」
- 问题：性质词在中文句中未译，且「provenance」与「来源记录」并存。
- 待决：候选「规范性内容」「信息性内容」「来源记录」。需人决定。

#### I-43 Definition / definition（大写英文与「定义」）

- 出现情况：Definition（大写英文字段名）与 definition（frontmatter 字段）、「定义」「Definition excerpt」并存（3 条，3 个分片）。
- 代表证据：`business-specification-standard.md:30`「作者 SHALL 从 Definition 所述业务目的明确职责与必要排除」；`element-declaration.md:68`「SHALL NOT 持久化 `summary` 或任何 Definition excerpt」；`hierarchical-elements.md:48`「完整展开各层 Element 的 Definition」
- 问题：大写英文 Definition 与中文「定义」混用；excerpt 未定义。
- 待决：候选「定义」「定义摘录」。需人决定。

#### I-44 句级中英夹杂（整句英文规范或中英密度高）

- 出现情况：整句英文规范（如 Codex SHALL be treated…）、中文句内穿插未译英文名词短语，与同文件中文规范并存（3 条，3 个分片）。
- 代表证据：`arch-plan-remove.md:66`「command SHALL 基于 Formal model 与 change target 的 Element 单元分析」；`project.root.md:60`「Setup、Project Build、Candidate、formal source 与 history SHALL 具有明确边界」；`tool-paths.md:106`「Codex SHALL be treated the same as other tools for skills-only workflow generation」
- 问题：同一规格内中英两种规范句并存，读者需切换语言。
- 待决：统一为中文规范句，英文仅保留稳定标识符。需人决定。

#### I-45 zoom（画布缩放与验收句式）

- 出现情况：zoom、fit zoom、画布 zoom、GIVEN / WHEN / THEN 直接入中文规范句（3 条，3 个分片）。
- 代表证据：`diff-overview-navigation.md:28`「受最小、最大 zoom 约束」；`full-model-layout-selection.md:24`「按 `min(1600 / width, 1000 / height)` 计算的 fit zoom 至少为普通布局的 1.05 倍」；`zoom-level-presentation.md:18`「根据量化后的画布 zoom 分级呈现节点文本」
- 问题：中文规范句中直接使用英文指标名，无中文说明。
- 待决：候选「画布缩放比例」「适配缩放比（fit zoom）」；GIVEN/WHEN/THEN 改为中文句式或注释。需人决定。

#### I-46 未展开缩写与符号（FQN、4+N、LLM、mock）

- 出现情况：FQN、4+N、LLM、mock 等缩写或符号未展开、未定义（4 条，2 个分片）。
- 代表证据：`xirang-contract.md:124`「FQN、语法位置与派生局部名不进入持久源」；`browser-specification.md:8`「其每个实例 SHALL 具有符合 business-specification 4+N 形式的 Contract」；`acceptance-case.md:32`「输入一段文字后输出下一个文字」（LLM 功能）；`agent-prompt-guidance.md:32`「行为难测时改善接口，不 mock 内部」
- 问题：缩写首次出现未展开；4+N 为未解释的数字符号。
- 待决：首次出现时展开（如「完全限定名（FQN）」「大语言模型（LLM）」「替身（mock）」）；4+N 补充解释。需人决定。

#### I-47 规则体 / 机制（自造词与随机制）

- 出现情况：「机制或规则体」「承诺随机制表达」「规则体」作为 Section 相关说明的核心词，未定义（3 条，2 个分片）。
- 代表证据：`element-contract.md:30`「以可独立演进的机制或规则体组织职责、行为与保证」；`element-contract.md:28`「### Section: 承诺随机制表达」；`section.md:7`「一个可独立演进的机制或规则体及其蕴含的承诺」
- 问题：「规则体」为自造词，与「机制」并列后含义不清；「随机制」非通行搭配。
- 待决：候选「机制或规则」「规则单元」，或删去「或规则体」；标题改为「承诺按机制表达」。需人决定。

#### I-48 原始 / 原位 / 原文 / 原件

- 出现情况：「原始项目根」「原始工作区」「原位保留旧数据」「定位与原文分开取得」等交替（3 条，2 个分片）。
- 代表证据：`cli.md:14`「CLI 以原始项目根定位共享 Exchange」；`cli.md:239`「定位与原文分开取得」；`global-config.md:46`「#### Acceptance Case: 原位保留旧数据」
- 问题：「原始」可指主工作区、真实根或未修改版本；「原文」「原件」「正文」「原始输入」交替指同类内容，边界不清。
- 待决：候选「主工作区根」（需以语义确认）；或统一为「原始内容」一词。需人决定。

#### I-49 空状态 / 空壳 / 有效空结果

- 出现情况：「空状态」「空壳」「有效空结果」未定义，与「空基准」等概念相近（3 条，2 个分片）。
- 代表证据：`artifact-graph.md:46`「全部 artifacts 标记为未完成（空状态）」；`artifact-workflow-commands.md:20`「空壳和两条形成路径均要求 proposal、design、semantic-delta 和 tasks」；`explore.md:34`「接受普通模型查询返回的有效空结果」
- 问题：「空状态」未定义是指无文件还是无完成项；「空壳」未定义。
- 待决：候选「新建且尚无制品的 Change」（空壳）；空状态需人确定含义。

#### I-50 解析（resolve 与 parse）

- 出现情况：「解析」既指名称到路径的映射（resolve）也指 parse，「解析边界」「无法解析的 identity」并存（3 条，2 个分片）。
- 代表证据：`authored-views.md:106`「在该 View 对当前 Model 实例的解析边界内呈现」；`semantic-model-build.md:317`「CLI 解析是机械的名称到路径映射」；`semantic-model.md:211`「在任一 Kind constraint 字段发现无法解析的 identity」
- 问题：同词两义，「解析边界」指代不清。
- 待决：候选「查找」「映射」；「解析边界」需定义。需人决定。

#### I-51 回执 / 回执标记 / marker

- 出现情况：「回执」「回执名称」「回执标记」「空回执标记」「marker」「旧回执」「其回执」并存（3 条，2 个分片）。
- 代表证据：`agent-exchange.md:44`「识别正式回执名称的目录若非空，仍属于未归属本地资料」；`agent-exchange.md:74`「可识别的 `.after-delivered-2000-01-01/` 或 `.after-abandoned-2000-01-01/` marker」；`completion-command.md:20`「不输出成功装饰或重复创建回执，非交互不显示进度」；`completion-command.md:137`「两个补全入口均不回退到同名旧回执」
- 问题：同一对象在四种称呼之间切换，marker 为英文。
- 待决：统一为「回执标记」并定义；「旧回执」与「回执」所指是否同一需确认。需人决定。

#### I-52 格式 / 修订 / 修改 / 修复

- 出现情况：「格式修复」「修订」「修改」「已知修改」「目标修订」「修改目标」交替（3 条，2 个分片）。
- 代表证据：`post-propose-validation.md:31`「格式修复 SHALL 仅重述已有承诺」；`project-build-role.md:94`「无论谁修改 Candidate，已知修改或 digest 不同均 SHALL 使原审查及用户确认失效」；`recovery-protocol.md:22`「涉及目标修订时由 Propose 更新目标」
- 问题：同一动作在同一规范中写作多个词；「格式」未说明指 validator 报出的错误还是文档格式。
- 待决：统一为「修订」「修复」并定义对象。需人决定。

#### I-53 缺口

- 出现情况：「形成缺口」「实际缺口」「交付缺口」「缺口不能由代码倒推为范围缩小」（2 条，2 个分片）。
- 代表证据：`cli.md:14`「分开报告形成缺口、任务进度和质量事实」；`skill-generation.md:91`「指导 SHALL 对实际缺口采用下列边界」；`snack-workflow.md:149`「缺口不能由代码倒推为范围缩小」
- 问题：同一「缺口」在 CLI 指形成阶段未完成项，在 snack 指实现与目标的差距，在 skill 指能力边界缺失，未统一定义。
- 待决：区分具体名称（如「形成缺口」「实现缺口」），或补充定义。需人决定。

#### I-54 英文确认维度（problem、impact scope、approach、testing 等）

- 出现情况：确认维度以英文名词直接入中文句，中文段落中混排（2 条，2 个分片；另  的同类句式在 `xirang-definition.md:269` 与 `design-exploration.md:25` 出现）。
- 代表证据：`xirang-definition.md:269`「窄变更至少确认 problem、impact scope、approach 与 verification method」；`design-exploration.md:25`「implementation approach、data flow、technology、testing、risks」
- 问题：确认维度名称未给中文对应，读者需自行对照。
- 待决：译为中文（如「问题、影响范围、方案、验证方法」），或保留英文并列为术语。需人决定。

#### I-55 确认（动作与状态混用）

- 出现情况：「用户确认即授权」「确认」动作与「已确认」状态交替，并与「确认意图」「确认边界」并存（2 条，2 个分片）。
- 代表证据：`design-record.md:16`「用户确认即授权记录该部分内容」；`explore.md:77`「未确认字段不得标为已确认」；`explore-brainstorming.md:111`「SHALL 仍分别确认 problem、impact scope、approach 与 verification method」
- 问题：同一词在动作（审定）与状态（已确认）两义之间切换，读者难以区分。
- 待决：区分「拍板」（动作）与「已确认」（状态），或分别定义。需人决定。

#### I-56 英文小写词嵌入中文句（scaffolding、durable、children、directory 等）

- 出现情况：scaffolding、durable、entity type、children、directory 等小写英文或连字符词直接入句（2 条，2 个分片）。
- 代表证据：`xirang-definition.md:367`「临时 scaffolding（如 `build.md`）不定义 durable 语义」；`xirang-definition.md:115`「无需读取 children Contracts」；`semantic-model-build.md:125`「`build.md` 等临时 scaffolding」
- 问题：中文句内无对译，读者需切换语言；同一概念在他处用中文（如「临时」）。
- 待决：候选「临时脚手架」「持久」「子级」「目录」；或保留并列入术语表。需人决定。

#### I-57 空泛修饰（完整 / 明确 / 适用 / 必要 / 按需 / 相应）

- 出现情况：「完整」约 29 次、「明确」约 12 次、「适用」约 10 次、「必要」约 8 次、「按需」约 9 次（输入统计，2 条，2 个分片）。
- 代表证据：`xirang-definition.md:259`「只将用户通过明确的持久化确认授权的完整当前目标持久化为 Change Structural Definition」；`agent.md:109`「依据诊断按需读取原文及上下文」；`agent.md:119`「按累计影响和相应项目指导分别决定」
- 问题：修饰词未给判据，读者需凭经验判断“完整”“按需”的边界。
- 待决：列出具体判据（如「当诊断缺少原文时」），或删除修饰词。需人决定。

#### I-58 可推导默认值 / 自定（主体与含义）

- 出现情况：「可推导默认值由 Agent 决定」「由系统自定」「由 Agent 自定」交替，主体在系统与 Agent 间切换（2 条，2 个分片）。
- 代表证据：`xirang-definition.md:269`「可推导默认值由 Agent 决定并在下一次回复附依据呈现」；`explore-brainstorming.md:34`「可推导默认值由系统自定，SHALL 在推导出后的下一次回复中附推导依据呈现」；`explore.md:38`「可推导默认值由 Agent 自定」
- 问题：同一规则中“系统”与“Agent”交替作主体；「自定」与「决定」含义相近但写法不同；「共享决策分级」未定义分级标准。
- 待决：统一主体为「Agent」，动词统一为「自行确定」；并定义“可推导默认值”的判据。需人决定。

#### I-59 归属 / 合并询问

- 出现情况：「归属不明时停止」「归属或恢复不确定时暂停」「合并询问是否仍要交付」（2 条，2 个分片）。
- 代表证据：`archive-role.md:46`「若用户尚未针对这些情况批准交付，合并询问是否仍要交付」；`optimizer.md:26`「归属或恢复不确定时暂停相关工作并报告具体证据」；`archive-role.md:20`「归属不明时停止」
- 问题：「归属」未定义，指改动来源还是责任归属不清；「合并询问」语义不清（应为“一并询问”）。
- 待决：候选「改动来源」；「合并询问」改为「一并询问」。需人决定。

#### I-60 导入 / 收齐 / 收取

- 出现情况：「导入」指把意见写入 Exchange 或 Record，正文未定义；「收齐并核实…按原委派分别导入」「导入评价」并存（2 条，2 个分片）。
- 代表证据：`agent.md:117`「收齐并核实请求的独立意见，按原委派分别导入」；`apply-quality-integration.md:70`「收齐并导入后修正原子写入」；`extension-mechanism.md:99`「导入评价不返回这一点」
- 问题：「导入」「收齐」为口语或未定义动词；「导入评价」不是任何已定义概念，句意不确定。
- 待决：候选「收取并记录」；为「导入」补充定义；「导入评价」需确认其指代。需人决定。

#### I-61 评估 / 评价

- 出现情况：「独立评估」「整体评价」「五维评价」「已有独立评价」交替，同一概念两种写法（2 条，2 个分片）。
- 代表证据：`quality-aware-instructions.md:14`「独立评估和质量活动的安排由 Agent 结合工作进度与证据判断」；`review.md:23`「每个目标的五维评价由一位 Reviewer 独立完成」；`quality-aware-instructions.md:40`「已有独立评价不能弥补该缺口」
- 问题：「评估」与「评价」混用；「独立」与「整体」指向不清，「独立评价」是否等同于「整体评价」未说明。
- 待决：统一为「评价」或「评估」；区分「分组目标评价」与「整体评价」。需人决定。

#### I-62 制品 / artifact

- 出现情况：「制品」与 artifact 并用，「形成制品」未在定义层级出现（2 条，2 个分片）。
- 代表证据：`agent-exchange.md:24`「identity 文件随 Change 正常提交，不属于形成制品」；`tool-paths.md:7`「skills/subagent artifact 的写入路径规则」
- 问题：同一概念（产出物）在两处写法不同；「形成制品」与 Change Formation 的对应关系未说明。
- 待决：统一为「制品」；「形成制品」候选替换「Change Formation 的产物」。需人决定。

#### I-63 用户消息英文（No active changes found. 等）

- 出现情况：规范句或验收案例中直接保留英文提示语（2 条，2 个分片）。
- 代表证据：`completion-command.md:261`「display "Uninstall cancelled."」；`list-command.md:28`「活动列表为空 SHALL 显示 No active changes found.；」
- 问题：同一规格中其他错误与提示为中文，此处保留英文原文，未说明消息语言策略；英文句号后接中文分号，标点不统一。
- 待决：确定消息语言策略（全中文 / 保留英文原文），并统一标点。需人决定。

#### I-64 成功装饰 / 成功摘要

- 出现情况：「成功装饰」「泛化成功装饰」「成功摘要」指无信息量的成功提示（2 条，2 个分片）。
- 代表证据：`completion-command.md:20`「不输出成功装饰或重复创建回执，非交互不显示进度」；`workspace-init.md:30`「不输出泛化成功装饰或全部生成路径」；`workspace-update.md:59`「不以工具列表、版本或无变化成功摘要替代」
- 问题：「成功装饰」不是通用说法，含义需靠推断。
- 待决：候选「无实际内容的成功提示」或「不输出成功提示语」。需人决定。

#### I-65 主体（消费者 / 使用方 / 作者）

- 出现情况：同一文件内「使用方」与「消费者」并用（同句），且「消费者」在 `delivery-validation.md` 指编译产物使用者；「作者」指人或 Agent 未定（2 条，2 个分片）。
- 代表证据：`design-record.md:35`「使用方 SHALL 标识受影响的设计…要求消费者重载并重新检查」；`design-record.md:65`「消费者 SHALL 只把适用且已采纳的规范要求编成承诺」；`semantic-model.md:236`「复用另一 Element 的语义时，作者 SHALL 在 Definition…」
- 问题：同一句内两个主体词是否指同一对象不明；「消费者」在不同文件含义不同。
- 待决：统一为一个主体词，并区分「模型作者（用户或 Agent）」等角色。需人决定。

#### I-66 方法 / 结构工作（decomposition 相关）

- 出现情况：「方法」指 decomposition 指导文件，「方法名单」「结构工作」「非结构工作」未定义（2 条，2 个分片）。
- 代表证据：`project-config-loading.md:44`「非结构工作不加载分解方法」；`project-config-loading.md:56`「加载不维护方法名单」；`workspace-update.md:83`「只有 .yml 含自定义 context、hooks、方法与注释」
- 问题：「方法」未点明是分解方法；「结构工作」与层级中 Change Structural Definition 的对应未说明。
- 待决：候选「分解方法」「指导文件清单」「非结构化工作」。需人决定。

#### I-67 信息增量 / 信息贡献

- 出现情况：「信息增量」在同条中出现三次未定义；「信息贡献」为 information contribution 的直译（2 条，2 个分片）。
- 代表证据：`acceptance-case.md:28`「分别核对与确认意图及其他规则的一致性和信息增量」；`acceptance-case.md:36`「只是显然规则的实例化，没有信息增量，不写」；`business-specification-standard.md:32`「逐案核对信息贡献、可观察性、意图依据与一致性」
- 问题：自造术语未定义，两条指同一概念（案例提供的规则之外的新信息）。
- 待决：候选「新增信息」；或首次出现时注释。需人决定。

#### I-68 调和 / 忠实

- 出现情况：「调和」「调和或转 Propose」「忠实性」（2 条，2 个分片）。
- 代表证据：`implementation-first-path.md:14`「由用户决定继续开发再调和或转 Propose 安排」；`post-propose-validation.md:14`「不能以文件间相符代替忠实性」
- 问题：「调和」未说明是与模型对齐还是与实现对齐；「忠实性」未说明忠实于何者。
- 待决：候选「与模型重新对齐」；「忠实性」候选「对用户意图的忠实」。需人决定。

#### I-69 中性（表述要求）

- 出现情况：「中性动词」「中性 skill invocation 文案」「中性表述」「中性提示」（2 条，2 个分片）。
- 代表证据：`mechanism-expression-authoring.md:16`「采用中性动词、统一缩进与条件分支表述」；`tool-invocation-references.md:7`「缺少精确语法时使用中性 skill invocation 文案」
- 问题：「中性」未定义判定标准；三处写法分别为「文案」「表述」「提示」。
- 待决：候选「通用调用说明」「不带主观评价的动词」。需人决定。

#### I-70 conversation / session（运行时英文）

- 出现情况：conversation、conversation-only、session 直接入中文句（2 条，2 个分片）；同义的「会话」「对话」在别处出现。
- 代表证据：`explore.md:120`「发生上下文压缩、session 切换、相关模型 drift 或无法确认当前状态时」；`propose-workflow.md:62`「Propose SHALL 优先复用 conversation 中已确认的」
- 问题：同一运行时概念中英混用。
- 待决：统一为「对话」或「会话」。需人决定。

#### I-71 fail closed / fail fast

- 出现情况：fail fast、Fail Closed、fail closed 直接入中文句，未给中文译名（2 条，2 个分片）。
- 代表证据：`propose-workflow.md:53`「non-interactive mode SHALL fail fast」；`semantic-model-build.md:228`「### Section: 缺少 Clean Context 时 Fail Closed」；`semantic-model-build.md:328`「Build fail closed 并报告该解析路径」
- 问题：英文直译式表达，中文读者需推断含义。
- 待决：候选「失败即停止」或「停止并报告」。需人决定。

#### I-72 warning / retry（告警与重试）

- 出现情况：warning、retry 与「告警」「重试」并用，同文件内既写中文又写英文（2 条，2 个分片）。
- 代表证据：`full-model-layout-selection.md:22`「routing 告警；恢复成功的重试错误亦视为失败」；`visual-presentation.md:50`「Browser SHALL 显示结构化错误与 retry」
- 问题：同一概念在同文件中中英并用，无统一规则。
- 待决：统一为「告警」「重试」。需人决定。

#### I-73 promote / promotion

- 出现情况：promote 作动词直接嵌入中文句，promotion 作小节名（2 条，2 个分片）。
- 代表证据：`semantic-browser.md:40`「Candidate 被 promote 或移除」；`semantic-browser.md:44`「用户 promote Candidate 后 manifest 刷新」；`semantic-model-build.md:241`「**Post-promotion Validation 有 Warning**」
- 问题：promote 未译且未在本分片定义；小节标题与正文中英混用。
- 待决：候选「提升为正式模型」；或保留 promote 并在术语表定义。需人决定。

#### I-74 conventions / effective / concise / stale 等英文修饰与动词

- 出现情况：conventions、effective（「已生效」或「有效」）、concise preview、inventory、stale、staging 直接入中文规范句（4 条，1 个分片）。
- 代表证据：`authoring-conventions.md:14`「息壤 conventions SHALL 默认保持轻量」；`authoring-conventions.md:61`「审阅 active change 的 effective semantic changes」；`authoring-conventions.md:65`「查看 concise preview」；`candidate-commands.md:126`「删除 Candidate 中不存在的 stale formal 单元」
- 问题：英文词直接嵌入中文规范句，effective 的两种中文理解未区分。
- 待决：候选「实际生效的语义变化」「简要预览」「过期的」。需人决定。

#### I-75 外来流程名与视角名（brainstorming、visual companion、ponytail）

- 出现情况：brainstorming（checklist）、visual companion、visual decision、ponytail、ponytailladder 直接入句，未定义（3 条，1 个分片）。
- 代表证据：`explore-brainstorming.md:12`「Explore 必须执行 brainstorming checklist」；`explore-brainstorming.md:14`「提供 visual companion（如果需要）」；`explore-brainstorming.md:82`「方案对比时加入 ponytail 视角」
- 问题：外来流程名与视角名无定义，中文读者无法理解；同一步骤 visual companion 与 visual decision 叫法不一。
- 待决：首次出现时给出一句定义；示例改用中文（如「标准库」）；统一步骤叫法。需人决定。

#### I-76 占位名与编号（G1、S2、原编号）

- 出现情况：「原编号」未指明所指；「G1 / G2」「S2 / S3」作示例占位标签未加注（3 条，1 个分片）。
- 代表证据：`optimizer.md:26`「按原编号和授权核对 Git、工作区与已有证据」；`optimization.md:68`「G1 的解析和 G2 的查询均可简化」；`post-propose-validation.md:58`「S2 仍需实现且仅 G1 引用」
- 问题：占位名或编号未说明所指，若为示例应加注。
- 待决：示例处标注「（示例）」，或改为具体名称。需人决定。

#### I-77 裁决 / 裁定

- 出现情况：「配置裁决规则」（配置处理）与「用户裁定」（用户决定）指同类决定，写法不同（2 条，1 个分片）。
- 代表证据：`cli.md:291`「项目配置按配置裁决规则处理」；`cli.md:221`「如何处理用户裁定或失败后恢复」
- 问题：「裁决」与「裁定」在同一分片内指同类决定；「配置裁决规则」指代不明，未指明规则所在。
- 待决：统一为「裁定」或「裁决」；补充「配置裁决规则」的出处。需人决定。

#### I-78 指导 / 指南

- 出现情况：「指导」「设计指南」「返回指导」「共享 Decision Recording 指导」并存，同类指示性材料写法不一（1 条，1 个分片）。
- 代表证据：`explore-brainstorming.md:254`「不另读设计指南」；`explore-brainstorming.md:268`「独立 Explore 不加载返回指导」；`explore.md:116`「加载共享 Decision Recording 指导」
- 问题：同类材料被称为「设计指南」与「指导」，是否为不同物未明。
- 待决：统一为「指导」，或区分两者定义。需人决定。

#### I-79 规模分档（复杂变更 / 窄变更 / 大型 Change）

- 出现情况：同一规模维度分别称「复杂变更」「窄变更」「大型 Change」，均无判定标准（1 条，1 个分片）。
- 代表证据：`xirang-definition.md:269`「窄变更至少确认 problem、impact scope、approach 与 verification method」；`xirang-definition.md:305`「大型 Change 可按相对独立的业务目标并行分组」
- 问题：三种称呼指向同一规模维度，但缺少统一术语与判定标准。
- 待决：统一为一组术语并定义判据（如以业务目标数或影响范围划分）。需人决定。

#### I-80 口语化与非常规搭配（个别词合并，按影响面排在末尾）

- 出现情况：TTY、改进成果、quality/delivery、Guarantee check、父目标、UI英文、比较、stdout/manifest、批次、斜杠并列、大输出/大型输出、静态复用/长度通过、现场、普通首次启动、实际故障、静态收益、改后观察、选中而未改动、纯列举、协议格式、裸名称、只读投影、先序、兑现/预列/持久测试、登记冲突/生效引导/补键、所选模式/读取指令、平铺文件、版本、深层/当前层、修改节点列表、迁移工作、组织、转移/检出、锁行为不锁结构、语法残缺、折行、普通、可操作警告、Xirang 项目/息壤项目、active、环境工具/共享依赖、finding、应该、同步、示例语言、生造说法（重新实验/依据决定）、override/豁免、投入、链接文本、dot segments（50 条，17 个分片）。
- 代表证据：`cli.md:179`「（选中而未改动的对象为 `UNCHANGED`）」；`optimizer-protocol.md:74`「#### Acceptance Case: 静态收益和运行条件」；`workspace-init-update.md:26`「必要生效引导写 stderr」；`workspace-update.md:56`（表格）「旧平铺文件已按受管依据清理」
- 问题：单个词的字面含义或搭配生硬，读者需推断；同一类问题分散在多文件，逐词处理成本高。
- 待决：逐词确定替换或补充定义，候选见输入：「选中」→「请求范围内」，「静态收益」→「复杂度收益」，「现场」→「当前工作区状态」，「实际故障」→「实际出现的故障表现」，「生效引导」→「生效所需提示」。需人决定。

### J. 遗留旧词与实现细节外泄

OpenSpec 时期遗留的旧词；路径、文件名、命令参数、内部机制等实现细节进入模型语义。

#### J-1 capability / 能力

- 现有写法：`kind: capability-specification`（kind 行在输入中出现 33 次，覆盖 21 个分片）；`kind: capability`（示例，另 4 次，如 `xirang-contract.md:109`、`:143`）；正文「能力」（输入中出现 40 次，含重复证据与说明文本；另有「子能力」「能力所限」）
- 代表证据：`agent-exchange.md:4`「kind: capability-specification」；`xirang-contract.md:109`「kind: capability」；`change-archive.md:7`「Change Archive 是 CLI 结束活动 Change 的统一能力」；`change-formation.md:14`「超出依据的能力须经用户决定才能写入目标」
- 问题：`capability-specification` 是 metamodel 现存 Kind（`metamodel/capability-specification.md:3`），其名沿用 OpenSpec；同批元素的 kind 另有 `element`、`project`，示例又用 `capability`，取值不统一；正文「能力」指代功能、操作、子层级等不同含义。
- 待决：保留 Kind 名并在定义中说明来源 / 替换为功能类 Kind 名（需同步 metamodel 文件名与全部 kind 行）；正文「能力」统一为「功能」或按具体语义改写。

#### J-2 proposal / 提案（OpenSpec 整体变更单元的旧称）

- 现有写法：`proposal`（指 Change 整体、Change Plan 或其意图文档；输入中 proposal 出现 91 次，proposal.md 28 次）；「提案」（输入中出现 52 次，如「提案中的指定组」）；「Proposal」「提案名称」「Proposal 中的改进目标」；同一 Section 内 `Change Plan` 与 `proposal` 交替出现
- 代表证据：`change-plan.md:12`「### Section: Proposal 说明意图与影响」；`review.md:23`「以 Proposal 中的改进目标为单位」；`reviewer.md:14`「依据提案改进、约定方案和模型承诺独立判断结果」；`deterministic-operations.md:232`「以及 `proposal` 原文」
- 问题：OpenSpec 中 proposal 指整个变更单元；息壤中 Change 由 Change Plan 与 Semantic Delta 组成，`proposal` 只是 Plan 的一个构成文档（`xirang-definition.md:285`）。但多处「提案」「Proposal」仍指 Change 整体、改进目标名或计划内容，同一 Section 中两种叫法并存。另有元素 `proposal-document` 存在（`proposal-document.md`）。
- 待决：统一为「Change Plan」（整体计划）并限定 proposal 仅指意图文档 / 保留「Proposal」作为 Element 名并定义边界 / 替换为「意图说明」等新词（需先确认 element id）。

#### J-3 制品文件名与制品 ID：proposal.md / design.md / tasks.md

- 现有写法：`proposal.md`、`design.md`、`tasks.md`（proposal.md 28 次、design.md 19 次、tasks.md 18 次；覆盖 13 个分片）；制品 ID `proposal` / `design` / `tasks` / `semantic-delta`；标题「Tasks」「[Tasks](element:tasks-document)」「change artifacts」
- 代表证据：`xirang-contract.md:46`「├── proposal.md」；`artifact-graph.md:102`「内置 Change 制品定义 SHALL 使用 proposal、semantic-delta、design、tasks 四个制品 ID」；`apply.md:34`「再按 `tasks.md` 中目标的实际引用与验证方向推进」；`xirang-definition.md:285`「Change Plan 中的 `proposal.md` 与 `design.md`」
- 问题：三件套文件名与制品 ID 沿用 OpenSpec 结构，与概念层的 Change Plan 组成并存；文件名仍是现行产物，但概念层以 Change Plan 指称，二者映射在各分片中未统一。
- 待决：保留并定义（在规范中注明文件名为 Change Plan 的组成） / 替换为按 Change Plan 组成命名的新名（需同步 `xirang-contract.md`、制品定义与 CLI 输出） / 移出模型（文件名仅留在实现文档）。

#### J-4 spec / specs / Spec store 与「规约」「规范」混用（OpenSpec 规格称呼）

- 现有写法：`Spec` 单元、`Spec store`、`legacy spec registry`（旧体系）；`Specs`（`Specs 的命令示例`、`Specs boundary`，输入中 4 次）；`specs/`、`--specs`；外部标准「Agent Skills spec」与「Agent Skills 规约」并存；「规约 / 规范 / 约束 / 检查点」对同类准则称呼不一
- 代表证据：`command-reference-consistency.md:7`「Specs 的命令示例必须与 `xirang --help` 一致」；`semantic-model-build.md:67`「不得创建 catch-all owner 或独立 Spec 单元」；`tool-paths.md:21`「- **Skills path follows Agent Skills spec**」；`tool-paths.md:112`「Codex skills 路径遵循 Agent Skills 规约」
- 问题：Contract 已统一为 Element Contract，但 `Specs`、`Spec 单元` 等旧称仍在正文中；同一外部标准在同一文件里一处写 spec、一处写「规约」；对外部/内部准则的称呼（规约、规范、约束、检查点）不统一。
- 待决：统一为 Element Contract 等现行写法，旧称仅留在迁移说明中 / 外部标准名保留专名「Agent Skills spec」并统一「规范」或「规约」（待定）。

#### J-5 已退役机制名与 legacy / bootstrap / migration 旧称

- 现有写法：`seed` / `seeds`（已废弃）；`explorationId`、`slug`、`consume`、`record coverage`、`contractFormat`、`framing`（已退役）；`non-hidden legacy workspace`（约 4 处）；`bootstrap` / `migration workspaces`；`legacy spec registry`；`code-map` 与「已移除的 query navigation options」；`legacy UUID owner`
- 代表证据：`arch-impact.md:18`「命令 MUST NOT 使用 `seed` 或 `seeds` 表达该输入」；`design-record-operations.md:20`「不再维护 explorationId 与 slug 的双重身份」；`framework-identity.md:42`「SHALL NOT 创建 non-hidden legacy workspace」；`framework-identity.md:60`「SHALL NOT 物化 active bootstrap 或 migration workspaces」
- 问题：已删除或退役的机制名作为否定句的对象仍出现在规范条款中，读者会误以为仍是现行概念；`legacy` 在不同文件分别指旧工作区、旧 owner、旧 spec 注册表，含义不统一。
- 待决：保留并定义（仅在一处「退役字段」附录列出，正文写作「不提供已退役的…」） / 移出模型（迁移说明放入 reference 或变更记录） / 统一替换为「旧版…」措辞。

#### J-6 `## Specification` 节标题（OpenSpec spec 容器）

- 现有写法：`## Specification`（输入中 Specification 23 次，覆盖 6 个分片，如 `acceptance-case.md:10`、`apply.md:10`、`workspace-init.md:10`、`web.md:10`）；`Specification` 作为元素正文容器名
- 代表证据：`acceptance-case.md:10`「## Specification」；`apply.md:10`「## Specification」；`workspace-init.md:10`「## Specification」；`change-sync.md:26`「（正文不含 `## Specification`）」
- 问题：OpenSpec 的 spec 节标题作为固定容器仍保留；Contract 与 Specification 的边界在本输入中未定义，且 `change-sync.md` 仍以该标题作为判定条件。
- 待决：保留并定义（说明 Specification 节即 Element Contract 的正文容器） / 替换为「Contract」「规范」等标题 / 待 Metamodel 统一元素标题后再定。

#### J-7 workflow(s) 与 OpenSpec 式阶段/工作流命名（propose-workflow、archive-role、Verify）

- 现有写法：`workflow` / `workflows`（输入中 47 次）与「工作流」「工作面」并存；`propose-workflow`（identity）；`archive-role`（指向 `change-closure` 阶段）；`Verify`（另 `skill-generation.md:210` 称「旧 Verify 提交」）；Propose / Apply / Archive 作为阶段名见 xirang-definition.md §5（现行定义）
- 代表证据：`project.root.md:64`「generated workflows SHALL 使用当前 Xirang identity」；`artifact-authoring.md:5`「parent: propose-workflow」；`responsible-for.yaml:5`「source: archive-role」；`skill-generation.md:61`「依据其交付引用和 Verify 对齐」
- 问题：`workflow`、`archive`、`Verify` 为 OpenSpec 时期的流程词，定义层级中的对应为「阶段」「工作身份」；`archive-role` 的名称与其指向的 `change-closure` 阶段不一致；`Verify` 在同一分片内既作现行概念（:61）又被称为旧称（:210）。
- 待决：统一为「阶段」「工作身份」（`propose-workflow` 的 identity 是否改名待定） / 保留 Propose、Apply、Archive 作为阶段名并定义 / 将 `archive-role` 改为与阶段名对齐（如 `closure-role`） / 核对 Verify 是否仍为现行概念。

#### J-8 delta / RENAMED / MODIFIED（OpenSpec 差量操作词）

- 现有写法：`delta`（英文小写，输入中 28 次，如 `delta changes`、`--delta`）；`## RENAMED Sections`（否定句中）；`MODIFIED`（操作状态与 Section 名，输入中 7 次）；`--delta` 选项
- 代表证据：`authoring-conventions.md:40`「处理 delta changes 时，SHALL 使用 normalized exact」；`authoring-conventions.md:41`「MUST NOT 使用 `## RENAMED Sections`，因为标题即 identity」；`relationships.md:20`「Relationship SHALL NOT 包含其他字段或 MODIFIED 状态」；`arch-validate.md:91`「`arch validate --delta anything.c4 --json`」
- 问题：`delta`、`RENAMED`、`MODIFIED` 为 OpenSpec 差量词；息壤中对应 Semantic Delta，且 `authoring-conventions.md:38` 已限定操作词为 ADDED / MODIFIED / REMOVED，此处仍保留 RENAMED 与 delta 旧称，易让读者以为存在该操作。
- 待决：统一为「Semantic Delta」「语义差量」（选定其一） / 保留 ADDED / MODIFIED / REMOVED 并删去 RENAMED 否定句 / `--delta` 改名需与 CLI 协同确定。

#### J-9 「-specification」后缀的 Kind 名（browser-specification 等）

- 现有写法：`kind: browser-specification`（`zoom-level-presentation.md:4`、`xirang-diff-overlay.md:4`、`diff-overview-navigation.md:4`、`web.md:4`）；`contractFormat: business-specification`；`browser-specification` 的描述「规范性规格 Element」
- 代表证据：`browser-specification.md:8`「浏览器与视觉呈现能力的规范性规格 Element」；`zoom-level-presentation.md:4`「kind: browser-specification」；`xirang-diff-overlay.md:5`「parent: web」；`browser-specification.md:5`「contractFormat: business-specification」
- 问题：后缀 `-specification` 沿用 OpenSpec 的 spec 体系；「规范性规格」中「规范性」与「规格」语义重叠；`browser`、`web` 作为 Kind 与 parent 值，与 Semantic Browser 层级未对齐。
- 待决：保留 Kind 名并定义 / 替换为无后缀的元素类别名（需先确定 Kind 命名政策）；「规范性规格 Element」改为「规格 Element」或去掉修饰语。

#### J-10 schema（OpenSpec 制品定义载体）

- 现有写法：`schema`（输入中 18 次）、`schema name`、`有效项目 schema`、`交付 schema`；`.xirang.yaml`；`schemas` / `templates` 命令（已拒绝）
- 代表证据：`artifact-workflow-commands.md:22`「`workflow`（有效项目 schema，默认 semantic-model）」；`artifact-workflow-commands.md:30`「不新建或解释 `.xirang.yaml`，CLI 不提供 schema、schemas 或 templates 命令」；`instruction-loader.md:18`「带 graph、completed set、schema name 与 change info 的 context」；`internal-subagent-generation.md:26`「与导入格式相符的 Review 或 OPT 交付 schema」
- 问题：`schema` 与 `.xirang.yaml` 是 OpenSpec 的制品定义载体用语，定义层级未使用；同一词在 `artifact-workflow-commands` 中既表示项目类型又作为被拒绝的命令参数，在 `internal-subagent-generation` 中又表示交付格式。
- 待决：替换为「制品定义」「Metamodel」等定义层级用语 / 明确废弃并从文本中删除 / 保留为通用词并定义（如「交付格式」）。

#### J-11 change（英文小写通称）

- 现有写法：`change`（小写，如「Propose 创建完整 change 制品」）与概念名「Change」并存；`change artifacts`；`change-local specs/`
- 代表证据：`propose-workflow.md:12`「Propose 创建完整 change 制品」；`propose-workflow.md:44`「用户要求 new change 且 ID 已存在」；`arch-plan-remove.md:38`「SHALL NOT 修改模型或 change artifacts」；`deterministic-operations.md:256`「Change 目录含有 change-local `specs/`」
- 问题：英文小写 `change` 与概念名 Change 并存，并保留 OpenSpec 时期的 `change artifacts`、`change-local specs/` 等称呼。
- 待决：统一为「Change」（概念名） / 保留英文小写仅用于目录或 ID 标识（需定义） / 替换为「Change 的 Plan 与 Delta」。

#### J-12 scenario（视图 id 与 Requirement 的 Scenario 冲突）

- 现有写法：`scenario` 作为视图 id 取值（`web.md:393`、`xirang-contract-delivery.md:230`）；Scenario 作为 Requirement 的组成（定义层级）
- 代表证据：`web.md:393`「`/view/full-model/?view=scenario`」；`xirang-contract-delivery.md:230`「当前网页为 `/view/full-model/?view=scenario`」
- 问题：`scenario` 在定义层级指 Requirement 的规范性组成（`xirang-definition.md:125`），此处作为普通视图 id，词义冲突。
- 待决：替换为不带歧义的视图名 / 保留并在 Views 处定义。

#### J-13 内部机制词（IR、Diff IR、Formal、编译、投影、图、白名单、Build / Candidate）

- 现有写法：`IR` / `JSON IR` / `Diff IR`（输入中 IR 27 次）；`Formal` / `Formal Semantic Model`（未译）；`编译` / `编译器` / `compiler`；`投影` / `确定性操作`；`graph` / `edge` / `completed set`；`白名单` 与「受限」并存；`Build` / `Candidate` 的快照与提升；`专属门禁`、`分区`、`perspective`
- 代表证据：`xirang-contract.md:177`「序列化是当前 IR 的确定性函数」；`element-contract.md:20`「Formal 与 Delta SHALL 按相同 Markdown 结构读取同一 Section」；`agent.md:113`「需要可复现的查询、校验或状态转换时，使用 CLI 已提供的操作和投影，不自行重做」；`perspective.md:11`「不受 Metamodel 白名单限制」
- 问题：IR、Diff IR、Formal、编译器、投影为实现层或未在分片中定义的内部词，多数只出现一处，读者难以理解指代；同一约束在 `perspective.md:11`（白名单）与 `element.md:7`（「不因 Element Kind 受限」）中写法不同。
- 待决：移出模型（改为对可观察结果的描述，如「结构化结果」「差异结果」） / 保留并定义（仅限必须出现的术语，并列入术语表） / 统一「限定」「受限」的说法。

#### J-14 运行时 / 平台 API 与语法（Node.js path API、path.join、lstat、os.homedir、YAML）

- 现有写法：`Node.js path API` / `Node.js path APIs`（输入中 22 次）；`path.join`（8 次）；「平台路径 API」「路径 API」「路径组件」；`lstat`、`symlink`、`containment`、`os.homedir`、`path.resolve`；`&&` 串联；YAML 语法（`!!set`、`? [a, b]`）
- 代表证据：`agent-tool-integration.md:36`「Agent 工具集成生成的路径 SHALL 使用 Node.js path APIs 构造」；`arch-export.md:20`「输出路径 SHALL 使用 `path.join` 构建」；`design-record-operations.md:18`「使用 Node.js path APIs、containment、lstat、symlink 拒绝」；`git-adapter.md:24`「随后以一次 `&&` 串联的调用依次：」
- 问题：规范条文绑定具体运行时 API、系统调用与 Shell 语法，属于实现手段而非可观察行为；同一规则在同一文件内中英混写（`arch-plan-remove.md:22` 中文「Node.js 路径 API」与 `:91` 英文「Node.js path API」）。
- 待决：移出模型（条文改写为「按平台路径规则拼接」等行为描述，API 名移入实现文档） / 保留并定义（仅限对外可观察的平台差异）。

#### J-15 存储路径、落盘文件名与目录（含旧版文件名）

- 现有写法：`.xirang/model/`、`.xirang/changes/<change>/`、`.xirang/exchange/`、`.xirang/records/`；`.quality.json`、`.delta-noop`、`.gitkeep`；`model/expected.md`；`changes/archive/`、`archive/abandoned/`；旧版 `.apply-isolation.json`、`.quality-state.json`、`.quality-log.jsonl`、`.quality-lock`；`definitions/change-artifacts.yaml`
- 代表证据：`xirang-definition.md:197`「持久化于 `.xirang/changes/<change>/`」；`change.md:18`「空差量以 `.delta-noop` 表明已完成」；`reviewer-protocol.md:51`「再按 `model/expected.md` 读取索引和受托目标语义」；`workspace-update.md:36`「不转换 Change、.apply-isolation.json 或原 Record。」
- 问题：概念定义与元素规范直接写具体路径、文件名与标记文件名，而 `xirang-definition.md` §1 已声明存储形态由 contract 规定；旧版文件名（`.apply-isolation.json`）作为正式情况列在正文中，与现行 `.git-isolation.json` 并存。
- 待决：移出模型（路径交 contract / 实现文档，概念层只写「记录」「标记」） / 保留并定义（仅在 contract 中列出） / 旧版文件名注明「旧版」或删除。

#### J-16 CLI 命令、参数与环境变量写入正文

- 现有写法：`xirang hooks --read apply.after`、`xirang quality baseline "<name>"`、`xirang workspace opt-check`、`arch search` / `arch outline` / `arch impact` / `arch query`、`--exchange-root`、`--include-dirty`、`--json`、`--no-interactive`、`--yes`、`XIRANG_INTERACTIVE=0`、`candidate validate`、`xirang config project --read`
- 代表证据：`apply-workflow.md:14`「随后在总结前主动读取并遵循 `xirang hooks --read apply.after`」；`optimizer-protocol.md:18`「`xirang workspace opt-check "<change>" --project-root "<projectRoot>" --assignment <assignmentId>`」；`show-command.md:45`「设置了 `XIRANG_INTERACTIVE=0`」；`explore.md:19`「按 `arch search`、`arch outline`/`arch impact`、`arch query`、`arch query --contract` 顺序按需展开」
- 问题：规范与 Agent 行为条款直接绑定 CLI 子命令、标志与环境变量，CLI 改版即需同步修改语义模型。
- 待决：移出模型（只写能力意图，命令细节放 reference） / 保留并定义（对外接口可保留，但需列入 CLI 文档） / 替换为「CLI 提供的操作与视图」等描述。

#### J-17 字段名、配置键与代码标识符

- 现有写法：`skillsDir` / `agentsDir` / `agentFormat`、`skillDirName`、`workflowId`、`projectRoot`、`changeDir`、`proseLanguage`、`git.commitGuide`、`archive.after`、`apply.after`、`reassessment` / `optReassessment`、`hooks["proposal.before"]`、`COMMAND_REGISTRY`、`ArtifactSyncEngine`、`getBuildOrder`、`completionMarker`、`.before`
- 代表证据：`agent-tool-integration.md:7`「`skillsDir/agentsDir/agentFormat` 路径元数据」；`apply-quality-integration.md:42`「单独按 `optReassessment` 判断累计保留改动」；`artifact-graph.md:18`「getBuildOrder 返回 [A, B, C]」；`completion-command.md:156`「不存在独立的静态 `COMMAND_REGISTRY` 数组」
- 问题：配置键、字段与函数名直接作为规范术语，与中文语义名并存（`reassessment` 与「复审」混用），且 `reassessment` 与 `optReassessment` 风格不统一（前者蛇形、后者驼峰）。
- 待决：移出模型（正文用语义名，键名放 reference） / 保留并定义（键名仅在引用处出现） / 先定键名命名规则再统一。

#### J-18 第三方工具与库名（LikeC4、Graphviz、tsx、PostHog、Neovim）

- 现有写法：`LikeC4`（输入中 22 次，如 `LikeC4 extend`、`LikeC4 dist`、`LikeC4 nesting`、`LikeC4 route`）；`Graphviz`（9 次）与 `layout`、`unflatten`、`spline`；`tsx`（源码运行）；`PostHog SDK`；`Neovim`（如「供 Neovim 审阅的结构化投影」，输入中约 7 次）；「编辑器」「编辑器客户端」泛称
- 代表证据：`cli.md:229`「不依赖遥测模块或 PostHog SDK」；`cli.md:70`「返回供 Neovim 审阅的结构化投影」；`full-model-layout-selection.md:22`「没有错误或 pathplan、triangulation 类 routing 告警」；`visual-presentation.md:26`「由官方 LikeC4 parser 与 validator 建立的 base model」
- 问题：定义层级与其他规范几乎不出现这些产品名，它们在规范主语或条款中直接出现，使规范与具体工具绑定；`Neovim` 与「编辑器」的泛称在同一文件并存，指代范围不一。
- 待决：移出模型（改为「官方布局引擎」「编辑器客户端」等中性词，产品名留在实现文档） / 保留并定义（仅限作为对外接口的必要主语）。

#### J-19 Git 内部概念（HEAD、staged、working-tree、worktree、detached、baseCommit）

- 现有写法：`HEAD`、`working-tree`、`staged`、`worktree`、`detached checkout`、`baseCommit`、`实际受审提交`、`同一提交`、「干净的 detached 检出」、「由 Git 忽略的本地协作空间」
- 代表证据：`xirang-definition.md:285`「working-tree / staged / HEAD 与用户指定 diff 等实现证据」；`quality-aware-instructions.md:24`「状态 SHALL 不比较 HEAD 或工作区」；`change-closure.md:40`「在实施 worktree 交付」；`reviewer-protocol.md:24`「以 `git diff <baseCommit> HEAD --name-only`」
- 问题：Git 的内部概念直接进入概念定义与规范条款，读者需了解 Git 才能理解；同一概念在「工作区」「working-tree」「worktree」等写法间切换。
- 待决：移出模型（条款改为「不依赖代码仓库当前版本与未提交改动」等描述） / 保留并定义（在术语表中统一 Git 概念的中文写法）。

#### J-20 Agent 运行载体与会话词（skill、todo 工具、提示词、Hook、session、回合、TaskOutput）

- 现有写法：`skill` / `skills` / `skill 正文`（输入中 33 次）；`todo 工具`；`提示词`；`Hook` / `hooks`（英文未定义）；`session` / `会话` / `回合` / `自动 session 刷新`；`TaskOutput`；`slash-command`；`工具适配`；`common` 加载；`invocation 元数据`；`token`（`relationship token`）
- 代表证据：`agent.md:32`「无文件监听或自动 session 刷新」；`agent.md:45`「只在需要用户裁决…时结束回合」；`explore-brainstorming.md:216`「`xirang-explore` 的 skill 正文 SHALL 在独立进入且 todo 工具可用时要求」；`workspace-init.md:22`「调用指导由工具适配按需提供」
- 问题：运行机制与 Agent 载体（skill、Hook、session、todo）进入模型正文；英文「Hook」未定义，「session」与「会话」并存；「回合」为口语化运行时用语。
- 待决：移出模型（描述行为而非载体，如「依据 Agent 指南推进」） / 保留并定义（统一中文「会话」「指南」，并在术语表定义 Hook）。

#### J-21 Web / 前端与界面实现词（Controller、URL、history state、endpoint、manifest、DOM selector、Dashboard）

- 现有写法：`Controller`（输入中 10 次，「Web 的三个控制器」「Controller 会话」，未定义）；`URL`、`history state`；`manifest`（输入中约 12 次）、`loader`、`contracts map`、`endpoint`、`route`、`descriptor`、`request` / `response`；`data-xirang-contracts` 等 DOM selector；`Dashboard` 与 `"Tasks Done"`；`complete-with-diff` / `diff-only` 模式名（未加反引号）
- 代表证据：`web.md:38`「expanded set SHALL 只存储于 Controller 会话和 browser history state」；`xirang-contract-delivery.md:30`「由 manifest 中的 contracts map 决定」；`xirang-contract-delivery.md:46`「自动化入口 SHALL 保留 `data-xirang-contracts` 与 `data-xirang-contract-content` selectors」；`apply-workflow.md:32`「Dashboard 以 “Tasks Done” 标示任务全部完成的分类」
- 问题：前端与服务端实现词进入 Requirement 与 Scenario，`Controller` 未在任何层级中定义；`Dashboard`、`Tasks Done` 为具体界面标签；引号格式（弯引号）与其他段落的「」不一致。
- 待决：移出模型（条款改为「当前页面状态」「界面地址」等，界面标签与 DOM 名移入实现文档） / 保留并定义（给 Controller 与 manifest 一个统一定义）。

#### J-22 未定义或未译的英文技术词与含糊内部术语（中英夹杂）

- 现有写法：`mapping`、`renderer`、`containment`、`nesting`、`dot segments`、`payload`、`canonical tokens`、`reserved 编码`、`graph`、`completed set`、`Formal`；`硬编码`、`先序位置`；`四分区` / `分区` / `空分区目录`；`写入基准`、`正文关键词`；`发起位置`、`一次性 grep`、`专属门禁`、`语义投影`；`perspective`、`其他根`
- 代表证据：`metamodel.md:32`「`nodePresentation` SHALL 是可选 mapping」；`metamodel.md:63`「### Section: 默认开放 nesting」；`change-sync.md:7`「将四分区 Semantic Delta 应用于正式模型」；`explore-brainstorming.md:268`「从发起位置直接使用 `explore/return.md`」
- 问题：英文或内部术语未译，中英写法并存（如 `nesting` 与「嵌套」）；「四分区」「发起位置」「写入基准」等含义在层级中未定义，读者难以判断指代。
- 待决：统一中文译名并列入术语表（如 mapping→映射、nesting→嵌套） / 替换为具体语义描述（如「从发起阶段直接读取」「四类操作」）。

#### J-23 示例、测试夹具与验收用例中的实现值

- 现有写法：`cap.architecture.likec4-reader`、`LikeC4 Reader`（示例 identity 与 title）；`test-entity`、`test-references`（测试夹具名）；`hello-project`（根 Kind 示例）；`model = "gpt-\u0035"`、TOML「首行以换行结束的多行基本字符串」、`CRLF`；`委派 7`、`C0 / C1 / C2`（提交号）；原始错误文案 `The diagram full-model does not exist or contains errors`
- 代表证据：`xirang-contract.md:108`「identity: cap.architecture.likec4-reader」；`expected-command.md:58`「新增 `test-entity` 及其两个 Section」；`internal-subagent-generation.md:76`「`model = "gpt-\u0035"`」；`optimization-execution.md:55`「委派 7 从 C0 开始，A 已提交为 C1，B 只改到一半时中断」
- 问题：夹具名与示例值被写入规范验收条款，读者会误认为是真实对象；验收句中的口语描述（「只改到一半」）与具体提交号依赖实现版本。
- 待决：替换为通用占位名（如「示例元素」） / 移入示例或附录代码块 / 口语描述改为「未完成时中断」。
