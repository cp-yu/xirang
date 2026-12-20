---
entity: element-declaration
identity: agent-workbench-projection
kind: capability-specification
parent: project-tooling-configuration
title: Agent 工作面投影与同步
definition: Agent 工作面投影与同步是息壤按工具能力交付可用工作指导的能力。它按交付对象区分公共与阶段 skills、内部 Agent 制品和共享 references，并承担跨对象的登记、工具适配、确定性生成、受管同步与一致性验证；具体角色执行和用户语义决策由对应 Agent 承担。
---

## MODIFIED Sections

### Section: Business Logic

工作面 SHALL 从统一登记按工具能力生成各类指导，并在同步中保持内容一致性、用户边界及文件长度约束。

#### 统一登记与交付

setup/update SHALL 使用同一清单和共享生成流程交付 common、六个阶段 skills、适用内部 Agent 制品及 references。阶段 ID 与 skill 名称/目录对应为 propose→xirang-propose、explore→xirang-explore、apply→xirang-apply-change、archive→xirang-archive-change、build→xirang-build、snack→xirang-snack，每个阶段登记一次。common 是公共入口，Reviewer/Optimizer/Experimenter 是内部角色，不形成额外阶段；成员不由 profile 选子集，不生成平行 command 工作面。

完整批次 SHALL 按项目从公共、阶段及适用角色的登记取得所需 references，写入前统一校验名称、来源和工具中立性，一次同步实际内容。无工具只交付公共集合。各工具按显式元数据使用其调用语法与角色格式。工具阶段只处理自身 skills、适用角色和受管清理。产物只落在项目登记位置，不向外部工具主目录发布。各入口应能独立取得依赖，完整工作面不交付孤立的共享指导。单工具独立同步或局部工作流须自行保证其所需引用齐备，不依赖其他工具先安装。每次调用重新核对当前来源和目标，不沿用上次成功状态。

受管新增、覆盖、替换和删除 SHALL 按显式登记名称及受管依据定位，保留用户文件，不按前缀、glob 或名称模式猜所有权。工具能力、安装路径和格式由显式元数据提供；跨平台通过路径 API 定位逻辑等价的文件。

工具特有改写 SHALL 在共享管线按制品类型、适用条件、阶段和优先级确定性执行。支持 skills 的工具直接生成 skills，skill 变换不调用 command adapter；生成入口不独立实现隐式改写。

#### 内容分工与一致性

common SHALL 由公共基础与主 Agent 部分组成：公共基础提供 Philosophy、统一语义依据、identity 基本约束、改进与实施目标的区分、流程裁量边界、加载复用、大输出处理、配置使用核心、context 查询；主 Agent 部分提供阶段选择、当前阶段的行动与反馈边界、用户权限与回合推进（决策分级、授权原则、阶段计划确认、已有工作的复用、修订或重做、委派接续、推进与停止）、写制品前的配置规则入口及配置修改入口。主 Agent 读取完整 common；Reviewer、Optimizer 制品在生成时内联公共基础，不加载 common。用户可从 common 选择阶段，也可直接进入阶段并补齐 common；保留已选阶段，不循环加载。阶段 skills 承担各自入口和推进，内部角色制品承担完整角色定义，references 承担完整专项指导。

内置 references SHALL 唯一交付于项目根 `.xirang/references/<组>/<名>.md`，各工具目录不复制内容。配置 Agent 工具的工作面使 Apply 与适用的 Reviewer 制品按工作条件指向同一项目根的诊断和代码退役 reference；Propose、Apply、Reviewer 与 Optimizer 可从各自的使用处取得统一的期望模型读取指导。受管交付不表示在阶段或角色入口预读。语义写作、默认分解方法、方法编写、实施与证据评价的共享指导（含测试质量和代码设计）、制品写作配置规则、配置修改、实验路由、Decision Recording 和 Quality 指导各有唯一来源。动态数据分别通过 config project、status、quality status 查询；工作面按决策点通过 `config project --read` 取得普通修正复审与优化后复审指导；同一字段的默认文件虽由公共清单交付，不在 common 预读。静态复用不取消模型、Record、配置、Git 或 Quality 的适用状态检查。

同 Agent、同项目、当前仍有效可用的指导可复用，新 Agent、上下文丢失或指导变化时重读，不无条件预加载全部指导。配置修改 reference 为 `.xirang/references/configuration/edit.md`，common 在用户修改请求时引导加载。更新保留项目方法、用户文件及显式 decomposition、correctionReview 与 optimizationReview 值。

同一规范内容的工具投影 SHALL 行为等价，源模板与生成面同步。验证检查工作流登记、目录、导出、入口、公共依赖、读取路由、停止条件、权限和交接；普通散文或标题顺序不替代行为依据。

#### 文件长度

生成的每个 workflow SKILL.md SHALL 不超过 20,000 个字符，每个 reference 不超过 12,500 个字符。字符按 Unicode 码点计数，逐文件计算、覆盖所有已定义工具变体。超限诊断按文件与变体报告实际字符数、限值和超出量，按字符数降序；同文件同长度变体合并，不同长度分别列出。拆分/精简保持协议及可达入口，长度通过不证明行为改善。

公共、阶段和内部角色工作面 SHALL 从 hook 表交付各点的读取指令：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，阶段只读取本阶段的点，Reviewer、Optimizer、Experimenter 制品只读取自身角色点，不把内容复制进工作面或模型。受管生成继续按显式名称登记替换，在 Windows、macOS、Linux 上保持相同语义。

公共入口 SHALL 使使用 CLI 的 Agent 能按需取得同一份命令使用指导。日常操作采用可直接阅读的调用，显式保留决定信息范围的选项；需要程序消费时可选 JSON。安装与更新按相同登记交付。
