import { realpath } from 'node:fs/promises';
import path from 'node:path';
import { Command, Option } from 'commander';
import { checkoutIdentity, dirtyPaths, gitOutput } from '../core/quality/baseline.js';
import { QUALITY_FILE, readQualityRecord } from '../core/quality/engine.js';
import { validateChangeExists } from './workflow/shared.js';

async function baselineAt(root: string, name: string) {
  await validateChangeExists(name, root, { activeOnly: true });
  const changeDir = path.join(root, '.xirang', 'changes', name);
  const { baseline } = await readQualityRecord(changeDir);
  if (!baseline) throw new Error('Missing Change baseline. Run xirang quality baseline first.');
  await gitOutput(root, ['rev-parse', '--verify', baseline.baseCommit + '^{commit}']);
  return { changeDir, baseline };
}

export async function reviewCheck(cwd: string, name: string, kind: string, projectRoot: string, earlyPartial = false) {
  if (!path.isAbsolute(projectRoot)) throw new Error('project-root must be absolute.');
  if (!['full-change', 'incremental'].includes(kind) || (earlyPartial && kind !== 'incremental')) throw new Error('Invalid Review kind or early-partial assignment.');
  const { checkoutRoot, branchName } = await checkoutIdentity(cwd);
  if (path.relative(await realpath(projectRoot), await realpath(checkoutRoot)) !== '') throw new Error('Launch checkout differs from project-root.');
  const { changeDir, baseline } = await baselineAt(checkoutRoot, name);
  const head = (await gitOutput(checkoutRoot, ['rev-parse', '--verify', 'HEAD^{commit}'])).trim();
  const implementation = path.relative(baseline.checkoutRoot, checkoutRoot) === '' && branchName === baseline.branchName;
  if (earlyPartial) {
    if (branchName) throw new Error('Early partial Review requires detached HEAD.');
    await gitOutput(checkoutRoot, ['merge-base', '--is-ancestor', baseline.baseCommit, head]);
    await gitOutput(checkoutRoot, ['merge-base', '--is-ancestor', head, 'refs/heads/' + baseline.branchName]);
  } else if (!implementation) throw new Error('Review requires the recorded implementation branch and checkout.');
  const qualityPath = path.relative(checkoutRoot, path.join(changeDir, QUALITY_FILE)).split(path.sep).join('/');
  const dirty = (await dirtyPaths(checkoutRoot)).filter(p => !(implementation && p === qualityPath));
  if (dirty.length) throw new Error('Review checkout has uncommitted paths: ' + JSON.stringify(dirty));
  return { baseCommit: baseline.baseCommit, head };
}

export async function changedFiles(root: string, name: string) {
  const { baseline } = await baselineAt(root, name);
  const files = await gitOutput(root, ['diff', '--no-ext-diff', '--no-renames', '--name-only', '-z', baseline.baseCommit, 'HEAD', '--']);
  return [...new Set([...files.split('\0').filter(Boolean), ...await dirtyPaths(root)])].sort();
}

export function registerWorkspaceCommands(program: Command) {
  const workspace = program.command('workspace').description('Query a checkout relative to its Change baseline');
  workspace.command('review-check <change-name>')
    .addOption(new Option('--kind <kind>', 'Review assignment').choices(['full-change', 'incremental']).makeOptionMandatory())
    .requiredOption('--project-root <path>', 'Absolute root of the assigned checkout')
    .option('--early-partial', 'Check a detached early partial Review checkout')
    .option('--json', 'Print snapshot as JSON')
    .action(async (name, options) => {
      console.log(JSON.stringify(await reviewCheck(process.cwd(), name, options.kind, options.projectRoot, options.earlyPartial)));
    });
  workspace.command('changed-files <change-name>').option('--json', 'Print paths as a JSON array')
    .action(async (name, options) => {
      const paths = await changedFiles(process.cwd(), name);
      if (options.json) console.log(JSON.stringify(paths));
      else for (const filename of paths) console.log(filename);
    });
}
