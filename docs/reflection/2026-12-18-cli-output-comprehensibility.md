# CLI 自查：把正常读取成本和发现遗漏的能力分开测

`cli-output-comprehensibility` 的 G7 重放了 `enduring-model-authoring` 复盘中反复查询的案例。用同一份 Change、同一模型 `llmgw/gpt-6.2-sol` 和独立新会话，对照 `d462b96c6` 和本次 CLI 及配套指导。两次都正确识别 6 个对象、14 个 Section，工具调用从 9 次降到 5 次，其中 `expected` 从 6 次降到 2 次。新版仍用 Python 选取 JSON 字段，但没有另写核对逻辑。

再把一个约定内的修改换成一个约定外的修改，保持总数为 14。新版 Agent 找到了漏改的 `workspace-update / Business Logic` 和多改的 `change-archive / Scope and Non-goals`，但调用了 3 次 `expected`，并用 Python 比对集合。只看总数会漏掉两处偏差；只看有没有脚本，又会把筛选字段和重建核对逻辑混在一起。

下一次优化可对照：在现有索引基础上，按需只取所选对象的变化和层级，能否减少为避开长正文而做的字段筛选？保留总数不变的错换样本，同时记录漏报、误报、重复查询、返回量和脚本用途。各条件本次仅一次，且 CLI 与指导一起变更，不能据此推算普遍节省或归因于单个字段。

本地证据：本 Change 的 Exchange 下 `g7/{evidence.md,results.json,prepare.sh}`。`b96d713dd/replay.log` 核实最终实现的相关查询输出与样本一致，未重跑模型。独立审查意见已随 `1d02bdbee` 和 `b96d713dd` 提交；Exchange 不随 Git 分发。
