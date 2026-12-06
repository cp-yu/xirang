---
entity: element-declaration
identity: status-command
kind: element
parent: deterministic-operations
title: Status Command
definition: Status Command 定义 xirang status 对 Change 制品、目标、绑定 Record 覆盖状态与默认 Quality 状态的查询，以及空查询和错误的结果。
---

## Specification

### Section: Status command exits gracefully when no changes exist

未提供 --change 且不存在任何活动 Change 时，status SHALL 返回有效的空查询结果并以 exit code 0 退出。JSON SHALL 返回 {"changes":[]}；文本 SHALL 明确表示没有活动 Change，不附创建指令或通用成功回执。该结果 SHALL 与无返回数据操作成功时的空 stdout 区分。

### Section: Existing status validation behavior is preserved

存在活动 Change 但用户未提供 --change 时，status SHALL 非零退出，并在 stderr 给出 Missing required option --change 及可用 Change。显式指定不存在的 Change 时 SHALL 非零退出，并报告 Change '<name>' not found。--json 时诊断 SHALL 为结构化 JSON。

无活动 Change 的优雅退出只适用于未选择目标的 status 查询；显式指定不存在的目标不得变成成功空结果。

### Section: 不读取 Quality 的制品状态

`xirang status --no-quality` SHALL 保持制品状态、目标计数和非 Quality 诊断，不读取 Quality 记录、不评估 Review、Opt 或 Seal，也不输出 Quality 诊断。其 `ready` 与 `blocked` 只描述制品与目标，不表示该 Change 的 Quality 门禁已通过。未指定该选项时，状态查询保留既有的 Quality 评估行为。

### Section: 报告绑定 Record 的覆盖状态

`xirang status --change "<name>"` SHALL 为该 Change 的每份绑定 Record 报告文件名、覆盖状态（current、stale 或 missing）以及相关范围是否发生 drift 与变化的 identity；判定规则由 Record 覆盖状态核对承担。查询只读，不重做覆盖检查，不修改 Record、覆盖结果或 Change。没有绑定 Record 时不报告记录项。`--no-quality` 不影响该报告。显式 `--no-records` 只跳过 Record 覆盖及相关 drift 查询，其余结果不变，可与 `--no-quality` 同时用于 Archive 制品预检。覆盖状态不改变制品与目标的 `ready`/`blocked` 含义；是否开始实现由 Apply 依据该报告判断。

- **绑定两份记录且一份过期**

  - Change C 绑定 r1、r2，r2 在覆盖记录后被修订
  - status 报告 r1 为 current、r2 为 stale，均无相关 drift。

- **相关范围被其他 Change 修改**

  - r1 的覆盖位置所在 Section 被另一个已归档 Change 修改
  - status 报告 r1 的相关 drift 及该 identity；覆盖状态按 Record 与本 Change Delta 是否变化单独报告。

- **没有绑定记录**

  - Change 未绑定任何 Record
  - status 不输出记录项，其余结果不变。

### Section: 指出首个 Change 的目标读源

`xirang status --change <name>` SHALL 在每次查询时根据当前基准回答，不依赖阶段会话或安装时留下的标记。仅当工作区已初始化且正式模型没有语义内容时，文本与 JSON 才指出：以已有 Change 校验入口验证当前版本；通过后，从本次 `semantic-delta` 制品列出的实际输出读取目标声明、Contract 等所需的完整内容。此时有效目标全部由该 Change 的新增语义给出。status 不嵌入正文，不代跑联合校验；路径可读、制品齐全或 `state: ready` 均不证明目标有效，不代替绑定记录覆盖、drift、整体就绪与用户实施授权。损坏的现存 Formal 不得触发首建提示；有效 Formal 已有语义内容时不输出首建提示，不要求消费者再做首建检查。

- 首次进入或新会话恢复：已 setup，基准没有语义内容，活动 Change 含根 Kind 和唯一根。status 给出该 Change 的校验与读源；校验通过后从所列单元读到完整目标，无须先 Build 或发布 Formal。记录过期或相关 drift 时仍停在相应门禁；仅有设计确认而未授权实施也不开工。
- 只有 scaffold，或 Delta 包含两个根：同一提示可说明将来从哪里读取，不把缺少的文件列为已存在，也不把无效目标或制品缺口变成可实施状态。
- 暂停期间基准已有有效语义内容：再查同一 Change 不再给出空基准的读源，重新按现有模型及原有覆盖、drift、校验结果判断，不沿用上次提示。
