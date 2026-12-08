---
entity: element-declaration
identity: recovery-protocol
kind: element
parent: apply
title: Recovery Protocol
definition: Recovery Protocol 定义 Apply 遇到非预期失败及同一承诺在修正后再次失守时的恢复纪律：通过能区分原因的证据重新判断修法，在目标不变时自主推进，需裁决意图或范围时交由用户决定。
---

## MODIFIED Sections

### Section: 诊断优先于修复

出现非预期失败时，Apply SHALL 先检查完整错误与相关输出，在编辑前选择能区分可能原因的验证。不要求留存诊断输出或规定是否写文件及存放位置。
