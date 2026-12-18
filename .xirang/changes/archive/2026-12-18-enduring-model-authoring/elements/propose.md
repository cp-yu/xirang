---
entity: element-declaration
identity: propose
kind: element
parent: intent-first-path
title: Propose
definition: |-
  Propose 是 Intent-first Path 中形成和修订 Change 的阶段。它依据确认意图、有效 Summary 和适用 Record 组织 Semantic Delta 与 Change Plan，处理直接裁决及 Apply 交来的裁决，判断修订影响并核对目标语义、计划和任务的一致性。它交付可实施的 Change，不实施项目、更新正式模型或关闭 Change。
---

## ADDED Sections

### Section: 使用决策依据

Propose SHALL 在入口读取[Decision Recording](element:design-record) 的共享指导，通过 `xirang record list` 主动发现相关 Change-context 记录，不以 Summary 是否提及为前提。适用记录为已绑定到目标 Change 的记录及适用的未绑定 Change-context 记录；绑定到其他 Change 的记录不适用。目标 Change 确定后 SHALL 经 `xirang record bind <filename> --change "<name>"` 绑定所选的未绑定记录，绑定后记录保持活动。首次接手时完整读取当前记录，核对上下文与适用 Summary。编写相关部分确需核对时 MAY 使用 `record show <filename> --entry ...` 选择条目，不要求每段或每次局部更新前重读全文。

Propose 与 Explore 共用记录。MAY 自主写入和维护 pending 问题、假设、建议；accepted、excluded 及既有确认的实质修改 SHALL 获用户允许，再经 CLI 局部更新，不将自行推导写成用户确认。有效上下文未发生变化时 SHALL 复用完整最新的记录内容；局部更新以 CLI 返回的本次差异及已知条目为依据。无法确定当前记录状态时重新加载后调和，不猜测或覆盖。

SHALL 按需使用 `record status` 和 `record validate` 核对基准或格式。发生上下文压缩、会话切换、相关 Semantic Model drift 或无法确定当前记录状态时，重新建立完整依据。只编译已采纳且适用的规范内容，保留条件、数值、时序、例外与具体例子；结构部分编成匹配 Delta 或确认 no-op，不按实现关系重新派生。记录不是完整 Semantic Delta；一次性约束落实到计划，持续要求对照完整目标模型，说明材料按性质进入 Plan 或 provenance。

无记录时 SHALL 核对用户明确豁免或本次无 normative 内容声明；未声明不得当作隐式豁免或确认内容已落实，先取得记录决策，不建立空记录。记录维护本身不要求返回 Explore；需要重新实验或方向重探时返回 Explore。

Propose SHALL 记录自身及 Apply 直接取得的设计裁决，按共享协议维护并绑定首份或后续适用 Record。复用 Explore 已记录的内容。起草和审阅中出现的新来源也适用，修改相应制品前先完成绑定。若裁决仅确认已有语义，可以只更新 Record。无记录时不为凑齐流程创建空记录。

## MODIFIED Sections

### Section: 编写完整 Semantic Delta

Propose SHALL 以 Semantic Delta 完整表达本次持久模型变化，没有模型变化时声明空差量。

- **目标设计已明确**

  - Agent 编译目标状态
  - Delta 完整表达新增、修改或移除的语义

首个 Change 的语义基准为空时，Propose SHALL 以空基准编译全部目标单元，建模时包含项目选定的 Kind、唯一根以及目标所需的其他单元。修改或移除已有 Section 时核对其 Formal 原文；新增 Element 或 Section 的目标来自已确认设计，不要求从 Formal 读到尚不存在的对象。只读审阅不写入正式模型；不得用空基准替代损坏的已有模型。

### Section: 编写完整 Change Plan

Propose SHALL 以 [Change Plan](element:change-plan) 完整表达本次意图、价值、改进范围及影响、约定方案及理由、取舍、风险与验证策略，并依据实际工作形成 Tasks。保留用户指定次序及方案所需的技术约束，避免预猜实施细节。修订时保留既有进度、修正、细化与用户处置；若跳过影响成果或必要约束，按用户裁决调和 Change。对已经实现的工作核对其结果，不虚构目标。

