import { spawnSync } from 'node:child_process';

// Pass the profile as data, never as a command or a file to load. Only return
// offsets: PowerShell and JavaScript both index strings in UTF-16 code units.
const inspectProfile = `
$ErrorActionPreference = 'Stop'
$target = [Text.Encoding]::Unicode.GetString([Convert]::FromBase64String([Console]::In.ReadLine()))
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
$imports = $ast.FindAll({
  param($node)
  $node -is [System.Management.Automation.Language.CommandAst] -and $node.InvocationOperator -eq 'Dot'
}, $true)
foreach ($command in $imports) {
  $path = $command.CommandElements[0]
  if ($path -isnot [System.Management.Automation.Language.StringConstantExpressionAst] -or $path.Value -cne $target) { continue }
  $parent = $command.Parent
  while ($parent -and $parent -isnot [System.Management.Automation.Language.FunctionDefinitionAst]) { $parent = $parent.Parent }
  if ($parent) { continue }
  $block = $command.Parent.Parent
  if ($block -isnot [System.Management.Automation.Language.NamedBlockAst] -or $block.Parent -ne $ast -or
      $command.Parent.PipelineElements.Count -ne 1) { exit 3 }
  [Console]::WriteLine(('dot:{0}:{1}' -f $command.Extent.StartOffset, $command.Extent.EndOffset))
}
[Console]::WriteLine('ok')
`;

function profileExtents(content: string, target: string, version: 'existing' | 'proposed'): Set<string> {
  const input = [target, content].map(text => Buffer.from(text, 'utf16le').toString('base64')).join('\n');
  const shells = process.platform === 'win32' ? ['pwsh', 'powershell.exe'] : ['pwsh'];
  for (const shell of shells) {
    const result = spawnSync(shell, ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command', inspectProfile], {
      input, encoding: 'utf8', windowsHide: true, timeout: 10000,
    });
    if ((result.error as NodeJS.ErrnoException | undefined)?.code === 'ENOENT') continue;
    if (result.status === 2) throw new Error(`PowerShell reported a syntax error in the ${version} profile`);
    if (result.status === 3) throw new Error('Cannot safely manage a nested PowerShell import');
    const spans = result.stdout?.trimEnd().split(/\r?\n/);
    if (result.error || result.status !== 0 || spans?.pop() !== 'ok' || spans.some(span => !/^(?:dot:)?\d+:\d+$/.test(span))) {
      throw new Error('Cannot inspect the profile with the PowerShell parser');
    }
    return new Set(spans);
  }
  throw new Error('PowerShell is required to inspect an existing profile');
}

/** Only standalone comments and top-level dot-source statements can be managed. */
export function profileLines(content: string, target: string, version: 'existing' | 'proposed' = 'existing') {
  const lines: string[] = content.match(/[^\r\n]*(?:\r\n|[\r\n])|[^\r\n]+$/g) ?? [];
  const spans = content ? profileExtents(content, target, version) : new Set<string>();
  // Target identity comes from the AST, not the spelling or quoting of a managed line.
  const importsTarget = [...spans].some(span => span.startsWith('dot:'));
  let offset = 0;
  const code = lines.map(line => {
    const start = offset + line.length - line.trimStart().length;
    offset += line.length;
    const text = line.trim();
    const span = `${start}:${start + text.length}`;
    if (spans.delete(`dot:${span}`)) return text;
    return spans.has(span) ? text : '';
  });
  if ([...spans].some(span => span.startsWith('dot:'))) {
    throw new Error('Cannot safely isolate the PowerShell import on its own line');
  }
  return { lines, code, importsTarget };
}
