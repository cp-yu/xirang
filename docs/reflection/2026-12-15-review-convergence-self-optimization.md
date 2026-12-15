# `review-convergence` 暴露的六项框架自优化点

本文补充 [2026-12-15-review-convergence.md](./2026-12-15-review-convergence.md)。前者记录自举升级时的协议错配与既有实验检索问题；本文拉通 `review-convergence` 从 `6d25ffbad` 到 `aa9038961` 的 7 轮 v6 审查、9 项 Required Corrections（R1–R9）与 1 轮 v7 整体审查，沉淀 6 项可直接用于 Xirang 自优化的改进点。

## 1. 在 Formation 与首次受阻时尽早拦截“不可执行”和“无界”条款

### 发生过程与证据
- **不可执行的验收条款拖累 5 轮审查**：`design.md:397` 最初要求在同模型、同输入与同起点下重演历史样本（r47、r68、r67→r72、r74）。这项证据缺口从 v6 Review #1（`bf804b5d6`）一路挂到 Review #6（`1b3f796e0`），直到代码实现清零、历史重演又撞上工具版本与策略限制后，才在 `d2d2399f7` 交用户重定范围。
- **无界范围疑问迟至第 4 轮才裁决**：Review #1（`bf804b5d6`）已通过 `QUESTION` 指出“保留的旧资料不得被同名新 Change 读取”存在有界（受管 CLI 检出）与无界（任意用户搬迁、删改或备份组合）两种读法。该问题延续到 Review #3（`ccd89d52c`）与 Review #4（`8bcdce788`）之后才与用户明确边界，放大了中间的跨检出返工。

### 建议改进
- **Propose 可验证性闸门**：写入依赖特定模型回放、跨平台原生环境或外部系统的高成本验收条款前，先核验最小执行条件是否可达；不可达时在 Formation 阶段就定好替代证据或显式降级边界，不留到 Apply 末期暴露。
- **Apply 阻塞分流规则**：同一 `QUESTION` 或证据缺口连续两轮未被消解时，暂停围绕该主题的代码返工，优先整理选项、代价与推荐交用户拍板，避免带着已知必败项重复发起全量审查。

## 2. 对跨入口不变量强制“状态矩阵”排查，而非逐个反例打补丁

### 发生过程与证据
- R1–R9 中有 **8 项（R1–R8）**集中在同一机制——跨 checkout / worktree / 升级遗留 / 归档历史的 Exchange 归属判定，并出现典型的“修一处露一处”链条：
  - `c21e7b085` 引入 `.change-instance-id` 解决同名认领，顺手引发空 Change 仅凭框架元数据即可交付（R2）与升级前无 ID 的旧 Change 无法委派（R3）。
  - `ccd89d52c` 修复 R1–R3 后，Review #3 指出无隔离记录时的 worktree 首次 baseline 写错根（R4），以及旧 pending archive history 阻断已归属目录（R5）。
  - `8bcdce788` 把 owner 移到原始根后，Review #4 又暴露提前 Review 检出缺少实施侧 UUID 核对（R6）、无 owner 遗留初始化漏查实施侧历史（R7）以及回执 marker 目录内含旧本地文件被误认领（R8）。

### 建议改进
- **跨入口故障先建有界状态矩阵**：对持久化、跨检出、权限或状态机类故障，首次修复前先列出关键状态维度组合（例如：检出类型 × 隔离记录有无 × owner 有无 × 归档历史位置 × marker 是否为空），对照表一次性补齐分支与回归测试，再提交复审。
- **新增框架元数据的下游清单自查**：凡引入 `.change-instance-id` 这类框架控制文件，强制排查所有枚举或判定 Change 目录非空/有效性的入口（创建、列表、校验、归档、复制），避免框架文件被当成用户制品。

## 3. 对齐“授权跳过”、`--json` 输出与配置诊断的 CLI 契约

### 发生过程与证据
- **授权跳过与 `--strict` 冲突**：用户明确授权跳过 G1、G20 后，`validate --strict` 仍因仅由这两项关联的 19 条覆盖警告将 `valid` 置为 `false` 并以退出码 `1` 失败（`src/commands/validate.ts:219-221, 233`），导致严格校验长期泛红，削弱真实回归的警报价值。
- **`validate --change --json` 成功态输出不稳定**：`src/commands/validate.ts:244-255` 仅在 `report.issues.length > 0` 时向 `stderr` 输出 JSON，仅在携带 `--preview` 时向 `stdout` 输出 JSON。不带 `--preview` 且通过时 `stdout` 为 0 字节，直接按 JSON 解析会触发 `JSONDecodeError`。
- **已退役配置键的持续上下文噪音**：`src/core/project-config.ts:144` 已将 `configVersion` 列入 `reservedPrefixes`，但第 356 行仍按 `Unknown field configVersion, possible spelling mistake` 输出 `CONFIG_WARNING`，且第 402 行每次读取配置或 hook 都附带完整 `projectRepair` 修复指令模板，反复污染 Agent 上下文。

