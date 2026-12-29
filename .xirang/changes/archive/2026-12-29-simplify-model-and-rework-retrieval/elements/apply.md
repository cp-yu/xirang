---
identity: apply
---

## MODIFIED Sections

### Section: 开始或恢复前核对整个 Change

每次进入 `xirang-apply-change` 时告知用户要实施的 Change。用户已指定或上下文已明确时直接采用，否则运行 `xirang list` 请用户选择。

1. 运行 `xirang status <name>`。形成状态为 `blocked` 或缺少必要制品时，停止并把具体缺口交由 [Propose](element:propose) 处理。否则取得待办的实施目标与修正标识。任务进度只说明任务本身。
2. 按状态给出的路径读完 Change Plan。再针对 Expected Semantic Model，按照 `.xirang/references/model/context.md` 的[读取指导](element:model-reading)取得默认总览和 `xirang model show-diff --change <name> --summary` 的差异摘要。结合设计中受影响及依赖的 Element，按当前工作需要的 identity 取得预期内容，包括没有改变的依赖。不要另读 Semantic Delta 文件或自行合并当前 Contract 与 Semantic Delta。
3. 对照用户确认的设计，核对整个 Change 是否就绪。若仍有可能改变改进目标、范围或既定方案的未决事项，计划与 Expected Semantic Model 互相冲突，或任一方不符合确认的设计，就不能开始实施。状态为 `ready` 本身不证明语义就绪。

current Semantic Model 有无语义内容都按同一路径处理，不为空模型增加前置检查。CLI 报告 Change 无效时，不能依据预览或未经校验的 Semantic Delta 实施。

首次进入、恢复会话或从其他阶段正式返回实施时，都只在整个 Change 就绪后开始已授权且仍适用的工作。
