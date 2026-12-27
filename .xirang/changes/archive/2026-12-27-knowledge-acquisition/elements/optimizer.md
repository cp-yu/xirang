---
entity: element-declaration
identity: optimizer
---

## MODIFIED Sections

### Section: 从当前实现独立调查

核实委派后，先取得公共基础、角色 Hook、[模型读取](element:model-reading)和实施指导的入口，再独立读取实施检出中的 [Change Plan](element:change-plan)，按 `.xirang/references/model/expected.md` 从 [Expected Semantic Model](element:expected-semantic-model) 的默认总览开始，按需取得相关要求，核对实际代码和项目证据。不把 Agent 或其他 Subagent 的判断当作事实。

只从打开或接续委派时附上的既有优化交付中读取相关的优化历史。用当前实现与新证据核实历次发现和放弃的尝试是否仍适用。不读审查意见。Change 的 `.quality.json` 混有审查与优化的正式历史，即使出现在改动路径中也跳过该文件。

从 `xirang quality changed-files "<change>"` 给出的路径开始调查，包括实施基线至 HEAD 的已提交改动和当前未提交改动。查询失败就停止并报告。核实删除项（`D`）及其调用方，读取最终文件内容，不能按分支名推定范围，也不用局部差异代替最终内容。

以委派授权、Change 的改进目标和有证据的实际影响为界，按需沿调用和依赖追踪，不限于原文件清单或直接依赖。检查共享逻辑的其他调用方。实施改进时可按需新增、删除、移动或修改相关实现与测试文件。
