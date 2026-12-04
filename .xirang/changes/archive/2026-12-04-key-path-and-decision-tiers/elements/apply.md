---
entity: element-declaration
identity: apply
kind: element
parent: change-implementation
title: Apply
definition: Apply 是 Change Implementation 中落实 Change 项目改动的活动，独立承载按 Expected Semantic Model、Change Plan 与当前状态实施普通项目工作及处理相应修正。存在 tasks.md 时按执行与验证安排推进，并将结果交给 Verify；优化阶段集成受托 Opt 的实施与主 Agent 的最终验证编排，不承担逐方向选择协议或模型同步归档。
---

## ADDED Sections

### Section: 关键路径证据先行

Apply SHALL 在送审前的保证清单中标出关键路径保证：design.md 写明关键路径保证时以其为准，否则按 common 的 Key path 定义识别承载本 Change 改进、任一失守即未达成 Change 目的的保证；Change 可以没有关键路径保证。

Apply SHALL 先在用户实际入口为关键路径保证取得证据，再加固其他情况，并在 change-level Review 之前完成。关键路径保证依赖外部系统（网站、第三方 API、浏览器或设备等夹具只能模拟的行为）时，SHALL 在真实环境验证，夹具结果不替代真实环境证据；纯本地逻辑以现有测试跑通用户实际入口即可。只有需要用户本人身份、凭证或亲自在场的操作才请用户配合，所需操作一次提出，其余验证由 Apply 自行运行；取不到真实环境证据时明确报告证据缺口，不以夹具结果代替。

- **合成环境通过而真实入口未跑通**
  - 自动登录 Change 的关键路径保证依赖第三方登录页；合成页面与夹具测试全部通过，真实站点尚未从用户实际入口跑通
  - Apply 不把夹具结果当作关键路径证据，不先处理导出期间挑战、排队刷新等边界情况，也不进入 change-level Review；先在真实站点取得证据，只有需要用户本人在场的验证步骤一次请用户配合，取不到时报告证据缺口

- **没有 design.md**
  - Change 未撰写 design.md
  - Apply 按 common 的 Key path 定义从保证清单中识别关键路径保证，照常先取得其证据

## MODIFIED Sections

### Section: 处理 Required Corrections

收到任一 Review 意见时，Apply SHALL 先把该轮全部未裁定的范围问题（QUESTION）一次交用户裁定，说明各读法、后果与推荐，不自行定夺；恢复时若当前上下文不含完整意见，则从 Quality 历史还原其 findings，结合已确认裁定和修订结果核对，未完成前不开始修正、Opt 或 Seal；裁定作为设计变更处理，采用较宽读法时新增的承诺情况并入 Required Corrections。

修正前，Apply SHALL 做收敛检查：连续两轮失败 Review（不区分 full-change 与 incremental）的阻塞发现全部涉及关键路径保证以外的情况时，停止自行修正，在一次交接中连同未裁定的 QUESTION，把缩小保证、更换方案与继续投入三个选项及推荐交用户裁定，用户裁定后才恢复修正。该检查按阻塞发现的类型触发，不按失败次数触发。

收到 Required Corrections 时，Apply SHALL 把 findings 当作证据而非处方：对每条 finding 写出受影响的用户可观察结果，在该保证的覆盖范围内找出其他条件成立时单独出错仍导致错误结果的条件，以这些反例核对送审前的保证清单与现有证据，再确定修正范围；并说明该保证为何没守住：清单未列出该情况、列出的证据没有测出、后来的改动破坏了它、需求本身变化，或该保证的覆盖范围无边界；属于覆盖范围无边界时，先按共享保证检查把范围问题连同有界读法交用户裁定，再确定修正。与 finding 归因不同时，须证明新的归因能解释原故障。修正范围由契约和已证实的原因界定，而非以 findings 清单为限。完成修正后，对修正影响的每项保证重新自查并形成新提交。full-change Review 失败后的修正 SHALL 先由给出该失败意见的 Reviewer（每个失败维度各一）针对修正做 incremental Review，通过后再由新的 Reviewer 做 full-change Review；incremental Review 失败时修正后再次交同一 Reviewer。同一保证再次失守时按恢复纪律处理；除收敛检查外，仅需裁决意图或范围时才交回用户。目标和修正进度由主 Agent 按需更新，Reviewer 与 Quality CLI 不自动修改任务文件。Opt 引入的问题按证据修正或撤销；基线漏掉的本 Change 缺陷经修复后须经针对修复及其影响的独立 incremental Review。

