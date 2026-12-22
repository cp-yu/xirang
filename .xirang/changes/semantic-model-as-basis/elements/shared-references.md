---
operation: ADDED
entity: element-declaration
identity: shared-references
kind: capability
parent: agent-workbench-projection
definition: 共享 Reference 交付是在项目根统一提供专项指导文件、供各 Agent 工具共用的能力。它负责 reference 的文件清单、分组与路径、引用校验、受管更新和旧文件清理。专项指导讲什么、何时读取由[工作指导](element:guidance)规定，跨工具的组装与同步由[Agent 工作台投影与同步](element:agent-workbench-projection)负责。
---

## ADDED Sections

### Section: Scope and Non-goals

共享 Reference 交付 SHALL 在项目级提供工具中立、按主题唯一维护的专项指导文件，并支持用户模板路由。专项指导的内容、知识分工与读取时机由[工作指导](element:guidance)及其子 Element 规定，公共基础与阶段流程由 skill 交付。

### Section: Business Logic

三分区差量的 Definition、Guidance、Template 从 semantic-delta 制品的写作指导源文件投影到项目根 `.xirang/references/artifacts/semantic-delta.md`，文件名与 Agent 工作台入口一致，Windows、macOS、Linux 上均可按项目根定位。

内置参考指导唯一物化于项目根 `.xirang/references/<组>/<名>.md`，源文件为安装包内 `guidance/references/<组>/<名>.md`，两者一一对应；各工具 Skill 目录不保存副本。内置文件按组放在对应子目录，目录名不证明其中每个文件都归 Xirang 管理，文件名不带 `xirang-` 前缀；名称与所在组及职责一致，而不是沿用旧文件名。reference 按执行者当前的工作组织：阶段专属内容按阶段分组，跨阶段内容按动作分组，共 38 份：

| 组 | 参考指导 |
|---|---|
| `artifacts/` | proposal、semantic-delta、design、tasks |
| `model/` | context、expected、authoring、business-specification、decomposition、decomposition-authoring |
| `records/` | use、write、compile |
| `explore/` | summary、return |
| `propose/` | drafting、closing、revision |
| `build/` | authoring、review、promotion |
| `snack/` | reconcile |
| `apply/` | implementation、output |
| `quality/` | review、review-findings、review-after-corrections、review-after-optimization、optimization、cli |
| `debugging/` | diagnosis |
| `implementation/` | coding、code-retirement |
| `experiments/` | routing |
| `archive/` | abandon |
| `configuration/` | use、edit |
| `cli/` | use |

入口标明文件相对于项目根。Skill、Subagent 制品、参考指导和共享片段以 POSIX 格式引用 `.xirang/references/<组>/<名>.md`。Windows、macOS 与 Linux 上交付相同子目录结构，按项目根和本地路径规则定位同一文件。内容与规范生成源一致，同一完整规则只维护一次。

同步逐文件覆盖清单内的受管文件，按需创建组子目录，不做目录级删除；清理只作用于显式登记及受管依据可确认的对象，不按名称模式猜测所有权。用户修改的受管文件按源模板重新交付，自定义方法和模板使用独立文件，留在 `.xirang/references/` 顶层或用户自选位置。

此前平铺交付的 31 个 `.xirang/references/xirang-*.md` 文件名逐一登记在清理清单中。执行 `xirang update` 时，清单内文件仅在带有 Xirang 托管标记或内容与已登记的已知版本一致时删除；清单外文件、不满足受管依据的同名文件以及 `.xirang/references/` 顶层的用户文件一律保留。

`quality/review-after-corrections.md` 与 `quality/review-after-optimization.md` 作为两份独立的公共默认文件交付，未安装工具时同样可用。各项可用项目指定的文件整份替代。两份默认指导的标题分别为 Review after Corrections 和 Review after Optimization，承载修正和保留优化的复审策略，不因一处定制改变另一处。

Windows、macOS 与 Linux 上，`xirang update` 以项目根为基准，按平台路径规则逐项定位以下显式登记的相对名并清理受管旧指导：`testing/test-quality.md`、`quality/reassessment.md`、`quality/opt-reassessment.md`、`implementation/external-systems.md`、`apply/partial-review.md`、`apply/repeated-failure.md`、`quality/correction-review.md`、`quality/optimization-failure.md`、`quality/recovery.md`、`quality/reach.md`、`quality/open-ended-reach.md`、`quality/seal.md`、`quality/wording-clarification.md`。以受管标记或已登记版本内容核实所有权；未确认归属的同名文件、同目录的用户材料及自定义指导原样保留。

框架不得交付提交说明模板。提交说明格式来自用户配置的 `git.commitGuide`；Git 隔离方法与归档后交付指导属于内置 Git 扩展，安装在 `.xirang/extensions/git/`，不属于参考指导。`xirang update` 按受管依据删除此前交付的 `apply/isolation-*.md`、`archive/git-handoff.md` 与 `archive/commit-*.md`，保留用户文件。

