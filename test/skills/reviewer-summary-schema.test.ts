import { expect, it } from 'vitest';
import { z } from 'zod';
import { reviewOpinions, optOpinions } from '../../src/core/quality/command-schema.js';
import { markdownCodeBlocks } from '../helpers/markdown-script.js';
import { getReviewerSubagentTemplate } from '../../src/core/templates/workflows/reviewer.js';
import { getOptimizerSubagentTemplate } from '../../src/core/templates/workflows/optimizer.js';

it.each([
  ['review', getReviewerSubagentTemplate, reviewOpinions],
  ['opt', getOptimizerSubagentTemplate, optOpinions],
] as const)('projects only the %s delivery schemas into the corresponding subagent', (_role, getTemplate, shapes) => {
  const schemas = markdownCodeBlocks(getTemplate().prompt, 'json').map(value => JSON.parse(value));
  expect(schemas).toEqual(Object.values(shapes).map(shape => z.toJSONSchema(shape, { io: 'input' })));
});
