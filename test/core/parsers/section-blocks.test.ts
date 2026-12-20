import { describe, expect, it } from 'vitest';
import { extractContractSection, parseDeltaSpec } from '../../../src/core/parsers/section-blocks.js';
import { hasSectionContent } from '../../../src/core/parsers/section-text.js';

describe('Contract section extraction', () => {
  it('recognises only the ## Contract container, ignoring case', () => {
    const sections = '### Section: Rule\n\nThe system keeps the record.';
    expect(extractContractSection(`## contract\n\n${sections}`).bodyBlocks.map(block => block.name)).toEqual(['Rule']);
    const legacy = extractContractSection(`## Specification\n\n${sections}`);
    expect(legacy).toMatchObject({ headerLine: '', bodyBlocks: [] });
    expect(legacy.before).toContain('## Specification');
  });

  it('does not treat continuation lines in a Markdown link title as structure', () => {
    const example = '[guide](/path "Title\n    ## RENAMED Sections\n###Section: example\nEnd")';
    const block = `### Section: Actual\n\nRoot SHALL retain ${example}.`;
    const current = extractContractSection(`## Contract\n\n${block}`);
    const delta = parseDeltaSpec(`## ADDED Sections\n\n${block}`);
    expect(current.malformedSectionLines).toEqual([]);
    expect(delta.malformedSectionLines).toEqual([]);
    expect(delta.malformedOperationLines).toEqual([]);
    expect(current.bodyBlocks.map(section => section.raw)).toEqual([block]);
    expect(delta.added.map(section => section.raw)).toEqual([block]);
  });

  it('keeps Section-like text inside a list out of current Semantic Model and Delta structure', () => {
    const block = '### Section: Actual\n\n- Example\n  ###Section:\n  This stays in the list.';
    const current = extractContractSection(`## Contract\n\n${block}`);
    const delta = parseDeltaSpec(`## ADDED Sections\n\n${block}`);
    expect(current.malformedSectionLines).toEqual([]);
    expect(delta.malformedSectionLines).toEqual([]);
    expect(current.bodyBlocks.map(section => section.raw)).toEqual([block]);
    expect(delta.added.map(section => section.raw)).toEqual([block]);
  });

  it('ignores Section headings inside fenced code blocks', () => {
    const parts = extractContractSection(`## Contract

\`\`\`md
### Section: Example only
The example SHALL not be indexed.
\`\`\`

### Section: Actual behavior
The system SHALL behave.
`);

    expect(parts.bodyBlocks.map(block => block.name)).toEqual(['Actual behavior']);
    expect(parts.preamble).toContain('### Section: Example only');
  });
});

describe('Section content detection', () => {
  it.each([
    ['', false],
    [' \n\t\n', false],
    ['<!-- note -->', false],
    ['<!-- a -->\n\n<!--\nb\n-->', false],
    ['<!-- a --> <!-- b -->', false],
    ['<!-- never closed\nstill hidden', false],
    ['Plain prose without a keyword.', true],
    ['- one item', true],
    ['| a | b |\n| - | - |\n| 1 | 2 |', true],
    ['```md\nonly code\n```', true],
    ['~~~\n~~~', true],
    ['<div>raw block</div>', true],
    ['<template>\n<p>example</p>\n</template>', true],
    ['#### Scenario heading', true],
    ['<!-- note --> visible after the comment', true],
    ['<!-- note -->\nProse after the comment.', true],
    ['<span title="<!--">kept</span>', true],
    ['<span title="<!--"></span>', true],
  ])('classifies %j as content: %s', (text, expected) => {
    expect(hasSectionContent(text)).toBe(expected);
  });
});

describe('Section delta parsing', () => {
  it.each(['-     ### Section: Existing', '-     `### Section: Existing`'])('does not use an indented code block inside a removal item as a selector (%j)', selector => {
    const plan = parseDeltaSpec(`## REMOVED Sections\n\n${selector}`);
    expect(plan.removed).toEqual([]);
    expect(plan.removedContentLines).toEqual([3]);
  });

  it.each(['```', '~~~~'])('preserves headings and operation examples inside %s fences', fence => {
    const raw = `### Section: Actual\n\nThe system SHALL preserve examples.\n\n${fence}markdown\n## MODIFIED Sections\n### Section: Fenced example\n#### Example only\n# Fenced heading\n##\nRENAMED Sections\n---------\n${fence}\n\n---\n\nTail text.`;
    const plan = parseDeltaSpec(`## ADDED Sections\n\n${raw}\n\n## REMOVED Sections\n\n### Section: Removed`);
    expect(plan.added).toMatchObject([{ name: 'Actual', headerLine: '### Section: Actual', raw }]);
    expect(plan.modified).toEqual([]);
    expect(plan.removed).toEqual(['Removed']);
  });

  it.each([
    '~~~md\n    ## RENAMED Sections\n~~~',
    '* Top item\n  * Nested item\n\n    ## RENAMED Sections',
  ])('keeps an over-indented example inside a fenced or nested Markdown block (%j)', example => {
    const section = `### Section: Actual\n\nRoot SHALL preserve examples.\n\n${example}`;
    const plan = parseDeltaSpec(`## ADDED Sections\n\n${section}`);
    expect(plan.malformedOperationLines).toEqual([]);
    expect(plan.unsupportedSections).toEqual([]);
    expect(plan.added.map(block => block.raw)).toEqual([section]);
  });

  it('detects unscoped Sections, not example headings in a fence', () => {
    const plan = parseDeltaSpec([
      '```md', '### Section: Example', '```', '### Section: Unscoped',
      '## ADDED Sections', '### Section: Scoped', 'The system SHALL keep this behavior.',
    ].join('\n'));
    expect(plan.unscopedSections).toEqual([{ name: 'Unscoped', line: 4 }]);
    expect(plan.added.map(section => section.name)).toEqual(['Scoped']);
  });

  it.each(['    ```md', '\t~~~md', '```not`a valid info string'])('does not treat an invalid opening fence as hiding operation headings (%j)', opening => {
    const plan = parseDeltaSpec([
      '## ADDED Sections', '### Section: Actual', 'The system SHALL keep this behavior.',
      opening, '## RENAMED Sections', '### Section: Old',
    ].join('\n'));
    expect(plan.unsupportedSections).toEqual([{ name: 'RENAMED Sections', line: 5 }]);
    expect(plan.added.map(section => section.name)).toEqual(['Actual']);
  });

  it('keeps headings inside a real fence when a proposed closing line has four leading spaces', () => {
    const plan = parseDeltaSpec([
      '## ADDED Sections', '### Section: Actual', 'The system SHALL keep this behavior.',
      '   ```md', '    ```', '## RENAMED Sections', '### Section: Example only', '   ```',
      '## REMOVED Sections', '### Section: Retired',
    ].join('\n'));
    expect(plan.unsupportedSections).toEqual([]);
    expect(plan.removed).toEqual(['Retired']);
    expect(plan.added[0].raw).toContain('## RENAMED Sections');
  });

  it('marks RENAMED Sections as an unsupported operation section', () => {
    const plan = parseDeltaSpec(`## RENAMED Sections

FROM: ### Section: Old
TO: ### Section: New
`);

    expect(plan.unsupportedSections).toEqual([{ name: 'RENAMED Sections', line: 1 }]);
    expect(plan.added).toEqual([]);
    expect(plan.modified).toEqual([]);
    expect(plan.removed).toEqual([]);
  });
});
