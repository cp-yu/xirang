## Solution

### 1. 命名规则

`docs/cli-conventions.md` 新增“命令与选项命名”一节（规则全文见 Decision Record 条目 `naming-rules`、`naming-rule-4`）：

1. 命令名与选项名用小写 kebab-case。命令组名是对象（名词），子命令是动作（动词）。
2. 动作词一词一义：`check` 只读校验并报告问题，不创建、不修改；`show` 读取一个对象，`list` 列出多个对象，`status` 报告进展或状态。
3. 同名选项在所有命令中含义和取值类型相同。
4. 一种效果一个选项：两个选项产生完全相同的结果时只保留一个（例：只保留 `--json`，`--format` 只选择 `text` 或 `markdown`）。
5. 只有一个可用取值或等同默认行为的选项不提供。
6. 布尔开关用肯定形式；关闭默认开启的行为用 `--no-<x>`。

判断名称时还遵循用户确认的原则：名称要与作用挂钩，看名字即知作用。以下改动都由这些规则得出，不保留旧命令或旧选项的别名。

### 2. 新旧对照

| 现在 | 改为 | 依据 |
|---|---|---|
| `check <item>`、`check --change <name>` | `check <change>` | 规则 4；Change 是操作对象，用位置参数 |
| `check --contracts`、`check --type`、`check <element>` | 删除，由 `arch check` 覆盖 | 校验入口按对象分工 |
| `check --all` | 全部活动 Change 加 current Semantic Model | 同上 |
| `check --preview` | 删除；`expected <change>` 列表增加计数 | 规则 2，名称与作用挂钩 |
| `arch check --change <name>` | 删除，由 `check <change>` 覆盖 | 规则 4 |
| `arch snapshot` | 删除，由 `arch outline --definitions --definition-depth <n> --relationships --metamodel` 覆盖 | 规则 4 |
| `arch outline --format json` | 删除该取值，用 `--json` | 规则 4 |
| `status --change <id>` | `status <change>` | Change 是操作对象 |
| `status --details` | `status --files` | 按加入的内容命名 |
| `show --review` | `show --editor` | 名称与作用挂钩 |
| `candidate status --details` | `candidate status --inventory` | 按加入的内容命名 |
| `candidate check --details` | `candidate check --comparison` | 同上 |
| `candidate init --from current\|clean`、`--from-path <path>` | `--current`、`--clean`、`--from <path>` 三选一 | 规则 3：`--from <path>` 统一表示从路径读取 |
| `record status --details` | `record status --reached` | 按加入的内容命名，与 JSON 的 `reached` 同名 |
| `record check --details` | `record check --structure` | 同上 |
| `workspace review-check\|opt-check <change> --assign -` | `quality assign <change> review\|opt` | 规则 1、2；workspace 在术语表中指 `.xirang/` |
| `workspace review-check\|opt-check <change> --assignment <id> [--resume]` | `quality open <change> --assignment <id> [--resume]` | 同上；委派类型由委派本身决定 |
| `quality review\|opt <change> --assignment <id>` | `quality import <change> --assignment <id>` | 规则 1；类型由委派决定 |
| `quality opt <change> --not-performed --reason <text>` | `quality skip-opt <change> --reason <text>` | 规则 1、5 |
| `workspace changed-files <change>` | `quality changed-files <change>` | 委派流程集中在 `quality` |
| `list --changes` | 删除 | 规则 5 |
| `config --scope` | 删除 | 规则 5 |
| `config reset --all` | 删除，`config reset` 总是重置全部并确认 | 规则 5 |
| `setup --force` | `setup --yes` | 规则 3：与 `archive`、`config reset`、`completion uninstall` 的 `--yes` 同义；`update --force` 保留 |

`quality assign`、`quality open` 仍需 `--project-root <root>` 指定原始项目根，创建委派仍从标准输入读取一个 JSON 对象。结果的 `operation` 取值 `created`、`opened`、`resumed` 不变。Opt 不执行时持久化写入的取值仍为 `not-performed`。`record bind` 与 `arch plan-remove` 中 Change 只是上下文，保留 `--change <name>`。

由规则直接得出的细节：
- `check` 不带参数的交互选择只列出活动 Change 和“全部”，不再列出 Element Contract。
- `check --all` 的批量结果把 current Semantic Model 作为一项计入已校验、通过和失败数。
- `expected <change>` 不给 identity 时，文本与 JSON 都给出与原 `check --preview` 相同的对象级计数。

### 3. 指导用词（T17）

按术语表第 4 节替换指代工作指导的用词（条目 `t17-term-edits`）：Decision Recording 改为 Decision Record；指分解指导的 method 改为 guidance；`[[skill:propose]]` 改为 `xirang-propose`；CLI 文案中的 guidance file 改为 hook guidance 或 decomposition guidance。错误码 `EXTENSION_KNOWLEDGE_UNREADABLE` 改为 `EXTENSION_GUIDANCE_UNREADABLE`。commit guide、工程意义上的 method、CLI 投影的 instruction 与 template 保持不变。

删除定位 skill 文件的兜底路径（条目 `t17-skill-fallback-path`，措辞已确认）：
- `guidance/fragments.md`：删去 “or from ../xirang-common/SKILL.md relative to this skill file”。
- `guidance/skills/common.md`：删去 “, or the explicit skill name as a sibling directory of this skill: ../<skill-name>/SKILL.md”。

