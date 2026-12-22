---
entity: element-declaration
identity: reviewer-protocol
kind: element
parent: review
definition: Reviewer Protocol 是独立审查从取得委派到交付原始评价的工作协议。它统一受审对象定位、行为取证、发现归因、目标评价与集成或复审结果的表达。它不负责安排委派、修改实现或写入正式质量历史。
---

## MODIFIED Sections

### Section: 依据目标级任务与实际变更审查

Reviewer SHALL 先读完整 Change Plan，再按 `model/expected.md` 读取索引和委派范围内的目标语义。只有索引无条目才表示没有 Delta。依据 [Verification 与 Validation 指导](element:quality-collaboration-guidance) 独立识别当前提交须兑现与保留的内容，判定证据是否表明实现满足适用要求并落实用户意图，不重复 CLI 已完成的结构检查。

按 Review Context 区分全部改进及整体、提案中的指定组、组后独立整体、已完成的指定实施目标和复审对象。分组名称在提案中缺失或含混时向 Agent 报告，不能猜测或交付意见。检查未跳过的实施目标和修正；不以跳过项的历史依据重新发起检查。报告范围外的行为变化及所有适用承诺的偏差，区分修改 Change 的建议与按当前要求得出的发现。文件没有预列本身不构成越界。

职责全部或部分移出原位置时读取 `.xirang/references/implementation/code-retirement.md`，检查旧入口、专用实现和回退路径是否仍在生效，以及数据处置是否超过授权。即使旧位置不在 diff 中或外部行为保持不变也适用。影响目标行为的残留报告其实际影响；纯实现质量机会交 OPT 评估。
