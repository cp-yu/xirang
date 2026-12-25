## Why

提升 Candidate 时，CLI 先把它整体设为只读，提升失败或清理时再统一改成文件 0644、目录 0755，不恢复原来的权限。用户收紧过权限的文件因此变得更宽。文件有硬链接时，链接到的文件一起改变，提升成功时也是如此。

只读并不承担实际保护：提升开始时 Candidate 已移出原路径，写入模型的是复检时读入的内容，写后还会复核审阅摘要。不再修改权限即可消除这个问题，也不必记录和恢复原权限。

## Improvement Goals

### 提升不改变 Candidate 的权限

`xirang candidate promote` 及其失败恢复不修改 Candidate 中文件与目录的权限，经硬链接指向同一文件的其他路径不受影响。提升期间的改动靠审阅摘要复核发现，不靠只读阻止写入。

不包括：

- 新增 Agent 提示词规则。
- 处理 Candidate 中只读子目录使旧内容删不掉的情况。
- 成功提升后 `.xirang/model/` 中文件的权限。

## Impact

- 执行 `xirang candidate promote` 的用户：Candidate 的权限保持原样，硬链接到的文件不再被改动。
- Linux 上，Candidate 的子目录为只读时，提升仍成功，但移走的旧内容删不掉，下一次 `xirang candidate init` 或 `promote` 报 `EACCES`。旧版 CLI 提升中断留下的只读残留同样如此。执行 `chmod -R u+w .xirang/.candidate-promotion-*` 后重试。
