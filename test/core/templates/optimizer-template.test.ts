import { describe, expect, it } from 'vitest';
import { getOptimizerSubagentTemplate } from '../../../src/core/templates/workflows/optimizer.js';
import { projectReferenceRoutes } from '../../helpers/common-guidance.js';

describe('optimizer subagent template', () => {
  it('composes shared context without imposing a model override', () => {
    const template = getOptimizerSubagentTemplate();
    expect(template.name).toBe('xirang-optimizer');
    expect(projectReferenceRoutes(template.prompt)).toEqual(expect.arrayContaining([
      '.xirang/references/model/context.md',
      '.xirang/references/model/expected.md',
    ]));
    expect(template).not.toHaveProperty('model');
    expect(template).not.toHaveProperty('instructions');
  });

  it('exposes delegated write permissions and does not register retired references', () => {
    const template = getOptimizerSubagentTemplate();
    expect(template.tools).toEqual(['read', 'grep', 'find', 'bash', 'write', 'edit']);
    expect(template.mode).toBe('workspace-write');
    expect(template.disallowedTools ?? []).toEqual([]);
    expect(template.referenceDependencies?.map(f => f.path).sort()).toEqual([
      'references/implementation/coding.md', 'references/model/expected.md',
    ]);
  });
});