- **每轮发现分属不同边界保证**
  - 一轮失败 Review 的阻塞发现分属提交前断连、导出期间出现挑战、排队刷新覆盖提示、便签 502 重试四项不同保证，均不在关键路径上；修正后的下一轮失败 Review 又出现其他不同的边界发现
  - Apply 停止自行修正，一次向用户给出缩小保证、更换方案、继续投入三个选项及推荐，并附上未裁定的 QUESTION；用户裁定前不继续修正

### Section: 产出可独立评估的项目状态

Apply SHALL 产出可交由 Verify 独立评估的项目状态。

- **一轮 Apply 完成**
  - 当前修改已完成
  - 项目状态可供独立 Review

### Section: 提供可复现证据

Apply SHALL 为当前项目状态提供可复现证据。真实环境证据 SHALL 绑定其取得时的 commit 并存放在 Git 之外，记录所用命令、环境与输出文件位置，在 Review 委托与最终汇报中以文件路径和 commit 引用，不写入 Change 目录或 Quality 记录。沿用早先 commit 取得的证据时，Apply SHALL 写明自该 commit 起的 diff 未触及该证据所覆盖路径的判断依据；diff 触及该路径时重新取得证据。

- **状态交给 Verify**
  - Apply 声明当前实现可评估
  - Verify 可取得证明目标行为的证据

- **沿用早先证据**
  - 真实站点验收证据取得于较早 commit，之后的提交改动了登录与写入路径
  - Apply 不沿用该证据，重新取得；若之后的 diff 只改动不在登录路径上的边界分支，可沿用并写明这一判断

### Section: 进入前确认绑定记录已落实

Apply SHALL 以整个 Change 为单位开工：Change 中仍有影响目标的未决决策时不开始实现，不支持先实现已就绪的局部目标而其余目标继续设计。每次进入 Apply，包括首次开始与中途暂停后恢复，SHALL 读取 CLI 报告的每份绑定记录覆盖状态，不重做覆盖检查。覆盖缺失或过期时 SHALL 在实现前停止，告知用户需返回 Propose，经用户同意后转入 Propose；相关范围发生 drift 时 SHALL 停止并先与用户解决设计；全部为当前且无相关 drift 时才继续实现。实现后、交给 Review 前不再重复该核对。

Apply 中用户要求或裁定设计修改时，SHALL 在更新记录、修改 Change 制品与继续实现之前，先呈现简短设计变更摘要，说明改了什么、影响哪些 Section 或决策，并等待用户确认；用户对 Apply 已呈现读法（如 Review QUESTION）的裁定本身即构成授权，不再询问。确认后 SHALL 先更新记录；改动局限于其点名的 Section 时，以 Propose 职责在 Apply 内完成定点修订，该确认即授权本次修订与 Apply 继续，修订后直接继续 Apply；否则转入 Propose 属于阶段转变，经用户同意后由 Propose 更新 Change 与覆盖，再重新进入 Apply。

- **记录在暂停期间被修订**

  - Apply 暂停后用户在 Explore 修订了绑定记录 r1，恢复 Apply
  - status 报告 r1 过期，Apply 不继续实现，告知需回到 Propose 更新 Change 并重新记录覆盖，经用户同意后转入 Propose。

- **无关归档不阻塞**

  - 暂停期间另一个 Change 归档，只修改了与 r1 相关范围无关的 Element
  - 恢复时 r1 仍为当前，Apply 继续。

- **相关范围被修改**

  - 暂停期间另一个 Change 归档修改了 r1 覆盖位置所在的 Section
  - Apply 停止并先与用户确认设计前提是否仍成立。

- **没有绑定记录**

  - Change 没有绑定记录
  - 入口核对不阻塞，按既有准备流程继续。

- **实验后改变方案**

  - Apply 中途实验表明原定的无头登录不可行，用户回复“既然当前方法可行，那就使用当前方法”，随后说“可以继续了”
  - Apply 先呈现设计变更摘要（改用的方法、受影响的 Section 与设计决定）并等待确认；确认前不更新记录、不修改 Change 制品、不继续实现。

- **裁定已呈现的读法**

  - Apply 把一个 Review QUESTION 的两种读法交用户，用户选择较窄读法
  - 该裁定已授权修订，Apply 不再另行呈现摘要请求确认，更新记录后按定点修订继续。
