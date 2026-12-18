import { workflowReference } from '../../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';
import { loadChangeArtifactsDefinition } from '../../../../src/core/artifact-graph/definition.js';
import { artifactReferences } from '../../../../src/core/templates/fragments/artifact-references.js';
import { getBuildSkillTemplate } from '../../../../src/core/templates/workflows/build.js';
import { PARTITIONS } from '../../../../src/core/model/types.js';

const ENTITY_FIELDS = {
  'element-declaration': ['identity', 'kind', 'parent', 'title', 'definition'],
  'element-kind': ['identity', 'contract', 'root', 'parents', 'children'],
  'relationship-kind': ['identity', 'sourceKinds', 'targetKinds'],
  'authored-view': ['identity', 'include', 'exclude', 'of', 'title', 'autoLayout'],
};

const RETIRED_NOTATION = [
  'contractFormat',
  '.xirang/specs',
  'specs/<spec-id>',
  'capabilityId',
  'domain_name.capability_name',
  'cap.<domain>',
  '--artifacts',
];

describe('Semantic Model notation consistency', () => {
  it('keeps shared entity fields, identity syntax, and retired notation aligned', () => {
    const reference = artifactReferences().find(item => item.path === 'references/artifacts/semantic-delta.md')!;
    expect(reference.content).not.toContain('architecture-delta');
    const surfaces = [
      workflowReference(getBuildSkillTemplate(), 'build/authoring'),
      reference.content,
    ];

    for (const surface of surfaces) {
      for (const [entity, fields] of Object.entries(ENTITY_FIELDS)) {
        const row = surface.split('\n').find(line => line.includes(entity));
        expect(row?.match(/\w+/g), entity).toEqual(expect.arrayContaining(fields));
      }
      expect(surface).toContain('[A-Za-z0-9._-]+');
      for (const retired of RETIRED_NOTATION) {
        expect(surface).not.toContain(retired);
      }
    }
  });

  it('keeps the Semantic Delta output partitions aligned with the model compiler', () => {
    const outputPath = loadChangeArtifactsDefinition().artifacts.find(artifact => artifact.id === 'semantic-delta')!.generates;
    const projectedPartitions = outputPath.match(/^\{([^}]+)\}/)?.[1].split(',').sort();

    expect(projectedPartitions).toEqual([...PARTITIONS].sort());
  });
});
