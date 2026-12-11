---
entity: element-declaration
identity: apply-workflow
kind: element
parent: apply
title: Apply Workflow
definition: Apply Workflow 定义 `xirang-apply-change` 如何处理 Apply 的任务执行状态、任务级行为证据与 Quality 阶段门禁。它包含 pending Checks 的证据处理、`needs_review` 与 `needs_optimize` 状态分支，以及全部任务完成后的独立 Review 入口；它不定义 Phase 0 的执行主体、任务编排方式或临时实现材料。
---

## ADDED Sections

### Section: 记录 Change 基线

Apply SHALL 在准备阶段之后、实施循环之前运行 `xirang quality baseline "<name>" --json`；基线取自实际工作的 checkout；已在该 checkout 记录时只核对，不因 HEAD 推进而覆盖。CLI 列出未提交路径时，Agent 询问用户把它们纳入基线或停止 Apply，只在用户选择纳入后以 `--include-dirty` 重新运行，且不改动这些文件。恢复时再次运行同一命令：返回已记录基线则继续；报告当前分支或 checkout 与基线不符时停止，在基线记录的 checkout 中恢复，不重新记录或改写基线。自查与送审前需要本 Change 的改动范围时，以 `xirang workspace changed-files "<name>"` 取得基线到 HEAD 的已提交改动与未提交改动。

- **首次进入且只有 Change 文件未提交**
  - 工作区只有 `.xirang/changes/<name>/` 与本 Change 的绑定 Record 未提交
  - 基线直接记录，不询问用户
- **恢复时位于错误目录**
  - worktree 隔离的 Change 在源目录恢复
  - 基线命令报错并指出记录的 checkout，Apply 不进入实施循环

核心准备保留 status、proseLanguage 与按需 Quality 查询，不查询隔离配置；`### Resume` 不重复准备或隔离门禁，头部不列隔离 reference。基线步骤的工作面表述为：

2. Step 2: Baseline — run `xirang quality baseline "<name>" --json`. If it lists uncommitted paths, ask the user whether to include them in the baseline or stop; rerun with `--include-dirty` only on the user's choice. Never alter those files.

准备阶段配置读取的指令为：2. Run `xirang status --change "<name>" --json`, `xirang config project --select proseLanguage`. Read the effective `proseLanguage`. Query `xirang quality status "<name>" --json` when current conclusions or missing Quality gates are needed.

### Section: 提交说明按用户指导

Apply 期间主 Agent 的每次提交（目标组保存、Required Corrections 修正、Opt 结果、完成后反思等）SHALL 按 `xirang config project --read git.commitGuide` 输出的指导编写提交说明；该配置未设置或文件不可读时按常规约定撰写简洁说明。框架不规定提交说明的格式。

Apply skill 正文在 workflow-managed writes 指导后包含：Write every commit message in Apply by the guide from `xirang config project --read git.commitGuide`. Seal 不另行要求将 Quality JSON 交 Git handoff；Apply 输出仍禁止切换分支或删除 worktree，不分派 Archive 的 Git 职责。

## REMOVED Sections

### Section: Worktree 隔离保留绑定记录
