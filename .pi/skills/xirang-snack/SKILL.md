---
name: "xirang-snack"
description: "Create or update a Change from an existing implementation."
license: "MIT"
compatibility: "Requires xirang CLI."
metadata:
  author: "xirang"
  version: "1.0"
  generatedBy: "0.3.1"
---

Reconcile the Change Plan and Semantic Delta with the user's intent, the current Semantic Model, and the implementation evidence. Limit writes to these artifacts in the selected Change. Leave implementation and Record binding to their respective roles.

Before doing stage work, load the xirang-common skill from this tool's discovered skills or from ../xirang-common/SKILL.md relative to this skill file, unless its required guidance is already available and current in this Agent's project context. Keep the selected stage while loading it; do not route back or load this stage again. Follow common's on-demand guidance and reuse rules.

Follow the output of `xirang hooks --read snack.before`.

Before exploring or authoring an Element Contract that specifies the target project's functional behavior, read project-root file `.xirang/references/model/business-specification.md`.

When changing behavior, moving or retiring a responsibility, designing verification, changing tests or reviewing test evidence, read project-root file `.xirang/references/testing/test-quality.md`.

Before exploring or writing an Element Declaration or Contract, read project-root file `.xirang/references/model/authoring.md`.

Before forming or reorganizing a hierarchy, follow the output of `xirang config project --read decomposition`. Contract-only work does not trigger this step.

Before updating an existing Change, read its complete Change Plan and Semantic Delta. Create missing artifacts and revise only what is outdated or inconsistent. Preserve unrelated content.

## Input

- Optional `<change-name>` (kebab-case).
- Default to creating a new change. If no name is supplied, derive a new kebab-case change ID from the implementation evidence; if the evidence cannot produce a clear ID, ask the user for a change ID instead of guessing. Confirm that the ID is unused with `xirang list`.
- Update an active change only when the user explicitly asks to update the current or an existing change. Supplying an existing change ID does not by itself select update mode.

## Flow

1. Resolve change name and reconcile mode.
   - In the default new-change mode, if `.xirang/changes/<name>/` does not exist, run `xirang new change "<name>"`. If the ID already exists, stop and ask for a different ID; do not update it or synthesize an alternative ID.
   - In update mode, use the explicitly named change. If the user explicitly asks to update the current change without naming it, run `xirang list` and reuse the single active change; if multiple or none exist, ask which existing change to target.
2. Load the shared Xirang Semantic Model context.

Before navigating or interpreting the Semantic Model, read project-root file `.xirang/references/model/context.md`.

3. Collect code-change evidence from conversation context plus `git diff --cached`, `git diff HEAD`, other available working-tree/staged diffs, and user-selected commit/range diffs. `git diff` is one evidence source among several and MUST NOT be treated as the only valid source. Treat natural-language commit/range selectors as agent-parsed evidence selectors, not Xirang CLI flags.
4. Compare the existing implementation with the confirmed improvement goals. If the implementation falls short, preserve the original goals and explain what remains to be done. In that case, leave formation incomplete. The user can continue development and return to Snack, or switch to Propose to plan the remaining work.

## Impact analysis

Use implementation evidence to identify the relevant Elements and understand how the improvements were achieved.

Distinguish what the implementation does from what the user intends the project to guarantee.

From the confirmed intent, determine what must hold for the project after the Change and which Elements are responsible at each level of abstraction.

Read the relevant Declarations and Contracts. For each affected Element, including parents, compare its own commitments with what the confirmed intent requires at that level.

Inspect the relevant typed Relationships. Assess whether the model's structure adequately expresses these responsibilities and their relationships. Determine which parts of the Semantic Model need to change.

Use the current model, the conversation and authorized evidence to establish concept identities and boundaries. File moves, symbol renames and changes to imports or calls alone do not establish structural changes.

Apply the configured decomposition method only when the evidence and authorized intent require a new or reorganized hierarchy. If the method is unavailable or insufficient, stop structural reconciliation and report its logical name. If it suggests structure beyond the authorized scope, seek user confirmation before writing that structure.

After determining the impact scope, read `.xirang/references/snack/reconcile.md`.

## Artifact Contract

Before authoring, read `.xirang/references/configuration/use.md`.

Preserve canonical headings, IDs, schema keys, paths, commands, and code identifiers.
