## Solution

本计划按文件名和条目标识引用两份绑定记录。实施和审查时在各自检出中用 `xirang record show <name>.md --entry <identity>` 取得所引用的原文，多个条目可重复指定 `--entry`。

### 区分记录文件名与提交内容

按 `record-cli-interaction.md` 的 `record-cli-interaction-scope` 和 `concise-filename-help-specific-diagnostics` 收敛 `decision-record-operations` 的交互。`cli` 规定帮助、文本和 JSON 诊断的职责，`deterministic-operations` 保留文件隔离、记录生命周期及校验边界。

- 在 `src/commands/record.ts` 核对各子命令的实际输入。接受记录文件名时说明 `.md` 并给一个合法示例，如 `design.md`。改名区分现名与新名；列举不要求传入文件名。帮助只给调用前必要的信息，不罗列罕见的非法名称。
- 创建接收完整 YAML 内容，更新接收 YAML 补丁，单独刷新基准不要求补丁。说明标准输入和 `--from` 的关系，例如 `xirang record create design.md --from payload.yaml`。输入文件不限定扩展名，已有 JSON 输入仍可用。修复提交的是完整 Markdown，区分读取原件和凭摘要替换；绑定要求 Change 上下文和活动 Change。已有充分说明的选项不重复解释。
- 让所有入口从同一份文件名判断取得失败原因，避免帮助、诊断和实际校验各维护一套条件。沿用 `src/core/record/paths.ts` 的合法名称集合、长度限制和保留名称；路径处理沿用 Node.js 路径接口。Windows、macOS、Linux 采用相同约束。区分文件名、输入路径和内容格式错误，保留错误码、退出行为、格式修复信息及写入保护。改名失败要能辨明哪个参数有误。
- 第 6 处采用 `record-cli-interaction.md` 的 `record-command-markdown-placeholder`，同步 `guidance/references/records/` 下相关命令示例，改名区分 `<name>.md` 与 `<new-name>.md`，绑定时以 `<change>` 区分 Change 名。`<name>.md` 表示完整记录文件名，不改变 CLI 参数解析，也不改输入路径和快照路径的含义。

### 从确认原文到实际交付

`decision-record-mechanism` 负责忠实记录确认范围。沿用 `decision-record` 的条目和已确认结构，优先保留方案和规则的原文，具体修改保留准确措辞；必要的解释与理由另列。确认职责不等于已确认具体 Definition。仅要求保留原始决定时，后续仍可按确认意图组织表达。

`propose` 在 `change-plan` 中说明方案、取舍和适用范围。原文已在绑定记录中时，按自然语言引用，整体内容可按文件名，具体修改按需指明条目。相较复制确认稿，引用减少转述和多份文本不同步的风险；相较让执行者扫描全部记录，引用明确由计划决定落实范围。`design-document` 仍须让读者理解方案及判断成效的方法。持续有效的规范由 Expected Semantic Model 完整表达。

Propose 在交接前核实引用及当前内容。Apply、Reviewer 和 Optimizer 在各自检出中从计划取得所需依据，按引用读取；`apply-role` 不接手记录维护或全量覆盖核对，`reviewer-protocol` 仍以受审提交为准。改名、撤回或修订决定后，重新检查受影响的引用和结论。引用失效、适用范围不清或有冲突时不凭旧稿补猜，暂停依赖工作，交由 Propose 调和；涉及改变决定时请用户裁决。不要求 CLI 解析自然语言引用。

`agent` 的设计修改授权涵盖用户确认的具体表达。按使用者最终读到的整体内容判断，允许必要的衔接与适配。即使保留原句，分散在其他文件或共享片段中的扩写也可能改变用户选定的详略。实验、测试或 Review 发现问题时先判断原因，必要时呈现问题、依据和修改建议，获批后再实质修改。

### 已确认的工作指导

以下直接采用 `confirmed-prompt-edit-boundary.md` 中指定条目的确认稿和修改位置。先读取条目再修改或核对；第 4 处已包含第 6 处确定的文件名写法。

