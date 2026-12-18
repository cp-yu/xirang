---
entity: element-declaration
identity: acceptance-case
kind: element
parent: section
title: Acceptance Case
definition: Acceptance Case 是 Contract 中以具体条件、动作与预期结果确定承诺的验收场景。它与一般规则共同界定合格行为，是验收与验证的规范依据，不是测试代码或独立的差量对象。
---

## Specification

### Section: 仅在关键验收案例大点内使用

有具体验收场景时，作者 SHALL 在 `Key Acceptance Cases` 中以 `#### Acceptance Case: <名称>` 组织，写明相关条件、输入、动作及可观察结果；无案例时省略此区。

### Section: 从属于 Section 差量

Acceptance Case SHALL NOT 作为独立 Semantic Delta Entry；其变化 SHALL 作为宿主 Section 的完整目标内容变化表达。

- 目标状态为现有验收大点增加案例时，Delta 使用 MODIFIED Section 携带该 Section 的全部目标内容。

### Section: 规范约束与测试契约

实现 SHALL 满足整个适用 Contract。案例可提供测试情境和预期，不决定测试数量；未列举的情形仍按适用承诺判断。验证用来观察承诺是否兑现，不得从现有实现反推预期。

### Section: Key Acceptance Cases

评估候选验收场景时 SHALL 分别核对与确认意图及其他规则的一致性和信息增量。

#### Acceptance Case: 候选案例与机制冲突

Business Logic 写的是计算器，案例却描述「输入一段文字后输出下一个文字」（LLM 功能）：所述功能与已确认范围冲突，不能编入。

#### Acceptance Case: 显然规则的实例化

计算器的案例写「必须 1+100=101」：只是显然规则的实例化，没有信息增量，不写。

#### Acceptance Case: 边界与例外共同决定结果

离取货还有 55 分钟，但已经开始备货。若普通时间规则允许取消，而异常规则规定备货后不得取消，则请求应被拒绝，预约状态保持不变。这个验收案例有依据，不要求把备货规则再抄到 Business Logic。若 Contract 尚未决定备货后的结果，须先澄清意图，再以规则或案例确定结果。

#### Acceptance Case: 每天的边界

已确认按自然日领取，通则仅写“每位用户每天最多领取一次奖励”。用户在 23:59 领取，次日 00:01 再领成功。该结果排除滚动 24 小时的读法，保留案例即可。

### Section: 案例的规范信息

作者 SHALL 保留已确认的适用情形及其具体数值、时序与例外，按信息增量选取其他场景。具体结果可依据用户意图澄清一般规则的歧义或钉住边界，不要求其已由其余规则唯一确定。结果不得违背已确定的规则或凭空引入无关要求。
