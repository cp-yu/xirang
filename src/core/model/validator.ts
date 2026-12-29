import { cliLiteral } from '../../utils/cli-text.js';
import { checkElementReferences } from './element-references.js';
import { hasSectionContent } from '../parsers/section-text.js';
import { CONTRACT_STRUCTURE_GUIDANCE, emptySectionMessage } from '../validation/constants.js';
import { compareCodePoints } from '../../utils/stable-order.js';
import {
  atSource,
  DIAGNOSTIC_CONTRACT,
  DIAGNOSTIC_UNIT,
  mayIntroduceIdentity,
  isEmptySemanticModel,
  IDENTITY_PATTERN,
  identityLabel,
  relationshipIdentity,
  relationshipLabel,
  type DiagnosticEntity,
  type ModelDiagnostic,
  type SemanticModel,
} from './types.js';

function error(code: string, message: string, identity?: string, entity?: DiagnosticEntity, unit?: ModelDiagnostic[typeof DIAGNOSTIC_UNIT]): ModelDiagnostic {
  return {
    level: 'error',
    code,
    path: '',
    message,
    ...(identity ? { identity } : {}),
    ...(entity ? { entity } : {}),
    ...(unit ? { [DIAGNOSTIC_UNIT]: unit } : {}),
  };
}

function checkIdentities(model: SemanticModel, diagnostics: ModelDiagnostic[]): void {
  const identities: Array<[string, DiagnosticEntity, string]> = [
    ...model.elements.map(item => ['element', 'element-declaration', item.declaration.identity] as [string, DiagnosticEntity, string]),
    ...model.relationshipKinds.map(item => ['relationship kind', 'relationship-kind', item.identity] as [string, DiagnosticEntity, string]),
  ];
  for (const [label, entity, identity] of identities) {
    if (!IDENTITY_PATTERN.test(identity)) {
      diagnostics.push(atSource(error('IDENTITY_INVALID', `Invalid ${label} identity.`, identity, entity), 'identity'));
    }
  }

  const seen = new Set<string>();
  for (const { declaration: { identity } } of model.elements) {
    if (seen.has(identity)) diagnostics.push(error('IDENTITY_DUPLICATE', `Duplicate Element identity ${identityLabel(identity)}.`, identity, 'element-declaration'));
    seen.add(identity);
  }

  const kinds = new Set<string>();
  for (const { identity } of model.relationshipKinds) {
    if (kinds.has(identity)) diagnostics.push(error('IDENTITY_DUPLICATE', `Duplicate Relationship Kind ${identityLabel(identity)}.`, identity, 'relationship-kind'));
    kinds.add(identity);
  }
}

function containmentCycle(parents: Map<string, string | null>): string[] | null {
  const completed = new Set<string>();
  for (const start of parents.keys()) {
    if (completed.has(start)) continue;
    const seen = new Map<string, number>();
    const trail: string[] = [];
    let current: string | null = start;
    while (current !== null && parents.has(current) && !completed.has(current)) {
      const position = seen.get(current);
      if (position !== undefined) return [...trail.slice(position), current];
      seen.set(current, trail.length);
      trail.push(current);
      current = parents.get(current) ?? null;
    }
    for (const identity of trail) completed.add(identity);
  }
  return null;
}

type CouldBeOmitted = (entity: DiagnosticEntity, identity?: string) => boolean;

function checkHierarchy(model: SemanticModel, diagnostics: ModelDiagnostic[], omitted: CouldBeOmitted, modified: CouldBeOmitted): void {
  const declarations = model.elements.map(item => item.declaration);
  const byIdentity = new Set(declarations.map(item => item.identity));
  const roots = declarations.filter(d => d.parent === null).map(d => d.identity);
  const possibleRoot = omitted('element-declaration') || declarations.some(d => modified('element-declaration', d.identity));
  if (roots.length === 0 && !possibleRoot && !isEmptySemanticModel(model)) diagnostics.push(error('PROJECT_ROOT_MISSING', 'The Semantic Model has no Project Root.'));
  else if (roots.length > 1) {
    diagnostics.push(error('PROJECT_ROOT_DUPLICATE', `Semantic Model has multiple Project Roots: ${roots.map(identityLabel).join(', ')}.`));
  }

  const cycle = containmentCycle(new Map(declarations.map(item => [item.identity, item.parent])));
  if (cycle) diagnostics.push(error('ELEMENT_CONTAINMENT_CYCLE', `The Element hierarchy contains a cycle: ${cycle.map(identityLabel).join(' → ')}.`, cycle[0], 'element-declaration'));

  for (const declaration of declarations) {
    if (declaration.parent === null) continue;
    if (!byIdentity.has(declaration.parent)) {
      if (omitted('element-declaration', declaration.parent)) continue;
      diagnostics.push(atSource(error('ELEMENT_PARENT_UNKNOWN',
        `Element ${identityLabel(declaration.identity)} references unknown parent ${identityLabel(declaration.parent)}.`,
        declaration.identity, 'element-declaration'), 'parent'));
    }
  }
}

/** Return the first stable depth-first cycle, including its closing endpoint. */
function precedesCycle(outgoing: ReadonlyMap<string, string[]>): string[] | undefined {
  const completed = new Set<string>();
  for (const targets of outgoing.values()) targets.sort(compareCodePoints);
  for (const start of [...outgoing.keys()].sort(compareCodePoints)) {
    if (completed.has(start)) continue;
    const active = new Map<string, number>([[start, 0]]);
    const stack = [{ identity: start, next: 0 }];
    while (stack.length > 0) {
      const frame = stack[stack.length - 1];
      const target = outgoing.get(frame.identity)?.[frame.next++];
      if (target === undefined) {
        completed.add(frame.identity);
        active.delete(frame.identity);
        stack.pop();
      } else if (!completed.has(target)) {
        const position = active.get(target);
        if (position !== undefined) return [...stack.slice(position).map(item => item.identity), target];
        active.set(target, stack.length);
        stack.push({ identity: target, next: 0 });
      }
    }
  }
  return undefined;
}

