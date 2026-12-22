---
entity: element-declaration
identity: agent-workbench-projection
kind: capability
parent: project-tooling-configuration
definition: Agent 工作台投影与同步是息壤按所选 Agent 工具的能力生成和维护工作指导的能力。Agent 工作台包括公共与阶段 skill、Subagent 制品和共享 reference。该能力负责统一登记、工具适配、确定性生成、受管同步与一致性验证；具体角色执行和用户意图判断由相应参与者承担。
---

## MODIFIED Sections

### Section: Business Logic

Agent 工作台 SHALL 从统一登记按工具能力生成各类指导，并在同步中保持内容一致性、用户边界及文件长度约束。

#### 统一登记与交付

setup/update SHALL 使用同一清单和共享生成流程交付 common、六个阶段 skills、适用 Subagent 制品及 references。阶段 ID 与 skill 名称/目录对应为 propose→xirang-propose、explore→xirang-explore、apply→xirang-apply-change、archive→xirang-archive-change、build→xirang-build、snack→xirang-snack，每个阶段登记一次。common 是公共入口，Reviewer/Optimizer/Experimenter 是 Subagent，不形成额外阶段；成员不由 profile 选子集，不另生成与其并列的命令入口。

完整批次 SHALL 按项目从公共、阶段及适用角色的登记取得所需 references，写入前统一校验名称、来源和工具中立性，一次同步实际内容。无工具只交付公共集合。各工具按显式元数据使用其调用语法与角色格式。工具阶段只处理自身 skills、适用角色和受管清理。产物只落在项目登记位置，不向外部工具主目录发布。各入口应能独立取得依赖，完整的 Agent 工作台不交付孤立的共享指导。单工具独立同步或局部工作流须自行保证其所需引用齐备，不依赖其他工具先安装。每次调用重新核对当前来源和目标，不沿用上次成功状态。

受管新增、覆盖、替换和删除 SHALL 按显式登记名称及受管依据定位，保留用户文件，不按前缀、glob 或名称模式猜所有权。工具能力、安装路径和格式由显式元数据提供；跨平台通过路径 API 定位逻辑等价的文件。

工具特有改写 SHALL 在共享管线按制品类型、适用条件、阶段和优先级确定性执行。支持 skills 的工具直接生成 skills，skill 变换不调用 command adapter；生成入口不独立实现隐式改写。

#### 唯一来源与一致性

各类指导承载什么知识、由谁取得、何时读取由[工作指导](element:guidance)规定。内置 references SHALL 唯一交付于项目根 `.xirang/references/<组>/<名>.md`，各工具目录不复制内容。受管交付不表示在阶段或角色入口预读。安装与更新按同一登记交付命令使用指导。更新保留项目方法、用户文件及显式 decomposition、correctionReview 与 optimizationReview 值。

同一规范内容的工具投影 SHALL 行为等价，源模板与生成面同步。验证检查工作流登记、目录、导出、入口、公共依赖、读取路由、停止条件、权限和交接；普通散文或标题顺序不替代行为依据。

#### 文件长度

生成的每个 workflow SKILL.md SHALL 不超过 20,000 个字符，每个 reference 不超过 12,500 个字符。字符按 Unicode 码点计数，逐文件计算、覆盖所有已定义工具变体。超限诊断按文件与变体报告实际字符数、限值和超出量，按字符数降序；同文件同长度变体合并，不同长度分别列出。拆分/精简保持协议及可达入口，长度通过不证明行为改善。

公共、阶段和 Subagent 制品 SHALL 从 hook 表交付各点的读取指令：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，阶段只读取本阶段的点，Reviewer、Optimizer、Experimenter 制品只读取自身角色点，不把内容复制进 Agent 工作台或模型。受管生成继续按显式名称登记替换，在 Windows、macOS、Linux 上保持相同语义。
