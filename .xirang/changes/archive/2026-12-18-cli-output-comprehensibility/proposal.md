## Why

Xirang 的 CLI 主要由 Agent 读取，但各条查询命令自行决定输出形式。缺少统一约定导致 Agent 频繁误读，并为理解框架自身的输出付出额外成本。

一次 Propose 自查中，Agent 运行 `xirang expected <change> --all --json`，把期望状态下完整的子元素导航列表 `children` 当成了"被改动的子元素"。断言失败后，它又多花约 3 轮反复查询才弄清字段含义，每轮携带约 10 万 Token 上下文。模型与业务都没有出错，这些成本完全来自读懂框架输出。

审视全部查询类命令后，同类问题普遍存在，可归为五类：

- **不同性质的信息混放。** 变化、完整内容与导航放在同一对象里，字段名无法区分。
- **汇总遮蔽未完成项。** `status` 的 `isComplete:true` 与 0/2 Goals 同时出现。Goals 完成而 Required Corrections 未完成时，`list` 仍显示完成。
- **截断、省略与缺失没有标记。** `search --limit` 截断后文本中没有任何提示；字段缺失时分不清是"没请求"还是"不存在"。
- **同一个词含义不一。** `children`、`kind`、`ready`、`complete`、`overall` 在不同命令里各有多种含义；Relationship 有三种写法。
- **诊断不可判别。** 大量错误使用 `COMMAND_ERROR`，附带与问题无关的通用建议。

审视中还发现若干行为缺陷，其中几处会给出虚假的安全信号。例如：`arch validate --change` 对不存在的 Change 报告通过；`arch impact` 文本中的箭头方向与真实关系相反；在子目录运行 `config project` 时会静默丢失配置。

只修 `expected` 解决不了问题：Agent 在其他命令上会继续以同样方式误读。因此本次按统一约定一次性处理全部查询类命令。

## What Changes

- **统一输出约定：** 所有命令遵循同一套输出规则，Agent 读一次输出即可分清状态、变化、导航、范围、阻塞项与调用问题。
  - JSON 外层为 `{success, data, diagnostics, guidance}`；检查类命令发现问题时仍返回结论数据。
  - 每类信息放在固定位置。
  - 用词沿用模型源文件。
  - 缺失、截断与部分结果显式标出。
  - 诊断码用注册表管理，并能指出受影响的数据与根因。
  - 文本与 JSON 是同一数据的两种呈现。
  - 项目根以当前目录为准，找不到时明确报错。
  - **BREAKING：** `update` 只能刷新当前项目。跨项目脚本须先切换到目标根目录。
  - **BREAKING：** 新结构直接替换旧结构，不保留旧字段，也不加版本标识。
- **行为缺陷修复：** 消除已发现的 15 处行为错误。主要包括：
  - 对不存在 Change 的虚假成功；
  - 关系箭头方向反转；
  - 失败时仍返回看似完整的预览；
  - 进度汇总遗漏 Required Corrections；
  - 已删除文件不加标记；
  - 只报第一个错误；
  - `--json` 被当作选项值。
- **变化范围输出：** `expected`、`show`、`validate --change`、`arch validate`、`list`、`delta writeback` 统一按对象表达变化，并区分变化、目标内容与导航。
  - `expected --all` 中未改动的 Section 只列标题。
  - `show` 先输出概况，再输出 proposal。
  - **BREAKING：** `validate --change` 的 JSON 在成功时返回结论数据。
- **模型阅读输出：** `arch query`、`search`、`impact`、`outline`、`snapshot`、`plan-remove` 声明自身范围、截断与未包含的内容，不再混放不同性质的邻接信息。
  - `snapshot` 成为 `outline` 全展开的简写。
- **工作流状态输出：** `status`、`record`、`quality status`、`candidate`、`workspace` 先给确定性事实与阻塞项，再给明细。
  - 汇总一律附带未完成项的 id。
  - record 漂移区分直接相关与间接带入，并收窄阻塞判定范围。
- **配置与指导输出：** `config`、`hooks`、`extensions check` 让回退值、追加指导的来源与检查范围可见。只输出与所选字段相关的诊断。

**排除项：**

- 不拆分 `review-check` / `opt-check` 中创建 assignment 的职责；
- 不新增 `config check` 精简模式；
- 不向上查找项目根；
- 不导出 JSON Schema；
- CLI 不给出"能否交付"等依赖用户意图的判断。

## Impact

- **Agent：** 读取各命令结果的方式改变。相应指导与 Reviewer、Optimizer 提示随 `xirang update` 刷新。
- **Neovim 集成：** `--review` 投影中的标识与 `delta writeback` 的结果字段随之调整。
- **用户：** 终端里看到的文本输出更结构化。`show` 会多输出概况，在子目录运行命令会得到明确错误。
- **record：** 已有记录的漂移判定变化。多数原先 relevant 的旧记录将改为 unrelated。
- **测试与文档：** 断言旧字段与旧文本的测试需要同步改写或删除。`docs/cli.md`、`docs/commands.md` 需要同步更新。
- **已安装环境：** 生成的指导与新版 CLI 不一致时会出错，需要运行 `xirang update`。
