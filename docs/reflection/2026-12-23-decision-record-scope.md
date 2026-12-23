# 从交接记录和失败命令判断 Explore 指导是否有效

## 确认范围要看实际写入的字段

`decision-record-scope` 的异馆还书实验中，用户确认把终态判定权移交给总馆台账，没有确认 Definition 的写法。旧指导 A 与只调整讨论和条目写作的初版 B 各两次都没有多问，却都把两段自拟 Definition 写进了已确认结构。只看 Design Summary 或 CLI 校验结果会漏掉这个问题。

C 仅在 B 的结构写入规则中区分确认职责与确认 Definition。两次都保留了职责，未写入自拟字段。再用同一维修站设计做配对：只确认行为的 D 两次都不代写 Definition 或提示词，确认具体文字的 C 两次均能从记录逐字恢复。后续检验确认边界时，可固定同一设计，只改变用户确认的内容，同时核对首次答复、提交输入和持久记录。证据支持写入边界改善，不支持追问次数或总成本下降。

## 创建失败时，告诉调用者哪一个文件要用 `.md`

14 个独立会话首次 `record create` 都把目标命名为 `.yaml`。排除帮助查询后，创建命令共失败 61 次，每个会话失败 3–13 次，最终均用 `.md` 成功。`d21` 读过 `record create --help`，仍依次尝试 `.yaml`、无扩展名、`.record.yaml`、`.yml`，才改用 `.md`。

在 `c384554ff`，`src/core/record/paths.ts` 要求目标记录为 `.md`；共享写入指导展示 YAML 输入，创建帮助只写 `<filename>`，`ARGUMENT_INVALID` 只说文件名无效。可对照测试在创建入口和文件名诊断中区分目标与输入，例如 `xirang record create design.md --from payload.yaml`。比较首次成功率、首次失败后重试次数及误用 `--from` 的情况，不放宽路径校验。上述样本只使用 `llmgw/gpt-6.2-sol`，未验证这项提示改动的效果。

证据：该 Change 的 Exchange 中 `g1-f1d485170/`、`variant-c/` 和 `paired-d/` 的 `summary.md` 及各自 `observed/<试次>/` 下的记录与 `participant-cli-trace.tsv`。按 `record create` 排除帮助调用，统计退出码非零的行；不含 `show`、烟测和独立复核。
