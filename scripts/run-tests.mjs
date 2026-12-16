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
// parseCLI doesn't apply the native command's location-filter defaults.
if (filter.some(f => f.includes(':'))) options.includeTaskLocation ??= true;
if (mode === 'nvim') process.env.XIRANG_REQUIRE_NVIM = '1';
const config = { ...options, watch: false, globalSetup: [] };
const discovery = await createVitest('test', config);
const tiers = { light: new Map(), heavy: new Map() };
try {
  const all = await discovery.globTestSpecifications();
  const plan = planTests(all.map(spec => spec.moduleId));
  for (const { moduleId, testLines } of await discovery.getRelevantTestSpecifications(filter)) {
    const { group, tier } = plan.get(testId(moduleId));
    if (selected.has(group)) tiers[tier].set(moduleId, testLines);
  }
} finally {
  await discovery.close();
}
const files = [...tiers.light.keys(), ...tiers.heavy.keys()];
if (!files.length) throw new Error('No test files matched the selection');
prepareTests(files);

// Match the Vitest runner's space-separated names, including skipped cases.
function testName(test) {
  return test.parent.type === 'module' ? test.name : `${testName(test.parent)} ${test.name}`;
}

// A location on a suite selects its descendants. Skips alone don't tell us
// whether a test was filtered out or selected but unavailable on this platform.
function matchesLocation(test, lines) {
  if (!lines?.length) return true;
  for (let task = test; task.type !== 'module'; task = task.parent) {
    if (task.location && lines.includes(task.location.line)) return true;
  }
  return false;
}

let matched = false;
for (const [tier, paths] of Object.entries(tiers)) {
  if (!paths.size) continue;
  const maxWorkers = workerLimit(tier);
  console.log(`${tier}: ${paths.size} files, maxWorkers=${maxWorkers}`);
  const ctx = await createVitest('test', { ...config, maxWorkers });
  try {
    // Bind the exact selection to this tier's project. Never reinterpret an
    // absolute path as a glob or ask a tier to resolve another tier's lines.
    await ctx.init();
    const project = ctx.getRootProject();
    const specs = Array.from(paths, ([file, lines]) => project.createSpecification(file, lines));
    await ctx.cache.stats.populateStats(ctx.config.root, specs);
    const { testModules, unhandledErrors } = await ctx.runTestSpecifications(specs, true);
    if (process.exitCode || unhandledErrors.length || testModules.some(m => !m.ok())) {
      process.exitCode = 1;
      break;
    }
    const pending = new Set(paths.keys());
    for (const module of testModules) {
      if (!pending.delete(module.moduleId)) throw new Error(`Unexpected test module: ${module.moduleId}`);
      for (const test of module.children.allTests()) {
        if (matchesLocation(test, paths.get(module.moduleId)) &&
            (!ctx.config.testNamePattern || testName(test).match(ctx.config.testNamePattern))) matched = true;
      }
    }
    if (pending.size) throw new Error(`Missing test modules: ${[...pending].join(', ')}`);
  } finally {
    await ctx.close();
  }
}
if (!process.exitCode && !matched) throw new Error('No test names matched the selection');
