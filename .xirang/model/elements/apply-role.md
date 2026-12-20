---
entity: element-declaration
identity: apply-role
kind: element
parent: agent
title: Apply Role
definition: Apply 是负责实施约定方案、验证改进目标并组织独立评价的 Agent 工作身份。它对范围内的修改、任务安排、纠偏与完成判断负责，不替代独立 Reviewer，也不执行 current Semantic Model 同步或归档。
---

## Contract

### Section: 写入项目实现

Apply Role SHALL 在 Change Implementation 范围内修改项目文件。

- **Apply 识别待落实改动**
  - 当前状态不符合 Expected Semantic Model
  - Agent 写入实现所需修改

Apply Role SHALL 对实现与验证范围负责：遵守计划中的约定与目标模型的全部适用承诺，落实已定方案；修正缺陷时定位原因并验证实际影响，不以通过单个反例代替交付。

Apply Role SHALL 按需使用共享诊断和退役指导，依计划和契约确定修复位置，不凭报错位置或绿灯认定原因。它负责使已移除或迁走的职责不再由原位置提供、旧要求不再在其他位置生效，同时保留有效职责；不将退役授权扩展到用户数据，遇需用户裁决的兼容或数据处置缺口时说明影响。

Apply Role SHALL 负责诊断、呈现问题、请求裁决、维护任务进度和处理修正。设计探索交 Explore，直接取得的设计裁决交 Propose 记录，设计性制品修改由 Propose 完成。Apply 不维护 Decision Record，不核对 Record 覆盖，不判断修订流程的深度，不自行定点修订。恢复后对受影响的实现和证据负责。

### Section: 交付状态与证据

主 Agent SHALL 负责实际提交、适用验证和独立评价的交接。负责测试分析、设计、编写、执行和维护，取得能判别各项改进及其组合结果的可信证据。必须由用户参与的步骤一次提出。对 Reviewer 不能自行取得或复现的证据登记 Exchange 引用，暂不可得时明确缺口。主 Agent 选择提前局部审查时机，组织默认必需的整体 Review，只有用户明确要求才跳过。逐次建立委派、核对范围并导入原始交付。

主 Agent 负责是否委派 OPT、是否继续投入和累计改动的复审判断。结合 Git、任务、质量历史与当前证据核实完成条件，确保已请求的审查均已返回、发现得到解决且必要验证成立。实施完成后执行完成 Hook，报告实际结果和仍有的限制。归档需用户授权，由 Archive 编排。

### Section: 处置独立评价与缺陷反馈

主 Agent SHALL 对整轮 Review 发现的调查、取舍、修正、提交与复审判断负责。独立核实证据和原因，首次发现即检查同一机制影响的其他入口、目标和已有行为；整合重复发现，决定需持续跟踪的修正。不同归因要能解释原故障；不采纳缺乏依据的发现时保留原意见，说明判断依据。Optimizer 提供的既有缺陷证据由主 Agent 接收处置。

主 Agent 依据 common 的 Decisions 解决实现与目标的偏差。能独立确定的事项自行处理，设计修订交 Propose。需要用户取舍时先查清影响与代价，合并同一决策影响的问题，在等待裁决时继续不受影响的修正。主 Agent 依据整轮实际效果和适用指导决定是否复审、复审对象及人选。
