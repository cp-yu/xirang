---
"xirang": patch
---

`xirang setup` 与 `xirang update` 只清理息壤自己的受管制品，保留仍在使用的 OpenSpec 和 OPSX 制品。

- **BREAKING**：PowerShell 补全改用 `XirangCompletion.ps1` 和 `Get-XirangChanges`、`Get-XirangArchiveChanges`、`Get-XirangContracts`。新版不管理旧脚本。已安装旧版息壤补全的用户应先用旧版卸载，再用新版安装，以免重复加载；直接调用旧函数的脚本需更新名称。安装或卸载需要辨别已有配置时，请确保本机可调用 PowerShell；无法安全解析时不会修改脚本或配置。
- **BREAKING**：新 Proposal 使用 `## Improvement Goals` 代替 `## What Changes`，依赖标题的工具需更新匹配规则。每项破坏性变化需标明失效用法及必要行动。Tasks 仍用 `Proposal:` 引用改进目标。
- **BREAKING**：Decision Record 仅按文件名管理。文件头含 `explorationId` 或 `slug` 时，需对照诊断指向的 `record.md` 去掉旧字段，原件不会自动改写。`xirang record list` 不再检查 Change 目录中的历史记录。
