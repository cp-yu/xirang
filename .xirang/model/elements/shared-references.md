---
entity: element-declaration
identity: shared-references
kind: capability
parent: agent-workbench
definition: 共享 Reference 是项目内各 Agent 工具按需读取的专项指导文件。它让不同入口共用同一份内容，也让项目可以另选自己的方法或模板。文件按工作主题分组，公共基础与阶段入口由 skill 提供。
---

## Contract

### Section: 内置文件的位置和清单

每份内置 reference 在项目中只有一个位置：相对项目根目录的 `.xirang/references/<组>/<名>.md`。各入口标明这个基准。skill、Subagent 制品、reference 和共享片段都按[共同的路径规则](element:results-and-diagnostics)引用它。工具目录中不另存副本，`.xirang/references/` 顶层不生成受管文件。

每份文件与安装包内的 `guidance/references/<组>/<名>.md` 一一对应，内容一致。同一规则只维护一次，何时读取由[工作指导](element:guidance)规定。阶段专用的内容按阶段分组，跨阶段的按动作分组。名称与组和职责一致，不带 `xirang-` 前缀。

| 组 | 文件名 |
|---|---|
| `artifacts/` | `proposal.md`、`semantic-delta.md`、`design.md`、`tasks.md` |
| `model/` | `context.md`、`expected.md`、`authoring.md`、`business-specification.md`、`decomposition.md`、`decomposition-authoring.md`、`maintenance.md` |
| `records/` | `use.md`、`write.md`、`compile.md` |
| `explore/` | `summary.md`、`return.md` |
| `propose/` | `drafting.md`、`closing.md`、`revision.md` |
| `build/` | `authoring.md`、`review.md`、`promotion.md` |
| `snack/` | `reconcile.md` |
| `apply/` | `implementation.md`、`correction.md`、`self-review.md`、`output.md` |
| `quality/` | `review.md`、`review-findings.md`、`review-after-corrections.md`、`review-after-optimization.md`、`optimization.md`、`cli.md` |
| `debugging/` | `diagnosis.md` |
| `implementation/` | `coding.md`、`code-retirement.md` |
| `experiments/` | `routing.md` |
| `archive/` | `abandon.md` |
| `configuration/` | `use.md`、`edit.md` |
| `cli/` | `use.md` |

`xirang setup` 和 `xirang update` 按同一份登记安装 reference，包括命令使用指导 `cli/use.md`。

- `setup` 本次选择了 Agent 工具，或 `update` 在项目中[识别到已配置工具](element:workspace)时，安装表中全部 reference。
- `setup` 本次没有选择工具（如 `xirang setup --tools none`），或 `update` 未识别到已配置工具时，只安装公共指导所需的 reference，包括 `cli/use.md`、`configuration/use.md`、默认分解方法、默认动态维护方法和两份默认复审指导。未作定制时，配置校验能读到全部默认文件。不安装 skill 或 `quality/review.md` 等阶段专属指导。

### Section: 制品写作指导

各入口从当前制品的指导源取得[定义、写作指导与模板](element:guidance)。加载失败时保留指出具体路径的诊断，不提供残缺的指导。

Propose 从 `propose/drafting.md` 取得起草指导。`artifacts/semantic-delta.md` 提供覆盖三个分区的完整 Semantic Delta 静态指导，固定包含 `semantic-delta.before` 读取指令。[相应的 skill](element:skill-generation) 按同一制品标识指向这份文件。

静态内容不嵌入特定 Change 的实时完成状态、项目配置或 Hook 正文。完成状态用 `xirang status` 查询，配置及其中的项目内联内容用 `xirang config project` 查询。实际适用的追加指导在相应[挂接点](element:extensions)取得。

### Section: 项目选择的指导

自定义方法和模板使用独立文件，放在 `.xirang/references/` 顶层或用户选择的其他位置。分解、动态维护和两项复审指导的默认路径、项目自选文件的优先级和各项独立替换的规则见[项目配置](element:project-config)。

