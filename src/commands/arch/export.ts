import { promises as fs } from 'node:fs';
import { publishLikeC4Artifacts } from '../../core/likec4/artifact-cache.js';
import { generateLikeC4 } from '../../core/likec4/generator.js';
import { readValidArchitecture } from './reader.js';
import { runLikeC4, type LikeC4Runner } from './runner.js';

export type ExportFormat = 'png' | 'svg' | 'pdf';

export async function exportArchitecture(
  projectRoot: string,
  options: { format?: ExportFormat; output: string; runLikeC4?: LikeC4Runner },
): Promise<void> {
  const model = await readValidArchitecture(projectRoot);
  const source = await publishLikeC4Artifacts(projectRoot, generateLikeC4(model));
  await fs.mkdir(options.output, { recursive: true });
  await (options.runLikeC4 ?? runLikeC4)(['export', options.format ?? 'png', '-o', options.output, source]);
}
