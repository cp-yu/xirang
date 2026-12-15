---
entity: element-declaration
identity: apply-workflow
operation: MODIFIED
kind: element
parent: apply
title: "Apply Workflow"
definition: "Apply Workflow 是主 Agent 进入或恢复 Apply 时的工作流程。它依据用户授权、制品、实际提交、进度和证据衔接实施、独立审查、可选优化与完成交接。具体修法、任务细化及受托者的工作协议各由相应指导承担。"
---

## MODIFIED Sections

### Section: Apply 完成时输出 archive 指引

主 Agent SHALL 在全部适用目标与 Required Corrections 完成或经用户明确跳过、已取得独立整体 Review 或用户明确要求跳过、已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时判断实施完成。随后在总结前主动读取并遵循 `xirang hooks --read apply.after`。

总结只提供用户尚未获知或发生变化的信息：两组进度、实际审查与跳过情况、发现如何解决、优化结果或未执行原因、仍有的问题和证据缺口、最终验证依据。继续使用同一实施工作区和分支，工作树由后续授权的 Git 操作处理。已获归档授权时进入 Archive，否则在末句用实际 Change 名提示 `xirang-archive-change`，由 Archive 负责后续交付检查。

### Section: 记录 Change 基线

Apply SHALL 在准备后、实施前于选定的实际实施检出运行 `xirang quality baseline "<name>" --json`，在任何转移提交前记录基线。首次记录默认取 HEAD；交接已指定实现起点时以 `--base` 保留该起点。在没有 Change 隔离记录的 linked worktree 中，须同时以 `--exchange-root <sourceRoot>` 指定经核验的 Exchange 所属 checkout 根。若未提交的修改仅涉及本 Change 目录和绑定 Record，可直接记录。若列出其他未提交路径，询问用户纳入或停止，只有用户选择纳入时才保留原起点并带 `--include-dirty` 重试。建立基线时保持原件。已有基线时只核对实际检出与分支，不因 HEAD 推进而改写。恢复时在当前检出核对；位置不符则暂停，在记录的实施检出与分支恢复。

### Section: 提交说明按用户指导

Apply 期间主 Agent 的每次提交 SHALL 按 `xirang config project --read git.commitGuide` 输出的指导编写提交说明；该配置未设置或文件不可读时按常规约定撰写简洁说明。框架不规定提交说明的格式。Optimizer 按同一项目指导为自己保留的改进分项提交。

### Section: 按问题性质转入探索或修订

`xirang-apply-change` SHALL 按 common 的 Decisions 区分证据可查明的事实、可独立推导的处理和需要用户裁决的设计问题。需要探索时读取 `.xirang/references/explore/return.md`；直接获得设计裁决或需修订 Change 时转 Propose。该规则适用于准备、实施、实验、审查、修正与恢复。返回实施前核实整个 Change 就绪、实际检出和基线，依据修订后的目标重评实现与验证。仅继续已获授权且仍适用的工作。

## ADDED Sections

### Section: 准备与恢复

`xirang-apply-change` SHALL 先确定并告知实际 Change，通过 `xirang status --change "<name>" --json` 取得制品路径和进度。`blocked` 或缺少必要制品时，指出形成制品或清单的具体缺口并交 Propose。加载共享模型上下文，读取适用的 Plan 文件，再从 `xirang expected` 索引选择需要的目标语义。核对全 Change 与已确认设计，不能把 `ready` 直接当作语义就绪。任务进度只描述任务本身，Dashboard 以 “Tasks Done” 标示任务全部完成的分类。

恢复时以实施基线、适用的任务文件、Git、Quality 与本次 Exchange 判断已完成的工作。缺少判断所需的评价细节时读取正式历史，对照已确认决定及其实际落实情况。从第一个尚未完成的适用步骤继续。接续中断且未交付的 OPT 时，向原执行者或接手者明示恢复原委派，交代进展与下一步；已有交付文件时先核实并处理原件。用户明确要求从头验证时保留已有历史，针对当前已提交状态重新取得独立整体评价。

### Section: 实施与证据

Apply SHALL 在首次编辑或修正前读取 `.xirang/references/apply/implementation.md`，处理任务文件时读取 `.xirang/references/artifacts/tasks.md`，按实际需要加载适用的诊断、退役或实验指导。每个目标或修正均以实际行为和适用承诺为准，修改后回到用户入口核实结果；采用改前检查时重跑同一检查。核实原故障及必须保持的相邻行为，按共用 Guarantee check 的深度核查其他调用方。只复用覆盖相同路径和结果且仍适用的证据，区分已发现的问题与已验证的修复。配置、schema、模板和指令的证据来自运行时或生成面消费者。

### Section: 审查与优化的进入时机

Apply SHALL 在相应决策点提供指导。实施中可为能独立验证、已提交且建立或影响关键路径的已完成目标提前审查，前提是剩余工作能从提前发现问题中获益。其余实施可继续。适用目标和修正均已完成、经用户跳过或仅等待暂不可得的证据时，请求整体 Review 并记录缺口；用户明确要求跳过时尊重该决定。单个目标完成不自动推进整个 Change。

实际委派时使用 `quality/review.md`；处理意见或自查发现同一保证再次失守时使用 `quality/review-findings.md`。处理整轮发现后按 `reassessment` 判断是否需要复审。并行各组为一轮，修正及必要复审后另行委派当前提交的整体评价。整体审查处理后可通过 `quality/optimization.md` 委派 OPT，结束时按 `optReassessment` 判断累计保留改动是否需要复审。完成判断与交接由 `apply/output.md` 承担。

### Section: Key Acceptance Cases

以下场景 SHALL 核对实际恢复位置与后续动作。

#### Acceptance Case: 初次进入与恢复位置

仅 Change 自身制品与绑定 Record 未提交时，记录基线不询问用户。另有无关文件时，用户选择停止则不纳入。已在工作树记录基线却从原始目录恢复时，核对失败，不能用原始目录重记基线。

#### Acceptance Case: 继续已提交的审查工作

G1 已完成、G2 仍需实现，G1 早审正在进行，继续 G2。之后整体评价已导入、修正 R1 待办时中断。恢复后先从原始意见和实现核对 R1，继续未完成的修正，不因已经有整体评价而直接完成。

#### Acceptance Case: 完成判断与交接

用户只授权 Apply。目标完成、必要证据充分、各项审查及处理完成，主 Agent 未运行 OPT 并记录原因。此时先读取完成 Hook 再总结，末句提示实际 Change 的归档方式，工作区与分支保持不变。用户已授权 Archive 时从同一位置进入归档。

#### Acceptance Case: 任务进度不等于实施完成

所有任务已完成，整体评价尚未返回。只报告任务已完成，不触发完成 Hook。Dashboard 按任务分类时使用 “Tasks Done”，不把它标成 “Completed Changes”。

## REMOVED Sections

### Section: Apply 模板 SHALL 处理中间验证状态

### Section: Apply Phase 0 SHALL 执行 pending Checks

### Section: Apply 完成全部 Tasks 后统一进入 Change 级 Review
