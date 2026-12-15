import { realpath } from 'node:fs/promises';
import path from 'node:path';
import type { Command } from 'commander';
import { CHANGE_ARCHIVE_DIR_NAME } from '../core/config.js';
import { activeRecord, assign, openAssignment } from '../core/quality/assignments.js';
import { dirtyPaths, gitOutput, resolveCommit } from '../core/quality/baseline.js';
import { assignments } from '../core/quality/command-schema.js';
import { invalid, parse, parseId, parseJson } from '../core/quality/input.js';
import { exits, flags, workspaceHelp } from '../core/quality/protocol.js';
import { validateChangeName } from '../utils/change-utils.js';
import { runOperation } from './quality.js';

function checkName(name: string) {
  if (!validateChangeName(name).valid || name === CHANGE_ARCHIVE_DIR_NAME) invalid('Invalid Change name.');
}

async function readAssignment() {
  if (process.stdin.isTTY) invalid('Provide one JSON assignment on stdin.');
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) chunks.push(Buffer.from(chunk));
  return parseJson(Buffer.concat(chunks), 'stdin');
}

export async function changedFiles(root: string, name: string) {
  checkName(name);
  const { baseline } = await activeRecord(root, name);
  await resolveCommit(root, baseline.baseCommit);
  const files = await gitOutput(root, ['diff', '--no-ext-diff', '--no-renames', '--name-only', '-z', baseline.baseCommit, 'HEAD', '--']);
  return [...new Set([...files.split('\0').filter(Boolean), ...await dirtyPaths(root)])].sort();
}

export function registerWorkspaceCommands(program: Command) {
  const workspace = program.command('workspace').description('Query a checkout or create and verify assignments');
  for (const role of ['review', 'opt'] as const) {
    const command = workspace.command(`${role}-check <change-name>`)
      .option(flags.project, 'Absolute original project root')
      .option(flags.assign, 'Create from stdin (-) at the current checkout')
      .option(flags.assignment, 'Read an existing assignment by number')
      .option('--json', 'Print as JSON')
      .addHelpText('after', () => '\n' + workspaceHelp(role) + '\n' + exits);
    if (role === 'opt') command.option(flags.resume, 'Resume the original undelivered Opt assignment');
    command.action((change, options) => runOperation(async () => {
      checkName(change);
      if (!options.projectRoot || !path.isAbsolute(options.projectRoot)) invalid('--project-root must be absolute.');
      const root = await realpath(options.projectRoot);
      if (options.assign === undefined) {
        console.log(JSON.stringify(await openAssignment(root, change, parseId(options.assignment), role, !!options.resume)));
        return;
      }
      if (options.assign !== '-' || options.assignment !== undefined || options.resume) invalid('Use --assign - or --assignment <id> [--resume].');
      const raw = await readAssignment();
      const request = role === 'review' ? { role, assignment: parse(assignments.review, raw) } as const
        : { role, assignment: parse(assignments.opt, raw) } as const;
      console.log(JSON.stringify(await assign(process.cwd(), root, change, request)));
    }));
  }
  workspace.command('changed-files <change-name>').option('--json', 'Print paths as a JSON array')
    .action(async (name, options) => {
      const paths = await changedFiles(process.cwd(), name);
      if (options.json) console.log(JSON.stringify(paths));
      else for (const filename of paths) console.log(filename);
    });
}
