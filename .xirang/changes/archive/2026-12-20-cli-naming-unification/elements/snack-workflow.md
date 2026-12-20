---
entity: element-declaration
identity: snack-workflow
kind: element
parent: snack
title: Snack Workflow
definition: Snack Workflow 是实现先行的调和协议，规定如何选择 Change、核实实现证据、判断语义影响、调和制品、自检并交接用户选择。
---

## MODIFIED Sections

### Section: Snack 定位当前架构上下文

Snack SHALL 使用 current Semantic Model 的 Project Root、stable elements、abstraction/refinement hierarchy、Element Contracts 与 semantic relationships 定位 context。CodeGraph 或 `rg`/`read` 仅提供 current implementation evidence。

- **Mechanical evidence 不创建 semantic facts**

  - code 出现 file、symbol、export、import 或 call change
  - SHALL 作为 implementation evidence
  - MUST NOT 直接创建 element、containment 或 relationship

- **不确定 mapping**

  - code 无法唯一映射到 stable elementId 或 Contract owner
  - SHALL 在写入依赖内容前按决策规则解决实质疑问
  - MUST NOT 按文件名或固定层级 pattern 猜测

### Section: Snack 执行一次自检

Snack SHALL 运行 `xirang check --change "<name>" --preview` 校验整个 Change。依据实现证据与用户决定判断警告的实际影响。确需修正且属于本职责的问题按制品指导修复一轮、复检一次。保留已有任务及处置；超出职责的问题报告给责任方，不为消除警告生成或修改任务。

无 error 时对照实现证据和已授权意图审阅完整计划与最终生效差异，即使语义差异为空也核实实际改进。若出现依据不支持的操作，修正职责内相应制品，不编辑只读预览。汇总实际 Contract 与结构操作，说明最终校验结果、代码推导和未解决问题。影响目标的决定未解决或校验仍有错误时，报告缺口，不把调和当作已经完成。

### Section: 仅对已授权结构 reconciliation 应用拆分指导

Snack Workflow SHALL 仅当 conversation context、current Semantic Model 与 implementation evidence 共同证明本次已发生实现需要新增或重组 durable hierarchy 时消费 normalized `decomposition`。拆分指导 SHALL 帮助形成目标结构，SHALL NOT 将文件、symbol、import 或 call 变化直接提升为 Element 或 containment。

- **已发生实现包含结构变化**

  - 授权证据明确要求新增 Element 或改变 hierarchy
  - Snack 使用配置的方法或调用配置的 skill 形成目标 sibling set
  - 仍以 current Semantic Model 与用户意图确定 stable identity 和边界

- **实现移动但结构语义不变**

  - code 只发生文件移动、重命名、import 或调用重排且 durable graph facts 不变
  - Snack 不调用 decomposition skill
  - 保持已有结构

- **拆分结果无法由证据授权**

  - 方法或 skill 建议的结构超出已发生实现和用户授权
  - Snack 不写入该结构
  - 标记需要用户确认而不借机重排 current Semantic Model

- **custom skill 不可用**

  - 已确认需要结构 reconciliation 但配置的 skill 找不到或调用失败
  - Snack fail closed 并报告逻辑名称
  - 不生成猜测性的 hierarchy Delta