- `quality/review-after-corrections.md` 和 `quality/review-after-optimization.md` 的标题分别是 `Review after Corrections` 和 `Review after Optimization`，分别规定修正和保留优化后的复审策略。
- 息壤不提供提交说明模板。格式按[项目配置中的 `git.commitGuide`](element:project-config)确定，没有可用指导时不另找模板，也没有附加格式要求。隔离方法与归档后的合并、清理指导由内置 [Git 扩展](element:git-extension)提供，位于 `.xirang/extensions/git/`，不属于 reference。

### Section: 写入前检查与更新

写入前检查全部 reference：

- 以相对 `.xirang/references/` 的 `<组>/<名>.md` 判重。不同组可以有同名文件。两个来源声明同一路径时，即使正文相同，也报告冲突路径和双方来源，停止写入。多个入口引用同一路径且内容相同的指导，不算重复声明。
- 内容须与工具无关。含有工具专用语法时，报错并指出文件，不写入该文件。

新装和更新都按[工作台的入口检查](element:agent-workbench)核实每个引用所指的文件存在。对完整工作台，还要核实每份 reference 都能从实际入口取得。

按需创建组目录，逐文件同步清单中的受管文件。受管文件即使被用户编辑过，也按指导源刷新。保留项目自选的方法、模板和显式配置。不整目录删除，也不凭组目录、前缀或名称模式认定文件归属。

### Section: 更新时清理哪些文件

`xirang update` 在项目的 `.xirang/references/` 下按逐一登记的相对名清理。只有文件带有息壤受管标记，或内容与已登记的已知版本一致，才删除。清单外文件、缺少受管依据的同名文件、顶层和各组中的用户文件都保持原样。

清理范围是：

- 顶层逐一登记的 31 份 `xirang-*.md`。
- `testing/test-quality.md`、`implementation/external-systems.md`、`apply/partial-review.md`、`apply/repeated-failure.md`。
- `quality/` 下的 `reassessment.md`、`opt-reassessment.md`、`correction-review.md`、`optimization-failure.md`、`recovery.md`、`reach.md`、`open-ended-reach.md`、`seal.md`、`wording-clarification.md`。
- 已登记的 `apply/isolation-*.md`、`archive/git-handoff.md` 和 `archive/commit-*.md`。这里的 `*` 只概括清单，不按通配符删除。

新装和更新后的工作台不生成或依赖这些文件。再次更新不重建它们。保留同名用户文件不改变指导的读取入口。

### Section: Key Examples

#### 顶层文件有三种归属证据

`xirang-artifact-tasks.md` 有受管标记，`xirang-model-context.md` 没有标记但与登记版本内容一致，`xirang-test-quality.md` 没有标记且内容已被用户修改。更新删除前两个，保留第三个和用户自建的 `c4.md`。

#### 复审文件同名，归属不同

`quality/reassessment.md` 是受管文件，`quality/opt-reassessment.md` 由用户自建，无受管标记，也不匹配登记版本。更新提供两份新的默认复审指导，只清理前一个文件。保留下来的同名文件不会自动成为复审依据。

#### 自选指导与受管文件在同一目录

`quality/seal.md` 有受管标记，项目选用了同目录的 `my-review.md`，用户还独立编写了没有受管依据的 `apply/partial-review.md`。更新只清理 `quality/seal.md`，保留其余两份文件和项目选择。Agent 从实施指导取得提前审查的条件，不必读取 `apply/partial-review.md`。

#### 目录名含空格，用户文件与受管文件相邻

在 `C:\work space\demo` 和 `/work space/demo` 更新已选工具，两个项目都能从使用处取得 `model/expected.md`。有受管依据的 `implementation/external-systems.md`、`testing/test-quality.md`、`quality/reach.md` 和 `quality/open-ended-reach.md` 被清理，相邻的 `testing/custom.md`、用户的 `docs/custom.md` 和项目配置保持原样。任何一个同名文件没有受管依据，就保留它。再次更新不恢复对这些文件的引用。

#### 没有提交说明格式要求

项目没有设置 `git.commitGuide`。Apply、受委派实施改进的 Optimizer 和交付后的 Archive 都可以依据实际改动撰写简洁的提交说明。指定的文件不可读时，报告警告后仍可这样做。
