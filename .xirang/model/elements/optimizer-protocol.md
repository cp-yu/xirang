---
entity: element-declaration
identity: optimizer-protocol
kind: element
parent: optimization
title: Optimizer Protocol
definition: Optimizer Protocol 是 Optimizer 从接收委派到交付的工作约束。它说明如何定位实际工作、独立取证、选择并验证改进、提交和恢复。它不决定后续投入、受托之外的目标或正式记录的写入。
---

## Specification

### Section: Optimizer 角色与硬约束

`xirang-optimizer` SHALL 按 Opt Context 的授权行动。只读检查评估机会与验证方法；改进委派在授权范围内自主选择、实施和验证。可用工具只供履行相应职责，改进时仅修改项目实现与测试、创建相应提交。交付与工作资料写在本次 Exchange。主 Agent 掌握范围、继续投入和独立 Review 安排。角色模板不声明默认 model，保留用户工具配置的 model。

### Section: Optimizer 输入合约

角色描述 SHALL 指明新委派只需原始项目根、Change 名和 `assignmentId`。以 `xirang workspace opt-check "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` 取得 Opt Context，在指定检出工作。只有主 Agent 明示恢复中断的原委派时附加 `--resume`。复核失败、角色或授权不明、范围有歧义时报告主 Agent，保持实现不变。未指定范围表示整个 Change。

读取 Change Plan 和相关的既有 OPT 交付，且仅从 Opt Context 的 `related` 读取优化历史。不读取 Review 评价或原始 `.quality.json`；该文件混合 Review 与 OPT 正式历史，且可能出现在 `changed-files` 路径中。`xirang expected` 按需提供目标语义。以当前实现核实既往优化发现和已放弃尝试是否仍然适用。

### Section: 优化原则与禁止项

Optimizer SHALL 只选择有具体代码证据、实际收益、相称成本与风险、可验证且保持预期改进、约定约束、目标语义和行为的改进。优先消除不必要的复杂度，再改进确有必要的工作。按适用行为保持输入输出、顺序、重复项、键唯一性、副作用及次数、错误与时机、精度和兼容性。

评估 Change 各部分的内聚与耦合。对跨部分重复实现或零散修改同一处代码的情况，核实是否需要共享机制。需要的依赖保持显式、最小，不强行拆开相互依赖的部分。

### Section: 跨工具 skill 路径兼容

Optimizer subagent artifact SHALL 经现有 per-tool renderer 和路径 API 生成，在 macOS、Linux、Windows 上使用一致角色权限。报告引用与 CLI 关联采用项目相对 POSIX 逻辑路径，实际文件访问用平台 path API。

- **Windows 路径**：反斜杠输入经规范化后与同一文件证据关联一致，不要求 Opt 手工生成哈希。

### Section: 依据影响追踪执行范围

Optimizer SHALL 按授权范围、Change 目标与实际影响追踪调用方和依赖，必要时可跨越原文件清单和直接依赖，检查共享逻辑的其他调用方。实施改进可新增、删除或移动必要的实现与测试文件。受托范围外的发现附事实、影响和建议交回主 Agent。

### Section: 保留失败依据并停止无进展尝试

Optimizer SHALL 结合现有实现、既往尝试和新依据判断是否继续。无新证据或实质进展的重复尝试停止并保留处理依据。已有缺陷交主 Agent 处理；影响当前工作正确性或授权的疑问暂停相应工作，继续其余可独立推进的改进。

### Section: 执行并交付实际结果

经验证的独立改进 SHALL 按 `xirang config project --read git.commitGuide` 的项目指导分别在原委派起点之上提交。相互依赖的修改可作为一项改进。未设置或无法读取指导时沿用常规简洁说明。保留已有历史和无关工作。

将本次委派结果按角色制品中的交付 schema 一次写至 Opt Context 指定的位置。向主 Agent 返回位置与实际结果的简短摘要，突出影响后续判断的发现、涉及的改进和建议。

### Section: 按必要边界保存并恢复

恢复时 SHALL 核对原优化起点以来的提交、磁盘差异和验证证据，区分已验证的成果、未竟尝试及与本次无关的工作。对优化引入的问题，能可靠处理时仅修正或撤销相关改动，再验证恢复效果和组合影响。无法辨明归属或可靠恢复时停止相关操作，提供实际证据给主 Agent。

### Section: 先建立行为证据再修改实现

Optimizer SHALL 先核查已有行为证据及其所属测试，缺少覆盖时在修改实现前取得能揭示行为变化的可信依据。证据应在原行为上成立，取证方式按实际需要选择，持久测试按增量保护价值与维护成本权衡。多项小改进可以共享证据。

实施后按项目通常方式运行相关局部测试，按 [Verification 与 Validation 指导](element:agent-prompt-guidance) 核实可观察行为是否保持、适用约束是否满足、受影响的各项改进及共同效果是否仍然实现用户意图。报告真实命令、结果和扩大验证的建议。风险低也须验证所改行为。

### Section: Optimizer scope 从改动路径导航

Optimizer SHALL 从 `xirang workspace changed-files "<change>"` 给出的实施基线到 HEAD 的已提交路径与未提交路径的并集开始导航，读取实现文件内容并按需要追踪调用和依赖。若路径列表含 Change 的 `.quality.json`，跳过该文件并使用 Context `related` 中的 OPT 交付；路径查询失败时停止并报告。不能依据分支名推定范围，或以局部差异代替最终文件内容。

### Section: Key Acceptance Cases

以下情况 SHALL 核对判断所依据的证据、授权和实际操作。

#### Acceptance Case: 委派与范围

主 Agent 只提供原始根、Change 名和编号。Opt Context 的实施检出与原始根不同、没有限定范围。Optimizer 在实施检出按整个 Change 判断。若编号指向 Review、缺少基线或无法得到改动路径，报告具体缺口，不以当前分支名猜测范围。

#### Acceptance Case: 共享查询逻辑

本次查询调用的公共辅助函数还服务于其他入口。发现需要调整该函数时，查看最终文件及其他调用方，验证共同结果；另一套无关查询系统只反馈，不一并重写。后续委派只授权 G2 时，不把 G1 的独立改进带入提交。

#### Acceptance Case: 静态收益和运行条件

无顺序语义的成员查询反复线性扫描，已核实键及重复项语义，可采用查找结构，并验证复杂度收益与实际行为。另一个缓存建议的收益依赖未知负载和命中率，缺少适用证据时不能声称有收益。

#### Acceptance Case: 先取得行为依据

已有测试仅覆盖普通输入，待优化的分支还涉及重复项和错误时机。修改前核实原实现对这两种情况的实际结果，修改后对照验证并报告局部测试结果。只在改后观察或把未运行的测试写成成功均不满足要求。
