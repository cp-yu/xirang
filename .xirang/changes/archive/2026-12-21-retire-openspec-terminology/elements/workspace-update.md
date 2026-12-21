---
entity: element-declaration
identity: workspace-update
kind: capability
parent: workspace-init-update
title: Workspace Update
definition: Workspace Update 是 xirang update 对现有息壤工作区的维护能力。它刷新已配置工具的受管 Agent 工作台、保留已有项目配置并报告陈旧内容清理，处理固定工作流集合和受管历史；它不创建或修理缺失、损坏的项目配置，也不承担用户语义判断。
---

## MODIFIED Sections

### Section: Key Examples

#### 缺失工作区或配置

项目外运行 update 失败并提示 setup，不留下部分目录；工作区存在但项目配置被删除时不重建，可独立刷新受管 skills。

#### 工具发现边界

仅有 command 文件的工具不视为已配置；支持目录存在但无 managed skills 时，提示 setup，未静默安装或删 command 文件。

#### 固定工作流与引导

已配置 Codex 刷新六个精确 skill 名称，必要引导使用 $xirang-apply-change 等名称；未登记用户 skill 原样保留。

#### 修复提示

格式错误报告实际文件、原因、已有可靠位置、简短提示和当前模板获取方式。文件字节不变。

#### Yml 内容保护

只有 .yml 含自定义 context、hooks、方法与注释，重复 update 保留全部字节且不新增 .yaml。

#### 非活动 workspace 确认

确认后原目录完整迁入 history 并可由 manifest 找到原路径；拒绝时命令失败，原目录未部分移动。

#### 损坏配置不迁移

已有工作区中，项目配置 YAML 解析或转换失败且旧平铺参考具有受管所有权时，update 报告配置不可读、不迁移并保留原始字节；可按原有所有权规则清理旧参考，不保留旧名别名。随后 config check 报告配置不可读，不推断旧引用。

#### 原路径不改

旧 decomposition: xirang-semantic-refinement.md 不自动改为新路径，引用缺失由 check 报告。

#### 不转换旧键

旧 stageRules.explore、rules.design、apply.defaultIsolation: worktree 仍在原件，不合并到 hooks 或 git，不自动补 extensions。

#### 混合刷新与重跑

一项工具仅剩受管 common，另一项清单完整且内容已同步。普通更新补齐前者，不重写后者；强制更新刷新两者。随后在版本不变时改动一份受管正文，普通更新能修复，再次普通更新不重写，无其他必要诊断时静默成功。

#### 同一工具内只有部分文件需要写入

Pi 仅 Apply skill 正文漂移，角色文件均已同步且可读，角色目录不可写。普通更新修复 Apply，不重写 Reviewer 等已同步文件，成功并提示重启。若 Reviewer 正文也漂移且无法写入，普通更新报告 Pi 和受阻路径，非零退出，不提示该工具已就绪；恢复权限后重跑只补齐仍有漂移的文件并提示重启。

#### 只剩清理与用户对象

已配置工具受管正文已同步，但旧登记文件仍在，同名用户目录占据另一目标。普通更新保留该目录、完成适用清理；不重写已同步的 Agent 工作台，重跑不会因用户目录反复刷新。

#### 历史路径及中途失败

Claude、Cursor、Windsurf、Codex、Gemini、Continue、Cline 仅清理各自登记且归属息壤的退役入口。Codex 的 `opsx-new-change` 保留；Cline 当前 `.cline` 与历史 `.clinerules` 分开定位。未配置工具对应的旧入口保持。已删一项后因权限无法删除下一项时，报告已删数量与失败路径，未删项仍在，权限恢复后重跑完成清理。
