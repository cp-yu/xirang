---
entity: element-declaration
identity: tdd-checkpoints
kind: element
parent: apply
title: TDD Checkpoints
definition: |-
  TDD Checkpoints 定义 Apply 在实现目标和处理修正时执行的测试质量检查点：共享测试品质、接口可测试性与 Mock 边界，确保 Apply 添加或更新的测试可重复隔离、锁行为不锁结构、失败原因单一，并在添加或更新测试、修改行为前约束可测试性与 Mock 边界。它约束已选择的测试如何写，不决定某种情况是否需要持久测试；可信证据与持久测试取舍由证据与测试质量指导承担。
---

## MODIFIED Sections

### Section: Mock 边界约束强制

Apply Master Agent 在实现目标与验证行为时，MUST 强制执行 Mock 边界约束：Mock 仅限系统边界（外部 API、数据库、时间源、文件系统）；禁止 mock 内部类、模块或项目控制的协作者；使用依赖注入模式将可 mock 的系统边界作为参数传入。若实现需要 mock 内部代码，Agent MUST 停止实现，重构接口以接受该依赖为参数。


- **外部 API mock 允许**

  - Master Agent 实现代码需要调用外部支付网关 API
  - Agent 允许在测试中 mock 该 API 客户端，并通过依赖注入传入

- **内部模块 mock 拒绝**

  - Master Agent 实现代码需要调用同项目的另一个服务类
  - Agent MUST 拒绝 mock，改为在测试中使用该服务类的真实实例

- **内部协作者 mock 拒绝触发重构**

  - Master Agent 发现实现需要 mock 内部类才能测试
  - Agent MUST 停止实现，重构接口将该内部类作为参数注入，然后继续

- **数据库 mock 允许**

  - Master Agent 实现代码需要查询数据库
  - Agent 允许在测试中 mock 数据库连接或使用测试数据库

- **时间源 mock 允许**

  - Master Agent 实现代码需要获取当前时间戳
  - Agent 将时间源（如 `() => Date.now()`）作为参数注入，允许测试传入固定值

- **文件系统 mock 允许**

  - Master Agent 实现代码需要读写文件
  - Agent 将文件系统操作（如 `fs` 模块包装）作为参数注入，允许测试 mock
