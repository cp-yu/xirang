import { projectedDeltaEntries, type CompiledDelta } from './change-compiler.js';
import type { DeltaEntry } from './model/delta.js';
import { serializeElementUnit, serializeRelationshipContainer } from './model/serializer.js';
import { relationshipFromIdentity, type Relationship, type SemanticModel } from './model/types.js';

type SourceEntry = Pick<DeltaEntry, 'entity' | 'identity'>;
type SourceAddress = { partition: 'elements' | 'relationships'; identity: string };
type ReviewEntry = { entity: Exclude<DeltaEntry['entity'], 'relationship'>; identity: string; operation: DeltaEntry['operation'] } | (Relationship & {
  entity: 'relationship';
  operation: DeltaEntry['operation'];
});

// A Delta file addresses one complete model unit, regardless of its filename or which entries it owns.
export function editorSourceAddress({ entity, identity }: SourceEntry): SourceAddress {
  if (entity === 'relationship') return { partition: 'relationships', identity: relationshipFromIdentity(identity).kind };
  if (entity === 'relationship-kind') return { partition: 'relationships', identity };
  return { partition: 'elements', identity: entity === 'section' ? identity.split('#')[0] : identity };
}

export function editorSourceText(model: SemanticModel, { partition, identity }: SourceAddress): string {
  if (partition === 'elements') {
    const element = model.elements.find(item => item.declaration.identity === identity);
    return element ? serializeElementUnit(element) : '';
  }
  const kind = model.relationshipKinds.find(item => item.identity === identity);
  return kind ? serializeRelationshipContainer(kind, model.relationships.filter(item => item.kind === identity)) : '';
}

export function projectEditorSources(change: CompiledDelta, target: SemanticModel) {
  const entries = projectedDeltaEntries(change);
  return change.sources.map(source => {
    const address = editorSourceAddress(source.entities[0]);
    return {
      path: source.path,
      entries: source.navigationOnly ? [] : source.entities.flatMap(({ entity, identity }): ReviewEntry[] => {
        const operation = entries.find(entry => entry.entity === entity && entry.identity === identity)?.operation;
        if (!operation) return [];
        if (entity === 'relationship') return [{ entity, operation, ...relationshipFromIdentity(identity) }];
        return [{ entity, identity, operation }];
      }),
      before: editorSourceText(change.base.model, address),
      after: editorSourceText(target, address),
    };
  });
}