### Section: 遵循共享 Contract 语义

Propose SHALL 以完整目标模型联合审视受影响 Elements 的 Declaration、Contract 和关系，覆盖承接或细化原有语义的 Elements。Contract 在宿主层级完整表达保证；按可独立演进的机制或规则体划分 Section，以 Section 为 Contract 的差量单位。具体验收案例写在 `Key Acceptance Cases` 中，与规则共同明确承诺。保留必要的跨层承诺，同层不重复维护同一义务。

### Section: 验证确认内容到目标语义的覆盖

Propose SHALL 在审阅前对照用户确认、完整适用记录、计划与目标模型，核实承诺的条件、例外、数值、时序和正反例。新建和复杂修订检查整个 Change，普通修订检查受影响内容及其关联影响。已有语义满足时可确认 no-op。CLI 负责结构一致性，语义判断由 Propose 完成，不生成独立证明。

影响当前 Change 的 pending 问题须解决，不能忽略后宣布就绪；不影响当前目标时记录理由。excluded 仅保留必要理由，informative 进入 Plan 或来源历史，不强写为 Contract 承诺。输出简明语义判断与未覆盖身份，不以位置存在或 CLI 通过证明语义完整；按适用范围补齐遗漏，缺决策先询问用户。豁免或无 normative 内容时显式声明无条目需覆盖。

### Section: 标识跨机制的高风险保证

Propose SHALL 核对保证跨越不同机制时的实际风险，尤其是用户能否得到连续的结果。草稿审阅时，若失守会改变用户关心的结果，指出保证及对用户的后果。分组起草时包括与其他已知组的交互；新发现或实质变化的风险在下次征求反馈或报告就绪前说明。`design.md` 随方案说明实际风险及应对，不要求逐项列出保证或涉及的机制。

对多步骤保证 SHALL 推演中断或部分成功时允许的状态、要求的结果及须拒绝的状态。按适用范围分别落实到本次方案或长期承诺。可独立验证的部分仍作为同一 Change 的目标，不因涉及多个机制、目标数量或保证数量而建议拆为多个 Change。

### Section: 按影响修订已有 Change

Propose SHALL 统一处理用户直接要求和 Apply 转交的修订。根据语义复杂度、不确定性和对既有承诺的实际影响决定检查深度。Element、Section 与文件数量均不能决定复杂度，不另设评分。修订设计须已获用户批准，已明确的同一裁决不重复询问。

目标明确、后果可直接确定时，直接修订相关制品，按已确认意图检查受影响承诺、验收结果、设计决定、目标和验证方向。检查以实际关联为界，无需整单重审。复杂修订执行完整的适用 Propose 流程。发现更广影响或未解依赖时扩大复核，必要时转入完整流程。每次修订均对当前 Change 做确定性校验。只有整个 Change 已就绪才可交回实施。

对确认决定和合理补充，Propose SHALL 分别判断：目标、方案、工作或验证策略受影响则修订 Plan；目标模型不足以准确表达长期要求才修订 Delta。普通修订复核编辑及由此可能不准确或不完整的其他内容。

### Section: 建立形成依据

Propose SHALL 承接 Explore 形成的已确认 Design Summary，忠实编译已确认的决定。存在 Decision Record时核对 Summary 所依赖的版本，变化影响原结论或仍有冲突时先调和并重新确认。缺少有效 Summary 时，依据项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案及验证方式的理解，不把给定路线当成完整意图。复用已明确的内容，解决会影响目标的 Definition、Contract、结构与其他实质缺口。

### Section: 写明保证的适用边界

Propose SHALL 按共享语义写作规则检查承诺的实际含义。不同的入口、输入来源、环境或其他条件会使合理读法产生实质不同的义务时，写清有依据的适用边界。持续约束由目标 Contract 表达，仅限本次的要求及方案取舍由计划表达。意图不明或需要改变已确认承诺时，先解决决策缺口。验收依据可区分的决策情形，不要求穷举自然语言措辞或格式组合。

