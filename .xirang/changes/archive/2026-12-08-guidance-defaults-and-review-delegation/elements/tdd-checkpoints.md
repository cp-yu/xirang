---
entity: element-declaration
identity: tdd-checkpoints
kind: element
parent: apply
title: TDD Checkpoints
definition: TDD Checkpoints 定义 Apply Phase 0 在任务实现循环中执行的测试质量检查点：共享测试品质、接口可测试性与 Mock 边界，确保 Apply 添加或更新的测试可重复隔离、锁行为不锁结构、失败原因单一，并在添加或更新测试、修改行为前约束可测试性与 Mock 边界。它约束已选择的测试如何写，不决定某种情况是否需要持久测试；可信证据与持久测试取舍由证据与测试质量指导承担。
---

## MODIFIED Sections

### Section: 测试质量标准验证

Apply Master Agent 在为 behavior/code Check 添加或更新测试后，运行 Check 前，MUST 验证测试符合共享测试品质：可隔离重复；通过公共接口锁行为、不锁结构；一条失败对准一个行为原因。Agent SHALL 先检查已有测试并优先修改，只在现有测试无法保护该行为、且其回归保护值得持续维护时新增持久测试；不新增时以其他可信证据证明该情况。若测试违反上述质量标准，Agent MUST 重写后再运行 Check。选择能发现目标缺陷的最低成本边界；同样可靠时选更快的检查。测试慢本身不要求重写。

- **跨平台安装回归**

  - 跨平台安装缺陷只有真实安装才能发现，且回归保护值得长期维护时，保留真实安装测试，即使运行较慢。

- **优先修改已有测试**

  - 已有测试已经覆盖同一可观察行为
  - Agent SHALL 修改或扩展该测试
  - SHALL NOT 再新增平行测试文件

- **私有方法测试失败**

  - Master Agent 编写的测试直接调用私有方法或访问内部状态
  - Agent MUST 重写测试，改为通过公共接口间接验证该行为

- **内部 mock 检查失败**

  - Master Agent 编写的测试 mock 了项目内部的类、模块或函数
  - Agent MUST 重写测试，移除内部 mock，改为真实调用或重构接口

- **独立行为才拆分测试**

  - Master Agent 编写的测试在一个 `it()` 块中验证了两个独立的用户行为
  - Agent MUST 拆分为两个独立测试

- **同一行为不因多句规格拆分**

  - 多个 Acceptance Case 或规格句子描述同一行为与同一失败原因
  - Agent SHALL 用一条测试覆盖
  - SHALL NOT 仅为对应每句话而拆分 `it()`

- **重构存活性检查**

  - Master Agent 编写的测试仅依赖公共接口和行为契约，不依赖实现细节、文档排版或模型散文
  - 该测试被标记为可在重构后存活，Agent 继续运行 Check

- **公共接口测试通过**

  - Master Agent 编写的测试通过调用公共方法并验证返回值或可观察副作用
  - Agent 继续运行 Check

- **单一失败原因通过**

  - Master Agent 编写的测试虽有多个 `expect()` 调用，但都在验证同一个用户行为的不同方面（如返回对象的多个字段）
  - Agent 继续运行 Check

- **变异思考实验失败则重写**

  - 翻转关键比较或删除关键状态更新后，测试仍会通过
  - Agent MUST 重写断言，使该合理行为变异失败
  - SHALL NOT 仅断言对象不为 null 或文本包含某句说明性措辞
