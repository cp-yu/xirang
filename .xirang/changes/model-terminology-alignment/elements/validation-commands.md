---
operation: MODIFIED
entity: element-declaration
identity: validation-commands
kind: capability
parent: deterministic-operations
title: Check Command
definition: Check Command 是顶层 check 的确定性校验能力。它支持单个活动 Change 与批量校验，批量全部校验时另包含 current Semantic Model。对 Change 联合校验完整目标模型、绑定记录的确认结构与任务结构，不呈现改动，不修改来源或生成持久审阅制品。
---

## MODIFIED Sections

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

预览与交付后 current Semantic Model 回读均只有 Real rule；current Semantic Model 正文与归档的 Delta 保留注释原文。

#### 块后真实操作

以下 HTML 块里的反引号不是 Markdown 围栏；换成含反引号的 HTML 注释同理。随后的 RENAMED Sections 必须报 DELTA_OPERATION_UNSUPPORTED；预览与交付均应拒绝，不写 current Semantic Model、不移动活动目录。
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

无交互且未选项时退出 1。仅有 warning 时默认不失败，严格模式失败。`--json` 不输出改动；`check sample --preview` 与 `check --change sample` 均按未知选项退出 1。

#### 目标格式与无差量声明

引用有效 Section 且有验证方向的目标不因没有文件或命令而失败；目标缺少验证方向时报错。三分区为空时有 .delta-noop 不报无差量，缺少该标记则报错。

#### 一个目标引用多个 Section

G1 有两条 Contract 行，分别指向存在的 `A` / Section "S1" 与 `B` / Section "S2"，并有一条验证方向：任务校验通过。把第二条改为不存在的 `B` / Section "Missing"：报错并指出这条引用。只有一条有效引用的目标仍然通过。

#### 未被引用的 Delta Section 报警告

Delta 对 `A` 新增 S1、修改 S2、移除 S3；tasks 只有 G1 引用 `A` / Section "S1"。默认校验退出 0，并有两条 warning，分别写明 `A` 的 S2 与 S3。为 G1 补引用 S2，并新增 G2 引用 S3（S3 仍在 当前 Semantic Model 中的 Contract 中）后，这两条 warning 不再出现。存在任一此类 warning 时，`--strict` 使校验失败。

#### 移除整个 Element 只报一条

Delta 只有 `B` 的 Declaration REMOVED，`B` 在 current Semantic Model 中有 S1、S2、S3；tasks 没有引用 `B`：只报一条写明 `B` 的 warning，不按 S1、S2、S3 各报一条。任一未跳过目标引用 `B` / Section "S2" 后不再报。若 Delta 同时列出 `B` 的 S1、S3 为 REMOVED，仍只报一条写明 `B` 的 warning；引用未显式列出的 S2 也不再报。被移除的 `C` 在 current Semantic Model 中没有 Contract：不报。

#### 没有 tasks.md 不检查覆盖

形成中的 Change 尚无 `tasks.md`，Delta 修改了 `A` 的 S1：校验不报未被引用的 warning。

#### 无目标与独立修正

修改 A 的 S1 并移除有 Contract 的 B，任务文件为 `## Goals: none` 加合法 R1、R2。无其他问题时 `--strict` 通过，无目标覆盖警告。删去声明、只留空修正标题、前置空 Goals 或为待办 R1 引用不存在的 Section，分别报错。改列 G1 时实际检查覆盖。

#### 历史引用与当前覆盖

用户取消配置导出，新增的「配置导出」Section 随修订撤掉。G2 为 `[-]`，保留原引用、Verify 与 Skip，仍合法。跳过的 R1 保留同一引用也合法。引用的 identity 语法非法，或 G2 缺少全部引用、Verify 或必要的原因，分别报错。改为待办或已完成并去掉 Skip，仍引用不存在的 Section，报引用错误。

若另一项仍需交付的 S2 只被已跳过的 G2 引用，报告 S2 的覆盖警告；已移除且在当前 Semantic Model 中有 Contract 的 B 也仅被跳过目标引用时，仍对 B 报一次警告。另有未跳过的目标提供相应引用后，警告消失。

#### 微调与任务引用

