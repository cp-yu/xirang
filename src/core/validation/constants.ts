import { cliLiteral } from '../../utils/cli-text.js';
/** Shared by Semantic Model, Delta and Candidate validation so the same empty Section reads the same everywhere. */
export function emptySectionMessage(name: string): string {
  return `Section ${cliLiteral(name)} is empty.`;
}

export const CONTRACT_STRUCTURE_GUIDANCE = 'Follow the Section format in `.xirang/references/model/authoring.md`.';

// Validation messages
export const VALIDATION_MESSAGES = {
  // Required content
  CHANGE_NO_DELTAS: 'The Change has no Semantic Delta entries and does not declare a no-op.',

  // Specific next steps for required corrections
  GUIDE_NO_DELTAS:
    'Add Semantic Delta entries under `elements/` or `relationships/`. Use `## ADDED Sections`, `## MODIFIED Sections` or `## REMOVED Sections` for Element Contract entries. Run `xirang model show-diff --change <name> --summary` to inspect the Change’s affected objects.',
} as const;
