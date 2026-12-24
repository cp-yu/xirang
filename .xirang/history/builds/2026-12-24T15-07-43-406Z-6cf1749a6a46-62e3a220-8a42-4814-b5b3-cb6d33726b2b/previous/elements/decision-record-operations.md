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

`xirang record` 只在 `.xirang/records/` 按合法且大小写完全匹配的文件名发现和管理受管普通文件。使用 Node.js 路径接口和 `lstat` 核实路径边界，拒绝符号链接；Windows、macOS、Linux 采用相同隔离规则。发现记录不探查 Change 目录，其他位置的遗留文件和目录不影响记录操作。

**格式与权限。** 按 [Decision Record](element:decision-record) 校验文件头和正文。Build 与 Change 使用独立非空实例；只含待定条目也可创建，条目和结构均空则拒绝。条目必须显式提供 `identity`、`nature`、`decision`、`content`，结构只承载已确认目标。用户可直接编写或编辑合法文件，读取按实际内容校验，不引入修订号，不要求调用者提交 `sourceVersion`。不提供 `consume`、`record coverage` 或兼容入口，不要求逐项提交原子细节的位置与摘录，也不生成或核验覆盖文件、覆盖指纹或覆盖状态。

对既有 `structure.elementKinds` 中的 `contractFormat` 和 `structure.elements` 中的 `title`，原样保留但不赋予语义，新建不写入。普通查询和更新差异只呈现 Element 当前有效的确认字段，撤回前的内容也不投影 `title`；原件读取仍按格式修复协议处理。核对结构时忽略这些退役字段，仍核对其他有效字段。未知结构字段、`relatedIdentities`、旧正文版本和模型快照块均不属于当前格式，不作为合法输入读取或自动转换。

**基准与查询。** 创建时捕获项目工作区的有效语义指纹和可用的 Git 提交标识。普通更新、绑定、改名、读取、检查和格式修复均保留原基准。变化判断只比较模型指纹，不依赖 Git 历史或提交是否变化。迁移保留的历史指纹不能证明当前语义未变时，提示复核，不能静默以当前模型重置基准。有效空模型可用于首个 Change、初始 Build 和绑定；损坏的模型须报错，不能视为空模型或未变化。CLI 不推断变化与决定的相关性、自然语言冲突或语义完备性。

- `xirang record list` 以文件名为标识，返回 `context`、`binding: {state, change?}` 和条目计数 `entries: {accepted, excluded, pending}`。`state` 为 `bound` 或 `unbound`，只有前者带 `change`。文本一份记录一行，含上下文、绑定与条目计数；空列表是有效结果。不附条目正文或基准。
- `xirang record show <filename>` 返回完整当前条目、结构、上下文和相关元信息。可重复指定 `--entry <identity>`，只返回文件名、`partial: true`、`selected` 标识列表、`totalEntries` 和每个所选条目的完整字段。未知条目标识报错，不静默省略。
- `xirang record status <filename>` 返回文件名、布尔值 `modelChanged` 和可用的 `baseCommit`。不提供对象、字段或阻塞分类，不接受 `--reached`。
- `xirang record check <filename>` 校验格式、文件标识和结构引用。JSON 的 `data` 含 `filename`、`valid` 和 `checks`，其中 `format`、`structure` 表示检查结果，`modelChanged` 表示模型是否变化。无法比较时不宣称未变，报告相应错误。只发生模型变化时文本给出提示，检查仍成功。失败时非零退出，返回 `valid: false`、可得的检查结果和 `blockers`，不另加无信息的失败诊断。用 `scope` 定位记录文件，`identity` 只用于模型对象。

**结构校验。** 创建、更新和检查均校验结构。Element Kind 与 Relationship Kind 须存在于当前 Metamodel 或记录未删除的 Kind 中；Element 的 `parent` 须解析到当前模型或记录中未删除的 Element，或按 Kind 规则取根；Relationship 两端须解析到未删除的 Element。无语义内容时仅从记录本身解析。字段限于相应实体声明的字段及上述保留字段。`xirang record check --structure` 在检查成功与失败时均提供可得的结构比较，未请求时不返回。结构比较和已确认结构与目标的核对不因模型变化只作提醒而放宽。

