## Why

`guidance-defaults-and-review-delegation` 中，Agent 两次在没有查清旧规则引入理由时就建议保留或删除它（子代理等待预算、Optimizer 的 `changeDir`），用户追问后才查到来源；同一 Change 的 8 处“旧要求仍在别处生效”全部由 Reviewer 发现，其中 4 处在目标 Contract、5 处在实际加载的指导或测试中。另外，2026-10 以来 45 个归档 Change 只有 2 个维护了 Relationships，起草指导明确禁止从 Contract 推出结构，模型关系因此长期缺失，无法用于查找影响范围。

## What Changes

- common 的决策分级：事实类包含“现有内容为何被引入、该理由是否仍成立”，用当时的需要及这项内容如何满足它说明理由（仅在决定依赖它时）；建议去留须有支持当时需要及满足方式的证据；证据不足时指出缺少的事实。向用户提问时说明所涉现有约束为何被引入。
- 模型写作指导（`model/authoring.md`）：要求变更迁移、收归、替换或删除一项要求时，查找仍陈述旧要求的 Contract 并一并修订；Contract 建立或取消联系时增删 Relationship；在变更触及处局部维护过时或不完整的 Declaration、Contract 与 Relationship，可由已确认意图确定的直接修正并披露，其余交用户决定本次纳入或延后。
- Propose 起草与收尾：结构影响去掉冗余表述，删除“不得从 Contract 变更推出结构变化”；收尾复核修订决定的全部目标态出现位置时，包括 Delta 未改动的 Contract 文字，只有 Plan 保留准确的历史描述。
- 代码退役指导：触发条件统一为“现有职责全部或部分不再属于其当前实现位置”；新增要求沿按旧、新要求行事的每个角色或组件的实际入口，检查旧要求是否仍在 diff 之外的位置生效，并验证新旧要求会产生不同动作的场景。Apply 在选择实现前和送审前自查时使用同一触发条件；送审结论须有决定该场景结果的实际加载或运行内容为依据，未查完时指出缺口。Reviewer 独立核查。
- 不新增 CLI，不全量补齐现有 Relationships。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `skill-generation`: common 决策分级中事实类与用户裁决说明的内容；Apply 读取退役指导的条件；新增判断旧约束去留前查清引入理由的验收案例。
- `agent`: Agent 处理待决事项时事实类包含引入理由；决策分级的判定标准与问法改为只由 common 维护，Agent Contract 保留职责层面的概括。
- `authoring-conventions`: 模型演进中查找仍陈述旧要求的 Contract、由 Contract 推出 Relationship、局部维护触及处的过时内容；新增旧要求残留的验收案例。
- `post-propose-validation`: 计划一致性复核检查修订决定出现位置的范围包含 Delta 未改动的 Contract 文字，历史描述只在 Plan 保留；呈现给用户的条件改为共享决策分级中的用户裁决。
- `propose`: Contract-only Change 与 Definition 的关系改为按局部维护规则处理。
- `propose-workflow`: 无结构变化的判断不再排除由 Contract 推出的 Relationship。
- `snack-workflow`: 结构影响包含由 Contract 推出的 Relationship 变化。
- `references-home`: 代码退役指导的读取条件与旧位置检查内容；新增旧指导残留的验收案例。
- `apply`: 退役判断的触发条件与旧位置检查。
- `apply-role`: Apply Role 负责对齐仍给出旧要求的位置。
- `reviewer`: 读取退役指导的条件与旧位置核查。

### Architecture Source

#### Added Elements

None

#### Modified Elements

None

#### Removed Elements

None

#### Architecture Relations

None

## Impact

- 指导源：`guidance/skills/common.md`、`guidance/references/model/authoring.md`、`guidance/references/propose/drafting.md`、`guidance/references/propose/closing.md`、`guidance/references/apply/implementation.md`、`guidance/references/implementation/code-retirement.md`、`guidance/agents/reviewer.md`，以及刷新后的生成工作面。
- 测试：生成器确定性测试随需要调整；改动涉及的提示词措辞断言删除。
