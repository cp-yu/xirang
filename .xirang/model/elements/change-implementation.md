---
entity: element-declaration
identity: change-implementation
kind: element
parent: change-realization
title: Change Implementation
definition: Change Implementation 是 Change Realization 中落实 Change 并确认其结果的阶段。Agent 依据 Semantic Model、Semantic Delta 与 Change Plan 实施项目，并以独立 Review、Opt 机会检查及获授权的改进、主 Agent 的 Seal 声明形成进入 Closure 的质量依据。本阶段负责实现与验证，不更新正式 Semantic Model 或关闭 Change。
---

## Specification

### Section: 实现并独立验证目标状态

Change Implementation SHALL 由 Apply 依据 Expected Semantic Model 落实项目，并由 Verify 使用独立判断与可复现项目证据确认完整性、正确性和一致性。Apply 先在用户实际入口取得关键路径保证的证据，再加固其他情况并进入 change-level Review。普通实现完成后取得绑定已提交代码的独立 full-change Review；full-change Review 失败时，修正先经针对修正的 incremental Review，通过后再取得新的 full-change Review。full-change Review 通过后默认由独立干净上下文 Opt 只读发现机会，协调者再授权行为保持的改进或停止；纯措辞裁定按 Quality 写入 clarification 后，以澄清提交为首次 Opt 基线并照常默认检查。每批保留改动由协调者提交并记录真实交付；无改动检查也记录 delivered，not_performed 只用于确未运行。Seal 前，累计保留的 Opt 改动须通过独立全量或增量 Review，风险只决定范围；通过后继续改动须重新审查，既有缺陷修复仍须针对性 Review。

任务仅在验证完成或用户明确跳过后处置；常规审查须两组全部处置。关键路径可在合入前基于独立提交提前审查已完成目标，该提交的全部修正须处置。逐条记录实际提交与范围的独立意见，不替代对集成结果的验证和完整审查。主 Agent SHALL 在 Opt 前核实必需维度全部通过，Seal 前收齐所有仍有效委派、记录全部有效意见并解决发现，不按到达顺序或祖先关系推断解决。Quality 按 commit 关联检查 Opt 后 Review；允许受审提交为最后一次变更 Opt 的结果或其 Git 后继，Seal 绑定该通过审查的提交。clarification 只关联已通过审查的原提交与其措辞澄清提交，不构成独立 Review；基线 Review 仍关联原受审提交。主 Agent 声明 Seal 所绑定的版本可运行且预期通过适用测试。Quality 不保存代码快照、测试输出或工作区 fingerprint，不要求 Seal commit 匹配 HEAD 或工作区。只有基线 Review、适用后续 Review、明确 Opt 处置和 Seal 均满足时才具备默认交付归档的质量资格；quick 免 Seal 而不豁免模型与任务门禁。放弃留档不以完成实现为条件。

### Section: 不在本阶段更新正式模型

Change Implementation SHALL NOT 将 Semantic Delta 应用于正式 Semantic Model，也 SHALL NOT 关闭 Change。

- **Verify 完成**：基线及累计改动所需独立 Review 已通过，Opt 已记录真实交付或确未运行的理由，Seal 已记录主 Agent 对按 Quality 规则确定的提交的声明；Change 获得进入 Closure 的资格，尚未同步或归档。
