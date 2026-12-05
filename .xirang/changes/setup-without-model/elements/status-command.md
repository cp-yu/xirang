---
entity: element-declaration
identity: status-command
kind: element
parent: deterministic-operations
title: Status Command
definition: Status Command 定义 xirang status 对 Change 制品、目标、绑定 Record 覆盖状态与默认 Quality 状态的查询，以及空查询和错误的结果。
---

## ADDED Sections

### Section: 指出首个 Change 的目标读源

`xirang status --change <name>` SHALL 在每次查询时根据当前基准回答，不依赖阶段会话或安装时留下的标记。仅当工作区已初始化且 Formal 目录确实不存在时，文本与 JSON 才指出：以已有 Change 校验入口验证当前版本；通过后，从本次 `semantic-delta` 制品列出的实际输出读取目标声明、Contract 等所需的完整内容。此时有效目标全部由该 Change 的新增语义给出。status 不嵌入正文，不代跑联合校验；路径可读、制品齐全或 `state: ready` 均不证明目标有效，不代替绑定记录覆盖、drift、整体就绪与用户实施授权。损坏的现存 Formal 不得触发首建提示；有有效 Formal 时不输出首建提示，不要求消费者再做首建检查。

- 首次进入或新会话恢复：已 setup，Formal 缺失，活动 Change 含根 Kind 和唯一根。status 给出该 Change 的校验与读源；校验通过后从所列单元读到完整目标，无须先 Build 或发布 Formal。记录过期或相关 drift 时仍停在相应门禁；仅有设计确认而未授权实施也不开工。
- 只有 scaffold，或 Delta 包含两个根：同一提示可说明将来从哪里读取，不把缺少的文件列为已存在，也不把无效目标或制品缺口变成可实施状态。
- 暂停期间已有有效模型发布：再查同一 Change 不再给出缺失基准的读源，重新按现有模型及原有覆盖、drift、校验结果判断，不沿用上次提示。
