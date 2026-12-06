---
entity: element-declaration
identity: design-record-operations
kind: element
parent: deterministic-operations
title: Design Record Operations
definition: Design Record Operations 是管理中间设计记录的 CLI 确定性操作集合。它按文件名管理记录，包含完整与选择读取、局部更新、结构与上下文校验、Record 与 Change 的绑定、内部指纹绑定的覆盖记录及覆盖状态判定；不承担用户意图裁决、自然语言语义判断、Record 归档移动或正式模型提升。
---

## MODIFIED Sections

### Section: 校验记录结构与上下文

create、update 与 validate SHALL 对结构部分做确定性校验：Element Kind 与 Relationship Kind SHALL 存在于当前 Metamodel 或记录中未删除的 Kind；Element parent SHALL 解析到当前模型或记录中未删除的 Element，或按 Kind 规则为 Project Root；Relationship 两端 SHALL 解析到当前模型或记录中未删除的 Element；字段 SHALL 限于对应实体已声明的字段。已初始化工作区没有语义内容时，首次 Explore 可为首个 Change 创建、读取和更新确认记录，无须先 Build；与初始 Build 一样，结构引用只从记录自身解析。空基准可用于绑定、覆盖和 Apply 入口核对；出现语义内容时须重判相关 drift，不能沿用旧依据。Validation SHALL 同时报告格式、文件身份、显式上下文关联与模型变化，不推断自然语言冲突或完备性；相关上下文变化 SHALL 阻止复用旧检查结论。存在而损坏的模型 SHALL 报错。

- **结构引用无法解析**

  - 结构对象使用不存在的 kind，或 parent、Relationship 端点既不在当前模型也不在记录中
  - 返回带对象 identity、字段与原因的稳定诊断，拒绝写入。

- **合法缺失与损坏分离**

  - 首次 Explore 在没有正式模型的工作区为 Change 记录已确认设计，或初始 Build 保存记录；另一情形为模型已有内容但缺根或无法解析
  - 前者可按记录自身解析并保存，后者失败并保持记录不变；不能将无法读取的模型当作有效空模型。

- **格式合法不等于意图完整**

  - 记录通过格式与结构校验但仍可能遗漏某个行为例外
  - CLI 只报告确定性有效性，不输出已完成语义覆盖的结论。

### Section: 记录覆盖检查结果

`xirang record coverage` SHALL 接收显式 named Change 或 active Candidate 的状态化检查结果。named Change 的 coverage SHALL 只接受已绑定到该 Change 的 Change-context Record；未绑定或绑定到其他 Change 时拒绝。每条 accepted normative 条目须有原子细节及位置，或显式声明不适用并给理由；每条 pending 条目须报告是否影响当前目标，不影响须给理由，影响而未解决则拒绝。excluded 与 informative 无须目标承诺位置。不得以记录中出现过为由要求所有条目编译，也不得漏检已采纳义务。

CLI SHALL 拒绝未知条目、缺失必需结果、空细节、未覆盖细节、无理由的不适用/不影响声明、仍影响目标的 pending 结果，以及与 nature 或 decision 不一致的结果类型。Agent 判断适用性与理由是否成立，CLI 不推断自然语言语义或用户授权。

命名 Change 必须先从有效基准成功应用全部 Delta 并通过目标校验；冲突 ADDED 留下的旧声明只能用于诊断预览，不能据此签发或替换覆盖凭据。位置在 Expected Semantic Model 或 Candidate 中须真实存在，可为 Element Declaration、Section、Acceptance Case、Relationship、Element Kind、Relationship Kind、Authored View。Element 位置须附当前原文摘录，匹配可忽略空白及 GFM 识别的 Markdown 强调或行内代码定界符。链接地址、标识符与代码内容中的字面标点须保留；逐字截取行内代码内容时允许省略外部反引号。摘录仍须含实际内容且匹配 Declaration 的 title/definition、Section（含案例）或案例名称/正文；其余实体按 identity 校验。对 named Change，CLI SHALL 在写入 coverage 前将记录结构逐字段与 Expected Semantic Model 比对；结构对象缺失、已确认字段不一致或 `removed: true` 对象仍存在时拒绝并报告差异。Candidate 的结构比对由 `xirang candidate validate` 执行。

全部通过才由 CLI 自动计算指纹，连同检查结果写入覆盖结果；调用方 SHALL 不抄传或提供 sourceVersion。named Change 的覆盖结果 SHALL 绑定 Record 内容 hash、本 Change Semantic Delta 的指纹，以及相关范围在当前正式模型中的内容；相关范围为 Record 关联的语义对象（结构对象与显式关联 identity）与覆盖结果指向的位置。active Candidate 的覆盖结果 SHALL 绑定 Record 内容 hash 与 Candidate 四分区单元精确路径及字节的指纹，写入符合 Candidate NFC 规则的 JSON；用转义保留非 NFC 字符串的原始解码值，不修改已校验的摘录或来源 Record 字节。指纹不使用递增修订号，不纳入 proposal.md、design.md 或 tasks.md 内容。同一 Change 中每份 Record 的覆盖结果 SHALL 分别保存，记录一份不替换或失效另一份。coverage SHALL 保留活动 Record，不复制、移动或删除来源。任何失败返回诊断，不写入或替换已有结果。

- accepted normative 条目少报一条，或细节摘录不存在：拒绝并指出条目与细节。
- 目标原文含 `MAX_RETRIES`，摘录将其改成 `MAXRETRIES`：Change 与 Candidate 覆盖均拒绝；Candidate 复验也拒绝已保存的错误摘录。
- pending 问题影响当前 Change：拒绝；不影响且有理由可记录。
- excluded 方案与 informative 实验依据：不要求虚构目标位置。
- 指向不存在的 Section，或只写“已覆盖”而没有原子细节：拒绝。
- Change 的结构记录确认 Element D 的 parent 为 X，目标为 Y，或标为删除的 Kind 仍存在：coverage 拒绝并逐项报告，不替换已有结果；修正后可重新记录覆盖。
- Change C 已绑定 r1 与 r2：先记录 r1 再记录 r2，两份结果并存。
- Record r3 尚未绑定 C 时对 C 记录覆盖：拒绝并提示先绑定。
