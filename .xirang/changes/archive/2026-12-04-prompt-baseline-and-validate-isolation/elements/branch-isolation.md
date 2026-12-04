---
entity: element-declaration
identity: branch-isolation
kind: element
parent: apply
title: Branch Isolation
definition: Branch Isolation 定义 Apply 在正常连续执行路径中选择 Git 隔离方式、保护初始工作区状态、迁移 worktree 改动文件集并持久化证据基线的行为。它支持 branch、worktree 与 current-branch 三种方法，并将后续导航、merge 与 cleanup 交给 Archive。
---

## MODIFIED Sections

### Section: 非 worktree 初始 dirty state SHALL 经过 router 门禁

首次选择隔离且 provisional method 为 branch 或 current branch 时，Isolation router SHALL 将 `.xirang/changes/<name>/` 内文件和 `xirang status --change "<name>" --json` 列出的本次 Change 已绑定 Record 直接纳入本次 baseline 范围，不对此请求确认。Record 归属以 CLI 返回的绑定清单为准，不因其位于 Change 目录外或未被 Git 跟踪而改变；比较路径时使用平台路径规则，Windows 不依赖固定斜杠。

初始 `git status --short` 在排除上述路径后仍有剩余路径时，router SHALL 只针对剩余路径等待用户选择：改用 worktree、明确把剩余改动纳入本次 baseline，或停止 Apply。没有剩余路径时 SHALL 不发起该询问。Apply MUST NOT 自动 stash、commit、reset、clean 或丢弃已有修改；worktree 仍使用其独立的迁移流程。

- **只存在本次 Change 的文件**：新分支或当前分支的工作区只有 `.xirang/changes/<name>/` 文件和 `.xirang/records/` 下本次已绑定、但未纳入 Git 的 Record 时，二者直接纳入 baseline，无需确认，也不因此改用 worktree。在 Windows 上以平台路径表示同一组文件，决定不变。
- **混有本次 Change 之外的修改**：若还有未绑定、绑定到其他 Change 的 Record 或其他剩余路径，Apply 只针对剩余路径提供三个选项。门禁解决前，不读取 branch / current-branch reference，也不创建分支。
- **门禁改选 worktree**：用户改选 worktree 时，router 最终选择 worktree，Agent 只读取该方法的 reference，并按其既有规则迁移。
