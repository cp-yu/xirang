## Context

已确认设计记录：`prompt-verification-and-review-convergence.md`（已绑定本 Change）。

`slim-common-and-expected-projection` 的 15 轮 Review 中，31 条 CRITICAL 的来源为：提示词测试被改写试探 10 条、要求真实模型输出作证据 3 条、目标模型措辞矛盾 4 条、YAML 标签等现实中不会出现的输入 4 条（其中 3 条是修复时改共享解析器引入的回归）、真实缺陷 10 条（多数在首轮）。证据见归档 Change 的 `.quality.json`。

此前 `key-path-and-decision-tiers` 引入“先增量复审再新 full-change”，`guarantee-reach-and-review-efficiency` 引入保证边界并删除收敛检查；本次 Review 发生在两者之后，主要原因已不同。主 Agent 读到的 Reviewer 描述只有 Apply skill 的一句，于是在委派中补写“同机制其他入口一并检查”等指示，并转发本项目“提示词测试须经改写试探”的规则。

## Goals / Non-Goals

**Goals:**
- Philosophy 明确根本出发点，并声明流程指导是可有据偏离的默认值。
- 提示词的含义与措辞改由一次性评估验证；证据与测试指导去掉 TDD 的默认仪式。
- 保证边界的判断须写出现实来源。
- 主 Agent 不再在委派中补写审查或优化指示；委派字段由子代理制品自身声明。
- 用户裁决只在必要时提出，且按固定结构说明。
- early partial Review 去掉多余的快照比对。

**Non-Goals:**
- 不集中清理仓库已有的提示词措辞断言；只删除本 Change 改到的提示词所对应的断言，其余由新的 stageRule 在后续 Change 中顺手处理。
- 不改变“修正复审后由新 Reviewer 做 full-change”的流程；后续 full-change 仍能找到真实缺陷。
- 不重命名带 TDD 字样的 Section 或 Element（如 `验收案例作为 TDD 依据`、`tdd-checkpoints`），只修改承载 TDD 语义的正文。
- 不处理 submodule 的 partial Review 检出；Reviewer 读不到内容时会报告，由主 Agent 补上。
- 不删除 CLI 遥测，不处理嵌套仓库（roadmap 另有 TODO）。

## Decisions

### D1 Philosophy 改为五条

逐条确认的英文措辞见设计记录 `philosophy-item-1`～`philosophy-item-5` 与 `guidance-defaults-principle`。原第 2 条（四分区存储）删除：存储位置由 `model/context.md`、Delta 分区由 `artifacts/semantic-delta.md` 承载。Semantic foundation 中“实现是证据而非权威”与第 4 条重复，删除。第 5 条只列不可偏离项，不逐条在其他规则后追加“除非有理由”。

备选：在各条规则后分别写“可有据偏离”——重复且会与第 5 条漂移，未采用。

### D2 提示词验证规则只写入本项目配置

提示词的含义与措辞由主 Agent 与 Reviewer 读生成后的工作面一次性评估，持久测试只覆盖生成器的确定性行为。这是本仓库特有的问题，所以写入 `.xirang/config.yaml`：替换 `stageRules.apply` 第二条，新增 `stageRules.reviewer`。内置 `test-quality.md` 只删除以提示词为例的分句。措辞见 `project-stage-rules-wording`。

备选：写入内置指导——其他使用息壤的项目未必有此问题，未采用。

### D3 证据与测试指导取 TDD 精华

保留：先定判据再实现、证据必须能失败、持久测试三原则与维护规则。删除：先写失败测试作为默认仪式、持久测试作为默认证据形式、旧证据复用规则（`test-quality.md` 与 `reviewer.md` 两处）。修缺陷前复现失败、行为保持修改前取得当前行为证据已分别在 `debugging/diagnosis.md` 与 `agents/optimizer.md` 中，不重复。`apply/implementation.md` 删除 RED 残留四处（见 `implementation-red-residue`）。“作为 TDD 的规范依据”改为“作为验收与验证的规范依据”，指导中的 `model/business-specification.md` 与 `AGENTS.md` 同步。

已选择持久测试后，以能发现缺陷的最低成本为准，同样可靠则选更快的；慢不是重写门禁。例如只有真实安装才能发现的跨平台回归，保护收益值得时保留。

### D4 保证边界写出现实来源

`implementation/coding.md` Guarantee check 末句合并为：主要用法之外的情况，只有能写出现实中产生它的用户操作或受支持环境才算在边界内；不主动搜索其他情况，顺带发现的至多报 WARNING。该文件由主 Agent、Reviewer、Optimizer 共同读取，主 Agent 核对 finding 时用同一标准。边界外的重大问题按 Philosophy 第 5 条写明理由仍可阻断，不另加文字。

### D5 子代理委派由制品 description 声明字段

- `guidance/skills/apply-change.md` 的 “Quality Coordinator” 一节改为 “Review and Opt subagents”：两者是携带完整息壤协议的 Xirang 子代理，主 Agent 只按其 description 所列字段委派。删除原职责概括、CLI 说明与“等待完整子代理响应”一句。
- Reviewer description 列出：`changeName`、所审 checkout 的绝对 `projectRoot`、`reviewKind`、可选质量维度、incremental 审查对象（含失败 findings 及其所在 commit）、限定范围的用户裁决、Reviewer 无法复现的证据（路径与 commit）。
- Optimizer description 列出：`changeName`、绝对 `projectRoot`、通过的 full-change Review commit、Opt 基线 commit、mode、授权范围与约束。`changeDir` 改由 Optimizer 从 `projectRoot` 推导：worktree 隔离在实现前会把 Change 目录转移并提交到 worktree，Reviewer 自 `330b42129` 起已如此推导。
- `quality/review.md` 删除字段清单、各项“不要发送”与 Pi 后台运行说明（工具相关内容不放在所有工具都读取的上下文中）；`quality/optimization.md` 删除整段委派说明；`quality/correction-review.md` 第 1 步只说明按 description 字段续用，Reviewer 被续用时的检查要求移入 `agents/reviewer.md`。

