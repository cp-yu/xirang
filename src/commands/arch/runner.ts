import { spawn } from 'node:child_process';
import { describeError, diagnostic } from '../../utils/output.js';
import { existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export type LikeC4Runner = (args: string[], options?: {
  json?: boolean;
  captureFailureOutput?: boolean;
  onServerReady?: (send: (message: object) => void) => void;
  startupManifestFallback?: (message: string) => object;
}) => Promise<void>;

// The LikeC4 CLI loads its runtime dependencies (language-server, language-services,
// core, layouts, ...) from the built `dist/` of these packages. Sources newer than
// the artifacts would make the viewer silently exercise a stale build, so they are
// the scope of the staleness check.
// The `diagram`, `react`, and `likec4-spa` packages are included because their src
// files feed into the LikeC4 app bundle (__app__) and the xirang view depends on
// them; changes to those files must be reflected without a manual likec4 rebuild.
export const CLI_RUNTIME_PACKAGES = [
  'likec4',
  'language-server',
  'language-services',
  'vite-plugin',
  'core',
  'layouts',
  'log',
  'config',
  'generators',
  'diagram',
  'react',
  'likec4-spa',
] as const;

export interface LikeC4Layout {
  packagesRoot: string;
  distBin: string;
  tsxCli: string;
  cliSource: string;
}

const defaultLayout: LikeC4Layout = {
  packagesRoot: fileURLToPath(new URL('../../../likec4/packages', import.meta.url)),
  distBin: fileURLToPath(new URL('../../../likec4/packages/likec4/bin/likec4.mjs', import.meta.url)),
  tsxCli: fileURLToPath(new URL('../../../likec4/node_modules/tsx/dist/cli.mjs', import.meta.url)),
  cliSource: fileURLToPath(new URL('../../../likec4/packages/likec4/src/cli/index.ts', import.meta.url)),
};

/** True when any CLI-runtime package has sources newer than its dist artifacts. */
export function isLikeC4DistStale(layout: LikeC4Layout = defaultLayout): boolean {
  for (const pkg of CLI_RUNTIME_PACKAGES) {
    const src = path.join(layout.packagesRoot, pkg, 'src');
    const dist = path.join(layout.packagesRoot, pkg, 'dist');
    // Production deploys contain the bundled CLI package, not workspace sources.
    if (!existsSync(src)) continue;
    if (!existsSync(dist)) return true;
    if (newestMtime(src) > newestMtime(dist)) return true;
  }
  return false;
}

export interface LikeC4Launch {
  /** Full argument list to pass after `process.execPath`. */
  argv: string[];
  mode: 'dist' | 'source';
}

// Staleness detection is enabled by default during development. In a published
// install the shipped dist is authoritative and src mtimes are meaningless, so
// set XIRANG_LIKEC4_STALE_CHECK=0 to disable.
const STALE_CHECK_ENV = 'XIRANG_LIKEC4_STALE_CHECK';

/**
 * Resolves how to run a LikeC4 CLI invocation. With staleness detection enabled
 * (dev/test only), falls back to running the CLI from source (tsx with the
 * `sources` condition) when dist is stale, so tests never exercise a silent old
 * build. Production deployments omit workspace sources, so their shipped dist
 * remains authoritative.
 */
export function resolveLikeC4Command(args: string[], layout: LikeC4Layout = defaultLayout): LikeC4Launch {
  if (process.env[STALE_CHECK_ENV] !== '0' && isLikeC4DistStale(layout)) {
    return { argv: [layout.tsxCli, '--conditions=sources', layout.cliSource, ...args], mode: 'source' };
  }
  return { argv: [layout.distBin, ...args], mode: 'dist' };
}

const STALE_WARNING =
  'warning: LikeC4 sources are newer than dist; running the CLI from source (tsx).\n' +
  'Run `pnpm build` (or `pnpm --dir likec4 build`) to compile the production build.\n';

export const runLikeC4: LikeC4Runner = async (args, options = {}) => {
  const { argv, mode } = resolveLikeC4Command([...args, '--log-level', 'warning']);
  if (mode === 'source' && !existsSync(argv[0]!)) {
    throw new Error('LikeC4 dist is stale and tsx is unavailable; run `pnpm likec4:build` first.');
  }
  if (mode === 'source') diagnostic(STALE_WARNING.trim(), 'LIKEC4_STALE_BUILD');
  await new Promise<void>((resolve, reject) => {
    const child = spawn(process.execPath, argv, { stdio: ['ignore', 'pipe', 'pipe', 'ipc'] });
    let stdout = '';
    let stderr = '';
    const report = (chunk: string) => {
      if (chunk.trim()) diagnostic(chunk.trim(), 'LIKEC4_DIAGNOSTIC', options.json);
    };
    const send = (message: object) => {
      if (child.connected) child.send(message, error => {
        if (error) diagnostic(error.message, 'LIKEC4_IPC_FAILED');
      });
    };
    child.stdout?.setEncoding('utf8').on('data', (chunk: string) => {
      if (options.captureFailureOutput) stdout += chunk;
      else report(chunk);
    });
    child.stderr?.setEncoding('utf8').on('data', (chunk: string) => {
      if (options.captureFailureOutput) stderr = (stderr + chunk).slice(-16_384);
      report(chunk);
    });
    child.on('message', message => {
      const event = message as { type?: string; message?: string; urls?: { local: string[]; network: string[] } };
      if (event.type === 'xirang-request-startup-fallback' && typeof event.message === 'string') {
        try {
          const manifest = options.startupManifestFallback?.(event.message);
          send({ type: 'xirang-startup-fallback', manifest });
        } catch (error) {
          send({ type: 'xirang-startup-fallback', error: describeError(error) });
        }
      } else if (event.type === 'xirang-server-ready' && event.urls) {
        options.onServerReady?.(send);
        if (options.json) console.log(JSON.stringify({ urls: event.urls }));
        else for (const url of [...event.urls.local, ...event.urls.network]) console.log(url);
      }
    });
    child.once('error', reject);
    child.once('close', code => {
      if (code === 0) resolve();
      else {
        // The validator prints the source location and reason; keep them in the error
        // as well as the CLI stream so the Browser can show the actual failure.
        const details = options.captureFailureOutput ? describeValidationFailure(stdout, stderr) : '';
        reject(new Error(`LikeC4 exited with code ${code}${details ? `: ${details}` : ''}`));
      }
    });
  });
};

function describeValidationFailure(stdout: string, stderr: string): string {
  try {
    const { errors } = JSON.parse(stdout) as { errors?: Array<{file: string; line: number; message: string}> };
    if (errors?.length) return errors.map(({ file, line, message }) => `${file}:${line}: ${message}`).join('\n');
  } catch { /* Non-validation launch errors are reported by the child on stderr. */ }
  return (stderr || stdout).replace(/\u001b\[[0-?]*[ -/]*[@-~]/g, '').trim();
}

function newestMtime(dir: string): number {
  let newest = 0;
  const walk = (current: string) => {
    let entries;
    try {
      entries = readdirSync(current, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        // Skip turbo-managed generate outputs and vendored installs inside src.
        if (entry.name === 'node_modules' || entry.name === '__app__'
          || entry.name === 'generated' || entry.name === 'generated-lib') continue;
        walk(full);
      } else {
        // Skip `*.generated.*` files (turbo `generate` outputs, e.g. layouts).
        if (entry.name.includes('.generated.')) continue;
        const mtimeMs = statSync(full).mtimeMs;
        if (mtimeMs > newest) newest = mtimeMs;
      }
    }
  };
  walk(dir);
  return newest;
}
