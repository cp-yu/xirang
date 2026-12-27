---
entity: element-declaration
identity: apply
---

## MODIFIED Sections

### Section: 开始或恢复前核对整个 Change

每次进入 `xirang-apply-change` 时告知用户要实施的 Change。用户已指定或上下文已明确时直接采用，否则运行 `xirang list` 请用户选择。

1. 运行 `xirang status <name>`。形成状态为 `blocked` 或缺少必要制品时，停止并把具体缺口交由 [Propose](element:propose) 处理。否则取得待办的实施目标与修正标识。任务进度只说明任务本身。
2. 按状态给出的路径读完 Change Plan。再针对 Expected Semantic Model，按照 `.xirang/references/model/context.md` 和 `.xirang/references/model/expected.md` 的[读取指导](element:model-reading)取得默认总览和 `xirang expected <name>` 的改动索引。结合设计中受影响及依赖的 Element，按当前工作需要的 identity 取得预期内容，包括没有改变的依赖。不要另读 Semantic Delta 文件或自行合并当前 Contract 与 Semantic Delta。
3. 对照用户确认的设计，核对整个 Change 是否就绪。若仍有可能改变改进目标、范围或既定方案的未决事项，计划与 Expected Semantic Model 互相冲突，或任一方不符合确认的设计，就不能开始实施。状态为 `ready` 本身不证明语义就绪。

current Semantic Model 有无语义内容都按同一路径处理，不为空模型增加前置检查。CLI 报告 Change 无效时，不能依据预览或未经校验的 Semantic Delta 实施。

首次进入、恢复会话或从其他阶段正式返回实施时，都只在整个 Change 就绪后开始已授权且仍适用的工作。

### Section: 从适用承诺追到实际行为

从首次实现和首次修正起，Agent 负责实现与验证范围。修改实现或调整测试前，对照计划和 Expected Semantic Model 的全部适用承诺，检查当前行为和已有证据。区分各条件和结果，从受影响行为追到承担职责的机制，查明依赖、须保持的既有行为、各自或组合出错的方式，以及能揭示问题的证据。

委派具体实施工作时，Agent 提供明确的任务、所需的背景、约束和已有判断。实现 Subagent 可以按需补查，不必重新建立对整个项目的认识。仍不清楚预期行为时，向 Agent 反馈，不自行猜测。

实施目标或验证方向含糊时，先结合 Change Plan、Expected Semantic Model 和项目证据主动查明要求。需要理解既有承诺或判断哪些行为须保留时，按需查阅 current Semantic Model。按[模型读取](element:model-reading)的指导选择调查方式，仍无法确定的实质问题再请用户裁决。找不到代码或测试时，取得实现证据，把调查结果转成可验证的步骤，不从模型猜测代码路径。

核对现状后、选择方案前，按[取证与诊断](element:evidence-and-diagnosis)分别判断是否需要故障诊断与代码退役指导。实验时按需取得实验指导。诊断本身不要求保存输出或规定是否写文件及其位置。按退役指导处理兼容与用户数据，遇到确需用户决定的缺口时说明影响。
