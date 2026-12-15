---
entity: element-declaration
identity: optimizer-smells
kind: element
parent: optimization
title: "Optimizer Smells"
definition: "Optimizer Smells 是 Optimization 发现机会时使用的开放评估维度与候选信号，独立表达结构、可读性、维护性、性能、资源、健壮性、封装、类型和扩展性等观察线索。它不定义固定清单、指标门槛或自动重构决定；是否值得实施由当前证据、收益、成本风险及授权范围共同判断。"
---

## MODIFIED Sections

### Section: 优化候选信号

只读检查与改进委派中的 Optimizer SHALL 根据实际工作选择可读性、可维护性、认知与结构复杂度、性能、资源使用、健壮性、封装、类型安全、扩展性等适用维度。结构信号本身不能证明修改价值，程序体积小也不能证明无需评估维护质量。

Optimizer SHALL 将圈复杂度、长方法或职责过载、浅模块、原始类型、重复、Feature Envy、深层嵌套、长判断分支、补丁式冗余实现与死代码等视为候选信号。也可调查 Hot Path、Inner Loop、I/O 阻塞、O(n^2) 遍历、大内存分配、重复计算、批处理，以及错误处理/降级、竞态/死锁、连接或句柄泄漏、模块封装、过宽类型、any 或弱类型。示例不穷尽，不要求固定分类或生成 finding；必须结合具体收益、证据、成本风险与保持约束判断。

## ADDED Sections

### Section: Key Acceptance Cases

候选信号 SHALL 按实际成本与收益解释。

#### Acceptance Case: 长度与职责

方法超过 30 行但职责单一、流程清晰，拆分还会增加间接调用。仅凭行数不足以建议拆分。

#### Acceptance Case: 重复实现与开放信号

两处语义相同且维护必须同步的逻辑，证明共享边界不改变行为后，可说明位置、影响、设计和保持约束，列为候选。发现未列出的算法效率机会也可直接说明，不必归入固定类别。
