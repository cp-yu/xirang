---
identity: decision-record-operations
---

## MODIFIED Sections

### Section: 创建与格式校验

`xirang record create` 接受只有待定条目的记录。CLI 生成文件名时返回该名称。

创建和读取都按 [Decision Record 的格式](element:decision-record)校验所读内容。只读取绑定信息时也校验文件头的类型和允许的字段。结构字段限于相应声明允许的字段。

当前格式不接受退役的分类、契约策略或端点类别字段。按[记录的部分确认规则](element:decision-record)校验声明和关系，标签与备注的取值规则与模型一致。旧版的读取例外只适用于列举和受控修复，不能据此按当前格式使用正文。

### Section: 列举与读取

普通结果不附内部指纹、重复摘要或完整基准。查询绑定清单与判断模型变化各自独立，都不以已确认结构与成文结果的核对为前提。

- `xirang record list` 以文件名标识记录，列出上下文、是否绑定和各决定状态的条目数。仅已绑定的记录给出所属 Change。空列表有效，不附条目正文或基准。
- 在 `xirang record list` 中，若文件头有效且可以可靠识别为旧版本，列出文件名、不支持的版本标记和可确定的绑定信息，不推测上下文或计数。不因这类旧版本使整批失败，不自动迁移。其他记录照常列出；路径不安全、文件头损坏等错误仍按原要求拒绝。只在确需使用时用 `xirang record repair <filename>` 逐份受控修复，常规读写和内容校验拒绝旧版本。
- `xirang record show <filename>` 返回当前完整条目、结构、上下文和相关元信息。可重复指定 `--entry <identity>`，此时只返回文件名、部分读取的标记、所选标识、条目总数和每个所选条目的完整字段。未知条目报错，不静默省略。
- `xirang record status <filename>` 返回文件名、模型自记录基准以来是否变化，以及可得的 `baseCommit`。不按对象、字段或是否阻塞分类。

### Section: 校验记录与比较结构

创建、更新和检查记录时都校验结构引用。用 current Semantic Model 和记录中未删除的对象解析；模型没有语义内容时只从记录本身解析。

- Relationship 引用的 Kind 须在当前模型或记录中有未删除的声明。
- `parent` 须指向未删除的 Element，或用 `null` 表示 Project Root。
- Relationship 的两端都须指向未删除的 Element。

引用无法解析时，给出明确指出对象和字段的稳定诊断。校验不通过时不写入。结构比较和更新差异按同一套[字段相等规则](element:decision-record)判断，未确认的字段不参与比较。

`xirang record check <filename>` 校验文件标识、格式与结构引用，并判断模型是否变化。JSON 结果给出文件名、校验结论、可得的格式和结构检查结果及模型变化情况。诊断以记录文件定位检查范围，模型对象才用 identity 定位。

- 只有模型变化时，文本给出提示，校验仍成功。这不放宽记录的结构比较，也不放宽已确认结构与 Expected Semantic Model 或 Candidate 的核对。
- 无法比较时报告错误，不宣称未变。校验失败时以非零退出，返回未通过的结论、可得的检查结果与阻塞原因，不另加没有新信息的失败诊断。
- 只有显式指定 `--structure` 时才附上可得的结构比较，校验成功与失败均如此。

### Section: Key Examples

#### 记录名与输入文件的区别

`payload.yaml` 可读且内容合法。运行 `xirang record create design.yaml --from payload.yaml`，诊断指出记录名要以 `.md` 结尾，不写入记录。改用未占用的 `design.md`，同一输入即可创建。Windows 上再执行 `xirang record rename design.md sub\new.md`，指出新名不能含目录，保留 `design.md`。

#### 绑定信息与条目数

`r.md` 绑定 C，有 2 条已采纳、1 条待定。`s.md` 未绑定。`xirang record list` 列出 `r.md` 绑定 C，已采纳 2 条、已排除 0 条、待定 1 条；`s.md` 标为未绑定，不含 Change 名。

#### 局部更新保留其他确认

18 条中修改一条、新增一条，其余 17 条保持原样。为 D 补 `definition` 时，保留已确认的 `parent` 和 `note`，`--diff` 显示该字段是补充。随后按条目标识选读 A、C，只得到这两条的正文和字段，不带结构。

#### 追加决定不清除模型变化提示

在模型 M1 记录 A，未提交的模型修改形成 M2。即使 `HEAD` 没变，`xirang record status r.md` 也报告模型已变化。只追加 B 后仍报告已变化。其余检查通过时，`xirang record check r.md` 成功。

复核后执行 `xirang record update r.md --refresh-baseline`，不再报告变化，A、B 和绑定不变。此后只提交无关代码也不产生模型变化。

#### 补丁和基准同时生效

模型从 M1 变到 M2。`xirang record update r.md --refresh-baseline --from patch.yaml` 的补丁引用不存在的 `parent`，写入失败，原决定和 M1 基准都保留。补丁合法后，修订和 M2 基准一起生效。当前检出没有可取的提交时，新基准不含 `baseCommit`。

#### 从有效空模型开始

Build 在没有 Git 和模型内容的工作区创建记录。新增安全空目录不触发变化，首次出现有效的非空模型时提示变化。模型随后损坏时，刷新失败并报告错误，记录不变。

#### 新旧版本共同列举

当前记录与第 5 版的 `old-design.md`、`old-feature.md` 共存，两份旧记录的文件头可靠，后者绑定 `my-feature`。清单正常显示当前记录，另列 `old-design.md  unsupported version (5)  unbound` 和 `old-feature.md  unsupported version (5)  bound:my-feature`，不提供旧记录的条目计数。不能因此认定 `my-feature` 的绑定内容已通过校验。

#### 模板取决于哪份内容出错

在 Windows 上将 CLI 安装在含空格的目录。若 `r.md` 文件头的 `entity` 取值不合法，执行 `xirang record show`、通过 Change 校验读取该文件头或提交合法的更新补丁，均报告格式错误并保留原件。诊断中的路径都能打开该处安装的 `record.md`，模板写明 `entity: decision-record`。若原件合法而补丁格式错误，指向 `record-update.yaml`；创建输入格式错误则指向 `record-create.yaml`。

#### 修复时保护决定与基准

`r.md` 绑定 C，含已采纳和待定条目、已确认结构和 M1 指纹，未记录提交标识。current Semantic Model 为 M2。原件格式无法解析，普通读取失败且原件不变。提交保真的修复稿后仍绑定 C，保留条目、状态与结构，继续按 M1 提示变化，不补造提交标识。擅改决定、用 M2 替换指纹或引用不存在的 Relationship Kind 都会被拒绝。若读取坏文件后另有人改写了同名记录，先前准备的修复稿也不能覆盖它。无法辨认原决定时，等待用户裁决，不填成 `accepted`。

#### 写入成功后释放锁失败

通过管道提交合法更新，未请求差异且无问题时，JSON 模式只返回成功。请求 `--diff` 时另有本次差异。若写入成功后释放锁失败，仍保留成功结论和已请求的差异，另附关于锁及安全处置的警告。
