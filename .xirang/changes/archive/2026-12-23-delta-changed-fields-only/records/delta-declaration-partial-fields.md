---
entity: decision-record
change: delta-changed-fields-only
semanticModelFingerprint: 67ab2db12725d87f690f41a6b3ae953afbda69ae049915a63420f2b48717a46b
baseCommit: bb3d5cadb49205c126684d359cee54e34fb1a541
---
schemaVersion: 5
context: change
entries:
  - identity: section-only-host-problem
    nature: informative
    decision: accepted
    content: |
      只改 Section 时，指导说 Element 的 frontmatter 只用于定位、不写 operation，校验却要求非空 definition，Agent 因此在首次校验后返工。
      实测（CLI 0.3.1）：只写 entity 与 identity 报 ELEMENT_DEFINITION_MISSING；补上任意非空 definition 即通过。definition 写成无关内容，或 kind、parent 写成不存在的值，校验同样通过且内容被忽略，期望模型沿用当前声明。因此漏写 operation 的声明修改会静默丢失；这是构造出的情况，尚未查到真实案例。
  - identity: modified-declaration-partial-fields
    nature: normative
    decision: accepted
    content: |
      用户提出：「如果是要 propose修改的时候，允许只描述对应的修改字段内容」「对于不显示声明的，只处理声明的字段」。
      修改 Element 声明时只写要修改的字段，未写的字段保持当前模型中的值。
      这会改变 semantic-delta-entry 中“省略的属性不得存在于目标态”和“MODIFIED 携带完整目标内容”两条现有承诺。
  - identity: undeclared-change-is-error
    nature: normative
    decision: accepted
    content: |
      用户确认：「这里是报错。」没有声明 operation 却写了声明字段时报错，不自动当作修改。判定方式以 locate-only-unit-simplification 为准：不比较字段值，出现即报错。
  - identity: partial-fields-boundary
    nature: normative
    decision: accepted
    content: |
      新增对象写完整内容；新增或修改的 Section 写完整正文；MODIFIED 中一并写出未变化的字段不影响结果。只改 Section 的旧单元若抄写了声明字段，须删去这些字段。
  - identity: modified-declaration-notation
    nature: normative
    decision: accepted
    content: |
      用户确认：「那目前先使用这一个形式吧，毕竟这个字段也不会写很多，后续再优化」。
      修改 Element 声明时，在 frontmatter 写一次 `operation: MODIFIED`，它作用于整个声明；其后只写修改后的字段，可以是一个或多个。例：
      ```yaml
      entity: element-declaration
      identity: cli
      operation: MODIFIED
      definition: The command-line interface for Agents.
      ```
      只改 Section 时只写 `entity` 与 `identity`，不写 `operation`，也不抄写声明字段。
      进一步简化写法留待后续，不属于本次范围。
  - identity: notation-alternatives
    nature: informative
    decision: accepted
    content: |
      比较过的其他写法：合并补丁（JSON Merge Patch、Kustomize，出现的字段即修改）最短，但分不清有意修改与为定位抄来的旧内容，与“漏写就报错”冲突；操作列表（JSON Patch）每个字段都要声明，最繁琐；字段清单（Google AIP-134 的 update_mask）要把字段名写两遍；`modified:` 分组不减少行数，且多一种写法。
  - identity: modified-kind-partial-fields
    nature: normative
    decision: accepted
    content: |
      用户要求合并规则：「这一个规则完全可以合并，实际上就可以变成是任何需要修改的字段都可以通过上方增加 Operation Modified」。
      Element Declaration、Element Kind 与 Relationship Kind 使用同一条规则：写 `operation: MODIFIED` 和要修改的字段，未写的字段保持当前值。此前 Agent 推导的“Kind 的修改仍写完整目标”作废。
  - identity: kind-constraint-removal
    nature: normative
    decision: accepted
    content: |
      用户确认（「可以」）：Kind 的可选字段（root、parents、children、sourceKinds、targetKinds）省略表示不变，用 `null` 表示去掉该字段，与 JSON Merge Patch 一致。空列表仍表示不允许任何 Kind。Element 的 `parent: null` 仍表示根节点。
      不兼容：过去修改 Kind 时靠省略字段去掉约束的 Delta，改后会保留原约束，需改写为 `null`。
  - identity: guidance-operation-rule-wording
    nature: normative
    decision: accepted
    content: |
      用户同意按简化后的措辞进入 Apply。guidance/references/artifacts/semantic-delta.md 统一写为：
      「`operation: ADDED` creates the object and carries its complete content. `MODIFIED` changes only the fields written with it; `null` removes an optional field. `REMOVED` deletes the object and carries only `entity` and `identity`.」
  - identity: guidance-section-only-wording
    nature: normative
    decision: accepted
    content: |
      用户确认（「最少呈现可以。」）guidance/references/artifacts/semantic-delta.md 第 34 行改为：
      「When only Contract entries change, write only `entity` and `identity` in the frontmatter. When only the Declaration changes, leave the body empty.」
      漏写 operation 会报错这一点不写进指导，由 CLI 诊断在出错时提示。
  - identity: kind-body-omission
    nature: normative
    decision: accepted
    content: |
      Agent 推导，提出后用户未反对：修改 Kind 时正文留空表示说明文字不变，与“没写就不变”一致。
  - identity: guidance-section-only-example
    nature: normative
    decision: accepted
    content: |
      用户确认：guidance/references/artifacts/semantic-delta.md 的 Template 在现有 ADDED Element 示例之后，只新增一个只改 Section 的示例；原示例不改，改声明字段不另加示例。内容：
      `<!-- elements/<identity>.md, changing only a Section -->`
      ```markdown
      ---
      entity: element-declaration
      identity: <identity>
      ---

      ## MODIFIED Sections

      ### Section: <existing name>
      <complete target content>
      ```
      校验报错附带的修复模板采用同样写法：修改已有 Element 时给这个示例，新增时仍给 ADDED 示例。
  - identity: self-review-boundaries
    nature: normative
    decision: accepted
    content: |
      必填字段不能删除：MODIFIED 中 definition 为空，或 kind、definition、contract 为 null 时报错。同一对象仍只能有一处声明操作。`xirang delta writeback` 只写必要字段：只改 Section 时写 entity 与 identity，声明有变化时写 operation: MODIFIED 与变化字段，新增时写完整内容。
  - identity: acceptance-criteria
    nature: normative
    decision: accepted
    content: |
      - 只写 entity、identity 与 Section 操作的单元首次校验通过，声明不变。
      - MODIFIED 只改变写出的字段，null 删除可选字段，空列表与删除可以区分，必填字段不能删除。
      - operation 下出现不认识的字段、没有 operation 却写了声明字段时报错，诊断指出对象、字段与修正方式，所附示例与场景相符。
      - 写回后重新编译的结果与提交内容一致。
      - 指导中的示例能通过实际校验；四种 Agent 工具的生成内容与源文件一致。
      - 用两个只改 Section 的案例各跑一次 Propose，检查首次校验不再因宿主声明失败。样本太小，不据此宣称通过率提升幅度。
  - identity: docs-example-sync
    nature: normative
    decision: accepted
    content: |
      Agent 建议，随 Design Summary 提出，用户未反对：docs/getting-started.md 与 docs/concepts.md 中只改 Section 的示例去掉抄写的 kind、parent 与 definition。
  - identity: no-effect-modified
    nature: normative
    decision: excluded
    content: |
      曾确认恢复拒绝没有实际变化的 MODIFIED，后随简化撤回，见 drop-no-effect-check。
  - identity: modified-known-fields-only
    nature: normative
    decision: accepted
    content: |
      用户确认：「实际上既然有了显式修改说明，那么就应该要求下方的内容在cli处理的字段范围内的。」
      写了 `operation: MODIFIED` 的 Element Declaration 与 Kind 单元，frontmatter 只能包含框架认识的字段；出现其他字段（如错拼的 defintion、旧的 title、用户自定义字段）时报错。
      这改变 2026-12-18 enduring-model-authoring 中“Delta 不因有自定义字段拒绝输入”的约定（custom-metadata-outside-delta 与 semantic-model「用户元数据」）对 MODIFIED 的适用。原理由之一是完整写法会抄入自定义字段，只写变化字段后不再成立。仍然有效的部分不变：自定义字段由用户直接维护，不通过 Delta 增删改；重写已有单元时从当前模型保留。
  - identity: known-fields-scope
    nature: normative
    decision: excluded
    content: |
      作废：为 ADDED、定位单元和 MODIFIED 分别规定自定义字段的处理及写回时的保留规则。由 custom-fields-not-maintained 统一取代。
  - identity: simplify-delta-rules
    nature: normative
    decision: accepted
    content: |
      用户指出现有设计过于复杂，要求简化。用户原话要点：
      - 「对于 delta element, 通过 identity 和 entity唯一定位， 所以如果要修改identity名称只有 Remove add 渠道」
      - 「被operation修饰的字段需要是cli识别的，其他的字段cli处理」（按上下文理解为“其他字段 CLI 不处理”）
      - 「element 字段天然就包含了kind,不应该区别描述」：所有字段使用同一条规则，不为 kind 或 Kind 对象另设说明。
      - 「新增的element没有operation:MODIFIED说法，写的内容都是新增」
      - 「如果要删除某个内容，通过 field:null（类似的表述，需要符合业界习惯） 显式置空完成」
      与此冲突的既有条目以本条为准。已写成的 Change 制品在写法确认后按简化方案重写。
  - identity: custom-fields-not-maintained
    nature: normative
    decision: accepted
    content: |
      用户裁决：「cli不去维护非cli职责字段的内容，也不保证非维护字段的声明周期，完全可能随时丢弃。」
      取代 2026-12-18 enduring-model-authoring 的 preserve-omitted-element-metadata（重写单元时保留自定义字段）。CLI 读取时仍忽略不认识的字段；重写单元时不再保留。
      影响：本项目当前模型中只有 metamodel/perspective.md 的 nodePresentation 属于这类字段，CLI 已不使用它。
  - identity: update-test-change
    nature: normative
    decision: accepted
    content: |
      用户要求：「旧的测试change本次apply的时候，顺手更新。」Apply 时更新活动 Change test-change-derived-view，使其符合新写法并通过校验。它目前因引用已不存在的 Element 与 Relationship 而有 4 个错误。
  - identity: operation-per-field
    nature: normative
    decision: accepted
    content: |
      用户确认（「可以」）：frontmatter 中 `operation: MODIFIED` 只写一次，表示下面写出的字段都要修改；没写的字段不变。不采用每个字段上方各写一次 operation，因为 YAML 不允许同一层出现重复的键（CLI 实测报 Map keys must be unique，PyYAML 静默只留最后一个）。
  - identity: locate-only-unit-simplification
    nature: normative
    decision: accepted
    content: |
      用户确认（「可以」）：没有 operation 的 Element 单元只写 entity 与 identity，用于定位所改的 Section；写出其他声明字段就报错，不与当前值或其他文件中的目标值比较。取代 undeclared-change-is-error 与 self-review-boundaries 中的比较规则。
  - identity: drop-no-effect-check
    nature: normative
    decision: accepted
    content: |
      用户确认（「可以」）：不恢复“没有实际变化的 MODIFIED 报错”，删去 Semantic Model 中这条未落实的要求。取代 no-effect-modified。
  - identity: operation-scope
    nature: normative
    decision: accepted
    content: |
      用户确认：ADDED 与 REMOVED 是对象级操作，MODIFIED 细到字段。ADDED 写完整内容，不与 MODIFIED 混用；REMOVED 只写 entity 与 identity；不写 operation 表示声明不变、只改 Section，只写 entity 与 identity。新 Element 的 Section 仍写在 `## ADDED Sections` 下。
  - identity: known-fields-under-any-operation
    nature: normative
    decision: accepted
    content: |
      用户确认（「yes」）：只要写了 operation，下面的字段就必须是 CLI 认识的，否则报错；ADDED 与 MODIFIED 不分开规定。取代 modified-known-fields-only 只针对 MODIFIED 的范围。
  - identity: added-project-root-parent
    nature: normative
    decision: accepted
    content: |
      用户选择 A：新增 Project Root 时可省略 `parent`，与显式写 `parent: null` 等价。`ADDED` 的完整性要求作用于完整目标，不强制重复声明根节点的默认父级。非根 Element 仍需指定直接父级；唯一根、层级和 Kind 约束照常校验。`MODIFIED` 中省略 `parent` 仍表示保持原值。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
