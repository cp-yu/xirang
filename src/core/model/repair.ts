import { yamlPosition } from '../yaml-diagnostic.js';
import { ENTITY_TYPES, type EntityType } from './types.js';
import { artifactRepair } from '../artifact-repair.js';
import { frontmatterDelimiters, normalizeLineEndings, splitFrontmatter } from './frontmatter.js';
import { extractContractSection, parseDeltaSpec } from '../parsers/section-blocks.js';
import { DIAGNOSTIC_CONTRACT, DIAGNOSTIC_SOURCE_OFFSET, DIAGNOSTIC_SOURCE_PATH, type ModelDiagnostic } from './types.js';

export function modelRepairTemplate(issue: Pick<ModelDiagnostic, 'entity' | 'omittedOwner'>, content: string, delta: boolean): string {
  const group = delta ? 'delta' : 'model';
  const header = content && (delta || !issue.entity) ? splitFrontmatter(content, '', null) : undefined;
  const data = header?.ok ? header.data : undefined;
  const entity = issue.entity ?? issue.omittedOwner?.entity
    ?? (ENTITY_TYPES.includes(data?.entity as EntityType) ? data?.entity as EntityType : undefined);
  if (!entity) return group + '.md';
  if (delta && (entity === 'element-declaration' || entity === 'section')
    && (data?.operation ?? issue.omittedOwner?.operation) !== 'ADDED') return 'delta-element-declaration-modified.md';
  if (entity === 'relationship') return group + '-relationship.yaml';
  return group + '-' + (entity === 'section' ? 'element-declaration' : entity) + '.md';
}

export function undecodableModelRepair(issue: ModelDiagnostic, delta: boolean) {
  return artifactRepair(modelRepairTemplate(issue, '', delta));
}

type RepairIssue = Pick<ModelDiagnostic, 'path' | 'line' | 'repair' | 'entity' | 'omittedOwner'
  | typeof DIAGNOSTIC_SOURCE_PATH | typeof DIAGNOSTIC_SOURCE_OFFSET | typeof DIAGNOSTIC_CONTRACT> & { code?: string };

/** Resolve validation errors only after the caller has selected the responsible source unit. */
export function attachValidationRepair(
  issue: RepairIssue, path: string, content: string | undefined, delta: boolean, sourceEntity?: ModelDiagnostic['entity'],
): void {
  const field = issue[DIAGNOSTIC_SOURCE_PATH];
  let location;
  const contract = issue[DIAGNOSTIC_CONTRACT];
  if (!field && !contract) return;
  issue.path = path;
  const header = splitFrontmatter(content ?? '', path, null);
  const entity = sourceEntity ?? (header.ok && header.data.entity === 'element-kind' ? 'element-kind' : undefined);
  const kind = entity === 'element-kind';
  const template = modelRepairTemplate(entity ? { entity } : issue, content ?? '', delta);
  if (content && header.ok) {
    if (contract && !kind) {
      const plan = delta ? parseDeltaSpec(header.body) : undefined;
      const parts = delta ? undefined : extractContractSection(header.body);
      const blocks = plan ? [...plan.added, ...plan.modified] : parts?.bodyBlocks ?? [];
      const block = blocks.filter(item => item.name === contract.section)[contract.occurrence ?? 0];
      const removal = plan?.removedMarkers.find(item => !contract.section || item.name === contract.section);
      const line = block?.line ?? removal?.line;
      const enclosing = parts ? parts.headerIndex + 1 : plan?.operationLines.added;
      const marker = line ?? enclosing;
      if (marker) issue.line = header.bodyStartLine + marker - 1;
    }
    if (field) {
      const yaml = normalizeLineEndings(content).split('\n').slice(1, header.bodyStartLine - 2).join('\n');
      const position = yamlPosition(yaml, field, undefined, content, 2);
      if (position.line) issue.line = position.line;
      location = position.location;
    }
  }
  issue.repair = artifactRepair(template, undefined, field, location);
}

export function attachModelRepair(issue: RepairIssue & { level: string }, content: string, delta: boolean): void {
  if (issue.level !== 'error' || issue.code === 'IDENTITY_DUPLICATE' || issue.repair) return;
  const field = issue[DIAGNOSTIC_SOURCE_PATH];
  let location;
  const source = normalizeLineEndings(content);
  const lines = source.split('\n');
  const { closing, damaged } = frontmatterDelimiters(lines);
  if (issue.code === 'UNIT_FRONTMATTER_MALFORMED' && closing < 0) {
    if (damaged) issue.line = damaged.line;
  } else if (field || issue.code === 'UNIT_MALFORMED' || issue.code === 'UNIT_FRONTMATTER_MALFORMED') {
    const yaml = closing > 0 ? lines.slice(1, closing).join('\n') + '\n' : source;
    const position = yamlPosition(yaml, field, issue[DIAGNOSTIC_SOURCE_OFFSET], content, closing > 0 ? 2 : 1);
    if (position.line) issue.line = position.line;
    location = position.location;
  }
  const entity = field?.[0] === 'relationships' && closing < 0 ? 'relationship' : issue.entity;
  issue.repair = artifactRepair(modelRepairTemplate({ entity, omittedOwner: issue.omittedOwner }, content, delta), undefined, field, location);
}
