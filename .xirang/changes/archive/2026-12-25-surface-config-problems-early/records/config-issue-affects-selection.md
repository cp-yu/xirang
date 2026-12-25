---
entity: decision-record
change: surface-config-problems-early
semanticModelFingerprint: 595662b8d13eb085822531245a3231134651367aed5beb180f43df5e84ed6790
baseCommit: 26a583ff2db8316a48f9c01a3b8f5d827dc48e7c
---
schemaVersion: 5
context: change
entries:
  - identity: affects-definition
    nature: normative
    decision: accepted
    content: |
      为「按请求范围报告问题」补上定义：某个问题使所选字段的返回值被省略、回退或改变，才算影响该字段。
      用户原话：「增加这个定义可以的。」
      讨论时用的例子：启用扩展 A、B，B 的 extension.yaml 写坏。查询 extensions 仍得到 [A, B]，值没有变，不算影响，合为一条 info。
  - identity: definition-placement
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户未提出异议：定义写在 config-command，不放到 results-and-diagnostics。只有 xirang config project 按是否影响所选字段决定逐条报告还是合并；xirang list 和 Change 状态查询只用 affects 标出受影响的数据。
  - identity: definition-rationale
    nature: informative
    decision: accepted
    content: |
      现有要求没有说明什么算「影响所选数据」，有两种读法。apply-correction-guidance 的实验中，同一 LLM 只看要求和输出，40 次都没有以诊断范围为由判错误做法不符合；补上定义后 10 次都判为不符合。只试了一个 LLM 和一个例子。
  - identity: code-alignment
    nature: normative
    decision: accepted
    content: |
      同一 Change 中一并修正与定义不一致的两处代码及相应测试。用户原话：「看着ok」。
      1. 扩展声明损坏，导致查询该扩展的字段失败时，直接指出哪个扩展文件读不了，不再计入「不影响所选字段」。文件坏到连扩展名都读不出来时，说明它可能是原因，不断言有关或无关。
      2. 扩展声明只有无害的警告、所选值照常返回时，不再逐条警告，并入「另有 N 个问题」的 info，相应修改 test/integration/hooks-command.test.ts。
  - identity: unknown-tag-on-selected-field
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户未提出异议：所选字段自身的值带有无法识别的 YAML 标签（如 context: !foo hello）时，返回值丢掉了标签，算作「改变」，继续逐条警告，不改现有行为。
      扩展声明中的标签警告不同：它不在所选值上，所选值照常返回，按 code-alignment 第 2 项合并。
  - identity: fail-at-stage-start
    nature: normative
    decision: accepted
    content: |
      只要有一个启用扩展的指导文件缺失，任何阶段一开始就报错停下，不等用到该挂接点时才发现。用户原话：「我觉得可以任何阶段一开始就报错停下。」
      做法：读取任一挂接点时，检查所有启用扩展声明的全部指导文件，指出出错的扩展和文件。替换 extensions「读取与预览指导」中只校验「本点引用的指导文件」的规则，并修改相应测试。
      已向用户说明的代价：Apply 的指导文件缺失时，Explore 也会停下。
  - identity: stage-start-other-problems
    nature: normative
    decision: accepted
    content: |
      原则：以后会让工作停下的配置问题，阶段一开始就报错停下。用户原话：「ok的。」
      在 fail-at-stage-start 之外，再纳入：
      - decomposition、correctionReview、optimizationReview 所指文件缺失或不可读，包括未配置时的默认文件。
      - 扩展的配置值无法表示，如 .inf。
      保持不变：
      - 非法值、未知字段、项目 hooks 中的未知挂接点，仍在阶段开始时警告并要求询问用户，不停下。程序能用默认值或略去该项继续。例外见 invalid-guidance-path 与 invalid-extensions-stops。
      - git.commitGuide 所指文件缺失仍只在读取时警告，按常规写法继续。
      - xirang archive 和 xirang candidate promote 自带的检查不扩大：到那一步工作已经做完，不该被无关的文件缺失拦住。
      已向用户说明的代价：即使这次用不到某份指导，它缺失时也要先修好才能开工。
  - identity: stage-start-evidence
    nature: informative
    decision: accepted
    content: |
      改动前实测 xirang hooks --read explore.before：YAML 损坏、不兼容字段、扩展目录缺失、声明损坏、重名、扩展的挂接点名写错，已报错停下；非法值、未知字段、项目 hooks 中的未知挂接点只警告；扩展指导文件、三份指导文件、git.commitGuide 所指文件缺失和扩展配置值无法表示，没有任何提示。
      复审指导缺失要到 Apply 后期才暴露，返工代价最大。
  - identity: config-query-stays-lenient
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户未提出异议：xirang config project 不改成遇到任何扩展问题都报错。扩展损坏时仍要能查询 context 或启用列表来排查。报错停下只放在 xirang hooks --read。
  - identity: invalid-guidance-path
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户审阅设计摘要后未提出异议并要求进入 Propose：decomposition、correctionReview、optimizationReview 的路径值本身不合法（如 ../x.md）时，也在阶段一开始报错停下。
      依据：现行规则略去该项且不用默认文件顶替，之后读取必然失败，符合 stage-start-other-problems 的原则。这是对其中「非法值只警告」的例外，其他非法值不变。
  - identity: archive-points-keep-scope
    nature: normative
    decision: accepted
    content: |
      读取 archive.before、archive.after 和 build.after 时保持现有检查范围，即所有启用扩展的声明和本挂接点引用的指导文件，不做阶段开始时的完整检查。
      这一项由 Agent 在 Propose 提出，用户审阅后答复「可以apply了」确认。
      依据：用户同意「归档和提升 Candidate 不加这些检查：到那一步工作已经做完，不该被无关的文件缺失拦住」。archive.before 也由 xirang hooks --read 读取，若做完整检查，归档仍会被拦住。
      其余挂接点按 fail-at-stage-start 和 stage-start-other-problems 检查。
  - identity: invalid-extensions-stops
    nature: normative
    decision: accepted
    content: |
      extensions 没写成列表，或某项不是非空字符串时，阶段一开始就报错停下；归档和提升 Candidate 仍只警告。
      用户看过实测结果和建议后答复：「需要修改的」。
      实测例子：[git, {path: ./v}] 与 ./v 原先只警告并继续，扩展的要求没有送达。
      依据：用户明明想启用扩展，工作却在缺少它要求的情况下继续；扩展目录不存在时本来就会停工。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
