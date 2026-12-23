---
entity: element-declaration
identity: decision-record-operations
kind: capability
parent: deterministic-operations
definition: Decision Record Operations 是管理决策记录的确定性 CLI 能力。它按文件名管理记录，支持完整与选择读取、局部更新、受控修复、结构与上下文校验及 Change 绑定；意图裁决、语义判断、正式归档与模型提升各有其责任方。
---

## ADDED Sections

### Section: 输入要求与诊断

`xirang record` 各子命令的帮助简明说明调用所需的输入和选项组合。凡接受记录文件名的命令，均说明使用以 `.md` 结尾的文件名并给出合法示例。改名区分现名与新名。创建接收完整的 YAML 输入，更新接收 YAML 补丁，单独刷新基准不要求补丁。说明如何从标准输入或 `--from` 指定的文件取得内容，记录文件名要求不施加给输入文件。修复区分读取原件和凭摘要提交完整 Markdown；绑定说明记录上下文与活动 Change 的要求。

按 [CLI](element:cli) 的诊断约定指出实际出错的参数和违反的条件，必要时说明纠正方法。文件名错误区分扩展名、路径、首字符、字符范围、长度或保留名称等原因，不将输入来源或正文格式问题归为记录名错误。

## MODIFIED Sections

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
