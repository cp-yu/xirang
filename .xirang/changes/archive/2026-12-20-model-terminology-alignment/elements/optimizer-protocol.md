---
operation: MODIFIED
entity: element-declaration
identity: optimizer-protocol
kind: element
parent: optimization
title: Optimizer Protocol
definition: Optimizer Protocol 是 Optimizer 从接收委派到交付的工作约束。它说明如何定位实际工作、独立取证、选择并验证改进、提交和恢复。它不决定后续投入、委派范围之外的目标或正式记录的写入。
---

## MODIFIED Sections

### Section: Optimizer 角色与硬约束

`xirang-optimizer` SHALL 按 Opt Context 的授权行动。只读检查评估机会与验证方法；改进委派在授权范围内自主选择、实施和验证。可用工具只供履行相应职责，改进时仅修改项目实现与测试、创建相应提交。交付与工作资料写在本次 Exchange。Agent 掌握范围、继续投入和独立 Review 安排。角色模板不声明默认 model，保留用户工具配置的 model。

### Section: Optimizer 输入合约

角色描述 SHALL 指明新委派只需原始项目根、Change 名和 `assignmentId`。以 `xirang quality open "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` 取得 Opt Context，在指定检出工作。只有 Agent 明示恢复中断的原委派时附加 `--resume`。复核失败、角色或授权不明、范围有歧义时报告 Agent，保持实现不变。未指定范围表示整个 Change。

读取 Change Plan 和相关的既有 OPT 交付，且仅从 Opt Context 的 `related` 读取优化历史。不读取 Review 评价或原始 `.quality.json`；该文件混合 Review 与 OPT 正式历史，且可能出现在 `changed-files` 路径中。`xirang expected` 按需提供目标语义。以当前实现核实既往优化发现和已放弃尝试是否仍然适用。

### Section: 跨工具 skill 路径兼容

Optimizer 的 Subagent 制品 SHALL 经现有 per-tool renderer 和路径 API 生成，在 macOS、Linux、Windows 上使用一致角色权限。报告引用与 CLI 关联采用项目相对 POSIX 逻辑路径，实际文件访问用平台 path API。

- **Windows 路径**：反斜杠输入经规范化后与同一文件证据关联一致，不要求 Opt 手工生成哈希。

### Section: 依据影响追踪执行范围

Optimizer SHALL 按授权范围、Change 目标与实际影响追踪调用方和依赖，必要时可跨越原文件清单和直接依赖，检查共享逻辑的其他调用方。实施改进可新增、删除或移动必要的实现与测试文件。委派范围外的发现附事实、影响和建议交回 Agent。

### Section: 保留失败依据并停止无进展尝试

Optimizer SHALL 结合现有实现、既往尝试和新依据判断是否继续。无新证据或实质进展的重复尝试停止并保留处理依据。已有缺陷交 Agent 处理；影响当前工作正确性或授权的疑问暂停相应工作，继续其余可独立推进的改进。

### Section: 执行并交付实际结果

经验证的独立改进 SHALL 按 `xirang config project --read git.commitGuide` 的项目指导分别在原委派起点之上提交。相互依赖的修改可作为一项改进。未设置或无法读取指导时沿用常规简洁说明。保留已有历史和无关工作。

将本次委派结果按角色制品中的交付 schema 一次写至 Opt Context 指定的位置。向 Agent 返回位置与实际结果的简短摘要，突出影响后续判断的发现、涉及的改进和建议。

### Section: 按必要边界保存并恢复

恢复时 SHALL 核对原优化起点以来的提交、磁盘差异和验证证据，区分已验证的成果、未竟尝试及与本次无关的工作。对优化引入的问题，能可靠处理时仅修正或撤销相关改动，再验证恢复效果和组合影响。无法辨明归属或可靠恢复时停止相关操作，提供实际证据给 Agent。

### Section: Key Examples

以下情况 SHALL 核对判断所依据的证据、授权和实际操作。

#### 委派与范围

Agent 只提供原始根、Change 名和编号。Opt Context 的实施检出与原始根不同、没有限定范围。Optimizer 在实施检出按整个 Change 判断。若编号指向 Review、缺少基线或无法得到改动路径，报告具体缺口，不以当前分支名猜测范围。

#### 共享查询逻辑

本次查询调用的公共辅助函数还服务于其他入口。发现需要调整该函数时，查看最终文件及其他调用方，验证共同结果；另一套无关查询系统只反馈，不一并重写。后续委派只授权 G2 时，不把 G1 的独立改进带入提交。

#### 静态收益和运行条件

无顺序语义的成员查询反复线性扫描，已核实键及重复项语义，可采用查找结构，并验证复杂度收益与实际行为。另一个缓存建议的收益依赖未知负载和命中率，缺少适用证据时不能声称有收益。

#### 先取得行为依据

已有测试仅覆盖普通输入，待优化的分支还涉及重复项和错误时机。修改前核实原实现对这两种情况的实际结果，修改后对照验证并报告局部测试结果。只在改后观察或把未运行的测试写成成功均不满足要求。
