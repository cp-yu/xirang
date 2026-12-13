import { mkdirSync, writeFileSync } from 'node:fs';
import { loadChangeArtifactsDefinition } from '../dist/core/artifact-graph/definition.js';
import { loadArtifactReference } from '../dist/core/templates/fragments/artifact-references.js';
import { DEFAULT_CONFIG } from '../dist/core/config-schema.js';
import { serializeConfig } from '../dist/core/config-prompts.js';
import { recordTemplate } from '../dist/core/record/document.js';
import { renderFrontmatter } from '../dist/core/model/frontmatter.js';
import { serializeRelationshipContainer, serializeSection } from '../dist/core/model/serializer.js';
import { BUSINESS_CONTRACT_TEMPLATE } from '../dist/core/model/business-specification.js';
import { ENTITY_TYPES } from '../dist/core/model/types.js';

const BUILD_TEMPLATE = '# Build\n\n## Authorized scope\n\n## Authority order\n\n## Current requirements\n\n## Explicit exclusions\n\n## Record decision\n';

function modelTemplate(entity, delta) {
  if (entity === 'business-kind') {
    return renderFrontmatter('element-kind', {
      ...(delta && { operation: 'ADDED' }), identity: 'business', contract: 'required', contractFormat: 'business-specification',
    });
  }
  if (entity === 'business-element') {
    return renderFrontmatter('element-declaration', {
      ...(delta && { operation: 'ADDED' }), identity: 'example', kind: 'business', parent: 'project', definition: 'Retain records.',
    }) + '\n' + (delta ? BUSINESS_CONTRACT_TEMPLATE.replace('## Specification', '## ADDED Sections') : BUSINESS_CONTRACT_TEMPLATE) + '\n';
  }
  const fields = { ...(delta && { operation: 'ADDED' }), identity: 'example' };
  if (entity === 'relationship') {
    const yaml = serializeRelationshipContainer('uses', [{ source: 'client', kind: 'uses', target: 'service' }]);
    return delta ? yaml + '    operation: ADDED\n' : yaml;
  }
  if (entity === 'relationship-kind') return renderFrontmatter(entity, fields);
  if (entity === 'authored-view') return renderFrontmatter('authored-view', { ...fields, include: '*' });
  if (entity === 'element-kind') return renderFrontmatter('element-kind', { ...fields, contract: 'required' });
  const header = renderFrontmatter('element-declaration', { ...fields, kind: 'element', parent: 'project', definition: 'Retain records.' });
  const section = serializeSection({ name: 'Record retention', body: 'The system SHALL retain the record.', acceptanceCases: [] });
  return header + (delta ? '\n## ADDED Sections' : '\n## Specification') + '\n\n' + section.trimEnd() + '\n';
}

const directory = new URL('../dist/repair-templates/', import.meta.url);
mkdirSync(directory, { recursive: true });
function emit(name, content) {
  writeFileSync(new URL(name, directory), content.trimEnd() + '\n');
}

emit('build.md', BUILD_TEMPLATE);
emit('project.yaml', serializeConfig({ schema: 'semantic-model' }));
emit('global.json', JSON.stringify(DEFAULT_CONFIG, null, 2));
emit('record.md', recordTemplate('document'));
for (const kind of ['create', 'update']) emit('record-' + kind + '.yaml', recordTemplate(kind));
const { artifacts } = loadChangeArtifactsDefinition();
for (const name of ['proposal.md', 'design.md', 'tasks.md']) {
  emit(name, loadArtifactReference(artifacts.find(item => item.generates === name)).template);
}
for (const group of ['model', 'delta']) {
  const choices = [];
  for (const entity of [...ENTITY_TYPES, 'relationship', 'business-kind', 'business-element']) {
    const file = group + '-' + entity + (entity === 'relationship' ? '.yaml' : '.md');
    emit(file, modelTemplate(entity, group === 'delta'));
    choices.push('- [' + entity + '](' + file + ')');
  }
  emit(group + '.md', '# ' + group + ' templates\n\n' + choices.join('\n'));
}
