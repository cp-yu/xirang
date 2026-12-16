import { createVitest, parseCLI } from 'vitest/node';
import { groups, planTests, prepareTests, testId, workerLimit } from './test-suite.mjs';

const [, , mode, ...args] = process.argv;
const selected = new Set();
if (mode === 'group') {
  while (args.length && !args[0].startsWith('-') && !/[./\\]/.test(args[0])) {
    const group = args.shift();
    if (!Object.hasOwn(groups, group)) throw new Error(`Unknown test group: ${group}`);
    selected.add(group);
  }
  if (!selected.size) throw new Error(`Expected group names: ${Object.keys(groups).join(', ')}`);
} else {
  for (const group of mode === 'nvim' ? ['nvim'] : Object.keys(groups)) selected.add(group);
}
if (args[0] === '--') args.shift();
const { filter, options } = parseCLI(['vitest', 'run', ...args]);
const config = { ...options, watch: false, globalSetup: [] };
const discovery = await createVitest('test', config);
const tiers = { light: [], heavy: [] };
try {
  const all = await discovery.globTestSpecifications();
  const plan = planTests(all.map(spec => spec.moduleId));
  for (const { moduleId } of await discovery.getRelevantTestSpecifications(filter)) {
    const { group, tier } = plan.get(testId(moduleId));
    if (selected.has(group)) tiers[tier].push(moduleId);
  }
} finally {
  await discovery.close();
}
const files = [...tiers.light, ...tiers.heavy];
if (!files.length) throw new Error('No test files matched the selection');
prepareTests(files);

// Match the Vitest runner's space-separated names, including skipped cases.
function testName(test) {
  return test.parent.type === 'module' ? test.name : `${testName(test.parent)} ${test.name}`;
}

let matched = false;
for (const [tier, paths] of Object.entries(tiers)) {
  if (!paths.length) continue;
  const maxWorkers = workerLimit(tier);
  console.log(`${tier}: ${paths.length} files, maxWorkers=${maxWorkers}`);
  const ctx = await createVitest('test', { ...config, include: paths, maxWorkers });
  try {
    const { testModules, unhandledErrors } = await ctx.start(filter);
    if (process.exitCode || unhandledErrors.length || testModules.some(m => !m.ok())) {
      process.exitCode = 1;
      break;
    }
    const pending = new Set(paths);
    for (const module of testModules) {
      if (!pending.delete(module.moduleId)) throw new Error(`Unexpected test module: ${module.moduleId}`);
      for (const test of module.children.allTests()) {
        if (!ctx.config.testNamePattern || testName(test).match(ctx.config.testNamePattern)) matched = true;
      }
    }
    if (pending.size) throw new Error(`Missing test modules: ${[...pending].join(', ')}`);
  } finally {
    await ctx.close();
  }
}
if (!process.exitCode && !matched) throw new Error('No test names matched the selection');