function checkRelationships(model: SemanticModel, diagnostics: ModelDiagnostic[], omitted: CouldBeOmitted): void {
  const elements = new Set(model.elements.map(item => item.declaration.identity));
  const relationshipKinds = new Map(model.relationshipKinds.map(item => [item.identity, item]));
  const seen = new Set<string>();
  const precedes = new Map<string, string[]>();

  for (const relationship of model.relationships) {
    const label = cliLiteral(relationshipLabel(relationship));
    const key = relationshipIdentity(relationship);
    const unit = { entity: 'relationship', identity: key } as const;
    if (seen.has(key)) diagnostics.push(error('RELATIONSHIP_DUPLICATE', `Duplicate Relationship ${label}.`, relationship.source, 'element-declaration', unit));
    seen.add(key);

    const source = elements.has(relationship.source);
    const target = elements.has(relationship.target);
    const definition = relationshipKinds.get(relationship.kind);
    if (!definition && !omitted('relationship-kind', relationship.kind)) {
      diagnostics.push(error(
        'RELATIONSHIP_KIND_UNKNOWN',
        `Relationship ${label} references unknown Relationship Kind ${cliLiteral(relationship.kind)}.`,
        relationship.source,
        'element-declaration',
        unit,
      ));
    }
    if (!source || !target) {
      if ((!source && !omitted('element-declaration', relationship.source))
        || (!target && !omitted('element-declaration', relationship.target))) {
        diagnostics.push(error('RELATIONSHIP_ENDPOINT_UNKNOWN', `Relationship ${label} has an unknown endpoint.`, relationship.source, 'element-declaration', unit));
      }
      continue;
    }
    if (definition && relationship.kind === 'precedes') {
      const targets = precedes.get(relationship.source);
      if (targets) targets.push(relationship.target);
      else precedes.set(relationship.source, [relationship.target]);
    }
  }

  const cycle = precedesCycle(precedes);
  if (cycle) {
    const closing = { source: cycle.at(-2)!, kind: 'precedes', target: cycle.at(-1)! };
    diagnostics.push(error('RELATIONSHIP_PRECEDES_CYCLE', `Relationships of Kind \`precedes\` form a cycle: ${cycle.map(identityLabel).join(' → ')}.`, relationshipIdentity(closing), 'relationship'));
  }
}

function checkContracts(model: SemanticModel, diagnostics: ModelDiagnostic[], checkBodies: boolean): void {
  for (const element of model.elements) {
    const elementIdentity = element.declaration.identity;
    const sectionNames = new Map<string, number>();
    for (const section of element.sections) {
      const unit = { entity: 'section', identity: `${elementIdentity}#${section.name}` } as const;
      const occurrence = sectionNames.get(section.name) ?? 0;
      const source = { section: section.name, occurrence };
      if (checkBodies && !hasSectionContent(section.body)) {
        const issue = error('SECTION_EMPTY', emptySectionMessage(section.name), unit.identity, 'section');
        issue[DIAGNOSTIC_CONTRACT] = source;
        diagnostics.push(issue);
      }
      if (occurrence) {
        const issue = error(
          'SECTION_NAME_DUPLICATE',
          `Element ${identityLabel(elementIdentity)} has duplicate Section name ${cliLiteral(section.name)}.`,
          elementIdentity,
          'element-declaration',
          unit,
        );
        issue[DIAGNOSTIC_CONTRACT] = source;
        diagnostics.push(issue);
      }
      sectionNames.set(section.name, occurrence + 1);
    }
  }
}

export function validateSemanticModel(
  model: SemanticModel,
  sourceIssues: readonly ModelDiagnostic[] = [],
  mayOmitSection: (host: string, title?: string) => boolean = () => false,
  checkBodies = true,
): ModelDiagnostic[] {
  const owners = sourceIssues.flatMap(issue => issue.omittedOwner ? [issue.omittedOwner] : []);
  const matches = (subset: typeof owners): CouldBeOmitted => (entity, identity) => subset.some(owner =>
    (!owner.entity || owner.entity === entity) && (!identity || !owner.identity || owner.identity === identity));
  const omitted = matches(owners.filter(mayIntroduceIdentity));
  const diagnostics: ModelDiagnostic[] = [];

  checkIdentities(model, diagnostics);
  checkHierarchy(model, diagnostics, omitted, matches(owners.filter(owner => owner.operation === 'MODIFIED')));
  checkRelationships(model, diagnostics, omitted);
  checkContracts(model, diagnostics, checkBodies);
  checkElementReferences(model, diagnostics, omitted);

  for (const element of model.elements) {
    if (element.sections.length === 0 && !mayOmitSection(element.declaration.identity)) {
      const issue = error(
        'ELEMENT_CONTRACT_MISSING',
        `Element ${identityLabel(element.declaration.identity)} requires a Contract with at least one Section.`,
        element.declaration.identity,
        'element-declaration',
      );
      issue[DIAGNOSTIC_CONTRACT] = {};
      issue.suggestion = CONTRACT_STRUCTURE_GUIDANCE;
      diagnostics.push(issue);
    }
  }
  return diagnostics;
}
