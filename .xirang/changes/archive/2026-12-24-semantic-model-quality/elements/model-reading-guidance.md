---
entity: element-declaration
identity: model-reading-guidance
---

## MODIFIED Sections

### Section: 从总览找到负责的承诺

Semantic Model 读取指导 SHALL 使执行者围绕当前问题取得充分依据，而不通读整个模型：

1. 以 [Arch Outline](element:arch-outline) 了解项目由什么组成，依据 Definition 选择相关分支并逐层展开。
2. 完整读取负责该问题的 Element 的 Contract。所依赖的内容有一部分写在被引用的 Element 中时，接着读取那个 Element 的 Contract，它又把内容交给别处时同样处理；只是顺带提到某个概念的链接不必读取。祖先 Element 的 Contract 只在引用或检索结果指向它时读取。
3. 同时按主题检索层级没有指向的承诺。[Arch Search](element:arch-search) 只匹配 identity、Definition 与 Section 标题；Contract 正文使用环境中可用的检索工具，在 `.xirang/model/` 内查找。命中后完整读取相关 Element，不凭片段下结论，也不把搜不到当作模型没有规定。
4. 需要核实局部影响时用 [Arch Impact](element:arch-impact)，再按 identity 以 [Arch Query](element:arch-query) 取得所需内容，不批量查询全部影响对象。

扩大读取或批量查询前，说明它要回答的具体问题，只包含回答该问题所需的对象。能说清哪些承诺已经回答问题、当前判断依赖哪些承诺时，停止展开。完整 Declaration 和 Contract 不摘要、不截断，不从名称、旧摘要或代码猜测缺失的语义。

何时读取、针对哪个模型状态、为了什么作判断，由各阶段与角色规定。各阶段与内联公共基础的角色在导航或解读 Semantic Model 前取得本指导，由各自入口给出触发；Build 在概括已有模型与选择基线前同样取得。

### Section: Key Examples

#### 渐进模型读取

impact 返回多个标识时，只 query 当前判断需要的完整语义；整体上下文丢失时恢复 outline，输出截断时取得缺失内容，不用旧摘要补猜。

#### 从正文检索到祖先的原则

修改一段提示词时，按“上下文内容设计原则”检索模型，命中 `project.root` 的 Contract 正文。虽然默认不读取祖先 Contract，此时完整读取该 Contract，并以其中的上下文内容设计原则作为依据。

#### 搜不到不等于没有规定

`xirang arch search "兼容层"` 没有命中某条只写在 Contract 正文中的规则。执行者再在 `.xirang/model/` 内检索正文，找到负责的 Element 并完整读取，而不是据此认为模型没有规定。

#### 引用是否承载所需的内容

`check-command` 写明校验不因正文长度产生诊断，并以链接说明长度不是划分 Section 的依据。判断一段长正文是否应当拆成两个 Section 时，依据写在被引用的 `section` 中，接着读取它；只判断校验会不会报告诊断时，`check-command` 已经足够，不必读取 `section`。
