## Solution

### 用设计是否充分决定何时成文

`change-lifecycle` 中只有 Explore、Propose、Apply 和 Archive。移除 `snack` 及其指向 `review` 的 `precedes` 关系，不把这条关系改接到 Propose：形成 Change 并不授权独立审查，审查仍由 Apply 组织。`agent` 的阶段授权对同一个 Change 一律适用。

`propose` 负责在实现之前、期间或之后形成或修订 Change。对话可以解释用户为什么作出取舍，代码和运行结果可以说明方案如何工作。两者结合常常足以开始成文，但运行正常的行为也可能只是偶然结果。Agent 对照用户意图、适用的 Decision Record、Semantic Model 和项目证据核实设计。能查证的事实自行调查，需用户决定的明确取舍直接询问，只有需要探索的问题才返回 `explore`。设计未就绪时不先创建 Change 或动笔写制品。

沿用 `decision-record` 的维护与绑定规则、`model-maintenance` 的影响判断和 `change-authoring` 的编写顺序。`change-plan` 中，`proposal-document` 保留完整目标，`design-document` 的 `## Solution` 可以说明方案中哪些部分已经实现、还差什么，验收标准覆盖全部改进及其共同效果。`tasks-document` 按成果组织本次改进的实施和验证工作，包括形成 Change 之前为这次改进做完的部分。项目原有能力仅被复用时不算本次完成的工作。无需逐项标注来源，也不把提交历史写成计划的必填内容。`semantic-delta` 仍由已确认的长期要求决定，不由代码差异代替。

在 Tasks 指导中明确实施目标的范围，在新建和修订共用的 Propose Review 中核实状态。对照实现和适用的验证证据，确认整个实施目标完成后标 `[x]`，尚缺实施或验证时保留 `[ ]`。目标是否存在取决于本次工作，而非是否还有待办。修订时保留已有目标、修正及其处置；新增范围不抹去仍成立的完成记录。这样既能看清已经交付的部分，也不必为了展示进度拆散一个成果。勾选不代替 Apply 的验证与独立审查。

本次不把 Snack 的取证清单、命名分支和收尾选单移植到 Propose。沿用按用户意图选择新建或修订、Propose Review、校验和披露规则。只授权 Propose 时呈现结果后停止；已授权 Apply 且整个 Change 就绪时继续。用户明确要求直接归档时，由 `archive` 说明实际进度与审查情况并执行适用的确认。

### 分开判断剩余工作和实施起点

判断还需安排什么工作，看项目已有能力；判断从哪里审查，看哪些提交属于本次改进。两者不必相同。Propose 可按需在原始项目根的 `.xirang/exchange/<change-name>/` 留下 Git 范围、可确定的起点和判断依据。用 `consumes` 表达 `propose` 和 `apply` 对 `agent-exchange` 的使用，不把交接资料变成前置制品。CLI 在创建 Change 时初始化这个空间；同名残留或无法核实归属的资料不能用作本次交接。资料不随 Git 保存，不规定文件名、格式或专用命令。

`apply` 在准备期间先查明有无正式基线。已有基线只按原规则核对。没有时结合 Change、Git 和可用的交接证据，确定本次实现开始前的提交。资料缺失或过时，重新查证；起点仍不清楚才询问用户。交接资料可以缺少，但不能绕过 CLI 对 Exchange 归属的检查。使用工作树时，不能在原始检出提前绑定基线，也不能等转移提交后才选起点。`git-extension` 沿用选定检出和转移时序，首次记录时保留准备阶段核实的 `--base`。只有未提交实现时，以提交前的 HEAD 为起点；经用户同意纳入未提交路径时保留原起点。

`xirang update` 刷新工作台，但不改写已安装的 Git 扩展。因此确定起点的指导放在 Apply 的准备步骤，不依赖扩展更新或 Propose 留下交接文件。新装的工作树指导与该步骤一致，既有扩展仍可沿用准备阶段给出的 `--base`。

`quality-record` 已把起点、分支与实施检出一起保存，`delegation` 通过委派上下文向 `reviewer` 交付核实过的基线和受审提交。`knowledge-acquisition` 的完整审查和复审分别指向不同提交，基线同为 `7923383e15d`。已有机制足以支持累计审查；另设 Change 元数据会产生第二份需协调的起点。保持现有 CLI、质量记录和审查协议，依照 `evidence-and-diagnosis` 判断实际结果，既不把零待办当作完成，也不把 Propose Review 当作独立审查。

### 统一生成入口和退役清理