### 4. 实施范围

- **CLI**：`src/cli/index.ts`、`src/commands/{validate,artifact-workflow,show,expected,candidate,record,quality,workspace,config,list}.ts`、`src/commands/arch/*`、`src/core/quality/protocol.ts` 的帮助投影、`src/core/hooks` 与 `src/core/config-fields.ts` 的文案、`src/utils/diagnostic-registry.ts`、命令补全的位置参数类型和委派角色候选值。删除 `workspace` 命令组与 `arch snapshot`。
- **指导**：`guidance/` 中所有命令写法与 T17 用词；Reviewer、Optimizer 提示词改用 `quality open` 与 `quality changed-files`。用 `xirang update --force` 刷新 skills、Agent 和共享参考。内置 Git 扩展由 setup 安装，不随 update 刷新；核对文件归属及本地修改后，按 setup 的安装逻辑刷新受管副本。
- **集成与文档**：`integrations/nvim` 改用 `show --editor`；`docs/cli.md`、`docs/commands.md`、`docs/cli-conventions.md`、README 等同步；changeset 逐项列出新旧对照。
- **测试**：改用新写法；为删除的写法保留被拒绝的断言。

### 5. 模型

描述上述命令的 Element 按新写法修订其 Contract：`cli`、`validation-commands`、`arch-validate`、`arch-outline`、`deterministic-operations`、`expected-command`、`show-command`、`status-command`、`artifact-workflow-commands`、`candidate-commands`、`design-record-operations`、`quality-cli-gate`、`config-command`、`command-reference-consistency`、`reviewer-protocol`、`optimizer-protocol`、`neovim`、`authoring-conventions`、`post-propose-validation`、`propose-workflow`、`snack-workflow`、`apply-workflow`、`archive-role`、`branch-isolation`、`instruction-loader`、`agent-workbench-projection`、`skill-generation`、`hierarchical-elements`、`explore`、`extension-mechanism`、`list-command`、`completion-introspect`。`tool-invocation-references` 同步按名称发现 skill 的约定；显式调用标记的工具适配规则不变。

- Element `workspace-commands` 的概念边界不变（委派的建立、复核与改动路径查询），改名为 `assignment-commands`（标题 “Assignment Commands”），父节点仍为 `deterministic-operations`；以 REMOVED 旧 identity 加 ADDED 新 identity 表达，Relationship `assignment-commands consumes agent-exchange` 随之替换（条目 `assignment-commands-rename`）。
- 删除 Element `arch-snapshot`（条目 `item7-snapshot`），其余 Element 中对它的提及改为 `arch outline` 的对应选项。
- 模型正文中指 hook 指导文件的“知识文件”改为“指导文件”（`extension-mechanism`、`config-command`），与错误码改名一致。
- 模型正文中 Decision Recording 等用词、Element `design-record` 的标题不改，留给 T10。

### 6. 自举安排

本 Change 改的是工作流程自身使用的命令（`status`、`check`、委派与导入）。
- 实施期间流程命令一律使用分支 CLI `node bin/xirang.js`；全局 CLI 仍是旧版本。
- 分支的生成指导改用新命令后，Review 使用分支 CLI 搭配分支生成的提示词。
- Exchange 的 `context.json` 与 `.quality.json` 不保存命令字符串（Explore 核实），已有委派不受命令改名影响。
- 归档 `archive` 命令名不变；合并后重装全局 CLI。

### 7. 风险

- **兜底路径删除**：此后依赖所有受支持的 Agent 工具都能按名称加载 skill。用户已接受，Explore 未验证。
- **用户脚本**：旧命令与旧选项直接失效，changeset 逐项给出新旧对照。
- **遗漏旧写法**：命令写法散布在指导、文档、测试、补全与 Neovim 集成中，以验收标准 4 的检索作为门禁。
- **能力损失**：Change 无效时不再能看到 `check --preview` 的部分列表；不能再单独校验某个 Element 的 Contract。两者均经用户确认接受。

## Acceptance Criteria

1. **命名规则**：`docs/cli-conventions.md` 含 6 条命令与选项命名规则。
2. **新命令可用、旧写法被拒绝**：上表中新的命令与选项按说明工作；旧写法作为未知命令或未知选项被拒绝，包括 `workspace`、`arch snapshot`、`check --change`、`check --contracts`、`check --type`、`check --preview`、`arch check --change`、`status --change`、各处 `--details`、`show --review`、`candidate init --from-path`、`list --changes`、`config --scope`、`config reset --all`、`setup --force`、`quality review`、`quality opt`、`arch outline --format json`。
3. **校验覆盖**：`check --all` 的结果包含 current Semantic Model 的校验；`expected <change>` 的列表含对象级计数。
4. **无旧写法残留**：`guidance/`、`docs/`（`docs/reflection/` 等历史材料除外）、README、生成副本、Neovim 集成与命令补全中检索不到上述旧写法；测试除验证旧写法被拒绝的断言外改用新写法。
5. **T17**：指导中不再有 Decision Recording、指代工作指导的 guide、`[[skill:`、`../xirang-common/SKILL.md` 与 `../<skill-name>/SKILL.md`；`EXTENSION_KNOWLEDGE_UNREADABLE` 不再出现。
6. **模型与工作面**：`node bin/xirang.js check cli-command-option-names` 通过；归档后 `arch check` 通过；`node bin/xirang.js update --force` 后没有生成差异。
