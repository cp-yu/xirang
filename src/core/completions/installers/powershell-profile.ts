import { spawnSync } from 'node:child_process';

// Pass the profile as data, never as a command or a file to load. Only return
// offsets: PowerShell and JavaScript both index strings in UTF-16 code units.
const inspectProfile = `
$ErrorActionPreference = 'Stop'
$source = [Text.Encoding]::Unicode.GetString([Convert]::FromBase64String([Console]::In.ReadToEnd()))
$tokens = $errors = $null
$ast = [System.Management.Automation.Language.Parser]::ParseInput($source, [ref]$tokens, [ref]$errors)
if ($errors.Count) { exit 2 }
foreach ($token in $tokens) {
  if ($token.Kind -eq 'Comment') {
    $start = $token.Extent.StartOffset
    [Console]::WriteLine(('{0}:{1}' -f $start, ($start + $token.Text.TrimEnd().Length)))
  }
}
foreach ($statement in $ast.EndBlock.Statements) {
  if ($statement -is [System.Management.Automation.Language.PipelineAst] -and
      $statement.PipelineElements.Count -eq 1 -and $statement.PipelineElements[0].InvocationOperator -eq 'Dot') {
    [Console]::WriteLine(('{0}:{1}' -f $statement.Extent.StartOffset, $statement.Extent.EndOffset))
  }
}
[Console]::WriteLine('ok')
`;

function profileExtents(content: string): Set<string> {
  const shells = process.platform === 'win32' ? ['pwsh', 'powershell.exe'] : ['pwsh'];
  for (const shell of shells) {
    const result = spawnSync(shell, ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command', inspectProfile], {
      input: Buffer.from(content, 'utf16le').toString('base64'), encoding: 'utf8', windowsHide: true, timeout: 10000,
    });
    if ((result.error as NodeJS.ErrnoException | undefined)?.code === 'ENOENT') continue;
    if (result.status === 2) throw new Error('PowerShell reported a profile syntax error');
    const spans = result.stdout?.trimEnd().split(/\r?\n/);
    if (result.error || result.status !== 0 || spans?.pop() !== 'ok' || spans.some(span => !/^\d+:\d+$/.test(span))) {
      throw new Error('Cannot inspect the profile with the PowerShell parser');
    }
    return new Set(spans);
  }
  throw new Error('PowerShell is required to inspect an existing profile');
}

/** Only standalone comments and top-level dot-source statements can be managed. */
export function profileLines(content: string) {
  const lines: string[] = content.match(/[^\r\n]*(?:\r\n|[\r\n])|[^\r\n]+$/g) ?? [];
  const spans = content ? profileExtents(content) : new Set<string>();
  let offset = 0;
  const code = lines.map(line => {
    const start = offset + line.length - line.trimStart().length;
    offset += line.length;
    const text = line.trim();
    return spans.has(`${start}:${start + text.length}`) ? text : '';
  });
  return { lines, code };
}
