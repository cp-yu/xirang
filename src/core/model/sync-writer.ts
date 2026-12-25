import { cliLiteral } from '../../utils/cli-text.js';
import { CliError } from '../../utils/diagnostic-registry.js';
import { compareUtf8Bytes } from '../candidate/canonical.js';
import { equalSemanticEntity } from '../semantic-diff.js';
import { visibleFilename } from './paths.js';
import { isMarkdownUnit, type ParsedModel } from './parser.js';
import {
  serializeElementKindUnit,
  serializeElementUnit,
  serializeRelationshipContainer,
  serializeRelationshipKindUnit,
} from './serializer.js';
import { MODEL_PATH_PREFIX } from './transaction.js';
import type { EntityType, Relationship, SemanticModel } from './types.js';

function containerKind(relativePath: string): string {
  return relativePath.split('/').pop()!.replace(/\.[^.]*$/, '');
}

const unitPath = (file: string): string => cliLiteral(`${MODEL_PATH_PREFIX}/${file}`);

function pathConflict(reason: string): CliError {
  return new CliError('MODEL_PATH_CONFLICT', `Cannot deliver because ${reason}.`);
}

function sameTarget(first: string, second: string, file: string): CliError {
  return pathConflict(`${first} and ${second} both resolve to ${unitPath(file)}`);
}

function describeRelationships(items: readonly Relationship[]): string {
  const owners = new Set(items.map(({ source, kind, target }) => `${source} -[${kind}]-> ${target}`));
  return owners.size > 0 ? cliLiteral(`relationships ${[...owners].sort().join(', ')}`) : 'an empty Relationship container';
}

/**
 * Computes the complete target tree for `expected`, reusing the original bytes of every unit the
 * delta did not affect. Paths, comments and ordering of untouched units therefore stay identical.
 */
export function writeMinimal(
  current: ReadonlyMap<string, Buffer>,
  previous: ParsedModel,
  expected: SemanticModel,
): Map<string, Buffer> {
  const files = new Map<string, Buffer>();
  // Two different units must never claim one target path; overwrite would silently drop one of them.
  const claimed = new Map<string, string>();
  const originalOwners = new Map<string, string>();
  const indexOriginals = <T>(declared: EntityType, items: readonly T[], identify: (item: T) => string): Map<string, T> =>
    new Map(items.map(item => {
      const identity = identify(item);
      const source = previous.index.moduleOf(declared, identity);
      if (source) originalOwners.set(source.path, cliLiteral(`${declared} ${identity}`));
      return [identity, item];
    }));
  const claim = (path: string, owner: string): void => {
    const previousOwner = claimed.get(path);
    if (previousOwner !== undefined && previousOwner !== owner) {
      throw sameTarget(previousOwner, owner, path);
    }
    claimed.set(path, owner);
  };

  const emit = <T>(declared: EntityType, identity: string, defaultPath: string, next: T, before: T | undefined, serialize: (value: T) => string): void => {
    const module = previous.index.moduleOf(declared, identity);
    const original = module ? current.get(module.path) : undefined;
    const target = module?.path ?? defaultPath;
    claim(target, cliLiteral(`${declared} ${identity}`));
    if (original && equalSemanticEntity(declared, before, next)) files.set(target, original);
    else files.set(target, Buffer.from(serialize(next), 'utf8'));
  };

  const previousElements = indexOriginals('element-declaration', previous.model.elements, item => item.declaration.identity);
  for (const element of expected.elements) {
    const identity = element.declaration.identity;
    emit('element-declaration', identity, `elements/${visibleFilename(identity)}.md`, element, previousElements.get(identity), serializeElementUnit);
  }

  const previousElementKinds = indexOriginals('element-kind', previous.model.elementKinds, item => item.identity);
  for (const kind of expected.elementKinds) {
    emit('element-kind', kind.identity, `metamodel/${visibleFilename(kind.identity)}.md`, kind, previousElementKinds.get(kind.identity), serializeElementKindUnit);
  }

  const previousRelationshipKinds = indexOriginals('relationship-kind', previous.model.relationshipKinds, item => item.identity);
  for (const kind of expected.relationshipKinds) {
    emit('relationship-kind', kind.identity, `metamodel/${visibleFilename(kind.identity)}.md`, kind, previousRelationshipKinds.get(kind.identity), serializeRelationshipKindUnit);
  }

  const containerOf = (relationship: Relationship): string =>
    previous.index.moduleOfRelationship(relationship)?.path ?? `relationships/${visibleFilename(relationship.kind)}.yaml`;
  const groups = new Map<string, Relationship[]>();
  for (const [file, bytes] of current) {
    if (!isMarkdownUnit(bytes.toString('utf8'))) groups.set(file, []);
  }
  for (const relationship of expected.relationships) {
    const file = containerOf(relationship);
    groups.set(file, [...(groups.get(file) ?? []), relationship]);
  }
  for (const [file, items] of groups) {
    const kind = containerKind(file);
    const before = previous.model.relationships.filter(item => containerOf(item) === file);
    if (before.length > 0) {
      const beforeKinds = new Set(before.map(item => item.kind));
      const foreign = items.filter(item => !beforeKinds.has(item.kind));
      if (foreign.length > 0) {
        throw sameTarget(describeRelationships(before), describeRelationships(foreign), file);
      }
    }
    const next = serializeRelationshipContainer(kind, items);
    const original = current.get(file);
    claim(file, describeRelationships([...before, ...items]));
    if (original && serializeRelationshipContainer(kind, before) === next) files.set(file, original);
    else files.set(file, Buffer.from(next, 'utf8'));
  }

  for (const [target, owner] of claimed) {
    const original = originalOwners.get(target);
    if (original !== undefined && original !== owner) {
      throw sameTarget(original, owner, target);
    }
  }

  // A new filename must not differ only in case from another unit's, whatever the filesystem does.
  // Units already side by side in the current tree are left alone.
  const owners = new Map([...originalOwners, ...claimed]);
  const spellings = new Map<string, string>();
  for (const [target, owner] of owners) {
    const key = target.toLowerCase();
    const other = spellings.get(key);
    // A new name is refused at its first match, so one spelling can stand for all existing ones.
    if (other === undefined) spellings.set(key, target);
    else if (!current.has(other) || !current.has(target)) {
      throw pathConflict(`${owners.get(other)} at ${unitPath(other)} and ${owner} at ${unitPath(target)} differ only in case`);
    }
  }

  return new Map([...files].sort(([left], [right]) => compareUtf8Bytes(left, right)));
}
