---
entity: element-declaration
identity: quality-record
---

## MODIFIED Sections

### Section: 记录和核对实施基线

按 [Apply 对首次记录和恢复核对位置的要求](element:apply)运行 `xirang quality baseline <change>`。首次记录时，在 `.quality.json` 中保存起点提交 `baseCommit`、分支名 `branchName` 和实际实施检出的绝对根目录 `checkoutRoot`，返回所记基线。

- 默认起点是当前 HEAD。已有提交包含本次实现时，用 `--base <commit>` 指定实现开始前的提交，即使同时还有未提交的改动。只有未提交的实现时，沿用提交前的 HEAD。指定的提交必须可解析，且能核实是当前 HEAD 的 Git 祖先。CLI 不推断实现从何时开始。非 Git 环境、detached HEAD 或指定提交不符合条件时，拒绝记录并保留原件。
- 本 Change 目录和绑定的 Decision Record 以外若有未提交改动，列出路径并拒绝记录。经[用户同意纳入](element:apply)后，保持选定起点并指定 `--include-dirty`。原文件内容保持不变。
- 在没有 Change 隔离记录的 linked worktree 中，须用 `--exchange-root <absolute-root>` 指定 [Agent Exchange](element:agent-exchange) 所属检出的绝对根目录，且属于同一仓库。已有隔离记录时，从中定位 Exchange；同时给出参数时，两者须一致。该参数只决定在哪里定位并初始化 Exchange，不改变 `checkoutRoot`。Exchange 归属标记位于原始项目根下，Change 标识保存在实施检出的 Change 目录中。

先核验路径，缺少必需参数或路径不符时，不写入 Change 标识、Exchange 归属标记或基线。首次为缺少标识的活动 Change 建立归属时，还须满足 [Exchange 的首次认领条件](element:agent-exchange)。

上述 Exchange 归属核验也适用于已有基线。核验通过后，已有基线只核对当前分支和检出根。一致就返回原基线，不因 HEAD 推进或未提交工作改变。不同则失败，给出记录与实际两组值。

### Section: Key Examples

#### 恢复时核对分支而非移动起点

`/repo` 中 `feat-x` 分支只有 `.xirang/changes/feat-x/` 与绑定的 Decision Record 未提交。首次记录当前 HEAD、`feat-x` 与 `/repo`。切到 `main` 再运行，失败并给出两个分支。切回并推进 HEAD 后重跑，原基线不变。

#### 两个根目录分别用于什么

同一仓库中，实施检出是 linked worktree `/work/impl`，原始项目根是 `/repo`，Change 尚无 `.git-isolation.json`。执行 `xirang quality baseline demo --exchange-root /repo`，基线保存 `/work/impl`，需建立的 Exchange 归属标记位于 `/repo` 下。遗漏参数、传相对路径、传另一仓库的检出，或有隔离记录后传不同根目录，都在写入标识和基线之前失败。

#### 已提交实现与尚未提交的文件

提交历史为 A → B → C，B 和 C 已包含本次实现。首次指定 `--base A`，另有未提交的 `src/a.ts`，命令列出路径并拒绝。用户同意纳入后，保留 `--base A` 并带 `--include-dirty` 重试，起点是 A，文件内容不变。指定不存在的提交或与 C 分叉的 D 不能建立基线。

#### 同一提交上的两组意见和整体审查意见

实施检出在 A。委派 1、2 分别评价“统一判定”和“改进更新提示”。先导入 2 留下未提交的 `.quality.json`，仍可导入 1。整体审查委派 3 引用两组，只需完整的 `overall`。三条记录都关联 A。若 1 缺少 `risk`，或 3 缺少 `conclusion`，相应导入失败。

#### 跨提交引用与首次导入

委派 1、2 的意见都已导入，受审提交是 C1。修正后在 C2 创建整体审查委派 3 并引用两者。首次导入时仍在 C2，3 关联 C2，1、2 仍关联 C1。若首次导入前已推进到 C3，则拒绝导入 3，保留已有历史。

#### 提前审查允许哪一处前进

独立 detached 检出在 A，实施检出 M 已推进到 B，A 尚未合入。上下文、归属标记与两处 Change 的 UUID 相同。实施分支的推进不妨碍创建和打开这份提前审查委派。在 M 的基线分支可导入绑定 A 的意见；在独立检出、另一工作树或 M 的其他分支写入都失败。首次导入前若受审检出换到 C 或有未提交的 Semantic Delta，也拒绝导入。

实施检出的标识缺失或改变时，创建和打开都会失败，首次导入也不写正式意见。恢复相同标识且其余条件仍符合时，原件可正常导入。

#### 接续后一次导入多个提交

委派 7 从 C0 开始，中断前提交第一项改进 C1，恢复后提交第二项 C2。分别注明 C1 和 C2，一次导入，记录 C0 至 C2。两项填同一提交、某项填 C0 或历史以外的提交、HEAD 与 C0 分叉或实现改动未提交时，都拒绝首次导入，保留原件和历史。

在 C2 上另做只读检查，未发现机会，导入 C2 至 C2 的实际交付，不能以未执行理由覆盖。

#### 两个写入者与同一委派的重试

两位写入者竞争时，冲突方重读后可追加另一份有效意见。委派 1、2 逆序导入后两条原文都在。重试导入 1，只改对象键顺序仍是两条；改动一句建议就报冲突，记录逐字节不变。另一委派 3 交付与 1 相同的评价，导入后共三条。

#### 文件到达后中断

发布委派 4 的上下文后，状态为已创建。写完 `opinion.json` 后为已交付。首次导入时原子替换失败，记录中没有这条意见，原文件仍可重试。成功后状态为已导入。随后丢失 Exchange，仍可用 `--history` 取得原始结论、建议和受审提交。

#### 已有记录的版本不受支持

活动 Change 的 `.quality.json` 为版本 7，无论只有基线还是已有审查意见，读取和尝试写入都报告 `QUALITY_RECORD_VERSION_UNSUPPORTED`，原件不变。版本 6 同样处理。没有记录的新 Change 建立基线时写入版本 8，历史归档不受影响。
