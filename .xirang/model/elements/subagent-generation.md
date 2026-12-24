---
entity: element-declaration
identity: subagent-generation
kind: capability
parent: agent-workbench
definition: "Subagent 制品是为 Reviewer、Optimizer 和 Experimenter 生成的 Agent 工具原生角色文件。它让各角色在独立上下文中取得职责、权限和交付要求，并保留用户为角色选择的 LLM。生成角色文件与发起委派、执行任务是不同的事情。"
---

## Contract

### Section: 角色文件与独立上下文

`xirang setup` 和 `xirang update` 随 skill 一起为支持原生 Subagent 的工具生成 `xirang-reviewer`、`xirang-optimizer` 和 `xirang-experimenter`。角色和文件名按这份名单登记，不从目录内容或名称模式推断。安装位置、格式和不支持角色文件时的处理见 [Agent 工作台](element:agent-workbench)。角色不是用户的阶段入口，生成文件不执行委派。

各工具按自己的格式提供角色名称、描述与提示词。指令中的文件引用遵循[项目内的路径规则](element:results-and-diagnostics)。三个角色共用一份委派职责说明。即使没有项目术语表，也能从各自的文件辨明自己是接受委派的 Subagent，Agent 是委派方。各角色按[职责边界](element:subagents)行动和反馈，读取本角色的挂接点，按本角色的协议交付。工具专属调用方式不改变字段含义和权限。

- Reviewer 和 Optimizer 的文件直接包含与 common 同源的公共基础正文。文件中不含任何加载 `xirang-common` 的指令，包括按路径加载，也不含只供 Agent 使用的阶段选择、用户授权和回合推进规则。更新公共基础时三者同步变化。
- Experimenter 的文件不含公共基础，直接写出所需的全部规则。
- 角色描述按[工作指导](element:guidance)说明新委派和接续所需的信息。Reviewer 和 Optimizer 分别取得与审查和优化意见导入要求一致的交付格式。

### Section: 工具可用性与角色权限

Reviewer 的文件不设专属工具白名单，不禁止编辑或写入工具，也不设只读沙箱。Claude Code 和 Pi 不写限制性 `tools`，OpenCode 允许 `edit`，Codex 使用与可写 Agent 相同的工作区沙箱。

工具可用不扩大[Subagent 的权限](element:subagents)。[Reviewer](element:reviewer) 仍按只读职责审查，不能因为能写入就代为修正。

### Section: 保留角色选用的 LLM

模板只有明确指定了 `inherit` 以外的值，才在文件中写入 `model`。首次生成未选定 LLM 时省略该字段。更新时按文件格式解析已有设置。已有 `model` 为 `inherit` 时不输出该字段。用户明确选用其他 LLM 时保留其选择，其余受管内容按模板刷新。

保留以重新解析后的值相等为准。控制字符仍是原来的字符，美元符号的个数不变，不把转义写法本身当成值。

### Section: 受管边界与中断恢复

安装和更新按[工作台的同步规则](element:agent-workbench)保护同名非受管文件。清理已登记的角色文件时，核实文件归属和受管文件头等依据。

有明确受管依据的旧版文件、仅剩受管文件头或正文被截断的文件可以恢复。Codex 文件末尾生成的字段写入中断时，若前面的设置可解析，就保留完整设置中的自选 LLM 并恢复正文。前面的用户设置损坏时，普通和强制更新都拒绝猜测或覆盖，文件保持原样。

### Section: Key Examples

#### 新委派和接续同一编号

在四种支持角色文件的工具中，Agent 新委派审查或优化时，原始项目根、Change 名 `demo` 和委派编号已足够。Reviewer 可以另获相关背景，但仍从审查上下文取得审查对象并独立核实。Optimizer 从优化上下文取得授权。

原优化委派 7 未交付，Agent 请另一位 Optimizer 接续，明示恢复并说明进展和下一步。接手者沿用 7 核实现场。同样的现场不改变普通新委派的启动条件。

#### 同时更新 Apply 和两个角色

所选工具已有受管的 Apply、Reviewer 和 Optimizer。更新后，Agent 在实施、处置发现和优化时都能取得现行指导。整个 Agent 工作台，包括两个角色的入口，都不依赖受管的旧指导。两个角色的交付格式与 CLI 一致，用户为角色选择的 LLM 和同目录未登记的参考文件保持原样。

#### 不同写法表示同一个值

Codex 的 `xirang-reviewer.toml` 使用下列任一种写法，更新后 `model` 都解析为 `gpt-5`：

```toml
model = 'gpt-5'
```

```toml
model = "gpt-\u0035"
```

```toml
"model" = "gpt-\U00000035"
```

```toml
model = """
gpt-5"""
```

Codex 的 `model = "vendor/model$$$$preview"` 和 Pi 的 `model: "vendor/model$$$$preview"` 更新后都保留四个美元符号。Codex 的 `model = "vendor/model\b\u007f"` 保留退格和 DEL；Pi 的 `model: "vendor/model\b\u0000"` 保留退格和 NUL。

#### 截断的是生成字段还是用户设置

Codex 受管文件前面的设置完整，末尾生成的字段在字段名、起始引号、采用 CRLF 的正文或结束符中途截断。更新恢复正文，已有的自选 LLM 不变，原本没有自选 LLM 也不从截断内容中补出设置。若未闭合的是用户 `model` 值的引号，两种更新都失败并保留原文件。
