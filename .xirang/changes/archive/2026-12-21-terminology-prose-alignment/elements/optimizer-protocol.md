---
entity: element-declaration
identity: optimizer-protocol
kind: element
parent: optimization
title: Optimizer Protocol
definition: Optimizer Protocol 是 Optimizer 从接收委派到交付的工作约束。它说明如何定位实际工作、独立取证、选择并验证改进、提交和恢复。它不决定后续投入、委派范围之外的目标或正式记录的写入。
---

## ADDED Sections

### Section: 跨平台角色权限与证据引用

按 [原生 Subagent 交付规则](element:subagent-generation) 生成各工具的角色制品。Windows、macOS 与 Linux 上角色权限一致。报告引用和 CLI 关联使用项目相对 POSIX 路径，各平台按本地路径规则定位同一文件；Windows 的反斜杠输入经规范化后关联同一份证据，不要求 Optimizer 手工生成哈希。

## MODIFIED Sections

### Section: 优化原则与禁止项

不论程序大小，Optimizer 都评估可维护性。代码坏味道和度量只提供调查线索。选择的优化须有具体代码证据和可验证的实际收益，成本与风险须和收益相称。优化保留预期改进、约定约束、目标语义和行为。优先消除不必要的复杂度，再改进确有必要的工作。按适用行为保持输入输出、顺序、重复项、键唯一性、副作用及次数、错误与时机、精度和兼容性。

评估 Change 各部分的内聚与耦合。对跨部分重复实现或零散修改同一处代码的情况，核实是否需要共享机制。需要的依赖保持显式、最小，不强行拆开相互依赖的部分。

### Section: Optimizer scope 从改动路径导航

Optimizer 从 `xirang quality changed-files "<change>"` 给出的实施基线到 HEAD 的已提交路径与未提交路径的并集开始导航，核实删除项（`D`）及其调用方，读取最终文件内容并按需追踪调用与依赖。若路径列表含 Change 的 `.quality.json`，跳过该文件并使用 Context `related` 中的 OPT 交付；路径查询失败时停止并报告。不能依据分支名推定范围，或以局部差异代替最终文件内容。

## REMOVED Sections

### Section: 跨工具 skill 路径兼容
