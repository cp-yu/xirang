## Context

`5a2946aab` 将警告与请求数据分流、移除空操作回执，目的是降低日常阅读成本并保护业务结果。这仍适用于直接阅读，但程序必须根据命令猜测空 stdout 是否正常、stderr 含几个对象，以及失败时能否取得预览。`src/cli/index.ts` 统一注册选项，输出却分散在 Commander、`src/utils/output.ts`、各命令和底层加载器，部分路径直接退出。验证入口也把旧 Requirement 的长度阈值用于 Section：本仓库一次成功批量校验产生 216 条仅因长度的 INFO。该数字是观察值，不是验收阈值。

## Goals / Non-Goals

**Goals:** 程序只解析一次就能判断调用结果、使用可用数据并取得诊断；直接阅读不为协议付出额外成本。让 Agent 区分确定性错误、待判断的警告和需要用户裁决的事项。同步消费方，保留实际授权和数据保护。

**Non-Goals:** 不改变 `view` 的长驻服务协议，不引入通用事件流、`partial` 标记、跳过豁免、配置自动迁移或新的长度阈值。不做 Agent 行为评测、文本断言或测试基础设施改造，不调整安装发布路线或委派协议。此前对本仓库 `configVersion: 3` 的单次清理不是产品自动处理策略。

## Decisions

### 单次调用只有一个结果出口

沿用 TypeScript、Node.js 和 Commander.js。以一次 `runCli` 为作用域，在参数解析前识别调用的输出模式；复用命令树的选项定义，包含 `arch outline` 和 `arch snapshot` 的 JSON 格式写法，不把位置参数、选项值、`--` 后的普通数据误认为开关。参数冲突或命令尚未分派时也能交付失败。通过 Commander 的输出和退出接口处理帮助及解析失败，不让其先写一段文本或提前终止进程。

业务层确定结果、业务错误与退出码，命令保留默认呈现。公共出口接收有类型的数据、诊断和最终退出码，完成时从退出码推导 `success`，JSON 只序列化一次。区分没有结果与有效的空值、空数组、空映射、0 或 false。底层加载、异步校验和清理只向所属调用报告，不跨调用持有可变缓冲。等待本次操作及必要清理完成再写结果，以退出状态结束而非在输出排空前强制退出。拒绝让各命令自行封装，也不替换全局 console、不解析已打印的文本。默认模式仍可及时呈现需要人处理的信息。`view` 在进入一次性汇总前分流，保留服务就绪时的真实 URL 及后续诊断。补全脚本调用的 `__complete` 默认机器协议保持原样。

覆盖已支持的入口、格式、终端和重定向，含可捕获的读取、写入、解析和子操作失败。只对可写的输出流及进程仍能正常交付的情形保证完整回执；断管、外部强杀或运行时崩溃不承诺补发。收不到回执不能推断写入未发生。未识别的外部错误保留可确认的操作、来源与安全的排查方向，不按任意第三方文案穷举分类。

### 输入、授权及结果的可信范围

在选择器、确认、编辑器和写入之前统一检查交互能力。阻止人为等待不等于关掉 stdin：Record、委派和 Neovim 写回按原有入口接收文件或管道。`config edit --json` 在创建配置和启动编辑器前拒绝；确认参数只接受调用方显式传入，不把 JSON 等同于 `--yes`、`--force` 或同意迁移。配置项目的错误处理建议与普通制品格式修复分开，避免泛化修复提示覆盖提问要求。

诊断在产生处保留结构化来源、可靠位置、稳定代码与修复依据，在公共边界统一等级、问题和下一步。保留 Quality 的 0/1/2 区别。已知缺口属于成功查询的数据；真实失败不吞掉能独立判读的结果。批量按本次模式对每个已判定对象计一次，发现来源失败另报；显式预览与任务检查使用同一编译结果。保留预览不等于允许部分审阅、部分批量读取或无效提升摘要。既有归档查询成功不等于新交付，清理告警也不撤回已完成的操作。

### 默认阅读与实际消费方

以工作流下一步需要的事实判断默认呈现是否足够，而不是复制所有 JSON 字段。重点包括声明的契约格式、状态依赖及两组进度、基线未提交路径、委派与已请求的历史、Candidate 详细比较、归档路径和本次实际移动的文件名。保留选择信息范围的选项。默认 `list` 用于选择活动 Change，不为此额外读取 Quality；`list --json` 保留质量记录状态。Neovim 的列表、审阅和写回一起迁移：消费完整回执，保留异步顺序、视图位置、忽略字段和失败草稿；缺失或不完整的数据不能冒充有效投影。历史版本的测量输入与当前消费者分开，不以兼容旧快照为理由放宽新协议。

按现有登记清单在 `guidance/` 维护生成源，通过公共入口按需到达 `guidance/references/cli/use.md`。主 Agent 各阶段、适用内部工作面和 Git 扩展的直接阅读示例省略 `--json`；脚本、编辑器与程序化测试保留显式 JSON。复用现有生成流程和受管文件常量，新增资源显式登记，更新和清理只按名称与所有权查询，不按 glob 或正则推断。POSIX 与 Windows 的物理路径均用 Node.js path API；逻辑引用、源文件标识和协议约定的路径表示不因分隔符、空格或大小写变化而丢失身份。

### 已确认的指导主体

以下是实现复用的措辞；由各自唯一来源维护，关联入口只保留触发条件。可随实现调整表达，不能改变责任与授权。

