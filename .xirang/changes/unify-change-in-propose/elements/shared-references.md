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

### Section: 更新时清理哪些文件

`xirang update` 在项目的 `.xirang/references/` 下按逐一登记的相对名清理。只有文件带有息壤受管标记，或内容与已登记的已知版本一致，才删除。清单外文件、缺少受管依据的同名文件、顶层和各组中的用户文件都保持原样。

清理范围是：

- 顶层逐一登记的 31 份 `xirang-*.md`。
- `testing/test-quality.md`、`implementation/external-systems.md`、`apply/partial-review.md`、`apply/repeated-failure.md`、`snack/reconcile.md`。
- `quality/` 下的 `reassessment.md`、`opt-reassessment.md`、`correction-review.md`、`optimization-failure.md`、`recovery.md`、`reach.md`、`open-ended-reach.md`、`seal.md`、`wording-clarification.md`。
- 已登记的 `apply/isolation-*.md`、`archive/git-handoff.md` 和 `archive/commit-*.md`。这里的 `*` 只概括清单，不按通配符删除。

新装和更新后的工作台不生成或依赖这些文件。再次更新不重建它们。保留同名用户文件不改变指导的读取入口。
