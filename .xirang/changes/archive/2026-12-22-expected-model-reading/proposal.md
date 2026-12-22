## Why

Agent 核对一个 Change 时，有两件事现在很难做好。

- **概念退役或改名后查不全。** Semantic Delta 和 `xirang expected --all` 都不给出未改动 Section 的正文，残留的旧说法只能靠逐轮 Review 发现。重放两个历史 Change：后来修正的 30 处中，有 10 处不在 Delta 改动的内容里。现有命令要查全，得先列出约 130 个 identity，再从约 1 MB 夹杂旧文的输出里筛选。
- **看不出层级有没有变。** 改动索引不写父节点从哪里移到哪里，也不说明层级没有变化。Agent 因此取回完整详情，再写脚本筛字段。同一组 6 个对象，完整 JSON 约 114 KB，所需信息只有约 2 KB。

编译和序列化 Expected Semantic Model 的能力都已具备，补上读取出口即可解决，改动集中在一个命令和两处指导。

## Improvement Goals

- **完整检索 Expected Semantic Model**：`xirang expected <change> --export <directory>` 把完整的 Expected Semantic Model 写成项目外的快照，包含未改动的内容，Agent 可用任意工具检索。命令不写入项目。
- **一次看清变化范围和层级**：默认改动索引直接给出父节点变化及其计数，不必读取正文就能确认声明、Section 和层级改了什么，或确认层级没变。`xirang show` 使用同一份索引，同步受益。
- **在需要时用上这些读法**：Agent 能按问题选择范围最小的读取方式；概念退役、改名或重新定义时，会对照完整模型查找不再成立的内容。

不在 CLI 中增加正文检索，不调整 `xirang show` 与 `xirang expected` 的分工。内容是否仍然成立，由 Agent 判断，CLI 不作结论。

## Impact

- **Agent**：Propose、Apply、Reviewer 和 Optimizer 共用的目标语义读取指导会更新；Propose 审查增加一项有条件的核对，普通 Change 不增加步骤。
- **CLI 使用者**：`xirang expected` 与 `xirang show` 的索引和计数新增父节点信息，原有字段与含义不变。没有不兼容变更，不需要迁移数据。
- **磁盘**：每次导出会在指定目录留下约 1 MB 文件（以息壤自身模型计），由调用方管理。
