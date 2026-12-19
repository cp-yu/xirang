---
entity: element-declaration
identity: validation-commands
kind: capability-specification
parent: deterministic-operations
title: Check Command
definition: Check Command 是顶层 check 的确定性校验能力。它支持活动 Change 与正式 Element Contracts 的单项、批量和类型选择。对 Change 联合校验完整目标模型、绑定记录的确认结构与任务结构，按显式请求呈现编译器的差异预览，不修改来源或生成持久审阅制品。
---

## MODIFIED Sections

### Section: Business Logic

Change 校验 SHALL 先识别四分区的记法、操作及 identity 前置条件，再在同一基线上物化完整目标：已初始化且无语义内容时使用有效空基准，分区目录缺失等同该分区没有对象；非空模型无有效唯一根、来源不安全或不可读时不得当作空基准，联合检查 Metamodel、层级、引用、Contract 与任务结构。不能将源文件作为附加模块复制。声明与 Section 可在同一单元共同生效；仅有 Contract 操作时不要求结构操作。Contract 与结构源分别诊断，合并判定。

Section 输入只接受 ADDED、MODIFIED、REMOVED；按宿主与 trim 后区分大小写的标题映射。ADDED 要求该 Section 尚不存在（新 Element 可以新增 Section）；MODIFIED、REMOVED 要求它存在。映射后只检查本次 ADDED、MODIFIED 的完整目标 Section，不只检查修改行。REMOVED 没有目标正文；未改动的旧 Section 不因正文规则阻塞本次 Change。此范围不缩小完整目标的结构与引用校验。

Formal、Delta、预览、校验与交付 SHALL 按同一 Markdown 边界区分操作、Section 和字面示例；结构标记须出现在可承载该结构的位置。Section 正文不能完全为空：去掉 HTML 注释后只剩空白的 Section 报 `SECTION_EMPTY`；段落、列表、表格、代码围栏、非注释的原始 HTML 块与小标题都算内容，不按规范关键词判定。LF、CRLF、CR 不改变判断。Markdown 认出的 HTML 块整体保留，不解释标签，也不跨节点追踪 script、template 或注释状态。校验不改变 Formal 或归档中的 Markdown 原文。

单项、批量及预览中的 Change 校验 SHALL 对同一份成功编译的 Expected Semantic Model 逐份核对本 Change 绑定记录的 `structure`。按 identity 定位 Element、Kind 或有向 Relationship。已声明存在的对象必须存在，只比较明确指定的字段，显式 `parent: null` 也须相符，`removed: true` 要求对象不存在。未提及对象和未指定字段不受记录约束。无绑定时跳过此项。记录不参与合成目标，正式 Contract 单独校验不读取 Change 记录。

Section 的划分以可独立演进的机制为依据。单项与批量校验 SHALL 不因正文长度产生拆分建议或任何诊断；结构和正文规则仍独立适用。

### Section: Edge Cases and Exception Handling

任一源模块失败，整体 SHALL 失败，报告出错模块和位置，其余可解析内容仍可用。显式 `--preview` 可呈现确实可计算的部分，并以 `preview.complete: false` 与原因标明不完整，文本首行写明预览不完整；默认只报问题。Error、warning、info 指向源文件和结构化位置；错误给出可执行的修正指引（期望结构、示例标题和适用命令）。缺必要章节给出最小规范骨架并指向共享写作 reference。Section 为空时，说明该 Section 需要正文并给出合规示例。

- 重复新增建议用 MODIFIED；修改不存在的 Section 报其名并建议 ADDED；宿主不存在时说明不能修改。删除不存在的 Section 报错。非法 RENAMED Sections 报 `UNSUPPORTED_OPERATION`，提示先 REMOVED 旧标题再 ADDED 新标题。
- 显式 Change 不存在或已归档时报告 unknown active change，不校验其他 Change。引用未知 Element 时指出 Delta 路径和语义错误，不改 Formal。
- 四分区没有 Semantic Delta 源单元时，有 `.delta-noop` 才豁免无差量错误；无标记则报告 `No deltas found` 类错误并说明允许的 Section 操作。仅含导航占位的 Element 单元须与 Formal 声明一致；该单元可通过校验但不产生语义操作，无需 `.delta-noop`。

