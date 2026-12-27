import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as os from 'node:os';
import {
  materializeProjectConfigDefaults,
  readProjectConfig,
  type ProjectConfig,
} from '../../src/core/project-config.js';
import {
  normalizeProjectConfig,
} from '../../src/core/config-projection.js';

function gitConfig({
  strategy = 'no-ff',
  deleteAfterArchive = false,
  commitGuide,
  isolation = 'ask',
}: {
  strategy?: 'no-ff' | 'ff-only' | 'squash';
  deleteAfterArchive?: boolean;
  commitGuide?: string;
  isolation?: 'ask' | 'branch' | 'worktree' | 'none';
} = {}) {
  return {
    isolation,
    ...(commitGuide ? { commitGuide } : {}),
    merge: {
      strategy,
    },
    branch: {
      deleteAfterArchive,
    },
  };
}

describe('project-config', () => {
  let tempDir: string;
  let consoleWarnSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'xirang-test-config-'));
    consoleWarnSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
    consoleWarnSpy.mockRestore();
  });

  describe('materializeProjectConfigDefaults', () => {
    it('should include only functional disk defaults', () => {
      const defaults = materializeProjectConfigDefaults({ schema: 'semantic-model' });

      expect(defaults).toEqual({
        schema: 'semantic-model',
        decomposition: '.xirang/references/model/decomposition.md',
        modelMaintenance: '.xirang/references/model/maintenance.md',
        architecture: {
          outline: {
            definitionDepth: 2,
          },
        },
        extensions: ['git'],
        git: gitConfig(),
      });
      expect(defaults).not.toHaveProperty('proseLanguage');
      expect(defaults).not.toHaveProperty('context');
      expect(defaults).not.toHaveProperty('hooks');
      expect(defaults).not.toHaveProperty('propose');
    });

    it('should preserve explicit proseLanguage without adding other optional fields', () => {
      const defaults = materializeProjectConfigDefaults({
        schema: 'semantic-model',
        proseLanguage: 'zh-CN',
      });

      expect(defaults.proseLanguage).toBe('zh-CN');
      expect(defaults).not.toHaveProperty('context');
      expect(defaults).not.toHaveProperty('hooks');
      expect(defaults).not.toHaveProperty('propose');
      expect(defaults.git.isolation).toBe('ask');
    });
  });

  describe('readProjectConfig', () => {
    describe.each(['decomposition', 'modelMaintenance'] as const)('%s', field => {
      it.each([
        '/abs/c4.md',
        '\\methods\\c4.md',
        'C:\\methods\\c4.md',
        'c4',
        'xirang-semantic-refinement.md',
        'xirang-project-decomposition',
        '.pi/skills/foo/SKILL.md',
      ])('loads a guidance path: %s', (value) => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model\n${field}: ${value}\n`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.[field]).toBe(value);
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });

      it('selects its own default when missing', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(path.join(configDir, 'config.yaml'), 'schema: semantic-model\n');

        const name = field === 'decomposition' ? 'decomposition' : 'maintenance';
        expect(readProjectConfig(tempDir)?.[field]).toBe(`.xirang/references/model/${name}.md`);
      });

      it.each([
        ['non-string map', '  method: c4'],
        ['empty string', '""'],
        ['Windows drive-relative path', 'C:methods/c4.md'],
        ['Windows drive-relative path after dot', './C:methods/c4.md'],
        ['parent traversal', '../escape.md'],
        ['relative backslash', 'docs\\bad.md'],
      ])('warns and omits an invalid value: %s', (_label, value) => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model\n${field}: ${value.startsWith('  ') ? `\n${value}` : value}\ncontext: keep me\n`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.[field]).toBeUndefined();
        expect(config?.context).toBe('keep me');
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining(field));
      });
    });

    describe('resilient parsing', () => {
      it.each([
        ['negative', '  outline:\n    definitionDepth: -1'],
        ['non-integer', '  outline:\n    definitionDepth: 1.5'],
        ['invalid outline shape', '  outline: invalid'],
      ])('should fall back for %s architecture outline config', (_label, architectureValue) => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
context: keep me
architecture:
${architectureValue}
`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.architecture).toEqual({
          outline: {
            definitionDepth: 2,
          },
        });
        expect(config?.context).toBe('keep me');
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('architecture.outline'));
      });

      it('should preserve a legal architecture outline depth from config.yml', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yml'),
          `schema: semantic-model
architecture:
  outline:
    definitionDepth: 4
`
        );

        expect(readProjectConfig(tempDir)?.architecture).toEqual({
          outline: {
            definitionDepth: 4,
          },
        });
      });

      it('should parse complete valid config', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
proseLanguage: zh-CN
context: |
  Tech stack: TypeScript, React
  API style: RESTful
hooks:
  proposal.before:
    - Include rollback plan
    - Identify affected teams
  semantic-delta.before:
    - Use Given/When/Then format
`
        );

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          proseLanguage: 'zh-CN',
          context: 'Tech stack: TypeScript, React\nAPI style: RESTful\n',
          git: gitConfig(),
          hooks: {
            'proposal.before': ['Include rollback plan', 'Identify affected teams'],
            'semantic-delta.before': ['Use Given/When/Then format'],
          },
        });
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });

      it('should migrate legacy docLanguage when proseLanguage is absent', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
docLanguage: zh-CN
`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.proseLanguage).toBe('zh-CN');
        expect(config).not.toHaveProperty('docLanguage');
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });

      it('should prefer proseLanguage over legacy docLanguage', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
proseLanguage: 中文
docLanguage: zh-CN
`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.proseLanguage).toBe('中文');
        expect(config).not.toHaveProperty('docLanguage');
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });

      it('should parse minimal config with schema only', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(path.join(configDir, 'config.yaml'), 'schema: semantic-model\n');

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          git: gitConfig(),
        });
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });

      it('should parse optimization policy when present', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
optimization:
  enabled: false
`
        );

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          git: gitConfig(),
        });
      });

      it('warns about retired optimization fields without rewriting the project file', () => {
        const configDir = path.join(tempDir, '.xirang');
        const configPath = path.join(configDir, 'config.yaml');
        const source = `schema: semantic-model
optimization:
  enabled: false
  directionLimit: 3
  directionRetries: 2
  minImpactLevel: low
`;
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(configPath, source);

        const config = readProjectConfig(tempDir);

        expect(config).not.toHaveProperty('optimization');
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('optimization'));
        expect(fs.readFileSync(configPath, 'utf-8')).toBe(source);
      });

      it('should silently ignore retired propose policy without rewriting the file', () => {
        const configDir = path.join(tempDir, '.xirang');
        const configPath = path.join(configDir, 'config.yaml');
        fs.mkdirSync(configDir, { recursive: true });
        const source = `schema: semantic-model
propose:
  smartRouting: false
  requireExplore: false
git:
  isolation: worktree
`;
        fs.writeFileSync(configPath, source);

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          git: gitConfig({ isolation: 'worktree' }),
        });
        expect(consoleWarnSpy).not.toHaveBeenCalled();
        expect(fs.readFileSync(configPath, 'utf-8')).toBe(source);
      });

      it('should parse complete git archive policy when present', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
git:
  commitGuide: docs/guide.md
  merge:
    strategy: squash
  branch:
    deleteAfterArchive: true
`
        );

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          git: gitConfig({
            strategy: 'squash',
            deleteAfterArchive: true,
            commitGuide: 'docs/guide.md',
          }),
        });
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });

      it('should fill default git archive policy when git node is missing', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(path.join(configDir, 'config.yaml'), 'schema: semantic-model\n');

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          git: gitConfig(),
        });
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });

      it('should preserve valid git fields while defaulting missing nested fields', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
git:
  merge:
    strategy: ff-only
`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.git).toEqual(gitConfig({ strategy: 'ff-only' }));
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });

      it('ignores retired commit templates and points to the replacement field', () => {
        const dir = path.join(tempDir, '.xirang');
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'config.yaml'), [
          'git:', '  commitMessage:', '    boundary: C:templates/boundary.md',
          '    archive: ./D:templates/archive.md', '    merge: configs/merge.md', '',
        ].join('\n'));
        expect(readProjectConfig(tempDir)?.git).not.toHaveProperty('commitMessage');
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('git.commitGuide'));
      });

      it('should warn per invalid git field and keep valid siblings', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
git:
  autoCommit: manual
  commitMessage:
    boundary: /absolute.md
    archive: ../archive.md
    merge: docs\\merge.md
  archive:
    commitMessage:
      convention: xirang-archive
  merge:
    strategy: rebase
    commitMessage:
      convention: opsx-merge-summary
  branch:
    deleteAfterArchive: "true"
`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.git).toEqual(gitConfig());
        for (const field of ['git.autoCommit', 'git.archive.commitMessage.convention', 'git.merge.commitMessage.convention', 'git.commitMessage', 'git.merge.strategy', 'git.branch.deleteAfterArchive']) {
          expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining(field));
        }
      });

      it('rejects an invalid schema independently of valid context', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: custom-schema
context: Valid context here
`
        );

        expect(readProjectConfig(tempDir)).toMatchObject({ context: 'Valid context here' });
        expect(readProjectConfig(tempDir)).not.toHaveProperty('schema');
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('Unsupported schema value `custom-schema` for configuration field `schema`; expected one of `semantic-model`.'));
        expect(consoleWarnSpy).not.toHaveBeenCalledWith(expect.stringContaining('Valid context here'));
      });

      it('should return partial config when context is invalid', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
context: 123
hooks:
  proposal.before:
    - Valid rule
`
        );

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          git: gitConfig(),
          hooks: {
            'proposal.before': ['Valid rule'],
          },
        });
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('context'));
      });

      it('should return partial config when proseLanguage is invalid', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
proseLanguage: 123
context: Valid context
`
        );

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          context: 'Valid context',
          git: gitConfig(),
        });
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('proseLanguage'));
      });

      it('should return partial config when rules is not an object', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
context: Valid context
hooks: ["not", "an", "object"]
`
        );

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          context: 'Valid context',
          git: gitConfig(),
        });
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('hooks'));
      });

      it('should return partial config when optimization is invalid', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
optimization: "bad"
context: Valid context
`
        );

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          context: 'Valid context',
          git: gitConfig(),
        });
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('optimization'));
      });

      it('should handle rules: null without aborting config parsing', () => {
        // YAML `rules:` with no value parses to null
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
context: Valid context
hooks:
`
        );

        const config = readProjectConfig(tempDir);

        // Should still parse schema and context despite null rules
        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          context: 'Valid context',
          git: gitConfig(),
        });
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('hooks'));
      });

      it('should filter out invalid rules for specific artifact', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
hooks:
  proposal.before:
    - Valid rule
  tasks.before: "not an array"
  design.before:
    - Another valid rule
`
        );

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          git: gitConfig(),
          hooks: {
            'proposal.before': ['Valid rule'],
            'design.before': ['Another valid rule'],
          },
        });
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('hooks.tasks.before'));
      });

      it('should filter out empty string rules', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
hooks:
  proposal.before:
    - Valid rule
    - ""
    - Another valid rule
    - ""
`
        );

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          git: gitConfig(),
          hooks: {
            'proposal.before': ['Valid rule', 'Another valid rule'],
          },
        });
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('hooks.proposal.before'));
      });

      it('should skip artifact if all rules are empty strings', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
hooks:
  proposal.before:
    - ""
    - ""
  semantic-delta.before:
    - Valid rule
`
        );

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          git: gitConfig(),
          hooks: {
            'proposal.before': [],
            'semantic-delta.before': ['Valid rule'],
          },
        });
      });

      it.each(['schema: [unclosed', '"just a string"', ''])('never substitutes defaults for broken YAML: %j', source => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        const file = path.join(configDir, 'config.yaml');
        fs.writeFileSync(file, source);
        expect(() => readProjectConfig(tempDir)).toThrow(expect.objectContaining({
          message: expect.stringContaining(file), issues: [expect.objectContaining({ path: file, level: 'error' })],
        }));
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });
    });

    describe('context size limit enforcement', () => {
      it('should accept context under 50KB limit', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        const smallContext = 'a'.repeat(1000); // 1KB
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model\ncontext: "${smallContext}"\n`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.context).toBe(smallContext);
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });

      it('should reject context over 50KB limit', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        const largeContext = 'a'.repeat(51 * 1024); // 51KB
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model\ncontext: "${largeContext}"\n`
        );

        const config = readProjectConfig(tempDir);

        expect(config).toEqual({
          schema: 'semantic-model',
          decomposition: '.xirang/references/model/decomposition.md',
          modelMaintenance: '.xirang/references/model/maintenance.md',
          correctionReview: '.xirang/references/quality/review-after-corrections.md',
          optimizationReview: '.xirang/references/quality/review-after-optimization.md',
          git: gitConfig(),
        });
        expect(config?.context).toBeUndefined();
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining(String(51 * 1024)));
      });

      it('should handle context exactly at 50KB limit', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        const exactContext = 'a'.repeat(50 * 1024); // Exactly 50KB
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model\ncontext: "${exactContext}"\n`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.context).toBe(exactContext);
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });

      it('should handle multi-byte UTF-8 characters in size calculation', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        // Unicode snowman is 3 bytes in UTF-8
        const contextWithUnicode = '☃'.repeat(18000); // ~54KB in UTF-8 (18000 * 3 bytes)
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
context: |
  ${contextWithUnicode}
`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.context).toBeUndefined();
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('context'));
      });
    });

    describe('.yml/.yaml precedence', () => {
      it('should prefer .yaml when both exist', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          'schema: semantic-model\ncontext: from yaml\n'
        );
        fs.writeFileSync(
          path.join(configDir, 'config.yml'),
          'schema: custom-schema\ncontext: from yml\n'
        );

        const config = readProjectConfig(tempDir);

        expect(config?.schema).toBe('semantic-model');
        expect(config?.context).toBe('from yaml');
      });

      it('should reject the retired bootstrap schema in .yml', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yml'),
          'schema: bootstrap\ncontext: from yml\n'
        );

        expect(readProjectConfig(tempDir)).toMatchObject({ context: 'from yml' });
        expect(readProjectConfig(tempDir)).not.toHaveProperty('schema');
        expect(consoleWarnSpy).toHaveBeenCalledWith(expect.stringContaining('Unsupported schema value `bootstrap` for configuration field `schema`; expected one of `semantic-model`.'));
        expect(consoleWarnSpy).not.toHaveBeenCalledWith(expect.stringContaining('from yml'));
      });

      it('should return null when neither .yaml nor .yml exist', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });

        const config = readProjectConfig(tempDir);

        expect(config).toBeNull();
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });

      it('should return null when xirang directory does not exist', () => {
        const config = readProjectConfig(tempDir);

        expect(config).toBeNull();
        expect(consoleWarnSpy).not.toHaveBeenCalled();
      });
    });

    describe('multi-line and special characters', () => {
      it('should preserve multi-line context', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
context: |
  Line 1: Tech stack
  Line 2: API conventions
  Line 3: Testing approach
`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.context).toBe(
          'Line 1: Tech stack\nLine 2: API conventions\nLine 3: Testing approach\n'
        );
      });

      it('should preserve special YAML characters in context', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
context: |
  Special chars: : @ # $ % & * [ ] { }
  Quotes: "double" 'single'
  Symbols: < > | \\ /
`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.context).toContain('Special chars: : @ # $ % & * [ ] { }');
        expect(config?.context).toContain('"double"');
        expect(config?.context).toContain("'single'");
        expect(config?.context).toContain('Symbols: < > | \\ /');
      });

      it('should preserve special characters in rule strings', () => {
        const configDir = path.join(tempDir, '.xirang');
        fs.mkdirSync(configDir, { recursive: true });
        fs.writeFileSync(
          path.join(configDir, 'config.yaml'),
          `schema: semantic-model
hooks:
  proposal.before:
    - "Use <template> tags in docs"
    - "Reference @mentions and #channels"
    - "Follow {variable} naming"
`
        );

        const config = readProjectConfig(tempDir);

        expect(config?.hooks?.['proposal.before']).toEqual([
          'Use <template> tags in docs',
          'Reference @mentions and #channels',
          'Follow {variable} naming',
        ]);
      });
    });
  });

  describe('config projection', () => {
    it('uses the effective outline depth for a legal partial architecture config', () => {
      const config = {
        schema: 'semantic-model',
        architecture: {},
      } as ProjectConfig;

      expect(normalizeProjectConfig(config).architecture).toEqual({
        outline: {
          definitionDepth: 2,
        },
      });
    });

    it('normalizes whitespace while preserving supported fields', () => {
      const normalized = normalizeProjectConfig({
        schema: ' semantic-model ',
        proseLanguage: ' 中文 ',
        context: '  Team context  ',
        propose: {
          smartRouting: false,
          requireExplore: false,
        },
        extensions: [],
        git: {
          ...gitConfig({
            strategy: 'squash',
            deleteAfterArchive: true,
            commitGuide: 'docs/guide.md',
            isolation: 'worktree',
          }),
        },
        hooks: {
          'proposal.before': ['  Rule 1  ', 'Rule 2'],
        },
      } as any);

      expect(normalized).toEqual({
        schema: 'semantic-model',
        proseLanguage: '中文',
        context: '  Team context  ',
        architecture: {
          outline: {
            definitionDepth: 2,
          },
        },
        extensions: [],
        git: {
          ...gitConfig({
            strategy: 'squash',
            deleteAfterArchive: true,
            commitGuide: 'docs/guide.md',
            isolation: 'worktree',
          }),
        },
        hooks: {
          'proposal.before': ['  Rule 1  ', 'Rule 2'],
        },
      });
    });

    it('preserves root-relative guidance paths without expanding aliases', () => {
      expect(normalizeProjectConfig({
        schema: 'semantic-model',
        decomposition: 'c4',
      }).decomposition).toBe('c4');
      expect(normalizeProjectConfig({
        schema: 'semantic-model',
        decomposition: '.pi/skills/foo/SKILL.md',
      }).decomposition).toBe('.pi/skills/foo/SKILL.md');
    });
  });
});
