---
entity: element-declaration
identity: apply
kind: element
parent: change-implementation
title: Apply
definition: Apply 是将获授权的 Change 落实为项目成果的活动。它结合项目现状实施约定方案，核实改进目标，组织独立评价、处理发现并判断完成。正式应用模型变化及封存属于 Change Closure。
---

## MODIFIED Sections

### Section: 以 Expected Semantic Model 为目标

Apply SHALL 交付 [Change Plan](element:change-plan) 约定的成果，遵守本次实施约束，以 Expected Semantic Model 为项目目标状态。

- **开始 Change Implementation**
  - 当前模型与 Delta 可推导 Expected Model
  - Apply 同时依据本次约定判断实现工作

Apply SHALL 从首次实现和首次修正起，按计划与目标模型的全部适用承诺确定预期。对照当前实现与可用证据，追踪承诺如何兑现或失守，区分条件及其结果，识别受影响的依赖和须保持的既有行为。修改后复核这些判断、原有故障与组合结果。

首次进入或恢复 Apply 时，Apply SHALL 先读取 Change Plan，再经 `xirang expected` 读取目标语义：先取改动索引，再结合设计中受影响及依赖的 Element 只为当前工作所需的 identity 取得期望内容，不再打开 Semantic Delta 文件或把当前 Contract 与 Delta 自行合并；current Semantic Model 有无语义内容走同一路径，不因首建增加前置检查。CLI 报告 Change 无效时不得把预览或未经校验的 Delta 当作可实施的目标。用户进入 Apply 即授权实现至 Step 6 输出；进入 Apply 的同一消息限定只读检查时，只做只读检查，不改项目。