**更新。** `xirang record update <filename>` 接受 `entries.upsert` 的完整条目、`entries.remove` 的标识及 `structure` 按语义标识的 `upsert` 和 `withdraw`。结构按字段合并，提供值替换，`clear` 移除字段，未提及的字段或对象不变；`parent: null` 表示根。撤回确认与确认删除（`removed: true`）不同。普通更新须提供补丁。

加 `--refresh-baseline` 时以本次工作区模型重新取得基准，无法取得 Git 提交时清除旧 `baseCommit`。无补丁时只刷新，不等待交互输入；可用 `--from` 或管道同时提交补丁。指定文件不可读、显式补丁无效或结构校验失败时不能退化为单独刷新。补丁与刷新在同一写入中原子生效，失败保留原件。该选项不替代 Agent 对决定的复核或用户授权。

`--diff` 仅按请求返回条目、结构的本次差异和相对当前模型的结构推导（新增、修改、删除或一致）。条目按标识分为 `added`、`modified`、`removed`，提供完整的新值、前后值或旧值，包含性质和决定状态变化。结构分为 `added`、`modified`、`withdrawn`，按字段区分替换、补充与清除，保留适用的前后值。仅刷新时内容差异为空。不附整份记录或内部指纹。

**绑定与写入保护。** `xirang record bind <filename> --change <name>` 只对 Change 上下文的记录绑定显式指定的活动 Change，不从当前目录猜测，不读写其制品。每份记录至多绑定一个 Change，一个 Change 可绑定多份记录。只记录归属，保留其他字节（含注释和换行），不复制、移动、归档或检查覆盖，绑定后仍可更新。

CLI 对活动记录的写操作，包括归档移动与 Candidate 成功后的条件清理，共用互斥保护。竞争操作不得覆盖已成功的绑定或修订。竞争无法取得写权限时报告冲突，保持原件；操作结束后释放锁失败时单独报告警告与安全处置，不替换原结果。残留锁在安全清理前继续阻止写入。并发保证限于 CLI 操作，不覆盖外部编辑器或其他进程原地改写。

**结果与诊断。** 遵循 [CLI](element:cli) 的结果与诊断约定。查询返回所请求的数据，普通输出不暴露内部指纹、重复摘要或完整基准。无必要结果且无诊断时成功静默，JSON 只返回 `{"success":true}`；必要结果放入 `data`，诊断放入 `diagnostics`。创建若生成文件名则返回该名称；更新、改名、绑定和丢弃无额外结果时静默。JSON 模式接受命令支持的文件或管道；需要完整记录、补丁或修复输入而只连接交互终端时立即报错，不等待用户输入，不写入。

**格式与修复。** 创建、完整读取与仅读取绑定信息时均校验文件头类型和允许字段。格式不符时保留原件，按实际入口决定影响，指出来源、原因、已有可靠位置、模板获取方式、简短提示和修复用法。按实际出错的对象选择与当前格式同源的 `record.md`、`record-create.yaml` 或 `record-update.yaml`，其他命令发现的持久化记录错误仍指向完整文件模板。文本诊断给出模板路径，JSON 通过 `repair.templatePath` 给出同一路径；路径在各平台按实际安装位置解析。正常回执不附修复材料。

`xirang record repair <filename>` 仅对当前格式不能读取的记录提供原件与摘要，不能解码时可取得原始字节。Agent 按权限提交完整候选，保留经标准输入提交的副本。CLI 在共同写锁内核对原件未变，确认文件标识、上下文、格式、非空与结构引用有效，并核验原绑定、条目和决定状态、已确认结构、原模型指纹与已有提交标识均受保护。对退役格式只核验保真所需的原始信息，不要求候选保存退役的模型数据。校验成功才在同一目录原子替换；不可核实或发生竞争时拒绝覆盖。无法可靠恢复的原意由用户裁决。修复不代替设计修订、重新确认或基准刷新。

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

既有结构含 Element Kind 的 `contractFormat` 或 Element 的 `title` 时，读取、更新其他条目、绑定和校验均保留原值。`xirang record show` 和 `xirang record update --diff` 的输出（包括撤回前内容）均不含 Element 的 `title`。只清理模型中的此类退役字段不改变有效语义。若同时修改 `contract` 或 `definition`，则报告模型变化。目标缺少退役字段不影响已确认结构的比对，其他有效字段冲突仍阻止通过。

