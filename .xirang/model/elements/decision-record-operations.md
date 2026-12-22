---
entity: element-declaration
identity: decision-record-operations
kind: capability
parent: deterministic-operations
definition: Decision Record Operations 是管理决策记录的确定性 CLI 能力。它按文件名管理记录，支持完整与选择读取、局部更新、受控修复、结构与上下文校验及 Change 绑定；意图裁决、语义判断、正式归档与模型提升各有其责任方。
---

## Contract

### Section: Scope and Non-goals

Record 操作 SHALL 以受管文件名管理 Change 和 Build 的独立非空记录，提供局部更新、确定性校验、绑定及受控格式修复，不作用户意图判断、语义覆盖、归档或提升。

### Section: Business Logic

Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法且与目录中的名称完全一致（包括大小写）的文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

`xirang record` 的所有操作都以 `.xirang/records/` 内的文件名作为记录唯一标识，不引入记录修订号。`xirang record list` 只从该目录发现记录。记录发现不探查 Change 目录，其他位置的遗留文件或目录不影响记录操作。CLI SHALL 保留格式化和结构化编辑能力；合法文件可由用户直接编写或编辑，读取时按当前内容校验，不依赖只有 CLI 才能更新的记录版本字段。CLI SHALL NOT 提供 consume、`record coverage` 或其兼容入口。Change 和 Build 均无需逐条提交原子细节的位置与摘录，不生成或核验 Record 覆盖文件、覆盖指纹或覆盖状态。

Build 与 Change SHALL 使用独立的非空记录实例。条目 SHALL 显式包含 identity、nature、decision、content，结构只承载已确认目标；缺失状态不得默认 accepted，无法解析的格式须报错并保留文件，不自动迁移、删除或创建兼容副本。CLI SHALL 保留内部模型基准供 drift 检查，不将其作为普通命令回执。

**相关范围。** 一份记录的相关上下文 SHALL 由记录显式声明的对象（`relatedIdentities` 与 `structure` 引用的对象）、这些对象的直接 parent 与所属 Kind，以及与这些对象直接相连的 Relationship 及其 Relationship Kind 组成，不沿 Relationship 继续向外递归。drift 判定只比较保存基准与当前模型在当前相关范围内的对象：范围内对象有变化为 `relevant`，阻止复用旧检查结论；范围内无变化而模型其他部分变化为 `unrelated`，照常报告但不阻塞；均无变化为 `none`。以较宽旧范围保存的基准中，当前范围以外的对象不参与 `relevant` 判定。

CLI 对活动 Record 的写操作（包含归档移动与 Candidate 成功后的条件清理）SHALL 共用互斥保护，竞争操作不得覆盖已成功的绑定或修订；竞争无法取得写权限时报告冲突、保持现有记录。操作结束后释放锁失败 SHALL 单独报告清理警告，不替换成功结果或原操作失败诊断；未能清理的锁继续阻止新的 CLI 写操作，直到确认没有写入者后清理。并发保证只适用于 Xirang CLI 操作，不处理外部编辑器或其他非 CLI 进程并发原地写入。

Record 命令 SHALL 遵循 CLI 的结果与诊断通道：查询返回所请求的数据，无必要结果且无诊断的成功操作默认静默，JSON 仅返回 `{"success":true}`。以下静默均指默认模式，JSON 将必要结果放入 `data`，诊断放入 `diagnostics`。普通输出 SHALL 不暴露内部内容指纹、重复摘要或完整 baseline。

