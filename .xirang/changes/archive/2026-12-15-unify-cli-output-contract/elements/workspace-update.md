---
entity: element-declaration
identity: workspace-update
kind: capability-specification
parent: workspace-init-update
title: "Workspace Update"
definition: "Workspace Update 是 xirang update 对现有息壤工作区的维护能力。它刷新已配置工具的受管工作面、保留已有项目配置并报告陈旧内容清理，处理固定工作流集合和受管历史；它不创建或修理缺失、损坏的项目配置，也不承担用户语义判断。"
---

## MODIFIED Sections

### Section: Business Logic

update SHALL 在已有工作区内维护受管工作面，并按确认和所有权边界处理非活动内容。

#### 工具工作面维护

update SHALL 要求 .xirang workspace，根据全局工具设置、显式元数据和已生成 skills 识别配置工具，为其刷新 common、固定六阶段及适用角色/references，并刷新静态 `.xirang/hooks.md`。update 不安装、刷新或验证扩展；工作面中的读取指令按框架登记位置固定生成，不取决于扩展的当前状态。精确 skill 集合为 xirang-propose、xirang-explore、xirang-apply-change、xirang-archive-change、xirang-build、xirang-snack，不使用全局 workflow-selection 设置选择子集。

工作面 SHALL 由共享生成流程按当前模板同步；不属于固定集合的受管技能仅按明确清理名单及所有权依据处理，保留用户 skills。全局 profile、workflows、delivery 输入按明确名单清理保存，按所选模式报告实际字段。全局字段清理不承担缺失/损坏项目文件恢复。

工具已有 command 文件但无 skills 时，不据此认定已配置，不刷新或删除那些 command 文件。发现支持的工具目录但无受管 skills 时，报告并引导 setup，不静默安装。

无精确 invocation 元数据的工具使用中性 skill 文案并标明 skillDirName；Codex 引导使用精确的 $xirang-propose、$xirang-explore、$xirang-apply-change、$xirang-archive-change、$xirang-build、$xirang-snack。必要重启提示说明 skills/workflow files 的生效，不使用 slash-command 语义。默认无必要结果及诊断的成功静默，实际修改、警告和必要生效提示默认经 stderr、JSON 模式经统一结果交付，后者不得交互索取迁移确认。

#### 项目配置保护

只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。 选择 .yaml 优先，缺失时用 .yml，不新建第二份。旧分解路径不作兼容别名，不为用户合并新旧键。不转换 Change、.apply-isolation.json 或原 Record。Windows、macOS、Linux 语义一致。

#### 非活动工作区

对明确支持迁移的非活动 workspace，setup/update SHALL 在用户确认后完整移动到 .xirang/history/legacy-<timestamp>/，manifest 记录原始相对路径；运行时使用当前活动目录。物理定位使用平台路径 API，不按目录名模式猜测清理对象。