当前 Delta 另有有效修改。编辑目标时撤掉仅由已跳过 G2 引用的新增 Section，其他内容均合法，写回成功，G2 的依据原样保留。同一初始内容中 G2 仍为待办或已完成时，写回因引用失效被拒绝，原 Delta 不变。换为明确无实施目标且跟踪合法 R1 的 Change，允许写回。

#### 结构声明与目标不一致

绑定记录确认 payment 的 parent 为 order，完整目标为 account，即使两种结构分别都合法，`xirang check <change>` 和批量校验中该 Change 均失败并指出记录、payment、parent、order 与 account。未确认的 title 不作比较。

#### 多份来源和删除

绑定两份记录，第一份已满足，第二份确认删除的 Kind 仍存在，校验失败。移除该对象且完整目标合法时通过。未绑定及其他 Change 的记录不施加结构约束。

#### 不识别旧式修正

`- [ ] [code_fix] 描述` 和 `- [ ] [artifact_fix] 描述` 各自触发指向 tasks.md 对应行的格式诊断，附简短提示和当前模板的获取方式。Agent 可据此读取原行。合法 R1 无 Contract 或 Verify 仍通过格式检查。

#### 单项校验成功与大段正文

合法业务规格的 Business Logic 超过 500 字符，其他结构、正文与案例均有效。单查与批量都不因长度输出 info 或拆分建议。普通单查退出 0 且两条流为空，JSON 单查返回 `success: true` 与 `data.valid: true`。仅将 Business Logic 改为自定标题仍通过；清空 Section 自身正文则报结构错误。

#### 批量统计与发现失败

100 项全部通过时 success 为 true，total/passed/failed 为 100/100/0；其中一项失败时为 false 和 100/99/1，诊断定位该项。已校验的 99 个 Change 全部通过、另一个 Change 目录不可读时为 false 和 99/99/0，诊断定位目录。成功的空批次为 true 和 0/0/0。

#### 任务读取失败

指定 `check sample --json`，Delta 可编译但 tasks.md 不可读。退出 1，success 为 false，`data.valid` 为 false，`checks.target` 为 `ok` 而 `checks.tasks` 为 `failed`，diagnostics 指出任务读取失败，不交付改动。

#### 仅跳过目标引用

只有已跳过的 G1 引用了目标 Section，另有一项 Required Correction 引用它。普通和严格模式均说明没有未跳过目标覆盖并指向承诺与跳过决定；仅此警告时普通模式退出 0，严格模式退出 1，JSON 的 success 分别为 true、false。

#### 引用核对的职责

G1 只引用 Proposal「消除重复判定」或只引用 Design「共享判定」，均有一条 Verify，格式通过。增加一条非空的另一方案名，即使写错也不做文本匹配；空白引用、只有 Verify、两条 Verify 或另附失效的当前 Contract 引用均失败。R1 可无字段、仅有引用、仅有一条 Verify 或两者都有。

#### 目标不完整

指定 `check sample --json`，Delta 中一个单元 REMOVED 了不存在的 Element，其余单元可编译。退出 1，`data.valid` 为 false、`checks.target` 为 `failed`，诊断指出该单元与 identity。

#### 全部校验包含当前模型

current Semantic Model 中一个既有 Section 的正文为空，两个活动 Change 均未触及它且其余校验通过。`check --changes --json` 退出 0，total/passed/failed 为 2/2/0；`check --all --json` 退出 1，计数为 3/2/1，`SECTION_EMPTY` 与 `arch check` 定位同一 Section。

若改为 current Semantic Model 中 `root uses missing` 的目标不存在，两个 Change 的完整目标也继承该错误，则 `check --changes --json` 和 `check --all --json` 都退出 1，计数分别为 2/0/2 和 3/0/3。诊断分别归属相应 Change 或 current Semantic Model，定位 `relationships/uses.yaml` 并给出 Relationship 三元组。

#### 无效的空操作块

活动 Change 中声明了操作块却没有条目，`check <change>` 报告结构错误，提示省略空操作块。不把明确的 `.delta-noop` 无差量声明当作空操作块。

#### Partial target 失败

MODIFIED Element 缺少必填的完整目标字段时，`check <change>` 返回包含 identity、字段与来源位置的错误。

#### Raw extend delta 被拒绝

Delta 使用 raw LikeC4 `extend` 作为调和操作时，`check <change>` 返回不支持的 Delta 记法错误，不把追加合并当作目标替换。
