import { assertChangeDirectory } from '../change-plan.js';
import * as path from 'node:path';
import { loadChangeArtifactsDefinition } from './definition.js';
import { ArtifactGraph } from './graph.js';
import { detectCompleted } from './state.js';
import { readProjectConfig } from '../project-config.js';
import { FileSystemUtils } from '../../utils/file-system.js';
import { XIRANG_DIR_NAME } from '../config.js';
import type { CompletedSet } from './types.js';

/**
 * Change context containing graph, completion state, and metadata.
 */
export interface ChangeContext {
  /** The artifact dependency graph */
  graph: ArtifactGraph;
  /** Set of completed artifact IDs */
  completed: CompletedSet;
  /** Schema name being used */
  schemaName: string;
  /** Change name */
  changeName: string;
  /** Path to the change directory */
  changeDir: string;
}

/** Loads the fixed artifact graph and completion state for a Change. */
export function loadChangeContext(projectRoot: string, changeName: string): ChangeContext {
  const changePath = path.join(projectRoot, XIRANG_DIR_NAME, 'changes', changeName);
  assertChangeDirectory(changePath);
  const changeDir = FileSystemUtils.canonicalizeExistingPath(changePath);
  const graph = new ArtifactGraph(loadChangeArtifactsDefinition());
  const completed = detectCompleted(graph, changeDir);
  // This field reports the effective project value; it does not choose a graph.
  const schemaName = readProjectConfig(projectRoot)?.schema ?? 'semantic-model';

  return { graph, completed, schemaName, changeName, changeDir };
}
