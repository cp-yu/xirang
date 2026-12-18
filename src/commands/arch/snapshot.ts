import { outlineArchitecture, type ArchitectureOutlineResult } from './outline.js';

/** The full Semantic Model skeleton: outline with every Definition, Relationships and Metamodel. */
export async function snapshotArchitecture(projectRoot: string): Promise<ArchitectureOutlineResult> {
  return outlineArchitecture(projectRoot, {
    definitionDepth: 'all',
    relationships: true,
    metamodel: true,
  });
}
