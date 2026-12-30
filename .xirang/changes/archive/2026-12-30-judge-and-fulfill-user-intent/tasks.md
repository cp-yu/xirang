## Goals

- [x] G1: 让 Agent、Reviewer 和 Optimizer 共享用户意图的含义，只有 Agent 直接取得统筹判断与落实的职责说明
  - Proposal: 让 Agent 独立判断、忠实落实用户意图
  - Design: 把指导交给作判断的角色
  - Contract: `project.root` / Section "以用户意图驱动项目演进"
  - Contract: `guidance` / Section "公共基础"
  - Contract: `guidance` / Section "Agent 的公共入口与委派"
  - Verify: 按角色核对实际取得的指导及其与确认稿的一致性。结合协作和阶段切换时的成果，判断未重述的要求是否仍有效、独立判断能否利用委派证据，以及建议、用户决定和行动权限是否始终分明。
  - [x] 核对公共理念、Agent 专属职责和各 Subagent 的实际入口
  - [x] 核实 Agent 能利用协作证据作判断，且不把探讨当成采纳

- [x] G2: 让各个形成方案的入口都支持重新审视目标和承诺，向用户提出有依据的选择
  - Design: 形成方案和交付时的不同责任
  - Contract: `change-lifecycle` / Section "形成方案时审视目标与已有承诺"
  - Contract: `change-lifecycle` / Section "Key Examples"
  - Contract: `guidance` / Section "阶段入口与后续读取"
  - Contract: `explore` / Section "查明已有承诺和影响范围"
  - Contract: `explore` / Section "何时讨论具体的模型修改"
  - Contract: `propose` / Section "核实既有承诺和方案"
  - Verify: 检查独立探索、返回探索和直接形成或修订 Change 时的指导与方案。按验收标准区分阻碍目标、可以明显改善、目标本身值得调整和无需重议的情形；核实不再把模型与实现一并当作现状证据，历史理由和用户取舍仍被保留。
  - [x] 核对三个入口的共用片段及 Propose 保留的历史调查要求
  - [x] 用实际方案判断是否识别值得调整的目标或承诺，以及何时无需重议

- [x] G3: 使交付授权覆盖实际已知的缺口和风险
  - Design: 形成方案和交付时的不同责任
  - Contract: `archive` / Section "交付前让用户了解进度和风险"
  - Verify: 对照交付说明、已知事实和授权范围，检查任务已完成仍有风险、任务清单不可用、仅有已授权跳过及风险变化时的处理，确认不重复验证、不沿用不相符的授权，放弃路径不受影响。
  - [x] 核对重组后的交付决定指导、已有授权范围和放弃路径
  - [x] 核实重组后的实际交付说明能区分新增风险与已授权的跳过
  - [x] 核实建议先修复时仍让用户决定是否按现状交付
  - [-] 核实出现新增风险时，交付说明仍交代此前跳过工作的理由
    - Skip: 新版指导已明确要求说明理由，但实际答复仍有遗漏。用户接受这一已知限制，决定跳过该项的进一步修正和验证，保留原要求。

- [x] G4: 让工作指导编写者直接取得独立规范，并在息壤项目探索时获得针对术语和专业方法的提醒
  - Design: 息壤项目自身的工作指导编写
  - Design: 共同效果与证据
  - Contract: `guidance` / Section "按执行者和需要的时机组织"
  - Contract: `guidance` / Section "表达与用户注意力"
  - Contract: `guidance-authoring` / Section "适用范围与表达"
  - Contract: `guidance-authoring` / Section "发挥执行者的专业能力"
  - Contract: `guidance-authoring` / Section "节省用户注意力"
  - Verify: 核实原处不再重复维护，目标模型、术语表、有效配置和工作台一致；核对两个探索入口的提醒及作用范围。结合用户说明和工作指导首稿，判断推荐术语、引导方法、保留自主性和无需方法时的克制是否兼顾，区分读取开销与实际效果。
  - [x] 核对独立编写规范、有效配置、术语表及项目提醒的作用范围
  - [x] 根据实际首稿判断是否恰当地引导专业方法并保留自主性
