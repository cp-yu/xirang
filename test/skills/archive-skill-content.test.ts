import { guidanceSurfaces, projectReferenceRoutes } from '../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

import { ArtifactSyncEngine } from '../../src/core/templates/sync-engine.js';
import { getArchiveChangeSkillTemplate } from '../../src/core/templates/workflows/archive-change.js';

function normalizeSteps(content: string): string {
  const start = content.indexOf('**Git handoff and agent git flow**');
  const end = content.indexOf('**Output On Success**');
  expect(start).toBeGreaterThanOrEqual(0);
  expect(end).toBeGreaterThan(start);
  return content.slice(start, end).replace(/\s+/g, ' ').trim();
}

async function generateArchiveSkill(toolId: 'codex' | 'claude'): Promise<{ root: string; skill: string }> {
  const root = mkdtempSync(join(tmpdir(), 'xirang-archive-skill-'));
  const result = await ArtifactSyncEngine.syncOne({
    toolId,
    projectPath: root,
    workflows: ['archive'],
    version: 'test',
  });
  expect(result.error).toBeUndefined();
  return {
    root,
    skill: readFileSync(join(root, `.${toolId}`, 'skills', 'xirang-archive-change', 'SKILL.md'), 'utf-8'),
  };
}

function readReference(path: string): string {
  const reference = getArchiveChangeSkillTemplate().referenceFiles?.find((file) => file.path === path);
  expect(reference).toBeDefined();
  return reference!.content;
}

describe('xirang archive skill content', () => {

  it('summarizes agent-owned git follow-up without handoff mode fields', () => {
    const instructions = getArchiveChangeSkillTemplate().instructions;

    expect(instructions).toContain('agent-owned git follow-up status');
    expect(instructions).toContain('Merge Strategy');
    expect(instructions).not.toContain('git handoff mode');
    expect(instructions).not.toContain('next git responsibility');
    expect(instructions).not.toContain('Git Handoff Mode');
    expect(instructions).not.toContain('Next Git Responsibility');
    expect(instructions).not.toContain('Archive Commit SHA');
  });

  it('states archive consumes git policy from project config command output', () => {
    const instructions = readReference('references/archive/git-handoff.md');

    expect(getArchiveChangeSkillTemplate().instructions).toContain('xirang config project --select git');
    expect(getArchiveChangeSkillTemplate().instructions).toContain('git.merge.strategy');
    expect(instructions).toContain('git.branch.deleteAfterArchive');
    expect(instructions).toContain('agent continues the post-archive git flow');
    expect(instructions).not.toContain('git.autoCommit');
    expect(instructions).not.toContain('git.archive.commitMessage.convention');
    expect(instructions).not.toContain('git.merge.commitMessage.convention');
    expect(instructions).not.toContain('user handles all post-archive git work manually');
    expect(instructions).not.toContain('git.merge.messageFrom');
  });

  it('routes archive, boundary, and merge message templates through configured paths or shared references', () => {
    const template = getArchiveChangeSkillTemplate();
    const instructions = readReference('references/archive/git-handoff.md');
    const archiveReference = readReference('references/archive/commit-archive.md');
    const boundaryReference = readReference('references/archive/commit-boundary.md');
    const mergeReference = readReference('references/archive/commit-merge-summary.md');
    expect(template.instructions).toContain('`xirang config project --select stageRules.archive`');
    for (const [key, file] of [['boundary', 'commit-boundary'], ['archive', 'commit-archive'], ['merge', 'commit-merge-summary']] as const) {
      const fallback = `.xirang/references/archive/${file}.md`;
      const sources = [...guidanceSurfaces(template)].filter(([, body]) => projectReferenceRoutes(body).includes(fallback));
      expect(sources.map(([name]) => name)).toEqual(['references/archive/git-handoff.md']);
      const selectors = [...instructions.matchAll(/`([^`\n]*)`/g)].map(match => match[1]).filter(expr => expr.includes(fallback));
      expect(selectors, key).toHaveLength(1);
      const configured = { boundary: 'local/b.md', archive: 'local/a.md', merge: 'local/m.md' };
      const others = Object.fromEntries(Object.entries(configured).filter(([name]) => name !== key));
      for (const [git, expected] of [[{}, fallback], [{ commitMessage: others }, fallback], [{ commitMessage: configured }, configured[key]]] as const) {
        expect(runInNewContext(selectors[0], { git }), key).toBe(expected);
      }
    }
    const archiveRoute = instructions.indexOf('.xirang/references/archive/commit-archive.md');
    expect(instructions.indexOf('.xirang/references/archive/commit-boundary.md')).toBeLessThan(archiveRoute);
    expect(instructions.indexOf('`git commit -F -`')).toBeGreaterThan(archiveRoute);
    expect(instructions.indexOf('`git merge --no-ff`')).toBeGreaterThan(instructions.indexOf('.xirang/references/archive/commit-merge-summary.md'));
    expect(instructions).not.toContain('docs(<change-name>): Archive change artifacts');
    expect(instructions).not.toContain('<type>(<scope>): <English subject>');
    expect(instructions).not.toContain('## Why');
    expect(instructions).not.toContain('## Changes');
    expect(instructions).not.toContain('Implementation:');
    expect(archiveReference).toContain('git.commitMessage.archive');
    expect(archiveReference).toContain('docs(<change-name>): Archive change artifacts');
    expect(boundaryReference).toContain('git.commitMessage.boundary');
    expect(boundaryReference).toContain('<type>(<scope>): <English subject>');
    expect(boundaryReference).toContain('## Why');
    expect(boundaryReference).toContain('## Changes');
    expect(boundaryReference).toContain('Implementation:');
    expect(boundaryReference).toContain('git diff --name-only');
    expect(boundaryReference).toContain('archived goal-level intent in `tasks.md`');
    expect(boundaryReference).not.toContain('Files/Goal');
    expect(mergeReference).toContain('git.commitMessage.merge');
    expect(mergeReference).toContain('<type>(<scope>): <English subject>');
    expect(mergeReference).toMatch(/^\s*- (?:Do not generate this message|Skip message generation) for `ff-only` merges\.$/m);
  });

  it('generates codex and claude archive skill step sections from the template source', async () => {
    const codex = await generateArchiveSkill('codex');
    const claude = await generateArchiveSkill('claude');

    try {
      expect(normalizeSteps(codex.skill)).toBe(normalizeSteps(claude.skill));
      expect(normalizeSteps(codex.skill)).toBe(normalizeSteps(getArchiveChangeSkillTemplate().instructions));
    } finally {
      rmSync(codex.root, { recursive: true, force: true });
      rmSync(claude.root, { recursive: true, force: true });
    }
  });

  it('generates archive skill references from the template source', async () => {
    const codex = await generateArchiveSkill('codex');
    const claude = await generateArchiveSkill('claude');

    try {
      for (const [filePath, generatedPath] of [
        ['references/archive/commit-archive.md', '.xirang/references/archive/commit-archive.md'],
        ['references/archive/commit-boundary.md', '.xirang/references/archive/commit-boundary.md'],
        ['references/archive/commit-merge-summary.md', '.xirang/references/archive/commit-merge-summary.md'],
      ] as const) {
        const expected = '<!-- Generated by Xirang -->\n' + readReference(filePath);

        expect(readFileSync(join(codex.root, generatedPath), 'utf-8')).toBe(expected);
        expect(readFileSync(join(claude.root, generatedPath), 'utf-8')).toBe(expected);
      }
    } finally {
      rmSync(codex.root, { recursive: true, force: true });
      rmSync(claude.root, { recursive: true, force: true });
    }
  });
});
