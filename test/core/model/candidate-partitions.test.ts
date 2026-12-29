import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { promoteCandidate } from '../../../src/core/candidate/promotion.js';
import { validateCandidate } from '../../../src/core/candidate/validator.js';
import { PARTITIONS } from '../../../src/core/model/types.js';

const roots: string[] = [];

afterEach(async () => {
  while (roots.length > 0) await fs.rm(roots.pop()!, { recursive: true, force: true });
});

const CANDIDATE_MODEL = {
  'elements/root.md': '---\nidentity: root\nparent: null\ndefinition: Project root\n---\n\n## Contract\n\n### Section: Scope\n\nThe root governs the project.\n',
  'elements/cap.a.md': '---\nidentity: cap.a\nparent: root\ndefinition: A capability\ntitle: [Historical, title] # retained\n---\n\n## Contract\n\n### Section: Behavior\n\nThe capability is invoked by the root.\n',
  'relationships/invokes.yaml': 'identity: invokes\ndefinition: Source calls target to perform work.\nrelationships:\n  - source: root\n    target: cap.a\n',
};

const CURRENT_MODEL = {
  'elements/root.md': CANDIDATE_MODEL['elements/root.md'],
  'elements/legacy.md': '---\nidentity: legacy\nparent: root\ndefinition: Legacy capability\n---\n\n## Contract\n\n### Section: Behavior\n\nThe old capability works independently.\n',
  'relationships/requires.yaml': 'identity: requires\ndefinition: Source depends on target.\nrelationships:\n  - source: root\n    target: legacy\n',
};

async function writeFiles(directory: string, files: Record<string, string>): Promise<void> {
  for (const [relative, content] of Object.entries(files)) {
    const target = path.join(directory, relative);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, content, 'utf8');
  }
}

async function createProject(
  candidateFiles: Record<string, string> = CANDIDATE_MODEL,
  currentFiles: Record<string, string> = {},
): Promise<string> {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-candidate-'));
  roots.push(root);
  const workspace = path.join(root, '.xirang');
  const candidate = path.join(workspace, 'candidate');
  await writeFiles(workspace, { 'config.yaml': '{}\n' });
  await writeFiles(path.join(workspace, 'model'), currentFiles);
  await writeFiles(candidate, {
    ...candidateFiles,
    'candidate.yaml': 'schemaVersion: 1\ncreatedAt: 2030-01-02T03:04:05.000Z\nbaseline:\n  kind: clean\n  reference: null\n',
    'build.md': '# Build\n\nAuthority: tests.\n',
  });
  for (const partition of PARTITIONS) await fs.mkdir(path.join(candidate, partition), { recursive: true });
  return root;
}

async function readCurrentFiles(root: string): Promise<Record<string, string>> {
  const directory = path.join(root, '.xirang', 'model');
  const files: Record<string, string> = {};
  const visit = async (relative: string): Promise<void> => {
    for (const entry of await fs.readdir(path.join(directory, relative), { withFileTypes: true })) {
      const child = relative ? `${relative}/${entry.name}` : entry.name;
      if (entry.isDirectory()) await visit(child);
      else files[child] = await fs.readFile(path.join(directory, child), 'utf8');
    }
  };
  await visit('');
  return files;
}

describe('two-partition Candidate', () => {
  it('validates user metadata without including it in the comparison', async () => {
    const current = { ...CANDIDATE_MODEL, 'elements/cap.a.md': CANDIDATE_MODEL['elements/cap.a.md'].replace(/^title:.*\n/m, '') };
    const root = await createProject(CANDIDATE_MODEL, current);
    const result = await validateCandidate(root);
    expect(result).toMatchObject({ valid: true, diagnostics: [], reviewDigest: expect.any(String), comparison: { baseline: 'current', diff: 'available' } });
    expect(result.diff?.entries).toEqual([]);
    expect(await fs.readFile(path.join(root, '.xirang', 'candidate', 'elements', 'cap.a.md'), 'utf8')).toBe(CANDIDATE_MODEL['elements/cap.a.md']);
  });

  it('reports a relationship endpoint missing from the Element partition', async () => {
    const broken: Record<string, string> = { ...CANDIDATE_MODEL };
    delete broken['elements/cap.a.md'];
    const result = await validateCandidate(await createProject(broken));
    expect(result.valid).toBe(false);
    expect(result.diagnostics).toContainEqual(expect.objectContaining({ code: 'RELATIONSHIP_ENDPOINT_UNKNOWN', path: 'relationships/invokes.yaml' }));
    expect(result.reviewDigest).toBeUndefined();
  });

  it('promotes both partitions byte for byte and removes old Elements, declarations and instances', async () => {
    const root = await createProject(CANDIDATE_MODEL, CURRENT_MODEL);
    const validation = await validateCandidate(root);
    await promoteCandidate(root, validation.reviewDigest!, { now: () => new Date('2030-01-02T03:04:05.000Z') });
    expect(await readCurrentFiles(root)).toEqual(CANDIDATE_MODEL);
    await expect(fs.lstat(path.join(root, '.xirang', 'candidate'))).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('promotes an empty Candidate and keeps both partitions as real directories', async () => {
    const root = await createProject({}, CURRENT_MODEL);
    const reviewed = await validateCandidate(root);
    expect(reviewed).toMatchObject({ valid: true, reviewDigest: expect.any(String) });
    await promoteCandidate(root, reviewed.reviewDigest!);
    const model = path.join(root, '.xirang', 'model');
    expect((await fs.readdir(model)).sort()).toEqual(['elements', 'relationships']);
    for (const name of PARTITIONS) expect((await fs.lstat(path.join(model, name))).isDirectory()).toBe(true);
    expect(await readCurrentFiles(root)).toEqual({});
  });

  it('restores both partitions and the reviewed Candidate when the second partition install fails', async () => {
    const root = await createProject(CANDIDATE_MODEL, CURRENT_MODEL);
    const validation = await validateCandidate(root);
    const relationships = path.join(root, '.xirang', 'model', 'relationships');

    await expect(promoteCandidate(root, validation.reviewDigest!, {
      transactionFilesystem: {
        rename: async (from, to) => {
          if (to === relationships && path.basename(path.dirname(String(from))).startsWith('.candidate-promotion-')) {
            throw new Error('relationship install failed');
          }
          await fs.rename(from, to);
        },
      },
    })).rejects.toThrow('relationship install failed');

    expect(await readCurrentFiles(root)).toEqual(CURRENT_MODEL);
    expect(await validateCandidate(root)).toMatchObject({ valid: true, reviewDigest: validation.reviewDigest });
    expect(await fs.readdir(path.join(root, '.xirang', 'history', 'builds'))).toEqual([]);
  });
});
