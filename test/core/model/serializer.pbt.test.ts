import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { compareUtf8Bytes } from '../../../src/core/candidate/canonical.js';
import { parseSemanticModelFiles } from '../../../src/core/model/parser.js';
import { compareRelationships, serializeSemanticModel } from '../../../src/core/model/serializer.js';
import type {
  ModelElement,
  Relationship,
  RelationshipKind,
  Section,
  SemanticModel,
} from '../../../src/core/model/types.js';

const identity = fc.oneof(fc.stringMatching(/^[A-Za-z0-9._-]{1,12}$/), fc.constantFrom('true', 'null', '42', '1.5'));

/** Scalars exercised by the frontmatter renderer: quotes, escapes, YAML indicators, multi-line. */
const scalarText = fc.oneof(
  fc.string({ maxLength: 20 }),
  fc.constantFrom(
    '', ' padded ', '*', '- dash', 'a: b', 'a #b', 'true', 'null', '42', '1.5', '~', '[]', '{}',
    'he said "hi"', "it's", 'back\\slash', 'tab\there', 'line one\nline two\n\nline four', '你好',
  ),
);

/** Prose already in canonical form: no CR, no trailing blank space, no heading collisions. */
const prose = fc.oneof(
  fc.constant(''),
  fc.array(fc.stringMatching(/^[A-Za-z0-9 ."'\\*_-]{0,24}$/), { minLength: 1, maxLength: 4 })
    .filter(lines => !lines.some((line, i) => i > 0 && lines[i - 1].trim() && /^ {0,3}-+ *$/.test(line)))
    .map(lines => lines.join('\n').replace(/^\n+/, '').trimEnd()),
);

const markdownBody = fc.oneof(
  prose.map(value => value.replace(/^(?:[ \t]*\n)+/, '')),
  fc.constantFrom('A code example:\n\n    code  ', 'First line  \nSecond line', '    tab at the end\t'),
);

const blockName = fc.stringMatching(/^[A-Za-z0-9][A-Za-z0-9 ._-]{0,20}$/).map(value => value.trim())
  .filter(value => value.length > 0);

const section: fc.Arbitrary<Section> = fc.record({
  name: blockName,
  body: markdownBody,
});

function optional<T>(arbitrary: fc.Arbitrary<T>): fc.Arbitrary<T | undefined> {
  return fc.option(arbitrary, { nil: undefined });
}

function withDefined<T extends object>(value: T): T {
  return Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined)) as T;
}

const definitionText = scalarText.filter(value => value.trim().length > 0);

const element: fc.Arbitrary<ModelElement> = fc.record({
  declaration: fc.record({
    identity,
    parent: fc.option(identity, { nil: null }),
    definition: definitionText,
    tags: optional(fc.uniqueArray(definitionText, { maxLength: 3, selector: tag => tag.toLowerCase() })),
    note: optional(scalarText),
  }).map(withDefined),
  sections: fc.array(section, { maxLength: 3 }),
});

const relationshipKind: fc.Arbitrary<RelationshipKind> = fc.record({ identity, definition: definitionText });

const relationship: fc.Arbitrary<Relationship> = fc.record({
  source: identity,
  kind: identity,
  target: identity,
});

const semanticModel: fc.Arbitrary<SemanticModel> = fc.record({
  elements: fc.uniqueArray(element, { maxLength: 4, selector: item => item.declaration.identity }),
  relationshipKinds: fc.uniqueArray(relationshipKind, { maxLength: 3, selector: item => item.identity }),
  relationships: fc.uniqueArray(relationship, {
    maxLength: 5,
    selector: item => `${item.source}\u0000${item.kind}\u0000${item.target}`,
  }),
}).map(model => {
  const kinds = new Map(model.relationshipKinds.map(item => [item.identity, item]));
  for (const { kind } of model.relationships) {
    if (!kinds.has(kind)) kinds.set(kind, { identity: kind, definition: 'Uses the target.' });
  }
  return { ...model, relationshipKinds: [...kinds.values()] };
});

/** Serialization normalizes cross-unit ordering by unit path; the canonical image is what parsing returns. */
function canonicalize(model: SemanticModel): SemanticModel {
  const byUnitPath = <T extends { identity: string }>(items: T[]): T[] =>
    [...items].sort((left, right) => compareUtf8Bytes(`${left.identity}.yaml`, `${right.identity}.yaml`));
  const containers = [...new Set([
    ...model.relationshipKinds.map(item => item.identity),
    ...model.relationships.map(item => item.kind),
  ])].sort((left, right) => compareUtf8Bytes(`${left}.yaml`, `${right}.yaml`));
  return {
    elements: [...model.elements].sort((left, right) =>
      compareUtf8Bytes(`${left.declaration.identity}.md`, `${right.declaration.identity}.md`)),
    relationshipKinds: byUnitPath(model.relationshipKinds),
    relationships: containers.flatMap(kind =>
      model.relationships.filter(item => item.kind === kind).sort(compareRelationships)),
  };
}

function roundTrip(model: SemanticModel): SemanticModel {
  const files = [...serializeSemanticModel(model)].map(([key, value]) => [key, value.toString('utf8')] as const);
  const parsed = parseSemanticModelFiles(files);
  expect(parsed.diagnostics).toEqual([]);
  return parsed.model;
}

describe('serializer round-trip properties', () => {
  it('parse(serialize(ir)) equals the canonical image of ir', () => {
    fc.assert(fc.property(semanticModel, model => {
      expect(roundTrip(model)).toEqual(canonicalize(model));
    }), { numRuns: 200 });
  });

  it('serialization is deterministic', () => {
    fc.assert(fc.property(semanticModel, model => {
      expect([...serializeSemanticModel(model)]).toEqual([...serializeSemanticModel(model)]);
    }), { numRuns: 100 });
  });

  it('canonical models are fixed points of the round trip', () => {
    fc.assert(fc.property(semanticModel, model => {
      const canonical = canonicalize(model);
      expect(roundTrip(canonical)).toEqual(canonical);
    }), { numRuns: 100 });
  });

  it('covers empty collections', () => {
    const empty: SemanticModel = { elements: [], relationshipKinds: [], relationships: [] };
    expect(serializeSemanticModel(empty).size).toBe(0);
    expect(roundTrip(empty)).toEqual(empty);
    expect(roundTrip({
      ...empty,
      elements: [{
        declaration: { identity: 'a', parent: null, definition: 'Element A.' },
        sections: [],
      }],
      relationshipKinds: [{ identity: 'r', definition: 'Relates.' }],
    }).relationships).toEqual([]);
  });

  it('covers absent optional fields', () => {
    const model: SemanticModel = {
      elements: [],
      relationshipKinds: [{ identity: 'r', definition: 'Relates.' }],
      relationships: [],
    };
    const result = roundTrip(model);
    expect(Object.keys(result.relationshipKinds[0]).sort()).toEqual(['definition', 'identity']);
  });

  it('covers escapes, quotes and multi-line prose in every body field', () => {
    const multiline = 'first line\n\n  indented "quoted" \\ line\n- dash';
    const model: SemanticModel = {
      elements: [{
        declaration: { identity: 'a', parent: null, definition: 'one\ntwo' },
        sections: [{
          name: 'Handles escapes',
          body: `${multiline}\n\n#### Quoted\n\n${multiline}`,
        }],
      }],
      relationshipKinds: [{ identity: 'r', definition: multiline }],
      relationships: [{ source: 'a', kind: 'r', target: 'a' }],
    };
    expect(roundTrip(model)).toEqual(canonicalize(model));
  });
});
