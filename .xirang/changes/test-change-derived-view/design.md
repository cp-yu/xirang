## Solution

在 `change` 下用 `test-entity` 展示一项演进中的排序规则。标签用于找到它，备注说明阅读线索，Contract 才规定结果。用 `test-references` 把它指向 `semantic-delta`，同时仅改写后者的 Definition，便于对照未改 Section 在完整预期内容和具体差异中的不同表现。移除 `git-extension` 指向 `apply` 的一条 `extends`，以区分删除实例与删除整个声明。

## Acceptance Criteria

当前模型没有 `test-entity`；在本 Change 的预期模型中能按「示例」找到并完整读取它，包括备注和伪代码。能读到 `test-references` 的定义及实例。`extends` 仍有定义和其他实例，指定实例已不存在。差异摘要列出三项新增、一项修改和一项移除；具体差异包含新旧 Definition，不重复未改的 Section。
