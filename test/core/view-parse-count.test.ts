import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFormalBaseline } from '../../src/core/model/formal-state.js';
import { buildViewRuntimeSnapshot } from '../../src/core/view.js';
import { minimalModel, writeProjectModel } from '../helpers/model-fixture.js';

vi.mock('../../src/core/model/formal-state.js', async importOriginal => {
  const actual = await importOriginal<typeof import('../../src/core/model/formal-state.js')>();
  return { ...actual, readFormalBaseline: vi.fn(actual.readFormalBaseline) };
});

describe('buildViewRuntimeSnapshot parse economy', () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-view-parse-'));
  });

  afterEach(async () => {
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('parses the formal Semantic Model exactly once per snapshot build', async () => {
    await writeProjectModel(tempDir, minimalModel());
    const readSpy = vi.mocked(readFormalBaseline);

    await buildViewRuntimeSnapshot(tempDir);

    expect(readSpy).toHaveBeenCalledTimes(1);
    expect(readSpy).toHaveBeenCalledWith(tempDir);
  });
});
