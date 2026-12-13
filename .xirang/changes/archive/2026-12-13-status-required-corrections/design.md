## Context

归档 rule-provenance-and-model-maintenance 中，代码已通过针对复审，完整复审仍发现修正未勾选。修复事实、清单状态、受审提交和适用意见是不同依据。现有 task-structure 解析结果经 task-progress 进入多个入口；质量协议与生成面共享定义；项目配置迁移链还会改写原文件。改动需要贯通消费端，不能只改 status 文案。

## Goals / Non-Goals

使任务进度、审查对象、原始意见与最终判断可以互相核实；在格式失败时保留用户意图和可修复性。六项具体能力按 4+N 重组，沿用现有身份、父级和 Kind 定义。没有新层级、关系、视图或长期并行调度服务。不自动转换旧 Change 或用户数据，不以取消一次验证撤销平台承诺。

## Decisions

### D1 共享任务结构和进度（G1、G2）

由现有任务解析器一次形成分组、任务树、字段和源码位置，分别投影格式诊断、进度与审查选集。禁用按正则另扫所有 checkbox 的捷径；G、R 各组编号使用禁止前导零的十进制写法，按规范文本比较，避免大编号的数值转换损失。按 Markdown 节点及源码范围核对标记所在位置，拒绝正文中被并入续行的错误缩进字段和复选框，不误读代码或注释中的示例，即使同一行还有其他正文。Propose 只列目标；Apply 可按需细化。status 展示两组，不把跳过计作完成。list 沿用 Goals 汇总并单列跳过数，归档先看清单是否有效，再用普通目标统计决定是否询问。清单无效或读取失败时无法证明已处理，即使待办数为零也报告问题并要求确认。缺少清单仍可交付，放弃路径不额外增加门禁。继续用既有送审前证据要求，不把任务维护写成测试说明。

**关键路径**：从修正登记到送审不漏项。用同一文件驱动校验、文本及 JSON 查询、送审，区分 3/3 加一项待办、继承取消、子项全部处置但父仍待办、旧格式和非法嵌套；观察质量文件未读取的路径和原件不变。对默认和 quick 交付分别核对非法跳过、未关闭子项与非法编号。拒绝或缺少非交互确认时原件不动，显式确认不隐藏问题或豁免其他门禁。对照无清单、有效清单和放弃路径。

### D2 固定受审快照（G3）

在 workspace 命令和 quality review 间共用只读检查函数，初次从实际 Git checkout 生成上下文，复核以它为约束而非替换 HEAD。保留返回的 head 和 baseCommit，将 head 映射到 reviewContext.commit，委派和意见仅携带一份上下文；scope 另存分配维度和适用对象，不重复确定性字段。上下文可由结构化输入传回；不发 token 或维护委派服务。目标清单读提交树，不从写入者 cwd 或其他分支拼接。普通检出允许本 Change 的 Quality 文件变动，提前审查使用干净 detached 检出。以基线、项目根、仓库及提交关联识别受审对象，不要求另一个检出的意见历史完全同步。

用户选择 B。追加原始意见时在锁内按实施基线核对写入工作树的实际根与分支，任一不符即拒绝并保留原件。实施 HEAD 可继续推进，受审提交只在受审根复核。独立工作树可用于提前审查，未合入的有效意见仍由实施工作树写入。

**关键路径**：用真实 Git 基线 A、未合入的 B1/B2、集成 M，交错改变 R1、选集和 HEAD，核对委派前、Reviewer 首尾、写入四处判断；错误目录、缺基线、脏检出、过期提交均不能形成有效意见。普通审查不能借此绕过分支限制。

### D3 独立意见、优化与 Seal（G4、G5）

沿用单文件锁和原子替换，锁内重读最新内容并重新检查本次业务前提，不再比较 Quality 业务版本。格式与协议定义同源，schemaVersion 仅区分文件格式；输入、输出、历史、help、投影与恢复一起退役旧版本参数及汇总意见逻辑。Git 负责实现历史。审查意见只追加；Opt 交付链仍按实际起止提交衔接。完整 PASS 是 CLI 可见的必要条件，不能代替主 Agent 对所有维度、QUESTION、FAIL 和修正是否覆盖的判断。无回执或委派追踪器，恢复无法证明时补审。澄清按显式依据及真实差异核对；不因另一个分支意见写入改变起点。opt-check 在委派与进入时复用校验，区分实施前基线、所选通过点、实际优化起点和交付结果。

**关键路径**：交错写 B2、C、B1、B3 和同提交的分维意见，观察原始范围与 FAIL 完整、冲突失败无损；故意留一维未返回，或将提前 FAIL 延迟到完整 PASS 之后，核实不越过相应判断。对照 A 通过、B 合法澄清、B→C 保留改动、C→C 无变更和补审提交，验证首次起点、继续承接、累计复审及 Seal 关联。将纯 Quality 提交与实现变化分开核实。按同一失败维度续审和新完整审查检验恢复路径。

