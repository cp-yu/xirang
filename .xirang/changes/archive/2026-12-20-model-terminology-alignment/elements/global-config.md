---
operation: MODIFIED
entity: element-declaration
identity: global-config
kind: capability
parent: project-config-management
title: 全局工具配置
definition: 全局工具配置是用户环境中工具级设置的存储与访问契约。它独立承载平台配置目录、JSON 读取与保存、功能开关、默认合并及输入过滤；它不承载项目开发偏好，不决定项目工作流成员或 Agent 的优化取舍。
---

## MODIFIED Sections

### Section: Key Examples

#### 平台目录

Unix/macOS 未设 XDG_CONFIG_HOME 时读取 ~/.config/xirang/config.json；设置该变量时使用其指定目录，Windows 使用 APPDATA 的配置目录。

#### 缺失与损坏

全局配置不存在时读取返回 featureFlags: {}，文件仍不存在；非法 JSON 时返回默认值并交付警告，JSON 以 data 和 diagnostics 分列。

#### 合并与未知字段

全局 JSON 中已有合法值和普通未知字段：加载保留它们并补缺失默认值；optimization 不出现在有效结果，原文件未改写。

#### 原位保留旧数据

当前或旧配置已有 `telemetry.anonymousId` 和 `telemetry.noticeSeen`。在交互终端首次及再次运行只读投影，已有文件内容不变；仅旧路径有值时，当前路径不生成配置副本。Windows 用户配置目录与旧 home 路径不同时同样如此。升级不因这两个字段触发清理。
