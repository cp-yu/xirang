---
entity: element-declaration
identity: agent-prompt-guidance
kind: element
parent: references-home
title: 质量协作指导
definition: 质量协作指导是 Apply、Quality 与 Archive 共用的工作协议表达。它独立承载基于证据的角色委派、Review/Opt/Seal 交付、诊断消费及 Git 恢复指引，使主 Agent 和内部角色按各自职责协作；角色完整定义由内部 Agent 制品承担，CLI 记录格式由确定性操作约束。
---

## Specification

### Section: 共享 quality gate 指引片段

质量协作指导 SHALL 从统一协议源交付 Review、Opt 与 Seal 的 schema、委派及持久化边界。通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

Reviewer、Optimizer 的完整角色与判断标准由内部 Agent 制品承担。Apply 进行质量委派时 SHALL 委派独立角色、提供真实依据并等待完整结果，不以内联或主 Agent 自评代替独立委派。工具 API 语法由适配承担；示例与实际 schema 一致。

- 用户不执行 Opt：如实记录未运行理由，仍满足基线、适用后续 Review、验证与 Seal 门禁；默认流程不得以实现者自评省略独立发现。
- 交付仍有未解决问题：协调者处理修正或恢复，不推断已完成。
- 默认交付的 Archive 只确认有效 Quality 记录中 Seal commit 对象存在；其他归档门禁独立。明确 quick 时不伪造证据，放弃时不进入此质量流程。

### Section: Archive 模板未收口恢复路径

普通归档缺少 Seal 或其 commit 不可解析时，Archive SHALL 给出具体诊断并指引主 Agent 返回 Apply，不能代做质量审查或推断中断的 Opt 已完成。显式 quick 或放弃不以缺少 Seal 阻塞，结果不得声称 Quality 通过。

### Section: Quality 模板 CLI 错误恢复指南

提示词 SHALL 根据 CLI code 与诊断修正输入或补齐真实 Review/Opt opinion 与 Seal commit，不伪造意见或删除历史。Reviewer 从实际 checkout 的 HEAD 确定审查 commit；CLI 写入时 commit identity 无效不得猜测另一提交替代已评估状态，应交回重新委派。v4 及更旧 `.quality.json` 与旧质量格式不迁移或重写，文件原样保留并明确报不支持；Seal commit 存在不表示当前 HEAD/工作区与之相同。

### Section: 提供可选失败诊断 reference

系统 SHALL 提供共享的优化失败诊断 reference，供主 Agent 与 Opt 依据 Git history 和实际证据定位问题。局部原因明确时可修正或撤销并验证；合并问题无法定位时可拆分或采用更合适方法；恢复不可靠时停止并交回主 Agent。Reference 不要求 Quality checkpoint、整批 reset/clean 或持久化方向队列，并经显式生成清单管理。

### Section: 从契约出发的行为检查

Apply、Reviewer 与 Optimizer SHALL 从首次实现、首次修正、首次审查和首次优化起使用同一套保证检查标准：

- 以每项契约保证从用户起点出发的可观察结果为准；契约对不同情况要求不同结果时，分别核对各自的区分条件与结果。
- 保证边界（reach）决定一项保证需要覆盖的情况：Contract 与 design 决定写明的覆盖与排除优先；它们未写明的部分，按 `xirang config project --read reach` 输出的保证边界指导选择。stageRules 等附加规则不改变保证边界。design 中只有设计决定是情况来源，实现策略、背景、否决方案与风险说明不是。
- 分析实现实际采用的机制，在保证边界内逐项列出可能使该保证失败的情况。不主动搜索保证边界外的情况，也不逐条写排除理由；顺带注意到的边界外情况至多作为不阻塞的 WARNING 报告。
- 某项保证的情况由实现无法控制、能持续产生新变体的来源生成，而不能落到有限的入口、输入形式、状态与环境上时，其保证边界为开放式，无法被完整处理；这类来源例如外部格式或自然语言特性的组合，或在检查与依赖该检查的动作之间随时可能变化的外部状态。识别信号是每发现或修复一个情况，都会暴露同类更细的变体。开放式保证边界不逐例枚举，而是提出有界读法作为范围问题交用户裁定，裁定前按有界读法判定。入口多、环境多不构成开放式保证边界，仍须逐项列全。
- 措辞存在多种合理读法时，按其明确承诺的读法判定，较宽读法作为范围问题交用户裁定，不自行取最严读法。
- 纳入的每种情况都须有证据与测试质量指导所定义的可信证据。只验证顺利路径、只验证触发本次检查的路径，或以各步骤分别通过代替连续结果，都不满足本标准。

该标准 SHALL 作为 `.xirang/references/implementation/coding.md` 的保证检查部分交付一次，由 Apply、Reviewer 与 Optimizer 制品中的同一行读取触发取得，不内联进各制品：Apply 在实现、修正或送审前保证检查前读取，Reviewer 在输入与 HEAD 检查后、独立审查前读取，Optimizer 在优化前读取；主 Agent 读取后按复用规则复用。该部分只给出保证边界的读取方式、覆盖规则与完成标准，不列举具体领域示例，避免把检查限定在示例类别内。各工作面按预期行为、区分条件和可观察结果判断是否满足契约，不以提示词是否逐字相同判定。

开放式保证边界的判据 SHALL 另作 `.xirang/references/quality/open-ended-reach.md`，由上述保证检查读取引用，并同时供 Propose 读取以约束其写出的保证范围；Apply、Reviewer、Optimizer 与 Propose 使用同一判据，各自只追加本处的处理动作，同一会话中读取一次即可复用。该判据按性质定义，所举来源只是例子，不构成封闭类型清单；判据片段同样不列举具体领域示例。

