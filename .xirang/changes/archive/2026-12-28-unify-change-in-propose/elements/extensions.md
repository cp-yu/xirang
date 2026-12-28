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
| `explore`、`propose`、`build`、`apply`、`archive` 各自的 `.before` | 已选定相应工作，尚未开始 | 各自的 skill 入口 |
| `explore.self-review.before` | 即将为 Design Summary 做自查 | `explore/summary.md` 的 “Before a ready Summary:” 之前 |
| `propose.self-review.before` | 即将做完整的一致性检查 | `propose/closing.md` 的收尾检查开头 |
| `apply.self-review.before` | 每次委派审查前即将自查，包括提前局部审查、完整审查中的逐项评价和整体审查，以及复审 | `apply/self-review.md` 标题后 |
| `opt.before` | 进入优化步骤 | `quality/optimization.md` 的 `# Optimization` 标题后 |
| `reviewer`、`optimizer`、`experimenter` 各自的 `.before` | 相应的 Subagent 已接受委派 | 各自的角色说明入口 |
| `proposal`、`design`、`tasks`、`semantic-delta` 各自的 `.before` | 即将编写相应制品 | 该制品的 reference |
| `explore.after` | Explore 向 Propose 交接 | `explore/summary.md` 的交接末尾 |
| `propose.after` | Propose 已输出收尾状态 | `propose/closing.md` 的交接之后 |
| `apply.after` | Agent 已判断实施完成，尚未总结 | `apply/output.md` 的完成判断后、汇报前 |
| `build.after` | Candidate 已提升为 current Semantic Model | 随 `xirang candidate promote` 的成功结果返回 |
| `archive.after` | 归档成功，结果注明归档模式 | 随 `xirang archive` 的成功结果返回 |

修订 Change 时从 Propose 入口读取 `propose.before`。返回探索时在返回入口读取 `explore.before`，不触发独立 Design Summary 专用的挂接点。实施完成时，Agent 主动读取并遵循 `apply.after`，不等待 CLI 写入或归档。
