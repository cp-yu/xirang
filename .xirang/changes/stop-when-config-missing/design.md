## Solution

### 工作开始时检查

检查放在 `xirang hooks --read` 已有的工作开始检查中。各阶段、Build 和 Subagent 都固定读取自己的挂接点，因此不必给每个入口增加步骤。

`src/core/project-config.ts` 的 `readHookConfig` 目前只在读到配置时才检查，文件缺失时直接按默认值放行。改为在需要检查的挂接点上，先判断配置是否缺失；缺失时报告读取配置时已经产生的 `CONFIG_FILE_MISSING`，并附上与其他阻断问题相同的停工要求。没有配置就无从得知启用了哪些扩展、选用了哪些指导，因此只报告这一项，不再按默认值检查扩展和指导文件。

哪些挂接点不检查，沿用现有的 `finishingPoints` 名单：`archive.before`、`archive.after` 和 `build.after`。Element `extensions` 规定读取挂接点的成败，相应写明缺失的情形和这三个例外。

### 读取指导时指出根因

`xirang config project --read` 读取 `decomposition`、`modelMaintenance`、`correctionReview` 或 `optimizationReview` 时，如果缺少项目配置，报告 `CONFIG_FILE_MISSING`，不再报告 `CONFIG_REFERENCE_UNREADABLE`。Element `results-and-diagnostics` 要求同一根因引出的问题指向根因，因此只给出这一条。保留现有的处理要求：告知用户、停止依赖该项指导的工作、不改用其他指导。

`git.commitGuide` 是可选项，缺少配置时与未配置相同，不输出内容，以 0 退出。

### 恢复提示

提示写在产生 `CONFIG_FILE_MISSING` 的地方，`xirang hooks --read`、`xirang config project --read`、`xirang config check` 和 `xirang update` 共用。缺少文件不属于格式错误，不附格式模板。Element `project-config` 规定这条提示，其他 Element 引用它。

### 文档与发布说明

`docs/cli-conventions.md` 写明缺少项目配置时哪些读取失败、使用哪个诊断码。`docs/cli.md` 和 `docs/customization.md` 说明哪些问题使读取挂接点失败，一并补上配置缺失；前者还写明恢复方法和三个例外。发布说明标明 **BREAKING** 和恢复方法。

### 没有采用的做法

**缺少配置时按默认配置继续，复审指导改用默认文件。** 用户写过的 `context`、`hooks` 和扩展设置会悄悄失效；读取模型的命令仍会失败，还得一起改。

### 代价与风险

- 没有把配置提交到 Git 的项目，新建工作树后会在工作开始时停下。这如实反映该检出缺少配置，用户已接受。
- 只能发现读取当时的缺失。配置在中途被删时，到下次读取挂接点或指导时才发现。

配置文件的选择规则不变，没有平台专属行为。

### 依据

原型在 `readHookConfig` 加了一处判断：读取 `explore.before`、`apply.before` 和 `reviewer.before` 报 `CONFIG_FILE_MISSING` 并以 1 退出，读取 `archive.before` 仍以 0 退出，7 个相关测试文件的 384 个测试全部通过。恢复提示和 `xirang config project --read` 的改动没有试过，完整测试也没有运行，由 Apply 验证。

## Acceptance Criteria

从实际 CLI 核对下列结果。支持 `--json` 的命令，默认输出与 JSON 给出相同的事实和处理要求。`xirang update` 的默认输出原本不显示诊断码，保持不变，诊断码从 JSON 核对。

`.xirang/config.yaml` 和 `.xirang/config.yml` 都不存在，其他内容完好时：

| 操作 | 结果 |
|---|---|
| `xirang hooks --read`，分别读取一个阶段、`build.before` 和一个 Subagent 的挂接点 | 以非零退出，只报告 `CONFIG_FILE_MISSING`，不返回指导，要求解决前不继续 |
| `xirang hooks --read` 读取 `archive.before`、`archive.after`、`build.after` | 与改动前相同 |
| `xirang archive --abandon` | 与改动前相同，归档成功 |
| `xirang config project --read` 读取分解、动态维护和两项复审指导 | 以非零退出，只报告 `CONFIG_FILE_MISSING`，stdout 为空，要求停止依赖该项指导的工作 |
| `xirang config project --read git.commitGuide` | 不输出内容，以 0 退出 |
| 不带 `--read` 的 `xirang config project` | 与改动前相同，返回默认值 |
| `xirang config check`、`xirang update` | 仍报告 `CONFIG_FILE_MISSING`，不创建配置 |

另外核对：

- 上表中每次报告 `CONFIG_FILE_MISSING`，都先提示从 Git 或备份恢复，再说明确实没有过配置时运行 `xirang setup`。
- 恢复 `config.yaml` 后，读取挂接点和指导成功。
- 只有 `config.yml` 时，按该文件正常读取。
- 配置文件存在但不可读、无法解析或不是映射时，诊断与改动前相同，不当作缺失。
- 配置完好时，各挂接点和各项指导的输出与改动前相同。