- CLI 用法：Use the default CLI output for direct reading. When processing command results programmatically, consider adding `--json` where supported.
- 项目配置诊断：Ask the user how to resolve this configuration issue unless they have already decided. Check the spelling and supported values with xirang config. 后一句用于字段和取值问题。CLI 本身不向用户提问。
- 任务覆盖：No non-skipped goal references Delta Section "${identity}" (${operation}). Check the current commitments and any recorded skips to determine whether required work is missing. 移除 Element 时说明缺少对其任一 Formal Section 的有效目标引用。
- `guidance/fragments.md` 的 `propose-validation-outcome`：Assess each warning against the current target semantics, project evidence and user decisions. Resolve any issue that prevents the Change from meeting its commitments before handoff. Explain new or changed effects on the user's decision. For coverage warnings, follow the tasks guidance to determine whether required work is missing. For any unreferenced Section requiring no implementation, name it and explain why in review.
- `guidance/references/snack/reconcile.md`：Assess warnings against implementation evidence and user decisions. For issues requiring correction within Snack's scope, repair once from artifact guidance, then rerun the command. Review the final preview and report the result, including any unresolved issues.

### 规格整理和边界

11 项能力沿用身份、标题与父级，改用现有 `capability-specification`。旧 Section 按机制归入固定四区，具体场景集中在验收区，补全的脚本与动态建议、安装与卸载、可验证性单列。旧标题的移除只表示条款重新组织，不删除仍有效的业务能力。CLI、Deterministic Operations 仍负责跨命令约束，不把规范指导和工作身份改成业务 Kind。无新层级、关系、Kind 或 View。

以历史决策校正旧规格：四分区迁移 `20fcf173f` 将独立差量路径换为活动 Change，移除搜索和删除规划中的派生 FQN；合法稳定 identity 本身可含点号。补全 `1adf3cea8` 区分安装时跳过相同脚本或备份更新与卸载确认。`optimize-build-workflow` 的提升后检查针对 Formal，不把包含其他活动 Change 的严格批量校验当作后置条件。保留这些入口的现行行为，不恢复旧参数。通用结果规则只覆盖实际提供的命令，不要求返回已随 `3291c249a` 退役的反馈提交材料。未变化的提前局部 Review 仍核对受审提交中所选目标均为 `[x]`，普通 Review 不因合法待办本身而被拒绝。

### 关键保证与验证

| 保证 | 判断依据 |
| --- | --- |
| 解析失败、早退、成功、告警、失败均只有一次交付 | 真实进程的完整 stdout 可一次解析，退出码与 success 对应；默认无结果成功保持静默，连续调用不串诊断，长驻服务地址不延后 |
| 不因选择 JSON 增加授权 | 终端缺参、取消与显式授权的结果和写入前后状态；管道负载仍被正确处理 |
| 数据与失败范围相符 | 空批次、全通过、单项失败、发现失败、预览可用但任务不可读、严格模式和长 Section；有效查询、不可用投影与真实提交事实分开 |
| 入口与消费方一致 | 默认结果支持后续决策；仓库脚本、真实 Neovim 选择、刷新、写回及失败保留草稿，必要凭据与保护不丢失 |
| 工作面与模型一致 | 受管来源及交付关系、完整目标的结构与现行命令边界；核对授权、跳过和职责规则，不据此宣称 Agent 实际行为已测 |

### Test Maintenance

复用 `test/commands/output.test.ts` 作为公共输出主套件，具体命令的业务行为由各自现有套件负责。`test/helpers/run-cli.ts` 在进程内接管流和退出，不能独自证明真实进程退出前交付完整；真实入口与 `test/integration/nvim-writeback.test.ts` 负责跨进程边界。将旧空 JSON 成功、stderr 分段解码和裸根数据的断言改为实际协议、状态及副作用验证；删除失效或重复断言，不用新文案替换旧文案断言。新增持久覆盖仅用于现有证据不能捕捉且值得长期防护的不同失败机制。此次不做文本断言，不以逐字匹配提示词、示例或错误说明验收。

### One-time Verification

一次性复核实际命令入口、仓库消费方和受管指导的适用范围，核对默认结果能否支持下一项操作、诊断建议与授权是否匹配、旧 Section 的有效承诺是否归入新机制。以代表性终端、管道和重定向的实际输出及文件状态弥补进程内证据不足，不为该核对另建持久用例。不运行 Agent 行为对照，不把阅读指导当作行为样本。

## Risks / Trade-offs

- 旧消费者错读新结构，可能丢掉失败原因或刷新掉草稿 → 同步升级 CLI、Neovim 和仓库消费者；解析失败按不可用处理，不根据缺失数据执行后续写入。
- 批量汇总或提前退出可能截断结果，重复诊断又会增加上下文 → 每次调用只保留所需投影和诊断，等待全部应交付信息，成功对象仅计数，不反解析终端文本。
- 警告被当成自动授权或一律阻塞，导致误改配置、重复归档或漏做工作 → 区分退出码、业务回执、用户决定和授权，保留严格模式、引用完整性与既有写入保护。
- 规格搬迁可能掩盖语义丢失 → 逐项核对旧机制和验收场景，对照结构确认与实际生效差异，分别审阅协议变化和旧入口校正。

## Migration Plan

以同一版本交付协议、内置消费者、命令文档和受管工作面，说明外部调用者从裸结果与 stderr 切换到单个 stdout 对象的方式；不增加双协议猜测。出现不兼容时一起回退程序及消费者，不自动回滚业务写入、覆盖用户工作面或改写历史。归档后的业务调整通过新 Change 处理。
