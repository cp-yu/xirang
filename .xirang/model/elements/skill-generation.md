---
entity: element-declaration
identity: skill-generation
kind: capability
parent: agent-workbench
definition: "Skill 是安装到 Agent 工具中的入口指导。公共入口提供各阶段共用的依据和 Agent 的行动规则，阶段入口说明当前工作并指向按需读取的专项指导。Subagent 在独立上下文中使用自己的角色文件。"
---

## Contract

### Section: 公共入口与阶段入口

[Agent 工作台](element:agent-workbench)为每个入口登记并生成一份 `SKILL.md`，共七份。按[工作指导](element:guidance)的分工，common 包含公共基础和 Agent 部分，Change Lifecycle 的各阶段和 Build 各有一份入口指导。各工具的 skill 与源指导在协议、进入与停止条件、禁止的操作上保持一致，不能用措辞、标题次序或文件内容逐字相同代替核实。

### Section: 文件头的值

文件头中的 `name`、`description`、`license`、`compatibility` 和 `metadata` 中的各项值都写成合法的 YAML 字符串。无论字段是否含特殊字符，安装和更新后的值经 YAML 解析都与模板值相同。

### Section: 编写 Semantic Delta 的入口

Propose、Snack 和共用的 Semantic Delta 写作入口都以 `semantic-delta` 标识完整的 Semantic Delta，读取项目根目录下的[专项指导](element:shared-references) `.xirang/references/artifacts/semantic-delta.md`。制品依赖、完成状态和这份指导中的 `semantic-delta.before` 挂接点使用同一标识。

### Section: 挂接点的位置

各阶段和 Build 的 skill 在入口处按[工作台的统一规则](element:agent-workbench)生成各自的 `.before` 读取指令。其他显式读取位置和空点的处理见[挂接点表和读取规则](element:extensions)。

### Section: Key Examples

#### 描述包含 YAML 特殊字符

模板的 `description` 含 `sync:`、双引号或换行。运行 `xirang setup` 或 `xirang update` 后，解析文件头得到原来的完整描述，冒号不会把它拆成键和值。

#### 只配置一个完成后的挂接点

项目只启用 Git 扩展，只配置 `apply.after`。更新后 Apply 入口仍有 `apply.before` 的读取指令；完成指导在判断完成后、总结前有一条 `apply.after` 读取指令。Explore 入口、`explore/summary.md`、Reviewer 说明和 `artifacts/design.md` 也各有本处的读取指令，合法的空挂接点返回空。
