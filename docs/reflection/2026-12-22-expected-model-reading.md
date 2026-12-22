# 让恢复现场能区分待办与已替代的委派

`expected-model-reading` 的委派 2 是复审，启动后因审查模型选择不符而中止。用户改为要求用 `llmgw/gpt-6.3-astra` 重新完整审查。委派 3 对同一提交 `d7e73b96f` 的全部目标和两项修正作出了独立判断，意见已导入，但 `xirang quality status expected-model-reading` 仍列出 `outstanding: [2]`，而 `xirang status expected-model-reading` 显示实施完成、无阻塞。

`src/core/quality/state.ts` 把所有未导入的委派列入 `outstanding`，仅凭本地交付文件和导入历史不能区分“仍在运行”和“中止且已替代”。可考虑让 Agent 显式记录中止原因和替代委派，保留原上下文，恢复时只提示实际待办。不能仅因同一提交有更新意见就自动关闭旧委派：并行审查也可能针对同一提交。

证据：本次 Agent Exchange 的 `2/context.json`、`3/context.json`、`3/opinion.json`，以及 `.quality.json` 中实际导入的两份完整审查意见。