已绑定记录无法安全读取、格式非法或结构不一致时，对应 Change SHALL 校验失败，诊断标明来源。结构冲突给出对象 identity、字段及预期与实际差异。无有效目标时不得以局部编译结果证明一致。`--preview` 仍可显示可计算的差异，并按目标是否完整标明 `complete`。不得写回来源或结果。

### Section: Key Examples

以下用例 SHALL 以实际目标结构、诊断、读回内容及写入前后的状态为准。

#### 注释不产生结构

以下有效 Element Delta 只新增 Real rule；注释中的 Section 不进入模型结构；注释保留原文，不算作 Section 正文。
```markdown
## ADDED Sections

### Section: Real rule

Root SHALL keep the record.

<!--
### Section: Commented example
Root SHALL NOT be installed.
-->
```

预览与交付后 Formal 回读均只有 Real rule；Formal 正文与封存的 Delta 保留注释原文。

#### 块后真实操作

以下 HTML 块里的反引号不是 Markdown 围栏；换成含反引号的 HTML 注释同理。随后的 RENAMED Sections 必须报 UNSUPPORTED_OPERATION；预览与交付均应拒绝，不写 Formal、不移动活动目录。
````markdown
## ADDED Sections

### Section: Real rule

Root SHALL keep the record.

<div>
```
</div>

## RENAMED Sections

### Section: Old rule
Root SHALL keep the old rule.
````

#### 空 Section 的判定

```markdown
### Section: Only comment

<!-- 待补充 -->
```
该 Section 去掉注释后只剩空白，报 `SECTION_EMPTY`。只含代码围栏、只含表格、只含 `<div>` 等非注释原始 HTML 块，或只有不含 SHALL、MUST 的普通段落的 Section 都通过。`<span title="<!--">保留记录。</span>` 中属性里的 `<!--` 不开启注释，该 Section 不为空。

#### 只查本次目标正文

旧 B 为空，只修改合法 A 时不因 B 失败。同时修改 B 则核对 B 的完整目标正文；B 若仍为空即拒绝。删除 B 只核对操作是否合法，不查已删除的正文。

#### 验证入口与输出保持独立

无交互且未选项时退出 1；单项重名时提示指定类型。仅有 warning 时默认不失败，严格模式失败。单独给 --json 不输出差异；显式预览才输出实际可计算的 objects。

#### 目标格式与无差量声明

引用有效 Section 且有验证方向的目标不因没有文件或命令而失败；目标缺少验证方向时报错。四分区为空时有 .delta-noop 不报无差量，缺少该标记则报错。

#### 一个目标引用多个 Section

G1 有两条 Contract 行，分别指向存在的 `A` / Section "S1" 与 `B` / Section "S2"，并有一条验证方向：任务校验通过。把第二条改为不存在的 `B` / Section "Missing"：报错并指出这条引用。只有一条有效引用的目标仍然通过。

#### 未被引用的 Delta Section 报警告

Delta 对 `A` 新增 S1、修改 S2、移除 S3；tasks 只有 G1 引用 `A` / Section "S1"。默认校验退出 0，并有两条 WARNING，分别写明 `A` 的 S2 与 S3。为 G1 补引用 S2，并新增 G2 引用 S3（S3 仍在 Formal Contract 中）后，这两条 WARNING 不再出现。存在任一此类 WARNING 时，`--strict` 使校验失败。

#### 移除整个 Element 只报一条

Delta 只有 `B` 的 Declaration REMOVED，`B` 在 Formal 模型中有 S1、S2、S3；tasks 没有引用 `B`：只报一条写明 `B` 的 WARNING，不按 S1、S2、S3 各报一条。任一未跳过目标引用 `B` / Section "S2" 后不再报。若 Delta 同时列出 `B` 的 S1、S3 为 REMOVED，仍只报一条写明 `B` 的 WARNING；引用未显式列出的 S2 也不再报。被移除的 `C` 在 Formal 模型中没有 Contract：不报。

#### 没有 tasks.md 不检查覆盖

形成中的 Change 尚无 `tasks.md`，Delta 修改了 `A` 的 S1：校验不报未被引用的 WARNING。

#### 无目标与独立修正

修改 A 的 S1 并移除有 Contract 的 B，任务文件为 `## Goals: none` 加合法 R1、R2。无其他问题时 `--strict` 通过，无目标覆盖警告。删去声明、只留空修正标题、前置空 Goals 或为待办 R1 引用不存在的 Section，分别报错。改列 G1 时实际检查覆盖。

