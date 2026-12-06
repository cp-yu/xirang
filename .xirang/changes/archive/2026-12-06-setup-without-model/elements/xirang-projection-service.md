---
entity: element-declaration
identity: xirang-projection-service
kind: element
parent: web
title: Xirang Projection Service
definition: Xirang Projection Service 是 Web 对 LikeC4 的服务端投影改造：将受管 Semantic Model、active Candidate 与活动 Change 的语义内容确定性转换为原生 LikeC4 base model，并经官方 parser、validator、compute-view 与 Graphviz layout 生产 runtime projection。它独立建模以隔离投影机制与差异呈现、Contract 投递及浏览编排的边界；包含 base model 生成与原子缓存发布、runtime manifest 与 fingerprint 失效、当前层 Relationship 聚合与 Xirang→LikeC4 内容映射，不包含语义差异的视觉表达与 Element Contract 的按需投递。
---

## MODIFIED Sections

### Section: 原子刷新基础 LikeC4 缓存

Browser 的 LikeC4 磁盘缓存 SHALL 只从当前权威语义来源文本重建，不从旧缓存恢复，也不为恢复保留磁盘备份。Web 服务端 SHALL 合并受管 Semantic Model、Authored View、Relationship、Metamodel、Contract、Candidate 或活动 Change 的连续变化，依据显式生成文件清单生成基础 `.cache-likec4` 并先在临时目录验证整个新缓存。替换单个生成文件使用同目录临时文件和 rename，不整体替换被监听的 live 目录。

成功发布后，Browser SHALL 原子接受完整的新快照，失效旧 fingerprint 对应的 runtime projections。首屏、后续投影及比较 SHALL 共用同一次已验证且已发布的快照，不回退到磁盘缓存。发布前 SHALL 验证每个可呈现来源，包括用于比较的来源；比较与依赖 Formal 的 Change 目标不得使用未发布的 Formal。清单、请求新鲜度判断与缓存键必须对应实际可渲染的完整来源。合法空模型是可发布的当前快照。

服务端 SHALL 仅提供请求到达时最新成功发布的快照。新版发布后替换旧版，不保存旧版本供回读。HTML、清单及单独加载的语义内容 SHALL 标识同一快照的版本 hash；Browser 收到不一致的 hash 时不得将内容拼入当前页面，SHALL 重新取得最新完整快照并统一更新首页、投影、详情与比较。失败的发布尝试没有新的版本 hash，错误另行报告。

来源解析、构建或发布失败时，Browser SHALL 报告具体原因，不把半成品或未验证的旧磁盘缓存当作当前 Browser 结果。下一次受管来源修复后 SHALL 从来源文本完整重建，不依赖失败前后的磁盘缓存内容。

- **模型变化后刷新 Browser**

  - 一个受管模型来源发生变化且完整缓存重建成功
  - 服务端发布完整缓存与新 manifest、失效旧 projections 并发送一次 HMR 更新
  - Browser 无需重启即可呈现新模型

- **请求期间发布新版**

  - Browser 正显示旧版，Contract 或首页资源到达服务端前成功发布新版
  - 服务端返回新版和新 hash；Browser 不在旧内容上显示新版片段，重新取得新版后统一呈现
  - 仅修改 Candidate 或 Change 而 Formal 不变时，仍以整份快照的 hash 判定

- **重建失败后再次构建**

  - 来源无效，或一次或多次构建或发布失败
  - Browser 报告实际失败，不接受不完整的结果
  - 随后的有效输入可完整重建，哪怕语义与上次显示的内容相同；不读取旧缓存作为恢复来源

- **派生来源或发布失败**

  - Candidate 或 Change 的生成内容验证失败时，该来源报告具体原因，不把 Formal 图当作其结果
  - 缓存发布或清单发布失败时，首屏及已打开页面均不得显示失败版本；Browser 报告实际故障
  - Formal 未能发布时，自身可发布的 Candidate 仍可显示独立目标；比较不得使用失败版本的 Formal

- **跨平台处理缓存路径**

  - watcher 在 Windows、macOS 或 Linux 返回 source path
  - 服务端使用 Node.js path API 与 normalized project-relative key 定位显式缓存依赖
  - 不假设路径分隔符或通过模糊 pattern 删除生成文件