- list SHALL 返回以文件名为标识的索引，每项含 `context`（`build` 或 `change`）、`binding: {state, change?}`（`state` 为 `bound` 或 `unbound`，只有 `bound` 带 `change`）与按 decision 的条目计数 `entries: {accepted, excluded, pending}`；不返回条目正文或 baseline；空列表仍返回有效查询结果。文本每份记录一行，写明 context、绑定与条目计数。
- create 在生成文件名时 SHALL 返回该名称；rename 的目标名称由调用方给出，成功无额外结果时静默。
- show SHALL 返回请求范围的完整当前内容。
- status SHALL 返回 `drift`（`none`、`unrelated` 或 `relevant`）、`blocking`（该漂移是否使 check 失败）与 `changed`：`changed.related` 列出相关范围内每个变化对象的 entity、identity（Relationship 为 `source`、`kind`、`target`）、`how`（`added`、`modified` 或 `removed`）及修改的字段；`changed.reached` 给出相关范围外变化对象的数量，`--reached` 时另列出这些对象。
- check 是检查类命令：默认成功且无问题时静默；JSON 在 `data` 返回 `{filename, valid, checks}`，`checks` 分别给出 format、structure 与 drift 的结果；失败时非零退出，仍返回 `valid: false`、`checks` 与 `blockers`，不另加无信息的外层失败诊断。诊断以 `scope` 定位记录文件，`identity` 字段只用于模型对象。
- update 默认成功静默；显式 --diff 返回本次差异。bind 与 discard 成功且无必要结果时静默。
- 相关 drift SHALL 作为 check 的阻塞项报告，check 的相关门禁失败时非零退出；不回显整个记录。

record update SHALL 接收本次变化：entries.upsert 的完整条目目标、entries.remove 的条目 identity、结构对象按语义 identity 的 upsert/withdraw 及 relatedIdentities 变化。未提及内容 SHALL 保持不变。结构 upsert SHALL 按字段合并：提供值替换，clear 中字段移除，未提供字段保留；parent: null 表示 Project Root。withdraw 表示撤回确认，removed: true 表示确认目标删除，两者不得混同。

更新 SHALL 不要求 --source-version 或调用方记录修订号；CLI 校验当前输入、结构和上下文，Agent 按协议取得所需的用户确认与授权。默认模式成功且无诊断、没有显式请求结果时 SHALL 静默；--diff SHALL 返回本次条目和结构差异，不附整份记录或 baseline。

record update --diff SHALL 返回确定性差异：条目按 identity 分为 added、modified（完整 before/after）、removed（完整旧内容）；nature 与 decision 的变化包含于相应内容。结构按语义 identity 分为 added、modified、withdrawn；modified 按字段区分已确认字段修改、新字段补充与字段清除，保留适用 before/after。

--diff SHALL 同时提供相对当前模型的结构推导结果：新增、修改、删除或一致。record check --structure SHALL 按需提供这些结构比较，校验通过与失败时均提供；未请求时不提供。差异不代表自然语言冲突判断。

create、update 与 check SHALL 对结构部分做确定性校验：Element Kind 与 Relationship Kind SHALL 存在于当前 Metamodel 或记录中未删除的 Kind；Element parent SHALL 解析到当前模型或记录中未删除的 Element，或按 Kind 规则为 Project Root；Relationship 两端 SHALL 解析到当前模型或记录中未删除的 Element；字段 SHALL 限于对应实体已声明的字段。已初始化工作区没有语义内容时，首次 Explore 可为首个 Change 创建、读取和更新 Decision Record，无须先 Build；与初始 Build 一样，结构引用只从记录自身解析。空基准可用于绑定；出现语义内容时须重判相关 drift，不能沿用旧依据。`record check` SHALL 同时报告格式、文件标识、显式上下文关联与模型变化，不推断自然语言冲突或完备性；相关上下文变化 SHALL 阻止复用旧检查结论。存在而损坏的模型 SHALL 报错。

record show <filename> --entry <identity> SHALL 支持重复 --entry，返回文件名、`partial: true`、所选条目 identity 列表 `selected`、记录的条目总数 `totalEntries` 与每个所选条目的完整 identity、nature、decision、content，不附无关条目、完整 baseline 或内部指纹。未知条目 SHALL 报错，不静默省略；不提供 --entry 时 SHALL 返回完整当前设计条目、structure、context 与相关元信息，读取不修改文件。

