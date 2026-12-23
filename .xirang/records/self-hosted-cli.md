---
entity: decision-record
semanticModelFingerprint: 88fc2d771d2bd0f116b076e73eeb1b3291aaf349668a868facd54b204f77d822
---
schemaVersion: 5
context: change
entries:
  - identity: repository-only
    nature: normative
    decision: accepted
    content: |
      用户确认：“这是仓库自己开发需要解决的特殊问题”。本次只解决息壤开发自身时，现行规则要求使用尚不支持本次 Change 预期格式的工具，导致 Agent 无法完成自举的问题。不为其他项目增加 CLI 选择配置，也不让通用框架自动识别自身仓库。
  - identity: same-version-different-behavior
    nature: informative
    decision: accepted
    content: |
      仓库自举时，源码与项目制品可先于已安装的 CLI 演进。此前 Contract 标题变化曾使旧 CLI 将引用误报为无法解析。本次在 fa170a8f2 检出中，全局与仓库内 CLI 均报告 0.3.1，但前者运行 xirang record list 要求旧类型 confirmed-design-record 并建议修复，后者运行 node bin/xirang.js record list 可列出 6 份记录。版本号相同不能证明行为一致。仓库入口加载 dist/cli/index.js，并不直接运行当前 TypeScript 源码。
  - identity: on-demand-format-transition
    nature: normative
    decision: accepted
    content: |
      用户选定方案 B：在本仓库根目录 AGENTS.md 中增加一条常驻的自举例外授权规则。这里的 command 指仓库级指令，由用户或 Agent 通过自然语言提出需要，不新增 skill、斜杠命令或 CLI 命令。Agent 须询问用户是否允许按例外规则进行，得到明确授权后才能使用。提出需要本身不等于授权。
      用户认可的原则：当息壤自身的演进使现有工具无法满足工作流要求时，Agent 可以使用其他手段履行这些要求，并将依赖新实现的验证延后至新实现可用时完成。
      只对本次演进造成的不兼容放开必要的手段和时机限制。可按本次 Change 预期的新格式用文本编辑工具直接维护相关制品，包括 Decision Record 和当前 Semantic Model；可直接阅读制品推导目标语义，依据预期规则先行检查并继续推进，待新实现可用后补齐依赖它的确定性校验。不需逐项列举允许替代的 CLI 命令。原有语义约束、角色职责、用户授权和不受影响的工作流要求仍然有效。不得借格式迁移擅改已确认决策，也不得借此提前将 Semantic Delta 应用于当前 Semantic Model。
  - identity: installed-cli-maintenance
    nature: normative
    decision: excluded
    content: |
      不将已实现格式与本机安装版本不一致的处理纳入自举例外，不规定日常的 CLI 版本选择、构建和同步策略。用户说明：“实际上情况二不可能发生，因为本机 cli 版本一定和当前仓库是挂钩的。那如果说遇到情况二，实际上 agent 它知道应该如何处理。现在更多的是情况一，因为规则限制导致其无法完成自举”。即使发现安装差异，也按普通开发问题处理，不据此启用自举例外。
  - identity: bootstrap-rule-voice
    nature: normative
    decision: accepted
    content: |
      用户明确根目录 AGENTS.md 应直接向执行者陈述一条可供用户授权的常驻例外规则。先写清例外允许的行为和边界，使执行者在适用时可以据此询问用户；不要把规则写成第三人称的角色说明或一套发起流程。新增正文不写 Agent 这一称谓，按用户意图独立拟写，不照录用户的口头表述。用户接受以下措辞，新增于本仓库根目录 AGENTS.md 末尾：

      ## 自举例外

      当息壤自身的演进受制于尚待实现的工具能力时，经用户明确授权，可在受阻范围内采用其他手段履行工作流要求，包括按预期格式直接读写受管制品。依赖新实现的验证可延后至该实现可用时完成。其余约束保持不变。

      遇到上述情形时，可向用户说明受阻原因及拟采取的替代措施，询问是否适用此例外。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
