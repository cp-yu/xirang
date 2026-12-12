import { unclosedFlow } from '../yaml-diagnostic.js';
import { isMap, isNode, parseDocument, type Document } from 'yaml';
import { artifactRepair } from '../artifact-repair.js';
import { renderFrontmatter } from './frontmatter.js';
import { serializeRelationshipContainer, serializeSection } from './serializer.js';
import { DIAGNOSTIC_SOURCE_OFFSET, type ModelDiagnostic } from './types.js';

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

function normalizedOffset(raw: string, normalized: string, offset: number): number {
  const prefix = normalized.slice(0, offset);
  const line = prefix.split('\n').length - 1;
  const column = offset - (prefix.lastIndexOf('\n') + 1);
  const rawLines = raw.split(/(?<=\n)|(?<=\r)(?!\n)/);
  return rawLines.slice(0, line).join('').length + column;
}

function sourceRange(document: Document, path: string): [number, number] | undefined {
  let node: unknown = document.contents;
  let start: number | undefined;
  let end: number | undefined;
  for (const part of path.split('.')) {
    if (!isMap(node)) return;
    const pair = node.items.find(item => String(item.key) === part);
    if (!pair || !isNode(pair.key) || !pair.key.range || !isNode(pair.value) || !pair.value.range) return;
    start ??= pair.key.range[0];
    node = pair.value;
    end = pair.value.range[1];
  }
  return start === undefined || end === undefined ? undefined : [start, end];
}

function sourceField(issue: { code?: string; message: string }): string | undefined {
  const fixed: Record<string, string> = {
    INVALID_IDENTITY: 'identity', INVALID_OPERATION: 'operation', RESERVED_VIEW_IDENTITY: 'identity',
    INVALID_ELEMENT_KIND: 'kind', INVALID_ELEMENT_PARENT: 'parent', INVALID_ELEMENT_TITLE: 'title',
    INVALID_CONTRACT_FORMAT: 'contractFormat', INVALID_KIND_ROOT: 'root',
    INVALID_VIEW_INCLUDE: 'include', INVALID_VIEW_EXCLUDE: 'exclude', INVALID_VIEW_OF: 'of',
    INVALID_VIEW_TITLE: 'title', INVALID_VIEW_AUTO_LAYOUT: 'autoLayout', LEGACY_ELEMENT_SUMMARY: 'summary',
  };
  if (issue.code && fixed[issue.code]) return fixed[issue.code];
  if (issue.code === 'INVALID_KIND_CONSTRAINT') return /\b(parents|children|sourceKinds|targetKinds)\b/.exec(issue.message)?.[1];
  if (issue.code === 'INVALID_NODE_PRESENTATION') {
    const nested = /nodePresentation\.([A-Za-z][\w-]*)/.exec(issue.message)?.[1];
    const unknown = /contains unknown fields:\s*([A-Za-z][\w-]*)/.exec(issue.message)?.[1];
    return nested ? `nodePresentation.${nested}` : unknown ? `nodePresentation.${unknown}` : 'nodePresentation';
  }
  if (issue.code === 'INVALID_RELATIONSHIP_PRESENTATION') {
    const nested = /presentation\.([A-Za-z][\w-]*)/.exec(issue.message)?.[1];
    const unknown = /contains unknown fields:\s*([A-Za-z][\w-]*)/.exec(issue.message)?.[1];
    return nested ? `presentation.${nested}` : unknown ? `presentation.${unknown}` : 'presentation';
  }
  if (issue.code === 'UNSUPPORTED_DELTA_FIELD') {
    const match = /unsupported frontmatter fields:\s*(?:"([^"]+)"|'([^']+)'|([A-Za-z][\w-]*))/.exec(issue.message);
    return match?.[1] ?? match?.[2] ?? match?.[3];
  }
  return undefined;
}

