import { compareUtf8Bytes } from '../candidate/canonical.js';
import type { ModelElement } from './types.js';

// Keep derived FQN recognition in `arch` independent of the renderer.
const DERIVED_NAME_KEYWORDS: ReadonlySet<string> = new Set(
  ('alt and autoLayout border BottomTop break catch color deploymentNode description dynamic '
    + 'dynamicPredicateGroup else exclude extend extends false finally from global head icon iconColor '
    + 'iconPosition icons iconSize if import include includeAncestors instanceOf kind LeftRight likec4lib '
    + 'line link loop metadata multiple navigateTo not notation notes of opacity opt or padding par '
    + 'parallel predicate predicateGroup rank rgb rgba RightLeft shape size specification style styleGroup '
    + 'summary tag tail technology textSize title TopBottom true try variant view views when where with')
    .split(' '),
);

/** Charset sanitizing then keyword avoidance; the name is not yet unique. */
function baseName(source: string): string {
  const cleaned = source.replaceAll(/[^A-Za-z0-9_]/g, '_');
  const prefixed = /^[A-Za-z_]/.test(cleaned) ? cleaned : `x_${cleaned}`;
  return DERIVED_NAME_KEYWORDS.has(prefixed) ? `_${prefixed}` : prefixed;
}

/**
 * One sibling scope. Collisions are resolved after keyword avoidance, so an avoided
 * name can never shadow a genuinely derived one. Feed sources in identity byte order to stay deterministic.
 */
function createNamespace(): (source: string) => string {
  const taken = new Set<string>();
  return (source) => {
    const base = baseName(source);
    let name = base;
    for (let suffix = 2; taken.has(name); suffix += 1) name = `${base}_${suffix}`;
    taken.add(name);
    return name;
  };
}

interface LocalNames {
  nameOf(identity: string): string;
}

/** Derived names are valid for a single generation only; each parent is its own namespace. */
export function deriveLocalNames(elements: readonly ModelElement[]): LocalNames {
  const declarations = elements
    .map(element => element.declaration)
    .sort((left, right) => compareUtf8Bytes(left.identity, right.identity));

  const names = new Map<string, string>();
  const namespaces = new Map<string, (source: string) => string>();

  for (const declaration of declarations) {
    const scope = declaration.parent ?? '';
    const allocate = namespaces.get(scope) ?? createNamespace();
    namespaces.set(scope, allocate);
    names.set(declaration.identity, allocate(declaration.identity.split('.').pop() ?? ''));
  }

  const nameOf = (identity: string): string => {
    const name = names.get(identity);
    if (name === undefined) throw new Error(`Unknown element identity: ${identity}`);
    return name;
  };

  return { nameOf };
}
