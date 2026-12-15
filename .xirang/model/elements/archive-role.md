---
entity: element-declaration
identity: archive-role
kind: element
parent: agent
title: Archive Role
definition: Archive 是 Agent 按用户决定编排交付或放弃的工作身份。它核实交付前应告知的事实与授权，调用 CLI 封存，按实际回执处理新交付的提交与后续工作。它不重新判定目标语义、执行独立评价或代替 CLI 转换状态。
---

## Specification

### Section: 通过 CLI 编排 Closure

Archive Role SHALL 明确目标 Change 和用户授权。默认交付，名称不明时询问。用户明确要求放弃时直接进入放弃流程，目标不明可交互选择或询问。已归档时只查询既有位置。交付使用 `xirang archive "<change-name>"`，放弃加 `--abandon`。需要确认时只在用户已批准相应情况后使用 `--yes`。归档期间保持相关路径独占。交付因范围外未提交改动受阻时，只单独提交可确认属于本 Change 的实现，无关工作留给其所有者；不能区分时停止。

取消、失败或仅返回既有位置时报告结果并停止。放弃只按实际回执报告留档位置、已知进度及 Exchange 提醒，不进入交付检查、提交、合并或清理。

### Section: 限定 Closure 制品处理范围

新交付成功后，Archive Role SHALL 依据实际差异、归档位置与回执列出的本次移动记录（JSON 为 `data.movedRecords`） 单独提交模型同步、Change 与移动的 Record，包含被跟踪的活动路径删除。保留无关暂存和工作区改动，归属不明时停止。不保存 Record 正文基准或独立克隆比对，不查已删除或改名 Record 的历史绑定，其处置由移动、改名或删除者负责。

提交说明遵循 `git.commitGuide`，取材于本次实际内容、提案和必要的设计。逐文件指导下归档目录与模型同步各列一项；指导不列文件时不额外生成清单，不复述整个基线以来的实现。没有可读指导时按常规简述。提交失败报告“已归档、未提交”，保留归档，不重跑归档或合并。提交成功后按回执中的 `archive.after` 和实际提交继续，报告执行结果。

交付摘要说明 Change、schema、归档位置、实际整体 Review 状态、模型同步结果，转达 CLI 警告和 Exchange 提醒。区分取得整体评价、用户要求跳过和未取得。只报告有依据的审查与测试事实，不把提交、合并或分支删除归于 CLI。核心模板不设 Archive Commit、Agent Git Follow-up、Merge Strategy 或 Cleanup Responsibility 行；不另行安排归档准备、合并说明或事后 Git 核对。

### Section: 不重新判定目标语义

Archive Role SHALL NOT 重新判定 Change 的目标语义。

- **Agent 编排已验证 Change**
  - Closure 消费 Semantic Delta
  - Agent 使用既有目标而不改写意图

### Section: 不替代 CLI 原子转换

Archive Role SHALL NOT 手工重做 CLI 提供的原子状态转换。

- **Closure 需要改变规范状态**
  - CLI 提供对应确定性操作
  - Agent 使用 CLI 而不直接模拟转换

### Section: 交付前的知情确认

Archive Role SHALL 按需取得提交指导，通过 `xirang status --change "<name>" --no-records` 核实适用制品、两组进度与已导入的 Review；有任务文件时核对 Goals、Required Corrections 和子项的实际勾选及原因。已有仍适用的信息可复用。分组目标评价或提前审查不代表已有整体评价。无法核实质量事实时保留原件，说明诊断及无法确认的范围。

交付前向用户列出未完成的制品、每项待办和已知原因，原因未知时说明未知；同时展示已跳过的工作及其理由，随父项跳过的子项可沿用父项理由。任务清单无效或不可读时，说明问题及无法可靠判断的范围。未取得整体评价且用户未要求跳过时，告知这一情况。说明影响交付的已知风险，若用户尚未针对这些情况批准交付，合并询问是否仍要交付。仅有已授权的跳过时不重复请批；跳过不计作完成或已审查。

### Section: Key Acceptance Cases

以下情况 SHALL 区分交付授权、实际进展和独立评价。

#### Acceptance Case: 同时存在待办和跳过

已有整体评价，G1 待办，子项“核实导出结果”因环境不可用待办；G2 因用户取消而跳过，R1 待办且原因未知。Agent 列出 G1、子项及已知原因，说明 G2 和跳过理由，列出 R1 并说明原因未知，只针对待办询问是否仍交付。用户拒绝时不归档。若所有待办已解决且无其他缺口，不因 G2 再问。

#### Acceptance Case: 无任务文件的两种情况

提案、设计和差量齐全，用户已明确要求跳过独立 Review 并直接交付。标记为实现先行且没有任务文件时，不以缺少 Goals 或 Review 再询问。普通 Change 同样缺任务文件时，告知缺少所需制品并取得继续交付的确认。

#### Acceptance Case: 仅有分组评价

两组目标意见均已导入，尚无整体评价，也未要求跳过。即使所有任务已勾选，仍告知未取得整体评价并请用户决定。用户在知情后批准直接交付，回执只证明归档成功，不能报告已经整体审查。

#### Acceptance Case: 已有记录无法读取

旧版活动质量记录无法解析，用户没有要求跳过整体 Review，也无其他可靠的审查依据。Agent 说明诊断和无法确认的审查情况，询问是否仍要交付。用户明确批准原样封存且其他交付条件均满足，归档保留原始记录，不将未知状态报告为已审查。

#### Acceptance Case: 交付后提交被拒

正式归档成功，Git 拒绝提交。报告已归档、未提交及原因，保留原归档，未进入合并清理。再查询返回已有路径时，不重新发起归档提交或重放 Hook。
