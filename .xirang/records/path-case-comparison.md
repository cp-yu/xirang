---
entity: decision-record
change: simplify-case-handling
semanticModelFingerprint: f22928edeed4e1bb1d0807eb5834708c6066ec0357e0de5a1303a7a32c61cb5c
baseCommit: bf4daef97e99056e95481017b52795a41ae7c3d2
---
schemaVersion: 5
context: change
entries:
  - identity: case-handling-scope
    nature: normative
    decision: accepted
    content: |
      路径比较不再为文件系统是否区分大小写做专门处理。用户原话：「这里感觉直接假设都是区分大小写就好了，区别太多情况其实没有必要」「覆盖丢失文件其实xirang cli只做最大尽力， 不管验证」。
      代码里已有的防覆盖检查照常保留，不新增保证，「尽力」不写进模型。
      只针对大小写这类边角情况，不放宽模型里针对具体操作的承诺，例如不覆盖已有归档、已有 Candidate，并发写质量记录互不丢失。
  - identity: model-path-sentence
    nature: normative
    decision: accepted
    content: |
      results-and-diagnostics「路径」一节：把「比较路径时考虑文件系统是否区分大小写」换成「命令按文件名查找时区分大小写；交付新增模型单元、新建或改名 Decision Record 时，只差大小写的文件名视为重名。」
      semantic-delta-application 和 decision-record-operations 不另加句子。
      前半句原为「命令比对文件名时区分大小写」：它与 expected --export、powershell-installer 不分大小写判断撞名相矛盾，用户认可改后要求进入 Propose。
      「新增」是 Propose 补的：不加则原已成对的单元在交付中被修改时也算重名。用户审阅后要求进入 Apply。
  - identity: remaining-findings
    nature: normative
    decision: accepted
    content: |
      核对报告（.roadmap/path-case.md）中 F04、F05、F07–F26 和 U01–U03 全部关闭，Roadmap 对应条目一并收掉，不做 macOS、Windows 验证。
      其中 F04 在 Windows 手动开启区分大小写、且有两个只差大小写的项目目录时可能写到另一个目录，同样不处理。
  - identity: first-delivery-fix
    nature: normative
    decision: accepted
    content: |
      修复 F06：首次交付、模型目录还不存在时，同时新增只差大小写的两个 Element，会因大小写探测找不到目录而失败。Linux 上也会发生（核对报告实测）。
  - identity: first-delivery-fix-method
    nature: normative
    decision: accepted
    content: |
      删掉 sync-writer 的大小写探测。交付时新写入的目标路径与另一单元的路径只差大小写，一律按冲突处理，写入前指出两个对象和路径并停止。模型中已经存在、这次没有新写入的文件不受影响。F06 随探测删除而消失。
      模型写法见 model-path-sentence。
  - identity: scope-rationale
    nature: informative
    decision: accepted
    content: |
      逐处修改要改约 20 个文件，还要在 macOS 和 Windows 上实际验证；剩余问题多数要写错大小写或手工只改过大小写才会触发，结果是报错或显示不准。
  - identity: case-only-names
    nature: normative
    decision: accepted
    content: |
      不做大小写探测。用户原话：「感觉这个探测不需要。 xirang cli认为不分大小写，然后避免仅有大小写区分的。」
  - identity: powershell-probe
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户未提出异议：powershell-installer 的同类探测一并删掉。PROFILE 与 XirangCompletion.ps1 的路径只差大小写时，一律按冲突拒绝。
  - identity: identity-validation-unchanged
    nature: normative
    decision: accepted
    content: |
      Agent 推导，用户未提出异议：只在写文件时拦截只差大小写的名称，不新增「identity 不得只差大小写」的模型校验规则。
  - identity: record-case-names
    nature: normative
    decision: accepted
    content: |
      record create 和 rename 把与另一记录只差大小写的名称当作已占用，改记录自身的大小写仍允许。现在 Linux 上可以同时建出 A.md 和 a.md。
  - identity: create-read-rule
    nature: normative
    decision: accepted
    content: |
      用户原话：「其实就是创建的时候不区分，读的时候区分」。
  - identity: create-read-boundaries
    nature: normative
    decision: accepted
    content: |
      读取时区分指 CLI 比对名称时不折叠大小写；系统本身能打开的另一种写法不另加代码拦截。
      candidate init --from、提升 Candidate、归档复制或搬运已有文件不算创建名称，保持现状。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
