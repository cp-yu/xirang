# Xirang 自优化高价值行动蓝图（跨五次 Change 复盘综合）

本文综合 `docs/reflection/` 已沉淀的全部五次复盘（`2026-12-09` 至 `2026-12-15`，含 `review-convergence` 的代码与审查证据），跳过单次事件的局部修补，直接给出：**共性根因模型、四项代码级最小手术方案、三个可直接进入 `xirang-explore` 的高 ROI 候选 Change、防过度工程护栏，以及可度量的验证指标**。

---

## 一、跨五次复盘的四个结构性根因

把五次复盘放在同一条时间线上看，反复出现的问题并非偶然失误，而是四个反复放大的结构性错配：

| 结构性根因 | 跨 Change 重复证据 | 本质代价 |
|---|---|---|
| **1. 职责错位：把可确定性检查的约束留在提示词，把该人决策的边界留给门禁** | `12-11` `changed-files` 未拦 FAIL 靠 Optimizer 指导兜底；`12-12` `candidate status` 绕过 symlink 校验；`12-15` 协议版本错配直到子 Agent 启动才撞车，而 `design.md:397` 不可达实验与有界归属范围却靠 5–6 轮全审 FAIL 才逼出用户裁决 | 廉价的静态错误拖成昂贵的子 Agent 空跑；人类一句话能定死的边界拖成多轮返工 |
| **2. 点修补惯性：按 Reviewer 单个反例打补丁，未对状态空间建模** | `12-09` 漏掉“已提交直接送审”入口；`12-12` 轻量修订漏查未改文件缺口；`12-14` 连续 7 轮 FAIL（r61–r74）全在格式诊断跨入口泄露；`12-15` R1–R8 连续 4 轮集中在 Exchange 归属判定，修一处破一处 | 每轮局部 PASS、换人全审继续 FAIL，形成“打地鼠式收敛” |
| **3. CLI 机器契约滞后于 Agent 消费习惯** | `12-09` `status` 漏报 Required Corrections；`12-15` `validate --change --json` 无预览通过时 stdout 0 字节、`--strict` 把已授权跳过视同失败、`configVersion` 每次注入整段修复指导、154 个测试文件在 `maxWorkers<=2` 下全量超时且无分层脚本；同日本机更新再撞上 npm folder 安装无条件执行 `prepare` 且 `--ignore-scripts` 无效，npm 生命周期环境下 pnpm 依赖检查因无 TTY 拒绝清除 likec4 modules（`ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`） | Agent 不断编写一次性胶水脚本绕坑，或长期背负无效告警噪音与“全量未通过”免责声明；每次本机更新都要重新摸索安装路径 |
| **4. 行为验证资产缺少按能力索引的可复用层** | `12-09` 改结论条件需重建配对检出；`12-14` 设计的 r67/r47 对照实验在 `12-15` 撞上环境与策略限制；有效样本（catalog #3/#4）按轮次存放而非按能力索引，险些被遗漏 | 行为回归验证成本极高，容易陷入“要么测不动、要么靠主观放行”的二选一 |

**核心结论**：Xirang 的下一阶段自优化，最高杠杆不在继续加长提示词，而在**把确定性边界前移到 CLI、把状态空间建模前移到修补前、把可验证性前移到 Propose**。

---

## 二、四项代码级最小手术方案（高确定性、立即可估）

以下四项均已定位到当前代码真实入口，改动面收敛，收益立即作用于此后每一次 Xirang 开发循环。

### 手术 1：统一 `validate --json` 输出并分离“授权跳过”警告
- **现状定位**：
  - `src/commands/validate.ts:244-255`：`printReport` 仅当 `report.issues.length > 0` 时向 `stderr` 打印 `{ id, type, issues }`，仅当 `--preview` 开启时向 `stdout` 打印 diff JSON。调用 `validate --change <id> --json` 且无问题时 `stdout` 与 `stderr` 均为空；有警告时 `stdout` 为 0 字节，直接解析 stdout 必报 `JSONDecodeError`。
  - `src/commands/validate.ts:219-221, 233`：`--strict` 对所有 `warnings > 0` 一律设 `valid = false`、退出码 `1`，未区分“仅由用户已授权跳过目标引起的覆盖警告”与真实未覆盖缺口。