### D4 按需取得修复依据（G6、G7、G8）

CLI 诊断输出来源、原因和解析器已有的可靠位置。保留实际提供的字段路径、行列或偏移，移除仅为提取最小片段而维护的语法推断及原文回显。混合错误按各自来源报告。禁止把生成文本的行号冒充输入位置。对 YAML 合并字段、注释、空文件和坏字节，同样不伪造位置或泄露无关数据。stdin 由提交者保留，单次管道没有副本时自行重新生成。CLI 拒绝错误编码，保护原有数据，无须保存输入。

用户选择 B。YAML 格式诊断以解析器可确认的原始结构为界。配置、Record 和模型在生成消息和字段路径时区分直接键与别名键。直接键保留原始键段，包括含点的单键。别名键只展示可核实的来源位置、别名或所属字段，不展开所引正文。无法确认时不猜测。以同一正文分别作为别名键的引用目标和直接书写的键，核对文本、JSON 及下游诊断，并检查错误写入不改变原件。

格式失败时附已确认的共用短提示和模板获取方式，受控写入附合法用法。保留现有写作指导入口。构建过程按显式清单从制品定义、序列化器及模板来源生成供读取的模板，随安装包交付。用 Node.js 路径 API 从当前安装位置解析，诊断给出对应模板文件的位置，文本与 JSON 均能使用。配置损坏或工作区尚未初始化时仍能取得适用模板。类型未知时按已知输入范围提供选择，不从损坏的内容猜测唯一类型。无需恢复已退役的 templates 命令或在报错时生成工作区文件。

配置修复须按用户授权，保留无关值、注释和排版，完成后执行 xirang config check。移除 configVersion、1→2 和 2→3 的迁移及 update 对项目 YAML 的写路径，区分全局显式设置及已授权的非活动 workspace 留档。合法字段独立校验，不从坏 YAML 猜字段或推断引用。

Record 保持受管：诊断给出 repair 用法，按原件字节取得比较依据，Agent 交完整候选，共用互斥、路径隔离、校验与同目录原子替换。锁内复读比较原件，提交前重新确认；竞争改变即拒绝，不把修复当 update 或刷新基准。不可核实的决定或历史不由模板填充。不承诺约束绕开 CLI 锁的外部进程在原子替换瞬间强制写入。

**关键路径**覆盖单项、批量及下游入口。检查错误来源、可靠位置、权限、原件与模板能否实际取得。对照普通成功、非格式问题、错误输入和并发改写。用当前解析器或制品结构校验取得的模板。配置按双扩展名和旧规则核实刷新前后字节与独立有效字段。Record 核实原绑定、决策、基准和候选有效性，成功后重读并比较 drift。用含空格的 Windows 安装路径和 POSIX 路径验证定位。更新或删除依赖最小片段、内联模板或 stdin 回显的断言，保留可检出错误来源、无关内容泄露、错误写入和授权缺失的回归保护。

#### 一次性验证

同一模型、工具、任务和环境下，对照原实现与新实现。观察 Agent 能否依据诊断取得所需原文和模板，修复可还原的配置或制品并重新校验，无法确定 Record 的历史依据时保留原件、指出缺口并询问。选一例未参与设计的输入验证适用性。分别记录实际结果、工具调用、交互、耗时、上下文用量和返工，区分无法取得的数据。只看提示词或 CLI 输出不能证明 Agent 行为。

### D5 工作面与验证取舍

使用现有常量和明确生成名单，以精确名称和所有权更新、清理受管文件，不按模式扫描删除。路径以 Node.js path、规范化绝对根与目录包含关系核对；Windows 盘符、反斜杠、大小写、含空格路径和 POSIX 斜杠均以原生路径定位，Git 路径按 POSIX 完整段比较，不能误认同名前缀或跟随受管链接。Windows、macOS、Linux 保持等价判断；未实测的平台说明证据限制，不宣称通过。

优先复用共享机制和实际入口的回归证据，按可观察行为调整旧任务分类、CAS、汇总、晚到截止、配置迁移和祖先限制的断言，不让旧测试继续定义行为。持久保护易回归的门禁、事务与解析；提示词只对协议标记、失败即停、禁止操作和明确退役标记保留精确断言，不固定解释散文、标题次序或例子。按实际生成面与消费行为检查工作流；本次并行协作只取一次性证据。

下列为确认的工作面主体措辞，其他职责按 Delta；修改源指导并复核其投影，不另建平行副本：

- apply/implementation.md 维护任务处仅写：Maintain `tasks.md` throughout implementation, refining tasks into subtasks as needed.
- artifacts/tasks.md 集中表达细化与取消，不再另列文件、命令和输出禁写清单：

During Apply, refine goals and Required Corrections into subtasks as needed to track work, not to log execution. Split a subtask into siblings rather than nesting further.
Subtasks need not cover the entire parent task, so completing them all does not establish parent completion.
Skip work only on the user's explicit decision. Record the reason under `Skip`. Subtasks skipped with their parent inherit its reason.

