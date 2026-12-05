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

Web 服务端 SHALL 在受管 Semantic Model、Authored View、Relationship、Metamodel、Contract、Candidate 或活动 Change source 变化时合并连续事件，依据显式生成文件清单完整重建基础 `.cache-likec4` 内容，并在临时目录校验成功后以保留 live 目录身份的方式原子发布：每个生成文件先写入 live 目录内的同目录临时文件再 rename 覆盖，SHALL NOT 整体 rename 或删除被监听的 live 目录；发布后失效旧 fingerprint 对应的 runtime projections。发布失败时 SHALL 从 last-known-good 备份恢复 live 内容、发布结构化 diagnostics，并在源修复后自动重试；恢复也失败时 SHALL 保留备份目录并报告包含发布与恢复错误的复合失败。

合法空模型是可发布的当前投影；现存来源损坏时不以空投影替换 last-known-good cache。清单、请求的新鲜度判断和缓存键须与实际可渲染来源一致，不能用相同 fingerprint 命中不同内容。

- **模型变化后刷新 Browser**

  - 一个受管模型 source 发生变化且完整缓存重建成功
  - 服务端原子替换基础缓存、重建 manifest、失效旧 projections 并发送一次 HMR 更新
  - Browser 无需重启即可呈现新模型

- **发布保持被监听目录稳定**

  - 服务端在递归 watcher 监听 live 目录期间重建基础缓存
  - 发布以 live 目录内逐文件临时文件 rename 完成，SHALL NOT 整体 rename 或删除被监听目录
  - watcher 不因 backup 目录被清理而报未处理错误

- **重建失败**

  - 新 source 无法解析、验证或生成完整 LikeC4 cache
  - 当前 last-known-good cache 保持可用
  - Browser 显示结构化 diagnostics，且不读取半成品

- **跨平台处理缓存路径**

  - watcher 在 Windows、macOS 或 Linux 返回 source path
  - 服务端使用 Node.js path API 与 normalized project-relative key 定位显式缓存依赖
  - 不假设路径分隔符或通过模糊 pattern 删除生成文件
