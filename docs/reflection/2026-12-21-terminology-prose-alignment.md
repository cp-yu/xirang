# 验证要看角色实际能读到什么、调用实际输出什么

四种 Agent 工具的引用并集未报缺失，但首轮审查发现，Reviewer 和 Optimizer 只内联公共基础，不读 `common` 的 Agent 部分；`.xirang/references/cli/use.md` 虽已安装，两角色却都找不到入口。`e86c90ff6` 将入口移入公共基础；复审逐一核对 Pi、Claude Code、Codex、OpenCode 的 `common` 与两角色入口，新装和更新共 24 份：`common` 仍各有一处，两角色各从零处变为一处。息壤可以保留并集检查，但应按角色从实际安装入口验证其职责所需的参考指导是否可达，不把说明性措辞写入断言。

首轮审查还发现，两个损坏单元让同一修复提示和模板在文本与 JSON 中各出现两次。旧测试用与实现相同的 `formatLocatedIssue` 拼出预期，把重复也算对了。`b4eeaa2ea` 改为直接断言实际输出：分别核对提示和模板的次数，并逐条核对诊断及其已有的字段、行列和字节偏移。真实损坏输入覆盖同提示同模板、同提示不同模板；同模板不同提示靠测试注入，不算真实场景。验证聚合结果时，交叉改变去重的两项输入，才能区分各自正确去重和误删诊断或定位。

证据：本 Change 的 `.quality.json` 两轮审查，以及 `test/core/workflow-installation.test.ts`、`test/commands/output.test.ts`。