- **默认配置须连续可用**
  - 新项目生成默认配置，配置检查也单独通过
  - 只有把实际生成的配置作为配置检查的输入并通过，才证明该保证成立；两个孤立成功不满足标准

- **共享同一保证的入口一起核对**
  - 保证为“导出结果使用当前所选模型”，Formal、Candidate 与 Change 页面上的六种导出入口都依赖它
  - 清单列出全部页面与导出入口；只修复 Candidate 页面的 PNG 导出、未核对其他入口，不满足标准

- **未声明的环境不是必查情况**
  - 保证为“partial 独立检出可复现自查依据”，项目上下文只声明 macOS、Linux、Windows 三个平台
  - `core.filemode=false`、`.git/info/attributes` 覆盖与 POSIX 非 UTF-8 文件名不在 Contract、design 决定或声明的支持环境中，不是必查情况；“可复现”是否包含它们若存在多种合理读法，作为范围问题交用户，而不是判为缺陷

- **保证边界外的情况不搜索**
  - 使用默认保证边界，Contract 只写明 Candidate 提升中断后自动恢复
  - 中断后受管目录被人为替换为符号链接不在保证边界内；检查不为此构造反例，顺带注意到时至多报告 WARNING

- **写明的覆盖优先于默认保证边界**
  - Contract 写明脱敏须识别刻意取与响应头相同值的 Cookie
  - 默认保证边界虽不覆盖刻意构造的输入，该情况仍须有可信证据，缺失时为 CRITICAL

- **开放式保证边界**
  - 保证要求从任意损坏的 YAML 中诊断仍可确定的旧引用，或要求静态测试拦住提示词的任意同义改写
  - 覆盖需要组合锚点、别名、合并与标签等 YAML 特性，或组合自然语言的表达方式，无法列完；检查提出有界读法（如“损坏时只报告 `CONFIG_UNREADABLE`”）交用户裁定并据此判定，不逐个枚举组合反例

- **检查与动作之间的外部状态变化**
  - 保证依赖第三方页面在检查之后、依赖该检查的动作之前保持不变，每轮修复一个时点后又发现页面在另一个更细的时点发生变化
  - 该覆盖由外部页面持续产生新变体，属于开放式保证边界；检查提出有界读法交用户裁定并据此判定，不逐轮枚举新的时点反例

- **有限的保证边界照常列全**
  - 保证为合法的 v1 配置升级到 v2、损坏时只报告 `CONFIG_UNREADABLE`，或 `update` 刷新全部 24 种已配置工具的受管工作面
  - 输入形式与入口有限，即使数量多也逐项列出每种情况，不作为开放式保证边界交用户

### Section: 修正审查 reference

系统 SHALL 提供 full-change Review 失败后的修正审查 reference `.xirang/references/quality/correction-review.md`，经显式生成清单管理；Apply 在 full-change Review 失败后、审查修正前读取它，由 Review 委派 reference 指引读取。它规定：续用给出失败意见的 Reviewer（每个失败维度各一）做 incremental Review，续用消息给出 `reviewKind` `incremental`、所处理的 findings 与该 Review 所审的 commit，并要求 Reviewer 重新读取该 commit 到 HEAD 的差异、以已提交的 HEAD 内容判断而不凭记忆，确认每条 finding 已解决、修正代码及同一机制可达的其他代码没有类似问题、修正未破坏受影响行为；合并意见以 `incremental` 记录在实际受审 commit 上，FAIL 时修正后再次续用同一 Reviewer；incremental 通过后由新的 Reviewer 做 full-change Review，不续用此前的 Reviewer，Seal 仍要求最新 full-change Review 通过；该 full-change 失败时重复上述流程。续用说明只出现在委派指导中，不写入 Reviewer 角色制品。

### Section: 可信证据与持久测试取舍

证据与测试质量指导（Evidence and Test Quality Guidance，交付于 `.xirang/references/testing/test-quality.md`）SHALL 是可信证据定义与持久测试取舍的唯一出处；保证检查、Apply、Reviewer 与 Optimizer 引用它，不各自重复描述。它规定：

- 每项“某情况成立”的判断 MUST 有可信证据：实际观察到该情况的可观察结果，且该情况坏掉时证据会显示出来。结果在显然的行为突变下仍不变的检查不是可信证据。缺少可信证据是严重问题。
- 持久测试只是证据的一种形式；一次性检查、最终状态检查与绑定 commit 的真实环境运行同样有效。仅缺持久测试本身不是问题。
- 是否新增持久测试按回归保护价值与维护成本判断，只在其回归保护值得持续维护时新增。
- 不为遵循形式先写失败测试。
- 早先 commit 取得的证据，只在从该 commit 到当前状态的 diff 未触及其覆盖路径时继续有效；沿用时 SHALL 写明这一判断及其依据。

既有的持久测试品质原则、可测试性设计与新增持久测试前的检查保留在同一指导中。

- **提示词措辞改动**
  - Change 修改提示词措辞
  - 以生成工作面的最终状态检查作为证据；不为 TDD 先写一条强文本匹配测试使其失败，再加入对应文本

- **改动触及证据路径时重新取证**
  - 实站验收证据在 412a3bf 取得，随后 30ae285 修改了登录与写入路径
  - diff 触及该证据覆盖的路径，须重新取得证据，不得沿用 412a3bf 的结论

- **改动未触及证据路径时沿用**
  - 自证据取得的 commit 起，diff 只改了某个边界分支，不在登录路径上
  - 旧证据继续有效，沿用时写明“该 diff 只改该边界分支，不在登录路径上”
