---
entity: element-declaration
identity: extension-mechanism
kind: capability-specification
parent: extensions
title: Extension Mechanism
definition: Extension Mechanism 是扩展向息壤注入知识的统一机制，独立建模以让 hook 点、扩展声明、启用顺序与送达方式在一处定义。它包含中心 hook 表、扩展目录声明与启用、同一点内容的合并顺序、工作面中读取指令的生成、随 CLI 成功输出携带的完成后内容、`xirang hooks` 查询与生成的 `.xirang/hooks.md`。它不包含具体扩展注入的内容（如 Git 扩展），也不包含项目配置字段的解析与迁移规则。
---

## MODIFIED Sections

### Section: Business Logic

**hook 表。** 框架 SHALL 以代码中的一张 hook 表登记全部 hook 点；每个点登记名称、框架此时的保证与送达方式。生成、读取、文档与测试使用同一张表。点只用 `before` / `after` 两个词：

| hook 点 | 框架此时保证 | 送达方式与位置 |
|---|---|---|
| `explore`、`propose`、`build`、`snack`、`apply`、`archive` 的 `.before` | 阶段已选定，尚未开始 | 读取指令：各阶段 skill 入口 |
| `explore.self-review.before` | 即将进行 Design Summary 前的自查 | 读取指令：Explore Summary 门禁开头 |
| `propose.self-review.before` | 即将进行收尾一致性检查 | 读取指令：Propose 收尾检查开头 |
| `apply.self-review.before` | 即将为本次委派的目标、整体、提前局部或复审范围做自查 | 读取指令：`quality/review.md` 标题后，自查前 |
| `opt.before` | 进入优化步骤 | 读取指令：`quality/optimization.md` 的 `# Optimization` 标题后 |
| `reviewer`、`optimizer`、`experimenter` 的 `.before` | 内部角色已接受委派 | 读取指令：角色说明入口 |
| `proposal`、`design`、`tasks`、`semantic-delta` 的 `.before` | 即将编写该制品 | 读取指令：该制品的 artifact reference |
| `explore.after`、`propose.after`、`snack.after` | 阶段到达完成点：Explore 交接 Propose、Propose 收尾状态输出之后、Snack 结束总结之前 | 读取指令：完成步骤 |
| `apply.after` | 主 Agent 已判断实施完成，尚未总结 | 读取指令：`apply/output.md` 中完成判断之后、汇报之前 |
| `build.after` | Candidate 已提升为 current Semantic Model | 随 `xirang candidate promote` 成功输出携带 |
| `archive.after` | 归档已成功，输出注明归档模式 | 随 `xirang archive` 成功输出携带 |

读取指令按表中的入口交付：`explore/summary.md` 在 “Before a ready Summary:” 前及交接末尾；`propose/closing.md` 在完整收尾检查前及交接后；Snack 在结束总结前。Apply 的点分别由阶段与表中对应的 reference 交付。实施完成时由主 Agent 主动读取并遵循 `apply.after`，不等待 CLI 写入或归档。修订由 Propose 入口读取 `propose.before`。返回探索入口读取 `explore.before`，不触发独立 Summary 的专用点。不在 `.xirang/hooks/` 写内容副本；config 与 setup 的引导指向 `.xirang/hooks.md`。

**扩展声明与启用。** 项目配置的 `extensions` SHALL 按顺序列出启用的扩展：内置扩展按名称引用，项目扩展按目录路径引用。扩展目录含 `extension.yaml`，声明 `name` 与 `hooks`（hook 点 → 知识文件）；`name` 是扩展稳定且唯一的 identity，也是其配置顶层键，独立的 `configNamespace` 声明无效。扩展名 SHALL 不含点号 `.`。第三方扩展名须避开框架保留的配置根键（含 `correctionReview`、`optimizationReview` 及已退役而保留的 `reassessment`、`optReassessment` 等根键）；声明检查须指出扩展名与冲突的前缀。内置 `git` 使用 `git.*`。扩展配置不得遮蔽核心字段，混合选择时仍按各自归属返回。内置扩展随 CLI 发布，由 setup 安装到 `.xirang/extensions/<name>/`。项目配置的 `hooks` 是项目自身的内联内容：hook 点 → 字符串数组。

