## Goals

- [x] G1: 建立优化起点的可比全量基线
  - Contract: `delivery-validation` / Section "Business Logic"
  - Verify: 优化前的一次性隔离证据能还原实际起点、环境与准备状态、启动至退出的成本、同时内存、争用、结束状态及覆盖范围，区分已合入工作的收益。

- [x] G2: 让全量及定向消费者可靠使用当前源码的构建结果
  - Contract: `delivery-validation` / Section "Business Logic"
  - Contract: `delivery-validation` / Section "Edge Cases and Exception Handling"
  - Contract: `delivery-validation` / Section "Key Acceptance Cases"
  - Verify: 产物缺失、旧输出仍可运行、模板单独变化或类型出错时，首个直接或间接消费者的实际结果可区分当前与旧输入；跨档和单组不依赖执行顺序，无关源码子集不负担额外编译。

- [x] G3: 对齐模型完整性、案例约束和 Agent 自主调查的实际工作面
  - Contract: `semantic-model` / Section "完整表达项目语义"
  - Contract: `element-contract` / Section "完整表达自身抽象层级语义"
  - Contract: `acceptance-case` / Section "规范约束与测试契约"
  - Contract: `authoring-conventions` / Section "Structured Format for Behavioral Contracts"
  - Contract: `skill-generation` / Section "Business Logic"
  - Contract: `task-decomposition` / Section "任务执行失败处理"
  - Verify: 从新装与更新后的实际入口能区分本层承诺、可推导细节和需裁决的差异；未列案情形仍受规则约束。主 Agent 与内联基础一致，模型导航和 Snack 不再规定代码调查工具或步骤，仍区分实现证据和语义事实。

- [x] G4: 让行为和职责变化触发按机制选择证据与维护测试
  - Contract: `references-home` / Section "Business Logic"
  - Contract: `agent-prompt-guidance` / Section "可信证据与持久测试取舍"
  - Contract: `agent-prompt-guidance` / Section "Key Acceptance Cases"
  - Contract: `task-decomposition` / Section "实施目标与验证方向"
  - Contract: `tdd-checkpoints` / Section "测试质量标准验证"
  - Verify: 适用阶段与角色均能到达唯一规则来源。用户指定模型后的一次性行为对照区分能否发现旧版本样本提前失败、回查改动外仍通过的保护、去除冗余同时保留独有入口风险；分别说明实际行动、结果、成本与证据限制。

- [x] G5: 统一扩展发现和配置归属，保持消费者各自的读取与错误政策
  - Contract: `extension-mechanism` / Section "Business Logic"
  - Contract: `extension-mechanism` / Section "Edge Cases and Exception Handling"
  - Contract: `extension-mechanism` / Section "Key Acceptance Cases"
  - Contract: `project-config-loading` / Section "Business Logic"
  - Contract: `config-command` / Section "Business Logic"
  - Contract: `config-command` / Section "Edge Cases and Exception Handling"
  - Contract: `config-command` / Section "Key Acceptance Cases"
  - Verify: 重复引用、反序同名与独立坏输入共存时，冲突定位、合法值、单项及集合检查、聚合与无部分指导分别正确；默认安装可读、知识动态变化、内联次序、混合选择和更新不补装保持成立，预读失败不越过写入门禁。

- [x] G6: 让共享指导只按项目批次处理，独立交付仍自足
  - Contract: `workspace-init-update` / Section "Business Logic"
  - Contract: `workspace-init-update` / Section "Edge Cases and Exception Handling"
  - Contract: `workspace-init` / Section "Business Logic"
  - Contract: `workspace-init` / Section "Edge Cases and Exception Handling"
  - Contract: `workspace-init` / Section "Key Acceptance Cases"
  - Contract: `agent-workbench-projection` / Section "Business Logic"
  - Contract: `agent-workbench-projection` / Section "Edge Cases and Exception Handling"
  - Contract: `agent-workbench-projection` / Section "Key Acceptance Cases"
  - Verify: 同批刷新工具增加不重复共享处理，下一次能反映来源变化；全工具三阶段实际清单、外部空目录、各入口依赖及五类独立安装、局部与无工具结果均完整。嵌套目标、登记冲突和链接受阻时保护原对象，不提前发布或清理。

