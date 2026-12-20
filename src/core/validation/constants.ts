const SECTION_BODY_EXAMPLE = 'Example: write "The system retains the record." in the Section body.';

/** Shared by Semantic Model, Delta and Candidate validation so the same empty Section reads the same everywhere. */
export function emptySectionMessage(name: string): string {
  return `Section \`${name}\` is empty. ${SECTION_BODY_EXAMPLE}`;
}

export const CONTRACT_STRUCTURE_GUIDANCE = 'Use .xirang/references/model/authoring.md.';

// Validation messages
export const VALIDATION_MESSAGES = {
  // Required content
  CONTRACT_NO_SECTIONS: 'Element Contract must have at least one Section',
  CHANGE_NO_DELTAS: 'Change must have at least one delta',

  // Guidance snippets (appended to primary messages for required corrections)
  GUIDE_NO_DELTAS:
    'No deltas found. Add Semantic Delta units under `elements/`, `metamodel/`, or `relationships/`. Element Contract entries use ## ADDED/MODIFIED/REMOVED Sections. Tip: run "xirang check --change <change-id> --preview" to inspect the Semantic Delta.',
} as const;
