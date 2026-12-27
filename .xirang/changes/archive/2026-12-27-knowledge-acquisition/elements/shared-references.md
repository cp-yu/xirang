---
entity: element-declaration
identity: shared-references
---

## MODIFIED Sections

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

### Section: 项目选择的指导

自定义方法和模板使用独立文件，放在 `.xirang/references/` 顶层或用户选择的其他位置。分解、动态维护和两项复审指导的默认路径、项目自选文件的优先级和各项独立替换的规则见[项目配置](element:project-config)。

- `quality/review-after-corrections.md` 和 `quality/review-after-optimization.md` 的标题分别是 `Review after Corrections` 和 `Review after Optimization`，分别规定修正和保留优化后的复审策略。
- 息壤不提供提交说明模板。格式按[项目配置中的 `git.commitGuide`](element:project-config)确定，没有可用指导时不另找模板，也没有附加格式要求。隔离方法与归档后的合并、清理指导由内置 [Git 扩展](element:git-extension)提供，位于 `.xirang/extensions/git/`，不属于 reference。
