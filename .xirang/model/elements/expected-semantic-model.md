---
identity: expected-semantic-model
parent: semantic-delta
definition: Expected Semantic Model 是 current Semantic Model 与一个活动 Change 的 Semantic Delta 共同确定的完整模型。它表达该 Change 交付后项目应该是什么，供用户和 Agent 查看改动、理解改动后的语义或检索整个模型。它是从两者推导的结果，不是另一份 Change 制品。
---

## Contract

### Section: Key Examples

#### 从空模型读取第一个 Change

项目已初始化但没有语义内容。活动 Change 新增定义和 Contract 完整的唯一 Project Root。有效的预期模型包含它，而当前模型仍为空；差异全为 `ADDED`。

#### 空 Delta 和无效 Delta

有效基准上只有 `.delta-noop` 时，预期模型与当前模型相同，差异摘要为空，各项计数为零。Delta 同时新增和移除同一类别、同一标识的对象时，读取预期内容失败；文本模式的标准输出为空，错误流报告冲突，JSON 模式只报告失败和诊断，不含模型数据。

### Section: 完整预期语义与适用边界

对同一份 current Semantic Model 和同一个活动 Change，按 [Semantic Delta](element:semantic-delta) 的规则确定唯一的完整结果。包括所有仍然适用的未改内容，移除的对象不再存在。Change Plan 表达本次演进的约定，不能用它补足预期模型。记录、任务、实施代码或导出的快照都不参与合成。

只有来源可用、操作和前提合法、合成后的完整模型通过[校验](element:model-structure)时，才能以它作为实施、审查、[绑定结构核对](element:decision-record)与交付的语义依据。模型有效不代表整个 Change 已通过校验或获准交付。

### Section: 取得与识别失败

通过[模型读取](element:model-reading)取得所需预期语义。需要了解相对当前内容改了什么时，查看[实际差异](element:model-diff)。外部工具的[微调](element:semantic-delta)改变的是 Delta，不直接写入 current Semantic Model。

指定的 Change 不存在或已归档时，非零退出并列出可用的活动 Change。基准不可用、Entry 冲突或完整结果无效时，按[结果与诊断](element:results-and-diagnostics)指出实际问题，不提供部分模型、差异或快照。
