## Solution

本 Change 分三部分修改 Contract 语法与校验：

1. 取消规范关键词校验；
2. 示例不再作为语法结构，改为普通内容；
3. 容器标题改为 `## Contract`。

同时更新产品写作指导，并直接迁移息壤自身的模型。确认依据见 Decision Record `contract-normative-syntax.md`。

### 1. 取消规范关键词校验，改为检查 Section 是否为空

现在的规则是：在第一个 Acceptance Case 之前，Section 的正文必须有内容，并且必须包含 SHALL 或 MUST。Contract 本身就是 Semantic Model 中的规范性语义，写进去的内容都具有约束力，所以关键词只是重复，还会逼出套话。改动如下：

- **删除关键词检查**：删除 `containsShallOrMust`（`src/core/parsers/section-text.ts`），删除它在 `src/core/validation/validator.ts` 和 `src/core/change-compiler.ts` 中的调用。诊断码 `SECTION_NO_NORMATIVE_KEYWORD` 从 `src/utils/diagnostic-registry.ts` 中退役，不保留兼容；同时删除 `VALIDATION_MESSAGES.SECTION_NO_SHALL`，`SECTION_PROSE_EXAMPLE` 改写为不含规范关键词的正文示例。
- **改为只检查是否为空**：只有空白和 HTML 注释不算内容，其余能被渲染的都算，包括段落、列表、表格、代码块、非注释的原始 HTML 块和小标题。代码块、原始 HTML 块在现有规则下不算正文，改动后算作内容。
  - 判定不再依赖关键词，所以现在用来提取“正文”的投影可以删除，即 `section-text.ts` 的 `markdownProse`、`projectProse` 和 `section-blocks.ts` 的 `extractContractProse`。改为在 Section 正文去掉 HTML 注释之后，判断是否只剩空白。具体实现由 Apply 决定。
  - 原诊断码 `SECTION_NO_PROSE` 的名称与新含义不符，改名为 `SECTION_EMPTY`（用户已确认），消息说明该 Section 为空。命名遵循 `docs/cli-conventions.md`。
- **适用范围一致**：Formal、Delta 的 ADDED/MODIFIED 目标、Candidate、预期模型回写，都使用同一条规则。依赖旧行为的测试（含 e2e semantic-browser-publication）按新行为调整。

### 2. 示例改为 Key Examples 中的普通内容

解析器不再识别 `#### Acceptance Case:`。示例只是 `### Section: Key Examples` 这个普通 Section 中的正文，用按情境命名的四级标题来写。示例本来就随宿主 Section 的 MODIFIED 变化，所以 Delta 语义不受影响。需要删除（而不是改名）的内容如下：

- `readSectionMarkdown` 中的 `ACCEPTANCE_CASE_HEADER` 和 `acceptanceCases` 映射；
- `SectionBlock.body.acceptanceCases`；
- `assembleSection` 中按案例切分正文的逻辑（`src/core/model/parser.ts`），Section 的 `body` 改为完整正文；
- `AcceptanceCase` 类型和 `Section.acceptanceCases`（`src/core/model/types.ts`）；
- 序列化中的案例输出（`src/core/model/serializer.ts`）；
- 案例重名检查（`src/core/model/validator.ts`）、无标题检查，以及诊断码 `MALFORMED_ACCEPTANCE_CASE_HEADER`；
- `arch query`（`src/commands/arch/query.ts`）和 `candidate`（`src/commands/candidate.ts`）输出中的 `acceptanceCases`，以及按案例呈现的 Markdown；
- 语义 diff 的 `acceptance-case` 条目类型（`src/core/semantic-diff.ts`）；
- `src/core/model/repair.ts` 中的 `caseIndex`；
- `src/core/model/element-references.ts` 中对案例正文的单独收集，并入 Section 正文一起收集；
- `CONTRACT_ROUNDTRIP_MISMATCH`（`src/core/change-compiler.ts`）的消息中关于 Acceptance Case 边界的部分，只保留 Section 边界。

Semantic Browser（`likec4/packages/diagram/src/`）中自己解析 Acceptance Case 的 Contracts 标签和 diff 展示代码不在本次范围内。改动后这些示例会显示为普通文本，等 Browser 拆出仓库后再处理。

### 3. 容器标题改为 `## Contract`

