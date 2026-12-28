# 中途接手时，怎样发现刚刚丢掉的行为

`apply-refactoring` 的对照里，最容易漏掉的问题出现在接手已有改动时。Git 的 `HEAD` 是上次提交，不一定是这次接手时应当保留的状态。

我们用 `delta-changed-fields-only` 会话中提醒重构之前的六份源码差异改编任务，没有还原完整工作区。接手时，14 项独立检查全部通过。题面只突出 Element Declaration 时，新旧两组都恢复了部分旧逻辑。各自编写的测试都通过，独立检查却都只过了 10 项。丢失的行为包括两种 Kind 的局部修改和对缺少 `operation` 的声明字段的拒绝。

补入三类对象的约束后，另两次运行都通过了这 14 项。再检查重写已有 Element 时如何处理自定义字段，才发现两组都会保留起点能清除的 `local_custom_note`。新组在宿主缺失时还改变了删除 Section 的重试结果。题面和样本有限，不能把这些差异归因于重构授权。

以后评价 Apply 中途接手的表现，可以同时保留上次提交和接手时的工作区，用同一批独立检查比较接手前后。对消失的行为再查原始约束，区分有意修正和误撤已有工作。只看相对 `HEAD` 的最终差异，被完整撤回的改动甚至不会出现。

证据：`apply-refactoring` 的 Agent Exchange 中 `g2/report.md` 及其复验包，见 `Dstage.patch`、任务 `D` 与 `R`、`results/dgate14.log`、`results/Dcheck.more`，以及 `o33`、`n74`、`u28`、`y65` 的 `trace/`、`patches/` 和 `results/`；完整审查意见 1（受审提交 `0273c96ff`）。
