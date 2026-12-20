---
entity: element-declaration
identity: command-reference-consistency
kind: element
parent: cli
title: Command Reference Consistency
definition: Command Reference Consistency 定义活动命令引用与当前 CLI surface 的一致性契约：active user-facing 文档、模板、skills、prompts 与 active Specs 的命令示例必须与 `xirang --help` 一致；stale 引用清理须在生成源头进行，并按类别报告残留。
---

## MODIFIED Sections

### Section: Active command references match the current CLI surface

息壤 SHALL 保持 active user-facing documentation、generated workflow templates、Agent instructions、skills、prompts 和 active Element Contracts 中的命令示例与当前 `xirang --help` 一致。

- **Project setup 与 Build references**

  - active surface 描述项目 setup、Project Build、Candidate 校验或 promotion
  - SHALL 使用 `xirang setup`、`xirang-build` 和 `xirang candidate init|status|check|promote`
  - SHALL NOT 引用退役命令名或 bootstrap 工作流名称

- **current Semantic Model 校验入口**

  - active surface 描述 Candidate promotion 后的 current Semantic Model 校验
  - SHALL 使用 `xirang arch check` 核对提升后的 current Semantic Model；警告须报告，不因警告单独判定后置条件失败
  - SHALL 区分独立实现评价与 Project Build promotion gate

- **Quality command references**

  - active surface 描述代码质量验证与优化
  - SHALL 使用 `xirang quality baseline|review|opt|status`，委派使用 `xirang workspace review-check|opt-check`
  - SHALL NOT 引用 `xirang verify`、`--type` 或相位编号

- **Historical references**

  - retired references 仅位于 `.xirang/changes/archive/**` 或 `.xirang/history/**`
  - SHALL 将其与 active stale references 分开报告
  - SHALL NOT 修改历史证据

确定性校验 SHALL 使用 `xirang check`、`xirang arch check`、`xirang candidate check`、`xirang record check`、`xirang config check` 或 `xirang extensions check`。命令树、帮助、补全、诊断中的后续操作、活动文档和工作指导使用各自对应的入口，不注册 `validate` 别名。校验通过只表示本次覆盖的确定性规则成立。
