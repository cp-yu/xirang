---
entity: element-declaration
identity: quality-cli-gate
kind: capability-specification
parent: quality
title: "Quality CLI Gate"
definition: "Quality CLI Gate 是 Quality 的确定性接口与门禁能力，独立负责单一记录中的 Review 意见、措辞澄清关联、Opt 处置及 Seal，校验 commit identity、共享写入序号、首次 Opt 起点、变更交付后的审查关联和失败状态。它提供状态诊断与 Archive Seal commit 检查；不执行测试、不比较工作区、不修改任务、不判断澄清是否只改措辞、不评价优化价值或选择 Review 范围。"
---

## MODIFIED Sections

### Section: Key Acceptance Cases

下列案例 SHALL 以真实 Git 提交与 Quality JSON 写入顺序判定，并在 Windows 与 POSIX 上得出相同结果。

#### Acceptance Case: 变更 Opt 缺少后审时拒绝 Seal

Review①→Opt 修改②：缺少后审，拒绝 Seal。Review①→Opt 修改②→Review 通过③且提交关联正确：其他门禁满足时允许 Seal。

#### Acceptance Case: 较早的 incremental FAIL 由其后的 full-change PASS 覆盖

incremental(C1) FAIL→full-change(C3) PASS→Opt not_performed：其他门禁满足时允许 Seal，status 不因 C1 的 FAIL 报告 needs_review。full-change(A) PASS→Opt 修改为 B→incremental(B) FAIL：拒绝 Seal，status 为 needs_review；随后对修正 C 取得 incremental PASS 且提交关联满足时允许 Seal(C)。full-change(A) PASS→Opt 只读交付 A→incremental(D) FAIL：拒绝 Seal。

#### Acceptance Case: Opt 之间穿插 incremental 不影响 Opt 门禁

full-change(A) PASS→Opt 交付 A→B→incremental(B) PASS→Opt 以 B 为 baseCommit 交付 B→C：被接受。

#### Acceptance Case: 只读交付不新增也不抹去后审义务

Review①→Opt 只读检查②：不新增后审义务。Review①→Opt 修改②→Opt 只读检查③：仍须审查②。

#### Acceptance Case: 后审失败修正后 Seal 修正提交

基线 Review(A) 通过→Opt 交付 B→Review(B) 失败→协调者提交修正 C→Review(C) 通过：B 是 C 的祖先、同类 FAIL 已解决且其他门禁满足，允许 Seal(C)。晚写的旧 A 的 Review 不能覆盖 B。B 经重写历史变为与 B 无祖先关系的 C 时，该 Review 不能沿用 B 的关联，拒绝 Seal。

#### Acceptance Case: Seal 必须绑定后审提交

Review(C) 通过后声明 Seal(D)：即使 D 存在，也不满足本次后审提交匹配，拒绝 Seal。仅 Quality 记录推进 HEAD 不要求把 Seal 改绑到新 HEAD。

#### Acceptance Case: 措辞澄清后从澄清提交开始首次 Opt

full-change 对 A 为 PASS，findings 含 `QUESTION [quality / Business Logic: "交互调用"]`。B 是 A 的子提交，只改动 `.xirang/changes/demo/elements/quality.md` 与绑定 `demo` 的有效 `.xirang/records/demo.md`。写入 `{reviewKind: "clarification", commit: B, basedOn: A, result: "PASS"}` 被接受；随后 baseCommit 为 A 的首条 Opt 被拒绝，baseCommit 与 resultCommit 均为 B 的无改动交付被接受；Seal(B) 在其他门禁满足时被接受，不要求对 B 另做 full-change Review。

#### Acceptance Case: 多次澄清以最新澄清提交为起点

A 的 full-change PASS 含 QUESTION。依次写入 clarification(B, basedOn A) 与 clarification(C, basedOn A)，C 是 B 的后代且 A 到 C 只改动本 Change 目录。首条 Opt 以 B 为 baseCommit 被拒绝，以 C 为 baseCommit 被接受。

#### Acceptance Case: 不满足条件的澄清被拒绝

以下每种情况单独发生时，clarification 写入都被拒绝且 revision 不变：A 的 full-change PASS 没有 QUESTION；B 改动了 `src/core/quality/engine.ts`；B 改动了 `.xirang/changes/demo-old/tasks.md`；B 等于 A；B 不是 A 的后代；已记录 not_performed；A 之后又记录了对 D 的 full-change，而 basedOn 仍为 A。

#### Acceptance Case: 只接受提交树中绑定当前 Change 的 Record

对 Change `demo`，B 新增绑定 `demo` 的有效 Record，或更新 A 中已绑定 `demo` 的 Record，其他改动只在本 Change 目录内时可以写入澄清。若 B 改动了另一个 Change 的 Record、未绑定 Record、删除了 Record，或把 A 中属于他处的 Record 改绑为 `demo`，则拒绝且不写入；即使工作区另有同名且正确绑定的文件，结果仍不变。

#### Acceptance Case: 新的完整审查使旧澄清失效

clarification(B, basedOn A) 已记录，之后对 D 记录 full-change PASS。首条 Opt 必须以 D 为 baseCommit；以 B 为 baseCommit 被拒绝。

#### Acceptance Case: 澄清不能替代 Opt 后补审

clarification(B, basedOn A) 后，Opt 交付 B→C 且 C 不等于 B。只有 clarification 时 Seal(C) 被拒绝；对 C 取得 incremental 或 full-change PASS 后，Seal(C) 在其他门禁满足时被接受。

#### Acceptance Case: 不同平台对 Change 目录边界判定一致

Change 名为 `demo`。在 Windows 上 Change 目录为 `.xirang\changes\demo`，Git 报告变化路径 `.xirang/changes/demo/tasks.md`：判定为本 Change 内；报告 `.xirang/changes/demo-old/tasks.md`：判定为本 Change 外。POSIX 上对同一提交差异得出相同结论。

#### Acceptance Case: Status 报告门禁与历史

基线 PASS、变更 Opt、无后审：needs_review。后审顺序有效但审查的是旧基线提交：仍为 needs_review。只读 Opt 且基线有效、Seal 缺失：needs_optimize。clarification(B, basedOn A) 已记录、无 Opt：仍为 needs_optimize，并报告 clarification 的 commit 与 basedOn。默认查询只给当前概况，`--history` 返回全部历史意见和写入序号。

#### Acceptance Case: 合并后的 reviewKind

对失败 full-change 后的修正提交写入 reviewKind 为 `incremental` 的意见被接受；同一意见以 `supplemental` 写入时以输入形状非法拒绝，revision 不变。含 `supplemental` 的 v5 记录不符合当前格式；CLI 拒绝读取，不改写文件。

#### Acceptance Case: 旧版本记录保持原样

Change 目录中存在 schemaVersion 为 4 的 Quality JSON：任一 quality 子命令返回 UNSUPPORTED_QUALITY_VERSION，文件内容逐字节不变。

#### Acceptance Case: 基线首次记录与恢复核对

在分支 `feat-x` 的 checkout `/repo` 中，工作区只有 `.xirang/changes/feat-x/` 与其绑定 Record 未提交：baseline 记录当前 HEAD、`feat-x` 与 `/repo`。随后切到 `main` 再运行：失败并给出 `feat-x` 与 `main`，基线不变；回到 `feat-x` 再运行：原样返回同一基线。

#### Acceptance Case: 其他未提交改动需要确认

首次运行 baseline 时另有未提交的 `src/a.ts`：拒绝并列出 `src/a.ts`；带 `--include-dirty` 重跑后记录基线，`src/a.ts` 内容不变。
