---
operation: MODIFIED
entity: element-declaration
identity: delivery-validation
kind: capability-specification
parent: realization-process
title: Delivery Validation
definition: Delivery Validation 是息壤仓库自身的交付验证能力。它界定版本化 Nix 包和开发环境、根测试套件的执行和结果判定、跨平台验证工作流及相应声明的一致性，供贡献者判定当前版本的交付依据；不定义使用息壤的其他项目如何组织验证。
---

## ADDED Sections

### Section: Scope and Non-goals

本仓库 SHALL 提供与当前源码一致的根 Vitest 全量和定向验证，以及独立的适配器验证。浏览器和 vendored LikeC4 有各自的验证入口；根套件仍覆盖本项目的 View 运行时与 LikeC4 集成。

### Section: Business Logic

#### 选择功能范围

根套件 SHALL 以实际发现的测试文件为准，每个默认文件按主要行为恰属一个功能组，跨层文件不重复分配。Windows、macOS 和 Linux 按平台路径定位，项目根相对位置相同的文件具有相同归属。功能组与资源档位相互独立。

| 组名 | 主要职责 |
|---|---|
| `semantic-model` | 模型、解析、校验与语义差异 |
| `change-lifecycle` | Candidate、Delta、通用写回、Record、Archive、Quality、Exchange 与工作区流程 |
| `project-tooling` | 项目配置、安装更新、hooks 与工具同步 |
| `architecture-view` | 架构查询、LikeC4 集成与 View 运行时 |
| `agent-work-surface` | 模板、skills、提示词与 UI |
| `cli-and-utilities` | CLI 入口与输出、补全及通用工具 |

`pnpm test` 默认覆盖全部六组，包括编辑器无关的写回机制和真实 CLI 管道，不探测或启动 Neovim。`pnpm test:group <group...>` 对一个或多个组取并集去重。保留 Vitest 文件和测试名筛选，以及 `pnpm exec vitest run`、watch、UI、coverage 与 LikeC4 专用入口的独立用途。`pnpm test:nvim` 只选择 Neovim 适配器，显式验证一次实际 headless `:write` 路径。Windows 专项选择同时保留通用协议和适配器验证。

#### 准备当前产物

全量和依赖编译产物的选择 SHALL 在任何消费者启动前，按当前源码一次完成完整核心类型检查、编译及所需修复模板准备。两档共享当次结果，包括间接读取修复模板的源码入口。准备不依赖某个测试先执行，不再重复等价的类型检查，不为此重建 LikeC4。纯源码定向选择无需为无关入口编译。

#### 资源与结果

每个默认文件 SHALL 按实际资源行为分至一档。纯逻辑和少量局部文件操作归轻档；额外 CLI、Git、嵌套 Vitest、实际 LikeC4、密集安装发布与文件操作、监听恢复等重负载归重档。以文件为单位保持 forks 隔离，测试与 hook 超时各 30 秒，teardown 超时 3 秒。

按选择先轻后重，两个档位不并行。可用逻辑 CPU 数为 C 时，默认 worker 上限分别为 `max(1, min(C, 8))` 和 `max(1, min(C, 4))`，显式正整数 `VITEST_MAX_WORKERS` 覆盖两档。全量成功要求完整选择、准备成功和两档均通过；定向结果只证明选中范围。平台或能力所限的跳过须与通过区分。

开发中按受影响功能组验证，跨组契约覆盖全部相关组，完整改动集进行一次全量验证。判断套件性能改善时，SHALL 在隔离环境以优化起点同条件全量作对照，比较命令启动到退出的墙钟，包含命令内准备与调度；说明版本、环境、范围变化和跳过，结合进程树同时内存、CPU 与文件系统竞争、稳定性及有效覆盖判断。只有改善明确且必要验证未削弱或移出计时才能判为提速。

### Section: Edge Cases and Exception Handling

根套件 SHALL 明确区分合法定向子集、选择错误和执行失败：

- 组选择缺名、含未知组、筛选后总集为空、默认文件遗漏或多重归属、缺失或冲突的资源归类均失败，新增文件不能静默漏跑。定向结果仅一档非空时跳过空档。
- 缺失或过期产物须按当前输入准备；类型检查、编译或模板准备失败即阻断消费，不使用旧输出。任一应跑档失败或异常终止均不得返回成功，已有成功结果和退出清理不能掩盖失败。
- 性能差异与环境、准备条件差异或运行波动不可区分时，结论为证据不足。单个进程的最高内存不代表同时占用，不以固定秒数或跨机器统一内存值代替比较。

### Section: Key Acceptance Cases

以下情形 SHALL 能区分完整覆盖、合法定向执行与无效结果。

#### Acceptance Case: 跨组与单档

同时选择 `change-lifecycle project-tooling change-lifecycle` 时，每个入选文件只执行一次，其余组不执行。再用文件或名称筛选只命中轻档，轻档通过即可判该次定向成功。组列表含未知名或两档均无匹配时失败。

#### Acceptance Case: 路径、隔离与覆盖值

Windows 上 `test\core\expected-model-writeback.test.ts` 与 POSIX 上对应位置均归 `change-lifecycle`。16 个可用逻辑 CPU 时两档上限依次为 8、4，2 个时均为 2，1 个时均为 1。16 个时显式设为 2 或 1，两档均采用指定值。轻档通过、重档异常终止，全量失败。

#### Acceptance Case: 新文件未被选中

新发现的默认文件没有主组，或同时进入两个主组，即使已选文件均通过，全量也失败并指出该文件。重复指定同一组不构成重复归属。

#### Acceptance Case: 旧构建与缺失模板

旧 CLI 可运行但源码已有类型错误，依赖该 CLI 的单组和全量均失败，不得用旧 CLI 得到通过结果。修正后，删除编译产物并修改修复模板再启动，首个消费者即使用当前输入生成的结果，两档不彼此改写。

#### Acceptance Case: 编辑器可选

没有 Neovim 的环境仍能完成默认通用 stdin 成功和失败验证。显式选择适配器时，通过 Neovim 的 `:write` 保存受支持的修改并能重读；只跑通用协议不证明这一结果。

## MODIFIED Sections

### Section: 版本化 Nix 交付面

Nix flake SHALL 为 package 和默认开发 shell 提供固定的 Node.js 与 pnpm 工具链，从锁定的 pnpm dependency closure 构建当前 `package.json` 版本。

### Section: 跨平台 GitHub 验证

pull request 或 main 分支 push 触发的 GitHub workflow SHALL 在 Linux、macOS、Windows 各自以固定的 Node.js 与 pnpm 版本运行 root install、lint、build、tests、browser tests，以及 vendored install、typecheck、tests、build。

### Section: 交付声明跟随可执行配置

交付文档与契约 SHALL 只描述版本化 flake、测试入口和工作流实际提供的包、任务、命令、平台和工具版本；配置增删或改变这些内容时在同一 Change 内调和对应声明。