- **最小目标契约**：
  1. `--json` 模式下始终向 `stdout` 输出单个确定性 JSON（如 `{ id, type, valid, strict, issues, preview? }`），不再把结构化报告拆散到空 stdout 与 stderr。
  2. 为覆盖警告增加显式来源分类（如 `origin: 'skipped-goal' | 'active-gap'` 或等价字段）；默认 `--strict` 对 `active-gap` 失败，对纯 `skipped-goal` 保留完整可见诊断与摘要计数，由明确策略决定退出码，避免严格模式因合法跳过长期失效。
- **验收标准**：无警告/仅跳过警告/有真实警告/有错误四种场景下，`validate --change <id> --json` 的 `stdout` 均可被 `JSON.parse` 直接消费，且退出码与 `valid` 严格一致。

### 手术 2：区分“已退役保留配置键”与“未知拼写错误”
- **现状定位**：
  - `src/core/project-config.ts:144` 已将 `configVersion` 列入 `reservedPrefixes`，说明代码明确知道它是已退役字段。
  - 但第 356 行校验对象键时直接落入 `Unknown field configVersion, possible spelling mistake`，并在第 400–402 行附带完整的 `projectRepair`（第 259–261 行）与修复模板路径。结果是每次运行 `hooks`、`status`、`quality` 都在诊断输出中重复倾倒整段修复指导。
- **最小目标契约**：
  1. 将 `reservedPrefixes` 中的已退役键与真正未知键分流：前者输出单行 `CONFIG_DEPRECATED`（或降噪告警，提示在 `xirang config check` 中查看详情），不随每个只读命令重复输出完整 `Agent prompt` 与 `Template` 路径。
  2. 仅在 `xirang config check` 或阻断型错误（`CONFIG_UNREADABLE` / `incompatibleFields`）时输出完整 repair 载荷。
- **验收标准**：含 `configVersion: 3` 的项目运行 `status` / `hooks` / `quality status` 时不再注入多行 repair prompt；运行 `config check` 仍给出完整可操作迁移指引。

### 手术 3：委派协议版本握手 + Schema 升级只读锚点
- **现状定位**：
  - `src/core/shared/subagent-generation.ts` 生成 `.pi/agents/xirang-{reviewer,optimizer,experimenter}.md` 时未写入可机读的 `qualityProtocolVersion` / `schemaVersion` 标记。
  - `src/core/quality/assignments.ts:47-54` 与 `src/core/quality/protocol.ts` 在创建委派时不检查当前仓库已生成工作面与 CLI 的协议版本是否一致。
  - `src/core/quality/engine.ts:118` 拒绝旧版 Quality schema 并保持原件不动，但人工归档到 `.xirang/exchange/<change>/history/` 后，Git 中缺乏指向该旧原件的只读审计记录。
- **最小目标契约**：
  1. **握手**：生成角色工作面时嵌入确定性协议版本标记（如注释或轻量元数据 `xirang-quality-protocol: 7`）；`workspace review-check --assign` / `opt-check --assign` 在创建委派前核对当前检出已生成的对应角色文件版本（若存在），不匹配直接返回 `PROTOCOL_VERSION_MISMATCH`，并指明 CLI 版本与工作面版本差异。
  2. **只读历史锚点**：为 `quality baseline` 增加显式、非默认的旧记录交接选项（如 `--legacy-archive <relativePath>`），在校验旧文件确实存在且可读后，于新版 `.quality.json` 写入只读 `legacyHistory` 元数据 `{ schemaVersion, sha256, archivedPath, recordedAt, note }`。CLI 永不将其当成新版已导入意见，仅用于 Git 可追溯审计。
- **验收标准**：混用旧工作面与新 CLI 创建委派时在启动子 Agent 之前即被拦截；带锚点的新版 `.quality.json` 仍严格保持 `reviews` 仅含真实新协议委派。

### 手术 4：建立确定性的分层测试基线
- **现状定位**：
  - 仓库已有 154 个测试文件，`vitest.config.ts` 将默认并发保守设为 `Math.min(2, Math.max(1, cpuCount))`，导致 `pnpm test` 在 60 秒内无法完成；`package.json` 缺少介于“手工选文件”与“全量超时”之间的标准回归命令。
- **最小目标契约**：
  - 在 `package.json` 增加三层稳定脚本：
    - `test:fast`：纯核心单元与契约解析/校验测试（目标 `< 15s`，覆盖 `test/core/` 非重型子集与 `test/utils/`），作为每次小修必跑门禁。
    - `test:workflow`：CLI 命令与关键状态机集成测试（`test/commands/`、`test/integration/workspace-baseline.test.ts`、`exchange.test.ts`、`archive-workflow.test.ts` 等，目标 `< 35s`），作为 Apply 送审前必跑基线。
    - `test:full`：完整套件（显式放宽超时或在 CI/释放前运行，并统计最慢前 10 个测试文件用于后续削峰）。
