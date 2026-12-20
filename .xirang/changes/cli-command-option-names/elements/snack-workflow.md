---
entity: element-declaration
identity: snack-workflow
kind: element
parent: snack
title: Snack Workflow
definition: Snack Workflow 是实现先行的调和协议，规定如何选择 Change、核实实现证据、判断语义影响、调和制品、自检并交接用户选择。
---

## MODIFIED Sections

### Section: Snack 执行一次自检

Snack SHALL 运行 `xirang check "<name>"` 校验整个 Change，并以 `xirang expected "<name>"` 审阅改动。依据实现证据与用户决定判断警告的实际影响。确需修正且属于本职责的问题按制品指导修复一轮、复检一次。保留已有任务及处置；超出职责的问题报告给责任方，不为消除警告生成或修改任务。

无 error 时对照实现证据和已授权意图审阅完整计划与最终生效差异，即使语义差异为空也核实实际改进。若出现依据不支持的操作，修正职责内相应制品，不编辑只读预览。汇总实际 Contract 与结构操作，说明最终校验结果、代码推导和未解决问题。影响目标的决定未解决或校验仍有错误时，报告缺口，不把调和当作已经完成。
