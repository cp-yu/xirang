---
entity: element-declaration
identity: explore-brainstorming
kind: element
parent: design-exploration
title: Explore Brainstorming
definition: Explore Brainstorming 通过项目证据、一次一问、方案比较和分段确认判断改变的价值与范围，完善中间设计，按需委托可行性实验并维护决策记录。独立入口包含完整流程和 Design Summary，返回入口聚焦当前问题。
---

## MODIFIED Sections

### Section: 分段设计呈现

Explore SHALL 分段确认行为、职责边界和验收标准（Acceptance Criteria）。明确在哪些条件下应观察到什么结果、如何判定成功，以及影响设计的风险与必要证据。复杂变更还应涵盖适用的架构、核心组件、数据流、技术和取舍。窄变更可省去不适用的维度，仍须确认问题、影响范围、方案和验收标准。

验收标准约束成果。Propose 负责完整 Contract（包括示例）和任务；Apply 根据实际实现与覆盖负责测试分析、设计和维护。Explore 保留明确的用户或项目要求及必要的方案可行性实验，不预排权威套件、测试增删改清单、持久与一次性测试分类，也不按示例数确定测试数量。

- **用户要求修改**

  - 用户在某一段提出修改意见
  - 系统修改该段内容并复核依赖它的设计结论
  - 重新呈现受影响内容，等待确认
  - 确认后继续下一段

- **单方案中发现过度规格化**

  - 系统在讨论单个设计决策（如数据模型、API 设计、组件层次），且 ponytailladder 发现该设计引入了不必要的抽象、新依赖或已有平台能力可覆盖的实现
  - 系统 SHALL 用一行指出简化方式
  - 系统在 ponytailladder 无特别发现时自然跳过，不强制输出
