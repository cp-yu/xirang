import { yamlPosition } from '../yaml-diagnostic.js';
import { ENTITY_TYPES, type EntityType } from './types.js';
import { artifactRepair } from '../artifact-repair.js';
import { frontmatterDelimiters, normalizeLineEndings, splitFrontmatter } from './frontmatter.js';
import { extractSpecificationSection, parseDeltaSpec } from '../parsers/section-blocks.js';
import { DIAGNOSTIC_CONTRACT, DIAGNOSTIC_SOURCE_OFFSET, DIAGNOSTIC_SOURCE_PATH, type ModelDiagnostic } from './types.js';

export function modelRepairTemplate(issue: Pick<ModelDiagnostic, 'entity' | 'omittedOwner'>, content: string, delta: boolean): string {
  const group = delta ? 'delta' : 'model';
  let entity = issue.entity ?? issue.omittedOwner?.entity;
  if (!entity && content) {
    const header = splitFrontmatter(content, '', null);
    if (header.ok && ENTITY_TYPES.includes(header.data.entity as EntityType)) entity = header.data.entity as EntityType;
  }
  if (!entity) return group + '.md';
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
  const group = delta ? 'delta' : 'model';
  let template = modelRepairTemplate(entity ? { entity } : issue, content ?? '', delta);
  if (kind && (contract?.business || issue.code === 'INVALID_BUSINESS_CONTRACT_POLICY')) {
    template = group + '-business-kind.md';
  } else if (contract?.business) template = group + '-business-element.md';
  if (content && header.ok) {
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
  if (issue.level !== 'ERROR' || issue.code === 'DUPLICATE_FORMAL_IDENTITY' || issue.repair) return;
  const field = issue[DIAGNOSTIC_SOURCE_PATH];
  let location;
  const source = normalizeLineEndings(content);
  const lines = source.split('\n');
  const { closing, damaged } = frontmatterDelimiters(lines);
  if (issue.code === 'MALFORMED_FRONTMATTER' && closing < 0) {
    if (damaged) issue.line = damaged.line;
  } else if (field || issue.code === 'MALFORMED_UNIT' || issue.code === 'MALFORMED_FRONTMATTER') {
    const yaml = closing > 0 ? lines.slice(1, closing).join('\n') + '\n' : source;
    const position = yamlPosition(yaml, field, issue[DIAGNOSTIC_SOURCE_OFFSET], content, closing > 0 ? 2 : 1);
    if (position.line) issue.line = position.line;
    location = position.location;
  } else if (!issue.line && closing > 0 && issue.code === 'VIEW_BODY_UNSUPPORTED') {
    const first = lines.findIndex((line, index) => index > closing && line.trim());
    if (first >= 0) issue.line = first + 1;
  }
  const entity = field?.[0] === 'relationships' && closing < 0 ? 'relationship' : issue.entity;
  issue.repair = artifactRepair(modelRepairTemplate({ entity, omittedOwner: issue.omittedOwner }, content, delta), undefined, field, location);
}
