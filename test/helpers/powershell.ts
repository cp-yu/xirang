import { spawnSync } from 'node:child_process';

// Only tests that inspect existing profiles require a local PowerShell runtime.
const candidates = process.platform === 'win32' ? ['pwsh', 'powershell.exe'] : ['pwsh'];
export const hasPowerShell = candidates.some(shell =>
  spawnSync(shell, ['-NoProfile', '-NonInteractive', '-Command', 'exit 0'], { timeout: 10000 }).status === 0
);
