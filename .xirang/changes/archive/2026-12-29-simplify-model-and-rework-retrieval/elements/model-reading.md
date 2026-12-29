---
identity: model-reading
---

## MODIFIED Sections

### Section: 选择要读的模型

[工作指导](element:guidance)在各阶段和角色的入口说明读取时机、适用的模型与判断目的。Agent、Reviewer 和 Optimizer 在查找或解读模型前取得共用的模型读取指导。[Build](element:semantic-model-build) 在概括已有模型与选择构建起点前也要取得。

[层级总览](element:model-outline)、[完整读取与内容检索](element:element-retrieval)、[直接关系、正文引用及关系声明查询](element:direct-connections)和[图邻域](element:model-neighborhood)共用 `xirang model` 下七个独立入口，按[类别与标识](element:model-structure)定位。不把 `relationships`、`metamodel` 等合法的 Element 标识当作查询方式。

- 每次调用默认只读 current Semantic Model，不因它为空或已有活动 Change 而切换来源。指定 `--change <name>` 时只读该活动 Change 的完整、有效的 [Expected Semantic Model](element:expected-semantic-model)。包含未改动内容，不含已移除项。选择来源不改变检索方式和结果含义。读取当前模型不读取活动 Change。检索不读取项目实现或 Git 证据，也不以 Candidate 或历史作为替代来源。尚未写入模型的设计以已确认的决定为准，不向当前模型索取尚不存在的原文。
- 每次检索都依据本次选定的模型、有效配置和参数独立取得结果，不依赖此前的检索或会话状态。输入不变时，结果及其顺序确定。检索不修改项目文件，不持久化缓存、索引、指纹、会话状态或报告。
- 默认文本和 `--json` 都标明模型来源，选用 Change 时给出它的名称。按[结果与诊断](element:results-and-diagnostics)保持内容、范围、顺序和诊断一致。所选模型无效，包括缺少 Contract 或 Section 正文为空时，非零退出，不给部分模型结果，不回退。用 `xirang model check` 诊断当前模型。
- 明确指定的模型对象标识必须存在于所选模型的相应类别。一项未知就拒绝整批，不返回其余项。Element 未知时以 `ELEMENT_UNKNOWN` 指出标识，给出可用的相近标识并提示用 `xirang model search-elements` 查找。

[模型差异](element:model-diff)比较两种来源，[快照](element:model-snapshot)导出一份完整模型，[删除计划](element:element-removal-plan)分析依赖，各按自己的目的处理，不用普通检索的结果代替。

### Section: 从总览找到负责的承诺

Agent、Reviewer 和 Optimizer 各自在依据模型作项目判断前完整读取适用模型的默认总览。默认总览从 Project Root 展开到项目的默认深度，非空时包含完整根 Contract。按所作判断选择来源，不固定读取两份。实现 Subagent 和 Experimenter 按任务需要取得知识。

息壤提供结构化、可编程的访问方式。让读者从 Definition 看出 Element 涵盖什么，能展开分支，也能一次浏览一个或多个 Element 的 Definition 和全部 Section 标题，按需查看示例标题与正文。标题和 Definition 可以提示值得读什么，单凭这些线索不能认定已读得充分。只为高频且有明确收益的读法提供专门的 CLI 支持，其余由执行者按问题组织。基本能力不依赖外部语义检索。

执行者可将 CLI 查询与适合当前问题的可用工具组合。不要求逐层展开或每次按主题检索。每次扩大读取或批量查询都围绕具体问题，控制范围。

- 用[内容检索](element:element-retrieval)寻找线索，阅读具体 Element 时可对完整返回按 Section 或示例标题二次筛选。连接只是线索，是否受影响取决于具体语义，不表示所有邻居都要读、修改或验证。
- 阅读每个相关 Element 的范围由当前判断决定，祖先也一样。引用承担部分答案时，沿引用取得相应依据；只提及概念的链接不必跟读。命令依据完整 Definition 检索和分析，按[结果与诊断](element:results-and-diagnostics)区分命中行与完整内容。读者不凭命中行下结论，不从名称、旧摘要、残余对话或实现猜测缺失的语义。

### Section: 恢复整体理解与补读缺失内容

同一执行者可以复用自己上下文中仍然完整、适用且最新的默认总览。需要总览而无法复用时，单独运行 `xirang model show-outline`（预期来源用 `xirang model show-outline --change <name>`）并直接读完结果。读取 Expected Semantic Model 时，每次检索，包括展开分支，都指定 `--change <name>`。复用指导不等于总览仍然有效，其他执行者读过也不能代替自己读取。

上下文压缩或会话切换后缺少整体认识时，从适用总览恢复；仅缺局部语义时，按 identity 补读。工具截断了需要的输出时，缩小范围或分批补齐，核实后再依赖。只并发执行相互独立的小查询，不输出过量的原始嵌套 JSON。

### Section: 读取活动 Change 的预期内容

两种来源的读取指导由 `.xirang/references/model/context.md` 统一提供。Propose 在已有信息不足时按需取得预期语义，包括普通修订。Apply 准备实施、Reviewer 独立审查以及 Optimizer 取得目标语义时从 Expected Semantic Model 的默认总览开始。按各自职责取得差异摘要和判断所需的完整依据，不一律要求两个总览或差异摘要。

差异摘要不能代替总览，实际变化不能代替完整规范。按问题决定进一步读取范围，包括没有改变的依赖。外部工具需要完整文件时才导出快照。为取得预期内容，不打开 Semantic Delta 文件，也不自行合并 current Semantic Model 的原文与 Semantic Delta。

### Section: Key Examples

#### 命中一行不等于读到全部条件

`xirang model search-elements "兼容层"` 命中一条要求。同一 Section 还有没有这个词的例外。Agent 取得两者后再判断是否可以删除旧入口。

#### 从 Definition 发现上层原则

修改 CLI 输出时，总览中 `context-design-principles` 的 Definition 就表明它的原则适用于命令结果。即使没有其他引用或检索命中，读者也可直接展开这个祖先，核对适用原则。

#### 同一条链接，两个问题

校验规则写明正文长不会产生诊断，并链接到 [Section](element:section) 说明长度不是划分依据。只判断是否会因长度而报告问题，校验规则已给出答案。要判断一段长正文是否应当拆开，还要取得 Section 的划分依据。

#### 不展开邻居不等于没有关系

判断 `xirang model show-neighborhood` 的零跳查询是否继续展开邻居时，跳数规则已经足够。若要据此把关系总数写成 0，还要核实[计数范围](element:model-neighborhood)。两个起点之间已有的关系仍计入；只读了跳数规则，即使碰巧查到 0 条，依据也不充分。
