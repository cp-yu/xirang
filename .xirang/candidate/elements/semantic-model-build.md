---
entity: element-declaration
identity: semantic-model-build
kind: element
parent: semantic-model
definition: "Semantic Model Build 是依据用户授权的范围和权威来源，构建或重建整个 Semantic Model 的过程。Agent 在隔离的 Candidate 中表达项目意图，经校验、独立语义审查和用户对精确版本的确认后，用它整体替换 current Semantic Model。Build 独立于通过 Change 演进模型的过程。"
---

## Contract

### Section: 确定探索范围和权威依据

Agent 开始 Build 时，请用户选择探索整个项目、代码与测试、文档与当前息壤内容，或自定路径与规则。由用户指定权威依据，无须逐一排定优先次序。允许查阅不等于认定为权威，不能默认采用代码、测试、文档、配置、Git 历史或 current Semantic Model 中的任一种。

同时检查当前环境能否使用 Subagent。可以使用时，询问用户后续委派使用哪个 LLM。并行探索有助于理解获授权的范围时，Agent 可以针对具体任务编写提示词，委派 Subagent 探索。

Agent 只在授权范围内依据指定来源形成模型。构建内容和本次要求写在隔离的 [Candidate](element:candidate) 工作区，不通过 Change 或 Semantic Delta 构建模型。所需的校验、用户裁决或精确版本授权未取得时，保持 `.xirang/model/` 不变。

### Section: 继续已有的 Candidate 或确定起点

进入 Build 时已有活动 Candidate，Agent 用 `xirang candidate status` 向用户说明起点和完整性状态，按需取得文件清单。请用户明确选择继续，或授权丢弃后重新初始化。选择继续时保留现有内容，跳过初始化。用户决定前不继续编写，也不替换。

在概括已有模型和选择起点前，取得[模型读取指导](element:model-reading)。开始新的 Candidate 时，已有 current Semantic Model 就请用户明确选择起点：

- **基于 current Semantic Model 构建。** 从 current Semantic Model 初始化 Candidate。
- **重新构建。** 从空白的三个语义分区开始，不预设 Project Root 的 identity、Kind 或项目定义。current Semantic Model 仍可被选为证据，但不复制到 Candidate。尚未建模时也可以从空白开始。
- **使用指定内容。** 只从用户授权的路径初始化，不推断其他起点路径。

起点确定后先执行 `xirang candidate init`，再把授权范围、适用的权威顺序、来源限制和当前要求写入 `.xirang/candidate/build.md`。独立的 Decision Record 可以先通过 CLI 建立，但不能提前写入尚不存在的 `build.md`，也不能代替范围、依据和精确版本的确认。

### Section: 编写前解决影响模型的选择

探索获授权的证据后，首次编写 Candidate 的模型内容前，解决所有会改变模型的未决选择。

开始这些决策和首次写入层级前，按[模型写作](element:model-authoring)规定的读取和失败处理规则取得 `decomposition` 指向的完整指导，再据此形成层级。CLI 只解析路径，不解释方法。

先按适用的权威顺序解决依据之间的冲突，以用户的当前要求为先。只有冲突会改变模型且无法按已有要求解决时，才请用户裁决。

再依次处理 Element 的 identity 与边界、层级、Metamodel、Contract 和 Relationship。如果多个方案都符合已有依据，但会使模型的这些内容不同，暂停相关编写，列出可行的有限选项，一次请用户裁决一项。

除全局权威顺序外，只有用户裁决、权威冲突的解决、非显然的证据选择和明确排除的实现事实，才在 `build.md` 中单独记录来源，写清决定、依据和影响范围。能够从全局权威唯一确定的语义不逐条重复记录。

### Section: 对照 Build 的决策记录

Build 用独立的 [Decision Record](element:decision-record) 维护设计，遵循共同的[写作](element:writing)与确认规则。

