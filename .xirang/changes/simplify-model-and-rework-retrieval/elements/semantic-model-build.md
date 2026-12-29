---
identity: semantic-model-build
---

## MODIFIED Sections

### Section: 继续已有的 Candidate 或确定起点

进入 Build 时已有活动 Candidate，Agent 用 `xirang candidate status` 向用户说明起点和完整性状态，按需取得文件清单。请用户明确选择继续，或授权丢弃后重新初始化。选择继续时保留现有内容，跳过初始化。用户决定前不继续编写，也不替换。

在概括已有模型和选择起点前，取得[模型读取指导](element:model-reading)。开始新的 Candidate 时，已有 current Semantic Model 就请用户明确选择起点：

- **基于 current Semantic Model 构建。** 从 current Semantic Model 初始化 Candidate。
- **重新构建。** 从空白的两个语义分区开始，不预设 Project Root 的 identity 或项目定义。current Semantic Model 仍可被选为证据，但不复制到 Candidate。尚未建模时也可以从空白开始。
- **使用指定内容。** 只从用户授权的路径初始化，不推断其他起点路径。

起点确定后先执行 `xirang candidate init`，再把授权范围、适用的权威顺序、来源限制和当前要求写入 `.xirang/candidate/build.md`。独立的 Decision Record 可以先通过 CLI 建立，但不能提前写入尚不存在的 `build.md`，也不能代替范围、依据和精确版本的确认。

### Section: 编写前解决影响模型的选择

探索获授权的证据后，首次编写 Candidate 的模型内容前，解决所有会改变模型的未决选择。

开始这些决策和首次写入层级前，按[模型写作](element:model-authoring)规定的读取和失败处理规则取得 `decomposition` 指向的完整指导，再据此形成层级。CLI 只解析路径，不解释方法。

先按适用的权威顺序解决依据之间的冲突，以用户的当前要求为先。只有冲突会改变模型且无法按已有要求解决时，才请用户裁决。

核实 Element 的 identity 与边界、层级、Contract、Relationship Kind 和 Relationship 的有关选择。如果多个方案都符合已有依据，但会使模型的这些内容不同，暂停相关编写，列出可行的有限选项，一次请用户裁决一项。

除全局权威顺序外，只有用户裁决、权威冲突的解决、非显然的证据选择和明确排除的实现事实，才在 `build.md` 中单独记录来源，写清决定、依据和影响范围。能够从全局权威唯一确定的语义不逐条重复记录。

### Section: 按语义层编写完整模型

按[模型写作](element:model-authoring)组织和归并内容、划分 Section。在 `.xirang/candidate/` 中依照[模型记法](element:model-structure)按以下依赖顺序编写，每完成一步都检查相应内容：

1. 写全部 Element Declaration 和层级。在编写 Contract 前独立审阅每个 Definition 的完整性、概念边界和对父级的贡献。与父级、子级或同级冲突，或只换一种说法复述标题的，先修正。
2. 在各自的 Element 文件中写全部 Contract。缺少必要的规范时，作为待解决的决策缺口处理，不另建笼统的 Element 代为承接。
3. 将每个 Relationship Kind 的定义和它的全部实例一起写入 `relationships/`。

后续步骤发现缺陷时，修正并复核受影响的内容，不重写无关内容。有意留待后续补齐的中间状态不要求通过完整的 Candidate 校验。上述顺序只约束撰写，不规定思考过程或层级的遍历顺序。

### Section: 校验后独立审查

Agent 用 `xirang candidate check --comparison` 只读[校验最终完整的 Candidate](element:candidate)，取得与 current Semantic Model 的比较。校验通过后、向用户呈现审阅摘要前，启动一个新的、上下文独立的只读通用 Subagent。提供审查入口与权威依据，不把编写者的完成声明当作证据。工具不能提供这种隔离委派时，暂停并报告缺失的能力，不改由编写者自查，也不宣称审查已通过。

Subagent 自行读取 `candidate.yaml`、`build.md`、两个分区、权威来源、必要证据与校验结果，审查授权、完整性和语义正确性，包括：

- 层级是否一致遵循选定的分解指导。每个子级是否精化父级，有值得独立理解的规范内容。
- 每个 Element 的 Definition 是否完整，是否混入 Contract 或实现语义，与父级、子级或同级是否重复、冲突或发生边界漂移。两个 Element 无法区分概念范围，属于阻塞问题。
- 关系定义是否说清含义、端点职责和共同约束，实例是否准确表达语义。
- 恢复的内容是否符合当前行为，是否把退役词汇或已记录的排除项当成现行要求。把已排除的行为写成要求，属于阻塞问题。
- 对本次新写或修改的 Contract，另查两项：Section 按机制划分；示例只写在 `Key Examples` 中，不插在规则正文里，且增加信息并符合其余承诺。原样沿用的 Contract 不因这两项单独构成阻塞问题。

只有 `BLOCKER` 或 `HIGH` 发现使审查结论为 `FAIL`。Agent 修正 Candidate，或回到影响模型的选择，请用户裁决。没有这两级发现时结论为 `PASS`。措辞偏好或非阻塞的样式意见不触发修正和重新审查。

### Section: 提升后的完成检查

CLI 提升成功后，Agent 依次检查：

1. `xirang candidate status` 显示已没有活动 Candidate。
2. `.xirang/model/` 下的 `elements/` 和 `relationships/` 都是真实目录，即使分区为空也不例外。
3. 运行 `xirang model check`，[校验](element:model-structure)通过。
4. 可读的内容与已确认的模型完整一致，未保留 Candidate 以外的旧内容。
5. 按 [Candidate 的提升规则](element:candidate)核实历史和活动来源的清理结果。有记录快照时，核实历史中保留了审阅版本的原名和原始字节，current Semantic Model 中没有快照。

全部满足才报告 Build 完成。校验通过但有警告时，报告警告，仍可完成。

任何后置条件不满足，都要说明提升本身是否成功、哪项检查失败、current Semantic Model 和 Candidate 各是什么状态。不宣称完成，不自动再次提升。
