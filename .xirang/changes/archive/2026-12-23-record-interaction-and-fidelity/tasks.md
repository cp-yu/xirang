## Goals

- [x] G1: 让 Record 的帮助、诊断和命令示例足以区分记录文件名与输入，并能据错误原因纠正调用
  - Proposal: 让调用者看懂 Record 命令的输入要求
  - Design: 区分记录文件名与提交内容
  - Design: 实施顺序与审查
  - Contract: `decision-record-operations` / Section "输入要求与诊断"
  - Contract: `decision-record-operations` / Section "Key Examples"
  - Verify: 按「Record 命令可正确调用并从错误恢复」和「组合效果与证据」比较实际调用与重试，核对各命令帮助、两种输出的诊断和第 6 处示例，确认合法输入、跨平台隔离和失败写入保护不变。完成并提交后按设计发起提前局部审查。

- [x] G2: 让确认原文通过计划引用传递到实施及独立审查，并保护用户选定的整体表达
  - Proposal: 让已确认的内容从记录到交付保持一致
  - Design: 从确认原文到实际交付
  - Design: 已确认的工作指导
  - Design: 实施顺序与审查
  - Contract: `agent` / Section "不替代用户授权"
  - Contract: `decision-record-mechanism` / Section "条目写入标准"
  - Contract: `decision-record` / Section "仅作为形成来源与历史记录"
  - Contract: `decision-record` / Section "形成依据、计划引用与历史记录"
  - Contract: `change-plan` / Section "本次演进的约束"
  - Contract: `propose` / Section "使用决策依据"
  - Contract: `guidance` / Section "公共基础的内容"
  - Contract: `guidance` / Section "按需取得"
  - Verify: 按「确认范围可追溯且落实不走样」与「组合效果与证据」核对确认稿、各角色实际取得的依据和最终交付，验证失效引用的处置、必要适配与跨位置扩写的授权边界。确认公共基础不再重复模型读取提醒，项目配置不再放宽修改权限，专项读取仍可达；核实提前局部审查后的变化对证据的影响。

## Required Corrections

- [x] R1: 让改名目标冲突的诊断指向新名，按 CLI 约定说明失败条件并引用字面值
  - Design: 区分记录文件名与提交内容
  - Contract: `decision-record-operations` / Section "输入要求与诊断"
  - Verify: 核对文本与 JSON 的改名冲突定位和两份记录的原始字节，复核帮助及诊断，重跑受影响的创建和纠错对照。
- [x] R2: 准确区分修复摘要不匹配与写入前原件变化，核对修复和绑定输入的诊断
  - Design: 区分记录文件名与提交内容
  - Verify: 对照摘要传错及原件变化，核实错误码、定位、文本与 JSON、恢复路径及失败时的字节保护。
- [x] R3: 验证两条可读的已采纳决定相互冲突时的交接行为
  - Design: 从确认原文到实际交付
  - Verify: 观察实际取得的依据、依赖写入、是否暂停并转交调和及请求裁决。