Agent 按 [Decision Record 的成文核对要求](element:decision-record)，逐项对照完整的最新记录与 Candidate，包括正反例的具体验收结果，先解决影响本次模型的待定决定、遗漏和矛盾。已排除和仅供参考的内容只保留必要依据。CLI [比对已确认的结构](element:candidate)，自然语言中的要求是否得到忠实表达由 Agent 判断。

没有记录来源时，Agent 核实原因并写入 `build.md`。用户明确豁免记录的，把豁免及其理由作为例外依据记下，供后续核对；本次没有规范性确认的，明确写明。不创建空记录，也不省略校验、独立审查和精确版本确认。

### Section: 按语义层编写完整模型

按[模型写作](element:model-authoring)组织和归并内容、划分 Section。在 `.xirang/candidate/` 的 `metamodel/`、`elements/` 和 `relationships/` 三个分区中，依次完成以下各层。Agent 每完成一层就检查这一层。

1. 写 Metamodel。
2. 写全部 Element Declaration 和层级，核对概念边界和各 Element 对父级的贡献。每个 Definition 都要完整表达概念及其边界；只换一种说法复述标题的，在进入 Contract 层之前修正。
3. 按[模型结构的文件与 Contract 要求](element:model-structure)在各自的 `elements/<identity>.md` 中编写 Element Contract，不另设 Contract 目录。缺少必需的 Contract 内容时，作为待解决的决策缺口处理，不另建笼统的 Element 代为承接。
4. 写 Relationship，与前面各层一起组成一个完整的 Candidate。

有意留待后续层补齐的中间状态，不要求通过完整的 Candidate 校验。

### Section: 从已有内容恢复语义

从旧版遗留文档或 current Semantic Model 恢复仍适用的行为时，Agent 根据语义逐段决定归属的 Element、层级和 Section。不按文件名、标题匹配或预设映射自动分配。

- Candidate 已覆盖的同义行为直接跳过。明确排除的行为不写进 Candidate。
- 不需改写的内容，Agent 可以直接复制。
- 需要改写或迁移词汇时，能使用 Subagent 就委派它完成，使用开始时用户选择的 LLM。环境没有 Subagent 时，Agent 用自身的 LLM 继续迁移，仍由 Agent 决定归属。

在 `build.md` 中分别记录已覆盖、新增和已退役内容的来源。

### Section: 保存本次确认所依据的记录快照

有记录来源时，把唯一适用的活动 Build Record 原样复制到 Candidate 的 `records/<原始文件名>`，保留文件名大小写、换行和全部原始字节，不从命令输出重写。

首次复制和中断后恢复都先核对来源、祖先目录、受管目录和目的文件。目录必须是真实目录，目的文件只能不存在或为同名普通文件。拒绝符号链接、路径逃逸和额外来源。已有快照与选定的来源标识不同时，先调和，不擅自替换。

只在核实过的目录内独占创建临时文件，写好后以重命名发布，不通过目的文件写入。失败或中断时保留活动来源。所需快照尚未取得时，不把预检结果提交审阅。

### Section: 校验后独立审查

Agent 用 `xirang candidate check --comparison` 只读[校验最终完整的 Candidate](element:candidate)，取得与 current Semantic Model 的比较。校验通过后、向用户呈现审阅摘要前，启动一个新的、上下文独立的只读通用 Subagent。提供审查入口与权威依据，不把编写者的完成声明当作证据。工具不能提供这种隔离委派时，暂停并报告缺失的能力，不改由编写者自查，也不宣称审查已通过。

Subagent 自行读取 `candidate.yaml`、`build.md`、三个分区、权威来源、必要证据与校验结果，审查授权、完整性和语义正确性，包括：

