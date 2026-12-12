---
operation: MODIFIED
entity: element-declaration
identity: design-record-operations
kind: element
parent: deterministic-operations
title: "Design Record Operations"
definition: "Design Record Operations 是管理中间设计记录的 CLI 确定性操作集合。它按文件名管理记录，支持完整与选择读取、局部更新、结构与上下文校验以及 Change 绑定，不负责用户意图裁决、语义判断、归档移动或模型提升。"
---

## MODIFIED Sections

### Section: 隔离受控文件路径

Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法且与目录中的名称完全一致（包括大小写）的文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

- **Managed path 是 symlink**

  - 任一记录路径是 symlink 或逃逸受控根目录
  - 返回稳定路径错误，不跟随链接也不写入目标。

- **Windows 路径隔离**

  - 命令在 Windows 上创建、读取、更新或绑定
  - 使用平台 path API 和同一 containment 规则，JSON 中的路径保持 project-relative POSIX 表示。

### Section: 提供稳定 Record JSON Contract

Record 命令 SHALL 遵循 CLI 的结果与诊断通道：查询返回所请求的数据，无必要结果的成功操作静默，--json 不生成通用 envelope。普通输出 SHALL 不暴露内部内容指纹、重复摘要或完整 baseline。

- list SHALL 返回以文件名为身份的索引、识别记录所需的 context 及已绑定的 Change 名，不返回条目正文或 baseline；未绑定记录不报告 Change；空列表仍返回有效查询结果。
- create 在生成文件名时 SHALL 返回该名称；rename 的目标名称由调用方给出，成功无额外结果时静默。
- show SHALL 返回请求范围的完整当前内容；status SHALL 返回当前上下文状态与实际变化，validate SHALL 只报告问题；成功且无问题的 validate 静默。
- update 默认成功静默；显式 --diff 返回本次差异。bind 与 discard 成功且无必要结果时静默。
- 相关 drift SHALL 作为具体诊断报告，validate 的相关门禁失败时非零退出；JSON 诊断在 stderr，不回显整个记录。

### Section: 管理统一确认记录生命周期

xirang record 的 create、list、show、status、validate、update、rename、bind 与 discard SHALL 使用 .xirang/records/ 内的文件名称作为记录唯一标识符，不再维护 explorationId 与 slug 的双重身份，也不引入记录修订号。CLI SHALL 保留格式化和结构化编辑能力；合法文件可由用户直接编写或编辑，读取时按当前内容校验，不依赖只有 CLI 才能更新的记录版本字段。CLI SHALL NOT 提供 consume、`record coverage` 或其兼容入口。Change 和 Build 均无需逐条提交原子细节的位置与摘录，不生成或核验 Record 覆盖文件、覆盖指纹或覆盖状态。

Build 与 Change SHALL 使用独立的非空记录实例。条目 SHALL 显式包含 identity、nature、decision、content，结构只承载已确认目标；缺失状态不得默认 accepted，无法解析的格式须报错并保留文件，不自动迁移、删除或创建兼容副本。CLI SHALL 保留内部模型基准供 drift 检查，不将其作为普通命令回执。

CLI 对活动 Record 的写操作（包含归档移动与 Candidate 成功后的条件清理）SHALL 共用互斥保护，竞争操作不得覆盖已成功的绑定或修订；竞争无法取得写权限时报告冲突、保持现有记录。操作结束后释放锁失败 SHALL 单独报告清理警告，不替换成功结果或原操作失败诊断；未能清理的锁继续阻止新的 CLI 写操作，直到确认没有写入者后清理。并发保证只适用于 Xirang CLI 操作，不处理外部编辑器或其他非 CLI 进程并发原地写入。

- 非空 pending 条目可创建记录；条目和结构均为空时拒绝。
- 文件重命名后以新名称寻址，条目与结构对象的语义 identity 及已有绑定保持不变。
- 用户直接编辑合法条目后，show 和后续校验读取新内容。
- 已绑定 Record 仍可 update，discard 后不再属于任何 Change。绑定目标不存在不阻止 rename 或 discard。
- `xirang record` 仅接受所列子命令，未知操作报错且不写入。
- Agent skill/reference 及相关操作提示词 SHALL 要求经 CLI 完成 Record 操作，SHALL NOT 宣告可绕过 CLI 或允许 Agent 直接编辑。
- 不发现 .xirang/framing/ 为有效记录，不提供 framing 兼容别名。

### Section: 校验记录结构与上下文

create、update 与 validate SHALL 对结构部分做确定性校验：Element Kind 与 Relationship Kind SHALL 存在于当前 Metamodel 或记录中未删除的 Kind；Element parent SHALL 解析到当前模型或记录中未删除的 Element，或按 Kind 规则为 Project Root；Relationship 两端 SHALL 解析到当前模型或记录中未删除的 Element；字段 SHALL 限于对应实体已声明的字段。已初始化工作区没有语义内容时，首次 Explore 可为首个 Change 创建、读取和更新确认记录，无须先 Build；与初始 Build 一样，结构引用只从记录自身解析。空基准可用于绑定；出现语义内容时须重判相关 drift，不能沿用旧依据。Validation SHALL 同时报告格式、文件身份、显式上下文关联与模型变化，不推断自然语言冲突或完备性；相关上下文变化 SHALL 阻止复用旧检查结论。存在而损坏的模型 SHALL 报错。

- **结构引用无法解析**

  - 结构对象使用不存在的 kind，或 parent、Relationship 端点既不在当前模型也不在记录中
  - 返回带对象 identity、字段与原因的稳定诊断，拒绝写入。

- **合法缺失与损坏分离**

  - 首次 Explore 在没有正式模型的工作区为 Change 记录已确认设计，或初始 Build 保存记录；另一情形为模型已有内容但缺根或无法解析
  - 前者可按记录自身解析并保存，后者失败并保持记录不变；不能将无法读取的模型当作有效空模型。

- **格式合法不等于意图完整**

  - 记录通过格式与结构校验但仍可能遗漏某个行为例外
  - CLI 只报告确定性有效性，不输出已完成语义覆盖的结论。

## REMOVED Sections

### Section: 记录覆盖检查结果

### Section: 判定覆盖结果是否仍对应当前状态
