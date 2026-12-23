## Solution

### 与已交付模型的衔接

以 `semantic-model-as-basis` 交付后的模型为准。保留 `explore` 以模型判断设计的要求，`design-exploration` 继续引用 `agent` 的决策分级。`decision-record-operations` 仍须保留原件中的退役字段，普通查询与更新差异（含撤回前内容）不展示 Element 的 `title`。`quality-collaboration-guidance` 中用于说明“格式错误不能证明版本拒绝”的示例改用缺少文件头结束分隔符，不依赖已移除的快照块。

### 在决策处结束探索

`explore` 和 `design-exploration` 区分用模型判断方案与提前编写模型。确定目标、范围与重要取舍后，由 `propose` 按已确认设计完成语义表达。用户只确认职责边界时，只记录边界；用户确认具体 Definition、Contract 片段或提示词时，保留实际确认的全部改动和措辞，不补写未讨论的字段。

`decision-record-mechanism` 约束支撑材料的篇幅，保留决定所需的条件、例外、理由、原样示例和用户指定材料。样本中明确标注用户未反对的推导及其依据约占条目正文一成，且包含接口选择等有用信息。保持 `guidance/skills/common.md` 的采纳、记录和来源标注规则，不另设重要性筛选。

### 已确认的工作指导

以下三处按确认的主体措辞和行为意图落实。对应的协议字段、选项与示例同步，生成面使用既有清单，不按文件名模式批量改写。

`guidance/skills/explore.md`：以一句话替换以 “Assess Declaration/Definition impact” 开头的句子，保留其后按需取得分解指导的规则。

> Discuss specific model edits during Explore when the user requests them or when resolving a design decision requires it.

`guidance/references/records/write.md`：在 “where each decision applies.” 后补充：

> Keep the Record concise. Preserve confirmed decisions in full, including the exact wording of confirmed edits. Limit supporting analysis and evidence to what the reader needs to understand the decisions.

`guidance/references/records/use.md`：替换区分 `changed.related` 和 `changed.reached` 的句子，清理依赖旧分类和阻塞判断的表述：

> Use `record status` to check whether the Semantic Model has changed. If it has, assess whether the changes affect recorded decisions before relying on them. After resolving any impact, refresh the baseline with `xirang record update <filename> --refresh-baseline`, with or without a patch. Use `record check` when format or references are uncertain.

### 用指纹判断变化，用提交追溯

`decision-record` 的 YAML 正文升为 `schemaVersion: 5`，删除 `relatedIdentities` 和文件尾的模型基准块，不另建快照文件。文件头沿用 `semanticModelFingerprint`，增加可选 `baseCommit`。前者标识实际工作区的有效语义，后者只记录捕获时该项目所在检出可取得的完整 Git 提交标识。没有 Git、尚无提交或无法取得提交时省略，不能沿用旧提交冒充新基准。只存提交无法识别未提交的模型变动；只存指纹则没有追溯线索。二者均不要求自动提交，也不保证提交能还原当时工作区。

现有第 4 版指纹按文件路径和字节计算，不能只把原来用于快速判断相等的比较当作语义比较。新建与刷新时从已解析的模型取得规范化的有效语义，排除路径、无语义顺序和 `title`、`contractFormat` 等退役元数据，保留有意义的 Section 顺序。迁移时保留历史指纹；无法据此确认语义一致时，提示 Agent 复核后显式刷新，不自动将迁移当作复核。此调整只涉及 Record，不改变 Candidate 和归档的历史校验。

`deterministic-operations` 和 `decision-record-operations` 分开报告确定性错误与模型变化。`xirang record status` 提供 `modelChanged` 和可用的 `baseCommit`，`xirang record check` 以 `checks.modelChanged` 报告同一判断。替换旧的 `drift`、`blocking`、`changed` 和 `checks.drift`，移除 `--reached`。CLI 无须恢复历史模型；Agent 可按需查 Git 或直接复核当前模型。无法判定实际影响时保留提醒，涉及用户意图的矛盾先裁决。模型损坏仍报错，不能归为未变化。

### 复核与更新分开

创建取当前基准。普通更新、改名、绑定、格式修复不刷新。复核时以当前完整决定和实际模型为准；无影响也可完成复核。若复核期间模型或决定又变，Agent 重新核实后再刷新。刷新表示 Agent 对本次复核负责，CLI 不证明 Agent 已完成语义判断。

`xirang record update <filename> --refresh-baseline` 无补丁只刷新，有补丁时在同一次受保护的写入中一并提交。支持原有 `--from` 和管道输入；仅刷新不等待交互输入，显式提供的无效补丁不能被当作无补丁。任何校验或写入失败均不得只提交一半。命令使用实际项目根而非其他检出的 HEAD，依照 `cli` 的文本、JSON 和诊断约定，在 Windows、macOS、Linux 上行为一致。

### 活动记录的迁移

遵循 `framework-identity` 和 `decision-record-operations` 的权限边界。新 CLI 拒绝旧格式，提示当前模板和受控修复入口。Agent 经 `xirang record repair` 取得原件和摘要，按现行模板提交完整候选；CLI 只核验保真、结构和原件未变，不生成迁移内容，不提供旧格式日常读写或迁移命令。

对现行第 4 版，保留文件名、上下文、绑定、条目标识与内容、性质、决定状态、已确认结构及原模型指纹，只变更版本和移除退役数据。旧记录没有可信提交时不填。修复比对保护仍有效的内容，不再要求候选携带已退役的基准块。不可核实、引用无效或原件已变时不覆盖，取得可靠依据或裁决后再处理。对本项目也须在切换新 CLI 时处理仍需使用的活动记录，包括本 Change 的绑定记录，避免因其仍是旧格式而无法完成交付校验。归档原件与已审阅的 Build 来源快照不原地改写；活动来源字节改变时按既有规则重新核对，不能沿用旧审阅结论清理新记录。

## Acceptance Criteria

- 对同一设计分别只确认行为、明确确认一段模型或提示词修改。前者无需逐项审阅 Contract，后者可从记录原样恢复；既有推导来源、数值、时序、例外和用户示例不丢失。检查生成指导与实际交接结果，不以大段英文完全相同代替行为证据。按 `guidance` 的「指导效果的评估」在相同模型与设置下对比多场景的重复表现，关注遗漏、额外确认、返工和可得的开销证据。
- 对同一决定，扩大无关模型内容后，记录的模型附加数据仍只有固定数量的标识；无对象、字段摘要、关联清单或外置快照。在新建或显式刷新后，仅删除退役字段不触发变化，修改有效 Definition 仍触发。无 Git、未提交的模型修改、只有代码提交、有效空模型及模型损坏分别得到符合约定的结果。
- 在模型 M1 记录 A，变为 M2 后只追加 B，变化仍可见且不单独阻塞检查。复核后单独刷新或连同补丁刷新均可清除提醒；无效补丁、读取失败、竞争写入不得只改变基准。结构错误和已确认结构与目标不符仍阻止相应校验。
- 对含绑定、不同决定状态和已确认结构的旧记录，验证拒绝普通读取、原件保护、Agent 迁移前后决定等价、未补造提交及未刷新原指纹；归档与 Build 历史不变。覆盖含空格的 Windows 项目路径和独立 Git 检出，路径定位与其他平台一致。
