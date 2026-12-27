---
entity: element-declaration
identity: agent
---

## MODIFIED Sections

### Section: 处理大输出

预计命令输出很大时，先写入文件，只读取失败项、汇总统计或相关片段等所需部分，不把完整输出读入上下文。这包括完整测试套件的输出、日志、页面转储和整个大文件。Agent、Reviewer 和 Optimizer 取得适用模型的默认总览时例外，按[模型读取](element:model-reading)的要求直接完整读取。

这项要求适用于所有阶段和内联公共基础的角色。Agent 从 `common` 取得，Reviewer 和 Optimizer 从各自制品内联的公共基础取得。[Experimenter](element:experimenter) 直接从角色说明取得。
