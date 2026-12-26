## Goals

- [x] G1: Explore、Propose 和返回 Explore 时按同一标准求证方案、限定承诺，并向用户交代依据
  - Proposal: 方案有依据才写进模型
  - Proposal: 承诺只到依据和需要所及
  - Design: 同一个判断标准
  - Design: 向用户交代
  - Contract: `change-lifecycle` / Section "判断拟议方案能否满足需要、是否可行"
  - Contract: `change-lifecycle` / Section "Key Examples"
  - Contract: `explore` / Section "判断改进的价值与范围"
  - Contract: `explore` / Section "比较方案并逐项请用户裁决"
  - Contract: `explore` / Section "独立探索的 Design Summary"
  - Contract: `propose` / Section "呈现成果与交接"
  - Contract: `propose` / Section "Key Examples"
  - Contract: `guidance` / Section "按执行者和需要的时机组织"
  - Verify: 按 Acceptance Criteria 的“方案有依据才写进模型”和“承诺只到依据和需要所及”阅读生成后的指导，确认判断标准在三个入口各出现一次、与记录条目逐字一致，两处呈现都列出关键假设；确认 Build 和 Snack 的指导没有增加这些要求。
- [x] G2: 实验指导说明方法与分工，Propose 发现需要实验时返回 Explore 完成
  - Proposal: 方案有依据才写进模型
  - Design: 怎样求证
  - Contract: `explore` / Section "用实验解决可行性疑问"
  - Contract: `agent` / Section "委派与处理反馈"
  - Contract: `experimenter` / Section "设计并执行最小实验"
  - Contract: `guidance` / Section "阶段入口与后续读取"
  - Verify: 从 Explore、Propose 和 Apply 各自的入口沿指导到达实验指导，确认方法与分工的源文字各只维护一份，Experimenter 从自己的提示词取得方法，模型和指导中不再有“实验一律委派”及同义说法，需要用户在场的实验仍由 Agent 自己执行。
- [x] G3: 需要用户做的事在 Propose 问清，Apply 先完成不受影响的工作再逐个询问
  - Proposal: Apply 少打断用户
  - Design: 询问的时机
  - Contract: `change-lifecycle` / Section "从意图或已有实现形成 Change"
  - Contract: `change-lifecycle` / Section "何时可以开始或恢复实施"
  - Contract: `propose` / Section "审查计划和目标语义"
  - Contract: `apply` / Section "实施中遇到设计问题"
  - Contract: `apply` / Section "Key Examples"
  - Contract: `agent` / Section "Key Examples"
  - Contract: `review` / Section "核实并处置整轮发现"
  - Contract: `review` / Section "需要用户裁决时怎样推进"
  - Contract: `review` / Section "Key Examples"
  - Verify: 按 Acceptance Criteria 的“Apply 少打断用户”确认新建和修订 Change 的收尾检查都包含需要用户做的事项，Apply 的指导先完成不受影响的工作再逐个询问；确认暂停依赖该决定的工作、一次只问一个问题和 Git 隔离方式的询问都没有改变。

## Required Corrections

- [x] R1: 补齐完整审查指出的指导缺口
  - Design: 同一个判断标准
  - Design: 怎样求证
  - Design: 询问的时机
  - Verify: 四处文字与记录条目逐字一致，生成后也一致；Delta 的每条规则在指导中都有对应；没有列出的指导内容保持不变。
