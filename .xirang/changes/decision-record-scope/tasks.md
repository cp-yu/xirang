## Goals

- [x] G1: Explore 聚焦设计决策，Record 精简依据并完整保留确认的修改
  - Proposal: 让讨论和记录聚焦设计决策
  - Design: 在决策处结束探索
  - Design: 已确认的工作指导
  - Contract: `explore` / Section "分段确认复杂变更设计"
  - Contract: `explore` / Section "澄清 Element Definition 影响"
  - Contract: `design-exploration` / Section "确认适用设计"
  - Contract: `decision-record-mechanism` / Section "条目写入标准"
  - Contract: `decision-record-mechanism` / Section "Key Examples"
  - Verify: 对照生成指导与实际交接内容，核实仅确认方向时不逐项请求审阅或补写目标模型，用户要求或决策需要时能讨论具体修改。确认的修改、示例和约束可准确恢复，分析只保留必要依据，推导规则未变。

- [x] G2: 活动记录采用轻量格式，允许 Agent 受控迁移
  - Proposal: 让记录大小取决于决策内容
  - Design: 与已交付模型的衔接
  - Design: 用指纹判断变化，用提交追溯
  - Design: 活动记录的迁移
  - Contract: `decision-record` / Section "以条目与结构两部分表达确认内容"
  - Contract: `decision-record` / Section "保存相关 Semantic Model 基准快照"
  - Contract: `decision-record` / Section "标识已复核的模型状态"
  - Contract: `decision-record-operations` / Section "Business Logic"
  - Contract: `decision-record-operations` / Section "Key Examples"
  - Contract: `quality-collaboration-guidance` / Section "Key Examples"
  - Verify: 对照模型规模不同的同一记录、模板与迁移结果，确认不再保存快照、对象摘要或关联清单。区分真正的版本拒绝和无关格式错误，验证活动记录保真、竞争与失败保护、绑定、归档和 Build 来源留存；核实退役字段留在原件中，查询和更新差异不展示 Element 的 `title`。

- [x] G3: 模型变化由 Agent 复核，只有显式刷新才更新已有基准
  - Proposal: 让模型变化提醒持续到复核完成
  - Design: 用指纹判断变化，用提交追溯
  - Design: 复核与更新分开
  - Design: 已确认的工作指导
  - Contract: `deterministic-operations` / Section "返回记录校验与上下文变化"
  - Contract: `decision-record-operations` / Section "Business Logic"
  - Contract: `decision-record-operations` / Section "Key Examples"
  - Contract: `decision-record-mechanism` / Section "载入记录时同步当前设计依据"
  - Contract: `design-exploration` / Section "处理确定性影响"
  - Verify: 核对文本、JSON、文档与 Agent 指导一致；按 M1 到 M2 的验收场景验证普通更新保留提醒、两种刷新共同写入或完整失败。确认旧分类、字段清单、选项及变化本身导致的阻塞已消失，结构校验仍生效。区分历史指纹与刷新后的有效语义，核实仅清理退役字段、无 Git、不同检出、含空格路径、未提交修改、空模型与损坏模型的结果。

## Required Corrections

- [x] R1: 让 Build 入口与共享记录指导使用同一现行格式，并让跨版本测量分别使用对应版本的输入。
- [x] R2: 排除区域设置对 Record 语义指纹的影响，不改变 Candidate 与归档的历史校验。
- [x] R3: 对齐待发布的活动记录迁移、查询与刷新说明。
- [x] R4: 对同一具体设计补齐仅确认行为和明确确认修改的实际交接对照。
