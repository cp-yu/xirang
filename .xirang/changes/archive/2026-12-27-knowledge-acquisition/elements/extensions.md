---
entity: element-declaration
identity: extensions
---

## MODIFIED Sections

### Section: Hook 的作用与边界

内置扩展与项目扩展能力相同。两者都只在挂接点为阶段、Build、Subagent 或制品编写追加指导，不提供由 CLI 执行的程序。项目在[项目配置](element:project-config)中用 `context` 说明共同背景，用 `hooks` 直接为指定挂接点追加指导，用 `extensions` 启用扩展。

追加内容放在内置[工作指导](element:guidance)之后，不替换它。已确认的意图、用户授权、门禁、协议格式、各方的写入权限，以及关键路径上的保证所需的可信证据，都不因追加内容而改变。移除扩展后，工作仍按核心规则进行。`context` 和[分解、动态维护与复审指导](element:project-config) 由框架另行提供定制，不属于 Hook。

### Section: 读取与预览指导

每个显式读取位置都固定生成一行 ``Follow the output of `xirang hooks --read <point>`.``，即使该点没有追加内容。指令不内嵌正文，`.xirang/hooks/` 下也不写副本。新增、改写或清空内容都在下次读取时生效，指令不变，无须运行 `xirang update`。

用户与 Agent 可以随时用 `xirang hooks --read <point>` 预览任何挂接点，包括在实施完成、提升 Candidate 或归档之前读取相应的 `.after`。预览只显示指导，不执行操作，不证明操作完成，也不改变指导的适用和自动送达时机。

读取时按以下规则处理：

- 未登记的名称以非零退出，`HOOK_POINT_UNKNOWN` 列出可供程序读取的全部有效挂接点。
- 以后会让工作停下的配置问题，在读取时就报错，不等用到有问题的内容。除项目配置[不可解析或含不兼容输入](element:project-config)外，还校验所有启用扩展的声明、它们声明的全部指导文件和配置值，以及[分解、动态维护与复审指导](element:project-config)的路径和文件可读性。检查不代替执行者在相应决策点取得指导正文。[`extensions`](element:project-config) 没写成列表或某项不是非空字符串时，要启用的扩展无法加载，同样按读取失败处理。其他非法值和未知字段按普通读取的规则警告，不妨碍读取。
- 归档和提升 Candidate 时工作已经完成，不因用不到的指导受阻。读取 `archive.before`、`archive.after` 和 `build.after` 时，只校验项目配置能否使用、所有启用扩展的声明和本点引用的指导文件。
- 校验失败以非零退出，不返回部分指导，项目内联内容也不例外。一次列出能独立查出的全部问题，要求 Agent 告知用户，解决前不继续相应的工作。扩展的声明或指导文件有问题时，`HOOK_EXTENSION_INVALID` 指出实际出错的扩展、文件、挂接点和原因，不把其他点的问题归咎于所请求的点。配置值和分解、动态维护、复审指导的问题使用与[配置校验](element:config-command)相同的诊断码；默认指导文件缺失时，提示运行 `xirang update` 恢复。
- 校验通过时，先按 `extensions` 顺序拼接各扩展在该点的指导，再追加项目 `hooks` 的内联内容。每段前标明来源，即扩展名或项目内联的 `hooks`。

默认输出是合并后的 Markdown，没有生成标记注释。JSON 给出挂接点、送达方式和按合并顺序排列的各段，逐段注明来源、类别（扩展或内联）及内容。合法的空点以 0 退出，文本为空，JSON 中的内容列表为空。
