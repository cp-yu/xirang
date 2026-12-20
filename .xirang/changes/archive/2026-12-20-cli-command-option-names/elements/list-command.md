---
entity: element-declaration
identity: list-command
kind: capability-specification
parent: deterministic-operations
title: List Command
definition: List Command 定义 `xirang list` 的行为：扫描活动 changes，统计 Goals 与 Required Corrections 的进度和对象级改动数，并支持 `--json`（含 Quality 记录可用性）、`--long` 与 `--sort` 输出；它只表达当前 active-change 表面，不提供 Contract 扫描或 Contract JSON listing。
---

## MODIFIED Sections

### Section: Scope and Non-goals

list SHALL 仅扫描 .xirang/changes/ 活动目录，排除 archive/，不扫描 Contract，不提供 `--changes` 等类型过滤选项。
