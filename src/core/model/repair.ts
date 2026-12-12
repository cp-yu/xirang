import { unclosedFlow } from '../yaml-diagnostic.js';
import { isMap, isNode, parseDocument } from 'yaml';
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

export function undecodableModelRepair(issue: ModelDiagnostic, base64: string, delta: boolean) {
  return artifactRepair(base64, template(issue, '', delta), undefined, 'base64');
}

/** Retain the source offsets even for mixed line endings. */
export function attachModelRepair(issue: Pick<ModelDiagnostic, 'path' | 'identity' | 'line' | 'repair' | 'entity' | 'omittedOwner'> & { level: string; code?: string }, content: string, delta: boolean): void {
  if (issue.level !== 'ERROR' || issue.code === 'DUPLICATE_FORMAL_IDENTITY' || issue.repair) return;
  const lines = content.split(/(?<=\n)|(?<=\r)(?!\n)/);
  const slice = (start: number, end: number) => lines.slice(start, end).join('').replace(/(?:\r\n?|\n)$/, '');
  const closing = slice(0, 1) === '---' ? lines.findIndex((_, i) => i > 0 && /^---[ \t]*$/.test(slice(i, i + 1))) : -1;
  const section = issue.identity?.split('#').slice(1).join('#');
  let fragment: string | undefined;
  let uncertain = false;
  if (issue.line) {
    const start = issue.line - 1;
    let end = start + 1;
    if (/^\s*- /.test(lines[start]) && /^relationships:/m.test(content)) {
      while (end < lines.length && /^\s+[^\s-]/.test(lines[end])) end++;
    }
    fragment = slice(start, end);
  } else if (section) {
    const start = lines.findIndex(line => line.trim() === '### Section: ' + section);
    if (start >= 0) {
      let end = start + 1;
      while (end < lines.length && !/^#{2,4} /.test(lines[end])) end++;
      fragment = slice(start, end);
      uncertain = true;
    }
  } else if (closing > 0) {
    const rawYaml = slice(1, closing);
    const yaml = rawYaml.replace(/\r\n?/g, '\n');
    if (issue.code === 'INVALID_ELEMENT_PARENT') {
      const doc = parseDocument(yaml, { logLevel: 'silent', keepSourceTokens: true });
      if (isMap(doc.contents)) {
        const pair = doc.contents.items.find(item => String(item.key) === 'parent');
        if (isNode(pair?.key) && pair.key.range && isNode(pair.value) && pair.value.range) {
          const start = pair.key.range[0], end = pair.value.range[1];
          const rawOffset = (offset: number) => {
            const line = yaml.slice(0, offset).split('\n').length - 1;
            const column = offset - yaml.lastIndexOf('\n', offset - 1) - 1;
            return rawYaml.split(/(?<=\n)|(?<=\r)(?!\n)/).slice(0, line).join('').length + column;
          };
          fragment = rawYaml.slice(rawOffset(start), rawOffset(end));
        }
      }
    }
    if (issue.code === 'MALFORMED_FRONTMATTER') {
      const doc = parseDocument(yaml, { logLevel: 'silent', keepSourceTokens: true });
      const syntax = doc.errors[0];
      if (syntax) {
        const flow = unclosedFlow(yaml, doc, syntax.pos[0]);
        fragment = flow?.fragment;
        uncertain = !!flow;
        if (!flow && syntax.pos[0] < yaml.length) {
          const at = yaml.slice(0, syntax.pos[0]).split('\n').length;
          fragment = slice(at, at + 1);
        }
      }
    }
    if (issue.code === 'UNEXPECTED_REMOVED_CONTENT') {
      const sourceOffset = (offset: number) => {
        const prefix = yaml.slice(0, offset);
        const line = prefix.split('\n').length - 1;
        const column = offset - (prefix.lastIndexOf('\n') + 1);
        const rawLines = rawYaml.split(/(?<=\n)|(?<=\r)(?!\n)/);
        return rawLines.slice(0, line).join('').length + column;
      };
      const { contents } = parseDocument(yaml, { logLevel: 'silent' });
      if (isMap(contents)) {
        const extra = contents.items.filter(pair => !['operation', 'entity', 'identity'].includes(String(pair.key)));
        const key = extra[0]?.key;
        const last = extra.at(-1);
        const value = last?.value ?? last?.key;
        if (isNode(key) && key.range && isNode(value) && value.range) {
          fragment = rawYaml.slice(sourceOffset(key.range[0]), sourceOffset(value.range[1]));
          uncertain = extra.length > 1;
        }
      }
    }
    if (!fragment && (issue.code === 'VIEW_BODY_UNSUPPORTED' || issue.code === 'UNEXPECTED_REMOVED_CONTENT')) {
      const first = lines.findIndex((line, i) => i > closing && /[^ \t\r\n]/.test(line));
      if (first >= 0) fragment = slice(first, first + 1);
    }
    if (!fragment) {
      fragment = slice(0, closing + 1);
      uncertain = true;
    }
  } else if (lines.length === 1 || (lines.length === 2 && !lines[1])) {
    fragment = slice(0, 1);
  } else if (issue.code === 'MALFORMED_FRONTMATTER' && slice(0, 1) !== '---') {
    fragment = slice(0, 1);
  } else if (content.startsWith('---')) {
    const malformed = lines.findIndex((line, i) => i > 0 && line.startsWith('---'));
    if (malformed > 0) fragment = slice(malformed, malformed + 1);
  }
  issue.repair = artifactRepair(fragment, template(issue, content, delta), undefined, uncertain ? 'uncertain' : undefined);
}
