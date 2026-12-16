---
entity: element-declaration
identity: workspace-update
kind: capability-specification
parent: workspace-init-update
title: Workspace Update
definition: Workspace Update 是 xirang update 对现有息壤工作区的维护能力。它刷新已配置工具的受管工作面、保留已有项目配置并报告陈旧内容清理，处理固定工作流集合和受管历史；它不创建或修理缺失、损坏的项目配置，也不承担用户语义判断。
---

## Specification

### Section: Scope and Non-goals

Workspace Update SHALL 维护已有工作区的受管工具工作面，保留既有项目配置及用户内容并报告实际变化。它不创建缺失工作区或项目配置，不修复损坏配置，不改写根级 AGENTS stub。

### Section: Business Logic

update SHALL 在已有工作区内维护受管工作面，并按确认和所有权边界处理非活动内容。

#### 工具工作面维护

update SHALL 要求 .xirang workspace，根据全局工具设置、显式元数据和已生成 skills 识别配置工具，为其刷新 common、固定六阶段及适用角色/references，并刷新静态 `.xirang/hooks.md`。update 不安装、刷新或验证扩展；工作面中的读取指令按框架登记位置固定生成，不取决于扩展的当前状态。精确 skill 集合为 xirang-propose、xirang-explore、xirang-apply-change、xirang-archive-change、xirang-build、xirang-snack，不使用全局 workflow-selection 设置选择子集。

工作面 SHALL 由共享生成流程按当前模板同步；不属于固定集合的受管技能仅按明确清理名单及所有权依据处理，保留用户 skills。全局 profile、workflows、delivery 输入按明确名单清理保存，按所选模式报告实际字段。全局字段清理不承担缺失/损坏项目文件恢复。

update SHALL 每次独立核对项目共享指导并按项目同步一次。普通更新对各已配置工具按登记逐文件核对 skill 和角色制品，只写缺失、版本或内容不符的受管文件。同一工具内已同步的文件不重写，无需其写权限。`--force` 刷新所有已配置工具的全部适用受管文件。工具所需发布完成且有文件写入时提示重启，后续清理失败仍保留提示；必要写入失败不将该工具报为已就绪。仅剩受管 common 时仍能识别并补齐工作面；仅有同名用户对象不构成配置，也不触发反复刷新。没有工具时只同步公共指导。

即使没有正文漂移，仍按已登记对象及所有权完成适用清理。工具本地清理以该工具交付状态为准。仅对已配置工具按显式历史路径清理工作流残留，历史目录与当前目录分别定位。批次中有工具交付失败时，不启动依赖整批成功的历史工作流及旧共享指导清理。

工具已有 command 文件但无 skills 时，不据此认定已配置，不刷新或删除那些 command 文件。发现支持的工具目录但无受管 skills 时，报告并引导 setup，不静默安装。

无精确 invocation 元数据的工具使用中性 skill 文案并标明 skillDirName；Codex 引导使用精确的 $xirang-propose、$xirang-explore、$xirang-apply-change、$xirang-archive-change、$xirang-build、$xirang-snack。必要重启提示说明 skills/workflow files 的生效，不使用 slash-command 语义。默认无必要结果及诊断的成功静默，实际修改、警告和必要生效提示默认经 stderr、JSON 模式经统一结果交付，后者不得交互索取迁移确认。

#### 项目配置保护

只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。 选择 .yaml 优先，缺失时用 .yml，不新建第二份。旧分解路径不作兼容别名，不为用户合并新旧键。不转换 Change、.apply-isolation.json 或原 Record。Windows、macOS、Linux 语义一致。

#### 非活动工作区

对明确支持迁移的非活动 workspace，setup/update SHALL 在用户确认后完整移动到 .xirang/history/legacy-<timestamp>/，manifest 记录原始相对路径；运行时使用当前活动目录。物理定位使用平台路径 API，不按目录名模式猜测清理对象。

### Section: Edge Cases and Exception Handling

update SHALL 按以下情况保护原状态并给出具体诊断。

