## Why

Semantic Model 的层级按语义自顶向下精化，但 Element 内部的 Contract 以「一项承诺能否独立演进」划分 Section，形成平铺的承诺清单：承诺与产生它的机制相互孤立，Acceptance Case 可以与机制冲突，也可以只是无信息的凑数案例。语义模型是 Agent 忠实翻译的来源，这种表达缺口直接削弱用户的注意力效率与最终产品一致性。

## What Changes

- Section 改为以「可独立演进的机制或规则体」为单位，承诺写在产生它的机制中；该规则适用于全部 Element Contract，与 contractFormat 无关，4+N 是其在业务规格上的特化。
- 讨论用例子不进入规则正文；验收场景统一放在 Key Acceptance Cases，预期结果有本 Contract 适用规则为依据且有信息增量；业务规格保留「至少 1 个 Acceptance Case」的结构门禁，删除按类型的强制覆盖要求；写不出有信息增量的 Case 时按「规格缺口 → Kind 错配 → 粒度不当」诊断。
- Acceptance Case 改为具体化本 Contract 机制已定义的承诺，而不是容器 Section 的承诺。
- Semantic Model 的定义明确两个目标：提高用户注意力效率；使最终产品与模型保持一致。
- 写作指导、业务规格标准与 Build 独立语义审查清单同步上述判据；`section`、`acceptance-case`、`element-contract`、`business-specification-standard` 四个 Element 的 Contract 按新规范整份重写，作为第一批迁移样板。
- 其余旧式平铺 Contract 不在本次迁移；Propose 触及它们时先说明范围并询问是否局部重构。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `element-contract`: Contract 以机制或规则体表达承诺，适用全部 Contract；验收案例的规范依据、位置与信息增量；层级完整性与记法按机制重组。
- `section`: Section 边界由独立演进的机制决定；正文载体与表达边界合并为一个机制；业务规格必备大点中删除按类型的案例强制。
- `acceptance-case`: 由机制推出并具有信息增量；规范约束与测试契约；使用位置与差量归属。
- `business-specification-standard`: 4+N 内容结构合并表达；验收案例按信息增量选择并给出诊断顺序；语义审查纳入可推导性与信息增量。
- `design-record`: 编译已确认的规范验收场景时不分 Contract 类型，保留具体输入与结果，统一放入验收区。
- `authoring-conventions`: Section 以独立机制为单位；验收案例由适用机制推出且只补充机制未钉住的信息。
- `semantic-model-build`: 按机制划定 Section 边界；独立整体约束须表达而不必各自成 Section；独立语义审查复核机制边界与案例判据。

### Architecture Source

#### Added Elements

None

#### Modified Elements

- `section`: Definition 由「一项可独立演进的职责、保证、约束或行为」改为可独立演进的机制或规则体及其蕴含的承诺。
- `acceptance-case`: Definition 改为具体化本 Contract 机制已定义的承诺，并只补充机制未钉住的信息。
- `semantic-model`: Definition 明确用户注意力效率与最终产品一致性两个目标。

#### Removed Elements

None

#### Architecture Relations

None

## Impact

- 生成提示词源：`guidance/references/model/authoring.md`、`guidance/references/model/business-specification.md`、`guidance/references/build/review.md`、`guidance/references/records/compile.md`，以及由其生成的 `.xirang/references/` 与各工具工作面。
- 仓库配置：`.xirang/config.yaml` 的 `rules.proposal`。
- 公开入口：`docs/concepts.md` 的 Section 定义、验收案例选择与示范 Contract。
- 项目文档：`AGENTS.md` 中 Semantic Model、Section 与 Acceptance Case 的定义段落。
- CLI 结构校验行为不变；`test/fixtures/legacy-reference-bodies/` 与 `xirang-definition.md` 不修改。