- [x] G7: 使普通、强制、部分失败及中断恢复的证据能区分真实结果
  - Contract: `workspace-update` / Section "Business Logic"
  - Contract: `workspace-update` / Section "Edge Cases and Exception Handling"
  - Contract: `workspace-update` / Section "Key Acceptance Cases"
  - Contract: `internal-subagent-generation` / Section "Business Logic"
  - Contract: `internal-subagent-generation` / Section "Edge Cases and Exception Handling"
  - Contract: `internal-subagent-generation` / Section "Key Acceptance Cases"
  - Verify: 混合状态下区分实际刷新与未重写，八种编码解码值不变，Codex 与 Pi 各自修复后再次更新收敛。残缺与损坏设置、七类历史登记、未配置工具、权限失败及重跑中的诊断、已删与保留内容相符，静默不能掩盖未完成工作。

- [x] G8: 精简工作区、Record 与首次发布的重复验证，补回被提前拒绝遮蔽的证据
  - Contract: `design-record-operations` / Section "Business Logic"
  - Contract: `candidate-commands` / Section "Edge Cases and Exception Handling"
  - Contract: `semantic-model` / Section "完整四分区持久化"
  - Contract: `semantic-model-build` / Section "原子提升并保留 History"
  - Contract: `status-command` / Section "Business Logic"
  - Contract: `change-archive` / Section "Business Logic"
  - Verify: 未初始化、合法空基准和损坏在各消费入口可区分；来源、版本拒绝、修复漂移、绑定状态和凭据不串用。两种首次发布分别保真且无占位，缺少空分区仍可用，真实重新检出以一次性证据确认。

- [x] G9: 精简委派与 Worktree 交付成本，保留跨检出、并发及恢复证据
  - Contract: `branch-isolation` / Section "Worktree 方法"
  - Contract: `agent-exchange` / Section "Business Logic"
  - Contract: `quality-cli-gate` / Section "Business Logic"
  - Contract: `change-archive` / Section "Key Acceptance Cases"
  - Verify: 真实状态能区分提交与工作区、共同编号竞争、归属冲突、幂等与错误重绑；跟踪及源端忽略的绑定记录均随本次交付，转移前基线、绑定核对、原始根封存、独立提交和合并清理相符，无关内容不动。不把脚本结果计作 Agent 行为证据。

- [x] G10: 分离普通模型准备和真实交付，保住编译、预览与写入的独立拒绝依据
  - Contract: `element-contract` / Section "使用规范 Contract 结构"
  - Contract: `artifact-workflow-commands` / Section "Business Logic"
  - Contract: `validation-commands` / Section "选择、输出与预览"
  - Contract: `change-archive` / Section "Business Logic"
  - Verify: 非法输入能到达预定分支，部分预览、双入口往返拒绝、来源归属、实际路径和 Markdown 保真可分别判定。隐藏单元、占位、暂存及无差量状态不混同，拒绝无错误写入，合法交付后目标和封存字节分别正确。

- [x] G11: 去除输出检查中的无效前置，保留进程、竞争及补偿结果
  - Contract: `cli` / Section "统一结果与诊断通道"
  - Contract: `cli` / Section "保持非交互输出简洁"
  - Contract: `change-archive` / Section "Edge Cases and Exception Handling"
  - Contract: `validation-commands` / Section "选择、输出与预览"
  - Verify: 有效非空批量与空集合、可交互与禁止交互可区分。真实长输出和 YAML 消费无截断或通道泄漏；不同竞争时序的候选和重试符合实际状态，四种事务组合能辨别原错、补偿失败、恢复位置与已成功交付后的告警。

