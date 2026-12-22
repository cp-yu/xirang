## Why

`unify-cli-output-contract` 的两次 Review 委派审查同一提交。首次委派以相对路径登记了 8 份证据，Reviewer 在关联 worktree 中审查，只查了数字委派目录，报告文件全部缺失；改用绝对路径交接后，同一批文件均可读取。登记方按该 Change 的 Exchange 解析相对路径，这一基准只写在委派方指导中，Reviewer 的入口没有交代。

以此为案例，本次从各执行者的实际入口出发，核查了 Agent 工作台的知识供给，包括 common、六个阶段 skill 和三个 Subagent：执行者在需要作出判断或采取行动时，能否及时取得必要的息壤特有知识。核查确认的缺口集中在 Review 委派：证据路径的基准与读取位置不一致，Reviewer 也不知道从哪里读取正式历史意见。其余发现经复核不成立，或可由执行者低成本、可靠地自行取得。

## Improvement Goals

### 证据路径以原始项目根为基准

Review 委派登记的仓库外证据只接受绝对路径，或相对于 `--project-root` 所指原始项目根的路径；证据仍须是该 Change 的 Exchange 内的文件。`quality assign` 与 `quality open` 的结果对每份证据只给出一个可直接读取的绝对路径，Reviewer 无论在哪个检出工作，都不必推断路径基准。委派上下文保存原始登记。

**BREAKING**：不再接受相对于该 Change 的 Exchange 的简写（如 `apply/a.log`），这类登记在创建委派时被拒绝。旧 Exchange 不做兼容：升级前以该简写登记证据的委派，在打开或导入时报 `EVIDENCE_INVALID`；已交付但尚未导入的 Review 意见须重新委派。已导入的正式历史不受影响。

不包括：单独定位证据的新命令，以及证据在委派创建后被移走时的专门处理。现有的证据复查保持不变。

### Reviewer 从正式历史读取已有意见

Reviewer 依据 `xirang quality status "<change>" --history` 对照正式历史意见；整体评价按 `assignment.references` 中的委派编号定位所引用的意见。

**BREAKING**：`quality assign` 与 `quality open` 对 Review 委派不再返回 `related`。依赖该字段读取引用意见的调用方改用 `quality status --history`。OPT 委派的 `related` 保持不变，继续使 Optimizer 只读取既有 OPT 交付、不接触 Review 意见。

### 精简 Reviewer 与 Explore 的入口措辞

Reviewer 入口不再自行检查委派角色，只保留在 `quality open` 指明的检出中工作的要求；误交的 OPT 委派在导入时由 CLI 拒绝。Explore 入口按术语表写全 Change Plan 与 Semantic Delta，行为不变。

不包括：Propose 判断适用 Decision Record 的依据，以及 Experimenter 的执行位置对基线和改动路径的影响。两者目前只是疑似问题，待有实际出错案例再处理。本次也不另建持续核查知识供给的机制。

## Impact

- 委派 Review 的 Agent：按新基准登记证据，取回的证据路径为绝对路径。
- Reviewer：直接读取返回的证据路径，从正式历史读取已有意见。
- Optimizer：不受影响。
- CLI 契约：`quality assign`、`quality open` 的 Review 结果结构，以及证据登记说明。
- Semantic Model：`assignment-commands`、`reviewer-protocol`。
- 生成的 Agent 工作台：Reviewer 与 Explore 入口，以及 `quality/cli.md`。
- 文档：`docs/cli.md` 的 Quality 命令说明。
