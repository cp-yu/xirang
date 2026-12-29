import { workflowReference } from '../../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';
import { loadChangeArtifactsDefinition } from '../../../../src/core/artifact-graph/definition.js';
import { artifactReferences } from '../../../../src/core/templates/fragments/artifact-references.js';
import { getBuildSkillTemplate } from '../../../../src/core/templates/workflows/build.js';
import { PARTITIONS } from '../../../../src/core/model/types.js';

const RETIRED_NOTATION = [
  'entity: element-declaration', 'metamodel/', 'sourceKinds', 'targetKinds',
  'contractFormat',
  '.xirang/specs',
  'specs/<spec-id>',
  'capabilityId',
  'domain_name.capability_name',
  'cap.<domain>',
  '--artifacts',
];

describe('Semantic Model notation consistency', () => {
  it('keeps identity syntax, and retired notation aligned', () => {
    const reference = artifactReferences().find(item => item.path === 'references/artifacts/semantic-delta.md')!;
    expect(reference.content).not.toContain('architecture-delta');
    const surfaces = [
      workflowReference(getBuildSkillTemplate(), 'build/authoring'),
      reference.content,
    ];

    for (const surface of surfaces) {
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