- **识别规则**：`section-blocks.ts` 的 `SPECIFICATION_HEADER` 改为只匹配 `## Contract`，与现在一样不区分大小写。序列化器写出 `## Contract`，`src/core/contract-links.ts` 中的前缀偏移量同步修改。
- **遇到旧标题时**：`## Specification` 和其他写在容器外的内容一样，报通用诊断 `UNSUPPORTED_CONTRACT_CONTENT`。该消息改为指向 `## Contract`。不设专门诊断，也不做新旧双读。这符合 `framework-identity` 的无兼容层合同：用户项目由 Agent 按诊断把这一行标题全局替换。
- **内部命名**：代码中以 Specification 指代容器的内部名称，如 `extractSpecificationSection`、`SpecificationSectionParts`、`hasSpecification`，一并改为 Contract，以免概念名和代码名长期不一致。这一点属于 Propose 的补充。
- **已归档内容**：已归档的 Change 在发现阶段会被跳过、不被解析，所以保持原样；`.xirang/records/` 下的历史 Record 也不修改。

### 4. 产品写作指导

修改的是 `guidance/` 下的源文件。生成的副本（`.xirang/references/`、`.pi/skills/` 等）由仓库内 CLI 的 `node bin/xirang.js update --force` 重新生成。以下内容已在 Explore 阶段逐处确认，确认的原文与改后文本见 Decision Record：

- `guidance/references/model/authoring.md`：
  - 第 72 行：容器名改为 `## Contract`；
  - 删除第 74 行整段；
  - 第 76–86 行改为 Key Examples 一节；
  - 第 56 行之后新增措辞精确一段：“Everything a Contract states is binding. …”；
  - 第 11 行之后补充抽象层级规则：“Specify concrete details such as commands, paths and field names in the Element responsible for them. …”；
  - 第 26、32 行做机械改名。
- `guidance/references/artifacts/semantic-delta.md`：第 31 行改名；删除第 33、35 行；删除模板中的 Acceptance Case 部分。
- `guidance/references/model/business-specification.md`：删除第 18 行（移入 `authoring.md`）；删除自查第 3 项。
- 机械改名：`model/context.md:8`、`build/authoring.md:17`、`build/review.md:16`、`records/compile.md:10`、`skills/explore.md:61`、`skills/propose.md:54`。
- 以下是 Propose 补充的一处修改，Explore 未覆盖：`guidance/references/configuration/use.md:6`。
  - 原文：“Preserve canonical tokens: SHALL/MUST, template and structural headings, …”，改为不再把 SHALL/MUST 列为 canonical token，因为已经不设规范关键词体系；
  - “Keep `Key Acceptance Cases` in English” 改为 “Keep `Key Examples` in English”。

### 5. 息壤自身模型的迁移与 Semantic Delta

- **已提前完成**：标题迁移已经单独提交（`f8db179cd`）：
  - `#### Acceptance Case: X` 改为 `#### X`，共 812 处；
  - `### Section: Key Acceptance Cases` 改为 `### Section: Key Examples`，共 83 处；
  - 代码围栏和 HTML 注释中演示语法的内容保持原样；
  - 旧 CLI 下 `xirang check --all` 全部通过。
- **在 Apply 中完成**：`## Specification` 改为 `## Contract`，和解析器切换放在同一个提交里。这样每个提交的模型都能被同一提交的 CLI 解析。
  - 只替换真正的 Markdown 标题行，不动代码围栏和注释中的内容；
  - 测试夹具中的 `## Specification` 同步修改；
  - 这两类迁移都不改变语义，所以不写进 Semantic Delta。
- **保留旧写法**：现有正文和本 Change Delta 中的 SHALL、为过校验而写的导语套话都保留，以后修改相关 Element 时再更新。本 Change 的 Delta 可以使用 SHALL，这样能通过 Propose 阶段旧 CLI 的关键词校验，之后不专门再改一次。
- **Semantic Delta 只表达语义修订**（`authoring-conventions` 同步写入第 4 节的措辞精确与抽象层级规则，与指导保持一致）：
  - 新增 `example`，删除 `acceptance-case`；
  - 修订描述上述机制的元素：`section`、`element-contract`、`semantic-delta-entry`、`semantic-model`、`semantic-validation`、`authoring-conventions`、`validation-commands`、`change-sync`、`arch-query`、`xirang-contract-delivery`、`semantic-model-build`、`propose`、`propose-workflow`、`design-record`、`references-home`。
  - Semantic Browser 下的元素不修订（`web`、`xirang-diff-overlay`、`text-diff-presentation`、`diff-overview-navigation` 等）。

### 6. 文档

- `docs/concepts.md`：
  - 第 21、114 行改用 `## Contract`；
  - Contract 格式示例改用 `## Contract`、`### Section: Key Examples` 和按情境命名的四级标题；
  - “Key elements” 表中删除 `#### Acceptance Case:` 和 RFC 2119 两行；
  - 删除 RFC 2119 关键词说明一段；
  - “Rules and Acceptance Cases jointly define …” 一段改为 Key Examples 的表述，并删除与 `authoring.md` 重复的部分。
