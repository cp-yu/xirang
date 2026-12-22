# 从实际入口验证 Agent 如何取得依据

`semantic-model-as-basis` 的实验与审查表明，能找到文件、拿到完整依据、按依据写作和生成结果可交付，是四个不同的问题。

## 记录决策前实际拿到了什么

在 `c5794a623` 的目标模型副本中先移除待迁移的配置，不提供额外指引。Explore 拟稿前读全两处写作依据 2/3，Apply 动笔前 0/3。Explore 的一次遗漏发生在已读到引用、但没有继续读被引用原则时；Apply 三次都读到了直接负责的完成输出要求。原版两组各 3/3 由配置提供写作原则。两组实际文字没有显示稳定的质量差异，不能从文字反推读到了依据。

同一候选对证据路径问题则 3/3 在建议前拿到兼容边界。该题的上层定义及模型示例已提供线索，不能据此推断所有跨层原则都能被发现。最终配置保留定向读取指引，尚未测加入指引后的实际取得率。下一次评估可优先用新的提示词任务复查 Apply，记录首次收到完整依据相对首次编辑的位置，而非只数查询次数。

首次 Review 还发现，Propose 和 Apply 转入 Explore 时直接读取 `explore/return.md`，并不加载独立 Explore skill。修正在 `ddf5b52fe`。检查共用规则时，应从实际调用方逐条追到执行者取得规则的位置，同时检查已有证据能否复用。

## 让提示词实验覆盖生成结果

两版 Apply 各三次都改写了 `guidance/references/apply/output.md` 的 `Summarize for the user`。`src/core/hooks/registry.ts` 用这段自然语言定位 `apply.after`，六份实验补丁均使真实插入失败，两版原件均成功。实验明确要求改完即停，不能推断完整 Apply 也不会发现失败。后续可评估将挂钩位置与可编辑句子分离；验证时对实际补丁运行生成器，检查挂钩的次数与位置，不锁定提示词措辞。

证据：该 Change 的 Exchange 中 `experiments/g5-first/INDEX.md`、`metrics.csv`、`hooks.txt` 及 `review/*.patch`；首次审查与修正后复审见 Quality 委派 1、2。
