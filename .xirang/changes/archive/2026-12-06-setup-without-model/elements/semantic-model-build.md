---
entity: element-declaration
identity: semantic-model-build
kind: element
parent: realization-process
title: Semantic Model Build
definition: Semantic Model Build 是 Realization 推进过程中构建或重建 Semantic Model 的过程。它在用户授权的探索范围与声明的权威依据下，由 Agent 编写完整的 Candidate Semantic Model，由 CLI 做只读确定性校验并给出 review digest，用户确认后由 CLI 原子提升为 Semantic Model 并保留必要 history；本过程不通过 Semantic Delta 演进模型，也不落实单次 Change 的项目改动。
---

## MODIFIED Sections

### Section: 选择探索范围与 Candidate 起点

Build 启动时 SHALL 让用户选择探索范围（whole project、code and tests、documentation and current Xirang 或 custom paths and rules），并在当前 formal model 存在时显式选择 Candidate 起点（基于当前模型构建、重新构建或使用指定内容作为起点）。

- **用户选择探索范围**

  - Build 在无 active Candidate 时启动
  - 用户声明的 source-of-truth 约束被记录在 `build.md`
  - 不静默将代码、测试、文档、配置、Git history 或当前 Xirang 指定为 source of truth

- **用户选择基于当前模型构建**

  - 用户选择“基于当前 Xirang 构建”
  - Candidate 从当前 formal source 初始化，且 digest-confirmed promotion 前当前 formal source 保持不变

- **用户选择重新构建**

  - 用户选择“重新构建 Xirang”
  - clean Candidate 只有空的四个语义分区，不预设根身份、Kind 或项目定义；首次 Build 同样可从此起点编写。当前 formal source MAY 作为选定证据但不被复制到 Candidate

- **用户指定构建起点**

  - 用户选择"使用指定内容作为起点"
  - Candidate 仅从用户批准的路径初始化
  - SHALL NOT 推断额外的 baseline 路径

### Section: Promotion 后验证 Build 后置条件

Promotion 成功后，Semantic Model Build SHALL 依次确认 Candidate inactive、正式模型通过 `arch validate --json`，且可读内容与已确认目标一致，才报告 Build 完成。

- **Post-promotion Validation 有 Warning**

  - Formal validation success 且包含 warnings
  - Build 报告 warnings 但仍可完成
