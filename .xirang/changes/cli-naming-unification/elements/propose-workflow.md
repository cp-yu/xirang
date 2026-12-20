---
entity: element-declaration
identity: propose-workflow
kind: element
parent: propose
title: Propose Workflow
definition: Propose Workflow 定义创建与修订 Change 的指导入口、语义准备、影响分析、制品编写与收尾。它依据决策和实际影响选择相应的探索、修订与审阅方式。
---

## MODIFIED Sections

### Section: Propose 创建完整 change 制品

系统 SHALL 提供 propose workflow，在不实施代码的前提下创建或更新 change，并生成 `proposal.md`、`design.md`、完整的 Semantic Delta 和 `tasks.md`。Workflow SHALL 在 semantic readiness 通过或用户明确 override 后才创建新 change，并 SHALL 将 graph 与 contract impacts 解释为同一 Semantic Model 的 module scopes。

- **创建新 change**

  - 用户明确要求创建 new change
  - semantic readiness 已通过或用户已明确 override
  - 派生 change ID 不存在
  - workflow SHALL 执行 `xirang new change`
  - SHALL 按 artifact dependency order 生成 apply 所需制品

- **Readiness 未通过时不创建 change**

  - semantic readiness 不完整且用户未 override
  - SHALL 报告缺失项并停止
  - SHALL NOT 创建 change directory

- **更新 existing change**

  - 用户明确要求更新 existing change
  - SHALL 原地更新，保留已有工作与处置，按实际需要调和
  - SHALL 合并现有 artifacts、当前输入、Design Summary、current Semantic Model 与 implementation evidence 判断 readiness

- **Workflow stage 边界**

  - 生成 propose skill
  - 声明 PROPOSE 只写目标 Change 制品，禁止修改 implementation 或 current Semantic Model
  - 允许通过 CLI 维护共享决策记录，pending 可主动维护，accepted、excluded 及确认内容的实质修改须用户允许；允许将适用记录绑定到所选 Change。除此之外不得任意写入 Change 目录外文件，不将记录权限视为正式实现权限

- **New change ID 冲突**

  - 用户要求 new change 且 ID 已存在
  - SHALL 停止并要求另一个 ID
  - SHALL NOT 覆盖或自动改名

- **Identity 不明确且 ID 已存在**

  - 用户意图未明确区分 update existing change 或 create new change
  - 派生 ID 已存在
  - SHALL 一次询问用户选择
  - non-interactive mode SHALL fail fast

- **等价 artifact 结果**

  - 用户调用 propose
  - change directory 与完整计划 SHALL 完整创建

### Section: Propose 使用制品定义先行写作

每个 artifact 写入前，workflow SHALL 读取 resolved definition，按 content boundaries 路由语义，再执行 artifact instruction 与 template。Delta Contracts SHALL 只包含 target-state 的 Sections；示例 SHALL 描述特定条件下的可观察行为，SHALL NOT 规定实现结构、文档排版、说明性措辞、标题顺序或测试拆分，除非该精确表示本身就是可观察契约；完成 artifacts 后 SHALL 使用统一 change compiler 审阅 effective changes。

- **Section operations 通过 diff 审阅**

  - Agent 已完成 delta Contracts、design、结构目标与联合校验
  - SHALL 通过 check --change <name> --preview 显式请求并审阅 concise preview
  - 非预期 operation SHALL 阻塞 ready-for-apply 并要求修正 source

- **Sections 按影响分析生成**

  - propose 创建 change-local Contracts
  - SHALL 结合已确认意图与完整方案确定实际需要修改的 Element identities
  - SHALL 读取 当前 Semantic Model 中的 Contract 的 exact Section titles 后 author delta

- **Specs boundary 不重复定义**

  - workflow 生成 Contracts
  - SHALL 按需读取共享制品 reference 中的 resolved definition 与 Element-owned Contract delta authoring 指导
  - SHALL NOT 在 workflow template 维护竞争的 behavior boundary

- **示例写行为而非排版**

  - Propose 编写或修改示例
  - 示例 SHALL 描述条件与可观察结果
  - SHALL NOT 把生成文档标题、段落顺序或完整例句当作行为，除非该精确 token 本身是对外协议