#### 历史引用与当前覆盖

用户取消配置导出，新增的「配置导出」Section 随修订撤掉。G2 为 `[-]`，保留原引用、Verify 与 Skip，仍合法。跳过的 R1 保留同一引用也合法。引用的 identity 语法非法，或 G2 缺少全部引用、Verify 或必要的原因，分别报错。改为待办或已完成并去掉 Skip，仍引用不存在的 Section，报引用错误。

若另一项仍需交付的 S2 只被已跳过的 G2 引用，报告 S2 的覆盖警告；已移除且有正式 Contract 的 B 也仅被跳过目标引用时，仍对 B 报一次警告。另有未跳过的目标提供相应引用后，警告消失。

#### 微调与任务引用

当前 Delta 另有有效修改。编辑目标时撤掉仅由已跳过 G2 引用的新增 Section，其他内容均合法，写回成功，G2 的依据原样保留。同一初始内容中 G2 仍为待办或已完成时，写回因引用失效被拒绝，原 Delta 不变。换为明确无实施目标且跟踪合法 R1 的 Change，允许写回。

#### 结构声明与目标不一致

绑定记录确认 payment 的 parent 为 order，完整目标为 account，即使两种结构分别都合法，`xirang check --change` 和批量校验中该 Change 均失败并指出记录、payment、parent、order 与 account。未确认的 title 不作比较。

#### 多份来源和删除

绑定两份记录，第一份已满足，第二份确认删除的 Kind 仍存在，校验失败。移除该对象且完整目标合法时通过。未绑定及其他 Change 的记录不施加结构约束。

#### 不识别旧式修正

`- [ ] [code_fix] 描述` 和 `- [ ] [artifact_fix] 描述` 各自触发指向 tasks.md 对应行的格式诊断，附简短提示和当前模板的获取方式。Agent 可据此读取原行。合法 R1 无 Contract 或 Verify 仍通过格式检查。

#### 单项校验成功与大段正文

合法业务规格的 Business Logic 超过 500 字符，其他结构、正文与案例均有效。单查与批量都不因长度输出 INFO 或拆分建议。普通单查退出 0 且两条流为空，JSON 单查返回 `success: true` 与 `data.valid: true`。仅将 Business Logic 改为自定标题仍通过；清空 Section 自身正文则报结构错误。

#### 批量统计与发现失败

100 项全部通过时 success 为 true，total/passed/failed 为 100/100/0；其中一项失败时为 false 和 100/99/1，诊断定位该项。已校验的 99 个 Contract 全部通过、另一个目录不可读时为 false 和 99/99/0，诊断定位目录。成功的空批次为 true 和 0/0/0。

#### 任务读取失败仍有可用预览

指定 `check --change sample --preview --json`，已编译出差异，但 tasks.md 不可读。退出 1，success 为 false，`data.valid` 为 false 且 `checks.tasks` 为 `failed`，`data.preview.complete` 为 true 并含实际 counts 与 objects，diagnostics 指出任务读取失败。去掉 --preview 不交付差异。

#### 仅跳过目标引用

只有已跳过的 G1 引用了目标 Section，另有一项 Required Correction 引用它。普通和严格模式均说明没有未跳过目标覆盖并指向承诺与跳过决定；仅此警告时普通模式退出 0，严格模式退出 1，JSON 的 success 分别为 true、false。

#### 引用核对的职责

G1 只引用 Proposal「消除重复判定」或只引用 Design「共享判定」，均有一条 Verify，格式通过。增加一条非空的另一方案名，即使写错也不做文本匹配；空白引用、只有 Verify、两条 Verify 或另附失效的当前 Contract 引用均失败。R1 可无字段、仅有引用、仅有一条 Verify 或两者都有。

#### 目标不完整时的预览

指定 `check --change sample --preview --json`，Delta 中一个单元 REMOVED 了不存在的 Element，其余单元可编译。退出 1，`data.valid` 为 false、`checks.target` 为 `failed`，`data.preview.complete` 为 false 并给出原因与其余可计算的 objects；文本首行写明预览不完整及原因，不呈现为完整预览。
