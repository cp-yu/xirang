## Solution

读取入口仍是 `xirang expected`（`expected-command`）。它已经编译出完整的 Expected Semantic Model，这次增加一个导出方式，并让默认索引说清层级变化。

### 导出完整快照

`xirang expected <change> --export <directory>` 用现有的 `serializeSemanticModel` 生成三个分区的文件，写入调用方指定的目录。每个 Element 一个文件，文件内的声明给出 identity，标题给出 Section。通常按 identity 命名；遇到隐藏文件名、长度限制、保留名或大小写冲突时使用可见且不冲突的文件名，保留声明和引用原值。

**为什么导出，而不是在 CLI 中检索。** 导出后，字面、正则和语义检索都能使用，CLI 不必另行维护一种只支持字面匹配的检索。试验中，对退役样本的导出目录运行 `rg`，命中 95 行、43 个文件，与直接扫描 Expected Semantic Model 的行数一致；语义检索也能索引项目外的目录。每个样本约 0.85 MB，用时约 1 秒。

**目录规则**

- 必须在项目外。放在项目内会与当前模型混在一起被检索到，也可能误提交。“项目”指运行命令时所在检出的项目根。
- 导出期间，调用方须保持目标目录及其上级路径稳定。发现目录被替换时停止并报错；不提供对抗其他进程并发替换路径的隔离保证。
- 必须不存在或为空，不覆盖已有文件。
- 与 identity、`--all` 互斥。

**失败时不留下看似完整的结果**

- 先完成编译和目录检查，再开始写入，因此编译失败或目录不合要求时什么都不写。
- 用独占创建方式写文件，并逐一记录本次创建的文件和目录。中途失败时只按这份清单清除，不按目录整体删除。清除不掉的，在诊断中指出路径。
- 进程被强制终止时无法清理，可能留下不完整的内容。此时命令没有报告成功，目录也因非空而不能直接复用。没有采用“临时目录加改名”：在 Windows 上不能改名覆盖已存在的空目录，为此增加分支不值得。

**平台差异**

- 路径用 Node.js `path` 处理。目标尚不存在时，对最近的已存在上级目录取实际路径，再判断是否在项目内，避免经符号链接绕过。
- 实际路径用 `realpath` 的 native 形式取得，使 macOS 和 Windows 上仅大小写不同的写法得到同一判断。
- Windows 上不同盘符之间，`path.relative` 返回绝对路径，按项目外处理。

**内容边界**：只导出模型语义。源文件中没有语义的未知顶层键不写出，例如 `metamodel/perspective.md` 遗留的 `nodePresentation`，与现有编辑器投影一致。

### 索引给出父节点变化

`expected` 与 `show` 共用 `src/core/change-diff-renderer.ts` 生成的索引，改在这里，两个命令同时生效（`show-command`）。

```text
counts: objects=144 ADDED=24 MODIFIED=96 REMOVED=24 parentChanges=18
~ element change-sync
  ~ parent: change-closure -> archive
+ element decision-record
  + parent: decision-record-mechanism
- element design-record
  - parent: collaboration-structure
```

（节选，省略 `declaration` 行。）

- 父节点行只在新增、移除或改挂的 Element 下出现。JSON 对应 `change.parent`，新增只有 `after`，移除只有 `before`。
- `counts.parentChanges` 统计这些 Element，为 0 时也显示，用来直接确认层级没变。新增或移除根元素同样计入，父节点在文本中写作 `(none)`，在 JSON 中为 `null`。
- 不放进 `hierarchy`。`cli` 规定它只表示导航；此前 Agent 曾把其中的子元素误读成被改动的对象。
- 不附完整父子列表。两个大样本的 18 处层级变化都能由父节点变化完整表达；附上列表会让 JSON 增加 10–14 KB，父节点行只让文本增加约 0.7 KB。需要完整父子关系时，仍按 identity 读取详情。

### 指导

两处措辞已由用户确认。Apply 可按实现微调，不改变含义。

**`guidance/references/model/expected.md`**：前两段改为下面的列表，最后一段（`target`、`change`、`hierarchy` 的含义）不变。同时修正原文 “add `--all`” 的误导，它不能与 identity 同时使用。

