import { describe, expect, it } from 'vitest';
import { reviewTaskIssues, validateTaskStructure } from '../../../src/core/parsers/task-structure.js';

const targetTasks = `## Goals

- [ ] G1: Reject unsupported task layouts
  - Contract: \`task-decomposition\` / Section "Checks 是任务进度源"
  - Verify: Old Files/Checks and Actions/Checks layouts are rejected.
- [x] G2: Track goal completion
  - Contract: \`tasks-document\` / Section "Checks 按可观察行为组织"
  - Verify: Progress counts only goal checkboxes.

## Required Corrections

- [ ] R1: Fix a discovered defect
`;

describe('validateTaskStructure', () => {
  it('accepts goal-level tasks with Contract references and verification directions', () => {
    const result = validateTaskStructure(targetTasks);
    expect(result.valid).toBe(true);
    expect(result.goals.map(task => task.id)).toEqual(['G1', 'G2']);
    expect(result.requiredCorrections.map(task => task.id)).toEqual(['R1']);
  });

  it('requires a single explicit goal declaration before optional nonempty corrections', () => {
    const none = '## Goals: none';
    const goals = targetTasks.split('## Required Corrections')[0];
    expect(validateTaskStructure(none)).toMatchObject({ valid: true, goals: [], requiredCorrections: [] });
    for (const invalid of [
      `${none}\n${goals}`, `${goals}${none}`, `${none}\n${none}`, goals.replace('## Goals', none),
      `${none}\n## Required Corrections`, `${goals}## Required Corrections`,
      '## Goals\n## Required Corrections\n- [ ] R1: Fix it', '## Required Corrections\n- [ ] R1: Fix it',
    ]) expect(validateTaskStructure(invalid).valid, invalid).toBe(false);
  });

  it('accepts repeated plan references independently or alongside Contract references', () => {
    const content = [
      '## Goals', '- [ ] G1: Consolidate checks', '  - Proposal: Remove duplication', '  - Verify: All paths agree.',
      '- [x] G2: Preserve outcomes', '  - Design: Shared policy', '  - Verify: No behavior changes.',
      '- [-] G3: Optional check', '  - Design: First rule', '  - Design: **Other rule**',
      '  - Proposal: First outcome', '  - Proposal: `Other outcome`', '  - Contract: `old` / Section "Gone"',
      '  - Verify: Check both outcomes.', '  - Skip: User cancelled.',
    ].join('\n');
    const result = validateTaskStructure(content, () => false);
    expect(result.issues).toEqual([]);
    expect(result.references.size).toBe(0);
    for (const field of ['Design: &nbsp;', 'Proposal: <!-- empty -->']) {
      expect(validateTaskStructure(`${content}\n  - ${field}`).valid).toBe(false);
    }
  });

  it('checks each correction field independently without counting it as coverage', () => {
    const content = [
      '## Goals: none', '## Required Corrections', '- [ ] R1: Standalone',
      '- [x] R2: Reference only', '  - Proposal: Improve export', '  - Contract: `item` / Section "Export"',
      '- [ ] R3: Direction only', '  - Verify: Check all outputs.',
      '- [ ] R4: Both', '  - Design: Shared checks', '  - Verify: Compare paths.',
    ].join('\n');
    const result = validateTaskStructure(content, () => true);
    expect(result.issues).toEqual([]);
    expect(result.references.size).toBe(0);
    expect(validateTaskStructure(content, () => false).issues).toMatchObject([{ identity: 'item#Export' }]);
    expect(validateTaskStructure(`${content}\n  - Verify: Again.`).valid).toBe(false);
  });

  it('rejects Actions/Checks layouts instead of retaining a legacy parser', () => {
    const result = validateTaskStructure(`## 1. Actions\n\n- [ ] A1 Implement\n\n## 2. Checks\n\n- [ ] C1 Verify\n  - Covers: A1\n  - Test action: one-time\n  - Evidence: checked\n`);
    expect(result.valid).toBe(false);
    expect(result.issues.map((issue) => issue.code)).toContain('TASKS_FORMAT_UNSUPPORTED');
  });

  it('rejects coarse Tasks with Files and nested Checks', () => {
    const result = validateTaskStructure(`### Task 1: Legacy\n\n**Goal**: Implement behavior.\n\n**Files**:\n- Modify: \`src/example.ts\`\n\n**Sections**:\n- Implement it\n\n#### Checks\n- [ ] C1 Verify\n  - Test action: one-time\n  - Evidence: checked\n`);
    expect(result.valid).toBe(false);
    expect(result.issues.map((issue) => issue.code)).toContain('TASKS_FORMAT_UNSUPPORTED');
  });

  it('reports an unrecognized field without needing a list of old layouts', () => {
    const result = validateTaskStructure(targetTasks.replace('  - Verify: Old', '  - Notes: Not a goal field.\n  - Verify: Old'));
    expect(result.valid).toBe(false);
    expect(result.issues).toContainEqual(expect.objectContaining({ code: 'TASKS_FORMAT_UNSUPPORTED', line: 5 }));
  });

  it('accepts wrapped correction text without treating another block as part of the correction', () => {
    const tasks = targetTasks.replace('Fix a discovered defect', 'Fix a discovered\n  defect in the draft.');
    expect(validateTaskStructure(tasks)).toMatchObject({ valid: true, issues: [] });
    const extra = tasks + '\n  Extra paragraph outside the checkbox description.\n';
    expect(validateTaskStructure(extra).issues).toContainEqual(expect.objectContaining({ code: 'TASKS_FORMAT_UNSUPPORTED' }));
  });

  it('rejects unrelated content after Required Corrections', () => {
    const result = validateTaskStructure(targetTasks + '\n## Additional work\n\n- [ ] Untracked task\n');
    expect(result.valid).toBe(false);
    expect(result.issues).toContainEqual(expect.objectContaining({ code: 'TASKS_FORMAT_UNSUPPORTED' }));
  });

  it('does not treat an indented Markdown code example as work', () => {
    const example = targetTasks.split('\n\n')[1].split('\n').map(line => `    ${line}`).join('\n');
    const result = validateTaskStructure(`## Goals\n\n${example}`);
    expect(result.valid).toBe(false);
    expect(result.goals).toEqual([]);
    expect(result.issues.map(issue => issue.code)).toContain('TASKS_GOALS_MISSING');
  });

  it('requires both fields to be direct children of their own goal', () => {
    const contract = '  - Contract: `task-decomposition` / Section "Checks 是任务进度源"';
    for (const substitute of [contract.trimStart(), `    ${contract}`, contract.replace('- Contract:', '-     Contract:')]) {
      expect(validateTaskStructure(targetTasks.replace(contract, substitute)).issues)
        .toContainEqual(expect.objectContaining({ code: 'GOAL_REFERENCE_MISSING' }));
    }
  });

  it.each([
    ['G1: Reject unsupported task layouts', 'G1: <!-- no goal -->', 'GOAL_MALFORMED', 3],
    ['Verify: Old Files/Checks and Actions/Checks layouts are rejected.', 'Verify: <!-- no direction -->', 'GOAL_VERIFICATION_MISSING', 3],
  ])('rejects a %j field that only contains an HTML comment', (original, comment, code, line) => {
    const result = validateTaskStructure(targetTasks.replace(original, comment));
    expect(result.valid).toBe(false);
    expect(result.issues).toContainEqual(expect.objectContaining({ code, line }));
  });

  it('accepts formatted goal and verification content with an adjacent comment', () => {
    const content = targetTasks.replace('Reject unsupported task layouts', '**Reject** unsupported task layouts <!-- note -->')
      .replace('Old Files/Checks and Actions/Checks layouts are rejected.', '`check` rejects unsupported layouts.');
    expect(validateTaskStructure(content).valid).toBe(true);
  });

  it('accepts goal and Verify text wrapped within their Markdown paragraphs', () => {
    const text = targetTasks.replace('Reject unsupported task layouts', 'Reject unsupported\n  task layouts')
      .replace('Verify: Old Files/Checks and Actions/Checks layouts are rejected.', 'Verify:\n    Old layouts are rejected\n    and the result is observable.');
    expect(validateTaskStructure(text)).toMatchObject({ valid: true, issues: [] });
    const extraField = text.replace('    and the result is observable.', '  - Check: Separate, unsupported item.');
    expect(validateTaskStructure(extraField).issues).toContainEqual(expect.objectContaining({ code: 'TASKS_FORMAT_UNSUPPORTED' }));
  });

  it('rejects a second Verify field on the same goal', () => {
    const content = targetTasks.replace('\n- [x] G2:', '\n  - Verify: Another direction.\n- [x] G2:');
    const result = validateTaskStructure(content);
    expect(result.valid).toBe(false);
    expect(result.issues).toEqual([expect.objectContaining({ code: 'TASKS_FORMAT_UNSUPPORTED', line: 6 })]);
  });

  it('rejects goal entries without a verification direction', () => {
    const result = validateTaskStructure(`## Goals\n\n- [ ] G1: Implement behavior\n  - Contract: \`some-element\` / Section "Behavior"\n`);
    expect(result.valid).toBe(false);
    expect(result.issues.map((issue) => issue.code)).toContain('GOAL_VERIFICATION_MISSING');
  });
});