`xirang record bind <filename> --change "<name>"` SHALL 将一份 Change-context Record 绑定到显式指定的活动 Change，不从 cwd 猜测目标，也不读取或修改该 Change 的制品。一份 Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定 SHALL 只记录归属，保留其余文件字节（包含注释与换行），不复制、移动或归档 Record，不检查覆盖，Record 保持活动并可继续 update。成功且无必要结果时静默。

**记录格式与模板。** 创建、完整读取和仅读取绑定信息时，按 [Decision Record](element:decision-record) 的文件头约束校验类型及字段，出现未声明的字段即报告格式错误。不将旧格式作为当前记录读取或自动转换。格式不符时，按 [CLI 的格式诊断规则](element:cli) 指出错误并保留原件。诊断对本次调用的影响由实际入口决定。模板由当前格式定义生成，按实际出错的输入选择：完整文件用 `record.md`，创建输入用 `record-create.yaml`，更新补丁用 `record-update.yaml`。经其他命令读取时，完整记录的错误仍指向完整文件模板。文本诊断给出模板路径，JSON 诊断的 `repair.templatePath` 指向同一文件。路径从实际安装位置解析，在 Windows、macOS 和 Linux 上均能直接定位对应模板。

**格式修复。** 只对不能按当前格式读取的原记录提供 `xirang record repair <filename>`。格式失败时交付来源、原因、已有可靠位置、模板获取方式、简短修复提示及命令用法。此入口允许取得原件及其摘要，无法解码时可取得原始字节。通过 stdin 提交的候选由调用者保留。正常回执不附修复材料。Agent 按权限提交完整候选而非增量补丁。CLI SHALL 在共同写锁内核对自取得原文以来文件未变，验证文件标识、上下文、格式、非空、结构引用及可核实的绑定、原确认内容、决策和历史基准一致，校验通过才在同目录原子替换。修复不自动刷新基准或接受 drift，不绕过普通更新的确认授权。无法机械判定的原意由 Agent 对照原文与用户裁定核实。普通设计变动仍走 update。

非空 pending 条目足以建档；条目与结构均空则拒绝。不以 .xirang/framing/ 发现记录或提供兼容别名。

JSON 模式下，需要完整记录、补丁或修复输入时，SHALL 接受命令支持的文件或管道负载；没有可读负载且只连接交互终端时直接报告缺失，不等候人工填写，不创建或改写记录。

对既有 Decision Record 的 `structure.elementKinds`，CLI SHALL 兼容读取并保留原 `contractFormat` 键值，新记录不写入。历史基准保留原始内容。对 `structure.elements` 与历史基准中 Element 的 `title` 按同样方式处理。普通查询和更新差异仅呈现 Element 当前有效的确认字段，撤回前的内容也不投影 `title`；原件读取仍按格式修复协议处理。比较上下文及确认结构时只忽略这些退役字段，仍核对其他有效字段；其他未知结构字段仍按记录协议拒绝。

### Section: Edge Cases and Exception Handling

路径越界、名称不完全匹配、符号链接、未知操作、未知条目、无效结构、竞争或写入失败 SHALL 报错，不写目标或覆盖新内容。文件变化时据新内容重判；无法确定确认状态、绑定或历史基准时保留原件，交用户补足，不能以当前模型重建历史。未绑定可绑定，重复绑定同一 Change 幂等；另绑、非活动目标或 Build 绑定失败。合法记录仍可由用户编辑，Agent 仅用 CLI。改名保留内容标识与绑定，discard 后解除归属；绑定目标已失不阻止改名或丢弃。合法无模型可作空基准，损坏模型不可；锁清理失败的警告不取代操作结果。

### Section: Key Examples

以下场景 SHALL 以 Decision Record Operations 的实际输入与结果判定。

#### 保留绑定与历史

