---
entity: element-declaration
identity: extensions
---

## MODIFIED Sections

### Section: 挂接点的时机与送达位置

下表列出全部挂接点。合法名称只取自表中，不根据路径或命名规律推断。生成工作指导、读取内容和编写挂接点文档时，名称、届时框架的保证和送达方式都以此为准。

挂接点只用 `.before` 和 `.after` 区分时机，Subagent 与制品只设 `.before`。`.before` 的指导从该点起适用；若某个动作必须先于后续工作完成，追加的指导自行写明。

| 挂接点 | 此时的条件 | 读取指令的位置或返回指导的命令 |
|---|---|---|
| `explore`、`propose`、`build`、`snack`、`apply`、`archive` 各自的 `.before` | 已选定相应工作，尚未开始 | 各自的 skill 入口 |
| `explore.self-review.before` | 即将为 Design Summary 做自查 | `explore/summary.md` 的 “Before a ready Summary:” 之前 |
| `propose.self-review.before` | 即将做完整的一致性检查 | `propose/closing.md` 的收尾检查开头 |
| `apply.self-review.before` | 每次委派审查前即将自查，包括提前局部审查、完整审查中的逐项评价和整体审查，以及复审 | `apply/self-review.md` 标题后 |
| `opt.before` | 进入优化步骤 | `quality/optimization.md` 的 `# Optimization` 标题后 |
| `reviewer`、`optimizer`、`experimenter` 各自的 `.before` | 相应的 Subagent 已接受委派 | 各自的角色说明入口 |
| `proposal`、`design`、`tasks`、`semantic-delta` 各自的 `.before` | 即将编写相应制品 | 该制品的 reference |
| `explore.after` | Explore 向 Propose 交接 | `explore/summary.md` 的交接末尾 |
| `propose.after` | Propose 已输出收尾状态 | `propose/closing.md` 的交接之后 |
| `snack.after` | Snack 即将做结束总结 | 总结前 |
| `apply.after` | Agent 已判断实施完成，尚未总结 | `apply/output.md` 的完成判断后、汇报前 |
| `build.after` | Candidate 已提升为 current Semantic Model | 随 `xirang candidate promote` 的成功结果返回 |
| `archive.after` | 归档成功，结果注明归档模式 | 随 `xirang archive` 的成功结果返回 |

修订 Change 时从 Propose 入口读取 `propose.before`。返回探索时在返回入口读取 `explore.before`，不触发独立 Design Summary 专用的挂接点。实施完成时，Agent 主动读取并遵循 `apply.after`，不等待 CLI 写入或归档。

### Section: Key Examples

#### 同一点有两种来源

项目设置 `extensions: [git]`，在 `hooks` 的 `apply.before` 下写入 `["先读实现边界"]`。`xirang hooks --read apply.before` 先给出标明来自 `git` 的隔离指导，再给出标明来自项目 `hooks` 的「先读实现边界」。JSON 分别标明两段来自扩展和项目配置。`xirang hooks` 为该点列出这两个来源，默认输出为 `design.before` 写明只有内置指导。

#### 各次自查只取本次指导

项目要求 Explore 自查时委派 Subagent 做一项检查，Propose 自查时检查项目特有的约束，Apply 送审前由 `exploratory-tester` 从用户入口做端到端探索，或执行完整的类型检查和 lint。这些要求不成为其他阶段的入口条件。

提前局部审查、分组审查、单独的整体审查，以及修正或优化后的复审，每次委派的自查前都在 `apply/self-review.md` 中读取 `apply.self-review.before`。进入优化步骤时读取 `opt.before`，只有接受委派的 Optimizer 按角色说明读取并遵循 `optimizer.before`。

#### 已勾选全部实施目标

`apply.after` 要求反思。实施目标都已勾选，但提前审查尚未收回或关键证据仍缺时，不执行反思。提前预览只能看到要求，导入评价也不返回它。实施完成后，即使没有优化、尚未授权归档，Agent 仍在总结前读取并遵循它。

#### 单独校验未启用的目录

项目没有启用 `./demo`。指定该目录校验成功，受检扩展清单中只有 `demo`，不启用它。删除其声明的两个指导文件再校验，一次指出两个路径，以非零退出。不带参数时不检查该目录。

#### 不存在的挂接点与保留的配置名

读取 `review.before` 或 `seal.before` 时，以非零退出，列出的合法名称包括 `apply.self-review.before`，不含前两者。项目扩展声明 `name: optimizationReview` 或 `name: optReassessment` 时，均报告与息壤保留的配置顶层键冲突，项目的复审路径不被当作扩展配置。

#### 单独合法的两个扩展重名

`./one` 与 `./two` 都声明 `name: demo`，各有不同的 `apply.before`，项目也写了该点的指导。指定 `./one` 单独校验通过。一起启用时，不论顺序，无参数校验都失败，指出 `demo` 与两处引用。默认模式读取该点也失败，stdout 为空。改为两次引用 `./one`，仍指出列表中的两个冲突位置。

#### 内置扩展的两种引用

在 Windows 上同时启用 `git` 和指向项目 `.xirang\extensions\git` 的绝对路径，与在 POSIX 上使用对应路径一样，报告重复的 `git`。把该目录中的声明名改为 `demo` 后单独校验，报告内置扩展的名称不符，不将其作为项目扩展加载。