- **验收标准**：`test:fast` 与 `test:workflow` 在本机默认配置下稳定在各自时限内全绿完成，Reviewer 与主 Agent 不再手工拼凑易遗漏的测试文件列表。

### 手术 5：固化“打包 → tarball 安装 → likec4 运行时部署”的本地更新路径
- **现状定位**：
  - 2026-12-15 本机更新实测：`npm install -g .` 与 `npm install -g --ignore-scripts .` 都会无条件执行 `prepare`（`node build.js`）；在 npm 生命周期环境下，pnpm 的依赖状态检查要清除 `likec4/node_modules` 时因无 TTY 直接中止（`ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`），两条路径都倒在 likec4 重建。
  - 仓库已有正确流程（`scripts/test-packed-install.mjs`）：`pnpm build` → `pnpm pack` → 从 tarball `npm install`（tarball 安装不触发 `prepare`）→ `pnpm --dir likec4 --filter xirang-likec4 deploy --legacy --prod` 替换运行时。12月12日 的旧全局副本缺 likec4 运行时（`arch` 命令一直不可用），说明上次本机安装同样没走完这套流程。
- **最小目标契约**：
  1. 把打包安装流程固化为一等命令（如 `pnpm run pack:local-install` 或独立脚本），封装 pack → tarball → 全局安装 → likec4 deploy → 验证（schema 版本、命令面、likec4 `mode=dist`）。
  2. 在 `xirang-release` 指导的“本机更新”小节写明：npm folder 安装连 `--ignore-scripts` 也会执行 `prepare`，必须走 tarball；likec4 运行时部署不可省略，否则 `arch` 命令静默不可用。
- **验收标准**：新流程可在无 TTY 的自动化环境中一次成功更新本机 CLI，并输出与 2026-12-15 手工验证等价的检查结果（v6 记录被拒、v7 命令面、setup 产出角色文件、likec4 `mode=dist`）。

---

## 三、三个可直接启动 `xirang-explore` 的高 ROI 候选 Change

按 **ROI / 实施风险 / 依赖顺序** 排序，建议分批推进，不要揉成一个巨型 Change（避免重演单一 Change 含 21 个目标、跨 372 条 Delta 的验证负担）：

### 候选 1：`cli-agent-contract-hygiene`（优先度 P0，纯确定性、低风险、高立竿见影收益）
- **范围**：手术 1（`validate --json` 与授权跳过分层）+ 手术 2（`configVersion` 退役字段降噪）+ 手术 4（分层测试脚本与慢测清单）+ 手术 5（本地更新路径固化，含 release 指导补丁）。
- **为何最先做**：零角色行为实验依赖，全部可由确定性自动化测试闭环，且完成后立即降低后续所有 Change 的上下文噪音与验证成本。
- **预计体量**：小到中型 Change（4–6 个目标）。

### 候选 2：`quality-protocol-handshake-and-lineage`（优先度 P1，中低风险、解决自举与升级痛点）
- **范围**：手术 3（工作面协议版本标记 + 委派创建前握手校验 + `quality baseline` 旧历史只读锚点）。
- **为何第二做**：直接消灭 `review-convergence` 中“子 Agent 启动后才撞协议冲突”和“Git 丢未提交旧意见追溯”的两类硬伤，为后续 Xirang 自我升级铺平道路。
- **预计体量**：小型 Change（3–4 个目标）。

### 候选 3：`propose-verifiability-and-state-matrix`（优先度 P1，高流程杠杆、需小样本行为核验）
- **范围**：
  1. **Propose 可验证性闸门**：对依赖外部环境/特定模型/历史样本的验收条款，在 Formation 阶段强制核对“当前环境可执行性”并预先定义降级证据路径。
  2. **Apply 两轮阻塞分流**：同一 `QUESTION` 或证据缺口连续两轮未消解，强制切入用户边界裁决，禁止带着必败条款继续全审。
  3. **跨入口状态矩阵排查法**：在 `repeated-failure` 与初次故障处理指引中，对持久化/跨检出/权限类缺陷要求先列状态维度真值表再动代码；新增框架元数据必跑目录遍历清单检查。
  4. **Guidance 约束句自检**：单来源单句表达 + 最严字面读法复核。
  5. **行为证据能力索引**：建立轻量索引表（按“待验证能力”而非“实验轮次”检索，记录角色、工作面 SHA-256、样本输入、观察结论与不适用边界），避免重复跑实验或漏看已有样本。
