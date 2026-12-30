---
change: stop-when-config-missing
entity: decision-record
semanticModelFingerprint: 57ce3df825cb18d1b6447b635fd960d426aed26f0220677beaaff21f74e8ab5c
baseCommit: f06630ea25e82aa639d1774fd5640da756705506
---
schemaVersion: 6
context: change
entries:
  - identity: stop-when-config-missing
    nature: normative
    decision: accepted
    content: |
      缺少项目配置（`.xirang/config.yaml` 和 `.xirang/config.yml` 都不存在）时，开工就报错停下，诊断码为 `CONFIG_FILE_MISSING`。
      用户原话：「可以的  开工就停止」。
      「开工」指工作开始时用 `xirang hooks --read <point>` 读取挂接点，涵盖各阶段、Build 和 Subagent；不含 archive-points-unchanged 所列的三个点。读取失败时不返回任何指导，要求解决前不继续。
  - identity: default-config-rejected
    nature: informative
    decision: excluded
    content: |
      没有采用「缺少配置时按默认配置继续，复审指导改用默认文件」。
      代价：用户写过的 `context`、`hooks` 和扩展设置会悄悄失效；读取模型的命令仍以 `WORKSPACE_MISSING` 失败，还得一起改。
  - identity: restore-before-setup
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户未提出异议：`CONFIG_FILE_MISSING` 的提示先建议从 Git 或备份恢复原配置，确实没有过配置才运行 `xirang setup`。
      理由：`xirang setup` 总会创建配置，缺失多半是误删或没有提交到 Git。直接运行 setup 会得到一份默认配置，原来的设置就丢了。
  - identity: guidance-read-names-missing-config
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户未提出异议：工作中途配置被删时，`xirang config project --read` 读取 `decomposition`、`modelMaintenance`、`correctionReview` 或 `optimizationReview` 仍然失败，但直接说明缺少项目配置，不再只说 `No valid guidance path in project configuration`。
  - identity: archive-points-unchanged
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户未提出异议：缺少项目配置时，读取 `archive.before`、`archive.after` 和 `build.after` 保持现状，不因此失败，放弃归档仍可进行。
  - identity: select-stays-lenient
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户未提出异议：缺少项目配置时，`xirang config project --select` 保持现状，仍返回默认值，便于排查。
  - identity: workspace-missing-hint-out-of-scope
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户未提出异议：`WORKSPACE_MISSING` 在缺少配置时直接让用户运行 `xirang setup`，提示有误导，不在本次范围内。
  - identity: missing-config-evidence
    nature: informative
    decision: accepted
    content: |
      2026-12-30 在临时项目实测，默认指导文件都在，只删 `config.yaml`：
      - `xirang hooks --read` 读取 `explore.before`、`propose.before`、`apply.before`、`reviewer.before`、`build.before` 都以 0 退出，没有提示。
      - `xirang config project --read` 读取 `correctionReview`、`decomposition`、`modelMaintenance` 都失败。
      - `xirang model show-outline`、`xirang check` 和正常归档以 `WORKSPACE_MISSING` 失败；放弃归档成功。因此 Apply 通常会先停在读取模型总览，不会拖到复审。
      原因：`src/core/project-config.ts` 的 `readHookConfig` 只在读到配置时才做开工检查。`surface-config-problems-early` 的 Record 没有讨论过文件缺失。
      原型只在 `readHookConfig` 加一处判断：`explore.before`、`apply.before`、`reviewer.before` 报 `CONFIG_FILE_MISSING` 并以 1 退出，`archive.before` 仍以 0 退出；7 个相关测试文件的 384 个测试全部通过。没有跑完整测试，也没有试提示文字和 `config project --read` 的改动。
structure:
  elements: []
  relationships: []
  relationshipKinds: []