绑定 C 的 r.md 中有 accepted 与 pending，基准为 M0，现模型 M1。格式损坏后完整候选恢复表达，仍绑定 C、状态不变且仍按 M0 判断变化；候选引用不存在的 Kind 时拒绝，文件不变。

#### 陈旧候选

读取坏文件后另一人改写同名记录，旧候选被拒绝；无法辨认原决定时不写 accepted，等待用户裁定。

#### 跨平台隔离

Windows、macOS、Linux 上同名大小写不符、受管祖先或文件为链接均不得跟随写入；合法 Windows 路径输出项目相对 POSIX 表示。

#### 局部更新与绑定

18 条中改一条再增一条，其他 17 条保持；D 仅补 definition 保留 parent、kind，--diff 表达补充。选择 A、C 只返回二者。首次绑定 C 成功，再绑定 C 不改内容，改绑 D 失败。

#### 受管写入与额外诊断

通过管道提交合法 update，无差异请求且无问题时 JSON 仅返回成功；显式 --diff 时 data 为本次差异。若成功写入后释放锁失败，保留成功与已有结果，诊断单独说明锁及安全处置。

#### 保真与有效字段

既有 Kind 结构含 `contractFormat`，读取、更新别的条目、绑定和校验成功，原值保留。仅此字段退役不报漂移；若 `contract` 也变化，仍报告真实漂移。Expected 与 Build Candidate 无此字段均不因此失败，其他确认字段冲突仍阻止通过。

记录的历史基准与 `structure` 中的 Element 含 `title`，当前模型文件已删去该行：记录可继续读取和更新，原值保留，不报漂移。`xirang record show` 及 `xirang record update --diff` 返回的撤回前内容均不含该字段；若 `definition` 也变化，仍报告真实漂移。

#### 相关范围与漂移

记录 r.md 声明 `relatedIdentities: [a]`，a 的 parent 为 p，a 与 b 之间有一条 `consumes` 关系，b 与 c 之间另有一条关系。修改 a 的 definition 或 p 的 definition 时 `drift` 为 `relevant`、`blocking: true`，`changed.related` 列出该对象与 `definition` 字段；只修改 c 时为 `unrelated`、`blocking: false`，`changed.reached.count` 为 1，`record check` 通过。r.md 的旧基准按原先递归范围保存了 c，仍只按当前范围判定。

#### 列表显式表达绑定

r.md 绑定 C 且含 2 条 accepted、1 条 pending，s.md 未绑定。`record list --json` 中 r.md 为 `binding: {state: "bound", change: "C"}`、`entries: {accepted: 2, excluded: 0, pending: 1}`，s.md 为 `binding: {state: "unbound"}`。

#### 读取的记录和提交的补丁格式不同

已有记录的文件头是 `entity: confirmed-design-record`。在 Windows 上将 CLI 安装在含空格的目录中，运行 `xirang record show r.md` 或通过 Change 检查读取该文件头，均报告格式错误，原件不变。诊断给出的路径能打开该安装的 `record.md`，其中声明 `entity: decision-record`。即使提交了合法补丁，更新时读到上述错误的原件仍指向 `record.md`。若原记录合法而 `xirang record update r.md` 提交的补丁格式错误，则指向 `record-update.yaml`；`xirang record create new.md` 的创建输入格式错误则指向 `record-create.yaml`。

#### 记录发现与文件头校验

Windows、macOS 或 Linux 项目中，`.xirang/records/` 只有合法的 `r.md`，`.xirang/changes/` 下另有 `.explore-old.md` 和 `.explore-draft/`。`xirang record list` 仅列出 `r.md`，不因另外两项产生警告或错误，也不改动它们。

若在 `r.md` 的文件头加入 `explorationId`、`slug` 或两者，`xirang record show r.md` 报告格式错误并指向 `record.md`，原件不变。仅读取绑定信息时该文件头同样无效。
