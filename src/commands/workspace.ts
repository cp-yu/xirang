import { cliLiteral } from '../utils/cli-text.js';
import { realpath, stat } from 'node:fs/promises';
import path from 'node:path';
import type { Command } from 'commander';
import { CHANGE_ARCHIVE_DIR_NAME } from '../core/config.js';
import { assign, openAssignment } from '../core/quality/assignments.js';
import { assignmentResult, type AssignmentOperation } from '../core/quality/assignment-result.js';
import { changedFiles } from '../core/quality/changed-files.js';
import { assignments, reviewAssignmentDiscriminators } from '../core/quality/command-schema.js';
import { invalid, parse, parseId, parseJson } from '../core/quality/input.js';
import { exits, flags, workspaceHelp } from '../core/quality/protocol.js';
import { renderAssignmentResult, renderChangedFiles } from '../core/quality/render.js';
import { validateChangeName } from '../utils/change-utils.js';
import { emitResult, runOperation } from './quality.js';

function checkName(name: string) {
  if (!validateChangeName(name).valid || name === CHANGE_ARCHIVE_DIR_NAME) invalid(`Invalid Change name ${cliLiteral(name)}.`);
}

async function readAssignment() {
  if (process.stdin.isTTY) invalid('Assignment creation requires one JSON object on standard input.');
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) chunks.push(Buffer.from(chunk));
  return parseJson(Buffer.concat(chunks), 'stdin');
}

export function registerWorkspaceCommands(program: Command) {
  const workspace = program.command('workspace').description('Query a checkout or create and verify assignments.');
  for (const role of ['review', 'opt'] as const) {
    const command = workspace.command(`${role}-check <change-name>`)
      .description(role === 'review' ? 'Create or read a Review assignment.' : 'Create, read or resume an Optimization assignment.')
      .option(flags.project, 'Specify the original project root directory as an absolute path.')
      .option(flags.assign, 'Create an assignment in the current checkout from standard input (`-`).')
      .option(flags.assignment, 'Read an existing assignment by number.')
      .option('--json', 'Output as JSON.')
      .addHelpText('after', () => '\n' + workspaceHelp(role) + '\n' + exits);
    if (role === 'opt') command.option(flags.resume, 'Resume the original undelivered Optimization assignment.');
    command.action((change, options) => runOperation(async () => {
      checkName(change);
      if (!options.projectRoot || !path.isAbsolute(options.projectRoot)) invalid('Option `--project-root` requires an absolute path.');
      const root = await realpath(options.projectRoot).catch((cause: NodeJS.ErrnoException) => {
        if (cause.code === 'ENOENT' || cause.code === 'ENOTDIR') invalid(`Original project root directory ${cliLiteral(options.projectRoot)} does not exist.`);
        throw cause;
      });
      if (!(await stat(root)).isDirectory()) invalid(`Original project root path ${cliLiteral(root)} is not a directory.`);
      const present = (operation: AssignmentOperation, entry: Parameters<typeof assignmentResult>[1]) =>
        emitResult(assignmentResult(operation, entry), renderAssignmentResult);
      if (options.assign === undefined) {
        const resume = !!options.resume;
        present(resume ? 'resumed' : 'opened', await openAssignment(root, change, parseId(options.assignment), role, resume));
        return;
      }
      if (options.assign !== '-') invalid(`Invalid input source ${cliLiteral(options.assign)} for \`--assign\`; the only supported value is \`-\`.`);
      if (options.assignment !== undefined || options.resume) invalid('Option `--assign` cannot be combined with `--assignment` or `--resume`.');
      const raw = await readAssignment();
      const request = role === 'review' ? { role, assignment: parse(assignments.review, raw, reviewAssignmentDiscriminators) } as const
        : { role, assignment: parse(assignments.opt, raw) } as const;
      present('created', await assign(process.cwd(), root, change, request));
    }));
  }
  workspace.command('changed-files <change-name>').description('List paths changed since the implementation baseline.').option('--json', 'Output `baseCommit`, `head` and the changed files as JSON.')
    .action((name) => runOperation(async () => {
      checkName(name);
      emitResult(await changedFiles(process.cwd(), name), renderChangedFiles);
    }));
}
