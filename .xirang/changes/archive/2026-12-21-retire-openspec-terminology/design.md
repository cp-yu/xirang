## Solution

### 按制品归属划清清理边界

`workspace-init-update` 统一约束 `workspace-init` 和 `workspace-update`。`agent-workbench-projection` 的显式登记与所有权核对仍同时适用。OpenSpec 是用户可以继续使用的工具，不是待息壤卸载的旧版本。删除的是息壤的清理登记，不是磁盘上的 OpenSpec 文件。

- 从共享同步和更新后的历史清理中撤下 OPSX 的工作流及角色 skill、角色文件与专属摘要、旧指导、命令和提示词登记。清理判断不再接受 `opsx`、`openspec` 作为息壤生成者。只改路径会漏掉混用生成者的文件，只改生成者又会误删旧路径中带息壤标记的文件。
- 继续用现有显式名单和可核实的息壤所有权处理自身退役制品，不按前缀或通配符推断归属。普通与强制刷新采用同一边界。工具本地清理、依赖整批成功的清理和中断重跑保留原有顺序及错误报告。Codex 的旧工作流清理若只剩已撤下的 OPSX 目录，不另找替代路径；仍保留适用的息壤角色等清理。
- Windows、macOS 和 Linux 都按工具登记的目录定位，用 Node.js 路径 API 组合路径，区分当前与历史目录。路径相同、用户选择了工具或要求强制刷新均不能单独证明文件属于息壤。

### PowerShell 补全独立命名

`completion-command` 在函数定义与各类动态建议的调用处使用同一组名称：`Get-XirangChanges`、`Get-XirangArchiveChanges`、`Get-XirangContracts`。保留 PowerShell 的 Verb-Noun 形式、原生交互及 `__complete` 数据来源。脚本名统一为 `XirangCompletion.ps1`，安装、回执、手动导入指引和卸载使用同一目标。

Windows、macOS 和 Linux 均沿用指定配置路径或平台默认路径所在的脚本目录。使用平台路径组件定位脚本，支持含空格的 Windows 路径。相同脚本跳过重写，内容不同时先备份再更新。既有用户应先用旧版卸载旧补全，避免同时加载两份脚本。新版不提供旧函数别名、旧脚本探测或迁移。

息壤只管理脚本。手写扫描会误判配置中的示例，原生解析也无法可靠判定任意动态导入的实际目标。由用户决定在哪些 PowerShell 配置中导入脚本。安装和重装给出使用实际路径的 PowerShell 导入命令，按字面量处理路径中的特殊字符。确认卸载只删除脚本，提示用户自行移除导入。全程不读取、解析、执行或写入配置，不依赖本机 PowerShell；其他 shell 沿用原有约定。

### 以改进目标组织 Proposal

`proposal-document` 以 `## Why`、`## Improvement Goals`、`## Impact` 分别说明取舍、改进目标和影响。中间一节沿用每项改进的名称、预期成果、范围与重要排除项；不以改动清单替代成果。以 `guidance/references/artifacts/proposal.md` 为工作指导来源，同步节名、模板及现行文档示例。写作指导及模板注释保留标记要求并增加以下说明：

> Mark breaking changes with **BREAKING**. For each breaking change, state what will no longer work and what affected users need to do, if anything.

`change-plan` 与 `tasks-document` 的分工不变。`Proposal:` 指向改进目标名称，与 `Design:`、`Contract:` 同按来源分类。无需重命名引用字段、转换旧计划或增加标题解析门禁。

### 记录格式与发现范围

`decision-record` 限定文件头为类型、语义基准指纹及适用的 Change 绑定；正文版本仍为 4。`deterministic-operations` 和 `decision-record-operations` 以受管文件名寻址。去掉 `explorationId`、`slug` 的元数据类型、专用校验和读写分支。实际表示文件名的参数使用 `filename` 或 `currentFilename`，不引入 `recordId`。条目标识、结构标识和正文中的同名文字不受影响。

完整读取和仅读取绑定头共用字段约束，按现有未知字段规则拒绝任一旧字段。格式诊断保留来源、可用位置及对应模板。继续区分原件、创建输入与更新补丁，不改变各入口的阻断或警告边界。归档时不能判定绑定的记录留在原处；Candidate 来源失败不产生可提升的审阅摘要。记录发现仅检查 `.xirang/records/` 下的受管文件，保留大小写、路径和链接隔离，不再探查 Change 目录中的历史记录。

### 本仓库活动记录保真

唯一调整对象是 `formation-semantic-fidelity-20261101T121133Z-25852ace.md`。它的格式和结构目前通过，但已存在 `drift: relevant`。这不是重新确认或刷新基准的授权。切换前保存原件、摘要、检查结果和其他活动记录的字节依据。候选仅去掉文件头两行，正文、换行、标识、历史快照及其中的同名文字原样保留。

现有 `xirang record repair` 在核对原件时也解析文件头，直接收紧解析会让原件无法核实。实施时在隔离的临时构建中，仅为该已核对原件使用受控修复：现行读取拒绝旧头，原件保真比对只允许该摘要对应的两行差异。通过 CLI 提交完整候选，保留写锁、摘要、结构校验、绑定与决策核对、替换前字节复查和原子写入。一次性处理不进入交付代码，不放宽正式修复规则。

先在副本确认，再切换实际记录。摘要变化、无法核实或出现其他差异时停止，保留原件交由用户核实。中断后按字节区分未处理与已完成，已完成不重写；不得用旧基准覆盖并发修订。交付前用最终 CLI 核对，不要求既有漂移消失。其他活动记录、归档及历史资料不作格式整理。

## Acceptance Criteria

1. PowerShell 输出与安装结果使用新函数和脚本名，普通 Change、归档参数和 Contract 的补全来源与交互不变。安装和重装提供可实际加载的导入指引，卸载提示用户移除导入。即使没有本机 PowerShell 或配置无法解析，也只管理目标脚本和相关备份，保留原有配置及其他脚本，不创建配置或迁移旧安装。
2. 目标模型、生成的 Proposal 指导与模板、现行文档示例采用 `## Improvement Goals`，其余两节的职责不变。
3. Proposal 要求逐项保留 **BREAKING** 并解释失效用法及必要行动；只给标记不足以满足要求。
4. 既有三种 Tasks 引用的格式、解析、校验及含义不变，能按改进目标名称回查 Proposal。
5. 记录创建及写回不生成旧字段；任一或两个旧字段均不能作为合法文件头读取。错误指向可打开的 `record.md`，创建输入、更新补丁各用对应模板；原件不自动改写。
6. 本仓库指定记录与原件的字节差异只有两行删除，同一模型下决定、基准、绑定及漂移结论不变，其他记录与历史未被改写。
7. `.xirang/changes/.explore-*` 存在时现行记录仍可正常发现，旧文件原样保留；现行目录内的格式错误仍能发现。
8. 同一项目中两套制品并存时，`xirang setup`、`xirang update`、`xirang update --force` 均不删除或改写 OpenSpec / OPSX 制品，息壤工作台仍按所选工具交付。
9. 与第 8 项同时成立：有明确登记和所有权依据的息壤退役制品仍得到清理，未配置工具的残留和用户自定义内容保留；中断后重跑不越过此边界。
