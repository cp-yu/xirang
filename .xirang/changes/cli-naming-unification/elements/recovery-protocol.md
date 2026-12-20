---
entity: element-declaration
identity: recovery-protocol
kind: element
parent: apply
title: Recovery Protocol
definition: Recovery Protocol 定义 Apply 遇到非预期失败及同一承诺在修正后再次失守时的恢复纪律：通过能区分原因的证据重新判断修法，在目标不变时自主推进，需裁决意图或范围时交由用户决定。
---

## MODIFIED Sections

### Section: Key Examples

以下场景 SHALL 核对复发时的归因、方案与验证。

#### 导出入口再次失守

此前修正了 Candidate 页面的 PNG 导出，Change 页面的 SVG 仍按 current Semantic Model 导出。先查上次修正遗漏了哪一处取数机制，以及实际受影响的页面。验证修正时复核Change 页面的 SVG、Candidate 页面的 PNG 和其他共用该取数机制的相关情况。

#### 送审前自查发现复发

第二个入口仍然失守，第一次修正的测试仍通过。主 Agent 根据前次实现和自查证据定位漏检原因，检查其他调用方，修正后以原故障及其他使用同一机制的相关情况复核，无需为此先委派一次 Review。

#### 排版依赖连续复发

测试先后因开场措辞、行内代码标记、代码围栏别名和换行失败。证据表明多个提取入口都把 Markdown 排版当成协议。按共同原因处理相关入口，再用上轮反例和未用于设计修正的排版变化复核。

#### 投入与收益明显不相称

损坏 YAML 的旧引用诊断在修正后不断出现别名与合并的新组合，继续逐例适配的成本与诊断收益已明显不相称。主 Agent 给出修改目标为损坏时只报告不可读、换方案、划定更宽的明确边界继续投入三种选择和推荐，不逐例修补。继续投入的有界方案可以是支持 YAML 别名与合并，不支持 `!!set`、`!!omap`。用户选择仅报告 `CONFIG_UNREADABLE` 后由 Propose 更新目标，按该边界继续。
