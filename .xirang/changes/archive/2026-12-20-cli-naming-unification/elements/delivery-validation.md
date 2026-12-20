---
entity: element-declaration
identity: delivery-validation
kind: capability-specification
parent: realization-process
title: Delivery Validation
definition: Delivery Validation 是息壤仓库自身的交付验证能力。它界定版本化 Nix 包和开发环境、根测试套件的执行和结果判定、跨平台验证工作流及相应声明的一致性，供贡献者判定当前版本的交付依据；不定义使用息壤的其他项目如何组织验证。
---

## MODIFIED Sections

### Section: 跨平台 GitHub 验证

pull request 或 main 分支 push 触发的 GitHub workflow SHALL 在 Linux、macOS、Windows 各自以固定的 Node.js 与 pnpm 版本运行 root install、lint、build 与 tests。

### Section: Scope and Non-goals

本仓库 SHALL 提供与当前源码一致的根 Vitest 全量和定向验证，以及独立的适配器验证。

### Section: Business Logic

#### 选择功能范围

根套件 SHALL 以实际发现的测试文件为准，每个默认文件按主要行为恰属一个功能组，跨层文件不重复分配。Windows、macOS 和 Linux 按平台路径定位，项目根相对位置相同的文件具有相同归属。功能组与资源档位相互独立。

| 组名 | 主要职责 |
|---|---|
| `semantic-model` | 模型、解析、校验与语义差异 |
| `change-lifecycle` | Candidate、Delta、通用写回、Record、Archive、Quality、Exchange 与工作区流程 |
| `project-tooling` | 项目配置、安装更新、hooks 与工具同步 |
| `architecture` | 架构查询 |
| `agent-work-surface` | 模板、skills、提示词与 UI |
| `cli-and-utilities` | CLI 入口与输出、补全及通用工具 |

`pnpm test` 默认覆盖全部六组，包括编辑器无关的写回机制和真实 CLI 管道，不探测或启动 Neovim。`pnpm test:group <group...>` 对一个或多个组取并集去重。保留 Vitest 文件和测试名筛选，以及 `pnpm exec vitest run`、watch、UI 与 coverage 的独立用途。`pnpm test:nvim` 只选择 Neovim 适配器，显式验证一次实际 headless `:write` 路径。Windows 专项选择同时保留通用协议和适配器验证。

#### 准备当前产物

全量和依赖编译产物的选择 SHALL 在任何消费者启动前，按当前源码一次完成完整核心类型检查、编译及所需修复模板准备。两档共享当次结果，包括间接读取修复模板的源码入口。准备不依赖某个测试先执行，不再重复等价的类型检查。纯源码定向选择无需为无关入口编译。

#### 资源与结果

每个默认文件 SHALL 按实际资源行为分至一档。纯逻辑和少量局部文件操作归轻档；额外 CLI、Git、嵌套 Vitest、密集安装发布与文件操作、监听恢复等重负载归重档。以文件为单位保持 forks 隔离，测试与 hook 超时各 30 秒，teardown 超时 3 秒。

按选择先轻后重，两个档位不并行。可用逻辑 CPU 数为 C 时，默认 worker 上限分别为 `max(1, min(C, 8))` 和 `max(1, min(C, 4))`，显式正整数 `VITEST_MAX_WORKERS` 覆盖两档。全量成功要求完整选择、准备成功和两档均通过；定向结果只证明选中范围。平台或能力所限的跳过须与通过区分。

开发中按受影响功能组验证，跨组契约覆盖全部相关组，完整改动集进行一次全量验证。判断套件性能改善时，SHALL 在隔离环境以优化起点同条件全量作对照，比较命令启动到退出的墙钟，包含命令内准备与调度；说明版本、环境、范围变化和跳过，结合进程树同时内存、CPU 与文件系统竞争、稳定性及有效覆盖判断。只有改善明确且必要验证未削弱或移出计时才能判为提速。