### 建议改进
- **分离“授权跳过缺口”与“实质未覆盖”**：`validate --strict` 仍应完整列出跳过项供审计，但在结果结构与退出码策略上区分“仅来自已授权跳过目标的警告”与真实覆盖缺口。
- **统一 `--json` 输出契约**：所有支持 `--json` 的命令在成功且无警告时也向 `stdout` 输出确定性 JSON 对象（如 `{ id, type, valid, issues }`），避免空输出破坏脚本与 Agent 消费。
- **配置告警分级**：对 `reservedPrefixes` 中的已退役字段给出简洁的一次性迁移提示，与未知拼写错误和阻断型配置错误区分，不再每次调用都注入整段修复指导。

## 4. 为 Guidance 修改建立“字面最严读法”自检

### 发生过程与证据
- 为解决 R9（Optimizer 不得读取混合 Review/OPT 历史的原始 `.quality.json`），`1b3f796e0` 在 `guidance/agents/optimizer.md:29` 写下：`Read the Change Plan and relevant prior Opt deliveries only through the related array returned by Opt Context.`
- 集成测试证明了 `related` 只含 OPT 历史，而框架本身不鼓励为提示词措辞写脆弱断言；该并列限定歧义直到 v7 Review #1（G12）才被 Reviewer 指出，随后在 `aa9038961` 拆分为两句明确来源。

### 建议改进
- **提示词写作纪律**：修改 `guidance/` 中涉及输入、权限或禁止项的约束句时，遵守“单一数据来源单句表达”，避免 `A and B only through X` 的修饰范围歧义。
- **最严字面语义复核**：凡改动角色指导约束句，除核对四类工具生成结果外，补做一次“若受托 Agent 按字面最严含义执行，是否会阻断合法读取或导致停工”的检查。

## 5. 把自举升级的“协议握手”与“旧历史锚点”产品化

### 发生过程与证据
- **委派前缺少协议一致性检查**：在 `d2d2399f7` 上，全局 CLI 停留在 v5、冻结 CLI 为 v6、仓库内生成好的 `.pi/agents/xirang-reviewer.md` 已是 v7，导致 Reviewer 启动后才报告协议冲突并中止。
- **拒绝自动迁移后的 Git 历史断层**：`src/core/quality/engine.ts:118` 对旧版本 `.quality.json` 报错 `UNSUPPORTED_QUALITY_VERSION` 并保持文件不变，避免破坏原件是正确的；但将旧记录移至不受 Git 跟踪的 `.xirang/exchange/review-convergence/history/quality-v6.json` 后，位于 `d2d2399f7` 之后收到、尚未提交的第 7 条 v6 增量意见仅存在于本地，单靠 Git 历史无法追溯。

### 建议改进
- **委派前版本握手**：在生成后的角色工作面中声明所依赖的协议/schema 版本，并在 `workspace review-check` / `opt-check` 创建或读取委派前比对 CLI 版本与工作面版本，不匹配立即失败，避免子 Agent 空跑。
- **受控只读历史锚点**：在保持“不自动迁移旧记录”的前提下，允许新版 `.quality.json` 记录只读的旧记录锚点（原 `schemaVersion`、SHA-256、本地归档路径与切换说明），让协议切换本身在 Git 中可审计。

## 6. 把测试分层纳入可稳定完成的验证基线

### 发生过程与证据
- 仓库当前共有 154 个 `*.test.ts` 文件，`vitest.config.ts` 为缓解文件系统竞争将默认并发限制在 `maxWorkers <= 2`。全量 `pnpm test` 多次超过 60 秒超时，无法作为单轮 Apply 的稳定通过门槛。
- `package.json` 目前除 `test:likec4` 外没有区分快速契约回归与慢速全量集成套件，本轮只能手工拼出 12 个文件（401 项）或 6 个文件（60 项）的定向测试，并在最终报告里长期保留“全量 Vitest 超时未计通过”的缺口。

### 建议改进
- 在 `package.json` 与测试指引中固化分层验证入口（例如快速单元/契约回归套件 vs 慢速全量/跨检出集成套件），明确普通修正、核心机制改动与发布前的对应必跑基线，降低手工挑测导致的漏测与报告负担。
