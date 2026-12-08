## Why

`slim-common-and-expected-projection` 的 Review 用了 15 轮、31 条 CRITICAL，其中 13 条来自对提示词测试的改写试探和对真实模型措辞的证据要求，另有 4 条来自现实中不会出现的输入。主 Agent 不了解 Reviewer 与 Optimizer 自己会做什么，于是在委派里补写审查指示，进一步放大了 Review 范围；向用户提问也没有固定结构，用户常需反复追问。框架积累的规则偏重，忽略了模型自身的判断能力。

## What Changes

- Philosophy 改为五条：补入根本出发点（用户注意力效率与产品一致性），删除存储细节，改写 Change 与 Plan 的关系，并新增“流程指导是默认值，有可陈述的理由即可偏离”及其不可偏离项。
- 证据与测试质量指导去掉 TDD 的默认仪式：默认一次性验证，只在回归保护值得维护时写持久测试；删除先写失败测试、旧证据复用规则与提示词示例；Apply 实施指导删除 RED 残留；“作为 TDD 的规范依据”改为“作为验收与验证的规范依据”。
- 保证检查要求：主要用法之外的情况，须写出现实中产生它的用户操作或受支持环境才算在保证边界内。
- 主 Agent 只把 Reviewer、Optimizer 视为携带完整息壤协议的 Xirang 子代理；委派字段写入两者制品的 description，主 Agent 只按这些字段委派。删除 Review 与 Opt reference 中的字段清单和“不要发送”禁止项；Optimizer 自行推导 `changeDir`；修正复审的检查要求移入 Reviewer 协议。
- common 的用户裁决改为：只在改变用户已确认的意图或推导与查证都定不了时提问，先按固定结构说明再只问一个问题。
- early partial Review 删除快照比对，改为四步流程。
- 本项目 `stageRules`：提示词的含义与措辞改由主 Agent 与 Reviewer 一次性评估，不写持久测试；改动涉及的旧措辞断言顺手删除；新增 `reviewer` 规则。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `skill-generation`: Philosophy 内容、common 用户裁决、Apply 的子代理委派一节及相关验收案例。
- `agent`: 用户裁决的判定条件与提问结构。
- `propose`: 成文中用户裁决的判定条件与 common 对齐。
- `internal-subagent-generation`: Pi Reviewer 的运行模式由主 Agent 选择，保留 Pi Optimizer 调用指导。
- `tdd-checkpoints`: 保持持久测试质量原则，速度不构成运行前硬门禁。
- `agent-prompt-guidance`: 保证边界须写出现实来源；可信证据与持久测试取舍改为默认一次性验证，删除先写失败测试、旧证据复用与提示词措辞案例。
- `references-home`: `testing/test-quality.md` 的承载内容；预期红灯表述去掉 TDD。
- `reviewer-protocol`: 委派字段由制品 description 声明；修正复审要求写入 Reviewer 协议；删除旧证据复用核对。
- `optimizer-protocol`: 委派字段由制品 description 声明，`changeDir` 由 Optimizer 推导。
- `quality-orchestration`: 主 Agent 对子代理的认知与只按 description 字段委派；等待规则的承载位置；修正复审续用消息内容。
- `apply-quality-integration`: 基线审查委派内容；删除旧证据复用与 Pi 后台运行说明。
- `apply`: 删除旧证据复用。
- `review`: 删除旧证据复用核对。
- `apply-workflow`: 改前检查不再以确认目标未满足为目的，删除先写失败测试与假 RED 表述。
- `recovery-protocol`: 非预期失败的判定不再引用 TDD 红灯。
- `acceptance-case`: 业务规格验收案例作为验收与验证的规范依据。
- `section`: 同上。
- `business-specification-standard`: 验收案例由验证证据追溯，不再写 TDD 测试。

### Architecture Source

#### Added Elements

None

#### Modified Elements

None

#### Removed Elements

None

#### Architecture Relations

None

## Impact

- 指导源：`guidance/fragments.md`、`guidance/skills/common.md`、`guidance/skills/apply-change.md`、`guidance/agents/reviewer.md`、`guidance/agents/optimizer.md`、`guidance/references/testing/test-quality.md`、`guidance/references/implementation/coding.md`、`guidance/references/apply/implementation.md`、`guidance/references/apply/partial-review.md`、`guidance/references/quality/{review,optimization,correction-review}.md`、`guidance/references/model/business-specification.md`，以及刷新后的生成工作面。
- 项目配置：`.xirang/config.yaml` 的 `stageRules.apply` 与新增 `stageRules.reviewer`。
- 项目定义：`AGENTS.md` 中“作为 TDD 的规范依据”的表述。
- 测试：生成器的确定性测试（子代理 description、片段拼装、reference 可达性）随改动更新；涉及的提示词措辞断言删除。