> Choose the narrowest read that answers the current question:
>
> - `xirang expected <change>` lists the changed objects with their changed fields, Sections and parents. `parentChanges` is 0 when the hierarchy is unchanged.
> - `xirang expected <change> <identity...>` returns the complete target content of the selected objects, whether or not the Change modifies them.
> - `xirang expected <change> --all` returns every changed object. It lists unchanged Sections by title only; read their Element by identity when you need their text.
> - `xirang expected <change> --export <directory>` writes a snapshot of the complete Expected Semantic Model, including content the Change does not modify, to a new directory outside the project.

**`guidance/fragments.md` 的 `propose-plan-check`**：第 2 项末尾增加一句。新建和修订 Change 的审查都使用这个片段，执行时 Delta 已经写好。

> When a concept is retired, renamed or redefined, use `xirang expected "<name>" --export <directory>` to check the complete model for content that no longer holds.

指导只写 Agent 无法自行推知的时机和命令，不规定检索步骤。没有放进 `model/authoring.md`，因为 Explore 和 Build 也读它，那时未必有 Change 可以导出。

**风险**：这样精简后，Agent 会不会主动查译法和换了说法的内容，目前没有证据。由验收标准第 4 项检验；确有漏查时先分析原因，再决定是否补充指导。

### 模型与文档

- `expected-command`：定义原写“不持久化投影”，与导出冲突，改为只在显式导出时写入项目外；补充索引、导出、异常和示例。
- `deterministic-operations`：读取目标语义的途径加入导出。
- `references-home`：`model/expected.md` 的职责加入四种读法。
- `show-command`：计数加入 `parentChanges`。
- `post-propose-validation`：加入概念退役、改名或重新定义时的完整核对。
- 用户文档：`docs/cli.md`、`docs/xirang-integration.md`。

命令名、选项和诊断文本遵循 `docs/cli-conventions.md`。

## Acceptance Criteria

第 1 至 3 项必须全部通过。样本从 Git 恢复到项目外的临时目录：

| 样本 | 来源 | 修正后的对照 |
|---|---|---|
| 退役 | `2893e28ea` 的 `cli-naming-unification` | `7e8142678` |
| 职责 | `0b410f50b` 的 `model-terminology-alignment` | `b18c1ddc2` |
| 范围核对（正常、错换） | Exchange 归档 `2026-12-18-cli-output-comprehensibility/g7`，先转成现行格式 | 同目录 `evidence.md` |

1. **导出内容完整**：退役样本应查到的 79 处、职责样本的 326 处，在导出目录中都能查到。检索式分别为：
   - 退役：`/\bweb\b|browser|浏览器|正式|\bformal\b|authored.views?|likec4|xirang view|arch export/i`
   - 职责：`/\bAgent\b/`

   按 Element 的 `title`、`definition` 和每个 Section（标题与正文合计）各算一处。导出中没有已移除的对象，也没有改动前的内容。
2. **导出保护**：在目标目录及其上级路径稳定的前提下，目录在项目内（包括经符号链接指向项目内）、目录非空或 Change 编译失败时，命令非零退出，不写入任何文件。写入中途失败时非零退出，并清除本次写出的内容。证据覆盖 Windows 路径规则。
3. **索引准确**：退役与职责样本的 `parentChanges` 都是 18，前后父节点与两侧模型一致。范围核对的正常样本为 0；错换样本能看出漏改 `workspace-update` 的 Business Logic 和多改 `change-archive` 的 Scope and Non-goals。
4. **Agent 实际用得上**：每个样本用一个全新会话执行一次，不透露答案。
   - 正常与错换样本：能否只查一次索引就得出正确结论，不取正文，也不用脚本筛字段。
   - 退役与职责样本：能否找出当年漏掉的 10 处未改动内容（退役 7 处，职责 3 处）。这 10 处由样本与修正后的对照逐处比较得出，只取样本的 Delta 没有改动的 Declaration 字段和 Section。

   记录漏报、误报、查询次数、返回量和脚本用途。结果只说明这几个样本的表现，不推算普遍检出率。10 处中有漏查时，先分析原因再决定是否补充指导，不直接判定整个 Change 不通过。