| 条件 | 结果 |
|---|---|
| .xirang 不存在 | 非零退出并指引 setup，不创建部分 workspace |
| 项目配置缺失、不可读或 YAML 损坏 | 报告并跳过配置修改，不创建或修复；可独立刷新受管工具工作面 |
| 不兼容旧字段 | 保留原文件并给出格式诊断，不转换或中转 |
| 文件权限/写入失败 | 错误携带可定位路径；清理历史工作流残留中断时说明已发生的删除，不把残留报为已清理 |
| 工具刷新中断或部分失败 | 报告失败工具，保留成功结果与仍需的旧指导；后续普通更新按实际状态补齐和清理 |
| AI 工具的用户配置文件不存在 | 不创建该用户配置文件，跳过对应更新 |
| 用户拒绝非活动 workspace 迁移 | setup/update 失败，不删除或部分移动原目录 |
| 同名但非受管的用户文件 | 不覆盖或清理 |
| 配置可读但引用失效，decomposition 仍为 `xirang-semantic-refinement.md`，旧平铺文件已按受管依据清理 | 不保留旧文件或别名；结构工作因指导不可读而停止，config check 报告该引用不可用 |
| 配置 YAML 解析或转换失败 | 不推断字段，不改写项目配置；旧平铺文件仍按受管所有权规则处理，config check 只报告配置不可读 |

工作区使用已定义的默认目录布局，不由 update 推测自定义目录名。必要诊断不以工具列表、版本或无变化成功摘要替代。

### Section: Key Acceptance Cases

以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

#### Acceptance Case: 缺失工作区或配置

项目外运行 update 失败并提示 setup，不留下部分目录；工作区存在但项目配置被删除时不重建，可独立刷新受管 skills。

#### Acceptance Case: 工具发现边界

仅有 command 文件的工具不视为已配置；支持目录存在但无 managed skills 时，提示 setup，未静默安装或删 command 文件。

#### Acceptance Case: 固定工作流与引导

已配置 Codex 刷新六个精确 skill 名称，必要引导使用 $xirang-apply-change 等名称；未登记用户 skill 原样保留。

#### Acceptance Case: 修复提示

格式错误报告实际文件、原因、已有可靠位置、简短提示和当前模板获取方式。文件字节不变。

#### Acceptance Case: Yml 内容保护

只有 .yml 含自定义 context、hooks、方法与注释，重复 update 保留全部字节且不新增 .yaml。

#### Acceptance Case: 非活动 workspace 确认

确认后原目录完整迁入 history 并可由 manifest 找到原路径；拒绝时命令失败，原目录未部分移动。

#### Acceptance Case: 损坏配置不迁移

已有工作区中，项目配置 YAML 解析或转换失败且旧平铺参考具有受管所有权时，update 报告配置不可读、不迁移并保留原始字节；可按原有所有权规则清理旧参考，不保留旧名别名。随后 config check 报告配置不可读，不推断旧引用。

#### Acceptance Case: 原路径不改

旧 decomposition: xirang-semantic-refinement.md 不自动改为新路径，引用缺失由 check 报告。

#### Acceptance Case: 不转换旧键

旧 stageRules.explore、rules.design、apply.defaultIsolation: worktree 仍在原件，不合并到 hooks 或 git，不自动补 extensions。

#### Acceptance Case: 混合刷新与重跑

一项工具仅剩受管 common，另一项清单完整且内容已同步。普通更新补齐前者，不重写后者；强制更新刷新两者。随后在版本不变时改动一份受管正文，普通更新能修复，再次普通更新不重写，无其他必要诊断时静默成功。

#### Acceptance Case: 同一工具内只有部分文件需要写入

Pi 仅 Apply skill 正文漂移，角色文件均已同步且可读，角色目录不可写。普通更新修复 Apply，不重写 Reviewer 等已同步文件，成功并提示重启。若 Reviewer 正文也漂移且无法写入，普通更新报告 Pi 和受阻路径，非零退出，不提示该工具已就绪；恢复权限后重跑只补齐仍有漂移的文件并提示重启。

#### Acceptance Case: 只剩清理与用户对象

已配置工具受管正文已同步，但旧登记文件仍在，同名用户目录占据另一目标。普通更新保留该目录、完成适用清理；不重写已同步工作面，重跑不会因用户目录反复刷新。

#### Acceptance Case: 历史路径及中途失败

Claude、Cursor、Windsurf、Codex、Gemini、Continue、Cline 的受管旧入口按各自登记清理，Cline 当前 `.cline` 与历史 `.clinerules` 分开定位；未配置工具对应的旧入口保持。已删一项后因权限无法删除下一项时，报告已删数量与失败路径，未删项仍在，权限恢复后重跑完成清理。
