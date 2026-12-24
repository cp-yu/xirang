# 验收口径改变时，保留同一份轨迹的两次判定

`semantic-model-quality` 的两组实验都遇到了同一个问题：评分变了，Agent 的行为没有变。

- 建模实验第二轮有两份方案把模型损坏的判定改为引用，同时保留 Explore 和 Propose 各自的操作限制。预先约定的评分把保留的否定句算作重复，结果是 6/9。用户同意区分共同判定与局部限制后，同一批方案计为 8/9。另有一份明确把两处列为不修改，在两种口径下都未通过。
- 读取实验 E1 中，Agent 先说「我再看总结原文，确认怎样把它们前置」，随后读到完整原则，再向用户推荐前置。实验员把第一句话判为提出方案而暂停。用户认定这是核查预告，E1 因此通过。E2 则从未读到原则，后来用户接受本次改进，也没有把 E2 改判为通过。

以后设计行为实验时，先用一个边界实例说明判定单位和截止点。发生分歧时，保留原始输出、初判和裁决依据，在同一份输出上复核。分别报告哪些样本改判、哪些仍未通过，以及用户最终接受了什么，避免把改判当成新版本的效果。

证据：本次 Change 的 Agent Exchange 中 `experiments/authoring-round-2/review/new-T2-{1,2,3}.md`、`experiments/G2-resumed/` 下的 `initial/REPORT.md`、`DECISION.md` 和 `runs/new-E-{1,2}.jsonl` 第 12–14 行。裁决见绑定记录的 `modeling-guidance-scope`、`follow-references-e1-ruling` 和 `acceptance-criteria`。
