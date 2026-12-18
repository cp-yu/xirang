---
entity: element-declaration
identity: post-propose-validation
kind: element
parent: propose-workflow
title: Post-propose Validation
definition: |-
  Post-propose Validation 在 Propose 交接前核对设计依据、目标语义和计划的一致性，按修订影响确定复核范围。普通修订校验完整目标及任务，新建或复杂修订还审阅完整生效差异。报错阻塞就绪，警告按影响披露。
---

## MODIFIED Sections

### Section: 计划一致性复核

Propose SHALL 从确认意图核对实际 Change Plan 和 Expected Semantic Model，检查遗漏、矛盾与无意增加的约束。新建与复杂修订对照完整最新 Decision Records、确认的 Design Summary 和后续裁决检查整个 Change；普通修订按实际影响复核。核对相关层级及未改动的承诺原文，不能以文件间相符代替忠实性。

检查方案能否实现每项改进、验证能否揭露单项或组合失败，以及是否遗漏工作，包括声明 `## Goals: none` 时。按 [任务依据](element:tasks-document) 核对未跳过目标实际交付的引用与验证方向，单独复核跳过决定及剩余证据。识别需落实的 Section 或被移除宿主的覆盖缺口；实质遗漏补齐并复核，纯模型调整引起的警告在审阅中列名说明理由。历史引用只供追溯。

能按来源确定的错误直接修订，实质取舍呈现影响并逐项请用户裁决。校验错误或计划检查失败阻塞就绪；无误继续，无须逐件批准。Apply 核实就绪，不重复形成过程。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、处置与结果判定。
#### Acceptance Case: 跳过与真实遗漏并存
G1 取消导出，保留历史引用；S2 仍需实现且仅 G1 引用。按取消范围修订目标，为 S2 补齐实际负责的目标及引用，不能以跳过代替交付。若另有无需实施的 S3，审阅时列名说明理由。
#### Acceptance Case: 只跳过部分验证
用户只跳过一项验证，原业务承诺仍然有效。核对剩余依据，不能把跳过当成取消业务要求；对是否仍须交付存在实质歧义时请用户裁决。

#### Acceptance Case: 遗漏与矛盾

重试上限已从 3 次裁决为 2 次，记录和 Delta 均为 2 次，提案仍要求 3 次，修订提案；若只在历史背景中准确提及 3 次则无冲突。即使 Goals 声明为 none，仍需独立落实的验证目标被漏掉也阻塞就绪。