describe('reviewTaskIssues', () => {
  const tasks = targetTasks.replace('[ ] R1:', '[x] R1:');

  it('requires completion only for early Review selections', () => {
    expect(reviewTaskIssues(tasks, { earlyGoals: ['G2'] })).toEqual([]);
    expect(reviewTaskIssues(tasks, { earlyGoals: [] })).not.toEqual([]);
    expect(reviewTaskIssues(tasks, { earlyGoals: ['G2', 'G9'] })).toEqual([expect.stringContaining('G9')]);
    expect(reviewTaskIssues(tasks)).toEqual([]);
    expect(reviewTaskIssues('## Goals: none')).toEqual([]);
    expect(reviewTaskIssues('## Goals: none', { earlyGoals: ['G1'] })).toEqual([expect.stringContaining('G1')]);
    expect(reviewTaskIssues(tasks, { earlyGoals: ['G1'] })).toEqual([expect.stringContaining('G1')]);
  });

  it.each([
    '- [ ] [code_fix] Legacy correction',
    '- [ ] R1: Duplicate number',
    '  - [ ] Still pending',
    '  - [-] No individual reason',
    '  - [x] Subtask\n    - [x] Too deep',
    '  - [x] Subtask\n        - [ ] Too indented for a Markdown list',
    '  - [x] <!-- no description -->',
    '  - Verify: <!-- no direction -->',
    '## Required Corrections',
  ])('rejects structural errors even on partial review: %s', invalid => {
    const result = reviewTaskIssues(tasks + invalid, { earlyGoals: ['G2'] });
    expect(result[0]).toContain('tasks.md:' + (tasks + invalid).split('\n').length);
    expect(result[0]).toMatch(/tasks\.md:\d+/);
  });

  it.each(['G01', 'R01', 'G00', 'R00'])('rejects %s even alone and outside the selected scope', id => {
    const invalid = tasks.replace(id[0] + '1:', id + ':');
    expect(validateTaskStructure(invalid).valid).toBe(false);
    expect(reviewTaskIssues(invalid, { earlyGoals: ['G2'] })).not.toEqual([]);
  });

  it.each([
    '      - Contract: `e` / Section "Missing"',
    '  - Verify: checked\n        - Verify: duplicate',
    '- [-] R2: cancel\n  - Skip:\n        - Verify: no reason',
    '  - [-] cancelled\n    - Skip:\n          - Contract: `e` / Section "Missing"',
    '  - [x] subtask\n        - Skip: not a sibling',
  ])('rejects structural markers swallowed into a continuation: %s', suffix => {
    expect(reviewTaskIssues(tasks + suffix, { earlyGoals: ['G2'] })).not.toEqual([]);
  });

  it.each([
    '`example\n        - [ ] in code` plus text',
    '<!-- example\n        - [ ] commented --> plus text',
    '`example\n        - Verify: in code` plus text',
    '`example\n        - Proposal: in code` plus text',
    '<!-- example\n        - Design: commented --> plus text',
  ])('locates the marker rather than unrelated text on its line: %s', example => {
    const content = tasks + '  - [x] Explain ' + example;
    expect(reviewTaskIssues(content, { earlyGoals: ['G2'] })).toEqual([]);
    expect(reviewTaskIssues(content + '\n        - [ ] hidden work', { earlyGoals: ['G2'] })).not.toEqual([]);
  });

  it.each([
    '**Check all\n          - [ ] pending**',
    '***Check all\r\n          - Contract: `x` / Section "Missing"***',
    '*Check all\r          - Verify: duplicate*',
    '[Check all\n          - Skip: hidden](https://example.org)',
  ])('rejects misindented markers in formatted text: %s', body => {
    const content = tasks + '  - Verify: ' + body;
    expect(reviewTaskIssues(content, { earlyGoals: ['G2'] })).toEqual([expect.stringContaining('Misindented')]);
  });

  it.each(['\n', '\r\n', '\r'])('keeps text following inline comments in every field with %j', eol => {
    const content = [
      '## Goals', '- [-] G1: BODY', '  - Contract: `x` / Section "S"',
      '  - Verify: BODY', '  - Skip: BODY', '  - [-] BODY', '    - Skip: BODY',
      '- [x] G2: BODY', '  - Contract: `x` / Section "S"', '  - Verify: BODY',
      '## Required Corrections', '- [x] R1: BODY',
    ].join(eol);
    const comment = '<!-- example' + eol + '          - [ ] ignored -->';
    const valid = content.replaceAll('BODY', comment + ' Preserve rule');
    expect(reviewTaskIssues(valid)).toEqual([]);
    expect(reviewTaskIssues(valid, { earlyGoals: ['G2'] })).toEqual([]);
    expect(validateTaskStructure(content.replaceAll('BODY', comment)).valid).toBe(false);
  });

  it.each(['G1', 'goal', 'verify', 'correction', 'reason', 'child', 'skipped'])(
    'rejects corrupt bytes in %s before interpreting progress', field => {
      const lines = [
        '## Goals', '- [x] G1: goal', '  - Contract: `x` / Section "S"', '  - Verify: verify',
        '## Required Corrections', '- [-] R1: correction', '  - Skip: reason', '  - [-] child', '    - Skip: skipped',
      ];
      const index = lines.findIndex(line => line.includes(field));
      const source = lines.join('\r\n');
      expect(reviewTaskIssues(Buffer.from(source))).toEqual([]);
      if (field !== 'G1') expect(reviewTaskIssues(Buffer.from(source.replace(field, '\ufffd')))).toEqual([]);
      const bytes = Buffer.from(source.replace(field, '\xff'), 'latin1');
      expect(validateTaskStructure(bytes)).toMatchObject({
        valid: false, goals: [], requiredCorrections: [], issues: [{ line: index + 1, repair: { templatePath: expect.stringContaining('tasks.md') } }],
      });
      for (const goals of [undefined, ['G1']]) expect(reviewTaskIssues(bytes, { earlyGoals: goals })).toEqual([expect.stringContaining('tasks.md')]);
    },
  );

  it.each(['G1', 'goal Verify', 'proposal', 'design', 'R1', 'correction Verify', 'parent Skip', 'child', 'child Skip'].map((name, index) => [name, index] as const))(
    'checks decoded content and continuation markers in %s', (_, index) => {
      const template = [
        '## Goals', '- [x] G1: BODY', '  - Contract: `x` / Section "S"', '  - Verify: BODY',
        '  - Proposal: BODY', '  - Design: BODY',
        '## Required Corrections', '- [-] R1: BODY', '  - Verify: BODY', '  - Skip: BODY',
        '  - [-] BODY', '    - Skip: BODY',
      ].join('\n');
      const check = (body: string, valid: boolean) => {
        let position = 0;
        const content = template.replaceAll('BODY', () => position++ === index ? body : 'done');
        expect(validateTaskStructure(content).valid, content).toBe(valid);
        expect(reviewTaskIssues(content, { earlyGoals: ['G1'] }).length === 0, content).toBe(valid);
      };
      for (const empty of ['&nbsp;', '&#32;', '\n          &#x09;', '**&nbsp;**']) check(empty, false);
      for (const text of ['&#x41;', '\n          x', '&nbsp; a', 'Verify: reason']) check(text, true);
      for (const marker of ['-', '*', '+', '1.', '9)']) {
        const hidden = '\n          ' + marker + ' ';
        for (const field of ['[ ] pending', 'Proposal: no', 'Design: no', 'Verify: no', 'Skip: no', 'Contract: bad']) check(hidden + field, false);
        check('<!-- example' + hidden + '[ ] ignored --> reason', true);
        check('`example' + hidden + 'Skip: sample`', true);
      }
    },
  );

  it('does not treat a wrapped code span as a pending task', () => {
    const example = tasks + '  - [x] Explain `a checkbox\n        - [ ] in code`';
    expect(reviewTaskIssues(example, { earlyGoals: ['G2'] })).toEqual([]);
  });

  it('checks a correction reference without treating a missing Section as a syntax error', () => {
    const result = validateTaskStructure(tasks + '  - Contract: `x` / Section "Unknown"', id => id !== 'x');
    expect(result.issues).toHaveLength(1);
    expect(result.issues[0]).toMatchObject({ identity: 'x#Unknown', message: expect.stringContaining('R1') });
    expect(result.issues[0]).not.toHaveProperty('repair');
  });
});
