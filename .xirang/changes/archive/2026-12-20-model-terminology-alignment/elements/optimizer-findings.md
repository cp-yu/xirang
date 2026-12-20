---
operation: MODIFIED
entity: element-declaration
identity: optimizer-findings
kind: element
parent: quality
title: Optimizer Findings
definition: Optimizer Findings 是每次优化委派向 Agent 交付结果的内容合约。它区分只读机会和实际改进，使收益、行为保持依据、尝试、遗留问题与后续建议可追溯。执行与恢复由 Optimization Execution 负责，正式关联由 CLI 完成。
---

## MODIFIED Sections

### Section: 证据分工与机械关联

每次交付 SHALL 由 Agent 通过 CLI 依原委派导入。交付文件由 Optimizer 对内容负责，起点与结果提交由 CLI 从 Opt Context 和实施检出绑定到正式记录。各项改进与各自提交对应，整体起止提交不由 Optimizer 填写。起止相同不能证明期间未尝试修改。原始测试输出可留在 Exchange，正式记录保留交付原文。

### Section: 保留未完成事项与历史

已尝试而未保留的改进 SHALL 与保留结果分开说明，保留事项、原因、撤销或其他处理结果及验证依据。已有缺陷、授权范围之外的发现和仍不确定的结果须让 Agent 能据以判断。后续 Optimizer 可根据实际实现和新证据重新评价历次尝试。

只读检查未发现值得实施的机会、发现机会但 Agent 决定不实施、尝试后未保留改动是不同结果。保留实际发现及取舍依据，不能用未执行理由替代这些交付。

### Section: Key Examples

以下交付 SHALL 能区分已验证的成果、尝试和 Agent 的决定。

#### 只读发现未被采用

只读检查发现一处重复的格式转换，提供位置、收益、合并成本、风险与验证方法。Agent 因预期收益不足决定不实施。保留原有机会和建议，能说明停止理由，不改写为没有发现或未运行。

#### 尝试后完全撤销

从 C0 尝试缓存后，局部测试发现错误出现的时机改变。撤销未提交的尝试并验证原行为。交付 `changes` 为空，`attempts` 说明原因和撤销结果，`verification` 如实说明失败及恢复后的实际结果。正式记录起止都是 C0，仍是一次改进委派的实际交付。

#### 可共享验证但分项追溯

两个独立改进分别提交 C1、C2，同一组验证覆盖两者。交付逐项列出各自提交、收益与影响，共享验证结果。一个未完成的尝试另列，不混入保留的两项。
