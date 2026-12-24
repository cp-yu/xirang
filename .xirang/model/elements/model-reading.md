---
entity: element-declaration
identity: model-reading
kind: element
parent: semantic-model
definition: "模型读取是 Agent 与 Subagent 围绕一个问题，在适用的 Semantic Model 中找到并读懂相关概念、关系和承诺的方法。它区分定位范围与取得完整语义，说明怎样判断依据是否充分、恢复对整体的理解，以及何时另读一个 Change 的 Expected Semantic Model。读取的目的由各自的工作决定。"
---

## Contract

### Section: 选择要读的模型

各阶段和 Subagent 的[工作指导](element:guidance)在各自的入口说明何时读、读哪个模型、要作什么判断。各阶段的 Agent 和提示词中已包含公共基础指导的 Subagent，在查找或解读模型前取得本指导。[Build](element:semantic-model-build) 在概括已有模型与选择构建起点前也要取得。

查询、搜索和影响分析遵循[标识与定位规则](element:model-structure)。查询 current Semantic Model 时，只从它取得模型语义，不因有活动 Change 或尚未建模而改读 Change。`arch outline`、`arch search` 和 `arch impact` 都不读取活动 Change、实现或 Git 证据，也不写项目文件。`arch search` 和 `arch impact` 还不读取 Semantic Delta。`arch search` 不创建、修改或删除任何文件。已有的内容按需取得原文；新增内容依据已确认的设计和 Change，不向 current Semantic Model 索取不存在的原文。

要了解一个活动 Change 改动后的语义，另读它的 [Expected Semantic Model](element:expected-semantic-model)。核对删除一个 Element 还要处理哪些依赖，使用[删除计划](element:arch-plan-remove)，可以明确指定要对照的活动 Change。

### Section: 从总览找到负责的承诺

围绕当前问题取得充分依据，不以通读整个模型为前提。

1. 从[总览](element:arch-outline)了解项目的组成，依据 Definition 选择相关分支，逐层展开。
2. 同时按主题查找层级没有指向的承诺。[字面检索](element:arch-search)只查 identity、Definition 和 Section 标题；查找 Contract 正文时，用环境中可用的检索工具在 `.xirang/model/` 内搜索。搜不到不代表模型没有规定。
3. 需要核实局部影响时，查询[影响范围](element:arch-impact)。不把查出的全部邻居都列入批量读取。
4. 对需要判断的 Element，包括主题检索找到的相关 Element，按稳定 identity 用 [arch query](element:arch-query) 取得完整 Declaration，加 `--contract` 读完它自己的 Contract。只有这样明确指定要读的 Element 和 Contract，命令才返回相应的完整语义。

如果所依赖的内容写在被引用的 Element 中，继续读完它的 Contract，沿引用追到依据所在。只是提及概念的链接不必跟读。只在引用或检索结果指向祖先时才读祖先的 Contract。

总览、检索和影响范围用于定位，可能只给出标识、层级、匹配证据或关系摘要。命令依据完整 Definition 检索和分析，按[结果与诊断](element:results-and-diagnostics)区分展示片段和完整原文。执行者不凭命中片段下结论，也不从名称、旧摘要或实现证据猜测缺失的语义。

扩大读取或批量查询前，说明要回答的具体问题，只查回答它所需的内容。能说清哪些承诺已经回答了问题、当前判断依赖哪些承诺时，停止展开。

### Section: 恢复整体理解与补读缺失内容

因上下文压缩、会话切换或其他原因丢失整体理解时，先重读总览，具体缺失的语义按 identity 查询。仅当这样仍不足以恢复整体理解，或要做全局诊断时，才用 `xirang arch outline --all --relationships --metamodel` 取得完整层级、Definition、Relationship 和 Metamodel。这里不含 Contract。

输出被截断时，缩小范围或分批取得缺失的内容，核实后再依赖。只并发执行相互独立的小查询，不输出过量的原始嵌套 JSON。

### Section: 读取活动 Change 的预期内容

由使用方触发这套独立的读取指导。Propose 在已有信息不足时按需取得，包括普通修订。Apply 准备实施、Reviewer 独立审查以及 Optimizer 获取目标语义时都要取得。

按当前问题选择范围最小的方式：

- 用 `xirang expected <change>` 查看改动索引和层级变化。
- 用 `xirang expected <change> <identity...>` 读取所选对象的完整预期内容；需要全部改动对象时用 `--all`，其中未改动的 Section 只标明标题和未改动状态。
- 需要检索包括未改动内容在内的完整模型时，用 `--export` 导出到指定的项目外目录。

为取得预期内容，不打开 Semantic Delta 文件，也不自行合并 current Semantic Model 的原文与 Semantic Delta。

### Section: 区分空模型与损坏的模型

CLI 在当前入口根据工作区和[模型来源](element:model-structure)判断状态，不要求另查目录或预检。

- 未初始化时，指出需要运行 `xirang setup`。
- 已初始化但没有语义内容时，集合查询成功返回空结果，不虚构 Project Root。CLI 提示可以依据授权的项目证据继续 Explore、记录用户确认，由 Propose 形成首个完整 Change，无须先 Build。明确请求某个 identity 时仍按不存在处理。空结果不授予写入权限。
- 已有语义内容且模型有效时，照常查询，不附空模型的引导。
- 已有来源损坏或不可用时，报告实际缺口，不给空模型的引导。只读探索可以说明限制后使用部分证据；记录、编译、写入语义或交付 Change 时，不能当作空模型绕过缺陷。

### Section: Key Examples

#### 没有命中，正文却有规定

`xirang arch search "兼容层"` 没有命中。Agent 再查 `.xirang/model/` 中的正文，发现规则写在负责该问题的 Element 的 Contract 里，读完该 Contract 再判断。

#### 检索指向祖先

某项目在 `project.root` 的 Contract 里写了上下文内容设计原则。修改一段提示词时，按主题检索命中这段正文。尽管通常不沿父级逐一读 Contract，Agent 这时要读完 `project.root` 的 Contract，依据其中的原则判断。

#### 同一条链接，两个问题

校验规则写明正文长不会产生诊断，并链接到 [Section](element:section) 说明长度不是划分依据。只判断校验是否会报告问题，读完校验规则所在的 Contract 就够了。要判断一段长正文是否应当拆开，还要读完 Section 的 Contract。
