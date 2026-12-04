## Context

本次按已确认的设计和同一 checkout 中的已实现改动回填制品。Record 是否属于当前 Change 由绑定确定，而不是由 Record 是否已跟踪或是否位于 Change 目录内确定。固定测试目录曾干扰文件监听；两个进程可能共享或清理同一夹具，但没有观察到因此导致的失败。

## Goals / Non-Goals

**Goals:** 明确隔离前的归属判断；减少 Explore 拟写的提示词中非必要的示例；隔离每个 `validate` 测试用例的模拟项目。

**Non-Goals:** 不改变 Git 隔离方式的选择、自动提交现有改动、改变 worktree 迁移规则、限制测试用例或验收案例，或修改 `validate` CLI / NvimTree 配置。

## Decisions

- **关键路径保证：已绑定 Record 不触发重复询问。** 新分支和当前分支共用 Apply Step 1 的门禁，复用其已读取的 `xirang status --change "<name>" --json`，不从文件名推断。两个原始案例分别涉及 `mega-change-quality.md` 和 `main-path-first-and-explore-efficiency.md`；除本次 Change 文件外只有本次已绑定 Record 时，不重新询问是否纳入，也不因此改选 worktree。若还存在未绑定或绑定到其他 Change 的 Record，询问只涉及剩余路径。核对这两种输入的路由和 Pi 投影；Apply 模板及语义一致性测试共 44 项通过，未实跑 Agent 对话。
- **关键路径保证：本项目 Explore 只保留必要示例。** 将“拟写提示词时，规则本身能说清就不举例；只有省略例子会让规则容易被误解时，才保留必要的例子。”放在 `.xirang/config.yaml` 的 `stageRules.explore` 首句后。选阶段配置而非修改通用提示词，因为这是本项目的 Explore 约束。`xirang config check` 通过，且 `xirang config project --select stageRules.explore --json` 能读回规则；这不证明 Agent 的实际执行效果。
- **关键路径保证：`validate` 测试的模拟项目逐用例隔离。** 复用 `candidate-init` 的 `fs.mkdtemp(path.join(os.tmpdir(), 'xirang-validate-'))` 做法，不保留仓库内的固定目录。每个用例派生自己的模型和 Change 路径，继续传 `cwd: testDir`，仅清理该用例的目录。一次验证在同一 checkout、同一个临时父目录并发运行两份测试，各通过 121 项，观察到 242 个不同的目录，结束后无残留，仓库根目录未出现旧目录。

## Risks / Trade-offs

- 提示词和门禁的文本核查不代表 Agent 实跑过相应分支，不为自然语言新增逐字匹配断言。
- 目录观测证据来自本机并发运行，不要求复现 NvimTree 的偶发告警。临时目录以 `os.tmpdir()` 和 `path.join()` 取得，不硬编码平台路径。