默认结构分解方法交付为 `.xirang/references/model/decomposition.md`，由默认 `decomposition` 值指向；用户显式选择的项目方法优先。

Skill、Subagent 制品与参考指导中出现的每个 `.xirang/references/` 路径 SHALL 指向交付集合中存在的文件，每份交付的参考指导至少被一处引用。新装和更新都须从实际入口可达，按显式文件清单同步和清理受管指导，保护非受管文件。

### Section: Edge Cases and Exception Handling

写入前 SHALL 校验全部 reference 文件名全局唯一及内容工具中立。文件名冲突须报告文件与来源且不写入；包含需专门转换的工具语法时报告 reference 与匹配内容，不写入该 reference。未登记用户文件保持原样，受管前缀本身不证明可删除。

提交说明由 `git.commitGuide` 指定；未配置时没有附加格式要求，不可用时按项目配置读取规则告警并按未配置处理。

### Section: Key Examples

#### 唯一物理位置

不同工具生成的 skill 都用项目根标记指向 .xirang/references，同一指南只有一个项目级文件，skill 目录没有 references 副本。

#### 保护用户内容

存在自定义方法及用户模板：update 后原样保留；被编辑的受管 reference 按模板刷新，显式 decomposition 配置不被替换。

#### 文件名与工具中立校验

两个模板声明同名 reference 时，生成报告冲突且不写入；reference 含未转换工具语法时定位该文件并拒绝写入。

#### 不交付提交模板与 Git 方法

update 后 `.xirang/references/archive/` 只有 abandon.md，`.xirang/references/apply/` 不含 isolation-*.md；Git 隔离方法位于 `.xirang/extensions/git/`。已有项目中受管的旧 `commit-*.md`、`git-handoff.md` 与 `isolation-*.md` 被删除，用户自建文件保留。

#### 跨平台定位

Windows/POSIX 均能按项目根定位同一 reference。

#### 按组子目录交付

至少配置一种 Agent 工具时，setup 或 update 交付表中全部 38 份分组 reference。Propose 从 `propose/drafting.md` 取得起草指导，三分区差量写作从 `artifacts/semantic-delta.md` 取得。`.xirang/references/` 顶层不生成平铺受管文件。Windows 与 POSIX 上得到相同的组目录与文件名，正文引用均为 POSIX 记法。

`xirang setup --tools none` 交付 18 份公共参考，含 `cli/use.md`、默认分解方法、两份独立复审指导与 `configuration/use.md`。在没有自定义的项目上，配置检查能读到所有默认文件；不安装工具 skill 或 `quality/review.md` 等阶段专属参考。无工具工作区的 update 不扩展到阶段指导。

#### 旧平铺文件清理

已有项目含带托管标记的 `.xirang/references/xirang-artifact-tasks.md`、无托管标记但内容与已登记已知版本一致的 `.xirang/references/xirang-model-context.md`、用户已修改且无托管标记的 `.xirang/references/xirang-test-quality.md`，以及用户文件 `.xirang/references/c4.md`：update 删除前两个，保留后两个。

#### 更新后的旧路径与用户文件

项目的 `quality/seal.md` 有托管标记，`apply/partial-review.md` 由用户独立编写且无受管依据，另有 `quality/my-review.md` 作为项目复审指导。update 清除前者、保留后两者及项目选择。新的 Agent 工作台从实施指导得到提前审查条件，无需读取旧路径。

#### 配置未指定提交格式

项目未设置 `git.commitGuide`，Apply、Optimizer 与交付后的 Archive 均能按实际改动编写简洁说明。指导文件不可读时报告告警，不寻找内置模板。

#### 指导退役与用户文件同在

Windows 与 POSIX 项目中，`quality/reach.md` 与 `quality/open-ended-reach.md` 带托管标记，另有用户自定义 `docs/custom.md`。update 清理两个登记的受管文件，保留用户文件与配置原件；若其中一个同名文件缺少受管依据，则保留它。新装和更新后的 Agent 工作台均不交付或依赖这两份指导。

#### 按文件名和归属更新

Windows 的 `C:\work space\demo` 与 POSIX 的 `/work space/demo` 上更新已选工具，均能从使用处取得 `model/expected.md`；移除有托管依据的 `implementation/external-systems.md`。同名但无归属依据的用户文件和相邻自定义文件保留，不因路径相近而删除。

#### 按精确相对名退役测试指导

Windows 项目根 `C:\work\demo` 与 POSIX 项目根 `/work/demo` 下各有受管的 `.xirang/references/testing/test-quality.md`，同目录还有用户的 `custom.md`。更新后旧受管文件和读取它的入口消失，用户文件原样保留。再次更新不重建旧文件。若同名文件无受管标记也不匹配登记版本，则保留它；新安装不生成该文件。

#### 复审文件更新的所有权边界

旧项目有受管的 `quality/reassessment.md`，同目录的 `opt-reassessment.md` 已由用户自建，不含受管标记且不匹配登记版本。更新后两份新默认指导可用，仅清理前一份受管旧文件，用户文件保留，不因仍存在同名旧文件而改用它。
