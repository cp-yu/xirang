import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { recordBaseline } from '../../src/core/quality/baseline.js';
import { type ReviewContext } from '../../src/core/quality/command-schema.js';
import { type QualityRecord, readQualityRecord, recordQualityOpt, recordQualityReview, recordQualitySeal } from '../../src/core/quality/engine.js';

const execFileAsync = promisify(execFile);

/** Windows file locks (Defender scans, handle release) make recursive temp removal flaky. */
export async function removeTempDir(root: string): Promise<void> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      await fs.rm(root, { recursive: true, force: true });
      return;
    } catch (cause) {
      const code = (cause as NodeJS.ErrnoException).code;
      if (code !== 'EBUSY' && code !== 'EPERM' && code !== 'ENOTEMPTY' && code !== 'EACCES') throw cause;
      if (attempt >= 8) throw cause;
      await new Promise(resolve => setTimeout(resolve, 100 * (attempt + 1)));
    }
  }
}

export function fixtureReview(root: string, changeDir: string, baseCommit: string, commit = baseCommit) {
  const reviewContext: ReviewContext = {
    change: path.basename(changeDir), projectRoot: root, baseCommit, commit, reviewKind: 'full-change', earlyPartial: false,
  };
  return {
    changeDir, projectRoot: root, reviewContext,
    async checkReview(context: ReviewContext, record: QualityRecord) {
      if (context.change !== record.changeId || context.baseCommit !== record.baseline?.baseCommit || context.projectRoot !== root) {
        throw new Error('Fixture Review context mismatch');
      }
    },
    scope: { dimensions: ['correctness'] }, result: 'PASS' as const,
    summary: 'Fixture baseline was independently reviewed.', findings: [],
  };
}

export async function createCompleteQualityFixture(root: string, changeDir: string): Promise<void> {
  await createBaselineOnlyQualityFixture(root, changeDir);
  const initial = await readQualityRecord(changeDir);
  if (initial.seal) return;
  const commit = (await execFileAsync('git', ['rev-parse', 'HEAD'], { cwd: root })).stdout.trim();
  await recordQualityOpt({ changeDir, projectRoot: root, reviewedCommit: commit,
    disposition: 'not_performed', reason: 'Fixture does not require optimization.' });
  await recordQualitySeal({ changeDir, projectRoot: root,
    seal: { commit, canRun: true, testsExpectedToPass: true, testScope: 'fixture', assessment: 'Fixture commit is runnable.' } });
}

export async function createBaselineOnlyQualityFixture(root: string, changeDir: string): Promise<void> {
  await fs.mkdir(changeDir, { recursive: true });
  await fs.mkdir(path.join(root, 'src'), { recursive: true });
  const source = path.join(root, 'src', 'quality-fixture.ts');
  try { await fs.access(source); } catch { await fs.writeFile(source, 'export const fixture = true;\\n', 'utf8'); }
  try { await execFileAsync('git', ['rev-parse', '--git-dir'], { cwd: root }); }
  catch { await execFileAsync('git', ['init', '-q'], { cwd: root }); }
  await execFileAsync('git', ['config', 'user.name', 'Quality Fixture'], { cwd: root });
  await execFileAsync('git', ['config', 'user.email', 'quality-fixture@example.com'], { cwd: root });
  await execFileAsync('git', ['add', '-A'], { cwd: root });
  const hasCommit = await execFileAsync('git', ['rev-parse', '--verify', 'HEAD'], { cwd: root }).then(() => true, () => false);
  if (!hasCommit) await execFileAsync('git', ['commit', '-qm', 'quality fixture baseline'], { cwd: root });
  const commit = (await execFileAsync('git', ['rev-parse', 'HEAD'], { cwd: root })).stdout.trim();
  const initial = await readQualityRecord(changeDir);
  if (initial.reviews.length) return;
  const baseline = await recordBaseline(root, changeDir, true);
  await recordQualityReview(fixtureReview(root, changeDir, baseline.baseCommit, commit));
}
