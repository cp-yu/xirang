## Context

安装器与 clean Candidate 共用 `MODEL_FILE_MANIFEST`，所以只删除 setup 的写入仍会在 Build 中注入相同根和 Kind。Record 读写都假设 Change 一定有正式模型；归档准备另有“实际 Delta + Formal 没有 Element 即拒绝”的检查。单独放开其中任一入口，都不足以交付首个 Change。

## Goals / Non-Goals

**目标：** 工作区可以先安装，正式模型只在 Build 提升或 Change 交付时首次出现；两条路径都能从用户选择的根开始。

**非目标：** 不改变四分区、唯一根、根 Kind、契约格式或 Format 迁移；不迁移旧工作区或修改普通 update，不重构 Candidate/Record 的章节布局，不改变 Seal、quick、abandon 或用户确认权限。

## Decisions

1. **安装器不持有模型模板。** `setup` 只维护既有工作区和工具清单。旧参数不走交互、不提示后继续，在任何写入前失败并给出替代入口；内置帮助、示例和非交互调用不再把它当作安装前提。选填定义仍可能意外产生正式语义，因而不采用。重跑 setup 不补回已删除的模型单元，也不删旧项目的种子。
2. **区分 workspace、Formal 和 Candidate。** 判定先要求已初始化工作区；对受控 `.xirang/model/` 路径按既有安全检查区分“不存在”“存在且有效”“存在但不完整、不安全或不可读”。不以读到零个 Element 或零个文件代替目录状态，不创建标志文件和伪 Formal。空起点仅用于初始建模上下文；只读 Formal 查询继续报告缺失。clean 用公开入口 `xirang candidate init --from clean`，按已有 PARTITIONS 建目录；保留 `candidate.yaml`、`build.md`。current 和显式路径仍从实际授权来源初始化，不用 clean 隐式代替。Windows、macOS、Linux 均通过 Node.js path API 和已有目录常量解析工作区，不按路径分隔符或名称模式猜测归属。
3. **首个 Change 也能留下形成证据。** 沿用 Record 已有的 absent 基准表示，不伪造正式根。Record 的创建、序列化、重新读取、绑定、coverage、status 和 Apply 恢复必须理解同一基准：来源不存在时在记录内部解析结构，覆盖位置在 Expected 中解析，不能因 Formal 尚无这些对象而漏报或误拦。正式模型出现后按基准变化重查，不把旧凭据当成新基准的批准。共享指导用同一缺失/损坏边界，让 Explore 与 Propose 不绕过确认和验证。无需更改工具设置或引入新的 Record 类型。
4. **首交付走原有完整目标与事务路径。** 只在真正缺失时传入空实体集；用同一规则生成预览、校验和交付目标；有效目标仍需完整自洽且有唯一根。交付前重查目录状态及既有指纹：缺失变为存在（即使目录为空）也不是同一基准。保留现有写入与封存的同调用补偿；首交付需建全四分区，失败只撤销本次创建的文件和目录，不删预存内容。不额外承诺跨进程故障恢复或协调任意外部写入。

## Risks / Trade-offs

- **旧脚本误以为定义已保存** → 参数解析必须先于所有安装副作用；非零退出、诊断、目录及文件前后状态共同作为证据。
- **空起点被误用来修复损坏模型** → setup、Record、编译、交付不能一律将读取失败解释为不存在。分别用目录不存在、目录已存在但空、缺分区或损坏的现存单元检验；权限不可读不能降级为首次建模。
- **Formation 看似成功却无法实施或归档** → 同一个无模型工作区验证从记录、绑定、覆盖、Apply 入口状态到完整目标交付的连续状态；缺根、第二个根、未解析 Kind 必须拒绝。基线在准备后出现时拒绝覆盖；可捕获的封存失败应保留活动 Change，撤销本次目录，使重试不被自己的半成品阻塞。
- **clean 起点或既有项目被误清空** → 区分仅含工作元数据的 clean Candidate、补全后可提升的 Candidate，以及完整复制当前模型的 current Candidate。

## Migration Plan

调用方移除 `--project-definition`，将真实定义写在首次 Build 或 Change 中。已有项目不清理默认 Kind、根或契约。需要回退工具版本时遵循该版本的 CLI；不为此重写项目模型。

### 验证与测试维护

以公开 CLI 的首次 Build 和首次 Change 两条路径验收，不以文件清单相等代替成功建模。沿用 setup、Candidate init/validate/promote、Record 工作流和 archive 工作流套件：替换 setup 必须生成三种 Kind 的断言，以及 `test/core/archive.test.ts` 中“合法根和 Kind 也不得 bootstrap”的旧断言；保护现有模型与拒绝损坏模型的用例仍需保留。已有测试若用 setup 取得基准模型，应明确准备其需要的合法模型，而不是在测试工具中悄悄恢复 setup 种子。生成文案以入口和实际失败路径为证，不为解释性措辞建立快照。

### One-time Verification

在隔离工作区核对安装帮助、旧参数的无副作用失败及重复 setup 对已有模型无改写；检查文档、脚本和受管工作面没有继续要求旧参数或虚构根。用工作区实际文件与可复现回执检查两条首建路径，不把一次环境运行说成已在三个平台实测。
