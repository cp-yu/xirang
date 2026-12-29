import { yamlLocator, yamlPosition } from '../yaml-diagnostic.js';
import { artifactRepair } from '../artifact-repair.js';
import { frontmatterDelimiters, normalizeLineEndings, splitFrontmatter } from './frontmatter.js';
import { extractContractSection, parseDeltaSpec } from '../parsers/section-blocks.js';
import { DIAGNOSTIC_CONTRACT, DIAGNOSTIC_SOURCE_OFFSET, DIAGNOSTIC_SOURCE_PATH, type ModelDiagnostic } from './types.js';

export function modelRepairTemplate(issue: Pick<ModelDiagnostic, 'entity' | 'omittedOwner'>, content: string, delta: boolean): string {
  const group = delta ? 'delta' : 'model';
  const header = content && (delta || !issue.entity) ? splitFrontmatter(content, '', null) : undefined;
  const data = header?.ok ? header.data : undefined;
  const entity = issue.entity ?? issue.omittedOwner?.entity;
  if (!entity) return group + '.md';
  if (delta && (entity === 'element-declaration' || entity === 'section')
    && (data?.operation ?? issue.omittedOwner?.operation) !== 'ADDED') return 'delta-element-declaration-modified.md';
  if (entity === 'relationship' || entity === 'relationship-kind') return group + '-relationship.yaml';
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
  const entity = sourceEntity ?? issue.entity;
  if (content && header.ok) {
    if (contract) {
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
  } else if (field && content && (entity === 'relationship-kind' || entity === 'relationship')) {
    const position = yamlPosition(content, field);
    if (position.line) issue.line = position.line;
    location = position.location;
  }
  // A source position alone does not imply a notation problem (e.g. a dangling reference).
  switch (issue.code) {
    case 'IDENTITY_INVALID':
    case 'ELEMENT_CONTRACT_MISSING':
    case 'SECTION_NAME_DUPLICATE':
    case 'SECTION_EMPTY':
    case 'CONTRACT_ROUNDTRIP_MISMATCH': {
      const template = modelRepairTemplate(entity ? { entity } : issue, content ?? '', delta);
      issue.repair = artifactRepair(template, undefined, field, location);
    }
  }
}

export function attachModelRepair(issue: RepairIssue & { level: string }, content: string, delta: boolean): void {
  attachModelRepairs([issue], content, delta);
}

export function attachModelRepairs(issues: (RepairIssue & { level: string })[], content: string, delta: boolean): void {
  const source = normalizeLineEndings(content);
  const lines = source.split('\n');
  const { closing, damaged } = frontmatterDelimiters(lines);
  const templates = new Map<ModelDiagnostic['entity'], string>();
  let locate: ReturnType<typeof yamlLocator> | undefined;
  for (const issue of issues) {
    if (issue.level !== 'error' || issue.code === 'IDENTITY_DUPLICATE' || issue.repair) continue;
    const field = issue[DIAGNOSTIC_SOURCE_PATH];
    let location;
    if (issue.code === 'UNIT_FRONTMATTER_MALFORMED' && closing < 0) {
      if (damaged) issue.line = damaged.line;
    } else if (field || issue.code === 'UNIT_MALFORMED' || issue.code === 'UNIT_FRONTMATTER_MALFORMED') {
      locate ??= yamlLocator(closing > 0 ? lines.slice(1, closing).join('\n') + '\n' : source, content, closing > 0 ? 2 : 1);
      const position = locate(field, issue[DIAGNOSTIC_SOURCE_OFFSET]);
      if (position.line) issue.line = position.line;
      location = position.location;
    }
    const entity = issue.path.startsWith('relationships/') ? 'relationship' : issue.path.startsWith('elements/') ? 'element-declaration' : issue.entity ?? issue.omittedOwner?.entity;
    const template = templates.get(entity) ?? modelRepairTemplate({ entity, omittedOwner: issue.omittedOwner }, content, delta);
    templates.set(entity, template);
    issue.repair = artifactRepair(template, undefined, field, location);
  }
}
