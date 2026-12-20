---
entity: element-declaration
identity: quality-cli-gate
kind: capability-specification
parent: quality
title: Quality CLI
definition: Quality CLI 是以实施基线、Git 与委派上下文为依据的确定性操作能力。它记录基线，核实交付所对应的项目状态，导入原始意见并查询实际进展。独立判断属于受托者，是否推进与如何处置由主 Agent 决定。
---

## MODIFIED Sections

### Section: 统一输出与诊断结构

`xirang quality` 各子命令 SHALL 在默认模式将必要结果写入 stdout，警告和错误写入 stderr。无必要返回值且无诊断的成功写入默认静默，JSON 仅返回 `{"success":true}`。调用失败保留稳定 code，结构非法使用 `INPUT_INVALID` 并以 2 退出，关联不符或操作失败以 1 退出。字段诊断在适用时以 `scope` 指出字段位置，并给出 expected、actual 和 suggestion。`--json` 将请求结果放入 `data`，诊断和处置建议放入同一对象的 `diagnostics`。默认可直接取得基线与未提交路径、状态中的委派事实和显式请求的历史。成功查询如实呈现缺失的事实。

### Section: Key Examples

以下案例 SHALL 以实际检出、记录与状态输出判定，Windows 和 POSIX 结果一致。

#### 基线首次记录与恢复核对

分支 `feat-x` 的 `/repo` 仅有 `.xirang/changes/feat-x/` 与其绑定 Record 未提交，首次记录当前 HEAD、`feat-x` 与 `/repo`。随后切到 `main` 再运行，失败并给出两者。切回并推进 HEAD 后重跑，原基线不变。

#### linked worktree 尚无隔离记录的首次基线

实施 checkout 为同 repository 的 linked worktree `/work/impl`，原始 Exchange 根为 `/repo`，Change 尚无 `.git-isolation.json`。`quality baseline demo --exchange-root /repo` 保存 `/work/impl` 的 `checkoutRoot`，但把 legacy UUID owner 放在 `/repo`；遗漏参数、传入相对路径、其他 repository 的 checkout，或隔离记录存在后传入不同根时，均在写入身份与基线前失败。

#### 其他未提交改动需要确认

首次运行 baseline 时另有未提交的 `src/a.ts`，拒绝并列出该路径。带 `--include-dirty` 重跑后记录基线，文件内容不变。

#### Snack 指定实现前的提交

A → B → C，B 和 C 已包含实现。首次以 `--base A` 记录时保存 A。另一首次记录指定不存在的提交或与 C 分叉的 D 均被拒绝。

#### 同一提交的两组与整体评价

实施检出 M 在 A 上，委派 1、2 分别评价提案中的“统一判定”和“改进更新提示”。先导入 2 留下未提交 `.quality.json`，仍能导入 1。单独的整体委派 3 引用两组，只有完整 `overall` 即可导入。三条记录都关联 A。若 1 缺少 `risk` 或 3 缺少 `conclusion`，对应导入失败。

#### 跨提交引用与导入

委派 1、2 对 C1 的意见均已导入。修正后在 C2 创建整体委派 3 并引用 1、2。首次导入 3 时受审检出仍在 C2，结果关联 C2，1、2 仍关联 C1；若首次导入前已推进到 C3，则拒绝导入 3，保留已有历史。

#### 提前意见只写入实施检出

独立 detached 检出仍在 A，实施检出 M 已前进到 B，A 尚未合入。从 M 的基线分支可导入并绑定 A。从独立检出、另一工作树或 M 的其他分支写入均失败。首次导入前若受审检出换到 C 或有未提交 Delta，则原记录不变。

#### 提前 Review 的实施身份

提前 Review 的 Context 与 detached checkout 记录 UUID A，实施 checkout 也记录 A，且 Exchange owner 为 A；允许实施 HEAD 前进后创建、打开和首次导入。若实施 identity 缺失或变为 B，则创建与打开失败，首次导入不写正式意见；恢复 A 后原 delivery 可正常导入。

#### 复审及 OPT 交付

修正复审提交非空 `subject`、`conclusion`、`recommendation` 组成的 `followUp` 即可导入。从 A 开始 OPT，两项改进依次提交 B、C，导入记录 A 至 C。切到与 A 分叉的 D 时首次导入失败。在 C 上只读检查未发现机会，导入 C 至 C 的实际交付，不能用未执行理由覆盖。

#### 接续后的分项提交

委派 7 的历史为 C0 → C1 → C2。中断前提交 A 为 C1，恢复后提交 B 为 C2。各项分别注明 C1、C2，导入一次，正式起止为 C0 与 C2。若两项填同一提交、某项填 C0 或不在这段历史上的提交、检出尚有未提交的实现改动，均拒绝首次导入，保留原文件和历史。

#### 中断与状态

委派 7 发布上下文后显示已创建。交付文件到达后为已交付，导入成功后为已导入。Exchange 丢失后仍能在 `--history` 中取得 7 号原始评价。

#### 分类失败与成功导入

结构非法的质量输入以 2 退出，JSON 结果 success 为 false，诊断保留 INPUT_INVALID 和适用字段信息。关联不符退出 1。正常导入且无额外结果或诊断时不回显意见，JSON 仅返回成功。

#### 复审交付不接受旧字段

当前复审上下文的 `reviewKind` 为 `follow-up`。交付 `reassessment` 对象，或在 `followUp` 中以 `assessment` 代替 `conclusion`，均拒绝导入。已经提供 `conclusion` 再附旧字段也拒绝。委派仍可追溯，原交付和已有历史不变。合法意见成功导入后即使丢失本地交付，仍能查到原结论、建议及受审提交。
