# 退役概念与改名：残留靠逐轮 Review 才查全

`cli-naming-unification` 删除了 Views 和 Browser，并把 “Formal” 改名为 current Semantic Model。Delta 中的 Contract 文本由脚本按列举的短语批量替换生成。之后发现的遗漏都属于同一类：
- L2 发现“四个空分区”等写法没有改成三个。
- Review 1 发现三个 Element 仍把 Web 说成现有能力。
- Review 3 发现“正式 Contract”仍指当前模型。
- 复审又在 `arch-outline`、`change-sync`、`completion-command` 中找到残留。

结构校验（`check --change --strict`、`arch check`）始终通过，无法发现这类自然语言残留。前几轮自查有两个缺陷：一是只匹配列举过的短语；二是只扫描 Delta 文件，而 Delta 只包含被修改的 Section，未修改的 Section 根本不在扫描范围内。直到借用 Reviewer 的脚本，在临时项目中物化完整目标模型并逐条判断，才一次查全。

改进建议：
- CLI 提供一种只读方式，输出 Expected Semantic Model 的完整正文（例如 `xirang expected <change> --all --full`），让检索覆盖未修改的 Section。
- 退役或改名一个概念时，Propose 指导要求对完整目标检索该概念的全部名称和中文译法，逐条判断，再交付 Review。

第二个问题是持久化盘点只列了用户长期保存的文件。Candidate 提升的恢复文件 `semantic-transaction.json` 在 Apply 中才被发现也含旧字段。更严重的是，它记录的分区集合随 Views 的删除而改变，但版本号没有变：新 CLI 会把旧版中断留下的四分区恢复文件当成新格式处理，删掉备份和历史中的 `views/`。这是 Review 3 在临时项目中复现的。修复是把版本升为 2，遇到其他版本时在恢复和清理之前停止。改进建议：凡是改变模型结构（分区、实体类型）的 Change，Explore/Propose 的持久化盘点要包括内部临时格式，并检查其版本号是否需要随之提升。

第三，错误码对照只按名称建立。“一码多义”是在调用点上才能看出来的，这次 Review 2 指出三处仍按命令而不是事实选码。另外，`tasks.md` 解析产生的 11 个小写码根本不在注册表里，对照表自然漏掉了。改进建议：用一项测试保证所有产生诊断的代码只使用注册表中的码，这样对照表可以以注册表为完整来源。

证据：
- Delta 修补提交：`2893e28ea`、`e1c8e99a4`、`7e8142678`。
- 完整目标的扫描脚本：本 Change Exchange 的 `4/target-sync-probe.mjs`。
- 恢复文件的复现：Exchange 的 `3/legacy-journal-trial.mjs`；修复提交 `35866ada6`。
- 错误码分流：Review 2 意见（Exchange `2/opinion.json`）；L3 报告中另外发现的 11 个码，已登记在 design 第 3 节。