- [x] G12: 保留真实 View 恢复与通用写回，把编辑器适配独立出来
  - Contract: `delivery-validation` / Section "Scope and Non-goals"
  - Contract: `delivery-validation` / Section "Key Acceptance Cases"
  - Contract: `semantic-model` / Section "整体生成 LikeC4 缓存"
  - Contract: `cli` / Section "写回 Neovim 的目标模型微调"
  - Verify: 真实监听不同就绪时序、目录消失、缓存发布失败和恢复仍可区分。无编辑器时实际管道与直接输入能识别损坏字节、合法替换字符、诊断归属及原子保存；显式适配器路径保留真实写回，Windows 的两类选择均未遗漏。

- [x] G13: 提供六组按需选择与两档顺序执行，保持入口和交付说明一致
  - Contract: `delivery-validation` / Section "Scope and Non-goals"
  - Contract: `delivery-validation` / Section "Business Logic"
  - Contract: `delivery-validation` / Section "Edge Cases and Exception Handling"
  - Contract: `delivery-validation` / Section "Key Acceptance Cases"
  - Contract: `delivery-validation` / Section "版本化 Nix 交付面"
  - Contract: `delivery-validation` / Section "跨平台 GitHub 验证"
  - Contract: `delivery-validation` / Section "交付声明跟随可执行配置"
  - Verify: 实际发现、选择和运行范围相符；跨平台路径、重复选择、漏分、多归属、单档与总空、异常退出及人工降档结果可辨。独立开发用途不受损；仓库内版本化声明与现行配置一致，不再要求已退役的身份审计，原有打包和平台覆盖不缩减。

- [x] G14: 确认完整改动集在有效覆盖下取得明确相对提速
  - Contract: `delivery-validation` / Section "Business Logic"
  - Contract: `delivery-validation` / Section "Edge Cases and Exception Handling"
  - Verify: 开发期间覆盖所有受影响组；最终一次全量与优化前隔离基线可比，含准备和调度、两档均通过。以一次性证据说明各项范围变化、实际并发、同时内存、资源竞争、稳定性与净收益；不能排除噪声、漏测或前提差异时不认定达标。

## Required Corrections

- [x] R1: 按精确文件和行位置分档，按位置与名称的实际交集判空，保留合法平台跳过及特殊字符项目路径。
- [x] R2: 原生开发入口在缺少 Neovim 时保留能力跳过，显式适配器验证必须实际通过。
- [x] R3: 冲突身份不交付配置或指导，完整检查仍分别报告各目录可独立判定的知识文件错误。
- [x] R4: 工具漂移检查和发布失败均隔离到该工具，报告已完成的刷新，核实真实发布失败的保护、清理与重跑。
- [x] R5: 按用例或父套件行号筛选时，根套件的各平台执行前提仍有效。
- [x] R6: 完整检查分别判定已解析的 hook 点名和知识文件可读性，交付仍按范围拒绝无效声明。
- [x] R7: 已完成的工具发布在后续清理失败时仍给出生效提示，区分未交付与已发布，核实真实文件系统失败及恢复。
- [x] R8: setup 的工具交付和配置创建同时失败时，完整报告工具、受阻位置及配置错误，保留用户对象和已完成结果。
- [x] R9: 普通更新按文件修复，区分已完成发布与仍有必要文件未就绪。
  - Contract: `workspace-update` / Section "Business Logic"
  - Contract: `workspace-update` / Section "Key Acceptance Cases"
  - Verify: 同工具内已同步文件不可写不妨碍其他修复，必要写入受阻与重跑、强制刷新和清理的实际结果与生效提示一致。
- [x] R10: 受管角色读取时区分非法设置字节、合法替换字符与可恢复的生成正文截断，保护原件和仍需的旧指导。
- [x] R11: setup 和 update 逐项保留工具与配置失败的诊断，提供可用错误码、路径、解析原因、可靠位置和修复方向，不回显无关原文。
- [x] R12: Codex 生成正文换行中途截断时恢复完整内容，仍拒绝损坏的前置设置；配置单错与双错均交付可用的结构化路径。