- `docs/xirang-integration.md:19`、`docs/architecture-integration.md:29`、`README.md:28`：改用 `## Contract`，Acceptance Case 的表述改为 Key Examples 中的示例。
- `docs/glossary.md`：
  - Element Contract 的标题改为现行的 `## Contract`；
  - Example、Key Examples 两行改为“写作约定，解析器不识别”；
  - “与现有文本的差异”中删除本 Change 已完成的三行，即 Example 语法、Example 协议名和 `## Contract`。
- 新增 `.changeset/contract-syntax-simplification.md`（`"xirang": patch`），按仓库现行做法记录对外变化，发布时由 `xirang-release` 汇入 `CHANGELOG.md`；本 Change 不直接修改 `CHANGELOG.md`。需要标为 **BREAKING** 的有：
  - `## Contract`，并说明把旧标题行替换为 `## Contract` 的迁移方法；
  - 示例不再作为结构单元，`acceptanceCases` 字段和 `acceptance-case` diff 类型被移除；
  - 关键词校验取消，`SECTION_NO_NORMATIVE_KEYWORD`、`MALFORMED_ACCEPTANCE_CASE_HEADER` 退役，`SECTION_NO_PROSE` 改名为 `SECTION_EMPTY`。

  这一点调整了 Explore 阶段的推导（原定直接修改 `CHANGELOG.md`），依据是 `.changeset/` 中已有的待发布条目与发布流程。

### 风险与应对

- **用户项目升级后第一次解析会失败**：通用诊断会指向 `## Contract`，Agent 按诊断替换即可。changeset 中写明影响和替换方法。
- **`change-drafting` 分支**：分支上只有一个提交 `1522c0ee1`，把被判定与用户意图不符的 `work-surface-drift-and-evidence-paths` 草案原样封存作讨论基线，并说明不在 main 上演进；该草案从未在 main 归档或合并。草案中 MODIFIED `Key Acceptance Cases` 的 6 处只是历史快照，日后据此在 main 重写时按现行 `Key Examples` 编写。本 Change 不修改该分支。
- **部分替换的中间状态**：如果 Apply 只切换了解析器、还没替换模型标题，本仓库的模型就会解析失败。解决方法是把两者放进同一个提交。替换过程中断时，重跑替换即可，因为替换是幂等的。
- **误伤演示内容**：替换脚本可能误改代码围栏中演示旧语法的内容，比如 `validation-commands` 中的注释示例。替换时跳过围栏和 HTML 注释，并在 diff 中核对：被删除的行只能是 `## Specification` 标题。
- **依赖 JSON 字段的消费者**：没有固定的外部消费者，直接删除即可。仓库内依赖这些字段的测试和 Browser 之外的代码同步修改。
- **新旧写法并存**：Agent 可能参照旧 Contract 继续写 SHALL。这不会造成错误，新指导也不再要求关键词。

## Acceptance Criteria

1. **关键词与空 Section**：`xirang check` 接受不含 SHALL / MUST 的 Section。只含空白或 HTML 注释的 Section 报 `SECTION_EMPTY`。只含代码块、表格或非注释原始 HTML 的 Section 能通过。Formal、Delta、Candidate、预期模型回写的结果一致。
2. **容器标题**：容器标题只认 `## Contract`。含 `## Specification` 的单元报 `UNSUPPORTED_CONTRACT_CONTENT`，消息指向 `## Contract`。序列化写出 `## Contract`。模型、Delta、Candidate 的结果一致。
3. **示例是普通内容**：
   - `#### Acceptance Case:` 和按情境命名的四级标题都只是 Section 正文；
   - `arch query`、`candidate` 的输出中不再有 `acceptanceCases`，Section 的 `body` 包含示例文本；
   - 语义 diff 不再产生 `acceptance-case` 条目，示例文本的变化体现在 Section 级 diff 中；
   - 案例重名、无标题的诊断不再出现。
4. **息壤自身模型**：迁移后能通过 `xirang check --all`；本 Change 能通过 `xirang archive` 应用 Delta；`## Specification` 迁移的 diff 中被删除的行只有该标题行。
5. **生成的指导**：`xirang update` 生成的指导包含已确认的措辞，不再出现关键词要求、`#### Acceptance Case:` 模板或 `## Specification`。
6. **文档**：文档按第 6 节同步完成，changeset 标注了全部破坏性变更及 `## Contract` 的迁移方法。