- **为何第三做**：属于流程与行为层改造，需借助候选 1 的快速测试基线和候选 2 的协议保护，才能低成本做小样本行为对照。

---

## 四、不该做的事（防过度工程护栏）

从五次复盘的教训来看，以下方向看似“彻底”，实则会引入更大风险，应明确排除：

1. **不要做旧版 Quality 记录自动迁移**：旧 schema 与新协议的委派语义并不等价（如 v6 无独立 `assignmentId` 与 Exchange 目录）。强行自动转换会伪造历史结构；保留“拒绝自动迁移 + 只读锚点”才是正确边界。
2. **不要为解释性提示词加字面快照测试**：`review-convergence` 已明确验证，措辞测试既脆弱又拦不住语义歧义（如 G12）。测试应守住协议记号、禁止项与真实命令行为，措辞质量靠“单句单源 + 最严字面读法 + 独立 Review”把关。
3. **不要让 `--strict` 静默隐藏授权跳过**：跳过项必须保持可见可审计；要改变的是“合法跳过与真实未覆盖混为一谈”，而不是掩盖缺口。
4. **不要继续把单一自举 Change 做大到 20+ 目标**：目标过多会同时放大状态组合、审查耗时与跨版本切换摩擦。优先拆成 3–6 个目标的垂直切片 Change，每片闭环后再推进下一片。

---

## 五、自优化有效性的可度量指标

为了避免“改完提示和工具却不知道是否真有效”，后续三个候选 Change 落地后，在接下来 2–3 个真实 Change 中追踪以下 4 个客观指标（均直接取自 `.quality.json`、Git 历史与 CLI 日志）：

| 指标 | 定义 | 基线参考（`status-required-corrections` / `review-convergence`） | 目标方向 |
|---|---|---|---|
| **同机制二次返工次数** | 同一根因机制跨多轮 Review 连续触发 CRITICAL 的轮数 | `12-14` 格式诊断 7 轮；`12-15` Exchange 归属 4 轮（R1–R8） | 降至 `<= 1` 轮补齐 |
| **阻塞性边界裁决前置率** | 不可达验收条件或无界范围疑问在 Formation 或首次受阻时即解决的比例 | `12-15` 两项均拖至第 4–6 轮才裁决（0%） | `>= 80%` 在第 2 轮前收口 |
| **CLI 机器消费零摩擦率** | Apply/Review 过程中因 JSON 输出异常、协议错配或配置噪音导致的命令失败/重试次数 | `12-15` 发生空 stdout 解析失败、v5/v6/v7 委派撞车、全程配置噪音 | 归零 |
| **验证基线可复现达成率** | 无需手工挑文件即可在限定时间内跑完标准回归并写入证据的比例 | `12-15` 全量超时，依赖手工挑选 6/12 个文件 | 100% 通过 `test:fast` + `test:workflow` |

---

## 附：跨文档证据索引
- `docs/reflection/2026-12-09-rule-provenance-and-model-maintenance.md`：跨阶段入口漏检、Required Corrections 统计缺口、配对实验重建成本。
- `docs/reflection/2026-12-11-hook-extension-validation.md`：真实入口迁移验证、CLI 门禁与提示词错位、首次审查前明确有界范围。
- `docs/reflection/2026-12-12-apply-change-revision.md`：轻量路径漏检、只读命令绕过安全检查。
- `docs/reflection/2026-12-14-status-required-corrections.md`：连续全审 FAIL 统计（75 条去重意见、r61–r74 同机制复发）、修代码 vs 重定目标分流。
- `docs/reflection/2026-12-15-review-convergence.md`：协议版本混用、本地 Exchange 历史保存边界、目录打印实验 #3/#4。
- `docs/reflection/2026-12-15-review-convergence-self-optimization.md`：`review-convergence` 六项细化自优化点。
- 2026-12-15 本机更新：npm folder 安装 `prepare` 无视 `--ignore-scripts`，pnpm 无 TTY 清除 likec4 modules 中止；有效路径为 tarball 安装 + likec4 deploy（`scripts/test-packed-install.mjs`），旧全局副本曾缺运行时。
- 代码与状态锚点：`src/commands/validate.ts:219-255`、`src/core/project-config.ts:144,259-261,356,400-402`、`src/core/quality/engine.ts:118`、`src/core/quality/assignments.ts:47-54`、`src/core/shared/subagent-generation.ts`、`vitest.config.ts`、`package.json`。