`guidance` 与 `context-design-principles` 要求在实际判断处提供依据。下列位置采用已绑定的 `unify-change-in-propose.md` 中对应条目的**确认原文**，包括追加位置、替换范围和保留部分：

| 源码位置 | 适用条目 |
|---|---|
| `guidance/skills/propose.md`：描述、职责、取证、写入权限 | `prompt-propose-description`、`prompt-propose-purpose`、`prompt-propose-evidence`、`prompt-propose-permission` |
| `guidance/skills/apply-change.md`：准备第 5 项后 | `prompt-apply-baseline` |
| `src/core/templates/manifest/registry.ts`：Propose 的阶段用途 | `prompt-propose-routing` |
| `guidance/skills/common.md`：阶段职责说明后 | `prompt-common-exchange` |

`agent-workbench`、`skill-generation` 与 `workspace-and-configuration` 按同一份登记提供公共入口、四个阶段和 Build。删除 Snack 的登记、模板、导出、专项指导及公共授权例外。`extensions` 从挂接点表移除两个点，同步生成说明；`config-command` 按普通未知挂接点处理旧配置。原 `snack.after` 在总结前，`propose.after` 在报告状态后，自动改名既会改变触发时机，也会扩大适用范围。保留用户配置原文，不提供兼容入口。

仅从现行登记删除入口会使旧工作台继续暴露它。按 `workspace` 和 `shared-references` 的清理规则，在现有清单中按名登记退役的 `xirang-snack/SKILL.md` 和 `snack/reconcile.md`，分别核对归属和替代指导是否就绪。更新中断时保留尚需的旧指导，重跑补齐。Windows、macOS 和 Linux 使用一致规则，以 Node.js 路径工具拼接本地路径，不按前缀、通配符或目录名推断所有权。同步本仓库的生成制品、项目指导、术语表和现行用户文档；历史归档保持原样。

## Acceptance Criteria

### 统一由 Propose 形成 Change

- 从公共入口或直接调用 Propose，未开始、部分完成和全部实现都能形成同一结构的完整 Change。充分的对话和代码证据不会触发重复探索；只有实现事实、关键意图不明时，先澄清，不把猜测写成要求。
- 统一四个 CLI 入口，三个已实现且有充分证据时，改进目标、验收和实施目标覆盖四个。若前三个构成独立成果，审阅核实后可标 `[x]`，第四个及整体验证仍待办；若四个共同构成一个成果，整项尚未完成。Design 可以说明已落实的部分。
- 全部实现并验证后，首次形成 Change 也有相应的已完成实施目标。代码已写但缺必要验证时，相应目标仍待办。仅整理模型且无实施或独立验证工作时用 `## Goals: none`。修订扩大范围时保留仍然成立的完成记录、修正、用户内容和适用的记录绑定。
- 对照生成指导、实际制品和阶段交接判断：不再要求选择另一条形成路径；没有相应授权不实施、不委派审查、不归档。

### 审查覆盖完整改进

- 历史为 A → B → C，B、C 已含本次实现。换会话进入 Apply，后续在 D 完成剩余工作，核对正式基线与完整审查上下文，覆盖 A 到 D，而不是只看 C 到 D。混合未提交修改、切换工作树或从头核实缺失的交接资料都不能漏掉 B、C。
- 只有未提交改动、起点不明、资料归属异常和已有基线时，分别核实默认起点、必要裁决、资料隔离和恢复行为。即使没有剩余实施目标，也要核对全部改进的证据和审查条件。
- 仅更新工作台、保留原 Git 扩展时，若已有实现提交而无交接文件，工作树也应在转移提交前记录核实过的起点。正式基线记录失败时不提交转移内容、不清理原件。

### 退役独立入口和挂接点

- 比较新装、从原工作台更新和再次更新的实际产物。所选工具提供相同的有效入口与可达指导；退役的受管文件被清理，同名用户文件及相邻内容不被误删。部分工具更新失败时，尚需的指导仍可用，重跑完成余下的同步和清理。
- 旧挂接点不可选择。项目内联配置仍含旧点时，配置校验报错，其他合法点仍可单独读取；启用的扩展仍声明旧点时，扩展校验失败，读取 Hook 不跳过无效声明或返回部分指导。移除旧点后，其他合法点按原条件生效。
- 综合核对实际阶段选择、生成的提示词、挂接点说明、有效模型及现行文档。从已有实现请求形成 Change 的用户只需使用 Propose，交接到 Apply 后仍能审查完整成果。区分清理名单、退役验证、历史证据和仍在推荐的入口，不能只按名称出现次数作判断。