- quality/review.md 统一委派与逐条记录，不另写如何使用返回的 HEAD、不要求主 Agent 记录前手动重查：

Before delegating any Review, run `xirang workspace review-check "<changeName>" --kind <reviewKind> --project-root "<projectRoot>"` in the actual review checkout. For early partial Review, add `--early-partial --goals <goalIds...>`. Do not delegate until the check passes.

Record each valid Reviewer opinion independently as it returns, using `.xirang/references/quality/cli.md`. Before proceeding to Opt or Seal, assess whether the required reviews are complete and whether their findings have been resolved.

- apply/partial-review.md 不设晚到截止：Include recorded Quality updates in the next reviewed commit. Remove the review checkout once all its opinions have been recorded and no Reviewer uses it. For a QUESTION finding or FAIL, read `.xirang/references/quality/review-findings.md`.
- quality/optimization.md：Start optimization from a commit whose implementation has passed the required full-change Review, or from its authorized wording clarification. Otherwise, obtain full-change Review through Step 3.
- quality/seal.md 不重复复审规则、CLI 条件或 revision conflict：

Before Seal, ensure all delegated Reviews have concluded, all valid opinions are recorded, and all required work, corrections and verification are complete. Assess the final implementation against the Change and the available evidence.
Run `xirang quality seal <change-name>` using the generated Seal schema. Only Quality record commits advancing HEAD do not change the evaluated implementation commit. Seal does not run tests or compare the commit with HEAD/workspace.

- reviewer.md、optimizer.md 的 description 与入口采用对应协议 Section 的措辞；Role 不重复字段。records/use.md 删除从 “Records require” 至 “report the diagnostic for user handling.” 的旧段，不补修复流程；报错提示见 cli 的“按现行格式诊断制品”。
- configuration/edit.md 第 3 条：Locate the active project file (.yaml takes precedence over .yml). Preserve unrelated user values, comments and layout while editing the corresponding field. Only setup creates new project configuration; the CLI does not repair existing files.

### D6 本次实施实验（跨目标的一次性安排）

Apply 获授权后由主 Agent 保持单一集成分支与 Quality 写入者。基线与本 Change 输入就位后，多个实施 subagent 各在独立 Git worktree 处理可独立交付的组，候选是任务进度 G1/G2 与配置保护 G8；共享诊断、任务文件、协议投影等交叉处明确唯一写入者，主 Agent 核实证据并合并到本 Change，解决冲突，验证累计结果。观察并报告分工、冲突、集成返工、验证依据及限制。不把实施者当独立 Reviewer，不授权合入主干或归档。

以 D1 或 D4 中可独立验证的已完成目标组为提前审查候选；须仍有大量后续工作、实际入口证据和干净固定提交，通过当时生效的门禁才委派。现行工具对未合入历史和意见格式有限制：本 Change 自身记录使用启动时匹配的 CLI 与协议，不能把旧 Quality 文件切到新写入器。必要时先将独立组集成后按现行条件提前审查，另用隔离样本验证新 CLI 的合入前与乱序写入行为；若实际条件不成立，说明缺口，不伪造实审。最终针对合并结果重新验证并完整独立审查。实验结果只作一次性依据，不产生长期编排能力。

## Risks / Trade-offs

- D1–D2 解析、查询与送审口径不一致 → 可能漏掉待办修正或把取消误报为成功；共用解析结果，对照同一提交及真实入口。
- D2–D3 检出复用、清理过早或写入覆盖 → 意见可能丢失、错绑或无法复核；保留检出至全部有效意见写入且无人使用，锁内重核并独立追加。
- D3–D6 机械 PASS 被当成完整审查、错选优化起点或迟到缺陷未处置 → 可能交付未经验证的集成状态；主 Agent 按范围、证据与提交承担最终判断，不确定时补审。
- D1 清单无效但待办为零可能绕过交付确认。先看有效性，保留同一授权边界。
- D4–D5 旧配置回退、模板丢失或版本漂移、修复覆盖并发修改可能丢失用户设置或已确认决定。核对安装包、原件及实际使用结果，无法还原时停止。
- D4 按需读取可能把 CLI 成本转移给 Agent。比较完整任务的结果及开销，调用者保留需要重试的输入。
- D5–D6 不同 CLI 与工作面混用 → 现有活动 Change 可能无法续作；固定本次工具与隔离样本，不以自举实验替代完整验证。

## Migration Plan

破坏性切换，不自动迁移、不改写现有项目配置或其他活动 Change。按同一版本交付 CLI、模板和受管工作面；旧输入保留，按诊断和用户授权处理。不兼容时停止依赖该输入的操作；回退使用匹配的工具和原始项目状态，不用旧 CLI 覆盖新记录。当前仓库自身仍含 configVersion，不能借实施或验证擅自删除。

## Open Questions

无待裁决的设计问题。并行效率、合并代价与真实审查时机由实施取证。