- 层级是否一致遵循选定的分解指导。同一组同级 Element 不混用不相容的职责、生命周期、部署或实现维度。
- 每个 Definition 是否完整，是否混入 Contract 或实现语义，与父级、子级或同级是否重复、冲突或发生边界漂移。两个 Element 无法区分概念范围，属于阻塞问题。
- 恢复的内容是否符合当前行为，是否把退役词汇或已记录的排除项当成现行要求。把已排除的行为写成要求，属于阻塞问题。
- 对本次新写或修改的 Contract，另查两项：Section 按机制划分；示例只写在 `Key Examples` 中，不插在规则正文里，且增加信息并符合其余承诺。原样沿用的 Contract 不因这两项单独构成阻塞问题。

只有 `BLOCKER` 或 `HIGH` 发现使审查结论为 `FAIL`。Agent 修正 Candidate，或回到影响模型的选择，请用户裁决。没有这两级发现时结论为 `PASS`。措辞偏好或非阻塞的样式意见不触发修正和重新审查。

### Section: 确认和提升同一个版本

完整 Candidate 通过校验与独立审查后，Agent 在请求用户确认前、用户确认后即将提升前，分别核对版本：

1. 重新运行 `xirang candidate check --json`，要求校验通过，审阅摘要 `reviewDigest` 与独立审查时一致。第二次核对时，还要与用户确认的摘要一致。
2. 有记录快照时，按快照的精确文件名核对活动来源的原始字节。来源缺失、不可读或不一致就停止，先调和来源，按需重新复制，再校验、独立审查和请求确认。

无论有没有记录，无论修改者是谁，只要已知 Candidate 被改动、复检失败或摘要不同，先前的审查与用户确认就失效。重新校验通过后，另启全新上下文的 Subagent 独立审查，不恢复原审查上下文。每次改动都如此处理。用户手动编辑不算确认。

第一次核对通过后，Agent 向用户呈现 Candidate、与 current Semantic Model 的比较、审查信息及 CLI 返回的审阅摘要，请用户明确授权提升这一精确版本。只有取得授权且第二次核对也通过，Agent 才调用 [Candidate 的提升命令](element:candidate)整体替换 current Semantic Model 并保留历史。校验和提升都通过 CLI 执行，不手工代做。

### Section: 提升后的完成检查

CLI 提升成功后，Agent 依次检查：

1. `xirang candidate status` 显示已没有活动 Candidate。
2. `.xirang/model/` 下的 `metamodel/`、`elements/` 和 `relationships/` 都是真实目录，即使分区为空也不例外。
3. 运行 `xirang arch check`，[校验](element:model-structure)通过。
4. 可读的内容与已确认的模型完整一致，未保留 Candidate 以外的旧内容。
5. 按 [Candidate 的提升规则](element:candidate)核实历史和活动来源的清理结果。有记录快照时，核实历史中保留了审阅版本的原名和原始字节，current Semantic Model 中没有快照。

全部满足才报告 Build 完成。校验通过但有警告时，报告警告，仍可完成。

任何后置条件不满足，都要说明提升本身是否成功、哪项检查失败、current Semantic Model 和 Candidate 各是什么状态。不宣称完成，不自动再次提升。

### Section: Key Examples

#### 缺少委派能力

环境没有 Subagent。Agent 自行继续改写需要迁移的旧版遗留文档；即使随后 CLI 校验通过，也只能进行到独立审查之前，不能用自己的审查代替。

#### 复制前中断

已经选定 Build Record，复制前中断。即使预检已有有效摘要，恢复后也要核对原始来源、安全完成复制，用带快照的版本重新校验，不能让用户据原摘要授权。

#### 审阅期间活动记录变化

独立审查通过后，用户修改了活动记录。即使 Candidate 和摘要未变，Agent 也要暂停请求确认或提升，调和新版本，再审查和确认。

#### 只改了元数据

用户只编辑了已审查的 `candidate.yaml`。重新校验得到另一个摘要，即使模型正文未变，也要重新独立审查并取得对新摘要的确认。

#### 提升成功却仍有活动 Candidate

CLI 已报告提升成功，后续状态查询仍显示 Candidate 活动。Agent 报告这两个结果和 current Semantic Model 状态，不重复提升，也不报告 Build 完成。