**有序发现。** 对同一启用集合，配置投影、校验和 hook 加载 SHALL 共用引用解析、声明校验与身份归属判定。按启用顺序解析目录与声明，保留每项来源及问题；内置 Git 目录只接受 `git`。Windows、macOS 和 Linux 按平台路径规则定位同一项目下的声明，以声明名而非目录名或引用写法识别扩展。先判定集合中的身份唯一性，再使用有效归属；知识文件按消费范围另行读取。

**合并。** 同一 hook 点的内容 SHALL 先按 `extensions` 的列表顺序拼接各扩展的知识文件，再追加项目 `hooks` 中的内联内容；每段前加来源标题 `**Additional guidance from \`<source>\`:**`，`<source>` 为扩展名或 `project hooks`。内容只追加到内置指导之后，不替换内置指导；Philosophy 中不属于默认值的事项（已确认意图、用户授权、门禁、协议格式、角色写入边界与关键路径保证的可信证据）不因注入内容改变。`.before` 内容从该点起适用；需要先于后续工作完成的动作由注入内容自行写明。

**送达。** 框架 SHALL 在每个显式读取点的登记位置固定生成一行 `Follow the output of \`xirang hooks --read <point>\`.`，不内嵌正文。读取时先验证启用扩展的声明及本点引用；失败非零退出，不输出部分指导，诊断以 `HOOK_EXTENSION_INVALID` 指出实际出错的扩展、文件与 hook 点（不归咎于被请求的点）及原因，并在 `suggestion` 中提示 Agent 告知用户。验证通过后按合并顺序输出，合法空点成功返回空。`hooks --read` 的文本保持合并后的 Markdown，不含生成标记注释；JSON 的 `data` 为 `{point, delivery, sections}`，`sections` 按合并顺序每项 `{source, kind, content}`，`kind` 为 `extension` 或 `inline`，空点为空列表。新增、修改与清空内容下次读取即生效，无须 update。随 CLI 输出携带的点只在对应命令成功时给出该点内容：JSON 置于结果顶层的 `guidance`，每项注明所属点与各来源内容，不放入 `data`；文本在命令结果之后以分隔行标明以下为追加指导、不属于命令结果。命令失败或未完成新的状态转换时不给出。用户和 Agent SHALL 可随时通过 `hooks --read` 主动预览所有登记点，包括在实施完成、Candidate 提升、归档前分别读取 `apply.after`、`build.after`、`archive.after`。预览只显示指导，不执行操作或证明操作已完成；用户和 Agent 按约定使用内容，自动交付仍遵循登记时机。

**查询与文档。** `xirang hooks` SHALL 列出 hook 表、已启用扩展及各点当前生效的来源：每个点给出 `point`、`when`（触发时机）、`consumer`（读取该点的 skill、reference 或命令）、`delivery`（`read` 或 `output`）与 `additions`（追加内容的来源）；没有追加内容时文本写明仅有内置指导，不留空。文本以带表头的表格呈现全部点。某个已启用扩展无效时，列表仍给出其他来源的点并附该扩展的诊断，以非零退出。setup/update 由 hook 表生成 `.xirang/hooks.md`：按流程顺序列出各点名称、框架此时保证、送达位置或命令，给出各点先后关系的文字流程（如 `explore.before → explore.self-review.before → explore.after → propose.before → …`），以及 `hooks` 与 `extension.yaml` 的写法示例；静态点表与 CLI 一致，当前生效来源由运行时查询提供。

**独立验证。** `xirang extensions check [内置扩展名或项目扩展目录]` SHALL 只读验证扩展：项目扩展始终按目录定位，声明名不作为目录别名；指定对象时检查该扩展，无须先启用；不带参数时检查项目已启用的扩展。检查声明格式、hook 点名及所有声明的知识文件是否可读，不执行文件内容，并与 `config check` 使用同一检查逻辑，一次报出全部问题。通过退出 0，默认文本静默，JSON 的 `data` 为 `{checked}`，每项 `{name, kind, dir, hooks, files}`；未启用任何扩展时为空列表并附 info 诊断 `EXTENSION_NONE_ENABLED`。失败非零退出，每个问题以 `EXTENSION_MANIFEST_INVALID`、`EXTENSION_HOOK_UNKNOWN`、`EXTENSION_KNOWLEDGE_UNREADABLE` 或 `EXTENSION_IDENTITY_CONFLICT` 指出扩展、相关路径和原因。 此命令不是 update 的步骤，也不是读取 hook 的前置操作。