/** Retain source offsets even for mixed line endings and only include reliable ranges. */
export function attachModelRepair(issue: Pick<ModelDiagnostic, 'path' | 'identity' | 'line' | 'repair' | 'entity' | 'omittedOwner' | 'message'> & { level: string; code?: string; [DIAGNOSTIC_SOURCE_OFFSET]?: number }, content: string, delta: boolean): void {
  if (issue.level !== 'ERROR' || issue.code === 'DUPLICATE_FORMAL_IDENTITY' || issue.repair) return;
  const lines = content.split(/(?<=\n)|(?<=\r)(?!\n)/);
  const slice = (start: number, end: number) => lines.slice(start, end).join('').replace(/(?:\r\n?|\n)$/, '');
  const closing = slice(0, 1) === '---' ? lines.findIndex((_, i) => i > 0 && /^---[ \t]*$/.test(slice(i, i + 1))) : -1;
  const section = issue.identity?.split('#').slice(1).join('#');
  let fragment: string | undefined;
  let uncertain = false;
  const sourceOffset = issue[DIAGNOSTIC_SOURCE_OFFSET];

  if (sourceOffset !== undefined) {
    const yaml = content.replace(/\r\n?/g, '\n');
    const document = parseDocument(yaml, { logLevel: 'silent', keepSourceTokens: true });
    const flow = unclosedFlow(yaml, document, sourceOffset);
    if (flow) {
      fragment = flow.fragment;
      uncertain = true;
    } else {
      const syntax = document.errors[0];
      if (syntax && syntax.pos[0] < yaml.length && syntax.pos[0] < syntax.pos[1]) {
        const token = yaml.slice(syntax.pos[0], syntax.pos[1]).trim();
        if (token && !/[\r\n]/.test(token)) fragment = token;
      }
    }
  } else if (issue.line) {
    const start = issue.line - 1;
    let end = start + 1;
    if (/^\s*- /.test(lines[start] ?? '') && /^relationships:/m.test(content)) {
      while (end < lines.length && /^\s+[^\s-]/.test(lines[end] ?? '')) end++;
    }
    fragment = slice(start, end);
  } else if (section) {
    const start = lines.findIndex(line => line.trim() === '### Section: ' + section);
    if (start >= 0) {
      let end = start + 1;
      while (end < lines.length && !/^#{2,4} /.test(lines[end] ?? '')) end++;
      fragment = slice(start, end);
      uncertain = true;
    }
  } else if (closing > 0) {
    const rawYaml = slice(1, closing);
    const yaml = rawYaml.replace(/\r\n?/g, '\n');
    const field = sourceField(issue);
    if (field) {
      const document = parseDocument(yaml, { logLevel: 'silent', keepSourceTokens: true });
      const range = sourceRange(document, field);
      if (range) fragment = rawYaml.slice(normalizedOffset(rawYaml, yaml, range[0]), normalizedOffset(rawYaml, yaml, range[1]));
    }
    if (issue.code === 'MALFORMED_FRONTMATTER') {
      const document = parseDocument(yaml, { logLevel: 'silent', keepSourceTokens: true });
      const syntax = document.errors[0];
      if (syntax) {
        const flow = unclosedFlow(yaml, document, syntax.pos[0]);
        fragment = flow?.fragment;
        uncertain = !!flow;
        if (!flow && syntax.pos[0] < yaml.length) {
          const at = yaml.slice(0, syntax.pos[0]).split('\n').length;
          fragment = slice(at, at + 1);
        }
      }
    }
    if (issue.code === 'UNEXPECTED_REMOVED_CONTENT') {
      const extra = parseDocument(yaml, { logLevel: 'silent' }).contents;
      if (isMap(extra)) {
        const fields = extra.items.filter(pair => !['operation', 'entity', 'identity'].includes(String(pair.key)));
        const key = fields[0]?.key;
        const value = fields.at(-1)?.value ?? fields.at(-1)?.key;
        if (isNode(key) && key.range && isNode(value) && value.range) {
          fragment = rawYaml.slice(normalizedOffset(rawYaml, yaml, key.range[0]), normalizedOffset(rawYaml, yaml, value.range[1]));
          uncertain = fields.length > 1;
        }
      }
    }
    if (!fragment && (issue.code === 'VIEW_BODY_UNSUPPORTED' || issue.code === 'UNEXPECTED_REMOVED_CONTENT')) {
      const first = lines.findIndex((line, i) => i > closing && /[^ \t\r\n]/.test(line));
      if (first >= 0) fragment = slice(first, first + 1);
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