### Section: Key Acceptance Cases

Propose SHALL 对照当前意图、既有承诺和实际影响判断是否就绪，说明风险并按授权交接。
#### Acceptance Case: 多个 Element 的普通修改
用户已确认两个 Element 的同一超时时间由 30 秒改成 60 秒，确认无其他依赖。直接同步关联目标、验收与计划并校验，无需重审无关内容。
#### Acceptance Case: 一个 Section 内的大量新增内容
同一 Section 中加入并发状态、先后顺序和失败处理。即使只改一个 Section 也走完整的适用流程，检查边界及竞争序列。
#### Acceptance Case: 裁决已经满足
用户裁决与现有 Contract 和计划一致，但需要保留该裁决。Propose 更新 Record，核实已有承诺后交回，不制造语义差量。
#### Acceptance Case: 已有设计与直接提议
有已确认的 Summary 时复用有效决定。用户仅说“加一个缓存”且无有效 Summary 时，先查明要解决的问题以及缓存是否为明确约束，不据此直接确定目标。
#### Acceptance Case: 约束没有字面冲突
用户只要求提高审查效率，未点名“逐项验证全部保证”。项目证据表明这项约束可能造成重复审查。Propose 查明它曾用来防止漏掉其他入口，对照如今的遗漏风险和返工代价。用户尚未决定是否保留原承诺时，先说明各选项和建议，请用户选择；已确认按各项改进的实际结果与风险取证时，直接修订受影响的旧约束并说明。
#### Acceptance Case: 整理表达与取消职责
用户说明“细枝末节的内容点的话，我觉得可以放权”。局部组织有多种合规方案且无实质权衡，Propose 自行选择并附依据呈现。删除一个 Element 会取消已确认承诺时，先取得用户决定。
#### Acceptance Case: 交互与已授权实施
默认在决定齐备后集中呈现完整草稿。用户要求分组时，呈现该组实际机制、目标和验证方向，听取反馈再继续。用户在 Explore 时说“实施”并同意经过 Propose 与 Apply，或审阅后说“开始实现”，整个 Change 就绪后披露补充、依据、位置及警告，继续 Apply，不索要整单接受；仍有扩大范围的缺口时先请用户裁决。
#### Acceptance Case: 形成结束
完整意图先行 Change 已通过校验，Delta 与三份 Plan 文档分工明确。仅授权 Propose 时，报告就绪，项目实现和正式模型仍未按该 Change 修改，Change 保持活动。
#### Acceptance Case: 漏归档会导致记录不可找回
两份绑定记录应随 Change 封存，若只提交一份就清理工作树，用户将无法从归档找回另一份。Propose 在审阅时直接说明这项后果，在设计风险中说明记录移动与 Git 交付的风险及应对。
#### Acceptance Case: 中间状态写入 Contract
Build 复制了记录快照，确认前活动来源发生变化。Contract 写明快照可以留在 Candidate，但不能继续按原审阅版本提升。
#### Acceptance Case: 环境相关的保证
独立检出可复现自查依据，结果取决于 Git 配置与文件名编码。写明覆盖实际读取的已跟踪文件、未跟踪文件与目录内容；仓库本地 Git 配置覆盖与非 UTF-8 文件名是否排除仍需用户选择时，先取得决定。
#### Acceptance Case: 超出依据的保障作为建议
已确认的脱敏设计及适用项目要求均未涵盖刻意取与响应头相同值的 Cookie。认为值得扩大识别范围时，先请用户决定，不直接扩大 Contract。
#### Acceptance Case: 损坏输入不推断
已确认 update 不改写无法解析的配置，check 对无法解析的配置只报告 `CONFIG_UNREADABLE`，对可解析配置报告不可读的引用。成文和局部修订后都保留这一区别，不要求从损坏输入中推断旧引用。

## REMOVED Sections

### Section: 处理已确认设计记录
