import { cliLiteral } from '../../utils/cli-text.js';
import { CliError } from '../../utils/diagnostic-registry.js';
import { compareUtf8Bytes } from '../candidate/canonical.js';
import { equalSemanticEntity } from '../semantic-diff.js';
import { visibleFilename } from './paths.js';
import type { ParsedModel } from './parser.js';
import {
  compareRelationships,
  serializeElementUnit,
  serializeRelationshipContainer,
} from './serializer.js';
import { MODEL_PATH_PREFIX } from './transaction.js';
import type { EntityType, Relationship, SemanticModel } from './types.js';

const unitPath = (file: string): string => cliLiteral(`${MODEL_PATH_PREFIX}/${file}`);

function pathConflict(reason: string): CliError {
  return new CliError('MODEL_PATH_CONFLICT', `Cannot deliver because ${reason}.`);
}

function sameTarget(first: string, second: string, file: string): CliError {
  return pathConflict(`${first} and ${second} both resolve to ${unitPath(file)}`);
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

  const containers = (model: SemanticModel) => {
    const groups = new Map<string, Relationship[]>();
    for (const item of model.relationships) {
      const group = groups.get(item.kind);
      if (group) group.push(item);
      else groups.set(item.kind, [item]);
    }
    return model.relationshipKinds.map(kind => ({ kind, items: (groups.get(kind.identity) ?? []).sort(compareRelationships) }));
  };
  const originals = indexOriginals('relationship-kind', containers(previous.model), item => item.kind.identity);
  for (const group of containers(expected)) {
    const { identity } = group.kind;
    emit('relationship-kind', identity, `relationships/${visibleFilename(identity)}.yaml`, group, originals.get(identity),
      ({ kind, items }) => serializeRelationshipContainer(kind, items));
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
