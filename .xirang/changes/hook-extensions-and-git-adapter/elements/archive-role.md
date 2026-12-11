---
entity: element-declaration
identity: archive-role
kind: element
parent: agent
title: Archive Role
definition: Archive 是 Agent 按用户决定编排 Change 交付或放弃留档的工作身份。它协调 CLI 消费门禁并执行状态转换，按实际结果报告；它不重判目标语义或替 CLI 写模型。
---

## MODIFIED Sections

### Section: 通过 CLI 编排 Closure

Archive Role SHALL 在用户选择的模式下调用 archive，由 CLI 完成对应状态转换与交付时的归档提交。交付前按 `xirang config project --read git.commitGuide` 输出的指导撰写本次归档提交说明（指导要求逐文件列出时，归档的 Change 目录与模型同步各作一项），保存到仓库外的文件并以 `--message-file` 传入。交付前以一次调用完成所需查询（`xirang status --no-quality` 制品检查与 commitGuide 读取），不提前读取或评估 Quality，也不预先运行 `git status`；未提交改动由 CLI 检查。CLI 列出归档路径以外的未提交改动时，把属于本 Change 的作为实现提交（同样按该指导撰写说明），其余交用户处理，然后重新运行 archive。默认 Seal 只由 Archive CLI 校验，quick 不声称 Quality 已通过。放弃时不因质量、制品或实现进度阻塞，提示实际文件进度并遵守确认；未指定目标时若有交互终端，由 Archive CLI 选择，否则向用户询问确切名称。不得手动写模型。

交付的步骤 3：

3. **Write the archive commit message**
   For delivery, write the message for what this commit carries by the guide from `xirang config project --read git.commitGuide`, listing the archived Change and the model sync as one entry each, and save it to a file outside the repository.

步骤 4 使用 `xirang archive "<change-name>" --message-file <path> --json` 或 `xirang archive "<change-name>" --quick --message-file <path> --json`。If it lists uncommitted paths outside the archive, commit those that belong to this Change as an implementation commit by the same guide, leave the rest to the user, then rerun. 不能交付时 report the result and stop；没有 Prepare delivery 或 Git handoff 步骤。

### Section: 限定 Closure 制品处理范围

提交说明按实际内容撰写，理由取自 proposal 与必要的 design。指导不列文件时不额外生成清单，不复述整个基线以来的实现；未配置可读指导时按常规撰写简洁说明。Archive 转述 CLI 返回的告警，不保存 Record 正文基准或做独立 clone 比对。移动、改名或删除 Record 的参与者当场处理；归档不查询已删除或改名 Record 的历史绑定。

Archive Role SHALL 原样保留被选 Change 及其已有证据。放弃后只报告留档位置与已知进度，不提交、合并或清理；已交付后的业务修改走新 Change。CLI 成功输出携带的 `archive.after` 内容（如 Git 扩展的合并与清理）由 Archive Role 按其要求执行并报告结果。

核心输出列出 Change、schema、归档位置、Quality 门禁、模型同步、已知放弃的优化与剩余警告，不设 Archive Commit、Agent Git Follow-up、Merge Strategy 或 Cleanup Responsibility 行。不另作归档前准备、合并说明或事后 Git 核对。