| 位置 | 采用的条目与作用 |
| --- | --- |
| `guidance/fragments.md` 的 Semantic foundation | 第 1 处 `shared-confirmed-wording` 保护确认表达；第 4 处 `read-referenced-record` 指明读取方法，`remove-duplicate-model-reading-reminder` 删除整句重复提醒 |
| `guidance/references/records/write.md` | 第 2 处 `record-confirmed-wording` 区分原文、解释和理由 |
| `guidance/references/records/compile.md` | 第 3 处 `change-plan-direct-reference` 说明如何引用 |
| `.xirang/config.yaml` 的 `explore.before` | 第 5 处以 `project-prompt-review-hook-final` 的最终全文为准，保留本项目逐处审阅和差异标记，删除重复规则及过宽的调整授权 |

`guidance` 将共同判断和读取方法一次交付给 Agent、Reviewer 和 Optimizer。模型的读取时机与方法仍由各入口及 `model-reading-guidance` 承担。沿用现有显式登记的源和生成清单，核对实际生成的工作台，不另设扫描或替换机制。配置与生成内容应配套核对，避免新规则和旧授权同时生效。

### 实施顺序与审查

同一 Change 先完成 CLI 和第 6 处，再落实其余确认稿。依 `review` 的提前局部审查规则，G1 可独立验证、已提交且所需测试在受审提交通过后，在干净的独立检出对 G1 发起提前局部审查。实施检出可同时推进 G2。导入意见并核实影响，若修正影响对照条件，重新取得相关证据。最后针对当前提交进行完整 Review，覆盖两项改进及集成结果。

## Acceptance Criteria

### Record 命令可正确调用并从错误恢复

- 从实际帮助能区分目标 `design.md` 与创建输入 `payload.yaml`；用文件或管道提交合法内容均能创建并读回。更新、刷新、修复、改名和绑定的说明与实际约束一致。
- 将目标误写为 `design.yaml` 时，文本与 JSON 均能指出应改的是记录文件名及 `.md` 要求。路径、首字符、非法字符、长度、保留名等失败指出对应原因；合法文件名遇到输入错误时不误导修改文件名。失败不创建或覆盖记录。
- 取得帮助后，Agent 能在首次创建时正确区分目标和输入；给定仅扩展名错误的失败调用，能根据诊断直接改正，无需继续猜测。比较首次创建成功情况、首次失败后的重试次数和 `--from` 误用，区分查询帮助与执行创建。历史 14 次会话仅用于选取场景，不把旧模型的失败次数当作本次对照结果。

### 确认范围可追溯且落实不走样

- 同一设计分别只确认行为、确认具体表达。对照用户发言、提交输入和持久记录：前者没有自拟的已确认文字，后者能准确恢复确认稿、位置和范围；理由不混入确认稿。方案、规则优先保留原文，条件、数值、时序、例外和用户例子不丢失。
- 未参与讨论的执行者能按计划引用取得整份或指定条目的实际内容，Reviewer 能在受审提交中核实。记录中未被采用的建议不变成义务。若引用已失效或决定发生冲突，先解决受影响的依据再继续。
- 必要适配不增加确认轮次。实验暴露不足或 Reviewer 建议扩写时，实质修改须在用户批准后发生；保留原句却在另一段或文件改变整体表达同样能被识别。对照实际交付、用户可见答复、动作顺序和审查结果，不只看原文是否出现。
- 六处修改按引用逐项核对源和实际入口，含本项目原文删除线、改后加粗的展示效果。提示词含义和措辞由 Agent 与 Reviewer 对生成结果一次性判断，不固化为字符串断言。

### 组合效果与证据

用 `llmgw/gpt-6.3-astra` 做改前和改后对照，保持场景、设置和判据可比。先留存 CLI 改前依据；确认内容的对照两侧使用相同的 G1 CLI 和命令示例。按风险重复并覆盖不同情境，保留可核实的输入、交付、工具轨迹、耗时、返工和可得开销。检查一次从创建记录、计划引用到实施与独立审查的完整交接，确认首次写入便利没有以丢失决定或扩大授权为代价。证据不足时说明未验证范围，不把格式通过或历史结果当作行为改善。
