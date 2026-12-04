## Why

Apply 曾把位于 Change 目录外、但已绑定到当前 Change 的设计记录当作待确认改动，导致建分支前重复询问。本次一并约束 Explore 提示词中的非必要示例，并隔离 `validate` 测试项目，避免仓库文件监听干扰和并发测试共享目录。

## What Changes

- Apply 使用当前 Change 的 Record 绑定关系划定初始基线范围，仅对剩余未提交路径请求裁决。
- 本项目 Explore 在拟写 Agent 提示词时仅保留对理解规则有必要的例子。
- `validate` 命令测试用系统临时目录中的独立项目，保留现有测试行为与断言。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `branch-isolation`：更改新分支和当前分支的初始 dirty-state 门禁范围。

### Architecture Source

#### Added Elements

None

#### Modified Elements

None

#### Removed Elements

None

#### Architecture Relations

None

## Impact

- `guidance/skills/apply-change.md` 和生成的 Pi Apply skill。
- 本项目 `.xirang/config.yaml` 的 `stageRules.explore`。
- `test/commands/validate.test.ts` 的模拟项目夹具；不改变 CLI、NvimTree 配置或 worktree 迁移流程。
