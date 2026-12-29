---
operation: ADDED
identity: test-entity
parent: change
definition: 排序示例是用于说明一次演进如何表达排序要求的示例 Element，规定数列排序的结果，不限定实现方法。
tags: [示例, 排序]
note: |
  可对照排序规则与伪代码阅读。
  通过 test-references 查找示例所说明的概念。
---

## ADDED Sections

### Section: 排序结果

把输入的有限整数序列按非递减顺序排列，保留每个值出现的次数。空序列仍为空。

### Section: Key Examples

#### 重复值参与排序

输入 `[3, 1, 3, 2]`，结果为 `[1, 2, 3, 3]`。以下伪代码使用从 1 开始的下标，给出一种满足规则的做法：

```text
for i in 1..n-1:
  for j in i+1..n:
    if a[j] < a[i]: swap(a[i], a[j])
```
