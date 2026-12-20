import { describe, expect, it } from 'vitest';
import { deriveLocalNames } from '../../../src/core/model/local-names.js';
import type { ModelElement } from '../../../src/core/model/types.js';

function element(identity: string, parent: string | null): ModelElement {
  return {
    declaration: { identity, kind: 'capability', parent, title: identity, definition: '' },
    sections: [],
  };
}

describe('deriveLocalNames', () => {
  it('takes the last identity segment and sanitizes illegal characters', () => {
    const names = deriveLocalNames([element('cap.architecture.source-reader', null)]);
    expect(names.nameOf('cap.architecture.source-reader')).toBe('source_reader');
  });

  it('prefixes names that do not start with a letter or underscore', () => {
    const names = deriveLocalNames([element('domain.2fa', null), element('_ok', null)]);
    expect(names.nameOf('domain.2fa')).toBe('x_2fa');
    expect(names.nameOf('_ok')).toBe('_ok');
  });

  it('resolves same-parent collisions by identity byte order', () => {
    const names = deriveLocalNames([
      element('domain.architecture', null),
      element('b.reader', 'domain.architecture'),
      element('a.reader', 'domain.architecture'),
    ]);
    expect(names.nameOf('a.reader')).toBe('reader');
    expect(names.nameOf('b.reader')).toBe('reader_2');
  });

  it('keeps identical base names under different parents', () => {
    const names = deriveLocalNames([
      element('domain.a', null),
      element('domain.b', null),
      element('x.reader', 'domain.a'),
      element('y.reader', 'domain.b'),
    ]);
    expect(names.nameOf('x.reader')).toBe('reader');
    expect(names.nameOf('y.reader')).toBe('reader');
  });

  it('is independent of input array order', () => {
    const elements = [
      element('project.root', null),
      element('a.reader', 'project.root'),
      element('b.reader', 'project.root'),
      element('c.reader', 'a.reader'),
    ];
    const forward = deriveLocalNames(elements);
    const reversed = deriveLocalNames([...elements].reverse());
    for (const item of elements) {
      const { identity } = item.declaration;
      expect(reversed.nameOf(identity)).toBe(forward.nameOf(identity));
    }
  });

  it('throws for unknown identities', () => {
    const names = deriveLocalNames([element('project.root', null)]);
    expect(() => names.nameOf('missing')).toThrow(/missing/);
  });
});
