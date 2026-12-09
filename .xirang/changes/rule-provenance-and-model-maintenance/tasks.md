## Goals

- [x] G1: 判断已有内容去留依赖其来历时，Agent 先查引入理由及其是否仍成立；向用户提问时说明所涉约束为何被引入
  - Contract: `skill-generation` / Section "Business Logic"
  - Contract: `skill-generation` / Section "Key Acceptance Cases"
  - Contract: `agent` / Section "不替代用户授权"
  - Verify: 生成的 common 第 1、3 类使用当时的需要及该内容如何满足它说明引入理由；S1 改前改后对照中，改后 Agent 在提出选择前查到并指出支持等待预算引入理由的来源，第一次提问即区分单次读取超时与终止授权；未约定提醒时可省略另约提醒选项，结果与限制随证据报告。
- [x] G2: 模型写作指导要求查找仍陈述旧要求的 Contract、随 Contract 增删 Relationship、在触及处局部维护；Propose 起草与收尾去掉禁止推出结构的旧表述并扩大出现位置检查
  - Contract: `authoring-conventions` / Section "模型演进中的目标表达"
  - Contract: `authoring-conventions` / Section "Key Acceptance Cases"
  - Contract: `post-propose-validation` / Section "计划一致性复核"
  - Contract: `propose` / Section "编写完整 Definition 目标态"
  - Contract: `propose-workflow` / Section "Propose 在架构 delta 前 reconcile architecture scope"
  - Contract: `snack-workflow` / Section "Snack 独立判断 Architecture Source impact"
  - Verify: 三条规则只在 `model/authoring.md` 维护，且 Propose、Snack、Build、Explore 与 Apply 设计修订入口均可到达；生成面不再出现 “do not invent structural changes from Contract changes alone”；S2 中改后 Agent 在首次送审前定位案例 B 的旧要求。
- [x] G3: 退役指导按“现有职责全部或部分不再属于其当前实现位置”触发，并要求沿按旧、新要求行事的角色或组件的实际入口对齐 diff 之外仍给出旧要求的位置
  - Contract: `skill-generation` / Section "阶段指导渐进开放"
  - Contract: `references-home` / Section "Business Logic"
  - Contract: `references-home` / Section "Key Acceptance Cases"
  - Contract: `apply` / Section "实现取舍与维护质量"
  - Contract: `apply-role` / Section "写入项目实现"
  - Contract: `reviewer` / Section "独立取得 Review 证据"
  - Verify: Apply 在选择实现前及送审前自查（包括不再编辑时）、Reviewer 与 `code-retirement.md` 开头使用同一读取条件，旧条件不再出现；S2 中改后 Agent 在首次送审前沿起草加载链定位案例 A 中 `artifacts/design.md` 的旧要求，不在该链路未查完时报告已验证。

## Required Corrections

- [ ] [code_fix] 从已提交状态直接送审、恢复修正复审或重新验证时，也按同一条件检查旧职责和实际入口。
