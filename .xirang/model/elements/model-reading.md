---
entity: element-declaration
identity: model-reading
kind: element
parent: semantic-model
definition: 模型读取是 Agent 与 Subagent 从工作目标出发，在适用的 Semantic Model 及其明确指向的规范中发现、取得和辨识项目知识的过程。它包括建立整体认识、按当前判断展开内容、补足依据，以及评价知识获取的充分性与成本。
---

## Contract

### Section: 选择要读的模型

[工作指导](element:guidance)在各阶段和角色的入口说明读取时机、适用的模型与判断目的。Agent、Reviewer 和 Optimizer 在查找或解读模型前取得共用的模型读取指导。[Build](element:semantic-model-build) 在概括已有模型与选择构建起点前也要取得。

查询、搜索和影响分析遵循[标识与定位规则](element:model-structure)。查询 current Semantic Model 时，只从它取得模型语义，不因有活动 Change 或尚未建模而改读 Change。了解一个活动 Change 改动后的项目时，选择它的 [Expected Semantic Model](element:expected-semantic-model)。

- [总览](element:arch-outline)默认不读取活动 Change。要查看预期内容，须显式指定 Change。核对删除一个 Element 还要处理哪些依赖时，[删除计划](element:arch-plan-remove)也可指定活动 Change。每次调用独立选择来源。
- `xirang arch query`、`xirang arch search` 和 `xirang arch impact` 只查 current Semantic Model，不读取活动 Change 或 Semantic Delta。设计中的新增内容依据已确认的设计和 Change 判断，不向 current Semantic Model 索取尚不存在的原文。
- 总览、搜索和影响分析不读取项目实现或 Git 证据，不写项目文件。搜索不创建、修改或删除任何文件。

### Section: 从总览找到负责的承诺

Agent、Reviewer 和 Optimizer 各自在依据模型作项目判断前完整读取适用模型的默认总览。默认总览从 Project Root 展开到项目的默认深度，包含已有的根 Contract。按所作判断选择来源，不固定读取两份。实现 Subagent 和 Experimenter 按任务需要取得知识。

息壤提供结构化、可编程的访问方式。让读者从 Definition 看出 Element 涵盖什么，能展开分支，也能一次浏览一个或多个 Element 的 Definition 和全部 Section 标题，按需查看示例标题与正文。标题和 Definition 可以提示值得读什么，单凭这些线索不能认定已读得充分。只为高频且有明确收益的读法提供专门的 CLI 支持，其余由执行者按问题组织。基本能力不依赖外部语义检索。

执行者可将 CLI 查询与适合当前问题的可用工具组合。不要求逐层展开或每次按主题检索。每次扩大读取或批量查询都围绕具体问题，控制范围。

- 在 current Semantic Model 中，[字面检索](element:arch-search)只查 identity、Definition 和 Section 标题。查正文可在 `.xirang/model/` 内检索。[影响分析](element:arch-impact)给出邻接，不表示所有邻居都要读。[指定 Element 查询](element:arch-query)按 identity 给出完整 Declaration，加 `--contract` 取得各自完整的 Contract。
- 阅读每个相关 Element 的范围由当前判断决定，祖先也一样。引用承担部分答案时，沿引用取得相应依据；只提及概念的链接不必跟读。命令依据完整 Definition 检索和分析，按[结果与诊断](element:results-and-diagnostics)区分片段和原文。读者不凭命中片段下结论，不从名称、旧摘要、残余对话或实现猜测缺失的语义。

### Section: 恢复整体理解与补读缺失内容

同一执行者可以复用自己上下文中仍然完整、适用且最新的默认总览。需要总览而无法复用时，单独运行 `xirang arch outline` 并直接读完结果。读取 Expected Semantic Model 时，每次查看总览或展开分支都指定 `--change <name>`。复用指导不等于总览仍然有效，其他执行者读过也不能代替自己读取。

上下文压缩或会话切换后缺少整体认识时，从适用总览恢复；仅缺局部语义时，按 identity 补读。工具截断了需要的输出时，缩小范围或分批补齐，核实后再依赖。只并发执行相互独立的小查询，不输出过量的原始嵌套 JSON。

### Section: 读取活动 Change 的预期内容

由使用方触发这套独立的读取指导。Propose 在已有信息不足时按需取得，包括普通修订。Apply 准备实施、Reviewer 独立审查以及 Optimizer 获取目标语义时都要取得。

从 Expected Semantic Model 的默认总览开始。改动索引不能代替总览。需要进一步了解改动或具体语义时，按当前问题选择范围最小的方式：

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

`xirang arch search "兼容层"` 没有命中。Agent 查 `.xirang/model/` 中的正文，发现兼容要求和例外，取得两者后再判断是否可以删除旧入口。

#### 从 Definition 发现上层原则

修改 CLI 输出时，总览中 `context-design-principles` 的 Definition 就表明它的原则适用于命令结果。即使没有其他引用或检索命中，读者也可直接展开这个祖先，核对适用原则。

#### 同一条链接，两个问题

校验规则写明正文长不会产生诊断，并链接到 [Section](element:section) 说明长度不是划分依据。只判断是否会因长度而报告问题，校验规则已给出答案。要判断一段长正文是否应当拆开，还要取得 Section 的划分依据。

#### 不展开邻居不等于没有关系

判断 `xirang arch impact` 的零深度查询是否继续展开邻居时，深度规则已经足够。若要据此把关系总数写成 0，还要核实[计数范围](element:arch-impact)。两个起点之间已有的关系仍计入；只读了深度规则，即使碰巧查到 0 条，依据也不充分。

### Section: 当前判断需要的充分依据

判断一项知识是否必要，看缺少它能否改变当前判断。取得的知识与完整的 Semantic Model 及其明确指向的适用规范提供同等的判断依据，才算充分。既不放过应排除的选择，也不额外排除允许的选择；条件、例外、保证和仍须用户决定的事项都不变。判断结果碰巧相同不足以证明这一点。

Change 提供起点，不限定需要读的 Element。随着方案形成、成文、实施和验证，在作出相应判断之前按需补充知识。无需预先加载整个模型，也不把[完整规范的组织单位](element:element-contract)当成每次读取的最小单位。

已有内容答不了问题、判断依赖没有依据的前提，或已有线索尚未核实且可能改变判断时，继续调查。无法合理取得决定性依据时，收窄结论或指出缺口。没发现限制不等于不存在限制。依据充分即可使用，不另设停止检查。推荐或采用方案前仍须[主动寻找可能推翻方案的约束和反例](element:explore)，分别核实项目意图是否允许、实践中能否做到。不要求每次检索都做反证或重新调查整个范围。

### Section: 怎样评价知识获取的改进

息壤评价模型组织、查询能力或工作指导对知识获取的影响时，根据用户目标、具体方案和完整规范独立确定情境所需的判断，包括被评价者没有想到的判断。分别核实是否发现这些问题、是否在判断前取得必要依据、有无足以改变判断的遗漏，以及实际成果是否满足项目意图。工具处理过的内容未必进入了执行者的上下文；取得、辨识与运用依据是不同的事。

以充分性为正确性要求，尽量降低获取、辨识和使用成本。按[行为对照的要求](element:guidance)比较全任务的累计输入、输出与缓存、工具调用、交互轮次、耗时、补查和返工。为辨识相关性而读、最终未用的内容未必是浪费。可靠性相当时优先选择整体成本较低的方式；明显提高可靠性可以多付相称的成本，节省不能抵消决定性遗漏。

题目、样本量、预算和评分方法按评价需要决定，不要求项目在日常工作中报告判断清单、知识清单、覆盖率或停止理由。
