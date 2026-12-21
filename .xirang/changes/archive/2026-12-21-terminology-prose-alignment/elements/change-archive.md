---
entity: element-declaration
identity: change-archive
kind: capability
parent: archive
title: Change Archive
definition: Change Archive 是 CLI 结束活动 Change 的统一能力。交付在一次调用内同步模型并归档原始制品，放弃只归档制品。正式归档后独立处理本次本地资料并报告实际结果。实施评价、用户授权判断及后续 Git 操作不属于此能力。
---

## MODIFIED Sections

### Section: Edge Cases and Exception Handling

两种模式新归档均在任何写入前读取 `archive.after`。读取失败时报告错误，保留当前 Semantic Model、活动 Change、绑定 Record 与 HEAD，修复或禁用扩展后可重试。仅新归档成功时交付预读内容。查询既有归档既不读取也不交付。

交付在写入前拒绝完全空的 Change，提示补充实际制品。完全空指 Change 目录树不存在用户创建的 Change 制品，仅有空目录或根层框架控制文件 `.change-instance-id`、`.git-isolation.json`、`.quality.json`，没有绑定 Record 且没有待写模型单元。仅缺少 Delta 或 `tasks.md` 不构成完全空；放弃可归档空目录。非 Git 仓库不能交付。独立 `xirang sync` 为未知命令；`--quick`、`--no-sync`、`--no-validate`、`--no-verify` 为未知选项，不提供兼容别名。

缺少工作区、找不到 Change、目标目录冲突或权限错误时给出具体诊断，不覆盖其他归档。某份活动 Record 的路由头不可解码为 UTF-8 或元数据无效时，文本与 JSON 调用均给出警告，按 [Decision Record Operations](element:decision-record-operations) 提供完整文件的模板路径。该记录按非本次绑定处理，原样保留在活动目录；这只适用于归档，`xirang record status` 等入口仍报错。绑定 Record 为符号链接、逃逸受控根目录或与归档目录中已有文件冲突时，拒绝并指出该 Record，不改动当前 Semantic Model 或活动制品。

同一工作区的交付和放弃互斥进入写入与补偿阶段。不能排除另一次归档仍在进行时，拒绝写入并报告 `ARCHIVE_WRITE_BUSY`，仅说明操作受阻及可能的原因，不附建议。竞争解除后可重试。调用方保持本次 Change、绑定 Record、归档路径及要写入的当前 Semantic Model 文件由归档命令独占。CLI 不协调不遵守约束的外部写入。拒绝目标冲突，不把可识别的半成品当作成功归档。

同一进程内，正式写入、Change 或绑定 Record 移动失败时，撤回本次写入和已完成的移动，恢复活动原件，可重试。回滚自身失败时报告实际错误，不宣称恢复成功。进程被强杀或断电后不维护恢复日志，不承诺下次调用自动恢复、续跑或回滚；对照 Git diff、实际模型、Change 与活动记录核实现场，不整体覆盖无关改动。

正式归档成功后，私有副本或写锁清理失败只告警。没有本次 Exchange 不影响成功；无法核实原始根、目标已存在、移动或统计失败时保护原件并独立警告，不覆盖、不撤回正式结果、不阻止后续操作。文本与 JSON 调用均可取得已确定的容量提醒及警告。