备选：给主 Agent 列出子代理会做什么——会与子代理协议漂移，用户否决；只靠固定格式写在 reference 中——调用时看不到，用户否决。

**等待规则的承载**：删除“Wait for complete child responses. A slow child has not failed.”后，`quality-orchestration` 的等待要求改由 common 承担：等待会唤醒本会话的子代理时结束回合，终止受托子代理须用户同意；`review.md` 仍要求收齐各维度有效意见才记录。“慢不等于失败”这句没有逐字保留在其他位置，按用户判断属于模型已有认知。

Pi Reviewer 的调用方式由主 Agent 按当前工具选择，Pi 专属制品也不指导其后台运行；Pi Optimizer 不变。common 按角色输入传递约束，不向 Reviewer 额外转发可自行读取的项目背景。一次等待读取超时不代表任务失败；不设默认等待预算，不因时间经过询问，用户明确约定的提醒照办。提醒、确认终止与收齐本轮意见是三个不同条件。

### D6 用户裁决的判定与提问结构

common 第 1 类改为：改变用户已确认的意图（Semantic Model、Record 或本次对话中），或第 2、3 类都定不了。提问先以用户熟悉的说法说明涉及什么、为何出现、当前状态（有助时举例）、选项与推荐，再只问一个问题。删除“直接推进或不要提问的请求不提供此类决定”一句及对应验收案例。`agent`、`propose` 的同义表述随之对齐。

### D7 early partial Review 四步流程

`partial-review.md` 第一段（发起条件）不变，其后改为四步：自查并提交 Quality 更新使检出干净 → `git worktree add --detach` → 委派 incremental → 记录（full-change 已派发则不记）、下次提交带上、删除检出。正式模型只要求这些内容，无需修改。

### D8 委派字段的工具可见性

Claude Code、OpenCode、Pi 会把子代理 description 展示给主 Agent；Codex 的 toml 子代理是否同样展示，在 Apply 中实测确认。若不展示，停下与用户讨论承载位置，不自行改回 reference 字段清单。

### 关键路径保证与验证

| 关键路径保证 | 验证方式 |
|---|---|
| Philosophy 五条进入主 Agent 的 common 与 Reviewer、Optimizer 内联的公共基础 | 生成测试检查片段拼装；措辞由主 Agent 与 Reviewer 一次性评估 |
| 委派字段出现在四个支持子代理的工具生成的 Reviewer、Optimizer 制品 description 中，Apply skill 指向它，review/optimization reference 不再列字段 | 生成测试检查各工具制品；Codex 可见性一次性实测；一次 `llmgw/gpt-6.2-sol` 改前改后成对实验，观察主 Agent 实际发给 Reviewer 的委派是否只含 description 字段 |
| 提示词验证规则与证据指导生效（stageRules 两条、`test-quality.md`、`implementation.md`） | 一次性检查配置查询输出与生成工作面 |
| 保证检查写出现实来源 | 一次性评估 `coding.md` 生成内容 |
| 用户裁决的判定与提问结构 | 一次性评估 common 生成内容 |
| partial Review 四步流程 | 一次性评估；生成测试确认已删除的代码块与相关测试辅助不再存在 |

### Test Maintenance

- 删除执行 `partial-input-snapshot`、`partial-review-dispatch` 代码块的测试及辅助（`test/core/templates/apply-change.test.ts` 相关部分、`test/helpers/partial-review-inputs.ts`），对应协议已删除。
- 按新 stageRule，删除本 Change 改到的提示词所对应的措辞断言；保留并按需更新生成文件、片段拼装、reference 可达性、命令渲染与协议字面量的测试。

### One-time Verification

- 刷新生成工作面后，主 Agent 与 Reviewer 逐处评估改动提示词的合理性与 Contract 一致性。
- `xirang config project --select stageRules.reviewer` 返回新规则。
- Codex 子代理 description 是否对主 Agent 可见。

## Risks / Trade-offs

- [第 5 条被滥用，模型借“有理由”放宽要求] → 偏离须写明理由，对用户与 Reviewer 可见；关键路径保证的可信证据不可偏离。
- [Codex 主 Agent 看不到 description，委派缺字段] → D8 实测；不可见时停下讨论承载位置。跨机制保证：“主 Agent 只按字段委派”同时依赖 Apply skill 的指向句、子代理 description 生成与工具展示 description 三者，任一缺失都会让主 Agent 回到自行编写委派。
- [删除“不要提问不能代替决定”后，用户事先说“不要问我”时 Agent 可能自行决定] → 第 1 类事项仍须用户裁决；Propose 中“直接要求 Propose、不追问不提供缺失决策”保留。如需在 common 恢复，单独确认。
- [提示词不再有措辞测试，后续改动可能悄悄改坏] → 每个 Change 由主 Agent 与 Reviewer 一次性评估；确定性生成测试仍拦截选错文件、漏片段、断链。
- [改动面广，涉及 common、两个子代理与多份 reference] → 生成后按入口分别检查 reference 可达性。