#### 追加决定不清除提醒

在 M1 记录 A，未提交的模型修改形成 M2。即使 `HEAD` 不变，`xirang record status r.md` 也报告 `modelChanged: true`。只追加 B 后仍为真，其他校验均通过时 `xirang record check r.md` 成功。复核后单独执行 `xirang record update r.md --refresh-baseline`，变化为假，A、B 与绑定不变。此后只提交无关代码不产生模型变化。

#### 补丁与刷新共同生效

模型从 M1 变到 M2。`xirang record update r.md --refresh-baseline --from patch.yaml` 的补丁引用不存在的 `kind` 时，拒绝写入，决定与 M1 基准均保留。提交合法补丁后，修订和 M2 基准一起生效。当前检出没有可取的提交时，新基准不含 `baseCommit`。

#### 空模型与模型损坏

初始 Build 在没有 Git 和模型内容的工作区创建记录，新增空目录不触发变化。首次出现有效模型时报告变化；模型损坏时报错，刷新失败，原记录不变。

#### 迁移不代表复核

旧记录绑定 C，含已采纳和待定条目、确认结构与 M1 指纹；当前模型为 M2。普通读取拒绝旧格式，原件不变。Agent 通过受控修复提交保真候选，仍绑定 C，保留条目、结构和 M1 指纹，未提供过的提交标识不补造，仍提示变化。擅改决定或用 M2 替换指纹的候选被拒绝。

#### 列表显式表达绑定

r.md 绑定 C 且含 2 条 accepted、1 条 pending，s.md 未绑定。`record list --json` 中 r.md 为 `binding: {state: "bound", change: "C"}`、`entries: {accepted: 2, excluded: 0, pending: 1}`，s.md 为 `binding: {state: "unbound"}`。

#### 读取的记录和提交的补丁格式不同

已有记录的文件头是 `entity: confirmed-design-record`。在 Windows 上将 CLI 安装在含空格的目录中，运行 `xirang record show r.md` 或通过 Change 检查读取该文件头，均报告格式错误，原件不变。诊断给出的路径能打开该安装的 `record.md`，其中声明 `entity: decision-record`。即使提交了合法补丁，更新时读到上述错误的原件仍指向 `record.md`。若原记录合法而 `xirang record update r.md` 提交的补丁格式错误，则指向 `record-update.yaml`；`xirang record create new.md` 的创建输入格式错误则指向 `record-create.yaml`。

#### 记录发现与文件头校验

Windows、macOS 或 Linux 项目中，`.xirang/records/` 只有合法的 `r.md`，`.xirang/changes/` 下另有 `.explore-old.md` 和 `.explore-draft/`。`xirang record list` 仅列出 `r.md`，不因另外两项产生警告或错误，也不改动它们。

若在 `r.md` 的文件头加入 `explorationId`、`slug` 或两者，`xirang record show r.md` 报告格式错误并指向 `record.md`，原件不变。仅读取绑定信息时该文件头同样无效。

#### 记录名与输入路径

在 Windows、macOS 或 Linux 上，给定可读且内容合法的 `payload.yaml`，运行 `xirang record create design.yaml --from payload.yaml` 时指出目标记录名必须以 `.md` 结尾，不写入记录。改用未占用的 `design.md` 即可用同一输入创建记录。Windows 上 `xirang record rename design.md sub\new.md` 指出新名不能含目录，保留 `design.md`。

### Section: 输入要求与诊断

`xirang record` 各子命令的帮助简明说明调用所需的输入和选项组合。凡接受记录文件名的命令，均说明使用以 `.md` 结尾的文件名并给出合法示例。改名区分现名与新名。创建接收完整的 YAML 输入，更新接收 YAML 补丁，单独刷新基准不要求补丁。说明如何从标准输入或 `--from` 指定的文件取得内容，记录文件名要求不施加给输入文件。修复区分读取原件和凭摘要提交完整 Markdown；绑定说明记录上下文与活动 Change 的要求。

按 [CLI](element:cli) 的诊断约定指出实际出错的参数和违反的条件，必要时说明纠正方法。文件名错误区分扩展名、路径、首字符、字符范围、长度或保留名称等原因，不将输入来源或正文格式问题归为记录名错误。
