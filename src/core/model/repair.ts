import { beforeComment, normalizedOffset, yamlEvidence, yamlValueEnd } from '../yaml-diagnostic.js';
import { isMap, isNode, parseDocument } from 'yaml';
import { artifactRepair } from '../artifact-repair.js';
import { normalizeLineEndings, renderFrontmatter, splitFrontmatter } from './frontmatter.js';
import { serializeRelationshipContainer, serializeSection } from './serializer.js';
import { BUSINESS_CONTRACT_TEMPLATE } from './business-specification.js';
import { extractSpecificationSection, isMarkdownBlank, parseDeltaSpec } from '../parsers/section-blocks.js';
import { DIAGNOSTIC_CONTRACT, DIAGNOSTIC_SOURCE_OFFSET, DIAGNOSTIC_SOURCE_PATH, type ModelDiagnostic } from './types.js';

export function modelRepairTemplate(issue: Pick<ModelDiagnostic, 'path' | 'entity' | 'omittedOwner'>, content: string, delta: boolean): string {
  const headerData = splitFrontmatter(content.replace(/^\uFEFF/, ''), issue.path, null);
  const declaration = headerData.ok ? headerData.data.entity : /^entity:\s*['"]?([\w-]+)/m.exec(content)?.[1];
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
  return header + (delta ? '\n## ADDED Sections' : '\n## Specification') + '\n\n' + section.trimEnd() + '\n';
}

export function undecodableModelRepair(issue: ModelDiagnostic, base64: string, delta: boolean) {
  return artifactRepair(base64, modelRepairTemplate(issue, '', delta), undefined, 'base64');
}

type RepairIssue = Pick<ModelDiagnostic, 'path' | 'line' | 'repair' | 'entity' | 'omittedOwner'
  | typeof DIAGNOSTIC_SOURCE_PATH | typeof DIAGNOSTIC_SOURCE_OFFSET | typeof DIAGNOSTIC_CONTRACT> & { code?: string };

/** Resolve validation errors only after the caller has selected the responsible source unit. */
export function attachValidationRepair(issue: RepairIssue, path: string, content: string | undefined, delta: boolean): void {
  const field = issue[DIAGNOSTIC_SOURCE_PATH];
  const contract = issue[DIAGNOSTIC_CONTRACT];
  if (!field && !contract) return;
  issue.path = path;
  const header = splitFrontmatter(content ?? '', path, null);
  const kind = header.ok && header.data.entity === 'element-kind';
  let template = modelRepairTemplate(kind ? { path, entity: 'element-kind' } : issue, content ?? '', delta);
  if (kind && (contract?.business || issue.code === 'INVALID_BUSINESS_CONTRACT_POLICY')) {
    template = renderFrontmatter('element-kind', {
      ...(delta && { operation: 'ADDED' }), identity: 'business', contract: 'required', contractFormat: 'business-specification',
    });
  } else if (contract?.business) {
    template = renderFrontmatter('element-declaration', {
      ...(delta && { operation: 'ADDED' }), identity: 'example', kind: 'business', parent: 'project', definition: 'Retain records.',
    }) + '\n' + (delta ? BUSINESS_CONTRACT_TEMPLATE.replace('## Specification', '## ADDED Sections') : BUSINESS_CONTRACT_TEMPLATE) + '\n';
  }
  let fragment: string | undefined;
  let uncertain = false;
  if (content && header.ok) {
    const lines = content.split(/(?<=\n)|(?<=\r)(?!\n)/);
    if (contract && !kind) {
      const plan = delta ? parseDeltaSpec(header.body) : undefined;
      const spec = delta ? undefined : extractSpecificationSection(header.body);
      const blocks = plan ? [...plan.added, ...plan.modified] : spec?.bodyBlocks ?? [];
      const block = blocks.filter(item => item.name === contract.section)[contract.occurrence ?? 0];
      const removal = plan?.removedMarkers.find(item => !contract.section || item.name === contract.section);
      const caseOffset = block && contract.caseIndex !== undefined ? [...block.body.acceptanceCases.keys()][contract.caseIndex] : undefined;
      const line = block ? block.line + (caseOffset === undefined ? 0 : caseOffset + 1) : removal?.line;
      const enclosing = spec ? spec.headerIndex + 1 : plan?.operationLines.added;
      const marker = line ?? enclosing;
      if (marker) {
        issue.line = header.bodyStartLine + marker - 1;
        let end = issue.line;
        if (block && contract.prose) {
          // The prose check ends at the first real Acceptance Case, even when examples contain headings.
          const body = block.body;
          let count = body.acceptanceCases.keys().next().value ?? body.lines.length;
          while (count && !body.ownedWhitespace[count - 1] && isMarkdownBlank(body.lines[count - 1])) count--;
          end += count;
        }
        fragment = lines.slice(issue.line - 1, end).join('').replace(/(?:\r\n?|\n)$/, '');
        uncertain = !removal && caseOffset === undefined;
      }
    }
    if (!fragment) {
      const raw = lines.slice(1, header.bodyStartLine - 2).join('');
      const evidence = yamlEvidence(raw, field ?? [kind ? 'contractFormat' : header.data.kind ? 'kind' : 'identity']);
      issue.line = evidence.line + 1;
      fragment = evidence.fragment;
      uncertain = !field || !!evidence.uncertain;
    }
  }
  issue.repair = artifactRepair(fragment, template, undefined, uncertain ? 'uncertain' : undefined);
}

/** Retain source offsets even for mixed line endings and only include reliable ranges. */
export function attachModelRepair(issue: RepairIssue & { level: string }, content: string, delta: boolean): void {
  if (issue.level !== 'ERROR' || issue.code === 'DUPLICATE_FORMAL_IDENTITY' || issue.repair) return;
  const lines = content.split(/(?<=\n)|(?<=\r)(?!\n)/);
  const slice = (start: number, end: number) => lines.slice(start, end).join('').replace(/(?:\r\n?|\n)$/, '');
  const closing = slice(0, 1) === '---' ? lines.findIndex((_, i) => i > 0 && /^---[ \t]*$/.test(slice(i, i + 1))) : -1;
  let excerpt: { fragment: string; line: number; uncertain?: boolean } | undefined;
  const lineExcerpt = (index: number, uncertain = false) => ({ fragment: slice(index, index + 1), line: index + 1, uncertain });
  const sourceOffset = issue[DIAGNOSTIC_SOURCE_OFFSET];

  const path = issue[DIAGNOSTIC_SOURCE_PATH];
  if (path || issue.code === 'MALFORMED_UNIT' || sourceOffset !== undefined || (closing > 0 && issue.code === 'MALFORMED_FRONTMATTER')) {
    const raw = closing > 0 ? lines.slice(1, closing).join('') : content;
    const evidence = yamlEvidence(raw, path, { sourceOffset });
    if (evidence.fragment) {
      excerpt = { fragment: evidence.fragment, line: evidence.line + (closing > 0 ? 1 : 0), uncertain: evidence.uncertain };
    } else if (evidence.empty && closing > 0) {
      excerpt = lineExcerpt(0, true);
    }
  } else if (issue.line) {
    excerpt = lineExcerpt(issue.line - 1);
  } else if (closing > 0) {
    if (issue.code === 'UNEXPECTED_REMOVED_CONTENT') {
      const rawYaml = slice(1, closing);
      const yaml = normalizeLineEndings(rawYaml);
      const extra = parseDocument(yaml, { logLevel: 'silent', keepSourceTokens: true }).contents;
      if (isMap(extra)) {
        const fields = extra.items.filter(pair => !['operation', 'entity', 'identity'].includes(String(pair.key)));
        const key = fields[0]?.key;
        const value = fields.at(-1)?.value ?? fields.at(-1)?.key;
        if (isNode(key) && key.range && isNode(value) && value.range) {
          const end = yamlValueEnd(value) ?? value.range[1];
          const limit = beforeComment(extra.srcToken, end, key.range[0]);
          excerpt = {
            fragment: rawYaml.slice(normalizedOffset(rawYaml, yaml, key.range[0]), normalizedOffset(rawYaml, yaml, limit)).trimEnd(),
            line: yaml.slice(0, key.range[0]).split('\n').length + 1,
            uncertain: fields.length > 1 || limit < end,
          };
        }
      }
    }
    if (!excerpt?.fragment && (issue.code === 'VIEW_BODY_UNSUPPORTED' || issue.code === 'UNEXPECTED_REMOVED_CONTENT')) {
      const first = lines.findIndex((line, i) => i > closing && /[^ \t\r\n]/.test(line));
      if (first >= 0) excerpt = lineExcerpt(first);
    }
  } else if (lines.length === 1 || (lines.length === 2 && !lines[1])) {
    excerpt = lineExcerpt(0);
  } else if (issue.code === 'MALFORMED_FRONTMATTER' && slice(0, 1) !== '---') {
    excerpt = lineExcerpt(0);
  } else if (content.startsWith('---')) {
    const malformed = lines.findIndex((line, i) => i > 0 && line.startsWith('---'));
    if (malformed > 0) excerpt = lineExcerpt(malformed);
  }
  if (excerpt?.fragment) issue.line = excerpt.line;
  issue.repair = artifactRepair(excerpt?.fragment, modelRepairTemplate(issue, content, delta), undefined, excerpt?.uncertain ? 'uncertain' : undefined);
}
