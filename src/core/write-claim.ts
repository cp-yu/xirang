import { cliLiteral } from '../utils/cli-text.js';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { hostname } from 'node:os';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { CliError } from '../utils/diagnostic-registry.js';
import { describeError, diagnostic } from '../utils/output.js';

const execFileAsync = promisify(execFile);

export function runWindowsPowerShell(script: string, env: NodeJS.ProcessEnv = process.env) {
  const powershell = path.join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
  return execFileAsync(powershell, ['-NoProfile', '-NonInteractive', '-Command', script], { env, windowsHide: true });
}

const CLAIM_HOST = createHash('sha256').update(hostname()).digest('hex').slice(0, 16);

async function readProcessIdentity(pid: number): Promise<string | undefined> {
  const identity = await (async () => {
    if (process.platform === 'linux') {
      const stat = await fs.readFile(`/proc/${pid}/stat`, 'utf8');
      // The command name can itself contain spaces and parentheses; starttime is field 22.
      const start = stat.slice(stat.lastIndexOf(')') + 1).trim().split(/\s+/)[19];
      return start && await fs.readFile('/proc/sys/kernel/random/boot_id', 'utf8') + start;
    }
    if (process.platform === 'win32') {
      const { stdout } = await runWindowsPowerShell(`(Get-Process -Id ${pid} -ErrorAction Stop).StartTime.ToUniversalTime().Ticks`);
      return stdout.trim();
    }
    const { stdout } = await execFileAsync('/bin/ps', ['-p', String(pid), '-o', 'lstart=', '-o', 'comm='], {
      env: { ...process.env, LC_ALL: 'C', TZ: 'UTC' },
    });
    return stdout.trim();
  })().catch(() => undefined);
  return identity ? createHash('sha256').update(identity).digest('hex').slice(0, 16) : undefined;
}

let ownProcessIdentity: Promise<string | undefined> | undefined;

function processIdentity(pid: number): Promise<string | undefined> {
  return pid === process.pid ? ownProcessIdentity ??= readProcessIdentity(pid) : readProcessIdentity(pid);
}

async function claimIsLive(name: string): Promise<boolean> {
  const owner = /^([\da-f]{16})-([1-9]\d*)-(?:([\da-f]{16})-)?/.exec(name);
  if (!owner) return false;
  if (owner[1] !== CLAIM_HOST) return true;
  const pid = Number(owner[2]);
  if (!Number.isSafeInteger(pid) || pid > 0x7fff_ffff) return true;
  try { process.kill(pid, 0); }
  catch (error) {
    const { code } = error as NodeJS.ErrnoException;
    if (code === 'ESRCH') return false;
    if (code !== 'EPERM') return true;
    // Permission to signal the PID is separate from permission to read its start identity.
  }
  if (!owner[3]) return true;
  const current = await processIdentity(pid);
  return current === undefined || current === owner[3];
}

type Operation = 'archive' | 'candidate';

export async function requireNoCompetingWrite(directory: string, operation: Operation, ownClaim?: string): Promise<void> {
  const prefix = `.${operation}-lock-`;
  for (const name of await fs.readdir(directory)) {
    if (name === ownClaim || !name.startsWith(prefix) || !await claimIsLive(name.slice(prefix.length))) continue;
    const label = operation === 'archive' ? 'An archive' : 'A Candidate write';
    throw new CliError(operation === 'archive' ? 'ARCHIVE_WRITE_BUSY' : 'CANDIDATE_WRITE_BUSY', `${label} is in progress (${path.join(directory, name)}). Retry once it finishes. If this marker is stale, confirm no ${operation} writer is running and inspect the workspace before removing it.`);
  }
}

export async function withWriteClaim<T>(directory: string, operation: Operation, commit: () => Promise<T>, json?: boolean): Promise<T> {
  const identity = await processIdentity(process.pid);
  // Publish a unique claim before checking for competitors. Overlapping claims cannot both commit.
  const claim = await fs.mkdtemp(path.join(directory, `.${operation}-lock-${CLAIM_HOST}-${process.pid}-${identity ? `${identity}-` : ''}`));
  try {
    await requireNoCompetingWrite(directory, operation, path.basename(claim));
    return await commit();
  } finally {
    try { await fs.rmdir(claim); }
    catch (error) {
      diagnostic(`Cannot release the ${operation} lock ${cliLiteral(claim)} (${cliLiteral(describeError(error))}).`, `${operation.toUpperCase()}_LOCK_CLEANUP`, json);
    }
  }
}
