import { checkElementReferences } from './element-references.js';
import { CONTRACT_STRUCTURE_GUIDANCE } from '../validation/constants.js';
import { compareCodePoints } from '../../utils/stable-order.js';
import {
  atSource,
  DIAGNOSTIC_CONTRACT,
  DIAGNOSTIC_UNIT,
  mayIntroduceIdentity,
  isEmptySemanticModel,
  IDENTITY_PATTERN,
  identityLabel,
  RESERVED_AUTHORED_VIEW_IDENTITY,
  relationshipIdentity,
  relationshipLabel,
  type DiagnosticEntity,
  type ElementKind,
  type ModelDiagnostic,
  type SemanticModel,
} from './types.js';

function error(code: string, message: string, identity?: string, entity?: DiagnosticEntity, unit?: ModelDiagnostic[typeof DIAGNOSTIC_UNIT]): ModelDiagnostic {
  return {
    level: 'ERROR',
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
    ...model.elementKinds.map(item => ['element kind', 'element-kind', item.identity] as [string, DiagnosticEntity, string]),
    ...model.relationshipKinds.map(item => ['relationship kind', 'relationship-kind', item.identity] as [string, DiagnosticEntity, string]),
    ...model.views.map(item => ['authored view', 'authored-view', item.identity] as [string, DiagnosticEntity, string]),
  ];
  for (const [label, entity, identity] of identities) {
    if (!IDENTITY_PATTERN.test(identity)) {
      diagnostics.push(atSource(error('INVALID_IDENTITY', `Invalid ${label} identity`, identity, entity), 'identity'));
    }
  }

  for (const view of model.views) {
    if (view.identity === RESERVED_AUTHORED_VIEW_IDENTITY) {
      diagnostics.push(atSource(error(
        'RESERVED_VIEW_IDENTITY',
        'Authored View identity full-model is reserved for the default Full Model',
        view.identity,
        'authored-view',
      ), 'identity'));
    }
  }

  for (const [label, entity, items] of [
    ['element', 'element-declaration', model.elements.map(item => item.declaration.identity)],
    ['authored view', 'authored-view', model.views.map(item => item.identity)],
  ] as const) {
    const seen = new Set<string>();
    for (const identity of items) {
      if (seen.has(identity)) diagnostics.push(error('DUPLICATE_IDENTITY', `Duplicate ${label} identity: ${identityLabel(identity)}`, identity, entity));
      seen.add(identity);
    }
  }

  const kindScopes = new Map<string, DiagnosticEntity>();
  for (const [entity, items] of [
    ['element-kind', model.elementKinds],
    ['relationship-kind', model.relationshipKinds],
  ] as const) {
    for (const item of items) {
      const previous = kindScopes.get(item.identity);
      if (previous !== undefined) {
        diagnostics.push(error('DUPLICATE_KIND_IDENTITY', `Duplicate kind identity in Metamodel: ${identityLabel(item.identity)}`, item.identity, previous));
      } else {
        kindScopes.set(item.identity, entity);
      }
    }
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

function checkKindReferences(model: SemanticModel, kinds: Map<string, ElementKind>, diagnostics: ModelDiagnostic[], omitted: CouldBeOmitted): void {
  for (const element of model.elements) {
    const { identity, kind } = element.declaration;
    if (!kinds.has(kind) && !omitted('element-kind', kind)) {
      diagnostics.push(error('UNDECLARED_ELEMENT_KIND', `Element ${identityLabel(identity)} references undeclared Element Kind ${identityLabel(kind)}`, identity, 'element-declaration'));
    }
  }

  const constraints: Array<[string, DiagnosticEntity, string, string[] | undefined]> = [
    ...model.elementKinds.flatMap(kind => [
      [kind.identity, 'element-kind', 'parents', kind.parents],
      [kind.identity, 'element-kind', 'children', kind.children],
    ] as Array<[string, DiagnosticEntity, string, string[] | undefined]>),
    ...model.relationshipKinds.flatMap(kind => [
      [kind.identity, 'relationship-kind', 'sourceKinds', kind.sourceKinds],
      [kind.identity, 'relationship-kind', 'targetKinds', kind.targetKinds],
    ] as Array<[string, DiagnosticEntity, string, string[] | undefined]>),
  ];
  for (const [owner, entity, field, references] of constraints) {
    for (const reference of references ?? []) {
      if (!kinds.has(reference) && !omitted('element-kind', reference)) {
        diagnostics.push(error(
          'UNRESOLVED_KIND_REFERENCE',
          `Kind ${identityLabel(owner)} ${field} references undeclared Element Kind ${identityLabel(reference)}`,
          owner,
          entity,
        ));
      }
    }
  }
}

function checkHierarchy(model: SemanticModel, kinds: Map<string, ElementKind>, diagnostics: ModelDiagnostic[], omitted: CouldBeOmitted, modified: CouldBeOmitted): void {
  const declarations = model.elements.map(item => item.declaration);
  const byIdentity = new Map(declarations.map(item => [item.identity, item]));
  const roots: string[] = [];

  let possibleRoot = omitted('element-declaration') || declarations.some(d => modified('element-declaration', d.identity)
    || (d.parent === null && modified('element-kind', d.kind)));
  for (const declaration of declarations) {
    if (!kinds.has(declaration.kind) && omitted('element-kind', declaration.kind)) {
      possibleRoot ||= declaration.parent === null;
      continue;
    }
    const isRootKind = kinds.get(declaration.kind)?.root === true;
    if (isRootKind && declaration.parent === null) roots.push(declaration.identity);
    if (isRootKind && declaration.parent !== null) {
      diagnostics.push(error('INVALID_PROJECT_ROOT', `Project Root ${identityLabel(declaration.identity)} must not have a parent`, declaration.identity, 'element-declaration'));
    }
    if (!isRootKind && declaration.parent === null) {
      diagnostics.push(error('MISSING_PARENT', `Non-root element ${identityLabel(declaration.identity)} has no parent`, declaration.identity, 'element-declaration'));
    }
  }

  if (roots.length === 0 && !possibleRoot && !isEmptySemanticModel(model)) diagnostics.push(error('MISSING_PROJECT_ROOT', 'Semantic Model has no Project Root'));
  else if (roots.length > 1) {
    diagnostics.push(error('MULTIPLE_PROJECT_ROOTS', `Semantic Model has multiple Project Roots: ${roots.map(identityLabel).join(', ')}`));
  }

  const cycle = containmentCycle(new Map(declarations.map(item => [item.identity, item.parent])));
  if (cycle) diagnostics.push(error('CONTAINMENT_CYCLE', `Containment cycle detected: ${cycle.map(identityLabel).join(' → ')}`, cycle[0], 'element-declaration'));

  for (const declaration of declarations) {
    if (declaration.parent === null) continue;
    const parent = byIdentity.get(declaration.parent);
    if (!parent) {
      if (omitted('element-declaration', declaration.parent)) continue;
      diagnostics.push(error('MISSING_PARENT', `Element ${identityLabel(declaration.identity)} references missing parent ${identityLabel(declaration.parent)}`, declaration.identity, 'element-declaration'));
      continue;
    }
    const parentKind = kinds.get(parent.kind);
    const childKind = kinds.get(declaration.kind);
    if (parentKind?.children && !parentKind.children.includes(declaration.kind)
      || childKind?.parents && !childKind.parents.includes(parent.kind)) {
      diagnostics.push(error(
        'INVALID_CONTAINMENT',
        `Invalid containment: ${identityLabel(parent.identity)} (${identityLabel(parent.kind)}) → ${identityLabel(declaration.identity)} (${identityLabel(declaration.kind)})`,
        declaration.identity,
        'element-declaration',
      ));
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
  const kindOf = new Map(model.elements.map(item => [item.declaration.identity, item.declaration.kind]));
  const relationshipKinds = new Map(model.relationshipKinds.map(item => [item.identity, item]));
  const seen = new Set<string>();
  const precedes = new Map<string, string[]>();

  for (const relationship of model.relationships) {
    const label = relationshipLabel(relationship);
    const key = relationshipIdentity(relationship);
    const unit = { entity: 'relationship', identity: key } as const;
    if (seen.has(key)) diagnostics.push(error('DUPLICATE_RELATION', `Duplicate relation: ${label}`, relationship.source, 'element-declaration', unit));
    seen.add(key);

    const source = kindOf.get(relationship.source);
    const target = kindOf.get(relationship.target);
    const definition = relationshipKinds.get(relationship.kind);
    if (!definition && !omitted('relationship-kind', relationship.kind)) {
      diagnostics.push(error(
        'UNDECLARED_RELATIONSHIP_KIND',
        `Relationship ${label} references undeclared Relationship Kind ${relationship.kind}`,
        relationship.source,
        'element-declaration',
        unit,
      ));
    }
    if (source === undefined || target === undefined) {
      if ((source === undefined && !omitted('element-declaration', relationship.source))
        || (target === undefined && !omitted('element-declaration', relationship.target))) {
        diagnostics.push(error('INVALID_RELATION_ENDPOINT', `Relation ${label} has an unresolved endpoint`, relationship.source, 'element-declaration', unit));
      }
      continue;
    }
    if (definition?.sourceKinds && !definition.sourceKinds.includes(source)
      || definition?.targetKinds && !definition.targetKinds.includes(target)) {
      diagnostics.push(error('INVALID_RELATION_ENDPOINT', `Invalid ${relationship.kind} endpoints: ${relationship.source} (${identityLabel(source)}) → ${relationship.target} (${identityLabel(target)})`, relationship.source, 'element-declaration', unit));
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
    diagnostics.push(error('PRECEDES_CYCLE', `Precedes cycle detected: ${cycle.map(identityLabel).join(' → ')}`, relationshipIdentity(closing), 'relationship'));
  }
}

function checkContracts(model: SemanticModel, diagnostics: ModelDiagnostic[]): void {
  for (const element of model.elements) {
    const elementIdentity = element.declaration.identity;
    const sectionNames = new Map<string, number>();
    for (const section of element.sections) {
      const unit = { entity: 'section', identity: `${elementIdentity}#${section.name}` } as const;
      const occurrence = sectionNames.get(section.name) ?? 0;
      const source = { section: section.name, occurrence };
      if (occurrence) {
        const issue = error(
          'DUPLICATE_SECTION_NAME',
          `Element ${identityLabel(elementIdentity)} has duplicate Section name ${section.name}`,
          elementIdentity,
          'element-declaration',
          unit,
        );
        issue[DIAGNOSTIC_CONTRACT] = source;
        diagnostics.push(issue);
      }
      sectionNames.set(section.name, occurrence + 1);

      const acceptanceCaseNames = new Set<string>();
      for (const [caseIndex, acceptanceCase] of section.acceptanceCases.entries()) {
        if (acceptanceCaseNames.has(acceptanceCase.name)) {
          const issue = error(
            'DUPLICATE_ACCEPTANCE_CASE_NAME',
            `Section ${identityLabel(elementIdentity)}#${section.name} has duplicate Acceptance Case name ${acceptanceCase.name}`,
            elementIdentity,
            'element-declaration',
            unit,
          );
          issue[DIAGNOSTIC_CONTRACT] = { ...source, caseIndex };
          diagnostics.push(issue);
        }
        acceptanceCaseNames.add(acceptanceCase.name);
      }
    }
  }
}

function checkViews(model: SemanticModel, diagnostics: ModelDiagnostic[], omitted: CouldBeOmitted): void {
  const elements = new Set(model.elements.map(element => element.declaration.identity));
  for (const view of model.views) {
    const references = [
      ...(view.of === undefined ? [] : [view.of]),
      ...(view.include === '*' ? [] : view.include),
      ...(view.exclude ?? []),
    ];
    for (const reference of references) {
      if (!elements.has(reference) && !omitted('element-declaration', reference)) {
        diagnostics.push(error(
          'UNRESOLVED_VIEW_REFERENCE',
          `Authored View ${identityLabel(view.identity)} references undeclared Element ${identityLabel(reference)}`,
          view.identity,
          'authored-view',
        ));
      }
    }
  }
}

export function validateSemanticModel(
  model: SemanticModel,
  sourceIssues: readonly ModelDiagnostic[] = [],
  mayOmitSection: (host: string, title?: string) => boolean = () => false,
): ModelDiagnostic[] {
  const owners = sourceIssues.flatMap(issue => issue.omittedOwner ? [issue.omittedOwner] : []);
  const matches = (subset: typeof owners): CouldBeOmitted => (entity, identity) => subset.some(owner =>
    (!owner.entity || owner.entity === entity) && (!identity || !owner.identity || owner.identity === identity));
  const omitted = matches(owners.filter(mayIntroduceIdentity));
  const diagnostics: ModelDiagnostic[] = [];
  const kinds = new Map(model.elementKinds.map(item => [item.identity, item]));

  checkIdentities(model, diagnostics);
  checkKindReferences(model, kinds, diagnostics, omitted);
  checkHierarchy(model, kinds, diagnostics, omitted, matches(owners.filter(owner => owner.operation === 'MODIFIED')));
  checkRelationships(model, diagnostics, omitted);
  checkContracts(model, diagnostics);
  checkViews(model, diagnostics, omitted);
  checkElementReferences(model, diagnostics, omitted);

  for (const element of model.elements) {
    if (kinds.get(element.declaration.kind)?.contract === 'required' && element.sections.length === 0 && !mayOmitSection(element.declaration.identity)) {
      const issue = error(
        'MISSING_REQUIRED_CONTRACT',
        `Element ${identityLabel(element.declaration.identity)} (${identityLabel(element.declaration.kind)}) requires at least one Section. ${CONTRACT_STRUCTURE_GUIDANCE}`,
        element.declaration.identity,
        'element-declaration',
      );
      issue[DIAGNOSTIC_CONTRACT] = {};
      diagnostics.push(issue);
    }
  }
  return diagnostics;
}
