## Why

息壤 CLI 的命令名和选项名没有命名规则，存量出现了几类问题，让用户和 Agent 都要另外记住每个名字的实际作用：

- **同一件事两种写法。** `check --change X` 校验整个 Change，`arch check --change X` 只校验其中的目标模型，二者共用同一个编译器；`check --contracts` 与 `arch check` 也重叠。`arch snapshot` 与 `arch outline` 全部展开后的结果相同；`arch outline --format json` 与 `--json` 相同；`check X` 与 `check --change X` 相同。
- **同名不同义。** `--details` 在五个命令中分别加入清单、比较、范围外对象、结构对照或文件列表；`--from` 在 `record` 中是文件路径，在 `candidate init` 中是起点类型；`setup --force` 是跳过确认，`update --force` 是强制更新。
- **名称与作用不符。** `workspace review-check` / `opt-check` 会创建委派，而 check 应只读；术语表中 workspace 指 `.xirang/` 目录，这组命令处理的却是检出和委派；`quality review` 读作“做 Review”，实际是导入意见；`show --review` 是给编辑器的投影。
- **残留选项。** `list --changes` 是唯一选项且就是默认行为；`config --scope` 只接受 `global`；`config reset --all` 必须写。

此外，指导中指代“工作指导”的用词仍不统一（T17）：Decision Recording、称分解指导为 method、`[[skill:propose]]`、guidance file，以及定位 skill 文件的兜底路径。

这些名称没有固定的外部消费者，按 `docs/cli-conventions.md` 可以直接修改。命令名和指导中的命令写法改动面重叠，一次改完只需同步一遍。

## What Changes

- **命令与选项命名规则**：`docs/cli-conventions.md` 新增“命令与选项命名”一节，规定名称形式、动作词与选项一词一义、一种效果一个选项、不留空选项和开关写法，作为现有与以后命令的依据。
- **校验入口按对象分工**：
  - **BREAKING**：`check` 只校验 Change，`arch check` 只校验 current Semantic Model。删除 `arch check --change`、`check --contracts`、`--type` 与按 Element 名校验 Contract 的用法。`check --all` 校验全部活动 Change 加 current Semantic Model。
- **委派命令归入 `quality`**：
  - **BREAKING**：删除 `workspace` 命令组，新增 `quality assign`、`quality open`、`quality import`、`quality skip-opt`、`quality changed-files`，取代 `workspace review-check|opt-check|changed-files`、`quality review` 与 `quality opt`。持久化的 Opt 取值仍为 `not-performed`。
- **名称说明作用**：
  - **BREAKING**：删除 `check --preview`，由 `expected <change>` 列出变化对象（增加计数）；`show --review` 改为 `show --editor`。
  - **BREAKING**：`--details` 按加入的内容分别命名为 `candidate status --inventory`、`candidate check --comparison`、`record status --reached`、`record check --structure`、`status --files`。
  - **BREAKING**：`--from <path>` 统一表示从路径读取；`candidate init` 的起点改为 `--current`、`--clean`、`--from <path>` 三选一，删除 `--from-path`。
  - **BREAKING**：Change 是命令的操作对象时用位置参数：`status <change>`、`check <change>`，删除这两处的 `--change`。`record bind`、`arch plan-remove` 中 Change 只是上下文，保留 `--change`。
- **删除残留**：
  - **BREAKING**：删除 `list --changes`、`config --scope`、`config reset --all`、`arch snapshot`；`arch outline --format` 只接受 `text`、`markdown`；`setup --force` 改为 `--yes`。
- **指导用词（T17）**：按术语表替换指代工作指导的用词；删除定位 skill 文件的兜底路径，只依赖 Agent 工具的 skill 发现；错误码 `EXTENSION_KNOWLEDGE_UNREADABLE` 改为 `EXTENSION_GUIDANCE_UNREADABLE`。
- **模型同步**：描述上述命令的 Element 按新写法修订；Element `workspace-commands` 改名为 `assignment-commands`；删除 Element `arch-snapshot`。

不在本次范围内的内容：

- 语义模型正文中 Decision Recording 等用词的统一（Element `design-record` 的标题等），留给 T10。
- “clean Candidate” 术语不改，`candidate init` 因此保留 `--clean` 而不改为 `--empty`。
- 持久化格式（`.quality.json`、Exchange 的 `context.json`）不变。

## Impact

- **CLI 用户与脚本**：旧命令和旧选项不再被接受，需要按 changeset 的新旧对照修改。
- **Agent 工作指导**：skill、reference 与 Internal Agent 提示词中的命令写法随之更新；Reviewer 与 Optimizer 改用 `quality open`。
- **Neovim 集成**：改用 `show --editor`。
- **命令补全与文档**：`docs/cli.md`、`docs/commands.md` 等按新命令重写相关部分。
- **工作流程自身**：实施期间工作流程使用的 `status`、`check`、委派命令都在改名，需使用分支 CLI。
