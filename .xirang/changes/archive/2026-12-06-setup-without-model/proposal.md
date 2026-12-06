## Why

安装工具时，用户可能尚不能表述项目定义。强制填写并把它固化成 `project.root`，会让第一次正式建模先处理安装留下的身份冲突。

## What Changes

- **BREAKING**：安装不收集项目语义，不接受 `--project-definition`。setup 不写模型；正式模型按内容读取，Git 未检出空分区目录不影响有效性，不再要求 `.gitkeep`。
- clean Build 和首个 Change 均可从无预设语义的工作区建立首个完整模型。首次形成和恢复时，已有 CLI 查询在实际遇到未建模状态时给出下一步；已有模型的项目不多读首建说明、不多跑检查。模型有效性、用户授权与归档质量门禁保留。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `workspace-init`：安装、旧参数拒绝及已有工作区保护。
- `workspace-init-update`：工作区与模型分别初始化。
- `project-tooling-configuration`：工具环境就绪不代表模型存在。
- `candidate-commands`：clean 空起点、current 保留、首个唯一根及中断恢复的受管路径前提。
- `semantic-model-build`：首次 Build 与重新构建时的 clean 起点。
- `confirmed-design-record`：首次 Change 的无模型基准快照。
- `design-record-operations`：首个 Change 的记录写入、结构解析及 drift。
- `deterministic-operations`、`arch-search`：由已有 CLI 入口区分未建模、模型损坏和有效模型中的未命中；记录校验及首次交付保留门禁；请求 Candidate 比较时使用同一有效基准。
- `artifact-workflow-commands`、`status-command`：已选择 Change 的状态查询按需指明目标读源，与就绪、覆盖和授权分开。
- `explore`：尚未建模时依据项目证据探索并记录确认。
- `propose`：首个 Delta 按空基准表达完整模型。
- `semantic-model`、`hierarchical-elements`、`semantic-validation`、`project.root`：四个逻辑分区与统一的空模型、非空模型唯一根规则。
- `arch-outline`、`arch-snapshot`：可读空模型的成功结果与实际错误分开。
- `web`、`xirang-projection-service`：空态与独立来源可浏览；缓存由语义文本重建，不依赖磁盘回滚；首屏、投影与比较只消费已验证且已发布的快照，显示当前可用性和实际失败；文件导出保持当前所选模型中的完整 View。
- `semantic-delta`：从无正式模型的起点解析首个 Delta。
- `validation-commands`：首次 Change 校验与预览共享同一基准。
- `skill-generation`：日常工作面使用通用读源规则，不分阶段重复首建流程。
- `apply`：首次进入及恢复时复用状态查询给出的读源，以经校验的目标实施。
- `change-sync`：首次建模、基准复核与失败回滚。
- `change-closure`：交付首个模型与失败的可恢复状态。
- `change-archive`：首个 Change 的交付或放弃。

### Architecture Source

#### Added Elements

None

#### Modified Elements

- `workspace-init`：定义限于建立工作区，不承担正式模型骨架的创建。

#### Removed Elements

None

#### Architecture Relations

None

## Impact

涉及 setup 参数、Candidate 初始化、Record 的缺失基准、目标模型编译、Browser 投影及归档回滚，以及引用这些入口的工作面和调用方。现有正式模型无须重写。不改变普通 update、Kind 或契约格式，不新增 View。
