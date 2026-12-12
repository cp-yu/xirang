import { artifactRepair } from '../artifact-repair.js';
import { renderFrontmatter } from './frontmatter.js';
import { serializeRelationshipContainer, serializeSection } from './serializer.js';
import type { ModelDiagnostic } from './types.js';

function template(issue: Pick<ModelDiagnostic, 'path' | 'entity' | 'omittedOwner'>, content: string, delta: boolean): string {
  const declaration = /^entity:\s*['"]?([\w-]+)/m.exec(content)?.[1];
  const partition = issue.path.split('/')[0];
  const entity = issue.entity ?? issue.omittedOwner?.entity ?? declaration;
  const fields = { ...(delta && { operation: 'ADDED' }), identity: 'example' };
  if (entity === 'relationship' || (!entity && (partition === 'relationships' || /^relationships:/m.test(content)))) {
    const yaml = serializeRelationshipContainer('uses', [{ source: 'client', kind: 'uses', target: 'service' }]);
    return delta ? yaml + '    operation: ADDED\n' : yaml;
  }
  if (entity === 'relationship-kind') return renderFrontmatter(entity, fields);
  if (entity === 'authored-view' || (!entity && partition === 'views')) return renderFrontmatter('authored-view', { ...fields, include: '*' });
  if (entity === 'element-kind' || (!entity && partition === 'metamodel')) return renderFrontmatter('element-kind', { ...fields, contract: 'required' });
  const header = renderFrontmatter('element-declaration', { ...fields, kind: 'element', parent: 'project', definition: 'Retain records.' });
  const section = serializeSection({ name: 'Record retention', body: 'The system SHALL retain the record.', acceptanceCases: [] });
  return header + (delta ? '\n## ADDED Sections' : '\n## Specification') + '\n\n' + section;
}

/** Use source bytes, not the normalized or partially recovered model. */
export function attachModelRepair(issue: Pick<ModelDiagnostic, 'path' | 'identity' | 'line' | 'repair' | 'entity' | 'omittedOwner'> & { level: string; code?: string }, content: string, delta: boolean): void {
  if (issue.level !== 'ERROR' || issue.code === 'DUPLICATE_FORMAL_IDENTITY') return;
  const header = /^---\r?\n[\s\S]*?\r?\n---(?=\r?\n|$)/.exec(content)?.[0];
  const lines = content.split(/\r?\n/);
  let fragment = header ?? content;
  const section = issue.identity?.split('#').slice(1).join('#');
  if (section && !issue.line) {
    const start = lines.findIndex(line => line.trim() === '### Section: ' + section);
    if (start >= 0) {
      let end = start + 1;
      while (end < lines.length && !/^#{2,4} /.test(lines[end])) end++;
      fragment = lines.slice(start, end).join(content.includes('\r\n') ? '\r\n' : '\n').trimEnd();
    }
  } else if (issue.line) {
    const start = issue.line - 1;
    fragment = lines[start] ?? fragment;
    if (/^\s*- /.test(fragment) && /^relationships:/m.test(content)) {
      let end = start + 1;
      while (end < lines.length && /^\s+[^\s-]/.test(lines[end])) end++;
      fragment = lines.slice(start, end).join(content.includes('\r\n') ? '\r\n' : '\n');
    }
  } else if (header && ['UNSUPPORTED_CONTRACT_CONTENT', 'VIEW_BODY_UNSUPPORTED', 'UNEXPECTED_REMOVED_CONTENT'].includes(issue.code ?? '')) {
    fragment = content.slice(header.length).trim() || header;
  }
  issue.repair = artifactRepair(fragment, template(issue, content, delta));
}
