---
"xirang": patch
---

**BREAKING**：统一命令和选项名称，不保留旧别名。以下命令均省略 `xirang` 前缀。

**校验与改动查询**

- `check --change <name>`、`check <name> --type change`、`arch check --change <name>` → `check <name>`。位置参数只接受活动 Change 名，单项 JSON 的 `data` 为 `{change, valid, checks}`。
- `check --contracts`、`check <element>`、`check <element> --type contract` → `arch check`。按诊断定位 Element，不再单独校验一个 Contract。`arch check` 只检查 current Semantic Model，不接受 Delta 路径。
- `check --changes` 仍检查全部活动 Change。`check --all` 另将整个 current Semantic Model 计为一项，不再按 Contract 计数。
- `check --preview` → 先 `check <change>`，再 `expected <change>`。后者的对象索引增加 `counts`（`objects`、`ADDED`、`MODIFIED`、`REMOVED`）；Delta 编译失败时不再提供部分列表。
- `arch snapshot` → `arch outline --definitions --definition-depth <n> --relationships --metamodel`，`n` 至少覆盖最深的 Element。`arch outline --format json` → `arch outline --json`。

**委派**

- `workspace review-check <change> --assign -` → `quality assign <change> review`；`workspace opt-check <change> --assign -` → `quality assign <change> opt`。仍从标准输入读取一个 JSON 对象。
- `workspace review-check <change> --assignment <id>`、`workspace opt-check <change> --assignment <id>` → `quality open <change> --assignment <id>`。创建和打开委派都保留 `--project-root <root>`；仅接续未交付的优化委派时加 `--resume`。
- `quality review <change> --assignment <id>`、`quality opt <change> --assignment <id>` → `quality import <change> --assignment <id>`。按既有委派确定角色，已创建的委派无需迁移。
- `quality opt <change> --not-performed --reason <text>` → `quality skip-opt <change> --reason <text>`。持久化值仍为 `not-performed`。
- `workspace changed-files <change>` → `quality changed-files <change>`。删除 `workspace` 命令组。

**工作流与配置**

- `status --change <name>` → `status <name>`，`status --details` → `status --files`。`record bind` 和 `arch plan-remove` 保留 `--change`。
- `show <change> --review --json` → `show <change> --editor --json`，请同步更新 Neovim 集成。
- `candidate status --details` → `candidate status --inventory`；`candidate check --details` → `candidate check --comparison`。
- `candidate init --from current` → `candidate init --current`；`--from clean` → `--clean`；`--from-path <path>` → `--from <path>`。现在 `--from current` 和 `--from clean` 会读取同名目录。
- `record status <filename>` 不再接受 `--details` 或 `--reached`。改读 `modelChanged` 和可用的 `baseCommit`，不再返回 `drift`、`blocking`、`changed`。
- `record check --details` → `record check --structure`。用 `checks.modelChanged` 代替 `checks.drift`。模型变化本身不再阻塞检查，普通更新保留提醒。复核后运行 `record update <filename> --refresh-baseline`，可同时提交补丁。
- `list --changes` → `list`；`config --scope global` → `config`；`config reset --all` → `config reset`，仍需确认，`--yes` 跳过确认。
- 删除没有实际作用的 `setup --force`，无需替换，也不提供 `setup --yes`；`update --force` 保留。
- 扩展指导读取失败的错误码 `EXTENSION_KNOWLEDGE_UNREADABLE` → `EXTENSION_GUIDANCE_UNREADABLE`。不再产生单项 Contract 选择相关的 `TARGET_AMBIGUOUS` 和 `CONTRACT_DISCOVERY_FAILED`。

升级后运行 `xirang update --force` 刷新工作指导，重新安装使用的 shell 补全。阶段 skill 按名称发现，不再尝试同级目录。若使用内置 Git 扩展，请先保存 `.xirang/extensions/git/` 中的本地修改，再用原工具列表运行 `xirang setup --tools <list>` 刷新扩展；`update` 不会刷新它。
